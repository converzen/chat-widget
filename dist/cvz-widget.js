(function(exports){'use strict';var Wu=Object.create;var zr=Object.defineProperty;var $u=Object.getOwnPropertyDescriptor;var qu=Object.getOwnPropertyNames;var Ku=Object.getPrototypeOf,Yu=Object.prototype.hasOwnProperty;var Kt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},To=(e,t)=>{for(var n in t)zr(e,n,{get:t[n],enumerable:true});},Xu=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of qu(t))!Yu.call(e,i)&&i!==n&&zr(e,i,{get:()=>t[i],enumerable:!(r=$u(t,i))||r.enumerable});return e};var Po=(e,t,n)=>(n=e!=null?Wu(Ku(e)):{},Xu(zr(n,"default",{value:e,enumerable:true}),e));var ll=Kt((Uv,al)=>{"use strict";var nl=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,ip=/\n/g,op=/^\s*/,ap=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,lp=/^:\s*/,sp=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,up=/^[;\s]*/,cp=/^\s+|\s+$/g,pp=`
`,rl="/",il="*",ft="",fp="comment",mp="declaration";function dp(e,t){if(typeof e!="string")throw new TypeError("First argument must be a string");if(!e)return [];t=t||{};var n=1,r=1;function i(d){var v=d.match(ip);v&&(n+=v.length);var k=d.lastIndexOf(pp);r=~k?d.length-k:r+d.length;}function o(){var d={line:n,column:r};return function(v){return v.position=new a(d),u(),v}}function a(d){this.start=d,this.end={line:n,column:r},this.source=t.source;}a.prototype.content=e;function l(d){var v=new Error(t.source+":"+n+":"+r+": "+d);if(v.reason=d,v.filename=t.source,v.line=n,v.column=r,v.source=e,!t.silent)throw v}function s(d){var v=d.exec(e);if(v){var k=v[0];return i(k),e=e.slice(k.length),v}}function u(){s(op);}function c(d){var v;for(d=d||[];v=p();)v!==!1&&d.push(v);return d}function p(){var d=o();if(!(rl!=e.charAt(0)||il!=e.charAt(1))){for(var v=2;ft!=e.charAt(v)&&(il!=e.charAt(v)||rl!=e.charAt(v+1));)++v;if(v+=2,ft===e.charAt(v-1))return l("End of comment missing");var k=e.slice(2,v-2);return r+=2,i(k),e=e.slice(v),r+=2,d({type:fp,comment:k})}}function f(){var d=o(),v=s(ap);if(v){if(p(),!s(lp))return l("property missing ':'");var k=s(sp),y=d({type:mp,property:ol(v[0].replace(nl,ft)),value:k?ol(k[0].replace(nl,ft)):ft});return s(up),y}}function m(){var d=[];c(d);for(var v;v=f();)v!==!1&&(d.push(v),c(d));return d}return u(),m()}function ol(e){return e?e.replace(cp,ft):ft}al.exports=dp;});var sl=Kt(rn=>{"use strict";var hp=rn&&rn.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(rn,"__esModule",{value:!0});rn.default=vp;var gp=hp(ll());function vp(e,t){let n=null;if(!e||typeof e!="string")return n;let r=(0,gp.default)(e),i=typeof t=="function";return r.forEach(o=>{if(o.type!=="declaration")return;let{property:a,value:l}=o;i?t(a,l,o):l&&(n=n||{},n[a]=l);}),n}});var cl=Kt(jn=>{"use strict";Object.defineProperty(jn,"__esModule",{value:!0});jn.camelCase=void 0;var yp=/^--[a-zA-Z0-9_-]+$/,bp=/-([a-z])/g,xp=/^[^-]+$/,wp=/^-(webkit|moz|ms|o|khtml)-/,kp=/^-(ms)-/,_p=function(e){return !e||xp.test(e)||yp.test(e)},zp=function(e,t){return t.toUpperCase()},ul=function(e,t){return "".concat(t,"-")},Sp=function(e,t){return t===void 0&&(t={}),_p(e)?e:(e=e.toLowerCase(),t.reactCompat?e=e.replace(kp,ul):e=e.replace(wp,ul),e.replace(bp,zp))};jn.camelCase=Sp;});var fl=Kt((ri,pl)=>{"use strict";var Cp=ri&&ri.__importDefault||function(e){return e&&e.__esModule?e:{default:e}},Ep=Cp(sl()),Ap=cl();function ni(e,t){var n={};return !e||typeof e!="string"||(0,Ep.default)(e,function(r,i){r&&i&&(n[(0,Ap.camelCase)(r,t)]=i);}),n}ni.default=ni;pl.exports=ni;});var Os=Kt((h0,Ds)=>{"use strict";var fr=Object.prototype.hasOwnProperty,Rs=Object.prototype.toString,Is=Object.defineProperty,Ts=Object.getOwnPropertyDescriptor,Ps=function(t){return typeof Array.isArray=="function"?Array.isArray(t):Rs.call(t)==="[object Array]"},Ls=function(t){if(!t||Rs.call(t)!=="[object Object]")return !1;var n=fr.call(t,"constructor"),r=t.constructor&&t.constructor.prototype&&fr.call(t.constructor.prototype,"isPrototypeOf");if(t.constructor&&!n&&!r)return !1;var i;for(i in t);return typeof i>"u"||fr.call(t,i)},Ms=function(t,n){Is&&n.name==="__proto__"?Is(t,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):t[n.name]=n.newValue;},Ns=function(t,n){if(n==="__proto__")if(fr.call(t,n)){if(Ts)return Ts(t,n).value}else return;return t[n]};Ds.exports=function e(){var t,n,r,i,o,a,l=arguments[0],s=1,u=arguments.length,c=!1;for(typeof l=="boolean"&&(c=l,l=arguments[1]||{},s=2),(l==null||typeof l!="object"&&typeof l!="function")&&(l={});s<u;++s)if(t=arguments[s],t!=null)for(n in t)r=Ns(l,n),i=Ns(t,n),l!==i&&(c&&i&&(Ls(i)||(o=Ps(i)))?(o?(o=!1,a=r&&Ps(r)?r:[]):a=r&&Ls(r)?r:{},Ms(l,{name:n,newValue:e(c,a,i)})):typeof i<"u"&&Ms(l,{name:n,newValue:i}));return l};});var zn,H,Do,Je,Lo,Oo,Fo,Sr,bn,Yt,Uo,Ar,Cr,Er,wn={},kn=[],Qu=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Xt=Array.isArray;function We(e,t){for(var n in t)e[n]=t[n];return e}function Ir(e){e&&e.parentNode&&e.parentNode.removeChild(e);}function Fe(e,t,n){var r,i,o,a={};for(o in t)o=="key"?r=t[o]:o=="ref"?i=t[o]:a[o]=t[o];if(arguments.length>2&&(a.children=arguments.length>3?zn.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)a[o]===void 0&&(a[o]=e.defaultProps[o]);return xn(e,a,r,i,null)}function xn(e,t,n,r,i){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Do,__i:-1,__u:0};return i==null&&H.vnode!=null&&H.vnode(o),o}function ke(e){return e.children}function Le(e,t){this.props=e,this.context=t;}function ut(e,t){if(t==null)return e.__?ut(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ut(e):null}function Zu(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],i=[],o=We({},t);o.__v=t.__v+1,H.vnode&&H.vnode(o),Tr(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??ut(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,Wo(r,o,i),t.__e=t.__=null,o.__e!=n&&Bo(o);}}function Bo(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Bo(e)}function Mo(e){(!e.__d&&(e.__d=true)&&Je.push(e)&&!_n.__r++||Lo!=H.debounceRendering)&&((Lo=H.debounceRendering)||Oo)(_n);}function _n(){try{for(var e,t=1;Je.length;)Je.length>t&&Je.sort(Fo),e=Je.shift(),t=Je.length,Zu(e);}finally{Je.length=_n.__r=0;}}function Ho(e,t,n,r,i,o,a,l,s,u,c){var p,f,m,d,v,k,y=r&&r.__k||kn,z=t.length;for(s=ec(n,t,y,s,z),p=0;p<z;p++)(m=n.__k[p])!=null&&(f=m.__i!=-1&&y[m.__i]||wn,m.__i=p,k=Tr(e,m,f,i,o,a,l,s,u,c),d=m.__e,m.ref&&f.ref!=m.ref&&(f.ref&&Pr(f.ref,null,m),c.push(m.ref,m.__c||d,m)),v==null&&d!=null&&(v=d),4&m.__u?(s=jo(m,s,e),f.__e&&(f.__e=null)):typeof m.type=="function"&&k!==void 0?s=k:d&&(s=d.nextSibling),m.__u&=-7);return n.__e=v,s}function ec(e,t,n,r,i){var o,a,l,s,u,c=n.length,p=c,f=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=xn(null,a,null,null,null):Xt(a)?a=e.__k[o]=xn(ke,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=xn(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,s=o+f,a.__=e,a.__b=e.__b+1,l=null,(u=a.__i=tc(a,n,s,p))!=-1&&(p--,(l=n[u])&&(l.__u|=2)),l==null||l.__v==null?(u==-1&&(i>c?f--:i<c&&f++),typeof a.type!="function"&&(a.__u|=4)):u!=s&&(u==s-1?f--:u==s+1?f++:(u>s?f--:f++,a.__u|=4))):e.__k[o]=null;if(p)for(o=0;o<c;o++)(l=n[o])!=null&&(2&l.__u)==0&&(l.__e==r&&(r=ut(l)),qo(l,l));return r}function jo(e,t,n){var r,i;if(typeof e.type=="function"){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=jo(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=ut(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Gt(e,t){return t=t||[],e==null||typeof e=="boolean"||(Xt(e)?e.some(function(n){Gt(n,t);}):t.push(e)),t}function tc(e,t,n,r){var i,o,a,l=e.key,s=e.type,u=t[n],c=u!=null&&(2&u.__u)==0;if(u===null&&l==null||c&&l==u.key&&s==u.type)return n;if(r>(c?1:0)){for(i=n-1,o=n+1;i>=0||o<t.length;)if((u=t[a=i>=0?i--:o++])!=null&&(2&u.__u)==0&&l==u.key&&s==u.type)return a}return  -1}function No(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Qu.test(t)?n:n+"px";}function yn(e,t,n,r,i){var o,a;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else {if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||No(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||No(e.style,t,n[t]);}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Uo,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[Yt]=r[Yt]:(n[Yt]=Ar,e.addEventListener(t,o?Er:Cr,o)):e.removeEventListener(t,o?Er:Cr,o);else {if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===false&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n));}}function Ro(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[bn]==null)t[bn]=Ar++;else if(t[bn]<n[Yt])return;return n(H.event?H.event(t):t)}}}function Tr(e,t,n,r,i,o,a,l,s,u){var c,p,f,m,d,v,k,y,z,S,N,R,_,K,j,W,w=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(s=!!(32&n.__u),o=[l=t.__e=n.__e]),(c=H.__b)&&c(t);e:if(typeof w=="function"){p=a.length;try{if(z=t.props,S=w.prototype&&w.prototype.render,N=(c=w.contextType)&&r[c.__c],R=c?N?N.props.value:c.__:r,n.__c?y=(f=t.__c=n.__c).__=f.__E:(S?t.__c=f=new w(z,R):(t.__c=f=new Le(z,R),f.constructor=w,f.render=rc),N&&N.sub(f),f.state||(f.state={}),f.__n=r,m=f.__d=!0,f.__h=[],f._sb=[]),S&&f.__s==null&&(f.__s=f.state),S&&w.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=We({},f.__s)),We(f.__s,w.getDerivedStateFromProps(z,f.__s))),d=f.props,v=f.state,f.__v=t,m)S&&w.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),S&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else {if(S&&w.getDerivedStateFromProps==null&&z!==d&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(z,R),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(z,f.__s,R)===!1){t.__v!=n.__v&&(f.props=z,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(J){J&&(J.__=t);}),kn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&a.push(f),l=ut(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(z,f.__s,R),S&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(d,v,k);});}if(f.context=R,f.props=z,f.__P=e,f.__e=!1,_=H.__r,K=0,S)f.state=f.__s,f.__d=!1,_&&_(t),c=f.render(f.props,f.state,f.context),kn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,_&&_(t),c=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++K<25);f.state=f.__s,f.getChildContext!=null&&(r=We(We({},r),f.getChildContext())),S&&!m&&f.getSnapshotBeforeUpdate!=null&&(k=f.getSnapshotBeforeUpdate(d,v)),j=c!=null&&c.type===ke&&c.key==null?$o(c.props.children):c,l=Ho(e,Xt(j)?j:[j],t,n,r,i,o,a,l,s,u),f.base=t.__e,t.__u&=-161,f.__h.length&&a.push(f),y&&(f.__E=f.__=null);}catch(J){if(a.length=p,t.__v=null,s||o!=null){if(J.then){for(t.__u|=s?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;o!=null&&(o[o.indexOf(l)]=null),t.__e=l;}else if(o!=null)for(W=o.length;W--;)Ir(o[W]);}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),J.then||Vo(t),H.__e(J,t,n);}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=nc(n.__e,t,n,r,i,o,a,s,u);return (c=H.diffed)&&c(t),128&t.__u?void 0:l}function Vo(e){e&&(e.__c&&(e.__c.__e=true),e.__k&&e.__k.some(Vo));}function Wo(e,t,n){for(var r=0;r<n.length;r++)Pr(n[r],n[++r],n[++r]);H.__c&&H.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i);});}catch(o){H.__e(o,i.__v);}});}function $o(e){return typeof e!="object"||e==null||e.__b>0?e:Xt(e)?e.map($o):e.constructor!==void 0?null:We({},e)}function nc(e,t,n,r,i,o,a,l,s){var u,c,p,f,m,d,v,k=n.props||wn,y=t.props,z=t.type;if(z=="svg"?i="http://www.w3.org/2000/svg":z=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(u=0;u<o.length;u++)if((m=o[u])&&"setAttribute"in m==!!z&&(z?m.localName==z:m.nodeType==3)){e=m,o[u]=null;break}}if(e==null){if(z==null)return document.createTextNode(y);e=document.createElementNS(i,z,y.is&&y),l&&(H.__m&&H.__m(t,o),l=false),o=null;}if(z==null)k===y||l&&e.data==y||(e.data=y);else {if(o=z=="textarea"&&y.defaultValue!=null?null:o&&zn.call(e.childNodes),!l&&o!=null)for(k={},u=0;u<e.attributes.length;u++)k[(m=e.attributes[u]).name]=m.value;for(u in k)m=k[u],u=="dangerouslySetInnerHTML"?p=m:u=="children"||u in y||u=="value"&&"defaultValue"in y||u=="checked"&&"defaultChecked"in y||yn(e,u,null,m,i);for(u in y)m=y[u],u=="children"?f=m:u=="dangerouslySetInnerHTML"?c=m:u=="value"?d=m:u=="checked"?v=m:l&&typeof m!="function"||k[u]===m||yn(e,u,m,k[u],i);if(c)l||p&&(c.__html==p.__html||c.__html==e.innerHTML)||(e.innerHTML=c.__html),t.__k=[];else if(p&&(e.innerHTML=""),Ho(t.type=="template"?e.content:e,Xt(f)?f:[f],t,n,r,z=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:n.__k&&ut(n,0),l,s),o!=null)for(u=o.length;u--;)Ir(o[u]);l&&z!="textarea"||(u="value",z=="progress"&&d==null?e.removeAttribute("value"):d!=null&&(d!==e[u]||z=="progress"&&!d||z=="option"&&d!=k[u])&&yn(e,u,d,k[u],i),u="checked",v!=null&&v!=e[u]&&yn(e,u,v,k[u],i));}return e}function Pr(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t));}else e.current=t;}catch(i){H.__e(i,n);}}function qo(e,t,n){var r,i;if(H.unmount&&H.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||Pr(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount();}catch(o){H.__e(o,t);}r.base=r.__P=r.__n=null;}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&qo(r[i],t,n||typeof e.type!="function");n||Ir(e.__e),e.__c=e.__=e.__e=void 0;}function rc(e,t,n){return this.constructor(e,n)}function Jt(e,t,n){var r,i,o,a;t==document&&(t=document.documentElement),H.__&&H.__(e,t),i=(r="undefined"=="function")?null:t.__k,o=[],a=[],Tr(t,e=(t).__k=Fe(ke,null,[e]),i||wn,wn,t.namespaceURI,i?null:t.firstChild?zn.call(t.childNodes):null,o,i?i.__e:t.firstChild,r,a),Wo(o,e,a),e.props.children=null;}zn=kn.slice,H={__e:function(e,t,n,r){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),a=i.__d),a)return i.__E=i}catch(l){e=l;}throw e}},Do=0,Le.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=We({},this.state),typeof e=="function"&&(e=e(We({},n),this.props)),e&&We(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Mo(this));},Le.prototype.forceUpdate=function(e){this.__v&&(this.__e=true,e&&this.__h.push(e),Mo(this));},Le.prototype.render=ke,Je=[],Oo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Fo=function(e,t){return e.__v.__b-t.__v.__b},_n.__r=0,Sr=Math.random().toString(8),bn="__d"+Sr,Yt="__a"+Sr,Uo=/(PointerCapture)$|Capture$/i,Ar=0,Cr=Ro(false),Er=Ro(true);var St,re,Lr,Ko,Cn=0,ta=[],ae=H,Yo=ae.__b,Xo=ae.__r,Go=ae.diffed,Jo=ae.__c,Qo=ae.unmount,Zo=ae.__;function En(e,t){ae.__h&&ae.__h(re,e,Cn||t),Cn=0;var n=re.__H||(re.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function be(e){return Cn=1,na(ia,e)}function na(e,t,n){var r=En(St++,2);if(r.t=e,!r.__c&&(r.__=[ia(void 0,t),function(l){var s=r.__N?r.__N[0]:r.__[0],u=r.t(s,l);s!==u&&(r.__N=[u,r.__[1]],r.__c.setState({}));}],r.__c=re,!re.__f)){var i=function(l,s,u){if(!r.__c.__H)return  true;var c=false,p=r.__c.props!==l;if(r.__c.__H.__.some(function(m){if(m.__N){c=true;var d=m.__[0];m.__=m.__N,m.__N=void 0,d!==m.__[0]&&(p=true);}}),o){var f=o.call(this,l,s,u);return c?f||p:f}return !c||p};re.__f=true;var o=re.shouldComponentUpdate,a=re.componentWillUpdate;re.componentWillUpdate=function(l,s,u){if(this.__e){var c=o;o=void 0,i(l,s,u),o=c;}a&&a.call(this,l,s,u);},re.shouldComponentUpdate=i;}return r.__N||r.__}function Me(e,t){var n=En(St++,3);!ae.__s&&Nr(n.__H,t)&&(n.__=e,n.u=t,re.__H.__h.push(n));}function ra(e,t){var n=En(St++,4);!ae.__s&&Nr(n.__H,t)&&(n.__=e,n.u=t,re.__h.push(n));}function An(e){return Cn=5,In(function(){return {current:e}},[])}function In(e,t){var n=En(St++,7);return Nr(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function ic(){for(var e;e=ta.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Sn),t.__h.some(Mr),t.__h=[];}catch(n){t.__h=[],ae.__e(n,e.__v);}}}ae.__b=function(e){re=null,Yo&&Yo(e);},ae.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Zo&&Zo(e,t);},ae.__r=function(e){Xo&&Xo(e),St=0;var t=(re=e.__c).__H;t&&(Lr===re?(t.__h=[],re.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})):(t.__h.some(Sn),t.__h.some(Mr),t.__h=[],St=0)),Lr=re;},ae.diffed=function(e){Go&&Go(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(ta.push(t)!==1&&Ko===ae.requestAnimationFrame||((Ko=ae.requestAnimationFrame)||oc)(ic)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0);})),Lr=re=null;},ae.__c=function(e,t){t.some(function(n){try{n.__h.some(Sn),n.__h=n.__h.filter(function(r){return !r.__||Mr(r)});}catch(r){t.some(function(i){i.__h&&(i.__h=[]);}),t=[],ae.__e(r,n.__v);}}),Jo&&Jo(e,t);},ae.unmount=function(e){Qo&&Qo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{Sn(r);}catch(i){t=i;}}),n.__H=void 0,t&&ae.__e(t,n.__v));};var ea=typeof requestAnimationFrame=="function";function oc(e){var t,n=function(){clearTimeout(r),ea&&cancelAnimationFrame(t),setTimeout(e);},r=setTimeout(n,35);ea&&(t=requestAnimationFrame(n));}function Sn(e){var t=re,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),re=t;}function Mr(e){var t=re;e.__c=e.__(),re=t;}function Nr(e,t){return !e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function ia(e,t){return typeof t=="function"?t(e):t}function sc(e,t){for(var n in t)e[n]=t[n];return e}function oa(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return  true;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return  true;return  false}function da(e,t){var n=t(),r=be({t:{__:n,u:t}}),i=r[0].t,o=r[1];return ra(function(){i.__=n,i.u=t,Rr(i)&&o({t:i});},[e,n,t]),Me(function(){return Rr(i)&&o({t:i}),e(function(){Rr(i)&&o({t:i});})},[e]),n}function Rr(e){try{return !((t=e.__)===(n=e.u())&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return  true}var t,n;}function aa(e,t){this.props=e,this.context=t;}(aa.prototype=new Le).isPureReactComponent=true,aa.prototype.shouldComponentUpdate=function(e,t){return oa(this.props,e)||oa(this.state,t)};var la=H.__b;H.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),la&&la(e);};var uc=H.__e;H.__e=function(e,t,n,r){if(e.then){for(var i,o=t;o=o.__;)if((i=o.__c)&&i.__c)return t.__e==null&&(t.__e=n.__e,t.__k=n.__k||[]),i.__c(e,t)}uc(e,t,n,r);};var sa=H.unmount;function ha(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c();}),e.__c.__H=null),(e=sc({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=true,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return ha(r,t,n)})),e}function ga(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return ga(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=true,e.__c.__P=n)),e}function Dr(){this.__u=0,this.o=null,this.__b=null;}function va(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function Tn(){this.i=null,this.l=null;}H.unmount=function(e){var t=e.__c;t&&(t.__z=true),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),sa&&sa(e);},(Dr.prototype=new Le).__c=function(e,t){var n=t.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var i=va(r.__v),o=false,a=function(){o||r.__z||(o=true,n.__R=null,i?i(s):s());};n.__R=a;var l=n.__P;n.__P=null;var s=function(){if(!--r.__u){if(r.state.__a){var u=r.state.__a;r.__v.__k[0]=ga(u,u.__c.__P,u.__c.__O);}var c;for(r.setState({__a:r.__b=null});c=r.o.pop();)c.__P=l,c.forceUpdate();}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(a,a);},Dr.prototype.componentWillUnmount=function(){this.o=[];},Dr.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=ha(this.__b,n,r.__O=r.__P);}this.__b=null;}var i=t.__a&&Fe(ke,null,e.fallback);return i&&(i.__u&=-33),[Fe(ke,null,t.__a?null:e.children),i]};var ua=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2];}};(Tn.prototype=new Le).__a=function(e){var t=this,n=va(t.__v),r=t.l.get(e);return r[0]++,function(i){var o=function(){t.props.revealOrder?(r.push(i),ua(t,e,r)):i();};n?n(o):o();}},Tn.prototype.render=function(e){this.i=null,this.l=new Map;var t=Gt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},Tn.prototype.componentDidUpdate=Tn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){ua(e,n,t);});};var cc=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,pc=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,fc=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,mc=/[A-Z0-9]/g,dc=typeof document<"u",hc=function(e){return (typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Le.prototype.isReactComponent=true,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Le.prototype,e,{configurable:true,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:true,writable:true,value:t});}});});var ca=H.event;H.event=function(e){return ca&&(e=ca(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var gc={configurable:true,get:function(){return this.class}},pa=H.vnode;H.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,i={},o=r.indexOf("-")==-1;for(var a in n){var l=n[a];if(!(a==="value"&&"defaultValue"in n&&l==null||dc&&a==="children"&&r==="noscript"||a==="class"||a==="className")){var s=a.toLowerCase();a==="defaultValue"&&"value"in n&&n.value==null?a="value":a==="download"&&l===true?l="":s==="translate"&&l==="no"?l=false:s[0]==="o"&&s[1]==="n"?s==="ondoubleclick"?a="ondblclick":s!=="onchange"||r!=="input"&&r!=="textarea"||hc(n.type)?s==="onfocus"?a="onfocusin":s==="onblur"?a="onfocusout":fc.test(a)&&(a=s):s=a="oninput":o&&pc.test(a)?a=a.replace(mc,"-$&").toLowerCase():l===null&&(l=void 0),s==="oninput"&&i[a=s]&&(a="oninputCapture"),i[a]=l;}}r=="select"&&(i.multiple&&Array.isArray(i.value)&&(i.value=Gt(n.children).forEach(function(u){u.props.selected=i.value.indexOf(u.props.value)!=-1;})),i.defaultValue!=null&&(i.value=Gt(n.children).forEach(function(u){u.props.selected=i.multiple?i.defaultValue.indexOf(u.props.value)!=-1:i.defaultValue==u.props.value;}))),n.class&&!n.className?(i.class=n.class,Object.defineProperty(i,"className",gc)):n.className&&(i.class=i.className=n.className),t.props=i;})(e),e.$$typeof=cc,pa&&pa(e);};var fa=H.__r;H.__r=function(e){fa&&fa(e),e.__c;};var ma=H.diffed;H.diffed=function(e){ma&&ma(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value);};var ba="cvz_last_message";function vc(e){try{let t=JSON.parse(localStorage.getItem(ba)||"null");return t?.session===e&&Number(t.id)||0}catch{return 0}}function yc(e,t){try{localStorage.setItem(ba,JSON.stringify({session:e,id:t}));}catch{}}async function*bc(e){let t=e.getReader(),n=new TextDecoder,r="";try{for(;;){let{done:i,value:o}=await t.read();if(i)return;r+=n.decode(o,{stream:!0});let a=r.split(`
`);r=a.pop()??"";for(let l of a)l.startsWith("data:")&&(yield l.slice(5).trim());}}finally{t.releaseLock();}}function xa(e){let t=null,n=0,r=null;async function i(l,{signal:s}){let u=e.persist?vc(l):0,c=500,p=0,f=false;for(;!s.aborted&&Date.now()-n<18e5;){try{let m=await e.getHeaders(f),d=await fetch(`${e.baseUrl}/api/chat/messages/${l}`,{headers:{Accept:"text/event-stream",...m,...u?{"Last-Event-ID":String(u)}:{}},signal:s});if(d.ok&&d.body){c=500,p=0,f=!1;for await(let v of bc(d.body)){if(s.aborted)return;let k=o(v);!k||Number(k.id)<=u||(u=Number(k.id),e.persist&&yc(l,u),e.onMessage(k));}}else if(d.status===401||d.status===403){if(f)return;f=!0;}else if(d.status===404){if(++p>=10)return;c=Math.min(c,5e3);}}catch{}if(s.aborted)return;await new Promise(m=>setTimeout(m,c)),c=Math.min(c*2,3e4);}}function o(l){try{let s=JSON.parse(l);return s?.v===1&&Number(s.id)>0?s:null}catch{return null}}function a(){r?.abort(),r=null,t=null;}return {touch(l){if(n=Date.now(),r&&t===l)return;a();let s=new AbortController;t=l,r=s,i(l,s).finally(()=>{r===s&&a();});},close:a}}async function*xc(e){let t=new TextDecoder,n="",r=0;try{for(;;){let{done:i,value:o}=await e.read();if(i){if(n.trim()){let l=wc(n);for(let s of l)r+=1,yield s;}break}n+=t.decode(o,{stream:!0});let a=n.split(`
`);n=a.pop()||"";for(let l of a)if(l.startsWith("data: ")){let s=l.slice(6).trim();if(s)try{let u=JSON.parse(s);r+=1,yield u;}catch(u){console.error("Failed to parse SSE data:",s,u);}}}}finally{e.releaseLock(),console.log(`parseSSEStream: yielded ${r} events`);}}function wc(e){let t=[],n=e.split(`
`);for(let r of n)if(r.startsWith("data: ")){let i=r.slice(6).trim();if(i)try{t.push(JSON.parse(i));}catch(o){console.error("Failed to parse SSE data:",i,o);}}return t}async function*wa(e){let{baseUrl:t,message:n,sessionId:r,persona:i,authToken:o,authType:a,maxTokens:l,clientId:s,extraContext:u,accepts:c,abortSignal:p}=e,f={"Content-Type":"application/json",Accept:"text/event-stream"};s&&(f["X-Client-Id"]=s),a==="apiKey"?f["X-API-Key"]=o:f.Authorization=`Bearer ${o}`;let m={message:n};!r&&a==="apiKey"&&i&&(m.persona=typeof i=="string"?{alias:i}:i),r&&(m.session=r),l&&(m.max_tokens=l),u&&Object.assign(m,u),c?.length&&(m.accepts=c);let d;r?d="/api/chat/continuation/stream":d="/api/chat/completion/stream";let v=await fetch(`${t}${d}`,{method:"POST",headers:f,body:JSON.stringify(m),signal:p});if(!v.ok){let y=`HTTP ${v.status}: ${v.statusText}`;try{console.error(`error from completion: ${v.status} : ${v.statusText}`),y=(await v.json()).message||y;}catch{}yield {type:"error",message:`${v.status} ${y}`};return}if(!v.body){yield {type:"error",message:"No response body received"};return}let k=v.body.getReader();yield*xc(k);}var Ur="cvz_client_id",Ct="cvz_client_id_v2",Qt="cvz_client_id_captcha_gated",_a="cvz_client_id_last_forced_reissue",za="issue_client_id";var kc=["invalid client_id","client_id does not belong to this account"];function _c(e){return typeof e=="object"&&e!==null&&"provider"in e&&"site_key"in e}function At(e){try{return localStorage.getItem(e)}catch{return null}}function It(e,t){try{localStorage.setItem(e,t);}catch{}}function Qe(e,t){return `${e}:${t}`}function Et(e){try{localStorage.removeItem(e);}catch{}}function zc(e){return At(Qe(Qt,e))==="1"}function Sc(e,t){It(Qe(Qt,e),t?"1":"0");}function Cc(e){let t=At(Ct);if(!t)return null;It(Qe(Ct,e),t);let n=At(Qt);return n!==null&&It(Qe(Qt,e),n),Et(Ct),Et(Qt),Et(_a),t}function Sa(e){let t=e instanceof Error?e.message:typeof e=="string"?e:"";return kc.some(n=>t.includes(n))}function Ec(){let e=At(Ur);if(e)return e;let t=crypto.randomUUID();return It(Ur,t),t}var Or=null;function Ac(e){return Or||(Or=new Promise((t,n)=>{let r=document.createElement("script");r.src=`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(e)}`,r.async=true,r.onload=()=>t(),r.onerror=()=>n(new Error("failed to load reCAPTCHA script")),document.head.appendChild(r);})),Or}async function Ic(e){return await Ac(e),new Promise((t,n)=>{if(!window.grecaptcha){n(new Error("grecaptcha unavailable after script load"));return}window.grecaptcha.ready(()=>{window.grecaptcha.execute(e,{action:za}).then(t,n);});})}var Fr=null;function Tc(){return Fr||(Fr=new Promise((e,t)=>{let n=document.createElement("script");n.src="https://challenges.cloudflare.com/turnstile/v0/api.js",n.async=true,n.onload=()=>e(),n.onerror=()=>t(new Error("failed to load Turnstile script")),document.head.appendChild(n);})),Fr}async function Pc(e,t){return await Tc(),new Promise((n,r)=>{if(!window.turnstile){r(new Error("turnstile unavailable after script load"));return}let i=t?.getContainer?.()??null,o=i??document.createElement("div"),a=!i;a?(o.style.position="fixed",o.style.top="-9999px",o.style.left="-9999px",document.body.appendChild(o)):o.replaceChildren();let l,s=()=>{t?.onPending?.(false),l&&window.turnstile?.remove(l),a&&o.remove();};t?.onPending?.(true),l=window.turnstile.render(o,{sitekey:e,action:za,callback:u=>{n(u),s();},"error-callback":u=>{r(u instanceof Error?u:new Error("Turnstile challenge failed")),s();}});})}function Lc(e,t,n){return e==="recaptcha_v3"?Ic(t):Pc(t,n)}function ka(e,t,n){return fetch(`${e}/api/chat/client_id`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({widget_public_id:t,...n?{recaptcha_token:n}:{}})})}async function Br(e,t,n){if(!t)return Ec();let r=At(Qe(Ct,t))??Cc(t);if(r)return r;try{let i=await ka(e,t),o=!1;if(i.status===400){let l=await i.json();if(_c(l)){o=!0;let s=await Lc(l.provider,l.site_key,n);i=await ka(e,t,s);}else return console.warn("cvzWidget: client_id issuance failed (400)"),null}if(!i.ok)return console.warn(`cvzWidget: client_id issuance failed (${i.status})`),null;Sc(t,o);let a=await i.json();return It(Qe(Ct,t),a.client_id),Et(Ur),a.client_id}catch(i){return console.warn("cvzWidget: client_id issuance failed",i),null}}async function Ca(e,t,n){if(!t)return null;let r=Qe(Ct,t),i=Qe(_a,t);if(!zc(t)){let o=Number(At(i)??"0");if(Date.now()-o<36e5)return Et(r),null}return It(i,String(Date.now())),Et(r),Br(e,t,n)}var Mc="cvz_chat_history";function Nc(e){let t=new TextEncoder().encode(e),n="";return t.forEach(r=>{n+=String.fromCharCode(r);}),btoa(n)}function Rc(e){let t=atob(e),n=Uint8Array.from(t,r=>r.charCodeAt(0));return new TextDecoder().decode(n)}function Hr(e=Mc){async function t(r,i){try{localStorage.setItem(e,Nc(JSON.stringify({sessionId:r,messages:i})));}catch{}}async function n(){let r={sessionId:"",messages:[]};try{let i=localStorage.getItem(e);if(!i)return r;let o;try{o=JSON.parse(Rc(i));}catch{o=JSON.parse(i);}return {sessionId:o.sessionId||"",messages:o.messages||[]}}catch{return r}}return {save:t,load:n}}var Ze={rate_limited:"You've reached the usage limit for this assistant. Please try again later.",mic_denied:"Microphone access was blocked. Allow the microphone for this site to talk.",no_mic:"No microphone was found.",unavailable:"Voice is not available right now. Please try again in a moment.",connection_lost:"The voice connection was lost.",mic_muted:"Your microphone was muted by your device.",background_voices:"I can hear other voices in the background. Please move somewhere quieter or closer to the microphone."},Tt=class extends Error{constructor(n,r,i,o=false){super(i??r);this.kind=n;this.userMessage=r;this.unauthorized=o;this.name="VoiceStartError";}kind;userMessage;unauthorized};async function Dc(e){let t=(await e.text().catch(()=>"")).trim();if(!t||t.startsWith("<"))return "";try{let n=JSON.parse(t);if(typeof n=="string")return n.trim();if(n&&typeof n=="object"){let{message:r,error:i}=n;return (typeof r=="string"?r:typeof i=="string"?i:"").trim()}return ""}catch{return t}}async function Aa(e,t){let n=await Dc(e),r=`${t} rejected (${e.status})${n?`: ${n}`:""}`;if(e.status===429)return new Tt("rate_limited",n.slice(0,500)||Ze.rate_limited,r);let i=e.status===401||e.status===403;return new Tt("unavailable",Ze.unavailable,r,i)}var Oc=["rate_limited","mic_denied","no_mic","unavailable"];function Fc(e){if(e instanceof Tt)return  true;if(!e||typeof e!="object")return  false;let t=e;return t.name==="VoiceStartError"&&typeof t.kind=="string"&&Oc.includes(t.kind)&&typeof t.userMessage=="string"}function Ia(e){return Fc(e)?e:new Tt("unavailable",Ze.unavailable,e instanceof Error?e.message:String(e))}var Uc="cvz_end_user_auth_v2",Vr="cvz_end_user_last_email",Bc="cvz_end_user_pending_checkout_v2",Hc="cvz_end_user_pending_login_v1";function Ln(e){try{return localStorage.getItem(e)}catch{return null}}function Pn(e,t){try{localStorage.setItem(e,t);}catch{}}function Zt(e){try{localStorage.removeItem(e);}catch{}}function Ae(e){return e?e.expiresAt-300>Date.now()/1e3:false}function jr(e,t){if(!e)return null;try{let n=JSON.parse(e);if(n&&t(n))return n}catch{}return null}function Mn(e){let t=JSON.stringify([e.publicId??null,e.persona??null,e.historyKey??null]),n=`${Uc}:${t}`,r=`${Hc}:${t}`,i=`${Bc}:${t}`;return {authKey:n,loadAuth:()=>jr(Ln(n),o=>typeof o.token=="string"&&typeof o.expiresAt=="number"&&typeof o.email=="string"),saveAuth(o){Pn(n,JSON.stringify(o)),Pn(Vr,o.email);},clearAuth:()=>Zt(n),forget(){Zt(Vr),Zt(n);},loadPendingLogin:()=>jr(Ln(r),o=>typeof o.pendingId=="string"&&typeof o.email=="string"&&typeof o.startedAt=="number"&&Date.now()-o.startedAt<18e5),savePendingLogin:o=>Pn(r,JSON.stringify(o)),clearPendingLogin:()=>Zt(r),loadPendingCheckout:()=>jr(Ln(i),o=>typeof o.pendingId=="string"&&typeof o.planId=="number"),savePendingCheckout:o=>Pn(i,JSON.stringify(o)),clearPendingCheckout:()=>Zt(i)}}function Nn(){return Ln(Vr)}function Wr(e){return e.type==="apiKey"?{"X-API-Key":e.token}:{Authorization:`Bearer ${e.token}`}}async function en(e){try{let t=await e.json();if(t&&typeof t=="string")return t;if(t&&typeof t.message=="string")return t.message;if(t&&typeof t.error=="string")return t.error}catch{}return `${e.status} ${e.statusText}`}async function Ta(e,t,n,r,i,o){let a=await fetch(`${e}/api/chat/end_user/start_login`,{method:"POST",headers:{"Content-Type":"application/json",...Wr(t),...t.type==="apiKey"&&o?{"X-Client-Id":o}:{}},body:JSON.stringify({email:n,persona:r??void 0,language:i})});if(!a.ok)throw new Error(await en(a));return (await a.json()).pending_id}async function Pa(e,t,n,r,i,o){let a=await fetch(`${e}/api/chat/end_user/account_link`,{method:"POST",headers:{"Content-Type":"application/json",...Wr(t),...t.type==="apiKey"&&o?{"X-Client-Id":o}:{}},body:JSON.stringify({persona:r??void 0,language:i,return_url:n})});if(!a.ok)throw Object.assign(new Error(await en(a)),{status:a.status});let l=await a.json();return {url:l.url,pendingId:l.pending_id??null}}function $r(e,t,n){return new Promise(r=>{let i=new EventSource(`${e}/api/chat/end_user/wait/${encodeURIComponent(t)}`),o=l=>{clearTimeout(a),i.close(),r(l);},a=setTimeout(()=>o({status:"timed_out"}),18e5);n?.addEventListener("abort",()=>o({status:"aborted"})),i.onmessage=l=>{try{o(JSON.parse(l.data));}catch{o({status:"error"});}},i.onerror=()=>{i.readyState===EventSource.CLOSED&&o({status:"error"});};})}async function La(e,t){let n=await fetch(`${e}/api/chat/end_user/plans`,{headers:Wr(t)});if(!n.ok)throw new Error(await en(n));return (await n.json()).plans}async function Ma(e,t){let n=await fetch(`${e}/api/chat/end_user/me`,{headers:{Authorization:`Bearer ${t}`}});if(!n.ok)throw new Error(await en(n));return await n.json()}async function Na(e,t,n,r,i){let o=await fetch(`${e}/api/chat/end_user/checkout`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({plan_id:n,success_url:r,cancel_url:i})});if(!o.ok)throw new Error(await en(o));let a=await o.json();return {checkoutUrl:a.checkout_url,pendingId:a.pending_id}}var Ne="https://chat.converzen.de",Ra="Hi, how can I help you ?",jc=5;function Da(e){return typeof e=="string"&&/^https?:\/\//i.test(e.trim())}function qr(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Oa(e){if(!Array.isArray(e))return [];let t=[];for(let n of e){if(t.length>=jc)break;if(!n||typeof n!="object")continue;let r=n,i=qr(r.title);!i||!Da(r.url)||t.push({title:i,url:r.url.trim(),description:qr(r.description),imageUrl:Da(r.imageUrl)?r.imageUrl.trim():void 0,merchant:qr(r.merchant),sponsored:r.sponsored!==false});}return t}function Fa(e,t={}){let n=t.voiceSessionFactory,r=new Set,i=null,o={getContainer:()=>i,onPending:b=>p({captchaPending:b})},a=Mn(e),l={messages:[],sessionId:null,isOpen:e.autoOpen??false,isLoading:false,isStreaming:false,streamingMessage:"",thinkingMessage:"",activeToolCall:null,captchaPending:false,endUserAuth:(()=>{if(!e.endUserLicensing)return null;let b=a.loadAuth();return Ae(b)?b:null})(),showAuthNudge:false,voiceStatus:"idle",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null,voiceTtsPref:null},s=null,u=false;function c(){r.forEach(b=>b());}function p(b){l={...l,...b},c(),m();}let f={active:false,speaking:false};function m(b=l.voiceStatus==="connected"){let E=b&&(l.voiceTts??l.voiceTtsPref??true);if(!(b===f.active&&E===f.speaking)){f={active:b,speaking:E};try{e.onVoiceChange?.({active:b,speaking:E});}catch(T){console.error("cvzWidget: onVoiceChange failed",T);}}}let d={current:false},v=e.persistMessages!==false,k=Hr(e.historyKey),y=e.onSaveMessages??(v?k.save:async()=>{}),z=e.onLoadMessages??(v?k.load:async()=>({sessionId:"",messages:[]})),S=null,N=null,R=null,_="",K=null,j="",W=null;function w(){if(!R){let b=e.chatUrl||Ne;R=Br(b,e.publicId,o);}return R}async function J(b=false){if(e.apiKey)return {token:e.apiKey,type:"apiKey"};if(!e.getToken)throw new Error("Either apiKey or getToken must be provided");let E=e.getToken;if(!b){let O=N,Y=O?.expiresAt==null?null:O.expiresAt<1e12?O.expiresAt*1e3:O.expiresAt;if(O&&(Y==null||Y>Date.now()+5e3))return {token:O.token,type:"bearer"}}let T=async()=>{let O=await E(await w());return typeof O=="string"?{token:O,expiresAt:void 0}:{...O,expiresAt:O.expiresAt??O.expires_at}},L;try{L=await T();}catch(O){if(!Sa(O))throw O;let Y=e.chatUrl||Ne;R=Promise.resolve(await Ca(Y,e.publicId,o)),L=await T();}return N=L,{token:L.token,type:"bearer"}}async function G(b=false){return !b&&Ae(l.endUserAuth)?{token:l.endUserAuth.token,type:"bearer"}:J(b)}function M(){let b=e.persona;return b?typeof b=="string"?{alias:b}:b:null}let B=e.onMessage?e.messageTypes??[]:[],$=B.map(b=>`custom:${b}`),Q=B.length>0?xa({baseUrl:e.chatUrl||Ne,persist:v,getHeaders:async b=>{let E=await G(b),T=await w();return {...E.type==="apiKey"?{"X-API-Key":E.token}:{Authorization:`Bearer ${E.token}`},...T?{"X-Client-Id":T}:{}}},onMessage:b=>{if(!(b.ns!=="custom"||!B.includes(b.type)))try{e.onMessage?.(b);}catch(E){console.error("cvzWidget: onMessage failed",E);}}}):null;async function ne(){let b=new AbortController,E=setTimeout(()=>b.abort(),5e3);try{let T=await ye(),L=await fetch(`${e.chatUrl||Ne}/api/voice/info`,{headers:{Authorization:`Bearer ${T}`},signal:b.signal});return !L.ok||(await L.json()).recording!==!1}catch{return  true}finally{clearTimeout(E);}}async function ye(b=false){if(Ae(l.endUserAuth))return l.endUserAuth.token;if(!e.apiKey&&e.getToken)return (await J(b)).token;if(!e.apiKey)throw new Error("Either apiKey or getToken must be provided");let E=e.chatUrl||Ne,T=await w(),L=await fetch(`${E}/api/chat/get_token`,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":e.apiKey},body:JSON.stringify({user_id:"voice-widget",media_type:"voice",client_id:T??void 0,persona:M()})});if(!L.ok)throw await Aa(L,"voice token request");let O=await L.json();if(!O||typeof O.token!="string")throw new Error("voice token response missing token");return O.token}async function me(b,E){let T=u;if(u=false,E&&Q?.touch(E),!b){p({voiceStage:"idle"});return}d.current=true;let L=l.messages,O=[...L].reverse().find(Ce=>Ce.role==="USER"),Y={content:b,role:"ASSISTANT",createdAt:new Date().toISOString(),...T?{interrupted:true}:{}},de=[...L,Y],ee=E||l.sessionId||"";p({messages:de,sessionId:E||l.sessionId,voiceStage:"idle",showAuthNudge:false}),setTimeout(()=>{d.current=false;},0),await y(ee,de),Xe(O?.content??"",Y,ee);}function h(b){switch(b.type){case "status":p({voiceStage:b.stage});break;case "input":{let E=b.text?.trim();if(!E)break;let T=[...l.messages,{content:E,role:"USER",createdAt:new Date().toISOString()}];if(p({messages:T}),y(l.sessionId||"",T),e.onUserMessage)try{e.onUserMessage({question:E,sessionId:l.sessionId});}catch(L){console.error("cvzWidget: onUserMessage failed",L);}break}case "response":me(b.text,b.session_id);break;case "interrupted":u=true;break;case "tts_state":p({voiceTts:b.enabled});break;case "duck":case "unduck":break;case "notice":{let E=b.code==="background_voices"?e.voiceBackgroundVoicesLabel||Ze.background_voices:b.message;E&&ue(E);break}case "error":{u=false;let E=b.code==="rate_limited"&&e.endUserLicensing;ue(b.message||"Voice error",{voiceStage:"idle",...E?{showAuthNudge:true}:{}});break}}}function ue(b,E={}){let T=[...l.messages,{content:b,role:"SYSTEM",createdAt:new Date().toISOString()}];p({...E,messages:T}),y(l.sessionId||"",T);}function Se(){let b=e.extraContext?.mcp_resources;if(!Array.isArray(b))return;let E=b.filter(T=>typeof T=="string"&&T.length>0);return E.length>0?E:void 0}async function g(b,E=false){if(!n||s||l.voiceStatus==="connecting"||l.voiceStatus==="connected")return;p({voiceStatus:"connecting",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null}),u=false;let T=false;try{T=Ae(l.endUserAuth);let L=await ye(E),O=e.chatUrl||Ne;s=await n({baseUrl:O,token:L,sessionId:l.sessionId,audioElement:b,tts:l.voiceTtsPref,mcpResources:Se(),accepts:$,audioProcessing:e.voiceAudioProcessing,callbacks:{onStatusChange:Y=>p(Y==="connected"?{voiceStatus:Y}:{voiceStatus:Y,voiceStage:"idle"}),onEvent:h,onMicMuted:Y=>{Y?ue(e.voiceMicMutedLabel||Ze.mic_muted,{voiceMicMuted:!0}):p({voiceMicMuted:!1});},onError:Y=>{console.warn("cvzVoiceWidget: voice connection failed:",Y),s?.stop(),s=null,ue(Ze.connection_lost,{voiceError:Ze.connection_lost});}}});}catch(L){s=null;let O=Ia(L);if(O.unauthorized&&T&&!E)return at(),p({voiceStatus:"idle"}),g(b,true);if(O.unauthorized&&!e.apiKey&&e.getToken&&!E)return p({voiceStatus:"idle"}),g(b,true);console.warn("cvzVoiceWidget: voice could not start:",O.message);let Y={voiceStatus:"failed",voiceStage:"idle",voiceError:O.userMessage};if(O.kind==="rate_limited"&&e.endUserLicensing){p({...Y,showAuthNudge:true});return}ue(O.userMessage,Y);}}function D(){s&&(s.stop(),s=null),p({voiceStatus:"stopped",voiceStage:"idle",voiceMicMuted:false,voiceTts:null});}function te(b){s?.send({type:"set_tts",enabled:b})?p({voiceTtsPref:b,voiceTts:b}):p({voiceTtsPref:b});}function ce(b){if(l.voiceStatus!=="connected"||!s||!s.send({type:"text_input",text:b}))return  false;if(e.onUserMessage)try{e.onUserMessage({question:b,sessionId:l.sessionId});}catch(T){console.error("cvzWidget: onUserMessage failed",T);}let E=[...l.messages,{content:b,role:"USER",createdAt:new Date().toISOString()}];return p({messages:E,voiceStage:"thinking"}),y(l.sessionId||"",E),true}async function Oe(b,E,T,L=0){try{let Y=await G(L>0),de=e.chatUrl||Ne,ee=l.sessionId||"",Ce=wa({baseUrl:de,sessionId:ee,message:b.content,persona:e.persona,authToken:Y.token,authType:Y.type,clientId:await w()??void 0,extraContext:e.extraContext,accepts:$,abortSignal:T.signal}),ge="",kr=!1,_r=!1,$t=!1,qt=0,ju=350,Eo=async()=>{if(!qt)return;let fe=ju-(Date.now()-qt);fe>0&&await new Promise(Ee=>setTimeout(Ee,fe));};for await(let fe of Ce){if(T.signal.aborted)break;switch(fe.type){case "session_created":case "session_continued":fe.session_id&&Q?.touch(fe.session_id),fe.session_id&&fe.session_id!==ee&&(ee=fe.session_id,p({sessionId:fe.session_id}));break;case "thinking":fe.content&&($t||(qt=Date.now()),$t=!0,j+=fe.content,W||(W=requestAnimationFrame(()=>{let Ee=j;j="",W=null,p({thinkingMessage:l.thinkingMessage+Ee});})));break;case "tool_call_started":fe.name&&(await Eo(),$t=!0,qt=Date.now(),p({activeToolCall:fe.name}));break;case "token":fe.content&&($t&&(await Eo(),$t=!1,qt=0,j="",p({thinkingMessage:"",activeToolCall:null})),_+=fe.content,ge+=fe.content,K||(K=requestAnimationFrame(()=>{let Ee=_;_="",K=null,p({streamingMessage:l.streamingMessage+Ee});})));break;case "done":{if(ge&&ee){d.current=!0;let Ee={content:ge,role:"ASSISTANT",createdAt:new Date().toISOString(),sources:fe.sources},Ge=[...E,Ee];p({messages:Ge,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1,showAuthNudge:!1}),j="",setTimeout(()=>{d.current=!1;},0),await y(ee,Ge),Xe(b.content,Ee,ee);}else p({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),j="";S=null;return}case "error":{let Ee=fe.code||"",Ge=fe.message||"",Ao=L===0&&Ae(l.endUserAuth);if((Ee==="auth_failed"||Ge.includes("401")||Ge.includes("403")||Ge.includes("Unauthorized")||Ge.includes("Forbidden"))&&L<1&&(e.getToken&&!e.apiKey||Ao)){N=null,Ao&&at(),kr=!0;break}if(Ee==="session_expired"&&ee&&L<1){p({sessionId:null}),_r=!0;break}if(Ee==="rate_limited"&&e.endUserLicensing){p({showAuthNudge:!0,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),j="",S=null;return}let Vu={content:Ge||"An error occurred",role:"SYSTEM",createdAt:new Date().toISOString()},Io=[...E,Vu];p({messages:Io,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),j="",await y(ee||"",Io),S=null;return}}}if((kr||_r)&&L<1)return Oe(b,E,T,L+1);!T.signal.aborted&&!kr&&!_r&&(p({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),j="",S=null);}catch(Y){let de=L===0&&Ae(l.endUserAuth);if(Y instanceof Error&&(Y.message.includes("401")||Y.message.includes("403"))&&L<1&&(e.getToken&&!e.apiKey||de))return N=null,de&&at(),Oe(b,E,T,L+1);throw Y}}function pe(b,E){if(E.length===0)return;let T=l.messages.indexOf(b);if(T===-1)return;let L=l.messages.slice();L[T]={...b,cards:E},p({messages:L}),y(l.sessionId||"",L).catch(O=>console.error("cvzWidget: failed to save cards",O));}function Xe(b,E,T){let L=e.onAssistantMessage;L&&Promise.resolve().then(()=>L({question:b,answer:E.content,sessionId:T})).then(O=>pe(E,Oa(O))).catch(O=>console.error("cvzWidget: onAssistantMessage failed",O));}function Pe(b){let E=[...l.messages].reverse().find(T=>T.role==="ASSISTANT");E&&pe(E,Oa(b));}async function je(b){if(!b.trim()||l.isStreaming||ce(b.trim()))return;S&&S.abort();let E={content:b.trim(),role:"USER",createdAt:new Date().toISOString()};if(e.onUserMessage)try{e.onUserMessage({question:E.content,sessionId:l.sessionId});}catch(L){console.error("cvzWidget: onUserMessage failed",L);}let T=[...l.messages,E];p({messages:T,isLoading:true,isStreaming:true,streamingMessage:"",thinkingMessage:"",activeToolCall:null}),j="";try{let L=new AbortController;S=L,await Oe(E,T,L);}catch(L){if(L instanceof Error&&L.name==="AbortError"){p({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),j="",S=null;return}let O={content:`Error: ${L instanceof Error?L.message:"Failed to send message"}`,role:"SYSTEM",createdAt:new Date().toISOString()},Y=[...T,O];p({messages:Y,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),j="",await y(l.sessionId||"",Y),S=null;}}async function Ve(){Q?.close(),S&&(S.abort(),S=null),p({messages:[{content:e.initialGreeting||Ra,role:"SYSTEM",createdAt:new Date().toISOString()}],streamingMessage:"",thinkingMessage:"",activeToolCall:null,sessionId:null,isStreaming:false,isLoading:false}),j="",await y("",[]);}function Bt(){p({isOpen:true}),w();}function br(){p({isOpen:false});}function Ht(b){a.saveAuth(b),jt(b);}function jt(b){st();let E=l.showAuthNudge&&s!==null,T=l.endUserAuth;p({endUserAuth:b,showAuthNudge:false}),T&&T.email!==b.email?zt():E&&D();}function zt(){s&&D(),Ve();}function at(){a.clearAuth(),p({endUserAuth:null,showAuthNudge:false});}function vn(){st(),a.forget(),p({endUserAuth:null,showAuthNudge:false}),zt();}function Vt(b){if(b.key!==a.authKey)return;let E=a.loadAuth();Ae(E)?jt(E):l.endUserAuth&&(p({endUserAuth:null,showAuthNudge:false}),Nn()===null&&zt());}let lt=null;function st(){lt?.abort(),lt=null,a.clearPendingLogin();}async function Wt(b){let E=new AbortController;lt=E;let T=e.chatUrl||Ne,L=await $r(T,b.pendingId,E.signal);return L.status==="aborted"||(L.status==="verified"?Ht({token:L.chat_token,expiresAt:L.expires_at,email:L.email??b.email}):L.status==="timed_out"&&st()),L.status}async function xr(b,E){let T=e.chatUrl||Ne,L=await J(),O=L.type==="apiKey"?await w():null,Y=await Ta(T,L,b,M(),e.locale,O);st();let de={pendingId:Y,email:b,startedAt:Date.now()};return a.savePendingLogin(de),E?.(),Wt(de)}async function wr(b,E){let T=window.open("","_blank");T&&(T.opener=null);try{let L=e.chatUrl||Ne,O=b&&Ae(l.endUserAuth)?l.endUserAuth:null,Y=O?{token:O.token,type:"bearer"}:await J(),de=Y.type==="apiKey"?await w():null,{url:ee,pendingId:Ce}=await Pa(L,Y,window.location.href,M(),e.locale,de),ge=Ce?{pendingId:Ce,email:"",startedAt:Date.now()}:null;return ge&&(st(),a.savePendingLogin(ge)),T?T.location.href=ee:window.location.href=ee,E?.(),ge?await Wt(ge):"opened"}catch(L){throw T?.close(),b&&L.status===401&&at(),L}}function C(){l.showAuthNudge&&p({showAuthNudge:false});}function I(b){i=b;}if((async()=>{try{let b=await z(),E=[],T=null;b&&typeof b=="object"&&"messages"in b&&"sessionId"in b?(E=b.messages||[],T=b.sessionId||null):Array.isArray(b)&&(E=b),E.length===0&&(E=[{content:e.initialGreeting||Ra,role:"SYSTEM",createdAt:new Date().toISOString()}]),p({sessionId:T,messages:E});}catch(b){console.error("Failed to load messages:",b);}})(),e.endUserLicensing){typeof window<"u"&&window.addEventListener?.("storage",Vt);let b=a.loadPendingLogin();b&&!l.endUserAuth&&Wt(b);let E=a.loadPendingCheckout();if(E){let T=e.chatUrl||Ne;$r(T,E.pendingId).finally(()=>{a.clearPendingCheckout();});}}function q(){Q?.close(),m(false),typeof window<"u"&&window.removeEventListener?.("storage",Vt),lt?.abort(),lt=null,s&&(s.stop(),s=null),S&&(S.abort(),S=null),K&&(cancelAnimationFrame(K),K=null),W&&(cancelAnimationFrame(W),W=null);}return {getState:()=>l,subscribe(b){return r.add(b),()=>r.delete(b)},sendMessage:je,open:Bt,close:br,clearHistory:Ve,authenticateEndUser:Ht,deauthenticateEndUser:at,signOutEndUser:vn,loginEndUser:xr,openAccountPage:wr,dismissAuthNudge:C,getTenantAuthToken:J,setCaptchaContainer:I,addCards:Pe,startVoice:b=>g(b),stopVoice:D,setVoiceTts:te,recordsVoice:ne,isFinalizingRef:d,dispose:q}}var Rn=null;function Ua(){return Rn}function Ba(e){let t=In(()=>Fa(e),[e]),n=da(t.subscribe,t.getState);return Me(()=>(Rn=t,()=>{Rn===t&&(Rn=null),t.dispose();}),[t]),{...n,sendMessage:t.sendMessage,open:t.open,close:t.close,clearHistory:t.clearHistory,authenticateEndUser:t.authenticateEndUser,deauthenticateEndUser:t.deauthenticateEndUser,signOutEndUser:t.signOutEndUser,loginEndUser:t.loginEndUser,openAccountPage:t.openAccountPage,dismissAuthNudge:t.dismissAuthNudge,getTenantAuthToken:t.getTenantAuthToken,setCaptchaContainer:t.setCaptchaContainer,addCards:t.addCards,startVoice:t.startVoice,stopVoice:t.stopVoice,setVoiceTts:t.setVoiceTts,recordsVoice:t.recordsVoice,isFinalizingRef:t.isFinalizingRef,dispose:t.dispose}}var Vc={signIn:"Sign in",account:"Account",limitReached:"You've reached the free limit. Sign in to use your own token budget.",balanceUsedUp:"Your token budget is used up.",emailIntro:"Enter your email and we'll send you a login link, so you can use your own token budget.",emailPlaceholder:"you@example.com",invalidEmail:"Enter a valid email address.",sendLink:"Send login link",resendWait:"Wait {seconds}s to resend",checkEmail:"Check your email",linkSent:"We sent a login link to {email}. Open it to continue - you can leave this open.",linkExpired:"That link expired before it was opened. You can send a new one below.",loginFailed:"Something went wrong confirming your login. Please try again.",signedInAs:"Signed in as {email}",loadingBalance:"Loading your balance...",tokensLeft:"{tokens} tokens left",plan:"Plan: {plan}",renews:"Renews {date}",noBalance:"You have no tokens left. The free limit applies until your budget is topped up.",buyMore:"Buy more",buy:"Buy",redirecting:"Redirecting...",perPeriod:"{price} / period",planTokens:"{tokens} tokens",accountPage:"Top up or manage",accountPageIntro:"Sign in with your email address on the account page. It opens in a new tab.",accountPageOpened:"Continue in the tab that just opened. Once you have signed in there, you can go on here.",differentEmail:"Use a different email",signOut:"Sign out",signOutHint:"Ends the conversation on this device. Your tokens stay in your account.",back:"Back",close:"Close"};function Ha(e){return {...Vc,...e}}function Re(e,t){return e.replace(/\{(\w+)\}/g,(n,r)=>r in t?String(t[r]):n)}var Wc=0;function x(e,t,n,r,i,o){t||(t={});var a,l,s=t;if("ref"in s)for(l in s={},t)l=="ref"?a=t[l]:s[l]=t[l];var u={type:e,props:s,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Wc,__i:-1,__u:0,__source:i,__self:o};if(typeof e=="function"&&(a=e.defaultProps))for(l in a)s[l]===void 0&&(s[l]=a[l]);return H.vnode&&H.vnode(u),u}var $c=60*1e3;function ja(e,t,n){try{return new Intl.NumberFormat(n,{style:"currency",currency:t.toUpperCase()}).format(e/100)}catch{return `${(e/100).toFixed(2)} ${t.toUpperCase()}`}}function qc(e,t){return new Date(e*1e3).toLocaleDateString(t,{year:"numeric",month:"short",day:"numeric"})}function Dn(e){return e instanceof Error?e.message:String(e)}var Va=({open:e,onClose:t,darkMode:n,baseUrl:r,labels:i,locale:o,endUserAuth:a,login:l,onSignOut:s,openAccountPage:u,onHasTokens:c,savePendingCheckout:p,initialEmail:f})=>{let[m,d]=be("email"),[v,k]=be(""),[y,z]=be(null),[S,N]=be(0),[R,_]=be(null),[K,j]=be([]),[W,w]=be(null),[J,G]=be(Date.now()),M=a?.token;if(Me(()=>{if(!e)return;if(z(null),!a||!M){k(f??""),d(ce=>ce==="waiting"?ce:"email");return}let D=false;k(a.email),d("status"),_(null);let te=()=>{Ma(r,M).then(ce=>{D||(_(ce),ce.total_vtokens_remaining>0&&c());}).catch(ce=>!D&&z(Dn(ce)));};if(te(),u){let ce=()=>document.visibilityState==="visible"&&te();return document.addEventListener("visibilitychange",ce),()=>{D=true,document.removeEventListener("visibilitychange",ce);}}return La(r,{token:M,type:"bearer"}).then(ce=>!D&&j(ce)).catch(()=>!D&&j([])),()=>{D=true;}},[e,M]),Me(()=>{if(S<=Date.now())return;let D=setInterval(()=>G(Date.now()),1e3);return ()=>clearInterval(D)},[S]),!e)return null;let B=Math.max(0,Math.ceil((S-J)/1e3)),$=()=>{let D=v.trim();if(!D||!D.includes("@")){z(i.invalidEmail);return}Q(()=>l(D,()=>{G(Date.now()),N(Date.now()+$c),d("waiting");}));},Q=async D=>{z(null);try{let te=await D();te==="verified"?d("status"):te==="timed_out"?(z(i.linkExpired),d("email")):te!=="aborted"&&te!=="opened"&&(z(i.loginFailed),d("email"));}catch(te){z(Dn(te)),d("email");}},ne=async()=>{z(null);try{await u?.(!0);}catch(D){z(Dn(D));}},ye=async D=>{if(a){z(null),w(D.id);try{let te=window.location.href,{checkoutUrl:ce,pendingId:Oe}=await Na(r,a.token,D.id,te,te);p({pendingId:Oe,planId:D.id}),window.location.href=ce;}catch(te){z(Dn(te)),w(null);}}},me=n?"cvz-text-gray-100":"cvz-text-gray-800",h=n?"cvz-text-gray-400":"cvz-text-gray-500",ue=n?"cvz-bg-gray-800":"cvz-bg-white",Se=n?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100":"cvz-bg-white cvz-border-gray-300 cvz-text-gray-800",g="cvz-bg-blue-600 hover:cvz-bg-blue-700 cvz-text-white disabled:cvz-opacity-50 disabled:cvz-cursor-not-allowed";return x("div",{className:"cvz-absolute cvz-inset-0 cvz-z-20 cvz-flex cvz-flex-col",children:x("div",{className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-5 cvz-flex cvz-flex-col cvz-gap-4 ${ue}`,children:[x("div",{className:"cvz-flex cvz-justify-between cvz-items-start",children:[x("h3",{className:`cvz-font-bold cvz-text-lg ${me}`,children:i.account}),x("button",{onClick:t,className:`cvz-p-1 cvz-rounded-md ${n?"cvz-text-gray-400 hover:cvz-text-white":"cvz-text-gray-400 hover:cvz-text-gray-700"}`,title:i.close,children:"\u2715"})]}),y&&x("p",{className:"cvz-text-sm cvz-text-red-500",children:y}),m==="email"&&u&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[x("p",{className:`cvz-text-sm ${h}`,children:i.accountPageIntro}),x("button",{onClick:()=>{Q(()=>u(!1,()=>d("waiting")));},className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.signIn})]}),m==="email"&&!u&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[x("p",{className:`cvz-text-sm ${h}`,children:i.emailIntro}),x("input",{type:"email",value:v,onInput:D=>k(D.target.value),placeholder:i.emailPlaceholder,className:`cvz-border cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm ${Se}`,onKeyDown:D=>{D.key==="Enter"&&$();}}),x("button",{onClick:$,disabled:B>0,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:B>0?Re(i.resendWait,{seconds:B}):i.sendLink})]}),m==="waiting"&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-2 cvz-items-center cvz-py-6 cvz-text-center",children:[u?x("p",{className:`cvz-text-sm ${me}`,children:i.accountPageOpened}):x(ke,{children:[x("p",{className:`cvz-text-sm ${me}`,children:i.checkEmail}),x("p",{className:`cvz-text-xs ${h}`,children:Re(i.linkSent,{email:v.trim()})})]}),x("button",{onClick:()=>d("email"),className:`cvz-text-xs cvz-underline ${h}`,children:i.back})]}),m==="status"&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[x("p",{className:`cvz-text-sm ${me}`,children:Re(i.signedInAs,{email:a?.email??""})}),R?x("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-text-sm cvz-flex cvz-flex-col cvz-gap-1 ${n?"cvz-border-gray-600":"cvz-border-gray-200"} ${me}`,children:[x("span",{children:Re(i.tokensLeft,{tokens:Math.floor(R.total_vtokens_remaining).toLocaleString(o)})}),R.plan_name&&x("span",{className:h,children:Re(i.plan,{plan:R.plan_name})}),R.current_period_end&&x("span",{className:h,children:Re(i.renews,{date:qc(R.current_period_end,o)})}),R.total_vtokens_remaining<=0&&x("span",{className:h,children:i.noBalance})]}):!y&&x("p",{className:`cvz-text-sm ${h}`,children:i.loadingBalance}),u&&x("button",{onClick:ne,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.accountPage}),K.length>0&&x("button",{onClick:()=>d("plans"),className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.buyMore}),x("button",{onClick:()=>{k(""),d("email"),z(null);},className:`cvz-text-xs cvz-underline cvz-self-start ${h}`,children:i.differentEmail}),x("div",{className:`cvz-flex cvz-flex-col cvz-gap-1 cvz-border-t cvz-pt-3 ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[x("button",{onClick:()=>{s(),t();},className:`cvz-rounded-lg cvz-border cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${n?"cvz-border-gray-600 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-border-gray-300 cvz-text-gray-800 hover:cvz-bg-gray-100"}`,children:i.signOut}),x("p",{className:`cvz-text-xs ${h}`,children:i.signOutHint})]})]}),m==="plans"&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[K.map(D=>x("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-flex cvz-justify-between cvz-items-center ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[x("div",{children:[x("p",{className:`cvz-text-sm cvz-font-medium ${me}`,children:D.name}),x("p",{className:`cvz-text-xs ${h}`,children:[D.kind==="subscription"?Re(i.perPeriod,{price:ja(D.price_cents,D.currency,o)}):ja(D.price_cents,D.currency,o)," \xB7 ",Re(i.planTokens,{tokens:D.included_vtokens.toLocaleString(o)})]})]}),x("button",{onClick:()=>ye(D),disabled:W===D.id,className:`cvz-rounded-lg cvz-px-3 cvz-py-1.5 cvz-text-sm cvz-font-medium ${g}`,children:W===D.id?i.redirecting:i.buy})]},D.id)),a&&x("button",{onClick:()=>d("status"),className:`cvz-text-xs cvz-underline cvz-self-start ${h}`,children:i.back})]})]})})};var Kc="calc(100vw - 2rem)",Yc="calc(100dvh - 8rem)",Wa=e=>{if(!e?.position)return {bottom:"1rem",right:"1rem"};if(typeof e.position=="string")switch(e.position){case "bottom-right":return {bottom:"1rem",right:"1rem"};case "bottom-left":return {bottom:"1rem",left:"1rem"};case "top-right":return {top:"1rem",right:"1rem"};case "top-left":return {top:"1rem",left:"1rem"};default:return {bottom:"1rem",right:"1rem"}}else {let t={};return e.position.bottom&&(t.bottom=e.position.bottom),e.position.top&&(t.top=e.position.top),e.position.left&&(t.left=e.position.left),e.position.right&&(t.right=e.position.right),t}},$a=e=>{let t={maxWidth:Kc,maxHeight:Yc};if(!e?.dialogSize)return {width:"350px",height:"500px",...t};if(typeof e.dialogSize=="string")switch(e.dialogSize){case "small":return {width:"300px",height:"400px",...t};case "medium":return {width:"350px",height:"500px",...t};case "large":return {width:"400px",height:"600px",...t};default:return {width:"350px",height:"500px",...t}}else return {width:`${Math.max(250,e.dialogSize.width)}px`,height:`${Math.max(300,e.dialogSize.height)}px`,...t}},qa=e=>e?.frameColor||"#E5E7EB",Ka=(e,t)=>{let n=e?.buttonColor;return t?{backgroundColor:n?.open||"#1F2937"}:{backgroundColor:n?.normal||"#2563EB","--hover-color":n?.hover||"#1D4ED8"}};function Ya(e,t){let n={};return (e[e.length-1]===""?[...e,""]:e).join((n.padRight?" ":"")+","+(n.padLeft===false?"":" ")).trim()}var Xc=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Gc=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Jc={};function On(e,t){return ((Jc).jsx?Gc:Xc).test(e)}var Qc=/[ \t\n\f\r]/g;function Kr(e){return typeof e=="object"?e.type==="text"?Xa(e.value):false:Xa(e)}function Xa(e){return e.replace(Qc,"")===""}var $e=class{constructor(t,n,r){this.normal=n,this.property=t,r&&(this.space=r);}};$e.prototype.normal={};$e.prototype.property={};$e.prototype.space=void 0;function Yr(e,t){let n={},r={};for(let i of e)Object.assign(n,i.property),Object.assign(r,i.normal);return new $e(n,r,t)}function tn(e){return e.toLowerCase()}var ve=class{constructor(t,n){this.attribute=n,this.property=t;}};ve.prototype.attribute="";ve.prototype.booleanish=false;ve.prototype.boolean=false;ve.prototype.commaOrSpaceSeparated=false;ve.prototype.commaSeparated=false;ve.prototype.defined=false;ve.prototype.mustUseProperty=false;ve.prototype.number=false;ve.prototype.overloadedBoolean=false;ve.prototype.property="";ve.prototype.spaceSeparated=false;ve.prototype.space=void 0;var nn={};To(nn,{boolean:()=>V,booleanish:()=>ie,commaOrSpaceSeparated:()=>ze,commaSeparated:()=>qe,number:()=>A,overloadedBoolean:()=>Fn,spaceSeparated:()=>Z});var Zc=0,V=ct(),ie=ct(),Fn=ct(),A=ct(),Z=ct(),qe=ct(),ze=ct();function ct(){return 2**++Zc}var Xr=Object.keys(nn),pt=class extends ve{constructor(t,n,r,i){let o=-1;if(super(t,n),Ga(this,"space",i),typeof r=="number")for(;++o<Xr.length;){let a=Xr[o];Ga(this,Xr[o],(r&nn[a])===nn[a]);}}};pt.prototype.defined=true;function Ga(e,t,n){n&&(e[t]=n);}function Ie(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let o=new pt(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(o.mustUseProperty=true),t[r]=o,n[tn(r)]=r,n[tn(o.attribute)]=r;}return new $e(t,n,e.space)}var Gr=Ie({properties:{ariaActiveDescendant:null,ariaAtomic:ie,ariaAutoComplete:null,ariaBusy:ie,ariaChecked:ie,ariaColCount:A,ariaColIndex:A,ariaColSpan:A,ariaControls:Z,ariaCurrent:null,ariaDescribedBy:Z,ariaDetails:null,ariaDisabled:ie,ariaDropEffect:Z,ariaErrorMessage:null,ariaExpanded:ie,ariaFlowTo:Z,ariaGrabbed:ie,ariaHasPopup:null,ariaHidden:ie,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:Z,ariaLevel:A,ariaLive:null,ariaModal:ie,ariaMultiLine:ie,ariaMultiSelectable:ie,ariaOrientation:null,ariaOwns:Z,ariaPlaceholder:null,ariaPosInSet:A,ariaPressed:ie,ariaReadOnly:ie,ariaRelevant:null,ariaRequired:ie,ariaRoleDescription:Z,ariaRowCount:A,ariaRowIndex:A,ariaRowSpan:A,ariaSelected:ie,ariaSetSize:A,ariaSort:null,ariaValueMax:A,ariaValueMin:A,ariaValueNow:A,ariaValueText:null,role:null},transform(e,t){return t==="role"?t:"aria-"+t.slice(4).toLowerCase()}});function Un(e,t){return t in e?e[t]:t}function Bn(e,t){return Un(e,t.toLowerCase())}var Ja=Ie({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:qe,acceptCharset:Z,accessKey:Z,action:null,allow:null,allowFullScreen:V,allowPaymentRequest:V,allowUserMedia:V,alpha:V,alt:null,as:null,async:V,autoCapitalize:null,autoComplete:Z,autoFocus:V,autoPlay:V,blocking:Z,capture:null,charSet:null,checked:V,cite:null,className:Z,closedBy:null,colorSpace:null,cols:A,colSpan:A,command:null,commandFor:null,content:null,contentEditable:ie,controls:V,controlsList:Z,coords:A|qe,crossOrigin:null,data:null,dateTime:null,decoding:null,default:V,defer:V,dir:null,dirName:null,disabled:V,download:Fn,draggable:ie,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:V,formTarget:null,headers:Z,height:A,hidden:Fn,high:A,href:null,hrefLang:null,htmlFor:Z,httpEquiv:Z,id:null,imageSizes:null,imageSrcSet:null,inert:V,inputMode:null,integrity:null,is:null,isMap:V,itemId:null,itemProp:Z,itemRef:Z,itemScope:V,itemType:Z,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:V,low:A,manifest:null,max:null,maxLength:A,media:null,method:null,min:null,minLength:A,multiple:V,muted:V,name:null,nonce:null,noModule:V,noValidate:V,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:V,optimum:A,pattern:null,ping:Z,placeholder:null,playsInline:V,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:V,referrerPolicy:null,rel:Z,required:V,reversed:V,rows:A,rowSpan:A,sandbox:Z,scope:null,scoped:V,seamless:V,selected:V,shadowRootClonable:V,shadowRootCustomElementRegistry:V,shadowRootDelegatesFocus:V,shadowRootMode:null,shadowRootSerializable:V,shape:null,size:A,sizes:null,slot:null,span:A,spellCheck:ie,src:null,srcDoc:null,srcLang:null,srcSet:null,start:A,step:null,style:null,tabIndex:A,target:null,title:null,translate:null,type:null,typeMustMatch:V,useMap:null,value:ie,width:A,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:Z,axis:null,background:null,bgColor:null,border:A,borderColor:null,bottomMargin:A,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:V,declare:V,event:null,face:null,frame:null,frameBorder:null,hSpace:A,leftMargin:A,link:null,longDesc:null,lowSrc:null,marginHeight:A,marginWidth:A,noResize:V,noHref:V,noShade:V,noWrap:V,object:null,profile:null,prompt:null,rev:null,rightMargin:A,rules:null,scheme:null,scrolling:ie,standby:null,summary:null,text:null,topMargin:A,valueType:null,version:null,vAlign:null,vLink:null,vSpace:A,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:V,disablePictureInPicture:V,disableRemotePlayback:V,exportParts:qe,part:Z,prefix:null,property:null,results:A,security:null,unselectable:null},space:"html",transform:Bn});var Qa=Ie({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:ze,accentHeight:A,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:A,amplitude:A,arabicForm:null,ascent:A,attributeName:null,attributeType:null,azimuth:A,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:A,by:null,calcMode:null,capHeight:A,className:Z,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:A,diffuseConstant:A,direction:null,display:null,dur:null,divisor:A,dominantBaseline:null,download:V,dx:null,dy:null,edgeMode:null,editable:null,elevation:A,enableBackground:null,end:null,event:null,exponent:A,externalResourcesRequired:null,fill:null,fillOpacity:A,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:qe,g2:qe,glyphName:qe,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:A,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:A,horizOriginX:A,horizOriginY:A,id:null,ideographic:A,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:A,k:A,k1:A,k2:A,k3:A,k4:A,kernelMatrix:ze,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:A,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:A,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:A,overlineThickness:A,paintOrder:null,panose1:null,path:null,pathLength:A,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:Z,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:A,pointsAtY:A,pointsAtZ:A,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:ze,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:ze,rev:ze,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:ze,requiredFeatures:ze,requiredFonts:ze,requiredFormats:ze,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:A,specularExponent:A,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:A,strikethroughThickness:A,string:null,stroke:null,strokeDashArray:ze,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:A,strokeOpacity:A,strokeWidth:null,style:null,surfaceScale:A,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:ze,tabIndex:A,tableValues:null,target:null,targetX:A,targetY:A,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:ze,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:A,underlineThickness:A,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:A,values:null,vAlphabetic:A,vMathematical:A,vectorEffect:null,vHanging:A,vIdeographic:A,version:null,vertAdvY:A,vertOriginX:A,vertOriginY:A,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:A,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Un});var Jr=Ie({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,t){return "xlink:"+t.slice(5).toLowerCase()}});var Qr=Ie({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Bn});var Zr=Ie({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,t){return "xml:"+t.slice(3).toLowerCase()}});var ei={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"};var ep=/[A-Z]/g,Za=/-[a-z]/g,tp=/^data[-\w.:]+$/i;function ti(e,t){let n=tn(t),r=t,i=ve;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&tp.test(t)){if(t.charAt(4)==="-"){let o=t.slice(5).replace(Za,rp);r="data"+o.charAt(0).toUpperCase()+o.slice(1);}else {let o=t.slice(4);if(!Za.test(o)){let a=o.replace(ep,np);a.charAt(0)!=="-"&&(a="-"+a),t="data"+a;}}i=pt;}return new i(r,t)}function np(e){return "-"+e.toLowerCase()}function rp(e){return e.charAt(1).toUpperCase()}var el=Yr([Gr,Ja,Jr,Qr,Zr],"html"),Hn=Yr([Gr,Qa,Jr,Qr,Zr],"svg");function tl(e){return e.join(" ").trim()}var gl=Po(fl());var Vn=ml("end"),Pt=ml("start");function ml(e){return t;function t(n){let r=n&&n.position&&n.position[e]||{};if(typeof r.line=="number"&&r.line>0&&typeof r.column=="number"&&r.column>0)return {line:r.line,column:r.column,offset:typeof r.offset=="number"&&r.offset>-1?r.offset:void 0}}}function ii(e){let t=Pt(e),n=Vn(e);if(t&&n)return {start:t,end:n}}function et(e){return !e||typeof e!="object"?"":"position"in e||"type"in e?dl(e.position):"start"in e||"end"in e?dl(e):"line"in e||"column"in e?oi(e):""}function oi(e){return hl(e&&e.line)+":"+hl(e&&e.column)}function dl(e){return oi(e&&e.start)+"-"+oi(e&&e.end)}function hl(e){return e&&typeof e=="number"?e:1}var le=class extends Error{constructor(t,n,r){super(),typeof n=="string"&&(r=n,n=void 0);let i="",o={},a=false;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof t=="string"?i=t:!o.cause&&t&&(a=true,i=t.message,o.cause=t),!o.ruleId&&!o.source&&typeof r=="string"){let s=r.indexOf(":");s===-1?o.ruleId=r:(o.source=r.slice(0,s),o.ruleId=r.slice(s+1));}if(!o.place&&o.ancestors&&o.ancestors){let s=o.ancestors[o.ancestors.length-1];s&&(o.place=s.position);}let l=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=i,this.line=l?l.line:void 0,this.name=et(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=a&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0;}};le.prototype.file="";le.prototype.name="";le.prototype.reason="";le.prototype.message="";le.prototype.stack="";le.prototype.column=void 0;le.prototype.line=void 0;le.prototype.ancestors=void 0;le.prototype.cause=void 0;le.prototype.fatal=void 0;le.prototype.place=void 0;le.prototype.ruleId=void 0;le.prototype.source=void 0;var ai={}.hasOwnProperty,Ip=new Map,Tp=/[A-Z]/g,Pp=new Set(["table","tbody","thead","tfoot","tr"]),Lp=new Set(["td","th"]),vl="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function li(e,t){if(!t||t.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");r=Bp(n,t.jsxDEV);}else {if(typeof t.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof t.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");r=Up(n,t.jsx,t.jsxs);}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||"react",evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||false,passKeys:t.passKeys!==false,passNode:t.passNode||false,schema:t.space==="svg"?Hn:el,stylePropertyNameCase:t.stylePropertyNameCase||"dom",tableCellAlignToStyle:t.tableCellAlignToStyle!==false},o=yl(i,e,void 0);return o&&typeof o!="string"?o:i.create(e,i.Fragment,{children:o||void 0},void 0)}function yl(e,t,n){if(t.type==="element")return Mp(e,t,n);if(t.type==="mdxFlowExpression"||t.type==="mdxTextExpression")return Np(e,t);if(t.type==="mdxJsxFlowElement"||t.type==="mdxJsxTextElement")return Dp(e,t,n);if(t.type==="mdxjsEsm")return Rp(e,t);if(t.type==="root")return Op(e,t,n);if(t.type==="text")return Fp(e,t)}function Mp(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()==="svg"&&r.space==="html"&&(i=Hn,e.schema=i),e.ancestors.push(t);let o=xl(e,t.tagName,false),a=Hp(e,t),l=ui(e,t);return Pp.has(t.tagName)&&(l=l.filter(function(s){return typeof s=="string"?!Kr(s):true})),bl(e,a,o,t),si(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function Np(e,t){if(t.data&&t.data.estree&&e.evaluater){let r=t.data.estree.body[0];return r.type,e.evaluater.evaluateExpression(r.expression)}on(e,t.position);}function Rp(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);on(e,t.position);}function Dp(e,t,n){let r=e.schema,i=r;t.name==="svg"&&r.space==="html"&&(i=Hn,e.schema=i),e.ancestors.push(t);let o=t.name===null?e.Fragment:xl(e,t.name,true),a=jp(e,t),l=ui(e,t);return bl(e,a,o,t),si(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function Op(e,t,n){let r={};return si(r,ui(e,t)),e.create(t,e.Fragment,r,n)}function Fp(e,t){return t.value}function bl(e,t,n,r){typeof n!="string"&&n!==e.Fragment&&e.passNode&&(t.node=r);}function si(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n);}}function Up(e,t,n){return r;function r(i,o,a,l){let u=Array.isArray(a.children)?n:t;return l?u(o,a,l):u(o,a)}}function Bp(e,t){return n;function n(r,i,o,a){let l=Array.isArray(o.children),s=Pt(r);return t(i,o,a,l,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function Hp(e,t){let n={},r,i;for(i in t.properties)if(i!=="children"&&ai.call(t.properties,i)){let o=Vp(e,i,t.properties[i]);if(o){let[a,l]=o;e.tableCellAlignToStyle&&a==="align"&&typeof l=="string"&&Lp.has(t.tagName)?r=l:n[a]=l;}}if(r){let o=n.style||(n.style={});o[e.stylePropertyNameCase==="css"?"text-align":"textAlign"]=r;}return n}function jp(e,t){let n={};for(let r of t.attributes)if(r.type==="mdxJsxExpressionAttribute")if(r.data&&r.data.estree&&e.evaluater){let o=r.data.estree.body[0];o.type;let a=o.expression;a.type;let l=a.properties[0];l.type,Object.assign(n,e.evaluater.evaluateExpression(l.argument));}else on(e,t.position);else {let i=r.name,o;if(r.value&&typeof r.value=="object")if(r.value.data&&r.value.data.estree&&e.evaluater){let l=r.value.data.estree.body[0];l.type,o=e.evaluater.evaluateExpression(l.expression);}else on(e,t.position);else o=r.value===null?true:r.value;n[i]=o;}return n}function ui(e,t){let n=[],r=-1,i=e.passKeys?new Map:Ip;for(;++r<t.children.length;){let o=t.children[r],a;if(e.passKeys){let s=o.type==="element"?o.tagName:o.type==="mdxJsxFlowElement"||o.type==="mdxJsxTextElement"?o.name:void 0;if(s){let u=i.get(s)||0;a=s+"-"+u,i.set(s,u+1);}}let l=yl(e,o,a);l!==void 0&&n.push(l);}return n}function Vp(e,t,n){let r=ti(e.schema,t);if(!(n==null||typeof n=="number"&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?Ya(n):tl(n)),r.property==="style"){let i=typeof n=="object"?n:Wp(e,String(n));return e.stylePropertyNameCase==="css"&&(i=$p(i)),["style",i]}return [e.elementAttributeNameCase==="react"&&r.space?ei[r.property]||r.property:r.attribute,n]}}function Wp(e,t){try{return (0,gl.default)(t,{reactCompat:!0})}catch(n){if(e.ignoreInvalidStyle)return {};let r=n,i=new le("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:r,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw i.file=e.filePath||void 0,i.url=vl+"#cannot-parse-style-attribute",i}}function xl(e,t,n){let r;if(!n)r={type:"Literal",value:t};else if(t.includes(".")){let i=t.split("."),o=-1,a;for(;++o<i.length;){let l=On(i[o])?{type:"Identifier",name:i[o]}:{type:"Literal",value:i[o]};a=a?{type:"MemberExpression",object:a,property:l,computed:!!(o&&l.type==="Literal"),optional:false}:l;}r=a;}else r=On(t)&&!/^[a-z]/.test(t)?{type:"Identifier",name:t}:{type:"Literal",value:t};if(r.type==="Literal"){let i=r.value;return ai.call(e.components,i)?e.components[i]:i}if(e.evaluater)return e.evaluater.evaluateExpression(r);on(e);}function on(e,t){let n=new le("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=e.filePath||void 0,n.url=vl+"#cannot-handle-mdx-estrees-without-createevaluater",n}function $p(e){let t={},n;for(n in e)ai.call(e,n)&&(t[qp(n)]=e[n]);return t}function qp(e){let t=e.replace(Tp,Kp);return t.slice(0,3)==="ms-"&&(t="-"+t),t}function Kp(e){return "-"+e.toLowerCase()}var an={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]};var Yp={};function mt(e,t){let n=Yp,r=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:true,i=typeof n.includeHtml=="boolean"?n.includeHtml:true;return kl(e,r,i)}function kl(e,t,n){if(Xp(e)){if("value"in e)return e.type==="html"&&!n?"":e.value;if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return wl(e.children,t,n)}return Array.isArray(e)?wl(e,t,n):""}function wl(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=kl(e[i],t,n);return r.join("")}function Xp(e){return !!(e&&typeof e=="object")}var _l=document.createElement("i");function Lt(e){let t="&"+e+";";_l.innerHTML=t;let n=_l.textContent;return n.charCodeAt(n.length-1)===59&&e!=="semi"||n===t?false:n}function se(e,t,n,r){let i=e.length,o=0,a;if(t<0?t=-t>i?0:i+t:t=t>i?i:t,n=n>0?n:0,r.length<1e4)a=Array.from(r),a.unshift(t,n),e.splice(...a);else for(n&&e.splice(t,n);o<r.length;)a=r.slice(o,o+1e4),a.unshift(t,0),e.splice(...a),o+=1e4,t+=1e4;}function _e(e,t){return e.length>0?(se(e,e.length,0,t),e):t}var zl={}.hasOwnProperty;function Wn(e){let t={},n=-1;for(;++n<e.length;)Gp(t,e[n]);return t}function Gp(e,t){let n;for(n in t){let i=(zl.call(e,n)?e[n]:void 0)||(e[n]={}),o=t[n],a;if(o)for(a in o){zl.call(i,a)||(i[a]=[]);let l=o[a];Jp(i[a],Array.isArray(l)?l:l?[l]:[]);}}}function Jp(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add==="after"?e:r).push(t[n]);se(e,0,0,r);}function $n(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"\uFFFD":String.fromCodePoint(n)}function xe(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var he=tt(/[A-Za-z]/),oe=tt(/[\dA-Za-z]/),Sl=tt(/[#-'*+\--9=?A-Z^-~]/);function dt(e){return e!==null&&(e<32||e===127)}var ln=tt(/\d/),Cl=tt(/[\dA-Fa-f]/),El=tt(/[!-/:-@[-`{-~]/);function P(e){return e!==null&&e<-2}function X(e){return e!==null&&(e<0||e===32)}function U(e){return e===-2||e===-1||e===32}var ht=tt(/\p{P}|\p{S}/u),Ue=tt(/\s/);function tt(e){return t;function t(n){return n!==null&&n>-1&&e.test(String.fromCharCode(n))}}function Te(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let o=e.charCodeAt(n),a="";if(o===37&&oe(e.charCodeAt(n+1))&&oe(e.charCodeAt(n+2)))i=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(a=String.fromCharCode(o));else if(o>55295&&o<57344){let l=e.charCodeAt(n+1);o<56320&&l>56319&&l<57344?(a=String.fromCharCode(o,l),i=1):a="\uFFFD";}else a=String.fromCharCode(o);a&&(t.push(e.slice(r,n),encodeURIComponent(a)),r=n+i+1,a=""),i&&(n+=i,i=0);}return t.join("")+e.slice(r)}function F(e,t,n,r){let i=r?r-1:Number.POSITIVE_INFINITY,o=0;return a;function a(s){return U(s)?(e.enter(n),l(s)):t(s)}function l(s){return U(s)&&o++<i?(e.consume(s),l):(e.exit(n),t(s))}}var Al={tokenize:Qp};function Qp(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(l){if(l===null){e.consume(l);return}return e.enter("lineEnding"),e.consume(l),e.exit("lineEnding"),F(e,t,"linePrefix")}function i(l){return e.enter("paragraph"),o(l)}function o(l){let s=e.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=s),n=s,a(l)}function a(l){if(l===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(l);return}return P(l)?(e.consume(l),e.exit("chunkText"),o):(e.consume(l),a)}}var Tl={tokenize:Zp},Il={tokenize:ef};function Zp(e){let t=this,n=[],r=0,i,o,a;return l;function l(S){if(r<n.length){let N=n[r];return t.containerState=N[1],e.attempt(N[0].continuation,s,u)(S)}return u(S)}function s(S){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&z();let N=t.events.length,R=N,_;for(;R--;)if(t.events[R][0]==="exit"&&t.events[R][1].type==="chunkFlow"){_=t.events[R][1].end;break}y(r);let K=N;for(;K<t.events.length;)t.events[K][1].end={..._},K++;return se(t.events,R+1,0,t.events.slice(N)),t.events.length=K,u(S)}return l(S)}function u(S){if(r===n.length){if(!i)return f(S);if(i.currentConstruct&&i.currentConstruct.concrete)return d(S);t.interrupt=!!(i.currentConstruct&&!i._gfmTableDynamicInterruptHack);}return t.containerState={},e.check(Il,c,p)(S)}function c(S){return i&&z(),y(r),f(S)}function p(S){return t.parser.lazy[t.now().line]=r!==n.length,a=t.now().offset,d(S)}function f(S){return t.containerState={},e.attempt(Il,m,d)(S)}function m(S){return r++,n.push([t.currentConstruct,t.containerState]),f(S)}function d(S){if(S===null){i&&z(),y(0),e.consume(S);return}return i=i||t.parser.flow(t.now()),e.enter("chunkFlow",{_tokenizer:i,contentType:"flow",previous:o}),v(S)}function v(S){if(S===null){k(e.exit("chunkFlow"),true),y(0),e.consume(S);return}return P(S)?(e.consume(S),k(e.exit("chunkFlow")),r=0,t.interrupt=void 0,l):(e.consume(S),v)}function k(S,N){let R=t.sliceStream(S);if(N&&R.push(null),S.previous=o,o&&(o.next=S),o=S,i.defineSkip(S.start),i.write(R),t.parser.lazy[S.start.line]){let _=i.events.length;for(;_--;)if(i.events[_][1].start.offset<a&&(!i.events[_][1].end||i.events[_][1].end.offset>a))return;let K=t.events.length,j=K,W,w;for(;j--;)if(t.events[j][0]==="exit"&&t.events[j][1].type==="chunkFlow"){if(W){w=t.events[j][1].end;break}W=true;}for(y(r),_=K;_<t.events.length;)t.events[_][1].end={...w},_++;se(t.events,j+1,0,t.events.slice(K)),t.events.length=_;}}function y(S){let N=n.length;for(;N-- >S;){let R=n[N];t.containerState=R[1],R[0].exit.call(t,e);}n.length=S;}function z(){i.write([null]),o=void 0,i=void 0,t.containerState._closeFlow=void 0;}}function ef(e,t,n){return F(e,e.attempt(this.parser.constructs.document,t,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function Ke(e){if(e===null||X(e)||Ue(e))return 1;if(ht(e))return 2}function nt(e,t,n){let r=[],i=-1;for(;++i<e.length;){let o=e[i].resolveAll;o&&!r.includes(o)&&(t=o(t,n),r.push(o));}return t}var sn={name:"attention",resolveAll:tf,tokenize:nf};function tf(e,t){let n=-1,r,i,o,a,l,s,u,c;for(;++n<e.length;)if(e[n][0]==="enter"&&e[n][1].type==="attentionSequence"&&e[n][1]._close){for(r=n;r--;)if(e[r][0]==="exit"&&e[r][1].type==="attentionSequence"&&e[r][1]._open&&t.sliceSerialize(e[r][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[r][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[r][1].end.offset-e[r][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;s=e[r][1].end.offset-e[r][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1;let p={...e[r][1].end},f={...e[n][1].start};Pl(p,-s),Pl(f,s),a={type:s>1?"strongSequence":"emphasisSequence",start:p,end:{...e[r][1].end}},l={type:s>1?"strongSequence":"emphasisSequence",start:{...e[n][1].start},end:f},o={type:s>1?"strongText":"emphasisText",start:{...e[r][1].end},end:{...e[n][1].start}},i={type:s>1?"strong":"emphasis",start:{...a.start},end:{...l.end}},e[r][1].end={...a.start},e[n][1].start={...l.end},u=[],e[r][1].end.offset-e[r][1].start.offset&&(u=_e(u,[["enter",e[r][1],t],["exit",e[r][1],t]])),u=_e(u,[["enter",i,t],["enter",a,t],["exit",a,t],["enter",o,t]]),u=_e(u,nt(t.parser.constructs.insideSpan.null,e.slice(r+1,n),t)),u=_e(u,[["exit",o,t],["enter",l,t],["exit",l,t],["exit",i,t]]),e[n][1].end.offset-e[n][1].start.offset?(c=2,u=_e(u,[["enter",e[n][1],t],["exit",e[n][1],t]])):c=0,se(e,r-1,n-r+3,u),n=r+u.length-c-2;break}}for(n=-1;++n<e.length;)e[n][1].type==="attentionSequence"&&(e[n][1].type="data");return e}function nf(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=Ke(r),o;return a;function a(s){return o=s,e.enter("attentionSequence"),l(s)}function l(s){if(s===o)return e.consume(s),l;let u=e.exit("attentionSequence"),c=Ke(s),p=!c||c===2&&i||n.includes(s),f=!i||i===2&&c||n.includes(r);return u._open=!!(o===42?p:p&&(i||!f)),u._close=!!(o===42?f:f&&(c||!p)),t(s)}}function Pl(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t;}var ci={name:"autolink",tokenize:rf};function rf(e,t,n){let r=0;return i;function i(m){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),o}function o(m){return he(m)?(e.consume(m),a):m===64?n(m):u(m)}function a(m){return m===43||m===45||m===46||oe(m)?(r=1,l(m)):u(m)}function l(m){return m===58?(e.consume(m),r=0,s):(m===43||m===45||m===46||oe(m))&&r++<32?(e.consume(m),l):(r=0,u(m))}function s(m){return m===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):m===null||m===32||m===60||dt(m)?n(m):(e.consume(m),s)}function u(m){return m===64?(e.consume(m),c):Sl(m)?(e.consume(m),u):n(m)}function c(m){return oe(m)?p(m):n(m)}function p(m){return m===46?(e.consume(m),r=0,c):m===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):f(m)}function f(m){if((m===45||oe(m))&&r++<63){let d=m===45?f:p;return e.consume(m),d}return n(m)}}var Be={partial:true,tokenize:of};function of(e,t,n){return r;function r(o){return U(o)?F(e,i,"linePrefix")(o):i(o)}function i(o){return o===null||P(o)?t(o):n(o)}}var qn={continuation:{tokenize:lf},exit:sf,name:"blockQuote",tokenize:af};function af(e,t,n){let r=this;return i;function i(a){if(a===62){let l=r.containerState;return l.open||(e.enter("blockQuote",{_container:true}),l.open=true),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(a),e.exit("blockQuoteMarker"),o}return n(a)}function o(a){return U(a)?(e.enter("blockQuotePrefixWhitespace"),e.consume(a),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(a))}}function lf(e,t,n){let r=this;return i;function i(a){return U(a)?F(e,o,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(a):o(a)}function o(a){return e.attempt(qn,t,n)(a)}}function sf(e){e.exit("blockQuote");}var Kn={name:"characterEscape",tokenize:uf};function uf(e,t,n){return r;function r(o){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(o),e.exit("escapeMarker"),i}function i(o){return El(o)?(e.enter("characterEscapeValue"),e.consume(o),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):n(o)}}var Yn={name:"characterReference",tokenize:cf};function cf(e,t,n){let r=this,i=0,o,a;return l;function l(p){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(p),e.exit("characterReferenceMarker"),s}function s(p){return p===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(p),e.exit("characterReferenceMarkerNumeric"),u):(e.enter("characterReferenceValue"),o=31,a=oe,c(p))}function u(p){return p===88||p===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(p),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),o=6,a=Cl,c):(e.enter("characterReferenceValue"),o=7,a=ln,c(p))}function c(p){if(p===59&&i){let f=e.exit("characterReferenceValue");return a===oe&&!Lt(r.sliceSerialize(f))?n(p):(e.enter("characterReferenceMarker"),e.consume(p),e.exit("characterReferenceMarker"),e.exit("characterReference"),t)}return a(p)&&i++<o?(e.consume(p),c):n(p)}}var Ll={partial:true,tokenize:ff},Xn={concrete:true,name:"codeFenced",tokenize:pf};function pf(e,t,n){let r=this,i={partial:true,tokenize:R},o=0,a=0,l;return s;function s(_){return u(_)}function u(_){let K=r.events[r.events.length-1];return o=K&&K[1].type==="linePrefix"?K[2].sliceSerialize(K[1],true).length:0,l=_,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),c(_)}function c(_){return _===l?(a++,e.consume(_),c):a<3?n(_):(e.exit("codeFencedFenceSequence"),U(_)?F(e,p,"whitespace")(_):p(_))}function p(_){return _===null||P(_)?(e.exit("codeFencedFence"),r.interrupt?t(_):e.check(Ll,v,N)(_)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),f(_))}function f(_){return _===null||P(_)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),p(_)):U(_)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),F(e,m,"whitespace")(_)):_===96&&_===l?n(_):(e.consume(_),f)}function m(_){return _===null||P(_)?p(_):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),d(_))}function d(_){return _===null||P(_)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),p(_)):_===96&&_===l?n(_):(e.consume(_),d)}function v(_){return e.attempt(i,N,k)(_)}function k(_){return e.enter("lineEnding"),e.consume(_),e.exit("lineEnding"),y}function y(_){return o>0&&U(_)?F(e,z,"linePrefix",o+1)(_):z(_)}function z(_){return _===null||P(_)?e.check(Ll,v,N)(_):(e.enter("codeFlowValue"),S(_))}function S(_){return _===null||P(_)?(e.exit("codeFlowValue"),z(_)):(e.consume(_),S)}function N(_){return e.exit("codeFenced"),t(_)}function R(_,K,j){let W=0;return w;function w($){return _.enter("lineEnding"),_.consume($),_.exit("lineEnding"),J}function J($){return _.enter("codeFencedFence"),U($)?F(_,G,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)($):G($)}function G($){return $===l?(_.enter("codeFencedFenceSequence"),M($)):j($)}function M($){return $===l?(W++,_.consume($),M):W>=a?(_.exit("codeFencedFenceSequence"),U($)?F(_,B,"whitespace")($):B($)):j($)}function B($){return $===null||P($)?(_.exit("codeFencedFence"),K($)):j($)}}}function ff(e,t,n){let r=this;return i;function i(a){return a===null?n(a):(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}var un={name:"codeIndented",tokenize:df},mf={partial:true,tokenize:hf};function df(e,t,n){let r=this;return i;function i(u){return e.enter("codeIndented"),F(e,o,"linePrefix",5)(u)}function o(u){let c=r.events[r.events.length-1];return c&&c[1].type==="linePrefix"&&c[2].sliceSerialize(c[1],true).length>=4?a(u):n(u)}function a(u){return u===null?s(u):P(u)?e.attempt(mf,a,s)(u):(e.enter("codeFlowValue"),l(u))}function l(u){return u===null||P(u)?(e.exit("codeFlowValue"),a(u)):(e.consume(u),l)}function s(u){return e.exit("codeIndented"),t(u)}}function hf(e,t,n){let r=this;return i;function i(a){return r.parser.lazy[r.now().line]?n(a):P(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),i):F(e,o,"linePrefix",5)(a)}function o(a){let l=r.events[r.events.length-1];return l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):P(a)?i(a):n(a)}}var pi={name:"codeText",previous:vf,resolve:gf,tokenize:yf};function gf(e){let t=e.length-4,n=3,r,i;if((e[n][1].type==="lineEnding"||e[n][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(r=n;++r<t;)if(e[r][1].type==="codeTextData"){e[n][1].type="codeTextPadding",e[t][1].type="codeTextPadding",n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!=="lineEnding"&&(i=r):(r===t||e[r][1].type==="lineEnding")&&(e[i][1].type="codeTextData",r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function vf(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function yf(e,t,n){let i=0,o,a;return l;function l(f){return e.enter("codeText"),e.enter("codeTextSequence"),s(f)}function s(f){return f===96?(e.consume(f),i++,s):(e.exit("codeTextSequence"),u(f))}function u(f){return f===null?n(f):f===32?(e.enter("space"),e.consume(f),e.exit("space"),u):f===96?(a=e.enter("codeTextSequence"),o=0,p(f)):P(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),u):(e.enter("codeTextData"),c(f))}function c(f){return f===null||f===32||f===96||P(f)?(e.exit("codeTextData"),u(f)):(e.consume(f),c)}function p(f){return f===96?(e.consume(f),o++,p):o===i?(e.exit("codeTextSequence"),e.exit("codeText"),t(f)):(a.type="codeTextData",c(f))}}var Gn=class{constructor(t){this.left=t?[...t]:[],this.right=[];}get(t){if(t<0||t>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+t+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return t<this.left.length?this.left[t]:this.right[this.right.length-t+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(t,n){let r=n??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(t,r):t>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-t+this.left.length).reverse():this.left.slice(t).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(t,n,r){let i=n||0;this.setCursor(Math.trunc(t));let o=this.right.splice(this.right.length-i,Number.POSITIVE_INFINITY);return r&&cn(this.left,r),o.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(t){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(t);}pushMany(t){this.setCursor(Number.POSITIVE_INFINITY),cn(this.left,t);}unshift(t){this.setCursor(0),this.right.push(t);}unshiftMany(t){this.setCursor(0),cn(this.right,t.reverse());}setCursor(t){if(!(t===this.left.length||t>this.left.length&&this.right.length===0||t<0&&this.left.length===0))if(t<this.left.length){let n=this.left.splice(t,Number.POSITIVE_INFINITY);cn(this.right,n.reverse());}else {let n=this.right.splice(this.left.length+this.right.length-t,Number.POSITIVE_INFINITY);cn(this.left,n.reverse());}}};function cn(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4;}function Jn(e){let t={},n=-1,r,i,o,a,l,s,u,c=new Gn(e);for(;++n<c.length;){for(;n in t;)n=t[n];if(r=c.get(n),n&&r[1].type==="chunkFlow"&&c.get(n-1)[1].type==="listItemPrefix"&&(s=r[1]._tokenizer.events,o=0,o<s.length&&s[o][1].type==="lineEndingBlank"&&(o+=2),o<s.length&&s[o][1].type==="content"))for(;++o<s.length&&s[o][1].type!=="content";)s[o][1].type==="chunkText"&&(s[o][1]._isInFirstContentOfListItem=true,o++);if(r[0]==="enter")r[1].contentType&&(Object.assign(t,bf(c,n)),n=t[n],u=true);else if(r[1]._container){for(o=n,i=void 0;o--;)if(a=c.get(o),a[1].type==="lineEnding"||a[1].type==="lineEndingBlank")a[0]==="enter"&&(i&&(c.get(i)[1].type="lineEndingBlank"),a[1].type="lineEnding",i=o);else if(!(a[1].type==="linePrefix"||a[1].type==="listItemIndent"))break;i&&(r[1].end={...c.get(i)[1].start},l=c.slice(i,n),l.unshift(r),c.splice(i,n-i+1,l));}}return se(e,0,Number.POSITIVE_INFINITY,c.slice(0)),!u}function bf(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,o=[],a=n._tokenizer;a||(a=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(a._contentTypeTextTrailing=true));let l=a.events,s=[],u={},c,p,f=-1,m=n,d=0,v=0,k=[v];for(;m;){for(;e.get(++i)[1]!==m;);o.push(i),m._tokenizer||(c=r.sliceStream(m),m.next||c.push(null),p&&a.defineSkip(m.start),m._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=true),a.write(c),m._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=void 0)),p=m,m=m.next;}for(m=n;++f<l.length;)l[f][0]==="exit"&&l[f-1][0]==="enter"&&l[f][1].type===l[f-1][1].type&&l[f][1].start.line!==l[f][1].end.line&&(v=f+1,k.push(v),m._tokenizer=void 0,m.previous=void 0,m=m.next);for(a.events=[],m?(m._tokenizer=void 0,m.previous=void 0):k.pop(),f=k.length;f--;){let y=l.slice(k[f],k[f+1]),z=o.pop();s.push([z,z+y.length-1]),e.splice(z,2,y);}for(s.reverse(),f=-1;++f<s.length;)u[d+s[f][0]]=d+s[f][1],d+=s[f][1]-s[f][0]-1;return u}var fi={resolve:wf,tokenize:kf},xf={partial:true,tokenize:_f};function wf(e){return Jn(e),e}function kf(e,t){let n;return r;function r(l){return e.enter("content"),n=e.enter("chunkContent",{contentType:"content"}),i(l)}function i(l){return l===null?o(l):P(l)?e.check(xf,a,o)(l):(e.consume(l),i)}function o(l){return e.exit("chunkContent"),e.exit("content"),t(l)}function a(l){return e.consume(l),e.exit("chunkContent"),n.next=e.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,i}}function _f(e,t,n){let r=this;return i;function i(a){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),F(e,o,"linePrefix")}function o(a){if(a===null||P(a))return n(a);let l=r.events[r.events.length-1];return !r.parser.constructs.disable.null.includes("codeIndented")&&l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):e.interrupt(r.parser.constructs.flow,n,t)(a)}}function Qn(e,t,n,r,i,o,a,l,s){let u=s||Number.POSITIVE_INFINITY,c=0;return p;function p(y){return y===60?(e.enter(r),e.enter(i),e.enter(o),e.consume(y),e.exit(o),f):y===null||y===32||y===41||dt(y)?n(y):(e.enter(r),e.enter(a),e.enter(l),e.enter("chunkString",{contentType:"string"}),v(y))}function f(y){return y===62?(e.enter(o),e.consume(y),e.exit(o),e.exit(i),e.exit(r),t):(e.enter(l),e.enter("chunkString",{contentType:"string"}),m(y))}function m(y){return y===62?(e.exit("chunkString"),e.exit(l),f(y)):y===null||y===60||P(y)?n(y):(e.consume(y),y===92?d:m)}function d(y){return y===60||y===62||y===92?(e.consume(y),m):m(y)}function v(y){return !c&&(y===null||y===41||X(y))?(e.exit("chunkString"),e.exit(l),e.exit(a),e.exit(r),t(y)):c<u&&y===40?(e.consume(y),c++,v):y===41?(e.consume(y),c--,v):y===null||y===32||y===40||dt(y)?n(y):(e.consume(y),y===92?k:v)}function k(y){return y===40||y===41||y===92?(e.consume(y),v):v(y)}}function Zn(e,t,n,r,i,o){let a=this,l=0,s;return u;function u(m){return e.enter(r),e.enter(i),e.consume(m),e.exit(i),e.enter(o),c}function c(m){return l>999||m===null||m===91||m===93&&!s||m===94&&!l&&"_hiddenFootnoteSupport"in a.parser.constructs?n(m):m===93?(e.exit(o),e.enter(i),e.consume(m),e.exit(i),e.exit(r),t):P(m)?(e.enter("lineEnding"),e.consume(m),e.exit("lineEnding"),c):(e.enter("chunkString",{contentType:"string"}),p(m))}function p(m){return m===null||m===91||m===93||P(m)||l++>999?(e.exit("chunkString"),c(m)):(e.consume(m),s||(s=!U(m)),m===92?f:p)}function f(m){return m===91||m===92||m===93?(e.consume(m),l++,p):p(m)}}function er(e,t,n,r,i,o){let a;return l;function l(f){return f===34||f===39||f===40?(e.enter(r),e.enter(i),e.consume(f),e.exit(i),a=f===40?41:f,s):n(f)}function s(f){return f===a?(e.enter(i),e.consume(f),e.exit(i),e.exit(r),t):(e.enter(o),u(f))}function u(f){return f===a?(e.exit(o),s(a)):f===null?n(f):P(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),F(e,u,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),c(f))}function c(f){return f===a||f===null||P(f)?(e.exit("chunkString"),u(f)):(e.consume(f),f===92?p:c)}function p(f){return f===a||f===92?(e.consume(f),c):c(f)}}function gt(e,t){let n;return r;function r(i){return P(i)?(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),n=true,r):U(i)?F(e,r,n?"linePrefix":"lineSuffix")(i):t(i)}}var mi={name:"definition",tokenize:Sf},zf={partial:true,tokenize:Cf};function Sf(e,t,n){let r=this,i;return o;function o(m){return e.enter("definition"),a(m)}function a(m){return Zn.call(r,e,l,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(m)}function l(m){return i=xe(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),m===58?(e.enter("definitionMarker"),e.consume(m),e.exit("definitionMarker"),s):n(m)}function s(m){return X(m)?gt(e,u)(m):u(m)}function u(m){return Qn(e,c,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(m)}function c(m){return e.attempt(zf,p,p)(m)}function p(m){return U(m)?F(e,f,"whitespace")(m):f(m)}function f(m){return m===null||P(m)?(e.exit("definition"),r.parser.defined.push(i),t(m)):n(m)}}function Cf(e,t,n){return r;function r(l){return X(l)?gt(e,i)(l):n(l)}function i(l){return er(e,o,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(l)}function o(l){return U(l)?F(e,a,"whitespace")(l):a(l)}function a(l){return l===null||P(l)?t(l):n(l)}}var di={name:"hardBreakEscape",tokenize:Ef};function Ef(e,t,n){return r;function r(o){return e.enter("hardBreakEscape"),e.consume(o),i}function i(o){return P(o)?(e.exit("hardBreakEscape"),t(o)):n(o)}}var hi={name:"headingAtx",resolve:Af,tokenize:If};function Af(e,t){let n=e.length-2,r=3,i,o;return e[r][1].type==="whitespace"&&(r+=2),n-2>r&&e[n][1].type==="whitespace"&&(n-=2),e[n][1].type==="atxHeadingSequence"&&(r===n-1||n-4>r&&e[n-2][1].type==="whitespace")&&(n-=r+1===n?2:4),n>r&&(i={type:"atxHeadingText",start:e[r][1].start,end:e[n][1].end},o={type:"chunkText",start:e[r][1].start,end:e[n][1].end,contentType:"text"},se(e,r,n-r+1,[["enter",i,t],["enter",o,t],["exit",o,t],["exit",i,t]])),e}function If(e,t,n){let r=0;return i;function i(c){return e.enter("atxHeading"),o(c)}function o(c){return e.enter("atxHeadingSequence"),a(c)}function a(c){return c===35&&r++<6?(e.consume(c),a):c===null||X(c)?(e.exit("atxHeadingSequence"),l(c)):n(c)}function l(c){return c===35?(e.enter("atxHeadingSequence"),s(c)):c===null||P(c)?(e.exit("atxHeading"),t(c)):U(c)?F(e,l,"whitespace")(c):(e.enter("atxHeadingText"),u(c))}function s(c){return c===35?(e.consume(c),s):(e.exit("atxHeadingSequence"),l(c))}function u(c){return c===null||c===35||X(c)?(e.exit("atxHeadingText"),l(c)):(e.consume(c),u)}}var Ml=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],gi=["pre","script","style","textarea"];var vi={concrete:true,name:"htmlFlow",resolveTo:Lf,tokenize:Mf},Tf={partial:true,tokenize:Rf},Pf={partial:true,tokenize:Nf};function Lf(e){let t=e.length;for(;t--&&!(e[t][0]==="enter"&&e[t][1].type==="htmlFlow"););return t>1&&e[t-2][1].type==="linePrefix"&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function Mf(e,t,n){let r=this,i,o,a,l,s;return u;function u(g){return c(g)}function c(g){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(g),p}function p(g){return g===33?(e.consume(g),f):g===47?(e.consume(g),o=true,v):g===63?(e.consume(g),i=3,r.interrupt?t:h):he(g)?(e.consume(g),a=String.fromCharCode(g),k):n(g)}function f(g){return g===45?(e.consume(g),i=2,m):g===91?(e.consume(g),i=5,l=0,d):he(g)?(e.consume(g),i=4,r.interrupt?t:h):n(g)}function m(g){return g===45?(e.consume(g),r.interrupt?t:h):n(g)}function d(g){let D="CDATA[";return g===D.charCodeAt(l++)?(e.consume(g),l===D.length?r.interrupt?t:G:d):n(g)}function v(g){return he(g)?(e.consume(g),a=String.fromCharCode(g),k):n(g)}function k(g){if(g===null||g===47||g===62||X(g)){let D=g===47,te=a.toLowerCase();return !D&&!o&&gi.includes(te)?(i=1,r.interrupt?t(g):G(g)):Ml.includes(a.toLowerCase())?(i=6,D?(e.consume(g),y):r.interrupt?t(g):G(g)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(g):o?z(g):S(g))}return g===45||oe(g)?(e.consume(g),a+=String.fromCharCode(g),k):n(g)}function y(g){return g===62?(e.consume(g),r.interrupt?t:G):n(g)}function z(g){return U(g)?(e.consume(g),z):w(g)}function S(g){return g===47?(e.consume(g),w):g===58||g===95||he(g)?(e.consume(g),N):U(g)?(e.consume(g),S):w(g)}function N(g){return g===45||g===46||g===58||g===95||oe(g)?(e.consume(g),N):R(g)}function R(g){return g===61?(e.consume(g),_):U(g)?(e.consume(g),R):S(g)}function _(g){return g===null||g===60||g===61||g===62||g===96?n(g):g===34||g===39?(e.consume(g),s=g,K):U(g)?(e.consume(g),_):j(g)}function K(g){return g===s?(e.consume(g),s=null,W):g===null||P(g)?n(g):(e.consume(g),K)}function j(g){return g===null||g===34||g===39||g===47||g===60||g===61||g===62||g===96||X(g)?R(g):(e.consume(g),j)}function W(g){return g===47||g===62||U(g)?S(g):n(g)}function w(g){return g===62?(e.consume(g),J):n(g)}function J(g){return g===null||P(g)?G(g):U(g)?(e.consume(g),J):n(g)}function G(g){return g===45&&i===2?(e.consume(g),Q):g===60&&i===1?(e.consume(g),ne):g===62&&i===4?(e.consume(g),ue):g===63&&i===3?(e.consume(g),h):g===93&&i===5?(e.consume(g),me):P(g)&&(i===6||i===7)?(e.exit("htmlFlowData"),e.check(Tf,Se,M)(g)):g===null||P(g)?(e.exit("htmlFlowData"),M(g)):(e.consume(g),G)}function M(g){return e.check(Pf,B,Se)(g)}function B(g){return e.enter("lineEnding"),e.consume(g),e.exit("lineEnding"),$}function $(g){return g===null||P(g)?M(g):(e.enter("htmlFlowData"),G(g))}function Q(g){return g===45?(e.consume(g),h):G(g)}function ne(g){return g===47?(e.consume(g),a="",ye):G(g)}function ye(g){if(g===62){let D=a.toLowerCase();return gi.includes(D)?(e.consume(g),ue):G(g)}return he(g)&&a.length<8?(e.consume(g),a+=String.fromCharCode(g),ye):G(g)}function me(g){return g===93?(e.consume(g),h):G(g)}function h(g){return g===62?(e.consume(g),ue):g===45&&i===2?(e.consume(g),h):G(g)}function ue(g){return g===null||P(g)?(e.exit("htmlFlowData"),Se(g)):(e.consume(g),ue)}function Se(g){return e.exit("htmlFlow"),t(g)}}function Nf(e,t,n){let r=this;return i;function i(a){return P(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o):n(a)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}function Rf(e,t,n){return r;function r(i){return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),e.attempt(Be,t,n)}}var yi={name:"htmlText",tokenize:Df};function Df(e,t,n){let r=this,i,o,a;return l;function l(h){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(h),s}function s(h){return h===33?(e.consume(h),u):h===47?(e.consume(h),R):h===63?(e.consume(h),S):he(h)?(e.consume(h),j):n(h)}function u(h){return h===45?(e.consume(h),c):h===91?(e.consume(h),o=0,d):he(h)?(e.consume(h),z):n(h)}function c(h){return h===45?(e.consume(h),m):n(h)}function p(h){return h===null?n(h):h===45?(e.consume(h),f):P(h)?(a=p,ne(h)):(e.consume(h),p)}function f(h){return h===45?(e.consume(h),m):p(h)}function m(h){return h===62?Q(h):h===45?f(h):p(h)}function d(h){let ue="CDATA[";return h===ue.charCodeAt(o++)?(e.consume(h),o===ue.length?v:d):n(h)}function v(h){return h===null?n(h):h===93?(e.consume(h),k):P(h)?(a=v,ne(h)):(e.consume(h),v)}function k(h){return h===93?(e.consume(h),y):v(h)}function y(h){return h===62?Q(h):h===93?(e.consume(h),y):v(h)}function z(h){return h===null||h===62?Q(h):P(h)?(a=z,ne(h)):(e.consume(h),z)}function S(h){return h===null?n(h):h===63?(e.consume(h),N):P(h)?(a=S,ne(h)):(e.consume(h),S)}function N(h){return h===62?Q(h):S(h)}function R(h){return he(h)?(e.consume(h),_):n(h)}function _(h){return h===45||oe(h)?(e.consume(h),_):K(h)}function K(h){return P(h)?(a=K,ne(h)):U(h)?(e.consume(h),K):Q(h)}function j(h){return h===45||oe(h)?(e.consume(h),j):h===47||h===62||X(h)?W(h):n(h)}function W(h){return h===47?(e.consume(h),Q):h===58||h===95||he(h)?(e.consume(h),w):P(h)?(a=W,ne(h)):U(h)?(e.consume(h),W):Q(h)}function w(h){return h===45||h===46||h===58||h===95||oe(h)?(e.consume(h),w):J(h)}function J(h){return h===61?(e.consume(h),G):P(h)?(a=J,ne(h)):U(h)?(e.consume(h),J):W(h)}function G(h){return h===null||h===60||h===61||h===62||h===96?n(h):h===34||h===39?(e.consume(h),i=h,M):P(h)?(a=G,ne(h)):U(h)?(e.consume(h),G):(e.consume(h),B)}function M(h){return h===i?(e.consume(h),i=void 0,$):h===null?n(h):P(h)?(a=M,ne(h)):(e.consume(h),M)}function B(h){return h===null||h===34||h===39||h===60||h===61||h===96?n(h):h===47||h===62||X(h)?W(h):(e.consume(h),B)}function $(h){return h===47||h===62||X(h)?W(h):n(h)}function Q(h){return h===62?(e.consume(h),e.exit("htmlTextData"),e.exit("htmlText"),t):n(h)}function ne(h){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(h),e.exit("lineEnding"),ye}function ye(h){return U(h)?F(e,me,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(h):me(h)}function me(h){return e.enter("htmlTextData"),a(h)}}var vt={name:"labelEnd",resolveAll:Bf,resolveTo:Hf,tokenize:jf},Of={tokenize:Vf},Ff={tokenize:Wf},Uf={tokenize:$f};function Bf(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){let i=r.type==="labelImage"?4:2;r.type="data",t+=i;}}return e.length!==n.length&&se(e,0,e.length,n),e}function Hf(e,t){let n=e.length,r=0,i,o,a,l;for(;n--;)if(i=e[n][1],o){if(i.type==="link"||i.type==="labelLink"&&i._inactive)break;e[n][0]==="enter"&&i.type==="labelLink"&&(i._inactive=true);}else if(a){if(e[n][0]==="enter"&&(i.type==="labelImage"||i.type==="labelLink")&&!i._balanced&&(o=n,i.type!=="labelLink")){r=2;break}}else i.type==="labelEnd"&&(a=n);let s={type:e[o][1].type==="labelLink"?"link":"image",start:{...e[o][1].start},end:{...e[e.length-1][1].end}},u={type:"label",start:{...e[o][1].start},end:{...e[a][1].end}},c={type:"labelText",start:{...e[o+r+2][1].end},end:{...e[a-2][1].start}};return l=[["enter",s,t],["enter",u,t]],l=_e(l,e.slice(o+1,o+r+3)),l=_e(l,[["enter",c,t]]),l=_e(l,nt(t.parser.constructs.insideSpan.null,e.slice(o+r+4,a-3),t)),l=_e(l,[["exit",c,t],e[a-2],e[a-1],["exit",u,t]]),l=_e(l,e.slice(a+1)),l=_e(l,[["exit",s,t]]),se(e,o,e.length,l),e}function jf(e,t,n){let r=this,i=r.events.length,o,a;for(;i--;)if((r.events[i][1].type==="labelImage"||r.events[i][1].type==="labelLink")&&!r.events[i][1]._balanced){o=r.events[i][1];break}return l;function l(f){return o?o._inactive?p(f):(a=r.parser.defined.includes(xe(r.sliceSerialize({start:o.end,end:r.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(f),e.exit("labelMarker"),e.exit("labelEnd"),s):n(f)}function s(f){return f===40?e.attempt(Of,c,a?c:p)(f):f===91?e.attempt(Ff,c,a?u:p)(f):a?c(f):p(f)}function u(f){return e.attempt(Uf,c,p)(f)}function c(f){return t(f)}function p(f){return o._balanced=true,n(f)}}function Vf(e,t,n){return r;function r(p){return e.enter("resource"),e.enter("resourceMarker"),e.consume(p),e.exit("resourceMarker"),i}function i(p){return X(p)?gt(e,o)(p):o(p)}function o(p){return p===41?c(p):Qn(e,a,l,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(p)}function a(p){return X(p)?gt(e,s)(p):c(p)}function l(p){return n(p)}function s(p){return p===34||p===39||p===40?er(e,u,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(p):c(p)}function u(p){return X(p)?gt(e,c)(p):c(p)}function c(p){return p===41?(e.enter("resourceMarker"),e.consume(p),e.exit("resourceMarker"),e.exit("resource"),t):n(p)}}function Wf(e,t,n){let r=this;return i;function i(l){return Zn.call(r,e,o,a,"reference","referenceMarker","referenceString")(l)}function o(l){return r.parser.defined.includes(xe(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(l):n(l)}function a(l){return n(l)}}function $f(e,t,n){return r;function r(o){return e.enter("reference"),e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),i}function i(o){return o===93?(e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),e.exit("reference"),t):n(o)}}var bi={name:"labelStartImage",resolveAll:vt.resolveAll,tokenize:qf};function qf(e,t,n){let r=this;return i;function i(l){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(l),e.exit("labelImageMarker"),o}function o(l){return l===91?(e.enter("labelMarker"),e.consume(l),e.exit("labelMarker"),e.exit("labelImage"),a):n(l)}function a(l){return l===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(l):t(l)}}var xi={name:"labelStartLink",resolveAll:vt.resolveAll,tokenize:Kf};function Kf(e,t,n){let r=this;return i;function i(a){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(a),e.exit("labelMarker"),e.exit("labelLink"),o}function o(a){return a===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(a):t(a)}}var pn={name:"lineEnding",tokenize:Yf};function Yf(e,t){return n;function n(r){return e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),F(e,t,"linePrefix")}}var yt={name:"thematicBreak",tokenize:Xf};function Xf(e,t,n){let r=0,i;return o;function o(u){return e.enter("thematicBreak"),a(u)}function a(u){return i=u,l(u)}function l(u){return u===i?(e.enter("thematicBreakSequence"),s(u)):r>=3&&(u===null||P(u))?(e.exit("thematicBreak"),t(u)):n(u)}function s(u){return u===i?(e.consume(u),r++,s):(e.exit("thematicBreakSequence"),U(u)?F(e,l,"whitespace")(u):l(u))}}var we={continuation:{tokenize:Zf},exit:tm,name:"list",tokenize:Qf},Gf={partial:true,tokenize:nm},Jf={partial:true,tokenize:em};function Qf(e,t,n){let r=this,i=r.events[r.events.length-1],o=i&&i[1].type==="linePrefix"?i[2].sliceSerialize(i[1],true).length:0,a=0;return l;function l(m){let d=r.containerState.type||(m===42||m===43||m===45?"listUnordered":"listOrdered");if(d==="listUnordered"?!r.containerState.marker||m===r.containerState.marker:ln(m)){if(r.containerState.type||(r.containerState.type=d,e.enter(d,{_container:true})),d==="listUnordered")return e.enter("listItemPrefix"),m===42||m===45?e.check(yt,n,u)(m):u(m);if(!r.interrupt||m===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),s(m)}return n(m)}function s(m){return ln(m)&&++a<10?(e.consume(m),s):(!r.interrupt||a<2)&&(r.containerState.marker?m===r.containerState.marker:m===41||m===46)?(e.exit("listItemValue"),u(m)):n(m)}function u(m){return e.enter("listItemMarker"),e.consume(m),e.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||m,e.check(Be,r.interrupt?n:c,e.attempt(Gf,f,p))}function c(m){return r.containerState.initialBlankLine=true,o++,f(m)}function p(m){return U(m)?(e.enter("listItemPrefixWhitespace"),e.consume(m),e.exit("listItemPrefixWhitespace"),f):n(m)}function f(m){return r.containerState.size=o+r.sliceSerialize(e.exit("listItemPrefix"),true).length,t(m)}}function Zf(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(Be,i,o);function i(l){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,F(e,t,"listItemIndent",r.containerState.size+1)(l)}function o(l){return r.containerState.furtherBlankLines||!U(l)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,a(l)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(Jf,t,a)(l))}function a(l){return r.containerState._closeFlow=true,r.interrupt=void 0,F(e,e.attempt(we,t,n),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(l)}}function em(e,t,n){let r=this;return F(e,i,"listItemIndent",r.containerState.size+1);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="listItemIndent"&&a[2].sliceSerialize(a[1],true).length===r.containerState.size?t(o):n(o)}}function tm(e){e.exit(this.containerState.type);}function nm(e,t,n){let r=this;return F(e,i,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function i(o){let a=r.events[r.events.length-1];return !U(o)&&a&&a[1].type==="listItemPrefixWhitespace"?t(o):n(o)}}var tr={name:"setextUnderline",resolveTo:rm,tokenize:im};function rm(e,t){let n=e.length,r,i,o;for(;n--;)if(e[n][0]==="enter"){if(e[n][1].type==="content"){r=n;break}e[n][1].type==="paragraph"&&(i=n);}else e[n][1].type==="content"&&e.splice(n,1),!o&&e[n][1].type==="definition"&&(o=n);let a={type:"setextHeading",start:{...e[r][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",o?(e.splice(i,0,["enter",a,t]),e.splice(o+1,0,["exit",e[r][1],t]),e[r][1].end={...e[o][1].end}):e[r][1]=a,e.push(["exit",a,t]),e}function im(e,t,n){let r=this,i;return o;function o(u){let c=r.events.length,p;for(;c--;)if(r.events[c][1].type!=="lineEnding"&&r.events[c][1].type!=="linePrefix"&&r.events[c][1].type!=="content"){p=r.events[c][1].type==="paragraph";break}return !r.parser.lazy[r.now().line]&&(r.interrupt||p)?(e.enter("setextHeadingLine"),i=u,a(u)):n(u)}function a(u){return e.enter("setextHeadingLineSequence"),l(u)}function l(u){return u===i?(e.consume(u),l):(e.exit("setextHeadingLineSequence"),U(u)?F(e,s,"lineSuffix")(u):s(u))}function s(u){return u===null||P(u)?(e.exit("setextHeadingLine"),t(u)):n(u)}}var Nl={tokenize:om};function om(e){let t=this,n=e.attempt(Be,r,e.attempt(this.parser.constructs.flowInitial,i,F(e,e.attempt(this.parser.constructs.flow,i,e.attempt(fi,i)),"linePrefix")));return n;function r(o){if(o===null){e.consume(o);return}return e.enter("lineEndingBlank"),e.consume(o),e.exit("lineEndingBlank"),t.currentConstruct=void 0,n}function i(o){if(o===null){e.consume(o);return}return e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),t.currentConstruct=void 0,n}}var Rl={resolveAll:Ul()},Dl=Fl("string"),Ol=Fl("text");function Fl(e){return {resolveAll:Ul(e==="text"?am:void 0),tokenize:t};function t(n){let r=this,i=this.parser.constructs[e],o=n.attempt(i,a,l);return a;function a(c){return u(c)?o(c):l(c)}function l(c){if(c===null){n.consume(c);return}return n.enter("data"),n.consume(c),s}function s(c){return u(c)?(n.exit("data"),o(c)):(n.consume(c),s)}function u(c){if(c===null)return  true;let p=i[c],f=-1;if(p)for(;++f<p.length;){let m=p[f];if(!m.previous||m.previous.call(r,r.previous))return  true}return  false}}}function Ul(e){return t;function t(n,r){let i=-1,o;for(;++i<=n.length;)o===void 0?n[i]&&n[i][1].type==="data"&&(o=i,i++):(!n[i]||n[i][1].type!=="data")&&(i!==o+2&&(n[o][1].end=n[i-1][1].end,n.splice(o+2,i-o-2),i=o+2),o=void 0);return e?e(n,r):n}}function am(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type==="lineEnding")&&e[n-1][1].type==="data"){let r=e[n-1][1],i=t.sliceStream(r),o=i.length,a=-1,l=0,s;for(;o--;){let u=i[o];if(typeof u=="string"){for(a=u.length;u.charCodeAt(a-1)===32;)l++,a--;if(a)break;a=-1;}else if(u===-2)s=true,l++;else if(u!==-1){o++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(l=0),l){let u={type:n===e.length||s||l<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:o?a:r.start._bufferIndex+a,_index:r.start._index+o,line:r.end.line,column:r.end.column-l,offset:r.end.offset-l},end:{...r.end}};r.end={...u.start},r.start.offset===r.end.offset?Object.assign(r,u):(e.splice(n,0,["enter",u,t],["exit",u,t]),n+=2);}n++;}return e}var wi={};To(wi,{attentionMarkers:()=>dm,contentInitial:()=>sm,disable:()=>hm,document:()=>lm,flow:()=>cm,flowInitial:()=>um,insideSpan:()=>mm,string:()=>pm,text:()=>fm});var lm={42:we,43:we,45:we,48:we,49:we,50:we,51:we,52:we,53:we,54:we,55:we,56:we,57:we,62:qn},sm={91:mi},um={[-2]:un,[-1]:un,32:un},cm={35:hi,42:yt,45:[tr,yt],60:vi,61:tr,95:yt,96:Xn,126:Xn},pm={38:Yn,92:Kn},fm={[-5]:pn,[-4]:pn,[-3]:pn,33:bi,38:Yn,42:sn,60:[ci,yi],91:xi,92:[di,Kn],93:vt,95:sn,96:pi},mm={null:[sn,Rl]},dm={null:[42,95]},hm={null:[]};function Bl(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},o=[],a=[],l=[],u={attempt:W(K),check:W(j),consume:N,enter:R,exit:_,interrupt:W(j,{interrupt:true})},c={code:null,containerState:{},defineSkip:y,events:[],now:k,parser:e,previous:null,sliceSerialize:d,sliceStream:v,write:m},p=t.tokenize.call(c,u);return t.resolveAll&&o.push(t),c;function m(M){return a=_e(a,M),z(),a[a.length-1]!==null?[]:(w(t,0),c.events=nt(o,c.events,c),c.events)}function d(M,B){return vm(v(M),B)}function v(M){return gm(a,M)}function k(){let{_bufferIndex:M,_index:B,line:$,column:Q,offset:ne}=r;return {_bufferIndex:M,_index:B,line:$,column:Q,offset:ne}}function y(M){i[M.line]=M.column,G();}function z(){let M;for(;r._index<a.length;){let B=a[r._index];if(typeof B=="string")for(M=r._index,r._bufferIndex<0&&(r._bufferIndex=0);r._index===M&&r._bufferIndex<B.length;)S(B.charCodeAt(r._bufferIndex));else S(B);}}function S(M){p=p(M);}function N(M){P(M)?(r.line++,r.column=1,r.offset+=M===-3?2:1,G()):M!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===a[r._index].length&&(r._bufferIndex=-1,r._index++)),c.previous=M;}function R(M,B){let $=B||{};return $.type=M,$.start=k(),c.events.push(["enter",$,c]),l.push($),$}function _(M){let B=l.pop();return B.end=k(),c.events.push(["exit",B,c]),B}function K(M,B){w(M,B.from);}function j(M,B){B.restore();}function W(M,B){return $;function $(Q,ne,ye){let me,h,ue,Se;return Array.isArray(Q)?D(Q):"tokenize"in Q?D([Q]):g(Q);function g(pe){return Xe;function Xe(Pe){let je=Pe!==null&&pe[Pe],Ve=Pe!==null&&pe.null,Bt=[...Array.isArray(je)?je:je?[je]:[],...Array.isArray(Ve)?Ve:Ve?[Ve]:[]];return D(Bt)(Pe)}}function D(pe){return me=pe,h=0,pe.length===0?ye:te(pe[h])}function te(pe){return Xe;function Xe(Pe){return Se=J(),ue=pe,pe.partial||(c.currentConstruct=pe),pe.name&&c.parser.constructs.disable.null.includes(pe.name)?Oe():pe.tokenize.call(B?Object.assign(Object.create(c),B):c,u,ce,Oe)(Pe)}}function ce(pe){return M(ue,Se),ne}function Oe(pe){return Se.restore(),++h<me.length?te(me[h]):ye}}}function w(M,B){M.resolveAll&&!o.includes(M)&&o.push(M),M.resolve&&se(c.events,B,c.events.length-B,M.resolve(c.events.slice(B),c)),M.resolveTo&&(c.events=M.resolveTo(c.events,c));}function J(){let M=k(),B=c.previous,$=c.currentConstruct,Q=c.events.length,ne=Array.from(l);return {from:Q,restore:ye};function ye(){r=M,c.previous=B,c.currentConstruct=$,c.events.length=Q,l=ne,G();}}function G(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1);}}function gm(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,o=t.end._bufferIndex,a;if(n===i)a=[e[n].slice(r,o)];else {if(a=e.slice(n,i),r>-1){let l=a[0];typeof l=="string"?a[0]=l.slice(r):a.shift();}o>0&&a.push(e[i].slice(0,o));}return a}function vm(e,t){let n=-1,r=[],i;for(;++n<e.length;){let o=e[n],a;if(typeof o=="string")a=o;else switch(o){case  -5:{a="\r";break}case  -4:{a=`
`;break}case  -3:{a=`\r
`;break}case  -2:{a=t?" ":"	";break}case  -1:{if(!t&&i)continue;a=" ";break}default:a=String.fromCharCode(o);}i=o===-2,r.push(a);}return r.join("")}function ki(e){let r={constructs:Wn([wi,...(e||{}).extensions||[]]),content:i(Al),defined:[],document:i(Tl),flow:i(Nl),lazy:{},string:i(Dl),text:i(Ol)};return r;function i(o){return a;function a(l){return Bl(r,o,l)}}}function _i(e){for(;!Jn(e););return e}var Hl=/[\0\t\n\r]/g;function zi(){let e=1,t="",n=true,r;return i;function i(o,a,l){let s=[],u,c,p,f,m;for(o=t+(typeof o=="string"?o.toString():new TextDecoder(a||void 0).decode(o)),p=0,t="",n&&(o.charCodeAt(0)===65279&&p++,n=void 0);p<o.length;){if(Hl.lastIndex=p,u=Hl.exec(o),f=u&&u.index!==void 0?u.index:o.length,m=o.charCodeAt(f),!u){t=o.slice(p);break}if(m===10&&p===f&&r)s.push(-3),r=void 0;else switch(r&&(s.push(-5),r=void 0),p<f&&(s.push(o.slice(p,f)),e+=f-p),m){case 0:{s.push(65533),e++;break}case 9:{for(c=Math.ceil(e/4)*4,s.push(-2);e++<c;)s.push(-1);break}case 10:{s.push(-4),e=1;break}default:r=true,e=1;}p=f+1;}return l&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var ym=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function jl(e){return e.replace(ym,bm)}function bm(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let i=n.charCodeAt(1),o=i===120||i===88;return $n(n.slice(o?2:1),o?16:10)}return Lt(n)||e}var Wl={}.hasOwnProperty;function Si(e,t,n){return t&&typeof t=="object"&&(n=t,t=void 0),xm(n)(_i(ki(n).document().write(zi()(e,t,true))))}function xm(e){let t={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:o(vn),autolinkProtocol:W,autolinkEmail:W,atxHeading:o(Ht),blockQuote:o(Pe),characterEscape:W,characterReference:W,codeFenced:o(je),codeFencedFenceInfo:a,codeFencedFenceMeta:a,codeIndented:o(je,a),codeText:o(Ve,a),codeTextData:W,data:W,codeFlowValue:W,definition:o(Bt),definitionDestinationString:a,definitionLabelString:a,definitionTitleString:a,emphasis:o(br),hardBreakEscape:o(jt),hardBreakTrailing:o(jt),htmlFlow:o(zt,a),htmlFlowData:W,htmlText:o(zt,a),htmlTextData:W,image:o(at),label:a,link:o(vn),listItem:o(lt),listItemValue:f,listOrdered:o(Vt,p),listUnordered:o(Vt),paragraph:o(st),reference:g,referenceString:a,resourceDestinationString:a,resourceTitleString:a,setextHeading:o(Ht),strong:o(Wt),thematicBreak:o(wr)},exit:{atxHeading:s(),atxHeadingSequence:R,autolink:s(),autolinkEmail:Xe,autolinkProtocol:pe,blockQuote:s(),characterEscapeValue:w,characterReferenceMarkerHexadecimal:te,characterReferenceMarkerNumeric:te,characterReferenceValue:ce,characterReference:Oe,codeFenced:s(k),codeFencedFence:v,codeFencedFenceInfo:m,codeFencedFenceMeta:d,codeFlowValue:w,codeIndented:s(y),codeText:s($),codeTextData:w,data:w,definition:s(),definitionDestinationString:N,definitionLabelString:z,definitionTitleString:S,emphasis:s(),hardBreakEscape:s(G),hardBreakTrailing:s(G),htmlFlow:s(M),htmlFlowData:w,htmlText:s(B),htmlTextData:w,image:s(ne),label:me,labelText:ye,lineEnding:J,link:s(Q),listItem:s(),listOrdered:s(),listUnordered:s(),paragraph:s(),referenceString:D,resourceDestinationString:h,resourceTitleString:ue,resource:Se,setextHeading:s(j),setextHeadingLineSequence:K,setextHeadingText:_,strong:s(),thematicBreak:s()}};$l(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(C){let I={type:"root",children:[]},q={stack:[I],tokenStack:[],config:t,enter:l,exit:u,buffer:a,resume:c,data:n},b=[],E=-1;for(;++E<C.length;)if(C[E][1].type==="listOrdered"||C[E][1].type==="listUnordered")if(C[E][0]==="enter")b.push(E);else {let T=b.pop();E=i(C,T,E);}for(E=-1;++E<C.length;){let T=t[C[E][0]];Wl.call(T,C[E][1].type)&&T[C[E][1].type].call(Object.assign({sliceSerialize:C[E][2].sliceSerialize},q),C[E][1]);}if(q.tokenStack.length>0){let T=q.tokenStack[q.tokenStack.length-1];(T[1]||Vl).call(q,void 0,T[0]);}for(I.position={start:rt(C.length>0?C[0][1].start:{line:1,column:1,offset:0}),end:rt(C.length>0?C[C.length-2][1].end:{line:1,column:1,offset:0})},E=-1;++E<t.transforms.length;)I=t.transforms[E](I)||I;return I}function i(C,I,q){let b=I-1,E=-1,T=false,L,O,Y,de;for(;++b<=q;){let ee=C[b];switch(ee[1].type){case "listUnordered":case "listOrdered":case "blockQuote":{ee[0]==="enter"?E++:E--,de=void 0;break}case "lineEndingBlank":{ee[0]==="enter"&&(L&&!de&&!E&&!Y&&(Y=b),de=void 0);break}case "linePrefix":case "listItemValue":case "listItemMarker":case "listItemPrefix":case "listItemPrefixWhitespace":break;default:de=void 0;}if(!E&&ee[0]==="enter"&&ee[1].type==="listItemPrefix"||E===-1&&ee[0]==="exit"&&(ee[1].type==="listUnordered"||ee[1].type==="listOrdered")){if(L){let Ce=b;for(O=void 0;Ce--;){let ge=C[Ce];if(ge[1].type==="lineEnding"||ge[1].type==="lineEndingBlank"){if(ge[0]==="exit")continue;O&&(C[O][1].type="lineEndingBlank",T=true),ge[1].type="lineEnding",O=Ce;}else if(!(ge[1].type==="linePrefix"||ge[1].type==="blockQuotePrefix"||ge[1].type==="blockQuotePrefixWhitespace"||ge[1].type==="blockQuoteMarker"||ge[1].type==="listItemIndent"))break}Y&&(!O||Y<O)&&(L._spread=true),L.end=Object.assign({},O?C[O][1].start:ee[1].end),C.splice(O||b,0,["exit",L,ee[2]]),b++,q++;}if(ee[1].type==="listItemPrefix"){let Ce={type:"listItem",_spread:false,start:Object.assign({},ee[1].start),end:void 0};L=Ce,C.splice(b,0,["enter",Ce,ee[2]]),b++,q++,Y=void 0,de=true;}}}return C[I][1]._spread=T,q}function o(C,I){return q;function q(b){l.call(this,C(b),b),I&&I.call(this,b);}}function a(){this.stack.push({type:"fragment",children:[]});}function l(C,I,q){this.stack[this.stack.length-1].children.push(C),this.stack.push(C),this.tokenStack.push([I,q||void 0]),C.position={start:rt(I.start),end:void 0};}function s(C){return I;function I(q){C&&C.call(this,q),u.call(this,q);}}function u(C,I){let q=this.stack.pop(),b=this.tokenStack.pop();if(b)b[0].type!==C.type&&(I?I.call(this,C,b[0]):(b[1]||Vl).call(this,C,b[0]));else throw new Error("Cannot close `"+C.type+"` ("+et({start:C.start,end:C.end})+"): it\u2019s not open");q.position.end=rt(C.end);}function c(){return mt(this.stack.pop())}function p(){this.data.expectingFirstListItemValue=true;}function f(C){if(this.data.expectingFirstListItemValue){let I=this.stack[this.stack.length-2];I.start=Number.parseInt(this.sliceSerialize(C),10),this.data.expectingFirstListItemValue=void 0;}}function m(){let C=this.resume(),I=this.stack[this.stack.length-1];I.lang=C;}function d(){let C=this.resume(),I=this.stack[this.stack.length-1];I.meta=C;}function v(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=true);}function k(){let C=this.resume(),I=this.stack[this.stack.length-1];I.value=C.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0;}function y(){let C=this.resume(),I=this.stack[this.stack.length-1];I.value=C.replace(/(\r?\n|\r)$/g,"");}function z(C){let I=this.resume(),q=this.stack[this.stack.length-1];q.label=I,q.identifier=xe(this.sliceSerialize(C)).toLowerCase();}function S(){let C=this.resume(),I=this.stack[this.stack.length-1];I.title=C;}function N(){let C=this.resume(),I=this.stack[this.stack.length-1];I.url=C;}function R(C){let I=this.stack[this.stack.length-1];if(!I.depth){let q=this.sliceSerialize(C).length;I.depth=q;}}function _(){this.data.setextHeadingSlurpLineEnding=true;}function K(C){let I=this.stack[this.stack.length-1];I.depth=this.sliceSerialize(C).codePointAt(0)===61?1:2;}function j(){this.data.setextHeadingSlurpLineEnding=void 0;}function W(C){let q=this.stack[this.stack.length-1].children,b=q[q.length-1];(!b||b.type!=="text")&&(b=xr(),b.position={start:rt(C.start),end:void 0},q.push(b)),this.stack.push(b);}function w(C){let I=this.stack.pop();I.value+=this.sliceSerialize(C),I.position.end=rt(C.end);}function J(C){let I=this.stack[this.stack.length-1];if(this.data.atHardBreak){let q=I.children[I.children.length-1];q.position.end=rt(C.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(I.type)&&(W.call(this,C),w.call(this,C));}function G(){this.data.atHardBreak=true;}function M(){let C=this.resume(),I=this.stack[this.stack.length-1];I.value=C;}function B(){let C=this.resume(),I=this.stack[this.stack.length-1];I.value=C;}function $(){let C=this.resume(),I=this.stack[this.stack.length-1];I.value=C;}function Q(){let C=this.stack[this.stack.length-1];if(this.data.inReference){let I=this.data.referenceType||"shortcut";C.type+="Reference",C.referenceType=I,delete C.url,delete C.title;}else delete C.identifier,delete C.label;this.data.referenceType=void 0;}function ne(){let C=this.stack[this.stack.length-1];if(this.data.inReference){let I=this.data.referenceType||"shortcut";C.type+="Reference",C.referenceType=I,delete C.url,delete C.title;}else delete C.identifier,delete C.label;this.data.referenceType=void 0;}function ye(C){let I=this.sliceSerialize(C),q=this.stack[this.stack.length-2];q.label=jl(I),q.identifier=xe(I).toLowerCase();}function me(){let C=this.stack[this.stack.length-1],I=this.resume(),q=this.stack[this.stack.length-1];if(this.data.inReference=true,q.type==="link"){let b=C.children;q.children=b;}else q.alt=I;}function h(){let C=this.resume(),I=this.stack[this.stack.length-1];I.url=C;}function ue(){let C=this.resume(),I=this.stack[this.stack.length-1];I.title=C;}function Se(){this.data.inReference=void 0;}function g(){this.data.referenceType="collapsed";}function D(C){let I=this.resume(),q=this.stack[this.stack.length-1];q.label=I,q.identifier=xe(this.sliceSerialize(C)).toLowerCase(),this.data.referenceType="full";}function te(C){this.data.characterReferenceType=C.type;}function ce(C){let I=this.sliceSerialize(C),q=this.data.characterReferenceType,b;q?(b=$n(I,q==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):b=Lt(I);let E=this.stack[this.stack.length-1];E.value+=b;}function Oe(C){let I=this.stack.pop();I.position.end=rt(C.end);}function pe(C){w.call(this,C);let I=this.stack[this.stack.length-1];I.url=this.sliceSerialize(C);}function Xe(C){w.call(this,C);let I=this.stack[this.stack.length-1];I.url="mailto:"+this.sliceSerialize(C);}function Pe(){return {type:"blockquote",children:[]}}function je(){return {type:"code",lang:null,meta:null,value:""}}function Ve(){return {type:"inlineCode",value:""}}function Bt(){return {type:"definition",identifier:"",label:null,title:null,url:""}}function br(){return {type:"emphasis",children:[]}}function Ht(){return {type:"heading",depth:0,children:[]}}function jt(){return {type:"break"}}function zt(){return {type:"html",value:""}}function at(){return {type:"image",title:null,url:"",alt:null}}function vn(){return {type:"link",title:null,url:"",children:[]}}function Vt(C){return {type:"list",ordered:C.type==="listOrdered",start:null,spread:C._spread,children:[]}}function lt(C){return {type:"listItem",spread:C._spread,checked:null,children:[]}}function st(){return {type:"paragraph",children:[]}}function Wt(){return {type:"strong",children:[]}}function xr(){return {type:"text",value:""}}function wr(){return {type:"thematicBreak"}}}function rt(e){return {line:e.line,column:e.column,offset:e.offset}}function $l(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?$l(e,r):wm(e,r);}}function wm(e,t){let n;for(n in t)if(Wl.call(t,n))switch(n){case "canContainEols":{let r=t[n];r&&e[n].push(...r);break}case "transforms":{let r=t[n];r&&e[n].push(...r);break}case "enter":case "exit":{let r=t[n];r&&Object.assign(e[n],r);break}}}function Vl(e,t){throw e?new Error("Cannot close `"+e.type+"` ("+et({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+et({start:t.start,end:t.end})+") is open"):new Error("Cannot close document, a token (`"+t.type+"`, "+et({start:t.start,end:t.end})+") is still open")}function nr(e){let t=this;t.parser=n;function n(r){return Si(r,{...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})}}function ql(e,t){let n={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),true)};return e.patch(t,n),e.applyData(t,n)}function Kl(e,t){let n={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:"text",value:`
`}]}function Yl(e,t){let n=t.value?t.value+`
`:"",r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=["language-"+i[0]]);let o={type:"element",tagName:"code",properties:r,children:[{type:"text",value:n}]};return t.meta&&(o.data={meta:t.meta}),e.patch(t,o),o=e.applyData(t,o),o={type:"element",tagName:"pre",properties:{},children:[o]},e.patch(t,o),o}function Xl(e,t){let n={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Gl(e,t){let n={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Jl(e,t){let n=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=String(t.identifier).toUpperCase(),i=Te(r.toLowerCase()),o=e.footnoteOrder.indexOf(r),a,l=e.footnoteCounts.get(r);l===void 0?(l=0,e.footnoteOrder.push(r),a=e.footnoteOrder.length):a=o+1,l+=1,e.footnoteCounts.set(r,l);let s={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+i,id:n+"fnref-"+i+(l>1?"-"+l:""),dataFootnoteRef:true,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(a)}]};e.patch(t,s);let u={type:"element",tagName:"sup",properties:{},children:[s]};return e.patch(t,u),e.applyData(t,u)}function Ql(e,t){let n={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Zl(e,t){if(e.options.allowDangerousHtml){let n={type:"raw",value:t.value};return e.patch(t,n),e.applyData(t,n)}}function rr(e,t){let n=t.referenceType,r="]";if(n==="collapsed"?r+="[]":n==="full"&&(r+="["+(t.label||t.identifier)+"]"),t.type==="imageReference")return [{type:"text",value:"!["+t.alt+r}];let i=e.all(t),o=i[0];o&&o.type==="text"?o.value="["+o.value:i.unshift({type:"text",value:"["});let a=i[i.length-1];return a&&a.type==="text"?a.value+=r:i.push({type:"text",value:r}),i}function es(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return rr(e,t);let i={src:Te(r.url||""),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"img",properties:i,children:[]};return e.patch(t,o),e.applyData(t,o)}function ts(e,t){let n={src:Te(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"img",properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function ns(e,t){let n={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,n);let r={type:"element",tagName:"code",properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function rs(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return rr(e,t);let i={href:Te(r.url||"")};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"a",properties:i,children:e.all(t)};return e.patch(t,o),e.applyData(t,o)}function is(e,t){let n={href:Te(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"a",properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function os(e,t,n){let r=e.all(t),i=n?km(n):as(t),o={},a=[];if(typeof t.checked=="boolean"){let c=r[0],p;c&&c.type==="element"&&c.tagName==="p"?p=c:(p={type:"element",tagName:"p",properties:{},children:[]},r.unshift(p)),p.children.length>0&&p.children.unshift({type:"text",value:" "}),p.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:true},children:[]}),o.className=["task-list-item"];}let l=-1;for(;++l<r.length;){let c=r[l];(i||l!==0||c.type!=="element"||c.tagName!=="p")&&a.push({type:"text",value:`
`}),c.type==="element"&&c.tagName==="p"&&!i?a.push(...c.children):a.push(c);}let s=r[r.length-1];s&&(i||s.type!=="element"||s.tagName!=="p")&&a.push({type:"text",value:`
`});let u={type:"element",tagName:"li",properties:o,children:a};return e.patch(t,u),e.applyData(t,u)}function km(e){let t=false;if(e.type==="list"){t=e.spread||false;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=as(n[r]);}return t}function as(e){let t=e.spread;return t??e.children.length>1}function ls(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start=="number"&&t.start!==1&&(n.start=t.start);++i<r.length;){let a=r[i];if(a.type==="element"&&a.tagName==="li"&&a.properties&&Array.isArray(a.properties.className)&&a.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}let o={type:"element",tagName:t.ordered?"ol":"ul",properties:n,children:e.wrap(r,true)};return e.patch(t,o),e.applyData(t,o)}function ss(e,t){let n={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function us(e,t){let n={type:"root",children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function cs(e,t){let n={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function ps(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let a={type:"element",tagName:"thead",properties:{},children:e.wrap([r],true)};e.patch(t.children[0],a),i.push(a);}if(n.length>0){let a={type:"element",tagName:"tbody",properties:{},children:e.wrap(n,true)},l=Pt(t.children[1]),s=Vn(t.children[t.children.length-1]);l&&s&&(a.position={start:l,end:s}),i.push(a);}let o={type:"element",tagName:"table",properties:{},children:e.wrap(i,true)};return e.patch(t,o),e.applyData(t,o)}function fs(e,t,n){let r=n?n.children:void 0,o=(r?r.indexOf(t):1)===0?"th":"td",a=n&&n.type==="table"?n.align:void 0,l=a?a.length:t.children.length,s=-1,u=[];for(;++s<l;){let p=t.children[s],f={},m=a?a[s]:void 0;m&&(f.align=m);let d={type:"element",tagName:o,properties:f,children:[]};p&&(d.children=e.all(p),e.patch(p,d),d=e.applyData(p,d)),u.push(d);}let c={type:"element",tagName:"tr",properties:{},children:e.wrap(u,true)};return e.patch(t,c),e.applyData(t,c)}function ms(e,t){let n={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function hs(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,o=[];for(;r;)o.push(ds(t.slice(i,r.index),i>0,true),r[0]),i=r.index+r[0].length,r=n.exec(t);return o.push(ds(t.slice(i),i>0,false)),o.join("")}function ds(e,t,n){let r=0,i=e.length;if(t){let o=e.codePointAt(r);for(;o===9||o===32;)r++,o=e.codePointAt(r);}if(n){let o=e.codePointAt(i-1);for(;o===9||o===32;)i--,o=e.codePointAt(i-1);}return i>r?e.slice(r,i):""}function gs(e,t){let n={type:"text",value:hs(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function vs(e,t){let n={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var ys={blockquote:ql,break:Kl,code:Yl,delete:Xl,emphasis:Gl,footnoteReference:Jl,heading:Ql,html:Zl,imageReference:es,image:ts,inlineCode:ns,linkReference:rs,link:is,listItem:os,list:ls,paragraph:ss,root:us,strong:cs,table:ps,tableCell:ms,tableRow:fs,text:gs,thematicBreak:vs,toml:ir,yaml:ir,definition:ir,footnoteDefinition:ir};function ir(){}var{defineProperty:Cm}=Object,zs=typeof self=="object"?self:globalThis,bs=(e,t)=>{switch(e){case "Function":case "SharedWorker":case "Worker":case "eval":case "setInterval":case "setTimeout":throw new TypeError("unable to deserialize "+e)}return new zs[e](t)},Em=(e,t)=>{let n=(i,o)=>(e.set(o,i),i),r=i=>{if(e.has(i))return e.get(i);let[o,a]=t[i];switch(o){case 0:case  -1:return n(a,i);case 1:{let l=n([],i);for(let s of a)l.push(r(s));return l}case 2:{let l=n({},i);for(let[s,u]of a){let c=r(s),p=r(u);c==="__proto__"?Cm(l,c,{value:p,configurable:true,enumerable:true,writable:true}):l[c]=p;}return l}case 3:return n(new Date(a),i);case 4:{let{source:l,flags:s}=a;return n(new RegExp(l,s),i)}case 5:{let l=n(new Map,i);for(let[s,u]of a)l.set(r(s),r(u));return l}case 6:{let l=n(new Set,i);for(let s of a)l.add(r(s));return l}case 7:{let{name:l,message:s}=a;return n(typeof zs[l]=="function"?bs(l,s):new Error(s),i)}case 8:return n(BigInt(a),i);case "BigInt":return n(Object(BigInt(a)),i);case "ArrayBuffer":return n(new Uint8Array(a).buffer,a);case "DataView":{let{buffer:l}=new Uint8Array(a);return n(new DataView(l),a)}case "-0":return  -0}return n(bs(o,a),i)};return r},Ai=e=>Em(new Map,e)(0);var bt="",{toString:Am}={},{keys:Im,is:Tm}=Object,fn=e=>{let t=typeof e;if(t!=="object"||!e)return [0,t];let n=Am.call(e).slice(8,-1);switch(n){case "Array":return [1,bt];case "Object":return [2,bt];case "Date":return [3,bt];case "RegExp":return [4,bt];case "Map":return [5,bt];case "Set":return [6,bt];case "DataView":return [1,n]}return n.includes("Array")?[1,n]:e instanceof Error?[7,e.name||"Error"]:[2,n]},ar=([e,t])=>e===0&&(t==="function"||t==="symbol"),Pm=(e,t,n,r)=>{let i=(a,l)=>{let s=r.push(a)-1;return n.set(l,s),s},o=a=>{if(n.has(a))return n.get(a);let[l,s]=fn(a);switch(l){case 0:{let c=a;switch(s){case "bigint":l=8,c=a.toString();break;case "number":if(!a&&Tm(a,-0))return r.push(["-0"])-1;break;case "function":case "symbol":if(e)throw new TypeError("unable to serialize "+s);c=null;break;case "undefined":return i([-1],a)}return i([l,c],a)}case 1:{if(s){let f=a;return s==="DataView"?f=new Uint8Array(a.buffer):s==="ArrayBuffer"&&(f=new Uint8Array(a)),i([s,[...f]],a)}let c=[],p=i([l,c],a);for(let f of a)c.push(o(f));return p}case 2:{if(s)switch(s){case "BigInt":return i([s,a.toString()],a);case "Boolean":case "Number":case "String":return i([s,a.valueOf()],a)}if(t&&"toJSON"in a)return o(a.toJSON());let c=[],p=i([l,c],a);for(let f of Im(a))(e||!ar(fn(a[f])))&&c.push([o(f),o(a[f])]);return p}case 3:return i([l,isNaN(a.getTime())?bt:a.toISOString()],a);case 4:{let{source:c,flags:p}=a;return i([l,{source:c,flags:p}],a)}case 5:{let c=[],p=i([l,c],a);for(let[f,m]of a)(e||!(ar(fn(f))||ar(fn(m))))&&c.push([o(f),o(m)]);return p}case 6:{let c=[],p=i([l,c],a);for(let f of a)(e||!ar(fn(f)))&&c.push(o(f));return p}}let{message:u}=a;return i([l,{name:s,message:u}],a)};return o},Ii=(e,{json:t,lossy:n}={})=>{let r=[];return Pm(!(t||n),!!t,new Map,r)(e),r};var Mt=typeof structuredClone=="function"?(e,t)=>t&&("json"in t||"lossy"in t)?Ai(Ii(e,t)):structuredClone(e):(e,t)=>Ai(Ii(e,t));function Lm(e,t){let n=[{type:"text",value:"\u21A9"}];return t>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),n}function Mm(e,t){return "Back to reference "+(e+1)+(t>1?"-"+t:"")}function Ss(e){let t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",n=e.options.footnoteBackContent||Lm,r=e.options.footnoteBackLabel||Mm,i=e.options.footnoteLabel||"Footnotes",o=e.options.footnoteLabelTagName||"h2",a=e.options.footnoteLabelProperties||{className:["sr-only"]},l=[],s=-1;for(;++s<e.footnoteOrder.length;){let u=e.footnoteById.get(e.footnoteOrder[s]);if(!u)continue;let c=e.all(u),p=String(u.identifier).toUpperCase(),f=Te(p.toLowerCase()),m=0,d=[],v=e.footnoteCounts.get(p);for(;v!==void 0&&++m<=v;){d.length>0&&d.push({type:"text",value:" "});let z=typeof n=="string"?n:n(s,m);typeof z=="string"&&(z={type:"text",value:z}),d.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+f+(m>1?"-"+m:""),dataFootnoteBackref:"",ariaLabel:typeof r=="string"?r:r(s,m),className:["data-footnote-backref"]},children:Array.isArray(z)?z:[z]});}let k=c[c.length-1];if(k&&k.type==="element"&&k.tagName==="p"){let z=k.children[k.children.length-1];z&&z.type==="text"?z.value+=" ":k.children.push({type:"text",value:" "}),k.children.push(...d);}else c.push(...d);let y={type:"element",tagName:"li",properties:{id:t+"fn-"+f},children:e.wrap(c,true)};e.patch(u,y),l.push(y);}if(l.length!==0)return {type:"element",tagName:"section",properties:{dataFootnotes:true,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...Mt(a),id:"footnote-label"},children:[{type:"text",value:i}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(l,true)},{type:"text",value:`
`}]}}var it=(function(e){if(e==null)return Om;if(typeof e=="function")return lr(e);if(typeof e=="object")return Array.isArray(e)?Nm(e):Rm(e);if(typeof e=="string")return Dm(e);throw new Error("Expected function, string, or object as test")});function Nm(e){let t=[],n=-1;for(;++n<e.length;)t[n]=it(e[n]);return lr(r);function r(...i){let o=-1;for(;++o<t.length;)if(t[o].apply(this,i))return  true;return  false}}function Rm(e){let t=e;return lr(n);function n(r){let i=r,o;for(o in e)if(i[o]!==t[o])return  false;return  true}}function Dm(e){return lr(t);function t(n){return n&&n.type===e}}function lr(e){return t;function t(n,r,i){return !!(Fm(n)&&e.call(this,n,typeof r=="number"?r:void 0,i||void 0))}}function Om(){return  true}function Fm(e){return e!==null&&typeof e=="object"&&"type"in e}var Cs=[],sr=true,xt=false,ur="skip";function mn(e,t,n,r){let i;typeof t=="function"&&typeof n!="function"?(r=n,n=t):i=t;let o=it(i),a=r?-1:1;l(e,void 0,[])();function l(s,u,c){let p=s&&typeof s=="object"?s:{};if(typeof p.type=="string"){let m=typeof p.tagName=="string"?p.tagName:typeof p.name=="string"?p.name:void 0;Object.defineProperty(f,"name",{value:"node ("+(s.type+(m?"<"+m+">":""))+")"});}return f;function f(){let m=Cs,d,v,k;if((!t||o(s,u,c[c.length-1]||void 0))&&(m=Um(n(s,c)),m[0]===xt))return m;if("children"in s&&s.children){let y=s;if(y.children&&m[0]!==ur)for(v=(r?y.children.length:-1)+a,k=c.concat(y);v>-1&&v<y.children.length;){let z=y.children[v];if(d=l(z,v,k)(),d[0]===xt)return d;v=typeof d[1]=="number"?d[1]:v+a;}}return m}}}function Um(e){return Array.isArray(e)?e:typeof e=="number"?[sr,e]:e==null?Cs:[e]}function wt(e,t,n,r){let i,o,a;typeof t=="function"&&typeof n!="function"?(o=void 0,a=t,i=n):(o=t,a=n,i=r),mn(e,o,l,i);function l(s,u){let c=u[u.length-1],p=c?c.children.indexOf(s):void 0;return a(s,p,c)}}var Ti={}.hasOwnProperty,Bm={};function As(e,t){let n=t||Bm,r=new Map,i=new Map,o=new Map,a={...ys,...n.handlers},l={all:u,applyData:jm,definitionById:r,footnoteById:i,footnoteCounts:o,footnoteOrder:[],handlers:a,one:s,options:n,patch:Hm,wrap:Wm};return wt(e,function(c){if(c.type==="definition"||c.type==="footnoteDefinition"){let p=c.type==="definition"?r:i,f=String(c.identifier).toUpperCase();p.has(f)||p.set(f,c);}}),l;function s(c,p){let f=c.type,m=l.handlers[f];if(Ti.call(l.handlers,f)&&m)return m(l,c,p);if(l.options.passThrough&&l.options.passThrough.includes(f)){if("children"in c){let{children:v,...k}=c,y=Mt(k);return y.children=l.all(c),y}return Mt(c)}return (l.options.unknownHandler||Vm)(l,c,p)}function u(c){let p=[];if("children"in c){let f=c.children,m=-1;for(;++m<f.length;){let d=l.one(f[m],c);if(d){if(m&&f[m-1].type==="break"&&(!Array.isArray(d)&&d.type==="text"&&(d.value=Es(d.value)),!Array.isArray(d)&&d.type==="element")){let v=d.children[0];v&&v.type==="text"&&(v.value=Es(v.value));}Array.isArray(d)?p.push(...d):p.push(d);}}}return p}}function Hm(e,t){e.position&&(t.position=ii(e));}function jm(e,t){let n=t;if(e&&e.data){let r=e.data.hName,i=e.data.hChildren,o=e.data.hProperties;if(typeof r=="string")if(n.type==="element")n.tagName=r;else {let a="children"in n?n.children:[n];n={type:"element",tagName:r,properties:{},children:a};}n.type==="element"&&o&&Object.assign(n.properties,Mt(o)),"children"in n&&n.children&&i!==null&&i!==void 0&&(n.children=i);}return n}function Vm(e,t){let n=t.data||{},r="value"in t&&!(Ti.call(n,"hProperties")||Ti.call(n,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Wm(e,t){let n=[],r=-1;for(t&&n.push({type:"text",value:`
`});++r<e.length;)r&&n.push({type:"text",value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:"text",value:`
`}),n}function Es(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function cr(e,t){let n=As(e,t),r=n.one(e,void 0),i=Ss(n),o=Array.isArray(r)?{type:"root",children:r}:r||{type:"root",children:[]};return i&&(o.children.push({type:"text",value:`
`},i)),o}function pr(e,t){return e&&"run"in e?async function(n,r){let i=cr(n,{file:r,...t});await e.run(i,r);}:function(n,r){return cr(n,{file:r,...e||t})}}function Pi(e){if(e)throw e}var dr=Po(Os());function dn(e){if(typeof e!="object"||e===null)return  false;let t=Object.getPrototypeOf(e);return (t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function Li(){let e=[],t={run:n,use:r};return t;function n(...i){let o=-1,a=i.pop();if(typeof a!="function")throw new TypeError("Expected function as last argument, not "+a);l(null,...i);function l(s,...u){let c=e[++o],p=-1;if(s){a(s);return}for(;++p<i.length;)(u[p]===null||u[p]===void 0)&&(u[p]=i[p]);i=u,c?Fs(c,l)(...u):a(null,...u);}}function r(i){if(typeof i!="function")throw new TypeError("Expected `middelware` to be a function, not "+i);return e.push(i),t}}function Fs(e,t){let n;return r;function r(...a){let l=e.length>a.length,s;l&&a.push(i);try{s=e.apply(this,a);}catch(u){let c=u;if(l&&n)throw c;return i(c)}l||(s&&s.then&&typeof s.then=="function"?s.then(o,i):s instanceof Error?i(s):o(s));}function i(a,...l){n||(n=true,t(a,...l));}function o(a){i(null,a);}}var De={basename:$m,dirname:qm,extname:Km,join:Ym,sep:"/"};function $m(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');hn(e);let n=0,r=-1,i=e.length,o;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else r<0&&(o=true,r=i+1);return r<0?"":e.slice(n,r)}if(t===e)return "";let a=-1,l=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else a<0&&(o=true,a=i+1),l>-1&&(e.codePointAt(i)===t.codePointAt(l--)?l<0&&(r=i):(l=-1,r=a));return n===r?r=a:r<0&&(r=e.length),e.slice(n,r)}function qm(e){if(hn(e),e.length===0)return ".";let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||(r=true);return t<0?e.codePointAt(0)===47?"/":".":t===1&&e.codePointAt(0)===47?"//":e.slice(0,t)}function Km(e){hn(e);let t=e.length,n=-1,r=0,i=-1,o=0,a;for(;t--;){let l=e.codePointAt(t);if(l===47){if(a){r=t+1;break}continue}n<0&&(a=true,n=t+1),l===46?i<0?i=t:o!==1&&(o=1):i>-1&&(o=-1);}return i<0||n<0||o===0||o===1&&i===n-1&&i===r+1?"":e.slice(i,n)}function Ym(...e){let t=-1,n;for(;++t<e.length;)hn(e[t]),e[t]&&(n=n===void 0?e[t]:n+"/"+e[t]);return n===void 0?".":Xm(n)}function Xm(e){hn(e);let t=e.codePointAt(0)===47,n=Gm(e,!t);return n.length===0&&!t&&(n="."),n.length>0&&e.codePointAt(e.length-1)===47&&(n+="/"),t?"/"+n:n}function Gm(e,t){let n="",r=0,i=-1,o=0,a=-1,l,s;for(;++a<=e.length;){if(a<e.length)l=e.codePointAt(a);else {if(l===47)break;l=47;}if(l===47){if(!(i===a-1||o===1))if(i!==a-1&&o===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(s=n.lastIndexOf("/"),s!==n.length-1){s<0?(n="",r=0):(n=n.slice(0,s),r=n.length-1-n.lastIndexOf("/")),i=a,o=0;continue}}else if(n.length>0){n="",r=0,i=a,o=0;continue}}t&&(n=n.length>0?n+"/..":"..",r=2);}else n.length>0?n+="/"+e.slice(i+1,a):n=e.slice(i+1,a),r=a-i-1;i=a,o=0;}else l===46&&o>-1?o++:o=-1;}return n}function hn(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}var Us={cwd:Jm};function Jm(){return "/"}function Nt(e){return !!(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function Bs(e){if(typeof e=="string")e=new URL(e);else if(!Nt(e)){let t=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if(e.protocol!=="file:"){let t=new TypeError("The URL must be of scheme file");throw t.code="ERR_INVALID_URL_SCHEME",t}return Qm(e)}function Qm(e){if(e.hostname!==""){let r=new TypeError('File URL host must be "localhost" or empty on darwin');throw r.code="ERR_INVALID_FILE_URL_HOST",r}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let r=t.codePointAt(n+2);if(r===70||r===102){let i=new TypeError("File URL path must not include encoded / characters");throw i.code="ERR_INVALID_FILE_URL_PATH",i}}return decodeURIComponent(t)}var Mi=["history","path","basename","stem","extname","dirname"],kt=class{constructor(t){let n;t?Nt(t)?n={path:t}:typeof t=="string"||Zm(t)?n={value:t}:n=t:n={},this.cwd="cwd"in n?"":Us.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let r=-1;for(;++r<Mi.length;){let o=Mi[r];o in n&&n[o]!==void 0&&n[o]!==null&&(this[o]=o==="history"?[...n[o]]:n[o]);}let i;for(i in n)Mi.includes(i)||(this[i]=n[i]);}get basename(){return typeof this.path=="string"?De.basename(this.path):void 0}set basename(t){Ri(t,"basename"),Ni(t,"basename"),this.path=De.join(this.dirname||"",t);}get dirname(){return typeof this.path=="string"?De.dirname(this.path):void 0}set dirname(t){Hs(this.basename,"dirname"),this.path=De.join(t||"",this.basename);}get extname(){return typeof this.path=="string"?De.extname(this.path):void 0}set extname(t){if(Ni(t,"extname"),Hs(this.dirname,"extname"),t){if(t.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(t.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=De.join(this.dirname,this.stem+(t||""));}get path(){return this.history[this.history.length-1]}set path(t){Nt(t)&&(t=Bs(t)),Ri(t,"path"),this.path!==t&&this.history.push(t);}get stem(){return typeof this.path=="string"?De.basename(this.path,this.extname):void 0}set stem(t){Ri(t,"stem"),Ni(t,"stem"),this.path=De.join(this.dirname||"",t+(this.extname||""));}fail(t,n,r){let i=this.message(t,n,r);throw i.fatal=true,i}info(t,n,r){let i=this.message(t,n,r);return i.fatal=void 0,i}message(t,n,r){let i=new le(t,n,r);return this.path&&(i.name=this.path+":"+i.name,i.file=this.path),i.fatal=false,this.messages.push(i),i}toString(t){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(t||void 0).decode(this.value)}};function Ni(e,t){if(e&&e.includes(De.sep))throw new Error("`"+t+"` cannot be a path: did not expect `"+De.sep+"`")}function Ri(e,t){if(!e)throw new Error("`"+t+"` cannot be empty")}function Hs(e,t){if(!e)throw new Error("Setting `"+t+"` requires `path` to be set too")}function Zm(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var js=(function(e){let r=this.constructor.prototype,i=r[e],o=function(){return i.apply(o,arguments)};return Object.setPrototypeOf(o,r),o});var ed={}.hasOwnProperty,Ui=class e extends js{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=Li();}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let r=this.attachers[n];t.use(...r);}return t.data((0, dr.default)(true,{},this.namespace)),t}data(t,n){return typeof t=="string"?arguments.length===2?(Fi("data",this.frozen),this.namespace[t]=n,this):ed.call(this.namespace,t)&&this.namespace[t]||void 0:t?(Fi("data",this.frozen),this.namespace=t,this):this.namespace}freeze(){if(this.frozen)return this;let t=this;for(;++this.freezeIndex<this.attachers.length;){let[n,...r]=this.attachers[this.freezeIndex];if(r[0]===false)continue;r[0]===true&&(r[0]=void 0);let i=n.call(t,...r);typeof i=="function"&&this.transformers.use(i);}return this.frozen=true,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(t){this.freeze();let n=mr(t),r=this.parser||this.Parser;return Di("parse",r),r(String(n),n)}process(t,n){let r=this;return this.freeze(),Di("process",this.parser||this.Parser),Oi("process",this.compiler||this.Compiler),n?i(void 0,n):new Promise(i);function i(o,a){let l=mr(t),s=r.parse(l);r.run(s,l,function(c,p,f){if(c||!p||!f)return u(c);let m=p,d=r.stringify(m,f);nd(d)?f.value=d:f.result=d,u(c,f);});function u(c,p){c||!p?a(c):o?o(p):n(void 0,p);}}}processSync(t){let n=false,r;return this.freeze(),Di("processSync",this.parser||this.Parser),Oi("processSync",this.compiler||this.Compiler),this.process(t,i),Ws("processSync","process",n),r;function i(o,a){n=true,Pi(o),r=a;}}run(t,n,r){Vs(t),this.freeze();let i=this.transformers;return !r&&typeof n=="function"&&(r=n,n=void 0),r?o(void 0,r):new Promise(o);function o(a,l){let s=mr(n);i.run(t,s,u);function u(c,p,f){let m=p||t;c?l(c):a?a(m):r(void 0,m,f);}}}runSync(t,n){let r=false,i;return this.run(t,n,o),Ws("runSync","run",r),i;function o(a,l){Pi(a),i=l,r=true;}}stringify(t,n){this.freeze();let r=mr(n),i=this.compiler||this.Compiler;return Oi("stringify",i),Vs(t),i(t,r)}use(t,...n){let r=this.attachers,i=this.namespace;if(Fi("use",this.frozen),t!=null)if(typeof t=="function")s(t,n);else if(typeof t=="object")Array.isArray(t)?l(t):a(t);else throw new TypeError("Expected usable value, not `"+t+"`");return this;function o(u){if(typeof u=="function")s(u,[]);else if(typeof u=="object")if(Array.isArray(u)){let[c,...p]=u;s(c,p);}else a(u);else throw new TypeError("Expected usable value, not `"+u+"`")}function a(u){if(!("plugins"in u)&&!("settings"in u))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");l(u.plugins),u.settings&&(i.settings=(0, dr.default)(true,i.settings,u.settings));}function l(u){let c=-1;if(u!=null)if(Array.isArray(u))for(;++c<u.length;){let p=u[c];o(p);}else throw new TypeError("Expected a list of plugins, not `"+u+"`")}function s(u,c){let p=-1,f=-1;for(;++p<r.length;)if(r[p][0]===u){f=p;break}if(f===-1)r.push([u,...c]);else if(c.length>0){let[m,...d]=c,v=r[f][1];dn(v)&&dn(m)&&(m=(0, dr.default)(true,v,m)),r[f]=[u,m,...d];}}}},Bi=new Ui().freeze();function Di(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function Oi(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function Fi(e,t){if(t)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function Vs(e){if(!dn(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function Ws(e,t,n){if(!n)throw new Error("`"+e+"` finished async. Use `"+t+"` instead")}function mr(e){return td(e)?e:new kt(e)}function td(e){return !!(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function nd(e){return typeof e=="string"||rd(e)}function rd(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var id="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",$s=[],qs={allowDangerousHtml:true},od=/^(https?|ircs?|mailto|xmpp)$/i,ad=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function Hi(e){let t=ld(e),n=sd(e);return ud(t.runSync(t.parse(n),n),e)}function ld(e){let t=e.rehypePlugins||$s,n=e.remarkPlugins||$s,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...qs}:qs;return Bi().use(nr).use(n).use(pr,r).use(t)}function sd(e){let t=e.children||"",n=new kt;return typeof t=="string"?n.value=t:(void 0),n}function ud(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,o=t.disallowedElements,a=t.skipHtml,l=t.unwrapDisallowed,s=t.urlTransform||Ks;for(let c of ad)Object.hasOwn(t,c.from)&&(""+c.from+(c.to?"use `"+c.to+"` instead":"remove it")+id+c.id,void 0);return t.className&&(e={type:"element",tagName:"div",properties:{className:t.className},children:e.type==="root"?e.children:[e]}),wt(e,u),li(e,{Fragment:ke,components:i,ignoreInvalidStyle:true,jsx:x,jsxs:x,passKeys:true,passNode:true});function u(c,p,f){if(c.type==="raw"&&f&&typeof p=="number")return a?f.children.splice(p,1):f.children[p]={type:"text",value:c.value},p;if(c.type==="element"){let m;for(m in an)if(Object.hasOwn(an,m)&&Object.hasOwn(c.properties,m)){let d=c.properties[m],v=an[m];(v===null||v.includes(c.tagName))&&(c.properties[m]=s(String(d||""),m,c));}}if(c.type==="element"){let m=n?!n.includes(c.tagName):o?o.includes(c.tagName):false;if(!m&&r&&typeof p=="number"&&(m=!r(c,p,f)),m&&f&&typeof p=="number")return l&&c.children?f.children.splice(p,1,...c.children):f.children.splice(p,1),p}}}function Ks(e){let t=e.indexOf(":"),n=e.indexOf("?"),r=e.indexOf("#"),i=e.indexOf("/");return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||od.test(e.slice(0,t))?e:""}function ji(e,t){let n=String(e);if(typeof t!="string")throw new TypeError("Expected character");let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function Vi(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function Wi(e,t,n){let i=it((n||{}).ignore||[]),o=cd(t),a=-1;for(;++a<o.length;)mn(e,"text",l);function l(u,c){let p=-1,f;for(;++p<c.length;){let m=c[p],d=f?f.children:void 0;if(i(m,d?d.indexOf(m):void 0,f))return;f=m;}if(f)return s(u,c)}function s(u,c){let p=c[c.length-1],f=o[a][0],m=o[a][1],d=0,k=p.children.indexOf(u),y=false,z=[];f.lastIndex=0;let S=f.exec(u.value);for(;S;){let N=S.index,R={index:S.index,input:S.input,stack:[...c,u]},_=m(...S,R);if(typeof _=="string"&&(_=_.length>0?{type:"text",value:_}:void 0),_===false?f.lastIndex=N+1:(d!==N&&z.push({type:"text",value:u.value.slice(d,N)}),Array.isArray(_)?z.push(..._):_&&z.push(_),d=N+S[0].length,y=true),!f.global)break;S=f.exec(u.value);}return y?(d<u.value.length&&z.push({type:"text",value:u.value.slice(d)}),p.children.splice(k,1,...z)):z=[u],k+z.length}}function cd(e){let t=[];if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let i=n[r];t.push([pd(i[0]),fd(i[1])]);}return t}function pd(e){return typeof e=="string"?new RegExp(Vi(e),"g"):e}function fd(e){return typeof e=="function"?e:function(){return e}}var $i="phrasing",qi=["autolink","link","image","label"];function Yi(){return {transforms:[yd],enter:{literalAutolink:md,literalAutolinkEmail:Ki,literalAutolinkHttp:Ki,literalAutolinkWww:Ki},exit:{literalAutolink:vd,literalAutolinkEmail:gd,literalAutolinkHttp:dd,literalAutolinkWww:hd}}}function Xi(){return {unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:$i,notInConstruct:qi},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:$i,notInConstruct:qi},{character:":",before:"[ps]",after:"\\/",inConstruct:$i,notInConstruct:qi}]}}function md(e){this.enter({type:"link",title:null,url:"",children:[]},e);}function Ki(e){this.config.enter.autolinkProtocol.call(this,e);}function dd(e){this.config.exit.autolinkProtocol.call(this,e);}function hd(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url="http://"+this.sliceSerialize(e);}function gd(e){this.config.exit.autolinkEmail.call(this,e);}function vd(e){this.exit(e);}function yd(e){Wi(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,bd],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,xd]],{ignore:["link","linkReference"]});}function bd(e,t,n,r,i){let o="";if(!Ys(i)||(/^w/i.test(t)&&(n=t+n,t="",o="http://"),!wd(n)))return  false;let a=kd(n+r);if(!a[0])return  false;let l={type:"link",title:null,url:o+t+a[0],children:[{type:"text",value:t+a[0]}]};return a[1]?[l,{type:"text",value:a[1]}]:l}function xd(e,t,n,r){return !Ys(r,true)||/[-\d_]$/.test(n)?false:{type:"link",title:null,url:"mailto:"+t+"@"+n,children:[{type:"text",value:t+"@"+n}]}}function wd(e){let t=e.split(".");return !(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function kd(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return [e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(")"),i=ji(e,"("),o=ji(e,")");for(;r!==-1&&i>o;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(")"),o++;return [e,n]}function Ys(e,t){let n=e.input.charCodeAt(e.index-1);return (e.index===0||Ue(n)||ht(n))&&(!t||n!==47)}Xs.peek=Pd;function _d(){this.buffer();}function zd(e){this.enter({type:"footnoteReference",identifier:"",label:""},e);}function Sd(){this.buffer();}function Cd(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e);}function Ed(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=xe(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function Ad(e){this.exit(e);}function Id(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=xe(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function Td(e){this.exit(e);}function Pd(){return "["}function Xs(e,t,n,r){let i=n.createTracker(r),o=i.move("[^"),a=n.enter("footnoteReference"),l=n.enter("reference");return o+=i.move(n.safe(n.associationId(e),{after:"]",before:o})),l(),a(),o+=i.move("]"),o}function Gi(){return {enter:{gfmFootnoteCallString:_d,gfmFootnoteCall:zd,gfmFootnoteDefinitionLabelString:Sd,gfmFootnoteDefinition:Cd},exit:{gfmFootnoteCallString:Ed,gfmFootnoteCall:Ad,gfmFootnoteDefinitionLabelString:Id,gfmFootnoteDefinition:Td}}}function Ji(e){let t=false;return e&&e.firstLineBlank&&(t=true),{handlers:{footnoteDefinition:n,footnoteReference:Xs},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(r,i,o,a){let l=o.createTracker(a),s=l.move("[^"),u=o.enter("footnoteDefinition"),c=o.enter("label");return s+=l.move(o.safe(o.associationId(r),{before:s,after:"]"})),c(),s+=l.move("]:"),r.children&&r.children.length>0&&(l.shift(4),s+=l.move((t?`
`:" ")+o.indentLines(o.containerFlow(r,l.current()),t?Gs:Ld))),u(),s}}function Ld(e,t,n){return t===0?e:Gs(e,t,n)}function Gs(e,t,n){return (n?"":"    ")+e}var Md=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];Js.peek=Dd;function Qi(){return {canContainEols:["delete"],enter:{strikethrough:Nd},exit:{strikethrough:Rd}}}function Zi(){return {unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:Md}],handlers:{delete:Js}}}function Nd(e){this.enter({type:"delete",children:[]},e);}function Rd(e){this.exit(e);}function Js(e,t,n,r){let i=n.createTracker(r),o=n.enter("strikethrough"),a=i.move("~~");return a+=n.containerPhrasing(e,{...i.current(),before:a,after:"~"}),a+=i.move("~~"),o(),a}function Dd(){return "~"}function Od(e){return e.length}function Zs(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||Od,o=[],a=[],l=[],s=[],u=0,c=-1;for(;++c<e.length;){let v=[],k=[],y=-1;for(e[c].length>u&&(u=e[c].length);++y<e[c].length;){let z=Fd(e[c][y]);if(n.alignDelimiters!==false){let S=i(z);k[y]=S,(s[y]===void 0||S>s[y])&&(s[y]=S);}v.push(z);}a[c]=v,l[c]=k;}let p=-1;if(typeof r=="object"&&"length"in r)for(;++p<u;)o[p]=Qs(r[p]);else {let v=Qs(r);for(;++p<u;)o[p]=v;}p=-1;let f=[],m=[];for(;++p<u;){let v=o[p],k="",y="";v===99?(k=":",y=":"):v===108?k=":":v===114&&(y=":");let z=n.alignDelimiters===false?1:Math.max(1,s[p]-k.length-y.length),S=k+"-".repeat(z)+y;n.alignDelimiters!==false&&(z=k.length+z+y.length,z>s[p]&&(s[p]=z),m[p]=z),f[p]=S;}a.splice(1,0,f),l.splice(1,0,m),c=-1;let d=[];for(;++c<a.length;){let v=a[c],k=l[c];p=-1;let y=[];for(;++p<u;){let z=v[p]||"",S="",N="";if(n.alignDelimiters!==false){let R=s[p]-(k[p]||0),_=o[p];_===114?S=" ".repeat(R):_===99?R%2?(S=" ".repeat(R/2+.5),N=" ".repeat(R/2-.5)):(S=" ".repeat(R/2),N=S):N=" ".repeat(R);}n.delimiterStart!==false&&!p&&y.push("|"),n.padding!==false&&!(n.alignDelimiters===false&&z==="")&&(n.delimiterStart!==false||p)&&y.push(" "),n.alignDelimiters!==false&&y.push(S),y.push(z),n.alignDelimiters!==false&&y.push(N),n.padding!==false&&y.push(" "),(n.delimiterEnd!==false||p!==u-1)&&y.push("|");}d.push(n.delimiterEnd===false?y.join("").replace(/ +$/,""):y.join(""));}return d.join(`
`)}function Fd(e){return e==null?"":String(e)}function Qs(e){let t=typeof e=="string"?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function eu(e,t,n,r){let i=n.enter("blockquote"),o=n.createTracker(r);o.move("> "),o.shift(2);let a=n.indentLines(n.containerFlow(e,o.current()),Ud);return i(),a}function Ud(e,t,n){return ">"+(n?"":" ")+e}function nu(e,t){return tu(e,t.inConstruct,true)&&!tu(e,t.notInConstruct,false)}function tu(e,t,n){if(typeof t=="string"&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return  true;return  false}function eo(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&nu(n.stack,n.unsafe[i]))return /[ \t]/.test(r.before)?"":" ";return `\\
`}function ru(e,t){let n=String(e),r=n.indexOf(t),i=r,o=0,a=0;if(typeof t!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===i?++o>a&&(a=o):o=1,i=r+t.length,r=n.indexOf(t,i);return a}function iu(e,t){return !!(t.options.fences===false&&e.value&&!e.lang&&/[^ \r\n]/.test(e.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function ou(e){let t=e.options.fence||"`";if(t!=="`"&&t!=="~")throw new Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function au(e,t,n,r){let i=ou(n),o=e.value||"",a=i==="`"?"GraveAccent":"Tilde";if(iu(e,n)){let p=n.enter("codeIndented"),f=n.indentLines(o,Bd);return p(),f}let l=n.createTracker(r),s=i.repeat(Math.max(ru(o,i)+1,3)),u=n.enter("codeFenced"),c=l.move(s);if(e.lang){let p=n.enter(`codeFencedLang${a}`);c+=l.move(n.safe(e.lang,{before:c,after:" ",encode:["`"],...l.current()})),p();}if(e.lang&&e.meta){let p=n.enter(`codeFencedMeta${a}`);c+=l.move(" "),c+=l.move(n.safe(e.meta,{before:c,after:`
`,encode:["`"],...l.current()})),p();}return c+=l.move(`
`),o&&(c+=l.move(o+`
`)),c+=l.move(s),u(),c}function Bd(e,t,n){return (n?"":"    ")+e}function Rt(e){let t=e.options.quote||'"';if(t!=='"'&&t!=="'")throw new Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function lu(e,t,n,r){let i=Rt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("definition"),l=n.enter("label"),s=n.createTracker(r),u=s.move("[");return u+=s.move(n.safe(n.associationId(e),{before:u,after:"]",...s.current()})),u+=s.move("]: "),l(),!e.url||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(e.url,{before:u,after:e.title?" ":`
`,...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),u+=s.move(" "+i),u+=s.move(n.safe(e.title,{before:u,after:i,...s.current()})),u+=s.move(i),l()),a(),u}function su(e){let t=e.options.emphasis||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function ot(e){return "&#x"+e.toString(16).toUpperCase()+";"}function Dt(e,t,n){let r=Ke(e),i=Ke(t);return r===void 0?i===void 0?n==="_"?{inside:true,outside:true}:{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:true}:r===1?i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:false}:i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:false}:{inside:false,outside:false}}to.peek=Hd;function to(e,t,n,r){let i=su(n),o=n.enter("emphasis"),a=n.createTracker(r),l=a.move(i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),u=s.charCodeAt(0),c=Dt(r.before.charCodeAt(r.before.length-1),u,i);c.inside&&(s=ot(u)+s.slice(1));let p=s.charCodeAt(s.length-1),f=Dt(r.after.charCodeAt(0),p,i);f.inside&&(s=s.slice(0,-1)+ot(p));let m=a.move(i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:c.outside},l+s+m}function Hd(e,t,n){return n.options.emphasis||"*"}function uu(e,t){let n=false;return wt(e,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return n=true,xt}),!!((!e.depth||e.depth<3)&&mt(e)&&(t.options.setext||n))}function cu(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),o=n.createTracker(r);if(uu(e,n)){let c=n.enter("headingSetext"),p=n.enter("phrasing"),f=n.containerPhrasing(e,{...o.current(),before:`
`,after:`
`});return p(),c(),f+`
`+(i===1?"=":"-").repeat(f.length-(Math.max(f.lastIndexOf("\r"),f.lastIndexOf(`
`))+1))}let a="#".repeat(i),l=n.enter("headingAtx"),s=n.enter("phrasing");o.move(a+" ");let u=n.containerPhrasing(e,{before:"# ",after:`
`,...o.current()});return /^[\t ]/.test(u)&&(u=ot(u.charCodeAt(0))+u.slice(1)),u=u?a+" "+u:a,n.options.closeAtx&&(u+=" "+a),s(),l(),u}no.peek=jd;function no(e){return e.value||""}function jd(){return "<"}ro.peek=Vd;function ro(e,t,n,r){let i=Rt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("image"),l=n.enter("label"),s=n.createTracker(r),u=s.move("![");return u+=s.move(n.safe(e.alt,{before:u,after:"]",...s.current()})),u+=s.move("]("),l(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(e.url,{before:u,after:e.title?" ":")",...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),u+=s.move(" "+i),u+=s.move(n.safe(e.title,{before:u,after:i,...s.current()})),u+=s.move(i),l()),u+=s.move(")"),a(),u}function Vd(){return "!"}io.peek=Wd;function io(e,t,n,r){let i=e.referenceType,o=n.enter("imageReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("!["),u=n.safe(e.alt,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),a();let c=n.stack;n.stack=[],a=n.enter("reference");let p=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=c,o(),i==="full"||!u||u!==p?s+=l.move(p+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Wd(){return "!"}oo.peek=$d;function oo(e,t,n){let r=e.value||"",i="`",o=-1;for(;new RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++o<n.unsafe.length;){let a=n.unsafe[o],l=n.compilePattern(a),s;if(a.atBreak)for(;s=l.exec(r);){let u=s.index;r.charCodeAt(u)===10&&r.charCodeAt(u-1)===13&&u--,r=r.slice(0,u)+" "+r.slice(s.index+1);}}return i+r+i}function $d(){return "`"}function ao(e,t){let n=mt(e);return !!(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(n===e.url||"mailto:"+n===e.url)&&/^[a-z][a-z+.-]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}lo.peek=qd;function lo(e,t,n,r){let i=Rt(n),o=i==='"'?"Quote":"Apostrophe",a=n.createTracker(r),l,s;if(ao(e,n)){let c=n.stack;n.stack=[],l=n.enter("autolink");let p=a.move("<");return p+=a.move(n.containerPhrasing(e,{before:p,after:">",...a.current()})),p+=a.move(">"),l(),n.stack=c,p}l=n.enter("link"),s=n.enter("label");let u=a.move("[");return u+=a.move(n.containerPhrasing(e,{before:u,after:"](",...a.current()})),u+=a.move("]("),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter("destinationLiteral"),u+=a.move("<"),u+=a.move(n.safe(e.url,{before:u,after:">",...a.current()})),u+=a.move(">")):(s=n.enter("destinationRaw"),u+=a.move(n.safe(e.url,{before:u,after:e.title?" ":")",...a.current()}))),s(),e.title&&(s=n.enter(`title${o}`),u+=a.move(" "+i),u+=a.move(n.safe(e.title,{before:u,after:i,...a.current()})),u+=a.move(i),s()),u+=a.move(")"),l(),u}function qd(e,t,n){return ao(e,n)?"<":"["}so.peek=Kd;function so(e,t,n,r){let i=e.referenceType,o=n.enter("linkReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("["),u=n.containerPhrasing(e,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),a();let c=n.stack;n.stack=[],a=n.enter("reference");let p=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=c,o(),i==="full"||!u||u!==p?s+=l.move(p+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Kd(){return "["}function Ot(e){let t=e.options.bullet||"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function pu(e){let t=Ot(e),n=e.options.bulletOther;if(!n)return t==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw new Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function fu(e){let t=e.options.bulletOrdered||".";if(t!=="."&&t!==")")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function hr(e){let t=e.options.rule||"*";if(t!=="*"&&t!=="-"&&t!=="_")throw new Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function mu(e,t,n,r){let i=n.enter("list"),o=n.bulletCurrent,a=e.ordered?fu(n):Ot(n),l=e.ordered?a==="."?")":".":pu(n),s=t&&n.bulletLastUsed?a===n.bulletLastUsed:false;if(!e.ordered){let c=e.children?e.children[0]:void 0;if((a==="*"||a==="-")&&c&&(!c.children||!c.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(s=true),hr(n)===a&&c){let p=-1;for(;++p<e.children.length;){let f=e.children[p];if(f&&f.type==="listItem"&&f.children&&f.children[0]&&f.children[0].type==="thematicBreak"){s=true;break}}}}s&&(a=l),n.bulletCurrent=a;let u=n.containerFlow(e,r);return n.bulletLastUsed=a,n.bulletCurrent=o,i(),u}function du(e){let t=e.options.listItemIndent||"one";if(t!=="tab"&&t!=="one"&&t!=="mixed")throw new Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function hu(e,t,n,r){let i=du(n),o=n.bulletCurrent||Ot(n);t&&t.type==="list"&&t.ordered&&(o=(typeof t.start=="number"&&t.start>-1?t.start:1)+(n.options.incrementListMarker===false?0:t.children.indexOf(e))+o);let a=o.length+1;(i==="tab"||i==="mixed"&&(t&&t.type==="list"&&t.spread||e.spread))&&(a=Math.ceil(a/4)*4);let l=n.createTracker(r);l.move(o+" ".repeat(a-o.length)),l.shift(a);let s=n.enter("listItem"),u=n.indentLines(n.containerFlow(e,l.current()),c);return s(),u;function c(p,f,m){return f?(m?"":" ".repeat(a))+p:(m?o:o+" ".repeat(a-o.length))+p}}function gu(e,t,n,r){let i=n.enter("paragraph"),o=n.enter("phrasing"),a=n.containerPhrasing(e,r);return o(),i(),a}var uo=it(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function vu(e,t,n,r){return (e.children.some(function(a){return uo(a)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function yu(e){let t=e.options.strong||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}co.peek=Yd;function co(e,t,n,r){let i=yu(n),o=n.enter("strong"),a=n.createTracker(r),l=a.move(i+i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),u=s.charCodeAt(0),c=Dt(r.before.charCodeAt(r.before.length-1),u,i);c.inside&&(s=ot(u)+s.slice(1));let p=s.charCodeAt(s.length-1),f=Dt(r.after.charCodeAt(0),p,i);f.inside&&(s=s.slice(0,-1)+ot(p));let m=a.move(i+i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:c.outside},l+s+m}function Yd(e,t,n){return n.options.strong||"*"}function bu(e,t,n,r){return n.safe(e.value,r)}function xu(e){let t=e.options.ruleRepetition||3;if(t<3)throw new Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function wu(e,t,n){let r=(hr(n)+(n.options.ruleSpaces?" ":"")).repeat(xu(n));return n.options.ruleSpaces?r.slice(0,-1):r}var gn={blockquote:eu,break:eo,code:au,definition:lu,emphasis:to,hardBreak:eo,heading:cu,html:no,image:ro,imageReference:io,inlineCode:oo,link:lo,linkReference:so,list:mu,listItem:hu,paragraph:gu,root:vu,strong:co,text:bu,thematicBreak:wu};function fo(){return {enter:{table:Xd,tableData:ku,tableHeader:ku,tableRow:Jd},exit:{codeText:Qd,table:Gd,tableData:po,tableHeader:po,tableRow:po}}}function Xd(e){let t=e._align;this.enter({type:"table",align:t.map(function(n){return n==="none"?null:n}),children:[]},e),this.data.inTable=true;}function Gd(e){this.exit(e),this.data.inTable=void 0;}function Jd(e){this.enter({type:"tableRow",children:[]},e);}function po(e){this.exit(e);}function ku(e){this.enter({type:"tableCell",children:[]},e);}function Qd(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,Zd));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e);}function Zd(e,t){return t==="|"?t:e}function mo(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,o=n?" ":"|";return {unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:true,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:true,character:":",after:"-"},{atBreak:true,character:"-",after:"[:|-]"}],handlers:{inlineCode:f,table:a,tableCell:s,tableRow:l}};function a(m,d,v,k){return u(c(m,v,k),m.align)}function l(m,d,v,k){let y=p(m,v,k),z=u([y]);return z.slice(0,z.indexOf(`
`))}function s(m,d,v,k){let y=v.enter("tableCell"),z=v.enter("phrasing"),S=v.containerPhrasing(m,{...k,before:o,after:o});return z(),y(),S}function u(m,d){return Zs(m,{align:d,alignDelimiters:r,padding:n,stringLength:i})}function c(m,d,v){let k=m.children,y=-1,z=[],S=d.enter("table");for(;++y<k.length;)z[y]=p(k[y],d,v);return S(),z}function p(m,d,v){let k=m.children,y=-1,z=[],S=d.enter("tableRow");for(;++y<k.length;)z[y]=s(k[y],m,d,v);return S(),z}function f(m,d,v){let k=gn.inlineCode(m,d,v);return v.stack.includes("tableCell")&&(k=k.replace(/\|/g,"\\$&")),k}}function ho(){return {exit:{taskListCheckValueChecked:_u,taskListCheckValueUnchecked:_u,paragraph:eh}}}function go(){return {unsafe:[{atBreak:true,character:"-",after:"[:|-]"}],handlers:{listItem:th}}}function _u(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type==="taskListCheckValueChecked";}function eh(e){let t=this.stack[this.stack.length-2];if(t&&t.type==="listItem"&&typeof t.checked=="boolean"){let n=this.stack[this.stack.length-1];n.type;let r=n.children[0];if(r&&r.type==="text"){let i=t.children,o=-1,a;for(;++o<i.length;){let l=i[o];if(l.type==="paragraph"){a=l;break}}a===n&&(r.value=r.value.slice(1),r.value.length===0?n.children.shift():n.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,n.position.start=Object.assign({},r.position.start)));}}this.exit(e);}function th(e,t,n,r){let i=e.children[0],o=typeof e.checked=="boolean"&&i&&i.type==="paragraph",a="["+(e.checked?"x":" ")+"] ",l=n.createTracker(r);o&&l.move(a);let s=gn.listItem(e,t,n,{...r,...l.current()});return o&&(s=s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,u)),s;function u(c){return c+a}}function vo(){return [Yi(),Gi(),Qi(),fo(),ho()]}function yo(e){return {extensions:[Xi(),Ji(e),Zi(),mo(e),go()]}}var nh={tokenize:lh,partial:true},zu={tokenize:sh,partial:true},Su={tokenize:uh,partial:true},Cu={tokenize:ch,partial:true},rh={tokenize:ph,partial:true},Eu={name:"wwwAutolink",tokenize:oh,previous:Iu},Au={name:"protocolAutolink",tokenize:ah,previous:Tu},Ye={name:"emailAutolink",tokenize:ih,previous:Pu},He={};function xo(){return {text:He}}var _t=48;for(;_t<123;)He[_t]=Ye,_t++,_t===58?_t=65:_t===91&&(_t=97);He[43]=Ye;He[45]=Ye;He[46]=Ye;He[95]=Ye;He[72]=[Ye,Au];He[104]=[Ye,Au];He[87]=[Ye,Eu];He[119]=[Ye,Eu];function ih(e,t,n){let r=this,i,o;return a;function a(p){return !bo(p)||!Pu.call(r,r.previous)||wo(r.events)?n(p):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),l(p))}function l(p){return bo(p)?(e.consume(p),l):p===64?(e.consume(p),s):n(p)}function s(p){return p===46?e.check(rh,c,u)(p):p===45||p===95||oe(p)?(o=true,e.consume(p),s):c(p)}function u(p){return e.consume(p),i=true,s}function c(p){return o&&i&&he(r.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),t(p)):n(p)}}function oh(e,t,n){let r=this;return i;function i(a){return a!==87&&a!==119||!Iu.call(r,r.previous)||wo(r.events)?n(a):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check(nh,e.attempt(zu,e.attempt(Su,o),n),n)(a))}function o(a){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),t(a)}}function ah(e,t,n){let r=this,i="",o=false;return a;function a(p){return (p===72||p===104)&&Tu.call(r,r.previous)&&!wo(r.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),i+=String.fromCodePoint(p),e.consume(p),l):n(p)}function l(p){if(he(p)&&i.length<5)return i+=String.fromCodePoint(p),e.consume(p),l;if(p===58){let f=i.toLowerCase();if(f==="http"||f==="https")return e.consume(p),s}return n(p)}function s(p){return p===47?(e.consume(p),o?u:(o=true,s)):n(p)}function u(p){return p===null||dt(p)||X(p)||Ue(p)||ht(p)?n(p):e.attempt(zu,e.attempt(Su,c),n)(p)}function c(p){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),t(p)}}function lh(e,t,n){let r=0;return i;function i(a){return (a===87||a===119)&&r<3?(r++,e.consume(a),i):a===46&&r===3?(e.consume(a),o):n(a)}function o(a){return a===null?n(a):t(a)}}function sh(e,t,n){let r,i,o;return a;function a(u){return u===46||u===95?e.check(Cu,s,l)(u):u===null||X(u)||Ue(u)||u!==45&&ht(u)?s(u):(o=true,e.consume(u),a)}function l(u){return u===95?r=true:(i=r,r=void 0),e.consume(u),a}function s(u){return i||r||!o?n(u):t(u)}}function uh(e,t){let n=0,r=0;return i;function i(a){return a===40?(n++,e.consume(a),i):a===41&&r<n?o(a):a===33||a===34||a===38||a===39||a===41||a===42||a===44||a===46||a===58||a===59||a===60||a===63||a===93||a===95||a===126?e.check(Cu,t,o)(a):a===null||X(a)||Ue(a)?t(a):(e.consume(a),i)}function o(a){return a===41&&r++,e.consume(a),i}}function ch(e,t,n){return r;function r(l){return l===33||l===34||l===39||l===41||l===42||l===44||l===46||l===58||l===59||l===63||l===95||l===126?(e.consume(l),r):l===38?(e.consume(l),o):l===93?(e.consume(l),i):l===60||l===null||X(l)||Ue(l)?t(l):n(l)}function i(l){return l===null||l===40||l===91||X(l)||Ue(l)?t(l):r(l)}function o(l){return he(l)?a(l):n(l)}function a(l){return l===59?(e.consume(l),r):he(l)?(e.consume(l),a):n(l)}}function ph(e,t,n){return r;function r(o){return e.consume(o),i}function i(o){return oe(o)?n(o):t(o)}}function Iu(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||X(e)}function Tu(e){return !he(e)}function Pu(e){return !(e===47||bo(e))}function bo(e){return e===43||e===45||e===46||e===95||oe(e)}function wo(e){let t=e.length,n=false;for(;t--;){let r=e[t][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){n=true;break}if(r._gfmAutolinkLiteralWalkedInto){n=false;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=true),n}var fh={tokenize:bh,partial:true};function ko(){return {document:{91:{name:"gfmFootnoteDefinition",tokenize:gh,continuation:{tokenize:vh},exit:yh}},text:{91:{name:"gfmFootnoteCall",tokenize:hh},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:mh,resolveTo:dh}}}}function mh(e,t,n){let r=this,i=r.events.length,o=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a;for(;i--;){let s=r.events[i][1];if(s.type==="labelImage"){a=s;break}if(s.type==="gfmFootnoteCall"||s.type==="labelLink"||s.type==="label"||s.type==="image"||s.type==="link")break}return l;function l(s){if(!a||!a._balanced)return n(s);let u=xe(r.sliceSerialize({start:a.end,end:r.now()}));return u.codePointAt(0)!==94||!o.includes(u.slice(1))?n(s):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(s),e.exit("gfmFootnoteCallLabelMarker"),t(s))}}function dh(e,t){let n=e.length;for(;n--;)if(e[n][1].type==="labelImage"&&e[n][0]==="enter"){e[n][1];break}e[n+1][1].type="data",e[n+3][1].type="gfmFootnoteCallLabelMarker";let i={type:"gfmFootnoteCall",start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},o={type:"gfmFootnoteCallMarker",start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};o.end.column++,o.end.offset++,o.end._bufferIndex++;let a={type:"gfmFootnoteCallString",start:Object.assign({},o.end),end:Object.assign({},e[e.length-1][1].start)},l={type:"chunkString",contentType:"string",start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],["enter",i,t],e[n+3],e[n+4],["enter",o,t],["exit",o,t],["enter",a,t],["enter",l,t],["exit",l,t],["exit",a,t],e[e.length-2],e[e.length-1],["exit",i,t]];return e.splice(n,e.length-n+1,...s),e}function hh(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o=0,a;return l;function l(p){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(p),e.exit("gfmFootnoteCallLabelMarker"),s}function s(p){return p!==94?n(p):(e.enter("gfmFootnoteCallMarker"),e.consume(p),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",u)}function u(p){if(o>999||p===93&&!a||p===null||p===91||X(p))return n(p);if(p===93){e.exit("chunkString");let f=e.exit("gfmFootnoteCallString");return i.includes(xe(r.sliceSerialize(f)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(p),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),t):n(p)}return X(p)||(a=true),o++,e.consume(p),p===92?c:u}function c(p){return p===91||p===92||p===93?(e.consume(p),o++,u):u(p)}}function gh(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o,a=0,l;return s;function s(d){return e.enter("gfmFootnoteDefinition")._container=true,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionLabelMarker"),u}function u(d){return d===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",c):n(d)}function c(d){if(a>999||d===93&&!l||d===null||d===91||X(d))return n(d);if(d===93){e.exit("chunkString");let v=e.exit("gfmFootnoteDefinitionLabelString");return o=xe(r.sliceSerialize(v)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),f}return X(d)||(l=true),a++,e.consume(d),d===92?p:c}function p(d){return d===91||d===92||d===93?(e.consume(d),a++,c):c(d)}function f(d){return d===58?(e.enter("definitionMarker"),e.consume(d),e.exit("definitionMarker"),i.includes(o)||i.push(o),F(e,m,"gfmFootnoteDefinitionWhitespace")):n(d)}function m(d){return t(d)}}function vh(e,t,n){return e.check(Be,t,e.attempt(fh,t,n))}function yh(e){e.exit("gfmFootnoteDefinition");}function bh(e,t,n){let r=this;return F(e,i,"gfmFootnoteDefinitionIndent",5);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="gfmFootnoteDefinitionIndent"&&a[2].sliceSerialize(a[1],true).length===4?t(o):n(o)}}function _o(e){let n=(e||{}).singleTilde,r={name:"strikethrough",tokenize:o,resolveAll:i};return n==null&&(n=true),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function i(a,l){let s=-1;for(;++s<a.length;)if(a[s][0]==="enter"&&a[s][1].type==="strikethroughSequenceTemporary"&&a[s][1]._close){let u=s;for(;u--;)if(a[u][0]==="exit"&&a[u][1].type==="strikethroughSequenceTemporary"&&a[u][1]._open&&a[s][1].end.offset-a[s][1].start.offset===a[u][1].end.offset-a[u][1].start.offset){a[s][1].type="strikethroughSequence",a[u][1].type="strikethroughSequence";let c={type:"strikethrough",start:Object.assign({},a[u][1].start),end:Object.assign({},a[s][1].end)},p={type:"strikethroughText",start:Object.assign({},a[u][1].end),end:Object.assign({},a[s][1].start)},f=[["enter",c,l],["enter",a[u][1],l],["exit",a[u][1],l],["enter",p,l]],m=l.parser.constructs.insideSpan.null;m&&se(f,f.length,0,nt(m,a.slice(u+1,s),l)),se(f,f.length,0,[["exit",p,l],["enter",a[s][1],l],["exit",a[s][1],l],["exit",c,l]]),se(a,u-1,s-u+3,f),s=u+f.length-2;break}}for(s=-1;++s<a.length;)a[s][1].type==="strikethroughSequenceTemporary"&&(a[s][1].type="data");return a}function o(a,l,s){let u=this.previous,c=this.events,p=0;return f;function f(d){return u===126&&c[c.length-1][1].type!=="characterEscape"?s(d):(a.enter("strikethroughSequenceTemporary"),m(d))}function m(d){let v=Ke(u);if(d===126)return p>1?s(d):(a.consume(d),p++,m);if(p<2&&!n)return s(d);let k=a.exit("strikethroughSequenceTemporary"),y=Ke(d);return k._open=!y||y===2&&!!v,k._close=!v||v===2&&!!y,l(d)}}}var gr=class{constructor(){this.map=[];}add(t,n,r){xh(this,t,n,r);}consume(t){if(this.map.sort(function(o,a){return o[0]-a[0]}),this.map.length===0)return;let n=this.map.length,r=[];for(;n>0;)n-=1,r.push(t.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),t.length=this.map[n][0];r.push(t.slice()),t.length=0;let i=r.pop();for(;i;){for(let o of i)t.push(o);i=r.pop();}this.map.length=0;}};function xh(e,t,n,r){let i=0;if(!(n===0&&r.length===0)){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1;}e.map.push([t,n,r]);}}function Lu(e,t){let n=false,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]==="enter")i[1].type==="tableContent"&&r.push(e[t+1][1].type==="tableDelimiterMarker"?"left":"none");else if(i[1].type==="tableContent"){if(e[t-1][1].type==="tableDelimiterMarker"){let o=r.length-1;r[o]=r[o]==="left"?"center":"right";}}else if(i[1].type==="tableDelimiterRow")break}else i[0]==="enter"&&i[1].type==="tableDelimiterRow"&&(n=true);t+=1;}return r}function zo(){return {flow:{null:{name:"table",tokenize:wh,resolveAll:kh}}}}function wh(e,t,n){let r=this,i=0,o=0,a;return l;function l(w){let J=r.events.length-1;for(;J>-1;){let B=r.events[J][1].type;if(B==="lineEnding"||B==="linePrefix")J--;else break}let G=J>-1?r.events[J][1].type:null,M=G==="tableHead"||G==="tableRow"?_:s;return M===_&&r.parser.lazy[r.now().line]?n(w):M(w)}function s(w){return e.enter("tableHead"),e.enter("tableRow"),u(w)}function u(w){return w===124||(a=true,o+=1),c(w)}function c(w){return w===null?n(w):P(w)?o>1?(o=0,r.interrupt=true,e.exit("tableRow"),e.enter("lineEnding"),e.consume(w),e.exit("lineEnding"),m):n(w):U(w)?F(e,c,"whitespace")(w):(o+=1,a&&(a=false,i+=1),w===124?(e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),a=true,c):(e.enter("data"),p(w)))}function p(w){return w===null||w===124||X(w)?(e.exit("data"),c(w)):(e.consume(w),w===92?f:p)}function f(w){return w===92||w===124?(e.consume(w),p):p(w)}function m(w){return r.interrupt=false,r.parser.lazy[r.now().line]?n(w):(e.enter("tableDelimiterRow"),a=false,U(w)?F(e,d,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(w):d(w))}function d(w){return w===45||w===58?k(w):w===124?(a=true,e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),v):R(w)}function v(w){return U(w)?F(e,k,"whitespace")(w):k(w)}function k(w){return w===58?(o+=1,a=true,e.enter("tableDelimiterMarker"),e.consume(w),e.exit("tableDelimiterMarker"),y):w===45?(o+=1,y(w)):w===null||P(w)?N(w):R(w)}function y(w){return w===45?(e.enter("tableDelimiterFiller"),z(w)):R(w)}function z(w){return w===45?(e.consume(w),z):w===58?(a=true,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(w),e.exit("tableDelimiterMarker"),S):(e.exit("tableDelimiterFiller"),S(w))}function S(w){return U(w)?F(e,N,"whitespace")(w):N(w)}function N(w){return w===124?d(w):w===null||P(w)?!a||i!==o?R(w):(e.exit("tableDelimiterRow"),e.exit("tableHead"),t(w)):R(w)}function R(w){return n(w)}function _(w){return e.enter("tableRow"),K(w)}function K(w){return w===124?(e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),K):w===null||P(w)?(e.exit("tableRow"),t(w)):U(w)?F(e,K,"whitespace")(w):(e.enter("data"),j(w))}function j(w){return w===null||w===124||X(w)?(e.exit("data"),K(w)):(e.consume(w),w===92?W:j)}function W(w){return w===92||w===124?(e.consume(w),j):j(w)}}function kh(e,t){let n=-1,r=true,i=0,o=[0,0,0,0],a=[0,0,0,0],l=false,s=0,u,c,p,f=new gr;for(;++n<e.length;){let m=e[n],d=m[1];m[0]==="enter"?d.type==="tableHead"?(l=false,s!==0&&(Mu(f,t,s,u,c),c=void 0,s=0),u={type:"table",start:Object.assign({},d.start),end:Object.assign({},d.end)},f.add(n,0,[["enter",u,t]])):d.type==="tableRow"||d.type==="tableDelimiterRow"?(r=true,p=void 0,o=[0,0,0,0],a=[0,n+1,0,0],l&&(l=false,c={type:"tableBody",start:Object.assign({},d.start),end:Object.assign({},d.end)},f.add(n,0,[["enter",c,t]])),i=d.type==="tableDelimiterRow"?2:c?3:1):i&&(d.type==="data"||d.type==="tableDelimiterMarker"||d.type==="tableDelimiterFiller")?(r=false,a[2]===0&&(o[1]!==0&&(a[0]=a[1],p=vr(f,t,o,i,void 0,p),o=[0,0,0,0]),a[2]=n)):d.type==="tableCellDivider"&&(r?r=false:(o[1]!==0&&(a[0]=a[1],p=vr(f,t,o,i,void 0,p)),o=a,a=[o[1],n,0,0])):d.type==="tableHead"?(l=true,s=n):d.type==="tableRow"||d.type==="tableDelimiterRow"?(s=n,o[1]!==0?(a[0]=a[1],p=vr(f,t,o,i,n,p)):a[1]!==0&&(p=vr(f,t,a,i,n,p)),i=0):i&&(d.type==="data"||d.type==="tableDelimiterMarker"||d.type==="tableDelimiterFiller")&&(a[3]=n);}for(s!==0&&Mu(f,t,s,u,c),f.consume(t.events),n=-1;++n<t.events.length;){let m=t.events[n];m[0]==="enter"&&m[1].type==="table"&&(m[1]._align=Lu(t.events,n));}return e}function vr(e,t,n,r,i,o){let a=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",l="tableContent";n[0]!==0&&(o.end=Object.assign({},Ft(t.events,n[0])),e.add(n[0],0,[["exit",o,t]]));let s=Ft(t.events,n[1]);if(o={type:a,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[["enter",o,t]]),n[2]!==0){let u=Ft(t.events,n[2]),c=Ft(t.events,n[3]),p={type:l,start:Object.assign({},u),end:Object.assign({},c)};if(e.add(n[2],0,[["enter",p,t]]),r!==2){let f=t.events[n[2]],m=t.events[n[3]];if(f[1].end=Object.assign({},m[1].end),f[1].type="chunkText",f[1].contentType="text",n[3]>n[2]+1){let d=n[2]+1,v=n[3]-n[2]-1;e.add(d,v,[]);}}e.add(n[3]+1,0,[["exit",p,t]]);}return i!==void 0&&(o.end=Object.assign({},Ft(t.events,i)),e.add(i,0,[["exit",o,t]]),o=void 0),o}function Mu(e,t,n,r,i){let o=[],a=Ft(t.events,n);i&&(i.end=Object.assign({},a),o.push(["exit",i,t])),r.end=Object.assign({},a),o.push(["exit",r,t]),e.add(n+1,0,o);}function Ft(e,t){let n=e[t],r=n[0]==="enter"?"start":"end";return n[1][r]}var _h={name:"tasklistCheck",tokenize:zh};function So(){return {text:{91:_h}}}function zh(e,t,n){let r=this;return i;function i(s){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(s):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),o)}function o(s){return X(s)?(e.enter("taskListCheckValueUnchecked"),e.consume(s),e.exit("taskListCheckValueUnchecked"),a):s===88||s===120?(e.enter("taskListCheckValueChecked"),e.consume(s),e.exit("taskListCheckValueChecked"),a):n(s)}function a(s){return s===93?(e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),l):n(s)}function l(s){return P(s)?t(s):U(s)?e.check({tokenize:Sh},t,n)(s):n(s)}}function Sh(e,t,n){return F(e,r,"whitespace");function r(i){return i===null?n(i):t(i)}}function Nu(e){return Wn([xo(),ko(),_o(e),zo(),So()])}var Ch={};function yr(e){let t=this,n=e||Ch,r=t.data(),i=r.micromarkExtensions||(r.micromarkExtensions=[]),o=r.fromMarkdownExtensions||(r.fromMarkdownExtensions=[]),a=r.toMarkdownExtensions||(r.toMarkdownExtensions=[]);i.push(Nu(n)),o.push(vo()),a.push(yo(n));}var Eh="68a02b0-2027-01-01T16:27:50.021Z".split("-")[0],Ah="https://chat.converzen.de",Ru=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.159 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"})}),Du=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 18L18 6M6 6l12 12"})}),Ih=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"})}),Th=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"})}),Ut=({custom:e,fallback:t,className:n})=>e?x("span",{className:n,dangerouslySetInnerHTML:{__html:e}}):t,Ph=({title:e,subtitle:t,onClose:n,onClear:r,darkMode:i,icons:o,authControl:a,accessory:l})=>x("div",{className:`cvz-p-4 cvz-shadow-md cvz-flex cvz-justify-between cvz-items-start ${i?"cvz-bg-gradient-to-b cvz-from-gray-900 cvz-to-gray-800 cvz-text-white":"cvz-bg-gradient-to-b cvz-from-blue-600 cvz-to-blue-500 cvz-text-white"}`,children:[x("div",{className:"cvz-flex cvz-items-center cvz-gap-3",children:[x("div",{className:"cvz-relative",children:[x("div",{className:`cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-border-2 ${i?"cvz-border-gray-800":"cvz-border-blue-600"}`}),x("div",{className:"cvz-absolute cvz-top-0 cvz-left-0 cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-animate-ping cvz-opacity-75"})]}),x("div",{children:[x("h3",{className:"cvz-font-bold cvz-text-lg cvz-leading-tight",children:e}),t&&x("p",{className:`cvz-text-xs cvz-mt-0.5 ${i?"cvz-text-gray-300":"cvz-text-blue-100"}`,children:t})]})]}),x("div",{className:"cvz-flex cvz-gap-2 cvz-items-center",children:[l,a,x("button",{onClick:r,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Clear History",children:x(Ut,{custom:o?.clear,fallback:x(Th,{}),className:"cvz-w-5 cvz-h-5"})}),x("button",{onClick:n,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Close Chat",children:x(Ut,{custom:o?.close,fallback:x(Du,{}),className:"cvz-w-6 cvz-h-6"})})]})]}),Lh=({content:e,enableMarkdown:t,darkMode:n})=>t?x("div",{className:"cvz-markdown-content",children:x(Hi,{remarkPlugins:[yr],components:{p:({children:r})=>x("p",{className:`cvz-mb-2 cvz-last:cvz-mb-0 ${n?"cvz-text-gray-100":""}`,children:r}),h1:({children:r})=>x("h1",{className:`cvz-text-xl cvz-font-bold cvz-mb-2 cvz-mt-4 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h2:({children:r})=>x("h2",{className:`cvz-text-lg cvz-font-bold cvz-mb-2 cvz-mt-3 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h3:({children:r})=>x("h3",{className:`cvz-text-base cvz-font-bold cvz-mb-1 cvz-mt-2 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),ul:({children:r})=>x("ul",{className:`cvz-list-disc cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),ol:({children:r})=>x("ol",{className:`cvz-list-decimal cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),li:({children:r})=>x("li",{className:"cvz-ml-2",children:r}),code:({children:r})=>x("code",{className:`cvz-px-1 cvz-py-0.5 cvz-rounded cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),pre:({children:r})=>x("pre",{className:`cvz-p-2 cvz-rounded cvz-overflow-x-auto cvz-mb-2 cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),blockquote:({children:r})=>x("blockquote",{className:`cvz-border-l-4 cvz-pl-3 cvz-italic cvz-mb-2 ${n?"cvz-border-gray-600 cvz-text-gray-300":"cvz-border-gray-300"}`,children:r}),strong:({children:r})=>x("strong",{className:"cvz-font-bold",children:r}),em:({children:r})=>x("em",{className:"cvz-italic",children:r}),a:({children:r,href:i})=>x("a",{href:i,className:`cvz-underline ${n?"cvz-text-blue-400 cvz-hover:cvz-text-blue-300":"cvz-text-blue-600 cvz-hover:cvz-text-blue-800"}`,target:"_blank",rel:"noopener noreferrer",children:r}),table:({children:r})=>x("div",{className:"cvz-overflow-x-auto cvz-mb-2",children:x("table",{className:`cvz-w-full cvz-text-sm cvz-border-collapse ${n?"cvz-text-gray-100":""}`,children:r})}),thead:({children:r})=>x("thead",{className:`${n?"cvz-bg-gray-700":"cvz-bg-gray-100"}`,children:r}),tbody:({children:r})=>x("tbody",{children:r}),tr:({children:r})=>x("tr",{className:`cvz-border-b ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:r}),th:({children:r})=>x("th",{className:`cvz-px-3 cvz-py-1.5 cvz-text-left cvz-font-semibold cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r}),td:({children:r})=>x("td",{className:`cvz-px-3 cvz-py-1.5 cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r})},children:e})}):Fe("span",null,e),Mh="Anzeige",Nh=({cards:e,sponsoredLabel:t,darkMode:n})=>x("div",{className:"cvz-mt-2 cvz-flex cvz-flex-col cvz-gap-2","data-cvz-cards":true,children:e.map(r=>{let i=r.sponsored!==false;return x("a",{href:r.url,target:"_blank",rel:i?"sponsored noopener noreferrer":"noopener noreferrer",className:`cvz-flex cvz-gap-3 cvz-items-center cvz-p-2 cvz-rounded-xl cvz-border cvz-no-underline cvz-transition-colors ${n?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-bg-white cvz-border-gray-200 cvz-text-gray-800 hover:cvz-bg-gray-50"}`,children:[r.imageUrl&&x("img",{src:r.imageUrl,alt:"",loading:"lazy",className:"cvz-w-12 cvz-h-12 cvz-rounded-lg cvz-object-cover cvz-flex-shrink-0"}),x("span",{className:"cvz-flex cvz-flex-col cvz-min-w-0 cvz-text-xs",children:[i&&x("span",{className:`cvz-uppercase cvz-tracking-wide cvz-font-semibold ${n?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:t||Mh}),x("span",{className:"cvz-font-semibold cvz-text-sm cvz-truncate",children:r.title}),r.description&&x("span",{className:n?"cvz-text-gray-300":"cvz-text-gray-600",children:r.description}),r.merchant&&x("span",{className:n?"cvz-text-gray-400":"cvz-text-gray-500",children:r.merchant})]})]},r.url)})}),Rh=({messages:e,isStreaming:t,streamingMessage:n,thinkingMessage:r,activeToolCall:i,isFinalizingRef:o,messagesEndRef:a,enableMarkdown:l,darkMode:s,icons:u,sponsoredLabel:c,interruptedLabel:p})=>{let f=An(null),[m,d]=be(true);return Me(()=>{let v=f.current;if(!v)return;let k=()=>{let{scrollTop:y,scrollHeight:z,clientHeight:S}=v,N=z-y-S<100;d(N);};return v.addEventListener("scroll",k),()=>v.removeEventListener("scroll",k)},[]),Me(()=>{m&&a.current&&a.current.scrollIntoView({behavior:"smooth"});},[e,n,r,i,m,a]),x("div",{ref:f,className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-4 cvz-space-y-4 ${s?"cvz-bg-gray-900 cvz-scrollbar-dark":"cvz-bg-gray-50 cvz-scrollbar-light"}`,children:[e.length===0&&!n&&x("div",{className:`cvz-flex cvz-flex-col cvz-items-center cvz-justify-center cvz-h-full cvz-space-y-2 ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:[x(Ut,{custom:u?.launcher,fallback:x(Ru,{}),className:"cvz-w-6 cvz-h-6"}),x("p",{className:"cvz-text-sm",children:"Start a conversation"})]}),e.map(v=>x("div",{children:[x("div",{className:`cvz-flex ${v.role==="USER"?"cvz-justify-end":"cvz-justify-start"}`,children:x("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-text-sm cvz-shadow-sm ${v.role==="USER"?s?"cvz-bg-blue-500 cvz-text-white cvz-rounded-br-none":"cvz-bg-blue-600 cvz-text-white cvz-rounded-br-none":s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border cvz-border-gray-700 cvz-rounded-bl-none":"cvz-bg-white cvz-text-gray-800 cvz-border cvz-border-gray-100 cvz-rounded-bl-none"}`,children:x(Lh,{content:v.content,enableMarkdown:l,darkMode:s})})}),v.role==="ASSISTANT"&&v.interrupted&&x("div",{className:`cvz-mt-1 cvz-ml-1 cvz-text-[11px] cvz-italic ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,"data-cvz-interrupted":true,children:p||"Interrupted"}),v.role==="ASSISTANT"&&v.cards&&v.cards.length>0&&x("div",{className:"cvz-flex cvz-justify-start",children:x("div",{className:"cvz-max-w-[85%] cvz-w-full",children:x(Nh,{cards:v.cards,sponsoredLabel:c,darkMode:s})})})]},v.createdAt.toString())),t&&n&&!o.current&&x("div",{className:"cvz-flex cvz-justify-start",children:x("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-text-sm cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border-gray-700":"cvz-bg-white cvz-text-gray-800 cvz-border-gray-100"}`,children:n})}),t&&!n&&x("div",{className:"cvz-flex cvz-justify-start",children:x("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:i?x("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:["Calling ",i,"\u2026"]}):r?x("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:r}):x("div",{className:"cvz-flex cvz-space-x-1",children:[x("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"0ms"}}),x("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"150ms"}}),x("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"300ms"}})]})})}),x("div",{ref:a})]})},Dh=({value:e,onChange:t,onSubmit:n,isLoading:r,placeholder:i,darkMode:o,icons:a,accessory:l})=>x("form",{onSubmit:n,className:`cvz-p-4 cvz-border-t ${o?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:[x("div",{className:"cvz-flex cvz-items-center cvz-gap-2",children:[l,x("div",{className:"cvz-relative cvz-flex cvz-items-center cvz-flex-1",children:[x("input",{type:"text",value:e,onChange:s=>t(s.target.value),placeholder:i,className:`cvz-w-full cvz-border cvz-text-sm cvz-rounded-full cvz-pl-4 cvz-pr-12 cvz-py-3 cvz-focus:cvz-outline-none cvz-focus:cvz-ring-1 cvz-transition-all ${o?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100 cvz-placeholder-gray-400 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500":"cvz-bg-gray-50 cvz-border-gray-200 cvz-text-gray-900 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500"}`}),x("button",{type:"submit",disabled:!e.trim()||r,className:`cvz-absolute cvz-right-2 cvz-p-2 cvz-text-white cvz-rounded-full cvz-disabled:cvz-opacity-50 cvz-transition-colors cvz-shadow-sm ${o?"cvz-bg-blue-500 cvz-hover:cvz-bg-blue-600 cvz-disabled:cvz-hover:cvz-bg-blue-500":"cvz-bg-blue-600 cvz-hover:cvz-bg-blue-700 cvz-disabled:cvz-hover:cvz-bg-blue-600"}`,children:x(Ut,{custom:a?.send,fallback:x(Ih,{}),className:"cvz-w-5 cvz-h-5"})})]})]}),x("div",{className:"cvz-text-center cvz-mt-2",children:x("p",{className:`cvz-text-[10px] ${o?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:["Powered by ConverZen",x("span",{className:o?"cvz-text-gray-600":"cvz-text-gray-300",children:[" \xB7 ",Eh]})]})})]}),Ou=({config:e,core:t,headerAccessory:n,inputAccessory:r,inputNotice:i,footer:o})=>{let[a,l]=be(""),[s,u]=be(false),c=Ha(e.endUserLabels),p=An(null),f=async N=>{if(N?.preventDefault(),!a.trim()||t.isStreaming)return;let R=a;l(""),await t.sendMessage(R);},m=async()=>{window.confirm("Are you sure you want to clear your chat history?")&&await t.clearHistory();},d=Wa(e.style),v=$a(e.style),k=qa(e.style),y=Ka(e.style,t.isOpen),z=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="bottom-left")||typeof e.style.position=="object"&&e.style.position.bottom,S=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="top-right")||typeof e.style.position=="object"&&e.style.position.right;return x("div",{className:"cvz-fixed cvz-z-[9999] cvz-font-sans",style:d,children:[x("div",{className:`
          cvz-absolute cvz-rounded-2xl cvz-shadow-2xl cvz-flex cvz-flex-col cvz-overflow-hidden
          cvz-transition-all cvz-duration-300
          ${e.darkMode?"cvz-bg-gray-800":"cvz-bg-white"}
          ${z?"cvz-bottom-20":"cvz-top-20"}
          ${S?"cvz-right-0":"cvz-left-0"}
          ${z&&S?"cvz-origin-bottom-right":z&&!S?"cvz-origin-bottom-left":!z&&S?"cvz-origin-top-right":"cvz-origin-top-left"}
          ${t.isOpen?"cvz-opacity-100 cvz-scale-100 cvz-translate-y-0":"cvz-opacity-0 cvz-scale-95 cvz-translate-y-4 cvz-pointer-events-none"}
        `,style:{...v,borderColor:k,borderWidth:"1px",borderStyle:"solid"},children:[x(Ph,{title:e.headerMsg||"Support Chat",subtitle:e.subheaderMsg||"We typically reply in a few minutes",onClose:()=>t.close(),onClear:m,darkMode:e.darkMode,icons:e.icons,accessory:n,authControl:e.endUserLicensing?x("button",{onClick:()=>u(true),className:`cvz-text-xs cvz-font-medium cvz-px-2 cvz-py-1 cvz-rounded-md cvz-transition-colors cvz-whitespace-nowrap ${e.darkMode?"cvz-text-gray-200 hover:cvz-bg-gray-700/50":"cvz-text-white hover:cvz-bg-blue-600/50"}`,title:t.endUserAuth?Re(c.signedInAs,{email:t.endUserAuth.email}):c.signIn,children:t.endUserAuth?c.account:c.signIn}):void 0}),x("div",{ref:N=>t.setCaptchaContainer(N),className:`cvz-flex cvz-justify-center cvz-overflow-hidden cvz-transition-all cvz-duration-200 ${t.captchaPending?"cvz-max-h-32 cvz-py-2":"cvz-max-h-0 cvz-py-0"}`}),x(Rh,{messages:t.messages,isStreaming:t.isStreaming,streamingMessage:t.streamingMessage,thinkingMessage:t.thinkingMessage,activeToolCall:t.activeToolCall,isFinalizingRef:t.isFinalizingRef,messagesEndRef:p,enableMarkdown:e.enableMarkdown,darkMode:e.darkMode,icons:e.icons,sponsoredLabel:e.sponsoredLabel,interruptedLabel:e.voiceInterruptedLabel}),t.showAuthNudge&&x("div",{className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-justify-between cvz-gap-2 ${e.darkMode?"cvz-bg-amber-900/40 cvz-text-amber-200":"cvz-bg-amber-50 cvz-text-amber-800"}`,children:[x("span",{children:Ae(t.endUserAuth)?c.balanceUsedUp:c.limitReached}),x("button",{onClick:()=>u(true),className:"cvz-underline cvz-font-medium cvz-shrink-0",children:Ae(t.endUserAuth)?c.account:c.signIn})]}),i,x(Dh,{value:a,onChange:l,onSubmit:f,isLoading:t.isLoading||t.isStreaming,placeholder:e.promptPlaceholder||"Type a message...",darkMode:e.darkMode,icons:e.icons,accessory:r}),o,e.endUserLicensing&&x(Va,{open:s,onClose:()=>u(false),darkMode:e.darkMode,baseUrl:e.chatUrl||Ah,labels:c,locale:e.locale,endUserAuth:t.endUserAuth,login:t.loginEndUser,onSignOut:t.signOutEndUser,openAccountPage:e.endUserLicensing==="page"?t.openAccountPage:void 0,onHasTokens:t.dismissAuthNudge,savePendingCheckout:N=>Mn(e).savePendingCheckout(N),initialEmail:Nn()??void 0})]}),x("button",{onClick:()=>t.isOpen?t.close():t.open(),className:`
          cvz-flex cvz-items-center cvz-justify-center
          cvz-w-14 cvz-h-14 cvz-rounded-full cvz-shadow-lg cvz-transition-all cvz-duration-300
          ${t.isOpen?"cvz-rotate-90":"cvz-hover:cvz-scale-105"}
        `,style:{backgroundColor:y.backgroundColor},onMouseEnter:N=>{!t.isOpen&&e.style?.buttonColor?.hover&&(N.currentTarget.style.backgroundColor=e.style.buttonColor.hover);},onMouseLeave:N=>{t.isOpen||(N.currentTarget.style.backgroundColor=y.backgroundColor);},children:x("div",{className:"cvz-text-white",children:t.isOpen?x(Ut,{custom:e.icons?.close,fallback:x(Du,{}),className:"cvz-w-6 cvz-h-6"}):x(Ut,{custom:e.icons?.launcher,fallback:x(Ru,{}),className:"cvz-w-6 cvz-h-6"})})})]})};var Oh=({config:e})=>{let t=Ba(e);return x(Ou,{config:e,core:t})},Fu=Oh;var Uu=`*, ::before, ::after {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

::backdrop {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

/*
! tailwindcss v3.4.19 | MIT License | https://tailwindcss.com
*/

/*
1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)
2. Allow adding a border to an element by just adding a border-width. (https://github.com/tailwindcss/tailwindcss/pull/116)
*/

*,
::before,
::after {
  box-sizing: border-box;
  /* 1 */
  border-width: 0;
  /* 2 */
  border-style: solid;
  /* 2 */
  border-color: #e5e7eb;
  /* 2 */
}

::before,
::after {
  --tw-content: '';
}

/*
1. Use a consistent sensible line-height in all browsers.
2. Prevent adjustments of font size after orientation changes in iOS.
3. Use a more readable tab size.
4. Use the user's configured \`sans\` font-family by default.
5. Use the user's configured \`sans\` font-feature-settings by default.
6. Use the user's configured \`sans\` font-variation-settings by default.
7. Disable tap highlights on iOS
*/

html,
:host {
  line-height: 1.5;
  /* 1 */
  -webkit-text-size-adjust: 100%;
  /* 2 */
  -moz-tab-size: 4;
  /* 3 */
  -o-tab-size: 4;
     tab-size: 4;
  /* 3 */
  font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  /* 4 */
  font-feature-settings: normal;
  /* 5 */
  font-variation-settings: normal;
  /* 6 */
  -webkit-tap-highlight-color: transparent;
  /* 7 */
}

/*
1. Remove the margin in all browsers.
2. Inherit line-height from \`html\` so users can set them as a class directly on the \`html\` element.
*/

body {
  margin: 0;
  /* 1 */
  line-height: inherit;
  /* 2 */
}

/*
1. Add the correct height in Firefox.
2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)
3. Ensure horizontal rules are visible by default.
*/

hr {
  height: 0;
  /* 1 */
  color: inherit;
  /* 2 */
  border-top-width: 1px;
  /* 3 */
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
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  /* 1 */
  font-feature-settings: normal;
  /* 2 */
  font-variation-settings: normal;
  /* 3 */
  font-size: 1em;
  /* 4 */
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
  text-indent: 0;
  /* 1 */
  border-color: inherit;
  /* 2 */
  border-collapse: collapse;
  /* 3 */
}

/*
1. Change the font styles in all browsers.
2. Remove the margin in Firefox and Safari.
3. Remove default padding in all browsers.
*/

button,
input,
optgroup,
select,
textarea {
  font-family: inherit;
  /* 1 */
  font-feature-settings: inherit;
  /* 1 */
  font-variation-settings: inherit;
  /* 1 */
  font-size: 100%;
  /* 1 */
  font-weight: inherit;
  /* 1 */
  line-height: inherit;
  /* 1 */
  letter-spacing: inherit;
  /* 1 */
  color: inherit;
  /* 1 */
  margin: 0;
  /* 2 */
  padding: 0;
  /* 3 */
}

/*
Remove the inheritance of text transform in Edge and Firefox.
*/

button,
select {
  text-transform: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Remove default button styles.
*/

button,
input:where([type='button']),
input:where([type='reset']),
input:where([type='submit']) {
  -webkit-appearance: button;
  /* 1 */
  background-color: transparent;
  /* 2 */
  background-image: none;
  /* 2 */
}

/*
Use the modern Firefox focus style for all focusable elements.
*/

:-moz-focusring {
  outline: auto;
}

/*
Remove the additional \`:invalid\` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)
*/

:-moz-ui-invalid {
  box-shadow: none;
}

/*
Add the correct vertical alignment in Chrome and Firefox.
*/

progress {
  vertical-align: baseline;
}

/*
Correct the cursor style of increment and decrement buttons in Safari.
*/

::-webkit-inner-spin-button,
::-webkit-outer-spin-button {
  height: auto;
}

/*
1. Correct the odd appearance in Chrome and Safari.
2. Correct the outline style in Safari.
*/

[type='search'] {
  -webkit-appearance: textfield;
  /* 1 */
  outline-offset: -2px;
  /* 2 */
}

/*
Remove the inner padding in Chrome and Safari on macOS.
*/

::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Change font properties to \`inherit\` in Safari.
*/

::-webkit-file-upload-button {
  -webkit-appearance: button;
  /* 1 */
  font: inherit;
  /* 2 */
}

/*
Add the correct display in Chrome and Safari.
*/

summary {
  display: list-item;
}

/*
Removes the default spacing and border for appropriate elements.
*/

blockquote,
dl,
dd,
h1,
h2,
h3,
h4,
h5,
h6,
hr,
figure,
p,
pre {
  margin: 0;
}

fieldset {
  margin: 0;
  padding: 0;
}

legend {
  padding: 0;
}

ol,
ul,
menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

/*
Reset default styling for dialogs.
*/

dialog {
  padding: 0;
}

/*
Prevent resizing textareas horizontally by default.
*/

textarea {
  resize: vertical;
}

/*
1. Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)
2. Set the default placeholder color to the user's configured gray 400 color.
*/

input::-moz-placeholder, textarea::-moz-placeholder {
  opacity: 1;
  /* 1 */
  color: #9ca3af;
  /* 2 */
}

input::placeholder,
textarea::placeholder {
  opacity: 1;
  /* 1 */
  color: #9ca3af;
  /* 2 */
}

/*
Set the default cursor for buttons.
*/

button,
[role="button"] {
  cursor: pointer;
}

/*
Make sure disabled buttons don't get the pointer cursor.
*/

:disabled {
  cursor: default;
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
  display: block;
  /* 1 */
  vertical-align: middle;
  /* 2 */
}

/*
Constrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)
*/

img,
video {
  max-width: 100%;
  height: auto;
}

/* Make elements with the HTML hidden attribute stay hidden by default */

[hidden]:where(:not([hidden="until-found"])) {
  display: none;
}

.cvz-pointer-events-none {
  pointer-events: none;
}

.cvz-fixed {
  position: fixed;
}

.cvz-absolute {
  position: absolute;
}

.cvz-relative {
  position: relative;
}

.cvz-inset-0 {
  inset: 0px;
}

.cvz-bottom-20 {
  bottom: 5rem;
}

.cvz-left-0 {
  left: 0px;
}

.cvz-right-0 {
  right: 0px;
}

.cvz-right-2 {
  right: 0.5rem;
}

.cvz-top-0 {
  top: 0px;
}

.cvz-top-20 {
  top: 5rem;
}

.cvz-z-20 {
  z-index: 20;
}

.cvz-z-\\[9999\\] {
  z-index: 9999;
}

.cvz-mb-1 {
  margin-bottom: 0.25rem;
}

.cvz-mb-2 {
  margin-bottom: 0.5rem;
}

.cvz-ml-1 {
  margin-left: 0.25rem;
}

.cvz-ml-2 {
  margin-left: 0.5rem;
}

.cvz-mt-0\\.5 {
  margin-top: 0.125rem;
}

.cvz-mt-1 {
  margin-top: 0.25rem;
}

.cvz-mt-2 {
  margin-top: 0.5rem;
}

.cvz-mt-3 {
  margin-top: 0.75rem;
}

.cvz-mt-4 {
  margin-top: 1rem;
}

.cvz-flex {
  display: flex;
}

.cvz-h-11 {
  height: 2.75rem;
}

.cvz-h-12 {
  height: 3rem;
}

.cvz-h-14 {
  height: 3.5rem;
}

.cvz-h-2 {
  height: 0.5rem;
}

.cvz-h-2\\.5 {
  height: 0.625rem;
}

.cvz-h-5 {
  height: 1.25rem;
}

.cvz-h-6 {
  height: 1.5rem;
}

.cvz-h-full {
  height: 100%;
}

.cvz-max-h-0 {
  max-height: 0px;
}

.cvz-max-h-32 {
  max-height: 8rem;
}

.cvz-w-11 {
  width: 2.75rem;
}

.cvz-w-12 {
  width: 3rem;
}

.cvz-w-14 {
  width: 3.5rem;
}

.cvz-w-2 {
  width: 0.5rem;
}

.cvz-w-2\\.5 {
  width: 0.625rem;
}

.cvz-w-5 {
  width: 1.25rem;
}

.cvz-w-6 {
  width: 1.5rem;
}

.cvz-w-full {
  width: 100%;
}

.cvz-min-w-0 {
  min-width: 0px;
}

.cvz-max-w-\\[85\\%\\] {
  max-width: 85%;
}

.cvz-flex-1 {
  flex: 1 1 0%;
}

.cvz-flex-shrink-0 {
  flex-shrink: 0;
}

.cvz-shrink-0 {
  flex-shrink: 0;
}

.cvz-border-collapse {
  border-collapse: collapse;
}

.cvz-origin-bottom-left {
  transform-origin: bottom left;
}

.cvz-origin-bottom-right {
  transform-origin: bottom right;
}

.cvz-origin-top-left {
  transform-origin: top left;
}

.cvz-origin-top-right {
  transform-origin: top right;
}

.cvz-translate-y-0 {
  --tw-translate-y: 0px;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.cvz-translate-y-4 {
  --tw-translate-y: 1rem;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.cvz-rotate-90 {
  --tw-rotate: 90deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.cvz-scale-100 {
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.cvz-scale-95 {
  --tw-scale-x: .95;
  --tw-scale-y: .95;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

@keyframes cvz-bounce {
  0%, 100% {
    transform: translateY(-25%);
    animation-timing-function: cubic-bezier(0.8,0,1,1);
  }

  50% {
    transform: none;
    animation-timing-function: cubic-bezier(0,0,0.2,1);
  }
}

.cvz-animate-bounce {
  animation: cvz-bounce 1s infinite;
}

@keyframes cvz-ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

.cvz-animate-ping {
  animation: cvz-ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes cvz-pulse {
  50% {
    opacity: .5;
  }
}

.cvz-animate-pulse {
  animation: cvz-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.cvz-list-inside {
  list-style-position: inside;
}

.cvz-list-decimal {
  list-style-type: decimal;
}

.cvz-list-disc {
  list-style-type: disc;
}

.cvz-flex-col {
  flex-direction: column;
}

.cvz-items-start {
  align-items: flex-start;
}

.cvz-items-center {
  align-items: center;
}

.cvz-justify-start {
  justify-content: flex-start;
}

.cvz-justify-end {
  justify-content: flex-end;
}

.cvz-justify-center {
  justify-content: center;
}

.cvz-justify-between {
  justify-content: space-between;
}

.cvz-gap-1 {
  gap: 0.25rem;
}

.cvz-gap-2 {
  gap: 0.5rem;
}

.cvz-gap-3 {
  gap: 0.75rem;
}

.cvz-gap-4 {
  gap: 1rem;
}

.cvz-space-x-1 > :not([hidden]) ~ :not([hidden]) {
  --tw-space-x-reverse: 0;
  margin-right: calc(0.25rem * var(--tw-space-x-reverse));
  margin-left: calc(0.25rem * calc(1 - var(--tw-space-x-reverse)));
}

.cvz-space-y-1 > :not([hidden]) ~ :not([hidden]) {
  --tw-space-y-reverse: 0;
  margin-top: calc(0.25rem * calc(1 - var(--tw-space-y-reverse)));
  margin-bottom: calc(0.25rem * var(--tw-space-y-reverse));
}

.cvz-space-y-2 > :not([hidden]) ~ :not([hidden]) {
  --tw-space-y-reverse: 0;
  margin-top: calc(0.5rem * calc(1 - var(--tw-space-y-reverse)));
  margin-bottom: calc(0.5rem * var(--tw-space-y-reverse));
}

.cvz-space-y-4 > :not([hidden]) ~ :not([hidden]) {
  --tw-space-y-reverse: 0;
  margin-top: calc(1rem * calc(1 - var(--tw-space-y-reverse)));
  margin-bottom: calc(1rem * var(--tw-space-y-reverse));
}

.cvz-self-start {
  align-self: flex-start;
}

.cvz-overflow-hidden {
  overflow: hidden;
}

.cvz-overflow-x-auto {
  overflow-x: auto;
}

.cvz-overflow-y-auto {
  overflow-y: auto;
}

.cvz-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cvz-whitespace-nowrap {
  white-space: nowrap;
}

.cvz-rounded {
  border-radius: 0.25rem;
}

.cvz-rounded-2xl {
  border-radius: 1rem;
}

.cvz-rounded-full {
  border-radius: 9999px;
}

.cvz-rounded-lg {
  border-radius: 0.5rem;
}

.cvz-rounded-md {
  border-radius: 0.375rem;
}

.cvz-rounded-xl {
  border-radius: 0.75rem;
}

.cvz-rounded-bl-none {
  border-bottom-left-radius: 0px;
}

.cvz-rounded-br-none {
  border-bottom-right-radius: 0px;
}

.cvz-border {
  border-width: 1px;
}

.cvz-border-2 {
  border-width: 2px;
}

.cvz-border-b {
  border-bottom-width: 1px;
}

.cvz-border-l-4 {
  border-left-width: 4px;
}

.cvz-border-t {
  border-top-width: 1px;
}

.cvz-border-amber-200 {
  --tw-border-opacity: 1;
  border-color: rgb(253 230 138 / var(--tw-border-opacity, 1));
}

.cvz-border-blue-600 {
  --tw-border-opacity: 1;
  border-color: rgb(37 99 235 / var(--tw-border-opacity, 1));
}

.cvz-border-gray-100 {
  --tw-border-opacity: 1;
  border-color: rgb(243 244 246 / var(--tw-border-opacity, 1));
}

.cvz-border-gray-200 {
  --tw-border-opacity: 1;
  border-color: rgb(229 231 235 / var(--tw-border-opacity, 1));
}

.cvz-border-gray-300 {
  --tw-border-opacity: 1;
  border-color: rgb(209 213 219 / var(--tw-border-opacity, 1));
}

.cvz-border-gray-600 {
  --tw-border-opacity: 1;
  border-color: rgb(75 85 99 / var(--tw-border-opacity, 1));
}

.cvz-border-gray-700 {
  --tw-border-opacity: 1;
  border-color: rgb(55 65 81 / var(--tw-border-opacity, 1));
}

.cvz-border-gray-800 {
  --tw-border-opacity: 1;
  border-color: rgb(31 41 55 / var(--tw-border-opacity, 1));
}

.cvz-bg-amber-100 {
  --tw-bg-opacity: 1;
  background-color: rgb(254 243 199 / var(--tw-bg-opacity, 1));
}

.cvz-bg-amber-50 {
  --tw-bg-opacity: 1;
  background-color: rgb(255 251 235 / var(--tw-bg-opacity, 1));
}

.cvz-bg-amber-500\\/20 {
  background-color: rgb(245 158 11 / 0.2);
}

.cvz-bg-amber-900\\/40 {
  background-color: rgb(120 53 15 / 0.4);
}

.cvz-bg-blue-500 {
  --tw-bg-opacity: 1;
  background-color: rgb(59 130 246 / var(--tw-bg-opacity, 1));
}

.cvz-bg-blue-600 {
  --tw-bg-opacity: 1;
  background-color: rgb(37 99 235 / var(--tw-bg-opacity, 1));
}

.cvz-bg-gray-100 {
  --tw-bg-opacity: 1;
  background-color: rgb(243 244 246 / var(--tw-bg-opacity, 1));
}

.cvz-bg-gray-400 {
  --tw-bg-opacity: 1;
  background-color: rgb(156 163 175 / var(--tw-bg-opacity, 1));
}

.cvz-bg-gray-50 {
  --tw-bg-opacity: 1;
  background-color: rgb(249 250 251 / var(--tw-bg-opacity, 1));
}

.cvz-bg-gray-500 {
  --tw-bg-opacity: 1;
  background-color: rgb(107 114 128 / var(--tw-bg-opacity, 1));
}

.cvz-bg-gray-700 {
  --tw-bg-opacity: 1;
  background-color: rgb(55 65 81 / var(--tw-bg-opacity, 1));
}

.cvz-bg-gray-800 {
  --tw-bg-opacity: 1;
  background-color: rgb(31 41 55 / var(--tw-bg-opacity, 1));
}

.cvz-bg-gray-900 {
  --tw-bg-opacity: 1;
  background-color: rgb(17 24 39 / var(--tw-bg-opacity, 1));
}

.cvz-bg-green-400 {
  --tw-bg-opacity: 1;
  background-color: rgb(74 222 128 / var(--tw-bg-opacity, 1));
}

.cvz-bg-red-500\\/20 {
  background-color: rgb(239 68 68 / 0.2);
}

.cvz-bg-red-600 {
  --tw-bg-opacity: 1;
  background-color: rgb(220 38 38 / var(--tw-bg-opacity, 1));
}

.cvz-bg-white {
  --tw-bg-opacity: 1;
  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));
}

.cvz-bg-white\\/10 {
  background-color: rgb(255 255 255 / 0.1);
}

.cvz-bg-white\\/20 {
  background-color: rgb(255 255 255 / 0.2);
}

.cvz-bg-gradient-to-b {
  background-image: linear-gradient(to bottom, var(--tw-gradient-stops));
}

.cvz-from-blue-600 {
  --tw-gradient-from: #2563eb var(--tw-gradient-from-position);
  --tw-gradient-to: rgb(37 99 235 / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.cvz-from-gray-900 {
  --tw-gradient-from: #111827 var(--tw-gradient-from-position);
  --tw-gradient-to: rgb(17 24 39 / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.cvz-to-blue-500 {
  --tw-gradient-to: #3b82f6 var(--tw-gradient-to-position);
}

.cvz-to-gray-800 {
  --tw-gradient-to: #1f2937 var(--tw-gradient-to-position);
}

.cvz-object-cover {
  -o-object-fit: cover;
     object-fit: cover;
}

.cvz-p-1 {
  padding: 0.25rem;
}

.cvz-p-2 {
  padding: 0.5rem;
}

.cvz-p-3 {
  padding: 0.75rem;
}

.cvz-p-4 {
  padding: 1rem;
}

.cvz-p-5 {
  padding: 1.25rem;
}

.cvz-px-1 {
  padding-left: 0.25rem;
  padding-right: 0.25rem;
}

.cvz-px-2 {
  padding-left: 0.5rem;
  padding-right: 0.5rem;
}

.cvz-px-2\\.5 {
  padding-left: 0.625rem;
  padding-right: 0.625rem;
}

.cvz-px-3 {
  padding-left: 0.75rem;
  padding-right: 0.75rem;
}

.cvz-px-4 {
  padding-left: 1rem;
  padding-right: 1rem;
}

.cvz-py-0 {
  padding-top: 0px;
  padding-bottom: 0px;
}

.cvz-py-0\\.5 {
  padding-top: 0.125rem;
  padding-bottom: 0.125rem;
}

.cvz-py-1 {
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
}

.cvz-py-1\\.5 {
  padding-top: 0.375rem;
  padding-bottom: 0.375rem;
}

.cvz-py-2 {
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
}

.cvz-py-3 {
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.cvz-py-6 {
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
}

.cvz-pl-3 {
  padding-left: 0.75rem;
}

.cvz-pl-4 {
  padding-left: 1rem;
}

.cvz-pr-12 {
  padding-right: 3rem;
}

.cvz-pt-3 {
  padding-top: 0.75rem;
}

.cvz-text-left {
  text-align: left;
}

.cvz-text-center {
  text-align: center;
}

.cvz-font-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}

.cvz-font-sans {
  font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
}

.cvz-text-\\[10px\\] {
  font-size: 10px;
}

.cvz-text-\\[11px\\] {
  font-size: 11px;
}

.cvz-text-base {
  font-size: 1rem;
  line-height: 1.5rem;
}

.cvz-text-lg {
  font-size: 1.125rem;
  line-height: 1.75rem;
}

.cvz-text-sm {
  font-size: 0.875rem;
  line-height: 1.25rem;
}

.cvz-text-xl {
  font-size: 1.25rem;
  line-height: 1.75rem;
}

.cvz-text-xs {
  font-size: 0.75rem;
  line-height: 1rem;
}

.cvz-font-bold {
  font-weight: 700;
}

.cvz-font-medium {
  font-weight: 500;
}

.cvz-font-semibold {
  font-weight: 600;
}

.cvz-uppercase {
  text-transform: uppercase;
}

.cvz-italic {
  font-style: italic;
}

.cvz-leading-tight {
  line-height: 1.25;
}

.cvz-tracking-wide {
  letter-spacing: 0.025em;
}

.cvz-text-amber-200 {
  --tw-text-opacity: 1;
  color: rgb(253 230 138 / var(--tw-text-opacity, 1));
}

.cvz-text-amber-300 {
  --tw-text-opacity: 1;
  color: rgb(252 211 77 / var(--tw-text-opacity, 1));
}

.cvz-text-amber-700 {
  --tw-text-opacity: 1;
  color: rgb(180 83 9 / var(--tw-text-opacity, 1));
}

.cvz-text-amber-800 {
  --tw-text-opacity: 1;
  color: rgb(146 64 14 / var(--tw-text-opacity, 1));
}

.cvz-text-blue-100 {
  --tw-text-opacity: 1;
  color: rgb(219 234 254 / var(--tw-text-opacity, 1));
}

.cvz-text-blue-200 {
  --tw-text-opacity: 1;
  color: rgb(191 219 254 / var(--tw-text-opacity, 1));
}

.cvz-text-blue-400 {
  --tw-text-opacity: 1;
  color: rgb(96 165 250 / var(--tw-text-opacity, 1));
}

.cvz-text-blue-600 {
  --tw-text-opacity: 1;
  color: rgb(37 99 235 / var(--tw-text-opacity, 1));
}

.cvz-text-gray-100 {
  --tw-text-opacity: 1;
  color: rgb(243 244 246 / var(--tw-text-opacity, 1));
}

.cvz-text-gray-200 {
  --tw-text-opacity: 1;
  color: rgb(229 231 235 / var(--tw-text-opacity, 1));
}

.cvz-text-gray-300 {
  --tw-text-opacity: 1;
  color: rgb(209 213 219 / var(--tw-text-opacity, 1));
}

.cvz-text-gray-400 {
  --tw-text-opacity: 1;
  color: rgb(156 163 175 / var(--tw-text-opacity, 1));
}

.cvz-text-gray-500 {
  --tw-text-opacity: 1;
  color: rgb(107 114 128 / var(--tw-text-opacity, 1));
}

.cvz-text-gray-600 {
  --tw-text-opacity: 1;
  color: rgb(75 85 99 / var(--tw-text-opacity, 1));
}

.cvz-text-gray-700 {
  --tw-text-opacity: 1;
  color: rgb(55 65 81 / var(--tw-text-opacity, 1));
}

.cvz-text-gray-800 {
  --tw-text-opacity: 1;
  color: rgb(31 41 55 / var(--tw-text-opacity, 1));
}

.cvz-text-gray-900 {
  --tw-text-opacity: 1;
  color: rgb(17 24 39 / var(--tw-text-opacity, 1));
}

.cvz-text-red-100 {
  --tw-text-opacity: 1;
  color: rgb(254 226 226 / var(--tw-text-opacity, 1));
}

.cvz-text-red-500 {
  --tw-text-opacity: 1;
  color: rgb(239 68 68 / var(--tw-text-opacity, 1));
}

.cvz-text-white {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

.cvz-underline {
  text-decoration-line: underline;
}

.cvz-no-underline {
  text-decoration-line: none;
}

.cvz-placeholder-gray-400::-moz-placeholder {
  --tw-placeholder-opacity: 1;
  color: rgb(156 163 175 / var(--tw-placeholder-opacity, 1));
}

.cvz-placeholder-gray-400::placeholder {
  --tw-placeholder-opacity: 1;
  color: rgb(156 163 175 / var(--tw-placeholder-opacity, 1));
}

.cvz-opacity-0 {
  opacity: 0;
}

.cvz-opacity-100 {
  opacity: 1;
}

.cvz-opacity-75 {
  opacity: 0.75;
}

.cvz-shadow-2xl {
  --tw-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
  --tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}

.cvz-shadow-lg {
  --tw-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}

.cvz-shadow-md {
  --tw-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}

.cvz-shadow-sm {
  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}

.cvz-transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.cvz-transition-colors {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.cvz-duration-200 {
  transition-duration: 200ms;
}

.cvz-duration-300 {
  transition-duration: 300ms;
}

/* You can add widget-specific resets here since 
   Tailwind's 'base' might be too aggressive for a shadow root */

:host {
  all: initial;
  /* Reset inherited styles from the host site */
  font-family: sans-serif;
}

/* Custom scrollbar styles for light mode */

.cvz-scrollbar-light::-webkit-scrollbar {
  width: 8px;
}

.cvz-scrollbar-light::-webkit-scrollbar-track {
  background: #f3f4f6;
  /* gray-100 */
}

.cvz-scrollbar-light::-webkit-scrollbar-thumb {
  background: #d1d5db;
  /* gray-300 */
  border-radius: 4px;
}

.cvz-scrollbar-light::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
  /* gray-400 */
}

/* Custom scrollbar styles for dark mode */

.cvz-scrollbar-dark::-webkit-scrollbar {
  width: 8px;
}

.cvz-scrollbar-dark::-webkit-scrollbar-track {
  background: #111827;
  /* gray-900 */
}

.cvz-scrollbar-dark::-webkit-scrollbar-thumb {
  background: #374151;
  /* gray-700 */
  border-radius: 4px;
}

.cvz-scrollbar-dark::-webkit-scrollbar-thumb:hover {
  background: #4b5563;
  /* gray-600 */
}

/* Firefox scrollbar styles */

.cvz-scrollbar-light {
  scrollbar-width: thin;
  scrollbar-color: #d1d5db #f3f4f6;
}

.cvz-scrollbar-dark {
  scrollbar-width: thin;
  scrollbar-color: #374151 #111827;
}

.hover\\:cvz-bg-amber-200:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(253 230 138 / var(--tw-bg-opacity, 1));
}

.hover\\:cvz-bg-amber-500\\/30:hover {
  background-color: rgb(245 158 11 / 0.3);
}

.hover\\:cvz-bg-blue-600\\/50:hover {
  background-color: rgb(37 99 235 / 0.5);
}

.hover\\:cvz-bg-blue-700:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(29 78 216 / var(--tw-bg-opacity, 1));
}

.hover\\:cvz-bg-gray-100:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(243 244 246 / var(--tw-bg-opacity, 1));
}

.hover\\:cvz-bg-gray-200:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(229 231 235 / var(--tw-bg-opacity, 1));
}

.hover\\:cvz-bg-gray-50:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(249 250 251 / var(--tw-bg-opacity, 1));
}

.hover\\:cvz-bg-gray-600:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(75 85 99 / var(--tw-bg-opacity, 1));
}

.hover\\:cvz-bg-gray-700:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(55 65 81 / var(--tw-bg-opacity, 1));
}

.hover\\:cvz-bg-gray-700\\/50:hover {
  background-color: rgb(55 65 81 / 0.5);
}

.hover\\:cvz-bg-red-700:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(185 28 28 / var(--tw-bg-opacity, 1));
}

.hover\\:cvz-text-gray-700:hover {
  --tw-text-opacity: 1;
  color: rgb(55 65 81 / var(--tw-text-opacity, 1));
}

.hover\\:cvz-text-white:hover {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

.disabled\\:cvz-cursor-not-allowed:disabled {
  cursor: not-allowed;
}

.disabled\\:cvz-opacity-50:disabled {
  opacity: 0.5;
}
`;if(H){H.debounceRendering;H.debounceRendering=t=>{requestAnimationFrame(t);};}function Bu(e,t,n="cvz-widget-host"){let r=document.createElement("div");r.id=n,document.body.appendChild(r);let i=r.attachShadow({mode:"open"}),o=document.createElement("style");o.textContent=Uu,i.appendChild(o);let a=document.createElement("div");return a.id="cvz-root",i.appendChild(a),Jt(Fe(t,{config:e}),a),{hostElement:r,root:a}}var Co=class{hostElement=null;root=null;buildId="68a02b0-2027-01-01T16:27:50.021Z";init(t){if(this.hostElement){console.warn("cvzWidget is already initialized.");return}console.log("init: Initializing cvzWidget...",this.buildId),{hostElement:this.hostElement,root:this.root}=Bu(t,Fu);}addCards(t){let n=Ua();if(!n){console.warn("addCards: cvzWidget is not initialized.");return}n.addCards(t);}hide(){if(!this.hostElement){console.warn("hide: cvzWidget is not initialized.");return}this.root&&(Jt(null,this.root),this.root=null),this.hostElement&&(this.hostElement.remove(),this.hostElement=null);}},Hu=new Co;typeof window<"u"&&(window.cvzWidget=Hu);var jS=Hu;exports.default=jS;exports.mountApp=Bu;Object.defineProperty(exports,'__esModule',{value:true});return exports;})({});