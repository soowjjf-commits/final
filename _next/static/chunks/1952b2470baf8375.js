(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,98183,(e,t,n)=>{"use strict";Object.defineProperty(n,"__esModule",{value:!0});var r={assign:function(){return l},searchParamsToUrlQuery:function(){return o},urlQueryToSearchParams:function(){return s}};for(var i in r)Object.defineProperty(n,i,{enumerable:!0,get:r[i]});function o(e){let t={};for(let[n,r]of e.entries()){let e=t[n];void 0===e?t[n]=r:Array.isArray(e)?e.push(r):t[n]=[e,r]}return t}function a(e){return"string"==typeof e?e:("number"!=typeof e||isNaN(e))&&"boolean"!=typeof e?"":String(e)}function s(e){let t=new URLSearchParams;for(let[n,r]of Object.entries(e))if(Array.isArray(r))for(let e of r)t.append(n,a(e));else t.set(n,a(r));return t}function l(e,...t){for(let n of t){for(let t of n.keys())e.delete(t);for(let[t,r]of n.entries())e.append(t,r)}return e}},95057,(e,t,n)=>{"use strict";Object.defineProperty(n,"__esModule",{value:!0});var r={formatUrl:function(){return s},formatWithValidation:function(){return c},urlObjectKeys:function(){return l}};for(var i in r)Object.defineProperty(n,i,{enumerable:!0,get:r[i]});let o=e.r(90809)._(e.r(98183)),a=/https?|ftp|gopher|file/;function s(e){let{auth:t,hostname:n}=e,r=e.protocol||"",i=e.pathname||"",s=e.hash||"",l=e.query||"",c=!1;t=t?encodeURIComponent(t).replace(/%3A/i,":")+"@":"",e.host?c=t+e.host:n&&(c=t+(~n.indexOf(":")?`[${n}]`:n),e.port&&(c+=":"+e.port)),l&&"object"==typeof l&&(l=String(o.urlQueryToSearchParams(l)));let u=e.search||l&&`?${l}`||"";return r&&!r.endsWith(":")&&(r+=":"),e.slashes||(!r||a.test(r))&&!1!==c?(c="//"+(c||""),i&&"/"!==i[0]&&(i="/"+i)):c||(c=""),s&&"#"!==s[0]&&(s="#"+s),u&&"?"!==u[0]&&(u="?"+u),i=i.replace(/[?#]/g,encodeURIComponent),u=u.replace("#","%23"),`${r}${c}${i}${u}${s}`}let l=["auth","hash","host","hostname","href","path","pathname","port","protocol","query","search","slashes"];function c(e){return s(e)}},18581,(e,t,n)=>{"use strict";Object.defineProperty(n,"__esModule",{value:!0}),Object.defineProperty(n,"useMergedRef",{enumerable:!0,get:function(){return i}});let r=e.r(71645);function i(e,t){let n=(0,r.useRef)(null),i=(0,r.useRef)(null);return(0,r.useCallback)(r=>{if(null===r){let e=n.current;e&&(n.current=null,e());let t=i.current;t&&(i.current=null,t())}else e&&(n.current=o(e,r)),t&&(i.current=o(t,r))},[e,t])}function o(e,t){if("function"!=typeof e)return e.current=t,()=>{e.current=null};{let n=e(t);return"function"==typeof n?n:()=>e(null)}}("function"==typeof n.default||"object"==typeof n.default&&null!==n.default)&&void 0===n.default.__esModule&&(Object.defineProperty(n.default,"__esModule",{value:!0}),Object.assign(n.default,n),t.exports=n.default)},18967,(e,t,n)=>{"use strict";Object.defineProperty(n,"__esModule",{value:!0});var r={DecodeError:function(){return b},MiddlewareNotFoundError:function(){return x},MissingStaticPage:function(){return w},NormalizeError:function(){return y},PageNotFoundError:function(){return h},SP:function(){return g},ST:function(){return S},WEB_VITALS:function(){return o},execOnce:function(){return a},getDisplayName:function(){return m},getLocationOrigin:function(){return c},getURL:function(){return u},isAbsoluteUrl:function(){return l},isResSent:function(){return d},loadGetInitialProps:function(){return f},normalizeRepeatedSlashes:function(){return p},stringifyError:function(){return v}};for(var i in r)Object.defineProperty(n,i,{enumerable:!0,get:r[i]});let o=["CLS","FCP","FID","INP","LCP","TTFB"];function a(e){let t,n=!1;return(...r)=>(n||(n=!0,t=e(...r)),t)}let s=/^[a-zA-Z][a-zA-Z\d+\-.]*?:/,l=e=>s.test(e);function c(){let{protocol:e,hostname:t,port:n}=window.location;return`${e}//${t}${n?":"+n:""}`}function u(){let{href:e}=window.location,t=c();return e.substring(t.length)}function m(e){return"string"==typeof e?e:e.displayName||e.name||"Unknown"}function d(e){return e.finished||e.headersSent}function p(e){let t=e.split("?");return t[0].replace(/\\/g,"/").replace(/\/\/+/g,"/")+(t[1]?`?${t.slice(1).join("?")}`:"")}async function f(e,t){let n=t.res||t.ctx&&t.ctx.res;if(!e.getInitialProps)return t.ctx&&t.Component?{pageProps:await f(t.Component,t.ctx)}:{};let r=await e.getInitialProps(t);if(n&&d(n))return r;if(!r)throw Object.defineProperty(Error(`"${m(e)}.getInitialProps()" should resolve to an object. But found "${r}" instead.`),"__NEXT_ERROR_CODE",{value:"E394",enumerable:!1,configurable:!0});return r}let g="undefined"!=typeof performance,S=g&&["mark","measure","getEntriesByName"].every(e=>"function"==typeof performance[e]);class b extends Error{}class y extends Error{}class h extends Error{constructor(e){super(),this.code="ENOENT",this.name="PageNotFoundError",this.message=`Cannot find module for page: ${e}`}}class w extends Error{constructor(e,t){super(),this.message=`Failed to load static file for page: ${e} ${t}`}}class x extends Error{constructor(){super(),this.code="ENOENT",this.message="Cannot find the middleware module"}}function v(e){return JSON.stringify({message:e.message,stack:e.stack})}},73668,(e,t,n)=>{"use strict";Object.defineProperty(n,"__esModule",{value:!0}),Object.defineProperty(n,"isLocalURL",{enumerable:!0,get:function(){return o}});let r=e.r(18967),i=e.r(52817);function o(e){if(!(0,r.isAbsoluteUrl)(e))return!0;try{let t=(0,r.getLocationOrigin)(),n=new URL(e,t);return n.origin===t&&(0,i.hasBasePath)(n.pathname)}catch(e){return!1}}},84508,(e,t,n)=>{"use strict";Object.defineProperty(n,"__esModule",{value:!0}),Object.defineProperty(n,"errorOnce",{enumerable:!0,get:function(){return r}});let r=e=>{}},22016,(e,t,n)=>{"use strict";Object.defineProperty(n,"__esModule",{value:!0});var r={default:function(){return b},useLinkStatus:function(){return h}};for(var i in r)Object.defineProperty(n,i,{enumerable:!0,get:r[i]});let o=e.r(90809),a=e.r(43476),s=o._(e.r(71645)),l=e.r(95057),c=e.r(8372),u=e.r(18581),m=e.r(18967),d=e.r(5550);e.r(33525);let p=e.r(91949),f=e.r(73668),g=e.r(9396);function S(e){return"string"==typeof e?e:(0,l.formatUrl)(e)}function b(t){var n;let r,i,o,[l,b]=(0,s.useOptimistic)(p.IDLE_LINK_STATUS),h=(0,s.useRef)(null),{href:w,as:x,children:v,prefetch:E=null,passHref:j,replace:k,shallow:C,scroll:N,onClick:I,onMouseEnter:q,onTouchStart:A,legacyBehavior:P=!1,onNavigate:M,ref:O,unstable_dynamicOnHover:T,...R}=t;r=v,P&&("string"==typeof r||"number"==typeof r)&&(r=(0,a.jsx)("a",{children:r}));let D=s.default.useContext(c.AppRouterContext),L=!1!==E,z=!1!==E?null===(n=E)||"auto"===n?g.FetchStrategy.PPR:g.FetchStrategy.Full:g.FetchStrategy.PPR,{href:B,as:U}=s.default.useMemo(()=>{let e=S(w);return{href:e,as:x?S(x):e}},[w,x]);if(P){if(r?.$$typeof===Symbol.for("react.lazy"))throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."),"__NEXT_ERROR_CODE",{value:"E863",enumerable:!1,configurable:!0});i=s.default.Children.only(r)}let W=P?i&&"object"==typeof i&&i.ref:O,F=s.default.useCallback(e=>(null!==D&&(h.current=(0,p.mountLinkInstance)(e,B,D,z,L,b)),()=>{h.current&&((0,p.unmountLinkForCurrentNavigation)(h.current),h.current=null),(0,p.unmountPrefetchableInstance)(e)}),[L,B,D,z,b]),H={ref:(0,u.useMergedRef)(F,W),onClick(t){P||"function"!=typeof I||I(t),P&&i.props&&"function"==typeof i.props.onClick&&i.props.onClick(t),!D||t.defaultPrevented||function(t,n,r,i,o,a,l){if("undefined"!=typeof window){let c,{nodeName:u}=t.currentTarget;if("A"===u.toUpperCase()&&((c=t.currentTarget.getAttribute("target"))&&"_self"!==c||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.nativeEvent&&2===t.nativeEvent.which)||t.currentTarget.hasAttribute("download"))return;if(!(0,f.isLocalURL)(n)){o&&(t.preventDefault(),location.replace(n));return}if(t.preventDefault(),l){let e=!1;if(l({preventDefault:()=>{e=!0}}),e)return}let{dispatchNavigateAction:m}=e.r(99781);s.default.startTransition(()=>{m(r||n,o?"replace":"push",a??!0,i.current)})}}(t,B,U,h,k,N,M)},onMouseEnter(e){P||"function"!=typeof q||q(e),P&&i.props&&"function"==typeof i.props.onMouseEnter&&i.props.onMouseEnter(e),D&&L&&(0,p.onNavigationIntent)(e.currentTarget,!0===T)},onTouchStart:function(e){P||"function"!=typeof A||A(e),P&&i.props&&"function"==typeof i.props.onTouchStart&&i.props.onTouchStart(e),D&&L&&(0,p.onNavigationIntent)(e.currentTarget,!0===T)}};return(0,m.isAbsoluteUrl)(U)?H.href=U:P&&!j&&("a"!==i.type||"href"in i.props)||(H.href=(0,d.addBasePath)(U)),o=P?s.default.cloneElement(i,H):(0,a.jsx)("a",{...R,...H,children:r}),(0,a.jsx)(y.Provider,{value:l,children:o})}e.r(84508);let y=(0,s.createContext)(p.IDLE_LINK_STATUS),h=()=>(0,s.useContext)(y);("function"==typeof n.default||"object"==typeof n.default&&null!==n.default)&&void 0===n.default.__esModule&&(Object.defineProperty(n.default,"__esModule",{value:!0}),Object.assign(n.default,n),t.exports=n.default)},75254,7670,47163,e=>{"use strict";var t=e.i(71645);let n=(...e)=>e.filter((e,t,n)=>!!e&&""!==e.trim()&&n.indexOf(e)===t).join(" ").trim();var r={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let i=(0,t.forwardRef)(({color:e="currentColor",size:i=24,strokeWidth:o=2,absoluteStrokeWidth:a,className:s="",children:l,iconNode:c,...u},m)=>(0,t.createElement)("svg",{ref:m,...r,width:i,height:i,stroke:e,strokeWidth:a?24*Number(o)/Number(i):o,className:n("lucide",s),...u},[...c.map(([e,n])=>(0,t.createElement)(e,n)),...Array.isArray(l)?l:[l]])),o=(e,r)=>{let o=(0,t.forwardRef)(({className:o,...a},s)=>(0,t.createElement)(i,{ref:s,iconNode:r,className:n(`lucide-${e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,o),...a}));return o.displayName=`${e}`,o};function a(){for(var e,t,n=0,r="",i=arguments.length;n<i;n++)(e=arguments[n])&&(t=function e(t){var n,r,i="";if("string"==typeof t||"number"==typeof t)i+=t;else if("object"==typeof t)if(Array.isArray(t)){var o=t.length;for(n=0;n<o;n++)t[n]&&(r=e(t[n]))&&(i&&(i+=" "),i+=r)}else for(r in t)t[r]&&(i&&(i+=" "),i+=r);return i}(e))&&(r&&(r+=" "),r+=t);return r}e.s(["default",()=>o],75254),e.s(["clsx",()=>a],7670);let s=(e=new Map,t=null,n)=>({nextPart:e,validators:t,classGroupId:n}),l=[],c=(e,t,n)=>{if(0==e.length-t)return n.classGroupId;let r=e[t],i=n.nextPart.get(r);if(i){let n=c(e,t+1,i);if(n)return n}let o=n.validators;if(null===o)return;let a=0===t?e.join("-"):e.slice(t).join("-"),s=o.length;for(let e=0;e<s;e++){let t=o[e];if(t.validator(a))return t.classGroupId}},u=(e,t)=>{let n=s();for(let r in e)m(e[r],n,r,t);return n},m=(e,t,n,r)=>{let i=e.length;for(let o=0;o<i;o++)d(e[o],t,n,r)},d=(e,t,n,r)=>{"string"==typeof e?p(e,t,n):"function"==typeof e?f(e,t,n,r):g(e,t,n,r)},p=(e,t,n)=>{(""===e?t:S(t,e)).classGroupId=n},f=(e,t,n,r)=>{b(e)?m(e(r),t,n,r):(null===t.validators&&(t.validators=[]),t.validators.push({classGroupId:n,validator:e}))},g=(e,t,n,r)=>{let i=Object.entries(e),o=i.length;for(let e=0;e<o;e++){let[o,a]=i[e];m(a,S(t,o),n,r)}},S=(e,t)=>{let n=e,r=t.split("-"),i=r.length;for(let e=0;e<i;e++){let t=r[e],i=n.nextPart.get(t);i||(i=s(),n.nextPart.set(t,i)),n=i}return n},b=e=>"isThemeGetter"in e&&!0===e.isThemeGetter,y=[],h=(e,t,n,r,i)=>({modifiers:e,hasImportantModifier:t,baseClassName:n,maybePostfixModifierPosition:r,isExternal:i}),w=/\s+/,x=e=>{let t;if("string"==typeof e)return e;let n="";for(let r=0;r<e.length;r++)e[r]&&(t=x(e[r]))&&(n&&(n+=" "),n+=t);return n},v=[],E=e=>{let t=t=>t[e]||v;return t.isThemeGetter=!0,t},j=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,k=/^\((?:(\w[\w-]*):)?(.+)\)$/i,C=/^\d+\/\d+$/,N=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,I=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,q=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,A=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,P=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,M=e=>C.test(e),O=e=>!!e&&!Number.isNaN(Number(e)),T=e=>!!e&&Number.isInteger(Number(e)),R=e=>e.endsWith("%")&&O(e.slice(0,-1)),D=e=>N.test(e),L=()=>!0,z=e=>I.test(e)&&!q.test(e),B=()=>!1,U=e=>A.test(e),W=e=>P.test(e),F=e=>!V(e)&&!J(e),H=e=>er(e,es,B),V=e=>j.test(e),_=e=>er(e,el,z),G=e=>er(e,ec,O),K=e=>er(e,eo,B),$=e=>er(e,ea,W),Y=e=>er(e,em,U),J=e=>k.test(e),Z=e=>ei(e,el),Q=e=>ei(e,eu),X=e=>ei(e,eo),ee=e=>ei(e,es),et=e=>ei(e,ea),en=e=>ei(e,em,!0),er=(e,t,n)=>{let r=j.exec(e);return!!r&&(r[1]?t(r[1]):n(r[2]))},ei=(e,t,n=!1)=>{let r=k.exec(e);return!!r&&(r[1]?t(r[1]):n)},eo=e=>"position"===e||"percentage"===e,ea=e=>"image"===e||"url"===e,es=e=>"length"===e||"size"===e||"bg-size"===e,el=e=>"length"===e,ec=e=>"number"===e,eu=e=>"family-name"===e,em=e=>"shadow"===e,ed=((e,...t)=>{let n,r,i,o,a=e=>{let t=r(e);if(t)return t;let o=((e,t)=>{let{parseClassName:n,getClassGroupId:r,getConflictingClassGroupIds:i,sortModifiers:o}=t,a=[],s=e.trim().split(w),l="";for(let e=s.length-1;e>=0;e-=1){let t=s[e],{isExternal:c,modifiers:u,hasImportantModifier:m,baseClassName:d,maybePostfixModifierPosition:p}=n(t);if(c){l=t+(l.length>0?" "+l:l);continue}let f=!!p,g=r(f?d.substring(0,p):d);if(!g){if(!f||!(g=r(d))){l=t+(l.length>0?" "+l:l);continue}f=!1}let S=0===u.length?"":1===u.length?u[0]:o(u).join(":"),b=m?S+"!":S,y=b+g;if(a.indexOf(y)>-1)continue;a.push(y);let h=i(g,f);for(let e=0;e<h.length;++e){let t=h[e];a.push(b+t)}l=t+(l.length>0?" "+l:l)}return l})(e,n);return i(e,o),o};return o=s=>{var m;let d;return r=(n={cache:(e=>{if(e<1)return{get:()=>void 0,set:()=>{}};let t=0,n=Object.create(null),r=Object.create(null),i=(i,o)=>{n[i]=o,++t>e&&(t=0,r=n,n=Object.create(null))};return{get(e){let t=n[e];return void 0!==t?t:void 0!==(t=r[e])?(i(e,t),t):void 0},set(e,t){e in n?n[e]=t:i(e,t)}}})((m=t.reduce((e,t)=>t(e),e())).cacheSize),parseClassName:(e=>{let{prefix:t,experimentalParseClassName:n}=e,r=e=>{let t,n=[],r=0,i=0,o=0,a=e.length;for(let s=0;s<a;s++){let a=e[s];if(0===r&&0===i){if(":"===a){n.push(e.slice(o,s)),o=s+1;continue}if("/"===a){t=s;continue}}"["===a?r++:"]"===a?r--:"("===a?i++:")"===a&&i--}let s=0===n.length?e:e.slice(o),l=s,c=!1;return s.endsWith("!")?(l=s.slice(0,-1),c=!0):s.startsWith("!")&&(l=s.slice(1),c=!0),h(n,c,l,t&&t>o?t-o:void 0)};if(t){let e=t+":",n=r;r=t=>t.startsWith(e)?n(t.slice(e.length)):h(y,!1,t,void 0,!0)}if(n){let e=r;r=t=>n({className:t,parseClassName:e})}return r})(m),sortModifiers:(d=new Map,m.orderSensitiveModifiers.forEach((e,t)=>{d.set(e,1e6+t)}),e=>{let t=[],n=[];for(let r=0;r<e.length;r++){let i=e[r],o="["===i[0],a=d.has(i);o||a?(n.length>0&&(n.sort(),t.push(...n),n=[]),t.push(i)):n.push(i)}return n.length>0&&(n.sort(),t.push(...n)),t}),...(e=>{let t=(e=>{let{theme:t,classGroups:n}=e;return u(n,t)})(e),{conflictingClassGroups:n,conflictingClassGroupModifiers:r}=e;return{getClassGroupId:e=>{if(e.startsWith("[")&&e.endsWith("]")){var n;let t,r,i;return -1===(n=e).slice(1,-1).indexOf(":")?void 0:(r=(t=n.slice(1,-1)).indexOf(":"),(i=t.slice(0,r))?"arbitrary.."+i:void 0)}let r=e.split("-"),i=+(""===r[0]&&r.length>1);return c(r,i,t)},getConflictingClassGroupIds:(e,t)=>{if(t){let t=r[e],i=n[e];if(t){if(i){let e=Array(i.length+t.length);for(let t=0;t<i.length;t++)e[t]=i[t];for(let n=0;n<t.length;n++)e[i.length+n]=t[n];return e}return t}return i||l}return n[e]||l}}})(m)}).cache.get,i=n.cache.set,o=a,a(s)},(...e)=>o(((...e)=>{let t,n,r=0,i="";for(;r<e.length;)(t=e[r++])&&(n=x(t))&&(i&&(i+=" "),i+=n);return i})(...e))})(()=>{let e=E("color"),t=E("font"),n=E("text"),r=E("font-weight"),i=E("tracking"),o=E("leading"),a=E("breakpoint"),s=E("container"),l=E("spacing"),c=E("radius"),u=E("shadow"),m=E("inset-shadow"),d=E("text-shadow"),p=E("drop-shadow"),f=E("blur"),g=E("perspective"),S=E("aspect"),b=E("ease"),y=E("animate"),h=()=>["auto","avoid","all","avoid-page","page","left","right","column"],w=()=>["center","top","bottom","left","right","top-left","left-top","top-right","right-top","bottom-right","right-bottom","bottom-left","left-bottom"],x=()=>[...w(),J,V],v=()=>["auto","hidden","clip","visible","scroll"],j=()=>["auto","contain","none"],k=()=>[J,V,l],C=()=>[M,"full","auto",...k()],N=()=>[T,"none","subgrid",J,V],I=()=>["auto",{span:["full",T,J,V]},T,J,V],q=()=>[T,"auto",J,V],A=()=>["auto","min","max","fr",J,V],P=()=>["start","end","center","between","around","evenly","stretch","baseline","center-safe","end-safe"],z=()=>["start","end","center","stretch","center-safe","end-safe"],B=()=>["auto",...k()],U=()=>[M,"auto","full","dvw","dvh","lvw","lvh","svw","svh","min","max","fit",...k()],W=()=>[e,J,V],er=()=>[...w(),X,K,{position:[J,V]}],ei=()=>["no-repeat",{repeat:["","x","y","space","round"]}],eo=()=>["auto","cover","contain",ee,H,{size:[J,V]}],ea=()=>[R,Z,_],es=()=>["","none","full",c,J,V],el=()=>["",O,Z,_],ec=()=>["solid","dashed","dotted","double"],eu=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],em=()=>[O,R,X,K],ed=()=>["","none",f,J,V],ep=()=>["none",O,J,V],ef=()=>["none",O,J,V],eg=()=>[O,J,V],eS=()=>[M,"full",...k()];return{cacheSize:500,theme:{animate:["spin","ping","pulse","bounce"],aspect:["video"],blur:[D],breakpoint:[D],color:[L],container:[D],"drop-shadow":[D],ease:["in","out","in-out"],font:[F],"font-weight":["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"],"inset-shadow":[D],leading:["none","tight","snug","normal","relaxed","loose"],perspective:["dramatic","near","normal","midrange","distant","none"],radius:[D],shadow:[D],spacing:["px",O],text:[D],"text-shadow":[D],tracking:["tighter","tight","normal","wide","wider","widest"]},classGroups:{aspect:[{aspect:["auto","square",M,V,J,S]}],container:["container"],columns:[{columns:[O,V,J,s]}],"break-after":[{"break-after":h()}],"break-before":[{"break-before":h()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],sr:["sr-only","not-sr-only"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:x()}],overflow:[{overflow:v()}],"overflow-x":[{"overflow-x":v()}],"overflow-y":[{"overflow-y":v()}],overscroll:[{overscroll:j()}],"overscroll-x":[{"overscroll-x":j()}],"overscroll-y":[{"overscroll-y":j()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:C()}],"inset-x":[{"inset-x":C()}],"inset-y":[{"inset-y":C()}],start:[{start:C()}],end:[{end:C()}],top:[{top:C()}],right:[{right:C()}],bottom:[{bottom:C()}],left:[{left:C()}],visibility:["visible","invisible","collapse"],z:[{z:[T,"auto",J,V]}],basis:[{basis:[M,"full","auto",s,...k()]}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["nowrap","wrap","wrap-reverse"]}],flex:[{flex:[O,M,"auto","initial","none",V]}],grow:[{grow:["",O,J,V]}],shrink:[{shrink:["",O,J,V]}],order:[{order:[T,"first","last","none",J,V]}],"grid-cols":[{"grid-cols":N()}],"col-start-end":[{col:I()}],"col-start":[{"col-start":q()}],"col-end":[{"col-end":q()}],"grid-rows":[{"grid-rows":N()}],"row-start-end":[{row:I()}],"row-start":[{"row-start":q()}],"row-end":[{"row-end":q()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":A()}],"auto-rows":[{"auto-rows":A()}],gap:[{gap:k()}],"gap-x":[{"gap-x":k()}],"gap-y":[{"gap-y":k()}],"justify-content":[{justify:[...P(),"normal"]}],"justify-items":[{"justify-items":[...z(),"normal"]}],"justify-self":[{"justify-self":["auto",...z()]}],"align-content":[{content:["normal",...P()]}],"align-items":[{items:[...z(),{baseline:["","last"]}]}],"align-self":[{self:["auto",...z(),{baseline:["","last"]}]}],"place-content":[{"place-content":P()}],"place-items":[{"place-items":[...z(),"baseline"]}],"place-self":[{"place-self":["auto",...z()]}],p:[{p:k()}],px:[{px:k()}],py:[{py:k()}],ps:[{ps:k()}],pe:[{pe:k()}],pt:[{pt:k()}],pr:[{pr:k()}],pb:[{pb:k()}],pl:[{pl:k()}],m:[{m:B()}],mx:[{mx:B()}],my:[{my:B()}],ms:[{ms:B()}],me:[{me:B()}],mt:[{mt:B()}],mr:[{mr:B()}],mb:[{mb:B()}],ml:[{ml:B()}],"space-x":[{"space-x":k()}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":k()}],"space-y-reverse":["space-y-reverse"],size:[{size:U()}],w:[{w:[s,"screen",...U()]}],"min-w":[{"min-w":[s,"screen","none",...U()]}],"max-w":[{"max-w":[s,"screen","none","prose",{screen:[a]},...U()]}],h:[{h:["screen","lh",...U()]}],"min-h":[{"min-h":["screen","lh","none",...U()]}],"max-h":[{"max-h":["screen","lh",...U()]}],"font-size":[{text:["base",n,Z,_]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:[r,J,G]}],"font-stretch":[{"font-stretch":["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded",R,V]}],"font-family":[{font:[Q,V,t]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:[i,J,V]}],"line-clamp":[{"line-clamp":[O,"none",J,G]}],leading:[{leading:[o,...k()]}],"list-image":[{"list-image":["none",J,V]}],"list-style-position":[{list:["inside","outside"]}],"list-style-type":[{list:["disc","decimal","none",J,V]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"placeholder-color":[{placeholder:W()}],"text-color":[{text:W()}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...ec(),"wavy"]}],"text-decoration-thickness":[{decoration:[O,"from-font","auto",J,_]}],"text-decoration-color":[{decoration:W()}],"underline-offset":[{"underline-offset":[O,"auto",J,V]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:k()}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",J,V]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],wrap:[{wrap:["break-word","anywhere","normal"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",J,V]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:er()}],"bg-repeat":[{bg:ei()}],"bg-size":[{bg:eo()}],"bg-image":[{bg:["none",{linear:[{to:["t","tr","r","br","b","bl","l","tl"]},T,J,V],radial:["",J,V],conic:[T,J,V]},et,$]}],"bg-color":[{bg:W()}],"gradient-from-pos":[{from:ea()}],"gradient-via-pos":[{via:ea()}],"gradient-to-pos":[{to:ea()}],"gradient-from":[{from:W()}],"gradient-via":[{via:W()}],"gradient-to":[{to:W()}],rounded:[{rounded:es()}],"rounded-s":[{"rounded-s":es()}],"rounded-e":[{"rounded-e":es()}],"rounded-t":[{"rounded-t":es()}],"rounded-r":[{"rounded-r":es()}],"rounded-b":[{"rounded-b":es()}],"rounded-l":[{"rounded-l":es()}],"rounded-ss":[{"rounded-ss":es()}],"rounded-se":[{"rounded-se":es()}],"rounded-ee":[{"rounded-ee":es()}],"rounded-es":[{"rounded-es":es()}],"rounded-tl":[{"rounded-tl":es()}],"rounded-tr":[{"rounded-tr":es()}],"rounded-br":[{"rounded-br":es()}],"rounded-bl":[{"rounded-bl":es()}],"border-w":[{border:el()}],"border-w-x":[{"border-x":el()}],"border-w-y":[{"border-y":el()}],"border-w-s":[{"border-s":el()}],"border-w-e":[{"border-e":el()}],"border-w-t":[{"border-t":el()}],"border-w-r":[{"border-r":el()}],"border-w-b":[{"border-b":el()}],"border-w-l":[{"border-l":el()}],"divide-x":[{"divide-x":el()}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":el()}],"divide-y-reverse":["divide-y-reverse"],"border-style":[{border:[...ec(),"hidden","none"]}],"divide-style":[{divide:[...ec(),"hidden","none"]}],"border-color":[{border:W()}],"border-color-x":[{"border-x":W()}],"border-color-y":[{"border-y":W()}],"border-color-s":[{"border-s":W()}],"border-color-e":[{"border-e":W()}],"border-color-t":[{"border-t":W()}],"border-color-r":[{"border-r":W()}],"border-color-b":[{"border-b":W()}],"border-color-l":[{"border-l":W()}],"divide-color":[{divide:W()}],"outline-style":[{outline:[...ec(),"none","hidden"]}],"outline-offset":[{"outline-offset":[O,J,V]}],"outline-w":[{outline:["",O,Z,_]}],"outline-color":[{outline:W()}],shadow:[{shadow:["","none",u,en,Y]}],"shadow-color":[{shadow:W()}],"inset-shadow":[{"inset-shadow":["none",m,en,Y]}],"inset-shadow-color":[{"inset-shadow":W()}],"ring-w":[{ring:el()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:W()}],"ring-offset-w":[{"ring-offset":[O,_]}],"ring-offset-color":[{"ring-offset":W()}],"inset-ring-w":[{"inset-ring":el()}],"inset-ring-color":[{"inset-ring":W()}],"text-shadow":[{"text-shadow":["none",d,en,Y]}],"text-shadow-color":[{"text-shadow":W()}],opacity:[{opacity:[O,J,V]}],"mix-blend":[{"mix-blend":[...eu(),"plus-darker","plus-lighter"]}],"bg-blend":[{"bg-blend":eu()}],"mask-clip":[{"mask-clip":["border","padding","content","fill","stroke","view"]},"mask-no-clip"],"mask-composite":[{mask:["add","subtract","intersect","exclude"]}],"mask-image-linear-pos":[{"mask-linear":[O]}],"mask-image-linear-from-pos":[{"mask-linear-from":em()}],"mask-image-linear-to-pos":[{"mask-linear-to":em()}],"mask-image-linear-from-color":[{"mask-linear-from":W()}],"mask-image-linear-to-color":[{"mask-linear-to":W()}],"mask-image-t-from-pos":[{"mask-t-from":em()}],"mask-image-t-to-pos":[{"mask-t-to":em()}],"mask-image-t-from-color":[{"mask-t-from":W()}],"mask-image-t-to-color":[{"mask-t-to":W()}],"mask-image-r-from-pos":[{"mask-r-from":em()}],"mask-image-r-to-pos":[{"mask-r-to":em()}],"mask-image-r-from-color":[{"mask-r-from":W()}],"mask-image-r-to-color":[{"mask-r-to":W()}],"mask-image-b-from-pos":[{"mask-b-from":em()}],"mask-image-b-to-pos":[{"mask-b-to":em()}],"mask-image-b-from-color":[{"mask-b-from":W()}],"mask-image-b-to-color":[{"mask-b-to":W()}],"mask-image-l-from-pos":[{"mask-l-from":em()}],"mask-image-l-to-pos":[{"mask-l-to":em()}],"mask-image-l-from-color":[{"mask-l-from":W()}],"mask-image-l-to-color":[{"mask-l-to":W()}],"mask-image-x-from-pos":[{"mask-x-from":em()}],"mask-image-x-to-pos":[{"mask-x-to":em()}],"mask-image-x-from-color":[{"mask-x-from":W()}],"mask-image-x-to-color":[{"mask-x-to":W()}],"mask-image-y-from-pos":[{"mask-y-from":em()}],"mask-image-y-to-pos":[{"mask-y-to":em()}],"mask-image-y-from-color":[{"mask-y-from":W()}],"mask-image-y-to-color":[{"mask-y-to":W()}],"mask-image-radial":[{"mask-radial":[J,V]}],"mask-image-radial-from-pos":[{"mask-radial-from":em()}],"mask-image-radial-to-pos":[{"mask-radial-to":em()}],"mask-image-radial-from-color":[{"mask-radial-from":W()}],"mask-image-radial-to-color":[{"mask-radial-to":W()}],"mask-image-radial-shape":[{"mask-radial":["circle","ellipse"]}],"mask-image-radial-size":[{"mask-radial":[{closest:["side","corner"],farthest:["side","corner"]}]}],"mask-image-radial-pos":[{"mask-radial-at":w()}],"mask-image-conic-pos":[{"mask-conic":[O]}],"mask-image-conic-from-pos":[{"mask-conic-from":em()}],"mask-image-conic-to-pos":[{"mask-conic-to":em()}],"mask-image-conic-from-color":[{"mask-conic-from":W()}],"mask-image-conic-to-color":[{"mask-conic-to":W()}],"mask-mode":[{mask:["alpha","luminance","match"]}],"mask-origin":[{"mask-origin":["border","padding","content","fill","stroke","view"]}],"mask-position":[{mask:er()}],"mask-repeat":[{mask:ei()}],"mask-size":[{mask:eo()}],"mask-type":[{"mask-type":["alpha","luminance"]}],"mask-image":[{mask:["none",J,V]}],filter:[{filter:["","none",J,V]}],blur:[{blur:ed()}],brightness:[{brightness:[O,J,V]}],contrast:[{contrast:[O,J,V]}],"drop-shadow":[{"drop-shadow":["","none",p,en,Y]}],"drop-shadow-color":[{"drop-shadow":W()}],grayscale:[{grayscale:["",O,J,V]}],"hue-rotate":[{"hue-rotate":[O,J,V]}],invert:[{invert:["",O,J,V]}],saturate:[{saturate:[O,J,V]}],sepia:[{sepia:["",O,J,V]}],"backdrop-filter":[{"backdrop-filter":["","none",J,V]}],"backdrop-blur":[{"backdrop-blur":ed()}],"backdrop-brightness":[{"backdrop-brightness":[O,J,V]}],"backdrop-contrast":[{"backdrop-contrast":[O,J,V]}],"backdrop-grayscale":[{"backdrop-grayscale":["",O,J,V]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[O,J,V]}],"backdrop-invert":[{"backdrop-invert":["",O,J,V]}],"backdrop-opacity":[{"backdrop-opacity":[O,J,V]}],"backdrop-saturate":[{"backdrop-saturate":[O,J,V]}],"backdrop-sepia":[{"backdrop-sepia":["",O,J,V]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":k()}],"border-spacing-x":[{"border-spacing-x":k()}],"border-spacing-y":[{"border-spacing-y":k()}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["","all","colors","opacity","shadow","transform","none",J,V]}],"transition-behavior":[{transition:["normal","discrete"]}],duration:[{duration:[O,"initial",J,V]}],ease:[{ease:["linear","initial",b,J,V]}],delay:[{delay:[O,J,V]}],animate:[{animate:["none",y,J,V]}],backface:[{backface:["hidden","visible"]}],perspective:[{perspective:[g,J,V]}],"perspective-origin":[{"perspective-origin":x()}],rotate:[{rotate:ep()}],"rotate-x":[{"rotate-x":ep()}],"rotate-y":[{"rotate-y":ep()}],"rotate-z":[{"rotate-z":ep()}],scale:[{scale:ef()}],"scale-x":[{"scale-x":ef()}],"scale-y":[{"scale-y":ef()}],"scale-z":[{"scale-z":ef()}],"scale-3d":["scale-3d"],skew:[{skew:eg()}],"skew-x":[{"skew-x":eg()}],"skew-y":[{"skew-y":eg()}],transform:[{transform:[J,V,"","none","gpu","cpu"]}],"transform-origin":[{origin:x()}],"transform-style":[{transform:["3d","flat"]}],translate:[{translate:eS()}],"translate-x":[{"translate-x":eS()}],"translate-y":[{"translate-y":eS()}],"translate-z":[{"translate-z":eS()}],"translate-none":["translate-none"],accent:[{accent:W()}],appearance:[{appearance:["none","auto"]}],"caret-color":[{caret:W()}],"color-scheme":[{scheme:["normal","dark","light","light-dark","only-dark","only-light"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",J,V]}],"field-sizing":[{"field-sizing":["fixed","content"]}],"pointer-events":[{"pointer-events":["auto","none"]}],resize:[{resize:["none","","y","x"]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scroll-m":[{"scroll-m":k()}],"scroll-mx":[{"scroll-mx":k()}],"scroll-my":[{"scroll-my":k()}],"scroll-ms":[{"scroll-ms":k()}],"scroll-me":[{"scroll-me":k()}],"scroll-mt":[{"scroll-mt":k()}],"scroll-mr":[{"scroll-mr":k()}],"scroll-mb":[{"scroll-mb":k()}],"scroll-ml":[{"scroll-ml":k()}],"scroll-p":[{"scroll-p":k()}],"scroll-px":[{"scroll-px":k()}],"scroll-py":[{"scroll-py":k()}],"scroll-ps":[{"scroll-ps":k()}],"scroll-pe":[{"scroll-pe":k()}],"scroll-pt":[{"scroll-pt":k()}],"scroll-pr":[{"scroll-pr":k()}],"scroll-pb":[{"scroll-pb":k()}],"scroll-pl":[{"scroll-pl":k()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",J,V]}],fill:[{fill:["none",...W()]}],"stroke-w":[{stroke:[O,Z,_,G]}],stroke:[{stroke:["none",...W()]}],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","start","end","top","right","bottom","left"],"inset-x":["right","left"],"inset-y":["top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],p:["px","py","ps","pe","pt","pr","pb","pl"],px:["pr","pl"],py:["pt","pb"],m:["mx","my","ms","me","mt","mr","mb","ml"],mx:["mr","ml"],my:["mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-x","border-w-y","border-w-s","border-w-e","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-r","border-w-l"],"border-w-y":["border-w-t","border-w-b"],"border-color":["border-color-x","border-color-y","border-color-s","border-color-e","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-r","border-color-l"],"border-color-y":["border-color-t","border-color-b"],translate:["translate-x","translate-y","translate-none"],"translate-none":["translate","translate-x","translate-y","translate-z"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-mr","scroll-ml"],"scroll-my":["scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-pr","scroll-pl"],"scroll-py":["scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]},orderSensitiveModifiers:["*","**","after","backdrop","before","details-content","file","first-letter","first-line","marker","placeholder","selection"]}});function ep(...e){return ed(a(e))}e.s(["cn",()=>ep],47163)},67881,e=>{"use strict";let t,n;var r=e.i(43476),i=e.i(71645);function o(e,t){if("function"==typeof e)return e(t);null!=e&&(e.current=t)}var a=i.forwardRef((e,t)=>{let{children:n,...o}=e,a=i.Children.toArray(n),l=a.find(c);if(l){let e=l.props.children,n=a.map(t=>t!==l?t:i.Children.count(e)>1?i.Children.only(null):i.isValidElement(e)?e.props.children:null);return(0,r.jsx)(s,{...o,ref:t,children:i.isValidElement(e)?i.cloneElement(e,void 0,n):null})}return(0,r.jsx)(s,{...o,ref:t,children:n})});a.displayName="Slot";var s=i.forwardRef((e,t)=>{let{children:n,...r}=e;if(i.isValidElement(n)){var a;let e,s,l=(a=n,(s=(e=Object.getOwnPropertyDescriptor(a.props,"ref")?.get)&&"isReactWarning"in e&&e.isReactWarning)?a.ref:(s=(e=Object.getOwnPropertyDescriptor(a,"ref")?.get)&&"isReactWarning"in e&&e.isReactWarning)?a.props.ref:a.props.ref||a.ref);return i.cloneElement(n,{...function(e,t){let n={...t};for(let r in t){let i=e[r],o=t[r];/^on[A-Z]/.test(r)?i&&o?n[r]=(...e)=>{o(...e),i(...e)}:i&&(n[r]=i):"style"===r?n[r]={...i,...o}:"className"===r&&(n[r]=[i,o].filter(Boolean).join(" "))}return{...e,...n}}(r,n.props),ref:t?function(...e){return t=>{let n=!1,r=e.map(e=>{let r=o(e,t);return n||"function"!=typeof r||(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];"function"==typeof n?n():o(e[t],null)}}}}(t,l):l})}return i.Children.count(n)>1?i.Children.only(null):null});s.displayName="SlotClone";var l=({children:e})=>(0,r.jsx)(r.Fragment,{children:e});function c(e){return i.isValidElement(e)&&e.type===l}var u=e.i(7670);let m=e=>"boolean"==typeof e?`${e}`:0===e?"0":e,d=u.clsx;var p=e.i(47163);let f=(t="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",n={variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",outline:"border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",sm:"h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",icon:"size-9","icon-sm":"size-8","icon-lg":"size-10"}},defaultVariants:{variant:"default",size:"default"}},e=>{var r;if((null==n?void 0:n.variants)==null)return d(t,null==e?void 0:e.class,null==e?void 0:e.className);let{variants:i,defaultVariants:o}=n,a=Object.keys(i).map(t=>{let n=null==e?void 0:e[t],r=null==o?void 0:o[t];if(null===n)return null;let a=m(n)||m(r);return i[t][a]}),s=e&&Object.entries(e).reduce((e,t)=>{let[n,r]=t;return void 0===r||(e[n]=r),e},{});return d(t,a,null==n||null==(r=n.compoundVariants)?void 0:r.reduce((e,t)=>{let{class:n,className:r,...i}=t;return Object.entries(i).every(e=>{let[t,n]=e;return Array.isArray(n)?n.includes({...o,...s}[t]):({...o,...s})[t]===n})?[...e,n,r]:e},[]),null==e?void 0:e.class,null==e?void 0:e.className)});function g({className:e,variant:t,size:n,asChild:i=!1,...o}){let s=i?a:"button";return(0,r.jsx)(s,{"data-slot":"button",className:(0,p.cn)(f({variant:t,size:n,className:e})),...o})}e.s(["Button",()=>g],67881)},13474,37727,97625,e=>{"use strict";var t=e.i(43476),n=e.i(71645),r=e.i(22016),i=e.i(75254);let o=(0,i.default)("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]),a=(0,i.default)("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);e.s(["X",()=>a],37727);let s=(0,i.default)("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);e.s(["Code2",()=>s],97625);var l=e.i(67881),c=e.i(47163);let u=[{href:"/",label:"Home"},{href:"/programs",label:"All Programs"},{href:"/board-questions",label:"Board Questions"},{href:"/categories",label:"Categories"}];function m(){let[e,i]=(0,n.useState)(!1),[m,d]=(0,n.useState)(!1);return(0,n.useEffect)(()=>{let e=()=>{i(window.scrollY>20)};return window.addEventListener("scroll",e),()=>window.removeEventListener("scroll",e)},[]),(0,t.jsx)("header",{className:(0,c.cn)("fixed top-0 left-0 right-0 z-50 transition-all duration-300",e?"bg-background/80 backdrop-blur-lg border-b border-border":"bg-transparent"),children:(0,t.jsxs)("nav",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between h-16",children:[(0,t.jsxs)(r.default,{href:"/",className:"flex items-center gap-2 group",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors",children:(0,t.jsx)(s,{className:"w-6 h-6 text-primary"})}),(0,t.jsxs)("div",{className:"flex flex-col",children:[(0,t.jsx)("span",{className:"font-bold text-lg text-foreground leading-tight",children:"Java Programs Hub"}),(0,t.jsx)("span",{className:"text-xs text-muted-foreground",children:"ICSE Class 10"})]})]}),(0,t.jsx)("div",{className:"hidden md:flex items-center gap-1",children:u.map(e=>(0,t.jsx)(r.default,{href:e.href,className:"px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary",children:e.label},e.href))}),(0,t.jsxs)("div",{className:"hidden md:flex items-center gap-3",children:[(0,t.jsx)(l.Button,{variant:"outline",size:"sm",asChild:!0,children:(0,t.jsx)(r.default,{href:"/programs",children:"Browse Programs"})}),(0,t.jsx)(l.Button,{size:"sm",className:"bg-primary text-primary-foreground",asChild:!0,children:(0,t.jsx)(r.default,{href:"/board-questions",children:"Board Questions"})})]}),(0,t.jsx)("button",{className:"md:hidden p-2 text-foreground",onClick:()=>d(!m),"aria-label":"Toggle menu",children:m?(0,t.jsx)(a,{className:"w-6 h-6"}):(0,t.jsx)(o,{className:"w-6 h-6"})})]}),m&&(0,t.jsx)("div",{className:"md:hidden py-4 border-t border-border animate-slide-up",children:(0,t.jsxs)("div",{className:"flex flex-col gap-2",children:[u.map(e=>(0,t.jsx)(r.default,{href:e.href,className:"px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-colors",onClick:()=>d(!1),children:e.label},e.href)),(0,t.jsxs)("div",{className:"pt-4 flex flex-col gap-2",children:[(0,t.jsx)(l.Button,{variant:"outline",asChild:!0,className:"w-full bg-transparent",children:(0,t.jsx)(r.default,{href:"/programs",children:"Browse Programs"})}),(0,t.jsx)(l.Button,{asChild:!0,className:"w-full",children:(0,t.jsx)(r.default,{href:"/board-questions",children:"Board Questions"})})]})]})})]})})}e.s(["Navigation",()=>m],13474)},15928,e=>{"use strict";let t=[{id:"icse-2025-spec-q1",title:"Special Two-Digit Number",category:"board-questions",difficulty:"Medium",description:"A special two-digit number is such that when the sum of its digits is added to the product of its digits, the result is equal to the original number.",code:`import java.util.Scanner;

public class SpecialTwoDigit {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a two-digit number: ");
        int num = sc.nextInt();
        
        if (num < 10 || num > 99) {
            System.out.println("Invalid input! Enter a two-digit number.");
        } else {
            int tens = num / 10;
            int units = num % 10;
            int sum = tens + units;
            int product = tens * units;
            
            if (sum + product == num) {
                System.out.println(num + " is a Special Two-Digit Number");
                System.out.println("Sum of digits: " + sum);
                System.out.println("Product of digits: " + product);
                System.out.println("Sum + Product = " + (sum + product));
            } else {
                System.out.println(num + " is NOT a Special Two-Digit Number");
            }
        }
        sc.close();
    }
}`,output:"Enter a two-digit number: 59\n59 is a Special Two-Digit Number\nSum of digits: 14\nProduct of digits: 45\nSum + Product = 59",explanation:"For 59: Sum = 5+9 = 14, Product = 5×9 = 45, Sum+Product = 14+45 = 59. Hence it is special.",year:2025,board:"ICSE Specimen",questionNumber:1},{id:"icse-2025-spec-q2",title:"Sentence Reverse Words",category:"board-questions",difficulty:"Medium",description:"Write a program to accept a sentence and display it with each word reversed while maintaining word positions.",code:`import java.util.Scanner;

public class ReverseWords {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String sentence = sc.nextLine();
        
        String[] words = sentence.split(" ");
        String result = "";
        
        for (int i = 0; i < words.length; i++) {
            String word = words[i];
            String reversed = "";
            
            for (int j = word.length() - 1; j >= 0; j--) {
                reversed += word.charAt(j);
            }
            
            result += reversed;
            if (i < words.length - 1) {
                result += " ";
            }
        }
        
        System.out.println("Original: " + sentence);
        System.out.println("Reversed: " + result);
        sc.close();
    }
}`,output:"Enter a sentence: HELLO WORLD\nOriginal: HELLO WORLD\nReversed: OLLEH DLROW",explanation:"Each word is reversed individually while maintaining the word order in the sentence.",year:2025,board:"ICSE Specimen",questionNumber:2},{id:"icse-2025-spec-q3",title:"Matrix Diagonal Sum",category:"board-questions",difficulty:"Medium",description:"Write a program to input a 3x3 matrix and find the sum of both diagonals.",code:`import java.util.Scanner;

public class DiagonalSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[][] matrix = new int[3][3];
        
        System.out.println("Enter 9 elements for 3x3 matrix:");
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }
        
        System.out.println("\\nMatrix:");
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                System.out.print(matrix[i][j] + "\\t");
            }
            System.out.println();
        }
        
        int leftDiagonal = 0;
        int rightDiagonal = 0;
        
        for (int i = 0; i < 3; i++) {
            leftDiagonal += matrix[i][i];
            rightDiagonal += matrix[i][2 - i];
        }
        
        System.out.println("\\nLeft Diagonal Sum: " + leftDiagonal);
        System.out.println("Right Diagonal Sum: " + rightDiagonal);
        System.out.println("Total Diagonal Sum: " + (leftDiagonal + rightDiagonal));
        sc.close();
    }
}`,output:"Enter 9 elements for 3x3 matrix:\n1 2 3 4 5 6 7 8 9\n\nMatrix:\n1	2	3\n4	5	6\n7	8	9\n\nLeft Diagonal Sum: 15\nRight Diagonal Sum: 15\nTotal Diagonal Sum: 30",explanation:"Left diagonal: matrix[0][0]+matrix[1][1]+matrix[2][2]. Right diagonal: matrix[0][2]+matrix[1][1]+matrix[2][0].",year:2025,board:"ICSE Specimen",questionNumber:3},{id:"icse-2025-spec-q4",title:"Series Sum: S = 1 + 1/2 + 1/3 + ... + 1/n",category:"board-questions",difficulty:"Easy",description:"Write a program to calculate the sum of the harmonic series.",code:`import java.util.Scanner;

public class HarmonicSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter the value of n: ");
        int n = sc.nextInt();
        
        double sum = 0.0;
        
        System.out.print("Series: ");
        for (int i = 1; i <= n; i++) {
            if (i > 1) System.out.print(" + ");
            System.out.print("1/" + i);
            sum += 1.0 / i;
        }
        
        System.out.println("\\n\\nSum = " + String.format("%.4f", sum));
        sc.close();
    }
}`,output:"Enter the value of n: 5\nSeries: 1/1 + 1/2 + 1/3 + 1/4 + 1/5\n\nSum = 2.2833",explanation:"The harmonic series sums 1/1 + 1/2 + 1/3 + ... + 1/n using a loop.",year:2025,board:"ICSE Specimen",questionNumber:4},{id:"icse-2025-spec-q5",title:"Overloaded Method - Volume",category:"board-questions",difficulty:"Medium",description:"Write a class with overloaded methods to calculate volume of cube, cylinder, and cuboid.",code:`import java.util.Scanner;

public class VolumeCalculator {
    
    // Volume of cube
    double volume(double side) {
        return side * side * side;
    }
    
    // Volume of cylinder
    double volume(double radius, double height) {
        return Math.PI * radius * radius * height;
    }
    
    // Volume of cuboid
    double volume(double length, double breadth, double height) {
        return length * breadth * height;
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        VolumeCalculator vc = new VolumeCalculator();
        
        System.out.print("Enter side of cube: ");
        double side = sc.nextDouble();
        System.out.println("Volume of Cube: " + String.format("%.2f", vc.volume(side)));
        
        System.out.print("\\nEnter radius and height of cylinder: ");
        double r = sc.nextDouble();
        double h = sc.nextDouble();
        System.out.println("Volume of Cylinder: " + String.format("%.2f", vc.volume(r, h)));
        
        System.out.print("\\nEnter length, breadth, height of cuboid: ");
        double l = sc.nextDouble();
        double b = sc.nextDouble();
        double ht = sc.nextDouble();
        System.out.println("Volume of Cuboid: " + String.format("%.2f", vc.volume(l, b, ht)));
        
        sc.close();
    }
}`,output:"Enter side of cube: 5\nVolume of Cube: 125.00\n\nEnter radius and height of cylinder: 7 10\nVolume of Cylinder: 1539.38\n\nEnter length, breadth, height of cuboid: 4 5 6\nVolume of Cuboid: 120.00",explanation:"Method overloading allows same method name with different parameters for different calculations.",year:2025,board:"ICSE Specimen",questionNumber:5},{id:"icse-2025-spec-q6",title:"Pattern - Alphabet Triangle",category:"board-questions",difficulty:"Medium",description:"Write a program to print alphabet triangle pattern.",code:`import java.util.Scanner;

public class AlphabetTriangle {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of rows: ");
        int n = sc.nextInt();
        
        for (int i = 1; i <= n; i++) {
            char ch = 'A';
            // Print spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }
            // Print characters
            for (int k = 1; k <= i; k++) {
                System.out.print(ch + " ");
                ch++;
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter number of rows: 5\n    A \n   A B \n  A B C \n A B C D \nA B C D E",explanation:"Each row prints increasing number of consecutive alphabets starting from A.",year:2025,board:"ICSE Specimen",questionNumber:6},{id:"icse-2025-q1",title:"Bouncy Number",category:"board-questions",difficulty:"Hard",description:"A Bouncy number is one which is neither increasing nor decreasing. Check if a number is Bouncy.",code:`import java.util.Scanner;

public class BouncyNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        int temp = num;
        boolean increasing = true;
        boolean decreasing = true;
        
        int prevDigit = temp % 10;
        temp /= 10;
        
        while (temp > 0) {
            int currDigit = temp % 10;
            
            if (currDigit > prevDigit) {
                decreasing = false;
            }
            if (currDigit < prevDigit) {
                increasing = false;
            }
            
            prevDigit = currDigit;
            temp /= 10;
        }
        
        if (!increasing && !decreasing) {
            System.out.println(num + " is a Bouncy Number");
        } else if (increasing) {
            System.out.println(num + " is an Increasing Number");
        } else {
            System.out.println(num + " is a Decreasing Number");
        }
        sc.close();
    }
}`,output:"Enter a number: 132\n132 is a Bouncy Number",explanation:"132 is neither fully increasing (1<3 but 3>2) nor fully decreasing, so its Bouncy.",year:2025,board:"ICSE",questionNumber:1},{id:"icse-2025-q2",title:"Word Sorting in Sentence",category:"board-questions",difficulty:"Medium",description:"Accept a sentence and arrange words in alphabetical order.",code:`import java.util.Scanner;

public class SortWords {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String sentence = sc.nextLine();
        
        String[] words = sentence.split(" ");
        int n = words.length;
        
        // Bubble sort for words
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (words[j].compareToIgnoreCase(words[j + 1]) > 0) {
                    String temp = words[j];
                    words[j] = words[j + 1];
                    words[j + 1] = temp;
                }
            }
        }
        
        System.out.println("\\nOriginal: " + sentence);
        System.out.print("Sorted: ");
        for (String word : words) {
            System.out.print(word + " ");
        }
        sc.close();
    }
}`,output:"Enter a sentence: THE QUICK BROWN FOX JUMPS\n\nOriginal: THE QUICK BROWN FOX JUMPS\nSorted: BROWN FOX JUMPS QUICK THE",explanation:"Words are extracted and sorted alphabetically using bubble sort with compareToIgnoreCase.",year:2025,board:"ICSE",questionNumber:2},{id:"icse-2025-q3",title:"Matrix Boundary Elements",category:"board-questions",difficulty:"Medium",description:"Input a matrix and display the boundary elements.",code:`import java.util.Scanner;

public class BoundaryElements {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter rows and columns: ");
        int m = sc.nextInt();
        int n = sc.nextInt();
        
        int[][] arr = new int[m][n];
        
        System.out.println("Enter matrix elements:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                arr[i][j] = sc.nextInt();
            }
        }
        
        System.out.println("\\nMatrix:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(arr[i][j] + "\\t");
            }
            System.out.println();
        }
        
        System.out.println("\\nBoundary Elements:");
        int sum = 0;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (i == 0 || i == m - 1 || j == 0 || j == n - 1) {
                    System.out.print(arr[i][j] + " ");
                    sum += arr[i][j];
                }
            }
        }
        System.out.println("\\nSum of boundary elements: " + sum);
        sc.close();
    }
}`,output:"Enter rows and columns: 3 3\nEnter matrix elements:\n1 2 3 4 5 6 7 8 9\n\nMatrix:\n1	2	3\n4	5	6\n7	8	9\n\nBoundary Elements:\n1 2 3 4 6 7 8 9 \nSum of boundary elements: 40",explanation:"Boundary elements are in first row, last row, first column, or last column.",year:2025,board:"ICSE",questionNumber:3},{id:"icse-2025-q4",title:"Frequency of Characters",category:"board-questions",difficulty:"Medium",description:"Accept a string and display frequency of each character.",code:`import java.util.Scanner;

public class CharFrequency {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String str = sc.nextLine().toUpperCase();
        
        // Remove spaces for counting
        String cleaned = str.replace(" ", "");
        
        System.out.println("\\nCharacter Frequencies:");
        
        for (int i = 0; i < cleaned.length(); i++) {
            char ch = cleaned.charAt(i);
            boolean counted = false;
            
            // Check if already counted
            for (int j = 0; j < i; j++) {
                if (cleaned.charAt(j) == ch) {
                    counted = true;
                    break;
                }
            }
            
            if (!counted) {
                int freq = 0;
                for (int k = 0; k < cleaned.length(); k++) {
                    if (cleaned.charAt(k) == ch) {
                        freq++;
                    }
                }
                System.out.println(ch + " = " + freq);
            }
        }
        sc.close();
    }
}`,output:"Enter a string: HELLO WORLD\n\nCharacter Frequencies:\nH = 1\nE = 1\nL = 3\nO = 2\nW = 1\nR = 1\nD = 1",explanation:"Each unique character is counted and displayed with its frequency.",year:2025,board:"ICSE",questionNumber:4},{id:"icse-2025-q5",title:"Inheritance - Student Records",category:"board-questions",difficulty:"Hard",description:"Create a class Student and subclass Result to display student results.",code:`import java.util.Scanner;

class Student {
    String name;
    int rollNo;
    
    void input() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter name: ");
        name = sc.nextLine();
        System.out.print("Enter roll number: ");
        rollNo = sc.nextInt();
    }
    
    void display() {
        System.out.println("Name: " + name);
        System.out.println("Roll No: " + rollNo);
    }
}

class Result extends Student {
    int marks1, marks2, marks3;
    double average;
    
    void inputMarks() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter marks in 3 subjects: ");
        marks1 = sc.nextInt();
        marks2 = sc.nextInt();
        marks3 = sc.nextInt();
        average = (marks1 + marks2 + marks3) / 3.0;
    }
    
    void displayResult() {
        display();
        System.out.println("Marks: " + marks1 + ", " + marks2 + ", " + marks3);
        System.out.println("Average: " + String.format("%.2f", average));
        if (average >= 60)
            System.out.println("Grade: First Division");
        else if (average >= 45)
            System.out.println("Grade: Second Division");
        else if (average >= 33)
            System.out.println("Grade: Third Division");
        else
            System.out.println("Grade: Fail");
    }
}

public class StudentResult {
    public static void main(String[] args) {
        Result r = new Result();
        r.input();
        r.inputMarks();
        System.out.println("\\n--- Student Result ---");
        r.displayResult();
    }
}`,output:"Enter name: John\nEnter roll number: 101\nEnter marks in 3 subjects: 85 90 78\n\n--- Student Result ---\nName: John\nRoll No: 101\nMarks: 85, 90, 78\nAverage: 84.33\nGrade: First Division",explanation:"Result class inherits from Student and adds marks processing functionality.",year:2025,board:"ICSE",questionNumber:5},{id:"icse-2025-q6",title:"Pattern - Diamond Star",category:"board-questions",difficulty:"Medium",description:"Print a diamond pattern using stars.",code:`import java.util.Scanner;

public class DiamondStar {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of rows: ");
        int n = sc.nextInt();
        
        // Upper half
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }
            for (int k = 1; k <= (2 * i - 1); k++) {
                System.out.print("*");
            }
            System.out.println();
        }
        
        // Lower half
        for (int i = n - 1; i >= 1; i--) {
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }
            for (int k = 1; k <= (2 * i - 1); k++) {
                System.out.print("*");
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter number of rows: 5\n    *\n   ***\n  *****\n *******\n*********\n *******\n  *****\n   ***\n    *",explanation:"Diamond is created by printing upper pyramid followed by inverted lower pyramid.",year:2025,board:"ICSE",questionNumber:6},{id:"icse-2024-spec-q1",title:"Fascinating Number",category:"board-questions",difficulty:"Medium",description:"A number is fascinating if it contains all digits 1-9 exactly once when multiplied by 2 and 3 and concatenated.",code:`import java.util.Scanner;

public class FascinatingNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a 3-digit number: ");
        int num = sc.nextInt();
        
        if (num < 100 || num > 999) {
            System.out.println("Not a 3-digit number!");
            sc.close();
            return;
        }
        
        String concat = "" + num + (num * 2) + (num * 3);
        
        if (concat.length() != 9) {
            System.out.println(num + " is NOT a Fascinating Number");
            sc.close();
            return;
        }
        
        boolean fascinating = true;
        for (char c = '1'; c <= '9'; c++) {
            int count = 0;
            for (int i = 0; i < concat.length(); i++) {
                if (concat.charAt(i) == c) count++;
            }
            if (count != 1) {
                fascinating = false;
                break;
            }
        }
        
        System.out.println("Number: " + num);
        System.out.println("Num x 2 = " + (num * 2));
        System.out.println("Num x 3 = " + (num * 3));
        System.out.println("Concatenated: " + concat);
        
        if (fascinating) {
            System.out.println(num + " is a Fascinating Number");
        } else {
            System.out.println(num + " is NOT a Fascinating Number");
        }
        sc.close();
    }
}`,output:"Enter a 3-digit number: 192\nNumber: 192\nNum x 2 = 384\nNum x 3 = 576\nConcatenated: 192384576\n192 is a Fascinating Number",explanation:"192 concatenated with 384 and 576 gives 192384576 which has all digits 1-9 exactly once.",year:2024,board:"ICSE Specimen",questionNumber:1},{id:"icse-2024-spec-q2",title:"Longest Word in Sentence",category:"board-questions",difficulty:"Easy",description:"Find and display the longest word in a sentence.",code:`import java.util.Scanner;

public class LongestWord {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String sentence = sc.nextLine();
        
        String[] words = sentence.split(" ");
        String longest = "";
        
        for (String word : words) {
            if (word.length() > longest.length()) {
                longest = word;
            }
        }
        
        System.out.println("\\nSentence: " + sentence);
        System.out.println("Longest word: " + longest);
        System.out.println("Length: " + longest.length());
        sc.close();
    }
}`,output:"Enter a sentence: PROGRAMMING IS INTERESTING\n\nSentence: PROGRAMMING IS INTERESTING\nLongest word: PROGRAMMING\nLength: 11",explanation:"Iterates through words and tracks the one with maximum length.",year:2024,board:"ICSE Specimen",questionNumber:2},{id:"icse-2024-spec-q3",title:"Matrix Row and Column Sum",category:"board-questions",difficulty:"Medium",description:"Input a matrix and display sum of each row and column.",code:`import java.util.Scanner;

public class MatrixSums {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter matrix size (m x n): ");
        int m = sc.nextInt();
        int n = sc.nextInt();
        
        int[][] arr = new int[m][n];
        
        System.out.println("Enter elements:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                arr[i][j] = sc.nextInt();
            }
        }
        
        System.out.println("\\nMatrix with Row Sums:");
        for (int i = 0; i < m; i++) {
            int rowSum = 0;
            for (int j = 0; j < n; j++) {
                System.out.print(arr[i][j] + "\\t");
                rowSum += arr[i][j];
            }
            System.out.println("| Row " + (i+1) + " Sum = " + rowSum);
        }
        
        System.out.println("\\nColumn Sums:");
        for (int j = 0; j < n; j++) {
            int colSum = 0;
            for (int i = 0; i < m; i++) {
                colSum += arr[i][j];
            }
            System.out.println("Column " + (j+1) + " Sum = " + colSum);
        }
        sc.close();
    }
}`,output:"Enter matrix size (m x n): 3 3\nEnter elements:\n1 2 3 4 5 6 7 8 9\n\nMatrix with Row Sums:\n1	2	3	| Row 1 Sum = 6\n4	5	6	| Row 2 Sum = 15\n7	8	9	| Row 3 Sum = 24\n\nColumn Sums:\nColumn 1 Sum = 12\nColumn 2 Sum = 15\nColumn 3 Sum = 18",explanation:"Two nested loops calculate row sums, then column sums separately.",year:2024,board:"ICSE Specimen",questionNumber:3},{id:"icse-2024-spec-q4",title:"Series: S = x - x²/2 + x³/3 - x⁴/4 + ... + x^n/n",category:"board-questions",difficulty:"Medium",description:"Calculate sum of the given series with alternating signs.",code:`import java.util.Scanner;

public class AlternatingSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter value of x: ");
        double x = sc.nextDouble();
        System.out.print("Enter number of terms n: ");
        int n = sc.nextInt();
        
        double sum = 0;
        int sign = 1;
        
        System.out.print("Series: ");
        for (int i = 1; i <= n; i++) {
            double term = sign * Math.pow(x, i) / i;
            sum += term;
            
            if (i > 1) {
                if (sign == 1) System.out.print(" + ");
                else System.out.print(" - ");
            }
            System.out.print("(" + x + "^" + i + ")/" + i);
            
            sign *= -1;
        }
        
        System.out.println("\\n\\nSum = " + String.format("%.4f", sum));
        sc.close();
    }
}`,output:"Enter value of x: 2\nEnter number of terms n: 5\nSeries: (2.0^1)/1 - (2.0^2)/2 + (2.0^3)/3 - (2.0^4)/4 + (2.0^5)/5\n\nSum = 1.0667",explanation:"Each term alternates between positive and negative, with x raised to power i divided by i.",year:2024,board:"ICSE Specimen",questionNumber:4},{id:"icse-2024-spec-q5",title:"Overloaded Display Methods",category:"board-questions",difficulty:"Medium",description:"Create overloaded display() methods for different data types.",code:`import java.util.Scanner;

public class DisplayOverload {
    
    // Display integer value
    void display(int n) {
        System.out.println("Integer value: " + n);
        if (n % 2 == 0)
            System.out.println(n + " is Even");
        else
            System.out.println(n + " is Odd");
    }
    
    // Display character
    void display(char ch) {
        System.out.println("Character: " + ch);
        if (Character.isUpperCase(ch))
            System.out.println(ch + " is Uppercase");
        else if (Character.isLowerCase(ch))
            System.out.println(ch + " is Lowercase");
        else
            System.out.println(ch + " is not a letter");
    }
    
    // Display string
    void display(String str) {
        System.out.println("String: " + str);
        System.out.println("Length: " + str.length());
        System.out.println("Uppercase: " + str.toUpperCase());
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        DisplayOverload obj = new DisplayOverload();
        
        System.out.print("Enter an integer: ");
        int num = sc.nextInt();
        obj.display(num);
        
        System.out.print("\\nEnter a character: ");
        char ch = sc.next().charAt(0);
        obj.display(ch);
        
        sc.nextLine(); // consume newline
        System.out.print("\\nEnter a string: ");
        String str = sc.nextLine();
        obj.display(str);
        
        sc.close();
    }
}`,output:"Enter an integer: 42\nInteger value: 42\n42 is Even\n\nEnter a character: A\nCharacter: A\nA is Uppercase\n\nEnter a string: hello world\nString: hello world\nLength: 11\nUppercase: HELLO WORLD",explanation:"Three overloaded display() methods handle int, char, and String parameters differently.",year:2024,board:"ICSE Specimen",questionNumber:5},{id:"icse-2024-spec-q6",title:"Pattern - Number Triangle",category:"board-questions",difficulty:"Easy",description:"Print a number triangle pattern.",code:`import java.util.Scanner;

public class NumberTriangle {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of rows: ");
        int n = sc.nextInt();
        
        for (int i = 1; i <= n; i++) {
            // Print spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }
            // Print numbers
            for (int k = 1; k <= i; k++) {
                System.out.print(k + " ");
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter number of rows: 5\n    1 \n   1 2 \n  1 2 3 \n 1 2 3 4 \n1 2 3 4 5",explanation:"Each row prints numbers from 1 to the row number with leading spaces.",year:2024,board:"ICSE Specimen",questionNumber:6},{id:"icse-2024-q1",title:"Unique Number",category:"board-questions",difficulty:"Medium",description:"A unique number has all different digits. Write a program to check if a number is unique.",code:`import java.util.Scanner;

public class UniqueNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        int temp = num;
        boolean isUnique = true;
        
        while (temp > 0 && isUnique) {
            int digit = temp % 10;
            int rest = temp / 10;
            
            while (rest > 0) {
                if (rest % 10 == digit) {
                    isUnique = false;
                    break;
                }
                rest /= 10;
            }
            temp /= 10;
        }
        
        if (isUnique) {
            System.out.println(num + " is a Unique Number");
        } else {
            System.out.println(num + " is NOT a Unique Number");
        }
        sc.close();
    }
}`,output:"Enter a number: 7364\n7364 is a Unique Number",explanation:"Each digit is compared with all other digits to ensure no repetition.",year:2024,board:"ICSE",questionNumber:1},{id:"icse-2024-q2",title:"Pig Latin Converter",category:"board-questions",difficulty:"Medium",description:'Convert a word to its Pig Latin form by moving consonants before first vowel to end and adding "ay".',code:`import java.util.Scanner;

public class PigLatin {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a word: ");
        String word = sc.nextLine().toUpperCase();
        
        String vowels = "AEIOU";
        int vowelIndex = -1;
        
        // Find first vowel position
        for (int i = 0; i < word.length(); i++) {
            if (vowels.indexOf(word.charAt(i)) != -1) {
                vowelIndex = i;
                break;
            }
        }
        
        String pigLatin;
        if (vowelIndex == 0) {
            // Starts with vowel
            pigLatin = word + "YAY";
        } else if (vowelIndex > 0) {
            // Starts with consonant
            pigLatin = word.substring(vowelIndex) + 
                       word.substring(0, vowelIndex) + "AY";
        } else {
            // No vowel found
            pigLatin = word + "AY";
        }
        
        System.out.println("Original: " + word);
        System.out.println("Pig Latin: " + pigLatin);
        sc.close();
    }
}`,output:"Enter a word: SCHOOL\nOriginal: SCHOOL\nPig Latin: OOLSCHAY",explanation:"SCH (consonants before first vowel O) moved to end with AY suffix.",year:2024,board:"ICSE",questionNumber:2},{id:"icse-2024-q3",title:"Matrix Mirror Image",category:"board-questions",difficulty:"Medium",description:"Display the mirror image of a matrix by reversing each row.",code:`import java.util.Scanner;

public class MatrixMirror {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter rows and columns: ");
        int m = sc.nextInt();
        int n = sc.nextInt();
        
        int[][] arr = new int[m][n];
        
        System.out.println("Enter matrix elements:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                arr[i][j] = sc.nextInt();
            }
        }
        
        System.out.println("\\nOriginal Matrix:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(arr[i][j] + "\\t");
            }
            System.out.println();
        }
        
        System.out.println("\\nMirror Image:");
        for (int i = 0; i < m; i++) {
            for (int j = n - 1; j >= 0; j--) {
                System.out.print(arr[i][j] + "\\t");
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter rows and columns: 3 3\nEnter matrix elements:\n1 2 3 4 5 6 7 8 9\n\nOriginal Matrix:\n1	2	3\n4	5	6\n7	8	9\n\nMirror Image:\n3	2	1\n6	5	4\n9	8	7",explanation:"Mirror image is obtained by printing each row in reverse order.",year:2024,board:"ICSE",questionNumber:3},{id:"icse-2024-q4",title:"Remove Duplicate Characters",category:"board-questions",difficulty:"Medium",description:"Remove duplicate characters from a string.",code:`import java.util.Scanner;

public class RemoveDuplicates {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String str = sc.nextLine();
        
        String result = "";
        
        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            
            // Check if character already exists in result
            boolean exists = false;
            for (int j = 0; j < result.length(); j++) {
                if (result.charAt(j) == ch) {
                    exists = true;
                    break;
                }
            }
            
            if (!exists) {
                result += ch;
            }
        }
        
        System.out.println("Original: " + str);
        System.out.println("After removing duplicates: " + result);
        sc.close();
    }
}`,output:"Enter a string: MISSISSIPPI\nOriginal: MISSISSIPPI\nAfter removing duplicates: MISP",explanation:"Each character is added to result only if it does not already exist.",year:2024,board:"ICSE",questionNumber:4},{id:"icse-2024-q5",title:"Constructor Overloading - Area",category:"board-questions",difficulty:"Medium",description:"Create a class with overloaded constructors to calculate area of different shapes.",code:`import java.util.Scanner;

class Area {
    double area;
    
    // Constructor for square
    Area(int side) {
        area = side * side;
        System.out.println("Area of Square (side=" + side + "): " + area);
    }
    
    // Constructor for rectangle
    Area(int length, int breadth) {
        area = length * breadth;
        System.out.println("Area of Rectangle (" + length + "x" + breadth + "): " + area);
    }
    
    // Constructor for circle
    Area(double radius) {
        area = Math.PI * radius * radius;
        System.out.println("Area of Circle (radius=" + radius + "): " + String.format("%.2f", area));
    }
}

public class AreaCalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        
        System.out.print("Enter side of square: ");
        int side = sc.nextInt();
        Area sq = new Area(side);
        
        System.out.print("\\nEnter length and breadth of rectangle: ");
        int l = sc.nextInt();
        int b = sc.nextInt();
        Area rect = new Area(l, b);
        
        System.out.print("\\nEnter radius of circle: ");
        double r = sc.nextDouble();
        Area circle = new Area(r);
        
        sc.close();
    }
}`,output:"Enter side of square: 5\nArea of Square (side=5): 25.0\n\nEnter length and breadth of rectangle: 4 6\nArea of Rectangle (4x6): 24.0\n\nEnter radius of circle: 7\nArea of Circle (radius=7.0): 153.94",explanation:"Three constructors with different parameters calculate areas of square, rectangle, and circle.",year:2024,board:"ICSE",questionNumber:5},{id:"icse-2024-q6",title:"Pattern - Inverted Half Pyramid",category:"board-questions",difficulty:"Easy",description:"Print an inverted half pyramid of numbers.",code:`import java.util.Scanner;

public class InvertedPyramid {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of rows: ");
        int n = sc.nextInt();
        
        for (int i = n; i >= 1; i--) {
            for (int j = 1; j <= i; j++) {
                System.out.print(j + " ");
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter number of rows: 5\n1 2 3 4 5 \n1 2 3 4 \n1 2 3 \n1 2 \n1",explanation:"Each row prints numbers from 1 to i, where i decreases from n to 1.",year:2024,board:"ICSE",questionNumber:6},{id:"icse-2023-q1",title:"Circular Prime",category:"board-questions",difficulty:"Hard",description:"A circular prime remains prime under all rotations of its digits.",code:`import java.util.Scanner;

public class CircularPrime {
    
    static boolean isPrime(int n) {
        if (n <= 1) return false;
        if (n == 2) return true;
        if (n % 2 == 0) return false;
        for (int i = 3; i <= Math.sqrt(n); i += 2) {
            if (n % i == 0) return false;
        }
        return true;
    }
    
    static int countDigits(int n) {
        int count = 0;
        while (n > 0) {
            count++;
            n /= 10;
        }
        return count;
    }
    
    static int rotate(int n) {
        int digits = countDigits(n);
        int lastDigit = n % 10;
        int remaining = n / 10;
        return (int)(lastDigit * Math.pow(10, digits - 1)) + remaining;
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        int digits = countDigits(num);
        int temp = num;
        boolean isCircular = true;
        
        System.out.println("\\nRotations:");
        for (int i = 0; i < digits; i++) {
            System.out.print(temp);
            if (isPrime(temp)) {
                System.out.println(" -> Prime");
            } else {
                System.out.println(" -> Not Prime");
                isCircular = false;
            }
            temp = rotate(temp);
        }
        
        if (isCircular) {
            System.out.println("\\n" + num + " is a CIRCULAR PRIME");
        } else {
            System.out.println("\\n" + num + " is NOT a Circular Prime");
        }
        sc.close();
    }
}`,output:"Enter a number: 197\n\nRotations:\n197 -> Prime\n719 -> Prime\n971 -> Prime\n\n197 is a CIRCULAR PRIME",explanation:"197 rotated gives 719, then 971. All three are prime, so 197 is a circular prime.",year:2023,board:"ICSE",questionNumber:1},{id:"icse-2023-q2",title:"Sentence - Count Words Starting with Vowel",category:"board-questions",difficulty:"Easy",description:"Count words in a sentence that start with a vowel.",code:`import java.util.Scanner;

public class VowelWords {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String sentence = sc.nextLine().toUpperCase();
        
        String[] words = sentence.split(" ");
        String vowels = "AEIOU";
        int count = 0;
        
        System.out.println("\\nWords starting with vowel:");
        for (String word : words) {
            if (word.length() > 0 && vowels.indexOf(word.charAt(0)) != -1) {
                System.out.println("  " + word);
                count++;
            }
        }
        
        System.out.println("\\nTotal words starting with vowel: " + count);
        sc.close();
    }
}`,output:"Enter a sentence: AN APPLE A DAY KEEPS ILLNESS AWAY\n\nWords starting with vowel:\n  AN\n  APPLE\n  A\n  ILLNESS\n  AWAY\n\nTotal words starting with vowel: 5",explanation:"Each word is checked if its first character is a vowel.",year:2023,board:"ICSE",questionNumber:2},{id:"icse-2023-q3",title:"Matrix Transpose",category:"board-questions",difficulty:"Medium",description:"Find the transpose of a matrix (rows become columns).",code:`import java.util.Scanner;

public class MatrixTranspose {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter rows and columns: ");
        int m = sc.nextInt();
        int n = sc.nextInt();
        
        int[][] arr = new int[m][n];
        int[][] transpose = new int[n][m];
        
        System.out.println("Enter matrix elements:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                arr[i][j] = sc.nextInt();
            }
        }
        
        // Create transpose
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                transpose[j][i] = arr[i][j];
            }
        }
        
        System.out.println("\\nOriginal Matrix (" + m + "x" + n + "):");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(arr[i][j] + "\\t");
            }
            System.out.println();
        }
        
        System.out.println("\\nTranspose Matrix (" + n + "x" + m + "):");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                System.out.print(transpose[i][j] + "\\t");
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter rows and columns: 2 3\nEnter matrix elements:\n1 2 3 4 5 6\n\nOriginal Matrix (2x3):\n1	2	3\n4	5	6\n\nTranspose Matrix (3x2):\n1	4\n2	5\n3	6",explanation:"Transpose swaps rows and columns: element at [i][j] moves to [j][i].",year:2023,board:"ICSE",questionNumber:3},{id:"icse-2023-q4",title:"Palindrome Sentence",category:"board-questions",difficulty:"Medium",description:"Check if a sentence is a palindrome (ignoring spaces).",code:`import java.util.Scanner;

public class PalindromeSentence {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String sentence = sc.nextLine();
        
        // Remove spaces and convert to uppercase
        String cleaned = "";
        for (int i = 0; i < sentence.length(); i++) {
            char ch = sentence.charAt(i);
            if (ch != ' ') {
                cleaned += Character.toUpperCase(ch);
            }
        }
        
        // Reverse cleaned string
        String reversed = "";
        for (int i = cleaned.length() - 1; i >= 0; i--) {
            reversed += cleaned.charAt(i);
        }
        
        System.out.println("\\nOriginal: " + sentence);
        System.out.println("Cleaned: " + cleaned);
        System.out.println("Reversed: " + reversed);
        
        if (cleaned.equals(reversed)) {
            System.out.println("\\nThe sentence IS a Palindrome!");
        } else {
            System.out.println("\\nThe sentence is NOT a Palindrome");
        }
        sc.close();
    }
}`,output:"Enter a sentence: WAS IT A CAR OR A CAT I SAW\n\nOriginal: WAS IT A CAR OR A CAT I SAW\nCleaned: WASITACARORACATISAW\nReversed: WASITACARORACATISAW\n\nThe sentence IS a Palindrome!",explanation:"After removing spaces, the string reads same forwards and backwards.",year:2023,board:"ICSE",questionNumber:4},{id:"icse-2023-q5",title:"Overloaded Prime Methods",category:"board-questions",difficulty:"Medium",description:"Create overloaded methods to check prime and print primes in range.",code:`import java.util.Scanner;

public class PrimeOverload {
    
    // Check if a number is prime
    boolean isPrime(int n) {
        if (n <= 1) return false;
        if (n == 2) return true;
        if (n % 2 == 0) return false;
        for (int i = 3; i <= Math.sqrt(n); i += 2) {
            if (n % i == 0) return false;
        }
        return true;
    }
    
    // Print all primes in a range
    void isPrime(int start, int end) {
        System.out.println("Prime numbers between " + start + " and " + end + ":");
        int count = 0;
        for (int i = start; i <= end; i++) {
            if (isPrime(i)) {
                System.out.print(i + " ");
                count++;
            }
        }
        System.out.println("\\nTotal prime numbers: " + count);
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        PrimeOverload obj = new PrimeOverload();
        
        System.out.print("Enter a number to check: ");
        int num = sc.nextInt();
        if (obj.isPrime(num)) {
            System.out.println(num + " is Prime\\n");
        } else {
            System.out.println(num + " is NOT Prime\\n");
        }
        
        System.out.print("Enter range (start end): ");
        int a = sc.nextInt();
        int b = sc.nextInt();
        obj.isPrime(a, b);
        
        sc.close();
    }
}`,output:"Enter a number to check: 17\n17 is Prime\n\nEnter range (start end): 10 50\nPrime numbers between 10 and 50:\n11 13 17 19 23 29 31 37 41 43 47 \nTotal prime numbers: 11",explanation:"First method checks single number, second prints all primes in given range.",year:2023,board:"ICSE",questionNumber:5},{id:"icse-2023-q6",title:"Pattern - Pascal Triangle",category:"board-questions",difficulty:"Hard",description:"Print Pascals Triangle where each number is sum of two numbers above it.",code:`import java.util.Scanner;

public class PascalTriangle {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of rows: ");
        int n = sc.nextInt();
        
        System.out.println("\\nPascal's Triangle:");
        for (int i = 0; i < n; i++) {
            // Print spaces for alignment
            for (int s = 0; s < n - i - 1; s++) {
                System.out.print("   ");
            }
            
            int number = 1;
            for (int j = 0; j <= i; j++) {
                System.out.printf("%6d", number);
                number = number * (i - j) / (j + 1);
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter number of rows: 6\n\nPascal's Triangle:\n               1\n            1     1\n         1     2     1\n      1     3     3     1\n   1     4     6     4     1\n1     5    10    10     5     1",explanation:"Each element is calculated using the formula: C(n,r) = C(n,r-1) * (n-r+1) / r",year:2023,board:"ICSE",questionNumber:6},{id:"icse-2022-q1",title:"Smith Number",category:"board-questions",difficulty:"Hard",description:"A Smith number has sum of digits equal to sum of digits of its prime factors.",code:`import java.util.Scanner;

public class SmithNumber {
    
    static int sumOfDigits(int n) {
        int sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        return sum;
    }
    
    static int sumOfPrimeFactorDigits(int n) {
        int sum = 0;
        int factor = 2;
        
        while (n > 1) {
            while (n % factor == 0) {
                sum += sumOfDigits(factor);
                n /= factor;
            }
            factor++;
        }
        return sum;
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        int digitSum = sumOfDigits(num);
        int factorDigitSum = sumOfPrimeFactorDigits(num);
        
        System.out.println("\\nNumber: " + num);
        System.out.println("Sum of digits: " + digitSum);
        System.out.println("Sum of prime factor digits: " + factorDigitSum);
        
        if (digitSum == factorDigitSum && num > 1) {
            System.out.println(num + " is a SMITH NUMBER");
        } else {
            System.out.println(num + " is NOT a Smith Number");
        }
        sc.close();
    }
}`,output:"Enter a number: 666\n\nNumber: 666\nSum of digits: 18\nSum of prime factor digits: 18\n666 is a SMITH NUMBER",explanation:"666 = 2 x 3 x 3 x 37. Sum of factor digits: 2+3+3+3+7=18. Sum of 666 digits: 6+6+6=18.",year:2022,board:"ICSE",questionNumber:1},{id:"icse-2022-q2",title:"String Compression",category:"board-questions",difficulty:"Medium",description:"Compress a string by counting consecutive characters.",code:`import java.util.Scanner;

public class StringCompression {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String str = sc.nextLine();
        
        String compressed = "";
        int count = 1;
        
        for (int i = 0; i < str.length(); i++) {
            if (i + 1 < str.length() && str.charAt(i) == str.charAt(i + 1)) {
                count++;
            } else {
                compressed += str.charAt(i);
                if (count > 1) {
                    compressed += count;
                }
                count = 1;
            }
        }
        
        System.out.println("\\nOriginal: " + str);
        System.out.println("Compressed: " + compressed);
        
        if (compressed.length() < str.length()) {
            System.out.println("Compression successful! Saved " + 
                (str.length() - compressed.length()) + " characters.");
        } else {
            System.out.println("Compression not effective for this string.");
        }
        sc.close();
    }
}`,output:"Enter a string: AABBBCCCCDDDD\n\nOriginal: AABBBCCCCDDDD\nCompressed: A2B3C4D4\nCompression successful! Saved 5 characters.",explanation:"Consecutive identical characters are replaced by character followed by count.",year:2022,board:"ICSE",questionNumber:2},{id:"icse-2022-q3",title:"Matrix Left Diagonal Sort",category:"board-questions",difficulty:"Hard",description:"Sort the left diagonal elements of a square matrix in ascending order.",code:`import java.util.Scanner;

public class DiagonalSort {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter matrix size (n x n): ");
        int n = sc.nextInt();
        
        int[][] matrix = new int[n][n];
        
        System.out.println("Enter matrix elements:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }
        
        // Extract diagonal elements
        int[] diagonal = new int[n];
        for (int i = 0; i < n; i++) {
            diagonal[i] = matrix[i][i];
        }
        
        // Sort diagonal (Bubble sort)
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (diagonal[j] > diagonal[j + 1]) {
                    int temp = diagonal[j];
                    diagonal[j] = diagonal[j + 1];
                    diagonal[j + 1] = temp;
                }
            }
        }
        
        // Put sorted diagonal back
        for (int i = 0; i < n; i++) {
            matrix[i][i] = diagonal[i];
        }
        
        System.out.println("\\nMatrix with sorted diagonal:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(matrix[i][j] + "\\t");
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter matrix size (n x n): 3\nEnter matrix elements:\n9 2 3 4 7 6 1 8 5\n\nMatrix with sorted diagonal:\n5	2	3\n4	7	6\n1	8	9",explanation:"Diagonal elements [9,7,5] are extracted, sorted to [5,7,9], and placed back.",year:2022,board:"ICSE",questionNumber:3},{id:"icse-2022-q4",title:"Sentence - Word with Maximum Vowels",category:"board-questions",difficulty:"Medium",description:"Find the word with maximum number of vowels in a sentence.",code:`import java.util.Scanner;

public class MaxVowelWord {
    
    static int countVowels(String word) {
        String vowels = "AEIOUaeiou";
        int count = 0;
        for (int i = 0; i < word.length(); i++) {
            if (vowels.indexOf(word.charAt(i)) != -1) {
                count++;
            }
        }
        return count;
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String sentence = sc.nextLine();
        
        String[] words = sentence.split(" ");
        String maxWord = "";
        int maxVowels = 0;
        
        System.out.println("\\nWord-wise vowel count:");
        for (String word : words) {
            int vowelCount = countVowels(word);
            System.out.println("  " + word + " -> " + vowelCount + " vowels");
            
            if (vowelCount > maxVowels) {
                maxVowels = vowelCount;
                maxWord = word;
            }
        }
        
        System.out.println("\\nWord with maximum vowels: " + maxWord);
        System.out.println("Vowel count: " + maxVowels);
        sc.close();
    }
}`,output:"Enter a sentence: EDUCATION IS IMPORTANT\n\nWord-wise vowel count:\n  EDUCATION -> 5 vowels\n  IS -> 1 vowels\n  IMPORTANT -> 3 vowels\n\nWord with maximum vowels: EDUCATION\nVowel count: 5",explanation:"Each word is analyzed for vowel count, and the word with maximum is identified.",year:2022,board:"ICSE",questionNumber:4},{id:"icse-2022-q5",title:"Inheritance - Employee Salary",category:"board-questions",difficulty:"Hard",description:"Create Employee class and Manager subclass to calculate salaries.",code:`import java.util.Scanner;

class Employee {
    String name;
    int empId;
    double basicSalary;
    
    void input() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter name: ");
        name = sc.nextLine();
        System.out.print("Enter employee ID: ");
        empId = sc.nextInt();
        System.out.print("Enter basic salary: ");
        basicSalary = sc.nextDouble();
    }
    
    double calculateSalary() {
        double hra = 0.20 * basicSalary;
        double da = 0.10 * basicSalary;
        return basicSalary + hra + da;
    }
    
    void display() {
        System.out.println("\\nEmployee Details:");
        System.out.println("Name: " + name);
        System.out.println("ID: " + empId);
        System.out.println("Basic Salary: " + basicSalary);
        System.out.println("Total Salary: " + calculateSalary());
    }
}

class Manager extends Employee {
    double bonus;
    
    void inputBonus() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter bonus amount: ");
        bonus = sc.nextDouble();
    }
    
    @Override
    double calculateSalary() {
        return super.calculateSalary() + bonus;
    }
    
    @Override
    void display() {
        System.out.println("\\nManager Details:");
        System.out.println("Name: " + name);
        System.out.println("ID: " + empId);
        System.out.println("Basic Salary: " + basicSalary);
        System.out.println("Bonus: " + bonus);
        System.out.println("Total Salary: " + calculateSalary());
    }
}

public class SalarySystem {
    public static void main(String[] args) {
        Manager m = new Manager();
        m.input();
        m.inputBonus();
        m.display();
    }
}`,output:"Enter name: John Smith\nEnter employee ID: 101\nEnter basic salary: 50000\nEnter bonus amount: 10000\n\nManager Details:\nName: John Smith\nID: 101\nBasic Salary: 50000.0\nBonus: 10000.0\nTotal Salary: 75000.0",explanation:"Manager inherits from Employee and adds bonus. Total = Basic + 20%HRA + 10%DA + Bonus.",year:2022,board:"ICSE",questionNumber:5},{id:"icse-2022-q6",title:"Pattern - Hollow Square",category:"board-questions",difficulty:"Easy",description:"Print a hollow square pattern of stars.",code:`import java.util.Scanner;

public class HollowSquare {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter size: ");
        int n = sc.nextInt();
        
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
                if (i == 1 || i == n || j == 1 || j == n) {
                    System.out.print("* ");
                } else {
                    System.out.print("  ");
                }
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter size: 5\n* * * * * \n*       * \n*       * \n*       * \n* * * * *",explanation:"Stars are printed only on the boundary (first/last row and first/last column).",year:2022,board:"ICSE",questionNumber:6},{id:"icse-2021-q1",title:"Saddle Point in Matrix",category:"board-questions",difficulty:"Hard",description:"Find saddle point - minimum in its row and maximum in its column.",code:`import java.util.Scanner;

public class SaddlePoint {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter matrix size (n x n): ");
        int n = sc.nextInt();
        int[][] matrix = new int[n][n];
        
        System.out.println("Enter matrix elements:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }
        
        System.out.println("\\nMatrix:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(matrix[i][j] + "\\t");
            }
            System.out.println();
        }
        
        boolean found = false;
        
        for (int i = 0; i < n; i++) {
            // Find minimum in row i
            int minVal = matrix[i][0];
            int minCol = 0;
            for (int j = 1; j < n; j++) {
                if (matrix[i][j] < minVal) {
                    minVal = matrix[i][j];
                    minCol = j;
                }
            }
            
            // Check if it's maximum in its column
            boolean isMax = true;
            for (int k = 0; k < n; k++) {
                if (matrix[k][minCol] > minVal) {
                    isMax = false;
                    break;
                }
            }
            
            if (isMax) {
                System.out.println("\\nSaddle Point: " + minVal + 
                    " at position [" + i + "][" + minCol + "]");
                found = true;
            }
        }
        
        if (!found) {
            System.out.println("\\nNo Saddle Point found");
        }
        sc.close();
    }
}`,output:"Enter matrix size (n x n): 3\nEnter matrix elements:\n1 2 3 4 5 6 7 8 9\n\nMatrix:\n1	2	3\n4	5	6\n7	8	9\n\nSaddle Point: 7 at position [2][0]",explanation:"7 is minimum in row 2 (7,8,9) and maximum in column 0 (1,4,7).",year:2021,board:"ICSE",questionNumber:1},{id:"icse-2021-q2",title:"KaprekarNumber",category:"board-questions",difficulty:"Medium",description:"A Kaprekar number when squared can be split into two parts that sum to original.",code:`import java.util.Scanner;

public class KaprekarNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        long square = (long) num * num;
        String sqStr = String.valueOf(square);
        
        System.out.println("Number: " + num);
        System.out.println("Square: " + square);
        
        boolean isKaprekar = false;
        
        for (int i = 1; i < sqStr.length(); i++) {
            String leftPart = sqStr.substring(0, i);
            String rightPart = sqStr.substring(i);
            
            long left = Long.parseLong(leftPart);
            long right = rightPart.isEmpty() ? 0 : Long.parseLong(rightPart);
            
            if (right > 0 && left + right == num) {
                System.out.println("Split: " + left + " + " + right + " = " + num);
                isKaprekar = true;
                break;
            }
        }
        
        if (isKaprekar) {
            System.out.println(num + " is a KAPREKAR NUMBER");
        } else {
            System.out.println(num + " is NOT a Kaprekar Number");
        }
        sc.close();
    }
}`,output:"Enter a number: 45\nNumber: 45\nSquare: 2025\nSplit: 20 + 25 = 45\n45 is a KAPREKAR NUMBER",explanation:"45² = 2025. Split as 20+25 = 45. So 45 is a Kaprekar number.",year:2021,board:"ICSE",questionNumber:2},{id:"icse-2021-q3",title:"Sentence - Replace Word",category:"board-questions",difficulty:"Medium",description:"Replace a specific word in a sentence with another word.",code:`import java.util.Scanner;

public class ReplaceWord {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String sentence = sc.nextLine();
        System.out.print("Enter word to find: ");
        String findWord = sc.nextLine();
        System.out.print("Enter replacement word: ");
        String replaceWord = sc.nextLine();
        
        String[] words = sentence.split(" ");
        String result = "";
        int count = 0;
        
        for (int i = 0; i < words.length; i++) {
            if (words[i].equalsIgnoreCase(findWord)) {
                result += replaceWord;
                count++;
            } else {
                result += words[i];
            }
            if (i < words.length - 1) {
                result += " ";
            }
        }
        
        System.out.println("\\nOriginal: " + sentence);
        System.out.println("Modified: " + result);
        System.out.println("Replacements made: " + count);
        sc.close();
    }
}`,output:"Enter a sentence: THE CAT SAT ON THE MAT\nEnter word to find: THE\nEnter replacement word: A\n\nOriginal: THE CAT SAT ON THE MAT\nModified: A CAT SAT ON A MAT\nReplacements made: 2",explanation:"Each occurrence of the target word is replaced with the new word.",year:2021,board:"ICSE",questionNumber:3},{id:"icse-2021-q4",title:"Binary Search",category:"board-questions",difficulty:"Medium",description:"Search for an element in a sorted array using binary search.",code:`import java.util.Scanner;

public class BinarySearch {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter array size: ");
        int n = sc.nextInt();
        int[] arr = new int[n];
        
        System.out.println("Enter " + n + " sorted elements:");
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        
        System.out.print("Enter element to search: ");
        int key = sc.nextInt();
        
        int left = 0, right = n - 1;
        int position = -1;
        int iterations = 0;
        
        System.out.println("\\nSearching for " + key + "...");
        
        while (left <= right) {
            iterations++;
            int mid = (left + right) / 2;
            System.out.println("Iteration " + iterations + ": Checking index " + mid + " (value: " + arr[mid] + ")");
            
            if (arr[mid] == key) {
                position = mid;
                break;
            } else if (arr[mid] < key) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        if (position != -1) {
            System.out.println("\\nElement " + key + " found at index: " + position);
        } else {
            System.out.println("\\nElement " + key + " not found");
        }
        System.out.println("Total iterations: " + iterations);
        sc.close();
    }
}`,output:"Enter array size: 8\nEnter 8 sorted elements:\n2 5 8 12 16 23 38 56\nEnter element to search: 23\n\nSearching for 23...\nIteration 1: Checking index 3 (value: 12)\nIteration 2: Checking index 5 (value: 23)\n\nElement 23 found at index: 5\nTotal iterations: 2",explanation:"Binary search repeatedly divides the search space in half, achieving O(log n) complexity.",year:2021,board:"ICSE",questionNumber:4},{id:"icse-2021-q5",title:"Method Overloading - Calculate",category:"board-questions",difficulty:"Medium",description:"Create overloaded calculate methods for different operations.",code:`import java.util.Scanner;

public class Calculator {
    
    // Calculate area of square
    double calculate(int side) {
        return side * side;
    }
    
    // Calculate area of rectangle
    double calculate(int length, int breadth) {
        return length * breadth;
    }
    
    // Calculate average of array
    double calculate(int[] arr) {
        double sum = 0;
        for (int val : arr) {
            sum += val;
        }
        return sum / arr.length;
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Calculator calc = new Calculator();
        
        System.out.print("Enter side of square: ");
        int side = sc.nextInt();
        System.out.println("Area of square: " + calc.calculate(side));
        
        System.out.print("\\nEnter length and breadth: ");
        int l = sc.nextInt();
        int b = sc.nextInt();
        System.out.println("Area of rectangle: " + calc.calculate(l, b));
        
        System.out.print("\\nEnter array size: ");
        int n = sc.nextInt();
        int[] arr = new int[n];
        System.out.println("Enter " + n + " numbers:");
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        System.out.println("Average: " + calc.calculate(arr));
        
        sc.close();
    }
}`,output:"Enter side of square: 5\nArea of square: 25.0\n\nEnter length and breadth: 4 6\nArea of rectangle: 24.0\n\nEnter array size: 5\nEnter 5 numbers:\n10 20 30 40 50\nAverage: 30.0",explanation:"Three overloaded methods perform different calculations based on parameters.",year:2021,board:"ICSE",questionNumber:5},{id:"icse-2021-q6",title:"Pattern - Number Pyramid",category:"board-questions",difficulty:"Easy",description:"Print a number pyramid pattern.",code:`import java.util.Scanner;

public class NumberPyramid {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of rows: ");
        int n = sc.nextInt();
        
        for (int i = 1; i <= n; i++) {
            // Print spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print("  ");
            }
            // Print numbers
            for (int k = 1; k <= i; k++) {
                System.out.print(i + "   ");
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter number of rows: 5\n        1   \n      2   2   \n    3   3   3   \n  4   4   4   4   \n5   5   5   5   5",explanation:"Each row prints the row number repeated i times with proper spacing.",year:2021,board:"ICSE",questionNumber:6},{id:"icse-2020-q1",title:"Merge Two Sorted Arrays",category:"board-questions",difficulty:"Medium",description:"Merge two sorted arrays into a single sorted array.",code:`import java.util.Scanner;

public class MergeArrays {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        
        System.out.print("Enter size of first array: ");
        int m = sc.nextInt();
        int[] arr1 = new int[m];
        System.out.println("Enter " + m + " sorted elements:");
        for (int i = 0; i < m; i++) {
            arr1[i] = sc.nextInt();
        }
        
        System.out.print("\\nEnter size of second array: ");
        int n = sc.nextInt();
        int[] arr2 = new int[n];
        System.out.println("Enter " + n + " sorted elements:");
        for (int i = 0; i < n; i++) {
            arr2[i] = sc.nextInt();
        }
        
        int[] merged = new int[m + n];
        int i = 0, j = 0, k = 0;
        
        while (i < m && j < n) {
            if (arr1[i] <= arr2[j]) {
                merged[k++] = arr1[i++];
            } else {
                merged[k++] = arr2[j++];
            }
        }
        
        while (i < m) merged[k++] = arr1[i++];
        while (j < n) merged[k++] = arr2[j++];
        
        System.out.println("\\nFirst array: ");
        for (int val : arr1) System.out.print(val + " ");
        System.out.println("\\nSecond array: ");
        for (int val : arr2) System.out.print(val + " ");
        System.out.println("\\n\\nMerged array: ");
        for (int val : merged) System.out.print(val + " ");
        sc.close();
    }
}`,output:"Enter size of first array: 4\nEnter 4 sorted elements:\n1 3 5 7\n\nEnter size of second array: 3\nEnter 3 sorted elements:\n2 4 6\n\nFirst array: \n1 3 5 7 \nSecond array: \n2 4 6 \n\nMerged array: \n1 2 3 4 5 6 7",explanation:"Two-pointer technique efficiently merges sorted arrays in O(m+n) time.",year:2020,board:"ICSE",questionNumber:1},{id:"icse-2020-q2",title:"Perfect Square Palindrome",category:"board-questions",difficulty:"Medium",description:"Check if a number is both a perfect square and a palindrome.",code:`import java.util.Scanner;

public class PerfectSquarePalindrome {
    
    static boolean isPerfectSquare(int n) {
        int sqrt = (int) Math.sqrt(n);
        return sqrt * sqrt == n;
    }
    
    static boolean isPalindrome(int n) {
        int original = n;
        int reversed = 0;
        while (n > 0) {
            reversed = reversed * 10 + n % 10;
            n /= 10;
        }
        return original == reversed;
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        boolean square = isPerfectSquare(num);
        boolean palindrome = isPalindrome(num);
        
        System.out.println("\\nNumber: " + num);
        System.out.println("Perfect Square: " + (square ? "Yes" : "No"));
        System.out.println("Palindrome: " + (palindrome ? "Yes" : "No"));
        
        if (square && palindrome) {
            System.out.println("\\n" + num + " is BOTH a Perfect Square and Palindrome!");
        } else {
            System.out.println("\\n" + num + " is not both conditions.");
        }
        sc.close();
    }
}`,output:"Enter a number: 121\n\nNumber: 121\nPerfect Square: Yes\nPalindrome: Yes\n\n121 is BOTH a Perfect Square and Palindrome!",explanation:"121 = 11² (perfect square) and reads same forwards/backwards (palindrome).",year:2020,board:"ICSE",questionNumber:2},{id:"icse-2020-q3",title:"String Initials Extraction",category:"board-questions",difficulty:"Easy",description:"Extract initials from a full name.",code:`import java.util.Scanner;

public class NameInitials {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter full name: ");
        String name = sc.nextLine().trim();
        
        String[] parts = name.split("\\\\s+");
        String initials = "";
        String lastName = "";
        
        for (int i = 0; i < parts.length; i++) {
            if (i == parts.length - 1) {
                lastName = parts[i].substring(0, 1).toUpperCase() + 
                          parts[i].substring(1).toLowerCase();
            } else {
                initials += Character.toUpperCase(parts[i].charAt(0)) + ".";
            }
        }
        
        String formatted = initials + " " + lastName;
        
        System.out.println("\\nOriginal Name: " + name);
        System.out.println("Formatted: " + formatted);
        sc.close();
    }
}`,output:"Enter full name: MOHANDAS KARAMCHAND GANDHI\n\nOriginal Name: MOHANDAS KARAMCHAND GANDHI\nFormatted: M.K. Gandhi",explanation:"First letters of all names except last become initials, last name is capitalized.",year:2020,board:"ICSE",questionNumber:3},{id:"icse-2020-q4",title:"Series: S = 1/a + 2/a² + 3/a³ + ... + n/aⁿ",category:"board-questions",difficulty:"Medium",description:"Calculate the sum of the given series.",code:`import java.util.Scanner;

public class SeriesSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter value of a: ");
        double a = sc.nextDouble();
        System.out.print("Enter number of terms n: ");
        int n = sc.nextInt();
        
        double sum = 0;
        
        System.out.print("\\nSeries: ");
        for (int i = 1; i <= n; i++) {
            double term = i / Math.pow(a, i);
            sum += term;
            
            if (i > 1) System.out.print(" + ");
            System.out.print(i + "/" + a + "^" + i);
        }
        
        System.out.println("\\n\\nSum = " + String.format("%.4f", sum));
        sc.close();
    }
}`,output:"Enter value of a: 2\nEnter number of terms n: 5\n\nSeries: 1/2.0^1 + 2/2.0^2 + 3/2.0^3 + 4/2.0^4 + 5/2.0^5\n\nSum = 1.6875",explanation:"Each term is i divided by a raised to power i.",year:2020,board:"ICSE",questionNumber:4},{id:"icse-2020-q5",title:"Constructor - Circle Class",category:"board-questions",difficulty:"Medium",description:"Create a Circle class with constructors to calculate area and circumference.",code:`import java.util.Scanner;

class Circle {
    double radius;
    double area;
    double circumference;
    
    // Default constructor
    Circle() {
        radius = 0;
        area = 0;
        circumference = 0;
    }
    
    // Parameterized constructor
    Circle(double r) {
        radius = r;
        area = Math.PI * radius * radius;
        circumference = 2 * Math.PI * radius;
    }
    
    void display() {
        System.out.println("Radius: " + radius);
        System.out.println("Area: " + String.format("%.2f", area));
        System.out.println("Circumference: " + String.format("%.2f", circumference));
    }
}

public class CircleDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        
        System.out.println("Circle 1 (Default):");
        Circle c1 = new Circle();
        c1.display();
        
        System.out.print("\\nEnter radius for Circle 2: ");
        double r = sc.nextDouble();
        System.out.println("\\nCircle 2 (Parameterized):");
        Circle c2 = new Circle(r);
        c2.display();
        
        sc.close();
    }
}`,output:"Circle 1 (Default):\nRadius: 0.0\nArea: 0.00\nCircumference: 0.00\n\nEnter radius for Circle 2: 7\n\nCircle 2 (Parameterized):\nRadius: 7.0\nArea: 153.94\nCircumference: 43.98",explanation:"Default constructor initializes to 0, parameterized calculates area and circumference.",year:2020,board:"ICSE",questionNumber:5},{id:"icse-2020-q6",title:"Pattern - Right Angle Triangle",category:"board-questions",difficulty:"Easy",description:"Print a right angle triangle with alphabets.",code:`import java.util.Scanner;

public class AlphabetRightTriangle {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of rows: ");
        int n = sc.nextInt();
        
        char ch = 'A';
        
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(ch + " ");
                ch++;
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter number of rows: 5\nA \nB C \nD E F \nG H I J \nK L M N O",explanation:"Consecutive alphabets are printed in a right angle triangle pattern.",year:2020,board:"ICSE",questionNumber:6},{id:"icse-2019-q1",title:"Twin Prime Numbers",category:"board-questions",difficulty:"Medium",description:"Find all twin prime pairs within a given range. Twin primes differ by 2.",code:`import java.util.Scanner;

public class TwinPrime {
    
    static boolean isPrime(int n) {
        if (n <= 1) return false;
        if (n == 2) return true;
        if (n % 2 == 0) return false;
        for (int i = 3; i <= Math.sqrt(n); i += 2) {
            if (n % i == 0) return false;
        }
        return true;
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter range (start end): ");
        int start = sc.nextInt();
        int end = sc.nextInt();
        
        System.out.println("\\nTwin Prime pairs between " + start + " and " + end + ":");
        int count = 0;
        
        for (int i = start; i <= end - 2; i++) {
            if (isPrime(i) && isPrime(i + 2)) {
                System.out.println("(" + i + ", " + (i + 2) + ")");
                count++;
            }
        }
        
        System.out.println("\\nTotal twin prime pairs: " + count);
        sc.close();
    }
}`,output:"Enter range (start end): 1 100\n\nTwin Prime pairs between 1 and 100:\n(3, 5)\n(5, 7)\n(11, 13)\n(17, 19)\n(29, 31)\n(41, 43)\n(59, 61)\n(71, 73)\n\nTotal twin prime pairs: 8",explanation:"Twin primes are pairs of primes that differ by exactly 2, like (11, 13).",year:2019,board:"ICSE",questionNumber:1},{id:"icse-2019-q2",title:"Duck Number",category:"board-questions",difficulty:"Easy",description:"A Duck number contains at least one zero (but not starting with zero).",code:`import java.util.Scanner;

public class DuckNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        String num = sc.nextLine();
        
        if (num.charAt(0) == '0') {
            System.out.println("Invalid! Number should not start with 0.");
            sc.close();
            return;
        }
        
        boolean hasZero = false;
        for (int i = 1; i < num.length(); i++) {
            if (num.charAt(i) == '0') {
                hasZero = true;
                break;
            }
        }
        
        System.out.println("\\nNumber: " + num);
        if (hasZero) {
            System.out.println(num + " is a DUCK NUMBER");
        } else {
            System.out.println(num + " is NOT a Duck Number");
        }
        sc.close();
    }
}`,output:"Enter a number: 1023\n\nNumber: 1023\n1023 is a DUCK NUMBER",explanation:"1023 contains a zero in it (not leading), so it is a Duck number.",year:2019,board:"ICSE",questionNumber:2},{id:"icse-2019-q3",title:"Sentence - Arrange in Alphabetical Order",category:"board-questions",difficulty:"Medium",description:"Arrange words of a sentence in alphabetical order.",code:`import java.util.Scanner;

public class AlphabeticalOrder {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String sentence = sc.nextLine();
        
        String[] words = sentence.split(" ");
        int n = words.length;
        
        // Bubble sort words alphabetically
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (words[j].compareToIgnoreCase(words[j + 1]) > 0) {
                    String temp = words[j];
                    words[j] = words[j + 1];
                    words[j + 1] = temp;
                }
            }
        }
        
        System.out.println("\\nOriginal: " + sentence);
        System.out.print("Sorted: ");
        for (String word : words) {
            System.out.print(word + " ");
        }
        sc.close();
    }
}`,output:"Enter a sentence: ZEBRA ANT ELEPHANT DEER BUFFALO\n\nOriginal: ZEBRA ANT ELEPHANT DEER BUFFALO\nSorted: ANT BUFFALO DEER ELEPHANT ZEBRA",explanation:"Words are sorted alphabetically using bubble sort with string comparison.",year:2019,board:"ICSE",questionNumber:3},{id:"icse-2019-q4",title:"Matrix Column Sort",category:"board-questions",difficulty:"Hard",description:"Sort each column of a matrix in ascending order.",code:`import java.util.Scanner;

public class ColumnSort {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter rows and columns: ");
        int m = sc.nextInt();
        int n = sc.nextInt();
        
        int[][] matrix = new int[m][n];
        
        System.out.println("Enter matrix elements:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }
        
        System.out.println("\\nOriginal Matrix:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(matrix[i][j] + "\\t");
            }
            System.out.println();
        }
        
        // Sort each column
        for (int j = 0; j < n; j++) {
            for (int i = 0; i < m - 1; i++) {
                for (int k = 0; k < m - i - 1; k++) {
                    if (matrix[k][j] > matrix[k + 1][j]) {
                        int temp = matrix[k][j];
                        matrix[k][j] = matrix[k + 1][j];
                        matrix[k + 1][j] = temp;
                    }
                }
            }
        }
        
        System.out.println("\\nMatrix with sorted columns:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(matrix[i][j] + "\\t");
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter rows and columns: 3 3\nEnter matrix elements:\n9 4 7 2 8 1 5 3 6\n\nOriginal Matrix:\n9	4	7\n2	8	1\n5	3	6\n\nMatrix with sorted columns:\n2	3	1\n5	4	6\n9	8	7",explanation:"Each column is sorted independently using bubble sort.",year:2019,board:"ICSE",questionNumber:4},{id:"icse-2019-q5",title:"Overloaded Check Methods",category:"board-questions",difficulty:"Medium",description:"Create overloaded check() methods for different validations.",code:`import java.util.Scanner;

public class CheckOverload {
    
    // Check if character is uppercase
    void check(char ch) {
        System.out.println("Character: " + ch);
        if (Character.isUpperCase(ch)) {
            System.out.println(ch + " is UPPERCASE");
        } else if (Character.isLowerCase(ch)) {
            System.out.println(ch + " is lowercase");
        } else {
            System.out.println(ch + " is not a letter");
        }
    }
    
    // Check if number is positive, negative or zero
    void check(int n) {
        System.out.println("Number: " + n);
        if (n > 0) {
            System.out.println(n + " is POSITIVE");
        } else if (n < 0) {
            System.out.println(n + " is NEGATIVE");
        } else {
            System.out.println(n + " is ZERO");
        }
    }
    
    // Check if string is palindrome
    void check(String str) {
        String original = str.toUpperCase();
        String reversed = "";
        for (int i = str.length() - 1; i >= 0; i--) {
            reversed += original.charAt(i);
        }
        
        System.out.println("String: " + str);
        if (original.equals(reversed)) {
            System.out.println(str + " is a PALINDROME");
        } else {
            System.out.println(str + " is NOT a palindrome");
        }
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        CheckOverload obj = new CheckOverload();
        
        System.out.print("Enter a character: ");
        char ch = sc.next().charAt(0);
        obj.check(ch);
        
        System.out.print("\\nEnter a number: ");
        int num = sc.nextInt();
        obj.check(num);
        
        sc.nextLine();
        System.out.print("\\nEnter a string: ");
        String str = sc.nextLine();
        obj.check(str);
        
        sc.close();
    }
}`,output:"Enter a character: A\nCharacter: A\nA is UPPERCASE\n\nEnter a number: -5\nNumber: -5\n-5 is NEGATIVE\n\nEnter a string: RADAR\nString: RADAR\nRADAR is a PALINDROME",explanation:"Three overloaded check() methods handle char, int, and String differently.",year:2019,board:"ICSE",questionNumber:5},{id:"icse-2019-q6",title:"Pattern - Floyds Triangle",category:"board-questions",difficulty:"Easy",description:"Print Floyds Triangle with consecutive numbers.",code:`import java.util.Scanner;

public class FloydTriangle {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of rows: ");
        int n = sc.nextInt();
        
        int num = 1;
        
        System.out.println("\\nFloyd's Triangle:");
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(num + "\\t");
                num++;
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter number of rows: 5\n\nFloyd's Triangle:\n1	\n2	3	\n4	5	6	\n7	8	9	10	\n11	12	13	14	15",explanation:"Numbers are printed consecutively in a right triangle pattern.",year:2019,board:"ICSE",questionNumber:6},{id:"icse-2018-q1",title:"Emirp Number",category:"board-questions",difficulty:"Medium",description:"An Emirp number is prime and its reverse is also prime (but different).",code:`import java.util.Scanner;

public class EmirpNumber {
    
    static boolean isPrime(int n) {
        if (n <= 1) return false;
        if (n == 2) return true;
        if (n % 2 == 0) return false;
        for (int i = 3; i <= Math.sqrt(n); i += 2) {
            if (n % i == 0) return false;
        }
        return true;
    }
    
    static int reverse(int n) {
        int rev = 0;
        while (n > 0) {
            rev = rev * 10 + n % 10;
            n /= 10;
        }
        return rev;
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        int reversed = reverse(num);
        
        System.out.println("\\nNumber: " + num);
        System.out.println("Reversed: " + reversed);
        System.out.println(num + " is Prime: " + isPrime(num));
        System.out.println(reversed + " is Prime: " + isPrime(reversed));
        
        if (isPrime(num) && isPrime(reversed) && num != reversed) {
            System.out.println("\\n" + num + " is an EMIRP NUMBER");
        } else {
            System.out.println("\\n" + num + " is NOT an Emirp Number");
        }
        sc.close();
    }
}`,output:"Enter a number: 13\n\nNumber: 13\nReversed: 31\n13 is Prime: true\n31 is Prime: true\n\n13 is an EMIRP NUMBER",explanation:"13 is prime, and its reverse 31 is also prime (and different), so 13 is Emirp.",year:2018,board:"ICSE",questionNumber:1},{id:"icse-2018-q2",title:"Lucky Number",category:"board-questions",difficulty:"Medium",description:"A Lucky number has sum of squares of even digits equal to sum of squares of odd digits.",code:`import java.util.Scanner;

public class LuckyNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        int temp = num;
        int evenSum = 0;
        int oddSum = 0;
        
        while (temp > 0) {
            int digit = temp % 10;
            if (digit % 2 == 0) {
                evenSum += digit * digit;
            } else {
                oddSum += digit * digit;
            }
            temp /= 10;
        }
        
        System.out.println("\\nNumber: " + num);
        System.out.println("Sum of squares of even digits: " + evenSum);
        System.out.println("Sum of squares of odd digits: " + oddSum);
        
        if (evenSum == oddSum) {
            System.out.println("\\n" + num + " is a LUCKY NUMBER");
        } else {
            System.out.println("\\n" + num + " is NOT a Lucky Number");
        }
        sc.close();
    }
}`,output:"Enter a number: 2453\n\nNumber: 2453\nSum of squares of even digits: 20\nSum of squares of odd digits: 35\n\n2453 is NOT a Lucky Number",explanation:"For 2453: Even digits (2,4): 4+16=20. Odd digits (5,3): 25+9=34. Not equal, not lucky.",year:2018,board:"ICSE",questionNumber:2},{id:"icse-2018-q3",title:"String - Word Count & Average Length",category:"board-questions",difficulty:"Easy",description:"Count words in a sentence and find average word length.",code:`import java.util.Scanner;

public class WordStats {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String sentence = sc.nextLine();
        
        String[] words = sentence.split("\\\\s+");
        int wordCount = words.length;
        int totalLength = 0;
        
        System.out.println("\\nWord-wise breakdown:");
        for (String word : words) {
            System.out.println("  " + word + " -> " + word.length() + " letters");
            totalLength += word.length();
        }
        
        double avgLength = (double) totalLength / wordCount;
        
        System.out.println("\\nTotal words: " + wordCount);
        System.out.println("Total characters (without spaces): " + totalLength);
        System.out.println("Average word length: " + String.format("%.2f", avgLength));
        sc.close();
    }
}`,output:"Enter a sentence: JAVA IS FUN\n\nWord-wise breakdown:\n  JAVA -> 4 letters\n  IS -> 2 letters\n  FUN -> 3 letters\n\nTotal words: 3\nTotal characters (without spaces): 9\nAverage word length: 3.00",explanation:"Words are split and their lengths summed, then divided by word count for average.",year:2018,board:"ICSE",questionNumber:3},{id:"icse-2018-q4",title:"Matrix Spiral Display",category:"board-questions",difficulty:"Hard",description:"Display boundary elements of matrix in spiral/circular form.",code:`import java.util.Scanner;

public class SpiralBoundary {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter rows and columns: ");
        int m = sc.nextInt();
        int n = sc.nextInt();
        
        int[][] matrix = new int[m][n];
        
        System.out.println("Enter matrix elements:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }
        
        System.out.println("\\nMatrix:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(matrix[i][j] + "\\t");
            }
            System.out.println();
        }
        
        System.out.println("\\nBoundary elements (clockwise from top-left):");
        
        // Top row
        for (int j = 0; j < n; j++) {
            System.out.print(matrix[0][j] + " ");
        }
        // Right column (excluding top)
        for (int i = 1; i < m; i++) {
            System.out.print(matrix[i][n-1] + " ");
        }
        // Bottom row (excluding right, reverse)
        for (int j = n - 2; j >= 0; j--) {
            System.out.print(matrix[m-1][j] + " ");
        }
        // Left column (excluding top and bottom, reverse)
        for (int i = m - 2; i > 0; i--) {
            System.out.print(matrix[i][0] + " ");
        }
        sc.close();
    }
}`,output:"Enter rows and columns: 3 4\nEnter matrix elements:\n1 2 3 4 5 6 7 8 9 10 11 12\n\nMatrix:\n1	2	3	4\n5	6	7	8\n9	10	11	12\n\nBoundary elements (clockwise from top-left):\n1 2 3 4 8 12 11 10 9 5",explanation:"Boundary is traversed: top row -> right column -> bottom row (reverse) -> left column (reverse).",year:2018,board:"ICSE",questionNumber:4},{id:"icse-2018-q5",title:"Selection Sort",category:"board-questions",difficulty:"Medium",description:"Sort an array using Selection Sort algorithm.",code:`import java.util.Scanner;

public class SelectionSort {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter array size: ");
        int n = sc.nextInt();
        int[] arr = new int[n];
        
        System.out.println("Enter " + n + " elements:");
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        
        System.out.print("\\nOriginal array: ");
        for (int val : arr) System.out.print(val + " ");
        
        // Selection Sort
        for (int i = 0; i < n - 1; i++) {
            int minIndex = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIndex]) {
                    minIndex = j;
                }
            }
            // Swap
            int temp = arr[minIndex];
            arr[minIndex] = arr[i];
            arr[i] = temp;
            
            System.out.print("\\nPass " + (i + 1) + ": ");
            for (int val : arr) System.out.print(val + " ");
        }
        
        System.out.print("\\n\\nSorted array: ");
        for (int val : arr) System.out.print(val + " ");
        sc.close();
    }
}`,output:"Enter array size: 5\nEnter 5 elements:\n64 25 12 22 11\n\nOriginal array: 64 25 12 22 11 \nPass 1: 11 25 12 22 64 \nPass 2: 11 12 25 22 64 \nPass 3: 11 12 22 25 64 \nPass 4: 11 12 22 25 64 \n\nSorted array: 11 12 22 25 64",explanation:"Selection sort finds minimum in unsorted part and places it at correct position.",year:2018,board:"ICSE",questionNumber:5},{id:"icse-2018-q6",title:"Pattern - Reverse Number Triangle",category:"board-questions",difficulty:"Easy",description:"Print an inverted number triangle pattern.",code:`import java.util.Scanner;

public class ReverseNumberTriangle {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of rows: ");
        int n = sc.nextInt();
        
        for (int i = n; i >= 1; i--) {
            for (int j = 1; j <= n - i; j++) {
                System.out.print("  ");
            }
            for (int k = i; k >= 1; k--) {
                System.out.print(k + " ");
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter number of rows: 5\n5 4 3 2 1 \n  4 3 2 1 \n    3 2 1 \n      2 1 \n        1",explanation:"Each row starts from i and counts down to 1, with increasing spaces.",year:2018,board:"ICSE",questionNumber:6},{id:"icse-2017-q1",title:"Pronic Number",category:"board-questions",difficulty:"Easy",description:"A Pronic number is a product of two consecutive integers.",code:`import java.util.Scanner;

public class PronicNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        boolean isPronic = false;
        
        for (int i = 0; i * (i + 1) <= num; i++) {
            if (i * (i + 1) == num) {
                isPronic = true;
                System.out.println("\\n" + num + " = " + i + " x " + (i + 1));
                break;
            }
        }
        
        if (isPronic) {
            System.out.println(num + " is a PRONIC NUMBER");
        } else {
            System.out.println(num + " is NOT a Pronic Number");
        }
        sc.close();
    }
}`,output:"Enter a number: 56\n\n56 = 7 x 8\n56 is a PRONIC NUMBER",explanation:"56 = 7 × 8, product of consecutive integers, hence Pronic.",year:2017,board:"ICSE",questionNumber:1},{id:"icse-2017-q2",title:"Composite Magic Number",category:"board-questions",difficulty:"Hard",description:"A number that is both composite and magic (digit sum reduces to 1).",code:`import java.util.Scanner;

public class CompositeMagic {
    
    static boolean isComposite(int n) {
        if (n <= 3) return false;
        for (int i = 2; i <= Math.sqrt(n); i++) {
            if (n % i == 0) return true;
        }
        return false;
    }
    
    static int digitSum(int n) {
        int sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        return sum;
    }
    
    static boolean isMagic(int n) {
        while (n > 9) {
            n = digitSum(n);
        }
        return n == 1;
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        boolean composite = isComposite(num);
        boolean magic = isMagic(num);
        
        System.out.println("\\nNumber: " + num);
        System.out.println("Composite: " + (composite ? "Yes" : "No"));
        System.out.println("Magic: " + (magic ? "Yes" : "No"));
        
        if (composite && magic) {
            System.out.println("\\n" + num + " is a COMPOSITE MAGIC NUMBER");
        } else {
            System.out.println("\\n" + num + " is NOT a Composite Magic Number");
        }
        sc.close();
    }
}`,output:"Enter a number: 28\n\nNumber: 28\nComposite: Yes\nMagic: Yes\n\n28 is a COMPOSITE MAGIC NUMBER",explanation:"28 is composite (divisible by 2,4,7,14) and magic (2+8=10, 1+0=1).",year:2017,board:"ICSE",questionNumber:2},{id:"icse-2017-q3",title:"String - Encrypt Words",category:"board-questions",difficulty:"Medium",description:"Encrypt a sentence by replacing first and last letters of each word.",code:`import java.util.Scanner;

public class EncryptSentence {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String sentence = sc.nextLine();
        
        String[] words = sentence.split(" ");
        String encrypted = "";
        
        for (int i = 0; i < words.length; i++) {
            String word = words[i];
            
            if (word.length() <= 2) {
                encrypted += word;
            } else {
                char first = word.charAt(0);
                char last = word.charAt(word.length() - 1);
                String middle = word.substring(1, word.length() - 1);
                encrypted += last + middle + first;
            }
            
            if (i < words.length - 1) {
                encrypted += " ";
            }
        }
        
        System.out.println("\\nOriginal: " + sentence);
        System.out.println("Encrypted: " + encrypted);
        sc.close();
    }
}`,output:"Enter a sentence: HELLO WORLD JAVA\n\nOriginal: HELLO WORLD JAVA\nEncrypted: OELLH DORLW AAVJ",explanation:"First and last letters of each word are swapped. HELLO becomes OELLH.",year:2017,board:"ICSE",questionNumber:3},{id:"icse-2017-q4",title:"Matrix - Sum of Rows and Columns",category:"board-questions",difficulty:"Medium",description:"Calculate and display sum of each row and column in a matrix.",code:`import java.util.Scanner;

public class MatrixRowColSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter matrix size (m x n): ");
        int m = sc.nextInt();
        int n = sc.nextInt();
        
        int[][] matrix = new int[m][n];
        
        System.out.println("Enter matrix elements:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }
        
        System.out.println("\\nMatrix with Row Sums:");
        for (int i = 0; i < m; i++) {
            int rowSum = 0;
            for (int j = 0; j < n; j++) {
                System.out.print(matrix[i][j] + "\\t");
                rowSum += matrix[i][j];
            }
            System.out.println("| Sum = " + rowSum);
        }
        
        System.out.print("Column Sums: ");
        for (int j = 0; j < n; j++) {
            int colSum = 0;
            for (int i = 0; i < m; i++) {
                colSum += matrix[i][j];
            }
            System.out.print(colSum + "\\t");
        }
        sc.close();
    }
}`,output:"Enter matrix size (m x n): 3 3\nEnter matrix elements:\n1 2 3 4 5 6 7 8 9\n\nMatrix with Row Sums:\n1	2	3	| Sum = 6\n4	5	6	| Sum = 15\n7	8	9	| Sum = 24\nColumn Sums: 12	15	18",explanation:"Row sums are calculated per row, column sums require iterating each column.",year:2017,board:"ICSE",questionNumber:4},{id:"icse-2017-q5",title:"Bubble Sort",category:"board-questions",difficulty:"Medium",description:"Sort an array using Bubble Sort algorithm.",code:`import java.util.Scanner;

public class BubbleSort {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter array size: ");
        int n = sc.nextInt();
        int[] arr = new int[n];
        
        System.out.println("Enter " + n + " elements:");
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        
        System.out.print("\\nOriginal array: ");
        for (int val : arr) System.out.print(val + " ");
        
        // Bubble Sort
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    // Swap
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
            System.out.print("\\nPass " + (i + 1) + ": ");
            for (int val : arr) System.out.print(val + " ");
        }
        
        System.out.print("\\n\\nSorted array: ");
        for (int val : arr) System.out.print(val + " ");
        sc.close();
    }
}`,output:"Enter array size: 5\nEnter 5 elements:\n64 34 25 12 22\n\nOriginal array: 64 34 25 12 22 \nPass 1: 34 25 12 22 64 \nPass 2: 25 12 22 34 64 \nPass 3: 12 22 25 34 64 \nPass 4: 12 22 25 34 64 \n\nSorted array: 12 22 25 34 64",explanation:"Bubble sort compares adjacent elements and swaps if in wrong order.",year:2017,board:"ICSE",questionNumber:5},{id:"icse-2017-q6",title:"Pattern - Alphabet Diamond",category:"board-questions",difficulty:"Medium",description:"Print a diamond pattern using alphabets.",code:`import java.util.Scanner;

public class AlphabetDiamond {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of rows (upper half): ");
        int n = sc.nextInt();
        
        // Upper half
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }
            char ch = 'A';
            for (int k = 1; k <= i; k++) {
                System.out.print(ch + " ");
                ch++;
            }
            System.out.println();
        }
        
        // Lower half
        for (int i = n - 1; i >= 1; i--) {
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }
            char ch = 'A';
            for (int k = 1; k <= i; k++) {
                System.out.print(ch + " ");
                ch++;
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter number of rows (upper half): 4\n   A \n  A B \n A B C \nA B C D \n A B C \n  A B \n   A",explanation:"Diamond is formed by upper pyramid and lower inverted pyramid with alphabets.",year:2017,board:"ICSE",questionNumber:6},{id:"palindrome-string",title:"Palindrome String Check",category:"strings",difficulty:"Easy",description:"Check if a given string is a palindrome (reads same forwards and backwards)",code:`import java.util.Scanner;

public class PalindromeCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String str = sc.nextLine();
        
        String original = str.toUpperCase();
        String reversed = "";
        
        for (int i = str.length() - 1; i >= 0; i--) {
            reversed += original.charAt(i);
        }
        
        if (original.equals(reversed)) {
            System.out.println(str + " is a Palindrome");
        } else {
            System.out.println(str + " is not a Palindrome");
        }
        sc.close();
    }
}`,output:"Enter a string: MADAM\nMADAM is a Palindrome",explanation:"The program reverses the string and compares it with the original."},{id:"vowel-count",title:"Count Vowels and Consonants",category:"strings",difficulty:"Easy",description:"Count the number of vowels and consonants in a string",code:`import java.util.Scanner;

public class VowelConsonant {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String str = sc.nextLine().toUpperCase();
        
        int vowels = 0, consonants = 0;
        
        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            if (Character.isLetter(ch)) {
                if ("AEIOU".indexOf(ch) != -1) {
                    vowels++;
                } else {
                    consonants++;
                }
            }
        }
        
        System.out.println("Vowels: " + vowels);
        System.out.println("Consonants: " + consonants);
        sc.close();
    }
}`,output:"Enter a string: Hello World\nVowels: 3\nConsonants: 7",explanation:"Each character is checked if its a letter, then categorized as vowel or consonant."},{id:"pyramid-star",title:"Pyramid Star Pattern",category:"patterns",difficulty:"Easy",description:"Print a pyramid pattern using stars",code:`import java.util.Scanner;

public class PyramidPattern {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of rows: ");
        int n = sc.nextInt();
        
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }
            for (int k = 1; k <= (2 * i - 1); k++) {
                System.out.print("*");
            }
            System.out.println();
        }
        sc.close();
    }
}`,output:"Enter number of rows: 5\n    *\n   ***\n  *****\n *******\n*********",explanation:"For each row, print (n-i) spaces followed by (2i-1) stars."},{id:"armstrong-number",title:"Armstrong Number",category:"special-numbers",difficulty:"Medium",description:"Check if a number is an Armstrong number",code:`import java.util.Scanner;

public class ArmstrongNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        int original = num;
        int sum = 0;
        int digits = String.valueOf(num).length();
        
        while (num > 0) {
            int digit = num % 10;
            sum += Math.pow(digit, digits);
            num /= 10;
        }
        
        if (sum == original) {
            System.out.println(original + " is an Armstrong number");
        } else {
            System.out.println(original + " is not an Armstrong number");
        }
        sc.close();
    }
}`,output:"Enter a number: 153\n153 is an Armstrong number",explanation:"153 = 1³ + 5³ + 3³ = 1 + 125 + 27 = 153."},{id:"prime-number",title:"Prime Number Check",category:"special-numbers",difficulty:"Easy",description:"Check if a number is prime",code:`import java.util.Scanner;

public class PrimeNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();
        
        boolean isPrime = true;
        
        if (num <= 1) {
            isPrime = false;
        } else {
            for (int i = 2; i <= Math.sqrt(num); i++) {
                if (num % i == 0) {
                    isPrime = false;
                    break;
                }
            }
        }
        
        if (isPrime) {
            System.out.println(num + " is a Prime number");
        } else {
            System.out.println(num + " is not a Prime number");
        }
        sc.close();
    }
}`,output:"Enter a number: 17\n17 is a Prime number",explanation:"A prime number is divisible only by 1 and itself."},{id:"fibonacci-series",title:"Fibonacci Series",category:"series",difficulty:"Easy",description:"Generate Fibonacci series up to n terms",code:`import java.util.Scanner;

public class FibonacciSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of terms: ");
        int n = sc.nextInt();
        
        int a = 0, b = 1;
        
        System.out.print("Fibonacci Series: ");
        for (int i = 1; i <= n; i++) {
            System.out.print(a + " ");
            int next = a + b;
            a = b;
            b = next;
        }
        sc.close();
    }
}`,output:"Enter number of terms: 10\nFibonacci Series: 0 1 1 2 3 5 8 13 21 34",explanation:"Each number is the sum of the two preceding numbers."}];e.s(["boardYears",0,[{year:2025,label:"2025",hasSpecimen:!0},{year:2024,label:"2024",hasSpecimen:!0},{year:2023,label:"2023",hasSpecimen:!1},{year:2022,label:"2022",hasSpecimen:!1},{year:2021,label:"2021",hasSpecimen:!1},{year:2020,label:"2020",hasSpecimen:!1},{year:2019,label:"2019",hasSpecimen:!1},{year:2018,label:"2018",hasSpecimen:!1},{year:2017,label:"2017",hasSpecimen:!1}],"boards",0,["ICSE","ICSE Specimen"],"categories",0,[{id:"board-questions",name:"Board Questions",description:"ICSE Board exam questions from 2017-2025 with Specimen Papers",icon:"GraduationCap",count:54,color:"from-teal-500 to-cyan-500"},{id:"strings",name:"String Programs",description:"Palindrome, vowels, word manipulation & more",icon:"Type",count:18,color:"from-pink-500 to-rose-500"},{id:"patterns",name:"Pattern Programs",description:"Star, number, and alphabet patterns",icon:"Grid3X3",count:25,color:"from-amber-500 to-orange-500"},{id:"arrays",name:"Array Programs",description:"Sorting, searching, matrix operations",icon:"LayoutGrid",count:20,color:"from-blue-500 to-indigo-500"},{id:"special-numbers",name:"Special Numbers",description:"Armstrong, prime, perfect, spy numbers",icon:"Hash",count:15,color:"from-emerald-500 to-green-500"},{id:"series",name:"Series Programs",description:"Fibonacci, factorial, AP, GP series",icon:"TrendingUp",count:12,color:"from-violet-500 to-purple-500"},{id:"methods-oop",name:"Methods & OOP",description:"Constructors, overloading, inheritance, recursion",icon:"Boxes",count:15,color:"from-red-500 to-pink-500"},{id:"sorting-searching",name:"Sorting & Searching",description:"Bubble, selection, binary search algorithms",icon:"ArrowUpDown",count:10,color:"from-cyan-500 to-blue-500"}],"programs",0,t])}]);