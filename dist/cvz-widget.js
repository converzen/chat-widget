(function(exports){'use strict';var Pu=Object.create;var dr=Object.defineProperty;var Lu=Object.getOwnPropertyDescriptor;var Mu=Object.getOwnPropertyNames;var Ru=Object.getPrototypeOf,Nu=Object.prototype.hasOwnProperty;var Vt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},vo=(e,t)=>{for(var n in t)dr(e,n,{get:t[n],enumerable:true});},Du=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Mu(t))!Nu.call(e,i)&&i!==n&&dr(e,i,{get:()=>t[i],enumerable:!(r=Lu(t,i))||r.enumerable});return e};var bo=(e,t,n)=>(n=e!=null?Pu(Ru(e)):{},Du(dr(n,"default",{value:e,enumerable:true}),e));var Xa=Vt((wy,Ya)=>{"use strict";var Wa=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,Hc=/\n/g,Vc=/^\s*/,Wc=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,$c=/^:\s*/,qc=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,Kc=/^[;\s]*/,Yc=/^\s+|\s+$/g,Xc=`
`,$a="/",qa="*",ft="",Gc="comment",Jc="declaration";function Qc(e,t){if(typeof e!="string")throw new TypeError("First argument must be a string");if(!e)return [];t=t||{};var n=1,r=1;function i(h){var y=h.match(Hc);y&&(n+=y.length);var _=h.lastIndexOf(Xc);r=~_?h.length-_:r+h.length;}function o(){var h={line:n,column:r};return function(y){return y.position=new a(h),u(),y}}function a(h){this.start=h,this.end={line:n,column:r},this.source=t.source;}a.prototype.content=e;function l(h){var y=new Error(t.source+":"+n+":"+r+": "+h);if(y.reason=h,y.filename=t.source,y.line=n,y.column=r,y.source=e,!t.silent)throw y}function s(h){var y=h.exec(e);if(y){var _=y[0];return i(_),e=e.slice(_.length),y}}function u(){s(Vc);}function p(h){var y;for(h=h||[];y=c();)y!==!1&&h.push(y);return h}function c(){var h=o();if(!($a!=e.charAt(0)||qa!=e.charAt(1))){for(var y=2;ft!=e.charAt(y)&&(qa!=e.charAt(y)||$a!=e.charAt(y+1));)++y;if(y+=2,ft===e.charAt(y-1))return l("End of comment missing");var _=e.slice(2,y-2);return r+=2,i(_),e=e.slice(y),r+=2,h({type:Gc,comment:_})}}function f(){var h=o(),y=s(Wc);if(y){if(c(),!s($c))return l("property missing ':'");var _=s(qc),v=h({type:Jc,property:Ka(y[0].replace(Wa,ft)),value:_?Ka(_[0].replace(Wa,ft)):ft});return s(Kc),v}}function m(){var h=[];p(h);for(var y;y=f();)y!==!1&&(h.push(y),p(h));return h}return u(),m()}function Ka(e){return e?e.replace(Yc,ft):ft}Ya.exports=Qc;});var Ga=Vt(Jt=>{"use strict";var Zc=Jt&&Jt.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(Jt,"__esModule",{value:!0});Jt.default=tp;var ep=Zc(Xa());function tp(e,t){let n=null;if(!e||typeof e!="string")return n;let r=(0,ep.default)(e),i=typeof t=="function";return r.forEach(o=>{if(o.type!=="declaration")return;let{property:a,value:l}=o;i?t(a,l,o):l&&(n=n||{},n[a]=l);}),n}});var Qa=Vt(Dn=>{"use strict";Object.defineProperty(Dn,"__esModule",{value:!0});Dn.camelCase=void 0;var np=/^--[a-zA-Z0-9_-]+$/,rp=/-([a-z])/g,ip=/^[^-]+$/,op=/^-(webkit|moz|ms|o|khtml)-/,ap=/^-(ms)-/,lp=function(e){return !e||ip.test(e)||np.test(e)},sp=function(e,t){return t.toUpperCase()},Ja=function(e,t){return "".concat(t,"-")},up=function(e,t){return t===void 0&&(t={}),lp(e)?e:(e=e.toLowerCase(),t.reactCompat?e=e.replace(ap,Ja):e=e.replace(op,Ja),e.replace(rp,sp))};Dn.camelCase=up;});var el=Vt((Kr,Za)=>{"use strict";var cp=Kr&&Kr.__importDefault||function(e){return e&&e.__esModule?e:{default:e}},pp=cp(Ga()),fp=Qa();function qr(e,t){var n={};return !e||typeof e!="string"||(0,pp.default)(e,function(r,i){r&&i&&(n[(0,fp.camelCase)(r,t)]=i);}),n}qr.default=qr;Za.exports=qr;});var Ss=Vt((Jk,zs)=>{"use strict";var ar=Object.prototype.hasOwnProperty,_s=Object.prototype.toString,ys=Object.defineProperty,vs=Object.getOwnPropertyDescriptor,bs=function(t){return typeof Array.isArray=="function"?Array.isArray(t):_s.call(t)==="[object Array]"},xs=function(t){if(!t||_s.call(t)!=="[object Object]")return !1;var n=ar.call(t,"constructor"),r=t.constructor&&t.constructor.prototype&&ar.call(t.constructor.prototype,"isPrototypeOf");if(t.constructor&&!n&&!r)return !1;var i;for(i in t);return typeof i>"u"||ar.call(t,i)},ws=function(t,n){ys&&n.name==="__proto__"?ys(t,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):t[n.name]=n.newValue;},ks=function(t,n){if(n==="__proto__")if(ar.call(t,n)){if(vs)return vs(t,n).value}else return;return t[n]};zs.exports=function e(){var t,n,r,i,o,a,l=arguments[0],s=1,u=arguments.length,p=!1;for(typeof l=="boolean"&&(p=l,l=arguments[1]||{},s=2),(l==null||typeof l!="object"&&typeof l!="function")&&(l={});s<u;++s)if(t=arguments[s],t!=null)for(n in t)r=ks(l,n),i=ks(t,n),l!==i&&(p&&i&&(xs(i)||(o=bs(i)))?(o?(o=!1,a=r&&bs(r)?r:[]):a=r&&xs(r)?r:{},ws(l,{name:n,newValue:e(p,a,i)})):typeof i<"u"&&ws(l,{name:n,newValue:i}));return l};});var bn,U,zo,Ze,xo,So,Co,hr,dn,Wt,Eo,vr,gr,yr,gn={},yn=[],Uu=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,$t=Array.isArray;function qe(e,t){for(var n in t)e[n]=t[n];return e}function br(e){e&&e.parentNode&&e.parentNode.removeChild(e);}function Ue(e,t,n){var r,i,o,a={};for(o in t)o=="key"?r=t[o]:o=="ref"?i=t[o]:a[o]=t[o];if(arguments.length>2&&(a.children=arguments.length>3?bn.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)a[o]===void 0&&(a[o]=e.defaultProps[o]);return hn(e,a,r,i,null)}function hn(e,t,n,r,i){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++zo,__i:-1,__u:0};return i==null&&U.vnode!=null&&U.vnode(o),o}function Ce(e){return e.children}function Me(e,t){this.props=e,this.context=t;}function ut(e,t){if(t==null)return e.__?ut(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ut(e):null}function Bu(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],i=[],o=qe({},t);o.__v=t.__v+1,U.vnode&&U.vnode(o),xr(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??ut(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,Lo(r,o,i),t.__e=t.__=null,o.__e!=n&&Io(o);}}function Io(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Io(e)}function wo(e){(!e.__d&&(e.__d=true)&&Ze.push(e)&&!vn.__r++||xo!=U.debounceRendering)&&((xo=U.debounceRendering)||So)(vn);}function vn(){try{for(var e,t=1;Ze.length;)Ze.length>t&&Ze.sort(Co),e=Ze.shift(),t=Ze.length,Bu(e);}finally{Ze.length=vn.__r=0;}}function Ao(e,t,n,r,i,o,a,l,s,u,p){var c,f,m,h,y,_,v=r&&r.__k||yn,S=t.length;for(s=ju(n,t,v,s,S),c=0;c<S;c++)(m=n.__k[c])!=null&&(f=m.__i!=-1&&v[m.__i]||gn,m.__i=c,_=xr(e,m,f,i,o,a,l,s,u,p),h=m.__e,m.ref&&f.ref!=m.ref&&(f.ref&&wr(f.ref,null,m),p.push(m.ref,m.__c||h,m)),y==null&&h!=null&&(y=h),4&m.__u?(s=To(m,s,e),f.__e&&(f.__e=null)):typeof m.type=="function"&&_!==void 0?s=_:h&&(s=h.nextSibling),m.__u&=-7);return n.__e=y,s}function ju(e,t,n,r,i){var o,a,l,s,u,p=n.length,c=p,f=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=hn(null,a,null,null,null):$t(a)?a=e.__k[o]=hn(Ce,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=hn(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,s=o+f,a.__=e,a.__b=e.__b+1,l=null,(u=a.__i=Hu(a,n,s,c))!=-1&&(c--,(l=n[u])&&(l.__u|=2)),l==null||l.__v==null?(u==-1&&(i>p?f--:i<p&&f++),typeof a.type!="function"&&(a.__u|=4)):u!=s&&(u==s-1?f--:u==s+1?f++:(u>s?f--:f++,a.__u|=4))):e.__k[o]=null;if(c)for(o=0;o<p;o++)(l=n[o])!=null&&(2&l.__u)==0&&(l.__e==r&&(r=ut(l)),Ro(l,l));return r}function To(e,t,n){var r,i;if(typeof e.type=="function"){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=To(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=ut(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function qt(e,t){return t=t||[],e==null||typeof e=="boolean"||($t(e)?e.some(function(n){qt(n,t);}):t.push(e)),t}function Hu(e,t,n,r){var i,o,a,l=e.key,s=e.type,u=t[n],p=u!=null&&(2&u.__u)==0;if(u===null&&l==null||p&&l==u.key&&s==u.type)return n;if(r>(p?1:0)){for(i=n-1,o=n+1;i>=0||o<t.length;)if((u=t[a=i>=0?i--:o++])!=null&&(2&u.__u)==0&&l==u.key&&s==u.type)return a}return  -1}function ko(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Uu.test(t)?n:n+"px";}function mn(e,t,n,r,i){var o,a;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else {if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||ko(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||ko(e.style,t,n[t]);}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Eo,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[Wt]=r[Wt]:(n[Wt]=vr,e.addEventListener(t,o?yr:gr,o)):e.removeEventListener(t,o?yr:gr,o);else {if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===false&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n));}}function _o(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[dn]==null)t[dn]=vr++;else if(t[dn]<n[Wt])return;return n(U.event?U.event(t):t)}}}function xr(e,t,n,r,i,o,a,l,s,u){var p,c,f,m,h,y,_,v,S,z,P,M,w,H,q,W,x=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(s=!!(32&n.__u),o=[l=t.__e=n.__e]),(p=U.__b)&&p(t);e:if(typeof x=="function"){c=a.length;try{if(S=t.props,z=x.prototype&&x.prototype.render,P=(p=x.contextType)&&r[p.__c],M=p?P?P.props.value:p.__:r,n.__c?v=(f=t.__c=n.__c).__=f.__E:(z?t.__c=f=new x(S,M):(t.__c=f=new Me(S,M),f.constructor=x,f.render=Wu),P&&P.sub(f),f.state||(f.state={}),f.__n=r,m=f.__d=!0,f.__h=[],f._sb=[]),z&&f.__s==null&&(f.__s=f.state),z&&x.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=qe({},f.__s)),qe(f.__s,x.getDerivedStateFromProps(S,f.__s))),h=f.props,y=f.state,f.__v=t,m)z&&x.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),z&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else {if(z&&x.getDerivedStateFromProps==null&&S!==h&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(S,M),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(S,f.__s,M)===!1){t.__v!=n.__v&&(f.props=S,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(Z){Z&&(Z.__=t);}),yn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&a.push(f),l=ut(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(S,f.__s,M),z&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(h,y,_);});}if(f.context=M,f.props=S,f.__P=e,f.__e=!1,w=U.__r,H=0,z)f.state=f.__s,f.__d=!1,w&&w(t),p=f.render(f.props,f.state,f.context),yn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,w&&w(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++H<25);f.state=f.__s,f.getChildContext!=null&&(r=qe(qe({},r),f.getChildContext())),z&&!m&&f.getSnapshotBeforeUpdate!=null&&(_=f.getSnapshotBeforeUpdate(h,y)),q=p!=null&&p.type===Ce&&p.key==null?Mo(p.props.children):p,l=Ao(e,$t(q)?q:[q],t,n,r,i,o,a,l,s,u),f.base=t.__e,t.__u&=-161,f.__h.length&&a.push(f),v&&(f.__E=f.__=null);}catch(Z){if(a.length=c,t.__v=null,s||o!=null){if(Z.then){for(t.__u|=s?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;o!=null&&(o[o.indexOf(l)]=null),t.__e=l;}else if(o!=null)for(W=o.length;W--;)br(o[W]);}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),Z.then||Po(t),U.__e(Z,t,n);}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=Vu(n.__e,t,n,r,i,o,a,s,u);return (p=U.diffed)&&p(t),128&t.__u?void 0:l}function Po(e){e&&(e.__c&&(e.__c.__e=true),e.__k&&e.__k.some(Po));}function Lo(e,t,n){for(var r=0;r<n.length;r++)wr(n[r],n[++r],n[++r]);U.__c&&U.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i);});}catch(o){U.__e(o,i.__v);}});}function Mo(e){return typeof e!="object"||e==null||e.__b>0?e:$t(e)?e.map(Mo):e.constructor!==void 0?null:qe({},e)}function Vu(e,t,n,r,i,o,a,l,s){var u,p,c,f,m,h,y,_=n.props||gn,v=t.props,S=t.type;if(S=="svg"?i="http://www.w3.org/2000/svg":S=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(u=0;u<o.length;u++)if((m=o[u])&&"setAttribute"in m==!!S&&(S?m.localName==S:m.nodeType==3)){e=m,o[u]=null;break}}if(e==null){if(S==null)return document.createTextNode(v);e=document.createElementNS(i,S,v.is&&v),l&&(U.__m&&U.__m(t,o),l=false),o=null;}if(S==null)_===v||l&&e.data==v||(e.data=v);else {if(o=S=="textarea"&&v.defaultValue!=null?null:o&&bn.call(e.childNodes),!l&&o!=null)for(_={},u=0;u<e.attributes.length;u++)_[(m=e.attributes[u]).name]=m.value;for(u in _)m=_[u],u=="dangerouslySetInnerHTML"?c=m:u=="children"||u in v||u=="value"&&"defaultValue"in v||u=="checked"&&"defaultChecked"in v||mn(e,u,null,m,i);for(u in v)m=v[u],u=="children"?f=m:u=="dangerouslySetInnerHTML"?p=m:u=="value"?h=m:u=="checked"?y=m:l&&typeof m!="function"||_[u]===m||mn(e,u,m,_[u],i);if(p)l||c&&(p.__html==c.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(c&&(e.innerHTML=""),Ao(t.type=="template"?e.content:e,$t(f)?f:[f],t,n,r,S=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:n.__k&&ut(n,0),l,s),o!=null)for(u=o.length;u--;)br(o[u]);l&&S!="textarea"||(u="value",S=="progress"&&h==null?e.removeAttribute("value"):h!=null&&(h!==e[u]||S=="progress"&&!h||S=="option"&&h!=_[u])&&mn(e,u,h,_[u],i),u="checked",y!=null&&y!=e[u]&&mn(e,u,y,_[u],i));}return e}function wr(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t));}else e.current=t;}catch(i){U.__e(i,n);}}function Ro(e,t,n){var r,i;if(U.unmount&&U.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||wr(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount();}catch(o){U.__e(o,t);}r.base=r.__P=r.__n=null;}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&Ro(r[i],t,n||typeof e.type!="function");n||br(e.__e),e.__c=e.__=e.__e=void 0;}function Wu(e,t,n){return this.constructor(e,n)}function Kt(e,t,n){var r,i,o,a;t==document&&(t=document.documentElement),U.__&&U.__(e,t),i=(r="undefined"=="function")?null:t.__k,o=[],a=[],xr(t,e=(t).__k=Ue(Ce,null,[e]),i||gn,gn,t.namespaceURI,i?null:t.firstChild?bn.call(t.childNodes):null,o,i?i.__e:t.firstChild,r,a),Lo(o,e,a),e.props.children=null;}bn=yn.slice,U={__e:function(e,t,n,r){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),a=i.__d),a)return i.__E=i}catch(l){e=l;}throw e}},zo=0,Me.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=qe({},this.state),typeof e=="function"&&(e=e(qe({},n),this.props)),e&&qe(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),wo(this));},Me.prototype.forceUpdate=function(e){this.__v&&(this.__e=true,e&&this.__h.push(e),wo(this));},Me.prototype.render=Ce,Ze=[],So=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Co=function(e,t){return e.__v.__b-t.__v.__b},vn.__r=0,hr=Math.random().toString(8),dn="__d"+hr,Wt="__a"+hr,Eo=/(PointerCapture)$|Capture$/i,vr=0,gr=_o(false),yr=_o(true);var St,oe,kr,No,wn=0,Vo=[],se=U,Do=se.__b,Oo=se.__r,Fo=se.diffed,Uo=se.__c,Bo=se.unmount,jo=se.__;function kn(e,t){se.__h&&se.__h(oe,e,wn||t),wn=0;var n=oe.__H||(oe.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function ye(e){return wn=1,Wo(qo,e)}function Wo(e,t,n){var r=kn(St++,2);if(r.t=e,!r.__c&&(r.__=[qo(void 0,t),function(l){var s=r.__N?r.__N[0]:r.__[0],u=r.t(s,l);s!==u&&(r.__N=[u,r.__[1]],r.__c.setState({}));}],r.__c=oe,!oe.__f)){var i=function(l,s,u){if(!r.__c.__H)return  true;var p=false,c=r.__c.props!==l;if(r.__c.__H.__.some(function(m){if(m.__N){p=true;var h=m.__[0];m.__=m.__N,m.__N=void 0,h!==m.__[0]&&(c=true);}}),o){var f=o.call(this,l,s,u);return p?f||c:f}return !p||c};oe.__f=true;var o=oe.shouldComponentUpdate,a=oe.componentWillUpdate;oe.componentWillUpdate=function(l,s,u){if(this.__e){var p=o;o=void 0,i(l,s,u),o=p;}a&&a.call(this,l,s,u);},oe.shouldComponentUpdate=i;}return r.__N||r.__}function Re(e,t){var n=kn(St++,3);!se.__s&&zr(n.__H,t)&&(n.__=e,n.u=t,oe.__H.__h.push(n));}function $o(e,t){var n=kn(St++,4);!se.__s&&zr(n.__H,t)&&(n.__=e,n.u=t,oe.__h.push(n));}function _n(e){return wn=5,zn(function(){return {current:e}},[])}function zn(e,t){var n=kn(St++,7);return zr(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function $u(){for(var e;e=Vo.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(xn),t.__h.some(_r),t.__h=[];}catch(n){t.__h=[],se.__e(n,e.__v);}}}se.__b=function(e){oe=null,Do&&Do(e);},se.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),jo&&jo(e,t);},se.__r=function(e){Oo&&Oo(e),St=0;var t=(oe=e.__c).__H;t&&(kr===oe?(t.__h=[],oe.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})):(t.__h.some(xn),t.__h.some(_r),t.__h=[],St=0)),kr=oe;},se.diffed=function(e){Fo&&Fo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Vo.push(t)!==1&&No===se.requestAnimationFrame||((No=se.requestAnimationFrame)||qu)($u)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0);})),kr=oe=null;},se.__c=function(e,t){t.some(function(n){try{n.__h.some(xn),n.__h=n.__h.filter(function(r){return !r.__||_r(r)});}catch(r){t.some(function(i){i.__h&&(i.__h=[]);}),t=[],se.__e(r,n.__v);}}),Uo&&Uo(e,t);},se.unmount=function(e){Bo&&Bo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{xn(r);}catch(i){t=i;}}),n.__H=void 0,t&&se.__e(t,n.__v));};var Ho=typeof requestAnimationFrame=="function";function qu(e){var t,n=function(){clearTimeout(r),Ho&&cancelAnimationFrame(t),setTimeout(e);},r=setTimeout(n,35);Ho&&(t=requestAnimationFrame(n));}function xn(e){var t=oe,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),oe=t;}function _r(e){var t=oe;e.__c=e.__(),oe=t;}function zr(e,t){return !e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function qo(e,t){return typeof t=="function"?t(e):t}function Xu(e,t){for(var n in t)e[n]=t[n];return e}function Ko(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return  true;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return  true;return  false}function na(e,t){var n=t(),r=ye({t:{__:n,u:t}}),i=r[0].t,o=r[1];return $o(function(){i.__=n,i.u=t,Sr(i)&&o({t:i});},[e,n,t]),Re(function(){return Sr(i)&&o({t:i}),e(function(){Sr(i)&&o({t:i});})},[e]),n}function Sr(e){try{return !((t=e.__)===(n=e.u())&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return  true}var t,n;}function Yo(e,t){this.props=e,this.context=t;}(Yo.prototype=new Me).isPureReactComponent=true,Yo.prototype.shouldComponentUpdate=function(e,t){return Ko(this.props,e)||Ko(this.state,t)};var Xo=U.__b;U.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Xo&&Xo(e);};var Gu=U.__e;U.__e=function(e,t,n,r){if(e.then){for(var i,o=t;o=o.__;)if((i=o.__c)&&i.__c)return t.__e==null&&(t.__e=n.__e,t.__k=n.__k||[]),i.__c(e,t)}Gu(e,t,n,r);};var Go=U.unmount;function ra(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c();}),e.__c.__H=null),(e=Xu({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=true,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return ra(r,t,n)})),e}function ia(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return ia(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=true,e.__c.__P=n)),e}function Cr(){this.__u=0,this.o=null,this.__b=null;}function oa(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function Sn(){this.i=null,this.l=null;}U.unmount=function(e){var t=e.__c;t&&(t.__z=true),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),Go&&Go(e);},(Cr.prototype=new Me).__c=function(e,t){var n=t.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var i=oa(r.__v),o=false,a=function(){o||r.__z||(o=true,n.__R=null,i?i(s):s());};n.__R=a;var l=n.__P;n.__P=null;var s=function(){if(!--r.__u){if(r.state.__a){var u=r.state.__a;r.__v.__k[0]=ia(u,u.__c.__P,u.__c.__O);}var p;for(r.setState({__a:r.__b=null});p=r.o.pop();)p.__P=l,p.forceUpdate();}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(a,a);},Cr.prototype.componentWillUnmount=function(){this.o=[];},Cr.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=ra(this.__b,n,r.__O=r.__P);}this.__b=null;}var i=t.__a&&Ue(Ce,null,e.fallback);return i&&(i.__u&=-33),[Ue(Ce,null,t.__a?null:e.children),i]};var Jo=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2];}};(Sn.prototype=new Me).__a=function(e){var t=this,n=oa(t.__v),r=t.l.get(e);return r[0]++,function(i){var o=function(){t.props.revealOrder?(r.push(i),Jo(t,e,r)):i();};n?n(o):o();}},Sn.prototype.render=function(e){this.i=null,this.l=new Map;var t=qt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},Sn.prototype.componentDidUpdate=Sn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){Jo(e,n,t);});};var Ju=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Qu=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Zu=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,ec=/[A-Z0-9]/g,tc=typeof document<"u",nc=function(e){return (typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Me.prototype.isReactComponent=true,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Me.prototype,e,{configurable:true,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:true,writable:true,value:t});}});});var Qo=U.event;U.event=function(e){return Qo&&(e=Qo(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var rc={configurable:true,get:function(){return this.class}},Zo=U.vnode;U.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,i={},o=r.indexOf("-")==-1;for(var a in n){var l=n[a];if(!(a==="value"&&"defaultValue"in n&&l==null||tc&&a==="children"&&r==="noscript"||a==="class"||a==="className")){var s=a.toLowerCase();a==="defaultValue"&&"value"in n&&n.value==null?a="value":a==="download"&&l===true?l="":s==="translate"&&l==="no"?l=false:s[0]==="o"&&s[1]==="n"?s==="ondoubleclick"?a="ondblclick":s!=="onchange"||r!=="input"&&r!=="textarea"||nc(n.type)?s==="onfocus"?a="onfocusin":s==="onblur"?a="onfocusout":Zu.test(a)&&(a=s):s=a="oninput":o&&Qu.test(a)?a=a.replace(ec,"-$&").toLowerCase():l===null&&(l=void 0),s==="oninput"&&i[a=s]&&(a="oninputCapture"),i[a]=l;}}r=="select"&&(i.multiple&&Array.isArray(i.value)&&(i.value=qt(n.children).forEach(function(u){u.props.selected=i.value.indexOf(u.props.value)!=-1;})),i.defaultValue!=null&&(i.value=qt(n.children).forEach(function(u){u.props.selected=i.multiple?i.defaultValue.indexOf(u.props.value)!=-1:i.defaultValue==u.props.value;}))),n.class&&!n.className?(i.class=n.class,Object.defineProperty(i,"className",rc)):n.className&&(i.class=i.className=n.className),t.props=i;})(e),e.$$typeof=Ju,Zo&&Zo(e);};var ea=U.__r;U.__r=function(e){ea&&ea(e),e.__c;};var ta=U.diffed;U.diffed=function(e){ta&&ta(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value);};async function*ic(e){let t=new TextDecoder,n="",r=0;try{for(;;){let{done:i,value:o}=await e.read();if(i){if(n.trim()){let l=oc(n);for(let s of l)r+=1,yield s;}break}n+=t.decode(o,{stream:!0});let a=n.split(`
`);n=a.pop()||"";for(let l of a)if(l.startsWith("data: ")){let s=l.slice(6).trim();if(s)try{let u=JSON.parse(s);r+=1,yield u;}catch(u){console.error("Failed to parse SSE data:",s,u);}}}}finally{e.releaseLock(),console.log(`parseSSEStream: yielded ${r} events`);}}function oc(e){let t=[],n=e.split(`
`);for(let r of n)if(r.startsWith("data: ")){let i=r.slice(6).trim();if(i)try{t.push(JSON.parse(i));}catch(o){console.error("Failed to parse SSE data:",i,o);}}return t}async function*la(e){let{baseUrl:t,message:n,sessionId:r,persona:i,authToken:o,authType:a,maxTokens:l,clientId:s,extraContext:u,abortSignal:p}=e,c={"Content-Type":"application/json",Accept:"text/event-stream"};s&&(c["X-Client-Id"]=s),a==="apiKey"?c["X-API-Key"]=o:c.Authorization=`Bearer ${o}`;let f={message:n};!r&&a==="apiKey"&&i&&(f.persona=typeof i=="string"?{alias:i}:i),r&&(f.session=r),l&&(f.max_tokens=l),u&&Object.assign(f,u);let m;r?m="/api/chat/continuation/stream":m="/api/chat/completion/stream";let h=await fetch(`${t}${m}`,{method:"POST",headers:c,body:JSON.stringify(f),signal:p});if(!h.ok){let _=`HTTP ${h.status}: ${h.statusText}`;try{console.error(`error from completion: ${h.status} : ${h.statusText}`),_=(await h.json()).message||_;}catch{}yield {type:"error",message:`${h.status} ${_}`};return}if(!h.body){yield {type:"error",message:"No response body received"};return}let y=h.body.getReader();yield*ic(y);}var Ar="cvz_client_id",Ct="cvz_client_id_v2",Yt="cvz_client_id_captcha_gated",ua="cvz_client_id_last_forced_reissue",ca="issue_client_id";var ac=["invalid client_id","client_id does not belong to this account"];function lc(e){return typeof e=="object"&&e!==null&&"provider"in e&&"site_key"in e}function It(e){try{return localStorage.getItem(e)}catch{return null}}function At(e,t){try{localStorage.setItem(e,t);}catch{}}function et(e,t){return `${e}:${t}`}function Et(e){try{localStorage.removeItem(e);}catch{}}function sc(e){return It(et(Yt,e))==="1"}function uc(e,t){At(et(Yt,e),t?"1":"0");}function cc(e){let t=It(Ct);if(!t)return null;At(et(Ct,e),t);let n=It(Yt);return n!==null&&At(et(Yt,e),n),Et(Ct),Et(Yt),Et(ua),t}function pa(e){let t=e instanceof Error?e.message:typeof e=="string"?e:"";return ac.some(n=>t.includes(n))}function pc(){let e=It(Ar);if(e)return e;let t=crypto.randomUUID();return At(Ar,t),t}var Er=null;function fc(e){return Er||(Er=new Promise((t,n)=>{let r=document.createElement("script");r.src=`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(e)}`,r.async=true,r.onload=()=>t(),r.onerror=()=>n(new Error("failed to load reCAPTCHA script")),document.head.appendChild(r);})),Er}async function mc(e){return await fc(e),new Promise((t,n)=>{if(!window.grecaptcha){n(new Error("grecaptcha unavailable after script load"));return}window.grecaptcha.ready(()=>{window.grecaptcha.execute(e,{action:ca}).then(t,n);});})}var Ir=null;function dc(){return Ir||(Ir=new Promise((e,t)=>{let n=document.createElement("script");n.src="https://challenges.cloudflare.com/turnstile/v0/api.js",n.async=true,n.onload=()=>e(),n.onerror=()=>t(new Error("failed to load Turnstile script")),document.head.appendChild(n);})),Ir}async function hc(e,t){return await dc(),new Promise((n,r)=>{if(!window.turnstile){r(new Error("turnstile unavailable after script load"));return}let i=t?.getContainer?.()??null,o=i??document.createElement("div"),a=!i;a?(o.style.position="fixed",o.style.top="-9999px",o.style.left="-9999px",document.body.appendChild(o)):o.replaceChildren();let l,s=()=>{t?.onPending?.(false),l&&window.turnstile?.remove(l),a&&o.remove();};t?.onPending?.(true),l=window.turnstile.render(o,{sitekey:e,action:ca,callback:u=>{n(u),s();},"error-callback":u=>{r(u instanceof Error?u:new Error("Turnstile challenge failed")),s();}});})}function gc(e,t,n){return e==="recaptcha_v3"?mc(t):hc(t,n)}function sa(e,t,n){return fetch(`${e}/api/chat/client_id`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({widget_public_id:t,...n?{recaptcha_token:n}:{}})})}async function Tr(e,t,n){if(!t)return pc();let r=It(et(Ct,t))??cc(t);if(r)return r;try{let i=await sa(e,t),o=!1;if(i.status===400){let l=await i.json();if(lc(l)){o=!0;let s=await gc(l.provider,l.site_key,n);i=await sa(e,t,s);}else return console.warn("cvzWidget: client_id issuance failed (400)"),null}if(!i.ok)return console.warn(`cvzWidget: client_id issuance failed (${i.status})`),null;uc(t,o);let a=await i.json();return At(et(Ct,t),a.client_id),Et(Ar),a.client_id}catch(i){return console.warn("cvzWidget: client_id issuance failed",i),null}}async function fa(e,t,n){if(!t)return null;let r=et(Ct,t),i=et(ua,t);if(!sc(t)){let o=Number(It(i)??"0");if(Date.now()-o<36e5)return Et(r),null}return At(i,String(Date.now())),Et(r),Tr(e,t,n)}var yc="cvz_chat_history";function vc(e){let t=new TextEncoder().encode(e),n="";return t.forEach(r=>{n+=String.fromCharCode(r);}),btoa(n)}function bc(e){let t=atob(e),n=Uint8Array.from(t,r=>r.charCodeAt(0));return new TextDecoder().decode(n)}function Pr(e=yc){async function t(r,i){try{localStorage.setItem(e,vc(JSON.stringify({sessionId:r,messages:i})));}catch{}}async function n(){let r={sessionId:"",messages:[]};try{let i=localStorage.getItem(e);if(!i)return r;let o;try{o=JSON.parse(bc(i));}catch{o=JSON.parse(i);}return {sessionId:o.sessionId||"",messages:o.messages||[]}}catch{return r}}return {save:t,load:n}}var tt={rate_limited:"You've reached the usage limit for this assistant. Please try again later.",mic_denied:"Microphone access was blocked. Allow the microphone for this site to talk.",no_mic:"No microphone was found.",unavailable:"Voice is not available right now. Please try again in a moment.",connection_lost:"The voice connection was lost.",mic_muted:"Your microphone was muted by your device.",background_voices:"I can hear other voices in the background. Please move somewhere quieter or closer to the microphone."},Tt=class extends Error{constructor(n,r,i,o=false){super(i??r);this.kind=n;this.userMessage=r;this.unauthorized=o;this.name="VoiceStartError";}kind;userMessage;unauthorized};async function xc(e){let t=(await e.text().catch(()=>"")).trim();if(!t||t.startsWith("<"))return "";try{let n=JSON.parse(t);if(typeof n=="string")return n.trim();if(n&&typeof n=="object"){let{message:r,error:i}=n;return (typeof r=="string"?r:typeof i=="string"?i:"").trim()}return ""}catch{return t}}async function da(e,t){let n=await xc(e),r=`${t} rejected (${e.status})${n?`: ${n}`:""}`;if(e.status===429)return new Tt("rate_limited",n.slice(0,500)||tt.rate_limited,r);let i=e.status===401||e.status===403;return new Tt("unavailable",tt.unavailable,r,i)}var wc=["rate_limited","mic_denied","no_mic","unavailable"];function kc(e){if(e instanceof Tt)return  true;if(!e||typeof e!="object")return  false;let t=e;return t.name==="VoiceStartError"&&typeof t.kind=="string"&&wc.includes(t.kind)&&typeof t.userMessage=="string"}function ha(e){return kc(e)?e:new Tt("unavailable",tt.unavailable,e instanceof Error?e.message:String(e))}var _c="cvz_end_user_auth_v2",ga="cvz_end_user_last_email",zc="cvz_end_user_pending_checkout_v2",Sc="cvz_end_user_pending_login_v1";function En(e){try{return localStorage.getItem(e)}catch{return null}}function Cn(e,t){try{localStorage.setItem(e,t);}catch{}}function Lr(e){try{localStorage.removeItem(e);}catch{}}function Ne(e){return e?e.expiresAt-300>Date.now()/1e3:false}function Mr(e,t){if(!e)return null;try{let n=JSON.parse(e);if(n&&t(n))return n}catch{}return null}function In(e){let t=JSON.stringify([e.publicId??null,e.persona??null,e.historyKey??null]),n=`${_c}:${t}`,r=`${Sc}:${t}`,i=`${zc}:${t}`;return {authKey:n,loadAuth:()=>Mr(En(n),o=>typeof o.token=="string"&&typeof o.expiresAt=="number"&&typeof o.email=="string"),saveAuth(o){Cn(n,JSON.stringify(o)),Cn(ga,o.email);},clearAuth:()=>Lr(n),loadPendingLogin:()=>Mr(En(r),o=>typeof o.pendingId=="string"&&typeof o.email=="string"&&typeof o.startedAt=="number"&&Date.now()-o.startedAt<18e5),savePendingLogin:o=>Cn(r,JSON.stringify(o)),clearPendingLogin:()=>Lr(r),loadPendingCheckout:()=>Mr(En(i),o=>typeof o.pendingId=="string"&&typeof o.planId=="number"),savePendingCheckout:o=>Cn(i,JSON.stringify(o)),clearPendingCheckout:()=>Lr(i)}}function ya(){return En(ga)}function va(e){return e.type==="apiKey"?{"X-API-Key":e.token}:{Authorization:`Bearer ${e.token}`}}async function An(e){try{let t=await e.json();if(t&&typeof t.message=="string")return t.message;if(t&&typeof t.error=="string")return t.error}catch{}return `${e.status} ${e.statusText}`}async function ba(e,t,n,r,i){let o=await fetch(`${e}/api/chat/end_user/start_login`,{method:"POST",headers:{"Content-Type":"application/json",...va(t)},body:JSON.stringify({email:n,persona:r??void 0,language:i})});if(!o.ok)throw new Error(await An(o));return (await o.json()).pending_id}function Rr(e,t,n){return new Promise(r=>{let i=new EventSource(`${e}/api/chat/end_user/wait/${encodeURIComponent(t)}`),o=l=>{clearTimeout(a),i.close(),r(l);},a=setTimeout(()=>o({status:"timed_out"}),18e5);n?.addEventListener("abort",()=>o({status:"aborted"})),i.onmessage=l=>{try{o(JSON.parse(l.data));}catch{o({status:"error"});}},i.onerror=()=>{i.readyState===EventSource.CLOSED&&o({status:"error"});};})}async function xa(e,t){let n=await fetch(`${e}/api/chat/end_user/plans`,{headers:va(t)});if(!n.ok)throw new Error(await An(n));return (await n.json()).plans}async function wa(e,t){let n=await fetch(`${e}/api/chat/end_user/me`,{headers:{Authorization:`Bearer ${t}`}});if(!n.ok)throw new Error(await An(n));return await n.json()}async function ka(e,t,n,r,i){let o=await fetch(`${e}/api/chat/end_user/checkout`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({plan_id:n,success_url:r,cancel_url:i})});if(!o.ok)throw new Error(await An(o));let a=await o.json();return {checkoutUrl:a.checkout_url,pendingId:a.pending_id}}var nt="https://chat.converzen.de",_a="Hi, how can I help you ?",Cc=5;function za(e){return typeof e=="string"&&/^https?:\/\//i.test(e.trim())}function Nr(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Sa(e){if(!Array.isArray(e))return [];let t=[];for(let n of e){if(t.length>=Cc)break;if(!n||typeof n!="object")continue;let r=n,i=Nr(r.title);!i||!za(r.url)||t.push({title:i,url:r.url.trim(),description:Nr(r.description),imageUrl:za(r.imageUrl)?r.imageUrl.trim():void 0,merchant:Nr(r.merchant),sponsored:r.sponsored!==false});}return t}function Ca(e,t={}){let n=t.voiceSessionFactory,r=new Set,i=null,o={getContainer:()=>i,onPending:C=>c({captchaPending:C})},a=In(e),l={messages:[],sessionId:null,isOpen:e.autoOpen??false,isLoading:false,isStreaming:false,streamingMessage:"",thinkingMessage:"",activeToolCall:null,captchaPending:false,endUserAuth:(()=>{if(!e.endUserLicensing)return null;let C=a.loadAuth();return Ne(C)?C:null})(),showAuthNudge:false,voiceStatus:"idle",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null,voiceTtsPref:null},s=null,u=false;function p(){r.forEach(C=>C());}function c(C){l={...l,...C},p();}let f={current:false},m=e.persistMessages!==false,h=Pr(e.historyKey),y=e.onSaveMessages??(m?h.save:async()=>{}),_=e.onLoadMessages??(m?h.load:async()=>({sessionId:"",messages:[]})),v=null,S=null,z=null,P="",M=null,w="",H=null;function q(){if(!z){let C=e.chatUrl||nt;z=Tr(C,e.publicId,o);}return z}async function W(C=false){if(e.apiKey)return {token:e.apiKey,type:"apiKey"};if(!e.getToken)throw new Error("Either apiKey or getToken must be provided");let T=e.getToken;if(!C){let Y=S,Q=Y?.expiresAt==null?null:Y.expiresAt<1e12?Y.expiresAt*1e3:Y.expiresAt;if(Y&&(Q==null||Q>Date.now()+5e3))return {token:Y.token,type:"bearer"}}let F=async()=>{let Y=await T(await q());return typeof Y=="string"?{token:Y,expiresAt:void 0}:Y},R;try{R=await F();}catch(Y){if(!pa(Y))throw Y;let Q=e.chatUrl||nt;z=Promise.resolve(await fa(Q,e.publicId,o)),R=await F();}return S=R,{token:R.token,type:"bearer"}}async function x(C=false){return !C&&Ne(l.endUserAuth)?{token:l.endUserAuth.token,type:"bearer"}:W(C)}function Z(){let C=e.persona;return C?typeof C=="string"?{alias:C}:C:null}async function X(){if(Ne(l.endUserAuth))return l.endUserAuth.token;if(!e.apiKey&&e.getToken)return (await W()).token;if(!e.apiKey)throw new Error("Either apiKey or getToken must be provided");let C=e.chatUrl||nt,T=await q(),F=await fetch(`${C}/api/chat/get_token`,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":e.apiKey},body:JSON.stringify({user_id:"voice-widget",media_type:"voice",client_id:T??void 0,persona:Z()})});if(!F.ok)throw await da(F,"voice token request");let R=await F.json();if(!R||typeof R.token!="string")throw new Error("voice token response missing token");return R.token}async function L(C,T){let F=u;if(u=false,!C){c({voiceStage:"idle"});return}f.current=true;let R=l.messages,Y=[...R].reverse().find(I=>I.role==="USER"),Q={content:C,role:"ASSISTANT",createdAt:new Date().toISOString(),...F?{interrupted:true}:{}},Fe=[...R,Q],k=T||l.sessionId||"";c({messages:Fe,sessionId:T||l.sessionId,voiceStage:"idle",showAuthNudge:false}),setTimeout(()=>{f.current=false;},0),await y(k,Fe),g(Y?.content??"",Q,k);}function V(C){switch(C.type){case "status":c({voiceStage:C.stage});break;case "input":{let T=C.text?.trim();if(!T)break;let F=[...l.messages,{content:T,role:"USER",createdAt:new Date().toISOString()}];if(c({messages:F}),y(l.sessionId||"",F),e.onUserMessage)try{e.onUserMessage({question:T,sessionId:l.sessionId});}catch(R){console.error("cvzWidget: onUserMessage failed",R);}break}case "response":L(C.text,C.session_id);break;case "interrupted":u=true;break;case "tts_state":c({voiceTts:C.enabled});break;case "duck":case "unduck":break;case "notice":{let T=C.code==="background_voices"?e.voiceBackgroundVoicesLabel||tt.background_voices:C.message;T&&O(T);break}case "error":{u=false;let T=C.code==="rate_limited"&&e.endUserLicensing;O(C.message||"Voice error",{voiceStage:"idle",...T?{showAuthNudge:true}:{}});break}}}function O(C,T={}){let F=[...l.messages,{content:C,role:"SYSTEM",createdAt:new Date().toISOString()}];c({...T,messages:F}),y(l.sessionId||"",F);}function G(){let C=e.extraContext?.mcp_resources;if(!Array.isArray(C))return;let T=C.filter(F=>typeof F=="string"&&F.length>0);return T.length>0?T:void 0}async function re(C,T=false){if(!n||s||l.voiceStatus==="connecting"||l.voiceStatus==="connected")return;c({voiceStatus:"connecting",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null}),u=false;let F=false;try{F=Ne(l.endUserAuth);let R=await X(),Y=e.chatUrl||nt;s=await n({baseUrl:Y,token:R,sessionId:l.sessionId,audioElement:C,tts:l.voiceTtsPref,mcpResources:G(),audioProcessing:e.voiceAudioProcessing,callbacks:{onStatusChange:Q=>c(Q==="connected"?{voiceStatus:Q}:{voiceStatus:Q,voiceStage:"idle"}),onEvent:V,onMicMuted:Q=>{Q?O(e.voiceMicMutedLabel||tt.mic_muted,{voiceMicMuted:!0}):c({voiceMicMuted:!1});},onError:Q=>{console.warn("cvzVoiceWidget: voice connection failed:",Q),s?.stop(),s=null,O(tt.connection_lost,{voiceError:tt.connection_lost});}}});}catch(R){s=null;let Y=ha(R);if(Y.unauthorized&&F&&!T)return Ie(),c({voiceStatus:"idle"}),re(C,true);console.warn("cvzVoiceWidget: voice could not start:",Y.message);let Q={voiceStatus:"failed",voiceStage:"idle",voiceError:Y.userMessage};if(Y.kind==="rate_limited"&&e.endUserLicensing){c({...Q,showAuthNudge:true});return}O(Y.userMessage,Q);}}function he(){s&&(s.stop(),s=null),c({voiceStatus:"stopped",voiceStage:"idle",voiceMicMuted:false,voiceTts:null});}function ge(C){s?.send({type:"set_tts",enabled:C})?c({voiceTtsPref:C,voiceTts:C}):c({voiceTtsPref:C});}function d(C){if(l.voiceStatus!=="connected"||!s||!s.send({type:"text_input",text:C}))return  false;if(e.onUserMessage)try{e.onUserMessage({question:C,sessionId:l.sessionId});}catch(F){console.error("cvzWidget: onUserMessage failed",F);}let T=[...l.messages,{content:C,role:"USER",createdAt:new Date().toISOString()}];return c({messages:T,voiceStage:"thinking"}),y(l.sessionId||"",T),true}async function J(C,T,F,R=0){try{let Q=await x(R>0),Fe=e.chatUrl||nt,k=l.sessionId||"",I=la({baseUrl:Fe,sessionId:k,message:C.content,persona:e.persona,authToken:Q.token,authType:Q.type,clientId:await q()??void 0,extraContext:e.extraContext,abortSignal:F.signal}),B="",$=!1,ee=!1,de=!1,Se=0,Le=350,Qe=async()=>{if(!Se)return;let ie=Le-(Date.now()-Se);ie>0&&await new Promise(ne=>setTimeout(ne,ie));};for await(let ie of I){if(F.signal.aborted)break;switch(ie.type){case "session_created":case "session_continued":ie.session_id&&ie.session_id!==k&&(k=ie.session_id,c({sessionId:ie.session_id}));break;case "thinking":ie.content&&(de||(Se=Date.now()),de=!0,w+=ie.content,H||(H=requestAnimationFrame(()=>{let ne=w;w="",H=null,c({thinkingMessage:l.thinkingMessage+ne});})));break;case "tool_call_started":ie.name&&(await Qe(),de=!0,Se=Date.now(),c({activeToolCall:ie.name}));break;case "token":ie.content&&(de&&(await Qe(),de=!1,Se=0,w="",c({thinkingMessage:"",activeToolCall:null})),P+=ie.content,B+=ie.content,M||(M=requestAnimationFrame(()=>{let ne=P;P="",M=null,c({streamingMessage:l.streamingMessage+ne});})));break;case "done":{if(B&&k){f.current=!0;let ne={content:B,role:"ASSISTANT",createdAt:new Date().toISOString(),sources:ie.sources},we=[...T,ne];c({messages:we,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1,showAuthNudge:!1}),w="",setTimeout(()=>{f.current=!1;},0),await y(k,we),g(C.content,ne,k);}else c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),w="";v=null;return}case "error":{let ne=ie.code||"",we=ie.message||"",Ae=R===0&&Ne(l.endUserAuth);if((ne==="auth_failed"||we.includes("401")||we.includes("403")||we.includes("Unauthorized")||we.includes("Forbidden"))&&R<1&&(e.getToken&&!e.apiKey||Ae)){S=null,Ae&&Ie(),$=!0;break}if(ne==="session_expired"&&k&&R<1){c({sessionId:null}),ee=!0;break}if(ne==="rate_limited"&&e.endUserLicensing){c({showAuthNudge:!0,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),w="",v=null;return}let Tu={content:we||"An error occurred",role:"SYSTEM",createdAt:new Date().toISOString()},yo=[...T,Tu];c({messages:yo,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),w="",await y(k||"",yo),v=null;return}}}if(($||ee)&&R<1)return J(C,T,F,R+1);!F.signal.aborted&&!$&&!ee&&(c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),w="",v=null);}catch(Q){let Fe=R===0&&Ne(l.endUserAuth);if(Q instanceof Error&&(Q.message.includes("401")||Q.message.includes("403"))&&R<1&&(e.getToken&&!e.apiKey||Fe))return S=null,Fe&&Ie(),J(C,T,F,R+1);throw Q}}function _e(C,T){if(T.length===0)return;let F=l.messages.indexOf(C);if(F===-1)return;let R=l.messages.slice();R[F]={...C,cards:T},c({messages:R}),y(l.sessionId||"",R).catch(Y=>console.error("cvzWidget: failed to save cards",Y));}function g(C,T,F){let R=e.onAssistantMessage;R&&Promise.resolve().then(()=>R({question:C,answer:T.content,sessionId:F})).then(Y=>_e(T,Sa(Y))).catch(Y=>console.error("cvzWidget: onAssistantMessage failed",Y));}function xe(C){let T=[...l.messages].reverse().find(F=>F.role==="ASSISTANT");T&&_e(T,Sa(C));}async function Ve(C){if(!C.trim()||l.isStreaming||d(C.trim()))return;v&&v.abort();let T={content:C.trim(),role:"USER",createdAt:new Date().toISOString()};if(e.onUserMessage)try{e.onUserMessage({question:T.content,sessionId:l.sessionId});}catch(R){console.error("cvzWidget: onUserMessage failed",R);}let F=[...l.messages,T];c({messages:F,isLoading:true,isStreaming:true,streamingMessage:"",thinkingMessage:"",activeToolCall:null}),w="";try{let R=new AbortController;v=R,await J(T,F,R);}catch(R){if(R instanceof Error&&R.name==="AbortError"){c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),w="",v=null;return}let Y={content:`Error: ${R instanceof Error?R.message:"Failed to send message"}`,role:"SYSTEM",createdAt:new Date().toISOString()},Q=[...F,Y];c({messages:Q,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),w="",await y(l.sessionId||"",Q),v=null;}}async function Bt(){v&&(v.abort(),v=null),c({messages:[{content:e.initialGreeting||_a,role:"SYSTEM",createdAt:new Date().toISOString()}],streamingMessage:"",thinkingMessage:"",activeToolCall:null,sessionId:null,isStreaming:false,isLoading:false}),w="",await y("",[]);}function zt(){c({isOpen:true}),q();}function pe(){c({isOpen:false});}function Je(C){a.saveAuth(C),Ee(C);}function Ee(C){jt();let T=l.showAuthNudge&&s!==null;c({endUserAuth:C,showAuthNudge:false}),T&&he();}function Ie(){a.clearAuth(),c({endUserAuth:null,showAuthNudge:false});}function We(C){if(C.key!==a.authKey)return;let T=a.loadAuth();Ne(T)?Ee(T):l.endUserAuth&&c({endUserAuth:null,showAuthNudge:false});}let $e=null;function jt(){$e?.abort(),$e=null,a.clearPendingLogin();}async function Ht(C){let T=new AbortController;$e=T;let F=e.chatUrl||nt,R=await Rr(F,C.pendingId,T.signal);return R.status==="aborted"||(R.status==="verified"?Je({token:R.chat_token,expiresAt:R.expires_at,email:C.email}):R.status==="timed_out"&&jt()),R.status}async function pn(C,T){let F=e.chatUrl||nt,R=await W(),Y=await ba(F,R,C,Z(),e.locale);jt();let Q={pendingId:Y,email:C,startedAt:Date.now()};return a.savePendingLogin(Q),T?.(),Ht(Q)}function fn(C){i=C;}if((async()=>{try{let C=await _(),T=[],F=null;C&&typeof C=="object"&&"messages"in C&&"sessionId"in C?(T=C.messages||[],F=C.sessionId||null):Array.isArray(C)&&(T=C),T.length===0&&(T=[{content:e.initialGreeting||_a,role:"SYSTEM",createdAt:new Date().toISOString()}]),c({sessionId:F,messages:T});}catch(C){console.error("Failed to load messages:",C);}})(),e.endUserLicensing){typeof window<"u"&&window.addEventListener?.("storage",We);let C=a.loadPendingLogin();C&&!l.endUserAuth&&Ht(C);let T=a.loadPendingCheckout();if(T){let F=e.chatUrl||nt;Rr(F,T.pendingId).finally(()=>{a.clearPendingCheckout();});}}function mr(){typeof window<"u"&&window.removeEventListener?.("storage",We),$e?.abort(),$e=null,s&&(s.stop(),s=null),v&&(v.abort(),v=null),M&&(cancelAnimationFrame(M),M=null),H&&(cancelAnimationFrame(H),H=null);}return {getState:()=>l,subscribe(C){return r.add(C),()=>r.delete(C)},sendMessage:Ve,open:zt,close:pe,clearHistory:Bt,authenticateEndUser:Je,deauthenticateEndUser:Ie,loginEndUser:pn,getTenantAuthToken:W,setCaptchaContainer:fn,addCards:xe,startVoice:C=>re(C),stopVoice:he,setVoiceTts:ge,isFinalizingRef:f,dispose:mr}}var Tn=null;function Ea(){return Tn}function Ia(e){let t=zn(()=>Ca(e),[e]),n=na(t.subscribe,t.getState);return Re(()=>(Tn=t,()=>{Tn===t&&(Tn=null),t.dispose();}),[t]),{...n,sendMessage:t.sendMessage,open:t.open,close:t.close,clearHistory:t.clearHistory,authenticateEndUser:t.authenticateEndUser,deauthenticateEndUser:t.deauthenticateEndUser,loginEndUser:t.loginEndUser,getTenantAuthToken:t.getTenantAuthToken,setCaptchaContainer:t.setCaptchaContainer,addCards:t.addCards,startVoice:t.startVoice,stopVoice:t.stopVoice,setVoiceTts:t.setVoiceTts,isFinalizingRef:t.isFinalizingRef,dispose:t.dispose}}var Ec={signIn:"Sign in",account:"Account",limitReached:"You've reached the free limit. Sign in to use your own token budget.",balanceUsedUp:"Your token budget is used up.",emailIntro:"Enter your email and we'll send you a login link, so you can use your own token budget.",emailPlaceholder:"you@example.com",invalidEmail:"Enter a valid email address.",sendLink:"Send login link",resendWait:"Wait {seconds}s to resend",checkEmail:"Check your email",linkSent:"We sent a login link to {email}. Open it to continue - you can leave this open.",linkExpired:"That link expired before it was opened. You can send a new one below.",loginFailed:"Something went wrong confirming your login. Please try again.",signedInAs:"Signed in as {email}",loadingBalance:"Loading your balance...",tokensLeft:"{tokens} tokens left",plan:"Plan: {plan}",renews:"Renews {date}",noBalance:"You have no tokens left. The free limit applies until your budget is topped up.",buyMore:"Buy more",buy:"Buy",redirecting:"Redirecting...",perPeriod:"{price} / period",planTokens:"{tokens} tokens",differentEmail:"Use a different email",signOut:"Sign out",back:"Back",close:"Close"};function Aa(e){return {...Ec,...e}}function De(e,t){return e.replace(/\{(\w+)\}/g,(n,r)=>r in t?String(t[r]):n)}var Ic=0;function b(e,t,n,r,i,o){t||(t={});var a,l,s=t;if("ref"in s)for(l in s={},t)l=="ref"?a=t[l]:s[l]=t[l];var u={type:e,props:s,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Ic,__i:-1,__u:0,__source:i,__self:o};if(typeof e=="function"&&(a=e.defaultProps))for(l in a)s[l]===void 0&&(s[l]=a[l]);return U.vnode&&U.vnode(u),u}var Ac=60*1e3;function Ta(e,t,n){try{return new Intl.NumberFormat(n,{style:"currency",currency:t.toUpperCase()}).format(e/100)}catch{return `${(e/100).toFixed(2)} ${t.toUpperCase()}`}}function Tc(e,t){return new Date(e*1e3).toLocaleDateString(t,{year:"numeric",month:"short",day:"numeric"})}function Dr(e){return e instanceof Error?e.message:String(e)}var Pa=({open:e,onClose:t,darkMode:n,baseUrl:r,labels:i,locale:o,endUserAuth:a,login:l,onSignOut:s,savePendingCheckout:u,initialEmail:p})=>{let[c,f]=ye("email"),[m,h]=ye(""),[y,_]=ye(null),[v,S]=ye(0),[z,P]=ye(null),[M,w]=ye([]),[H,q]=ye(null),[W,x]=ye(Date.now()),Z=a?.token;if(Re(()=>{if(!e)return;if(_(null),!a||!Z){h(p??""),f(J=>J==="waiting"?J:"email");return}let d=false;return h(a.email),f("status"),P(null),wa(r,Z).then(J=>!d&&P(J)).catch(J=>!d&&_(Dr(J))),xa(r,{token:Z,type:"bearer"}).then(J=>!d&&w(J)).catch(()=>!d&&w([])),()=>{d=true;}},[e,Z]),Re(()=>{if(v<=Date.now())return;let d=setInterval(()=>x(Date.now()),1e3);return ()=>clearInterval(d)},[v]),!e)return null;let X=Math.max(0,Math.ceil((v-W)/1e3)),L=async()=>{let d=m.trim();if(!d||!d.includes("@")){_(i.invalidEmail);return}_(null);try{let J=await l(d,()=>{x(Date.now()),S(Date.now()+Ac),f("waiting");});J==="verified"?f("status"):J==="timed_out"?(_(i.linkExpired),f("email")):J!=="aborted"&&(_(i.loginFailed),f("email"));}catch(J){_(Dr(J)),f("email");}},V=async d=>{if(a){_(null),q(d.id);try{let J=window.location.href,{checkoutUrl:_e,pendingId:g}=await ka(r,a.token,d.id,J,J);u({pendingId:g,planId:d.id}),window.location.href=_e;}catch(J){_(Dr(J)),q(null);}}},O=n?"cvz-text-gray-100":"cvz-text-gray-800",G=n?"cvz-text-gray-400":"cvz-text-gray-500",re=n?"cvz-bg-gray-800":"cvz-bg-white",he=n?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100":"cvz-bg-white cvz-border-gray-300 cvz-text-gray-800",ge="cvz-bg-blue-600 hover:cvz-bg-blue-700 cvz-text-white disabled:cvz-opacity-50 disabled:cvz-cursor-not-allowed";return b("div",{className:"cvz-absolute cvz-inset-0 cvz-z-20 cvz-flex cvz-flex-col",children:b("div",{className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-5 cvz-flex cvz-flex-col cvz-gap-4 ${re}`,children:[b("div",{className:"cvz-flex cvz-justify-between cvz-items-start",children:[b("h3",{className:`cvz-font-bold cvz-text-lg ${O}`,children:i.account}),b("button",{onClick:t,className:`cvz-p-1 cvz-rounded-md ${n?"cvz-text-gray-400 hover:cvz-text-white":"cvz-text-gray-400 hover:cvz-text-gray-700"}`,title:i.close,children:"\u2715"})]}),y&&b("p",{className:"cvz-text-sm cvz-text-red-500",children:y}),c==="email"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[b("p",{className:`cvz-text-sm ${G}`,children:i.emailIntro}),b("input",{type:"email",value:m,onInput:d=>h(d.target.value),placeholder:i.emailPlaceholder,className:`cvz-border cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm ${he}`,onKeyDown:d=>{d.key==="Enter"&&L();}}),b("button",{onClick:L,disabled:X>0,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${ge}`,children:X>0?De(i.resendWait,{seconds:X}):i.sendLink})]}),c==="waiting"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-2 cvz-items-center cvz-py-6 cvz-text-center",children:[b("p",{className:`cvz-text-sm ${O}`,children:i.checkEmail}),b("p",{className:`cvz-text-xs ${G}`,children:De(i.linkSent,{email:m.trim()})}),b("button",{onClick:()=>f("email"),className:`cvz-text-xs cvz-underline ${G}`,children:i.back})]}),c==="status"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[b("p",{className:`cvz-text-sm ${O}`,children:De(i.signedInAs,{email:a?.email??""})}),z?b("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-text-sm cvz-flex cvz-flex-col cvz-gap-1 ${n?"cvz-border-gray-600":"cvz-border-gray-200"} ${O}`,children:[b("span",{children:De(i.tokensLeft,{tokens:Math.floor(z.total_vtokens_remaining).toLocaleString(o)})}),z.plan_name&&b("span",{className:G,children:De(i.plan,{plan:z.plan_name})}),z.current_period_end&&b("span",{className:G,children:De(i.renews,{date:Tc(z.current_period_end,o)})}),z.total_vtokens_remaining<=0&&b("span",{className:G,children:i.noBalance})]}):!y&&b("p",{className:`cvz-text-sm ${G}`,children:i.loadingBalance}),M.length>0&&b("button",{onClick:()=>f("plans"),className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${ge}`,children:i.buyMore}),b("button",{onClick:()=>{f("email"),_(null);},className:`cvz-text-xs cvz-underline cvz-self-start ${G}`,children:i.differentEmail}),b("button",{onClick:()=>{s(),t();},className:`cvz-text-xs cvz-underline cvz-self-start ${G}`,children:i.signOut})]}),c==="plans"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[M.map(d=>b("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-flex cvz-justify-between cvz-items-center ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[b("div",{children:[b("p",{className:`cvz-text-sm cvz-font-medium ${O}`,children:d.name}),b("p",{className:`cvz-text-xs ${G}`,children:[d.kind==="subscription"?De(i.perPeriod,{price:Ta(d.price_cents,d.currency,o)}):Ta(d.price_cents,d.currency,o)," \xB7 ",De(i.planTokens,{tokens:d.included_vtokens.toLocaleString(o)})]})]}),b("button",{onClick:()=>V(d),disabled:H===d.id,className:`cvz-rounded-lg cvz-px-3 cvz-py-1.5 cvz-text-sm cvz-font-medium ${ge}`,children:H===d.id?i.redirecting:i.buy})]},d.id)),a&&b("button",{onClick:()=>f("status"),className:`cvz-text-xs cvz-underline cvz-self-start ${G}`,children:i.back})]})]})})};var Pc="calc(100vw - 2rem)",Lc="calc(100dvh - 8rem)",La=e=>{if(!e?.position)return {bottom:"1rem",right:"1rem"};if(typeof e.position=="string")switch(e.position){case "bottom-right":return {bottom:"1rem",right:"1rem"};case "bottom-left":return {bottom:"1rem",left:"1rem"};case "top-right":return {top:"1rem",right:"1rem"};case "top-left":return {top:"1rem",left:"1rem"};default:return {bottom:"1rem",right:"1rem"}}else {let t={};return e.position.bottom&&(t.bottom=e.position.bottom),e.position.top&&(t.top=e.position.top),e.position.left&&(t.left=e.position.left),e.position.right&&(t.right=e.position.right),t}},Ma=e=>{let t={maxWidth:Pc,maxHeight:Lc};if(!e?.dialogSize)return {width:"350px",height:"500px",...t};if(typeof e.dialogSize=="string")switch(e.dialogSize){case "small":return {width:"300px",height:"400px",...t};case "medium":return {width:"350px",height:"500px",...t};case "large":return {width:"400px",height:"600px",...t};default:return {width:"350px",height:"500px",...t}}else return {width:`${Math.max(250,e.dialogSize.width)}px`,height:`${Math.max(300,e.dialogSize.height)}px`,...t}},Ra=e=>e?.frameColor||"#E5E7EB",Na=(e,t)=>{let n=e?.buttonColor;return t?{backgroundColor:n?.open||"#1F2937"}:{backgroundColor:n?.normal||"#2563EB","--hover-color":n?.hover||"#1D4ED8"}};function Da(e,t){let n={};return (e[e.length-1]===""?[...e,""]:e).join((n.padRight?" ":"")+","+(n.padLeft===false?"":" ")).trim()}var Mc=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Rc=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Nc={};function Pn(e,t){return ((Nc).jsx?Rc:Mc).test(e)}var Dc=/[ \t\n\f\r]/g;function Or(e){return typeof e=="object"?e.type==="text"?Oa(e.value):false:Oa(e)}function Oa(e){return e.replace(Dc,"")===""}var Ke=class{constructor(t,n,r){this.normal=n,this.property=t,r&&(this.space=r);}};Ke.prototype.normal={};Ke.prototype.property={};Ke.prototype.space=void 0;function Fr(e,t){let n={},r={};for(let i of e)Object.assign(n,i.property),Object.assign(r,i.normal);return new Ke(n,r,t)}function Xt(e){return e.toLowerCase()}var me=class{constructor(t,n){this.attribute=n,this.property=t;}};me.prototype.attribute="";me.prototype.booleanish=false;me.prototype.boolean=false;me.prototype.commaOrSpaceSeparated=false;me.prototype.commaSeparated=false;me.prototype.defined=false;me.prototype.mustUseProperty=false;me.prototype.number=false;me.prototype.overloadedBoolean=false;me.prototype.property="";me.prototype.spaceSeparated=false;me.prototype.space=void 0;var Gt={};vo(Gt,{boolean:()=>j,booleanish:()=>ae,commaOrSpaceSeparated:()=>ze,commaSeparated:()=>Ye,number:()=>E,overloadedBoolean:()=>Ln,spaceSeparated:()=>te});var Oc=0,j=ct(),ae=ct(),Ln=ct(),E=ct(),te=ct(),Ye=ct(),ze=ct();function ct(){return 2**++Oc}var Ur=Object.keys(Gt),pt=class extends me{constructor(t,n,r,i){let o=-1;if(super(t,n),Fa(this,"space",i),typeof r=="number")for(;++o<Ur.length;){let a=Ur[o];Fa(this,Ur[o],(r&Gt[a])===Gt[a]);}}};pt.prototype.defined=true;function Fa(e,t,n){n&&(e[t]=n);}function Te(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let o=new pt(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(o.mustUseProperty=true),t[r]=o,n[Xt(r)]=r,n[Xt(o.attribute)]=r;}return new Ke(t,n,e.space)}var Br=Te({properties:{ariaActiveDescendant:null,ariaAtomic:ae,ariaAutoComplete:null,ariaBusy:ae,ariaChecked:ae,ariaColCount:E,ariaColIndex:E,ariaColSpan:E,ariaControls:te,ariaCurrent:null,ariaDescribedBy:te,ariaDetails:null,ariaDisabled:ae,ariaDropEffect:te,ariaErrorMessage:null,ariaExpanded:ae,ariaFlowTo:te,ariaGrabbed:ae,ariaHasPopup:null,ariaHidden:ae,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:te,ariaLevel:E,ariaLive:null,ariaModal:ae,ariaMultiLine:ae,ariaMultiSelectable:ae,ariaOrientation:null,ariaOwns:te,ariaPlaceholder:null,ariaPosInSet:E,ariaPressed:ae,ariaReadOnly:ae,ariaRelevant:null,ariaRequired:ae,ariaRoleDescription:te,ariaRowCount:E,ariaRowIndex:E,ariaRowSpan:E,ariaSelected:ae,ariaSetSize:E,ariaSort:null,ariaValueMax:E,ariaValueMin:E,ariaValueNow:E,ariaValueText:null,role:null},transform(e,t){return t==="role"?t:"aria-"+t.slice(4).toLowerCase()}});function Mn(e,t){return t in e?e[t]:t}function Rn(e,t){return Mn(e,t.toLowerCase())}var Ua=Te({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:Ye,acceptCharset:te,accessKey:te,action:null,allow:null,allowFullScreen:j,allowPaymentRequest:j,allowUserMedia:j,alpha:j,alt:null,as:null,async:j,autoCapitalize:null,autoComplete:te,autoFocus:j,autoPlay:j,blocking:te,capture:null,charSet:null,checked:j,cite:null,className:te,closedBy:null,colorSpace:null,cols:E,colSpan:E,command:null,commandFor:null,content:null,contentEditable:ae,controls:j,controlsList:te,coords:E|Ye,crossOrigin:null,data:null,dateTime:null,decoding:null,default:j,defer:j,dir:null,dirName:null,disabled:j,download:Ln,draggable:ae,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:j,formTarget:null,headers:te,height:E,hidden:Ln,high:E,href:null,hrefLang:null,htmlFor:te,httpEquiv:te,id:null,imageSizes:null,imageSrcSet:null,inert:j,inputMode:null,integrity:null,is:null,isMap:j,itemId:null,itemProp:te,itemRef:te,itemScope:j,itemType:te,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:j,low:E,manifest:null,max:null,maxLength:E,media:null,method:null,min:null,minLength:E,multiple:j,muted:j,name:null,nonce:null,noModule:j,noValidate:j,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:j,optimum:E,pattern:null,ping:te,placeholder:null,playsInline:j,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:j,referrerPolicy:null,rel:te,required:j,reversed:j,rows:E,rowSpan:E,sandbox:te,scope:null,scoped:j,seamless:j,selected:j,shadowRootClonable:j,shadowRootCustomElementRegistry:j,shadowRootDelegatesFocus:j,shadowRootMode:null,shadowRootSerializable:j,shape:null,size:E,sizes:null,slot:null,span:E,spellCheck:ae,src:null,srcDoc:null,srcLang:null,srcSet:null,start:E,step:null,style:null,tabIndex:E,target:null,title:null,translate:null,type:null,typeMustMatch:j,useMap:null,value:ae,width:E,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:te,axis:null,background:null,bgColor:null,border:E,borderColor:null,bottomMargin:E,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:j,declare:j,event:null,face:null,frame:null,frameBorder:null,hSpace:E,leftMargin:E,link:null,longDesc:null,lowSrc:null,marginHeight:E,marginWidth:E,noResize:j,noHref:j,noShade:j,noWrap:j,object:null,profile:null,prompt:null,rev:null,rightMargin:E,rules:null,scheme:null,scrolling:ae,standby:null,summary:null,text:null,topMargin:E,valueType:null,version:null,vAlign:null,vLink:null,vSpace:E,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:j,disablePictureInPicture:j,disableRemotePlayback:j,exportParts:Ye,part:te,prefix:null,property:null,results:E,security:null,unselectable:null},space:"html",transform:Rn});var Ba=Te({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:ze,accentHeight:E,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:E,amplitude:E,arabicForm:null,ascent:E,attributeName:null,attributeType:null,azimuth:E,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:E,by:null,calcMode:null,capHeight:E,className:te,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:E,diffuseConstant:E,direction:null,display:null,dur:null,divisor:E,dominantBaseline:null,download:j,dx:null,dy:null,edgeMode:null,editable:null,elevation:E,enableBackground:null,end:null,event:null,exponent:E,externalResourcesRequired:null,fill:null,fillOpacity:E,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Ye,g2:Ye,glyphName:Ye,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:E,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:E,horizOriginX:E,horizOriginY:E,id:null,ideographic:E,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:E,k:E,k1:E,k2:E,k3:E,k4:E,kernelMatrix:ze,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:E,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:E,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:E,overlineThickness:E,paintOrder:null,panose1:null,path:null,pathLength:E,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:te,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:E,pointsAtY:E,pointsAtZ:E,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:ze,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:ze,rev:ze,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:ze,requiredFeatures:ze,requiredFonts:ze,requiredFormats:ze,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:E,specularExponent:E,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:E,strikethroughThickness:E,string:null,stroke:null,strokeDashArray:ze,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:E,strokeOpacity:E,strokeWidth:null,style:null,surfaceScale:E,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:ze,tabIndex:E,tableValues:null,target:null,targetX:E,targetY:E,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:ze,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:E,underlineThickness:E,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:E,values:null,vAlphabetic:E,vMathematical:E,vectorEffect:null,vHanging:E,vIdeographic:E,version:null,vertAdvY:E,vertOriginX:E,vertOriginY:E,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:E,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Mn});var jr=Te({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,t){return "xlink:"+t.slice(5).toLowerCase()}});var Hr=Te({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Rn});var Vr=Te({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,t){return "xml:"+t.slice(3).toLowerCase()}});var Wr={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"};var Fc=/[A-Z]/g,ja=/-[a-z]/g,Uc=/^data[-\w.:]+$/i;function $r(e,t){let n=Xt(t),r=t,i=me;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&Uc.test(t)){if(t.charAt(4)==="-"){let o=t.slice(5).replace(ja,jc);r="data"+o.charAt(0).toUpperCase()+o.slice(1);}else {let o=t.slice(4);if(!ja.test(o)){let a=o.replace(Fc,Bc);a.charAt(0)!=="-"&&(a="-"+a),t="data"+a;}}i=pt;}return new i(r,t)}function Bc(e){return "-"+e.toLowerCase()}function jc(e){return e.charAt(1).toUpperCase()}var Ha=Fr([Br,Ua,jr,Hr,Vr],"html"),Nn=Fr([Br,Ba,jr,Hr,Vr],"svg");function Va(e){return e.join(" ").trim()}var il=bo(el());var On=tl("end"),Pt=tl("start");function tl(e){return t;function t(n){let r=n&&n.position&&n.position[e]||{};if(typeof r.line=="number"&&r.line>0&&typeof r.column=="number"&&r.column>0)return {line:r.line,column:r.column,offset:typeof r.offset=="number"&&r.offset>-1?r.offset:void 0}}}function Yr(e){let t=Pt(e),n=On(e);if(t&&n)return {start:t,end:n}}function rt(e){return !e||typeof e!="object"?"":"position"in e||"type"in e?nl(e.position):"start"in e||"end"in e?nl(e):"line"in e||"column"in e?Xr(e):""}function Xr(e){return rl(e&&e.line)+":"+rl(e&&e.column)}function nl(e){return Xr(e&&e.start)+"-"+Xr(e&&e.end)}function rl(e){return e&&typeof e=="number"?e:1}var ue=class extends Error{constructor(t,n,r){super(),typeof n=="string"&&(r=n,n=void 0);let i="",o={},a=false;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof t=="string"?i=t:!o.cause&&t&&(a=true,i=t.message,o.cause=t),!o.ruleId&&!o.source&&typeof r=="string"){let s=r.indexOf(":");s===-1?o.ruleId=r:(o.source=r.slice(0,s),o.ruleId=r.slice(s+1));}if(!o.place&&o.ancestors&&o.ancestors){let s=o.ancestors[o.ancestors.length-1];s&&(o.place=s.position);}let l=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=i,this.line=l?l.line:void 0,this.name=rt(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=a&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0;}};ue.prototype.file="";ue.prototype.name="";ue.prototype.reason="";ue.prototype.message="";ue.prototype.stack="";ue.prototype.column=void 0;ue.prototype.line=void 0;ue.prototype.ancestors=void 0;ue.prototype.cause=void 0;ue.prototype.fatal=void 0;ue.prototype.place=void 0;ue.prototype.ruleId=void 0;ue.prototype.source=void 0;var Gr={}.hasOwnProperty,mp=new Map,dp=/[A-Z]/g,hp=new Set(["table","tbody","thead","tfoot","tr"]),gp=new Set(["td","th"]),ol="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function Jr(e,t){if(!t||t.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");r=zp(n,t.jsxDEV);}else {if(typeof t.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof t.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");r=_p(n,t.jsx,t.jsxs);}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||"react",evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||false,passKeys:t.passKeys!==false,passNode:t.passNode||false,schema:t.space==="svg"?Nn:Ha,stylePropertyNameCase:t.stylePropertyNameCase||"dom",tableCellAlignToStyle:t.tableCellAlignToStyle!==false},o=al(i,e,void 0);return o&&typeof o!="string"?o:i.create(e,i.Fragment,{children:o||void 0},void 0)}function al(e,t,n){if(t.type==="element")return yp(e,t,n);if(t.type==="mdxFlowExpression"||t.type==="mdxTextExpression")return vp(e,t);if(t.type==="mdxJsxFlowElement"||t.type==="mdxJsxTextElement")return xp(e,t,n);if(t.type==="mdxjsEsm")return bp(e,t);if(t.type==="root")return wp(e,t,n);if(t.type==="text")return kp(e,t)}function yp(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()==="svg"&&r.space==="html"&&(i=Nn,e.schema=i),e.ancestors.push(t);let o=sl(e,t.tagName,false),a=Sp(e,t),l=Zr(e,t);return hp.has(t.tagName)&&(l=l.filter(function(s){return typeof s=="string"?!Or(s):true})),ll(e,a,o,t),Qr(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function vp(e,t){if(t.data&&t.data.estree&&e.evaluater){let r=t.data.estree.body[0];return r.type,e.evaluater.evaluateExpression(r.expression)}Qt(e,t.position);}function bp(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);Qt(e,t.position);}function xp(e,t,n){let r=e.schema,i=r;t.name==="svg"&&r.space==="html"&&(i=Nn,e.schema=i),e.ancestors.push(t);let o=t.name===null?e.Fragment:sl(e,t.name,true),a=Cp(e,t),l=Zr(e,t);return ll(e,a,o,t),Qr(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function wp(e,t,n){let r={};return Qr(r,Zr(e,t)),e.create(t,e.Fragment,r,n)}function kp(e,t){return t.value}function ll(e,t,n,r){typeof n!="string"&&n!==e.Fragment&&e.passNode&&(t.node=r);}function Qr(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n);}}function _p(e,t,n){return r;function r(i,o,a,l){let u=Array.isArray(a.children)?n:t;return l?u(o,a,l):u(o,a)}}function zp(e,t){return n;function n(r,i,o,a){let l=Array.isArray(o.children),s=Pt(r);return t(i,o,a,l,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function Sp(e,t){let n={},r,i;for(i in t.properties)if(i!=="children"&&Gr.call(t.properties,i)){let o=Ep(e,i,t.properties[i]);if(o){let[a,l]=o;e.tableCellAlignToStyle&&a==="align"&&typeof l=="string"&&gp.has(t.tagName)?r=l:n[a]=l;}}if(r){let o=n.style||(n.style={});o[e.stylePropertyNameCase==="css"?"text-align":"textAlign"]=r;}return n}function Cp(e,t){let n={};for(let r of t.attributes)if(r.type==="mdxJsxExpressionAttribute")if(r.data&&r.data.estree&&e.evaluater){let o=r.data.estree.body[0];o.type;let a=o.expression;a.type;let l=a.properties[0];l.type,Object.assign(n,e.evaluater.evaluateExpression(l.argument));}else Qt(e,t.position);else {let i=r.name,o;if(r.value&&typeof r.value=="object")if(r.value.data&&r.value.data.estree&&e.evaluater){let l=r.value.data.estree.body[0];l.type,o=e.evaluater.evaluateExpression(l.expression);}else Qt(e,t.position);else o=r.value===null?true:r.value;n[i]=o;}return n}function Zr(e,t){let n=[],r=-1,i=e.passKeys?new Map:mp;for(;++r<t.children.length;){let o=t.children[r],a;if(e.passKeys){let s=o.type==="element"?o.tagName:o.type==="mdxJsxFlowElement"||o.type==="mdxJsxTextElement"?o.name:void 0;if(s){let u=i.get(s)||0;a=s+"-"+u,i.set(s,u+1);}}let l=al(e,o,a);l!==void 0&&n.push(l);}return n}function Ep(e,t,n){let r=$r(e.schema,t);if(!(n==null||typeof n=="number"&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?Da(n):Va(n)),r.property==="style"){let i=typeof n=="object"?n:Ip(e,String(n));return e.stylePropertyNameCase==="css"&&(i=Ap(i)),["style",i]}return [e.elementAttributeNameCase==="react"&&r.space?Wr[r.property]||r.property:r.attribute,n]}}function Ip(e,t){try{return (0,il.default)(t,{reactCompat:!0})}catch(n){if(e.ignoreInvalidStyle)return {};let r=n,i=new ue("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:r,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw i.file=e.filePath||void 0,i.url=ol+"#cannot-parse-style-attribute",i}}function sl(e,t,n){let r;if(!n)r={type:"Literal",value:t};else if(t.includes(".")){let i=t.split("."),o=-1,a;for(;++o<i.length;){let l=Pn(i[o])?{type:"Identifier",name:i[o]}:{type:"Literal",value:i[o]};a=a?{type:"MemberExpression",object:a,property:l,computed:!!(o&&l.type==="Literal"),optional:false}:l;}r=a;}else r=Pn(t)&&!/^[a-z]/.test(t)?{type:"Identifier",name:t}:{type:"Literal",value:t};if(r.type==="Literal"){let i=r.value;return Gr.call(e.components,i)?e.components[i]:i}if(e.evaluater)return e.evaluater.evaluateExpression(r);Qt(e);}function Qt(e,t){let n=new ue("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=e.filePath||void 0,n.url=ol+"#cannot-handle-mdx-estrees-without-createevaluater",n}function Ap(e){let t={},n;for(n in e)Gr.call(e,n)&&(t[Tp(n)]=e[n]);return t}function Tp(e){let t=e.replace(dp,Pp);return t.slice(0,3)==="ms-"&&(t="-"+t),t}function Pp(e){return "-"+e.toLowerCase()}var Zt={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]};var Lp={};function mt(e,t){let n=Lp,r=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:true,i=typeof n.includeHtml=="boolean"?n.includeHtml:true;return cl(e,r,i)}function cl(e,t,n){if(Mp(e)){if("value"in e)return e.type==="html"&&!n?"":e.value;if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return ul(e.children,t,n)}return Array.isArray(e)?ul(e,t,n):""}function ul(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=cl(e[i],t,n);return r.join("")}function Mp(e){return !!(e&&typeof e=="object")}var pl=document.createElement("i");function Lt(e){let t="&"+e+";";pl.innerHTML=t;let n=pl.textContent;return n.charCodeAt(n.length-1)===59&&e!=="semi"||n===t?false:n}function ce(e,t,n,r){let i=e.length,o=0,a;if(t<0?t=-t>i?0:i+t:t=t>i?i:t,n=n>0?n:0,r.length<1e4)a=Array.from(r),a.unshift(t,n),e.splice(...a);else for(n&&e.splice(t,n);o<r.length;)a=r.slice(o,o+1e4),a.unshift(t,0),e.splice(...a),o+=1e4,t+=1e4;}function ke(e,t){return e.length>0?(ce(e,e.length,0,t),e):t}var fl={}.hasOwnProperty;function Fn(e){let t={},n=-1;for(;++n<e.length;)Rp(t,e[n]);return t}function Rp(e,t){let n;for(n in t){let i=(fl.call(e,n)?e[n]:void 0)||(e[n]={}),o=t[n],a;if(o)for(a in o){fl.call(i,a)||(i[a]=[]);let l=o[a];Np(i[a],Array.isArray(l)?l:l?[l]:[]);}}}function Np(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add==="after"?e:r).push(t[n]);ce(e,0,0,r);}function Un(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"\uFFFD":String.fromCodePoint(n)}function ve(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var fe=it(/[A-Za-z]/),le=it(/[\dA-Za-z]/),ml=it(/[#-'*+\--9=?A-Z^-~]/);function dt(e){return e!==null&&(e<32||e===127)}var en=it(/\d/),dl=it(/[\dA-Fa-f]/),hl=it(/[!-/:-@[-`{-~]/);function A(e){return e!==null&&e<-2}function K(e){return e!==null&&(e<0||e===32)}function D(e){return e===-2||e===-1||e===32}var ht=it(/\p{P}|\p{S}/u),Be=it(/\s/);function it(e){return t;function t(n){return n!==null&&n>-1&&e.test(String.fromCharCode(n))}}function Pe(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let o=e.charCodeAt(n),a="";if(o===37&&le(e.charCodeAt(n+1))&&le(e.charCodeAt(n+2)))i=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(a=String.fromCharCode(o));else if(o>55295&&o<57344){let l=e.charCodeAt(n+1);o<56320&&l>56319&&l<57344?(a=String.fromCharCode(o,l),i=1):a="\uFFFD";}else a=String.fromCharCode(o);a&&(t.push(e.slice(r,n),encodeURIComponent(a)),r=n+i+1,a=""),i&&(n+=i,i=0);}return t.join("")+e.slice(r)}function N(e,t,n,r){let i=r?r-1:Number.POSITIVE_INFINITY,o=0;return a;function a(s){return D(s)?(e.enter(n),l(s)):t(s)}function l(s){return D(s)&&o++<i?(e.consume(s),l):(e.exit(n),t(s))}}var gl={tokenize:Dp};function Dp(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(l){if(l===null){e.consume(l);return}return e.enter("lineEnding"),e.consume(l),e.exit("lineEnding"),N(e,t,"linePrefix")}function i(l){return e.enter("paragraph"),o(l)}function o(l){let s=e.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=s),n=s,a(l)}function a(l){if(l===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(l);return}return A(l)?(e.consume(l),e.exit("chunkText"),o):(e.consume(l),a)}}var vl={tokenize:Op},yl={tokenize:Fp};function Op(e){let t=this,n=[],r=0,i,o,a;return l;function l(z){if(r<n.length){let P=n[r];return t.containerState=P[1],e.attempt(P[0].continuation,s,u)(z)}return u(z)}function s(z){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&S();let P=t.events.length,M=P,w;for(;M--;)if(t.events[M][0]==="exit"&&t.events[M][1].type==="chunkFlow"){w=t.events[M][1].end;break}v(r);let H=P;for(;H<t.events.length;)t.events[H][1].end={...w},H++;return ce(t.events,M+1,0,t.events.slice(P)),t.events.length=H,u(z)}return l(z)}function u(z){if(r===n.length){if(!i)return f(z);if(i.currentConstruct&&i.currentConstruct.concrete)return h(z);t.interrupt=!!(i.currentConstruct&&!i._gfmTableDynamicInterruptHack);}return t.containerState={},e.check(yl,p,c)(z)}function p(z){return i&&S(),v(r),f(z)}function c(z){return t.parser.lazy[t.now().line]=r!==n.length,a=t.now().offset,h(z)}function f(z){return t.containerState={},e.attempt(yl,m,h)(z)}function m(z){return r++,n.push([t.currentConstruct,t.containerState]),f(z)}function h(z){if(z===null){i&&S(),v(0),e.consume(z);return}return i=i||t.parser.flow(t.now()),e.enter("chunkFlow",{_tokenizer:i,contentType:"flow",previous:o}),y(z)}function y(z){if(z===null){_(e.exit("chunkFlow"),true),v(0),e.consume(z);return}return A(z)?(e.consume(z),_(e.exit("chunkFlow")),r=0,t.interrupt=void 0,l):(e.consume(z),y)}function _(z,P){let M=t.sliceStream(z);if(P&&M.push(null),z.previous=o,o&&(o.next=z),o=z,i.defineSkip(z.start),i.write(M),t.parser.lazy[z.start.line]){let w=i.events.length;for(;w--;)if(i.events[w][1].start.offset<a&&(!i.events[w][1].end||i.events[w][1].end.offset>a))return;let H=t.events.length,q=H,W,x;for(;q--;)if(t.events[q][0]==="exit"&&t.events[q][1].type==="chunkFlow"){if(W){x=t.events[q][1].end;break}W=true;}for(v(r),w=H;w<t.events.length;)t.events[w][1].end={...x},w++;ce(t.events,q+1,0,t.events.slice(H)),t.events.length=w;}}function v(z){let P=n.length;for(;P-- >z;){let M=n[P];t.containerState=M[1],M[0].exit.call(t,e);}n.length=z;}function S(){i.write([null]),o=void 0,i=void 0,t.containerState._closeFlow=void 0;}}function Fp(e,t,n){return N(e,e.attempt(this.parser.constructs.document,t,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function Xe(e){if(e===null||K(e)||Be(e))return 1;if(ht(e))return 2}function ot(e,t,n){let r=[],i=-1;for(;++i<e.length;){let o=e[i].resolveAll;o&&!r.includes(o)&&(t=o(t,n),r.push(o));}return t}var tn={name:"attention",resolveAll:Up,tokenize:Bp};function Up(e,t){let n=-1,r,i,o,a,l,s,u,p;for(;++n<e.length;)if(e[n][0]==="enter"&&e[n][1].type==="attentionSequence"&&e[n][1]._close){for(r=n;r--;)if(e[r][0]==="exit"&&e[r][1].type==="attentionSequence"&&e[r][1]._open&&t.sliceSerialize(e[r][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[r][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[r][1].end.offset-e[r][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;s=e[r][1].end.offset-e[r][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1;let c={...e[r][1].end},f={...e[n][1].start};bl(c,-s),bl(f,s),a={type:s>1?"strongSequence":"emphasisSequence",start:c,end:{...e[r][1].end}},l={type:s>1?"strongSequence":"emphasisSequence",start:{...e[n][1].start},end:f},o={type:s>1?"strongText":"emphasisText",start:{...e[r][1].end},end:{...e[n][1].start}},i={type:s>1?"strong":"emphasis",start:{...a.start},end:{...l.end}},e[r][1].end={...a.start},e[n][1].start={...l.end},u=[],e[r][1].end.offset-e[r][1].start.offset&&(u=ke(u,[["enter",e[r][1],t],["exit",e[r][1],t]])),u=ke(u,[["enter",i,t],["enter",a,t],["exit",a,t],["enter",o,t]]),u=ke(u,ot(t.parser.constructs.insideSpan.null,e.slice(r+1,n),t)),u=ke(u,[["exit",o,t],["enter",l,t],["exit",l,t],["exit",i,t]]),e[n][1].end.offset-e[n][1].start.offset?(p=2,u=ke(u,[["enter",e[n][1],t],["exit",e[n][1],t]])):p=0,ce(e,r-1,n-r+3,u),n=r+u.length-p-2;break}}for(n=-1;++n<e.length;)e[n][1].type==="attentionSequence"&&(e[n][1].type="data");return e}function Bp(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=Xe(r),o;return a;function a(s){return o=s,e.enter("attentionSequence"),l(s)}function l(s){if(s===o)return e.consume(s),l;let u=e.exit("attentionSequence"),p=Xe(s),c=!p||p===2&&i||n.includes(s),f=!i||i===2&&p||n.includes(r);return u._open=!!(o===42?c:c&&(i||!f)),u._close=!!(o===42?f:f&&(p||!c)),t(s)}}function bl(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t;}var ei={name:"autolink",tokenize:jp};function jp(e,t,n){let r=0;return i;function i(m){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),o}function o(m){return fe(m)?(e.consume(m),a):m===64?n(m):u(m)}function a(m){return m===43||m===45||m===46||le(m)?(r=1,l(m)):u(m)}function l(m){return m===58?(e.consume(m),r=0,s):(m===43||m===45||m===46||le(m))&&r++<32?(e.consume(m),l):(r=0,u(m))}function s(m){return m===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):m===null||m===32||m===60||dt(m)?n(m):(e.consume(m),s)}function u(m){return m===64?(e.consume(m),p):ml(m)?(e.consume(m),u):n(m)}function p(m){return le(m)?c(m):n(m)}function c(m){return m===46?(e.consume(m),r=0,p):m===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):f(m)}function f(m){if((m===45||le(m))&&r++<63){let h=m===45?f:c;return e.consume(m),h}return n(m)}}var je={partial:true,tokenize:Hp};function Hp(e,t,n){return r;function r(o){return D(o)?N(e,i,"linePrefix")(o):i(o)}function i(o){return o===null||A(o)?t(o):n(o)}}var Bn={continuation:{tokenize:Wp},exit:$p,name:"blockQuote",tokenize:Vp};function Vp(e,t,n){let r=this;return i;function i(a){if(a===62){let l=r.containerState;return l.open||(e.enter("blockQuote",{_container:true}),l.open=true),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(a),e.exit("blockQuoteMarker"),o}return n(a)}function o(a){return D(a)?(e.enter("blockQuotePrefixWhitespace"),e.consume(a),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(a))}}function Wp(e,t,n){let r=this;return i;function i(a){return D(a)?N(e,o,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(a):o(a)}function o(a){return e.attempt(Bn,t,n)(a)}}function $p(e){e.exit("blockQuote");}var jn={name:"characterEscape",tokenize:qp};function qp(e,t,n){return r;function r(o){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(o),e.exit("escapeMarker"),i}function i(o){return hl(o)?(e.enter("characterEscapeValue"),e.consume(o),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):n(o)}}var Hn={name:"characterReference",tokenize:Kp};function Kp(e,t,n){let r=this,i=0,o,a;return l;function l(c){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(c),e.exit("characterReferenceMarker"),s}function s(c){return c===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(c),e.exit("characterReferenceMarkerNumeric"),u):(e.enter("characterReferenceValue"),o=31,a=le,p(c))}function u(c){return c===88||c===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(c),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),o=6,a=dl,p):(e.enter("characterReferenceValue"),o=7,a=en,p(c))}function p(c){if(c===59&&i){let f=e.exit("characterReferenceValue");return a===le&&!Lt(r.sliceSerialize(f))?n(c):(e.enter("characterReferenceMarker"),e.consume(c),e.exit("characterReferenceMarker"),e.exit("characterReference"),t)}return a(c)&&i++<o?(e.consume(c),p):n(c)}}var xl={partial:true,tokenize:Xp},Vn={concrete:true,name:"codeFenced",tokenize:Yp};function Yp(e,t,n){let r=this,i={partial:true,tokenize:M},o=0,a=0,l;return s;function s(w){return u(w)}function u(w){let H=r.events[r.events.length-1];return o=H&&H[1].type==="linePrefix"?H[2].sliceSerialize(H[1],true).length:0,l=w,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),p(w)}function p(w){return w===l?(a++,e.consume(w),p):a<3?n(w):(e.exit("codeFencedFenceSequence"),D(w)?N(e,c,"whitespace")(w):c(w))}function c(w){return w===null||A(w)?(e.exit("codeFencedFence"),r.interrupt?t(w):e.check(xl,y,P)(w)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),f(w))}function f(w){return w===null||A(w)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),c(w)):D(w)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),N(e,m,"whitespace")(w)):w===96&&w===l?n(w):(e.consume(w),f)}function m(w){return w===null||A(w)?c(w):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),h(w))}function h(w){return w===null||A(w)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),c(w)):w===96&&w===l?n(w):(e.consume(w),h)}function y(w){return e.attempt(i,P,_)(w)}function _(w){return e.enter("lineEnding"),e.consume(w),e.exit("lineEnding"),v}function v(w){return o>0&&D(w)?N(e,S,"linePrefix",o+1)(w):S(w)}function S(w){return w===null||A(w)?e.check(xl,y,P)(w):(e.enter("codeFlowValue"),z(w))}function z(w){return w===null||A(w)?(e.exit("codeFlowValue"),S(w)):(e.consume(w),z)}function P(w){return e.exit("codeFenced"),t(w)}function M(w,H,q){let W=0;return x;function x(O){return w.enter("lineEnding"),w.consume(O),w.exit("lineEnding"),Z}function Z(O){return w.enter("codeFencedFence"),D(O)?N(w,X,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(O):X(O)}function X(O){return O===l?(w.enter("codeFencedFenceSequence"),L(O)):q(O)}function L(O){return O===l?(W++,w.consume(O),L):W>=a?(w.exit("codeFencedFenceSequence"),D(O)?N(w,V,"whitespace")(O):V(O)):q(O)}function V(O){return O===null||A(O)?(w.exit("codeFencedFence"),H(O)):q(O)}}}function Xp(e,t,n){let r=this;return i;function i(a){return a===null?n(a):(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}var nn={name:"codeIndented",tokenize:Jp},Gp={partial:true,tokenize:Qp};function Jp(e,t,n){let r=this;return i;function i(u){return e.enter("codeIndented"),N(e,o,"linePrefix",5)(u)}function o(u){let p=r.events[r.events.length-1];return p&&p[1].type==="linePrefix"&&p[2].sliceSerialize(p[1],true).length>=4?a(u):n(u)}function a(u){return u===null?s(u):A(u)?e.attempt(Gp,a,s)(u):(e.enter("codeFlowValue"),l(u))}function l(u){return u===null||A(u)?(e.exit("codeFlowValue"),a(u)):(e.consume(u),l)}function s(u){return e.exit("codeIndented"),t(u)}}function Qp(e,t,n){let r=this;return i;function i(a){return r.parser.lazy[r.now().line]?n(a):A(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),i):N(e,o,"linePrefix",5)(a)}function o(a){let l=r.events[r.events.length-1];return l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):A(a)?i(a):n(a)}}var ti={name:"codeText",previous:ef,resolve:Zp,tokenize:tf};function Zp(e){let t=e.length-4,n=3,r,i;if((e[n][1].type==="lineEnding"||e[n][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(r=n;++r<t;)if(e[r][1].type==="codeTextData"){e[n][1].type="codeTextPadding",e[t][1].type="codeTextPadding",n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!=="lineEnding"&&(i=r):(r===t||e[r][1].type==="lineEnding")&&(e[i][1].type="codeTextData",r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function ef(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function tf(e,t,n){let i=0,o,a;return l;function l(f){return e.enter("codeText"),e.enter("codeTextSequence"),s(f)}function s(f){return f===96?(e.consume(f),i++,s):(e.exit("codeTextSequence"),u(f))}function u(f){return f===null?n(f):f===32?(e.enter("space"),e.consume(f),e.exit("space"),u):f===96?(a=e.enter("codeTextSequence"),o=0,c(f)):A(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),u):(e.enter("codeTextData"),p(f))}function p(f){return f===null||f===32||f===96||A(f)?(e.exit("codeTextData"),u(f)):(e.consume(f),p)}function c(f){return f===96?(e.consume(f),o++,c):o===i?(e.exit("codeTextSequence"),e.exit("codeText"),t(f)):(a.type="codeTextData",p(f))}}var Wn=class{constructor(t){this.left=t?[...t]:[],this.right=[];}get(t){if(t<0||t>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+t+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return t<this.left.length?this.left[t]:this.right[this.right.length-t+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(t,n){let r=n??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(t,r):t>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-t+this.left.length).reverse():this.left.slice(t).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(t,n,r){let i=n||0;this.setCursor(Math.trunc(t));let o=this.right.splice(this.right.length-i,Number.POSITIVE_INFINITY);return r&&rn(this.left,r),o.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(t){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(t);}pushMany(t){this.setCursor(Number.POSITIVE_INFINITY),rn(this.left,t);}unshift(t){this.setCursor(0),this.right.push(t);}unshiftMany(t){this.setCursor(0),rn(this.right,t.reverse());}setCursor(t){if(!(t===this.left.length||t>this.left.length&&this.right.length===0||t<0&&this.left.length===0))if(t<this.left.length){let n=this.left.splice(t,Number.POSITIVE_INFINITY);rn(this.right,n.reverse());}else {let n=this.right.splice(this.left.length+this.right.length-t,Number.POSITIVE_INFINITY);rn(this.left,n.reverse());}}};function rn(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4;}function $n(e){let t={},n=-1,r,i,o,a,l,s,u,p=new Wn(e);for(;++n<p.length;){for(;n in t;)n=t[n];if(r=p.get(n),n&&r[1].type==="chunkFlow"&&p.get(n-1)[1].type==="listItemPrefix"&&(s=r[1]._tokenizer.events,o=0,o<s.length&&s[o][1].type==="lineEndingBlank"&&(o+=2),o<s.length&&s[o][1].type==="content"))for(;++o<s.length&&s[o][1].type!=="content";)s[o][1].type==="chunkText"&&(s[o][1]._isInFirstContentOfListItem=true,o++);if(r[0]==="enter")r[1].contentType&&(Object.assign(t,nf(p,n)),n=t[n],u=true);else if(r[1]._container){for(o=n,i=void 0;o--;)if(a=p.get(o),a[1].type==="lineEnding"||a[1].type==="lineEndingBlank")a[0]==="enter"&&(i&&(p.get(i)[1].type="lineEndingBlank"),a[1].type="lineEnding",i=o);else if(!(a[1].type==="linePrefix"||a[1].type==="listItemIndent"))break;i&&(r[1].end={...p.get(i)[1].start},l=p.slice(i,n),l.unshift(r),p.splice(i,n-i+1,l));}}return ce(e,0,Number.POSITIVE_INFINITY,p.slice(0)),!u}function nf(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,o=[],a=n._tokenizer;a||(a=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(a._contentTypeTextTrailing=true));let l=a.events,s=[],u={},p,c,f=-1,m=n,h=0,y=0,_=[y];for(;m;){for(;e.get(++i)[1]!==m;);o.push(i),m._tokenizer||(p=r.sliceStream(m),m.next||p.push(null),c&&a.defineSkip(m.start),m._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=true),a.write(p),m._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=void 0)),c=m,m=m.next;}for(m=n;++f<l.length;)l[f][0]==="exit"&&l[f-1][0]==="enter"&&l[f][1].type===l[f-1][1].type&&l[f][1].start.line!==l[f][1].end.line&&(y=f+1,_.push(y),m._tokenizer=void 0,m.previous=void 0,m=m.next);for(a.events=[],m?(m._tokenizer=void 0,m.previous=void 0):_.pop(),f=_.length;f--;){let v=l.slice(_[f],_[f+1]),S=o.pop();s.push([S,S+v.length-1]),e.splice(S,2,v);}for(s.reverse(),f=-1;++f<s.length;)u[h+s[f][0]]=h+s[f][1],h+=s[f][1]-s[f][0]-1;return u}var ni={resolve:of,tokenize:af},rf={partial:true,tokenize:lf};function of(e){return $n(e),e}function af(e,t){let n;return r;function r(l){return e.enter("content"),n=e.enter("chunkContent",{contentType:"content"}),i(l)}function i(l){return l===null?o(l):A(l)?e.check(rf,a,o)(l):(e.consume(l),i)}function o(l){return e.exit("chunkContent"),e.exit("content"),t(l)}function a(l){return e.consume(l),e.exit("chunkContent"),n.next=e.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,i}}function lf(e,t,n){let r=this;return i;function i(a){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),N(e,o,"linePrefix")}function o(a){if(a===null||A(a))return n(a);let l=r.events[r.events.length-1];return !r.parser.constructs.disable.null.includes("codeIndented")&&l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):e.interrupt(r.parser.constructs.flow,n,t)(a)}}function qn(e,t,n,r,i,o,a,l,s){let u=s||Number.POSITIVE_INFINITY,p=0;return c;function c(v){return v===60?(e.enter(r),e.enter(i),e.enter(o),e.consume(v),e.exit(o),f):v===null||v===32||v===41||dt(v)?n(v):(e.enter(r),e.enter(a),e.enter(l),e.enter("chunkString",{contentType:"string"}),y(v))}function f(v){return v===62?(e.enter(o),e.consume(v),e.exit(o),e.exit(i),e.exit(r),t):(e.enter(l),e.enter("chunkString",{contentType:"string"}),m(v))}function m(v){return v===62?(e.exit("chunkString"),e.exit(l),f(v)):v===null||v===60||A(v)?n(v):(e.consume(v),v===92?h:m)}function h(v){return v===60||v===62||v===92?(e.consume(v),m):m(v)}function y(v){return !p&&(v===null||v===41||K(v))?(e.exit("chunkString"),e.exit(l),e.exit(a),e.exit(r),t(v)):p<u&&v===40?(e.consume(v),p++,y):v===41?(e.consume(v),p--,y):v===null||v===32||v===40||dt(v)?n(v):(e.consume(v),v===92?_:y)}function _(v){return v===40||v===41||v===92?(e.consume(v),y):y(v)}}function Kn(e,t,n,r,i,o){let a=this,l=0,s;return u;function u(m){return e.enter(r),e.enter(i),e.consume(m),e.exit(i),e.enter(o),p}function p(m){return l>999||m===null||m===91||m===93&&!s||m===94&&!l&&"_hiddenFootnoteSupport"in a.parser.constructs?n(m):m===93?(e.exit(o),e.enter(i),e.consume(m),e.exit(i),e.exit(r),t):A(m)?(e.enter("lineEnding"),e.consume(m),e.exit("lineEnding"),p):(e.enter("chunkString",{contentType:"string"}),c(m))}function c(m){return m===null||m===91||m===93||A(m)||l++>999?(e.exit("chunkString"),p(m)):(e.consume(m),s||(s=!D(m)),m===92?f:c)}function f(m){return m===91||m===92||m===93?(e.consume(m),l++,c):c(m)}}function Yn(e,t,n,r,i,o){let a;return l;function l(f){return f===34||f===39||f===40?(e.enter(r),e.enter(i),e.consume(f),e.exit(i),a=f===40?41:f,s):n(f)}function s(f){return f===a?(e.enter(i),e.consume(f),e.exit(i),e.exit(r),t):(e.enter(o),u(f))}function u(f){return f===a?(e.exit(o),s(a)):f===null?n(f):A(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),N(e,u,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),p(f))}function p(f){return f===a||f===null||A(f)?(e.exit("chunkString"),u(f)):(e.consume(f),f===92?c:p)}function c(f){return f===a||f===92?(e.consume(f),p):p(f)}}function gt(e,t){let n;return r;function r(i){return A(i)?(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),n=true,r):D(i)?N(e,r,n?"linePrefix":"lineSuffix")(i):t(i)}}var ri={name:"definition",tokenize:uf},sf={partial:true,tokenize:cf};function uf(e,t,n){let r=this,i;return o;function o(m){return e.enter("definition"),a(m)}function a(m){return Kn.call(r,e,l,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(m)}function l(m){return i=ve(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),m===58?(e.enter("definitionMarker"),e.consume(m),e.exit("definitionMarker"),s):n(m)}function s(m){return K(m)?gt(e,u)(m):u(m)}function u(m){return qn(e,p,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(m)}function p(m){return e.attempt(sf,c,c)(m)}function c(m){return D(m)?N(e,f,"whitespace")(m):f(m)}function f(m){return m===null||A(m)?(e.exit("definition"),r.parser.defined.push(i),t(m)):n(m)}}function cf(e,t,n){return r;function r(l){return K(l)?gt(e,i)(l):n(l)}function i(l){return Yn(e,o,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(l)}function o(l){return D(l)?N(e,a,"whitespace")(l):a(l)}function a(l){return l===null||A(l)?t(l):n(l)}}var ii={name:"hardBreakEscape",tokenize:pf};function pf(e,t,n){return r;function r(o){return e.enter("hardBreakEscape"),e.consume(o),i}function i(o){return A(o)?(e.exit("hardBreakEscape"),t(o)):n(o)}}var oi={name:"headingAtx",resolve:ff,tokenize:mf};function ff(e,t){let n=e.length-2,r=3,i,o;return e[r][1].type==="whitespace"&&(r+=2),n-2>r&&e[n][1].type==="whitespace"&&(n-=2),e[n][1].type==="atxHeadingSequence"&&(r===n-1||n-4>r&&e[n-2][1].type==="whitespace")&&(n-=r+1===n?2:4),n>r&&(i={type:"atxHeadingText",start:e[r][1].start,end:e[n][1].end},o={type:"chunkText",start:e[r][1].start,end:e[n][1].end,contentType:"text"},ce(e,r,n-r+1,[["enter",i,t],["enter",o,t],["exit",o,t],["exit",i,t]])),e}function mf(e,t,n){let r=0;return i;function i(p){return e.enter("atxHeading"),o(p)}function o(p){return e.enter("atxHeadingSequence"),a(p)}function a(p){return p===35&&r++<6?(e.consume(p),a):p===null||K(p)?(e.exit("atxHeadingSequence"),l(p)):n(p)}function l(p){return p===35?(e.enter("atxHeadingSequence"),s(p)):p===null||A(p)?(e.exit("atxHeading"),t(p)):D(p)?N(e,l,"whitespace")(p):(e.enter("atxHeadingText"),u(p))}function s(p){return p===35?(e.consume(p),s):(e.exit("atxHeadingSequence"),l(p))}function u(p){return p===null||p===35||K(p)?(e.exit("atxHeadingText"),l(p)):(e.consume(p),u)}}var wl=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],ai=["pre","script","style","textarea"];var li={concrete:true,name:"htmlFlow",resolveTo:gf,tokenize:yf},df={partial:true,tokenize:bf},hf={partial:true,tokenize:vf};function gf(e){let t=e.length;for(;t--&&!(e[t][0]==="enter"&&e[t][1].type==="htmlFlow"););return t>1&&e[t-2][1].type==="linePrefix"&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function yf(e,t,n){let r=this,i,o,a,l,s;return u;function u(g){return p(g)}function p(g){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(g),c}function c(g){return g===33?(e.consume(g),f):g===47?(e.consume(g),o=true,y):g===63?(e.consume(g),i=3,r.interrupt?t:d):fe(g)?(e.consume(g),a=String.fromCharCode(g),_):n(g)}function f(g){return g===45?(e.consume(g),i=2,m):g===91?(e.consume(g),i=5,l=0,h):fe(g)?(e.consume(g),i=4,r.interrupt?t:d):n(g)}function m(g){return g===45?(e.consume(g),r.interrupt?t:d):n(g)}function h(g){let xe="CDATA[";return g===xe.charCodeAt(l++)?(e.consume(g),l===xe.length?r.interrupt?t:X:h):n(g)}function y(g){return fe(g)?(e.consume(g),a=String.fromCharCode(g),_):n(g)}function _(g){if(g===null||g===47||g===62||K(g)){let xe=g===47,Ve=a.toLowerCase();return !xe&&!o&&ai.includes(Ve)?(i=1,r.interrupt?t(g):X(g)):wl.includes(a.toLowerCase())?(i=6,xe?(e.consume(g),v):r.interrupt?t(g):X(g)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(g):o?S(g):z(g))}return g===45||le(g)?(e.consume(g),a+=String.fromCharCode(g),_):n(g)}function v(g){return g===62?(e.consume(g),r.interrupt?t:X):n(g)}function S(g){return D(g)?(e.consume(g),S):x(g)}function z(g){return g===47?(e.consume(g),x):g===58||g===95||fe(g)?(e.consume(g),P):D(g)?(e.consume(g),z):x(g)}function P(g){return g===45||g===46||g===58||g===95||le(g)?(e.consume(g),P):M(g)}function M(g){return g===61?(e.consume(g),w):D(g)?(e.consume(g),M):z(g)}function w(g){return g===null||g===60||g===61||g===62||g===96?n(g):g===34||g===39?(e.consume(g),s=g,H):D(g)?(e.consume(g),w):q(g)}function H(g){return g===s?(e.consume(g),s=null,W):g===null||A(g)?n(g):(e.consume(g),H)}function q(g){return g===null||g===34||g===39||g===47||g===60||g===61||g===62||g===96||K(g)?M(g):(e.consume(g),q)}function W(g){return g===47||g===62||D(g)?z(g):n(g)}function x(g){return g===62?(e.consume(g),Z):n(g)}function Z(g){return g===null||A(g)?X(g):D(g)?(e.consume(g),Z):n(g)}function X(g){return g===45&&i===2?(e.consume(g),G):g===60&&i===1?(e.consume(g),re):g===62&&i===4?(e.consume(g),J):g===63&&i===3?(e.consume(g),d):g===93&&i===5?(e.consume(g),ge):A(g)&&(i===6||i===7)?(e.exit("htmlFlowData"),e.check(df,_e,L)(g)):g===null||A(g)?(e.exit("htmlFlowData"),L(g)):(e.consume(g),X)}function L(g){return e.check(hf,V,_e)(g)}function V(g){return e.enter("lineEnding"),e.consume(g),e.exit("lineEnding"),O}function O(g){return g===null||A(g)?L(g):(e.enter("htmlFlowData"),X(g))}function G(g){return g===45?(e.consume(g),d):X(g)}function re(g){return g===47?(e.consume(g),a="",he):X(g)}function he(g){if(g===62){let xe=a.toLowerCase();return ai.includes(xe)?(e.consume(g),J):X(g)}return fe(g)&&a.length<8?(e.consume(g),a+=String.fromCharCode(g),he):X(g)}function ge(g){return g===93?(e.consume(g),d):X(g)}function d(g){return g===62?(e.consume(g),J):g===45&&i===2?(e.consume(g),d):X(g)}function J(g){return g===null||A(g)?(e.exit("htmlFlowData"),_e(g)):(e.consume(g),J)}function _e(g){return e.exit("htmlFlow"),t(g)}}function vf(e,t,n){let r=this;return i;function i(a){return A(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o):n(a)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}function bf(e,t,n){return r;function r(i){return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),e.attempt(je,t,n)}}var si={name:"htmlText",tokenize:xf};function xf(e,t,n){let r=this,i,o,a;return l;function l(d){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(d),s}function s(d){return d===33?(e.consume(d),u):d===47?(e.consume(d),M):d===63?(e.consume(d),z):fe(d)?(e.consume(d),q):n(d)}function u(d){return d===45?(e.consume(d),p):d===91?(e.consume(d),o=0,h):fe(d)?(e.consume(d),S):n(d)}function p(d){return d===45?(e.consume(d),m):n(d)}function c(d){return d===null?n(d):d===45?(e.consume(d),f):A(d)?(a=c,re(d)):(e.consume(d),c)}function f(d){return d===45?(e.consume(d),m):c(d)}function m(d){return d===62?G(d):d===45?f(d):c(d)}function h(d){let J="CDATA[";return d===J.charCodeAt(o++)?(e.consume(d),o===J.length?y:h):n(d)}function y(d){return d===null?n(d):d===93?(e.consume(d),_):A(d)?(a=y,re(d)):(e.consume(d),y)}function _(d){return d===93?(e.consume(d),v):y(d)}function v(d){return d===62?G(d):d===93?(e.consume(d),v):y(d)}function S(d){return d===null||d===62?G(d):A(d)?(a=S,re(d)):(e.consume(d),S)}function z(d){return d===null?n(d):d===63?(e.consume(d),P):A(d)?(a=z,re(d)):(e.consume(d),z)}function P(d){return d===62?G(d):z(d)}function M(d){return fe(d)?(e.consume(d),w):n(d)}function w(d){return d===45||le(d)?(e.consume(d),w):H(d)}function H(d){return A(d)?(a=H,re(d)):D(d)?(e.consume(d),H):G(d)}function q(d){return d===45||le(d)?(e.consume(d),q):d===47||d===62||K(d)?W(d):n(d)}function W(d){return d===47?(e.consume(d),G):d===58||d===95||fe(d)?(e.consume(d),x):A(d)?(a=W,re(d)):D(d)?(e.consume(d),W):G(d)}function x(d){return d===45||d===46||d===58||d===95||le(d)?(e.consume(d),x):Z(d)}function Z(d){return d===61?(e.consume(d),X):A(d)?(a=Z,re(d)):D(d)?(e.consume(d),Z):W(d)}function X(d){return d===null||d===60||d===61||d===62||d===96?n(d):d===34||d===39?(e.consume(d),i=d,L):A(d)?(a=X,re(d)):D(d)?(e.consume(d),X):(e.consume(d),V)}function L(d){return d===i?(e.consume(d),i=void 0,O):d===null?n(d):A(d)?(a=L,re(d)):(e.consume(d),L)}function V(d){return d===null||d===34||d===39||d===60||d===61||d===96?n(d):d===47||d===62||K(d)?W(d):(e.consume(d),V)}function O(d){return d===47||d===62||K(d)?W(d):n(d)}function G(d){return d===62?(e.consume(d),e.exit("htmlTextData"),e.exit("htmlText"),t):n(d)}function re(d){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(d),e.exit("lineEnding"),he}function he(d){return D(d)?N(e,ge,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(d):ge(d)}function ge(d){return e.enter("htmlTextData"),a(d)}}var yt={name:"labelEnd",resolveAll:zf,resolveTo:Sf,tokenize:Cf},wf={tokenize:Ef},kf={tokenize:If},_f={tokenize:Af};function zf(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){let i=r.type==="labelImage"?4:2;r.type="data",t+=i;}}return e.length!==n.length&&ce(e,0,e.length,n),e}function Sf(e,t){let n=e.length,r=0,i,o,a,l;for(;n--;)if(i=e[n][1],o){if(i.type==="link"||i.type==="labelLink"&&i._inactive)break;e[n][0]==="enter"&&i.type==="labelLink"&&(i._inactive=true);}else if(a){if(e[n][0]==="enter"&&(i.type==="labelImage"||i.type==="labelLink")&&!i._balanced&&(o=n,i.type!=="labelLink")){r=2;break}}else i.type==="labelEnd"&&(a=n);let s={type:e[o][1].type==="labelLink"?"link":"image",start:{...e[o][1].start},end:{...e[e.length-1][1].end}},u={type:"label",start:{...e[o][1].start},end:{...e[a][1].end}},p={type:"labelText",start:{...e[o+r+2][1].end},end:{...e[a-2][1].start}};return l=[["enter",s,t],["enter",u,t]],l=ke(l,e.slice(o+1,o+r+3)),l=ke(l,[["enter",p,t]]),l=ke(l,ot(t.parser.constructs.insideSpan.null,e.slice(o+r+4,a-3),t)),l=ke(l,[["exit",p,t],e[a-2],e[a-1],["exit",u,t]]),l=ke(l,e.slice(a+1)),l=ke(l,[["exit",s,t]]),ce(e,o,e.length,l),e}function Cf(e,t,n){let r=this,i=r.events.length,o,a;for(;i--;)if((r.events[i][1].type==="labelImage"||r.events[i][1].type==="labelLink")&&!r.events[i][1]._balanced){o=r.events[i][1];break}return l;function l(f){return o?o._inactive?c(f):(a=r.parser.defined.includes(ve(r.sliceSerialize({start:o.end,end:r.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(f),e.exit("labelMarker"),e.exit("labelEnd"),s):n(f)}function s(f){return f===40?e.attempt(wf,p,a?p:c)(f):f===91?e.attempt(kf,p,a?u:c)(f):a?p(f):c(f)}function u(f){return e.attempt(_f,p,c)(f)}function p(f){return t(f)}function c(f){return o._balanced=true,n(f)}}function Ef(e,t,n){return r;function r(c){return e.enter("resource"),e.enter("resourceMarker"),e.consume(c),e.exit("resourceMarker"),i}function i(c){return K(c)?gt(e,o)(c):o(c)}function o(c){return c===41?p(c):qn(e,a,l,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(c)}function a(c){return K(c)?gt(e,s)(c):p(c)}function l(c){return n(c)}function s(c){return c===34||c===39||c===40?Yn(e,u,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(c):p(c)}function u(c){return K(c)?gt(e,p)(c):p(c)}function p(c){return c===41?(e.enter("resourceMarker"),e.consume(c),e.exit("resourceMarker"),e.exit("resource"),t):n(c)}}function If(e,t,n){let r=this;return i;function i(l){return Kn.call(r,e,o,a,"reference","referenceMarker","referenceString")(l)}function o(l){return r.parser.defined.includes(ve(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(l):n(l)}function a(l){return n(l)}}function Af(e,t,n){return r;function r(o){return e.enter("reference"),e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),i}function i(o){return o===93?(e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),e.exit("reference"),t):n(o)}}var ui={name:"labelStartImage",resolveAll:yt.resolveAll,tokenize:Tf};function Tf(e,t,n){let r=this;return i;function i(l){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(l),e.exit("labelImageMarker"),o}function o(l){return l===91?(e.enter("labelMarker"),e.consume(l),e.exit("labelMarker"),e.exit("labelImage"),a):n(l)}function a(l){return l===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(l):t(l)}}var ci={name:"labelStartLink",resolveAll:yt.resolveAll,tokenize:Pf};function Pf(e,t,n){let r=this;return i;function i(a){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(a),e.exit("labelMarker"),e.exit("labelLink"),o}function o(a){return a===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(a):t(a)}}var on={name:"lineEnding",tokenize:Lf};function Lf(e,t){return n;function n(r){return e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),N(e,t,"linePrefix")}}var vt={name:"thematicBreak",tokenize:Mf};function Mf(e,t,n){let r=0,i;return o;function o(u){return e.enter("thematicBreak"),a(u)}function a(u){return i=u,l(u)}function l(u){return u===i?(e.enter("thematicBreakSequence"),s(u)):r>=3&&(u===null||A(u))?(e.exit("thematicBreak"),t(u)):n(u)}function s(u){return u===i?(e.consume(u),r++,s):(e.exit("thematicBreakSequence"),D(u)?N(e,l,"whitespace")(u):l(u))}}var be={continuation:{tokenize:Of},exit:Uf,name:"list",tokenize:Df},Rf={partial:true,tokenize:Bf},Nf={partial:true,tokenize:Ff};function Df(e,t,n){let r=this,i=r.events[r.events.length-1],o=i&&i[1].type==="linePrefix"?i[2].sliceSerialize(i[1],true).length:0,a=0;return l;function l(m){let h=r.containerState.type||(m===42||m===43||m===45?"listUnordered":"listOrdered");if(h==="listUnordered"?!r.containerState.marker||m===r.containerState.marker:en(m)){if(r.containerState.type||(r.containerState.type=h,e.enter(h,{_container:true})),h==="listUnordered")return e.enter("listItemPrefix"),m===42||m===45?e.check(vt,n,u)(m):u(m);if(!r.interrupt||m===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),s(m)}return n(m)}function s(m){return en(m)&&++a<10?(e.consume(m),s):(!r.interrupt||a<2)&&(r.containerState.marker?m===r.containerState.marker:m===41||m===46)?(e.exit("listItemValue"),u(m)):n(m)}function u(m){return e.enter("listItemMarker"),e.consume(m),e.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||m,e.check(je,r.interrupt?n:p,e.attempt(Rf,f,c))}function p(m){return r.containerState.initialBlankLine=true,o++,f(m)}function c(m){return D(m)?(e.enter("listItemPrefixWhitespace"),e.consume(m),e.exit("listItemPrefixWhitespace"),f):n(m)}function f(m){return r.containerState.size=o+r.sliceSerialize(e.exit("listItemPrefix"),true).length,t(m)}}function Of(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(je,i,o);function i(l){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,N(e,t,"listItemIndent",r.containerState.size+1)(l)}function o(l){return r.containerState.furtherBlankLines||!D(l)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,a(l)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(Nf,t,a)(l))}function a(l){return r.containerState._closeFlow=true,r.interrupt=void 0,N(e,e.attempt(be,t,n),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(l)}}function Ff(e,t,n){let r=this;return N(e,i,"listItemIndent",r.containerState.size+1);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="listItemIndent"&&a[2].sliceSerialize(a[1],true).length===r.containerState.size?t(o):n(o)}}function Uf(e){e.exit(this.containerState.type);}function Bf(e,t,n){let r=this;return N(e,i,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function i(o){let a=r.events[r.events.length-1];return !D(o)&&a&&a[1].type==="listItemPrefixWhitespace"?t(o):n(o)}}var Xn={name:"setextUnderline",resolveTo:jf,tokenize:Hf};function jf(e,t){let n=e.length,r,i,o;for(;n--;)if(e[n][0]==="enter"){if(e[n][1].type==="content"){r=n;break}e[n][1].type==="paragraph"&&(i=n);}else e[n][1].type==="content"&&e.splice(n,1),!o&&e[n][1].type==="definition"&&(o=n);let a={type:"setextHeading",start:{...e[r][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",o?(e.splice(i,0,["enter",a,t]),e.splice(o+1,0,["exit",e[r][1],t]),e[r][1].end={...e[o][1].end}):e[r][1]=a,e.push(["exit",a,t]),e}function Hf(e,t,n){let r=this,i;return o;function o(u){let p=r.events.length,c;for(;p--;)if(r.events[p][1].type!=="lineEnding"&&r.events[p][1].type!=="linePrefix"&&r.events[p][1].type!=="content"){c=r.events[p][1].type==="paragraph";break}return !r.parser.lazy[r.now().line]&&(r.interrupt||c)?(e.enter("setextHeadingLine"),i=u,a(u)):n(u)}function a(u){return e.enter("setextHeadingLineSequence"),l(u)}function l(u){return u===i?(e.consume(u),l):(e.exit("setextHeadingLineSequence"),D(u)?N(e,s,"lineSuffix")(u):s(u))}function s(u){return u===null||A(u)?(e.exit("setextHeadingLine"),t(u)):n(u)}}var kl={tokenize:Vf};function Vf(e){let t=this,n=e.attempt(je,r,e.attempt(this.parser.constructs.flowInitial,i,N(e,e.attempt(this.parser.constructs.flow,i,e.attempt(ni,i)),"linePrefix")));return n;function r(o){if(o===null){e.consume(o);return}return e.enter("lineEndingBlank"),e.consume(o),e.exit("lineEndingBlank"),t.currentConstruct=void 0,n}function i(o){if(o===null){e.consume(o);return}return e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),t.currentConstruct=void 0,n}}var _l={resolveAll:El()},zl=Cl("string"),Sl=Cl("text");function Cl(e){return {resolveAll:El(e==="text"?Wf:void 0),tokenize:t};function t(n){let r=this,i=this.parser.constructs[e],o=n.attempt(i,a,l);return a;function a(p){return u(p)?o(p):l(p)}function l(p){if(p===null){n.consume(p);return}return n.enter("data"),n.consume(p),s}function s(p){return u(p)?(n.exit("data"),o(p)):(n.consume(p),s)}function u(p){if(p===null)return  true;let c=i[p],f=-1;if(c)for(;++f<c.length;){let m=c[f];if(!m.previous||m.previous.call(r,r.previous))return  true}return  false}}}function El(e){return t;function t(n,r){let i=-1,o;for(;++i<=n.length;)o===void 0?n[i]&&n[i][1].type==="data"&&(o=i,i++):(!n[i]||n[i][1].type!=="data")&&(i!==o+2&&(n[o][1].end=n[i-1][1].end,n.splice(o+2,i-o-2),i=o+2),o=void 0);return e?e(n,r):n}}function Wf(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type==="lineEnding")&&e[n-1][1].type==="data"){let r=e[n-1][1],i=t.sliceStream(r),o=i.length,a=-1,l=0,s;for(;o--;){let u=i[o];if(typeof u=="string"){for(a=u.length;u.charCodeAt(a-1)===32;)l++,a--;if(a)break;a=-1;}else if(u===-2)s=true,l++;else if(u!==-1){o++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(l=0),l){let u={type:n===e.length||s||l<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:o?a:r.start._bufferIndex+a,_index:r.start._index+o,line:r.end.line,column:r.end.column-l,offset:r.end.offset-l},end:{...r.end}};r.end={...u.start},r.start.offset===r.end.offset?Object.assign(r,u):(e.splice(n,0,["enter",u,t],["exit",u,t]),n+=2);}n++;}return e}var pi={};vo(pi,{attentionMarkers:()=>Qf,contentInitial:()=>qf,disable:()=>Zf,document:()=>$f,flow:()=>Yf,flowInitial:()=>Kf,insideSpan:()=>Jf,string:()=>Xf,text:()=>Gf});var $f={42:be,43:be,45:be,48:be,49:be,50:be,51:be,52:be,53:be,54:be,55:be,56:be,57:be,62:Bn},qf={91:ri},Kf={[-2]:nn,[-1]:nn,32:nn},Yf={35:oi,42:vt,45:[Xn,vt],60:li,61:Xn,95:vt,96:Vn,126:Vn},Xf={38:Hn,92:jn},Gf={[-5]:on,[-4]:on,[-3]:on,33:ui,38:Hn,42:tn,60:[ei,si],91:ci,92:[ii,jn],93:yt,95:tn,96:ti},Jf={null:[tn,_l]},Qf={null:[42,95]},Zf={null:[]};function Il(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},o=[],a=[],l=[],u={attempt:W(H),check:W(q),consume:P,enter:M,exit:w,interrupt:W(q,{interrupt:true})},p={code:null,containerState:{},defineSkip:v,events:[],now:_,parser:e,previous:null,sliceSerialize:h,sliceStream:y,write:m},c=t.tokenize.call(p,u);return t.resolveAll&&o.push(t),p;function m(L){return a=ke(a,L),S(),a[a.length-1]!==null?[]:(x(t,0),p.events=ot(o,p.events,p),p.events)}function h(L,V){return tm(y(L),V)}function y(L){return em(a,L)}function _(){let{_bufferIndex:L,_index:V,line:O,column:G,offset:re}=r;return {_bufferIndex:L,_index:V,line:O,column:G,offset:re}}function v(L){i[L.line]=L.column,X();}function S(){let L;for(;r._index<a.length;){let V=a[r._index];if(typeof V=="string")for(L=r._index,r._bufferIndex<0&&(r._bufferIndex=0);r._index===L&&r._bufferIndex<V.length;)z(V.charCodeAt(r._bufferIndex));else z(V);}}function z(L){c=c(L);}function P(L){A(L)?(r.line++,r.column=1,r.offset+=L===-3?2:1,X()):L!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===a[r._index].length&&(r._bufferIndex=-1,r._index++)),p.previous=L;}function M(L,V){let O=V||{};return O.type=L,O.start=_(),p.events.push(["enter",O,p]),l.push(O),O}function w(L){let V=l.pop();return V.end=_(),p.events.push(["exit",V,p]),V}function H(L,V){x(L,V.from);}function q(L,V){V.restore();}function W(L,V){return O;function O(G,re,he){let ge,d,J,_e;return Array.isArray(G)?xe(G):"tokenize"in G?xe([G]):g(G);function g(pe){return Je;function Je(Ee){let Ie=Ee!==null&&pe[Ee],We=Ee!==null&&pe.null,$e=[...Array.isArray(Ie)?Ie:Ie?[Ie]:[],...Array.isArray(We)?We:We?[We]:[]];return xe($e)(Ee)}}function xe(pe){return ge=pe,d=0,pe.length===0?he:Ve(pe[d])}function Ve(pe){return Je;function Je(Ee){return _e=Z(),J=pe,pe.partial||(p.currentConstruct=pe),pe.name&&p.parser.constructs.disable.null.includes(pe.name)?zt():pe.tokenize.call(V?Object.assign(Object.create(p),V):p,u,Bt,zt)(Ee)}}function Bt(pe){return L(J,_e),re}function zt(pe){return _e.restore(),++d<ge.length?Ve(ge[d]):he}}}function x(L,V){L.resolveAll&&!o.includes(L)&&o.push(L),L.resolve&&ce(p.events,V,p.events.length-V,L.resolve(p.events.slice(V),p)),L.resolveTo&&(p.events=L.resolveTo(p.events,p));}function Z(){let L=_(),V=p.previous,O=p.currentConstruct,G=p.events.length,re=Array.from(l);return {from:G,restore:he};function he(){r=L,p.previous=V,p.currentConstruct=O,p.events.length=G,l=re,X();}}function X(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1);}}function em(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,o=t.end._bufferIndex,a;if(n===i)a=[e[n].slice(r,o)];else {if(a=e.slice(n,i),r>-1){let l=a[0];typeof l=="string"?a[0]=l.slice(r):a.shift();}o>0&&a.push(e[i].slice(0,o));}return a}function tm(e,t){let n=-1,r=[],i;for(;++n<e.length;){let o=e[n],a;if(typeof o=="string")a=o;else switch(o){case  -5:{a="\r";break}case  -4:{a=`
`;break}case  -3:{a=`\r
`;break}case  -2:{a=t?" ":"	";break}case  -1:{if(!t&&i)continue;a=" ";break}default:a=String.fromCharCode(o);}i=o===-2,r.push(a);}return r.join("")}function fi(e){let r={constructs:Fn([pi,...(e||{}).extensions||[]]),content:i(gl),defined:[],document:i(vl),flow:i(kl),lazy:{},string:i(zl),text:i(Sl)};return r;function i(o){return a;function a(l){return Il(r,o,l)}}}function mi(e){for(;!$n(e););return e}var Al=/[\0\t\n\r]/g;function di(){let e=1,t="",n=true,r;return i;function i(o,a,l){let s=[],u,p,c,f,m;for(o=t+(typeof o=="string"?o.toString():new TextDecoder(a||void 0).decode(o)),c=0,t="",n&&(o.charCodeAt(0)===65279&&c++,n=void 0);c<o.length;){if(Al.lastIndex=c,u=Al.exec(o),f=u&&u.index!==void 0?u.index:o.length,m=o.charCodeAt(f),!u){t=o.slice(c);break}if(m===10&&c===f&&r)s.push(-3),r=void 0;else switch(r&&(s.push(-5),r=void 0),c<f&&(s.push(o.slice(c,f)),e+=f-c),m){case 0:{s.push(65533),e++;break}case 9:{for(p=Math.ceil(e/4)*4,s.push(-2);e++<p;)s.push(-1);break}case 10:{s.push(-4),e=1;break}default:r=true,e=1;}c=f+1;}return l&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var nm=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function Tl(e){return e.replace(nm,rm)}function rm(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let i=n.charCodeAt(1),o=i===120||i===88;return Un(n.slice(o?2:1),o?16:10)}return Lt(n)||e}var Ll={}.hasOwnProperty;function hi(e,t,n){return t&&typeof t=="object"&&(n=t,t=void 0),im(n)(mi(fi(n).document().write(di()(e,t,true))))}function im(e){let t={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:o(C),autolinkProtocol:W,autolinkEmail:W,atxHeading:o(Ht),blockQuote:o(Ee),characterEscape:W,characterReference:W,codeFenced:o(Ie),codeFencedFenceInfo:a,codeFencedFenceMeta:a,codeIndented:o(Ie,a),codeText:o(We,a),codeTextData:W,data:W,codeFlowValue:W,definition:o($e),definitionDestinationString:a,definitionLabelString:a,definitionTitleString:a,emphasis:o(jt),hardBreakEscape:o(pn),hardBreakTrailing:o(pn),htmlFlow:o(fn,a),htmlFlowData:W,htmlText:o(fn,a),htmlTextData:W,image:o(mr),label:a,link:o(C),listItem:o(F),listItemValue:f,listOrdered:o(T,c),listUnordered:o(T),paragraph:o(R),reference:g,referenceString:a,resourceDestinationString:a,resourceTitleString:a,setextHeading:o(Ht),strong:o(Y),thematicBreak:o(Fe)},exit:{atxHeading:s(),atxHeadingSequence:M,autolink:s(),autolinkEmail:Je,autolinkProtocol:pe,blockQuote:s(),characterEscapeValue:x,characterReferenceMarkerHexadecimal:Ve,characterReferenceMarkerNumeric:Ve,characterReferenceValue:Bt,characterReference:zt,codeFenced:s(_),codeFencedFence:y,codeFencedFenceInfo:m,codeFencedFenceMeta:h,codeFlowValue:x,codeIndented:s(v),codeText:s(O),codeTextData:x,data:x,definition:s(),definitionDestinationString:P,definitionLabelString:S,definitionTitleString:z,emphasis:s(),hardBreakEscape:s(X),hardBreakTrailing:s(X),htmlFlow:s(L),htmlFlowData:x,htmlText:s(V),htmlTextData:x,image:s(re),label:ge,labelText:he,lineEnding:Z,link:s(G),listItem:s(),listOrdered:s(),listUnordered:s(),paragraph:s(),referenceString:xe,resourceDestinationString:d,resourceTitleString:J,resource:_e,setextHeading:s(q),setextHeadingLineSequence:H,setextHeadingText:w,strong:s(),thematicBreak:s()}};Ml(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(k){let I={type:"root",children:[]},B={stack:[I],tokenStack:[],config:t,enter:l,exit:u,buffer:a,resume:p,data:n},$=[],ee=-1;for(;++ee<k.length;)if(k[ee][1].type==="listOrdered"||k[ee][1].type==="listUnordered")if(k[ee][0]==="enter")$.push(ee);else {let de=$.pop();ee=i(k,de,ee);}for(ee=-1;++ee<k.length;){let de=t[k[ee][0]];Ll.call(de,k[ee][1].type)&&de[k[ee][1].type].call(Object.assign({sliceSerialize:k[ee][2].sliceSerialize},B),k[ee][1]);}if(B.tokenStack.length>0){let de=B.tokenStack[B.tokenStack.length-1];(de[1]||Pl).call(B,void 0,de[0]);}for(I.position={start:at(k.length>0?k[0][1].start:{line:1,column:1,offset:0}),end:at(k.length>0?k[k.length-2][1].end:{line:1,column:1,offset:0})},ee=-1;++ee<t.transforms.length;)I=t.transforms[ee](I)||I;return I}function i(k,I,B){let $=I-1,ee=-1,de=false,Se,Le,Qe,ie;for(;++$<=B;){let ne=k[$];switch(ne[1].type){case "listUnordered":case "listOrdered":case "blockQuote":{ne[0]==="enter"?ee++:ee--,ie=void 0;break}case "lineEndingBlank":{ne[0]==="enter"&&(Se&&!ie&&!ee&&!Qe&&(Qe=$),ie=void 0);break}case "linePrefix":case "listItemValue":case "listItemMarker":case "listItemPrefix":case "listItemPrefixWhitespace":break;default:ie=void 0;}if(!ee&&ne[0]==="enter"&&ne[1].type==="listItemPrefix"||ee===-1&&ne[0]==="exit"&&(ne[1].type==="listUnordered"||ne[1].type==="listOrdered")){if(Se){let we=$;for(Le=void 0;we--;){let Ae=k[we];if(Ae[1].type==="lineEnding"||Ae[1].type==="lineEndingBlank"){if(Ae[0]==="exit")continue;Le&&(k[Le][1].type="lineEndingBlank",de=true),Ae[1].type="lineEnding",Le=we;}else if(!(Ae[1].type==="linePrefix"||Ae[1].type==="blockQuotePrefix"||Ae[1].type==="blockQuotePrefixWhitespace"||Ae[1].type==="blockQuoteMarker"||Ae[1].type==="listItemIndent"))break}Qe&&(!Le||Qe<Le)&&(Se._spread=true),Se.end=Object.assign({},Le?k[Le][1].start:ne[1].end),k.splice(Le||$,0,["exit",Se,ne[2]]),$++,B++;}if(ne[1].type==="listItemPrefix"){let we={type:"listItem",_spread:false,start:Object.assign({},ne[1].start),end:void 0};Se=we,k.splice($,0,["enter",we,ne[2]]),$++,B++,Qe=void 0,ie=true;}}}return k[I][1]._spread=de,B}function o(k,I){return B;function B($){l.call(this,k($),$),I&&I.call(this,$);}}function a(){this.stack.push({type:"fragment",children:[]});}function l(k,I,B){this.stack[this.stack.length-1].children.push(k),this.stack.push(k),this.tokenStack.push([I,B||void 0]),k.position={start:at(I.start),end:void 0};}function s(k){return I;function I(B){k&&k.call(this,B),u.call(this,B);}}function u(k,I){let B=this.stack.pop(),$=this.tokenStack.pop();if($)$[0].type!==k.type&&(I?I.call(this,k,$[0]):($[1]||Pl).call(this,k,$[0]));else throw new Error("Cannot close `"+k.type+"` ("+rt({start:k.start,end:k.end})+"): it\u2019s not open");B.position.end=at(k.end);}function p(){return mt(this.stack.pop())}function c(){this.data.expectingFirstListItemValue=true;}function f(k){if(this.data.expectingFirstListItemValue){let I=this.stack[this.stack.length-2];I.start=Number.parseInt(this.sliceSerialize(k),10),this.data.expectingFirstListItemValue=void 0;}}function m(){let k=this.resume(),I=this.stack[this.stack.length-1];I.lang=k;}function h(){let k=this.resume(),I=this.stack[this.stack.length-1];I.meta=k;}function y(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=true);}function _(){let k=this.resume(),I=this.stack[this.stack.length-1];I.value=k.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0;}function v(){let k=this.resume(),I=this.stack[this.stack.length-1];I.value=k.replace(/(\r?\n|\r)$/g,"");}function S(k){let I=this.resume(),B=this.stack[this.stack.length-1];B.label=I,B.identifier=ve(this.sliceSerialize(k)).toLowerCase();}function z(){let k=this.resume(),I=this.stack[this.stack.length-1];I.title=k;}function P(){let k=this.resume(),I=this.stack[this.stack.length-1];I.url=k;}function M(k){let I=this.stack[this.stack.length-1];if(!I.depth){let B=this.sliceSerialize(k).length;I.depth=B;}}function w(){this.data.setextHeadingSlurpLineEnding=true;}function H(k){let I=this.stack[this.stack.length-1];I.depth=this.sliceSerialize(k).codePointAt(0)===61?1:2;}function q(){this.data.setextHeadingSlurpLineEnding=void 0;}function W(k){let B=this.stack[this.stack.length-1].children,$=B[B.length-1];(!$||$.type!=="text")&&($=Q(),$.position={start:at(k.start),end:void 0},B.push($)),this.stack.push($);}function x(k){let I=this.stack.pop();I.value+=this.sliceSerialize(k),I.position.end=at(k.end);}function Z(k){let I=this.stack[this.stack.length-1];if(this.data.atHardBreak){let B=I.children[I.children.length-1];B.position.end=at(k.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(I.type)&&(W.call(this,k),x.call(this,k));}function X(){this.data.atHardBreak=true;}function L(){let k=this.resume(),I=this.stack[this.stack.length-1];I.value=k;}function V(){let k=this.resume(),I=this.stack[this.stack.length-1];I.value=k;}function O(){let k=this.resume(),I=this.stack[this.stack.length-1];I.value=k;}function G(){let k=this.stack[this.stack.length-1];if(this.data.inReference){let I=this.data.referenceType||"shortcut";k.type+="Reference",k.referenceType=I,delete k.url,delete k.title;}else delete k.identifier,delete k.label;this.data.referenceType=void 0;}function re(){let k=this.stack[this.stack.length-1];if(this.data.inReference){let I=this.data.referenceType||"shortcut";k.type+="Reference",k.referenceType=I,delete k.url,delete k.title;}else delete k.identifier,delete k.label;this.data.referenceType=void 0;}function he(k){let I=this.sliceSerialize(k),B=this.stack[this.stack.length-2];B.label=Tl(I),B.identifier=ve(I).toLowerCase();}function ge(){let k=this.stack[this.stack.length-1],I=this.resume(),B=this.stack[this.stack.length-1];if(this.data.inReference=true,B.type==="link"){let $=k.children;B.children=$;}else B.alt=I;}function d(){let k=this.resume(),I=this.stack[this.stack.length-1];I.url=k;}function J(){let k=this.resume(),I=this.stack[this.stack.length-1];I.title=k;}function _e(){this.data.inReference=void 0;}function g(){this.data.referenceType="collapsed";}function xe(k){let I=this.resume(),B=this.stack[this.stack.length-1];B.label=I,B.identifier=ve(this.sliceSerialize(k)).toLowerCase(),this.data.referenceType="full";}function Ve(k){this.data.characterReferenceType=k.type;}function Bt(k){let I=this.sliceSerialize(k),B=this.data.characterReferenceType,$;B?($=Un(I,B==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):$=Lt(I);let ee=this.stack[this.stack.length-1];ee.value+=$;}function zt(k){let I=this.stack.pop();I.position.end=at(k.end);}function pe(k){x.call(this,k);let I=this.stack[this.stack.length-1];I.url=this.sliceSerialize(k);}function Je(k){x.call(this,k);let I=this.stack[this.stack.length-1];I.url="mailto:"+this.sliceSerialize(k);}function Ee(){return {type:"blockquote",children:[]}}function Ie(){return {type:"code",lang:null,meta:null,value:""}}function We(){return {type:"inlineCode",value:""}}function $e(){return {type:"definition",identifier:"",label:null,title:null,url:""}}function jt(){return {type:"emphasis",children:[]}}function Ht(){return {type:"heading",depth:0,children:[]}}function pn(){return {type:"break"}}function fn(){return {type:"html",value:""}}function mr(){return {type:"image",title:null,url:"",alt:null}}function C(){return {type:"link",title:null,url:"",children:[]}}function T(k){return {type:"list",ordered:k.type==="listOrdered",start:null,spread:k._spread,children:[]}}function F(k){return {type:"listItem",spread:k._spread,checked:null,children:[]}}function R(){return {type:"paragraph",children:[]}}function Y(){return {type:"strong",children:[]}}function Q(){return {type:"text",value:""}}function Fe(){return {type:"thematicBreak"}}}function at(e){return {line:e.line,column:e.column,offset:e.offset}}function Ml(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?Ml(e,r):om(e,r);}}function om(e,t){let n;for(n in t)if(Ll.call(t,n))switch(n){case "canContainEols":{let r=t[n];r&&e[n].push(...r);break}case "transforms":{let r=t[n];r&&e[n].push(...r);break}case "enter":case "exit":{let r=t[n];r&&Object.assign(e[n],r);break}}}function Pl(e,t){throw e?new Error("Cannot close `"+e.type+"` ("+rt({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+rt({start:t.start,end:t.end})+") is open"):new Error("Cannot close document, a token (`"+t.type+"`, "+rt({start:t.start,end:t.end})+") is still open")}function Gn(e){let t=this;t.parser=n;function n(r){return hi(r,{...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})}}function Rl(e,t){let n={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),true)};return e.patch(t,n),e.applyData(t,n)}function Nl(e,t){let n={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:"text",value:`
`}]}function Dl(e,t){let n=t.value?t.value+`
`:"",r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=["language-"+i[0]]);let o={type:"element",tagName:"code",properties:r,children:[{type:"text",value:n}]};return t.meta&&(o.data={meta:t.meta}),e.patch(t,o),o=e.applyData(t,o),o={type:"element",tagName:"pre",properties:{},children:[o]},e.patch(t,o),o}function Ol(e,t){let n={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Fl(e,t){let n={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Ul(e,t){let n=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=String(t.identifier).toUpperCase(),i=Pe(r.toLowerCase()),o=e.footnoteOrder.indexOf(r),a,l=e.footnoteCounts.get(r);l===void 0?(l=0,e.footnoteOrder.push(r),a=e.footnoteOrder.length):a=o+1,l+=1,e.footnoteCounts.set(r,l);let s={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+i,id:n+"fnref-"+i+(l>1?"-"+l:""),dataFootnoteRef:true,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(a)}]};e.patch(t,s);let u={type:"element",tagName:"sup",properties:{},children:[s]};return e.patch(t,u),e.applyData(t,u)}function Bl(e,t){let n={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function jl(e,t){if(e.options.allowDangerousHtml){let n={type:"raw",value:t.value};return e.patch(t,n),e.applyData(t,n)}}function Jn(e,t){let n=t.referenceType,r="]";if(n==="collapsed"?r+="[]":n==="full"&&(r+="["+(t.label||t.identifier)+"]"),t.type==="imageReference")return [{type:"text",value:"!["+t.alt+r}];let i=e.all(t),o=i[0];o&&o.type==="text"?o.value="["+o.value:i.unshift({type:"text",value:"["});let a=i[i.length-1];return a&&a.type==="text"?a.value+=r:i.push({type:"text",value:r}),i}function Hl(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Jn(e,t);let i={src:Pe(r.url||""),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"img",properties:i,children:[]};return e.patch(t,o),e.applyData(t,o)}function Vl(e,t){let n={src:Pe(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"img",properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function Wl(e,t){let n={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,n);let r={type:"element",tagName:"code",properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function $l(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Jn(e,t);let i={href:Pe(r.url||"")};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"a",properties:i,children:e.all(t)};return e.patch(t,o),e.applyData(t,o)}function ql(e,t){let n={href:Pe(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"a",properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Kl(e,t,n){let r=e.all(t),i=n?am(n):Yl(t),o={},a=[];if(typeof t.checked=="boolean"){let p=r[0],c;p&&p.type==="element"&&p.tagName==="p"?c=p:(c={type:"element",tagName:"p",properties:{},children:[]},r.unshift(c)),c.children.length>0&&c.children.unshift({type:"text",value:" "}),c.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:true},children:[]}),o.className=["task-list-item"];}let l=-1;for(;++l<r.length;){let p=r[l];(i||l!==0||p.type!=="element"||p.tagName!=="p")&&a.push({type:"text",value:`
`}),p.type==="element"&&p.tagName==="p"&&!i?a.push(...p.children):a.push(p);}let s=r[r.length-1];s&&(i||s.type!=="element"||s.tagName!=="p")&&a.push({type:"text",value:`
`});let u={type:"element",tagName:"li",properties:o,children:a};return e.patch(t,u),e.applyData(t,u)}function am(e){let t=false;if(e.type==="list"){t=e.spread||false;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=Yl(n[r]);}return t}function Yl(e){let t=e.spread;return t??e.children.length>1}function Xl(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start=="number"&&t.start!==1&&(n.start=t.start);++i<r.length;){let a=r[i];if(a.type==="element"&&a.tagName==="li"&&a.properties&&Array.isArray(a.properties.className)&&a.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}let o={type:"element",tagName:t.ordered?"ol":"ul",properties:n,children:e.wrap(r,true)};return e.patch(t,o),e.applyData(t,o)}function Gl(e,t){let n={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Jl(e,t){let n={type:"root",children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function Ql(e,t){let n={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Zl(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let a={type:"element",tagName:"thead",properties:{},children:e.wrap([r],true)};e.patch(t.children[0],a),i.push(a);}if(n.length>0){let a={type:"element",tagName:"tbody",properties:{},children:e.wrap(n,true)},l=Pt(t.children[1]),s=On(t.children[t.children.length-1]);l&&s&&(a.position={start:l,end:s}),i.push(a);}let o={type:"element",tagName:"table",properties:{},children:e.wrap(i,true)};return e.patch(t,o),e.applyData(t,o)}function es(e,t,n){let r=n?n.children:void 0,o=(r?r.indexOf(t):1)===0?"th":"td",a=n&&n.type==="table"?n.align:void 0,l=a?a.length:t.children.length,s=-1,u=[];for(;++s<l;){let c=t.children[s],f={},m=a?a[s]:void 0;m&&(f.align=m);let h={type:"element",tagName:o,properties:f,children:[]};c&&(h.children=e.all(c),e.patch(c,h),h=e.applyData(c,h)),u.push(h);}let p={type:"element",tagName:"tr",properties:{},children:e.wrap(u,true)};return e.patch(t,p),e.applyData(t,p)}function ts(e,t){let n={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function rs(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,o=[];for(;r;)o.push(ns(t.slice(i,r.index),i>0,true),r[0]),i=r.index+r[0].length,r=n.exec(t);return o.push(ns(t.slice(i),i>0,false)),o.join("")}function ns(e,t,n){let r=0,i=e.length;if(t){let o=e.codePointAt(r);for(;o===9||o===32;)r++,o=e.codePointAt(r);}if(n){let o=e.codePointAt(i-1);for(;o===9||o===32;)i--,o=e.codePointAt(i-1);}return i>r?e.slice(r,i):""}function is(e,t){let n={type:"text",value:rs(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function os(e,t){let n={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var as={blockquote:Rl,break:Nl,code:Dl,delete:Ol,emphasis:Fl,footnoteReference:Ul,heading:Bl,html:jl,imageReference:Hl,image:Vl,inlineCode:Wl,linkReference:$l,link:ql,listItem:Kl,list:Xl,paragraph:Gl,root:Jl,strong:Ql,table:Zl,tableCell:ts,tableRow:es,text:is,thematicBreak:os,toml:Qn,yaml:Qn,definition:Qn,footnoteDefinition:Qn};function Qn(){}var{defineProperty:cm}=Object,fs=typeof self=="object"?self:globalThis,ls=(e,t)=>{switch(e){case "Function":case "SharedWorker":case "Worker":case "eval":case "setInterval":case "setTimeout":throw new TypeError("unable to deserialize "+e)}return new fs[e](t)},pm=(e,t)=>{let n=(i,o)=>(e.set(o,i),i),r=i=>{if(e.has(i))return e.get(i);let[o,a]=t[i];switch(o){case 0:case  -1:return n(a,i);case 1:{let l=n([],i);for(let s of a)l.push(r(s));return l}case 2:{let l=n({},i);for(let[s,u]of a){let p=r(s),c=r(u);p==="__proto__"?cm(l,p,{value:c,configurable:true,enumerable:true,writable:true}):l[p]=c;}return l}case 3:return n(new Date(a),i);case 4:{let{source:l,flags:s}=a;return n(new RegExp(l,s),i)}case 5:{let l=n(new Map,i);for(let[s,u]of a)l.set(r(s),r(u));return l}case 6:{let l=n(new Set,i);for(let s of a)l.add(r(s));return l}case 7:{let{name:l,message:s}=a;return n(typeof fs[l]=="function"?ls(l,s):new Error(s),i)}case 8:return n(BigInt(a),i);case "BigInt":return n(Object(BigInt(a)),i);case "ArrayBuffer":return n(new Uint8Array(a).buffer,a);case "DataView":{let{buffer:l}=new Uint8Array(a);return n(new DataView(l),a)}case "-0":return  -0}return n(ls(o,a),i)};return r},vi=e=>pm(new Map,e)(0);var bt="",{toString:fm}={},{keys:mm,is:dm}=Object,an=e=>{let t=typeof e;if(t!=="object"||!e)return [0,t];let n=fm.call(e).slice(8,-1);switch(n){case "Array":return [1,bt];case "Object":return [2,bt];case "Date":return [3,bt];case "RegExp":return [4,bt];case "Map":return [5,bt];case "Set":return [6,bt];case "DataView":return [1,n]}return n.includes("Array")?[1,n]:e instanceof Error?[7,e.name||"Error"]:[2,n]},er=([e,t])=>e===0&&(t==="function"||t==="symbol"),hm=(e,t,n,r)=>{let i=(a,l)=>{let s=r.push(a)-1;return n.set(l,s),s},o=a=>{if(n.has(a))return n.get(a);let[l,s]=an(a);switch(l){case 0:{let p=a;switch(s){case "bigint":l=8,p=a.toString();break;case "number":if(!a&&dm(a,-0))return r.push(["-0"])-1;break;case "function":case "symbol":if(e)throw new TypeError("unable to serialize "+s);p=null;break;case "undefined":return i([-1],a)}return i([l,p],a)}case 1:{if(s){let f=a;return s==="DataView"?f=new Uint8Array(a.buffer):s==="ArrayBuffer"&&(f=new Uint8Array(a)),i([s,[...f]],a)}let p=[],c=i([l,p],a);for(let f of a)p.push(o(f));return c}case 2:{if(s)switch(s){case "BigInt":return i([s,a.toString()],a);case "Boolean":case "Number":case "String":return i([s,a.valueOf()],a)}if(t&&"toJSON"in a)return o(a.toJSON());let p=[],c=i([l,p],a);for(let f of mm(a))(e||!er(an(a[f])))&&p.push([o(f),o(a[f])]);return c}case 3:return i([l,isNaN(a.getTime())?bt:a.toISOString()],a);case 4:{let{source:p,flags:c}=a;return i([l,{source:p,flags:c}],a)}case 5:{let p=[],c=i([l,p],a);for(let[f,m]of a)(e||!(er(an(f))||er(an(m))))&&p.push([o(f),o(m)]);return c}case 6:{let p=[],c=i([l,p],a);for(let f of a)(e||!er(an(f)))&&p.push(o(f));return c}}let{message:u}=a;return i([l,{name:s,message:u}],a)};return o},bi=(e,{json:t,lossy:n}={})=>{let r=[];return hm(!(t||n),!!t,new Map,r)(e),r};var Mt=typeof structuredClone=="function"?(e,t)=>t&&("json"in t||"lossy"in t)?vi(bi(e,t)):structuredClone(e):(e,t)=>vi(bi(e,t));function gm(e,t){let n=[{type:"text",value:"\u21A9"}];return t>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),n}function ym(e,t){return "Back to reference "+(e+1)+(t>1?"-"+t:"")}function ms(e){let t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",n=e.options.footnoteBackContent||gm,r=e.options.footnoteBackLabel||ym,i=e.options.footnoteLabel||"Footnotes",o=e.options.footnoteLabelTagName||"h2",a=e.options.footnoteLabelProperties||{className:["sr-only"]},l=[],s=-1;for(;++s<e.footnoteOrder.length;){let u=e.footnoteById.get(e.footnoteOrder[s]);if(!u)continue;let p=e.all(u),c=String(u.identifier).toUpperCase(),f=Pe(c.toLowerCase()),m=0,h=[],y=e.footnoteCounts.get(c);for(;y!==void 0&&++m<=y;){h.length>0&&h.push({type:"text",value:" "});let S=typeof n=="string"?n:n(s,m);typeof S=="string"&&(S={type:"text",value:S}),h.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+f+(m>1?"-"+m:""),dataFootnoteBackref:"",ariaLabel:typeof r=="string"?r:r(s,m),className:["data-footnote-backref"]},children:Array.isArray(S)?S:[S]});}let _=p[p.length-1];if(_&&_.type==="element"&&_.tagName==="p"){let S=_.children[_.children.length-1];S&&S.type==="text"?S.value+=" ":_.children.push({type:"text",value:" "}),_.children.push(...h);}else p.push(...h);let v={type:"element",tagName:"li",properties:{id:t+"fn-"+f},children:e.wrap(p,true)};e.patch(u,v),l.push(v);}if(l.length!==0)return {type:"element",tagName:"section",properties:{dataFootnotes:true,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...Mt(a),id:"footnote-label"},children:[{type:"text",value:i}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(l,true)},{type:"text",value:`
`}]}}var lt=(function(e){if(e==null)return wm;if(typeof e=="function")return tr(e);if(typeof e=="object")return Array.isArray(e)?vm(e):bm(e);if(typeof e=="string")return xm(e);throw new Error("Expected function, string, or object as test")});function vm(e){let t=[],n=-1;for(;++n<e.length;)t[n]=lt(e[n]);return tr(r);function r(...i){let o=-1;for(;++o<t.length;)if(t[o].apply(this,i))return  true;return  false}}function bm(e){let t=e;return tr(n);function n(r){let i=r,o;for(o in e)if(i[o]!==t[o])return  false;return  true}}function xm(e){return tr(t);function t(n){return n&&n.type===e}}function tr(e){return t;function t(n,r,i){return !!(km(n)&&e.call(this,n,typeof r=="number"?r:void 0,i||void 0))}}function wm(){return  true}function km(e){return e!==null&&typeof e=="object"&&"type"in e}var ds=[],nr=true,xt=false,rr="skip";function ln(e,t,n,r){let i;typeof t=="function"&&typeof n!="function"?(r=n,n=t):i=t;let o=lt(i),a=r?-1:1;l(e,void 0,[])();function l(s,u,p){let c=s&&typeof s=="object"?s:{};if(typeof c.type=="string"){let m=typeof c.tagName=="string"?c.tagName:typeof c.name=="string"?c.name:void 0;Object.defineProperty(f,"name",{value:"node ("+(s.type+(m?"<"+m+">":""))+")"});}return f;function f(){let m=ds,h,y,_;if((!t||o(s,u,p[p.length-1]||void 0))&&(m=_m(n(s,p)),m[0]===xt))return m;if("children"in s&&s.children){let v=s;if(v.children&&m[0]!==rr)for(y=(r?v.children.length:-1)+a,_=p.concat(v);y>-1&&y<v.children.length;){let S=v.children[y];if(h=l(S,y,_)(),h[0]===xt)return h;y=typeof h[1]=="number"?h[1]:y+a;}}return m}}}function _m(e){return Array.isArray(e)?e:typeof e=="number"?[nr,e]:e==null?ds:[e]}function wt(e,t,n,r){let i,o,a;typeof t=="function"&&typeof n!="function"?(o=void 0,a=t,i=n):(o=t,a=n,i=r),ln(e,o,l,i);function l(s,u){let p=u[u.length-1],c=p?p.children.indexOf(s):void 0;return a(s,c,p)}}var xi={}.hasOwnProperty,zm={};function gs(e,t){let n=t||zm,r=new Map,i=new Map,o=new Map,a={...as,...n.handlers},l={all:u,applyData:Cm,definitionById:r,footnoteById:i,footnoteCounts:o,footnoteOrder:[],handlers:a,one:s,options:n,patch:Sm,wrap:Im};return wt(e,function(p){if(p.type==="definition"||p.type==="footnoteDefinition"){let c=p.type==="definition"?r:i,f=String(p.identifier).toUpperCase();c.has(f)||c.set(f,p);}}),l;function s(p,c){let f=p.type,m=l.handlers[f];if(xi.call(l.handlers,f)&&m)return m(l,p,c);if(l.options.passThrough&&l.options.passThrough.includes(f)){if("children"in p){let{children:y,..._}=p,v=Mt(_);return v.children=l.all(p),v}return Mt(p)}return (l.options.unknownHandler||Em)(l,p,c)}function u(p){let c=[];if("children"in p){let f=p.children,m=-1;for(;++m<f.length;){let h=l.one(f[m],p);if(h){if(m&&f[m-1].type==="break"&&(!Array.isArray(h)&&h.type==="text"&&(h.value=hs(h.value)),!Array.isArray(h)&&h.type==="element")){let y=h.children[0];y&&y.type==="text"&&(y.value=hs(y.value));}Array.isArray(h)?c.push(...h):c.push(h);}}}return c}}function Sm(e,t){e.position&&(t.position=Yr(e));}function Cm(e,t){let n=t;if(e&&e.data){let r=e.data.hName,i=e.data.hChildren,o=e.data.hProperties;if(typeof r=="string")if(n.type==="element")n.tagName=r;else {let a="children"in n?n.children:[n];n={type:"element",tagName:r,properties:{},children:a};}n.type==="element"&&o&&Object.assign(n.properties,Mt(o)),"children"in n&&n.children&&i!==null&&i!==void 0&&(n.children=i);}return n}function Em(e,t){let n=t.data||{},r="value"in t&&!(xi.call(n,"hProperties")||xi.call(n,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Im(e,t){let n=[],r=-1;for(t&&n.push({type:"text",value:`
`});++r<e.length;)r&&n.push({type:"text",value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:"text",value:`
`}),n}function hs(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function ir(e,t){let n=gs(e,t),r=n.one(e,void 0),i=ms(n),o=Array.isArray(r)?{type:"root",children:r}:r||{type:"root",children:[]};return i&&(o.children.push({type:"text",value:`
`},i)),o}function or(e,t){return e&&"run"in e?async function(n,r){let i=ir(n,{file:r,...t});await e.run(i,r);}:function(n,r){return ir(n,{file:r,...e||t})}}function wi(e){if(e)throw e}var sr=bo(Ss());function sn(e){if(typeof e!="object"||e===null)return  false;let t=Object.getPrototypeOf(e);return (t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function ki(){let e=[],t={run:n,use:r};return t;function n(...i){let o=-1,a=i.pop();if(typeof a!="function")throw new TypeError("Expected function as last argument, not "+a);l(null,...i);function l(s,...u){let p=e[++o],c=-1;if(s){a(s);return}for(;++c<i.length;)(u[c]===null||u[c]===void 0)&&(u[c]=i[c]);i=u,p?Cs(p,l)(...u):a(null,...u);}}function r(i){if(typeof i!="function")throw new TypeError("Expected `middelware` to be a function, not "+i);return e.push(i),t}}function Cs(e,t){let n;return r;function r(...a){let l=e.length>a.length,s;l&&a.push(i);try{s=e.apply(this,a);}catch(u){let p=u;if(l&&n)throw p;return i(p)}l||(s&&s.then&&typeof s.then=="function"?s.then(o,i):s instanceof Error?i(s):o(s));}function i(a,...l){n||(n=true,t(a,...l));}function o(a){i(null,a);}}var Oe={basename:Am,dirname:Tm,extname:Pm,join:Lm,sep:"/"};function Am(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');un(e);let n=0,r=-1,i=e.length,o;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else r<0&&(o=true,r=i+1);return r<0?"":e.slice(n,r)}if(t===e)return "";let a=-1,l=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else a<0&&(o=true,a=i+1),l>-1&&(e.codePointAt(i)===t.codePointAt(l--)?l<0&&(r=i):(l=-1,r=a));return n===r?r=a:r<0&&(r=e.length),e.slice(n,r)}function Tm(e){if(un(e),e.length===0)return ".";let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||(r=true);return t<0?e.codePointAt(0)===47?"/":".":t===1&&e.codePointAt(0)===47?"//":e.slice(0,t)}function Pm(e){un(e);let t=e.length,n=-1,r=0,i=-1,o=0,a;for(;t--;){let l=e.codePointAt(t);if(l===47){if(a){r=t+1;break}continue}n<0&&(a=true,n=t+1),l===46?i<0?i=t:o!==1&&(o=1):i>-1&&(o=-1);}return i<0||n<0||o===0||o===1&&i===n-1&&i===r+1?"":e.slice(i,n)}function Lm(...e){let t=-1,n;for(;++t<e.length;)un(e[t]),e[t]&&(n=n===void 0?e[t]:n+"/"+e[t]);return n===void 0?".":Mm(n)}function Mm(e){un(e);let t=e.codePointAt(0)===47,n=Rm(e,!t);return n.length===0&&!t&&(n="."),n.length>0&&e.codePointAt(e.length-1)===47&&(n+="/"),t?"/"+n:n}function Rm(e,t){let n="",r=0,i=-1,o=0,a=-1,l,s;for(;++a<=e.length;){if(a<e.length)l=e.codePointAt(a);else {if(l===47)break;l=47;}if(l===47){if(!(i===a-1||o===1))if(i!==a-1&&o===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(s=n.lastIndexOf("/"),s!==n.length-1){s<0?(n="",r=0):(n=n.slice(0,s),r=n.length-1-n.lastIndexOf("/")),i=a,o=0;continue}}else if(n.length>0){n="",r=0,i=a,o=0;continue}}t&&(n=n.length>0?n+"/..":"..",r=2);}else n.length>0?n+="/"+e.slice(i+1,a):n=e.slice(i+1,a),r=a-i-1;i=a,o=0;}else l===46&&o>-1?o++:o=-1;}return n}function un(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}var Es={cwd:Nm};function Nm(){return "/"}function Rt(e){return !!(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function Is(e){if(typeof e=="string")e=new URL(e);else if(!Rt(e)){let t=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if(e.protocol!=="file:"){let t=new TypeError("The URL must be of scheme file");throw t.code="ERR_INVALID_URL_SCHEME",t}return Dm(e)}function Dm(e){if(e.hostname!==""){let r=new TypeError('File URL host must be "localhost" or empty on darwin');throw r.code="ERR_INVALID_FILE_URL_HOST",r}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let r=t.codePointAt(n+2);if(r===70||r===102){let i=new TypeError("File URL path must not include encoded / characters");throw i.code="ERR_INVALID_FILE_URL_PATH",i}}return decodeURIComponent(t)}var _i=["history","path","basename","stem","extname","dirname"],kt=class{constructor(t){let n;t?Rt(t)?n={path:t}:typeof t=="string"||Om(t)?n={value:t}:n=t:n={},this.cwd="cwd"in n?"":Es.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let r=-1;for(;++r<_i.length;){let o=_i[r];o in n&&n[o]!==void 0&&n[o]!==null&&(this[o]=o==="history"?[...n[o]]:n[o]);}let i;for(i in n)_i.includes(i)||(this[i]=n[i]);}get basename(){return typeof this.path=="string"?Oe.basename(this.path):void 0}set basename(t){Si(t,"basename"),zi(t,"basename"),this.path=Oe.join(this.dirname||"",t);}get dirname(){return typeof this.path=="string"?Oe.dirname(this.path):void 0}set dirname(t){As(this.basename,"dirname"),this.path=Oe.join(t||"",this.basename);}get extname(){return typeof this.path=="string"?Oe.extname(this.path):void 0}set extname(t){if(zi(t,"extname"),As(this.dirname,"extname"),t){if(t.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(t.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=Oe.join(this.dirname,this.stem+(t||""));}get path(){return this.history[this.history.length-1]}set path(t){Rt(t)&&(t=Is(t)),Si(t,"path"),this.path!==t&&this.history.push(t);}get stem(){return typeof this.path=="string"?Oe.basename(this.path,this.extname):void 0}set stem(t){Si(t,"stem"),zi(t,"stem"),this.path=Oe.join(this.dirname||"",t+(this.extname||""));}fail(t,n,r){let i=this.message(t,n,r);throw i.fatal=true,i}info(t,n,r){let i=this.message(t,n,r);return i.fatal=void 0,i}message(t,n,r){let i=new ue(t,n,r);return this.path&&(i.name=this.path+":"+i.name,i.file=this.path),i.fatal=false,this.messages.push(i),i}toString(t){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(t||void 0).decode(this.value)}};function zi(e,t){if(e&&e.includes(Oe.sep))throw new Error("`"+t+"` cannot be a path: did not expect `"+Oe.sep+"`")}function Si(e,t){if(!e)throw new Error("`"+t+"` cannot be empty")}function As(e,t){if(!e)throw new Error("Setting `"+t+"` requires `path` to be set too")}function Om(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Ts=(function(e){let r=this.constructor.prototype,i=r[e],o=function(){return i.apply(o,arguments)};return Object.setPrototypeOf(o,r),o});var Fm={}.hasOwnProperty,Ai=class e extends Ts{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=ki();}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let r=this.attachers[n];t.use(...r);}return t.data((0, sr.default)(true,{},this.namespace)),t}data(t,n){return typeof t=="string"?arguments.length===2?(Ii("data",this.frozen),this.namespace[t]=n,this):Fm.call(this.namespace,t)&&this.namespace[t]||void 0:t?(Ii("data",this.frozen),this.namespace=t,this):this.namespace}freeze(){if(this.frozen)return this;let t=this;for(;++this.freezeIndex<this.attachers.length;){let[n,...r]=this.attachers[this.freezeIndex];if(r[0]===false)continue;r[0]===true&&(r[0]=void 0);let i=n.call(t,...r);typeof i=="function"&&this.transformers.use(i);}return this.frozen=true,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(t){this.freeze();let n=lr(t),r=this.parser||this.Parser;return Ci("parse",r),r(String(n),n)}process(t,n){let r=this;return this.freeze(),Ci("process",this.parser||this.Parser),Ei("process",this.compiler||this.Compiler),n?i(void 0,n):new Promise(i);function i(o,a){let l=lr(t),s=r.parse(l);r.run(s,l,function(p,c,f){if(p||!c||!f)return u(p);let m=c,h=r.stringify(m,f);Bm(h)?f.value=h:f.result=h,u(p,f);});function u(p,c){p||!c?a(p):o?o(c):n(void 0,c);}}}processSync(t){let n=false,r;return this.freeze(),Ci("processSync",this.parser||this.Parser),Ei("processSync",this.compiler||this.Compiler),this.process(t,i),Ls("processSync","process",n),r;function i(o,a){n=true,wi(o),r=a;}}run(t,n,r){Ps(t),this.freeze();let i=this.transformers;return !r&&typeof n=="function"&&(r=n,n=void 0),r?o(void 0,r):new Promise(o);function o(a,l){let s=lr(n);i.run(t,s,u);function u(p,c,f){let m=c||t;p?l(p):a?a(m):r(void 0,m,f);}}}runSync(t,n){let r=false,i;return this.run(t,n,o),Ls("runSync","run",r),i;function o(a,l){wi(a),i=l,r=true;}}stringify(t,n){this.freeze();let r=lr(n),i=this.compiler||this.Compiler;return Ei("stringify",i),Ps(t),i(t,r)}use(t,...n){let r=this.attachers,i=this.namespace;if(Ii("use",this.frozen),t!=null)if(typeof t=="function")s(t,n);else if(typeof t=="object")Array.isArray(t)?l(t):a(t);else throw new TypeError("Expected usable value, not `"+t+"`");return this;function o(u){if(typeof u=="function")s(u,[]);else if(typeof u=="object")if(Array.isArray(u)){let[p,...c]=u;s(p,c);}else a(u);else throw new TypeError("Expected usable value, not `"+u+"`")}function a(u){if(!("plugins"in u)&&!("settings"in u))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");l(u.plugins),u.settings&&(i.settings=(0, sr.default)(true,i.settings,u.settings));}function l(u){let p=-1;if(u!=null)if(Array.isArray(u))for(;++p<u.length;){let c=u[p];o(c);}else throw new TypeError("Expected a list of plugins, not `"+u+"`")}function s(u,p){let c=-1,f=-1;for(;++c<r.length;)if(r[c][0]===u){f=c;break}if(f===-1)r.push([u,...p]);else if(p.length>0){let[m,...h]=p,y=r[f][1];sn(y)&&sn(m)&&(m=(0, sr.default)(true,y,m)),r[f]=[u,m,...h];}}}},Ti=new Ai().freeze();function Ci(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function Ei(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function Ii(e,t){if(t)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function Ps(e){if(!sn(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function Ls(e,t,n){if(!n)throw new Error("`"+e+"` finished async. Use `"+t+"` instead")}function lr(e){return Um(e)?e:new kt(e)}function Um(e){return !!(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function Bm(e){return typeof e=="string"||jm(e)}function jm(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Hm="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",Ms=[],Rs={allowDangerousHtml:true},Vm=/^(https?|ircs?|mailto|xmpp)$/i,Wm=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function Pi(e){let t=$m(e),n=qm(e);return Km(t.runSync(t.parse(n),n),e)}function $m(e){let t=e.rehypePlugins||Ms,n=e.remarkPlugins||Ms,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...Rs}:Rs;return Ti().use(Gn).use(n).use(or,r).use(t)}function qm(e){let t=e.children||"",n=new kt;return typeof t=="string"?n.value=t:(void 0),n}function Km(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,o=t.disallowedElements,a=t.skipHtml,l=t.unwrapDisallowed,s=t.urlTransform||Ns;for(let p of Wm)Object.hasOwn(t,p.from)&&(""+p.from+(p.to?"use `"+p.to+"` instead":"remove it")+Hm+p.id,void 0);return t.className&&(e={type:"element",tagName:"div",properties:{className:t.className},children:e.type==="root"?e.children:[e]}),wt(e,u),Jr(e,{Fragment:Ce,components:i,ignoreInvalidStyle:true,jsx:b,jsxs:b,passKeys:true,passNode:true});function u(p,c,f){if(p.type==="raw"&&f&&typeof c=="number")return a?f.children.splice(c,1):f.children[c]={type:"text",value:p.value},c;if(p.type==="element"){let m;for(m in Zt)if(Object.hasOwn(Zt,m)&&Object.hasOwn(p.properties,m)){let h=p.properties[m],y=Zt[m];(y===null||y.includes(p.tagName))&&(p.properties[m]=s(String(h||""),m,p));}}if(p.type==="element"){let m=n?!n.includes(p.tagName):o?o.includes(p.tagName):false;if(!m&&r&&typeof c=="number"&&(m=!r(p,c,f)),m&&f&&typeof c=="number")return l&&p.children?f.children.splice(c,1,...p.children):f.children.splice(c,1),c}}}function Ns(e){let t=e.indexOf(":"),n=e.indexOf("?"),r=e.indexOf("#"),i=e.indexOf("/");return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||Vm.test(e.slice(0,t))?e:""}function Li(e,t){let n=String(e);if(typeof t!="string")throw new TypeError("Expected character");let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function Mi(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function Ri(e,t,n){let i=lt((n||{}).ignore||[]),o=Ym(t),a=-1;for(;++a<o.length;)ln(e,"text",l);function l(u,p){let c=-1,f;for(;++c<p.length;){let m=p[c],h=f?f.children:void 0;if(i(m,h?h.indexOf(m):void 0,f))return;f=m;}if(f)return s(u,p)}function s(u,p){let c=p[p.length-1],f=o[a][0],m=o[a][1],h=0,_=c.children.indexOf(u),v=false,S=[];f.lastIndex=0;let z=f.exec(u.value);for(;z;){let P=z.index,M={index:z.index,input:z.input,stack:[...p,u]},w=m(...z,M);if(typeof w=="string"&&(w=w.length>0?{type:"text",value:w}:void 0),w===false?f.lastIndex=P+1:(h!==P&&S.push({type:"text",value:u.value.slice(h,P)}),Array.isArray(w)?S.push(...w):w&&S.push(w),h=P+z[0].length,v=true),!f.global)break;z=f.exec(u.value);}return v?(h<u.value.length&&S.push({type:"text",value:u.value.slice(h)}),c.children.splice(_,1,...S)):S=[u],_+S.length}}function Ym(e){let t=[];if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let i=n[r];t.push([Xm(i[0]),Gm(i[1])]);}return t}function Xm(e){return typeof e=="string"?new RegExp(Mi(e),"g"):e}function Gm(e){return typeof e=="function"?e:function(){return e}}var Ni="phrasing",Di=["autolink","link","image","label"];function Fi(){return {transforms:[nd],enter:{literalAutolink:Jm,literalAutolinkEmail:Oi,literalAutolinkHttp:Oi,literalAutolinkWww:Oi},exit:{literalAutolink:td,literalAutolinkEmail:ed,literalAutolinkHttp:Qm,literalAutolinkWww:Zm}}}function Ui(){return {unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:Ni,notInConstruct:Di},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:Ni,notInConstruct:Di},{character:":",before:"[ps]",after:"\\/",inConstruct:Ni,notInConstruct:Di}]}}function Jm(e){this.enter({type:"link",title:null,url:"",children:[]},e);}function Oi(e){this.config.enter.autolinkProtocol.call(this,e);}function Qm(e){this.config.exit.autolinkProtocol.call(this,e);}function Zm(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url="http://"+this.sliceSerialize(e);}function ed(e){this.config.exit.autolinkEmail.call(this,e);}function td(e){this.exit(e);}function nd(e){Ri(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,rd],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,id]],{ignore:["link","linkReference"]});}function rd(e,t,n,r,i){let o="";if(!Ds(i)||(/^w/i.test(t)&&(n=t+n,t="",o="http://"),!od(n)))return  false;let a=ad(n+r);if(!a[0])return  false;let l={type:"link",title:null,url:o+t+a[0],children:[{type:"text",value:t+a[0]}]};return a[1]?[l,{type:"text",value:a[1]}]:l}function id(e,t,n,r){return !Ds(r,true)||/[-\d_]$/.test(n)?false:{type:"link",title:null,url:"mailto:"+t+"@"+n,children:[{type:"text",value:t+"@"+n}]}}function od(e){let t=e.split(".");return !(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function ad(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return [e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(")"),i=Li(e,"("),o=Li(e,")");for(;r!==-1&&i>o;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(")"),o++;return [e,n]}function Ds(e,t){let n=e.input.charCodeAt(e.index-1);return (e.index===0||Be(n)||ht(n))&&(!t||n!==47)}Os.peek=hd;function ld(){this.buffer();}function sd(e){this.enter({type:"footnoteReference",identifier:"",label:""},e);}function ud(){this.buffer();}function cd(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e);}function pd(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ve(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function fd(e){this.exit(e);}function md(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ve(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function dd(e){this.exit(e);}function hd(){return "["}function Os(e,t,n,r){let i=n.createTracker(r),o=i.move("[^"),a=n.enter("footnoteReference"),l=n.enter("reference");return o+=i.move(n.safe(n.associationId(e),{after:"]",before:o})),l(),a(),o+=i.move("]"),o}function Bi(){return {enter:{gfmFootnoteCallString:ld,gfmFootnoteCall:sd,gfmFootnoteDefinitionLabelString:ud,gfmFootnoteDefinition:cd},exit:{gfmFootnoteCallString:pd,gfmFootnoteCall:fd,gfmFootnoteDefinitionLabelString:md,gfmFootnoteDefinition:dd}}}function ji(e){let t=false;return e&&e.firstLineBlank&&(t=true),{handlers:{footnoteDefinition:n,footnoteReference:Os},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(r,i,o,a){let l=o.createTracker(a),s=l.move("[^"),u=o.enter("footnoteDefinition"),p=o.enter("label");return s+=l.move(o.safe(o.associationId(r),{before:s,after:"]"})),p(),s+=l.move("]:"),r.children&&r.children.length>0&&(l.shift(4),s+=l.move((t?`
`:" ")+o.indentLines(o.containerFlow(r,l.current()),t?Fs:gd))),u(),s}}function gd(e,t,n){return t===0?e:Fs(e,t,n)}function Fs(e,t,n){return (n?"":"    ")+e}var yd=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];Us.peek=xd;function Hi(){return {canContainEols:["delete"],enter:{strikethrough:vd},exit:{strikethrough:bd}}}function Vi(){return {unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:yd}],handlers:{delete:Us}}}function vd(e){this.enter({type:"delete",children:[]},e);}function bd(e){this.exit(e);}function Us(e,t,n,r){let i=n.createTracker(r),o=n.enter("strikethrough"),a=i.move("~~");return a+=n.containerPhrasing(e,{...i.current(),before:a,after:"~"}),a+=i.move("~~"),o(),a}function xd(){return "~"}function wd(e){return e.length}function js(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||wd,o=[],a=[],l=[],s=[],u=0,p=-1;for(;++p<e.length;){let y=[],_=[],v=-1;for(e[p].length>u&&(u=e[p].length);++v<e[p].length;){let S=kd(e[p][v]);if(n.alignDelimiters!==false){let z=i(S);_[v]=z,(s[v]===void 0||z>s[v])&&(s[v]=z);}y.push(S);}a[p]=y,l[p]=_;}let c=-1;if(typeof r=="object"&&"length"in r)for(;++c<u;)o[c]=Bs(r[c]);else {let y=Bs(r);for(;++c<u;)o[c]=y;}c=-1;let f=[],m=[];for(;++c<u;){let y=o[c],_="",v="";y===99?(_=":",v=":"):y===108?_=":":y===114&&(v=":");let S=n.alignDelimiters===false?1:Math.max(1,s[c]-_.length-v.length),z=_+"-".repeat(S)+v;n.alignDelimiters!==false&&(S=_.length+S+v.length,S>s[c]&&(s[c]=S),m[c]=S),f[c]=z;}a.splice(1,0,f),l.splice(1,0,m),p=-1;let h=[];for(;++p<a.length;){let y=a[p],_=l[p];c=-1;let v=[];for(;++c<u;){let S=y[c]||"",z="",P="";if(n.alignDelimiters!==false){let M=s[c]-(_[c]||0),w=o[c];w===114?z=" ".repeat(M):w===99?M%2?(z=" ".repeat(M/2+.5),P=" ".repeat(M/2-.5)):(z=" ".repeat(M/2),P=z):P=" ".repeat(M);}n.delimiterStart!==false&&!c&&v.push("|"),n.padding!==false&&!(n.alignDelimiters===false&&S==="")&&(n.delimiterStart!==false||c)&&v.push(" "),n.alignDelimiters!==false&&v.push(z),v.push(S),n.alignDelimiters!==false&&v.push(P),n.padding!==false&&v.push(" "),(n.delimiterEnd!==false||c!==u-1)&&v.push("|");}h.push(n.delimiterEnd===false?v.join("").replace(/ +$/,""):v.join(""));}return h.join(`
`)}function kd(e){return e==null?"":String(e)}function Bs(e){let t=typeof e=="string"?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function Hs(e,t,n,r){let i=n.enter("blockquote"),o=n.createTracker(r);o.move("> "),o.shift(2);let a=n.indentLines(n.containerFlow(e,o.current()),_d);return i(),a}function _d(e,t,n){return ">"+(n?"":" ")+e}function Ws(e,t){return Vs(e,t.inConstruct,true)&&!Vs(e,t.notInConstruct,false)}function Vs(e,t,n){if(typeof t=="string"&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return  true;return  false}function Wi(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&Ws(n.stack,n.unsafe[i]))return /[ \t]/.test(r.before)?"":" ";return `\\
`}function $s(e,t){let n=String(e),r=n.indexOf(t),i=r,o=0,a=0;if(typeof t!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===i?++o>a&&(a=o):o=1,i=r+t.length,r=n.indexOf(t,i);return a}function qs(e,t){return !!(t.options.fences===false&&e.value&&!e.lang&&/[^ \r\n]/.test(e.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function Ks(e){let t=e.options.fence||"`";if(t!=="`"&&t!=="~")throw new Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function Ys(e,t,n,r){let i=Ks(n),o=e.value||"",a=i==="`"?"GraveAccent":"Tilde";if(qs(e,n)){let c=n.enter("codeIndented"),f=n.indentLines(o,zd);return c(),f}let l=n.createTracker(r),s=i.repeat(Math.max($s(o,i)+1,3)),u=n.enter("codeFenced"),p=l.move(s);if(e.lang){let c=n.enter(`codeFencedLang${a}`);p+=l.move(n.safe(e.lang,{before:p,after:" ",encode:["`"],...l.current()})),c();}if(e.lang&&e.meta){let c=n.enter(`codeFencedMeta${a}`);p+=l.move(" "),p+=l.move(n.safe(e.meta,{before:p,after:`
`,encode:["`"],...l.current()})),c();}return p+=l.move(`
`),o&&(p+=l.move(o+`
`)),p+=l.move(s),u(),p}function zd(e,t,n){return (n?"":"    ")+e}function Nt(e){let t=e.options.quote||'"';if(t!=='"'&&t!=="'")throw new Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function Xs(e,t,n,r){let i=Nt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("definition"),l=n.enter("label"),s=n.createTracker(r),u=s.move("[");return u+=s.move(n.safe(n.associationId(e),{before:u,after:"]",...s.current()})),u+=s.move("]: "),l(),!e.url||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(e.url,{before:u,after:e.title?" ":`
`,...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),u+=s.move(" "+i),u+=s.move(n.safe(e.title,{before:u,after:i,...s.current()})),u+=s.move(i),l()),a(),u}function Gs(e){let t=e.options.emphasis||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function st(e){return "&#x"+e.toString(16).toUpperCase()+";"}function Dt(e,t,n){let r=Xe(e),i=Xe(t);return r===void 0?i===void 0?n==="_"?{inside:true,outside:true}:{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:true}:r===1?i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:false}:i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:false}:{inside:false,outside:false}}$i.peek=Sd;function $i(e,t,n,r){let i=Gs(n),o=n.enter("emphasis"),a=n.createTracker(r),l=a.move(i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),u=s.charCodeAt(0),p=Dt(r.before.charCodeAt(r.before.length-1),u,i);p.inside&&(s=st(u)+s.slice(1));let c=s.charCodeAt(s.length-1),f=Dt(r.after.charCodeAt(0),c,i);f.inside&&(s=s.slice(0,-1)+st(c));let m=a.move(i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+m}function Sd(e,t,n){return n.options.emphasis||"*"}function Js(e,t){let n=false;return wt(e,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return n=true,xt}),!!((!e.depth||e.depth<3)&&mt(e)&&(t.options.setext||n))}function Qs(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),o=n.createTracker(r);if(Js(e,n)){let p=n.enter("headingSetext"),c=n.enter("phrasing"),f=n.containerPhrasing(e,{...o.current(),before:`
`,after:`
`});return c(),p(),f+`
`+(i===1?"=":"-").repeat(f.length-(Math.max(f.lastIndexOf("\r"),f.lastIndexOf(`
`))+1))}let a="#".repeat(i),l=n.enter("headingAtx"),s=n.enter("phrasing");o.move(a+" ");let u=n.containerPhrasing(e,{before:"# ",after:`
`,...o.current()});return /^[\t ]/.test(u)&&(u=st(u.charCodeAt(0))+u.slice(1)),u=u?a+" "+u:a,n.options.closeAtx&&(u+=" "+a),s(),l(),u}qi.peek=Cd;function qi(e){return e.value||""}function Cd(){return "<"}Ki.peek=Ed;function Ki(e,t,n,r){let i=Nt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("image"),l=n.enter("label"),s=n.createTracker(r),u=s.move("![");return u+=s.move(n.safe(e.alt,{before:u,after:"]",...s.current()})),u+=s.move("]("),l(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(e.url,{before:u,after:e.title?" ":")",...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),u+=s.move(" "+i),u+=s.move(n.safe(e.title,{before:u,after:i,...s.current()})),u+=s.move(i),l()),u+=s.move(")"),a(),u}function Ed(){return "!"}Yi.peek=Id;function Yi(e,t,n,r){let i=e.referenceType,o=n.enter("imageReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("!["),u=n.safe(e.alt,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let c=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!u||u!==c?s+=l.move(c+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Id(){return "!"}Xi.peek=Ad;function Xi(e,t,n){let r=e.value||"",i="`",o=-1;for(;new RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++o<n.unsafe.length;){let a=n.unsafe[o],l=n.compilePattern(a),s;if(a.atBreak)for(;s=l.exec(r);){let u=s.index;r.charCodeAt(u)===10&&r.charCodeAt(u-1)===13&&u--,r=r.slice(0,u)+" "+r.slice(s.index+1);}}return i+r+i}function Ad(){return "`"}function Gi(e,t){let n=mt(e);return !!(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(n===e.url||"mailto:"+n===e.url)&&/^[a-z][a-z+.-]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}Ji.peek=Td;function Ji(e,t,n,r){let i=Nt(n),o=i==='"'?"Quote":"Apostrophe",a=n.createTracker(r),l,s;if(Gi(e,n)){let p=n.stack;n.stack=[],l=n.enter("autolink");let c=a.move("<");return c+=a.move(n.containerPhrasing(e,{before:c,after:">",...a.current()})),c+=a.move(">"),l(),n.stack=p,c}l=n.enter("link"),s=n.enter("label");let u=a.move("[");return u+=a.move(n.containerPhrasing(e,{before:u,after:"](",...a.current()})),u+=a.move("]("),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter("destinationLiteral"),u+=a.move("<"),u+=a.move(n.safe(e.url,{before:u,after:">",...a.current()})),u+=a.move(">")):(s=n.enter("destinationRaw"),u+=a.move(n.safe(e.url,{before:u,after:e.title?" ":")",...a.current()}))),s(),e.title&&(s=n.enter(`title${o}`),u+=a.move(" "+i),u+=a.move(n.safe(e.title,{before:u,after:i,...a.current()})),u+=a.move(i),s()),u+=a.move(")"),l(),u}function Td(e,t,n){return Gi(e,n)?"<":"["}Qi.peek=Pd;function Qi(e,t,n,r){let i=e.referenceType,o=n.enter("linkReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("["),u=n.containerPhrasing(e,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let c=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!u||u!==c?s+=l.move(c+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Pd(){return "["}function Ot(e){let t=e.options.bullet||"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function Zs(e){let t=Ot(e),n=e.options.bulletOther;if(!n)return t==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw new Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function eu(e){let t=e.options.bulletOrdered||".";if(t!=="."&&t!==")")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function ur(e){let t=e.options.rule||"*";if(t!=="*"&&t!=="-"&&t!=="_")throw new Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function tu(e,t,n,r){let i=n.enter("list"),o=n.bulletCurrent,a=e.ordered?eu(n):Ot(n),l=e.ordered?a==="."?")":".":Zs(n),s=t&&n.bulletLastUsed?a===n.bulletLastUsed:false;if(!e.ordered){let p=e.children?e.children[0]:void 0;if((a==="*"||a==="-")&&p&&(!p.children||!p.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(s=true),ur(n)===a&&p){let c=-1;for(;++c<e.children.length;){let f=e.children[c];if(f&&f.type==="listItem"&&f.children&&f.children[0]&&f.children[0].type==="thematicBreak"){s=true;break}}}}s&&(a=l),n.bulletCurrent=a;let u=n.containerFlow(e,r);return n.bulletLastUsed=a,n.bulletCurrent=o,i(),u}function nu(e){let t=e.options.listItemIndent||"one";if(t!=="tab"&&t!=="one"&&t!=="mixed")throw new Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function ru(e,t,n,r){let i=nu(n),o=n.bulletCurrent||Ot(n);t&&t.type==="list"&&t.ordered&&(o=(typeof t.start=="number"&&t.start>-1?t.start:1)+(n.options.incrementListMarker===false?0:t.children.indexOf(e))+o);let a=o.length+1;(i==="tab"||i==="mixed"&&(t&&t.type==="list"&&t.spread||e.spread))&&(a=Math.ceil(a/4)*4);let l=n.createTracker(r);l.move(o+" ".repeat(a-o.length)),l.shift(a);let s=n.enter("listItem"),u=n.indentLines(n.containerFlow(e,l.current()),p);return s(),u;function p(c,f,m){return f?(m?"":" ".repeat(a))+c:(m?o:o+" ".repeat(a-o.length))+c}}function iu(e,t,n,r){let i=n.enter("paragraph"),o=n.enter("phrasing"),a=n.containerPhrasing(e,r);return o(),i(),a}var Zi=lt(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function ou(e,t,n,r){return (e.children.some(function(a){return Zi(a)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function au(e){let t=e.options.strong||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}eo.peek=Ld;function eo(e,t,n,r){let i=au(n),o=n.enter("strong"),a=n.createTracker(r),l=a.move(i+i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),u=s.charCodeAt(0),p=Dt(r.before.charCodeAt(r.before.length-1),u,i);p.inside&&(s=st(u)+s.slice(1));let c=s.charCodeAt(s.length-1),f=Dt(r.after.charCodeAt(0),c,i);f.inside&&(s=s.slice(0,-1)+st(c));let m=a.move(i+i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+m}function Ld(e,t,n){return n.options.strong||"*"}function lu(e,t,n,r){return n.safe(e.value,r)}function su(e){let t=e.options.ruleRepetition||3;if(t<3)throw new Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function uu(e,t,n){let r=(ur(n)+(n.options.ruleSpaces?" ":"")).repeat(su(n));return n.options.ruleSpaces?r.slice(0,-1):r}var cn={blockquote:Hs,break:Wi,code:Ys,definition:Xs,emphasis:$i,hardBreak:Wi,heading:Qs,html:qi,image:Ki,imageReference:Yi,inlineCode:Xi,link:Ji,linkReference:Qi,list:tu,listItem:ru,paragraph:iu,root:ou,strong:eo,text:lu,thematicBreak:uu};function no(){return {enter:{table:Md,tableData:cu,tableHeader:cu,tableRow:Nd},exit:{codeText:Dd,table:Rd,tableData:to,tableHeader:to,tableRow:to}}}function Md(e){let t=e._align;this.enter({type:"table",align:t.map(function(n){return n==="none"?null:n}),children:[]},e),this.data.inTable=true;}function Rd(e){this.exit(e),this.data.inTable=void 0;}function Nd(e){this.enter({type:"tableRow",children:[]},e);}function to(e){this.exit(e);}function cu(e){this.enter({type:"tableCell",children:[]},e);}function Dd(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,Od));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e);}function Od(e,t){return t==="|"?t:e}function ro(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,o=n?" ":"|";return {unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:true,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:true,character:":",after:"-"},{atBreak:true,character:"-",after:"[:|-]"}],handlers:{inlineCode:f,table:a,tableCell:s,tableRow:l}};function a(m,h,y,_){return u(p(m,y,_),m.align)}function l(m,h,y,_){let v=c(m,y,_),S=u([v]);return S.slice(0,S.indexOf(`
`))}function s(m,h,y,_){let v=y.enter("tableCell"),S=y.enter("phrasing"),z=y.containerPhrasing(m,{..._,before:o,after:o});return S(),v(),z}function u(m,h){return js(m,{align:h,alignDelimiters:r,padding:n,stringLength:i})}function p(m,h,y){let _=m.children,v=-1,S=[],z=h.enter("table");for(;++v<_.length;)S[v]=c(_[v],h,y);return z(),S}function c(m,h,y){let _=m.children,v=-1,S=[],z=h.enter("tableRow");for(;++v<_.length;)S[v]=s(_[v],m,h,y);return z(),S}function f(m,h,y){let _=cn.inlineCode(m,h,y);return y.stack.includes("tableCell")&&(_=_.replace(/\|/g,"\\$&")),_}}function io(){return {exit:{taskListCheckValueChecked:pu,taskListCheckValueUnchecked:pu,paragraph:Fd}}}function oo(){return {unsafe:[{atBreak:true,character:"-",after:"[:|-]"}],handlers:{listItem:Ud}}}function pu(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type==="taskListCheckValueChecked";}function Fd(e){let t=this.stack[this.stack.length-2];if(t&&t.type==="listItem"&&typeof t.checked=="boolean"){let n=this.stack[this.stack.length-1];n.type;let r=n.children[0];if(r&&r.type==="text"){let i=t.children,o=-1,a;for(;++o<i.length;){let l=i[o];if(l.type==="paragraph"){a=l;break}}a===n&&(r.value=r.value.slice(1),r.value.length===0?n.children.shift():n.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,n.position.start=Object.assign({},r.position.start)));}}this.exit(e);}function Ud(e,t,n,r){let i=e.children[0],o=typeof e.checked=="boolean"&&i&&i.type==="paragraph",a="["+(e.checked?"x":" ")+"] ",l=n.createTracker(r);o&&l.move(a);let s=cn.listItem(e,t,n,{...r,...l.current()});return o&&(s=s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,u)),s;function u(p){return p+a}}function ao(){return [Fi(),Bi(),Hi(),no(),io()]}function lo(e){return {extensions:[Ui(),ji(e),Vi(),ro(e),oo()]}}var Bd={tokenize:$d,partial:true},fu={tokenize:qd,partial:true},mu={tokenize:Kd,partial:true},du={tokenize:Yd,partial:true},jd={tokenize:Xd,partial:true},hu={name:"wwwAutolink",tokenize:Vd,previous:yu},gu={name:"protocolAutolink",tokenize:Wd,previous:vu},Ge={name:"emailAutolink",tokenize:Hd,previous:bu},He={};function uo(){return {text:He}}var _t=48;for(;_t<123;)He[_t]=Ge,_t++,_t===58?_t=65:_t===91&&(_t=97);He[43]=Ge;He[45]=Ge;He[46]=Ge;He[95]=Ge;He[72]=[Ge,gu];He[104]=[Ge,gu];He[87]=[Ge,hu];He[119]=[Ge,hu];function Hd(e,t,n){let r=this,i,o;return a;function a(c){return !so(c)||!bu.call(r,r.previous)||co(r.events)?n(c):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),l(c))}function l(c){return so(c)?(e.consume(c),l):c===64?(e.consume(c),s):n(c)}function s(c){return c===46?e.check(jd,p,u)(c):c===45||c===95||le(c)?(o=true,e.consume(c),s):p(c)}function u(c){return e.consume(c),i=true,s}function p(c){return o&&i&&fe(r.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),t(c)):n(c)}}function Vd(e,t,n){let r=this;return i;function i(a){return a!==87&&a!==119||!yu.call(r,r.previous)||co(r.events)?n(a):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check(Bd,e.attempt(fu,e.attempt(mu,o),n),n)(a))}function o(a){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),t(a)}}function Wd(e,t,n){let r=this,i="",o=false;return a;function a(c){return (c===72||c===104)&&vu.call(r,r.previous)&&!co(r.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),i+=String.fromCodePoint(c),e.consume(c),l):n(c)}function l(c){if(fe(c)&&i.length<5)return i+=String.fromCodePoint(c),e.consume(c),l;if(c===58){let f=i.toLowerCase();if(f==="http"||f==="https")return e.consume(c),s}return n(c)}function s(c){return c===47?(e.consume(c),o?u:(o=true,s)):n(c)}function u(c){return c===null||dt(c)||K(c)||Be(c)||ht(c)?n(c):e.attempt(fu,e.attempt(mu,p),n)(c)}function p(c){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),t(c)}}function $d(e,t,n){let r=0;return i;function i(a){return (a===87||a===119)&&r<3?(r++,e.consume(a),i):a===46&&r===3?(e.consume(a),o):n(a)}function o(a){return a===null?n(a):t(a)}}function qd(e,t,n){let r,i,o;return a;function a(u){return u===46||u===95?e.check(du,s,l)(u):u===null||K(u)||Be(u)||u!==45&&ht(u)?s(u):(o=true,e.consume(u),a)}function l(u){return u===95?r=true:(i=r,r=void 0),e.consume(u),a}function s(u){return i||r||!o?n(u):t(u)}}function Kd(e,t){let n=0,r=0;return i;function i(a){return a===40?(n++,e.consume(a),i):a===41&&r<n?o(a):a===33||a===34||a===38||a===39||a===41||a===42||a===44||a===46||a===58||a===59||a===60||a===63||a===93||a===95||a===126?e.check(du,t,o)(a):a===null||K(a)||Be(a)?t(a):(e.consume(a),i)}function o(a){return a===41&&r++,e.consume(a),i}}function Yd(e,t,n){return r;function r(l){return l===33||l===34||l===39||l===41||l===42||l===44||l===46||l===58||l===59||l===63||l===95||l===126?(e.consume(l),r):l===38?(e.consume(l),o):l===93?(e.consume(l),i):l===60||l===null||K(l)||Be(l)?t(l):n(l)}function i(l){return l===null||l===40||l===91||K(l)||Be(l)?t(l):r(l)}function o(l){return fe(l)?a(l):n(l)}function a(l){return l===59?(e.consume(l),r):fe(l)?(e.consume(l),a):n(l)}}function Xd(e,t,n){return r;function r(o){return e.consume(o),i}function i(o){return le(o)?n(o):t(o)}}function yu(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||K(e)}function vu(e){return !fe(e)}function bu(e){return !(e===47||so(e))}function so(e){return e===43||e===45||e===46||e===95||le(e)}function co(e){let t=e.length,n=false;for(;t--;){let r=e[t][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){n=true;break}if(r._gfmAutolinkLiteralWalkedInto){n=false;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=true),n}var Gd={tokenize:rh,partial:true};function po(){return {document:{91:{name:"gfmFootnoteDefinition",tokenize:eh,continuation:{tokenize:th},exit:nh}},text:{91:{name:"gfmFootnoteCall",tokenize:Zd},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:Jd,resolveTo:Qd}}}}function Jd(e,t,n){let r=this,i=r.events.length,o=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a;for(;i--;){let s=r.events[i][1];if(s.type==="labelImage"){a=s;break}if(s.type==="gfmFootnoteCall"||s.type==="labelLink"||s.type==="label"||s.type==="image"||s.type==="link")break}return l;function l(s){if(!a||!a._balanced)return n(s);let u=ve(r.sliceSerialize({start:a.end,end:r.now()}));return u.codePointAt(0)!==94||!o.includes(u.slice(1))?n(s):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(s),e.exit("gfmFootnoteCallLabelMarker"),t(s))}}function Qd(e,t){let n=e.length;for(;n--;)if(e[n][1].type==="labelImage"&&e[n][0]==="enter"){e[n][1];break}e[n+1][1].type="data",e[n+3][1].type="gfmFootnoteCallLabelMarker";let i={type:"gfmFootnoteCall",start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},o={type:"gfmFootnoteCallMarker",start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};o.end.column++,o.end.offset++,o.end._bufferIndex++;let a={type:"gfmFootnoteCallString",start:Object.assign({},o.end),end:Object.assign({},e[e.length-1][1].start)},l={type:"chunkString",contentType:"string",start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],["enter",i,t],e[n+3],e[n+4],["enter",o,t],["exit",o,t],["enter",a,t],["enter",l,t],["exit",l,t],["exit",a,t],e[e.length-2],e[e.length-1],["exit",i,t]];return e.splice(n,e.length-n+1,...s),e}function Zd(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o=0,a;return l;function l(c){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(c),e.exit("gfmFootnoteCallLabelMarker"),s}function s(c){return c!==94?n(c):(e.enter("gfmFootnoteCallMarker"),e.consume(c),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",u)}function u(c){if(o>999||c===93&&!a||c===null||c===91||K(c))return n(c);if(c===93){e.exit("chunkString");let f=e.exit("gfmFootnoteCallString");return i.includes(ve(r.sliceSerialize(f)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(c),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),t):n(c)}return K(c)||(a=true),o++,e.consume(c),c===92?p:u}function p(c){return c===91||c===92||c===93?(e.consume(c),o++,u):u(c)}}function eh(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o,a=0,l;return s;function s(h){return e.enter("gfmFootnoteDefinition")._container=true,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(h),e.exit("gfmFootnoteDefinitionLabelMarker"),u}function u(h){return h===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(h),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",p):n(h)}function p(h){if(a>999||h===93&&!l||h===null||h===91||K(h))return n(h);if(h===93){e.exit("chunkString");let y=e.exit("gfmFootnoteDefinitionLabelString");return o=ve(r.sliceSerialize(y)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(h),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),f}return K(h)||(l=true),a++,e.consume(h),h===92?c:p}function c(h){return h===91||h===92||h===93?(e.consume(h),a++,p):p(h)}function f(h){return h===58?(e.enter("definitionMarker"),e.consume(h),e.exit("definitionMarker"),i.includes(o)||i.push(o),N(e,m,"gfmFootnoteDefinitionWhitespace")):n(h)}function m(h){return t(h)}}function th(e,t,n){return e.check(je,t,e.attempt(Gd,t,n))}function nh(e){e.exit("gfmFootnoteDefinition");}function rh(e,t,n){let r=this;return N(e,i,"gfmFootnoteDefinitionIndent",5);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="gfmFootnoteDefinitionIndent"&&a[2].sliceSerialize(a[1],true).length===4?t(o):n(o)}}function fo(e){let n=(e||{}).singleTilde,r={name:"strikethrough",tokenize:o,resolveAll:i};return n==null&&(n=true),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function i(a,l){let s=-1;for(;++s<a.length;)if(a[s][0]==="enter"&&a[s][1].type==="strikethroughSequenceTemporary"&&a[s][1]._close){let u=s;for(;u--;)if(a[u][0]==="exit"&&a[u][1].type==="strikethroughSequenceTemporary"&&a[u][1]._open&&a[s][1].end.offset-a[s][1].start.offset===a[u][1].end.offset-a[u][1].start.offset){a[s][1].type="strikethroughSequence",a[u][1].type="strikethroughSequence";let p={type:"strikethrough",start:Object.assign({},a[u][1].start),end:Object.assign({},a[s][1].end)},c={type:"strikethroughText",start:Object.assign({},a[u][1].end),end:Object.assign({},a[s][1].start)},f=[["enter",p,l],["enter",a[u][1],l],["exit",a[u][1],l],["enter",c,l]],m=l.parser.constructs.insideSpan.null;m&&ce(f,f.length,0,ot(m,a.slice(u+1,s),l)),ce(f,f.length,0,[["exit",c,l],["enter",a[s][1],l],["exit",a[s][1],l],["exit",p,l]]),ce(a,u-1,s-u+3,f),s=u+f.length-2;break}}for(s=-1;++s<a.length;)a[s][1].type==="strikethroughSequenceTemporary"&&(a[s][1].type="data");return a}function o(a,l,s){let u=this.previous,p=this.events,c=0;return f;function f(h){return u===126&&p[p.length-1][1].type!=="characterEscape"?s(h):(a.enter("strikethroughSequenceTemporary"),m(h))}function m(h){let y=Xe(u);if(h===126)return c>1?s(h):(a.consume(h),c++,m);if(c<2&&!n)return s(h);let _=a.exit("strikethroughSequenceTemporary"),v=Xe(h);return _._open=!v||v===2&&!!y,_._close=!y||y===2&&!!v,l(h)}}}var cr=class{constructor(){this.map=[];}add(t,n,r){ih(this,t,n,r);}consume(t){if(this.map.sort(function(o,a){return o[0]-a[0]}),this.map.length===0)return;let n=this.map.length,r=[];for(;n>0;)n-=1,r.push(t.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),t.length=this.map[n][0];r.push(t.slice()),t.length=0;let i=r.pop();for(;i;){for(let o of i)t.push(o);i=r.pop();}this.map.length=0;}};function ih(e,t,n,r){let i=0;if(!(n===0&&r.length===0)){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1;}e.map.push([t,n,r]);}}function xu(e,t){let n=false,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]==="enter")i[1].type==="tableContent"&&r.push(e[t+1][1].type==="tableDelimiterMarker"?"left":"none");else if(i[1].type==="tableContent"){if(e[t-1][1].type==="tableDelimiterMarker"){let o=r.length-1;r[o]=r[o]==="left"?"center":"right";}}else if(i[1].type==="tableDelimiterRow")break}else i[0]==="enter"&&i[1].type==="tableDelimiterRow"&&(n=true);t+=1;}return r}function mo(){return {flow:{null:{name:"table",tokenize:oh,resolveAll:ah}}}}function oh(e,t,n){let r=this,i=0,o=0,a;return l;function l(x){let Z=r.events.length-1;for(;Z>-1;){let V=r.events[Z][1].type;if(V==="lineEnding"||V==="linePrefix")Z--;else break}let X=Z>-1?r.events[Z][1].type:null,L=X==="tableHead"||X==="tableRow"?w:s;return L===w&&r.parser.lazy[r.now().line]?n(x):L(x)}function s(x){return e.enter("tableHead"),e.enter("tableRow"),u(x)}function u(x){return x===124||(a=true,o+=1),p(x)}function p(x){return x===null?n(x):A(x)?o>1?(o=0,r.interrupt=true,e.exit("tableRow"),e.enter("lineEnding"),e.consume(x),e.exit("lineEnding"),m):n(x):D(x)?N(e,p,"whitespace")(x):(o+=1,a&&(a=false,i+=1),x===124?(e.enter("tableCellDivider"),e.consume(x),e.exit("tableCellDivider"),a=true,p):(e.enter("data"),c(x)))}function c(x){return x===null||x===124||K(x)?(e.exit("data"),p(x)):(e.consume(x),x===92?f:c)}function f(x){return x===92||x===124?(e.consume(x),c):c(x)}function m(x){return r.interrupt=false,r.parser.lazy[r.now().line]?n(x):(e.enter("tableDelimiterRow"),a=false,D(x)?N(e,h,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(x):h(x))}function h(x){return x===45||x===58?_(x):x===124?(a=true,e.enter("tableCellDivider"),e.consume(x),e.exit("tableCellDivider"),y):M(x)}function y(x){return D(x)?N(e,_,"whitespace")(x):_(x)}function _(x){return x===58?(o+=1,a=true,e.enter("tableDelimiterMarker"),e.consume(x),e.exit("tableDelimiterMarker"),v):x===45?(o+=1,v(x)):x===null||A(x)?P(x):M(x)}function v(x){return x===45?(e.enter("tableDelimiterFiller"),S(x)):M(x)}function S(x){return x===45?(e.consume(x),S):x===58?(a=true,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(x),e.exit("tableDelimiterMarker"),z):(e.exit("tableDelimiterFiller"),z(x))}function z(x){return D(x)?N(e,P,"whitespace")(x):P(x)}function P(x){return x===124?h(x):x===null||A(x)?!a||i!==o?M(x):(e.exit("tableDelimiterRow"),e.exit("tableHead"),t(x)):M(x)}function M(x){return n(x)}function w(x){return e.enter("tableRow"),H(x)}function H(x){return x===124?(e.enter("tableCellDivider"),e.consume(x),e.exit("tableCellDivider"),H):x===null||A(x)?(e.exit("tableRow"),t(x)):D(x)?N(e,H,"whitespace")(x):(e.enter("data"),q(x))}function q(x){return x===null||x===124||K(x)?(e.exit("data"),H(x)):(e.consume(x),x===92?W:q)}function W(x){return x===92||x===124?(e.consume(x),q):q(x)}}function ah(e,t){let n=-1,r=true,i=0,o=[0,0,0,0],a=[0,0,0,0],l=false,s=0,u,p,c,f=new cr;for(;++n<e.length;){let m=e[n],h=m[1];m[0]==="enter"?h.type==="tableHead"?(l=false,s!==0&&(wu(f,t,s,u,p),p=void 0,s=0),u={type:"table",start:Object.assign({},h.start),end:Object.assign({},h.end)},f.add(n,0,[["enter",u,t]])):h.type==="tableRow"||h.type==="tableDelimiterRow"?(r=true,c=void 0,o=[0,0,0,0],a=[0,n+1,0,0],l&&(l=false,p={type:"tableBody",start:Object.assign({},h.start),end:Object.assign({},h.end)},f.add(n,0,[["enter",p,t]])),i=h.type==="tableDelimiterRow"?2:p?3:1):i&&(h.type==="data"||h.type==="tableDelimiterMarker"||h.type==="tableDelimiterFiller")?(r=false,a[2]===0&&(o[1]!==0&&(a[0]=a[1],c=pr(f,t,o,i,void 0,c),o=[0,0,0,0]),a[2]=n)):h.type==="tableCellDivider"&&(r?r=false:(o[1]!==0&&(a[0]=a[1],c=pr(f,t,o,i,void 0,c)),o=a,a=[o[1],n,0,0])):h.type==="tableHead"?(l=true,s=n):h.type==="tableRow"||h.type==="tableDelimiterRow"?(s=n,o[1]!==0?(a[0]=a[1],c=pr(f,t,o,i,n,c)):a[1]!==0&&(c=pr(f,t,a,i,n,c)),i=0):i&&(h.type==="data"||h.type==="tableDelimiterMarker"||h.type==="tableDelimiterFiller")&&(a[3]=n);}for(s!==0&&wu(f,t,s,u,p),f.consume(t.events),n=-1;++n<t.events.length;){let m=t.events[n];m[0]==="enter"&&m[1].type==="table"&&(m[1]._align=xu(t.events,n));}return e}function pr(e,t,n,r,i,o){let a=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",l="tableContent";n[0]!==0&&(o.end=Object.assign({},Ft(t.events,n[0])),e.add(n[0],0,[["exit",o,t]]));let s=Ft(t.events,n[1]);if(o={type:a,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[["enter",o,t]]),n[2]!==0){let u=Ft(t.events,n[2]),p=Ft(t.events,n[3]),c={type:l,start:Object.assign({},u),end:Object.assign({},p)};if(e.add(n[2],0,[["enter",c,t]]),r!==2){let f=t.events[n[2]],m=t.events[n[3]];if(f[1].end=Object.assign({},m[1].end),f[1].type="chunkText",f[1].contentType="text",n[3]>n[2]+1){let h=n[2]+1,y=n[3]-n[2]-1;e.add(h,y,[]);}}e.add(n[3]+1,0,[["exit",c,t]]);}return i!==void 0&&(o.end=Object.assign({},Ft(t.events,i)),e.add(i,0,[["exit",o,t]]),o=void 0),o}function wu(e,t,n,r,i){let o=[],a=Ft(t.events,n);i&&(i.end=Object.assign({},a),o.push(["exit",i,t])),r.end=Object.assign({},a),o.push(["exit",r,t]),e.add(n+1,0,o);}function Ft(e,t){let n=e[t],r=n[0]==="enter"?"start":"end";return n[1][r]}var lh={name:"tasklistCheck",tokenize:sh};function ho(){return {text:{91:lh}}}function sh(e,t,n){let r=this;return i;function i(s){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(s):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),o)}function o(s){return K(s)?(e.enter("taskListCheckValueUnchecked"),e.consume(s),e.exit("taskListCheckValueUnchecked"),a):s===88||s===120?(e.enter("taskListCheckValueChecked"),e.consume(s),e.exit("taskListCheckValueChecked"),a):n(s)}function a(s){return s===93?(e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),l):n(s)}function l(s){return A(s)?t(s):D(s)?e.check({tokenize:uh},t,n)(s):n(s)}}function uh(e,t,n){return N(e,r,"whitespace");function r(i){return i===null?n(i):t(i)}}function ku(e){return Fn([uo(),po(),fo(e),mo(),ho()])}var ch={};function fr(e){let t=this,n=e||ch,r=t.data(),i=r.micromarkExtensions||(r.micromarkExtensions=[]),o=r.fromMarkdownExtensions||(r.fromMarkdownExtensions=[]),a=r.toMarkdownExtensions||(r.toMarkdownExtensions=[]);i.push(ku(n)),o.push(ao()),a.push(lo(n));}var ph="038833a-2026-12-26T11:06:29.723Z".split("-")[0],fh="https://chat.converzen.de",_u=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.159 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"})}),zu=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 18L18 6M6 6l12 12"})}),mh=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"})}),dh=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"})}),Ut=({custom:e,fallback:t,className:n})=>e?b("span",{className:n,dangerouslySetInnerHTML:{__html:e}}):t,hh=({title:e,subtitle:t,onClose:n,onClear:r,darkMode:i,icons:o,authControl:a,accessory:l})=>b("div",{className:`cvz-p-4 cvz-shadow-md cvz-flex cvz-justify-between cvz-items-start ${i?"cvz-bg-gradient-to-b cvz-from-gray-900 cvz-to-gray-800 cvz-text-white":"cvz-bg-gradient-to-b cvz-from-blue-600 cvz-to-blue-500 cvz-text-white"}`,children:[b("div",{className:"cvz-flex cvz-items-center cvz-gap-3",children:[b("div",{className:"cvz-relative",children:[b("div",{className:`cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-border-2 ${i?"cvz-border-gray-800":"cvz-border-blue-600"}`}),b("div",{className:"cvz-absolute cvz-top-0 cvz-left-0 cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-animate-ping cvz-opacity-75"})]}),b("div",{children:[b("h3",{className:"cvz-font-bold cvz-text-lg cvz-leading-tight",children:e}),t&&b("p",{className:`cvz-text-xs cvz-mt-0.5 ${i?"cvz-text-gray-300":"cvz-text-blue-100"}`,children:t})]})]}),b("div",{className:"cvz-flex cvz-gap-2 cvz-items-center",children:[l,a,b("button",{onClick:r,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Clear History",children:b(Ut,{custom:o?.clear,fallback:b(dh,{}),className:"cvz-w-5 cvz-h-5"})}),b("button",{onClick:n,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Close Chat",children:b(Ut,{custom:o?.close,fallback:b(zu,{}),className:"cvz-w-6 cvz-h-6"})})]})]}),gh=({content:e,enableMarkdown:t,darkMode:n})=>t?b("div",{className:"cvz-markdown-content",children:b(Pi,{remarkPlugins:[fr],components:{p:({children:r})=>b("p",{className:`cvz-mb-2 cvz-last:cvz-mb-0 ${n?"cvz-text-gray-100":""}`,children:r}),h1:({children:r})=>b("h1",{className:`cvz-text-xl cvz-font-bold cvz-mb-2 cvz-mt-4 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h2:({children:r})=>b("h2",{className:`cvz-text-lg cvz-font-bold cvz-mb-2 cvz-mt-3 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h3:({children:r})=>b("h3",{className:`cvz-text-base cvz-font-bold cvz-mb-1 cvz-mt-2 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),ul:({children:r})=>b("ul",{className:`cvz-list-disc cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),ol:({children:r})=>b("ol",{className:`cvz-list-decimal cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),li:({children:r})=>b("li",{className:"cvz-ml-2",children:r}),code:({children:r})=>b("code",{className:`cvz-px-1 cvz-py-0.5 cvz-rounded cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),pre:({children:r})=>b("pre",{className:`cvz-p-2 cvz-rounded cvz-overflow-x-auto cvz-mb-2 cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),blockquote:({children:r})=>b("blockquote",{className:`cvz-border-l-4 cvz-pl-3 cvz-italic cvz-mb-2 ${n?"cvz-border-gray-600 cvz-text-gray-300":"cvz-border-gray-300"}`,children:r}),strong:({children:r})=>b("strong",{className:"cvz-font-bold",children:r}),em:({children:r})=>b("em",{className:"cvz-italic",children:r}),a:({children:r,href:i})=>b("a",{href:i,className:`cvz-underline ${n?"cvz-text-blue-400 cvz-hover:cvz-text-blue-300":"cvz-text-blue-600 cvz-hover:cvz-text-blue-800"}`,target:"_blank",rel:"noopener noreferrer",children:r}),table:({children:r})=>b("div",{className:"cvz-overflow-x-auto cvz-mb-2",children:b("table",{className:`cvz-w-full cvz-text-sm cvz-border-collapse ${n?"cvz-text-gray-100":""}`,children:r})}),thead:({children:r})=>b("thead",{className:`${n?"cvz-bg-gray-700":"cvz-bg-gray-100"}`,children:r}),tbody:({children:r})=>b("tbody",{children:r}),tr:({children:r})=>b("tr",{className:`cvz-border-b ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:r}),th:({children:r})=>b("th",{className:`cvz-px-3 cvz-py-1.5 cvz-text-left cvz-font-semibold cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r}),td:({children:r})=>b("td",{className:`cvz-px-3 cvz-py-1.5 cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r})},children:e})}):Ue("span",null,e),yh="Anzeige",vh=({cards:e,sponsoredLabel:t,darkMode:n})=>b("div",{className:"cvz-mt-2 cvz-flex cvz-flex-col cvz-gap-2","data-cvz-cards":true,children:e.map(r=>{let i=r.sponsored!==false;return b("a",{href:r.url,target:"_blank",rel:i?"sponsored noopener noreferrer":"noopener noreferrer",className:`cvz-flex cvz-gap-3 cvz-items-center cvz-p-2 cvz-rounded-xl cvz-border cvz-no-underline cvz-transition-colors ${n?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-bg-white cvz-border-gray-200 cvz-text-gray-800 hover:cvz-bg-gray-50"}`,children:[r.imageUrl&&b("img",{src:r.imageUrl,alt:"",loading:"lazy",className:"cvz-w-12 cvz-h-12 cvz-rounded-lg cvz-object-cover cvz-flex-shrink-0"}),b("span",{className:"cvz-flex cvz-flex-col cvz-min-w-0 cvz-text-xs",children:[i&&b("span",{className:`cvz-uppercase cvz-tracking-wide cvz-font-semibold ${n?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:t||yh}),b("span",{className:"cvz-font-semibold cvz-text-sm cvz-truncate",children:r.title}),r.description&&b("span",{className:n?"cvz-text-gray-300":"cvz-text-gray-600",children:r.description}),r.merchant&&b("span",{className:n?"cvz-text-gray-400":"cvz-text-gray-500",children:r.merchant})]})]},r.url)})}),bh=({messages:e,isStreaming:t,streamingMessage:n,thinkingMessage:r,activeToolCall:i,isFinalizingRef:o,messagesEndRef:a,enableMarkdown:l,darkMode:s,icons:u,sponsoredLabel:p,interruptedLabel:c})=>{let f=_n(null),[m,h]=ye(true);return Re(()=>{let y=f.current;if(!y)return;let _=()=>{let{scrollTop:v,scrollHeight:S,clientHeight:z}=y,P=S-v-z<100;h(P);};return y.addEventListener("scroll",_),()=>y.removeEventListener("scroll",_)},[]),Re(()=>{m&&a.current&&a.current.scrollIntoView({behavior:"smooth"});},[e,n,r,i,m,a]),b("div",{ref:f,className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-4 cvz-space-y-4 ${s?"cvz-bg-gray-900 cvz-scrollbar-dark":"cvz-bg-gray-50 cvz-scrollbar-light"}`,children:[e.length===0&&!n&&b("div",{className:`cvz-flex cvz-flex-col cvz-items-center cvz-justify-center cvz-h-full cvz-space-y-2 ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:[b(Ut,{custom:u?.launcher,fallback:b(_u,{}),className:"cvz-w-6 cvz-h-6"}),b("p",{className:"cvz-text-sm",children:"Start a conversation"})]}),e.map(y=>b("div",{children:[b("div",{className:`cvz-flex ${y.role==="USER"?"cvz-justify-end":"cvz-justify-start"}`,children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-text-sm cvz-shadow-sm ${y.role==="USER"?s?"cvz-bg-blue-500 cvz-text-white cvz-rounded-br-none":"cvz-bg-blue-600 cvz-text-white cvz-rounded-br-none":s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border cvz-border-gray-700 cvz-rounded-bl-none":"cvz-bg-white cvz-text-gray-800 cvz-border cvz-border-gray-100 cvz-rounded-bl-none"}`,children:b(gh,{content:y.content,enableMarkdown:l,darkMode:s})})}),y.role==="ASSISTANT"&&y.interrupted&&b("div",{className:`cvz-mt-1 cvz-ml-1 cvz-text-[11px] cvz-italic ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,"data-cvz-interrupted":true,children:c||"Interrupted"}),y.role==="ASSISTANT"&&y.cards&&y.cards.length>0&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:"cvz-max-w-[85%] cvz-w-full",children:b(vh,{cards:y.cards,sponsoredLabel:p,darkMode:s})})})]},y.createdAt.toString())),t&&n&&!o.current&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-text-sm cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border-gray-700":"cvz-bg-white cvz-text-gray-800 cvz-border-gray-100"}`,children:n})}),t&&!n&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:i?b("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:["Calling ",i,"\u2026"]}):r?b("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:r}):b("div",{className:"cvz-flex cvz-space-x-1",children:[b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"0ms"}}),b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"150ms"}}),b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"300ms"}})]})})}),b("div",{ref:a})]})},xh=({value:e,onChange:t,onSubmit:n,isLoading:r,placeholder:i,darkMode:o,icons:a,accessory:l})=>b("form",{onSubmit:n,className:`cvz-p-4 cvz-border-t ${o?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:[b("div",{className:"cvz-flex cvz-items-center cvz-gap-2",children:[l,b("div",{className:"cvz-relative cvz-flex cvz-items-center cvz-flex-1",children:[b("input",{type:"text",value:e,onChange:s=>t(s.target.value),placeholder:i,className:`cvz-w-full cvz-border cvz-text-sm cvz-rounded-full cvz-pl-4 cvz-pr-12 cvz-py-3 cvz-focus:cvz-outline-none cvz-focus:cvz-ring-1 cvz-transition-all ${o?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100 cvz-placeholder-gray-400 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500":"cvz-bg-gray-50 cvz-border-gray-200 cvz-text-gray-900 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500"}`}),b("button",{type:"submit",disabled:!e.trim()||r,className:`cvz-absolute cvz-right-2 cvz-p-2 cvz-text-white cvz-rounded-full cvz-disabled:cvz-opacity-50 cvz-transition-colors cvz-shadow-sm ${o?"cvz-bg-blue-500 cvz-hover:cvz-bg-blue-600 cvz-disabled:cvz-hover:cvz-bg-blue-500":"cvz-bg-blue-600 cvz-hover:cvz-bg-blue-700 cvz-disabled:cvz-hover:cvz-bg-blue-600"}`,children:b(Ut,{custom:a?.send,fallback:b(mh,{}),className:"cvz-w-5 cvz-h-5"})})]})]}),b("div",{className:"cvz-text-center cvz-mt-2",children:b("p",{className:`cvz-text-[10px] ${o?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:["Powered by ConverZen",b("span",{className:o?"cvz-text-gray-600":"cvz-text-gray-300",children:[" \xB7 ",ph]})]})})]}),Su=({config:e,core:t,headerAccessory:n,inputAccessory:r,inputNotice:i,footer:o})=>{let[a,l]=ye(""),[s,u]=ye(false),p=Aa(e.endUserLabels),c=_n(null),f=async P=>{if(P?.preventDefault(),!a.trim()||t.isStreaming)return;let M=a;l(""),await t.sendMessage(M);},m=async()=>{window.confirm("Are you sure you want to clear your chat history?")&&await t.clearHistory();},h=La(e.style),y=Ma(e.style),_=Ra(e.style),v=Na(e.style,t.isOpen),S=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="bottom-left")||typeof e.style.position=="object"&&e.style.position.bottom,z=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="top-right")||typeof e.style.position=="object"&&e.style.position.right;return b("div",{className:"cvz-fixed cvz-z-[9999] cvz-font-sans",style:h,children:[b("div",{className:`
          cvz-absolute cvz-rounded-2xl cvz-shadow-2xl cvz-flex cvz-flex-col cvz-overflow-hidden
          cvz-transition-all cvz-duration-300
          ${e.darkMode?"cvz-bg-gray-800":"cvz-bg-white"}
          ${S?"cvz-bottom-20":"cvz-top-20"}
          ${z?"cvz-right-0":"cvz-left-0"}
          ${S&&z?"cvz-origin-bottom-right":S&&!z?"cvz-origin-bottom-left":!S&&z?"cvz-origin-top-right":"cvz-origin-top-left"}
          ${t.isOpen?"cvz-opacity-100 cvz-scale-100 cvz-translate-y-0":"cvz-opacity-0 cvz-scale-95 cvz-translate-y-4 cvz-pointer-events-none"}
        `,style:{...y,borderColor:_,borderWidth:"1px",borderStyle:"solid"},children:[b(hh,{title:e.headerMsg||"Support Chat",subtitle:e.subheaderMsg||"We typically reply in a few minutes",onClose:()=>t.close(),onClear:m,darkMode:e.darkMode,icons:e.icons,accessory:n,authControl:e.endUserLicensing?b("button",{onClick:()=>u(true),className:`cvz-text-xs cvz-font-medium cvz-px-2 cvz-py-1 cvz-rounded-md cvz-transition-colors cvz-whitespace-nowrap ${e.darkMode?"cvz-text-gray-200 hover:cvz-bg-gray-700/50":"cvz-text-white hover:cvz-bg-blue-600/50"}`,title:t.endUserAuth?De(p.signedInAs,{email:t.endUserAuth.email}):p.signIn,children:t.endUserAuth?p.account:p.signIn}):void 0}),b("div",{ref:P=>t.setCaptchaContainer(P),className:`cvz-flex cvz-justify-center cvz-overflow-hidden cvz-transition-all cvz-duration-200 ${t.captchaPending?"cvz-max-h-32 cvz-py-2":"cvz-max-h-0 cvz-py-0"}`}),b(bh,{messages:t.messages,isStreaming:t.isStreaming,streamingMessage:t.streamingMessage,thinkingMessage:t.thinkingMessage,activeToolCall:t.activeToolCall,isFinalizingRef:t.isFinalizingRef,messagesEndRef:c,enableMarkdown:e.enableMarkdown,darkMode:e.darkMode,icons:e.icons,sponsoredLabel:e.sponsoredLabel,interruptedLabel:e.voiceInterruptedLabel}),t.showAuthNudge&&b("div",{className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-justify-between cvz-gap-2 ${e.darkMode?"cvz-bg-amber-900/40 cvz-text-amber-200":"cvz-bg-amber-50 cvz-text-amber-800"}`,children:[b("span",{children:Ne(t.endUserAuth)?p.balanceUsedUp:p.limitReached}),b("button",{onClick:()=>u(true),className:"cvz-underline cvz-font-medium cvz-shrink-0",children:Ne(t.endUserAuth)?p.account:p.signIn})]}),i,b(xh,{value:a,onChange:l,onSubmit:f,isLoading:t.isLoading||t.isStreaming,placeholder:e.promptPlaceholder||"Type a message...",darkMode:e.darkMode,icons:e.icons,accessory:r}),o,e.endUserLicensing&&b(Pa,{open:s,onClose:()=>u(false),darkMode:e.darkMode,baseUrl:e.chatUrl||fh,labels:p,locale:e.locale,endUserAuth:t.endUserAuth,login:t.loginEndUser,onSignOut:t.deauthenticateEndUser,savePendingCheckout:P=>In(e).savePendingCheckout(P),initialEmail:ya()??void 0})]}),b("button",{onClick:()=>t.isOpen?t.close():t.open(),className:`
          cvz-flex cvz-items-center cvz-justify-center
          cvz-w-14 cvz-h-14 cvz-rounded-full cvz-shadow-lg cvz-transition-all cvz-duration-300
          ${t.isOpen?"cvz-rotate-90":"cvz-hover:cvz-scale-105"}
        `,style:{backgroundColor:v.backgroundColor},onMouseEnter:P=>{!t.isOpen&&e.style?.buttonColor?.hover&&(P.currentTarget.style.backgroundColor=e.style.buttonColor.hover);},onMouseLeave:P=>{t.isOpen||(P.currentTarget.style.backgroundColor=v.backgroundColor);},children:b("div",{className:"cvz-text-white",children:t.isOpen?b(Ut,{custom:e.icons?.close,fallback:b(zu,{}),className:"cvz-w-6 cvz-h-6"}):b(Ut,{custom:e.icons?.launcher,fallback:b(_u,{}),className:"cvz-w-6 cvz-h-6"})})})]})};var wh=({config:e})=>{let t=Ia(e);return b(Su,{config:e,core:t})},Cu=wh;var Eu=`*, ::before, ::after {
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
`;if(U){U.debounceRendering;U.debounceRendering=t=>{requestAnimationFrame(t);};}function Iu(e,t,n="cvz-widget-host"){let r=document.createElement("div");r.id=n,document.body.appendChild(r);let i=r.attachShadow({mode:"open"}),o=document.createElement("style");o.textContent=Eu,i.appendChild(o);let a=document.createElement("div");return a.id="cvz-root",i.appendChild(a),Kt(Ue(t,{config:e}),a),{hostElement:r,root:a}}var go=class{hostElement=null;root=null;buildId="038833a-2026-12-26T11:06:29.723Z";init(t){if(this.hostElement){console.warn("cvzWidget is already initialized.");return}console.log("init: Initializing cvzWidget...",this.buildId),{hostElement:this.hostElement,root:this.root}=Iu(t,Cu);}addCards(t){let n=Ea();if(!n){console.warn("addCards: cvzWidget is not initialized.");return}n.addCards(t);}hide(){if(!this.hostElement){console.warn("hide: cvzWidget is not initialized.");return}this.root&&(Kt(null,this.root),this.root=null),this.hostElement&&(this.hostElement.remove(),this.hostElement=null);}},Au=new go;typeof window<"u"&&(window.cvzWidget=Au);var zS=Au;exports.default=zS;exports.mountApp=Iu;Object.defineProperty(exports,'__esModule',{value:true});return exports;})({});