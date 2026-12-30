(function(){'use strict';var Xc=Object.create;var wr=Object.defineProperty;var Jc=Object.getOwnPropertyDescriptor;var Qc=Object.getOwnPropertyNames;var Zc=Object.getPrototypeOf,eu=Object.prototype.hasOwnProperty;var $t=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},Eo=(e,t)=>{for(var n in t)wr(e,n,{get:t[n],enumerable:true});},tu=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Qc(t))!eu.call(e,i)&&i!==n&&wr(e,i,{get:()=>t[i],enumerable:!(r=Jc(t,i))||r.enumerable});return e};var Ao=(e,t,n)=>(n=e!=null?Xc(Zc(e)):{},tu(wr(n,"default",{value:e,enumerable:true}),e));var Ia=$t((Lv,Aa)=>{"use strict";var za=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,Pu=/\n/g,Lu=/^\s*/,Mu=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,Nu=/^:\s*/,Ru=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,Du=/^[;\s]*/,Ou=/^\s+|\s+$/g,Fu=`
`,Sa="/",Ca="*",gt="",Uu="comment",Bu="declaration";function Vu(e,t){if(typeof e!="string")throw new TypeError("First argument must be a string");if(!e)return [];t=t||{};var n=1,r=1;function i(m){var y=m.match(Pu);y&&(n+=y.length);var _=m.lastIndexOf(Fu);r=~_?m.length-_:r+m.length;}function o(){var m={line:n,column:r};return function(y){return y.position=new a(m),c(),y}}function a(m){this.start=m,this.end={line:n,column:r},this.source=t.source;}a.prototype.content=e;function l(m){var y=new Error(t.source+":"+n+":"+r+": "+m);if(y.reason=m,y.filename=t.source,y.line=n,y.column=r,y.source=e,!t.silent)throw y}function s(m){var y=m.exec(e);if(y){var _=y[0];return i(_),e=e.slice(_.length),y}}function c(){s(Lu);}function p(m){var y;for(m=m||[];y=u();)y!==!1&&m.push(y);return m}function u(){var m=o();if(!(Sa!=e.charAt(0)||Ca!=e.charAt(1))){for(var y=2;gt!=e.charAt(y)&&(Ca!=e.charAt(y)||Sa!=e.charAt(y+1));)++y;if(y+=2,gt===e.charAt(y-1))return l("End of comment missing");var _=e.slice(2,y-2);return r+=2,i(_),e=e.slice(y),r+=2,m({type:Uu,comment:_})}}function f(){var m=o(),y=s(Mu);if(y){if(u(),!s(Nu))return l("property missing ':'");var _=s(Ru),b=m({type:Bu,property:Ea(y[0].replace(za,gt)),value:_?Ea(_[0].replace(za,gt)):gt});return s(Du),b}}function d(){var m=[];p(m);for(var y;y=f();)y!==!1&&(m.push(y),p(m));return m}return c(),d()}function Ea(e){return e?e.replace(Ou,gt):gt}Aa.exports=Vu;});var Ta=$t(Zt=>{"use strict";var Hu=Zt&&Zt.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(Zt,"__esModule",{value:!0});Zt.default=$u;var ju=Hu(Ia());function $u(e,t){let n=null;if(!e||typeof e!="string")return n;let r=(0,ju.default)(e),i=typeof t=="function";return r.forEach(o=>{if(o.type!=="declaration")return;let{property:a,value:l}=o;i?t(a,l,o):l&&(n=n||{},n[a]=l);}),n}});var La=$t(Fn=>{"use strict";Object.defineProperty(Fn,"__esModule",{value:!0});Fn.camelCase=void 0;var Wu=/^--[a-zA-Z0-9_-]+$/,qu=/-([a-z])/g,Ku=/^[^-]+$/,Yu=/^-(webkit|moz|ms|o|khtml)-/,Gu=/^-(ms)-/,Xu=function(e){return !e||Ku.test(e)||Wu.test(e)},Ju=function(e,t){return t.toUpperCase()},Pa=function(e,t){return "".concat(t,"-")},Qu=function(e,t){return t===void 0&&(t={}),Xu(e)?e:(e=e.toLowerCase(),t.reactCompat?e=e.replace(Gu,Pa):e=e.replace(Yu,Pa),e.replace(qu,Ju))};Fn.camelCase=Qu;});var Na=$t((qr,Ma)=>{"use strict";var Zu=qr&&qr.__importDefault||function(e){return e&&e.__esModule?e:{default:e}},ep=Zu(Ta()),tp=La();function Wr(e,t){var n={};return !e||typeof e!="string"||(0,ep.default)(e,function(r,i){r&&i&&(n[(0,tp.camelCase)(r,t)]=i);}),n}Wr.default=Wr;Ma.exports=Wr;});var bs=$t((wk,ys)=>{"use strict";var cr=Object.prototype.hasOwnProperty,vs=Object.prototype.toString,ps=Object.defineProperty,fs=Object.getOwnPropertyDescriptor,ds=function(t){return typeof Array.isArray=="function"?Array.isArray(t):vs.call(t)==="[object Array]"},ms=function(t){if(!t||vs.call(t)!=="[object Object]")return !1;var n=cr.call(t,"constructor"),r=t.constructor&&t.constructor.prototype&&cr.call(t.constructor.prototype,"isPrototypeOf");if(t.constructor&&!n&&!r)return !1;var i;for(i in t);return typeof i>"u"||cr.call(t,i)},hs=function(t,n){ps&&n.name==="__proto__"?ps(t,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):t[n.name]=n.newValue;},gs=function(t,n){if(n==="__proto__")if(cr.call(t,n)){if(fs)return fs(t,n).value}else return;return t[n]};ys.exports=function e(){var t,n,r,i,o,a,l=arguments[0],s=1,c=arguments.length,p=!1;for(typeof l=="boolean"&&(p=l,l=arguments[1]||{},s=2),(l==null||typeof l!="object"&&typeof l!="function")&&(l={});s<c;++s)if(t=arguments[s],t!=null)for(n in t)r=gs(l,n),i=gs(t,n),l!==i&&(p&&i&&(ms(i)||(o=ds(i)))?(o?(o=!1,a=r&&ds(r)?r:[]):a=r&&ms(r)?r:{},hs(l,{name:n,newValue:e(p,a,i)})):typeof i<"u"&&hs(l,{name:n,newValue:i}));return l};});var _n,H,Mo,it,Io,No,Ro,kr,yn,Wt,Do,Sr,_r,zr,xn={},wn=[],iu=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,qt=Array.isArray;function We(e,t){for(var n in t)e[n]=t[n];return e}function Cr(e){e&&e.parentNode&&e.parentNode.removeChild(e);}function Be(e,t,n){var r,i,o,a={};for(o in t)o=="key"?r=t[o]:o=="ref"?i=t[o]:a[o]=t[o];if(arguments.length>2&&(a.children=arguments.length>3?_n.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)a[o]===void 0&&(a[o]=e.defaultProps[o]);return bn(e,a,r,i,null)}function bn(e,t,n,r,i){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Mo,__i:-1,__u:0};return i==null&&H.vnode!=null&&H.vnode(o),o}function ye(e){return e.children}function De(e,t){this.props=e,this.context=t;}function ft(e,t){if(t==null)return e.__?ft(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ft(e):null}function ou(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],i=[],o=We({},t);o.__v=t.__v+1,H.vnode&&H.vnode(o),Er(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??ft(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,Vo(r,o,i),t.__e=t.__=null,o.__e!=n&&Oo(o);}}function Oo(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Oo(e)}function To(e){(!e.__d&&(e.__d=true)&&it.push(e)&&!kn.__r++||Io!=H.debounceRendering)&&((Io=H.debounceRendering)||No)(kn);}function kn(){try{for(var e,t=1;it.length;)it.length>t&&it.sort(Ro),e=it.shift(),t=it.length,ou(e);}finally{it.length=kn.__r=0;}}function Fo(e,t,n,r,i,o,a,l,s,c,p){var u,f,d,m,y,_,b=r&&r.__k||wn,z=t.length;for(s=au(n,t,b,s,z),u=0;u<z;u++)(d=n.__k[u])!=null&&(f=d.__i!=-1&&b[d.__i]||xn,d.__i=u,_=Er(e,d,f,i,o,a,l,s,c,p),m=d.__e,d.ref&&f.ref!=d.ref&&(f.ref&&Ar(f.ref,null,d),p.push(d.ref,d.__c||m,d)),y==null&&m!=null&&(y=m),4&d.__u?(s=Uo(d,s,e),f.__e&&(f.__e=null)):typeof d.type=="function"&&_!==void 0?s=_:m&&(s=m.nextSibling),d.__u&=-7);return n.__e=y,s}function au(e,t,n,r,i){var o,a,l,s,c,p=n.length,u=p,f=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=bn(null,a,null,null,null):qt(a)?a=e.__k[o]=bn(ye,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=bn(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,s=o+f,a.__=e,a.__b=e.__b+1,l=null,(c=a.__i=lu(a,n,s,u))!=-1&&(u--,(l=n[c])&&(l.__u|=2)),l==null||l.__v==null?(c==-1&&(i>p?f--:i<p&&f++),typeof a.type!="function"&&(a.__u|=4)):c!=s&&(c==s-1?f--:c==s+1?f++:(c>s?f--:f++,a.__u|=4))):e.__k[o]=null;if(u)for(o=0;o<p;o++)(l=n[o])!=null&&(2&l.__u)==0&&(l.__e==r&&(r=ft(l)),jo(l,l));return r}function Uo(e,t,n){var r,i;if(typeof e.type=="function"){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=Uo(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=ft(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Kt(e,t){return t=t||[],e==null||typeof e=="boolean"||(qt(e)?e.some(function(n){Kt(n,t);}):t.push(e)),t}function lu(e,t,n,r){var i,o,a,l=e.key,s=e.type,c=t[n],p=c!=null&&(2&c.__u)==0;if(c===null&&l==null||p&&l==c.key&&s==c.type)return n;if(r>(p?1:0)){for(i=n-1,o=n+1;i>=0||o<t.length;)if((c=t[a=i>=0?i--:o++])!=null&&(2&c.__u)==0&&l==c.key&&s==c.type)return a}return  -1}function Po(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||iu.test(t)?n:n+"px";}function vn(e,t,n,r,i){var o,a;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else {if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Po(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||Po(e.style,t,n[t]);}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Do,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[Wt]=r[Wt]:(n[Wt]=Sr,e.addEventListener(t,o?zr:_r,o)):e.removeEventListener(t,o?zr:_r,o);else {if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===false&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n));}}function Lo(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[yn]==null)t[yn]=Sr++;else if(t[yn]<n[Wt])return;return n(H.event?H.event(t):t)}}}function Er(e,t,n,r,i,o,a,l,s,c){var p,u,f,d,m,y,_,b,z,C,M,P,w,B,K,W,k=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(s=!!(32&n.__u),o=[l=t.__e=n.__e]),(p=H.__b)&&p(t);e:if(typeof k=="function"){u=a.length;try{if(z=t.props,C=k.prototype&&k.prototype.render,M=(p=k.contextType)&&r[p.__c],P=p?M?M.props.value:p.__:r,n.__c?b=(f=t.__c=n.__c).__=f.__E:(C?t.__c=f=new k(z,P):(t.__c=f=new De(z,P),f.constructor=k,f.render=cu),M&&M.sub(f),f.state||(f.state={}),f.__n=r,d=f.__d=!0,f.__h=[],f._sb=[]),C&&f.__s==null&&(f.__s=f.state),C&&k.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=We({},f.__s)),We(f.__s,k.getDerivedStateFromProps(z,f.__s))),m=f.props,y=f.state,f.__v=t,d)C&&k.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),C&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else {if(C&&k.getDerivedStateFromProps==null&&z!==m&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(z,P),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(z,f.__s,P)===!1){t.__v!=n.__v&&(f.props=z,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(X){X&&(X.__=t);}),wn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&a.push(f),l=ft(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(z,f.__s,P),C&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(m,y,_);});}if(f.context=P,f.props=z,f.__P=e,f.__e=!1,w=H.__r,B=0,C)f.state=f.__s,f.__d=!1,w&&w(t),p=f.render(f.props,f.state,f.context),wn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,w&&w(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++B<25);f.state=f.__s,f.getChildContext!=null&&(r=We(We({},r),f.getChildContext())),C&&!d&&f.getSnapshotBeforeUpdate!=null&&(_=f.getSnapshotBeforeUpdate(m,y)),K=p!=null&&p.type===ye&&p.key==null?Ho(p.props.children):p,l=Fo(e,qt(K)?K:[K],t,n,r,i,o,a,l,s,c),f.base=t.__e,t.__u&=-161,f.__h.length&&a.push(f),b&&(f.__E=f.__=null);}catch(X){if(a.length=u,t.__v=null,s||o!=null){if(X.then){for(t.__u|=s?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;o!=null&&(o[o.indexOf(l)]=null),t.__e=l;}else if(o!=null)for(W=o.length;W--;)Cr(o[W]);}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),X.then||Bo(t),H.__e(X,t,n);}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=su(n.__e,t,n,r,i,o,a,s,c);return (p=H.diffed)&&p(t),128&t.__u?void 0:l}function Bo(e){e&&(e.__c&&(e.__c.__e=true),e.__k&&e.__k.some(Bo));}function Vo(e,t,n){for(var r=0;r<n.length;r++)Ar(n[r],n[++r],n[++r]);H.__c&&H.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i);});}catch(o){H.__e(o,i.__v);}});}function Ho(e){return typeof e!="object"||e==null||e.__b>0?e:qt(e)?e.map(Ho):e.constructor!==void 0?null:We({},e)}function su(e,t,n,r,i,o,a,l,s){var c,p,u,f,d,m,y,_=n.props||xn,b=t.props,z=t.type;if(z=="svg"?i="http://www.w3.org/2000/svg":z=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(c=0;c<o.length;c++)if((d=o[c])&&"setAttribute"in d==!!z&&(z?d.localName==z:d.nodeType==3)){e=d,o[c]=null;break}}if(e==null){if(z==null)return document.createTextNode(b);e=document.createElementNS(i,z,b.is&&b),l&&(H.__m&&H.__m(t,o),l=false),o=null;}if(z==null)_===b||l&&e.data==b||(e.data=b);else {if(o=z=="textarea"&&b.defaultValue!=null?null:o&&_n.call(e.childNodes),!l&&o!=null)for(_={},c=0;c<e.attributes.length;c++)_[(d=e.attributes[c]).name]=d.value;for(c in _)d=_[c],c=="dangerouslySetInnerHTML"?u=d:c=="children"||c in b||c=="value"&&"defaultValue"in b||c=="checked"&&"defaultChecked"in b||vn(e,c,null,d,i);for(c in b)d=b[c],c=="children"?f=d:c=="dangerouslySetInnerHTML"?p=d:c=="value"?m=d:c=="checked"?y=d:l&&typeof d!="function"||_[c]===d||vn(e,c,d,_[c],i);if(p)l||u&&(p.__html==u.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(u&&(e.innerHTML=""),Fo(t.type=="template"?e.content:e,qt(f)?f:[f],t,n,r,z=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:n.__k&&ft(n,0),l,s),o!=null)for(c=o.length;c--;)Cr(o[c]);l&&z!="textarea"||(c="value",z=="progress"&&m==null?e.removeAttribute("value"):m!=null&&(m!==e[c]||z=="progress"&&!m||z=="option"&&m!=_[c])&&vn(e,c,m,_[c],i),c="checked",y!=null&&y!=e[c]&&vn(e,c,y,_[c],i));}return e}function Ar(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t));}else e.current=t;}catch(i){H.__e(i,n);}}function jo(e,t,n){var r,i;if(H.unmount&&H.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||Ar(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount();}catch(o){H.__e(o,t);}r.base=r.__P=r.__n=null;}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&jo(r[i],t,n||typeof e.type!="function");n||Cr(e.__e),e.__c=e.__=e.__e=void 0;}function cu(e,t,n){return this.constructor(e,n)}function Yt(e,t,n){var r,i,o,a;t==document&&(t=document.documentElement),H.__&&H.__(e,t),i=(r="undefined"=="function")?null:t.__k,o=[],a=[],Er(t,e=(t).__k=Be(ye,null,[e]),i||xn,xn,t.namespaceURI,i?null:t.firstChild?_n.call(t.childNodes):null,o,i?i.__e:t.firstChild,r,a),Vo(o,e,a),e.props.children=null;}_n=wn.slice,H={__e:function(e,t,n,r){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),a=i.__d),a)return i.__E=i}catch(l){e=l;}throw e}},Mo=0,De.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=We({},this.state),typeof e=="function"&&(e=e(We({},n),this.props)),e&&We(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),To(this));},De.prototype.forceUpdate=function(e){this.__v&&(this.__e=true,e&&this.__h.push(e),To(this));},De.prototype.render=ye,it=[],No=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ro=function(e,t){return e.__v.__b-t.__v.__b},kn.__r=0,kr=Math.random().toString(8),yn="__d"+kr,Wt="__a"+kr,Do=/(PointerCapture)$|Capture$/i,Sr=0,_r=Lo(false),zr=Lo(true);var $o=`*, ::before, ::after {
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
`;if(H){H.debounceRendering;H.debounceRendering=t=>{requestAnimationFrame(t);};}function Wo(e,t,n="cvz-widget-host"){let r=document.createElement("div");r.id=n,document.body.appendChild(r);let i=r.attachShadow({mode:"open"}),o=document.createElement("style");o.textContent=$o,i.appendChild(o);let a=document.createElement("div");return a.id="cvz-root",i.appendChild(a),Yt(Be(t,{config:e}),a),{hostElement:r,root:a}}var It,te,Ir,qo,Sn=0,ea=[],oe=H,Ko=oe.__b,Yo=oe.__r,Go=oe.diffed,Xo=oe.__c,Jo=oe.unmount,Qo=oe.__;function Cn(e,t){oe.__h&&oe.__h(te,e,Sn||t),Sn=0;var n=te.__H||(te.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function he(e){return Sn=1,ta(ra,e)}function ta(e,t,n){var r=Cn(It++,2);if(r.t=e,!r.__c&&(r.__=[ra(void 0,t),function(l){var s=r.__N?r.__N[0]:r.__[0],c=r.t(s,l);s!==c&&(r.__N=[c,r.__[1]],r.__c.setState({}));}],r.__c=te,!te.__f)){var i=function(l,s,c){if(!r.__c.__H)return  true;var p=false,u=r.__c.props!==l;if(r.__c.__H.__.some(function(d){if(d.__N){p=true;var m=d.__[0];d.__=d.__N,d.__N=void 0,m!==d.__[0]&&(u=true);}}),o){var f=o.call(this,l,s,c);return p?f||u:f}return !p||u};te.__f=true;var o=te.shouldComponentUpdate,a=te.componentWillUpdate;te.componentWillUpdate=function(l,s,c){if(this.__e){var p=o;o=void 0,i(l,s,c),o=p;}a&&a.call(this,l,s,c);},te.shouldComponentUpdate=i;}return r.__N||r.__}function Ce(e,t){var n=Cn(It++,3);!oe.__s&&Pr(n.__H,t)&&(n.__=e,n.u=t,te.__H.__h.push(n));}function na(e,t){var n=Cn(It++,4);!oe.__s&&Pr(n.__H,t)&&(n.__=e,n.u=t,te.__h.push(n));}function dt(e){return Sn=5,En(function(){return {current:e}},[])}function En(e,t){var n=Cn(It++,7);return Pr(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function pu(){for(var e;e=ea.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(zn),t.__h.some(Tr),t.__h=[];}catch(n){t.__h=[],oe.__e(n,e.__v);}}}oe.__b=function(e){te=null,Ko&&Ko(e);},oe.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Qo&&Qo(e,t);},oe.__r=function(e){Yo&&Yo(e),It=0;var t=(te=e.__c).__H;t&&(Ir===te?(t.__h=[],te.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})):(t.__h.some(zn),t.__h.some(Tr),t.__h=[],It=0)),Ir=te;},oe.diffed=function(e){Go&&Go(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(ea.push(t)!==1&&qo===oe.requestAnimationFrame||((qo=oe.requestAnimationFrame)||fu)(pu)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0);})),Ir=te=null;},oe.__c=function(e,t){t.some(function(n){try{n.__h.some(zn),n.__h=n.__h.filter(function(r){return !r.__||Tr(r)});}catch(r){t.some(function(i){i.__h&&(i.__h=[]);}),t=[],oe.__e(r,n.__v);}}),Xo&&Xo(e,t);},oe.unmount=function(e){Jo&&Jo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{zn(r);}catch(i){t=i;}}),n.__H=void 0,t&&oe.__e(t,n.__v));};var Zo=typeof requestAnimationFrame=="function";function fu(e){var t,n=function(){clearTimeout(r),Zo&&cancelAnimationFrame(t),setTimeout(e);},r=setTimeout(n,35);Zo&&(t=requestAnimationFrame(n));}function zn(e){var t=te,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),te=t;}function Tr(e){var t=te;e.__c=e.__(),te=t;}function Pr(e,t){return !e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function ra(e,t){return typeof t=="function"?t(e):t}var du="cvz_end_user_auth_v2",Mr="cvz_end_user_last_email",mu="cvz_end_user_pending_checkout_v2",hu="cvz_end_user_pending_login_v1";function In(e){try{return localStorage.getItem(e)}catch{return null}}function An(e,t){try{localStorage.setItem(e,t);}catch{}}function Gt(e){try{localStorage.removeItem(e);}catch{}}function Pe(e){return e?e.expiresAt-300>Date.now()/1e3:false}function Lr(e,t){if(!e)return null;try{let n=JSON.parse(e);if(n&&t(n))return n}catch{}return null}function Tn(e){let t=JSON.stringify([e.publicId??null,e.persona??null,e.historyKey??null]),n=`${du}:${t}`,r=`${hu}:${t}`,i=`${mu}:${t}`;return {authKey:n,loadAuth:()=>Lr(In(n),o=>typeof o.token=="string"&&typeof o.expiresAt=="number"&&typeof o.email=="string"),saveAuth(o){An(n,JSON.stringify(o)),An(Mr,o.email);},clearAuth:()=>Gt(n),forget(){Gt(Mr),Gt(n);},loadPendingLogin:()=>Lr(In(r),o=>typeof o.pendingId=="string"&&typeof o.email=="string"&&typeof o.startedAt=="number"&&Date.now()-o.startedAt<18e5),savePendingLogin:o=>An(r,JSON.stringify(o)),clearPendingLogin:()=>Gt(r),loadPendingCheckout:()=>Lr(In(i),o=>typeof o.pendingId=="string"&&typeof o.planId=="number"),savePendingCheckout:o=>An(i,JSON.stringify(o)),clearPendingCheckout:()=>Gt(i)}}function Pn(){return In(Mr)}function Nr(e){return e.type==="apiKey"?{"X-API-Key":e.token}:{Authorization:`Bearer ${e.token}`}}async function Xt(e){try{let t=await e.json();if(t&&typeof t=="string")return t;if(t&&typeof t.message=="string")return t.message;if(t&&typeof t.error=="string")return t.error}catch{}return `${e.status} ${e.statusText}`}async function ia(e,t,n,r,i,o){let a=await fetch(`${e}/api/chat/end_user/start_login`,{method:"POST",headers:{"Content-Type":"application/json",...Nr(t),...t.type==="apiKey"&&o?{"X-Client-Id":o}:{}},body:JSON.stringify({email:n,persona:r??void 0,language:i})});if(!a.ok)throw new Error(await Xt(a));return (await a.json()).pending_id}async function oa(e,t,n,r,i,o){let a=await fetch(`${e}/api/chat/end_user/account_link`,{method:"POST",headers:{"Content-Type":"application/json",...Nr(t),...t.type==="apiKey"&&o?{"X-Client-Id":o}:{}},body:JSON.stringify({persona:r??void 0,language:i,return_url:n})});if(!a.ok)throw Object.assign(new Error(await Xt(a)),{status:a.status});let l=await a.json();return {url:l.url,pendingId:l.pending_id??null}}function Rr(e,t,n){return new Promise(r=>{let i=new EventSource(`${e}/api/chat/end_user/wait/${encodeURIComponent(t)}`),o=l=>{clearTimeout(a),i.close(),r(l);},a=setTimeout(()=>o({status:"timed_out"}),18e5);n?.addEventListener("abort",()=>o({status:"aborted"})),i.onmessage=l=>{try{o(JSON.parse(l.data));}catch{o({status:"error"});}},i.onerror=()=>{i.readyState===EventSource.CLOSED&&o({status:"error"});};})}async function aa(e,t){let n=await fetch(`${e}/api/chat/end_user/plans`,{headers:Nr(t)});if(!n.ok)throw new Error(await Xt(n));return (await n.json()).plans}async function la(e,t){let n=await fetch(`${e}/api/chat/end_user/me`,{headers:{Authorization:`Bearer ${t}`}});if(!n.ok)throw new Error(await Xt(n));return await n.json()}async function sa(e,t,n,r,i){let o=await fetch(`${e}/api/chat/end_user/checkout`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({plan_id:n,success_url:r,cancel_url:i})});if(!o.ok)throw new Error(await Xt(o));let a=await o.json();return {checkoutUrl:a.checkout_url,pendingId:a.pending_id}}var gu={signIn:"Sign in",account:"Account",limitReached:"You've reached the free limit. Sign in to use your own token budget.",balanceUsedUp:"Your token budget is used up.",emailIntro:"Enter your email and we'll send you a login link, so you can use your own token budget.",emailPlaceholder:"you@example.com",invalidEmail:"Enter a valid email address.",sendLink:"Send login link",resendWait:"Wait {seconds}s to resend",checkEmail:"Check your email",linkSent:"We sent a login link to {email}. Open it to continue - you can leave this open.",linkExpired:"That link expired before it was opened. You can send a new one below.",loginFailed:"Something went wrong confirming your login. Please try again.",signedInAs:"Signed in as {email}",loadingBalance:"Loading your balance...",tokensLeft:"{tokens} tokens left",plan:"Plan: {plan}",renews:"Renews {date}",noBalance:"You have no tokens left. The free limit applies until your budget is topped up.",buyMore:"Buy more",buy:"Buy",redirecting:"Redirecting...",perPeriod:"{price} / period",planTokens:"{tokens} tokens",accountPage:"Top up or manage",accountPageIntro:"Sign in with your email address on the account page. It opens in a new tab.",accountPageOpened:"Continue in the tab that just opened. Once you have signed in there, you can go on here.",differentEmail:"Use a different email",signOut:"Sign out",signOutHint:"Ends the conversation on this device. Your tokens stay in your account.",back:"Back",close:"Close"};function ca(e){return {...gu,...e}}function Oe(e,t){return e.replace(/\{(\w+)\}/g,(n,r)=>r in t?String(t[r]):n)}var vu=0;function v(e,t,n,r,i,o){t||(t={});var a,l,s=t;if("ref"in s)for(l in s={},t)l=="ref"?a=t[l]:s[l]=t[l];var c={type:e,props:s,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--vu,__i:-1,__u:0,__source:i,__self:o};if(typeof e=="function"&&(a=e.defaultProps))for(l in a)s[l]===void 0&&(s[l]=a[l]);return H.vnode&&H.vnode(c),c}var yu=60*1e3;function ua(e,t,n){try{return new Intl.NumberFormat(n,{style:"currency",currency:t.toUpperCase()}).format(e/100)}catch{return `${(e/100).toFixed(2)} ${t.toUpperCase()}`}}function bu(e,t){return new Date(e*1e3).toLocaleDateString(t,{year:"numeric",month:"short",day:"numeric"})}function Ln(e){return e instanceof Error?e.message:String(e)}var pa=({open:e,onClose:t,darkMode:n,baseUrl:r,labels:i,locale:o,endUserAuth:a,login:l,onSignOut:s,openAccountPage:c,onHasTokens:p,savePendingCheckout:u,initialEmail:f})=>{let[d,m]=he("email"),[y,_]=he(""),[b,z]=he(null),[C,M]=he(0),[P,w]=he(null),[B,K]=he([]),[W,k]=he(null),[X,G]=he(Date.now()),N=a?.token;if(Ce(()=>{if(!e)return;if(z(null),!a||!N){_(f??""),m(ie=>ie==="waiting"?ie:"email");return}let O=false;_(a.email),m("status"),w(null);let ee=()=>{la(r,N).then(ie=>{O||(w(ie),ie.total_vtokens_remaining>0&&p());}).catch(ie=>!O&&z(Ln(ie)));};if(ee(),c){let ie=()=>document.visibilityState==="visible"&&ee();return document.addEventListener("visibilitychange",ie),()=>{O=true,document.removeEventListener("visibilitychange",ie);}}return aa(r,{token:N,type:"bearer"}).then(ie=>!O&&K(ie)).catch(()=>!O&&K([])),()=>{O=true;}},[e,N]),Ce(()=>{if(C<=Date.now())return;let O=setInterval(()=>G(Date.now()),1e3);return ()=>clearInterval(O)},[C]),!e)return null;let $=Math.max(0,Math.ceil((C-X)/1e3)),V=()=>{let O=y.trim();if(!O||!O.includes("@")){z(i.invalidEmail);return}Q(()=>l(O,()=>{G(Date.now()),M(Date.now()+yu),m("waiting");}));},Q=async O=>{z(null);try{let ee=await O();ee==="verified"?m("status"):ee==="timed_out"?(z(i.linkExpired),m("email")):ee!=="aborted"&&ee!=="opened"&&(z(i.loginFailed),m("email"));}catch(ee){z(Ln(ee)),m("email");}},Z=async()=>{z(null);try{await c?.(!0);}catch(O){z(Ln(O));}},ve=async O=>{if(a){z(null),k(O.id);try{let ee=window.location.href,{checkoutUrl:ie,pendingId:Qe}=await sa(r,a.token,O.id,ee,ee);u({pendingId:Qe,planId:O.id}),window.location.href=ie;}catch(ee){z(Ln(ee)),k(null);}}},se=n?"cvz-text-gray-100":"cvz-text-gray-800",h=n?"cvz-text-gray-400":"cvz-text-gray-500",fe=n?"cvz-bg-gray-800":"cvz-bg-white",_e=n?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100":"cvz-bg-white cvz-border-gray-300 cvz-text-gray-800",g="cvz-bg-blue-600 hover:cvz-bg-blue-700 cvz-text-white disabled:cvz-opacity-50 disabled:cvz-cursor-not-allowed";return v("div",{className:"cvz-absolute cvz-inset-0 cvz-z-20 cvz-flex cvz-flex-col",children:v("div",{className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-5 cvz-flex cvz-flex-col cvz-gap-4 ${fe}`,children:[v("div",{className:"cvz-flex cvz-justify-between cvz-items-start",children:[v("h3",{className:`cvz-font-bold cvz-text-lg ${se}`,children:i.account}),v("button",{onClick:t,className:`cvz-p-1 cvz-rounded-md ${n?"cvz-text-gray-400 hover:cvz-text-white":"cvz-text-gray-400 hover:cvz-text-gray-700"}`,title:i.close,children:"\u2715"})]}),b&&v("p",{className:"cvz-text-sm cvz-text-red-500",children:b}),d==="email"&&c&&v("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[v("p",{className:`cvz-text-sm ${h}`,children:i.accountPageIntro}),v("button",{onClick:()=>{Q(()=>c(!1,()=>m("waiting")));},className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.signIn})]}),d==="email"&&!c&&v("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[v("p",{className:`cvz-text-sm ${h}`,children:i.emailIntro}),v("input",{type:"email",value:y,onInput:O=>_(O.target.value),placeholder:i.emailPlaceholder,className:`cvz-border cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm ${_e}`,onKeyDown:O=>{O.key==="Enter"&&V();}}),v("button",{onClick:V,disabled:$>0,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:$>0?Oe(i.resendWait,{seconds:$}):i.sendLink})]}),d==="waiting"&&v("div",{className:"cvz-flex cvz-flex-col cvz-gap-2 cvz-items-center cvz-py-6 cvz-text-center",children:[c?v("p",{className:`cvz-text-sm ${se}`,children:i.accountPageOpened}):v(ye,{children:[v("p",{className:`cvz-text-sm ${se}`,children:i.checkEmail}),v("p",{className:`cvz-text-xs ${h}`,children:Oe(i.linkSent,{email:y.trim()})})]}),v("button",{onClick:()=>m("email"),className:`cvz-text-xs cvz-underline ${h}`,children:i.back})]}),d==="status"&&v("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[v("p",{className:`cvz-text-sm ${se}`,children:Oe(i.signedInAs,{email:a?.email??""})}),P?v("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-text-sm cvz-flex cvz-flex-col cvz-gap-1 ${n?"cvz-border-gray-600":"cvz-border-gray-200"} ${se}`,children:[v("span",{children:Oe(i.tokensLeft,{tokens:Math.floor(P.total_vtokens_remaining).toLocaleString(o)})}),P.plan_name&&v("span",{className:h,children:Oe(i.plan,{plan:P.plan_name})}),P.current_period_end&&v("span",{className:h,children:Oe(i.renews,{date:bu(P.current_period_end,o)})}),P.total_vtokens_remaining<=0&&v("span",{className:h,children:i.noBalance})]}):!b&&v("p",{className:`cvz-text-sm ${h}`,children:i.loadingBalance}),c&&v("button",{onClick:Z,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.accountPage}),B.length>0&&v("button",{onClick:()=>m("plans"),className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.buyMore}),v("button",{onClick:()=>{_(""),m("email"),z(null);},className:`cvz-text-xs cvz-underline cvz-self-start ${h}`,children:i.differentEmail}),v("div",{className:`cvz-flex cvz-flex-col cvz-gap-1 cvz-border-t cvz-pt-3 ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[v("button",{onClick:()=>{s(),t();},className:`cvz-rounded-lg cvz-border cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${n?"cvz-border-gray-600 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-border-gray-300 cvz-text-gray-800 hover:cvz-bg-gray-100"}`,children:i.signOut}),v("p",{className:`cvz-text-xs ${h}`,children:i.signOutHint})]})]}),d==="plans"&&v("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[B.map(O=>v("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-flex cvz-justify-between cvz-items-center ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[v("div",{children:[v("p",{className:`cvz-text-sm cvz-font-medium ${se}`,children:O.name}),v("p",{className:`cvz-text-xs ${h}`,children:[O.kind==="subscription"?Oe(i.perPeriod,{price:ua(O.price_cents,O.currency,o)}):ua(O.price_cents,O.currency,o)," \xB7 ",Oe(i.planTokens,{tokens:O.included_vtokens.toLocaleString(o)})]})]}),v("button",{onClick:()=>ve(O),disabled:W===O.id,className:`cvz-rounded-lg cvz-px-3 cvz-py-1.5 cvz-text-sm cvz-font-medium ${g}`,children:W===O.id?i.redirecting:i.buy})]},O.id)),a&&v("button",{onClick:()=>m("status"),className:`cvz-text-xs cvz-underline cvz-self-start ${h}`,children:i.back})]})]})})};var xu="calc(100vw - 2rem)",wu="calc(100dvh - 8rem)",fa=e=>{if(!e?.position)return {bottom:"1rem",right:"1rem"};if(typeof e.position=="string")switch(e.position){case "bottom-right":return {bottom:"1rem",right:"1rem"};case "bottom-left":return {bottom:"1rem",left:"1rem"};case "top-right":return {top:"1rem",right:"1rem"};case "top-left":return {top:"1rem",left:"1rem"};default:return {bottom:"1rem",right:"1rem"}}else {let t={};return e.position.bottom&&(t.bottom=e.position.bottom),e.position.top&&(t.top=e.position.top),e.position.left&&(t.left=e.position.left),e.position.right&&(t.right=e.position.right),t}},da=e=>{let t={maxWidth:xu,maxHeight:wu};if(!e?.dialogSize)return {width:"350px",height:"500px",...t};if(typeof e.dialogSize=="string")switch(e.dialogSize){case "small":return {width:"300px",height:"400px",...t};case "medium":return {width:"350px",height:"500px",...t};case "large":return {width:"400px",height:"600px",...t};default:return {width:"350px",height:"500px",...t}}else return {width:`${Math.max(250,e.dialogSize.width)}px`,height:`${Math.max(300,e.dialogSize.height)}px`,...t}},ma=e=>e?.frameColor||"#E5E7EB",ha=(e,t)=>{let n=e?.buttonColor;return t?{backgroundColor:n?.open||"#1F2937"}:{backgroundColor:n?.normal||"#2563EB","--hover-color":n?.hover||"#1D4ED8"}};function ga(e,t){let n={};return (e[e.length-1]===""?[...e,""]:e).join((n.padRight?" ":"")+","+(n.padLeft===false?"":" ")).trim()}var ku=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,_u=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,zu={};function Mn(e,t){return ((zu).jsx?_u:ku).test(e)}var Su=/[ \t\n\f\r]/g;function Dr(e){return typeof e=="object"?e.type==="text"?va(e.value):false:va(e)}function va(e){return e.replace(Su,"")===""}var qe=class{constructor(t,n,r){this.normal=n,this.property=t,r&&(this.space=r);}};qe.prototype.normal={};qe.prototype.property={};qe.prototype.space=void 0;function Or(e,t){let n={},r={};for(let i of e)Object.assign(n,i.property),Object.assign(r,i.normal);return new qe(n,r,t)}function Jt(e){return e.toLowerCase()}var ge=class{constructor(t,n){this.attribute=n,this.property=t;}};ge.prototype.attribute="";ge.prototype.booleanish=false;ge.prototype.boolean=false;ge.prototype.commaOrSpaceSeparated=false;ge.prototype.commaSeparated=false;ge.prototype.defined=false;ge.prototype.mustUseProperty=false;ge.prototype.number=false;ge.prototype.overloadedBoolean=false;ge.prototype.property="";ge.prototype.spaceSeparated=false;ge.prototype.space=void 0;var Qt={};Eo(Qt,{boolean:()=>j,booleanish:()=>ne,commaOrSpaceSeparated:()=>ze,commaSeparated:()=>Ke,number:()=>A,overloadedBoolean:()=>Nn,spaceSeparated:()=>J});var Cu=0,j=mt(),ne=mt(),Nn=mt(),A=mt(),J=mt(),Ke=mt(),ze=mt();function mt(){return 2**++Cu}var Fr=Object.keys(Qt),ht=class extends ge{constructor(t,n,r,i){let o=-1;if(super(t,n),ya(this,"space",i),typeof r=="number")for(;++o<Fr.length;){let a=Fr[o];ya(this,Fr[o],(r&Qt[a])===Qt[a]);}}};ht.prototype.defined=true;function ya(e,t,n){n&&(e[t]=n);}function Le(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let o=new ht(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(o.mustUseProperty=true),t[r]=o,n[Jt(r)]=r,n[Jt(o.attribute)]=r;}return new qe(t,n,e.space)}var Ur=Le({properties:{ariaActiveDescendant:null,ariaAtomic:ne,ariaAutoComplete:null,ariaBusy:ne,ariaChecked:ne,ariaColCount:A,ariaColIndex:A,ariaColSpan:A,ariaControls:J,ariaCurrent:null,ariaDescribedBy:J,ariaDetails:null,ariaDisabled:ne,ariaDropEffect:J,ariaErrorMessage:null,ariaExpanded:ne,ariaFlowTo:J,ariaGrabbed:ne,ariaHasPopup:null,ariaHidden:ne,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:J,ariaLevel:A,ariaLive:null,ariaModal:ne,ariaMultiLine:ne,ariaMultiSelectable:ne,ariaOrientation:null,ariaOwns:J,ariaPlaceholder:null,ariaPosInSet:A,ariaPressed:ne,ariaReadOnly:ne,ariaRelevant:null,ariaRequired:ne,ariaRoleDescription:J,ariaRowCount:A,ariaRowIndex:A,ariaRowSpan:A,ariaSelected:ne,ariaSetSize:A,ariaSort:null,ariaValueMax:A,ariaValueMin:A,ariaValueNow:A,ariaValueText:null,role:null},transform(e,t){return t==="role"?t:"aria-"+t.slice(4).toLowerCase()}});function Rn(e,t){return t in e?e[t]:t}function Dn(e,t){return Rn(e,t.toLowerCase())}var ba=Le({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:Ke,acceptCharset:J,accessKey:J,action:null,allow:null,allowFullScreen:j,allowPaymentRequest:j,allowUserMedia:j,alpha:j,alt:null,as:null,async:j,autoCapitalize:null,autoComplete:J,autoFocus:j,autoPlay:j,blocking:J,capture:null,charSet:null,checked:j,cite:null,className:J,closedBy:null,colorSpace:null,cols:A,colSpan:A,command:null,commandFor:null,content:null,contentEditable:ne,controls:j,controlsList:J,coords:A|Ke,crossOrigin:null,data:null,dateTime:null,decoding:null,default:j,defer:j,dir:null,dirName:null,disabled:j,download:Nn,draggable:ne,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:j,formTarget:null,headers:J,height:A,hidden:Nn,high:A,href:null,hrefLang:null,htmlFor:J,httpEquiv:J,id:null,imageSizes:null,imageSrcSet:null,inert:j,inputMode:null,integrity:null,is:null,isMap:j,itemId:null,itemProp:J,itemRef:J,itemScope:j,itemType:J,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:j,low:A,manifest:null,max:null,maxLength:A,media:null,method:null,min:null,minLength:A,multiple:j,muted:j,name:null,nonce:null,noModule:j,noValidate:j,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:j,optimum:A,pattern:null,ping:J,placeholder:null,playsInline:j,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:j,referrerPolicy:null,rel:J,required:j,reversed:j,rows:A,rowSpan:A,sandbox:J,scope:null,scoped:j,seamless:j,selected:j,shadowRootClonable:j,shadowRootCustomElementRegistry:j,shadowRootDelegatesFocus:j,shadowRootMode:null,shadowRootSerializable:j,shape:null,size:A,sizes:null,slot:null,span:A,spellCheck:ne,src:null,srcDoc:null,srcLang:null,srcSet:null,start:A,step:null,style:null,tabIndex:A,target:null,title:null,translate:null,type:null,typeMustMatch:j,useMap:null,value:ne,width:A,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:J,axis:null,background:null,bgColor:null,border:A,borderColor:null,bottomMargin:A,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:j,declare:j,event:null,face:null,frame:null,frameBorder:null,hSpace:A,leftMargin:A,link:null,longDesc:null,lowSrc:null,marginHeight:A,marginWidth:A,noResize:j,noHref:j,noShade:j,noWrap:j,object:null,profile:null,prompt:null,rev:null,rightMargin:A,rules:null,scheme:null,scrolling:ne,standby:null,summary:null,text:null,topMargin:A,valueType:null,version:null,vAlign:null,vLink:null,vSpace:A,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:j,disablePictureInPicture:j,disableRemotePlayback:j,exportParts:Ke,part:J,prefix:null,property:null,results:A,security:null,unselectable:null},space:"html",transform:Dn});var xa=Le({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:ze,accentHeight:A,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:A,amplitude:A,arabicForm:null,ascent:A,attributeName:null,attributeType:null,azimuth:A,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:A,by:null,calcMode:null,capHeight:A,className:J,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:A,diffuseConstant:A,direction:null,display:null,dur:null,divisor:A,dominantBaseline:null,download:j,dx:null,dy:null,edgeMode:null,editable:null,elevation:A,enableBackground:null,end:null,event:null,exponent:A,externalResourcesRequired:null,fill:null,fillOpacity:A,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Ke,g2:Ke,glyphName:Ke,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:A,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:A,horizOriginX:A,horizOriginY:A,id:null,ideographic:A,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:A,k:A,k1:A,k2:A,k3:A,k4:A,kernelMatrix:ze,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:A,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:A,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:A,overlineThickness:A,paintOrder:null,panose1:null,path:null,pathLength:A,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:J,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:A,pointsAtY:A,pointsAtZ:A,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:ze,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:ze,rev:ze,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:ze,requiredFeatures:ze,requiredFonts:ze,requiredFormats:ze,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:A,specularExponent:A,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:A,strikethroughThickness:A,string:null,stroke:null,strokeDashArray:ze,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:A,strokeOpacity:A,strokeWidth:null,style:null,surfaceScale:A,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:ze,tabIndex:A,tableValues:null,target:null,targetX:A,targetY:A,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:ze,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:A,underlineThickness:A,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:A,values:null,vAlphabetic:A,vMathematical:A,vectorEffect:null,vHanging:A,vIdeographic:A,version:null,vertAdvY:A,vertOriginX:A,vertOriginY:A,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:A,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Rn});var Br=Le({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,t){return "xlink:"+t.slice(5).toLowerCase()}});var Vr=Le({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Dn});var Hr=Le({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,t){return "xml:"+t.slice(3).toLowerCase()}});var jr={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"};var Eu=/[A-Z]/g,wa=/-[a-z]/g,Au=/^data[-\w.:]+$/i;function $r(e,t){let n=Jt(t),r=t,i=ge;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&Au.test(t)){if(t.charAt(4)==="-"){let o=t.slice(5).replace(wa,Tu);r="data"+o.charAt(0).toUpperCase()+o.slice(1);}else {let o=t.slice(4);if(!wa.test(o)){let a=o.replace(Eu,Iu);a.charAt(0)!=="-"&&(a="-"+a),t="data"+a;}}i=ht;}return new i(r,t)}function Iu(e){return "-"+e.toLowerCase()}function Tu(e){return e.charAt(1).toUpperCase()}var ka=Or([Ur,ba,Br,Vr,Hr],"html"),On=Or([Ur,xa,Br,Vr,Hr],"svg");function _a(e){return e.join(" ").trim()}var Fa=Ao(Na());var Un=Ra("end"),Tt=Ra("start");function Ra(e){return t;function t(n){let r=n&&n.position&&n.position[e]||{};if(typeof r.line=="number"&&r.line>0&&typeof r.column=="number"&&r.column>0)return {line:r.line,column:r.column,offset:typeof r.offset=="number"&&r.offset>-1?r.offset:void 0}}}function Kr(e){let t=Tt(e),n=Un(e);if(t&&n)return {start:t,end:n}}function ot(e){return !e||typeof e!="object"?"":"position"in e||"type"in e?Da(e.position):"start"in e||"end"in e?Da(e):"line"in e||"column"in e?Yr(e):""}function Yr(e){return Oa(e&&e.line)+":"+Oa(e&&e.column)}function Da(e){return Yr(e&&e.start)+"-"+Yr(e&&e.end)}function Oa(e){return e&&typeof e=="number"?e:1}var ae=class extends Error{constructor(t,n,r){super(),typeof n=="string"&&(r=n,n=void 0);let i="",o={},a=false;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof t=="string"?i=t:!o.cause&&t&&(a=true,i=t.message,o.cause=t),!o.ruleId&&!o.source&&typeof r=="string"){let s=r.indexOf(":");s===-1?o.ruleId=r:(o.source=r.slice(0,s),o.ruleId=r.slice(s+1));}if(!o.place&&o.ancestors&&o.ancestors){let s=o.ancestors[o.ancestors.length-1];s&&(o.place=s.position);}let l=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=i,this.line=l?l.line:void 0,this.name=ot(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=a&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0;}};ae.prototype.file="";ae.prototype.name="";ae.prototype.reason="";ae.prototype.message="";ae.prototype.stack="";ae.prototype.column=void 0;ae.prototype.line=void 0;ae.prototype.ancestors=void 0;ae.prototype.cause=void 0;ae.prototype.fatal=void 0;ae.prototype.place=void 0;ae.prototype.ruleId=void 0;ae.prototype.source=void 0;var Gr={}.hasOwnProperty,np=new Map,rp=/[A-Z]/g,ip=new Set(["table","tbody","thead","tfoot","tr"]),op=new Set(["td","th"]),Ua="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function Xr(e,t){if(!t||t.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");r=dp(n,t.jsxDEV);}else {if(typeof t.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof t.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");r=fp(n,t.jsx,t.jsxs);}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||"react",evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||false,passKeys:t.passKeys!==false,passNode:t.passNode||false,schema:t.space==="svg"?On:ka,stylePropertyNameCase:t.stylePropertyNameCase||"dom",tableCellAlignToStyle:t.tableCellAlignToStyle!==false},o=Ba(i,e,void 0);return o&&typeof o!="string"?o:i.create(e,i.Fragment,{children:o||void 0},void 0)}function Ba(e,t,n){if(t.type==="element")return ap(e,t,n);if(t.type==="mdxFlowExpression"||t.type==="mdxTextExpression")return lp(e,t);if(t.type==="mdxJsxFlowElement"||t.type==="mdxJsxTextElement")return cp(e,t,n);if(t.type==="mdxjsEsm")return sp(e,t);if(t.type==="root")return up(e,t,n);if(t.type==="text")return pp(e,t)}function ap(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()==="svg"&&r.space==="html"&&(i=On,e.schema=i),e.ancestors.push(t);let o=Ha(e,t.tagName,false),a=mp(e,t),l=Qr(e,t);return ip.has(t.tagName)&&(l=l.filter(function(s){return typeof s=="string"?!Dr(s):true})),Va(e,a,o,t),Jr(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function lp(e,t){if(t.data&&t.data.estree&&e.evaluater){let r=t.data.estree.body[0];return r.type,e.evaluater.evaluateExpression(r.expression)}en(e,t.position);}function sp(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);en(e,t.position);}function cp(e,t,n){let r=e.schema,i=r;t.name==="svg"&&r.space==="html"&&(i=On,e.schema=i),e.ancestors.push(t);let o=t.name===null?e.Fragment:Ha(e,t.name,true),a=hp(e,t),l=Qr(e,t);return Va(e,a,o,t),Jr(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function up(e,t,n){let r={};return Jr(r,Qr(e,t)),e.create(t,e.Fragment,r,n)}function pp(e,t){return t.value}function Va(e,t,n,r){typeof n!="string"&&n!==e.Fragment&&e.passNode&&(t.node=r);}function Jr(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n);}}function fp(e,t,n){return r;function r(i,o,a,l){let c=Array.isArray(a.children)?n:t;return l?c(o,a,l):c(o,a)}}function dp(e,t){return n;function n(r,i,o,a){let l=Array.isArray(o.children),s=Tt(r);return t(i,o,a,l,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function mp(e,t){let n={},r,i;for(i in t.properties)if(i!=="children"&&Gr.call(t.properties,i)){let o=gp(e,i,t.properties[i]);if(o){let[a,l]=o;e.tableCellAlignToStyle&&a==="align"&&typeof l=="string"&&op.has(t.tagName)?r=l:n[a]=l;}}if(r){let o=n.style||(n.style={});o[e.stylePropertyNameCase==="css"?"text-align":"textAlign"]=r;}return n}function hp(e,t){let n={};for(let r of t.attributes)if(r.type==="mdxJsxExpressionAttribute")if(r.data&&r.data.estree&&e.evaluater){let o=r.data.estree.body[0];o.type;let a=o.expression;a.type;let l=a.properties[0];l.type,Object.assign(n,e.evaluater.evaluateExpression(l.argument));}else en(e,t.position);else {let i=r.name,o;if(r.value&&typeof r.value=="object")if(r.value.data&&r.value.data.estree&&e.evaluater){let l=r.value.data.estree.body[0];l.type,o=e.evaluater.evaluateExpression(l.expression);}else en(e,t.position);else o=r.value===null?true:r.value;n[i]=o;}return n}function Qr(e,t){let n=[],r=-1,i=e.passKeys?new Map:np;for(;++r<t.children.length;){let o=t.children[r],a;if(e.passKeys){let s=o.type==="element"?o.tagName:o.type==="mdxJsxFlowElement"||o.type==="mdxJsxTextElement"?o.name:void 0;if(s){let c=i.get(s)||0;a=s+"-"+c,i.set(s,c+1);}}let l=Ba(e,o,a);l!==void 0&&n.push(l);}return n}function gp(e,t,n){let r=$r(e.schema,t);if(!(n==null||typeof n=="number"&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?ga(n):_a(n)),r.property==="style"){let i=typeof n=="object"?n:vp(e,String(n));return e.stylePropertyNameCase==="css"&&(i=yp(i)),["style",i]}return [e.elementAttributeNameCase==="react"&&r.space?jr[r.property]||r.property:r.attribute,n]}}function vp(e,t){try{return (0,Fa.default)(t,{reactCompat:!0})}catch(n){if(e.ignoreInvalidStyle)return {};let r=n,i=new ae("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:r,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw i.file=e.filePath||void 0,i.url=Ua+"#cannot-parse-style-attribute",i}}function Ha(e,t,n){let r;if(!n)r={type:"Literal",value:t};else if(t.includes(".")){let i=t.split("."),o=-1,a;for(;++o<i.length;){let l=Mn(i[o])?{type:"Identifier",name:i[o]}:{type:"Literal",value:i[o]};a=a?{type:"MemberExpression",object:a,property:l,computed:!!(o&&l.type==="Literal"),optional:false}:l;}r=a;}else r=Mn(t)&&!/^[a-z]/.test(t)?{type:"Identifier",name:t}:{type:"Literal",value:t};if(r.type==="Literal"){let i=r.value;return Gr.call(e.components,i)?e.components[i]:i}if(e.evaluater)return e.evaluater.evaluateExpression(r);en(e);}function en(e,t){let n=new ae("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=e.filePath||void 0,n.url=Ua+"#cannot-handle-mdx-estrees-without-createevaluater",n}function yp(e){let t={},n;for(n in e)Gr.call(e,n)&&(t[bp(n)]=e[n]);return t}function bp(e){let t=e.replace(rp,xp);return t.slice(0,3)==="ms-"&&(t="-"+t),t}function xp(e){return "-"+e.toLowerCase()}var tn={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]};function _p(e,t){for(var n in t)e[n]=t[n];return e}function ja(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return  true;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return  true;return  false}function Qa(e,t){var n=t(),r=he({t:{__:n,u:t}}),i=r[0].t,o=r[1];return na(function(){i.__=n,i.u=t,Zr(i)&&o({t:i});},[e,n,t]),Ce(function(){return Zr(i)&&o({t:i}),e(function(){Zr(i)&&o({t:i});})},[e]),n}function Zr(e){try{return !((t=e.__)===(n=e.u())&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return  true}var t,n;}function $a(e,t){this.props=e,this.context=t;}($a.prototype=new De).isPureReactComponent=true,$a.prototype.shouldComponentUpdate=function(e,t){return ja(this.props,e)||ja(this.state,t)};var Wa=H.__b;H.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Wa&&Wa(e);};var zp=H.__e;H.__e=function(e,t,n,r){if(e.then){for(var i,o=t;o=o.__;)if((i=o.__c)&&i.__c)return t.__e==null&&(t.__e=n.__e,t.__k=n.__k||[]),i.__c(e,t)}zp(e,t,n,r);};var qa=H.unmount;function Za(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c();}),e.__c.__H=null),(e=_p({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=true,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return Za(r,t,n)})),e}function el(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return el(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=true,e.__c.__P=n)),e}function ei(){this.__u=0,this.o=null,this.__b=null;}function tl(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function Bn(){this.i=null,this.l=null;}H.unmount=function(e){var t=e.__c;t&&(t.__z=true),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),qa&&qa(e);},(ei.prototype=new De).__c=function(e,t){var n=t.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var i=tl(r.__v),o=false,a=function(){o||r.__z||(o=true,n.__R=null,i?i(s):s());};n.__R=a;var l=n.__P;n.__P=null;var s=function(){if(!--r.__u){if(r.state.__a){var c=r.state.__a;r.__v.__k[0]=el(c,c.__c.__P,c.__c.__O);}var p;for(r.setState({__a:r.__b=null});p=r.o.pop();)p.__P=l,p.forceUpdate();}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(a,a);},ei.prototype.componentWillUnmount=function(){this.o=[];},ei.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=Za(this.__b,n,r.__O=r.__P);}this.__b=null;}var i=t.__a&&Be(ye,null,e.fallback);return i&&(i.__u&=-33),[Be(ye,null,t.__a?null:e.children),i]};var Ka=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2];}};(Bn.prototype=new De).__a=function(e){var t=this,n=tl(t.__v),r=t.l.get(e);return r[0]++,function(i){var o=function(){t.props.revealOrder?(r.push(i),Ka(t,e,r)):i();};n?n(o):o();}},Bn.prototype.render=function(e){this.i=null,this.l=new Map;var t=Kt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},Bn.prototype.componentDidUpdate=Bn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){Ka(e,n,t);});};var Sp=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Cp=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Ep=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,Ap=/[A-Z0-9]/g,Ip=typeof document<"u",Tp=function(e){return (typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};De.prototype.isReactComponent=true,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(De.prototype,e,{configurable:true,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:true,writable:true,value:t});}});});var Ya=H.event;H.event=function(e){return Ya&&(e=Ya(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Pp={configurable:true,get:function(){return this.class}},Ga=H.vnode;H.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,i={},o=r.indexOf("-")==-1;for(var a in n){var l=n[a];if(!(a==="value"&&"defaultValue"in n&&l==null||Ip&&a==="children"&&r==="noscript"||a==="class"||a==="className")){var s=a.toLowerCase();a==="defaultValue"&&"value"in n&&n.value==null?a="value":a==="download"&&l===true?l="":s==="translate"&&l==="no"?l=false:s[0]==="o"&&s[1]==="n"?s==="ondoubleclick"?a="ondblclick":s!=="onchange"||r!=="input"&&r!=="textarea"||Tp(n.type)?s==="onfocus"?a="onfocusin":s==="onblur"?a="onfocusout":Ep.test(a)&&(a=s):s=a="oninput":o&&Cp.test(a)?a=a.replace(Ap,"-$&").toLowerCase():l===null&&(l=void 0),s==="oninput"&&i[a=s]&&(a="oninputCapture"),i[a]=l;}}r=="select"&&(i.multiple&&Array.isArray(i.value)&&(i.value=Kt(n.children).forEach(function(c){c.props.selected=i.value.indexOf(c.props.value)!=-1;})),i.defaultValue!=null&&(i.value=Kt(n.children).forEach(function(c){c.props.selected=i.multiple?i.defaultValue.indexOf(c.props.value)!=-1:i.defaultValue==c.props.value;}))),n.class&&!n.className?(i.class=n.class,Object.defineProperty(i,"className",Pp)):n.className&&(i.class=i.className=n.className),t.props=i;})(e),e.$$typeof=Sp,Ga&&Ga(e);};var Xa=H.__r;H.__r=function(e){Xa&&Xa(e),e.__c;};var Ja=H.diffed;H.diffed=function(e){Ja&&Ja(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value);};var Lp={};function vt(e,t){let n=Lp,r=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:true,i=typeof n.includeHtml=="boolean"?n.includeHtml:true;return il(e,r,i)}function il(e,t,n){if(Mp(e)){if("value"in e)return e.type==="html"&&!n?"":e.value;if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return rl(e.children,t,n)}return Array.isArray(e)?rl(e,t,n):""}function rl(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=il(e[i],t,n);return r.join("")}function Mp(e){return !!(e&&typeof e=="object")}var ol=document.createElement("i");function Pt(e){let t="&"+e+";";ol.innerHTML=t;let n=ol.textContent;return n.charCodeAt(n.length-1)===59&&e!=="semi"||n===t?false:n}function le(e,t,n,r){let i=e.length,o=0,a;if(t<0?t=-t>i?0:i+t:t=t>i?i:t,n=n>0?n:0,r.length<1e4)a=Array.from(r),a.unshift(t,n),e.splice(...a);else for(n&&e.splice(t,n);o<r.length;)a=r.slice(o,o+1e4),a.unshift(t,0),e.splice(...a),o+=1e4,t+=1e4;}function ke(e,t){return e.length>0?(le(e,e.length,0,t),e):t}var al={}.hasOwnProperty;function Vn(e){let t={},n=-1;for(;++n<e.length;)Np(t,e[n]);return t}function Np(e,t){let n;for(n in t){let i=(al.call(e,n)?e[n]:void 0)||(e[n]={}),o=t[n],a;if(o)for(a in o){al.call(i,a)||(i[a]=[]);let l=o[a];Rp(i[a],Array.isArray(l)?l:l?[l]:[]);}}}function Rp(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add==="after"?e:r).push(t[n]);le(e,0,0,r);}function Hn(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"\uFFFD":String.fromCodePoint(n)}function xe(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var pe=at(/[A-Za-z]/),re=at(/[\dA-Za-z]/),ll=at(/[#-'*+\--9=?A-Z^-~]/);function yt(e){return e!==null&&(e<32||e===127)}var nn=at(/\d/),sl=at(/[\dA-Fa-f]/),cl=at(/[!-/:-@[-`{-~]/);function T(e){return e!==null&&e<-2}function Y(e){return e!==null&&(e<0||e===32)}function F(e){return e===-2||e===-1||e===32}var bt=at(/\p{P}|\p{S}/u),Ve=at(/\s/);function at(e){return t;function t(n){return n!==null&&n>-1&&e.test(String.fromCharCode(n))}}function Me(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let o=e.charCodeAt(n),a="";if(o===37&&re(e.charCodeAt(n+1))&&re(e.charCodeAt(n+2)))i=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(a=String.fromCharCode(o));else if(o>55295&&o<57344){let l=e.charCodeAt(n+1);o<56320&&l>56319&&l<57344?(a=String.fromCharCode(o,l),i=1):a="\uFFFD";}else a=String.fromCharCode(o);a&&(t.push(e.slice(r,n),encodeURIComponent(a)),r=n+i+1,a=""),i&&(n+=i,i=0);}return t.join("")+e.slice(r)}function D(e,t,n,r){let i=r?r-1:Number.POSITIVE_INFINITY,o=0;return a;function a(s){return F(s)?(e.enter(n),l(s)):t(s)}function l(s){return F(s)&&o++<i?(e.consume(s),l):(e.exit(n),t(s))}}var ul={tokenize:Dp};function Dp(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(l){if(l===null){e.consume(l);return}return e.enter("lineEnding"),e.consume(l),e.exit("lineEnding"),D(e,t,"linePrefix")}function i(l){return e.enter("paragraph"),o(l)}function o(l){let s=e.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=s),n=s,a(l)}function a(l){if(l===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(l);return}return T(l)?(e.consume(l),e.exit("chunkText"),o):(e.consume(l),a)}}var fl={tokenize:Op},pl={tokenize:Fp};function Op(e){let t=this,n=[],r=0,i,o,a;return l;function l(C){if(r<n.length){let M=n[r];return t.containerState=M[1],e.attempt(M[0].continuation,s,c)(C)}return c(C)}function s(C){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&z();let M=t.events.length,P=M,w;for(;P--;)if(t.events[P][0]==="exit"&&t.events[P][1].type==="chunkFlow"){w=t.events[P][1].end;break}b(r);let B=M;for(;B<t.events.length;)t.events[B][1].end={...w},B++;return le(t.events,P+1,0,t.events.slice(M)),t.events.length=B,c(C)}return l(C)}function c(C){if(r===n.length){if(!i)return f(C);if(i.currentConstruct&&i.currentConstruct.concrete)return m(C);t.interrupt=!!(i.currentConstruct&&!i._gfmTableDynamicInterruptHack);}return t.containerState={},e.check(pl,p,u)(C)}function p(C){return i&&z(),b(r),f(C)}function u(C){return t.parser.lazy[t.now().line]=r!==n.length,a=t.now().offset,m(C)}function f(C){return t.containerState={},e.attempt(pl,d,m)(C)}function d(C){return r++,n.push([t.currentConstruct,t.containerState]),f(C)}function m(C){if(C===null){i&&z(),b(0),e.consume(C);return}return i=i||t.parser.flow(t.now()),e.enter("chunkFlow",{_tokenizer:i,contentType:"flow",previous:o}),y(C)}function y(C){if(C===null){_(e.exit("chunkFlow"),true),b(0),e.consume(C);return}return T(C)?(e.consume(C),_(e.exit("chunkFlow")),r=0,t.interrupt=void 0,l):(e.consume(C),y)}function _(C,M){let P=t.sliceStream(C);if(M&&P.push(null),C.previous=o,o&&(o.next=C),o=C,i.defineSkip(C.start),i.write(P),t.parser.lazy[C.start.line]){let w=i.events.length;for(;w--;)if(i.events[w][1].start.offset<a&&(!i.events[w][1].end||i.events[w][1].end.offset>a))return;let B=t.events.length,K=B,W,k;for(;K--;)if(t.events[K][0]==="exit"&&t.events[K][1].type==="chunkFlow"){if(W){k=t.events[K][1].end;break}W=true;}for(b(r),w=B;w<t.events.length;)t.events[w][1].end={...k},w++;le(t.events,K+1,0,t.events.slice(B)),t.events.length=w;}}function b(C){let M=n.length;for(;M-- >C;){let P=n[M];t.containerState=P[1],P[0].exit.call(t,e);}n.length=C;}function z(){i.write([null]),o=void 0,i=void 0,t.containerState._closeFlow=void 0;}}function Fp(e,t,n){return D(e,e.attempt(this.parser.constructs.document,t,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function Ye(e){if(e===null||Y(e)||Ve(e))return 1;if(bt(e))return 2}function lt(e,t,n){let r=[],i=-1;for(;++i<e.length;){let o=e[i].resolveAll;o&&!r.includes(o)&&(t=o(t,n),r.push(o));}return t}var rn={name:"attention",resolveAll:Up,tokenize:Bp};function Up(e,t){let n=-1,r,i,o,a,l,s,c,p;for(;++n<e.length;)if(e[n][0]==="enter"&&e[n][1].type==="attentionSequence"&&e[n][1]._close){for(r=n;r--;)if(e[r][0]==="exit"&&e[r][1].type==="attentionSequence"&&e[r][1]._open&&t.sliceSerialize(e[r][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[r][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[r][1].end.offset-e[r][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;s=e[r][1].end.offset-e[r][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1;let u={...e[r][1].end},f={...e[n][1].start};dl(u,-s),dl(f,s),a={type:s>1?"strongSequence":"emphasisSequence",start:u,end:{...e[r][1].end}},l={type:s>1?"strongSequence":"emphasisSequence",start:{...e[n][1].start},end:f},o={type:s>1?"strongText":"emphasisText",start:{...e[r][1].end},end:{...e[n][1].start}},i={type:s>1?"strong":"emphasis",start:{...a.start},end:{...l.end}},e[r][1].end={...a.start},e[n][1].start={...l.end},c=[],e[r][1].end.offset-e[r][1].start.offset&&(c=ke(c,[["enter",e[r][1],t],["exit",e[r][1],t]])),c=ke(c,[["enter",i,t],["enter",a,t],["exit",a,t],["enter",o,t]]),c=ke(c,lt(t.parser.constructs.insideSpan.null,e.slice(r+1,n),t)),c=ke(c,[["exit",o,t],["enter",l,t],["exit",l,t],["exit",i,t]]),e[n][1].end.offset-e[n][1].start.offset?(p=2,c=ke(c,[["enter",e[n][1],t],["exit",e[n][1],t]])):p=0,le(e,r-1,n-r+3,c),n=r+c.length-p-2;break}}for(n=-1;++n<e.length;)e[n][1].type==="attentionSequence"&&(e[n][1].type="data");return e}function Bp(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=Ye(r),o;return a;function a(s){return o=s,e.enter("attentionSequence"),l(s)}function l(s){if(s===o)return e.consume(s),l;let c=e.exit("attentionSequence"),p=Ye(s),u=!p||p===2&&i||n.includes(s),f=!i||i===2&&p||n.includes(r);return c._open=!!(o===42?u:u&&(i||!f)),c._close=!!(o===42?f:f&&(p||!u)),t(s)}}function dl(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t;}var ti={name:"autolink",tokenize:Vp};function Vp(e,t,n){let r=0;return i;function i(d){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(d),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),o}function o(d){return pe(d)?(e.consume(d),a):d===64?n(d):c(d)}function a(d){return d===43||d===45||d===46||re(d)?(r=1,l(d)):c(d)}function l(d){return d===58?(e.consume(d),r=0,s):(d===43||d===45||d===46||re(d))&&r++<32?(e.consume(d),l):(r=0,c(d))}function s(d){return d===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(d),e.exit("autolinkMarker"),e.exit("autolink"),t):d===null||d===32||d===60||yt(d)?n(d):(e.consume(d),s)}function c(d){return d===64?(e.consume(d),p):ll(d)?(e.consume(d),c):n(d)}function p(d){return re(d)?u(d):n(d)}function u(d){return d===46?(e.consume(d),r=0,p):d===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(d),e.exit("autolinkMarker"),e.exit("autolink"),t):f(d)}function f(d){if((d===45||re(d))&&r++<63){let m=d===45?f:u;return e.consume(d),m}return n(d)}}var He={partial:true,tokenize:Hp};function Hp(e,t,n){return r;function r(o){return F(o)?D(e,i,"linePrefix")(o):i(o)}function i(o){return o===null||T(o)?t(o):n(o)}}var jn={continuation:{tokenize:$p},exit:Wp,name:"blockQuote",tokenize:jp};function jp(e,t,n){let r=this;return i;function i(a){if(a===62){let l=r.containerState;return l.open||(e.enter("blockQuote",{_container:true}),l.open=true),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(a),e.exit("blockQuoteMarker"),o}return n(a)}function o(a){return F(a)?(e.enter("blockQuotePrefixWhitespace"),e.consume(a),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(a))}}function $p(e,t,n){let r=this;return i;function i(a){return F(a)?D(e,o,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(a):o(a)}function o(a){return e.attempt(jn,t,n)(a)}}function Wp(e){e.exit("blockQuote");}var $n={name:"characterEscape",tokenize:qp};function qp(e,t,n){return r;function r(o){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(o),e.exit("escapeMarker"),i}function i(o){return cl(o)?(e.enter("characterEscapeValue"),e.consume(o),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):n(o)}}var Wn={name:"characterReference",tokenize:Kp};function Kp(e,t,n){let r=this,i=0,o,a;return l;function l(u){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(u),e.exit("characterReferenceMarker"),s}function s(u){return u===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(u),e.exit("characterReferenceMarkerNumeric"),c):(e.enter("characterReferenceValue"),o=31,a=re,p(u))}function c(u){return u===88||u===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(u),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),o=6,a=sl,p):(e.enter("characterReferenceValue"),o=7,a=nn,p(u))}function p(u){if(u===59&&i){let f=e.exit("characterReferenceValue");return a===re&&!Pt(r.sliceSerialize(f))?n(u):(e.enter("characterReferenceMarker"),e.consume(u),e.exit("characterReferenceMarker"),e.exit("characterReference"),t)}return a(u)&&i++<o?(e.consume(u),p):n(u)}}var ml={partial:true,tokenize:Gp},qn={concrete:true,name:"codeFenced",tokenize:Yp};function Yp(e,t,n){let r=this,i={partial:true,tokenize:P},o=0,a=0,l;return s;function s(w){return c(w)}function c(w){let B=r.events[r.events.length-1];return o=B&&B[1].type==="linePrefix"?B[2].sliceSerialize(B[1],true).length:0,l=w,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),p(w)}function p(w){return w===l?(a++,e.consume(w),p):a<3?n(w):(e.exit("codeFencedFenceSequence"),F(w)?D(e,u,"whitespace")(w):u(w))}function u(w){return w===null||T(w)?(e.exit("codeFencedFence"),r.interrupt?t(w):e.check(ml,y,M)(w)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),f(w))}function f(w){return w===null||T(w)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),u(w)):F(w)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),D(e,d,"whitespace")(w)):w===96&&w===l?n(w):(e.consume(w),f)}function d(w){return w===null||T(w)?u(w):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),m(w))}function m(w){return w===null||T(w)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),u(w)):w===96&&w===l?n(w):(e.consume(w),m)}function y(w){return e.attempt(i,M,_)(w)}function _(w){return e.enter("lineEnding"),e.consume(w),e.exit("lineEnding"),b}function b(w){return o>0&&F(w)?D(e,z,"linePrefix",o+1)(w):z(w)}function z(w){return w===null||T(w)?e.check(ml,y,M)(w):(e.enter("codeFlowValue"),C(w))}function C(w){return w===null||T(w)?(e.exit("codeFlowValue"),z(w)):(e.consume(w),C)}function M(w){return e.exit("codeFenced"),t(w)}function P(w,B,K){let W=0;return k;function k(V){return w.enter("lineEnding"),w.consume(V),w.exit("lineEnding"),X}function X(V){return w.enter("codeFencedFence"),F(V)?D(w,G,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(V):G(V)}function G(V){return V===l?(w.enter("codeFencedFenceSequence"),N(V)):K(V)}function N(V){return V===l?(W++,w.consume(V),N):W>=a?(w.exit("codeFencedFenceSequence"),F(V)?D(w,$,"whitespace")(V):$(V)):K(V)}function $(V){return V===null||T(V)?(w.exit("codeFencedFence"),B(V)):K(V)}}}function Gp(e,t,n){let r=this;return i;function i(a){return a===null?n(a):(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}var on={name:"codeIndented",tokenize:Jp},Xp={partial:true,tokenize:Qp};function Jp(e,t,n){let r=this;return i;function i(c){return e.enter("codeIndented"),D(e,o,"linePrefix",5)(c)}function o(c){let p=r.events[r.events.length-1];return p&&p[1].type==="linePrefix"&&p[2].sliceSerialize(p[1],true).length>=4?a(c):n(c)}function a(c){return c===null?s(c):T(c)?e.attempt(Xp,a,s)(c):(e.enter("codeFlowValue"),l(c))}function l(c){return c===null||T(c)?(e.exit("codeFlowValue"),a(c)):(e.consume(c),l)}function s(c){return e.exit("codeIndented"),t(c)}}function Qp(e,t,n){let r=this;return i;function i(a){return r.parser.lazy[r.now().line]?n(a):T(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),i):D(e,o,"linePrefix",5)(a)}function o(a){let l=r.events[r.events.length-1];return l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):T(a)?i(a):n(a)}}var ni={name:"codeText",previous:ef,resolve:Zp,tokenize:tf};function Zp(e){let t=e.length-4,n=3,r,i;if((e[n][1].type==="lineEnding"||e[n][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(r=n;++r<t;)if(e[r][1].type==="codeTextData"){e[n][1].type="codeTextPadding",e[t][1].type="codeTextPadding",n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!=="lineEnding"&&(i=r):(r===t||e[r][1].type==="lineEnding")&&(e[i][1].type="codeTextData",r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function ef(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function tf(e,t,n){let i=0,o,a;return l;function l(f){return e.enter("codeText"),e.enter("codeTextSequence"),s(f)}function s(f){return f===96?(e.consume(f),i++,s):(e.exit("codeTextSequence"),c(f))}function c(f){return f===null?n(f):f===32?(e.enter("space"),e.consume(f),e.exit("space"),c):f===96?(a=e.enter("codeTextSequence"),o=0,u(f)):T(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),c):(e.enter("codeTextData"),p(f))}function p(f){return f===null||f===32||f===96||T(f)?(e.exit("codeTextData"),c(f)):(e.consume(f),p)}function u(f){return f===96?(e.consume(f),o++,u):o===i?(e.exit("codeTextSequence"),e.exit("codeText"),t(f)):(a.type="codeTextData",p(f))}}var Kn=class{constructor(t){this.left=t?[...t]:[],this.right=[];}get(t){if(t<0||t>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+t+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return t<this.left.length?this.left[t]:this.right[this.right.length-t+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(t,n){let r=n??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(t,r):t>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-t+this.left.length).reverse():this.left.slice(t).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(t,n,r){let i=n||0;this.setCursor(Math.trunc(t));let o=this.right.splice(this.right.length-i,Number.POSITIVE_INFINITY);return r&&an(this.left,r),o.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(t){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(t);}pushMany(t){this.setCursor(Number.POSITIVE_INFINITY),an(this.left,t);}unshift(t){this.setCursor(0),this.right.push(t);}unshiftMany(t){this.setCursor(0),an(this.right,t.reverse());}setCursor(t){if(!(t===this.left.length||t>this.left.length&&this.right.length===0||t<0&&this.left.length===0))if(t<this.left.length){let n=this.left.splice(t,Number.POSITIVE_INFINITY);an(this.right,n.reverse());}else {let n=this.right.splice(this.left.length+this.right.length-t,Number.POSITIVE_INFINITY);an(this.left,n.reverse());}}};function an(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4;}function Yn(e){let t={},n=-1,r,i,o,a,l,s,c,p=new Kn(e);for(;++n<p.length;){for(;n in t;)n=t[n];if(r=p.get(n),n&&r[1].type==="chunkFlow"&&p.get(n-1)[1].type==="listItemPrefix"&&(s=r[1]._tokenizer.events,o=0,o<s.length&&s[o][1].type==="lineEndingBlank"&&(o+=2),o<s.length&&s[o][1].type==="content"))for(;++o<s.length&&s[o][1].type!=="content";)s[o][1].type==="chunkText"&&(s[o][1]._isInFirstContentOfListItem=true,o++);if(r[0]==="enter")r[1].contentType&&(Object.assign(t,nf(p,n)),n=t[n],c=true);else if(r[1]._container){for(o=n,i=void 0;o--;)if(a=p.get(o),a[1].type==="lineEnding"||a[1].type==="lineEndingBlank")a[0]==="enter"&&(i&&(p.get(i)[1].type="lineEndingBlank"),a[1].type="lineEnding",i=o);else if(!(a[1].type==="linePrefix"||a[1].type==="listItemIndent"))break;i&&(r[1].end={...p.get(i)[1].start},l=p.slice(i,n),l.unshift(r),p.splice(i,n-i+1,l));}}return le(e,0,Number.POSITIVE_INFINITY,p.slice(0)),!c}function nf(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,o=[],a=n._tokenizer;a||(a=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(a._contentTypeTextTrailing=true));let l=a.events,s=[],c={},p,u,f=-1,d=n,m=0,y=0,_=[y];for(;d;){for(;e.get(++i)[1]!==d;);o.push(i),d._tokenizer||(p=r.sliceStream(d),d.next||p.push(null),u&&a.defineSkip(d.start),d._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=true),a.write(p),d._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=void 0)),u=d,d=d.next;}for(d=n;++f<l.length;)l[f][0]==="exit"&&l[f-1][0]==="enter"&&l[f][1].type===l[f-1][1].type&&l[f][1].start.line!==l[f][1].end.line&&(y=f+1,_.push(y),d._tokenizer=void 0,d.previous=void 0,d=d.next);for(a.events=[],d?(d._tokenizer=void 0,d.previous=void 0):_.pop(),f=_.length;f--;){let b=l.slice(_[f],_[f+1]),z=o.pop();s.push([z,z+b.length-1]),e.splice(z,2,b);}for(s.reverse(),f=-1;++f<s.length;)c[m+s[f][0]]=m+s[f][1],m+=s[f][1]-s[f][0]-1;return c}var ri={resolve:of,tokenize:af},rf={partial:true,tokenize:lf};function of(e){return Yn(e),e}function af(e,t){let n;return r;function r(l){return e.enter("content"),n=e.enter("chunkContent",{contentType:"content"}),i(l)}function i(l){return l===null?o(l):T(l)?e.check(rf,a,o)(l):(e.consume(l),i)}function o(l){return e.exit("chunkContent"),e.exit("content"),t(l)}function a(l){return e.consume(l),e.exit("chunkContent"),n.next=e.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,i}}function lf(e,t,n){let r=this;return i;function i(a){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),D(e,o,"linePrefix")}function o(a){if(a===null||T(a))return n(a);let l=r.events[r.events.length-1];return !r.parser.constructs.disable.null.includes("codeIndented")&&l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):e.interrupt(r.parser.constructs.flow,n,t)(a)}}function Gn(e,t,n,r,i,o,a,l,s){let c=s||Number.POSITIVE_INFINITY,p=0;return u;function u(b){return b===60?(e.enter(r),e.enter(i),e.enter(o),e.consume(b),e.exit(o),f):b===null||b===32||b===41||yt(b)?n(b):(e.enter(r),e.enter(a),e.enter(l),e.enter("chunkString",{contentType:"string"}),y(b))}function f(b){return b===62?(e.enter(o),e.consume(b),e.exit(o),e.exit(i),e.exit(r),t):(e.enter(l),e.enter("chunkString",{contentType:"string"}),d(b))}function d(b){return b===62?(e.exit("chunkString"),e.exit(l),f(b)):b===null||b===60||T(b)?n(b):(e.consume(b),b===92?m:d)}function m(b){return b===60||b===62||b===92?(e.consume(b),d):d(b)}function y(b){return !p&&(b===null||b===41||Y(b))?(e.exit("chunkString"),e.exit(l),e.exit(a),e.exit(r),t(b)):p<c&&b===40?(e.consume(b),p++,y):b===41?(e.consume(b),p--,y):b===null||b===32||b===40||yt(b)?n(b):(e.consume(b),b===92?_:y)}function _(b){return b===40||b===41||b===92?(e.consume(b),y):y(b)}}function Xn(e,t,n,r,i,o){let a=this,l=0,s;return c;function c(d){return e.enter(r),e.enter(i),e.consume(d),e.exit(i),e.enter(o),p}function p(d){return l>999||d===null||d===91||d===93&&!s||d===94&&!l&&"_hiddenFootnoteSupport"in a.parser.constructs?n(d):d===93?(e.exit(o),e.enter(i),e.consume(d),e.exit(i),e.exit(r),t):T(d)?(e.enter("lineEnding"),e.consume(d),e.exit("lineEnding"),p):(e.enter("chunkString",{contentType:"string"}),u(d))}function u(d){return d===null||d===91||d===93||T(d)||l++>999?(e.exit("chunkString"),p(d)):(e.consume(d),s||(s=!F(d)),d===92?f:u)}function f(d){return d===91||d===92||d===93?(e.consume(d),l++,u):u(d)}}function Jn(e,t,n,r,i,o){let a;return l;function l(f){return f===34||f===39||f===40?(e.enter(r),e.enter(i),e.consume(f),e.exit(i),a=f===40?41:f,s):n(f)}function s(f){return f===a?(e.enter(i),e.consume(f),e.exit(i),e.exit(r),t):(e.enter(o),c(f))}function c(f){return f===a?(e.exit(o),s(a)):f===null?n(f):T(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),D(e,c,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),p(f))}function p(f){return f===a||f===null||T(f)?(e.exit("chunkString"),c(f)):(e.consume(f),f===92?u:p)}function u(f){return f===a||f===92?(e.consume(f),p):p(f)}}function xt(e,t){let n;return r;function r(i){return T(i)?(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),n=true,r):F(i)?D(e,r,n?"linePrefix":"lineSuffix")(i):t(i)}}var ii={name:"definition",tokenize:cf},sf={partial:true,tokenize:uf};function cf(e,t,n){let r=this,i;return o;function o(d){return e.enter("definition"),a(d)}function a(d){return Xn.call(r,e,l,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(d)}function l(d){return i=xe(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),d===58?(e.enter("definitionMarker"),e.consume(d),e.exit("definitionMarker"),s):n(d)}function s(d){return Y(d)?xt(e,c)(d):c(d)}function c(d){return Gn(e,p,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(d)}function p(d){return e.attempt(sf,u,u)(d)}function u(d){return F(d)?D(e,f,"whitespace")(d):f(d)}function f(d){return d===null||T(d)?(e.exit("definition"),r.parser.defined.push(i),t(d)):n(d)}}function uf(e,t,n){return r;function r(l){return Y(l)?xt(e,i)(l):n(l)}function i(l){return Jn(e,o,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(l)}function o(l){return F(l)?D(e,a,"whitespace")(l):a(l)}function a(l){return l===null||T(l)?t(l):n(l)}}var oi={name:"hardBreakEscape",tokenize:pf};function pf(e,t,n){return r;function r(o){return e.enter("hardBreakEscape"),e.consume(o),i}function i(o){return T(o)?(e.exit("hardBreakEscape"),t(o)):n(o)}}var ai={name:"headingAtx",resolve:ff,tokenize:df};function ff(e,t){let n=e.length-2,r=3,i,o;return e[r][1].type==="whitespace"&&(r+=2),n-2>r&&e[n][1].type==="whitespace"&&(n-=2),e[n][1].type==="atxHeadingSequence"&&(r===n-1||n-4>r&&e[n-2][1].type==="whitespace")&&(n-=r+1===n?2:4),n>r&&(i={type:"atxHeadingText",start:e[r][1].start,end:e[n][1].end},o={type:"chunkText",start:e[r][1].start,end:e[n][1].end,contentType:"text"},le(e,r,n-r+1,[["enter",i,t],["enter",o,t],["exit",o,t],["exit",i,t]])),e}function df(e,t,n){let r=0;return i;function i(p){return e.enter("atxHeading"),o(p)}function o(p){return e.enter("atxHeadingSequence"),a(p)}function a(p){return p===35&&r++<6?(e.consume(p),a):p===null||Y(p)?(e.exit("atxHeadingSequence"),l(p)):n(p)}function l(p){return p===35?(e.enter("atxHeadingSequence"),s(p)):p===null||T(p)?(e.exit("atxHeading"),t(p)):F(p)?D(e,l,"whitespace")(p):(e.enter("atxHeadingText"),c(p))}function s(p){return p===35?(e.consume(p),s):(e.exit("atxHeadingSequence"),l(p))}function c(p){return p===null||p===35||Y(p)?(e.exit("atxHeadingText"),l(p)):(e.consume(p),c)}}var hl=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],li=["pre","script","style","textarea"];var si={concrete:true,name:"htmlFlow",resolveTo:gf,tokenize:vf},mf={partial:true,tokenize:bf},hf={partial:true,tokenize:yf};function gf(e){let t=e.length;for(;t--&&!(e[t][0]==="enter"&&e[t][1].type==="htmlFlow"););return t>1&&e[t-2][1].type==="linePrefix"&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function vf(e,t,n){let r=this,i,o,a,l,s;return c;function c(g){return p(g)}function p(g){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(g),u}function u(g){return g===33?(e.consume(g),f):g===47?(e.consume(g),o=true,y):g===63?(e.consume(g),i=3,r.interrupt?t:h):pe(g)?(e.consume(g),a=String.fromCharCode(g),_):n(g)}function f(g){return g===45?(e.consume(g),i=2,d):g===91?(e.consume(g),i=5,l=0,m):pe(g)?(e.consume(g),i=4,r.interrupt?t:h):n(g)}function d(g){return g===45?(e.consume(g),r.interrupt?t:h):n(g)}function m(g){let O="CDATA[";return g===O.charCodeAt(l++)?(e.consume(g),l===O.length?r.interrupt?t:G:m):n(g)}function y(g){return pe(g)?(e.consume(g),a=String.fromCharCode(g),_):n(g)}function _(g){if(g===null||g===47||g===62||Y(g)){let O=g===47,ee=a.toLowerCase();return !O&&!o&&li.includes(ee)?(i=1,r.interrupt?t(g):G(g)):hl.includes(a.toLowerCase())?(i=6,O?(e.consume(g),b):r.interrupt?t(g):G(g)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(g):o?z(g):C(g))}return g===45||re(g)?(e.consume(g),a+=String.fromCharCode(g),_):n(g)}function b(g){return g===62?(e.consume(g),r.interrupt?t:G):n(g)}function z(g){return F(g)?(e.consume(g),z):k(g)}function C(g){return g===47?(e.consume(g),k):g===58||g===95||pe(g)?(e.consume(g),M):F(g)?(e.consume(g),C):k(g)}function M(g){return g===45||g===46||g===58||g===95||re(g)?(e.consume(g),M):P(g)}function P(g){return g===61?(e.consume(g),w):F(g)?(e.consume(g),P):C(g)}function w(g){return g===null||g===60||g===61||g===62||g===96?n(g):g===34||g===39?(e.consume(g),s=g,B):F(g)?(e.consume(g),w):K(g)}function B(g){return g===s?(e.consume(g),s=null,W):g===null||T(g)?n(g):(e.consume(g),B)}function K(g){return g===null||g===34||g===39||g===47||g===60||g===61||g===62||g===96||Y(g)?P(g):(e.consume(g),K)}function W(g){return g===47||g===62||F(g)?C(g):n(g)}function k(g){return g===62?(e.consume(g),X):n(g)}function X(g){return g===null||T(g)?G(g):F(g)?(e.consume(g),X):n(g)}function G(g){return g===45&&i===2?(e.consume(g),Q):g===60&&i===1?(e.consume(g),Z):g===62&&i===4?(e.consume(g),fe):g===63&&i===3?(e.consume(g),h):g===93&&i===5?(e.consume(g),se):T(g)&&(i===6||i===7)?(e.exit("htmlFlowData"),e.check(mf,_e,N)(g)):g===null||T(g)?(e.exit("htmlFlowData"),N(g)):(e.consume(g),G)}function N(g){return e.check(hf,$,_e)(g)}function $(g){return e.enter("lineEnding"),e.consume(g),e.exit("lineEnding"),V}function V(g){return g===null||T(g)?N(g):(e.enter("htmlFlowData"),G(g))}function Q(g){return g===45?(e.consume(g),h):G(g)}function Z(g){return g===47?(e.consume(g),a="",ve):G(g)}function ve(g){if(g===62){let O=a.toLowerCase();return li.includes(O)?(e.consume(g),fe):G(g)}return pe(g)&&a.length<8?(e.consume(g),a+=String.fromCharCode(g),ve):G(g)}function se(g){return g===93?(e.consume(g),h):G(g)}function h(g){return g===62?(e.consume(g),fe):g===45&&i===2?(e.consume(g),h):G(g)}function fe(g){return g===null||T(g)?(e.exit("htmlFlowData"),_e(g)):(e.consume(g),fe)}function _e(g){return e.exit("htmlFlow"),t(g)}}function yf(e,t,n){let r=this;return i;function i(a){return T(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o):n(a)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}function bf(e,t,n){return r;function r(i){return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),e.attempt(He,t,n)}}var ci={name:"htmlText",tokenize:xf};function xf(e,t,n){let r=this,i,o,a;return l;function l(h){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(h),s}function s(h){return h===33?(e.consume(h),c):h===47?(e.consume(h),P):h===63?(e.consume(h),C):pe(h)?(e.consume(h),K):n(h)}function c(h){return h===45?(e.consume(h),p):h===91?(e.consume(h),o=0,m):pe(h)?(e.consume(h),z):n(h)}function p(h){return h===45?(e.consume(h),d):n(h)}function u(h){return h===null?n(h):h===45?(e.consume(h),f):T(h)?(a=u,Z(h)):(e.consume(h),u)}function f(h){return h===45?(e.consume(h),d):u(h)}function d(h){return h===62?Q(h):h===45?f(h):u(h)}function m(h){let fe="CDATA[";return h===fe.charCodeAt(o++)?(e.consume(h),o===fe.length?y:m):n(h)}function y(h){return h===null?n(h):h===93?(e.consume(h),_):T(h)?(a=y,Z(h)):(e.consume(h),y)}function _(h){return h===93?(e.consume(h),b):y(h)}function b(h){return h===62?Q(h):h===93?(e.consume(h),b):y(h)}function z(h){return h===null||h===62?Q(h):T(h)?(a=z,Z(h)):(e.consume(h),z)}function C(h){return h===null?n(h):h===63?(e.consume(h),M):T(h)?(a=C,Z(h)):(e.consume(h),C)}function M(h){return h===62?Q(h):C(h)}function P(h){return pe(h)?(e.consume(h),w):n(h)}function w(h){return h===45||re(h)?(e.consume(h),w):B(h)}function B(h){return T(h)?(a=B,Z(h)):F(h)?(e.consume(h),B):Q(h)}function K(h){return h===45||re(h)?(e.consume(h),K):h===47||h===62||Y(h)?W(h):n(h)}function W(h){return h===47?(e.consume(h),Q):h===58||h===95||pe(h)?(e.consume(h),k):T(h)?(a=W,Z(h)):F(h)?(e.consume(h),W):Q(h)}function k(h){return h===45||h===46||h===58||h===95||re(h)?(e.consume(h),k):X(h)}function X(h){return h===61?(e.consume(h),G):T(h)?(a=X,Z(h)):F(h)?(e.consume(h),X):W(h)}function G(h){return h===null||h===60||h===61||h===62||h===96?n(h):h===34||h===39?(e.consume(h),i=h,N):T(h)?(a=G,Z(h)):F(h)?(e.consume(h),G):(e.consume(h),$)}function N(h){return h===i?(e.consume(h),i=void 0,V):h===null?n(h):T(h)?(a=N,Z(h)):(e.consume(h),N)}function $(h){return h===null||h===34||h===39||h===60||h===61||h===96?n(h):h===47||h===62||Y(h)?W(h):(e.consume(h),$)}function V(h){return h===47||h===62||Y(h)?W(h):n(h)}function Q(h){return h===62?(e.consume(h),e.exit("htmlTextData"),e.exit("htmlText"),t):n(h)}function Z(h){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(h),e.exit("lineEnding"),ve}function ve(h){return F(h)?D(e,se,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(h):se(h)}function se(h){return e.enter("htmlTextData"),a(h)}}var wt={name:"labelEnd",resolveAll:zf,resolveTo:Sf,tokenize:Cf},wf={tokenize:Ef},kf={tokenize:Af},_f={tokenize:If};function zf(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){let i=r.type==="labelImage"?4:2;r.type="data",t+=i;}}return e.length!==n.length&&le(e,0,e.length,n),e}function Sf(e,t){let n=e.length,r=0,i,o,a,l;for(;n--;)if(i=e[n][1],o){if(i.type==="link"||i.type==="labelLink"&&i._inactive)break;e[n][0]==="enter"&&i.type==="labelLink"&&(i._inactive=true);}else if(a){if(e[n][0]==="enter"&&(i.type==="labelImage"||i.type==="labelLink")&&!i._balanced&&(o=n,i.type!=="labelLink")){r=2;break}}else i.type==="labelEnd"&&(a=n);let s={type:e[o][1].type==="labelLink"?"link":"image",start:{...e[o][1].start},end:{...e[e.length-1][1].end}},c={type:"label",start:{...e[o][1].start},end:{...e[a][1].end}},p={type:"labelText",start:{...e[o+r+2][1].end},end:{...e[a-2][1].start}};return l=[["enter",s,t],["enter",c,t]],l=ke(l,e.slice(o+1,o+r+3)),l=ke(l,[["enter",p,t]]),l=ke(l,lt(t.parser.constructs.insideSpan.null,e.slice(o+r+4,a-3),t)),l=ke(l,[["exit",p,t],e[a-2],e[a-1],["exit",c,t]]),l=ke(l,e.slice(a+1)),l=ke(l,[["exit",s,t]]),le(e,o,e.length,l),e}function Cf(e,t,n){let r=this,i=r.events.length,o,a;for(;i--;)if((r.events[i][1].type==="labelImage"||r.events[i][1].type==="labelLink")&&!r.events[i][1]._balanced){o=r.events[i][1];break}return l;function l(f){return o?o._inactive?u(f):(a=r.parser.defined.includes(xe(r.sliceSerialize({start:o.end,end:r.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(f),e.exit("labelMarker"),e.exit("labelEnd"),s):n(f)}function s(f){return f===40?e.attempt(wf,p,a?p:u)(f):f===91?e.attempt(kf,p,a?c:u)(f):a?p(f):u(f)}function c(f){return e.attempt(_f,p,u)(f)}function p(f){return t(f)}function u(f){return o._balanced=true,n(f)}}function Ef(e,t,n){return r;function r(u){return e.enter("resource"),e.enter("resourceMarker"),e.consume(u),e.exit("resourceMarker"),i}function i(u){return Y(u)?xt(e,o)(u):o(u)}function o(u){return u===41?p(u):Gn(e,a,l,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(u)}function a(u){return Y(u)?xt(e,s)(u):p(u)}function l(u){return n(u)}function s(u){return u===34||u===39||u===40?Jn(e,c,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(u):p(u)}function c(u){return Y(u)?xt(e,p)(u):p(u)}function p(u){return u===41?(e.enter("resourceMarker"),e.consume(u),e.exit("resourceMarker"),e.exit("resource"),t):n(u)}}function Af(e,t,n){let r=this;return i;function i(l){return Xn.call(r,e,o,a,"reference","referenceMarker","referenceString")(l)}function o(l){return r.parser.defined.includes(xe(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(l):n(l)}function a(l){return n(l)}}function If(e,t,n){return r;function r(o){return e.enter("reference"),e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),i}function i(o){return o===93?(e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),e.exit("reference"),t):n(o)}}var ui={name:"labelStartImage",resolveAll:wt.resolveAll,tokenize:Tf};function Tf(e,t,n){let r=this;return i;function i(l){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(l),e.exit("labelImageMarker"),o}function o(l){return l===91?(e.enter("labelMarker"),e.consume(l),e.exit("labelMarker"),e.exit("labelImage"),a):n(l)}function a(l){return l===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(l):t(l)}}var pi={name:"labelStartLink",resolveAll:wt.resolveAll,tokenize:Pf};function Pf(e,t,n){let r=this;return i;function i(a){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(a),e.exit("labelMarker"),e.exit("labelLink"),o}function o(a){return a===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(a):t(a)}}var ln={name:"lineEnding",tokenize:Lf};function Lf(e,t){return n;function n(r){return e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),D(e,t,"linePrefix")}}var kt={name:"thematicBreak",tokenize:Mf};function Mf(e,t,n){let r=0,i;return o;function o(c){return e.enter("thematicBreak"),a(c)}function a(c){return i=c,l(c)}function l(c){return c===i?(e.enter("thematicBreakSequence"),s(c)):r>=3&&(c===null||T(c))?(e.exit("thematicBreak"),t(c)):n(c)}function s(c){return c===i?(e.consume(c),r++,s):(e.exit("thematicBreakSequence"),F(c)?D(e,l,"whitespace")(c):l(c))}}var we={continuation:{tokenize:Of},exit:Uf,name:"list",tokenize:Df},Nf={partial:true,tokenize:Bf},Rf={partial:true,tokenize:Ff};function Df(e,t,n){let r=this,i=r.events[r.events.length-1],o=i&&i[1].type==="linePrefix"?i[2].sliceSerialize(i[1],true).length:0,a=0;return l;function l(d){let m=r.containerState.type||(d===42||d===43||d===45?"listUnordered":"listOrdered");if(m==="listUnordered"?!r.containerState.marker||d===r.containerState.marker:nn(d)){if(r.containerState.type||(r.containerState.type=m,e.enter(m,{_container:true})),m==="listUnordered")return e.enter("listItemPrefix"),d===42||d===45?e.check(kt,n,c)(d):c(d);if(!r.interrupt||d===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),s(d)}return n(d)}function s(d){return nn(d)&&++a<10?(e.consume(d),s):(!r.interrupt||a<2)&&(r.containerState.marker?d===r.containerState.marker:d===41||d===46)?(e.exit("listItemValue"),c(d)):n(d)}function c(d){return e.enter("listItemMarker"),e.consume(d),e.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||d,e.check(He,r.interrupt?n:p,e.attempt(Nf,f,u))}function p(d){return r.containerState.initialBlankLine=true,o++,f(d)}function u(d){return F(d)?(e.enter("listItemPrefixWhitespace"),e.consume(d),e.exit("listItemPrefixWhitespace"),f):n(d)}function f(d){return r.containerState.size=o+r.sliceSerialize(e.exit("listItemPrefix"),true).length,t(d)}}function Of(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(He,i,o);function i(l){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,D(e,t,"listItemIndent",r.containerState.size+1)(l)}function o(l){return r.containerState.furtherBlankLines||!F(l)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,a(l)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(Rf,t,a)(l))}function a(l){return r.containerState._closeFlow=true,r.interrupt=void 0,D(e,e.attempt(we,t,n),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(l)}}function Ff(e,t,n){let r=this;return D(e,i,"listItemIndent",r.containerState.size+1);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="listItemIndent"&&a[2].sliceSerialize(a[1],true).length===r.containerState.size?t(o):n(o)}}function Uf(e){e.exit(this.containerState.type);}function Bf(e,t,n){let r=this;return D(e,i,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function i(o){let a=r.events[r.events.length-1];return !F(o)&&a&&a[1].type==="listItemPrefixWhitespace"?t(o):n(o)}}var Qn={name:"setextUnderline",resolveTo:Vf,tokenize:Hf};function Vf(e,t){let n=e.length,r,i,o;for(;n--;)if(e[n][0]==="enter"){if(e[n][1].type==="content"){r=n;break}e[n][1].type==="paragraph"&&(i=n);}else e[n][1].type==="content"&&e.splice(n,1),!o&&e[n][1].type==="definition"&&(o=n);let a={type:"setextHeading",start:{...e[r][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",o?(e.splice(i,0,["enter",a,t]),e.splice(o+1,0,["exit",e[r][1],t]),e[r][1].end={...e[o][1].end}):e[r][1]=a,e.push(["exit",a,t]),e}function Hf(e,t,n){let r=this,i;return o;function o(c){let p=r.events.length,u;for(;p--;)if(r.events[p][1].type!=="lineEnding"&&r.events[p][1].type!=="linePrefix"&&r.events[p][1].type!=="content"){u=r.events[p][1].type==="paragraph";break}return !r.parser.lazy[r.now().line]&&(r.interrupt||u)?(e.enter("setextHeadingLine"),i=c,a(c)):n(c)}function a(c){return e.enter("setextHeadingLineSequence"),l(c)}function l(c){return c===i?(e.consume(c),l):(e.exit("setextHeadingLineSequence"),F(c)?D(e,s,"lineSuffix")(c):s(c))}function s(c){return c===null||T(c)?(e.exit("setextHeadingLine"),t(c)):n(c)}}var gl={tokenize:jf};function jf(e){let t=this,n=e.attempt(He,r,e.attempt(this.parser.constructs.flowInitial,i,D(e,e.attempt(this.parser.constructs.flow,i,e.attempt(ri,i)),"linePrefix")));return n;function r(o){if(o===null){e.consume(o);return}return e.enter("lineEndingBlank"),e.consume(o),e.exit("lineEndingBlank"),t.currentConstruct=void 0,n}function i(o){if(o===null){e.consume(o);return}return e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),t.currentConstruct=void 0,n}}var vl={resolveAll:wl()},yl=xl("string"),bl=xl("text");function xl(e){return {resolveAll:wl(e==="text"?$f:void 0),tokenize:t};function t(n){let r=this,i=this.parser.constructs[e],o=n.attempt(i,a,l);return a;function a(p){return c(p)?o(p):l(p)}function l(p){if(p===null){n.consume(p);return}return n.enter("data"),n.consume(p),s}function s(p){return c(p)?(n.exit("data"),o(p)):(n.consume(p),s)}function c(p){if(p===null)return  true;let u=i[p],f=-1;if(u)for(;++f<u.length;){let d=u[f];if(!d.previous||d.previous.call(r,r.previous))return  true}return  false}}}function wl(e){return t;function t(n,r){let i=-1,o;for(;++i<=n.length;)o===void 0?n[i]&&n[i][1].type==="data"&&(o=i,i++):(!n[i]||n[i][1].type!=="data")&&(i!==o+2&&(n[o][1].end=n[i-1][1].end,n.splice(o+2,i-o-2),i=o+2),o=void 0);return e?e(n,r):n}}function $f(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type==="lineEnding")&&e[n-1][1].type==="data"){let r=e[n-1][1],i=t.sliceStream(r),o=i.length,a=-1,l=0,s;for(;o--;){let c=i[o];if(typeof c=="string"){for(a=c.length;c.charCodeAt(a-1)===32;)l++,a--;if(a)break;a=-1;}else if(c===-2)s=true,l++;else if(c!==-1){o++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(l=0),l){let c={type:n===e.length||s||l<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:o?a:r.start._bufferIndex+a,_index:r.start._index+o,line:r.end.line,column:r.end.column-l,offset:r.end.offset-l},end:{...r.end}};r.end={...c.start},r.start.offset===r.end.offset?Object.assign(r,c):(e.splice(n,0,["enter",c,t],["exit",c,t]),n+=2);}n++;}return e}var fi={};Eo(fi,{attentionMarkers:()=>Qf,contentInitial:()=>qf,disable:()=>Zf,document:()=>Wf,flow:()=>Yf,flowInitial:()=>Kf,insideSpan:()=>Jf,string:()=>Gf,text:()=>Xf});var Wf={42:we,43:we,45:we,48:we,49:we,50:we,51:we,52:we,53:we,54:we,55:we,56:we,57:we,62:jn},qf={91:ii},Kf={[-2]:on,[-1]:on,32:on},Yf={35:ai,42:kt,45:[Qn,kt],60:si,61:Qn,95:kt,96:qn,126:qn},Gf={38:Wn,92:$n},Xf={[-5]:ln,[-4]:ln,[-3]:ln,33:ui,38:Wn,42:rn,60:[ti,ci],91:pi,92:[oi,$n],93:wt,95:rn,96:ni},Jf={null:[rn,vl]},Qf={null:[42,95]},Zf={null:[]};function kl(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},o=[],a=[],l=[],c={attempt:W(B),check:W(K),consume:M,enter:P,exit:w,interrupt:W(K,{interrupt:true})},p={code:null,containerState:{},defineSkip:b,events:[],now:_,parser:e,previous:null,sliceSerialize:m,sliceStream:y,write:d},u=t.tokenize.call(p,c);return t.resolveAll&&o.push(t),p;function d(N){return a=ke(a,N),z(),a[a.length-1]!==null?[]:(k(t,0),p.events=lt(o,p.events,p),p.events)}function m(N,$){return td(y(N),$)}function y(N){return ed(a,N)}function _(){let{_bufferIndex:N,_index:$,line:V,column:Q,offset:Z}=r;return {_bufferIndex:N,_index:$,line:V,column:Q,offset:Z}}function b(N){i[N.line]=N.column,G();}function z(){let N;for(;r._index<a.length;){let $=a[r._index];if(typeof $=="string")for(N=r._index,r._bufferIndex<0&&(r._bufferIndex=0);r._index===N&&r._bufferIndex<$.length;)C($.charCodeAt(r._bufferIndex));else C($);}}function C(N){u=u(N);}function M(N){T(N)?(r.line++,r.column=1,r.offset+=N===-3?2:1,G()):N!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===a[r._index].length&&(r._bufferIndex=-1,r._index++)),p.previous=N;}function P(N,$){let V=$||{};return V.type=N,V.start=_(),p.events.push(["enter",V,p]),l.push(V),V}function w(N){let $=l.pop();return $.end=_(),p.events.push(["exit",$,p]),$}function B(N,$){k(N,$.from);}function K(N,$){$.restore();}function W(N,$){return V;function V(Q,Z,ve){let se,h,fe,_e;return Array.isArray(Q)?O(Q):"tokenize"in Q?O([Q]):g(Q);function g(ce){return Ze;function Ze(Ee){let Ne=Ee!==null&&ce[Ee],Ae=Ee!==null&&ce.null,jt=[...Array.isArray(Ne)?Ne:Ne?[Ne]:[],...Array.isArray(Ae)?Ae:Ae?[Ae]:[]];return O(jt)(Ee)}}function O(ce){return se=ce,h=0,ce.length===0?ve:ee(ce[h])}function ee(ce){return Ze;function Ze(Ee){return _e=X(),fe=ce,ce.partial||(p.currentConstruct=ce),ce.name&&p.parser.constructs.disable.null.includes(ce.name)?Qe():ce.tokenize.call($?Object.assign(Object.create(p),$):p,c,ie,Qe)(Ee)}}function ie(ce){return N(fe,_e),Z}function Qe(ce){return _e.restore(),++h<se.length?ee(se[h]):ve}}}function k(N,$){N.resolveAll&&!o.includes(N)&&o.push(N),N.resolve&&le(p.events,$,p.events.length-$,N.resolve(p.events.slice($),p)),N.resolveTo&&(p.events=N.resolveTo(p.events,p));}function X(){let N=_(),$=p.previous,V=p.currentConstruct,Q=p.events.length,Z=Array.from(l);return {from:Q,restore:ve};function ve(){r=N,p.previous=$,p.currentConstruct=V,p.events.length=Q,l=Z,G();}}function G(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1);}}function ed(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,o=t.end._bufferIndex,a;if(n===i)a=[e[n].slice(r,o)];else {if(a=e.slice(n,i),r>-1){let l=a[0];typeof l=="string"?a[0]=l.slice(r):a.shift();}o>0&&a.push(e[i].slice(0,o));}return a}function td(e,t){let n=-1,r=[],i;for(;++n<e.length;){let o=e[n],a;if(typeof o=="string")a=o;else switch(o){case  -5:{a="\r";break}case  -4:{a=`
`;break}case  -3:{a=`\r
`;break}case  -2:{a=t?" ":"	";break}case  -1:{if(!t&&i)continue;a=" ";break}default:a=String.fromCharCode(o);}i=o===-2,r.push(a);}return r.join("")}function di(e){let r={constructs:Vn([fi,...(e||{}).extensions||[]]),content:i(ul),defined:[],document:i(fl),flow:i(gl),lazy:{},string:i(yl),text:i(bl)};return r;function i(o){return a;function a(l){return kl(r,o,l)}}}function mi(e){for(;!Yn(e););return e}var _l=/[\0\t\n\r]/g;function hi(){let e=1,t="",n=true,r;return i;function i(o,a,l){let s=[],c,p,u,f,d;for(o=t+(typeof o=="string"?o.toString():new TextDecoder(a||void 0).decode(o)),u=0,t="",n&&(o.charCodeAt(0)===65279&&u++,n=void 0);u<o.length;){if(_l.lastIndex=u,c=_l.exec(o),f=c&&c.index!==void 0?c.index:o.length,d=o.charCodeAt(f),!c){t=o.slice(u);break}if(d===10&&u===f&&r)s.push(-3),r=void 0;else switch(r&&(s.push(-5),r=void 0),u<f&&(s.push(o.slice(u,f)),e+=f-u),d){case 0:{s.push(65533),e++;break}case 9:{for(p=Math.ceil(e/4)*4,s.push(-2);e++<p;)s.push(-1);break}case 10:{s.push(-4),e=1;break}default:r=true,e=1;}u=f+1;}return l&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var nd=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function zl(e){return e.replace(nd,rd)}function rd(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let i=n.charCodeAt(1),o=i===120||i===88;return Hn(n.slice(o?2:1),o?16:10)}return Pt(n)||e}var Cl={}.hasOwnProperty;function gi(e,t,n){return t&&typeof t=="object"&&(n=t,t=void 0),id(n)(mi(di(n).document().write(hi()(e,t,true))))}function id(e){let t={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:o(hn),autolinkProtocol:W,autolinkEmail:W,atxHeading:o(et),blockQuote:o(Ee),characterEscape:W,characterReference:W,codeFenced:o(Ne),codeFencedFenceInfo:a,codeFencedFenceMeta:a,codeIndented:o(Ne,a),codeText:o(Ae,a),codeTextData:W,data:W,codeFlowValue:W,definition:o(jt),definitionDestinationString:a,definitionLabelString:a,definitionTitleString:a,emphasis:o(mn),hardBreakEscape:o(tt),hardBreakTrailing:o(tt),htmlFlow:o(At,a),htmlFlowData:W,htmlText:o(At,a),htmlTextData:W,image:o(yr),label:a,link:o(hn),listItem:o(br),listItemValue:f,listOrdered:o(gn,u),listUnordered:o(gn),paragraph:o(xr),reference:g,referenceString:a,resourceDestinationString:a,resourceTitleString:a,setextHeading:o(et),strong:o(E),thematicBreak:o(R)},exit:{atxHeading:s(),atxHeadingSequence:P,autolink:s(),autolinkEmail:Ze,autolinkProtocol:ce,blockQuote:s(),characterEscapeValue:k,characterReferenceMarkerHexadecimal:ee,characterReferenceMarkerNumeric:ee,characterReferenceValue:ie,characterReference:Qe,codeFenced:s(_),codeFencedFence:y,codeFencedFenceInfo:d,codeFencedFenceMeta:m,codeFlowValue:k,codeIndented:s(b),codeText:s(V),codeTextData:k,data:k,definition:s(),definitionDestinationString:M,definitionLabelString:z,definitionTitleString:C,emphasis:s(),hardBreakEscape:s(G),hardBreakTrailing:s(G),htmlFlow:s(N),htmlFlowData:k,htmlText:s($),htmlTextData:k,image:s(Z),label:se,labelText:ve,lineEnding:X,link:s(Q),listItem:s(),listOrdered:s(),listUnordered:s(),paragraph:s(),referenceString:O,resourceDestinationString:h,resourceTitleString:fe,resource:_e,setextHeading:s(K),setextHeadingLineSequence:B,setextHeadingText:w,strong:s(),thematicBreak:s()}};El(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(x){let S={type:"root",children:[]},I={stack:[S],tokenStack:[],config:t,enter:l,exit:c,buffer:a,resume:p,data:n},U=[],q=-1;for(;++q<x.length;)if(x[q][1].type==="listOrdered"||x[q][1].type==="listUnordered")if(x[q][0]==="enter")U.push(q);else {let de=U.pop();q=i(x,de,q);}for(q=-1;++q<x.length;){let de=t[x[q][0]];Cl.call(de,x[q][1].type)&&de[x[q][1].type].call(Object.assign({sliceSerialize:x[q][2].sliceSerialize},I),x[q][1]);}if(I.tokenStack.length>0){let de=I.tokenStack[I.tokenStack.length-1];(de[1]||Sl).call(I,void 0,de[0]);}for(S.position={start:st(x.length>0?x[0][1].start:{line:1,column:1,offset:0}),end:st(x.length>0?x[x.length-2][1].end:{line:1,column:1,offset:0})},q=-1;++q<t.transforms.length;)S=t.transforms[q](S)||S;return S}function i(x,S,I){let U=S-1,q=-1,de=false,be,Se,$e,Re;for(;++U<=I;){let ue=x[U];switch(ue[1].type){case "listUnordered":case "listOrdered":case "blockQuote":{ue[0]==="enter"?q++:q--,Re=void 0;break}case "lineEndingBlank":{ue[0]==="enter"&&(be&&!Re&&!q&&!$e&&($e=U),Re=void 0);break}case "linePrefix":case "listItemValue":case "listItemMarker":case "listItemPrefix":case "listItemPrefixWhitespace":break;default:Re=void 0;}if(!q&&ue[0]==="enter"&&ue[1].type==="listItemPrefix"||q===-1&&ue[0]==="exit"&&(ue[1].type==="listUnordered"||ue[1].type==="listOrdered")){if(be){let nt=U;for(Se=void 0;nt--;){let Ie=x[nt];if(Ie[1].type==="lineEnding"||Ie[1].type==="lineEndingBlank"){if(Ie[0]==="exit")continue;Se&&(x[Se][1].type="lineEndingBlank",de=true),Ie[1].type="lineEnding",Se=nt;}else if(!(Ie[1].type==="linePrefix"||Ie[1].type==="blockQuotePrefix"||Ie[1].type==="blockQuotePrefixWhitespace"||Ie[1].type==="blockQuoteMarker"||Ie[1].type==="listItemIndent"))break}$e&&(!Se||$e<Se)&&(be._spread=true),be.end=Object.assign({},Se?x[Se][1].start:ue[1].end),x.splice(Se||U,0,["exit",be,ue[2]]),U++,I++;}if(ue[1].type==="listItemPrefix"){let nt={type:"listItem",_spread:false,start:Object.assign({},ue[1].start),end:void 0};be=nt,x.splice(U,0,["enter",nt,ue[2]]),U++,I++,$e=void 0,Re=true;}}}return x[S][1]._spread=de,I}function o(x,S){return I;function I(U){l.call(this,x(U),U),S&&S.call(this,U);}}function a(){this.stack.push({type:"fragment",children:[]});}function l(x,S,I){this.stack[this.stack.length-1].children.push(x),this.stack.push(x),this.tokenStack.push([S,I||void 0]),x.position={start:st(S.start),end:void 0};}function s(x){return S;function S(I){x&&x.call(this,I),c.call(this,I);}}function c(x,S){let I=this.stack.pop(),U=this.tokenStack.pop();if(U)U[0].type!==x.type&&(S?S.call(this,x,U[0]):(U[1]||Sl).call(this,x,U[0]));else throw new Error("Cannot close `"+x.type+"` ("+ot({start:x.start,end:x.end})+"): it\u2019s not open");I.position.end=st(x.end);}function p(){return vt(this.stack.pop())}function u(){this.data.expectingFirstListItemValue=true;}function f(x){if(this.data.expectingFirstListItemValue){let S=this.stack[this.stack.length-2];S.start=Number.parseInt(this.sliceSerialize(x),10),this.data.expectingFirstListItemValue=void 0;}}function d(){let x=this.resume(),S=this.stack[this.stack.length-1];S.lang=x;}function m(){let x=this.resume(),S=this.stack[this.stack.length-1];S.meta=x;}function y(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=true);}function _(){let x=this.resume(),S=this.stack[this.stack.length-1];S.value=x.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0;}function b(){let x=this.resume(),S=this.stack[this.stack.length-1];S.value=x.replace(/(\r?\n|\r)$/g,"");}function z(x){let S=this.resume(),I=this.stack[this.stack.length-1];I.label=S,I.identifier=xe(this.sliceSerialize(x)).toLowerCase();}function C(){let x=this.resume(),S=this.stack[this.stack.length-1];S.title=x;}function M(){let x=this.resume(),S=this.stack[this.stack.length-1];S.url=x;}function P(x){let S=this.stack[this.stack.length-1];if(!S.depth){let I=this.sliceSerialize(x).length;S.depth=I;}}function w(){this.data.setextHeadingSlurpLineEnding=true;}function B(x){let S=this.stack[this.stack.length-1];S.depth=this.sliceSerialize(x).codePointAt(0)===61?1:2;}function K(){this.data.setextHeadingSlurpLineEnding=void 0;}function W(x){let I=this.stack[this.stack.length-1].children,U=I[I.length-1];(!U||U.type!=="text")&&(U=L(),U.position={start:st(x.start),end:void 0},I.push(U)),this.stack.push(U);}function k(x){let S=this.stack.pop();S.value+=this.sliceSerialize(x),S.position.end=st(x.end);}function X(x){let S=this.stack[this.stack.length-1];if(this.data.atHardBreak){let I=S.children[S.children.length-1];I.position.end=st(x.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(S.type)&&(W.call(this,x),k.call(this,x));}function G(){this.data.atHardBreak=true;}function N(){let x=this.resume(),S=this.stack[this.stack.length-1];S.value=x;}function $(){let x=this.resume(),S=this.stack[this.stack.length-1];S.value=x;}function V(){let x=this.resume(),S=this.stack[this.stack.length-1];S.value=x;}function Q(){let x=this.stack[this.stack.length-1];if(this.data.inReference){let S=this.data.referenceType||"shortcut";x.type+="Reference",x.referenceType=S,delete x.url,delete x.title;}else delete x.identifier,delete x.label;this.data.referenceType=void 0;}function Z(){let x=this.stack[this.stack.length-1];if(this.data.inReference){let S=this.data.referenceType||"shortcut";x.type+="Reference",x.referenceType=S,delete x.url,delete x.title;}else delete x.identifier,delete x.label;this.data.referenceType=void 0;}function ve(x){let S=this.sliceSerialize(x),I=this.stack[this.stack.length-2];I.label=zl(S),I.identifier=xe(S).toLowerCase();}function se(){let x=this.stack[this.stack.length-1],S=this.resume(),I=this.stack[this.stack.length-1];if(this.data.inReference=true,I.type==="link"){let U=x.children;I.children=U;}else I.alt=S;}function h(){let x=this.resume(),S=this.stack[this.stack.length-1];S.url=x;}function fe(){let x=this.resume(),S=this.stack[this.stack.length-1];S.title=x;}function _e(){this.data.inReference=void 0;}function g(){this.data.referenceType="collapsed";}function O(x){let S=this.resume(),I=this.stack[this.stack.length-1];I.label=S,I.identifier=xe(this.sliceSerialize(x)).toLowerCase(),this.data.referenceType="full";}function ee(x){this.data.characterReferenceType=x.type;}function ie(x){let S=this.sliceSerialize(x),I=this.data.characterReferenceType,U;I?(U=Hn(S,I==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):U=Pt(S);let q=this.stack[this.stack.length-1];q.value+=U;}function Qe(x){let S=this.stack.pop();S.position.end=st(x.end);}function ce(x){k.call(this,x);let S=this.stack[this.stack.length-1];S.url=this.sliceSerialize(x);}function Ze(x){k.call(this,x);let S=this.stack[this.stack.length-1];S.url="mailto:"+this.sliceSerialize(x);}function Ee(){return {type:"blockquote",children:[]}}function Ne(){return {type:"code",lang:null,meta:null,value:""}}function Ae(){return {type:"inlineCode",value:""}}function jt(){return {type:"definition",identifier:"",label:null,title:null,url:""}}function mn(){return {type:"emphasis",children:[]}}function et(){return {type:"heading",depth:0,children:[]}}function tt(){return {type:"break"}}function At(){return {type:"html",value:""}}function yr(){return {type:"image",title:null,url:"",alt:null}}function hn(){return {type:"link",title:null,url:"",children:[]}}function gn(x){return {type:"list",ordered:x.type==="listOrdered",start:null,spread:x._spread,children:[]}}function br(x){return {type:"listItem",spread:x._spread,checked:null,children:[]}}function xr(){return {type:"paragraph",children:[]}}function E(){return {type:"strong",children:[]}}function L(){return {type:"text",value:""}}function R(){return {type:"thematicBreak"}}}function st(e){return {line:e.line,column:e.column,offset:e.offset}}function El(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?El(e,r):od(e,r);}}function od(e,t){let n;for(n in t)if(Cl.call(t,n))switch(n){case "canContainEols":{let r=t[n];r&&e[n].push(...r);break}case "transforms":{let r=t[n];r&&e[n].push(...r);break}case "enter":case "exit":{let r=t[n];r&&Object.assign(e[n],r);break}}}function Sl(e,t){throw e?new Error("Cannot close `"+e.type+"` ("+ot({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+ot({start:t.start,end:t.end})+") is open"):new Error("Cannot close document, a token (`"+t.type+"`, "+ot({start:t.start,end:t.end})+") is still open")}function Zn(e){let t=this;t.parser=n;function n(r){return gi(r,{...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})}}function Al(e,t){let n={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),true)};return e.patch(t,n),e.applyData(t,n)}function Il(e,t){let n={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:"text",value:`
`}]}function Tl(e,t){let n=t.value?t.value+`
`:"",r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=["language-"+i[0]]);let o={type:"element",tagName:"code",properties:r,children:[{type:"text",value:n}]};return t.meta&&(o.data={meta:t.meta}),e.patch(t,o),o=e.applyData(t,o),o={type:"element",tagName:"pre",properties:{},children:[o]},e.patch(t,o),o}function Pl(e,t){let n={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Ll(e,t){let n={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Ml(e,t){let n=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=String(t.identifier).toUpperCase(),i=Me(r.toLowerCase()),o=e.footnoteOrder.indexOf(r),a,l=e.footnoteCounts.get(r);l===void 0?(l=0,e.footnoteOrder.push(r),a=e.footnoteOrder.length):a=o+1,l+=1,e.footnoteCounts.set(r,l);let s={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+i,id:n+"fnref-"+i+(l>1?"-"+l:""),dataFootnoteRef:true,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(a)}]};e.patch(t,s);let c={type:"element",tagName:"sup",properties:{},children:[s]};return e.patch(t,c),e.applyData(t,c)}function Nl(e,t){let n={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Rl(e,t){if(e.options.allowDangerousHtml){let n={type:"raw",value:t.value};return e.patch(t,n),e.applyData(t,n)}}function er(e,t){let n=t.referenceType,r="]";if(n==="collapsed"?r+="[]":n==="full"&&(r+="["+(t.label||t.identifier)+"]"),t.type==="imageReference")return [{type:"text",value:"!["+t.alt+r}];let i=e.all(t),o=i[0];o&&o.type==="text"?o.value="["+o.value:i.unshift({type:"text",value:"["});let a=i[i.length-1];return a&&a.type==="text"?a.value+=r:i.push({type:"text",value:r}),i}function Dl(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return er(e,t);let i={src:Me(r.url||""),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"img",properties:i,children:[]};return e.patch(t,o),e.applyData(t,o)}function Ol(e,t){let n={src:Me(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"img",properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function Fl(e,t){let n={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,n);let r={type:"element",tagName:"code",properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function Ul(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return er(e,t);let i={href:Me(r.url||"")};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"a",properties:i,children:e.all(t)};return e.patch(t,o),e.applyData(t,o)}function Bl(e,t){let n={href:Me(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"a",properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Vl(e,t,n){let r=e.all(t),i=n?ad(n):Hl(t),o={},a=[];if(typeof t.checked=="boolean"){let p=r[0],u;p&&p.type==="element"&&p.tagName==="p"?u=p:(u={type:"element",tagName:"p",properties:{},children:[]},r.unshift(u)),u.children.length>0&&u.children.unshift({type:"text",value:" "}),u.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:true},children:[]}),o.className=["task-list-item"];}let l=-1;for(;++l<r.length;){let p=r[l];(i||l!==0||p.type!=="element"||p.tagName!=="p")&&a.push({type:"text",value:`
`}),p.type==="element"&&p.tagName==="p"&&!i?a.push(...p.children):a.push(p);}let s=r[r.length-1];s&&(i||s.type!=="element"||s.tagName!=="p")&&a.push({type:"text",value:`
`});let c={type:"element",tagName:"li",properties:o,children:a};return e.patch(t,c),e.applyData(t,c)}function ad(e){let t=false;if(e.type==="list"){t=e.spread||false;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=Hl(n[r]);}return t}function Hl(e){let t=e.spread;return t??e.children.length>1}function jl(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start=="number"&&t.start!==1&&(n.start=t.start);++i<r.length;){let a=r[i];if(a.type==="element"&&a.tagName==="li"&&a.properties&&Array.isArray(a.properties.className)&&a.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}let o={type:"element",tagName:t.ordered?"ol":"ul",properties:n,children:e.wrap(r,true)};return e.patch(t,o),e.applyData(t,o)}function $l(e,t){let n={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Wl(e,t){let n={type:"root",children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function ql(e,t){let n={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Kl(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let a={type:"element",tagName:"thead",properties:{},children:e.wrap([r],true)};e.patch(t.children[0],a),i.push(a);}if(n.length>0){let a={type:"element",tagName:"tbody",properties:{},children:e.wrap(n,true)},l=Tt(t.children[1]),s=Un(t.children[t.children.length-1]);l&&s&&(a.position={start:l,end:s}),i.push(a);}let o={type:"element",tagName:"table",properties:{},children:e.wrap(i,true)};return e.patch(t,o),e.applyData(t,o)}function Yl(e,t,n){let r=n?n.children:void 0,o=(r?r.indexOf(t):1)===0?"th":"td",a=n&&n.type==="table"?n.align:void 0,l=a?a.length:t.children.length,s=-1,c=[];for(;++s<l;){let u=t.children[s],f={},d=a?a[s]:void 0;d&&(f.align=d);let m={type:"element",tagName:o,properties:f,children:[]};u&&(m.children=e.all(u),e.patch(u,m),m=e.applyData(u,m)),c.push(m);}let p={type:"element",tagName:"tr",properties:{},children:e.wrap(c,true)};return e.patch(t,p),e.applyData(t,p)}function Gl(e,t){let n={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Jl(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,o=[];for(;r;)o.push(Xl(t.slice(i,r.index),i>0,true),r[0]),i=r.index+r[0].length,r=n.exec(t);return o.push(Xl(t.slice(i),i>0,false)),o.join("")}function Xl(e,t,n){let r=0,i=e.length;if(t){let o=e.codePointAt(r);for(;o===9||o===32;)r++,o=e.codePointAt(r);}if(n){let o=e.codePointAt(i-1);for(;o===9||o===32;)i--,o=e.codePointAt(i-1);}return i>r?e.slice(r,i):""}function Ql(e,t){let n={type:"text",value:Jl(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function Zl(e,t){let n={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var es={blockquote:Al,break:Il,code:Tl,delete:Pl,emphasis:Ll,footnoteReference:Ml,heading:Nl,html:Rl,imageReference:Dl,image:Ol,inlineCode:Fl,linkReference:Ul,link:Bl,listItem:Vl,list:jl,paragraph:$l,root:Wl,strong:ql,table:Kl,tableCell:Gl,tableRow:Yl,text:Ql,thematicBreak:Zl,toml:tr,yaml:tr,definition:tr,footnoteDefinition:tr};function tr(){}var{defineProperty:ud}=Object,as=typeof self=="object"?self:globalThis,ts=(e,t)=>{switch(e){case "Function":case "SharedWorker":case "Worker":case "eval":case "setInterval":case "setTimeout":throw new TypeError("unable to deserialize "+e)}return new as[e](t)},pd=(e,t)=>{let n=(i,o)=>(e.set(o,i),i),r=i=>{if(e.has(i))return e.get(i);let[o,a]=t[i];switch(o){case 0:case  -1:return n(a,i);case 1:{let l=n([],i);for(let s of a)l.push(r(s));return l}case 2:{let l=n({},i);for(let[s,c]of a){let p=r(s),u=r(c);p==="__proto__"?ud(l,p,{value:u,configurable:true,enumerable:true,writable:true}):l[p]=u;}return l}case 3:return n(new Date(a),i);case 4:{let{source:l,flags:s}=a;return n(new RegExp(l,s),i)}case 5:{let l=n(new Map,i);for(let[s,c]of a)l.set(r(s),r(c));return l}case 6:{let l=n(new Set,i);for(let s of a)l.add(r(s));return l}case 7:{let{name:l,message:s}=a;return n(typeof as[l]=="function"?ts(l,s):new Error(s),i)}case 8:return n(BigInt(a),i);case "BigInt":return n(Object(BigInt(a)),i);case "ArrayBuffer":return n(new Uint8Array(a).buffer,a);case "DataView":{let{buffer:l}=new Uint8Array(a);return n(new DataView(l),a)}case "-0":return  -0}return n(ts(o,a),i)};return r},bi=e=>pd(new Map,e)(0);var _t="",{toString:fd}={},{keys:dd,is:md}=Object,sn=e=>{let t=typeof e;if(t!=="object"||!e)return [0,t];let n=fd.call(e).slice(8,-1);switch(n){case "Array":return [1,_t];case "Object":return [2,_t];case "Date":return [3,_t];case "RegExp":return [4,_t];case "Map":return [5,_t];case "Set":return [6,_t];case "DataView":return [1,n]}return n.includes("Array")?[1,n]:e instanceof Error?[7,e.name||"Error"]:[2,n]},rr=([e,t])=>e===0&&(t==="function"||t==="symbol"),hd=(e,t,n,r)=>{let i=(a,l)=>{let s=r.push(a)-1;return n.set(l,s),s},o=a=>{if(n.has(a))return n.get(a);let[l,s]=sn(a);switch(l){case 0:{let p=a;switch(s){case "bigint":l=8,p=a.toString();break;case "number":if(!a&&md(a,-0))return r.push(["-0"])-1;break;case "function":case "symbol":if(e)throw new TypeError("unable to serialize "+s);p=null;break;case "undefined":return i([-1],a)}return i([l,p],a)}case 1:{if(s){let f=a;return s==="DataView"?f=new Uint8Array(a.buffer):s==="ArrayBuffer"&&(f=new Uint8Array(a)),i([s,[...f]],a)}let p=[],u=i([l,p],a);for(let f of a)p.push(o(f));return u}case 2:{if(s)switch(s){case "BigInt":return i([s,a.toString()],a);case "Boolean":case "Number":case "String":return i([s,a.valueOf()],a)}if(t&&"toJSON"in a)return o(a.toJSON());let p=[],u=i([l,p],a);for(let f of dd(a))(e||!rr(sn(a[f])))&&p.push([o(f),o(a[f])]);return u}case 3:return i([l,isNaN(a.getTime())?_t:a.toISOString()],a);case 4:{let{source:p,flags:u}=a;return i([l,{source:p,flags:u}],a)}case 5:{let p=[],u=i([l,p],a);for(let[f,d]of a)(e||!(rr(sn(f))||rr(sn(d))))&&p.push([o(f),o(d)]);return u}case 6:{let p=[],u=i([l,p],a);for(let f of a)(e||!rr(sn(f)))&&p.push(o(f));return u}}let{message:c}=a;return i([l,{name:s,message:c}],a)};return o},xi=(e,{json:t,lossy:n}={})=>{let r=[];return hd(!(t||n),!!t,new Map,r)(e),r};var Lt=typeof structuredClone=="function"?(e,t)=>t&&("json"in t||"lossy"in t)?bi(xi(e,t)):structuredClone(e):(e,t)=>bi(xi(e,t));function gd(e,t){let n=[{type:"text",value:"\u21A9"}];return t>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),n}function vd(e,t){return "Back to reference "+(e+1)+(t>1?"-"+t:"")}function ls(e){let t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",n=e.options.footnoteBackContent||gd,r=e.options.footnoteBackLabel||vd,i=e.options.footnoteLabel||"Footnotes",o=e.options.footnoteLabelTagName||"h2",a=e.options.footnoteLabelProperties||{className:["sr-only"]},l=[],s=-1;for(;++s<e.footnoteOrder.length;){let c=e.footnoteById.get(e.footnoteOrder[s]);if(!c)continue;let p=e.all(c),u=String(c.identifier).toUpperCase(),f=Me(u.toLowerCase()),d=0,m=[],y=e.footnoteCounts.get(u);for(;y!==void 0&&++d<=y;){m.length>0&&m.push({type:"text",value:" "});let z=typeof n=="string"?n:n(s,d);typeof z=="string"&&(z={type:"text",value:z}),m.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+f+(d>1?"-"+d:""),dataFootnoteBackref:"",ariaLabel:typeof r=="string"?r:r(s,d),className:["data-footnote-backref"]},children:Array.isArray(z)?z:[z]});}let _=p[p.length-1];if(_&&_.type==="element"&&_.tagName==="p"){let z=_.children[_.children.length-1];z&&z.type==="text"?z.value+=" ":_.children.push({type:"text",value:" "}),_.children.push(...m);}else p.push(...m);let b={type:"element",tagName:"li",properties:{id:t+"fn-"+f},children:e.wrap(p,true)};e.patch(c,b),l.push(b);}if(l.length!==0)return {type:"element",tagName:"section",properties:{dataFootnotes:true,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...Lt(a),id:"footnote-label"},children:[{type:"text",value:i}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(l,true)},{type:"text",value:`
`}]}}var ct=(function(e){if(e==null)return wd;if(typeof e=="function")return ir(e);if(typeof e=="object")return Array.isArray(e)?yd(e):bd(e);if(typeof e=="string")return xd(e);throw new Error("Expected function, string, or object as test")});function yd(e){let t=[],n=-1;for(;++n<e.length;)t[n]=ct(e[n]);return ir(r);function r(...i){let o=-1;for(;++o<t.length;)if(t[o].apply(this,i))return  true;return  false}}function bd(e){let t=e;return ir(n);function n(r){let i=r,o;for(o in e)if(i[o]!==t[o])return  false;return  true}}function xd(e){return ir(t);function t(n){return n&&n.type===e}}function ir(e){return t;function t(n,r,i){return !!(kd(n)&&e.call(this,n,typeof r=="number"?r:void 0,i||void 0))}}function wd(){return  true}function kd(e){return e!==null&&typeof e=="object"&&"type"in e}var ss=[],or=true,zt=false,ar="skip";function cn(e,t,n,r){let i;typeof t=="function"&&typeof n!="function"?(r=n,n=t):i=t;let o=ct(i),a=r?-1:1;l(e,void 0,[])();function l(s,c,p){let u=s&&typeof s=="object"?s:{};if(typeof u.type=="string"){let d=typeof u.tagName=="string"?u.tagName:typeof u.name=="string"?u.name:void 0;Object.defineProperty(f,"name",{value:"node ("+(s.type+(d?"<"+d+">":""))+")"});}return f;function f(){let d=ss,m,y,_;if((!t||o(s,c,p[p.length-1]||void 0))&&(d=_d(n(s,p)),d[0]===zt))return d;if("children"in s&&s.children){let b=s;if(b.children&&d[0]!==ar)for(y=(r?b.children.length:-1)+a,_=p.concat(b);y>-1&&y<b.children.length;){let z=b.children[y];if(m=l(z,y,_)(),m[0]===zt)return m;y=typeof m[1]=="number"?m[1]:y+a;}}return d}}}function _d(e){return Array.isArray(e)?e:typeof e=="number"?[or,e]:e==null?ss:[e]}function St(e,t,n,r){let i,o,a;typeof t=="function"&&typeof n!="function"?(o=void 0,a=t,i=n):(o=t,a=n,i=r),cn(e,o,l,i);function l(s,c){let p=c[c.length-1],u=p?p.children.indexOf(s):void 0;return a(s,u,p)}}var wi={}.hasOwnProperty,zd={};function us(e,t){let n=t||zd,r=new Map,i=new Map,o=new Map,a={...es,...n.handlers},l={all:c,applyData:Cd,definitionById:r,footnoteById:i,footnoteCounts:o,footnoteOrder:[],handlers:a,one:s,options:n,patch:Sd,wrap:Ad};return St(e,function(p){if(p.type==="definition"||p.type==="footnoteDefinition"){let u=p.type==="definition"?r:i,f=String(p.identifier).toUpperCase();u.has(f)||u.set(f,p);}}),l;function s(p,u){let f=p.type,d=l.handlers[f];if(wi.call(l.handlers,f)&&d)return d(l,p,u);if(l.options.passThrough&&l.options.passThrough.includes(f)){if("children"in p){let{children:y,..._}=p,b=Lt(_);return b.children=l.all(p),b}return Lt(p)}return (l.options.unknownHandler||Ed)(l,p,u)}function c(p){let u=[];if("children"in p){let f=p.children,d=-1;for(;++d<f.length;){let m=l.one(f[d],p);if(m){if(d&&f[d-1].type==="break"&&(!Array.isArray(m)&&m.type==="text"&&(m.value=cs(m.value)),!Array.isArray(m)&&m.type==="element")){let y=m.children[0];y&&y.type==="text"&&(y.value=cs(y.value));}Array.isArray(m)?u.push(...m):u.push(m);}}}return u}}function Sd(e,t){e.position&&(t.position=Kr(e));}function Cd(e,t){let n=t;if(e&&e.data){let r=e.data.hName,i=e.data.hChildren,o=e.data.hProperties;if(typeof r=="string")if(n.type==="element")n.tagName=r;else {let a="children"in n?n.children:[n];n={type:"element",tagName:r,properties:{},children:a};}n.type==="element"&&o&&Object.assign(n.properties,Lt(o)),"children"in n&&n.children&&i!==null&&i!==void 0&&(n.children=i);}return n}function Ed(e,t){let n=t.data||{},r="value"in t&&!(wi.call(n,"hProperties")||wi.call(n,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Ad(e,t){let n=[],r=-1;for(t&&n.push({type:"text",value:`
`});++r<e.length;)r&&n.push({type:"text",value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:"text",value:`
`}),n}function cs(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function lr(e,t){let n=us(e,t),r=n.one(e,void 0),i=ls(n),o=Array.isArray(r)?{type:"root",children:r}:r||{type:"root",children:[]};return i&&(o.children.push({type:"text",value:`
`},i)),o}function sr(e,t){return e&&"run"in e?async function(n,r){let i=lr(n,{file:r,...t});await e.run(i,r);}:function(n,r){return lr(n,{file:r,...e||t})}}function ki(e){if(e)throw e}var pr=Ao(bs());function un(e){if(typeof e!="object"||e===null)return  false;let t=Object.getPrototypeOf(e);return (t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function _i(){let e=[],t={run:n,use:r};return t;function n(...i){let o=-1,a=i.pop();if(typeof a!="function")throw new TypeError("Expected function as last argument, not "+a);l(null,...i);function l(s,...c){let p=e[++o],u=-1;if(s){a(s);return}for(;++u<i.length;)(c[u]===null||c[u]===void 0)&&(c[u]=i[u]);i=c,p?xs(p,l)(...c):a(null,...c);}}function r(i){if(typeof i!="function")throw new TypeError("Expected `middelware` to be a function, not "+i);return e.push(i),t}}function xs(e,t){let n;return r;function r(...a){let l=e.length>a.length,s;l&&a.push(i);try{s=e.apply(this,a);}catch(c){let p=c;if(l&&n)throw p;return i(p)}l||(s&&s.then&&typeof s.then=="function"?s.then(o,i):s instanceof Error?i(s):o(s));}function i(a,...l){n||(n=true,t(a,...l));}function o(a){i(null,a);}}var Fe={basename:Id,dirname:Td,extname:Pd,join:Ld,sep:"/"};function Id(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');pn(e);let n=0,r=-1,i=e.length,o;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else r<0&&(o=true,r=i+1);return r<0?"":e.slice(n,r)}if(t===e)return "";let a=-1,l=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else a<0&&(o=true,a=i+1),l>-1&&(e.codePointAt(i)===t.codePointAt(l--)?l<0&&(r=i):(l=-1,r=a));return n===r?r=a:r<0&&(r=e.length),e.slice(n,r)}function Td(e){if(pn(e),e.length===0)return ".";let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||(r=true);return t<0?e.codePointAt(0)===47?"/":".":t===1&&e.codePointAt(0)===47?"//":e.slice(0,t)}function Pd(e){pn(e);let t=e.length,n=-1,r=0,i=-1,o=0,a;for(;t--;){let l=e.codePointAt(t);if(l===47){if(a){r=t+1;break}continue}n<0&&(a=true,n=t+1),l===46?i<0?i=t:o!==1&&(o=1):i>-1&&(o=-1);}return i<0||n<0||o===0||o===1&&i===n-1&&i===r+1?"":e.slice(i,n)}function Ld(...e){let t=-1,n;for(;++t<e.length;)pn(e[t]),e[t]&&(n=n===void 0?e[t]:n+"/"+e[t]);return n===void 0?".":Md(n)}function Md(e){pn(e);let t=e.codePointAt(0)===47,n=Nd(e,!t);return n.length===0&&!t&&(n="."),n.length>0&&e.codePointAt(e.length-1)===47&&(n+="/"),t?"/"+n:n}function Nd(e,t){let n="",r=0,i=-1,o=0,a=-1,l,s;for(;++a<=e.length;){if(a<e.length)l=e.codePointAt(a);else {if(l===47)break;l=47;}if(l===47){if(!(i===a-1||o===1))if(i!==a-1&&o===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(s=n.lastIndexOf("/"),s!==n.length-1){s<0?(n="",r=0):(n=n.slice(0,s),r=n.length-1-n.lastIndexOf("/")),i=a,o=0;continue}}else if(n.length>0){n="",r=0,i=a,o=0;continue}}t&&(n=n.length>0?n+"/..":"..",r=2);}else n.length>0?n+="/"+e.slice(i+1,a):n=e.slice(i+1,a),r=a-i-1;i=a,o=0;}else l===46&&o>-1?o++:o=-1;}return n}function pn(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}var ws={cwd:Rd};function Rd(){return "/"}function Mt(e){return !!(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function ks(e){if(typeof e=="string")e=new URL(e);else if(!Mt(e)){let t=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if(e.protocol!=="file:"){let t=new TypeError("The URL must be of scheme file");throw t.code="ERR_INVALID_URL_SCHEME",t}return Dd(e)}function Dd(e){if(e.hostname!==""){let r=new TypeError('File URL host must be "localhost" or empty on darwin');throw r.code="ERR_INVALID_FILE_URL_HOST",r}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let r=t.codePointAt(n+2);if(r===70||r===102){let i=new TypeError("File URL path must not include encoded / characters");throw i.code="ERR_INVALID_FILE_URL_PATH",i}}return decodeURIComponent(t)}var zi=["history","path","basename","stem","extname","dirname"],Ct=class{constructor(t){let n;t?Mt(t)?n={path:t}:typeof t=="string"||Od(t)?n={value:t}:n=t:n={},this.cwd="cwd"in n?"":ws.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let r=-1;for(;++r<zi.length;){let o=zi[r];o in n&&n[o]!==void 0&&n[o]!==null&&(this[o]=o==="history"?[...n[o]]:n[o]);}let i;for(i in n)zi.includes(i)||(this[i]=n[i]);}get basename(){return typeof this.path=="string"?Fe.basename(this.path):void 0}set basename(t){Ci(t,"basename"),Si(t,"basename"),this.path=Fe.join(this.dirname||"",t);}get dirname(){return typeof this.path=="string"?Fe.dirname(this.path):void 0}set dirname(t){_s(this.basename,"dirname"),this.path=Fe.join(t||"",this.basename);}get extname(){return typeof this.path=="string"?Fe.extname(this.path):void 0}set extname(t){if(Si(t,"extname"),_s(this.dirname,"extname"),t){if(t.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(t.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=Fe.join(this.dirname,this.stem+(t||""));}get path(){return this.history[this.history.length-1]}set path(t){Mt(t)&&(t=ks(t)),Ci(t,"path"),this.path!==t&&this.history.push(t);}get stem(){return typeof this.path=="string"?Fe.basename(this.path,this.extname):void 0}set stem(t){Ci(t,"stem"),Si(t,"stem"),this.path=Fe.join(this.dirname||"",t+(this.extname||""));}fail(t,n,r){let i=this.message(t,n,r);throw i.fatal=true,i}info(t,n,r){let i=this.message(t,n,r);return i.fatal=void 0,i}message(t,n,r){let i=new ae(t,n,r);return this.path&&(i.name=this.path+":"+i.name,i.file=this.path),i.fatal=false,this.messages.push(i),i}toString(t){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(t||void 0).decode(this.value)}};function Si(e,t){if(e&&e.includes(Fe.sep))throw new Error("`"+t+"` cannot be a path: did not expect `"+Fe.sep+"`")}function Ci(e,t){if(!e)throw new Error("`"+t+"` cannot be empty")}function _s(e,t){if(!e)throw new Error("Setting `"+t+"` requires `path` to be set too")}function Od(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var zs=(function(e){let r=this.constructor.prototype,i=r[e],o=function(){return i.apply(o,arguments)};return Object.setPrototypeOf(o,r),o});var Fd={}.hasOwnProperty,Ti=class e extends zs{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=_i();}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let r=this.attachers[n];t.use(...r);}return t.data((0, pr.default)(true,{},this.namespace)),t}data(t,n){return typeof t=="string"?arguments.length===2?(Ii("data",this.frozen),this.namespace[t]=n,this):Fd.call(this.namespace,t)&&this.namespace[t]||void 0:t?(Ii("data",this.frozen),this.namespace=t,this):this.namespace}freeze(){if(this.frozen)return this;let t=this;for(;++this.freezeIndex<this.attachers.length;){let[n,...r]=this.attachers[this.freezeIndex];if(r[0]===false)continue;r[0]===true&&(r[0]=void 0);let i=n.call(t,...r);typeof i=="function"&&this.transformers.use(i);}return this.frozen=true,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(t){this.freeze();let n=ur(t),r=this.parser||this.Parser;return Ei("parse",r),r(String(n),n)}process(t,n){let r=this;return this.freeze(),Ei("process",this.parser||this.Parser),Ai("process",this.compiler||this.Compiler),n?i(void 0,n):new Promise(i);function i(o,a){let l=ur(t),s=r.parse(l);r.run(s,l,function(p,u,f){if(p||!u||!f)return c(p);let d=u,m=r.stringify(d,f);Bd(m)?f.value=m:f.result=m,c(p,f);});function c(p,u){p||!u?a(p):o?o(u):n(void 0,u);}}}processSync(t){let n=false,r;return this.freeze(),Ei("processSync",this.parser||this.Parser),Ai("processSync",this.compiler||this.Compiler),this.process(t,i),Cs("processSync","process",n),r;function i(o,a){n=true,ki(o),r=a;}}run(t,n,r){Ss(t),this.freeze();let i=this.transformers;return !r&&typeof n=="function"&&(r=n,n=void 0),r?o(void 0,r):new Promise(o);function o(a,l){let s=ur(n);i.run(t,s,c);function c(p,u,f){let d=u||t;p?l(p):a?a(d):r(void 0,d,f);}}}runSync(t,n){let r=false,i;return this.run(t,n,o),Cs("runSync","run",r),i;function o(a,l){ki(a),i=l,r=true;}}stringify(t,n){this.freeze();let r=ur(n),i=this.compiler||this.Compiler;return Ai("stringify",i),Ss(t),i(t,r)}use(t,...n){let r=this.attachers,i=this.namespace;if(Ii("use",this.frozen),t!=null)if(typeof t=="function")s(t,n);else if(typeof t=="object")Array.isArray(t)?l(t):a(t);else throw new TypeError("Expected usable value, not `"+t+"`");return this;function o(c){if(typeof c=="function")s(c,[]);else if(typeof c=="object")if(Array.isArray(c)){let[p,...u]=c;s(p,u);}else a(c);else throw new TypeError("Expected usable value, not `"+c+"`")}function a(c){if(!("plugins"in c)&&!("settings"in c))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");l(c.plugins),c.settings&&(i.settings=(0, pr.default)(true,i.settings,c.settings));}function l(c){let p=-1;if(c!=null)if(Array.isArray(c))for(;++p<c.length;){let u=c[p];o(u);}else throw new TypeError("Expected a list of plugins, not `"+c+"`")}function s(c,p){let u=-1,f=-1;for(;++u<r.length;)if(r[u][0]===c){f=u;break}if(f===-1)r.push([c,...p]);else if(p.length>0){let[d,...m]=p,y=r[f][1];un(y)&&un(d)&&(d=(0, pr.default)(true,y,d)),r[f]=[c,d,...m];}}}},Pi=new Ti().freeze();function Ei(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function Ai(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function Ii(e,t){if(t)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function Ss(e){if(!un(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function Cs(e,t,n){if(!n)throw new Error("`"+e+"` finished async. Use `"+t+"` instead")}function ur(e){return Ud(e)?e:new Ct(e)}function Ud(e){return !!(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function Bd(e){return typeof e=="string"||Vd(e)}function Vd(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Hd="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",Es=[],As={allowDangerousHtml:true},jd=/^(https?|ircs?|mailto|xmpp)$/i,$d=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function Li(e){let t=Wd(e),n=qd(e);return Kd(t.runSync(t.parse(n),n),e)}function Wd(e){let t=e.rehypePlugins||Es,n=e.remarkPlugins||Es,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...As}:As;return Pi().use(Zn).use(n).use(sr,r).use(t)}function qd(e){let t=e.children||"",n=new Ct;return typeof t=="string"?n.value=t:(void 0),n}function Kd(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,o=t.disallowedElements,a=t.skipHtml,l=t.unwrapDisallowed,s=t.urlTransform||Is;for(let p of $d)Object.hasOwn(t,p.from)&&(""+p.from+(p.to?"use `"+p.to+"` instead":"remove it")+Hd+p.id,void 0);return t.className&&(e={type:"element",tagName:"div",properties:{className:t.className},children:e.type==="root"?e.children:[e]}),St(e,c),Xr(e,{Fragment:ye,components:i,ignoreInvalidStyle:true,jsx:v,jsxs:v,passKeys:true,passNode:true});function c(p,u,f){if(p.type==="raw"&&f&&typeof u=="number")return a?f.children.splice(u,1):f.children[u]={type:"text",value:p.value},u;if(p.type==="element"){let d;for(d in tn)if(Object.hasOwn(tn,d)&&Object.hasOwn(p.properties,d)){let m=p.properties[d],y=tn[d];(y===null||y.includes(p.tagName))&&(p.properties[d]=s(String(m||""),d,p));}}if(p.type==="element"){let d=n?!n.includes(p.tagName):o?o.includes(p.tagName):false;if(!d&&r&&typeof u=="number"&&(d=!r(p,u,f)),d&&f&&typeof u=="number")return l&&p.children?f.children.splice(u,1,...p.children):f.children.splice(u,1),u}}}function Is(e){let t=e.indexOf(":"),n=e.indexOf("?"),r=e.indexOf("#"),i=e.indexOf("/");return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||jd.test(e.slice(0,t))?e:""}function Mi(e,t){let n=String(e);if(typeof t!="string")throw new TypeError("Expected character");let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function Ni(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function Ri(e,t,n){let i=ct((n||{}).ignore||[]),o=Yd(t),a=-1;for(;++a<o.length;)cn(e,"text",l);function l(c,p){let u=-1,f;for(;++u<p.length;){let d=p[u],m=f?f.children:void 0;if(i(d,m?m.indexOf(d):void 0,f))return;f=d;}if(f)return s(c,p)}function s(c,p){let u=p[p.length-1],f=o[a][0],d=o[a][1],m=0,_=u.children.indexOf(c),b=false,z=[];f.lastIndex=0;let C=f.exec(c.value);for(;C;){let M=C.index,P={index:C.index,input:C.input,stack:[...p,c]},w=d(...C,P);if(typeof w=="string"&&(w=w.length>0?{type:"text",value:w}:void 0),w===false?f.lastIndex=M+1:(m!==M&&z.push({type:"text",value:c.value.slice(m,M)}),Array.isArray(w)?z.push(...w):w&&z.push(w),m=M+C[0].length,b=true),!f.global)break;C=f.exec(c.value);}return b?(m<c.value.length&&z.push({type:"text",value:c.value.slice(m)}),u.children.splice(_,1,...z)):z=[c],_+z.length}}function Yd(e){let t=[];if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let i=n[r];t.push([Gd(i[0]),Xd(i[1])]);}return t}function Gd(e){return typeof e=="string"?new RegExp(Ni(e),"g"):e}function Xd(e){return typeof e=="function"?e:function(){return e}}var Di="phrasing",Oi=["autolink","link","image","label"];function Ui(){return {transforms:[nm],enter:{literalAutolink:Jd,literalAutolinkEmail:Fi,literalAutolinkHttp:Fi,literalAutolinkWww:Fi},exit:{literalAutolink:tm,literalAutolinkEmail:em,literalAutolinkHttp:Qd,literalAutolinkWww:Zd}}}function Bi(){return {unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:Di,notInConstruct:Oi},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:Di,notInConstruct:Oi},{character:":",before:"[ps]",after:"\\/",inConstruct:Di,notInConstruct:Oi}]}}function Jd(e){this.enter({type:"link",title:null,url:"",children:[]},e);}function Fi(e){this.config.enter.autolinkProtocol.call(this,e);}function Qd(e){this.config.exit.autolinkProtocol.call(this,e);}function Zd(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url="http://"+this.sliceSerialize(e);}function em(e){this.config.exit.autolinkEmail.call(this,e);}function tm(e){this.exit(e);}function nm(e){Ri(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,rm],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,im]],{ignore:["link","linkReference"]});}function rm(e,t,n,r,i){let o="";if(!Ts(i)||(/^w/i.test(t)&&(n=t+n,t="",o="http://"),!om(n)))return  false;let a=am(n+r);if(!a[0])return  false;let l={type:"link",title:null,url:o+t+a[0],children:[{type:"text",value:t+a[0]}]};return a[1]?[l,{type:"text",value:a[1]}]:l}function im(e,t,n,r){return !Ts(r,true)||/[-\d_]$/.test(n)?false:{type:"link",title:null,url:"mailto:"+t+"@"+n,children:[{type:"text",value:t+"@"+n}]}}function om(e){let t=e.split(".");return !(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function am(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return [e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(")"),i=Mi(e,"("),o=Mi(e,")");for(;r!==-1&&i>o;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(")"),o++;return [e,n]}function Ts(e,t){let n=e.input.charCodeAt(e.index-1);return (e.index===0||Ve(n)||bt(n))&&(!t||n!==47)}Ps.peek=hm;function lm(){this.buffer();}function sm(e){this.enter({type:"footnoteReference",identifier:"",label:""},e);}function cm(){this.buffer();}function um(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e);}function pm(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=xe(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function fm(e){this.exit(e);}function dm(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=xe(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function mm(e){this.exit(e);}function hm(){return "["}function Ps(e,t,n,r){let i=n.createTracker(r),o=i.move("[^"),a=n.enter("footnoteReference"),l=n.enter("reference");return o+=i.move(n.safe(n.associationId(e),{after:"]",before:o})),l(),a(),o+=i.move("]"),o}function Vi(){return {enter:{gfmFootnoteCallString:lm,gfmFootnoteCall:sm,gfmFootnoteDefinitionLabelString:cm,gfmFootnoteDefinition:um},exit:{gfmFootnoteCallString:pm,gfmFootnoteCall:fm,gfmFootnoteDefinitionLabelString:dm,gfmFootnoteDefinition:mm}}}function Hi(e){let t=false;return e&&e.firstLineBlank&&(t=true),{handlers:{footnoteDefinition:n,footnoteReference:Ps},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(r,i,o,a){let l=o.createTracker(a),s=l.move("[^"),c=o.enter("footnoteDefinition"),p=o.enter("label");return s+=l.move(o.safe(o.associationId(r),{before:s,after:"]"})),p(),s+=l.move("]:"),r.children&&r.children.length>0&&(l.shift(4),s+=l.move((t?`
`:" ")+o.indentLines(o.containerFlow(r,l.current()),t?Ls:gm))),c(),s}}function gm(e,t,n){return t===0?e:Ls(e,t,n)}function Ls(e,t,n){return (n?"":"    ")+e}var vm=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];Ms.peek=xm;function ji(){return {canContainEols:["delete"],enter:{strikethrough:ym},exit:{strikethrough:bm}}}function $i(){return {unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:vm}],handlers:{delete:Ms}}}function ym(e){this.enter({type:"delete",children:[]},e);}function bm(e){this.exit(e);}function Ms(e,t,n,r){let i=n.createTracker(r),o=n.enter("strikethrough"),a=i.move("~~");return a+=n.containerPhrasing(e,{...i.current(),before:a,after:"~"}),a+=i.move("~~"),o(),a}function xm(){return "~"}function wm(e){return e.length}function Rs(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||wm,o=[],a=[],l=[],s=[],c=0,p=-1;for(;++p<e.length;){let y=[],_=[],b=-1;for(e[p].length>c&&(c=e[p].length);++b<e[p].length;){let z=km(e[p][b]);if(n.alignDelimiters!==false){let C=i(z);_[b]=C,(s[b]===void 0||C>s[b])&&(s[b]=C);}y.push(z);}a[p]=y,l[p]=_;}let u=-1;if(typeof r=="object"&&"length"in r)for(;++u<c;)o[u]=Ns(r[u]);else {let y=Ns(r);for(;++u<c;)o[u]=y;}u=-1;let f=[],d=[];for(;++u<c;){let y=o[u],_="",b="";y===99?(_=":",b=":"):y===108?_=":":y===114&&(b=":");let z=n.alignDelimiters===false?1:Math.max(1,s[u]-_.length-b.length),C=_+"-".repeat(z)+b;n.alignDelimiters!==false&&(z=_.length+z+b.length,z>s[u]&&(s[u]=z),d[u]=z),f[u]=C;}a.splice(1,0,f),l.splice(1,0,d),p=-1;let m=[];for(;++p<a.length;){let y=a[p],_=l[p];u=-1;let b=[];for(;++u<c;){let z=y[u]||"",C="",M="";if(n.alignDelimiters!==false){let P=s[u]-(_[u]||0),w=o[u];w===114?C=" ".repeat(P):w===99?P%2?(C=" ".repeat(P/2+.5),M=" ".repeat(P/2-.5)):(C=" ".repeat(P/2),M=C):M=" ".repeat(P);}n.delimiterStart!==false&&!u&&b.push("|"),n.padding!==false&&!(n.alignDelimiters===false&&z==="")&&(n.delimiterStart!==false||u)&&b.push(" "),n.alignDelimiters!==false&&b.push(C),b.push(z),n.alignDelimiters!==false&&b.push(M),n.padding!==false&&b.push(" "),(n.delimiterEnd!==false||u!==c-1)&&b.push("|");}m.push(n.delimiterEnd===false?b.join("").replace(/ +$/,""):b.join(""));}return m.join(`
`)}function km(e){return e==null?"":String(e)}function Ns(e){let t=typeof e=="string"?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function Ds(e,t,n,r){let i=n.enter("blockquote"),o=n.createTracker(r);o.move("> "),o.shift(2);let a=n.indentLines(n.containerFlow(e,o.current()),_m);return i(),a}function _m(e,t,n){return ">"+(n?"":" ")+e}function Fs(e,t){return Os(e,t.inConstruct,true)&&!Os(e,t.notInConstruct,false)}function Os(e,t,n){if(typeof t=="string"&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return  true;return  false}function Wi(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&Fs(n.stack,n.unsafe[i]))return /[ \t]/.test(r.before)?"":" ";return `\\
`}function Us(e,t){let n=String(e),r=n.indexOf(t),i=r,o=0,a=0;if(typeof t!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===i?++o>a&&(a=o):o=1,i=r+t.length,r=n.indexOf(t,i);return a}function Bs(e,t){return !!(t.options.fences===false&&e.value&&!e.lang&&/[^ \r\n]/.test(e.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function Vs(e){let t=e.options.fence||"`";if(t!=="`"&&t!=="~")throw new Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function Hs(e,t,n,r){let i=Vs(n),o=e.value||"",a=i==="`"?"GraveAccent":"Tilde";if(Bs(e,n)){let u=n.enter("codeIndented"),f=n.indentLines(o,zm);return u(),f}let l=n.createTracker(r),s=i.repeat(Math.max(Us(o,i)+1,3)),c=n.enter("codeFenced"),p=l.move(s);if(e.lang){let u=n.enter(`codeFencedLang${a}`);p+=l.move(n.safe(e.lang,{before:p,after:" ",encode:["`"],...l.current()})),u();}if(e.lang&&e.meta){let u=n.enter(`codeFencedMeta${a}`);p+=l.move(" "),p+=l.move(n.safe(e.meta,{before:p,after:`
`,encode:["`"],...l.current()})),u();}return p+=l.move(`
`),o&&(p+=l.move(o+`
`)),p+=l.move(s),c(),p}function zm(e,t,n){return (n?"":"    ")+e}function Nt(e){let t=e.options.quote||'"';if(t!=='"'&&t!=="'")throw new Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function js(e,t,n,r){let i=Nt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("definition"),l=n.enter("label"),s=n.createTracker(r),c=s.move("[");return c+=s.move(n.safe(n.associationId(e),{before:c,after:"]",...s.current()})),c+=s.move("]: "),l(),!e.url||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),c+=s.move("<"),c+=s.move(n.safe(e.url,{before:c,after:">",...s.current()})),c+=s.move(">")):(l=n.enter("destinationRaw"),c+=s.move(n.safe(e.url,{before:c,after:e.title?" ":`
`,...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),c+=s.move(" "+i),c+=s.move(n.safe(e.title,{before:c,after:i,...s.current()})),c+=s.move(i),l()),a(),c}function $s(e){let t=e.options.emphasis||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function ut(e){return "&#x"+e.toString(16).toUpperCase()+";"}function Rt(e,t,n){let r=Ye(e),i=Ye(t);return r===void 0?i===void 0?n==="_"?{inside:true,outside:true}:{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:true}:r===1?i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:false}:i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:false}:{inside:false,outside:false}}qi.peek=Sm;function qi(e,t,n,r){let i=$s(n),o=n.enter("emphasis"),a=n.createTracker(r),l=a.move(i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),c=s.charCodeAt(0),p=Rt(r.before.charCodeAt(r.before.length-1),c,i);p.inside&&(s=ut(c)+s.slice(1));let u=s.charCodeAt(s.length-1),f=Rt(r.after.charCodeAt(0),u,i);f.inside&&(s=s.slice(0,-1)+ut(u));let d=a.move(i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+d}function Sm(e,t,n){return n.options.emphasis||"*"}function Ws(e,t){let n=false;return St(e,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return n=true,zt}),!!((!e.depth||e.depth<3)&&vt(e)&&(t.options.setext||n))}function qs(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),o=n.createTracker(r);if(Ws(e,n)){let p=n.enter("headingSetext"),u=n.enter("phrasing"),f=n.containerPhrasing(e,{...o.current(),before:`
`,after:`
`});return u(),p(),f+`
`+(i===1?"=":"-").repeat(f.length-(Math.max(f.lastIndexOf("\r"),f.lastIndexOf(`
`))+1))}let a="#".repeat(i),l=n.enter("headingAtx"),s=n.enter("phrasing");o.move(a+" ");let c=n.containerPhrasing(e,{before:"# ",after:`
`,...o.current()});return /^[\t ]/.test(c)&&(c=ut(c.charCodeAt(0))+c.slice(1)),c=c?a+" "+c:a,n.options.closeAtx&&(c+=" "+a),s(),l(),c}Ki.peek=Cm;function Ki(e){return e.value||""}function Cm(){return "<"}Yi.peek=Em;function Yi(e,t,n,r){let i=Nt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("image"),l=n.enter("label"),s=n.createTracker(r),c=s.move("![");return c+=s.move(n.safe(e.alt,{before:c,after:"]",...s.current()})),c+=s.move("]("),l(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),c+=s.move("<"),c+=s.move(n.safe(e.url,{before:c,after:">",...s.current()})),c+=s.move(">")):(l=n.enter("destinationRaw"),c+=s.move(n.safe(e.url,{before:c,after:e.title?" ":")",...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),c+=s.move(" "+i),c+=s.move(n.safe(e.title,{before:c,after:i,...s.current()})),c+=s.move(i),l()),c+=s.move(")"),a(),c}function Em(){return "!"}Gi.peek=Am;function Gi(e,t,n,r){let i=e.referenceType,o=n.enter("imageReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("!["),c=n.safe(e.alt,{before:s,after:"]",...l.current()});s+=l.move(c+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let u=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!c||c!==u?s+=l.move(u+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Am(){return "!"}Xi.peek=Im;function Xi(e,t,n){let r=e.value||"",i="`",o=-1;for(;new RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++o<n.unsafe.length;){let a=n.unsafe[o],l=n.compilePattern(a),s;if(a.atBreak)for(;s=l.exec(r);){let c=s.index;r.charCodeAt(c)===10&&r.charCodeAt(c-1)===13&&c--,r=r.slice(0,c)+" "+r.slice(s.index+1);}}return i+r+i}function Im(){return "`"}function Ji(e,t){let n=vt(e);return !!(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(n===e.url||"mailto:"+n===e.url)&&/^[a-z][a-z+.-]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}Qi.peek=Tm;function Qi(e,t,n,r){let i=Nt(n),o=i==='"'?"Quote":"Apostrophe",a=n.createTracker(r),l,s;if(Ji(e,n)){let p=n.stack;n.stack=[],l=n.enter("autolink");let u=a.move("<");return u+=a.move(n.containerPhrasing(e,{before:u,after:">",...a.current()})),u+=a.move(">"),l(),n.stack=p,u}l=n.enter("link"),s=n.enter("label");let c=a.move("[");return c+=a.move(n.containerPhrasing(e,{before:c,after:"](",...a.current()})),c+=a.move("]("),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter("destinationLiteral"),c+=a.move("<"),c+=a.move(n.safe(e.url,{before:c,after:">",...a.current()})),c+=a.move(">")):(s=n.enter("destinationRaw"),c+=a.move(n.safe(e.url,{before:c,after:e.title?" ":")",...a.current()}))),s(),e.title&&(s=n.enter(`title${o}`),c+=a.move(" "+i),c+=a.move(n.safe(e.title,{before:c,after:i,...a.current()})),c+=a.move(i),s()),c+=a.move(")"),l(),c}function Tm(e,t,n){return Ji(e,n)?"<":"["}Zi.peek=Pm;function Zi(e,t,n,r){let i=e.referenceType,o=n.enter("linkReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("["),c=n.containerPhrasing(e,{before:s,after:"]",...l.current()});s+=l.move(c+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let u=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!c||c!==u?s+=l.move(u+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Pm(){return "["}function Dt(e){let t=e.options.bullet||"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function Ks(e){let t=Dt(e),n=e.options.bulletOther;if(!n)return t==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw new Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function Ys(e){let t=e.options.bulletOrdered||".";if(t!=="."&&t!==")")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function fr(e){let t=e.options.rule||"*";if(t!=="*"&&t!=="-"&&t!=="_")throw new Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function Gs(e,t,n,r){let i=n.enter("list"),o=n.bulletCurrent,a=e.ordered?Ys(n):Dt(n),l=e.ordered?a==="."?")":".":Ks(n),s=t&&n.bulletLastUsed?a===n.bulletLastUsed:false;if(!e.ordered){let p=e.children?e.children[0]:void 0;if((a==="*"||a==="-")&&p&&(!p.children||!p.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(s=true),fr(n)===a&&p){let u=-1;for(;++u<e.children.length;){let f=e.children[u];if(f&&f.type==="listItem"&&f.children&&f.children[0]&&f.children[0].type==="thematicBreak"){s=true;break}}}}s&&(a=l),n.bulletCurrent=a;let c=n.containerFlow(e,r);return n.bulletLastUsed=a,n.bulletCurrent=o,i(),c}function Xs(e){let t=e.options.listItemIndent||"one";if(t!=="tab"&&t!=="one"&&t!=="mixed")throw new Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function Js(e,t,n,r){let i=Xs(n),o=n.bulletCurrent||Dt(n);t&&t.type==="list"&&t.ordered&&(o=(typeof t.start=="number"&&t.start>-1?t.start:1)+(n.options.incrementListMarker===false?0:t.children.indexOf(e))+o);let a=o.length+1;(i==="tab"||i==="mixed"&&(t&&t.type==="list"&&t.spread||e.spread))&&(a=Math.ceil(a/4)*4);let l=n.createTracker(r);l.move(o+" ".repeat(a-o.length)),l.shift(a);let s=n.enter("listItem"),c=n.indentLines(n.containerFlow(e,l.current()),p);return s(),c;function p(u,f,d){return f?(d?"":" ".repeat(a))+u:(d?o:o+" ".repeat(a-o.length))+u}}function Qs(e,t,n,r){let i=n.enter("paragraph"),o=n.enter("phrasing"),a=n.containerPhrasing(e,r);return o(),i(),a}var eo=ct(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function Zs(e,t,n,r){return (e.children.some(function(a){return eo(a)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function ec(e){let t=e.options.strong||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}to.peek=Lm;function to(e,t,n,r){let i=ec(n),o=n.enter("strong"),a=n.createTracker(r),l=a.move(i+i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),c=s.charCodeAt(0),p=Rt(r.before.charCodeAt(r.before.length-1),c,i);p.inside&&(s=ut(c)+s.slice(1));let u=s.charCodeAt(s.length-1),f=Rt(r.after.charCodeAt(0),u,i);f.inside&&(s=s.slice(0,-1)+ut(u));let d=a.move(i+i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+d}function Lm(e,t,n){return n.options.strong||"*"}function tc(e,t,n,r){return n.safe(e.value,r)}function nc(e){let t=e.options.ruleRepetition||3;if(t<3)throw new Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function rc(e,t,n){let r=(fr(n)+(n.options.ruleSpaces?" ":"")).repeat(nc(n));return n.options.ruleSpaces?r.slice(0,-1):r}var fn={blockquote:Ds,break:Wi,code:Hs,definition:js,emphasis:qi,hardBreak:Wi,heading:qs,html:Ki,image:Yi,imageReference:Gi,inlineCode:Xi,link:Qi,linkReference:Zi,list:Gs,listItem:Js,paragraph:Qs,root:Zs,strong:to,text:tc,thematicBreak:rc};function ro(){return {enter:{table:Mm,tableData:ic,tableHeader:ic,tableRow:Rm},exit:{codeText:Dm,table:Nm,tableData:no,tableHeader:no,tableRow:no}}}function Mm(e){let t=e._align;this.enter({type:"table",align:t.map(function(n){return n==="none"?null:n}),children:[]},e),this.data.inTable=true;}function Nm(e){this.exit(e),this.data.inTable=void 0;}function Rm(e){this.enter({type:"tableRow",children:[]},e);}function no(e){this.exit(e);}function ic(e){this.enter({type:"tableCell",children:[]},e);}function Dm(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,Om));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e);}function Om(e,t){return t==="|"?t:e}function io(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,o=n?" ":"|";return {unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:true,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:true,character:":",after:"-"},{atBreak:true,character:"-",after:"[:|-]"}],handlers:{inlineCode:f,table:a,tableCell:s,tableRow:l}};function a(d,m,y,_){return c(p(d,y,_),d.align)}function l(d,m,y,_){let b=u(d,y,_),z=c([b]);return z.slice(0,z.indexOf(`
`))}function s(d,m,y,_){let b=y.enter("tableCell"),z=y.enter("phrasing"),C=y.containerPhrasing(d,{..._,before:o,after:o});return z(),b(),C}function c(d,m){return Rs(d,{align:m,alignDelimiters:r,padding:n,stringLength:i})}function p(d,m,y){let _=d.children,b=-1,z=[],C=m.enter("table");for(;++b<_.length;)z[b]=u(_[b],m,y);return C(),z}function u(d,m,y){let _=d.children,b=-1,z=[],C=m.enter("tableRow");for(;++b<_.length;)z[b]=s(_[b],d,m,y);return C(),z}function f(d,m,y){let _=fn.inlineCode(d,m,y);return y.stack.includes("tableCell")&&(_=_.replace(/\|/g,"\\$&")),_}}function oo(){return {exit:{taskListCheckValueChecked:oc,taskListCheckValueUnchecked:oc,paragraph:Fm}}}function ao(){return {unsafe:[{atBreak:true,character:"-",after:"[:|-]"}],handlers:{listItem:Um}}}function oc(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type==="taskListCheckValueChecked";}function Fm(e){let t=this.stack[this.stack.length-2];if(t&&t.type==="listItem"&&typeof t.checked=="boolean"){let n=this.stack[this.stack.length-1];n.type;let r=n.children[0];if(r&&r.type==="text"){let i=t.children,o=-1,a;for(;++o<i.length;){let l=i[o];if(l.type==="paragraph"){a=l;break}}a===n&&(r.value=r.value.slice(1),r.value.length===0?n.children.shift():n.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,n.position.start=Object.assign({},r.position.start)));}}this.exit(e);}function Um(e,t,n,r){let i=e.children[0],o=typeof e.checked=="boolean"&&i&&i.type==="paragraph",a="["+(e.checked?"x":" ")+"] ",l=n.createTracker(r);o&&l.move(a);let s=fn.listItem(e,t,n,{...r,...l.current()});return o&&(s=s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,c)),s;function c(p){return p+a}}function lo(){return [Ui(),Vi(),ji(),ro(),oo()]}function so(e){return {extensions:[Bi(),Hi(e),$i(),io(e),ao()]}}var Bm={tokenize:Wm,partial:true},ac={tokenize:qm,partial:true},lc={tokenize:Km,partial:true},sc={tokenize:Ym,partial:true},Vm={tokenize:Gm,partial:true},cc={name:"wwwAutolink",tokenize:jm,previous:pc},uc={name:"protocolAutolink",tokenize:$m,previous:fc},Ge={name:"emailAutolink",tokenize:Hm,previous:dc},je={};function uo(){return {text:je}}var Et=48;for(;Et<123;)je[Et]=Ge,Et++,Et===58?Et=65:Et===91&&(Et=97);je[43]=Ge;je[45]=Ge;je[46]=Ge;je[95]=Ge;je[72]=[Ge,uc];je[104]=[Ge,uc];je[87]=[Ge,cc];je[119]=[Ge,cc];function Hm(e,t,n){let r=this,i,o;return a;function a(u){return !co(u)||!dc.call(r,r.previous)||po(r.events)?n(u):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),l(u))}function l(u){return co(u)?(e.consume(u),l):u===64?(e.consume(u),s):n(u)}function s(u){return u===46?e.check(Vm,p,c)(u):u===45||u===95||re(u)?(o=true,e.consume(u),s):p(u)}function c(u){return e.consume(u),i=true,s}function p(u){return o&&i&&pe(r.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),t(u)):n(u)}}function jm(e,t,n){let r=this;return i;function i(a){return a!==87&&a!==119||!pc.call(r,r.previous)||po(r.events)?n(a):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check(Bm,e.attempt(ac,e.attempt(lc,o),n),n)(a))}function o(a){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),t(a)}}function $m(e,t,n){let r=this,i="",o=false;return a;function a(u){return (u===72||u===104)&&fc.call(r,r.previous)&&!po(r.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),i+=String.fromCodePoint(u),e.consume(u),l):n(u)}function l(u){if(pe(u)&&i.length<5)return i+=String.fromCodePoint(u),e.consume(u),l;if(u===58){let f=i.toLowerCase();if(f==="http"||f==="https")return e.consume(u),s}return n(u)}function s(u){return u===47?(e.consume(u),o?c:(o=true,s)):n(u)}function c(u){return u===null||yt(u)||Y(u)||Ve(u)||bt(u)?n(u):e.attempt(ac,e.attempt(lc,p),n)(u)}function p(u){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),t(u)}}function Wm(e,t,n){let r=0;return i;function i(a){return (a===87||a===119)&&r<3?(r++,e.consume(a),i):a===46&&r===3?(e.consume(a),o):n(a)}function o(a){return a===null?n(a):t(a)}}function qm(e,t,n){let r,i,o;return a;function a(c){return c===46||c===95?e.check(sc,s,l)(c):c===null||Y(c)||Ve(c)||c!==45&&bt(c)?s(c):(o=true,e.consume(c),a)}function l(c){return c===95?r=true:(i=r,r=void 0),e.consume(c),a}function s(c){return i||r||!o?n(c):t(c)}}function Km(e,t){let n=0,r=0;return i;function i(a){return a===40?(n++,e.consume(a),i):a===41&&r<n?o(a):a===33||a===34||a===38||a===39||a===41||a===42||a===44||a===46||a===58||a===59||a===60||a===63||a===93||a===95||a===126?e.check(sc,t,o)(a):a===null||Y(a)||Ve(a)?t(a):(e.consume(a),i)}function o(a){return a===41&&r++,e.consume(a),i}}function Ym(e,t,n){return r;function r(l){return l===33||l===34||l===39||l===41||l===42||l===44||l===46||l===58||l===59||l===63||l===95||l===126?(e.consume(l),r):l===38?(e.consume(l),o):l===93?(e.consume(l),i):l===60||l===null||Y(l)||Ve(l)?t(l):n(l)}function i(l){return l===null||l===40||l===91||Y(l)||Ve(l)?t(l):r(l)}function o(l){return pe(l)?a(l):n(l)}function a(l){return l===59?(e.consume(l),r):pe(l)?(e.consume(l),a):n(l)}}function Gm(e,t,n){return r;function r(o){return e.consume(o),i}function i(o){return re(o)?n(o):t(o)}}function pc(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||Y(e)}function fc(e){return !pe(e)}function dc(e){return !(e===47||co(e))}function co(e){return e===43||e===45||e===46||e===95||re(e)}function po(e){let t=e.length,n=false;for(;t--;){let r=e[t][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){n=true;break}if(r._gfmAutolinkLiteralWalkedInto){n=false;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=true),n}var Xm={tokenize:rh,partial:true};function fo(){return {document:{91:{name:"gfmFootnoteDefinition",tokenize:eh,continuation:{tokenize:th},exit:nh}},text:{91:{name:"gfmFootnoteCall",tokenize:Zm},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:Jm,resolveTo:Qm}}}}function Jm(e,t,n){let r=this,i=r.events.length,o=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a;for(;i--;){let s=r.events[i][1];if(s.type==="labelImage"){a=s;break}if(s.type==="gfmFootnoteCall"||s.type==="labelLink"||s.type==="label"||s.type==="image"||s.type==="link")break}return l;function l(s){if(!a||!a._balanced)return n(s);let c=xe(r.sliceSerialize({start:a.end,end:r.now()}));return c.codePointAt(0)!==94||!o.includes(c.slice(1))?n(s):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(s),e.exit("gfmFootnoteCallLabelMarker"),t(s))}}function Qm(e,t){let n=e.length;for(;n--;)if(e[n][1].type==="labelImage"&&e[n][0]==="enter"){e[n][1];break}e[n+1][1].type="data",e[n+3][1].type="gfmFootnoteCallLabelMarker";let i={type:"gfmFootnoteCall",start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},o={type:"gfmFootnoteCallMarker",start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};o.end.column++,o.end.offset++,o.end._bufferIndex++;let a={type:"gfmFootnoteCallString",start:Object.assign({},o.end),end:Object.assign({},e[e.length-1][1].start)},l={type:"chunkString",contentType:"string",start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],["enter",i,t],e[n+3],e[n+4],["enter",o,t],["exit",o,t],["enter",a,t],["enter",l,t],["exit",l,t],["exit",a,t],e[e.length-2],e[e.length-1],["exit",i,t]];return e.splice(n,e.length-n+1,...s),e}function Zm(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o=0,a;return l;function l(u){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(u),e.exit("gfmFootnoteCallLabelMarker"),s}function s(u){return u!==94?n(u):(e.enter("gfmFootnoteCallMarker"),e.consume(u),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",c)}function c(u){if(o>999||u===93&&!a||u===null||u===91||Y(u))return n(u);if(u===93){e.exit("chunkString");let f=e.exit("gfmFootnoteCallString");return i.includes(xe(r.sliceSerialize(f)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(u),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),t):n(u)}return Y(u)||(a=true),o++,e.consume(u),u===92?p:c}function p(u){return u===91||u===92||u===93?(e.consume(u),o++,c):c(u)}}function eh(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o,a=0,l;return s;function s(m){return e.enter("gfmFootnoteDefinition")._container=true,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionLabelMarker"),c}function c(m){return m===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",p):n(m)}function p(m){if(a>999||m===93&&!l||m===null||m===91||Y(m))return n(m);if(m===93){e.exit("chunkString");let y=e.exit("gfmFootnoteDefinitionLabelString");return o=xe(r.sliceSerialize(y)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),f}return Y(m)||(l=true),a++,e.consume(m),m===92?u:p}function u(m){return m===91||m===92||m===93?(e.consume(m),a++,p):p(m)}function f(m){return m===58?(e.enter("definitionMarker"),e.consume(m),e.exit("definitionMarker"),i.includes(o)||i.push(o),D(e,d,"gfmFootnoteDefinitionWhitespace")):n(m)}function d(m){return t(m)}}function th(e,t,n){return e.check(He,t,e.attempt(Xm,t,n))}function nh(e){e.exit("gfmFootnoteDefinition");}function rh(e,t,n){let r=this;return D(e,i,"gfmFootnoteDefinitionIndent",5);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="gfmFootnoteDefinitionIndent"&&a[2].sliceSerialize(a[1],true).length===4?t(o):n(o)}}function mo(e){let n=(e||{}).singleTilde,r={name:"strikethrough",tokenize:o,resolveAll:i};return n==null&&(n=true),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function i(a,l){let s=-1;for(;++s<a.length;)if(a[s][0]==="enter"&&a[s][1].type==="strikethroughSequenceTemporary"&&a[s][1]._close){let c=s;for(;c--;)if(a[c][0]==="exit"&&a[c][1].type==="strikethroughSequenceTemporary"&&a[c][1]._open&&a[s][1].end.offset-a[s][1].start.offset===a[c][1].end.offset-a[c][1].start.offset){a[s][1].type="strikethroughSequence",a[c][1].type="strikethroughSequence";let p={type:"strikethrough",start:Object.assign({},a[c][1].start),end:Object.assign({},a[s][1].end)},u={type:"strikethroughText",start:Object.assign({},a[c][1].end),end:Object.assign({},a[s][1].start)},f=[["enter",p,l],["enter",a[c][1],l],["exit",a[c][1],l],["enter",u,l]],d=l.parser.constructs.insideSpan.null;d&&le(f,f.length,0,lt(d,a.slice(c+1,s),l)),le(f,f.length,0,[["exit",u,l],["enter",a[s][1],l],["exit",a[s][1],l],["exit",p,l]]),le(a,c-1,s-c+3,f),s=c+f.length-2;break}}for(s=-1;++s<a.length;)a[s][1].type==="strikethroughSequenceTemporary"&&(a[s][1].type="data");return a}function o(a,l,s){let c=this.previous,p=this.events,u=0;return f;function f(m){return c===126&&p[p.length-1][1].type!=="characterEscape"?s(m):(a.enter("strikethroughSequenceTemporary"),d(m))}function d(m){let y=Ye(c);if(m===126)return u>1?s(m):(a.consume(m),u++,d);if(u<2&&!n)return s(m);let _=a.exit("strikethroughSequenceTemporary"),b=Ye(m);return _._open=!b||b===2&&!!y,_._close=!y||y===2&&!!b,l(m)}}}var dr=class{constructor(){this.map=[];}add(t,n,r){ih(this,t,n,r);}consume(t){if(this.map.sort(function(o,a){return o[0]-a[0]}),this.map.length===0)return;let n=this.map.length,r=[];for(;n>0;)n-=1,r.push(t.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),t.length=this.map[n][0];r.push(t.slice()),t.length=0;let i=r.pop();for(;i;){for(let o of i)t.push(o);i=r.pop();}this.map.length=0;}};function ih(e,t,n,r){let i=0;if(!(n===0&&r.length===0)){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1;}e.map.push([t,n,r]);}}function mc(e,t){let n=false,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]==="enter")i[1].type==="tableContent"&&r.push(e[t+1][1].type==="tableDelimiterMarker"?"left":"none");else if(i[1].type==="tableContent"){if(e[t-1][1].type==="tableDelimiterMarker"){let o=r.length-1;r[o]=r[o]==="left"?"center":"right";}}else if(i[1].type==="tableDelimiterRow")break}else i[0]==="enter"&&i[1].type==="tableDelimiterRow"&&(n=true);t+=1;}return r}function ho(){return {flow:{null:{name:"table",tokenize:oh,resolveAll:ah}}}}function oh(e,t,n){let r=this,i=0,o=0,a;return l;function l(k){let X=r.events.length-1;for(;X>-1;){let $=r.events[X][1].type;if($==="lineEnding"||$==="linePrefix")X--;else break}let G=X>-1?r.events[X][1].type:null,N=G==="tableHead"||G==="tableRow"?w:s;return N===w&&r.parser.lazy[r.now().line]?n(k):N(k)}function s(k){return e.enter("tableHead"),e.enter("tableRow"),c(k)}function c(k){return k===124||(a=true,o+=1),p(k)}function p(k){return k===null?n(k):T(k)?o>1?(o=0,r.interrupt=true,e.exit("tableRow"),e.enter("lineEnding"),e.consume(k),e.exit("lineEnding"),d):n(k):F(k)?D(e,p,"whitespace")(k):(o+=1,a&&(a=false,i+=1),k===124?(e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),a=true,p):(e.enter("data"),u(k)))}function u(k){return k===null||k===124||Y(k)?(e.exit("data"),p(k)):(e.consume(k),k===92?f:u)}function f(k){return k===92||k===124?(e.consume(k),u):u(k)}function d(k){return r.interrupt=false,r.parser.lazy[r.now().line]?n(k):(e.enter("tableDelimiterRow"),a=false,F(k)?D(e,m,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(k):m(k))}function m(k){return k===45||k===58?_(k):k===124?(a=true,e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),y):P(k)}function y(k){return F(k)?D(e,_,"whitespace")(k):_(k)}function _(k){return k===58?(o+=1,a=true,e.enter("tableDelimiterMarker"),e.consume(k),e.exit("tableDelimiterMarker"),b):k===45?(o+=1,b(k)):k===null||T(k)?M(k):P(k)}function b(k){return k===45?(e.enter("tableDelimiterFiller"),z(k)):P(k)}function z(k){return k===45?(e.consume(k),z):k===58?(a=true,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(k),e.exit("tableDelimiterMarker"),C):(e.exit("tableDelimiterFiller"),C(k))}function C(k){return F(k)?D(e,M,"whitespace")(k):M(k)}function M(k){return k===124?m(k):k===null||T(k)?!a||i!==o?P(k):(e.exit("tableDelimiterRow"),e.exit("tableHead"),t(k)):P(k)}function P(k){return n(k)}function w(k){return e.enter("tableRow"),B(k)}function B(k){return k===124?(e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),B):k===null||T(k)?(e.exit("tableRow"),t(k)):F(k)?D(e,B,"whitespace")(k):(e.enter("data"),K(k))}function K(k){return k===null||k===124||Y(k)?(e.exit("data"),B(k)):(e.consume(k),k===92?W:K)}function W(k){return k===92||k===124?(e.consume(k),K):K(k)}}function ah(e,t){let n=-1,r=true,i=0,o=[0,0,0,0],a=[0,0,0,0],l=false,s=0,c,p,u,f=new dr;for(;++n<e.length;){let d=e[n],m=d[1];d[0]==="enter"?m.type==="tableHead"?(l=false,s!==0&&(hc(f,t,s,c,p),p=void 0,s=0),c={type:"table",start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[["enter",c,t]])):m.type==="tableRow"||m.type==="tableDelimiterRow"?(r=true,u=void 0,o=[0,0,0,0],a=[0,n+1,0,0],l&&(l=false,p={type:"tableBody",start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[["enter",p,t]])),i=m.type==="tableDelimiterRow"?2:p?3:1):i&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")?(r=false,a[2]===0&&(o[1]!==0&&(a[0]=a[1],u=mr(f,t,o,i,void 0,u),o=[0,0,0,0]),a[2]=n)):m.type==="tableCellDivider"&&(r?r=false:(o[1]!==0&&(a[0]=a[1],u=mr(f,t,o,i,void 0,u)),o=a,a=[o[1],n,0,0])):m.type==="tableHead"?(l=true,s=n):m.type==="tableRow"||m.type==="tableDelimiterRow"?(s=n,o[1]!==0?(a[0]=a[1],u=mr(f,t,o,i,n,u)):a[1]!==0&&(u=mr(f,t,a,i,n,u)),i=0):i&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")&&(a[3]=n);}for(s!==0&&hc(f,t,s,c,p),f.consume(t.events),n=-1;++n<t.events.length;){let d=t.events[n];d[0]==="enter"&&d[1].type==="table"&&(d[1]._align=mc(t.events,n));}return e}function mr(e,t,n,r,i,o){let a=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",l="tableContent";n[0]!==0&&(o.end=Object.assign({},Ot(t.events,n[0])),e.add(n[0],0,[["exit",o,t]]));let s=Ot(t.events,n[1]);if(o={type:a,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[["enter",o,t]]),n[2]!==0){let c=Ot(t.events,n[2]),p=Ot(t.events,n[3]),u={type:l,start:Object.assign({},c),end:Object.assign({},p)};if(e.add(n[2],0,[["enter",u,t]]),r!==2){let f=t.events[n[2]],d=t.events[n[3]];if(f[1].end=Object.assign({},d[1].end),f[1].type="chunkText",f[1].contentType="text",n[3]>n[2]+1){let m=n[2]+1,y=n[3]-n[2]-1;e.add(m,y,[]);}}e.add(n[3]+1,0,[["exit",u,t]]);}return i!==void 0&&(o.end=Object.assign({},Ot(t.events,i)),e.add(i,0,[["exit",o,t]]),o=void 0),o}function hc(e,t,n,r,i){let o=[],a=Ot(t.events,n);i&&(i.end=Object.assign({},a),o.push(["exit",i,t])),r.end=Object.assign({},a),o.push(["exit",r,t]),e.add(n+1,0,o);}function Ot(e,t){let n=e[t],r=n[0]==="enter"?"start":"end";return n[1][r]}var lh={name:"tasklistCheck",tokenize:sh};function go(){return {text:{91:lh}}}function sh(e,t,n){let r=this;return i;function i(s){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(s):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),o)}function o(s){return Y(s)?(e.enter("taskListCheckValueUnchecked"),e.consume(s),e.exit("taskListCheckValueUnchecked"),a):s===88||s===120?(e.enter("taskListCheckValueChecked"),e.consume(s),e.exit("taskListCheckValueChecked"),a):n(s)}function a(s){return s===93?(e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),l):n(s)}function l(s){return T(s)?t(s):F(s)?e.check({tokenize:ch},t,n)(s):n(s)}}function ch(e,t,n){return D(e,r,"whitespace");function r(i){return i===null?n(i):t(i)}}function gc(e){return Vn([uo(),fo(),mo(e),ho(),go()])}var uh={};function hr(e){let t=this,n=e||uh,r=t.data(),i=r.micromarkExtensions||(r.micromarkExtensions=[]),o=r.fromMarkdownExtensions||(r.fromMarkdownExtensions=[]),a=r.toMarkdownExtensions||(r.toMarkdownExtensions=[]);i.push(gc(n)),o.push(lo()),a.push(so(n));}var ph="7fd8174-2026-12-30T15:50:55.694Z".split("-")[0],fh="https://chat.converzen.de",vc=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.159 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"})}),yc=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 18L18 6M6 6l12 12"})}),dh=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"})}),mh=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"})}),Ft=({custom:e,fallback:t,className:n})=>e?v("span",{className:n,dangerouslySetInnerHTML:{__html:e}}):t,hh=({title:e,subtitle:t,onClose:n,onClear:r,darkMode:i,icons:o,authControl:a,accessory:l})=>v("div",{className:`cvz-p-4 cvz-shadow-md cvz-flex cvz-justify-between cvz-items-start ${i?"cvz-bg-gradient-to-b cvz-from-gray-900 cvz-to-gray-800 cvz-text-white":"cvz-bg-gradient-to-b cvz-from-blue-600 cvz-to-blue-500 cvz-text-white"}`,children:[v("div",{className:"cvz-flex cvz-items-center cvz-gap-3",children:[v("div",{className:"cvz-relative",children:[v("div",{className:`cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-border-2 ${i?"cvz-border-gray-800":"cvz-border-blue-600"}`}),v("div",{className:"cvz-absolute cvz-top-0 cvz-left-0 cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-animate-ping cvz-opacity-75"})]}),v("div",{children:[v("h3",{className:"cvz-font-bold cvz-text-lg cvz-leading-tight",children:e}),t&&v("p",{className:`cvz-text-xs cvz-mt-0.5 ${i?"cvz-text-gray-300":"cvz-text-blue-100"}`,children:t})]})]}),v("div",{className:"cvz-flex cvz-gap-2 cvz-items-center",children:[l,a,v("button",{onClick:r,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Clear History",children:v(Ft,{custom:o?.clear,fallback:v(mh,{}),className:"cvz-w-5 cvz-h-5"})}),v("button",{onClick:n,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Close Chat",children:v(Ft,{custom:o?.close,fallback:v(yc,{}),className:"cvz-w-6 cvz-h-6"})})]})]}),gh=({content:e,enableMarkdown:t,darkMode:n})=>t?v("div",{className:"cvz-markdown-content",children:v(Li,{remarkPlugins:[hr],components:{p:({children:r})=>v("p",{className:`cvz-mb-2 cvz-last:cvz-mb-0 ${n?"cvz-text-gray-100":""}`,children:r}),h1:({children:r})=>v("h1",{className:`cvz-text-xl cvz-font-bold cvz-mb-2 cvz-mt-4 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h2:({children:r})=>v("h2",{className:`cvz-text-lg cvz-font-bold cvz-mb-2 cvz-mt-3 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h3:({children:r})=>v("h3",{className:`cvz-text-base cvz-font-bold cvz-mb-1 cvz-mt-2 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),ul:({children:r})=>v("ul",{className:`cvz-list-disc cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),ol:({children:r})=>v("ol",{className:`cvz-list-decimal cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),li:({children:r})=>v("li",{className:"cvz-ml-2",children:r}),code:({children:r})=>v("code",{className:`cvz-px-1 cvz-py-0.5 cvz-rounded cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),pre:({children:r})=>v("pre",{className:`cvz-p-2 cvz-rounded cvz-overflow-x-auto cvz-mb-2 cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),blockquote:({children:r})=>v("blockquote",{className:`cvz-border-l-4 cvz-pl-3 cvz-italic cvz-mb-2 ${n?"cvz-border-gray-600 cvz-text-gray-300":"cvz-border-gray-300"}`,children:r}),strong:({children:r})=>v("strong",{className:"cvz-font-bold",children:r}),em:({children:r})=>v("em",{className:"cvz-italic",children:r}),a:({children:r,href:i})=>v("a",{href:i,className:`cvz-underline ${n?"cvz-text-blue-400 cvz-hover:cvz-text-blue-300":"cvz-text-blue-600 cvz-hover:cvz-text-blue-800"}`,target:"_blank",rel:"noopener noreferrer",children:r}),table:({children:r})=>v("div",{className:"cvz-overflow-x-auto cvz-mb-2",children:v("table",{className:`cvz-w-full cvz-text-sm cvz-border-collapse ${n?"cvz-text-gray-100":""}`,children:r})}),thead:({children:r})=>v("thead",{className:`${n?"cvz-bg-gray-700":"cvz-bg-gray-100"}`,children:r}),tbody:({children:r})=>v("tbody",{children:r}),tr:({children:r})=>v("tr",{className:`cvz-border-b ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:r}),th:({children:r})=>v("th",{className:`cvz-px-3 cvz-py-1.5 cvz-text-left cvz-font-semibold cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r}),td:({children:r})=>v("td",{className:`cvz-px-3 cvz-py-1.5 cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r})},children:e})}):Be("span",null,e),vh="Anzeige",yh=({cards:e,sponsoredLabel:t,darkMode:n})=>v("div",{className:"cvz-mt-2 cvz-flex cvz-flex-col cvz-gap-2","data-cvz-cards":true,children:e.map(r=>{let i=r.sponsored!==false;return v("a",{href:r.url,target:"_blank",rel:i?"sponsored noopener noreferrer":"noopener noreferrer",className:`cvz-flex cvz-gap-3 cvz-items-center cvz-p-2 cvz-rounded-xl cvz-border cvz-no-underline cvz-transition-colors ${n?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-bg-white cvz-border-gray-200 cvz-text-gray-800 hover:cvz-bg-gray-50"}`,children:[r.imageUrl&&v("img",{src:r.imageUrl,alt:"",loading:"lazy",className:"cvz-w-12 cvz-h-12 cvz-rounded-lg cvz-object-cover cvz-flex-shrink-0"}),v("span",{className:"cvz-flex cvz-flex-col cvz-min-w-0 cvz-text-xs",children:[i&&v("span",{className:`cvz-uppercase cvz-tracking-wide cvz-font-semibold ${n?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:t||vh}),v("span",{className:"cvz-font-semibold cvz-text-sm cvz-truncate",children:r.title}),r.description&&v("span",{className:n?"cvz-text-gray-300":"cvz-text-gray-600",children:r.description}),r.merchant&&v("span",{className:n?"cvz-text-gray-400":"cvz-text-gray-500",children:r.merchant})]})]},r.url)})}),bh=({messages:e,isStreaming:t,streamingMessage:n,thinkingMessage:r,activeToolCall:i,isFinalizingRef:o,messagesEndRef:a,enableMarkdown:l,darkMode:s,icons:c,sponsoredLabel:p,interruptedLabel:u})=>{let f=dt(null),[d,m]=he(true);return Ce(()=>{let y=f.current;if(!y)return;let _=()=>{let{scrollTop:b,scrollHeight:z,clientHeight:C}=y,M=z-b-C<100;m(M);};return y.addEventListener("scroll",_),()=>y.removeEventListener("scroll",_)},[]),Ce(()=>{d&&a.current&&a.current.scrollIntoView({behavior:"smooth"});},[e,n,r,i,d,a]),v("div",{ref:f,className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-4 cvz-space-y-4 ${s?"cvz-bg-gray-900 cvz-scrollbar-dark":"cvz-bg-gray-50 cvz-scrollbar-light"}`,children:[e.length===0&&!n&&v("div",{className:`cvz-flex cvz-flex-col cvz-items-center cvz-justify-center cvz-h-full cvz-space-y-2 ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:[v(Ft,{custom:c?.launcher,fallback:v(vc,{}),className:"cvz-w-6 cvz-h-6"}),v("p",{className:"cvz-text-sm",children:"Start a conversation"})]}),e.map(y=>v("div",{children:[v("div",{className:`cvz-flex ${y.role==="USER"?"cvz-justify-end":"cvz-justify-start"}`,children:v("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-text-sm cvz-shadow-sm ${y.role==="USER"?s?"cvz-bg-blue-500 cvz-text-white cvz-rounded-br-none":"cvz-bg-blue-600 cvz-text-white cvz-rounded-br-none":s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border cvz-border-gray-700 cvz-rounded-bl-none":"cvz-bg-white cvz-text-gray-800 cvz-border cvz-border-gray-100 cvz-rounded-bl-none"}`,children:v(gh,{content:y.content,enableMarkdown:l,darkMode:s})})}),y.role==="ASSISTANT"&&y.interrupted&&v("div",{className:`cvz-mt-1 cvz-ml-1 cvz-text-[11px] cvz-italic ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,"data-cvz-interrupted":true,children:u||"Interrupted"}),y.role==="ASSISTANT"&&y.cards&&y.cards.length>0&&v("div",{className:"cvz-flex cvz-justify-start",children:v("div",{className:"cvz-max-w-[85%] cvz-w-full",children:v(yh,{cards:y.cards,sponsoredLabel:p,darkMode:s})})})]},y.createdAt.toString())),t&&n&&!o.current&&v("div",{className:"cvz-flex cvz-justify-start",children:v("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-text-sm cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border-gray-700":"cvz-bg-white cvz-text-gray-800 cvz-border-gray-100"}`,children:n})}),t&&!n&&v("div",{className:"cvz-flex cvz-justify-start",children:v("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:i?v("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:["Calling ",i,"\u2026"]}):r?v("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:r}):v("div",{className:"cvz-flex cvz-space-x-1",children:[v("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"0ms"}}),v("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"150ms"}}),v("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"300ms"}})]})})}),v("div",{ref:a})]})},xh=({value:e,onChange:t,onSubmit:n,isLoading:r,placeholder:i,darkMode:o,icons:a,accessory:l})=>v("form",{onSubmit:n,className:`cvz-p-4 cvz-border-t ${o?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:[v("div",{className:"cvz-flex cvz-items-center cvz-gap-2",children:[l,v("div",{className:"cvz-relative cvz-flex cvz-items-center cvz-flex-1",children:[v("input",{type:"text",value:e,onChange:s=>t(s.target.value),placeholder:i,className:`cvz-w-full cvz-border cvz-text-sm cvz-rounded-full cvz-pl-4 cvz-pr-12 cvz-py-3 cvz-focus:cvz-outline-none cvz-focus:cvz-ring-1 cvz-transition-all ${o?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100 cvz-placeholder-gray-400 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500":"cvz-bg-gray-50 cvz-border-gray-200 cvz-text-gray-900 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500"}`}),v("button",{type:"submit",disabled:!e.trim()||r,className:`cvz-absolute cvz-right-2 cvz-p-2 cvz-text-white cvz-rounded-full cvz-disabled:cvz-opacity-50 cvz-transition-colors cvz-shadow-sm ${o?"cvz-bg-blue-500 cvz-hover:cvz-bg-blue-600 cvz-disabled:cvz-hover:cvz-bg-blue-500":"cvz-bg-blue-600 cvz-hover:cvz-bg-blue-700 cvz-disabled:cvz-hover:cvz-bg-blue-600"}`,children:v(Ft,{custom:a?.send,fallback:v(dh,{}),className:"cvz-w-5 cvz-h-5"})})]})]}),v("div",{className:"cvz-text-center cvz-mt-2",children:v("p",{className:`cvz-text-[10px] ${o?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:["Powered by ConverZen",v("span",{className:o?"cvz-text-gray-600":"cvz-text-gray-300",children:[" \xB7 ",ph]})]})})]}),bc=({config:e,core:t,headerAccessory:n,inputAccessory:r,inputNotice:i,footer:o})=>{let[a,l]=he(""),[s,c]=he(false),p=ca(e.endUserLabels),u=dt(null),f=async M=>{if(M?.preventDefault(),!a.trim()||t.isStreaming)return;let P=a;l(""),await t.sendMessage(P);},d=async()=>{window.confirm("Are you sure you want to clear your chat history?")&&await t.clearHistory();},m=fa(e.style),y=da(e.style),_=ma(e.style),b=ha(e.style,t.isOpen),z=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="bottom-left")||typeof e.style.position=="object"&&e.style.position.bottom,C=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="top-right")||typeof e.style.position=="object"&&e.style.position.right;return v("div",{className:"cvz-fixed cvz-z-[9999] cvz-font-sans",style:m,children:[v("div",{className:`
          cvz-absolute cvz-rounded-2xl cvz-shadow-2xl cvz-flex cvz-flex-col cvz-overflow-hidden
          cvz-transition-all cvz-duration-300
          ${e.darkMode?"cvz-bg-gray-800":"cvz-bg-white"}
          ${z?"cvz-bottom-20":"cvz-top-20"}
          ${C?"cvz-right-0":"cvz-left-0"}
          ${z&&C?"cvz-origin-bottom-right":z&&!C?"cvz-origin-bottom-left":!z&&C?"cvz-origin-top-right":"cvz-origin-top-left"}
          ${t.isOpen?"cvz-opacity-100 cvz-scale-100 cvz-translate-y-0":"cvz-opacity-0 cvz-scale-95 cvz-translate-y-4 cvz-pointer-events-none"}
        `,style:{...y,borderColor:_,borderWidth:"1px",borderStyle:"solid"},children:[v(hh,{title:e.headerMsg||"Support Chat",subtitle:e.subheaderMsg||"We typically reply in a few minutes",onClose:()=>t.close(),onClear:d,darkMode:e.darkMode,icons:e.icons,accessory:n,authControl:e.endUserLicensing?v("button",{onClick:()=>c(true),className:`cvz-text-xs cvz-font-medium cvz-px-2 cvz-py-1 cvz-rounded-md cvz-transition-colors cvz-whitespace-nowrap ${e.darkMode?"cvz-text-gray-200 hover:cvz-bg-gray-700/50":"cvz-text-white hover:cvz-bg-blue-600/50"}`,title:t.endUserAuth?Oe(p.signedInAs,{email:t.endUserAuth.email}):p.signIn,children:t.endUserAuth?p.account:p.signIn}):void 0}),v("div",{ref:M=>t.setCaptchaContainer(M),className:`cvz-flex cvz-justify-center cvz-overflow-hidden cvz-transition-all cvz-duration-200 ${t.captchaPending?"cvz-max-h-32 cvz-py-2":"cvz-max-h-0 cvz-py-0"}`}),v(bh,{messages:t.messages,isStreaming:t.isStreaming,streamingMessage:t.streamingMessage,thinkingMessage:t.thinkingMessage,activeToolCall:t.activeToolCall,isFinalizingRef:t.isFinalizingRef,messagesEndRef:u,enableMarkdown:e.enableMarkdown,darkMode:e.darkMode,icons:e.icons,sponsoredLabel:e.sponsoredLabel,interruptedLabel:e.voiceInterruptedLabel}),t.showAuthNudge&&v("div",{className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-justify-between cvz-gap-2 ${e.darkMode?"cvz-bg-amber-900/40 cvz-text-amber-200":"cvz-bg-amber-50 cvz-text-amber-800"}`,children:[v("span",{children:Pe(t.endUserAuth)?p.balanceUsedUp:p.limitReached}),v("button",{onClick:()=>c(true),className:"cvz-underline cvz-font-medium cvz-shrink-0",children:Pe(t.endUserAuth)?p.account:p.signIn})]}),i,v(xh,{value:a,onChange:l,onSubmit:f,isLoading:t.isLoading||t.isStreaming,placeholder:e.promptPlaceholder||"Type a message...",darkMode:e.darkMode,icons:e.icons,accessory:r}),o,e.endUserLicensing&&v(pa,{open:s,onClose:()=>c(false),darkMode:e.darkMode,baseUrl:e.chatUrl||fh,labels:p,locale:e.locale,endUserAuth:t.endUserAuth,login:t.loginEndUser,onSignOut:t.signOutEndUser,openAccountPage:e.endUserLicensing==="page"?t.openAccountPage:void 0,onHasTokens:t.dismissAuthNudge,savePendingCheckout:M=>Tn(e).savePendingCheckout(M),initialEmail:Pn()??void 0})]}),v("button",{onClick:()=>t.isOpen?t.close():t.open(),className:`
          cvz-flex cvz-items-center cvz-justify-center
          cvz-w-14 cvz-h-14 cvz-rounded-full cvz-shadow-lg cvz-transition-all cvz-duration-300
          ${t.isOpen?"cvz-rotate-90":"cvz-hover:cvz-scale-105"}
        `,style:{backgroundColor:b.backgroundColor},onMouseEnter:M=>{!t.isOpen&&e.style?.buttonColor?.hover&&(M.currentTarget.style.backgroundColor=e.style.buttonColor.hover);},onMouseLeave:M=>{t.isOpen||(M.currentTarget.style.backgroundColor=b.backgroundColor);},children:v("div",{className:"cvz-text-white",children:t.isOpen?v(Ft,{custom:e.icons?.close,fallback:v(yc,{}),className:"cvz-w-6 cvz-h-6"}):v(Ft,{custom:e.icons?.launcher,fallback:v(vc,{}),className:"cvz-w-6 cvz-h-6"})})})]})};async function*wh(e){let t=new TextDecoder,n="",r=0;try{for(;;){let{done:i,value:o}=await e.read();if(i){if(n.trim()){let l=kh(n);for(let s of l)r+=1,yield s;}break}n+=t.decode(o,{stream:!0});let a=n.split(`
`);n=a.pop()||"";for(let l of a)if(l.startsWith("data: ")){let s=l.slice(6).trim();if(s)try{let c=JSON.parse(s);r+=1,yield c;}catch(c){console.error("Failed to parse SSE data:",s,c);}}}}finally{e.releaseLock(),console.log(`parseSSEStream: yielded ${r} events`);}}function kh(e){let t=[],n=e.split(`
`);for(let r of n)if(r.startsWith("data: ")){let i=r.slice(6).trim();if(i)try{t.push(JSON.parse(i));}catch(o){console.error("Failed to parse SSE data:",i,o);}}return t}async function*xc(e){let{baseUrl:t,message:n,sessionId:r,persona:i,authToken:o,authType:a,maxTokens:l,clientId:s,extraContext:c,abortSignal:p}=e,u={"Content-Type":"application/json",Accept:"text/event-stream"};s&&(u["X-Client-Id"]=s),a==="apiKey"?u["X-API-Key"]=o:u.Authorization=`Bearer ${o}`;let f={message:n};!r&&a==="apiKey"&&i&&(f.persona=typeof i=="string"?{alias:i}:i),r&&(f.session=r),l&&(f.max_tokens=l),c&&Object.assign(f,c);let d;r?d="/api/chat/continuation/stream":d="/api/chat/completion/stream";let m=await fetch(`${t}${d}`,{method:"POST",headers:u,body:JSON.stringify(f),signal:p});if(!m.ok){let _=`HTTP ${m.status}: ${m.statusText}`;try{console.error(`error from completion: ${m.status} : ${m.statusText}`),_=(await m.json()).message||_;}catch{}yield {type:"error",message:`${m.status} ${_}`};return}if(!m.body){yield {type:"error",message:"No response body received"};return}let y=m.body.getReader();yield*wh(y);}var bo="cvz_client_id",Ut="cvz_client_id_v2",dn="cvz_client_id_captcha_gated",kc="cvz_client_id_last_forced_reissue",_c="issue_client_id";var _h=["invalid client_id","client_id does not belong to this account"];function zh(e){return typeof e=="object"&&e!==null&&"provider"in e&&"site_key"in e}function Vt(e){try{return localStorage.getItem(e)}catch{return null}}function Ht(e,t){try{localStorage.setItem(e,t);}catch{}}function pt(e,t){return `${e}:${t}`}function Bt(e){try{localStorage.removeItem(e);}catch{}}function Sh(e){return Vt(pt(dn,e))==="1"}function Ch(e,t){Ht(pt(dn,e),t?"1":"0");}function Eh(e){let t=Vt(Ut);if(!t)return null;Ht(pt(Ut,e),t);let n=Vt(dn);return n!==null&&Ht(pt(dn,e),n),Bt(Ut),Bt(dn),Bt(kc),t}function zc(e){let t=e instanceof Error?e.message:typeof e=="string"?e:"";return _h.some(n=>t.includes(n))}function Ah(){let e=Vt(bo);if(e)return e;let t=crypto.randomUUID();return Ht(bo,t),t}var vo=null;function Ih(e){return vo||(vo=new Promise((t,n)=>{let r=document.createElement("script");r.src=`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(e)}`,r.async=true,r.onload=()=>t(),r.onerror=()=>n(new Error("failed to load reCAPTCHA script")),document.head.appendChild(r);})),vo}async function Th(e){return await Ih(e),new Promise((t,n)=>{if(!window.grecaptcha){n(new Error("grecaptcha unavailable after script load"));return}window.grecaptcha.ready(()=>{window.grecaptcha.execute(e,{action:_c}).then(t,n);});})}var yo=null;function Ph(){return yo||(yo=new Promise((e,t)=>{let n=document.createElement("script");n.src="https://challenges.cloudflare.com/turnstile/v0/api.js",n.async=true,n.onload=()=>e(),n.onerror=()=>t(new Error("failed to load Turnstile script")),document.head.appendChild(n);})),yo}async function Lh(e,t){return await Ph(),new Promise((n,r)=>{if(!window.turnstile){r(new Error("turnstile unavailable after script load"));return}let i=t?.getContainer?.()??null,o=i??document.createElement("div"),a=!i;a?(o.style.position="fixed",o.style.top="-9999px",o.style.left="-9999px",document.body.appendChild(o)):o.replaceChildren();let l,s=()=>{t?.onPending?.(false),l&&window.turnstile?.remove(l),a&&o.remove();};t?.onPending?.(true),l=window.turnstile.render(o,{sitekey:e,action:_c,callback:c=>{n(c),s();},"error-callback":c=>{r(c instanceof Error?c:new Error("Turnstile challenge failed")),s();}});})}function Mh(e,t,n){return e==="recaptcha_v3"?Th(t):Lh(t,n)}function wc(e,t,n){return fetch(`${e}/api/chat/client_id`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({widget_public_id:t,...n?{recaptcha_token:n}:{}})})}async function xo(e,t,n){if(!t)return Ah();let r=Vt(pt(Ut,t))??Eh(t);if(r)return r;try{let i=await wc(e,t),o=!1;if(i.status===400){let l=await i.json();if(zh(l)){o=!0;let s=await Mh(l.provider,l.site_key,n);i=await wc(e,t,s);}else return console.warn("cvzWidget: client_id issuance failed (400)"),null}if(!i.ok)return console.warn(`cvzWidget: client_id issuance failed (${i.status})`),null;Ch(t,o);let a=await i.json();return Ht(pt(Ut,t),a.client_id),Bt(bo),a.client_id}catch(i){return console.warn("cvzWidget: client_id issuance failed",i),null}}async function Sc(e,t,n){if(!t)return null;let r=pt(Ut,t),i=pt(kc,t);if(!Sh(t)){let o=Number(Vt(i)??"0");if(Date.now()-o<36e5)return Bt(r),null}return Ht(i,String(Date.now())),Bt(r),xo(e,t,n)}var Nh="cvz_chat_history";function Rh(e){let t=new TextEncoder().encode(e),n="";return t.forEach(r=>{n+=String.fromCharCode(r);}),btoa(n)}function Dh(e){let t=atob(e),n=Uint8Array.from(t,r=>r.charCodeAt(0));return new TextDecoder().decode(n)}function wo(e=Nh){async function t(r,i){try{localStorage.setItem(e,Rh(JSON.stringify({sessionId:r,messages:i})));}catch{}}async function n(){let r={sessionId:"",messages:[]};try{let i=localStorage.getItem(e);if(!i)return r;let o;try{o=JSON.parse(Dh(i));}catch{o=JSON.parse(i);}return {sessionId:o.sessionId||"",messages:o.messages||[]}}catch{return r}}return {save:t,load:n}}var Ue={rate_limited:"You've reached the usage limit for this assistant. Please try again later.",mic_denied:"Microphone access was blocked. Allow the microphone for this site to talk.",no_mic:"No microphone was found.",unavailable:"Voice is not available right now. Please try again in a moment.",connection_lost:"The voice connection was lost.",mic_muted:"Your microphone was muted by your device.",background_voices:"I can hear other voices in the background. Please move somewhere quieter or closer to the microphone."},Xe=class extends Error{constructor(n,r,i,o=false){super(i??r);this.kind=n;this.userMessage=r;this.unauthorized=o;this.name="VoiceStartError";}kind;userMessage;unauthorized};async function Oh(e){let t=(await e.text().catch(()=>"")).trim();if(!t||t.startsWith("<"))return "";try{let n=JSON.parse(t);if(typeof n=="string")return n.trim();if(n&&typeof n=="object"){let{message:r,error:i}=n;return (typeof r=="string"?r:typeof i=="string"?i:"").trim()}return ""}catch{return t}}async function gr(e,t){let n=await Oh(e),r=`${t} rejected (${e.status})${n?`: ${n}`:""}`;if(e.status===429)return new Xe("rate_limited",n.slice(0,500)||Ue.rate_limited,r);let i=e.status===401||e.status===403;return new Xe("unavailable",Ue.unavailable,r,i)}function Ec(e){let t=e?.name,n=`microphone: ${e instanceof Error?`${e.name}: ${e.message}`:String(e)}`;return t==="NotAllowedError"||t==="SecurityError"?new Xe("mic_denied",Ue.mic_denied,n):t==="NotFoundError"||t==="OverconstrainedError"?new Xe("no_mic",Ue.no_mic,n):new Xe("unavailable",Ue.unavailable,n)}var Fh=["rate_limited","mic_denied","no_mic","unavailable"];function Uh(e){if(e instanceof Xe)return  true;if(!e||typeof e!="object")return  false;let t=e;return t.name==="VoiceStartError"&&typeof t.kind=="string"&&Fh.includes(t.kind)&&typeof t.userMessage=="string"}function Ac(e){return Uh(e)?e:new Xe("unavailable",Ue.unavailable,e instanceof Error?e.message:String(e))}var Je="https://chat.converzen.de",Ic="Hi, how can I help you ?",Bh=5;function Tc(e){return typeof e=="string"&&/^https?:\/\//i.test(e.trim())}function ko(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Pc(e){if(!Array.isArray(e))return [];let t=[];for(let n of e){if(t.length>=Bh)break;if(!n||typeof n!="object")continue;let r=n,i=ko(r.title);!i||!Tc(r.url)||t.push({title:i,url:r.url.trim(),description:ko(r.description),imageUrl:Tc(r.imageUrl)?r.imageUrl.trim():void 0,merchant:ko(r.merchant),sponsored:r.sponsored!==false});}return t}function Lc(e,t={}){let n=t.voiceSessionFactory,r=new Set,i=null,o={getContainer:()=>i,onPending:E=>u({captchaPending:E})},a=Tn(e),l={messages:[],sessionId:null,isOpen:e.autoOpen??false,isLoading:false,isStreaming:false,streamingMessage:"",thinkingMessage:"",activeToolCall:null,captchaPending:false,endUserAuth:(()=>{if(!e.endUserLicensing)return null;let E=a.loadAuth();return Pe(E)?E:null})(),showAuthNudge:false,voiceStatus:"idle",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null,voiceTtsPref:null},s=null,c=false;function p(){r.forEach(E=>E());}function u(E){l={...l,...E},p();}let f={current:false},d=e.persistMessages!==false,m=wo(e.historyKey),y=e.onSaveMessages??(d?m.save:async()=>{}),_=e.onLoadMessages??(d?m.load:async()=>({sessionId:"",messages:[]})),b=null,z=null,C=null,M="",P=null,w="",B=null;function K(){if(!C){let E=e.chatUrl||Je;C=xo(E,e.publicId,o);}return C}async function W(E=false){if(e.apiKey)return {token:e.apiKey,type:"apiKey"};if(!e.getToken)throw new Error("Either apiKey or getToken must be provided");let L=e.getToken;if(!E){let S=z,I=S?.expiresAt==null?null:S.expiresAt<1e12?S.expiresAt*1e3:S.expiresAt;if(S&&(I==null||I>Date.now()+5e3))return {token:S.token,type:"bearer"}}let R=async()=>{let S=await L(await K());return typeof S=="string"?{token:S,expiresAt:void 0}:S},x;try{x=await R();}catch(S){if(!zc(S))throw S;let I=e.chatUrl||Je;C=Promise.resolve(await Sc(I,e.publicId,o)),x=await R();}return z=x,{token:x.token,type:"bearer"}}async function k(E=false){return !E&&Pe(l.endUserAuth)?{token:l.endUserAuth.token,type:"bearer"}:W(E)}function X(){let E=e.persona;return E?typeof E=="string"?{alias:E}:E:null}async function G(){if(Pe(l.endUserAuth))return l.endUserAuth.token;if(!e.apiKey&&e.getToken)return (await W()).token;if(!e.apiKey)throw new Error("Either apiKey or getToken must be provided");let E=e.chatUrl||Je,L=await K(),R=await fetch(`${E}/api/chat/get_token`,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":e.apiKey},body:JSON.stringify({user_id:"voice-widget",media_type:"voice",client_id:L??void 0,persona:X()})});if(!R.ok)throw await gr(R,"voice token request");let x=await R.json();if(!x||typeof x.token!="string")throw new Error("voice token response missing token");return x.token}async function N(E,L){let R=c;if(c=false,!E){u({voiceStage:"idle"});return}f.current=true;let x=l.messages,S=[...x].reverse().find(de=>de.role==="USER"),I={content:E,role:"ASSISTANT",createdAt:new Date().toISOString(),...R?{interrupted:true}:{}},U=[...x,I],q=L||l.sessionId||"";u({messages:U,sessionId:L||l.sessionId,voiceStage:"idle",showAuthNudge:false}),setTimeout(()=>{f.current=false;},0),await y(q,U),g(S?.content??"",I,q);}function $(E){switch(E.type){case "status":u({voiceStage:E.stage});break;case "input":{let L=E.text?.trim();if(!L)break;let R=[...l.messages,{content:L,role:"USER",createdAt:new Date().toISOString()}];if(u({messages:R}),y(l.sessionId||"",R),e.onUserMessage)try{e.onUserMessage({question:L,sessionId:l.sessionId});}catch(x){console.error("cvzWidget: onUserMessage failed",x);}break}case "response":N(E.text,E.session_id);break;case "interrupted":c=true;break;case "tts_state":u({voiceTts:E.enabled});break;case "duck":case "unduck":break;case "notice":{let L=E.code==="background_voices"?e.voiceBackgroundVoicesLabel||Ue.background_voices:E.message;L&&V(L);break}case "error":{c=false;let L=E.code==="rate_limited"&&e.endUserLicensing;V(E.message||"Voice error",{voiceStage:"idle",...L?{showAuthNudge:true}:{}});break}}}function V(E,L={}){let R=[...l.messages,{content:E,role:"SYSTEM",createdAt:new Date().toISOString()}];u({...L,messages:R}),y(l.sessionId||"",R);}function Q(){let E=e.extraContext?.mcp_resources;if(!Array.isArray(E))return;let L=E.filter(R=>typeof R=="string"&&R.length>0);return L.length>0?L:void 0}async function Z(E,L=false){if(!n||s||l.voiceStatus==="connecting"||l.voiceStatus==="connected")return;u({voiceStatus:"connecting",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null}),c=false;let R=false;try{R=Pe(l.endUserAuth);let x=await G(),S=e.chatUrl||Je;s=await n({baseUrl:S,token:x,sessionId:l.sessionId,audioElement:E,tts:l.voiceTtsPref,mcpResources:Q(),audioProcessing:e.voiceAudioProcessing,callbacks:{onStatusChange:I=>u(I==="connected"?{voiceStatus:I}:{voiceStatus:I,voiceStage:"idle"}),onEvent:$,onMicMuted:I=>{I?V(e.voiceMicMutedLabel||Ue.mic_muted,{voiceMicMuted:!0}):u({voiceMicMuted:!1});},onError:I=>{console.warn("cvzVoiceWidget: voice connection failed:",I),s?.stop(),s=null,V(Ue.connection_lost,{voiceError:Ue.connection_lost});}}});}catch(x){s=null;let S=Ac(x);if(S.unauthorized&&R&&!L)return Ae(),u({voiceStatus:"idle"}),Z(E,true);console.warn("cvzVoiceWidget: voice could not start:",S.message);let I={voiceStatus:"failed",voiceStage:"idle",voiceError:S.userMessage};if(S.kind==="rate_limited"&&e.endUserLicensing){u({...I,showAuthNudge:true});return}V(S.userMessage,I);}}function ve(){s&&(s.stop(),s=null),u({voiceStatus:"stopped",voiceStage:"idle",voiceMicMuted:false,voiceTts:null});}function se(E){s?.send({type:"set_tts",enabled:E})?u({voiceTtsPref:E,voiceTts:E}):u({voiceTtsPref:E});}function h(E){if(l.voiceStatus!=="connected"||!s||!s.send({type:"text_input",text:E}))return  false;if(e.onUserMessage)try{e.onUserMessage({question:E,sessionId:l.sessionId});}catch(R){console.error("cvzWidget: onUserMessage failed",R);}let L=[...l.messages,{content:E,role:"USER",createdAt:new Date().toISOString()}];return u({messages:L,voiceStage:"thinking"}),y(l.sessionId||"",L),true}async function fe(E,L,R,x=0){try{let I=await k(x>0),U=e.chatUrl||Je,q=l.sessionId||"",de=xc({baseUrl:U,sessionId:q,message:E.content,persona:e.persona,authToken:I.token,authType:I.type,clientId:await K()??void 0,extraContext:e.extraContext,abortSignal:R.signal}),be="",Se=!1,$e=!1,Re=!1,ue=0,nt=350,Ie=async()=>{if(!ue)return;let me=nt-(Date.now()-ue);me>0&&await new Promise(Te=>setTimeout(Te,me));};for await(let me of de){if(R.signal.aborted)break;switch(me.type){case "session_created":case "session_continued":me.session_id&&me.session_id!==q&&(q=me.session_id,u({sessionId:me.session_id}));break;case "thinking":me.content&&(Re||(ue=Date.now()),Re=!0,w+=me.content,B||(B=requestAnimationFrame(()=>{let Te=w;w="",B=null,u({thinkingMessage:l.thinkingMessage+Te});})));break;case "tool_call_started":me.name&&(await Ie(),Re=!0,ue=Date.now(),u({activeToolCall:me.name}));break;case "token":me.content&&(Re&&(await Ie(),Re=!1,ue=0,w="",u({thinkingMessage:"",activeToolCall:null})),M+=me.content,be+=me.content,P||(P=requestAnimationFrame(()=>{let Te=M;M="",P=null,u({streamingMessage:l.streamingMessage+Te});})));break;case "done":{if(be&&q){f.current=!0;let Te={content:be,role:"ASSISTANT",createdAt:new Date().toISOString(),sources:me.sources},rt=[...L,Te];u({messages:rt,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1,showAuthNudge:!1}),w="",setTimeout(()=>{f.current=!1;},0),await y(q,rt),g(E.content,Te,q);}else u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),w="";b=null;return}case "error":{let Te=me.code||"",rt=me.message||"",So=x===0&&Pe(l.endUserAuth);if((Te==="auth_failed"||rt.includes("401")||rt.includes("403")||rt.includes("Unauthorized")||rt.includes("Forbidden"))&&x<1&&(e.getToken&&!e.apiKey||So)){z=null,So&&Ae(),Se=!0;break}if(Te==="session_expired"&&q&&x<1){u({sessionId:null}),$e=!0;break}if(Te==="rate_limited"&&e.endUserLicensing){u({showAuthNudge:!0,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),w="",b=null;return}let Gc={content:rt||"An error occurred",role:"SYSTEM",createdAt:new Date().toISOString()},Co=[...L,Gc];u({messages:Co,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),w="",await y(q||"",Co),b=null;return}}}if((Se||$e)&&x<1)return fe(E,L,R,x+1);!R.signal.aborted&&!Se&&!$e&&(u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),w="",b=null);}catch(I){let U=x===0&&Pe(l.endUserAuth);if(I instanceof Error&&(I.message.includes("401")||I.message.includes("403"))&&x<1&&(e.getToken&&!e.apiKey||U))return z=null,U&&Ae(),fe(E,L,R,x+1);throw I}}function _e(E,L){if(L.length===0)return;let R=l.messages.indexOf(E);if(R===-1)return;let x=l.messages.slice();x[R]={...E,cards:L},u({messages:x}),y(l.sessionId||"",x).catch(S=>console.error("cvzWidget: failed to save cards",S));}function g(E,L,R){let x=e.onAssistantMessage;x&&Promise.resolve().then(()=>x({question:E,answer:L.content,sessionId:R})).then(S=>_e(L,Pc(S))).catch(S=>console.error("cvzWidget: onAssistantMessage failed",S));}function O(E){let L=[...l.messages].reverse().find(R=>R.role==="ASSISTANT");L&&_e(L,Pc(E));}async function ee(E){if(!E.trim()||l.isStreaming||h(E.trim()))return;b&&b.abort();let L={content:E.trim(),role:"USER",createdAt:new Date().toISOString()};if(e.onUserMessage)try{e.onUserMessage({question:L.content,sessionId:l.sessionId});}catch(x){console.error("cvzWidget: onUserMessage failed",x);}let R=[...l.messages,L];u({messages:R,isLoading:true,isStreaming:true,streamingMessage:"",thinkingMessage:"",activeToolCall:null}),w="";try{let x=new AbortController;b=x,await fe(L,R,x);}catch(x){if(x instanceof Error&&x.name==="AbortError"){u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),w="",b=null;return}let S={content:`Error: ${x instanceof Error?x.message:"Failed to send message"}`,role:"SYSTEM",createdAt:new Date().toISOString()},I=[...R,S];u({messages:I,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),w="",await y(l.sessionId||"",I),b=null;}}async function ie(){b&&(b.abort(),b=null),u({messages:[{content:e.initialGreeting||Ic,role:"SYSTEM",createdAt:new Date().toISOString()}],streamingMessage:"",thinkingMessage:"",activeToolCall:null,sessionId:null,isStreaming:false,isLoading:false}),w="",await y("",[]);}function Qe(){u({isOpen:true}),K();}function ce(){u({isOpen:false});}function Ze(E){a.saveAuth(E),Ee(E);}function Ee(E){tt();let L=l.showAuthNudge&&s!==null,R=l.endUserAuth;u({endUserAuth:E,showAuthNudge:false}),R&&R.email!==E.email?Ne():L&&ve();}function Ne(){s&&ve(),ie();}function Ae(){a.clearAuth(),u({endUserAuth:null,showAuthNudge:false});}function jt(){tt(),a.forget(),u({endUserAuth:null,showAuthNudge:false}),Ne();}function mn(E){if(E.key!==a.authKey)return;let L=a.loadAuth();Pe(L)?Ee(L):l.endUserAuth&&(u({endUserAuth:null,showAuthNudge:false}),Pn()===null&&Ne());}let et=null;function tt(){et?.abort(),et=null,a.clearPendingLogin();}async function At(E){let L=new AbortController;et=L;let R=e.chatUrl||Je,x=await Rr(R,E.pendingId,L.signal);return x.status==="aborted"||(x.status==="verified"?Ze({token:x.chat_token,expiresAt:x.expires_at,email:x.email??E.email}):x.status==="timed_out"&&tt()),x.status}async function yr(E,L){let R=e.chatUrl||Je,x=await W(),S=x.type==="apiKey"?await K():null,I=await ia(R,x,E,X(),e.locale,S);tt();let U={pendingId:I,email:E,startedAt:Date.now()};return a.savePendingLogin(U),L?.(),At(U)}async function hn(E,L){let R=window.open("","_blank");R&&(R.opener=null);try{let x=e.chatUrl||Je,S=E&&Pe(l.endUserAuth)?l.endUserAuth:null,I=S?{token:S.token,type:"bearer"}:await W(),U=I.type==="apiKey"?await K():null,{url:q,pendingId:de}=await oa(x,I,window.location.href,X(),e.locale,U),be=de?{pendingId:de,email:"",startedAt:Date.now()}:null;return be&&(tt(),a.savePendingLogin(be)),R?R.location.href=q:window.location.href=q,L?.(),be?await At(be):"opened"}catch(x){throw R?.close(),E&&x.status===401&&Ae(),x}}function gn(){l.showAuthNudge&&u({showAuthNudge:false});}function br(E){i=E;}if((async()=>{try{let E=await _(),L=[],R=null;E&&typeof E=="object"&&"messages"in E&&"sessionId"in E?(L=E.messages||[],R=E.sessionId||null):Array.isArray(E)&&(L=E),L.length===0&&(L=[{content:e.initialGreeting||Ic,role:"SYSTEM",createdAt:new Date().toISOString()}]),u({sessionId:R,messages:L});}catch(E){console.error("Failed to load messages:",E);}})(),e.endUserLicensing){typeof window<"u"&&window.addEventListener?.("storage",mn);let E=a.loadPendingLogin();E&&!l.endUserAuth&&At(E);let L=a.loadPendingCheckout();if(L){let R=e.chatUrl||Je;Rr(R,L.pendingId).finally(()=>{a.clearPendingCheckout();});}}function xr(){typeof window<"u"&&window.removeEventListener?.("storage",mn),et?.abort(),et=null,s&&(s.stop(),s=null),b&&(b.abort(),b=null),P&&(cancelAnimationFrame(P),P=null),B&&(cancelAnimationFrame(B),B=null);}return {getState:()=>l,subscribe(E){return r.add(E),()=>r.delete(E)},sendMessage:ee,open:Qe,close:ce,clearHistory:ie,authenticateEndUser:Ze,deauthenticateEndUser:Ae,signOutEndUser:jt,loginEndUser:yr,openAccountPage:hn,dismissAuthNudge:gn,getTenantAuthToken:W,setCaptchaContainer:br,addCards:O,startVoice:E=>Z(E),stopVoice:ve,setVoiceTts:se,isFinalizingRef:f,dispose:xr}}var Vh=/^(speakerphone|headset earpiece)$/,Hh=/speakerphone|conference|\bspeak ?\d|freisprechtelefon/,jh=/head(set|phone)|earphone|earbud|ear ?pods|air ?pods|\bbuds\b|hands-?free|kopfh(ö|oe)rer|ohrh(ö|oe)rer|freisprech|casque|auricular|cuffie|\bw[hf]-\d|bluetooth/,$h=/built-?in|internal|intern(es|e)?\b|integriert|(macbook|imac|iphone|ipad).*mi[ck]|microphone array|mikrofonarray|realtek|digital microphone/,Wh=/webcam|camera|kamera|\busb\b|\byeti\b|\br(ø|o)de\b/;function _o(e){let t=(e??"").trim().toLowerCase().replace(/^(default|communications|standard|kommunikation) - /,"");return Vh.test(t)?"built_in":Hh.test(t)?"external":jh.test(t)?"headset":$h.test(t)?"built_in":Wh.test(t)?"external":"unknown"}function Mc(){let e=navigator,t=e.userAgent??"";return /iPad|Tablet/.test(t)||/Macintosh/.test(t)&&e.maxTouchPoints>1?"tablet":e.userAgentData?.mobile||/iPhone|Mobile/.test(t)?"phone":/Android/.test(t)?"tablet":"computer"}var qh=1e3;async function Nc(e,t){let n=[];try{n=(await Promise.race([navigator.mediaDevices.enumerateDevices(),new Promise(y=>setTimeout(()=>y([]),qh))])).filter(y=>y.kind==="audioinput");}catch{}let r=m=>m.deviceId==="default"||m.deviceId==="communications",i=n.filter(m=>!r(m)),o=i.map(m=>_o(m.label)),a=_o(e.label);if(a!=="unknown")return {kind:a,guessed:false,inputs:o};let l=e.getSettings?.()??{},s=n.find(m=>m.deviceId===(l.deviceId||"default")),c=l.groupId||s?.groupId,u=i.filter(m=>m===s||c&&m.groupId===c).map(m=>_o(m.label)).find(m=>m!=="unknown");if(u)return {kind:u,guessed:false,inputs:o};if(t!=="computer"&&o.includes("headset"))return {kind:"headset",guessed:true,inputs:o};let f=new Set(o),[d]=f;return f.size===1&&d&&d!=="unknown"?{kind:d,guessed:true,inputs:o}:{kind:"unknown",guessed:false,inputs:o}}var Kh=1500;async function Yh(e){let t=e.getSettings?.()??{},n=i=>i===void 0?void 0:!!i,r=Mc();return {device:r,...await Nc(e,r),echo_cancellation:n(t.echoCancellation),noise_suppression:n(t.noiseSuppression),auto_gain_control:n(t.autoGainControl)}}function Rc({track:e,report:t,onMicMuted:n,log:r}){let i=Date.now(),o=new AbortController,{signal:a}=o,l=false,s=null,c=false,p,u=false,f=(_,b)=>{r(`client event: ${_}`),t({type:"client_event",event:_,call_ms:Date.now()-i,...b?{mic:b}:{}});},d=async()=>{if(!(l||c||s||document.visibilityState!=="visible")){if(!navigator.wakeLock){f("wake_lock_failed");return}c=true;try{let _=await navigator.wakeLock.request("screen");if(l){_.release().catch(()=>{});return}s=_,f("wake_lock_on"),_.addEventListener("release",()=>{s===_&&(s=null),l||f("wake_lock_off");});}catch(_){r(`wake lock refused: ${String(_)}`),l||f("wake_lock_failed");}finally{c=false;}}},m=()=>{u||p!==void 0||(p=setTimeout(()=>{p=void 0,u=true,n?.(true);},Kh));},y=()=>{clearTimeout(p),p=void 0,u&&(u=false,n?.(false));};return e&&(Yh(e).then(_=>{l||f("mic_settings",_);}),e.addEventListener("mute",()=>{f("mic_muted"),m();},{signal:a}),e.addEventListener("unmute",()=>{f("mic_unmuted"),y();},{signal:a}),e.addEventListener("ended",()=>{f("mic_ended"),m();},{signal:a}),e.muted&&(f("mic_muted"),m())),document.addEventListener("visibilitychange",()=>{let _=document.visibilityState==="visible";f(_?"page_visible":"page_hidden"),_&&d();},{signal:a}),d(),()=>{if(l)return;l=true,o.abort(),clearTimeout(p);let _=s;s=null,_?.release().catch(()=>{});}}function Gh(e){let t=Object.entries({echoCancellation:e?.echoCancellation,noiseSuppression:e?.noiseSuppression,autoGainControl:e?.autoGainControl}).filter(([,n])=>typeof n=="boolean");return t.length>0?Object.fromEntries(t):true}var Xh=20;async function Dc(e){let{baseUrl:t,token:n,sessionId:r,audioElement:i,tts:o,mcpResources:a,audioProcessing:l,callbacks:s}=e,c=w=>s.onLog?.(w),p;try{p=await navigator.mediaDevices.getUserMedia({audio:Gh(l)});}catch(w){throw Ec(w)}let u=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]}),f=false,d,m=()=>{if(!f){f=true,d?.();try{u.close();}catch{}if(p.getTracks().forEach(w=>{try{w.stop();}catch{}}),i)try{i.srcObject=null;}catch{}}};u.oniceconnectionstatechange=()=>{let w=u.iceConnectionState;c(`ICE: ${w}`),w==="connected"||w==="completed"?s.onStatusChange("connected"):(w==="failed"||w==="disconnected")&&(s.onStatusChange("failed"),s.onError(`ICE ${w}`));},u.ontrack=w=>{c("remote audio track received"),i&&(i.srcObject=w.streams[0]);},p.getAudioTracks().forEach(w=>u.addTrack(w,p));let y=u.createDataChannel("events"),_=[];y.onopen=()=>{c("events data channel open"),_.splice(0).forEach(w=>P(w));},y.onclose=()=>c("events data channel closed"),y.onmessage=w=>{if(typeof w.data=="string")try{s.onEvent(JSON.parse(w.data));}catch(B){c(`bad data-channel message: ${String(B)}`);}};let b=await u.createOffer();await u.setLocalDescription(b);let z=(r??"").trim()||null,C=await fetch(`${t}/api/voice/webrtc/offer`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({sdp:b.sdp,session_id:z,...typeof o=="boolean"?{tts:o}:{},...a&&a.length>0?{mcp_resources:a}:{}})});if(!C.ok)throw m(),await gr(C,"voice offer");let M=await C.json();await u.setRemoteDescription({type:"answer",sdp:M.sdp}),c("remote description set - ICE checks starting");function P(w){if(f||y.readyState!=="open")return  false;try{return y.send(JSON.stringify(w)),!0}catch(B){return c(`data-channel send failed: ${String(B)}`),false}}return f||(d=Rc({track:p.getAudioTracks()[0],report:w=>{!P(w)&&y.readyState==="connecting"&&_.length<Xh&&_.push(w);},onMicMuted:s.onMicMuted,log:c})),{stop:m,send:P}}var vr=null;function Oc(){return vr}function Fc(e){let t=En(()=>Lc(e,{voiceSessionFactory:Dc}),[e]),n=Qa(t.subscribe,t.getState);return Ce(()=>(vr=t,()=>{vr===t&&(vr=null),t.dispose();}),[t]),{...n,sendMessage:t.sendMessage,open:t.open,close:t.close,clearHistory:t.clearHistory,authenticateEndUser:t.authenticateEndUser,deauthenticateEndUser:t.deauthenticateEndUser,signOutEndUser:t.signOutEndUser,loginEndUser:t.loginEndUser,openAccountPage:t.openAccountPage,dismissAuthNudge:t.dismissAuthNudge,getTenantAuthToken:t.getTenantAuthToken,setCaptchaContainer:t.setCaptchaContainer,addCards:t.addCards,startVoice:t.startVoice,stopVoice:t.stopVoice,setVoiceTts:t.setVoiceTts,isFinalizingRef:t.isFinalizingRef,dispose:t.dispose}}var Jh=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"})}),Qh=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"})}),Uc=({active:e,connecting:t,onClick:n,label:r,darkMode:i})=>v("button",{type:"button",onClick:n,title:r||(e?"Stop voice":"Talk"),"aria-label":r||(e?"Stop voice":"Talk"),className:`cvz-flex cvz-items-center cvz-justify-center cvz-w-11 cvz-h-11 cvz-rounded-full cvz-shrink-0 cvz-transition-colors cvz-shadow-sm ${e?"cvz-bg-red-600 cvz-text-white hover:cvz-bg-red-700":i?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200"} ${t?"cvz-animate-pulse":""}`,children:e?v(Qh,{}):v(Jh,{})}),Zh=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"})}),eg=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"})}),Bc=({enabled:e,onToggle:t,disabled:n,muteLabel:r,unmuteLabel:i,darkMode:o})=>{let a=e?r||"Mute spoken replies":i||"Speak replies";return v("button",{type:"button",onClick:t,disabled:n,title:a,"aria-label":a,"aria-pressed":!e,className:`cvz-flex cvz-items-center cvz-justify-center cvz-w-11 cvz-h-11 cvz-rounded-full cvz-shrink-0 cvz-transition-colors cvz-shadow-sm disabled:cvz-opacity-50 ${e?o?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200":o?"cvz-bg-amber-500/20 cvz-text-amber-300 hover:cvz-bg-amber-500/30":"cvz-bg-amber-100 cvz-text-amber-700 hover:cvz-bg-amber-200"}`,children:e?v(Zh,{}):v(eg,{})})},tg={idle:"",listening:"Listening",transcribing:"Transcribing",thinking:"Thinking",speaking:"Speaking"},Vc=({status:e,stage:t,darkMode:n,error:r,micMuted:i})=>{let o;if(e==="connecting")o="Connecting";else if(e==="failed")o="Voice error";else if(e==="connected"&&i)o="Mic muted";else if(e==="connected")o=tg[t]||"Connected";else return null;return v("span",{title:e==="failed"&&r?r:void 0,className:`cvz-rounded-full cvz-px-2.5 cvz-py-1 cvz-text-[11px] cvz-font-medium cvz-whitespace-nowrap ${e==="failed"?"cvz-bg-red-500/20 cvz-text-red-100":n?"cvz-bg-white/10 cvz-text-gray-100":"cvz-bg-white/20 cvz-text-white"}`,children:o})};var Hc="cvz_voice_consent";function jc(e){try{return localStorage.getItem(Hc)===e.version}catch{return  false}}function $c(e){try{localStorage.setItem(Hc,e.version);}catch{}}var Wc=({consent:e,onAccept:t,onCancel:n,darkMode:r})=>v("div",{role:"dialog","aria-label":e.title,className:`cvz-px-4 cvz-py-3 cvz-text-sm cvz-border-t cvz-overflow-y-auto cvz-shrink-0 ${r?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100":"cvz-bg-amber-50 cvz-border-amber-200 cvz-text-gray-800"}`,style:{maxHeight:"60%"},children:[v("p",{className:"cvz-font-semibold",children:e.title}),v("p",{className:"cvz-mt-1",children:e.text}),e.privacyUrl&&v("p",{className:"cvz-mt-1",children:v("a",{href:e.privacyUrl,target:"_blank",rel:"noopener",className:"cvz-underline",children:e.privacyLabel||"Privacy policy"})}),v("div",{className:"cvz-mt-3 cvz-flex cvz-gap-2",children:[v("button",{type:"button",onClick:t,className:"cvz-px-4 cvz-py-2 cvz-rounded-full cvz-font-medium cvz-bg-blue-600 cvz-text-white hover:cvz-bg-blue-700",children:e.acceptLabel}),v("button",{type:"button",onClick:n,className:`cvz-px-4 cvz-py-2 cvz-rounded-full cvz-font-medium ${r?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200"}`,children:e.cancelLabel})]})]}),qc=({text:e,darkMode:t})=>v("div",{role:"status",className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-gap-2 cvz-shrink-0 ${t?"cvz-bg-gray-800 cvz-text-gray-100":"cvz-bg-amber-50 cvz-text-gray-800"}`,children:[v("span",{className:"cvz-w-2 cvz-h-2 cvz-rounded-full cvz-bg-red-600 cvz-animate-pulse cvz-shrink-0"}),v("span",{children:e})]});var ng=({config:e})=>{let t=Fc(e),n=dt(null),r=t.voiceStatus==="connecting"||t.voiceStatus==="connected",i=t.voiceStatus==="connected"&&t.voiceTts!==null?t.voiceTts:t.voiceTtsPref??true,o=e.voiceConsent,[a,l]=he(false),s=()=>{o&&!jc(o)?l(true):t.startVoice(n.current);},c=()=>{o&&($c(o),l(false),t.startVoice(n.current));},p=()=>{r?t.stopVoice():s();},u=dt(false);return Ce(()=>{e.voiceAutoStart&&(t.isOpen&&!u.current&&t.voiceStatus==="idle"&&(u.current=true,s()),t.isOpen||(u.current=false));},[t.isOpen,e.voiceAutoStart]),v(bc,{config:e,core:t,headerAccessory:v(Vc,{status:t.voiceStatus,stage:t.voiceStage,darkMode:e.darkMode,error:t.voiceError,micMuted:t.voiceMicMuted}),inputAccessory:v(ye,{children:[v(Uc,{active:r,connecting:t.voiceStatus==="connecting",onClick:p,label:e.voiceButtonLabel,darkMode:e.darkMode}),v(Bc,{enabled:i,onToggle:()=>t.setVoiceTts(!i),disabled:t.voiceStatus==="connecting",muteLabel:e.voiceMuteLabel,unmuteLabel:e.voiceUnmuteLabel,darkMode:e.darkMode})]}),inputNotice:o&&r?v(qc,{text:o.recordingLabel,darkMode:e.darkMode}):o&&a?v(Wc,{consent:o,onAccept:c,onCancel:()=>l(false),darkMode:e.darkMode}):null,footer:v("audio",{ref:n,autoPlay:true,style:{display:"none"}})})},Kc=ng;var rg="cvz-voice-widget-host",zo=class{hostElement=null;root=null;buildId="7fd8174-2026-12-30T15:50:55.694Z";init(t){if(this.hostElement){console.warn("cvzVoiceWidget is already initialized.");return}console.log("init: Initializing cvzVoiceWidget...",this.buildId),{hostElement:this.hostElement,root:this.root}=Wo(t,Kc,rg);}addCards(t){let n=Oc();if(!n){console.warn("addCards: cvzVoiceWidget is not initialized.");return}n.addCards(t);}hide(){if(!this.hostElement){console.warn("hide: cvzVoiceWidget is not initialized.");return}this.root&&(Yt(null,this.root),this.root=null),this.hostElement&&(this.hostElement.remove(),this.hostElement=null);}},Yc=new zo;typeof window<"u"&&(window.cvzVoiceWidget=Yc);var bC=Yc;
return bC;})();