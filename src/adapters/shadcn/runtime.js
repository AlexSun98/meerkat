/* Meerkat runtime, adapter shadcn: radix-ui@1.8.1, class-variance-authority@0.7.1, clsx@2.1.1, tailwind-merge@3.7.2, lucide-react@1.84.0, sonner@2.0.8, @tailwindcss/browser@4.3.5, built 2026-12-01. Made by scripts/build-runtime.js. Do not edit. */
(()=>{var RO=Object.create;var wm=Object.defineProperty;var _O=Object.getOwnPropertyDescriptor;var EO=Object.getOwnPropertyNames;var DO=Object.getPrototypeOf,MO=Object.prototype.hasOwnProperty;var PS=e=>{throw TypeError(e)};var PO=(e,t,a)=>t in e?wm(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a;var Mo=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},ra=(e,t)=>{for(var a in t)wm(e,a,{get:t[a],enumerable:!0})},OO=(e,t,a,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of EO(t))!MO.
call(e,r)&&r!==a&&wm(e,r,{get:()=>t[r],enumerable:!(o=_O(t,r))||o.enumerable});return e};var ie=(e,t,a)=>(a=e!=null?RO(DO(e)):{},OO(t||!e||!e.__esModule?wm(a,"default",{value:e,enumerable:!0}):a,e));var kr=(e,t,a)=>PO(e,typeof t!="symbol"?t+"":t,a),S0=(e,t,a)=>t.has(e)||PS("Cannot "+a);var vo=(e,t,a)=>(S0(e,t,"read from private field"),a?a.call(e):t.get(e)),km=(e,t,a)=>t.has(e)?PS("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),C0=(e,t,a,o)=>(S0(e,t,"write to private field"),o?
o.call(e,a):t.set(e,a),a),ys=(e,t,a)=>(S0(e,t,"access private method"),a);var KS=Mo(xt=>{"use strict";var T0=Symbol.for("react.transitional.element"),NO=Symbol.for("react.portal"),BO=Symbol.for("react.fragment"),zO=Symbol.for("react.strict_mode"),FO=Symbol.for("react.profiler"),qO=Symbol.for("react.consumer"),UO=Symbol.
for("react.context"),HO=Symbol.for("react.forward_ref"),VO=Symbol.for("react.suspense"),jO=Symbol.for("react.memo"),FS=Symbol.for("react.lazy"),GO=Symbol.for("react.activity"),$O=Symbol.for("react.view_transition"),OS=Symbol.iterator;function KO(e){
return e===null||typeof e!="object"?null:(e=OS&&e[OS]||e["@@iterator"],typeof e=="function"?e:null)}var qS={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},US=Object.
assign,HS={};function Ru(e,t,a){this.props=e,this.context=t,this.refs=HS,this.updater=a||qS}Ru.prototype.isReactComponent={};Ru.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an obje\
ct of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ru.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function VS(){}
VS.prototype=Ru.prototype;function A0(e,t,a){this.props=e,this.context=t,this.refs=HS,this.updater=a||qS}var R0=A0.prototype=new VS;R0.constructor=A0;US(R0,Ru.prototype);R0.isPureReactComponent=!0;var NS=Array.isArray;function I0(){}var la={
H:null,A:null,T:null,S:null},jS=Object.prototype.hasOwnProperty;function _0(e,t,a){var o=a.ref;return{$$typeof:T0,type:e,key:t,ref:o!==void 0?o:null,props:a}}function XO(e,t){return _0(e.type,t,e.props)}function E0(e){return typeof e=="obje\
ct"&&e!==null&&e.$$typeof===T0}function WO(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var BS=/\/+/g;function L0(e,t){return typeof e=="object"&&e!==null&&e.key!=null?WO(""+e.key):t.toString(36)}function YO(e){
switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(I0,I0):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){
e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Au(e,t,a,o,r){var n=typeof e;(n==="undefined"||n==="boolean")&&(e=null);var i=!1;if(e===null)
i=!0;else switch(n){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case T0:case NO:i=!0;break;case FS:return i=e._init,Au(i(e._payload),t,a,o,r)}}if(i)return r=r(e),i=o===""?"."+L0(e,0):o,NS(r)?(a="",i!=null&&
(a=i.replace(BS,"$&/")+"/"),Au(r,t,a,"",function(m){return m})):r!=null&&(E0(r)&&(r=XO(r,a+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(BS,"$&/")+"/")+i)),t.push(r)),1;i=0;var c=o===""?".":o+":";if(NS(e))for(var p=0;p<e.length;p++)o=
e[p],n=c+L0(o,p),i+=Au(o,t,a,n,r);else if(p=KO(e),typeof p=="function")for(e=p.call(e),p=0;!(o=e.next()).done;)o=o.value,n=c+L0(o,p++),i+=Au(o,t,a,n,r);else if(n==="object"){if(typeof e.then=="function")return Au(YO(e),t,a,o,r);throw t=String(
e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function Sm(e,t,a){
if(e==null)return e;var o=[],r=0;return Au(e,o,"","",function(n){return t.call(a,n,r++)}),o}function ZO(e){if(e._status===-1){var t=e._result,a=t();a.then(function(o){(e._status===0||e._status===-1)&&(e._status=1,e._result=o,a.status===void 0&&
(a.status="fulfilled",a.value=o))},function(o){(e._status===0||e._status===-1)&&(e._status=2,e._result=o,a.status===void 0&&(a.status="rejected",a.reason=o))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;
throw e._result}var zS=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&
typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function GS(e){
var t=la.T,a={};a.types=t!==null?t.types:null,la.T=a;try{var o=e(),r=la.S;r!==null&&r(a,o),typeof o=="object"&&o!==null&&typeof o.then=="function"&&o.then(I0,zS)}catch(n){zS(n)}finally{t!==null&&a.types!==null&&(t.types=a.types),la.T=t}}function $S(e){
var t=la.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else GS($S.bind(null,e))}var QO={map:Sm,forEach:function(e,t,a){Sm(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Sm(e,function(){
t++}),t},toArray:function(e){return Sm(e,function(t){return t})||[]},only:function(e){if(!E0(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};xt.Activity=GO;xt.Children=QO;xt.Component=Ru;xt.
Fragment=BO;xt.Profiler=FO;xt.PureComponent=A0;xt.StrictMode=zO;xt.Suspense=VO;xt.ViewTransition=$O;xt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=la;xt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return la.H.useMemoCache(
e)}};xt.addTransitionType=$S;xt.cache=function(e){return function(){return e.apply(null,arguments)}};xt.cacheSignal=function(){return null};xt.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but yo\
u passed "+e+".");var o=US({},e.props),r=e.key;if(t!=null)for(n in t.key!==void 0&&(r=""+t.key),t)!jS.call(t,n)||n==="key"||n==="__self"||n==="__source"||n==="ref"&&t.ref===void 0||(o[n]=t[n]);var n=arguments.length-2;if(n===1)o.children=a;else if(1<
n){for(var i=Array(n),c=0;c<n;c++)i[c]=arguments[c+2];o.children=i}return _0(e.type,r,o)};xt.createContext=function(e){return e={$$typeof:UO,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer=
{$$typeof:qO,_context:e},e};xt.createElement=function(e,t,a){var o,r={},n=null;if(t!=null)for(o in t.key!==void 0&&(n=""+t.key),t)jS.call(t,o)&&o!=="key"&&o!=="__self"&&o!=="__source"&&(r[o]=t[o]);var i=arguments.length-2;if(i===1)r.children=
a;else if(1<i){for(var c=Array(i),p=0;p<i;p++)c[p]=arguments[p+2];r.children=c}if(e&&e.defaultProps)for(o in i=e.defaultProps,i)r[o]===void 0&&(r[o]=i[o]);return _0(e,n,r)};xt.createRef=function(){return{current:null}};xt.forwardRef=function(e){
return{$$typeof:HO,render:e}};xt.isValidElement=E0;xt.lazy=function(e){return{$$typeof:FS,_payload:{_status:-1,_result:e},_init:ZO}};xt.memo=function(e,t){return{$$typeof:jO,type:e,compare:t===void 0?null:t}};xt.startTransition=GS;xt.unstable_useCacheRefresh=
function(){return la.H.useCacheRefresh()};xt.use=function(e){return la.H.use(e)};xt.useActionState=function(e,t,a){return la.H.useActionState(e,t,a)};xt.useCallback=function(e,t){return la.H.useCallback(e,t)};xt.useContext=function(e){return la.
H.useContext(e)};xt.useDebugValue=function(){};xt.useDeferredValue=function(e,t){return la.H.useDeferredValue(e,t)};xt.useEffect=function(e,t){return la.H.useEffect(e,t)};xt.useEffectEvent=function(e){return la.H.useEffectEvent(e)};xt.useId=
function(){return la.H.useId()};xt.useImperativeHandle=function(e,t,a){return la.H.useImperativeHandle(e,t,a)};xt.useInsertionEffect=function(e,t){return la.H.useInsertionEffect(e,t)};xt.useLayoutEffect=function(e,t){return la.H.useLayoutEffect(
e,t)};xt.useMemo=function(e,t){return la.H.useMemo(e,t)};xt.useOptimistic=function(e,t){return la.H.useOptimistic(e,t)};xt.useReducer=function(e,t,a){return la.H.useReducer(e,t,a)};xt.useRef=function(e){return la.H.useRef(e)};xt.useState=function(e){
return la.H.useState(e)};xt.useSyncExternalStore=function(e,t,a){return la.H.useSyncExternalStore(e,t,a)};xt.useTransition=function(){return la.H.useTransition()};xt.version="19.3.1"});var ot=Mo((aK,XS)=>{"use strict";XS.exports=KS()});var rC=Mo(ba=>{"use strict";function O0(e,t){var a=e.length;e.push(t);e:for(;0<a;){var o=a-1>>>1,r=e[o];if(0<Cm(r,t))e[o]=t,e[a]=r,a=o;else break e}}function Bn(e){return e.length===0?null:e[0]}function Im(e){if(e.length===0)return null;var t=e[0],
a=e.pop();if(a!==t){e[0]=a;e:for(var o=0,r=e.length,n=r>>>1;o<n;){var i=2*(o+1)-1,c=e[i],p=i+1,m=e[p];if(0>Cm(c,a))p<r&&0>Cm(m,c)?(e[o]=m,e[p]=a,o=p):(e[o]=c,e[i]=a,o=i);else if(p<r&&0>Cm(m,a))e[o]=m,e[p]=a,o=p;else break e}}return t}function Cm(e,t){
var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}ba.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(WS=performance,ba.unstable_now=function(){return WS.now()}):(D0=Date,YS=D0.now(),ba.unstable_now=
function(){return D0.now()-YS});var WS,D0,YS,ws=[],dl=[],JO=1,jr=null,Po=3,N0=!1,xf=!1,bf=!1,B0=!1,JS=typeof setTimeout=="function"?setTimeout:null,eC=typeof clearTimeout=="function"?clearTimeout:null,ZS=typeof setImmediate<"u"?setImmediate:
null;function Lm(e){for(var t=Bn(dl);t!==null;){if(t.callback===null)Im(dl);else if(t.startTime<=e)Im(dl),t.sortIndex=t.expirationTime,O0(ws,t);else break;t=Bn(dl)}}function z0(e){if(bf=!1,Lm(e),!xf)if(Bn(ws)!==null)xf=!0,Eu||(Eu=!0,_u());else{
var t=Bn(dl);t!==null&&F0(z0,t.startTime-e)}}var Eu=!1,yf=-1,tC=5,aC=-1;function oC(){return B0?!0:!(ba.unstable_now()-aC<tC)}function M0(){if(B0=!1,Eu){var e=ba.unstable_now();aC=e;var t=!0;try{e:{xf=!1,bf&&(bf=!1,eC(yf),yf=-1),N0=!0;var a=Po;
try{t:{for(Lm(e),jr=Bn(ws);jr!==null&&!(jr.expirationTime>e&&oC());){var o=jr.callback;if(typeof o=="function"){jr.callback=null,Po=jr.priorityLevel;var r=o(jr.expirationTime<=e);if(e=ba.unstable_now(),typeof r=="function"){jr.callback=r,Lm(
e),t=!0;break t}jr===Bn(ws)&&Im(ws),Lm(e)}else Im(ws);jr=Bn(ws)}if(jr!==null)t=!0;else{var n=Bn(dl);n!==null&&F0(z0,n.startTime-e),t=!1}}break e}finally{jr=null,Po=a,N0=!1}t=void 0}}finally{t?_u():Eu=!1}}}var _u;typeof ZS=="function"?_u=function(){
ZS(M0)}:typeof MessageChannel<"u"?(P0=new MessageChannel,QS=P0.port2,P0.port1.onmessage=M0,_u=function(){QS.postMessage(null)}):_u=function(){JS(M0,0)};var P0,QS;function F0(e,t){yf=JS(function(){e(ba.unstable_now())},t)}ba.unstable_IdlePriority=
5;ba.unstable_ImmediatePriority=1;ba.unstable_LowPriority=4;ba.unstable_NormalPriority=3;ba.unstable_Profiling=null;ba.unstable_UserBlockingPriority=2;ba.unstable_cancelCallback=function(e){e.callback=null};ba.unstable_forceFrameRate=function(e){
0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):tC=0<e?Math.floor(1e3/e):5};ba.unstable_getCurrentPriorityLevel=function(){return Po};ba.unstable_next=
function(e){switch(Po){case 1:case 2:case 3:var t=3;break;default:t=Po}var a=Po;Po=t;try{return e()}finally{Po=a}};ba.unstable_requestPaint=function(){B0=!0};ba.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:
break;default:e=3}var a=Po;Po=e;try{return t()}finally{Po=a}};ba.unstable_scheduleCallback=function(e,t,a){var o=ba.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?o+a:o):a=o,e){case 1:var r=-1;break;case 2:
r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,e={id:JO++,callback:t,priorityLevel:e,startTime:a,expirationTime:r,sortIndex:-1},a>o?(e.sortIndex=a,O0(dl,e),Bn(ws)===null&&e===Bn(dl)&&(bf?(eC(yf),yf=-1):bf=
!0,F0(z0,a-o))):(e.sortIndex=r,O0(ws,e),xf||N0||(xf=!0,Eu||(Eu=!0,_u()))),e};ba.unstable_shouldYield=oC;ba.unstable_wrapCallback=function(e){var t=Po;return function(){var a=Po;Po=t;try{return e.apply(this,arguments)}finally{Po=a}}}});var sC=Mo((rK,nC)=>{"use strict";nC.exports=rC()});var uC=Mo(Oo=>{"use strict";var e6=ot();function iC(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}
return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function pl(){}var Go={d:{f:pl,r:function(){throw Error(iC(522))},D:pl,C:pl,L:pl,
m:pl,X:pl,S:pl,M:pl},p:0,findDOMNode:null},t6=Symbol.for("react.portal"),a6=Symbol.for("react.recoverable"),lC=Symbol.for("react.optimistic_key");function o6(e,t,a){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:t6,
key:o==null?null:o===lC?lC:""+o,children:e,containerInfo:t,implementation:a}}var wf=e6.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Tm(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?
t:""}Oo.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Go;Oo.browser=function(e){return{$$typeof:a6,_reason:e}};Oo.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==
1&&t.nodeType!==9&&t.nodeType!==11)throw Error(iC(299));return o6(e,t,null,a)};Oo.flushSync=function(e){var t=wf.T,a=Go.p;try{if(wf.T=null,Go.p=2,e)return e()}finally{wf.T=t,Go.p=a,Go.d.f()}};Oo.preconnect=function(e,t){typeof e=="string"&&
(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Go.d.C(e,t))};Oo.prefetchDNS=function(e){typeof e=="string"&&Go.d.D(e)};Oo.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,
o=Tm(a,t.crossOrigin),r=typeof t.integrity=="string"?t.integrity:void 0,n=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?Go.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:o,integrity:r,fetchPriority:n}):
a==="script"&&Go.d.X(e,{crossOrigin:o,integrity:r,fetchPriority:n,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Oo.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=Tm(
t.as,t.crossOrigin);Go.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Go.d.
M(e)};Oo.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,o=Tm(a,t.crossOrigin);Go.d.L(e,a,{crossOrigin:o,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce==
"string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==
"string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Oo.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=Tm(t.as,t.crossOrigin);Go.d.m(e,{as:typeof t.
as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Go.
d.m(e)};Oo.requestFormReset=function(e){Go.d.r(e)};Oo.unstable_batchedUpdates=function(e,t){return e(t)};Oo.useFormState=function(e,t,a){return wf.H.useFormState(e,t,a)};Oo.useFormStatus=function(){return wf.H.useHostTransitionStatus()};Oo.
version="19.3.1"});var vi=Mo((sK,fC)=>{"use strict";function cC(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cC)}catch(e){console.error(e)}}cC(),fC.exports=
uC()});var ZT=Mo(ih=>{"use strict";var Ya=sC(),YL=ot(),r6=vi();function ce(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(
arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ZL(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==
11)}function id(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function QL(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&
(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function JL(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function dC(e){if(id(e)!==
e)throw Error(ce(188))}function n6(e){var t=e.alternate;if(!t){if(t=id(e),t===null)throw Error(ce(188));return t!==e?null:e}for(var a=e,o=t;;){var r=a.return;if(r===null)break;var n=r.alternate;if(n===null){if(o=r.return,o!==null){a=o;continue}
break}if(r.child===n.child){for(n=r.child;n;){if(n===a)return dC(r),e;if(n===o)return dC(r),t;n=n.sibling}throw Error(ce(188))}if(a.return!==o.return)a=r,o=n;else{for(var i=!1,c=r.child;c;){if(c===a){i=!0,a=r,o=n;break}if(c===o){i=!0,o=r,a=
n;break}c=c.sibling}if(!i){for(c=n.child;c;){if(c===a){i=!0,a=n,o=r;break}if(c===o){i=!0,o=n,a=r;break}c=c.sibling}if(!i)throw Error(ce(189))}}if(a.alternate!==o)throw Error(ce(190))}if(a.tag!==3)throw Error(ce(188));return a.stateNode.current===
a?e:t}function eI(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=eI(e),t!==null)return t;e=e.sibling}return null}function fr(e,t,a,o,r,n){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,r,
n)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&fr(e.child,t,a,o,r,n))return!0;e=e.sibling}return!1}function zi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function pC(e){
var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function tI(e){var t=[null,null],a=zi(e);return a===null||aI(t,e,a.child,{foundSelf:!1}),t}function aI(e,t,a,o){for(;a!==null;){if(a===
t)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&aI(e,t,a.child,o))return!0;a=a.sibling}return!1}function Wa(e){switch(e.tag){case 5:case 27:case 6:
return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(ce(559))}}var zu=null,vv=null;function s6(e,t,a){return e===a?!0:e===t?(zu=e,!0):!1}function l6(e,t,a){return e===a?(vv=e,!1):e===t?(vv!==null&&(zu=e),!0):!1}function mC(e){
if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function xv(e,t,a){for(var o=0,r=e;r;r=a(r))o++;r=0;for(var n=t;n;n=a(n))r++;for(;0<o-r;)e=a(e),o--;for(;0<r-o;)t=a(t),r--;for(;o--;){
if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var sa=Object.assign,i6=Symbol.for("react.element"),Am=Symbol.for("react.transitional.element"),Af=Symbol.for("react.portal"),Fu=Symbol.for("react.fragment"),oI=Symbol.for(
"react.strict_mode"),bv=Symbol.for("react.profiler"),rI=Symbol.for("react.consumer"),Vn=Symbol.for("react.context"),Ax=Symbol.for("react.forward_ref"),yv=Symbol.for("react.suspense"),wv=Symbol.for("react.suspense_list"),Rx=Symbol.for("react\
.memo"),vl=Symbol.for("react.lazy"),kv=Symbol.for("react.activity"),u6=Symbol.for("react.legacy_hidden"),c6=Symbol.for("react.memo_cache_sentinel"),Sv=Symbol.for("react.view_transition"),f6=Symbol.for("react.recoverable"),hC=Symbol.iterator;
function kf(e){return e===null||typeof e!="object"?null:(e=hC&&e[hC]||e["@@iterator"],typeof e=="function"?e:null)}var d6=Symbol.for("react.client.reference");function Cv(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===
d6?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Fu:return"Fragment";case bv:return"Profiler";case oI:return"StrictMode";case yv:return"Suspense";case wv:return"SuspenseList";case kv:return"Activity";case Sv:
return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Af:return"Portal";case Vn:return e.displayName||"Context";case rI:return(e._context.displayName||"Context")+".Consumer";case Ax:var t=e.render;return e=e.displayName,e||(e=
t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Rx:return t=e.displayName||null,t!==null?t:Cv(e.type)||"Memo";case vl:t=e._payload,e=e._init;try{return Cv(e(t))}catch{}}return null}var Rf=Array.isArray,pt=YL.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
$t=r6.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Li={pending:!1,data:null,method:null,action:null},Lv=[],qu=-1;function Yn(e){return{current:e}}function wo(e){0>qu||(e.current=Lv[qu],Lv[qu]=null,qu--)}function ca(e,t){qu++,
Lv[qu]=e.current,e.current=t}var Kn=Yn(null),$f=Yn(null),Il=Yn(null),m1=Yn(null);function h1(e,t){switch(ca(Il,t),ca($f,e),ca(Kn,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?RL(e):0;break;default:if(e=t.tagName,
t=t.namespaceURI)t=RL(t),e=IT(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}wo(Kn),ca(Kn,e)}function sc(){wo(Kn),wo($f),wo(Il)}function Iv(e){var t=e.memoizedState;t!==null&&(gc._currentValue=t.memoizedState,ca(m1,
e)),t=Kn.current;var a=IT(t,e.type);t!==a&&(ca($f,e),ca(Kn,a))}function g1(e){$f.current===e&&(wo(Kn),wo($f)),m1.current===e&&(wo(m1),gc._currentValue=Li)}var q0,gC;function hl(e){if(q0===void 0)try{throw Error()}catch(a){var t=a.stack.trim().
match(/\n( *(at )?)/);q0=t&&t[1]||"",gC=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+q0+e+gC}var U0=!1;function H0(e,t){if(!e||U0)return"";U0=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(t){var b=function(){throw Error()};if(Object.defineProperty(
b.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(b,[])}catch(O){var w=O}Reflect.construct(e,[],b)}else{try{b.call()}catch(O){w=O}b=!1;try{var S=Object.getOwnPropertyDescriptor(
e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),b=!0,new e}finally{b&&(S!==void 0?Object.defineProperty(e.prototype,"props",S):delete e.prototype.props)}}}else{try{throw Error()}catch(O){
w=O}(b=e())&&typeof b.catch=="function"&&b.catch(function(){})}}catch(O){if(O&&w&&typeof O.stack=="string")return[O.stack,w.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(
o.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=o.DetermineComponentFrameRoot(),i=n[0],c=n[1];if(i&&c){var p=i.split(`
`),m=c.split(`
`);for(r=o=0;o<p.length&&!p[o].includes("DetermineComponentFrameRoot");)o++;for(;r<m.length&&!m[r].includes("DetermineComponentFrameRoot");)r++;if(o===p.length||r===m.length)for(o=p.length-1,r=m.length-1;1<=o&&0<=r&&p[o]!==m[r];)r--;for(;1<=
o&&0<=r;o--,r--)if(p[o]!==m[r]){if(o!==1||r!==1)do if(o--,r--,0>r||p[o]!==m[r]){var k=`
`+p[o].replace(" at new "," at ");return e.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",e.displayName)),k}while(1<=o&&0<=r);break}}}finally{U0=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?hl(a):""}
function p6(e,t){switch(e.tag){case 26:case 27:case 5:return hl(e.type);case 16:return hl("Lazy");case 13:return e.child!==t&&t!==null?hl("Suspense Fallback"):hl("Suspense");case 19:return hl("SuspenseList");case 0:case 15:return H0(e.type,
!1);case 11:return H0(e.type.render,!1);case 1:return H0(e.type,!0);case 31:return hl("Activity");case 30:return hl("ViewTransition");default:return""}}function vC(e){try{var t="",a=null;do t+=p6(e,a),a=e,e=e.return;while(e);return t}catch(o){
return`
Error generating stack: `+o.message+`
`+o.stack}}var Tv=Object.prototype.hasOwnProperty,_x=Ya.unstable_scheduleCallback,V0=Ya.unstable_cancelCallback,m6=Ya.unstable_shouldYield,h6=Ya.unstable_requestPaint,Ar=Ya.unstable_now,g6=Ya.unstable_getCurrentPriorityLevel,nI=Ya.unstable_ImmediatePriority,
sI=Ya.unstable_UserBlockingPriority,v1=Ya.unstable_NormalPriority,v6=Ya.unstable_LowPriority,lI=Ya.unstable_IdlePriority,x6=Ya.log,b6=Ya.unstable_setDisableYieldValue,ud=null,Rr=null;function yl(e){if(typeof x6=="function"&&b6(e),Rr&&typeof Rr.
setStrictMode=="function")try{Rr.setStrictMode(ud,e)}catch{}}var _r=Math.clz32?Math.clz32:k6,y6=Math.log,w6=Math.LN2;function k6(e){return e>>>=0,e===0?32:31-(y6(e)/w6|0)|0}var Rm=256,_m=262144,Em=4194304;function yi(e){var t=e&42;if(t!==0)
return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:
return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:
return 536870912;case 1073741824:return 0;default:return e}}function V1(e,t,a){var o=e.pendingLanes;if(o===0)return 0;var r=0,n=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var c=o&134217727;return c!==0?(o=c&~n,o!==0?r=yi(o):(i&=c,i!==0?
r=yi(i):a||(a=c&~e,a!==0&&(r=yi(a))))):(c=o&~n,c!==0?r=yi(c):i!==0?r=yi(i):a||(a=o&~e,a!==0&&(r=yi(a)))),r===0?0:t!==0&&t!==r&&(t&n)===0&&(n=r&-r,a=t&-t,n>=a||n===32&&(a&4194048)!==0)?t:r}function cd(e,t){return(e.pendingLanes&~(e.suspendedLanes&
~e.pingedLanes)&t)===0}function iI(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var o=31-_r(a),r=1<<o;t|=e[o],a&=~r}return t}function S6(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+
250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:
return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uI(){var e=Em;return Em<<=1,(Em&62914560)===0&&(Em=4194304),e}function j0(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}
function fd(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function C6(e,t,a,o,r,n){var i=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=
a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var c=e.entanglements,p=e.expirationTimes,m=e.hiddenUpdates;for(a=i&~a;0<a;){var k=31-_r(a),b=1<<k;c[k]=0,p[k]=-1;var w=m[k];if(w!==null)for(m[k]=null,k=0;k<w.length;k++){var S=w[k];
S!==null&&(S.lane&=-536870913)}a&=~b}o!==0&&cI(e,o,0),n!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=n&~(i&~t))}function cI(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var o=31-_r(t);e.entangledLanes|=t,e.entanglements[o]=e.entanglements[o]|
1073741824|a&261930}function fI(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var o=31-_r(a),r=1<<o;r&t|e[o]&t&&(e[o]|=t),a&=~r}}function dI(e,t){var a=t&-t;return a=(a&42)!==0?1:Ex(a),(a&(e.suspendedLanes|t))!==0?0:a}function Ex(e){
switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:
e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Dx(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function pI(){var e=$t.p;return e!==0?e:(e=window.event,e===void 0?32:XT(e.type))}function xC(e,t){var a=$t.
p;try{return $t.p=e,t()}finally{$t.p=a}}var Ps=Math.random().toString(36).slice(2),bo="__reactFiber$"+Ps,dr="__reactProps$"+Ps,bc="__reactContainer$"+Ps,bC="__reactEvents$"+Ps,L6="__reactListeners$"+Ps,I6="__reactHandles$"+Ps,yC="__reactRes\
ources$"+Ps,dd="__reactMarker$"+Ps,x1="__reactLoad$"+Ps;function j1(e){delete e[bo],delete e[dr],delete e[L6],delete e[I6]}function Si(e){var t;if(t=e[bo])return t;for(var a=e.parentNode;a;){if(t=a[bc]||a[bo]){if(a=t.alternate,t.child!==null||
a!==null&&a.child!==null)for(e=BL(e);e!==null;){if(a=e[bo])return a;e=BL(e)}return t}e=a,a=e.parentNode}return null}function yc(e){if(e=e[bo]||e[bc]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function _f(e){
var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(ce(33))}function Yu(e){var t=e[yC];return t||(t=e[yC]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function lo(e){e[dd]=!0}function mI(e){e[x1]=void 0}var hI=new Set,
gI={};function Fi(e,t){lc(e,t),lc(e+"Capture",t)}function lc(e,t){for(gI[e]=t,e=0;e<t.length;e++)hI.add(t[e])}var T6=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\\
u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
wC={},kC={};function A6(e){return Tv.call(kC,e)?!0:Tv.call(wC,e)?!1:T6.test(e)?kC[e]=!0:(wC[e]=!0,!1)}var Ht=!1;function SC(){var e=Ht;return Ht=!1,e}function Wm(e,t,a){if(A6(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"un\
defined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var o=t.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function Dm(e,t,a){if(a===null)e.removeAttribute(
t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function ks(e,t,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"\
symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,o)}}function Cr(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function vI(e){
var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function R6(e,t,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof o<"u"&&typeof o.get=="function"&&
typeof o.set=="function"){var r=o.get,n=o.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(i){a=""+i,n.call(this,i)}}),Object.defineProperty(e,t,{enumerable:o.enumerable}),{getValue:function(){
return a},setValue:function(i){a=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Av(e){if(!e._valueTracker){var t=vI(e)?"checked":"value";e._valueTracker=R6(e,t,""+e[t])}}function xI(e){if(!e)return!1;var t=e._valueTracker;
if(!t)return!0;var a=t.getValue(),o="";return e&&(o=vI(e)?e.checked?"true":"false":e.value),e=o,e!==a?(t.setValue(e),!0):!1}var _6=/[\n"\\]/g;function Wr(e){return e.replace(_6,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Rv(e,t,a,o,r,n,i,c){
e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Cr(t)):e.value!==""+Cr(t)&&(e.value=""+Cr(t)):i!=="submi\
t"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?G0(e,Cr(e.value)):G0(e,Cr(t)):a!=null?G0(e,Cr(a)):o!=null&&e.removeAttribute("value"),r==null&&n!=null&&(e.defaultChecked=!!n),r!=null&&(e.checked=r&&typeof r!="fu\
nction"&&typeof r!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+Cr(c):e.removeAttribute("name")}function bI(e,t,a,o,r,n,i,c){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="bool\
ean"&&(e.type=n),t!=null||a!=null){if(!(n!=="submit"&&n!=="reset"||t!=null)){Av(e);return}a=a!=null?""+Cr(a):"",t=t!=null?""+Cr(t):a,c||t===e.value||(e.value=t),e.defaultValue=t}o=o??r,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=
c?e.checked:!!o,e.defaultChecked=!!o,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),Av(e)}function G0(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Zu(e,t,a,o){if(e=e.options,t){t={};for(var r=0;r<
a.length;r++)t["$"+a[r]]=!0;for(a=0;a<e.length;a++)r=t.hasOwnProperty("$"+e[a].value),e[a].selected!==r&&(e[a].selected=r),r&&o&&(e[a].defaultSelected=!0)}else{for(a=""+Cr(a),t=null,r=0;r<e.length;r++){if(e[r].value===a){e[r].selected=!0,o&&
(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function yI(e,t,a){if(t!=null&&(t=""+Cr(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?
""+Cr(a):""}function wI(e,t,a,o){if(t==null){if(o!=null){if(a!=null)throw Error(ce(92));if(Rf(o)){if(1<o.length)throw Error(ce(93));o=o[0]}a=o}a==null&&(a=""),t=a}a=Cr(t),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),
Av(e)}function ic(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var E6=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex box\
FlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lin\
eHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineCla\
mp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdin\
alGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function CC(e,t,a){var o=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(t,""):t==="\
float"?e.cssFloat="":e[t]="":o?e.setProperty(t,a):typeof a!="number"||a===0||E6.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function kI(e,t,a){if(t!=null&&typeof t!="object")throw Error(ce(62));if(e=e.style,a!=null){for(var o in a)
!a.hasOwnProperty(o)||t!=null&&t.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",Ht=!0);for(var r in t)o=t[r],t.hasOwnProperty(r)&&a[r]!==o&&(CC(e,r,o),Ht=!0)}else for(var n in t)t.hasOwnProperty(
n)&&CC(e,n,t[n])}function Mx(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:
return!0}}var D6=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],
["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-\
profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opa\
city"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-nam\
e"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing",
"letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thick\
ness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethr\
oughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejo\
in"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transfo\
rm-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-\
hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writin\
gMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),M6=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ym(e){return M6.test(""+e)?"\
javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function jn(){}var _v=null;function Px(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===
3?e.parentNode:e}var Uu=null,Qu=null;function LC(e){var t=yc(e);if(t&&(e=t.stateNode)){var a=e[dr]||null;e:switch(e=t.stateNode,t.type){case"input":if(Rv(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.
name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Wr(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var o=a[t];if(o!==e&&o.form===e.form){var r=o[dr]||null;if(!r)throw Error(ce(90));
Rv(o,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<a.length;t++)o=a[t],o.form===e.form&&xI(o)}break e;case"textarea":yI(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Zu(e,!!a.
multiple,t,!1)}}}var $0=!1;function SI(e,t,a){if($0)return e(t,a);$0=!0;try{var o=e(t);return o}finally{if($0=!1,(Uu!==null||Qu!==null)&&(rh(),Uu&&(t=Uu,e=Qu,Qu=Uu=null,LC(t),e)))for(t=0;t<e.length;t++)LC(e[t])}}function Kf(e,t){var a=e.stateNode;
if(a===null)return null;var o=a[dr]||null;if(o===null)return null;a=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouse\
MoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(
ce(231,t,typeof a));return a}var As=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ev=!1;if(As)try{Du={},Object.defineProperty(Du,"passive",{get:function(){Ev=!0}}),window.addEventListener("test",
Du,Du),window.removeEventListener("test",Du,Du)}catch{Ev=!1}var Du,wl=null,Ox=null,Zm=null;function CI(){if(Zm)return Zm;var e,t=Ox,a=t.length,o,r="value"in wl?wl.value:wl.textContent,n=r.length;for(e=0;e<a&&t[e]===r[e];e++);var i=a-e;for(o=
1;o<=i&&t[a-o]===r[n-o];o++);return Zm=r.slice(e,1<o?1-o:void 0)}function Qm(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Mm(){return!0}function IC(){return!1}function Wo(e){
function t(a,o,r,n,i){this._reactName=a,this._targetInst=r,this.type=o,this.nativeEvent=n,this.target=i,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(a=e[c],this[c]=a?a(n):n[c]);return this.isDefaultPrevented=(n.defaultPrevented!=
null?n.defaultPrevented:n.returnValue===!1)?Mm:IC,this.isPropagationStopped=IC,this}return sa(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!=
"unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Mm)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Mm)},persist:function(){},
isPersistent:Mm}),t}var Ul={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},G1=Wo(Ul),pd=sa({},Ul,{view:0,detail:0}),P6=Wo(pd),K0,X0,Sf,$1=sa({},pd,{screenX:0,screenY:0,
clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nx,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},
movementX:function(e){return"movementX"in e?e.movementX:(e!==Sf&&(Sf&&e.type==="mousemove"?(K0=e.screenX-Sf.screenX,X0=e.screenY-Sf.screenY):X0=K0=0,Sf=e),K0)},movementY:function(e){return"movementY"in e?e.movementY:X0}}),TC=Wo($1),O6=sa({},
$1,{dataTransfer:0}),N6=Wo(O6),B6=sa({},pd,{relatedTarget:0}),W0=Wo(B6),z6=sa({},Ul,{animationName:0,elapsedTime:0,pseudoElement:0}),F6=Wo(z6),q6=sa({},Ul,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),
U6=Wo(q6),H6=sa({},Ul,{data:0}),AC=Wo(H6),V6={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unide\
ntified"},j6={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"\
Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},G6={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};
function $6(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=G6[e])?!!t[e]:!1}function Nx(){return $6}var K6=sa({},pd,{key:function(e){if(e.key){var t=V6[e.key]||e.key;if(t!=="Unidentified")return t}return e.type===
"keypress"?(e=Qm(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?j6[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nx,charCode:function(e){
return e.type==="keypress"?Qm(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Qm(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),X6=Wo(K6),W6=sa({},$1,{pointerId:0,
width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),RC=Wo(W6),Y6=sa({},Ul,{submitter:0}),Z6=Wo(Y6),Q6=sa({},pd,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,
getModifierState:Nx}),J6=Wo(Q6),eN=sa({},Ul,{propertyName:0,elapsedTime:0,pseudoElement:0}),tN=Wo(eN),aN=sa({},$1,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:
"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),oN=Wo(aN),rN=sa({},Ul,{newState:0,oldState:0,source:0}),nN=Wo(rN),sN=[9,13,27,32],Bx=As&&"CompositionEvent"in window,Mf=null;As&&"documentMode"in document&&
(Mf=document.documentMode);var lN=As&&"TextEvent"in window&&!Mf,LI=As&&(!Bx||Mf&&8<Mf&&11>=Mf),_C=" ",EC=!1;function II(e,t){switch(e){case"keyup":return sN.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mo\
usedown":case"focusout":return!0;default:return!1}}function TI(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Hu=!1;function iN(e,t){switch(e){case"compositionend":return TI(t);case"keypress":return t.which!==32?null:(EC=
!0,_C);case"textInput":return e=t.data,e===_C&&EC?null:e;default:return null}}function uN(e,t){if(Hu)return e==="compositionend"||!Bx&&II(e,t)?(e=CI(),Zm=Ox=wl=null,Hu=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||
t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return LI&&t.locale!=="ko"?null:t.data;default:return null}}var cN={color:!0,
date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function DC(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!cN[e.type]:t==="text\
area"}function AI(e,t,a,o){Uu?Qu?Qu.push(o):Qu=[o]:Uu=o,t=q1(t,"onChange"),0<t.length&&(a=new G1("onChange","change",null,a,o),e.push({event:a,listeners:t}))}var Pf=null,Xf=null;function fN(e){ST(e,0)}function K1(e){var t=_f(e);if(xI(t))return e}
function MC(e,t){if(e==="change")return t}var RI=!1;As&&(As?(Om="oninput"in document,Om||(Y0=document.createElement("div"),Y0.setAttribute("oninput","return;"),Om=typeof Y0.oninput=="function"),Pm=Om):Pm=!1,RI=Pm&&(!document.documentMode||9<
document.documentMode));var Pm,Om,Y0;function PC(){Pf&&(Pf.detachEvent("onpropertychange",_I),Xf=Pf=null)}function _I(e){if(e.propertyName==="value"&&K1(Xf)){var t=[];AI(t,Xf,e,Px(e)),SI(fN,t)}}function dN(e,t,a){e==="focusin"?(PC(),Pf=t,Xf=
a,Pf.attachEvent("onpropertychange",_I)):e==="focusout"&&PC()}function pN(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return K1(Xf)}function mN(e,t){if(e==="click")return K1(t)}function hN(e,t){if(e==="input"||e==="change")return K1(
t)}function gN(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Dr=typeof Object.is=="function"?Object.is:gN;function Wf(e,t){if(Dr(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(
e),o=Object.keys(t);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var r=a[o];if(!Tv.call(t,r)||!Dr(e[r],t[r]))return!1}return!0}function Dv(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||
e.body}catch{return e.body}}function OC(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function NC(e,t){var a=OC(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=t&&o>=t)return{node:a,offset:t-e};e=o}e:{for(;a;){if(a.
nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=OC(a)}}function EI(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?EI(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(
t)&16):!1:!1}function DI(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Dv(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="\
string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Dv(e.document)}return t}function zx(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type===
"password")||t==="textarea"||e.contentEditable==="true")}var vN=As&&"documentMode"in document&&11>=document.documentMode,Vu=null,Mv=null,Of=null,Pv=!1;function BC(e,t,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Pv||Vu==
null||Vu!==Dv(o)||(o=Vu,"selectionStart"in o&&zx(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,
focusOffset:o.focusOffset}),Of&&Wf(Of,o)||(Of=o,o=q1(Mv,"onSelect"),0<o.length&&(t=new G1("onSelect","select",null,t,a),e.push({event:t,listeners:o}),t.target=Vu)))}function xi(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webk\
it"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var ju={animationend:xi("Animation","AnimationEnd"),animationiteration:xi("Animation","AnimationIteration"),animationstart:xi("Animation","AnimationStart"),transitionrun:xi("Transition","TransitionRun"),
transitionstart:xi("Transition","TransitionStart"),transitioncancel:xi("Transition","TransitionCancel"),transitionend:xi("Transition","TransitionEnd")},Z0={},MI={};As&&(MI=document.createElement("div").style,"AnimationEvent"in window||(delete ju.
animationend.animation,delete ju.animationiteration.animation,delete ju.animationstart.animation),"TransitionEvent"in window||delete ju.transitionend.transition);function qi(e){if(Z0[e])return Z0[e];if(!ju[e])return e;var t=ju[e],a;for(a in t)
if(t.hasOwnProperty(a)&&a in MI)return Z0[e]=t[a];return e}var PI=qi("animationend"),OI=qi("animationiteration"),NI=qi("animationstart"),xN=qi("transitionrun"),bN=qi("transitionstart"),yN=qi("transitioncancel"),BI=qi("transitionend"),zI=new Map,
Ov="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError g\
otPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut point\
erOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ov.push("scrollEnd");function wn(e,t){zI.set(e,
t),Fi(t,[e])}var wN=0;function Rs(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=yn.identifierPrefix;var a=wN++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function zC(e){if(e==null||typeof e==
"string")return e;var t=null,a=nc;if(a!==null)for(var o=0;o<a.length;o++){var r=e[a[o]];if(r!=null){if(r==="none")return"none";t=t==null?r:t+(" "+r)}}return t??e.default}function Os(e,t){return e=zC(e),t=zC(t),t==null?e==="auto"?null:e:t===
"auto"?null:t}var b1=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&
typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},$r=[],Gu=0,Fx=0;
function X1(){for(var e=Gu,t=Fx=Gu=0;t<e;){var a=$r[t];$r[t++]=null;var o=$r[t];$r[t++]=null;var r=$r[t];$r[t++]=null;var n=$r[t];if($r[t++]=null,o!==null&&r!==null){var i=o.pending;i===null?r.next=r:(r.next=i.next,i.next=r),o.pending=r}n!==
0&&FI(a,r,n)}}function W1(e,t,a,o){$r[Gu++]=e,$r[Gu++]=t,$r[Gu++]=a,$r[Gu++]=o,Fx|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function qx(e,t,a,o){return W1(e,t,a,o),y1(e)}function Ui(e,t){return W1(e,null,null,t),y1(e)}function FI(e,t,a){
e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var r=!1,n=e.return;n!==null;)n.childLanes|=a,o=n.alternate,o!==null&&(o.childLanes|=a),n.tag===22&&(e=n.stateNode,e===null||e._visibility&1||(r=!0)),e=n,n=n.return;return e.tag===3?(n=
e.stateNode,r&&t!==null&&(r=31-_r(a),e=n.hiddenUpdates,o=e[r],o===null?e[r]=[t]:o.push(t),t.lane=a|536870912),n):null}function y1(e){if(50<Gf)throw Gf=0,i1=null,Error(ce(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:
null}var $u={};function kN(e,t,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=
this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ur(e,t,a,o){return new kN(e,t,a,o)}function Ux(e){return e=e.prototype,!(!e||!e.
isReactComponent)}function Is(e,t){var a=e.alternate;return a===null?(a=ur(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=
0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:
{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function qI(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=
0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=
a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Jm(e,t,a,o,r,n){var i=0;if(o=e,typeof o=="function")Ux(o)&&(i=1);else if(typeof o==
"string")i=XB(e,a,Kn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(o){case kv:return e=ur(31,a,t,r),e.elementType=kv,e.lanes=n,e;case Fu:return Ii(a.children,r,n,t);case oI:i=8,r|=24;break;case bv:return e=ur(12,a,t,r|2),
e.elementType=bv,e.lanes=n,e;case yv:return e=ur(13,a,t,r),e.elementType=yv,e.lanes=n,e;case wv:return e=ur(19,a,t,r),e.elementType=wv,e.lanes=n,e;case u6:case Sv:return e=r|32,e=ur(30,a,t,e),e.elementType=Sv,e.lanes=n,e.stateNode={autoName:null,
paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case Vn:i=10;break e;case rI:i=9;break e;case Ax:i=11;break e;case Rx:i=14;break e;case vl:i=16,o=null;break e}i=29,a=Error(ce(130,e===null?"null":
typeof e,"")),o=null}return t=ur(i,a,t,r),t.elementType=e,t.type=o,t.lanes=n,t}function Ii(e,t,a,o){return e=ur(7,e,o,t),e.lanes=a,e}function Q0(e,t,a){return e=ur(6,e,null,t),e.lanes=a,e}function UI(e){var t=ur(18,null,null,0);return t.stateNode=
e,t}function J0(e,t,a){return t=ur(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var FC=new WeakMap;function Yr(e,t){if(typeof e=="obj\
ect"&&e!==null){var a=FC.get(e);return a!==void 0?a:(t={value:e,source:t,stack:vC(t)},FC.set(e,t),t)}return{value:e,source:t,stack:vC(t)}}var Ku=[],Xu=0,w1=null,Yf=0,Kr=[],Xr=0,Nl=null,Gn=1,$n="";function Cs(e,t){Ku[Xu++]=Yf,Ku[Xu++]=w1,w1=
e,Yf=t}function HI(e,t,a){Kr[Xr++]=Gn,Kr[Xr++]=$n,Kr[Xr++]=Nl,Nl=e;var o=Gn;e=$n;var r=32-_r(o)-1;o&=~(1<<r),a+=1;var n=32-_r(t)+r;if(30<n){var i=r-r%5;n=(o&(1<<i)-1).toString(32),o>>=i,r-=i,Gn=1<<32-_r(t)+r|a<<r|o,$n=n+e}else Gn=1<<n|a<<r|
o,$n=e}function Y1(e){e.return!==null&&(Cs(e,1),HI(e,1,0))}function Hx(e){for(;e===w1;)w1=Ku[--Xu],Ku[Xu]=null,Yf=Ku[--Xu],Ku[Xu]=null;for(;e===Nl;)Nl=Kr[--Xr],Kr[Xr]=null,$n=Kr[--Xr],Kr[Xr]=null,Gn=Kr[--Xr],Kr[Xr]=null}function VI(e,t){Kr[Xr++]=
Gn,Kr[Xr++]=$n,Kr[Xr++]=Nl,Gn=t.id,$n=t.overflow,Nl=e}var io=null,ua=null,At=!1,Tl=null,Zr=!1,Nv=Error(ce(519));function Bl(e){var t=Error(ce(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Zf(Yr(t,e)),Nv}
function qC(e){var t=e.stateNode,a=e.type,o=e.memoizedProps;switch(t[bo]=e,t[dr]=o,a){case"dialog":Pt("cancel",t),Pt("close",t);break;case"iframe":case"object":case"embed":Pt("load",t);break;case"video":case"audio":for(a=0;a<td.length;a++)Pt(
td[a],t);break;case"source":Pt("error",t);break;case"img":case"image":case"link":Pt("error",t),Pt("load",t);break;case"details":Pt("toggle",t);break;case"input":Pt("invalid",t),bI(t,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.
name,!0);break;case"select":Pt("invalid",t);break;case"textarea":Pt("invalid",t),wI(t,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||o.suppressHydrationWarning===
!0||LT(t.textContent,a)?(o.popover!=null&&(Pt("beforetoggle",t),Pt("toggle",t)),o.onScroll!=null&&Pt("scroll",t),o.onScrollEnd!=null&&Pt("scrollend",t),o.onClick!=null&&(t.onclick=jn),t=!0):t=!1,t||Bl(e,!0)}function k1(e){for(io=e.return;io;)
switch(io.tag){case 5:case 31:case 13:Zr=!1;return;case 27:case 3:Zr=!0;return;default:io=io.return}}function Mu(e){if(e!==io)return!1;if(!At)return k1(e),At=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!==
"button")||yx(e.type,e.memoizedProps)),a=!a),a&&ua&&Bl(e),k1(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ce(317));ua=NL(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ce(317));
ua=NL(e)}else t===27?(t=ua,Hl(e.type)?(e=Cx,Cx=null,ua=e):ua=t):ua=io?Qr(e.stateNode.nextSibling):null;return!0}function _i(){ua=io=null,At=!1}function ev(){var e=Tl;return e!==null&&(lr===null?lr=e:lr.push.apply(lr,e),Tl=null),e}function Zf(e){
Tl===null?Tl=[e]:Tl.push(e)}var Bv=Yn(null),Hi=null,Ls=null;function kl(e,t,a){ca(Bv,t._currentValue),t._currentValue=a}function Ts(e){e._currentValue=Bv.current,wo(Bv)}function e1(e,t,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==
t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===a)break;e=e.return}}function zv(e,t,a,o){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var n=r.dependencies;if(n!==null){var i=r.child;
n=n.firstContext;e:for(;n!==null;){var c=n;n=r;for(var p=0;p<t.length;p++)if(c.context===t[p]){n.lanes|=a,c=n.alternate,c!==null&&(c.lanes|=a),e1(n.return,a,e),o||(i=null);break e}n=c.next}}else if(r.tag===18){if(i=r.return,i===null)throw Error(
ce(341));i.lanes|=a,n=i.alternate,n!==null&&(n.lanes|=a),e1(i,a,e),i=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=a,i=r.alternate,i!==null&&(i.lanes|=a),e1(r.return,a,e),i=r.child,i=i!==null?i.sibling:
null):i=r.child;if(i!==null)i.return=r;else for(i=r;i!==null;){if(i===e){i=null;break}if(r=i.sibling,r!==null){r.return=i.return,i=r;break}i=i.return}r=i}}function Ei(e,t,a,o){e=null;for(var r=t,n=!1;r!==null;){if(!n){if((r.flags&524288)!==
0)n=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var i=r.alternate;if(i===null)throw Error(ce(387));if(i=i.memoizedProps,i!==null){var c=r.type;Dr(r.pendingProps.value,i.value)||(e!==null?e.push(c):e=[c])}}else if(r===m1.current){if(i=
r.alternate,i===null)throw Error(ce(387));i.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(gc):e=[gc])}r=r.return}return e!==null&&zv(t,e,a,o),t.flags|=262144,e!==null}function S1(e){for(e=e.firstContext;e!==null;){
if(!Dr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Di(e){Hi=e,Ls=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function yo(e){return jI(Hi,e)}function Nm(e,t){return Hi===null&&Di(e),jI(e,t)}function jI(e,t){
var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Ls===null){if(e===null)throw Error(ce(308));Ls=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ls=Ls.next=t;return a}var SN=typeof AbortController<"u"?AbortController:
function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},CN=Ya.unstable_scheduleCallback,LN=Ya.unstable_NormalPriority,Ua={$$typeof:Vn,Consumer:null,
Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Vx(){return{controller:new SN,data:new Map,refCount:0}}function md(e){e.refCount--,e.refCount===0&&CN(LN,function(){e.controller.abort()})}function UC(e,t){if((e.
pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var o=t[e];a.indexOf(o)===-1&&a.push(o)}}}var Ef=null;function IN(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Nf=null,
Fv=0,Mi=0,Ju=null;function TN(e,t){if(Nf===null){var a=Nf=[];Fv=0,Mi=vb(),Ju={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Fv++,t.then(HC,HC),t}function HC(){if(--Fv===0&&(Ef=null,Nf!==null)){Ju!==null&&(Ju.status="fulf\
illed");var e=Nf;Nf=null,Mi=0,Ju=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function AN(e,t){var a=[],o={status:"pending",value:null,reason:null,then:function(r){a.push(r)}};return e.then(function(){o.status="fulfilled",o.value=t;for(var r=0;r<
a.length;r++)(0,a[r])(t)},function(r){for(o.status="rejected",o.reason=r,r=0;r<a.length;r++)(0,a[r])(void 0)}),o}var VC=pt.S;pt.S=function(e,t){if(iT=Ar(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&TN(e,t),Ef!==null)for(var a=pc;a!==
null;)UC(a,Ef),a=a.next;if(a=e.types,a!==null){for(var o=pc;o!==null;)UC(o,a),o=o.next;if(Mi!==0){o=Ef,o===null&&(o=Ef=[]);for(var r=0;r<a.length;r++){var n=a[r];o.indexOf(n)===-1&&o.push(n)}}}VC!==null&&VC(e,t)};var Ti=Yn(null);function jx(){
var e=Ti.current;return e!==null?e:na.pooledCache}function t1(e,t){t===null?ca(Ti,Ti.current):ca(Ti,t.pool)}function GI(){var e=jx();return e===null?null:{parent:Ua._currentValue,pool:e}}var wc=Error(ce(460)),Gx=Error(ce(474)),Z1=Error(ce(542)),
C1={then:function(){}};function jC(e){return e=e.status,e==="fulfilled"||e==="rejected"}function $I(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(jn,jn),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,
$C(e),e===void 0&&!("reason"in t)?Error(ce(600)):e;default:if(typeof t.status=="string")t.then(jn,jn);else{if(e=na,e!==null&&100<e.shellSuspendCounter)throw Error(ce(482));e=t,e.status="pending",e.then(function(o){if(t.status==="pending"){var r=t;
r.status="fulfilled",r.value=o}},function(o){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=o}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,$C(e),e}throw Ai=t,wc}}function wi(e){try{var t=e.
_init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ai=a,wc):a}}var Ai=null;function GC(){if(Ai===null)throw Error(ce(459));var e=Ai;return Ai=null,e}function $C(e){if(e===wc||e===Z1)throw Error(
ce(483))}var ec=null,Qf=0;function Bm(e){var t=Qf;return Qf+=1,ec===null&&(ec=[]),$I(ec,e,t)}function ml(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function zm(e,t){throw t.$$typeof===i6?Error(ce(525)):(e=Object.prototype.toString.call(t),Error(
ce(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function KI(e){function t(L,T){if(e){var E=L.deletions;E===null?(L.deletions=[T],L.flags|=16):E.push(T)}}function a(L,T){if(!e)return null;for(;T!==null;)t(
L,T),T=T.sibling;return null}function o(L){for(var T=new Map;L!==null;)L.key===null?T.set(L.index,L):T.set(L.key,L),L=L.sibling;return T}function r(L,T){return L=Is(L,T),L.index=0,L.sibling=null,L}function n(L,T,E){return L.index=E,e?(E=L.alternate,
E!==null?(E=E.index,E<T?(L.flags|=2,T):E):(L.flags|=134217730,T)):(L.flags|=1048576,T)}function i(L){return e&&L.alternate===null&&(L.flags|=134217730),L}function c(L,T,E,q){return T===null||T.tag!==6?(T=Q0(E,L.mode,q),T.return=L,T):(T=r(T,
E),T.return=L,T)}function p(L,T,E,q){var G=E.type;return G===Fu?(L=k(L,T,E.props.children,q,E.key),ml(L,E),L):T!==null&&(T.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===vl&&wi(G)===T.type)?(T=r(T,E.props),ml(T,E),T.return=L,T):
(T=Jm(E.type,E.key,E.props,null,L.mode,q),ml(T,E),T.return=L,T)}function m(L,T,E,q){return T===null||T.tag!==4||T.stateNode.containerInfo!==E.containerInfo||T.stateNode.implementation!==E.implementation?(T=J0(E,L.mode,q),T.return=L,T):(T=r(
T,E.children||[]),T.return=L,T)}function k(L,T,E,q,G){return T===null||T.tag!==7?(T=Ii(E,L.mode,q,G),T.return=L,T):(T=r(T,E),T.return=L,T)}function b(L,T,E){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return T=Q0(""+
T,L.mode,E),T.return=L,T;if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Am:return E=Jm(T.type,T.key,T.props,null,L.mode,E),ml(E,T),E.return=L,E;case Af:return T=J0(T,L.mode,E),T.return=L,T;case vl:return T=wi(T),b(L,T,E)}if(Rf(T)||
kf(T))return T=Ii(T,L.mode,E,null),T.return=L,T;if(typeof T.then=="function")return b(L,Bm(T),E);if(T.$$typeof===Vn)return b(L,Nm(L,T),E);zm(L,T)}return null}function w(L,T,E,q){var G=T!==null?T.key:null;if(typeof E=="string"&&E!==""||typeof E==
"number"||typeof E=="bigint")return G!==null?null:c(L,T,""+E,q);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case Am:return E.key===G?p(L,T,E,q):null;case Af:return E.key===G?m(L,T,E,q):null;case vl:return E=wi(E),w(L,T,E,q)}if(Rf(E)||
kf(E))return G!==null?null:k(L,T,E,q,null);if(typeof E.then=="function")return w(L,T,Bm(E),q);if(E.$$typeof===Vn)return w(L,T,Nm(L,E),q);zm(L,E)}return null}function S(L,T,E,q,G){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q==
"bigint")return L=L.get(E)||null,c(T,L,""+q,G);if(typeof q=="object"&&q!==null){switch(q.$$typeof){case Am:return L=L.get(q.key===null?E:q.key)||null,p(T,L,q,G);case Af:return L=L.get(q.key===null?E:q.key)||null,m(T,L,q,G);case vl:return q=
wi(q),S(L,T,E,q,G)}if(Rf(q)||kf(q))return L=L.get(E)||null,k(T,L,q,G,null);if(typeof q.then=="function")return S(L,T,E,Bm(q),G);if(q.$$typeof===Vn)return S(L,T,E,Nm(T,q),G);zm(T,q)}return null}function O(L,T,E,q){for(var G=null,Y=null,Q=T,X=T=
0,ne=null;Q!==null&&X<E.length;X++){Q.index>X?(ne=Q,Q=null):ne=Q.sibling;var de=w(L,Q,E[X],q);if(de===null){Q===null&&(Q=ne);break}e&&Q&&de.alternate===null&&t(L,Q),T=n(de,T,X),Y===null?G=de:Y.sibling=de,Y=de,Q=ne}if(X===E.length)return a(L,
Q),At&&Cs(L,X),G;if(Q===null){for(;X<E.length;X++)Q=b(L,E[X],q),Q!==null&&(T=n(Q,T,X),Y===null?G=Q:Y.sibling=Q,Y=Q);return At&&Cs(L,X),G}for(Q=o(Q);X<E.length;X++)ne=S(Q,L,X,E[X],q),ne!==null&&(e&&(de=ne.alternate,de!==null&&Q.delete(de.key===
null?X:de.key)),T=n(ne,T,X),Y===null?G=ne:Y.sibling=ne,Y=ne);return e&&Q.forEach(function(Se){return t(L,Se)}),At&&Cs(L,X),G}function H(L,T,E,q){if(E==null)throw Error(ce(151));for(var G=null,Y=null,Q=T,X=T=0,ne=null,de=E.next();Q!==null&&!de.
done;X++,de=E.next()){Q.index>X?(ne=Q,Q=null):ne=Q.sibling;var Se=w(L,Q,de.value,q);if(Se===null){Q===null&&(Q=ne);break}e&&Q&&Se.alternate===null&&t(L,Q),T=n(Se,T,X),Y===null?G=Se:Y.sibling=Se,Y=Se,Q=ne}if(de.done)return a(L,Q),At&&Cs(L,X),
G;if(Q===null){for(;!de.done;X++,de=E.next())de=b(L,de.value,q),de!==null&&(T=n(de,T,X),Y===null?G=de:Y.sibling=de,Y=de);return At&&Cs(L,X),G}for(Q=o(Q);!de.done;X++,de=E.next())de=S(Q,L,X,de.value,q),de!==null&&(e&&(ne=de.alternate,ne!==null&&
Q.delete(ne.key===null?X:ne.key)),T=n(de,T,X),Y===null?G=de:Y.sibling=de,Y=de);return e&&Q.forEach(function(Ae){return t(L,Ae)}),At&&Cs(L,X),G}function B(L,T,E,q){if(typeof E=="object"&&E!==null&&E.type===Fu&&E.key===null&&E.props.ref===void 0&&
(E=E.props.children),typeof E=="object"&&E!==null){switch(E.$$typeof){case Am:e:{for(var G=E.key;T!==null;){if(T.key===G){if(G=E.type,G===Fu){if(T.tag===7){a(L,T.sibling),q=r(T,E.props.children),ml(q,E),q.return=L,L=q;break e}}else if(T.elementType===
G||typeof G=="object"&&G!==null&&G.$$typeof===vl&&wi(G)===T.type){a(L,T.sibling),q=r(T,E.props),ml(q,E),q.return=L,L=q;break e}a(L,T);break}else t(L,T);T=T.sibling}E.type===Fu?(q=Ii(E.props.children,L.mode,q,E.key),ml(q,E),q.return=L,L=q):(q=
Jm(E.type,E.key,E.props,null,L.mode,q),ml(q,E),q.return=L,L=q)}return i(L);case Af:e:{for(G=E.key;T!==null;){if(T.key===G)if(T.tag===4&&T.stateNode.containerInfo===E.containerInfo&&T.stateNode.implementation===E.implementation){a(L,T.sibling),
q=r(T,E.children||[]),q.return=L,L=q;break e}else{a(L,T);break}else t(L,T);T=T.sibling}q=J0(E,L.mode,q),q.return=L,L=q}return i(L);case vl:return E=wi(E),B(L,T,E,q)}if(Rf(E))return O(L,T,E,q);if(kf(E)){if(G=kf(E),typeof G!="function")throw Error(
ce(150));return E=G.call(E),H(L,T,E,q)}if(typeof E.then=="function")return B(L,T,Bm(E),q);if(E.$$typeof===Vn)return B(L,T,Nm(L,E),q);zm(L,E)}return typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint"?(E=""+E,T!==null&&T.tag===
6?(a(L,T.sibling),q=r(T,E),q.return=L,L=q):(a(L,T),q=Q0(E,L.mode,q),q.return=L,L=q),i(L)):a(L,T)}return function(L,T,E,q){try{Qf=0;var G=B(L,T,E,q);return ec=null,G}catch(Q){if(Q===wc||Q===Z1)throw Q;var Y=ur(29,Q,null,L.mode);return Y.lanes=
q,Y.return=L,Y}}}var Pi=KI(!0),XI=KI(!1),xl=!1;function $x(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qv(e,t){e=e.updateQueue,
t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Al(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Rl(e,t,a){
var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Gt&2)!==0){var r=o.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),o.pending=t,t=y1(e),FI(e,null,a),t}return W1(e,o,t,a),y1(e)}function Bf(e,t,a){if(t=t.updateQueue,t!==null&&
(t=t.shared,(a&4194048)!==0)){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,fI(e,a)}}function tv(e,t){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var r=null,n=null;if(a=a.firstBaseUpdate,a!==null){do{var i={lane:a.
lane,tag:a.tag,payload:a.payload,callback:null,next:null};n===null?r=n=i:n=n.next=i,a=a.next}while(a!==null);n===null?r=n=t:n=n.next=t}else r=n=t;a={baseState:o.baseState,firstBaseUpdate:r,lastBaseUpdate:n,shared:o.shared,callbacks:o.callbacks},
e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Uv=!1;function zf(){if(Uv){var e=Ju;if(e!==null)throw e}}function Ff(e,t,a,o){Uv=!1;var r=e.updateQueue;xl=!1;var n=r.firstBaseUpdate,i=r.
lastBaseUpdate,c=r.shared.pending;if(c!==null){r.shared.pending=null;var p=c,m=p.next;p.next=null,i===null?n=m:i.next=m,i=p;var k=e.alternate;k!==null&&(k=k.updateQueue,c=k.lastBaseUpdate,c!==i&&(c===null?k.firstBaseUpdate=m:c.next=m,k.lastBaseUpdate=
p))}if(n!==null){var b=r.baseState;i=0,k=m=p=null,c=n;do{var w=c.lane&-536870913,S=w!==c.lane;if(S?(Bt&w)===w:(o&w)===w){w!==0&&w===Mi&&(Uv=!0),k!==null&&(k=k.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var O=e,H=c;
w=t;var B=a;switch(H.tag){case 1:if(O=H.payload,typeof O=="function"){b=O.call(B,b,w);break e}b=O;break e;case 3:O.flags=O.flags&-65537|128;case 0:if(O=H.payload,w=typeof O=="function"?O.call(B,b,w):O,w==null)break e;b=sa({},b,w);break e;case 2:
xl=!0}}w=c.callback,w!==null&&(e.flags|=64,S&&(e.flags|=8192),S=r.callbacks,S===null?r.callbacks=[w]:S.push(w))}else S={lane:w,tag:c.tag,payload:c.payload,callback:c.callback,next:null},k===null?(m=k=S,p=b):k=k.next=S,i|=w;if(c=c.next,c===null){
if(c=r.shared.pending,c===null)break;S=c,c=S.next,S.next=null,r.lastBaseUpdate=S,r.shared.pending=null}}while(!0);k===null&&(p=b),r.baseState=p,r.firstBaseUpdate=m,r.lastBaseUpdate=k,n===null&&(r.shared.lanes=0),ql|=i,e.lanes=i,e.memoizedState=
b}}function WI(e,t){if(typeof e!="function")throw Error(ce(191,e));e.call(t)}function YI(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)WI(a[e],t)}var zl=Yn(null),L1=Yn(0);function KC(e,t){e=Ms,ca(L1,e),ca(zl,t),
Ms=e|t.baseLanes}function Hv(){ca(L1,Ms),ca(zl,zl.current)}function Kx(){Ms=L1.current,wo(zl),wo(L1)}var Co=Yn(null),No=null;function _l(e){var t=e.alternate;ca(ko,ko.current&1),ca(Co,e),No===null&&(t===null||zl.current!==null||t.memoizedState!==
null)&&(No=e)}function Vv(e){ca(ko,ko.current),ca(Co,e),No===null&&(No=e)}function ZI(e){e.tag===22?(ca(ko,ko.current),ca(Co,e),No===null&&(No=e)):El()}function El(){ca(ko,ko.current),ca(Co,Co.current)}function Lr(e){wo(Co),No===e&&(No=null),
wo(ko)}var ko=Yn(0);function Jf(e,t){ca(Co,Co.current),ca(ko,t)}function Xx(e){wo(ko),wo(Co),No===e&&(No=null)}function I1(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Sx(a)||wb(a)))return t}else if(t.
tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}
t.sibling.return=t.return,t=t.sibling}return null}var _s=0,Ct=null,ea=null,qa=null,T1=!1,tc=!1,Oi=!1,A1=0,ed=0,ac=null,RN=0;function _a(){throw Error(ce(321))}function Wx(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Dr(
e[a],t[a]))return!1;return!0}function Yx(e,t,a,o,r,n){return _s=n,Ct=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,pt.H=e===null||e.memoizedState===null?A2:R2,Oi=!1,n=a(o,r),Oi=!1,tc&&(n=JI(t,a,o,r)),QI(e),n}function QI(e){pt.H=R1;var t=ea!==
null&&ea.next!==null;if(_s=0,qa=ea=Ct=null,T1=!1,ed=0,ac=null,t)throw Error(ce(300));e===null||Ha||(e=e.dependencies,e!==null&&S1(e)&&(Ha=!0))}function JI(e,t,a,o){Ct=e;var r=0;do{if(tc&&(ac=null),ed=0,tc=!1,25<=r)throw Error(ce(301));if(r+=
1,qa=ea=null,e.updateQueue!=null){var n=e.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}pt.H=BN,n=t(a,o)}while(tc);return n}function _N(){var e=pt.H,t=e.useState()[0];return t=typeof t.then==
"function"?hd(t):t,e=e.useState()[0],(ea!==null?ea.memoizedState:null)!==e&&(Ct.flags|=1024),t}function Zx(){var e=A1!==0;return A1=0,e}function Qx(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Jx(e){if(T1){for(e=e.
memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}T1=!1}_s=0,qa=ea=Ct=null,tc=!1,ed=A1=0,ac=null}function Xo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qa===null?Ct.memoizedState=
qa=e:qa=qa.next=e,qa}function Na(){if(ea===null){var e=Ct.alternate;e=e!==null?e.memoizedState:null}else e=ea.next;var t=qa===null?Ct.memoizedState:qa.next;if(t!==null)qa=t,ea=e;else{if(e===null)throw Ct.alternate===null?Error(ce(467)):Error(
ce(310));ea=e,e={memoizedState:ea.memoizedState,baseState:ea.baseState,baseQueue:ea.baseQueue,queue:ea.queue,next:null},qa===null?Ct.memoizedState=qa=e:qa=qa.next=e}return qa}function Q1(){return{lastEffect:null,events:null,stores:null,memoCache:null}}
function hd(e){var t=ed;return ed+=1,ac===null&&(ac=[]),e=$I(ac,e,t),t=Ct,(qa===null?t.memoizedState:qa.next)===null&&(t=t.alternate,pt.H=t===null||t.memoizedState===null?A2:R2),e}function J1(e){if(e!==null&&typeof e=="object"){if(typeof e.
then=="function")return hd(e);if(e.$$typeof===f6)return;if(e.$$typeof===Vn)return yo(e)}throw Error(ce(438,String(e)))}function eb(e){var t=null,a=Ct.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var o=Ct.alternate;o!==null&&(o=o.updateQueue,
o!==null&&(o=o.memoCache,o!=null&&(t={data:o.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Q1(),Ct.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),
o=0;o<e;o++)a[o]=c6;return t.index++,a}function Es(e,t){return typeof t=="function"?t(e):t}function a1(e){var t=Na();return tb(t,ea,e)}function tb(e,t,a){var o=e.queue;if(o===null)throw Error(ce(311));o.lastRenderedReducer=a;var r=e.baseQueue,
n=o.pending;if(n!==null){if(r!==null){var i=r.next;r.next=n.next,n.next=i}t.baseQueue=r=n,o.pending=null}if(n=e.baseState,r===null)e.memoizedState=n;else{t=r.next;var c=i=null,p=null,m=t,k=!1;do{var b=m.lane&-536870913;if(b!==m.lane?(Bt&b)===
b:(_s&b)===b){var w=m.revertLane;if(w===0)p!==null&&(p=p.next={lane:0,revertLane:0,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),b===Mi&&(k=!0);else if((_s&w)===w){m=m.next,w===Mi&&(k=!0);continue}else
b={lane:0,revertLane:m.revertLane,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},p===null?(c=p=b,i=n):p=p.next=b,Ct.lanes|=w,ql|=w;b=m.action,Oi&&a(n,b),n=m.hasEagerState?m.eagerState:a(n,b)}else
w={lane:b,revertLane:m.revertLane,gesture:m.gesture,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},p===null?(c=p=w,i=n):p=p.next=w,Ct.lanes|=b,ql|=b;m=m.next}while(m!==null&&m!==t);if(p===null?i=n:p.next=c,
!Dr(n,e.memoizedState)&&(Ha=!0,k&&(a=Ju,a!==null)))throw a;e.memoizedState=n,e.baseState=i,e.baseQueue=p,o.lastRenderedState=n}return r===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function av(e){var t=Na(),a=t.queue;if(a===null)throw Error(
ce(311));a.lastRenderedReducer=e;var o=a.dispatch,r=a.pending,n=t.memoizedState;if(r!==null){a.pending=null;var i=r=r.next;do n=e(n,i.action),i=i.next;while(i!==r);Dr(n,t.memoizedState)||(Ha=!0),t.memoizedState=n,t.baseQueue===null&&(t.baseState=
n),a.lastRenderedState=n}return[n,o]}function e2(e,t,a){var o=Ct,r=Na(),n=At;if(n){if(a===void 0)throw Error(ce(407));a=a()}else a=t();var i=!Dr((ea||r).memoizedState,a);if(i&&(r.memoizedState=a,Ha=!0),r=r.queue,ab(o2.bind(null,o,r,e),[e]),
e=r.getSnapshot!==t||i||qa!==null&&(qa.memoizedState.tag&1)!==0,uc(e?9:8,{destroy:void 0},a2.bind(null,o,r,a,t),null),e){if(o.flags|=2048,na===null)throw Error(ce(349));n||(_s&127)!==0||t2(o,t,a)}return a}function t2(e,t,a){e.flags|=16384,e=
{getSnapshot:t,value:a},t=Ct.updateQueue,t===null?(t=Q1(),Ct.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function a2(e,t,a,o){t.value=a,t.getSnapshot=o,r2(t)&&n2(e)}function o2(e,t,a){return a(function(){r2(t)&&
n2(e)})}function r2(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Dr(e,a)}catch{return!0}}function n2(e){var t=Ui(e,2);t!==null&&cr(t,e,2)}function jv(e){var t=Xo();if(typeof e=="function"){var a=e;if(e=a(),Oi){yl(!0);try{a()}finally{
yl(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Es,lastRenderedState:e},t}function s2(e,t,a,o){return e.baseState=a,tb(e,ea,typeof o=="function"?o:Es)}function EN(e,t,a,o,r){if(th(
e))throw Error(ce(485));if(e=t.action,e!==null){var n={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){n.listeners.push(i)}};pt.T!==null?a(!0):n.isTransition=!1,o(n),a=t.pending,
a===null?(n.next=t.pending=n,l2(t,n)):(n.next=a.next,t.pending=a.next=n)}}function l2(e,t){var a=t.action,o=t.payload,r=e.state;if(t.isTransition){var n=pt.T,i={};i.types=n!==null?n.types:null,pt.T=i;try{var c=a(r,o),p=pt.S;p!==null&&p(i,c),
XC(e,t,c)}catch(m){Gv(e,t,m)}finally{n!==null&&i.types!==null&&(n.types=i.types),pt.T=n}}else try{n=a(r,o),XC(e,t,n)}catch(m){Gv(e,t,m)}}function XC(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){WC(e,t,o)},
function(o){return Gv(e,t,o)}):WC(e,t,a)}function WC(e,t,a){t.status="fulfilled",t.value=a,i2(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,l2(e,a)))}function Gv(e,t,a){var o=e.pending;if(e.pending=null,
o!==null){o=o.next;do t.status="rejected",t.reason=a,i2(t),t=t.next;while(t!==o)}e.action=null}function i2(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function u2(e,t){return t}function YC(e,t){if(At){var a=na.formState;if(a!==null){
e:{var o=Ct;if(At){if(ua){t:{for(var r=ua,n=Zr;r.nodeType!==8;){if(!n){r=null;break t}if(r=Qr(r.nextSibling),r===null){r=null;break t}}n=r.data,r=n==="F!"||n==="F"?r:null}if(r){ua=Qr(r.nextSibling),o=r.data==="F!";break e}}Bl(o)}o=!1}o&&(t=
a[0])}}return a=Xo(),a.memoizedState=a.baseState=t,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:u2,lastRenderedState:t},a.queue=o,a=L2.bind(null,Ct,o),o.dispatch=a,o=jv(!1),n=sb.bind(null,Ct,!1,o.queue),o=Xo(),r={state:t,dispatch:null,
action:e,pending:null},o.queue=r,a=EN.bind(null,Ct,r,n,a),r.dispatch=a,o.memoizedState=e,[t,a,!1]}function ZC(e){var t=Na();return c2(t,ea,e)}function c2(e,t,a){if(t=tb(e,t,u2)[0],e=a1(Es)[0],typeof t=="object"&&t!==null&&typeof t.then=="fu\
nction")try{var o=hd(t)}catch(i){throw i===wc?Z1:i}else o=t;t=Na();var r=t.queue,n=r.dispatch;return a!==t.memoizedState&&(Ct.flags|=2048,uc(9,{destroy:void 0},DN.bind(null,r,a),null)),[o,n,e]}function DN(e,t){e.action=t}function QC(e){var t=Na(),
a=ea;if(a!==null)return c2(t,a,e);Na(),t=t.memoizedState,a=Na();var o=a.queue.dispatch;return a.memoizedState=e,[t,o,!1]}function uc(e,t,a,o){return e={tag:e,create:a,deps:o,inst:t,next:null},t=Ct.updateQueue,t===null&&(t=Q1(),Ct.updateQueue=
t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,t.lastEffect=e),e}function f2(){return Na().memoizedState}function o1(e,t,a,o){var r=Xo();Ct.flags|=e,r.memoizedState=uc(1|t,{destroy:void 0},a,o===void 0?null:o)}
function eh(e,t,a,o){var r=Na();o=o===void 0?null:o;var n=r.memoizedState.inst;ea!==null&&o!==null&&Wx(o,ea.memoizedState.deps)?r.memoizedState=uc(t,n,a,o):(Ct.flags|=e,r.memoizedState=uc(1|t,n,a,o))}function JC(e,t){o1(8390656,8,e,t)}function ab(e,t){
eh(2048,8,e,t)}function MN(e){Ct.flags|=4;var t=Ct.updateQueue;if(t===null)t=Q1(),Ct.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function d2(e){var t=Na().memoizedState;return MN({ref:t,nextImpl:e}),function(){
if((Gt&2)!==0)throw Error(ce(440));return t.impl.apply(void 0,arguments)}}function p2(e,t){return eh(4,2,e,t)}function m2(e,t){return eh(4,4,e,t)}function h2(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="functi\
on"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function g2(e,t,a){a=a!=null?a.concat([e]):null,eh(4,4,h2.bind(null,t,e),a)}function ob(){}function v2(e,t){var a=Na();t=t===void 0?null:t;var o=a.memoizedState;
return t!==null&&Wx(t,o[1])?o[0]:(a.memoizedState=[e,t],e)}function x2(e,t){var a=Na();t=t===void 0?null:t;var o=a.memoizedState;if(t!==null&&Wx(t,o[1]))return o[0];if(o=e(),Oi){yl(!0);try{e()}finally{yl(!1)}}return a.memoizedState=[o,t],o}
function rb(e,t,a){return a===void 0||(_s&1073741824)!==0&&(Bt&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=cT(),Ct.lanes|=e,ql|=e,a)}function b2(e,t,a,o){return Dr(a,t)?a:zl.current!==null?(e=rb(e,a,o),Dr(e,t)||(Ha=!0),e):(_s&106)===
0||(_s&1073741824)!==0&&(Bt&261930)===0?(Ha=!0,e.memoizedState=a):(e=cT(),Ct.lanes|=e,ql|=e,t)}function y2(e,t,a,o,r){var n=$t.p;$t.p=n!==0&&8>n?n:8;var i=pt.T,c={};c.types=i!==null?i.types:null,pt.T=c,sb(e,!1,t,a);try{var p=r(),m=pt.S;if(m!==
null&&m(c,p),p!==null&&typeof p=="object"&&typeof p.then=="function"){var k=AN(p,o);qf(e,t,k,Er(e))}else qf(e,t,o,Er(e))}catch(b){qf(e,t,{then:function(){},status:"rejected",reason:b},Er())}finally{$t.p=n,i!==null&&c.types!==null&&(i.types=
c.types),pt.T=i}}function PN(){}function $v(e,t,a,o){if(e.tag!==5)throw Error(ce(476));var r=w2(e).queue;y2(e,r,t,Li,a===null?PN:function(){return k2(e),a(o)})}function w2(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Li,baseState:Li,
baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Es,lastRenderedState:Li},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Es,
lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function k2(e){var t=w2(e);t.next===null&&(t=e.alternate.memoizedState),qf(e,t.next.queue,{},Er())}function nb(){return yo(gc)}function S2(){return Na().
memoizedState}function C2(){return Na().memoizedState}function ON(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Er();e=Al(a);var o=Rl(t,e,a);o!==null&&(cr(o,t,a),Bf(o,t,a)),t={cache:Vx()},e.payload=t;return}t=t.return}}
function NN(e,t,a){var o=Er();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},th(e)?I2(t,a):(a=qx(e,t,a,o),a!==null&&(cr(a,e,o),T2(a,t,o)))}function L2(e,t,a){var o=Er();qf(e,t,a,o)}function qf(e,t,a,o){
var r={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(th(e))I2(t,r);else{var n=e.alternate;if(e.lanes===0&&(n===null||n.lanes===0)&&(n=t.lastRenderedReducer,n!==null))try{var i=t.lastRenderedState,c=n(
i,a);if(r.hasEagerState=!0,r.eagerState=c,Dr(c,i))return W1(e,t,r,0),na===null&&X1(),!1}catch{}if(a=qx(e,t,r,o),a!==null)return cr(a,e,o),T2(a,t,o),!0}return!1}function sb(e,t,a,o){if(o={lane:2,revertLane:vb(),gesture:null,action:o,hasEagerState:!1,
eagerState:null,next:null},th(e)){if(t)throw Error(ce(479))}else t=qx(e,a,o,2),t!==null&&cr(t,e,2)}function th(e){var t=e.alternate;return e===Ct||t!==null&&t===Ct}function I2(e,t){tc=T1=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.
next=t),e.pending=t}function T2(e,t,a){if((a&4194048)!==0){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,fI(e,a)}}var R1={readContext:yo,use:J1,useCallback:_a,useContext:_a,useEffect:_a,useImperativeHandle:_a,useLayoutEffect:_a,useInsertionEffect:_a,
useMemo:_a,useReducer:_a,useRef:_a,useState:_a,useDebugValue:_a,useDeferredValue:_a,useTransition:_a,useSyncExternalStore:_a,useId:_a,useHostTransitionStatus:_a,useFormState:_a,useActionState:_a,useOptimistic:_a,useMemoCache:_a,useCacheRefresh:_a,
useEffectEvent:_a},A2={readContext:yo,use:J1,useCallback:function(e,t){return Xo().memoizedState=[e,t===void 0?null:t],e},useContext:yo,useEffect:JC,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,o1(4194308,4,h2.bind(null,
t,e),a)},useLayoutEffect:function(e,t){return o1(4194308,4,e,t)},useInsertionEffect:function(e,t){o1(4,2,e,t)},useMemo:function(e,t){var a=Xo();t=t===void 0?null:t;var o=e();if(Oi){yl(!0);try{e()}finally{yl(!1)}}return a.memoizedState=[o,t],
o},useReducer:function(e,t,a){var o=Xo();if(a!==void 0){var r=a(t);if(Oi){yl(!0);try{a(t)}finally{yl(!1)}}}else r=t;return o.memoizedState=o.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},o.queue=
e,e=e.dispatch=NN.bind(null,Ct,e),[o.memoizedState,e]},useRef:function(e){var t=Xo();return e={current:e},t.memoizedState=e},useState:function(e){e=jv(e);var t=e.queue,a=L2.bind(null,Ct,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:ob,
useDeferredValue:function(e,t){var a=Xo();return rb(a,e,t)},useTransition:function(){var e=jv(!1);return e=y2.bind(null,Ct,e.queue,!0,!1),Xo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var o=Ct,r=Xo();if(At){if(a===void 0)
throw Error(ce(407));a=a()}else{if(a=t(),na===null)throw Error(ce(349));(Bt&127)!==0||t2(o,t,a)}r.memoizedState=a;var n={value:a,getSnapshot:t};return r.queue=n,JC(o2.bind(null,o,n,e),[e]),o.flags|=2048,uc(9,{destroy:void 0},a2.bind(null,o,
n,a,t),null),a},useId:function(){var e=Xo(),t=na.identifierPrefix;if(At){var a=$n,o=Gn;a=(o&~(1<<32-_r(o)-1)).toString(32)+a,t="_"+t+"R_"+a,a=A1++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=RN++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=
t},useHostTransitionStatus:nb,useFormState:YC,useActionState:YC,useOptimistic:function(e){var t=Xo();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=
sb.bind(null,Ct,!0,a),a.dispatch=t,[e,t]},useMemoCache:eb,useCacheRefresh:function(){return Xo().memoizedState=ON.bind(null,Ct)},useEffectEvent:function(e){var t=Xo(),a={impl:e};return t.memoizedState=a,function(){if((Gt&2)!==0)throw Error(
ce(440));return a.impl.apply(void 0,arguments)}}},R2={readContext:yo,use:J1,useCallback:v2,useContext:yo,useEffect:ab,useImperativeHandle:g2,useInsertionEffect:p2,useLayoutEffect:m2,useMemo:x2,useReducer:a1,useRef:f2,useState:function(){return a1(
Es)},useDebugValue:ob,useDeferredValue:function(e,t){var a=Na();return b2(a,ea.memoizedState,e,t)},useTransition:function(){var e=a1(Es)[0],t=Na().memoizedState;return[typeof e=="boolean"?e:hd(e),t]},useSyncExternalStore:e2,useId:S2,useHostTransitionStatus:nb,
useFormState:ZC,useActionState:ZC,useOptimistic:function(e,t){var a=Na();return s2(a,ea,e,t)},useMemoCache:eb,useCacheRefresh:C2,useEffectEvent:d2},BN={readContext:yo,use:J1,useCallback:v2,useContext:yo,useEffect:ab,useImperativeHandle:g2,useInsertionEffect:p2,
useLayoutEffect:m2,useMemo:x2,useReducer:av,useRef:f2,useState:function(){return av(Es)},useDebugValue:ob,useDeferredValue:function(e,t){var a=Na();return ea===null?rb(a,e,t):b2(a,ea.memoizedState,e,t)},useTransition:function(){var e=av(Es)[0],
t=Na().memoizedState;return[typeof e=="boolean"?e:hd(e),t]},useSyncExternalStore:e2,useId:S2,useHostTransitionStatus:nb,useFormState:QC,useActionState:QC,useOptimistic:function(e,t){var a=Na();return ea!==null?s2(a,ea,e,t):(a.baseState=e,[e,
a.queue.dispatch])},useMemoCache:eb,useCacheRefresh:C2,useEffectEvent:d2};function ov(e,t,a,o){t=e.memoizedState,a=a(o,t),a=a==null?t:sa({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Kv={enqueueSetState:function(e,t,a){
e=e._reactInternals;var o=Er(),r=Al(o);r.payload=t,a!=null&&(r.callback=a),t=Rl(e,r,o),t!==null&&(cr(t,e,o),Bf(t,e,o))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var o=Er(),r=Al(o);r.tag=1,r.payload=t,a!=null&&(r.callback=a),t=
Rl(e,r,o),t!==null&&(cr(t,e,o),Bf(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Er(),o=Al(a);o.tag=2,t!=null&&(o.callback=t),t=Rl(e,o,a),t!==null&&(cr(t,e,a),Bf(t,e,a))}};function eL(e,t,a,o,r,n,i){return e=e.stateNode,
typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,n,i):t.prototype&&t.prototype.isPureReactComponent?!Wf(a,o)||!Wf(r,n):!0}function tL(e,t,a,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(
a,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,o),t.state!==e&&Kv.enqueueReplaceState(t,t.state,null)}function Ni(e,t){var a=t;if("ref"in t){a={};for(var o in t)o!=="ref"&&(a[o]=t[o])}if(e=e.
defaultProps){a===t&&(a=sa({},a));for(var r in e)a[r]===void 0&&(a[r]=e[r])}return a}function _2(e){b1(e)}function E2(e){console.error(e)}function D2(e){b1(e)}function _1(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(o){
setTimeout(function(){throw o})}}function aL(e,t,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Xv(e,t,a){return a=Al(a),a.tag=3,a.
payload={element:null},a.callback=function(){_1(e,t)},a}function M2(e){return e=Al(e),e.tag=3,e}function P2(e,t,a,o){var r=a.type.getDerivedStateFromError;if(typeof r=="function"){var n=o.value;e.payload=function(){return r(n)},e.callback=function(){
aL(t,a,o)}}var i=a.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){aL(t,a,o),typeof r!="function"&&(Dl===null?Dl=new Set([this]):Dl.add(this));var c=o.stack;this.componentDidCatch(o.value,{componentStack:c!==
null?c:""})})}function zN(e,t,a,o,r){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(t=a.alternate,t!==null&&Ei(t,a,r,!0),a=Co.current,a!==null){switch(a.tag){case 31:case 13:case 19:return No===null?z1():a.alternate===
null&&Ea===0&&(Ea=3),a.flags&=-257,a.flags|=65536,a.lanes=r,o===C1?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([o]):t.add(o),cv(e,o,r)),!1;case 22:return a.flags|=65536,o===C1?a.flags|=16384:(t=a.updateQueue,t===null?(t={
transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([o]):a.add(o)),cv(e,o,r)),!1}throw Error(ce(435,a.tag))}return cv(e,o,r),z1(),!1}if(At)return t=Co.current,t!==null?
((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,o!==Nv&&(e=Error(ce(422),{cause:o}),Zf(Yr(e,a)))):(o!==Nv&&(t=Error(ce(423),{cause:o}),Zf(Yr(t,a))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,o=Yr(o,a),r=Xv(e.stateNode,
o,r),tv(e,r),Ea!==4&&(Ea=2)),!1;var n=Error(ce(520),{cause:o});if(n=Yr(n,a),jf===null?jf=[n]:jf.push(n),Ea!==4&&(Ea=2),t===null)return!0;o=Yr(o,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=r&-r,a.lanes|=e,e=Xv(a.stateNode,o,e),tv(
a,e),!1;case 1:if(t=a.type,n=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(Dl===null||!Dl.has(n))))return a.flags|=65536,r&=-r,a.lanes|=r,r=M2(r),P2(r,e,a,o),
tv(a,r),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var lb=Error(ce(461)),Ha=!1;function Xa(e,t,a,o){t.child=e===null?XI(t,null,a,o):Pi(t,e.child,a,o)}function oL(e,t,a,o,r){a=a.render;
var n=t.ref;if("ref"in o){var i={};for(var c in o)c!=="ref"&&(i[c]=o[c])}else i=o;return Di(t),o=Yx(e,t,a,i,n,r),c=Zx(),e!==null&&!Ha?(Qx(e,t,r),Ds(e,t,r)):(At&&c&&Y1(t),t.flags|=1,Xa(e,t,o,r),t.child)}function rL(e,t,a,o,r){if(e===null){var n=a.
type;return typeof n=="function"&&!Ux(n)&&n.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=n,O2(e,t,n,o,r)):(e=Jm(a.type,null,o,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(n=e.child,!ub(e,r)){var i=n.memoizedProps;if(a=a.compare,
a=a!==null?a:Wf,a(i,o)&&e.ref===t.ref)return Ds(e,t,r)}return t.flags|=1,e=Is(n,o),e.ref=t.ref,e.return=t,t.child=e}function O2(e,t,a,o,r){if(e!==null){var n=e.memoizedProps;if(Wf(n,o)&&e.ref===t.ref)if(Ha=!1,t.pendingProps=o=n,ub(e,r))(e.flags&
131072)!==0&&(Ha=!0);else return t.lanes=e.lanes,Ds(e,t,r)}return Wv(e,t,a,o,r)}function N2(e,t,a,o){var r=o.children,n=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,
_transitions:null}),o.mode==="hidden"){if((t.flags&128)!==0){if(n=n!==null?n.baseLanes|a:a,e!==null){for(o=t.child=e.child,r=0;o!==null;)r=r|o.lanes|o.childLanes,o=o.sibling;o=r&~n}else o=0,t.child=null;return nL(e,t,n,a,o)}if((a&536870912)!==
0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&t1(t,n!==null?n.cachePool:null),n!==null?KC(t,n):Hv(),ZI(t);else return o=t.lanes=536870912,nL(e,t,n!==null?n.baseLanes|a:a,a,o)}else n!==null?(t1(t,n.cachePool),KC(t,n),El(),t.memoizedState=
null):(e!==null&&t1(t,null),Hv(),El());return Xa(e,t,r,a),t.child}function Uf(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function nL(e,t,a,o,r){
var n=jx();return n=n===null?null:{parent:Ua._currentValue,pool:n},t.memoizedState={baseLanes:a,cachePool:n},e!==null&&t1(t,null),Hv(),ZI(t),e!==null&&Ei(e,t,o,!0),t.childLanes=r,null}function r1(e,t){return t=ah({mode:t.mode,children:t.children},
e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function sL(e,t,a){return Pi(t,e.child,null,a),e=r1(t,t.pendingProps),e.flags|=2,Lr(t),t.memoizedState=null,e}function FN(e,t,a){var o=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){
if(At){if(o.mode==="hidden")return e=r1(t,o),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Uf(null,e);if(Vv(t),(e=ua)?(e=NT(e,Zr),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Nl!==null?
{id:Gn,overflow:$n}:null,retryLane:536870912,hydrationErrors:null},a=UI(e),a.return=t,t.child=a,io=t,ua=null)):e=null,e===null)throw Bl(t);return t.lanes=536870912,null}return r1(t,o)}var n=e.memoizedState;if(n!==null){var i=n.dehydrated;if(Vv(
t),r)if(t.flags&256)t.flags&=-257,t=sL(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(ce(558));else if(Ha||Ei(e,t,a,!1),r=(a&e.childLanes)!==0,Ha||r){if(zl.current===null){if(o=na,o!==null&&(i=dI(
o,a),i!==0&&i!==n.retryLane))throw n.retryLane=i,Ui(e,i),cr(o,e,i),lb;z1()}t=sL(e,t,a)}else e=n.treeContext,ua=Qr(i.nextSibling),io=t,At=!0,Tl=null,Zr=!1,e!==null&&VI(t,e),t=r1(t,o),t.flags|=134221824;return t}return e=Is(e.child,{mode:o.mode,
children:o.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ou(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(ce(284));(e===null||e.ref!==a)&&(t.flags|=
4194816)}}function Wv(e,t,a,o,r){return Di(t),a=Yx(e,t,a,o,void 0,r),o=Zx(),e!==null&&!Ha?(Qx(e,t,r),Ds(e,t,r)):(At&&o&&Y1(t),t.flags|=1,Xa(e,t,a,r),t.child)}function lL(e,t,a,o,r,n){return Di(t),t.updateQueue=null,a=JI(t,o,a,r),QI(e),o=Zx(),
e!==null&&!Ha?(Qx(e,t,n),Ds(e,t,n)):(At&&o&&Y1(t),t.flags|=1,Xa(e,t,a,n),t.child)}function iL(e,t,a,o,r){if(Di(t),t.stateNode===null){var n=$u,i=a.contextType;typeof i=="object"&&i!==null&&(n=yo(i)),n=new a(o,n),t.memoizedState=n.state!==null&&
n.state!==void 0?n.state:null,n.updater=Kv,t.stateNode=n,n._reactInternals=t,n=t.stateNode,n.props=o,n.state=t.memoizedState,n.refs={},$x(t),i=a.contextType,n.context=typeof i=="object"&&i!==null?yo(i):$u,n.state=t.memoizedState,i=a.getDerivedStateFromProps,
typeof i=="function"&&(ov(t,a,i,o),n.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||
(i=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),i!==n.state&&Kv.enqueueReplaceState(n,n.state,null),Ff(t,o,n,r),zf(),n.state=t.memoizedState),
typeof n.componentDidMount=="function"&&(t.flags|=4194308),o=!0}else if(e===null){n=t.stateNode;var c=t.memoizedProps,p=Ni(a,c);n.props=p;var m=n.context,k=a.contextType;i=$u,typeof k=="object"&&k!==null&&(i=yo(k));var b=a.getDerivedStateFromProps;
k=typeof b=="function"||typeof n.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,k||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(c||m!==i)&&tL(t,n,o,i),xl=!1;var w=t.memoizedState;
n.state=w,Ff(t,o,n,r),zf(),m=t.memoizedState,c||w!==m||xl?(typeof b=="function"&&(ov(t,a,b,o),m=t.memoizedState),(p=xl||eL(t,a,p,o,w,m,i))?(k||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.
componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(t.flags|=4194308)):(typeof n.componentDidMount=="function"&&(t.flags|=
4194308),t.memoizedProps=o,t.memoizedState=m),n.props=o,n.state=m,n.context=i,o=p):(typeof n.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{n=t.stateNode,qv(e,t),i=t.memoizedProps,k=Ni(a,i),n.props=k,b=t.pendingProps,w=n.context,
m=a.contextType,p=$u,typeof m=="object"&&m!==null&&(p=yo(m)),c=a.getDerivedStateFromProps,(m=typeof c=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!=
"function"||(i!==b||w!==p)&&tL(t,n,o,p),xl=!1,w=t.memoizedState,n.state=w,Ff(t,o,n,r),zf();var S=t.memoizedState;i!==b||w!==S||xl||e!==null&&e.dependencies!==null&&S1(e.dependencies)?(typeof c=="function"&&(ov(t,a,c,o),S=t.memoizedState),(k=
xl||eL(t,a,k,o,w,S,p)||e!==null&&e.dependencies!==null&&S1(e.dependencies))?(m||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(o,S,
p),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(o,S,p)),typeof n.componentDidUpdate=="function"&&(t.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof n.componentDidUpdate!="fun\
ction"||i===e.memoizedProps&&w===e.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&w===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=S),n.props=o,n.state=S,n.context=p,o=k):
(typeof n.componentDidUpdate!="function"||i===e.memoizedProps&&w===e.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&w===e.memoizedState||(t.flags|=1024),o=!1)}return n=o,Ou(e,t),o=(t.flags&128)!==
0,n||o?(n=t.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:n.render(),t.flags|=1,e!==null&&o?(t.child=Pi(t,e.child,null,r),t.child=Pi(t,null,a,r)):Xa(e,t,a,r),t.memoizedState=n.state,e=t.child):e=Ds(e,t,r),e}function uL(e,t,a,o){
return _i(),t.flags|=256,Xa(e,t,a,o),t.child}var Yv={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zv(e){return{baseLanes:e,cachePool:GI()}}function Qv(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Tr),e}function B2(e,t,a){
var o=t.pendingProps,r=!1,n=(t.flags&128)!==0,i;if((i=n)||(i=e!==null&&e.memoizedState===null?!1:(ko.current&2)!==0),i&&(r=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(At){if(r?_l(t):El(),(e=ua)?(e=NT(e,Zr),e=e!==null&&e.data!==
"&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Nl!==null?{id:Gn,overflow:$n}:null,retryLane:536870912,hydrationErrors:null},a=UI(e),a.return=t,t.child=a,io=t,ua=null)):e=null,e===null)throw Bl(t);return wb(e)?t.lanes=32:t.lanes=
536870912,null}return n=o.children,o=o.fallback,r?(El(),r=t.mode,n=ah({mode:"hidden",children:n},r),o=Ii(o,r,a,null),n.return=t,o.return=t,n.sibling=o,t.child=n,o=t.child,o.memoizedState=Zv(a),o.childLanes=Qv(e,i,a),t.memoizedState=Yv,Uf(null,
o)):(_l(t),ib(t,n))}var c=e.memoizedState;if(c!==null){var p=c.dehydrated;if(p!==null)return qN(e,t,n,i,o,p,c,a)}return r?(El(),r=o.fallback,n=t.mode,c=e.child,p=c.sibling,o=Is(c,{mode:"hidden",children:o.children}),o.subtreeFlags=c.subtreeFlags&
1206910976,p!==null?r=Is(p,r):(r=Ii(r,n,a,null),r.flags|=2),r.return=t,o.return=t,o.sibling=r,t.child=o,Uf(null,o),o=t.child,r=e.child.memoizedState,r===null?r=Zv(a):(n=r.cachePool,n!==null?(c=Ua._currentValue,n=n.parent!==c?{parent:c,pool:c}:
n):n=GI(),r={baseLanes:r.baseLanes|a,cachePool:n}),o.memoizedState=r,o.childLanes=Qv(e,i,a),t.memoizedState=Yv,Uf(e.child,o)):(_l(t),a=e.child,e=a.sibling,a=Is(a,{mode:"visible",children:o.children}),a.return=t,a.sibling=null,e!==null&&(i=t.
deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=a,t.memoizedState=null,a)}function ib(e,t){return t=ah({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ah(e,t){return e=ur(22,e,null,t),e.lanes=0,e}function Fm(e,t,a){
return Pi(t,e.child,null,a),e=ib(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function qN(e,t,a,o,r,n,i,c){if(a)return t.flags&256?(_l(t),t.flags&=-257,Fm(e,t,c)):t.memoizedState!==null?(El(),t.child=e.child,t.flags|=128,null):
(El(),n=r.fallback,i=t.mode,r=ah({mode:"visible",children:r.children},i),n=Ii(n,i,c,null),n.flags|=2,r.return=t,n.return=t,r.sibling=n,t.child=r,Pi(t,e.child,null,c),r=t.child,r.memoizedState=Zv(c),r.childLanes=Qv(e,o,c),t.memoizedState=Yv,
Uf(null,r));if(_l(t),wb(n)){if(o=n.nextSibling&&n.nextSibling.dataset,o)var p=o.dgst;return o=p,o!==""&&(r=Error(ce(419)),r.stack="",r.digest=o,Zf({value:r,source:null,stack:null})),Fm(e,t,c)}if(Ha||Ei(e,t,c,!1),o=(c&e.childLanes)!==0,Ha||o){
if(zl.current!==null)return Fm(e,t,c);if(o=na,o!==null&&(r=dI(o,c),r!==0&&r!==i.retryLane))throw i.retryLane=r,Ui(e,r),cr(o,e,r),lb;return Sx(n)||z1(),Fm(e,t,c)}return Sx(n)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,ua=Qr(n.nextSibling),
io=t,At=!0,Tl=null,Zr=!1,e!==null&&VI(t,e),t=ib(t,r.children),t.flags|=134221824,t)}function cL(e,t,a){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),e1(e.return,t,a)}function fL(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&
I1(a)===null&&(t=e),e=e.sibling}return t}function qm(e,t,a,o,r,n){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:r,treeForkCount:n}:(i.isBackwards=t,i.rendering=null,
i.renderingStartTime=0,i.last=o,i.tail=a,i.tailMode=r,i.treeForkCount=n)}function rv(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function Jv(e,t,a){var o=t.pendingProps,r=o.revealOrder,n=o.tail;
o=o.children;var i=ko.current;if(t.flags&128)return Jf(t,i),null;var c=(i&2)!==0;if(c?(i=i&1|2,t.flags|=128):i&=1,Jf(t,i),r==="backwards"&&e!==null?(rv(e),Xa(e,t,o,a),rv(e)):Xa(e,t,o,a),o=At?Yf:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==
null;){if(e.tag===13)e.memoizedState!==null&&cL(e,a,t);else if(e.tag===19)cL(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.
return=e.return,e=e.sibling}switch(r){case"backwards":a=fL(t.child),a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null,rv(t)),qm(t,!0,r,null,n,o);break;case"unstable_legacy-backwards":for(a=null,r=t.child,t.child=null;r!==null;){
if(e=r.alternate,e!==null&&I1(e)===null){t.child=r;break}e=r.sibling,r.sibling=a,a=r,r=e}qm(t,!0,a,null,n,o);break;case"together":qm(t,!1,null,null,void 0,o);break;case"independent":t.memoizedState=null;break;default:a=fL(t.child),a===null?
(r=t.child,t.child=null):(r=a.sibling,a.sibling=null),qm(t,!1,r,a,n,o)}return t.child}function dL(e,t,a){var o=t.pendingProps;return kl(t,t.type,o.value),Xa(e,t,o.children,a),t.child}function Ds(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),
ql|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Ei(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(ce(153));if(t.child!==null){for(e=t.child,a=Is(e,e.pendingProps),t.child=a,a.return=t;e.
sibling!==null;)e=e.sibling,a=a.sibling=Is(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function ub(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&S1(e)))}function UN(e,t,a){switch(t.tag){case 3:h1(t,t.stateNode.
containerInfo),kl(t,Ua,e.memoizedState.cache),_i();break;case 27:case 5:Iv(t);break;case 4:h1(t,t.stateNode.containerInfo);break;case 10:kl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Vv(t),null;
break;case 13:var o=t.memoizedState;if(o!==null){if(o.dehydrated!==null)return _l(t),t.flags|=128,null;o=Ei(e,t,a,!1);var r=t.child.childLanes;return o||(a&r)!==0?B2(e,t,a):(_l(t),e=Ds(e,t,a),e!==null?e.sibling:null)}_l(t);break;case 19:if(t.
flags&128)return Jv(e,t,a);if(r=(e.flags&128)!==0,o=(a&t.childLanes)!==0,o||(Ei(e,t,a,!1),o=(a&t.childLanes)!==0),r){if(o)return Jv(e,t,a);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Jf(t,ko.
current),o)break;return null;case 22:return t.lanes=0,N2(e,t,a,t.pendingProps);case 24:kl(t,Ua,e.memoizedState.cache)}return Ds(e,t,a)}function z2(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ha=!0;else{if(!ub(e,a)&&(t.flags&128)===
0)return Ha=!1,UN(e,t,a);Ha=(e.flags&131072)!==0}else Ha=!1,At&&(t.flags&1048576)!==0&&HI(t,Yf,t.index);switch(t.lanes=0,t.tag){case 16:e:{var o=t.pendingProps;if(e=wi(t.elementType),t.type=e,typeof e=="function")Ux(e)?(o=Ni(e,o),t.tag=1,t=
iL(null,t,e,o,a)):(t.tag=0,t=Wv(null,t,e,o,a));else{if(e!=null){var r=e.$$typeof;if(r===Ax){t.tag=11,t=oL(null,t,e,o,a);break e}else if(r===Rx){t.tag=14,t=rL(null,t,e,o,a);break e}else if(r===Vn){t.tag=10,t.type=e,t=dL(null,t,a);break e}}throw t=
Cv(e)||e,Error(ce(306,t,""))}}return t;case 0:return Wv(e,t,t.type,t.pendingProps,a);case 1:return o=t.type,r=Ni(o,t.pendingProps),iL(e,t,o,r,a);case 3:e:{if(h1(t,t.stateNode.containerInfo),e===null)throw Error(ce(387));o=t.pendingProps;var n=t.
memoizedState;r=n.element,qv(e,t),Ff(t,o,null,a);var i=t.memoizedState;if(o=i.cache,kl(t,Ua,o),o!==n.cache&&zv(t,[Ua],a,!0),zf(),o=i.element,n.isDehydrated)if(n={element:o,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=n,t.memoizedState=
n,t.flags&256){t=uL(e,t,o,a);break e}else if(o!==r){r=Yr(Error(ce(424)),t),Zf(r),t=uL(e,t,o,a);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,ua=Qr(e.firstChild),io=t,At=!0,
Tl=null,Zr=!0,a=XI(t,null,o,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(_i(),o===r){t=Ds(e,t,a);break e}Xa(e,t,o,a)}t=t.child}return t;case 26:return Ou(e,t),e===null?(a=FL(t.type,null,t.pendingProps,null))?t.memoizedState=
a:At||(t.stateNode=TT(t.type,t.pendingProps,Il.current,t)):t.memoizedState=FL(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Iv(t),e===null&&At&&(o=t.stateNode=BT(t.type,t.pendingProps,Il.current),io=t,Zr=!0,r=ua,
Hl(t.type)?(Cx=r,ua=Qr(o.firstChild)):ua=r),Xa(e,t,t.pendingProps.children,a),Ou(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&At&&((r=o=ua)&&(o=MB(o,t.type,t.pendingProps,Zr),o!==null?(t.stateNode=o,io=t,ua=Qr(o.firstChild),
Zr=!1,r=!0):r=!1),r||Bl(t)),Iv(t),r=t.type,n=t.pendingProps,i=e!==null?e.memoizedProps:null,o=n.children,yx(r,n)?o=null:i!==null&&yx(r,i)&&(t.flags|=32),t.memoizedState!==null&&(r=Yx(e,t,_N,null,null,a),gc._currentValue=r),Ou(e,t),Xa(e,t,o,
a),t.child;case 6:return e===null&&At&&((e=a=ua)&&(a=PB(a,t.pendingProps,Zr),a!==null?(t.stateNode=a,io=t,ua=null,e=!0):e=!1),e||Bl(t)),null;case 13:return B2(e,t,a);case 4:return h1(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.
child=Pi(t,null,o,a):Xa(e,t,o,a),t.child;case 11:return oL(e,t,t.type,t.pendingProps,a);case 7:return o=t.pendingProps,Ou(e,t),Xa(e,t,o,a),t.child;case 8:return Xa(e,t,t.pendingProps.children,a),t.child;case 12:return Xa(e,t,t.pendingProps.
children,a),t.child;case 10:return dL(e,t,a);case 9:return r=t.type._context,o=t.pendingProps.children,Di(t),r=yo(r),o=o(r),t.flags|=1,Xa(e,t,o,a),t.child;case 14:return rL(e,t,t.type,t.pendingProps,a);case 15:return O2(e,t,t.type,t.pendingProps,
a);case 19:return Jv(e,t,a);case 31:return FN(e,t,a);case 22:return N2(e,t,a,t.pendingProps);case 24:return Di(t),o=yo(Ua),e===null?(r=jx(),r===null&&(r=na,n=Vx(),r.pooledCache=n,n.refCount++,n!==null&&(r.pooledCacheLanes|=a),r=n),t.memoizedState=
{parent:o,cache:r},$x(t),kl(t,Ua,r)):((e.lanes&a)!==0&&(qv(e,t),Ff(t,null,null,a),zf()),r=e.memoizedState,n=t.memoizedState,r.parent!==o?(r={parent:o,cache:o},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),kl(t,Ua,
o)):(o=n.cache,kl(t,Ua,o),o!==r.cache&&zv(t,[Ua],a,!0))),Xa(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=t.pendingProps,o.name!=null&&o.name!=="au\
to"?t.flags|=e===null?18882560:18874368:At&&Y1(t),e!==null&&e.memoizedProps.name!==o.name?t.flags|=4194816:Ou(e,t),Xa(e,t,o.children,a),t.child;case 29:throw t.pendingProps}throw Error(ce(156,t.tag))}function Ss(e){e.flags|=4}function nv(e,t,a,o,r){
var n;if((n=(e.mode&32)!==0)&&(n=a===null?HL(t,o):HL(t,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),n){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(pT())e.flags|=8192;else throw Ai=C1,Gx}else e.flags&=-16777217}
function pL(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!UT(t))if(pT())e.flags|=8192;else throw Ai=C1,Gx}function Um(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?uI():536870912,
e.lanes|=t,cc|=t)}function Cf(e,t){if(!At)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;
break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function ia(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(t)for(var r=e.child;r!==null;)a|=r.lanes|
r.childLanes,o|=r.subtreeFlags&1206910976,o|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)a|=r.lanes|r.childLanes,o|=r.subtreeFlags,o|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=o,e.childLanes=a,t}function HN(e,t,a){
var o=t.pendingProps;switch(Hx(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ia(t),null;case 1:return ia(t),null;case 3:return a=t.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),t.memoizedState.cache!==
o&&(t.flags|=2048),Ts(Ua),sc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Mu(t)?Ss(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ev())),ia(t),null;case 26:
var r=t.type,n=t.memoizedState;return e===null?(Ss(t),n!==null?(ia(t),pL(t,n)):(ia(t),nv(t,r,null,o,a))):n?n!==e.memoizedState?(Ss(t),ia(t),pL(t,n)):(ia(t),t.flags&=-16777217):(e=e.memoizedProps,e!==o&&Ss(t),ia(t),nv(t,r,e,o,a)),null;case 27:
if(g1(t),a=Il.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&Ss(t);else{if(!o){if(t.stateNode===null)throw Error(ce(166));return ia(t),t.subtreeFlags&=-33554433,null}e=Kn.current,Mu(t)?qC(t,e):(e=BT(r,o,a),t.stateNode=e,Ss(
t))}return ia(t),t.subtreeFlags&=-33554433,null;case 5:if(g1(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&Ss(t);else{if(!o){if(t.stateNode===null)throw Error(ce(166));return ia(t),t.subtreeFlags&=-33554433,null}if(n=Kn.current,
Mu(t))qC(t,n);else{var i=od(Il.current);switch(n){case 1:n=i.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:n=i.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":n=i.createElementNS("htt\
p://www.w3.org/2000/svg",r);break;case"math":n=i.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":n=i.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof o.
is=="string"?i.createElement("select",{is:o.is}):i.createElement("select"),o.multiple?n.multiple=!0:o.size&&(n.size=o.size);break;default:n=typeof o.is=="string"?i.createElement(r,{is:o.is}):i.createElement(r)}}n[bo]=t,n[dr]=o;e:for(i=t.child;i!==
null;){if(i.tag===5||i.tag===6)n.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.
return=i.return,i=i.sibling}t.stateNode=n;e:switch(So(n,r,o),r){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Ss(t)}}return ia(t),t.subtreeFlags&=-33554433,nv(t,t.type,e===
null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==o&&Ss(t);else{if(typeof o!="string"&&t.stateNode===null)throw Error(ce(166));if(e=Il.current,Mu(t)){if(e=t.stateNode,a=t.memoizedProps,o=null,
r=io,r!==null)switch(r.tag){case 27:case 5:o=r.memoizedProps}e[bo]=t,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||LT(e.nodeValue,a)),e||Bl(t,!0)}else e=od(e).createTextNode(o),e[bo]=t,t.stateNode=e}return ia(t),null;case 31:
if(a=t.memoizedState,e===null||e.memoizedState!==null){if(o=Mu(t),a!==null){if(e===null){if(!o)throw Error(ce(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ce(557));e[bo]=t}else _i(),(t.flags&128)===0&&(t.memoizedState=
null),t.flags|=4;ia(t),e=!1}else a=ev(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Lr(t),t):(Lr(t),null);if((t.flags&128)!==0)throw Error(ce(558))}return ia(t),null;case 13:if(o=t.memoizedState,
e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Mu(t),o!==null&&o.dehydrated!==null){if(e===null){if(!r)throw Error(ce(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(ce(317));r[bo]=t}else _i(),
(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ia(t),r=!1}else r=ev(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(Lr(t),t):(Lr(t),null)}return Lr(t),(t.flags&128)!==0?(t.lanes=a,
t):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=t.child,r=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(r=o.alternate.memoizedState.cachePool.pool),n=null,o.memoizedState!==null&&
o.memoizedState.cachePool!==null&&(n=o.memoizedState.cachePool.pool),n!==r&&(o.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Um(t,t.updateQueue),ia(t),null);case 4:return sc(),e===null&&xb(t.stateNode.containerInfo),t.flags|=67108864,ia(t),
null;case 10:return Ts(t.type),ia(t),null;case 19:if(Xx(t),o=t.memoizedState,o===null)return ia(t),null;if(r=(t.flags&128)!==0,n=o.rendering,n===null)if(r)Cf(o,!1);else{if(Ea!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(n=I1(
e),n!==null){for(t.flags|=128,Cf(o,!1),e=n.updateQueue,t.updateQueue=e,Um(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)qI(a,e),a=a.sibling;return Jf(t,ko.current&1|2),At&&Cs(t,o.treeForkCount),t.child}e=e.sibling}o.tail!==null&&Ar()>N1&&(t.
flags|=128,r=!0,Cf(o,!1),t.lanes=4194304)}else{if(!r)if(e=I1(n),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,Um(t,e),Cf(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!n.alternate&&!At)return ia(t),
null}else 2*Ar()-o.renderingStartTime>N1&&a!==536870912&&(t.flags|=128,r=!0,Cf(o,!1),t.lanes=4194304);o.isBackwards?(n.sibling=t.child,t.child=n):(e=o.last,e!==null?e.sibling=n:t.child=n,o.last=n)}if(o.tail!==null){e=o.tail;e:{for(a=e;a!==null;){
if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Ar(),e.sibling=null,n=ko.current,n=r?n&1|2:n&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||At?Jf(t,n):(a=n,ca(Co,t),ca(
ko,a),No===null&&(No=t)),At&&Cs(t,o.treeForkCount),e}return ia(t),null;case 22:case 23:return Lr(t),Kx(),o=t.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(t.flags|=8192):o&&(t.flags|=8192),o?(a&536870912)!==0&&(t.flags&128)===0&&
(ia(t),t.subtreeFlags&6&&(t.flags|=8192)):ia(t),a=t.updateQueue,a!==null&&Um(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,t.memoizedState!==null&&t.memoizedState.
cachePool!==null&&(o=t.memoizedState.cachePool.pool),o!==a&&(t.flags|=2048),e!==null&&wo(Ti),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ts(Ua),ia(t),null;case 25:return null;case 30:
return t.flags|=33554432,ia(t),null}throw Error(ce(156,t.tag))}function VN(e,t){switch(Hx(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ts(Ua),sc(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|
128,t):null;case 26:case 27:case 5:return g1(t),null;case 31:if(t.memoizedState!==null){if(Lr(t),t.alternate===null)throw Error(ce(340));_i()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Lr(t),e=t.memoizedState,e!==null&&
e.dehydrated!==null){if(t.alternate===null)throw Error(ce(340));_i()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Xx(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),
t.flags|=4,t):null;case 4:return sc(),null;case 10:return Ts(t.type),null;case 22:case 23:return Lr(t),Kx(),e!==null&&wo(Ti),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ts(Ua),null;case 25:return null;default:return null}}
function F2(e,t){switch(Hx(t),t.tag){case 3:Ts(Ua),sc();break;case 26:case 27:case 5:g1(t);break;case 4:sc();break;case 31:t.memoizedState!==null&&Lr(t);break;case 13:Lr(t);break;case 19:Xx(t);break;case 10:Ts(t.type);break;case 22:case 23:
Lr(t),Kx(),e!==null&&wo(Ti);break;case 24:Ts(Ua)}}function gd(e,t){try{var a=t.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var r=o.next;a=r;do{if((a.tag&e)===e){o=void 0;var n=a.create,i=a.inst;o=n(),i.destroy=o}a=a.next}while(a!==
r)}}catch(c){Zt(t,t.return,c)}}function Fl(e,t,a){try{var o=t.updateQueue,r=o!==null?o.lastEffect:null;if(r!==null){var n=r.next;o=n;do{if((o.tag&e)===e){var i=o.inst,c=i.destroy;if(c!==void 0){i.destroy=void 0,r=t;var p=a,m=c;try{m()}catch(k){
Zt(r,p,k)}}}o=o.next}while(o!==n)}}catch(k){Zt(t,t.return,k)}}function q2(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{YI(t,a)}catch(o){Zt(e,e.return,o)}}}function U2(e,t,a){a.props=Ni(e.type,e.memoizedProps),a.state=e.memoizedState;
try{a.componentWillUnmount()}catch(o){Zt(e,t,o)}}function Un(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var r=e.stateNode,n=Rs(e.memoizedProps,r);(r.ref===null||r.ref.name!==n)&&(r.
ref=ET(n)),o=r.ref;break;case 7:if(e.stateNode===null){var i=new Mr(e);fr(e.child,!1,EB,i,void 0,void 0),e.stateNode=i}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(c){Zt(e,t,c)}}function xo(e,t){
var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(r){Zt(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(r){Zt(e,t,r)}else a.current=null}function E1(e,t){
if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)OT(e.stateNode,t[a])}function mL(e){for(var t=e.return;t!==null&&(fb(t)&&OT(e.stateNode,t.stateNode),!cb(t));)t=t.return}function Hf(e){for(var t=e.
return;t!==null&&(fb(t)&&DB(e.stateNode,t.stateNode),!cb(t));)t=t.return}function cb(e){return e.tag===5||e.tag===3||e.tag===27}function fb(e){return e&&e.tag===7&&e.stateNode!==null}function ex(e){var t=e.type,a=e.memoizedProps,o=e.stateNode;
try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(r){Zt(e,e.return,r)}}function sv(e,t,a){try{var o=e.stateNode;pB(o,e.type,a,
t),o[dr]=t}catch(r){Zt(e,e.return,r)}}function H2(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Hl(e.type)||e.tag===4}function lv(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||H2(e.return))return null;e=e.return}for(e.sibling.
return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Hl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function tx(e,t,a,o){var r=e.tag;if(r===
5||r===6)r=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(r,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(r),a=a._reactRootContainer,a!=null||t.onclick!==
null||(t.onclick=jn)),E1(e,o),Ht=!0;else if(r!==4&&(r===27&&(E1(e,o),o=null,Hl(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(tx(e,t,a,o),e=e.sibling;e!==null;)tx(e,t,a,o),e=e.sibling}function D1(e,t,a,o){var r=e.tag;if(r===5||r===
6)r=e.stateNode,t?a.insertBefore(r,t):a.appendChild(r),E1(e,o),Ht=!0;else if(r!==4&&(r===27&&(E1(e,o),o=null,Hl(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(D1(e,t,a,o),e=e.sibling;e!==null;)D1(e,t,a,o),e=e.sibling}function V2(e){var t=e.
stateNode,a=e.memoizedProps;try{for(var o=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);So(t,o,a),t[bo]=e,t[dr]=a}catch(n){Zt(e,e.return,n)}}var M1=!1,Ir=null;function hL(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(M1=!0)}
var Hn=null;function gL(){var e=Hn;return Hn=null,e}var ir=0;function kc(e,t,a,o,r){return ir=0,j2(e.child,t,a,o,r)}function j2(e,t,a,o,r){for(var n=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(o!==null){var c=wx(i);o.push(c),c.view&&(n=
!0)}else n||wx(i).view&&(n=!0);M1=!0,AT(i,ir===0?t:t+"_"+ir,a),ir++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||j2(e.child,t,a,o,r)&&(n=!0));e=e.sibling}return n}function Wn(e,t){for(;e!==null;)e.tag===5?RT(e.stateNode,e.memoizedProps):
(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Wn(e.child,t)),e=e.sibling}function n1(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(n1(e),e.tag===30&&(e.flags&18874368)!==0&&e.
stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(ce(544));var a=t.name;t=Os(t.default,t.share),t!=="none"&&(kc(e,a,t,null,!1)||Wn(e.child,!1))}e=e.sibling}}function ax(e,t){if(e.tag===30){var a=e.stateNode,
o=e.memoizedProps,r=Rs(o,a),n=Os(o.default,a.paired?o.share:o.enter);n!=="none"?kc(e,r,n,null,!1)?(n1(e),a.paired||t||fc(e,o.onEnter)):Wn(e.child,!1):n1(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ax(e,t),e=e.sibling;else
n1(e)}function ox(e){if(Ir!==null&&Ir.size!==0){var t=Ir;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,o=a.name;if(o!=null&&o!==
"auto"){var r=t.get(o);if(r!==void 0){var n=Os(a.default,a.share);if(n!=="none"&&(kc(e,o,n,null,!1)?(n=e.stateNode,r.paired=n,n.paired=r,fc(e,a.onShare)):Wn(e.child,!1)),t.delete(o),t.size===0)break}}}ox(e)}e=e.sibling}}}function rx(e){if(e.
tag===30){var t=e.memoizedProps,a=Rs(t,e.stateNode),o=Ir!==null?Ir.get(a):void 0,r=Os(t.default,o!==void 0?t.share:t.exit);r!=="none"&&(kc(e,a,r,null,!1)?o!==void 0?(r=e.stateNode,o.paired=r,r.paired=o,Ir.delete(a),fc(e,t.onShare)):fc(e,t.onExit):
Wn(e.child,!1)),Ir!==null&&ox(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)rx(e),e=e.sibling;else Ir!==null&&ox(e)}function G2(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Rs(t,e.stateNode);t=Os(t.default,
t.update),e.flags&=-5,t!=="none"&&kc(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&G2(e);e=e.sibling}}function nx(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===
30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Wn(e.child,!1))}nx(e)}e=e.sibling}}function s1(e){if(e.tag===30)e.stateNode.paired=null,Wn(e.child,!1),nx(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==
null;)s1(e),e=e.sibling;else nx(e)}function $2(e){for(e=e.child;e!==null;)e.tag===30?Wn(e.child,!1):(e.subtreeFlags&33554432)!==0&&$2(e),e=e.sibling}function db(e,t,a,o,r,n,i){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(n!==null&&
ir<n.length){var m=n[ir],k=wx(p);(m.view||k.view)&&(c=!0);var b;if(b=(e.flags&4)===0)if(k.clip)b=!0;else{b=m.rect;var w=k.rect;b=b.y!==w.y||b.x!==w.x||b.height!==w.height||b.width!==w.width}b&&(e.flags|=4),k.abs?k=!m.abs:(m=m.rect,k=k.rect,
k=m.height!==k.height||m.width!==k.width),k&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&AT(p,ir===0?a:a+"_"+ir,r),c&&(e.flags&4)!==0||(Hn===null&&(Hn=[]),Hn.push(p,ir===0?o:o+"_"+ir,t.memoizedProps)),ir++}else(t.tag!==22||t.memoizedState===
null)&&(t.tag===30&&i?e.flags|=t.flags&32:db(e,t.child,a,o,r,n,i)&&(c=!0));t=t.sibling}return c}function K2(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,r=Rs(a,o),n=Os(a.default,a.update);if(t){o=o.clones;
var i=o===null?null:o.map(bB)}else i=e.memoizedState,e.memoizedState=null;o=e;var c=e.child;ir=0,r=db(o,c,r,r,n,i,!1),(e.flags&4)!==0&&r&&(t||fc(e,a.onUpdate))}else(e.subtreeFlags&33554432)!==0&&K2(e,t);e=e.sibling}}var no=!1,Xt=!1,zn=!1,iv=!1,
vL=typeof WeakSet=="function"?WeakSet:Set,so=null,Fn=!1,Df=!1,P1=!1,sx=!1;function jN(e,t,a){if(e=e.containerInfo,xx=vc,e=DI(e),zx(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else e:{o=(o=e.ownerDocument)&&
o.defaultView||window;var r=o.getSelection&&o.getSelection();if(r&&r.rangeCount!==0){o=r.anchorNode;var n=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{o.nodeType,i.nodeType}catch{o=null;break e}var c=0,p=-1,m=-1,k=0,b=0,w=e,S=null;t:for(;;){
for(var O;w!==o||n!==0&&w.nodeType!==3||(p=c+n),w!==i||r!==0&&w.nodeType!==3||(m=c+r),w.nodeType===3&&(c+=w.nodeValue.length),(O=w.firstChild)!==null;)S=w,w=O;for(;;){if(w===e)break t;if(S===o&&++k===n&&(p=c),S===i&&++b===r&&(m=c),(O=w.nextSibling)!==
null)break;w=S,S=w.parentNode}w=O}o=p===-1||m===-1?null:{start:p,end:m}}else o=null}o=o||{start:0,end:0}}else o=null;for(bx={focusedElem:e,selectionRange:o},vc=!1,a=(a&335544064)===a,so=t,t=a?9270:1024;so!==null;){if(e=so,a&&(o=e.deletions,
o!==null))for(n=0;n<o.length;n++)a&&rx(o[n]);if(e.alternate===null&&(e.flags&2)!==0)a&&hL(e),Hm(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&rx(o),Hm(a);continue}else if(o!==null&&o.memoizedState!==
null){a&&hL(e),Hm(a);continue}}o=e.child,(e.subtreeFlags&t)!==0&&o!==null?(o.return=e,so=o):(a&&G2(e),Hm(a))}}Ir=null}function Hm(e){for(;so!==null;){var t=so,a=e,o=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((r&
1024)!==0&&o!==null){a=void 0,r=o.memoizedProps,o=o.memoizedState;var n=t.stateNode;try{var i=Ni(t.type,r);a=n.getSnapshotBeforeUpdate(i,o),n.__reactInternalSnapshotBeforeUpdate=a}catch(c){Zt(t,t.return,c)}}break;case 3:if((r&1024)!==0){if(o=
t.stateNode.containerInfo,a=o.nodeType,a===9)kx(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":kx(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=Rs(o.
memoizedProps,o.stateNode),r=t.memoizedProps,r=Os(r.default,r.update),r!=="none"&&kc(o,a,r,o.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(ce(163))}if(o=t.sibling,o!==null){o.return=t.return,so=o;break}so=t.return}}function X2(e,t,a){
var o=a.flags;switch(a.tag){case 0:case 11:case 15:qn(e,a),o&4&&gd(5,a);break;case 1:if(qn(e,a),o&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(i){Zt(a,a.return,i)}else{var r=Ni(a.type,t.memoizedProps);t=t.memoizedState;try{e.
componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){Zt(a,a.return,i)}}o&64&&q2(a),o&512&&Un(a,a.return);break;case 3:if(qn(e,a),o&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:
t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{YI(e,t)}catch(i){Zt(a,a.return,i)}}break;case 27:t===null&&o&4&&V2(a);case 26:case 5:qn(e,a),t===null&&o&4&&ex(a),o&512&&Un(a,a.return);break;case 12:qn(e,a);break;case 31:qn(e,a),o&4&&
Q2(e,a);break;case 13:qn(e,a),o&4&&J2(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=aB.bind(null,a),OB(e,a))));break;case 22:if(o=a.memoizedState!==null||no,!o){var n=t!==null&&t.memoizedState!==null||Xt;t=no,r=Xt,no=
o,(Xt=n)&&!r?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),vn(e,a,o)):qn(e,a),no=t,Xt=r}break;case 30:qn(e,a),o&512&&Un(a,a.return);break;case 7:o&512&&Un(a,a.return);default:qn(e,a)}}function lx(e,t){for(e=e.child;e!==null;)W2(e,t),e=e.sibling}function W2(e,t){
switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var r=e.stateNode,n=e.memoizedProps.style,i=n!=null&&n.hasOwnProperty(
"display")?n.display:null;r.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(p){Zt(e,e.return,p)}ix(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Ht=!0}catch(p){Zt(e,e.return,p)}break;case 18:try{var c=e.
stateNode;t?ML(c,!0):ML(e.stateNode,!1)}catch(p){Zt(e,e.return,p)}break;case 22:case 23:e.memoizedState===null&&lx(e,t);break;default:lx(e,t)}}function ix(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,o=t;switch(a.tag){case 4:
W2(a,o);break e;case 22:a.memoizedState===null&&ix(a,o);break e;default:ix(a,o)}}e=e.sibling}}function Y2(e){var t=e.alternate;t!==null&&(e.alternate=null,Y2(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&
j1(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ya=null,sr=!1;function gn(e,t,a){for(a=a.child;a!==null;)Z2(e,t,a),a=a.sibling}function Z2(e,t,a){
if(Rr&&typeof Rr.onCommitFiberUnmount=="function")try{Rr.onCommitFiberUnmount(ud,a)}catch{}switch(a.tag){case 26:Xt||xo(a,t),gn(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Xt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:
Xt||xo(a,t),Hf(a);var o=ya,r=sr;Hl(a.type)&&(ya=a.stateNode,sr=!1),gn(e,t,a),zT(a.stateNode,a.type,a.memoizedProps),ya=o,sr=r;break;case 5:Xt||xo(a,t),Hf(a);case 6:if(a.tag===6&&Hf(a),o=ya,r=sr,ya=null,gn(e,t,a),ya=o,sr=r,ya!==null)if(sr)try{
(ya.nodeType===9?ya.body:ya.nodeName==="HTML"?ya.ownerDocument.body:ya).removeChild(a.stateNode),Ht=!0}catch(n){Zt(a,t,n)}else try{ya.removeChild(a.stateNode),Ht=!0}catch(n){Zt(a,t,n)}break;case 18:ya!==null&&(sr?(e=ya,DL(e.nodeType===9?e.body:
e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),xc(e)):DL(ya,a.stateNode));break;case 4:o=ya,r=sr,ya=a.stateNode.containerInfo,sr=!0,gn(e,t,a),ya=o,sr=r;break;case 0:case 11:case 14:case 15:Fl(2,a,t),Xt||Fl(4,a,t),gn(e,t,a);break;case 1:
Xt||(xo(a,t),o=a.stateNode,typeof o.componentWillUnmount=="function"&&U2(a,t,o)),gn(e,t,a);break;case 21:gn(e,t,a);break;case 22:Xt=(o=Xt)||a.memoizedState!==null,gn(e,t,a),Xt=o;break;case 30:xo(a,t),gn(e,t,a);break;case 7:Xt||xo(a,t),gn(e,
t,a);break;default:gn(e,t,a)}}function Q2(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{xc(e)}catch(a){Zt(t,t.return,a)}}}function J2(e,t){if(t.memoizedState===null&&(e=t.alternate,
e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{xc(e)}catch(a){Zt(t,t.return,a)}}function GN(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new vL),t;case 22:return e=e.stateNode,
t=e._retryCache,t===null&&(t=e._retryCache=new vL),t;default:throw Error(ce(435,e.tag))}}function Vm(e,t){var a=GN(e);t.forEach(function(o){if(!a.has(o)){a.add(o);var r=oB.bind(null,e,o);o.then(r,r)}})}function $o(e,t,a){var o=t.deletions;if(o!==
null)for(var r=0;r<o.length;r++){var n=o[r],i=e,c=t,p=c;e:for(;p!==null;){switch(p.tag){case 27:if(Hl(p.type)){ya=p.stateNode,sr=!1;break e}break;case 5:ya=p.stateNode,sr=!1;break e;case 3:case 4:ya=p.stateNode.containerInfo,sr=!0;break e}p=
p.return}if(ya===null)throw Error(ce(160));Z2(i,c,n),ya=null,sr=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)eT(t,e,a),t=t.sibling}var xn=null;function eT(e,t,a){var o=e.alternate,
r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var n=0;n<o.length;n++){var i=o[n];i.ref.impl=i.nextImpl}$o(t,e,a),Ko(e),r&4&&(Fl(3,e,e.return),gd(3,e),Fl(5,e,e.return));
break;case 1:$o(t,e,a),Ko(e),r&512&&(Xt||o===null||xo(o,o.return)),r&64&&no&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(n=xn,$o(t,e,a),
Ko(e),r&512&&(Xt||o===null||xo(o,o.return)),r&4)if(r=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(no)e.stateNode=TT(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,
r=n.ownerDocument||n;t:switch(t){case"title":o=r.getElementsByTagName("title")[0],(!o||o[dd]||o[bo]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=r.createElement(t),r.head.insertBefore(o,r.querySelector("he\
ad > title"))),So(o,t,a),o[bo]=e,lo(o),t=o;break e;case"link":if(n=UL("link","href",r).get(t+(a.href||""))){for(i=0;i<n.length;i++)if(o=n[i],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?
null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){n.splice(i,1);break t}}o=r.createElement(t),So(o,t,a),r.head.appendChild(o);break;case"meta":if(n=
UL("meta","content",r).get(t+(a.content||""))){for(i=0;i<n.length;i++)if(o=n[i],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==
null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){n.splice(i,1);break t}}o=r.createElement(t),So(o,t,a),r.head.appendChild(o);break;default:
throw Error(ce(468,t))}o[bo]=e,lo(o),t=o}e.stateNode=t}else no||Lx(n,e.type,e.stateNode);else e.stateNode=qL(n,a,e.memoizedProps);else r!==a?(r===null?(t=o.stateNode,t===null||Xt||t.parentNode.removeChild(t)):r.count--,a===null?no||Lx(n,e.type,
e.stateNode):qL(n,a,e.memoizedProps)):a===null&&e.stateNode!==null&&sv(e,e.memoizedProps,o.memoizedProps);break;case 27:$o(t,e,a),Ko(e),r&512&&(Xt||o===null||xo(o,o.return)),o!==null&&r&4&&sv(e,e.memoizedProps,o.memoizedProps);break;case 5:
if(n=zn,zn=!1,$o(t,e,a),zn=n,Ko(e),r&512&&(Xt||o===null||xo(o,o.return)),e.flags&32){t=e.stateNode;try{ic(t,""),Ht=!0}catch(k){Zt(e,e.return,k)}}r&4&&e.stateNode!=null&&(t=e.memoizedProps,sv(e,t,o!==null?o.memoizedProps:t)),r&1024&&(iv=!0);
break;case 6:if($o(t,e,a),Ko(e),r&4){if(e.stateNode===null)throw Error(ce(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,Ht=!0}catch(k){Zt(e,e.return,k)}}break;case 3:if(Ht=!1,c1=null,n=xn,xn=rd(t.containerInfo),$o(t,e,a),xn=n,Ko(e),
r&4&&o!==null&&o.memoizedState.isDehydrated)try{xc(t.containerInfo)}catch(k){Zt(e,e.return,k)}iv&&(iv=!1,tT(e)),Ht=!1;break;case 4:r=zn,zn=no,o=SC(),n=xn,xn=rd(e.stateNode.containerInfo),$o(t,e,a),Ko(e),xn=n,Ht&&Df&&(P1=!0),Ht=o,zn=r;break;case 12:
$o(t,e,a),Ko(e);break;case 31:$o(t,e,a),Ko(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Vm(e,t)));break;case 13:$o(t,e,a),Ko(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(oh=Ar()),r&4&&(t=e.updateQueue,
t!==null&&(e.updateQueue=null,Vm(e,t)));break;case 22:n=e.memoizedState!==null,i=o!==null&&o.memoizedState!==null;var c=no,p=Xt,m=zn;no=c||n,zn=m||n,Xt=p||i,$o(t,e,a),Xt=p,zn=m,no=c,Ko(e),r&8192&&(t=e.stateNode,t._visibility=n?t._visibility&
-2:t._visibility|1,!n||o===null||i||no||Xt||(t=i||Xt,a=no,o=Xt,no=n||no,Xt=t,gl(e,2),no=a,Xt=o),!n&&zn||lx(e,n)),r&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Vm(e,a))));break;case 19:$o(t,e,a),Ko(e),r&4&&(t=e.
updateQueue,t!==null&&(e.updateQueue=null,Vm(e,t)));break;case 30:r&512&&(Xt||o===null||xo(o,o.return)),r=SC(),n=Df,i=(a&335544064)===a,c=e.memoizedProps,Df=i&&Os(c.default,c.update)!=="none",$o(t,e,a),Ko(e),i&&o!==null&&Ht&&(e.flags|=4),Df=
n,Ht=r;break;case 21:break;case 7:r&512&&(Xt||o===null||xo(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:$o(t,e,a),Ko(e)}}function Ko(e){var t=e.flags;if(t&2){try{for(var a,o=e.return;o!==null;){if(H2(o)){a=o;break}
o=o.return}o=null;for(var r=e.return;r!==null;){if(fb(r)){var n=r.stateNode;o===null?o=[n]:o.push(n)}if(cb(r))break;r=r.return}var i=o;if(a==null)throw Error(ce(160));switch(a.tag){case 27:var c=a.stateNode,p=lv(e);D1(e,p,c,i);break;case 5:
var m=a.stateNode;a.flags&32&&(ic(m,""),a.flags&=-33);var k=lv(e);D1(e,k,m,i);break;case 3:case 4:var b=a.stateNode.containerInfo,w=lv(e);tx(e,w,b,i);break;default:throw Error(ce(161))}}catch(S){Zt(e,e.return,S)}e.flags&=-3}t&4096&&(e.flags&=
-4097)}function tT(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;tT(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,vc=!0,t.reset(),vc=!1),e=e.sibling}}function Pu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)aT(t,e),t=t.sibling;else
K2(t,!1)}function aT(e,t){var a=e.alternate;if(a===null)ax(e,!1);else switch(e.tag){case 3:if(sx=Fn=!1,gL(),Pu(t,e),!Fn&&!P1){if(e=Hn,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var r=e[o+1];RT(a,e[o+2]),a=a.ownerDocument.documentElement,a!==
null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.
viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,
fill:"forwards",pseudoElement:"::view-transition"})),sx=!0}Hn=null;break;case 5:Pu(t,e);break;case 4:o=Fn,Fn=!1,Pu(t,e),Fn&&(P1=!0),Fn=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?ax(e,!1):Pu(t,e));break;case 30:o=Fn,r=gL(),
Fn=!1,Pu(t,e),Fn&&(e.flags|=4);var n=e.memoizedProps,i=e.stateNode;t=Rs(n,i),i=Rs(a.memoizedProps,i);var c=Os(n.default,n.update);c==="none"?t=!1:(n=a.memoizedState,a.memoizedState=null,a=e.child,ir=0,t=db(e,a,t,i,c,n,!0),ir!==(n===null?0:n.
length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(fc(e,e.memoizedProps.onUpdate),Hn=r):r!==null&&(r.push.apply(r,Hn),Hn=r),Fn=(e.flags&32)!==0?!0:o;break;default:Pu(t,e)}}function qn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)X2(e,t.alternate,
t),t=t.sibling}function gl(e,t){for(e=e.child;e!==null;){var a=e,o=t;switch(a.tag){case 0:case 11:case 14:case 15:Fl(4,a,a.return),gl(a,o);break;case 1:xo(a,a.return);var r=a.stateNode;typeof r.componentWillUnmount=="function"&&U2(a,a.return,
r),gl(a,o);break;case 27:(o&2)!==0&&zT(a.stateNode,a.type,a.memoizedProps);case 5:xo(a,a.return),a.tag!==5&&a.tag!==27||Hf(a),gl(a,o);break;case 6:Hf(a);break;case 26:xo(a,a.return),r=a.stateNode,a.memoizedState!==null||r===null||Xt||r.parentNode.
removeChild(r),gl(a,o);break;case 22:a.memoizedState===null&&gl(a,o);break;case 30:xo(a,a.return),gl(a,o);break;case 7:xo(a,a.return);default:gl(a,o)}e=e.sibling}}function vn(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){
var o=t.alternate,r=e,n=t,i=n.flags,c=(a&1)!==0;switch(n.tag){case 0:case 11:case 15:vn(r,n,a),gd(4,n);break;case 1:if(vn(r,n,a),o=n,r=o.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(k){Zt(o,o.return,k)}if(o=
n,r=o.updateQueue,r!==null){var p=o.stateNode;try{var m=r.shared.hiddenCallbacks;if(m!==null)for(r.shared.hiddenCallbacks=null,r=0;r<m.length;r++)WI(m[r],p)}catch(k){Zt(o,o.return,k)}}c&&i&64&&q2(n),Un(n,n.return);break;case 27:(a&2)!==0&&V2(
n);case 5:n.tag!==5&&n.tag!==27||mL(n),vn(r,n,a),c&&o===null&&i&4&&ex(n),Un(n,n.return);break;case 6:mL(n);break;case 26:p=n.stateNode,n.memoizedState!==null||p===null||no||Lx(rd(p.ownerDocument),n.type,p),vn(r,n,a),c&&o===null&&i&4&&ex(n),
Un(n,n.return);break;case 12:vn(r,n,a);break;case 31:vn(r,n,a),c&&i&4&&Q2(r,n);break;case 13:vn(r,n,a),c&&i&4&&J2(r,n);break;case 22:n.memoizedState===null&&vn(r,n,a),Un(n,n.return);break;case 30:vn(r,n,a),Un(n,n.return);break;case 7:Un(n,n.
return);default:vn(r,n,a)}t=t.sibling}}function pb(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.
memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&md(a))}function mb(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&md(e))}function Gr(e,t,a,o){var r=(a&
335544064)===a;if(t.subtreeFlags&(r?10262:10256))for(t=t.child;t!==null;)oT(e,t,a,o),t=t.sibling;else r&&$2(t)}function oT(e,t,a,o){var r=(a&335544064)===a;r&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&s1(t);var n=t.flags;
switch(t.tag){case 0:case 11:case 15:Gr(e,t,a,o),n&2048&&gd(9,t);break;case 1:Gr(e,t,a,o);break;case 3:Gr(e,t,a,o),r&&sx&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="ro\
ot"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),n&2048&&(n=null,t.alternate!==null&&(n=t.alternate.memoizedState.cache),t=t.memoizedState.
cache,t!==n&&(t.refCount++,n!=null&&md(n)));break;case 12:if(n&2048){Gr(e,t,a,o),n=t.stateNode;try{var i=t.memoizedProps,c=i.id,p=i.onPostCommit;typeof p=="function"&&p(c,t.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(m){
Zt(t,t.return,m)}}else Gr(e,t,a,o);break;case 31:Gr(e,t,a,o);break;case 13:Gr(e,t,a,o);break;case 23:break;case 22:i=t.stateNode,c=t.alternate,t.memoizedState!==null?(r&&c!==null&&c.memoizedState===null&&s1(c),i._visibility&2?Gr(e,t,a,o):Vf(
e,t)):(r&&c!==null&&c.memoizedState!==null&&s1(t),i._visibility&2?Gr(e,t,a,o):(i._visibility|=2,Nu(e,t,a,o,(t.subtreeFlags&10256)!==0||!1))),n&2048&&pb(c,t);break;case 24:Gr(e,t,a,o),n&2048&&mb(t.alternate,t);break;case 30:r&&(n=t.alternate,
n!==null&&(Wn(n.child,!0),Wn(t.child,!0))),Gr(e,t,a,o);break;default:Gr(e,t,a,o)}}function Nu(e,t,a,o,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var n=e,i=t,c=a,p=o,m=i.flags;switch(i.tag){case 0:case 11:case 15:Nu(n,
i,c,p,r),gd(8,i);break;case 23:break;case 22:var k=i.stateNode;i.memoizedState!==null?k._visibility&2?Nu(n,i,c,p,r):Vf(n,i):(k._visibility|=2,Nu(n,i,c,p,r)),r&&m&2048&&pb(i.alternate,i);break;case 24:Nu(n,i,c,p,r),r&&m&2048&&mb(i.alternate,
i);break;default:Nu(n,i,c,p,r)}t=t.sibling}}function Vf(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,o=t,r=o.flags;switch(o.tag){case 22:Vf(a,o),r&2048&&pb(o.alternate,o);break;case 24:Vf(a,o),r&2048&&mb(o.alternate,o);break;default:
Vf(a,o)}t=t.sibling}}var ki=8192;function bi(e,t,a){if(e.subtreeFlags&ki)for(e=e.child;e!==null;)rT(e,t,a),e=e.sibling}function rT(e,t,a){switch(e.tag){case 26:bi(e,t,a),e.flags&ki&&(e.memoizedState!==null?WB(a,xn,e.memoizedState,e.memoizedProps):
(e=e.stateNode,(t&335544128)===t&&VL(a,e)));break;case 5:bi(e,t,a),e.flags&ki&&(e=e.stateNode,(t&335544128)===t&&VL(a,e));break;case 3:case 4:var o=xn;xn=rd(e.stateNode.containerInfo),bi(e,t,a),xn=o;break;case 22:e.memoizedState===null&&(o=
e.alternate,o!==null&&o.memoizedState!==null?(o=ki,ki=16777216,bi(e,t,a),ki=o):bi(e,t,a));break;case 30:if((e.flags&ki)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var r=e.stateNode;r.paired=null,Ir===null&&(Ir=new Map),Ir.set(o,r)}bi(
e,t,a);break;default:bi(e,t,a)}}function nT(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Lf(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<
t.length;a++){var o=t[a];so=o,lT(o,e)}nT(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)sT(e),e=e.sibling}function sT(e){switch(e.tag){case 0:case 11:case 15:Lf(e),e.flags&2048&&Fl(9,e,e.return);break;case 3:Lf(e);break;case 12:Lf(e);break;case 22:
var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,l1(e)):Lf(e);break;default:Lf(e)}}function l1(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){
var o=t[a];so=o,lT(o,e)}nT(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Fl(8,t,t.return),l1(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,l1(t));break;default:l1(t)}e=e.sibling}}function lT(e,t){
for(;so!==null;){var a=so;switch(a.tag){case 0:case 11:case 15:Fl(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:md(a.memoizedState.
cache)}if(o=a.child,o!==null)o.return=a,so=o;else e:for(a=e;so!==null;){o=so;var r=o.sibling,n=o.return;if(Y2(o),o===a){so=null;break e}if(r!==null){r.return=n,so=r;break e}so=n}}}var $N={getCacheForType:function(e){var t=yo(Ua),a=t.data.get(
e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return yo(Ua).controller.signal}},KN=typeof WeakMap=="function"?WeakMap:Map,Gt=0,na=null,Ot=null,Bt=0,Wt=0,Sr=null,Sl=!1,Sc=!1,hb=!1,Ms=0,Ea=0,ql=0,Ri=0,O1=0,Tr=0,cc=0,
jf=null,lr=null,ux=!1,oh=0,iT=0,N1=1/0,B1=null,Dl=null,La=0,yn=null,Bi=null,Xn=0,cx=0,fx=null,uT=null,oc=null,rc=null,nc=null,Gf=0,i1=null;function Er(){return(Gt&2)!==0&&Bt!==0?Bt&-Bt:pt.T!==null?vb():pI()}function cT(){if(Tr===0)if((Bt&536870912)===
0||At){var e=_m;_m<<=1,(_m&3932160)===0&&(_m=262144),Tr=e}else Tr=536870912;return e=Co.current,e!==null&&(e.flags|=32),Tr}function fc(e,t){if(t!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=ET(Rs(e.memoizedProps,a))),rc===null&&(rc=[]),
rc.push(t.bind(null,o))}}function cr(e,t,a){(e===na&&(Wt===2||Wt===9)||e.cancelPendingCommit!==null)&&(dc(e,0),Cl(e,Bt,Tr,!1)),fd(e,a),((Gt&2)===0||e!==na)&&(e===na&&((Gt&2)===0&&(Ri|=a),Ea===4&&Cl(e,Bt,Tr,!1)),Zn(e))}function fT(e,t,a){if((Gt&
6)!==0)throw Error(ce(327));var o=!a&&(t&127)===0&&(t&e.expiredLanes)===0||cd(e,t),r=o?YN(e,t):uv(e,t,!0),n=o;do{if(r===0){Sc&&!o&&Cl(e,t,0,!1);break}else{if(a=e.current.alternate,n&&!XN(a)){r=uv(e,t,!1),n=!1;continue}if(r===2){if(n=t,e.errorRecoveryDisabledLanes&
n)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var c=e;r=jf;var p=c.current.memoizedState.isDehydrated;if(p&&(dc(c,i).flags|=256),i=uv(c,i,!1),i!==2&&i!==6){if(hb&&!p){c.errorRecoveryDisabledLanes|=
n,Ri|=n,r=4;break e}n=lr,lr=r,n!==null&&(lr===null?lr=n:lr.push.apply(lr,n))}r=i}if(n=!1,r!==2)continue}}if(r===1){dc(e,0),Cl(e,t,0,!0);break}e:{switch(o=e,n=r,n){case 0:case 1:throw Error(ce(345));case 4:if((t&4194048)!==t&&(t&62914560)!==
t)break;case 6:Cl(o,t,Tr,!Sl);break e;case 2:lr=null;break;case 3:case 5:break;default:throw Error(ce(329))}if((t&62914560)===t&&(r=oh+300-Ar(),10<r)){if(Cl(o,t,Tr,!Sl),V1(o,0,!0)!==0)break e;Xn=t,o.timeoutHandle=bb(xL.bind(null,o,a,lr,B1,ux,
t,Tr,Ri,cc,Sl,n,"Throttled",-0,0),r);break e}xL(o,a,lr,B1,ux,t,Tr,Ri,cc,Sl,n,null,-0,0)}}break}while(!0);Zn(e)}function xL(e,t,a,o,r,n,i,c,p,m,k,b,w,S){e.timeoutHandle=-1;var O=t.subtreeFlags,H=(n&335544064)===n;if(b=null,(H||O&8192||(O&16785408)===
16785408)&&(b={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:jn},Ir=null,rT(t,n,b),H&&(O=b,H=e.containerInfo,H=(H.nodeType===9?H:H.ownerDocument).__reactViewTransition,
H!=null&&(O.count++,O.waitingForViewTransition=!0,O=nd.bind(O),H.finished.then(O,O))),O=(n&62914560)===n?oh-Ar():(n&4194048)===n?iT-Ar():0,O=YB(b,O),O!==null)){Xn=n,e.cancelPendingCommit=O(yL.bind(null,e,t,n,a,o,r,i,c,p,m,k,b,null,w,S)),Cl(
e,n,i,!m);return}yL(e,t,n,a,o,r,i,c,p,m,k,b)}function XN(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var r=a[o],n=r.getSnapshot;r=r.value;
try{if(!Dr(n(),r))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}
function Cl(e,t,a,o){t=iI(e,t),t&=~O1,t&=~Ri,e.suspendedLanes|=t,e.pingedLanes&=~t,o&&(e.warmLanes|=t),o=e.expirationTimes;for(var r=t;0<r;){var n=31-_r(r),i=1<<n;o[n]=-1,r&=~i}a!==0&&cI(e,a,t)}function rh(){return(Gt&6)===0?(vd(0,!1),!1):!0}
function gb(){if(Ot!==null){if(Wt===0)var e=Ot.return;else e=Ot,Ls=Hi=null,Jx(e),ec=null,Qf=0,e=Ot;for(;e!==null;)F2(e.alternate,e),e=e.return;Ot=null}}function dc(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,gB(a)),a=e.cancelPendingCommit,
a!==null&&(e.cancelPendingCommit=null,a()),Xn=0,gb(),na=e,Ot=a=Is(e.current,null),Bt=t,Wt=0,Sr=null,Sl=!1,Sc=cd(e,t),hb=!1,cc=Tr=O1=Ri=ql=Ea=0,lr=jf=null,ux=!1,Ms=iI(e,t),X1(),a}function dT(e,t){Ct=null,pt.H=R1,t===wc||t===Z1?(t=GC(),Wt=3):
t===Gx?(t=GC(),Wt=4):Wt=t===lb?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Sr=t,Ot===null&&(Ea=1,_1(e,Yr(t,e.current)))}function pT(){var e=Co.current;return e===null?!0:(Bt&4194048)===Bt?No===null:(Bt&62914560)===Bt||(Bt&
536870912)!==0?e===No:!1}function mT(){var e=pt.H;return pt.H=R1,e===null?R1:e}function hT(){var e=pt.A;return pt.A=$N,e}function z1(){Ea=4,Sl||(Bt&4194048)!==Bt&&Co.current!==null||(Sc=!0),(ql&134217727)===0&&(Ri&134217727)===0||na===null||
Cl(na,Bt,Tr,!1)}function uv(e,t,a){var o=Gt;Gt|=2;var r=mT(),n=hT();(na!==e||Bt!==t)&&(B1=null,dc(e,t)),t=!1;var i=Ea;e:do try{if(Wt!==0&&Ot!==null){var c=Ot,p=Sr;switch(Wt){case 8:gb(),i=6;break e;case 3:case 2:case 9:case 6:Co.current===null&&
(t=!0);var m=Wt;if(Wt=0,Sr=null,Wu(e,c,p,m),a&&Sc){i=0;break e}break;default:m=Wt,Wt=0,Sr=null,Wu(e,c,p,m)}}WN(),i=Ea;break}catch(k){dT(e,k)}while(!0);return t&&e.shellSuspendCounter++,Ls=Hi=null,Gt=o,pt.H=r,pt.A=n,Ot===null&&(na=null,Bt=0,
X1()),i}function WN(){for(;Ot!==null;)gT(Ot)}function YN(e,t){var a=Gt;Gt|=2;var o=mT(),r=hT();na!==e||Bt!==t?(B1=null,N1=Ar()+500,dc(e,t)):Sc=cd(e,t);e:do try{if(Wt!==0&&Ot!==null){t=Ot;var n=Sr;t:switch(Wt){case 1:Wt=0,Sr=null,Wu(e,t,n,1);
break;case 2:case 9:if(jC(n)){Wt=0,Sr=null,bL(t);break}t=function(){Wt!==2&&Wt!==9||na!==e||(Wt=7),Zn(e)},n.then(t,t);break e;case 3:Wt=7;break e;case 4:Wt=5;break e;case 7:jC(n)?(Wt=0,Sr=null,bL(t)):(Wt=0,Sr=null,Wu(e,t,n,7));break;case 5:
var i=null;switch(Ot.tag){case 26:i=Ot.memoizedState;case 5:case 27:var c=Ot;if(i?UT(i):c.stateNode.complete){Wt=0,Sr=null;var p=c.sibling;if(p!==null)Ot=p;else{var m=c.return;m!==null?(Ot=m,nh(m)):Ot=null}break t}}Wt=0,Sr=null,Wu(e,t,n,5);
break;case 6:Wt=0,Sr=null,Wu(e,t,n,6);break;case 8:gb(),Ea=6;break e;default:throw Error(ce(462))}}ZN();break}catch(k){dT(e,k)}while(!0);return Ls=Hi=null,pt.H=o,pt.A=r,Gt=a,Ot!==null?0:(na=null,Bt=0,X1(),Ea)}function ZN(){for(;Ot!==null&&!m6();)
gT(Ot)}function gT(e){var t=z2(e.alternate,e,Ms);e.memoizedProps=e.pendingProps,t===null?nh(e):Ot=t}function bL(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=lL(a,t,t.pendingProps,t.type,void 0,Bt);break;case 11:t=lL(a,t,t.pendingProps,
t.type.render,t.ref,Bt);break;case 5:Jx(t);var o=t;o===io&&(At?(k1(o),o.tag===5&&o.stateNode!=null&&(ua=o.stateNode)):(k1(o),At=!0));default:F2(a,t),t=Ot=qI(t,Ms),t=z2(a,t,Ms)}e.memoizedProps=e.pendingProps,t===null?nh(e):Ot=t}function Wu(e,t,a,o){
Ls=Hi=null,Jx(t),ec=null,Qf=0;var r=t.return;try{if(zN(e,r,t,a,Bt)){Ea=1,_1(e,Yr(a,e.current)),Ot=null;return}}catch(n){if(r!==null)throw Ot=r,n;Ea=1,_1(e,Yr(a,e.current)),Ot=null;return}t.flags&32768?(At||o===1?e=!0:Sc||(Bt&536870912)!==0?
e=!1:(Sl=e=!0,(o===2||o===9||o===3||o===6)&&(o=Co.current,o!==null&&o.tag===13&&(o.flags|=16384))),vT(t,e)):nh(t)}function nh(e){var t=e;do{if((t.flags&32768)!==0){vT(t,Sl);return}e=t.return;var a=HN(t.alternate,t,Ms);if(a!==null){Ot=a;return}
if(t=t.sibling,t!==null){Ot=t;return}Ot=t=e}while(t!==null);Ea===0&&(Ea=5)}function vT(e,t){do{var a=VN(e.alternate,e);if(a!==null){a.flags&=32767,Ot=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=
e.sibling,e!==null)){Ot=e;return}Ot=e=a}while(e!==null);Ea=6,Ot=null}function yL(e,t,a,o,r,n,i,c,p,m,k,b){e.cancelPendingCommit=null;do sh();while(La!==0);if((Gt&6)!==0)throw Error(ce(327));if(t!==null){if(t===e.current)throw Error(ce(177));
e===na&&(Ot=na=null,Bt=0),Bi=t,yn=e,Xn=a,fx=r,uT=o,QN(e,t,a,i,c,p,b)}}function QN(e,t,a,o,r,n,i){var c=t.lanes|t.childLanes;if(cx=c,c|=Fx,C6(e,a,c,o,r,n),rc=null,(a&335544064)===a?(nc=IN(e),o=10262):(nc=null,o=10256),(t.subtreeFlags&o)!==0||
(t.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,rB(v1,function(){return hx(),null})):(e.callbackNode=null,e.callbackPriority=0),M1=!1,o=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||o){o=pt.T,pt.T=null,r=$t.p,$t.p=2,n=Gt,Gt|=4;try{
jN(e,t,a)}finally{Gt=n,$t.p=r,pt.T=o}}La=1,M1?oc=kB(i,e.containerInfo,nc,dx,px,eB,mx,hx,JN,null,null):(dx(),px(),mx())}function JN(e){if(La!==0){var t=yn.onRecoverableError;t(e,{componentStack:null})}}function eB(){La===3&&(La=0,aT(Bi,yn),La=
4)}function dx(){if(La===1){La=0;var e=yn,t=Bi,a=Xn,o=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||o){o=pt.T,pt.T=null;var r=$t.p;$t.p=2;var n=Gt;Gt|=4;try{Df=P1=!1,eT(t,e,a),a=bx;var i=DI(e.containerInfo),c=a.focusedElem,p=a.selectionRange;
if(i!==c&&c&&c.ownerDocument&&EI(c.ownerDocument.documentElement,c)){if(p!==null&&zx(c)){var m=p.start,k=p.end;if(k===void 0&&(k=m),"selectionStart"in c)c.selectionStart=m,c.selectionEnd=Math.min(k,c.value.length);else{var b=c.ownerDocument||
document,w=b&&b.defaultView||window;if(w.getSelection){var S=w.getSelection(),O=c.textContent.length,H=Math.min(p.start,O),B=p.end===void 0?H:Math.min(p.end,O);!S.extend&&H>B&&(i=B,B=H,H=i);var L=NC(c,H),T=NC(c,B);if(L&&T&&(S.rangeCount!==1||
S.anchorNode!==L.node||S.anchorOffset!==L.offset||S.focusNode!==T.node||S.focusOffset!==T.offset)){var E=b.createRange();E.setStart(L.node,L.offset),S.removeAllRanges(),H>B?(S.addRange(E),S.extend(T.node,T.offset)):(E.setEnd(T.node,T.offset),
S.addRange(E))}}}}for(b=[],S=c;S=S.parentNode;)S.nodeType===1&&b.push({element:S,left:S.scrollLeft,top:S.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<b.length;c++){var q=b[c];q.element.scrollLeft=q.left,q.element.scrollTop=q.
top}}vc=!!xx,bx=xx=null}finally{Gt=n,$t.p=r,pt.T=o}}e.current=t,La=2}}function px(){if(La===2){La=0;var e=yn,t=Bi,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=pt.T,pt.T=null;var o=$t.p;$t.p=2;var r=Gt;Gt|=4;try{X2(e,t.alternate,t)}finally{
Gt=r,$t.p=o,pt.T=a}}La=3}}function mx(){if(La===4||La===3){La=0;var e=oc;oc=null,h6();var t=yn,a=Bi,o=Xn,r=uT,n=(o&335544064)===o?10262:10256;if((a.subtreeFlags&n)!==0||(a.flags&n)!==0?La=5:(La=0,Bi=yn=null,xT(t,t.pendingLanes)),n=t.pendingLanes,
n===0&&(Dl=null),Dx(o),a=a.stateNode,Rr&&typeof Rr.onCommitFiberRoot=="function")try{Rr.onCommitFiberRoot(ud,a,void 0,(a.current.flags&128)===128)}catch{}if(r!==null){a=pt.T,n=$t.p,$t.p=2,pt.T=null;try{for(var i=t.onRecoverableError,c=0;c<r.
length;c++){var p=r[c];i(p.value,{componentStack:p.stack})}}finally{pt.T=a,$t.p=n}}if(r=rc,i=nc,nc=null,r!==null&&(rc=null,i===null&&(i=[]),e!==null))for(p=0;p<r.length;p++)a=(0,r[p])(i),a!==void 0&&e.finished.finally(a);(Xn&3)!==0&&sh(),Zn(
t),n=t.pendingLanes,(o&261930)!==0&&(n&42)!==0?t===i1?Gf++:(Gf=0,i1=t):(Gf=0,i1=null),vd(0,!1)}}function xT(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,md(t)))}function sh(){return oc!==null&&(oc.skipTransition(),
oc=null),dx(),px(),mx(),hx()}function hx(){if(La!==5)return!1;var e=yn,t=cx;cx=0;var a=Dx(Xn),o=pt.T,r=$t.p;try{$t.p=32>a?32:a,pt.T=null,a=fx,fx=null;var n=yn,i=Xn;if(La=0,Bi=yn=null,Xn=0,(Gt&6)!==0)throw Error(ce(331));var c=Gt;if(Gt|=4,sT(
n.current),oT(n,n.current,i,a),Gt=c,vd(0,!1),Rr&&typeof Rr.onPostCommitFiberRoot=="function")try{Rr.onPostCommitFiberRoot(ud,n)}catch{}return!0}finally{$t.p=r,pt.T=o,xT(e,t)}}function wL(e,t,a){t=Yr(a,t),t=Xv(e.stateNode,t,2),e=Rl(e,t,2),e!==
null&&(fd(e,2),Zn(e))}function Zt(e,t,a){if(e.tag===3)wL(e,e,a);else for(;t!==null;){if(t.tag===3){wL(t,e,a);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="func\
tion"&&(Dl===null||!Dl.has(o))){e=Yr(a,e),a=M2(2),o=Rl(t,a,2),o!==null&&(P2(a,o,t,e),fd(o,2),Zn(o));break}}t=t.return}}function cv(e,t,a){var o=e.pingCache;if(o===null){o=e.pingCache=new KN;var r=new Set;o.set(t,r)}else r=o.get(t),r===void 0&&
(r=new Set,o.set(t,r));r.has(a)||(hb=!0,r.add(a),e=tB.bind(null,e,t,a),t.then(e,e))}function tB(e,t,a){var o=e.pingCache;o!==null&&o.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,na===e&&(Bt&a)===a&&((Ea===4||Ea===3&&(Bt&62914560)===
Bt&&300>Ar()-oh)&&(Gt&2)===0?dc(e,0):O1|=a,cc===Bt&&(cc=0)),Zn(e)}function bT(e,t){t===0&&(t=uI()),e=Ui(e,t),e!==null&&(fd(e,t),Zn(e))}function aB(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),bT(e,a)}function oB(e,t){var a=0;switch(e.
tag){case 31:case 13:var o=e.stateNode,r=e.memoizedState;r!==null&&(a=r.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(ce(314))}o!==null&&o.delete(t),bT(e,a)}function rB(e,t){return _x(
e,t)}var pc=null,Bu=null,gx=!1,F1=!1,fv=!1,Ll=0;function Zn(e){e!==Bu&&e.next===null&&(Bu===null?pc=Bu=e:Bu=Bu.next=e),F1=!0,gx||(gx=!0,sB())}function vd(e,t){if(!fv&&F1){fv=!0;do for(var a=!1,o=pc;o!==null;){if(!t)if(e!==0){var r=o.pendingLanes;
if(r===0)var n=0;else{var i=o.suspendedLanes,c=o.pingedLanes;n=(1<<31-_r(42|e)+1)-1,n&=r&~(i&~c),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(a=!0,kL(o,n))}else n=Bt,n=V1(o,o===na?n:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(n&3)===
0||cd(o,n)||(a=!0,kL(o,n));o=o.next}while(a);fv=!1}}function nB(){yT()}function yT(){F1=gx=!1;var e=0;Ll!==0&&hB()&&(e=Ll);for(var t=Ar(),a=null,o=pc;o!==null;){var r=o.next,n=wT(o,t);n===0?(o.next=null,a===null?pc=r:a.next=r,r===null&&(Bu=
a)):(a=o,(e!==0||(n&3)!==0)&&(F1=!0)),o=r}La!==0&&La!==5||vd(e,!1),Ll!==0&&(Ll=0)}function wT(e,t){for(var a=e.suspendedLanes,o=e.pingedLanes,r=e.expirationTimes,n=e.pendingLanes&-62914561;0<n;){var i=31-_r(n),c=1<<i,p=r[i];p===-1?((c&a)===
0||(c&o)!==0)&&(r[i]=S6(c,t)):p<=t&&(e.expiredLanes|=c),n&=~c}if(t=na,a=Bt,a=V1(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===t&&(Wt===2||Wt===9)||e.cancelPendingCommit!==null)return o!==null&&o!==
null&&V0(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||cd(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(o!==null&&V0(o),Dx(a)){case 2:case 8:a=sI;break;case 32:a=v1;break;case 268435456:a=lI;break;default:a=v1}return o=
kT.bind(null,e),a=_x(a,o),e.callbackPriority=t,e.callbackNode=a,t}return o!==null&&o!==null&&V0(o),e.callbackPriority=2,e.callbackNode=null,2}function kT(e,t){if(La!==0&&La!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;
if(sh()&&e.callbackNode!==a)return null;var o=Bt;return o=V1(e,e===na?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(fT(e,o,t),wT(e,Ar()),e.callbackNode!=null&&e.callbackNode===a?kT.bind(null,e):null)}function kL(e,t){if(sh())
return null;fT(e,t,!0)}function sB(){vB(function(){(Gt&6)!==0?_x(nI,nB):yT()})}function vb(){if(Ll===0){var e=Mi;e===0&&(e=Rm,Rm<<=1,(Rm&261888)===0&&(Rm=256)),Ll=e}return Ll}function SL(e){return e==null||typeof e=="symbol"||typeof e=="boo\
lean"?null:typeof e=="function"?e:Ym(e)}function lB(e,t,a,o,r){if(t==="submit"&&a&&a.stateNode===r){var n=SL((r[dr]||null).action),i=o.submitter;i&&(t=(t=i[dr]||null)?SL(t.formAction):i.getAttribute("formAction"),t!==null&&(n=t,i=null));var c=new G1(
"action","action",null,o,r);e.push({event:c,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ll!==0){var p=new FormData(r,i);$v(a,{pending:!0,data:p,method:r.method,action:n},null,p)}}else typeof n=="function"&&(c.preventDefault(),
p=new FormData(r,i),$v(a,{pending:!0,data:p,method:r.method,action:n},n,p))},currentTarget:r}]})}}for(jm=0;jm<Ov.length;jm++)Gm=Ov[jm],CL=Gm.toLowerCase(),LL=Gm[0].toUpperCase()+Gm.slice(1),wn(CL,"on"+LL);var Gm,CL,LL,jm;wn(PI,"onAnimationE\
nd");wn(OI,"onAnimationIteration");wn(NI,"onAnimationStart");wn("dblclick","onDoubleClick");wn("focusin","onFocus");wn("focusout","onBlur");wn(xN,"onTransitionRun");wn(bN,"onTransitionStart");wn(yN,"onTransitionCancel");wn(BI,"onTransitionE\
nd");lc("onMouseEnter",["mouseout","mouseover"]);lc("onMouseLeave",["mouseout","mouseover"]);lc("onPointerEnter",["pointerout","pointerover"]);lc("onPointerLeave",["pointerout","pointerover"]);Fi("onChange","change click focusin focusout in\
put keydown keyup selectionchange".split(" "));Fi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Fi("onBeforeInput",["compositionend","keypress","textInput","paste"]);Fi("onComp\
ositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Fi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Fi("onCompositionUpdate","compositionupdate focusout keydown\
 keypress keyup mousedown".split(" "));var td="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeup\
date volumechange waiting".split(" "),iB=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(td));function ST(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],r=o.event;o=o.listeners;e:{var n=void 0;
if(t)for(var i=o.length-1;0<=i;i--){var c=o[i],p=c.instance,m=c.currentTarget;if(c=c.listener,p!==n&&r.isPropagationStopped())break e;n=c,r.currentTarget=m;try{n(r)}catch(k){b1(k)}r.currentTarget=null,n=p}else for(i=0;i<o.length;i++){if(c=o[i],
p=c.instance,m=c.currentTarget,c=c.listener,p!==n&&r.isPropagationStopped())break e;n=c,r.currentTarget=m;try{n(r)}catch(k){b1(k)}r.currentTarget=null,n=p}}}}function Pt(e,t){var a=t[bC];a===void 0&&(a=t[bC]=new Set);var o=e+"__bubble";a.has(
o)||(CT(t,e,2,!1),a.add(o))}function dv(e,t,a){var o=0;t&&(o|=4),CT(a,e,o,t)}var $m="_reactListening"+Math.random().toString(36).slice(2);function xb(e){if(!e[$m]){e[$m]=!0,hI.forEach(function(a){a!=="selectionchange"&&(iB.has(a)||dv(a,!1,e),
dv(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[$m]||(t[$m]=!0,dv("selectionchange",!1,t))}}function CT(e,t,a,o){switch(XT(t)){case 2:var r=e8;break;case 8:r=t8;break;default:r=Lb}a=r.bind(null,t,a,e),r=void 0,!Ev||t!=="tou\
chstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),o?r!==void 0?e.addEventListener(t,a,{capture:!0,passive:r}):e.addEventListener(t,a,!0):r!==void 0?e.addEventListener(t,a,{passive:r}):e.addEventListener(t,a,!1)}function pv(e,t,a,o,r){var n=o;if((t&
1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var i=o.tag;if(i===3||i===4){var c=o.stateNode.containerInfo;if(c===r)break;if(i===4)for(i=o.return;i!==null;){var p=i.tag;if((p===3||p===4)&&i.stateNode.containerInfo===r)return;i=i.
return}for(;c!==null;){if(i=Si(c),i===null)return;if(p=i.tag,p===5||p===6||p===26||p===27){o=n=i;continue e}c=c.parentNode}}o=o.return}SI(function(){var m=n,k=Px(a),b=[];e:{var w=zI.get(e);if(w!==void 0){var S=G1,O=e;switch(e){case"keypress":
if(Qm(a)===0)break e;case"keydown":case"keyup":S=X6;break;case"focusin":O="focus",S=W0;break;case"focusout":O="blur",S=W0;break;case"beforeblur":case"afterblur":S=W0;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"\
mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=TC;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=N6;break;case"touchcanc\
el":case"touchend":case"touchmove":case"touchstart":S=J6;break;case PI:case OI:case NI:S=F6;break;case BI:S=tN;break;case"scroll":case"scrollend":S=P6;break;case"wheel":S=oN;break;case"copy":case"cut":case"paste":S=U6;break;case"gotpointerc\
apture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=RC;break;case"submit":S=Z6;break;case"toggle":case"beforetoggle":S=nN}var H=(t&4)!==0,B=!H&&(e==="\
scroll"||e==="scrollend"),L=H?w!==null?w+"Capture":null:w;H=[];for(var T=m,E;T!==null;){var q=T;if(E=q.stateNode,q=q.tag,q!==5&&q!==26&&q!==27||E===null||L===null||(q=Kf(T,L),q!=null&&H.push(ad(T,q,E))),B)break;T=T.return}0<H.length&&(w=new S(
w,O,null,a,k),b.push({event:w,listeners:H}))}}if((t&7)===0){e:{if(S=e==="mouseover"||e==="pointerover",w=e==="mouseout"||e==="pointerout",S&&a!==_v&&(O=a.relatedTarget||a.fromElement)&&(Si(O)||O[bc]))break e;(w||S)&&(O=k.window===k?k:(S=k.ownerDocument)?
S.defaultView||S.parentWindow:window,w?(S=a.relatedTarget||a.toElement,w=m,S=S?Si(S):null,S!==null&&(B=id(S),H=S.tag,S!==B||H!==5&&H!==27&&H!==6)&&(S=null)):(w=null,S=m),w!==S&&(H=TC,q="onMouseLeave",L="onMouseEnter",T="mouse",(e==="pointer\
out"||e==="pointerover")&&(H=RC,q="onPointerLeave",L="onPointerEnter",T="pointer"),B=w==null?O:_f(w),E=S==null?O:_f(S),O=new H(q,T+"leave",w,a,k),O.target=B,O.relatedTarget=E,q=null,Si(k)===m&&(H=new H(L,T+"enter",S,a,k),H.target=E,H.relatedTarget=
B,q=H),B=q,H=w&&S?xv(w,S,uB):null,w!==null&&IL(b,O,w,H,!1),S!==null&&B!==null&&IL(b,B,S,H,!0)))}e:{if(w=m?_f(m):window,S=w.nodeName&&w.nodeName.toLowerCase(),S==="select"||S==="input"&&w.type==="file")var G=MC;else if(DC(w))if(RI)G=hN;else{
G=pN;var Y=dN}else S=w.nodeName,!S||S.toLowerCase()!=="input"||w.type!=="checkbox"&&w.type!=="radio"?m&&Mx(m.elementType)&&(G=MC):G=mN;if(G&&(G=G(e,m))){AI(b,G,a,k);break e}Y&&Y(e,w,m)}switch(Y=m?_f(m):window,e){case"focusin":(DC(Y)||Y.contentEditable===
"true")&&(Vu=Y,Mv=m,Of=null);break;case"focusout":Of=Mv=Vu=null;break;case"mousedown":Pv=!0;break;case"contextmenu":case"mouseup":case"dragend":Pv=!1,BC(b,a,k);break;case"selectionchange":if(vN)break;case"keydown":case"keyup":BC(b,a,k)}var Q;
if(Bx)e:{switch(e){case"compositionstart":var X="onCompositionStart";break e;case"compositionend":X="onCompositionEnd";break e;case"compositionupdate":X="onCompositionUpdate";break e}X=void 0}else Hu?II(e,a)&&(X="onCompositionEnd"):e==="key\
down"&&a.keyCode===229&&(X="onCompositionStart");X&&(LI&&a.locale!=="ko"&&(Hu||X!=="onCompositionStart"?X==="onCompositionEnd"&&Hu&&(Q=CI()):(wl=k,Ox="value"in wl?wl.value:wl.textContent,Hu=!0)),Y=q1(m,X),0<Y.length&&(X=new AC(X,e,null,a,k),
b.push({event:X,listeners:Y}),Q?X.data=Q:(Q=TI(a),Q!==null&&(X.data=Q)))),(Q=lN?iN(e,a):uN(e,a))&&(X=q1(m,"onBeforeInput"),0<X.length&&(Y=new AC("onBeforeInput","beforeinput",null,a,k),b.push({event:Y,listeners:X}),Y.data=Q)),lB(b,e,m,a,k)}
ST(b,t)})}function ad(e,t,a){return{instance:e,listener:t,currentTarget:a}}function q1(e,t){for(var a=t+"Capture",o=[];e!==null;){var r=e,n=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||n===null||(r=Kf(e,a),r!=null&&o.unshift(ad(e,r,n)),r=Kf(
e,t),r!=null&&o.push(ad(e,r,n))),e.tag===3)return o;e=e.return}return[]}function uB(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function IL(e,t,a,o,r){for(var n=t._reactName,i=[];a!==null&&a!==o;){
var c=a,p=c.alternate,m=c.stateNode;if(c=c.tag,p!==null&&p===o)break;c!==5&&c!==26&&c!==27||m===null||(p=m,r?(m=Kf(a,n),m!=null&&i.unshift(ad(a,m,p))):r||(m=Kf(a,n),m!=null&&i.push(ad(a,m,p)))),a=a.return}i.length!==0&&e.push({event:t,listeners:i})}
var cB=/\r\n?/g,fB=/\u0000|\uFFFD/g;function TL(e){return(typeof e=="string"?e:""+e).replace(cB,`
`).replace(fB,"")}function LT(e,t){return t=TL(t),TL(e)===t}function Yt(e,t,a,o,r,n){switch(a){case"children":if(typeof o=="string")t==="body"||t==="textarea"&&o===""||ic(e,o);else if(typeof o=="number"||typeof o=="bigint")t!=="body"&&ic(e,
""+o);else return;break;case"className":Dm(e,"class",o);break;case"tabIndex":Dm(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Dm(e,a,o);break;case"style":kI(e,o,n);return;case"data":if(t!=="object"){Dm(e,
"data",o);break}case"src":case"href":if(o===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Ym(o),e.setAttribute(a,o);break;case"a\
ction":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to \
use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(a==="formAction"?(t!=="input"&&Yt(e,t,"name",r.name,r,null),Yt(e,t,"formEncType",r.formEncType,r,null),
Yt(e,t,"formMethod",r.formMethod,r,null),Yt(e,t,"formTarget",r.formTarget,r,null)):(Yt(e,t,"encType",r.encType,r,null),Yt(e,t,"method",r.method,r,null),Yt(e,t,"target",r.target,r,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){
e.removeAttribute(a);break}o=Ym(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=jn);return;case"onScroll":o!=null&&Pt("scroll",e);return;case"onScrollEnd":o!=null&&Pt("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=
null){if(typeof o!="object"||!("__html"in o))throw Error(ce(61));if(a=o.__html,a!=null){if(r.children!=null)throw Error(ce(60));n?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"\
muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHre\
f":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=Ym(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"dr\
aggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"\
async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"o\
pen":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?
e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(
a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":Pt("beforetoggle",e),Pt("toggle",e),Wm(e,"popover",o);break;case"\
xlinkActuate":ks(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":ks(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":ks(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkS\
how":ks(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":ks(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":ks(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":ks(e,"http://\
www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":ks(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":ks(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Wm(e,"is",o);break;case"\
innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=D6.get(a)||a,Wm(e,a,o);else return}Ht=!0}function vx(e,t,a,o,r,n){switch(a){case"style":kI(e,o,n);return;case"dangerouslySetInner\
HTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(ce(61));if(a=o.__html,a!=null){if(r.children!=null)throw Error(ce(60));n?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")ic(e,o);else if(typeof o==
"number"||typeof o=="bigint")ic(e,""+o);else return;break;case"onScroll":o!=null&&Pt("scroll",e);return;case"onScrollEnd":o!=null&&Pt("scrollend",e);return;case"onClick":o!=null&&(e.onclick=jn);return;case"suppressContentEditableWarning":case"\
suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!gI.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(r=a.endsWith("Capture"),n=a.slice(2,r?a.length-7:void 0),t=e[dr]||null,t=t!=
null?t[a]:null,typeof t=="function"&&e.removeEventListener(n,t,r),typeof o=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,o,r);break e}Ht=!0,a in e?e[a]=o:o===!0?
e.setAttribute(a,""):Wm(e,a,o)}return}Ht=!0}function So(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Pt("error",e),Pt("load",e);var o=!1,r=!1,n;for(n in a)if(a.hasOwnProperty(n)){
var i=a[n];if(i!=null)switch(n){case"src":o=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ce(137,t));default:Yt(e,t,n,i,a,null)}}r&&Yt(e,t,"srcSet",a.srcSet,a,null),o&&Yt(e,t,"src",a.src,a,null);return;case"\
input":Pt("invalid",e);var c=n=i=r=null,p=null,m=null;for(o in a)if(a.hasOwnProperty(o)){var k=a[o];if(k!=null)switch(o){case"name":r=k;break;case"type":i=k;break;case"checked":p=k;break;case"defaultChecked":m=k;break;case"value":n=k;break;case"\
defaultValue":c=k;break;case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(ce(137,t));break;default:Yt(e,t,o,k,a,null)}}bI(e,n,c,p,m,i,r,!1);return;case"select":Pt("invalid",e),o=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&
(c=a[r],c!=null))switch(r){case"value":n=c;break;case"defaultValue":i=c;break;case"multiple":o=c;default:Yt(e,t,r,c,a,null)}t=n,a=i,e.multiple=!!o,t!=null?Zu(e,!!o,t,!1):a!=null&&Zu(e,!!o,a,!0);return;case"textarea":Pt("invalid",e),n=r=o=null;
for(i in a)if(a.hasOwnProperty(i)&&(c=a[i],c!=null))switch(i){case"value":o=c;break;case"defaultValue":r=c;break;case"children":n=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(ce(91));break;default:Yt(e,t,i,c,a,null)}wI(e,o,r,
n);return;case"option":for(p in a)a.hasOwnProperty(p)&&(o=a[p],o!=null)&&(p==="selected"?e.selected=o&&typeof o!="function"&&typeof o!="symbol":Yt(e,t,p,o,a,null));return;case"dialog":Pt("beforetoggle",e),Pt("toggle",e),Pt("cancel",e),Pt("c\
lose",e);break;case"iframe":case"object":Pt("load",e);break;case"video":case"audio":for(o=0;o<td.length;o++)Pt(td[o],e);break;case"image":Pt("error",e),Pt("load",e);break;case"details":Pt("toggle",e);break;case"embed":case"source":case"link":
Pt("error",e),Pt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(m in a)if(a.hasOwnProperty(m)&&(o=a[m],o!=null))switch(m){case"children":case"dangerou\
slySetInnerHTML":throw Error(ce(137,t));default:Yt(e,t,m,o,a,null)}return;default:if(Mx(t)){for(k in a)a.hasOwnProperty(k)&&(o=a[k],o!==void 0&&vx(e,t,k,o,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(o=a[c],o!=null&&Yt(e,t,c,o,a,null))}
var dB={};function pB(e,t,a,o){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,n=null,i=null,c=null,p=null,m=null,k=null;for(S in a){var b=a[S];if(a.hasOwnProperty(S)&&b!=null)
switch(S){case"checked":break;case"value":break;case"defaultValue":p=b;default:o.hasOwnProperty(S)||Yt(e,t,S,null,o,b)}}for(var w in o){var S=o[w];if(b=a[w],o.hasOwnProperty(w)&&(S!=null||b!=null))switch(w){case"type":S!==b&&(Ht=!0),n=S;break;case"\
name":S!==b&&(Ht=!0),r=S;break;case"checked":S!==b&&(Ht=!0),m=S;break;case"defaultChecked":S!==b&&(Ht=!0),k=S;break;case"value":S!==b&&(Ht=!0),i=S;break;case"defaultValue":S!==b&&(Ht=!0),c=S;break;case"children":case"dangerouslySetInnerHTML":
if(S!=null)throw Error(ce(137,t));break;default:S!==b&&Yt(e,t,w,S,o,b)}}Rv(e,i,c,p,m,k,n,r);return;case"select":S=i=c=w=null;for(n in a)if(p=a[n],a.hasOwnProperty(n)&&p!=null)switch(n){case"value":break;case"multiple":S=p;default:o.hasOwnProperty(
n)||Yt(e,t,n,null,o,p)}for(r in o)if(n=o[r],p=a[r],o.hasOwnProperty(r)&&(n!=null||p!=null))switch(r){case"value":n!==p&&(Ht=!0),w=n;break;case"defaultValue":n!==p&&(Ht=!0),c=n;break;case"multiple":n!==p&&(Ht=!0),i=n;default:n!==p&&Yt(e,t,r,
n,o,p)}t=c,a=i,o=S,w!=null?Zu(e,!!a,w,!1):!!o!=!!a&&(t!=null?Zu(e,!!a,t,!0):Zu(e,!!a,a?[]:"",!1));return;case"textarea":S=w=null;for(c in a)if(r=a[c],a.hasOwnProperty(c)&&r!=null&&!o.hasOwnProperty(c))switch(c){case"value":break;case"childr\
en":break;default:Yt(e,t,c,null,o,r)}for(i in o)if(r=o[i],n=a[i],o.hasOwnProperty(i)&&(r!=null||n!=null))switch(i){case"value":r!==n&&(Ht=!0),w=r;break;case"defaultValue":r!==n&&(Ht=!0),S=r;break;case"children":break;case"dangerouslySetInne\
rHTML":if(r!=null)throw Error(ce(91));break;default:r!==n&&Yt(e,t,i,r,o,n)}yI(e,w,S);return;case"option":for(var O in a)w=a[O],a.hasOwnProperty(O)&&w!=null&&!o.hasOwnProperty(O)&&(O==="selected"?e.selected=!1:Yt(e,t,O,null,o,w));for(p in o)
w=o[p],S=a[p],o.hasOwnProperty(p)&&w!==S&&(w!=null||S!=null)&&(p==="selected"?(w!==S&&(Ht=!0),e.selected=w&&typeof w!="function"&&typeof w!="symbol"):Yt(e,t,p,w,o,S));return;case"img":case"link":case"area":case"base":case"br":case"col":case"\
embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var H in a)w=a[H],a.hasOwnProperty(H)&&w!=null&&!o.hasOwnProperty(H)&&Yt(e,t,H,null,o,w);for(m in o)if(w=o[m],S=a[m],o.hasOwnProperty(
m)&&w!==S&&(w!=null||S!=null))switch(m){case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(ce(137,t));break;default:Yt(e,t,m,w,o,S)}return;default:if(Mx(t)){for(var B in a)w=a[B],a.hasOwnProperty(B)&&w!==void 0&&!o.hasOwnProperty(
B)&&vx(e,t,B,void 0,o,w);for(k in o)w=o[k],S=a[k],!o.hasOwnProperty(k)||w===S||w===void 0&&S===void 0||vx(e,t,k,w,o,S);return}}for(var L in a)w=a[L],a.hasOwnProperty(L)&&w!=null&&!o.hasOwnProperty(L)&&Yt(e,t,L,null,o,w);for(b in o)w=o[b],S=
a[b],!o.hasOwnProperty(b)||w===S||w==null&&S==null||Yt(e,t,b,w,o,S)}function AL(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mB(){if(typeof performance.getEntriesByType==
"function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var r=a[o],n=r.transferSize,i=r.initiatorType,c=r.duration;if(n&&c&&AL(i)){for(i=0,c=r.responseEnd,o+=1;o<a.length;o++){var p=a[o],m=p.startTime;if(m>
c)break;var k=p.transferSize,b=p.initiatorType;k&&AL(b)&&(p=p.responseEnd,i+=k*(p<c?1:(c-m)/(p-m)))}if(--o,t+=8*(n+i)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==
"number")?e:5}var xx=null,bx=null;function od(e){return e.nodeType===9?e:e.ownerDocument}function RL(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function IT(e,t){
if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function TT(e,t,a,o){return a=od(a).createElement(e),a[bo]=o,a[dr]=t,So(a,e,t),lo(a),a}function yx(e,t){return e==="textarea"||
e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mv=null;function hB(){
var e=window.event;return e&&e.type==="popstate"?e===mv?!1:(mv=e,!0):(mv=null,!1)}var bb=typeof setTimeout=="function"?setTimeout:void 0,gB=typeof clearTimeout=="function"?clearTimeout:void 0,_L=typeof Promise=="function"?Promise:void 0,EL=typeof requestAnimationFrame==
"function"?requestAnimationFrame:bb,vB=typeof queueMicrotask=="function"?queueMicrotask:typeof _L<"u"?function(e){return _L.resolve(null).then(e).catch(xB)}:bb;function xB(e){setTimeout(function(){throw e})}function Hl(e){return e==="head"}
function DL(e,t){var a=t,o=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(r),xc(t);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="ht\
ml")gv(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,gv(a);for(var n=a.firstChild;n;){var i=n.nextSibling,c=n.nodeName;n[dd]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&n.rel.toLowerCase()==="stylesheet"||a.removeChild(
n),n=i}}else a==="body"&&gv(e.ownerDocument.body);a=r}while(a);xc(t)}function ML(e,t){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.
getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$\
~"&&a!=="$!"||e++;a=o}while(a)}function AT(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),
t.length===1)var o=1;else for(var r=o=0;r<t.length;r++){var n=t[r];0<n.width&&0<n.height&&o++}o===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function RT(e,t){
e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=
t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-blo\
ck"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty(
"marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function _T(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||
t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function wx(e){var t=e.getBoundingClientRect(),a=getComputedStyle(
e);return _T(t,a,e)}function bB(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var a=getComputedStyle(e);return _T(t,a,e)}function yB(e){return e.documentElement.clientHeight}function wB(e){this.addEventListener(
"load",e),this.addEventListener("error",e)}function kB(e,t,a,o,r,n,i,c,p){var m=t.nodeType===9?t:t.ownerDocument;try{var k=m.startViewTransition({update:function(){var w=m.defaultView,S=w.navigation&&w.navigation.transition,O=m.fonts.status;
o();var H=[];if(O==="loaded"&&(yB(m),m.fonts.status==="loading"&&H.push(m.fonts.ready)),O=H.length,e!==null)for(var B=e.suspenseyImages,L=0,T=0;T<B.length;T++){var E=B[T];if(!E.complete){var q=E.getBoundingClientRect();if(0<q.bottom&&0<q.right&&
q.top<w.innerHeight&&q.left<w.innerWidth){if(L+=HT(E),L>f1){H.length=O;break}E=new Promise(wB.bind(E)),H.push(E)}}}if(0<H.length)return w=Promise.race([Promise.all(H),new Promise(function(G){return setTimeout(G,500)})]).then(r,r),(S?Promise.
allSettled([S.finished,w]):w).then(n,n);if(r(),S)return S.finished.then(n,n);n()},types:a});m.__reactViewTransition=k;var b=[];return k.ready.then(function(){for(var w=m.documentElement.getAnimations({subtree:!0}),S=0;S<w.length;S++){var O=w[S],
H=O.effect,B=H.pseudoElement;if(B!=null&&B.startsWith("::view-transition")){b.push(O),O=H.getKeyframes();for(var L=B=void 0,T=!0,E=0;E<O.length;E++){var q=O[E],G=q.width;if(B===void 0)B=G;else if(B!==G){T=!1;break}if(G=q.height,L===void 0)L=
G;else if(L!==G){T=!1;break}delete q.width,delete q.height,q.transform==="none"&&delete q.transform}T&&B!==void 0&&L!==void 0&&(H.setKeyframes(O),T=getComputedStyle(H.target,H.pseudoElement),T.width!==B||T.height!==L)&&(T=O[0],T.width=B,T.height=
L,T=O[O.length-1],T.width=B,T.height=L,H.setKeyframes(O))}}i()},function(w){m.__reactViewTransition===k&&(m.__reactViewTransition=null);try{typeof w=="object"&&w!==null&&w.name==="InvalidStateError"&&(w.message==="View transition was skippe\
d because document visibility state is hidden."||w.message==="Skipping view transition because document visibility state has become hidden."||w.message==="Skipping view transition because viewport size changed."||w.message==="Transition was\
 aborted because of invalid state")&&(w=null),w!==null&&p(w)}finally{o(),r(),i()}}),k.finished.finally(function(){for(var w=0;w<b.length;w++)b[w].cancel();m.__reactViewTransition===k&&(m.__reactViewTransition=null),c()}),k}catch{return o(),
r(),i(),null}}function Ci(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Ci.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:sa({},t),t.pseudoElement=this._selector,this._scope.
animate(e,t)};Ci.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),o=[],r=0;r<a.length;r++){var n=a[r].effect;n!==null&&n.target===e&&n.pseudoElement===t&&o.push(a[r])}return o};Ci.prototype.
getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function ET(e){return{name:e,group:new Ci("group",e),imagePair:new Ci("image-pair",e),old:new Ci("old",e),new:new Ci("new",e)}}function Mr(e){this._fragmentFiber=
e,this._observers=this._eventListeners=null}Mr.prototype.addEventListener=function(e,t,a){var o=null,r=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var n=this.
_eventListeners;if(DT(n,e,t,a)===-1){var i=this,c=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(c=function(p){i.removeEventListener(e,t,a),typeof t=="function"?t.call(this,p):t.handleEvent(p)}),o!==null&&(r=i.removeEventListener.bind(i,e,t,
a),o.addEventListener("abort",r,{once:!0}),r=o.removeEventListener.bind(o,"abort",r)),o=mc(a),n.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:c,cleanup:r}),fr(this._fragmentFiber.child,!1,SB,e,c,o)}this._eventListeners=n}};
function SB(e,t,a,o){return Wa(e).addEventListener(t,a,o),!1}Mr.prototype.removeEventListener=function(e,t,a){var o=this._eventListeners;if(o!==null&&(t=DT(o,e,t,a),t!==-1)){var r=o[t];a=r.attachedListener;var n=r.cleanup;r=mc(r.optionsOrUseCapture),
fr(this._fragmentFiber.child,!1,CB,e,a,r),o.splice(t,1),n!==null&&n()}};function CB(e,t,a,o){return Wa(e).removeEventListener(t,a,o),!1}function mc(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.
capture,passive:e.passive}:e}function PL(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function DT(e,t,a,o){if(e.length===0)return-1;o=PL(o);for(var r=0;r<e.length;r++){var n=e[r];if(n.type===t&&n.listener===
a&&PL(n.optionsOrUseCapture)===o)return r}return-1}Mr.prototype.dispatchEvent=function(e){var t=zi(this._fragmentFiber);if(t===null)return!0;t=Wa(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=t.nodeType===9?t.createComment(
""):document.createTextNode("");if(a)for(var r=0;r<a.length;r++){var n=a[r];o.addEventListener(n.type,n.attachedListener,mc(n.optionsOrUseCapture))}if(t.appendChild(o),e=o.dispatchEvent(e),a)for(r=0;r<a.length;r++)n=a[r],o.removeEventListener(
n.type,n.attachedListener,mc(n.optionsOrUseCapture));return t.removeChild(o),e}return t.dispatchEvent(e)};Mr.prototype.focus=function(e){fr(this._fragmentFiber.child,!0,MT,e,void 0,void 0)};function MT(e,t){return e.tag===6?!1:(e=Wa(e),NB(e,
t))}Mr.prototype.focusLast=function(e){var t=[];fr(this._fragmentFiber.child,!0,yb,t,void 0,void 0);for(var a=t.length-1;0<=a&&!MT(t[a],e);a--);};function yb(e,t){return t.push(e),!1}Mr.prototype.blur=function(){var e=zi(this._fragmentFiber);
e!==null&&(e=Wa(e),e=od(e).activeElement,e!==null&&fr(this._fragmentFiber.child,!1,LB,e,void 0,void 0))};function LB(e,t){return e.tag===6?!1:(e=Wa(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Mr.prototype.observeUsing=function(e){this._observers===
null&&(this._observers=new Set),this._observers.add(e),fr(this._fragmentFiber.child,!1,IB,e,void 0,void 0)};function IB(e,t){return e.tag===6||(e=Wa(e),t.observe(e)),!1}Mr.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&
t.has(e)){t.delete(e),fr(this._fragmentFiber.child,!1,TB,e,void 0,void 0);for(var a=t=0;a<bn.length;a++){var o=bn[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):bn[t++]=o}bn.length=t}};function TB(e,t){return e.tag===6||
(e=Wa(e),t.unobserve(e)),!1}var bn=[],hv=!1;function AB(e,t,a){bn.push({fragmentInstance:e,observer:t,instance:a}),hv||(hv=!0,BB(function(){hv=!1;var o=bn;bn=[];for(var r=0;r<o.length;r++){var n=o[r];n.observer.unobserve(n.instance)}}))}Mr.
prototype.getClientRects=function(){var e=[];return fr(this._fragmentFiber.child,!1,RB,e,void 0,void 0),e};function RB(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else
e=Wa(e),t.push.apply(t,e.getClientRects());return!1}Mr.prototype.getRootNode=function(e){var t=zi(this._fragmentFiber);return t===null?this:Wa(t).getRootNode(e)};Mr.prototype.compareDocumentPosition=function(e){var t=zi(this._fragmentFiber);
if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];fr(this._fragmentFiber.child,!1,yb,a,void 0,void 0);var o=Wa(t);if(a.length===0){if(a=o,pC(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=
t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var r=o=a.compareDocumentPosition(e);return a===e?r=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&
(a=tI(t)[1],a===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=Wa(a).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}
t=Wa(a[0]),r=Wa(a[a.length-1]);var n=pC(this._fragmentFiber)?t.parentElement:o;if(n==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=n.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,n=n.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;
var i=t.compareDocumentPosition(e),c=r.compareDocumentPosition(e),p=i&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=o&&n&&i&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=o&&t===
e||n&&r===e||p||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&t===e||!n&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||_B(t,this._fragmentFiber,a[0],
a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function _B(e,t,a,o,r){var n=Si(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!n)e:{for(;n!==null;){if(n.tag===7&&(n===t||n.alternate===t)){a=!0;break e}n=n.return}a=!1}
return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(n===null)return n=r.ownerDocument,r===n||r===n.documentElement||r===n.body;e:{for(n=t,t=zi(t);n!==null;){if(!(n.tag!==5&&n.tag!==3&&n.tag!==27||n!==t&&n.alternate!==t)){n=!0;break e}n=n.return}
n=!1}return n}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!n)&&!(t=n===a)&&(t=xv(a,n,mC),t===null?t=!1:(fr(t,!0,s6,n,a),n=zu,zu=null,t=n!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!n)&&!(t=n===o)&&(t=xv(o,n,mC),t===null?t=!1:(fr(
t,!0,l6,n,o),n=zu,vv=zu=null,t=n!==null)),t):!1}function OL(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.
innerHeight)}Mr.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(ce(566));var t=[];fr(this._fragmentFiber.child,!1,yb,t,void 0,void 0);var a=e!==!1;if(t.length===0){var o=tI(this._fragmentFiber);if(o=a?o[1]||o[0]||zi(this.
_fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=Wa(o),OL(e,a);return}if(o=Wa(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?t.length-1:0;o!==(a?-1:
t.length);){var r=t[o];r.tag===6?(r=Wa(r),OL(r,a)):Wa(r).scrollIntoView(e),o+=a?-1:1}};function EB(e,t){return e=Wa(e),PT(e,t),!1}function PT(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function OT(e,t){var a=t.
_eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var r=a[o];e.addEventListener(r.type,r.attachedListener,mc(r.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(n){for(var i=0,c=0;c<bn.length;c++){var p=bn[c];
(p.fragmentInstance!==t||p.observer!==n||p.instance!==e)&&(bn[i++]=p)}bn.length=i,n.observe(e)}),PT(e,t))}function DB(e,t){var a=t._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var r=a[o];e.removeEventListener(r.type,r.attachedListener,
mc(r.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(n){typeof n.rootMargin=="string"?AB(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function kx(e){var t=e.firstChild;for(t&&
t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":kx(a),j1(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(
a)}}function MB(e,t,a,o){for(;e.nodeType===1;){var r=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[dd])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"\
link":if(n=e.getAttribute("rel"),n==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(n!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||
e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(n=e.getAttribute("src"),(n!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?
null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&n&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var n=r.name==null?null:
""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===n)return e}else return e;if(e=Qr(e.nextSibling),e===null)break}return null}function PB(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!==
"hidden")&&!a||(e=Qr(e.nextSibling),e===null))return null;return e}function NT(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Qr(e.nextSibling),e===null))return null;return e}function Sx(e){return e.
data==="$?"||e.data==="$~"}function wb(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function OB(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{
var o=function(){t(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Qr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t===
"$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Cx=null;function NL(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Qr(e.nextSibling);
t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function BL(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;
t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function NB(e,t){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).
call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function BB(e){EL(function(){EL(function(t){return e(t)})})}function BT(e,t,a){switch(t=od(a),e){case"html":if(e=t.documentElement,!e)throw Error(ce(452));return e;case"\
head":if(e=t.head,!e)throw Error(ce(453));return e;case"body":if(e=t.body,!e)throw Error(ce(454));return e;default:throw Error(ce(451))}}function zT(e,t,a){for(var o in a){var r=a[o];a.hasOwnProperty(o)&&r!=null&&Yt(e,t,o,null,dB,r)}a.dangerouslySetInnerHTML!=
null&&(e.textContent=""),e.onclick===jn&&(e.onclick=null),j1(e)}function gv(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);j1(e)}var Jr=new Map,zL=new Set;function rd(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();
if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Ns=$t.d;$t.d={f:zB,r:FB,D:qB,C:UB,L:HB,m:VB,X:GB,S:jB,M:$B};function zB(){var e=Ns.f(),t=rh();return e||t}function FB(e){var t=yc(e);t!==null&&t.tag===5&&
t.type==="form"?k2(t):Ns.r(e)}var Cc=typeof document>"u"?null:document;function FT(e,t,a){var o=Cc;if(o&&typeof t=="string"&&t){var r=Wr(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof a=="string"&&(r+='[crossorigin="'+a+'"]'),zL.has(r)||(zL.
add(r),e={rel:e,crossOrigin:a,href:t},o.querySelector(r)===null&&(t=o.createElement("link"),So(t,"link",e),lo(t),o.head.appendChild(t)))}}function qB(e){Ns.D(e),FT("dns-prefetch",e,null)}function UB(e,t){Ns.C(e,t),FT("preconnect",e,t)}function HB(e,t,a){
Ns.L(e,t,a);var o=Cc;if(o&&e&&t){var r='link[rel="preload"][as="'+Wr(t)+'"]';t==="image"&&a&&a.imageSrcSet?(r+='[imagesrcset="'+Wr(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(r+='[imagesizes="'+Wr(a.imageSizes)+'"]')):r+='[href="'+Wr(
e)+'"]';var n=r;switch(t){case"style":n=hc(e);break;case"script":n=Lc(e)}if(!(Jr.has(n)||(e=sa({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Jr.set(n,e),o.querySelector(r)!==null||t==="style"&&o.querySelector(xd(n))||t===
"script"&&o.querySelector(bd(n))))){var i=o.createElement("link");So(i,"link",e),t==="style"&&(i[x1]=!0,i.onload=i.onerror=function(){mI(i)}),lo(i),o.head.appendChild(i)}}}function VB(e,t){Ns.m(e,t);var a=Cc;if(a&&e){var o=t&&typeof t.as=="\
string"?t.as:"script",r='link[rel="modulepreload"][as="'+Wr(o)+'"][href="'+Wr(e)+'"]',n=r;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=Lc(e)}if(!Jr.has(n)&&(e=sa({rel:"mo\
dulepreload",href:e},t),Jr.set(n,e),a.querySelector(r)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(bd(n)))return}o=a.createElement("link"),So(o,
"link",e),lo(o),a.head.appendChild(o)}}}function jB(e,t,a){Ns.S(e,t,a);var o=Cc;if(o&&e){var r=Yu(o).hoistableStyles,n=hc(e);t=t||"default";var i=r.get(n);if(!i){var c={loading:0,preload:null};if(i=o.querySelector(xd(n)))c.loading=5;else{e=
sa({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Jr.get(n))&&kb(e,a);var p=i=o.createElement("link");lo(p),So(p,"link",e),p._p=new Promise(function(m,k){p.onload=m,p.onerror=k}),p.addEventListener("load",function(){c.loading|=1}),p.addEventListener(
"error",function(){c.loading|=2}),c.loading|=4,u1(i,t,o)}i={type:"stylesheet",instance:i,count:1,state:c},r.set(n,i)}}}function GB(e,t){Ns.X(e,t);var a=Cc;if(a&&e){var o=Yu(a).hoistableScripts,r=Lc(e),n=o.get(r);n||(n=a.querySelector(bd(r)),
n||(e=sa({src:e,async:!0},t),(t=Jr.get(r))&&Sb(e,t),n=a.createElement("script"),lo(n),So(n,"link",e),a.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},o.set(r,n))}}function $B(e,t){Ns.M(e,t);var a=Cc;if(a&&e){var o=Yu(a).
hoistableScripts,r=Lc(e),n=o.get(r);n||(n=a.querySelector(bd(r)),n||(e=sa({src:e,async:!0,type:"module"},t),(t=Jr.get(r))&&Sb(e,t),n=a.createElement("script"),lo(n),So(n,"link",e),a.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},
o.set(r,n))}}function FL(e,t,a,o){var r=(r=Il.current)?rd(r):null;if(!r)throw Error(ce(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=hc(a.href),t=Yu(r).hoistableStyles,
o=t.get(a),o||(o={type:"style",instance:null,count:0,state:null},t.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=hc(a.href);var n=Yu(
r).hoistableStyles,i=n.get(e);if(i||(r=r.ownerDocument||r,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(e,i),(n=r.querySelector(xd(e)))?n._p||(i.instance=n,i.state.loading=5):(n=Jr.get(e),n||(n={rel:"prelo\
ad",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Jr.set(e,n)),KB(r,e,n,i.state))),t&&o===null)throw Error(ce(528,""));return i}if(t&&o!==null)throw Error(
ce(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=Lc(a),t=Yu(r).hoistableScripts,o=t.get(a),o||(o={type:"script",instance:null,count:0,state:null},t.set(a,o)),o):
{type:"void",instance:null,count:0,state:null};default:throw Error(ce(444,e))}}function hc(e){return'href="'+Wr(e)+'"'}function xd(e){return'link[rel="stylesheet"]['+e+"]"}function qT(e){return sa({},e,{"data-precedence":e.precedence,precedence:null})}
function KB(e,t,a,o){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[x1]!==!0){o.loading=1;return}}else t=e.createElement("link"),t[x1]=!0,t.onload=t.onerror=mI.bind(null,t),So(t,"link",a),lo(t),e.head.appendChild(t);o.
preload=t,t.addEventListener("load",function(){return o.loading|=1}),t.addEventListener("error",function(){return o.loading|=2})}function Lc(e){return'[src="'+Wr(e)+'"]'}function bd(e){return"script[async]"+e}function qL(e,t,a){if(t.count++,
t.instance===null)switch(t.type){case"style":var o=e.querySelector('style[data-href~="'+Wr(a.href)+'"]');if(o)return t.instance=o,lo(o),o;var r=sa({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=
(e.ownerDocument||e).createElement("style"),lo(o),So(o,"style",r),u1(o,a.precedence,e),t.instance=o;case"stylesheet":r=hc(a.href);var n=e.querySelector(xd(r));if(n)return t.state.loading|=4,t.instance=n,lo(n),n;o=qT(a),(r=Jr.get(r))&&kb(o,r),
n=(e.ownerDocument||e).createElement("link"),lo(n);var i=n;return i._p=new Promise(function(c,p){i.onload=c,i.onerror=p}),So(n,"link",o),t.state.loading|=4,u1(n,a.precedence,e),t.instance=n;case"script":return n=Lc(a.src),(r=e.querySelector(
bd(n)))?(t.instance=r,lo(r),r):(o=a,(r=Jr.get(n))&&(o=sa({},a),Sb(o,r)),e=e.ownerDocument||e,r=e.createElement("script"),lo(r),So(r,"link",o),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(ce(443,t.type))}else
t.type==="stylesheet"&&(t.state.loading&4)===0&&(o=t.instance,t.state.loading|=4,u1(o,a.precedence,e));return t.instance}function u1(e,t,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=o.length?
o[o.length-1]:null,n=r,i=0;i<o.length;i++){var c=o[i];if(c.dataset.precedence===t)n=c;else if(n!==r)break}n?n.parentNode.insertBefore(e,n.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function kb(e,t){e.crossOrigin==
null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Sb(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.
referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var c1=null;function UL(e,t,a){if(c1===null){var o=new Map,r=c1=new Map;r.set(a,o)}else r=c1,o=r.get(a),o||(o=new Map,r.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(
e),r=0;r<a.length;r++){var n=a[r];if(!(n[dd]||n[bo]||e==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var i=n.getAttribute(t)||"";i=e+i;var c=o.get(i);c?c.push(n):o.set(i,[n])}}return o}function Lx(e,t,a){
e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function XB(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.
href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"scrip\
t":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function HL(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function UT(e){
return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function HT(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function VL(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.
imgBytes+=HT(t),e.suspenseyImages.push(t)),e=ZB.bind(e),t.decode().then(e,e))}function WB(e,t,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var r=hc(
o.href),n=t.querySelector(xd(r));if(n){t=n._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=nd.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=n,lo(n);return}n=t.ownerDocument||t,o=qT(o),(r=Jr.get(r))&&kb(o,r),n=n.
createElement("link"),lo(n);var i=n;i._p=new Promise(function(c,p){i.onload=c,i.onerror=p}),So(n,"link",o),a.instance=n}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,
a=nd.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var f1=0;function YB(e,t){return e.stylesheets&&e.count===0&&d1(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&d1(
e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4+t);0<e.imgBytes&&f1===0&&(f1=62500*mB());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&d1(e,e.stylesheets),e.unsuspend)){var n=e.
unsuspend;e.unsuspend=null,n()}},(e.imgBytes>f1?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(r)}}:null}function VT(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)d1(e,e.
stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nd(){this.count--,VT(this)}function ZB(){this.imgCount--,VT(this)}var U1=null;function d1(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,U1=new Map,
t.forEach(QB,e),U1=null,nd.call(e))}function QB(e,t){if(!(t.state.loading&4)){var a=U1.get(e);if(a)var o=a.get(null);else{a=new Map,U1.set(e,a);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<r.length;n++){
var i=r[n];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(a.set(i.dataset.precedence,i),o=i)}o&&a.set(null,o)}r=t.instance,i=r.getAttribute("data-precedence"),n=a.get(i)||o,n===o&&a.set(null,r),a.set(i,r),this.count++,o=nd.bind(
this),r.addEventListener("load",o),r.addEventListener("error",o),n?n.parentNode.insertBefore(r,n.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var gc={$$typeof:Vn,Provider:null,Consumer:null,_currentValue:Li,
_currentValue2:Li,_threadCount:0};function JB(e,t,a,o,r,n,i,c,p){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=
null,this.callbackPriority=0,this.expirationTimes=j0(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=
j0(0),this.hiddenUpdates=j0(null),this.identifierPrefix=o,this.onUncaughtError=r,this.onCaughtError=n,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=p,this.transitionTypes=null,this.incompleteTransitions=
new Map}function jT(e,t,a,o,r,n,i,c,p,m,k,b){return e=new JB(e,t,a,i,p,m,k,b,c),t=1,n===!0&&(t|=24),n=ur(3,null,null,t),e.current=n,n.stateNode=e,t=Vx(),t.refCount++,e.pooledCache=t,t.refCount++,n.memoizedState={element:o,isDehydrated:a,cache:t},
$x(n),e}function GT(e){return e?(e=$u,e):$u}function $T(e,t,a,o,r,n){r=GT(r),o.context===null?o.context=r:o.pendingContext=r,o=Al(t),o.payload={element:a},n=n===void 0?null:n,n!==null&&(o.callback=n),a=Rl(e,o,t),a!==null&&(cr(a,e,t),Bf(a,e,
t))}function jL(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Cb(e,t){jL(e,t),(e=e.alternate)&&jL(e,t)}function KT(e){if(e.tag===13||e.tag===31){var t=Ui(e,67108864);t!==null&&
cr(t,e,67108864),Cb(e,67108864)}}function GL(e){if(e.tag===13||e.tag===31){var t=Er();t=Ex(t);var a=Ui(e,t);a!==null&&cr(a,e,t),Cb(e,t)}}var vc=!0;function e8(e,t,a,o){var r=pt.T;pt.T=null;var n=$t.p;try{$t.p=2,Lb(e,t,a,o)}finally{$t.p=n,pt.
T=r}}function t8(e,t,a,o){var r=pt.T;pt.T=null;var n=$t.p;try{$t.p=8,Lb(e,t,a,o)}finally{$t.p=n,pt.T=r}}function Lb(e,t,a,o){if(vc){var r=Ix(o);if(r===null)pv(e,t,o,H1,a),$L(e,o);else if(o8(r,e,t,a,o))o.stopPropagation();else if($L(e,o),t&4&&
-1<a8.indexOf(e)){for(;r!==null;){var n=yc(r);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var i=yi(n.pendingLanes);if(i!==0){var c=n;for(c.pendingLanes|=2,c.entangledLanes|=2;i;){var p=1<<31-_r(i);
c.entanglements[1]|=p,i&=~p}Zn(n),(Gt&6)===0&&(N1=Ar()+500,vd(0,!1))}}break;case 31:case 13:c=Ui(n,2),c!==null&&cr(c,n,2),rh(),Cb(n,2)}if(n=Ix(o),n===null&&pv(e,t,o,H1,a),n===r)break;r=n}r!==null&&o.stopPropagation()}else pv(e,t,o,null,a)}}
function Ix(e){return e=Px(e),Ib(e)}var H1=null;function Ib(e){if(H1=null,e=Si(e),e!==null){var t=id(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=QL(t),e!==null)return e;e=null}else if(a===31){if(e=JL(t),e!==null)return e;e=null}else if(a===
3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return H1=e,null}function XT(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"context\
menu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"\
pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchan\
ge":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"\
select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"t\
ouchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(g6()){case nI:return 2;case sI:return 8;case v1:case v6:return 32;case lI:return 268435456;default:return 32}default:
return 32}}var Tx=!1,Ml=null,Pl=null,Ol=null,sd=new Map,ld=new Map,bl=[],a8="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keyd\
own keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function $L(e,t){switch(e){case"focusin":case"focusout":Ml=null;break;case"dragenter":case"dragleave":Pl=null;break;case"mouseover":case"mouseout":
Ol=null;break;case"pointerover":case"pointerout":sd.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ld.delete(t.pointerId)}}function If(e,t,a,o,r,n){return e===null||e.nativeEvent!==n?(e={blockedOn:t,domEventName:a,
eventSystemFlags:o,nativeEvent:n,targetContainers:[r]},t!==null&&(t=yc(t),t!==null&&KT(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function o8(e,t,a,o,r){switch(t){case"focusin":return Ml=If(
Ml,e,t,a,o,r),!0;case"dragenter":return Pl=If(Pl,e,t,a,o,r),!0;case"mouseover":return Ol=If(Ol,e,t,a,o,r),!0;case"pointerover":var n=r.pointerId;return sd.set(n,If(sd.get(n)||null,e,t,a,o,r)),!0;case"gotpointercapture":return n=r.pointerId,
ld.set(n,If(ld.get(n)||null,e,t,a,o,r)),!0}return!1}function WT(e){var t=Si(e.target);if(t!==null){var a=id(t);if(a!==null){if(t=a.tag,t===13){if(t=QL(a),t!==null){e.blockedOn=t,xC(e.priority,function(){GL(a)});return}}else if(t===31){if(t=
JL(a),t!==null){e.blockedOn=t,xC(e.priority,function(){GL(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function p1(e){if(e.blockedOn!==
null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Ix(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);_v=o,a.target.dispatchEvent(o),_v=null}else return t=yc(a),t!==null&&KT(t),e.blockedOn=a,!1;t.shift()}
return!0}function KL(e,t,a){p1(e)&&a.delete(t)}function r8(){Tx=!1,Ml!==null&&p1(Ml)&&(Ml=null),Pl!==null&&p1(Pl)&&(Pl=null),Ol!==null&&p1(Ol)&&(Ol=null),sd.forEach(KL),ld.forEach(KL)}function Km(e,t){e.blockedOn===t&&(e.blockedOn=null,Tx||
(Tx=!0,Ya.unstable_scheduleCallback(Ya.unstable_NormalPriority,r8)))}var Xm=null;function XL(e){Xm!==e&&(Xm=e,Ya.unstable_scheduleCallback(Ya.unstable_NormalPriority,function(){Xm===e&&(Xm=null);for(var t=0;t<e.length;t+=3){var a=e[t],o=e[t+
1],r=e[t+2];if(typeof o!="function"){if(Ib(o||a)===null)continue;break}var n=yc(a);n!==null&&(e.splice(t,3),t-=3,$v(n,{pending:!0,data:r,method:a.method,action:o},o,r))}}))}function xc(e){function t(p){return Km(p,e)}Ml!==null&&Km(Ml,e),Pl!==
null&&Km(Pl,e),Ol!==null&&Km(Ol,e),sd.forEach(t),ld.forEach(t);for(var a=0;a<bl.length;a++){var o=bl[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<bl.length&&(a=bl[0],a.blockedOn===null);)WT(a),a.blockedOn===null&&bl.shift();if(a=(e.ownerDocument||
e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var r=a[o],n=a[o+1],i=r[dr]||null;if(typeof n=="function")i||XL(a);else if(i){var c=null;if(n&&n.hasAttribute("formAction")){if(r=n,i=n[dr]||null)c=i.formAction;else if(Ib(r)!==null)continue}else
c=i.action;typeof c=="function"?a[o+1]=c:(a.splice(o,3),o-=3),XL(a)}}}function YT(){function e(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(i){return r=i})},focusReset:"manual",
scroll:"manual"})}function t(){r!==null&&(r(),r=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"\
replace"})}}if(typeof navigation=="object"){var o=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){o=!0,navigation.
removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function Tb(e){this._internalRoot=e}lh.prototype.render=Tb.prototype.render=function(e){
var t=this._internalRoot;if(t===null)throw Error(ce(409));var a=t.current,o=Er();$T(a,o,e,t,null,null)};lh.prototype.unmount=Tb.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;
$T(e.current,2,null,e,null,null),rh(),t[bc]=null}};function lh(e){this._internalRoot=e}lh.prototype.unstable_scheduleHydration=function(e){if(e){var t=pI();e={blockedOn:null,target:e,priority:t};for(var a=0;a<bl.length&&t!==0&&t<bl[a].priority;a++)
;bl.splice(a,0,e),a===0&&WT(e)}};var WL=YL.version;if(WL!=="19.3.1")throw Error(ce(527,WL,"19.3.1"));$t.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(ce(188)):(e=Object.keys(e).join(","),
Error(ce(268,e)));return e=n6(t),e=e!==null?eI(e):null,e=e===null?null:e.stateNode,e};var n8={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:pt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<
"u"&&(Tf=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Tf.isDisabled&&Tf.supportsFiber))try{ud=Tf.inject(n8),Rr=Tf}catch{}var Tf;ih.createRoot=function(e,t){if(!ZL(e))throw Error(ce(299));var a=!1,o="",r=_2,n=E2,i=D2;return t!=null&&(t.unstable_strictMode===
!0&&(a=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(n=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=jT(e,1,!1,null,null,a,
o,null,r,n,i,YT),e[bc]=t.current,xb(e),new Tb(t)};ih.hydrateRoot=function(e,t,a){if(!ZL(e))throw Error(ce(299));var o=!1,r="",n=_2,i=E2,c=D2,p=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(r=a.identifierPrefix),
a.onUncaughtError!==void 0&&(n=a.onUncaughtError),a.onCaughtError!==void 0&&(i=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(p=a.formState)),t=jT(e,1,!0,t,a??null,o,r,p,n,i,c,YT),t.context=GT(
null),a=t.current,o=Er(),o=Ex(o),r=Al(o),r.callback=null,Rl(a,r,o),a=o,t.current.lanes=a,fd(t,a),Zn(t),e[bc]=t.current,xb(e),new lh(t)};ih.version="19.3.1"});var eA=Mo((iK,JT)=>{"use strict";function QT(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(QT)}catch(e){console.error(e)}}QT(),JT.exports=
ZT()});var bA=Mo(($b,Kb)=>{(function(e,t){typeof $b=="object"&&typeof Kb<"u"?Kb.exports=t():typeof define=="function"&&define.amd?define(t):(e=typeof globalThis<"u"?globalThis:e||self,e.resolveURI=t())})($b,(function(){"use strict";let e=/^[\w+.-]+:\/\//,
t=/^([\w+.-]+:)\/\/([^@/#?]*@)?(\[[^\]]+\]|[^:/#?]*)(:\d+)?(\/[^#?]*)?(\?[^#]*)?(#.*)?/,a=/^file:(?:\/\/((?![a-z]:)[^/#?]*)?)?(\/?[^#?]*)(\?[^#]*)?(#.*)?/i;function o(B){return e.test(B)}function r(B){return B.startsWith("//")}function n(B){
return B.startsWith("/")}function i(B){return B.startsWith("file:")}function c(B){return/^[.?#]/.test(B)}function p(B){let L=t.exec(B);return k(L[1],L[2]||"",L[3],L[4]||"",L[5]||"/",L[6]||"",L[7]||"")}function m(B){let L=a.exec(B),T=L[2];return k(
"file:","",L[1]||"","",n(T)?T:"/"+T,L[3]||"",L[4]||"")}function k(B,L,T,E,q,G,Y){return{scheme:B,user:L,host:T,port:E,path:q,query:G,hash:Y,type:7}}function b(B){if(r(B)){let T=p("http:"+B);return T.scheme="",T.type=6,T}if(n(B)){let T=p("ht\
tp://foo.com"+B);return T.scheme="",T.host="",T.type=5,T}if(i(B))return m(B);if(o(B))return p(B);let L=p("http://foo.com/"+B);return L.scheme="",L.host="",L.type=B?B.startsWith("?")?3:B.startsWith("#")?2:4:1,L}function w(B){if(B.endsWith("/\
.."))return B;let L=B.lastIndexOf("/");return B.slice(0,L+1)}function S(B,L){O(L,L.type),B.path==="/"?B.path=L.path:B.path=w(L.path)+B.path}function O(B,L){let T=L<=4,E=B.path.split("/"),q=1,G=0,Y=!1;for(let X=1;X<E.length;X++){let ne=E[X];
if(!ne){Y=!0;continue}if(Y=!1,ne!=="."){if(ne===".."){G?(Y=!0,G--,q--):T&&(E[q++]=ne);continue}E[q++]=ne,G++}}let Q="";for(let X=1;X<q;X++)Q+="/"+E[X];(!Q||Y&&!Q.endsWith("/.."))&&(Q+="/"),B.path=Q}function H(B,L){if(!B&&!L)return"";let T=b(
B),E=T.type;if(L&&E!==7){let G=b(L),Y=G.type;switch(E){case 1:T.hash=G.hash;case 2:T.query=G.query;case 3:case 4:S(T,G);case 5:T.user=G.user,T.host=G.host,T.port=G.port;case 6:T.scheme=G.scheme}Y>E&&(E=Y)}O(T,E);let q=T.query+T.hash;switch(E){case 2:case 3:
return q;case 4:{let G=T.path.slice(1);return G?c(L||B)&&!c(G)?"./"+G+q:G+q:q||"."}case 5:return T.path+q;default:return T.scheme+"//"+T.user+T.host+T.port+T.path+q}}return H}))});var bh=Mo(es=>{"use strict";var Y8=es&&es.__extends||(function(){var e=function(t,a){return e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,r){o.__proto__=r}||function(o,r){for(var n in r)r.hasOwnProperty(n)&&(o[n]=r[n])},
e(t,a)};return function(t,a){e(t,a);function o(){this.constructor=t}t.prototype=a===null?Object.create(a):(o.prototype=a.prototype,new o)}})();Object.defineProperty(es,"__esModule",{value:!0});es.DetailContext=es.NoopContext=es.VError=void 0;
var IA=(function(e){Y8(t,e);function t(a,o){var r=e.call(this,o)||this;return r.path=a,Object.setPrototypeOf(r,t.prototype),r}return t})(Error);es.VError=IA;var Z8=(function(){function e(){}return e.prototype.fail=function(t,a,o){return!1},
e.prototype.unionResolver=function(){return this},e.prototype.createContext=function(){return this},e.prototype.resolveUnion=function(t){},e})();es.NoopContext=Z8;var TA=(function(){function e(){this._propNames=[""],this._messages=[null],this.
_score=0}return e.prototype.fail=function(t,a,o){return this._propNames.push(t),this._messages.push(a),this._score+=o,!1},e.prototype.unionResolver=function(){return new Q8},e.prototype.resolveUnion=function(t){for(var a,o,r=t,n=null,i=0,c=r.
contexts;i<c.length;i++){var p=c[i];(!n||p._score>=n._score)&&(n=p)}n&&n._score>0&&((a=this._propNames).push.apply(a,n._propNames),(o=this._messages).push.apply(o,n._messages))},e.prototype.getError=function(t){for(var a=[],o=this._propNames.
length-1;o>=0;o--){var r=this._propNames[o];t+=typeof r=="number"?"["+r+"]":r?"."+r:"";var n=this._messages[o];n&&a.push(t+" "+n)}return new IA(t,a.join("; "))},e.prototype.getErrorDetail=function(t){for(var a=[],o=this._propNames.length-1;o>=
0;o--){var r=this._propNames[o];t+=typeof r=="number"?"["+r+"]":r?"."+r:"";var n=this._messages[o];n&&a.push({path:t,message:n})}for(var i=null,o=a.length-1;o>=0;o--)i&&(a[o].nested=[i]),i=a[o];return i},e})();es.DetailContext=TA;var Q8=(function(){
function e(){this.contexts=[]}return e.prototype.createContext=function(){var t=new TA;return this.contexts.push(t),t},e})()});var ry=Mo(Ge=>{"use strict";var Or=Ge&&Ge.__extends||(function(){var e=function(t,a){return e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,r){o.__proto__=r}||function(o,r){for(var n in r)r.hasOwnProperty(n)&&(o[n]=r[n])},
e(t,a)};return function(t,a){e(t,a);function o(){this.constructor=t}t.prototype=a===null?Object.create(a):(o.prototype=a.prototype,new o)}})();Object.defineProperty(Ge,"__esModule",{value:!0});Ge.basicTypes=Ge.BasicType=Ge.TParamList=Ge.TParam=
Ge.param=Ge.TFunc=Ge.func=Ge.TProp=Ge.TOptional=Ge.opt=Ge.TIface=Ge.iface=Ge.TEnumLiteral=Ge.enumlit=Ge.TEnumType=Ge.enumtype=Ge.TIntersection=Ge.intersection=Ge.TUnion=Ge.union=Ge.TTuple=Ge.tuple=Ge.TArray=Ge.array=Ge.TLiteral=Ge.lit=Ge.TName=
Ge.name=Ge.TType=void 0;var _A=bh(),mr=(function(){function e(){}return e})();Ge.TType=mr;function Vl(e){return typeof e=="string"?EA(e):e}function Jb(e,t){var a=e[t];if(!a)throw new Error("Unknown type "+t);return a}function EA(e){return new ey(
e)}Ge.name=EA;var ey=(function(e){Or(t,e);function t(a){var o=e.call(this)||this;return o.name=a,o._failMsg="is not a "+a,o}return t.prototype.getChecker=function(a,o,r){var n=this,i=Jb(a,this.name),c=i.getChecker(a,o,r);return i instanceof
Bo||i instanceof t?c:function(p,m){return c(p,m)?!0:m.fail(null,n._failMsg,0)}},t})(mr);Ge.TName=ey;function J8(e){return new ty(e)}Ge.lit=J8;var ty=(function(e){Or(t,e);function t(a){var o=e.call(this)||this;return o.value=a,o.name=JSON.stringify(
a),o._failMsg="is not "+o.name,o}return t.prototype.getChecker=function(a,o){var r=this;return function(n,i){return n===r.value?!0:i.fail(null,r._failMsg,-1)}},t})(mr);Ge.TLiteral=ty;function e9(e){return new DA(Vl(e))}Ge.array=e9;var DA=(function(e){
Or(t,e);function t(a){var o=e.call(this)||this;return o.ttype=a,o}return t.prototype.getChecker=function(a,o){var r=this.ttype.getChecker(a,o);return function(n,i){if(!Array.isArray(n))return i.fail(null,"is not an array",0);for(var c=0;c<n.
length;c++){var p=r(n[c],i);if(!p)return i.fail(c,null,1)}return!0}},t})(mr);Ge.TArray=DA;function t9(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return new MA(e.map(function(a){return Vl(a)}))}Ge.tuple=t9;var MA=(function(e){
Or(t,e);function t(a){var o=e.call(this)||this;return o.ttypes=a,o}return t.prototype.getChecker=function(a,o){var r=this.ttypes.map(function(i){return i.getChecker(a,o)}),n=function(i,c){if(!Array.isArray(i))return c.fail(null,"is not an a\
rray",0);for(var p=0;p<r.length;p++){var m=r[p](i[p],c);if(!m)return c.fail(p,null,1)}return!0};return o?function(i,c){return n(i,c)?i.length<=r.length?!0:c.fail(r.length,"is extraneous",2):!1}:n},t})(mr);Ge.TTuple=MA;function a9(){for(var e=[],
t=0;t<arguments.length;t++)e[t]=arguments[t];return new PA(e.map(function(a){return Vl(a)}))}Ge.union=a9;var PA=(function(e){Or(t,e);function t(a){var o=e.call(this)||this;o.ttypes=a;var r=a.map(function(i){return i instanceof ey||i instanceof
ty?i.name:null}).filter(function(i){return i}),n=a.length-r.length;return r.length?(n>0&&r.push(n+" more"),o._failMsg="is none of "+r.join(", ")):o._failMsg="is none of "+n+" types",o}return t.prototype.getChecker=function(a,o){var r=this,n=this.
ttypes.map(function(i){return i.getChecker(a,o)});return function(i,c){for(var p=c.unionResolver(),m=0;m<n.length;m++){var k=n[m](i,p.createContext());if(k)return!0}return c.resolveUnion(p),c.fail(null,r._failMsg,0)}},t})(mr);Ge.TUnion=PA;function o9(){
for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return new OA(e.map(function(a){return Vl(a)}))}Ge.intersection=o9;var OA=(function(e){Or(t,e);function t(a){var o=e.call(this)||this;return o.ttypes=a,o}return t.prototype.getChecker=
function(a,o){var r=new Set,n=this.ttypes.map(function(i){return i.getChecker(a,o,r)});return function(i,c){var p=n.every(function(m){return m(i,c)});return p?!0:c.fail(null,null,0)}},t})(mr);Ge.TIntersection=OA;function r9(e){return new ay(
e)}Ge.enumtype=r9;var ay=(function(e){Or(t,e);function t(a){var o=e.call(this)||this;return o.members=a,o.validValues=new Set,o._failMsg="is not a valid enum value",o.validValues=new Set(Object.keys(a).map(function(r){return a[r]})),o}return t.
prototype.getChecker=function(a,o){var r=this;return function(n,i){return r.validValues.has(n)?!0:i.fail(null,r._failMsg,0)}},t})(mr);Ge.TEnumType=ay;function n9(e,t){return new NA(e,t)}Ge.enumlit=n9;var NA=(function(e){Or(t,e);function t(a,o){
var r=e.call(this)||this;return r.enumName=a,r.prop=o,r._failMsg="is not "+a+"."+o,r}return t.prototype.getChecker=function(a,o){var r=this,n=Jb(a,this.enumName);if(!(n instanceof ay))throw new Error("Type "+this.enumName+" used in enumlit \
is not an enum type");var i=n.members[this.prop];if(!n.members.hasOwnProperty(this.prop))throw new Error("Unknown value "+this.enumName+"."+this.prop+" used in enumlit");return function(c,p){return c===i?!0:p.fail(null,r._failMsg,-1)}},t})(
mr);Ge.TEnumLiteral=NA;function s9(e){return Object.keys(e).map(function(t){return l9(t,e[t])})}function l9(e,t){return t instanceof oy?new Qb(e,t.ttype,!0):new Qb(e,Vl(t),!1)}function i9(e,t){return new BA(e,s9(t))}Ge.iface=i9;var BA=(function(e){
Or(t,e);function t(a,o){var r=e.call(this)||this;return r.bases=a,r.props=o,r.propSet=new Set(o.map(function(n){return n.name})),r}return t.prototype.getChecker=function(a,o,r){var n=this,i=this.bases.map(function(w){return Jb(a,w).getChecker(
a,o)}),c=this.props.map(function(w){return w.ttype.getChecker(a,o)}),p=new _A.NoopContext,m=this.props.map(function(w,S){return!w.isOpt&&!c[S](void 0,p)}),k=function(w,S){if(typeof w!="object"||w===null)return S.fail(null,"is not an object",
0);for(var O=0;O<i.length;O++)if(!i[O](w,S))return!1;for(var O=0;O<c.length;O++){var H=n.props[O].name,B=w[H];if(B===void 0){if(m[O])return S.fail(H,"is missing",1)}else{var L=c[O](B,S);if(!L)return S.fail(H,null,1)}}return!0};if(!o)return k;
var b=this.propSet;return r&&(this.propSet.forEach(function(w){return r.add(w)}),b=r),function(w,S){if(!k(w,S))return!1;for(var O in w)if(!b.has(O))return S.fail(O,"is extraneous",2);return!0}},t})(mr);Ge.TIface=BA;function u9(e){return new oy(
Vl(e))}Ge.opt=u9;var oy=(function(e){Or(t,e);function t(a){var o=e.call(this)||this;return o.ttype=a,o}return t.prototype.getChecker=function(a,o){var r=this.ttype.getChecker(a,o);return function(n,i){return n===void 0||r(n,i)}},t})(mr);Ge.
TOptional=oy;var Qb=(function(){function e(t,a,o){this.name=t,this.ttype=a,this.isOpt=o}return e})();Ge.TProp=Qb;function c9(e){for(var t=[],a=1;a<arguments.length;a++)t[a-1]=arguments[a];return new zA(new qA(t),Vl(e))}Ge.func=c9;var zA=(function(e){
Or(t,e);function t(a,o){var r=e.call(this)||this;return r.paramList=a,r.result=o,r}return t.prototype.getChecker=function(a,o){return function(r,n){return typeof r=="function"?!0:n.fail(null,"is not a function",0)}},t})(mr);Ge.TFunc=zA;function f9(e,t,a){
return new FA(e,Vl(t),!!a)}Ge.param=f9;var FA=(function(){function e(t,a,o){this.name=t,this.ttype=a,this.isOpt=o}return e})();Ge.TParam=FA;var qA=(function(e){Or(t,e);function t(a){var o=e.call(this)||this;return o.params=a,o}return t.prototype.
getChecker=function(a,o){var r=this,n=this.params.map(function(m){return m.ttype.getChecker(a,o)}),i=new _A.NoopContext,c=this.params.map(function(m,k){return!m.isOpt&&!n[k](void 0,i)}),p=function(m,k){if(!Array.isArray(m))return k.fail(null,
"is not an array",0);for(var b=0;b<n.length;b++){var w=r.params[b];if(m[b]===void 0){if(c[b])return k.fail(w.name,"is missing",1)}else{var S=n[b](m[b],k);if(!S)return k.fail(w.name,null,1)}}return!0};return o?function(m,k){return p(m,k)?m.length<=
n.length?!0:k.fail(n.length,"is extraneous",2):!1}:p},t})(mr);Ge.TParamList=qA;var Bo=(function(e){Or(t,e);function t(a,o){var r=e.call(this)||this;return r.validator=a,r.message=o,r}return t.prototype.getChecker=function(a,o){var r=this;return function(n,i){
return r.validator(n)?!0:i.fail(null,r.message,0)}},t})(mr);Ge.BasicType=Bo;Ge.basicTypes={any:new Bo(function(e){return!0},"is invalid"),number:new Bo(function(e){return typeof e=="number"},"is not a number"),object:new Bo(function(e){return typeof e==
"object"&&e},"is not an object"),boolean:new Bo(function(e){return typeof e=="boolean"},"is not a boolean"),string:new Bo(function(e){return typeof e=="string"},"is not a string"),symbol:new Bo(function(e){return typeof e=="symbol"},"is not\
 a symbol"),void:new Bo(function(e){return e==null},"is not void"),undefined:new Bo(function(e){return e===void 0},"is not undefined"),null:new Bo(function(e){return e===null},"is not null"),never:new Bo(function(e){return!1},"is unexpected"),
Date:new Bo(AA("[object Date]"),"is not a Date"),RegExp:new Bo(AA("[object RegExp]"),"is not a RegExp")};var d9=Object.prototype.toString;function AA(e){return function(t){return typeof t=="object"&&t&&d9.call(t)===e}}typeof Buffer<"u"&&(Ge.
basicTypes.Buffer=new Bo(function(e){return Buffer.isBuffer(e)},"is not a Buffer"));var p9=function(e){Ge.basicTypes[e.name]=new Bo(function(t){return t instanceof e},"is not a "+e.name)};for(yh=0,Zb=[Int8Array,Uint8Array,Uint8ClampedArray,
Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,ArrayBuffer];yh<Zb.length;yh++)RA=Zb[yh],p9(RA);var RA,yh,Zb});var ny=Mo(Nt=>{"use strict";var m9=Nt&&Nt.__spreadArrays||function(){for(var e=0,t=0,a=arguments.length;t<a;t++)e+=arguments[t].length;for(var o=Array(e),r=0,t=0;t<a;t++)for(var n=arguments[t],i=0,c=n.length;i<c;i++,r++)o[r]=n[i];return o};
Object.defineProperty(Nt,"__esModule",{value:!0});Nt.Checker=Nt.createCheckers=void 0;var Ad=ry(),Ac=bh(),ta=ry();Object.defineProperty(Nt,"TArray",{enumerable:!0,get:function(){return ta.TArray}});Object.defineProperty(Nt,"TEnumType",{enumerable:!0,
get:function(){return ta.TEnumType}});Object.defineProperty(Nt,"TEnumLiteral",{enumerable:!0,get:function(){return ta.TEnumLiteral}});Object.defineProperty(Nt,"TFunc",{enumerable:!0,get:function(){return ta.TFunc}});Object.defineProperty(Nt,
"TIface",{enumerable:!0,get:function(){return ta.TIface}});Object.defineProperty(Nt,"TLiteral",{enumerable:!0,get:function(){return ta.TLiteral}});Object.defineProperty(Nt,"TName",{enumerable:!0,get:function(){return ta.TName}});Object.defineProperty(
Nt,"TOptional",{enumerable:!0,get:function(){return ta.TOptional}});Object.defineProperty(Nt,"TParam",{enumerable:!0,get:function(){return ta.TParam}});Object.defineProperty(Nt,"TParamList",{enumerable:!0,get:function(){return ta.TParamList}});
Object.defineProperty(Nt,"TProp",{enumerable:!0,get:function(){return ta.TProp}});Object.defineProperty(Nt,"TTuple",{enumerable:!0,get:function(){return ta.TTuple}});Object.defineProperty(Nt,"TType",{enumerable:!0,get:function(){return ta.TType}});
Object.defineProperty(Nt,"TUnion",{enumerable:!0,get:function(){return ta.TUnion}});Object.defineProperty(Nt,"TIntersection",{enumerable:!0,get:function(){return ta.TIntersection}});Object.defineProperty(Nt,"array",{enumerable:!0,get:function(){
return ta.array}});Object.defineProperty(Nt,"enumlit",{enumerable:!0,get:function(){return ta.enumlit}});Object.defineProperty(Nt,"enumtype",{enumerable:!0,get:function(){return ta.enumtype}});Object.defineProperty(Nt,"func",{enumerable:!0,
get:function(){return ta.func}});Object.defineProperty(Nt,"iface",{enumerable:!0,get:function(){return ta.iface}});Object.defineProperty(Nt,"lit",{enumerable:!0,get:function(){return ta.lit}});Object.defineProperty(Nt,"name",{enumerable:!0,
get:function(){return ta.name}});Object.defineProperty(Nt,"opt",{enumerable:!0,get:function(){return ta.opt}});Object.defineProperty(Nt,"param",{enumerable:!0,get:function(){return ta.param}});Object.defineProperty(Nt,"tuple",{enumerable:!0,
get:function(){return ta.tuple}});Object.defineProperty(Nt,"union",{enumerable:!0,get:function(){return ta.union}});Object.defineProperty(Nt,"intersection",{enumerable:!0,get:function(){return ta.intersection}});Object.defineProperty(Nt,"Ba\
sicType",{enumerable:!0,get:function(){return ta.BasicType}});var h9=bh();Object.defineProperty(Nt,"VError",{enumerable:!0,get:function(){return h9.VError}});function g9(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];for(var a=Object.
assign.apply(Object,m9([{},Ad.basicTypes],e)),o={},r=0,n=e;r<n.length;r++)for(var i=n[r],c=0,p=Object.keys(i);c<p.length;c++){var m=p[c];o[m]=new UA(a,i[m])}return o}Nt.createCheckers=g9;var UA=(function(){function e(t,a,o){if(o===void 0&&(o=
"value"),this.suite=t,this.ttype=a,this._path=o,this.props=new Map,a instanceof Ad.TIface)for(var r=0,n=a.props;r<n.length;r++){var i=n[r];this.props.set(i.name,i.ttype)}this.checkerPlain=this.ttype.getChecker(t,!1),this.checkerStrict=this.
ttype.getChecker(t,!0)}return e.prototype.setReportedPath=function(t){this._path=t},e.prototype.check=function(t){return this._doCheck(this.checkerPlain,t)},e.prototype.test=function(t){return this.checkerPlain(t,new Ac.NoopContext)},e.prototype.
validate=function(t){return this._doValidate(this.checkerPlain,t)},e.prototype.strictCheck=function(t){return this._doCheck(this.checkerStrict,t)},e.prototype.strictTest=function(t){return this.checkerStrict(t,new Ac.NoopContext)},e.prototype.
strictValidate=function(t){return this._doValidate(this.checkerStrict,t)},e.prototype.getProp=function(t){var a=this.props.get(t);if(!a)throw new Error("Type has no property "+t);return new e(this.suite,a,this._path+"."+t)},e.prototype.methodArgs=
function(t){var a=this._getMethod(t);return new e(this.suite,a.paramList)},e.prototype.methodResult=function(t){var a=this._getMethod(t);return new e(this.suite,a.result)},e.prototype.getArgs=function(){if(!(this.ttype instanceof Ad.TFunc))
throw new Error("getArgs() applied to non-function");return new e(this.suite,this.ttype.paramList)},e.prototype.getResult=function(){if(!(this.ttype instanceof Ad.TFunc))throw new Error("getResult() applied to non-function");return new e(this.
suite,this.ttype.result)},e.prototype.getType=function(){return this.ttype},e.prototype._doCheck=function(t,a){var o=new Ac.NoopContext;if(!t(a,o)){var r=new Ac.DetailContext;throw t(a,r),r.getError(this._path)}},e.prototype._doValidate=function(t,a){
var o=new Ac.NoopContext;if(t(a,o))return null;var r=new Ac.DetailContext;return t(a,r),r.getErrorDetail(this._path)},e.prototype._getMethod=function(t){var a=this.props.get(t);if(!a)throw new Error("Type has no property "+t);if(!(a instanceof
Ad.TFunc))throw new Error("Property "+t+" is not a method");return a},e})();Nt.Checker=UA});var L_=Mo(op=>{"use strict";op.__esModule=!0;op.LinesAndColumns=void 0;var Gh=`
`,S_="\r",C_=(function(){function e(t){this.string=t;for(var a=[0],o=0;o<t.length;)switch(t[o]){case Gh:o+=Gh.length,a.push(o);break;case S_:o+=S_.length,t[o]===Gh&&(o+=Gh.length),a.push(o);break;default:o++;break}this.offsets=a}return e.prototype.
locationForIndex=function(t){if(t<0||t>this.string.length)return null;for(var a=0,o=this.offsets;o[a+1]<=t;)a++;var r=t-o[a];return{line:a,column:r}},e.prototype.indexForLocation=function(t){var a=t.line,o=t.column;return a<0||a>=this.offsets.
length||o<0||o>this.lengthOfLine(a)?null:this.offsets[a]+o},e.prototype.lengthOfLine=function(t){var a=this.offsets[t],o=t===this.offsets.length-1?this.string.length:this.offsets[t+1];return o-a},e})();op.LinesAndColumns=C_;op.default=C_});var sE=Mo(Yh=>{"use strict";var oq=Symbol.for("react.transitional.element"),rq=Symbol.for("react.fragment");function nE(e,t,a){var o=null;if(a!==void 0&&(o=""+a),t.key!==void 0&&(o=""+t.key),"key"in t){a={};for(var r in t)r!=="key"&&(a[r]=t[r])}else
a=t;return t=a.ref,{$$typeof:oq,type:e,key:o,ref:t!==void 0?t:null,props:a}}Yh.Fragment=rq;Yh.jsx=nE;Yh.jsxs=nE});var Xe=Mo((CQ,lE)=>{"use strict";lE.exports=sE()});var iP=Mo(()=>{"use strict";(()=>{var yr,Hk,Kg,Xg,MS;var e="4.3.5";function t(l){return{kind:"combinator",value:l}}function a(l){return{kind:"complex",nodes:l}}function o(l){return{kind:"compound",nodes:l}}function r(l,f){return{kind:"funct\
ion",value:l,nodes:f}}function n(l){return{kind:"list",nodes:l}}function i(l){return{kind:"selector",value:l}}function c(l){return{kind:"value",value:l}}function p(l){return l.kind==="selector"&&l.value.charCodeAt(0)===$e}var m=new Set([":b\
efore",":after",":first-line",":first-letter"]);function k(l){return l.kind!=="selector"&&l.kind!=="function"?!1:l.value.startsWith("::")||m.has(l.value.toLowerCase())}function b(l){if(l.kind!=="selector")return!1;switch(l.value.charCodeAt(
0)){case $e:case De:case E:case Y:case B:case Q:return!1;default:return!0}}function w(l,f=!1){let d="";for(let u of l)switch(u.kind){case"selector":case"value":{d+=u.value;break}case"combinator":{f||u.value===" "?d+=u.value:d+=` ${u.value} `;
break}case"function":{d+=`${u.value}(${w(u.nodes,f)})`;break}case"complex":case"compound":{d+=w(u.nodes,f);break}case"list":{d+=u.nodes.map(g=>w([g],f)).join(f?",":", ");break}}return d}var S=92,O=93,H=41,B=58,L=44,T=34,E=46,q=62,G=10,Y=35,
Q=91,X=40,ne=43,de=39,Se=32,Ae=9,Ne=126,De=38,$e=42;function xe(l){l=l.replaceAll(`\r
`,`
`);let f=[],d=f,u=!1,g=[],C=null,y="",A;function D(P=d){return P.length===1?P[0]:u?a(P):o(P)}function I(P){let M=d[d.length-1];M?.kind==="compound"?M.nodes.push(P):M&&M.kind!=="list"&&M.kind!=="combinator"?d[d.length-1]=o([M,P]):d.push(P)}for(let P=0;P<
l.length;P++){let M=l.charCodeAt(P);switch(M){case L:{for(y.length>0&&(I(i(y)),y="");P+1<l.length&&(A=l.charCodeAt(P+1),!(A!==G&&A!==Se&&A!==Ae));P++);if(C)C.nodes.push(D()),d=[],u=!1;else{let _=d.splice(0),U=D(_),N=n([U]);d.push(N),C=N,d=[],
u=!1}break}case q:case G:case Se:case ne:case Ae:case Ne:{y.length>0&&(I(i(y)),y="");let _=P,U=P+1;for(;U<l.length&&(A=l.charCodeAt(U),!(A!==q&&A!==G&&A!==Se&&A!==ne&&A!==Ae&&A!==Ne));U++);P=U-1;let N=l.slice(_,U).trim();if(N===""&&(d.length===
0||U>=l.length||l.charCodeAt(U)===L))break;d.push(t(N===""?" ":N)),u=!0;break}case X:{let _=r(y,[]);if(y="",_.value!==":not"&&_.value!==":where"&&_.value!==":has"&&_.value!==":is"&&_.value!==":-moz-any"&&_.value!==":-webkit-any"){let U=P+1,
N=0;for(let J=P+1;J<l.length;J++){if(A=l.charCodeAt(J),A===X){N++;continue}if(A===H){if(N===0){P=J;break}N--}}let Z=P,j=l.slice(U,Z);if(_.value===":nth-child"||_.value===":nth-last-child"){let J=j.indexOf("of ");if(J!==-1){_.nodes.push(c(j.
slice(0,J+3)),...xe(j.slice(J+3))),y="",P=Z,I(_);break}}_.nodes.push(c(j)),y="",P=Z,I(_);break}I(_),g.push({target:d,currentList:C,containsCombinator:u}),d=_.nodes,u=!1,C=null;break}case H:{y.length>0&&(I(i(y)),y=""),C?C.nodes.push(D()):u&&
d.splice(0,d.length,a(d.splice(0)));let _=g.pop();d=_?.target??f,C=_?.currentList??null,u=_?.containsCombinator??!1;break}case E:case B:case Y:{if(M===B&&y===":"){y+=l[P];break}y.length>0&&I(i(y)),y=l[P];break}case Q:{y.length>0&&(I(i(y)),y=
"");let _=P,U=0;for(let N=P+1;N<l.length;N++){if(A=l.charCodeAt(N),A===Q){U++;continue}if(A===O){if(U===0){P=N;break}U--}}I(i(l.slice(_,P+1)));break}case de:case T:{let _=P;for(let U=P+1;U<l.length;U++)if(A=l.charCodeAt(U),A===S)U+=1;else if(A===
M){P=U;break}y+=l.slice(_,P+1);break}case De:case $e:{y.length>0&&(I(i(y)),y=""),I(i(l[P]));break}case S:{y+=l[P]+l[P+1],P+=1;break}default:y+=l[P]}}return y.length>0&&I(i(y)),C?C.nodes.push(D()):u&&d.splice(0,d.length,a(d.splice(0))),f}function ze(l){
let f=[0];for(let g=0;g<l.length;g++)l.charCodeAt(g)===10&&f.push(g+1);function d(g){let C=0,y=f.length;for(;y>0;){let D=(y|0)>>1,I=C+D;f[I]<=g?(C=I+1,y=y-D-1):y=D}C-=1;let A=g-f[C];return{line:C+1,column:A}}function u({line:g,column:C}){g-=
1,g=Math.min(Math.max(g,0),f.length-1);let y=f[g],A=f[g+1]??y;return Math.min(Math.max(y+C,0),A)}return{find:d,findOffset:u}}var _e=92,Pe=47,le=42,tt=34,bt=39,Ft=58,Ye=59,Ee=10,me=13,lt=32,It=9,Fe=123,qe=125,Tt=40,kt=41,Ze=91,it=93,ft=45,or=64,
Eo=33,Ur=60,Uo=62,Ho=class lP extends Error{constructor(d,u){if(u){let g=u[0],C=ze(g.code).find(u[1]);d=`${g.file}:${C.line}:${C.column+1}: ${d}`}super(d);kr(this,"loc");this.name="CssSyntaxError",this.loc=u,Error.captureStackTrace&&Error.captureStackTrace(
this,lP)}};function fs(l,f){let d=f?.from?{file:f.from,code:l}:null;l[0]==="\uFEFF"&&(l=" "+l.slice(1));let u=[],g=[],C=[],y=null,A=null,D="",I="",P=0,M;for(let _=0;_<l.length;_++){let U=l.charCodeAt(_);if(!(U===me&&(M=l.charCodeAt(_+1),M===
Ee)))if(U===_e)D===""&&(P=_),D+=l.slice(_,_+2),_+=1;else if(U===Pe&&l.charCodeAt(_+1)===le){let N=_;for(let j=_+2;j<l.length;j++)if(M=l.charCodeAt(j),M===le&&l.charCodeAt(j+1)===Pe){_=j+1;break}let Z=l.slice(N,_+1);if(Z.charCodeAt(2)===Eo){
let j=bu(Z.slice(2,-2));g.push(j),d&&(j.src=[d,N,_+1],j.dst=[d,N,_+1])}}else if(U===bt||U===tt){let N=ll(l,_,U,d);D+=l.slice(_,N+1),_=N}else{if((U===lt||U===Ee||U===It)&&(M=l.charCodeAt(_+1))&&(M===lt||M===Ee||M===It||M===me&&(M=l.charCodeAt(
_+2))&&M==Ee))continue;if(U===Ee){if(D.length===0)continue;M=D.charCodeAt(D.length-1),M!==lt&&M!==Ee&&M!==It&&(D+=" ")}else if(y===null&&D.length===0&&(U===ft&&l.charCodeAt(_+1)===ft&&l.charCodeAt(_+2)===Uo||U===Ur&&l.charCodeAt(_+1)===Eo&&
l.charCodeAt(_+2)===ft&&l.charCodeAt(_+3)===ft))_+=U===ft?2:3;else if(U===ft&&l.charCodeAt(_+1)===ft&&D.length===0){let N="",Z=_,j=-1,J=0;for(let W=_+2;W<l.length;W++){if(M=l.charCodeAt(W),M===_e)W+=1;else if(M===bt||M===tt)W=ll(l,W,M,d);else if(M===
Pe&&l.charCodeAt(W+1)===le){for(let pe=W+2;pe<l.length;pe++)if(M=l.charCodeAt(pe),M===le&&l.charCodeAt(pe+1)===Pe){W=pe+1;break}continue}else if(j===-1&&M===Ft)j=D.length+W-Z;else if(M===Ye&&N.length===0){D+=l.slice(Z,W),_=W;break}else if(M===
Tt)N+=")";else if(M===Ze)N+="]";else if(M===Fe)N+="}";else if(M===qe&&N.length===0){_=W-1,D+=l.slice(Z,W);break}else(M===kt||M===it||M===qe)&&N.length>0&&l[W]===N[N.length-1]&&(N=N.slice(0,-1));M!==lt&&M!==It&&M!==Ee&&M!==me&&(J=W+1-Z)}D.length===
0&&(D=l.slice(Z),_=l.length);let ee=cn(D,j,J);if(!ee)throw new Ho("Invalid custom property, expected a value",d?[d,Z,_]:null);d&&(ee.src=[d,Z,_],ee.dst=[d,Z,_]),y?y.nodes.push(ee):u.push(ee),D=""}else if(U===Ye&&D.charCodeAt(0)===or)A=va(D),
d&&(A.src=[d,P,_],A.dst=[d,P,_]),y?y.nodes.push(A):u.push(A),D="",A=null;else if(U===Ye&&I[I.length-1]!==")"){let N=cn(D);if(!N){if(D.length===0)continue;throw new Ho(`Invalid declaration: \`${D.trim()}\``,d?[d,P,_]:null)}d&&(N.src=[d,P,_],
N.dst=[d,P,_]),y?y.nodes.push(N):u.push(N),D=""}else if(U===Fe&&I[I.length-1]!==")")I+="}",A=Sa(D.trim()),d&&(A.src=[d,P,_],A.dst=[d,P,_]),y&&y.nodes.push(A),C.push(y),y=A,D="",A=null;else if(U===qe&&I[I.length-1]!==")"){if(I==="")throw new Ho(
"Missing opening {",d?[d,_,_]:null);if(I=I.slice(0,-1),D.length>0)if(D.charCodeAt(0)===or)A=va(D),d&&(A.src=[d,P,_],A.dst=[d,P,_]),y?y.nodes.push(A):u.push(A),D="",A=null;else{let Z=D.indexOf(":");if(y){let j=cn(D,Z);if(!j)throw new Ho(`Inv\
alid declaration: \`${D.trim()}\``,d?[d,P,_]:null);d&&(j.src=[d,P,_],j.dst=[d,P,_]),y.nodes.push(j)}}let N=C.pop()??null;N===null&&y&&u.push(y),y=N,D="",A=null}else if(U===Tt)I+=")",D+="(";else if(U===kt){if(I[I.length-1]!==")")throw new Ho(
"Missing opening (",d?[d,_,_]:null);I=I.slice(0,-1),D+=")"}else{if(D.length===0&&(U===lt||U===Ee||U===It))continue;D===""&&(P=_),D+=String.fromCharCode(U)}}}if(D.charCodeAt(0)===or){let _=va(D);d&&(_.src=[d,P,l.length],_.dst=[d,P,l.length]),
u.push(_)}else if(D.length>0&&I.length===0){let _=cn(D);_&&(d&&(_.src=[d,P,l.length],_.dst=[d,P,l.length]),y?y.nodes.push(_):u.push(_))}if(I.length>0&&y){if(y.kind==="rule")throw new Ho(`Missing closing } at ${y.selector}`,y.src?[y.src[0],y.
src[1],y.src[1]]:null);if(y.kind==="at-rule")throw new Ho(`Missing closing } at ${y.name} ${y.params}`,y.src?[y.src[0],y.src[1],y.src[1]]:null)}return g.length>0?g.concat(u):u}function va(l,f=[]){let d=l,u="";for(let g=5;g<l.length;g++){let C=l.
charCodeAt(g);if(C===lt||C===It||C===Tt){d=l.slice(0,g),u=l.slice(g);break}}return Mt(d.trim(),u.trim(),f)}function cn(l,f=l.indexOf(":"),d=l.length){if(f===-1)return null;let u=l.slice(0,f).trim(),g=rr(l.slice(f+1,d)),C=g.length-10;return g.
endsWith("!important")&&!sl(g,C)?x(u,rr(g.slice(0,C)),!0):x(u,rr(l.slice(f+1)),!1)}function rr(l){l=l.trimStart();let f=l.trimEnd();return f.length<l.length&&sl(l,f.length)?l.slice(0,f.length+1):f}function sl(l,f){let d=0;for(;l.charCodeAt(
f-1-d)===_e;)d+=1;return d%2===1}function ll(l,f,d,u=null){let g;for(let C=f+1;C<l.length;C++)if(g=l.charCodeAt(C),g===_e)C+=1;else{if(g===d)return C;if(g===Ye&&(l.charCodeAt(C+1)===Ee||l.charCodeAt(C+1)===me&&l.charCodeAt(C+2)===Ee))throw new Ho(
`Unterminated string: ${l.slice(f,C+1)+String.fromCharCode(d)}`,u?[u,f,C+1]:null);if(g===Ee||g===me&&l.charCodeAt(C+1)===Ee)throw new Ho(`Unterminated string: ${l.slice(f,C)+String.fromCharCode(d)}`,u?[u,f,C+1]:null)}return f}function xr(l){
if(arguments.length===0)throw new TypeError("`CSS.escape` requires an argument.");let f=String(l),d=f.length,u=-1,g,C="",y=f.charCodeAt(0);if(d===1&&y===45)return"\\"+f;for(;++u<d;){if(g=f.charCodeAt(u),g===0){C+="\uFFFD";continue}if(g>=1&&
g<=31||g===127||u===0&&g>=48&&g<=57||u===1&&g>=48&&g<=57&&y===45){C+="\\"+g.toString(16)+" ";continue}if(g>=128||g===45||g===95||g>=48&&g<=57||g>=65&&g<=90||g>=97&&g<=122){C+=f.charAt(u);continue}C+="\\"+f.charAt(u)}return C}function fn(l){
return l.replace(/\\(?:([\dA-Fa-f]{1,6})[\t\n\f\r ]?|([\S\s]))/g,(f,d,u)=>{if(!d)return u;let g=Number.parseInt(d,16);return g===0||g>1114111||g>=55296&&g<=57343?"\uFFFD":String.fromCodePoint(g)})}var ds=new Map([["--font",["--font-weight",
"--font-size"]],["--inset",["--inset-shadow","--inset-ring"]],["--text",["--text-color","--text-decoration-color","--text-decoration-thickness","--text-indent","--text-shadow","--text-underline-offset"]],["--grid-column",["--grid-column-sta\
rt","--grid-column-end"]],["--grid-row",["--grid-row-start","--grid-row-end"]]]);function On(l,f){return(ds.get(f)??[]).some(d=>l===d||l.startsWith(`${d}-`))}var Hr=(MS=class{constructor(l=new Map,f=new Set([])){km(this,yr);kr(this,"values");
kr(this,"keyframes");kr(this,"prefix",null);this.values=l,this.keyframes=f}get size(){return this.values.size}add(l,f,d=0,u){if(l.endsWith("-*")){if(f!=="initial")throw new Error(`Invalid theme value \`${f}\` for namespace \`${l}\``);l==="-\
-*"?this.values.clear():this.clearNamespace(l.slice(0,-2),0)}if(d&4){let g=this.values.get(l);if(g&&!(g.options&4))return}f==="initial"?this.values.delete(l):this.values.set(l,{value:f,options:d,src:u})}keysInNamespaces(l){let f=[];for(let d of l){
let u=`${d}-`;for(let g of this.values.keys())g.startsWith(u)&&g.indexOf("--",2)===-1&&(On(g,d)||f.push(g.slice(u.length)))}return f}get(l){for(let f of l){let d=this.values.get(f);if(d)return d.value}return null}hasDefault(l){return(this.getOptions(
l)&4)===4}getOptions(l){return l=fn(ys(this,yr,Hk).call(this,l)),this.values.get(l)?.options??0}entries(){return this.prefix?Array.from(this.values,l=>(l[0]=this.prefixKey(l[0]),l)):this.values.entries()}prefixKey(l){return this.prefix?`--${this.
prefix}-${l.slice(2)}`:l}clearNamespace(l,f){let d=ds.get(l)??[];e:for(let u of this.values.keys())if(u.startsWith(l)){if(f!==0&&(this.getOptions(u)&f)!==f)continue;for(let g of d)if(u.startsWith(g))continue e;this.values.delete(u)}}markUsedVariable(l){
let f=fn(ys(this,yr,Hk).call(this,l)),d=this.values.get(f);if(!d)return!1;let u=d.options&16;return d.options|=16,!u}resolve(l,f,d=0){let u=ys(this,yr,Kg).call(this,l,f);if(!u)return null;let g=this.values.get(u);return(d|g.options)&1?g.value:
ys(this,yr,Xg).call(this,u)}resolveValue(l,f){let d=ys(this,yr,Kg).call(this,l,f);return d?this.values.get(d).value:null}resolveWith(l,f,d=[]){let u=ys(this,yr,Kg).call(this,l,f);if(!u)return null;let g={};for(let y of d){let A=`${u}${y}`,D=this.
values.get(A);D&&(D.options&1?g[y]=D.value:g[y]=ys(this,yr,Xg).call(this,A))}let C=this.values.get(u);return C.options&1?[C.value,g]:[ys(this,yr,Xg).call(this,u),g]}namespace(l){let f=new Map,d=`${l}-`;for(let[u,g]of this.values)u===l?f.set(
null,g.value):u.startsWith(`${d}-`)?f.set(u.slice(l.length),g.value):u.startsWith(d)&&f.set(u.slice(d.length),g.value);return f}addKeyframes(l){this.keyframes.add(l)}getKeyframes(){return Array.from(this.keyframes)}},yr=new WeakSet,Hk=function(l){
return this.prefix?`--${l.slice(3+this.prefix.length)}`:l},Kg=function(l,f){for(let d of f){let u=l!==null?`${d}-${l}`:d;if(!this.values.has(u))if(l!==null&&l.includes(".")){if(u=`${d}-${l.replaceAll(".","_")}`,!this.values.has(u))continue}else
continue;if(!On(u,d))return u}return null},Xg=function(l){let f=this.values.get(l);if(!f)return null;let d=null;return f.options&2&&(d=f.value),`var(${xr(this.prefixKey(l))}${d?`, ${d}`:""})`},MS),Kt=class extends Map{constructor(f){super();
kr(this,"factory");this.factory=f}get(f){let d=super.get(f);return d===void 0&&(d=this.factory(f,this),this.set(f,d)),d}},Vo=new Uint8Array(256);function at(l,f){let d=0,u=[],g=0,C=l.length,y=f.charCodeAt(0);for(let A=0;A<C;A++){let D=l.charCodeAt(
A);if(d===0&&D===y){u.push(l.slice(g,A)),g=A+1;continue}switch(D){case 92:A+=1;break;case 39:case 34:for(;++A<C;){let I=l.charCodeAt(A);if(I===92){A+=1;continue}if(I===D)break}break;case 40:Vo[d]=41,d++;break;case 91:Vo[d]=93,d++;break;case 123:
Vo[d]=125,d++;break;case 93:case 125:case 41:d>0&&D===Vo[d-1]&&d--;break}}return u.push(l.slice(g)),u}function br(l){return{kind:"word",value:l}}function il(l,f){return{kind:"function",value:l,nodes:f}}function ul(l){return{kind:"separator",
value:l}}function St(l){let f="";for(let d of l)switch(d.kind){case"word":case"separator":{f+=d.value;break}case"function":f+=d.value+"("+St(d.nodes)+")"}return f}var cl=92,ps=41,jo=58,ms=44,pi=34,hs=61,gs=62,st=60,da=10,Ra=40,Fa=39,dn=47,xa=32,
$a=9;function yt(l){l=l.replaceAll(`\r
`,`
`);let f=[],d=[],u=null,g="",C;for(let y=0;y<l.length;y++){let A=l.charCodeAt(y);switch(A){case cl:{g+=l[y]+l[y+1],y++;break}case dn:{if(g.length>0){let I=br(g);u?u.nodes.push(I):f.push(I),g=""}let D=br(l[y]);u?u.nodes.push(D):f.push(D);break}case jo:case ms:case hs:case gs:case st:case da:case xa:case $a:{
if(g.length>0){let M=br(g);u?u.nodes.push(M):f.push(M),g=""}let D=y,I=y+1;for(;I<l.length&&(C=l.charCodeAt(I),!(C!==jo&&C!==ms&&C!==hs&&C!==gs&&C!==st&&C!==da&&C!==xa&&C!==$a));I++);y=I-1;let P=ul(l.slice(D,I));u?u.nodes.push(P):f.push(P);break}case Fa:case pi:{
let D=y;for(let I=y+1;I<l.length;I++)if(C=l.charCodeAt(I),C===cl)I+=1;else if(C===A){y=I;break}g+=l.slice(D,y+1);break}case Ra:{let D=il(g,[]);g="",u?u.nodes.push(D):f.push(D),d.push(D),u=D;break}case ps:{let D=d.pop();if(g.length>0){let I=br(
g);D?.nodes.push(I),g=""}d.length>0?u=d[d.length-1]:u=null;break}default:g+=String.fromCharCode(A)}}return g.length>0&&f.push(br(g)),f}var pn=(l=>(l[l.Continue=0]="Continue",l[l.Skip=1]="Skip",l[l.Stop=2]="Stop",l[l.Replace=3]="Replace",l[l.
ReplaceSkip=4]="ReplaceSkip",l[l.ReplaceStop=5]="ReplaceStop",l))(pn||{}),we={Continue:{kind:0},Skip:{kind:1},Stop:{kind:2},Replace:l=>({kind:3,nodes:Array.isArray(l)?l:[l]}),ReplaceSkip:l=>({kind:4,nodes:Array.isArray(l)?l:[l]}),ReplaceStop:l=>({
kind:5,nodes:Array.isArray(l)?l:[l]})};function Ue(l,f){typeof f=="function"?vu(l,f):vu(l,f.enter,f.exit)}function vu(l,f=()=>we.Continue,d=()=>we.Continue){let u={value:[l,0,null],prev:null},g={parent:null,depth:0,index:0,siblings:l,path(){
let C=[],y=u;for(;y;){let A=y.value[2];A&&C.push(A),y=y.prev}return C.reverse(),C}};for(;u!==null;){let C=u.value,y=C[0],A=C[1],D=C[2];if(A>=y.length){u=u.prev,g.depth-=1;continue}if(g.parent=D,g.siblings=y,A>=0){g.index=A;let _=y[A],U=f(_,
g)??we.Continue;switch(U.kind){case 0:{_.nodes&&_.nodes.length>0&&(g.depth+=1,u={value:[_.nodes,0,_],prev:u}),C[1]=~A;continue}case 2:return;case 1:{C[1]=~A;continue}case 3:{y.splice(A,1,...U.nodes);continue}case 5:{y.splice(A,1,...U.nodes);
return}case 4:{y.splice(A,1,...U.nodes),C[1]+=U.nodes.length;continue}default:throw new Error(`Invalid \`WalkAction.${pn[U.kind]??`Unknown(${U.kind})`}\` in enter.`)}}let I=~A;g.index=I;let P=y[I],M=d(P,g)??we.Continue;switch(M.kind){case 0:
C[1]=I+1;continue;case 2:return;case 3:{y.splice(I,1,...M.nodes),C[1]=I+M.nodes.length;continue}case 5:{y.splice(I,1,...M.nodes);return}case 4:{y.splice(I,1,...M.nodes),C[1]=I+M.nodes.length;continue}default:throw new Error(`Invalid \`WalkAc\
tion.${pn[M.kind]??`Unknown(${M.kind})`}\` in exit.`)}}}var uf=new Kt(l=>{let f=[];return Ue(yt(l),d=>{if(!(d.kind!=="function"||d.value!=="var"))return Ue(d.nodes,u=>{u.kind!=="word"||u.value[0]!=="-"||u.value[1]!=="-"||f.push(u.value)}),we.
Skip}),f});function xu(l){return uf.get(l)}var cf=64,ff=124;function qt(l,f=[]){return{kind:"rule",selector:l,nodes:f}}function Mt(l,f="",d=[]){return{kind:"at-rule",name:l,params:f,nodes:d}}function Sa(l,f=[]){return l.charCodeAt(0)===cf?va(
l,f):qt(l,f)}function x(l,f,d=!1){return{kind:"declaration",property:l,value:f,important:d}}function bu(l){return{kind:"comment",value:l}}function Oa(l,f){return{kind:"context",context:l,nodes:f}}function ht(l){return{kind:"at-root",nodes:l}}
function nr(l){switch(l.kind){case"rule":return{kind:l.kind,selector:l.selector,nodes:l.nodes.map(nr),src:l.src,dst:l.dst};case"at-rule":return{kind:l.kind,name:l.name,params:l.params,nodes:l.nodes.map(nr),src:l.src,dst:l.dst};case"at-root":
return{kind:l.kind,nodes:l.nodes.map(nr),src:l.src,dst:l.dst};case"context":return{kind:l.kind,context:{...l.context},nodes:l.nodes.map(nr),src:l.src,dst:l.dst};case"declaration":return{kind:l.kind,property:l.property,value:l.value,important:l.
important,src:l.src,dst:l.dst};case"comment":return{kind:l.kind,value:l.value,src:l.src,dst:l.dst};default:throw new Error(`Unknown node kind: ${l.kind}`)}}function df(l){return{depth:l.depth,index:l.index,siblings:l.siblings,get context(){
let f={};for(let d of l.path())d.kind==="context"&&Object.assign(f,d.context);return Object.defineProperty(this,"context",{value:f}),f},get parent(){let f=this.path().pop()??null;return Object.defineProperty(this,"parent",{value:f}),f},path(){
return l.path().filter(f=>f.kind!=="context")}}}function mi(l,f,d=3){let u=[],g=new Set,C=new Kt(()=>new Set),y=new Kt(()=>new Set),A=new Set,D=new Set,I=[],P=[],M=new Kt(()=>new Set);function _(N,Z,j={},J=0){if(N.kind==="declaration"){if(N.
property==="--tw-sort"||N.value===void 0||N.value===null)return;if(j.theme&&N.property[0]==="-"&&N.property[1]==="-"){if(N.value==="initial"){N.value=void 0;return}j.keyframes||C.get(Z).add(N)}if(N.value.includes("var("))if(j.theme&&N.property[0]===
"-"&&N.property[1]==="-")for(let ee of xu(N.value))M.get(ee).add(N.property);else f.trackUsedVariables(N.value);if(N.property==="animation")for(let ee of lm(N.value))D.add(ee);d&2&&!j.supportsColorMix&&!j.keyframes&&N.value.includes("color-\
mix(")&&y.get(Z).add(N),Z.push(N)}else if(N.kind==="rule"){let ee=[];for(let W of N.nodes)_(W,ee,j,J+1);ee.length>0&&Z.push({...N,nodes:ee})}else if(N.kind==="at-rule"&&N.name==="@property"&&J===0){if(g.has(N.params))return;if(d&1){let W=N.
params,pe=null,ye=!1;for(let he of N.nodes)he.kind==="declaration"&&(he.property==="initial-value"?pe=he.value:he.property==="inherits"&&(ye=he.value==="true"));let be=x(W,pe??"initial");be.src=N.src,ye?I.push(be):P.push(be)}g.add(N.params);
let ee={...N,nodes:[]};for(let W of N.nodes)_(W,ee.nodes,j,J+1);Z.push(ee)}else if(N.kind==="at-rule"){N.name==="@keyframes"?j={...j,keyframes:!0}:N.name==="@supports"&&N.params.includes("color-mix(")&&(j={...j,supportsColorMix:!0});let ee={
...N,nodes:[]};for(let W of N.nodes)_(W,ee.nodes,j,J+1);N.name==="@keyframes"&&j.theme&&A.add(ee),(ee.nodes.length>0||ee.name==="@layer"||ee.name==="@charset"||ee.name==="@custom-media"||ee.name==="@namespace"||ee.name==="@import"||ee.name===
"@apply")&&Z.push(ee)}else if(N.kind==="at-root")for(let ee of N.nodes){let W=[];_(ee,W,j,0);for(let pe of W)u.push(pe)}else if(N.kind==="context"){if(N.context.reference)return;if(N.context.source){let ee={...N,nodes:[]};for(let W of N.nodes)
_(W,ee.nodes,{...j,...N.context},J);ee.nodes.length>0&&Z.push(ee)}else for(let ee of N.nodes)_(ee,Z,{...j,...N.context},J)}else N.kind==="comment"&&Z.push(N)}let U=[];for(let N of l)_(N,U,{},0);e:for(let[N,Z]of C)for(let j of Z){if(sm(j.property,
f.theme,M)){if(j.property.startsWith(f.theme.prefixKey("--animate-")))for(let ee of lm(j.value))D.add(ee);continue}let J=N.indexOf(j);if(N.splice(J,1),N.length===0){let ee=Zg(U,W=>W.kind==="rule"&&W.nodes===N);if(!ee||ee.length===0)continue e;
ee.unshift({kind:"at-root",nodes:U});do{let W=ee.pop();if(!W)break;let pe=ee[ee.length-1];if(!pe||pe.kind!=="at-root"&&pe.kind!=="at-rule")break;let ye=pe.nodes.indexOf(W);if(ye===-1)break;pe.nodes.splice(ye,1)}while(!0);continue e}}for(let N of A)
if(!D.has(N.params)){let Z=u.indexOf(N);u.splice(Z,1)}if(U=U.concat(u),d&2)for(let[N,Z]of y)for(let j of Z){let J=N.indexOf(j);if(J===-1||j.value==null)continue;let ee=yt(j.value),W=!1;if(Ue(ee,be=>{if(be.kind!=="function"||be.value!=="colo\
r-mix")return;let he=St(be.nodes);if(he.includes("/*")&&(he=he.replace(/\/\*[\s\S]*?\*\//g," "),be.nodes=yt(he)),!/^in\s/i.test(he.trimStart()))return;let ve=!1,et=!1;if(Ue(be.nodes,nt=>{if(nt.kind=="word"&&nt.value.toLowerCase()==="current\
color"){et=!0,W=!0;return}let gt=nt,Ut=null,wr=new Set;do{if(gt.kind!=="function"||gt.value!=="var")return;let v=gt.nodes[0];if(!v||v.kind!=="word")return;let R=v.value;if(wr.has(R)){ve=!0;return}if(wr.add(R),W=!0,Ut=f.theme.resolveValue(null,
[v.value]),!Ut){ve=!0;return}if(Ut.toLowerCase()==="currentcolor"){et=!0;return}Ut.startsWith("var(")?gt=yt(Ut)[0]:gt=null}while(gt);return we.Replace({kind:"word",value:Ut})}),ve||et){let nt=be.nodes.findIndex(Ut=>Ut.kind==="separator"&&Ut.
value.trim().includes(","));if(nt===-1)return;let gt=be.nodes.length>nt?be.nodes[nt+1]:null;return gt?we.Replace(gt):void 0}else if(W){let nt=be.nodes[be.nodes.findIndex(gt=>gt.kind!=="separator")+2];nt?.kind==="word"&&(nt.value==="oklab"||
nt.value==="oklch"||nt.value==="lab"||nt.value==="lch")&&(nt.value="srgb")}}),!W)continue;let pe={...j,value:St(ee)},ye=Sa("@supports (color: color-mix(in lab, red, red))",[j]);ye.src=j.src,N.splice(J,1,pe,ye)}if(d&1){let N=[];if(I.length>0){
let Z=Sa(":root, :host",I);Z.src=I[0].src,N.push(Z)}if(P.length>0){let Z=Sa("*, ::before, ::after, ::backdrop",P);Z.src=P[0].src,N.push(Z)}if(N.length>0){let Z=U.findIndex(ee=>!(ee.kind==="comment"||ee.kind==="at-rule"&&(ee.name==="@charset"||
ee.name==="@import"))),j=Mt("@layer","properties",[]);j.src=N[0].src,U.splice(Z<0?U.length:Z,0,j);let J=Sa("@layer properties",[Mt("@supports","((-webkit-hyphens: none) and (not (margin-trim: block))) or ((-moz-orient: inline) and (not (col\
or:rgb(from red r g b))))",N)]);J.src=N[0].src,J.nodes[0].src=N[0].src,U.push(J)}}return Wg(U)}function Wg(l){let f=new Kt(xe),d=new Set;{let j=function(J){let ee=!1;for(let W of J)W.kind==="declaration"||W.kind==="comment"||(j(W.nodes)||W.
kind==="at-rule"&&W.name==="@scope")&&(d.add(W),ee=!0);return ee};var u=j;j(l)}let g=[],C=[],y=null,A=new Set,D=new Set,I=[],P=new Set,M=[],_=new Map,U=new WeakSet;Ue(l,{enter(j){switch(j.kind){case"rule":{if(y=null,g.length===0)if(j.selector.
includes("&")){let J=C.some(([pe])=>pe==="@scope")?":where(:scope)":":scope",ee=xe(j.selector),W=!1;Ue(ee,pe=>{pe.kind==="selector"&&pe.value==="&"&&(W=!0,pe.value=J)}),W?g.push([w(ee),j.src,j.dst]):g.push([j.selector,j.src,j.dst])}else g.push(
[j.selector,j.src,j.dst]);else{if(j.selector==="&"){P.add(j);return}let J=g[g.length-1][0],ee=at(j.selector,",").map(pe=>Z(pe,J)),W=ee.filter(pe=>!pf(f.get(pe)));if(W.length===0){let pe=[ee.join(", "),j.src,j.dst];U.add(pe),g.push(pe);break}
g.push([W.join(", "),j.src,j.dst])}if(j.nodes.some(J=>J.kind==="declaration")&&!d.has(j)){for(let J of j.nodes)N(J);return we.Skip}break}case"at-rule":{y=null;{let J=g[g.length-1];if(J&&U.has(J)){if(j.name==="@layer"&&j.nodes.length===0){let ee=g;
return g=[],N(j),g=ee,P.add(j),we.Skip}if(j.nodes.length===0||!nm.has(j.name))return P.add(j),we.Skip}}if(j.nodes.length===0&&!Yg.has(j.name))return N(j),P.add(j),we.Skip;if(nm.has(j.name)){let J=j.params;if(j.name==="@scope"){let ee=M[M.length-
1]==="variant",W=g.length>0;{let pe=[j];for(let ye of pe){let be=[],he=null;for(let ve of ye.nodes)ve.kind==="context"&&pe.push(ve),ve.kind==="declaration"||ve.kind==="comment"?(he===null&&(he=[],be.push(qt("&",he))),he.push(ve)):(he=null,be.
push(ve));ye.nodes=be}}if(J.includes("&")||!ee&&W){let pe=W?g[g.length-1][0]:null,ye=yt(J),be=!1,he=!1,ve=null;for(let et of ye){if(et.kind==="word"&&et.value==="to"){be=!0;continue}if(et.kind!=="function"||et.value!=="")continue;let nt=St(
et.nodes);if(!be&&!ee&&pe!==null)et.nodes=[br(at(nt,",").map(gt=>Z(gt.trim(),pe)).join(", "))],he=!0;else if(nt.includes("&")){let gt=be?":where(:scope)":pe??":scope";et.nodes=[br(Z(nt,gt))],!be&&W&&(he=!0)}be||(ve=St(et.nodes))}if(J=St(ye),
he&&ve!==null){let et=g[g.length-1];if(et&&U.has(et)&&pf(f.get(ve)))return P.add(j),we.Skip}he&&(_.set(j,g),g=[])}}C.push([j.name,J,j.src,j.dst])}else return N(j),P.add(j),we.Skip;break}case"declaration":case"comment":{let J=g[g.length-1];if(J&&
U.has(J))break;N(j);break}case"context":j.context.source&&M.push(j.context.source);break;case"at-root":break;default:break}},exit(j){if(!P.delete(j))switch(j.kind){case"rule":{y=null,g.pop();break}case"at-rule":{y=null,C.pop();let J=_.get(j);
J&&(g=J,_.delete(j));break}case"context":j.context.source&&M.pop();break;case"declaration":case"comment":case"at-root":break;default:break}}});for(let j of D){let J=new Set;for(let ee=j.length-1;ee>=0;--ee){let W=j[ee];if(W.kind!=="declarat\
ion")continue;let pe=`${W.property}\0${W.value}\0${W.important}`;J.has(pe)?j.splice(ee,1):J.add(pe)}}return I;function N(j){if(y){j.kind==="declaration"&&(A.has(j.property)?D.add(y):A.add(j.property)),y.push(j);return}{if(g.length===0&&C.length===
0){let pe=I,ye=pe[pe.length-1];if(ye&&ye.kind==="at-rule"&&j.kind==="at-rule"&&ye.nodes.length===0&&j.nodes.length===0&&ye.name===j.name&&ye.params===j.params)return;I.push(j);return}y=[j],A.clear(),j.kind==="declaration"&&A.add(j.property);
let J=null,ee=I,W=0;{let pe=ee[ee.length-1];if(pe&&pe.kind==="at-rule")for(let ye=0;ye<C.length;ye++){let be=C[ye];if(!pe||pe.kind!=="at-rule"||pe.name!==be[0]||pe.params!==be[1])break;W++,ee=pe.nodes,pe=pe.nodes[pe.nodes.length-1]}}if(g.length>
0){let[pe,ye,be]=g[g.length-1];if(C.length-W<=0){let he=ee[ee.length-1];if(he&&he.kind==="rule"&&he.selector===pe){he.nodes.push(...y),y=he.nodes,D.add(y);return}}J=Sa(pe,y),(ye||be)&&Object.assign(J,{src:ye,dst:be})}for(let pe=C.length-1;pe>=
W;--pe){let[ye,be,he,ve]=C[pe];J=Mt(ye,be,J?[J]:y),(he||ve)&&Object.assign(J,{src:he,dst:ve})}J?ee.push(J):ee.push(...y)}}function Z(j,J){if(j.includes("&")){let W=xe(j),pe=!1;if(Ue(W,{enter(ye,be){if(ye.kind!=="selector"||ye.value!=="&"||(pe=
!0,ye.value=`:is(${J})`,be.parent===null))return;let he=f.get(J);if(!(he.length===1&&he[0].kind==="list")){if(be.parent.kind==="complex")if(be.index===0){ye.value=J;return}else if(be.index===be.siblings.length-1){if(he[0].kind==="complex")return;
ye.value=J;return}else{if(he[0].kind==="complex")return;ye.value=J;return}else if(be.parent.kind==="compound"){if(he[0].kind==="complex"){let ve=be.path(),et=ve[ve.length-2];if(et&&et.kind==="complex"&&et.nodes[0]!==be.parent)return}if(be.siblings.
slice(be.index+1).some(ve=>p(ve)||b(ve)))return;if(be.index===0){ye.value=J;return}else if(be.index===be.siblings.length-1){if(he[0].kind==="complex"||p(he[0])||b(he[0]))return;ye.value=J;return}else{if(he[0].kind==="complex"||p(he[0])||b(he[0]))
return;ye.value=J;return}}else if(be.parent.kind==="function"){ye.value=J;return}}},exit(ye,be){if(be.index===0&&be.siblings.length>1&&be.parent?.kind==="compound"&&p(ye)){let he=be.siblings[1];return he.kind==="selector"&&he.value.charCodeAt(
0)===ff?void 0:we.ReplaceSkip([])}}}),pe)return w(W)}let ee=f.get(J);return`${ee.length===1&&ee[0].kind==="list"?`:is(${J})`:J} ${j}`}}var nm=new Set(["@container","@layer","@media","@page","@scope","@starting-style","@supports","@view-tran\
sition"]),Yg=new Set(["@container","@media","@page","@scope","@starting-style","@supports","@view-transition"]);function Nn(l,f){let d=0,u={file:null,code:""};function g(y,A=0){let D="",I="  ".repeat(A);if(y.kind==="declaration"){if(D+=`${I}${y.
property}: ${y.value}${y.important?" !important":""};
`,f){d+=I.length;let P=d;d+=y.property.length,d+=2,d+=y.value?.length??0,y.important&&(d+=11);let M=d;d+=2,y.dst=[u,P,M]}}else if(y.kind==="rule"){if(D+=`${I}${y.selector} {
`,f){d+=I.length;let P=d;d+=y.selector.length,d+=1;let M=d;y.dst=[u,P,M],d+=2}for(let P of y.nodes)D+=g(P,A+1);D+=`${I}}
`,f&&(d+=I.length,d+=2)}else if(y.kind==="at-rule"){if(y.nodes.length===0){let P=`${I}${y.name} ${y.params};
`;if(f){d+=I.length;let M=d;d+=y.name.length,d+=1,d+=y.params.length;let _=d;d+=2,y.dst=[u,M,_]}return P}if(D+=`${I}${y.name}${y.params?` ${y.params} `:" "}{
`,f){d+=I.length;let P=d;d+=y.name.length,y.params&&(d+=1,d+=y.params.length),d+=1;let M=d;y.dst=[u,P,M],d+=2}for(let P of y.nodes)D+=g(P,A+1);D+=`${I}}
`,f&&(d+=I.length,d+=2)}else if(y.kind==="comment"){if(D+=`${I}/*${y.value}*/
`,f){d+=I.length;let P=d;d+=2+y.value.length+2;let M=d;y.dst=[u,P,M],d+=1}}else if(y.kind==="context"||y.kind==="at-root")return"";return D}let C="";for(let y of l)C+=g(y,0);return u.code=C,C}function Zg(l,f){let d=[];return Ue(l,(u,g)=>{if(f(
u))return d=g.path(),d.push(u),we.Stop}),d}function sm(l,f,d,u=new Set){if(u.has(l)||(u.add(l),f.getOptions(l)&24))return!0;{let g=d.get(l)??[];for(let C of g)if(sm(C,f,d,u))return!0}return!1}function lm(l){return l.split(/[\s,]+/)}function pf(l){
return l.length>0&&l.every(yu)}var Qg=new Set(["::after","::backdrop","::before","::checkmark","::column","::cue","::cue-region","::details-content","::file-selector-button","::first-letter","::first-line","::grammar-error","::highlight",":\
:marker","::part","::picker","::picker-icon","::placeholder","::scroll-button","::scroll-marker","::scroll-marker-group","::search-text","::selection","::slotted","::spelling-error","::target-text","::view-transition","::view-transition-gro\
up","::view-transition-group-children","::view-transition-image-pair","::view-transition-new","::view-transition-old"]);function im(l){if(l.kind!=="selector"&&l.kind!=="function"||!k(l))return!1;let f=l.value.toLowerCase();return!f.startsWith(
"::")||f.startsWith("::-")?!0:Qg.has(f)}function yu(l){switch(l.kind){case"list":return l.nodes.every(yu);case"complex":for(let f=0;f<l.nodes.length;f++){let d=l.nodes[f];if(d.kind==="combinator"){let u=l.nodes[f-1];if(!u)continue;if(im(u)||
u.kind==="compound"&&u.nodes.some(im))return!0}else if(yu(d))return!0}return!1;case"compound":return l.nodes.some(yu);case"function":return l.value!==":is"&&l.value!==":where"?!1:pf(l.nodes);default:return!1}}var mf=["calc","min","max","cla\
mp","mod","rem","sin","cos","tan","asin","acos","atan","atan2","pow","sqrt","hypot","log","exp","round"];function wu(l){return l.indexOf("(")!==-1&&mf.some(f=>l.includes(`${f}(`))}function jk(l){if(!mf.some(C=>l.includes(C)))return l;let f="",
d=[],u=null,g=null;for(let C=0;C<l.length;C++){let y=l.charCodeAt(C);if(y>=48&&y<=57||u!==null&&(y===37||y>=97&&y<=122||y>=65&&y<=90)?u=C:(g=u,u=null),y===40){f+=l[C];let A=C;for(let I=C-1;I>=0;I--){let P=l.charCodeAt(I);if(P>=48&&P<=57)A=I;else if(P>=
97&&P<=122)A=I;else break}let D=l.slice(A,C);if(mf.includes(D)){d.unshift(!0);continue}else if(d[0]&&D===""){d.unshift(!0);continue}d.unshift(!1);continue}else if(y===41)f+=l[C],d.shift();else if(y===44&&d[0]){f+=", ";continue}else{if(y===32&&
d[0]&&f.charCodeAt(f.length-1)===32)continue;if((y===43||y===42||y===47||y===45)&&d[0]){let A=f.trimEnd(),D=A.charCodeAt(A.length-1),I=A.charCodeAt(A.length-2),P=l.charCodeAt(C+1);if((D===101||D===69)&&I>=48&&I<=57){f+=l[C];continue}else if(D===
43||D===42||D===47||D===45){f+=l[C];continue}else if(D===40||D===44){f+=l[C];continue}else l.charCodeAt(C-1)===32?f+=`${l[C]} `:D>=48&&D<=57||P>=48&&P<=57||D===41||P===40||P===43||P===42||P===47||P===45||g!==null&&g===C-1?f+=` ${l[C]} `:f+=
l[C]}else f+=l[C]}}return f}function Gk(l){if(l.indexOf("(")===-1)return ku(l);let f=yt(l);return Jg(f),l=St(f),l=jk(l),l}function ku(l,f=!1){let d="";for(let u=0;u<l.length;u++){let g=l[u];g==="\\"&&l[u+1]==="_"?(d+="_",u+=1):g==="_"&&!f?d+=
" ":d+=g}return d}function Jg(l){for(let f of l)switch(f.kind){case"function":{if(f.value==="url"||f.value.endsWith("_url")){f.value=ku(f.value);break}if(f.value==="var"||f.value.endsWith("_var")||f.value==="theme"||f.value.endsWith("_theme")){
f.value=ku(f.value);for(let d=0;d<f.nodes.length;d++){if(d==0&&f.nodes[d].kind==="word"){f.nodes[d].value=ku(f.nodes[d].value,!0);continue}Jg([f.nodes[d]])}break}f.value=ku(f.value),Jg(f.nodes);break}case"separator":case"word":{f.value=ku(f.
value);break}default:mP(f)}}function mP(l){throw new Error(`Unexpected value: ${l}`)}var e0=new Uint8Array(256);function t0(l){let f=0,d=l.length;for(let u=0;u<d;u++){let g=l.charCodeAt(u);switch(g){case 92:u+=1;break;case 39:case 34:for(;++u<
d;){let C=l.charCodeAt(u);if(C===92){u+=1;continue}if(C===g)break}break;case 40:e0[f]=41,f++;break;case 91:e0[f]=93,f++;break;case 123:break;case 93:case 125:case 41:if(f===0)return!1;if(f>0&&g===e0[f-1])f--;else if(g!==125)return!1;break;case 59:
if(f===0)return!1;break}}return f===0}var hP=58,$k=45,Kk=97,Xk=122,a0=/^[a-zA-Z0-9_.%-]+$/;function*gP(l,f){let d=at(l,":");if(f.theme.prefix){if(d.length===1||d[0]!==f.theme.prefix)return null;d.shift()}let u=d.pop(),g=[];for(let M=d.length-
1;M>=0;--M){let _=f.parseVariant(d[M]);if(_===null)return;g.push(_)}let C=!1;u[u.length-1]==="!"?(C=!0,u=u.slice(0,-1)):u[0]==="!"&&(C=!0,u=u.slice(1)),f.utilities.has(u,"static")&&!u.includes("[")&&(yield{kind:"static",root:u,variants:g,important:C,
raw:l});let y=at(u,"/");if(y.length>2)return;let[A,D=null]=y,I=D===null?null:o0(D);if(D!==null&&I===null)return;if(A[0]==="["){if(A[A.length-1]!=="]")return;let M=A.charCodeAt(1);if(M!==$k&&!(M>=Kk&&M<=Xk))return;A=A.slice(1,-1);let _=A.indexOf(
":");if(_===-1||_===0||_===A.length-1)return;let U=A.slice(0,_),N=Cu(A.slice(_+1));if(N===null)return;yield{kind:"arbitrary",property:U,value:N,modifier:I,variants:g,important:C,raw:l};return}let P;if(A[A.length-1]==="]"){let M=A.indexOf("-\
[");if(M===-1)return;let _=A.slice(0,M);if(!f.utilities.has(_,"functional"))return;let U=A.slice(M+1);P=[[_,U]]}else if(A[A.length-1]===")"){let M=A.indexOf("-(");if(M===-1)return;let _=A.slice(0,M);if(!f.utilities.has(_,"functional"))return;
let U=A.slice(M+2,-1),N=at(U,":"),Z=null;if(N.length===2&&(Z=N[0],U=N[1]),U[0]!=="-"||U[1]!=="-"||!t0(U))return;P=[[_,Z===null?`[var(${U})]`:`[${Z}:var(${U})]`]]}else P=Wk(A,M=>f.utilities.has(M,"functional"));for(let[M,_]of P){let U={kind:"\
functional",root:M,modifier:I,value:null,variants:g,important:C,raw:l};if(_===null){yield U;continue}{let N=_.indexOf("[");if(N!==-1){if(_[_.length-1]!=="]")return;let Z=Cu(_.slice(N+1,-1));if(Z===null)continue;let j=null;for(let J=0;J<Z.length;J++){
let ee=Z.charCodeAt(J);if(ee===hP){j=Z.slice(0,J),Z=Z.slice(J+1);break}if(!(ee===$k||ee>=Kk&&ee<=Xk))break}if(Z.length===0||Z.trim().length===0||j==="")continue;U.value={kind:"arbitrary",dataType:j||null,value:Z}}else{let Z=D===null||U.modifier?.
kind==="arbitrary"?null:`${_}/${D}`;if(!a0.test(_))continue;U.value={kind:"named",value:_,fraction:Z}}}yield U}}function o0(l){if(l[0]==="["&&l[l.length-1]==="]"){let f=Cu(l.slice(1,-1));return f===null||f.length===0||f.trim().length===0?null:
{kind:"arbitrary",value:f}}return l[0]==="("&&l[l.length-1]===")"?(l=l.slice(1,-1),l[0]!=="-"||l[1]!=="-"||!t0(l)?null:(l=`var(${l})`,{kind:"arbitrary",value:Gk(l)})):a0.test(l)?{kind:"named",value:l}:null}function vP(l,f){if(l[0]==="["&&l[l.
length-1]==="]"){if(l[1]==="@"&&l.includes("&"))return null;let d=Cu(l.slice(1,-1));if(d===null||d.length===0||d.trim().length===0)return null;let u=d[0]===">"||d[0]==="+"||d[0]==="~";return!u&&d[0]!=="@"&&!d.includes("&")&&(d=`&:is(${d})`),
{kind:"arbitrary",selector:d,relative:u}}{let d=at(l,"/");if(d.length>2)return null;let[u,g=null]=d,C=Wk(u,y=>f.variants.has(y));for(let[y,A]of C)switch(f.variants.kind(y)){case"static":return A!==null||g!==null?null:{kind:"static",root:y};case"\
functional":{let D=g===null?null:o0(g);if(g!==null&&D===null)return null;if(A===null)return{kind:"functional",root:y,modifier:D,value:null};if(A[A.length-1]==="]"){if(A[0]!=="[")continue;let I=Cu(A.slice(1,-1));return I===null||I.length===0||
I.trim().length===0?null:{kind:"functional",root:y,modifier:D,value:{kind:"arbitrary",value:I}}}if(A[A.length-1]===")"){if(A[0]!=="(")continue;let I=Cu(A.slice(1,-1));return I===null||I.length===0||I.trim().length===0||I[0]!=="-"||I[1]!=="-"?
null:{kind:"functional",root:y,modifier:D,value:{kind:"arbitrary",value:`var(${I})`}}}if(!a0.test(A))continue;return{kind:"functional",root:y,modifier:D,value:{kind:"named",value:A}}}case"compound":{if(A===null)return null;g&&(y==="not"||y===
"has"||y==="in")&&(A=`${A}/${g}`,g=null);let D=f.parseVariant(A);if(D===null||!f.variants.compoundsWith(y,D))return null;let I=g===null?null:o0(g);return g!==null&&I===null?null:{kind:"compound",root:y,modifier:I,variant:D}}}}return null}function*Wk(l,f){
f(l)&&(yield[l,null]);let d=l.lastIndexOf("-");for(;d>0;){let u=l.slice(0,d);if(f(u)){let g=[u,l.slice(d+1)];if(g[1]===""||g[0]==="@"&&f("@")&&l[d]==="-")break;yield g}d=l.lastIndexOf("-",d-1)}l[0]==="@"&&f("@")&&(yield["@",l.slice(1)])}function xP(l,f){
let d=[];for(let g of f.variants)d.unshift(r0(g));l.theme.prefix&&d.unshift(l.theme.prefix);let u="";if(f.kind==="static"&&(u+=f.root),f.kind==="functional"&&(u+=f.root,f.value))if(f.value.kind==="arbitrary"){if(f.value!==null){let g=s0(f.value.
value),C=g?f.value.value.slice(4,-1):f.value.value,[y,A]=g?["(",")"]:["[","]"];f.value.dataType?u+=`-${y}${f.value.dataType}:${Su(C)}${A}`:u+=`-${y}${Su(C)}${A}`}}else f.value.kind==="named"&&(u+=`-${f.value.value}`);return f.kind==="arbitr\
ary"&&(u+=`[${f.property}:${Su(f.value)}]`),(f.kind==="arbitrary"||f.kind==="functional")&&(u+=Yk(f.modifier)),f.important&&(u+="!"),d.push(u),d.join(":")}function Yk(l){if(l===null)return"";let f=s0(l.value),d=f?l.value.slice(4,-1):l.value,
[u,g]=f?["(",")"]:["[","]"];return l.kind==="arbitrary"?`/${u}${Su(d)}${g}`:l.kind==="named"?`/${l.value}`:""}function r0(l){if(l.kind==="static")return l.root;if(l.kind==="arbitrary")return`[${Su(wP(l.selector))}]`;let f="";if(l.kind==="fu\
nctional"){f+=l.root;let d=l.root!=="@";if(l.value)if(l.value.kind==="arbitrary"){let u=s0(l.value.value),g=u?l.value.value.slice(4,-1):l.value.value,[C,y]=u?["(",")"]:["[","]"];f+=`${d?"-":""}${C}${Su(g)}${y}`}else l.value.kind==="named"&&
(f+=`${d?"-":""}${l.value.value}`)}return l.kind==="compound"&&(f+=l.root,f+="-",f+=r0(l.variant)),(l.kind==="functional"||l.kind==="compound")&&(f+=Yk(l.modifier)),f}var bP=new Kt(l=>{let f=yt(l),d=new Set,u=new Set(["~",">","+","-","*","/"]);
return Ue(f,(g,C)=>{if(g.kind==="word"&&u.has(g.value)){let y=C.index;if(y===-1)return;let A=C.siblings[y-1];if(A?.kind!=="separator"||A.value!==" ")return;let D=C.siblings[y+1];if(D?.kind!=="separator"||D.value!==" ")return;let I=C.siblings[y-
2];if(I&&u.has(I.value))return;let P=C.siblings[y+2];if(P&&u.has(P.value))return;d.add(A),d.add(D)}else if(g.kind==="separator"&&g.value.length>0&&g.value.trim()==="")(C.siblings[0]===g||C.siblings[C.siblings.length-1]===g)&&d.add(g);else if(g.
kind==="separator"&&g.value.trim()===",")g.value=",";else if(g.kind==="function"&&g.value.startsWith("--")){let y=C.index;if(y<=0)return;let A=C.siblings[y-1];if(A?.kind==="separator"&&A.value===",")return;let D=C.siblings[y-2];return D&&!u.
has(D.value)?void 0:we.ReplaceSkip({kind:"function",value:"",nodes:[g]})}}),d.size>0&&Ue(f,g=>{if(d.has(g))return d.delete(g),we.ReplaceSkip([])}),n0(f),St(f)});function Su(l){return bP.get(l)}var yP=new Kt(l=>{let f=yt(l);return f.length===
3&&f[0].kind==="word"&&f[0].value==="&"&&f[1].kind==="separator"&&f[1].value===":"&&f[2].kind==="function"&&f[2].value==="is"?St(f[2].nodes):l});function wP(l){return yP.get(l)}function n0(l){for(let f of l)switch(f.kind){case"function":{if(f.
value==="url"||f.value.endsWith("_url")){f.value=hf(f.value);break}if(f.value==="var"||f.value.endsWith("_var")||f.value==="theme"||f.value.endsWith("_theme")){f.value=hf(f.value);for(let d=0;d<f.nodes.length;d++)n0([f.nodes[d]]);break}f.value=
hf(f.value),n0(f.nodes);break}case"separator":f.value=hf(f.value);break;case"word":{(f.value[0]!=="-"||f.value[1]!=="-")&&(f.value=hf(f.value));break}default:SP(f)}}var kP=new Kt(l=>{let f=yt(l);return f.length===1&&f[0].kind==="function"&&
f[0].value==="var"});function s0(l){return kP.get(l)}function SP(l){throw new Error(`Unexpected value: ${l}`)}function hf(l){return l.replaceAll("_",String.raw`\_`).replaceAll(" ","_")}function Cu(l){return t0(l)?Gk(l):null}function um(l,f,d){
if(l===f)return 0;let u=l.indexOf("("),g=f.indexOf("("),C=u===-1?l.replace(/[\d.]+/g,""):l.slice(0,u),y=g===-1?f.replace(/[\d.]+/g,""):f.slice(0,g),A=(C===y?0:C<y?-1:1)||(d==="asc"?parseFloat(l)-parseFloat(f):parseFloat(f)-parseFloat(l));return Number.
isNaN(A)?l<f?-1:1:A}var CP=/^(?<value>[-+]?(?:\d*\.)?\d+)(?<unit>[a-z]+|%)?$/i,l0=new Kt(l=>{let f=CP.exec(l);if(!f)return null;let d=f.groups?.value;if(d===void 0)return null;let u=Number(d);if(Number.isNaN(u))return null;let g=f.groups?.unit;
return g===void 0?[u,null]:[u,g]}),Zk=new Set(["black","silver","gray","white","maroon","red","purple","fuchsia","green","lime","olive","yellow","navy","blue","teal","aqua","aliceblue","antiquewhite","aqua","aquamarine","azure","beige","bis\
que","black","blanchedalmond","blue","blueviolet","brown","burlywood","cadetblue","chartreuse","chocolate","coral","cornflowerblue","cornsilk","crimson","cyan","darkblue","darkcyan","darkgoldenrod","darkgray","darkgreen","darkgrey","darkkha\
ki","darkmagenta","darkolivegreen","darkorange","darkorchid","darkred","darksalmon","darkseagreen","darkslateblue","darkslategray","darkslategrey","darkturquoise","darkviolet","deeppink","deepskyblue","dimgray","dimgrey","dodgerblue","fireb\
rick","floralwhite","forestgreen","fuchsia","gainsboro","ghostwhite","gold","goldenrod","gray","green","greenyellow","grey","honeydew","hotpink","indianred","indigo","ivory","khaki","lavender","lavenderblush","lawngreen","lemonchiffon","lig\
htblue","lightcoral","lightcyan","lightgoldenrodyellow","lightgray","lightgreen","lightgrey","lightpink","lightsalmon","lightseagreen","lightskyblue","lightslategray","lightslategrey","lightsteelblue","lightyellow","lime","limegreen","linen",
"magenta","maroon","mediumaquamarine","mediumblue","mediumorchid","mediumpurple","mediumseagreen","mediumslateblue","mediumspringgreen","mediumturquoise","mediumvioletred","midnightblue","mintcream","mistyrose","moccasin","navajowhite","nav\
y","oldlace","olive","olivedrab","orange","orangered","orchid","palegoldenrod","palegreen","paleturquoise","palevioletred","papayawhip","peachpuff","peru","pink","plum","powderblue","purple","rebeccapurple","red","rosybrown","royalblue","sa\
ddlebrown","salmon","sandybrown","seagreen","seashell","sienna","silver","skyblue","slateblue","slategray","slategrey","snow","springgreen","steelblue","tan","teal","thistle","tomato","turquoise","violet","wheat","white","whitesmoke","yello\
w","yellowgreen","transparent","currentcolor","canvas","canvastext","linktext","visitedtext","activetext","buttonface","buttontext","buttonborder","field","fieldtext","highlight","highlighttext","selecteditem","selecteditemtext","mark","mar\
ktext","graytext","accentcolor","accentcolortext"]),LP=/^(rgba?|hsla?|hwb|color|(ok)?(lab|lch)|light-dark|color-mix|--alpha)\(/i;function IP(l){return l.charCodeAt(0)===35||LP.test(l)||Zk.has(l.toLowerCase())}function TP(l){return Zk.has(l.
toLowerCase())}var AP={color:IP,length:Lu,percentage:i0,ratio:UP,number:Jk,integer:Ie,url:Qk,position:GP,"bg-size":$P,"line-width":_P,image:MP,"family-name":OP,"generic-name":PP,"absolute-size":NP,"relative-size":BP,angle:WP,vector:ZP};function Ca(l,f){
if(l.startsWith("var("))return null;for(let d of f)if(AP[d]?.(l))return d;return null}var RP=/^url\(.*\)$/;function Qk(l){return RP.test(l)}function _P(l){return at(l," ").every(f=>Lu(f)||Jk(f)||f==="thin"||f==="medium"||f==="thick")}var EP=/^(?:element|image|cross-fade|image-set)\(/,
DP=/^(repeating-)?(conic|linear|radial)-gradient\(/;function MP(l){let f=0;for(let d of at(l,","))if(!d.startsWith("var(")){if(Qk(d)){f+=1;continue}if(DP.test(d)){f+=1;continue}if(EP.test(d)){f+=1;continue}return!1}return f>0}function PP(l){
return l==="serif"||l==="sans-serif"||l==="monospace"||l==="cursive"||l==="fantasy"||l==="system-ui"||l==="ui-serif"||l==="ui-sans-serif"||l==="ui-monospace"||l==="ui-rounded"||l==="math"||l==="emoji"||l==="fangsong"}function OP(l){let f=0;
for(let d of at(l,",")){let u=d.charCodeAt(0);if(u>=48&&u<=57)return!1;d.startsWith("var(")||(f+=1)}return f>0}function NP(l){return l==="xx-small"||l==="x-small"||l==="small"||l==="medium"||l==="large"||l==="x-large"||l==="xx-large"||l==="\
xxx-large"}function BP(l){return l==="larger"||l==="smaller"}var vs=/[+-]?\d*\.?\d+(?:[eE][+-]?\d+)?/,zP=new RegExp(`^${vs.source}$`);function Jk(l){return zP.test(l)||wu(l)}var FP=new RegExp(`^${vs.source}%$`);function i0(l){return FP.test(
l)||wu(l)}var qP=new RegExp(`^${vs.source}\\s*/\\s*${vs.source}$`);function UP(l){return qP.test(l)||wu(l)}var HP=["cm","mm","Q","in","pc","pt","px","em","ex","ch","cap","ic","rem","rex","rch","rcap","ric","lh","rlh","vw","vh","vmin","vmax",
"vb","vi","svw","svh","svi","svb","svmin","svmax","lvw","lvh","lvi","lvb","lvmin","lvmax","dvw","dvh","dvi","dvb","dvmin","dvmax","cqw","cqh","cqi","cqb","cqmin","cqmax"],VP=new RegExp(`^${vs.source}(${HP.join("|")})$`),jP=/^(--spacing)\(/i;
function Lu(l){return VP.test(l)||jP.test(l)||wu(l)}function GP(l){let f=0;for(let d of at(l," ")){if(d==="center"||d==="top"||d==="right"||d==="bottom"||d==="left"){f+=1;continue}if(!d.startsWith("var(")){if(Lu(d)||i0(d)){f+=1;continue}return!1}}
return f>0}function $P(l){let f=0;for(let d of at(l,",")){if(d==="cover"||d==="contain"){f+=1;continue}let u=at(d," ");if(u.length!==1&&u.length!==2)return!1;if(u.every(g=>g==="auto"||Lu(g)||i0(g))){f+=1;continue}}return f>0}var KP=["deg","\
rad","grad","turn"],XP=new RegExp(`^${vs.source}(${KP.join("|")})$`);function WP(l){return XP.test(l)}var YP=new RegExp(`^${vs.source} +${vs.source} +${vs.source}$`);function ZP(l){return YP.test(l)}function Ie(l){let f=Number(l);return Number.
isInteger(f)&&f>=0&&String(f)===String(l)}function eS(l){let f=Number(l);return Number.isInteger(f)&&f>0&&String(f)===String(l)}function Vr(l){return tS(l,.25)}function hi(l){return tS(l,.25)}function tS(l,f){let d=Number(l);return d>=0&&d%
f===0&&String(d)===String(l)}var QP=new Set(["inset","inherit","initial","revert","unset"]),JP=new Set(["calc","clamp","max","min","--spacing"]),e4=new Set(["color","color-mix","contrast-color","device-cmyk","hsl","hsla","hwb","lab","lch","\
light-dark","oklab","oklch","rgb","rgba","--alpha"]),t4=/^-?(\d+|\.\d+)(.*?)$/;function cm(l,f){function d(u){let g=St([u]),C=f(g);return yt(C)}return at(l,",").map(u=>{u=u.trim();let g=yt(u),C=null,y=0,A=0,D=!1;return Ue(g,I=>{switch(I.kind){case"\
word":{if(QP.has(I.value.toLowerCase()))return we.Continue;if(t4.test(I.value.toLowerCase()))return A++,we.Continue;if(I.value[0]==="#"||TP(I.value))return D=!0,we.ReplaceStop(d(I));C=I,y++;break}case"function":return e4.has(I.value.toLowerCase())?
(D=!0,we.ReplaceStop(d(I))):JP.has(I.value.toLowerCase())?(A++,we.Skip):(C=I,y++,we.Skip);case"separator":return we.Continue;default:}}),D?St(g):A<2?u:y===0?`${u} ${f("currentcolor")}`:(y===1&&Ue(g,I=>I===C?(D=!0,we.ReplaceStop(d(I))):we.Skip),
D?St(g):u)}).join(", ")}var fm=["0","0.5","1","1.5","2","2.5","3","3.5","4","5","6","7","8","9","10","11","12","14","16","20","24","28","32","36","40","44","48","52","56","60","64","72","80","96"],a4=class{constructor(){kr(this,"utilities",
new Kt(()=>[]));kr(this,"completions",new Map)}static(l,f){this.utilities.get(l).push({kind:"static",compileFn:f})}functional(l,f,d){this.utilities.get(l).push({kind:"functional",compileFn:f,options:d})}has(l,f){return this.utilities.has(l)&&
this.utilities.get(l).some(d=>d.kind===f)}get(l){return this.utilities.has(l)?this.utilities.get(l):[]}getCompletions(l){return this.has(l,"static")?this.completions.get(l)?.()??[{supportsNegative:!1,values:[],modifiers:[]}]:this.completions.
get(l)?.()??[]}suggest(l,f){let d=this.completions.get(l);d?this.completions.set(l,()=>[...d?.(),...f?.()]):this.completions.set(l,f)}keys(l){let f=[];for(let[d,u]of this.utilities.entries())for(let g of u)if(g.kind===l){f.push(d);break}return f}};
function se(l,f,d){return Mt("@property",l,[x("syntax",d?`"${d}"`:'"*"'),x("inherits","false"),...f?[x("initial-value",f)]:[]])}function mo(l,f){if(f===null)return l;let d=Number(f);return Number.isNaN(d)||(f=`${d*100}%`),f==="100%"?l:`colo\
r-mix(in oklab, ${l} ${f}, transparent)`}function aS(l,f){let d=Number(f);return Number.isNaN(d)||(f=`${d*100}%`),`oklab(from ${l} l a b / ${f})`}function Ka(l,f,d){if(!f)return l;if(f.kind==="arbitrary")return mo(l,f.value);let u=d.resolve(
f.value,["--opacity"]);return u?mo(l,u):hi(f.value)?mo(l,`${f.value}%`):null}function ho(l,f,d){let u=null;switch(l.value.value){case"inherit":{u="inherit";break}case"transparent":{u="transparent";break}case"current":{u="currentcolor";break}default:{
u=f.resolve(l.value.value,d);break}}return u?Ka(u,l.modifier,f):null}var oS=/(\d+)_(\d+)/g;function o4(l){let f=new a4;function d(v,R){function*F($){for(let ue of l.keysInNamespaces($))yield ue.replace(oS,(Me,fe,ge)=>`${fe}.${ge}`)}let ae=[
"1/2","1/3","2/3","1/4","2/4","3/4","1/5","2/5","3/5","4/5","1/6","2/6","3/6","4/6","5/6","1/12","2/12","3/12","4/12","5/12","6/12","7/12","8/12","9/12","10/12","11/12"];f.suggest(v,()=>{let $=[];for(let ue of R()){if(typeof ue=="string"){$.
push({values:[ue],modifiers:[]});continue}let Me=[...ue.values??[],...F(ue.valueThemeKeys??[])],fe=[...ue.modifiers??[],...F(ue.modifierThemeKeys??[])];ue.supportsFractions&&Me.push(...ae),ue.hasDefaultValue&&Me.unshift(null),$.push({supportsNegative:ue.
supportsNegative,values:Me,modifiers:fe})}return $})}function u(v,R){f.static(v,()=>R.map(F=>typeof F=="function"?F():x(F[0],F[1])))}function g(v,R){R.staticValues&&(R.staticValues=Object.assign(Object.create(null),R.staticValues));function F({
negative:ae}){return $=>{let ue=null,Me=null;if($.value)if($.value.kind==="arbitrary"){if($.modifier)return;ue=$.value.value,Me=$.value.dataType}else{if(ue=l.resolve($.value.fraction??$.value.value,R.themeKeys??[]),ue!==null&&$.modifier&&!$.
value.fraction)return;if(ue===null&&R.supportsFractions&&$.value.fraction){let[fe,ge]=at($.value.fraction,"/");if(!Ie(fe)||!Ie(ge))return;ue=`calc(${fe} / ${ge} * 100%)`}if(ue===null&&ae&&R.handleNegativeBareValue){if(ue=R.handleNegativeBareValue(
$.value),!ue?.includes("/")&&$.modifier)return;if(ue!==null)return R.handle(ue,null)}if(ue===null&&R.handleBareValue&&(ue=R.handleBareValue($.value),!ue?.includes("/")&&$.modifier))return;if(ue===null&&!ae&&R.staticValues&&!$.modifier){let fe=R.
staticValues[$.value.value];if(fe)return fe.map(nr)}}else{if($.modifier)return;ue=R.defaultValue!==void 0?R.defaultValue:l.resolve(null,R.themeKeys??[])}if(ue!==null)return R.handle(ae?jk(`calc(${ue} * -1)`):ue,Me)}}if(R.supportsNegative&&f.
functional(`-${v}`,F({negative:!0})),f.functional(v,F({negative:!1})),d(v,()=>[{supportsNegative:R.supportsNegative,valueThemeKeys:R.themeKeys??[],hasDefaultValue:R.defaultValue!==void 0&&R.defaultValue!==null,supportsFractions:R.supportsFractions}]),
R.staticValues&&Object.keys(R.staticValues).length>0){let ae=Object.keys(R.staticValues);d(v,()=>[{values:ae}])}}function C(v,R){f.functional(v,F=>{if(!F.value)return;let ae=null;if(F.value.kind==="arbitrary"?(ae=F.value.value,ae=Ka(ae,F.modifier,
l)):ae=ho(F,l,R.themeKeys),ae!==null)return R.handle(ae)}),d(v,()=>[{values:["current","inherit","transparent"],valueThemeKeys:R.themeKeys,modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},(F,ae)=>`${ae*5}`)}])}function y(v,R,F,{
supportsNegative:ae=!1,supportsFractions:$=!1,staticValues:ue}={}){ae&&f.static(`-${v}-px`,()=>F("-1px")),f.static(`${v}-px`,()=>F("1px")),g(v,{themeKeys:R,supportsFractions:$,supportsNegative:ae,defaultValue:null,handleBareValue:({value:Me})=>!l.
resolve(null,["--spacing"])||!Vr(Me)?null:`--spacing(${Me})`,handleNegativeBareValue:({value:Me})=>!l.resolve(null,["--spacing"])||!Vr(Me)?null:`--spacing(-${Me})`,handle:F,staticValues:ue}),d(v,()=>[{values:l.get(["--spacing"])?fm:[],supportsNegative:ae,
supportsFractions:$,valueThemeKeys:R}])}u("sr-only",[["position","absolute"],["width","1px"],["height","1px"],["padding","0"],["margin","-1px"],["overflow","hidden"],["clip-path","inset(50%)"],["white-space","nowrap"],["border-width","0"]]),
u("not-sr-only",[["position","static"],["width","auto"],["height","auto"],["padding","0"],["margin","0"],["overflow","visible"],["clip-path","none"],["white-space","normal"]]),u("pointer-events-none",[["pointer-events","none"]]),u("pointer-\
events-auto",[["pointer-events","auto"]]),u("visible",[["visibility","visible"]]),u("invisible",[["visibility","hidden"]]),u("collapse",[["visibility","collapse"]]),u("static",[["position","static"]]),u("fixed",[["position","fixed"]]),u("ab\
solute",[["position","absolute"]]),u("relative",[["position","relative"]]),u("sticky",[["position","sticky"]]);for(let[v,R]of[["inset","inset"],["inset-x","inset-inline"],["inset-y","inset-block"],["inset-s","inset-inline-start"],["inset-e",
"inset-inline-end"],["inset-bs","inset-block-start"],["inset-be","inset-block-end"],["top","top"],["right","right"],["bottom","bottom"],["left","left"]])u(`${v}-auto`,[[R,"auto"]]),u(`${v}-full`,[[R,"100%"]]),u(`-${v}-full`,[[R,"-100%"]]),y(
v,["--inset","--spacing"],F=>[x(R,F)],{supportsNegative:!0,supportsFractions:!0});u("isolate",[["isolation","isolate"]]),u("isolation-auto",[["isolation","auto"]]),g("z",{supportsNegative:!0,handleBareValue:({value:v})=>Ie(v)?v:null,themeKeys:[
"--z-index"],handle:v=>[x("z-index",v)],staticValues:{auto:[x("z-index","auto")]}}),d("z",()=>[{supportsNegative:!0,values:["0","10","20","30","40","50"],valueThemeKeys:["--z-index"]}]),g("order",{supportsNegative:!0,handleBareValue:({value:v})=>Ie(
v)?v:null,themeKeys:["--order"],handle:v=>[x("order",v)],staticValues:{first:[x("order","-9999")],last:[x("order","9999")]}}),d("order",()=>[{supportsNegative:!0,values:Array.from({length:12},(v,R)=>`${R+1}`),valueThemeKeys:["--order"]}]),g(
"col",{supportsNegative:!0,handleBareValue:({value:v})=>Ie(v)?v:null,themeKeys:["--grid-column"],handle:v=>[x("grid-column",v)],staticValues:{auto:[x("grid-column","auto")]}}),g("col-span",{handleBareValue:({value:v})=>Ie(v)?v:null,handle:v=>[
x("grid-column",`span ${v} / span ${v}`)],staticValues:{full:[x("grid-column","1 / -1")]}}),g("col-start",{supportsNegative:!0,handleBareValue:({value:v})=>Ie(v)?v:null,themeKeys:["--grid-column-start"],handle:v=>[x("grid-column-start",v)],
staticValues:{auto:[x("grid-column-start","auto")]}}),g("col-end",{supportsNegative:!0,handleBareValue:({value:v})=>Ie(v)?v:null,themeKeys:["--grid-column-end"],handle:v=>[x("grid-column-end",v)],staticValues:{auto:[x("grid-column-end","aut\
o")]}}),d("col-span",()=>[{values:Array.from({length:12},(v,R)=>`${R+1}`),valueThemeKeys:[]}]),d("col-start",()=>[{supportsNegative:!0,values:Array.from({length:13},(v,R)=>`${R+1}`),valueThemeKeys:["--grid-column-start"]}]),d("col-end",()=>[
{supportsNegative:!0,values:Array.from({length:13},(v,R)=>`${R+1}`),valueThemeKeys:["--grid-column-end"]}]),g("row",{supportsNegative:!0,handleBareValue:({value:v})=>Ie(v)?v:null,themeKeys:["--grid-row"],handle:v=>[x("grid-row",v)],staticValues:{
auto:[x("grid-row","auto")]}}),g("row-span",{themeKeys:[],handleBareValue:({value:v})=>Ie(v)?v:null,handle:v=>[x("grid-row",`span ${v} / span ${v}`)],staticValues:{full:[x("grid-row","1 / -1")]}}),g("row-start",{supportsNegative:!0,handleBareValue:({
value:v})=>Ie(v)?v:null,themeKeys:["--grid-row-start"],handle:v=>[x("grid-row-start",v)],staticValues:{auto:[x("grid-row-start","auto")]}}),g("row-end",{supportsNegative:!0,handleBareValue:({value:v})=>Ie(v)?v:null,themeKeys:["--grid-row-en\
d"],handle:v=>[x("grid-row-end",v)],staticValues:{auto:[x("grid-row-end","auto")]}}),d("row-span",()=>[{values:Array.from({length:12},(v,R)=>`${R+1}`),valueThemeKeys:[]}]),d("row-start",()=>[{supportsNegative:!0,values:Array.from({length:13},
(v,R)=>`${R+1}`),valueThemeKeys:["--grid-row-start"]}]),d("row-end",()=>[{supportsNegative:!0,values:Array.from({length:13},(v,R)=>`${R+1}`),valueThemeKeys:["--grid-row-end"]}]),u("float-start",[["float","inline-start"]]),u("float-end",[["f\
loat","inline-end"]]),u("float-right",[["float","right"]]),u("float-left",[["float","left"]]),u("float-none",[["float","none"]]),u("clear-start",[["clear","inline-start"]]),u("clear-end",[["clear","inline-end"]]),u("clear-right",[["clear","\
right"]]),u("clear-left",[["clear","left"]]),u("clear-both",[["clear","both"]]),u("clear-none",[["clear","none"]]);for(let[v,R]of[["m","margin"],["mx","margin-inline"],["my","margin-block"],["ms","margin-inline-start"],["me","margin-inline-\
end"],["mbs","margin-block-start"],["mbe","margin-block-end"],["mt","margin-top"],["mr","margin-right"],["mb","margin-bottom"],["ml","margin-left"]])u(`${v}-auto`,[[R,"auto"]]),y(v,["--margin","--spacing"],F=>[x(R,F)],{supportsNegative:!0});
u("box-border",[["box-sizing","border-box"]]),u("box-content",[["box-sizing","content-box"]]),g("line-clamp",{themeKeys:["--line-clamp"],handleBareValue:({value:v})=>Ie(v)?v:null,handle:v=>[x("overflow","hidden"),x("display","-webkit-box"),
x("-webkit-box-orient","vertical"),x("-webkit-line-clamp",v)],staticValues:{none:[x("overflow","visible"),x("display","block"),x("-webkit-box-orient","horizontal"),x("-webkit-line-clamp","unset")]}}),d("line-clamp",()=>[{values:["1","2","3",
"4","5","6"],valueThemeKeys:["--line-clamp"]}]),u("block",[["display","block"]]),u("inline-block",[["display","inline-block"]]),u("inline",[["display","inline"]]),u("hidden",[["display","none"]]),u("inline-flex",[["display","inline-flex"]]),
u("table",[["display","table"]]),u("inline-table",[["display","inline-table"]]),u("table-caption",[["display","table-caption"]]),u("table-cell",[["display","table-cell"]]),u("table-column",[["display","table-column"]]),u("table-column-group",
[["display","table-column-group"]]),u("table-footer-group",[["display","table-footer-group"]]),u("table-header-group",[["display","table-header-group"]]),u("table-row-group",[["display","table-row-group"]]),u("table-row",[["display","table-\
row"]]),u("flow-root",[["display","flow-root"]]),u("flex",[["display","flex"]]),u("grid",[["display","grid"]]),u("inline-grid",[["display","inline-grid"]]),u("contents",[["display","contents"]]),u("list-item",[["display","list-item"]]),u("f\
ield-sizing-content",[["field-sizing","content"]]),u("field-sizing-fixed",[["field-sizing","fixed"]]),g("aspect",{themeKeys:["--aspect"],handleBareValue:({fraction:v})=>{if(v===null)return null;let[R,F]=at(v,"/");return!Vr(R)||!Vr(F)?null:v},
handle:v=>[x("aspect-ratio",v)],staticValues:{auto:[x("aspect-ratio","auto")],square:[x("aspect-ratio","1 / 1")]}});for(let[v,R]of[["full","100%"],["svw","100svw"],["lvw","100lvw"],["dvw","100dvw"],["svh","100svh"],["lvh","100lvh"],["dvh","\
100dvh"],["min","min-content"],["max","max-content"],["fit","fit-content"]])u(`size-${v}`,[["--tw-sort","size"],["width",R],["height",R]]),u(`w-${v}`,[["width",R]]),u(`h-${v}`,[["height",R]]),u(`min-w-${v}`,[["min-width",R]]),u(`min-h-${v}`,
[["min-height",R]]),u(`max-w-${v}`,[["max-width",R]]),u(`max-h-${v}`,[["max-height",R]]);u("size-auto",[["--tw-sort","size"],["width","auto"],["height","auto"]]),u("w-auto",[["width","auto"]]),u("h-auto",[["height","auto"]]),u("min-w-auto",
[["min-width","auto"]]),u("min-h-auto",[["min-height","auto"]]),u("h-lh",[["height","1lh"]]),u("min-h-lh",[["min-height","1lh"]]),u("max-h-lh",[["max-height","1lh"]]),u("w-screen",[["width","100vw"]]),u("min-w-screen",[["min-width","100vw"]]),
u("max-w-screen",[["max-width","100vw"]]),u("h-screen",[["height","100vh"]]),u("min-h-screen",[["min-height","100vh"]]),u("max-h-screen",[["max-height","100vh"]]),u("max-w-none",[["max-width","none"]]),u("max-h-none",[["max-height","none"]]),
y("size",["--size","--spacing"],v=>[x("--tw-sort","size"),x("width",v),x("height",v)],{supportsFractions:!0});for(let[v,R,F]of[["w",["--width","--spacing","--container"],"width"],["min-w",["--min-width","--spacing","--container"],"min-width"],
["max-w",["--max-width","--spacing","--container"],"max-width"],["h",["--height","--spacing"],"height"],["min-h",["--min-height","--height","--spacing"],"min-height"],["max-h",["--max-height","--height","--spacing"],"max-height"]])y(v,R,ae=>[
x(F,ae)],{supportsFractions:!0});for(let[v,R]of[["full","100%"],["min","min-content"],["max","max-content"],["fit","fit-content"]])u(`inline-${v}`,[["inline-size",R]]),u(`block-${v}`,[["block-size",R]]),u(`min-inline-${v}`,[["min-inline-siz\
e",R]]),u(`min-block-${v}`,[["min-block-size",R]]),u(`max-inline-${v}`,[["max-inline-size",R]]),u(`max-block-${v}`,[["max-block-size",R]]);for(let[v,R]of[["svw","100svw"],["lvw","100lvw"],["dvw","100dvw"]])u(`inline-${v}`,[["inline-size",R]]),
u(`min-inline-${v}`,[["min-inline-size",R]]),u(`max-inline-${v}`,[["max-inline-size",R]]);for(let[v,R]of[["svh","100svh"],["lvh","100lvh"],["dvh","100dvh"]])u(`block-${v}`,[["block-size",R]]),u(`min-block-${v}`,[["min-block-size",R]]),u(`ma\
x-block-${v}`,[["max-block-size",R]]);u("inline-auto",[["inline-size","auto"]]),u("block-auto",[["block-size","auto"]]),u("min-inline-auto",[["min-inline-size","auto"]]),u("min-block-auto",[["min-block-size","auto"]]),u("block-lh",[["block-\
size","1lh"]]),u("min-block-lh",[["min-block-size","1lh"]]),u("max-block-lh",[["max-block-size","1lh"]]),u("inline-screen",[["inline-size","100vw"]]),u("min-inline-screen",[["min-inline-size","100vw"]]),u("max-inline-screen",[["max-inline-s\
ize","100vw"]]),u("block-screen",[["block-size","100vh"]]),u("min-block-screen",[["min-block-size","100vh"]]),u("max-block-screen",[["max-block-size","100vh"]]),u("max-inline-none",[["max-inline-size","none"]]),u("max-block-none",[["max-blo\
ck-size","none"]]);for(let[v,R,F]of[["inline",["--spacing","--container"],"inline-size"],["min-inline",["--spacing","--container"],"min-inline-size"],["max-inline",["--spacing","--container"],"max-inline-size"],["block",["--spacing"],"block\
-size"],["min-block",["--spacing"],"min-block-size"],["max-block",["--spacing"],"max-block-size"]])y(v,R,ae=>[x(F,ae)],{supportsFractions:!0});f.static("container",()=>{let v=[...l.namespace("--breakpoint").values()];v.sort((F,ae)=>um(F,ae,
"asc"));let R=[x("--tw-sort","--tw-container-component"),x("width","100%")];for(let F of v)R.push(Mt("@media",`(width >= ${F})`,[x("max-width",F)]));return R}),u("flex-auto",[["flex","auto"]]),u("flex-initial",[["flex","0 auto"]]),u("flex-n\
one",[["flex","none"]]),f.functional("flex",v=>{if(v.value){if(v.value.kind==="arbitrary")return v.modifier?void 0:[x("flex",v.value.value)];if(v.value.fraction){let[R,F]=at(v.value.fraction,"/");return!Ie(R)||!Ie(F)?void 0:[x("flex",`calc(${v.
value.fraction} * 100%)`)]}if(Ie(v.value.value))return v.modifier?void 0:[x("flex",v.value.value)]}}),d("flex",()=>[{supportsFractions:!0},{values:Array.from({length:12},(v,R)=>`${R+1}`)}]),g("shrink",{defaultValue:"1",handleBareValue:({value:v})=>Ie(
v)?v:null,handle:v=>[x("flex-shrink",v)]}),g("grow",{defaultValue:"1",handleBareValue:({value:v})=>Ie(v)?v:null,handle:v=>[x("flex-grow",v)]}),d("shrink",()=>[{values:["0"],valueThemeKeys:[],hasDefaultValue:!0}]),d("grow",()=>[{values:["0"],
valueThemeKeys:[],hasDefaultValue:!0}]),u("basis-auto",[["flex-basis","auto"]]),u("basis-full",[["flex-basis","100%"]]),y("basis",["--flex-basis","--spacing","--container"],v=>[x("flex-basis",v)],{supportsFractions:!0}),u("table-auto",[["ta\
ble-layout","auto"]]),u("table-fixed",[["table-layout","fixed"]]),u("caption-top",[["caption-side","top"]]),u("caption-bottom",[["caption-side","bottom"]]),u("border-collapse",[["border-collapse","collapse"]]),u("border-separate",[["border-\
collapse","separate"]]);let A=()=>ht([se("--tw-border-spacing-x","0","<length>"),se("--tw-border-spacing-y","0","<length>")]);y("border-spacing",["--border-spacing","--spacing"],v=>[A(),x("--tw-border-spacing-x",v),x("--tw-border-spacing-y",
v),x("border-spacing","var(--tw-border-spacing-x) var(--tw-border-spacing-y)")]),y("border-spacing-x",["--border-spacing","--spacing"],v=>[A(),x("--tw-border-spacing-x",v),x("border-spacing","var(--tw-border-spacing-x) var(--tw-border-spaci\
ng-y)")]),y("border-spacing-y",["--border-spacing","--spacing"],v=>[A(),x("--tw-border-spacing-y",v),x("border-spacing","var(--tw-border-spacing-x) var(--tw-border-spacing-y)")]),g("origin",{themeKeys:["--transform-origin"],handle:v=>[x("tr\
ansform-origin",v)],staticValues:{center:[x("transform-origin","center")],top:[x("transform-origin","top")],"top-right":[x("transform-origin","100% 0")],right:[x("transform-origin","100%")],"bottom-right":[x("transform-origin","100% 100%")],
bottom:[x("transform-origin","bottom")],"bottom-left":[x("transform-origin","0 100%")],left:[x("transform-origin","0")],"top-left":[x("transform-origin","0 0")]}}),g("perspective-origin",{themeKeys:["--perspective-origin"],handle:v=>[x("per\
spective-origin",v)],staticValues:{center:[x("perspective-origin","center")],top:[x("perspective-origin","top")],"top-right":[x("perspective-origin","100% 0")],right:[x("perspective-origin","100%")],"bottom-right":[x("perspective-origin","1\
00% 100%")],bottom:[x("perspective-origin","bottom")],"bottom-left":[x("perspective-origin","0 100%")],left:[x("perspective-origin","0")],"top-left":[x("perspective-origin","0 0")]}}),g("perspective",{themeKeys:["--perspective"],handle:v=>[
x("perspective",v)],staticValues:{none:[x("perspective","none")]}});let D=()=>ht([se("--tw-translate-x","0"),se("--tw-translate-y","0"),se("--tw-translate-z","0")]);u("translate-none",[["translate","none"]]),u("-translate-full",[D,["--tw-tr\
anslate-x","-100%"],["--tw-translate-y","-100%"],["translate","var(--tw-translate-x) var(--tw-translate-y)"]]),u("translate-full",[D,["--tw-translate-x","100%"],["--tw-translate-y","100%"],["translate","var(--tw-translate-x) var(--tw-transl\
ate-y)"]]),y("translate",["--translate","--spacing"],v=>[D(),x("--tw-translate-x",v),x("--tw-translate-y",v),x("translate","var(--tw-translate-x) var(--tw-translate-y)")],{supportsNegative:!0,supportsFractions:!0});for(let v of["x","y"])u(`\
-translate-${v}-full`,[D,[`--tw-translate-${v}`,"-100%"],["translate","var(--tw-translate-x) var(--tw-translate-y)"]]),u(`translate-${v}-full`,[D,[`--tw-translate-${v}`,"100%"],["translate","var(--tw-translate-x) var(--tw-translate-y)"]]),y(
`translate-${v}`,["--translate","--spacing"],R=>[D(),x(`--tw-translate-${v}`,R),x("translate","var(--tw-translate-x) var(--tw-translate-y)")],{supportsNegative:!0,supportsFractions:!0});y("translate-z",["--translate","--spacing"],v=>[D(),x(
"--tw-translate-z",v),x("translate","var(--tw-translate-x) var(--tw-translate-y) var(--tw-translate-z)")],{supportsNegative:!0}),u("translate-3d",[D,["translate","var(--tw-translate-x) var(--tw-translate-y) var(--tw-translate-z)"]]);let I=()=>ht(
[se("--tw-scale-x","1"),se("--tw-scale-y","1"),se("--tw-scale-z","1")]);u("scale-none",[["scale","none"]]);function P({negative:v}){return R=>{if(!R.value||R.modifier)return;let F;return R.value.kind==="arbitrary"?(F=R.value.value,F=v?`calc\
(${F} * -1)`:F,[x("scale",F)]):(F=l.resolve(R.value.value,["--scale"]),!F&&Ie(R.value.value)&&(F=`${R.value.value}%`),F?(F=v?`calc(${F} * -1)`:F,[I(),x("--tw-scale-x",F),x("--tw-scale-y",F),x("--tw-scale-z",F),x("scale","var(--tw-scale-x) v\
ar(--tw-scale-y)")]):void 0)}}f.functional("-scale",P({negative:!0})),f.functional("scale",P({negative:!1})),d("scale",()=>[{supportsNegative:!0,values:["0","50","75","90","95","100","105","110","125","150","200"],valueThemeKeys:["--scale"]}]);
for(let v of["x","y","z"])g(`scale-${v}`,{supportsNegative:!0,themeKeys:["--scale"],handleBareValue:({value:R})=>Ie(R)?`${R}%`:null,handle:R=>[I(),x(`--tw-scale-${v}`,R),x("scale",`var(--tw-scale-x) var(--tw-scale-y)${v==="z"?" var(--tw-sca\
le-z)":""}`)]}),d(`scale-${v}`,()=>[{supportsNegative:!0,values:["0","50","75","90","95","100","105","110","125","150","200"],valueThemeKeys:["--scale"]}]);u("scale-3d",[I,["scale","var(--tw-scale-x) var(--tw-scale-y) var(--tw-scale-z)"]]),
u("rotate-none",[["rotate","none"]]);function M({negative:v}){return R=>{if(!R.value||R.modifier)return;let F;if(R.value.kind==="arbitrary"){F=R.value.value;let ae=R.value.dataType??Ca(F,["angle","vector"]);if(ae==="vector")return[x("rotate",
`${F} var(--tw-rotate)`)];if(ae!=="angle")return[x("rotate",v?`calc(${F} * -1)`:F)]}else if(F=l.resolve(R.value.value,["--rotate"]),!F&&Ie(R.value.value)&&(F=`${R.value.value}deg`),!F)return;return[x("rotate",v?`calc(${F} * -1)`:F)]}}f.functional(
"-rotate",M({negative:!0})),f.functional("rotate",M({negative:!1})),d("rotate",()=>[{supportsNegative:!0,values:["0","1","2","3","6","12","45","90","180"],valueThemeKeys:["--rotate"]}]);{let v=["var(--tw-rotate-x, )","var(--tw-rotate-y, )",
"var(--tw-rotate-z, )","var(--tw-skew-x, )","var(--tw-skew-y, )"].join(" "),R=()=>ht([se("--tw-rotate-x"),se("--tw-rotate-y"),se("--tw-rotate-z"),se("--tw-skew-x"),se("--tw-skew-y")]);for(let F of["x","y","z"])g(`rotate-${F}`,{supportsNegative:!0,
themeKeys:["--rotate"],handleBareValue:({value:ae})=>Ie(ae)?`${ae}deg`:null,handle:ae=>[R(),x(`--tw-rotate-${F}`,`rotate${F.toUpperCase()}(${ae})`),x("transform",v)]}),d(`rotate-${F}`,()=>[{supportsNegative:!0,values:["0","1","2","3","6","1\
2","45","90","180"],valueThemeKeys:["--rotate"]}]);g("skew",{supportsNegative:!0,themeKeys:["--skew"],handleBareValue:({value:F})=>Ie(F)?`${F}deg`:null,handle:F=>[R(),x("--tw-skew-x",`skewX(${F})`),x("--tw-skew-y",`skewY(${F})`),x("transfor\
m",v)]}),g("skew-x",{supportsNegative:!0,themeKeys:["--skew"],handleBareValue:({value:F})=>Ie(F)?`${F}deg`:null,handle:F=>[R(),x("--tw-skew-x",`skewX(${F})`),x("transform",v)]}),g("skew-y",{supportsNegative:!0,themeKeys:["--skew"],handleBareValue:({
value:F})=>Ie(F)?`${F}deg`:null,handle:F=>[R(),x("--tw-skew-y",`skewY(${F})`),x("transform",v)]}),d("skew",()=>[{supportsNegative:!0,values:["0","1","2","3","6","12"],valueThemeKeys:["--skew"]}]),d("skew-x",()=>[{supportsNegative:!0,values:[
"0","1","2","3","6","12"],valueThemeKeys:["--skew"]}]),d("skew-y",()=>[{supportsNegative:!0,values:["0","1","2","3","6","12"],valueThemeKeys:["--skew"]}]),f.functional("transform",F=>{if(F.modifier)return;let ae=null;if(F.value?F.value.kind===
"arbitrary"&&(ae=F.value.value):ae=v,ae!==null)return[R(),x("transform",ae)]}),d("transform",()=>[{hasDefaultValue:!0}]),u("transform-cpu",[["transform",v]]),u("transform-gpu",[["transform",`translateZ(0) ${v}`]]),u("transform-none",[["tran\
sform","none"]])}g("zoom",{handleBareValue:({value:v})=>Ie(v)?`${v}%`:null,handle:v=>[x("zoom",v)]}),d("zoom",()=>[{values:["50","75","90","95","100","105","110","125","150","200"]}]),u("transform-flat",[["transform-style","flat"]]),u("tran\
sform-3d",[["transform-style","preserve-3d"]]),u("transform-content",[["transform-box","content-box"]]),u("transform-border",[["transform-box","border-box"]]),u("transform-fill",[["transform-box","fill-box"]]),u("transform-stroke",[["transf\
orm-box","stroke-box"]]),u("transform-view",[["transform-box","view-box"]]),u("backface-visible",[["backface-visibility","visible"]]),u("backface-hidden",[["backface-visibility","hidden"]]);for(let v of["auto","default","pointer","wait","te\
xt","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","n\
w-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"])u(`cursor-${v}`,[["cursor",v]]);g("cursor",{themeKeys:["--cursor"],handle:v=>[x("cursor",v)]});for(let v of["auto","none","manipulat\
ion"])u(`touch-${v}`,[["touch-action",v]]);let _=()=>ht([se("--tw-pan-x"),se("--tw-pan-y"),se("--tw-pinch-zoom")]);for(let v of["x","left","right"])u(`touch-pan-${v}`,[_,["--tw-pan-x",`pan-${v}`],["touch-action","var(--tw-pan-x, ) var(--tw-\
pan-y, ) var(--tw-pinch-zoom, )"]]);for(let v of["y","up","down"])u(`touch-pan-${v}`,[_,["--tw-pan-y",`pan-${v}`],["touch-action","var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )"]]);u("touch-pinch-zoom",[_,["--tw-pinch-zoom","pi\
nch-zoom"],["touch-action","var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )"]]);for(let v of["none","text","all","auto"])u(`select-${v}`,[["-webkit-user-select",v],["user-select",v]]);u("resize-none",[["resize","none"]]),u("resiz\
e-x",[["resize","horizontal"]]),u("resize-y",[["resize","vertical"]]),u("resize",[["resize","both"]]),u("snap-none",[["scroll-snap-type","none"]]);let U=()=>ht([se("--tw-scroll-snap-strictness","proximity","*")]);for(let v of["x","y","both"])
u(`snap-${v}`,[U,["scroll-snap-type",`${v} var(--tw-scroll-snap-strictness)`]]);u("snap-mandatory",[U,["--tw-scroll-snap-strictness","mandatory"]]),u("snap-proximity",[U,["--tw-scroll-snap-strictness","proximity"]]),u("snap-align-none",[["s\
croll-snap-align","none"]]),u("snap-start",[["scroll-snap-align","start"]]),u("snap-end",[["scroll-snap-align","end"]]),u("snap-center",[["scroll-snap-align","center"]]),u("snap-normal",[["scroll-snap-stop","normal"]]),u("snap-always",[["sc\
roll-snap-stop","always"]]);for(let[v,R]of[["scroll-m","scroll-margin"],["scroll-mx","scroll-margin-inline"],["scroll-my","scroll-margin-block"],["scroll-ms","scroll-margin-inline-start"],["scroll-me","scroll-margin-inline-end"],["scroll-mb\
s","scroll-margin-block-start"],["scroll-mbe","scroll-margin-block-end"],["scroll-mt","scroll-margin-top"],["scroll-mr","scroll-margin-right"],["scroll-mb","scroll-margin-bottom"],["scroll-ml","scroll-margin-left"]])y(v,["--scroll-margin","\
--spacing"],F=>[x(R,F)],{supportsNegative:!0});for(let[v,R]of[["scroll-p","scroll-padding"],["scroll-px","scroll-padding-inline"],["scroll-py","scroll-padding-block"],["scroll-ps","scroll-padding-inline-start"],["scroll-pe","scroll-padding-\
inline-end"],["scroll-pbs","scroll-padding-block-start"],["scroll-pbe","scroll-padding-block-end"],["scroll-pt","scroll-padding-top"],["scroll-pr","scroll-padding-right"],["scroll-pb","scroll-padding-bottom"],["scroll-pl","scroll-padding-le\
ft"]])y(v,["--scroll-padding","--spacing"],F=>[x(R,F)]);u("list-inside",[["list-style-position","inside"]]),u("list-outside",[["list-style-position","outside"]]),g("list",{themeKeys:["--list-style-type"],handle:v=>[x("list-style-type",v)],staticValues:{
none:[x("list-style-type","none")],disc:[x("list-style-type","disc")],decimal:[x("list-style-type","decimal")]}}),g("list-image",{themeKeys:["--list-style-image"],handle:v=>[x("list-style-image",v)],staticValues:{none:[x("list-style-image",
"none")]}}),u("appearance-none",[["appearance","none"]]),u("appearance-auto",[["appearance","auto"]]),u("scheme-normal",[["color-scheme","normal"]]),u("scheme-dark",[["color-scheme","dark"]]),u("scheme-light",[["color-scheme","light"]]),u("\
scheme-light-dark",[["color-scheme","light dark"]]),u("scheme-only-dark",[["color-scheme","only dark"]]),u("scheme-only-light",[["color-scheme","only light"]]),g("columns",{themeKeys:["--columns","--container"],handleBareValue:({value:v})=>Ie(
v)?v:null,handle:v=>[x("columns",v)],staticValues:{auto:[x("columns","auto")]}}),d("columns",()=>[{values:Array.from({length:12},(v,R)=>`${R+1}`),valueThemeKeys:["--columns","--container"]}]);for(let v of["auto","avoid","all","avoid-page","\
page","left","right","column"])u(`break-before-${v}`,[["break-before",v]]);for(let v of["auto","avoid","avoid-page","avoid-column"])u(`break-inside-${v}`,[["break-inside",v]]);for(let v of["auto","avoid","all","avoid-page","page","left","ri\
ght","column"])u(`break-after-${v}`,[["break-after",v]]);u("grid-flow-row",[["grid-auto-flow","row"]]),u("grid-flow-col",[["grid-auto-flow","column"]]),u("grid-flow-dense",[["grid-auto-flow","dense"]]),u("grid-flow-row-dense",[["grid-auto-f\
low","row dense"]]),u("grid-flow-col-dense",[["grid-auto-flow","column dense"]]),g("auto-cols",{themeKeys:["--grid-auto-columns"],handleBareValue:({value:v})=>!l.resolve(null,["--spacing"])||!Vr(v)?null:`--spacing(${v})`,handle:v=>[x("grid-\
auto-columns",v)],staticValues:{auto:[x("grid-auto-columns","auto")],min:[x("grid-auto-columns","min-content")],max:[x("grid-auto-columns","max-content")],fr:[x("grid-auto-columns","minmax(0, 1fr)")]}}),g("auto-rows",{themeKeys:["--grid-aut\
o-rows"],handleBareValue:({value:v})=>!l.resolve(null,["--spacing"])||!Vr(v)?null:`--spacing(${v})`,handle:v=>[x("grid-auto-rows",v)],staticValues:{auto:[x("grid-auto-rows","auto")],min:[x("grid-auto-rows","min-content")],max:[x("grid-auto-\
rows","max-content")],fr:[x("grid-auto-rows","minmax(0, 1fr)")]}}),g("grid-cols",{themeKeys:["--grid-template-columns"],handleBareValue:({value:v})=>eS(v)?`repeat(${v}, minmax(0, 1fr))`:null,handle:v=>[x("grid-template-columns",v)],staticValues:{
none:[x("grid-template-columns","none")],subgrid:[x("grid-template-columns","subgrid")]}}),g("grid-rows",{themeKeys:["--grid-template-rows"],handleBareValue:({value:v})=>eS(v)?`repeat(${v}, minmax(0, 1fr))`:null,handle:v=>[x("grid-template-\
rows",v)],staticValues:{none:[x("grid-template-rows","none")],subgrid:[x("grid-template-rows","subgrid")]}}),d("grid-cols",()=>[{values:Array.from({length:12},(v,R)=>`${R+1}`),valueThemeKeys:["--grid-template-columns"]}]),d("grid-rows",()=>[
{values:Array.from({length:12},(v,R)=>`${R+1}`),valueThemeKeys:["--grid-template-rows"]}]),u("flex-row",[["flex-direction","row"]]),u("flex-row-reverse",[["flex-direction","row-reverse"]]),u("flex-col",[["flex-direction","column"]]),u("flex\
-col-reverse",[["flex-direction","column-reverse"]]),u("flex-wrap",[["flex-wrap","wrap"]]),u("flex-nowrap",[["flex-wrap","nowrap"]]),u("flex-wrap-reverse",[["flex-wrap","wrap-reverse"]]),u("place-content-center",[["place-content","center"]]),
u("place-content-start",[["place-content","start"]]),u("place-content-end",[["place-content","end"]]),u("place-content-center-safe",[["place-content","safe center"]]),u("place-content-end-safe",[["place-content","safe end"]]),u("place-conte\
nt-between",[["place-content","space-between"]]),u("place-content-around",[["place-content","space-around"]]),u("place-content-evenly",[["place-content","space-evenly"]]),u("place-content-baseline",[["place-content","baseline"]]),u("place-c\
ontent-stretch",[["place-content","stretch"]]),u("place-items-center",[["place-items","center"]]),u("place-items-start",[["place-items","start"]]),u("place-items-end",[["place-items","end"]]),u("place-items-center-safe",[["place-items","saf\
e center"]]),u("place-items-end-safe",[["place-items","safe end"]]),u("place-items-baseline",[["place-items","baseline"]]),u("place-items-stretch",[["place-items","stretch"]]),u("content-normal",[["align-content","normal"]]),u("content-cent\
er",[["align-content","center"]]),u("content-start",[["align-content","flex-start"]]),u("content-end",[["align-content","flex-end"]]),u("content-center-safe",[["align-content","safe center"]]),u("content-end-safe",[["align-content","safe fl\
ex-end"]]),u("content-between",[["align-content","space-between"]]),u("content-around",[["align-content","space-around"]]),u("content-evenly",[["align-content","space-evenly"]]),u("content-baseline",[["align-content","baseline"]]),u("conten\
t-stretch",[["align-content","stretch"]]),u("items-center",[["align-items","center"]]),u("items-start",[["align-items","flex-start"]]),u("items-end",[["align-items","flex-end"]]),u("items-center-safe",[["align-items","safe center"]]),u("ite\
ms-end-safe",[["align-items","safe flex-end"]]),u("items-baseline",[["align-items","baseline"]]),u("items-baseline-last",[["align-items","last baseline"]]),u("items-stretch",[["align-items","stretch"]]),u("justify-normal",[["justify-content",
"normal"]]),u("justify-center",[["justify-content","center"]]),u("justify-start",[["justify-content","flex-start"]]),u("justify-end",[["justify-content","flex-end"]]),u("justify-center-safe",[["justify-content","safe center"]]),u("justify-e\
nd-safe",[["justify-content","safe flex-end"]]),u("justify-between",[["justify-content","space-between"]]),u("justify-around",[["justify-content","space-around"]]),u("justify-evenly",[["justify-content","space-evenly"]]),u("justify-baseline",
[["justify-content","baseline"]]),u("justify-stretch",[["justify-content","stretch"]]),u("justify-items-normal",[["justify-items","normal"]]),u("justify-items-center",[["justify-items","center"]]),u("justify-items-start",[["justify-items","\
start"]]),u("justify-items-end",[["justify-items","end"]]),u("justify-items-center-safe",[["justify-items","safe center"]]),u("justify-items-end-safe",[["justify-items","safe end"]]),u("justify-items-stretch",[["justify-items","stretch"]]),
y("gap",["--gap","--spacing"],v=>[x("gap",v)]),y("gap-x",["--gap","--spacing"],v=>[x("column-gap",v)]),y("gap-y",["--gap","--spacing"],v=>[x("row-gap",v)]),y("space-x",["--space","--spacing"],v=>{let R=(()=>{if(v==="--spacing(0)"||v==="--sp\
acing(-0)")return!0;let F=l0.get(v);return!!(F&&F[0]===0&&(F[1]===null||Lu(v)))})();return[ht([se("--tw-space-x-reverse","0")]),qt(":where(& > :not(:last-child))",[x("--tw-sort","row-gap"),x("--tw-space-x-reverse","0"),x("margin-inline-star\
t",R?"0":`calc(${v} * var(--tw-space-x-reverse))`),x("margin-inline-end",R?"0":`calc(${v} * calc(1 - var(--tw-space-x-reverse)))`)])]},{supportsNegative:!0}),y("space-y",["--space","--spacing"],v=>{let R=(()=>{if(v==="--spacing(0)"||v==="--\
spacing(-0)")return!0;let F=l0.get(v);return!!(F&&F[0]===0&&(F[1]===null||Lu(v)))})();return[ht([se("--tw-space-y-reverse","0")]),qt(":where(& > :not(:last-child))",[x("--tw-sort","column-gap"),x("--tw-space-y-reverse","0"),x("margin-block-\
start",R?"0":`calc(${v} * var(--tw-space-y-reverse))`),x("margin-block-end",R?"0":`calc(${v} * calc(1 - var(--tw-space-y-reverse)))`)])]},{supportsNegative:!0}),u("space-x-reverse",[()=>ht([se("--tw-space-x-reverse","0")]),()=>qt(":where(& \
> :not(:last-child))",[x("--tw-sort","row-gap"),x("--tw-space-x-reverse","1")])]),u("space-y-reverse",[()=>ht([se("--tw-space-y-reverse","0")]),()=>qt(":where(& > :not(:last-child))",[x("--tw-sort","column-gap"),x("--tw-space-y-reverse","1")])]),
u("accent-auto",[["accent-color","auto"]]),C("accent",{themeKeys:["--accent-color","--color"],handle:v=>[x("accent-color",v)]}),C("caret",{themeKeys:["--caret-color","--color"],handle:v=>[x("caret-color",v)]}),C("divide",{themeKeys:["--divi\
de-color","--border-color","--color"],handle:v=>[qt(":where(& > :not(:last-child))",[x("--tw-sort","divide-color"),x("border-color",v)])]}),u("place-self-auto",[["place-self","auto"]]),u("place-self-start",[["place-self","start"]]),u("place\
-self-end",[["place-self","end"]]),u("place-self-center",[["place-self","center"]]),u("place-self-end-safe",[["place-self","safe end"]]),u("place-self-center-safe",[["place-self","safe center"]]),u("place-self-stretch",[["place-self","stret\
ch"]]),u("self-auto",[["align-self","auto"]]),u("self-start",[["align-self","flex-start"]]),u("self-end",[["align-self","flex-end"]]),u("self-center",[["align-self","center"]]),u("self-end-safe",[["align-self","safe flex-end"]]),u("self-cen\
ter-safe",[["align-self","safe center"]]),u("self-stretch",[["align-self","stretch"]]),u("self-baseline",[["align-self","baseline"]]),u("self-baseline-last",[["align-self","last baseline"]]),u("justify-self-auto",[["justify-self","auto"]]),
u("justify-self-start",[["justify-self","flex-start"]]),u("justify-self-end",[["justify-self","flex-end"]]),u("justify-self-center",[["justify-self","center"]]),u("justify-self-end-safe",[["justify-self","safe flex-end"]]),u("justify-self-c\
enter-safe",[["justify-self","safe center"]]),u("justify-self-stretch",[["justify-self","stretch"]]);for(let v of["auto","hidden","clip","visible","scroll"])u(`overflow-${v}`,[["overflow",v]]),u(`overflow-x-${v}`,[["overflow-x",v]]),u(`over\
flow-y-${v}`,[["overflow-y",v]]);for(let v of["auto","contain","none"])u(`overscroll-${v}`,[["overscroll-behavior",v]]),u(`overscroll-x-${v}`,[["overscroll-behavior-x",v]]),u(`overscroll-y-${v}`,[["overscroll-behavior-y",v]]);u("scroll-auto",
[["scroll-behavior","auto"]]),u("scroll-smooth",[["scroll-behavior","smooth"]]),u("scrollbar-auto",[["scrollbar-width","auto"]]),u("scrollbar-thin",[["scrollbar-width","thin"]]),u("scrollbar-none",[["scrollbar-width","none"]]);{let v=()=>ht(
[se("--tw-scrollbar-thumb","#0000","<color>"),se("--tw-scrollbar-track","#0000","<color>")]);C("scrollbar-thumb",{themeKeys:["--color"],handle:R=>[v(),x("--tw-scrollbar-thumb",R),x("scrollbar-color","var(--tw-scrollbar-thumb) var(--tw-scrol\
lbar-track)")]}),C("scrollbar-track",{themeKeys:["--color"],handle:R=>[v(),x("--tw-scrollbar-track",R),x("scrollbar-color","var(--tw-scrollbar-thumb) var(--tw-scrollbar-track)")]})}u("scrollbar-gutter-auto",[["scrollbar-gutter","auto"]]),u(
"scrollbar-gutter-stable",[["scrollbar-gutter","stable"]]),u("scrollbar-gutter-both",[["scrollbar-gutter","stable both-edges"]]),u("truncate",[["overflow","hidden"],["text-overflow","ellipsis"],["white-space","nowrap"]]),u("text-ellipsis",[
["text-overflow","ellipsis"]]),u("text-clip",[["text-overflow","clip"]]),u("hyphens-none",[["-webkit-hyphens","none"],["hyphens","none"]]),u("hyphens-manual",[["-webkit-hyphens","manual"],["hyphens","manual"]]),u("hyphens-auto",[["-webkit-h\
yphens","auto"],["hyphens","auto"]]),u("whitespace-normal",[["white-space","normal"]]),u("whitespace-nowrap",[["white-space","nowrap"]]),u("whitespace-pre",[["white-space","pre"]]),u("whitespace-pre-line",[["white-space","pre-line"]]),u("wh\
itespace-pre-wrap",[["white-space","pre-wrap"]]),u("whitespace-break-spaces",[["white-space","break-spaces"]]),g("tab",{handleBareValue:({value:v})=>Ie(v)?v:null,handle:v=>[x("tab-size",v)]}),d("tab",()=>[{values:["2","4","8"]}]),u("text-wr\
ap",[["text-wrap","wrap"]]),u("text-nowrap",[["text-wrap","nowrap"]]),u("text-balance",[["text-wrap","balance"]]),u("text-pretty",[["text-wrap","pretty"]]),u("break-normal",[["overflow-wrap","normal"],["word-break","normal"]]),u("break-all",
[["word-break","break-all"]]),u("break-keep",[["word-break","keep-all"]]),u("wrap-anywhere",[["overflow-wrap","anywhere"]]),u("wrap-break-word",[["overflow-wrap","break-word"]]),u("wrap-normal",[["overflow-wrap","normal"]]);for(let[v,R]of[[
"rounded",["border-radius"]],["rounded-s",["border-start-start-radius","border-end-start-radius"]],["rounded-e",["border-start-end-radius","border-end-end-radius"]],["rounded-t",["border-top-left-radius","border-top-right-radius"]],["rounde\
d-r",["border-top-right-radius","border-bottom-right-radius"]],["rounded-b",["border-bottom-right-radius","border-bottom-left-radius"]],["rounded-l",["border-top-left-radius","border-bottom-left-radius"]],["rounded-ss",["border-start-start-\
radius"]],["rounded-se",["border-start-end-radius"]],["rounded-ee",["border-end-end-radius"]],["rounded-es",["border-end-start-radius"]],["rounded-tl",["border-top-left-radius"]],["rounded-tr",["border-top-right-radius"]],["rounded-br",["bo\
rder-bottom-right-radius"]],["rounded-bl",["border-bottom-left-radius"]]])g(v,{themeKeys:["--radius"],handle:F=>R.map(ae=>x(ae,F)),staticValues:{none:R.map(F=>x(F,"0")),full:R.map(F=>x(F,"calc(infinity * 1px)"))}});u("border-solid",[["--tw-\
border-style","solid"],["border-style","solid"]]),u("border-dashed",[["--tw-border-style","dashed"],["border-style","dashed"]]),u("border-dotted",[["--tw-border-style","dotted"],["border-style","dotted"]]),u("border-double",[["--tw-border-s\
tyle","double"],["border-style","double"]]),u("border-hidden",[["--tw-border-style","hidden"],["border-style","hidden"]]),u("border-none",[["--tw-border-style","none"],["border-style","none"]]);{let v=function(F,ae){f.functional(F,$=>{if(!$.
value){if($.modifier)return;let ue=l.get(["--default-border-width"])??"1px",Me=ae.width(ue);return Me?[R(),...Me]:void 0}if($.value.kind==="arbitrary"){let ue=$.value.value;switch($.value.dataType??Ca(ue,["color","line-width","length"])){case"\
line-width":case"length":{if($.modifier)return;let Me=ae.width(ue);return Me?[R(),...Me]:void 0}default:return ue=Ka(ue,$.modifier,l),ue===null?void 0:ae.color(ue)}}{let ue=ho($,l,["--border-color","--color"]);if(ue)return ae.color(ue)}{if($.
modifier)return;let ue=l.resolve($.value.value,["--border-width"]);if(ue){let Me=ae.width(ue);return Me?[R(),...Me]:void 0}if(Ie($.value.value)){let Me=ae.width(`${$.value.value}px`);return Me?[R(),...Me]:void 0}}}),d(F,()=>[{values:["curre\
nt","inherit","transparent"],valueThemeKeys:["--border-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},($,ue)=>`${ue*5}`),hasDefaultValue:!0},{values:["0","2","4","8"],valueThemeKeys:["--border-width"]}])};
var N=v;let R=()=>ht([se("--tw-border-style","solid")]);v("border",{width:F=>[x("border-style","var(--tw-border-style)"),x("border-width",F)],color:F=>[x("border-color",F)]}),v("border-x",{width:F=>[x("border-inline-style","var(--tw-border-\
style)"),x("border-inline-width",F)],color:F=>[x("border-inline-color",F)]}),v("border-y",{width:F=>[x("border-block-style","var(--tw-border-style)"),x("border-block-width",F)],color:F=>[x("border-block-color",F)]}),v("border-s",{width:F=>[
x("border-inline-start-style","var(--tw-border-style)"),x("border-inline-start-width",F)],color:F=>[x("border-inline-start-color",F)]}),v("border-e",{width:F=>[x("border-inline-end-style","var(--tw-border-style)"),x("border-inline-end-width",
F)],color:F=>[x("border-inline-end-color",F)]}),v("border-bs",{width:F=>[x("border-block-start-style","var(--tw-border-style)"),x("border-block-start-width",F)],color:F=>[x("border-block-start-color",F)]}),v("border-be",{width:F=>[x("border\
-block-end-style","var(--tw-border-style)"),x("border-block-end-width",F)],color:F=>[x("border-block-end-color",F)]}),v("border-t",{width:F=>[x("border-top-style","var(--tw-border-style)"),x("border-top-width",F)],color:F=>[x("border-top-co\
lor",F)]}),v("border-r",{width:F=>[x("border-right-style","var(--tw-border-style)"),x("border-right-width",F)],color:F=>[x("border-right-color",F)]}),v("border-b",{width:F=>[x("border-bottom-style","var(--tw-border-style)"),x("border-bottom\
-width",F)],color:F=>[x("border-bottom-color",F)]}),v("border-l",{width:F=>[x("border-left-style","var(--tw-border-style)"),x("border-left-width",F)],color:F=>[x("border-left-color",F)]}),g("divide-x",{defaultValue:l.get(["--default-border-\
width"])??"1px",themeKeys:["--divide-width","--border-width"],handleBareValue:({value:F})=>Ie(F)?`${F}px`:null,handle:F=>[ht([se("--tw-divide-x-reverse","0")]),qt(":where(& > :not(:last-child))",[x("--tw-sort","divide-x-width"),R(),x("--tw-\
divide-x-reverse","0"),x("border-inline-style","var(--tw-border-style)"),x("border-inline-start-width",`calc(${F} * var(--tw-divide-x-reverse))`),x("border-inline-end-width",`calc(${F} * calc(1 - var(--tw-divide-x-reverse)))`)])]}),g("divid\
e-y",{defaultValue:l.get(["--default-border-width"])??"1px",themeKeys:["--divide-width","--border-width"],handleBareValue:({value:F})=>Ie(F)?`${F}px`:null,handle:F=>[ht([se("--tw-divide-y-reverse","0")]),qt(":where(& > :not(:last-child))",[
x("--tw-sort","divide-y-width"),R(),x("--tw-divide-y-reverse","0"),x("border-bottom-style","var(--tw-border-style)"),x("border-top-style","var(--tw-border-style)"),x("border-top-width",`calc(${F} * var(--tw-divide-y-reverse))`),x("border-bo\
ttom-width",`calc(${F} * calc(1 - var(--tw-divide-y-reverse)))`)])]}),d("divide-x",()=>[{values:["0","2","4","8"],valueThemeKeys:["--divide-width","--border-width"],hasDefaultValue:!0}]),d("divide-y",()=>[{values:["0","2","4","8"],valueThemeKeys:[
"--divide-width","--border-width"],hasDefaultValue:!0}]),u("divide-x-reverse",[()=>ht([se("--tw-divide-x-reverse","0")]),()=>qt(":where(& > :not(:last-child))",[x("--tw-divide-x-reverse","1")])]),u("divide-y-reverse",[()=>ht([se("--tw-divid\
e-y-reverse","0")]),()=>qt(":where(& > :not(:last-child))",[x("--tw-divide-y-reverse","1")])]);for(let F of["solid","dashed","dotted","double","none"])u(`divide-${F}`,[()=>qt(":where(& > :not(:last-child))",[x("--tw-sort","divide-style"),x(
"--tw-border-style",F),x("border-style",F)])])}u("bg-auto",[["background-size","auto"]]),u("bg-cover",[["background-size","cover"]]),u("bg-contain",[["background-size","contain"]]),g("bg-size",{handle(v){if(v)return[x("background-size",v)]}}),
u("bg-fixed",[["background-attachment","fixed"]]),u("bg-local",[["background-attachment","local"]]),u("bg-scroll",[["background-attachment","scroll"]]),u("bg-top",[["background-position","top"]]),u("bg-top-left",[["background-position","lef\
t top"]]),u("bg-top-right",[["background-position","right top"]]),u("bg-bottom",[["background-position","bottom"]]),u("bg-bottom-left",[["background-position","left bottom"]]),u("bg-bottom-right",[["background-position","right bottom"]]),u(
"bg-left",[["background-position","left"]]),u("bg-right",[["background-position","right"]]),u("bg-center",[["background-position","center"]]),g("bg-position",{handle(v){if(v)return[x("background-position",v)]}}),u("bg-repeat",[["background-\
repeat","repeat"]]),u("bg-no-repeat",[["background-repeat","no-repeat"]]),u("bg-repeat-x",[["background-repeat","repeat-x"]]),u("bg-repeat-y",[["background-repeat","repeat-y"]]),u("bg-repeat-round",[["background-repeat","round"]]),u("bg-rep\
eat-space",[["background-repeat","space"]]),u("bg-none",[["background-image","none"]]);{let v=function(ue){let Me="in oklab";if(ue?.kind==="named")switch(ue.value){case"longer":case"shorter":case"increasing":case"decreasing":Me=`in oklch ${ue.
value} hue`;break;default:Me=`in ${ue.value}`}else ue?.kind==="arbitrary"&&(Me=ue.value);return Me},R=function({negative:ue}){return Me=>{if(!Me.value)return;if(Me.value.kind==="arbitrary"){if(Me.modifier)return;let wt=Me.value.value;return(Me.
value.dataType??Ca(wt,["angle"]))==="angle"?(wt=ue?`calc(${wt} * -1)`:`${wt}`,[x("--tw-gradient-position",wt),x("background-image",`linear-gradient(var(--tw-gradient-stops,${wt}))`)]):ue?void 0:[x("--tw-gradient-position",wt),x("background-\
image",`linear-gradient(var(--tw-gradient-stops,${wt}))`)]}let fe=Me.value.value;if(!ue&&$.has(fe))fe=$.get(fe);else if(Ie(fe))fe=ue?`calc(${fe}deg * -1)`:`${fe}deg`;else return;let ge=v(Me.modifier);return[x("--tw-gradient-position",`${fe}`),
Sa("@supports (background-image: linear-gradient(in lab, red, red))",[x("--tw-gradient-position",`${fe} ${ge}`)]),x("background-image","linear-gradient(var(--tw-gradient-stops))")]}},F=function({negative:ue}){return Me=>{if(Me.value?.kind===
"arbitrary"){if(Me.modifier)return;let wt=Me.value.value;return[x("--tw-gradient-position",wt),x("background-image",`conic-gradient(var(--tw-gradient-stops,${wt}))`)]}let fe=v(Me.modifier);if(!Me.value)return[x("--tw-gradient-position",fe),
x("background-image","conic-gradient(var(--tw-gradient-stops))")];let ge=Me.value.value;if(Ie(ge))return ge=ue?`calc(${ge}deg * -1)`:`${ge}deg`,[x("--tw-gradient-position",`from ${ge} ${fe}`),x("background-image","conic-gradient(var(--tw-gr\
adient-stops))")]}};var Z=v,j=R,J=F;let ae=["oklab","oklch","srgb","hsl","longer","shorter","increasing","decreasing"],$=new Map([["to-t","to top"],["to-tr","to top right"],["to-r","to right"],["to-br","to bottom right"],["to-b","to bottom"],
["to-bl","to bottom left"],["to-l","to left"],["to-tl","to top left"]]);f.functional("-bg-linear",R({negative:!0})),f.functional("bg-linear",R({negative:!1})),d("bg-linear",()=>[{values:[...$.keys()],modifiers:ae},{values:["0","30","60","90",
"120","150","180","210","240","270","300","330"],supportsNegative:!0,modifiers:ae}]),f.functional("-bg-conic",F({negative:!0})),f.functional("bg-conic",F({negative:!1})),d("bg-conic",()=>[{hasDefaultValue:!0,modifiers:ae},{values:["0","30",
"60","90","120","150","180","210","240","270","300","330"],supportsNegative:!0,modifiers:ae}]),f.functional("bg-radial",ue=>{if(!ue.value){let Me=v(ue.modifier);return[x("--tw-gradient-position",Me),x("background-image","radial-gradient(var\
(--tw-gradient-stops))")]}if(ue.value.kind==="arbitrary"){if(ue.modifier)return;let Me=ue.value.value;return[x("--tw-gradient-position",Me),x("background-image",`radial-gradient(var(--tw-gradient-stops,${Me}))`)]}}),d("bg-radial",()=>[{hasDefaultValue:!0,
modifiers:ae}])}f.functional("bg",v=>{if(v.value){if(v.value.kind==="arbitrary"){let R=v.value.value;switch(v.value.dataType??Ca(R,["image","color","percentage","position","bg-size","length","url"])){case"percentage":case"position":return v.
modifier?void 0:[x("background-position",R)];case"bg-size":case"length":case"size":return v.modifier?void 0:[x("background-size",R)];case"image":case"url":return v.modifier?void 0:[x("background-image",R)];default:return R=Ka(R,v.modifier,l),
R===null?void 0:[x("background-color",R)]}}{let R=ho(v,l,["--background-color","--color"]);if(R)return[x("background-color",R)]}{if(v.modifier)return;let R=l.resolve(v.value.value,["--background-image"]);if(R)return[x("background-image",R)]}}}),
d("bg",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--background-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},(v,R)=>`${R*5}`)},{values:[],valueThemeKeys:["--background-image"]}]);let ee=()=>ht(
[se("--tw-gradient-position"),se("--tw-gradient-from","#0000","<color>"),se("--tw-gradient-via","#0000","<color>"),se("--tw-gradient-to","#0000","<color>"),se("--tw-gradient-stops"),se("--tw-gradient-via-stops"),se("--tw-gradient-from-posit\
ion","0%","<length-percentage>"),se("--tw-gradient-via-position","50%","<length-percentage>"),se("--tw-gradient-to-position","100%","<length-percentage>")]);function W(v,R){f.functional(v,F=>{if(F.value){if(F.value.kind==="arbitrary"){let ae=F.
value.value;switch(F.value.dataType??Ca(ae,["color","length","percentage"])){case"length":case"percentage":return F.modifier?void 0:R.position(ae);default:return ae=Ka(ae,F.modifier,l),ae===null?void 0:R.color(ae)}}{let ae=ho(F,l,["--backgr\
ound-color","--color"]);if(ae)return R.color(ae)}{if(F.modifier)return;let ae=l.resolve(F.value.value,["--gradient-color-stop-positions"]);if(ae)return R.position(ae);if(F.value.value[F.value.value.length-1]==="%"&&Ie(F.value.value.slice(0,
-1)))return R.position(F.value.value)}}}),d(v,()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--background-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},(F,ae)=>`${ae*5}`)},{values:Array.
from({length:21},(F,ae)=>`${ae*5}%`),valueThemeKeys:["--gradient-color-stop-positions"]}])}W("from",{color:v=>[ee(),x("--tw-sort","--tw-gradient-from"),x("--tw-gradient-from",v),x("--tw-gradient-stops","var(--tw-gradient-via-stops, var(--tw\
-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))")],position:v=>[ee(),x("--tw-gradient-from-position",v)]}),u("via-none",[["--tw-gradient-via-stops","initia\
l"]]),W("via",{color:v=>[ee(),x("--tw-sort","--tw-gradient-via"),x("--tw-gradient-via",v),x("--tw-gradient-via-stops","var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gr\
adient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position)"),x("--tw-gradient-stops","var(--tw-gradient-via-stops)")],position:v=>[ee(),x("--tw-gradient-via-position",v)]}),W("to",{color:v=>[ee(),x("--tw-sort","--tw-gradient\
-to"),x("--tw-gradient-to",v),x("--tw-gradient-stops","var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))")],position:v=>[
ee(),x("--tw-gradient-to-position",v)]}),u("mask-none",[["mask-image","none"]]),f.functional("mask",v=>{if(!v.value||v.modifier||v.value.kind!=="arbitrary")return;let R=v.value.value;switch(v.value.dataType??Ca(R,["image","percentage","posi\
tion","bg-size","length","url"])){case"percentage":case"position":return v.modifier?void 0:[x("mask-position",R)];case"bg-size":case"length":case"size":return[x("mask-size",R)];default:return[x("mask-image",R)]}}),u("mask-add",[["mask-compo\
site","add"]]),u("mask-subtract",[["mask-composite","subtract"]]),u("mask-intersect",[["mask-composite","intersect"]]),u("mask-exclude",[["mask-composite","exclude"]]),u("mask-alpha",[["mask-mode","alpha"]]),u("mask-luminance",[["mask-mode",
"luminance"]]),u("mask-match",[["mask-mode","match-source"]]),u("mask-type-alpha",[["mask-type","alpha"]]),u("mask-type-luminance",[["mask-type","luminance"]]),u("mask-auto",[["mask-size","auto"]]),u("mask-cover",[["mask-size","cover"]]),u(
"mask-contain",[["mask-size","contain"]]),g("mask-size",{handle(v){if(v)return[x("mask-size",v)]}}),u("mask-top",[["mask-position","top"]]),u("mask-top-left",[["mask-position","left top"]]),u("mask-top-right",[["mask-position","right top"]]),
u("mask-bottom",[["mask-position","bottom"]]),u("mask-bottom-left",[["mask-position","left bottom"]]),u("mask-bottom-right",[["mask-position","right bottom"]]),u("mask-left",[["mask-position","left"]]),u("mask-right",[["mask-position","righ\
t"]]),u("mask-center",[["mask-position","center"]]),g("mask-position",{handle(v){if(v)return[x("mask-position",v)]}}),u("mask-repeat",[["mask-repeat","repeat"]]),u("mask-no-repeat",[["mask-repeat","no-repeat"]]),u("mask-repeat-x",[["mask-re\
peat","repeat-x"]]),u("mask-repeat-y",[["mask-repeat","repeat-y"]]),u("mask-repeat-round",[["mask-repeat","round"]]),u("mask-repeat-space",[["mask-repeat","space"]]),u("mask-clip-border",[["mask-clip","border-box"]]),u("mask-clip-padding",[
["mask-clip","padding-box"]]),u("mask-clip-content",[["mask-clip","content-box"]]),u("mask-clip-fill",[["mask-clip","fill-box"]]),u("mask-clip-stroke",[["mask-clip","stroke-box"]]),u("mask-clip-view",[["mask-clip","view-box"]]),u("mask-no-c\
lip",[["mask-clip","no-clip"]]),u("mask-origin-border",[["mask-origin","border-box"]]),u("mask-origin-padding",[["mask-origin","padding-box"]]),u("mask-origin-content",[["mask-origin","content-box"]]),u("mask-origin-fill",[["mask-origin","f\
ill-box"]]),u("mask-origin-stroke",[["mask-origin","stroke-box"]]),u("mask-origin-view",[["mask-origin","view-box"]]);let pe=()=>ht([se("--tw-mask-linear","linear-gradient(#fff, #fff)"),se("--tw-mask-radial","linear-gradient(#fff, #fff)"),se(
"--tw-mask-conic","linear-gradient(#fff, #fff)")]);function ye(v,R){f.functional(v,F=>{if(F.value){if(F.value.kind==="arbitrary"){let ae=F.value.value;switch(F.value.dataType??Ca(ae,["length","percentage","color"])){case"color":return ae=Ka(
ae,F.modifier,l),ae===null?void 0:R.color(ae);case"percentage":return F.modifier||!Ie(ae.slice(0,-1))?void 0:R.position(ae);default:return F.modifier?void 0:R.position(ae)}}{let ae=ho(F,l,["--background-color","--color"]);if(ae)return R.color(
ae)}{if(F.modifier)return;let ae=Ca(F.value.value,["number","percentage"]);if(!ae)return;switch(ae){case"number":return!l.resolve(null,["--spacing"])||!Vr(F.value.value)?void 0:R.position(`--spacing(${F.value.value})`);case"percentage":return Ie(
F.value.value.slice(0,-1))?R.position(F.value.value):void 0;default:return}}}}),d(v,()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--background-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},
(F,ae)=>`${ae*5}`)},{values:Array.from({length:21},(F,ae)=>`${ae*5}%`),valueThemeKeys:["--gradient-color-stop-positions"]}]),d(v,()=>[{values:Array.from({length:21},(F,ae)=>`${ae*5}%`)},{values:l.get(["--spacing"])?fm:[]},{values:["current",
"inherit","transparent"],valueThemeKeys:["--background-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},(F,ae)=>`${ae*5}`)}])}let be=()=>ht([se("--tw-mask-left","linear-gradient(#fff, #fff)"),se("--tw-mask-\
right","linear-gradient(#fff, #fff)"),se("--tw-mask-bottom","linear-gradient(#fff, #fff)"),se("--tw-mask-top","linear-gradient(#fff, #fff)")]);function he(v,R,F){ye(v,{color(ae){let $=[pe(),be(),x("mask-image","var(--tw-mask-linear), var(--\
tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-linear","var(--tw-mask-left), var(--tw-mask-right), var(--tw-mask-bottom), var(--tw-mask-top)")];for(let ue of["top","right","bottom","left"])F[ue]&&($.push(
x(`--tw-mask-${ue}`,`linear-gradient(to ${ue}, var(--tw-mask-${ue}-from-color) var(--tw-mask-${ue}-from-position), var(--tw-mask-${ue}-to-color) var(--tw-mask-${ue}-to-position))`)),$.push(ht([se(`--tw-mask-${ue}-from-position`,"0%"),se(`--\
tw-mask-${ue}-to-position`,"100%"),se(`--tw-mask-${ue}-from-color`,"black"),se(`--tw-mask-${ue}-to-color`,"transparent")])),$.push(x(`--tw-mask-${ue}-${R}-color`,ae)));return $},position(ae){let $=[pe(),be(),x("mask-image","var(--tw-mask-li\
near), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-linear","var(--tw-mask-left), var(--tw-mask-right), var(--tw-mask-bottom), var(--tw-mask-top)")];for(let ue of["top","right","bottom","left"])
F[ue]&&($.push(x(`--tw-mask-${ue}`,`linear-gradient(to ${ue}, var(--tw-mask-${ue}-from-color) var(--tw-mask-${ue}-from-position), var(--tw-mask-${ue}-to-color) var(--tw-mask-${ue}-to-position))`)),$.push(ht([se(`--tw-mask-${ue}-from-positio\
n`,"0%"),se(`--tw-mask-${ue}-to-position`,"100%"),se(`--tw-mask-${ue}-from-color`,"black"),se(`--tw-mask-${ue}-to-color`,"transparent")])),$.push(x(`--tw-mask-${ue}-${R}-position`,ae)));return $}})}he("mask-x-from","from",{top:!1,right:!0,bottom:!1,
left:!0}),he("mask-x-to","to",{top:!1,right:!0,bottom:!1,left:!0}),he("mask-y-from","from",{top:!0,right:!1,bottom:!0,left:!1}),he("mask-y-to","to",{top:!0,right:!1,bottom:!0,left:!1}),he("mask-t-from","from",{top:!0,right:!1,bottom:!1,left:!1}),
he("mask-t-to","to",{top:!0,right:!1,bottom:!1,left:!1}),he("mask-r-from","from",{top:!1,right:!0,bottom:!1,left:!1}),he("mask-r-to","to",{top:!1,right:!0,bottom:!1,left:!1}),he("mask-b-from","from",{top:!1,right:!1,bottom:!0,left:!1}),he("\
mask-b-to","to",{top:!1,right:!1,bottom:!0,left:!1}),he("mask-l-from","from",{top:!1,right:!1,bottom:!1,left:!0}),he("mask-l-to","to",{top:!1,right:!1,bottom:!1,left:!0});let ve=()=>ht([se("--tw-mask-linear-position","0deg"),se("--tw-mask-l\
inear-from-position","0%"),se("--tw-mask-linear-to-position","100%"),se("--tw-mask-linear-from-color","black"),se("--tw-mask-linear-to-color","transparent")]);g("mask-linear",{defaultValue:null,supportsNegative:!0,supportsFractions:!1,handleBareValue({
value:v}){if(!Ie(v))return null;let R=Number(v);return R===0?"0deg":R===1?"1deg":`calc(1deg * ${v})`},handleNegativeBareValue({value:v}){if(!Ie(v))return null;let R=Number(v);return R===0?"0deg":R===1?"-1deg":`calc(1deg * -${v})`},handle:v=>[
pe(),ve(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-linear","linear-gradient(var(--tw-mask-linear-stops, var(--tw-mask-linear-position)))"),x("--tw-mask\
-linear-position",v)]}),d("mask-linear",()=>[{supportsNegative:!0,values:["0","1","2","3","6","12","45","90","180"]}]),ye("mask-linear-from",{color:v=>[pe(),ve(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-co\
nic)"),x("mask-composite","intersect"),x("--tw-mask-linear-stops","var(--tw-mask-linear-position), var(--tw-mask-linear-from-color) var(--tw-mask-linear-from-position), var(--tw-mask-linear-to-color) var(--tw-mask-linear-to-position)"),x("-\
-tw-mask-linear","linear-gradient(var(--tw-mask-linear-stops))"),x("--tw-mask-linear-from-color",v)],position:v=>[pe(),ve(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),
x("--tw-mask-linear-stops","var(--tw-mask-linear-position), var(--tw-mask-linear-from-color) var(--tw-mask-linear-from-position), var(--tw-mask-linear-to-color) var(--tw-mask-linear-to-position)"),x("--tw-mask-linear","linear-gradient(var(-\
-tw-mask-linear-stops))"),x("--tw-mask-linear-from-position",v)]}),ye("mask-linear-to",{color:v=>[pe(),ve(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-li\
near-stops","var(--tw-mask-linear-position), var(--tw-mask-linear-from-color) var(--tw-mask-linear-from-position), var(--tw-mask-linear-to-color) var(--tw-mask-linear-to-position)"),x("--tw-mask-linear","linear-gradient(var(--tw-mask-linear\
-stops))"),x("--tw-mask-linear-to-color",v)],position:v=>[pe(),ve(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-linear-stops","var(--tw-mask-linear-positi\
on), var(--tw-mask-linear-from-color) var(--tw-mask-linear-from-position), var(--tw-mask-linear-to-color) var(--tw-mask-linear-to-position)"),x("--tw-mask-linear","linear-gradient(var(--tw-mask-linear-stops))"),x("--tw-mask-linear-to-positi\
on",v)]});let et=()=>ht([se("--tw-mask-radial-from-position","0%"),se("--tw-mask-radial-to-position","100%"),se("--tw-mask-radial-from-color","black"),se("--tw-mask-radial-to-color","transparent"),se("--tw-mask-radial-shape","ellipse"),se("\
--tw-mask-radial-size","farthest-corner"),se("--tw-mask-radial-position","center")]);u("mask-circle",[["--tw-mask-radial-shape","circle"]]),u("mask-ellipse",[["--tw-mask-radial-shape","ellipse"]]),u("mask-radial-closest-side",[["--tw-mask-r\
adial-size","closest-side"]]),u("mask-radial-farthest-side",[["--tw-mask-radial-size","farthest-side"]]),u("mask-radial-closest-corner",[["--tw-mask-radial-size","closest-corner"]]),u("mask-radial-farthest-corner",[["--tw-mask-radial-size",
"farthest-corner"]]),u("mask-radial-at-top",[["--tw-mask-radial-position","top"]]),u("mask-radial-at-top-left",[["--tw-mask-radial-position","top left"]]),u("mask-radial-at-top-right",[["--tw-mask-radial-position","top right"]]),u("mask-rad\
ial-at-bottom",[["--tw-mask-radial-position","bottom"]]),u("mask-radial-at-bottom-left",[["--tw-mask-radial-position","bottom left"]]),u("mask-radial-at-bottom-right",[["--tw-mask-radial-position","bottom right"]]),u("mask-radial-at-left",[
["--tw-mask-radial-position","left"]]),u("mask-radial-at-right",[["--tw-mask-radial-position","right"]]),u("mask-radial-at-center",[["--tw-mask-radial-position","center"]]),g("mask-radial-at",{defaultValue:null,supportsNegative:!1,supportsFractions:!1,
handle:v=>[x("--tw-mask-radial-position",v)]}),g("mask-radial",{defaultValue:null,supportsNegative:!1,supportsFractions:!1,handle:v=>[pe(),et(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-com\
posite","intersect"),x("--tw-mask-radial","radial-gradient(var(--tw-mask-radial-stops, var(--tw-mask-radial-size)))"),x("--tw-mask-radial-size",v)]}),ye("mask-radial-from",{color:v=>[pe(),et(),x("mask-image","var(--tw-mask-linear), var(--tw\
-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-radial-stops","var(--tw-mask-radial-shape) var(--tw-mask-radial-size) at var(--tw-mask-radial-position), var(--tw-mask-radial-from-color) var(--tw-mask-radia\
l-from-position), var(--tw-mask-radial-to-color) var(--tw-mask-radial-to-position)"),x("--tw-mask-radial","radial-gradient(var(--tw-mask-radial-stops))"),x("--tw-mask-radial-from-color",v)],position:v=>[pe(),et(),x("mask-image","var(--tw-ma\
sk-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-radial-stops","var(--tw-mask-radial-shape) var(--tw-mask-radial-size) at var(--tw-mask-radial-position), var(--tw-mask-radial-from-color)\
 var(--tw-mask-radial-from-position), var(--tw-mask-radial-to-color) var(--tw-mask-radial-to-position)"),x("--tw-mask-radial","radial-gradient(var(--tw-mask-radial-stops))"),x("--tw-mask-radial-from-position",v)]}),ye("mask-radial-to",{color:v=>[
pe(),et(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-radial-stops","var(--tw-mask-radial-shape) var(--tw-mask-radial-size) at var(--tw-mask-radial-positi\
on), var(--tw-mask-radial-from-color) var(--tw-mask-radial-from-position), var(--tw-mask-radial-to-color) var(--tw-mask-radial-to-position)"),x("--tw-mask-radial","radial-gradient(var(--tw-mask-radial-stops))"),x("--tw-mask-radial-to-color",
v)],position:v=>[pe(),et(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-radial-stops","var(--tw-mask-radial-shape) var(--tw-mask-radial-size) at var(--tw-m\
ask-radial-position), var(--tw-mask-radial-from-color) var(--tw-mask-radial-from-position), var(--tw-mask-radial-to-color) var(--tw-mask-radial-to-position)"),x("--tw-mask-radial","radial-gradient(var(--tw-mask-radial-stops))"),x("--tw-mask\
-radial-to-position",v)]});let nt=()=>ht([se("--tw-mask-conic-position","0deg"),se("--tw-mask-conic-from-position","0%"),se("--tw-mask-conic-to-position","100%"),se("--tw-mask-conic-from-color","black"),se("--tw-mask-conic-to-color","transp\
arent")]);g("mask-conic",{defaultValue:null,supportsNegative:!0,supportsFractions:!1,handleBareValue({value:v}){if(!Ie(v))return null;let R=Number(v);return R===0?"0deg":R===1?"1deg":`calc(1deg * ${v})`},handleNegativeBareValue({value:v}){if(!Ie(
v))return null;let R=Number(v);return R===0?"0deg":R===1?"-1deg":`calc(1deg * -${v})`},handle:v=>[pe(),nt(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-co\
nic","conic-gradient(var(--tw-mask-conic-stops, var(--tw-mask-conic-position)))"),x("--tw-mask-conic-position",v)]}),d("mask-conic",()=>[{supportsNegative:!0,values:["0","1","2","3","6","12","45","90","180"]}]),ye("mask-conic-from",{color:v=>[
pe(),nt(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-conic-stops","from var(--tw-mask-conic-position), var(--tw-mask-conic-from-color) var(--tw-mask-coni\
c-from-position), var(--tw-mask-conic-to-color) var(--tw-mask-conic-to-position)"),x("--tw-mask-conic","conic-gradient(var(--tw-mask-conic-stops))"),x("--tw-mask-conic-from-color",v)],position:v=>[pe(),nt(),x("mask-image","var(--tw-mask-lin\
ear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-conic-stops","from var(--tw-mask-conic-position), var(--tw-mask-conic-from-color) var(--tw-mask-conic-from-position), var(--tw-mask-conic-to-co\
lor) var(--tw-mask-conic-to-position)"),x("--tw-mask-conic","conic-gradient(var(--tw-mask-conic-stops))"),x("--tw-mask-conic-from-position",v)]}),ye("mask-conic-to",{color:v=>[pe(),nt(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-r\
adial), var(--tw-mask-conic)"),x("mask-composite","intersect"),x("--tw-mask-conic-stops","from var(--tw-mask-conic-position), var(--tw-mask-conic-from-color) var(--tw-mask-conic-from-position), var(--tw-mask-conic-to-color) var(--tw-mask-co\
nic-to-position)"),x("--tw-mask-conic","conic-gradient(var(--tw-mask-conic-stops))"),x("--tw-mask-conic-to-color",v)],position:v=>[pe(),nt(),x("mask-image","var(--tw-mask-linear), var(--tw-mask-radial), var(--tw-mask-conic)"),x("mask-compos\
ite","intersect"),x("--tw-mask-conic-stops","from var(--tw-mask-conic-position), var(--tw-mask-conic-from-color) var(--tw-mask-conic-from-position), var(--tw-mask-conic-to-color) var(--tw-mask-conic-to-position)"),x("--tw-mask-conic","conic\
-gradient(var(--tw-mask-conic-stops))"),x("--tw-mask-conic-to-position",v)]}),u("box-decoration-slice",[["-webkit-box-decoration-break","slice"],["box-decoration-break","slice"]]),u("box-decoration-clone",[["-webkit-box-decoration-break","c\
lone"],["box-decoration-break","clone"]]),u("bg-clip-text",[["background-clip","text"]]),u("bg-clip-border",[["background-clip","border-box"]]),u("bg-clip-padding",[["background-clip","padding-box"]]),u("bg-clip-content",[["background-clip",
"content-box"]]),u("bg-origin-border",[["background-origin","border-box"]]),u("bg-origin-padding",[["background-origin","padding-box"]]),u("bg-origin-content",[["background-origin","content-box"]]);for(let v of["normal","multiply","screen",
"overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"])u(`bg-blend-${v}`,[["background-blend-mode",v]]),u(`mix-blend-${v}`,[["mix-blend-mode",v]]);
u("mix-blend-plus-darker",[["mix-blend-mode","plus-darker"]]),u("mix-blend-plus-lighter",[["mix-blend-mode","plus-lighter"]]),u("fill-none",[["fill","none"]]),f.functional("fill",v=>{if(!v.value)return;if(v.value.kind==="arbitrary"){let F=Ka(
v.value.value,v.modifier,l);return F===null?void 0:[x("fill",F)]}let R=ho(v,l,["--fill","--color"]);if(R)return[x("fill",R)]}),d("fill",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--fill","--color"],modifierThemeKeys:[
"--opacity"],modifiers:Array.from({length:21},(v,R)=>`${R*5}`)}]),u("stroke-none",[["stroke","none"]]),f.functional("stroke",v=>{if(v.value){if(v.value.kind==="arbitrary"){let R=v.value.value;switch(v.value.dataType??Ca(R,["color","number",
"length","percentage"])){case"number":case"length":case"percentage":return v.modifier?void 0:[x("stroke-width",R)];default:return R=Ka(v.value.value,v.modifier,l),R===null?void 0:[x("stroke",R)]}}{let R=ho(v,l,["--stroke","--color"]);if(R)return[
x("stroke",R)]}{if(v.modifier)return;let R=l.resolve(v.value.value,["--stroke-width"]);if(R)return[x("stroke-width",R)];if(Ie(v.value.value))return[x("stroke-width",v.value.value)]}}}),d("stroke",()=>[{values:["current","inherit","transpare\
nt"],valueThemeKeys:["--stroke","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},(v,R)=>`${R*5}`)},{values:["0","1","2","3"],valueThemeKeys:["--stroke-width"]}]),u("object-contain",[["object-fit","contain"]]),u("o\
bject-cover",[["object-fit","cover"]]),u("object-fill",[["object-fit","fill"]]),u("object-none",[["object-fit","none"]]),u("object-scale-down",[["object-fit","scale-down"]]),g("object",{themeKeys:["--object-position"],handle:v=>[x("object-p\
osition",v)],staticValues:{top:[x("object-position","top")],"top-left":[x("object-position","left top")],"top-right":[x("object-position","right top")],bottom:[x("object-position","bottom")],"bottom-left":[x("object-position","left bottom")],
"bottom-right":[x("object-position","right bottom")],left:[x("object-position","left")],right:[x("object-position","right")],center:[x("object-position","center")]}});for(let[v,R]of[["p","padding"],["px","padding-inline"],["py","padding-blo\
ck"],["ps","padding-inline-start"],["pe","padding-inline-end"],["pbs","padding-block-start"],["pbe","padding-block-end"],["pt","padding-top"],["pr","padding-right"],["pb","padding-bottom"],["pl","padding-left"]])y(v,["--padding","--spacing"],
F=>[x(R,F)]);u("text-left",[["text-align","left"]]),u("text-center",[["text-align","center"]]),u("text-right",[["text-align","right"]]),u("text-justify",[["text-align","justify"]]),u("text-start",[["text-align","start"]]),u("text-end",[["te\
xt-align","end"]]),y("indent",["--text-indent","--spacing"],v=>[x("text-indent",v)],{supportsNegative:!0}),u("align-baseline",[["vertical-align","baseline"]]),u("align-top",[["vertical-align","top"]]),u("align-middle",[["vertical-align","mi\
ddle"]]),u("align-bottom",[["vertical-align","bottom"]]),u("align-text-top",[["vertical-align","text-top"]]),u("align-text-bottom",[["vertical-align","text-bottom"]]),u("align-sub",[["vertical-align","sub"]]),u("align-super",[["vertical-ali\
gn","super"]]),g("align",{themeKeys:[],handle:v=>[x("vertical-align",v)]}),f.functional("font",v=>{if(!(!v.value||v.modifier)){if(v.value.kind==="arbitrary"){let R=v.value.value;switch(v.value.dataType??Ca(R,["number","generic-name","family\
-name"])){case"generic-name":case"family-name":return[x("font-family",R)];default:return[ht([se("--tw-font-weight")]),x("--tw-font-weight",R),x("font-weight",R)]}}{let R=l.resolveWith(v.value.value,["--font"],["--font-feature-settings","--f\
ont-variation-settings"]);if(R){let[F,ae={}]=R;return[x("font-family",F),x("font-feature-settings",ae["--font-feature-settings"]),x("font-variation-settings",ae["--font-variation-settings"])]}}{let R=l.resolve(v.value.value,["--font-weight"]);
if(R)return[ht([se("--tw-font-weight")]),x("--tw-font-weight",R),x("font-weight",R)]}}}),d("font",()=>[{values:[],valueThemeKeys:["--font"]},{values:[],valueThemeKeys:["--font-weight"]}]),g("font-features",{themeKeys:[],handle:v=>[x("font-f\
eature-settings",v)]}),u("uppercase",[["text-transform","uppercase"]]),u("lowercase",[["text-transform","lowercase"]]),u("capitalize",[["text-transform","capitalize"]]),u("normal-case",[["text-transform","none"]]),u("italic",[["font-style",
"italic"]]),u("not-italic",[["font-style","normal"]]),u("underline",[["text-decoration-line","underline"]]),u("overline",[["text-decoration-line","overline"]]),u("line-through",[["text-decoration-line","line-through"]]),u("no-underline",[["\
text-decoration-line","none"]]),u("font-stretch-normal",[["font-stretch","normal"]]),u("font-stretch-ultra-condensed",[["font-stretch","ultra-condensed"]]),u("font-stretch-extra-condensed",[["font-stretch","extra-condensed"]]),u("font-stret\
ch-condensed",[["font-stretch","condensed"]]),u("font-stretch-semi-condensed",[["font-stretch","semi-condensed"]]),u("font-stretch-semi-expanded",[["font-stretch","semi-expanded"]]),u("font-stretch-expanded",[["font-stretch","expanded"]]),u(
"font-stretch-extra-expanded",[["font-stretch","extra-expanded"]]),u("font-stretch-ultra-expanded",[["font-stretch","ultra-expanded"]]),g("font-stretch",{handleBareValue:({value:v})=>{if(!v.endsWith("%"))return null;let R=Number(v.slice(0,-1));
return!Ie(R)||Number.isNaN(R)||R<50||R>200?null:v},handle:v=>[x("font-stretch",v)]}),d("font-stretch",()=>[{values:["50%","75%","90%","95%","100%","105%","110%","125%","150%","200%"]}]),C("placeholder",{themeKeys:["--placeholder-color","--c\
olor"],handle:v=>[qt("&::placeholder",[x("--tw-sort","placeholder-color"),x("color",v)])]}),u("decoration-solid",[["text-decoration-style","solid"]]),u("decoration-double",[["text-decoration-style","double"]]),u("decoration-dotted",[["text-\
decoration-style","dotted"]]),u("decoration-dashed",[["text-decoration-style","dashed"]]),u("decoration-wavy",[["text-decoration-style","wavy"]]),u("decoration-auto",[["text-decoration-thickness","auto"]]),u("decoration-from-font",[["text-d\
ecoration-thickness","from-font"]]),f.functional("decoration",v=>{if(v.value){if(v.value.kind==="arbitrary"){let R=v.value.value;switch(v.value.dataType??Ca(R,["color","length","percentage"])){case"length":case"percentage":return v.modifier?
void 0:[x("text-decoration-thickness",R)];default:return R=Ka(R,v.modifier,l),R===null?void 0:[x("text-decoration-color",R)]}}{let R=l.resolve(v.value.value,["--text-decoration-thickness"]);if(R)return v.modifier?void 0:[x("text-decoration-\
thickness",R)];if(Ie(v.value.value))return v.modifier?void 0:[x("text-decoration-thickness",`${v.value.value}px`)]}{let R=ho(v,l,["--text-decoration-color","--color"]);if(R)return[x("text-decoration-color",R)]}}}),d("decoration",()=>[{values:[
"current","inherit","transparent"],valueThemeKeys:["--text-decoration-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},(v,R)=>`${R*5}`)},{values:["0","1","2"],valueThemeKeys:["--text-decoration-thickness"]}]),
g("animate",{themeKeys:["--animate"],handle:v=>[x("animation",v)],staticValues:{none:[x("animation","none")]}});{let v=["var(--tw-blur, )","var(--tw-brightness, )","var(--tw-contrast, )","var(--tw-grayscale, )","var(--tw-hue-rotate, )","var\
(--tw-invert, )","var(--tw-saturate, )","var(--tw-sepia, )","var(--tw-drop-shadow, )"].join(" "),R=["var(--tw-backdrop-blur, )","var(--tw-backdrop-brightness, )","var(--tw-backdrop-contrast, )","var(--tw-backdrop-grayscale, )","var(--tw-bac\
kdrop-hue-rotate, )","var(--tw-backdrop-invert, )","var(--tw-backdrop-opacity, )","var(--tw-backdrop-saturate, )","var(--tw-backdrop-sepia, )"].join(" "),F=()=>ht([se("--tw-blur"),se("--tw-brightness"),se("--tw-contrast"),se("--tw-grayscale"),
se("--tw-hue-rotate"),se("--tw-invert"),se("--tw-opacity"),se("--tw-saturate"),se("--tw-sepia"),se("--tw-drop-shadow"),se("--tw-drop-shadow-color"),se("--tw-drop-shadow-alpha","100%","<percentage>"),se("--tw-drop-shadow-size")]),ae=()=>ht([
se("--tw-backdrop-blur"),se("--tw-backdrop-brightness"),se("--tw-backdrop-contrast"),se("--tw-backdrop-grayscale"),se("--tw-backdrop-hue-rotate"),se("--tw-backdrop-invert"),se("--tw-backdrop-opacity"),se("--tw-backdrop-saturate"),se("--tw-b\
ackdrop-sepia")]);f.functional("filter",$=>{if(!$.modifier){if($.value===null)return[F(),x("filter",v)];if($.value.kind==="arbitrary")return[x("filter",$.value.value)];if($.value.value==="none")return[x("filter","none")]}}),f.functional("ba\
ckdrop-filter",$=>{if(!$.modifier){if($.value===null)return[ae(),x("-webkit-backdrop-filter",R),x("backdrop-filter",R)];if($.value.kind==="arbitrary")return[x("-webkit-backdrop-filter",$.value.value),x("backdrop-filter",$.value.value)];if($.
value.value==="none")return[x("-webkit-backdrop-filter","none"),x("backdrop-filter","none")]}}),g("blur",{themeKeys:["--blur"],handle:$=>[F(),x("--tw-blur",`blur(${$})`),x("filter",v)],staticValues:{none:[F(),x("--tw-blur"," "),x("filter",v)]}}),
g("backdrop-blur",{themeKeys:["--backdrop-blur","--blur"],handle:$=>[ae(),x("--tw-backdrop-blur",`blur(${$})`),x("-webkit-backdrop-filter",R),x("backdrop-filter",R)],staticValues:{none:[ae(),x("--tw-backdrop-blur"," "),x("-webkit-backdrop-f\
ilter",R),x("backdrop-filter",R)]}}),g("brightness",{themeKeys:["--brightness"],handleBareValue:({value:$})=>Ie($)?`${$}%`:null,handle:$=>[F(),x("--tw-brightness",`brightness(${$})`),x("filter",v)]}),g("backdrop-brightness",{themeKeys:["--b\
ackdrop-brightness","--brightness"],handleBareValue:({value:$})=>Ie($)?`${$}%`:null,handle:$=>[ae(),x("--tw-backdrop-brightness",`brightness(${$})`),x("-webkit-backdrop-filter",R),x("backdrop-filter",R)]}),d("brightness",()=>[{values:["0","\
50","75","90","95","100","105","110","125","150","200"],valueThemeKeys:["--brightness"]}]),d("backdrop-brightness",()=>[{values:["0","50","75","90","95","100","105","110","125","150","200"],valueThemeKeys:["--backdrop-brightness","--brightn\
ess"]}]),g("contrast",{themeKeys:["--contrast"],handleBareValue:({value:$})=>Ie($)?`${$}%`:null,handle:$=>[F(),x("--tw-contrast",`contrast(${$})`),x("filter",v)]}),g("backdrop-contrast",{themeKeys:["--backdrop-contrast","--contrast"],handleBareValue:({
value:$})=>Ie($)?`${$}%`:null,handle:$=>[ae(),x("--tw-backdrop-contrast",`contrast(${$})`),x("-webkit-backdrop-filter",R),x("backdrop-filter",R)]}),d("contrast",()=>[{values:["0","50","75","100","125","150","200"],valueThemeKeys:["--contras\
t"]}]),d("backdrop-contrast",()=>[{values:["0","50","75","100","125","150","200"],valueThemeKeys:["--backdrop-contrast","--contrast"]}]),g("grayscale",{themeKeys:["--grayscale"],handleBareValue:({value:$})=>Ie($)?`${$}%`:null,defaultValue:"\
100%",handle:$=>[F(),x("--tw-grayscale",`grayscale(${$})`),x("filter",v)]}),g("backdrop-grayscale",{themeKeys:["--backdrop-grayscale","--grayscale"],handleBareValue:({value:$})=>Ie($)?`${$}%`:null,defaultValue:"100%",handle:$=>[ae(),x("--tw\
-backdrop-grayscale",`grayscale(${$})`),x("-webkit-backdrop-filter",R),x("backdrop-filter",R)]}),d("grayscale",()=>[{values:["0","25","50","75","100"],valueThemeKeys:["--grayscale"],hasDefaultValue:!0}]),d("backdrop-grayscale",()=>[{values:[
"0","25","50","75","100"],valueThemeKeys:["--backdrop-grayscale","--grayscale"],hasDefaultValue:!0}]),g("hue-rotate",{supportsNegative:!0,themeKeys:["--hue-rotate"],handleBareValue:({value:$})=>Ie($)?`${$}deg`:null,handle:$=>[F(),x("--tw-hu\
e-rotate",`hue-rotate(${$})`),x("filter",v)]}),g("backdrop-hue-rotate",{supportsNegative:!0,themeKeys:["--backdrop-hue-rotate","--hue-rotate"],handleBareValue:({value:$})=>Ie($)?`${$}deg`:null,handle:$=>[ae(),x("--tw-backdrop-hue-rotate",`h\
ue-rotate(${$})`),x("-webkit-backdrop-filter",R),x("backdrop-filter",R)]}),d("hue-rotate",()=>[{values:["0","15","30","60","90","180"],valueThemeKeys:["--hue-rotate"]}]),d("backdrop-hue-rotate",()=>[{values:["0","15","30","60","90","180"],valueThemeKeys:[
"--backdrop-hue-rotate","--hue-rotate"]}]),g("invert",{themeKeys:["--invert"],handleBareValue:({value:$})=>Ie($)?`${$}%`:null,defaultValue:"100%",handle:$=>[F(),x("--tw-invert",`invert(${$})`),x("filter",v)]}),g("backdrop-invert",{themeKeys:[
"--backdrop-invert","--invert"],handleBareValue:({value:$})=>Ie($)?`${$}%`:null,defaultValue:"100%",handle:$=>[ae(),x("--tw-backdrop-invert",`invert(${$})`),x("-webkit-backdrop-filter",R),x("backdrop-filter",R)]}),d("invert",()=>[{values:["\
0","25","50","75","100"],valueThemeKeys:["--invert"],hasDefaultValue:!0}]),d("backdrop-invert",()=>[{values:["0","25","50","75","100"],valueThemeKeys:["--backdrop-invert","--invert"],hasDefaultValue:!0}]),g("saturate",{themeKeys:["--saturat\
e"],handleBareValue:({value:$})=>Ie($)?`${$}%`:null,handle:$=>[F(),x("--tw-saturate",`saturate(${$})`),x("filter",v)]}),g("backdrop-saturate",{themeKeys:["--backdrop-saturate","--saturate"],handleBareValue:({value:$})=>Ie($)?`${$}%`:null,handle:$=>[
ae(),x("--tw-backdrop-saturate",`saturate(${$})`),x("-webkit-backdrop-filter",R),x("backdrop-filter",R)]}),d("saturate",()=>[{values:["0","50","100","150","200"],valueThemeKeys:["--saturate"]}]),d("backdrop-saturate",()=>[{values:["0","50",
"100","150","200"],valueThemeKeys:["--backdrop-saturate","--saturate"]}]),g("sepia",{themeKeys:["--sepia"],handleBareValue:({value:$})=>Ie($)?`${$}%`:null,defaultValue:"100%",handle:$=>[F(),x("--tw-sepia",`sepia(${$})`),x("filter",v)]}),g("\
backdrop-sepia",{themeKeys:["--backdrop-sepia","--sepia"],handleBareValue:({value:$})=>Ie($)?`${$}%`:null,defaultValue:"100%",handle:$=>[ae(),x("--tw-backdrop-sepia",`sepia(${$})`),x("-webkit-backdrop-filter",R),x("backdrop-filter",R)]}),d(
"sepia",()=>[{values:["0","50","100"],valueThemeKeys:["--sepia"],hasDefaultValue:!0}]),d("backdrop-sepia",()=>[{values:["0","50","100"],valueThemeKeys:["--backdrop-sepia","--sepia"],hasDefaultValue:!0}]),u("drop-shadow-none",[F,["--tw-drop-\
shadow"," "],["filter",v]]),f.functional("drop-shadow",$=>{let ue;if($.modifier&&($.modifier.kind==="arbitrary"?ue=$.modifier.value:hi($.modifier.value)&&(ue=`${$.modifier.value}%`)),!$.value){let Me=l.get(["--drop-shadow"]),fe=l.resolve(null,
["--drop-shadow"]);return Me===null||fe===null||$.modifier&&!ue?void 0:[F(),x("--tw-drop-shadow-alpha",ue),...dm("--tw-drop-shadow-size",Me,ue,ge=>`var(--tw-drop-shadow-color, ${ge})`),x("--tw-drop-shadow",at(fe,",").map(ge=>`drop-shadow(${ge}\
)`).join(" ")),x("filter",v)]}if($.value.kind==="arbitrary"){let Me=$.value.value;return($.value.dataType??Ca(Me,["color"]))==="color"?(Me=Ka(Me,$.modifier,l),Me===null?void 0:[F(),x("--tw-drop-shadow-color",mo(Me,"var(--tw-drop-shadow-alph\
a)")),x("--tw-drop-shadow","var(--tw-drop-shadow-size)")]):$.modifier&&!ue?void 0:[F(),x("--tw-drop-shadow-alpha",ue),...dm("--tw-drop-shadow-size",Me,ue,fe=>`var(--tw-drop-shadow-color, ${fe})`),x("--tw-drop-shadow","var(--tw-drop-shadow-s\
ize)"),x("filter",v)]}{let Me=l.get([`--drop-shadow-${$.value.value}`]),fe=l.resolve($.value.value,["--drop-shadow"]);if(Me&&fe)return $.modifier&&!ue?void 0:ue?[F(),x("--tw-drop-shadow-alpha",ue),...dm("--tw-drop-shadow-size",Me,ue,ge=>`va\
r(--tw-drop-shadow-color, ${ge})`),x("--tw-drop-shadow","var(--tw-drop-shadow-size)"),x("filter",v)]:[F(),x("--tw-drop-shadow-alpha",ue),...dm("--tw-drop-shadow-size",Me,ue,ge=>`var(--tw-drop-shadow-color, ${ge})`),x("--tw-drop-shadow",at(fe,
",").map(ge=>`drop-shadow(${ge})`).join(" ")),x("filter",v)]}{let Me=ho($,l,["--drop-shadow-color","--color"]);if(Me)return Me==="inherit"?[F(),x("--tw-drop-shadow-color","inherit"),x("--tw-drop-shadow","var(--tw-drop-shadow-size)")]:[F(),x(
"--tw-drop-shadow-color",mo(Me,"var(--tw-drop-shadow-alpha)")),x("--tw-drop-shadow","var(--tw-drop-shadow-size)")]}}),d("drop-shadow",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--drop-shadow-color","--color"],modifierThemeKeys:[
"--opacity"],modifiers:Array.from({length:21},($,ue)=>`${ue*5}`)},{valueThemeKeys:["--drop-shadow"]}]),g("backdrop-opacity",{themeKeys:["--backdrop-opacity","--opacity"],handleBareValue:({value:$})=>hi($)?`${$}%`:null,handle:$=>[ae(),x("--t\
w-backdrop-opacity",`opacity(${$})`),x("-webkit-backdrop-filter",R),x("backdrop-filter",R)]}),d("backdrop-opacity",()=>[{values:Array.from({length:21},($,ue)=>`${ue*5}`),valueThemeKeys:["--backdrop-opacity","--opacity"]}])}{let v=`var(--tw-\
ease, ${l.resolve(null,["--default-transition-timing-function"])??"ease"})`,R=`var(--tw-duration, ${l.resolve(null,["--default-transition-duration"])??"0s"})`;g("transition",{defaultValue:"color, background-color, border-color, outline-colo\
r, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to, opacity, box-shadow, transform, translate, scale, rotate, filter, -webkit-backdrop-filter, backdrop-filter, display, content-visibility, overla\
y, pointer-events",themeKeys:["--transition-property"],handle:F=>[x("transition-property",F),x("transition-timing-function",v),x("transition-duration",R)],staticValues:{none:[x("transition-property","none")],all:[x("transition-property","al\
l"),x("transition-timing-function",v),x("transition-duration",R)],colors:[x("transition-property","color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradie\
nt-to"),x("transition-timing-function",v),x("transition-duration",R)],opacity:[x("transition-property","opacity"),x("transition-timing-function",v),x("transition-duration",R)],shadow:[x("transition-property","box-shadow"),x("transition-timi\
ng-function",v),x("transition-duration",R)],transform:[x("transition-property","transform, translate, scale, rotate"),x("transition-timing-function",v),x("transition-duration",R)]}}),u("transition-discrete",[["transition-behavior","allow-di\
screte"]]),u("transition-normal",[["transition-behavior","normal"]]),g("delay",{handleBareValue:({value:F})=>Ie(F)?`${F}ms`:null,themeKeys:["--transition-delay"],handle:F=>[x("transition-delay",F)]});{let F=()=>ht([se("--tw-duration")]);u("\
duration-initial",[F,["--tw-duration","initial"]]),f.functional("duration",ae=>{if(ae.modifier||!ae.value)return;let $=null;if(ae.value.kind==="arbitrary"?$=ae.value.value:($=l.resolve(ae.value.fraction??ae.value.value,["--transition-durati\
on"]),$===null&&Ie(ae.value.value)&&($=`${ae.value.value}ms`)),$!==null)return[F(),x("--tw-duration",$),x("transition-duration",$)]})}d("delay",()=>[{values:["75","100","150","200","300","500","700","1000"],valueThemeKeys:["--transition-del\
ay"]}]),d("duration",()=>[{values:["75","100","150","200","300","500","700","1000"],valueThemeKeys:["--transition-duration"]}])}{let v=()=>ht([se("--tw-ease")]);g("ease",{themeKeys:["--ease"],handle:R=>[v(),x("--tw-ease",R),x("transition-ti\
ming-function",R)],staticValues:{initial:[v(),x("--tw-ease","initial")],linear:[v(),x("--tw-ease","linear"),x("transition-timing-function","linear")]}})}u("will-change-auto",[["will-change","auto"]]),u("will-change-scroll",[["will-change","\
scroll-position"]]),u("will-change-contents",[["will-change","contents"]]),u("will-change-transform",[["will-change","transform"]]),g("will-change",{themeKeys:[],handle:v=>[x("will-change",v)]}),u("content-none",[["--tw-content","none"],["c\
ontent","none"]]),g("content",{themeKeys:["--content"],handle:v=>[ht([se("--tw-content",'""')]),x("--tw-content",v),x("content","var(--tw-content)")]});{let v="var(--tw-contain-size, ) var(--tw-contain-layout, ) var(--tw-contain-paint, ) va\
r(--tw-contain-style, )",R=()=>ht([se("--tw-contain-size"),se("--tw-contain-layout"),se("--tw-contain-paint"),se("--tw-contain-style")]);u("contain-none",[["contain","none"]]),u("contain-content",[["contain","content"]]),u("contain-strict",
[["contain","strict"]]),u("contain-size",[R,["--tw-contain-size","size"],["contain",v]]),u("contain-inline-size",[R,["--tw-contain-size","inline-size"],["contain",v]]),u("contain-layout",[R,["--tw-contain-layout","layout"],["contain",v]]),u(
"contain-paint",[R,["--tw-contain-paint","paint"],["contain",v]]),u("contain-style",[R,["--tw-contain-style","style"],["contain",v]]),g("contain",{themeKeys:[],handle:F=>[x("contain",F)]})}u("forced-color-adjust-none",[["forced-color-adjust",
"none"]]),u("forced-color-adjust-auto",[["forced-color-adjust","auto"]]),y("leading",["--leading","--spacing"],v=>[ht([se("--tw-leading")]),x("--tw-leading",v),x("line-height",v)],{staticValues:{none:[ht([se("--tw-leading")]),x("--tw-leadin\
g","1"),x("line-height","1")]}}),g("tracking",{supportsNegative:!0,themeKeys:["--tracking"],handle:v=>[ht([se("--tw-tracking")]),x("--tw-tracking",v),x("letter-spacing",v)]}),u("antialiased",[["-webkit-font-smoothing","antialiased"],["-moz-\
osx-font-smoothing","grayscale"]]),u("subpixel-antialiased",[["-webkit-font-smoothing","auto"],["-moz-osx-font-smoothing","auto"]]);{let v="var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) \
var(--tw-numeric-fraction, )",R=()=>ht([se("--tw-ordinal"),se("--tw-slashed-zero"),se("--tw-numeric-figure"),se("--tw-numeric-spacing"),se("--tw-numeric-fraction")]);u("normal-nums",[["font-variant-numeric","normal"]]),u("ordinal",[R,["--tw\
-ordinal","ordinal"],["font-variant-numeric",v]]),u("slashed-zero",[R,["--tw-slashed-zero","slashed-zero"],["font-variant-numeric",v]]),u("lining-nums",[R,["--tw-numeric-figure","lining-nums"],["font-variant-numeric",v]]),u("oldstyle-nums",
[R,["--tw-numeric-figure","oldstyle-nums"],["font-variant-numeric",v]]),u("proportional-nums",[R,["--tw-numeric-spacing","proportional-nums"],["font-variant-numeric",v]]),u("tabular-nums",[R,["--tw-numeric-spacing","tabular-nums"],["font-va\
riant-numeric",v]]),u("diagonal-fractions",[R,["--tw-numeric-fraction","diagonal-fractions"],["font-variant-numeric",v]]),u("stacked-fractions",[R,["--tw-numeric-fraction","stacked-fractions"],["font-variant-numeric",v]])}{let v=()=>ht([se(
"--tw-outline-style","solid")]);f.static("outline-hidden",()=>[x("--tw-outline-style","none"),x("outline-style","none"),Mt("@media","(forced-colors: active)",[x("outline","2px solid transparent"),x("outline-offset","2px")])]),u("outline-non\
e",[["--tw-outline-style","none"],["outline-style","none"]]),u("outline-solid",[["--tw-outline-style","solid"],["outline-style","solid"]]),u("outline-dashed",[["--tw-outline-style","dashed"],["outline-style","dashed"]]),u("outline-dotted",[
["--tw-outline-style","dotted"],["outline-style","dotted"]]),u("outline-double",[["--tw-outline-style","double"],["outline-style","double"]]),f.functional("outline",R=>{if(R.value===null){if(R.modifier)return;let F=l.get(["--default-outline\
-width"])??"1px";return[v(),x("outline-style","var(--tw-outline-style)"),x("outline-width",F)]}if(R.value.kind==="arbitrary"){let F=R.value.value;switch(R.value.dataType??Ca(F,["color","length","number","percentage"])){case"length":case"num\
ber":case"percentage":return R.modifier?void 0:[v(),x("outline-style","var(--tw-outline-style)"),x("outline-width",F)];default:return F=Ka(F,R.modifier,l),F===null?void 0:[x("outline-color",F)]}}{let F=ho(R,l,["--outline-color","--color"]);
if(F)return[x("outline-color",F)]}{if(R.modifier)return;let F=l.resolve(R.value.value,["--outline-width"]);if(F)return[v(),x("outline-style","var(--tw-outline-style)"),x("outline-width",F)];if(Ie(R.value.value))return[v(),x("outline-style",
"var(--tw-outline-style)"),x("outline-width",`${R.value.value}px`)]}}),d("outline",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--outline-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},
(R,F)=>`${F*5}`),hasDefaultValue:!0},{values:["0","1","2","4","8"],valueThemeKeys:["--outline-width"]}]),g("outline-offset",{supportsNegative:!0,themeKeys:["--outline-offset"],handleBareValue:({value:R})=>Ie(R)?`${R}px`:null,handle:R=>[x("o\
utline-offset",R)]}),d("outline-offset",()=>[{supportsNegative:!0,values:["0","1","2","4","8"],valueThemeKeys:["--outline-offset"]}])}g("opacity",{themeKeys:["--opacity"],handleBareValue:({value:v})=>hi(v)?`${v}%`:null,handle:v=>[x("opacity",
v)]}),d("opacity",()=>[{values:Array.from({length:21},(v,R)=>`${R*5}`),valueThemeKeys:["--opacity"]}]),g("underline-offset",{supportsNegative:!0,themeKeys:["--text-underline-offset"],handleBareValue:({value:v})=>Ie(v)?`${v}px`:null,handle:v=>[
x("text-underline-offset",v)],staticValues:{auto:[x("text-underline-offset","auto")]}}),d("underline-offset",()=>[{supportsNegative:!0,values:["0","1","2","4","8"],valueThemeKeys:["--text-underline-offset"]}]),f.functional("text",v=>{if(v.value){
if(v.value.kind==="arbitrary"){let R=v.value.value;switch(v.value.dataType??Ca(R,["color","length","percentage","absolute-size","relative-size"])){case"size":case"length":case"percentage":case"absolute-size":case"relative-size":{if(v.modifier){
let F=v.modifier.kind==="arbitrary"?v.modifier.value:l.resolve(v.modifier.value,["--leading"]);if(!F&&Vr(v.modifier.value)){if(!l.resolve(null,["--spacing"]))return null;F=`--spacing(${v.modifier.value})`}return!F&&v.modifier.value==="none"&&
(F="1"),F?[x("font-size",R),x("line-height",F)]:null}return[x("font-size",R)]}default:return R=Ka(R,v.modifier,l),R===null?void 0:[x("color",R)]}}{let R=ho(v,l,["--text-color","--color"]);if(R)return[x("color",R)]}{let R=l.resolveWith(v.value.
value,["--text"],["--line-height","--letter-spacing","--font-weight"]);if(R){let[F,ae={}]=Array.isArray(R)?R:[R];if(v.modifier){let $=v.modifier.kind==="arbitrary"?v.modifier.value:l.resolve(v.modifier.value,["--leading"]);if(!$&&Vr(v.modifier.
value)){if(!l.resolve(null,["--spacing"]))return null;$=`--spacing(${v.modifier.value})`}if(!$&&v.modifier.value==="none"&&($="1"),!$)return null;let ue=[x("font-size",F)];return $&&ue.push(x("line-height",$)),ue}return typeof ae=="string"?
[x("font-size",F),x("line-height",ae)]:[x("font-size",F),x("line-height",ae["--line-height"]?`var(--tw-leading, ${ae["--line-height"]})`:void 0),x("letter-spacing",ae["--letter-spacing"]?`var(--tw-tracking, ${ae["--letter-spacing"]})`:void 0),
x("font-weight",ae["--font-weight"]?`var(--tw-font-weight, ${ae["--font-weight"]})`:void 0)]}}}}),d("text",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--text-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.
from({length:21},(v,R)=>`${R*5}`)},{values:[],valueThemeKeys:["--text"],modifiers:[],modifierThemeKeys:["--leading"]}]);let gt=()=>ht([se("--tw-text-shadow-color"),se("--tw-text-shadow-alpha","100%","<percentage>")]);u("text-shadow-initial",
[gt,["--tw-text-shadow-color","initial"]]),f.functional("text-shadow",v=>{let R;if(v.modifier&&(v.modifier.kind==="arbitrary"?R=v.modifier.value:hi(v.modifier.value)&&(R=`${v.modifier.value}%`)),!v.value){let F=l.get(["--text-shadow"]);return F===
null||v.modifier&&!R?void 0:[gt(),x("--tw-text-shadow-alpha",R),...xs("text-shadow",F,R,ae=>`var(--tw-text-shadow-color, ${ae})`)]}if(v.value.kind==="arbitrary"){let F=v.value.value;return(v.value.dataType??Ca(F,["color"]))==="color"?(F=Ka(
F,v.modifier,l),F===null?void 0:[gt(),x("--tw-text-shadow-color",mo(F,"var(--tw-text-shadow-alpha)"))]):v.modifier&&!R?void 0:[gt(),x("--tw-text-shadow-alpha",R),...xs("text-shadow",F,R,ae=>`var(--tw-text-shadow-color, ${ae})`)]}switch(v.value.
value){case"none":return v.modifier?void 0:[gt(),x("text-shadow","none")];case"inherit":return v.modifier?void 0:[gt(),x("--tw-text-shadow-color","inherit")]}{let F=l.get([`--text-shadow-${v.value.value}`]);if(F)return v.modifier&&!R?void 0:
[gt(),x("--tw-text-shadow-alpha",R),...xs("text-shadow",F,R,ae=>`var(--tw-text-shadow-color, ${ae})`)]}{let F=ho(v,l,["--text-shadow-color","--color"]);if(F)return[gt(),x("--tw-text-shadow-color",mo(F,"var(--tw-text-shadow-alpha)"))]}}),d("\
text-shadow",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--text-shadow-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},(v,R)=>`${R*5}`)},{values:["none"]},{valueThemeKeys:["--text-sha\
dow"],modifiers:Array.from({length:21},(v,R)=>`${R*5}`),hasDefaultValue:l.get(["--text-shadow"])!==null}]);{let v=function(fe){return`var(--tw-ring-inset, ) 0 0 0 calc(${fe} + var(--tw-ring-offset-width)) var(--tw-ring-color, ${ue})`},R=function(fe){
return`inset 0 0 0 ${fe} var(--tw-inset-ring-color, currentcolor)`};var Ut=v,wr=R;let F=["var(--tw-inset-shadow)","var(--tw-inset-ring-shadow)","var(--tw-ring-offset-shadow)","var(--tw-ring-shadow)","var(--tw-shadow)"].join(", "),ae="0 0 #0\
000",$=()=>ht([se("--tw-shadow",ae),se("--tw-shadow-color"),se("--tw-shadow-alpha","100%","<percentage>"),se("--tw-inset-shadow",ae),se("--tw-inset-shadow-color"),se("--tw-inset-shadow-alpha","100%","<percentage>"),se("--tw-ring-color"),se(
"--tw-ring-shadow",ae),se("--tw-inset-ring-color"),se("--tw-inset-ring-shadow",ae),se("--tw-ring-inset"),se("--tw-ring-offset-width","0px","<length>"),se("--tw-ring-offset-color","#fff"),se("--tw-ring-offset-shadow",ae)]);u("shadow-initial",
[$,["--tw-shadow-color","initial"]]),f.functional("shadow",fe=>{let ge;if(fe.modifier&&(fe.modifier.kind==="arbitrary"?ge=fe.modifier.value:hi(fe.modifier.value)&&(ge=`${fe.modifier.value}%`)),!fe.value){let wt=l.get(["--shadow"]);return wt===
null||fe.modifier&&!ge?void 0:[$(),x("--tw-shadow-alpha",ge),...xs("--tw-shadow",wt,ge,hn=>`var(--tw-shadow-color, ${hn})`),x("box-shadow",F)]}if(fe.value.kind==="arbitrary"){let wt=fe.value.value;return(fe.value.dataType??Ca(wt,["color"]))===
"color"?(wt=Ka(wt,fe.modifier,l),wt===null?void 0:[$(),x("--tw-shadow-color",mo(wt,"var(--tw-shadow-alpha)"))]):fe.modifier&&!ge?void 0:[$(),x("--tw-shadow-alpha",ge),...xs("--tw-shadow",wt,ge,hn=>`var(--tw-shadow-color, ${hn})`),x("box-sha\
dow",F)]}switch(fe.value.value){case"none":return fe.modifier?void 0:[$(),x("--tw-shadow",ae),x("box-shadow",F)];case"inherit":return fe.modifier?void 0:[$(),x("--tw-shadow-color","inherit")]}{let wt=l.get([`--shadow-${fe.value.value}`]);if(wt)
return fe.modifier&&!ge?void 0:[$(),x("--tw-shadow-alpha",ge),...xs("--tw-shadow",wt,ge,hn=>`var(--tw-shadow-color, ${hn})`),x("box-shadow",F)]}{let wt=ho(fe,l,["--box-shadow-color","--color"]);if(wt)return[$(),x("--tw-shadow-color",mo(wt,"\
var(--tw-shadow-alpha)"))]}}),d("shadow",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--box-shadow-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},(fe,ge)=>`${ge*5}`)},{values:["none"]},
{valueThemeKeys:["--shadow"],modifiers:Array.from({length:21},(fe,ge)=>`${ge*5}`),hasDefaultValue:l.get(["--shadow"])!==null}]),u("inset-shadow-initial",[$,["--tw-inset-shadow-color","initial"]]),f.functional("inset-shadow",fe=>{let ge;if(fe.
modifier&&(fe.modifier.kind==="arbitrary"?ge=fe.modifier.value:hi(fe.modifier.value)&&(ge=`${fe.modifier.value}%`)),!fe.value){let wt=l.get(["--inset-shadow"]);return wt===null||fe.modifier&&!ge?void 0:[$(),x("--tw-inset-shadow-alpha",ge),...xs(
"--tw-inset-shadow",wt,ge,hn=>`var(--tw-inset-shadow-color, ${hn})`),x("box-shadow",F)]}if(fe.value.kind==="arbitrary"){let wt=fe.value.value;return(fe.value.dataType??Ca(wt,["color"]))==="color"?(wt=Ka(wt,fe.modifier,l),wt===null?void 0:[$(),
x("--tw-inset-shadow-color",mo(wt,"var(--tw-inset-shadow-alpha)"))]):fe.modifier&&!ge?void 0:[$(),x("--tw-inset-shadow-alpha",ge),...xs("--tw-inset-shadow",wt,ge,hn=>`var(--tw-inset-shadow-color, ${hn})`,"inset"),x("box-shadow",F)]}switch(fe.
value.value){case"none":return fe.modifier?void 0:[$(),x("--tw-inset-shadow",`inset ${ae}`),x("box-shadow",F)];case"inherit":return fe.modifier?void 0:[$(),x("--tw-inset-shadow-color","inherit")]}{let wt=l.get([`--inset-shadow-${fe.value.value}`]);
if(wt)return fe.modifier&&!ge?void 0:[$(),x("--tw-inset-shadow-alpha",ge),...xs("--tw-inset-shadow",wt,ge,hn=>`var(--tw-inset-shadow-color, ${hn})`),x("box-shadow",F)]}{let wt=ho(fe,l,["--box-shadow-color","--color"]);if(wt)return[$(),x("--\
tw-inset-shadow-color",mo(wt,"var(--tw-inset-shadow-alpha)"))]}}),d("inset-shadow",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--box-shadow-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},
(fe,ge)=>`${ge*5}`)},{values:["none"]},{valueThemeKeys:["--inset-shadow"],modifiers:Array.from({length:21},(fe,ge)=>`${ge*5}`),hasDefaultValue:l.get(["--inset-shadow"])!==null}]),u("ring-inset",[$,["--tw-ring-inset","inset"]]);let ue=l.get(
["--default-ring-color"])??"currentcolor";f.functional("ring",fe=>{if(!fe.value){if(fe.modifier)return;let ge=l.get(["--default-ring-width"])??"1px";return[$(),x("--tw-ring-shadow",v(ge)),x("box-shadow",F)]}if(fe.value.kind==="arbitrary"){let ge=fe.
value.value;return(fe.value.dataType??Ca(ge,["color","length"]))==="length"?fe.modifier?void 0:[$(),x("--tw-ring-shadow",v(ge)),x("box-shadow",F)]:(ge=Ka(ge,fe.modifier,l),ge===null?void 0:[x("--tw-ring-color",ge)])}{let ge=ho(fe,l,["--ring\
-color","--color"]);if(ge)return[x("--tw-ring-color",ge)]}{if(fe.modifier)return;let ge=l.resolve(fe.value.value,["--ring-width"]);if(ge===null&&Ie(fe.value.value)&&(ge=`${fe.value.value}px`),ge)return[$(),x("--tw-ring-shadow",v(ge)),x("box\
-shadow",F)]}}),d("ring",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--ring-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},(fe,ge)=>`${ge*5}`)},{values:["0","1","2","4","8"],valueThemeKeys:[
"--ring-width"],hasDefaultValue:!0}]),f.functional("inset-ring",fe=>{if(!fe.value)return fe.modifier?void 0:[$(),x("--tw-inset-ring-shadow",R("1px")),x("box-shadow",F)];if(fe.value.kind==="arbitrary"){let ge=fe.value.value;return(fe.value.dataType??
Ca(ge,["color","length"]))==="length"?fe.modifier?void 0:[$(),x("--tw-inset-ring-shadow",R(ge)),x("box-shadow",F)]:(ge=Ka(ge,fe.modifier,l),ge===null?void 0:[x("--tw-inset-ring-color",ge)])}{let ge=ho(fe,l,["--ring-color","--color"]);if(ge)
return[x("--tw-inset-ring-color",ge)]}{if(fe.modifier)return;let ge=l.resolve(fe.value.value,["--ring-width"]);if(ge===null&&Ie(fe.value.value)&&(ge=`${fe.value.value}px`),ge)return[$(),x("--tw-inset-ring-shadow",R(ge)),x("box-shadow",F)]}}),
d("inset-ring",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--ring-color","--color"],modifierThemeKeys:["--opacity"],modifiers:Array.from({length:21},(fe,ge)=>`${ge*5}`)},{values:["0","1","2","4","8"],valueThemeKeys:["-\
-ring-width"],hasDefaultValue:!0}]);let Me="var(--tw-ring-inset, ) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color)";f.functional("ring-offset",fe=>{if(fe.value){if(fe.value.kind==="arbitrary"){let ge=fe.value.value;return(fe.value.
dataType??Ca(ge,["color","length"]))==="length"?fe.modifier?void 0:[x("--tw-ring-offset-width",ge),x("--tw-ring-offset-shadow",Me)]:(ge=Ka(ge,fe.modifier,l),ge===null?void 0:[x("--tw-ring-offset-color",ge)])}{let ge=l.resolve(fe.value.value,
["--ring-offset-width"]);if(ge)return fe.modifier?void 0:[x("--tw-ring-offset-width",ge),x("--tw-ring-offset-shadow",Me)];if(Ie(fe.value.value))return fe.modifier?void 0:[x("--tw-ring-offset-width",`${fe.value.value}px`),x("--tw-ring-offset\
-shadow",Me)]}{let ge=ho(fe,l,["--ring-offset-color","--color"]);if(ge)return[x("--tw-ring-offset-color",ge)]}}})}return d("ring-offset",()=>[{values:["current","inherit","transparent"],valueThemeKeys:["--ring-offset-color","--color"],modifierThemeKeys:[
"--opacity"],modifiers:Array.from({length:21},(v,R)=>`${R*5}`)},{values:["0","1","2","4","8"],valueThemeKeys:["--ring-offset-width"]}]),f.functional("@container",v=>{let R=null;if(v.value===null?R="inline-size":v.value.kind==="arbitrary"?R=
v.value.value:v.value.kind==="named"&&v.value.value==="normal"?R="normal":v.value.kind==="named"&&v.value.value==="size"&&(R="size"),R!==null)return v.modifier?[x("container-type",R),x("container-name",v.modifier.value)]:[x("container-type",
R)]}),d("@container",()=>[{values:["normal"],valueThemeKeys:[],hasDefaultValue:!0}]),f}var u0=["number","integer","ratio","percentage"];function r4(l){let f=fn(l.params);return h4(f)?d=>{let u={"--value":{usedSpacingInteger:!1,usedSpacingNumber:!1,
themeKeys:new Set,literals:new Set},"--modifier":{usedSpacingInteger:!1,usedSpacingNumber:!1,themeKeys:new Set,literals:new Set}};Ue(l.nodes,g=>{if(g.kind!=="declaration"||!g.value||!g.value.includes("--value(")&&!g.value.includes("--modifi\
er("))return;let C=yt(g.value);Ue(C,y=>{if(y.kind!=="function")return;if(y.value==="--spacing"&&!(u["--modifier"].usedSpacingNumber&&u["--value"].usedSpacingNumber))return Ue(y.nodes,D=>{var P,M;if(D.kind!=="function"||D.value!=="--value"&&
D.value!=="--modifier")return;let I=D.value;for(let _ of D.nodes)if(_.kind==="word"){if(_.value==="integer")(P=u[I]).usedSpacingInteger||(P.usedSpacingInteger=!0);else if(_.value==="number"&&((M=u[I]).usedSpacingNumber||(M.usedSpacingNumber=
!0),u["--modifier"].usedSpacingNumber&&u["--value"].usedSpacingNumber))return we.Stop}}),we.Continue;if(y.value!=="--value"&&y.value!=="--modifier")return;let A=at(St(y.nodes),",");for(let[D,I]of A.entries()){if(I=I.trim(),I.startsWith("--d\
efault(")){A[D]=I;continue}I=I.replace(/\\\*/g,"*"),I=I.replace(/--(.*?)\s--(.*?)/g,"--$1-*--$2"),I=I.replace(/\s+/g,""),I=I.replace(/(-\*){2,}/g,"-*"),I[0]==="-"&&I[1]==="-"&&!I.includes("(")&&!I.includes("-*")&&(I+="-*"),A[D]=I}y.nodes=yt(
A.join(","));for(let[D,I]of y.nodes.entries())if(I.kind==="word"&&(I.value[0]==='"'||I.value[0]==="'")&&I.value[0]===I.value[I.value.length-1]){let P=I.value.slice(1,-1);u[y.value].literals.add(P)}else if(I.kind==="word"&&I.value[0]==="-"&&
I.value[1]==="-"){let P=I.value.replace(/-\*.*$/g,"");u[y.value].themeKeys.add(P)}else if(I.kind==="word"&&!(I.value[0]==="["&&I.value[I.value.length-1]==="]")&&!u0.includes(I.value)){console.warn(`Unsupported bare value data type: "${I.value}\
".
Only valid data types are: ${u0.map(_=>`"${_}"`).join(", ")}.
`);let P=y.value.length+1+St(y.nodes.slice(0,D)).length,M=["```css",St([y])," ".repeat(P)+"^".repeat(I.value.length),"```"].join(`
`);console.warn(M)}}),g.value=St(C)}),d.utilities.functional(f.slice(0,-2),g=>{let C=nr(l),y=g.value,A=g.modifier,D=!1,I=!1,P=!1,M=!1,_=new Map,U=!1;if(Ue([C],(N,Z)=>{let j=Z.parent;if(j?.kind!=="rule"&&j?.kind!=="at-rule"||N.kind!=="declar\
ation"||!N.value)return;let J=!1,ee=yt(N.value);if(Ue(ee,W=>{if(W.kind==="function"){if(W.value==="--value"){D=!0;let pe=rS(y,W,d);return pe?(I=!0,pe.ratio?U=!0:_.set(N,j),we.ReplaceSkip(pe.nodes)):(J=!0,we.Stop)}else if(W.value==="--modifi\
er"){P=!0;let pe=rS(A,W,d);return pe?(M=!0,we.ReplaceSkip(pe.nodes)):(J=!0,we.Stop)}}}),J)return we.ReplaceSkip([]);N.value=St(ee)}),!D||!I||P&&!M&&A!==null||U&&M||A&&!U&&!M)return null;if(U)for(let[N,Z]of _){let j=Z.nodes.indexOf(N);j!==-1&&
Z.nodes.splice(j,1)}return C.nodes}),d.utilities.suggest(f.slice(0,-2),()=>{let g=[],C=[];for(let[y,{literals:A,usedSpacingNumber:D,usedSpacingInteger:I,themeKeys:P}]of[[g,u["--value"]],[C,u["--modifier"]]]){for(let M of A)y.push(M);if(D)y.
push(...fm);else if(I)for(let M of fm)Ie(M)&&y.push(M);for(let M of d.theme.keysInNamespaces(P))y.push(M.replace(oS,(_,U,N)=>`${U}.${N}`))}return[{values:g,modifiers:C}]})}:m4(f)?d=>{d.utilities.static(f,()=>l.nodes.map(nr))}:null}function rS(l,f,d){
if(l===null){for(let u of f.nodes)if(u.kind==="function"&&u.value==="--default")return{nodes:u.nodes};return}for(let u of f.nodes){if(l.kind==="named"&&u.kind==="word"&&(u.value[0]==="'"||u.value[0]==='"')&&u.value[u.value.length-1]===u.value[0]&&
u.value.slice(1,-1)===l.value)return{nodes:yt(l.value)};if(l.kind==="named"&&u.kind==="word"&&u.value[0]==="-"&&u.value[1]==="-"){let g=u.value;if(g.endsWith("-*")){g=g.slice(0,-2);let C=d.theme.resolve(l.value,[g]);if(C)return{nodes:yt(C)}}else{
let C=g.split("-*");if(C.length<=1)continue;let y=[C.shift()],A=d.theme.resolveWith(l.value,y,C);if(A){let[,D={}]=A;{let I=D[C.pop()];if(I)return{nodes:yt(I)}}}}}else if(l.kind==="named"&&u.kind==="word"){if(!u0.includes(u.value))continue;let g=u.
value==="ratio"&&"fraction"in l?l.fraction:l.value;if(!g)continue;let C=Ca(g,[u.value]);if(C===null)continue;if(C==="ratio"){let[y,A]=at(g,"/").map(Number);if(!Ie(y)||!Ie(A))continue}else if(C==="number"&&!Vr(g)||C==="percentage"&&!Ie(g.slice(
0,-1)))continue;if(C==="ratio"){let[y,A]=at(g,"/");return{nodes:yt(`${y.trim()} / ${A.trim()}`),ratio:!0}}return{nodes:yt(g),ratio:!1}}else if(l.kind==="arbitrary"&&u.kind==="word"&&u.value[0]==="["&&u.value[u.value.length-1]==="]"){let g=u.
value.slice(1,-1);if(g==="*")return{nodes:yt(l.value)};if("dataType"in l&&l.dataType&&l.dataType!==g)continue;if("dataType"in l&&l.dataType)return{nodes:yt(l.value)};if(Ca(l.value,[g])!==null)return{nodes:yt(l.value)}}}}function xs(l,f,d,u,g=""){
let C=!1,y=cm(f,D=>d==null?u(D):D.startsWith("current")?u(mo(D,d)):((D.startsWith("var(")||d.startsWith("var("))&&(C=!0),u(aS(D,d))));function A(D){return g?at(D,",").map(I=>g.trim()+" "+I.trim()).join(", "):D}return C?[x(l,A(cm(f,u))),Sa("\
@supports (color: lab(from red l a b))",[x(l,A(y))])]:[x(l,A(y))]}function dm(l,f,d,u,g=""){let C=!1,y=at(f,",").map(A=>cm(A,D=>d==null?u(D):D.startsWith("current")?u(mo(D,d)):((D.startsWith("var(")||d.startsWith("var("))&&(C=!0),u(aS(D,d))))).
map(A=>`drop-shadow(${A})`).join(" ");return C?[x(l,g+at(f,",").map(A=>`drop-shadow(${cm(A,u)})`).join(" ")),Sa("@supports (color: lab(from red l a b))",[x(l,g+y)])]:[x(l,g+y)]}var nS=/^-?[a-z][a-zA-Z0-9_-]*/,n4=37,s4=47,l4=46,i4=97,u4=122,
c4=65,f4=90,pm=48,mm=57,d4=95,p4=45;function m4(l){let f=nS.exec(l);if(f===null)return!1;let d=f[0],u=l.slice(d.length);if(u.length===0&&d.endsWith("-"))return!1;if(u.length===0)return!0;let g=!1;for(let C=0;C<u.length;C++){let y=u.charCodeAt(
C);switch(y){case n4:{if(C!==u.length-1)return!1;let A=(u[C-1]||d[d.length-1]||"").charCodeAt(0);if(A<pm||A>mm)return!1;break}case s4:{if(C===u.length-1||g)return!1;g=!0;break}case l4:{let A=(u[C-1]||d[d.length-1]||"").charCodeAt(0);if(A<pm||
A>mm)return!1;let D=(u[C+1]||"").charCodeAt(0);if(D<pm||D>mm)return!1;break}case d4:case p4:continue;default:{if(y>=i4&&y<=u4||y>=c4&&y<=f4||y>=pm&&y<=mm)continue;return!1}}}return!0}function h4(l){if(!l.endsWith("-*"))return!1;l=l.slice(0,
-2);let f=nS.exec(l);if(f===null)return!1;let d=f[0];return l.slice(d.length).length===0}var c0={"--alpha":g4,"--spacing":v4,"--theme":x4,theme:b4};function g4(l,f,d,...u){let[g,C]=at(d,"/").map(y=>y.trim());if(!g||!C)throw new Error(`The -\
-alpha(\u2026) function requires a color and an alpha value, e.g.: \`--alpha(${g||"var(--my-color)"} / ${C||"50%"})\``);if(u.length>0)throw new Error(`The --alpha(\u2026) function only accepts one argument, e.g.: \`--alpha(${g||"var(--my-co\
lor)"} / ${C||"50%"})\``);return mo(g,C)}function v4(l,f,d,...u){if(!d)throw new Error("The --spacing(\u2026) function requires an argument, but received none.");if(u.length>0)throw new Error(`The --spacing(\u2026) function only accepts a single\
 argument, but received ${u.length+1}.`);let g=l.theme.resolve(null,["--spacing"]);if(!g)throw new Error("The --spacing(\u2026) function requires that the `--spacing` theme variable exists, but it was not found.");let C=l0.get(d);if(C){if(C[0]===
0)return"0px";if(C[0]===1)return g}return`calc(${g} * ${d})`}function x4(l,f,d,...u){if(!d.startsWith("--"))throw new Error("The --theme(\u2026) function can only be used with CSS variables from your theme.");let g=!1;d.endsWith(" inline")&&
(g=!0,d=d.slice(0,-7)),f.kind==="at-rule"&&(g=!0);let C=l.resolveThemeValue(d,g);if(!C){if(u.length>0)return u.join(", ");throw new Error(`Could not resolve value for theme function: \`theme(${d})\`. Consider checking if the variable name is\
 correct or provide a fallback value to silence this error.`)}if(u.length===0)return C;let y=u.join(", ");if(y==="initial")return C;if(C==="initial")return y;if(C.startsWith("var(")||C.startsWith("theme(")||C.startsWith("--theme(")){let A=yt(
C);return w4(A,y),St(A)}return C}function b4(l,f,d,...u){d=y4(d);let g=l.resolveThemeValue(d);if(!g&&u.length>0)return u.join(", ");if(!g)throw new Error(`Could not resolve value for theme function: \`theme(${d})\`. Consider checking if the \
path is correct or provide a fallback value to silence this error.`);return g}var sS=new RegExp(Object.keys(c0).map(l=>`${l}\\(`).join("|"));function f0(l,f){let d=0;return Ue(l,u=>{if(u.kind==="declaration"&&u.value&&sS.test(u.value)){d|=8,
u.value=lS(u.value,u,f);return}u.kind==="at-rule"&&(u.name==="@media"||u.name==="@custom-media"||u.name==="@container"||u.name==="@supports")&&sS.test(u.params)&&(d|=8,u.params=lS(u.params,u,f))}),d}function lS(l,f,d){let u=yt(l);return Ue(
u,g=>{if(g.kind==="function"&&g.value in c0){let C=at(St(g.nodes).trim(),",").map(A=>A.trim()),y=c0[g.value](d,f,...C);return we.Replace(yt(y))}}),St(u)}function y4(l){if(l[0]!=="'"&&l[0]!=='"')return l;let f="",d=l[0];for(let u=1;u<l.length-
1;u++){let g=l[u],C=l[u+1];g==="\\"&&(C===d||C==="\\")?(f+=C,u++):f+=g}return f}function w4(l,f){Ue(l,d=>{if(d.kind==="function"&&!(d.value!=="var"&&d.value!=="theme"&&d.value!=="--theme"))if(d.nodes.length===1)d.nodes.push({kind:"word",value:`\
, ${f}`});else{let u=d.nodes[d.nodes.length-1];u.kind==="word"&&u.value==="initial"&&(u.value=f)}})}function k4(){return[]}function S4(){return[]}function C4(){return[]}function L4(l,f){let{astNodes:d,nodeSorting:u}=gm(Array.from(f),l),g=new Map(
f.map(y=>[y,null])),C=0n;for(let y of d){let A=u.get(y)?.candidate;A&&g.set(A,g.get(A)??C++)}return f.map(y=>[y,g.get(y)??null])}function d0(l){if(l[0]!=="["||l[l.length-1]!=="]")return null;let f=1,d=f,u=l.length-1;for(;Iu(l.charCodeAt(f));)
f++;{for(d=f;f<u;f++){let P=l.charCodeAt(f);if(P===92){f++;continue}if(!(P>=65&&P<=90)&&!(P>=97&&P<=122)&&!(P>=48&&P<=57)&&!(P===45||P===95)&&!(P>=128))break}if(d===f)return null}let g=l.slice(d,f);for(;Iu(l.charCodeAt(f));)f++;if(f===u)return{
attribute:g,operator:null,quote:null,value:null,sensitivity:null};let C=null,y=l.charCodeAt(f);if(y===61)C="=",f++;else if((y===126||y===124||y===94||y===36||y===42)&&l.charCodeAt(f+1)===61)C=l[f]+"=",f+=2;else return null;for(;Iu(l.charCodeAt(
f));)f++;if(f===u)return null;let A="",D=null;if(y=l.charCodeAt(f),y===39||y===34){D=l[f],f++,d=f;for(let P=f;P<u;P++){let M=l.charCodeAt(P);M===y?f=P+1:M===92&&P++}A=l.slice(d,f-1)}else{for(d=f;f<u&&!Iu(l.charCodeAt(f));)f++;A=l.slice(d,f)}
for(;Iu(l.charCodeAt(f));)f++;if(f===u)return{attribute:g,operator:C,quote:D,value:A,sensitivity:null};let I=null;switch(l.charCodeAt(f)){case 105:case 73:{I="i",f++;break}case 115:case 83:{I="s",f++;break}default:return null}for(;Iu(l.charCodeAt(
f));)f++;return f!==u?null:{attribute:g,operator:C,quote:D,value:A,sensitivity:I}}function Iu(l){switch(l){case 32:case 9:case 10:case 13:return!0;default:return!1}}var iS=/^@?[a-z0-9][a-zA-Z0-9_-]*(?<![_-])$/,I4=class{constructor(){kr(this,
"compareFns",new Map);kr(this,"variants",new Map);kr(this,"completions",new Map);kr(this,"groupOrder",null);kr(this,"lastOrder",0)}static(l,f,{compounds:d,order:u}={}){this.set(l,{kind:"static",applyFn:f,compoundsWith:0,compounds:d??2,order:u})}fromAst(l,f,d){
let u=[],g=!1,C=!1;Ue(f,y=>{y.kind==="rule"?u.push(y.selector):y.kind==="at-rule"&&y.name==="@variant"?g=!0:y.kind==="at-rule"&&y.name!=="@slot"&&(y.name==="@scope"&&(C=!0),u.push(`${y.name} ${y.params}`))}),this.static(l,y=>{let A=f.map(nr);
g&&p0(A,d),C?(hm(A,[Oa({source:"user"},y.nodes)]),y.nodes=[Oa({source:"variant"},A)]):(hm(A,y.nodes),y.nodes=A)},{compounds:gf(u)})}functional(l,f,{compounds:d,order:u}={}){this.set(l,{kind:"functional",applyFn:f,compoundsWith:0,compounds:d??
2,order:u})}compound(l,f,d,{compounds:u,order:g}={}){this.set(l,{kind:"compound",applyFn:d,compoundsWith:f,compounds:u??2,order:g})}group(l,f){this.groupOrder=this.nextOrder(),f&&this.compareFns.set(this.groupOrder,f),l(),this.groupOrder=null}has(l){
return this.variants.has(l)}get(l){return this.variants.get(l)}kind(l){return this.variants.get(l)?.kind}compoundsWith(l,f){let d=this.variants.get(l),u=typeof f=="string"?this.variants.get(f):f.kind==="arbitrary"?{compounds:gf([f.selector])}:
this.variants.get(f.root);return!(!d||!u||d.kind!=="compound"||u.compounds===0||d.compoundsWith===0||(d.compoundsWith&u.compounds)===0)}suggest(l,f){this.completions.set(l,f)}getCompletions(l){return this.completions.get(l)?.()??[]}compare(l,f){
if(l===f)return 0;if(l===null)return-1;if(f===null)return 1;if(l.kind==="arbitrary"&&f.kind==="arbitrary")return l.selector<f.selector?-1:1;if(l.kind==="arbitrary")return 1;if(f.kind==="arbitrary")return-1;let d=this.variants.get(l.root).order,
u=this.variants.get(f.root).order,g=d-u;if(g!==0)return g;if(l.kind==="compound"&&f.kind==="compound"){let D=this.compare(l.variant,f.variant);return D!==0?D:l.modifier&&f.modifier?l.modifier.value<f.modifier.value?-1:1:l.modifier?1:f.modifier?
-1:0}let C=this.compareFns.get(d);if(C!==void 0)return C(l,f);if(l.root!==f.root)return l.root<f.root?-1:1;let y=l.value,A=f.value;return y===null?-1:A===null||y.kind==="arbitrary"&&A.kind!=="arbitrary"?1:y.kind!=="arbitrary"&&A.kind==="arb\
itrary"||y.value<A.value?-1:1}keys(){return this.variants.keys()}entries(){return this.variants.entries()}set(l,{kind:f,applyFn:d,compounds:u,compoundsWith:g,order:C}){let y=this.variants.get(l);y?Object.assign(y,{kind:f,applyFn:d,compounds:u}):
(C===void 0&&(this.lastOrder=this.nextOrder(),C=this.lastOrder),this.variants.set(l,{kind:f,applyFn:d,order:C,compoundsWith:g,compounds:u}))}nextOrder(){return this.groupOrder??this.lastOrder+1}};function gf(l){let f=0;for(let d of l){if(d[0]===
"@"){if(!d.startsWith("@media")&&!d.startsWith("@supports")&&!d.startsWith("@container"))return 0;f|=1;continue}if(d.includes("::"))return 0;f|=2}return f}function T4(l){let f=new I4;function d(I,P,{compounds:M}={}){M=M??gf(P),f.static(I,_=>{
_.nodes=P.map(U=>Sa(U,_.nodes))},{compounds:M})}d("*",[":is(& > *)"],{compounds:0}),d("**",[":is(& *)"],{compounds:0});function u(I,P){return P.map(M=>{if(I==="@container"){let _=yt(M.trim());return _.length>=1&&_[0].kind==="function"?`not ${M}`:
_.length>=3&&_[0].kind==="word"&&_[0].value==="not"&&_[2].kind==="function"?(_.splice(0,2),St(_)):_.length>=5&&_[0].kind==="word"&&_[2].kind==="word"&&_[2].value==="not"&&_[4].kind==="function"?(_.splice(2,2),St(_)):_.length>=3&&_[0].kind===
"word"&&_[0].value!=="not"&&_[2].kind==="function"?(_.splice(1,0,{kind:"separator",value:" "},{kind:"word",value:"not"}),St(_)):`not ${M}`}else{M=M.trim();let _=at(M," ");return _[0]==="not"?_.slice(1).join(" "):`not ${M}`}})}let g=["@media",
"@supports","@container"];function C(I){for(let P of g){if(P!==I.name)continue;let M=at(I.params,",");return M.length>1?null:(M=u(I.name,M),Mt(I.name,M.join(", ")))}return null}function y(I){return I.includes("::")?null:`&:not(${at(I,",").map(
P=>(P=P.replaceAll("&","*"),P)).join(", ")})`}f.compound("not",3,(I,P)=>{if(P.variant.kind==="arbitrary"&&P.variant.relative||P.modifier)return null;let M=!1;if(Ue([I],(_,U)=>{if(_.kind!=="rule"&&_.kind!=="at-rule"||_.nodes.length>0)return we.
Continue;let N=[],Z=[],j=U.path();j.push(_);for(let ee of j)ee.kind==="at-rule"?N.push(ee):ee.kind==="rule"&&Z.push(ee);if(N.length>1||Z.length>1)return we.Stop;let J=[];for(let ee of Z){let W=y(ee.selector);if(!W)return M=!1,we.Stop;J.push(
qt(W,[]))}for(let ee of N){let W=C(ee);if(!W)return M=!1,we.Stop;J.push(W)}return Object.assign(I,qt("&",J)),M=!0,we.Skip}),I.kind==="rule"&&I.selector==="&"&&I.nodes.length===1&&Object.assign(I,I.nodes[0]),!M)return null}),f.suggest("not",
()=>Array.from(f.keys()).filter(I=>f.compoundsWith("not",I))),f.compound("group",2,(I,P)=>{if(P.variant.kind==="arbitrary"&&P.variant.relative)return null;let M=P.modifier?`:where(.${l.prefix?`${l.prefix}\\:`:""}group\\/${P.modifier.value})`:
`:where(.${l.prefix?`${l.prefix}\\:`:""}group)`,_=!1;if(Ue([I],(U,N)=>{if(U.kind!=="rule")return we.Continue;for(let j of N.path())if(j.kind==="rule")return _=!1,we.Stop;let Z=U.selector.replaceAll("&",M);at(Z,",").length>1&&(Z=`:is(${Z})`),
U.selector=`:is(${Z} &)`,_=!0}),!_)return null}),f.suggest("group",()=>Array.from(f.keys()).filter(I=>f.compoundsWith("group",I))),f.compound("peer",2,(I,P)=>{if(P.variant.kind==="arbitrary"&&P.variant.relative)return null;let M=P.modifier?
`:where(.${l.prefix?`${l.prefix}\\:`:""}peer\\/${P.modifier.value})`:`:where(.${l.prefix?`${l.prefix}\\:`:""}peer)`,_=!1;if(Ue([I],(U,N)=>{if(U.kind!=="rule")return we.Continue;for(let j of N.path())if(j.kind==="rule")return _=!1,we.Stop;let Z=U.
selector.replaceAll("&",M);at(Z,",").length>1&&(Z=`:is(${Z})`),U.selector=`:is(${Z} ~ &)`,_=!0}),!_)return null}),f.suggest("peer",()=>Array.from(f.keys()).filter(I=>f.compoundsWith("peer",I))),d("first-letter",["&::first-letter"]),d("first\
-line",["&::first-line"]),d("marker",["& *::marker","&::marker","& *::-webkit-details-marker","&::-webkit-details-marker"]),d("selection",["& *::selection","&::selection"]),d("file",["&::file-selector-button"]),d("placeholder",["&::placehol\
der"]),d("backdrop",["&::backdrop"]),d("details-content",["&::details-content"]);{let I=function(){return ht([Mt("@property","--tw-content",[x("syntax",'"*"'),x("initial-value",'""'),x("inherits","false")])])};var A=I;f.static("before",P=>{
P.nodes=[qt("&::before",[I(),x("content","var(--tw-content)"),...P.nodes])]},{compounds:0}),f.static("after",P=>{P.nodes=[qt("&::after",[I(),x("content","var(--tw-content)"),...P.nodes])]},{compounds:0})}d("first",["&:first-child"]),d("last",
["&:last-child"]),d("only",["&:only-child"]),d("odd",["&:nth-child(odd)"]),d("even",["&:nth-child(even)"]),d("first-of-type",["&:first-of-type"]),d("last-of-type",["&:last-of-type"]),d("only-of-type",["&:only-of-type"]),d("visited",["&:visi\
ted"]),d("target",["&:target"]),d("open",["&:is([open], :popover-open, :open)"]),d("default",["&:default"]),d("checked",["&:checked"]),d("indeterminate",["&:indeterminate"]),d("placeholder-shown",["&:placeholder-shown"]),d("autofill",["&:au\
tofill"]),d("optional",["&:optional"]),d("required",["&:required"]),d("valid",["&:valid"]),d("invalid",["&:invalid"]),d("user-valid",["&:user-valid"]),d("user-invalid",["&:user-invalid"]),d("in-range",["&:in-range"]),d("out-of-range",["&:ou\
t-of-range"]),d("read-only",["&:read-only"]),d("empty",["&:empty"]),d("focus-within",["&:focus-within"]),f.static("hover",I=>{I.nodes=[qt("&:hover",[Mt("@media","(hover: hover)",I.nodes)])]}),d("focus",["&:focus"]),d("focus-visible",["&:foc\
us-visible"]),d("active",["&:active"]),d("enabled",["&:enabled"]),d("disabled",["&:disabled"]),d("inert",["&:is([inert], [inert] *)"]),f.compound("in",2,(I,P)=>{if(P.modifier)return null;let M=!1;if(Ue([I],(_,U)=>{if(_.kind!=="rule")return we.
Continue;for(let N of U.path())if(N.kind==="rule")return M=!1,we.Stop;_.selector=`:where(${_.selector.replaceAll("&","*")}) &`,M=!0}),!M)return null}),f.suggest("in",()=>Array.from(f.keys()).filter(I=>f.compoundsWith("in",I))),f.compound("h\
as",2,(I,P)=>{if(P.modifier)return null;let M=!1;if(Ue([I],(_,U)=>{if(_.kind!=="rule")return we.Continue;for(let N of U.path())if(N.kind==="rule")return M=!1,we.Stop;_.selector=`&:has(${_.selector.replaceAll("&","*")})`,M=!0}),!M)return null}),
f.suggest("has",()=>Array.from(f.keys()).filter(I=>f.compoundsWith("has",I))),f.functional("aria",(I,P)=>{if(!P.value||P.modifier)return null;if(P.value.kind==="arbitrary"){let M=`[aria-${uS(P.value.value)}]`;if(d0(M)===null)return null;I.nodes=
[qt(`&${M}`,I.nodes)]}else{let M=`[aria-${P.value.value}="true"]`;if(d0(M)===null)return null;I.nodes=[qt(`&${M}`,I.nodes)]}}),f.suggest("aria",()=>["busy","checked","disabled","expanded","hidden","pressed","readonly","required","selected"]),
f.functional("data",(I,P)=>{if(!P.value||P.modifier)return null;let M=`[data-${uS(P.value.value)}]`;if(d0(M)===null)return null;I.nodes=[qt(`&${M}`,I.nodes)]}),f.functional("nth",(I,P)=>{if(!P.value||P.modifier||P.value.kind==="named"&&!Ie(
P.value.value))return null;I.nodes=[qt(`&:nth-child(${P.value.value})`,I.nodes)]}),f.functional("nth-last",(I,P)=>{if(!P.value||P.modifier||P.value.kind==="named"&&!Ie(P.value.value))return null;I.nodes=[qt(`&:nth-last-child(${P.value.value}\
)`,I.nodes)]}),f.functional("nth-of-type",(I,P)=>{if(!P.value||P.modifier||P.value.kind==="named"&&!Ie(P.value.value))return null;I.nodes=[qt(`&:nth-of-type(${P.value.value})`,I.nodes)]}),f.functional("nth-last-of-type",(I,P)=>{if(!P.value||
P.modifier||P.value.kind==="named"&&!Ie(P.value.value))return null;I.nodes=[qt(`&:nth-last-of-type(${P.value.value})`,I.nodes)]}),f.functional("supports",(I,P)=>{if(!P.value||P.modifier)return null;let M=P.value.value;if(M===null)return null;
if(/^[\w-]*\s*\(/.test(M)){let _=!1,U=yt(M);Ue(U,Z=>{if(Z.kind==="function"){if(Z.value==="selector")return we.Skip;(Z.value==="and"||Z.value==="or"||Z.value==="not")&&(_=!0,Z.value=` ${Z.value} `)}});let N=_?St(U):M;I.nodes=[Mt("@supports",
N,I.nodes)];return}M.includes(":")||(M=`${M}: var(--tw)`),(M[0]!=="("||M[M.length-1]!==")")&&(M=`(${M})`),I.nodes=[Mt("@supports",M,I.nodes)]},{compounds:1}),d("motion-safe",["@media (prefers-reduced-motion: no-preference)"]),d("motion-redu\
ce",["@media (prefers-reduced-motion: reduce)"]),d("contrast-more",["@media (prefers-contrast: more)"]),d("contrast-less",["@media (prefers-contrast: less)"]);{let I=function(P,M,_,U){if(P===M)return 0;let N=U.get(P);if(N===null)return _===
"asc"?-1:1;let Z=U.get(M);return Z===null?_==="asc"?1:-1:um(N,Z,_)};var D=I;{let P=l.namespace("--breakpoint"),M=new Kt(_=>{switch(_.kind){case"static":return l.resolveValue(_.root,["--breakpoint"])??null;case"functional":{if(!_.value||_.modifier)
return null;let U=null;return _.value.kind==="arbitrary"?U=_.value.value:_.value.kind==="named"&&(U=l.resolveValue(_.value.value,["--breakpoint"])),!U||U.includes("var(")?null:U}case"arbitrary":case"compound":return null}});f.group(()=>{f.functional(
"max",(_,U)=>{if(U.modifier)return null;let N=M.get(U);if(N===null)return null;_.nodes=[Mt("@media",`(width < ${N})`,_.nodes)]},{compounds:1})},(_,U)=>I(_,U,"desc",M)),f.suggest("max",()=>Array.from(P.keys()).filter(_=>_!==null)),f.group(()=>{
for(let[_,U]of l.namespace("--breakpoint"))_!==null&&f.static(_,N=>{N.nodes=[Mt("@media",`(width >= ${U})`,N.nodes)]},{compounds:1});f.functional("min",(_,U)=>{if(U.modifier)return null;let N=M.get(U);if(N===null)return null;_.nodes=[Mt("@m\
edia",`(width >= ${N})`,_.nodes)]},{compounds:1})},(_,U)=>I(_,U,"asc",M)),f.suggest("min",()=>Array.from(P.keys()).filter(_=>_!==null))}{let P=l.namespace("--container"),M=new Kt(_=>{switch(_.kind){case"functional":{if(_.value===null)return null;
let U=null;return _.value.kind==="arbitrary"?U=_.value.value:_.value.kind==="named"&&(U=l.resolveValue(_.value.value,["--container"])),!U||U.includes("var(")?null:U}case"static":case"arbitrary":case"compound":return null}});f.group(()=>{f.functional(
"@max",(_,U)=>{let N=M.get(U);if(N===null)return null;_.nodes=[Mt("@container",U.modifier?`${U.modifier.value} (width < ${N})`:`(width < ${N})`,_.nodes)]},{compounds:1})},(_,U)=>I(_,U,"desc",M)),f.suggest("@max",()=>Array.from(P.keys()).filter(
_=>_!==null)),f.group(()=>{f.functional("@",(_,U)=>{let N=M.get(U);if(N===null)return null;_.nodes=[Mt("@container",U.modifier?`${U.modifier.value} (width >= ${N})`:`(width >= ${N})`,_.nodes)]},{compounds:1}),f.functional("@min",(_,U)=>{let N=M.
get(U);if(N===null)return null;_.nodes=[Mt("@container",U.modifier?`${U.modifier.value} (width >= ${N})`:`(width >= ${N})`,_.nodes)]},{compounds:1})},(_,U)=>I(_,U,"asc",M)),f.suggest("@min",()=>Array.from(P.keys()).filter(_=>_!==null)),f.suggest(
"@",()=>Array.from(P.keys()).filter(_=>_!==null))}}return d("portrait",["@media (orientation: portrait)"]),d("landscape",["@media (orientation: landscape)"]),d("ltr",['&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *)']),d("rtl",['&:where(:dir\
(rtl), [dir="rtl"], [dir="rtl"] *)']),d("dark",["@media (prefers-color-scheme: dark)"]),d("starting",["@starting-style"]),d("print",["@media print"]),d("forced-colors",["@media (forced-colors: active)"]),d("inverted-colors",["@media (invert\
ed-colors: inverted)"]),d("pointer-none",["@media (pointer: none)"]),d("pointer-coarse",["@media (pointer: coarse)"]),d("pointer-fine",["@media (pointer: fine)"]),d("any-pointer-none",["@media (any-pointer: none)"]),d("any-pointer-coarse",[
"@media (any-pointer: coarse)"]),d("any-pointer-fine",["@media (any-pointer: fine)"]),d("noscript",["@media (scripting: none)"]),f}function uS(l){if(l.includes("=")){let[f,...d]=at(l,"="),u=d.join("=").trim();if(u[0]==="'"||u[0]==='"')return l;
if(u.length>1){let g=u[u.length-1];if(u[u.length-2]===" "&&(g==="i"||g==="I"||g==="s"||g==="S"))return`${f}="${u.slice(0,-2)}" ${g}`}return`${f}="${u}"`}return l}function hm(l,f){Ue(l,d=>{if(d.kind==="at-rule"&&d.name==="@slot")return we.ReplaceSkip(
f);if(d.kind==="at-rule"&&(d.name==="@keyframes"||d.name==="@property"))return Object.assign(d,ht([Mt(d.name,d.params,d.nodes)])),we.Skip})}function p0(l,f){let d=0;return Ue(l,u=>{if(u.kind!=="at-rule"||u.name!=="@variant")return;let g=[],
C=at(u.params,",");for(let[y,A]of C.entries()){let D=qt("&",y===C.length-1?u.nodes:u.nodes.map(nr)),I=at(A,":");for(let P=I.length-1;P>=0;--P){let M=I[P].trim();if(!M)throw new Error("Cannot use `@variant` with empty variant");let _=f.parseVariant(
M);if(_===null)throw new Error(`Cannot use \`@variant\` with unknown variant: ${M}`);if(m0(D,_,f.variants)===null)throw new Error(`Cannot use \`@variant\` with variant: ${M}`)}D.selector==="&"?g.push(...D.nodes):g.push(D)}return d|=32,we.Replace(
g)}),d}function A4(l,f){let d=o4(l),u=T4(l),g=new Kt(U=>vP(U,_)),C=null,y=-1,A=new Kt(U=>Array.from(gP(U,_))),D=new Kt(U=>new Kt(N=>{let Z=_4(N,_,U);try{let j=Z.map(J=>J.node);f0(j,_),p0(j,_)}catch{return[]}return Z})),I=new Kt(U=>{for(let N of xu(
U))l.markUsedVariable(N)});function P(U){let N=[];for(let Z of U){let j=!0,{astNodes:J}=gm([Z],_,{onInvalidCandidate(){j=!1}});f&&Ue(J,ee=>(ee.src??(ee.src=f),we.Continue)),J=mi(J,_,0),N.push(j?J:[])}return N}function M(U){return P(U).map(N=>N.
length>0?Nn(N):null)}let _={theme:l,utilities:d,variants:u,invalidCandidates:new Set,important:!1,candidatesToCss:M,candidatesToAst:P,getClassOrder(U){return L4(this,U)},getClassList(){return k4(this)},getVariants(){return S4(this)},parseCandidate(U){
return A.get(U)},parseVariant(U){return g.get(U)},compileAstNodes(U,N=1){return D.get(N).get(U)},printCandidate(U){return xP(_,U)},printVariant(U){return r0(U)},getVariantOrder(){if(C!==null&&y===g.size)return C;let U=Array.from(g.values());
U.sort((J,ee)=>this.variants.compare(J,ee));let N=new Map,Z,j=0;for(let J of U)J!==null&&(Z!==void 0&&this.variants.compare(Z,J)!==0&&j++,N.set(J,j),Z=J);return C=N,y=g.size,N},resolveThemeValue(U,N=!0){let Z=U.lastIndexOf("/"),j=null;Z!==-1&&
(j=U.slice(Z+1).trim(),U=U.slice(0,Z).trim());let J=l.resolve(null,[U],N?1:0)??void 0;return j&&J?mo(J,j):J},trackUsedVariables(U){I.get(U)},canonicalizeCandidates(U,N){return C4(this,U,N)},storage:{}};return _}var cS=["container-type","poi\
nter-events","visibility","position","inset","inset-inline","inset-block","inset-inline-start","inset-inline-end","inset-block-start","inset-block-end","top","right","bottom","left","isolation","z-index","order","grid-column","grid-column-s\
tart","grid-column-end","grid-row","grid-row-start","grid-row-end","float","clear","--tw-container-component","margin","margin-inline","margin-block","margin-inline-start","margin-inline-end","margin-block-start","margin-block-end","margin-\
top","margin-right","margin-bottom","margin-left","box-sizing","display","field-sizing","aspect-ratio","height","max-height","min-height","width","max-width","min-width","flex","flex-shrink","flex-grow","flex-basis","table-layout","caption-\
side","border-collapse","border-spacing","transform-origin","translate","--tw-translate-x","--tw-translate-y","--tw-translate-z","scale","--tw-scale-x","--tw-scale-y","--tw-scale-z","rotate","--tw-rotate-x","--tw-rotate-y","--tw-rotate-z","\
--tw-skew-x","--tw-skew-y","transform","zoom","animation","cursor","touch-action","--tw-pan-x","--tw-pan-y","--tw-pinch-zoom","resize","scroll-snap-type","--tw-scroll-snap-strictness","scroll-snap-align","scroll-snap-stop","scroll-margin","\
scroll-margin-inline","scroll-margin-block","scroll-margin-inline-start","scroll-margin-inline-end","scroll-margin-block-start","scroll-margin-block-end","scroll-margin-top","scroll-margin-right","scroll-margin-bottom","scroll-margin-left",
"scroll-padding","scroll-padding-inline","scroll-padding-block","scroll-padding-inline-start","scroll-padding-inline-end","scroll-padding-block-start","scroll-padding-block-end","scroll-padding-top","scroll-padding-right","scroll-padding-bo\
ttom","scroll-padding-left","scrollbar-width","scrollbar-color","scrollbar-gutter","list-style-position","list-style-type","list-style-image","appearance","columns","break-before","break-inside","break-after","grid-auto-columns","grid-auto-\
flow","grid-auto-rows","grid-template-columns","grid-template-rows","flex-direction","flex-wrap","place-content","place-items","align-content","align-items","justify-content","justify-items","gap","column-gap","row-gap","--tw-space-x-revers\
e","--tw-space-y-reverse","divide-x-width","divide-y-width","--tw-divide-y-reverse","divide-style","divide-color","place-self","align-self","justify-self","overflow","overflow-x","overflow-y","overscroll-behavior","overscroll-behavior-x","o\
verscroll-behavior-y","scroll-behavior","border-radius","border-start-radius","border-end-radius","border-top-radius","border-right-radius","border-bottom-radius","border-left-radius","border-start-start-radius","border-start-end-radius","b\
order-end-end-radius","border-end-start-radius","border-top-left-radius","border-top-right-radius","border-bottom-right-radius","border-bottom-left-radius","border-width","border-inline-width","border-block-width","border-inline-start-width",
"border-inline-end-width","border-block-start-width","border-block-end-width","border-top-width","border-right-width","border-bottom-width","border-left-width","border-style","border-inline-style","border-block-style","border-inline-start-s\
tyle","border-inline-end-style","border-block-start-style","border-block-end-style","border-top-style","border-right-style","border-bottom-style","border-left-style","border-color","border-inline-color","border-block-color","border-inline-s\
tart-color","border-inline-end-color","border-block-start-color","border-block-end-color","border-top-color","border-right-color","border-bottom-color","border-left-color","background-color","background-image","--tw-gradient-position","--tw\
-gradient-stops","--tw-gradient-via-stops","--tw-gradient-from","--tw-gradient-from-position","--tw-gradient-via","--tw-gradient-via-position","--tw-gradient-to","--tw-gradient-to-position","mask-image","--tw-mask-top","--tw-mask-top-from-c\
olor","--tw-mask-top-from-position","--tw-mask-top-to-color","--tw-mask-top-to-position","--tw-mask-right","--tw-mask-right-from-color","--tw-mask-right-from-position","--tw-mask-right-to-color","--tw-mask-right-to-position","--tw-mask-bott\
om","--tw-mask-bottom-from-color","--tw-mask-bottom-from-position","--tw-mask-bottom-to-color","--tw-mask-bottom-to-position","--tw-mask-left","--tw-mask-left-from-color","--tw-mask-left-from-position","--tw-mask-left-to-color","--tw-mask-l\
eft-to-position","--tw-mask-linear","--tw-mask-linear-position","--tw-mask-linear-from-color","--tw-mask-linear-from-position","--tw-mask-linear-to-color","--tw-mask-linear-to-position","--tw-mask-radial","--tw-mask-radial-shape","--tw-mask\
-radial-size","--tw-mask-radial-position","--tw-mask-radial-from-color","--tw-mask-radial-from-position","--tw-mask-radial-to-color","--tw-mask-radial-to-position","--tw-mask-conic","--tw-mask-conic-position","--tw-mask-conic-from-color","-\
-tw-mask-conic-from-position","--tw-mask-conic-to-color","--tw-mask-conic-to-position","box-decoration-break","background-size","background-attachment","background-clip","background-position","background-repeat","background-origin","mask-co\
mposite","mask-mode","mask-type","mask-size","mask-clip","mask-position","mask-repeat","mask-origin","fill","stroke","stroke-width","object-fit","object-position","padding","padding-inline","padding-block","padding-inline-start","padding-in\
line-end","padding-block-start","padding-block-end","padding-top","padding-right","padding-bottom","padding-left","text-align","text-indent","vertical-align","font-family","font-feature-settings","font-size","line-height","font-weight","let\
ter-spacing","text-wrap","overflow-wrap","word-break","text-overflow","hyphens","white-space","tab-size","color","text-transform","font-style","font-stretch","font-variant-numeric","text-decoration-line","text-decoration-color","text-decora\
tion-style","text-decoration-thickness","text-underline-offset","-webkit-font-smoothing","placeholder-color","caret-color","accent-color","color-scheme","opacity","background-blend-mode","mix-blend-mode","box-shadow","--tw-shadow","--tw-sha\
dow-color","--tw-ring-shadow","--tw-ring-color","--tw-inset-shadow","--tw-inset-shadow-color","--tw-inset-ring-shadow","--tw-inset-ring-color","--tw-ring-offset-width","--tw-ring-offset-color","outline","outline-width","outline-offset","out\
line-color","--tw-blur","--tw-brightness","--tw-contrast","--tw-drop-shadow","--tw-grayscale","--tw-hue-rotate","--tw-invert","--tw-saturate","--tw-sepia","filter","--tw-backdrop-blur","--tw-backdrop-brightness","--tw-backdrop-contrast","--\
tw-backdrop-grayscale","--tw-backdrop-hue-rotate","--tw-backdrop-invert","--tw-backdrop-opacity","--tw-backdrop-saturate","--tw-backdrop-sepia","backdrop-filter","transition-property","transition-behavior","transition-delay","transition-dur\
ation","transition-timing-function","will-change","contain","content","forced-color-adjust"];function R4(l,f){let d=l.length,u=f.length,g=d<u?d:u;for(let C=0;C<g;C++){let y=l.charCodeAt(C),A=f.charCodeAt(C);if(y>=48&&y<=57&&A>=48&&A<=57){let D=C,
I=C+1,P=C,M=C+1;for(y=l.charCodeAt(I);y>=48&&y<=57;)y=l.charCodeAt(++I);for(A=f.charCodeAt(M);A>=48&&A<=57;)A=f.charCodeAt(++M);let _=l.slice(D,I),U=f.slice(P,M),N=Number(_)-Number(U);if(N)return N;if(_<U)return-1;if(_>U)return 1;continue}if(y!==
A)return y-A}return l.length-f.length}function gm(l,f,{onInvalidCandidate:d,respectImportant:u}={}){let g=new Map,C=[],y=new Map;for(let I of l){if(f.invalidCandidates.has(I)){d?.(I);continue}let P=f.parseCandidate(I);if(P.length===0){d?.(I);
continue}y.set(I,P)}let A=0;(u??!0)&&(A|=1);let D=y.size>1?f.getVariantOrder():null;for(let[I,P]of y){let M=!1;for(let _ of P){let U=f.compileAstNodes(_,A);if(U.length!==0){M=!0;for(let{node:N,propertySort:Z}of U){let j=0n;if(D!==null)for(let J of _.
variants)j|=1n<<BigInt(D.get(J));g.set(N,{properties:Z,variants:j,candidate:I}),C.push(N)}}}M||d?.(I)}return C.sort((I,P)=>{let M=g.get(I),_=g.get(P);if(M.variants-_.variants!==0n)return Number(M.variants-_.variants);let U=0;for(;U<M.properties.
order.length&&U<_.properties.order.length&&M.properties.order[U]===_.properties.order[U];)U+=1;return(M.properties.order[U]??1/0)-(_.properties.order[U]??1/0)||_.properties.count-M.properties.count||R4(M.candidate,_.candidate)}),{astNodes:C,
nodeSorting:g}}function _4(l,f,d){let u=E4(l,f);if(u.length===0)return[];let g=f.important&&!!(d&1),C=[],y=`.${xr(l.raw)}`;for(let A of u){let D=D4(A);(l.important||g)&&dS(A);let I={kind:"rule",selector:y,nodes:A};for(let P of l.variants)if(m0(
I,P,f.variants)===null)return[];C.push({node:I,propertySort:D})}return C}function m0(l,f,d,u=0){if(f.kind==="arbitrary"){if(f.relative&&u===0)return null;let C=Sa(f.selector,l.nodes);C.kind==="at-rule"&&C.name==="@scope"&&(C.nodes=[Oa({source:"\
user"},l.nodes)],C=Oa({source:"variant"},[C])),l.nodes=[C];return}let{applyFn:g}=d.get(f.root);if(f.kind==="compound"){let C=Mt("@slot");if(m0(C,f.variant,d,u+1)===null||f.root==="not"&&C.nodes.length>1)return null;for(let y of C.nodes)if(y.
kind!=="rule"&&y.kind!=="at-rule"||g(y,f)===null)return null;Ue(C.nodes,y=>{if((y.kind==="rule"||y.kind==="at-rule")&&y.nodes.length<=0)return y.nodes=l.nodes,we.Skip}),l.nodes=C.nodes;return}if(g(l,f)===null)return null}function fS(l){let f=l.
options?.types??[];return f.length>1&&f.includes("any")}function E4(l,f){if(l.kind==="arbitrary"){let y=l.value;return l.modifier&&(y=Ka(y,l.modifier,f.theme)),y===null?[]:[[x(l.property,y)]]}let d=f.utilities.get(l.root)??[],u=[],g=d.filter(
y=>!fS(y));for(let y of g){if(y.kind!==l.kind)continue;let A=y.compileFn(l);if(A!==void 0){if(A===null){if(y.options?.types?.length)return u;continue}u.push(A)}}if(u.length>0)return u;let C=d.filter(y=>fS(y));for(let y of C){if(y.kind!==l.kind)
continue;let A=y.compileFn(l);if(A!==void 0){if(A===null){if(y.options?.types?.length)return u;continue}u.push(A)}}return u}function dS(l){for(let f of l)f.kind!=="at-root"&&(f.kind==="declaration"?f.important=!0:(f.kind==="rule"||f.kind===
"at-rule")&&dS(f.nodes))}function D4(l){let f=new Set,d=0,u=l.slice(),g=!1;for(;u.length>0;){let C=u.shift();if(C.kind==="declaration"){if(C.value===void 0||(d++,g))continue;if(C.property==="--tw-sort"){let A=cS.indexOf(C.value??"");if(A!==
-1){f.add(A),g=!0;continue}}let y=cS.indexOf(C.property);y!==-1&&f.add(y)}else if(C.kind==="rule"||C.kind==="at-rule")for(let y of C.nodes)u.push(y)}return{order:Array.from(f).sort((C,y)=>C-y),count:d}}function h0(l,f){let d=0,u=Sa("&",l),g=new Set,
C=new Kt(()=>new Set),y=new Kt(()=>new Set);Ue([u],(M,_)=>{if(M.kind==="at-rule"){if(M.name==="@keyframes")return Ue(M.nodes,U=>{if(U.kind==="at-rule"&&U.name==="@apply")throw new Error("You cannot use `@apply` inside `@keyframes`.")}),we.Skip;
if(M.name==="@utility"){let U=M.params.replace(/-\*$/,"");y.get(U).add(M),Ue(M.nodes,N=>{if(!(N.kind!=="at-rule"||N.name!=="@apply")){g.add(M);for(let Z of pS(N,f))C.get(M).add(Z)}});return}if(M.name==="@apply"){if(_.parent===null)return;d|=
1,g.add(_.parent);for(let U of pS(M,f))for(let N of _.path())g.has(N)&&C.get(N).add(U)}}});let A=new Set,D=[],I=new Set;function P(M,_=[]){if(!A.has(M)){if(I.has(M)){let U=_[(_.indexOf(M)+1)%_.length];throw M.kind==="at-rule"&&M.name==="@ut\
ility"&&U.kind==="at-rule"&&U.name==="@utility"&&Ue(M.nodes,N=>{if(N.kind!=="at-rule"||N.name!=="@apply")return;let Z=N.params.split(/\s+/g);for(let j of Z)for(let J of f.parseCandidate(j))switch(J.kind){case"arbitrary":break;case"static":case"\
functional":if(U.params.replace(/-\*$/,"")===J.root)throw new Error(`You cannot \`@apply\` the \`${j}\` utility here because it creates a circular dependency.`);break;default:}}),new Error(`Circular dependency detected:

${Nn([M])}
Relies on:

${Nn([U])}`)}I.add(M);for(let U of C.get(M))for(let N of y.get(U))_.push(M),P(N,_),_.pop();A.add(M),I.delete(M),D.push(M)}}for(let M of g)P(M);for(let M of D)"nodes"in M&&Ue(M.nodes,_=>{if(_.kind!=="at-rule"||_.name!=="@apply")return;let U=_.
params.split(/(\s+)/g),N={},Z=[],j=[],J=0;for(let[ee,W]of U.entries())ee%2===0&&(W[0]==="-"&&W[1]==="-"?j.push(W):Z.push(W),N[W]=J),J+=W.length;if(j.length){if(Z.length===0)return we.Skip;let ee=j.join(" ");throw new Error(`You cannot use \`\
@apply\` with both mixins and utilities. Please move \`@apply ${ee}\` into a separate rule.`)}if(_.nodes.length>0&&Z.length){let ee=Z.join(" ");throw new Error(`The rule \`@apply ${ee}\` must not have a body.`)}{let ee=Object.keys(N),W=gm(ee,
f,{respectImportant:!1,onInvalidCandidate:he=>{if(f.theme.prefix&&!he.startsWith(f.theme.prefix))throw new Error(`Cannot apply unprefixed utility class \`${he}\`. Did you mean \`${f.theme.prefix}:${he}\`?`);if(f.invalidCandidates.has(he))throw new Error(
`Cannot apply utility class \`${he}\` because it has been explicitly disabled: https://tailwindcss.com/docs/detecting-classes-in-source-files#explicitly-excluding-classes`);let ve=at(he,":");if(ve.length>1){let et=ve.pop();if(f.candidatesToCss(
[et])[0]){let nt=f.candidatesToCss(ve.map(Ut=>`${Ut}:[--tw-variant-check:1]`)),gt=ve.filter((Ut,wr)=>nt[wr]===null);if(gt.length>0){if(gt.length===1)throw new Error(`Cannot apply utility class \`${he}\` because the ${gt.map(Ut=>`\`${Ut}\``)}\
 variant does not exist.`);{let Ut=new Intl.ListFormat("en",{style:"long",type:"conjunction"});throw new Error(`Cannot apply utility class \`${he}\` because the ${Ut.format(gt.map(wr=>`\`${wr}\``))} variants do not exist.`)}}}}throw f.theme.
size===0?new Error(`Cannot apply unknown utility class \`${he}\`. Are you using CSS modules or similar and missing \`@reference\`? https://tailwindcss.com/docs/functions-and-directives#reference-directive`):new Error(`Cannot apply unknown u\
tility class \`${he}\``)}}),pe=_.src,ye=W.astNodes.map(he=>{let ve=W.nodeSorting.get(he)?.candidate,et=ve?N[ve]:void 0;if(he=nr(he),!pe||!ve||et===void 0)return Ue([he],gt=>{gt.src=pe}),he;let nt=[pe[0],pe[1],pe[2]];return nt[1]+=7+et,nt[2]=
nt[1]+ve.length,Ue([he],gt=>{gt.src=nt}),he}),be=[];for(let he of ye)if(he.kind==="rule")for(let ve of he.nodes)be.push(ve);else be.push(he);return we.Replace(be)}});return d}function*pS(l,f){for(let d of l.params.split(/\s+/g))for(let u of f.
parseCandidate(d))switch(u.kind){case"arbitrary":break;case"static":case"functional":yield u.root;break;default:}}async function mS(l,f,d,u=0,g=!1){let C=0,y=[];return Ue(l,A=>{if(A.kind==="at-rule"&&(A.name==="@import"||A.name==="@referenc\
e")){let D=M4(yt(A.params));if(D===null)return;A.name==="@reference"&&(D.media="reference"),C|=2;let{uri:I,layer:P,media:M,supports:_}=D;if(I.startsWith("data:")||I.startsWith("http://")||I.startsWith("https://"))return;let U=Oa({},[]);return y.
push((async()=>{if(u>100)throw new Error(`Exceeded maximum recursion depth while resolving \`${I}\` in \`${f}\`)`);let N=await d(I,f),Z=fs(N.content,{from:g?N.path:void 0});await mS(Z,N.base,d,u+1,g),U.nodes=P4(A,[Oa({base:N.base},Z)],P,M,_)})()),
we.ReplaceSkip(U)}}),y.length>0&&await Promise.all(y),C}function M4(l){let f,d=null,u=null,g=null;for(let C=0;C<l.length;C++){let y=l[C];if(y.kind!=="separator"){if(y.kind==="word"&&!f){if(!y.value||y.value[0]!=='"'&&y.value[0]!=="'")return null;
f=y.value.slice(1,-1);continue}if(y.kind==="function"&&y.value.toLowerCase()==="url"||!f)return null;if((y.kind==="word"||y.kind==="function")&&y.value.toLowerCase()==="layer"){if(d)return null;if(g)throw new Error("`layer(\u2026)` in an `@impor\
t` should come before any other functions or conditions");"nodes"in y?d=St(y.nodes):d="";continue}if(y.kind==="function"&&y.value.toLowerCase()==="supports"){if(g)return null;g=St(y.nodes);continue}u=St(l.slice(C));break}}return f?{uri:f,layer:d,
media:u,supports:g}:null}function P4(l,f,d,u,g){let C=f;if(d!==null){let y=Mt("@layer",d,C);y.src=l.src,C=[y]}if(u!==null){let y=Mt("@media",u,C);y.src=l.src,C=[y]}if(g!==null){let y=Mt("@supports",g[0]==="("?g:`(${g})`,C);y.src=l.src,C=[y]}
return C}function Tu(l,f=null){return Array.isArray(l)&&l.length===2&&typeof l[1]=="object"&&typeof l[1]!==null?f?l[1][f]??null:l[0]:Array.isArray(l)&&f===null?l.join(", "):typeof l=="string"&&f===null?l:null}function O4(l,{theme:f},d){for(let u of d){
let g=g0([u]);g&&l.theme.clearNamespace(`--${g}`,4)}for(let[u,g]of N4(f)){if(typeof g!="string"&&typeof g!="number")continue;if(typeof g=="string"&&(g=g.replace(/<alpha-value>/g,"1")),u[0]==="opacity"&&(typeof g=="number"||typeof g=="string")){
let y=typeof g=="string"?parseFloat(g):g;y>=0&&y<=1&&(g=y*100+"%")}let C=g0(u);C&&l.theme.add(`--${C}`,""+g,7)}if(Object.hasOwn(f,"fontFamily")){let u=5;{let g=Tu(f.fontFamily.sans);g&&l.theme.hasDefault("--font-sans")&&(l.theme.add("--defa\
ult-font-family",g,u),l.theme.add("--default-font-feature-settings",Tu(f.fontFamily.sans,"fontFeatureSettings")??"normal",u),l.theme.add("--default-font-variation-settings",Tu(f.fontFamily.sans,"fontVariationSettings")??"normal",u))}{let g=Tu(
f.fontFamily.mono);g&&l.theme.hasDefault("--font-mono")&&(l.theme.add("--default-mono-font-family",g,u),l.theme.add("--default-mono-font-feature-settings",Tu(f.fontFamily.mono,"fontFeatureSettings")??"normal",u),l.theme.add("--default-mono-\
font-variation-settings",Tu(f.fontFamily.mono,"fontVariationSettings")??"normal",u))}}return f}function N4(l){let f=[];return hS(l,[],(d,u)=>{if(q4(d))return f.push([u,d]),1;if(U4(d)){f.push([u,d[0]]);for(let g of Reflect.ownKeys(d[1]))f.push(
[[...u,`-${g}`],d[1][g]]);return 1}if(Array.isArray(d)&&d.every(g=>typeof g=="string"))return u[0]==="fontSize"?(f.push([u,d[0]]),d.length>=2&&f.push([[...u,"-line-height"],d[1]])):f.push([u,d.join(", ")]),1}),f}var B4={borderWidth:"border-\
width",outlineWidth:"outline-width",ringColor:"ring-color",ringWidth:"ring-width",transitionDuration:"transition-duration",transitionTimingFunction:"transition-timing-function"},z4={animation:"animate",aspectRatio:"aspect",borderRadius:"rad\
ius",boxShadow:"shadow",colors:"color",containers:"container",fontFamily:"font",fontSize:"text",letterSpacing:"tracking",lineHeight:"leading",maxWidth:"container",screens:"breakpoint",transitionTimingFunction:"ease"},F4=/^[a-zA-Z0-9-_%/.]+$/;
function g0(l){let f=B4[l[0]];if(f&&l[1]==="DEFAULT")return`default-${f}`;if(l[0]==="container")return null;for(let u of l)if(!F4.test(u))return null;let d=z4[l[0]];return d&&(l=l.slice(),l[0]=d),l.map((u,g,C)=>u==="1"&&g!==C.length-1?"":u).
map((u,g)=>(u=u.replaceAll(".","_"),(g===0||u.startsWith("-")||u==="lineHeight")&&(u=u.replace(/([a-z])([A-Z])/g,(C,y,A)=>`${y}-${A.toLowerCase()}`)),u)).filter((u,g)=>u!=="DEFAULT"||g!==l.length-1).join("-")}function q4(l){return typeof l==
"number"||typeof l=="string"}function U4(l){if(!Array.isArray(l)||l.length!==2||typeof l[0]!="string"&&typeof l[0]!="number"||l[1]===void 0||l[1]===null||typeof l[1]!="object")return!1;for(let f of Reflect.ownKeys(l[1]))if(typeof f!="string"||
typeof l[1][f]!="string"&&typeof l[1][f]!="number")return!1;return!0}function hS(l,f=[],d){for(let u of Reflect.ownKeys(l)){let g=l[u];if(g==null)continue;let C=[...f,u],y=d(g,C)??0;if(y!==1&&(y===2||!(!Array.isArray(g)&&typeof g!="object")&&
hS(g,C,d)===2))return 2}}function gS(l){let f=[];for(let d of at(l,".")){if(!d.includes("[")){f.push(d);continue}let u=0;for(;;){let g=d.indexOf("[",u),C=d.indexOf("]",g);if(g===-1||C===-1)break;g>u&&f.push(d.slice(u,g)),f.push(d.slice(g+1,
C)),u=C+1}u<=d.length-1&&f.push(d.slice(u))}return f}function vf(l){if(Object.prototype.toString.call(l)!=="[object Object]")return!1;let f=Object.getPrototypeOf(l);return f===null||Object.getPrototypeOf(f)===null}function v0(l,f,d,u=[]){for(let g of f)
if(g!=null)for(let C of Reflect.ownKeys(g)){u.push(C);let y=d(l[C],g[C],u);y!==void 0?l[C]=y:!vf(l[C])||!vf(g[C])?l[C]=g[C]:l[C]=v0({},[l[C],g[C]],d,u),u.pop()}return l}function vS(l,f,d){return function(u,g){let C=u.lastIndexOf("/"),y=null;
C!==-1&&(y=u.slice(C+1).trim(),u=u.slice(0,C).trim());let A=(()=>{let D=gS(u),[I,P]=H4(l.theme,D),M=d(xS(f()??{},D)??null);if(typeof M=="string"&&(M=M.replace("<alpha-value>","1")),typeof I!="object")return typeof P!="object"&&P&4?M??I:I;if(M!==
null&&typeof M=="object"&&!Array.isArray(M)){let _=v0({},[M],(U,N)=>N);if(I===null&&Object.hasOwn(M,"__CSS_VALUES__")){let U={};for(let N in M.__CSS_VALUES__)U[N]=M[N],delete _[N];I=U}for(let U in I)U!=="__CSS_VALUES__"&&(M?.__CSS_VALUES__?.[U]&
4&&xS(_,U.split("-"))!==void 0||(_[fn(U)]=I[U]));return _}if(Array.isArray(I)&&Array.isArray(P)&&Array.isArray(M)){let _=I[0],U=I[1];P[0]&4&&(_=M[0]??_);for(let N of Object.keys(U))P[1][N]&4&&(U[N]=M[1][N]??U[N]);return[_,U]}return D.length>
1&&I!==null&&typeof I=="object"&&!Array.isArray(I)&&"DEFAULT"in I?I.DEFAULT:I??M})();return y&&typeof A=="string"&&(A=mo(A,y)),A??g}}function H4(l,f){if(f.length===1&&f[0].startsWith("--"))return[l.get([f[0]]),l.getOptions(f[0])];let d=g0(f),
u=new Map,g=new Kt(()=>new Map),C=l.namespace(`--${d}`);if(C.size===0)return[null,0];let y=new Map;for(let[P,M]of C){if(!P||!P.includes("--")){u.set(P,M),y.set(P,l.getOptions(P?`--${d}-${P}`:`--${d}`));continue}let _=P.indexOf("--"),U=P.slice(
0,_),N=P.slice(_+2);N=N.replace(/-([a-z])/g,(Z,j)=>j.toUpperCase()),g.get(U===""?null:U).set(N,[M,l.getOptions(`--${d}${P}`)])}let A=l.getOptions(`--${d}`);for(let[P,M]of g){let _=u.get(P);if(typeof _!="string")continue;let U={},N={};for(let[
Z,[j,J]]of M)U[Z]=j,N[Z]=J;u.set(P,[_,U]),y.set(P,[A,N])}let D={},I={};for(let[P,M]of u)bS(D,[P??"DEFAULT"],M);for(let[P,M]of y)bS(I,[P??"DEFAULT"],M);return f[f.length-1]==="DEFAULT"?[D?.DEFAULT??null,I.DEFAULT??0]:f.length>1&&"DEFAULT"in D&&
Object.keys(D).length===1?[D.DEFAULT,I.DEFAULT??0]:(D.__CSS_VALUES__=I,[D,I])}function xS(l,f){for(let d=0;d<f.length;++d){let u=f[d];if(l==null||typeof l!="object"||!Object.hasOwn(l,u)){if(f[d+1]===void 0)return;f[d+1]=`${u}-${f[d+1]}`;continue}
l=l[u]}return l}function bS(l,f,d){for(let u of f.slice(0,-1))l[u]===void 0&&(l[u]={}),l=l[u];l[f[f.length-1]]=d}var yS=/^[a-z@][a-zA-Z0-9/%._-]*$/;function wS({designSystem:l,ast:f,resolvedConfig:d,featuresRef:u,referenceMode:g,src:C}){let y={
addBase(A){if(g)return;let D=bs(A);u.current|=f0(D,l);let I=Mt("@layer","base",D);Ue([I],P=>{P.src=C}),f.push(I)},addVariant(A,D){if(!iS.test(A))throw new Error(`\`addVariant('${A}')\` defines an invalid variant name. Variants should only co\
ntain alphanumeric, dashes, or underscore characters and start with a lowercase letter or number.`);if(typeof D=="string"){if(D.includes(":merge("))return}else if(Array.isArray(D)){if(D.some(P=>P.includes(":merge(")))return}else if(typeof D==
"object"){let P=function(M,_){return Object.entries(M).some(([U,N])=>U.includes(_)||typeof N=="object"&&P(N,_))};var I=P;if(P(D,":merge("))return}typeof D=="string"||Array.isArray(D)?l.variants.static(A,P=>{P.nodes=kS(D,P.nodes)},{compounds:gf(
typeof D=="string"?[D]:D)}):typeof D=="object"&&l.variants.fromAst(A,bs(D),l)},matchVariant(A,D,I){function P(_,U,N){let Z=D(_,{modifier:U?.value??null});return kS(Z,N)}try{let _=D("a",{modifier:null});if(typeof _=="string"&&_.includes(":me\
rge(")||Array.isArray(_)&&_.some(U=>U.includes(":merge(")))return}catch{}let M=Object.keys(I?.values??{});l.variants.group(()=>{l.variants.functional(A,(_,U)=>{if(!U.value){if(I?.values&&"DEFAULT"in I.values){_.nodes=P(I.values.DEFAULT,U.modifier,
_.nodes);return}return null}if(U.value.kind==="arbitrary")_.nodes=P(U.value.value,U.modifier,_.nodes);else if(U.value.kind==="named"&&I?.values){if(!Object.hasOwn(I.values,U.value.value))return null;let N=I.values[U.value.value];if(typeof N!=
"string")return null;_.nodes=P(N,U.modifier,_.nodes)}else return null})},(_,U)=>{if(_.kind!=="functional"||U.kind!=="functional")return 0;let N=_.value?_.value.value:"DEFAULT",Z=U.value?U.value.value:"DEFAULT",j=(I?.values&&Object.hasOwn(I.
values,N)?I.values[N]:void 0)??N,J=(I?.values&&Object.hasOwn(I.values,Z)?I.values[Z]:void 0)??Z;if(I&&typeof I.sort=="function")return I.sort({value:j,modifier:_.modifier?.value??null},{value:J,modifier:U.modifier?.value??null});let ee=M.indexOf(
N),W=M.indexOf(Z);return ee=ee===-1?M.length:ee,W=W===-1?M.length:W,ee!==W?ee-W:j<J?-1:1}),l.variants.suggest(A,()=>Object.keys(I?.values??{}).filter(_=>_!=="DEFAULT"))},addUtilities(A){A=Array.isArray(A)?A:[A];let D=A.flatMap(P=>Object.entries(
P));D=D.flatMap(([P,M])=>at(P,",").map(_=>[_.trim(),M]));let I=new Kt(()=>[]);for(let[P,M]of D){if(P.startsWith("@keyframes ")){if(!g){let N=Sa(P,bs(M));Ue([N],Z=>{Z.src=C}),f.push(N)}continue}let _=xe(P),U=!1;if(Ue(_,N=>{if(N.kind==="selec\
tor"&&N.value[0]==="."&&yS.test(N.value.slice(1))){let Z=N.value;N.value="&";let j=w(_),J=Z.slice(1),ee=j==="&"?bs(M):[Sa(j,bs(M))];I.get(J).push(...ee),U=!0,N.value=Z;return}if(N.kind==="function"&&(N.value===":not"||N.value===":nth-child"||
N.value===":nth-last-child"))return we.Skip}),!U)throw new Error(`\`addUtilities({ '${P}' : \u2026 })\` defines an invalid utility selector. Utilities must be a single class name and start with a lowercase letter, eg. \`.scrollbar-none\`.`)}
for(let[P,M]of I)l.theme.prefix&&Ue(M,_=>{if(_.kind==="rule"){let U=xe(_.selector);Ue(U,N=>{N.kind==="selector"&&N.value[0]==="."&&(N.value=`.${l.theme.prefix}\\:${N.value.slice(1)}`)}),_.selector=w(U)}}),l.utilities.static(P,_=>{let U=M.map(
nr);return SS(U,P,_.raw),u.current|=h0(U,l),U})},matchUtilities(A,D){let I=D?.type?Array.isArray(D?.type)?D.type:[D.type]:["any"];for(let[M,_]of Object.entries(A)){let U=function({negative:N}){return Z=>{if(Z.value?.kind==="arbitrary"&&I.length>
0&&!I.includes("any")&&(Z.value.dataType&&!I.includes(Z.value.dataType)||!Z.value.dataType&&!Ca(Z.value.value,I)))return;let j=I.includes("color"),J=null,ee=!1;{let ye=D?.values??{};j&&(ye=Object.assign({inherit:"inherit",transparent:"trans\
parent",current:"currentcolor"},ye)),Z.value?Z.value.kind==="arbitrary"?J=Z.value.value:Z.value.fraction&&Object.hasOwn(ye,Z.value.fraction)?(J=ye[Z.value.fraction],ee=!0):Object.hasOwn(ye,Z.value.value)?J=ye[Z.value.value]:ye.__BARE_VALUE__&&
(J=ye.__BARE_VALUE__(Z.value)??null,ee=(Z.value.fraction!==null&&J?.includes("/"))??!1):J=ye.DEFAULT??null}if(J===null)return;let W;{let ye=D?.modifiers??null;Z.modifier?ye==="any"||Z.modifier.kind==="arbitrary"?W=Z.modifier.value:ye&&Object.
hasOwn(ye,Z.modifier.value)?W=ye[Z.modifier.value]:j&&!Number.isNaN(Number(Z.modifier.value))?W=`${Z.modifier.value}%`:W=null:W=null}if(Z.modifier&&W===null&&!ee)return Z.value?.kind==="arbitrary"?null:void 0;j&&W!==null&&(J=mo(J,W)),N&&(J=
`calc(${J} * -1)`);let pe=bs(_(J,{modifier:W}));return SS(pe,M,Z.raw),u.current|=h0(pe,l),pe}};var P=U;if(!yS.test(M))throw new Error(`\`matchUtilities({ '${M}' : \u2026 })\` defines an invalid utility name. Utilities should be alphanumeric and s\
tart with a lowercase letter, eg. \`scrollbar\`.`);D?.supportsNegativeValues&&l.utilities.functional(`-${M}`,U({negative:!0}),{types:I}),l.utilities.functional(M,U({negative:!1}),{types:I}),l.utilities.suggest(M,()=>{let N=D?.values??{},Z=new Set(
Object.keys(N));Z.delete("__BARE_VALUE__"),Z.delete("__CSS_VALUES__"),Z.has("DEFAULT")&&(Z.delete("DEFAULT"),Z.add(null));let j=D?.modifiers??{},J=j==="any"?[]:Object.keys(j);return[{supportsNegative:D?.supportsNegativeValues??!1,values:Array.
from(Z),modifiers:J}]})}},addComponents(A,D){this.addUtilities(A,D)},matchComponents(A,D){this.matchUtilities(A,D)},theme:vS(l,()=>d.theme??{},A=>A),prefix(A){return A},config(A,D){let I=d;if(!A)return I;let P=gS(A);for(let M=0;M<P.length;++M){
let _=P[M];if(I[_]===void 0)return D;I=I[_]}return I??D}};return y.addComponents=y.addComponents.bind(y),y.matchComponents=y.matchComponents.bind(y),y}function bs(l){let f=[];l=Array.isArray(l)?l:[l];let d=l.flatMap(u=>Object.entries(u));for(let[
u,g]of d)if(g!=null&&g!==!1)if(typeof g!="object"){if(!u.startsWith("--")){if(g==="@slot"){f.push(Sa(u,[Mt("@slot")]));continue}u=u.replace(/([A-Z])/g,"-$1").toLowerCase()}f.push(x(u,String(g)))}else if(Array.isArray(g))for(let C of g)typeof C==
"string"?f.push(x(u,C)):f.push(Sa(u,bs(C)));else f.push(Sa(u,bs(g)));return f}function kS(l,f){return(typeof l=="string"?[l]:l).flatMap(d=>{if(d.trim().endsWith("}")){let u=d.includes("@scope"),g=d.replace("}","{@slot}}"),C=fs(g);return u?(hm(
C,[Oa({source:"user"},f)]),Oa({source:"variant"},C)):(hm(C,f),C)}else{let u=Sa(d,f);return u.kind==="at-rule"&&u.name==="@scope"?(u.nodes=[Oa({source:"user"},f)],Oa({source:"variant"},[u])):u}})}function SS(l,f,d){Ue(l,u=>{if(u.kind==="rule"){
let g=xe(u.selector);Ue(g,C=>{C.kind==="selector"&&C.value===`.${f}`&&(C.value=`.${xr(d)}`)}),u.selector=w(g)}})}function V4(l,f){for(let d of j4(f))l.theme.addKeyframes(d)}function j4(l){let f=[];if("keyframes"in l.theme)for(let[d,u]of Object.
entries(l.theme.keyframes))f.push(Mt("@keyframes",d,bs(u)));return f}var CS={inherit:"inherit",current:"currentcolor",transparent:"transparent",black:"#000",white:"#fff",slate:{50:"oklch(98.4% 0.003 247.858)",100:"oklch(96.8% 0.007 247.896)",
200:"oklch(92.9% 0.013 255.508)",300:"oklch(86.9% 0.022 252.894)",400:"oklch(70.4% 0.04 256.788)",500:"oklch(55.4% 0.046 257.417)",600:"oklch(44.6% 0.043 257.281)",700:"oklch(37.2% 0.044 257.287)",800:"oklch(27.9% 0.041 260.031)",900:"oklch\
(20.8% 0.042 265.755)",950:"oklch(12.9% 0.042 264.695)"},gray:{50:"oklch(98.5% 0.002 247.839)",100:"oklch(96.7% 0.003 264.542)",200:"oklch(92.8% 0.006 264.531)",300:"oklch(87.2% 0.01 258.338)",400:"oklch(70.7% 0.022 261.325)",500:"oklch(55.\
1% 0.027 264.364)",600:"oklch(44.6% 0.03 256.802)",700:"oklch(37.3% 0.034 259.733)",800:"oklch(27.8% 0.033 256.848)",900:"oklch(21% 0.034 264.665)",950:"oklch(13% 0.028 261.692)"},zinc:{50:"oklch(98.5% 0 none)",100:"oklch(96.7% 0.001 286.37\
5)",200:"oklch(92% 0.004 286.32)",300:"oklch(87.1% 0.006 286.286)",400:"oklch(70.5% 0.015 286.067)",500:"oklch(55.2% 0.016 285.938)",600:"oklch(44.2% 0.017 285.786)",700:"oklch(37% 0.013 285.805)",800:"oklch(27.4% 0.006 286.033)",900:"oklch\
(21% 0.006 285.885)",950:"oklch(14.1% 0.005 285.823)"},neutral:{50:"oklch(98.5% 0 none)",100:"oklch(97% 0 none)",200:"oklch(92.2% 0 none)",300:"oklch(87% 0 none)",400:"oklch(70.8% 0 none)",500:"oklch(55.6% 0 none)",600:"oklch(43.9% 0 none)",
700:"oklch(37.1% 0 none)",800:"oklch(26.9% 0 none)",900:"oklch(20.5% 0 none)",950:"oklch(14.5% 0 none)"},stone:{50:"oklch(98.5% 0.001 106.423)",100:"oklch(97% 0.001 106.424)",200:"oklch(92.3% 0.003 48.717)",300:"oklch(86.9% 0.005 56.366)",400:"\
oklch(70.9% 0.01 56.259)",500:"oklch(55.3% 0.013 58.071)",600:"oklch(44.4% 0.011 73.639)",700:"oklch(37.4% 0.01 67.558)",800:"oklch(26.8% 0.007 34.298)",900:"oklch(21.6% 0.006 56.043)",950:"oklch(14.7% 0.004 49.25)"},mauve:{50:"oklch(98.5% \
0 none)",100:"oklch(96% 0.003 325.6)",200:"oklch(92.2% 0.005 325.62)",300:"oklch(86.5% 0.012 325.68)",400:"oklch(71.1% 0.019 323.02)",500:"oklch(54.2% 0.034 322.5)",600:"oklch(43.5% 0.029 321.78)",700:"oklch(36.4% 0.029 323.89)",800:"oklch(\
26.3% 0.024 320.12)",900:"oklch(21.2% 0.019 322.12)",950:"oklch(14.5% 0.008 326)"},olive:{50:"oklch(98.8% 0.003 106.5)",100:"oklch(96.6% 0.005 106.5)",200:"oklch(93% 0.007 106.5)",300:"oklch(88% 0.011 106.6)",400:"oklch(73.7% 0.021 106.9)",
500:"oklch(58% 0.031 107.3)",600:"oklch(46.6% 0.025 107.3)",700:"oklch(39.4% 0.023 107.4)",800:"oklch(28.6% 0.016 107.4)",900:"oklch(22.8% 0.013 107.4)",950:"oklch(15.3% 0.006 107.1)"},mist:{50:"oklch(98.7% 0.002 197.1)",100:"oklch(96.3% 0.\
002 197.1)",200:"oklch(92.5% 0.005 214.3)",300:"oklch(87.2% 0.007 219.6)",400:"oklch(72.3% 0.014 214.4)",500:"oklch(56% 0.021 213.5)",600:"oklch(45% 0.017 213.2)",700:"oklch(37.8% 0.015 216)",800:"oklch(27.5% 0.011 216.9)",900:"oklch(21.8% \
0.008 223.9)",950:"oklch(14.8% 0.004 228.8)"},taupe:{50:"oklch(98.6% 0.002 67.8)",100:"oklch(96% 0.002 17.2)",200:"oklch(92.2% 0.005 34.3)",300:"oklch(86.8% 0.007 39.5)",400:"oklch(71.4% 0.014 41.2)",500:"oklch(54.7% 0.021 43.1)",600:"oklch\
(43.8% 0.017 39.3)",700:"oklch(36.7% 0.016 35.7)",800:"oklch(26.8% 0.011 36.5)",900:"oklch(21.4% 0.009 43.1)",950:"oklch(14.7% 0.004 49.3)"},red:{50:"oklch(97.1% 0.013 17.38)",100:"oklch(93.6% 0.032 17.717)",200:"oklch(88.5% 0.062 18.334)",
300:"oklch(80.8% 0.114 19.571)",400:"oklch(70.4% 0.191 22.216)",500:"oklch(63.7% 0.237 25.331)",600:"oklch(57.7% 0.245 27.325)",700:"oklch(50.5% 0.213 27.518)",800:"oklch(44.4% 0.177 26.899)",900:"oklch(39.6% 0.141 25.723)",950:"oklch(25.8%\
 0.092 26.042)"},orange:{50:"oklch(98% 0.016 73.684)",100:"oklch(95.4% 0.038 75.164)",200:"oklch(90.1% 0.076 70.697)",300:"oklch(83.7% 0.128 66.29)",400:"oklch(75% 0.183 55.934)",500:"oklch(70.5% 0.213 47.604)",600:"oklch(64.6% 0.222 41.116\
)",700:"oklch(55.3% 0.195 38.402)",800:"oklch(47% 0.157 37.304)",900:"oklch(40.8% 0.123 38.172)",950:"oklch(26.6% 0.079 36.259)"},amber:{50:"oklch(98.7% 0.022 95.277)",100:"oklch(96.2% 0.059 95.617)",200:"oklch(92.4% 0.12 95.746)",300:"oklc\
h(87.9% 0.169 91.605)",400:"oklch(82.8% 0.189 84.429)",500:"oklch(76.9% 0.188 70.08)",600:"oklch(66.6% 0.179 58.318)",700:"oklch(55.5% 0.163 48.998)",800:"oklch(47.3% 0.137 46.201)",900:"oklch(41.4% 0.112 45.904)",950:"oklch(27.9% 0.077 45.\
635)"},yellow:{50:"oklch(98.7% 0.026 102.212)",100:"oklch(97.3% 0.071 103.193)",200:"oklch(94.5% 0.129 101.54)",300:"oklch(90.5% 0.182 98.111)",400:"oklch(85.2% 0.199 91.936)",500:"oklch(79.5% 0.184 86.047)",600:"oklch(68.1% 0.162 75.834)",
700:"oklch(55.4% 0.135 66.442)",800:"oklch(47.6% 0.114 61.907)",900:"oklch(42.1% 0.095 57.708)",950:"oklch(28.6% 0.066 53.813)"},lime:{50:"oklch(98.6% 0.031 120.757)",100:"oklch(96.7% 0.067 122.328)",200:"oklch(93.8% 0.127 124.321)",300:"ok\
lch(89.7% 0.196 126.665)",400:"oklch(84.1% 0.238 128.85)",500:"oklch(76.8% 0.233 130.85)",600:"oklch(64.8% 0.2 131.684)",700:"oklch(53.2% 0.157 131.589)",800:"oklch(45.3% 0.124 130.933)",900:"oklch(40.5% 0.101 131.063)",950:"oklch(27.4% 0.0\
72 132.109)"},green:{50:"oklch(98.2% 0.018 155.826)",100:"oklch(96.2% 0.044 156.743)",200:"oklch(92.5% 0.084 155.995)",300:"oklch(87.1% 0.15 154.449)",400:"oklch(79.2% 0.209 151.711)",500:"oklch(72.3% 0.219 149.579)",600:"oklch(62.7% 0.194 \
149.214)",700:"oklch(52.7% 0.154 150.069)",800:"oklch(44.8% 0.119 151.328)",900:"oklch(39.3% 0.095 152.535)",950:"oklch(26.6% 0.065 152.934)"},emerald:{50:"oklch(97.9% 0.021 166.113)",100:"oklch(95% 0.052 163.051)",200:"oklch(90.5% 0.093 16\
4.15)",300:"oklch(84.5% 0.143 164.978)",400:"oklch(76.5% 0.177 163.223)",500:"oklch(69.6% 0.17 162.48)",600:"oklch(59.6% 0.145 163.225)",700:"oklch(50.8% 0.118 165.612)",800:"oklch(43.2% 0.095 166.913)",900:"oklch(37.8% 0.077 168.94)",950:"\
oklch(26.2% 0.051 172.552)"},teal:{50:"oklch(98.4% 0.014 180.72)",100:"oklch(95.3% 0.051 180.801)",200:"oklch(91% 0.096 180.426)",300:"oklch(85.5% 0.138 181.071)",400:"oklch(77.7% 0.152 181.912)",500:"oklch(70.4% 0.14 182.503)",600:"oklch(6\
0% 0.118 184.704)",700:"oklch(51.1% 0.096 186.391)",800:"oklch(43.7% 0.078 188.216)",900:"oklch(38.6% 0.063 188.416)",950:"oklch(27.7% 0.046 192.524)"},cyan:{50:"oklch(98.4% 0.019 200.873)",100:"oklch(95.6% 0.045 203.388)",200:"oklch(91.7% \
0.08 205.041)",300:"oklch(86.5% 0.127 207.078)",400:"oklch(78.9% 0.154 211.53)",500:"oklch(71.5% 0.143 215.221)",600:"oklch(60.9% 0.126 221.723)",700:"oklch(52% 0.105 223.128)",800:"oklch(45% 0.085 224.283)",900:"oklch(39.8% 0.07 227.392)",
950:"oklch(30.2% 0.056 229.695)"},sky:{50:"oklch(97.7% 0.013 236.62)",100:"oklch(95.1% 0.026 236.824)",200:"oklch(90.1% 0.058 230.902)",300:"oklch(82.8% 0.111 230.318)",400:"oklch(74.6% 0.16 232.661)",500:"oklch(68.5% 0.169 237.323)",600:"o\
klch(58.8% 0.158 241.966)",700:"oklch(50% 0.134 242.749)",800:"oklch(44.3% 0.11 240.79)",900:"oklch(39.1% 0.09 240.876)",950:"oklch(29.3% 0.066 243.157)"},blue:{50:"oklch(97% 0.014 254.604)",100:"oklch(93.2% 0.032 255.585)",200:"oklch(88.2%\
 0.059 254.128)",300:"oklch(80.9% 0.105 251.813)",400:"oklch(70.7% 0.165 254.624)",500:"oklch(62.3% 0.214 259.815)",600:"oklch(54.6% 0.245 262.881)",700:"oklch(48.8% 0.243 264.376)",800:"oklch(42.4% 0.199 265.638)",900:"oklch(37.9% 0.146 26\
5.522)",950:"oklch(28.2% 0.091 267.935)"},indigo:{50:"oklch(96.2% 0.018 272.314)",100:"oklch(93% 0.034 272.788)",200:"oklch(87% 0.065 274.039)",300:"oklch(78.5% 0.115 274.713)",400:"oklch(67.3% 0.182 276.935)",500:"oklch(58.5% 0.233 277.117\
)",600:"oklch(51.1% 0.262 276.966)",700:"oklch(45.7% 0.24 277.023)",800:"oklch(39.8% 0.195 277.366)",900:"oklch(35.9% 0.144 278.697)",950:"oklch(25.7% 0.09 281.288)"},violet:{50:"oklch(96.9% 0.016 293.756)",100:"oklch(94.3% 0.029 294.588)",
200:"oklch(89.4% 0.057 293.283)",300:"oklch(81.1% 0.111 293.571)",400:"oklch(70.2% 0.183 293.541)",500:"oklch(60.6% 0.25 292.717)",600:"oklch(54.1% 0.281 293.009)",700:"oklch(49.1% 0.27 292.581)",800:"oklch(43.2% 0.232 292.759)",900:"oklch(\
38% 0.189 293.745)",950:"oklch(28.3% 0.141 291.089)"},purple:{50:"oklch(97.7% 0.014 308.299)",100:"oklch(94.6% 0.033 307.174)",200:"oklch(90.2% 0.063 306.703)",300:"oklch(82.7% 0.119 306.383)",400:"oklch(71.4% 0.203 305.504)",500:"oklch(62.\
7% 0.265 303.9)",600:"oklch(55.8% 0.288 302.321)",700:"oklch(49.6% 0.265 301.924)",800:"oklch(43.8% 0.218 303.724)",900:"oklch(38.1% 0.176 304.987)",950:"oklch(29.1% 0.149 302.717)"},fuchsia:{50:"oklch(97.7% 0.017 320.058)",100:"oklch(95.2%\
 0.037 318.852)",200:"oklch(90.3% 0.076 319.62)",300:"oklch(83.3% 0.145 321.434)",400:"oklch(74% 0.238 322.16)",500:"oklch(66.7% 0.295 322.15)",600:"oklch(59.1% 0.293 322.896)",700:"oklch(51.8% 0.253 323.949)",800:"oklch(45.2% 0.211 324.591\
)",900:"oklch(40.1% 0.17 325.612)",950:"oklch(29.3% 0.136 325.661)"},pink:{50:"oklch(97.1% 0.014 343.198)",100:"oklch(94.8% 0.028 342.258)",200:"oklch(89.9% 0.061 343.231)",300:"oklch(82.3% 0.12 346.018)",400:"oklch(71.8% 0.202 349.761)",500:"\
oklch(65.6% 0.241 354.308)",600:"oklch(59.2% 0.249 0.584)",700:"oklch(52.5% 0.223 3.958)",800:"oklch(45.9% 0.187 3.815)",900:"oklch(40.8% 0.153 2.432)",950:"oklch(28.4% 0.109 3.907)"},rose:{50:"oklch(96.9% 0.015 12.422)",100:"oklch(94.1% 0.\
03 12.58)",200:"oklch(89.2% 0.058 10.001)",300:"oklch(81% 0.117 11.638)",400:"oklch(71.2% 0.194 13.428)",500:"oklch(64.5% 0.246 16.439)",600:"oklch(58.6% 0.253 17.585)",700:"oklch(51.4% 0.222 16.935)",800:"oklch(45.5% 0.188 13.697)",900:"ok\
lch(41% 0.159 10.272)",950:"oklch(27.1% 0.105 12.094)"}};function gi(l){return{__BARE_VALUE__:l}}var mn=gi(l=>{if(Ie(l.value))return l.value}),Do=gi(l=>{if(Ie(l.value))return`${l.value}%`}),fl=gi(l=>{if(Ie(l.value))return`${l.value}px`}),LS=gi(
l=>{if(Ie(l.value))return`${l.value}ms`}),vm=gi(l=>{if(Ie(l.value))return`${l.value}deg`}),G4=gi(l=>{if(l.fraction===null)return;let[f,d]=at(l.fraction,"/");if(!(!Ie(f)||!Ie(d)))return l.fraction}),IS=gi(l=>{if(Ie(Number(l.value)))return`re\
peat(${l.value}, minmax(0, 1fr))`}),$4={accentColor:({theme:l})=>l("colors"),animation:{none:"none",spin:"spin 1s linear infinite",ping:"ping 1s cubic-bezier(0, 0, 0.2, 1) infinite",pulse:"pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",bounce:"\
bounce 1s infinite"},aria:{busy:'busy="true"',checked:'checked="true"',disabled:'disabled="true"',expanded:'expanded="true"',hidden:'hidden="true"',pressed:'pressed="true"',readonly:'readonly="true"',required:'required="true"',selected:'sel\
ected="true"'},aspectRatio:{auto:"auto",square:"1 / 1",video:"16 / 9",...G4},backdropBlur:({theme:l})=>l("blur"),backdropBrightness:({theme:l})=>({...l("brightness"),...Do}),backdropContrast:({theme:l})=>({...l("contrast"),...Do}),backdropGrayscale:({
theme:l})=>({...l("grayscale"),...Do}),backdropHueRotate:({theme:l})=>({...l("hueRotate"),...vm}),backdropInvert:({theme:l})=>({...l("invert"),...Do}),backdropOpacity:({theme:l})=>({...l("opacity"),...Do}),backdropSaturate:({theme:l})=>({...l(
"saturate"),...Do}),backdropSepia:({theme:l})=>({...l("sepia"),...Do}),backgroundColor:({theme:l})=>l("colors"),backgroundImage:{none:"none","gradient-to-t":"linear-gradient(to top, var(--tw-gradient-stops))","gradient-to-tr":"linear-gradie\
nt(to top right, var(--tw-gradient-stops))","gradient-to-r":"linear-gradient(to right, var(--tw-gradient-stops))","gradient-to-br":"linear-gradient(to bottom right, var(--tw-gradient-stops))","gradient-to-b":"linear-gradient(to bottom, var(\
--tw-gradient-stops))","gradient-to-bl":"linear-gradient(to bottom left, var(--tw-gradient-stops))","gradient-to-l":"linear-gradient(to left, var(--tw-gradient-stops))","gradient-to-tl":"linear-gradient(to top left, var(--tw-gradient-stops)\
)"},backgroundOpacity:({theme:l})=>l("opacity"),backgroundPosition:{bottom:"bottom",center:"center",left:"left","left-bottom":"left bottom","left-top":"left top",right:"right","right-bottom":"right bottom","right-top":"right top",top:"top"},
backgroundSize:{auto:"auto",cover:"cover",contain:"contain"},blur:{0:"0",none:"",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},borderColor:({theme:l})=>({DEFAULT:"currentcolor",...l("colors")}),borderOpacity:({
theme:l})=>l("opacity"),borderRadius:{none:"0px",sm:"0.125rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem",full:"9999px"},borderSpacing:({theme:l})=>l("spacing"),borderWidth:{DEFAULT:"1px",0:"0px",2:"\
2px",4:"4px",8:"8px",...fl},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb\
(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"none"},boxShadowColor:({theme:l})=>l(
"colors"),brightness:{0:"0",50:".5",75:".75",90:".9",95:".95",100:"1",105:"1.05",110:"1.1",125:"1.25",150:"1.5",200:"2",...Do},caretColor:({theme:l})=>l("colors"),colors:()=>({...CS}),columns:{auto:"auto",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",
7:"7",8:"8",9:"9",10:"10",11:"11",12:"12","3xs":"16rem","2xs":"18rem",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",...mn},container:{},content:{none:"\
none"},contrast:{0:"0",50:".5",75:".75",100:"1",125:"1.25",150:"1.5",200:"2",...Do},cursor:{auto:"auto",default:"default",pointer:"pointer",wait:"wait",text:"text",move:"move",help:"help","not-allowed":"not-allowed",none:"none","context-men\
u":"context-menu",progress:"progress",cell:"cell",crosshair:"crosshair","vertical-text":"vertical-text",alias:"alias",copy:"copy","no-drop":"no-drop",grab:"grab",grabbing:"grabbing","all-scroll":"all-scroll","col-resize":"col-resize","row-r\
esize":"row-resize","n-resize":"n-resize","e-resize":"e-resize","s-resize":"s-resize","w-resize":"w-resize","ne-resize":"ne-resize","nw-resize":"nw-resize","se-resize":"se-resize","sw-resize":"sw-resize","ew-resize":"ew-resize","ns-resize":"\
ns-resize","nesw-resize":"nesw-resize","nwse-resize":"nwse-resize","zoom-in":"zoom-in","zoom-out":"zoom-out"},divideColor:({theme:l})=>l("borderColor"),divideOpacity:({theme:l})=>l("borderOpacity"),divideWidth:({theme:l})=>({...l("borderWid\
th"),...fl}),dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:["0 1px 2px rgb(0 0 0 / 0.1)","0 1px 1px rgb(0 0 0 / 0.06)"],md:["0 4px 3px rgb(0 0 0 / 0.07)","0 2px 2px rgb(0 0 0 / 0.06)"],lg:["0 10px 8px rgb(0 0 0 / 0.04)","0 4px 3px rg\
b(0 0 0 / 0.1)"],xl:["0 20px 13px rgb(0 0 0 / 0.03)","0 8px 5px rgb(0 0 0 / 0.08)"],"2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},fill:({theme:l})=>l("colors"),flex:{1:"1 1 0%",auto:"1 1 auto",initial:"0 1 auto",none:"none"},flexBasis:({
theme:l})=>({auto:"auto","1/2":"50%","1/3":"33.333333%","2/3":"66.666667%","1/4":"25%","2/4":"50%","3/4":"75%","1/5":"20%","2/5":"40%","3/5":"60%","4/5":"80%","1/6":"16.666667%","2/6":"33.333333%","3/6":"50%","4/6":"66.666667%","5/6":"83.33\
3333%","1/12":"8.333333%","2/12":"16.666667%","3/12":"25%","4/12":"33.333333%","5/12":"41.666667%","6/12":"50%","7/12":"58.333333%","8/12":"66.666667%","9/12":"75%","10/12":"83.333333%","11/12":"91.666667%",full:"100%",...l("spacing")}),flexGrow:{
0:"0",DEFAULT:"1",...mn},flexShrink:{0:"0",DEFAULT:"1",...mn},fontFamily:{sans:["-apple-system","BlinkMacSystemFont",'"Segoe UI"',"Roboto",'"Helvetica Neue"','"Noto Sans"',"Arial","sans-serif",'"Apple Color Emoji"','"Segoe UI Emoji"','"Sego\
e UI Symbol"','"Noto Color Emoji"'],serif:["ui-serif","Georgia","Cambria",'"Times New Roman"',"Times","serif"],mono:["ui-monospace","SFMono-Regular","Menlo","Monaco","Consolas",'"Liberation Mono"','"Courier New"',"monospace"]},fontSize:{xs:[
"0.75rem",{lineHeight:"1rem"}],sm:["0.875rem",{lineHeight:"1.25rem"}],base:["1rem",{lineHeight:"1.5rem"}],lg:["1.125rem",{lineHeight:"1.75rem"}],xl:["1.25rem",{lineHeight:"1.75rem"}],"2xl":["1.5rem",{lineHeight:"2rem"}],"3xl":["1.875rem",{lineHeight:"\
2.25rem"}],"4xl":["2.25rem",{lineHeight:"2.5rem"}],"5xl":["3rem",{lineHeight:"1"}],"6xl":["3.75rem",{lineHeight:"1"}],"7xl":["4.5rem",{lineHeight:"1"}],"8xl":["6rem",{lineHeight:"1"}],"9xl":["8rem",{lineHeight:"1"}]},fontWeight:{thin:"100",
extralight:"200",light:"300",normal:"400",medium:"500",semibold:"600",bold:"700",extrabold:"800",black:"900"},gap:({theme:l})=>l("spacing"),gradientColorStops:({theme:l})=>l("colors"),gradientColorStopPositions:{"0%":"0%","5%":"5%","10%":"1\
0%","15%":"15%","20%":"20%","25%":"25%","30%":"30%","35%":"35%","40%":"40%","45%":"45%","50%":"50%","55%":"55%","60%":"60%","65%":"65%","70%":"70%","75%":"75%","80%":"80%","85%":"85%","90%":"90%","95%":"95%","100%":"100%",...Do},grayscale:{
0:"0",DEFAULT:"100%",...Do},gridAutoColumns:{auto:"auto",min:"min-content",max:"max-content",fr:"minmax(0, 1fr)"},gridAutoRows:{auto:"auto",min:"min-content",max:"max-content",fr:"minmax(0, 1fr)"},gridColumn:{auto:"auto","span-1":"span 1 / \
span 1","span-2":"span 2 / span 2","span-3":"span 3 / span 3","span-4":"span 4 / span 4","span-5":"span 5 / span 5","span-6":"span 6 / span 6","span-7":"span 7 / span 7","span-8":"span 8 / span 8","span-9":"span 9 / span 9","span-10":"span \
10 / span 10","span-11":"span 11 / span 11","span-12":"span 12 / span 12","span-full":"1 / -1"},gridColumnEnd:{auto:"auto",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",7:"7",8:"8",9:"9",10:"10",11:"11",12:"12",13:"13",...mn},gridColumnStart:{auto:"a\
uto",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",7:"7",8:"8",9:"9",10:"10",11:"11",12:"12",13:"13",...mn},gridRow:{auto:"auto","span-1":"span 1 / span 1","span-2":"span 2 / span 2","span-3":"span 3 / span 3","span-4":"span 4 / span 4","span-5":"spa\
n 5 / span 5","span-6":"span 6 / span 6","span-7":"span 7 / span 7","span-8":"span 8 / span 8","span-9":"span 9 / span 9","span-10":"span 10 / span 10","span-11":"span 11 / span 11","span-12":"span 12 / span 12","span-full":"1 / -1"},gridRowEnd:{
auto:"auto",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",7:"7",8:"8",9:"9",10:"10",11:"11",12:"12",13:"13",...mn},gridRowStart:{auto:"auto",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",7:"7",8:"8",9:"9",10:"10",11:"11",12:"12",13:"13",...mn},gridTemplateColumns:{
none:"none",subgrid:"subgrid",1:"repeat(1, minmax(0, 1fr))",2:"repeat(2, minmax(0, 1fr))",3:"repeat(3, minmax(0, 1fr))",4:"repeat(4, minmax(0, 1fr))",5:"repeat(5, minmax(0, 1fr))",6:"repeat(6, minmax(0, 1fr))",7:"repeat(7, minmax(0, 1fr))",
8:"repeat(8, minmax(0, 1fr))",9:"repeat(9, minmax(0, 1fr))",10:"repeat(10, minmax(0, 1fr))",11:"repeat(11, minmax(0, 1fr))",12:"repeat(12, minmax(0, 1fr))",...IS},gridTemplateRows:{none:"none",subgrid:"subgrid",1:"repeat(1, minmax(0, 1fr))",
2:"repeat(2, minmax(0, 1fr))",3:"repeat(3, minmax(0, 1fr))",4:"repeat(4, minmax(0, 1fr))",5:"repeat(5, minmax(0, 1fr))",6:"repeat(6, minmax(0, 1fr))",7:"repeat(7, minmax(0, 1fr))",8:"repeat(8, minmax(0, 1fr))",9:"repeat(9, minmax(0, 1fr))",
10:"repeat(10, minmax(0, 1fr))",11:"repeat(11, minmax(0, 1fr))",12:"repeat(12, minmax(0, 1fr))",...IS},height:({theme:l})=>({auto:"auto","1/2":"50%","1/3":"33.333333%","2/3":"66.666667%","1/4":"25%","2/4":"50%","3/4":"75%","1/5":"20%","2/5":"\
40%","3/5":"60%","4/5":"80%","1/6":"16.666667%","2/6":"33.333333%","3/6":"50%","4/6":"66.666667%","5/6":"83.333333%",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content",...l(
"spacing")}),hueRotate:{0:"0deg",15:"15deg",30:"30deg",60:"60deg",90:"90deg",180:"180deg",...vm},inset:({theme:l})=>({auto:"auto","1/2":"50%","1/3":"33.333333%","2/3":"66.666667%","1/4":"25%","2/4":"50%","3/4":"75%",full:"100%",...l("spacin\
g")}),invert:{0:"0",DEFAULT:"100%",...Do},keyframes:{spin:{to:{transform:"rotate(360deg)"}},ping:{"75%, 100%":{transform:"scale(2)",opacity:"0"}},pulse:{"50%":{opacity:".5"}},bounce:{"0%, 100%":{transform:"translateY(-25%)",animationTimingFunction:"\
cubic-bezier(0.8,0,1,1)"},"50%":{transform:"none",animationTimingFunction:"cubic-bezier(0,0,0.2,1)"}}},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},lineHeight:{none:"1",tight:"\
1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2",3:".75rem",4:"1rem",5:"1.25rem",6:"1.5rem",7:"1.75rem",8:"2rem",9:"2.25rem",10:"2.5rem"},listStyleType:{none:"none",disc:"disc",decimal:"decimal"},listStyleImage:{none:"none"},margin:({
theme:l})=>({auto:"auto",...l("spacing")}),lineClamp:{1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",...mn},maxHeight:({theme:l})=>({none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"\
fit-content",...l("spacing")}),maxWidth:({theme:l})=>({none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",full:"100%",min:"min-content",max:"\
max-content",fit:"fit-content",prose:"65ch",...l("spacing")}),minHeight:({theme:l})=>({full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content",...l("spacing")}),minWidth:({theme:l})=>({
full:"100%",min:"min-content",max:"max-content",fit:"fit-content",...l("spacing")}),objectPosition:{bottom:"bottom",center:"center",left:"left","left-bottom":"left bottom","left-top":"left top",right:"right","right-bottom":"right bottom","r\
ight-top":"right top",top:"top"},opacity:{0:"0",5:"0.05",10:"0.1",15:"0.15",20:"0.2",25:"0.25",30:"0.3",35:"0.35",40:"0.4",45:"0.45",50:"0.5",55:"0.55",60:"0.6",65:"0.65",70:"0.7",75:"0.75",80:"0.8",85:"0.85",90:"0.9",95:"0.95",100:"1",...Do},
order:{first:"-9999",last:"9999",none:"0",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",7:"7",8:"8",9:"9",10:"10",11:"11",12:"12",...mn},outlineColor:({theme:l})=>l("colors"),outlineOffset:{0:"0px",1:"1px",2:"2px",4:"4px",8:"8px",...fl},outlineWidth:{
0:"0px",1:"1px",2:"2px",4:"4px",8:"8px",...fl},padding:({theme:l})=>l("spacing"),placeholderColor:({theme:l})=>l("colors"),placeholderOpacity:({theme:l})=>l("opacity"),ringColor:({theme:l})=>({DEFAULT:"currentcolor",...l("colors")}),ringOffsetColor:({
theme:l})=>l("colors"),ringOffsetWidth:{0:"0px",1:"1px",2:"2px",4:"4px",8:"8px",...fl},ringOpacity:({theme:l})=>({DEFAULT:"0.5",...l("opacity")}),ringWidth:{DEFAULT:"3px",0:"0px",1:"1px",2:"2px",4:"4px",8:"8px",...fl},rotate:{0:"0deg",1:"1d\
eg",2:"2deg",3:"3deg",6:"6deg",12:"12deg",45:"45deg",90:"90deg",180:"180deg",...vm},saturate:{0:"0",50:".5",100:"1",150:"1.5",200:"2",...Do},scale:{0:"0",50:".5",75:".75",90:".9",95:".95",100:"1",105:"1.05",110:"1.1",125:"1.25",150:"1.5",...Do},
screens:{sm:"40rem",md:"48rem",lg:"64rem",xl:"80rem","2xl":"96rem"},scrollMargin:({theme:l})=>l("spacing"),scrollPadding:({theme:l})=>l("spacing"),sepia:{0:"0",DEFAULT:"100%",...Do},skew:{0:"0deg",1:"1deg",2:"2deg",3:"3deg",6:"6deg",12:"12d\
eg",...vm},space:({theme:l})=>l("spacing"),spacing:{px:"1px",0:"0px",.5:"0.125rem",1:"0.25rem",1.5:"0.375rem",2:"0.5rem",2.5:"0.625rem",3:"0.75rem",3.5:"0.875rem",4:"1rem",5:"1.25rem",6:"1.5rem",7:"1.75rem",8:"2rem",9:"2.25rem",10:"2.5rem",
11:"2.75rem",12:"3rem",14:"3.5rem",16:"4rem",20:"5rem",24:"6rem",28:"7rem",32:"8rem",36:"9rem",40:"10rem",44:"11rem",48:"12rem",52:"13rem",56:"14rem",60:"15rem",64:"16rem",72:"18rem",80:"20rem",96:"24rem"},stroke:({theme:l})=>({none:"none",
...l("colors")}),strokeWidth:{0:"0",1:"1",2:"2",...mn},supports:{},data:{},textColor:({theme:l})=>l("colors"),textDecorationColor:({theme:l})=>l("colors"),textDecorationThickness:{auto:"auto","from-font":"from-font",0:"0px",1:"1px",2:"2px",
4:"4px",8:"8px",...fl},textIndent:({theme:l})=>l("spacing"),textOpacity:({theme:l})=>l("opacity"),textUnderlineOffset:{auto:"auto",0:"0px",1:"1px",2:"2px",4:"4px",8:"8px",...fl},transformOrigin:{center:"center",top:"top","top-right":"top ri\
ght",right:"right","bottom-right":"bottom right",bottom:"bottom","bottom-left":"bottom left",left:"left","top-left":"top left"},transitionDelay:{0:"0s",75:"75ms",100:"100ms",150:"150ms",200:"200ms",300:"300ms",500:"500ms",700:"700ms",1e3:"1\
000ms",...LS},transitionDuration:{DEFAULT:"150ms",0:"0s",75:"75ms",100:"100ms",150:"150ms",200:"200ms",300:"300ms",500:"500ms",700:"700ms",1e3:"1000ms",...LS},transitionProperty:{none:"none",all:"all",DEFAULT:"color, background-color, borde\
r-color, outline-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",colors:"color, background-color, border-color, outline-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"\
box-shadow",transform:"transform"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"},translate:({theme:l})=>({
"1/2":"50%","1/3":"33.333333%","2/3":"66.666667%","1/4":"25%","2/4":"50%","3/4":"75%",full:"100%",...l("spacing")}),size:({theme:l})=>({auto:"auto","1/2":"50%","1/3":"33.333333%","2/3":"66.666667%","1/4":"25%","2/4":"50%","3/4":"75%","1/5":"\
20%","2/5":"40%","3/5":"60%","4/5":"80%","1/6":"16.666667%","2/6":"33.333333%","3/6":"50%","4/6":"66.666667%","5/6":"83.333333%","1/12":"8.333333%","2/12":"16.666667%","3/12":"25%","4/12":"33.333333%","5/12":"41.666667%","6/12":"50%","7/12":"\
58.333333%","8/12":"66.666667%","9/12":"75%","10/12":"83.333333%","11/12":"91.666667%",full:"100%",min:"min-content",max:"max-content",fit:"fit-content",...l("spacing")}),width:({theme:l})=>({auto:"auto","1/2":"50%","1/3":"33.333333%","2/3":"\
66.666667%","1/4":"25%","2/4":"50%","3/4":"75%","1/5":"20%","2/5":"40%","3/5":"60%","4/5":"80%","1/6":"16.666667%","2/6":"33.333333%","3/6":"50%","4/6":"66.666667%","5/6":"83.333333%","1/12":"8.333333%","2/12":"16.666667%","3/12":"25%","4/1\
2":"33.333333%","5/12":"41.666667%","6/12":"50%","7/12":"58.333333%","8/12":"66.666667%","9/12":"75%","10/12":"83.333333%","11/12":"91.666667%",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-con\
tent",fit:"fit-content",...l("spacing")}),willChange:{auto:"auto",scroll:"scroll-position",contents:"contents",transform:"transform"},zIndex:{auto:"auto",0:"0",10:"10",20:"20",30:"30",40:"40",50:"50",...mn}};function K4(l){return{theme:{...$4,
colors:({theme:f})=>f("color",{}),extend:{fontSize:({theme:f})=>({...f("text",{})}),boxShadow:({theme:f})=>({...f("shadow",{})}),animation:({theme:f})=>({...f("animate",{})}),aspectRatio:({theme:f})=>({...f("aspect",{})}),borderRadius:({theme:f})=>({
...f("radius",{})}),screens:({theme:f})=>({...f("breakpoint",{})}),letterSpacing:({theme:f})=>({...f("tracking",{})}),lineHeight:({theme:f})=>({...f("leading",{})}),transitionDuration:{DEFAULT:l.get(["--default-transition-duration"])??null},
transitionTimingFunction:{DEFAULT:l.get(["--default-transition-timing-function"])??null},maxWidth:({theme:f})=>({...f("container",{})})}}}}var X4={blocklist:[],future:{},experimental:{},prefix:"",important:!1,darkMode:null,theme:{},plugins:[],
content:{files:[]}};function TS(l,f){let d={design:l,configs:[],plugins:[],content:{files:[]},theme:{},extend:{},result:structuredClone(X4)};for(let g of f)x0(d,g);for(let g of d.configs)"darkMode"in g&&g.darkMode!==void 0&&(d.result.darkMode=
g.darkMode??null),"prefix"in g&&g.prefix!==void 0&&(d.result.prefix=g.prefix??""),"blocklist"in g&&g.blocklist!==void 0&&(d.result.blocklist=g.blocklist??[]),"important"in g&&g.important!==void 0&&(d.result.important=g.important??!1);let u=Y4(
d);return{resolvedConfig:{...d.result,content:d.content,theme:d.theme,plugins:d.plugins},replacedThemeKeys:u}}function W4(l,f){if(Array.isArray(l)&&vf(l[0]))return l.concat(f);if(Array.isArray(f)&&vf(f[0])&&vf(l))return[l,...f];if(Array.isArray(
f))return f}function x0(l,{config:f,base:d,path:u,reference:g,src:C}){let y=[];for(let I of f.plugins??[])"__isOptionsFunction"in I?y.push({...I(),reference:g,src:C}):"handler"in I?y.push({...I,reference:g,src:C}):y.push({handler:I,reference:g,
src:C});if(Array.isArray(f.presets)&&f.presets.length===0)throw new Error("Error in the config file/plugin/preset. An empty preset (`preset: []`) is not currently supported.");for(let I of f.presets??[])x0(l,{path:u,base:d,config:I,reference:g,
src:C});for(let I of y)l.plugins.push(I),I.config&&x0(l,{path:u,base:d,config:I.config,reference:!!I.reference,src:I.src??C});let A=f.content??[],D=Array.isArray(A)?A:A.files;for(let I of D)l.content.files.push(typeof I=="object"?I:{base:d,
pattern:I});l.configs.push(f)}function Y4(l){var C;let f=new Set,d=vS(l.design,()=>l.theme,g),u=Object.assign(d,{theme:d,colors:CS});function g(y){return typeof y=="function"?y(u)??null:y??null}for(let y of l.configs){let A=y.theme??{},D=A.
extend??{};for(let I in A)I!=="extend"&&f.add(I);Object.assign(l.theme,A);for(let I in D)(C=l.extend)[I]??(C[I]=[]),l.extend[I].push(D[I])}delete l.theme.extend;for(let y in l.extend){let A=[l.theme[y],...l.extend[y]];l.theme[y]=()=>{let D=A.
map(g);return v0({},D,W4)}}for(let y in l.theme)l.theme[y]=g(l.theme[y]);if(l.theme.screens&&typeof l.theme.screens=="object")for(let y of Object.keys(l.theme.screens)){let A=l.theme.screens[y];A&&typeof A=="object"&&("raw"in A||"max"in A||
"min"in A&&(l.theme.screens[y]=A.min))}return f}function Z4(l,f){let d=l.theme.container||{};if(typeof d!="object"||d===null)return;let u=Q4(d,f);u.length!==0&&f.utilities.static("container",()=>u.map(nr))}function Q4({center:l,padding:f,screens:d},u){
let g=[],C=null;if(l&&g.push(x("margin-inline","auto")),(typeof f=="string"||typeof f=="object"&&f!==null&&"DEFAULT"in f)&&g.push(x("padding-inline",typeof f=="string"?f:f.DEFAULT)),typeof d=="object"&&d!==null){C=new Map;let y=Array.from(u.
theme.namespace("--breakpoint").entries());if(y.sort((A,D)=>um(A[1],D[1],"asc")),y.length>0){let[A]=y[0];g.push(Mt("@media",`(width >= --theme(--breakpoint-${A}))`,[x("max-width","none")]))}for(let[A,D]of Object.entries(d)){if(typeof D=="ob\
ject")if("min"in D)D=D.min;else continue;C.set(A,Mt("@media",`(width >= ${D})`,[x("max-width",D)]))}}if(typeof f=="object"&&f!==null){let y=Object.entries(f).filter(([A])=>A!=="DEFAULT").map(([A,D])=>[A,u.theme.resolveValue(A,["--breakpoint"]),
D]).filter(Boolean);y.sort((A,D)=>um(A[1],D[1],"asc"));for(let[A,,D]of y)if(C&&C.has(A))C.get(A).nodes.push(x("padding-inline",D));else{if(C)continue;g.push(Mt("@media",`(width >= theme(--breakpoint-${A}))`,[x("padding-inline",D)]))}}if(C)for(let[
,y]of C)g.push(y);return g}function J4({addVariant:l,config:f}){let d=f("darkMode",null),[u,g=".dark"]=Array.isArray(d)?d:[d];if(u==="variant"){let C;if(Array.isArray(g)||typeof g=="function"?C=g:typeof g=="string"&&(C=[g]),Array.isArray(C))
for(let y of C)y===".dark"?(u=!1,console.warn('When using `variant` for `darkMode`, you must provide a selector.\nExample: `darkMode: ["variant", ".your-selector &"]`')):y.includes("&")||(u=!1,console.warn('When using `variant` for `darkMod\
e`, your selector must contain `&`.\nExample `darkMode: ["variant", ".your-selector &"]`'));g=C}u===null||(u==="selector"?l("dark",`&:where(${g}, ${g} *)`):u==="media"?l("dark","@media (prefers-color-scheme: dark)"):u==="variant"?l("dark",g):
u==="class"&&l("dark",`&:is(${g} *)`))}function eO(l){for(let[d,u]of[["t","top"],["tr","top right"],["r","right"],["br","bottom right"],["b","bottom"],["bl","bottom left"],["l","left"],["tl","top left"]])l.utilities.suggest(`bg-gradient-to-${d}`,
()=>[]),l.utilities.static(`bg-gradient-to-${d}`,()=>[x("--tw-gradient-position",`to ${u} in oklab`),x("background-image","linear-gradient(var(--tw-gradient-stops))")]);l.utilities.suggest("bg-left-top",()=>[]),l.utilities.static("bg-left-t\
op",()=>[x("background-position","left top")]),l.utilities.suggest("bg-right-top",()=>[]),l.utilities.static("bg-right-top",()=>[x("background-position","right top")]),l.utilities.suggest("bg-left-bottom",()=>[]),l.utilities.static("bg-left\
-bottom",()=>[x("background-position","left bottom")]),l.utilities.suggest("bg-right-bottom",()=>[]),l.utilities.static("bg-right-bottom",()=>[x("background-position","right bottom")]),l.utilities.suggest("object-left-top",()=>[]),l.utilities.
static("object-left-top",()=>[x("object-position","left top")]),l.utilities.suggest("object-right-top",()=>[]),l.utilities.static("object-right-top",()=>[x("object-position","right top")]),l.utilities.suggest("object-left-bottom",()=>[]),l.
utilities.static("object-left-bottom",()=>[x("object-position","left bottom")]),l.utilities.suggest("object-right-bottom",()=>[]),l.utilities.static("object-right-bottom",()=>[x("object-position","right bottom")]),l.utilities.suggest("max-w\
-screen",()=>[]),l.utilities.functional("max-w-screen",d=>{if(!d.value||d.value.kind==="arbitrary")return;let u=l.theme.resolve(d.value.value,["--breakpoint"]);if(u)return[x("max-width",u)]}),l.utilities.suggest("overflow-ellipsis",()=>[]),
l.utilities.static("overflow-ellipsis",()=>[x("text-overflow","ellipsis")]),l.utilities.suggest("decoration-slice",()=>[]),l.utilities.static("decoration-slice",()=>[x("-webkit-box-decoration-break","slice"),x("box-decoration-break","slice")]),
l.utilities.suggest("decoration-clone",()=>[]),l.utilities.static("decoration-clone",()=>[x("-webkit-box-decoration-break","clone"),x("box-decoration-break","clone")]),l.utilities.suggest("flex-shrink",()=>[]),l.utilities.functional("flex-s\
hrink",d=>{if(!d.modifier){if(!d.value)return[x("flex-shrink","1")];if(d.value.kind==="arbitrary")return[x("flex-shrink",d.value.value)];if(Ie(d.value.value))return[x("flex-shrink",d.value.value)]}}),l.utilities.suggest("flex-grow",()=>[]),
l.utilities.functional("flex-grow",d=>{if(!d.modifier){if(!d.value)return[x("flex-grow","1")];if(d.value.kind==="arbitrary")return[x("flex-grow",d.value.value)];if(Ie(d.value.value))return[x("flex-grow",d.value.value)]}}),l.utilities.suggest(
"order-none",()=>[]),l.utilities.static("order-none",()=>[x("order","0")]),l.utilities.suggest("break-words",()=>[]),l.utilities.static("break-words",()=>[x("overflow-wrap","break-word")]);for(let[d,u]of[["start","inset-inline-start"],["end",
"inset-inline-end"]]){let g=function({negative:C}){return y=>{if(y.value===null)return;if(y.value.kind==="arbitrary"){if(y.modifier)return;let D=y.value.value;return[x(u,C?`calc(${D} * -1)`:D)]}let A=l.theme.resolve(y.value.fraction??y.value.
value,["--inset","--spacing"]);if(A===null&&y.value.fraction){let[D,I]=at(y.value.fraction,"/");if(!Ie(D)||!Ie(I))return;A=`calc(${y.value.fraction} * 100%)`}if(A===null&&C){let D=l.theme.resolve(null,["--spacing"]);if(D&&Vr(y.value.value)&&
(A=`calc(${D} * -${y.value.value})`,A!==null))return[x(u,A)]}if(A===null){let D=l.theme.resolve(null,["--spacing"]);D&&Vr(y.value.value)&&(A=`calc(${D} * ${y.value.value})`)}if(A!==null)return[x(u,C?`calc(${A} * -1)`:A)]}};var f=g;l.utilities.
static(`${d}-auto`,()=>[x(u,"auto")]),l.utilities.static(`${d}-full`,()=>[x(u,"100%")]),l.utilities.static(`-${d}-full`,()=>[x(u,"-100%")]),l.utilities.static(`${d}-px`,()=>[x(u,"1px")]),l.utilities.static(`-${d}-px`,()=>[x(u,"-1px")]),l.utilities.
functional(`-${d}`,g({negative:!0})),l.utilities.functional(d,g({negative:!1}))}}function tO(l,f){let d=l.theme.screens||{},u=f.variants.get("min")?.order??0,g=[];for(let[y,A]of Object.entries(d)){let D=function(U){f.variants.static(y,N=>{N.
nodes=[Mt("@media",_,N.nodes)]},{order:U})};var C=D;let I=f.variants.get(y),P=f.theme.resolveValue(y,["--breakpoint"]);if(I&&P&&!f.theme.hasDefault(`--breakpoint-${y}`))continue;let M=!0;typeof A=="string"&&(M=!1);let _=aO(A);M?g.push(D):D(
u)}if(g.length!==0){for(let[,y]of f.variants.variants)y.order>u&&(y.order+=g.length);f.variants.compareFns=new Map(Array.from(f.variants.compareFns).map(([y,A])=>(y>u&&(y+=g.length),[y,A])));for(let[y,A]of g.entries())A(u+y+1)}}function aO(l){
return(Array.isArray(l)?l:[l]).map(f=>typeof f=="string"?{min:f}:f&&typeof f=="object"?f:null).map(f=>{if(f===null)return null;if("raw"in f)return f.raw;let d="";return f.max!==void 0&&(d+=`${f.max} >= `),d+="width",f.min!==void 0&&(d+=` >=\
 ${f.min}`),`(${d})`}).filter(Boolean).join(", ")}function oO(l,f){let d=l.theme.aria||{},u=l.theme.supports||{},g=l.theme.data||{};if(Object.keys(d).length>0){let C=f.variants.get("aria"),y=C?.applyFn,A=C?.compounds;f.variants.functional("\
aria",(D,I)=>{let P=I.value;return P&&P.kind==="named"&&P.value in d?y?.(D,{...I,value:{kind:"arbitrary",value:d[P.value]}}):y?.(D,I)},{compounds:A})}if(Object.keys(u).length>0){let C=f.variants.get("supports"),y=C?.applyFn,A=C?.compounds;f.
variants.functional("supports",(D,I)=>{let P=I.value;return P&&P.kind==="named"&&P.value in u?y?.(D,{...I,value:{kind:"arbitrary",value:u[P.value]}}):y?.(D,I)},{compounds:A})}if(Object.keys(g).length>0){let C=f.variants.get("data"),y=C?.applyFn,
A=C?.compounds;f.variants.functional("data",(D,I)=>{let P=I.value;return P&&P.kind==="named"&&P.value in g?y?.(D,{...I,value:{kind:"arbitrary",value:g[P.value]}}):y?.(D,I)},{compounds:A})}}var rO=/^[a-z]+$/;async function nO({designSystem:l,
base:f,ast:d,loadModule:u,sources:g}){let C=0,y=[],A=[];Ue(d,(M,_)=>{if(M.kind!=="at-rule")return;let U=df(_);if(M.name==="@plugin"){if(U.parent!==null)throw new Error("`@plugin` cannot be nested.");let N=M.params.slice(1,-1);if(N.length===
0)throw new Error("`@plugin` must have a path.");let Z={};for(let j of M.nodes??[]){if(j.kind!=="declaration")throw new Error(`Unexpected \`@plugin\` option:

${Nn([j])}

\`@plugin\` options must be a flat list of declarations.`);if(j.value===void 0)continue;let J=j.value,ee=at(J,",").map(W=>{if(W=W.trim(),W==="null")return null;if(W==="true")return!0;if(W==="false")return!1;if(Number.isNaN(Number(W))){if(W[0]===
'"'&&W[W.length-1]==='"'||W[0]==="'"&&W[W.length-1]==="'")return W.slice(1,-1);if(W[0]==="{"&&W[W.length-1]==="}")throw new Error(`Unexpected \`@plugin\` option: Value of declaration \`${Nn([j]).trim()}\` is not supported.

Using an object as a plugin option is currently only supported in JavaScript configuration files.`)}else return Number(W);return W});Z[j.property]=ee.length===1?ee[0]:ee}return y.push([{id:N,base:U.context.base,reference:!!U.context.reference,
src:M.src},Object.keys(Z).length>0?Z:null]),C|=4,we.Replace([])}if(M.name==="@config"){if(M.nodes.length>0)throw new Error("`@config` cannot have a body.");if(U.parent!==null)throw new Error("`@config` cannot be nested.");return A.push({id:M.
params.slice(1,-1),base:U.context.base,reference:!!U.context.reference,src:M.src}),C|=4,we.Replace([])}}),eO(l);let D=l.resolveThemeValue;if(l.resolveThemeValue=function(M,_){return M.startsWith("--")?D(M,_):(C|=AS({designSystem:l,base:f,ast:d,
sources:g,configs:[],pluginDetails:[]}),l.resolveThemeValue(M,_))},!y.length&&!A.length)return 0;let[I,P]=await sO(u,A,y);return C|=AS({designSystem:l,base:f,ast:d,sources:g,configs:I,pluginDetails:P}),C}function sO(l,f,d){return Promise.all(
[Promise.all(f.map(async({id:u,base:g,reference:C,src:y})=>{let A=await l(u,g,"config");return{path:u,base:A.base,config:A.module,reference:C,src:y}})),Promise.all(d.map(async([{id:u,base:g,reference:C,src:y},A])=>{let D=await l(u,g,"plugin");
return{path:u,base:D.base,plugin:D.module,options:A,reference:C,src:y}}))])}function AS({designSystem:l,base:f,ast:d,sources:u,configs:g,pluginDetails:C}){let y=0,A=[...C.map(N=>{if(!N.options)return{config:{plugins:[N.plugin]},base:N.base,
reference:N.reference,src:N.src};if("__isOptionsFunction"in N.plugin)return{config:{plugins:[N.plugin(N.options)]},base:N.base,reference:N.reference,src:N.src};throw new Error(`The plugin "${N.path}" does not accept options`)}),...g],{resolvedConfig:D}=TS(
l,[{config:K4(l.theme),base:f,reference:!0,src:void 0},...A,{config:{plugins:[J4]},base:f,reference:!0,src:void 0}]),{resolvedConfig:I,replacedThemeKeys:P}=TS(l,A),M={designSystem:l,ast:d,resolvedConfig:D,featuresRef:{set current(N){y|=N}}},
_=wS({...M,referenceMode:!1,src:void 0}),U=l.resolveThemeValue;l.resolveThemeValue=function(N,Z){if(N[0]==="-"&&N[1]==="-")return U(N,Z);let j=_.theme(N,void 0);if(typeof j=="object"&&j!==null&&!Array.isArray(j)&&"DEFAULT"in j&&(j=j.DEFAULT),
Array.isArray(j)&&j.length===2)return j[0];if(Array.isArray(j))return j.join(", ");if(typeof j=="string")return j};for(let{handler:N,reference:Z,src:j}of D.plugins){let J=wS({...M,referenceMode:Z??!1,src:j});N(J)}if(O4(l,I,P),V4(l,I),oO(I,l),
tO(I,l),Z4(I,l),!l.theme.prefix&&D.prefix){if(D.prefix.endsWith("-")&&(D.prefix=D.prefix.slice(0,-1),console.warn(`The prefix "${D.prefix}" is invalid. Prefixes must be lowercase ASCII letters (a-z) only and is written as a variant before a\
ll utilities. We have fixed up the prefix for you. Remove the trailing \`-\` to silence this warning.`)),!rO.test(D.prefix))throw new Error(`The prefix "${D.prefix}" is invalid. Prefixes must be lowercase ASCII letters (a-z) only.`);l.theme.
prefix=D.prefix}if(!l.important&&D.important===!0&&(l.important=!0),typeof D.important=="string"){let N=D.important;Ue(d,(Z,j)=>{if(Z.kind!=="at-rule"||Z.name!=="@tailwind"||Z.params!=="utilities")return;let J=df(j);return J.parent?.kind===
"rule"&&J.parent.selector===N?we.Stop:we.ReplaceStop(qt(N,[Z]))})}for(let N of D.blocklist)l.invalidCandidates.add(N);for(let N of D.content.files){if("raw"in N)throw new Error(`Error in the config file/plugin/preset. The \`content\` key cont\
ains a \`raw\` entry:

${JSON.stringify(N,null,2)}

This feature is not currently supported.`);let Z=!1;N.pattern[0]=="!"&&(Z=!0,N.pattern=N.pattern.slice(1)),u.push({...N,negated:Z})}return y}function lO({ast:l}){let f=new Kt(g=>ze(g.code)),d=new Kt(g=>({url:g.file,content:g.code,ignore:!1})),
u={file:null,sources:[],mappings:[]};Ue(l,g=>{if(!g.src||!g.dst)return;let C=d.get(g.src[0]);if(!C.content)return;let y=f.get(g.src[0]),A=f.get(g.dst[0]),D=C.content.slice(g.src[1],g.src[2]),I=0;for(let _ of D.split(`
`)){if(_.trim()!==""){let U=y.find(g.src[1]+I),N=A.find(g.dst[1]);u.mappings.push({name:null,originalPosition:{source:C,...U},generatedPosition:N})}I+=_.length,I+=1}let P=y.find(g.src[2]),M=A.find(g.dst[2]);u.mappings.push({name:null,originalPosition:{
source:C,...P},generatedPosition:M})});for(let g of f.keys())u.sources.push(d.get(g));return u.mappings.sort((g,C)=>g.generatedPosition.line-C.generatedPosition.line||g.generatedPosition.column-C.generatedPosition.column||(g.originalPosition?.
line??0)-(C.originalPosition?.line??0)||(g.originalPosition?.column??0)-(C.originalPosition?.column??0)),u}var RS=/^(-?\d+)\.\.(-?\d+)(?:\.\.(-?\d+))?$/;function b0(l){let f=l.indexOf("{");if(f===-1)return[l];let d=[],u=l.slice(0,f),g=l.slice(
f),C=0,y=g.lastIndexOf("}");for(let M=0;M<g.length;M++){let _=g[M];if(_==="{")C++;else if(_==="}"&&(C--,C===0)){y=M;break}}if(y===-1)throw new Error(`The pattern \`${l}\` is not balanced.`);let A=g.slice(1,y),D=g.slice(y+1),I;iO(A)?I=uO(A):
I=at(A,","),I=I.flatMap(M=>b0(M));let P=b0(D);for(let M of P)for(let _ of I)d.push(u+_+M);return d}function iO(l){return RS.test(l)}function uO(l){let f=l.match(RS);if(!f)return[l];let[,d,u,g]=f,C=g?parseInt(g,10):void 0,y=[];if(/^-?\d+$/.test(
d)&&/^-?\d+$/.test(u)){let A=parseInt(d,10),D=parseInt(u,10);if(C===void 0&&(C=A<=D?1:-1),C===0)throw new Error("Step cannot be zero in sequence expansion.");let I=A<D;I&&C<0&&(C=-C),!I&&C>0&&(C=-C);for(let P=A;I?P<=D:P>=D;P+=C)y.push(P.toString())}
return y}function cO(l,f){let d=new Set,u=new Set,g=[];function C(y,A=[]){if(l.has(y)&&!d.has(y)){u.has(y)&&f.onCircularDependency?.(A,y),u.add(y);for(let D of l.get(y)??[])A.push(y),C(D,A),A.pop();d.add(y),u.delete(y),g.push(y)}}for(let y of l.
keys())C(y);return g}var fO=/^[a-z]+$/;function dO(){throw new Error("No `loadModule` function provided to `compile`")}function pO(){throw new Error("No `loadStylesheet` function provided to `compile`")}function mO(l){let f=0,d=null;for(let u of at(
l," "))u==="reference"?f|=2:u==="inline"?f|=1:u==="default"?f|=4:u==="static"?f|=8:u.startsWith("prefix(")&&u.endsWith(")")&&(d=u.slice(7,-1));return[f,d]}async function hO(l,{base:f="",from:d,loadModule:u=dO,loadStylesheet:g=pO}={}){let C=0;
l=[Oa({base:f},l)],C|=await mS(l,f,g,0,d!==void 0);let y=null,A=new Hr,D=new Map,I=new Map,P=[],M=null,_=null,U=[],N=[],Z=[],j=[],J=null;Ue(l,(W,pe)=>{if(W.kind!=="at-rule")return;let ye=df(pe);if(W.name==="@tailwind"&&(W.params==="utilitie\
s"||W.params.startsWith("utilities"))){if(_!==null)return we.Replace([]);if(ye.context.reference)return we.Replace([]);let be=at(W.params," ");for(let he of be)if(he.startsWith("source(")){let ve=he.slice(7,-1);if(ve==="none"){J=ve;continue}
if(ve[0]==='"'&&ve[ve.length-1]!=='"'||ve[0]==="'"&&ve[ve.length-1]!=="'"||ve[0]!=="'"&&ve[0]!=='"')throw new Error("`source(\u2026)` paths must be quoted.");J={base:ye.context.sourceBase??ye.context.base,pattern:ve.slice(1,-1)}}_=W,C|=16}if(W.
name==="@utility"){if(ye.parent!==null)throw new Error("`@utility` cannot be nested.");if(W.nodes.length===0)throw new Error(`\`@utility ${W.params}\` is empty. Utilities should include at least one property.`);let be=r4(W);if(be===null){if(!W.
params.endsWith("-*")){if(W.params.endsWith("*"))throw new Error(`\`@utility ${W.params}\` defines an invalid utility name. A functional utility must end in \`-*\`.`);if(W.params.includes("*"))throw new Error(`\`@utility ${W.params}\` define\
s an invalid utility name. The dynamic portion marked by \`-*\` must appear once at the end.`)}throw new Error(`\`@utility ${W.params}\` defines an invalid utility name. Utilities should be alphanumeric and start with a lowercase letter.`)}
P.push(be)}if(W.name==="@source"){if(W.nodes.length>0)throw new Error("`@source` cannot have a body.");if(ye.parent!==null)throw new Error("`@source` cannot be nested.");let be=!1,he=!1,ve=W.params;if(ve[0]==="n"&&ve.startsWith("not ")&&(be=
!0,ve=ve.slice(4)),ve[0]==="i"&&ve.startsWith("inline(")&&(he=!0,ve=ve.slice(7,-1).trim()),ve[0]==='"'&&ve[ve.length-1]!=='"'||ve[0]==="'"&&ve[ve.length-1]!=="'"||ve[0]!=="'"&&ve[0]!=='"')throw new Error("`@source` paths must be quoted.");let et=ve.
slice(1,-1);if(he){let nt=be?j:Z,gt=at(et," ");for(let Ut of gt)for(let wr of b0(Ut))nt.push(wr)}else N.push({base:ye.context.base,pattern:et,negated:be});return we.ReplaceSkip([])}if(W.name==="@variant"&&(ye.parent===null?W.nodes.length===
0?W.name="@custom-variant":(Ue(W.nodes,be=>{if(be.kind==="at-rule"&&be.name==="@slot")return W.name="@custom-variant",we.Stop}),W.name==="@variant"&&U.push(W)):U.push(W)),W.name==="@custom-variant"){if(ye.parent!==null)throw new Error("`@cu\
stom-variant` cannot be nested.");let[be,he]=at(W.params," ");if(!iS.test(be))throw new Error(`\`@custom-variant ${be}\` defines an invalid variant name. Variants should only contain alphanumeric, dashes, or underscore characters and start w\
ith a lowercase letter or number.`);if(W.nodes.length>0&&he)throw new Error(`\`@custom-variant ${be}\` cannot have both a selector and a body.`);if(W.nodes.length===0){if(!he)throw new Error(`\`@custom-variant ${be}\` has no selector or body\
.`);let ve=at(he.slice(1,-1),",");if(ve.length===0||ve.some(Ut=>Ut.trim()===""))throw new Error(`\`@custom-variant ${be} (${ve.join(",")})\` selector is invalid.`);let et=[],nt=[];for(let Ut of ve)Ut=Ut.trim(),Ut[0]==="@"?et.push(Ut):nt.push(
Ut);let gt=et.some(Ut=>Ut.startsWith("@scope"));D.set(be,Ut=>{Ut.variants.static(be,wr=>{let v=gt?[Oa({source:"user"},wr.nodes)]:wr.nodes,R=[];nt.length>0&&R.push(qt(nt.join(", "),v));for(let F of et)R.push(Sa(F,v));wr.nodes=gt?[Oa({source:"\
variant"},R)]:R},{compounds:gf([...nt,...et])})}),I.set(be,new Set)}else{let ve=new Set;Ue(W.nodes,et=>{et.kind==="at-rule"&&et.name==="@variant"&&ve.add(et.params)}),D.set(be,et=>{et.variants.fromAst(be,W.nodes,et)}),I.set(be,ve)}return we.
ReplaceSkip([])}if(W.name==="@media"){let be=at(W.params," "),he=[];for(let ve of be)if(ve.startsWith("source(")){let et=ve.slice(7,-1);Ue(W.nodes,nt=>{if(nt.kind==="at-rule"&&nt.name==="@tailwind"&&nt.params==="utilities")return nt.params+=
` source(${et})`,we.ReplaceStop([Oa({sourceBase:ye.context.base},[nt])])})}else if(ve.startsWith("theme(")){let et=ve.slice(6,-1),nt=et.includes("reference");Ue(W.nodes,gt=>{if(gt.kind!=="context"){if(gt.kind!=="at-rule"){if(nt)throw new Error(
'Files imported with `@import "\u2026" theme(reference)` must only contain `@theme` blocks.\nUse `@reference "\u2026";` instead.');return we.Continue}if(gt.name==="@theme")return gt.params+=" "+et,we.Skip}})}else if(ve.startsWith("prefix(")){
let et=ve.slice(7,-1);Ue(W.nodes,nt=>{if(nt.kind==="at-rule"&&nt.name==="@theme")return nt.params+=` prefix(${et})`,we.Skip})}else ve==="important"?y=!0:ve==="reference"?W.nodes=[Oa({reference:!0},W.nodes)]:he.push(ve);if(he.length>0)W.params=
he.join(" ");else if(be.length>0)return we.Replace(W.nodes);return we.Continue}if(W.name==="@theme"){let[be,he]=mO(W.params);if(C|=64,ye.context.reference&&(be|=2),he){if(!fO.test(he))throw new Error(`The prefix "${he}" is invalid. Prefixes\
 must be lowercase ASCII letters (a-z) only.`);A.prefix=he}return Ue(W.nodes,ve=>{if(ve.kind==="at-rule"&&ve.name==="@keyframes")return A.addKeyframes(ve),we.Skip;if(ve.kind==="comment")return;if(ve.kind==="declaration"&&ve.property.startsWith(
"--")){A.add(fn(ve.property),ve.value??"",be,ve.src);return}let et=Nn([Mt(W.name,W.params,[ve])]).split(`
`).map((nt,gt,Ut)=>`${gt===0||gt>=Ut.length-2?" ":">"} ${nt}`).join(`
`);throw new Error(`\`@theme\` blocks must only contain custom properties or \`@keyframes\`.

${et}`)}),M?we.ReplaceSkip([]):(M=qt(":root, :host",[]),M.src=W.src,we.ReplaceSkip(M))}});let ee=A4(A,_?.src);if(y&&(ee.important=y),j.length>0)for(let W of j)ee.invalidCandidates.add(W);C|=await nO({designSystem:ee,base:f,ast:l,loadModule:u,
sources:N});for(let W of D.keys())ee.variants.static(W,()=>{});for(let W of cO(I,{onCircularDependency(pe,ye){let be=Nn(pe.map((he,ve)=>Mt("@custom-variant",he,[Mt("@variant",pe[ve+1]??ye,[])]))).replaceAll(";"," { \u2026 }").replace(`@cust\
om-variant ${ye} {`,`@custom-variant ${ye} { /* \u2190 */`);throw new Error(`Circular dependency detected in custom variants:

${be}`)}}))D.get(W)?.(ee);for(let W of P)W(ee);if(M){let W=[];for(let[ye,be]of ee.theme.entries()){if(be.options&2)continue;let he=x(xr(ye),be.value);he.src=be.src,W.push(he)}let pe=ee.theme.getKeyframes();for(let ye of pe)l.push(Oa({theme:!0},
[ht([ye])]));M.nodes=[Oa({theme:!0},W)]}if(C|=p0(l,ee),C|=f0(l,ee),C|=h0(l,ee),_){let W=_;W.kind="context",W.context={}}return Ue(l,W=>{if(W.kind==="at-rule")return W.name==="@utility"?we.Replace([]):we.Skip}),{designSystem:ee,ast:l,sources:N,
root:J,utilitiesNode:_,features:C,inlineCandidates:Z}}async function gO(l,f={}){let{designSystem:d,ast:u,sources:g,root:C,utilitiesNode:y,features:A,inlineCandidates:D}=await hO(l,f);u.unshift(bu(`! tailwindcss v${e} | MIT License | https:/\
/tailwindcss.com `));function I(j){d.invalidCandidates.add(j)}let P=new Set,M=null,_=0,U=!1;for(let j of D)d.invalidCandidates.has(j)||(P.add(j),U=!0);let{from:N,polyfills:Z}=f;return{sources:g,root:C,features:A,build(j){if(A===0)return l;if(!y)
return M??(M=mi(u,d,Z)),M;let J=U,ee=!1;U=!1;let W=P.size;for(let ye of j)if(!d.invalidCandidates.has(ye))if(ye[0]==="-"&&ye[1]==="-"){let be=d.theme.markUsedVariable(ye);J||(J=be),ee||(ee=be)}else P.add(ye),J||(J=P.size!==W);if(!J)return M??
(M=mi(u,d,Z)),M;let pe=gm(P,d,{onInvalidCandidate:I}).astNodes;return N&&Ue(pe,ye=>{ye.src??(ye.src=y.src)}),!ee&&_===pe.length?(M??(M=mi(u,d,Z)),M):(_=pe.length,y.nodes=pe,M=mi(u,d,Z),M)}}}async function vO(l,f={}){let d=fs(l,{from:f.from}),
u=await gO(d,f),g=d,C=l,y=f.from;return{...u,build(A){let D=u.build(A);return D===g||(C=Nn(D,!!y),g=D),C},buildSourceMap(){return lO({ast:g})}}}var xO=`@layer theme, base, components, utilities;

@import './theme.css' layer(theme);
@import './preflight.css' layer(base);
@import './utilities.css' layer(utilities);
`,bO=`/*
  1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)
  2. Remove default margins and padding
  3. Reset all borders.
*/

*,
::after,
::before,
::backdrop,
::file-selector-button {
  box-sizing: border-box; /* 1 */
  margin: 0; /* 2 */
  padding: 0; /* 2 */
  border: 0 solid; /* 3 */
}

/*
  1. Use a consistent sensible line-height in all browsers.
  2. Prevent adjustments of font size after orientation changes in iOS.
  3. Use a more readable tab size.
  4. Use the user's configured \`sans\` font-family by default.
  5. Use the user's configured \`sans\` font-feature-settings by default.
  6. Use the user's configured \`sans\` font-variation-settings by default.
  7. Disable tap highlights on iOS.
*/

html,
:host {
  line-height: 1.5; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
  tab-size: 4; /* 3 */
  font-family: --theme(
    --default-font-family,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    'Helvetica Neue',
    'Noto Sans',
    Arial,
    sans-serif,
    'Apple Color Emoji',
    'Segoe UI Emoji',
    'Segoe UI Symbol',
    'Noto Color Emoji'
  ); /* 4 */
  font-feature-settings: --theme(--default-font-feature-settings, normal); /* 5 */
  font-variation-settings: --theme(--default-font-variation-settings, normal); /* 6 */
  -webkit-tap-highlight-color: transparent; /* 7 */
}

/*
  1. Add the correct height in Firefox.
  2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)
  3. Reset the default border style to a 1px solid border.
*/

hr {
  height: 0; /* 1 */
  color: inherit; /* 2 */
  border-top-width: 1px; /* 3 */
}

/*
  Add the correct text decoration in Chrome, Edge, and Safari.
*/

abbr:where([title]) {
  -webkit-text-decoration: underline dotted;
  text-decoration: underline dotted;
}

/*
  Remove the default font size and weight for headings.
*/

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}

/*
  Reset links to optimize for opt-in styling instead of opt-out.
*/

a {
  color: inherit;
  -webkit-text-decoration: inherit;
  text-decoration: inherit;
}

/*
  Add the correct font weight in Edge and Safari.
*/

b,
strong {
  font-weight: bolder;
}

/*
  1. Use the user's configured \`mono\` font-family by default.
  2. Use the user's configured \`mono\` font-feature-settings by default.
  3. Use the user's configured \`mono\` font-variation-settings by default.
  4. Correct the odd \`em\` font sizing in all browsers.
*/

code,
kbd,
samp,
pre {
  font-family: --theme(
    --default-mono-font-family,
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    'Liberation Mono',
    'Courier New',
    monospace
  ); /* 1 */
  font-feature-settings: --theme(--default-mono-font-feature-settings, normal); /* 2 */
  font-variation-settings: --theme(--default-mono-font-variation-settings, normal); /* 3 */
  font-size: 1em; /* 4 */
}

/*
  Add the correct font size in all browsers.
*/

small {
  font-size: 80%;
}

/*
  Prevent \`sub\` and \`sup\` elements from affecting the line height in all browsers.
*/

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/*
  1. Remove text indentation from table contents in Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=999088, https://bugs.webkit.org/show_bug.cgi?id=201297)
  2. Correct table border color inheritance in all Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=935729, https://bugs.webkit.org/show_bug.cgi?id=195016)
  3. Remove gaps between table borders by default.
*/

table {
  text-indent: 0; /* 1 */
  border-color: inherit; /* 2 */
  border-collapse: collapse; /* 3 */
}

/*
  Use the modern Firefox focus style for all focusable elements.
*/

:-moz-focusring:where(:not(iframe)) {
  outline: auto;
}

/*
  Add the correct vertical alignment in Chrome and Firefox.
*/

progress {
  vertical-align: baseline;
}

/*
  Add the correct display in Chrome and Safari.
*/

summary {
  display: list-item;
}

/*
  Make lists unstyled by default.
*/

ol,
ul,
menu {
  list-style: none;
}

/*
  1. Make replaced elements \`display: block\` by default. (https://github.com/mozdevs/cssremedy/issues/14)
  2. Add \`vertical-align: middle\` to align replaced elements more sensibly by default. (https://github.com/jensimmons/cssremedy/issues/14#issuecomment-634934210)
      This can trigger a poorly considered lint error in some tools but is included by design.
*/

img,
svg,
video,
canvas,
audio,
iframe,
embed,
object {
  display: block; /* 1 */
  vertical-align: middle; /* 2 */
}

/*
  Constrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)
*/

img,
video {
  max-width: 100%;
  height: auto;
}

/*
  1. Inherit font styles in all browsers.
  2. Remove border radius in all browsers.
  3. Remove background color in all browsers.
  4. Ensure consistent opacity for disabled states in all browsers.
*/

button,
input,
select,
optgroup,
textarea,
::file-selector-button {
  font: inherit; /* 1 */
  font-feature-settings: inherit; /* 1 */
  font-variation-settings: inherit; /* 1 */
  letter-spacing: inherit; /* 1 */
  color: inherit; /* 1 */
  border-radius: 0; /* 2 */
  background-color: transparent; /* 3 */
  opacity: 1; /* 4 */
}

/*
  Restore default font weight.
*/

:where(select:is([multiple], [size])) optgroup {
  font-weight: bolder;
}

/*
  Restore indentation.
*/

:where(select:is([multiple], [size])) optgroup option {
  padding-inline-start: 20px;
}

/*
  Restore space after button.
*/

::file-selector-button {
  margin-inline-end: 4px;
}

/*
  Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)
*/

::placeholder {
  opacity: 1;
}

/*
  Set the default placeholder color to a semi-transparent version of the current text color in browsers that do not
  crash when using \`color-mix(\u2026)\` with \`currentcolor\`. (https://github.com/tailwindlabs/tailwindcss/issues/17194)
*/

@supports (not (-webkit-appearance: -apple-pay-button)) /* Not Safari */ or
  (contain-intrinsic-size: 1px) /* Safari 17+ */ {
  ::placeholder {
    color: color-mix(in oklab, currentcolor 50%, transparent);
  }
}

/*
  Prevent resizing textareas horizontally by default.
*/

textarea {
  resize: vertical;
}

/*
  Remove the inner padding in Chrome and Safari on macOS.
*/

::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
  1. Ensure date/time inputs have the same height when empty in iOS Safari.
  2. Ensure text alignment can be changed on date/time inputs in iOS Safari.
*/

::-webkit-date-and-time-value {
  min-height: 1lh; /* 1 */
  text-align: inherit; /* 2 */
}

/*
  Prevent height from changing on date/time inputs in macOS Safari when the input is set to \`display: block\`.
*/

::-webkit-datetime-edit {
  display: inline-flex;
}

/*
  Remove excess padding from pseudo-elements in date/time inputs to ensure consistent height across browsers.
*/

::-webkit-datetime-edit-fields-wrapper {
  padding: 0;
}

::-webkit-datetime-edit,
::-webkit-datetime-edit-year-field,
::-webkit-datetime-edit-month-field,
::-webkit-datetime-edit-day-field,
::-webkit-datetime-edit-hour-field,
::-webkit-datetime-edit-minute-field,
::-webkit-datetime-edit-second-field,
::-webkit-datetime-edit-millisecond-field,
::-webkit-datetime-edit-meridiem-field {
  padding-block: 0;
}

/*
  Center dropdown marker shown on inputs with paired \`<datalist>\`s in Chrome. (https://github.com/tailwindlabs/tailwindcss/issues/18499)
*/

::-webkit-calendar-picker-indicator {
  line-height: 1;
}

/*
  Remove the additional \`:invalid\` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)
*/

:-moz-ui-invalid {
  box-shadow: none;
}

/*
  Correct the inability to style the border radius in iOS Safari.
*/

button,
input:where([type='button'], [type='reset'], [type='submit']),
::file-selector-button {
  appearance: button;
}

/*
  Correct the cursor style of increment and decrement buttons in Safari.
*/

::-webkit-inner-spin-button,
::-webkit-outer-spin-button {
  height: auto;
}

/*
  Make elements with the HTML hidden attribute stay hidden by default.
*/

[hidden]:where(:not([hidden='until-found'])) {
  display: none !important;
}
`,yO=`@theme default {
  --font-sans:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial,
    sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';
  --font-serif: ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif;
  --font-mono:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New',
    monospace;

  --color-red-50: oklch(97.1% 0.013 17.38);
  --color-red-100: oklch(93.6% 0.032 17.717);
  --color-red-200: oklch(88.5% 0.062 18.334);
  --color-red-300: oklch(80.8% 0.114 19.571);
  --color-red-400: oklch(70.4% 0.191 22.216);
  --color-red-500: oklch(63.7% 0.237 25.331);
  --color-red-600: oklch(57.7% 0.245 27.325);
  --color-red-700: oklch(50.5% 0.213 27.518);
  --color-red-800: oklch(44.4% 0.177 26.899);
  --color-red-900: oklch(39.6% 0.141 25.723);
  --color-red-950: oklch(25.8% 0.092 26.042);

  --color-orange-50: oklch(98% 0.016 73.684);
  --color-orange-100: oklch(95.4% 0.038 75.164);
  --color-orange-200: oklch(90.1% 0.076 70.697);
  --color-orange-300: oklch(83.7% 0.128 66.29);
  --color-orange-400: oklch(75% 0.183 55.934);
  --color-orange-500: oklch(70.5% 0.213 47.604);
  --color-orange-600: oklch(64.6% 0.222 41.116);
  --color-orange-700: oklch(55.3% 0.195 38.402);
  --color-orange-800: oklch(47% 0.157 37.304);
  --color-orange-900: oklch(40.8% 0.123 38.172);
  --color-orange-950: oklch(26.6% 0.079 36.259);

  --color-amber-50: oklch(98.7% 0.022 95.277);
  --color-amber-100: oklch(96.2% 0.059 95.617);
  --color-amber-200: oklch(92.4% 0.12 95.746);
  --color-amber-300: oklch(87.9% 0.169 91.605);
  --color-amber-400: oklch(82.8% 0.189 84.429);
  --color-amber-500: oklch(76.9% 0.188 70.08);
  --color-amber-600: oklch(66.6% 0.179 58.318);
  --color-amber-700: oklch(55.5% 0.163 48.998);
  --color-amber-800: oklch(47.3% 0.137 46.201);
  --color-amber-900: oklch(41.4% 0.112 45.904);
  --color-amber-950: oklch(27.9% 0.077 45.635);

  --color-yellow-50: oklch(98.7% 0.026 102.212);
  --color-yellow-100: oklch(97.3% 0.071 103.193);
  --color-yellow-200: oklch(94.5% 0.129 101.54);
  --color-yellow-300: oklch(90.5% 0.182 98.111);
  --color-yellow-400: oklch(85.2% 0.199 91.936);
  --color-yellow-500: oklch(79.5% 0.184 86.047);
  --color-yellow-600: oklch(68.1% 0.162 75.834);
  --color-yellow-700: oklch(55.4% 0.135 66.442);
  --color-yellow-800: oklch(47.6% 0.114 61.907);
  --color-yellow-900: oklch(42.1% 0.095 57.708);
  --color-yellow-950: oklch(28.6% 0.066 53.813);

  --color-lime-50: oklch(98.6% 0.031 120.757);
  --color-lime-100: oklch(96.7% 0.067 122.328);
  --color-lime-200: oklch(93.8% 0.127 124.321);
  --color-lime-300: oklch(89.7% 0.196 126.665);
  --color-lime-400: oklch(84.1% 0.238 128.85);
  --color-lime-500: oklch(76.8% 0.233 130.85);
  --color-lime-600: oklch(64.8% 0.2 131.684);
  --color-lime-700: oklch(53.2% 0.157 131.589);
  --color-lime-800: oklch(45.3% 0.124 130.933);
  --color-lime-900: oklch(40.5% 0.101 131.063);
  --color-lime-950: oklch(27.4% 0.072 132.109);

  --color-green-50: oklch(98.2% 0.018 155.826);
  --color-green-100: oklch(96.2% 0.044 156.743);
  --color-green-200: oklch(92.5% 0.084 155.995);
  --color-green-300: oklch(87.1% 0.15 154.449);
  --color-green-400: oklch(79.2% 0.209 151.711);
  --color-green-500: oklch(72.3% 0.219 149.579);
  --color-green-600: oklch(62.7% 0.194 149.214);
  --color-green-700: oklch(52.7% 0.154 150.069);
  --color-green-800: oklch(44.8% 0.119 151.328);
  --color-green-900: oklch(39.3% 0.095 152.535);
  --color-green-950: oklch(26.6% 0.065 152.934);

  --color-emerald-50: oklch(97.9% 0.021 166.113);
  --color-emerald-100: oklch(95% 0.052 163.051);
  --color-emerald-200: oklch(90.5% 0.093 164.15);
  --color-emerald-300: oklch(84.5% 0.143 164.978);
  --color-emerald-400: oklch(76.5% 0.177 163.223);
  --color-emerald-500: oklch(69.6% 0.17 162.48);
  --color-emerald-600: oklch(59.6% 0.145 163.225);
  --color-emerald-700: oklch(50.8% 0.118 165.612);
  --color-emerald-800: oklch(43.2% 0.095 166.913);
  --color-emerald-900: oklch(37.8% 0.077 168.94);
  --color-emerald-950: oklch(26.2% 0.051 172.552);

  --color-teal-50: oklch(98.4% 0.014 180.72);
  --color-teal-100: oklch(95.3% 0.051 180.801);
  --color-teal-200: oklch(91% 0.096 180.426);
  --color-teal-300: oklch(85.5% 0.138 181.071);
  --color-teal-400: oklch(77.7% 0.152 181.912);
  --color-teal-500: oklch(70.4% 0.14 182.503);
  --color-teal-600: oklch(60% 0.118 184.704);
  --color-teal-700: oklch(51.1% 0.096 186.391);
  --color-teal-800: oklch(43.7% 0.078 188.216);
  --color-teal-900: oklch(38.6% 0.063 188.416);
  --color-teal-950: oklch(27.7% 0.046 192.524);

  --color-cyan-50: oklch(98.4% 0.019 200.873);
  --color-cyan-100: oklch(95.6% 0.045 203.388);
  --color-cyan-200: oklch(91.7% 0.08 205.041);
  --color-cyan-300: oklch(86.5% 0.127 207.078);
  --color-cyan-400: oklch(78.9% 0.154 211.53);
  --color-cyan-500: oklch(71.5% 0.143 215.221);
  --color-cyan-600: oklch(60.9% 0.126 221.723);
  --color-cyan-700: oklch(52% 0.105 223.128);
  --color-cyan-800: oklch(45% 0.085 224.283);
  --color-cyan-900: oklch(39.8% 0.07 227.392);
  --color-cyan-950: oklch(30.2% 0.056 229.695);

  --color-sky-50: oklch(97.7% 0.013 236.62);
  --color-sky-100: oklch(95.1% 0.026 236.824);
  --color-sky-200: oklch(90.1% 0.058 230.902);
  --color-sky-300: oklch(82.8% 0.111 230.318);
  --color-sky-400: oklch(74.6% 0.16 232.661);
  --color-sky-500: oklch(68.5% 0.169 237.323);
  --color-sky-600: oklch(58.8% 0.158 241.966);
  --color-sky-700: oklch(50% 0.134 242.749);
  --color-sky-800: oklch(44.3% 0.11 240.79);
  --color-sky-900: oklch(39.1% 0.09 240.876);
  --color-sky-950: oklch(29.3% 0.066 243.157);

  --color-blue-50: oklch(97% 0.014 254.604);
  --color-blue-100: oklch(93.2% 0.032 255.585);
  --color-blue-200: oklch(88.2% 0.059 254.128);
  --color-blue-300: oklch(80.9% 0.105 251.813);
  --color-blue-400: oklch(70.7% 0.165 254.624);
  --color-blue-500: oklch(62.3% 0.214 259.815);
  --color-blue-600: oklch(54.6% 0.245 262.881);
  --color-blue-700: oklch(48.8% 0.243 264.376);
  --color-blue-800: oklch(42.4% 0.199 265.638);
  --color-blue-900: oklch(37.9% 0.146 265.522);
  --color-blue-950: oklch(28.2% 0.091 267.935);

  --color-indigo-50: oklch(96.2% 0.018 272.314);
  --color-indigo-100: oklch(93% 0.034 272.788);
  --color-indigo-200: oklch(87% 0.065 274.039);
  --color-indigo-300: oklch(78.5% 0.115 274.713);
  --color-indigo-400: oklch(67.3% 0.182 276.935);
  --color-indigo-500: oklch(58.5% 0.233 277.117);
  --color-indigo-600: oklch(51.1% 0.262 276.966);
  --color-indigo-700: oklch(45.7% 0.24 277.023);
  --color-indigo-800: oklch(39.8% 0.195 277.366);
  --color-indigo-900: oklch(35.9% 0.144 278.697);
  --color-indigo-950: oklch(25.7% 0.09 281.288);

  --color-violet-50: oklch(96.9% 0.016 293.756);
  --color-violet-100: oklch(94.3% 0.029 294.588);
  --color-violet-200: oklch(89.4% 0.057 293.283);
  --color-violet-300: oklch(81.1% 0.111 293.571);
  --color-violet-400: oklch(70.2% 0.183 293.541);
  --color-violet-500: oklch(60.6% 0.25 292.717);
  --color-violet-600: oklch(54.1% 0.281 293.009);
  --color-violet-700: oklch(49.1% 0.27 292.581);
  --color-violet-800: oklch(43.2% 0.232 292.759);
  --color-violet-900: oklch(38% 0.189 293.745);
  --color-violet-950: oklch(28.3% 0.141 291.089);

  --color-purple-50: oklch(97.7% 0.014 308.299);
  --color-purple-100: oklch(94.6% 0.033 307.174);
  --color-purple-200: oklch(90.2% 0.063 306.703);
  --color-purple-300: oklch(82.7% 0.119 306.383);
  --color-purple-400: oklch(71.4% 0.203 305.504);
  --color-purple-500: oklch(62.7% 0.265 303.9);
  --color-purple-600: oklch(55.8% 0.288 302.321);
  --color-purple-700: oklch(49.6% 0.265 301.924);
  --color-purple-800: oklch(43.8% 0.218 303.724);
  --color-purple-900: oklch(38.1% 0.176 304.987);
  --color-purple-950: oklch(29.1% 0.149 302.717);

  --color-fuchsia-50: oklch(97.7% 0.017 320.058);
  --color-fuchsia-100: oklch(95.2% 0.037 318.852);
  --color-fuchsia-200: oklch(90.3% 0.076 319.62);
  --color-fuchsia-300: oklch(83.3% 0.145 321.434);
  --color-fuchsia-400: oklch(74% 0.238 322.16);
  --color-fuchsia-500: oklch(66.7% 0.295 322.15);
  --color-fuchsia-600: oklch(59.1% 0.293 322.896);
  --color-fuchsia-700: oklch(51.8% 0.253 323.949);
  --color-fuchsia-800: oklch(45.2% 0.211 324.591);
  --color-fuchsia-900: oklch(40.1% 0.17 325.612);
  --color-fuchsia-950: oklch(29.3% 0.136 325.661);

  --color-pink-50: oklch(97.1% 0.014 343.198);
  --color-pink-100: oklch(94.8% 0.028 342.258);
  --color-pink-200: oklch(89.9% 0.061 343.231);
  --color-pink-300: oklch(82.3% 0.12 346.018);
  --color-pink-400: oklch(71.8% 0.202 349.761);
  --color-pink-500: oklch(65.6% 0.241 354.308);
  --color-pink-600: oklch(59.2% 0.249 0.584);
  --color-pink-700: oklch(52.5% 0.223 3.958);
  --color-pink-800: oklch(45.9% 0.187 3.815);
  --color-pink-900: oklch(40.8% 0.153 2.432);
  --color-pink-950: oklch(28.4% 0.109 3.907);

  --color-rose-50: oklch(96.9% 0.015 12.422);
  --color-rose-100: oklch(94.1% 0.03 12.58);
  --color-rose-200: oklch(89.2% 0.058 10.001);
  --color-rose-300: oklch(81% 0.117 11.638);
  --color-rose-400: oklch(71.2% 0.194 13.428);
  --color-rose-500: oklch(64.5% 0.246 16.439);
  --color-rose-600: oklch(58.6% 0.253 17.585);
  --color-rose-700: oklch(51.4% 0.222 16.935);
  --color-rose-800: oklch(45.5% 0.188 13.697);
  --color-rose-900: oklch(41% 0.159 10.272);
  --color-rose-950: oklch(27.1% 0.105 12.094);

  --color-slate-50: oklch(98.4% 0.003 247.858);
  --color-slate-100: oklch(96.8% 0.007 247.896);
  --color-slate-200: oklch(92.9% 0.013 255.508);
  --color-slate-300: oklch(86.9% 0.022 252.894);
  --color-slate-400: oklch(70.4% 0.04 256.788);
  --color-slate-500: oklch(55.4% 0.046 257.417);
  --color-slate-600: oklch(44.6% 0.043 257.281);
  --color-slate-700: oklch(37.2% 0.044 257.287);
  --color-slate-800: oklch(27.9% 0.041 260.031);
  --color-slate-900: oklch(20.8% 0.042 265.755);
  --color-slate-950: oklch(12.9% 0.042 264.695);

  --color-gray-50: oklch(98.5% 0.002 247.839);
  --color-gray-100: oklch(96.7% 0.003 264.542);
  --color-gray-200: oklch(92.8% 0.006 264.531);
  --color-gray-300: oklch(87.2% 0.01 258.338);
  --color-gray-400: oklch(70.7% 0.022 261.325);
  --color-gray-500: oklch(55.1% 0.027 264.364);
  --color-gray-600: oklch(44.6% 0.03 256.802);
  --color-gray-700: oklch(37.3% 0.034 259.733);
  --color-gray-800: oklch(27.8% 0.033 256.848);
  --color-gray-900: oklch(21% 0.034 264.665);
  --color-gray-950: oklch(13% 0.028 261.692);

  --color-zinc-50: oklch(98.5% 0 none);
  --color-zinc-100: oklch(96.7% 0.001 286.375);
  --color-zinc-200: oklch(92% 0.004 286.32);
  --color-zinc-300: oklch(87.1% 0.006 286.286);
  --color-zinc-400: oklch(70.5% 0.015 286.067);
  --color-zinc-500: oklch(55.2% 0.016 285.938);
  --color-zinc-600: oklch(44.2% 0.017 285.786);
  --color-zinc-700: oklch(37% 0.013 285.805);
  --color-zinc-800: oklch(27.4% 0.006 286.033);
  --color-zinc-900: oklch(21% 0.006 285.885);
  --color-zinc-950: oklch(14.1% 0.005 285.823);

  --color-neutral-50: oklch(98.5% 0 none);
  --color-neutral-100: oklch(97% 0 none);
  --color-neutral-200: oklch(92.2% 0 none);
  --color-neutral-300: oklch(87% 0 none);
  --color-neutral-400: oklch(70.8% 0 none);
  --color-neutral-500: oklch(55.6% 0 none);
  --color-neutral-600: oklch(43.9% 0 none);
  --color-neutral-700: oklch(37.1% 0 none);
  --color-neutral-800: oklch(26.9% 0 none);
  --color-neutral-900: oklch(20.5% 0 none);
  --color-neutral-950: oklch(14.5% 0 none);

  --color-stone-50: oklch(98.5% 0.001 106.423);
  --color-stone-100: oklch(97% 0.001 106.424);
  --color-stone-200: oklch(92.3% 0.003 48.717);
  --color-stone-300: oklch(86.9% 0.005 56.366);
  --color-stone-400: oklch(70.9% 0.01 56.259);
  --color-stone-500: oklch(55.3% 0.013 58.071);
  --color-stone-600: oklch(44.4% 0.011 73.639);
  --color-stone-700: oklch(37.4% 0.01 67.558);
  --color-stone-800: oklch(26.8% 0.007 34.298);
  --color-stone-900: oklch(21.6% 0.006 56.043);
  --color-stone-950: oklch(14.7% 0.004 49.25);

  --color-mauve-50: oklch(98.5% 0 none);
  --color-mauve-100: oklch(96% 0.003 325.6);
  --color-mauve-200: oklch(92.2% 0.005 325.62);
  --color-mauve-300: oklch(86.5% 0.012 325.68);
  --color-mauve-400: oklch(71.1% 0.019 323.02);
  --color-mauve-500: oklch(54.2% 0.034 322.5);
  --color-mauve-600: oklch(43.5% 0.029 321.78);
  --color-mauve-700: oklch(36.4% 0.029 323.89);
  --color-mauve-800: oklch(26.3% 0.024 320.12);
  --color-mauve-900: oklch(21.2% 0.019 322.12);
  --color-mauve-950: oklch(14.5% 0.008 326);

  --color-olive-50: oklch(98.8% 0.003 106.5);
  --color-olive-100: oklch(96.6% 0.005 106.5);
  --color-olive-200: oklch(93% 0.007 106.5);
  --color-olive-300: oklch(88% 0.011 106.6);
  --color-olive-400: oklch(73.7% 0.021 106.9);
  --color-olive-500: oklch(58% 0.031 107.3);
  --color-olive-600: oklch(46.6% 0.025 107.3);
  --color-olive-700: oklch(39.4% 0.023 107.4);
  --color-olive-800: oklch(28.6% 0.016 107.4);
  --color-olive-900: oklch(22.8% 0.013 107.4);
  --color-olive-950: oklch(15.3% 0.006 107.1);

  --color-mist-50: oklch(98.7% 0.002 197.1);
  --color-mist-100: oklch(96.3% 0.002 197.1);
  --color-mist-200: oklch(92.5% 0.005 214.3);
  --color-mist-300: oklch(87.2% 0.007 219.6);
  --color-mist-400: oklch(72.3% 0.014 214.4);
  --color-mist-500: oklch(56% 0.021 213.5);
  --color-mist-600: oklch(45% 0.017 213.2);
  --color-mist-700: oklch(37.8% 0.015 216);
  --color-mist-800: oklch(27.5% 0.011 216.9);
  --color-mist-900: oklch(21.8% 0.008 223.9);
  --color-mist-950: oklch(14.8% 0.004 228.8);

  --color-taupe-50: oklch(98.6% 0.002 67.8);
  --color-taupe-100: oklch(96% 0.002 17.2);
  --color-taupe-200: oklch(92.2% 0.005 34.3);
  --color-taupe-300: oklch(86.8% 0.007 39.5);
  --color-taupe-400: oklch(71.4% 0.014 41.2);
  --color-taupe-500: oklch(54.7% 0.021 43.1);
  --color-taupe-600: oklch(43.8% 0.017 39.3);
  --color-taupe-700: oklch(36.7% 0.016 35.7);
  --color-taupe-800: oklch(26.8% 0.011 36.5);
  --color-taupe-900: oklch(21.4% 0.009 43.1);
  --color-taupe-950: oklch(14.7% 0.004 49.3);

  --color-black: #000;
  --color-white: #fff;

  --spacing: 0.25rem;

  --breakpoint-sm: 40rem;
  --breakpoint-md: 48rem;
  --breakpoint-lg: 64rem;
  --breakpoint-xl: 80rem;
  --breakpoint-2xl: 96rem;

  --container-3xs: 16rem;
  --container-2xs: 18rem;
  --container-xs: 20rem;
  --container-sm: 24rem;
  --container-md: 28rem;
  --container-lg: 32rem;
  --container-xl: 36rem;
  --container-2xl: 42rem;
  --container-3xl: 48rem;
  --container-4xl: 56rem;
  --container-5xl: 64rem;
  --container-6xl: 72rem;
  --container-7xl: 80rem;

  --text-xs: 0.75rem;
  --text-xs--line-height: calc(1 / 0.75);
  --text-sm: 0.875rem;
  --text-sm--line-height: calc(1.25 / 0.875);
  --text-base: 1rem;
  --text-base--line-height: calc(1.5 / 1);
  --text-lg: 1.125rem;
  --text-lg--line-height: calc(1.75 / 1.125);
  --text-xl: 1.25rem;
  --text-xl--line-height: calc(1.75 / 1.25);
  --text-2xl: 1.5rem;
  --text-2xl--line-height: calc(2 / 1.5);
  --text-3xl: 1.875rem;
  --text-3xl--line-height: calc(2.25 / 1.875);
  --text-4xl: 2.25rem;
  --text-4xl--line-height: calc(2.5 / 2.25);
  --text-5xl: 3rem;
  --text-5xl--line-height: 1;
  --text-6xl: 3.75rem;
  --text-6xl--line-height: 1;
  --text-7xl: 4.5rem;
  --text-7xl--line-height: 1;
  --text-8xl: 6rem;
  --text-8xl--line-height: 1;
  --text-9xl: 8rem;
  --text-9xl--line-height: 1;

  --font-weight-thin: 100;
  --font-weight-extralight: 200;
  --font-weight-light: 300;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --font-weight-extrabold: 800;
  --font-weight-black: 900;

  --tracking-tighter: -0.05em;
  --tracking-tight: -0.025em;
  --tracking-normal: 0em;
  --tracking-wide: 0.025em;
  --tracking-wider: 0.05em;
  --tracking-widest: 0.1em;

  --leading-tight: 1.25;
  --leading-snug: 1.375;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
  --leading-loose: 2;

  --radius-xs: 0.125rem;
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-2xl: 1rem;
  --radius-3xl: 1.5rem;
  --radius-4xl: 2rem;

  --shadow-2xs: 0 1px rgb(0 0 0 / 0.05);
  --shadow-xs: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  --shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);

  --inset-shadow-2xs: inset 0 1px rgb(0 0 0 / 0.05);
  --inset-shadow-xs: inset 0 1px 1px rgb(0 0 0 / 0.05);
  --inset-shadow-sm: inset 0 2px 4px rgb(0 0 0 / 0.05);

  --drop-shadow-xs: 0 1px 1px rgb(0 0 0 / 0.05);
  --drop-shadow-sm: 0 1px 2px rgb(0 0 0 / 0.15);
  --drop-shadow-md: 0 3px 3px rgb(0 0 0 / 0.12);
  --drop-shadow-lg: 0 4px 4px rgb(0 0 0 / 0.15);
  --drop-shadow-xl: 0 9px 7px rgb(0 0 0 / 0.1);
  --drop-shadow-2xl: 0 25px 25px rgb(0 0 0 / 0.15);

  --text-shadow-2xs: 0px 1px 0px rgb(0 0 0 / 0.15);
  --text-shadow-xs: 0px 1px 1px rgb(0 0 0 / 0.2);
  --text-shadow-sm:
    0px 1px 0px rgb(0 0 0 / 0.075), 0px 1px 1px rgb(0 0 0 / 0.075), 0px 2px 2px rgb(0 0 0 / 0.075);
  --text-shadow-md:
    0px 1px 1px rgb(0 0 0 / 0.1), 0px 1px 2px rgb(0 0 0 / 0.1), 0px 2px 4px rgb(0 0 0 / 0.1);
  --text-shadow-lg:
    0px 1px 2px rgb(0 0 0 / 0.1), 0px 3px 2px rgb(0 0 0 / 0.1), 0px 4px 8px rgb(0 0 0 / 0.1);

  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);

  --animate-spin: spin 1s linear infinite;
  --animate-ping: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
  --animate-pulse: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  --animate-bounce: bounce 1s infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes ping {
    75%,
    100% {
      transform: scale(2);
      opacity: 0;
    }
  }

  @keyframes pulse {
    50% {
      opacity: 0.5;
    }
  }

  @keyframes bounce {
    0%,
    100% {
      transform: translateY(-25%);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }

    50% {
      transform: none;
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
  }

  --blur-xs: 4px;
  --blur-sm: 8px;
  --blur-md: 12px;
  --blur-lg: 16px;
  --blur-xl: 24px;
  --blur-2xl: 40px;
  --blur-3xl: 64px;

  --perspective-dramatic: 100px;
  --perspective-near: 300px;
  --perspective-normal: 500px;
  --perspective-midrange: 800px;
  --perspective-distant: 1200px;

  --aspect-video: 16 / 9;

  --default-transition-duration: 150ms;
  --default-transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  --default-font-family: --theme(--font-sans, initial);
  --default-font-feature-settings: --theme(--font-sans--font-feature-settings, initial);
  --default-font-variation-settings: --theme(--font-sans--font-variation-settings, initial);
  --default-mono-font-family: --theme(--font-mono, initial);
  --default-mono-font-feature-settings: --theme(--font-mono--font-feature-settings, initial);
  --default-mono-font-variation-settings: --theme(--font-mono--font-variation-settings, initial);
}

/* Deprecated */
@theme default inline reference {
  --blur: 8px;
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-inner: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);
  --drop-shadow: 0 1px 2px rgb(0 0 0 / 0.1), 0 1px 1px rgb(0 0 0 / 0.06);
  --radius: 0.25rem;
  --max-width-prose: 65ch;
}
`,wO=`@tailwind utilities;
`,xm={index:xO,preflight:bO,theme:yO,utilities:wO},kO=class{start(l){performance.mark(`${l} (start)`)}end(l,f){performance.mark(`${l} (end)`),performance.measure(l,{start:`${l} (start)`,end:`${l} (end)`,detail:f})}hit(l,f){performance.mark(
l,{detail:f})}error(l){throw performance.mark("(error)",{detail:{error:`${l}`}}),l}},_S="text/tailwindcss",bm,y0=new Set,w0="",k0=document.createElement("style"),ES=Promise.resolve(),SO=1,go=new kO;async function CO(){go.start("Create compi\
ler"),go.start("Reading Stylesheets");let l=document.querySelectorAll(`style[type="${_S}"]`),f="";for(let d of l)DS(d),f+=d.textContent+`
`;if(f.includes("@import")||(f=`@import "tailwindcss";${f}`),go.end("Reading Stylesheets",{size:f.length,changed:w0!==f}),w0!==f){w0=f,go.start("Compile CSS");try{bm=await vO(f,{base:"/",loadStylesheet:LO,loadModule:IO})}finally{go.end("Com\
pile CSS"),go.end("Create compiler")}y0.clear()}}async function LO(l,f){function d(){if(l==="tailwindcss")return{path:"virtual:tailwindcss/index.css",base:f,content:xm.index};if(l==="tailwindcss/preflight"||l==="tailwindcss/preflight.css"||
l==="./preflight.css")return{path:"virtual:tailwindcss/preflight.css",base:f,content:xm.preflight};if(l==="tailwindcss/theme"||l==="tailwindcss/theme.css"||l==="./theme.css")return{path:"virtual:tailwindcss/theme.css",base:f,content:xm.theme};
if(l==="tailwindcss/utilities"||l==="tailwindcss/utilities.css"||l==="./utilities.css")return{path:"virtual:tailwindcss/utilities.css",base:f,content:xm.utilities};throw new Error(`The browser build does not support @import for "${l}"`)}try{
let u=d();return go.hit("Loaded stylesheet",{id:l,base:f,size:u.content.length}),u}catch(u){throw go.hit("Failed to load stylesheet",{id:l,base:f,error:u.message??u}),u}}async function IO(){throw new Error("The browser build does not suppor\
t plugins or config files.")}async function TO(l){if(!bm)return;let f=new Set;go.start("Collect classes");for(let d of document.querySelectorAll("[class]"))for(let u of d.classList)y0.has(u)||(y0.add(u),f.add(u));go.end("Collect classes",{count:f.
size}),!(f.size===0&&l==="incremental")&&(go.start("Build utilities"),k0.textContent=bm.build(Array.from(f)),go.end("Build utilities"))}function ym(l){async function f(){if(!bm&&l!=="full")return;let d=SO++;go.start(`Build #${d} (${l})`),l===
"full"&&await CO(),go.start("Build"),await TO(l),go.end("Build"),go.end(`Build #${d} (${l})`)}ES=ES.then(f).catch(d=>go.error(d))}var AO=new MutationObserver(()=>ym("full"));function DS(l){AO.observe(l,{attributes:!0,attributeFilter:["type"],
characterData:!0,subtree:!0,childList:!0})}new MutationObserver(l=>{let f=0,d=0;for(let u of l){for(let g of u.addedNodes)g.nodeType===Node.ELEMENT_NODE&&g.tagName==="STYLE"&&g.getAttribute("type")===_S&&(DS(g),f++);for(let g of u.addedNodes)
g.nodeType===1&&g!==k0&&d++;u.type==="attributes"&&d++}if(f>0)return ym("full");if(d>0)return ym("incremental")}).observe(document.documentElement,{attributes:!0,attributeFilter:["class"],childList:!0,subtree:!0}),ym("full"),document.head.append(
k0)})()});var Vk=ie(ot()),dP=ie(eA());var V;(function(e){e[e.NONE=0]="NONE";let a=1;e[e._abstract=a]="_abstract";let o=a+1;e[e._accessor=o]="_accessor";let r=o+1;e[e._as=r]="_as";let n=r+1;e[e._assert=n]="_assert";let i=n+1;e[e._asserts=i]="_asserts";let c=i+1;e[e._async=c]="_a\
sync";let p=c+1;e[e._await=p]="_await";let m=p+1;e[e._checks=m]="_checks";let k=m+1;e[e._constructor=k]="_constructor";let b=k+1;e[e._declare=b]="_declare";let w=b+1;e[e._enum=w]="_enum";let S=w+1;e[e._exports=S]="_exports";let O=S+1;e[e._from=
O]="_from";let H=O+1;e[e._get=H]="_get";let B=H+1;e[e._global=B]="_global";let L=B+1;e[e._implements=L]="_implements";let T=L+1;e[e._infer=T]="_infer";let E=T+1;e[e._interface=E]="_interface";let q=E+1;e[e._is=q]="_is";let G=q+1;e[e._keyof=
G]="_keyof";let Y=G+1;e[e._mixins=Y]="_mixins";let Q=Y+1;e[e._module=Q]="_module";let X=Q+1;e[e._namespace=X]="_namespace";let ne=X+1;e[e._of=ne]="_of";let de=ne+1;e[e._opaque=de]="_opaque";let Se=de+1;e[e._out=Se]="_out";let Ae=Se+1;e[e._override=
Ae]="_override";let Ne=Ae+1;e[e._private=Ne]="_private";let De=Ne+1;e[e._protected=De]="_protected";let $e=De+1;e[e._proto=$e]="_proto";let xe=$e+1;e[e._public=xe]="_public";let ze=xe+1;e[e._readonly=ze]="_readonly";let _e=ze+1;e[e._require=
_e]="_require";let Pe=_e+1;e[e._satisfies=Pe]="_satisfies";let le=Pe+1;e[e._set=le]="_set";let tt=le+1;e[e._static=tt]="_static";let bt=tt+1;e[e._symbol=bt]="_symbol";let Ft=bt+1;e[e._type=Ft]="_type";let Ye=Ft+1;e[e._unique=Ye]="_unique";let Ee=Ye+
1;e[e._using=Ee]="_using"})(V||(V={}));var s;(function(e){e[e.PRECEDENCE_MASK=15]="PRECEDENCE_MASK";let a=16;e[e.IS_KEYWORD=a]="IS_KEYWORD";let o=32;e[e.IS_ASSIGN=o]="IS_ASSIGN";let r=64;e[e.IS_RIGHT_ASSOCIATIVE=r]="IS_RIGHT_ASSOCIATIVE";let n=128;e[e.IS_PREFIX=n]="IS_PREFIX";let i=256;
e[e.IS_POSTFIX=i]="IS_POSTFIX";let c=512;e[e.IS_EXPRESSION_START=c]="IS_EXPRESSION_START";let p=512;e[e.num=p]="num";let m=1536;e[e.bigint=m]="bigint";let k=2560;e[e.decimal=k]="decimal";let b=3584;e[e.regexp=b]="regexp";let w=4608;e[e.string=
w]="string";let S=5632;e[e.name=S]="name";let O=6144;e[e.eof=O]="eof";let H=7680;e[e.bracketL=H]="bracketL";let B=8192;e[e.bracketR=B]="bracketR";let L=9728;e[e.braceL=L]="braceL";let T=10752;e[e.braceBarL=T]="braceBarL";let E=11264;e[e.braceR=
E]="braceR";let q=12288;e[e.braceBarR=q]="braceBarR";let G=13824;e[e.parenL=G]="parenL";let Y=14336;e[e.parenR=Y]="parenR";let Q=15360;e[e.comma=Q]="comma";let X=16384;e[e.semi=X]="semi";let ne=17408;e[e.colon=ne]="colon";let de=18432;e[e.doubleColon=
de]="doubleColon";let Se=19456;e[e.dot=Se]="dot";let Ae=20480;e[e.question=Ae]="question";let Ne=21504;e[e.questionDot=Ne]="questionDot";let De=22528;e[e.arrow=De]="arrow";let $e=23552;e[e.template=$e]="template";let xe=24576;e[e.ellipsis=xe]=
"ellipsis";let ze=25600;e[e.backQuote=ze]="backQuote";let _e=27136;e[e.dollarBraceL=_e]="dollarBraceL";let Pe=27648;e[e.at=Pe]="at";let le=29184;e[e.hash=le]="hash";let tt=29728;e[e.eq=tt]="eq";let bt=30752;e[e.assign=bt]="assign";let Ft=32640;
e[e.preIncDec=Ft]="preIncDec";let Ye=33664;e[e.postIncDec=Ye]="postIncDec";let Ee=34432;e[e.bang=Ee]="bang";let me=35456;e[e.tilde=me]="tilde";let lt=35841;e[e.pipeline=lt]="pipeline";let It=36866;e[e.nullishCoalescing=It]="nullishCoalescin\
g";let Fe=37890;e[e.logicalOR=Fe]="logicalOR";let qe=38915;e[e.logicalAND=qe]="logicalAND";let Tt=39940;e[e.bitwiseOR=Tt]="bitwiseOR";let kt=40965;e[e.bitwiseXOR=kt]="bitwiseXOR";let Ze=41990;e[e.bitwiseAND=Ze]="bitwiseAND";let it=43015;e[e.
equality=it]="equality";let ft=44040;e[e.lessThan=ft]="lessThan";let or=45064;e[e.greaterThan=or]="greaterThan";let Eo=46088;e[e.relationalOrEqual=Eo]="relationalOrEqual";let Ur=47113;e[e.bitShiftL=Ur]="bitShiftL";let Uo=48137;e[e.bitShiftR=
Uo]="bitShiftR";let Ho=49802;e[e.plus=Ho]="plus";let fs=50826;e[e.minus=fs]="minus";let va=51723;e[e.modulo=va]="modulo";let cn=52235;e[e.star=cn]="star";let rr=53259;e[e.slash=rr]="slash";let sl=54348;e[e.exponent=sl]="exponent";let ll=55296;
e[e.jsxName=ll]="jsxName";let xr=56320;e[e.jsxText=xr]="jsxText";let fn=57344;e[e.jsxEmptyText=fn]="jsxEmptyText";let ds=58880;e[e.jsxTagStart=ds]="jsxTagStart";let On=59392;e[e.jsxTagEnd=On]="jsxTagEnd";let Hr=60928;e[e.typeParameterStart=
Hr]="typeParameterStart";let Kt=61440;e[e.nonNullAssertion=Kt]="nonNullAssertion";let Vo=62480;e[e._break=Vo]="_break";let at=63504;e[e._case=at]="_case";let br=64528;e[e._catch=br]="_catch";let il=65552;e[e._continue=il]="_continue";let ul=66576;
e[e._debugger=ul]="_debugger";let St=67600;e[e._default=St]="_default";let cl=68624;e[e._do=cl]="_do";let ps=69648;e[e._else=ps]="_else";let jo=70672;e[e._finally=jo]="_finally";let ms=71696;e[e._for=ms]="_for";let pi=73232;e[e._function=pi]=
"_function";let hs=73744;e[e._if=hs]="_if";let gs=74768;e[e._return=gs]="_return";let st=75792;e[e._switch=st]="_switch";let da=77456;e[e._throw=da]="_throw";let Ra=77840;e[e._try=Ra]="_try";let Fa=78864;e[e._var=Fa]="_var";let dn=79888;e[e.
_let=dn]="_let";let xa=80912;e[e._const=xa]="_const";let $a=81936;e[e._while=$a]="_while";let yt=82960;e[e._with=yt]="_with";let pn=84496;e[e._new=pn]="_new";let we=85520;e[e._this=we]="_this";let Ue=86544;e[e._super=Ue]="_super";let vu=87568;
e[e._class=vu]="_class";let uf=88080;e[e._extends=uf]="_extends";let xu=89104;e[e._export=xu]="_export";let cf=90640;e[e._import=cf]="_import";let ff=91664;e[e._yield=ff]="_yield";let qt=92688;e[e._null=qt]="_null";let Mt=93712;e[e._true=Mt]=
"_true";let Sa=94736;e[e._false=Sa]="_false";let x=95256;e[e._in=x]="_in";let bu=96280;e[e._instanceof=bu]="_instanceof";let Oa=97936;e[e._typeof=Oa]="_typeof";let ht=98960;e[e._void=ht]="_void";let nr=99984;e[e._delete=nr]="_delete";let df=100880;
e[e._async=df]="_async";let mi=101904;e[e._get=mi]="_get";let Wg=102928;e[e._set=Wg]="_set";let nm=103952;e[e._declare=nm]="_declare";let Yg=104976;e[e._readonly=Yg]="_readonly";let Nn=106e3;e[e._abstract=Nn]="_abstract";let Zg=107024;e[e._static=
Zg]="_static";let sm=107536;e[e._public=sm]="_public";let lm=108560;e[e._private=lm]="_private";let pf=109584;e[e._protected=pf]="_protected";let Qg=110608;e[e._override=Qg]="_override";let im=112144;e[e._as=im]="_as";let yu=113168;e[e._enum=
yu]="_enum";let mf=114192;e[e._type=mf]="_type";let wu=115216;e[e._implements=wu]="_implements"})(s||(s={}));function Ab(e){switch(e){case s.num:return"num";case s.bigint:return"bigint";case s.decimal:return"decimal";case s.regexp:return"re\
gexp";case s.string:return"string";case s.name:return"name";case s.eof:return"eof";case s.bracketL:return"[";case s.bracketR:return"]";case s.braceL:return"{";case s.braceBarL:return"{|";case s.braceR:return"}";case s.braceBarR:return"|}";case s.
parenL:return"(";case s.parenR:return")";case s.comma:return",";case s.semi:return";";case s.colon:return":";case s.doubleColon:return"::";case s.dot:return".";case s.question:return"?";case s.questionDot:return"?.";case s.arrow:return"=>";case s.
template:return"template";case s.ellipsis:return"...";case s.backQuote:return"`";case s.dollarBraceL:return"${";case s.at:return"@";case s.hash:return"#";case s.eq:return"=";case s.assign:return"_=";case s.preIncDec:return"++/--";case s.postIncDec:
return"++/--";case s.bang:return"!";case s.tilde:return"~";case s.pipeline:return"|>";case s.nullishCoalescing:return"??";case s.logicalOR:return"||";case s.logicalAND:return"&&";case s.bitwiseOR:return"|";case s.bitwiseXOR:return"^";case s.
bitwiseAND:return"&";case s.equality:return"==/!=";case s.lessThan:return"<";case s.greaterThan:return">";case s.relationalOrEqual:return"<=/>=";case s.bitShiftL:return"<<";case s.bitShiftR:return">>/>>>";case s.plus:return"+";case s.minus:
return"-";case s.modulo:return"%";case s.star:return"*";case s.slash:return"/";case s.exponent:return"**";case s.jsxName:return"jsxName";case s.jsxText:return"jsxText";case s.jsxEmptyText:return"jsxEmptyText";case s.jsxTagStart:return"jsxTa\
gStart";case s.jsxTagEnd:return"jsxTagEnd";case s.typeParameterStart:return"typeParameterStart";case s.nonNullAssertion:return"nonNullAssertion";case s._break:return"break";case s._case:return"case";case s._catch:return"catch";case s._continue:
return"continue";case s._debugger:return"debugger";case s._default:return"default";case s._do:return"do";case s._else:return"else";case s._finally:return"finally";case s._for:return"for";case s._function:return"function";case s._if:return"i\
f";case s._return:return"return";case s._switch:return"switch";case s._throw:return"throw";case s._try:return"try";case s._var:return"var";case s._let:return"let";case s._const:return"const";case s._while:return"while";case s._with:return"w\
ith";case s._new:return"new";case s._this:return"this";case s._super:return"super";case s._class:return"class";case s._extends:return"extends";case s._export:return"export";case s._import:return"import";case s._yield:return"yield";case s._null:
return"null";case s._true:return"true";case s._false:return"false";case s._in:return"in";case s._instanceof:return"instanceof";case s._typeof:return"typeof";case s._void:return"void";case s._delete:return"delete";case s._async:return"async";case s.
_get:return"get";case s._set:return"set";case s._declare:return"declare";case s._readonly:return"readonly";case s._abstract:return"abstract";case s._static:return"static";case s._public:return"public";case s._private:return"private";case s.
_protected:return"protected";case s._override:return"override";case s._as:return"as";case s._enum:return"enum";case s._type:return"type";case s._implements:return"implements";default:return""}}var pr=class{constructor(t,a,o){this.startTokenIndex=t,this.endTokenIndex=a,this.isFunctionScope=o}},Rb=class{constructor(t,a,o,r,n,i,c,p,m,k,b,w,S){this.potentialArrowAt=t,this.noAnonFunctionType=a,this.inDisallowConditionalTypesContext=o,
this.tokensLength=r,this.scopesLength=n,this.pos=i,this.type=c,this.contextualKeyword=p,this.start=m,this.end=k,this.isType=b,this.scopeDepth=w,this.error=S}},yd=class e{constructor(){e.prototype.__init.call(this),e.prototype.__init2.call(this),
e.prototype.__init3.call(this),e.prototype.__init4.call(this),e.prototype.__init5.call(this),e.prototype.__init6.call(this),e.prototype.__init7.call(this),e.prototype.__init8.call(this),e.prototype.__init9.call(this),e.prototype.__init10.call(
this),e.prototype.__init11.call(this),e.prototype.__init12.call(this),e.prototype.__init13.call(this)}__init(){this.potentialArrowAt=-1}__init2(){this.noAnonFunctionType=!1}__init3(){this.inDisallowConditionalTypesContext=!1}__init4(){this.
tokens=[]}__init5(){this.scopes=[]}__init6(){this.pos=0}__init7(){this.type=s.eof}__init8(){this.contextualKeyword=V.NONE}__init9(){this.start=0}__init10(){this.end=0}__init11(){this.isType=!1}__init12(){this.scopeDepth=0}__init13(){this.error=
null}snapshot(){return new Rb(this.potentialArrowAt,this.noAnonFunctionType,this.inDisallowConditionalTypesContext,this.tokens.length,this.scopes.length,this.pos,this.type,this.contextualKeyword,this.start,this.end,this.isType,this.scopeDepth,
this.error)}restoreFromSnapshot(t){this.potentialArrowAt=t.potentialArrowAt,this.noAnonFunctionType=t.noAnonFunctionType,this.inDisallowConditionalTypesContext=t.inDisallowConditionalTypesContext,this.tokens.length=t.tokensLength,this.scopes.
length=t.scopesLength,this.pos=t.pos,this.type=t.type,this.contextualKeyword=t.contextualKeyword,this.start=t.start,this.end=t.end,this.isType=t.isType,this.scopeDepth=t.scopeDepth,this.error=t.error}};var K;(function(e){e[e.backSpace=8]="backSpace";let a=10;e[e.lineFeed=a]="lineFeed";let o=9;e[e.tab=o]="tab";let r=13;e[e.carriageReturn=r]="carriageReturn";let n=14;e[e.shiftOut=n]="shiftOut";let i=32;e[e.space=i]="space";let c=33;e[e.exclamationMark=
c]="exclamationMark";let p=34;e[e.quotationMark=p]="quotationMark";let m=35;e[e.numberSign=m]="numberSign";let k=36;e[e.dollarSign=k]="dollarSign";let b=37;e[e.percentSign=b]="percentSign";let w=38;e[e.ampersand=w]="ampersand";let S=39;e[e.
apostrophe=S]="apostrophe";let O=40;e[e.leftParenthesis=O]="leftParenthesis";let H=41;e[e.rightParenthesis=H]="rightParenthesis";let B=42;e[e.asterisk=B]="asterisk";let L=43;e[e.plusSign=L]="plusSign";let T=44;e[e.comma=T]="comma";let E=45;
e[e.dash=E]="dash";let q=46;e[e.dot=q]="dot";let G=47;e[e.slash=G]="slash";let Y=48;e[e.digit0=Y]="digit0";let Q=49;e[e.digit1=Q]="digit1";let X=50;e[e.digit2=X]="digit2";let ne=51;e[e.digit3=ne]="digit3";let de=52;e[e.digit4=de]="digit4";let Se=53;
e[e.digit5=Se]="digit5";let Ae=54;e[e.digit6=Ae]="digit6";let Ne=55;e[e.digit7=Ne]="digit7";let De=56;e[e.digit8=De]="digit8";let $e=57;e[e.digit9=$e]="digit9";let xe=58;e[e.colon=xe]="colon";let ze=59;e[e.semicolon=ze]="semicolon";let _e=60;
e[e.lessThan=_e]="lessThan";let Pe=61;e[e.equalsTo=Pe]="equalsTo";let le=62;e[e.greaterThan=le]="greaterThan";let tt=63;e[e.questionMark=tt]="questionMark";let bt=64;e[e.atSign=bt]="atSign";let Ft=65;e[e.uppercaseA=Ft]="uppercaseA";let Ye=66;
e[e.uppercaseB=Ye]="uppercaseB";let Ee=67;e[e.uppercaseC=Ee]="uppercaseC";let me=68;e[e.uppercaseD=me]="uppercaseD";let lt=69;e[e.uppercaseE=lt]="uppercaseE";let It=70;e[e.uppercaseF=It]="uppercaseF";let Fe=71;e[e.uppercaseG=Fe]="uppercaseG";
let qe=72;e[e.uppercaseH=qe]="uppercaseH";let Tt=73;e[e.uppercaseI=Tt]="uppercaseI";let kt=74;e[e.uppercaseJ=kt]="uppercaseJ";let Ze=75;e[e.uppercaseK=Ze]="uppercaseK";let it=76;e[e.uppercaseL=it]="uppercaseL";let ft=77;e[e.uppercaseM=ft]="\
uppercaseM";let or=78;e[e.uppercaseN=or]="uppercaseN";let Eo=79;e[e.uppercaseO=Eo]="uppercaseO";let Ur=80;e[e.uppercaseP=Ur]="uppercaseP";let Uo=81;e[e.uppercaseQ=Uo]="uppercaseQ";let Ho=82;e[e.uppercaseR=Ho]="uppercaseR";let fs=83;e[e.uppercaseS=
fs]="uppercaseS";let va=84;e[e.uppercaseT=va]="uppercaseT";let cn=85;e[e.uppercaseU=cn]="uppercaseU";let rr=86;e[e.uppercaseV=rr]="uppercaseV";let sl=87;e[e.uppercaseW=sl]="uppercaseW";let ll=88;e[e.uppercaseX=ll]="uppercaseX";let xr=89;e[e.
uppercaseY=xr]="uppercaseY";let fn=90;e[e.uppercaseZ=fn]="uppercaseZ";let ds=91;e[e.leftSquareBracket=ds]="leftSquareBracket";let On=92;e[e.backslash=On]="backslash";let Hr=93;e[e.rightSquareBracket=Hr]="rightSquareBracket";let Kt=94;e[e.caret=
Kt]="caret";let Vo=95;e[e.underscore=Vo]="underscore";let at=96;e[e.graveAccent=at]="graveAccent";let br=97;e[e.lowercaseA=br]="lowercaseA";let il=98;e[e.lowercaseB=il]="lowercaseB";let ul=99;e[e.lowercaseC=ul]="lowercaseC";let St=100;e[e.lowercaseD=
St]="lowercaseD";let cl=101;e[e.lowercaseE=cl]="lowercaseE";let ps=102;e[e.lowercaseF=ps]="lowercaseF";let jo=103;e[e.lowercaseG=jo]="lowercaseG";let ms=104;e[e.lowercaseH=ms]="lowercaseH";let pi=105;e[e.lowercaseI=pi]="lowercaseI";let hs=106;
e[e.lowercaseJ=hs]="lowercaseJ";let gs=107;e[e.lowercaseK=gs]="lowercaseK";let st=108;e[e.lowercaseL=st]="lowercaseL";let da=109;e[e.lowercaseM=da]="lowercaseM";let Ra=110;e[e.lowercaseN=Ra]="lowercaseN";let Fa=111;e[e.lowercaseO=Fa]="lower\
caseO";let dn=112;e[e.lowercaseP=dn]="lowercaseP";let xa=113;e[e.lowercaseQ=xa]="lowercaseQ";let $a=114;e[e.lowercaseR=$a]="lowercaseR";let yt=115;e[e.lowercaseS=yt]="lowercaseS";let pn=116;e[e.lowercaseT=pn]="lowercaseT";let we=117;e[e.lowercaseU=
we]="lowercaseU";let Ue=118;e[e.lowercaseV=Ue]="lowercaseV";let vu=119;e[e.lowercaseW=vu]="lowercaseW";let uf=120;e[e.lowercaseX=uf]="lowercaseX";let xu=121;e[e.lowercaseY=xu]="lowercaseY";let cf=122;e[e.lowercaseZ=cf]="lowercaseZ";let ff=123;
e[e.leftCurlyBrace=ff]="leftCurlyBrace";let qt=124;e[e.verticalBar=qt]="verticalBar";let Mt=125;e[e.rightCurlyBrace=Mt]="rightCurlyBrace";let Sa=126;e[e.tilde=Sa]="tilde";let x=160;e[e.nonBreakingSpace=x]="nonBreakingSpace";let bu=5760;e[e.
oghamSpaceMark=bu]="oghamSpaceMark";let Oa=8232;e[e.lineSeparator=Oa]="lineSeparator";let ht=8233;e[e.paragraphSeparator=ht]="paragraphSeparator"})(K||(K={}));var Ic,Lt,_t,h,ke,tA;function Vi(){return tA++}function aA(e){if("pos"in e){let t=s8(e.pos);e.message+=` (${t.line}:${t.column})`,e.loc=t}return e}var _b=class{constructor(t,a){this.line=t,this.column=a}};function s8(e){let t=1,a=1;for(let o=0;o<
e;o++)ke.charCodeAt(o)===K.lineFeed?(t++,a=1):a++;return new _b(t,a)}function oA(e,t,a,o){ke=e,h=new yd,tA=1,Ic=t,Lt=a,_t=o}function He(e){return h.contextualKeyword===e}function Tc(e){let t=Bs();return t.type===s.name&&t.contextualKeyword===e}function wa(e){return h.contextualKeyword===e&&te(s.name)}function fa(e){wa(e)||rt()}function Lo(){return z(s.eof)||z(s.
braceR)||uo()}function uo(){let e=h.tokens[h.tokens.length-1],t=e?e.end:0;for(let a=t;a<h.start;a++){let o=ke.charCodeAt(a);if(o===K.lineFeed||o===K.carriageReturn||o===8232||o===8233)return!0}return!1}function uh(){let e=wd();for(let t=h.end;t<
e;t++){let a=ke.charCodeAt(t);if(a===K.lineFeed||a===K.carriageReturn||a===8232||a===8233)return!0}return!1}function en(){return te(s.semi)||Lo()}function Qt(){en()||rt('Unexpected token, expected ";"')}function oe(e){te(e)||rt(`Unexpected \
token, expected "${Ab(e)}"`)}function rt(e="Unexpected token",t=h.start){if(h.error)return;let a=new SyntaxError(e);a.pos=t,h.error=a,h.pos=ke.length,ut(s.eof)}var Eb=[9,11,12,K.space,K.nonBreakingSpace,K.oghamSpaceMark,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288,65279],Db=/(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g,Mb=new Uint8Array(65536);for(let e of Eb)Mb[e]=1;function l8(e){if(e<48)return e===36;if(e<58)return!0;if(e<65)return!1;if(e<91)return!0;if(e<97)return e===95;if(e<123)return!0;if(e<128)return!1;throw new Error("Should not be called with non-ASCII char code.")}var Yo=new Uint8Array(65536);
for(let e=0;e<128;e++)Yo[e]=l8(e)?1:0;for(let e=128;e<65536;e++)Yo[e]=1;for(let e of Eb)Yo[e]=0;Yo[8232]=0;Yo[8233]=0;var zs=Yo.slice();for(let e=K.digit0;e<=K.digit9;e++)zs[e]=0;var Pb=new Int32Array([-1,27,783,918,1755,2376,2862,3483,-1,3699,-1,4617,4752,4833,5130,5508,5940,-1,6480,6939,7749,8181,8451,8613,-1,8829,-1,-1,-1,54,243,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,432,-1,-1,-1,675,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,81,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,108,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,135,-1,-1,-1,-1,-1,-1,-1,-1,-1,162,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,189,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,216,-1,-1,-1,-1,-1,-1,V._abstract<<
1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,270,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,297,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,324,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,351,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,378,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,405,-1,-1,-1,-1,-1,-1,-1,-1,V._accessor<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._as<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,459,-1,-1,-1,-1,-1,594,-1,-1,-1,-1,-1,-1,486,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,513,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,540,-1,-1,-1,-1,-1,-1,V._assert<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,567,-1,-1,-1,-1,-1,-1,-1,V._asserts<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,621,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,648,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._async<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,702,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,729,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,756,-1,-1,-1,-1,-1,-1,V.
_await<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,810,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,837,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,864,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,891,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._break<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,945,-1,-1,-1,-1,-1,-1,1107,-1,-1,-1,1242,-1,-1,1350,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,972,1026,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,999,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._case<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1053,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
1080,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._catch<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1134,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,1161,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1188,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1215,-1,-1,-1,-1,-1,-1,
-1,V._checks<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1269,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1296,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1323,-1,-1,-1,-1,-1,-1,-1,(s._class<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1377,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1404,1620,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1431,-1,-1,-1,-1,-1,-1,(s._const<<1)+1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1458,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1485,-1,-1,-1,-1,-1,-1,-1,-1,1512,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1539,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1566,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1593,-1,-1,-1,-1,-1,-1,-1,-1,V._constructor<<
1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1647,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1674,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1701,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1728,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._continue<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1782,-1,-1,-1,-1,-1,-1,-1,-1,-1,2349,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1809,1971,-1,-1,2106,-1,-1,-1,-1,-1,2241,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,1836,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1863,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1890,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1917,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1944,-1,-1,-1,-1,-1,-1,-1,-1,(s._debugger<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,1998,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2025,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2052,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,2079,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._declare<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2133,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2160,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2187,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,2214,-1,-1,-1,-1,-1,-1,(s._default<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2268,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,2295,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2322,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._delete<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._do<<1)+1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2403,-1,2484,-1,-1,-1,-1,-1,-1,-1,-1,-1,2565,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2430,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,2457,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._else<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
2511,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2538,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._enum<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
2592,-1,-1,-1,2727,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2619,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2646,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,2673,-1,-1,-1,-1,-1,-1,(s._export<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2700,-1,-1,-1,-1,-1,-1,-1,V._exports<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,2754,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2781,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2808,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2835,-1,-1,-1,-1,-1,-1,-1,(s._extends<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2889,-1,-1,-1,-1,-1,-1,-1,2997,-1,-1,-1,-1,-1,3159,-1,-1,3213,
-1,-1,3294,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2916,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2943,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2970,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._false<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3024,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3051,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3078,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3105,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3132,-1,(s._finally<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3186,-1,-1,-1,-1,-1,-1,-1,-1,(s.
_for<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3240,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3267,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,V._from<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3321,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3348,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3375,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3402,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
3429,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3456,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._function<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3510,-1,
-1,-1,-1,-1,-1,3564,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3537,-1,-1,-1,-1,-1,-1,V._get<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3591,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3618,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3645,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3672,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._global<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3726,-1,-1,-1,-1,-1,-1,3753,4077,-1,-1,-1,-1,4590,
-1,-1,-1,-1,-1,-1,-1,(s._if<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3780,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3807,-1,-1,
3996,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3834,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3861,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3888,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3915,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3942,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,3969,-1,-1,-1,-1,-1,-1,-1,V._implements<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4023,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4050,-1,-1,-1,-1,-1,-1,(s._import<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._in<<1)+1,-1,-1,-1,-1,-1,4104,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4185,
4401,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4131,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4158,-1,-1,-1,-1,-1,-1,-1,-1,V._infer<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4212,-1,-1,-1,-1,-1,-1,-1,4239,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,4266,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4293,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4320,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,4347,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4374,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._instanceof<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,4428,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4455,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4482,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,4509,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4536,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4563,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,V._interface<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._is<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4644,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4671,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4698,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4725,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._keyof<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4779,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4806,-1,-1,-1,-1,-1,-1,(s._let<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4860,-1,-1,-1,-1,-1,4995,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4887,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4914,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4941,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4968,-1,-1,-1,-1,-1,-1,-1,V._mixins<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5022,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5049,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5076,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5103,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._module<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5157,-1,-1,-1,5373,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5427,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,5184,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5211,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5238,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,5265,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5292,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5319,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
5346,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._namespace<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5400,-1,-1,
-1,(s._new<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5454,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5481,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,(s._null<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5535,-1,-1,-1,-1,-1,-1,-1,-1,-1,5562,-1,-1,-1,-1,5697,5751,-1,-1,-1,-1,V._of<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5589,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5616,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5643,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5670,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._opaque<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5724,-1,-1,-1,-1,-1,-1,V._out<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5778,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5805,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5832,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5859,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,5886,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5913,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._override<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5967,-1,-1,6345,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5994,-1,-1,-1,-1,-1,6129,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,6021,-1,-1,-1,-1,-1,6048,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6075,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6102,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._private<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6156,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6183,
-1,-1,-1,-1,-1,-1,-1,-1,-1,6318,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6210,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6237,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,6264,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6291,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._protected<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,V._proto<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6372,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6399,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6426,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6453,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._public<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6507,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6534,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6696,-1,-1,6831,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6561,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6588,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6615,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,6642,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6669,-1,V._readonly<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6723,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6750,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6777,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,6804,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._require<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
6858,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6885,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6912,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._return<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6966,-1,-1,-1,7182,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7236,7371,-1,7479,-1,7614,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6993,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
7020,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7047,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7074,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,7101,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7128,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7155,-1,-1,-1,-1,-1,-1,-1,V._satisfies<<
1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7209,-1,-1,-1,-1,-1,-1,V._set<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,7263,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7290,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7317,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,7344,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._static<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
7398,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7425,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7452,-1,-1,-1,-1,-1,-1,-1,-1,(s._super<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7506,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7533,-1,-1,-1,-1,-1,-1,-1,-1,-1,7560,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7587,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._switch<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7641,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7668,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7695,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7722,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._symbol<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7776,-1,-1,-1,-1,-1,-1,-1,-1,-1,7938,
-1,-1,-1,-1,-1,-1,8046,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7803,-1,-1,-1,-1,-1,-1,-1,-1,7857,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7830,-1,-1,-1,-1,-1,-1,-1,(s._this<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7884,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7911,-1,-1,-1,(s._throw<<1)+1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7965,-1,-1,-1,8019,-1,-1,-1,-1,-1,-1,7992,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._true<<
1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._try<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8073,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8100,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._type<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8127,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8154,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._typeof<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8208,-1,-1,-1,-1,8343,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
8235,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8262,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8289,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8316,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._unique<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8370,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8397,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8424,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,V._using<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,8478,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8532,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8505,-1,-1,-1,-1,-1,-1,-1,-1,(s._var<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8559,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8586,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._void<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8640,8748,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8667,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,8694,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8721,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._while<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8775,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8802,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._with<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8856,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8883,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8910,-1,-1,-1,-1,-1,-1,-1,
-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8937,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(s._yield<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);function Ob(){let e=0,t=0,a=h.pos;for(;a<ke.length&&(t=ke.charCodeAt(a),!(t<K.lowercaseA||t>K.lowercaseZ));){let r=Pb[e+(t-K.lowercaseA)+1];if(r===-1)break;e=r,a++}let o=Pb[e];if(o>-1&&!Yo[t]){h.pos=a,o&1?ut(o>>>1):ut(s.name,o>>>1);return}for(;a<
ke.length;){let r=ke.charCodeAt(a);if(Yo[r])a++;else if(r===K.backslash){if(a+=2,ke.charCodeAt(a)===K.leftCurlyBrace){for(;a<ke.length&&ke.charCodeAt(a)!==K.rightCurlyBrace;)a++;a++}}else if(r===K.atSign&&ke.charCodeAt(a+1)===K.atSign)a+=2;else
break}h.pos=a,ut(s.name)}var Ve;(function(e){e[e.Access=0]="Access";let a=1;e[e.ExportAccess=a]="ExportAccess";let o=a+1;e[e.TopLevelDeclaration=o]="TopLevelDeclaration";let r=o+1;e[e.FunctionScopedDeclaration=r]="FunctionScopedDeclaration";let n=r+1;e[e.BlockScopedDeclaration=
n]="BlockScopedDeclaration";let i=n+1;e[e.ObjectShorthandTopLevelDeclaration=i]="ObjectShorthandTopLevelDeclaration";let c=i+1;e[e.ObjectShorthandFunctionScopedDeclaration=c]="ObjectShorthandFunctionScopedDeclaration";let p=c+1;e[e.ObjectShorthandBlockScopedDeclaration=
p]="ObjectShorthandBlockScopedDeclaration";let m=p+1;e[e.ObjectShorthand=m]="ObjectShorthand";let k=m+1;e[e.ImportDeclaration=k]="ImportDeclaration";let b=k+1;e[e.ObjectKey=b]="ObjectKey";let w=b+1;e[e.ImportAccess=w]="ImportAccess"})(Ve||(Ve=
{}));var Pr;(function(e){e[e.NoChildren=0]="NoChildren";let a=1;e[e.OneChild=a]="OneChild";let o=a+1;e[e.StaticChildren=o]="StaticChildren";let r=o+1;e[e.KeyAfterPropSpread=r]="KeyAfterPropSpread"})(Pr||(Pr={}));function ch(e){let t=e.identifierRole;
return t===Ve.TopLevelDeclaration||t===Ve.FunctionScopedDeclaration||t===Ve.BlockScopedDeclaration||t===Ve.ObjectShorthandTopLevelDeclaration||t===Ve.ObjectShorthandFunctionScopedDeclaration||t===Ve.ObjectShorthandBlockScopedDeclaration}function rA(e){
let t=e.identifierRole;return t===Ve.FunctionScopedDeclaration||t===Ve.BlockScopedDeclaration||t===Ve.ObjectShorthandFunctionScopedDeclaration||t===Ve.ObjectShorthandBlockScopedDeclaration}function fh(e){let t=e.identifierRole;return t===Ve.
TopLevelDeclaration||t===Ve.ObjectShorthandTopLevelDeclaration||t===Ve.ImportDeclaration}function nA(e){let t=e.identifierRole;return t===Ve.TopLevelDeclaration||t===Ve.BlockScopedDeclaration||t===Ve.ObjectShorthandTopLevelDeclaration||t===
Ve.ObjectShorthandBlockScopedDeclaration}function sA(e){let t=e.identifierRole;return t===Ve.FunctionScopedDeclaration||t===Ve.ObjectShorthandFunctionScopedDeclaration}function lA(e){return e.identifierRole===Ve.ObjectShorthandTopLevelDeclaration||
e.identifierRole===Ve.ObjectShorthandBlockScopedDeclaration||e.identifierRole===Ve.ObjectShorthandFunctionScopedDeclaration}var ji=class{constructor(){this.type=h.type,this.contextualKeyword=h.contextualKeyword,this.start=h.start,this.end=h.
end,this.scopeDepth=h.scopeDepth,this.isType=h.isType,this.identifierRole=null,this.jsxRole=null,this.shadowsGlobal=!1,this.isAsyncOperation=!1,this.contextId=null,this.rhsEndIndex=null,this.isExpression=!1,this.numNullishCoalesceStarts=0,this.
numNullishCoalesceEnds=0,this.isOptionalChainStart=!1,this.isOptionalChainEnd=!1,this.subscriptStartIndex=null,this.nullishStartIndex=null}};function re(){h.tokens.push(new ji),qb()}function Qn(){h.tokens.push(new ji),h.start=h.pos,k8()}function iA(){
h.type===s.assign&&--h.pos,b8()}function dt(e){for(let a=h.tokens.length-e;a<h.tokens.length;a++)h.tokens[a].isType=!0;let t=h.isType;return h.isType=!0,t}function ct(e){h.isType=e}function te(e){return z(e)?(re(),!0):!1}function dh(e){let t=h.
isType;h.isType=!0,te(e),h.isType=t}function z(e){return h.type===e}function Jt(){let e=h.snapshot();re();let t=h.type;return h.restoreFromSnapshot(e),t}var Bb=class{constructor(t,a){this.type=t,this.contextualKeyword=a}};function Bs(){let e=h.
snapshot();re();let t=h.type,a=h.contextualKeyword;return h.restoreFromSnapshot(e),new Bb(t,a)}function wd(){return zb(h.pos)}function zb(e){Db.lastIndex=e;let t=Db.exec(ke);return e+t[0].length}function Fb(){return ke.charCodeAt(wd())}function qb(){
if(Hb(),h.start=h.pos,h.pos>=ke.length){let e=h.tokens;e.length>=2&&e[e.length-1].start>=ke.length&&e[e.length-2].start>=ke.length&&rt("Unexpectedly reached the end of input."),ut(s.eof);return}i8(ke.charCodeAt(h.pos))}function i8(e){zs[e]||
e===K.backslash||e===K.atSign&&ke.charCodeAt(h.pos+1)===K.atSign?Ob():Vb(e)}function u8(){for(;ke.charCodeAt(h.pos)!==K.asterisk||ke.charCodeAt(h.pos+1)!==K.slash;)if(h.pos++,h.pos>ke.length){rt("Unterminated comment",h.pos-2);return}h.pos+=
2}function Ub(e){let t=ke.charCodeAt(h.pos+=e);if(h.pos<ke.length)for(;t!==K.lineFeed&&t!==K.carriageReturn&&t!==K.lineSeparator&&t!==K.paragraphSeparator&&++h.pos<ke.length;)t=ke.charCodeAt(h.pos)}function Hb(){for(;h.pos<ke.length;){let e=ke.
charCodeAt(h.pos);switch(e){case K.carriageReturn:ke.charCodeAt(h.pos+1)===K.lineFeed&&++h.pos;case K.lineFeed:case K.lineSeparator:case K.paragraphSeparator:++h.pos;break;case K.slash:switch(ke.charCodeAt(h.pos+1)){case K.asterisk:h.pos+=2,
u8();break;case K.slash:Ub(2);break;default:return}break;default:if(Mb[e])++h.pos;else return}}}function ut(e,t=V.NONE){h.end=h.pos,h.type=e,h.contextualKeyword=t}function c8(){let e=ke.charCodeAt(h.pos+1);if(e>=K.digit0&&e<=K.digit9){cA(!0);
return}e===K.dot&&ke.charCodeAt(h.pos+2)===K.dot?(h.pos+=3,ut(s.ellipsis)):(++h.pos,ut(s.dot))}function f8(){ke.charCodeAt(h.pos+1)===K.equalsTo?Vt(s.assign,2):Vt(s.slash,1)}function d8(e){let t=e===K.asterisk?s.star:s.modulo,a=1,o=ke.charCodeAt(
h.pos+1);e===K.asterisk&&o===K.asterisk&&(a++,o=ke.charCodeAt(h.pos+2),t=s.exponent),o===K.equalsTo&&ke.charCodeAt(h.pos+2)!==K.greaterThan&&(a++,t=s.assign),Vt(t,a)}function p8(e){let t=ke.charCodeAt(h.pos+1);if(t===e){ke.charCodeAt(h.pos+
2)===K.equalsTo?Vt(s.assign,3):Vt(e===K.verticalBar?s.logicalOR:s.logicalAND,2);return}if(e===K.verticalBar){if(t===K.greaterThan){Vt(s.pipeline,2);return}else if(t===K.rightCurlyBrace&&_t){Vt(s.braceBarR,2);return}}if(t===K.equalsTo){Vt(s.
assign,2);return}Vt(e===K.verticalBar?s.bitwiseOR:s.bitwiseAND,1)}function m8(){ke.charCodeAt(h.pos+1)===K.equalsTo?Vt(s.assign,2):Vt(s.bitwiseXOR,1)}function h8(e){let t=ke.charCodeAt(h.pos+1);if(t===e){Vt(s.preIncDec,2);return}t===K.equalsTo?
Vt(s.assign,2):e===K.plusSign?Vt(s.plus,1):Vt(s.minus,1)}function g8(){let e=ke.charCodeAt(h.pos+1);if(e===K.lessThan){if(ke.charCodeAt(h.pos+2)===K.equalsTo){Vt(s.assign,3);return}h.isType?Vt(s.lessThan,1):Vt(s.bitShiftL,2);return}e===K.equalsTo?
Vt(s.relationalOrEqual,2):Vt(s.lessThan,1)}function uA(){if(h.isType){Vt(s.greaterThan,1);return}let e=ke.charCodeAt(h.pos+1);if(e===K.greaterThan){let t=ke.charCodeAt(h.pos+2)===K.greaterThan?3:2;if(ke.charCodeAt(h.pos+t)===K.equalsTo){Vt(
s.assign,t+1);return}Vt(s.bitShiftR,t);return}e===K.equalsTo?Vt(s.relationalOrEqual,2):Vt(s.greaterThan,1)}function ph(){h.type===s.greaterThan&&(h.pos-=1,uA())}function v8(e){let t=ke.charCodeAt(h.pos+1);if(t===K.equalsTo){Vt(s.equality,ke.
charCodeAt(h.pos+2)===K.equalsTo?3:2);return}if(e===K.equalsTo&&t===K.greaterThan){h.pos+=2,ut(s.arrow);return}Vt(e===K.equalsTo?s.eq:s.bang,1)}function x8(){let e=ke.charCodeAt(h.pos+1),t=ke.charCodeAt(h.pos+2);e===K.questionMark&&!(_t&&h.
isType)?t===K.equalsTo?Vt(s.assign,3):Vt(s.nullishCoalescing,2):e===K.dot&&!(t>=K.digit0&&t<=K.digit9)?(h.pos+=2,ut(s.questionDot)):(++h.pos,ut(s.question))}function Vb(e){switch(e){case K.numberSign:++h.pos,ut(s.hash);return;case K.dot:c8();
return;case K.leftParenthesis:++h.pos,ut(s.parenL);return;case K.rightParenthesis:++h.pos,ut(s.parenR);return;case K.semicolon:++h.pos,ut(s.semi);return;case K.comma:++h.pos,ut(s.comma);return;case K.leftSquareBracket:++h.pos,ut(s.bracketL);
return;case K.rightSquareBracket:++h.pos,ut(s.bracketR);return;case K.leftCurlyBrace:_t&&ke.charCodeAt(h.pos+1)===K.verticalBar?Vt(s.braceBarL,2):(++h.pos,ut(s.braceL));return;case K.rightCurlyBrace:++h.pos,ut(s.braceR);return;case K.colon:
ke.charCodeAt(h.pos+1)===K.colon?Vt(s.doubleColon,2):(++h.pos,ut(s.colon));return;case K.questionMark:x8();return;case K.atSign:++h.pos,ut(s.at);return;case K.graveAccent:++h.pos,ut(s.backQuote);return;case K.digit0:{let t=ke.charCodeAt(h.pos+
1);if(t===K.lowercaseX||t===K.uppercaseX||t===K.lowercaseO||t===K.uppercaseO||t===K.lowercaseB||t===K.uppercaseB){y8();return}}case K.digit1:case K.digit2:case K.digit3:case K.digit4:case K.digit5:case K.digit6:case K.digit7:case K.digit8:case K.
digit9:cA(!1);return;case K.quotationMark:case K.apostrophe:w8(e);return;case K.slash:f8();return;case K.percentSign:case K.asterisk:d8(e);return;case K.verticalBar:case K.ampersand:p8(e);return;case K.caret:m8();return;case K.plusSign:case K.
dash:h8(e);return;case K.lessThan:g8();return;case K.greaterThan:uA();return;case K.equalsTo:case K.exclamationMark:v8(e);return;case K.tilde:Vt(s.tilde,1);return;default:break}rt(`Unexpected character '${String.fromCharCode(e)}'`,h.pos)}function Vt(e,t){
h.pos+=t,ut(e)}function b8(){let e=h.pos,t=!1,a=!1;for(;;){if(h.pos>=ke.length){rt("Unterminated regular expression",e);return}let o=ke.charCodeAt(h.pos);if(t)t=!1;else{if(o===K.leftSquareBracket)a=!0;else if(o===K.rightSquareBracket&&a)a=!1;else if(o===
K.slash&&!a)break;t=o===K.backslash}++h.pos}++h.pos,S8(),ut(s.regexp)}function Nb(){for(;;){let e=ke.charCodeAt(h.pos);if(e>=K.digit0&&e<=K.digit9||e===K.underscore)h.pos++;else break}}function y8(){for(h.pos+=2;;){let t=ke.charCodeAt(h.pos);
if(t>=K.digit0&&t<=K.digit9||t>=K.lowercaseA&&t<=K.lowercaseF||t>=K.uppercaseA&&t<=K.uppercaseF||t===K.underscore)h.pos++;else break}ke.charCodeAt(h.pos)===K.lowercaseN?(++h.pos,ut(s.bigint)):ut(s.num)}function cA(e){let t=!1,a=!1;e||Nb();let o=ke.
charCodeAt(h.pos);if(o===K.dot&&(++h.pos,Nb(),o=ke.charCodeAt(h.pos)),(o===K.uppercaseE||o===K.lowercaseE)&&(o=ke.charCodeAt(++h.pos),(o===K.plusSign||o===K.dash)&&++h.pos,Nb(),o=ke.charCodeAt(h.pos)),o===K.lowercaseN?(++h.pos,t=!0):o===K.lowercaseM&&
(++h.pos,a=!0),t){ut(s.bigint);return}if(a){ut(s.decimal);return}ut(s.num)}function w8(e){for(h.pos++;;){if(h.pos>=ke.length){rt("Unterminated string constant");return}let t=ke.charCodeAt(h.pos);if(t===K.backslash)h.pos++;else if(t===e)break;
h.pos++}h.pos++,ut(s.string)}function k8(){for(;;){if(h.pos>=ke.length){rt("Unterminated template");return}let e=ke.charCodeAt(h.pos);if(e===K.graveAccent||e===K.dollarSign&&ke.charCodeAt(h.pos+1)===K.leftCurlyBrace){if(h.pos===h.start&&z(s.
template))if(e===K.dollarSign){h.pos+=2,ut(s.dollarBraceL);return}else{++h.pos,ut(s.backQuote);return}ut(s.template);return}e===K.backslash&&h.pos++,h.pos++}}function S8(){for(;h.pos<ke.length;){let e=ke.charCodeAt(h.pos);if(Yo[e])h.pos++;else if(e===
K.backslash){if(h.pos+=2,ke.charCodeAt(h.pos)===K.leftCurlyBrace){for(;h.pos<ke.length&&ke.charCodeAt(h.pos)!==K.rightCurlyBrace;)h.pos++;h.pos++}}else break}}function Jn(e,t=e.currentIndex()){let a=t+1;if(mh(e,a)){let o=e.identifierNameAtIndex(t);return{isType:!1,leftName:o,rightName:o,endIndex:a}}if(a++,mh(e,a))return{isType:!0,leftName:null,rightName:null,endIndex:a};if(a++,mh(e,a))return{isType:!1,
leftName:e.identifierNameAtIndex(t),rightName:e.identifierNameAtIndex(t+2),endIndex:a};if(a++,mh(e,a))return{isType:!0,leftName:null,rightName:null,endIndex:a};throw new Error(`Unexpected import/export specifier at ${t}`)}function mh(e,t){let a=e.
tokens[t];return a.type===s.braceR||a.type===s.comma}var fA=new Map([["quot",'"'],["amp","&"],["apos","'"],["lt","<"],["gt",">"],["nbsp","\xA0"],["iexcl","\xA1"],["cent","\xA2"],["pound","\xA3"],["curren","\xA4"],["yen","\xA5"],["brvbar","\xA6"],["sect","\xA7"],["uml","\xA8"],["copy","\xA9"],
["ordf","\xAA"],["laquo","\xAB"],["not","\xAC"],["shy","\xAD"],["reg","\xAE"],["macr","\xAF"],["deg","\xB0"],["plusmn","\xB1"],["sup2","\xB2"],["sup3","\xB3"],["acute","\xB4"],["micro","\xB5"],["para","\xB6"],["middot","\xB7"],["cedil","\xB8"],
["sup1","\xB9"],["ordm","\xBA"],["raquo","\xBB"],["frac14","\xBC"],["frac12","\xBD"],["frac34","\xBE"],["iquest","\xBF"],["Agrave","\xC0"],["Aacute","\xC1"],["Acirc","\xC2"],["Atilde","\xC3"],["Auml","\xC4"],["Aring","\xC5"],["AElig","\xC6"],
["Ccedil","\xC7"],["Egrave","\xC8"],["Eacute","\xC9"],["Ecirc","\xCA"],["Euml","\xCB"],["Igrave","\xCC"],["Iacute","\xCD"],["Icirc","\xCE"],["Iuml","\xCF"],["ETH","\xD0"],["Ntilde","\xD1"],["Ograve","\xD2"],["Oacute","\xD3"],["Ocirc","\xD4"],
["Otilde","\xD5"],["Ouml","\xD6"],["times","\xD7"],["Oslash","\xD8"],["Ugrave","\xD9"],["Uacute","\xDA"],["Ucirc","\xDB"],["Uuml","\xDC"],["Yacute","\xDD"],["THORN","\xDE"],["szlig","\xDF"],["agrave","\xE0"],["aacute","\xE1"],["acirc","\xE2"],
["atilde","\xE3"],["auml","\xE4"],["aring","\xE5"],["aelig","\xE6"],["ccedil","\xE7"],["egrave","\xE8"],["eacute","\xE9"],["ecirc","\xEA"],["euml","\xEB"],["igrave","\xEC"],["iacute","\xED"],["icirc","\xEE"],["iuml","\xEF"],["eth","\xF0"],[
"ntilde","\xF1"],["ograve","\xF2"],["oacute","\xF3"],["ocirc","\xF4"],["otilde","\xF5"],["ouml","\xF6"],["divide","\xF7"],["oslash","\xF8"],["ugrave","\xF9"],["uacute","\xFA"],["ucirc","\xFB"],["uuml","\xFC"],["yacute","\xFD"],["thorn","\xFE"],
["yuml","\xFF"],["OElig","\u0152"],["oelig","\u0153"],["Scaron","\u0160"],["scaron","\u0161"],["Yuml","\u0178"],["fnof","\u0192"],["circ","\u02C6"],["tilde","\u02DC"],["Alpha","\u0391"],["Beta","\u0392"],["Gamma","\u0393"],["Delta","\u0394"],
["Epsilon","\u0395"],["Zeta","\u0396"],["Eta","\u0397"],["Theta","\u0398"],["Iota","\u0399"],["Kappa","\u039A"],["Lambda","\u039B"],["Mu","\u039C"],["Nu","\u039D"],["Xi","\u039E"],["Omicron","\u039F"],["Pi","\u03A0"],["Rho","\u03A1"],["Sigm\
a","\u03A3"],["Tau","\u03A4"],["Upsilon","\u03A5"],["Phi","\u03A6"],["Chi","\u03A7"],["Psi","\u03A8"],["Omega","\u03A9"],["alpha","\u03B1"],["beta","\u03B2"],["gamma","\u03B3"],["delta","\u03B4"],["epsilon","\u03B5"],["zeta","\u03B6"],["eta",
"\u03B7"],["theta","\u03B8"],["iota","\u03B9"],["kappa","\u03BA"],["lambda","\u03BB"],["mu","\u03BC"],["nu","\u03BD"],["xi","\u03BE"],["omicron","\u03BF"],["pi","\u03C0"],["rho","\u03C1"],["sigmaf","\u03C2"],["sigma","\u03C3"],["tau","\u03C4"],
["upsilon","\u03C5"],["phi","\u03C6"],["chi","\u03C7"],["psi","\u03C8"],["omega","\u03C9"],["thetasym","\u03D1"],["upsih","\u03D2"],["piv","\u03D6"],["ensp","\u2002"],["emsp","\u2003"],["thinsp","\u2009"],["zwnj","\u200C"],["zwj","\u200D"],
["lrm","\u200E"],["rlm","\u200F"],["ndash","\u2013"],["mdash","\u2014"],["lsquo","\u2018"],["rsquo","\u2019"],["sbquo","\u201A"],["ldquo","\u201C"],["rdquo","\u201D"],["bdquo","\u201E"],["dagger","\u2020"],["Dagger","\u2021"],["bull","\u2022"],
["hellip","\u2026"],["permil","\u2030"],["prime","\u2032"],["Prime","\u2033"],["lsaquo","\u2039"],["rsaquo","\u203A"],["oline","\u203E"],["frasl","\u2044"],["euro","\u20AC"],["image","\u2111"],["weierp","\u2118"],["real","\u211C"],["trade",
"\u2122"],["alefsym","\u2135"],["larr","\u2190"],["uarr","\u2191"],["rarr","\u2192"],["darr","\u2193"],["harr","\u2194"],["crarr","\u21B5"],["lArr","\u21D0"],["uArr","\u21D1"],["rArr","\u21D2"],["dArr","\u21D3"],["hArr","\u21D4"],["forall",
"\u2200"],["part","\u2202"],["exist","\u2203"],["empty","\u2205"],["nabla","\u2207"],["isin","\u2208"],["notin","\u2209"],["ni","\u220B"],["prod","\u220F"],["sum","\u2211"],["minus","\u2212"],["lowast","\u2217"],["radic","\u221A"],["prop","\
\u221D"],["infin","\u221E"],["ang","\u2220"],["and","\u2227"],["or","\u2228"],["cap","\u2229"],["cup","\u222A"],["int","\u222B"],["there4","\u2234"],["sim","\u223C"],["cong","\u2245"],["asymp","\u2248"],["ne","\u2260"],["equiv","\u2261"],["\
le","\u2264"],["ge","\u2265"],["sub","\u2282"],["sup","\u2283"],["nsub","\u2284"],["sube","\u2286"],["supe","\u2287"],["oplus","\u2295"],["otimes","\u2297"],["perp","\u22A5"],["sdot","\u22C5"],["lceil","\u2308"],["rceil","\u2309"],["lfloor",
"\u230A"],["rfloor","\u230B"],["lang","\u2329"],["rang","\u232A"],["loz","\u25CA"],["spades","\u2660"],["clubs","\u2663"],["hearts","\u2665"],["diams","\u2666"]]);function kd(e){let[t,a]=dA(e.jsxPragma||"React.createElement"),[o,r]=dA(e.jsxFragmentPragma||"React.Fragment");return{base:t,suffix:a,fragmentBase:o,fragmentSuffix:r}}function dA(e){let t=e.indexOf(".");return t===-1&&(t=e.length),[e.slice(
0,t),e.slice(t)]}var pa=class{getPrefixCode(){return""}getHoistedCode(){return""}getSuffixCode(){return""}};var Sd=class e extends pa{__init(){this.lastLineNumber=1}__init2(){this.lastIndex=0}__init3(){this.filenameVarName=null}__init4(){this.esmAutomaticImportNameResolutions={}}__init5(){this.cjsAutomaticModuleNameResolutions={}}constructor(t,a,o,r,n){
super(),this.rootTransformer=t,this.tokens=a,this.importProcessor=o,this.nameManager=r,this.options=n,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this),e.prototype.__init4.call(this),e.prototype.__init5.
call(this),this.jsxPragmaInfo=kd(n),this.isAutomaticRuntime=n.jsxRuntime==="automatic",this.jsxImportSource=n.jsxImportSource||"react"}process(){return this.tokens.matches1(s.jsxTagStart)?(this.processJSXTag(),!0):!1}getPrefixCode(){let t="";
if(this.filenameVarName&&(t+=`const ${this.filenameVarName} = ${JSON.stringify(this.options.filePath||"")};`),this.isAutomaticRuntime)if(this.importProcessor)for(let[a,o]of Object.entries(this.cjsAutomaticModuleNameResolutions))t+=`var ${o}\
 = require("${a}");`;else{let{createElement:a,...o}=this.esmAutomaticImportNameResolutions;a&&(t+=`import {createElement as ${a}} from "${this.jsxImportSource}";`);let r=Object.entries(o).map(([n,i])=>`${n} as ${i}`).join(", ");if(r){let n=this.
jsxImportSource+(this.options.production?"/jsx-runtime":"/jsx-dev-runtime");t+=`import {${r}} from "${n}";`}}return t}processJSXTag(){let{jsxRole:t,start:a}=this.tokens.currentToken(),o=this.options.production?null:this.getElementLocationCode(
a);this.isAutomaticRuntime&&t!==Pr.KeyAfterPropSpread?this.transformTagToJSXFunc(o,t):this.transformTagToCreateElement(o)}getElementLocationCode(t){return`lineNumber: ${this.getLineNumberForIndex(t)}`}getLineNumberForIndex(t){let a=this.tokens.
code;for(;this.lastIndex<t&&this.lastIndex<a.length;)a[this.lastIndex]===`
`&&this.lastLineNumber++,this.lastIndex++;return this.lastLineNumber}transformTagToJSXFunc(t,a){let o=a===Pr.StaticChildren;this.tokens.replaceToken(this.getJSXFuncInvocationCode(o));let r=null;if(this.tokens.matches1(s.jsxTagEnd))this.tokens.
replaceToken(`${this.getFragmentCode()}, {`),this.processAutomaticChildrenAndEndProps(a);else{if(this.processTagIntro(),this.tokens.appendCode(", {"),r=this.processProps(!0),this.tokens.matches2(s.slash,s.jsxTagEnd))this.tokens.appendCode("\
}");else if(this.tokens.matches1(s.jsxTagEnd))this.tokens.removeToken(),this.processAutomaticChildrenAndEndProps(a);else throw new Error("Expected either /> or > at the end of the tag.");r&&this.tokens.appendCode(`, ${r}`)}for(this.options.
production||(r===null&&this.tokens.appendCode(", void 0"),this.tokens.appendCode(`, ${o}, ${this.getDevSource(t)}, this`)),this.tokens.removeInitialToken();!this.tokens.matches1(s.jsxTagEnd);)this.tokens.removeToken();this.tokens.replaceToken(
")")}transformTagToCreateElement(t){if(this.tokens.replaceToken(this.getCreateElementInvocationCode()),this.tokens.matches1(s.jsxTagEnd))this.tokens.replaceToken(`${this.getFragmentCode()}, null`),this.processChildren(!0);else if(this.processTagIntro(),
this.processPropsObjectWithDevInfo(t),!this.tokens.matches2(s.slash,s.jsxTagEnd))if(this.tokens.matches1(s.jsxTagEnd))this.tokens.removeToken(),this.processChildren(!0);else throw new Error("Expected either /> or > at the end of the tag.");
for(this.tokens.removeInitialToken();!this.tokens.matches1(s.jsxTagEnd);)this.tokens.removeToken();this.tokens.replaceToken(")")}getJSXFuncInvocationCode(t){return this.options.production?t?this.claimAutoImportedFuncInvocation("jsxs","/jsx-\
runtime"):this.claimAutoImportedFuncInvocation("jsx","/jsx-runtime"):this.claimAutoImportedFuncInvocation("jsxDEV","/jsx-dev-runtime")}getCreateElementInvocationCode(){if(this.isAutomaticRuntime)return this.claimAutoImportedFuncInvocation("\
createElement","");{let{jsxPragmaInfo:t}=this;return`${this.importProcessor&&this.importProcessor.getIdentifierReplacement(t.base)||t.base}${t.suffix}(`}}getFragmentCode(){if(this.isAutomaticRuntime)return this.claimAutoImportedName("Fragme\
nt",this.options.production?"/jsx-runtime":"/jsx-dev-runtime");{let{jsxPragmaInfo:t}=this;return(this.importProcessor&&this.importProcessor.getIdentifierReplacement(t.fragmentBase)||t.fragmentBase)+t.fragmentSuffix}}claimAutoImportedFuncInvocation(t,a){
let o=this.claimAutoImportedName(t,a);return this.importProcessor?`${o}.call(void 0, `:`${o}(`}claimAutoImportedName(t,a){if(this.importProcessor){let o=this.jsxImportSource+a;return this.cjsAutomaticModuleNameResolutions[o]||(this.cjsAutomaticModuleNameResolutions[o]=
this.importProcessor.getFreeIdentifierForPath(o)),`${this.cjsAutomaticModuleNameResolutions[o]}.${t}`}else return this.esmAutomaticImportNameResolutions[t]||(this.esmAutomaticImportNameResolutions[t]=this.nameManager.claimFreeName(`_${t}`)),
this.esmAutomaticImportNameResolutions[t]}processTagIntro(){let t=this.tokens.currentIndex()+1;for(;this.tokens.tokens[t].isType||!this.tokens.matches2AtIndex(t-1,s.jsxName,s.jsxName)&&!this.tokens.matches2AtIndex(t-1,s.greaterThan,s.jsxName)&&
!this.tokens.matches1AtIndex(t,s.braceL)&&!this.tokens.matches1AtIndex(t,s.jsxTagEnd)&&!this.tokens.matches2AtIndex(t,s.slash,s.jsxTagEnd);)t++;if(t===this.tokens.currentIndex()+1){let a=this.tokens.identifierName();jb(a)&&this.tokens.replaceToken(
`'${a}'`)}for(;this.tokens.currentIndex()<t;)this.rootTransformer.processToken()}processPropsObjectWithDevInfo(t){let a=this.options.production?"":`__self: this, __source: ${this.getDevSource(t)}`;if(!this.tokens.matches1(s.jsxName)&&!this.
tokens.matches1(s.braceL)){a?this.tokens.appendCode(`, {${a}}`):this.tokens.appendCode(", null");return}this.tokens.appendCode(", {"),this.processProps(!1),a?this.tokens.appendCode(` ${a}}`):this.tokens.appendCode("}")}processProps(t){let a=null;
for(;;){if(this.tokens.matches2(s.jsxName,s.eq)){let o=this.tokens.identifierName();if(t&&o==="key"){a!==null&&this.tokens.appendCode(a.replace(/[^\n]/g,"")),this.tokens.removeToken(),this.tokens.removeToken();let r=this.tokens.snapshot();this.
processPropValue(),a=this.tokens.dangerouslyGetAndRemoveCodeSinceSnapshot(r);continue}else this.processPropName(o),this.tokens.replaceToken(": "),this.processPropValue()}else if(this.tokens.matches1(s.jsxName)){let o=this.tokens.identifierName();
this.processPropName(o),this.tokens.appendCode(": true")}else if(this.tokens.matches1(s.braceL))this.tokens.replaceToken(""),this.rootTransformer.processBalancedCode(),this.tokens.replaceToken("");else break;this.tokens.appendCode(",")}return a}processPropName(t){
t.includes("-")?this.tokens.replaceToken(`'${t}'`):this.tokens.copyToken()}processPropValue(){this.tokens.matches1(s.braceL)?(this.tokens.replaceToken(""),this.rootTransformer.processBalancedCode(),this.tokens.replaceToken("")):this.tokens.
matches1(s.jsxTagStart)?this.processJSXTag():this.processStringPropValue()}processStringPropValue(){let t=this.tokens.currentToken(),a=this.tokens.code.slice(t.start+1,t.end-1),o=pA(a),r=L8(a);this.tokens.replaceToken(r+o)}processAutomaticChildrenAndEndProps(t){
t===Pr.StaticChildren?(this.tokens.appendCode(" children: ["),this.processChildren(!1),this.tokens.appendCode("]}")):(t===Pr.OneChild&&this.tokens.appendCode(" children: "),this.processChildren(!1),this.tokens.appendCode("}"))}processChildren(t){
let a=t;for(;;){if(this.tokens.matches2(s.jsxTagStart,s.slash))return;let o=!1;if(this.tokens.matches1(s.braceL))this.tokens.matches2(s.braceL,s.braceR)?(this.tokens.replaceToken(""),this.tokens.replaceToken("")):(this.tokens.replaceToken(a?
", ":""),this.rootTransformer.processBalancedCode(),this.tokens.replaceToken(""),o=!0);else if(this.tokens.matches1(s.jsxTagStart))this.tokens.appendCode(a?", ":""),this.processJSXTag(),o=!0;else if(this.tokens.matches1(s.jsxText)||this.tokens.
matches1(s.jsxEmptyText))o=this.processChildTextElement(a);else throw new Error("Unexpected token when processing JSX children.");o&&(a=!0)}}processChildTextElement(t){let a=this.tokens.currentToken(),o=this.tokens.code.slice(a.start,a.end),
r=pA(o),n=C8(o);return n==='""'?(this.tokens.replaceToken(r),!1):(this.tokens.replaceToken(`${t?", ":""}${n}${r}`),!0)}getDevSource(t){return`{fileName: ${this.getFilenameVarName()}, ${t}}`}getFilenameVarName(){return this.filenameVarName||
(this.filenameVarName=this.nameManager.claimFreeName("_jsxFileName")),this.filenameVarName}};function jb(e){let t=e.charCodeAt(0);return t>=K.lowercaseA&&t<=K.lowercaseZ}function C8(e){let t="",a="",o=!1,r=!1;for(let n=0;n<e.length;n++){let i=e[n];
if(i===" "||i==="	"||i==="\r")o||(a+=i);else if(i===`
`)a="",o=!0;else{if(r&&o&&(t+=" "),t+=a,a="",i==="&"){let{entity:c,newI:p}=mA(e,n+1);n=p-1,t+=c}else t+=i;r=!0,o=!1}}return o||(t+=a),JSON.stringify(t)}function pA(e){let t=0,a=0;for(let o of e)o===`
`?(t++,a=0):o===" "&&a++;return`
`.repeat(t)+" ".repeat(a)}function L8(e){let t="";for(let a=0;a<e.length;a++){let o=e[a];if(o===`
`)if(/\s/.test(e[a+1]))for(t+=" ";a<e.length&&/\s/.test(e[a+1]);)a++;else t+=`
`;else if(o==="&"){let{entity:r,newI:n}=mA(e,a+1);t+=r,a=n-1}else t+=o}return JSON.stringify(t)}function mA(e,t){let a="",o=0,r,n=t;if(e[n]==="#"){let i=10;n++;let c;if(e[n]==="x")for(i=16,n++,c=n;n<e.length&&T8(e.charCodeAt(n));)n++;else for(c=
n;n<e.length&&I8(e.charCodeAt(n));)n++;if(e[n]===";"){let p=e.slice(c,n);p&&(n++,r=String.fromCodePoint(parseInt(p,i)))}}else for(;n<e.length&&o++<10;){let i=e[n];if(n++,i===";"){r=fA.get(a);break}a+=i}return r?{entity:r,newI:n}:{entity:"&",
newI:t}}function I8(e){return e>=K.digit0&&e<=K.digit9}function T8(e){return e>=K.digit0&&e<=K.digit9||e>=K.lowercaseA&&e<=K.lowercaseF||e>=K.uppercaseA&&e<=K.uppercaseF}function hh(e,t){let a=kd(t),o=new Set;for(let r=0;r<e.tokens.length;r++){let n=e.tokens[r];if(n.type===s.name&&!n.isType&&(n.identifierRole===Ve.Access||n.identifierRole===Ve.ObjectShorthand||n.identifierRole===Ve.ExportAccess)&&!n.shadowsGlobal&&
o.add(e.identifierNameForToken(n)),n.type===s.jsxTagStart&&o.add(a.base),n.type===s.jsxTagStart&&r+1<e.tokens.length&&e.tokens[r+1].type===s.jsxTagEnd&&(o.add(a.base),o.add(a.fragmentBase)),n.type===s.jsxName&&n.identifierRole===Ve.Access){
let i=e.identifierNameForToken(n);(!jb(i)||e.tokens[r+1].type===s.dot)&&o.add(e.identifierNameForToken(n))}}return o}var Cd=class e{__init(){this.nonTypeIdentifiers=new Set}__init2(){this.importInfoByPath=new Map}__init3(){this.importsToReplace=new Map}__init4(){this.identifierReplacements=new Map}__init5(){this.exportBindingsByLocalName=new Map}constructor(t,a,o,r,n,i,c){
this.nameManager=t,this.tokens=a,this.enableLegacyTypeScriptModuleInterop=o,this.options=r,this.isTypeScriptTransformEnabled=n,this.keepUnusedImports=i,this.helperManager=c,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.
__init3.call(this),e.prototype.__init4.call(this),e.prototype.__init5.call(this)}preprocessTokens(){for(let t=0;t<this.tokens.tokens.length;t++)this.tokens.matches1AtIndex(t,s._import)&&!this.tokens.matches3AtIndex(t,s._import,s.name,s.eq)&&
this.preprocessImportAtIndex(t),this.tokens.matches1AtIndex(t,s._export)&&!this.tokens.matches2AtIndex(t,s._export,s.eq)&&this.preprocessExportAtIndex(t);this.generateImportReplacements()}pruneTypeOnlyImports(){this.nonTypeIdentifiers=hh(this.
tokens,this.options);for(let[t,a]of this.importInfoByPath.entries()){if(a.hasBareImport||a.hasStarExport||a.exportStarNames.length>0||a.namedExports.length>0)continue;[...a.defaultNames,...a.wildcardNames,...a.namedImports.map(({localName:r})=>r)].
every(r=>this.shouldAutomaticallyElideImportedName(r))&&this.importsToReplace.set(t,"")}}shouldAutomaticallyElideImportedName(t){return this.isTypeScriptTransformEnabled&&!this.keepUnusedImports&&!this.nonTypeIdentifiers.has(t)}generateImportReplacements(){
for(let[t,a]of this.importInfoByPath.entries()){let{defaultNames:o,wildcardNames:r,namedImports:n,namedExports:i,exportStarNames:c,hasStarExport:p}=a;if(o.length===0&&r.length===0&&n.length===0&&i.length===0&&c.length===0&&!p){this.importsToReplace.
set(t,`require('${t}');`);continue}let m=this.getFreeIdentifierForPath(t),k;this.enableLegacyTypeScriptModuleInterop?k=m:k=r.length>0?r[0]:this.getFreeIdentifierForPath(t);let b=`var ${m} = require('${t}');`;if(r.length>0)for(let w of r){let S=this.
enableLegacyTypeScriptModuleInterop?m:`${this.helperManager.getHelperName("interopRequireWildcard")}(${m})`;b+=` var ${w} = ${S};`}else c.length>0&&k!==m?b+=` var ${k} = ${this.helperManager.getHelperName("interopRequireWildcard")}(${m});`:
o.length>0&&k!==m&&(b+=` var ${k} = ${this.helperManager.getHelperName("interopRequireDefault")}(${m});`);for(let{importedName:w,localName:S}of i)b+=` ${this.helperManager.getHelperName("createNamedExportFrom")}(${m}, '${S}', '${w}');`;for(let w of c)
b+=` exports.${w} = ${k};`;p&&(b+=` ${this.helperManager.getHelperName("createStarExport")}(${m});`),this.importsToReplace.set(t,b);for(let w of o)this.identifierReplacements.set(w,`${k}.default`);for(let{importedName:w,localName:S}of n)this.
identifierReplacements.set(S,`${m}.${w}`)}}getFreeIdentifierForPath(t){let a=t.split("/"),r=a[a.length-1].replace(/\W/g,"");return this.nameManager.claimFreeName(`_${r}`)}preprocessImportAtIndex(t){let a=[],o=[],r=[];if(t++,(this.tokens.matchesContextualAtIndex(
t,V._type)||this.tokens.matches1AtIndex(t,s._typeof))&&!this.tokens.matches1AtIndex(t+1,s.comma)&&!this.tokens.matchesContextualAtIndex(t+1,V._from)||this.tokens.matches1AtIndex(t,s.parenL))return;if(this.tokens.matches1AtIndex(t,s.name)&&(a.
push(this.tokens.identifierNameAtIndex(t)),t++,this.tokens.matches1AtIndex(t,s.comma)&&t++),this.tokens.matches1AtIndex(t,s.star)&&(t+=2,o.push(this.tokens.identifierNameAtIndex(t)),t++),this.tokens.matches1AtIndex(t,s.braceL)){let c=this.getNamedImports(
t+1);t=c.newIndex;for(let p of c.namedImports)p.importedName==="default"?a.push(p.localName):r.push(p)}if(this.tokens.matchesContextualAtIndex(t,V._from)&&t++,!this.tokens.matches1AtIndex(t,s.string))throw new Error("Expected string token a\
t the end of import statement.");let n=this.tokens.stringValueAtIndex(t),i=this.getImportInfo(n);i.defaultNames.push(...a),i.wildcardNames.push(...o),i.namedImports.push(...r),a.length===0&&o.length===0&&r.length===0&&(i.hasBareImport=!0)}preprocessExportAtIndex(t){
if(this.tokens.matches2AtIndex(t,s._export,s._var)||this.tokens.matches2AtIndex(t,s._export,s._let)||this.tokens.matches2AtIndex(t,s._export,s._const))this.preprocessVarExportAtIndex(t);else if(this.tokens.matches2AtIndex(t,s._export,s._function)||
this.tokens.matches2AtIndex(t,s._export,s._class)){let a=this.tokens.identifierNameAtIndex(t+2);this.addExportBinding(a,a)}else if(this.tokens.matches3AtIndex(t,s._export,s.name,s._function)){let a=this.tokens.identifierNameAtIndex(t+3);this.
addExportBinding(a,a)}else this.tokens.matches2AtIndex(t,s._export,s.braceL)?this.preprocessNamedExportAtIndex(t):this.tokens.matches2AtIndex(t,s._export,s.star)&&this.preprocessExportStarAtIndex(t)}preprocessVarExportAtIndex(t){let a=0;for(let o=t+
2;;o++)if(this.tokens.matches1AtIndex(o,s.braceL)||this.tokens.matches1AtIndex(o,s.dollarBraceL)||this.tokens.matches1AtIndex(o,s.bracketL))a++;else if(this.tokens.matches1AtIndex(o,s.braceR)||this.tokens.matches1AtIndex(o,s.bracketR))a--;else{
if(a===0&&!this.tokens.matches1AtIndex(o,s.name))break;if(this.tokens.matches1AtIndex(1,s.eq)){let r=this.tokens.currentToken().rhsEndIndex;if(r==null)throw new Error("Expected = token with an end index.");o=r-1}else{let r=this.tokens.tokens[o];
if(ch(r)){let n=this.tokens.identifierNameAtIndex(o);this.identifierReplacements.set(n,`exports.${n}`)}}}}preprocessNamedExportAtIndex(t){t+=2;let{newIndex:a,namedImports:o}=this.getNamedImports(t);if(t=a,this.tokens.matchesContextualAtIndex(
t,V._from))t++;else{for(let{importedName:i,localName:c}of o)this.addExportBinding(i,c);return}if(!this.tokens.matches1AtIndex(t,s.string))throw new Error("Expected string token at the end of import statement.");let r=this.tokens.stringValueAtIndex(
t);this.getImportInfo(r).namedExports.push(...o)}preprocessExportStarAtIndex(t){let a=null;if(this.tokens.matches3AtIndex(t,s._export,s.star,s._as)?(t+=3,a=this.tokens.identifierNameAtIndex(t),t+=2):t+=3,!this.tokens.matches1AtIndex(t,s.string))
throw new Error("Expected string token at the end of star export statement.");let o=this.tokens.stringValueAtIndex(t),r=this.getImportInfo(o);a!==null?r.exportStarNames.push(a):r.hasStarExport=!0}getNamedImports(t){let a=[];for(;;){if(this.
tokens.matches1AtIndex(t,s.braceR)){t++;break}let o=Jn(this.tokens,t);if(t=o.endIndex,o.isType||a.push({importedName:o.leftName,localName:o.rightName}),this.tokens.matches2AtIndex(t,s.comma,s.braceR)){t+=2;break}else if(this.tokens.matches1AtIndex(
t,s.braceR)){t++;break}else if(this.tokens.matches1AtIndex(t,s.comma))t++;else throw new Error(`Unexpected token: ${JSON.stringify(this.tokens.tokens[t])}`)}return{newIndex:t,namedImports:a}}getImportInfo(t){let a=this.importInfoByPath.get(
t);if(a)return a;let o={defaultNames:[],wildcardNames:[],namedImports:[],namedExports:[],hasBareImport:!1,exportStarNames:[],hasStarExport:!1};return this.importInfoByPath.set(t,o),o}addExportBinding(t,a){this.exportBindingsByLocalName.has(
t)||this.exportBindingsByLocalName.set(t,[]),this.exportBindingsByLocalName.get(t).push(a)}claimImportCode(t){let a=this.importsToReplace.get(t);return this.importsToReplace.set(t,""),a||""}getIdentifierReplacement(t){return this.identifierReplacements.
get(t)||null}resolveExportBinding(t){let a=this.exportBindingsByLocalName.get(t);return!a||a.length===0?null:a.map(o=>`exports.${o}`).join(" = ")}getGlobalNames(){return new Set([...this.identifierReplacements.keys(),...this.exportBindingsByLocalName.
keys()])}};var A8=44,R8=59,hA="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",xA=new Uint8Array(64),_8=new Uint8Array(128);for(let e=0;e<hA.length;e++){let t=hA.charCodeAt(e);xA[e]=t,_8[t]=e}function Ld(e,t){do{let a=t&31;t>>>=5,t>0&&(a|=32),e.write(xA[a])}while(t>0)}function Id(e){return e<0?-e<<1|1:e<<1}var gA=1024*16,vA=typeof TextDecoder<"u"?new TextDecoder:typeof Buffer<"u"?{decode(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString()}}:{decode(e){let t="";for(let a=0;a<e.length;a++)t+=String.fromCharCode(e[a]);return t}},
E8=class{constructor(){this.pos=0,this.out="",this.buffer=new Uint8Array(gA)}write(e){let{buffer:t}=this;t[this.pos++]=e,this.pos===gA&&(this.out+=vA.decode(t),this.pos=0)}flush(){let{buffer:e,out:t,pos:a}=this;return a>0?t+vA.decode(e.subarray(
0,a)):t}};function Gb(e){let t=new E8,a=0,o=0,r=0,n=0;for(let i=0;i<e.length;i++){let c=e[i];if(i>0&&t.write(R8),c.length===0)continue;let p=0;for(let m=0;m<c.length;m++){let k=c[m];m>0&&t.write(A8),Ld(t,Id(k[0]-p)),p=k[0],k.length!==1&&(Ld(t,Id(k[1]-
a)),Ld(t,Id(k[2]-o)),Ld(t,Id(k[3]-r)),a=k[1],o=k[2],r=k[3],k.length!==4&&(Ld(t,Id(k[4]-n)),n=k[4]))}}return t.flush()}var D8=ie(bA(),1);var Xb=class{constructor(){this._indexes={__proto__:null},this.array=[]}};function M8(e,t){return e._indexes[t]}function yA(e,t){let a=M8(e,t);if(a!==void 0)return a;let{array:o,_indexes:r}=e,n=o.push(t);return r[t]=n-1}var P8=0,O8=1,N8=2,B8=3,z8=4,kA=-1,SA=class{constructor({file:e,sourceRoot:t}={}){this._names=new Xb,this._sources=new Xb,this._sourcesContent=[],this._mappings=[],this.file=e,this.sourceRoot=t,this._ignoreList=new Xb}};var gh=(e,t,a,o,r,n,i,c)=>q8(!0,e,t,a,o,r,n,i,c);function F8(e){let{_mappings:t,_sources:a,_sourcesContent:o,_names:r,_ignoreList:n}=e;return V8(t),{version:3,file:e.file||void 0,names:r.array,sourceRoot:e.sourceRoot||void 0,sources:a.array,sourcesContent:o,mappings:t,ignoreList:n.array}}
function CA(e){let t=F8(e);return Object.assign({},t,{mappings:Gb(t.mappings)})}function q8(e,t,a,o,r,n,i,c,p){let{_mappings:m,_sources:k,_sourcesContent:b,_names:w}=t,S=U8(m,a),O=H8(S,o);if(!r)return e&&j8(S,O)?void 0:wA(S,O,[o]);let H=yA(k,r),B=c?yA(w,c):kA;if(H===b.length&&(b[H]=p??null),!(e&&G8(S,O,H,n,i,B)))return wA(
S,O,c?[o,H,n,i,B]:[o,H,n,i])}function U8(e,t){for(let a=e.length;a<=t;a++)e[a]=[];return e[t]}function H8(e,t){let a=e.length;for(let o=a-1;o>=0;a=o--){let r=e[o];if(t>=r[P8])break}return a}function wA(e,t,a){for(let o=e.length;o>t;o--)e[o]=e[o-1];e[t]=a}function V8(e){
let{length:t}=e,a=t;for(let o=a-1;o>=0&&!(e[o].length>0);a=o,o--);a<t&&(e.length=a)}function j8(e,t){return t===0?!0:e[t-1].length===1}function G8(e,t,a,o,r,n){if(t===0)return!1;let i=e[t-1];return i.length===1?!1:a===i[O8]&&o===i[N8]&&r===i[B8]&&n===(i.length===5?i[z8]:kA)}function Wb({code:e,mappings:t},a,o,r,n){let i=$8(r,n),c=new SA({file:o.compiledFilename}),p=0,m=t[0];for(;m===void 0&&p<t.length-1;)p++,m=t[p];let k=0,b=0;m!==b&&gh(c,k,0,a,k,0);for(let H=0;H<e.length;H++){if(H===m){let B=m-b,L=i[p];for(gh(
c,k,B,a,k,L);(m===H||m===void 0)&&p<t.length-1;)p++,m=t[p]}e.charCodeAt(H)===K.lineFeed&&(k++,b=H+1,m!==b&&gh(c,k,0,a,k,0))}let{sourceRoot:w,sourcesContent:S,...O}=CA(c);return O}function $8(e,t){let a=new Array(t.length),o=0,r=t[o].start,n=0;
for(let i=0;i<e.length;i++)i===r&&(a[o]=r-n,o++,r=t[o].start),e.charCodeAt(i)===K.lineFeed&&(n=i+1);return a}var K8={require:`
    import {createRequire as CREATE_REQUIRE_NAME} from "module";
    const require = CREATE_REQUIRE_NAME(import.meta.url);
  `,interopRequireWildcard:`
    function interopRequireWildcard(obj) {
      if (obj && obj.__esModule) {
        return obj;
      } else {
        var newObj = {};
        if (obj != null) {
          for (var key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key)) {
              newObj[key] = obj[key];
            }
          }
        }
        newObj.default = obj;
        return newObj;
      }
    }
  `,interopRequireDefault:`
    function interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
  `,createNamedExportFrom:`
    function createNamedExportFrom(obj, localName, importedName) {
      Object.defineProperty(exports, localName, {enumerable: true, configurable: true, get: () => obj[importedName]});
    }
  `,createStarExport:`
    function createStarExport(obj) {
      Object.keys(obj)
        .filter((key) => key !== "default" && key !== "__esModule")
        .forEach((key) => {
          if (exports.hasOwnProperty(key)) {
            return;
          }
          Object.defineProperty(exports, key, {enumerable: true, configurable: true, get: () => obj[key]});
        });
    }
  `,nullishCoalesce:`
    function nullishCoalesce(lhs, rhsFn) {
      if (lhs != null) {
        return lhs;
      } else {
        return rhsFn();
      }
    }
  `,asyncNullishCoalesce:`
    async function asyncNullishCoalesce(lhs, rhsFn) {
      if (lhs != null) {
        return lhs;
      } else {
        return await rhsFn();
      }
    }
  `,optionalChain:`
    function optionalChain(ops) {
      let lastAccessLHS = undefined;
      let value = ops[0];
      let i = 1;
      while (i < ops.length) {
        const op = ops[i];
        const fn = ops[i + 1];
        i += 2;
        if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) {
          return undefined;
        }
        if (op === 'access' || op === 'optionalAccess') {
          lastAccessLHS = value;
          value = fn(value);
        } else if (op === 'call' || op === 'optionalCall') {
          value = fn((...args) => value.call(lastAccessLHS, ...args));
          lastAccessLHS = undefined;
        }
      }
      return value;
    }
  `,asyncOptionalChain:`
    async function asyncOptionalChain(ops) {
      let lastAccessLHS = undefined;
      let value = ops[0];
      let i = 1;
      while (i < ops.length) {
        const op = ops[i];
        const fn = ops[i + 1];
        i += 2;
        if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) {
          return undefined;
        }
        if (op === 'access' || op === 'optionalAccess') {
          lastAccessLHS = value;
          value = await fn(value);
        } else if (op === 'call' || op === 'optionalCall') {
          value = await fn((...args) => value.call(lastAccessLHS, ...args));
          lastAccessLHS = undefined;
        }
      }
      return value;
    }
  `,optionalChainDelete:`
    function optionalChainDelete(ops) {
      const result = OPTIONAL_CHAIN_NAME(ops);
      return result == null ? true : result;
    }
  `,asyncOptionalChainDelete:`
    async function asyncOptionalChainDelete(ops) {
      const result = await ASYNC_OPTIONAL_CHAIN_NAME(ops);
      return result == null ? true : result;
    }
  `},vh=class e{__init(){this.helperNames={}}__init2(){this.createRequireName=null}constructor(t){this.nameManager=t,e.prototype.__init.call(this),e.prototype.__init2.call(this)}getHelperName(t){let a=this.helperNames[t];return a||(a=this.nameManager.
claimFreeName(`_${t}`),this.helperNames[t]=a,a)}emitHelpers(){let t="";this.helperNames.optionalChainDelete&&this.getHelperName("optionalChain"),this.helperNames.asyncOptionalChainDelete&&this.getHelperName("asyncOptionalChain");for(let[a,o]of Object.
entries(K8)){let r=this.helperNames[a],n=o;a==="optionalChainDelete"?n=n.replace("OPTIONAL_CHAIN_NAME",this.helperNames.optionalChain):a==="asyncOptionalChainDelete"?n=n.replace("ASYNC_OPTIONAL_CHAIN_NAME",this.helperNames.asyncOptionalChain):
a==="require"&&(this.createRequireName===null&&(this.createRequireName=this.nameManager.claimFreeName("_createRequire")),n=n.replace(/CREATE_REQUIRE_NAME/g,this.createRequireName)),r&&(t+=" ",t+=n.replace(a,r).replace(/\s+/g," ").trim())}return t}};function xh(e,t,a){X8(e,a)&&W8(e,t,a)}function X8(e,t){for(let a of e.tokens)if(a.type===s.name&&!a.isType&&rA(a)&&t.has(e.identifierNameForToken(a)))return!0;return!1}function W8(e,t,a){let o=[],r=t.length-1;for(let n=e.tokens.length-1;;n--){
for(;o.length>0&&o[o.length-1].startTokenIndex===n+1;)o.pop();for(;r>=0&&t[r].endTokenIndex===n+1;)o.push(t[r]),r--;if(n<0)break;let i=e.tokens[n],c=e.identifierNameForToken(i);if(o.length>1&&!i.isType&&i.type===s.name&&a.has(c)){if(nA(i))LA(
o[o.length-1],e,c);else if(sA(i)){let p=o.length-1;for(;p>0&&!o[p].isFunctionScope;)p--;if(p<0)throw new Error("Did not find parent function scope.");LA(o[p],e,c)}}}if(o.length>0)throw new Error("Expected empty scope stack after processing \
file.")}function LA(e,t,a){for(let o=e.startTokenIndex;o<e.endTokenIndex;o++){let r=t.tokens[o];(r.type===s.name||r.type===s.jsxName)&&t.identifierNameForToken(r)===a&&(r.shadowsGlobal=!0)}}function Yb(e,t){let a=[];for(let o of t)o.type===s.name&&a.push(e.slice(o.start,o.end));return a}var Td=class e{__init(){this.usedNames=new Set}constructor(t,a){e.prototype.__init.call(this),this.usedNames=new Set(Yb(t,a))}claimFreeName(t){let a=this.findFreeName(t);return this.usedNames.add(a),a}findFreeName(t){if(!this.usedNames.has(
t))return t;let a=2;for(;this.usedNames.has(t+String(a));)a++;return t+String(a)}};var VA=ie(ny());var jt=ie(ny()),v9=jt.union(jt.lit("jsx"),jt.lit("typescript"),jt.lit("flow"),jt.lit("imports"),jt.lit("react-hot-loader"),jt.lit("jest")),x9=jt.iface([],{compiledFilename:"string"}),b9=jt.iface([],{transforms:jt.array("Transform"),disableESTransforms:jt.opt(
"boolean"),jsxRuntime:jt.opt(jt.union(jt.lit("classic"),jt.lit("automatic"),jt.lit("preserve"))),production:jt.opt("boolean"),jsxImportSource:jt.opt("string"),jsxPragma:jt.opt("string"),jsxFragmentPragma:jt.opt("string"),keepUnusedImports:jt.opt(
"boolean"),preserveDynamicImport:jt.opt("boolean"),injectCreateRequireForImportRequire:jt.opt("boolean"),enableLegacyTypeScriptModuleInterop:jt.opt("boolean"),enableLegacyBabel5ModuleInterop:jt.opt("boolean"),sourceMapOptions:jt.opt("Source\
MapOptions"),filePath:jt.opt("string")}),y9={Transform:v9,SourceMapOptions:x9,Options:b9},HA=y9;var{Options:w9}=(0,VA.createCheckers)(HA);function jA(e){w9.strictCheck(e)}function sy(){re(),Da(!1)}function ly(e){re(),_d(e)}function kn(e){Qe(),wh(e)}function Rc(){Qe(),h.tokens[h.tokens.length-1].identifierRole=Ve.ImportDeclaration}function wh(e){let t;h.scopeDepth===0?t=Ve.TopLevelDeclaration:e?t=Ve.BlockScopedDeclaration:
t=Ve.FunctionScopedDeclaration,h.tokens[h.tokens.length-1].identifierRole=t}function _d(e){switch(h.type){case s._this:{let t=dt(0);re(),ct(t);return}case s._yield:case s.name:{h.type=s.name,kn(e);return}case s.bracketL:{re(),Ed(s.bracketR,
e,!0);return}case s.braceL:Md(!0,e);return;default:rt()}}function Ed(e,t,a=!1,o=!1,r=0){let n=!0,i=!1,c=h.tokens.length;for(;!te(e)&&!h.error;)if(n?n=!1:(oe(s.comma),h.tokens[h.tokens.length-1].contextId=r,!i&&h.tokens[c].isType&&(h.tokens[h.
tokens.length-1].isType=!0,i=!0)),!(a&&z(s.comma))){if(te(e))break;if(z(s.ellipsis)){ly(t),GA(),te(s.comma),oe(e);break}else k9(o,t)}}function k9(e,t){e&&Dd([V._public,V._protected,V._private,V._readonly,V._override]),Rd(t),GA(),Rd(t,!0)}function GA(){
_t?KA():Lt&&$A()}function Rd(e,t=!1){if(t||_d(e),!te(s.eq))return;let a=h.tokens.length-1;Da(),h.tokens[a].rhsEndIndex=h.tokens.length}function uy(){return z(s.name)}function S9(){return z(s.name)||!!(h.type&s.IS_KEYWORD)||z(s.string)||z(s.num)||z(s.bigint)||z(s.decimal)}function JA(){let e=h.snapshot();return re(),(z(s.bracketL)||z(s.braceL)||z(s.star)||z(s.ellipsis)||z(s.
hash)||S9())&&!uo()?!0:(h.restoreFromSnapshot(e),!1)}function Dd(e){for(;eR(e)!==null;);}function eR(e){if(!z(s.name))return null;let t=h.contextualKeyword;if(e.indexOf(t)!==-1&&JA()){switch(t){case V._readonly:h.tokens[h.tokens.length-1].type=
s._readonly;break;case V._abstract:h.tokens[h.tokens.length-1].type=s._abstract;break;case V._static:h.tokens[h.tokens.length-1].type=s._static;break;case V._public:h.tokens[h.tokens.length-1].type=s._public;break;case V._private:h.tokens[h.
tokens.length-1].type=s._private;break;case V._protected:h.tokens[h.tokens.length-1].type=s._protected;break;case V._override:h.tokens[h.tokens.length-1].type=s._override;break;case V._declare:h.tokens[h.tokens.length-1].type=s._declare;break;default:
break}return t}return null}function Od(){for(Qe();te(s.dot);)Qe()}function C9(){Od(),!uo()&&z(s.lessThan)&&Dc()}function L9(){re(),Ec()}function I9(){re()}function T9(){oe(s._typeof),z(s._import)?tR():Od(),!uo()&&z(s.lessThan)&&Dc()}function tR(){
oe(s._import),oe(s.parenL),oe(s.string),oe(s.parenR),te(s.dot)&&Od(),z(s.lessThan)&&Dc()}function A9(){te(s._const);let e=te(s._in),t=wa(V._out);te(s._const),(e||t)&&!z(s.name)?h.tokens[h.tokens.length-1].type=s.name:Qe(),te(s._extends)&&ma(),
te(s.eq)&&ma()}function $l(){z(s.lessThan)&&Sh()}function Sh(){let e=dt(0);for(z(s.lessThan)||z(s.typeParameterStart)?re():rt();!te(s.greaterThan)&&!h.error;)A9(),te(s.comma);ct(e)}function dy(e){let t=e===s.arrow;$l(),oe(s.parenL),h.scopeDepth++,
R9(!1),h.scopeDepth--,(t||z(e))&&Pd(e)}function R9(e){Ed(s.parenR,e)}function kh(){te(s.comma)||Qt()}function XA(){dy(s.colon),kh()}function _9(){let e=h.snapshot();re();let t=te(s.name)&&z(s.colon);return h.restoreFromSnapshot(e),t}function aR(){
if(!(z(s.bracketL)&&_9()))return!1;let e=dt(0);return oe(s.bracketL),Qe(),Ec(),oe(s.bracketR),Gi(),kh(),ct(e),!0}function WA(e){te(s.question),!e&&(z(s.parenL)||z(s.lessThan))?(dy(s.colon),kh()):(Gi(),kh())}function E9(){if(z(s.parenL)||z(s.
lessThan)){XA();return}if(z(s._new)){re(),z(s.parenL)||z(s.lessThan)?XA():WA(!1);return}let e=!!eR([V._readonly]);aR()||((He(V._get)||He(V._set))&&JA(),$i(-1),WA(e))}function D9(){oR()}function oR(){for(oe(s.braceL);!te(s.braceR)&&!h.error;)
E9()}function M9(){let e=h.snapshot(),t=P9();return h.restoreFromSnapshot(e),t}function P9(){return re(),te(s.plus)||te(s.minus)?He(V._readonly):(He(V._readonly)&&re(),!z(s.bracketL)||(re(),!uy())?!1:(re(),z(s._in)))}function O9(){Qe(),oe(s.
_in),ma()}function N9(){oe(s.braceL),z(s.plus)||z(s.minus)?(re(),fa(V._readonly)):wa(V._readonly),oe(s.bracketL),O9(),wa(V._as)&&ma(),oe(s.bracketR),z(s.plus)||z(s.minus)?(re(),oe(s.question)):te(s.question),Y9(),Qt(),oe(s.braceR)}function B9(){
for(oe(s.bracketL);!te(s.bracketR)&&!h.error;)z9(),te(s.comma)}function z9(){te(s.ellipsis)?ma():(ma(),te(s.question)),te(s.colon)&&ma()}function F9(){oe(s.parenL),ma(),oe(s.parenR)}function q9(){for(Qn(),Qn();!z(s.backQuote)&&!h.error;)oe(
s.dollarBraceL),ma(),Qn(),Qn();re()}var jl;(function(e){e[e.TSFunctionType=0]="TSFunctionType";let a=1;e[e.TSConstructorType=a]="TSConstructorType";let o=a+1;e[e.TSAbstractConstructorType=o]="TSAbstractConstructorType"})(jl||(jl={}));function iy(e){
e===jl.TSAbstractConstructorType&&fa(V._abstract),(e===jl.TSConstructorType||e===jl.TSAbstractConstructorType)&&oe(s._new);let t=h.inDisallowConditionalTypesContext;h.inDisallowConditionalTypesContext=!1,dy(s.arrow),h.inDisallowConditionalTypesContext=
t}function U9(){switch(h.type){case s.name:C9();return;case s._void:case s._null:re();return;case s.string:case s.num:case s.bigint:case s.decimal:case s._true:case s._false:Gl();return;case s.minus:re(),Gl();return;case s._this:{I9(),He(V.
_is)&&!uo()&&L9();return}case s._typeof:T9();return;case s._import:tR();return;case s.braceL:M9()?N9():D9();return;case s.bracketL:B9();return;case s.parenL:F9();return;case s.backQuote:q9();return;default:if(h.type&s.IS_KEYWORD){re(),h.tokens[h.
tokens.length-1].type=s.name;return}break}rt()}function H9(){for(U9();!uo()&&te(s.bracketL);)te(s.bracketR)||(ma(),oe(s.bracketR))}function V9(){if(fa(V._infer),Qe(),z(s._extends)){let e=h.snapshot();oe(s._extends);let t=h.inDisallowConditionalTypesContext;
h.inDisallowConditionalTypesContext=!0,ma(),h.inDisallowConditionalTypesContext=t,(h.error||!h.inDisallowConditionalTypesContext&&z(s.question))&&h.restoreFromSnapshot(e)}}function cy(){if(He(V._keyof)||He(V._unique)||He(V._readonly))re(),cy();else if(He(
V._infer))V9();else{let e=h.inDisallowConditionalTypesContext;h.inDisallowConditionalTypesContext=!1,H9(),h.inDisallowConditionalTypesContext=e}}function YA(){if(te(s.bitwiseAND),cy(),z(s.bitwiseAND))for(;te(s.bitwiseAND);)cy()}function j9(){
if(te(s.bitwiseOR),YA(),z(s.bitwiseOR))for(;te(s.bitwiseOR);)YA()}function G9(){return z(s.lessThan)?!0:z(s.parenL)&&K9()}function $9(){if(z(s.name)||z(s._this))return re(),!0;if(z(s.braceL)||z(s.bracketL)){let e=1;for(re();e>0&&!h.error;)z(
s.braceL)||z(s.bracketL)?e++:(z(s.braceR)||z(s.bracketR))&&e--,re();return!0}return!1}function K9(){let e=h.snapshot(),t=X9();return h.restoreFromSnapshot(e),t}function X9(){return re(),!!(z(s.parenR)||z(s.ellipsis)||$9()&&(z(s.colon)||z(s.
comma)||z(s.question)||z(s.eq)||z(s.parenR)&&(re(),z(s.arrow))))}function Pd(e){let t=dt(0);oe(e),Z9()||ma(),ct(t)}function W9(){z(s.colon)&&Pd(s.colon)}function Gi(){z(s.colon)&&Ec()}function Y9(){te(s.colon)&&ma()}function Z9(){let e=h.snapshot();
return He(V._asserts)?(re(),wa(V._is)?(ma(),!0):uy()||z(s._this)?(re(),wa(V._is)&&ma(),!0):(h.restoreFromSnapshot(e),!1)):uy()||z(s._this)?(re(),He(V._is)&&!uo()?(re(),ma(),!0):(h.restoreFromSnapshot(e),!1)):!1}function Ec(){let e=dt(0);oe(
s.colon),ma(),ct(e)}function ma(){if(ZA(),h.inDisallowConditionalTypesContext||uo()||!te(s._extends))return;let e=h.inDisallowConditionalTypesContext;h.inDisallowConditionalTypesContext=!0,ZA(),h.inDisallowConditionalTypesContext=e,oe(s.question),
ma(),oe(s.colon),ma()}function Q9(){return He(V._abstract)&&Jt()===s._new}function ZA(){if(G9()){iy(jl.TSFunctionType);return}if(z(s._new)){iy(jl.TSConstructorType);return}else if(Q9()){iy(jl.TSAbstractConstructorType);return}j9()}function rR(){
let e=dt(1);ma(),oe(s.greaterThan),ct(e),Mc()}function nR(){if(te(s.jsxTagStart)){h.tokens[h.tokens.length-1].type=s.typeParameterStart;let e=dt(1);for(;!z(s.greaterThan)&&!h.error;)ma(),te(s.comma);Nr(),ct(e)}}function sR(){for(;!z(s.braceL)&&
!h.error;)J9(),te(s.comma)}function J9(){Od(),z(s.lessThan)&&Dc()}function e7(){kn(!1),$l(),te(s._extends)&&sR(),oR()}function t7(){kn(!1),$l(),oe(s.eq),ma(),Qt()}function a7(){if(z(s.string)?Gl():Qe(),te(s.eq)){let e=h.tokens.length-1;Da(),
h.tokens[e].rhsEndIndex=h.tokens.length}}function py(){for(kn(!1),oe(s.braceL);!te(s.braceR)&&!h.error;)a7(),te(s.comma)}function my(){oe(s.braceL),Pc(s.braceR)}function fy(){kn(!1),te(s.dot)?fy():my()}function lR(){He(V._global)?Qe():z(s.string)?
an():rt(),z(s.braceL)?my():Qt()}function Ch(){Rc(),oe(s.eq),r7(),Qt()}function o7(){return He(V._require)&&Jt()===s.parenL}function r7(){o7()?n7():Od()}function n7(){fa(V._require),oe(s.parenL),z(s.string)||rt(),Gl(),oe(s.parenR)}function s7(){
if(en())return!1;switch(h.type){case s._function:{let e=dt(1);re();let t=h.start;return Fs(t,!0),ct(e),!0}case s._class:{let e=dt(1);return Us(!0,!1),ct(e),!0}case s._const:if(z(s._const)&&Tc(V._enum)){let e=dt(1);return oe(s._const),fa(V._enum),
h.tokens[h.tokens.length-1].type=s._enum,py(),ct(e),!0}case s._var:case s._let:{let e=dt(1);return Bd(h.type!==s._var),ct(e),!0}case s.name:{let e=dt(1),t=h.contextualKeyword,a=!1;return t===V._global?(lR(),a=!0):a=Lh(t,!0),ct(e),a}default:
return!1}}function QA(){return Lh(h.contextualKeyword,!0)}function l7(e){switch(e){case V._declare:{let t=h.tokens.length-1;if(s7())return h.tokens[t].type=s._declare,!0;break}case V._global:if(z(s.braceL))return my(),!0;break;default:return Lh(
e,!1)}return!1}function Lh(e,t){switch(e){case V._abstract:if(_c(t)&&z(s._class))return h.tokens[h.tokens.length-1].type=s._abstract,Us(!0,!1),!0;break;case V._enum:if(_c(t)&&z(s.name))return h.tokens[h.tokens.length-1].type=s._enum,py(),!0;
break;case V._interface:if(_c(t)&&z(s.name)){let a=dt(t?2:1);return e7(),ct(a),!0}break;case V._module:if(_c(t)){if(z(s.string)){let a=dt(t?2:1);return lR(),ct(a),!0}else if(z(s.name)){let a=dt(t?2:1);return fy(),ct(a),!0}}break;case V._namespace:
if(_c(t)&&z(s.name)){let a=dt(t?2:1);return fy(),ct(a),!0}break;case V._type:if(_c(t)&&z(s.name)){let a=dt(t?2:1);return t7(),ct(a),!0}break;default:break}return!1}function _c(e){return e?(re(),!0):!en()}function i7(){let e=h.snapshot();return Sh(),
qs(),W9(),oe(s.arrow),h.error?(h.restoreFromSnapshot(e),!1):(Ki(!0),!0)}function hy(){h.type===s.bitShiftL&&(h.pos-=1,ut(s.lessThan)),Dc()}function Dc(){let e=dt(0);for(oe(s.lessThan);!z(s.greaterThan)&&!h.error;)ma(),te(s.comma);e?(oe(s.greaterThan),
ct(e)):(ct(e),ph(),oe(s.greaterThan),h.tokens[h.tokens.length-1].isType=!0)}function gy(){if(z(s.name))switch(h.contextualKeyword){case V._abstract:case V._declare:case V._enum:case V._interface:case V._module:case V._namespace:case V._type:
return!0;default:break}return!1}function iR(e,t){if(z(s.colon)&&Pd(s.colon),!z(s.braceL)&&en()){let a=h.tokens.length-1;for(;a>=0&&(h.tokens[a].start>=e||h.tokens[a].type===s._default||h.tokens[a].type===s._export);)h.tokens[a].isType=!0,a--;
return}Ki(!1,t)}function uR(e,t,a){if(!uo()&&te(s.bang)){h.tokens[h.tokens.length-1].type=s.nonNullAssertion;return}if(z(s.lessThan)||z(s.bitShiftL)){let o=h.snapshot();if(!t&&vy()&&i7())return;if(hy(),!t&&te(s.parenL)?(h.tokens[h.tokens.length-
1].subscriptStartIndex=e,Sn()):z(s.backQuote)?Ih():(h.type===s.greaterThan||h.type!==s.parenL&&h.type&s.IS_EXPRESSION_START&&!uo())&&rt(),h.error)h.restoreFromSnapshot(o);else return}else!t&&z(s.questionDot)&&Jt()===s.lessThan&&(re(),h.tokens[e].
isOptionalChainStart=!0,h.tokens[h.tokens.length-1].subscriptStartIndex=e,Dc(),oe(s.parenL),Sn());Nd(e,t,a)}function cR(){if(te(s._import))return He(V._type)&&Jt()!==s.eq&&fa(V._type),Ch(),!0;if(te(s.eq))return Ma(),Qt(),!0;if(wa(V._as))return fa(
V._namespace),Qe(),Qt(),!0;if(He(V._type)){let e=Jt();(e===s.braceL||e===s.star)&&re()}return!1}function fR(){if(Qe(),z(s.comma)||z(s.braceR)){h.tokens[h.tokens.length-1].identifierRole=Ve.ImportDeclaration;return}if(Qe(),z(s.comma)||z(s.braceR)){
h.tokens[h.tokens.length-1].identifierRole=Ve.ImportDeclaration,h.tokens[h.tokens.length-2].isType=!0,h.tokens[h.tokens.length-1].isType=!0;return}if(Qe(),z(s.comma)||z(s.braceR)){h.tokens[h.tokens.length-3].identifierRole=Ve.ImportAccess,h.
tokens[h.tokens.length-1].identifierRole=Ve.ImportDeclaration;return}Qe(),h.tokens[h.tokens.length-3].identifierRole=Ve.ImportAccess,h.tokens[h.tokens.length-1].identifierRole=Ve.ImportDeclaration,h.tokens[h.tokens.length-4].isType=!0,h.tokens[h.
tokens.length-3].isType=!0,h.tokens[h.tokens.length-2].isType=!0,h.tokens[h.tokens.length-1].isType=!0}function dR(){if(Qe(),z(s.comma)||z(s.braceR)){h.tokens[h.tokens.length-1].identifierRole=Ve.ExportAccess;return}if(Qe(),z(s.comma)||z(s.
braceR)){h.tokens[h.tokens.length-1].identifierRole=Ve.ExportAccess,h.tokens[h.tokens.length-2].isType=!0,h.tokens[h.tokens.length-1].isType=!0;return}if(Qe(),z(s.comma)||z(s.braceR)){h.tokens[h.tokens.length-3].identifierRole=Ve.ExportAccess;
return}Qe(),h.tokens[h.tokens.length-3].identifierRole=Ve.ExportAccess,h.tokens[h.tokens.length-4].isType=!0,h.tokens[h.tokens.length-3].isType=!0,h.tokens[h.tokens.length-2].isType=!0,h.tokens[h.tokens.length-1].isType=!0}function pR(){if(He(
V._abstract)&&Jt()===s._class)return h.type=s._abstract,re(),Us(!0,!0),!0;if(He(V._interface)){let e=dt(2);return Lh(V._interface,!0),ct(e),!0}return!1}function mR(){if(h.type===s._const){let e=Bs();if(e.type===s.name&&e.contextualKeyword===
V._enum)return oe(s._const),fa(V._enum),h.tokens[h.tokens.length-1].type=s._enum,py(),!0}return!1}function hR(e){let t=h.tokens.length;Dd([V._abstract,V._readonly,V._declare,V._static,V._override]);let a=h.tokens.length;if(aR()){let r=e?t-1:
t;for(let n=r;n<a;n++)h.tokens[n].isType=!0;return!0}return!1}function gR(e){l7(e)||Qt()}function vR(){let e=wa(V._declare);e&&(h.tokens[h.tokens.length-1].type=s._declare);let t=!1;if(z(s.name))if(e){let a=dt(2);t=QA(),ct(a)}else t=QA();if(!t)
if(e){let a=dt(2);Zo(!0),ct(a)}else Zo(!0)}function xR(e){if(e&&(z(s.lessThan)||z(s.bitShiftL))&&hy(),wa(V._implements)){h.tokens[h.tokens.length-1].type=s._implements;let t=dt(1);sR(),ct(t)}}function bR(){$l()}function yR(){$l()}function wR(){
let e=dt(0);uo()||te(s.bang),Gi(),ct(e)}function kR(){z(s.colon)&&Ec()}function SR(e,t){return Ic?u7(e,t):c7(e,t)}function u7(e,t){if(!z(s.lessThan))return tn(e,t);let a=h.snapshot(),o=tn(e,t);if(h.error)h.restoreFromSnapshot(a);else return o;
return h.type=s.typeParameterStart,Sh(),o=tn(e,t),o||rt(),o}function c7(e,t){if(!z(s.lessThan))return tn(e,t);let a=h.snapshot();Sh();let o=tn(e,t);if(o||rt(),h.error)h.restoreFromSnapshot(a);else return o;return tn(e,t)}function CR(){if(z(
s.colon)){let e=h.snapshot();Pd(s.colon),Lo()&&rt(),z(s.arrow)||rt(),h.error&&h.restoreFromSnapshot(e)}return te(s.arrow)}function $A(){let e=dt(0);te(s.question),Gi(),ct(e)}function LR(){(z(s.lessThan)||z(s.bitShiftL))&&hy(),xy()}function f7(){let e=!1,t=!1;for(;;){if(h.pos>=ke.length){rt("Unterminated JSX contents");return}let a=ke.charCodeAt(h.pos);if(a===K.lessThan||a===K.leftCurlyBrace){if(h.pos===h.start){if(a===K.lessThan){h.pos++,ut(s.jsxTagStart);return}Vb(a);
return}e&&!t?ut(s.jsxEmptyText):ut(s.jsxText);return}a===K.lineFeed?e=!0:a!==K.space&&a!==K.carriageReturn&&a!==K.tab&&(t=!0),h.pos++}}function d7(e){for(h.pos++;;){if(h.pos>=ke.length){rt("Unterminated string constant");return}if(ke.charCodeAt(
h.pos)===e){h.pos++;break}h.pos++}ut(s.string)}function p7(){let e;do{if(h.pos>ke.length){rt("Unexpectedly reached the end of input.");return}e=ke.charCodeAt(++h.pos)}while(Yo[e]||e===K.dash);ut(s.jsxName)}function by(){Nr()}function IR(e){
if(by(),!te(s.colon)){h.tokens[h.tokens.length-1].identifierRole=e;return}by()}function TR(){let e=h.tokens.length;IR(Ve.Access);let t=!1;for(;z(s.dot);)t=!0,Nr(),by();if(!t){let a=h.tokens[e],o=ke.charCodeAt(a.start);o>=K.lowercaseA&&o<=K.
lowercaseZ&&(a.identifierRole=null)}}function m7(){switch(h.type){case s.braceL:re(),Ma(),Nr();return;case s.jsxTagStart:yy(),Nr();return;case s.string:Nr();return;default:rt("JSX value should be either an expression or a quoted JSX text")}}
function h7(){oe(s.ellipsis),Ma()}function g7(e){if(z(s.jsxTagEnd))return!1;TR(),Lt&&nR();let t=!1;for(;!z(s.slash)&&!z(s.jsxTagEnd)&&!h.error;){if(te(s.braceL)){t=!0,oe(s.ellipsis),Da(),Nr();continue}t&&h.end-h.start===3&&ke.charCodeAt(h.start)===
K.lowercaseK&&ke.charCodeAt(h.start+1)===K.lowercaseE&&ke.charCodeAt(h.start+2)===K.lowercaseY&&(h.tokens[e].jsxRole=Pr.KeyAfterPropSpread),IR(Ve.ObjectKey),z(s.eq)&&(Nr(),m7())}let a=z(s.slash);return a&&Nr(),a}function v7(){z(s.jsxTagEnd)||
TR()}function AR(){let e=h.tokens.length-1;h.tokens[e].jsxRole=Pr.NoChildren;let t=0;if(!g7(e))for(Oc();;)switch(h.type){case s.jsxTagStart:if(Nr(),z(s.slash)){Nr(),v7(),h.tokens[e].jsxRole!==Pr.KeyAfterPropSpread&&(t===1?h.tokens[e].jsxRole=
Pr.OneChild:t>1&&(h.tokens[e].jsxRole=Pr.StaticChildren));return}t++,AR(),Oc();break;case s.jsxText:t++,Oc();break;case s.jsxEmptyText:Oc();break;case s.braceL:re(),z(s.ellipsis)?(h7(),Oc(),t+=2):(z(s.braceR)||(t++,Ma()),Oc());break;default:
rt();return}}function yy(){Nr(),AR()}function Nr(){h.tokens.push(new ji),Hb(),h.start=h.pos;let e=ke.charCodeAt(h.pos);if(zs[e])p7();else if(e===K.quotationMark||e===K.apostrophe)d7(e);else switch(++h.pos,e){case K.greaterThan:ut(s.jsxTagEnd);
break;case K.lessThan:ut(s.jsxTagStart);break;case K.slash:ut(s.slash);break;case K.equalsTo:ut(s.eq);break;case K.leftCurlyBrace:ut(s.braceL);break;case K.dot:ut(s.dot);break;case K.colon:ut(s.colon);break;default:rt()}}function Oc(){h.tokens.
push(new ji),h.start=h.pos,f7()}function RR(e){if(z(s.question)){let t=Jt();if(t===s.colon||t===s.comma||t===s.parenR)return}wy(e)}function _R(){dh(s.question),z(s.colon)&&(Lt?Ec():_t&&Hs())}var ky=class{constructor(t){this.stop=t}};function Ma(e=!1){if(Da(e),z(s.comma))for(;te(s.comma);)Da(e)}function Da(e=!1,t=!1){return Lt?SR(e,t):_t?FR(e,t):tn(e,t)}function tn(e,t){if(z(s._yield))return M7(),!1;(z(s.parenL)||z(s.name)||z(s.
_yield))&&(h.potentialArrowAt=h.start);let a=x7(e);return t&&Ty(),h.type&s.IS_ASSIGN?(re(),Da(e),!1):a}function x7(e){return y7(e)?!0:(b7(e),!1)}function b7(e){Lt||_t?RR(e):wy(e)}function wy(e){te(s.question)&&(Da(),oe(s.colon),Da(e))}function y7(e){
let t=h.tokens.length;return Mc()?!0:(Th(t,-1,e),!1)}function Th(e,t,a){if(Lt&&(s._in&s.PRECEDENCE_MASK)>t&&!uo()&&(wa(V._as)||wa(V._satisfies))){let r=dt(1);ma(),ct(r),ph(),Th(e,t,a);return}let o=h.type&s.PRECEDENCE_MASK;if(o>0&&(!a||!z(s.
_in))&&o>t){let r=h.type;re(),r===s.nullishCoalescing&&(h.tokens[h.tokens.length-1].nullishStartIndex=e);let n=h.tokens.length;Mc(),Th(n,r&s.IS_RIGHT_ASSOCIATIVE?o-1:o,a),r===s.nullishCoalescing&&(h.tokens[e].numNullishCoalesceStarts++,h.tokens[h.
tokens.length-1].numNullishCoalesceEnds++),Th(e,t,a)}}function Mc(){if(Lt&&!Ic&&te(s.lessThan))return rR(),!1;if(He(V._module)&&Fb()===K.leftCurlyBrace&&!uh())return P7(),!1;if(h.type&s.IS_PREFIX)return re(),Mc(),!1;if(Sy())return!0;for(;h.
type&s.IS_POSTFIX&&!Lo();)h.type===s.preIncDec&&(h.type=s.postIncDec),re();return!1}function Sy(){let e=h.tokens.length;return an()?!0:(Cy(e),h.tokens.length>e&&h.tokens[e].isOptionalChainStart&&(h.tokens[h.tokens.length-1].isOptionalChainEnd=
!0),!1)}function Cy(e,t=!1){_t?UR(e,t):Ly(e,t)}function Ly(e,t=!1){let a=new ky(!1);do w7(e,t,a);while(!a.stop&&!h.error)}function w7(e,t,a){Lt?uR(e,t,a):_t?OR(e,t,a):Nd(e,t,a)}function Nd(e,t,a){if(!t&&te(s.doubleColon))Iy(),a.stop=!0,Cy(e,
t);else if(z(s.questionDot)){if(h.tokens[e].isOptionalChainStart=!0,t&&Jt()===s.parenL){a.stop=!0;return}re(),h.tokens[h.tokens.length-1].subscriptStartIndex=e,te(s.bracketL)?(Ma(),oe(s.bracketR)):te(s.parenL)?Sn():Ah()}else if(te(s.dot))h.
tokens[h.tokens.length-1].subscriptStartIndex=e,Ah();else if(te(s.bracketL))h.tokens[h.tokens.length-1].subscriptStartIndex=e,Ma(),oe(s.bracketR);else if(!t&&z(s.parenL))if(vy()){let o=h.snapshot(),r=h.tokens.length;re(),h.tokens[h.tokens.length-
1].subscriptStartIndex=e;let n=Vi();h.tokens[h.tokens.length-1].contextId=n,Sn(),h.tokens[h.tokens.length-1].contextId=n,k7()&&(h.restoreFromSnapshot(o),a.stop=!0,h.scopeDepth++,qs(),S7(r))}else{re(),h.tokens[h.tokens.length-1].subscriptStartIndex=
e;let o=Vi();h.tokens[h.tokens.length-1].contextId=o,Sn(),h.tokens[h.tokens.length-1].contextId=o}else z(s.backQuote)?Ih():a.stop=!0}function vy(){return h.tokens[h.tokens.length-1].contextualKeyword===V._async&&!Lo()}function Sn(){let e=!0;
for(;!te(s.parenR)&&!h.error;){if(e)e=!1;else if(oe(s.comma),te(s.parenR))break;MR(!1)}}function k7(){return z(s.colon)||z(s.arrow)}function S7(e){Lt?kR():_t&&zR(),oe(s.arrow),Nc(e)}function Iy(){let e=h.tokens.length;an(),Cy(e,!0)}function an(){
if(te(s.modulo))return Qe(),!1;if(z(s.jsxText)||z(s.jsxEmptyText))return Gl(),!1;if(z(s.lessThan)&&Ic)return h.type=s.jsxTagStart,yy(),re(),!1;let e=h.potentialArrowAt===h.start;switch(h.type){case s.slash:case s.assign:iA();case s._super:case s.
_this:case s.regexp:case s.num:case s.bigint:case s.decimal:case s.string:case s._null:case s._true:case s._false:return re(),!1;case s._import:return re(),z(s.dot)&&(h.tokens[h.tokens.length-1].type=s.name,re(),Qe()),!1;case s.name:{let t=h.
tokens.length,a=h.start,o=h.contextualKeyword;return Qe(),o===V._await?(D7(),!1):o===V._async&&z(s._function)&&!Lo()?(re(),Fs(a,!1),!1):e&&o===V._async&&!Lo()&&z(s.name)?(h.scopeDepth++,kn(!1),oe(s.arrow),Nc(t),!0):z(s._do)&&!Lo()?(re(),Vs(),
!1):e&&!Lo()&&z(s.arrow)?(h.scopeDepth++,wh(!1),oe(s.arrow),Nc(t),!0):(h.tokens[h.tokens.length-1].identifierRole=Ve.Access,!1)}case s._do:return re(),Vs(),!1;case s.parenL:return ER(e);case s.bracketL:return re(),DR(s.bracketR,!0),!1;case s.
braceL:return Md(!1,!1),!1;case s._function:return C7(),!1;case s.at:Dh();case s._class:return Us(!1),!1;case s._new:return I7(),!1;case s.backQuote:return Ih(),!1;case s.doubleColon:return re(),Iy(),!1;case s.hash:{let t=Fb();return zs[t]||
t===K.backslash?Ah():re(),!1}default:return rt(),!1}}function Ah(){te(s.hash),Qe()}function C7(){let e=h.start;Qe(),te(s.dot)&&Qe(),Fs(e,!1)}function Gl(){re()}function zd(){oe(s.parenL),Ma(),oe(s.parenR)}function ER(e){let t=h.snapshot(),a=h.
tokens.length;oe(s.parenL);let o=!0;for(;!z(s.parenR)&&!h.error;){if(o)o=!1;else if(oe(s.comma),z(s.parenR))break;if(z(s.ellipsis)){ly(!1),Ty();break}else Da(!1,!0)}return oe(s.parenR),e&&L7()&&Rh()?(h.restoreFromSnapshot(t),h.scopeDepth++,
qs(),Rh(),Nc(a),h.error?(h.restoreFromSnapshot(t),ER(!1),!1):!0):!1}function L7(){return z(s.colon)||!Lo()}function Rh(){return Lt?CR():_t?qR():te(s.arrow)}function Ty(){(Lt||_t)&&_R()}function I7(){if(oe(s._new),te(s.dot)){Qe();return}T7(),
_t&&NR(),te(s.parenL)&&DR(s.parenR)}function T7(){Iy(),te(s.questionDot)}function Ih(){for(Qn(),Qn();!z(s.backQuote)&&!h.error;)oe(s.dollarBraceL),Ma(),Qn(),Qn();re()}function Md(e,t){let a=Vi(),o=!0;for(re(),h.tokens[h.tokens.length-1].contextId=
a;!te(s.braceR)&&!h.error;){if(o)o=!1;else if(oe(s.comma),te(s.braceR))break;let r=!1;if(z(s.ellipsis)){let n=h.tokens.length;if(sy(),e&&(h.tokens.length===n+2&&wh(t),te(s.braceR)))break;continue}e||(r=te(s.star)),!e&&He(V._async)?(r&&rt(),
Qe(),z(s.colon)||z(s.parenL)||z(s.braceR)||z(s.eq)||z(s.comma)||(z(s.star)&&(re(),r=!0),$i(a))):$i(a),E7(e,t,a)}h.tokens[h.tokens.length-1].contextId=a}function A7(e){return!e&&(z(s.string)||z(s.num)||z(s.bracketL)||z(s.name)||!!(h.type&s.IS_KEYWORD))}
function R7(e,t){let a=h.start;return z(s.parenL)?(e&&rt(),_h(a,!1),!0):A7(e)?($i(t),_h(a,!1),!0):!1}function _7(e,t){if(te(s.colon)){e?Rd(t):Da(!1);return}let a;e?h.scopeDepth===0?a=Ve.ObjectShorthandTopLevelDeclaration:t?a=Ve.ObjectShorthandBlockScopedDeclaration:
a=Ve.ObjectShorthandFunctionScopedDeclaration:a=Ve.ObjectShorthand,h.tokens[h.tokens.length-1].identifierRole=a,Rd(t,!0)}function E7(e,t,a){Lt?bR():_t&&BR(),R7(e,a)||_7(e,t)}function $i(e){_t&&Eh(),te(s.bracketL)?(h.tokens[h.tokens.length-1].
contextId=e,Da(),oe(s.bracketR),h.tokens[h.tokens.length-1].contextId=e):(z(s.num)||z(s.string)||z(s.bigint)||z(s.decimal)?an():Ah(),h.tokens[h.tokens.length-1].identifierRole=Ve.ObjectKey,h.tokens[h.tokens.length-1].contextId=e)}function _h(e,t){
let a=Vi();h.scopeDepth++;let o=h.tokens.length;qs(t,a),Ay(e,a);let n=h.tokens.length;h.scopes.push(new pr(o,n,!0)),h.scopeDepth--}function Nc(e){Ki(!0);let t=h.tokens.length;h.scopes.push(new pr(e,t,!0)),h.scopeDepth--}function Ay(e,t=0){Lt?
iR(e,t):_t?PR(t):Ki(!1,t)}function Ki(e,t=0){e&&!z(s.braceL)?Da():Vs(!0,t)}function DR(e,t=!1){let a=!0;for(;!te(e)&&!h.error;){if(a)a=!1;else if(oe(s.comma),te(e))break;MR(t)}}function MR(e){e&&z(s.comma)||(z(s.ellipsis)?(sy(),Ty()):z(s.question)?
re():Da(!1,!0))}function Qe(){re(),h.tokens[h.tokens.length-1].type=s.name}function D7(){Mc()}function M7(){re(),!z(s.semi)&&!Lo()&&(te(s.star),Da())}function P7(){fa(V._module),oe(s.braceL),Pc(s.braceR)}function O7(e){return(e.type===s.name||!!(e.type&s.IS_KEYWORD))&&e.contextualKeyword!==V._from}function ts(e){let t=dt(0);oe(e||s.colon),hr(),ct(t)}function HR(){oe(s.modulo),fa(V._checks),te(s.parenL)&&(Ma(),oe(s.parenR))}function Ey(){let e=dt(
0);oe(s.colon),z(s.modulo)?HR():(hr(),z(s.modulo)&&HR()),ct(e)}function N7(){re(),Dy(!0)}function B7(){re(),Qe(),z(s.lessThan)&&on(),oe(s.parenL),_y(),oe(s.parenR),Ey(),Qt()}function Ry(){z(s._class)?N7():z(s._function)?B7():z(s._var)?z7():
wa(V._module)?te(s.dot)?U7():F7():He(V._type)?H7():He(V._opaque)?V7():He(V._interface)?j7():z(s._export)?q7():rt()}function z7(){re(),XR(),Qt()}function F7(){for(z(s.string)?an():Qe(),oe(s.braceL);!z(s.braceR)&&!h.error;)z(s._import)?(re(),
Fy()):rt();oe(s.braceR)}function q7(){oe(s._export),te(s._default)?z(s._function)||z(s._class)?Ry():(hr(),Qt()):z(s._var)||z(s._function)||z(s._class)||He(V._opaque)?Ry():z(s.star)||z(s.braceL)||He(V._interface)||He(V._type)||He(V._opaque)?
zy():rt()}function U7(){fa(V._exports),Hs(),Qt()}function H7(){re(),Py()}function V7(){re(),Oy(!0)}function j7(){re(),Dy()}function Dy(e=!1){if(Bh(),z(s.lessThan)&&on(),te(s._extends))do Mh();while(!e&&te(s.comma));if(He(V._mixins)){re();do
Mh();while(te(s.comma))}if(He(V._implements)){re();do Mh();while(te(s.comma))}Ph(e,!1,e)}function Mh(){GR(!1),z(s.lessThan)&&Xi()}function My(){Dy()}function Bh(){Qe()}function Py(){Bh(),z(s.lessThan)&&on(),ts(s.eq),Qt()}function Oy(e){fa(V.
_type),Bh(),z(s.lessThan)&&on(),z(s.colon)&&ts(s.colon),e||ts(s.eq),Qt()}function G7(){Eh(),XR(),te(s.eq)&&hr()}function on(){let e=dt(0);z(s.lessThan)||z(s.typeParameterStart)?re():rt();do G7(),z(s.greaterThan)||oe(s.comma);while(!z(s.greaterThan)&&
!h.error);oe(s.greaterThan),ct(e)}function Xi(){let e=dt(0);for(oe(s.lessThan);!z(s.greaterThan)&&!h.error;)hr(),z(s.greaterThan)||oe(s.comma);oe(s.greaterThan),ct(e)}function $7(){if(fa(V._interface),te(s._extends))do Mh();while(te(s.comma));
Ph(!1,!1,!1)}function Ny(){z(s.num)||z(s.string)?an():Qe()}function K7(){Jt()===s.colon?(Ny(),ts()):hr(),oe(s.bracketR),ts()}function X7(){Ny(),oe(s.bracketR),oe(s.bracketR),z(s.lessThan)||z(s.parenL)?By():(te(s.question),ts())}function By(){
for(z(s.lessThan)&&on(),oe(s.parenL);!z(s.parenR)&&!z(s.ellipsis)&&!h.error;)Oh(),z(s.parenR)||oe(s.comma);te(s.ellipsis)&&Oh(),oe(s.parenR),ts()}function W7(){By()}function Ph(e,t,a){let o;for(t&&z(s.braceBarL)?(oe(s.braceBarL),o=s.braceBarR):
(oe(s.braceL),o=s.braceR);!z(o)&&!h.error;){if(a&&He(V._proto)){let r=Jt();r!==s.colon&&r!==s.question&&(re(),e=!1)}if(e&&He(V._static)){let r=Jt();r!==s.colon&&r!==s.question&&re()}if(Eh(),te(s.bracketL))te(s.bracketL)?X7():K7();else if(z(
s.parenL)||z(s.lessThan))W7();else{if(He(V._get)||He(V._set)){let r=Jt();(r===s.name||r===s.string||r===s.num)&&re()}Y7()}Z7()}oe(o)}function Y7(){if(z(s.ellipsis)){if(oe(s.ellipsis),te(s.comma)||te(s.semi),z(s.braceR))return;hr()}else Ny(),
z(s.lessThan)||z(s.parenL)?By():(te(s.question),ts())}function Z7(){!te(s.semi)&&!te(s.comma)&&!z(s.braceR)&&!z(s.braceBarR)&&rt()}function GR(e){for(e||Qe();te(s.dot);)Qe()}function Q7(){GR(!0),z(s.lessThan)&&Xi()}function J7(){oe(s._typeof),
$R()}function ez(){for(oe(s.bracketL);h.pos<ke.length&&!z(s.bracketR)&&(hr(),!z(s.bracketR));)oe(s.comma);oe(s.bracketR)}function Oh(){let e=Jt();e===s.colon||e===s.question?(Qe(),te(s.question),ts()):hr()}function _y(){for(;!z(s.parenR)&&!z(
s.ellipsis)&&!h.error;)Oh(),z(s.parenR)||oe(s.comma);te(s.ellipsis)&&Oh()}function $R(){let e=!1,t=h.noAnonFunctionType;switch(h.type){case s.name:{if(He(V._interface)){$7();return}Qe(),Q7();return}case s.braceL:Ph(!1,!1,!1);return;case s.braceBarL:
Ph(!1,!0,!1);return;case s.bracketL:ez();return;case s.lessThan:on(),oe(s.parenL),_y(),oe(s.parenR),oe(s.arrow),hr();return;case s.parenL:if(re(),!z(s.parenR)&&!z(s.ellipsis))if(z(s.name)){let a=Jt();e=a!==s.question&&a!==s.colon}else e=!0;
if(e)if(h.noAnonFunctionType=!1,hr(),h.noAnonFunctionType=t,h.noAnonFunctionType||!(z(s.comma)||z(s.parenR)&&Jt()===s.arrow)){oe(s.parenR);return}else te(s.comma);_y(),oe(s.parenR),oe(s.arrow),hr();return;case s.minus:re(),Gl();return;case s.
string:case s.num:case s._true:case s._false:case s._null:case s._this:case s._void:case s.star:re();return;default:if(h.type===s._typeof){J7();return}else if(h.type&s.IS_KEYWORD){re(),h.tokens[h.tokens.length-1].type=s.name;return}}rt()}function tz(){
for($R();!Lo()&&(z(s.bracketL)||z(s.questionDot));)te(s.questionDot),oe(s.bracketL),te(s.bracketR)||(hr(),oe(s.bracketR))}function KR(){te(s.question)?KR():tz()}function VR(){KR(),!h.noAnonFunctionType&&te(s.arrow)&&hr()}function jR(){for(te(
s.bitwiseAND),VR();te(s.bitwiseAND);)VR()}function az(){for(te(s.bitwiseOR),jR();te(s.bitwiseOR);)jR()}function hr(){az()}function Hs(){ts()}function XR(){Qe(),z(s.colon)&&Hs()}function Eh(){(z(s.plus)||z(s.minus))&&(re(),h.tokens[h.tokens.
length-1].isType=!0)}function PR(e){z(s.colon)&&Ey(),Ki(!1,e)}function OR(e,t,a){if(z(s.questionDot)&&Jt()===s.lessThan){if(t){a.stop=!0;return}re(),Xi(),oe(s.parenL),Sn();return}else if(!t&&z(s.lessThan)){let o=h.snapshot();if(Xi(),oe(s.parenL),
Sn(),h.error)h.restoreFromSnapshot(o);else return}Nd(e,t,a)}function NR(){if(z(s.lessThan)){let e=h.snapshot();Xi(),h.error&&h.restoreFromSnapshot(e)}}function WR(){if(z(s.name)&&h.contextualKeyword===V._interface){let e=dt(0);return re(),My(),
ct(e),!0}else if(He(V._enum))return i_(),!0;return!1}function YR(){return He(V._enum)?(i_(),!0):!1}function ZR(e){if(e===V._declare){if(z(s._class)||z(s.name)||z(s._function)||z(s._var)||z(s._export)){let t=dt(1);Ry(),ct(t)}}else if(z(s.name)){
if(e===V._interface){let t=dt(1);My(),ct(t)}else if(e===V._type){let t=dt(1);Py(),ct(t)}else if(e===V._opaque){let t=dt(1);Oy(!1),ct(t)}}Qt()}function QR(){return He(V._type)||He(V._interface)||He(V._opaque)||He(V._enum)}function JR(){return z(
s.name)&&(h.contextualKeyword===V._type||h.contextualKeyword===V._interface||h.contextualKeyword===V._opaque||h.contextualKeyword===V._enum)}function e_(){if(He(V._type)){let e=dt(1);re(),z(s.braceL)?(zh(),Bc()):Py(),ct(e)}else if(He(V._opaque)){
let e=dt(1);re(),Oy(!1),ct(e)}else if(He(V._interface)){let e=dt(1);re(),My(),ct(e)}else Zo(!0)}function t_(){return z(s.star)||He(V._type)&&Jt()===s.star}function a_(){if(wa(V._type)){let e=dt(2);Nh(),ct(e)}else Nh()}function o_(e){if(e&&z(
s.lessThan)&&Xi(),He(V._implements)){let t=dt(0);re(),h.tokens[h.tokens.length-1].type=s._implements;do Bh(),z(s.lessThan)&&Xi();while(te(s.comma));ct(t)}}function BR(){z(s.lessThan)&&(on(),z(s.parenL)||rt())}function KA(){let e=dt(0);te(s.
question),z(s.colon)&&Hs(),ct(e)}function r_(){if(z(s._typeof)||He(V._type)){let e=Bs();(O7(e)||e.type===s.braceL||e.type===s.star)&&re()}}function n_(){let e=h.contextualKeyword===V._type||h.type===s._typeof;e?re():Qe(),He(V._as)&&!Tc(V._as)?
(Qe(),e&&!z(s.name)&&!(h.type&s.IS_KEYWORD)||Qe()):(e&&(z(s.name)||h.type&s.IS_KEYWORD)&&Qe(),wa(V._as)&&Qe())}function s_(){if(z(s.lessThan)){let e=dt(0);on(),ct(e)}}function l_(){z(s.colon)&&Hs()}function zR(){if(z(s.colon)){let e=h.noAnonFunctionType;
h.noAnonFunctionType=!0,Hs(),h.noAnonFunctionType=e}}function FR(e,t){if(z(s.lessThan)){let a=h.snapshot(),o=tn(e,t);if(h.error)h.restoreFromSnapshot(a),h.type=s.typeParameterStart;else return o;let r=dt(0);if(on(),ct(r),o=tn(e,t),o)return!0;
rt()}return tn(e,t)}function qR(){if(z(s.colon)){let e=dt(0),t=h.snapshot(),a=h.noAnonFunctionType;h.noAnonFunctionType=!0,Ey(),h.noAnonFunctionType=a,Lo()&&rt(),z(s.arrow)||rt(),h.error&&h.restoreFromSnapshot(t),ct(e)}return te(s.arrow)}function UR(e,t=!1){
if(h.tokens[h.tokens.length-1].contextualKeyword===V._async&&z(s.lessThan)){let a=h.snapshot();if(oz()&&!h.error)return;h.restoreFromSnapshot(a)}Ly(e,t)}function oz(){h.scopeDepth++;let e=h.tokens.length;return qs(),Rh()?(Nc(e),!0):!1}function i_(){
fa(V._enum),h.tokens[h.tokens.length-1].type=s._enum,Qe(),rz()}function rz(){wa(V._of)&&re(),oe(s.braceL),nz(),oe(s.braceR)}function nz(){for(;!z(s.braceR)&&!h.error&&!te(s.ellipsis);)sz(),z(s.braceR)||oe(s.comma)}function sz(){Qe(),te(s.eq)&&
re()}function d_(){if(Pc(s.eof),h.scopes.push(new pr(0,h.tokens.length,!0)),h.scopeDepth!==0)throw new Error(`Invalid scope depth at end of file: ${h.scopeDepth}`);return new qh(h.tokens,h.scopes)}function Zo(e){_t&&WR()||(z(s.at)&&Dh(),lz(e))}function lz(e){
if(Lt&&mR())return;let t=h.type;switch(t){case s._break:case s._continue:uz();return;case s._debugger:cz();return;case s._do:fz();return;case s._for:dz();return;case s._function:if(Jt()===s.dot)break;e||rt(),hz();return;case s._class:e||rt(),
Us(!0);return;case s._if:gz();return;case s._return:vz();return;case s._switch:xz();return;case s._throw:bz();return;case s._try:wz();return;case s._let:case s._const:e||rt();case s._var:Bd(t!==s._var);return;case s._while:kz();return;case s.
braceL:Vs();return;case s.semi:Sz();return;case s._export:case s._import:{let r=Jt();if(r===s.parenL||r===s.dot)break;re(),t===s._import?Fy():zy();return}case s.name:if(h.contextualKeyword===V._async){let r=h.start,n=h.snapshot();if(re(),z(
s._function)&&!Lo()){oe(s._function),Fs(r,!0);return}else h.restoreFromSnapshot(n)}else if(h.contextualKeyword===V._using&&!uh()&&Jt()===s.name){Bd(!0);return}else if(p_()){fa(V._await),Bd(!0);return}default:break}let a=h.tokens.length;Ma();
let o=null;if(h.tokens.length===a+1){let r=h.tokens[h.tokens.length-1];r.type===s.name&&(o=r.contextualKeyword)}if(o==null){Qt();return}te(s.colon)?Cz():Lz(o)}function p_(){if(!He(V._await))return!1;let e=h.snapshot();return re(),!He(V._using)||
uo()?(h.restoreFromSnapshot(e),!1):(re(),!z(s.name)||uo()?(h.restoreFromSnapshot(e),!1):(h.restoreFromSnapshot(e),!0))}function Dh(){for(;z(s.at);)m_()}function m_(){if(re(),te(s.parenL))Ma(),oe(s.parenR);else{for(Qe();te(s.dot);)Qe();iz()}}
function iz(){Lt?LR():xy()}function xy(){te(s.parenL)&&Sn()}function uz(){re(),en()||(Qe(),Qt())}function cz(){re(),Qt()}function fz(){re(),Zo(!1),oe(s._while),zd(),te(s.semi)}function dz(){h.scopeDepth++;let e=h.tokens.length;mz();let t=h.
tokens.length;h.scopes.push(new pr(e,t,!1)),h.scopeDepth--}function pz(){return!(!He(V._using)||Tc(V._of))}function mz(){re();let e=!1;if(He(V._await)&&(e=!0,re()),oe(s.parenL),z(s.semi)){e&&rt(),qy();return}let t=p_();if(t||z(s._var)||z(s.
_let)||z(s._const)||pz()){if(t&&fa(V._await),re(),h_(!0,h.type!==s._var),z(s._in)||He(V._of)){u_(e);return}qy();return}if(Ma(!0),z(s._in)||He(V._of)){u_(e);return}e&&rt(),qy()}function hz(){let e=h.start;re(),Fs(e,!0)}function gz(){re(),zd(),
Zo(!1),te(s._else)&&Zo(!1)}function vz(){re(),en()||(Ma(),Qt())}function xz(){re(),zd(),h.scopeDepth++;let e=h.tokens.length;for(oe(s.braceL);!z(s.braceR)&&!h.error;)if(z(s._case)||z(s._default)){let a=z(s._case);re(),a&&Ma(),oe(s.colon)}else
Zo(!0);re();let t=h.tokens.length;h.scopes.push(new pr(e,t,!1)),h.scopeDepth--}function bz(){re(),Ma(),Qt()}function yz(){_d(!0),Lt&&Gi()}function wz(){if(re(),Vs(),z(s._catch)){re();let e=null;if(z(s.parenL)&&(h.scopeDepth++,e=h.tokens.length,
oe(s.parenL),yz(),oe(s.parenR)),Vs(),e!=null){let t=h.tokens.length;h.scopes.push(new pr(e,t,!1)),h.scopeDepth--}}te(s._finally)&&Vs()}function Bd(e){re(),h_(!1,e),Qt()}function kz(){re(),zd(),Zo(!1)}function Sz(){re()}function Cz(){Zo(!0)}
function Lz(e){Lt?gR(e):_t?ZR(e):Qt()}function Vs(e=!1,t=0){let a=h.tokens.length;h.scopeDepth++,oe(s.braceL),t&&(h.tokens[h.tokens.length-1].contextId=t),Pc(s.braceR),t&&(h.tokens[h.tokens.length-1].contextId=t);let o=h.tokens.length;h.scopes.
push(new pr(a,o,e)),h.scopeDepth--}function Pc(e){for(;!te(e)&&!h.error;)Zo(!0)}function qy(){oe(s.semi),z(s.semi)||Ma(),oe(s.semi),z(s.parenR)||Ma(),oe(s.parenR),Zo(!1)}function u_(e){e?wa(V._of):re(),Ma(),oe(s.parenR),Zo(!1)}function h_(e,t){
for(;;){if(Iz(t),te(s.eq)){let a=h.tokens.length-1;Da(e),h.tokens[a].rhsEndIndex=h.tokens.length}if(!te(s.comma))break}}function Iz(e){_d(e),Lt?wR():_t&&l_()}function Fs(e,t,a=!1){z(s.star)&&re(),t&&!a&&!z(s.name)&&!z(s._yield)&&rt();let o=null;
z(s.name)&&(t||(o=h.tokens.length,h.scopeDepth++),kn(!1));let r=h.tokens.length;h.scopeDepth++,qs(),Ay(e);let n=h.tokens.length;h.scopes.push(new pr(r,n,!0)),h.scopeDepth--,o!==null&&(h.scopes.push(new pr(o,n,!0)),h.scopeDepth--)}function qs(e=!1,t=0){
Lt?yR():_t&&s_(),oe(s.parenL),t&&(h.tokens[h.tokens.length-1].contextId=t),Ed(s.parenR,!1,!1,e,t),t&&(h.tokens[h.tokens.length-1].contextId=t)}function Us(e,t=!1){let a=Vi();re(),h.tokens[h.tokens.length-1].contextId=a,h.tokens[h.tokens.length-
1].isExpression=!e;let o=null;e||(o=h.tokens.length,h.scopeDepth++),_z(e,t),Ez();let r=h.tokens.length;if(Tz(a),!h.error&&(h.tokens[r].contextId=a,h.tokens[h.tokens.length-1].contextId=a,o!==null)){let n=h.tokens.length;h.scopes.push(new pr(
o,n,!1)),h.scopeDepth--}}function g_(){return z(s.eq)||z(s.semi)||z(s.braceR)||z(s.bang)||z(s.colon)}function v_(){return z(s.parenL)||z(s.lessThan)}function Tz(e){for(oe(s.braceL);!te(s.braceR)&&!h.error;){if(te(s.semi))continue;if(z(s.at)){
m_();continue}let t=h.start;Az(t,e)}}function Az(e,t){Lt&&Dd([V._declare,V._public,V._protected,V._private,V._override]);let a=!1;if(z(s.name)&&h.contextualKeyword===V._static){if(Qe(),v_()){qd(e,!1);return}else if(g_()){Fh();return}if(h.tokens[h.
tokens.length-1].type=s._static,a=!0,z(s.braceL)){h.tokens[h.tokens.length-1].contextId=t,Vs();return}}Rz(e,a,t)}function Rz(e,t,a){if(Lt&&hR(t))return;if(te(s.star)){Fd(a),qd(e,!1);return}Fd(a);let o=!1,r=h.tokens[h.tokens.length-1];r.contextualKeyword===
V._constructor&&(o=!0),c_(),v_()?qd(e,o):g_()?Fh():r.contextualKeyword===V._async&&!en()?(h.tokens[h.tokens.length-1].type=s._async,z(s.star)&&re(),Fd(a),c_(),qd(e,!1)):(r.contextualKeyword===V._get||r.contextualKeyword===V._set)&&!(en()&&z(
s.star))?(r.contextualKeyword===V._get?h.tokens[h.tokens.length-1].type=s._get:h.tokens[h.tokens.length-1].type=s._set,Fd(a),qd(e,!1)):r.contextualKeyword===V._accessor&&!en()?(Fd(a),Fh()):en()?Fh():rt()}function qd(e,t){Lt?$l():_t&&z(s.lessThan)&&
on(),_h(e,t)}function Fd(e){$i(e)}function c_(){if(Lt){let e=dt(0);te(s.question),ct(e)}}function Fh(){if(Lt?(dh(s.bang),Gi()):_t&&z(s.colon)&&Hs(),z(s.eq)){let e=h.tokens.length;re(),Da(),h.tokens[e].rhsEndIndex=h.tokens.length}Qt()}function _z(e,t=!1){
Lt&&(!e||t)&&He(V._implements)||(z(s.name)&&kn(!0),Lt?$l():_t&&z(s.lessThan)&&on())}function Ez(){let e=!1;te(s._extends)?(Sy(),e=!0):e=!1,Lt?xR(e):_t&&o_(e)}function zy(){let e=h.tokens.length-1;Lt&&cR()||(Oz()?Nz():Pz()?(Qe(),z(s.comma)&&
Jt()===s.star?(oe(s.comma),oe(s.star),fa(V._as),Qe()):x_(),Bc()):te(s._default)?Dz():zz()?Mz():(zh(),Bc()),h.tokens[e].rhsEndIndex=h.tokens.length)}function Dz(){if(Lt&&pR()||_t&&YR())return;let e=h.start;te(s._function)?Fs(e,!0,!0):He(V._async)&&
Jt()===s._function?(wa(V._async),te(s._function),Fs(e,!0,!0)):z(s._class)?Us(!0,!0):z(s.at)?(Dh(),Us(!0,!0)):(Da(),Qt())}function Mz(){Lt?vR():_t?e_():Zo(!0)}function Pz(){if(Lt&&gy())return!1;if(_t&&JR())return!1;if(z(s.name))return h.contextualKeyword!==
V._async;if(!z(s._default))return!1;let e=wd(),t=Bs(),a=t.type===s.name&&t.contextualKeyword===V._from;if(t.type===s.comma)return!0;if(a){let o=ke.charCodeAt(zb(e+4));return o===K.quotationMark||o===K.apostrophe}return!1}function x_(){te(s.
comma)&&zh()}function Bc(){wa(V._from)&&(an(),b_()),Qt()}function Oz(){return _t?t_():z(s.star)}function Nz(){_t?a_():Nh()}function Nh(){oe(s.star),He(V._as)?Bz():Bc()}function Bz(){re(),h.tokens[h.tokens.length-1].type=s._as,Qe(),x_(),Bc()}
function zz(){return Lt&&gy()||_t&&QR()||h.type===s._var||h.type===s._const||h.type===s._let||h.type===s._function||h.type===s._class||He(V._async)||z(s.at)}function zh(){let e=!0;for(oe(s.braceL);!te(s.braceR)&&!h.error;){if(e)e=!1;else if(oe(
s.comma),te(s.braceR))break;Fz()}}function Fz(){if(Lt){dR();return}Qe(),h.tokens[h.tokens.length-1].identifierRole=Ve.ExportAccess,wa(V._as)&&Qe()}function qz(){let e=h.snapshot();return fa(V._module),wa(V._from)?He(V._from)?(h.restoreFromSnapshot(
e),!0):(h.restoreFromSnapshot(e),!1):z(s.comma)?(h.restoreFromSnapshot(e),!1):(h.restoreFromSnapshot(e),!0)}function Uz(){He(V._module)&&qz()&&re()}function Fy(){if(Lt&&z(s.name)&&Jt()===s.eq){Ch();return}if(Lt&&He(V._type)){let e=Bs();if(e.
type===s.name&&e.contextualKeyword!==V._from){if(fa(V._type),Jt()===s.eq){Ch();return}}else(e.type===s.star||e.type===s.braceL)&&fa(V._type)}z(s.string)?an():(Uz(),Vz(),fa(V._from),an()),b_(),Qt()}function Hz(){return z(s.name)}function f_(){
Rc()}function Vz(){_t&&r_();let e=!0;if(!(Hz()&&(f_(),!te(s.comma)))){if(z(s.star)){re(),fa(V._as),f_();return}for(oe(s.braceL);!te(s.braceR)&&!h.error;){if(e)e=!1;else if(te(s.colon)&&rt("ES2015 named imports do not destructure. Use anothe\
r statement for destructuring after the import."),oe(s.comma),te(s.braceR))break;jz()}}}function jz(){if(Lt){fR();return}if(_t){n_();return}Rc(),He(V._as)&&(h.tokens[h.tokens.length-1].identifierRole=Ve.ImportAccess,re(),Rc())}function b_(){
(z(s._with)||He(V._assert)&&!uo())&&(re(),Md(!1,!1))}function y_(){return h.pos===0&&ke.charCodeAt(0)===K.numberSign&&ke.charCodeAt(1)===K.exclamationMark&&Ub(2),qb(),d_()}var qh=class{constructor(t,a){this.tokens=t,this.scopes=a}};function w_(e,t,a,o){if(o&&a)throw new Error("Cannot combine flow and typescript plugins.");oA(e,t,a,o);let r=y_();if(h.error)throw aA(h.error);return r}function Uy(e){let t=e.currentIndex(),a=0,o=e.currentToken();do{let r=e.tokens[t];if(r.isOptionalChainStart&&a++,r.isOptionalChainEnd&&a--,a+=r.numNullishCoalesceStarts,a-=r.numNullishCoalesceEnds,r.contextualKeyword===V._await&&r.identifierRole==
null&&r.scopeDepth===o.scopeDepth)return!0;t+=1}while(a>0&&t<e.tokens.length);return!1}var Ud=class e{__init(){this.resultCode=""}__init2(){this.resultMappings=new Array(this.tokens.length)}__init3(){this.tokenIndex=0}constructor(t,a,o,r,n){this.code=t,this.tokens=a,this.isFlowEnabled=o,this.disableESTransforms=r,this.helperManager=
n,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this)}snapshot(){return{resultCode:this.resultCode,tokenIndex:this.tokenIndex}}restoreToSnapshot(t){this.resultCode=t.resultCode,this.tokenIndex=t.tokenIndex}dangerouslyGetAndRemoveCodeSinceSnapshot(t){
let a=this.resultCode.slice(t.resultCode.length);return this.resultCode=t.resultCode,a}reset(){this.resultCode="",this.resultMappings=new Array(this.tokens.length),this.tokenIndex=0}matchesContextualAtIndex(t,a){return this.matches1AtIndex(
t,s.name)&&this.tokens[t].contextualKeyword===a}identifierNameAtIndex(t){return this.identifierNameForToken(this.tokens[t])}identifierNameAtRelativeIndex(t){return this.identifierNameForToken(this.tokenAtRelativeIndex(t))}identifierName(){return this.
identifierNameForToken(this.currentToken())}identifierNameForToken(t){return this.code.slice(t.start,t.end)}rawCodeForToken(t){return this.code.slice(t.start,t.end)}stringValueAtIndex(t){return this.stringValueForToken(this.tokens[t])}stringValue(){
return this.stringValueForToken(this.currentToken())}stringValueForToken(t){return this.code.slice(t.start+1,t.end-1)}matches1AtIndex(t,a){return this.tokens[t].type===a}matches2AtIndex(t,a,o){return this.tokens[t].type===a&&this.tokens[t+1].
type===o}matches3AtIndex(t,a,o,r){return this.tokens[t].type===a&&this.tokens[t+1].type===o&&this.tokens[t+2].type===r}matches1(t){return this.tokens[this.tokenIndex].type===t}matches2(t,a){return this.tokens[this.tokenIndex].type===t&&this.
tokens[this.tokenIndex+1].type===a}matches3(t,a,o){return this.tokens[this.tokenIndex].type===t&&this.tokens[this.tokenIndex+1].type===a&&this.tokens[this.tokenIndex+2].type===o}matches4(t,a,o,r){return this.tokens[this.tokenIndex].type===t&&
this.tokens[this.tokenIndex+1].type===a&&this.tokens[this.tokenIndex+2].type===o&&this.tokens[this.tokenIndex+3].type===r}matches5(t,a,o,r,n){return this.tokens[this.tokenIndex].type===t&&this.tokens[this.tokenIndex+1].type===a&&this.tokens[this.
tokenIndex+2].type===o&&this.tokens[this.tokenIndex+3].type===r&&this.tokens[this.tokenIndex+4].type===n}matchesContextual(t){return this.matchesContextualAtIndex(this.tokenIndex,t)}matchesContextIdAndLabel(t,a){return this.matches1(t)&&this.
currentToken().contextId===a}previousWhitespaceAndComments(){let t=this.code.slice(this.tokenIndex>0?this.tokens[this.tokenIndex-1].end:0,this.tokenIndex<this.tokens.length?this.tokens[this.tokenIndex].start:this.code.length);return this.isFlowEnabled&&
(t=t.replace(/@flow/g,"")),t}replaceToken(t){this.resultCode+=this.previousWhitespaceAndComments(),this.appendTokenPrefix(),this.resultMappings[this.tokenIndex]=this.resultCode.length,this.resultCode+=t,this.appendTokenSuffix(),this.tokenIndex++}replaceTokenTrimmingLeftWhitespace(t){
this.resultCode+=this.previousWhitespaceAndComments().replace(/[^\r\n]/g,""),this.appendTokenPrefix(),this.resultMappings[this.tokenIndex]=this.resultCode.length,this.resultCode+=t,this.appendTokenSuffix(),this.tokenIndex++}removeInitialToken(){
this.replaceToken("")}removeToken(){this.replaceTokenTrimmingLeftWhitespace("")}removeBalancedCode(){let t=0;for(;!this.isAtEnd();){if(this.matches1(s.braceL))t++;else if(this.matches1(s.braceR)){if(t===0)return;t--}this.removeToken()}}copyExpectedToken(t){
if(this.tokens[this.tokenIndex].type!==t)throw new Error(`Expected token ${t}`);this.copyToken()}copyToken(){this.resultCode+=this.previousWhitespaceAndComments(),this.appendTokenPrefix(),this.resultMappings[this.tokenIndex]=this.resultCode.
length,this.resultCode+=this.code.slice(this.tokens[this.tokenIndex].start,this.tokens[this.tokenIndex].end),this.appendTokenSuffix(),this.tokenIndex++}copyTokenWithPrefix(t){this.resultCode+=this.previousWhitespaceAndComments(),this.appendTokenPrefix(),
this.resultCode+=t,this.resultMappings[this.tokenIndex]=this.resultCode.length,this.resultCode+=this.code.slice(this.tokens[this.tokenIndex].start,this.tokens[this.tokenIndex].end),this.appendTokenSuffix(),this.tokenIndex++}appendTokenPrefix(){
let t=this.currentToken();if((t.numNullishCoalesceStarts||t.isOptionalChainStart)&&(t.isAsyncOperation=Uy(this)),!this.disableESTransforms){if(t.numNullishCoalesceStarts)for(let a=0;a<t.numNullishCoalesceStarts;a++)t.isAsyncOperation?(this.
resultCode+="await ",this.resultCode+=this.helperManager.getHelperName("asyncNullishCoalesce")):this.resultCode+=this.helperManager.getHelperName("nullishCoalesce"),this.resultCode+="(";t.isOptionalChainStart&&(t.isAsyncOperation&&(this.resultCode+=
"await "),this.tokenIndex>0&&this.tokenAtRelativeIndex(-1).type===s._delete?t.isAsyncOperation?this.resultCode+=this.helperManager.getHelperName("asyncOptionalChainDelete"):this.resultCode+=this.helperManager.getHelperName("optionalChainDel\
ete"):t.isAsyncOperation?this.resultCode+=this.helperManager.getHelperName("asyncOptionalChain"):this.resultCode+=this.helperManager.getHelperName("optionalChain"),this.resultCode+="([")}}appendTokenSuffix(){let t=this.currentToken();if(t.isOptionalChainEnd&&
!this.disableESTransforms&&(this.resultCode+="])"),t.numNullishCoalesceEnds&&!this.disableESTransforms)for(let a=0;a<t.numNullishCoalesceEnds;a++)this.resultCode+="))"}appendCode(t){this.resultCode+=t}currentToken(){return this.tokens[this.
tokenIndex]}currentTokenCode(){let t=this.currentToken();return this.code.slice(t.start,t.end)}tokenAtRelativeIndex(t){return this.tokens[this.tokenIndex+t]}currentIndex(){return this.tokenIndex}nextToken(){if(this.tokenIndex===this.tokens.
length)throw new Error("Unexpectedly reached end of input.");this.tokenIndex++}previousToken(){this.tokenIndex--}finish(){if(this.tokenIndex!==this.tokens.length)throw new Error("Tried to finish processing tokens before reaching the end.");
return this.resultCode+=this.previousWhitespaceAndComments(),{code:this.resultCode,mappings:this.resultMappings}}isAtEnd(){return this.tokenIndex===this.tokens.length}};function Vy(e,t,a,o){let r=t.snapshot(),n=Gz(t),i=[],c=[],p=[],m=null,k=[],b=[],w=t.currentToken().contextId;if(w==null)throw new Error("Expected non-null class context ID on class open-brace.");for(t.nextToken();!t.matchesContextIdAndLabel(
s.braceR,w);)if(t.matchesContextual(V._constructor)&&!t.currentToken().isType)({constructorInitializerStatements:i,constructorInsertPos:m}=k_(t));else if(t.matches1(s.semi))o||b.push({start:t.currentIndex(),end:t.currentIndex()+1}),t.nextToken();else if(t.
currentToken().isType)t.nextToken();else{let S=t.currentIndex(),O=!1,H=!1,B=!1;for(;Uh(t.currentToken());)t.matches1(s._static)&&(O=!0),t.matches1(s.hash)&&(H=!0),(t.matches1(s._declare)||t.matches1(s._abstract))&&(B=!0),t.nextToken();if(O&&
t.matches1(s.braceL)){Hy(t,w);continue}if(H){Hy(t,w);continue}if(t.matchesContextual(V._constructor)&&!t.currentToken().isType){({constructorInitializerStatements:i,constructorInsertPos:m}=k_(t));continue}let L=t.currentIndex();if($z(t),t.matches1(
s.lessThan)||t.matches1(s.parenL)){Hy(t,w);continue}for(;t.currentToken().isType;)t.nextToken();if(t.matches1(s.eq)){let T=t.currentIndex(),E=t.currentToken().rhsEndIndex;if(E==null)throw new Error("Expected rhsEndIndex on class field assig\
nment.");for(t.nextToken();t.currentIndex()<E;)e.processToken();let q;O?(q=a.claimFreeName("__initStatic"),p.push(q)):(q=a.claimFreeName("__init"),c.push(q)),k.push({initializerName:q,equalsIndex:T,start:L,end:t.currentIndex()})}else(!o||B)&&
b.push({start:S,end:t.currentIndex()})}return t.restoreToSnapshot(r),o?{headerInfo:n,constructorInitializerStatements:i,instanceInitializerNames:[],staticInitializerNames:[],constructorInsertPos:m,fields:[],rangesToRemove:b}:{headerInfo:n,constructorInitializerStatements:i,
instanceInitializerNames:c,staticInitializerNames:p,constructorInsertPos:m,fields:k,rangesToRemove:b}}function Hy(e,t){for(e.nextToken();e.currentToken().contextId!==t;)e.nextToken();for(;Uh(e.tokenAtRelativeIndex(-1));)e.previousToken()}function Gz(e){
let t=e.currentToken(),a=t.contextId;if(a==null)throw new Error("Expected context ID on class token.");let o=t.isExpression;if(o==null)throw new Error("Expected isExpression on class token.");let r=null,n=!1;for(e.nextToken(),e.matches1(s.name)&&
(r=e.identifierName());!e.matchesContextIdAndLabel(s.braceL,a);)e.matches1(s._extends)&&!e.currentToken().isType&&(n=!0),e.nextToken();return{isExpression:o,className:r,hasSuperclass:n}}function k_(e){let t=[];e.nextToken();let a=e.currentToken().
contextId;if(a==null)throw new Error("Expected context ID on open-paren starting constructor params.");for(;!e.matchesContextIdAndLabel(s.parenR,a);)if(e.currentToken().contextId===a){if(e.nextToken(),Uh(e.currentToken())){for(e.nextToken();Uh(
e.currentToken());)e.nextToken();let n=e.currentToken();if(n.type!==s.name)throw new Error("Expected identifier after access modifiers in constructor arg.");let i=e.identifierNameForToken(n);t.push(`this.${i} = ${i}`)}}else e.nextToken();for(e.
nextToken();e.currentToken().isType;)e.nextToken();let o=e.currentIndex(),r=!1;for(;!e.matchesContextIdAndLabel(s.braceR,a);){if(!r&&e.matches2(s._super,s.parenL)){e.nextToken();let n=e.currentToken().contextId;if(n==null)throw new Error("E\
xpected a context ID on the super call");for(;!e.matchesContextIdAndLabel(s.parenR,n);)e.nextToken();o=e.currentIndex(),r=!0}e.nextToken()}return e.nextToken(),{constructorInitializerStatements:t,constructorInsertPos:o}}function Uh(e){return[
s._async,s._get,s._set,s.plus,s.minus,s._readonly,s._static,s._public,s._private,s._protected,s._override,s._abstract,s.star,s._declare,s.hash].includes(e.type)}function $z(e){if(e.matches1(s.bracketL)){let a=e.currentToken().contextId;if(a==
null)throw new Error("Expected class context ID on computed name open bracket.");for(;!e.matchesContextIdAndLabel(s.bracketR,a);)e.nextToken();e.nextToken()}else e.nextToken()}function Hd(e){if(e.removeInitialToken(),e.removeToken(),e.removeToken(),e.removeToken(),e.matches1(s.parenL))e.removeToken(),e.removeToken(),e.removeToken();else for(;e.matches1(s.dot);)e.removeToken(),e.removeToken()}var Hh={typeDeclarations:new Set,valueDeclarations:new Set};function Vd(e){let t=new Set,a=new Set;for(let o=0;o<e.tokens.length;o++){let r=e.tokens[o];r.type===s.name&&fh(r)&&(r.isType?t.add(e.identifierNameForToken(r)):a.add(e.identifierNameForToken(
r)))}return{typeDeclarations:t,valueDeclarations:a}}function jd(e){let t=e.currentIndex();for(;!e.matches1AtIndex(t,s.braceR);)t++;return e.matchesContextualAtIndex(t+1,V._from)&&e.matches1AtIndex(t+2,s.string)}function js(e){(e.matches2(s._with,s.braceL)||e.matches2(s.name,s.braceL)&&e.matchesContextual(V._assert))&&(e.removeToken(),e.removeToken(),e.removeBalancedCode(),e.removeToken())}function Gd(e,t,a,o){if(!e||t)return!1;let r=a.currentToken();if(r.rhsEndIndex==null)throw new Error("Expected non-null rhsEndIndex on export token.");let n=r.rhsEndIndex-a.currentIndex();if(n!==3&&!(n===4&&a.matches1AtIndex(r.rhsEndIndex-1,
s.semi)))return!1;let i=a.tokenAtRelativeIndex(2);if(i.type!==s.name)return!1;let c=a.identifierNameForToken(i);return o.typeDeclarations.has(c)&&!o.valueDeclarations.has(c)}var $d=class e extends pa{__init(){this.hadExport=!1}__init2(){this.hadNamedExport=!1}__init3(){this.hadDefaultExport=!1}constructor(t,a,o,r,n,i,c,p,m,k,b,w){super(),this.rootTransformer=t,this.tokens=a,this.importProcessor=o,this.nameManager=
r,this.helperManager=n,this.reactHotLoaderTransformer=i,this.enableLegacyBabel5ModuleInterop=c,this.enableLegacyTypeScriptModuleInterop=p,this.isTypeScriptTransformEnabled=m,this.isFlowTransformEnabled=k,this.preserveDynamicImport=b,this.keepUnusedImports=
w,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this),this.declarationInfo=m?Vd(a):Hh}getPrefixCode(){let t="";return this.hadExport&&(t+='Object.defineProperty(exports, "__esModule", {value: true});'),
t}getSuffixCode(){return this.enableLegacyBabel5ModuleInterop&&this.hadDefaultExport&&!this.hadNamedExport?`
module.exports = exports.default;
`:""}process(){return this.tokens.matches3(s._import,s.name,s.eq)?this.processImportEquals():this.tokens.matches1(s._import)?(this.processImport(),!0):this.tokens.matches2(s._export,s.eq)?(this.tokens.replaceToken("module.exports"),!0):this.
tokens.matches1(s._export)&&!this.tokens.currentToken().isType?(this.hadExport=!0,this.processExport()):this.tokens.matches2(s.name,s.postIncDec)&&this.processPostIncDec()?!0:this.tokens.matches1(s.name)||this.tokens.matches1(s.jsxName)?this.
processIdentifier():this.tokens.matches1(s.eq)?this.processAssignment():this.tokens.matches1(s.assign)?this.processComplexAssignment():this.tokens.matches1(s.preIncDec)?this.processPreIncDec():!1}processImportEquals(){let t=this.tokens.identifierNameAtIndex(
this.tokens.currentIndex()+1);return this.importProcessor.shouldAutomaticallyElideImportedName(t)?Hd(this.tokens):this.tokens.replaceToken("const"),!0}processImport(){if(this.tokens.matches2(s._import,s.parenL)){if(this.preserveDynamicImport){
this.tokens.copyToken();return}let a=this.enableLegacyTypeScriptModuleInterop?"":`${this.helperManager.getHelperName("interopRequireWildcard")}(`;this.tokens.replaceToken(`Promise.resolve().then(() => ${a}require`);let o=this.tokens.currentToken().
contextId;if(o==null)throw new Error("Expected context ID on dynamic import invocation.");for(this.tokens.copyToken();!this.tokens.matchesContextIdAndLabel(s.parenR,o);)this.rootTransformer.processToken();this.tokens.replaceToken(a?")))":")\
)");return}if(this.removeImportAndDetectIfShouldElide())this.tokens.removeToken();else{let a=this.tokens.stringValue();this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(a)),this.tokens.appendCode(this.importProcessor.
claimImportCode(a))}js(this.tokens),this.tokens.matches1(s.semi)&&this.tokens.removeToken()}removeImportAndDetectIfShouldElide(){if(this.tokens.removeInitialToken(),this.tokens.matchesContextual(V._type)&&!this.tokens.matches1AtIndex(this.tokens.
currentIndex()+1,s.comma)&&!this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,V._from))return this.removeRemainingImport(),!0;if(this.tokens.matches1(s.name)||this.tokens.matches1(s.star))return this.removeRemainingImport(),
!1;if(this.tokens.matches1(s.string))return!1;let t=!1,a=!1;for(;!this.tokens.matches1(s.string);)(!t&&this.tokens.matches1(s.braceL)||this.tokens.matches1(s.comma))&&(this.tokens.removeToken(),this.tokens.matches1(s.braceR)||(a=!0),(this.tokens.
matches2(s.name,s.comma)||this.tokens.matches2(s.name,s.braceR)||this.tokens.matches4(s.name,s.name,s.name,s.comma)||this.tokens.matches4(s.name,s.name,s.name,s.braceR))&&(t=!0)),this.tokens.removeToken();return this.keepUnusedImports?!1:this.
isTypeScriptTransformEnabled?!t:this.isFlowTransformEnabled?a&&!t:!1}removeRemainingImport(){for(;!this.tokens.matches1(s.string);)this.tokens.removeToken()}processIdentifier(){let t=this.tokens.currentToken();if(t.shadowsGlobal)return!1;if(t.
identifierRole===Ve.ObjectShorthand)return this.processObjectShorthand();if(t.identifierRole!==Ve.Access)return!1;let a=this.importProcessor.getIdentifierReplacement(this.tokens.identifierNameForToken(t));if(!a)return!1;let o=this.tokens.currentIndex()+
1;for(;o<this.tokens.tokens.length&&this.tokens.tokens[o].type===s.parenR;)o++;return this.tokens.tokens[o].type===s.parenL?this.tokens.tokenAtRelativeIndex(1).type===s.parenL&&this.tokens.tokenAtRelativeIndex(-1).type!==s._new?(this.tokens.
replaceToken(`${a}.call(void 0, `),this.tokens.removeToken(),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(s.parenR)):this.tokens.replaceToken(`(0, ${a})`):this.tokens.replaceToken(a),!0}processObjectShorthand(){let t=this.
tokens.identifierName(),a=this.importProcessor.getIdentifierReplacement(t);return a?(this.tokens.replaceToken(`${t}: ${a}`),!0):!1}processExport(){if(this.tokens.matches2(s._export,s._enum)||this.tokens.matches3(s._export,s._const,s._enum))
return this.hadNamedExport=!0,!1;if(this.tokens.matches2(s._export,s._default))return this.tokens.matches3(s._export,s._default,s._enum)?(this.hadDefaultExport=!0,!1):(this.processExportDefault(),!0);if(this.tokens.matches2(s._export,s.braceL))
return this.processExportBindings(),!0;if(this.tokens.matches2(s._export,s.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,V._type)){if(this.tokens.removeInitialToken(),this.tokens.removeToken(),this.tokens.matches1(
s.braceL)){for(;!this.tokens.matches1(s.braceR);)this.tokens.removeToken();this.tokens.removeToken()}else this.tokens.removeToken(),this.tokens.matches1(s._as)&&(this.tokens.removeToken(),this.tokens.removeToken());return this.tokens.matchesContextual(
V._from)&&this.tokens.matches1AtIndex(this.tokens.currentIndex()+1,s.string)&&(this.tokens.removeToken(),this.tokens.removeToken(),js(this.tokens)),!0}if(this.hadNamedExport=!0,this.tokens.matches2(s._export,s._var)||this.tokens.matches2(s.
_export,s._let)||this.tokens.matches2(s._export,s._const))return this.processExportVar(),!0;if(this.tokens.matches2(s._export,s._function)||this.tokens.matches3(s._export,s.name,s._function))return this.processExportFunction(),!0;if(this.tokens.
matches2(s._export,s._class)||this.tokens.matches3(s._export,s._abstract,s._class)||this.tokens.matches2(s._export,s.at))return this.processExportClass(),!0;if(this.tokens.matches2(s._export,s.star))return this.processExportStar(),!0;throw new Error(
"Unrecognized export syntax.")}processAssignment(){let t=this.tokens.currentIndex(),a=this.tokens.tokens[t-1];if(a.isType||a.type!==s.name||a.shadowsGlobal||t>=2&&this.tokens.matches1AtIndex(t-2,s.dot)||t>=2&&[s._var,s._let,s._const].includes(
this.tokens.tokens[t-2].type))return!1;let o=this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(a));return o?(this.tokens.copyToken(),this.tokens.appendCode(` ${o} =`),!0):!1}processComplexAssignment(){let t=this.tokens.
currentIndex(),a=this.tokens.tokens[t-1];if(a.type!==s.name||a.shadowsGlobal||t>=2&&this.tokens.matches1AtIndex(t-2,s.dot))return!1;let o=this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(a));return o?(this.tokens.
appendCode(` = ${o}`),this.tokens.copyToken(),!0):!1}processPreIncDec(){let t=this.tokens.currentIndex(),a=this.tokens.tokens[t+1];if(a.type!==s.name||a.shadowsGlobal||t+2<this.tokens.tokens.length&&(this.tokens.matches1AtIndex(t+2,s.dot)||
this.tokens.matches1AtIndex(t+2,s.bracketL)||this.tokens.matches1AtIndex(t+2,s.parenL)))return!1;let o=this.tokens.identifierNameForToken(a),r=this.importProcessor.resolveExportBinding(o);return r?(this.tokens.appendCode(`${r} = `),this.tokens.
copyToken(),!0):!1}processPostIncDec(){let t=this.tokens.currentIndex(),a=this.tokens.tokens[t],o=this.tokens.tokens[t+1];if(a.type!==s.name||a.shadowsGlobal||t>=1&&this.tokens.matches1AtIndex(t-1,s.dot))return!1;let r=this.tokens.identifierNameForToken(
a),n=this.importProcessor.resolveExportBinding(r);if(!n)return!1;let i=this.tokens.rawCodeForToken(o),c=this.importProcessor.getIdentifierReplacement(r)||r;if(i==="++")this.tokens.replaceToken(`(${c} = ${n} = ${c} + 1, ${c} - 1)`);else if(i===
"--")this.tokens.replaceToken(`(${c} = ${n} = ${c} - 1, ${c} + 1)`);else throw new Error(`Unexpected operator: ${i}`);return this.tokens.removeToken(),!0}processExportDefault(){let t=!0;if(this.tokens.matches4(s._export,s._default,s._function,
s.name)||this.tokens.matches5(s._export,s._default,s.name,s._function,s.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,V._async)){this.tokens.removeInitialToken(),this.tokens.removeToken();let a=this.processNamedFunction();
this.tokens.appendCode(` exports.default = ${a};`)}else if(this.tokens.matches4(s._export,s._default,s._class,s.name)||this.tokens.matches5(s._export,s._default,s._abstract,s._class,s.name)||this.tokens.matches3(s._export,s._default,s.at)){
this.tokens.removeInitialToken(),this.tokens.removeToken(),this.copyDecorators(),this.tokens.matches1(s._abstract)&&this.tokens.removeToken();let a=this.rootTransformer.processNamedClass();this.tokens.appendCode(` exports.default = ${a};`)}else if(Gd(
this.isTypeScriptTransformEnabled,this.keepUnusedImports,this.tokens,this.declarationInfo))t=!1,this.tokens.removeInitialToken(),this.tokens.removeToken(),this.tokens.removeToken();else if(this.reactHotLoaderTransformer){let a=this.nameManager.
claimFreeName("_default");this.tokens.replaceToken(`let ${a}; exports.`),this.tokens.copyToken(),this.tokens.appendCode(` = ${a} =`),this.reactHotLoaderTransformer.setExtractedDefaultExportName(a)}else this.tokens.replaceToken("exports."),this.
tokens.copyToken(),this.tokens.appendCode(" =");t&&(this.hadDefaultExport=!0)}copyDecorators(){for(;this.tokens.matches1(s.at);)if(this.tokens.copyToken(),this.tokens.matches1(s.parenL))this.tokens.copyExpectedToken(s.parenL),this.rootTransformer.
processBalancedCode(),this.tokens.copyExpectedToken(s.parenR);else{for(this.tokens.copyExpectedToken(s.name);this.tokens.matches1(s.dot);)this.tokens.copyExpectedToken(s.dot),this.tokens.copyExpectedToken(s.name);this.tokens.matches1(s.parenL)&&
(this.tokens.copyExpectedToken(s.parenL),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(s.parenR))}}processExportVar(){this.isSimpleExportVar()?this.processSimpleExportVar():this.processComplexExportVar()}isSimpleExportVar(){
let t=this.tokens.currentIndex();if(t++,t++,!this.tokens.matches1AtIndex(t,s.name))return!1;for(t++;t<this.tokens.tokens.length&&this.tokens.tokens[t].isType;)t++;return!!this.tokens.matches1AtIndex(t,s.eq)}processSimpleExportVar(){this.tokens.
removeInitialToken(),this.tokens.copyToken();let t=this.tokens.identifierName();for(;!this.tokens.matches1(s.eq);)this.rootTransformer.processToken();let a=this.tokens.currentToken().rhsEndIndex;if(a==null)throw new Error("Expected = token \
with an end index.");for(;this.tokens.currentIndex()<a;)this.rootTransformer.processToken();this.tokens.appendCode(`; exports.${t} = ${t}`)}processComplexExportVar(){this.tokens.removeInitialToken(),this.tokens.removeToken();let t=this.tokens.
matches1(s.braceL);t&&this.tokens.appendCode("(");let a=0;for(;;)if(this.tokens.matches1(s.braceL)||this.tokens.matches1(s.dollarBraceL)||this.tokens.matches1(s.bracketL))a++,this.tokens.copyToken();else if(this.tokens.matches1(s.braceR)||this.
tokens.matches1(s.bracketR))a--,this.tokens.copyToken();else{if(a===0&&!this.tokens.matches1(s.name)&&!this.tokens.currentToken().isType)break;if(this.tokens.matches1(s.eq)){let o=this.tokens.currentToken().rhsEndIndex;if(o==null)throw new Error(
"Expected = token with an end index.");for(;this.tokens.currentIndex()<o;)this.rootTransformer.processToken()}else{let o=this.tokens.currentToken();if(ch(o)){let r=this.tokens.identifierName(),n=this.importProcessor.getIdentifierReplacement(
r);if(n===null)throw new Error(`Expected a replacement for ${r} in \`export var\` syntax.`);lA(o)&&(n=`${r}: ${n}`),this.tokens.replaceToken(n)}else this.rootTransformer.processToken()}}if(t){let o=this.tokens.currentToken().rhsEndIndex;if(o==
null)throw new Error("Expected = token with an end index.");for(;this.tokens.currentIndex()<o;)this.rootTransformer.processToken();this.tokens.appendCode(")")}}processExportFunction(){this.tokens.replaceToken("");let t=this.processNamedFunction();
this.tokens.appendCode(` exports.${t} = ${t};`)}processNamedFunction(){if(this.tokens.matches1(s._function))this.tokens.copyToken();else if(this.tokens.matches2(s.name,s._function)){if(!this.tokens.matchesContextual(V._async))throw new Error(
"Expected async keyword in function export.");this.tokens.copyToken(),this.tokens.copyToken()}if(this.tokens.matches1(s.star)&&this.tokens.copyToken(),!this.tokens.matches1(s.name))throw new Error("Expected identifier for exported function \
name.");let t=this.tokens.identifierName();if(this.tokens.copyToken(),this.tokens.currentToken().isType)for(this.tokens.removeInitialToken();this.tokens.currentToken().isType;)this.tokens.removeToken();return this.tokens.copyExpectedToken(s.
parenL),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(s.parenR),this.rootTransformer.processPossibleTypeRange(),this.tokens.copyExpectedToken(s.braceL),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(
s.braceR),t}processExportClass(){this.tokens.removeInitialToken(),this.copyDecorators(),this.tokens.matches1(s._abstract)&&this.tokens.removeToken();let t=this.rootTransformer.processNamedClass();this.tokens.appendCode(` exports.${t} = ${t}\
;`)}processExportBindings(){this.tokens.removeInitialToken(),this.tokens.removeToken();let t=jd(this.tokens),a=[];for(;;){if(this.tokens.matches1(s.braceR)){this.tokens.removeToken();break}let o=Jn(this.tokens);for(;this.tokens.currentIndex()<
o.endIndex;)this.tokens.removeToken();if(!(o.isType||!t&&this.shouldElideExportedIdentifier(o.leftName))){let n=o.rightName;n==="default"?this.hadDefaultExport=!0:this.hadNamedExport=!0;let i=o.leftName,c=this.importProcessor.getIdentifierReplacement(
i);a.push(`exports.${n} = ${c||i};`)}if(this.tokens.matches1(s.braceR)){this.tokens.removeToken();break}if(this.tokens.matches2(s.comma,s.braceR)){this.tokens.removeToken(),this.tokens.removeToken();break}else if(this.tokens.matches1(s.comma))
this.tokens.removeToken();else throw new Error(`Unexpected token: ${JSON.stringify(this.tokens.currentToken())}`)}if(this.tokens.matchesContextual(V._from)){this.tokens.removeToken();let o=this.tokens.stringValue();this.tokens.replaceTokenTrimmingLeftWhitespace(
this.importProcessor.claimImportCode(o)),js(this.tokens)}else this.tokens.appendCode(a.join(" "));this.tokens.matches1(s.semi)&&this.tokens.removeToken()}processExportStar(){for(this.tokens.removeInitialToken();!this.tokens.matches1(s.string);)
this.tokens.removeToken();let t=this.tokens.stringValue();this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(t)),js(this.tokens),this.tokens.matches1(s.semi)&&this.tokens.removeToken()}shouldElideExportedIdentifier(t){
return this.isTypeScriptTransformEnabled&&!this.keepUnusedImports&&!this.declarationInfo.valueDeclarations.has(t)}};var Kd=class extends pa{constructor(t,a,o,r,n,i,c,p){super(),this.tokens=t,this.nameManager=a,this.helperManager=o,this.reactHotLoaderTransformer=r,this.isTypeScriptTransformEnabled=n,this.isFlowTransformEnabled=i,this.keepUnusedImports=c,this.
nonTypeIdentifiers=n&&!c?hh(t,p):new Set,this.declarationInfo=n&&!c?Vd(t):Hh,this.injectCreateRequireForImportRequire=!!p.injectCreateRequireForImportRequire}process(){if(this.tokens.matches3(s._import,s.name,s.eq))return this.processImportEquals();
if(this.tokens.matches4(s._import,s.name,s.name,s.eq)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,V._type)){this.tokens.removeInitialToken();for(let t=0;t<7;t++)this.tokens.removeToken();return!0}if(this.tokens.matches2(
s._export,s.eq))return this.tokens.replaceToken("module.exports"),!0;if(this.tokens.matches5(s._export,s._import,s.name,s.name,s.eq)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,V._type)){this.tokens.removeInitialToken();
for(let t=0;t<8;t++)this.tokens.removeToken();return!0}if(this.tokens.matches1(s._import))return this.processImport();if(this.tokens.matches2(s._export,s._default))return this.processExportDefault();if(this.tokens.matches2(s._export,s.braceL))
return this.processNamedExports();if(this.tokens.matches2(s._export,s.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,V._type)){if(this.tokens.removeInitialToken(),this.tokens.removeToken(),this.tokens.matches1(s.braceL)){
for(;!this.tokens.matches1(s.braceR);)this.tokens.removeToken();this.tokens.removeToken()}else this.tokens.removeToken(),this.tokens.matches1(s._as)&&(this.tokens.removeToken(),this.tokens.removeToken());return this.tokens.matchesContextual(
V._from)&&this.tokens.matches1AtIndex(this.tokens.currentIndex()+1,s.string)&&(this.tokens.removeToken(),this.tokens.removeToken(),js(this.tokens)),!0}return!1}processImportEquals(){let t=this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+
1);return this.shouldAutomaticallyElideImportedName(t)?Hd(this.tokens):this.injectCreateRequireForImportRequire?(this.tokens.replaceToken("const"),this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.replaceToken(this.helperManager.getHelperName(
"require"))):this.tokens.replaceToken("const"),!0}processImport(){if(this.tokens.matches2(s._import,s.parenL))return!1;let t=this.tokens.snapshot();if(this.removeImportTypeBindings()){for(this.tokens.restoreToSnapshot(t);!this.tokens.matches1(
s.string);)this.tokens.removeToken();this.tokens.removeToken(),js(this.tokens),this.tokens.matches1(s.semi)&&this.tokens.removeToken()}return!0}removeImportTypeBindings(){if(this.tokens.copyExpectedToken(s._import),this.tokens.matchesContextual(
V._type)&&!this.tokens.matches1AtIndex(this.tokens.currentIndex()+1,s.comma)&&!this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,V._from))return!0;if(this.tokens.matches1(s.string))return this.tokens.copyToken(),!1;this.tokens.
matchesContextual(V._module)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,V._from)&&this.tokens.copyToken();let t=!1,a=!1,o=!1;if(this.tokens.matches1(s.name)&&(this.shouldAutomaticallyElideImportedName(this.tokens.identifierName())?
(this.tokens.removeToken(),this.tokens.matches1(s.comma)&&this.tokens.removeToken()):(t=!0,this.tokens.copyToken(),this.tokens.matches1(s.comma)&&(o=!0,this.tokens.removeToken()))),this.tokens.matches1(s.star))this.shouldAutomaticallyElideImportedName(
this.tokens.identifierNameAtRelativeIndex(2))?(this.tokens.removeToken(),this.tokens.removeToken(),this.tokens.removeToken()):(o&&this.tokens.appendCode(","),t=!0,this.tokens.copyExpectedToken(s.star),this.tokens.copyExpectedToken(s.name),this.
tokens.copyExpectedToken(s.name));else if(this.tokens.matches1(s.braceL)){for(o&&this.tokens.appendCode(","),this.tokens.copyToken();!this.tokens.matches1(s.braceR);){a=!0;let r=Jn(this.tokens);if(r.isType||this.shouldAutomaticallyElideImportedName(
r.rightName)){for(;this.tokens.currentIndex()<r.endIndex;)this.tokens.removeToken();this.tokens.matches1(s.comma)&&this.tokens.removeToken()}else{for(t=!0;this.tokens.currentIndex()<r.endIndex;)this.tokens.copyToken();this.tokens.matches1(s.
comma)&&this.tokens.copyToken()}}this.tokens.copyExpectedToken(s.braceR)}return this.keepUnusedImports?!1:this.isTypeScriptTransformEnabled?!t:this.isFlowTransformEnabled?a&&!t:!1}shouldAutomaticallyElideImportedName(t){return this.isTypeScriptTransformEnabled&&
!this.keepUnusedImports&&!this.nonTypeIdentifiers.has(t)}processExportDefault(){if(Gd(this.isTypeScriptTransformEnabled,this.keepUnusedImports,this.tokens,this.declarationInfo))return this.tokens.removeInitialToken(),this.tokens.removeToken(),
this.tokens.removeToken(),!0;if(!(this.tokens.matches4(s._export,s._default,s._function,s.name)||this.tokens.matches5(s._export,s._default,s.name,s._function,s.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,V._async)||
this.tokens.matches4(s._export,s._default,s._class,s.name)||this.tokens.matches5(s._export,s._default,s._abstract,s._class,s.name))&&this.reactHotLoaderTransformer){let a=this.nameManager.claimFreeName("_default");return this.tokens.replaceToken(
`let ${a}; export`),this.tokens.copyToken(),this.tokens.appendCode(` ${a} =`),this.reactHotLoaderTransformer.setExtractedDefaultExportName(a),!0}return!1}processNamedExports(){if(!this.isTypeScriptTransformEnabled)return!1;this.tokens.copyExpectedToken(
s._export),this.tokens.copyExpectedToken(s.braceL);let t=jd(this.tokens),a=!1;for(;!this.tokens.matches1(s.braceR);){let o=Jn(this.tokens);if(o.isType||!t&&this.shouldElideExportedName(o.leftName)){for(;this.tokens.currentIndex()<o.endIndex;)
this.tokens.removeToken();this.tokens.matches1(s.comma)&&this.tokens.removeToken()}else{for(a=!0;this.tokens.currentIndex()<o.endIndex;)this.tokens.copyToken();this.tokens.matches1(s.comma)&&this.tokens.copyToken()}}return this.tokens.copyExpectedToken(
s.braceR),!this.keepUnusedImports&&t&&!a&&(this.tokens.removeToken(),this.tokens.removeToken(),js(this.tokens)),!0}shouldElideExportedName(t){return this.isTypeScriptTransformEnabled&&!this.keepUnusedImports&&this.declarationInfo.typeDeclarations.
has(t)&&!this.declarationInfo.valueDeclarations.has(t)}};var Xd=class extends pa{constructor(t,a,o){super(),this.rootTransformer=t,this.tokens=a,this.isImportsTransformEnabled=o}process(){return this.rootTransformer.processPossibleArrowParamEnd()||this.rootTransformer.processPossibleAsyncArrowWithTypeParams()||
this.rootTransformer.processPossibleTypeRange()?!0:this.tokens.matches1(s._enum)?(this.processEnum(),!0):this.tokens.matches2(s._export,s._enum)?(this.processNamedExportEnum(),!0):this.tokens.matches3(s._export,s._default,s._enum)?(this.processDefaultExportEnum(),
!0):!1}processNamedExportEnum(){if(this.isImportsTransformEnabled){this.tokens.removeInitialToken();let t=this.tokens.identifierNameAtRelativeIndex(1);this.processEnum(),this.tokens.appendCode(` exports.${t} = ${t};`)}else this.tokens.copyToken(),
this.processEnum()}processDefaultExportEnum(){this.tokens.removeInitialToken(),this.tokens.removeToken();let t=this.tokens.identifierNameAtRelativeIndex(1);this.processEnum(),this.isImportsTransformEnabled?this.tokens.appendCode(` exports.d\
efault = ${t};`):this.tokens.appendCode(` export default ${t};`)}processEnum(){this.tokens.replaceToken("const"),this.tokens.copyExpectedToken(s.name);let t=!1;this.tokens.matchesContextual(V._of)&&(this.tokens.removeToken(),t=this.tokens.matchesContextual(
V._symbol),this.tokens.removeToken());let a=this.tokens.matches3(s.braceL,s.name,s.eq);this.tokens.appendCode(' = require("flow-enums-runtime")');let o=!t&&!a;for(this.tokens.replaceTokenTrimmingLeftWhitespace(o?".Mirrored([":"({");!this.tokens.
matches1(s.braceR);){if(this.tokens.matches1(s.ellipsis)){this.tokens.removeToken();break}this.processEnumElement(t,a),this.tokens.matches1(s.comma)&&this.tokens.copyToken()}this.tokens.replaceToken(o?"]);":"});")}processEnumElement(t,a){if(t){
let o=this.tokens.identifierName();this.tokens.copyToken(),this.tokens.appendCode(`: Symbol("${o}")`)}else a?(this.tokens.copyToken(),this.tokens.replaceTokenTrimmingLeftWhitespace(":"),this.tokens.copyToken()):this.tokens.replaceToken(`"${this.
tokens.identifierName()}"`)}};function Kz(e){let t,a=e[0],o=1;for(;o<e.length;){let r=e[o],n=e[o+1];if(o+=2,(r==="optionalAccess"||r==="optionalCall")&&a==null)return;r==="access"||r==="optionalAccess"?(t=a,a=n(a)):(r==="call"||r==="optionalCall")&&(a=n((...i)=>a.call(t,
...i)),t=void 0)}return a}var Vh="jest",Xz=["mock","unmock","enableAutomock","disableAutomock"],Wd=class e extends pa{__init(){this.hoistedFunctionNames=[]}constructor(t,a,o,r){super(),this.rootTransformer=t,this.tokens=a,this.nameManager=o,
this.importProcessor=r,e.prototype.__init.call(this)}process(){return this.tokens.currentToken().scopeDepth===0&&this.tokens.matches4(s.name,s.dot,s.name,s.parenL)&&this.tokens.identifierName()===Vh?Kz([this,"access",t=>t.importProcessor,"o\
ptionalAccess",t=>t.getGlobalNames,"call",t=>t(),"optionalAccess",t=>t.has,"call",t=>t(Vh)])?!1:this.extractHoistedCalls():!1}getHoistedCode(){return this.hoistedFunctionNames.length>0?this.hoistedFunctionNames.map(t=>`${t}();`).join(""):""}extractHoistedCalls(){
this.tokens.removeToken();let t=!1;for(;this.tokens.matches3(s.dot,s.name,s.parenL);){let a=this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+1);if(Xz.includes(a)){let r=this.nameManager.claimFreeName("__jestHoist");this.hoistedFunctionNames.
push(r),this.tokens.replaceToken(`function ${r}(){${Vh}.`),this.tokens.copyToken(),this.tokens.copyToken(),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(s.parenR),this.tokens.appendCode(";}"),t=!1}else t?this.tokens.
copyToken():this.tokens.replaceToken(`${Vh}.`),this.tokens.copyToken(),this.tokens.copyToken(),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(s.parenR),t=!0}return!0}};var Yd=class extends pa{constructor(t){super(),this.tokens=t}process(){if(this.tokens.matches1(s.num)){let t=this.tokens.currentTokenCode();if(t.includes("_"))return this.tokens.replaceToken(t.replace(/_/g,"")),!0}return!1}};var Zd=class extends pa{constructor(t,a){super(),this.tokens=t,this.nameManager=a}process(){return this.tokens.matches2(s._catch,s.braceL)?(this.tokens.copyToken(),this.tokens.appendCode(` (${this.nameManager.claimFreeName("e")})`),!0):!1}};var Qd=class extends pa{constructor(t,a){super(),this.tokens=t,this.nameManager=a}process(){if(this.tokens.matches1(s.nullishCoalescing)){let o=this.tokens.currentToken();return this.tokens.tokens[o.nullishStartIndex].isAsyncOperation?this.
tokens.replaceTokenTrimmingLeftWhitespace(", async () => ("):this.tokens.replaceTokenTrimmingLeftWhitespace(", () => ("),!0}if(this.tokens.matches1(s._delete)&&this.tokens.tokenAtRelativeIndex(1).isOptionalChainStart)return this.tokens.removeInitialToken(),
!0;let a=this.tokens.currentToken().subscriptStartIndex;if(a!=null&&this.tokens.tokens[a].isOptionalChainStart&&this.tokens.tokenAtRelativeIndex(-1).type!==s._super){let o=this.nameManager.claimFreeName("_"),r;if(a>0&&this.tokens.matches1AtIndex(
a-1,s._delete)&&this.isLastSubscriptInChain()?r=`${o} => delete ${o}`:r=`${o} => ${o}`,this.tokens.tokens[a].isAsyncOperation&&(r=`async ${r}`),this.tokens.matches2(s.questionDot,s.parenL)||this.tokens.matches2(s.questionDot,s.lessThan))this.
justSkippedSuper()&&this.tokens.appendCode(".bind(this)"),this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalCall', ${r}`);else if(this.tokens.matches2(s.questionDot,s.bracketL))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'opt\
ionalAccess', ${r}`);else if(this.tokens.matches1(s.questionDot))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalAccess', ${r}.`);else if(this.tokens.matches1(s.dot))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${r}\
.`);else if(this.tokens.matches1(s.bracketL))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${r}[`);else if(this.tokens.matches1(s.parenL))this.justSkippedSuper()&&this.tokens.appendCode(".bind(this)"),this.tokens.replaceTokenTrimmingLeftWhitespace(
`, 'call', ${r}(`);else throw new Error("Unexpected subscript operator in optional chain.");return!0}return!1}isLastSubscriptInChain(){let t=0;for(let a=this.tokens.currentIndex()+1;;a++){if(a>=this.tokens.tokens.length)throw new Error("Rea\
ched the end of the code while finding the end of the access chain.");if(this.tokens.tokens[a].isOptionalChainStart?t++:this.tokens.tokens[a].isOptionalChainEnd&&t--,t<0)return!0;if(t===0&&this.tokens.tokens[a].subscriptStartIndex!=null)return!1}}justSkippedSuper(){
let t=0,a=this.tokens.currentIndex()-1;for(;;){if(a<0)throw new Error("Reached the start of the code while finding the start of the access chain.");if(this.tokens.tokens[a].isOptionalChainStart?t--:this.tokens.tokens[a].isOptionalChainEnd&&
t++,t<0)return!1;if(t===0&&this.tokens.tokens[a].subscriptStartIndex!=null)return this.tokens.tokens[a-1].type===s._super;a--}}};var Jd=class extends pa{constructor(t,a,o,r){super(),this.rootTransformer=t,this.tokens=a,this.importProcessor=o,this.options=r}process(){let t=this.tokens.currentIndex();if(this.tokens.identifierName()==="createReactClass"){let a=this.importProcessor&&
this.importProcessor.getIdentifierReplacement("createReactClass");return a?this.tokens.replaceToken(`(0, ${a})`):this.tokens.copyToken(),this.tryProcessCreateClassCall(t),!0}if(this.tokens.matches3(s.name,s.dot,s.name)&&this.tokens.identifierName()===
"React"&&this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+2)==="createClass"){let a=this.importProcessor&&this.importProcessor.getIdentifierReplacement("React")||"React";return a?(this.tokens.replaceToken(a),this.tokens.copyToken(),
this.tokens.copyToken()):(this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.copyToken()),this.tryProcessCreateClassCall(t),!0}return!1}tryProcessCreateClassCall(t){let a=this.findDisplayName(t);a&&this.classNeedsDisplayName()&&(this.
tokens.copyExpectedToken(s.parenL),this.tokens.copyExpectedToken(s.braceL),this.tokens.appendCode(`displayName: '${a}',`),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(s.braceR),this.tokens.copyExpectedToken(s.parenR))}findDisplayName(t){
return t<2?null:this.tokens.matches2AtIndex(t-2,s.name,s.eq)?this.tokens.identifierNameAtIndex(t-2):t>=2&&this.tokens.tokens[t-2].identifierRole===Ve.ObjectKey?this.tokens.identifierNameAtIndex(t-2):this.tokens.matches2AtIndex(t-2,s._export,
s._default)?this.getDisplayNameFromFilename():null}getDisplayNameFromFilename(){let a=(this.options.filePath||"unknown").split("/"),o=a[a.length-1],r=o.lastIndexOf("."),n=r===-1?o:o.slice(0,r);return n==="index"&&a[a.length-2]?a[a.length-2]:
n}classNeedsDisplayName(){let t=this.tokens.currentIndex();if(!this.tokens.matches2(s.parenL,s.braceL))return!1;let a=t+1,o=this.tokens.tokens[a].contextId;if(o==null)throw new Error("Expected non-null context ID on object open-brace.");for(;t<
this.tokens.tokens.length;t++){let r=this.tokens.tokens[t];if(r.type===s.braceR&&r.contextId===o){t++;break}if(this.tokens.identifierNameAtIndex(t)==="displayName"&&this.tokens.tokens[t].identifierRole===Ve.ObjectKey&&r.contextId===o)return!1}
if(t===this.tokens.tokens.length)throw new Error("Unexpected end of input when processing React class.");return this.tokens.matches1AtIndex(t,s.parenR)||this.tokens.matches2AtIndex(t,s.comma,s.parenR)}};var ep=class e extends pa{__init(){this.extractedDefaultExportName=null}constructor(t,a){super(),this.tokens=t,this.filePath=a,e.prototype.__init.call(this)}setExtractedDefaultExportName(t){this.extractedDefaultExportName=t}getPrefixCode(){
return`
      (function () {
        var enterModule = require('react-hot-loader').enterModule;
        enterModule && enterModule(module);
      })();`.replace(/\s+/g," ").trim()}getSuffixCode(){let t=new Set;for(let o of this.tokens.tokens)!o.isType&&fh(o)&&o.identifierRole!==Ve.ImportDeclaration&&t.add(this.tokens.identifierNameForToken(o));let a=Array.from(t).map(o=>({variableName:o,
uniqueLocalName:o}));return this.extractedDefaultExportName&&a.push({variableName:this.extractedDefaultExportName,uniqueLocalName:"default"}),`
;(function () {
  var reactHotLoader = require('react-hot-loader').default;
  var leaveModule = require('react-hot-loader').leaveModule;
  if (!reactHotLoader) {
    return;
  }
${a.map(({variableName:o,uniqueLocalName:r})=>`  reactHotLoader.register(${o}, "${r}", ${JSON.stringify(this.filePath||"")});`).join(`
`)}
  leaveModule(module);
})();`}process(){return!1}};var Wz=new Set(["break","case","catch","class","const","continue","debugger","default","delete","do","else","export","extends","finally","for","function","if","import","in","instanceof","new","return","super","switch","this","throw","try","\
typeof","var","void","while","with","yield","enum","implements","interface","let","package","private","protected","public","static","await","false","null","true"]);function jh(e){if(e.length===0||!zs[e.charCodeAt(0)])return!1;for(let t=1;t<
e.length;t++)if(!Yo[e.charCodeAt(t)])return!1;return!Wz.has(e)}var tp=class extends pa{constructor(t,a,o){super(),this.rootTransformer=t,this.tokens=a,this.isImportsTransformEnabled=o}process(){return this.rootTransformer.processPossibleArrowParamEnd()||this.rootTransformer.processPossibleAsyncArrowWithTypeParams()||
this.rootTransformer.processPossibleTypeRange()?!0:this.tokens.matches1(s._public)||this.tokens.matches1(s._protected)||this.tokens.matches1(s._private)||this.tokens.matches1(s._abstract)||this.tokens.matches1(s._readonly)||this.tokens.matches1(
s._override)||this.tokens.matches1(s.nonNullAssertion)?(this.tokens.removeInitialToken(),!0):this.tokens.matches1(s._enum)||this.tokens.matches2(s._const,s._enum)?(this.processEnum(),!0):this.tokens.matches2(s._export,s._enum)||this.tokens.
matches3(s._export,s._const,s._enum)?(this.processEnum(!0),!0):!1}processEnum(t=!1){for(this.tokens.removeInitialToken();this.tokens.matches1(s._const)||this.tokens.matches1(s._enum);)this.tokens.removeToken();let a=this.tokens.identifierName();
this.tokens.removeToken(),t&&!this.isImportsTransformEnabled&&this.tokens.appendCode("export "),this.tokens.appendCode(`var ${a}; (function (${a})`),this.tokens.copyExpectedToken(s.braceL),this.processEnumBody(a),this.tokens.copyExpectedToken(
s.braceR),t&&this.isImportsTransformEnabled?this.tokens.appendCode(`)(${a} || (exports.${a} = ${a} = {}));`):this.tokens.appendCode(`)(${a} || (${a} = {}));`)}processEnumBody(t){let a=null;for(;!this.tokens.matches1(s.braceR);){let{nameStringCode:o,
variableName:r}=this.extractEnumKeyInfo(this.tokens.currentToken());this.tokens.removeInitialToken(),this.tokens.matches3(s.eq,s.string,s.comma)||this.tokens.matches3(s.eq,s.string,s.braceR)?this.processStringLiteralEnumMember(t,o,r):this.tokens.
matches1(s.eq)?this.processExplicitValueEnumMember(t,o,r):this.processImplicitValueEnumMember(t,o,r,a),this.tokens.matches1(s.comma)&&this.tokens.removeToken(),r!=null?a=r:a=`${t}[${o}]`}}extractEnumKeyInfo(t){if(t.type===s.name){let a=this.
tokens.identifierNameForToken(t);return{nameStringCode:`"${a}"`,variableName:jh(a)?a:null}}else if(t.type===s.string){let a=this.tokens.stringValueForToken(t);return{nameStringCode:this.tokens.code.slice(t.start,t.end),variableName:jh(a)?a:
null}}else throw new Error("Expected name or string at beginning of enum element.")}processStringLiteralEnumMember(t,a,o){o!=null?(this.tokens.appendCode(`const ${o}`),this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.appendCode(`\
; ${t}[${a}] = ${o};`)):(this.tokens.appendCode(`${t}[${a}]`),this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.appendCode(";"))}processExplicitValueEnumMember(t,a,o){let r=this.tokens.currentToken().rhsEndIndex;if(r==null)throw new Error(
"Expected rhsEndIndex on enum assign.");if(o!=null){for(this.tokens.appendCode(`const ${o}`),this.tokens.copyToken();this.tokens.currentIndex()<r;)this.rootTransformer.processToken();this.tokens.appendCode(`; ${t}[${t}[${a}] = ${o}] = ${a};`)}else{
for(this.tokens.appendCode(`${t}[${t}[${a}]`),this.tokens.copyToken();this.tokens.currentIndex()<r;)this.rootTransformer.processToken();this.tokens.appendCode(`] = ${a};`)}}processImplicitValueEnumMember(t,a,o,r){let n=r!=null?`${r} + 1`:"0";
o!=null&&(this.tokens.appendCode(`const ${o} = ${n}; `),n=o),this.tokens.appendCode(`${t}[${t}[${a}] = ${n}] = ${a};`)}};var ap=class e{__init(){this.transformers=[]}__init2(){this.generatedVariables=[]}constructor(t,a,o,r){e.prototype.__init.call(this),e.prototype.__init2.call(this),this.nameManager=t.nameManager,this.helperManager=t.helperManager;let{tokenProcessor:n,
importProcessor:i}=t;this.tokens=n,this.isImportsTransformEnabled=a.includes("imports"),this.isReactHotLoaderTransformEnabled=a.includes("react-hot-loader"),this.disableESTransforms=!!r.disableESTransforms,r.disableESTransforms||(this.transformers.
push(new Qd(n,this.nameManager)),this.transformers.push(new Yd(n)),this.transformers.push(new Zd(n,this.nameManager))),a.includes("jsx")&&(r.jsxRuntime!=="preserve"&&this.transformers.push(new Sd(this,n,i,this.nameManager,r)),this.transformers.
push(new Jd(this,n,i,r)));let c=null;if(a.includes("react-hot-loader")){if(!r.filePath)throw new Error("filePath is required when using the react-hot-loader transform.");c=new ep(n,r.filePath),this.transformers.push(c)}if(a.includes("import\
s")){if(i===null)throw new Error("Expected non-null importProcessor with imports transform enabled.");this.transformers.push(new $d(this,n,i,this.nameManager,this.helperManager,c,o,!!r.enableLegacyTypeScriptModuleInterop,a.includes("typescr\
ipt"),a.includes("flow"),!!r.preserveDynamicImport,!!r.keepUnusedImports))}else this.transformers.push(new Kd(n,this.nameManager,this.helperManager,c,a.includes("typescript"),a.includes("flow"),!!r.keepUnusedImports,r));a.includes("flow")&&
this.transformers.push(new Xd(this,n,a.includes("imports"))),a.includes("typescript")&&this.transformers.push(new tp(this,n,a.includes("imports"))),a.includes("jest")&&this.transformers.push(new Wd(this,n,this.nameManager,i))}transform(){this.
tokens.reset(),this.processBalancedCode();let a=this.isImportsTransformEnabled?'"use strict";':"";for(let i of this.transformers)a+=i.getPrefixCode();a+=this.helperManager.emitHelpers(),a+=this.generatedVariables.map(i=>` var ${i};`).join("");
for(let i of this.transformers)a+=i.getHoistedCode();let o="";for(let i of this.transformers)o+=i.getSuffixCode();let r=this.tokens.finish(),{code:n}=r;if(n.startsWith("#!")){let i=n.indexOf(`
`);return i===-1&&(i=n.length,n+=`
`),{code:n.slice(0,i+1)+a+n.slice(i+1)+o,mappings:this.shiftMappings(r.mappings,a.length)}}else return{code:a+n+o,mappings:this.shiftMappings(r.mappings,a.length)}}processBalancedCode(){let t=0,a=0;for(;!this.tokens.isAtEnd();){if(this.tokens.
matches1(s.braceL)||this.tokens.matches1(s.dollarBraceL))t++;else if(this.tokens.matches1(s.braceR)){if(t===0)return;t--}if(this.tokens.matches1(s.parenL))a++;else if(this.tokens.matches1(s.parenR)){if(a===0)return;a--}this.processToken()}}processToken(){
if(this.tokens.matches1(s._class)){this.processClass();return}for(let t of this.transformers)if(t.process())return;this.tokens.copyToken()}processNamedClass(){if(!this.tokens.matches2(s._class,s.name))throw new Error("Expected identifier fo\
r exported class name.");let t=this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+1);return this.processClass(),t}processClass(){let t=Vy(this,this.tokens,this.nameManager,this.disableESTransforms),a=(t.headerInfo.isExpression||!t.
headerInfo.className)&&t.staticInitializerNames.length+t.instanceInitializerNames.length>0,o=t.headerInfo.className;a&&(o=this.nameManager.claimFreeName("_class"),this.generatedVariables.push(o),this.tokens.appendCode(` (${o} =`));let n=this.
tokens.currentToken().contextId;if(n==null)throw new Error("Expected class to have a context ID.");for(this.tokens.copyExpectedToken(s._class);!this.tokens.matchesContextIdAndLabel(s.braceL,n);)this.processToken();this.processClassBody(t,o);
let i=t.staticInitializerNames.map(c=>`${o}.${c}()`);a?this.tokens.appendCode(`, ${i.map(c=>`${c}, `).join("")}${o})`):t.staticInitializerNames.length>0&&this.tokens.appendCode(` ${i.map(c=>`${c};`).join(" ")}`)}processClassBody(t,a){let{headerInfo:o,
constructorInsertPos:r,constructorInitializerStatements:n,fields:i,instanceInitializerNames:c,rangesToRemove:p}=t,m=0,k=0,b=this.tokens.currentToken().contextId;if(b==null)throw new Error("Expected non-null context ID on class.");this.tokens.
copyExpectedToken(s.braceL),this.isReactHotLoaderTransformEnabled&&this.tokens.appendCode("__reactstandin__regenerateByEval(key, code) {this[key] = eval(code);}");let w=n.length+c.length>0;if(r===null&&w){let S=this.makeConstructorInitCode(
n,c,a);if(o.hasSuperclass){let O=this.nameManager.claimFreeName("args");this.tokens.appendCode(`constructor(...${O}) { super(...${O}); ${S}; }`)}else this.tokens.appendCode(`constructor() { ${S}; }`)}for(;!this.tokens.matchesContextIdAndLabel(
s.braceR,b);)if(m<i.length&&this.tokens.currentIndex()===i[m].start){let S=!1;for(this.tokens.matches1(s.bracketL)?this.tokens.copyTokenWithPrefix(`${i[m].initializerName}() {this`):this.tokens.matches1(s.string)||this.tokens.matches1(s.num)?
(this.tokens.copyTokenWithPrefix(`${i[m].initializerName}() {this[`),S=!0):this.tokens.copyTokenWithPrefix(`${i[m].initializerName}() {this.`);this.tokens.currentIndex()<i[m].end;)S&&this.tokens.currentIndex()===i[m].equalsIndex&&this.tokens.
appendCode("]"),this.processToken();this.tokens.appendCode("}"),m++}else if(k<p.length&&this.tokens.currentIndex()>=p[k].start){for(this.tokens.currentIndex()<p[k].end&&this.tokens.removeInitialToken();this.tokens.currentIndex()<p[k].end;)this.
tokens.removeToken();k++}else this.tokens.currentIndex()===r?(this.tokens.copyToken(),w&&this.tokens.appendCode(`;${this.makeConstructorInitCode(n,c,a)};`),this.processToken()):this.processToken();this.tokens.copyExpectedToken(s.braceR)}makeConstructorInitCode(t,a,o){
return[...t,...a.map(r=>`${o}.prototype.${r}.call(this)`)].join(";")}processPossibleArrowParamEnd(){if(this.tokens.matches2(s.parenR,s.colon)&&this.tokens.tokenAtRelativeIndex(1).isType){let t=this.tokens.currentIndex()+1;for(;this.tokens.tokens[t].
isType;)t++;if(this.tokens.matches1AtIndex(t,s.arrow)){for(this.tokens.removeInitialToken();this.tokens.currentIndex()<t;)this.tokens.removeToken();return this.tokens.replaceTokenTrimmingLeftWhitespace(") =>"),!0}}return!1}processPossibleAsyncArrowWithTypeParams(){
if(!this.tokens.matchesContextual(V._async)&&!this.tokens.matches1(s._async))return!1;let t=this.tokens.tokenAtRelativeIndex(1);if(t.type!==s.lessThan||!t.isType)return!1;let a=this.tokens.currentIndex()+1;for(;this.tokens.tokens[a].isType;)
a++;if(this.tokens.matches1AtIndex(a,s.parenL)){for(this.tokens.replaceToken("async ("),this.tokens.removeInitialToken();this.tokens.currentIndex()<a;)this.tokens.removeToken();return this.tokens.removeToken(),this.processBalancedCode(),this.
processToken(),!0}return!1}processPossibleTypeRange(){if(this.tokens.currentToken().isType){for(this.tokens.removeInitialToken();this.tokens.currentToken().isType;)this.tokens.removeToken();return!0}return!1}shiftMappings(t,a){for(let o=0;o<
t.length;o++){let r=t[o];r!==void 0&&(t[o]=r+a)}return t}};var Yz=ie(L_());function jy(e){let t=new Set;for(let a=0;a<e.tokens.length;a++)e.matches1AtIndex(a,s._import)&&!e.matches3AtIndex(a,s._import,s.name,s.eq)&&Zz(e,a,t);return t}function Zz(e,t,a){t++,!e.matches1AtIndex(t,s.parenL)&&(e.matches1AtIndex(t,s.name)&&
(a.add(e.identifierNameAtIndex(t)),t++,e.matches1AtIndex(t,s.comma)&&t++),e.matches1AtIndex(t,s.star)&&(t+=2,a.add(e.identifierNameAtIndex(t)),t++),e.matches1AtIndex(t,s.braceL)&&(t++,Qz(e,t,a)))}function Qz(e,t,a){for(;;){if(e.matches1AtIndex(
t,s.braceR))return;let o=Jn(e,t);if(t=o.endIndex,o.isType||a.add(o.rightName),e.matches2AtIndex(t,s.comma,s.braceR))return;if(e.matches1AtIndex(t,s.braceR))return;if(e.matches1AtIndex(t,s.comma))t++;else throw new Error(`Unexpected token: ${JSON.
stringify(e.tokens[t])}`)}}function I_(e,t){jA(t);try{let a=Jz(e,t),r=new ap(a,t.transforms,!!t.enableLegacyBabel5ModuleInterop,t).transform(),n={code:r.code};if(t.sourceMapOptions){if(!t.filePath)throw new Error("filePath must be specified when generating a source m\
ap.");n={...n,sourceMap:Wb(r,t.filePath,t.sourceMapOptions,e,a.tokenProcessor.tokens)}}return n}catch(a){throw t.filePath&&(a.message=`Error transforming ${t.filePath}: ${a.message}`),a}}function Jz(e,t){let a=t.transforms.includes("jsx"),o=t.transforms.includes("typescript"),r=t.transforms.includes("flow"),n=t.disableESTransforms===!0,i=w_(e,a,o,r),c=i.tokens,p=i.scopes,m=new Td(e,c),k=new vh(m),b=new Ud(e,c,r,n,k),w=!!t.enableLegacyTypeScriptModuleInterop,
S=null;return t.transforms.includes("imports")?(S=new Cd(m,b,w,t,t.transforms.includes("typescript"),!!t.keepUnusedImports,k),S.preprocessTokens(),xh(b,p,S.getGlobalNames()),t.transforms.includes("typescript")&&!t.keepUnusedImports&&S.pruneTypeOnlyImports()):
t.transforms.includes("typescript")&&!t.keepUnusedImports&&xh(b,p,jy(b)),{tokenProcessor:b,scopes:p,nameManager:m,importProcessor:S,helperManager:k}}var wk={};ra(wk,{Button:()=>yk,buttonVariants:()=>VD});function T_(e){var t,a,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(a=T_(e[t]))&&(o&&(o+=" "),o+=a)}else for(a in e)e[a]&&(o&&(o+=" "),o+=a);return o}
function $h(){for(var e,t,a=0,o="",r=arguments.length;a<r;a++)(e=arguments[a])&&(t=T_(e))&&(o&&(o+=" "),o+=t);return o}var A_=e=>typeof e=="boolean"?`${e}`:e===0?"0":e,R_=$h,Kl=(e,t)=>a=>{var o;if(t?.variants==null)return R_(e,a?.class,a?.className);let{variants:r,defaultVariants:n}=t,i=Object.keys(r).map(m=>{let k=a?.[m],b=n?.[m];if(k===null)return null;let w=A_(
k)||A_(b);return r[m][w]}),c=a&&Object.entries(a).reduce((m,k)=>{let[b,w]=k;return w===void 0||(m[b]=w),m},{}),p=t==null||(o=t.compoundVariants)===null||o===void 0?void 0:o.reduce((m,k)=>{let{class:b,className:w,...S}=k;return Object.entries(
S).every(O=>{let[H,B]=O;return Array.isArray(B)?B.includes({...n,...c}[H]):{...n,...c}[H]===B})?[...m,b,w]:m},[]);return R_(e,i,p,a?.class,a?.className)};var eF=(e,t)=>{let a=new Array(e.length+t.length);for(let o=0;o<e.length;o++)a[o]=e[o];for(let o=0;o<t.length;o++)a[e.length+o]=t[o];return a},tF=(e,t)=>({classGroupId:e,validator:t}),M_=(e=new Map,t=null,a)=>({nextPart:e,validators:t,classGroupId:a});var __=[],aF="arbitrary..",oF=e=>{let t=nF(e),{conflictingClassGroups:a,conflictingClassGroupModifiers:o}=e;return{getClassGroupId:i=>{if(i.startsWith("[")&&i.endsWith("]"))return rF(i);let c=i.split("-"),p=c[0]===""&&c.length>1?1:0;return P_(
c,p,t)},getConflictingClassGroupIds:(i,c)=>{if(c){let p=o[i],m=a[i];return p?m?eF(m,p):p:m||__}return a[i]||__}}},P_=(e,t,a)=>{if(e.length-t===0)return a.classGroupId;let r=e[t],n=a.nextPart.get(r);if(n){let m=P_(e,t+1,n);if(m)return m}let i=a.
validators;if(i===null)return;let c=t===0?e.join("-"):e.slice(t).join("-"),p=i.length;for(let m=0;m<p;m++){let k=i[m];if(k.validator(c))return k.classGroupId}},rF=e=>e.slice(1,-1).indexOf(":")===-1?void 0:(()=>{let t=e.slice(1,-1),a=t.indexOf(
":"),o=t.slice(0,a);return o?aF+o:void 0})(),nF=e=>{let{theme:t,classGroups:a}=e;return sF(a,t)},sF=(e,t)=>{let a=M_();for(let o in e){let r=e[o];$y(r,a,o,t)}return a},$y=(e,t,a,o)=>{let r=e.length;for(let n=0;n<r;n++){let i=e[n];lF(i,t,a,o)}},
lF=(e,t,a,o)=>{if(typeof e=="string"){iF(e,t,a);return}if(typeof e=="function"){uF(e,t,a,o);return}cF(e,t,a,o)},iF=(e,t,a)=>{let o=e===""?t:O_(t,e);o.classGroupId=a},uF=(e,t,a,o)=>{if(fF(e)){$y(e(o),t,a,o);return}t.validators===null&&(t.validators=
[]),t.validators.push(tF(a,e))},cF=(e,t,a,o)=>{let r=Object.entries(e),n=r.length;for(let i=0;i<n;i++){let[c,p]=r[i];$y(p,O_(t,c),a,o)}},O_=(e,t)=>{let a=e,o=t.split("-"),r=o.length;for(let n=0;n<r;n++){let i=o[n],c=a.nextPart.get(i);c||(c=
M_(),a.nextPart.set(i,c)),a=c}return a},fF=e=>"isThemeGetter"in e&&e.isThemeGetter===!0,dF=e=>{if(e<1)return{get:()=>{},set:()=>{}};let t=0,a=Object.create(null),o=Object.create(null),r=(n,i)=>{a[n]=i,t++,t>e&&(t=0,o=a,a=Object.create(null))};
return{get(n){let i=a[n];if(i!==void 0)return i;if((i=o[n])!==void 0)return r(n,i),i},set(n,i){n in a?a[n]=i:r(n,i)}}};var pF=[],E_=(e,t,a,o,r)=>({modifiers:e,hasImportantModifier:t,baseClassName:a,maybePostfixModifierPosition:o,isExternal:r}),mF=e=>{let{prefix:t,experimentalParseClassName:a}=e,o=r=>{let n=[],i=0,c=0,p=0,m,k=r.length;for(let B=0;B<k;B++){let L=r[B];
if(i===0&&c===0){if(L===":"){n.push(r.slice(p,B)),p=B+1;continue}if(L==="/"){m=B;continue}}if(L==="[")i++;else if(L==="]")i--;else if(L==="(")c++;else if(L===")")c--;else if(L==="\\")B++;else if(L==='"'||L==="'")for(;++B<k;){let T=r[B];if(T===
"\\")B++;else if(T===L)break}}let b=n.length===0?r:r.slice(p),w=b,S=!1;b.endsWith("!")?(w=b.slice(0,-1),S=!0):b.startsWith("!")&&(w=b.slice(1),S=!0);let O=S&&b.startsWith("!")?1:0,H=m&&m>p?m-p-O:void 0;return E_(n,S,w,H)};if(t){let r=t+":",
n=o;o=i=>i.startsWith(r)?n(i.slice(r.length)):E_(pF,!1,i,void 0,!0)}if(a){let r=o;o=n=>a({className:n,parseClassName:r})}return o},hF=e=>{let t=new Map;return e.orderSensitiveModifiers.forEach((a,o)=>{t.set(a,1e6+o)}),a=>{let o=[],r=[];for(let n=0;n<
a.length;n++){let i=a[n],c=i[0]==="[",p=t.has(i);c||p?(r.length>0&&(r.sort(),o.push(...r),r=[]),o.push(i)):r.push(i)}return r.length>0&&(r.sort(),o.push(...r)),o}},gF=e=>({cache:dF(e.cacheSize),parseClassName:mF(e),sortModifiers:hF(e),postfixLookupClassGroupIds:vF(
e),...oF(e)}),vF=e=>{let t=Object.create(null),a=e.postfixLookupClassGroups;if(a)for(let o=0;o<a.length;o++)t[a[o]]=!0;return t},xF=/\s+/,bF=(e,t)=>{let{parseClassName:a,getClassGroupId:o,getConflictingClassGroupIds:r,sortModifiers:n,postfixLookupClassGroupIds:i}=t,
c=[],p=e.trim().split(xF),m="";for(let k=p.length-1;k>=0;k-=1){let b=p[k],{isExternal:w,modifiers:S,hasImportantModifier:O,baseClassName:H,maybePostfixModifierPosition:B}=a(b);if(w){m=b+(m.length>0?" "+m:m);continue}let L=!!B,T;if(L){let Q=H.
substring(0,B);T=o(Q);let X=T&&i[T]?o(H):void 0;X&&X!==T&&(T=X,L=!1)}else T=o(H);if(!T){if(!L){m=b+(m.length>0?" "+m:m);continue}if(T=o(H),!T){m=b+(m.length>0?" "+m:m);continue}L=!1}let E=S.length===0?"":S.length===1?S[0]:n(S).join(":"),q=O?
E+"!":E,G=q+T;if(c.indexOf(G)>-1)continue;c.push(G);let Y=r(T,L);for(let Q=0;Q<Y.length;++Q){let X=Y[Q];c.push(q+X)}m=b+(m.length>0?" "+m:m)}return m},yF=(...e)=>{let t=0,a,o,r="";for(;t<e.length;)(a=e[t++])&&(o=N_(a))&&(r&&(r+=" "),r+=o);return r},
N_=e=>{if(typeof e=="string")return e;let t,a="";for(let o=0;o<e.length;o++)e[o]&&(t=N_(e[o]))&&(a&&(a+=" "),a+=t);return a},wF=(e,...t)=>{let a,o,r,n,i=p=>{let m=t.reduce((k,b)=>b(k),e());return a=gF(m),o=a.cache.get,r=a.cache.set,n=c,c(p)},
c=p=>{let m=o(p);if(m)return m;let k=bF(p,a);return r(p,k),k};return n=i,(...p)=>n(yF(...p))},kF=[],Za=e=>{let t=a=>a[e]||kF;return t.isThemeGetter=!0,t.themeKey=e,t},B_=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,z_=/^\((?:(\w[\w-]*):)?(.+)\)$/i,SF=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
CF=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,LF=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,F_=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,
IF=/^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,TF=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,AF=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
Xl=e=>SF.test(e),Rt=e=>!!e&&!Number.isNaN(Number(e)),as=e=>!!e&&Number.isInteger(Number(e)),Gy=e=>e.endsWith("%")&&Rt(e.slice(0,-1)),Gs=e=>CF.test(e),q_=()=>!0,RF=e=>LF.test(e)&&!F_.test(e),_F=e=>IF.test(e)&&!F_.test(e),Ky=()=>!1,EF=e=>TF.test(
e),DF=e=>AF.test(e),MF=e=>!Be(e)&&!je(e),PF=e=>e.startsWith("@container")&&(e[10]==="/"&&e[11]!==void 0||e[11]==="s"&&e[16]!==void 0&&e.startsWith("-size/",10)||e[11]==="n"&&e[18]!==void 0&&e.startsWith("-normal/",10)),OF=e=>$s(e,V_,Ky),Be=e=>B_.
test(e),Wi=e=>$s(e,j_,RF),NF=e=>$s(e,G_,_F),BF=e=>$s(e,KF,Rt),zF=e=>$s(e,K_,q_),FF=e=>$s(e,$_,Ky),qF=e=>$s(e,U_,Ky),UF=e=>$s(e,H_,DF),Kh=e=>$s(e,X_,EF),je=e=>z_.test(e),zc=e=>Wl(e,j_),HF=e=>Wl(e,G_,!0),VF=e=>Wl(e,$_),D_=e=>Wl(e,U_),jF=e=>Wl(
e,V_),GF=e=>Wl(e,H_),Xh=e=>Wl(e,X_,!0),$F=e=>Wl(e,K_,!0),$s=(e,t,a)=>{let o=B_.exec(e);return o?o[1]?t(o[1]):a(o[2]):!1},Wl=(e,t,a=!1)=>{let o=z_.exec(e);return o?o[1]?t(o[1]):a:!1},U_=e=>e==="position"||e==="percentage",H_=e=>e==="image"||
e==="url",V_=e=>e==="length"||e==="size"||e==="bg-size",j_=e=>e==="length",G_=e=>e!=="color",KF=e=>e==="number",$_=e=>e==="family-name",K_=e=>e==="number"||e==="weight",X_=e=>e==="shadow";var XF=()=>{let e=Za("color"),t=Za("font"),a=Za("text"),o=Za("font-weight"),r=Za("tracking"),n=Za("leading"),i=Za("breakpoint"),c=Za("container"),p=Za("spacing"),m=Za("radius"),k=Za("shadow"),b=Za("inset-shadow"),w=Za("text-shadow"),S=Za("d\
rop-shadow"),O=Za("blur"),H=Za("perspective"),B=Za("aspect"),L=Za("ease"),T=Za("animate"),E=()=>["auto","avoid","all","avoid-page","page","left","right","column"],q=()=>["center","top","bottom","left","right","top-left","left-top","top-righ\
t","right-top","bottom-right","right-bottom","bottom-left","left-bottom"],G=()=>[...q(),je,Be],Y=()=>["auto","hidden","clip","visible","scroll"],Q=()=>["auto","contain","none"],X=()=>[je,Be,p],ne=()=>[Xl,"full","auto",...X()],de=()=>[as,"no\
ne","subgrid",je,Be],Se=()=>["auto",{span:["full",as,je,Be]},as,je,Be],Ae=()=>[as,"auto",je,Be],Ne=()=>["auto","min","max","fr",je,Be],De=()=>["start","end","center","between","around","evenly","stretch","baseline","center-safe","end-safe"],
$e=()=>["start","end","center","stretch","center-safe","end-safe"],xe=()=>["auto",...X()],ze=()=>[Xl,"auto","full","dvw","dvh","lvw","lvh","svw","svh","min","max","fit",...X()],_e=()=>[c,Xl,"screen","full","dvw","lvw","svw","min","max","fit",
...X()],Pe=()=>[Xl,"screen","full","lh","dvh","lvh","svh","min","max","fit",...X()],le=()=>[e,je,Be],tt=()=>[...q(),D_,qF,{position:[je,Be]}],bt=()=>["no-repeat",{repeat:["","x","y","space","round"]}],Ft=()=>["auto","cover","contain",jF,OF,
{size:[je,Be]}],Ye=()=>[Gy,zc,Wi],Ee=()=>["","none","full",m,je,Be],me=()=>["",Rt,zc,Wi],lt=()=>["solid","dashed","dotted","double"],It=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","\
soft-light","difference","exclusion","hue","saturation","color","luminosity"],Fe=()=>[Rt,Gy,HF,NF],qe=()=>["","none",O,je,Be],Tt=()=>["none",Rt,je,Be],kt=()=>["none",Rt,je,Be],Ze=()=>[Rt,je,Be],it=()=>[Xl,"full",...X()];return{cacheSize:500,
theme:{animate:["spin","ping","pulse","bounce"],aspect:["video"],blur:[Gs],breakpoint:[Gs],color:[q_],container:[Gs],"drop-shadow":[Gs],ease:["in","out","in-out"],font:[MF],"font-weight":["thin","extralight","light","normal","medium","semib\
old","bold","extrabold","black"],"inset-shadow":[Gs],leading:["none","tight","snug","normal","relaxed","loose"],perspective:["dramatic","near","normal","midrange","distant","none"],radius:[Gs],shadow:[Gs],spacing:["px",Rt],text:[Gs],"text-s\
hadow":[Gs],tracking:["tighter","tight","normal","wide","wider","widest"]},classGroups:{aspect:[{aspect:["auto","square",Xl,Be,je,B]}],container:["container"],"container-type":[{"@container":["","normal","size",je,Be]}],"container-named":[PF],
columns:[{columns:[Rt,"auto",Be,je,c]}],"break-after":[{"break-after":E()}],"break-before":[{"break-before":E()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","c\
lone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table\
-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],sr:["sr-only"],"not-sr":["not-sr-only"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],
isolation:["isolate","isolation-auto"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:G()}],overflow:[{overflow:Y()}],"overflow-x":[{"overflow-x":Y()}],"overflow-y":[{"overflow-y":Y()}],overscroll:[
{overscroll:Q()}],"overscroll-x":[{"overscroll-x":Q()}],"overscroll-y":[{"overscroll-y":Q()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:ne()}],"inset-x":[{"inset-x":ne()}],"inset-y":[{"inset-y":ne()}],start:[{
"inset-s":ne(),start:ne()}],end:[{"inset-e":ne(),end:ne()}],"inset-bs":[{"inset-bs":ne()}],"inset-be":[{"inset-be":ne()}],top:[{top:ne()}],right:[{right:ne()}],bottom:[{bottom:ne()}],left:[{left:ne()}],visibility:["visible","invisible","col\
lapse"],z:[{z:[as,"auto",je,Be]}],basis:[{basis:[Xl,"full","auto",c,...X()]}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["nowrap","wrap","wrap-reverse"]}],flex:[{flex:[Rt,Xl,"auto","initial","non\
e",je,Be]}],grow:[{grow:["",Rt,je,Be]}],shrink:[{shrink:["",Rt,je,Be]}],order:[{order:[as,"first","last","none",je,Be]}],"grid-cols":[{"grid-cols":de()}],"col-start-end":[{col:Se()}],"col-start":[{"col-start":Ae()}],"col-end":[{"col-end":Ae()}],
"grid-rows":[{"grid-rows":de()}],"row-start-end":[{row:Se()}],"row-start":[{"row-start":Ae()}],"row-end":[{"row-end":Ae()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":Ne()}],"auto-row\
s":[{"auto-rows":Ne()}],gap:[{gap:X()}],"gap-x":[{"gap-x":X()}],"gap-y":[{"gap-y":X()}],"justify-content":[{justify:[...De(),"normal"]}],"justify-items":[{"justify-items":[...$e(),"normal"]}],"justify-self":[{"justify-self":["auto",...$e()]}],
"align-content":[{content:["normal",...De()]}],"align-items":[{items:[...$e(),{baseline:["","last"]}]}],"align-self":[{self:["auto",...$e(),{baseline:["","last"]}]}],"place-content":[{"place-content":De()}],"place-items":[{"place-items":[...$e(),
"baseline"]}],"place-self":[{"place-self":["auto",...$e()]}],p:[{p:X()}],px:[{px:X()}],py:[{py:X()}],ps:[{ps:X()}],pe:[{pe:X()}],pbs:[{pbs:X()}],pbe:[{pbe:X()}],pt:[{pt:X()}],pr:[{pr:X()}],pb:[{pb:X()}],pl:[{pl:X()}],m:[{m:xe()}],mx:[{mx:xe()}],
my:[{my:xe()}],ms:[{ms:xe()}],me:[{me:xe()}],mbs:[{mbs:xe()}],mbe:[{mbe:xe()}],mt:[{mt:xe()}],mr:[{mr:xe()}],mb:[{mb:xe()}],ml:[{ml:xe()}],"space-x":[{"space-x":X()}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":X()}],"space-\
y-reverse":["space-y-reverse"],size:[{size:ze()}],"inline-size":[{inline:["auto",..._e()]}],"min-inline-size":[{"min-inline":["auto",..._e()]}],"max-inline-size":[{"max-inline":["none",..._e()]}],"block-size":[{block:["auto",...Pe()]}],"min\
-block-size":[{"min-block":["auto",...Pe()]}],"max-block-size":[{"max-block":["none",...Pe()]}],w:[{w:[c,"screen",...ze()]}],"min-w":[{"min-w":[c,"screen","none",...ze()]}],"max-w":[{"max-w":[c,"screen","none","prose",{screen:[i]},...ze()]}],
h:[{h:["screen","lh",...ze()]}],"min-h":[{"min-h":["screen","lh","none",...ze()]}],"max-h":[{"max-h":["screen","lh","none",...ze()]}],"font-size":[{text:["base",a,zc,Wi]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":[
"italic","not-italic"],"font-weight":[{font:[o,$F,zF]}],"font-stretch":[{"font-stretch":["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded",Gy,Be]}],"font-f\
amily":[{font:[VF,FF,t]}],"font-features":[{"font-features":[Be]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","t\
abular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:[r,je,Be]}],"line-clamp":[{"line-clamp":[Rt,"none",je,Be]}],leading:[{leading:["none",n,...X()]}],"list-image":[{"list-image":["none",je,Be]}],"list\
-style-position":[{list:["inside","outside"]}],"list-style-type":[{list:["disc","decimal","none",je,Be]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"placeholder-color":[{placeholder:le()}],"text-color":[{text:le()}],
"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...lt(),"wavy"]}],"text-decoration-thickness":[{decoration:[Rt,"from-font","auto",zc,D_,Wi]}],"text-decoration-color":[{decoration:le()}],
"underline-offset":[{"underline-offset":[Rt,"auto",je,Be]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],
indent:[{indent:X()}],"tab-size":[{tab:[as,je,Be]}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",je,Be]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-s\
paces"]}],break:[{break:["normal","words","all","keep"]}],wrap:[{wrap:["break-word","anywhere","normal"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",je,Be]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg\
-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:tt()}],"bg-repeat":[{bg:bt()}],"bg-size":[{bg:Ft()}],"bg-image":[{bg:["none",{linear:[{to:["t","tr","r",
"br","b","bl","l","tl"]},as,je,Be],radial:["",je,Be],conic:["",as,je,Be]},GF,UF]}],"bg-color":[{bg:le()}],"gradient-from-pos":[{from:Ye()}],"gradient-via-pos":[{via:Ye()}],"gradient-to-pos":[{to:Ye()}],"gradient-from":[{from:le()}],"gradien\
t-via":[{via:le()}],"gradient-to":[{to:le()}],rounded:[{rounded:Ee()}],"rounded-s":[{"rounded-s":Ee()}],"rounded-e":[{"rounded-e":Ee()}],"rounded-t":[{"rounded-t":Ee()}],"rounded-r":[{"rounded-r":Ee()}],"rounded-b":[{"rounded-b":Ee()}],"rou\
nded-l":[{"rounded-l":Ee()}],"rounded-ss":[{"rounded-ss":Ee()}],"rounded-se":[{"rounded-se":Ee()}],"rounded-ee":[{"rounded-ee":Ee()}],"rounded-es":[{"rounded-es":Ee()}],"rounded-tl":[{"rounded-tl":Ee()}],"rounded-tr":[{"rounded-tr":Ee()}],"\
rounded-br":[{"rounded-br":Ee()}],"rounded-bl":[{"rounded-bl":Ee()}],"border-w":[{border:me()}],"border-w-x":[{"border-x":me()}],"border-w-y":[{"border-y":me()}],"border-w-s":[{"border-s":me()}],"border-w-e":[{"border-e":me()}],"border-w-bs":[
{"border-bs":me()}],"border-w-be":[{"border-be":me()}],"border-w-t":[{"border-t":me()}],"border-w-r":[{"border-r":me()}],"border-w-b":[{"border-b":me()}],"border-w-l":[{"border-l":me()}],"divide-x":[{"divide-x":me()}],"divide-x-reverse":["d\
ivide-x-reverse"],"divide-y":[{"divide-y":me()}],"divide-y-reverse":["divide-y-reverse"],"border-style":[{border:[...lt(),"hidden","none"]}],"divide-style":[{divide:[...lt(),"hidden","none"]}],"border-color":[{border:le()}],"border-color-x":[
{"border-x":le()}],"border-color-y":[{"border-y":le()}],"border-color-s":[{"border-s":le()}],"border-color-e":[{"border-e":le()}],"border-color-bs":[{"border-bs":le()}],"border-color-be":[{"border-be":le()}],"border-color-t":[{"border-t":le()}],
"border-color-r":[{"border-r":le()}],"border-color-b":[{"border-b":le()}],"border-color-l":[{"border-l":le()}],"divide-color":[{divide:le()}],"outline-style":[{outline:[...lt(),"none","hidden"]}],"outline-offset":[{"outline-offset":[Rt,je,Be]}],
"outline-w":[{outline:["",Rt,zc,Wi]}],"outline-color":[{outline:le()}],shadow:[{shadow:["","inner","none",k,Xh,Kh]}],"shadow-color":[{shadow:le()}],"inset-shadow":[{"inset-shadow":["none",b,Xh,Kh]}],"inset-shadow-color":[{"inset-shadow":le()}],
"ring-w":[{ring:me()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:le()}],"ring-offset-w":[{"ring-offset":[Rt,Wi]}],"ring-offset-color":[{"ring-offset":le()}],"inset-ring-w":[{"inset-ring":me()}],"inset-ring-color":[{"inset-ring":le()}],
"text-shadow":[{"text-shadow":["none",w,Xh,Kh]}],"text-shadow-color":[{"text-shadow":le()}],opacity:[{opacity:[Rt,je,Be]}],"mix-blend":[{"mix-blend":[...It(),"plus-darker","plus-lighter"]}],"bg-blend":[{"bg-blend":It()}],"mask-clip":[{"mask\
-clip":["border","padding","content","fill","stroke","view"]},"mask-no-clip"],"mask-composite":[{mask:["add","subtract","intersect","exclude"]}],"mask-image-linear-pos":[{"mask-linear":[Rt]}],"mask-image-linear-from-pos":[{"mask-linear-from":Fe()}],
"mask-image-linear-to-pos":[{"mask-linear-to":Fe()}],"mask-image-linear-from-color":[{"mask-linear-from":le()}],"mask-image-linear-to-color":[{"mask-linear-to":le()}],"mask-image-t-from-pos":[{"mask-t-from":Fe()}],"mask-image-t-to-pos":[{"m\
ask-t-to":Fe()}],"mask-image-t-from-color":[{"mask-t-from":le()}],"mask-image-t-to-color":[{"mask-t-to":le()}],"mask-image-r-from-pos":[{"mask-r-from":Fe()}],"mask-image-r-to-pos":[{"mask-r-to":Fe()}],"mask-image-r-from-color":[{"mask-r-fro\
m":le()}],"mask-image-r-to-color":[{"mask-r-to":le()}],"mask-image-b-from-pos":[{"mask-b-from":Fe()}],"mask-image-b-to-pos":[{"mask-b-to":Fe()}],"mask-image-b-from-color":[{"mask-b-from":le()}],"mask-image-b-to-color":[{"mask-b-to":le()}],"\
mask-image-l-from-pos":[{"mask-l-from":Fe()}],"mask-image-l-to-pos":[{"mask-l-to":Fe()}],"mask-image-l-from-color":[{"mask-l-from":le()}],"mask-image-l-to-color":[{"mask-l-to":le()}],"mask-image-x-from-pos":[{"mask-x-from":Fe()}],"mask-imag\
e-x-to-pos":[{"mask-x-to":Fe()}],"mask-image-x-from-color":[{"mask-x-from":le()}],"mask-image-x-to-color":[{"mask-x-to":le()}],"mask-image-y-from-pos":[{"mask-y-from":Fe()}],"mask-image-y-to-pos":[{"mask-y-to":Fe()}],"mask-image-y-from-colo\
r":[{"mask-y-from":le()}],"mask-image-y-to-color":[{"mask-y-to":le()}],"mask-image-radial":[{"mask-radial":[je,Be]}],"mask-image-radial-from-pos":[{"mask-radial-from":Fe()}],"mask-image-radial-to-pos":[{"mask-radial-to":Fe()}],"mask-image-r\
adial-from-color":[{"mask-radial-from":le()}],"mask-image-radial-to-color":[{"mask-radial-to":le()}],"mask-image-radial-shape":[{mask:["circle","ellipse"]}],"mask-image-radial-size":[{"mask-radial":[{closest:["side","corner"],farthest:["sid\
e","corner"]}]}],"mask-image-radial-pos":[{"mask-radial-at":q()}],"mask-image-conic-pos":[{"mask-conic":[Rt]}],"mask-image-conic-from-pos":[{"mask-conic-from":Fe()}],"mask-image-conic-to-pos":[{"mask-conic-to":Fe()}],"mask-image-conic-from-\
color":[{"mask-conic-from":le()}],"mask-image-conic-to-color":[{"mask-conic-to":le()}],"mask-mode":[{mask:["alpha","luminance","match"]}],"mask-origin":[{"mask-origin":["border","padding","content","fill","stroke","view"]}],"mask-position":[
{mask:tt()}],"mask-repeat":[{mask:bt()}],"mask-size":[{mask:Ft()}],"mask-type":[{"mask-type":["alpha","luminance"]}],"mask-image":[{mask:["none",je,Be]}],filter:[{filter:["","none",je,Be]}],blur:[{blur:qe()}],brightness:[{brightness:[Rt,je,
Be]}],contrast:[{contrast:[Rt,je,Be]}],"drop-shadow":[{"drop-shadow":["","none",S,Xh,Kh]}],"drop-shadow-color":[{"drop-shadow":le()}],grayscale:[{grayscale:["",Rt,je,Be]}],"hue-rotate":[{"hue-rotate":[Rt,je,Be]}],invert:[{invert:["",Rt,je,Be]}],
saturate:[{saturate:[Rt,je,Be]}],sepia:[{sepia:["",Rt,je,Be]}],"backdrop-filter":[{"backdrop-filter":["","none",je,Be]}],"backdrop-blur":[{"backdrop-blur":qe()}],"backdrop-brightness":[{"backdrop-brightness":[Rt,je,Be]}],"backdrop-contrast":[
{"backdrop-contrast":[Rt,je,Be]}],"backdrop-grayscale":[{"backdrop-grayscale":["",Rt,je,Be]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[Rt,je,Be]}],"backdrop-invert":[{"backdrop-invert":["",Rt,je,Be]}],"backdrop-opacity":[{"backdrop-op\
acity":[Rt,je,Be]}],"backdrop-saturate":[{"backdrop-saturate":[Rt,je,Be]}],"backdrop-sepia":[{"backdrop-sepia":["",Rt,je,Be]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":X()}],"border-spacing-x":[
{"border-spacing-x":X()}],"border-spacing-y":[{"border-spacing-y":X()}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["","all","colors","opacity","shadow","transform","none",je,Be]}],
"transition-behavior":[{transition:["normal","discrete"]}],duration:[{duration:[Rt,"initial",je,Be]}],ease:[{ease:["linear","initial",L,je,Be]}],delay:[{delay:[Rt,je,Be]}],animate:[{animate:["none",T,je,Be]}],backface:[{backface:["hidden","\
visible"]}],perspective:[{perspective:[H,je,Be]}],"perspective-origin":[{"perspective-origin":G()}],rotate:[{rotate:Tt()}],"rotate-x":[{"rotate-x":Tt()}],"rotate-y":[{"rotate-y":Tt()}],"rotate-z":[{"rotate-z":Tt()}],scale:[{scale:kt()}],"sc\
ale-x":[{"scale-x":kt()}],"scale-y":[{"scale-y":kt()}],"scale-z":[{"scale-z":kt()}],"scale-3d":["scale-3d"],skew:[{skew:Ze()}],"skew-x":[{"skew-x":Ze()}],"skew-y":[{"skew-y":Ze()}],transform:[{transform:[je,Be,"","none","gpu","cpu"]}],"tran\
sform-origin":[{origin:G()}],"transform-style":[{transform:["3d","flat"]}],translate:[{translate:it()}],"translate-x":[{"translate-x":it()}],"translate-y":[{"translate-y":it()}],"translate-z":[{"translate-z":it()}],"translate-none":["transl\
ate-none"],zoom:[{zoom:[as,je,Be]}],accent:[{accent:le()}],appearance:[{appearance:["none","auto"]}],"caret-color":[{caret:le()}],"color-scheme":[{scheme:["normal","dark","light","light-dark","only-dark","only-light"]}],cursor:[{cursor:["au\
to","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s\
-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",je,Be]}],"field-sizing":[{"field-sizing":["fixed","content"]}],"pointer-events":[{"pointer-events":[
"auto","none"]}],resize:[{resize:["none","","y","x"]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scrollbar-thumb-color":[{"scrollbar-thumb":le()}],"scrollbar-track-color":[{"scrollbar-track":le()}],"scrollbar-gutter":[{"scrollbar-gutt\
er":["auto","stable","both"]}],"scrollbar-w":[{scrollbar:["auto","thin","none"]}],"scroll-m":[{"scroll-m":X()}],"scroll-mx":[{"scroll-mx":X()}],"scroll-my":[{"scroll-my":X()}],"scroll-ms":[{"scroll-ms":X()}],"scroll-me":[{"scroll-me":X()}],
"scroll-mbs":[{"scroll-mbs":X()}],"scroll-mbe":[{"scroll-mbe":X()}],"scroll-mt":[{"scroll-mt":X()}],"scroll-mr":[{"scroll-mr":X()}],"scroll-mb":[{"scroll-mb":X()}],"scroll-ml":[{"scroll-ml":X()}],"scroll-p":[{"scroll-p":X()}],"scroll-px":[{
"scroll-px":X()}],"scroll-py":[{"scroll-py":X()}],"scroll-ps":[{"scroll-ps":X()}],"scroll-pe":[{"scroll-pe":X()}],"scroll-pbs":[{"scroll-pbs":X()}],"scroll-pbe":[{"scroll-pbe":X()}],"scroll-pt":[{"scroll-pt":X()}],"scroll-pr":[{"scroll-pr":X()}],
"scroll-pb":[{"scroll-pb":X()}],"scroll-pl":[{"scroll-pl":X()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["man\
datory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],
"will-change":[{"will-change":["auto","scroll","contents","transform",je,Be]}],fill:[{fill:["none",...le()]}],"stroke-w":[{stroke:[Rt,zc,Wi,BF]}],stroke:[{stroke:["none",...le()]}],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},
conflictingClassGroups:{"container-named":["container-type"],overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","inset-bs","inset-be","start","end","top","right","bottom","left"],"inse\
t-x":["start","end","right","left"],"inset-y":["inset-bs","inset-be","top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],"place-content":["align-content","justify-content"],"place-items":["align-items","justify-items"],"pla\
ce-self":["align-self","justify-self"],p:["px","py","ps","pe","pbs","pbe","pt","pr","pb","pl"],px:["ps","pe","pr","pl"],py:["pbs","pbe","pt","pb"],m:["mx","my","ms","me","mbs","mbe","mt","mr","mb","ml"],mx:["ms","me","mr","ml"],my:["mbs","m\
be","mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-\
spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],sr:["not-sr","position","size","w","h","p","px","py","ps","pe","pbs","pbe","pt","pr","pb","pl","m","mx","my","ms","me","mbs","mbe","mt","mr","mb","ml",
"overflow","overflow-x","overflow-y","whitespace"],"not-sr":["sr"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","\
rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","\
rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-x","border-w-y","border-w-s","border-w-e","border-w-bs","border-w-be","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-s",
"border-w-e","border-w-r","border-w-l"],"border-w-y":["border-w-bs","border-w-be","border-w-t","border-w-b"],"border-color":["border-color-x","border-color-y","border-color-s","border-color-e","border-color-bs","border-color-be","border-col\
or-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-s","border-color-e","border-color-r","border-color-l"],"border-color-y":["border-color-bs","border-color-be","border-color-t","border-color-b"],"mask-\
image-x-from-pos":["mask-image-r-from-pos","mask-image-l-from-pos"],"mask-image-x-to-pos":["mask-image-r-to-pos","mask-image-l-to-pos"],"mask-image-x-from-color":["mask-image-r-from-color","mask-image-l-from-color"],"mask-image-x-to-color":[
"mask-image-r-to-color","mask-image-l-to-color"],"mask-image-y-from-pos":["mask-image-t-from-pos","mask-image-b-from-pos"],"mask-image-y-to-pos":["mask-image-t-to-pos","mask-image-b-to-pos"],"mask-image-y-from-color":["mask-image-t-from-col\
or","mask-image-b-from-color"],"mask-image-y-to-color":["mask-image-t-to-color","mask-image-b-to-color"],translate:["translate-x","translate-y","translate-none"],"translate-none":["translate","translate-x","translate-y","translate-z"],"scro\
ll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mbs","scroll-mbe","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-ms","scroll-me","scroll-mr","scroll-ml"],"scroll-my":["scroll-mbs","scroll-mbe","scroll-m\
t","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pbs","scroll-pbe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-ps","scroll-pe","scroll-pr","scroll-pl"],"scroll-py":["scroll-pbs","\
scroll-pbe","scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]},postfixLookupClassGroups:["container-type"],orderSensitiveModifiers:[
"*","**","after","backdrop","before","details-content","file","first-letter","first-line","marker","placeholder","selection"]}};var W_=wF(XF);function Ce(...e){return W_($h(e))}var iq=ie(ot(),1);var iE=ie(ot(),1),uE=ie(vi(),1);var Yl={};ra(Yl,{Root:()=>ZF,Slot:()=>ZF,Slottable:()=>QF,createSlot:()=>To,createSlottable:()=>Yy});var Io=ie(ot(),1);var Y_=ie(ot(),1),WF=Object.defineProperty,Wy=(e,t)=>WF(e,"name",{value:t,configurable:!0});function Xy(e,t){if(typeof e=="function")return e(t);e!=null&&(e.current=t)}Wy(Xy,"setRef");function Z_(...e){return t=>{let a=!1,o=e.map(r=>{let n=Xy(
r,t);return!a&&typeof n=="function"&&(a=!0),n});if(a)return()=>{for(let r=0;r<o.length;r++){let n=o[r];typeof n=="function"?n():Xy(e[r],null)}}}}Wy(Z_,"composeRefs");function vt(...e){return Y_.useCallback(Z_(...e),e)}Wy(vt,"useComposedRefs");var YF=Object.defineProperty,Br=(e,t)=>YF(e,"name",{value:t,configurable:!0});function To(e){let t=Io.forwardRef((a,o)=>{let{children:r,...n}=a,i=null,c=!1,p=[];r=oE(r),Io.Children.forEach(r,w=>{if(tE(w)){c=!0;let S=w,O="child"in S.props?S.
props.child:S.props.children;for(;Zy(O)&&typeof Wh=="function";)O=Wh(O._payload);i=JF(S,O),p.push(i?.props?.children)}else p.push(w)}),i?i=Io.cloneElement(i,void 0,p):!c&&Io.Children.count(r)===1&&Io.isValidElement(r)&&(i=r);let m=i?eE(i):void 0,
k=vt(o,m);if(!i){if(r||r===0)throw new Error(c?aq(e):tq(e));return r}let b=J_(n,i.props??{});return i.type!==Io.Fragment&&(b.ref=o?k:m),Io.cloneElement(i,b)});return t.displayName=`${e}.Slot`,t}Br(To,"createSlot");var ZF=To("Slot"),Q_=Symbol.
for("radix.slottable");function Yy(e){let t=Br(a=>"child"in a?a.children(a.child):a.children,"Slottable");return t.displayName=`${e}.Slottable`,t.__radixId=Q_,t}Br(Yy,"createSlottable");var QF=Yy("Slottable"),JF=Br((e,t)=>"child"in e.props?
Io.isValidElement(t)?Io.cloneElement(t,void 0,e.props.children(t.props.children)):null:Io.isValidElement(t)?t:null,"getSlottableElementFromSlottable");function J_(e,t){let a={...t};for(let o in t){let r=e[o],n=t[o];/^on[A-Z]/.test(o)?r&&n?a[o]=
(...c)=>{let p=n(...c);return r(...c),p}:r&&(a[o]=r):o==="style"?a[o]={...r,...n}:o==="className"?a[o]=[r,n].filter(Boolean).join(" "):o==="aria-describedby"&&(a[o]=rE(n,r))}return{...e,...a}}Br(J_,"mergeProps");function eE(e){let t=Object.
getOwnPropertyDescriptor(e.props,"ref")?.get,a=t&&"isReactWarning"in t&&t.isReactWarning;return a?e.ref:(t=Object.getOwnPropertyDescriptor(e,"ref")?.get,a=t&&"isReactWarning"in t&&t.isReactWarning,a?e.props.ref:e.props.ref||e.ref)}Br(eE,"ge\
tElementRef");function tE(e){return Io.isValidElement(e)&&typeof e.type=="function"&&"__radixId"in e.type&&e.type.__radixId===Q_}Br(tE,"isSlottable");var eq=Symbol.for("react.lazy");function Zy(e){return e!=null&&typeof e=="object"&&"$$type\
of"in e&&e.$$typeof===eq&&"_payload"in e&&aE(e._payload)}Br(Zy,"isLazyComponent");function aE(e){return typeof e=="object"&&e!==null&&"then"in e}Br(aE,"isPromiseLike");function oE(e){let t=e;for(;Zy(t)&&typeof Wh=="function";)t=Wh(t._payload);
return t}Br(oE,"useUnwrappedLazy");function rE(...e){let t=new Set;for(let a of e)if(typeof a=="string")for(let o of String(a).trim().split(/\s+/))o&&t.add(o);return t.size>0?Array.from(t).join(" "):void 0}Br(rE,"concatAriaDescribedby");var tq=Br(
e=>`${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,"createSlotError"),aq=Br(e=>`${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,"c\
reateSlottableError"),Wh=Io[" use ".trim().toString()];var cE=ie(Xe(),1),nq=Object.defineProperty,sq=(e,t)=>nq(e,"name",{value:t,configurable:!0}),lq=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],We=lq.reduce((e,t)=>{let a=To(`Primiti\
ve.${t}`),o=iE.forwardRef((r,n)=>{let{asChild:i,...c}=r,p=i?a:t;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),(0,cE.jsx)(p,{...c,ref:n})});return o.displayName=`Primitive.${t}`,{...e,[t]:o}},{});function rp(e,t){e&&uE.flushSync(
()=>e.dispatchEvent(t))}sq(rp,"dispatchDiscreteCustomEvent");var uq=ie(Xe(),1);var fE=Object.freeze({position:"absolute",border:0,width:1,height:1,padding:0,margin:-1,overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap",wordWrap:"normal"});var nn=ie(ot(),1),Qy=ie(Xe(),1),cq=Object.defineProperty,rn=(e,t)=>cq(e,"name",{value:t,configurable:!0});function fq(e,t){let a=nn.createContext(t);a.displayName=e+"Context";let o=rn(n=>{let{children:i,...c}=n,p=nn.useMemo(()=>c,Object.values(
c));return(0,Qy.jsx)(a.Provider,{value:p,children:i})},"Provider");o.displayName=e+"Provider";function r(n,i={}){let{optional:c=!1}=i,p=nn.useContext(a);if(p)return p;if(t!==void 0)return t;if(!c)throw new Error(`\`${n}\` must be used within\
 \`${e}\``)}return rn(r,"useContext"),[o,r]}rn(fq,"createContext");function Ia(e,t=[]){let a=[];function o(n,i){let c=nn.createContext(i);c.displayName=n+"Context";let p=a.length;a=[...a,i];let m=rn(b=>{let{scope:w,children:S,...O}=b,H=w?.[e]?.[p]||
c,B=nn.useMemo(()=>O,Object.values(O));return(0,Qy.jsx)(H.Provider,{value:B,children:S})},"Provider");m.displayName=n+"Provider";function k(b,w,S={}){let{optional:O=!1}=S,H=w?.[e]?.[p]||c,B=nn.useContext(H);if(B)return B;if(i!==void 0)return i;
if(!O)throw new Error(`\`${b}\` must be used within \`${n}\``)}return rn(k,"useContext"),[m,k]}rn(o,"createContext");let r=rn(()=>{let n=a.map(i=>nn.createContext(i));return rn(function(c){let p=c?.[e]||n;return nn.useMemo(()=>({[`__scope${e}`]:{
...c,[e]:p}}),[c,p])},"useScope")},"createScope");return r.scopeName=e,[o,dE(r,...t)]}rn(Ia,"createContextScope");function dE(...e){let t=e[0];if(e.length===1)return t;let a=rn(()=>{let o=e.map(r=>({useScope:r(),scopeName:r.scopeName}));return rn(
function(n){let i=o.reduce((c,{useScope:p,scopeName:m})=>{let b=p(n)[`__scope${m}`];return{...c,...b}},{});return nn.useMemo(()=>({[`__scope${t.scopeName}`]:i}),[i])},"useComposedScopes")},"createScope");return a.scopeName=t.scopeName,a}rn(
dE,"composeContextScopes");var Cn=ie(ot(),1);var Qh=ie(Xe(),1),Ja=ie(ot(),1);var pE=ie(ot(),1),Et=globalThis?.document?pE.useLayoutEffect:()=>{};var Zl=ie(Xe(),1);var dq=Object.defineProperty,Qa=(e,t)=>dq(e,"name",{value:t,configurable:!0});function Yi(e){let t=e+"CollectionProvider",[a,o]=Ia(t),[r,n]=a(t,{collectionRef:{current:null},itemMap:new Map}),i=Qa(H=>{let{scope:B,children:L}=H,T=Cn.useRef(null),
E=Cn.useRef(new Map).current;return(0,Qh.jsx)(r,{scope:B,itemMap:E,collectionRef:T,children:L})},"CollectionProvider");i.displayName=t;let c=e+"CollectionSlot",p=To(c),m=Cn.forwardRef((H,B)=>{let{scope:L,children:T}=H,E=n(c,L),q=vt(B,E.collectionRef);
return(0,Qh.jsx)(p,{ref:q,children:T})});m.displayName=c;let k=e+"CollectionItemSlot",b="data-radix-collection-item",w=To(k),S=Cn.forwardRef((H,B)=>{let{scope:L,children:T,...E}=H,q=Cn.useRef(null),G=vt(B,q),Y=n(k,L);return Cn.useEffect(()=>(Y.
itemMap.set(q,{ref:q,...E}),()=>{Y.itemMap.delete(q)})),(0,Qh.jsx)(w,{[b]:"",ref:G,children:T})});S.displayName=k;function O(H){let B=n(e+"CollectionConsumer",H);return Cn.useCallback(()=>{let T=B.collectionRef.current;if(!T)return[];let E=Array.
from(T.querySelectorAll(`[${b}]`));return Array.from(B.itemMap.values()).sort((Y,Q)=>E.indexOf(Y.ref.current)-E.indexOf(Q.ref.current))},[B.collectionRef,B.itemMap])}return Qa(O,"useCollection"),[{Provider:i,Slot:m,ItemSlot:S},O,o]}Qa(Yi,"c\
reateCollection");var mE=new WeakMap,Ba,zr,Zh=(zr=class extends Map{constructor(a){super(a);km(this,Ba);C0(this,Ba,[...super.keys()]),mE.set(this,!0)}set(a,o){return mE.get(this)&&!this.has(a)&&vo(this,Ba).push(a),super.set(a,o),this}insert(a,o,r){
let n=this.has(o),i=n?this.size:this.size+1,c=Jy(a),p=c>=0?Math.min(c,i-1):Math.max(i+c,0);if(n?vo(this,Ba).indexOf(o)===p:p===this.size)return this.set(o,r),this;let m=vo(this,Ba).filter(b=>b!==o);m.splice(p,0,o);let k=m.map(b=>[b,b===o?r:
this.get(b)]);this.clear();for(let[b,w]of k)this.set(b,w);return this}with(a,o,r){let n=new zr(this);return n.insert(a,o,r),n}before(a){let o=vo(this,Ba).indexOf(a)-1;if(!(o<0))return this.entryAt(o)}setBefore(a,o,r){let n=vo(this,Ba).indexOf(
a);if(n===-1)return this;let i=vo(this,Ba).indexOf(o),c=i!==-1&&i<n?n-1:n;return this.insert(c,o,r)}after(a){let o=vo(this,Ba).indexOf(a);if(o=o===-1||o===this.size-1?-1:o+1,o!==-1)return this.entryAt(o)}setAfter(a,o,r){let n=vo(this,Ba).indexOf(
a);if(n===-1)return this;let i=vo(this,Ba).indexOf(o),c=i!==-1&&i<=n?n:n+1;return this.insert(c,o,r)}first(){return this.entryAt(0)}last(){return this.entryAt(-1)}clear(){return C0(this,Ba,[]),super.clear()}delete(a){let o=super.delete(a);return o&&
vo(this,Ba).splice(vo(this,Ba).indexOf(a),1),o}deleteAt(a){let o=this.keyAt(a);return o!==void 0?this.delete(o):!1}at(a){let o=Jh(vo(this,Ba),a);if(o!==void 0)return this.get(o)}entryAt(a){let o=Jh(vo(this,Ba),a);if(o!==void 0)return[o,this.
get(o)]}indexOf(a){return vo(this,Ba).indexOf(a)}keyAt(a){return Jh(vo(this,Ba),a)}from(a,o){let r=this.indexOf(a);if(r===-1)return;let n=r+o;return n<0&&(n=0),n>=this.size&&(n=this.size-1),this.at(n)}keyFrom(a,o){let r=this.indexOf(a);if(r===
-1)return;let n=r+o;return n<0&&(n=0),n>=this.size&&(n=this.size-1),this.keyAt(n)}find(a,o){let r=0;for(let n of this){if(Reflect.apply(a,o,[n,r,this]))return n;r++}}findIndex(a,o){let r=0;for(let n of this){if(Reflect.apply(a,o,[n,r,this]))
return r;r++}return-1}filter(a,o){let r=[],n=0;for(let i of this)Reflect.apply(a,o,[i,n,this])&&r.push(i),n++;return new zr(r)}map(a,o){let r=[],n=0;for(let i of this)r.push([i[0],Reflect.apply(a,o,[i,n,this])]),n++;return new zr(r)}reduce(...a){
let[o,r]=a,n=a.length>1;if(!n&&this.size===0)throw new TypeError("Reduce of empty OrderedDict with no initial value");let i=0,c=r;for(let p of this)i===0&&!n?c=p:c=Reflect.apply(o,this,[c,p,i,this]),i++;return c}reduceRight(...a){let[o,r]=a,
n=a.length>1;if(!n&&this.size===0)throw new TypeError("Reduce of empty OrderedDict with no initial value");let i=r;for(let c=this.size-1;c>=0;c--){let p=this.entryAt(c);c===this.size-1&&!n?i=p:i=Reflect.apply(o,this,[i,p,c,this])}return i}sort(a){
if(typeof a!="function")throw new TypeError("OrderedDict.sort requires a compare function");let o=[...this.entries()].sort(a);this.clear();for(let[r,n]of o)this.set(r,n);return this}toSorted(a){if(typeof a!="function")throw new TypeError("O\
rderedDict.toSorted requires a compare function");let o=[...this.entries()].sort(a);return new zr(o)}toReversed(){let a=new zr;for(let o=this.size-1;o>=0;o--){let r=this.keyAt(o),n=this.get(r);a.set(r,n)}return a}toSpliced(...a){let o=[...this.
entries()];return o.splice(...a),new zr(o)}slice(a,o){let r=new zr;for(let n of vo(this,Ba).slice(a,o))r.set(n,this.get(n));return r}every(a,o){let r=0;for(let n of this){if(!Reflect.apply(a,o,[n,r,this]))return!1;r++}return!0}some(a,o){let r=0;
for(let n of this){if(Reflect.apply(a,o,[n,r,this]))return!0;r++}return!1}},Ba=new WeakMap,Qa(zr,"OrderedDict"),zr);function Jh(e,t){if("at"in Array.prototype)return Array.prototype.at.call(e,t);let a=hE(e,t);return a===-1?void 0:e[a]}Qa(Jh,
"at");function hE(e,t){let a=e.length,o=Jy(t),r=o>=0?o:a+o;return r<0||r>=a?-1:r}Qa(hE,"toSafeIndex");function Jy(e){return e!==e||e===0?0:Math.trunc(e)}Qa(Jy,"toSafeInteger");function pq(e){let t=e+"CollectionProvider",[a,o]=Ia(t),[r,n]=a(
t);r.displayName=e+"CollectionStableContextProvider";let[i,c]=a(t);i.displayName=e+"CollectionStatefulContextProvider";let p=Qa(({state:Y,...Q})=>Y?(0,Zl.jsx)(k,{...Q,state:Y}):(0,Zl.jsx)(m,{...Q}),"CollectionProvider");p.displayName=t;let m=Qa(
Y=>{let Q=T();return(0,Zl.jsx)(k,{...Y,state:Q})},"CollectionInit");m.displayName=e+"CollectionInit";let k=Qa(Y=>{let{scope:Q,children:X,state:ne}=Y,de=Ja.useRef(null),[Se,Ae]=Ja.useState(null),Ne=vt(de,Ae),[De,$e]=ne,xe=Ja.useRef(new Zh),ze=Ja.useCallback(
()=>{let _e=xe.current;return xE(_e)||_e.sort(eg),_e},[]);return Ja.useEffect(()=>{if(!Se)return;let _e=bE(()=>{$e(Pe=>{let le=Pe.toSorted(eg);return le.some(([bt],Ft)=>Pe.keyAt(Ft)!==bt)?le:Pe})});return _e.observe(Se,{childList:!0,subtree:!0}),
()=>{_e.disconnect()}},[Se,$e]),(0,Zl.jsx)(r,{scope:Q,collectionElementRef:Ne,collectionElementRefObject:de,getCollection:ze,setCollection:$e,registryRef:xe,children:(0,Zl.jsx)(i,{scope:Q,collectionElement:Se,collection:De,children:X})})},"\
CollectionProviderImpl");k.displayName=e+"CollectionProviderImpl";let b=e+"CollectionSlot",w=To(b),S=Ja.forwardRef((Y,Q)=>{let{scope:X,children:ne}=Y,de=n(b,X),Se=vt(Q,de.collectionElementRef);return(0,Zl.jsx)(w,{ref:Se,children:ne})});S.displayName=
b;let O=e+"CollectionItemSlot",H="data-radix-collection-item",B=To(O),L=Ja.forwardRef((Y,Q)=>{let{scope:X,children:ne,...de}=Y,Se=Ja.useRef(null),Ae=n(O,X),{setCollection:Ne,registryRef:De}=Ae,$e=Ja.useRef(de);gE($e.current,de)||($e.current=
de);let xe=$e.current,ze=Ja.useCallback(le=>{let tt=De.current;le?tt.set(le,{...$e.current,element:le}):Se.current&&tt.delete(Se.current)},[De]),_e=vt(Q,ze,Se);Et(()=>{let le=Se.current,tt=De.current;le&&tt.has(le)&&tt.set(le,{...xe,element:le})},
[xe,De]);let Pe=Ja.useRef(null);return Ja.useEffect(()=>{let le=Se.current,tt=Pe.current;(tt?.element??null)===le&&(!le||tt?.itemData===xe)||(Pe.current=le?{element:le,itemData:xe}:null,Ne(bt=>{let Ft=new Zh(bt);return tt&&tt.element!==le&&
Ft.delete(tt.element),le&&Ft.set(le,{...xe,element:le}),Ft.sort(eg)}))}),Ja.useEffect(()=>()=>{let le=Pe.current;Pe.current=null,le&&Ne(tt=>{if(!tt.has(le.element))return tt;let bt=new Zh(tt);return bt.delete(le.element),bt})},[Ne]),(0,Zl.jsx)(
B,{[H]:"",ref:_e,children:ne})});L.displayName=O;function T(){return Ja.useState(new Zh)}Qa(T,"useInitCollection");function E(Y){let{collection:Q}=c(e+"CollectionConsumer",Y);return Q}Qa(E,"useCollection");function q(Y){let{getCollection:Q}=n(
e+"CollectionConsumer",Y);return Q}return Qa(q,"useGetCollection"),[{Provider:p,Slot:S,ItemSlot:L},{createCollectionScope:o,useCollection:E,useGetCollection:q,useInitCollection:T}]}Qa(pq,"createCollection");function gE(e,t){if(e===t)return!0;
if(typeof e!="object"||typeof t!="object"||e==null||t==null)return!1;let a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(let r of a)if(!Object.prototype.hasOwnProperty.call(t,r)||e[r]!==t[r])return!1;return!0}Qa(gE,"sh\
allowEqual");function vE(e,t){return!!(t.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_PRECEDING)}Qa(vE,"isElementPreceding");function xE(e){let t;for(let a of e.keys()){if(t){let o=t.compareDocumentPosition(a);if(!(o&Node.DOCUMENT_POSITION_DISCONNECTED)&&
o&Node.DOCUMENT_POSITION_PRECEDING)return!1}t=a}return!0}Qa(xE,"isInDocumentOrder");function eg(e,t){return!e[1].element||!t[1].element?0:vE(e[1].element,t[1].element)?-1:1}Qa(eg,"sortByDocumentPosition");function bE(e){return new MutationObserver(
a=>{for(let o of a)if(o.type==="childList"){e();return}})}Qa(bE,"getChildListObserver");var mq=Object.defineProperty,Fc=(e,t)=>mq(e,"name",{value:t,configurable:!0}),yE=!!(typeof window<"u"&&window.document&&window.document.createElement);function Oe(e,t,{checkForDefaultPrevented:a=!0}={}){return Fc(function(r){if(e?.(r),a===!1||
!r||!r.defaultPrevented)return t?.(r)},"handleEvent")}Fc(Oe,"composeEventHandlers");function hq(e){if(!yE)throw new Error("Cannot access window outside of the DOM");return e?.ownerDocument?.defaultView??window}Fc(hq,"getOwnerWindow");function ew(e){
if(!yE)throw new Error("Cannot access document outside of the DOM");return e?.ownerDocument??document}Fc(ew,"getOwnerDocument");function wE(e,t=!1){let{activeElement:a}=ew(e);if(!a?.nodeName)return null;if(kE(a)&&a.contentDocument)return wE(
a.contentDocument.body,t);if(t){let o=a.getAttribute("aria-activedescendant");if(o){let r=ew(a).getElementById(o);if(r)return r}}return a}Fc(wE,"getActiveElement");function kE(e){return e.tagName==="IFRAME"}Fc(kE,"isFrame");var sn=ie(ot(),1);var Zi=!1;var Ln=ie(ot(),1);var qc=ie(ot(),1),gq=Object.defineProperty,vq=(e,t)=>gq(e,"name",{value:t,configurable:!0}),SE=qc[" useEffectEvent ".trim().toString()],CE=qc[" useInsertionEffect ".trim().toString()];function tw(e){if(typeof SE=="function")return SE(e);let t=qc.useRef(
()=>{throw new Error("Cannot call an event handler while rendering.")});return typeof CE=="function"?CE(()=>{t.current=e}):Et(()=>{t.current=e}),qc.useMemo(()=>((...a)=>t.current?.(...a)),[])}vq(tw,"useEffectEvent");var xq=Object.defineProperty,np=(e,t)=>xq(e,"name",{value:t,configurable:!0}),bq=sn[" useInsertionEffect ".trim().toString()]||Et;function Qo({prop:e,defaultProp:t,onChange:a=np(()=>{},"onChange"),caller:o}){let[r,n,i]=IE({defaultProp:t,onChange:a}),
c=e!==void 0,p=c?e:r;if(Zi){let k=sn.useRef(e!==void 0);sn.useEffect(()=>{let b=k.current;b!==c&&console.warn(`${o} is changing from ${b?"controlled":"uncontrolled"} to ${c?"controlled":"uncontrolled"}. Components should not switch from con\
trolled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),k.current=c},[c,o])}let m=sn.useCallback(k=>{if(c){let b=TE(k)?k(e):k;b!==e&&i.current?.(b)}else n(k)},[c,
e,n,i]);return[p,m]}np(Qo,"useControllableState");function IE({defaultProp:e,onChange:t}){let[a,o]=sn.useState(e),r=sn.useRef(a),n=sn.useRef(t);return bq(()=>{n.current=t},[t]),sn.useEffect(()=>{r.current!==a&&(n.current?.(a),r.current=a)},
[a,r]),[a,o,n]}np(IE,"useUncontrolledState");function TE(e){return typeof e=="function"}np(TE,"isFunction");var LE=Symbol("RADIX:SYNC_STATE");function yq(e,t,a,o){let{prop:r,defaultProp:n,onChange:i,caller:c}=t,p=r!==void 0,m=tw(i);if(Zi){let B=Ln.useRef(
r!==void 0);Ln.useEffect(()=>{let L=B.current;L!==p&&console.warn(`${c} is changing from ${L?"controlled":"uncontrolled"} to ${p?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Dec\
ide between using a controlled or uncontrolled value for the lifetime of the component.`),B.current=p},[p,c])}let k=[{...a,state:n}];o&&k.push(o);let[b,w]=Ln.useReducer((B,L)=>{if(L.type===LE)return{...B,state:L.state};let T=e(B,L);return p&&
!Object.is(T.state,B.state)&&m(T.state),T},...k),S=b.state,O=Ln.useRef(S);Ln.useEffect(()=>{O.current!==S&&(O.current=S,p||m(S))},[S,O,p]);let H=Ln.useMemo(()=>r!==void 0?{...b,state:r}:b,[b,r]);return Ln.useEffect(()=>{p&&!Object.is(r,b.state)&&
w({type:LE,state:r})},[r,b.state,p]),[H,w]}np(yq,"useControllableStateReducer");var Ao=ie(ot(),1);var AE=ie(ot(),1),wq=Object.defineProperty,Ks=(e,t)=>wq(e,"name",{value:t,configurable:!0});function RE(e,t){return AE.useReducer((a,o)=>t[a][o]??a,e)}Ks(RE,"useStateMachine");var Jo=Ks(e=>{let{present:t,children:a}=e,o=_E(t),r=typeof a=="f\
unction"?a({present:o.isPresent}):Ao.Children.only(a),n=EE(o.ref,DE(r));return typeof a=="function"||o.isPresent?Ao.cloneElement(r,{ref:n}):null},"Presence");function _E(e){let[t,a]=Ao.useState(),o=Ao.useRef(null),r=Ao.useRef(e),n=Ao.useRef(
"none"),i=Ao.useRef(void 0),c=e?"mounted":"unmounted",[p,m]=RE(c,{mounted:{UNMOUNT:"unmounted",ANIMATION_OUT:"unmountSuspended"},unmountSuspended:{MOUNT:"mounted",ANIMATION_END:"unmounted"},unmounted:{MOUNT:"mounted"}});return Ao.useEffect(
()=>{p==="mounted"?(n.current=i.current??Uc(o.current),i.current=void 0):n.current="none"},[p]),Et(()=>{let k=o.current,b=r.current;if(b!==e){let S=n.current,O=Uc(k);e?(i.current=O,m("MOUNT")):O==="none"||k?.display==="none"?m("UNMOUNT"):m(
b&&S!==O?"ANIMATION_OUT":"UNMOUNT"),r.current=e}},[e,m]),Et(()=>{if(t){let k,b=t.ownerDocument.defaultView??window,w=Ks(O=>{let B=Uc(o.current).includes(CSS.escape(O.animationName));if(O.target===t&&B&&(m("ANIMATION_END"),!r.current)){let L=t.
style.animationFillMode;t.style.animationFillMode="forwards",k=b.setTimeout(()=>{t.style.animationFillMode==="forwards"&&(t.style.animationFillMode=L)})}},"handleAnimationEnd"),S=Ks(O=>{O.target===t&&(n.current=Uc(o.current))},"handleAnimat\
ionStart");return t.addEventListener("animationstart",S),t.addEventListener("animationcancel",w),t.addEventListener("animationend",w),()=>{b.clearTimeout(k),t.removeEventListener("animationstart",S),t.removeEventListener("animationcancel",w),
t.removeEventListener("animationend",w)}}else m("ANIMATION_END")},[t,m]),{isPresent:["mounted","unmountSuspended"].includes(p),ref:Ao.useCallback(k=>{if(k){let b=getComputedStyle(k);o.current=b,i.current=Uc(b)}else o.current=null;a(k)},[])}}
Ks(_E,"usePresence");function aw(e,t){if(typeof e=="function")return e(t);e!=null&&(e.current=t)}Ks(aw,"setRef");function EE(...e){let t=Ao.useRef(e);return t.current=e,Ao.useCallback(a=>{let o=t.current,r=!1,n=o.map(i=>{let c=aw(i,a);return!r&&
typeof c=="function"&&(r=!0),c});if(r)return()=>{for(let i=0;i<n.length;i++){let c=n[i];typeof c=="function"?c():aw(o[i],null)}}},[])}Ks(EE,"useStableComposedRefs");function Uc(e){return e?.animationName||"none"}Ks(Uc,"getAnimationName");function DE(e){
let t=Object.getOwnPropertyDescriptor(e.props,"ref")?.get,a=t&&"isReactWarning"in t&&t.isReactWarning;return a?e.ref:(t=Object.getOwnPropertyDescriptor(e,"ref")?.get,a=t&&"isReactWarning"in t&&t.isReactWarning,a?e.props.ref:e.props.ref||e.ref)}
Ks(DE,"getElementRef");var ow=ie(ot(),1);var kq=Object.defineProperty,Sq=(e,t)=>kq(e,"name",{value:t,configurable:!0}),Cq=ow[" useId ".trim().toString()]||(()=>{}),Lq=0;function eo(e){let[t,a]=ow.useState(Cq());return Et(()=>{e||a(o=>o??String(Lq++))},[e]),e||(t?`radix-${t}`:"")}Sq(
eo,"useId");var tg=ie(ot(),1),Aq=ie(Xe(),1),Iq=Object.defineProperty,Tq=(e,t)=>Iq(e,"name",{value:t,configurable:!0}),Rq={LTR:"ltr",RTL:"rtl"},_q=tg.createContext(void 0);function Xs(e){let t=tg.useContext(_q);return e||t||Rq.LTR}Tq(Xs,"useDirection");var Aa={};ra(Aa,{Close:()=>RU,Content:()=>SU,Description:()=>TU,Dialog:()=>hU,DialogClose:()=>RU,DialogContent:()=>SU,DialogDescription:()=>TU,DialogOverlay:()=>yU,DialogPortal:()=>bU,DialogTitle:()=>IU,DialogTrigger:()=>vU,Overlay:()=>yU,Portal:()=>bU,
Root:()=>hU,Title:()=>IU,Trigger:()=>vU,WarningProvider:()=>_U,createDialogScope:()=>pU});var oa=ie(ot(),1);var aa=ie(ot(),1);var sp=ie(ot(),1),Eq=Object.defineProperty,Dq=(e,t)=>Eq(e,"name",{value:t,configurable:!0}),ME=sp[" useInsertionEffect ".trim().toString()];function Pa(e){let t=sp.useRef(e);return typeof ME=="function"?ME(()=>{t.current=e}):Et(()=>{t.current=
e}),sp.useMemo(()=>((...a)=>t.current?.(...a)),[])}Dq(Pa,"useCallbackRef");var OE=ie(Xe(),1),Mq=Object.defineProperty,co=(e,t)=>Mq(e,"name",{value:t,configurable:!0}),rw="dismissableLayer.update",Pq="dismissableLayer.pointerDownOutside",Oq="dismissableLayer.focusOutside",PE,NE=aa.createContext({layers:new Set,layersWithOutsidePointerEventsDisabled:new Set,
branches:new Set,dismissableSurfaces:new Set}),Hc=aa.forwardRef(co(function(t,a){let{disableOutsidePointerEvents:o=!1,deferPointerDownOutside:r=!1,onEscapeKeyDown:n,onPointerDownOutside:i,onFocusOutside:c,onInteractOutside:p,onDismiss:m,...k}=t,
b=aa.useContext(NE),[w,S]=aa.useState(null),O=w?.ownerDocument??globalThis?.document,[,H]=aa.useState({}),B=vt(a,S),L=Array.from(b.layers),[T]=[...b.layersWithOutsidePointerEventsDisabled].slice(-1),E=T?L.indexOf(T):-1,q=w?L.indexOf(w):-1,G=b.
layersWithOutsidePointerEventsDisabled.size>0,Y=q>=E,Q=aa.useRef(!1),X=BE(Ae=>{i?.(Ae),p?.(Ae),Ae.defaultPrevented||m?.()},{ownerDocument:O,deferPointerDownOutside:r,isDeferredPointerDownOutsideRef:Q,dismissableSurfaces:b.dismissableSurfaces,
shouldHandlePointerDownOutside:aa.useCallback(Ae=>{if(!(Ae instanceof Node))return!1;let Ne=[...b.branches].some(De=>De.contains(Ae));return Y&&!Ne},[b.branches,Y])}),ne=zE(Ae=>{if(r&&Q.current)return;let Ne=Ae.target;[...b.branches].some($e=>$e.
contains(Ne))||(c?.(Ae),p?.(Ae),Ae.defaultPrevented||m?.())},O),de=w?q===L.length-1:!1,Se=Pa(Ae=>{Ae.key==="Escape"&&(n?.(Ae),!Ae.defaultPrevented&&m&&(Ae.preventDefault(),m()))});return aa.useEffect(()=>{if(de)return O.addEventListener("ke\
ydown",Se,{capture:!0}),()=>O.removeEventListener("keydown",Se,{capture:!0})},[O,de,Se]),aa.useEffect(()=>{if(w)return o&&(b.layersWithOutsidePointerEventsDisabled.size===0&&(PE=O.body.style.pointerEvents,O.body.style.pointerEvents="none"),
b.layersWithOutsidePointerEventsDisabled.add(w)),b.layers.add(w),nw(),()=>{o&&(b.layersWithOutsidePointerEventsDisabled.delete(w),b.layersWithOutsidePointerEventsDisabled.size===0&&(O.body.style.pointerEvents=PE))}},[w,O,o,b]),aa.useEffect(
()=>()=>{w&&(b.layers.delete(w),b.layersWithOutsidePointerEventsDisabled.delete(w),nw())},[w,b]),aa.useEffect(()=>{let Ae=co(()=>H({}),"handleUpdate");return document.addEventListener(rw,Ae),()=>document.removeEventListener(rw,Ae)},[]),(0,OE.jsx)(
We.div,{...k,ref:B,style:{pointerEvents:G?Y?"auto":"none":void 0,...t.style},onFocusCapture:Oe(t.onFocusCapture,ne.onFocusCapture),onBlurCapture:Oe(t.onBlurCapture,ne.onBlurCapture),onPointerDownCapture:Oe(t.onPointerDownCapture,X.onPointerDownCapture)})},
"DismissableLayer"));function sw(){let e=aa.useContext(NE),[t,a]=aa.useState(null);return aa.useEffect(()=>{if(t)return e.dismissableSurfaces.add(t),()=>{e.dismissableSurfaces.delete(t)}},[t,e.dismissableSurfaces]),a}co(sw,"useDismissableLayerSurface");var Nq=co(
()=>!0,"IS_TRUE");function BE(e,t){let{ownerDocument:a=globalThis?.document,deferPointerDownOutside:o=!1,isDeferredPointerDownOutsideRef:r,dismissableSurfaces:n,shouldHandlePointerDownOutside:i=Nq}=t,c=Pa(e),p=aa.useRef(!1),m=aa.useRef(!1),
k=aa.useRef(new Map),b=aa.useRef(()=>{});return aa.useEffect(()=>{function w(){m.current=!1,r.current=!1,k.current.clear()}co(w,"resetOutsideInteraction");function S(){return Array.from(k.current.values()).some(Boolean)}co(S,"isOutsideInter\
actionIntercepted");function O(E){if(!m.current)return;let q=E.target;q instanceof Node&&[...n].some(Y=>Y.contains(q))||k.current.set(E.type,!0),E.type==="click"&&window.setTimeout(()=>{m.current&&b.current()},0)}co(O,"handleInteractionCapt\
ure");function H(E){m.current&&k.current.set(E.type,!1)}co(H,"handleInteractionBubble");let B=co(E=>{if(E.target&&!p.current){let G=function(){a.removeEventListener("click",b.current);let Q=S();w(),Q||lw(Pq,c,Y,{discrete:!0})};var q=G;if(co(
G,"handleAndDispatchPointerDownOutsideEvent"),!i(E.target)){a.removeEventListener("click",b.current),w(),p.current=!1;return}let Y={originalEvent:E};m.current=!0,r.current=o&&E.button===0,k.current.clear(),!o||E.button!==0?G():(a.removeEventListener(
"click",b.current),b.current=G,a.addEventListener("click",b.current,{once:!0}))}else a.removeEventListener("click",b.current),w();p.current=!1},"handlePointerDown"),L=["pointerup","mousedown","mouseup","touchstart","touchend","click"];for(let E of L)
a.addEventListener(E,O,!0),a.addEventListener(E,H);let T=window.setTimeout(()=>{a.addEventListener("pointerdown",B)},0);return()=>{window.clearTimeout(T),a.removeEventListener("pointerdown",B),a.removeEventListener("click",b.current);for(let E of L)
a.removeEventListener(E,O,!0),a.removeEventListener(E,H)}},[a,c,o,r,n,i]),{onPointerDownCapture:co(()=>p.current=!0,"onPointerDownCapture")}}co(BE,"usePointerDownOutside");function zE(e,t=globalThis?.document){let a=Pa(e),o=aa.useRef(!1);return aa.useEffect(
()=>{let r=co(n=>{n.target&&!o.current&&lw(Oq,a,{originalEvent:n},{discrete:!1})},"handleFocus");return t.addEventListener("focusin",r),()=>t.removeEventListener("focusin",r)},[t,a]),{onFocusCapture:co(()=>o.current=!0,"onFocusCapture"),onBlurCapture:co(
()=>o.current=!1,"onBlurCapture")}}co(zE,"useFocusOutside");function nw(){let e=new CustomEvent(rw);document.dispatchEvent(e)}co(nw,"dispatchUpdate");function lw(e,t,a,{discrete:o}){let r=a.originalEvent.target,n=new CustomEvent(e,{bubbles:!1,
cancelable:!0,detail:a});t&&r.addEventListener(e,t,{once:!0}),o?rp(r,n):r.dispatchEvent(n)}co(lw,"handleAndDispatchCustomEvent");var Ta=ie(ot(),1);var dw=ie(Xe(),1),Bq=Object.defineProperty,Va=(e,t)=>Bq(e,"name",{value:t,configurable:!0}),iw="focusScope.autoFocusOnMount",uw="focusScope.autoFocusOnUnmount",FE={bubbles:!1,cancelable:!0},Vc=Ta.forwardRef(Va(function(t,a){let{loop:o=!1,trapped:r=!1,
branches:n,onMountAutoFocus:i,onUnmountAutoFocus:c,...p}=t,[m,k]=Ta.useState(null),b=Pa(i),w=Pa(c),S=Ta.useRef(null),O=vt(a,k),H=Ta.useRef(n);Ta.useEffect(()=>{H.current=n});let B=Ta.useCallback(E=>E?m?.contains(E)?!0:!!H.current?.some(q=>q.
contains(E)):!1,[m]),L=Ta.useRef({paused:!1,pause(){this.paused=!0},resume(){this.paused=!1}}).current;Ta.useEffect(()=>{if(r){let Y=function(de){if(L.paused||!m)return;let Se=de.target;B(Se)?S.current=Se:Ws(S.current,{select:!0})},Q=function(de){
if(L.paused||!m)return;let Se=de.relatedTarget;Se!==null&&(B(Se)||Ws(S.current,{select:!0}))},X=function(de){if(document.activeElement===document.body)for(let Ae of de)Ae.removedNodes.length>0&&Ws(m)};var E=Y,q=Q,G=X;Va(Y,"handleFocusIn"),Va(
Q,"handleFocusOut"),Va(X,"handleMutations"),document.addEventListener("focusin",Y),document.addEventListener("focusout",Q);let ne=new MutationObserver(X);return m&&ne.observe(m,{childList:!0,subtree:!0}),()=>{document.removeEventListener("f\
ocusin",Y),document.removeEventListener("focusout",Q),ne.disconnect()}}},[r,m,L.paused,B]),Ta.useEffect(()=>{if(m){qE.add(L);let E=document.activeElement;if(!m.contains(E)){let G=new CustomEvent(iw,FE);m.addEventListener(iw,b),m.dispatchEvent(
G),G.defaultPrevented||(HE(KE(mw(m)),{select:!0}),document.activeElement===E&&Ws(m))}return()=>{m.removeEventListener(iw,b);let G=m.ownerDocument,Y=CustomEvent;setTimeout(()=>{let Q=new Y(uw,FE);m.addEventListener(uw,w),m.dispatchEvent(Q),Q.
defaultPrevented||Ws(E??G.body,{select:!0}),m.removeEventListener(uw,w),qE.remove(L)},0)}}},[m,b,w,L]);let T=Ta.useCallback(E=>{if(!o&&!r||L.paused)return;let q=E.key==="Tab"&&!E.altKey&&!E.ctrlKey&&!E.metaKey,G=document.activeElement;if(q&&
G){let Y=E.currentTarget,[Q,X]=VE(Y);Q&&X?!E.shiftKey&&G===X?(E.preventDefault(),o&&Ws(Q,{select:!0})):E.shiftKey&&G===Q&&(E.preventDefault(),o&&Ws(X,{select:!0})):G===Y&&E.preventDefault()}},[o,r,L.paused]);return(0,dw.jsx)(We.div,{tabIndex:-1,
...p,ref:O,onKeyDown:T})},"FocusScope")),UE=Ta.createContext(null);function lp({registry:e,children:t}){return e?(0,dw.jsx)(UE.Provider,{value:e,children:t}):t}Va(lp,"FocusScopeBranchProvider");function ip(){let[e,t]=Ta.useState([]),a=Ta.useMemo(
()=>({add:Va(o=>t(r=>r.includes(o)?r:[...r,o]),"add"),remove:Va(o=>t(r=>r.filter(n=>n!==o)),"remove")}),[]);return{nodes:e,registry:a}}Va(ip,"useFocusScopeBranchRegistry");function pw(e){let t=Ta.useContext(UE);Ta.useEffect(()=>{if(!(!e||!t))
return t.add(e),()=>t.remove(e)},[e,t])}Va(pw,"useFocusScopeBranch");function HE(e,{select:t=!1}={}){let a=document.activeElement;for(let o of e)if(Ws(o,{select:t}),document.activeElement!==a)return}Va(HE,"focusFirst");function VE(e){let t=mw(
e),a=cw(t,e),o=cw(t.reverse(),e);return[a,o]}Va(VE,"getTabbableEdges");function mw(e){let t=[],o=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,{acceptNode:Va(r=>{let n=r.tagName==="INPUT"&&r.type==="hidden";return r.disabled||r.
hidden||n?NodeFilter.FILTER_SKIP:r.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP},"acceptNode")});for(;o.nextNode();)t.push(o.currentNode);return t}Va(mw,"getTabbableCandidates");function cw(e,t){let a=typeof t.checkVisibility==
"function"&&t.checkVisibility({checkVisibilityCSS:!0});for(let o of e)if(!(a?!o.checkVisibility({checkVisibilityCSS:!0}):jE(o,{upTo:t})))return o}Va(cw,"findVisible");function jE(e,{upTo:t}){if(getComputedStyle(e).visibility==="hidden")return!0;
for(;e;){if(t!==void 0&&e===t)return!1;if(getComputedStyle(e).display==="none")return!0;e=e.parentElement}return!1}Va(jE,"isHidden");function GE(e){return e.tagName==="INPUT"&&typeof e.select=="function"}Va(GE,"isSelectableInput");function Ws(e,{
select:t=!1}={}){if(e&&e.focus){let o=(e.ownerDocument??document).activeElement;e.focus({preventScroll:!0}),e!==o&&GE(e)&&t&&e.select()}}Va(Ws,"focus");var qE=$E();function $E(){let e=[];return{add(t){let a=e[0];t!==a&&a?.pause(),e=fw(e,t),
e.unshift(t)},remove(t){e=fw(e,t),e[0]?.resume()}}}Va($E,"createFocusScopesStack");function fw(e,t){let a=[...e],o=a.indexOf(t);return o!==-1&&a.splice(o,1),a}Va(fw,"arrayRemove");function KE(e){return e.filter(t=>t.tagName!=="A")}Va(KE,"re\
moveLinks");var ag=ie(ot(),1),XE=ie(vi(),1);var WE=ie(Xe(),1),zq=Object.defineProperty,Fq=(e,t)=>zq(e,"name",{value:t,configurable:!0}),jc=ag.forwardRef(Fq(function(t,a){let{container:o,...r}=t,[n,i]=ag.useState(!1);Et(()=>i(!0),[]);let c=o||n&&globalThis?.document?.body;return c?XE.createPortal(
(0,WE.jsx)(We.div,{...r,ref:a}),c):null},"Portal"));var YE=ie(ot(),1),qq=Object.defineProperty,gw=(e,t)=>qq(e,"name",{value:t,configurable:!0}),og=0,Gc=null;function Uq(e){return Ql(),e.children}gw(Uq,"FocusGuards");function Ql(){YE.useEffect(()=>{Gc||(Gc={start:hw(),end:hw()});let{start:e,end:t}=Gc;
return document.body.firstElementChild!==e&&document.body.insertAdjacentElement("afterbegin",e),document.body.lastElementChild!==t&&document.body.insertAdjacentElement("beforeend",t),og++,()=>{og===1&&(Gc?.start.remove(),Gc?.end.remove(),Gc=
null),og=Math.max(0,og-1)}},[])}gw(Ql,"useFocusGuards");function hw(){let e=document.createElement("span");return e.setAttribute("data-radix-focus-guard",""),e.tabIndex=0,e.style.outline="none",e.style.opacity="0",e.style.position="fixed",e.
style.pointerEvents="none",e}gw(hw,"createFocusGuard");var gr=function(){return gr=Object.assign||function(t){for(var a,o=1,r=arguments.length;o<r;o++){a=arguments[o];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(t[n]=a[n])}return t},gr.apply(this,arguments)};function rg(e,t){var a={};
for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&t.indexOf(o)<0&&(a[o]=e[o]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,o=Object.getOwnPropertySymbols(e);r<o.length;r++)t.indexOf(o[r])<0&&Object.prototype.
propertyIsEnumerable.call(e,o[r])&&(a[o[r]]=e[o[r]]);return a}function ZE(e,t,a){if(a||arguments.length===2)for(var o=0,r=t.length,n;o<r;o++)(n||!(o in t))&&(n||(n=Array.prototype.slice.call(t,0,o)),n[o]=t[o]);return e.concat(n||Array.prototype.slice.call(t))}var ug=ie(ot());var zo=ie(ot());var Qi="right-scroll-bar-position",Ji="width-before-scroll-bar",vw="with-scroll-bars-hidden",xw="--removed-body-scroll-bar-size";function ng(e,t){return typeof e=="function"?e(t):e&&(e.current=t),e}var QE=ie(ot());function JE(e,t){var a=(0,QE.useState)(function(){return{value:e,callback:t,facade:{get current(){return a.value},set current(o){var r=a.value;r!==o&&(a.value=o,a.callback(o,r))}}}})[0];return a.callback=t,a.facade}var sg=ie(ot());var Hq=typeof window<"u"?sg.useLayoutEffect:sg.useEffect,e3=new WeakMap;function bw(e,t){var a=JE(t||null,function(o){return e.forEach(function(r){return ng(r,o)})});return Hq(function(){var o=e3.get(a);if(o){var r=new Set(o),n=new Set(e),i=a.
current;r.forEach(function(c){n.has(c)||ng(c,null)}),n.forEach(function(c){r.has(c)||ng(c,i)})}e3.set(a,e)},[e]),a}function Vq(e){return e}function jq(e,t){t===void 0&&(t=Vq);var a=[],o=!1,r={read:function(){if(o)throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");return a.length?a[a.length-
1]:e},useMedium:function(n){var i=t(n,o);return a.push(i),function(){a=a.filter(function(c){return c!==i})}},assignSyncMedium:function(n){for(o=!0;a.length;){var i=a;a=[],i.forEach(n)}a={push:function(c){return n(c)},filter:function(){return a}}},
assignMedium:function(n){o=!0;var i=[];if(a.length){var c=a;a=[],c.forEach(n),i=a}var p=function(){var k=i;i=[],k.forEach(n)},m=function(){return Promise.resolve().then(p)};m(),a={push:function(k){i.push(k),m()},filter:function(k){return i=
i.filter(k),a}}}};return r}function yw(e){e===void 0&&(e={});var t=jq(null);return t.options=gr({async:!0,ssr:!1},e),t}var t3=ie(ot()),a3=function(e){var t=e.sideCar,a=rg(e,["sideCar"]);if(!t)throw new Error("Sidecar: please provide `sideCar` property to import the right car");var o=t.read();if(!o)throw new Error("Sidecar medium not found");return t3.createElement(
o,gr({},a))};a3.isSideCarExport=!0;function ww(e,t){return e.useMedium(t),a3}var lg=yw();var kw=function(){},up=zo.forwardRef(function(e,t){var a=zo.useRef(null),o=zo.useState({onScrollCapture:kw,onWheelCapture:kw,onTouchMoveCapture:kw}),r=o[0],n=o[1],i=e.forwardProps,c=e.children,p=e.className,m=e.removeScrollBar,k=e.enabled,b=e.
shards,w=e.sideCar,S=e.noRelative,O=e.noIsolation,H=e.inert,B=e.allowPinchZoom,L=e.as,T=L===void 0?"div":L,E=e.gapMode,q=rg(e,["forwardProps","children","className","removeScrollBar","enabled","shards","sideCar","noRelative","noIsolation","\
inert","allowPinchZoom","as","gapMode"]),G=w,Y=bw([a,t]),Q=gr(gr({},q),r);return zo.createElement(zo.Fragment,null,k&&zo.createElement(G,{sideCar:lg,removeScrollBar:m,shards:b,noRelative:S,noIsolation:O,inert:H,setCallbacks:n,allowPinchZoom:!!B,
lockRef:a,gapMode:E}),i?zo.cloneElement(zo.Children.only(c),gr(gr({},Q),{ref:Y})):zo.createElement(T,gr({},Q,{className:p,ref:Y}),c))});up.defaultProps={enabled:!0,removeScrollBar:!0,inert:!1};up.classNames={fullWidth:Ji,zeroRight:Qi};var ha=ie(ot());var Kc=ie(ot());var n3=ie(ot());var o3;var r3=function(){if(o3)return o3;if(typeof __webpack_nonce__<"u")return __webpack_nonce__};function Gq(){if(!document)return null;var e=document.createElement("style");e.type="text/css";var t=r3();return t&&e.setAttribute("nonce",t),e}function $q(e,t){e.styleSheet?e.styleSheet.cssText=t:e.appendChild(document.createTextNode(t))}function Kq(e){
var t=document.head||document.getElementsByTagName("head")[0];t.appendChild(e)}var Sw=function(){var e=0,t=null;return{add:function(a){e==0&&(t=Gq())&&($q(t,a),Kq(t)),e++},remove:function(){e--,!e&&t&&(t.parentNode&&t.parentNode.removeChild(
t),t=null)}}};var Cw=function(){var e=Sw();return function(t,a){n3.useEffect(function(){return e.add(t),function(){e.remove()}},[t&&a])}};var cp=function(){var e=Cw(),t=function(a){var o=a.styles,r=a.dynamic;return e(o,r),null};return t};var Xq={left:0,top:0,right:0,gap:0},Lw=function(e){return parseInt(e||"",10)||0},Wq=function(e){var t=window.getComputedStyle(document.body),a=t[e==="padding"?"paddingLeft":"marginLeft"],o=t[e==="padding"?"paddingTop":"marginTop"],r=t[e==="\
padding"?"paddingRight":"marginRight"];return[Lw(a),Lw(o),Lw(r)]},Iw=function(e){if(e===void 0&&(e="margin"),typeof window>"u")return Xq;var t=Wq(e),a=document.documentElement.clientWidth,o=window.innerWidth;return{left:t[0],top:t[1],right:t[2],
gap:Math.max(0,o-a+t[2]-t[0])}};var Yq=cp(),$c="data-scroll-locked",Zq=function(e,t,a,o){var r=e.left,n=e.top,i=e.right,c=e.gap;return a===void 0&&(a="margin"),`
  .`.concat(vw,` {
   overflow: hidden `).concat(o,`;
   padding-right: `).concat(c,"px ").concat(o,`;
  }
  body[`).concat($c,`] {
    overflow: hidden `).concat(o,`;
    overscroll-behavior: contain;
    `).concat([t&&"position: relative ".concat(o,";"),a==="margin"&&`
    padding-left: `.concat(r,`px;
    padding-top: `).concat(n,`px;
    padding-right: `).concat(i,`px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(c,"px ").concat(o,`;
    `),a==="padding"&&"padding-right: ".concat(c,"px ").concat(o,";")].filter(Boolean).join(""),`
  }
  
  .`).concat(Qi,` {
    right: `).concat(c,"px ").concat(o,`;
  }
  
  .`).concat(Ji,` {
    margin-right: `).concat(c,"px ").concat(o,`;
  }
  
  .`).concat(Qi," .").concat(Qi,` {
    right: 0 `).concat(o,`;
  }
  
  .`).concat(Ji," .").concat(Ji,` {
    margin-right: 0 `).concat(o,`;
  }
  
  body[`).concat($c,`] {
    `).concat(xw,": ").concat(c,`px;
  }
`)},s3=function(){var e=parseInt(document.body.getAttribute($c)||"0",10);return isFinite(e)?e:0},Qq=function(){Kc.useEffect(function(){return document.body.setAttribute($c,(s3()+1).toString()),function(){var e=s3()-1;e<=0?document.body.removeAttribute(
$c):document.body.setAttribute($c,e.toString())}},[])},Tw=function(e){var t=e.noRelative,a=e.noImportant,o=e.gapMode,r=o===void 0?"margin":o;Qq();var n=Kc.useMemo(function(){return Iw(r)},[r]);return Kc.createElement(Yq,{styles:Zq(n,!t,r,a?
"":"!important")})};var Aw=!1;if(typeof window<"u")try{fp=Object.defineProperty({},"passive",{get:function(){return Aw=!0,!0}}),window.addEventListener("test",fp,fp),window.removeEventListener("test",fp,fp)}catch{Aw=!1}var fp,eu=Aw?{passive:!1}:!1;var Jq=function(e){return e.tagName==="TEXTAREA"},l3=function(e,t){if(!(e instanceof Element))return!1;var a=window.getComputedStyle(e);return a[t]!=="hidden"&&!(a.overflowY===a.overflowX&&!Jq(e)&&a[t]==="visible")},eU=function(e){return l3(
e,"overflowY")},tU=function(e){return l3(e,"overflowX")},Rw=function(e,t){var a=t.ownerDocument,o=t;do{typeof ShadowRoot<"u"&&o instanceof ShadowRoot&&(o=o.host);var r=i3(e,o);if(r){var n=u3(e,o),i=n[1],c=n[2];if(i>c)return!0}o=o.parentNode}while(o&&
o!==a.body);return!1},aU=function(e){var t=e.scrollTop,a=e.scrollHeight,o=e.clientHeight;return[t,a,o]},oU=function(e){var t=e.scrollLeft,a=e.scrollWidth,o=e.clientWidth;return[t,a,o]},i3=function(e,t){return e==="v"?eU(t):tU(t)},u3=function(e,t){
return e==="v"?aU(t):oU(t)},rU=function(e,t){return e==="h"&&t==="rtl"?-1:1},c3=function(e,t,a,o,r){var n=rU(e,window.getComputedStyle(t).direction),i=n*o,c=a.target,p=t.contains(c),m=!1,k=i>0,b=0,w=0;do{if(!c)break;var S=u3(e,c),O=S[0],H=S[1],
B=S[2],L=H-B-n*O;(O||L)&&i3(e,c)&&(b+=L,w+=O);var T=c.parentNode;c=T&&T.nodeType===Node.DOCUMENT_FRAGMENT_NODE?T.host:T}while(!p&&c!==document.body||p&&(t.contains(c)||t===c));return(k&&(r&&Math.abs(b)<1||!r&&i>b)||!k&&(r&&Math.abs(w)<1||!r&&
-i>w))&&(m=!0),m};var ig=function(e){return"changedTouches"in e?[e.changedTouches[0].clientX,e.changedTouches[0].clientY]:[0,0]},f3=function(e){return[e.deltaX,e.deltaY]},d3=function(e){return e&&"current"in e?e.current:e},nU=function(e,t){return e[0]===t[0]&&
e[1]===t[1]},sU=function(e){return`
  .block-interactivity-`.concat(e,` {pointer-events: none;}
  .allow-interactivity-`).concat(e,` {pointer-events: all;}
`)},lU=0,Xc=[];function p3(e){var t=ha.useRef([]),a=ha.useRef([0,0]),o=ha.useRef(),r=ha.useState(lU++)[0],n=ha.useState(cp)[0],i=ha.useRef(e);ha.useEffect(function(){i.current=e},[e]),ha.useEffect(function(){if(e.inert){document.body.classList.
add("block-interactivity-".concat(r));var H=ZE([e.lockRef.current],(e.shards||[]).map(d3),!0).filter(Boolean);return H.forEach(function(B){return B.classList.add("allow-interactivity-".concat(r))}),function(){document.body.classList.remove(
"block-interactivity-".concat(r)),H.forEach(function(B){return B.classList.remove("allow-interactivity-".concat(r))})}}},[e.inert,e.lockRef.current,e.shards]);var c=ha.useCallback(function(H,B){if("touches"in H&&H.touches.length===2||H.type===
"wheel"&&H.ctrlKey)return!i.current.allowPinchZoom;var L=ig(H),T=a.current,E="deltaX"in H?H.deltaX:T[0]-L[0],q="deltaY"in H?H.deltaY:T[1]-L[1],G,Y=H.target,Q=Math.abs(E)>Math.abs(q)?"h":"v";if("touches"in H&&Q==="h"&&Y.type==="range")return!1;
var X=window.getSelection(),ne=X&&X.anchorNode,de=ne?ne===Y||ne.contains(Y):!1;if(de)return!1;var Se=Rw(Q,Y);if(!Se)return!0;if(Se?G=Q:(G=Q==="v"?"h":"v",Se=Rw(Q,Y)),!Se)return!1;if(!o.current&&"changedTouches"in H&&(E||q)&&(o.current=G),!G)
return!0;var Ae=o.current||G;return c3(Ae,B,H,Ae==="h"?E:q,!0)},[]),p=ha.useCallback(function(H){var B=H;if(!(!Xc.length||Xc[Xc.length-1]!==n)){var L="deltaY"in B?f3(B):ig(B),T=t.current.filter(function(G){return G.name===B.type&&(G.target===
B.target||B.target===G.shadowParent)&&nU(G.delta,L)})[0];if(T&&T.should){B.cancelable&&B.preventDefault();return}if(!T){var E=(i.current.shards||[]).map(d3).filter(Boolean).filter(function(G){return G.contains(B.target)}),q=E.length>0?c(B,E[0]):
!i.current.noIsolation;q&&B.cancelable&&B.preventDefault()}}},[]),m=ha.useCallback(function(H,B,L,T){var E={name:H,delta:B,target:L,should:T,shadowParent:iU(L)};t.current.push(E),setTimeout(function(){t.current=t.current.filter(function(q){
return q!==E})},1)},[]),k=ha.useCallback(function(H){a.current=ig(H),o.current=void 0},[]),b=ha.useCallback(function(H){m(H.type,f3(H),H.target,c(H,e.lockRef.current))},[]),w=ha.useCallback(function(H){m(H.type,ig(H),H.target,c(H,e.lockRef.
current))},[]);ha.useEffect(function(){return Xc.push(n),e.setCallbacks({onScrollCapture:b,onWheelCapture:b,onTouchMoveCapture:w}),document.addEventListener("wheel",p,eu),document.addEventListener("touchmove",p,eu),document.addEventListener(
"touchstart",k,eu),function(){Xc=Xc.filter(function(H){return H!==n}),document.removeEventListener("wheel",p,eu),document.removeEventListener("touchmove",p,eu),document.removeEventListener("touchstart",k,eu)}},[]);var S=e.removeScrollBar,O=e.
inert;return ha.createElement(ha.Fragment,null,O?ha.createElement(n,{styles:sU(r)}):null,S?ha.createElement(Tw,{noRelative:e.noRelative,gapMode:e.gapMode}):null)}function iU(e){for(var t=null;e!==null;)e instanceof ShadowRoot&&(t=e.host,e=e.
host),e=e.parentNode;return t}var m3=ww(lg,p3);var h3=ug.forwardRef(function(e,t){return ug.createElement(up,gr({},e,{ref:t,sideCar:m3}))});h3.classNames=up.classNames;var tu=h3;var uU=function(e){if(typeof document>"u")return null;var t=Array.isArray(e)?e[0]:e;return t.ownerDocument.body},Wc=new WeakMap,cg=new WeakMap,fg={},_w=0,g3=function(e){return e&&(e.host||g3(e.parentNode))},cU=function(e,t){return t.map(function(a){
if(e.contains(a))return a;var o=g3(a);return o&&e.contains(o)?o:(console.error("aria-hidden",a,"in not contained inside",e,". Doing nothing"),null)}).filter(function(a){return!!a})},fU=function(e,t,a,o){var r=cU(t,Array.isArray(e)?e:[e]);fg[a]||
(fg[a]=new WeakMap);var n=fg[a],i=[],c=new Set,p=new Set(r),m=function(b){!b||c.has(b)||(c.add(b),m(b.parentNode))};r.forEach(m);var k=function(b){!b||p.has(b)||Array.prototype.forEach.call(b.children,function(w){if(c.has(w))k(w);else try{var S=w.
getAttribute(o),O=S!==null&&S!=="false",H=(Wc.get(w)||0)+1,B=(n.get(w)||0)+1;Wc.set(w,H),n.set(w,B),i.push(w),H===1&&O&&cg.set(w,!0),B===1&&w.setAttribute(a,"true"),O||w.setAttribute(o,"true")}catch(L){console.error("aria-hidden: cannot ope\
rate on ",w,L)}})};return k(t),c.clear(),_w++,function(){i.forEach(function(b){var w=Wc.get(b)-1,S=n.get(b)-1;Wc.set(b,w),n.set(b,S),w||(cg.has(b)||b.removeAttribute(o),cg.delete(b)),S||b.removeAttribute(a)}),_w--,_w||(Wc=new WeakMap,Wc=new WeakMap,
cg=new WeakMap,fg={})}},Yc=function(e,t,a){a===void 0&&(a="data-aria-hidden");var o=Array.from(Array.isArray(e)?e:[e]),r=t||uU(e);return r?(o.push.apply(o,Array.from(r.querySelectorAll("[aria-live], script"))),fU(o,r,a,"aria-hidden")):function(){
return null}};var za=ie(Xe(),1),dU=Object.defineProperty,er=(e,t)=>dU(e,"name",{value:t,configurable:!0}),Dw="Dialog",[v3,pU]=Ia(Dw),[mU,In]=v3(Dw),hU=er(e=>{let{__scopeDialog:t,children:a,open:o,defaultOpen:r,onOpenChange:n,modal:i=!0}=e,c=oa.useRef(null),
p=oa.useRef(null),{nodes:m,registry:k}=ip(),[b,w]=Qo({prop:o,defaultProp:r??!1,onChange:n,caller:Dw}),[S,O]=oa.useState(0),[H,B]=oa.useState(0);return(0,za.jsx)(mU,{scope:t,triggerRef:c,contentRef:p,contentId:eo(),titleId:eo(),descriptionId:eo(),
titlePresent:S>0,descriptionPresent:H>0,setTitleCount:O,setDescriptionCount:B,open:b,onOpenChange:w,onOpenToggle:oa.useCallback(()=>w(L=>!L),[w]),modal:i,branchNodes:m,branchRegistry:k,children:a})},"Dialog"),gU="DialogTrigger",vU=oa.forwardRef(
er(function(t,a){let{__scopeDialog:o,...r}=t,n=In(gU,o),i=vt(a,n.triggerRef);return(0,za.jsx)(We.button,{type:"button","aria-haspopup":"dialog","aria-expanded":n.open,"aria-controls":n.open?n.contentId:void 0,"data-state":dg(n.open),...r,ref:i,
onClick:Oe(t.onClick,n.onOpenToggle)})},"DialogTrigger")),x3="DialogPortal",[xU,b3]=v3(x3,{forceMount:void 0}),bU=er(e=>{let{__scopeDialog:t,forceMount:a,children:o,container:r}=e,n=In(x3,t);return(0,za.jsx)(xU,{scope:t,forceMount:a,children:oa.Children.
map(o,i=>(0,za.jsx)(Jo,{present:a||n.open,children:(0,za.jsx)(jc,{asChild:!0,container:r,children:i})}))})},"DialogPortal"),Ew="DialogOverlay",yU=oa.forwardRef(er(function(t,a){let o=b3(Ew,t.__scopeDialog),{forceMount:r=o.forceMount,...n}=t,
i=In(Ew,t.__scopeDialog);return i.modal?(0,za.jsx)(Jo,{present:r||i.open,children:(0,za.jsx)(kU,{...n,ref:a})}):null},"DialogOverlay")),wU=To("DialogOverlay.RemoveScroll"),kU=oa.forwardRef(er(function(t,a){let{__scopeDialog:o,...r}=t,n=In(Ew,
o),i=sw(),c=vt(a,i);return(0,za.jsx)(tu,{as:wU,allowPinchZoom:!0,shards:oa.useMemo(()=>[n.contentRef,...n.branchNodes.map(p=>({current:p}))],[n.contentRef,n.branchNodes]),children:(0,za.jsx)(We.div,{"data-state":dg(n.open),...r,ref:c,style:{
pointerEvents:"auto",...r.style}})})},"DialogOverlayImpl")),dp="DialogContent",SU=oa.forwardRef(er(function(t,a){let o=b3(dp,t.__scopeDialog),{forceMount:r=o.forceMount,...n}=t,i=In(dp,t.__scopeDialog);return(0,za.jsx)(Jo,{present:r||i.open,
children:i.modal?(0,za.jsx)(CU,{...n,ref:a}):(0,za.jsx)(LU,{...n,ref:a})})},"DialogContent")),CU=oa.forwardRef(er(function(t,a){let o=In(dp,t.__scopeDialog),r=oa.useRef(null),n=vt(a,o.contentRef,r);return oa.useEffect(()=>{let i=r.current;if(i)
return Yc(i)},[]),(0,za.jsx)(y3,{...t,ref:n,trapFocus:o.open,disableOutsidePointerEvents:o.open,onCloseAutoFocus:Oe(t.onCloseAutoFocus,i=>{i.preventDefault(),o.triggerRef.current?.focus()}),onPointerDownOutside:Oe(t.onPointerDownOutside,i=>{
let c=i.detail.originalEvent,p=c.button===0&&c.ctrlKey===!0;(c.button===2||p)&&i.preventDefault()}),onFocusOutside:Oe(t.onFocusOutside,i=>i.preventDefault())})},"DialogContentModal")),LU=oa.forwardRef(er(function(t,a){let o=In(dp,t.__scopeDialog),
r=oa.useRef(!1),n=oa.useRef(!1);return(0,za.jsx)(y3,{...t,ref:a,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:i=>{t.onCloseAutoFocus?.(i),i.defaultPrevented||(r.current||o.triggerRef.current?.focus(),i.preventDefault()),r.current=
!1,n.current=!1},onInteractOutside:i=>{t.onInteractOutside?.(i),i.defaultPrevented||(r.current=!0,i.detail.originalEvent.type==="pointerdown"&&(n.current=!0));let c=i.target;o.triggerRef.current?.contains(c)&&i.preventDefault(),i.detail.originalEvent.
type==="focusin"&&n.current&&i.preventDefault()}})},"DialogContentNonModal")),y3=oa.forwardRef(er(function(t,a){let{__scopeDialog:o,trapFocus:r,onOpenAutoFocus:n,onCloseAutoFocus:i,"aria-describedby":c,children:p,...m}=t,k=In(dp,o);return Ql(),
(0,za.jsx)(lp,{registry:k.branchRegistry,children:(0,za.jsx)(Vc,{asChild:!0,loop:!0,trapped:r,branches:k.branchNodes,onMountAutoFocus:n,onUnmountAutoFocus:i,children:(0,za.jsx)(Hc,{role:"dialog",id:k.contentId,"aria-labelledby":k.titlePresent?
k.titleId:void 0,"aria-describedby":k.descriptionPresent?w3(c,k.descriptionId):c,"data-state":dg(k.open),...m,ref:a,deferPointerDownOutside:!0,onDismiss:()=>k.onOpenChange(!1),children:p})})})},"DialogContentImpl")),IU=oa.forwardRef(er(function(t,a){
let{__scopeDialog:o,...r}=t,n=In("DialogTitle",o),{setTitleCount:i}=n;return Et(()=>(i(c=>c+1),()=>i(c=>c-1)),[i]),(0,za.jsx)(We.h2,{id:n.titleId,...r,ref:a})},"DialogTitle")),TU=oa.forwardRef(er(function(t,a){let{__scopeDialog:o,...r}=t,n=In(
"DialogDescription",o),{setDescriptionCount:i}=n;return Et(()=>(i(c=>c+1),()=>i(c=>c-1)),[i]),(0,za.jsx)(We.p,{id:n.descriptionId,...r,ref:a})},"DialogDescription")),AU="DialogClose",RU=oa.forwardRef(er(function(t,a){let{__scopeDialog:o,...r}=t,
n=In(AU,o);return(0,za.jsx)(We.button,{type:"button",...r,ref:a,onClick:Oe(t.onClick,()=>n.onOpenChange(!1))})},"DialogClose")),_U=er(e=>e.children,"WarningProvider");function w3(...e){let t=new Set;for(let a of e)if(typeof a=="string")for(let o of String(
a).trim().split(/\s+/))o&&t.add(o);return t.size>0?Array.from(t).join(" "):void 0}er(w3,"concatAriaDescribedby");function dg(e){return e?"open":"closed"}er(dg,"getState");var Zc={};ra(Zc,{Avatar:()=>NU,AvatarFallback:()=>qU,AvatarImage:()=>zU,Fallback:()=>qU,Image:()=>zU,Root:()=>NU,createAvatarScope:()=>MU});var tr=ie(ot(),1);var pp=ie(Xe(),1),EU=Object.defineProperty,Zs=(e,t)=>EU(e,"name",{value:t,configurable:!0}),k3="Avatar",[DU,MU]=Ia(k3),Ys={Idle:"idle",Loading:"loading",Loaded:"loaded",Error:"error"},PU=[0,()=>{}],[OU,S3]=DU(k3),NU=tr.forwardRef(Zs(function(t,a){
let{__scopeAvatar:o,...r}=t,[n,i]=tr.useState(Ys.Idle),[c,p]=L3();return(0,pp.jsx)(OU,{scope:o,imageLoadingStatus:n,setImageLoadingStatus:i,imageCount:c,setImageCount:p,children:(0,pp.jsx)(We.span,{...r,ref:a})})},"Avatar")),BU="AvatarImage",
zU=tr.forwardRef(Zs(function(t,a){let{__scopeAvatar:o,src:r,onLoadingStatusChange:n,...i}=t,c=S3(BU,o);I3(c.setImageCount);let p=C3(r,{referrerPolicy:i.referrerPolicy,crossOrigin:i.crossOrigin,loadingStatus:c.imageLoadingStatus,setLoadingStatus:c.
setImageLoadingStatus}),m=Pa(b=>{n?.(b)}),k=tr.useRef(p);return Et(()=>{let b=k.current;k.current=p,p!==b&&m(p)},[p,m]),p===Ys.Loaded?(0,pp.jsx)(We.img,{...i,ref:a,src:r}):null},"AvatarImage")),FU="AvatarFallback",qU=tr.forwardRef(Zs(function(t,a){
let{__scopeAvatar:o,delayMs:r,...n}=t,i=S3(FU,o),[c,p]=tr.useState(r===void 0);return tr.useEffect(()=>{if(r!==void 0){let m=window.setTimeout(()=>p(!0),r);return()=>window.clearTimeout(m)}},[r]),c&&i.imageLoadingStatus!==Ys.Loaded?(0,pp.jsx)(
We.span,{...n,ref:a}):null},"AvatarFallback"));function C3(e,{loadingStatus:t,setLoadingStatus:a,referrerPolicy:o,crossOrigin:r}){return Et(()=>{if(!e){a(Ys.Error);return}let n=new window.Image,i=Zs(p=>{let m=p.currentTarget;a(Mw(m))},"hand\
leLoad"),c=Zs(()=>a(Ys.Error),"handleError");return n.addEventListener("load",i),n.addEventListener("error",c),o&&(n.referrerPolicy=o),n.crossOrigin=r??null,n.src=e,a(Mw(n)),()=>{n.removeEventListener("load",i),n.removeEventListener("error",
c),a(Ys.Idle)}},[e,r,o,a]),t}Zs(C3,"useImageLoadingStatus");function Mw(e){return e.complete?e.naturalWidth>0?Ys.Loaded:Ys.Error:Ys.Loading}Zs(Mw,"getImageLoadingStatus");function L3(){let e=PU;if(Zi){e=tr.useState(0);let[t]=e,a=tr.useRef(!1);
tr.useEffect(()=>{t>1&&!a.current&&(a.current=!0,console.warn("Avatar: Only one `Avatar.Image` component should be rendered per `Avatar.Root`, but multiple were detected. This will lead to unexpected behavior."))},[t])}return e}Zs(L3,"useIm\
ageCount");function I3(e){Zi&&tr.useEffect(()=>(e(t=>t+1),()=>{e(t=>t-1)}),[e])}Zs(I3,"useUpdateImageCount");var hp={};ra(hp,{Checkbox:()=>XU,CheckboxIndicator:()=>YU,Indicator:()=>YU,Root:()=>XU,createCheckboxScope:()=>GU,unstable_BubbleInput:()=>R3,unstable_CheckboxBubbleInput:()=>R3,unstable_CheckboxProvider:()=>Nw,unstable_CheckboxTrigger:()=>A3,
unstable_Provider:()=>Nw,unstable_Trigger:()=>A3});var to=ie(ot(),1);var T3=ie(ot(),1);var UU=Object.defineProperty,HU=(e,t)=>UU(e,"name",{value:t,configurable:!0});function mp(e){let[t,a]=T3.useState(void 0);return Et(()=>{if(e){a({width:e.offsetWidth,height:e.offsetHeight});let o=0,r=new ResizeObserver(n=>{if(!Array.isArray(
n)||!n.length)return;let i=n[0];window.cancelAnimationFrame(o),o=window.requestAnimationFrame(()=>{let c,p;if("borderBoxSize"in i){let m=i.borderBoxSize,k=Array.isArray(m)?m[0]:m;c=k.inlineSize,p=k.blockSize}else c=e.offsetWidth,p=e.offsetHeight;
a({width:c,height:p})})});return r.observe(e,{box:"border-box"}),()=>{window.cancelAnimationFrame(o),r.unobserve(e)}}else a(void 0)},[e]),t}HU(mp,"useSize");var Fr=ie(Xe(),1),VU=Object.defineProperty,Qs=(e,t)=>VU(e,"name",{value:t,configurable:!0}),Pw="Checkbox",[jU,GU]=Ia(Pw),[$U,Ow]=jU(Pw);function Nw(e){let{__scopeCheckbox:t,checked:a,children:o,defaultChecked:r,disabled:n,form:i,name:c,onCheckedChange:p,
required:m,value:k="on",internal_do_not_use_render:b}=e,[w,S]=Qo({prop:a,defaultProp:r??!1,onChange:p,caller:Pw}),[O,H]=to.useState(null),[B,L]=to.useState(null),[T,E]=to.useState(null),q=O?!!i||!!O.closest("form"):!0,G={checked:w,disabled:n,
setChecked:S,control:O,setControl:H,name:c,form:i,value:k,userClick:T,onUserClick:E,required:m,defaultChecked:ln(r)?!1:r,isFormControl:q,bubbleInput:B,setBubbleInput:L};return(0,Fr.jsx)($U,{scope:t,...G,children:_3(b)?b(G):o})}Qs(Nw,"Checkb\
oxProvider");var KU="CheckboxTrigger",A3=to.forwardRef(Qs(function({__scopeCheckbox:t,onKeyDown:a,onClick:o,...r},n){let{control:i,value:c,disabled:p,checked:m,required:k,setControl:b,setChecked:w,onUserClick:S,isFormControl:O,bubbleInput:H}=Ow(
KU,t),B=vt(n,b),L=to.useRef(m);return to.useEffect(()=>{let T=i?.form;if(T){let E=Qs(()=>w(L.current),"reset");return T.addEventListener("reset",E),()=>T.removeEventListener("reset",E)}},[i,w]),(0,Fr.jsx)(We.button,{type:"button",role:"chec\
kbox","aria-checked":ln(m)?"mixed":m,"aria-required":k,"data-state":Bw(m),"data-disabled":p?"":void 0,disabled:p,value:c,...r,ref:B,onKeyDown:Oe(a,T=>{T.key==="Enter"&&T.preventDefault()}),onClick:Oe(o,T=>{let E=T.isPropagationStopped();S({
requestedChecked:ln(m)?!0:!m,hasConsumerStoppedPropagation:E}),w(q=>ln(q)?!0:!q),H&&O&&(E||T.stopPropagation())})})},"CheckboxTrigger")),XU=to.forwardRef(Qs(function(t,a){let{__scopeCheckbox:o,name:r,checked:n,defaultChecked:i,required:c,disabled:p,
value:m,onCheckedChange:k,form:b,...w}=t;return(0,Fr.jsx)(Nw,{__scopeCheckbox:o,checked:n,defaultChecked:i,disabled:p,required:c,onCheckedChange:k,name:r,form:b,value:m,internal_do_not_use_render:({isFormControl:S})=>(0,Fr.jsxs)(Fr.Fragment,
{children:[(0,Fr.jsx)(A3,{...w,ref:a,__scopeCheckbox:o}),S&&(0,Fr.jsx)(R3,{__scopeCheckbox:o})]})})},"Checkbox")),WU="CheckboxIndicator",YU=to.forwardRef(Qs(function(t,a){let{__scopeCheckbox:o,forceMount:r,...n}=t,i=Ow(WU,o);return(0,Fr.jsx)(
Jo,{present:r||ln(i.checked)||i.checked===!0,children:(0,Fr.jsx)(We.span,{"data-state":Bw(i.checked),"data-disabled":i.disabled?"":void 0,...n,ref:a,style:{pointerEvents:"none",...t.style}})})},"CheckboxIndicator")),ZU="CheckboxBubbleInput",
R3=to.forwardRef(Qs(function({__scopeCheckbox:t,onClick:a,...o},r){let{control:n,userClick:i,checked:c,defaultChecked:p,required:m,disabled:k,name:b,value:w,form:S,bubbleInput:O,setBubbleInput:H}=Ow(ZU,t),B=vt(r,H),L=mp(n),T=to.useRef(!1),E=to.useRef(
c),q=to.useRef(i),G=to.useRef(null);to.useEffect(()=>{let Q=O;if(!Q)return;let X=window.HTMLInputElement.prototype,de=Object.getOwnPropertyDescriptor(X,"checked").set;if(!de)return;let Se=E.current!==c;E.current=c;let Ae=i!==null&&i!==q.current;
if(q.current=i,Ae)G.current=Se?null:i,Se&&(Q.indeterminate=ln(c),de.call(Q,ln(c)?!1:c)),Q.dispatchEvent(new Event("click",{bubbles:!i.hasConsumerStoppedPropagation}));else if(Se){let Ne=G.current;G.current=null;let De=Ne?.requestedChecked===
c;T.current=!0,Q.indeterminate=ln(c),de.call(Q,ln(c)?!1:c),Q.dispatchEvent(new Event("click",{bubbles:!(De&&Ne.hasConsumerStoppedPropagation)})),T.current=!1}},[O,c,i]);let Y=to.useRef(ln(c)?!1:c);return(0,Fr.jsx)(We.input,{type:"checkbox",
"aria-hidden":!0,defaultChecked:p??Y.current,required:m,disabled:k,name:b,value:w,form:S,...o,tabIndex:-1,ref:B,onClick:Oe(a,Q=>{T.current&&Q.stopPropagation()}),style:{...o.style,...L,position:"absolute",pointerEvents:"none",opacity:0,margin:0,
transform:"translateX(-100%)"}})},"CheckboxBubbleInput"));function _3(e){return typeof e=="function"}Qs(_3,"isFunction");function ln(e){return e==="indeterminate"}Qs(ln,"isIndeterminate");function Bw(e){return ln(e)?"indeterminate":e?"check\
ed":"unchecked"}Qs(Bw,"getState");var Ke=ie(ot(),1);var Ro=ie(ot(),1);var M3=["top","right","bottom","left"];var os=Math.min,Tn=Math.max,vp=Math.round,xp=Math.floor,rs=e=>({x:e,y:e}),QU={left:"right",right:"left",bottom:"top",top:"bottom"};function zw(e,t,a){return Tn(e,os(t,a))}function ns(e,t){return typeof e=="function"?e(t):e}function Js(e){return e.
split("-")[0]}function au(e){return e.split("-")[1]}function mg(e){return e==="x"?"y":"x"}function hg(e){return e==="y"?"height":"width"}function An(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function gg(e){return mg(An(e))}function P3(e,t,a){
a===void 0&&(a=!1);let o=au(e),r=gg(e),n=hg(r),i=r==="x"?o===(a?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[n]>t.floating[n]&&(i=gp(i)),[i,gp(i)]}function O3(e){let t=gp(e);return[pg(e),t,pg(t)]}function pg(e){
return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var E3=["left","right"],D3=["right","left"],JU=["top","bottom"],eH=["bottom","top"];function tH(e,t,a){switch(e){case"top":case"bottom":return a?t?D3:E3:t?E3:D3;case"\
left":case"right":return t?JU:eH;default:return[]}}function N3(e,t,a,o){let r=au(e),n=tH(Js(e),a==="start",o);return r&&(n=n.map(i=>i+"-"+r),t&&(n=n.concat(n.map(pg)))),n}function gp(e){let t=Js(e);return QU[t]+e.slice(t.length)}function aH(e){
var t,a,o,r;return{top:(t=e.top)!=null?t:0,right:(a=e.right)!=null?a:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Fw(e){return typeof e!="number"?aH(e):{top:e,right:e,bottom:e,left:e}}function ou(e){let{x:t,y:a,width:o,
height:r}=e;return{width:o,height:r,top:a,left:t,right:t+o,bottom:a+r,x:t,y:a}}function B3(e,t,a){let{reference:o,floating:r}=e,n=An(t),i=gg(t),c=hg(i),p=Js(t),m=n==="y",k=o.x+o.width/2-r.width/2,b=o.y+o.height/2-r.height/2,w=o[c]/2-r[c]/2,S;switch(p){case"top":S={x:k,y:o.y-r.height};break;case"bottom":S={x:k,y:o.y+o.
height};break;case"right":S={x:o.x+o.width,y:b};break;case"left":S={x:o.x-r.width,y:b};break;default:S={x:o.x,y:o.y}}let O=au(t);return O&&(S[i]+=w*(O==="end"?1:-1)*(a&&m?-1:1)),S}async function q3(e,t){var a;t===void 0&&(t={});let{x:o,y:r,
platform:n,rects:i,elements:c,strategy:p}=e,{boundary:m="clippingAncestors",rootBoundary:k="viewport",elementContext:b="floating",altBoundary:w=!1,padding:S=0}=ns(t,e),O=Fw(S),B=c[w?b==="floating"?"reference":"floating":b],L=ou(await n.getClippingRect(
{element:(a=await(n.isElement==null?void 0:n.isElement(B)))==null||a?B:B.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(c.floating)),boundary:m,rootBoundary:k,strategy:p})),T=b==="floating"?{x:o,y:r,width:i.floating.
width,height:i.floating.height}:i.reference,E=await(n.getOffsetParent==null?void 0:n.getOffsetParent(c.floating)),q=await(n.isElement==null?void 0:n.isElement(E))&&await(n.getScale==null?void 0:n.getScale(E))||{x:1,y:1},G=ou(n.convertOffsetParentRelativeRectToViewportRelativeRect?
await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:c,rect:T,offsetParent:E,strategy:p}):T);return{top:(L.top-G.top+O.top)/q.y,bottom:(G.bottom-L.bottom+O.bottom)/q.y,left:(L.left-G.left+O.left)/q.x,right:(G.right-L.right+
O.right)/q.x}}var oH=50,U3=async(e,t,a)=>{let{placement:o="bottom",strategy:r="absolute",middleware:n=[],platform:i}=a,c=i.detectOverflow?i:{...i,detectOverflow:q3},p=await(i.isRTL==null?void 0:i.isRTL(t)),m=await i.getElementRects({reference:e,
floating:t,strategy:r}),{x:k,y:b}=B3(m,o,p),w=o,S=0,O={};for(let H=0;H<n.length;H++){let B=n[H];if(!B)continue;let{name:L,fn:T}=B,{x:E,y:q,data:G,reset:Y}=await T({x:k,y:b,initialPlacement:o,placement:w,strategy:r,middlewareData:O,rects:m,platform:c,
elements:{reference:e,floating:t}});k=E??k,b=q??b,O[L]={...O[L],...G},Y&&S<oH&&(S++,typeof Y=="object"&&(Y.placement&&(w=Y.placement),Y.rects&&(m=Y.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:r}):Y.rects),{x:k,y:b}=B3(
m,w,p)),H=-1)}return{x:k,y:b,placement:w,strategy:r,middlewareData:O}},H3=e=>({name:"arrow",options:e,async fn(t){let{x:a,y:o,placement:r,rects:n,platform:i,elements:c,middlewareData:p}=t,{element:m,padding:k=0}=ns(e,t)||{};if(m==null)return{};
let b=Fw(k),w={x:a,y:o},S=gg(r),O=hg(S),H=await i.getDimensions(m),B=S==="y",L=B?"top":"left",T=B?"bottom":"right",E=B?"clientHeight":"clientWidth",q=n.reference[O]+n.reference[S]-w[S]-n.floating[O],G=w[S]-n.reference[S],Y=await(i.getOffsetParent==
null?void 0:i.getOffsetParent(m)),Q=Y?Y[E]:0;(!Q||!await(i.isElement==null?void 0:i.isElement(Y)))&&(Q=c.floating[E]||n.floating[O]);let X=q/2-G/2,ne=Q/2-H[O]/2-1,de=os(b[L],ne),Se=os(b[T],ne),Ae=Q-H[O]-Se,Ne=Q/2-H[O]/2+X,De=zw(de,Ne,Ae),$e=!p.
arrow&&au(r)!=null&&Ne!==De&&n.reference[O]/2-(Ne<de?de:Se)-H[O]/2<0,xe=$e?Ne<de?Ne-de:Ne-Ae:0;return{[S]:w[S]+xe,data:{[S]:De,centerOffset:Ne-De-xe,...$e&&{alignmentOffset:xe}},reset:$e}}});var V3=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var a,o;let{placement:r,middlewareData:n,rects:i,initialPlacement:c,platform:p,elements:m}=t,{mainAxis:k=!0,crossAxis:b=!0,fallbackPlacements:w,fallbackStrategy:S="\
bestFit",fallbackAxisSideDirection:O="none",flipAlignment:H=!0,...B}=ns(e,t);if((a=n.arrow)!=null&&a.alignmentOffset)return{};let L=Js(r),T=An(c),E=Js(c)===c,q=await(p.isRTL==null?void 0:p.isRTL(m.floating)),G=w||(E||!H?[gp(c)]:O3(c)),Y=O!==
"none";!w&&Y&&G.push(...N3(c,H,O,q));let Q=[c,...G],X=await p.detectOverflow(t,B),ne=[],de=((o=n.flip)==null?void 0:o.overflows)||[];if(k&&ne.push(X[L]),b){let De=P3(r,i,q);ne.push(X[De[0]],X[De[1]])}if(de=[...de,{placement:r,overflows:ne}],
!ne.every(De=>De<=0)){var Se,Ae;let De=(((Se=n.flip)==null?void 0:Se.index)||0)+1,$e=Q[De];if($e&&(!(b==="alignment"?T!==An($e):!1)||de.every(_e=>An(_e.placement)===T?_e.overflows[0]>0:!0)))return{data:{index:De,overflows:de},reset:{placement:$e}};
let xe=(Ae=de.filter(ze=>ze.overflows[0]<=0).sort((ze,_e)=>ze.overflows[1]-_e.overflows[1])[0])==null?void 0:Ae.placement;if(!xe)switch(S){case"bestFit":{var Ne;let ze=(Ne=de.filter(_e=>{if(Y){let Pe=An(_e.placement);return Pe===T||Pe==="y"}
return!0}).map(_e=>[_e.placement,_e.overflows.filter(Pe=>Pe>0).reduce((Pe,le)=>Pe+le,0)]).sort((_e,Pe)=>_e[1]-Pe[1])[0])==null?void 0:Ne[0];ze&&(xe=ze);break}case"initialPlacement":xe=c;break}if(r!==xe)return{reset:{placement:xe}}}return{}}}};
function z3(e,t){return{top:e.top-t.height,right:e.right-t.width,bottom:e.bottom-t.height,left:e.left-t.width}}function F3(e){return M3.some(t=>e[t]>=0)}var j3=function(e){return e===void 0&&(e={}),{name:"hide",options:e,async fn(t){let{rects:a,
platform:o}=t,{strategy:r="referenceHidden",...n}=ns(e,t);switch(r){case"referenceHidden":{let i=await o.detectOverflow(t,{...n,elementContext:"reference"}),c=z3(i,a.reference);return{data:{referenceHiddenOffsets:c,referenceHidden:F3(c)}}}case"\
escaped":{let i=await o.detectOverflow(t,{...n,altBoundary:!0}),c=z3(i,a.floating);return{data:{escapedOffsets:c,escaped:F3(c)}}}default:return{}}}}};var G3=new Set(["left","top"]);async function rH(e,t){let{placement:a,platform:o,elements:r}=e,n=await(o.isRTL==null?void 0:o.isRTL(r.floating)),i=Js(a),c=au(a),p=An(a)==="y",m=G3.has(i)?-1:1,k=n&&p?-1:1,b=ns(t,e),{mainAxis:w,crossAxis:S,alignmentAxis:O}=typeof b==
"number"?{mainAxis:b,crossAxis:0,alignmentAxis:null}:{mainAxis:b.mainAxis||0,crossAxis:b.crossAxis||0,alignmentAxis:b.alignmentAxis};return c&&typeof O=="number"&&(S=c==="end"?O*-1:O),p?{x:S*k,y:w*m}:{x:w*m,y:S*k}}var $3=function(e){return e===
void 0&&(e=0),{name:"offset",options:e,async fn(t){var a,o;let{x:r,y:n,placement:i,middlewareData:c}=t,p=await rH(t,e);return i===((a=c.offset)==null?void 0:a.placement)&&(o=c.arrow)!=null&&o.alignmentOffset?{}:{x:r+p.x,y:n+p.y,data:{...p,placement:i}}}}},
K3=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:a,y:o,placement:r,platform:n}=t,{mainAxis:i=!0,crossAxis:c=!1,limiter:p={fn:T=>{let{x:E,y:q}=T;return{x:E,y:q}}},...m}=ns(e,t),k={x:a,y:o},b=await n.detectOverflow(
t,m),w=An(r),S=mg(w),O=k[S],H=k[w],B=(T,E)=>zw(E+b[T==="y"?"top":"left"],E,E-b[T==="y"?"bottom":"right"]);i&&(O=B(S,O)),c&&(H=B(w,H));let L=p.fn({...t,[S]:O,[w]:H});return{...L,data:{x:L.x-a,y:L.y-o,enabled:{[S]:i,[w]:c}}}}}},X3=function(e){
return e===void 0&&(e={}),{options:e,fn(t){var a,o;let{x:r,y:n,placement:i,rects:c,middlewareData:p}=t,{offset:m=0,mainAxis:k=!0,crossAxis:b=!0}=ns(e,t),w={x:r,y:n},S=An(i),O=mg(S),H=w[O],B=w[S],L=ns(m,t),T=typeof L=="number"?{mainAxis:L,crossAxis:0}:
{mainAxis:(a=L.mainAxis)!=null?a:0,crossAxis:(o=L.crossAxis)!=null?o:0};if(k){let G=O==="y"?"height":"width",Y=c.reference[O]-c.floating[G]+T.mainAxis,Q=c.reference[O]+c.reference[G]-T.mainAxis;H<Y?H=Y:H>Q&&(H=Q)}if(b){var E,q;let G=O==="y"?
"width":"height",Y=G3.has(Js(i)),Q=c.reference[S]-c.floating[G]+(Y&&((E=p.offset)==null?void 0:E[S])||0)+(Y?0:T.crossAxis),X=c.reference[S]+c.reference[G]+(Y?0:((q=p.offset)==null?void 0:q[S])||0)-(Y?T.crossAxis:0);B<Q?B=Q:B>X&&(B=X)}return{
[O]:H,[S]:B}}}},W3=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:a,rects:o,platform:r,elements:n}=t,{apply:i=()=>{},...c}=ns(e,t),p=await r.detectOverflow(t,c),m=Js(a),k=au(a),b=An(a)==="y",{width:w,
height:S}=o.floating,O,H;m==="top"||m==="bottom"?(O=m,H=k===(await(r.isRTL==null?void 0:r.isRTL(n.floating))?"start":"end")?"left":"right"):(H=m,O=k==="end"?"top":"bottom");let B=S-p.top-p.bottom,L=w-p.left-p.right,T=os(S-p[O],B),E=os(w-p[H],
L),q=t.middlewareData.shift,G=!q,Y=T,Q=E;q!=null&&q.enabled.x&&(Q=L),q!=null&&q.enabled.y&&(Y=B),G&&!k&&(b?Q=w-2*Tn(p.left,p.right):Y=S-2*Tn(p.top,p.bottom)),await i({...t,availableWidth:Q,availableHeight:Y});let X=await r.getDimensions(n.floating);
return w!==X.width||S!==X.height?{reset:{rects:!0}}:{}}}};function vg(){return typeof window<"u"}function su(e){return Z3(e)?(e.nodeName||"").toLowerCase():"#document"}function ar(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function ss(e){var t;return(t=(Z3(e)?
e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Z3(e){return vg()?e instanceof Node||e instanceof ar(e).Node:!1}function Rn(e){return vg()?e instanceof Element||e instanceof ar(e).Element:!1}function el(e){
return vg()?e instanceof HTMLElement||e instanceof ar(e).HTMLElement:!1}function Y3(e){return!vg()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ar(e).ShadowRoot}function bp(e){let{overflow:t,overflowX:a,overflowY:o,display:r}=_n(
e);return/auto|scroll|overlay|hidden|clip/.test(t+o+a)&&r!=="inline"&&r!=="contents"}function Q3(e){return/^(table|td|th)$/.test(su(e))}function yp(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}
var nH=/transform|translate|scale|rotate|perspective|filter/,sH=/paint|layout|strict|content/,ru=e=>!!e&&e!=="none",qw;function xg(e){let t=Rn(e)?_n(e):e;return ru(t.transform)||ru(t.translate)||ru(t.scale)||ru(t.rotate)||ru(t.perspective)||
!bg()&&(ru(t.backdropFilter)||ru(t.filter))||nH.test(t.willChange||"")||sH.test(t.contain||"")}function J3(e){let t=Jl(e);for(;el(t)&&!Qc(t);){if(xg(t))return t;if(yp(t))return null;t=Jl(t)}return null}function bg(){return qw==null&&(qw=typeof CSS<
"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),qw}function Qc(e){return/^(html|body|#document)$/.test(su(e))}function _n(e){return ar(e).getComputedStyle(e)}function wp(e){return Rn(e)?{scrollLeft:e.scrollLeft,scrollTop:e.
scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Jl(e){if(su(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Y3(e)&&e.host||ss(e);return Y3(t)?t.host:t}function e5(e){let t=Jl(e);return Qc(t)?(e.ownerDocument||e).body:
el(t)&&bp(t)?t:e5(t)}function nu(e,t,a){var o;t===void 0&&(t=[]),a===void 0&&(a=!0);let r=e5(e),n=r===((o=e.ownerDocument)==null?void 0:o.body),i=ar(r);if(n){let c=yg(i);return t.concat(i,i.visualViewport||[],bp(r)?r:[],c&&a?nu(c):[])}else return t.
concat(r,nu(r,[],a))}function yg(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function o5(e){let t=_n(e),a=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=el(e),n=r?e.offsetWidth:a,i=r?e.offsetHeight:o,c=vp(a)!==n||vp(o)!==i;return c&&(a=n,o=i),{width:a,height:o,$:c}}function Hw(e){return Rn(e)?e:e.contextElement}
function Jc(e){let t=Hw(e);if(!el(t))return rs(1);let a=t.getBoundingClientRect(),{width:o,height:r,$:n}=o5(t),i=(n?vp(a.width):a.width)/o,c=(n?vp(a.height):a.height)/r;return(!i||!Number.isFinite(i))&&(i=1),(!c||!Number.isFinite(c))&&(c=1),
{x:i,y:c}}var lH=rs(0);function r5(e){let t=ar(e);return!bg()||!t.visualViewport?lH:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function iH(e,t,a){return t===void 0&&(t=!1),!!a&&t&&a===ar(e)}function lu(e,t,a,o){t===void 0&&
(t=!1),a===void 0&&(a=!1);let r=e.getBoundingClientRect(),n=Hw(e),i=rs(1);t&&(o?Rn(o)&&(i=Jc(o)):i=Jc(e));let c=iH(n,a,o)?r5(n):rs(0),p=(r.left+c.x)/i.x,m=(r.top+c.y)/i.y,k=r.width/i.x,b=r.height/i.y;if(n&&o){let w=ar(n),S=Rn(o)?ar(o):o,O=w,
H=yg(O);for(;H&&S!==O;){let B=Jc(H),L=H.getBoundingClientRect(),T=_n(H),E=L.left+(H.clientLeft+parseFloat(T.paddingLeft))*B.x,q=L.top+(H.clientTop+parseFloat(T.paddingTop))*B.y;p*=B.x,m*=B.y,k*=B.x,b*=B.y,p+=E,m+=q,O=ar(H),H=yg(O)}}return ou(
{width:k,height:b,x:p,y:m})}function wg(e,t){let a=wp(e).scrollLeft;return t?t.left+a:lu(ss(e)).left+a}function n5(e,t){let a=e.getBoundingClientRect(),o=a.left+t.scrollLeft-wg(e,a),r=a.top+t.scrollTop;return{x:o,y:r}}function uH(e){let{elements:t,
rect:a,offsetParent:o,strategy:r}=e,n=r==="fixed",i=ss(o),c=t?yp(t.floating):!1;if(o===i||c&&n)return a;let p={scrollLeft:0,scrollTop:0},m=rs(1),k=rs(0),b=el(o);if((b||!n)&&((su(o)!=="body"||bp(i))&&(p=wp(o)),b)){let S=lu(o);m=Jc(o),k.x=S.x+
o.clientLeft,k.y=S.y+o.clientTop}let w=i&&!b&&!n?n5(i,p):rs(0);return{width:a.width*m.x,height:a.height*m.y,x:a.x*m.x-p.scrollLeft*m.x+k.x+w.x,y:a.y*m.y-p.scrollTop*m.y+k.y+w.y}}function cH(e){return e.getClientRects?Array.from(e.getClientRects()):
[]}function fH(e){let t=wp(e),a=e.ownerDocument.body,o=Tn(e.scrollWidth,e.clientWidth,a.scrollWidth,a.clientWidth),r=Tn(e.scrollHeight,e.clientHeight,a.scrollHeight,a.clientHeight),n=-t.scrollLeft+wg(e),i=-t.scrollTop;return _n(a).direction===
"rtl"&&(n+=Tn(e.clientWidth,a.clientWidth)-o),{width:o,height:r,x:n,y:i}}var dH=25;function pH(e,t,a){a===void 0&&(a="viewport");let o=a==="layoutViewport",r=ar(e),n=ss(e),i=r.visualViewport,c=n.clientWidth,p=n.clientHeight,m=0,k=0;if(i){let w=!bg()||
t==="fixed";o?w||(m=-i.offsetLeft,k=-i.offsetTop):(c=i.width,p=i.height,w&&(m=i.offsetLeft,k=i.offsetTop))}if(wg(n)<=0){let w=n.ownerDocument,S=w.body,O=getComputedStyle(S),H=w.compatMode==="CSS1Compat"&&parseFloat(O.marginLeft)+parseFloat(
O.marginRight)||0,B=Math.abs(n.clientWidth-S.clientWidth-H),L=getComputedStyle(n).scrollbarGutter==="stable both-edges"?B/2:B;L<=dH&&(c-=L)}return{width:c,height:p,x:m,y:k}}function mH(e,t){let a=lu(e,!0,t==="fixed"),o=a.top+e.clientTop,r=a.
left+e.clientLeft,n=Jc(e),i=e.clientWidth*n.x,c=e.clientHeight*n.y,p=r*n.x,m=o*n.y;return{width:i,height:c,x:p,y:m}}function t5(e,t,a){let o;if(t==="viewport"||t==="layoutViewport")o=pH(e,a,t);else if(t==="document")o=fH(ss(e));else if(Rn(t))
o=mH(t,a);else{let r=r5(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return ou(o)}function hH(e,t){let a=t.get(e);if(a)return a;let o=nu(e,[],!1).filter(c=>Rn(c)&&su(c)!=="body"),r=null,n=_n(e).position==="fixed",i=n?Jl(e):e;for(;Rn(
i)&&!Qc(i);){let c=_n(i),p=xg(i),m=r?r.position:n?"fixed":"";!p&&(m==="fixed"||m==="absolute"&&c.position==="static")?o=o.filter(b=>b!==i):r=c,i=Jl(i)}return t.set(e,o),o}function gH(e){let{element:t,boundary:a,rootBoundary:o,strategy:r}=e,
i=[...a==="clippingAncestors"?yp(t)?[]:hH(t,this._c):[].concat(a),o],c=t5(t,i[0],r),p=c.top,m=c.right,k=c.bottom,b=c.left;for(let w=1;w<i.length;w++){let S=t5(t,i[w],r);p=Tn(S.top,p),m=os(S.right,m),k=os(S.bottom,k),b=Tn(S.left,b)}return{width:m-
b,height:k-p,x:b,y:p}}function vH(e){let{width:t,height:a}=o5(e);return{width:t,height:a}}function xH(e,t,a){let o=el(t),r=ss(t),n=a==="fixed",i=lu(e,!0,n,t),c={scrollLeft:0,scrollTop:0},p=rs(0);if((o||!n)&&((su(t)!=="body"||bp(r))&&(c=wp(t)),
o)){let w=lu(t,!0,n,t);p.x=w.x+t.clientLeft,p.y=w.y+t.clientTop}!o&&r&&(p.x=wg(r));let m=r&&!o&&!n?n5(r,c):rs(0),k=i.left+c.scrollLeft-p.x-m.x,b=i.top+c.scrollTop-p.y-m.y;return{x:k,y:b,width:i.width,height:i.height}}function Uw(e){return _n(
e).position==="static"}function a5(e,t){if(!el(e)||_n(e).position==="fixed")return null;if(t)return t(e);let a=e.offsetParent;return ss(e)===a&&(a=a.ownerDocument.body),a}function s5(e,t){let a=ar(e);if(yp(e))return a;if(!el(e)){let r=Jl(e);
for(;r&&!Qc(r);){if(Rn(r)&&!Uw(r))return r;r=Jl(r)}return a}let o=a5(e,t);for(;o&&Q3(o)&&Uw(o);)o=a5(o,t);return o&&Qc(o)&&Uw(o)&&!xg(o)?a:o||J3(e)||a}var bH=async function(e){let t=this.getOffsetParent||s5,a=this.getDimensions,o=await a(e.
floating);return{reference:xH(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function yH(e){return _n(e).direction==="rtl"}var l5={convertOffsetParentRelativeRectToViewportRelativeRect:uH,getDocumentElement:ss,
getClippingRect:gH,getOffsetParent:s5,getElementRects:bH,getClientRects:cH,getDimensions:vH,getScale:Jc,isElement:Rn,isRTL:yH};function i5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function wH(e,t,a){let o=null,
r,n=ss(e);function i(){var k;clearTimeout(r),(k=o)==null||k.disconnect(),o=null}function c(k,b){k===void 0&&(k=!1),b===void 0&&(b=1),i();let w=e.getBoundingClientRect(),{left:S,top:O,width:H,height:B}=w;if(k||t(),!H||!B)return;let L=xp(O),T=xp(
n.clientWidth-(S+H)),E=xp(n.clientHeight-(O+B)),q=xp(S),Y={rootMargin:-L+"px "+-T+"px "+-E+"px "+-q+"px",threshold:Tn(0,os(1,b))||1},Q=!0;function X(ne){let de=ne[0].intersectionRatio;if(!i5(w,e.getBoundingClientRect()))return c();if(de!==b){
if(!Q)return c();de?c(!1,de):r=setTimeout(()=>{c(!1,1e-7)},1e3)}Q=!1}try{o=new IntersectionObserver(X,{...Y,root:n.ownerDocument})}catch{o=new IntersectionObserver(X,Y)}o.observe(e)}let p=ar(e),m=()=>c(a);return p.addEventListener("resize",
m),c(!0),()=>{p.removeEventListener("resize",m),i()}}function Vw(e,t,a,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:n=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:c=typeof IntersectionObserver=="function",
animationFrame:p=!1}=o,m=Hw(e),k=r||n?[...m?nu(m):[],...t?nu(t):[]]:[];k.forEach(L=>{r&&L.addEventListener("scroll",a),n&&L.addEventListener("resize",a)});let b=m&&c?wH(m,a,n):null,w=-1,S=null;i&&(S=new ResizeObserver(L=>{let[T]=L;T&&T.target===
m&&S&&t&&(S.unobserve(t),cancelAnimationFrame(w),w=requestAnimationFrame(()=>{var E;(E=S)==null||E.observe(t)})),a()}),m&&!p&&S.observe(m),t&&S.observe(t));let O,H=p?lu(e):null;p&&B();function B(){let L=lu(e);H&&!i5(H,L)&&a(),H=L,O=requestAnimationFrame(
B)}return a(),()=>{var L;k.forEach(T=>{r&&T.removeEventListener("scroll",a),n&&T.removeEventListener("resize",a)}),b?.(),(L=S)==null||L.disconnect(),S=null,p&&cancelAnimationFrame(O)}}var u5=$3;var c5=K3,f5=V3,d5=W3,p5=j3,jw=H3;var m5=X3,Gw=(e,t,a)=>{let o=new Map,r=a??{},n={...l5,...r.platform,_c:o};return U3(e,t,{...r,platform:n})};var ja=ie(ot(),1),g5=ie(ot(),1),v5=ie(vi(),1),kH=typeof document<"u",SH=function(){},kg=kH?g5.useLayoutEffect:SH;function Sg(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;
let a,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(a=e.length,a!==t.length)return!1;for(o=a;o--!==0;)if(!Sg(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),a=r.length,a!==Object.keys(t).length)return!1;for(o=a;o--!==0;)if(!{}.hasOwnProperty.
call(t,r[o]))return!1;for(o=a;o--!==0;){let n=r[o];if(!(n==="_owner"&&e.$$typeof)&&!Sg(e[n],t[n]))return!1}return!0}return e!==e&&t!==t}function x5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function h5(e,t){
let a=x5(e);return Math.round(t*a)/a}function $w(e){let t=ja.useRef(e);return kg(()=>{t.current=e}),t}function b5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:a="absolute",middleware:o=[],platform:r,elements:{reference:n,floating:i}={},
transform:c=!0,whileElementsMounted:p,open:m}=e,[k,b]=ja.useState({x:0,y:0,strategy:a,placement:t,middlewareData:{},isPositioned:!1}),[w,S]=ja.useState(o);Sg(w,o)||S(o);let[O,H]=ja.useState(null),[B,L]=ja.useState(null),T=ja.useCallback(_e=>{
_e!==Y.current&&(Y.current=_e,H(_e))},[]),E=ja.useCallback(_e=>{_e!==Q.current&&(Q.current=_e,L(_e))},[]),q=n||O,G=i||B,Y=ja.useRef(null),Q=ja.useRef(null),X=ja.useRef(k),ne=p!=null,de=$w(p),Se=$w(r),Ae=$w(m),Ne=ja.useCallback(()=>{if(!Y.current||
!Q.current)return;let _e={placement:t,strategy:a,middleware:w};Se.current&&(_e.platform=Se.current),Gw(Y.current,Q.current,_e).then(Pe=>{let le={...Pe,isPositioned:Ae.current!==!1};De.current&&!Sg(X.current,le)&&(X.current=le,v5.flushSync(()=>{
b(le)}))})},[w,t,a,Se,Ae]);kg(()=>{m===!1&&X.current.isPositioned&&(X.current.isPositioned=!1,b(_e=>({..._e,isPositioned:!1})))},[m]);let De=ja.useRef(!1);kg(()=>(De.current=!0,()=>{De.current=!1}),[]),kg(()=>{if(q&&(Y.current=q),G&&(Q.current=
G),q&&G){if(de.current)return de.current(q,G,Ne);Ne()}},[q,G,Ne,de,ne]);let $e=ja.useMemo(()=>({reference:Y,floating:Q,setReference:T,setFloating:E}),[T,E]),xe=ja.useMemo(()=>({reference:q,floating:G}),[q,G]),ze=ja.useMemo(()=>{let _e={position:a,
left:0,top:0};if(!xe.floating)return _e;let Pe=h5(xe.floating,k.x),le=h5(xe.floating,k.y);return c?{..._e,transform:"translate("+Pe+"px, "+le+"px)",...x5(xe.floating)>=1.5&&{willChange:"transform"}}:{position:a,left:Pe,top:le}},[a,c,xe.floating,
k.x,k.y]);return ja.useMemo(()=>({...k,update:Ne,refs:$e,elements:xe,floatingStyles:ze}),[k,Ne,$e,xe,ze])}var CH=e=>{function t(a){return{}.hasOwnProperty.call(a,"current")}return{name:"arrow",options:e,fn(a){let{element:o,padding:r}=typeof e==
"function"?e(a):e;return o&&t(o)?o.current!=null?jw({element:o.current,padding:r}).fn(a):{}:o?jw({element:o,padding:r}).fn(a):{}}}},y5=(e,t)=>{let a=u5(e);return{name:a.name,fn:a.fn,options:[e,t]}},w5=(e,t)=>{let a=c5(e);return{name:a.name,
fn:a.fn,options:[e,t]}},k5=(e,t)=>({fn:m5(e).fn,options:[e,t]}),S5=(e,t)=>{let a=f5(e);return{name:a.name,fn:a.fn,options:[e,t]}},C5=(e,t)=>{let a=d5(e);return{name:a.name,fn:a.fn,options:[e,t]}};var L5=(e,t)=>{let a=p5(e);return{name:a.name,fn:a.fn,options:[e,t]}};var I5=(e,t)=>{let a=CH(e);return{name:a.name,fn:a.fn,options:[e,t]}};var T5=ie(ot(),1);var Kw=ie(Xe(),1),LH=Object.defineProperty,IH=(e,t)=>LH(e,"name",{value:t,configurable:!0}),A5=T5.forwardRef(IH(function(t,a){let{children:o,width:r=10,height:n=5,...i}=t;return(0,Kw.jsx)(We.svg,{...i,ref:a,width:r,height:n,viewBox:"0 0 30 \
10",preserveAspectRatio:"none",children:t.asChild?o:(0,Kw.jsx)("polygon",{points:"0,0 30,0 15,10"})})},"Arrow"));var ei=ie(Xe(),1),AH=Object.defineProperty,tl=(e,t)=>AH(e,"name",{value:t,configurable:!0});var R5={Partial:"partial",Always:"always"},_5={Optimized:"optimized",Always:"always"},E5="Popper",[D5,ef]=Ia(E5),[RH,M5]=D5(E5),kp=tl(e=>{let{__scopePopper:t,children:a}=e,[o,r]=Ro.useState(null),[n,i]=Ro.useState(void 0);return(0,ei.jsx)(RH,
{scope:t,anchor:o,onAnchorChange:r,placementState:n,setPlacementState:i,children:a})},"Popper"),_H="PopperAnchor",Cg=Ro.forwardRef(tl(function(t,a){let{__scopePopper:o,virtualRef:r,...n}=t,i=M5(_H,o),c=Ro.useRef(null),p=i.onAnchorChange,m=Ro.useCallback(
H=>{c.current=H,H&&p(H)},[p]),k=vt(a,m),b=Ro.useRef(null);Ro.useEffect(()=>{if(!r)return;let H=b.current;b.current=r.current,H!==b.current&&p(b.current)});let w=i.placementState&&Tg(i.placementState),S=w?.[0],O=w?.[1];return r?null:(0,ei.jsx)(
We.div,{"data-radix-popper-side":S,"data-radix-popper-align":O,...n,ref:k})},"PopperAnchor")),P5="PopperContent",[EH,DH]=D5(P5),Lg=Ro.forwardRef(tl(function(t,a){let{__scopePopper:o,side:r="bottom",sideOffset:n=0,align:i="center",alignOffset:c=0,
arrowPadding:p=0,avoidCollisions:m=!0,collisionBoundary:k=[],collisionPadding:b=0,sticky:w=R5.Partial,hideWhenDetached:S=!1,updatePositionStrategy:O=_5.Optimized,onPlaced:H,...B}=t,L=M5(P5,o),[T,E]=Ro.useState(null),q=vt(a,E),[G,Y]=Ro.useState(
null),Q=mp(G),X=Q?.width??0,ne=Q?.height??0,de=r+(i!=="center"?"-"+i:""),Se=typeof b=="number"?b:{top:0,right:0,bottom:0,left:0,...b},Ae=Array.isArray(k)?k:[k],Ne=Ae.length>0,De={padding:Se,boundary:Ae.filter(O5),altBoundary:Ne},{refs:$e,floatingStyles:xe,
placement:ze,isPositioned:_e,middlewareData:Pe}=b5({strategy:"fixed",placement:de,whileElementsMounted:tl((...Fe)=>Vw(...Fe,{animationFrame:O===_5.Always}),"whileElementsMounted"),elements:{reference:L.anchor},middleware:[y5({mainAxis:n+ne,
alignmentAxis:c}),m&&w5({mainAxis:!0,crossAxis:!1,...w===R5.Partial?{limiter:k5()}:{},...De}),m&&S5({...De}),C5({...De,apply:tl(({elements:Fe,rects:qe,availableWidth:Tt,availableHeight:kt})=>{let{width:Ze,height:it}=qe.reference,ft=Fe.floating.
style;ft.setProperty("--radix-popper-available-width",`${Tt}px`),ft.setProperty("--radix-popper-available-height",`${kt}px`),ft.setProperty("--radix-popper-anchor-width",`${Ze}px`),ft.setProperty("--radix-popper-anchor-height",`${it}px`)},"\
apply")}),G&&I5({element:G,padding:p}),OH({arrowWidth:X,arrowHeight:ne}),S&&L5(Ne?{strategy:"referenceHidden",...De}:{strategy:"referenceHidden",padding:De.padding,altBoundary:De.altBoundary})]}),le=L.setPlacementState;Et(()=>(le(ze),()=>{le(
void 0)}),[ze,le]);let[tt,bt]=Tg(ze),Ft=Pa(H);Et(()=>{_e&&Ft?.()},[_e,Ft]);let Ye=Pe.arrow?.x,Ee=Pe.arrow?.y,me=Pe.arrow?.centerOffset!==0,[lt,It]=Ro.useState();return Et(()=>{T&&It(window.getComputedStyle(T).zIndex)},[T]),(0,ei.jsx)("div",
{ref:$e.setFloating,"data-radix-popper-content-wrapper":"",style:{...xe,transform:_e?xe.transform:"translate(0, -200%)",minWidth:"max-content",zIndex:lt,"--radix-popper-transform-origin":[Pe.transformOrigin?.x,Pe.transformOrigin?.y].join(" "),
...Pe.hide?.referenceHidden&&{visibility:"hidden",pointerEvents:"none"}},dir:t.dir,children:(0,ei.jsx)(EH,{scope:o,placedSide:tt,placedAlign:bt,onArrowChange:Y,arrowX:Ye,arrowY:Ee,shouldHideArrow:me,children:(0,ei.jsx)(We.div,{"data-side":tt,
"data-align":bt,...B,ref:q,style:{...B.style,animation:_e?B.style?.animation:"none"}})})})},"PopperContent")),MH="PopperArrow",PH={top:"bottom",right:"left",bottom:"top",left:"right"},Ig=Ro.forwardRef(tl(function(t,a){let{__scopePopper:o,...r}=t,
n=DH(MH,o),i=PH[n.placedSide];return(0,ei.jsx)("span",{ref:n.onArrowChange,style:{position:"absolute",left:n.arrowX,top:n.arrowY,[i]:0,transformOrigin:{top:"",right:"0 0",bottom:"center 0",left:"100% 0"}[n.placedSide],transform:{top:"transl\
ateY(100%)",right:"translateY(50%) rotate(90deg) translateX(-50%)",bottom:"rotate(180deg)",left:"translateY(50%) rotate(-90deg) translateX(50%)"}[n.placedSide],visibility:n.shouldHideArrow?"hidden":void 0},children:(0,ei.jsx)(A5,{...r,ref:a,
style:{...r.style,display:"block"}})})},"PopperArrow"));function O5(e){return e!==null}tl(O5,"isNotNull");var OH=tl(e=>({name:"transformOrigin",options:e,fn(t){let{placement:a,rects:o,middlewareData:r}=t,i=r.arrow?.centerOffset!==0,c=i?0:e.
arrowWidth,p=i?0:e.arrowHeight,[m,k]=Tg(a),b={start:"0%",center:"50%",end:"100%"}[k],w=(r.arrow?.x??0)+c/2,S=(r.arrow?.y??0)+p/2,O="",H="";return m==="bottom"?(O=i?b:`${w}px`,H=`${-p}px`):m==="top"?(O=i?b:`${w}px`,H=`${o.floating.height+p}p\
x`):m==="right"?(O=`${-p}px`,H=i?b:`${S}px`):m==="left"&&(O=`${o.floating.width+p}px`,H=i?b:`${S}px`),{data:{x:O,y:H}}}}),"transformOrigin");function Tg(e){let[t,a="center"]=e.split("-");return[t,a]}tl(Tg,"getSideAndAlignFromPlacement");var fo=ie(ot(),1);var BH=ie(ot(),1),Ag=ie(ot(),1),NH=Object.defineProperty,Ww=(e,t)=>NH(e,"name",{value:t,configurable:!0}),Xw=!1;function B5(){let[e,t]=Ag.useState(Xw);return Ag.useEffect(()=>{Xw||(Xw=!0,t(!0))},[]),e}Ww(B5,"useIsHydrated");var z5=BH[" useS\
yncExternalStore ".trim().toString()];function F5(){return()=>{}}Ww(F5,"subscribe");function q5(){return z5(F5,()=>!0,()=>!1)}Ww(q5,"useIsHydratedModern");var U5=typeof z5=="function"?q5:B5;var ti=ie(Xe(),1),zH=Object.defineProperty,iu=(e,t)=>zH(e,"name",{value:t,configurable:!0}),Yw="rovingFocusGroup.onEntryFocus",FH={bubbles:!1,cancelable:!0},Rg="RovingFocusGroup",[Zw,V5,qH]=Yi(Rg),[UH,tf]=Ia(Rg,[qH]),H5={Vertical:"vertical",
Horizontal:"horizontal"},HH={LTR:"ltr",RTL:"rtl"},[VH,jH]=UH(Rg),_g=fo.forwardRef(iu(function(t,a){return(0,ti.jsx)(Zw.Provider,{scope:t.__scopeRovingFocusGroup,children:(0,ti.jsx)(Zw.Slot,{scope:t.__scopeRovingFocusGroup,children:(0,ti.jsx)(
GH,{...t,ref:a})})})},"RovingFocusGroup")),GH=fo.forwardRef(iu(function(t,a){let{__scopeRovingFocusGroup:o,orientation:r,loop:n=!1,dir:i,currentTabStopId:c,defaultCurrentTabStopId:p,onCurrentTabStopIdChange:m,onEntryFocus:k,preventScrollOnEntryFocus:b=!1,
...w}=t,S=fo.useRef(null),O=vt(a,S),H=Xs(i),[B,L]=Qo({prop:c,defaultProp:p??null,onChange:m,caller:Rg}),[T,E]=fo.useState(!1),q=Pa(k),G=V5(o),Y=fo.useRef(!1),[Q,X]=fo.useState(0);return fo.useEffect(()=>{let ne=S.current;if(ne)return ne.addEventListener(
Yw,q),()=>ne.removeEventListener(Yw,q)},[q]),(0,ti.jsx)(VH,{scope:o,orientation:r,dir:H,loop:n,currentTabStopId:B,onItemFocus:fo.useCallback(ne=>L(ne),[L]),onItemShiftTab:fo.useCallback(()=>E(!0),[]),onFocusableItemAdd:fo.useCallback(()=>X(
ne=>ne+1),[]),onFocusableItemRemove:fo.useCallback(()=>X(ne=>ne-1),[]),children:(0,ti.jsx)(We.div,{tabIndex:T||Q===0?-1:0,"data-orientation":r,...w,ref:O,style:{outline:"none",...t.style},onMouseDown:Oe(t.onMouseDown,()=>{Y.current=!0}),onFocus:Oe(
t.onFocus,ne=>{let de=!Y.current;if(ne.target===ne.currentTarget&&de&&!T){let Se=new CustomEvent(Yw,FH);if(ne.currentTarget.dispatchEvent(Se),!Se.defaultPrevented){let Ae=G().filter(ze=>ze.focusable),Ne=Ae.find(ze=>ze.active),De=Ae.find(ze=>ze.
id===B),xe=[Ne,De,...Ae].filter(Boolean).map(ze=>ze.ref.current);Qw(xe,b)}}Y.current=!1}),onBlur:Oe(t.onBlur,()=>E(!1))})})},"RovingFocusGroupImpl")),$H="RovingFocusGroupItem",Eg=fo.forwardRef(iu(function(t,a){let{__scopeRovingFocusGroup:o,
focusable:r=!0,active:n=!1,tabStopId:i,children:c,...p}=t,m=eo(),k=i||m,b=jH($H,o),w=b.currentTabStopId===k,S=V5(o),{onFocusableItemAdd:O,onFocusableItemRemove:H,currentTabStopId:B}=b,L=U5();return Et(()=>{if(!(!L||!r))return O(),()=>H()},[
L,r,O,H]),fo.useEffect(()=>{if(!(L||!r))return O(),()=>H()},[L,r,O,H]),(0,ti.jsx)(Zw.ItemSlot,{scope:o,id:k,focusable:r,active:n,children:(0,ti.jsx)(We.span,{tabIndex:w?0:-1,"data-orientation":b.orientation,...p,ref:a,onMouseDown:Oe(t.onMouseDown,
T=>{r?b.onItemFocus(k):T.preventDefault()}),onFocus:Oe(t.onFocus,()=>b.onItemFocus(k)),onKeyDown:Oe(t.onKeyDown,T=>{if(T.key==="Tab"&&T.shiftKey){b.onItemShiftTab();return}if(T.target!==T.currentTarget)return;let E=G5(T,b.orientation,b.dir);
if(E!==void 0){if(T.metaKey||T.ctrlKey||T.altKey||T.shiftKey)return;T.preventDefault();let G=S().filter(Y=>Y.focusable).map(Y=>Y.ref.current);if(E==="last")G.reverse();else if(E==="prev"||E==="next"){E==="prev"&&G.reverse();let Y=G.indexOf(
T.currentTarget);G=b.loop?$5(G,Y+1):G.slice(Y+1)}setTimeout(()=>Qw(G))}}),children:typeof c=="function"?c({isCurrentTabStop:w,hasTabStop:B!=null}):c})})},"RovingFocusGroupItem")),KH={ArrowLeft:"prev",ArrowUp:"prev",ArrowRight:"next",ArrowDown:"\
next",PageUp:"first",Home:"first",PageDown:"last",End:"last"};function j5(e,t){return t!==HH.RTL?e:e==="ArrowLeft"?"ArrowRight":e==="ArrowRight"?"ArrowLeft":e}iu(j5,"getDirectionAwareKey");function G5(e,t,a){let o=j5(e.key,a);if(!(t===H5.Vertical&&
["ArrowLeft","ArrowRight"].includes(o))&&!(t===H5.Horizontal&&["ArrowUp","ArrowDown"].includes(o)))return KH[o]}iu(G5,"getFocusIntent");function Qw(e,t=!1){let a=document.activeElement;for(let o of e)if(o===a||(o.focus({preventScroll:t}),document.
activeElement!==a))return}iu(Qw,"focusFirst");function $5(e,t){return e.map((a,o)=>e[(t+o)%e.length])}iu($5,"wrapArray");var mt=ie(Xe(),1),XH=Object.defineProperty,zt=(e,t)=>XH(e,"name",{value:t,configurable:!0}),WH={LTR:"ltr",RTL:"rtl"},Jw=["Enter"," "],YH=["ArrowDown","PageUp","Home"],W5=["ArrowUp","PageDown","End"],ZH=[...YH,...W5],QH={ltr:[...Jw,"ArrowRig\
ht"],rtl:[...Jw,"ArrowLeft"]},JH={ltr:["ArrowLeft"],rtl:["ArrowRight"]},Mg="Menu",[Sp,eV,tV]=Yi(Mg),[uu,tk]=Ia(Mg,[tV,ef,tf]),Lp=ef(),Y5=tf(),[Z5,ai]=uu(Mg),[aV,Ip]=uu(Mg),Q5=zt(e=>{let{__scopeMenu:t,open:a=!1,children:o,dir:r,onOpenChange:n,
modal:i=!0}=e,c=Lp(t),[p,m]=Ke.useState(null),k=Ke.useRef(!1),b=Pa(n),w=Xs(r);return Ke.useEffect(()=>{let S=zt(()=>{k.current=!0,document.addEventListener("pointerdown",O,{capture:!0,once:!0}),document.addEventListener("pointermove",O,{capture:!0,
once:!0})},"handleKeyDown"),O=zt(()=>k.current=!1,"handlePointer");return document.addEventListener("keydown",S,{capture:!0}),()=>{document.removeEventListener("keydown",S,{capture:!0}),document.removeEventListener("pointerdown",O,{capture:!0}),
document.removeEventListener("pointermove",O,{capture:!0})}},[]),Ke.useEffect(()=>{if(!a)return;let S=zt(()=>b(!1),"handleBlur");return window.addEventListener("blur",S),()=>window.removeEventListener("blur",S)},[a,b]),(0,mt.jsx)(kp,{...c,children:(0,mt.jsx)(
Z5,{scope:t,open:a,onOpenChange:b,content:p,onContentChange:m,children:(0,mt.jsx)(aV,{scope:t,onClose:Ke.useCallback(()=>b(!1),[b]),isUsingKeyboardRef:k,dir:w,modal:i,children:o})})})},"Menu"),ak=Ke.forwardRef(zt(function(t,a){let{__scopeMenu:o,
...r}=t,n=Lp(o);return(0,mt.jsx)(Cg,{...n,...r,ref:a})},"MenuAnchor")),J5="MenuPortal",[oV,eD]=uu(J5,{forceMount:void 0}),tD=zt(e=>{let{__scopeMenu:t,forceMount:a,children:o,container:r}=e,n=ai(J5,t);return(0,mt.jsx)(oV,{scope:t,forceMount:a,
children:(0,mt.jsx)(Jo,{present:a||n.open,children:(0,mt.jsx)(jc,{asChild:!0,container:r,children:o})})})},"MenuPortal"),En="MenuContent",[rV,ok]=uu(En),aD=Ke.forwardRef(zt(function(t,a){let o=eD(En,t.__scopeMenu),{forceMount:r=o.forceMount,
...n}=t,i=ai(En,t.__scopeMenu),c=Ip(En,t.__scopeMenu);return(0,mt.jsx)(Sp.Provider,{scope:t.__scopeMenu,children:(0,mt.jsx)(Jo,{present:r||i.open,children:(0,mt.jsx)(Sp.Slot,{scope:t.__scopeMenu,children:c.modal?(0,mt.jsx)(nV,{...n,ref:a}):
(0,mt.jsx)(sV,{...n,ref:a})})})})},"MenuContent")),nV=Ke.forwardRef(zt(function(t,a){let o=ai(En,t.__scopeMenu),r=Ke.useRef(null),n=vt(a,r);return Ke.useEffect(()=>{let i=r.current;if(i)return Yc(i)},[]),(0,mt.jsx)(rk,{...t,ref:n,trapFocus:o.
open,disableOutsidePointerEvents:o.open,disableOutsideScroll:!0,onFocusOutside:Oe(t.onFocusOutside,i=>i.preventDefault(),{checkForDefaultPrevented:!1}),onDismiss:()=>o.onOpenChange(!1)})},"MenuRootContentModal")),sV=Ke.forwardRef(zt(function(t,a){
let o=ai(En,t.__scopeMenu);return(0,mt.jsx)(rk,{...t,ref:a,trapFocus:!1,disableOutsidePointerEvents:!1,disableOutsideScroll:!1,onDismiss:()=>o.onOpenChange(!1)})},"MenuRootContentNonModal")),lV=To("MenuContent.ScrollLock"),rk=Ke.forwardRef(
zt(function(t,a){let{__scopeMenu:o,loop:r=!1,trapFocus:n,onOpenAutoFocus:i,onCloseAutoFocus:c,disableOutsidePointerEvents:p,onEntryFocus:m,onEscapeKeyDown:k,onPointerDownOutside:b,onFocusOutside:w,onInteractOutside:S,onDismiss:O,disableOutsideScroll:H,
...B}=t,L=ai(En,o),T=Ip(En,o),E=Lp(o),q=Y5(o),G=eV(o),[Y,Q]=Ke.useState(null),X=Ke.useRef(null),[ne,de]=Ke.useState(null);pw(ne);let{nodes:Se,registry:Ae}=ip(),Ne=!!(n||H),De=vt(a,X,L.onContentChange,de),$e=Ke.useRef(0),xe=Ke.useRef(""),ze=Ke.useRef(
0),_e=Ke.useRef(null),Pe=Ke.useRef("right"),le=Ke.useRef(0),tt=Ke.useMemo(()=>H?[X,...Se.map(me=>({current:me}))]:[],[X,Se,H]),bt=H?tu:Ke.Fragment,Ft=H?{as:lV,allowPinchZoom:!0,shards:tt}:void 0,Ye=zt(me=>{let lt=xe.current+me,It=G().filter(
ft=>!ft.disabled),Fe=document.activeElement,qe=It.find(ft=>ft.ref.current===Fe)?.textValue,Tt=It.map(ft=>ft.textValue),kt=yD(Tt,lt,qe),Ze=It.find(ft=>ft.textValue===kt)?.ref.current;function it(ft){xe.current=ft,window.clearTimeout($e.current),
ft!==""&&($e.current=window.setTimeout(()=>it(""),1e3))}zt(it,"updateSearch"),it(lt),Ze&&setTimeout(()=>Ze.focus())},"handleTypeaheadSearch");Ke.useEffect(()=>()=>window.clearTimeout($e.current),[]),Ql();let Ee=Ke.useCallback(me=>Pe.current===
_e.current?.side&&kD(me,_e.current?.area),[]);return(0,mt.jsx)(rV,{scope:o,searchRef:xe,onItemEnter:Ke.useCallback(me=>{Ee(me)&&me.preventDefault()},[Ee]),onItemLeave:Ke.useCallback(me=>{Ee(me)||(X.current?.focus(),Q(null))},[Ee]),onTriggerLeave:Ke.useCallback(
me=>{Ee(me)&&me.preventDefault()},[Ee]),pointerGraceTimerRef:ze,onPointerGraceIntentChange:Ke.useCallback(me=>{_e.current=me},[]),children:(0,mt.jsx)(lp,{registry:Ne?Ae:null,children:(0,mt.jsx)(bt,{...Ft,children:(0,mt.jsx)(Vc,{asChild:!0,trapped:n,
branches:Se,onMountAutoFocus:Oe(i,me=>{me.preventDefault(),X.current?.focus({preventScroll:!0})}),onUnmountAutoFocus:c,children:(0,mt.jsx)(Hc,{asChild:!0,disableOutsidePointerEvents:p,onEscapeKeyDown:k,onPointerDownOutside:b,onFocusOutside:w,
onInteractOutside:S,onDismiss:O,children:(0,mt.jsx)(_g,{asChild:!0,...q,dir:T.dir,orientation:"vertical",loop:r,currentTabStopId:Y,onCurrentTabStopIdChange:Q,onEntryFocus:Oe(m,me=>{T.isUsingKeyboardRef.current||me.preventDefault()}),preventScrollOnEntryFocus:!0,
children:(0,mt.jsx)(Lg,{role:"menu","aria-orientation":"vertical","data-state":sk(L.open),"data-radix-menu-content":"",dir:T.dir,...E,...B,ref:De,style:{outline:"none",...B.style},onKeyDown:Oe(B.onKeyDown,me=>{let It=me.target.closest("[dat\
a-radix-menu-content]")===me.currentTarget,Fe=me.ctrlKey||me.altKey||me.metaKey,qe=me.key.length===1;It&&(me.key==="Tab"&&me.preventDefault(),!Fe&&qe&&Ye(me.key));let Tt=X.current;if(me.target!==Tt||!ZH.includes(me.key))return;me.preventDefault();
let Ze=G().filter(it=>!it.disabled).map(it=>it.ref.current);W5.includes(me.key)&&Ze.reverse(),xD(Ze)}),onBlur:Oe(t.onBlur,me=>{me.currentTarget.contains(me.target)||(window.clearTimeout($e.current),xe.current="")}),onPointerMove:Oe(t.onPointerMove,
af(me=>{let lt=me.target,It=le.current!==me.clientX;if(me.currentTarget.contains(lt)&&It){let Fe=me.clientX>le.current?"right":"left";Pe.current=Fe,le.current=me.clientX}}))})})})})})})})},"MenuContentImpl")),nk=Ke.forwardRef(zt(function(t,a){
let{__scopeMenu:o,...r}=t;return(0,mt.jsx)(We.div,{role:"group",...r,ref:a})},"MenuGroup")),oD=Ke.forwardRef(zt(function(t,a){let{__scopeMenu:o,...r}=t;return(0,mt.jsx)(We.div,{...r,ref:a})},"MenuLabel")),ek="MenuItem",X5="menu.itemSelect",
Pg=Ke.forwardRef(zt(function(t,a){let{disabled:o=!1,onSelect:r,...n}=t,i=Ke.useRef(null),c=Ip(ek,t.__scopeMenu),p=ok(ek,t.__scopeMenu),m=vt(a,i),k=Ke.useRef(!1),b=zt(()=>{let w=i.current;if(!o&&w){let S=new CustomEvent(X5,{bubbles:!0,cancelable:!0});
w.addEventListener(X5,O=>r?.(O),{once:!0}),rp(w,S),S.defaultPrevented?k.current=!1:c.onClose()}},"handleSelect");return(0,mt.jsx)(rD,{...n,ref:m,disabled:o,onClick:Oe(t.onClick,b),onPointerDown:w=>{t.onPointerDown?.(w),k.current=!0},onPointerUp:Oe(
t.onPointerUp,w=>{k.current||w.currentTarget?.click()}),onKeyDown:Oe(t.onKeyDown,w=>{o||w.target!==w.currentTarget||p.searchRef.current!==""&&w.key===" "||Jw.includes(w.key)&&(w.currentTarget.click(),w.preventDefault())})})},"MenuItem")),rD=Ke.forwardRef(
zt(function(t,a){let{__scopeMenu:o,disabled:r=!1,textValue:n,...i}=t,c=ok(ek,o),p=Y5(o),m=Ke.useRef(null),k=vt(a,m),[b,w]=Ke.useState(!1),[S,O]=Ke.useState("");return Ke.useEffect(()=>{let H=m.current;H&&O((H.textContent??"").trim())},[i.children]),
(0,mt.jsx)(Sp.ItemSlot,{scope:o,disabled:r,textValue:n??S,children:(0,mt.jsx)(Eg,{asChild:!0,...p,focusable:!r,children:(0,mt.jsx)(We.div,{role:"menuitem","data-highlighted":b?"":void 0,"aria-disabled":r||void 0,"data-disabled":r?"":void 0,
...i,ref:k,onPointerMove:Oe(t.onPointerMove,af(H=>{r?c.onItemLeave(H):(c.onItemEnter(H),H.defaultPrevented||H.currentTarget.focus({preventScroll:!0}))})),onPointerLeave:Oe(t.onPointerLeave,af(H=>c.onItemLeave(H))),onFocus:Oe(t.onFocus,()=>w(
!0)),onBlur:Oe(t.onBlur,()=>w(!1))})})})},"MenuItemImpl")),nD=Ke.forwardRef(zt(function(t,a){let{checked:o=!1,onCheckedChange:r,...n}=t;return(0,mt.jsx)(uD,{scope:t.__scopeMenu,checked:o,children:(0,mt.jsx)(Pg,{role:"menuitemcheckbox","aria\
-checked":Cp(o)?"mixed":o,...n,ref:a,"data-state":Og(o),onSelect:Oe(n.onSelect,()=>r?.(Cp(o)?!0:!o),{checkForDefaultPrevented:!1})})})},"MenuCheckboxItem")),iV="MenuRadioGroup",[uV,cV]=uu(iV,{value:void 0,onValueChange:zt(()=>{},"onValueCha\
nge")}),sD=Ke.forwardRef(zt(function(t,a){let{value:o,onValueChange:r,...n}=t,i=Pa(r);return(0,mt.jsx)(uV,{scope:t.__scopeMenu,value:o,onValueChange:i,children:(0,mt.jsx)(nk,{...n,ref:a})})},"MenuRadioGroup")),fV="MenuRadioItem",lD=Ke.forwardRef(
zt(function(t,a){let{value:o,...r}=t,n=cV(fV,t.__scopeMenu),i=o===n.value;return(0,mt.jsx)(uD,{scope:t.__scopeMenu,checked:i,children:(0,mt.jsx)(Pg,{role:"menuitemradio","aria-checked":i,...r,ref:a,"data-state":Og(i),onSelect:Oe(r.onSelect,
()=>n.onValueChange?.(o),{checkForDefaultPrevented:!1})})})},"MenuRadioItem")),iD="MenuItemIndicator",[uD,dV]=uu(iD,{checked:!1}),cD=Ke.forwardRef(zt(function(t,a){let{__scopeMenu:o,forceMount:r,...n}=t,i=dV(iD,o);return(0,mt.jsx)(Jo,{present:r||
Cp(i.checked)||i.checked===!0,children:(0,mt.jsx)(We.span,{...n,ref:a,"data-state":Og(i.checked)})})},"MenuItemIndicator")),fD=Ke.forwardRef(zt(function(t,a){let{__scopeMenu:o,...r}=t;return(0,mt.jsx)(We.div,{role:"separator","aria-orientat\
ion":"horizontal",...r,ref:a})},"MenuSeparator")),dD=Ke.forwardRef(zt(function(t,a){let{__scopeMenu:o,...r}=t,n=Lp(o);return(0,mt.jsx)(Ig,{...n,...r,ref:a})},"MenuArrow")),pD="MenuSub",[pV,mD]=uu(pD),hD=zt(e=>{let{__scopeMenu:t,children:a,open:o=!1,
onOpenChange:r}=e,n=ai(pD,t),i=Lp(t),[c,p]=Ke.useState(null),[m,k]=Ke.useState(null),b=Pa(r);return Ke.useEffect(()=>(n.open===!1&&b(!1),()=>b(!1)),[n.open,b]),(0,mt.jsx)(kp,{...i,children:(0,mt.jsx)(Z5,{scope:t,open:o,onOpenChange:b,content:m,
onContentChange:k,children:(0,mt.jsx)(pV,{scope:t,contentId:eo(),triggerId:eo(),trigger:c,onTriggerChange:p,children:a})})})},"MenuSub"),Dg="MenuSubTrigger",gD=Ke.forwardRef(zt(function(t,a){let o=ai(Dg,t.__scopeMenu),r=Ip(Dg,t.__scopeMenu),
n=mD(Dg,t.__scopeMenu),i=ok(Dg,t.__scopeMenu),c=Ke.useRef(null),{pointerGraceTimerRef:p,onPointerGraceIntentChange:m}=i,k={__scopeMenu:t.__scopeMenu},b=Ke.useCallback(()=>{c.current&&window.clearTimeout(c.current),c.current=null},[]);Ke.useEffect(
()=>b,[b]),Ke.useEffect(()=>{let S=p.current;return()=>{window.clearTimeout(S),m(null)}},[p,m]);let w=vt(a,n.onTriggerChange);return(0,mt.jsx)(ak,{asChild:!0,...k,children:(0,mt.jsx)(rD,{id:n.triggerId,"aria-haspopup":"menu","aria-expanded":o.
open,"aria-controls":o.open?n.contentId:void 0,"data-state":sk(o.open),...t,ref:w,onClick:S=>{t.onClick?.(S),!(t.disabled||S.defaultPrevented)&&(S.currentTarget.focus(),o.open||o.onOpenChange(!0))},onPointerMove:Oe(t.onPointerMove,af(S=>{i.
onItemEnter(S),!S.defaultPrevented&&!t.disabled&&!o.open&&!c.current&&(i.onPointerGraceIntentChange(null),c.current=window.setTimeout(()=>{o.onOpenChange(!0),b()},100))})),onPointerLeave:Oe(t.onPointerLeave,af(S=>{b();let O=o.content?.getBoundingClientRect();
if(O){let H=o.content?.dataset.side,B=H==="right",L=B?-5:5,T=O[B?"left":"right"],E=O[B?"right":"left"];i.onPointerGraceIntentChange({area:[{x:S.clientX+L,y:S.clientY},{x:T,y:O.top},{x:E,y:O.top},{x:E,y:O.bottom},{x:T,y:O.bottom}],side:H}),window.
clearTimeout(p.current),p.current=window.setTimeout(()=>i.onPointerGraceIntentChange(null),300)}else{if(i.onTriggerLeave(S),S.defaultPrevented)return;i.onPointerGraceIntentChange(null)}})),onKeyDown:Oe(t.onKeyDown,S=>{t.disabled||S.target!==
S.currentTarget||i.searchRef.current!==""&&S.key===" "||QH[r.dir].includes(S.key)&&(o.onOpenChange(!0),o.content?.focus(),S.preventDefault())})})})},"MenuSubTrigger")),mV="MenuSubContent",vD=Ke.forwardRef(zt(function(t,a){let o=eD(En,t.__scopeMenu),
{forceMount:r=o.forceMount,align:n="start",...i}=t,c=ai(En,t.__scopeMenu),p=Ip(En,t.__scopeMenu),m=mD(mV,t.__scopeMenu),k=Ke.useRef(null),b=vt(a,k);return(0,mt.jsx)(Sp.Provider,{scope:t.__scopeMenu,children:(0,mt.jsx)(Jo,{present:r||c.open,
children:(0,mt.jsx)(Sp.Slot,{scope:t.__scopeMenu,children:(0,mt.jsx)(rk,{id:m.contentId,"aria-labelledby":m.triggerId,...i,ref:b,align:n,side:p.dir===WH.RTL?"left":"right",disableOutsidePointerEvents:!1,disableOutsideScroll:!1,trapFocus:!1,
onOpenAutoFocus:w=>{p.isUsingKeyboardRef.current&&k.current?.focus(),w.preventDefault()},onCloseAutoFocus:w=>w.preventDefault(),onFocusOutside:Oe(t.onFocusOutside,w=>{w.target!==m.trigger&&c.onOpenChange(!1)}),onEscapeKeyDown:Oe(t.onEscapeKeyDown,
w=>{p.onClose(),w.preventDefault()}),onKeyDown:Oe(t.onKeyDown,w=>{let S=w.currentTarget.contains(w.target),O=JH[p.dir].includes(w.key);S&&O&&(c.onOpenChange(!1),m.trigger?.focus(),w.preventDefault())})})})})})},"MenuSubContent"));function sk(e){
return e?"open":"closed"}zt(sk,"getOpenState");function Cp(e){return e==="indeterminate"}zt(Cp,"isIndeterminate");function Og(e){return Cp(e)?"indeterminate":e?"checked":"unchecked"}zt(Og,"getCheckedState");function xD(e){let t=document.activeElement;
for(let a of e)if(a===t||(a.focus(),document.activeElement!==t))return}zt(xD,"focusFirst");function bD(e,t){return e.map((a,o)=>e[(t+o)%e.length])}zt(bD,"wrapArray");function yD(e,t,a){let r=t.length>1&&Array.from(t).every(m=>m===t[0])?t[0]:
t,n=a?e.indexOf(a):-1,i=bD(e,Math.max(n,0));r.length===1&&(i=i.filter(m=>m!==a));let p=i.find(m=>m.toLowerCase().startsWith(r.toLowerCase()));return p!==a?p:void 0}zt(yD,"getNextMatch");function wD(e,t){let{x:a,y:o}=e,r=!1;for(let n=0,i=t.length-
1;n<t.length;i=n++){let c=t[n],p=t[i],m=c.x,k=c.y,b=p.x,w=p.y;k>o!=w>o&&a<(b-m)*(o-k)/(w-k)+m&&(r=!r)}return r}zt(wD,"isPointInPolygon");function kD(e,t){if(!t)return!1;let a={x:e.clientX,y:e.clientY};return wD(a,t)}zt(kD,"isPointerInGraceA\
rea");function af(e){return t=>t.pointerType==="mouse"?e(t):void 0}zt(af,"whenMouse");var Ga={};ra(Ga,{Arrow:()=>PV,CheckboxItem:()=>RV,Content:()=>LV,DropdownMenu:()=>yV,DropdownMenuArrow:()=>PV,DropdownMenuCheckboxItem:()=>RV,DropdownMenuContent:()=>LV,DropdownMenuGroup:()=>IV,DropdownMenuItem:()=>AV,DropdownMenuItemIndicator:()=>DV,
DropdownMenuLabel:()=>TV,DropdownMenuPortal:()=>SV,DropdownMenuRadioGroup:()=>_V,DropdownMenuRadioItem:()=>EV,DropdownMenuSeparator:()=>MV,DropdownMenuSub:()=>OV,DropdownMenuSubContent:()=>BV,DropdownMenuSubTrigger:()=>NV,DropdownMenuTrigger:()=>kV,
Group:()=>IV,Item:()=>AV,ItemIndicator:()=>DV,Label:()=>TV,Portal:()=>SV,RadioGroup:()=>_V,RadioItem:()=>EV,Root:()=>yV,Separator:()=>MV,Sub:()=>OV,SubContent:()=>BV,SubTrigger:()=>NV,Trigger:()=>kV,createDropdownMenuScope:()=>xV});var oo=ie(ot(),1);var ao=ie(Xe(),1),gV=Object.defineProperty,Fo=(e,t)=>gV(e,"name",{value:t,configurable:!0}),lk="DropdownMenu",[vV,xV]=Ia(lk,[tk]),qo=tk(),[bV,SD]=vV(lk),yV=Fo(e=>{let{__scopeDropdownMenu:t,children:a,dir:o,open:r,defaultOpen:n,onOpenChange:i,
modal:c=!0}=e,p=qo(t),m=oo.useRef(null),[k,b]=Qo({prop:r,defaultProp:n??!1,onChange:i,caller:lk});return(0,ao.jsx)(bV,{scope:t,triggerId:eo(),triggerRef:m,contentId:eo(),open:k,onOpenChange:b,onOpenToggle:oo.useCallback(()=>b(w=>!w),[b]),modal:c,
children:(0,ao.jsx)(Q5,{...p,open:k,onOpenChange:b,dir:o,modal:c,children:a})})},"DropdownMenu"),wV="DropdownMenuTrigger",kV=oo.forwardRef(Fo(function(t,a){let{__scopeDropdownMenu:o,disabled:r=!1,...n}=t,i=SD(wV,o),c=qo(o),p=vt(a,i.triggerRef);
return(0,ao.jsx)(ak,{asChild:!0,...c,children:(0,ao.jsx)(We.button,{type:"button",id:i.triggerId,"aria-haspopup":"menu","aria-expanded":i.open,"aria-controls":i.open?i.contentId:void 0,"data-state":i.open?"open":"closed","data-disabled":r?"":
void 0,disabled:r,...n,ref:p,onPointerDown:Oe(t.onPointerDown,m=>{!r&&m.button===0&&m.ctrlKey===!1&&(i.onOpenToggle(),i.open||m.preventDefault())}),onKeyDown:Oe(t.onKeyDown,m=>{r||(["Enter"," "].includes(m.key)&&i.onOpenToggle(),m.key==="Ar\
rowDown"&&i.onOpenChange(!0),["Enter"," ","ArrowDown"].includes(m.key)&&m.preventDefault())})})})},"DropdownMenuTrigger")),SV=Fo(e=>{let{__scopeDropdownMenu:t,...a}=e,o=qo(t);return(0,ao.jsx)(tD,{...o,...a})},"DropdownMenuPortal"),CV="Dropd\
ownMenuContent",LV=oo.forwardRef(Fo(function(t,a){let{__scopeDropdownMenu:o,...r}=t,n=SD(CV,o),i=qo(o),c=oo.useRef(!1);return(0,ao.jsx)(aD,{id:n.contentId,"aria-labelledby":n.triggerId,...i,...r,ref:a,onCloseAutoFocus:Oe(t.onCloseAutoFocus,
p=>{c.current||n.triggerRef.current?.focus(),c.current=!1,p.preventDefault()}),onInteractOutside:Oe(t.onInteractOutside,p=>{let m=p.detail.originalEvent,k=m.button===0&&m.ctrlKey===!0,b=m.button===2||k;(!n.modal||b)&&(c.current=!0)}),style:{
...t.style,"--radix-dropdown-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-dropdown-menu-content-available-width":"var(--radix-popper-available-width)","--radix-dropdown-menu-content-available-height":"var(-\
-radix-popper-available-height)","--radix-dropdown-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-dropdown-menu-trigger-height":"var(--radix-popper-anchor-height)"}})},"DropdownMenuContent")),IV=oo.forwardRef(Fo(function(t,a){
let{__scopeDropdownMenu:o,...r}=t,n=qo(o);return(0,ao.jsx)(nk,{...n,...r,ref:a})},"DropdownMenuGroup")),TV=oo.forwardRef(Fo(function(t,a){let{__scopeDropdownMenu:o,...r}=t,n=qo(o);return(0,ao.jsx)(oD,{...n,...r,ref:a})},"DropdownMenuLabel")),
AV=oo.forwardRef(Fo(function(t,a){let{__scopeDropdownMenu:o,...r}=t,n=qo(o);return(0,ao.jsx)(Pg,{...n,...r,ref:a})},"DropdownMenuItem")),RV=oo.forwardRef(Fo(function(t,a){let{__scopeDropdownMenu:o,...r}=t,n=qo(o);return(0,ao.jsx)(nD,{...n,...r,
ref:a})},"DropdownMenuCheckboxItem")),_V=oo.forwardRef(Fo(function(t,a){let{__scopeDropdownMenu:o,...r}=t,n=qo(o);return(0,ao.jsx)(sD,{...n,...r,ref:a})},"DropdownMenuRadioGroup")),EV=oo.forwardRef(Fo(function(t,a){let{__scopeDropdownMenu:o,
...r}=t,n=qo(o);return(0,ao.jsx)(lD,{...n,...r,ref:a})},"DropdownMenuRadioItem")),DV=oo.forwardRef(Fo(function(t,a){let{__scopeDropdownMenu:o,...r}=t,n=qo(o);return(0,ao.jsx)(cD,{...n,...r,ref:a})},"DropdownMenuItemIndicator")),MV=oo.forwardRef(
Fo(function(t,a){let{__scopeDropdownMenu:o,...r}=t,n=qo(o);return(0,ao.jsx)(fD,{...n,...r,ref:a})},"DropdownMenuSeparator")),PV=oo.forwardRef(Fo(function(t,a){let{__scopeDropdownMenu:o,...r}=t,n=qo(o);return(0,ao.jsx)(dD,{...n,...r,ref:a})},
"DropdownMenuArrow")),OV=Fo(e=>{let{__scopeDropdownMenu:t,children:a,open:o,onOpenChange:r,defaultOpen:n}=e,i=qo(t),[c,p]=Qo({prop:o,defaultProp:n??!1,onChange:r,caller:"DropdownMenuSub"});return(0,ao.jsx)(hD,{...i,open:c,onOpenChange:p,children:a})},
"DropdownMenuSub"),NV=oo.forwardRef(Fo(function(t,a){let{__scopeDropdownMenu:o,...r}=t,n=qo(o);return(0,ao.jsx)(gD,{...n,...r,ref:a})},"DropdownMenuSubTrigger")),BV=oo.forwardRef(Fo(function(t,a){let{__scopeDropdownMenu:o,...r}=t,n=qo(o);return(0,ao.jsx)(
vD,{...n,...r,ref:a,style:{...t.style,"--radix-dropdown-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-dropdown-menu-content-available-width":"var(--radix-popper-available-width)","--radix-dropdown-menu-conte\
nt-available-height":"var(--radix-popper-available-height)","--radix-dropdown-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-dropdown-menu-trigger-height":"var(--radix-popper-anchor-height)"}})},"DropdownMenuSubContent"));var Ng={};ra(Ng,{Label:()=>qV,Root:()=>qV});var CD=ie(ot(),1);var LD=ie(Xe(),1),zV=Object.defineProperty,FV=(e,t)=>zV(e,"name",{value:t,configurable:!0}),qV=CD.forwardRef(FV(function(t,a){return(0,LD.jsx)(We.label,{...t,ref:a,onMouseDown:o=>{o.target.closest("button, input, select, textarea")||(t.onMouseDown?.(
o),!o.defaultPrevented&&o.detail>1&&o.preventDefault())}})},"Label"));var UV=Object.defineProperty,HV=(e,t)=>UV(e,"name",{value:t,configurable:!0});function Bg(e,[t,a]){return Math.min(a,Math.max(t,e))}HV(Bg,"clamp");var po={};ra(po,{Arrow:()=>_j,Content:()=>ij,Group:()=>xj,Icon:()=>oj,Item:()=>kj,ItemIndicator:()=>Lj,ItemText:()=>Sj,Label:()=>yj,Portal:()=>lj,Root:()=>QV,ScrollDownButton:()=>Tj,ScrollUpButton:()=>Ij,Select:()=>QV,SelectArrow:()=>_j,SelectContent:()=>ij,
SelectGroup:()=>xj,SelectIcon:()=>oj,SelectItem:()=>kj,SelectItemIndicator:()=>Lj,SelectItemText:()=>Sj,SelectLabel:()=>yj,SelectPortal:()=>lj,SelectScrollDownButton:()=>Tj,SelectScrollUpButton:()=>Ij,SelectSeparator:()=>Aj,SelectTrigger:()=>ej,
SelectValue:()=>aj,SelectViewport:()=>mj,Separator:()=>Aj,Trigger:()=>ej,Value:()=>aj,Viewport:()=>mj,createSelectScope:()=>XV,unstable_BubbleInput:()=>MD,unstable_Provider:()=>fk,unstable_SelectBubbleInput:()=>MD,unstable_SelectProvider:()=>fk});
var Le=ie(ot(),1),ck=ie(vi(),1);var Je=ie(Xe(),1),VV=Object.defineProperty,Dt=(e,t)=>VV(e,"name",{value:t,configurable:!0}),ik={ItemAligned:"item-aligned",Popper:"popper"},jV={LTR:"ltr",RTL:"rtl"},GV=[" ","Enter","ArrowUp","ArrowDown"],$V=[" ","Enter"],of="Select",[Fg,qg,
KV]=Yi(of),[fu,XV]=Ia(of,[KV,ef]),Ug=ef(),[WV,oi]=fu(of),[YV,ZV]=fu(of);function fk(e){let{__scopeSelect:t,children:a,open:o,defaultOpen:r,onOpenChange:n,value:i,defaultValue:c,onValueChange:p,dir:m,name:k,autoComplete:b,disabled:w,required:S,
form:O,internal_do_not_use_render:H}=e,B=Ug(t),[L,T]=Le.useState(null),[E,q]=Le.useState(null),[G,Y]=Le.useState(!1),Q=Xs(m),[X,ne]=Qo({prop:o,defaultProp:r??!1,onChange:n,caller:of}),[de,Se]=Qo({prop:i,defaultProp:c,onChange:p,caller:of}),
Ae=Le.useRef(null),Ne=Le.useRef(!1),[De,$e]=Le.useState(null),xe=Dt(me=>{$e({value:me,hasConsumerStoppedPropagation:Ne.current}),Se(me)},"handleUserSelect"),ze=Le.useRef(de);Le.useEffect(()=>{let me=O?L?.ownerDocument.getElementById(O):L?.form;
if(me instanceof HTMLFormElement){let lt=Dt(()=>Se(ze.current),"reset");return me.addEventListener("reset",lt),()=>me.removeEventListener("reset",lt)}},[O,L,Se]);let _e=L?!!O||!!L.closest("form"):!0,[Pe,le]=Le.useState(new Set),tt=eo(),bt=Array.
from(Pe).map(me=>me.props.value).join(";"),Ft=Le.useCallback(me=>{le(lt=>new Set(lt).add(me))},[]),Ye=Le.useCallback(me=>{le(lt=>{let It=new Set(lt);return It.delete(me),It})},[]),Ee={required:S,trigger:L,onTriggerChange:T,valueNode:E,onValueNodeChange:q,
valueNodeHasChildren:G,onValueNodeHasChildrenChange:Y,contentId:tt,value:de,onValueChange:Se,hasConsumerStoppedPropagationRef:Ne,userSelection:De,onUserSelect:xe,open:X,onOpenChange:ne,dir:Q,triggerPointerDownPosRef:Ae,disabled:w,name:k,autoComplete:b,
form:O,nativeOptions:Pe,nativeSelectKey:bt,isFormControl:_e};return(0,Je.jsx)(kp,{...B,children:(0,Je.jsx)(WV,{scope:t,...Ee,children:(0,Je.jsx)(Fg.Provider,{scope:t,children:(0,Je.jsx)(YV,{scope:t,onNativeOptionAdd:Ft,onNativeOptionRemove:Ye,
children:PD(H)?H(Ee):a})})})})}Dt(fk,"SelectProvider");var QV=Dt(e=>{let{__scopeSelect:t,children:a,...o}=e;return(0,Je.jsx)(fk,{__scopeSelect:t,...o,internal_do_not_use_render:({isFormControl:r})=>(0,Je.jsxs)(Je.Fragment,{children:[a,r?(0,Je.jsx)(
MD,{__scopeSelect:t}):null]})})},"Select"),JV="SelectTrigger",ej=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,disabled:r=!1,...n}=t,i=Ug(o),c=oi(JV,o),p=c.disabled||r,m=vt(a,c.onTriggerChange),k=qg(o),b=Le.useRef("touch"),[w,S,O]=pk(B=>{
let L=k().filter(q=>!q.disabled),T=L.find(q=>q.value===c.value),E=mk(L,B,T);E!==void 0&&c.onUserSelect(E.value)}),H=Dt(B=>{p||(c.onOpenChange(!0),O()),B&&(c.triggerPointerDownPosRef.current={x:Math.round(B.pageX),y:Math.round(B.pageY)})},"h\
andleOpen");return(0,Je.jsx)(Cg,{asChild:!0,...i,children:(0,Je.jsx)(We.button,{type:"button",role:"combobox","aria-controls":c.open?c.contentId:void 0,"aria-expanded":c.open,"aria-required":c.required,"aria-autocomplete":"none",dir:c.dir,"\
data-state":c.open?"open":"closed",disabled:p,"data-disabled":p?"":void 0,"data-placeholder":Tp(c.value)?"":void 0,...n,ref:m,onClick:Oe(n.onClick,B=>{B.currentTarget.focus(),b.current!=="mouse"&&H(B)}),onPointerDown:Oe(n.onPointerDown,B=>{
b.current=B.pointerType;let L=B.target;L.hasPointerCapture(B.pointerId)&&L.releasePointerCapture(B.pointerId),B.button===0&&B.ctrlKey===!1&&B.pointerType==="mouse"&&(H(B),B.preventDefault())}),onKeyDown:Oe(n.onKeyDown,B=>{let L=w.current!==
"";!(B.ctrlKey||B.altKey||B.metaKey)&&B.key.length===1&&(c.hasConsumerStoppedPropagationRef.current=B.isPropagationStopped(),S(B.key)),!(L&&B.key===" ")&&GV.includes(B.key)&&(H(),B.preventDefault())})})})},"SelectTrigger")),tj="SelectValue",
aj=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,className:r,style:n,children:i,placeholder:c="",...p}=t,m=oi(tj,o),{onValueNodeHasChildrenChange:k}=m,b=i!==void 0,w=vt(a,m.onValueNodeChange);Et(()=>{k(b)},[k,b]);let S=Tp(m.value);return(0,Je.jsx)(
We.span,{...p,asChild:S?!1:p.asChild,ref:w,style:{pointerEvents:"none"},children:(0,Je.jsx)(Le.Fragment,{children:S?c:i},S?"placeholder":"value")})},"SelectValue")),oj=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,children:r,...n}=t;return(0,Je.jsx)(
We.span,{"aria-hidden":!0,...n,ref:a,children:r||"\u25BC"})},"SelectIcon")),rj="SelectPortal",[nj,sj]=fu(rj,{forceMount:void 0}),lj=Dt(e=>{let{__scopeSelect:t,forceMount:a,...o}=e;return(0,Je.jsx)(nj,{scope:e.__scopeSelect,forceMount:a,children:(0,Je.jsx)(
jc,{asChild:!0,...o})})},"SelectPortal"),cu="SelectContent",ij=Le.forwardRef(Dt(function(t,a){let o=sj(cu,t.__scopeSelect),{forceMount:r=o.forceMount,...n}=t,i=oi(cu,t.__scopeSelect),[c,p]=Le.useState();return Et(()=>{p(new DocumentFragment)},
[]),(0,Je.jsx)(Jo,{present:r||i.open,children:({present:m})=>m?(0,Je.jsx)(fj,{...n,ref:a}):(0,Je.jsx)(uj,{...n,fragment:c})})},"SelectContent")),uj=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,children:r,fragment:n}=t;return n?ck.createPortal(
(0,Je.jsx)(_D,{scope:o,children:(0,Je.jsx)(Fg.Slot,{scope:o,children:(0,Je.jsx)("div",{ref:a,children:r})})}),n):null},"SelectContentFragment")),Dn=10,[_D,ri]=fu(cu),cj=To("SelectContent.RemoveScroll"),fj=Le.forwardRef(Dt(function(t,a){let{
__scopeSelect:o}=t,{position:r=ik.ItemAligned,onCloseAutoFocus:n,onEscapeKeyDown:i,onPointerDownOutside:c,side:p,sideOffset:m,align:k,alignOffset:b,arrowPadding:w,collisionBoundary:S,collisionPadding:O,sticky:H,hideWhenDetached:B,avoidCollisions:L,
...T}=t,E=oi(cu,o),[q,G]=Le.useState(null),[Y,Q]=Le.useState(null),X=vt(a,G),[ne,de]=Le.useState(null),[Se,Ae]=Le.useState(null),Ne=qg(o),[De,$e]=Le.useState(!1),xe=Le.useRef(!1),ze=Le.useRef(!1),_e=Le.useRef(!1);Le.useEffect(()=>{if(q)return Yc(
q)},[q]),Ql();let Pe=Le.useCallback(qe=>{let[Tt,...kt]=Ne().map(ft=>ft.ref.current),[Ze]=kt.slice(-1),it=document.activeElement;for(let ft of qe)if(ft===it||(ft?.scrollIntoView({block:"nearest"}),ft===Tt&&Y&&(Y.scrollTop=0),ft===Ze&&Y&&(Y.scrollTop=
Y.scrollHeight),ft?.focus(),document.activeElement!==it))return},[Ne,Y]),le=Le.useCallback(()=>Pe([ne,q]),[Pe,ne,q]);Le.useEffect(()=>{De&&le()},[De,le]);let{onOpenChange:tt,triggerPointerDownPosRef:bt}=E;Le.useEffect(()=>{if(q){let qe={x:0,
y:0},Tt=Dt(Ze=>{qe={x:Math.abs(Math.round(Ze.pageX)-(bt.current?.x??0)),y:Math.abs(Math.round(Ze.pageY)-(bt.current?.y??0))}},"handlePointerMove"),kt=Dt(Ze=>{qe.x<=10&&qe.y<=10?Ze.preventDefault():Ze.composedPath().includes(q)||tt(!1),document.
removeEventListener("pointermove",Tt),bt.current=null},"handlePointerUp");return bt.current!==null&&(document.addEventListener("pointermove",Tt),document.addEventListener("pointerup",kt,{capture:!0,once:!0})),()=>{document.removeEventListener(
"pointermove",Tt),document.removeEventListener("pointerup",kt,{capture:!0})}}},[q,tt,bt]),Le.useEffect(()=>{let qe=Dt(()=>tt(!1),"close");return window.addEventListener("blur",qe),window.addEventListener("resize",qe),()=>{window.removeEventListener(
"blur",qe),window.removeEventListener("resize",qe)}},[tt]);let[Ft,Ye]=pk(qe=>{let Tt=Ne().filter(it=>!it.disabled),kt=Tt.find(it=>it.ref.current===document.activeElement),Ze=mk(Tt,qe,kt);Ze&&setTimeout(()=>Ze.ref.current?.focus())}),Ee=Le.useCallback(
(qe,Tt,kt)=>{let Ze=!ze.current;Ze&&(ze.current=!0);let it=!xe.current&&!kt;E.value!==void 0&&E.value===Tt||it?(de(qe),it&&(xe.current=!0)):Ze&&de(qe)},[E.value]),me=Le.useCallback(()=>q?.focus(),[q]),lt=Le.useCallback((qe,Tt,kt)=>{if(!qe)return;
let Ze=!_e.current;Ze&&(_e.current=!0);let it=!xe.current&&!kt;(E.value!==void 0&&E.value===Tt||it||Ze)&&Ae(qe)},[E.value]),It=r===ik.Popper?ID:dj,Fe=It===ID?{side:p,sideOffset:m,align:k,alignOffset:b,arrowPadding:w,collisionBoundary:S,collisionPadding:O,
sticky:H,hideWhenDetached:B,avoidCollisions:L}:{};return(0,Je.jsx)(_D,{scope:o,content:q,viewport:Y,onViewportChange:Q,itemRefCallback:Ee,selectedItem:ne,onItemLeave:me,itemTextRefCallback:lt,focusSelectedItem:le,selectedItemText:Se,position:r,
isPositioned:De,searchRef:Ft,children:(0,Je.jsx)(tu,{as:cj,allowPinchZoom:!0,children:(0,Je.jsx)(Vc,{asChild:!0,trapped:E.open,onMountAutoFocus:qe=>{qe.preventDefault()},onUnmountAutoFocus:Oe(n,qe=>{E.trigger?.focus({preventScroll:!0}),qe.preventDefault()}),
children:(0,Je.jsx)(Hc,{asChild:!0,disableOutsidePointerEvents:!0,onEscapeKeyDown:i,onPointerDownOutside:c,onFocusOutside:qe=>qe.preventDefault(),onDismiss:()=>E.onOpenChange(!1),children:(0,Je.jsx)(It,{role:"listbox",id:E.contentId,"data-s\
tate":E.open?"open":"closed",dir:E.dir,onContextMenu:qe=>qe.preventDefault(),...T,...Fe,onPlaced:()=>$e(!0),ref:X,style:{display:"flex",flexDirection:"column",outline:"none",...T.style},onKeyDown:Oe(T.onKeyDown,qe=>{let Tt=qe.ctrlKey||qe.altKey||
qe.metaKey;if(qe.key==="Tab"&&qe.preventDefault(),!Tt&&qe.key.length===1&&Ye(qe.key),["ArrowUp","ArrowDown","Home","End"].includes(qe.key)){let Ze=Ne().filter(it=>!it.disabled).map(it=>it.ref.current);if(["ArrowUp","End"].includes(qe.key)&&
(Ze=Ze.slice().reverse()),["ArrowUp","ArrowDown"].includes(qe.key)){let it=qe.target,ft=Ze.indexOf(it);Ze=Ze.slice(ft+1)}setTimeout(()=>Pe(Ze)),qe.preventDefault()}})})})})})})},"SelectContentImpl")),dj=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,
onPlaced:r,...n}=t,i=oi(cu,o),c=ri(cu,o),[p,m]=Le.useState(null),[k,b]=Le.useState(null),w=vt(a,b),S=qg(o),O=Le.useRef(!1),H=Le.useRef(!0),{viewport:B,selectedItem:L,selectedItemText:T,focusSelectedItem:E}=c,q=Le.useCallback(()=>{if(i.trigger&&
i.valueNode&&p&&k&&B&&L&&T){let X=i.trigger.getBoundingClientRect(),ne=k.getBoundingClientRect(),de=i.valueNode.getBoundingClientRect(),Se=T.getBoundingClientRect();if(i.dir!==jV.RTL){let kt=Se.left-ne.left,Ze=de.left-kt,it=X.left-Ze,ft=X.width+
it,or=Math.max(ft,ne.width),Eo=window.innerWidth-Dn,Ur=Bg(Ze,[Dn,Math.max(Dn,Eo-or)]);p.style.minWidth=ft+"px",p.style.left=Ur+"px"}else{let kt=ne.right-Se.right,Ze=window.innerWidth-de.right-kt,it=window.innerWidth-X.right-Ze,ft=X.width+it,
or=Math.max(ft,ne.width),Eo=window.innerWidth-Dn,Ur=Bg(Ze,[Dn,Math.max(Dn,Eo-or)]);p.style.minWidth=ft+"px",p.style.right=Ur+"px"}let Ae=S(),Ne=window.innerHeight-Dn*2,De=B.scrollHeight,$e=window.getComputedStyle(k),xe=parseInt($e.borderTopWidth,
10),ze=parseInt($e.paddingTop,10),_e=parseInt($e.borderBottomWidth,10),Pe=parseInt($e.paddingBottom,10),le=xe+ze+De+Pe+_e,tt=Math.min(L.offsetHeight*5,le),bt=window.getComputedStyle(B),Ft=parseInt(bt.paddingTop,10),Ye=parseInt(bt.paddingBottom,
10),Ee=X.top+X.height/2-Dn,me=Ne-Ee,lt=L.offsetHeight/2,It=L.offsetTop+lt,Fe=xe+ze+It,qe=le-Fe;if(Fe<=Ee){let kt=Ae.length>0&&L===Ae[Ae.length-1].ref.current;p.style.bottom="0px";let Ze=k.clientHeight-B.offsetTop-B.offsetHeight,it=Math.max(
me,lt+(kt?Ye:0)+Ze+_e),ft=Fe+it;p.style.height=ft+"px"}else{let kt=Ae.length>0&&L===Ae[0].ref.current;p.style.top="0px";let it=Math.max(Ee,xe+B.offsetTop+(kt?Ft:0)+lt)+qe;p.style.height=it+"px",B.scrollTop=Fe-Ee+B.offsetTop}p.style.margin=`${Dn}\
px 0`,p.style.minHeight=tt+"px",p.style.maxHeight=Ne+"px",r?.(),requestAnimationFrame(()=>O.current=!0)}},[S,i.trigger,i.valueNode,p,k,B,L,T,i.dir,r]);Et(()=>q(),[q]);let[G,Y]=Le.useState();Et(()=>{k&&Y(window.getComputedStyle(k).zIndex)},[
k]);let Q=Le.useCallback(X=>{X&&H.current===!0&&(q(),E?.(),H.current=!1)},[q,E]);return(0,Je.jsx)(pj,{scope:o,contentWrapper:p,shouldExpandOnScrollRef:O,onScrollButtonChange:Q,children:(0,Je.jsx)("div",{ref:m,style:{display:"flex",flexDirection:"\
column",position:"fixed",zIndex:G},children:(0,Je.jsx)(We.div,{...n,ref:w,style:{boxSizing:"border-box",maxHeight:"100%",...n.style}})})})},"SelectItemAlignedPosition")),ID=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,align:r="start",
collisionPadding:n=Dn,...i}=t,c=Ug(o);return(0,Je.jsx)(Lg,{...c,...i,ref:a,align:r,collisionPadding:n,style:{boxSizing:"border-box",...i.style,"--radix-select-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-select-\
content-available-width":"var(--radix-popper-available-width)","--radix-select-content-available-height":"var(--radix-popper-available-height)","--radix-select-trigger-width":"var(--radix-popper-anchor-width)","--radix-select-trigger-height":"\
var(--radix-popper-anchor-height)"}})},"SelectPopperPosition")),[pj,dk]=fu(cu,{}),TD="SelectViewport",mj=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,nonce:r,...n}=t,i=ri(TD,o),c=dk(TD,o),p=vt(a,i.onViewportChange),m=Le.useRef(0);return(0,Je.jsxs)(
Je.Fragment,{children:[(0,Je.jsx)("style",{dangerouslySetInnerHTML:{__html:"[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:\
none}"},nonce:r}),(0,Je.jsx)(Fg.Slot,{scope:o,children:(0,Je.jsx)(We.div,{"data-radix-select-viewport":"",role:"presentation",...n,ref:p,style:{position:"relative",flex:1,overflow:"hidden auto",...n.style},onScroll:Oe(n.onScroll,k=>{let b=k.
currentTarget,{contentWrapper:w,shouldExpandOnScrollRef:S}=c;if(S?.current&&w){let O=Math.abs(m.current-b.scrollTop);if(O>0){let H=window.innerHeight-Dn*2,B=parseFloat(w.style.minHeight),L=parseFloat(w.style.height),T=Math.max(B,L);if(T<H){
let E=T+O,q=Math.min(H,E),G=E-q;w.style.height=q+"px",w.style.bottom==="0px"&&(b.scrollTop=G>0?G:0,w.style.justifyContent="flex-end")}}}m.current=b.scrollTop})})})]})},"SelectViewport")),hj="SelectGroup",[gj,vj]=fu(hj),xj=Le.forwardRef(Dt(function(t,a){
let{__scopeSelect:o,...r}=t,n=eo();return(0,Je.jsx)(gj,{scope:o,id:n,children:(0,Je.jsx)(We.div,{role:"group","aria-labelledby":n,...r,ref:a})})},"SelectGroup")),bj="SelectLabel",yj=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,...r}=t,
n=vj(bj,o);return(0,Je.jsx)(We.div,{id:n.id,...r,ref:a})},"SelectLabel")),uk="SelectItem",[wj,ED]=fu(uk),kj=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,value:r,disabled:n=!1,textValue:i,...c}=t,p=oi(uk,o),m=ri(uk,o),k=p.value===r,[b,
w]=Le.useState(i??""),[S,O]=Le.useState(!1),H=Pa(q=>m.itemRefCallback?.(q,r,n)),B=vt(a,H),L=eo(),T=Le.useRef("touch");function E(q){p.hasConsumerStoppedPropagationRef.current=q.isPropagationStopped(),p.onUserSelect(r),p.onOpenChange(!1)}return Dt(
E,"handleSelect"),(0,Je.jsx)(wj,{scope:o,value:r,disabled:n,textId:L,isSelected:k,onItemTextChange:Le.useCallback(q=>{w(G=>G||(q?.textContent??"").trim())},[]),children:(0,Je.jsx)(Fg.ItemSlot,{scope:o,value:r,disabled:n,textValue:b,children:(0,Je.jsx)(
We.div,{role:"option","aria-labelledby":L,"data-highlighted":S?"":void 0,"aria-selected":k&&S,"data-state":k?"checked":"unchecked","aria-disabled":n||void 0,"data-disabled":n?"":void 0,tabIndex:n?void 0:-1,...c,ref:B,onFocus:Oe(c.onFocus,()=>O(
!0)),onBlur:Oe(c.onBlur,()=>O(!1)),onClick:Oe(c.onClick,q=>{n||T.current!=="mouse"&&E(q)}),onPointerUp:Oe(c.onPointerUp,q=>{n||T.current==="mouse"&&E(q)}),onPointerDown:Oe(c.onPointerDown,q=>{T.current=q.pointerType}),onPointerMove:Oe(c.onPointerMove,
q=>{T.current=q.pointerType,n?m.onItemLeave?.():T.current==="mouse"&&q.currentTarget.focus({preventScroll:!0})}),onPointerLeave:Oe(c.onPointerLeave,q=>{q.currentTarget===document.activeElement&&m.onItemLeave?.()}),onKeyDown:Oe(c.onKeyDown,q=>{
n||q.target!==q.currentTarget||m.searchRef?.current!==""&&q.key===" "||($V.includes(q.key)&&E(q),q.key===" "&&q.preventDefault())})})})})},"SelectItem")),zg="SelectItemText",Sj=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,className:r,
style:n,...i}=t,c=oi(zg,o),p=ri(zg,o),m=ED(zg,o),k=ZV(zg,o),[b,w]=Le.useState(null),S=Pa(E=>p.itemTextRefCallback?.(E,m.value,m.disabled)),O=vt(a,w,m.onItemTextChange,S),H=b?.textContent,B=Le.useMemo(()=>(0,Je.jsx)("option",{value:m.value,disabled:m.
disabled,children:H},m.value),[m.disabled,m.value,H]),{onNativeOptionAdd:L,onNativeOptionRemove:T}=k;return Et(()=>(L(B),()=>T(B)),[L,T,B]),(0,Je.jsxs)(Je.Fragment,{children:[(0,Je.jsx)(We.span,{id:m.textId,...i,ref:O}),m.isSelected&&c.valueNode&&
!c.valueNodeHasChildren&&!Tp(c.value)?ck.createPortal(i.children,c.valueNode):null]})},"SelectItemText")),Cj="SelectItemIndicator",Lj=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,...r}=t;return ED(Cj,o).isSelected?(0,Je.jsx)(We.span,{
"aria-hidden":!0,...r,ref:a}):null},"SelectItemIndicator")),AD="SelectScrollUpButton",Ij=Le.forwardRef(Dt(function(t,a){let o=ri(AD,t.__scopeSelect),r=dk(AD,t.__scopeSelect),[n,i]=Le.useState(!1),c=vt(a,r.onScrollButtonChange);return Et(()=>{
if(o.viewport&&o.isPositioned){let m=function(){let b=k.scrollTop>0;i(b)};var p=m;Dt(m,"handleScroll");let k=o.viewport;return m(),k.addEventListener("scroll",m),()=>k.removeEventListener("scroll",m)}},[o.viewport,o.isPositioned]),n?(0,Je.jsx)(
DD,{...t,ref:c,onAutoScroll:()=>{let{viewport:p,selectedItem:m}=o;p&&m&&(p.scrollTop=p.scrollTop-m.offsetHeight)}}):null},"SelectScrollUpButton")),RD="SelectScrollDownButton",Tj=Le.forwardRef(Dt(function(t,a){let o=ri(RD,t.__scopeSelect),r=dk(
RD,t.__scopeSelect),[n,i]=Le.useState(!1),c=vt(a,r.onScrollButtonChange);return Et(()=>{if(o.viewport&&o.isPositioned){let m=function(){let b=k.scrollHeight-k.clientHeight,w=Math.ceil(k.scrollTop)<b;i(w)};var p=m;Dt(m,"handleScroll");let k=o.
viewport;return m(),k.addEventListener("scroll",m),()=>k.removeEventListener("scroll",m)}},[o.viewport,o.isPositioned]),n?(0,Je.jsx)(DD,{...t,ref:c,onAutoScroll:()=>{let{viewport:p,selectedItem:m}=o;p&&m&&(p.scrollTop=p.scrollTop+m.offsetHeight)}}):
null},"SelectScrollDownButton")),DD=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,onAutoScroll:r,...n}=t,i=ri("SelectScrollButton",o),c=Le.useRef(null),p=qg(o),m=Le.useCallback(()=>{c.current!==null&&(window.clearInterval(c.current),c.
current=null)},[]);return Le.useEffect(()=>()=>m(),[m]),Et(()=>{p().find(b=>b.ref.current===document.activeElement)?.ref.current?.scrollIntoView({block:"nearest"})},[p]),(0,Je.jsx)(We.div,{"aria-hidden":!0,...n,ref:a,style:{flexShrink:0,...n.
style},onPointerDown:Oe(n.onPointerDown,()=>{c.current===null&&(c.current=window.setInterval(r,50))}),onPointerMove:Oe(n.onPointerMove,()=>{i.onItemLeave?.(),c.current===null&&(c.current=window.setInterval(r,50))}),onPointerLeave:Oe(n.onPointerLeave,
()=>{m()})})},"SelectScrollButtonImpl")),Aj=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,...r}=t;return(0,Je.jsx)(We.div,{"aria-hidden":!0,...r,ref:a})},"SelectSeparator")),Rj="SelectArrow",_j=Le.forwardRef(Dt(function(t,a){let{__scopeSelect:o,
...r}=t,n=Ug(o);return ri(Rj,o).position===ik.Popper?(0,Je.jsx)(Ig,{...n,...r,ref:a}):null},"SelectArrow")),Ej="SelectBubbleInput",MD=Le.forwardRef(Dt(function({__scopeSelect:t,...a},o){let r=oi(Ej,t),{value:n,onValueChange:i,required:c,disabled:p,
name:m,autoComplete:k,form:b,userSelection:w}=r,{nativeOptions:S,nativeSelectKey:O}=r,H=Le.useRef(null),B=vt(o,H),L=n??"",T=Le.useRef(L),E=Le.useRef(w),q=Le.useRef(!1),G=Array.from(S).some(Y=>(Y.props.value??"")==="");return Le.useEffect(()=>{
let Y=H.current;if(!Y)return;let Q=window.HTMLSelectElement.prototype,ne=Object.getOwnPropertyDescriptor(Q,"value").set,de=w!==null&&w!==E.current;E.current=w;let Se=T.current!==L;T.current=L;let Ae=de&&Se;if(de&&!Se&&w.value!==L&&!w.hasConsumerStoppedPropagation&&
ne){q.current=!0;try{ne.call(Y,w.value),Y.dispatchEvent(new Event("change",{bubbles:!0}))}finally{q.current=!1,ne.call(Y,L)}return}let Ne=Ae&&!w.hasConsumerStoppedPropagation;if(Se&&ne){let De=new Event("change",{bubbles:Ne});ne.call(Y,L),Y.
dispatchEvent(De)}},[L,w]),(0,Je.jsxs)(We.select,{"aria-hidden":!0,required:c,tabIndex:-1,name:m,autoComplete:k,disabled:p,form:b,onChange:Y=>{q.current||i(Y.target.value)},...a,style:{...fE,...a.style},ref:B,defaultValue:L,children:[Tp(n)&&
!G?(0,Je.jsx)("option",{value:""}):null,Array.from(S)]},O)},"SelectBubbleInput"));function PD(e){return typeof e=="function"}Dt(PD,"isFunction");function Tp(e){return e===""||e===void 0}Dt(Tp,"shouldShowPlaceholder");function pk(e){let t=Pa(
e),a=Le.useRef(""),o=Le.useRef(0),r=Le.useCallback(i=>{let c=a.current+i;t(c);function p(m){a.current=m,window.clearTimeout(o.current),m!==""&&(o.current=window.setTimeout(()=>p(""),1e3))}Dt(p,"updateSearch"),p(c)},[t]),n=Le.useCallback(()=>{
a.current="",window.clearTimeout(o.current)},[]);return Le.useEffect(()=>()=>window.clearTimeout(o.current),[]),[a,r,n]}Dt(pk,"useTypeaheadSearch");function mk(e,t,a){let r=t.length>1&&Array.from(t).every(m=>m===t[0])?t[0]:t,n=a?e.indexOf(a):
-1,i=OD(e,Math.max(n,0));r.length===1&&(i=i.filter(m=>m!==a));let p=i.find(m=>m.textValue.toLowerCase().startsWith(r.toLowerCase()));return p!==a?p:void 0}Dt(mk,"findNextItem");function OD(e,t){return e.map((a,o)=>e[(t+o)%e.length])}Dt(OD,"\
wrapArray");var Hg={};ra(Hg,{Root:()=>Pj,Separator:()=>Pj});var zD=ie(ot(),1);var FD=ie(Xe(),1),Dj=Object.defineProperty,BD=(e,t)=>Dj(e,"name",{value:t,configurable:!0}),hk={Horizontal:"horizontal",Vertical:"vertical"},ND=hk.Horizontal,Mj=Object.values(hk),Pj=zD.forwardRef(BD(function(t,a){let{decorative:o,orientation:r=ND,
...n}=t,i=qD(r)?r:ND,c=i===hk.Vertical?i:void 0,p=o?{role:"none"}:{"aria-orientation":c,role:"separator"};return(0,FD.jsx)(We.div,{"data-orientation":i,...p,...n,ref:a})},"Separator"));function qD(e){return Mj.includes(e)}BD(qD,"isValidOrie\
ntation");var du={};ra(du,{Content:()=>Gj,List:()=>Uj,Root:()=>Fj,Tabs:()=>Fj,TabsContent:()=>Gj,TabsList:()=>Uj,TabsTrigger:()=>Vj,Trigger:()=>Vj,createTabsScope:()=>Bj});var ol=ie(ot(),1);var al=ie(Xe(),1),Oj=Object.defineProperty,rf=(e,t)=>Oj(e,"name",{value:t,configurable:!0}),UD={Automatic:"automatic",Manual:"manual"},gk="Tabs",[Nj,Bj]=Ia(gk,[tf]),HD=tf(),[zj,vk]=Nj(gk),Fj=ol.forwardRef(rf(function(t,a){let{__scopeTabs:o,
value:r,onValueChange:n,defaultValue:i,orientation:c="horizontal",dir:p,activationMode:m=UD.Automatic,...k}=t,b=Xs(p),[w,S]=Qo({prop:r,onChange:n,defaultProp:i??"",caller:gk});return(0,al.jsx)(zj,{scope:o,baseId:eo(),value:w,onValueChange:S,
orientation:c,dir:b,activationMode:m,children:(0,al.jsx)(We.div,{dir:b,"data-orientation":c,...k,ref:a})})},"Tabs")),qj="TabsList",Uj=ol.forwardRef(rf(function(t,a){let{__scopeTabs:o,loop:r=!0,...n}=t,i=vk(qj,o),c=HD(o);return(0,al.jsx)(_g,
{asChild:!0,...c,orientation:i.orientation,dir:i.dir,loop:r,children:(0,al.jsx)(We.div,{role:"tablist","aria-orientation":i.orientation,...n,ref:a})})},"TabsList")),Hj="TabsTrigger",Vj=ol.forwardRef(rf(function(t,a){let{__scopeTabs:o,value:r,
disabled:n=!1,...i}=t,c=vk(Hj,o),p=HD(o),m=xk(c.baseId,r),k=bk(c.baseId,r),b=r===c.value;return(0,al.jsx)(Eg,{asChild:!0,...p,focusable:!n,active:b,children:(0,al.jsx)(We.button,{type:"button",role:"tab","aria-selected":b,"aria-controls":k,
"data-state":b?"active":"inactive","data-disabled":n?"":void 0,disabled:n,id:m,...i,ref:a,onMouseDown:Oe(t.onMouseDown,w=>{!n&&w.button===0&&w.ctrlKey===!1?(w.currentTarget.focus(),c.onValueChange(r)):w.preventDefault()}),onKeyDown:Oe(t.onKeyDown,
w=>{n||w.target!==w.currentTarget||[" ","Enter"].includes(w.key)&&c.onValueChange(r)}),onFocus:Oe(t.onFocus,()=>{let w=c.activationMode!==UD.Manual;!b&&!n&&w&&c.onValueChange(r)})})})},"TabsTrigger")),jj="TabsContent",Gj=ol.forwardRef(rf(function(t,a){
let{__scopeTabs:o,value:r,forceMount:n,children:i,...c}=t,p=vk(jj,o),m=xk(p.baseId,r),k=bk(p.baseId,r),b=r===p.value,w=ol.useRef(b);return ol.useEffect(()=>{let S=requestAnimationFrame(()=>w.current=!1);return()=>cancelAnimationFrame(S)},[]),
(0,al.jsx)(Jo,{present:n||b,children:({present:S})=>(0,al.jsx)(We.div,{"data-state":b?"active":"inactive","data-orientation":p.orientation,role:"tabpanel","aria-labelledby":m,hidden:!S,id:k,tabIndex:0,...c,ref:a,style:{...t.style,animationDuration:w.
current?"0s":void 0},children:S&&i})})},"TabsContent"));function xk(e,t){return`${e}-trigger-${t}`}rf(xk,"makeTriggerId");function bk(e,t){return`${e}-content-${t}`}rf(bk,"makeContentId");var jD=ie(Xe()),VD=Kl("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disable\
d:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",{variants:{variant:{
default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",outline:"border\
 bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-acce\
nt-foreground dark:hover:bg-accent/50",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",xs:"h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",sm:"h\
-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",icon:"size-9","icon-xs":"size-6 rounded-md [&_svg:not([class*='size-'])]:size-3","icon-sm":"size-8","icon-lg":"size-10"}},defaultVariants:{variant:"defa\
ult",size:"default"}});function yk({className:e,variant:t="default",size:a="default",asChild:o=!1,...r}){let n=o?Yl.Root:"button";return(0,jD.jsx)(n,{"data-slot":"button","data-variant":t,"data-size":a,className:Ce(VD({variant:t,size:a,className:e})),
...r})}var kk={};ra(kk,{Badge:()=>$j,badgeVariants:()=>GD});var $D=ie(Xe()),GD=Kl("inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-\
ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3",{variants:{variant:{default:"bg-prim\
ary text-primary-foreground [a&]:hover:bg-primary/90",secondary:"bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",destructive:"bg-destructive text-white focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-v\
isible:ring-destructive/40 [a&]:hover:bg-destructive/90",outline:"border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",ghost:"[a&]:hover:bg-accent [a&]:hover:text-accent-foreground",link:"text-primary underl\
ine-offset-4 [a&]:hover:underline"}},defaultVariants:{variant:"default"}});function $j({className:e,variant:t="default",asChild:a=!1,...o}){let r=a?Yl.Root:"span";return(0,$D.jsx)(r,{"data-slot":"badge","data-variant":t,className:Ce(GD({variant:t}),
e),...o})}var Sk={};ra(Sk,{Card:()=>Kj,CardAction:()=>Zj,CardContent:()=>Qj,CardDescription:()=>Yj,CardFooter:()=>Jj,CardHeader:()=>Xj,CardTitle:()=>Wj});var ni=ie(Xe());function Kj({className:e,...t}){return(0,ni.jsx)("div",{"data-slot":"card",className:Ce("flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",e),...t})}function Xj({className:e,...t}){return(0,ni.jsx)(
"div",{"data-slot":"card-header",className:Ce("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",e),...t})}function Wj({className:e,...t}){
return(0,ni.jsx)("div",{"data-slot":"card-title",className:Ce("leading-none font-semibold",e),...t})}function Yj({className:e,...t}){return(0,ni.jsx)("div",{"data-slot":"card-description",className:Ce("text-sm text-muted-foreground",e),...t})}
function Zj({className:e,...t}){return(0,ni.jsx)("div",{"data-slot":"card-action",className:Ce("col-start-2 row-span-2 row-start-1 self-start justify-self-end",e),...t})}function Qj({className:e,...t}){return(0,ni.jsx)("div",{"data-slot":"c\
ard-content",className:Ce("px-6",e),...t})}function Jj({className:e,...t}){return(0,ni.jsx)("div",{"data-slot":"card-footer",className:Ce("flex items-center px-6 [.border-t]:pt-6",e),...t})}var Ck={};ra(Ck,{Input:()=>eG});var KD=ie(Xe());function eG({className:e,type:t,...a}){return(0,KD.jsx)("input",{type:t,"data-slot":"input",className:Ce("h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-s\
hadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-eve\
nts-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30","focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50","aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:ari\
a-invalid:ring-destructive/40",e),...a})}var Lk={};ra(Lk,{Label:()=>tG});var XD=ie(Xe());function tG({className:e,...t}){return(0,XD.jsx)(Ng.Root,{"data-slot":"label",className:Ce("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disa\
bled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",e),...t})}var Tk={};ra(Tk,{Select:()=>oG,SelectContent:()=>lG,SelectGroup:()=>rG,SelectItem:()=>uG,SelectLabel:()=>iG,SelectScrollDownButton:()=>XM,SelectScrollUpButton:()=>KM,SelectSeparator:()=>cG,SelectTrigger:()=>sG,SelectValue:()=>nG});var Vg=ie(ot(),1);var WD=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function YD(e,t,a=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:WD(e),size:24,node:t,...a.length>0?{aliases:a}:{}}}var ZD=e=>{let t="",a=!1;for(let o of e){if(o==="-"||o==="_"||o<=" "){a=t.length>0;continue}t.length===0?t+=o.toLowerCase():t+=a?o.toUpperCase():o,a=!1}return t};var QD=e=>{let t=ZD(e);return t.charAt(0).toUpperCase()+t.slice(1)};var Rp=ie(ot(),1);var Ap=(...e)=>{let t=new Set;for(let a of e)if(typeof a=="string")for(let o of a.split(/\s+/))o&&t.add(o);return[...t].join(" ")};var pu={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Ik(e){return e!=null}function JD(e,t={}){let a=t.attributeNames??{},o=w=>a[w]??w,r=e.size??e.width??pu.width,n=e.size??e.height??pu.height,i=e.aliases?.filter(w=>typeof w=="string"&&w.trim()!=="").map(w=>`lucide-${w}`)??[],c=[...e.
name?[`lucide-${e.name}`]:[],...i],p=t.className?.split(" ").filter(Boolean)??[],m=t.includeDefaultClasses===!1?Ap(...p):Ap("lucide",...c,...p),k=t.strokeWidth??pu["stroke-width"];if(t.absoluteStrokeWidth){let w=Number(k)*Number(e.size??e.width??
pu.width)/Number(t.size??t.width??pu.width);Number.isFinite(w)&&(k=w)}return["svg",{...Object.entries(pu).reduce((w,[S,O])=>(w[o(S)]=O,w),{}),..."color"in t&&t.color&&{[o("stroke")]:t.color},..."size"in t&&Ik(t.size)&&{[o("width")]:t.size,[o(
"height")]:t.size},..."width"in t&&Ik(t.width)&&{[o("width")]:t.width},..."height"in t&&Ik(t.height)&&{[o("height")]:t.height},[o("stroke-width")]:k,...m&&{[o("class")]:m},[o("viewBox")]:`0 0 ${r} ${n}`,...t.hasA11yProp===!1?{[o("aria-hidde\
n")]:"true"}:{},..."attributes"in t&&t.attributes},e.node.map(w=>{let[S,O,H]=w,B=t.nonScalingStroke?{[o("vector-effect")]:"non-scaling-stroke",...O}:O;return H?[S,B,H]:[S,B]})]}function eM(e,t={}){return JD(e,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var tM=e=>{if(e==null||typeof e!="object")return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&e[t]!=null)return!0;return!1};var nf=ie(ot(),1),aG=(0,nf.createContext)({});var aM=()=>(0,nf.useContext)(aG);var oM=(0,Rp.forwardRef)(({color:e,size:t,width:a,height:o,strokeWidth:r,absoluteStrokeWidth:n,nonScalingStroke:i,className:c="",children:p,iconNode:m=[],icon:k={node:m,aliases:[],size:24},...b},w)=>{let{size:S=24,strokeWidth:O=2,absoluteStrokeWidth:H=!1,
nonScalingStroke:B=!1,color:L="currentColor",className:T=""}=aM()??{},E=!!p||tM(b),[q,G,Y=[]]=eM(k,{color:e??L,width:a??t??S,height:o??t??S,strokeWidth:r??O,absoluteStrokeWidth:n??H,nonScalingStroke:i??B,className:Ap(T,c),hasA11yProp:E,attributes:b});
return(0,Rp.createElement)(q,{ref:w,...G},[...Y.map(([Q,X])=>(0,Rp.createElement)(Q,X)),...Array.isArray(p)?p:[p]])});function Te(e,t=[],a=[]){let o=typeof e=="string"?YD(e,t,a):e,r=(0,Vg.forwardRef)(({className:n,...i},c)=>(0,Vg.createElement)(oM,{ref:c,icon:o,className:n,...i}));return o.name&&(r.displayName=QD(o.name)),r}var rM={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};rM.node;var _p=Te(rM);var nM={name:"arrow-up-down",size:24,node:[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]};nM.node;var Ep=Te(nM);var sM={name:"bell",size:24,node:[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9v\
i"}]]};sM.node;var Dp=Te(sM);var lM={name:"calendar",size:24,node:[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}]]};lM.node;var Mp=Te(lM);var iM={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};iM.node;var Mn=Te(iM);var uM={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};uM.node;var si=Te(uM);var cM={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};cM.node;var rl=Te(cM);var fM={name:"chevron-up",size:24,node:[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]};fM.node;var Pp=Te(fM);var dM={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};dM.node;var ls=Te(dM);var pM={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5",key:"1awbb0"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};
pM.node;var Pn=Te(pM);var mM={name:"circle-x",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],aliases:["x-circle"]};mM.node;var li=Te(mM);var hM={name:"circle",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]};hM.node;var Op=Te(hM);var gM={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};gM.node;var Np=Te(gM);var vM={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};vM.node;var Bp=Te(vM);var xM={name:"ellipsis",size:24,node:[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],aliases:["more-horizontal"]};xM.node;var is=Te(xM);var bM={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};bM.node;var zp=Te(bM);var yM={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};yM.node;var Fp=Te(yM);var wM={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"\
M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};wM.node;var qp=Te(wM);var kM={name:"folder",size:24,node:[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]};kM.node;var Up=Te(kM);var SM={name:"funnel",size:24,node:[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],aliases:["filter"]};SM.node;
var ii=Te(SM);var CM={name:"house",size:24,node:[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],aliases:[
"home"]};CM.node;var ui=Te(CM);var LM={name:"info",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]};LM.node;var mu=Te(LM);var IM={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};IM.node;var ci=Te(IM);var TM={name:"log-out",size:24,node:[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]]};TM.node;var Hp=Te(TM);var AM={name:"mail",size:24,node:[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]};AM.node;var Vp=Te(AM);var RM={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};RM.node;var jp=Te(RM);var _M={name:"octagon-x",size:24,node:[["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.62\
4a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z",key:"2d38gg"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],aliases:["x-octagon"]};_M.node;var fi=Te(_M);var EM={name:"paperclip",size:24,node:[["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",key:"1miecu"}]]};EM.node;var Gp=Te(EM);var DM={name:"pencil",size:24,node:[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]};DM.node;
var $p=Te(DM);var MM={name:"phone",size:24,node:[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 \
14 0 0 0 6.392 6.384",key:"9njp5v"}]]};MM.node;var Kp=Te(MM);var PM={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]};PM.node;var Xp=Te(PM);var OM={name:"refresh-cw",size:24,node:[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["\
path",{d:"M8 16H3v5",key:"1cv678"}]]};OM.node;var Wp=Te(OM);var NM={name:"save",size:24,node:[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{
d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]};NM.node;var Yp=Te(NM);var BM={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};BM.node;var Zp=Te(BM);var zM={name:"send",size:24,node:[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjp\
a"}]]};zM.node;var Qp=Te(zM);var FM={name:"settings",size:24,node:[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.6\
59 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};FM.node;var Jp=Te(FM);var qM={name:"star",size:24,node:[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.1\
22 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]};qM.node;var em=Te(qM);var UM={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0\
 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};UM.node;var di=Te(UM);var HM={name:"triangle-exclamation-point",size:24,node:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:[
"alert-triangle","triangle-alert"]};HM.node;var qr=Te(HM);var VM={name:"upload",size:24,node:[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]};VM.node;var tm=Te(VM);var jM={name:"user",size:24,node:[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]};jM.node;var am=Te(jM);var GM={name:"users",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",
r:"4",key:"nufk8"}]]};GM.node;var om=Te(GM);var $M={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};$M.node;var nl=Te($M);var ka=ie(Xe());function oG({...e}){return(0,ka.jsx)(po.Root,{"data-slot":"select",...e})}function rG({...e}){return(0,ka.jsx)(po.Group,{"data-slot":"select-group",...e})}function nG({...e}){return(0,ka.jsx)(po.Value,{"data-slot":"select-va\
lue",...e})}function sG({className:e,size:t="default",children:a,...o}){return(0,ka.jsxs)(po.Trigger,{"data-slot":"select-trigger","data-size":t,className:Ce("flex w-fit items-center justify-between gap-2 rounded-md border border-input bg-t\
ransparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:b\
order-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-\
center *:data-[slot=select-value]:gap-2 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted\
-foreground",e),...o,children:[a,(0,ka.jsx)(po.Icon,{asChild:!0,children:(0,ka.jsx)(si,{className:"size-4 opacity-50"})})]})}function lG({className:e,children:t,position:a="item-aligned",align:o="center",...r}){return(0,ka.jsx)(po.Portal,{children:(0,ka.jsxs)(
po.Content,{"data-slot":"select-content",className:Ce("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popove\
r text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=clos\
ed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",a==="popper"&&"data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translat\
e-x-1 data-[side=top]:-translate-y-1",e),position:a,align:o,...r,children:[(0,ka.jsx)(KM,{}),(0,ka.jsx)(po.Viewport,{className:Ce("p-1",a==="popper"&&"h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] s\
croll-my-1"),children:t}),(0,ka.jsx)(XM,{})]})})}function iG({className:e,...t}){return(0,ka.jsx)(po.Label,{"data-slot":"select-label",className:Ce("px-2 py-1.5 text-xs text-muted-foreground",e),...t})}function uG({className:e,children:t,...a}){
return(0,ka.jsxs)(po.Item,{"data-slot":"select-item",className:Ce("relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disa\
bled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground *:[span]:last:flex *:[span]:last:items-center *:[span\
]:last:gap-2",e),...a,children:[(0,ka.jsx)("span",{"data-slot":"select-item-indicator",className:"absolute right-2 flex size-3.5 items-center justify-center",children:(0,ka.jsx)(po.ItemIndicator,{children:(0,ka.jsx)(Mn,{className:"size-4"})})}),
(0,ka.jsx)(po.ItemText,{children:t})]})}function cG({className:e,...t}){return(0,ka.jsx)(po.Separator,{"data-slot":"select-separator",className:Ce("pointer-events-none -mx-1 my-1 h-px bg-border",e),...t})}function KM({className:e,...t}){return(0,ka.jsx)(
po.ScrollUpButton,{"data-slot":"select-scroll-up-button",className:Ce("flex cursor-default items-center justify-center py-1",e),...t,children:(0,ka.jsx)(Pp,{className:"size-4"})})}function XM({className:e,...t}){return(0,ka.jsx)(po.ScrollDownButton,
{"data-slot":"select-scroll-down-button",className:Ce("flex cursor-default items-center justify-center py-1",e),...t,children:(0,ka.jsx)(si,{className:"size-4"})})}var Ak={};ra(Ak,{Table:()=>fG,TableBody:()=>pG,TableCaption:()=>xG,TableCell:()=>vG,TableFooter:()=>mG,TableHead:()=>gG,TableHeader:()=>dG,TableRow:()=>hG});var us=ie(Xe());function fG({className:e,...t}){return(0,us.jsx)("div",{"data-slot":"table-container",className:"relative w-full overflow-x-auto",children:(0,us.jsx)("table",{"data-slot":"table",className:Ce("w-full caption-bottom text-sm",
e),...t})})}function dG({className:e,...t}){return(0,us.jsx)("thead",{"data-slot":"table-header",className:Ce("[&_tr]:border-b",e),...t})}function pG({className:e,...t}){return(0,us.jsx)("tbody",{"data-slot":"table-body",className:Ce("[&_tr\
:last-child]:border-0",e),...t})}function mG({className:e,...t}){return(0,us.jsx)("tfoot",{"data-slot":"table-footer",className:Ce("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",e),...t})}function hG({className:e,...t}){return(0,us.jsx)(
"tr",{"data-slot":"table-row",className:Ce("border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",e),...t})}function gG({className:e,...t}){return(0,us.jsx)("th",{"data-slot":"table-head",
className:Ce("h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",e),...t})}function vG({className:e,...t}){return(0,us.jsx)("td",{"data-slot":"\
table-cell",className:Ce("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",e),...t})}function xG({className:e,...t}){return(0,us.jsx)("caption",{"data-slot":"table-caption",className:Ce(
"mt-4 text-sm text-muted-foreground",e),...t})}var Rk={};ra(Rk,{Dialog:()=>bG,DialogClose:()=>wG,DialogContent:()=>kG,DialogDescription:()=>IG,DialogFooter:()=>CG,DialogHeader:()=>SG,DialogOverlay:()=>YM,DialogPortal:()=>WM,DialogTitle:()=>LG,DialogTrigger:()=>yG});var ro=ie(Xe());function bG({...e}){return(0,ro.jsx)(Aa.Root,{"data-slot":"dialog",...e})}function yG({...e}){return(0,ro.jsx)(Aa.Trigger,{"data-slot":"dialog-trigger",...e})}function WM({...e}){return(0,ro.jsx)(Aa.Portal,{"data-slot":"dial\
og-portal",...e})}function wG({...e}){return(0,ro.jsx)(Aa.Close,{"data-slot":"dialog-close",...e})}function YM({className:e,...t}){return(0,ro.jsx)(Aa.Overlay,{"data-slot":"dialog-overlay",className:Ce("fixed inset-0 z-50 bg-black/50 data-[\
state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",e),...t})}function kG({className:e,children:t,showCloseButton:a=!0,...o}){return(0,ro.jsxs)(WM,{"data-slot":"dialog-portal",children:[
(0,ro.jsx)(YM,{}),(0,ro.jsxs)(Aa.Content,{"data-slot":"dialog-content",className:Ce("fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-\
lg duration-200 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:max-w-lg",e),...o,children:[
t,a&&(0,ro.jsxs)(Aa.Close,{"data-slot":"dialog-close",className:"absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden \
disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",children:[(0,ro.jsx)(nl,{}),(0,ro.jsx)("span",{className:"sr\
-only",children:"Close"})]})]})]})}function SG({className:e,...t}){return(0,ro.jsx)("div",{"data-slot":"dialog-header",className:Ce("flex flex-col gap-2 text-center sm:text-left",e),...t})}function CG({className:e,showCloseButton:t=!1,children:a,
...o}){return(0,ro.jsxs)("div",{"data-slot":"dialog-footer",className:Ce("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",e),...o,children:[a,t&&(0,ro.jsx)(Aa.Close,{asChild:!0,children:(0,ro.jsx)(yk,{variant:"outline",children:"Clo\
se"})})]})}function LG({className:e,...t}){return(0,ro.jsx)(Aa.Title,{"data-slot":"dialog-title",className:Ce("text-lg leading-none font-semibold",e),...t})}function IG({className:e,...t}){return(0,ro.jsx)(Aa.Description,{"data-slot":"dialo\
g-description",className:Ce("text-sm text-muted-foreground",e),...t})}var _k={};ra(_k,{DropdownMenu:()=>TG,DropdownMenuCheckboxItem:()=>MG,DropdownMenuContent:()=>_G,DropdownMenuGroup:()=>EG,DropdownMenuItem:()=>DG,DropdownMenuLabel:()=>NG,DropdownMenuPortal:()=>AG,DropdownMenuRadioGroup:()=>PG,DropdownMenuRadioItem:()=>OG,
DropdownMenuSeparator:()=>BG,DropdownMenuShortcut:()=>zG,DropdownMenuSub:()=>FG,DropdownMenuSubContent:()=>UG,DropdownMenuSubTrigger:()=>qG,DropdownMenuTrigger:()=>RG});var ga=ie(Xe());function TG({...e}){return(0,ga.jsx)(Ga.Root,{"data-slot":"dropdown-menu",...e})}function AG({...e}){return(0,ga.jsx)(Ga.Portal,{"data-slot":"dropdown-menu-portal",...e})}function RG({...e}){return(0,ga.jsx)(Ga.Trigger,{"dat\
a-slot":"dropdown-menu-trigger",...e})}function _G({className:e,sideOffset:t=4,...a}){return(0,ga.jsx)(Ga.Portal,{children:(0,ga.jsx)(Ga.Content,{"data-slot":"dropdown-menu-content",sideOffset:t,className:Ce("z-50 max-h-(--radix-dropdown-me\
nu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 da\
ta-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in d\
ata-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",e),...a})})}function EG({...e}){return(0,ga.jsx)(Ga.Group,{"data-slot":"dropdown-menu-group",...e})}function DG({className:e,inset:t,variant:a="default",...o}){return(0,ga.jsx)(Ga.Item,
{"data-slot":"dropdown-menu-item","data-inset":t,"data-variant":a,className:Ce("relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[dis\
abled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=dest\
ructive]:focus:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive!",e),...o})}function MG({
className:e,children:t,checked:a,...o}){return(0,ga.jsxs)(Ga.CheckboxItem,{"data-slot":"dropdown-menu-checkbox-item",className:Ce("relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-non\
e focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",e),checked:a,...o,children:[(0,ga.jsx)("span",{
className:"pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",children:(0,ga.jsx)(Ga.ItemIndicator,{children:(0,ga.jsx)(Mn,{className:"size-4"})})}),t]})}function PG({...e}){return(0,ga.jsx)(Ga.RadioGroup,{"data-\
slot":"dropdown-menu-radio-group",...e})}function OG({className:e,children:t,...a}){return(0,ga.jsxs)(Ga.RadioItem,{"data-slot":"dropdown-menu-radio-item",className:Ce("relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 \
pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",e),...a,children:[
(0,ga.jsx)("span",{className:"pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",children:(0,ga.jsx)(Ga.ItemIndicator,{children:(0,ga.jsx)(Op,{className:"size-2 fill-current"})})}),t]})}function NG({className:e,inset:t,
...a}){return(0,ga.jsx)(Ga.Label,{"data-slot":"dropdown-menu-label","data-inset":t,className:Ce("px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",e),...a})}function BG({className:e,...t}){return(0,ga.jsx)(Ga.Separator,{"data-slot":"dropdo\
wn-menu-separator",className:Ce("-mx-1 my-1 h-px bg-border",e),...t})}function zG({className:e,...t}){return(0,ga.jsx)("span",{"data-slot":"dropdown-menu-shortcut",className:Ce("ml-auto text-xs tracking-widest text-muted-foreground",e),...t})}
function FG({...e}){return(0,ga.jsx)(Ga.Sub,{"data-slot":"dropdown-menu-sub",...e})}function qG({className:e,inset:t,children:a,...o}){return(0,ga.jsxs)(Ga.SubTrigger,{"data-slot":"dropdown-menu-sub-trigger","data-inset":t,className:Ce("fle\
x cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[inset]:pl-8 data-[state=open]:bg-accent data-[state=open]:text-accent-foreground [&_svg]:pointe\
r-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",e),...o,children:[a,(0,ga.jsx)(rl,{className:"ml-auto size-4"})]})}function UG({className:e,...t}){return(0,ga.jsx)(Ga.
SubContent,{"data-slot":"dropdown-menu-sub-content",className:Ce("z-50 min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[side=bottom\
]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[\
state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",e),...t})}var Ek={};ra(Ek,{Tabs:()=>HG,TabsContent:()=>GG,TabsList:()=>VG,TabsTrigger:()=>jG,tabsListVariants:()=>ZM});var rm=ie(Xe());function HG({className:e,orientation:t="horizontal",...a}){return(0,rm.jsx)(du.Root,{"data-slot":"tabs","data-orientation":t,orientation:t,className:Ce("group/tabs flex gap-2 data-[orientation=horizontal]:flex-col",e),...a})}
var ZM=Kl("group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-[orientation=horizontal]/tabs:h-9 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/ta\
bs:flex-col data-[variant=line]:rounded-none",{variants:{variant:{default:"bg-muted",line:"gap-1 bg-transparent"}},defaultVariants:{variant:"default"}});function VG({className:e,variant:t="default",...a}){return(0,rm.jsx)(du.List,{"data-slo\
t":"tabs-list","data-variant":t,className:Ce(ZM({variant:t}),e),...a})}function jG({className:e,...t}){return(0,rm.jsx)(du.Trigger,{"data-slot":"tabs-trigger",className:Ce("relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify\
-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:\
text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=default]/tabs-list:data-[s\
tate=active]:shadow-sm group-data-[variant=line]/tabs-list:data-[state=active]:shadow-none dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4","group-data-\
[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[st\
ate=active]:bg-transparent","data-[state=active]:bg-background data-[state=active]:text-foreground dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 dark:data-[state=active]:text-foreground","after:absolute after:bg\
-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orie\
ntation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100",e),...t})}function GG({
className:e,...t}){return(0,rm.jsx)(du.Content,{"data-slot":"tabs-content",className:Ce("flex-1 outline-none",e),...t})}var Dk={};ra(Dk,{Textarea:()=>$G});var QM=ie(Xe());function $G({className:e,...t}){return(0,QM.jsx)("textarea",{"data-slot":"textarea",className:Ce("flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transiti\
on-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:\
ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40",e),...t})}var Mk={};ra(Mk,{Checkbox:()=>KG});var jg=ie(Xe());function KG({className:e,...t}){return(0,jg.jsx)(hp.Root,{"data-slot":"checkbox",className:Ce("peer size-4 shrink-0 rounded-[4px] border border-input shadow-xs transition-shadow outline-none focus-visible:border-ring focus-v\
isible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=ch\
ecked]:text-primary-foreground dark:bg-input/30 dark:aria-invalid:ring-destructive/40 dark:data-[state=checked]:bg-primary",e),...t,children:(0,jg.jsx)(hp.Indicator,{"data-slot":"checkbox-indicator",className:"grid place-content-center text\
-current transition-none",children:(0,jg.jsx)(Mn,{className:"size-3.5"})})})}var Pk={};ra(Pk,{Separator:()=>XG});var JM=ie(Xe());function XG({className:e,orientation:t="horizontal",decorative:a=!0,...o}){return(0,JM.jsx)(Hg.Root,{"data-slot":"separator",decorative:a,orientation:t,className:Ce("shrink-0 bg-border data-[orientation=horizontal]:h-px data\
-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",e),...o})}var Ok={};ra(Ok,{Breadcrumb:()=>WG,BreadcrumbEllipsis:()=>t$,BreadcrumbItem:()=>ZG,BreadcrumbLink:()=>QG,BreadcrumbList:()=>YG,BreadcrumbPage:()=>JG,BreadcrumbSeparator:()=>e$});var un=ie(Xe());function WG({...e}){return(0,un.jsx)("nav",{"aria-label":"breadcrumb","data-slot":"breadcrumb",...e})}function YG({className:e,...t}){return(0,un.jsx)("ol",{"data-slot":"breadcrumb-list",className:Ce("flex flex-wrap items-ce\
nter gap-1.5 text-sm break-words text-muted-foreground sm:gap-2.5",e),...t})}function ZG({className:e,...t}){return(0,un.jsx)("li",{"data-slot":"breadcrumb-item",className:Ce("inline-flex items-center gap-1.5",e),...t})}function QG({asChild:e,
className:t,...a}){let o=e?Yl.Root:"a";return(0,un.jsx)(o,{"data-slot":"breadcrumb-link",className:Ce("transition-colors hover:text-foreground",t),...a})}function JG({className:e,...t}){return(0,un.jsx)("span",{"data-slot":"breadcrumb-page",
role:"link","aria-disabled":"true","aria-current":"page",className:Ce("font-normal text-foreground",e),...t})}function e$({children:e,className:t,...a}){return(0,un.jsx)("li",{"data-slot":"breadcrumb-separator",role:"presentation","aria-hid\
den":"true",className:Ce("[&>svg]:size-3.5",t),...a,children:e??(0,un.jsx)(rl,{})})}function t$({className:e,...t}){return(0,un.jsxs)("span",{"data-slot":"breadcrumb-ellipsis",role:"presentation","aria-hidden":"true",className:Ce("flex size\
-9 items-center justify-center",e),...t,children:[(0,un.jsx)(is,{className:"size-4"}),(0,un.jsx)("span",{className:"sr-only",children:"More"})]})}var Nk={};ra(Nk,{Sheet:()=>a$,SheetClose:()=>r$,SheetContent:()=>l$,SheetDescription:()=>f$,SheetFooter:()=>u$,SheetHeader:()=>i$,SheetTitle:()=>c$,SheetTrigger:()=>o$});var _o=ie(Xe());function a$({...e}){return(0,_o.jsx)(Aa.Root,{"data-slot":"sheet",...e})}function o$({...e}){return(0,_o.jsx)(Aa.Trigger,{"data-slot":"sheet-trigger",...e})}function r$({...e}){return(0,_o.jsx)(Aa.Close,{"data-slot":"sheet-c\
lose",...e})}function n$({...e}){return(0,_o.jsx)(Aa.Portal,{"data-slot":"sheet-portal",...e})}function s$({className:e,...t}){return(0,_o.jsx)(Aa.Overlay,{"data-slot":"sheet-overlay",className:Ce("fixed inset-0 z-50 bg-black/50 data-[state\
=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",e),...t})}function l$({className:e,children:t,side:a="right",showCloseButton:o=!0,...r}){return(0,_o.jsxs)(n$,{children:[(0,_o.jsx)(
s$,{}),(0,_o.jsxs)(Aa.Content,{"data-slot":"sheet-content",className:Ce("fixed z-50 flex flex-col gap-4 bg-background shadow-lg transition ease-in-out data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:animat\
e-in data-[state=open]:duration-500",a==="right"&&"inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm",a==="left"&&"inset-y-0 left-0 h-full w-3/4 border-r data-[s\
tate=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",a==="top"&&"inset-x-0 top-0 h-auto border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",a==="bottom"&&"inset-x-0 bottom-0 h-auto \
border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",e),...r,children:[t,o&&(0,_o.jsxs)(Aa.Close,{className:"absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:op\
acity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-secondary",children:[(0,_o.jsx)(nl,{className:"size-4"}),(0,_o.jsx)("span",{className:"sr-only",children:"Clos\
e"})]})]})]})}function i$({className:e,...t}){return(0,_o.jsx)("div",{"data-slot":"sheet-header",className:Ce("flex flex-col gap-1.5 p-4",e),...t})}function u$({className:e,...t}){return(0,_o.jsx)("div",{"data-slot":"sheet-footer",className:Ce(
"mt-auto flex flex-col gap-2 p-4",e),...t})}function c$({className:e,...t}){return(0,_o.jsx)(Aa.Title,{"data-slot":"sheet-title",className:Ce("font-semibold text-foreground",e),...t})}function f$({className:e,...t}){return(0,_o.jsx)(Aa.Description,
{"data-slot":"sheet-description",className:Ce("text-sm text-muted-foreground",e),...t})}var Bk={};ra(Bk,{Alert:()=>p$,AlertDescription:()=>h$,AlertTitle:()=>m$});var Gg=ie(Xe()),d$=Kl("relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-lg border px-4 py-3 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text\
-current",{variants:{variant:{default:"bg-card text-card-foreground",destructive:"bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 [&>svg]:text-current"}},defaultVariants:{variant:"default"}});function p$({className:e,
variant:t,...a}){return(0,Gg.jsx)("div",{"data-slot":"alert",role:"alert",className:Ce(d$({variant:t}),e),...a})}function m$({className:e,...t}){return(0,Gg.jsx)("div",{"data-slot":"alert-title",className:Ce("col-start-2 line-clamp-1 min-h-\
4 font-medium tracking-tight",e),...t})}function h$({className:e,...t}){return(0,Gg.jsx)("div",{"data-slot":"alert-description",className:Ce("col-start-2 grid justify-items-start gap-1 text-sm text-muted-foreground [&_p]:leading-relaxed",e),
...t})}var zk={};ra(zk,{Avatar:()=>g$,AvatarBadge:()=>b$,AvatarFallback:()=>x$,AvatarGroup:()=>y$,AvatarGroupCount:()=>w$,AvatarImage:()=>v$});var hu=ie(Xe());function g$({className:e,size:t="default",...a}){return(0,hu.jsx)(Zc.Root,{"data-slot":"avatar","data-size":t,className:Ce("group/avatar relative flex size-8 shrink-0 overflow-hidden rounded-full select-none data-[size=lg]:s\
ize-10 data-[size=sm]:size-6",e),...a})}function v$({className:e,...t}){return(0,hu.jsx)(Zc.Image,{"data-slot":"avatar-image",className:Ce("aspect-square size-full",e),...t})}function x$({className:e,...t}){return(0,hu.jsx)(Zc.Fallback,{"da\
ta-slot":"avatar-fallback",className:Ce("flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs",e),...t})}function b$({className:e,...t}){return(0,hu.jsx)("span",{
"data-slot":"avatar-badge",className:Ce("absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background select-none","group-data-[size=sm]/avatar:size-2 group-da\
ta-[size=sm]/avatar:[&>svg]:hidden","group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2","group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",e),...t})}function y$({className:e,
...t}){return(0,hu.jsx)("div",{"data-slot":"avatar-group",className:Ce("group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",e),...t})}function w$({className:e,...t}){return(0,hu.jsx)("div",{"\
data-slot":"avatar-group-count",className:Ce("relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-\
[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",e),...t})}var Uk={};ra(Uk,{Toaster:()=>qk});var Re=ie(ot(),1),oP=ie(vi(),1);function k$(e){if(!e||typeof document>"u")return;let t=document.head||document.getElementsByTagName("head")[0],a=document.createElement("style");a.type="text/css",t.appendChild(a),a.styleSheet?a.styleSheet.cssText=
e:a.appendChild(document.createTextNode(e))}var S$=e=>{switch(e){case"success":return I$;case"info":return A$;case"warning":return T$;case"error":return R$;default:return null}},C$=Array(12).fill(0),L$=({visible:e,className:t})=>Re.default.
createElement("div",{className:["sonner-loading-wrapper",t].filter(Boolean).join(" "),"data-visible":e},Re.default.createElement("div",{className:"sonner-spinner"},C$.map((a,o)=>Re.default.createElement("div",{className:"sonner-loading-bar",
key:`spinner-bar-${o}`})))),I$=Re.default.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor",height:"20",width:"20","aria-hidden":"true"},Re.default.createElement("path",{fillRule:"evenodd",d:"M1\
0 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",clipRule:"evenodd"})),T$=Re.default.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",
viewBox:"0 0 24 24",fill:"currentColor",height:"20",width:"20","aria-hidden":"true"},Re.default.createElement("path",{fillRule:"evenodd",d:"M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5\
-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",clipRule:"evenodd"})),A$=Re.default.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 \
20 20",fill:"currentColor",height:"20",width:"20","aria-hidden":"true"},Re.default.createElement("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-\
.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",clipRule:"evenodd"})),R$=Re.default.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"cu\
rrentColor",height:"20",width:"20","aria-hidden":"true"},Re.default.createElement("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000\
 2z",clipRule:"evenodd"})),_$=Re.default.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","ar\
ia-hidden":"true"},Re.default.createElement("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),Re.default.createElement("line",{x1:"6",y1:"6",x2:"18",y2:"18"})),E$=()=>{let[e,t]=Re.default.useState(document.hidden);return Re.default.useEffect(()=>{let a=()=>{
t(document.hidden)};return document.addEventListener("visibilitychange",a),()=>document.removeEventListener("visibilitychange",a)},[]),e},D$=1,M$=100,eP=e=>{var t;return typeof e?.id=="number"||(e==null||(t=e.id)==null?void 0:t.length)>0?e.
id:D$++},Fk=class{constructor(){this.subscribe=t=>(this.subscribers.push(t),this.getActiveToasts().forEach(a=>t(a)),()=>{let a=this.subscribers.indexOf(t);this.subscribers.splice(a,1)}),this.publish=t=>{this.subscribers.forEach(a=>a(t))},this.
addToast=t=>{this.publish(t),this.toasts=[...this.toasts,t],this.trimHistory()},this.trimHistory=()=>{let t=this.toasts.length-M$;t<=0||(this.toasts=this.toasts.filter(a=>t>0&&this.dismissedToasts.has(a.id)?(this.dismissedToasts.delete(a.id),
t--,!1):!0))},this.create=t=>{let{message:a,...o}=t,r=eP(t),n=this.pendingDismissals.get(r);n!==void 0&&(cancelAnimationFrame(n),this.pendingDismissals.delete(r),this.dismissedToasts.delete(r));let i=this.dismissedToasts.has(r),c=t.dismissible===
void 0?!0:t.dismissible;return i&&(this.dismissedToasts.delete(r),this.toasts=this.toasts.filter(m=>m.id!==r)),(i?void 0:this.toasts.find(m=>m.id===r))?this.toasts=this.toasts.map(m=>m.id===r?(this.publish({...m,...t,id:r,title:a}),{...m,...t,
id:r,dismissible:c,title:a}):m):this.addToast({title:a,...o,dismissible:c,id:r}),r},this.dismiss=t=>{if(t==null)return this.getActiveToasts().forEach(o=>{this.dismissedToasts.add(o.id),this.subscribers.forEach(r=>r({id:o.id,dismiss:!0}))}),
t;this.dismissedToasts.add(t);let a=this.pendingDismissals.get(t);return a!==void 0&&cancelAnimationFrame(a),this.pendingDismissals.set(t,requestAnimationFrame(()=>{this.pendingDismissals.delete(t),this.subscribers.forEach(o=>o({id:t,dismiss:!0}))})),
t},this.message=(t,a)=>this.create({...a,message:t,type:void 0}),this.error=(t,a)=>this.create({...a,message:t,type:"error"}),this.success=(t,a)=>this.create({...a,type:"success",message:t}),this.info=(t,a)=>this.create({...a,type:"info",message:t}),
this.warning=(t,a)=>this.create({...a,type:"warning",message:t}),this.loading=(t,a)=>this.create({...a,type:"loading",message:t}),this.promise=(t,a)=>{if(!a)return;let o;a.loading!==void 0&&(o=this.create({...a,promise:t,type:"loading",message:a.
loading,description:typeof a.description!="function"?a.description:void 0}));let r=Promise.resolve(t instanceof Function?t():t),n=o!==void 0,i,c=r.then(async m=>{if(i=["resolve",m],Re.default.isValidElement(m))n=!1,this.create({id:o,type:"d\
efault",message:m});else if(O$(m)&&!m.ok){n=!1;let b=typeof a.error=="function"?await a.error(`HTTP error! status: ${m.status}`):a.error,w=typeof a.description=="function"?await a.description(`HTTP error! status: ${m.status}`):a.description,
O=typeof b=="object"&&!Re.default.isValidElement(b)?b:{message:b};this.create({id:o,type:"error",description:w,...O})}else if(m instanceof Error){n=!1;let b=typeof a.error=="function"?await a.error(m):a.error,w=typeof a.description=="functi\
on"?await a.description(m):a.description,O=typeof b=="object"&&!Re.default.isValidElement(b)?b:{message:b};this.create({id:o,type:"error",description:w,...O})}else if(a.success!==void 0){n=!1;let b=typeof a.success=="function"?await a.success(
m):a.success,w=typeof a.description=="function"?await a.description(m):a.description,O=typeof b=="object"&&!Re.default.isValidElement(b)?b:{message:b};this.create({id:o,type:"success",description:w,...O})}}).catch(async m=>{if(i=["reject",m],
a.error!==void 0){n=!1;let k=typeof a.error=="function"?await a.error(m):a.error,b=typeof a.description=="function"?await a.description(m):a.description,S=typeof k=="object"&&!Re.default.isValidElement(k)?k:{message:k};this.create({id:o,type:"\
error",description:b,...S})}}).finally(()=>{n&&(this.dismiss(o),o=void 0),a.finally==null||a.finally.call(a)}),p=()=>new Promise((m,k)=>c.then(()=>i[0]==="reject"?k(i[1]):m(i[1])).catch(k));return typeof o!="string"&&typeof o!="number"?{unwrap:p}:
Object.assign(o,{unwrap:p})},this.custom=(t,a)=>{let o=eP(a);return this.create({...a,jsx:t(o),id:o,type:void 0}),o},this.getActiveToasts=()=>this.toasts.filter(t=>!this.dismissedToasts.has(t.id)),this.subscribers=[],this.toasts=[],this.dismissedToasts=
new Set,this.pendingDismissals=new Map}},vr=new Fk,P$=(e,t)=>vr.message(e,t),O$=e=>e&&typeof e=="object"&&"ok"in e&&typeof e.ok=="boolean"&&"status"in e&&typeof e.status=="number",N$=P$,B$=()=>vr.toasts,z$=()=>vr.getActiveToasts(),rP=Object.
assign(N$,{success:vr.success,info:vr.info,warning:vr.warning,error:vr.error,custom:vr.custom,message:vr.message,promise:vr.promise,dismiss:vr.dismiss,loading:vr.loading},{getHistory:B$,getToasts:z$});k$("[data-sonner-toaster][dir=ltr],html\
[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end\
:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-marg\
in-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,syst\
em-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);-\
-gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-ra\
dius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaste\
r][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=\
top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;tr\
ansform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1\
px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-s\
hadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(10\
0%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description\
]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon\
]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] \
[data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-\
left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}[data-sonner-toast][data-styled=true] [data-butto\
n]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;fon\
t-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toa\
st][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.0\
8)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-s\
tart);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--normal-text);background:var(--normal-bg);border:1px solid var(--normal-border);transform:var\
(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),\
0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toas\
t][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][\
data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][\
data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false\
]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-\
x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-\
sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift\
) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true\
][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[dat\
a-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{-webkit-user-select:none;user-select:none}[data-sonner-toast\
][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][dat\
a-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe\
-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(va\
r(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{f\
rom{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1\
}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][\
dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-so\
nner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile\
-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(1\
40, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);\
--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonne\
r-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 1\
2%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-\
border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358\
, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-so\
nner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);co\
lor:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][d\
ata-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:v\
ar(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-clos\
e-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-te\
xt)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size)\
;position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.s\
onner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001de\
g) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){\
animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) trans\
late(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animat\
ion-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translat\
e(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;tr\
ansform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:non\
e!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)\
}");function $g(e){return e.label!==void 0}var F$=3,q$="24px",U$="16px",tP=4e3,H$=356,V$=14,j$=45,G$=200;function cs(...e){return e.filter(Boolean).join(" ")}function $$(e){let[t,a]=e.split("-"),o=[];return t&&o.push(t),a&&o.push(a),o}var K$=e=>{
var t,a,o,r,n,i,c,p,m;let{invert:k,toast:b,unstyled:w,interacting:S,setHeights:O,visibleToasts:H,heights:B,index:L,toasts:T,expanded:E,removeToast:q,defaultRichColors:G,closeButton:Y,style:Q,cancelButtonStyle:X,actionButtonStyle:ne,className:de="",
descriptionClassName:Se="",duration:Ae,position:Ne,gap:De,expandByDefault:$e,classNames:xe,icons:ze,closeButtonAriaLabel:_e="Close toast"}=e,[Pe,le]=Re.default.useState(null),[tt,bt]=Re.default.useState(null),[Ft,Ye]=Re.default.useState(!1),
[Ee,me]=Re.default.useState(!1),[lt,It]=Re.default.useState(!1),[Fe,qe]=Re.default.useState(!1),[Tt,kt]=Re.default.useState(!1),[Ze,it]=Re.default.useState(0),[ft,or]=Re.default.useState(0),Eo=Re.default.useRef(b.duration||Ae||tP),Ur=Re.default.
useRef(null),Uo=Re.default.useRef(null),Ho=L===0,fs=L+1<=H,va=b.type,cn=va??"default",rr=b.dismissible!==!1,sl=b.className||"",ll=b.descriptionClassName||"",xr=Re.default.useMemo(()=>B.findIndex(st=>st.toastId===b.id)||0,[B,b.id]),fn=Re.default.
useMemo(()=>{var st;return(st=b.closeButton)!=null?st:Y},[b.closeButton,Y]),ds=Re.default.useMemo(()=>b.duration||Ae||tP,[b.duration,Ae]),On=Re.default.useRef(0),Hr=Re.default.useRef(0),Kt=Re.default.useRef(0),Vo=Re.default.useRef(null),[at,
br]=Ne.split("-"),il=Re.default.useMemo(()=>B.reduce((st,da,Ra)=>Ra>=xr?st:st+da.height,0),[B,xr]),ul=E$(),St=Re.default.useMemo(()=>{var st;return(st=e.swipeDirections)!=null?st:$$(Ne)},[e.swipeDirections,Ne]),cl=b.invert||k,ps=va==="loadi\
ng";Hr.current=Re.default.useMemo(()=>xr*De+il,[xr,il]),Re.default.useEffect(()=>{Eo.current=ds},[ds]),Re.default.useEffect(()=>{Ye(!0)},[]),Re.default.useEffect(()=>{let st=Uo.current;if(st){let da=st.getBoundingClientRect().height;return or(
da),O(Ra=>[{toastId:b.id,height:da,position:b.position},...Ra]),()=>O(Ra=>Ra.filter(Fa=>Fa.toastId!==b.id))}},[O,b.id]),Re.default.useLayoutEffect(()=>{if(!Ft)return;let st=Uo.current,da=st.style.height;st.style.height="auto";let Ra=st.getBoundingClientRect().
height;st.style.height=da,or(Ra),O(Fa=>Fa.find(xa=>xa.toastId===b.id)?Fa.map(xa=>xa.toastId===b.id?{...xa,height:Ra}:xa):[{toastId:b.id,height:Ra,position:b.position},...Fa])},[Ft,b.title,b.description,O,b.id,b.jsx,b.action,b.cancel]);let jo=Re.default.
useCallback(()=>{me(!0),it(Hr.current),O(st=>st.filter(da=>da.toastId!==b.id)),setTimeout(()=>{q(b)},G$)},[b,q,O,Hr]);Re.default.useEffect(()=>{if(b.promise&&va==="loading"||b.duration===1/0||b.type==="loading")return;let st;return E||S||ul?
(()=>{if(Kt.current<On.current){let Fa=new Date().getTime()-On.current;Eo.current=Eo.current-Fa}Kt.current=new Date().getTime()})():Eo.current!==1/0&&(On.current=new Date().getTime(),st=setTimeout(()=>{b.onAutoClose==null||b.onAutoClose.call(
b,b),jo()},Eo.current)),()=>clearTimeout(st)},[E,S,b,va,ul,jo]),Re.default.useEffect(()=>{b.delete&&(jo(),b.onDismiss==null||b.onDismiss.call(b,b))},[jo,b.delete]);function ms(){var st;if(ze?.loading){var da;return Re.default.createElement(
"div",{className:cs(xe?.loader,b==null||(da=b.classNames)==null?void 0:da.loader,"sonner-loader"),"data-visible":va==="loading"},ze.loading)}return Re.default.createElement(L$,{className:cs(xe?.loader,b==null||(st=b.classNames)==null?void 0:
st.loader),visible:va==="loading"})}let pi=b.icon||ze?.[va]||S$(va);var hs,gs;return Re.default.createElement("li",{tabIndex:0,ref:Uo,className:cs(de,sl,xe?.toast,b==null||(t=b.classNames)==null?void 0:t.toast,xe?.[cn],b==null||(a=b.classNames)==
null?void 0:a[cn]),"data-sonner-toast":"","data-rich-colors":(hs=b.richColors)!=null?hs:G,"data-styled":!(b.jsx||b.unstyled||w),"data-mounted":Ft,"data-promise":!!b.promise,"data-swiped":Tt,"data-removed":Ee,"data-visible":fs,"data-y-positi\
on":at,"data-x-position":br,"data-index":L,"data-front":Ho,"data-swiping":lt,"data-dismissible":rr,"data-type":va,"data-invert":cl,"data-swipe-out":Fe,"data-swipe-direction":tt,"data-expanded":!!(E||$e&&Ft),"data-testid":b.testId,style:{"--\
index":L,"--toasts-before":L,"--z-index":T.length-L,"--offset":`${Ee?Ze:Hr.current}px`,"--initial-height":$e?"auto":`${ft}px`,...Q,...b.style},onDragEnd:()=>{It(!1),le(null),Vo.current=null},onPointerDown:st=>{st.button!==2&&(ps||!rr||(Ur.current=
new Date,it(Hr.current),st.target.setPointerCapture(st.pointerId),st.target.tagName!=="BUTTON"&&(It(!0),Vo.current={x:st.clientX,y:st.clientY})))},onPointerUp:()=>{var st,da,Ra;if(Fe||!rr)return;Vo.current=null;let Fa=Number(((st=Uo.current)==
null?void 0:st.style.getPropertyValue("--swipe-amount-x").replace("px",""))||0),dn=Number(((da=Uo.current)==null?void 0:da.style.getPropertyValue("--swipe-amount-y").replace("px",""))||0),xa=new Date().getTime()-((Ra=Ur.current)==null?void 0:
Ra.getTime()),$a=Pe==="x"?Fa:dn,yt=Math.abs($a)/xa;if((Pe==="x"?St.includes(Fa>0?"right":"left"):St.includes(dn>0?"bottom":"top"))&&(Math.abs($a)>=j$||yt>.11)){it(Hr.current),b.onDismiss==null||b.onDismiss.call(b,b),bt(Pe==="x"?Fa>0?"right":
"left":dn>0?"down":"up"),jo(),qe(!0);return}else{var we,Ue;(we=Uo.current)==null||we.style.setProperty("--swipe-amount-x","0px"),(Ue=Uo.current)==null||Ue.style.setProperty("--swipe-amount-y","0px")}kt(!1),It(!1),le(null)},onPointerMove:st=>{
var da,Ra,Fa;if(!Vo.current||!rr||((da=window.getSelection())==null?void 0:da.toString().length)>0)return;let xa=st.clientY-Vo.current.y,$a=st.clientX-Vo.current.x;!Pe&&(Math.abs($a)>1||Math.abs(xa)>1)&&le(Math.abs($a)>Math.abs(xa)?"x":"y");
let yt={x:0,y:0},pn=we=>1/(1.5+Math.abs(we)/20);if(Pe==="y"){if(St.includes("top")||St.includes("bottom"))if(St.includes("top")&&xa<0||St.includes("bottom")&&xa>0)yt.y=xa;else{let we=xa*pn(xa);yt.y=Math.abs(we)<Math.abs(xa)?we:xa}}else if(Pe===
"x"&&(St.includes("left")||St.includes("right")))if(St.includes("left")&&$a<0||St.includes("right")&&$a>0)yt.x=$a;else{let we=$a*pn($a);yt.x=Math.abs(we)<Math.abs($a)?we:$a}(Math.abs(yt.x)>0||Math.abs(yt.y)>0)&&kt(!0),(Ra=Uo.current)==null||
Ra.style.setProperty("--swipe-amount-x",`${yt.x}px`),(Fa=Uo.current)==null||Fa.style.setProperty("--swipe-amount-y",`${yt.y}px`)}},fn&&!b.jsx&&va!=="loading"?Re.default.createElement("button",{"aria-label":_e,"data-disabled":ps,"data-close-\
button":!0,onClick:ps||!rr?()=>{}:()=>{jo(),b.onDismiss==null||b.onDismiss.call(b,b)},className:cs(xe?.closeButton,b==null||(o=b.classNames)==null?void 0:o.closeButton)},(gs=ze?.close)!=null?gs:_$):null,(va||b.icon||b.promise)&&b.icon!==null&&
(ze?.[va]!==null||b.icon)?Re.default.createElement("div",{"data-icon":"",className:cs(xe?.icon,b==null||(r=b.classNames)==null?void 0:r.icon)},va==="loading"?b.icon||ms():b.promise?ms():null,va!=="loading"?pi:null):null,Re.default.createElement(
"div",{"data-content":"",className:cs(xe?.content,b==null||(n=b.classNames)==null?void 0:n.content)},Re.default.createElement("div",{"data-title":"",className:cs(xe?.title,b==null||(i=b.classNames)==null?void 0:i.title)},b.jsx?b.jsx:typeof b.
title=="function"?b.title():b.title),b.description?Re.default.createElement("div",{"data-description":"",className:cs(Se,ll,xe?.description,b==null||(c=b.classNames)==null?void 0:c.description)},typeof b.description=="function"?b.description():
b.description):null),Re.default.isValidElement(b.cancel)?b.cancel:b.cancel&&$g(b.cancel)?Re.default.createElement("button",{"data-button":!0,"data-cancel":!0,style:b.cancelButtonStyle||X,onClick:st=>{$g(b.cancel)&&rr&&(b.cancel.onClick==null||
b.cancel.onClick.call(b.cancel,st),jo())},className:cs(xe?.cancelButton,b==null||(p=b.classNames)==null?void 0:p.cancelButton)},b.cancel.label):null,Re.default.isValidElement(b.action)?b.action:b.action&&$g(b.action)?Re.default.createElement(
"button",{"data-button":!0,"data-action":!0,style:b.actionButtonStyle||ne,onClick:st=>{$g(b.action)&&(b.action.onClick==null||b.action.onClick.call(b.action,st),!st.defaultPrevented&&jo())},className:cs(xe?.actionButton,b==null||(m=b.classNames)==
null?void 0:m.actionButton)},b.action.label):null)};function aP(){if(typeof window>"u"||typeof document>"u")return"ltr";let e=document.documentElement.getAttribute("dir");return e==="auto"||!e?window.getComputedStyle(document.documentElement).
direction:e}function X$(e,t){let a={};return[e,t].forEach((o,r)=>{let n=r===1,i=n?"--mobile-offset":"--offset",c=n?U$:q$;function p(m){["top","right","bottom","left"].forEach(k=>{a[`${i}-${k}`]=typeof m=="number"?`${m}px`:m})}typeof o=="num\
ber"||typeof o=="string"?p(o):typeof o=="object"?["top","right","bottom","left"].forEach(m=>{o[m]===void 0?a[`${i}-${m}`]=c:a[`${i}-${m}`]=typeof o[m]=="number"?`${o[m]}px`:o[m]}):p(c)}),a}var nP=Re.default.forwardRef(function(t,a){let{id:o,invert:r,position:n="bottom-right",hotkey:i=["altKey","KeyT"],expand:c,closeButton:p,className:m,offset:k,mobileOffset:b,theme:w="light",richColors:S,duration:O,style:H,visibleToasts:B=F$,
toastOptions:L,dir:T=aP(),gap:E=V$,icons:q,customAriaLabel:G,containerAriaLabel:Y="Notifications"}=t,[Q,X]=Re.default.useState([]),ne=Re.default.useMemo(()=>o?Q.filter(Ye=>Ye.toasterId===o):Q.filter(Ye=>!Ye.toasterId),[Q,o]),de=Re.default.useMemo(
()=>Array.from(new Set([n].concat(ne.filter(Ye=>Ye.position).map(Ye=>Ye.position)))),[ne,n]),[Se,Ae]=Re.default.useState([]),[Ne,De]=Re.default.useState(!1),[$e,xe]=Re.default.useState(!1),[ze,_e]=Re.default.useState(w!=="system"?w:typeof window<
"u"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),Pe=Re.default.useRef(null),le=i.join("+").replace(/Key/g,"").replace(/Digit/g,""),tt=Re.default.useRef(null),bt=Re.default.useRef(!1),Ft=Re.default.
useCallback(Ye=>{X(Ee=>{var me;return(me=Ee.find(lt=>lt.id===Ye.id))!=null&&me.delete||vr.dismiss(Ye.id),Ee.filter(({id:lt})=>lt!==Ye.id)})},[]);return Re.default.useEffect(()=>vr.subscribe(Ye=>{if(Ye.dismiss){requestAnimationFrame(()=>{X(Ee=>Ee.
map(me=>me.id===Ye.id?{...me,delete:!0}:me))});return}setTimeout(()=>{oP.default.flushSync(()=>{X(Ee=>{let me=Ee.findIndex(lt=>lt.id===Ye.id);return me!==-1?[...Ee.slice(0,me),{...Ee[me],...Ye},...Ee.slice(me+1)]:[Ye,...Ee]})})})}),[]),Re.default.
useEffect(()=>{if(w!=="system"){_e(w);return}if(w==="system"&&(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?_e("dark"):_e("light")),typeof window>"u")return;let Ye=window.matchMedia("(prefers-color-scheme: da\
rk)");try{Ye.addEventListener("change",({matches:Ee})=>{_e(Ee?"dark":"light")})}catch{Ye.addListener(({matches:me})=>{try{_e(me?"dark":"light")}catch(lt){console.error(lt)}})}},[w]),Re.default.useEffect(()=>{Q.length<=1&&De(!1)},[Q]),Re.default.
useEffect(()=>{let Ye=Ee=>{var me;if(i.length>0&&i.every(Fe=>Ee[Fe]||Ee.code===Fe)){var It;De(!0),(It=Pe.current)==null||It.focus()}Ee.code==="Escape"&&(document.activeElement===Pe.current||(me=Pe.current)!=null&&me.contains(document.activeElement))&&
De(!1)};return document.addEventListener("keydown",Ye),()=>document.removeEventListener("keydown",Ye)},[i]),Re.default.useEffect(()=>{if(Pe.current)return()=>{tt.current&&(tt.current.focus({preventScroll:!0}),tt.current=null,bt.current=!1)}},
[Pe.current]),Re.default.createElement("section",{ref:a,"aria-label":G??`${Y} ${le}`,tabIndex:-1,"aria-live":"polite","aria-relevant":"additions text","aria-atomic":"false",suppressHydrationWarning:!0,"data-react-aria-top-layer":!0},de.map(
(Ye,Ee)=>{var me;let[lt,It]=Ye.split("-");return ne.length?Re.default.createElement("ol",{key:Ye,dir:T==="auto"?aP():T,tabIndex:-1,ref:Pe,className:m,"data-sonner-toaster":!0,"data-sonner-theme":ze,"data-y-position":lt,"data-x-position":It,
style:{"--front-toast-height":`${((me=Se[0])==null?void 0:me.height)||0}px`,"--width":`${H$}px`,"--gap":`${E}px`,...H,...X$(k,b)},onBlur:Fe=>{bt.current&&!Fe.currentTarget.contains(Fe.relatedTarget)&&(bt.current=!1,tt.current&&(tt.current.focus(
{preventScroll:!0}),tt.current=null))},onFocus:Fe=>{Fe.target instanceof HTMLElement&&Fe.target.dataset.dismissible==="false"||bt.current||(bt.current=!0,tt.current=Fe.relatedTarget)},onMouseEnter:()=>De(!0),onMouseMove:()=>De(!0),onMouseLeave:()=>{
$e||De(!1)},onDragEnd:()=>De(!1),onPointerDown:Fe=>{Fe.target instanceof HTMLElement&&Fe.target.dataset.dismissible==="false"||xe(!0)},onPointerUp:()=>xe(!1)},ne.filter(Fe=>!Fe.position&&Ee===0||Fe.position===Ye).map((Fe,qe)=>{var Tt,kt;return Re.default.
createElement(K$,{key:Fe.id,icons:q,index:qe,toast:Fe,defaultRichColors:S,duration:(Tt=L?.duration)!=null?Tt:O,className:L?.className,descriptionClassName:L?.descriptionClassName,invert:r,visibleToasts:B,closeButton:(kt=L?.closeButton)!=null?
kt:p,interacting:$e,position:Ye,style:L?.style,unstyled:L?.unstyled,classNames:L?.classNames,cancelButtonStyle:L?.cancelButtonStyle,actionButtonStyle:L?.actionButtonStyle,closeButtonAriaLabel:L?.closeButtonAriaLabel,removeToast:Ft,toasts:ne.
filter(Ze=>Ze.position==Fe.position),heights:Se.filter(Ze=>Ze.position==Fe.position),setHeights:Ae,expandByDefault:c,gap:E,expanded:Ne,swipeDirections:t.swipeDirections})})):null}))});var gu=ie(Xe()),qk=({...e})=>(0,gu.jsx)(nP,{theme:"light",className:"toaster group",icons:{success:(0,gu.jsx)(ls,{className:"size-4"}),info:(0,gu.jsx)(mu,{className:"size-4"}),warning:(0,gu.jsx)(qr,{className:"size-4"}),error:(0,gu.jsx)(fi,
{className:"size-4"}),loading:(0,gu.jsx)(ci,{className:"size-4 animate-spin"})},style:{"--normal-bg":"var(--popover)","--normal-text":"var(--popover-foreground)","--normal-border":"var(--border)","--border-radius":"var(--radius)"},...e});var sP=`/* The Tailwind CSS v4 input of the shadcn adapter. entry.jsx puts it in a <style type="text/tailwindcss">,
   and the Tailwind browser compiler in the runtime compiles it with the classes of the page.

   Theme: shadcn/ui new-york-v4, neutral, light only. MIT licence, shadcn.
   The variables come from https://ui.shadcn.com/r/styles/new-york-v4/theme-neutral.json and the
   @theme inline block from https://ui.shadcn.com/docs/installation/manual .

   The page shell has its own Tailwind v3 CSS for the spec area. This file must not change it:
   - No Tailwind v4 preflight. The v3 preflight of the shell resets the elements already.
   - The utilities are unlayered and inside @scope. They apply in the prototype and in the layers that
     Radix adds to the body. They do not apply in the page tools ([data-chrome]) or the page toast.
     Unlayered, because the v3 preflight is unlayered: it wins over each layered rule (button background, borders).
   - The base styles of shadcn apply inside .proto-frame and inside the layers on the body only.
   - Not here: tw-animate-css (animate-in, fade-in-0, zoom-in-95 do nothing) and shadcn/tailwind.css. */

@import "tailwindcss/theme.css" layer(theme);

@custom-variant dark (&:is(.dark *));

:root {
  --radius: 0.625rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) * 0.6);
  --radius-md: calc(var(--radius) * 0.8);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) * 1.4);
  --radius-2xl: calc(var(--radius) * 1.8);
  --radius-3xl: calc(var(--radius) * 2.2);
  --radius-4xl: calc(var(--radius) * 2.6);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

/* The base of shadcn ("*: border-border outline-ring/50", "body: bg-background text-foreground"),
   in the frame of the prototype. The body of the page keeps the colours of the shell.
   The font size of the shell body is 13px. A shadcn page has 16px, so the frame sets it again. */
@scope (.proto-frame) {
  :scope {
    @apply bg-background text-foreground;
    font-size: 1rem;
  }
  * {
    @apply border-border outline-ring/50;
  }
}

/* The same base in the layers that Radix adds to the body: dialogs, sheets, menus, select lists. */
@scope (body) to (#pageRoot, [data-chrome], #pageToast) {
  :scope > * {
    @apply text-foreground;
    font-size: 1rem;
  }
  * {
    @apply border-border outline-ring/50;
  }
}

/* The utilities: in the prototype and in the layers on the body. Not in the page tools. */
@scope (body) to ([data-chrome], #pageToast) {
  /* The v3 CSS of the shell has the class -translate-x-1/2 too, and it moves with "transform".
     Tailwind v4 moves with "translate". Without this rule, the element moves two times. */
  .-translate-x-1\\/2 {
    transform: none;
  }
  @tailwind utilities;
}
`;var sf=ie(Xe()),uP={Plus:Xp,Pencil:$p,Trash2:di,MoreHorizontal:is,Search:Zp,X:nl,Check:Mn,ArrowLeft:_p,ChevronRight:rl,ChevronDown:si,Filter:ii,Download:Bp,Upload:tm,RefreshCw:Wp,Settings:Jp,House:ui,User:am,Users:om,Eye:Fp,Send:Qp,Save:Yp,
Info:mu,TriangleAlert:qr,CircleCheck:ls,CircleX:li,Calendar:Mp,FileText:qp,Folder:Up,Bell:Dp,LogOut:Hp,Menu:jp,Copy:Np,ExternalLink:zp,CircleHelp:Pn,Mail:Vp,Phone:Kp,Star:em,Paperclip:Gp,ArrowUpDown:Ep};function Y$({children:e}){return(0,sf.jsxs)(
sf.Fragment,{children:[e,(0,sf.jsx)(qk,{position:"bottom-center"})]})}function Z$(){let e=Array.prototype.filter.call(document.querySelectorAll("style"),a=>a.textContent.indexOf("[data-sonner-toaster]")>=0),t=()=>{e.forEach(o=>o.removeAttribute(
"data-shell"));let a=document.getElementById("meerkatShadcnTheme");a||(a=document.createElement("style"),a.id="meerkatShadcnTheme",a.type="text/tailwindcss",document.head.appendChild(a)),a.textContent=sP,Promise.resolve().then(()=>ie(iP()))};
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t()}var cP={modules:{"@/components/ui/button":wk,"@/components/ui/badge":kk,"@/components/ui/card":Sk,"@/components/ui/input":Ck,"@/components/ui/labe\
l":Lk,"@/components/ui/select":Tk,"@/components/ui/table":Ak,"@/components/ui/dialog":Rk,"@/components/ui/dropdown-menu":_k,"@/components/ui/tabs":Ek,"@/components/ui/textarea":Dk,"@/components/ui/checkbox":Mk,"@/components/ui/separator":Pk,
"@/components/ui/breadcrumb":Ok,"@/components/ui/sheet":Nk,"@/components/ui/alert":Bk,"@/components/ui/avatar":zk,"@/components/ui/sonner":Uk,"lucide-react":uP},Root:Y$,extraScope:{cn:Ce,toast:rP,icons:uP},init:Z$};var{modules:pP,Root:Q$,extraScope:J$,init:fP}=cP,lf={React:Vk,...Vk};delete lf.default;for(let[e,t]of Object.entries(pP))for(let[a,o]of Object.entries(t)){if(a==="default"||a==="__esModule")continue;if(lf[a]===void 0){lf[a]=o;continue}let r=e.
replace(/^@/,"").replace(/[^A-Za-z0-9]+/g,"_");lf[r+"_"+a]=o}Object.assign(lf,J$||{});window.MeerkatRuntime={React:Vk,createRoot:dP.createRoot,transform:I_,Root:Q$,modules:pP,scope:lf,adapter:"shadcn",builtFrom:"adapter shadcn: radix-ui@1.8\
.1, class-variance-authority@0.7.1, clsx@2.1.1, tailwind-merge@3.7.2, lucide-react@1.84.0, sonner@2.0.8, @tailwindcss/browser@4.3.5, built 2026-12-01"};fP&&fP();})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.mjs:
  (**
   * @license lucide-react v1.84.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
