(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[55682,(a,b,c)=>{c._=function(a){return a&&a.__esModule?a:{default:a}}},47167,(a,b,c)=>{var d,e;b.exports=(null==(d=a.g.process)?void 0:d.env)&&"object"==typeof(null==(e=a.g.process)?void 0:e.env)?a.g.process:a.r(35451)},72383,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={ErrorBoundary:function(){return p},ErrorBoundaryHandler:function(){return o}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(90809),g=a.r(43476),h=f._(a.r(71645)),i=a.r(90373),j=a.r(65713);a.r(78377);let k=a.r(12354),l=a.r(82604),m=a.r(8372),n="u">typeof window&&(0,l.isBot)(window.navigator.userAgent);class o extends h.default.Component{static{this.contextType=m.AppRouterContext}constructor(a){super(a),this.reset=()=>{this.setState({error:null})},this.retry=()=>{(0,h.startTransition)(()=>{this.context?.refresh(),this.reset()})},this.state={error:null,previousPathname:this.props.pathname}}static getDerivedStateFromError(a){if((0,j.isNextRouterError)(a))throw a;return{error:{thrownValue:a}}}static getDerivedStateFromProps(a,b){let{error:c}=b;return a.pathname!==b.previousPathname&&b.error?{error:null,previousPathname:a.pathname}:{error:b.error,previousPathname:a.pathname}}render(){if(this.state.error&&!n){let a=this.state.error.thrownValue;return(0,k.handleISRError)({error:a}),(0,g.jsxs)(g.Fragment,{children:[this.props.errorStyles,this.props.errorScripts,(0,g.jsx)(this.props.errorComponent,{error:a,reset:this.reset,retry:this.retry})]})}return this.props.children}}function p({errorComponent:a,errorStyles:b,errorScripts:c,children:d}){let e=(0,i.useUntrackedPathname)();return a?(0,g.jsx)(o,{pathname:e,errorComponent:a,errorStyles:b,errorScripts:c,children:d}):(0,g.jsx)(g.Fragment,{children:d})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},79854,(a,b,c)=>{function d(){throw Error("`forbidden()` is experimental and only allowed to be enabled when `experimental.authInterrupts` is enabled.")}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"forbidden",{enumerable:!0,get:function(){return d}}),a.r(54394).HTTP_ERROR_FALLBACK_ERROR_CODE,("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},12354,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"handleISRError",{enumerable:!0,get:function(){return e}});let d=a.r(1425);function e({error:a}){if(!d.workUnitAsyncStorage)return;let b=d.workUnitAsyncStorage.getStore();switch(b?.type){case"prerender":case"prerender-client":case"prerender-legacy":throw a&&console.error(a),a;case"request":case"prerender-runtime":case"validation-client":case"cache":case"private-cache":case"unstable-cache":case"build-time-generator":case void 0:return}}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},54394,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={HTTPAccessErrorStatus:function(){return f},HTTP_ERROR_FALLBACK_ERROR_CODE:function(){return h},getAccessFallbackErrorTypeByStatus:function(){return k},getAccessFallbackHTTPStatus:function(){return j},isHTTPAccessFallbackError:function(){return i}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f={NOT_FOUND:404,FORBIDDEN:403,UNAUTHORIZED:401},g=new Set(Object.values(f)),h="NEXT_HTTP_ERROR_FALLBACK";function i(a){if("object"!=typeof a||null===a||!("digest"in a)||"string"!=typeof a.digest)return!1;let[b,c]=a.digest.split(";");return b===h&&g.has(Number(c))}function j(a){return Number(a.digest.split(";")[1])}function k(a){switch(a){case 401:return"unauthorized";case 403:return"forbidden";case 404:return"not-found";default:return}}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},65713,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"isNextRouterError",{enumerable:!0,get:function(){return f}});let d=a.r(54394),e=a.r(68391);function f(a){return(0,e.isRedirectError)(a)||(0,d.isHTTPAccessFallbackError)(a)}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},78377,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={handleHardNavError:function(){return g},useNavFailureHandler:function(){return h}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});a.r(71645);let f=a.r(51191);function g(a){return"u">typeof window&&!!window.next.__pendingUrl&&(0,f.createHrefFromUrl)(new URL(window.location.href))!==(0,f.createHrefFromUrl)(window.next.__pendingUrl)&&(console.error("Error occurred during navigation, falling back to hard navigation",a),window.location.href=window.next.__pendingUrl.toString(),!0)}function h(){}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},14502,(a,b,c)=>{let d,e;Object.defineProperty(c,"__esModule",{value:!0});var f={useDynamicRouteParams:function(){return d},useDynamicSearchParams:function(){return e}};for(var g in f)Object.defineProperty(c,g,{enumerable:!0,get:f[g]});("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},90373,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"useUntrackedPathname",{enumerable:!0,get:function(){return g}});let d=a.r(71645),e=a.r(61994),f=a.r(1425);function g(){return!function(){if("u"<typeof window){let a=f.workUnitAsyncStorage.getStore();if(!a)return!1;switch(a.type){case"prerender":case"prerender-client":case"validation-client":let b=a.fallbackRouteParams;return!!b&&b.size>0}}return!1}()?(0,d.useContext)(e.PathnameContext):null}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},76562,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={ReadonlyURLSearchParams:function(){return h.ReadonlyURLSearchParams},RedirectType:function(){return m.RedirectType},ServerInsertedHTMLContext:function(){return k.ServerInsertedHTMLContext},forbidden:function(){return m.forbidden},notFound:function(){return m.notFound},permanentRedirect:function(){return m.permanentRedirect},redirect:function(){return m.redirect},unauthorized:function(){return m.unauthorized},unstable_isUnrecognizedActionError:function(){return l.unstable_isUnrecognizedActionError},unstable_rethrow:function(){return m.unstable_rethrow},useParams:function(){return t},usePathname:function(){return r},useRouter:function(){return s},useSearchParams:function(){return q},useSelectedLayoutSegment:function(){return v},useSelectedLayoutSegments:function(){return u},useServerInsertedHTML:function(){return k.useServerInsertedHTML}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(90809)._(a.r(71645)),g=a.r(8372),h=a.r(61994),i=a.r(13258),j=a.r(14502),k=a.r(13957),l=a.r(92838),m=a.r(92805),{instrumentParamsForClientValidation:n,instrumentSearchParamsForClientValidation:o,expectCompleteParamsInClientValidation:p}={};function q(){j.useDynamicSearchParams?.("useSearchParams()");let a=(0,f.useContext)(h.SearchParamsContext);return(0,f.useMemo)(()=>a?new h.ReadonlyURLSearchParams(a):null,[a])}function r(){return j.useDynamicRouteParams?.("usePathname()"),(0,f.useContext)(h.PathnameContext)}function s(){let a=(0,f.useContext)(g.AppRouterContext);if(null===a)throw Error("invariant expected app router to be mounted");let b=(0,f.useContext)(g.LayoutRouterContext),c=b?.parentRenderTree.data.bfcacheId??0;return(0,f.useMemo)(()=>({back:a.back,forward:a.forward,refresh:a.refresh,hmrRefresh:a.hmrRefresh,push:a.push,replace:a.replace,prefetch:a.prefetch,experimental_gesturePush:a.experimental_gesturePush,experimental_prepare:a.experimental_prepare,bfcacheId:"_b_"+c+"_"}),[a,c])}function t(){return j.useDynamicRouteParams?.("useParams()"),(0,f.useContext)(h.PathParamsContext)}function u(a="children"){j.useDynamicRouteParams?.("useSelectedLayoutSegments()");let b=(0,f.useContext)(g.LayoutRouterContext);return b?(0,i.getSelectedLayoutSegmentPath)(b.parentTree,a):null}function v(a="children"){j.useDynamicRouteParams?.("useSelectedLayoutSegment()"),(0,f.useContext)(h.NavigationPromisesContext);let b=u(a);return(0,i.computeSelectedLayoutSegment)(b,a)}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},92805,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={ReadonlyURLSearchParams:function(){return f.ReadonlyURLSearchParams},RedirectType:function(){return m},forbidden:function(){return i.forbidden},notFound:function(){return h.notFound},permanentRedirect:function(){return g.permanentRedirect},redirect:function(){return g.redirect},unauthorized:function(){return j.unauthorized},unstable_isUnrecognizedActionError:function(){return l},unstable_rethrow:function(){return k.unstable_rethrow}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(3680),g=a.r(24063),h=a.r(22783),i=a.r(79854),j=a.r(22683),k=a.r(15507);function l(){throw Error("`unstable_isUnrecognizedActionError` can only be used on the client.")}let m={push:"push",replace:"replace"};("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},22783,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"notFound",{enumerable:!0,get:function(){return f}});let d=a.r(54394),e=`${d.HTTP_ERROR_FALLBACK_ERROR_CODE};404`;function f(){let a=Error(e);throw a.digest=e,a}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},3680,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"ReadonlyURLSearchParams",{enumerable:!0,get:function(){return e}});class d extends Error{constructor(){super("Method unavailable on `ReadonlyURLSearchParams`. Read more: https://nextjs.org/docs/app/api-reference/functions/use-search-params#updating-searchparams")}}class e extends URLSearchParams{append(){throw new d}delete(){throw new d}set(){throw new d}sort(){throw new d}}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},58442,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={RedirectBoundary:function(){return n},RedirectErrorBoundary:function(){return m}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(90809),g=a.r(43476),h=f._(a.r(71645)),i=a.r(76562),j=a.r(24063),k=a.r(68391);function l({redirect:a,reset:b,redirectType:c}){let d=(0,i.useRouter)();return(0,h.useEffect)(()=>{h.default.startTransition(()=>{"push"===c?d.push(a,{}):d.replace(a,{}),b()})},[a,c,b,d]),null}class m extends h.default.Component{constructor(a){super(a),this.state={redirect:null,redirectType:null}}static getDerivedStateFromError(a){if((0,k.isRedirectError)(a)){let b=(0,j.getURLFromRedirectError)(a),c=(0,j.getRedirectTypeFromError)(a);return"handled"in a?{redirect:null,redirectType:null}:{redirect:b,redirectType:c}}throw a}render(){let{redirect:a,redirectType:b}=this.state;return null!==a&&null!==b?(0,g.jsx)(l,{redirect:a,redirectType:b,reset:()=>this.setState({redirect:null})}):this.props.children}}function n({children:a}){let b=(0,i.useRouter)();return(0,g.jsx)(m,{router:b,children:a})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},70725,(a,b,c)=>{function d(a){return Array.isArray(a)?`${a[0]}|${a[1]}|${a[2]}`:a}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"createRouterCacheKey",{enumerable:!0,get:function(){return d}}),("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},27828,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={createHeadKey:function(){return g},createSegmentKey:function(){return f.createRouterCacheKey}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(70725);function g(a){let b=[a.value],c=a.parent;for(;null!==c;){let a=c.value;"string"==typeof a&&b.push(a),c=c.parent}return JSON.stringify(b)}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},1425,(a,b,c)=>{let d,e,f;Object.defineProperty(c,"__esModule",{value:!0});var g={actionAsyncStorage:function(){return d},workAsyncStorage:function(){return e},workUnitAsyncStorage:function(){return f}};for(var h in g)Object.defineProperty(c,h,{enumerable:!0,get:g[h]});("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},22683,(a,b,c)=>{function d(){throw Error("`unauthorized()` is experimental and only allowed to be used when `experimental.authInterrupts` is enabled.")}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"unauthorized",{enumerable:!0,get:function(){return d}}),a.r(54394).HTTP_ERROR_FALLBACK_ERROR_CODE,("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},1244,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"unresolvedThenable",{enumerable:!0,get:function(){return d}});let d={then:()=>{}};("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},15507,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"unstable_rethrow",{enumerable:!0,get:function(){return function a(b){if((0,e.isNextRouterError)(b)||(0,d.isBailoutToCSRError)(b))throw b;b instanceof Error&&"cause"in b&&a(b.cause)}}});let d=a.r(32061),e=a.r(65713);("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},45689,(a,b,c)=>{var d=Symbol.for("react.transitional.element");function e(a,b,c){var e=null;if(void 0!==c&&(e=""+c),void 0!==b.key&&(e=""+b.key),"key"in b)for(var f in c={},b)"key"!==f&&(c[f]=b[f]);else c=b;return{$$typeof:d,type:a,key:e,ref:void 0!==(b=c.ref)?b:null,props:c}}c.Fragment=Symbol.for("react.fragment"),c.jsx=e,c.jsxs=e},50740,(a,b,c)=>{var d=a.i(47167),e=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),g=Symbol.for("react.fragment"),h=Symbol.for("react.strict_mode"),i=Symbol.for("react.profiler"),j=Symbol.for("react.consumer"),k=Symbol.for("react.context"),l=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),n=Symbol.for("react.memo"),o=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),q=Symbol.for("react.view_transition"),r=Symbol.iterator,s={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},t=Object.assign,u={};function v(a,b,c){this.props=a,this.context=b,this.refs=u,this.updater=c||s}function w(){}function x(a,b,c){this.props=a,this.context=b,this.refs=u,this.updater=c||s}v.prototype.isReactComponent={},v.prototype.setState=function(a,b){if("object"!=typeof a&&"function"!=typeof a&&null!=a)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,b,"setState")},v.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")},w.prototype=v.prototype;var y=x.prototype=new w;y.constructor=x,t(y,v.prototype),y.isPureReactComponent=!0;var z=Array.isArray;function A(){}var B={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function D(a,b,c){var d=c.ref;return{$$typeof:e,type:a,key:b,ref:void 0!==d?d:null,props:c}}function E(a){return"object"==typeof a&&null!==a&&a.$$typeof===e}var F=/\/+/g;function G(a,b){var c,d;return"object"==typeof a&&null!==a&&null!=a.key?(c=""+a.key,d={"=":"=0",":":"=2"},"$"+c.replace(/[=:]/g,function(a){return d[a]})):b.toString(36)}function H(a,b,c){if(null==a)return a;var d=[],g=0;return!function a(b,c,d,g,h){var i,j,k,l=typeof b;("undefined"===l||"boolean"===l)&&(b=null);var m=!1;if(null===b)m=!0;else switch(l){case"bigint":case"string":case"number":m=!0;break;case"object":switch(b.$$typeof){case e:case f:m=!0;break;case o:return a((m=b._init)(b._payload),c,d,g,h)}}if(m)return h=h(b),m=""===g?"."+G(b,0):g,z(h)?(d="",null!=m&&(d=m.replace(F,"$&/")+"/"),a(h,c,d,"",function(a){return a})):null!=h&&(E(h)&&(i=h,j=d+(null==h.key||b&&b.key===h.key?"":(""+h.key).replace(F,"$&/")+"/")+m,h=D(i.type,j,i.props)),c.push(h)),1;m=0;var n=""===g?".":g+":";if(z(b))for(var p=0;p<b.length;p++)l=n+G(g=b[p],p),m+=a(g,c,d,l,h);else if("function"==typeof(p=null===(k=b)||"object"!=typeof k?null:"function"==typeof(k=r&&k[r]||k["@@iterator"])?k:null))for(b=p.call(b),p=0;!(g=b.next()).done;)l=n+G(g=g.value,p++),m+=a(g,c,d,l,h);else if("object"===l){if("function"==typeof b.then)return a(function(a){switch(a.status){case"fulfilled":return a.value;case"rejected":throw a.reason;default:switch("string"==typeof a.status?a.then(A,A):(a.status="pending",a.then(function(b){"pending"===a.status&&(a.status="fulfilled",a.value=b)},function(b){"pending"===a.status&&(a.status="rejected",a.reason=b)})),a.status){case"fulfilled":return a.value;case"rejected":throw a.reason}}throw a}(b),c,d,g,h);throw Error("Objects are not valid as a React child (found: "+("[object Object]"===(c=String(b))?"object with keys {"+Object.keys(b).join(", ")+"}":c)+"). If you meant to render a collection of children, use an array instead.")}return m}(a,d,"","",function(a){return b.call(c,a,g++)}),d}function I(a){if(-1===a._status){var b=(0,a._result)();b.then(function(c){(0===a._status||-1===a._status)&&(a._status=1,a._result=c,void 0===b.status&&(b.status="fulfilled",b.value=c))},function(c){(0===a._status||-1===a._status)&&(a._status=2,a._result=c,void 0===b.status&&(b.status="rejected",b.reason=c))}),-1===a._status&&(a._status=0,a._result=b)}if(1===a._status)return a._result.default;throw a._result}var J="function"==typeof reportError?reportError:function(a){if("object"==typeof window&&"function"==typeof window.ErrorEvent){var b=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:"object"==typeof a&&null!==a&&"string"==typeof a.message?String(a.message):String(a),error:a});if(!window.dispatchEvent(b))return}else if("object"==typeof d.default&&"function"==typeof d.default.emit)return void d.default.emit("uncaughtException",a);console.error(a)};function K(a){var b=B.T,c={};c.types=null!==b?b.types:null,B.T=c;try{var d=a(),e=B.S;null!==e&&e(c,d),"object"==typeof d&&null!==d&&"function"==typeof d.then&&d.then(A,J)}catch(a){J(a)}finally{null!==b&&null!==c.types&&(b.types=c.types),B.T=b}}function L(a){var b=B.T;if(null!==b){var c=b.types;null===c?b.types=[a]:-1===c.indexOf(a)&&c.push(a)}else K(L.bind(null,a))}c.Activity=p,c.Children={map:H,forEach:function(a,b,c){H(a,function(){b.apply(this,arguments)},c)},count:function(a){var b=0;return H(a,function(){b++}),b},toArray:function(a){return H(a,function(a){return a})||[]},only:function(a){if(!E(a))throw Error("React.Children.only expected to receive a single React element child.");return a}},c.Component=v,c.Fragment=g,c.Profiler=i,c.PureComponent=x,c.StrictMode=h,c.Suspense=m,c.ViewTransition=q,c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,c.__COMPILER_RUNTIME={__proto__:null,c:function(a){return B.H.useMemoCache(a)}},c.addTransitionType=L,c.cache=function(a){return function(){return a.apply(null,arguments)}},c.cacheSignal=function(){return null},c.cloneElement=function(a,b,c){if(null==a)throw Error("The argument must be a React element, but you passed "+a+".");var d=t({},a.props),e=a.key;if(null!=b)for(f in void 0!==b.key&&(e=""+b.key),b)C.call(b,f)&&"key"!==f&&"__self"!==f&&"__source"!==f&&("ref"!==f||void 0!==b.ref)&&(d[f]=b[f]);var f=arguments.length-2;if(1===f)d.children=c;else if(1<f){for(var g=Array(f),h=0;h<f;h++)g[h]=arguments[h+2];d.children=g}return D(a.type,e,d)},c.createContext=function(a){return(a={$$typeof:k,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null}).Provider=a,a.Consumer={$$typeof:j,_context:a},a},c.createElement=function(a,b,c){var d,e={},f=null;if(null!=b)for(d in void 0!==b.key&&(f=""+b.key),b)C.call(b,d)&&"key"!==d&&"__self"!==d&&"__source"!==d&&(e[d]=b[d]);var g=arguments.length-2;if(1===g)e.children=c;else if(1<g){for(var h=Array(g),i=0;i<g;i++)h[i]=arguments[i+2];e.children=h}if(a&&a.defaultProps)for(d in g=a.defaultProps)void 0===e[d]&&(e[d]=g[d]);return D(a,f,e)},c.createRef=function(){return{current:null}},c.forwardRef=function(a){return{$$typeof:l,render:a}},c.isValidElement=E,c.lazy=function(a){return{$$typeof:o,_payload:{_status:-1,_result:a},_init:I}},c.memo=function(a,b){return{$$typeof:n,type:a,compare:void 0===b?null:b}},c.startTransition=K,c.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},c.use=function(a){return B.H.use(a)},c.useActionState=function(a,b,c){return B.H.useActionState(a,b,c)},c.useCallback=function(a,b){return B.H.useCallback(a,b)},c.useContext=function(a){return B.H.useContext(a)},c.useDebugValue=function(){},c.useDeferredValue=function(a,b){return B.H.useDeferredValue(a,b)},c.useEffect=function(a,b){return B.H.useEffect(a,b)},c.useEffectEvent=function(a){return B.H.useEffectEvent(a)},c.useId=function(){return B.H.useId()},c.useImperativeHandle=function(a,b,c){return B.H.useImperativeHandle(a,b,c)},c.useInsertionEffect=function(a,b){return B.H.useInsertionEffect(a,b)},c.useLayoutEffect=function(a,b){return B.H.useLayoutEffect(a,b)},c.useMemo=function(a,b){return B.H.useMemo(a,b)},c.useOptimistic=function(a,b){return B.H.useOptimistic(a,b)},c.useReducer=function(a,b,c){return B.H.useReducer(a,b,c)},c.useRef=function(a){return B.H.useRef(a)},c.useState=function(a){return B.H.useState(a)},c.useSyncExternalStore=function(a,b,c){return B.H.useSyncExternalStore(a,b,c)},c.useTransition=function(){return B.H.useTransition()},c.version="19.3.0-canary-89d7b2b4-20261123"},71645,(a,b,c)=>{b.exports=a.r(50740)},43476,(a,b,c)=>{b.exports=a.r(45689)},97367,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={MetadataBoundary:function(){return h},OutletBoundary:function(){return j},RootLayoutBoundary:function(){return k},ViewportBoundary:function(){return i}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(54839),g={[f.METADATA_BOUNDARY_NAME]:function({children:a}){return a},[f.VIEWPORT_BOUNDARY_NAME]:function({children:a}){return a},[f.OUTLET_BOUNDARY_NAME]:function({children:a}){return a},[f.ROOT_LAYOUT_BOUNDARY_NAME]:function({children:a}){return a}},h=g[f.METADATA_BOUNDARY_NAME.slice(0)],i=g[f.VIEWPORT_BOUNDARY_NAME.slice(0)],j=g[f.OUTLET_BOUNDARY_NAME.slice(0)],k=g[f.ROOT_LAYOUT_BOUNDARY_NAME.slice(0)]},54839,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={METADATA_BOUNDARY_NAME:function(){return f},OUTLET_BOUNDARY_NAME:function(){return h},ROOT_LAYOUT_BOUNDARY_NAME:function(){return i},VIEWPORT_BOUNDARY_NAME:function(){return g}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f="__next_metadata_boundary__",g="__next_viewport_boundary__",h="__next_outlet_boundary__",i="__next_root_layout_boundary__"},61994,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={NavigationPromisesContext:function(){return k},PathParamsContext:function(){return j},PathnameContext:function(){return i},ReadonlyURLSearchParams:function(){return g.ReadonlyURLSearchParams},SearchParamsContext:function(){return h},createDevToolsInstrumentedPromise:function(){return l}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(71645),g=a.r(3680),h=(0,f.createContext)(null),i=(0,f.createContext)(null),j=(0,f.createContext)(null),k=(0,f.createContext)(null);function l(a,b){let c=Promise.resolve(b);return c.status="fulfilled",c.value=b,c.displayName=`${a} (SSR)`,c}},32061,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={BailoutToCSRError:function(){return g},isBailoutToCSRError:function(){return h}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f="BAILOUT_TO_CLIENT_SIDE_RENDERING";class g extends Error{constructor(a){super(`Bail out to client-side rendering: ${a}`),this.reason=a,this.digest=f}}function h(a){return"object"==typeof a&&null!==a&&"digest"in a&&a.digest===f}},13957,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={ServerInsertedHTMLContext:function(){return g},useServerInsertedHTML:function(){return h}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(90809)._(a.r(71645)),g=f.default.createContext(null);function h(a){let b=(0,f.useContext)(g);b&&b(a)}}]})(),35451,(a,b,c)=>{var d={156:function(a){var b,c,d,e=a.exports={};function f(){throw Error("setTimeout has not been defined")}function g(){throw Error("clearTimeout has not been defined")}try{b="function"==typeof setTimeout?setTimeout:f}catch(a){b=f}try{c="function"==typeof clearTimeout?clearTimeout:g}catch(a){c=g}function h(a){if(b===setTimeout)return setTimeout(a,0);if((b===f||!b)&&setTimeout)return b=setTimeout,setTimeout(a,0);try{return b(a,0)}catch(c){try{return b.call(null,a,0)}catch(c){return b.call(this,a,0)}}}var i=[],j=!1,k=-1;function l(){j&&d&&(j=!1,d.length?i=d.concat(i):k=-1,i.length&&m())}function m(){if(!j){var a=h(l);j=!0;for(var b=i.length;b;){for(d=i,i=[];++k<b;)d&&d[k].run();k=-1,b=i.length}d=null,j=!1,function(a){if(c===clearTimeout)return clearTimeout(a);if((c===g||!c)&&clearTimeout)return c=clearTimeout,clearTimeout(a);try{c(a)}catch(b){try{return c.call(null,a)}catch(b){return c.call(this,a)}}}(a)}}function n(a,b){this.fun=a,this.array=b}function o(){}e.nextTick=function(a){var b=Array(arguments.length-1);if(arguments.length>1)for(var c=1;c<arguments.length;c++)b[c-1]=arguments[c];i.push(new n(a,b)),1!==i.length||j||h(m)},n.prototype.run=function(){this.fun.apply(null,this.array)},e.title="browser",e.browser=!0,e.env={},e.argv=[],e.version="",e.versions={},e.on=o,e.addListener=o,e.once=o,e.off=o,e.removeListener=o,e.removeAllListeners=o,e.emit=o,e.prependListener=o,e.prependOnceListener=o,e.listeners=function(a){return[]},e.binding=function(a){throw Error("process.binding is not supported")},e.cwd=function(){return"/"},e.chdir=function(a){throw Error("process.chdir is not supported")},e.umask=function(){return 0}}},e={};function f(a){var b=e[a];if(void 0!==b)return b.exports;var c=e[a]={exports:{}},g=!0;try{d[a](c,c.exports,f),g=!1}finally{g&&delete e[a]}return c.exports}f.ab="/ROOT/node_modules/next/dist/compiled/process/",b.exports=f(156)}]);
/* --- rafada page additions --- */
/* Rafada page additions: payment strip, fleet photos, features collage.
   Appended after the app chunk so it runs on every page; the work itself waits
   for load and is idempotent, so it survives a client re-render. */
(function () {
  var BASE = "/-rafada-transfer-site";
  var DATA = {"ar": {"pay": {"title": "طرق الدفع المتاحة", "note": "الدفع يُرتّب مع فريق الحجز عند تأكيد الرحلة، ولا يُخصم أي مبلغ عبر الموقع.", "wallet": "المحفظة"}, "points": ["دعم سعودي 24/7", "بوابات للمنطقة المركزية", "خصوصية عالية وفخامة", "خبراء المسارات والمدن", "الفرق في التجربة من أول دقيقة وصول", "تخصص في نقل المعتمرين", "استقبال احترافي", "سيارات واسعة وكبيرة", "راحة طوال الرحلة"], "photos": {"airport": "صالة الوصول في مطار جدة", "medina": "المسجد النبوي في المدينة المنورة", "haram": "المسجد الحرام في مكة المكرمة"}}, "bn": {"pay": {"title": "গ্রহণযোগ্য পেমেন্ট পদ্ধতি", "note": "যাত্রা নিশ্চিত হওয়ার পর আমাদের বুকিং টিমের সঙ্গে পেমেন্টের ব্যবস্থা হয়। এই সাইটে কোনো কার্ড থেকে টাকা কাটা হয় না।", "wallet": "ওয়ালেট"}, "points": ["২৪/৭ সৌদি সাপোর্ট", "কেন্দ্রীয় এলাকার গেট অ্যাক্সেস", "উচ্চ গোপনীয়তা, প্রিমিয়াম সেবা", "রুট ও শহরের বিশেষজ্ঞ", "প্রথম মিনিট থেকেই পার্থক্য", "উমরাহ যাত্রী পরিবহনে বিশেষজ্ঞ", "পেশাদার অভ্যর্থনা", "প্রশস্ত ও বড় গাড়ি", "পুরো যাত্রায় আরাম"], "photos": {"airport": "জেদ্দা বিমানবন্দরের আগমন হল", "medina": "মদিনার মসজিদে নববী", "haram": "মক্কার মসজিদুল হারাম"}}, "de": {"pay": {"title": "Akzeptierte Zahlungsmethoden", "note": "Die Zahlung wird nach Bestätigung der Fahrt mit unserem Buchungsteam abgestimmt. Auf dieser Seite wird keine Karte belastet.", "wallet": "Wallet"}, "points": ["Saudi-Support rund um die Uhr", "Zugang zu den Toren des zentralen Gebiets", "Hohe Privatsphäre, Premium-Service", "Experten für Routen und Städte", "Ein Unterschied ab der ersten Minute", "Spezialisten für Pilgertransport", "Professioneller Empfang", "Geräumige, große Fahrzeuge", "Komfort während der gesamten Fahrt"], "photos": {"airport": "Ankunftshalle des Flughafens Dschidda", "medina": "Die Prophetenmoschee in Medina", "haram": "Die Große Moschee in Mekka"}}, "en": {"pay": {"title": "Accepted payment methods", "note": "Payment is arranged with our booking team once your trip is confirmed. No card is charged on this site.", "wallet": "Wallet"}, "points": ["Saudi support, 24/7", "Gate access to the central area", "High privacy, premium service", "Experts in routes and cities", "A difference you feel from the first minute", "Specialists in Umrah pilgrim transport", "Professional meet and greet", "Spacious, large vehicles", "Comfort throughout the trip"], "photos": {"airport": "Arrivals hall at Jeddah airport", "medina": "The Prophet's Mosque in Madinah", "haram": "The Grand Mosque in Makkah"}}, "es": {"pay": {"title": "Métodos de pago aceptados", "note": "El pago se acuerda con nuestro equipo de reservas cuando el viaje queda confirmado. En este sitio no se cobra ninguna tarjeta.", "wallet": "Monedero"}, "points": ["Soporte saudí 24/7", "Acceso a las puertas de la zona central", "Alta privacidad, servicio premium", "Expertos en rutas y ciudades", "Una diferencia desde el primer minuto", "Especialistas en transporte de peregrinos", "Recepción profesional", "Vehículos amplios y grandes", "Confort durante todo el viaje"], "photos": {"airport": "Sala de llegadas del aeropuerto de Yeda", "medina": "La Mezquita del Profeta en Medina", "haram": "La Gran Mezquita de La Meca"}}, "fa": {"pay": {"title": "روش‌های پرداخت موجود", "note": "پرداخت پس از تأیید سفر با تیم رزرو هماهنگ می‌شود. در این سایت مبلغی از کارت شما کسر نمی‌شود.", "wallet": "کیف پول"}, "points": ["پشتیبانی سعودی ۲۴/۷", "مجوز ورود به محدوده مرکزی", "حفظ حریم خصوصی و خدمات لوکس", "متخصص مسیرها و شهرها", "تفاوتی که از دقیقه اول حس می‌شود", "تخصص در جابه‌جایی زائران عمره", "استقبال حرفه‌ای", "خودروهای جادار و بزرگ", "آسایش در تمام سفر"], "photos": {"airport": "سالن ورود فرودگاه جده", "medina": "مسجد النبی در مدینه", "haram": "مسجد الحرام در مکه"}}, "fil": {"pay": {"title": "Mga tinatanggap na paraan ng pagbabayad", "note": "Inaayos ang bayad kasama ang aming booking team kapag nakumpirma na ang biyahe. Walang card na sisingilin sa site na ito.", "wallet": "Wallet"}, "points": ["Saudi support, 24/7", "Access sa gate ng central area", "Mataas na privacy, premium na serbisyo", "Dalubhasa sa ruta at lungsod", "Ramdam ang pagkakaiba mula sa unang minuto", "Espesyalista sa transport ng mga pilgrim ng Umrah", "Propesyonal na pagsalubong", "Maluluwag at malalaking sasakyan", "Kaginhawahan sa buong biyahe"], "photos": {"airport": "Arrivals hall ng Jeddah airport", "medina": "Mosque of the Prophet sa Madinah", "haram": "Grand Mosque sa Makkah"}}, "fr": {"pay": {"title": "Moyens de paiement acceptés", "note": "Le paiement est organisé avec notre équipe de réservation une fois le trajet confirmé. Aucune carte n'est débitée sur ce site.", "wallet": "Portefeuille"}, "points": ["Assistance saoudienne 24/7", "Accès aux portes de la zone centrale", "Confidentialité élevée, service premium", "Experts des itinéraires et des villes", "Une différence dès la première minute", "Spécialistes du transport des pèlerins", "Accueil professionnel", "Véhicules spacieux et grands", "Confort tout au long du trajet"], "photos": {"airport": "Hall d'arrivée de l'aéroport de Djeddah", "medina": "La mosquée du Prophète à Médine", "haram": "La Grande Mosquée de La Mecque"}}, "hi": {"pay": {"title": "स्वीकार्य भुगतान विधियाँ", "note": "यात्रा की पुष्टि के बाद भुगतान हमारी बुकिंग टीम के साथ तय किया जाता है। इस साइट पर किसी कार्ड से भुगतान नहीं लिया जाता।", "wallet": "वॉलेट"}, "points": ["24/7 सऊदी सहायता", "केंद्रीय क्षेत्र के गेट तक पहुँच", "उच्च गोपनीयता, प्रीमियम सेवा", "मार्गों और शहरों के विशेषज्ञ", "पहले मिनट से महसूस होने वाला फ़र्क", "उमरा यात्रियों के परिवहन में विशेषज्ञ", "पेशेवर स्वागत", "चौड़े और बड़े वाहन", "पूरी यात्रा में आराम"], "photos": {"airport": "जेद्दा हवाई अड्डे का आगमन हॉल", "medina": "मदीना में मस्जिद-ए-नबवी", "haram": "मक्का में मस्जिद-उल-हरम"}}, "id": {"pay": {"title": "Metode pembayaran yang tersedia", "note": "Pembayaran diatur bersama tim pemesanan setelah perjalanan dikonfirmasi. Tidak ada kartu yang ditagih di situs ini.", "wallet": "Dompet digital"}, "points": ["Dukungan Saudi 24/7", "Akses gerbang ke area pusat", "Privasi tinggi, layanan premium", "Ahli rute dan kota", "Perbedaan yang terasa sejak menit pertama", "Spesialis transportasi jamaah umrah", "Penyambutan profesional", "Kendaraan luas dan besar", "Nyaman sepanjang perjalanan"], "photos": {"airport": "Aula kedatangan Bandara Jeddah", "medina": "Masjid Nabawi di Madinah", "haram": "Masjidil Haram di Makkah"}}, "ms": {"pay": {"title": "Kaedah pembayaran tersedia", "note": "Pembayaran diuruskan bersama pasukan tempahan selepas perjalanan disahkan. Tiada kad dicaj di laman ini.", "wallet": "Dompet"}, "points": ["Sokongan Saudi 24/7", "Akses pintu masuk ke kawasan pusat", "Privasi tinggi, perkhidmatan premium", "Pakar laluan dan bandar", "Perbezaan yang terasa dari minit pertama", "Pakar pengangkutan jemaah umrah", "Sambutan profesional", "Kenderaan luas dan besar", "Selesa sepanjang perjalanan"], "photos": {"airport": "Dewan ketibaan Lapangan Terbang Jeddah", "medina": "Masjid Nabawi di Madinah", "haram": "Masjidil Haram di Makkah"}}, "ne": {"pay": {"title": "उपलब्ध भुक्तानी विधिहरू", "note": "यात्रा पुष्टि भएपछि हाम्रो बुकिङ टोलीसँग भुक्तानी मिलाइन्छ। यस साइटमा कुनै कार्डबाट रकम कटौती हुँदैन।", "wallet": "वालेट"}, "points": ["२४/७ साउदी सहयोग", "केन्द्रीय क्षेत्रका गेटमा पहुँच", "उच्च गोपनीयता, प्रिमियम सेवा", "मार्ग र सहरका विज्ञ", "पहिलो मिनेटदेखि नै फरक", "उमरा तीर्थयात्री ढुवानीमा विशेषज्ञ", "व्यावसायिक स्वागत", "फराकिला र ठूला सवारी", "यात्राभर आराम"], "photos": {"airport": "जेद्दा विमानस्थलको आगमन हल", "medina": "मदिनाको मस्जिद नबवी", "haram": "मक्काको मस्जिदुल हराम"}}, "ru": {"pay": {"title": "Способы оплаты", "note": "Оплата согласуется с нашей службой бронирования после подтверждения поездки. На сайте карта не списывается.", "wallet": "Кошелёк"}, "points": ["Поддержка из Саудовской Аравии 24/7", "Пропуска к воротам центрального района", "Высокая приватность, премиальный сервис", "Эксперты по маршрутам и городам", "Разница ощущается с первой минуты", "Специалисты по перевозке паломников", "Профессиональная встреча", "Просторные большие автомобили", "Комфорт на протяжении всей поездки"], "photos": {"airport": "Зал прилёта аэропорта Джидды", "medina": "Мечеть Пророка в Медине", "haram": "Заповедная мечеть в Мекке"}}, "tr": {"pay": {"title": "Kabul edilen ödeme yöntemleri", "note": "Ödeme, yolculuğunuz onaylandıktan sonra rezervasyon ekibimizle birlikte düzenlenir. Bu sitede kartınızdan ödeme alınmaz.", "wallet": "Cüzdan"}, "points": ["7/24 Suudi destek", "Merkez bölgeye geçiş izni", "Yüksek gizlilik, premium hizmet", "Güzergâh ve şehir uzmanı", "İlk dakikadan hissettiğiniz fark", "Umre yolcusu taşımada uzman", "Profesyonel karşılama", "Geniş ve büyük araçlar", "Yol boyunca konfor"], "photos": {"airport": "Cidde Havalimanı gelen yolcu salonu", "medina": "Medine'deki Mescid-i Nebevi", "haram": "Mekke'deki Mescid-i Haram"}}, "ur": {"pay": {"title": "ادائیگی کے دستیاب طریقے", "note": "سفر کی تصدیق کے بعد ادائیگی ہماری بکنگ ٹیم کے ساتھ طے کی جاتی ہے۔ اس ویب سائٹ پر کوئی رقم نہیں کٹتی۔", "wallet": "والٹ"}, "points": ["سعودی سپورٹ 24/7", "مرکزی علاقے کے لیے گیٹ پرمٹ", "مکمل رازداری اور پرتعیش سروس", "راستوں اور شہروں کے ماہر", "پہلے ہی لمحے سے فرق محسوس ہوتا ہے", "عمرہ زائرین کی منتقلی میں مہارت", "پیشہ ورانہ استقبال", "کشادہ اور بڑی گاڑیاں", "پورے سفر میں سکون"], "photos": {"airport": "جدہ ایئرپورٹ کا آمدنی ہال", "medina": "مسجد نبوی، مدینہ منورہ", "haram": "مسجد حرام، مکہ مکرمہ"}}, "zh": {"pay": {"title": "支持的付款方式", "note": "行程确认后，付款事宜由我们的预订团队安排。本站不会向任何银行卡扣款。", "wallet": "钱包"}, "points": ["沙特本地团队 24/7 支持", "中心区域大门通行", "高度私密，尊享服务", "熟悉路线与城市", "从抵达第一分钟就不同", "专注朝觐者接送", "专业接机", "宽敞大型车辆", "全程舒适"], "photos": {"airport": "吉达机场到达大厅", "medina": "麦地那先知清真寺", "haram": "麦加大清真寺"}}};

  var MARKS = [
    ["wallet", "wallet"],
    ["tamara", "Tamara"],
    ["tabby", "tabby"],
    ["applepay", "Apple Pay"],
    ["stcpay", "STC Pay"],
    ["paypal", "PayPal"],
    ["visa", "VISA"],
    ["mastercard", "MasterCard"],
    ["mada", "mada"]
  ];

  function t(locale) {
    return DATA[locale] || DATA.ar;
  }

  function checkSvg() {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("fill", "none");
    s.setAttribute("stroke", "currentColor");
    s.setAttribute("stroke-width", "2.2");
    s.setAttribute("stroke-linecap", "round");
    s.setAttribute("stroke-linejoin", "round");
    s.setAttribute("aria-hidden", "true");
    var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", "M4 12.5 9 17.5 20 6.5");
    s.appendChild(p);
    return s;
  }

  function buildPayments(locale) {
    var dict = t(locale);
    var section = document.createElement("section");
    section.id = "payments";
    section.className = "rf-pay-section";
    section.setAttribute("data-rf", "payments");

    var card = document.createElement("div");
    card.className = "rf-pay-card";

    var head = document.createElement("div");
    head.className = "rf-pay-head";
    var h2 = document.createElement("h2");
    h2.className = "rf-pay-title";
    h2.textContent = dict.pay.title;
    var note = document.createElement("p");
    note.className = "rf-pay-note";
    note.textContent = dict.pay.note;
    head.appendChild(h2);
    head.appendChild(note);

    var list = document.createElement("ul");
    list.className = "rf-pay-list";
    MARKS.forEach(function (mark) {
      var li = document.createElement("li");
      li.className = "rf-pay-item";
      var img = document.createElement("img");
      img.src = BASE + "/media/pay/" + mark[0] + ".png";
      img.alt = mark[0] === "wallet" ? dict.pay.wallet : mark[1];
      img.loading = "lazy";
      img.decoding = "async";
      li.appendChild(img);
      list.appendChild(li);
    });

    card.appendChild(head);
    card.appendChild(list);
    section.appendChild(card);
    return section;
  }

  function buildFeatures(locale) {
    var section = document.getElementById("features");
    if (!section) return;
    var container = section.querySelector(".container-page");
    if (!container || container.querySelector("[data-rf='features']")) return;

    var heading = container.firstElementChild;
    var grid = container.lastElementChild;
    if (!heading || !grid || heading === grid) return;

    var dict = t(locale);
    var wrap = document.createElement("div");
    wrap.className = "rf-feat";
    wrap.setAttribute("data-rf", "features");

    var col = document.createElement("div");
    col.appendChild(heading);

    var ticks = document.createElement("ul");
    ticks.className = "rf-ticks";
    dict.points.forEach(function (point) {
      var li = document.createElement("li");
      var tick = document.createElement("span");
      tick.className = "rf-tick";
      tick.setAttribute("aria-hidden", "true");
      tick.appendChild(checkSvg());
      li.appendChild(tick);
      var text = document.createElement("span");
      text.textContent = point;
      li.appendChild(text);
      ticks.appendChild(li);
    });
    col.appendChild(ticks);

    var collage = document.createElement("div");
    collage.className = "rf-collage";
    [
      ["airport", dict.photos.airport, "rf-wide"],
      ["medina", dict.photos.medina, "rf-small"],
      ["haram", dict.photos.haram, "rf-small"]
    ].forEach(function (item) {
      var box = document.createElement("div");
      box.className = item[2];
      var img = document.createElement("img");
      img.src = BASE + "/media/features/" + item[0] + ".webp";
      img.alt = item[1];
      img.width = 820;
      img.height = 486;
      img.loading = "lazy";
      img.decoding = "async";
      box.appendChild(img);
      collage.appendChild(box);
    });

    wrap.appendChild(col);
    wrap.appendChild(collage);
    container.replaceChild(wrap, grid);
  }

  /* ---- Rafada: sample reviews + image credits (post-hydration, idempotent) ---- */
  var REVIEWS = [
    { lang: "العربية", name: "ياسر · مطار جدة ← مكة", text: "الحجز خلص في دقيقتين على واتساب، والسائق كان مستني في صالة الوصول بلوحة عليها اسمي. الطريق لمكة أخد ساعة وربع، والعربية نظيفة والتكييف ممتاز." },
    { lang: "English", name: "Sarah · Makkah → Madinah", text: "Late-night transfer from Makkah to Madinah and the driver was ten minutes early. Smooth highway drive, spotless van, and the price was exactly the one quoted on the site." },
    { lang: "اردو", name: "عمران · عمرہ گروپ، جدہ", text: "ہم نو افراد کا عمرہ گروپ تھا اور سامان کے لیے کافی جگہ تھی۔ ڈرائیور نے ہر مقام پر پورا وقت دیا اور کوئی اضافی کرایہ نہیں لیا۔" },
    { lang: "Bahasa Indonesia", name: "Aisyah · Jeddah → Taif", text: "Perjalanan ke Taif lewat jalan pegunungan, sopirnya sabar dan tahu jalan alternatif saat macet. Mobil bersih, dingin, dan harga sesuai yang tertera di situs." },
    { lang: "Français", name: "Karim · Famille, Jeddah → Makkah", text: "Voyage en famille avec six valises : le chauffeur a tout installé dans le coffre sans supplément. Sièges confortables, conduite prudente, arrivée à l'heure." },
    { lang: "Türkçe", name: "Elif · VIP havalimanı karşılama, Jeddah", text: "VIP karşılama: uçuşumuz rötar yaptı, sürücü ek ücret almadan bekledi. Araç kapıda hazırdı, içinde soğuk su vardı." }
  ];

  var SUBS = {
    ar: "نماذج لآراء توضيحية بست لغات — تُستبدل بآراء العملاء الحقيقية بعد موافقتهم.",
    en: "Sample reviews in six languages — to be replaced with real customer reviews, with their permission.",
    ur: "چھ زبانوں میں نمونہ تاثرات — بعد میں گاہک کی اجازت سے اصل تاثرات سے بدلے جائیں گے۔",
    id: "Contoh ulasan dalam enam bahasa — akan diganti dengan ulasan pelanggan asli setelah izin mereka.",
    ms: "Contoh ulasan dalam enam bahasa — akan diganti dengan ulasan pelanggan sebenar dengan izin mereka.",
    tr: "Altı dilde örnek yorumlar — müşterinin izniyle gerçek yorumlarla değiştirilecektir.",
    bn: "ছয় ভাষায় নমুনা মতামত — অনুমতি নিয়ে প্রকৃত গ্রাহক মতামত দিয়ে প্রতিস্থাপিত হবে।",
    fr: "Avis d'exemple en six langues — à remplacer par de vrais avis clients, avec leur accord.",
    hi: "छह भाषाओं में नमूना समीक्षाएँ — अनुमति के साथ असली ग्राहक समीक्षाओं से बदली जाएँगी।",
    ru: "Примеры отзывов на шести языках — заменяются настоящими отзывами гостей с их согласия.",
    fa: "نمونه نظرها به شش زبان — با نظر واقعی مشتریان و با اجازه آنان جایگزین می‌شود.",
    fil: "Mga halimbawang review sa anim na wika — papalitan ng tunay na review ng bisita kapag may pahintulot.",
    ne: "छ भाषामा नमुना प्रतिक्रिया — ग्राहकको अनुमतिसहित वास्तविक प्रतिक्रियाले बदलिनेछ।",
    es: "Opiniones de ejemplo en seis idiomas — se sustituirán por opiniones reales con permiso del cliente.",
    de: "Beispielbewertungen in sechs Sprachen — werden mit Erlaubnis der Gäste durch echte Bewertungen ersetzt.",
    zh: "六种语言的示例评价 — 将在获得客人同意后替换为真实评价。"
  };

  var CREDITS = {
    ar: { title: "حقوق الصور", intro: "صور السيارات التالية من ويكيميديا كومنز، بترخيص CC BY-SA 4.0:" },
    en: { title: "Image credits", intro: "The following vehicle photos are from Wikimedia Commons, licensed CC BY-SA 4.0:" },
    ur: { title: "تصاویر کے حقوق", intro: "درج ذیل گاڑیوں کی تصاویر وکیمیڈیا کامنز سے ہیں، CC BY-SA 4.0 لائسنس کے تحت:" },
    id: { title: "Kredit gambar", intro: "Foto kendaraan berikut berasal dari Wikimedia Commons, lisensi CC BY-SA 4.0:" },
    ms: { title: "Kredit imej", intro: "Foto kenderaan berikut adalah dari Wikimedia Commons, lesen CC BY-SA 4.0:" },
    tr: { title: "Görsel kaynakları", intro: "Aşağıdaki araç fotoğrafları Wikimedia Commons'tan alınmıştır, CC BY-SA 4.0 lisansı:" },
    bn: { title: "ছবির স্বত্ব", intro: "নিচের গাড়ির ছবিগুলো উইকিমিডিয়া কমন্স থেকে, CC BY-SA 4.0 লাইসেন্সে:" },
    fr: { title: "Crédits photo", intro: "Les photos de véhicules ci-dessous proviennent de Wikimedia Commons, sous licence CC BY-SA 4.0 :" },
    hi: { title: "चित्र श्रेय", intro: "नीचे दी गई वाहन तस्वीरें विकिमीडिया कॉमन्स से हैं, CC BY-SA 4.0 लाइसेंस के अंतर्गत:" },
    ru: { title: "Источники фото", intro: "Фотографии автомобилей ниже — с Wikimedia Commons, лицензия CC BY-SA 4.0:" },
    fa: { title: "حقوق تصاویر", intro: "تصاویر خودروهای زیر از ویکی‌مدیا کامنز و با مجوز CC BY-SA 4.0 است:" },
    fil: { title: "Kredito sa larawan", intro: "Ang mga larawan ng sasakyan sa ibaba ay mula sa Wikimedia Commons, lisensiyang CC BY-SA 4.0:" },
    ne: { title: "तस्बिर श्रेय", intro: "तलका सवारीका तस्बिरहरू विकिमिडिया कमन्सबाट, CC BY-SA 4.0 इजाजतपत्र अन्तर्गत:" },
    es: { title: "Créditos de imagen", intro: "Las fotos de vehículos siguientes son de Wikimedia Commons, con licencia CC BY-SA 4.0:" },
    de: { title: "Bildnachweis", intro: "Die folgenden Fahrzeugfotos stammen von Wikimedia Commons, Lizenz CC BY-SA 4.0:" },
    zh: { title: "图片来源", intro: "以下车辆照片来自维基共享资源，采用 CC BY-SA 4.0 许可：" }
  };

  var CREDIT_ITEMS = [
    { label: "Mercedes-Benz E-Class", author: "Alexander-93", url: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W214_1X7A1841.jpg" },
    { label: "Toyota Coaster", author: "LN9267", url: "https://commons.wikimedia.org/wiki/File:DBAY75_DBTSL_6_15-04-2014.jpg" },
    { label: "Mercedes-Benz Tourismo", author: "Bene Riobó", url: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Tourismo_E_15_RHD_en_Norrk%C3%B6ping.jpg" }
  ];


  /* ---- Rafada: price-table corrections (post-hydration, idempotent) ---- */
  var ROW1 = {
    ar: "مطار جدة ← مكة (توصيل إلى الحرم)",
    en: "Jeddah Airport to Makkah (Haram drop-off)",
    ur: "جدہ ایئرپورٹ سے مکہ (حرم تک)",
    id: "Bandara Jeddah ke Makkah (antar ke Haram)",
    ms: "Lapangan Terbang Jeddah ke Makkah (hantar ke Haram)",
    tr: "Cidde Havalimanı – Mekke (Harem'e bırakış)",
    bn: "জেদ্দা বিমানবন্দর থেকে মক্কা (হারাম পর্যন্ত)",
    fr: "Aéroport de Djeddah – La Mecque (dépôt au Haram)",
    hi: "जेद्दा एयरपोर्ट से मक्का (हरम तक)",
    ru: "Аэропорт Джидды — Мекка (до Харама)",
    fa: "فرودگاه جده به مکه (تا حرم)",
    fil: "Jeddah Airport papuntang Makkah (hatid sa Haram)",
    ne: "जेद्दा एयरपोर्टदेखि मक्का (हरमसम्म)",
    es: "Aeropuerto de Yeda a La Meca (hasta el Haram)",
    de: "Flughafen Dschidda – Mekka (bis zum Haram)",
    zh: "吉达机场至麦加（送至禁寺）"
  };
  var OLD_ROW1 = {
    ar: "مطار جدة ← مكة", en: "Jeddah Airport to Makkah", ur: "جدہ ایئرپورٹ سے مکہ",
    id: "Bandara Jeddah ke Makkah", ms: "Lapangan Terbang Jeddah ke Makkah",
    tr: "Cidde Havalimanı – Mekke", bn: "জেদ্দা বিমানবন্দর থেকে মক্কা",
    fr: "Aéroport de Djeddah – La Mecque", hi: "जेद्दा एयरपोर्ट से मक्का",
    ru: "Аэропорт Джидды — Мекка", fa: "فرودگاه جده به مکه",
    fil: "Jeddah Airport papuntang Makkah", ne: "जेद्दा एयरपोर्टदेखि मक्का",
    es: "Aeropuerto de Yeda a La Meca", de: "Flughafen Dschidda – Mekka", zh: "吉达机场至麦加"
  };
  var TAIF_OLD = "238.01";
  var TAIF_NEW = "424.39";

  function buildPrices(locale) {
    var sec = document.getElementById("prices");
    if (!sec) return;
    var newLabel = ROW1[locale] || ROW1.ar;
    var oldLabel = OLD_ROW1[locale] || OLD_ROW1.ar;
    var table = sec.querySelector("table");
    if (table) {
      var rows = table.querySelectorAll("tbody tr");
      if (rows.length) {
        var th = rows[0].querySelector("th");
        if (th && th.textContent !== newLabel) th.textContent = newLabel;
        var last = rows[rows.length - 1];
        var num = last.querySelector("td span.nums");
        if (num && num.firstChild && num.firstChild.nodeType === 3 && num.firstChild.nodeValue.indexOf(TAIF_OLD) !== -1) {
          num.firstChild.nodeValue = num.firstChild.nodeValue.replace(TAIF_OLD, TAIF_NEW);
        }
      }
    }
    var opt = document.querySelector('select#route option[value="jeddah_makkah"]');
    if (opt && opt.textContent !== newLabel) opt.textContent = newLabel;
    /* keep the structured data in step with the visible table */
    var lds = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < lds.length; i++) {
      var t = lds[i].textContent;
      if (t.indexOf(TAIF_OLD) === -1 && t.indexOf(oldLabel) === -1) continue;
      lds[i].textContent = t.split(TAIF_OLD).join(TAIF_NEW).split(oldLabel).join(newLabel);
    }
  }

  function buildReviews(locale) {
    var section = document.getElementById("reviews");
    if (!section) return;
    var subText = SUBS[locale] || SUBS.ar;
    var subEl = section.querySelector("p.text-base.text-muted");
    if (subEl && subEl.textContent !== subText) subEl.textContent = subText;
    var track = section.querySelector('[aria-roledescription="carousel"]');
    if (!track) return;
    if (track.getAttribute("data-rf") === "reviews") return;
    if (!track.children.length) return;
    var tpl = track.children[0].cloneNode(true);
    var frag = document.createDocumentFragment();
    for (var i = 0; i < REVIEWS.length; i++) {
      var r = REVIEWS[i];
      var card = tpl.cloneNode(true);
      var bq = card.querySelector("blockquote");
      if (bq) bq.textContent = r.text;
      var fig = card.querySelector("figcaption");
      if (fig) {
        var nameEl = fig.querySelector("span.text-sm");
        if (nameEl) nameEl.textContent = "— " + r.name;
        var chip = document.createElement("span");
        chip.className = "inline-flex items-center rounded-full border border-sand-200 bg-white px-2.5 py-1 text-[0.7rem] font-medium text-muted";
        chip.textContent = r.lang;
        var badge = fig.querySelector("span.rounded-full");
        if (badge) fig.insertBefore(chip, badge); else fig.appendChild(chip);
      }
      frag.appendChild(card);
    }
    while (track.firstChild) track.removeChild(track.firstChild);
    track.appendChild(frag);
    track.setAttribute("data-rf", "reviews");
    /* the arrows measure scrollWidth on mount, when there were 3 cards:
       nudge the component to re-measure so they work across all six */
    try {
      window.dispatchEvent(new Event("resize"));
      track.dispatchEvent(new Event("scroll"));
    } catch (e) {}
  }

  function buildCredits(locale) {
    if (window.location.pathname.indexOf("/legal") === -1) return;
    var main = document.getElementById("main");
    if (!main || main.querySelector('[data-rf="credits"]')) return;
    var dict = CREDITS[locale] || CREDITS.ar;
    var sec = document.createElement("section");
    sec.className = "mt-10 border-t border-sand-200 pt-6";
    sec.setAttribute("data-rf", "credits");
    var h2 = document.createElement("h2");
    h2.className = "text-xl font-semibold text-ink";
    h2.textContent = dict.title;
    var p = document.createElement("p");
    p.className = "mt-3 text-[0.95rem] text-ink/80";
    p.textContent = dict.intro;
    var ul = document.createElement("ul");
    ul.className = "mt-2 space-y-1 text-sm text-muted";
    for (var i = 0; i < CREDIT_ITEMS.length; i++) {
      var it = CREDIT_ITEMS[i];
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = it.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "underline decoration-dotted hover:text-ink";
      a.textContent = it.label + " — " + it.author + " / Wikimedia Commons / CC BY-SA 4.0";
      li.appendChild(a);
      ul.appendChild(li);
    }
    var p2 = document.createElement("p");
    p2.className = "mt-2 text-xs text-muted";
    var lic = document.createElement("a");
    lic.href = "https://creativecommons.org/licenses/by-sa/4.0/";
    lic.target = "_blank";
    lic.rel = "noopener noreferrer";
    lic.className = "underline decoration-dotted hover:text-ink";
    lic.textContent = "CC BY-SA 4.0";
    p2.appendChild(lic);
    sec.appendChild(h2);
    sec.appendChild(p);
    sec.appendChild(ul);
    sec.appendChild(p2);
    main.appendChild(sec);
  }

  function apply() {
    var locale = (document.documentElement.lang || "ar").toLowerCase();
    if (!DATA[locale]) locale = "ar";
    if (document.getElementById("features")) buildFeatures(locale);
    buildReviews(locale);
    buildPrices(locale);
    buildCredits(locale);
    if (document.getElementById("prices") && !document.getElementById("payments")) {
      var prices = document.getElementById("prices");
      if (prices && prices.parentNode) prices.parentNode.insertBefore(buildPayments(locale), prices.nextSibling);
    }
  }

  function resettle() {
    var hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    var target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ block: "start" });
  }

  function start() {
    apply();
    resettle();
    setTimeout(resettle, 400);
    setTimeout(resettle, 1200);
    var tries = 0;
    var observer = new MutationObserver(function () {
      if (tries > 8) return;
      var featuresMissing = document.getElementById("features") && !document.querySelector("[data-rf='features']");
      var payMissing = document.getElementById("prices") && !document.getElementById("payments");
      if (featuresMissing || payMissing) {
        tries += 1;
        apply();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { observer.disconnect(); }, 15000);
  }

  /* Wait for React to finish hydrating: inserting nodes into the tree while it
     hydrates makes React report a mismatch and drop them. */
  function later() {
    setTimeout(start, 900);
  }
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later);
})();
