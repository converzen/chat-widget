(function(exports){'use strict';var Mu=Object.create;var vr=Object.defineProperty;var Ru=Object.getOwnPropertyDescriptor;var Nu=Object.getOwnPropertyNames;var Du=Object.getPrototypeOf,Ou=Object.prototype.hasOwnProperty;var Vt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},ko=(e,t)=>{for(var n in t)vr(e,n,{get:t[n],enumerable:true});},Fu=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Nu(t))!Ou.call(e,i)&&i!==n&&vr(e,i,{get:()=>t[i],enumerable:!(r=Ru(t,i))||r.enumerable});return e};var _o=(e,t,n)=>(n=e!=null?Mu(Du(e)):{},Fu(vr(n,"default",{value:e,enumerable:true}),e));var Ja=Vt((_v,Ga)=>{"use strict";var qa=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,Wc=/\n/g,$c=/^\s*/,qc=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,Kc=/^:\s*/,Yc=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,Xc=/^[;\s]*/,Gc=/^\s+|\s+$/g,Jc=`
`,Ka="/",Ya="*",ft="",Qc="comment",Zc="declaration";function ep(e,t){if(typeof e!="string")throw new TypeError("First argument must be a string");if(!e)return [];t=t||{};var n=1,r=1;function i(h){var v=h.match(Wc);v&&(n+=v.length);var _=h.lastIndexOf(Jc);r=~_?h.length-_:r+h.length;}function o(){var h={line:n,column:r};return function(v){return v.position=new a(h),u(),v}}function a(h){this.start=h,this.end={line:n,column:r},this.source=t.source;}a.prototype.content=e;function l(h){var v=new Error(t.source+":"+n+":"+r+": "+h);if(v.reason=h,v.filename=t.source,v.line=n,v.column=r,v.source=e,!t.silent)throw v}function s(h){var v=h.exec(e);if(v){var _=v[0];return i(_),e=e.slice(_.length),v}}function u(){s($c);}function p(h){var v;for(h=h||[];v=c();)v!==!1&&h.push(v);return h}function c(){var h=o();if(!(Ka!=e.charAt(0)||Ya!=e.charAt(1))){for(var v=2;ft!=e.charAt(v)&&(Ya!=e.charAt(v)||Ka!=e.charAt(v+1));)++v;if(v+=2,ft===e.charAt(v-1))return l("End of comment missing");var _=e.slice(2,v-2);return r+=2,i(_),e=e.slice(v),r+=2,h({type:Qc,comment:_})}}function f(){var h=o(),v=s(qc);if(v){if(c(),!s(Kc))return l("property missing ':'");var _=s(Yc),y=h({type:Zc,property:Xa(v[0].replace(qa,ft)),value:_?Xa(_[0].replace(qa,ft)):ft});return s(Xc),y}}function m(){var h=[];p(h);for(var v;v=f();)v!==!1&&(h.push(v),p(h));return h}return u(),m()}function Xa(e){return e?e.replace(Gc,ft):ft}Ga.exports=ep;});var Qa=Vt(Qt=>{"use strict";var tp=Qt&&Qt.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(Qt,"__esModule",{value:!0});Qt.default=rp;var np=tp(Ja());function rp(e,t){let n=null;if(!e||typeof e!="string")return n;let r=(0,np.default)(e),i=typeof t=="function";return r.forEach(o=>{if(o.type!=="declaration")return;let{property:a,value:l}=o;i?t(a,l,o):l&&(n=n||{},n[a]=l);}),n}});var el=Vt(Un=>{"use strict";Object.defineProperty(Un,"__esModule",{value:!0});Un.camelCase=void 0;var ip=/^--[a-zA-Z0-9_-]+$/,op=/-([a-z])/g,ap=/^[^-]+$/,lp=/^-(webkit|moz|ms|o|khtml)-/,sp=/^-(ms)-/,up=function(e){return !e||ap.test(e)||ip.test(e)},cp=function(e,t){return t.toUpperCase()},Za=function(e,t){return "".concat(t,"-")},pp=function(e,t){return t===void 0&&(t={}),up(e)?e:(e=e.toLowerCase(),t.reactCompat?e=e.replace(sp,Za):e=e.replace(lp,Za),e.replace(op,cp))};Un.camelCase=pp;});var nl=Vt((Gr,tl)=>{"use strict";var fp=Gr&&Gr.__importDefault||function(e){return e&&e.__esModule?e:{default:e}},mp=fp(Qa()),dp=el();function Xr(e,t){var n={};return !e||typeof e!="string"||(0,mp.default)(e,function(r,i){r&&i&&(n[(0,dp.camelCase)(r,t)]=i);}),n}Xr.default=Xr;tl.exports=Xr;});var Es=Vt((Zk,Cs)=>{"use strict";var ur=Object.prototype.hasOwnProperty,Ss=Object.prototype.toString,bs=Object.defineProperty,xs=Object.getOwnPropertyDescriptor,ws=function(t){return typeof Array.isArray=="function"?Array.isArray(t):Ss.call(t)==="[object Array]"},ks=function(t){if(!t||Ss.call(t)!=="[object Object]")return !1;var n=ur.call(t,"constructor"),r=t.constructor&&t.constructor.prototype&&ur.call(t.constructor.prototype,"isPrototypeOf");if(t.constructor&&!n&&!r)return !1;var i;for(i in t);return typeof i>"u"||ur.call(t,i)},_s=function(t,n){bs&&n.name==="__proto__"?bs(t,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):t[n.name]=n.newValue;},zs=function(t,n){if(n==="__proto__")if(ur.call(t,n)){if(xs)return xs(t,n).value}else return;return t[n]};Cs.exports=function e(){var t,n,r,i,o,a,l=arguments[0],s=1,u=arguments.length,p=!1;for(typeof l=="boolean"&&(p=l,l=arguments[1]||{},s=2),(l==null||typeof l!="object"&&typeof l!="function")&&(l={});s<u;++s)if(t=arguments[s],t!=null)for(n in t)r=zs(l,n),i=zs(t,n),l!==i&&(p&&i&&(ks(i)||(o=ws(i)))?(o?(o=!1,a=r&&ws(r)?r:[]):a=r&&ks(r)?r:{},_s(l,{name:n,newValue:e(p,a,i)})):typeof i<"u"&&_s(l,{name:n,newValue:i}));return l};});var wn,B,Ao,Je,zo,Io,To,yr,gn,Wt,Po,wr,br,xr,yn={},bn=[],Hu=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,$t=Array.isArray;function Ve(e,t){for(var n in t)e[n]=t[n];return e}function kr(e){e&&e.parentNode&&e.parentNode.removeChild(e);}function Fe(e,t,n){var r,i,o,a={};for(o in t)o=="key"?r=t[o]:o=="ref"?i=t[o]:a[o]=t[o];if(arguments.length>2&&(a.children=arguments.length>3?wn.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)a[o]===void 0&&(a[o]=e.defaultProps[o]);return vn(e,a,r,i,null)}function vn(e,t,n,r,i){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Ao,__i:-1,__u:0};return i==null&&B.vnode!=null&&B.vnode(o),o}function Se(e){return e.children}function Me(e,t){this.props=e,this.context=t;}function ut(e,t){if(t==null)return e.__?ut(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ut(e):null}function ju(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],i=[],o=Ve({},t);o.__v=t.__v+1,B.vnode&&B.vnode(o),_r(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??ut(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,Do(r,o,i),t.__e=t.__=null,o.__e!=n&&Lo(o);}}function Lo(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Lo(e)}function So(e){(!e.__d&&(e.__d=true)&&Je.push(e)&&!xn.__r++||zo!=B.debounceRendering)&&((zo=B.debounceRendering)||Io)(xn);}function xn(){try{for(var e,t=1;Je.length;)Je.length>t&&Je.sort(To),e=Je.shift(),t=Je.length,ju(e);}finally{Je.length=xn.__r=0;}}function Mo(e,t,n,r,i,o,a,l,s,u,p){var c,f,m,h,v,_,y=r&&r.__k||bn,S=t.length;for(s=Vu(n,t,y,s,S),c=0;c<S;c++)(m=n.__k[c])!=null&&(f=m.__i!=-1&&y[m.__i]||yn,m.__i=c,_=_r(e,m,f,i,o,a,l,s,u,p),h=m.__e,m.ref&&f.ref!=m.ref&&(f.ref&&zr(f.ref,null,m),p.push(m.ref,m.__c||h,m)),v==null&&h!=null&&(v=h),4&m.__u?(s=Ro(m,s,e),f.__e&&(f.__e=null)):typeof m.type=="function"&&_!==void 0?s=_:h&&(s=h.nextSibling),m.__u&=-7);return n.__e=v,s}function Vu(e,t,n,r,i){var o,a,l,s,u,p=n.length,c=p,f=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=vn(null,a,null,null,null):$t(a)?a=e.__k[o]=vn(Se,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=vn(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,s=o+f,a.__=e,a.__b=e.__b+1,l=null,(u=a.__i=Wu(a,n,s,c))!=-1&&(c--,(l=n[u])&&(l.__u|=2)),l==null||l.__v==null?(u==-1&&(i>p?f--:i<p&&f++),typeof a.type!="function"&&(a.__u|=4)):u!=s&&(u==s-1?f--:u==s+1?f++:(u>s?f--:f++,a.__u|=4))):e.__k[o]=null;if(c)for(o=0;o<p;o++)(l=n[o])!=null&&(2&l.__u)==0&&(l.__e==r&&(r=ut(l)),Fo(l,l));return r}function Ro(e,t,n){var r,i;if(typeof e.type=="function"){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=Ro(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=ut(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function qt(e,t){return t=t||[],e==null||typeof e=="boolean"||($t(e)?e.some(function(n){qt(n,t);}):t.push(e)),t}function Wu(e,t,n,r){var i,o,a,l=e.key,s=e.type,u=t[n],p=u!=null&&(2&u.__u)==0;if(u===null&&l==null||p&&l==u.key&&s==u.type)return n;if(r>(p?1:0)){for(i=n-1,o=n+1;i>=0||o<t.length;)if((u=t[a=i>=0?i--:o++])!=null&&(2&u.__u)==0&&l==u.key&&s==u.type)return a}return  -1}function Co(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Hu.test(t)?n:n+"px";}function hn(e,t,n,r,i){var o,a;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else {if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Co(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||Co(e.style,t,n[t]);}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Po,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[Wt]=r[Wt]:(n[Wt]=wr,e.addEventListener(t,o?xr:br,o)):e.removeEventListener(t,o?xr:br,o);else {if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===false&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n));}}function Eo(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[gn]==null)t[gn]=wr++;else if(t[gn]<n[Wt])return;return n(B.event?B.event(t):t)}}}function _r(e,t,n,r,i,o,a,l,s,u){var p,c,f,m,h,v,_,y,S,z,P,M,k,j,$,W,w=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(s=!!(32&n.__u),o=[l=t.__e=n.__e]),(p=B.__b)&&p(t);e:if(typeof w=="function"){c=a.length;try{if(S=t.props,z=w.prototype&&w.prototype.render,P=(p=w.contextType)&&r[p.__c],M=p?P?P.props.value:p.__:r,n.__c?y=(f=t.__c=n.__c).__=f.__E:(z?t.__c=f=new w(S,M):(t.__c=f=new Me(S,M),f.constructor=w,f.render=qu),P&&P.sub(f),f.state||(f.state={}),f.__n=r,m=f.__d=!0,f.__h=[],f._sb=[]),z&&f.__s==null&&(f.__s=f.state),z&&w.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=Ve({},f.__s)),Ve(f.__s,w.getDerivedStateFromProps(S,f.__s))),h=f.props,v=f.state,f.__v=t,m)z&&w.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),z&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else {if(z&&w.getDerivedStateFromProps==null&&S!==h&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(S,M),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(S,f.__s,M)===!1){t.__v!=n.__v&&(f.props=S,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(Q){Q&&(Q.__=t);}),bn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&a.push(f),l=ut(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(S,f.__s,M),z&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(h,v,_);});}if(f.context=M,f.props=S,f.__P=e,f.__e=!1,k=B.__r,j=0,z)f.state=f.__s,f.__d=!1,k&&k(t),p=f.render(f.props,f.state,f.context),bn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,k&&k(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++j<25);f.state=f.__s,f.getChildContext!=null&&(r=Ve(Ve({},r),f.getChildContext())),z&&!m&&f.getSnapshotBeforeUpdate!=null&&(_=f.getSnapshotBeforeUpdate(h,v)),$=p!=null&&p.type===Se&&p.key==null?Oo(p.props.children):p,l=Mo(e,$t($)?$:[$],t,n,r,i,o,a,l,s,u),f.base=t.__e,t.__u&=-161,f.__h.length&&a.push(f),y&&(f.__E=f.__=null);}catch(Q){if(a.length=c,t.__v=null,s||o!=null){if(Q.then){for(t.__u|=s?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;o!=null&&(o[o.indexOf(l)]=null),t.__e=l;}else if(o!=null)for(W=o.length;W--;)kr(o[W]);}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),Q.then||No(t),B.__e(Q,t,n);}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=$u(n.__e,t,n,r,i,o,a,s,u);return (p=B.diffed)&&p(t),128&t.__u?void 0:l}function No(e){e&&(e.__c&&(e.__c.__e=true),e.__k&&e.__k.some(No));}function Do(e,t,n){for(var r=0;r<n.length;r++)zr(n[r],n[++r],n[++r]);B.__c&&B.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i);});}catch(o){B.__e(o,i.__v);}});}function Oo(e){return typeof e!="object"||e==null||e.__b>0?e:$t(e)?e.map(Oo):e.constructor!==void 0?null:Ve({},e)}function $u(e,t,n,r,i,o,a,l,s){var u,p,c,f,m,h,v,_=n.props||yn,y=t.props,S=t.type;if(S=="svg"?i="http://www.w3.org/2000/svg":S=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(u=0;u<o.length;u++)if((m=o[u])&&"setAttribute"in m==!!S&&(S?m.localName==S:m.nodeType==3)){e=m,o[u]=null;break}}if(e==null){if(S==null)return document.createTextNode(y);e=document.createElementNS(i,S,y.is&&y),l&&(B.__m&&B.__m(t,o),l=false),o=null;}if(S==null)_===y||l&&e.data==y||(e.data=y);else {if(o=S=="textarea"&&y.defaultValue!=null?null:o&&wn.call(e.childNodes),!l&&o!=null)for(_={},u=0;u<e.attributes.length;u++)_[(m=e.attributes[u]).name]=m.value;for(u in _)m=_[u],u=="dangerouslySetInnerHTML"?c=m:u=="children"||u in y||u=="value"&&"defaultValue"in y||u=="checked"&&"defaultChecked"in y||hn(e,u,null,m,i);for(u in y)m=y[u],u=="children"?f=m:u=="dangerouslySetInnerHTML"?p=m:u=="value"?h=m:u=="checked"?v=m:l&&typeof m!="function"||_[u]===m||hn(e,u,m,_[u],i);if(p)l||c&&(p.__html==c.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(c&&(e.innerHTML=""),Mo(t.type=="template"?e.content:e,$t(f)?f:[f],t,n,r,S=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:n.__k&&ut(n,0),l,s),o!=null)for(u=o.length;u--;)kr(o[u]);l&&S!="textarea"||(u="value",S=="progress"&&h==null?e.removeAttribute("value"):h!=null&&(h!==e[u]||S=="progress"&&!h||S=="option"&&h!=_[u])&&hn(e,u,h,_[u],i),u="checked",v!=null&&v!=e[u]&&hn(e,u,v,_[u],i));}return e}function zr(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t));}else e.current=t;}catch(i){B.__e(i,n);}}function Fo(e,t,n){var r,i;if(B.unmount&&B.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||zr(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount();}catch(o){B.__e(o,t);}r.base=r.__P=r.__n=null;}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&Fo(r[i],t,n||typeof e.type!="function");n||kr(e.__e),e.__c=e.__=e.__e=void 0;}function qu(e,t,n){return this.constructor(e,n)}function Kt(e,t,n){var r,i,o,a;t==document&&(t=document.documentElement),B.__&&B.__(e,t),i=(r="undefined"=="function")?null:t.__k,o=[],a=[],_r(t,e=(t).__k=Fe(Se,null,[e]),i||yn,yn,t.namespaceURI,i?null:t.firstChild?wn.call(t.childNodes):null,o,i?i.__e:t.firstChild,r,a),Do(o,e,a),e.props.children=null;}wn=bn.slice,B={__e:function(e,t,n,r){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),a=i.__d),a)return i.__E=i}catch(l){e=l;}throw e}},Ao=0,Me.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Ve({},this.state),typeof e=="function"&&(e=e(Ve({},n),this.props)),e&&Ve(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),So(this));},Me.prototype.forceUpdate=function(e){this.__v&&(this.__e=true,e&&this.__h.push(e),So(this));},Me.prototype.render=Se,Je=[],Io=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,To=function(e,t){return e.__v.__b-t.__v.__b},xn.__r=0,yr=Math.random().toString(8),gn="__d"+yr,Wt="__a"+yr,Po=/(PointerCapture)$|Capture$/i,wr=0,br=Eo(false),xr=Eo(true);var Ct,ie,Sr,Uo,_n=0,Ko=[],le=B,Bo=le.__b,Ho=le.__r,jo=le.diffed,Vo=le.__c,Wo=le.unmount,$o=le.__;function zn(e,t){le.__h&&le.__h(ie,e,_n||t),_n=0;var n=ie.__H||(ie.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function ge(e){return _n=1,Yo(Go,e)}function Yo(e,t,n){var r=zn(Ct++,2);if(r.t=e,!r.__c&&(r.__=[Go(void 0,t),function(l){var s=r.__N?r.__N[0]:r.__[0],u=r.t(s,l);s!==u&&(r.__N=[u,r.__[1]],r.__c.setState({}));}],r.__c=ie,!ie.__f)){var i=function(l,s,u){if(!r.__c.__H)return  true;var p=false,c=r.__c.props!==l;if(r.__c.__H.__.some(function(m){if(m.__N){p=true;var h=m.__[0];m.__=m.__N,m.__N=void 0,h!==m.__[0]&&(c=true);}}),o){var f=o.call(this,l,s,u);return p?f||c:f}return !p||c};ie.__f=true;var o=ie.shouldComponentUpdate,a=ie.componentWillUpdate;ie.componentWillUpdate=function(l,s,u){if(this.__e){var p=o;o=void 0,i(l,s,u),o=p;}a&&a.call(this,l,s,u);},ie.shouldComponentUpdate=i;}return r.__N||r.__}function Re(e,t){var n=zn(Ct++,3);!le.__s&&Er(n.__H,t)&&(n.__=e,n.u=t,ie.__H.__h.push(n));}function Xo(e,t){var n=zn(Ct++,4);!le.__s&&Er(n.__H,t)&&(n.__=e,n.u=t,ie.__h.push(n));}function Sn(e){return _n=5,Cn(function(){return {current:e}},[])}function Cn(e,t){var n=zn(Ct++,7);return Er(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Ku(){for(var e;e=Ko.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(kn),t.__h.some(Cr),t.__h=[];}catch(n){t.__h=[],le.__e(n,e.__v);}}}le.__b=function(e){ie=null,Bo&&Bo(e);},le.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),$o&&$o(e,t);},le.__r=function(e){Ho&&Ho(e),Ct=0;var t=(ie=e.__c).__H;t&&(Sr===ie?(t.__h=[],ie.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})):(t.__h.some(kn),t.__h.some(Cr),t.__h=[],Ct=0)),Sr=ie;},le.diffed=function(e){jo&&jo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Ko.push(t)!==1&&Uo===le.requestAnimationFrame||((Uo=le.requestAnimationFrame)||Yu)(Ku)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0);})),Sr=ie=null;},le.__c=function(e,t){t.some(function(n){try{n.__h.some(kn),n.__h=n.__h.filter(function(r){return !r.__||Cr(r)});}catch(r){t.some(function(i){i.__h&&(i.__h=[]);}),t=[],le.__e(r,n.__v);}}),Vo&&Vo(e,t);},le.unmount=function(e){Wo&&Wo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{kn(r);}catch(i){t=i;}}),n.__H=void 0,t&&le.__e(t,n.__v));};var qo=typeof requestAnimationFrame=="function";function Yu(e){var t,n=function(){clearTimeout(r),qo&&cancelAnimationFrame(t),setTimeout(e);},r=setTimeout(n,35);qo&&(t=requestAnimationFrame(n));}function kn(e){var t=ie,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),ie=t;}function Cr(e){var t=ie;e.__c=e.__(),ie=t;}function Er(e,t){return !e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Go(e,t){return typeof t=="function"?t(e):t}function Ju(e,t){for(var n in t)e[n]=t[n];return e}function Jo(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return  true;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return  true;return  false}function aa(e,t){var n=t(),r=ge({t:{__:n,u:t}}),i=r[0].t,o=r[1];return Xo(function(){i.__=n,i.u=t,Ar(i)&&o({t:i});},[e,n,t]),Re(function(){return Ar(i)&&o({t:i}),e(function(){Ar(i)&&o({t:i});})},[e]),n}function Ar(e){try{return !((t=e.__)===(n=e.u())&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return  true}var t,n;}function Qo(e,t){this.props=e,this.context=t;}(Qo.prototype=new Me).isPureReactComponent=true,Qo.prototype.shouldComponentUpdate=function(e,t){return Jo(this.props,e)||Jo(this.state,t)};var Zo=B.__b;B.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Zo&&Zo(e);};var Qu=B.__e;B.__e=function(e,t,n,r){if(e.then){for(var i,o=t;o=o.__;)if((i=o.__c)&&i.__c)return t.__e==null&&(t.__e=n.__e,t.__k=n.__k||[]),i.__c(e,t)}Qu(e,t,n,r);};var ea=B.unmount;function la(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c();}),e.__c.__H=null),(e=Ju({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=true,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return la(r,t,n)})),e}function sa(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return sa(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=true,e.__c.__P=n)),e}function Ir(){this.__u=0,this.o=null,this.__b=null;}function ua(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function En(){this.i=null,this.l=null;}B.unmount=function(e){var t=e.__c;t&&(t.__z=true),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),ea&&ea(e);},(Ir.prototype=new Me).__c=function(e,t){var n=t.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var i=ua(r.__v),o=false,a=function(){o||r.__z||(o=true,n.__R=null,i?i(s):s());};n.__R=a;var l=n.__P;n.__P=null;var s=function(){if(!--r.__u){if(r.state.__a){var u=r.state.__a;r.__v.__k[0]=sa(u,u.__c.__P,u.__c.__O);}var p;for(r.setState({__a:r.__b=null});p=r.o.pop();)p.__P=l,p.forceUpdate();}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(a,a);},Ir.prototype.componentWillUnmount=function(){this.o=[];},Ir.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=la(this.__b,n,r.__O=r.__P);}this.__b=null;}var i=t.__a&&Fe(Se,null,e.fallback);return i&&(i.__u&=-33),[Fe(Se,null,t.__a?null:e.children),i]};var ta=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2];}};(En.prototype=new Me).__a=function(e){var t=this,n=ua(t.__v),r=t.l.get(e);return r[0]++,function(i){var o=function(){t.props.revealOrder?(r.push(i),ta(t,e,r)):i();};n?n(o):o();}},En.prototype.render=function(e){this.i=null,this.l=new Map;var t=qt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},En.prototype.componentDidUpdate=En.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){ta(e,n,t);});};var Zu=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,ec=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,tc=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,nc=/[A-Z0-9]/g,rc=typeof document<"u",ic=function(e){return (typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Me.prototype.isReactComponent=true,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Me.prototype,e,{configurable:true,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:true,writable:true,value:t});}});});var na=B.event;B.event=function(e){return na&&(e=na(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var oc={configurable:true,get:function(){return this.class}},ra=B.vnode;B.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,i={},o=r.indexOf("-")==-1;for(var a in n){var l=n[a];if(!(a==="value"&&"defaultValue"in n&&l==null||rc&&a==="children"&&r==="noscript"||a==="class"||a==="className")){var s=a.toLowerCase();a==="defaultValue"&&"value"in n&&n.value==null?a="value":a==="download"&&l===true?l="":s==="translate"&&l==="no"?l=false:s[0]==="o"&&s[1]==="n"?s==="ondoubleclick"?a="ondblclick":s!=="onchange"||r!=="input"&&r!=="textarea"||ic(n.type)?s==="onfocus"?a="onfocusin":s==="onblur"?a="onfocusout":tc.test(a)&&(a=s):s=a="oninput":o&&ec.test(a)?a=a.replace(nc,"-$&").toLowerCase():l===null&&(l=void 0),s==="oninput"&&i[a=s]&&(a="oninputCapture"),i[a]=l;}}r=="select"&&(i.multiple&&Array.isArray(i.value)&&(i.value=qt(n.children).forEach(function(u){u.props.selected=i.value.indexOf(u.props.value)!=-1;})),i.defaultValue!=null&&(i.value=qt(n.children).forEach(function(u){u.props.selected=i.multiple?i.defaultValue.indexOf(u.props.value)!=-1:i.defaultValue==u.props.value;}))),n.class&&!n.className?(i.class=n.class,Object.defineProperty(i,"className",oc)):n.className&&(i.class=i.className=n.className),t.props=i;})(e),e.$$typeof=Zu,ra&&ra(e);};var ia=B.__r;B.__r=function(e){ia&&ia(e),e.__c;};var oa=B.diffed;B.diffed=function(e){oa&&oa(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value);};async function*ac(e){let t=new TextDecoder,n="",r=0;try{for(;;){let{done:i,value:o}=await e.read();if(i){if(n.trim()){let l=lc(n);for(let s of l)r+=1,yield s;}break}n+=t.decode(o,{stream:!0});let a=n.split(`
`);n=a.pop()||"";for(let l of a)if(l.startsWith("data: ")){let s=l.slice(6).trim();if(s)try{let u=JSON.parse(s);r+=1,yield u;}catch(u){console.error("Failed to parse SSE data:",s,u);}}}}finally{e.releaseLock(),console.log(`parseSSEStream: yielded ${r} events`);}}function lc(e){let t=[],n=e.split(`
`);for(let r of n)if(r.startsWith("data: ")){let i=r.slice(6).trim();if(i)try{t.push(JSON.parse(i));}catch(o){console.error("Failed to parse SSE data:",i,o);}}return t}async function*pa(e){let{baseUrl:t,message:n,sessionId:r,persona:i,authToken:o,authType:a,maxTokens:l,clientId:s,extraContext:u,abortSignal:p}=e,c={"Content-Type":"application/json",Accept:"text/event-stream"};s&&(c["X-Client-Id"]=s),a==="apiKey"?c["X-API-Key"]=o:c.Authorization=`Bearer ${o}`;let f={message:n};!r&&a==="apiKey"&&i&&(f.persona=typeof i=="string"?{alias:i}:i),r&&(f.session=r),l&&(f.max_tokens=l),u&&Object.assign(f,u);let m;r?m="/api/chat/continuation/stream":m="/api/chat/completion/stream";let h=await fetch(`${t}${m}`,{method:"POST",headers:c,body:JSON.stringify(f),signal:p});if(!h.ok){let _=`HTTP ${h.status}: ${h.statusText}`;try{console.error(`error from completion: ${h.status} : ${h.statusText}`),_=(await h.json()).message||_;}catch{}yield {type:"error",message:`${h.status} ${_}`};return}if(!h.body){yield {type:"error",message:"No response body received"};return}let v=h.body.getReader();yield*ac(v);}var Lr="cvz_client_id",Et="cvz_client_id_v2",Yt="cvz_client_id_captcha_gated",ma="cvz_client_id_last_forced_reissue",da="issue_client_id";var sc=["invalid client_id","client_id does not belong to this account"];function uc(e){return typeof e=="object"&&e!==null&&"provider"in e&&"site_key"in e}function It(e){try{return localStorage.getItem(e)}catch{return null}}function Tt(e,t){try{localStorage.setItem(e,t);}catch{}}function Qe(e,t){return `${e}:${t}`}function At(e){try{localStorage.removeItem(e);}catch{}}function cc(e){return It(Qe(Yt,e))==="1"}function pc(e,t){Tt(Qe(Yt,e),t?"1":"0");}function fc(e){let t=It(Et);if(!t)return null;Tt(Qe(Et,e),t);let n=It(Yt);return n!==null&&Tt(Qe(Yt,e),n),At(Et),At(Yt),At(ma),t}function ha(e){let t=e instanceof Error?e.message:typeof e=="string"?e:"";return sc.some(n=>t.includes(n))}function mc(){let e=It(Lr);if(e)return e;let t=crypto.randomUUID();return Tt(Lr,t),t}var Tr=null;function dc(e){return Tr||(Tr=new Promise((t,n)=>{let r=document.createElement("script");r.src=`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(e)}`,r.async=true,r.onload=()=>t(),r.onerror=()=>n(new Error("failed to load reCAPTCHA script")),document.head.appendChild(r);})),Tr}async function hc(e){return await dc(e),new Promise((t,n)=>{if(!window.grecaptcha){n(new Error("grecaptcha unavailable after script load"));return}window.grecaptcha.ready(()=>{window.grecaptcha.execute(e,{action:da}).then(t,n);});})}var Pr=null;function gc(){return Pr||(Pr=new Promise((e,t)=>{let n=document.createElement("script");n.src="https://challenges.cloudflare.com/turnstile/v0/api.js",n.async=true,n.onload=()=>e(),n.onerror=()=>t(new Error("failed to load Turnstile script")),document.head.appendChild(n);})),Pr}async function vc(e,t){return await gc(),new Promise((n,r)=>{if(!window.turnstile){r(new Error("turnstile unavailable after script load"));return}let i=t?.getContainer?.()??null,o=i??document.createElement("div"),a=!i;a?(o.style.position="fixed",o.style.top="-9999px",o.style.left="-9999px",document.body.appendChild(o)):o.replaceChildren();let l,s=()=>{t?.onPending?.(false),l&&window.turnstile?.remove(l),a&&o.remove();};t?.onPending?.(true),l=window.turnstile.render(o,{sitekey:e,action:da,callback:u=>{n(u),s();},"error-callback":u=>{r(u instanceof Error?u:new Error("Turnstile challenge failed")),s();}});})}function yc(e,t,n){return e==="recaptcha_v3"?hc(t):vc(t,n)}function fa(e,t,n){return fetch(`${e}/api/chat/client_id`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({widget_public_id:t,...n?{recaptcha_token:n}:{}})})}async function Mr(e,t,n){if(!t)return mc();let r=It(Qe(Et,t))??fc(t);if(r)return r;try{let i=await fa(e,t),o=!1;if(i.status===400){let l=await i.json();if(uc(l)){o=!0;let s=await yc(l.provider,l.site_key,n);i=await fa(e,t,s);}else return console.warn("cvzWidget: client_id issuance failed (400)"),null}if(!i.ok)return console.warn(`cvzWidget: client_id issuance failed (${i.status})`),null;pc(t,o);let a=await i.json();return Tt(Qe(Et,t),a.client_id),At(Lr),a.client_id}catch(i){return console.warn("cvzWidget: client_id issuance failed",i),null}}async function ga(e,t,n){if(!t)return null;let r=Qe(Et,t),i=Qe(ma,t);if(!cc(t)){let o=Number(It(i)??"0");if(Date.now()-o<36e5)return At(r),null}return Tt(i,String(Date.now())),At(r),Mr(e,t,n)}var bc="cvz_chat_history";function xc(e){let t=new TextEncoder().encode(e),n="";return t.forEach(r=>{n+=String.fromCharCode(r);}),btoa(n)}function wc(e){let t=atob(e),n=Uint8Array.from(t,r=>r.charCodeAt(0));return new TextDecoder().decode(n)}function Rr(e=bc){async function t(r,i){try{localStorage.setItem(e,xc(JSON.stringify({sessionId:r,messages:i})));}catch{}}async function n(){let r={sessionId:"",messages:[]};try{let i=localStorage.getItem(e);if(!i)return r;let o;try{o=JSON.parse(wc(i));}catch{o=JSON.parse(i);}return {sessionId:o.sessionId||"",messages:o.messages||[]}}catch{return r}}return {save:t,load:n}}var Ze={rate_limited:"You've reached the usage limit for this assistant. Please try again later.",mic_denied:"Microphone access was blocked. Allow the microphone for this site to talk.",no_mic:"No microphone was found.",unavailable:"Voice is not available right now. Please try again in a moment.",connection_lost:"The voice connection was lost.",mic_muted:"Your microphone was muted by your device.",background_voices:"I can hear other voices in the background. Please move somewhere quieter or closer to the microphone."},Pt=class extends Error{constructor(n,r,i,o=false){super(i??r);this.kind=n;this.userMessage=r;this.unauthorized=o;this.name="VoiceStartError";}kind;userMessage;unauthorized};async function kc(e){let t=(await e.text().catch(()=>"")).trim();if(!t||t.startsWith("<"))return "";try{let n=JSON.parse(t);if(typeof n=="string")return n.trim();if(n&&typeof n=="object"){let{message:r,error:i}=n;return (typeof r=="string"?r:typeof i=="string"?i:"").trim()}return ""}catch{return t}}async function ya(e,t){let n=await kc(e),r=`${t} rejected (${e.status})${n?`: ${n}`:""}`;if(e.status===429)return new Pt("rate_limited",n.slice(0,500)||Ze.rate_limited,r);let i=e.status===401||e.status===403;return new Pt("unavailable",Ze.unavailable,r,i)}var _c=["rate_limited","mic_denied","no_mic","unavailable"];function zc(e){if(e instanceof Pt)return  true;if(!e||typeof e!="object")return  false;let t=e;return t.name==="VoiceStartError"&&typeof t.kind=="string"&&_c.includes(t.kind)&&typeof t.userMessage=="string"}function ba(e){return zc(e)?e:new Pt("unavailable",Ze.unavailable,e instanceof Error?e.message:String(e))}var Sc="cvz_end_user_auth_v2",Dr="cvz_end_user_last_email",Cc="cvz_end_user_pending_checkout_v2",Ec="cvz_end_user_pending_login_v1";function In(e){try{return localStorage.getItem(e)}catch{return null}}function An(e,t){try{localStorage.setItem(e,t);}catch{}}function Xt(e){try{localStorage.removeItem(e);}catch{}}function Ne(e){return e?e.expiresAt-300>Date.now()/1e3:false}function Nr(e,t){if(!e)return null;try{let n=JSON.parse(e);if(n&&t(n))return n}catch{}return null}function Tn(e){let t=JSON.stringify([e.publicId??null,e.persona??null,e.historyKey??null]),n=`${Sc}:${t}`,r=`${Ec}:${t}`,i=`${Cc}:${t}`;return {authKey:n,loadAuth:()=>Nr(In(n),o=>typeof o.token=="string"&&typeof o.expiresAt=="number"&&typeof o.email=="string"),saveAuth(o){An(n,JSON.stringify(o)),An(Dr,o.email);},clearAuth:()=>Xt(n),forget(){Xt(Dr),Xt(n);},loadPendingLogin:()=>Nr(In(r),o=>typeof o.pendingId=="string"&&typeof o.email=="string"&&typeof o.startedAt=="number"&&Date.now()-o.startedAt<18e5),savePendingLogin:o=>An(r,JSON.stringify(o)),clearPendingLogin:()=>Xt(r),loadPendingCheckout:()=>Nr(In(i),o=>typeof o.pendingId=="string"&&typeof o.planId=="number"),savePendingCheckout:o=>An(i,JSON.stringify(o)),clearPendingCheckout:()=>Xt(i)}}function Pn(){return In(Dr)}function xa(e){return e.type==="apiKey"?{"X-API-Key":e.token}:{Authorization:`Bearer ${e.token}`}}async function Ln(e){try{let t=await e.json();if(t&&typeof t.message=="string")return t.message;if(t&&typeof t.error=="string")return t.error}catch{}return `${e.status} ${e.statusText}`}async function wa(e,t,n,r,i,o){let a=await fetch(`${e}/api/chat/end_user/start_login`,{method:"POST",headers:{"Content-Type":"application/json",...xa(t),...t.type==="apiKey"&&o?{"X-Client-Id":o}:{}},body:JSON.stringify({email:n,persona:r??void 0,language:i})});if(!a.ok)throw new Error(await Ln(a));return (await a.json()).pending_id}function Or(e,t,n){return new Promise(r=>{let i=new EventSource(`${e}/api/chat/end_user/wait/${encodeURIComponent(t)}`),o=l=>{clearTimeout(a),i.close(),r(l);},a=setTimeout(()=>o({status:"timed_out"}),18e5);n?.addEventListener("abort",()=>o({status:"aborted"})),i.onmessage=l=>{try{o(JSON.parse(l.data));}catch{o({status:"error"});}},i.onerror=()=>{i.readyState===EventSource.CLOSED&&o({status:"error"});};})}async function ka(e,t){let n=await fetch(`${e}/api/chat/end_user/plans`,{headers:xa(t)});if(!n.ok)throw new Error(await Ln(n));return (await n.json()).plans}async function _a(e,t){let n=await fetch(`${e}/api/chat/end_user/me`,{headers:{Authorization:`Bearer ${t}`}});if(!n.ok)throw new Error(await Ln(n));return await n.json()}async function za(e,t,n,r,i){let o=await fetch(`${e}/api/chat/end_user/checkout`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({plan_id:n,success_url:r,cancel_url:i})});if(!o.ok)throw new Error(await Ln(o));let a=await o.json();return {checkoutUrl:a.checkout_url,pendingId:a.pending_id}}var et="https://chat.converzen.de",Sa="Hi, how can I help you ?",Ac=5;function Ca(e){return typeof e=="string"&&/^https?:\/\//i.test(e.trim())}function Fr(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Ea(e){if(!Array.isArray(e))return [];let t=[];for(let n of e){if(t.length>=Ac)break;if(!n||typeof n!="object")continue;let r=n,i=Fr(r.title);!i||!Ca(r.url)||t.push({title:i,url:r.url.trim(),description:Fr(r.description),imageUrl:Ca(r.imageUrl)?r.imageUrl.trim():void 0,merchant:Fr(r.merchant),sponsored:r.sponsored!==false});}return t}function Aa(e,t={}){let n=t.voiceSessionFactory,r=new Set,i=null,o={getContainer:()=>i,onPending:C=>c({captchaPending:C})},a=Tn(e),l={messages:[],sessionId:null,isOpen:e.autoOpen??false,isLoading:false,isStreaming:false,streamingMessage:"",thinkingMessage:"",activeToolCall:null,captchaPending:false,endUserAuth:(()=>{if(!e.endUserLicensing)return null;let C=a.loadAuth();return Ne(C)?C:null})(),showAuthNudge:false,voiceStatus:"idle",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null,voiceTtsPref:null},s=null,u=false;function p(){r.forEach(C=>C());}function c(C){l={...l,...C},p();}let f={current:false},m=e.persistMessages!==false,h=Rr(e.historyKey),v=e.onSaveMessages??(m?h.save:async()=>{}),_=e.onLoadMessages??(m?h.load:async()=>({sessionId:"",messages:[]})),y=null,S=null,z=null,P="",M=null,k="",j=null;function $(){if(!z){let C=e.chatUrl||et;z=Mr(C,e.publicId,o);}return z}async function W(C=false){if(e.apiKey)return {token:e.apiKey,type:"apiKey"};if(!e.getToken)throw new Error("Either apiKey or getToken must be provided");let T=e.getToken;if(!C){let Y=S,b=Y?.expiresAt==null?null:Y.expiresAt<1e12?Y.expiresAt*1e3:Y.expiresAt;if(Y&&(b==null||b>Date.now()+5e3))return {token:Y.token,type:"bearer"}}let O=async()=>{let Y=await T(await $());return typeof Y=="string"?{token:Y,expiresAt:void 0}:Y},R;try{R=await O();}catch(Y){if(!ha(Y))throw Y;let b=e.chatUrl||et;z=Promise.resolve(await ga(b,e.publicId,o)),R=await O();}return S=R,{token:R.token,type:"bearer"}}async function w(C=false){return !C&&Ne(l.endUserAuth)?{token:l.endUserAuth.token,type:"bearer"}:W(C)}function Q(){let C=e.persona;return C?typeof C=="string"?{alias:C}:C:null}async function X(){if(Ne(l.endUserAuth))return l.endUserAuth.token;if(!e.apiKey&&e.getToken)return (await W()).token;if(!e.apiKey)throw new Error("Either apiKey or getToken must be provided");let C=e.chatUrl||et,T=await $(),O=await fetch(`${C}/api/chat/get_token`,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":e.apiKey},body:JSON.stringify({user_id:"voice-widget",media_type:"voice",client_id:T??void 0,persona:Q()})});if(!O.ok)throw await ya(O,"voice token request");let R=await O.json();if(!R||typeof R.token!="string")throw new Error("voice token response missing token");return R.token}async function L(C,T){let O=u;if(u=false,!C){c({voiceStage:"idle"});return}f.current=true;let R=l.messages,Y=[...R].reverse().find(q=>q.role==="USER"),b={content:C,role:"ASSISTANT",createdAt:new Date().toISOString(),...O?{interrupted:true}:{}},A=[...R,b],N=T||l.sessionId||"";c({messages:A,sessionId:T||l.sessionId,voiceStage:"idle",showAuthNudge:false}),setTimeout(()=>{f.current=false;},0),await v(N,A),g(Y?.content??"",b,N);}function V(C){switch(C.type){case "status":c({voiceStage:C.stage});break;case "input":{let T=C.text?.trim();if(!T)break;let O=[...l.messages,{content:T,role:"USER",createdAt:new Date().toISOString()}];if(c({messages:O}),v(l.sessionId||"",O),e.onUserMessage)try{e.onUserMessage({question:T,sessionId:l.sessionId});}catch(R){console.error("cvzWidget: onUserMessage failed",R);}break}case "response":L(C.text,C.session_id);break;case "interrupted":u=true;break;case "tts_state":c({voiceTts:C.enabled});break;case "duck":case "unduck":break;case "notice":{let T=C.code==="background_voices"?e.voiceBackgroundVoicesLabel||Ze.background_voices:C.message;T&&U(T);break}case "error":{u=false;let T=C.code==="rate_limited"&&e.endUserLicensing;U(C.message||"Voice error",{voiceStage:"idle",...T?{showAuthNudge:true}:{}});break}}}function U(C,T={}){let O=[...l.messages,{content:C,role:"SYSTEM",createdAt:new Date().toISOString()}];c({...T,messages:O}),v(l.sessionId||"",O);}function G(){let C=e.extraContext?.mcp_resources;if(!Array.isArray(C))return;let T=C.filter(O=>typeof O=="string"&&O.length>0);return T.length>0?T:void 0}async function ne(C,T=false){if(!n||s||l.voiceStatus==="connecting"||l.voiceStatus==="connected")return;c({voiceStatus:"connecting",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null}),u=false;let O=false;try{O=Ne(l.endUserAuth);let R=await X(),Y=e.chatUrl||et;s=await n({baseUrl:Y,token:R,sessionId:l.sessionId,audioElement:C,tts:l.voiceTtsPref,mcpResources:G(),audioProcessing:e.voiceAudioProcessing,callbacks:{onStatusChange:b=>c(b==="connected"?{voiceStatus:b}:{voiceStatus:b,voiceStage:"idle"}),onEvent:V,onMicMuted:b=>{b?U(e.voiceMicMutedLabel||Ze.mic_muted,{voiceMicMuted:!0}):c({voiceMicMuted:!1});},onError:b=>{console.warn("cvzVoiceWidget: voice connection failed:",b),s?.stop(),s=null,U(Ze.connection_lost,{voiceError:Ze.connection_lost});}}});}catch(R){s=null;let Y=ba(R);if(Y.unauthorized&&O&&!T)return Te(),c({voiceStatus:"idle"}),ne(C,true);console.warn("cvzVoiceWidget: voice could not start:",Y.message);let b={voiceStatus:"failed",voiceStage:"idle",voiceError:Y.userMessage};if(Y.kind==="rate_limited"&&e.endUserLicensing){c({...b,showAuthNudge:true});return}U(Y.userMessage,b);}}function me(){s&&(s.stop(),s=null),c({voiceStatus:"stopped",voiceStage:"idle",voiceMicMuted:false,voiceTts:null});}function de(C){s?.send({type:"set_tts",enabled:C})?c({voiceTtsPref:C,voiceTts:C}):c({voiceTtsPref:C});}function d(C){if(l.voiceStatus!=="connected"||!s||!s.send({type:"text_input",text:C}))return  false;if(e.onUserMessage)try{e.onUserMessage({question:C,sessionId:l.sessionId});}catch(O){console.error("cvzWidget: onUserMessage failed",O);}let T=[...l.messages,{content:C,role:"USER",createdAt:new Date().toISOString()}];return c({messages:T,voiceStage:"thinking"}),v(l.sessionId||"",T),true}async function J(C,T,O,R=0){try{let b=await w(R>0),A=e.chatUrl||et,N=l.sessionId||"",q=pa({baseUrl:A,sessionId:N,message:C.content,persona:e.persona,authToken:b.token,authType:b.type,clientId:await $()??void 0,extraContext:e.extraContext,abortSignal:O.signal}),Z="",xe=!1,Pe=!1,we=!1,Le=0,st=350,he=async()=>{if(!Le)return;let te=st-(Date.now()-Le);te>0&&await new Promise(re=>setTimeout(re,te));};for await(let te of q){if(O.signal.aborted)break;switch(te.type){case "session_created":case "session_continued":te.session_id&&te.session_id!==N&&(N=te.session_id,c({sessionId:te.session_id}));break;case "thinking":te.content&&(we||(Le=Date.now()),we=!0,k+=te.content,j||(j=requestAnimationFrame(()=>{let re=k;k="",j=null,c({thinkingMessage:l.thinkingMessage+re});})));break;case "tool_call_started":te.name&&(await he(),we=!0,Le=Date.now(),c({activeToolCall:te.name}));break;case "token":te.content&&(we&&(await he(),we=!1,Le=0,k="",c({thinkingMessage:"",activeToolCall:null})),P+=te.content,Z+=te.content,M||(M=requestAnimationFrame(()=>{let re=P;P="",M=null,c({streamingMessage:l.streamingMessage+re});})));break;case "done":{if(Z&&N){f.current=!0;let re={content:Z,role:"ASSISTANT",createdAt:new Date().toISOString(),sources:te.sources},Ge=[...T,re];c({messages:Ge,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1,showAuthNudge:!1}),k="",setTimeout(()=>{f.current=!1;},0),await v(N,Ge),g(C.content,re,N);}else c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),k="";y=null;return}case "error":{let re=te.code||"",Ge=te.message||"",xo=R===0&&Ne(l.endUserAuth);if((re==="auth_failed"||Ge.includes("401")||Ge.includes("403")||Ge.includes("Unauthorized")||Ge.includes("Forbidden"))&&R<1&&(e.getToken&&!e.apiKey||xo)){S=null,xo&&Te(),xe=!0;break}if(re==="session_expired"&&N&&R<1){c({sessionId:null}),Pe=!0;break}if(re==="rate_limited"&&e.endUserLicensing){c({showAuthNudge:!0,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),k="",y=null;return}let Lu={content:Ge||"An error occurred",role:"SYSTEM",createdAt:new Date().toISOString()},wo=[...T,Lu];c({messages:wo,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),k="",await v(N||"",wo),y=null;return}}}if((xe||Pe)&&R<1)return J(C,T,O,R+1);!O.signal.aborted&&!xe&&!Pe&&(c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),k="",y=null);}catch(b){let A=R===0&&Ne(l.endUserAuth);if(b instanceof Error&&(b.message.includes("401")||b.message.includes("403"))&&R<1&&(e.getToken&&!e.apiKey||A))return S=null,A&&Te(),J(C,T,O,R+1);throw b}}function _e(C,T){if(T.length===0)return;let O=l.messages.indexOf(C);if(O===-1)return;let R=l.messages.slice();R[O]={...C,cards:T},c({messages:R}),v(l.sessionId||"",R).catch(Y=>console.error("cvzWidget: failed to save cards",Y));}function g(C,T,O){let R=e.onAssistantMessage;R&&Promise.resolve().then(()=>R({question:C,answer:T.content,sessionId:O})).then(Y=>_e(T,Ea(Y))).catch(Y=>console.error("cvzWidget: onAssistantMessage failed",Y));}function be(C){let T=[...l.messages].reverse().find(O=>O.role==="ASSISTANT");T&&_e(T,Ea(C));}async function je(C){if(!C.trim()||l.isStreaming||d(C.trim()))return;y&&y.abort();let T={content:C.trim(),role:"USER",createdAt:new Date().toISOString()};if(e.onUserMessage)try{e.onUserMessage({question:T.content,sessionId:l.sessionId});}catch(R){console.error("cvzWidget: onUserMessage failed",R);}let O=[...l.messages,T];c({messages:O,isLoading:true,isStreaming:true,streamingMessage:"",thinkingMessage:"",activeToolCall:null}),k="";try{let R=new AbortController;y=R,await J(T,O,R);}catch(R){if(R instanceof Error&&R.name==="AbortError"){c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),k="",y=null;return}let Y={content:`Error: ${R instanceof Error?R.message:"Failed to send message"}`,role:"SYSTEM",createdAt:new Date().toISOString()},b=[...O,Y];c({messages:b,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),k="",await v(l.sessionId||"",b),y=null;}}async function zt(){y&&(y.abort(),y=null),c({messages:[{content:e.initialGreeting||Sa,role:"SYSTEM",createdAt:new Date().toISOString()}],streamingMessage:"",thinkingMessage:"",activeToolCall:null,sessionId:null,isStreaming:false,isLoading:false}),k="",await v("",[]);}function St(){c({isOpen:true}),$();}function ce(){c({isOpen:false});}function Ye(C){a.saveAuth(C),Ce(C);}function Ce(C){lt();let T=l.showAuthNudge&&s!==null,O=l.endUserAuth;c({endUserAuth:C,showAuthNudge:false}),O&&O.email!==C.email?Ie():T&&me();}function Ie(){s&&me(),zt();}function Te(){a.clearAuth(),c({endUserAuth:null,showAuthNudge:false});}function Ht(){lt(),a.forget(),c({endUserAuth:null,showAuthNudge:false}),Ie();}function fn(C){if(C.key!==a.authKey)return;let T=a.loadAuth();Ne(T)?Ce(T):l.endUserAuth&&(c({endUserAuth:null,showAuthNudge:false}),Pn()===null&&Ie());}let Xe=null;function lt(){Xe?.abort(),Xe=null,a.clearPendingLogin();}async function jt(C){let T=new AbortController;Xe=T;let O=e.chatUrl||et,R=await Or(O,C.pendingId,T.signal);return R.status==="aborted"||(R.status==="verified"?Ye({token:R.chat_token,expiresAt:R.expires_at,email:C.email}):R.status==="timed_out"&&lt()),R.status}async function gr(C,T){let O=e.chatUrl||et,R=await W(),Y=R.type==="apiKey"?await $():null,b=await wa(O,R,C,Q(),e.locale,Y);lt();let A={pendingId:b,email:C,startedAt:Date.now()};return a.savePendingLogin(A),T?.(),jt(A)}function mn(C){i=C;}if((async()=>{try{let C=await _(),T=[],O=null;C&&typeof C=="object"&&"messages"in C&&"sessionId"in C?(T=C.messages||[],O=C.sessionId||null):Array.isArray(C)&&(T=C),T.length===0&&(T=[{content:e.initialGreeting||Sa,role:"SYSTEM",createdAt:new Date().toISOString()}]),c({sessionId:O,messages:T});}catch(C){console.error("Failed to load messages:",C);}})(),e.endUserLicensing){typeof window<"u"&&window.addEventListener?.("storage",fn);let C=a.loadPendingLogin();C&&!l.endUserAuth&&jt(C);let T=a.loadPendingCheckout();if(T){let O=e.chatUrl||et;Or(O,T.pendingId).finally(()=>{a.clearPendingCheckout();});}}function dn(){typeof window<"u"&&window.removeEventListener?.("storage",fn),Xe?.abort(),Xe=null,s&&(s.stop(),s=null),y&&(y.abort(),y=null),M&&(cancelAnimationFrame(M),M=null),j&&(cancelAnimationFrame(j),j=null);}return {getState:()=>l,subscribe(C){return r.add(C),()=>r.delete(C)},sendMessage:je,open:St,close:ce,clearHistory:zt,authenticateEndUser:Ye,deauthenticateEndUser:Te,signOutEndUser:Ht,loginEndUser:gr,getTenantAuthToken:W,setCaptchaContainer:mn,addCards:be,startVoice:C=>ne(C),stopVoice:me,setVoiceTts:de,isFinalizingRef:f,dispose:dn}}var Mn=null;function Ia(){return Mn}function Ta(e){let t=Cn(()=>Aa(e),[e]),n=aa(t.subscribe,t.getState);return Re(()=>(Mn=t,()=>{Mn===t&&(Mn=null),t.dispose();}),[t]),{...n,sendMessage:t.sendMessage,open:t.open,close:t.close,clearHistory:t.clearHistory,authenticateEndUser:t.authenticateEndUser,deauthenticateEndUser:t.deauthenticateEndUser,signOutEndUser:t.signOutEndUser,loginEndUser:t.loginEndUser,getTenantAuthToken:t.getTenantAuthToken,setCaptchaContainer:t.setCaptchaContainer,addCards:t.addCards,startVoice:t.startVoice,stopVoice:t.stopVoice,setVoiceTts:t.setVoiceTts,isFinalizingRef:t.isFinalizingRef,dispose:t.dispose}}var Ic={signIn:"Sign in",account:"Account",limitReached:"You've reached the free limit. Sign in to use your own token budget.",balanceUsedUp:"Your token budget is used up.",emailIntro:"Enter your email and we'll send you a login link, so you can use your own token budget.",emailPlaceholder:"you@example.com",invalidEmail:"Enter a valid email address.",sendLink:"Send login link",resendWait:"Wait {seconds}s to resend",checkEmail:"Check your email",linkSent:"We sent a login link to {email}. Open it to continue - you can leave this open.",linkExpired:"That link expired before it was opened. You can send a new one below.",loginFailed:"Something went wrong confirming your login. Please try again.",signedInAs:"Signed in as {email}",loadingBalance:"Loading your balance...",tokensLeft:"{tokens} tokens left",plan:"Plan: {plan}",renews:"Renews {date}",noBalance:"You have no tokens left. The free limit applies until your budget is topped up.",buyMore:"Buy more",buy:"Buy",redirecting:"Redirecting...",perPeriod:"{price} / period",planTokens:"{tokens} tokens",differentEmail:"Use a different email",signOut:"Sign out",signOutHint:"Ends the conversation on this device. Your tokens stay in your account.",back:"Back",close:"Close"};function Pa(e){return {...Ic,...e}}function De(e,t){return e.replace(/\{(\w+)\}/g,(n,r)=>r in t?String(t[r]):n)}var Tc=0;function x(e,t,n,r,i,o){t||(t={});var a,l,s=t;if("ref"in s)for(l in s={},t)l=="ref"?a=t[l]:s[l]=t[l];var u={type:e,props:s,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Tc,__i:-1,__u:0,__source:i,__self:o};if(typeof e=="function"&&(a=e.defaultProps))for(l in a)s[l]===void 0&&(s[l]=a[l]);return B.vnode&&B.vnode(u),u}var Pc=60*1e3;function La(e,t,n){try{return new Intl.NumberFormat(n,{style:"currency",currency:t.toUpperCase()}).format(e/100)}catch{return `${(e/100).toFixed(2)} ${t.toUpperCase()}`}}function Lc(e,t){return new Date(e*1e3).toLocaleDateString(t,{year:"numeric",month:"short",day:"numeric"})}function Ur(e){return e instanceof Error?e.message:String(e)}var Ma=({open:e,onClose:t,darkMode:n,baseUrl:r,labels:i,locale:o,endUserAuth:a,login:l,onSignOut:s,savePendingCheckout:u,initialEmail:p})=>{let[c,f]=ge("email"),[m,h]=ge(""),[v,_]=ge(null),[y,S]=ge(0),[z,P]=ge(null),[M,k]=ge([]),[j,$]=ge(null),[W,w]=ge(Date.now()),Q=a?.token;if(Re(()=>{if(!e)return;if(_(null),!a||!Q){h(p??""),f(J=>J==="waiting"?J:"email");return}let d=false;return h(a.email),f("status"),P(null),_a(r,Q).then(J=>!d&&P(J)).catch(J=>!d&&_(Ur(J))),ka(r,{token:Q,type:"bearer"}).then(J=>!d&&k(J)).catch(()=>!d&&k([])),()=>{d=true;}},[e,Q]),Re(()=>{if(y<=Date.now())return;let d=setInterval(()=>w(Date.now()),1e3);return ()=>clearInterval(d)},[y]),!e)return null;let X=Math.max(0,Math.ceil((y-W)/1e3)),L=async()=>{let d=m.trim();if(!d||!d.includes("@")){_(i.invalidEmail);return}_(null);try{let J=await l(d,()=>{w(Date.now()),S(Date.now()+Pc),f("waiting");});J==="verified"?f("status"):J==="timed_out"?(_(i.linkExpired),f("email")):J!=="aborted"&&(_(i.loginFailed),f("email"));}catch(J){_(Ur(J)),f("email");}},V=async d=>{if(a){_(null),$(d.id);try{let J=window.location.href,{checkoutUrl:_e,pendingId:g}=await za(r,a.token,d.id,J,J);u({pendingId:g,planId:d.id}),window.location.href=_e;}catch(J){_(Ur(J)),$(null);}}},U=n?"cvz-text-gray-100":"cvz-text-gray-800",G=n?"cvz-text-gray-400":"cvz-text-gray-500",ne=n?"cvz-bg-gray-800":"cvz-bg-white",me=n?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100":"cvz-bg-white cvz-border-gray-300 cvz-text-gray-800",de="cvz-bg-blue-600 hover:cvz-bg-blue-700 cvz-text-white disabled:cvz-opacity-50 disabled:cvz-cursor-not-allowed";return x("div",{className:"cvz-absolute cvz-inset-0 cvz-z-20 cvz-flex cvz-flex-col",children:x("div",{className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-5 cvz-flex cvz-flex-col cvz-gap-4 ${ne}`,children:[x("div",{className:"cvz-flex cvz-justify-between cvz-items-start",children:[x("h3",{className:`cvz-font-bold cvz-text-lg ${U}`,children:i.account}),x("button",{onClick:t,className:`cvz-p-1 cvz-rounded-md ${n?"cvz-text-gray-400 hover:cvz-text-white":"cvz-text-gray-400 hover:cvz-text-gray-700"}`,title:i.close,children:"\u2715"})]}),v&&x("p",{className:"cvz-text-sm cvz-text-red-500",children:v}),c==="email"&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[x("p",{className:`cvz-text-sm ${G}`,children:i.emailIntro}),x("input",{type:"email",value:m,onInput:d=>h(d.target.value),placeholder:i.emailPlaceholder,className:`cvz-border cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm ${me}`,onKeyDown:d=>{d.key==="Enter"&&L();}}),x("button",{onClick:L,disabled:X>0,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${de}`,children:X>0?De(i.resendWait,{seconds:X}):i.sendLink})]}),c==="waiting"&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-2 cvz-items-center cvz-py-6 cvz-text-center",children:[x("p",{className:`cvz-text-sm ${U}`,children:i.checkEmail}),x("p",{className:`cvz-text-xs ${G}`,children:De(i.linkSent,{email:m.trim()})}),x("button",{onClick:()=>f("email"),className:`cvz-text-xs cvz-underline ${G}`,children:i.back})]}),c==="status"&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[x("p",{className:`cvz-text-sm ${U}`,children:De(i.signedInAs,{email:a?.email??""})}),z?x("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-text-sm cvz-flex cvz-flex-col cvz-gap-1 ${n?"cvz-border-gray-600":"cvz-border-gray-200"} ${U}`,children:[x("span",{children:De(i.tokensLeft,{tokens:Math.floor(z.total_vtokens_remaining).toLocaleString(o)})}),z.plan_name&&x("span",{className:G,children:De(i.plan,{plan:z.plan_name})}),z.current_period_end&&x("span",{className:G,children:De(i.renews,{date:Lc(z.current_period_end,o)})}),z.total_vtokens_remaining<=0&&x("span",{className:G,children:i.noBalance})]}):!v&&x("p",{className:`cvz-text-sm ${G}`,children:i.loadingBalance}),M.length>0&&x("button",{onClick:()=>f("plans"),className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${de}`,children:i.buyMore}),x("button",{onClick:()=>{h(""),f("email"),_(null);},className:`cvz-text-xs cvz-underline cvz-self-start ${G}`,children:i.differentEmail}),x("div",{className:`cvz-flex cvz-flex-col cvz-gap-1 cvz-border-t cvz-pt-3 ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[x("button",{onClick:()=>{s(),t();},className:`cvz-rounded-lg cvz-border cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${n?"cvz-border-gray-600 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-border-gray-300 cvz-text-gray-800 hover:cvz-bg-gray-100"}`,children:i.signOut}),x("p",{className:`cvz-text-xs ${G}`,children:i.signOutHint})]})]}),c==="plans"&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[M.map(d=>x("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-flex cvz-justify-between cvz-items-center ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[x("div",{children:[x("p",{className:`cvz-text-sm cvz-font-medium ${U}`,children:d.name}),x("p",{className:`cvz-text-xs ${G}`,children:[d.kind==="subscription"?De(i.perPeriod,{price:La(d.price_cents,d.currency,o)}):La(d.price_cents,d.currency,o)," \xB7 ",De(i.planTokens,{tokens:d.included_vtokens.toLocaleString(o)})]})]}),x("button",{onClick:()=>V(d),disabled:j===d.id,className:`cvz-rounded-lg cvz-px-3 cvz-py-1.5 cvz-text-sm cvz-font-medium ${de}`,children:j===d.id?i.redirecting:i.buy})]},d.id)),a&&x("button",{onClick:()=>f("status"),className:`cvz-text-xs cvz-underline cvz-self-start ${G}`,children:i.back})]})]})})};var Mc="calc(100vw - 2rem)",Rc="calc(100dvh - 8rem)",Ra=e=>{if(!e?.position)return {bottom:"1rem",right:"1rem"};if(typeof e.position=="string")switch(e.position){case "bottom-right":return {bottom:"1rem",right:"1rem"};case "bottom-left":return {bottom:"1rem",left:"1rem"};case "top-right":return {top:"1rem",right:"1rem"};case "top-left":return {top:"1rem",left:"1rem"};default:return {bottom:"1rem",right:"1rem"}}else {let t={};return e.position.bottom&&(t.bottom=e.position.bottom),e.position.top&&(t.top=e.position.top),e.position.left&&(t.left=e.position.left),e.position.right&&(t.right=e.position.right),t}},Na=e=>{let t={maxWidth:Mc,maxHeight:Rc};if(!e?.dialogSize)return {width:"350px",height:"500px",...t};if(typeof e.dialogSize=="string")switch(e.dialogSize){case "small":return {width:"300px",height:"400px",...t};case "medium":return {width:"350px",height:"500px",...t};case "large":return {width:"400px",height:"600px",...t};default:return {width:"350px",height:"500px",...t}}else return {width:`${Math.max(250,e.dialogSize.width)}px`,height:`${Math.max(300,e.dialogSize.height)}px`,...t}},Da=e=>e?.frameColor||"#E5E7EB",Oa=(e,t)=>{let n=e?.buttonColor;return t?{backgroundColor:n?.open||"#1F2937"}:{backgroundColor:n?.normal||"#2563EB","--hover-color":n?.hover||"#1D4ED8"}};function Fa(e,t){let n={};return (e[e.length-1]===""?[...e,""]:e).join((n.padRight?" ":"")+","+(n.padLeft===false?"":" ")).trim()}var Nc=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Dc=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Oc={};function Rn(e,t){return ((Oc).jsx?Dc:Nc).test(e)}var Fc=/[ \t\n\f\r]/g;function Br(e){return typeof e=="object"?e.type==="text"?Ua(e.value):false:Ua(e)}function Ua(e){return e.replace(Fc,"")===""}var We=class{constructor(t,n,r){this.normal=n,this.property=t,r&&(this.space=r);}};We.prototype.normal={};We.prototype.property={};We.prototype.space=void 0;function Hr(e,t){let n={},r={};for(let i of e)Object.assign(n,i.property),Object.assign(r,i.normal);return new We(n,r,t)}function Gt(e){return e.toLowerCase()}var fe=class{constructor(t,n){this.attribute=n,this.property=t;}};fe.prototype.attribute="";fe.prototype.booleanish=false;fe.prototype.boolean=false;fe.prototype.commaOrSpaceSeparated=false;fe.prototype.commaSeparated=false;fe.prototype.defined=false;fe.prototype.mustUseProperty=false;fe.prototype.number=false;fe.prototype.overloadedBoolean=false;fe.prototype.property="";fe.prototype.spaceSeparated=false;fe.prototype.space=void 0;var Jt={};ko(Jt,{boolean:()=>H,booleanish:()=>oe,commaOrSpaceSeparated:()=>ze,commaSeparated:()=>$e,number:()=>E,overloadedBoolean:()=>Nn,spaceSeparated:()=>ee});var Uc=0,H=ct(),oe=ct(),Nn=ct(),E=ct(),ee=ct(),$e=ct(),ze=ct();function ct(){return 2**++Uc}var jr=Object.keys(Jt),pt=class extends fe{constructor(t,n,r,i){let o=-1;if(super(t,n),Ba(this,"space",i),typeof r=="number")for(;++o<jr.length;){let a=jr[o];Ba(this,jr[o],(r&Jt[a])===Jt[a]);}}};pt.prototype.defined=true;function Ba(e,t,n){n&&(e[t]=n);}function Ee(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let o=new pt(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(o.mustUseProperty=true),t[r]=o,n[Gt(r)]=r,n[Gt(o.attribute)]=r;}return new We(t,n,e.space)}var Vr=Ee({properties:{ariaActiveDescendant:null,ariaAtomic:oe,ariaAutoComplete:null,ariaBusy:oe,ariaChecked:oe,ariaColCount:E,ariaColIndex:E,ariaColSpan:E,ariaControls:ee,ariaCurrent:null,ariaDescribedBy:ee,ariaDetails:null,ariaDisabled:oe,ariaDropEffect:ee,ariaErrorMessage:null,ariaExpanded:oe,ariaFlowTo:ee,ariaGrabbed:oe,ariaHasPopup:null,ariaHidden:oe,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:ee,ariaLevel:E,ariaLive:null,ariaModal:oe,ariaMultiLine:oe,ariaMultiSelectable:oe,ariaOrientation:null,ariaOwns:ee,ariaPlaceholder:null,ariaPosInSet:E,ariaPressed:oe,ariaReadOnly:oe,ariaRelevant:null,ariaRequired:oe,ariaRoleDescription:ee,ariaRowCount:E,ariaRowIndex:E,ariaRowSpan:E,ariaSelected:oe,ariaSetSize:E,ariaSort:null,ariaValueMax:E,ariaValueMin:E,ariaValueNow:E,ariaValueText:null,role:null},transform(e,t){return t==="role"?t:"aria-"+t.slice(4).toLowerCase()}});function Dn(e,t){return t in e?e[t]:t}function On(e,t){return Dn(e,t.toLowerCase())}var Ha=Ee({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:$e,acceptCharset:ee,accessKey:ee,action:null,allow:null,allowFullScreen:H,allowPaymentRequest:H,allowUserMedia:H,alpha:H,alt:null,as:null,async:H,autoCapitalize:null,autoComplete:ee,autoFocus:H,autoPlay:H,blocking:ee,capture:null,charSet:null,checked:H,cite:null,className:ee,closedBy:null,colorSpace:null,cols:E,colSpan:E,command:null,commandFor:null,content:null,contentEditable:oe,controls:H,controlsList:ee,coords:E|$e,crossOrigin:null,data:null,dateTime:null,decoding:null,default:H,defer:H,dir:null,dirName:null,disabled:H,download:Nn,draggable:oe,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:H,formTarget:null,headers:ee,height:E,hidden:Nn,high:E,href:null,hrefLang:null,htmlFor:ee,httpEquiv:ee,id:null,imageSizes:null,imageSrcSet:null,inert:H,inputMode:null,integrity:null,is:null,isMap:H,itemId:null,itemProp:ee,itemRef:ee,itemScope:H,itemType:ee,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:H,low:E,manifest:null,max:null,maxLength:E,media:null,method:null,min:null,minLength:E,multiple:H,muted:H,name:null,nonce:null,noModule:H,noValidate:H,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:H,optimum:E,pattern:null,ping:ee,placeholder:null,playsInline:H,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:H,referrerPolicy:null,rel:ee,required:H,reversed:H,rows:E,rowSpan:E,sandbox:ee,scope:null,scoped:H,seamless:H,selected:H,shadowRootClonable:H,shadowRootCustomElementRegistry:H,shadowRootDelegatesFocus:H,shadowRootMode:null,shadowRootSerializable:H,shape:null,size:E,sizes:null,slot:null,span:E,spellCheck:oe,src:null,srcDoc:null,srcLang:null,srcSet:null,start:E,step:null,style:null,tabIndex:E,target:null,title:null,translate:null,type:null,typeMustMatch:H,useMap:null,value:oe,width:E,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:ee,axis:null,background:null,bgColor:null,border:E,borderColor:null,bottomMargin:E,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:H,declare:H,event:null,face:null,frame:null,frameBorder:null,hSpace:E,leftMargin:E,link:null,longDesc:null,lowSrc:null,marginHeight:E,marginWidth:E,noResize:H,noHref:H,noShade:H,noWrap:H,object:null,profile:null,prompt:null,rev:null,rightMargin:E,rules:null,scheme:null,scrolling:oe,standby:null,summary:null,text:null,topMargin:E,valueType:null,version:null,vAlign:null,vLink:null,vSpace:E,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:H,disablePictureInPicture:H,disableRemotePlayback:H,exportParts:$e,part:ee,prefix:null,property:null,results:E,security:null,unselectable:null},space:"html",transform:On});var ja=Ee({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:ze,accentHeight:E,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:E,amplitude:E,arabicForm:null,ascent:E,attributeName:null,attributeType:null,azimuth:E,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:E,by:null,calcMode:null,capHeight:E,className:ee,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:E,diffuseConstant:E,direction:null,display:null,dur:null,divisor:E,dominantBaseline:null,download:H,dx:null,dy:null,edgeMode:null,editable:null,elevation:E,enableBackground:null,end:null,event:null,exponent:E,externalResourcesRequired:null,fill:null,fillOpacity:E,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:$e,g2:$e,glyphName:$e,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:E,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:E,horizOriginX:E,horizOriginY:E,id:null,ideographic:E,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:E,k:E,k1:E,k2:E,k3:E,k4:E,kernelMatrix:ze,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:E,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:E,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:E,overlineThickness:E,paintOrder:null,panose1:null,path:null,pathLength:E,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:ee,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:E,pointsAtY:E,pointsAtZ:E,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:ze,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:ze,rev:ze,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:ze,requiredFeatures:ze,requiredFonts:ze,requiredFormats:ze,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:E,specularExponent:E,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:E,strikethroughThickness:E,string:null,stroke:null,strokeDashArray:ze,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:E,strokeOpacity:E,strokeWidth:null,style:null,surfaceScale:E,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:ze,tabIndex:E,tableValues:null,target:null,targetX:E,targetY:E,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:ze,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:E,underlineThickness:E,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:E,values:null,vAlphabetic:E,vMathematical:E,vectorEffect:null,vHanging:E,vIdeographic:E,version:null,vertAdvY:E,vertOriginX:E,vertOriginY:E,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:E,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Dn});var Wr=Ee({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,t){return "xlink:"+t.slice(5).toLowerCase()}});var $r=Ee({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:On});var qr=Ee({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,t){return "xml:"+t.slice(3).toLowerCase()}});var Kr={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"};var Bc=/[A-Z]/g,Va=/-[a-z]/g,Hc=/^data[-\w.:]+$/i;function Yr(e,t){let n=Gt(t),r=t,i=fe;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&Hc.test(t)){if(t.charAt(4)==="-"){let o=t.slice(5).replace(Va,Vc);r="data"+o.charAt(0).toUpperCase()+o.slice(1);}else {let o=t.slice(4);if(!Va.test(o)){let a=o.replace(Bc,jc);a.charAt(0)!=="-"&&(a="-"+a),t="data"+a;}}i=pt;}return new i(r,t)}function jc(e){return "-"+e.toLowerCase()}function Vc(e){return e.charAt(1).toUpperCase()}var Wa=Hr([Vr,Ha,Wr,$r,qr],"html"),Fn=Hr([Vr,ja,Wr,$r,qr],"svg");function $a(e){return e.join(" ").trim()}var al=_o(nl());var Bn=rl("end"),Lt=rl("start");function rl(e){return t;function t(n){let r=n&&n.position&&n.position[e]||{};if(typeof r.line=="number"&&r.line>0&&typeof r.column=="number"&&r.column>0)return {line:r.line,column:r.column,offset:typeof r.offset=="number"&&r.offset>-1?r.offset:void 0}}}function Jr(e){let t=Lt(e),n=Bn(e);if(t&&n)return {start:t,end:n}}function tt(e){return !e||typeof e!="object"?"":"position"in e||"type"in e?il(e.position):"start"in e||"end"in e?il(e):"line"in e||"column"in e?Qr(e):""}function Qr(e){return ol(e&&e.line)+":"+ol(e&&e.column)}function il(e){return Qr(e&&e.start)+"-"+Qr(e&&e.end)}function ol(e){return e&&typeof e=="number"?e:1}var se=class extends Error{constructor(t,n,r){super(),typeof n=="string"&&(r=n,n=void 0);let i="",o={},a=false;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof t=="string"?i=t:!o.cause&&t&&(a=true,i=t.message,o.cause=t),!o.ruleId&&!o.source&&typeof r=="string"){let s=r.indexOf(":");s===-1?o.ruleId=r:(o.source=r.slice(0,s),o.ruleId=r.slice(s+1));}if(!o.place&&o.ancestors&&o.ancestors){let s=o.ancestors[o.ancestors.length-1];s&&(o.place=s.position);}let l=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=i,this.line=l?l.line:void 0,this.name=tt(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=a&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0;}};se.prototype.file="";se.prototype.name="";se.prototype.reason="";se.prototype.message="";se.prototype.stack="";se.prototype.column=void 0;se.prototype.line=void 0;se.prototype.ancestors=void 0;se.prototype.cause=void 0;se.prototype.fatal=void 0;se.prototype.place=void 0;se.prototype.ruleId=void 0;se.prototype.source=void 0;var Zr={}.hasOwnProperty,hp=new Map,gp=/[A-Z]/g,vp=new Set(["table","tbody","thead","tfoot","tr"]),yp=new Set(["td","th"]),ll="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function ei(e,t){if(!t||t.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");r=Cp(n,t.jsxDEV);}else {if(typeof t.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof t.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");r=Sp(n,t.jsx,t.jsxs);}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||"react",evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||false,passKeys:t.passKeys!==false,passNode:t.passNode||false,schema:t.space==="svg"?Fn:Wa,stylePropertyNameCase:t.stylePropertyNameCase||"dom",tableCellAlignToStyle:t.tableCellAlignToStyle!==false},o=sl(i,e,void 0);return o&&typeof o!="string"?o:i.create(e,i.Fragment,{children:o||void 0},void 0)}function sl(e,t,n){if(t.type==="element")return bp(e,t,n);if(t.type==="mdxFlowExpression"||t.type==="mdxTextExpression")return xp(e,t);if(t.type==="mdxJsxFlowElement"||t.type==="mdxJsxTextElement")return kp(e,t,n);if(t.type==="mdxjsEsm")return wp(e,t);if(t.type==="root")return _p(e,t,n);if(t.type==="text")return zp(e,t)}function bp(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()==="svg"&&r.space==="html"&&(i=Fn,e.schema=i),e.ancestors.push(t);let o=cl(e,t.tagName,false),a=Ep(e,t),l=ni(e,t);return vp.has(t.tagName)&&(l=l.filter(function(s){return typeof s=="string"?!Br(s):true})),ul(e,a,o,t),ti(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function xp(e,t){if(t.data&&t.data.estree&&e.evaluater){let r=t.data.estree.body[0];return r.type,e.evaluater.evaluateExpression(r.expression)}Zt(e,t.position);}function wp(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);Zt(e,t.position);}function kp(e,t,n){let r=e.schema,i=r;t.name==="svg"&&r.space==="html"&&(i=Fn,e.schema=i),e.ancestors.push(t);let o=t.name===null?e.Fragment:cl(e,t.name,true),a=Ap(e,t),l=ni(e,t);return ul(e,a,o,t),ti(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function _p(e,t,n){let r={};return ti(r,ni(e,t)),e.create(t,e.Fragment,r,n)}function zp(e,t){return t.value}function ul(e,t,n,r){typeof n!="string"&&n!==e.Fragment&&e.passNode&&(t.node=r);}function ti(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n);}}function Sp(e,t,n){return r;function r(i,o,a,l){let u=Array.isArray(a.children)?n:t;return l?u(o,a,l):u(o,a)}}function Cp(e,t){return n;function n(r,i,o,a){let l=Array.isArray(o.children),s=Lt(r);return t(i,o,a,l,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function Ep(e,t){let n={},r,i;for(i in t.properties)if(i!=="children"&&Zr.call(t.properties,i)){let o=Ip(e,i,t.properties[i]);if(o){let[a,l]=o;e.tableCellAlignToStyle&&a==="align"&&typeof l=="string"&&yp.has(t.tagName)?r=l:n[a]=l;}}if(r){let o=n.style||(n.style={});o[e.stylePropertyNameCase==="css"?"text-align":"textAlign"]=r;}return n}function Ap(e,t){let n={};for(let r of t.attributes)if(r.type==="mdxJsxExpressionAttribute")if(r.data&&r.data.estree&&e.evaluater){let o=r.data.estree.body[0];o.type;let a=o.expression;a.type;let l=a.properties[0];l.type,Object.assign(n,e.evaluater.evaluateExpression(l.argument));}else Zt(e,t.position);else {let i=r.name,o;if(r.value&&typeof r.value=="object")if(r.value.data&&r.value.data.estree&&e.evaluater){let l=r.value.data.estree.body[0];l.type,o=e.evaluater.evaluateExpression(l.expression);}else Zt(e,t.position);else o=r.value===null?true:r.value;n[i]=o;}return n}function ni(e,t){let n=[],r=-1,i=e.passKeys?new Map:hp;for(;++r<t.children.length;){let o=t.children[r],a;if(e.passKeys){let s=o.type==="element"?o.tagName:o.type==="mdxJsxFlowElement"||o.type==="mdxJsxTextElement"?o.name:void 0;if(s){let u=i.get(s)||0;a=s+"-"+u,i.set(s,u+1);}}let l=sl(e,o,a);l!==void 0&&n.push(l);}return n}function Ip(e,t,n){let r=Yr(e.schema,t);if(!(n==null||typeof n=="number"&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?Fa(n):$a(n)),r.property==="style"){let i=typeof n=="object"?n:Tp(e,String(n));return e.stylePropertyNameCase==="css"&&(i=Pp(i)),["style",i]}return [e.elementAttributeNameCase==="react"&&r.space?Kr[r.property]||r.property:r.attribute,n]}}function Tp(e,t){try{return (0,al.default)(t,{reactCompat:!0})}catch(n){if(e.ignoreInvalidStyle)return {};let r=n,i=new se("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:r,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw i.file=e.filePath||void 0,i.url=ll+"#cannot-parse-style-attribute",i}}function cl(e,t,n){let r;if(!n)r={type:"Literal",value:t};else if(t.includes(".")){let i=t.split("."),o=-1,a;for(;++o<i.length;){let l=Rn(i[o])?{type:"Identifier",name:i[o]}:{type:"Literal",value:i[o]};a=a?{type:"MemberExpression",object:a,property:l,computed:!!(o&&l.type==="Literal"),optional:false}:l;}r=a;}else r=Rn(t)&&!/^[a-z]/.test(t)?{type:"Identifier",name:t}:{type:"Literal",value:t};if(r.type==="Literal"){let i=r.value;return Zr.call(e.components,i)?e.components[i]:i}if(e.evaluater)return e.evaluater.evaluateExpression(r);Zt(e);}function Zt(e,t){let n=new se("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=e.filePath||void 0,n.url=ll+"#cannot-handle-mdx-estrees-without-createevaluater",n}function Pp(e){let t={},n;for(n in e)Zr.call(e,n)&&(t[Lp(n)]=e[n]);return t}function Lp(e){let t=e.replace(gp,Mp);return t.slice(0,3)==="ms-"&&(t="-"+t),t}function Mp(e){return "-"+e.toLowerCase()}var en={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]};var Rp={};function mt(e,t){let n=Rp,r=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:true,i=typeof n.includeHtml=="boolean"?n.includeHtml:true;return fl(e,r,i)}function fl(e,t,n){if(Np(e)){if("value"in e)return e.type==="html"&&!n?"":e.value;if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return pl(e.children,t,n)}return Array.isArray(e)?pl(e,t,n):""}function pl(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=fl(e[i],t,n);return r.join("")}function Np(e){return !!(e&&typeof e=="object")}var ml=document.createElement("i");function Mt(e){let t="&"+e+";";ml.innerHTML=t;let n=ml.textContent;return n.charCodeAt(n.length-1)===59&&e!=="semi"||n===t?false:n}function ue(e,t,n,r){let i=e.length,o=0,a;if(t<0?t=-t>i?0:i+t:t=t>i?i:t,n=n>0?n:0,r.length<1e4)a=Array.from(r),a.unshift(t,n),e.splice(...a);else for(n&&e.splice(t,n);o<r.length;)a=r.slice(o,o+1e4),a.unshift(t,0),e.splice(...a),o+=1e4,t+=1e4;}function ke(e,t){return e.length>0?(ue(e,e.length,0,t),e):t}var dl={}.hasOwnProperty;function Hn(e){let t={},n=-1;for(;++n<e.length;)Dp(t,e[n]);return t}function Dp(e,t){let n;for(n in t){let i=(dl.call(e,n)?e[n]:void 0)||(e[n]={}),o=t[n],a;if(o)for(a in o){dl.call(i,a)||(i[a]=[]);let l=o[a];Op(i[a],Array.isArray(l)?l:l?[l]:[]);}}}function Op(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add==="after"?e:r).push(t[n]);ue(e,0,0,r);}function jn(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"\uFFFD":String.fromCodePoint(n)}function ve(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var pe=nt(/[A-Za-z]/),ae=nt(/[\dA-Za-z]/),hl=nt(/[#-'*+\--9=?A-Z^-~]/);function dt(e){return e!==null&&(e<32||e===127)}var tn=nt(/\d/),gl=nt(/[\dA-Fa-f]/),vl=nt(/[!-/:-@[-`{-~]/);function I(e){return e!==null&&e<-2}function K(e){return e!==null&&(e<0||e===32)}function F(e){return e===-2||e===-1||e===32}var ht=nt(/\p{P}|\p{S}/u),Ue=nt(/\s/);function nt(e){return t;function t(n){return n!==null&&n>-1&&e.test(String.fromCharCode(n))}}function Ae(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let o=e.charCodeAt(n),a="";if(o===37&&ae(e.charCodeAt(n+1))&&ae(e.charCodeAt(n+2)))i=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(a=String.fromCharCode(o));else if(o>55295&&o<57344){let l=e.charCodeAt(n+1);o<56320&&l>56319&&l<57344?(a=String.fromCharCode(o,l),i=1):a="\uFFFD";}else a=String.fromCharCode(o);a&&(t.push(e.slice(r,n),encodeURIComponent(a)),r=n+i+1,a=""),i&&(n+=i,i=0);}return t.join("")+e.slice(r)}function D(e,t,n,r){let i=r?r-1:Number.POSITIVE_INFINITY,o=0;return a;function a(s){return F(s)?(e.enter(n),l(s)):t(s)}function l(s){return F(s)&&o++<i?(e.consume(s),l):(e.exit(n),t(s))}}var yl={tokenize:Fp};function Fp(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(l){if(l===null){e.consume(l);return}return e.enter("lineEnding"),e.consume(l),e.exit("lineEnding"),D(e,t,"linePrefix")}function i(l){return e.enter("paragraph"),o(l)}function o(l){let s=e.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=s),n=s,a(l)}function a(l){if(l===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(l);return}return I(l)?(e.consume(l),e.exit("chunkText"),o):(e.consume(l),a)}}var xl={tokenize:Up},bl={tokenize:Bp};function Up(e){let t=this,n=[],r=0,i,o,a;return l;function l(z){if(r<n.length){let P=n[r];return t.containerState=P[1],e.attempt(P[0].continuation,s,u)(z)}return u(z)}function s(z){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&S();let P=t.events.length,M=P,k;for(;M--;)if(t.events[M][0]==="exit"&&t.events[M][1].type==="chunkFlow"){k=t.events[M][1].end;break}y(r);let j=P;for(;j<t.events.length;)t.events[j][1].end={...k},j++;return ue(t.events,M+1,0,t.events.slice(P)),t.events.length=j,u(z)}return l(z)}function u(z){if(r===n.length){if(!i)return f(z);if(i.currentConstruct&&i.currentConstruct.concrete)return h(z);t.interrupt=!!(i.currentConstruct&&!i._gfmTableDynamicInterruptHack);}return t.containerState={},e.check(bl,p,c)(z)}function p(z){return i&&S(),y(r),f(z)}function c(z){return t.parser.lazy[t.now().line]=r!==n.length,a=t.now().offset,h(z)}function f(z){return t.containerState={},e.attempt(bl,m,h)(z)}function m(z){return r++,n.push([t.currentConstruct,t.containerState]),f(z)}function h(z){if(z===null){i&&S(),y(0),e.consume(z);return}return i=i||t.parser.flow(t.now()),e.enter("chunkFlow",{_tokenizer:i,contentType:"flow",previous:o}),v(z)}function v(z){if(z===null){_(e.exit("chunkFlow"),true),y(0),e.consume(z);return}return I(z)?(e.consume(z),_(e.exit("chunkFlow")),r=0,t.interrupt=void 0,l):(e.consume(z),v)}function _(z,P){let M=t.sliceStream(z);if(P&&M.push(null),z.previous=o,o&&(o.next=z),o=z,i.defineSkip(z.start),i.write(M),t.parser.lazy[z.start.line]){let k=i.events.length;for(;k--;)if(i.events[k][1].start.offset<a&&(!i.events[k][1].end||i.events[k][1].end.offset>a))return;let j=t.events.length,$=j,W,w;for(;$--;)if(t.events[$][0]==="exit"&&t.events[$][1].type==="chunkFlow"){if(W){w=t.events[$][1].end;break}W=true;}for(y(r),k=j;k<t.events.length;)t.events[k][1].end={...w},k++;ue(t.events,$+1,0,t.events.slice(j)),t.events.length=k;}}function y(z){let P=n.length;for(;P-- >z;){let M=n[P];t.containerState=M[1],M[0].exit.call(t,e);}n.length=z;}function S(){i.write([null]),o=void 0,i=void 0,t.containerState._closeFlow=void 0;}}function Bp(e,t,n){return D(e,e.attempt(this.parser.constructs.document,t,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function qe(e){if(e===null||K(e)||Ue(e))return 1;if(ht(e))return 2}function rt(e,t,n){let r=[],i=-1;for(;++i<e.length;){let o=e[i].resolveAll;o&&!r.includes(o)&&(t=o(t,n),r.push(o));}return t}var nn={name:"attention",resolveAll:Hp,tokenize:jp};function Hp(e,t){let n=-1,r,i,o,a,l,s,u,p;for(;++n<e.length;)if(e[n][0]==="enter"&&e[n][1].type==="attentionSequence"&&e[n][1]._close){for(r=n;r--;)if(e[r][0]==="exit"&&e[r][1].type==="attentionSequence"&&e[r][1]._open&&t.sliceSerialize(e[r][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[r][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[r][1].end.offset-e[r][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;s=e[r][1].end.offset-e[r][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1;let c={...e[r][1].end},f={...e[n][1].start};wl(c,-s),wl(f,s),a={type:s>1?"strongSequence":"emphasisSequence",start:c,end:{...e[r][1].end}},l={type:s>1?"strongSequence":"emphasisSequence",start:{...e[n][1].start},end:f},o={type:s>1?"strongText":"emphasisText",start:{...e[r][1].end},end:{...e[n][1].start}},i={type:s>1?"strong":"emphasis",start:{...a.start},end:{...l.end}},e[r][1].end={...a.start},e[n][1].start={...l.end},u=[],e[r][1].end.offset-e[r][1].start.offset&&(u=ke(u,[["enter",e[r][1],t],["exit",e[r][1],t]])),u=ke(u,[["enter",i,t],["enter",a,t],["exit",a,t],["enter",o,t]]),u=ke(u,rt(t.parser.constructs.insideSpan.null,e.slice(r+1,n),t)),u=ke(u,[["exit",o,t],["enter",l,t],["exit",l,t],["exit",i,t]]),e[n][1].end.offset-e[n][1].start.offset?(p=2,u=ke(u,[["enter",e[n][1],t],["exit",e[n][1],t]])):p=0,ue(e,r-1,n-r+3,u),n=r+u.length-p-2;break}}for(n=-1;++n<e.length;)e[n][1].type==="attentionSequence"&&(e[n][1].type="data");return e}function jp(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=qe(r),o;return a;function a(s){return o=s,e.enter("attentionSequence"),l(s)}function l(s){if(s===o)return e.consume(s),l;let u=e.exit("attentionSequence"),p=qe(s),c=!p||p===2&&i||n.includes(s),f=!i||i===2&&p||n.includes(r);return u._open=!!(o===42?c:c&&(i||!f)),u._close=!!(o===42?f:f&&(p||!c)),t(s)}}function wl(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t;}var ri={name:"autolink",tokenize:Vp};function Vp(e,t,n){let r=0;return i;function i(m){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),o}function o(m){return pe(m)?(e.consume(m),a):m===64?n(m):u(m)}function a(m){return m===43||m===45||m===46||ae(m)?(r=1,l(m)):u(m)}function l(m){return m===58?(e.consume(m),r=0,s):(m===43||m===45||m===46||ae(m))&&r++<32?(e.consume(m),l):(r=0,u(m))}function s(m){return m===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):m===null||m===32||m===60||dt(m)?n(m):(e.consume(m),s)}function u(m){return m===64?(e.consume(m),p):hl(m)?(e.consume(m),u):n(m)}function p(m){return ae(m)?c(m):n(m)}function c(m){return m===46?(e.consume(m),r=0,p):m===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):f(m)}function f(m){if((m===45||ae(m))&&r++<63){let h=m===45?f:c;return e.consume(m),h}return n(m)}}var Be={partial:true,tokenize:Wp};function Wp(e,t,n){return r;function r(o){return F(o)?D(e,i,"linePrefix")(o):i(o)}function i(o){return o===null||I(o)?t(o):n(o)}}var Vn={continuation:{tokenize:qp},exit:Kp,name:"blockQuote",tokenize:$p};function $p(e,t,n){let r=this;return i;function i(a){if(a===62){let l=r.containerState;return l.open||(e.enter("blockQuote",{_container:true}),l.open=true),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(a),e.exit("blockQuoteMarker"),o}return n(a)}function o(a){return F(a)?(e.enter("blockQuotePrefixWhitespace"),e.consume(a),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(a))}}function qp(e,t,n){let r=this;return i;function i(a){return F(a)?D(e,o,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(a):o(a)}function o(a){return e.attempt(Vn,t,n)(a)}}function Kp(e){e.exit("blockQuote");}var Wn={name:"characterEscape",tokenize:Yp};function Yp(e,t,n){return r;function r(o){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(o),e.exit("escapeMarker"),i}function i(o){return vl(o)?(e.enter("characterEscapeValue"),e.consume(o),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):n(o)}}var $n={name:"characterReference",tokenize:Xp};function Xp(e,t,n){let r=this,i=0,o,a;return l;function l(c){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(c),e.exit("characterReferenceMarker"),s}function s(c){return c===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(c),e.exit("characterReferenceMarkerNumeric"),u):(e.enter("characterReferenceValue"),o=31,a=ae,p(c))}function u(c){return c===88||c===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(c),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),o=6,a=gl,p):(e.enter("characterReferenceValue"),o=7,a=tn,p(c))}function p(c){if(c===59&&i){let f=e.exit("characterReferenceValue");return a===ae&&!Mt(r.sliceSerialize(f))?n(c):(e.enter("characterReferenceMarker"),e.consume(c),e.exit("characterReferenceMarker"),e.exit("characterReference"),t)}return a(c)&&i++<o?(e.consume(c),p):n(c)}}var kl={partial:true,tokenize:Jp},qn={concrete:true,name:"codeFenced",tokenize:Gp};function Gp(e,t,n){let r=this,i={partial:true,tokenize:M},o=0,a=0,l;return s;function s(k){return u(k)}function u(k){let j=r.events[r.events.length-1];return o=j&&j[1].type==="linePrefix"?j[2].sliceSerialize(j[1],true).length:0,l=k,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),p(k)}function p(k){return k===l?(a++,e.consume(k),p):a<3?n(k):(e.exit("codeFencedFenceSequence"),F(k)?D(e,c,"whitespace")(k):c(k))}function c(k){return k===null||I(k)?(e.exit("codeFencedFence"),r.interrupt?t(k):e.check(kl,v,P)(k)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),f(k))}function f(k){return k===null||I(k)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),c(k)):F(k)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),D(e,m,"whitespace")(k)):k===96&&k===l?n(k):(e.consume(k),f)}function m(k){return k===null||I(k)?c(k):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),h(k))}function h(k){return k===null||I(k)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),c(k)):k===96&&k===l?n(k):(e.consume(k),h)}function v(k){return e.attempt(i,P,_)(k)}function _(k){return e.enter("lineEnding"),e.consume(k),e.exit("lineEnding"),y}function y(k){return o>0&&F(k)?D(e,S,"linePrefix",o+1)(k):S(k)}function S(k){return k===null||I(k)?e.check(kl,v,P)(k):(e.enter("codeFlowValue"),z(k))}function z(k){return k===null||I(k)?(e.exit("codeFlowValue"),S(k)):(e.consume(k),z)}function P(k){return e.exit("codeFenced"),t(k)}function M(k,j,$){let W=0;return w;function w(U){return k.enter("lineEnding"),k.consume(U),k.exit("lineEnding"),Q}function Q(U){return k.enter("codeFencedFence"),F(U)?D(k,X,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(U):X(U)}function X(U){return U===l?(k.enter("codeFencedFenceSequence"),L(U)):$(U)}function L(U){return U===l?(W++,k.consume(U),L):W>=a?(k.exit("codeFencedFenceSequence"),F(U)?D(k,V,"whitespace")(U):V(U)):$(U)}function V(U){return U===null||I(U)?(k.exit("codeFencedFence"),j(U)):$(U)}}}function Jp(e,t,n){let r=this;return i;function i(a){return a===null?n(a):(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}var rn={name:"codeIndented",tokenize:Zp},Qp={partial:true,tokenize:ef};function Zp(e,t,n){let r=this;return i;function i(u){return e.enter("codeIndented"),D(e,o,"linePrefix",5)(u)}function o(u){let p=r.events[r.events.length-1];return p&&p[1].type==="linePrefix"&&p[2].sliceSerialize(p[1],true).length>=4?a(u):n(u)}function a(u){return u===null?s(u):I(u)?e.attempt(Qp,a,s)(u):(e.enter("codeFlowValue"),l(u))}function l(u){return u===null||I(u)?(e.exit("codeFlowValue"),a(u)):(e.consume(u),l)}function s(u){return e.exit("codeIndented"),t(u)}}function ef(e,t,n){let r=this;return i;function i(a){return r.parser.lazy[r.now().line]?n(a):I(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),i):D(e,o,"linePrefix",5)(a)}function o(a){let l=r.events[r.events.length-1];return l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):I(a)?i(a):n(a)}}var ii={name:"codeText",previous:nf,resolve:tf,tokenize:rf};function tf(e){let t=e.length-4,n=3,r,i;if((e[n][1].type==="lineEnding"||e[n][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(r=n;++r<t;)if(e[r][1].type==="codeTextData"){e[n][1].type="codeTextPadding",e[t][1].type="codeTextPadding",n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!=="lineEnding"&&(i=r):(r===t||e[r][1].type==="lineEnding")&&(e[i][1].type="codeTextData",r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function nf(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function rf(e,t,n){let i=0,o,a;return l;function l(f){return e.enter("codeText"),e.enter("codeTextSequence"),s(f)}function s(f){return f===96?(e.consume(f),i++,s):(e.exit("codeTextSequence"),u(f))}function u(f){return f===null?n(f):f===32?(e.enter("space"),e.consume(f),e.exit("space"),u):f===96?(a=e.enter("codeTextSequence"),o=0,c(f)):I(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),u):(e.enter("codeTextData"),p(f))}function p(f){return f===null||f===32||f===96||I(f)?(e.exit("codeTextData"),u(f)):(e.consume(f),p)}function c(f){return f===96?(e.consume(f),o++,c):o===i?(e.exit("codeTextSequence"),e.exit("codeText"),t(f)):(a.type="codeTextData",p(f))}}var Kn=class{constructor(t){this.left=t?[...t]:[],this.right=[];}get(t){if(t<0||t>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+t+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return t<this.left.length?this.left[t]:this.right[this.right.length-t+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(t,n){let r=n??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(t,r):t>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-t+this.left.length).reverse():this.left.slice(t).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(t,n,r){let i=n||0;this.setCursor(Math.trunc(t));let o=this.right.splice(this.right.length-i,Number.POSITIVE_INFINITY);return r&&on(this.left,r),o.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(t){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(t);}pushMany(t){this.setCursor(Number.POSITIVE_INFINITY),on(this.left,t);}unshift(t){this.setCursor(0),this.right.push(t);}unshiftMany(t){this.setCursor(0),on(this.right,t.reverse());}setCursor(t){if(!(t===this.left.length||t>this.left.length&&this.right.length===0||t<0&&this.left.length===0))if(t<this.left.length){let n=this.left.splice(t,Number.POSITIVE_INFINITY);on(this.right,n.reverse());}else {let n=this.right.splice(this.left.length+this.right.length-t,Number.POSITIVE_INFINITY);on(this.left,n.reverse());}}};function on(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4;}function Yn(e){let t={},n=-1,r,i,o,a,l,s,u,p=new Kn(e);for(;++n<p.length;){for(;n in t;)n=t[n];if(r=p.get(n),n&&r[1].type==="chunkFlow"&&p.get(n-1)[1].type==="listItemPrefix"&&(s=r[1]._tokenizer.events,o=0,o<s.length&&s[o][1].type==="lineEndingBlank"&&(o+=2),o<s.length&&s[o][1].type==="content"))for(;++o<s.length&&s[o][1].type!=="content";)s[o][1].type==="chunkText"&&(s[o][1]._isInFirstContentOfListItem=true,o++);if(r[0]==="enter")r[1].contentType&&(Object.assign(t,of(p,n)),n=t[n],u=true);else if(r[1]._container){for(o=n,i=void 0;o--;)if(a=p.get(o),a[1].type==="lineEnding"||a[1].type==="lineEndingBlank")a[0]==="enter"&&(i&&(p.get(i)[1].type="lineEndingBlank"),a[1].type="lineEnding",i=o);else if(!(a[1].type==="linePrefix"||a[1].type==="listItemIndent"))break;i&&(r[1].end={...p.get(i)[1].start},l=p.slice(i,n),l.unshift(r),p.splice(i,n-i+1,l));}}return ue(e,0,Number.POSITIVE_INFINITY,p.slice(0)),!u}function of(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,o=[],a=n._tokenizer;a||(a=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(a._contentTypeTextTrailing=true));let l=a.events,s=[],u={},p,c,f=-1,m=n,h=0,v=0,_=[v];for(;m;){for(;e.get(++i)[1]!==m;);o.push(i),m._tokenizer||(p=r.sliceStream(m),m.next||p.push(null),c&&a.defineSkip(m.start),m._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=true),a.write(p),m._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=void 0)),c=m,m=m.next;}for(m=n;++f<l.length;)l[f][0]==="exit"&&l[f-1][0]==="enter"&&l[f][1].type===l[f-1][1].type&&l[f][1].start.line!==l[f][1].end.line&&(v=f+1,_.push(v),m._tokenizer=void 0,m.previous=void 0,m=m.next);for(a.events=[],m?(m._tokenizer=void 0,m.previous=void 0):_.pop(),f=_.length;f--;){let y=l.slice(_[f],_[f+1]),S=o.pop();s.push([S,S+y.length-1]),e.splice(S,2,y);}for(s.reverse(),f=-1;++f<s.length;)u[h+s[f][0]]=h+s[f][1],h+=s[f][1]-s[f][0]-1;return u}var oi={resolve:lf,tokenize:sf},af={partial:true,tokenize:uf};function lf(e){return Yn(e),e}function sf(e,t){let n;return r;function r(l){return e.enter("content"),n=e.enter("chunkContent",{contentType:"content"}),i(l)}function i(l){return l===null?o(l):I(l)?e.check(af,a,o)(l):(e.consume(l),i)}function o(l){return e.exit("chunkContent"),e.exit("content"),t(l)}function a(l){return e.consume(l),e.exit("chunkContent"),n.next=e.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,i}}function uf(e,t,n){let r=this;return i;function i(a){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),D(e,o,"linePrefix")}function o(a){if(a===null||I(a))return n(a);let l=r.events[r.events.length-1];return !r.parser.constructs.disable.null.includes("codeIndented")&&l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):e.interrupt(r.parser.constructs.flow,n,t)(a)}}function Xn(e,t,n,r,i,o,a,l,s){let u=s||Number.POSITIVE_INFINITY,p=0;return c;function c(y){return y===60?(e.enter(r),e.enter(i),e.enter(o),e.consume(y),e.exit(o),f):y===null||y===32||y===41||dt(y)?n(y):(e.enter(r),e.enter(a),e.enter(l),e.enter("chunkString",{contentType:"string"}),v(y))}function f(y){return y===62?(e.enter(o),e.consume(y),e.exit(o),e.exit(i),e.exit(r),t):(e.enter(l),e.enter("chunkString",{contentType:"string"}),m(y))}function m(y){return y===62?(e.exit("chunkString"),e.exit(l),f(y)):y===null||y===60||I(y)?n(y):(e.consume(y),y===92?h:m)}function h(y){return y===60||y===62||y===92?(e.consume(y),m):m(y)}function v(y){return !p&&(y===null||y===41||K(y))?(e.exit("chunkString"),e.exit(l),e.exit(a),e.exit(r),t(y)):p<u&&y===40?(e.consume(y),p++,v):y===41?(e.consume(y),p--,v):y===null||y===32||y===40||dt(y)?n(y):(e.consume(y),y===92?_:v)}function _(y){return y===40||y===41||y===92?(e.consume(y),v):v(y)}}function Gn(e,t,n,r,i,o){let a=this,l=0,s;return u;function u(m){return e.enter(r),e.enter(i),e.consume(m),e.exit(i),e.enter(o),p}function p(m){return l>999||m===null||m===91||m===93&&!s||m===94&&!l&&"_hiddenFootnoteSupport"in a.parser.constructs?n(m):m===93?(e.exit(o),e.enter(i),e.consume(m),e.exit(i),e.exit(r),t):I(m)?(e.enter("lineEnding"),e.consume(m),e.exit("lineEnding"),p):(e.enter("chunkString",{contentType:"string"}),c(m))}function c(m){return m===null||m===91||m===93||I(m)||l++>999?(e.exit("chunkString"),p(m)):(e.consume(m),s||(s=!F(m)),m===92?f:c)}function f(m){return m===91||m===92||m===93?(e.consume(m),l++,c):c(m)}}function Jn(e,t,n,r,i,o){let a;return l;function l(f){return f===34||f===39||f===40?(e.enter(r),e.enter(i),e.consume(f),e.exit(i),a=f===40?41:f,s):n(f)}function s(f){return f===a?(e.enter(i),e.consume(f),e.exit(i),e.exit(r),t):(e.enter(o),u(f))}function u(f){return f===a?(e.exit(o),s(a)):f===null?n(f):I(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),D(e,u,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),p(f))}function p(f){return f===a||f===null||I(f)?(e.exit("chunkString"),u(f)):(e.consume(f),f===92?c:p)}function c(f){return f===a||f===92?(e.consume(f),p):p(f)}}function gt(e,t){let n;return r;function r(i){return I(i)?(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),n=true,r):F(i)?D(e,r,n?"linePrefix":"lineSuffix")(i):t(i)}}var ai={name:"definition",tokenize:pf},cf={partial:true,tokenize:ff};function pf(e,t,n){let r=this,i;return o;function o(m){return e.enter("definition"),a(m)}function a(m){return Gn.call(r,e,l,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(m)}function l(m){return i=ve(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),m===58?(e.enter("definitionMarker"),e.consume(m),e.exit("definitionMarker"),s):n(m)}function s(m){return K(m)?gt(e,u)(m):u(m)}function u(m){return Xn(e,p,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(m)}function p(m){return e.attempt(cf,c,c)(m)}function c(m){return F(m)?D(e,f,"whitespace")(m):f(m)}function f(m){return m===null||I(m)?(e.exit("definition"),r.parser.defined.push(i),t(m)):n(m)}}function ff(e,t,n){return r;function r(l){return K(l)?gt(e,i)(l):n(l)}function i(l){return Jn(e,o,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(l)}function o(l){return F(l)?D(e,a,"whitespace")(l):a(l)}function a(l){return l===null||I(l)?t(l):n(l)}}var li={name:"hardBreakEscape",tokenize:mf};function mf(e,t,n){return r;function r(o){return e.enter("hardBreakEscape"),e.consume(o),i}function i(o){return I(o)?(e.exit("hardBreakEscape"),t(o)):n(o)}}var si={name:"headingAtx",resolve:df,tokenize:hf};function df(e,t){let n=e.length-2,r=3,i,o;return e[r][1].type==="whitespace"&&(r+=2),n-2>r&&e[n][1].type==="whitespace"&&(n-=2),e[n][1].type==="atxHeadingSequence"&&(r===n-1||n-4>r&&e[n-2][1].type==="whitespace")&&(n-=r+1===n?2:4),n>r&&(i={type:"atxHeadingText",start:e[r][1].start,end:e[n][1].end},o={type:"chunkText",start:e[r][1].start,end:e[n][1].end,contentType:"text"},ue(e,r,n-r+1,[["enter",i,t],["enter",o,t],["exit",o,t],["exit",i,t]])),e}function hf(e,t,n){let r=0;return i;function i(p){return e.enter("atxHeading"),o(p)}function o(p){return e.enter("atxHeadingSequence"),a(p)}function a(p){return p===35&&r++<6?(e.consume(p),a):p===null||K(p)?(e.exit("atxHeadingSequence"),l(p)):n(p)}function l(p){return p===35?(e.enter("atxHeadingSequence"),s(p)):p===null||I(p)?(e.exit("atxHeading"),t(p)):F(p)?D(e,l,"whitespace")(p):(e.enter("atxHeadingText"),u(p))}function s(p){return p===35?(e.consume(p),s):(e.exit("atxHeadingSequence"),l(p))}function u(p){return p===null||p===35||K(p)?(e.exit("atxHeadingText"),l(p)):(e.consume(p),u)}}var _l=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],ui=["pre","script","style","textarea"];var ci={concrete:true,name:"htmlFlow",resolveTo:yf,tokenize:bf},gf={partial:true,tokenize:wf},vf={partial:true,tokenize:xf};function yf(e){let t=e.length;for(;t--&&!(e[t][0]==="enter"&&e[t][1].type==="htmlFlow"););return t>1&&e[t-2][1].type==="linePrefix"&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function bf(e,t,n){let r=this,i,o,a,l,s;return u;function u(g){return p(g)}function p(g){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(g),c}function c(g){return g===33?(e.consume(g),f):g===47?(e.consume(g),o=true,v):g===63?(e.consume(g),i=3,r.interrupt?t:d):pe(g)?(e.consume(g),a=String.fromCharCode(g),_):n(g)}function f(g){return g===45?(e.consume(g),i=2,m):g===91?(e.consume(g),i=5,l=0,h):pe(g)?(e.consume(g),i=4,r.interrupt?t:d):n(g)}function m(g){return g===45?(e.consume(g),r.interrupt?t:d):n(g)}function h(g){let be="CDATA[";return g===be.charCodeAt(l++)?(e.consume(g),l===be.length?r.interrupt?t:X:h):n(g)}function v(g){return pe(g)?(e.consume(g),a=String.fromCharCode(g),_):n(g)}function _(g){if(g===null||g===47||g===62||K(g)){let be=g===47,je=a.toLowerCase();return !be&&!o&&ui.includes(je)?(i=1,r.interrupt?t(g):X(g)):_l.includes(a.toLowerCase())?(i=6,be?(e.consume(g),y):r.interrupt?t(g):X(g)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(g):o?S(g):z(g))}return g===45||ae(g)?(e.consume(g),a+=String.fromCharCode(g),_):n(g)}function y(g){return g===62?(e.consume(g),r.interrupt?t:X):n(g)}function S(g){return F(g)?(e.consume(g),S):w(g)}function z(g){return g===47?(e.consume(g),w):g===58||g===95||pe(g)?(e.consume(g),P):F(g)?(e.consume(g),z):w(g)}function P(g){return g===45||g===46||g===58||g===95||ae(g)?(e.consume(g),P):M(g)}function M(g){return g===61?(e.consume(g),k):F(g)?(e.consume(g),M):z(g)}function k(g){return g===null||g===60||g===61||g===62||g===96?n(g):g===34||g===39?(e.consume(g),s=g,j):F(g)?(e.consume(g),k):$(g)}function j(g){return g===s?(e.consume(g),s=null,W):g===null||I(g)?n(g):(e.consume(g),j)}function $(g){return g===null||g===34||g===39||g===47||g===60||g===61||g===62||g===96||K(g)?M(g):(e.consume(g),$)}function W(g){return g===47||g===62||F(g)?z(g):n(g)}function w(g){return g===62?(e.consume(g),Q):n(g)}function Q(g){return g===null||I(g)?X(g):F(g)?(e.consume(g),Q):n(g)}function X(g){return g===45&&i===2?(e.consume(g),G):g===60&&i===1?(e.consume(g),ne):g===62&&i===4?(e.consume(g),J):g===63&&i===3?(e.consume(g),d):g===93&&i===5?(e.consume(g),de):I(g)&&(i===6||i===7)?(e.exit("htmlFlowData"),e.check(gf,_e,L)(g)):g===null||I(g)?(e.exit("htmlFlowData"),L(g)):(e.consume(g),X)}function L(g){return e.check(vf,V,_e)(g)}function V(g){return e.enter("lineEnding"),e.consume(g),e.exit("lineEnding"),U}function U(g){return g===null||I(g)?L(g):(e.enter("htmlFlowData"),X(g))}function G(g){return g===45?(e.consume(g),d):X(g)}function ne(g){return g===47?(e.consume(g),a="",me):X(g)}function me(g){if(g===62){let be=a.toLowerCase();return ui.includes(be)?(e.consume(g),J):X(g)}return pe(g)&&a.length<8?(e.consume(g),a+=String.fromCharCode(g),me):X(g)}function de(g){return g===93?(e.consume(g),d):X(g)}function d(g){return g===62?(e.consume(g),J):g===45&&i===2?(e.consume(g),d):X(g)}function J(g){return g===null||I(g)?(e.exit("htmlFlowData"),_e(g)):(e.consume(g),J)}function _e(g){return e.exit("htmlFlow"),t(g)}}function xf(e,t,n){let r=this;return i;function i(a){return I(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o):n(a)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}function wf(e,t,n){return r;function r(i){return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),e.attempt(Be,t,n)}}var pi={name:"htmlText",tokenize:kf};function kf(e,t,n){let r=this,i,o,a;return l;function l(d){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(d),s}function s(d){return d===33?(e.consume(d),u):d===47?(e.consume(d),M):d===63?(e.consume(d),z):pe(d)?(e.consume(d),$):n(d)}function u(d){return d===45?(e.consume(d),p):d===91?(e.consume(d),o=0,h):pe(d)?(e.consume(d),S):n(d)}function p(d){return d===45?(e.consume(d),m):n(d)}function c(d){return d===null?n(d):d===45?(e.consume(d),f):I(d)?(a=c,ne(d)):(e.consume(d),c)}function f(d){return d===45?(e.consume(d),m):c(d)}function m(d){return d===62?G(d):d===45?f(d):c(d)}function h(d){let J="CDATA[";return d===J.charCodeAt(o++)?(e.consume(d),o===J.length?v:h):n(d)}function v(d){return d===null?n(d):d===93?(e.consume(d),_):I(d)?(a=v,ne(d)):(e.consume(d),v)}function _(d){return d===93?(e.consume(d),y):v(d)}function y(d){return d===62?G(d):d===93?(e.consume(d),y):v(d)}function S(d){return d===null||d===62?G(d):I(d)?(a=S,ne(d)):(e.consume(d),S)}function z(d){return d===null?n(d):d===63?(e.consume(d),P):I(d)?(a=z,ne(d)):(e.consume(d),z)}function P(d){return d===62?G(d):z(d)}function M(d){return pe(d)?(e.consume(d),k):n(d)}function k(d){return d===45||ae(d)?(e.consume(d),k):j(d)}function j(d){return I(d)?(a=j,ne(d)):F(d)?(e.consume(d),j):G(d)}function $(d){return d===45||ae(d)?(e.consume(d),$):d===47||d===62||K(d)?W(d):n(d)}function W(d){return d===47?(e.consume(d),G):d===58||d===95||pe(d)?(e.consume(d),w):I(d)?(a=W,ne(d)):F(d)?(e.consume(d),W):G(d)}function w(d){return d===45||d===46||d===58||d===95||ae(d)?(e.consume(d),w):Q(d)}function Q(d){return d===61?(e.consume(d),X):I(d)?(a=Q,ne(d)):F(d)?(e.consume(d),Q):W(d)}function X(d){return d===null||d===60||d===61||d===62||d===96?n(d):d===34||d===39?(e.consume(d),i=d,L):I(d)?(a=X,ne(d)):F(d)?(e.consume(d),X):(e.consume(d),V)}function L(d){return d===i?(e.consume(d),i=void 0,U):d===null?n(d):I(d)?(a=L,ne(d)):(e.consume(d),L)}function V(d){return d===null||d===34||d===39||d===60||d===61||d===96?n(d):d===47||d===62||K(d)?W(d):(e.consume(d),V)}function U(d){return d===47||d===62||K(d)?W(d):n(d)}function G(d){return d===62?(e.consume(d),e.exit("htmlTextData"),e.exit("htmlText"),t):n(d)}function ne(d){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(d),e.exit("lineEnding"),me}function me(d){return F(d)?D(e,de,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(d):de(d)}function de(d){return e.enter("htmlTextData"),a(d)}}var vt={name:"labelEnd",resolveAll:Cf,resolveTo:Ef,tokenize:Af},_f={tokenize:If},zf={tokenize:Tf},Sf={tokenize:Pf};function Cf(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){let i=r.type==="labelImage"?4:2;r.type="data",t+=i;}}return e.length!==n.length&&ue(e,0,e.length,n),e}function Ef(e,t){let n=e.length,r=0,i,o,a,l;for(;n--;)if(i=e[n][1],o){if(i.type==="link"||i.type==="labelLink"&&i._inactive)break;e[n][0]==="enter"&&i.type==="labelLink"&&(i._inactive=true);}else if(a){if(e[n][0]==="enter"&&(i.type==="labelImage"||i.type==="labelLink")&&!i._balanced&&(o=n,i.type!=="labelLink")){r=2;break}}else i.type==="labelEnd"&&(a=n);let s={type:e[o][1].type==="labelLink"?"link":"image",start:{...e[o][1].start},end:{...e[e.length-1][1].end}},u={type:"label",start:{...e[o][1].start},end:{...e[a][1].end}},p={type:"labelText",start:{...e[o+r+2][1].end},end:{...e[a-2][1].start}};return l=[["enter",s,t],["enter",u,t]],l=ke(l,e.slice(o+1,o+r+3)),l=ke(l,[["enter",p,t]]),l=ke(l,rt(t.parser.constructs.insideSpan.null,e.slice(o+r+4,a-3),t)),l=ke(l,[["exit",p,t],e[a-2],e[a-1],["exit",u,t]]),l=ke(l,e.slice(a+1)),l=ke(l,[["exit",s,t]]),ue(e,o,e.length,l),e}function Af(e,t,n){let r=this,i=r.events.length,o,a;for(;i--;)if((r.events[i][1].type==="labelImage"||r.events[i][1].type==="labelLink")&&!r.events[i][1]._balanced){o=r.events[i][1];break}return l;function l(f){return o?o._inactive?c(f):(a=r.parser.defined.includes(ve(r.sliceSerialize({start:o.end,end:r.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(f),e.exit("labelMarker"),e.exit("labelEnd"),s):n(f)}function s(f){return f===40?e.attempt(_f,p,a?p:c)(f):f===91?e.attempt(zf,p,a?u:c)(f):a?p(f):c(f)}function u(f){return e.attempt(Sf,p,c)(f)}function p(f){return t(f)}function c(f){return o._balanced=true,n(f)}}function If(e,t,n){return r;function r(c){return e.enter("resource"),e.enter("resourceMarker"),e.consume(c),e.exit("resourceMarker"),i}function i(c){return K(c)?gt(e,o)(c):o(c)}function o(c){return c===41?p(c):Xn(e,a,l,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(c)}function a(c){return K(c)?gt(e,s)(c):p(c)}function l(c){return n(c)}function s(c){return c===34||c===39||c===40?Jn(e,u,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(c):p(c)}function u(c){return K(c)?gt(e,p)(c):p(c)}function p(c){return c===41?(e.enter("resourceMarker"),e.consume(c),e.exit("resourceMarker"),e.exit("resource"),t):n(c)}}function Tf(e,t,n){let r=this;return i;function i(l){return Gn.call(r,e,o,a,"reference","referenceMarker","referenceString")(l)}function o(l){return r.parser.defined.includes(ve(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(l):n(l)}function a(l){return n(l)}}function Pf(e,t,n){return r;function r(o){return e.enter("reference"),e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),i}function i(o){return o===93?(e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),e.exit("reference"),t):n(o)}}var fi={name:"labelStartImage",resolveAll:vt.resolveAll,tokenize:Lf};function Lf(e,t,n){let r=this;return i;function i(l){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(l),e.exit("labelImageMarker"),o}function o(l){return l===91?(e.enter("labelMarker"),e.consume(l),e.exit("labelMarker"),e.exit("labelImage"),a):n(l)}function a(l){return l===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(l):t(l)}}var mi={name:"labelStartLink",resolveAll:vt.resolveAll,tokenize:Mf};function Mf(e,t,n){let r=this;return i;function i(a){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(a),e.exit("labelMarker"),e.exit("labelLink"),o}function o(a){return a===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(a):t(a)}}var an={name:"lineEnding",tokenize:Rf};function Rf(e,t){return n;function n(r){return e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),D(e,t,"linePrefix")}}var yt={name:"thematicBreak",tokenize:Nf};function Nf(e,t,n){let r=0,i;return o;function o(u){return e.enter("thematicBreak"),a(u)}function a(u){return i=u,l(u)}function l(u){return u===i?(e.enter("thematicBreakSequence"),s(u)):r>=3&&(u===null||I(u))?(e.exit("thematicBreak"),t(u)):n(u)}function s(u){return u===i?(e.consume(u),r++,s):(e.exit("thematicBreakSequence"),F(u)?D(e,l,"whitespace")(u):l(u))}}var ye={continuation:{tokenize:Uf},exit:Hf,name:"list",tokenize:Ff},Df={partial:true,tokenize:jf},Of={partial:true,tokenize:Bf};function Ff(e,t,n){let r=this,i=r.events[r.events.length-1],o=i&&i[1].type==="linePrefix"?i[2].sliceSerialize(i[1],true).length:0,a=0;return l;function l(m){let h=r.containerState.type||(m===42||m===43||m===45?"listUnordered":"listOrdered");if(h==="listUnordered"?!r.containerState.marker||m===r.containerState.marker:tn(m)){if(r.containerState.type||(r.containerState.type=h,e.enter(h,{_container:true})),h==="listUnordered")return e.enter("listItemPrefix"),m===42||m===45?e.check(yt,n,u)(m):u(m);if(!r.interrupt||m===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),s(m)}return n(m)}function s(m){return tn(m)&&++a<10?(e.consume(m),s):(!r.interrupt||a<2)&&(r.containerState.marker?m===r.containerState.marker:m===41||m===46)?(e.exit("listItemValue"),u(m)):n(m)}function u(m){return e.enter("listItemMarker"),e.consume(m),e.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||m,e.check(Be,r.interrupt?n:p,e.attempt(Df,f,c))}function p(m){return r.containerState.initialBlankLine=true,o++,f(m)}function c(m){return F(m)?(e.enter("listItemPrefixWhitespace"),e.consume(m),e.exit("listItemPrefixWhitespace"),f):n(m)}function f(m){return r.containerState.size=o+r.sliceSerialize(e.exit("listItemPrefix"),true).length,t(m)}}function Uf(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(Be,i,o);function i(l){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,D(e,t,"listItemIndent",r.containerState.size+1)(l)}function o(l){return r.containerState.furtherBlankLines||!F(l)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,a(l)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(Of,t,a)(l))}function a(l){return r.containerState._closeFlow=true,r.interrupt=void 0,D(e,e.attempt(ye,t,n),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(l)}}function Bf(e,t,n){let r=this;return D(e,i,"listItemIndent",r.containerState.size+1);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="listItemIndent"&&a[2].sliceSerialize(a[1],true).length===r.containerState.size?t(o):n(o)}}function Hf(e){e.exit(this.containerState.type);}function jf(e,t,n){let r=this;return D(e,i,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function i(o){let a=r.events[r.events.length-1];return !F(o)&&a&&a[1].type==="listItemPrefixWhitespace"?t(o):n(o)}}var Qn={name:"setextUnderline",resolveTo:Vf,tokenize:Wf};function Vf(e,t){let n=e.length,r,i,o;for(;n--;)if(e[n][0]==="enter"){if(e[n][1].type==="content"){r=n;break}e[n][1].type==="paragraph"&&(i=n);}else e[n][1].type==="content"&&e.splice(n,1),!o&&e[n][1].type==="definition"&&(o=n);let a={type:"setextHeading",start:{...e[r][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",o?(e.splice(i,0,["enter",a,t]),e.splice(o+1,0,["exit",e[r][1],t]),e[r][1].end={...e[o][1].end}):e[r][1]=a,e.push(["exit",a,t]),e}function Wf(e,t,n){let r=this,i;return o;function o(u){let p=r.events.length,c;for(;p--;)if(r.events[p][1].type!=="lineEnding"&&r.events[p][1].type!=="linePrefix"&&r.events[p][1].type!=="content"){c=r.events[p][1].type==="paragraph";break}return !r.parser.lazy[r.now().line]&&(r.interrupt||c)?(e.enter("setextHeadingLine"),i=u,a(u)):n(u)}function a(u){return e.enter("setextHeadingLineSequence"),l(u)}function l(u){return u===i?(e.consume(u),l):(e.exit("setextHeadingLineSequence"),F(u)?D(e,s,"lineSuffix")(u):s(u))}function s(u){return u===null||I(u)?(e.exit("setextHeadingLine"),t(u)):n(u)}}var zl={tokenize:$f};function $f(e){let t=this,n=e.attempt(Be,r,e.attempt(this.parser.constructs.flowInitial,i,D(e,e.attempt(this.parser.constructs.flow,i,e.attempt(oi,i)),"linePrefix")));return n;function r(o){if(o===null){e.consume(o);return}return e.enter("lineEndingBlank"),e.consume(o),e.exit("lineEndingBlank"),t.currentConstruct=void 0,n}function i(o){if(o===null){e.consume(o);return}return e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),t.currentConstruct=void 0,n}}var Sl={resolveAll:Il()},Cl=Al("string"),El=Al("text");function Al(e){return {resolveAll:Il(e==="text"?qf:void 0),tokenize:t};function t(n){let r=this,i=this.parser.constructs[e],o=n.attempt(i,a,l);return a;function a(p){return u(p)?o(p):l(p)}function l(p){if(p===null){n.consume(p);return}return n.enter("data"),n.consume(p),s}function s(p){return u(p)?(n.exit("data"),o(p)):(n.consume(p),s)}function u(p){if(p===null)return  true;let c=i[p],f=-1;if(c)for(;++f<c.length;){let m=c[f];if(!m.previous||m.previous.call(r,r.previous))return  true}return  false}}}function Il(e){return t;function t(n,r){let i=-1,o;for(;++i<=n.length;)o===void 0?n[i]&&n[i][1].type==="data"&&(o=i,i++):(!n[i]||n[i][1].type!=="data")&&(i!==o+2&&(n[o][1].end=n[i-1][1].end,n.splice(o+2,i-o-2),i=o+2),o=void 0);return e?e(n,r):n}}function qf(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type==="lineEnding")&&e[n-1][1].type==="data"){let r=e[n-1][1],i=t.sliceStream(r),o=i.length,a=-1,l=0,s;for(;o--;){let u=i[o];if(typeof u=="string"){for(a=u.length;u.charCodeAt(a-1)===32;)l++,a--;if(a)break;a=-1;}else if(u===-2)s=true,l++;else if(u!==-1){o++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(l=0),l){let u={type:n===e.length||s||l<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:o?a:r.start._bufferIndex+a,_index:r.start._index+o,line:r.end.line,column:r.end.column-l,offset:r.end.offset-l},end:{...r.end}};r.end={...u.start},r.start.offset===r.end.offset?Object.assign(r,u):(e.splice(n,0,["enter",u,t],["exit",u,t]),n+=2);}n++;}return e}var di={};ko(di,{attentionMarkers:()=>em,contentInitial:()=>Yf,disable:()=>tm,document:()=>Kf,flow:()=>Gf,flowInitial:()=>Xf,insideSpan:()=>Zf,string:()=>Jf,text:()=>Qf});var Kf={42:ye,43:ye,45:ye,48:ye,49:ye,50:ye,51:ye,52:ye,53:ye,54:ye,55:ye,56:ye,57:ye,62:Vn},Yf={91:ai},Xf={[-2]:rn,[-1]:rn,32:rn},Gf={35:si,42:yt,45:[Qn,yt],60:ci,61:Qn,95:yt,96:qn,126:qn},Jf={38:$n,92:Wn},Qf={[-5]:an,[-4]:an,[-3]:an,33:fi,38:$n,42:nn,60:[ri,pi],91:mi,92:[li,Wn],93:vt,95:nn,96:ii},Zf={null:[nn,Sl]},em={null:[42,95]},tm={null:[]};function Tl(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},o=[],a=[],l=[],u={attempt:W(j),check:W($),consume:P,enter:M,exit:k,interrupt:W($,{interrupt:true})},p={code:null,containerState:{},defineSkip:y,events:[],now:_,parser:e,previous:null,sliceSerialize:h,sliceStream:v,write:m},c=t.tokenize.call(p,u);return t.resolveAll&&o.push(t),p;function m(L){return a=ke(a,L),S(),a[a.length-1]!==null?[]:(w(t,0),p.events=rt(o,p.events,p),p.events)}function h(L,V){return rm(v(L),V)}function v(L){return nm(a,L)}function _(){let{_bufferIndex:L,_index:V,line:U,column:G,offset:ne}=r;return {_bufferIndex:L,_index:V,line:U,column:G,offset:ne}}function y(L){i[L.line]=L.column,X();}function S(){let L;for(;r._index<a.length;){let V=a[r._index];if(typeof V=="string")for(L=r._index,r._bufferIndex<0&&(r._bufferIndex=0);r._index===L&&r._bufferIndex<V.length;)z(V.charCodeAt(r._bufferIndex));else z(V);}}function z(L){c=c(L);}function P(L){I(L)?(r.line++,r.column=1,r.offset+=L===-3?2:1,X()):L!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===a[r._index].length&&(r._bufferIndex=-1,r._index++)),p.previous=L;}function M(L,V){let U=V||{};return U.type=L,U.start=_(),p.events.push(["enter",U,p]),l.push(U),U}function k(L){let V=l.pop();return V.end=_(),p.events.push(["exit",V,p]),V}function j(L,V){w(L,V.from);}function $(L,V){V.restore();}function W(L,V){return U;function U(G,ne,me){let de,d,J,_e;return Array.isArray(G)?be(G):"tokenize"in G?be([G]):g(G);function g(ce){return Ye;function Ye(Ce){let Ie=Ce!==null&&ce[Ce],Te=Ce!==null&&ce.null,Ht=[...Array.isArray(Ie)?Ie:Ie?[Ie]:[],...Array.isArray(Te)?Te:Te?[Te]:[]];return be(Ht)(Ce)}}function be(ce){return de=ce,d=0,ce.length===0?me:je(ce[d])}function je(ce){return Ye;function Ye(Ce){return _e=Q(),J=ce,ce.partial||(p.currentConstruct=ce),ce.name&&p.parser.constructs.disable.null.includes(ce.name)?St():ce.tokenize.call(V?Object.assign(Object.create(p),V):p,u,zt,St)(Ce)}}function zt(ce){return L(J,_e),ne}function St(ce){return _e.restore(),++d<de.length?je(de[d]):me}}}function w(L,V){L.resolveAll&&!o.includes(L)&&o.push(L),L.resolve&&ue(p.events,V,p.events.length-V,L.resolve(p.events.slice(V),p)),L.resolveTo&&(p.events=L.resolveTo(p.events,p));}function Q(){let L=_(),V=p.previous,U=p.currentConstruct,G=p.events.length,ne=Array.from(l);return {from:G,restore:me};function me(){r=L,p.previous=V,p.currentConstruct=U,p.events.length=G,l=ne,X();}}function X(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1);}}function nm(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,o=t.end._bufferIndex,a;if(n===i)a=[e[n].slice(r,o)];else {if(a=e.slice(n,i),r>-1){let l=a[0];typeof l=="string"?a[0]=l.slice(r):a.shift();}o>0&&a.push(e[i].slice(0,o));}return a}function rm(e,t){let n=-1,r=[],i;for(;++n<e.length;){let o=e[n],a;if(typeof o=="string")a=o;else switch(o){case  -5:{a="\r";break}case  -4:{a=`
`;break}case  -3:{a=`\r
`;break}case  -2:{a=t?" ":"	";break}case  -1:{if(!t&&i)continue;a=" ";break}default:a=String.fromCharCode(o);}i=o===-2,r.push(a);}return r.join("")}function hi(e){let r={constructs:Hn([di,...(e||{}).extensions||[]]),content:i(yl),defined:[],document:i(xl),flow:i(zl),lazy:{},string:i(Cl),text:i(El)};return r;function i(o){return a;function a(l){return Tl(r,o,l)}}}function gi(e){for(;!Yn(e););return e}var Pl=/[\0\t\n\r]/g;function vi(){let e=1,t="",n=true,r;return i;function i(o,a,l){let s=[],u,p,c,f,m;for(o=t+(typeof o=="string"?o.toString():new TextDecoder(a||void 0).decode(o)),c=0,t="",n&&(o.charCodeAt(0)===65279&&c++,n=void 0);c<o.length;){if(Pl.lastIndex=c,u=Pl.exec(o),f=u&&u.index!==void 0?u.index:o.length,m=o.charCodeAt(f),!u){t=o.slice(c);break}if(m===10&&c===f&&r)s.push(-3),r=void 0;else switch(r&&(s.push(-5),r=void 0),c<f&&(s.push(o.slice(c,f)),e+=f-c),m){case 0:{s.push(65533),e++;break}case 9:{for(p=Math.ceil(e/4)*4,s.push(-2);e++<p;)s.push(-1);break}case 10:{s.push(-4),e=1;break}default:r=true,e=1;}c=f+1;}return l&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var im=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function Ll(e){return e.replace(im,om)}function om(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let i=n.charCodeAt(1),o=i===120||i===88;return jn(n.slice(o?2:1),o?16:10)}return Mt(n)||e}var Rl={}.hasOwnProperty;function yi(e,t,n){return t&&typeof t=="object"&&(n=t,t=void 0),am(n)(gi(hi(n).document().write(vi()(e,t,true))))}function am(e){let t={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:o(mn),autolinkProtocol:W,autolinkEmail:W,atxHeading:o(Xe),blockQuote:o(Ce),characterEscape:W,characterReference:W,codeFenced:o(Ie),codeFencedFenceInfo:a,codeFencedFenceMeta:a,codeIndented:o(Ie,a),codeText:o(Te,a),codeTextData:W,data:W,codeFlowValue:W,definition:o(Ht),definitionDestinationString:a,definitionLabelString:a,definitionTitleString:a,emphasis:o(fn),hardBreakEscape:o(lt),hardBreakTrailing:o(lt),htmlFlow:o(jt,a),htmlFlowData:W,htmlText:o(jt,a),htmlTextData:W,image:o(gr),label:a,link:o(mn),listItem:o(C),listItemValue:f,listOrdered:o(dn,c),listUnordered:o(dn),paragraph:o(T),reference:g,referenceString:a,resourceDestinationString:a,resourceTitleString:a,setextHeading:o(Xe),strong:o(O),thematicBreak:o(Y)},exit:{atxHeading:s(),atxHeadingSequence:M,autolink:s(),autolinkEmail:Ye,autolinkProtocol:ce,blockQuote:s(),characterEscapeValue:w,characterReferenceMarkerHexadecimal:je,characterReferenceMarkerNumeric:je,characterReferenceValue:zt,characterReference:St,codeFenced:s(_),codeFencedFence:v,codeFencedFenceInfo:m,codeFencedFenceMeta:h,codeFlowValue:w,codeIndented:s(y),codeText:s(U),codeTextData:w,data:w,definition:s(),definitionDestinationString:P,definitionLabelString:S,definitionTitleString:z,emphasis:s(),hardBreakEscape:s(X),hardBreakTrailing:s(X),htmlFlow:s(L),htmlFlowData:w,htmlText:s(V),htmlTextData:w,image:s(ne),label:de,labelText:me,lineEnding:Q,link:s(G),listItem:s(),listOrdered:s(),listUnordered:s(),paragraph:s(),referenceString:be,resourceDestinationString:d,resourceTitleString:J,resource:_e,setextHeading:s($),setextHeadingLineSequence:j,setextHeadingText:k,strong:s(),thematicBreak:s()}};Nl(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(b){let A={type:"root",children:[]},N={stack:[A],tokenStack:[],config:t,enter:l,exit:u,buffer:a,resume:p,data:n},q=[],Z=-1;for(;++Z<b.length;)if(b[Z][1].type==="listOrdered"||b[Z][1].type==="listUnordered")if(b[Z][0]==="enter")q.push(Z);else {let xe=q.pop();Z=i(b,xe,Z);}for(Z=-1;++Z<b.length;){let xe=t[b[Z][0]];Rl.call(xe,b[Z][1].type)&&xe[b[Z][1].type].call(Object.assign({sliceSerialize:b[Z][2].sliceSerialize},N),b[Z][1]);}if(N.tokenStack.length>0){let xe=N.tokenStack[N.tokenStack.length-1];(xe[1]||Ml).call(N,void 0,xe[0]);}for(A.position={start:it(b.length>0?b[0][1].start:{line:1,column:1,offset:0}),end:it(b.length>0?b[b.length-2][1].end:{line:1,column:1,offset:0})},Z=-1;++Z<t.transforms.length;)A=t.transforms[Z](A)||A;return A}function i(b,A,N){let q=A-1,Z=-1,xe=false,Pe,we,Le,st;for(;++q<=N;){let he=b[q];switch(he[1].type){case "listUnordered":case "listOrdered":case "blockQuote":{he[0]==="enter"?Z++:Z--,st=void 0;break}case "lineEndingBlank":{he[0]==="enter"&&(Pe&&!st&&!Z&&!Le&&(Le=q),st=void 0);break}case "linePrefix":case "listItemValue":case "listItemMarker":case "listItemPrefix":case "listItemPrefixWhitespace":break;default:st=void 0;}if(!Z&&he[0]==="enter"&&he[1].type==="listItemPrefix"||Z===-1&&he[0]==="exit"&&(he[1].type==="listUnordered"||he[1].type==="listOrdered")){if(Pe){let te=q;for(we=void 0;te--;){let re=b[te];if(re[1].type==="lineEnding"||re[1].type==="lineEndingBlank"){if(re[0]==="exit")continue;we&&(b[we][1].type="lineEndingBlank",xe=true),re[1].type="lineEnding",we=te;}else if(!(re[1].type==="linePrefix"||re[1].type==="blockQuotePrefix"||re[1].type==="blockQuotePrefixWhitespace"||re[1].type==="blockQuoteMarker"||re[1].type==="listItemIndent"))break}Le&&(!we||Le<we)&&(Pe._spread=true),Pe.end=Object.assign({},we?b[we][1].start:he[1].end),b.splice(we||q,0,["exit",Pe,he[2]]),q++,N++;}if(he[1].type==="listItemPrefix"){let te={type:"listItem",_spread:false,start:Object.assign({},he[1].start),end:void 0};Pe=te,b.splice(q,0,["enter",te,he[2]]),q++,N++,Le=void 0,st=true;}}}return b[A][1]._spread=xe,N}function o(b,A){return N;function N(q){l.call(this,b(q),q),A&&A.call(this,q);}}function a(){this.stack.push({type:"fragment",children:[]});}function l(b,A,N){this.stack[this.stack.length-1].children.push(b),this.stack.push(b),this.tokenStack.push([A,N||void 0]),b.position={start:it(A.start),end:void 0};}function s(b){return A;function A(N){b&&b.call(this,N),u.call(this,N);}}function u(b,A){let N=this.stack.pop(),q=this.tokenStack.pop();if(q)q[0].type!==b.type&&(A?A.call(this,b,q[0]):(q[1]||Ml).call(this,b,q[0]));else throw new Error("Cannot close `"+b.type+"` ("+tt({start:b.start,end:b.end})+"): it\u2019s not open");N.position.end=it(b.end);}function p(){return mt(this.stack.pop())}function c(){this.data.expectingFirstListItemValue=true;}function f(b){if(this.data.expectingFirstListItemValue){let A=this.stack[this.stack.length-2];A.start=Number.parseInt(this.sliceSerialize(b),10),this.data.expectingFirstListItemValue=void 0;}}function m(){let b=this.resume(),A=this.stack[this.stack.length-1];A.lang=b;}function h(){let b=this.resume(),A=this.stack[this.stack.length-1];A.meta=b;}function v(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=true);}function _(){let b=this.resume(),A=this.stack[this.stack.length-1];A.value=b.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0;}function y(){let b=this.resume(),A=this.stack[this.stack.length-1];A.value=b.replace(/(\r?\n|\r)$/g,"");}function S(b){let A=this.resume(),N=this.stack[this.stack.length-1];N.label=A,N.identifier=ve(this.sliceSerialize(b)).toLowerCase();}function z(){let b=this.resume(),A=this.stack[this.stack.length-1];A.title=b;}function P(){let b=this.resume(),A=this.stack[this.stack.length-1];A.url=b;}function M(b){let A=this.stack[this.stack.length-1];if(!A.depth){let N=this.sliceSerialize(b).length;A.depth=N;}}function k(){this.data.setextHeadingSlurpLineEnding=true;}function j(b){let A=this.stack[this.stack.length-1];A.depth=this.sliceSerialize(b).codePointAt(0)===61?1:2;}function $(){this.data.setextHeadingSlurpLineEnding=void 0;}function W(b){let N=this.stack[this.stack.length-1].children,q=N[N.length-1];(!q||q.type!=="text")&&(q=R(),q.position={start:it(b.start),end:void 0},N.push(q)),this.stack.push(q);}function w(b){let A=this.stack.pop();A.value+=this.sliceSerialize(b),A.position.end=it(b.end);}function Q(b){let A=this.stack[this.stack.length-1];if(this.data.atHardBreak){let N=A.children[A.children.length-1];N.position.end=it(b.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(A.type)&&(W.call(this,b),w.call(this,b));}function X(){this.data.atHardBreak=true;}function L(){let b=this.resume(),A=this.stack[this.stack.length-1];A.value=b;}function V(){let b=this.resume(),A=this.stack[this.stack.length-1];A.value=b;}function U(){let b=this.resume(),A=this.stack[this.stack.length-1];A.value=b;}function G(){let b=this.stack[this.stack.length-1];if(this.data.inReference){let A=this.data.referenceType||"shortcut";b.type+="Reference",b.referenceType=A,delete b.url,delete b.title;}else delete b.identifier,delete b.label;this.data.referenceType=void 0;}function ne(){let b=this.stack[this.stack.length-1];if(this.data.inReference){let A=this.data.referenceType||"shortcut";b.type+="Reference",b.referenceType=A,delete b.url,delete b.title;}else delete b.identifier,delete b.label;this.data.referenceType=void 0;}function me(b){let A=this.sliceSerialize(b),N=this.stack[this.stack.length-2];N.label=Ll(A),N.identifier=ve(A).toLowerCase();}function de(){let b=this.stack[this.stack.length-1],A=this.resume(),N=this.stack[this.stack.length-1];if(this.data.inReference=true,N.type==="link"){let q=b.children;N.children=q;}else N.alt=A;}function d(){let b=this.resume(),A=this.stack[this.stack.length-1];A.url=b;}function J(){let b=this.resume(),A=this.stack[this.stack.length-1];A.title=b;}function _e(){this.data.inReference=void 0;}function g(){this.data.referenceType="collapsed";}function be(b){let A=this.resume(),N=this.stack[this.stack.length-1];N.label=A,N.identifier=ve(this.sliceSerialize(b)).toLowerCase(),this.data.referenceType="full";}function je(b){this.data.characterReferenceType=b.type;}function zt(b){let A=this.sliceSerialize(b),N=this.data.characterReferenceType,q;N?(q=jn(A,N==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):q=Mt(A);let Z=this.stack[this.stack.length-1];Z.value+=q;}function St(b){let A=this.stack.pop();A.position.end=it(b.end);}function ce(b){w.call(this,b);let A=this.stack[this.stack.length-1];A.url=this.sliceSerialize(b);}function Ye(b){w.call(this,b);let A=this.stack[this.stack.length-1];A.url="mailto:"+this.sliceSerialize(b);}function Ce(){return {type:"blockquote",children:[]}}function Ie(){return {type:"code",lang:null,meta:null,value:""}}function Te(){return {type:"inlineCode",value:""}}function Ht(){return {type:"definition",identifier:"",label:null,title:null,url:""}}function fn(){return {type:"emphasis",children:[]}}function Xe(){return {type:"heading",depth:0,children:[]}}function lt(){return {type:"break"}}function jt(){return {type:"html",value:""}}function gr(){return {type:"image",title:null,url:"",alt:null}}function mn(){return {type:"link",title:null,url:"",children:[]}}function dn(b){return {type:"list",ordered:b.type==="listOrdered",start:null,spread:b._spread,children:[]}}function C(b){return {type:"listItem",spread:b._spread,checked:null,children:[]}}function T(){return {type:"paragraph",children:[]}}function O(){return {type:"strong",children:[]}}function R(){return {type:"text",value:""}}function Y(){return {type:"thematicBreak"}}}function it(e){return {line:e.line,column:e.column,offset:e.offset}}function Nl(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?Nl(e,r):lm(e,r);}}function lm(e,t){let n;for(n in t)if(Rl.call(t,n))switch(n){case "canContainEols":{let r=t[n];r&&e[n].push(...r);break}case "transforms":{let r=t[n];r&&e[n].push(...r);break}case "enter":case "exit":{let r=t[n];r&&Object.assign(e[n],r);break}}}function Ml(e,t){throw e?new Error("Cannot close `"+e.type+"` ("+tt({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+tt({start:t.start,end:t.end})+") is open"):new Error("Cannot close document, a token (`"+t.type+"`, "+tt({start:t.start,end:t.end})+") is still open")}function Zn(e){let t=this;t.parser=n;function n(r){return yi(r,{...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})}}function Dl(e,t){let n={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),true)};return e.patch(t,n),e.applyData(t,n)}function Ol(e,t){let n={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:"text",value:`
`}]}function Fl(e,t){let n=t.value?t.value+`
`:"",r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=["language-"+i[0]]);let o={type:"element",tagName:"code",properties:r,children:[{type:"text",value:n}]};return t.meta&&(o.data={meta:t.meta}),e.patch(t,o),o=e.applyData(t,o),o={type:"element",tagName:"pre",properties:{},children:[o]},e.patch(t,o),o}function Ul(e,t){let n={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Bl(e,t){let n={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Hl(e,t){let n=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=String(t.identifier).toUpperCase(),i=Ae(r.toLowerCase()),o=e.footnoteOrder.indexOf(r),a,l=e.footnoteCounts.get(r);l===void 0?(l=0,e.footnoteOrder.push(r),a=e.footnoteOrder.length):a=o+1,l+=1,e.footnoteCounts.set(r,l);let s={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+i,id:n+"fnref-"+i+(l>1?"-"+l:""),dataFootnoteRef:true,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(a)}]};e.patch(t,s);let u={type:"element",tagName:"sup",properties:{},children:[s]};return e.patch(t,u),e.applyData(t,u)}function jl(e,t){let n={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Vl(e,t){if(e.options.allowDangerousHtml){let n={type:"raw",value:t.value};return e.patch(t,n),e.applyData(t,n)}}function er(e,t){let n=t.referenceType,r="]";if(n==="collapsed"?r+="[]":n==="full"&&(r+="["+(t.label||t.identifier)+"]"),t.type==="imageReference")return [{type:"text",value:"!["+t.alt+r}];let i=e.all(t),o=i[0];o&&o.type==="text"?o.value="["+o.value:i.unshift({type:"text",value:"["});let a=i[i.length-1];return a&&a.type==="text"?a.value+=r:i.push({type:"text",value:r}),i}function Wl(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return er(e,t);let i={src:Ae(r.url||""),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"img",properties:i,children:[]};return e.patch(t,o),e.applyData(t,o)}function $l(e,t){let n={src:Ae(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"img",properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function ql(e,t){let n={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,n);let r={type:"element",tagName:"code",properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function Kl(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return er(e,t);let i={href:Ae(r.url||"")};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"a",properties:i,children:e.all(t)};return e.patch(t,o),e.applyData(t,o)}function Yl(e,t){let n={href:Ae(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"a",properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Xl(e,t,n){let r=e.all(t),i=n?sm(n):Gl(t),o={},a=[];if(typeof t.checked=="boolean"){let p=r[0],c;p&&p.type==="element"&&p.tagName==="p"?c=p:(c={type:"element",tagName:"p",properties:{},children:[]},r.unshift(c)),c.children.length>0&&c.children.unshift({type:"text",value:" "}),c.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:true},children:[]}),o.className=["task-list-item"];}let l=-1;for(;++l<r.length;){let p=r[l];(i||l!==0||p.type!=="element"||p.tagName!=="p")&&a.push({type:"text",value:`
`}),p.type==="element"&&p.tagName==="p"&&!i?a.push(...p.children):a.push(p);}let s=r[r.length-1];s&&(i||s.type!=="element"||s.tagName!=="p")&&a.push({type:"text",value:`
`});let u={type:"element",tagName:"li",properties:o,children:a};return e.patch(t,u),e.applyData(t,u)}function sm(e){let t=false;if(e.type==="list"){t=e.spread||false;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=Gl(n[r]);}return t}function Gl(e){let t=e.spread;return t??e.children.length>1}function Jl(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start=="number"&&t.start!==1&&(n.start=t.start);++i<r.length;){let a=r[i];if(a.type==="element"&&a.tagName==="li"&&a.properties&&Array.isArray(a.properties.className)&&a.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}let o={type:"element",tagName:t.ordered?"ol":"ul",properties:n,children:e.wrap(r,true)};return e.patch(t,o),e.applyData(t,o)}function Ql(e,t){let n={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Zl(e,t){let n={type:"root",children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function es(e,t){let n={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function ts(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let a={type:"element",tagName:"thead",properties:{},children:e.wrap([r],true)};e.patch(t.children[0],a),i.push(a);}if(n.length>0){let a={type:"element",tagName:"tbody",properties:{},children:e.wrap(n,true)},l=Lt(t.children[1]),s=Bn(t.children[t.children.length-1]);l&&s&&(a.position={start:l,end:s}),i.push(a);}let o={type:"element",tagName:"table",properties:{},children:e.wrap(i,true)};return e.patch(t,o),e.applyData(t,o)}function ns(e,t,n){let r=n?n.children:void 0,o=(r?r.indexOf(t):1)===0?"th":"td",a=n&&n.type==="table"?n.align:void 0,l=a?a.length:t.children.length,s=-1,u=[];for(;++s<l;){let c=t.children[s],f={},m=a?a[s]:void 0;m&&(f.align=m);let h={type:"element",tagName:o,properties:f,children:[]};c&&(h.children=e.all(c),e.patch(c,h),h=e.applyData(c,h)),u.push(h);}let p={type:"element",tagName:"tr",properties:{},children:e.wrap(u,true)};return e.patch(t,p),e.applyData(t,p)}function rs(e,t){let n={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function os(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,o=[];for(;r;)o.push(is(t.slice(i,r.index),i>0,true),r[0]),i=r.index+r[0].length,r=n.exec(t);return o.push(is(t.slice(i),i>0,false)),o.join("")}function is(e,t,n){let r=0,i=e.length;if(t){let o=e.codePointAt(r);for(;o===9||o===32;)r++,o=e.codePointAt(r);}if(n){let o=e.codePointAt(i-1);for(;o===9||o===32;)i--,o=e.codePointAt(i-1);}return i>r?e.slice(r,i):""}function as(e,t){let n={type:"text",value:os(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function ls(e,t){let n={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var ss={blockquote:Dl,break:Ol,code:Fl,delete:Ul,emphasis:Bl,footnoteReference:Hl,heading:jl,html:Vl,imageReference:Wl,image:$l,inlineCode:ql,linkReference:Kl,link:Yl,listItem:Xl,list:Jl,paragraph:Ql,root:Zl,strong:es,table:ts,tableCell:rs,tableRow:ns,text:as,thematicBreak:ls,toml:tr,yaml:tr,definition:tr,footnoteDefinition:tr};function tr(){}var{defineProperty:fm}=Object,ds=typeof self=="object"?self:globalThis,us=(e,t)=>{switch(e){case "Function":case "SharedWorker":case "Worker":case "eval":case "setInterval":case "setTimeout":throw new TypeError("unable to deserialize "+e)}return new ds[e](t)},mm=(e,t)=>{let n=(i,o)=>(e.set(o,i),i),r=i=>{if(e.has(i))return e.get(i);let[o,a]=t[i];switch(o){case 0:case  -1:return n(a,i);case 1:{let l=n([],i);for(let s of a)l.push(r(s));return l}case 2:{let l=n({},i);for(let[s,u]of a){let p=r(s),c=r(u);p==="__proto__"?fm(l,p,{value:c,configurable:true,enumerable:true,writable:true}):l[p]=c;}return l}case 3:return n(new Date(a),i);case 4:{let{source:l,flags:s}=a;return n(new RegExp(l,s),i)}case 5:{let l=n(new Map,i);for(let[s,u]of a)l.set(r(s),r(u));return l}case 6:{let l=n(new Set,i);for(let s of a)l.add(r(s));return l}case 7:{let{name:l,message:s}=a;return n(typeof ds[l]=="function"?us(l,s):new Error(s),i)}case 8:return n(BigInt(a),i);case "BigInt":return n(Object(BigInt(a)),i);case "ArrayBuffer":return n(new Uint8Array(a).buffer,a);case "DataView":{let{buffer:l}=new Uint8Array(a);return n(new DataView(l),a)}case "-0":return  -0}return n(us(o,a),i)};return r},wi=e=>mm(new Map,e)(0);var bt="",{toString:dm}={},{keys:hm,is:gm}=Object,ln=e=>{let t=typeof e;if(t!=="object"||!e)return [0,t];let n=dm.call(e).slice(8,-1);switch(n){case "Array":return [1,bt];case "Object":return [2,bt];case "Date":return [3,bt];case "RegExp":return [4,bt];case "Map":return [5,bt];case "Set":return [6,bt];case "DataView":return [1,n]}return n.includes("Array")?[1,n]:e instanceof Error?[7,e.name||"Error"]:[2,n]},rr=([e,t])=>e===0&&(t==="function"||t==="symbol"),vm=(e,t,n,r)=>{let i=(a,l)=>{let s=r.push(a)-1;return n.set(l,s),s},o=a=>{if(n.has(a))return n.get(a);let[l,s]=ln(a);switch(l){case 0:{let p=a;switch(s){case "bigint":l=8,p=a.toString();break;case "number":if(!a&&gm(a,-0))return r.push(["-0"])-1;break;case "function":case "symbol":if(e)throw new TypeError("unable to serialize "+s);p=null;break;case "undefined":return i([-1],a)}return i([l,p],a)}case 1:{if(s){let f=a;return s==="DataView"?f=new Uint8Array(a.buffer):s==="ArrayBuffer"&&(f=new Uint8Array(a)),i([s,[...f]],a)}let p=[],c=i([l,p],a);for(let f of a)p.push(o(f));return c}case 2:{if(s)switch(s){case "BigInt":return i([s,a.toString()],a);case "Boolean":case "Number":case "String":return i([s,a.valueOf()],a)}if(t&&"toJSON"in a)return o(a.toJSON());let p=[],c=i([l,p],a);for(let f of hm(a))(e||!rr(ln(a[f])))&&p.push([o(f),o(a[f])]);return c}case 3:return i([l,isNaN(a.getTime())?bt:a.toISOString()],a);case 4:{let{source:p,flags:c}=a;return i([l,{source:p,flags:c}],a)}case 5:{let p=[],c=i([l,p],a);for(let[f,m]of a)(e||!(rr(ln(f))||rr(ln(m))))&&p.push([o(f),o(m)]);return c}case 6:{let p=[],c=i([l,p],a);for(let f of a)(e||!rr(ln(f)))&&p.push(o(f));return c}}let{message:u}=a;return i([l,{name:s,message:u}],a)};return o},ki=(e,{json:t,lossy:n}={})=>{let r=[];return vm(!(t||n),!!t,new Map,r)(e),r};var Rt=typeof structuredClone=="function"?(e,t)=>t&&("json"in t||"lossy"in t)?wi(ki(e,t)):structuredClone(e):(e,t)=>wi(ki(e,t));function ym(e,t){let n=[{type:"text",value:"\u21A9"}];return t>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),n}function bm(e,t){return "Back to reference "+(e+1)+(t>1?"-"+t:"")}function hs(e){let t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",n=e.options.footnoteBackContent||ym,r=e.options.footnoteBackLabel||bm,i=e.options.footnoteLabel||"Footnotes",o=e.options.footnoteLabelTagName||"h2",a=e.options.footnoteLabelProperties||{className:["sr-only"]},l=[],s=-1;for(;++s<e.footnoteOrder.length;){let u=e.footnoteById.get(e.footnoteOrder[s]);if(!u)continue;let p=e.all(u),c=String(u.identifier).toUpperCase(),f=Ae(c.toLowerCase()),m=0,h=[],v=e.footnoteCounts.get(c);for(;v!==void 0&&++m<=v;){h.length>0&&h.push({type:"text",value:" "});let S=typeof n=="string"?n:n(s,m);typeof S=="string"&&(S={type:"text",value:S}),h.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+f+(m>1?"-"+m:""),dataFootnoteBackref:"",ariaLabel:typeof r=="string"?r:r(s,m),className:["data-footnote-backref"]},children:Array.isArray(S)?S:[S]});}let _=p[p.length-1];if(_&&_.type==="element"&&_.tagName==="p"){let S=_.children[_.children.length-1];S&&S.type==="text"?S.value+=" ":_.children.push({type:"text",value:" "}),_.children.push(...h);}else p.push(...h);let y={type:"element",tagName:"li",properties:{id:t+"fn-"+f},children:e.wrap(p,true)};e.patch(u,y),l.push(y);}if(l.length!==0)return {type:"element",tagName:"section",properties:{dataFootnotes:true,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...Rt(a),id:"footnote-label"},children:[{type:"text",value:i}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(l,true)},{type:"text",value:`
`}]}}var ot=(function(e){if(e==null)return _m;if(typeof e=="function")return ir(e);if(typeof e=="object")return Array.isArray(e)?xm(e):wm(e);if(typeof e=="string")return km(e);throw new Error("Expected function, string, or object as test")});function xm(e){let t=[],n=-1;for(;++n<e.length;)t[n]=ot(e[n]);return ir(r);function r(...i){let o=-1;for(;++o<t.length;)if(t[o].apply(this,i))return  true;return  false}}function wm(e){let t=e;return ir(n);function n(r){let i=r,o;for(o in e)if(i[o]!==t[o])return  false;return  true}}function km(e){return ir(t);function t(n){return n&&n.type===e}}function ir(e){return t;function t(n,r,i){return !!(zm(n)&&e.call(this,n,typeof r=="number"?r:void 0,i||void 0))}}function _m(){return  true}function zm(e){return e!==null&&typeof e=="object"&&"type"in e}var gs=[],or=true,xt=false,ar="skip";function sn(e,t,n,r){let i;typeof t=="function"&&typeof n!="function"?(r=n,n=t):i=t;let o=ot(i),a=r?-1:1;l(e,void 0,[])();function l(s,u,p){let c=s&&typeof s=="object"?s:{};if(typeof c.type=="string"){let m=typeof c.tagName=="string"?c.tagName:typeof c.name=="string"?c.name:void 0;Object.defineProperty(f,"name",{value:"node ("+(s.type+(m?"<"+m+">":""))+")"});}return f;function f(){let m=gs,h,v,_;if((!t||o(s,u,p[p.length-1]||void 0))&&(m=Sm(n(s,p)),m[0]===xt))return m;if("children"in s&&s.children){let y=s;if(y.children&&m[0]!==ar)for(v=(r?y.children.length:-1)+a,_=p.concat(y);v>-1&&v<y.children.length;){let S=y.children[v];if(h=l(S,v,_)(),h[0]===xt)return h;v=typeof h[1]=="number"?h[1]:v+a;}}return m}}}function Sm(e){return Array.isArray(e)?e:typeof e=="number"?[or,e]:e==null?gs:[e]}function wt(e,t,n,r){let i,o,a;typeof t=="function"&&typeof n!="function"?(o=void 0,a=t,i=n):(o=t,a=n,i=r),sn(e,o,l,i);function l(s,u){let p=u[u.length-1],c=p?p.children.indexOf(s):void 0;return a(s,c,p)}}var _i={}.hasOwnProperty,Cm={};function ys(e,t){let n=t||Cm,r=new Map,i=new Map,o=new Map,a={...ss,...n.handlers},l={all:u,applyData:Am,definitionById:r,footnoteById:i,footnoteCounts:o,footnoteOrder:[],handlers:a,one:s,options:n,patch:Em,wrap:Tm};return wt(e,function(p){if(p.type==="definition"||p.type==="footnoteDefinition"){let c=p.type==="definition"?r:i,f=String(p.identifier).toUpperCase();c.has(f)||c.set(f,p);}}),l;function s(p,c){let f=p.type,m=l.handlers[f];if(_i.call(l.handlers,f)&&m)return m(l,p,c);if(l.options.passThrough&&l.options.passThrough.includes(f)){if("children"in p){let{children:v,..._}=p,y=Rt(_);return y.children=l.all(p),y}return Rt(p)}return (l.options.unknownHandler||Im)(l,p,c)}function u(p){let c=[];if("children"in p){let f=p.children,m=-1;for(;++m<f.length;){let h=l.one(f[m],p);if(h){if(m&&f[m-1].type==="break"&&(!Array.isArray(h)&&h.type==="text"&&(h.value=vs(h.value)),!Array.isArray(h)&&h.type==="element")){let v=h.children[0];v&&v.type==="text"&&(v.value=vs(v.value));}Array.isArray(h)?c.push(...h):c.push(h);}}}return c}}function Em(e,t){e.position&&(t.position=Jr(e));}function Am(e,t){let n=t;if(e&&e.data){let r=e.data.hName,i=e.data.hChildren,o=e.data.hProperties;if(typeof r=="string")if(n.type==="element")n.tagName=r;else {let a="children"in n?n.children:[n];n={type:"element",tagName:r,properties:{},children:a};}n.type==="element"&&o&&Object.assign(n.properties,Rt(o)),"children"in n&&n.children&&i!==null&&i!==void 0&&(n.children=i);}return n}function Im(e,t){let n=t.data||{},r="value"in t&&!(_i.call(n,"hProperties")||_i.call(n,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Tm(e,t){let n=[],r=-1;for(t&&n.push({type:"text",value:`
`});++r<e.length;)r&&n.push({type:"text",value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:"text",value:`
`}),n}function vs(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function lr(e,t){let n=ys(e,t),r=n.one(e,void 0),i=hs(n),o=Array.isArray(r)?{type:"root",children:r}:r||{type:"root",children:[]};return i&&(o.children.push({type:"text",value:`
`},i)),o}function sr(e,t){return e&&"run"in e?async function(n,r){let i=lr(n,{file:r,...t});await e.run(i,r);}:function(n,r){return lr(n,{file:r,...e||t})}}function zi(e){if(e)throw e}var pr=_o(Es());function un(e){if(typeof e!="object"||e===null)return  false;let t=Object.getPrototypeOf(e);return (t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function Si(){let e=[],t={run:n,use:r};return t;function n(...i){let o=-1,a=i.pop();if(typeof a!="function")throw new TypeError("Expected function as last argument, not "+a);l(null,...i);function l(s,...u){let p=e[++o],c=-1;if(s){a(s);return}for(;++c<i.length;)(u[c]===null||u[c]===void 0)&&(u[c]=i[c]);i=u,p?As(p,l)(...u):a(null,...u);}}function r(i){if(typeof i!="function")throw new TypeError("Expected `middelware` to be a function, not "+i);return e.push(i),t}}function As(e,t){let n;return r;function r(...a){let l=e.length>a.length,s;l&&a.push(i);try{s=e.apply(this,a);}catch(u){let p=u;if(l&&n)throw p;return i(p)}l||(s&&s.then&&typeof s.then=="function"?s.then(o,i):s instanceof Error?i(s):o(s));}function i(a,...l){n||(n=true,t(a,...l));}function o(a){i(null,a);}}var Oe={basename:Pm,dirname:Lm,extname:Mm,join:Rm,sep:"/"};function Pm(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');cn(e);let n=0,r=-1,i=e.length,o;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else r<0&&(o=true,r=i+1);return r<0?"":e.slice(n,r)}if(t===e)return "";let a=-1,l=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else a<0&&(o=true,a=i+1),l>-1&&(e.codePointAt(i)===t.codePointAt(l--)?l<0&&(r=i):(l=-1,r=a));return n===r?r=a:r<0&&(r=e.length),e.slice(n,r)}function Lm(e){if(cn(e),e.length===0)return ".";let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||(r=true);return t<0?e.codePointAt(0)===47?"/":".":t===1&&e.codePointAt(0)===47?"//":e.slice(0,t)}function Mm(e){cn(e);let t=e.length,n=-1,r=0,i=-1,o=0,a;for(;t--;){let l=e.codePointAt(t);if(l===47){if(a){r=t+1;break}continue}n<0&&(a=true,n=t+1),l===46?i<0?i=t:o!==1&&(o=1):i>-1&&(o=-1);}return i<0||n<0||o===0||o===1&&i===n-1&&i===r+1?"":e.slice(i,n)}function Rm(...e){let t=-1,n;for(;++t<e.length;)cn(e[t]),e[t]&&(n=n===void 0?e[t]:n+"/"+e[t]);return n===void 0?".":Nm(n)}function Nm(e){cn(e);let t=e.codePointAt(0)===47,n=Dm(e,!t);return n.length===0&&!t&&(n="."),n.length>0&&e.codePointAt(e.length-1)===47&&(n+="/"),t?"/"+n:n}function Dm(e,t){let n="",r=0,i=-1,o=0,a=-1,l,s;for(;++a<=e.length;){if(a<e.length)l=e.codePointAt(a);else {if(l===47)break;l=47;}if(l===47){if(!(i===a-1||o===1))if(i!==a-1&&o===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(s=n.lastIndexOf("/"),s!==n.length-1){s<0?(n="",r=0):(n=n.slice(0,s),r=n.length-1-n.lastIndexOf("/")),i=a,o=0;continue}}else if(n.length>0){n="",r=0,i=a,o=0;continue}}t&&(n=n.length>0?n+"/..":"..",r=2);}else n.length>0?n+="/"+e.slice(i+1,a):n=e.slice(i+1,a),r=a-i-1;i=a,o=0;}else l===46&&o>-1?o++:o=-1;}return n}function cn(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}var Is={cwd:Om};function Om(){return "/"}function Nt(e){return !!(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function Ts(e){if(typeof e=="string")e=new URL(e);else if(!Nt(e)){let t=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if(e.protocol!=="file:"){let t=new TypeError("The URL must be of scheme file");throw t.code="ERR_INVALID_URL_SCHEME",t}return Fm(e)}function Fm(e){if(e.hostname!==""){let r=new TypeError('File URL host must be "localhost" or empty on darwin');throw r.code="ERR_INVALID_FILE_URL_HOST",r}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let r=t.codePointAt(n+2);if(r===70||r===102){let i=new TypeError("File URL path must not include encoded / characters");throw i.code="ERR_INVALID_FILE_URL_PATH",i}}return decodeURIComponent(t)}var Ci=["history","path","basename","stem","extname","dirname"],kt=class{constructor(t){let n;t?Nt(t)?n={path:t}:typeof t=="string"||Um(t)?n={value:t}:n=t:n={},this.cwd="cwd"in n?"":Is.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let r=-1;for(;++r<Ci.length;){let o=Ci[r];o in n&&n[o]!==void 0&&n[o]!==null&&(this[o]=o==="history"?[...n[o]]:n[o]);}let i;for(i in n)Ci.includes(i)||(this[i]=n[i]);}get basename(){return typeof this.path=="string"?Oe.basename(this.path):void 0}set basename(t){Ai(t,"basename"),Ei(t,"basename"),this.path=Oe.join(this.dirname||"",t);}get dirname(){return typeof this.path=="string"?Oe.dirname(this.path):void 0}set dirname(t){Ps(this.basename,"dirname"),this.path=Oe.join(t||"",this.basename);}get extname(){return typeof this.path=="string"?Oe.extname(this.path):void 0}set extname(t){if(Ei(t,"extname"),Ps(this.dirname,"extname"),t){if(t.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(t.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=Oe.join(this.dirname,this.stem+(t||""));}get path(){return this.history[this.history.length-1]}set path(t){Nt(t)&&(t=Ts(t)),Ai(t,"path"),this.path!==t&&this.history.push(t);}get stem(){return typeof this.path=="string"?Oe.basename(this.path,this.extname):void 0}set stem(t){Ai(t,"stem"),Ei(t,"stem"),this.path=Oe.join(this.dirname||"",t+(this.extname||""));}fail(t,n,r){let i=this.message(t,n,r);throw i.fatal=true,i}info(t,n,r){let i=this.message(t,n,r);return i.fatal=void 0,i}message(t,n,r){let i=new se(t,n,r);return this.path&&(i.name=this.path+":"+i.name,i.file=this.path),i.fatal=false,this.messages.push(i),i}toString(t){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(t||void 0).decode(this.value)}};function Ei(e,t){if(e&&e.includes(Oe.sep))throw new Error("`"+t+"` cannot be a path: did not expect `"+Oe.sep+"`")}function Ai(e,t){if(!e)throw new Error("`"+t+"` cannot be empty")}function Ps(e,t){if(!e)throw new Error("Setting `"+t+"` requires `path` to be set too")}function Um(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Ls=(function(e){let r=this.constructor.prototype,i=r[e],o=function(){return i.apply(o,arguments)};return Object.setPrototypeOf(o,r),o});var Bm={}.hasOwnProperty,Li=class e extends Ls{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=Si();}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let r=this.attachers[n];t.use(...r);}return t.data((0, pr.default)(true,{},this.namespace)),t}data(t,n){return typeof t=="string"?arguments.length===2?(Pi("data",this.frozen),this.namespace[t]=n,this):Bm.call(this.namespace,t)&&this.namespace[t]||void 0:t?(Pi("data",this.frozen),this.namespace=t,this):this.namespace}freeze(){if(this.frozen)return this;let t=this;for(;++this.freezeIndex<this.attachers.length;){let[n,...r]=this.attachers[this.freezeIndex];if(r[0]===false)continue;r[0]===true&&(r[0]=void 0);let i=n.call(t,...r);typeof i=="function"&&this.transformers.use(i);}return this.frozen=true,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(t){this.freeze();let n=cr(t),r=this.parser||this.Parser;return Ii("parse",r),r(String(n),n)}process(t,n){let r=this;return this.freeze(),Ii("process",this.parser||this.Parser),Ti("process",this.compiler||this.Compiler),n?i(void 0,n):new Promise(i);function i(o,a){let l=cr(t),s=r.parse(l);r.run(s,l,function(p,c,f){if(p||!c||!f)return u(p);let m=c,h=r.stringify(m,f);jm(h)?f.value=h:f.result=h,u(p,f);});function u(p,c){p||!c?a(p):o?o(c):n(void 0,c);}}}processSync(t){let n=false,r;return this.freeze(),Ii("processSync",this.parser||this.Parser),Ti("processSync",this.compiler||this.Compiler),this.process(t,i),Rs("processSync","process",n),r;function i(o,a){n=true,zi(o),r=a;}}run(t,n,r){Ms(t),this.freeze();let i=this.transformers;return !r&&typeof n=="function"&&(r=n,n=void 0),r?o(void 0,r):new Promise(o);function o(a,l){let s=cr(n);i.run(t,s,u);function u(p,c,f){let m=c||t;p?l(p):a?a(m):r(void 0,m,f);}}}runSync(t,n){let r=false,i;return this.run(t,n,o),Rs("runSync","run",r),i;function o(a,l){zi(a),i=l,r=true;}}stringify(t,n){this.freeze();let r=cr(n),i=this.compiler||this.Compiler;return Ti("stringify",i),Ms(t),i(t,r)}use(t,...n){let r=this.attachers,i=this.namespace;if(Pi("use",this.frozen),t!=null)if(typeof t=="function")s(t,n);else if(typeof t=="object")Array.isArray(t)?l(t):a(t);else throw new TypeError("Expected usable value, not `"+t+"`");return this;function o(u){if(typeof u=="function")s(u,[]);else if(typeof u=="object")if(Array.isArray(u)){let[p,...c]=u;s(p,c);}else a(u);else throw new TypeError("Expected usable value, not `"+u+"`")}function a(u){if(!("plugins"in u)&&!("settings"in u))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");l(u.plugins),u.settings&&(i.settings=(0, pr.default)(true,i.settings,u.settings));}function l(u){let p=-1;if(u!=null)if(Array.isArray(u))for(;++p<u.length;){let c=u[p];o(c);}else throw new TypeError("Expected a list of plugins, not `"+u+"`")}function s(u,p){let c=-1,f=-1;for(;++c<r.length;)if(r[c][0]===u){f=c;break}if(f===-1)r.push([u,...p]);else if(p.length>0){let[m,...h]=p,v=r[f][1];un(v)&&un(m)&&(m=(0, pr.default)(true,v,m)),r[f]=[u,m,...h];}}}},Mi=new Li().freeze();function Ii(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function Ti(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function Pi(e,t){if(t)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function Ms(e){if(!un(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function Rs(e,t,n){if(!n)throw new Error("`"+e+"` finished async. Use `"+t+"` instead")}function cr(e){return Hm(e)?e:new kt(e)}function Hm(e){return !!(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function jm(e){return typeof e=="string"||Vm(e)}function Vm(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Wm="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",Ns=[],Ds={allowDangerousHtml:true},$m=/^(https?|ircs?|mailto|xmpp)$/i,qm=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function Ri(e){let t=Km(e),n=Ym(e);return Xm(t.runSync(t.parse(n),n),e)}function Km(e){let t=e.rehypePlugins||Ns,n=e.remarkPlugins||Ns,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...Ds}:Ds;return Mi().use(Zn).use(n).use(sr,r).use(t)}function Ym(e){let t=e.children||"",n=new kt;return typeof t=="string"?n.value=t:(void 0),n}function Xm(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,o=t.disallowedElements,a=t.skipHtml,l=t.unwrapDisallowed,s=t.urlTransform||Os;for(let p of qm)Object.hasOwn(t,p.from)&&(""+p.from+(p.to?"use `"+p.to+"` instead":"remove it")+Wm+p.id,void 0);return t.className&&(e={type:"element",tagName:"div",properties:{className:t.className},children:e.type==="root"?e.children:[e]}),wt(e,u),ei(e,{Fragment:Se,components:i,ignoreInvalidStyle:true,jsx:x,jsxs:x,passKeys:true,passNode:true});function u(p,c,f){if(p.type==="raw"&&f&&typeof c=="number")return a?f.children.splice(c,1):f.children[c]={type:"text",value:p.value},c;if(p.type==="element"){let m;for(m in en)if(Object.hasOwn(en,m)&&Object.hasOwn(p.properties,m)){let h=p.properties[m],v=en[m];(v===null||v.includes(p.tagName))&&(p.properties[m]=s(String(h||""),m,p));}}if(p.type==="element"){let m=n?!n.includes(p.tagName):o?o.includes(p.tagName):false;if(!m&&r&&typeof c=="number"&&(m=!r(p,c,f)),m&&f&&typeof c=="number")return l&&p.children?f.children.splice(c,1,...p.children):f.children.splice(c,1),c}}}function Os(e){let t=e.indexOf(":"),n=e.indexOf("?"),r=e.indexOf("#"),i=e.indexOf("/");return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||$m.test(e.slice(0,t))?e:""}function Ni(e,t){let n=String(e);if(typeof t!="string")throw new TypeError("Expected character");let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function Di(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function Oi(e,t,n){let i=ot((n||{}).ignore||[]),o=Gm(t),a=-1;for(;++a<o.length;)sn(e,"text",l);function l(u,p){let c=-1,f;for(;++c<p.length;){let m=p[c],h=f?f.children:void 0;if(i(m,h?h.indexOf(m):void 0,f))return;f=m;}if(f)return s(u,p)}function s(u,p){let c=p[p.length-1],f=o[a][0],m=o[a][1],h=0,_=c.children.indexOf(u),y=false,S=[];f.lastIndex=0;let z=f.exec(u.value);for(;z;){let P=z.index,M={index:z.index,input:z.input,stack:[...p,u]},k=m(...z,M);if(typeof k=="string"&&(k=k.length>0?{type:"text",value:k}:void 0),k===false?f.lastIndex=P+1:(h!==P&&S.push({type:"text",value:u.value.slice(h,P)}),Array.isArray(k)?S.push(...k):k&&S.push(k),h=P+z[0].length,y=true),!f.global)break;z=f.exec(u.value);}return y?(h<u.value.length&&S.push({type:"text",value:u.value.slice(h)}),c.children.splice(_,1,...S)):S=[u],_+S.length}}function Gm(e){let t=[];if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let i=n[r];t.push([Jm(i[0]),Qm(i[1])]);}return t}function Jm(e){return typeof e=="string"?new RegExp(Di(e),"g"):e}function Qm(e){return typeof e=="function"?e:function(){return e}}var Fi="phrasing",Ui=["autolink","link","image","label"];function Hi(){return {transforms:[id],enter:{literalAutolink:Zm,literalAutolinkEmail:Bi,literalAutolinkHttp:Bi,literalAutolinkWww:Bi},exit:{literalAutolink:rd,literalAutolinkEmail:nd,literalAutolinkHttp:ed,literalAutolinkWww:td}}}function ji(){return {unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:Fi,notInConstruct:Ui},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:Fi,notInConstruct:Ui},{character:":",before:"[ps]",after:"\\/",inConstruct:Fi,notInConstruct:Ui}]}}function Zm(e){this.enter({type:"link",title:null,url:"",children:[]},e);}function Bi(e){this.config.enter.autolinkProtocol.call(this,e);}function ed(e){this.config.exit.autolinkProtocol.call(this,e);}function td(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url="http://"+this.sliceSerialize(e);}function nd(e){this.config.exit.autolinkEmail.call(this,e);}function rd(e){this.exit(e);}function id(e){Oi(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,od],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,ad]],{ignore:["link","linkReference"]});}function od(e,t,n,r,i){let o="";if(!Fs(i)||(/^w/i.test(t)&&(n=t+n,t="",o="http://"),!ld(n)))return  false;let a=sd(n+r);if(!a[0])return  false;let l={type:"link",title:null,url:o+t+a[0],children:[{type:"text",value:t+a[0]}]};return a[1]?[l,{type:"text",value:a[1]}]:l}function ad(e,t,n,r){return !Fs(r,true)||/[-\d_]$/.test(n)?false:{type:"link",title:null,url:"mailto:"+t+"@"+n,children:[{type:"text",value:t+"@"+n}]}}function ld(e){let t=e.split(".");return !(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function sd(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return [e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(")"),i=Ni(e,"("),o=Ni(e,")");for(;r!==-1&&i>o;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(")"),o++;return [e,n]}function Fs(e,t){let n=e.input.charCodeAt(e.index-1);return (e.index===0||Ue(n)||ht(n))&&(!t||n!==47)}Us.peek=vd;function ud(){this.buffer();}function cd(e){this.enter({type:"footnoteReference",identifier:"",label:""},e);}function pd(){this.buffer();}function fd(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e);}function md(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ve(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function dd(e){this.exit(e);}function hd(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ve(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function gd(e){this.exit(e);}function vd(){return "["}function Us(e,t,n,r){let i=n.createTracker(r),o=i.move("[^"),a=n.enter("footnoteReference"),l=n.enter("reference");return o+=i.move(n.safe(n.associationId(e),{after:"]",before:o})),l(),a(),o+=i.move("]"),o}function Vi(){return {enter:{gfmFootnoteCallString:ud,gfmFootnoteCall:cd,gfmFootnoteDefinitionLabelString:pd,gfmFootnoteDefinition:fd},exit:{gfmFootnoteCallString:md,gfmFootnoteCall:dd,gfmFootnoteDefinitionLabelString:hd,gfmFootnoteDefinition:gd}}}function Wi(e){let t=false;return e&&e.firstLineBlank&&(t=true),{handlers:{footnoteDefinition:n,footnoteReference:Us},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(r,i,o,a){let l=o.createTracker(a),s=l.move("[^"),u=o.enter("footnoteDefinition"),p=o.enter("label");return s+=l.move(o.safe(o.associationId(r),{before:s,after:"]"})),p(),s+=l.move("]:"),r.children&&r.children.length>0&&(l.shift(4),s+=l.move((t?`
`:" ")+o.indentLines(o.containerFlow(r,l.current()),t?Bs:yd))),u(),s}}function yd(e,t,n){return t===0?e:Bs(e,t,n)}function Bs(e,t,n){return (n?"":"    ")+e}var bd=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];Hs.peek=kd;function $i(){return {canContainEols:["delete"],enter:{strikethrough:xd},exit:{strikethrough:wd}}}function qi(){return {unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:bd}],handlers:{delete:Hs}}}function xd(e){this.enter({type:"delete",children:[]},e);}function wd(e){this.exit(e);}function Hs(e,t,n,r){let i=n.createTracker(r),o=n.enter("strikethrough"),a=i.move("~~");return a+=n.containerPhrasing(e,{...i.current(),before:a,after:"~"}),a+=i.move("~~"),o(),a}function kd(){return "~"}function _d(e){return e.length}function Vs(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||_d,o=[],a=[],l=[],s=[],u=0,p=-1;for(;++p<e.length;){let v=[],_=[],y=-1;for(e[p].length>u&&(u=e[p].length);++y<e[p].length;){let S=zd(e[p][y]);if(n.alignDelimiters!==false){let z=i(S);_[y]=z,(s[y]===void 0||z>s[y])&&(s[y]=z);}v.push(S);}a[p]=v,l[p]=_;}let c=-1;if(typeof r=="object"&&"length"in r)for(;++c<u;)o[c]=js(r[c]);else {let v=js(r);for(;++c<u;)o[c]=v;}c=-1;let f=[],m=[];for(;++c<u;){let v=o[c],_="",y="";v===99?(_=":",y=":"):v===108?_=":":v===114&&(y=":");let S=n.alignDelimiters===false?1:Math.max(1,s[c]-_.length-y.length),z=_+"-".repeat(S)+y;n.alignDelimiters!==false&&(S=_.length+S+y.length,S>s[c]&&(s[c]=S),m[c]=S),f[c]=z;}a.splice(1,0,f),l.splice(1,0,m),p=-1;let h=[];for(;++p<a.length;){let v=a[p],_=l[p];c=-1;let y=[];for(;++c<u;){let S=v[c]||"",z="",P="";if(n.alignDelimiters!==false){let M=s[c]-(_[c]||0),k=o[c];k===114?z=" ".repeat(M):k===99?M%2?(z=" ".repeat(M/2+.5),P=" ".repeat(M/2-.5)):(z=" ".repeat(M/2),P=z):P=" ".repeat(M);}n.delimiterStart!==false&&!c&&y.push("|"),n.padding!==false&&!(n.alignDelimiters===false&&S==="")&&(n.delimiterStart!==false||c)&&y.push(" "),n.alignDelimiters!==false&&y.push(z),y.push(S),n.alignDelimiters!==false&&y.push(P),n.padding!==false&&y.push(" "),(n.delimiterEnd!==false||c!==u-1)&&y.push("|");}h.push(n.delimiterEnd===false?y.join("").replace(/ +$/,""):y.join(""));}return h.join(`
`)}function zd(e){return e==null?"":String(e)}function js(e){let t=typeof e=="string"?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function Ws(e,t,n,r){let i=n.enter("blockquote"),o=n.createTracker(r);o.move("> "),o.shift(2);let a=n.indentLines(n.containerFlow(e,o.current()),Sd);return i(),a}function Sd(e,t,n){return ">"+(n?"":" ")+e}function qs(e,t){return $s(e,t.inConstruct,true)&&!$s(e,t.notInConstruct,false)}function $s(e,t,n){if(typeof t=="string"&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return  true;return  false}function Ki(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&qs(n.stack,n.unsafe[i]))return /[ \t]/.test(r.before)?"":" ";return `\\
`}function Ks(e,t){let n=String(e),r=n.indexOf(t),i=r,o=0,a=0;if(typeof t!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===i?++o>a&&(a=o):o=1,i=r+t.length,r=n.indexOf(t,i);return a}function Ys(e,t){return !!(t.options.fences===false&&e.value&&!e.lang&&/[^ \r\n]/.test(e.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function Xs(e){let t=e.options.fence||"`";if(t!=="`"&&t!=="~")throw new Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function Gs(e,t,n,r){let i=Xs(n),o=e.value||"",a=i==="`"?"GraveAccent":"Tilde";if(Ys(e,n)){let c=n.enter("codeIndented"),f=n.indentLines(o,Cd);return c(),f}let l=n.createTracker(r),s=i.repeat(Math.max(Ks(o,i)+1,3)),u=n.enter("codeFenced"),p=l.move(s);if(e.lang){let c=n.enter(`codeFencedLang${a}`);p+=l.move(n.safe(e.lang,{before:p,after:" ",encode:["`"],...l.current()})),c();}if(e.lang&&e.meta){let c=n.enter(`codeFencedMeta${a}`);p+=l.move(" "),p+=l.move(n.safe(e.meta,{before:p,after:`
`,encode:["`"],...l.current()})),c();}return p+=l.move(`
`),o&&(p+=l.move(o+`
`)),p+=l.move(s),u(),p}function Cd(e,t,n){return (n?"":"    ")+e}function Dt(e){let t=e.options.quote||'"';if(t!=='"'&&t!=="'")throw new Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function Js(e,t,n,r){let i=Dt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("definition"),l=n.enter("label"),s=n.createTracker(r),u=s.move("[");return u+=s.move(n.safe(n.associationId(e),{before:u,after:"]",...s.current()})),u+=s.move("]: "),l(),!e.url||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(e.url,{before:u,after:e.title?" ":`
`,...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),u+=s.move(" "+i),u+=s.move(n.safe(e.title,{before:u,after:i,...s.current()})),u+=s.move(i),l()),a(),u}function Qs(e){let t=e.options.emphasis||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function at(e){return "&#x"+e.toString(16).toUpperCase()+";"}function Ot(e,t,n){let r=qe(e),i=qe(t);return r===void 0?i===void 0?n==="_"?{inside:true,outside:true}:{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:true}:r===1?i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:false}:i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:false}:{inside:false,outside:false}}Yi.peek=Ed;function Yi(e,t,n,r){let i=Qs(n),o=n.enter("emphasis"),a=n.createTracker(r),l=a.move(i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),u=s.charCodeAt(0),p=Ot(r.before.charCodeAt(r.before.length-1),u,i);p.inside&&(s=at(u)+s.slice(1));let c=s.charCodeAt(s.length-1),f=Ot(r.after.charCodeAt(0),c,i);f.inside&&(s=s.slice(0,-1)+at(c));let m=a.move(i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+m}function Ed(e,t,n){return n.options.emphasis||"*"}function Zs(e,t){let n=false;return wt(e,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return n=true,xt}),!!((!e.depth||e.depth<3)&&mt(e)&&(t.options.setext||n))}function eu(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),o=n.createTracker(r);if(Zs(e,n)){let p=n.enter("headingSetext"),c=n.enter("phrasing"),f=n.containerPhrasing(e,{...o.current(),before:`
`,after:`
`});return c(),p(),f+`
`+(i===1?"=":"-").repeat(f.length-(Math.max(f.lastIndexOf("\r"),f.lastIndexOf(`
`))+1))}let a="#".repeat(i),l=n.enter("headingAtx"),s=n.enter("phrasing");o.move(a+" ");let u=n.containerPhrasing(e,{before:"# ",after:`
`,...o.current()});return /^[\t ]/.test(u)&&(u=at(u.charCodeAt(0))+u.slice(1)),u=u?a+" "+u:a,n.options.closeAtx&&(u+=" "+a),s(),l(),u}Xi.peek=Ad;function Xi(e){return e.value||""}function Ad(){return "<"}Gi.peek=Id;function Gi(e,t,n,r){let i=Dt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("image"),l=n.enter("label"),s=n.createTracker(r),u=s.move("![");return u+=s.move(n.safe(e.alt,{before:u,after:"]",...s.current()})),u+=s.move("]("),l(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(e.url,{before:u,after:e.title?" ":")",...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),u+=s.move(" "+i),u+=s.move(n.safe(e.title,{before:u,after:i,...s.current()})),u+=s.move(i),l()),u+=s.move(")"),a(),u}function Id(){return "!"}Ji.peek=Td;function Ji(e,t,n,r){let i=e.referenceType,o=n.enter("imageReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("!["),u=n.safe(e.alt,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let c=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!u||u!==c?s+=l.move(c+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Td(){return "!"}Qi.peek=Pd;function Qi(e,t,n){let r=e.value||"",i="`",o=-1;for(;new RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++o<n.unsafe.length;){let a=n.unsafe[o],l=n.compilePattern(a),s;if(a.atBreak)for(;s=l.exec(r);){let u=s.index;r.charCodeAt(u)===10&&r.charCodeAt(u-1)===13&&u--,r=r.slice(0,u)+" "+r.slice(s.index+1);}}return i+r+i}function Pd(){return "`"}function Zi(e,t){let n=mt(e);return !!(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(n===e.url||"mailto:"+n===e.url)&&/^[a-z][a-z+.-]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}eo.peek=Ld;function eo(e,t,n,r){let i=Dt(n),o=i==='"'?"Quote":"Apostrophe",a=n.createTracker(r),l,s;if(Zi(e,n)){let p=n.stack;n.stack=[],l=n.enter("autolink");let c=a.move("<");return c+=a.move(n.containerPhrasing(e,{before:c,after:">",...a.current()})),c+=a.move(">"),l(),n.stack=p,c}l=n.enter("link"),s=n.enter("label");let u=a.move("[");return u+=a.move(n.containerPhrasing(e,{before:u,after:"](",...a.current()})),u+=a.move("]("),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter("destinationLiteral"),u+=a.move("<"),u+=a.move(n.safe(e.url,{before:u,after:">",...a.current()})),u+=a.move(">")):(s=n.enter("destinationRaw"),u+=a.move(n.safe(e.url,{before:u,after:e.title?" ":")",...a.current()}))),s(),e.title&&(s=n.enter(`title${o}`),u+=a.move(" "+i),u+=a.move(n.safe(e.title,{before:u,after:i,...a.current()})),u+=a.move(i),s()),u+=a.move(")"),l(),u}function Ld(e,t,n){return Zi(e,n)?"<":"["}to.peek=Md;function to(e,t,n,r){let i=e.referenceType,o=n.enter("linkReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("["),u=n.containerPhrasing(e,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let c=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!u||u!==c?s+=l.move(c+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Md(){return "["}function Ft(e){let t=e.options.bullet||"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function tu(e){let t=Ft(e),n=e.options.bulletOther;if(!n)return t==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw new Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function nu(e){let t=e.options.bulletOrdered||".";if(t!=="."&&t!==")")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function fr(e){let t=e.options.rule||"*";if(t!=="*"&&t!=="-"&&t!=="_")throw new Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function ru(e,t,n,r){let i=n.enter("list"),o=n.bulletCurrent,a=e.ordered?nu(n):Ft(n),l=e.ordered?a==="."?")":".":tu(n),s=t&&n.bulletLastUsed?a===n.bulletLastUsed:false;if(!e.ordered){let p=e.children?e.children[0]:void 0;if((a==="*"||a==="-")&&p&&(!p.children||!p.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(s=true),fr(n)===a&&p){let c=-1;for(;++c<e.children.length;){let f=e.children[c];if(f&&f.type==="listItem"&&f.children&&f.children[0]&&f.children[0].type==="thematicBreak"){s=true;break}}}}s&&(a=l),n.bulletCurrent=a;let u=n.containerFlow(e,r);return n.bulletLastUsed=a,n.bulletCurrent=o,i(),u}function iu(e){let t=e.options.listItemIndent||"one";if(t!=="tab"&&t!=="one"&&t!=="mixed")throw new Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function ou(e,t,n,r){let i=iu(n),o=n.bulletCurrent||Ft(n);t&&t.type==="list"&&t.ordered&&(o=(typeof t.start=="number"&&t.start>-1?t.start:1)+(n.options.incrementListMarker===false?0:t.children.indexOf(e))+o);let a=o.length+1;(i==="tab"||i==="mixed"&&(t&&t.type==="list"&&t.spread||e.spread))&&(a=Math.ceil(a/4)*4);let l=n.createTracker(r);l.move(o+" ".repeat(a-o.length)),l.shift(a);let s=n.enter("listItem"),u=n.indentLines(n.containerFlow(e,l.current()),p);return s(),u;function p(c,f,m){return f?(m?"":" ".repeat(a))+c:(m?o:o+" ".repeat(a-o.length))+c}}function au(e,t,n,r){let i=n.enter("paragraph"),o=n.enter("phrasing"),a=n.containerPhrasing(e,r);return o(),i(),a}var no=ot(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function lu(e,t,n,r){return (e.children.some(function(a){return no(a)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function su(e){let t=e.options.strong||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}ro.peek=Rd;function ro(e,t,n,r){let i=su(n),o=n.enter("strong"),a=n.createTracker(r),l=a.move(i+i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),u=s.charCodeAt(0),p=Ot(r.before.charCodeAt(r.before.length-1),u,i);p.inside&&(s=at(u)+s.slice(1));let c=s.charCodeAt(s.length-1),f=Ot(r.after.charCodeAt(0),c,i);f.inside&&(s=s.slice(0,-1)+at(c));let m=a.move(i+i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+m}function Rd(e,t,n){return n.options.strong||"*"}function uu(e,t,n,r){return n.safe(e.value,r)}function cu(e){let t=e.options.ruleRepetition||3;if(t<3)throw new Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function pu(e,t,n){let r=(fr(n)+(n.options.ruleSpaces?" ":"")).repeat(cu(n));return n.options.ruleSpaces?r.slice(0,-1):r}var pn={blockquote:Ws,break:Ki,code:Gs,definition:Js,emphasis:Yi,hardBreak:Ki,heading:eu,html:Xi,image:Gi,imageReference:Ji,inlineCode:Qi,link:eo,linkReference:to,list:ru,listItem:ou,paragraph:au,root:lu,strong:ro,text:uu,thematicBreak:pu};function oo(){return {enter:{table:Nd,tableData:fu,tableHeader:fu,tableRow:Od},exit:{codeText:Fd,table:Dd,tableData:io,tableHeader:io,tableRow:io}}}function Nd(e){let t=e._align;this.enter({type:"table",align:t.map(function(n){return n==="none"?null:n}),children:[]},e),this.data.inTable=true;}function Dd(e){this.exit(e),this.data.inTable=void 0;}function Od(e){this.enter({type:"tableRow",children:[]},e);}function io(e){this.exit(e);}function fu(e){this.enter({type:"tableCell",children:[]},e);}function Fd(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,Ud));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e);}function Ud(e,t){return t==="|"?t:e}function ao(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,o=n?" ":"|";return {unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:true,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:true,character:":",after:"-"},{atBreak:true,character:"-",after:"[:|-]"}],handlers:{inlineCode:f,table:a,tableCell:s,tableRow:l}};function a(m,h,v,_){return u(p(m,v,_),m.align)}function l(m,h,v,_){let y=c(m,v,_),S=u([y]);return S.slice(0,S.indexOf(`
`))}function s(m,h,v,_){let y=v.enter("tableCell"),S=v.enter("phrasing"),z=v.containerPhrasing(m,{..._,before:o,after:o});return S(),y(),z}function u(m,h){return Vs(m,{align:h,alignDelimiters:r,padding:n,stringLength:i})}function p(m,h,v){let _=m.children,y=-1,S=[],z=h.enter("table");for(;++y<_.length;)S[y]=c(_[y],h,v);return z(),S}function c(m,h,v){let _=m.children,y=-1,S=[],z=h.enter("tableRow");for(;++y<_.length;)S[y]=s(_[y],m,h,v);return z(),S}function f(m,h,v){let _=pn.inlineCode(m,h,v);return v.stack.includes("tableCell")&&(_=_.replace(/\|/g,"\\$&")),_}}function lo(){return {exit:{taskListCheckValueChecked:mu,taskListCheckValueUnchecked:mu,paragraph:Bd}}}function so(){return {unsafe:[{atBreak:true,character:"-",after:"[:|-]"}],handlers:{listItem:Hd}}}function mu(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type==="taskListCheckValueChecked";}function Bd(e){let t=this.stack[this.stack.length-2];if(t&&t.type==="listItem"&&typeof t.checked=="boolean"){let n=this.stack[this.stack.length-1];n.type;let r=n.children[0];if(r&&r.type==="text"){let i=t.children,o=-1,a;for(;++o<i.length;){let l=i[o];if(l.type==="paragraph"){a=l;break}}a===n&&(r.value=r.value.slice(1),r.value.length===0?n.children.shift():n.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,n.position.start=Object.assign({},r.position.start)));}}this.exit(e);}function Hd(e,t,n,r){let i=e.children[0],o=typeof e.checked=="boolean"&&i&&i.type==="paragraph",a="["+(e.checked?"x":" ")+"] ",l=n.createTracker(r);o&&l.move(a);let s=pn.listItem(e,t,n,{...r,...l.current()});return o&&(s=s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,u)),s;function u(p){return p+a}}function uo(){return [Hi(),Vi(),$i(),oo(),lo()]}function co(e){return {extensions:[ji(),Wi(e),qi(),ao(e),so()]}}var jd={tokenize:Kd,partial:true},du={tokenize:Yd,partial:true},hu={tokenize:Xd,partial:true},gu={tokenize:Gd,partial:true},Vd={tokenize:Jd,partial:true},vu={name:"wwwAutolink",tokenize:$d,previous:bu},yu={name:"protocolAutolink",tokenize:qd,previous:xu},Ke={name:"emailAutolink",tokenize:Wd,previous:wu},He={};function fo(){return {text:He}}var _t=48;for(;_t<123;)He[_t]=Ke,_t++,_t===58?_t=65:_t===91&&(_t=97);He[43]=Ke;He[45]=Ke;He[46]=Ke;He[95]=Ke;He[72]=[Ke,yu];He[104]=[Ke,yu];He[87]=[Ke,vu];He[119]=[Ke,vu];function Wd(e,t,n){let r=this,i,o;return a;function a(c){return !po(c)||!wu.call(r,r.previous)||mo(r.events)?n(c):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),l(c))}function l(c){return po(c)?(e.consume(c),l):c===64?(e.consume(c),s):n(c)}function s(c){return c===46?e.check(Vd,p,u)(c):c===45||c===95||ae(c)?(o=true,e.consume(c),s):p(c)}function u(c){return e.consume(c),i=true,s}function p(c){return o&&i&&pe(r.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),t(c)):n(c)}}function $d(e,t,n){let r=this;return i;function i(a){return a!==87&&a!==119||!bu.call(r,r.previous)||mo(r.events)?n(a):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check(jd,e.attempt(du,e.attempt(hu,o),n),n)(a))}function o(a){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),t(a)}}function qd(e,t,n){let r=this,i="",o=false;return a;function a(c){return (c===72||c===104)&&xu.call(r,r.previous)&&!mo(r.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),i+=String.fromCodePoint(c),e.consume(c),l):n(c)}function l(c){if(pe(c)&&i.length<5)return i+=String.fromCodePoint(c),e.consume(c),l;if(c===58){let f=i.toLowerCase();if(f==="http"||f==="https")return e.consume(c),s}return n(c)}function s(c){return c===47?(e.consume(c),o?u:(o=true,s)):n(c)}function u(c){return c===null||dt(c)||K(c)||Ue(c)||ht(c)?n(c):e.attempt(du,e.attempt(hu,p),n)(c)}function p(c){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),t(c)}}function Kd(e,t,n){let r=0;return i;function i(a){return (a===87||a===119)&&r<3?(r++,e.consume(a),i):a===46&&r===3?(e.consume(a),o):n(a)}function o(a){return a===null?n(a):t(a)}}function Yd(e,t,n){let r,i,o;return a;function a(u){return u===46||u===95?e.check(gu,s,l)(u):u===null||K(u)||Ue(u)||u!==45&&ht(u)?s(u):(o=true,e.consume(u),a)}function l(u){return u===95?r=true:(i=r,r=void 0),e.consume(u),a}function s(u){return i||r||!o?n(u):t(u)}}function Xd(e,t){let n=0,r=0;return i;function i(a){return a===40?(n++,e.consume(a),i):a===41&&r<n?o(a):a===33||a===34||a===38||a===39||a===41||a===42||a===44||a===46||a===58||a===59||a===60||a===63||a===93||a===95||a===126?e.check(gu,t,o)(a):a===null||K(a)||Ue(a)?t(a):(e.consume(a),i)}function o(a){return a===41&&r++,e.consume(a),i}}function Gd(e,t,n){return r;function r(l){return l===33||l===34||l===39||l===41||l===42||l===44||l===46||l===58||l===59||l===63||l===95||l===126?(e.consume(l),r):l===38?(e.consume(l),o):l===93?(e.consume(l),i):l===60||l===null||K(l)||Ue(l)?t(l):n(l)}function i(l){return l===null||l===40||l===91||K(l)||Ue(l)?t(l):r(l)}function o(l){return pe(l)?a(l):n(l)}function a(l){return l===59?(e.consume(l),r):pe(l)?(e.consume(l),a):n(l)}}function Jd(e,t,n){return r;function r(o){return e.consume(o),i}function i(o){return ae(o)?n(o):t(o)}}function bu(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||K(e)}function xu(e){return !pe(e)}function wu(e){return !(e===47||po(e))}function po(e){return e===43||e===45||e===46||e===95||ae(e)}function mo(e){let t=e.length,n=false;for(;t--;){let r=e[t][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){n=true;break}if(r._gfmAutolinkLiteralWalkedInto){n=false;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=true),n}var Qd={tokenize:oh,partial:true};function ho(){return {document:{91:{name:"gfmFootnoteDefinition",tokenize:nh,continuation:{tokenize:rh},exit:ih}},text:{91:{name:"gfmFootnoteCall",tokenize:th},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:Zd,resolveTo:eh}}}}function Zd(e,t,n){let r=this,i=r.events.length,o=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a;for(;i--;){let s=r.events[i][1];if(s.type==="labelImage"){a=s;break}if(s.type==="gfmFootnoteCall"||s.type==="labelLink"||s.type==="label"||s.type==="image"||s.type==="link")break}return l;function l(s){if(!a||!a._balanced)return n(s);let u=ve(r.sliceSerialize({start:a.end,end:r.now()}));return u.codePointAt(0)!==94||!o.includes(u.slice(1))?n(s):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(s),e.exit("gfmFootnoteCallLabelMarker"),t(s))}}function eh(e,t){let n=e.length;for(;n--;)if(e[n][1].type==="labelImage"&&e[n][0]==="enter"){e[n][1];break}e[n+1][1].type="data",e[n+3][1].type="gfmFootnoteCallLabelMarker";let i={type:"gfmFootnoteCall",start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},o={type:"gfmFootnoteCallMarker",start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};o.end.column++,o.end.offset++,o.end._bufferIndex++;let a={type:"gfmFootnoteCallString",start:Object.assign({},o.end),end:Object.assign({},e[e.length-1][1].start)},l={type:"chunkString",contentType:"string",start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],["enter",i,t],e[n+3],e[n+4],["enter",o,t],["exit",o,t],["enter",a,t],["enter",l,t],["exit",l,t],["exit",a,t],e[e.length-2],e[e.length-1],["exit",i,t]];return e.splice(n,e.length-n+1,...s),e}function th(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o=0,a;return l;function l(c){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(c),e.exit("gfmFootnoteCallLabelMarker"),s}function s(c){return c!==94?n(c):(e.enter("gfmFootnoteCallMarker"),e.consume(c),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",u)}function u(c){if(o>999||c===93&&!a||c===null||c===91||K(c))return n(c);if(c===93){e.exit("chunkString");let f=e.exit("gfmFootnoteCallString");return i.includes(ve(r.sliceSerialize(f)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(c),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),t):n(c)}return K(c)||(a=true),o++,e.consume(c),c===92?p:u}function p(c){return c===91||c===92||c===93?(e.consume(c),o++,u):u(c)}}function nh(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o,a=0,l;return s;function s(h){return e.enter("gfmFootnoteDefinition")._container=true,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(h),e.exit("gfmFootnoteDefinitionLabelMarker"),u}function u(h){return h===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(h),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",p):n(h)}function p(h){if(a>999||h===93&&!l||h===null||h===91||K(h))return n(h);if(h===93){e.exit("chunkString");let v=e.exit("gfmFootnoteDefinitionLabelString");return o=ve(r.sliceSerialize(v)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(h),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),f}return K(h)||(l=true),a++,e.consume(h),h===92?c:p}function c(h){return h===91||h===92||h===93?(e.consume(h),a++,p):p(h)}function f(h){return h===58?(e.enter("definitionMarker"),e.consume(h),e.exit("definitionMarker"),i.includes(o)||i.push(o),D(e,m,"gfmFootnoteDefinitionWhitespace")):n(h)}function m(h){return t(h)}}function rh(e,t,n){return e.check(Be,t,e.attempt(Qd,t,n))}function ih(e){e.exit("gfmFootnoteDefinition");}function oh(e,t,n){let r=this;return D(e,i,"gfmFootnoteDefinitionIndent",5);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="gfmFootnoteDefinitionIndent"&&a[2].sliceSerialize(a[1],true).length===4?t(o):n(o)}}function go(e){let n=(e||{}).singleTilde,r={name:"strikethrough",tokenize:o,resolveAll:i};return n==null&&(n=true),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function i(a,l){let s=-1;for(;++s<a.length;)if(a[s][0]==="enter"&&a[s][1].type==="strikethroughSequenceTemporary"&&a[s][1]._close){let u=s;for(;u--;)if(a[u][0]==="exit"&&a[u][1].type==="strikethroughSequenceTemporary"&&a[u][1]._open&&a[s][1].end.offset-a[s][1].start.offset===a[u][1].end.offset-a[u][1].start.offset){a[s][1].type="strikethroughSequence",a[u][1].type="strikethroughSequence";let p={type:"strikethrough",start:Object.assign({},a[u][1].start),end:Object.assign({},a[s][1].end)},c={type:"strikethroughText",start:Object.assign({},a[u][1].end),end:Object.assign({},a[s][1].start)},f=[["enter",p,l],["enter",a[u][1],l],["exit",a[u][1],l],["enter",c,l]],m=l.parser.constructs.insideSpan.null;m&&ue(f,f.length,0,rt(m,a.slice(u+1,s),l)),ue(f,f.length,0,[["exit",c,l],["enter",a[s][1],l],["exit",a[s][1],l],["exit",p,l]]),ue(a,u-1,s-u+3,f),s=u+f.length-2;break}}for(s=-1;++s<a.length;)a[s][1].type==="strikethroughSequenceTemporary"&&(a[s][1].type="data");return a}function o(a,l,s){let u=this.previous,p=this.events,c=0;return f;function f(h){return u===126&&p[p.length-1][1].type!=="characterEscape"?s(h):(a.enter("strikethroughSequenceTemporary"),m(h))}function m(h){let v=qe(u);if(h===126)return c>1?s(h):(a.consume(h),c++,m);if(c<2&&!n)return s(h);let _=a.exit("strikethroughSequenceTemporary"),y=qe(h);return _._open=!y||y===2&&!!v,_._close=!v||v===2&&!!y,l(h)}}}var mr=class{constructor(){this.map=[];}add(t,n,r){ah(this,t,n,r);}consume(t){if(this.map.sort(function(o,a){return o[0]-a[0]}),this.map.length===0)return;let n=this.map.length,r=[];for(;n>0;)n-=1,r.push(t.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),t.length=this.map[n][0];r.push(t.slice()),t.length=0;let i=r.pop();for(;i;){for(let o of i)t.push(o);i=r.pop();}this.map.length=0;}};function ah(e,t,n,r){let i=0;if(!(n===0&&r.length===0)){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1;}e.map.push([t,n,r]);}}function ku(e,t){let n=false,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]==="enter")i[1].type==="tableContent"&&r.push(e[t+1][1].type==="tableDelimiterMarker"?"left":"none");else if(i[1].type==="tableContent"){if(e[t-1][1].type==="tableDelimiterMarker"){let o=r.length-1;r[o]=r[o]==="left"?"center":"right";}}else if(i[1].type==="tableDelimiterRow")break}else i[0]==="enter"&&i[1].type==="tableDelimiterRow"&&(n=true);t+=1;}return r}function vo(){return {flow:{null:{name:"table",tokenize:lh,resolveAll:sh}}}}function lh(e,t,n){let r=this,i=0,o=0,a;return l;function l(w){let Q=r.events.length-1;for(;Q>-1;){let V=r.events[Q][1].type;if(V==="lineEnding"||V==="linePrefix")Q--;else break}let X=Q>-1?r.events[Q][1].type:null,L=X==="tableHead"||X==="tableRow"?k:s;return L===k&&r.parser.lazy[r.now().line]?n(w):L(w)}function s(w){return e.enter("tableHead"),e.enter("tableRow"),u(w)}function u(w){return w===124||(a=true,o+=1),p(w)}function p(w){return w===null?n(w):I(w)?o>1?(o=0,r.interrupt=true,e.exit("tableRow"),e.enter("lineEnding"),e.consume(w),e.exit("lineEnding"),m):n(w):F(w)?D(e,p,"whitespace")(w):(o+=1,a&&(a=false,i+=1),w===124?(e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),a=true,p):(e.enter("data"),c(w)))}function c(w){return w===null||w===124||K(w)?(e.exit("data"),p(w)):(e.consume(w),w===92?f:c)}function f(w){return w===92||w===124?(e.consume(w),c):c(w)}function m(w){return r.interrupt=false,r.parser.lazy[r.now().line]?n(w):(e.enter("tableDelimiterRow"),a=false,F(w)?D(e,h,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(w):h(w))}function h(w){return w===45||w===58?_(w):w===124?(a=true,e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),v):M(w)}function v(w){return F(w)?D(e,_,"whitespace")(w):_(w)}function _(w){return w===58?(o+=1,a=true,e.enter("tableDelimiterMarker"),e.consume(w),e.exit("tableDelimiterMarker"),y):w===45?(o+=1,y(w)):w===null||I(w)?P(w):M(w)}function y(w){return w===45?(e.enter("tableDelimiterFiller"),S(w)):M(w)}function S(w){return w===45?(e.consume(w),S):w===58?(a=true,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(w),e.exit("tableDelimiterMarker"),z):(e.exit("tableDelimiterFiller"),z(w))}function z(w){return F(w)?D(e,P,"whitespace")(w):P(w)}function P(w){return w===124?h(w):w===null||I(w)?!a||i!==o?M(w):(e.exit("tableDelimiterRow"),e.exit("tableHead"),t(w)):M(w)}function M(w){return n(w)}function k(w){return e.enter("tableRow"),j(w)}function j(w){return w===124?(e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),j):w===null||I(w)?(e.exit("tableRow"),t(w)):F(w)?D(e,j,"whitespace")(w):(e.enter("data"),$(w))}function $(w){return w===null||w===124||K(w)?(e.exit("data"),j(w)):(e.consume(w),w===92?W:$)}function W(w){return w===92||w===124?(e.consume(w),$):$(w)}}function sh(e,t){let n=-1,r=true,i=0,o=[0,0,0,0],a=[0,0,0,0],l=false,s=0,u,p,c,f=new mr;for(;++n<e.length;){let m=e[n],h=m[1];m[0]==="enter"?h.type==="tableHead"?(l=false,s!==0&&(_u(f,t,s,u,p),p=void 0,s=0),u={type:"table",start:Object.assign({},h.start),end:Object.assign({},h.end)},f.add(n,0,[["enter",u,t]])):h.type==="tableRow"||h.type==="tableDelimiterRow"?(r=true,c=void 0,o=[0,0,0,0],a=[0,n+1,0,0],l&&(l=false,p={type:"tableBody",start:Object.assign({},h.start),end:Object.assign({},h.end)},f.add(n,0,[["enter",p,t]])),i=h.type==="tableDelimiterRow"?2:p?3:1):i&&(h.type==="data"||h.type==="tableDelimiterMarker"||h.type==="tableDelimiterFiller")?(r=false,a[2]===0&&(o[1]!==0&&(a[0]=a[1],c=dr(f,t,o,i,void 0,c),o=[0,0,0,0]),a[2]=n)):h.type==="tableCellDivider"&&(r?r=false:(o[1]!==0&&(a[0]=a[1],c=dr(f,t,o,i,void 0,c)),o=a,a=[o[1],n,0,0])):h.type==="tableHead"?(l=true,s=n):h.type==="tableRow"||h.type==="tableDelimiterRow"?(s=n,o[1]!==0?(a[0]=a[1],c=dr(f,t,o,i,n,c)):a[1]!==0&&(c=dr(f,t,a,i,n,c)),i=0):i&&(h.type==="data"||h.type==="tableDelimiterMarker"||h.type==="tableDelimiterFiller")&&(a[3]=n);}for(s!==0&&_u(f,t,s,u,p),f.consume(t.events),n=-1;++n<t.events.length;){let m=t.events[n];m[0]==="enter"&&m[1].type==="table"&&(m[1]._align=ku(t.events,n));}return e}function dr(e,t,n,r,i,o){let a=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",l="tableContent";n[0]!==0&&(o.end=Object.assign({},Ut(t.events,n[0])),e.add(n[0],0,[["exit",o,t]]));let s=Ut(t.events,n[1]);if(o={type:a,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[["enter",o,t]]),n[2]!==0){let u=Ut(t.events,n[2]),p=Ut(t.events,n[3]),c={type:l,start:Object.assign({},u),end:Object.assign({},p)};if(e.add(n[2],0,[["enter",c,t]]),r!==2){let f=t.events[n[2]],m=t.events[n[3]];if(f[1].end=Object.assign({},m[1].end),f[1].type="chunkText",f[1].contentType="text",n[3]>n[2]+1){let h=n[2]+1,v=n[3]-n[2]-1;e.add(h,v,[]);}}e.add(n[3]+1,0,[["exit",c,t]]);}return i!==void 0&&(o.end=Object.assign({},Ut(t.events,i)),e.add(i,0,[["exit",o,t]]),o=void 0),o}function _u(e,t,n,r,i){let o=[],a=Ut(t.events,n);i&&(i.end=Object.assign({},a),o.push(["exit",i,t])),r.end=Object.assign({},a),o.push(["exit",r,t]),e.add(n+1,0,o);}function Ut(e,t){let n=e[t],r=n[0]==="enter"?"start":"end";return n[1][r]}var uh={name:"tasklistCheck",tokenize:ch};function yo(){return {text:{91:uh}}}function ch(e,t,n){let r=this;return i;function i(s){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(s):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),o)}function o(s){return K(s)?(e.enter("taskListCheckValueUnchecked"),e.consume(s),e.exit("taskListCheckValueUnchecked"),a):s===88||s===120?(e.enter("taskListCheckValueChecked"),e.consume(s),e.exit("taskListCheckValueChecked"),a):n(s)}function a(s){return s===93?(e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),l):n(s)}function l(s){return I(s)?t(s):F(s)?e.check({tokenize:ph},t,n)(s):n(s)}}function ph(e,t,n){return D(e,r,"whitespace");function r(i){return i===null?n(i):t(i)}}function zu(e){return Hn([fo(),ho(),go(e),vo(),yo()])}var fh={};function hr(e){let t=this,n=e||fh,r=t.data(),i=r.micromarkExtensions||(r.micromarkExtensions=[]),o=r.fromMarkdownExtensions||(r.fromMarkdownExtensions=[]),a=r.toMarkdownExtensions||(r.toMarkdownExtensions=[]);i.push(zu(n)),o.push(uo()),a.push(co(n));}var mh="2409756-2026-12-30T12:11:12.676Z".split("-")[0],dh="https://chat.converzen.de",Su=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.159 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"})}),Cu=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 18L18 6M6 6l12 12"})}),hh=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"})}),gh=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"})}),Bt=({custom:e,fallback:t,className:n})=>e?x("span",{className:n,dangerouslySetInnerHTML:{__html:e}}):t,vh=({title:e,subtitle:t,onClose:n,onClear:r,darkMode:i,icons:o,authControl:a,accessory:l})=>x("div",{className:`cvz-p-4 cvz-shadow-md cvz-flex cvz-justify-between cvz-items-start ${i?"cvz-bg-gradient-to-b cvz-from-gray-900 cvz-to-gray-800 cvz-text-white":"cvz-bg-gradient-to-b cvz-from-blue-600 cvz-to-blue-500 cvz-text-white"}`,children:[x("div",{className:"cvz-flex cvz-items-center cvz-gap-3",children:[x("div",{className:"cvz-relative",children:[x("div",{className:`cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-border-2 ${i?"cvz-border-gray-800":"cvz-border-blue-600"}`}),x("div",{className:"cvz-absolute cvz-top-0 cvz-left-0 cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-animate-ping cvz-opacity-75"})]}),x("div",{children:[x("h3",{className:"cvz-font-bold cvz-text-lg cvz-leading-tight",children:e}),t&&x("p",{className:`cvz-text-xs cvz-mt-0.5 ${i?"cvz-text-gray-300":"cvz-text-blue-100"}`,children:t})]})]}),x("div",{className:"cvz-flex cvz-gap-2 cvz-items-center",children:[l,a,x("button",{onClick:r,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Clear History",children:x(Bt,{custom:o?.clear,fallback:x(gh,{}),className:"cvz-w-5 cvz-h-5"})}),x("button",{onClick:n,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Close Chat",children:x(Bt,{custom:o?.close,fallback:x(Cu,{}),className:"cvz-w-6 cvz-h-6"})})]})]}),yh=({content:e,enableMarkdown:t,darkMode:n})=>t?x("div",{className:"cvz-markdown-content",children:x(Ri,{remarkPlugins:[hr],components:{p:({children:r})=>x("p",{className:`cvz-mb-2 cvz-last:cvz-mb-0 ${n?"cvz-text-gray-100":""}`,children:r}),h1:({children:r})=>x("h1",{className:`cvz-text-xl cvz-font-bold cvz-mb-2 cvz-mt-4 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h2:({children:r})=>x("h2",{className:`cvz-text-lg cvz-font-bold cvz-mb-2 cvz-mt-3 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h3:({children:r})=>x("h3",{className:`cvz-text-base cvz-font-bold cvz-mb-1 cvz-mt-2 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),ul:({children:r})=>x("ul",{className:`cvz-list-disc cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),ol:({children:r})=>x("ol",{className:`cvz-list-decimal cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),li:({children:r})=>x("li",{className:"cvz-ml-2",children:r}),code:({children:r})=>x("code",{className:`cvz-px-1 cvz-py-0.5 cvz-rounded cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),pre:({children:r})=>x("pre",{className:`cvz-p-2 cvz-rounded cvz-overflow-x-auto cvz-mb-2 cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),blockquote:({children:r})=>x("blockquote",{className:`cvz-border-l-4 cvz-pl-3 cvz-italic cvz-mb-2 ${n?"cvz-border-gray-600 cvz-text-gray-300":"cvz-border-gray-300"}`,children:r}),strong:({children:r})=>x("strong",{className:"cvz-font-bold",children:r}),em:({children:r})=>x("em",{className:"cvz-italic",children:r}),a:({children:r,href:i})=>x("a",{href:i,className:`cvz-underline ${n?"cvz-text-blue-400 cvz-hover:cvz-text-blue-300":"cvz-text-blue-600 cvz-hover:cvz-text-blue-800"}`,target:"_blank",rel:"noopener noreferrer",children:r}),table:({children:r})=>x("div",{className:"cvz-overflow-x-auto cvz-mb-2",children:x("table",{className:`cvz-w-full cvz-text-sm cvz-border-collapse ${n?"cvz-text-gray-100":""}`,children:r})}),thead:({children:r})=>x("thead",{className:`${n?"cvz-bg-gray-700":"cvz-bg-gray-100"}`,children:r}),tbody:({children:r})=>x("tbody",{children:r}),tr:({children:r})=>x("tr",{className:`cvz-border-b ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:r}),th:({children:r})=>x("th",{className:`cvz-px-3 cvz-py-1.5 cvz-text-left cvz-font-semibold cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r}),td:({children:r})=>x("td",{className:`cvz-px-3 cvz-py-1.5 cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r})},children:e})}):Fe("span",null,e),bh="Anzeige",xh=({cards:e,sponsoredLabel:t,darkMode:n})=>x("div",{className:"cvz-mt-2 cvz-flex cvz-flex-col cvz-gap-2","data-cvz-cards":true,children:e.map(r=>{let i=r.sponsored!==false;return x("a",{href:r.url,target:"_blank",rel:i?"sponsored noopener noreferrer":"noopener noreferrer",className:`cvz-flex cvz-gap-3 cvz-items-center cvz-p-2 cvz-rounded-xl cvz-border cvz-no-underline cvz-transition-colors ${n?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-bg-white cvz-border-gray-200 cvz-text-gray-800 hover:cvz-bg-gray-50"}`,children:[r.imageUrl&&x("img",{src:r.imageUrl,alt:"",loading:"lazy",className:"cvz-w-12 cvz-h-12 cvz-rounded-lg cvz-object-cover cvz-flex-shrink-0"}),x("span",{className:"cvz-flex cvz-flex-col cvz-min-w-0 cvz-text-xs",children:[i&&x("span",{className:`cvz-uppercase cvz-tracking-wide cvz-font-semibold ${n?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:t||bh}),x("span",{className:"cvz-font-semibold cvz-text-sm cvz-truncate",children:r.title}),r.description&&x("span",{className:n?"cvz-text-gray-300":"cvz-text-gray-600",children:r.description}),r.merchant&&x("span",{className:n?"cvz-text-gray-400":"cvz-text-gray-500",children:r.merchant})]})]},r.url)})}),wh=({messages:e,isStreaming:t,streamingMessage:n,thinkingMessage:r,activeToolCall:i,isFinalizingRef:o,messagesEndRef:a,enableMarkdown:l,darkMode:s,icons:u,sponsoredLabel:p,interruptedLabel:c})=>{let f=Sn(null),[m,h]=ge(true);return Re(()=>{let v=f.current;if(!v)return;let _=()=>{let{scrollTop:y,scrollHeight:S,clientHeight:z}=v,P=S-y-z<100;h(P);};return v.addEventListener("scroll",_),()=>v.removeEventListener("scroll",_)},[]),Re(()=>{m&&a.current&&a.current.scrollIntoView({behavior:"smooth"});},[e,n,r,i,m,a]),x("div",{ref:f,className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-4 cvz-space-y-4 ${s?"cvz-bg-gray-900 cvz-scrollbar-dark":"cvz-bg-gray-50 cvz-scrollbar-light"}`,children:[e.length===0&&!n&&x("div",{className:`cvz-flex cvz-flex-col cvz-items-center cvz-justify-center cvz-h-full cvz-space-y-2 ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:[x(Bt,{custom:u?.launcher,fallback:x(Su,{}),className:"cvz-w-6 cvz-h-6"}),x("p",{className:"cvz-text-sm",children:"Start a conversation"})]}),e.map(v=>x("div",{children:[x("div",{className:`cvz-flex ${v.role==="USER"?"cvz-justify-end":"cvz-justify-start"}`,children:x("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-text-sm cvz-shadow-sm ${v.role==="USER"?s?"cvz-bg-blue-500 cvz-text-white cvz-rounded-br-none":"cvz-bg-blue-600 cvz-text-white cvz-rounded-br-none":s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border cvz-border-gray-700 cvz-rounded-bl-none":"cvz-bg-white cvz-text-gray-800 cvz-border cvz-border-gray-100 cvz-rounded-bl-none"}`,children:x(yh,{content:v.content,enableMarkdown:l,darkMode:s})})}),v.role==="ASSISTANT"&&v.interrupted&&x("div",{className:`cvz-mt-1 cvz-ml-1 cvz-text-[11px] cvz-italic ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,"data-cvz-interrupted":true,children:c||"Interrupted"}),v.role==="ASSISTANT"&&v.cards&&v.cards.length>0&&x("div",{className:"cvz-flex cvz-justify-start",children:x("div",{className:"cvz-max-w-[85%] cvz-w-full",children:x(xh,{cards:v.cards,sponsoredLabel:p,darkMode:s})})})]},v.createdAt.toString())),t&&n&&!o.current&&x("div",{className:"cvz-flex cvz-justify-start",children:x("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-text-sm cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border-gray-700":"cvz-bg-white cvz-text-gray-800 cvz-border-gray-100"}`,children:n})}),t&&!n&&x("div",{className:"cvz-flex cvz-justify-start",children:x("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:i?x("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:["Calling ",i,"\u2026"]}):r?x("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:r}):x("div",{className:"cvz-flex cvz-space-x-1",children:[x("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"0ms"}}),x("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"150ms"}}),x("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"300ms"}})]})})}),x("div",{ref:a})]})},kh=({value:e,onChange:t,onSubmit:n,isLoading:r,placeholder:i,darkMode:o,icons:a,accessory:l})=>x("form",{onSubmit:n,className:`cvz-p-4 cvz-border-t ${o?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:[x("div",{className:"cvz-flex cvz-items-center cvz-gap-2",children:[l,x("div",{className:"cvz-relative cvz-flex cvz-items-center cvz-flex-1",children:[x("input",{type:"text",value:e,onChange:s=>t(s.target.value),placeholder:i,className:`cvz-w-full cvz-border cvz-text-sm cvz-rounded-full cvz-pl-4 cvz-pr-12 cvz-py-3 cvz-focus:cvz-outline-none cvz-focus:cvz-ring-1 cvz-transition-all ${o?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100 cvz-placeholder-gray-400 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500":"cvz-bg-gray-50 cvz-border-gray-200 cvz-text-gray-900 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500"}`}),x("button",{type:"submit",disabled:!e.trim()||r,className:`cvz-absolute cvz-right-2 cvz-p-2 cvz-text-white cvz-rounded-full cvz-disabled:cvz-opacity-50 cvz-transition-colors cvz-shadow-sm ${o?"cvz-bg-blue-500 cvz-hover:cvz-bg-blue-600 cvz-disabled:cvz-hover:cvz-bg-blue-500":"cvz-bg-blue-600 cvz-hover:cvz-bg-blue-700 cvz-disabled:cvz-hover:cvz-bg-blue-600"}`,children:x(Bt,{custom:a?.send,fallback:x(hh,{}),className:"cvz-w-5 cvz-h-5"})})]})]}),x("div",{className:"cvz-text-center cvz-mt-2",children:x("p",{className:`cvz-text-[10px] ${o?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:["Powered by ConverZen",x("span",{className:o?"cvz-text-gray-600":"cvz-text-gray-300",children:[" \xB7 ",mh]})]})})]}),Eu=({config:e,core:t,headerAccessory:n,inputAccessory:r,inputNotice:i,footer:o})=>{let[a,l]=ge(""),[s,u]=ge(false),p=Pa(e.endUserLabels),c=Sn(null),f=async P=>{if(P?.preventDefault(),!a.trim()||t.isStreaming)return;let M=a;l(""),await t.sendMessage(M);},m=async()=>{window.confirm("Are you sure you want to clear your chat history?")&&await t.clearHistory();},h=Ra(e.style),v=Na(e.style),_=Da(e.style),y=Oa(e.style,t.isOpen),S=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="bottom-left")||typeof e.style.position=="object"&&e.style.position.bottom,z=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="top-right")||typeof e.style.position=="object"&&e.style.position.right;return x("div",{className:"cvz-fixed cvz-z-[9999] cvz-font-sans",style:h,children:[x("div",{className:`
          cvz-absolute cvz-rounded-2xl cvz-shadow-2xl cvz-flex cvz-flex-col cvz-overflow-hidden
          cvz-transition-all cvz-duration-300
          ${e.darkMode?"cvz-bg-gray-800":"cvz-bg-white"}
          ${S?"cvz-bottom-20":"cvz-top-20"}
          ${z?"cvz-right-0":"cvz-left-0"}
          ${S&&z?"cvz-origin-bottom-right":S&&!z?"cvz-origin-bottom-left":!S&&z?"cvz-origin-top-right":"cvz-origin-top-left"}
          ${t.isOpen?"cvz-opacity-100 cvz-scale-100 cvz-translate-y-0":"cvz-opacity-0 cvz-scale-95 cvz-translate-y-4 cvz-pointer-events-none"}
        `,style:{...v,borderColor:_,borderWidth:"1px",borderStyle:"solid"},children:[x(vh,{title:e.headerMsg||"Support Chat",subtitle:e.subheaderMsg||"We typically reply in a few minutes",onClose:()=>t.close(),onClear:m,darkMode:e.darkMode,icons:e.icons,accessory:n,authControl:e.endUserLicensing?x("button",{onClick:()=>u(true),className:`cvz-text-xs cvz-font-medium cvz-px-2 cvz-py-1 cvz-rounded-md cvz-transition-colors cvz-whitespace-nowrap ${e.darkMode?"cvz-text-gray-200 hover:cvz-bg-gray-700/50":"cvz-text-white hover:cvz-bg-blue-600/50"}`,title:t.endUserAuth?De(p.signedInAs,{email:t.endUserAuth.email}):p.signIn,children:t.endUserAuth?p.account:p.signIn}):void 0}),x("div",{ref:P=>t.setCaptchaContainer(P),className:`cvz-flex cvz-justify-center cvz-overflow-hidden cvz-transition-all cvz-duration-200 ${t.captchaPending?"cvz-max-h-32 cvz-py-2":"cvz-max-h-0 cvz-py-0"}`}),x(wh,{messages:t.messages,isStreaming:t.isStreaming,streamingMessage:t.streamingMessage,thinkingMessage:t.thinkingMessage,activeToolCall:t.activeToolCall,isFinalizingRef:t.isFinalizingRef,messagesEndRef:c,enableMarkdown:e.enableMarkdown,darkMode:e.darkMode,icons:e.icons,sponsoredLabel:e.sponsoredLabel,interruptedLabel:e.voiceInterruptedLabel}),t.showAuthNudge&&x("div",{className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-justify-between cvz-gap-2 ${e.darkMode?"cvz-bg-amber-900/40 cvz-text-amber-200":"cvz-bg-amber-50 cvz-text-amber-800"}`,children:[x("span",{children:Ne(t.endUserAuth)?p.balanceUsedUp:p.limitReached}),x("button",{onClick:()=>u(true),className:"cvz-underline cvz-font-medium cvz-shrink-0",children:Ne(t.endUserAuth)?p.account:p.signIn})]}),i,x(kh,{value:a,onChange:l,onSubmit:f,isLoading:t.isLoading||t.isStreaming,placeholder:e.promptPlaceholder||"Type a message...",darkMode:e.darkMode,icons:e.icons,accessory:r}),o,e.endUserLicensing&&x(Ma,{open:s,onClose:()=>u(false),darkMode:e.darkMode,baseUrl:e.chatUrl||dh,labels:p,locale:e.locale,endUserAuth:t.endUserAuth,login:t.loginEndUser,onSignOut:t.signOutEndUser,savePendingCheckout:P=>Tn(e).savePendingCheckout(P),initialEmail:Pn()??void 0})]}),x("button",{onClick:()=>t.isOpen?t.close():t.open(),className:`
          cvz-flex cvz-items-center cvz-justify-center
          cvz-w-14 cvz-h-14 cvz-rounded-full cvz-shadow-lg cvz-transition-all cvz-duration-300
          ${t.isOpen?"cvz-rotate-90":"cvz-hover:cvz-scale-105"}
        `,style:{backgroundColor:y.backgroundColor},onMouseEnter:P=>{!t.isOpen&&e.style?.buttonColor?.hover&&(P.currentTarget.style.backgroundColor=e.style.buttonColor.hover);},onMouseLeave:P=>{t.isOpen||(P.currentTarget.style.backgroundColor=y.backgroundColor);},children:x("div",{className:"cvz-text-white",children:t.isOpen?x(Bt,{custom:e.icons?.close,fallback:x(Cu,{}),className:"cvz-w-6 cvz-h-6"}):x(Bt,{custom:e.icons?.launcher,fallback:x(Su,{}),className:"cvz-w-6 cvz-h-6"})})})]})};var _h=({config:e})=>{let t=Ta(e);return x(Eu,{config:e,core:t})},Au=_h;var Iu=`*, ::before, ::after {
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
`;if(B){B.debounceRendering;B.debounceRendering=t=>{requestAnimationFrame(t);};}function Tu(e,t,n="cvz-widget-host"){let r=document.createElement("div");r.id=n,document.body.appendChild(r);let i=r.attachShadow({mode:"open"}),o=document.createElement("style");o.textContent=Iu,i.appendChild(o);let a=document.createElement("div");return a.id="cvz-root",i.appendChild(a),Kt(Fe(t,{config:e}),a),{hostElement:r,root:a}}var bo=class{hostElement=null;root=null;buildId="2409756-2026-12-30T12:11:12.676Z";init(t){if(this.hostElement){console.warn("cvzWidget is already initialized.");return}console.log("init: Initializing cvzWidget...",this.buildId),{hostElement:this.hostElement,root:this.root}=Tu(t,Au);}addCards(t){let n=Ia();if(!n){console.warn("addCards: cvzWidget is not initialized.");return}n.addCards(t);}hide(){if(!this.hostElement){console.warn("hide: cvzWidget is not initialized.");return}this.root&&(Kt(null,this.root),this.root=null),this.hostElement&&(this.hostElement.remove(),this.hostElement=null);}},Pu=new bo;typeof window<"u"&&(window.cvzWidget=Pu);var CS=Pu;exports.default=CS;exports.mountApp=Tu;Object.defineProperty(exports,'__esModule',{value:true});return exports;})({});