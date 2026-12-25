(function(){'use strict';var Nc=Object.create;var hr=Object.defineProperty;var Dc=Object.getOwnPropertyDescriptor;var Oc=Object.getOwnPropertyNames;var Fc=Object.getPrototypeOf,Uc=Object.prototype.hasOwnProperty;var Wt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},yo=(e,t)=>{for(var n in t)hr(e,n,{get:t[n],enumerable:true});},Bc=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Oc(t))!Uc.call(e,i)&&i!==n&&hr(e,i,{get:()=>t[i],enumerable:!(r=Dc(t,i))||r.enumerable});return e};var bo=(e,t,n)=>(n=e!=null?Nc(Fc(e)):{},Bc(hr(n,"default",{value:e,enumerable:true}),e));var ka=Wt((uv,wa)=>{"use strict";var va=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,gu=/\n/g,vu=/^\s*/,yu=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,bu=/^:\s*/,xu=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,wu=/^[;\s]*/,ku=/^\s+|\s+$/g,_u=`
`,ya="/",ba="*",dt="",zu="comment",Su="declaration";function Cu(e,t){if(typeof e!="string")throw new TypeError("First argument must be a string");if(!e)return [];t=t||{};var n=1,r=1;function i(h){var v=h.match(gu);v&&(n+=v.length);var w=h.lastIndexOf(_u);r=~w?h.length-w:r+h.length;}function o(){var h={line:n,column:r};return function(v){return v.position=new a(h),c(),v}}function a(h){this.start=h,this.end={line:n,column:r},this.source=t.source;}a.prototype.content=e;function l(h){var v=new Error(t.source+":"+n+":"+r+": "+h);if(v.reason=h,v.filename=t.source,v.line=n,v.column=r,v.source=e,!t.silent)throw v}function s(h){var v=h.exec(e);if(v){var w=v[0];return i(w),e=e.slice(w.length),v}}function c(){s(vu);}function p(h){var v;for(h=h||[];v=u();)v!==!1&&h.push(v);return h}function u(){var h=o();if(!(ya!=e.charAt(0)||ba!=e.charAt(1))){for(var v=2;dt!=e.charAt(v)&&(ba!=e.charAt(v)||ya!=e.charAt(v+1));)++v;if(v+=2,dt===e.charAt(v-1))return l("End of comment missing");var w=e.slice(2,v-2);return r+=2,i(w),e=e.slice(v),r+=2,h({type:zu,comment:w})}}function f(){var h=o(),v=s(yu);if(v){if(u(),!s(bu))return l("property missing ':'");var w=s(xu),y=h({type:Su,property:xa(v[0].replace(va,dt)),value:w?xa(w[0].replace(va,dt)):dt});return s(wu),y}}function m(){var h=[];p(h);for(var v;v=f();)v!==!1&&(h.push(v),p(h));return h}return c(),m()}function xa(e){return e?e.replace(ku,dt):dt}wa.exports=Cu;});var _a=Wt(Jt=>{"use strict";var Eu=Jt&&Jt.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(Jt,"__esModule",{value:!0});Jt.default=Tu;var Iu=Eu(ka());function Tu(e,t){let n=null;if(!e||typeof e!="string")return n;let r=(0,Iu.default)(e),i=typeof t=="function";return r.forEach(o=>{if(o.type!=="declaration")return;let{property:a,value:l}=o;i?t(a,l,o):l&&(n=n||{},n[a]=l);}),n}});var Sa=Wt(Rn=>{"use strict";Object.defineProperty(Rn,"__esModule",{value:!0});Rn.camelCase=void 0;var Au=/^--[a-zA-Z0-9_-]+$/,Pu=/-([a-z])/g,Lu=/^[^-]+$/,Mu=/^-(webkit|moz|ms|o|khtml)-/,Ru=/^-(ms)-/,Nu=function(e){return !e||Lu.test(e)||Au.test(e)},Du=function(e,t){return t.toUpperCase()},za=function(e,t){return "".concat(t,"-")},Ou=function(e,t){return t===void 0&&(t={}),Nu(e)?e:(e=e.toLowerCase(),t.reactCompat?e=e.replace(Ru,za):e=e.replace(Mu,za),e.replace(Pu,Du))};Rn.camelCase=Ou;});var Ea=Wt((Br,Ca)=>{"use strict";var Fu=Br&&Br.__importDefault||function(e){return e&&e.__esModule?e:{default:e}},Uu=Fu(_a()),Bu=Sa();function Ur(e,t){var n={};return !e||typeof e!="string"||(0,Uu.default)(e,function(r,i){r&&i&&(n[(0,Bu.camelCase)(r,t)]=i);}),n}Ur.default=Ur;Ca.exports=Ur;});var fs=Wt((Z0,ps)=>{"use strict";var or=Object.prototype.hasOwnProperty,us=Object.prototype.toString,is=Object.defineProperty,os=Object.getOwnPropertyDescriptor,as=function(t){return typeof Array.isArray=="function"?Array.isArray(t):us.call(t)==="[object Array]"},ls=function(t){if(!t||us.call(t)!=="[object Object]")return !1;var n=or.call(t,"constructor"),r=t.constructor&&t.constructor.prototype&&or.call(t.constructor.prototype,"isPrototypeOf");if(t.constructor&&!n&&!r)return !1;var i;for(i in t);return typeof i>"u"||or.call(t,i)},ss=function(t,n){is&&n.name==="__proto__"?is(t,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):t[n.name]=n.newValue;},cs=function(t,n){if(n==="__proto__")if(or.call(t,n)){if(os)return os(t,n).value}else return;return t[n]};ps.exports=function e(){var t,n,r,i,o,a,l=arguments[0],s=1,c=arguments.length,p=!1;for(typeof l=="boolean"&&(p=l,l=arguments[1]||{},s=2),(l==null||typeof l!="object"&&typeof l!="function")&&(l={});s<c;++s)if(t=arguments[s],t!=null)for(n in t)r=cs(l,n),i=cs(t,n),l!==i&&(p&&i&&(ls(i)||(o=as(i)))?(o?(o=!1,a=r&&as(r)?r:[]):a=r&&ls(r)?r:{},ss(l,{name:n,newValue:e(p,a,i)})):typeof i<"u"&&ss(l,{name:n,newValue:i}));return l};});var xn,B,zo,tt,xo,So,Co,gr,hn,$t,Eo,br,vr,yr,vn={},yn=[],Hc=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,qt=Array.isArray;function Ye(e,t){for(var n in t)e[n]=t[n];return e}function xr(e){e&&e.parentNode&&e.parentNode.removeChild(e);}function Be(e,t,n){var r,i,o,a={};for(o in t)o=="key"?r=t[o]:o=="ref"?i=t[o]:a[o]=t[o];if(arguments.length>2&&(a.children=arguments.length>3?xn.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)a[o]===void 0&&(a[o]=e.defaultProps[o]);return gn(e,a,r,i,null)}function gn(e,t,n,r,i){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++zo,__i:-1,__u:0};return i==null&&B.vnode!=null&&B.vnode(o),o}function we(e){return e.children}function Re(e,t){this.props=e,this.context=t;}function ut(e,t){if(t==null)return e.__?ut(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ut(e):null}function Wc(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],i=[],o=Ye({},t);o.__v=t.__v+1,B.vnode&&B.vnode(o),wr(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??ut(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,Lo(r,o,i),t.__e=t.__=null,o.__e!=n&&Io(o);}}function Io(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Io(e)}function wo(e){(!e.__d&&(e.__d=true)&&tt.push(e)&&!bn.__r++||xo!=B.debounceRendering)&&((xo=B.debounceRendering)||So)(bn);}function bn(){try{for(var e,t=1;tt.length;)tt.length>t&&tt.sort(Co),e=tt.shift(),t=tt.length,Wc(e);}finally{tt.length=bn.__r=0;}}function To(e,t,n,r,i,o,a,l,s,c,p){var u,f,m,h,v,w,y=r&&r.__k||yn,S=t.length;for(s=$c(n,t,y,s,S),u=0;u<S;u++)(m=n.__k[u])!=null&&(f=m.__i!=-1&&y[m.__i]||vn,m.__i=u,w=wr(e,m,f,i,o,a,l,s,c,p),h=m.__e,m.ref&&f.ref!=m.ref&&(f.ref&&kr(f.ref,null,m),p.push(m.ref,m.__c||h,m)),v==null&&h!=null&&(v=h),4&m.__u?(s=Ao(m,s,e),f.__e&&(f.__e=null)):typeof m.type=="function"&&w!==void 0?s=w:h&&(s=h.nextSibling),m.__u&=-7);return n.__e=v,s}function $c(e,t,n,r,i){var o,a,l,s,c,p=n.length,u=p,f=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=gn(null,a,null,null,null):qt(a)?a=e.__k[o]=gn(we,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=gn(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,s=o+f,a.__=e,a.__b=e.__b+1,l=null,(c=a.__i=qc(a,n,s,u))!=-1&&(u--,(l=n[c])&&(l.__u|=2)),l==null||l.__v==null?(c==-1&&(i>p?f--:i<p&&f++),typeof a.type!="function"&&(a.__u|=4)):c!=s&&(c==s-1?f--:c==s+1?f++:(c>s?f--:f++,a.__u|=4))):e.__k[o]=null;if(u)for(o=0;o<p;o++)(l=n[o])!=null&&(2&l.__u)==0&&(l.__e==r&&(r=ut(l)),Ro(l,l));return r}function Ao(e,t,n){var r,i;if(typeof e.type=="function"){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=Ao(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=ut(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Yt(e,t){return t=t||[],e==null||typeof e=="boolean"||(qt(e)?e.some(function(n){Yt(n,t);}):t.push(e)),t}function qc(e,t,n,r){var i,o,a,l=e.key,s=e.type,c=t[n],p=c!=null&&(2&c.__u)==0;if(c===null&&l==null||p&&l==c.key&&s==c.type)return n;if(r>(p?1:0)){for(i=n-1,o=n+1;i>=0||o<t.length;)if((c=t[a=i>=0?i--:o++])!=null&&(2&c.__u)==0&&l==c.key&&s==c.type)return a}return  -1}function ko(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Hc.test(t)?n:n+"px";}function dn(e,t,n,r,i){var o,a;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else {if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||ko(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||ko(e.style,t,n[t]);}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Eo,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[$t]=r[$t]:(n[$t]=br,e.addEventListener(t,o?yr:vr,o)):e.removeEventListener(t,o?yr:vr,o);else {if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===false&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n));}}function _o(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[hn]==null)t[hn]=br++;else if(t[hn]<n[$t])return;return n(B.event?B.event(t):t)}}}function wr(e,t,n,r,i,o,a,l,s,c){var p,u,f,m,h,v,w,y,S,_,M,A,x,U,q,W,k=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(s=!!(32&n.__u),o=[l=t.__e=n.__e]),(p=B.__b)&&p(t);e:if(typeof k=="function"){u=a.length;try{if(S=t.props,_=k.prototype&&k.prototype.render,M=(p=k.contextType)&&r[p.__c],A=p?M?M.props.value:p.__:r,n.__c?y=(f=t.__c=n.__c).__=f.__E:(_?t.__c=f=new k(S,A):(t.__c=f=new Re(S,A),f.constructor=k,f.render=Kc),M&&M.sub(f),f.state||(f.state={}),f.__n=r,m=f.__d=!0,f.__h=[],f._sb=[]),_&&f.__s==null&&(f.__s=f.state),_&&k.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=Ye({},f.__s)),Ye(f.__s,k.getDerivedStateFromProps(S,f.__s))),h=f.props,v=f.state,f.__v=t,m)_&&k.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),_&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else {if(_&&k.getDerivedStateFromProps==null&&S!==h&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(S,A),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(S,f.__s,A)===!1){t.__v!=n.__v&&(f.props=S,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(Z){Z&&(Z.__=t);}),yn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&a.push(f),l=ut(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(S,f.__s,A),_&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(h,v,w);});}if(f.context=A,f.props=S,f.__P=e,f.__e=!1,x=B.__r,U=0,_)f.state=f.__s,f.__d=!1,x&&x(t),p=f.render(f.props,f.state,f.context),yn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,x&&x(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++U<25);f.state=f.__s,f.getChildContext!=null&&(r=Ye(Ye({},r),f.getChildContext())),_&&!m&&f.getSnapshotBeforeUpdate!=null&&(w=f.getSnapshotBeforeUpdate(h,v)),q=p!=null&&p.type===we&&p.key==null?Mo(p.props.children):p,l=To(e,qt(q)?q:[q],t,n,r,i,o,a,l,s,c),f.base=t.__e,t.__u&=-161,f.__h.length&&a.push(f),y&&(f.__E=f.__=null);}catch(Z){if(a.length=u,t.__v=null,s||o!=null){if(Z.then){for(t.__u|=s?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;o!=null&&(o[o.indexOf(l)]=null),t.__e=l;}else if(o!=null)for(W=o.length;W--;)xr(o[W]);}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),Z.then||Po(t),B.__e(Z,t,n);}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=Yc(n.__e,t,n,r,i,o,a,s,c);return (p=B.diffed)&&p(t),128&t.__u?void 0:l}function Po(e){e&&(e.__c&&(e.__c.__e=true),e.__k&&e.__k.some(Po));}function Lo(e,t,n){for(var r=0;r<n.length;r++)kr(n[r],n[++r],n[++r]);B.__c&&B.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i);});}catch(o){B.__e(o,i.__v);}});}function Mo(e){return typeof e!="object"||e==null||e.__b>0?e:qt(e)?e.map(Mo):e.constructor!==void 0?null:Ye({},e)}function Yc(e,t,n,r,i,o,a,l,s){var c,p,u,f,m,h,v,w=n.props||vn,y=t.props,S=t.type;if(S=="svg"?i="http://www.w3.org/2000/svg":S=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(c=0;c<o.length;c++)if((m=o[c])&&"setAttribute"in m==!!S&&(S?m.localName==S:m.nodeType==3)){e=m,o[c]=null;break}}if(e==null){if(S==null)return document.createTextNode(y);e=document.createElementNS(i,S,y.is&&y),l&&(B.__m&&B.__m(t,o),l=false),o=null;}if(S==null)w===y||l&&e.data==y||(e.data=y);else {if(o=S=="textarea"&&y.defaultValue!=null?null:o&&xn.call(e.childNodes),!l&&o!=null)for(w={},c=0;c<e.attributes.length;c++)w[(m=e.attributes[c]).name]=m.value;for(c in w)m=w[c],c=="dangerouslySetInnerHTML"?u=m:c=="children"||c in y||c=="value"&&"defaultValue"in y||c=="checked"&&"defaultChecked"in y||dn(e,c,null,m,i);for(c in y)m=y[c],c=="children"?f=m:c=="dangerouslySetInnerHTML"?p=m:c=="value"?h=m:c=="checked"?v=m:l&&typeof m!="function"||w[c]===m||dn(e,c,m,w[c],i);if(p)l||u&&(p.__html==u.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(u&&(e.innerHTML=""),To(t.type=="template"?e.content:e,qt(f)?f:[f],t,n,r,S=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:n.__k&&ut(n,0),l,s),o!=null)for(c=o.length;c--;)xr(o[c]);l&&S!="textarea"||(c="value",S=="progress"&&h==null?e.removeAttribute("value"):h!=null&&(h!==e[c]||S=="progress"&&!h||S=="option"&&h!=w[c])&&dn(e,c,h,w[c],i),c="checked",v!=null&&v!=e[c]&&dn(e,c,v,w[c],i));}return e}function kr(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t));}else e.current=t;}catch(i){B.__e(i,n);}}function Ro(e,t,n){var r,i;if(B.unmount&&B.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||kr(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount();}catch(o){B.__e(o,t);}r.base=r.__P=r.__n=null;}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&Ro(r[i],t,n||typeof e.type!="function");n||xr(e.__e),e.__c=e.__=e.__e=void 0;}function Kc(e,t,n){return this.constructor(e,n)}function Kt(e,t,n){var r,i,o,a;t==document&&(t=document.documentElement),B.__&&B.__(e,t),i=(r="undefined"=="function")?null:t.__k,o=[],a=[],wr(t,e=(t).__k=Be(we,null,[e]),i||vn,vn,t.namespaceURI,i?null:t.firstChild?xn.call(t.childNodes):null,o,i?i.__e:t.firstChild,r,a),Lo(o,e,a),e.props.children=null;}xn=yn.slice,B={__e:function(e,t,n,r){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),a=i.__d),a)return i.__E=i}catch(l){e=l;}throw e}},zo=0,Re.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Ye({},this.state),typeof e=="function"&&(e=e(Ye({},n),this.props)),e&&Ye(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),wo(this));},Re.prototype.forceUpdate=function(e){this.__v&&(this.__e=true,e&&this.__h.push(e),wo(this));},Re.prototype.render=we,tt=[],So=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Co=function(e,t){return e.__v.__b-t.__v.__b},bn.__r=0,gr=Math.random().toString(8),hn="__d"+gr,$t="__a"+gr,Eo=/(PointerCapture)$|Capture$/i,br=0,vr=_o(false),yr=_o(true);var No=`*, ::before, ::after {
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
`;if(B){B.debounceRendering;B.debounceRendering=t=>{requestAnimationFrame(t);};}function Do(e,t,n="cvz-widget-host"){let r=document.createElement("div");r.id=n,document.body.appendChild(r);let i=r.attachShadow({mode:"open"}),o=document.createElement("style");o.textContent=No,i.appendChild(o);let a=document.createElement("div");return a.id="cvz-root",i.appendChild(a),Kt(Be(t,{config:e}),a),{hostElement:r,root:a}}var It,ie,_r,Oo,kn=0,$o=[],le=B,Fo=le.__b,Uo=le.__r,Bo=le.diffed,Vo=le.__c,jo=le.unmount,Ho=le.__;function _n(e,t){le.__h&&le.__h(ie,e,kn||t),kn=0;var n=ie.__H||(ie.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function ve(e){return kn=1,qo(Ko,e)}function qo(e,t,n){var r=_n(It++,2);if(r.t=e,!r.__c&&(r.__=[Ko(void 0,t),function(l){var s=r.__N?r.__N[0]:r.__[0],c=r.t(s,l);s!==c&&(r.__N=[c,r.__[1]],r.__c.setState({}));}],r.__c=ie,!ie.__f)){var i=function(l,s,c){if(!r.__c.__H)return  true;var p=false,u=r.__c.props!==l;if(r.__c.__H.__.some(function(m){if(m.__N){p=true;var h=m.__[0];m.__=m.__N,m.__N=void 0,h!==m.__[0]&&(u=true);}}),o){var f=o.call(this,l,s,c);return p?f||u:f}return !p||u};ie.__f=true;var o=ie.shouldComponentUpdate,a=ie.componentWillUpdate;ie.componentWillUpdate=function(l,s,c){if(this.__e){var p=o;o=void 0,i(l,s,c),o=p;}a&&a.call(this,l,s,c);},ie.shouldComponentUpdate=i;}return r.__N||r.__}function Ae(e,t){var n=_n(It++,3);!le.__s&&Sr(n.__H,t)&&(n.__=e,n.u=t,ie.__H.__h.push(n));}function Yo(e,t){var n=_n(It++,4);!le.__s&&Sr(n.__H,t)&&(n.__=e,n.u=t,ie.__h.push(n));}function pt(e){return kn=5,zn(function(){return {current:e}},[])}function zn(e,t){var n=_n(It++,7);return Sr(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Xc(){for(var e;e=$o.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(wn),t.__h.some(zr),t.__h=[];}catch(n){t.__h=[],le.__e(n,e.__v);}}}le.__b=function(e){ie=null,Fo&&Fo(e);},le.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Ho&&Ho(e,t);},le.__r=function(e){Uo&&Uo(e),It=0;var t=(ie=e.__c).__H;t&&(_r===ie?(t.__h=[],ie.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})):(t.__h.some(wn),t.__h.some(zr),t.__h=[],It=0)),_r=ie;},le.diffed=function(e){Bo&&Bo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&($o.push(t)!==1&&Oo===le.requestAnimationFrame||((Oo=le.requestAnimationFrame)||Jc)(Xc)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0);})),_r=ie=null;},le.__c=function(e,t){t.some(function(n){try{n.__h.some(wn),n.__h=n.__h.filter(function(r){return !r.__||zr(r)});}catch(r){t.some(function(i){i.__h&&(i.__h=[]);}),t=[],le.__e(r,n.__v);}}),Vo&&Vo(e,t);},le.unmount=function(e){jo&&jo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{wn(r);}catch(i){t=i;}}),n.__H=void 0,t&&le.__e(t,n.__v));};var Wo=typeof requestAnimationFrame=="function";function Jc(e){var t,n=function(){clearTimeout(r),Wo&&cancelAnimationFrame(t),setTimeout(e);},r=setTimeout(n,35);Wo&&(t=requestAnimationFrame(n));}function wn(e){var t=ie,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),ie=t;}function zr(e){var t=ie;e.__c=e.__(),ie=t;}function Sr(e,t){return !e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Ko(e,t){return typeof t=="function"?t(e):t}var Qc="cvz_end_user_auth_v2",Go="cvz_end_user_last_email",Zc="cvz_end_user_pending_checkout_v2",eu="cvz_end_user_pending_login_v1";function Cn(e){try{return localStorage.getItem(e)}catch{return null}}function Sn(e,t){try{localStorage.setItem(e,t);}catch{}}function Cr(e){try{localStorage.removeItem(e);}catch{}}function Ve(e){return e?e.expiresAt-300>Date.now()/1e3:false}function Er(e,t){if(!e)return null;try{let n=JSON.parse(e);if(n&&t(n))return n}catch{}return null}function En(e){let t=JSON.stringify([e.publicId??null,e.persona??null,e.historyKey??null]),n=`${Qc}:${t}`,r=`${eu}:${t}`,i=`${Zc}:${t}`;return {loadAuth:()=>Er(Cn(n),o=>typeof o.token=="string"&&typeof o.expiresAt=="number"&&typeof o.email=="string"),saveAuth(o){Sn(n,JSON.stringify(o)),Sn(Go,o.email);},clearAuth:()=>Cr(n),loadPendingLogin:()=>Er(Cn(r),o=>typeof o.pendingId=="string"&&typeof o.email=="string"&&typeof o.startedAt=="number"&&Date.now()-o.startedAt<18e5),savePendingLogin:o=>Sn(r,JSON.stringify(o)),clearPendingLogin:()=>Cr(r),loadPendingCheckout:()=>Er(Cn(i),o=>typeof o.pendingId=="string"&&typeof o.planId=="number"),savePendingCheckout:o=>Sn(i,JSON.stringify(o)),clearPendingCheckout:()=>Cr(i)}}function Xo(){return Cn(Go)}function Jo(e){return e.type==="apiKey"?{"X-API-Key":e.token}:{Authorization:`Bearer ${e.token}`}}async function In(e){try{let t=await e.json();if(t&&typeof t.message=="string")return t.message;if(t&&typeof t.error=="string")return t.error}catch{}return `${e.status} ${e.statusText}`}async function Qo(e,t,n,r,i){let o=await fetch(`${e}/api/chat/end_user/start_login`,{method:"POST",headers:{"Content-Type":"application/json",...Jo(t)},body:JSON.stringify({email:n,persona:r??void 0,language:i})});if(!o.ok)throw new Error(await In(o));return (await o.json()).pending_id}function Ir(e,t,n){return new Promise(r=>{let i=new EventSource(`${e}/api/chat/end_user/wait/${encodeURIComponent(t)}`),o=l=>{clearTimeout(a),i.close(),r(l);},a=setTimeout(()=>o({status:"timed_out"}),18e5);n?.addEventListener("abort",()=>o({status:"aborted"})),i.onmessage=l=>{try{o(JSON.parse(l.data));}catch{o({status:"error"});}},i.onerror=()=>{i.readyState===EventSource.CLOSED&&o({status:"error"});};})}async function Zo(e,t){let n=await fetch(`${e}/api/chat/end_user/plans`,{headers:Jo(t)});if(!n.ok)throw new Error(await In(n));return (await n.json()).plans}async function ea(e,t){let n=await fetch(`${e}/api/chat/end_user/me`,{headers:{Authorization:`Bearer ${t}`}});if(!n.ok)throw new Error(await In(n));return await n.json()}async function ta(e,t,n,r,i){let o=await fetch(`${e}/api/chat/end_user/checkout`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({plan_id:n,success_url:r,cancel_url:i})});if(!o.ok)throw new Error(await In(o));let a=await o.json();return {checkoutUrl:a.checkout_url,pendingId:a.pending_id}}var tu={signIn:"Sign in",account:"Account",limitReached:"You've reached the free limit. Sign in to use your own token budget.",balanceUsedUp:"Your token budget is used up.",emailIntro:"Enter your email and we'll send you a login link, so you can use your own token budget.",emailPlaceholder:"you@example.com",invalidEmail:"Enter a valid email address.",sendLink:"Send login link",resendWait:"Wait {seconds}s to resend",checkEmail:"Check your email",linkSent:"We sent a login link to {email}. Open it to continue - you can leave this open.",linkExpired:"That link expired before it was opened. You can send a new one below.",loginFailed:"Something went wrong confirming your login. Please try again.",signedInAs:"Signed in as {email}",loadingBalance:"Loading your balance...",tokensLeft:"{tokens} tokens left",plan:"Plan: {plan}",renews:"Renews {date}",noBalance:"You have no tokens left. The free limit applies until your budget is topped up.",buyMore:"Buy more",buy:"Buy",redirecting:"Redirecting...",perPeriod:"{price} / period",planTokens:"{tokens} tokens",differentEmail:"Use a different email",signOut:"Sign out",back:"Back",close:"Close"};function na(e){return {...tu,...e}}function Ne(e,t){return e.replace(/\{(\w+)\}/g,(n,r)=>r in t?String(t[r]):n)}var nu=0;function b(e,t,n,r,i,o){t||(t={});var a,l,s=t;if("ref"in s)for(l in s={},t)l=="ref"?a=t[l]:s[l]=t[l];var c={type:e,props:s,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--nu,__i:-1,__u:0,__source:i,__self:o};if(typeof e=="function"&&(a=e.defaultProps))for(l in a)s[l]===void 0&&(s[l]=a[l]);return B.vnode&&B.vnode(c),c}var ru=60*1e3;function ra(e,t,n){try{return new Intl.NumberFormat(n,{style:"currency",currency:t.toUpperCase()}).format(e/100)}catch{return `${(e/100).toFixed(2)} ${t.toUpperCase()}`}}function iu(e,t){return new Date(e*1e3).toLocaleDateString(t,{year:"numeric",month:"short",day:"numeric"})}function Tr(e){return e instanceof Error?e.message:String(e)}var ia=({open:e,onClose:t,darkMode:n,baseUrl:r,labels:i,locale:o,endUserAuth:a,login:l,onSignOut:s,savePendingCheckout:c,initialEmail:p})=>{let[u,f]=ve("email"),[m,h]=ve(""),[v,w]=ve(null),[y,S]=ve(0),[_,M]=ve(null),[A,x]=ve([]),[U,q]=ve(null),[W,k]=ve(Date.now()),Z=a?.token;if(Ae(()=>{if(!e)return;if(w(null),!a||!Z){h(p??""),f(J=>J==="waiting"?J:"email");return}let d=false;return h(a.email),f("status"),M(null),ea(r,Z).then(J=>!d&&M(J)).catch(J=>!d&&w(Tr(J))),Zo(r,{token:Z,type:"bearer"}).then(J=>!d&&x(J)).catch(()=>!d&&x([])),()=>{d=true;}},[e,Z]),Ae(()=>{if(y<=Date.now())return;let d=setInterval(()=>k(Date.now()),1e3);return ()=>clearInterval(d)},[y]),!e)return null;let G=Math.max(0,Math.ceil((y-W)/1e3)),P=async()=>{let d=m.trim();if(!d||!d.includes("@")){w(i.invalidEmail);return}w(null);try{let J=await l(d,()=>{k(Date.now()),S(Date.now()+ru),f("waiting");});J==="verified"?f("status"):J==="timed_out"?(w(i.linkExpired),f("email")):J!=="aborted"&&(w(i.loginFailed),f("email"));}catch(J){w(Tr(J)),f("email");}},H=async d=>{if(a){w(null),q(d.id);try{let J=window.location.href,{checkoutUrl:_e,pendingId:g}=await ta(r,a.token,d.id,J,J);c({pendingId:g,planId:d.id}),window.location.href=_e;}catch(J){w(Tr(J)),q(null);}}},F=n?"cvz-text-gray-100":"cvz-text-gray-800",X=n?"cvz-text-gray-400":"cvz-text-gray-500",re=n?"cvz-bg-gray-800":"cvz-bg-white",de=n?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100":"cvz-bg-white cvz-border-gray-300 cvz-text-gray-800",he="cvz-bg-blue-600 hover:cvz-bg-blue-700 cvz-text-white disabled:cvz-opacity-50 disabled:cvz-cursor-not-allowed";return b("div",{className:"cvz-absolute cvz-inset-0 cvz-z-20 cvz-flex cvz-flex-col",children:b("div",{className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-5 cvz-flex cvz-flex-col cvz-gap-4 ${re}`,children:[b("div",{className:"cvz-flex cvz-justify-between cvz-items-start",children:[b("h3",{className:`cvz-font-bold cvz-text-lg ${F}`,children:i.account}),b("button",{onClick:t,className:`cvz-p-1 cvz-rounded-md ${n?"cvz-text-gray-400 hover:cvz-text-white":"cvz-text-gray-400 hover:cvz-text-gray-700"}`,title:i.close,children:"\u2715"})]}),v&&b("p",{className:"cvz-text-sm cvz-text-red-500",children:v}),u==="email"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[b("p",{className:`cvz-text-sm ${X}`,children:i.emailIntro}),b("input",{type:"email",value:m,onInput:d=>h(d.target.value),placeholder:i.emailPlaceholder,className:`cvz-border cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm ${de}`,onKeyDown:d=>{d.key==="Enter"&&P();}}),b("button",{onClick:P,disabled:G>0,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${he}`,children:G>0?Ne(i.resendWait,{seconds:G}):i.sendLink})]}),u==="waiting"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-2 cvz-items-center cvz-py-6 cvz-text-center",children:[b("p",{className:`cvz-text-sm ${F}`,children:i.checkEmail}),b("p",{className:`cvz-text-xs ${X}`,children:Ne(i.linkSent,{email:m.trim()})}),b("button",{onClick:()=>f("email"),className:`cvz-text-xs cvz-underline ${X}`,children:i.back})]}),u==="status"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[b("p",{className:`cvz-text-sm ${F}`,children:Ne(i.signedInAs,{email:a?.email??""})}),_?b("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-text-sm cvz-flex cvz-flex-col cvz-gap-1 ${n?"cvz-border-gray-600":"cvz-border-gray-200"} ${F}`,children:[b("span",{children:Ne(i.tokensLeft,{tokens:Math.floor(_.total_vtokens_remaining).toLocaleString(o)})}),_.plan_name&&b("span",{className:X,children:Ne(i.plan,{plan:_.plan_name})}),_.current_period_end&&b("span",{className:X,children:Ne(i.renews,{date:iu(_.current_period_end,o)})}),_.total_vtokens_remaining<=0&&b("span",{className:X,children:i.noBalance})]}):!v&&b("p",{className:`cvz-text-sm ${X}`,children:i.loadingBalance}),A.length>0&&b("button",{onClick:()=>f("plans"),className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${he}`,children:i.buyMore}),b("button",{onClick:()=>{f("email"),w(null);},className:`cvz-text-xs cvz-underline cvz-self-start ${X}`,children:i.differentEmail}),b("button",{onClick:()=>{s(),t();},className:`cvz-text-xs cvz-underline cvz-self-start ${X}`,children:i.signOut})]}),u==="plans"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[A.map(d=>b("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-flex cvz-justify-between cvz-items-center ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[b("div",{children:[b("p",{className:`cvz-text-sm cvz-font-medium ${F}`,children:d.name}),b("p",{className:`cvz-text-xs ${X}`,children:[d.kind==="subscription"?Ne(i.perPeriod,{price:ra(d.price_cents,d.currency,o)}):ra(d.price_cents,d.currency,o)," \xB7 ",Ne(i.planTokens,{tokens:d.included_vtokens.toLocaleString(o)})]})]}),b("button",{onClick:()=>H(d),disabled:U===d.id,className:`cvz-rounded-lg cvz-px-3 cvz-py-1.5 cvz-text-sm cvz-font-medium ${he}`,children:U===d.id?i.redirecting:i.buy})]},d.id)),a&&b("button",{onClick:()=>f("status"),className:`cvz-text-xs cvz-underline cvz-self-start ${X}`,children:i.back})]})]})})};var ou="calc(100vw - 2rem)",au="calc(100dvh - 8rem)",oa=e=>{if(!e?.position)return {bottom:"1rem",right:"1rem"};if(typeof e.position=="string")switch(e.position){case "bottom-right":return {bottom:"1rem",right:"1rem"};case "bottom-left":return {bottom:"1rem",left:"1rem"};case "top-right":return {top:"1rem",right:"1rem"};case "top-left":return {top:"1rem",left:"1rem"};default:return {bottom:"1rem",right:"1rem"}}else {let t={};return e.position.bottom&&(t.bottom=e.position.bottom),e.position.top&&(t.top=e.position.top),e.position.left&&(t.left=e.position.left),e.position.right&&(t.right=e.position.right),t}},aa=e=>{let t={maxWidth:ou,maxHeight:au};if(!e?.dialogSize)return {width:"350px",height:"500px",...t};if(typeof e.dialogSize=="string")switch(e.dialogSize){case "small":return {width:"300px",height:"400px",...t};case "medium":return {width:"350px",height:"500px",...t};case "large":return {width:"400px",height:"600px",...t};default:return {width:"350px",height:"500px",...t}}else return {width:`${Math.max(250,e.dialogSize.width)}px`,height:`${Math.max(300,e.dialogSize.height)}px`,...t}},la=e=>e?.frameColor||"#E5E7EB",sa=(e,t)=>{let n=e?.buttonColor;return t?{backgroundColor:n?.open||"#1F2937"}:{backgroundColor:n?.normal||"#2563EB","--hover-color":n?.hover||"#1D4ED8"}};function ca(e,t){let n={};return (e[e.length-1]===""?[...e,""]:e).join((n.padRight?" ":"")+","+(n.padLeft===false?"":" ")).trim()}var lu=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,su=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,cu={};function Tn(e,t){return ((cu).jsx?su:lu).test(e)}var uu=/[ \t\n\f\r]/g;function Ar(e){return typeof e=="object"?e.type==="text"?ua(e.value):false:ua(e)}function ua(e){return e.replace(uu,"")===""}var Ke=class{constructor(t,n,r){this.normal=n,this.property=t,r&&(this.space=r);}};Ke.prototype.normal={};Ke.prototype.property={};Ke.prototype.space=void 0;function Pr(e,t){let n={},r={};for(let i of e)Object.assign(n,i.property),Object.assign(r,i.normal);return new Ke(n,r,t)}function Gt(e){return e.toLowerCase()}var me=class{constructor(t,n){this.attribute=n,this.property=t;}};me.prototype.attribute="";me.prototype.booleanish=false;me.prototype.boolean=false;me.prototype.commaOrSpaceSeparated=false;me.prototype.commaSeparated=false;me.prototype.defined=false;me.prototype.mustUseProperty=false;me.prototype.number=false;me.prototype.overloadedBoolean=false;me.prototype.property="";me.prototype.spaceSeparated=false;me.prototype.space=void 0;var Xt={};yo(Xt,{boolean:()=>j,booleanish:()=>oe,commaOrSpaceSeparated:()=>Ce,commaSeparated:()=>Ge,number:()=>E,overloadedBoolean:()=>An,spaceSeparated:()=>te});var pu=0,j=ft(),oe=ft(),An=ft(),E=ft(),te=ft(),Ge=ft(),Ce=ft();function ft(){return 2**++pu}var Lr=Object.keys(Xt),mt=class extends me{constructor(t,n,r,i){let o=-1;if(super(t,n),pa(this,"space",i),typeof r=="number")for(;++o<Lr.length;){let a=Lr[o];pa(this,Lr[o],(r&Xt[a])===Xt[a]);}}};mt.prototype.defined=true;function pa(e,t,n){n&&(e[t]=n);}function Le(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let o=new mt(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(o.mustUseProperty=true),t[r]=o,n[Gt(r)]=r,n[Gt(o.attribute)]=r;}return new Ke(t,n,e.space)}var Mr=Le({properties:{ariaActiveDescendant:null,ariaAtomic:oe,ariaAutoComplete:null,ariaBusy:oe,ariaChecked:oe,ariaColCount:E,ariaColIndex:E,ariaColSpan:E,ariaControls:te,ariaCurrent:null,ariaDescribedBy:te,ariaDetails:null,ariaDisabled:oe,ariaDropEffect:te,ariaErrorMessage:null,ariaExpanded:oe,ariaFlowTo:te,ariaGrabbed:oe,ariaHasPopup:null,ariaHidden:oe,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:te,ariaLevel:E,ariaLive:null,ariaModal:oe,ariaMultiLine:oe,ariaMultiSelectable:oe,ariaOrientation:null,ariaOwns:te,ariaPlaceholder:null,ariaPosInSet:E,ariaPressed:oe,ariaReadOnly:oe,ariaRelevant:null,ariaRequired:oe,ariaRoleDescription:te,ariaRowCount:E,ariaRowIndex:E,ariaRowSpan:E,ariaSelected:oe,ariaSetSize:E,ariaSort:null,ariaValueMax:E,ariaValueMin:E,ariaValueNow:E,ariaValueText:null,role:null},transform(e,t){return t==="role"?t:"aria-"+t.slice(4).toLowerCase()}});function Pn(e,t){return t in e?e[t]:t}function Ln(e,t){return Pn(e,t.toLowerCase())}var fa=Le({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:Ge,acceptCharset:te,accessKey:te,action:null,allow:null,allowFullScreen:j,allowPaymentRequest:j,allowUserMedia:j,alpha:j,alt:null,as:null,async:j,autoCapitalize:null,autoComplete:te,autoFocus:j,autoPlay:j,blocking:te,capture:null,charSet:null,checked:j,cite:null,className:te,closedBy:null,colorSpace:null,cols:E,colSpan:E,command:null,commandFor:null,content:null,contentEditable:oe,controls:j,controlsList:te,coords:E|Ge,crossOrigin:null,data:null,dateTime:null,decoding:null,default:j,defer:j,dir:null,dirName:null,disabled:j,download:An,draggable:oe,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:j,formTarget:null,headers:te,height:E,hidden:An,high:E,href:null,hrefLang:null,htmlFor:te,httpEquiv:te,id:null,imageSizes:null,imageSrcSet:null,inert:j,inputMode:null,integrity:null,is:null,isMap:j,itemId:null,itemProp:te,itemRef:te,itemScope:j,itemType:te,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:j,low:E,manifest:null,max:null,maxLength:E,media:null,method:null,min:null,minLength:E,multiple:j,muted:j,name:null,nonce:null,noModule:j,noValidate:j,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:j,optimum:E,pattern:null,ping:te,placeholder:null,playsInline:j,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:j,referrerPolicy:null,rel:te,required:j,reversed:j,rows:E,rowSpan:E,sandbox:te,scope:null,scoped:j,seamless:j,selected:j,shadowRootClonable:j,shadowRootCustomElementRegistry:j,shadowRootDelegatesFocus:j,shadowRootMode:null,shadowRootSerializable:j,shape:null,size:E,sizes:null,slot:null,span:E,spellCheck:oe,src:null,srcDoc:null,srcLang:null,srcSet:null,start:E,step:null,style:null,tabIndex:E,target:null,title:null,translate:null,type:null,typeMustMatch:j,useMap:null,value:oe,width:E,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:te,axis:null,background:null,bgColor:null,border:E,borderColor:null,bottomMargin:E,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:j,declare:j,event:null,face:null,frame:null,frameBorder:null,hSpace:E,leftMargin:E,link:null,longDesc:null,lowSrc:null,marginHeight:E,marginWidth:E,noResize:j,noHref:j,noShade:j,noWrap:j,object:null,profile:null,prompt:null,rev:null,rightMargin:E,rules:null,scheme:null,scrolling:oe,standby:null,summary:null,text:null,topMargin:E,valueType:null,version:null,vAlign:null,vLink:null,vSpace:E,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:j,disablePictureInPicture:j,disableRemotePlayback:j,exportParts:Ge,part:te,prefix:null,property:null,results:E,security:null,unselectable:null},space:"html",transform:Ln});var ma=Le({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:Ce,accentHeight:E,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:E,amplitude:E,arabicForm:null,ascent:E,attributeName:null,attributeType:null,azimuth:E,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:E,by:null,calcMode:null,capHeight:E,className:te,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:E,diffuseConstant:E,direction:null,display:null,dur:null,divisor:E,dominantBaseline:null,download:j,dx:null,dy:null,edgeMode:null,editable:null,elevation:E,enableBackground:null,end:null,event:null,exponent:E,externalResourcesRequired:null,fill:null,fillOpacity:E,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Ge,g2:Ge,glyphName:Ge,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:E,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:E,horizOriginX:E,horizOriginY:E,id:null,ideographic:E,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:E,k:E,k1:E,k2:E,k3:E,k4:E,kernelMatrix:Ce,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:E,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:E,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:E,overlineThickness:E,paintOrder:null,panose1:null,path:null,pathLength:E,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:te,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:E,pointsAtY:E,pointsAtZ:E,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:Ce,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:Ce,rev:Ce,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:Ce,requiredFeatures:Ce,requiredFonts:Ce,requiredFormats:Ce,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:E,specularExponent:E,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:E,strikethroughThickness:E,string:null,stroke:null,strokeDashArray:Ce,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:E,strokeOpacity:E,strokeWidth:null,style:null,surfaceScale:E,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:Ce,tabIndex:E,tableValues:null,target:null,targetX:E,targetY:E,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:Ce,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:E,underlineThickness:E,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:E,values:null,vAlphabetic:E,vMathematical:E,vectorEffect:null,vHanging:E,vIdeographic:E,version:null,vertAdvY:E,vertOriginX:E,vertOriginY:E,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:E,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Pn});var Rr=Le({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,t){return "xlink:"+t.slice(5).toLowerCase()}});var Nr=Le({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Ln});var Dr=Le({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,t){return "xml:"+t.slice(3).toLowerCase()}});var Or={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"};var fu=/[A-Z]/g,da=/-[a-z]/g,mu=/^data[-\w.:]+$/i;function Fr(e,t){let n=Gt(t),r=t,i=me;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&mu.test(t)){if(t.charAt(4)==="-"){let o=t.slice(5).replace(da,hu);r="data"+o.charAt(0).toUpperCase()+o.slice(1);}else {let o=t.slice(4);if(!da.test(o)){let a=o.replace(fu,du);a.charAt(0)!=="-"&&(a="-"+a),t="data"+a;}}i=mt;}return new i(r,t)}function du(e){return "-"+e.toLowerCase()}function hu(e){return e.charAt(1).toUpperCase()}var ha=Pr([Mr,fa,Rr,Nr,Dr],"html"),Mn=Pr([Mr,ma,Rr,Nr,Dr],"svg");function ga(e){return e.join(" ").trim()}var Pa=bo(Ea());var Nn=Ia("end"),Tt=Ia("start");function Ia(e){return t;function t(n){let r=n&&n.position&&n.position[e]||{};if(typeof r.line=="number"&&r.line>0&&typeof r.column=="number"&&r.column>0)return {line:r.line,column:r.column,offset:typeof r.offset=="number"&&r.offset>-1?r.offset:void 0}}}function Vr(e){let t=Tt(e),n=Nn(e);if(t&&n)return {start:t,end:n}}function nt(e){return !e||typeof e!="object"?"":"position"in e||"type"in e?Ta(e.position):"start"in e||"end"in e?Ta(e):"line"in e||"column"in e?jr(e):""}function jr(e){return Aa(e&&e.line)+":"+Aa(e&&e.column)}function Ta(e){return jr(e&&e.start)+"-"+jr(e&&e.end)}function Aa(e){return e&&typeof e=="number"?e:1}var se=class extends Error{constructor(t,n,r){super(),typeof n=="string"&&(r=n,n=void 0);let i="",o={},a=false;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof t=="string"?i=t:!o.cause&&t&&(a=true,i=t.message,o.cause=t),!o.ruleId&&!o.source&&typeof r=="string"){let s=r.indexOf(":");s===-1?o.ruleId=r:(o.source=r.slice(0,s),o.ruleId=r.slice(s+1));}if(!o.place&&o.ancestors&&o.ancestors){let s=o.ancestors[o.ancestors.length-1];s&&(o.place=s.position);}let l=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=i,this.line=l?l.line:void 0,this.name=nt(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=a&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0;}};se.prototype.file="";se.prototype.name="";se.prototype.reason="";se.prototype.message="";se.prototype.stack="";se.prototype.column=void 0;se.prototype.line=void 0;se.prototype.ancestors=void 0;se.prototype.cause=void 0;se.prototype.fatal=void 0;se.prototype.place=void 0;se.prototype.ruleId=void 0;se.prototype.source=void 0;var Hr={}.hasOwnProperty,Vu=new Map,ju=/[A-Z]/g,Hu=new Set(["table","tbody","thead","tfoot","tr"]),Wu=new Set(["td","th"]),La="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function Wr(e,t){if(!t||t.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");r=Qu(n,t.jsxDEV);}else {if(typeof t.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof t.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");r=Ju(n,t.jsx,t.jsxs);}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||"react",evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||false,passKeys:t.passKeys!==false,passNode:t.passNode||false,schema:t.space==="svg"?Mn:ha,stylePropertyNameCase:t.stylePropertyNameCase||"dom",tableCellAlignToStyle:t.tableCellAlignToStyle!==false},o=Ma(i,e,void 0);return o&&typeof o!="string"?o:i.create(e,i.Fragment,{children:o||void 0},void 0)}function Ma(e,t,n){if(t.type==="element")return $u(e,t,n);if(t.type==="mdxFlowExpression"||t.type==="mdxTextExpression")return qu(e,t);if(t.type==="mdxJsxFlowElement"||t.type==="mdxJsxTextElement")return Ku(e,t,n);if(t.type==="mdxjsEsm")return Yu(e,t);if(t.type==="root")return Gu(e,t,n);if(t.type==="text")return Xu(e,t)}function $u(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()==="svg"&&r.space==="html"&&(i=Mn,e.schema=i),e.ancestors.push(t);let o=Na(e,t.tagName,false),a=Zu(e,t),l=qr(e,t);return Hu.has(t.tagName)&&(l=l.filter(function(s){return typeof s=="string"?!Ar(s):true})),Ra(e,a,o,t),$r(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function qu(e,t){if(t.data&&t.data.estree&&e.evaluater){let r=t.data.estree.body[0];return r.type,e.evaluater.evaluateExpression(r.expression)}Qt(e,t.position);}function Yu(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);Qt(e,t.position);}function Ku(e,t,n){let r=e.schema,i=r;t.name==="svg"&&r.space==="html"&&(i=Mn,e.schema=i),e.ancestors.push(t);let o=t.name===null?e.Fragment:Na(e,t.name,true),a=ep(e,t),l=qr(e,t);return Ra(e,a,o,t),$r(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function Gu(e,t,n){let r={};return $r(r,qr(e,t)),e.create(t,e.Fragment,r,n)}function Xu(e,t){return t.value}function Ra(e,t,n,r){typeof n!="string"&&n!==e.Fragment&&e.passNode&&(t.node=r);}function $r(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n);}}function Ju(e,t,n){return r;function r(i,o,a,l){let c=Array.isArray(a.children)?n:t;return l?c(o,a,l):c(o,a)}}function Qu(e,t){return n;function n(r,i,o,a){let l=Array.isArray(o.children),s=Tt(r);return t(i,o,a,l,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function Zu(e,t){let n={},r,i;for(i in t.properties)if(i!=="children"&&Hr.call(t.properties,i)){let o=tp(e,i,t.properties[i]);if(o){let[a,l]=o;e.tableCellAlignToStyle&&a==="align"&&typeof l=="string"&&Wu.has(t.tagName)?r=l:n[a]=l;}}if(r){let o=n.style||(n.style={});o[e.stylePropertyNameCase==="css"?"text-align":"textAlign"]=r;}return n}function ep(e,t){let n={};for(let r of t.attributes)if(r.type==="mdxJsxExpressionAttribute")if(r.data&&r.data.estree&&e.evaluater){let o=r.data.estree.body[0];o.type;let a=o.expression;a.type;let l=a.properties[0];l.type,Object.assign(n,e.evaluater.evaluateExpression(l.argument));}else Qt(e,t.position);else {let i=r.name,o;if(r.value&&typeof r.value=="object")if(r.value.data&&r.value.data.estree&&e.evaluater){let l=r.value.data.estree.body[0];l.type,o=e.evaluater.evaluateExpression(l.expression);}else Qt(e,t.position);else o=r.value===null?true:r.value;n[i]=o;}return n}function qr(e,t){let n=[],r=-1,i=e.passKeys?new Map:Vu;for(;++r<t.children.length;){let o=t.children[r],a;if(e.passKeys){let s=o.type==="element"?o.tagName:o.type==="mdxJsxFlowElement"||o.type==="mdxJsxTextElement"?o.name:void 0;if(s){let c=i.get(s)||0;a=s+"-"+c,i.set(s,c+1);}}let l=Ma(e,o,a);l!==void 0&&n.push(l);}return n}function tp(e,t,n){let r=Fr(e.schema,t);if(!(n==null||typeof n=="number"&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?ca(n):ga(n)),r.property==="style"){let i=typeof n=="object"?n:np(e,String(n));return e.stylePropertyNameCase==="css"&&(i=rp(i)),["style",i]}return [e.elementAttributeNameCase==="react"&&r.space?Or[r.property]||r.property:r.attribute,n]}}function np(e,t){try{return (0,Pa.default)(t,{reactCompat:!0})}catch(n){if(e.ignoreInvalidStyle)return {};let r=n,i=new se("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:r,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw i.file=e.filePath||void 0,i.url=La+"#cannot-parse-style-attribute",i}}function Na(e,t,n){let r;if(!n)r={type:"Literal",value:t};else if(t.includes(".")){let i=t.split("."),o=-1,a;for(;++o<i.length;){let l=Tn(i[o])?{type:"Identifier",name:i[o]}:{type:"Literal",value:i[o]};a=a?{type:"MemberExpression",object:a,property:l,computed:!!(o&&l.type==="Literal"),optional:false}:l;}r=a;}else r=Tn(t)&&!/^[a-z]/.test(t)?{type:"Identifier",name:t}:{type:"Literal",value:t};if(r.type==="Literal"){let i=r.value;return Hr.call(e.components,i)?e.components[i]:i}if(e.evaluater)return e.evaluater.evaluateExpression(r);Qt(e);}function Qt(e,t){let n=new se("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=e.filePath||void 0,n.url=La+"#cannot-handle-mdx-estrees-without-createevaluater",n}function rp(e){let t={},n;for(n in e)Hr.call(e,n)&&(t[ip(n)]=e[n]);return t}function ip(e){let t=e.replace(ju,op);return t.slice(0,3)==="ms-"&&(t="-"+t),t}function op(e){return "-"+e.toLowerCase()}var Zt={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]};function sp(e,t){for(var n in t)e[n]=t[n];return e}function Da(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return  true;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return  true;return  false}function $a(e,t){var n=t(),r=ve({t:{__:n,u:t}}),i=r[0].t,o=r[1];return Yo(function(){i.__=n,i.u=t,Yr(i)&&o({t:i});},[e,n,t]),Ae(function(){return Yr(i)&&o({t:i}),e(function(){Yr(i)&&o({t:i});})},[e]),n}function Yr(e){try{return !((t=e.__)===(n=e.u())&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return  true}var t,n;}function Oa(e,t){this.props=e,this.context=t;}(Oa.prototype=new Re).isPureReactComponent=true,Oa.prototype.shouldComponentUpdate=function(e,t){return Da(this.props,e)||Da(this.state,t)};var Fa=B.__b;B.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Fa&&Fa(e);};var cp=B.__e;B.__e=function(e,t,n,r){if(e.then){for(var i,o=t;o=o.__;)if((i=o.__c)&&i.__c)return t.__e==null&&(t.__e=n.__e,t.__k=n.__k||[]),i.__c(e,t)}cp(e,t,n,r);};var Ua=B.unmount;function qa(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c();}),e.__c.__H=null),(e=sp({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=true,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return qa(r,t,n)})),e}function Ya(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return Ya(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=true,e.__c.__P=n)),e}function Kr(){this.__u=0,this.o=null,this.__b=null;}function Ka(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function Dn(){this.i=null,this.l=null;}B.unmount=function(e){var t=e.__c;t&&(t.__z=true),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),Ua&&Ua(e);},(Kr.prototype=new Re).__c=function(e,t){var n=t.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var i=Ka(r.__v),o=false,a=function(){o||r.__z||(o=true,n.__R=null,i?i(s):s());};n.__R=a;var l=n.__P;n.__P=null;var s=function(){if(!--r.__u){if(r.state.__a){var c=r.state.__a;r.__v.__k[0]=Ya(c,c.__c.__P,c.__c.__O);}var p;for(r.setState({__a:r.__b=null});p=r.o.pop();)p.__P=l,p.forceUpdate();}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(a,a);},Kr.prototype.componentWillUnmount=function(){this.o=[];},Kr.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=qa(this.__b,n,r.__O=r.__P);}this.__b=null;}var i=t.__a&&Be(we,null,e.fallback);return i&&(i.__u&=-33),[Be(we,null,t.__a?null:e.children),i]};var Ba=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2];}};(Dn.prototype=new Re).__a=function(e){var t=this,n=Ka(t.__v),r=t.l.get(e);return r[0]++,function(i){var o=function(){t.props.revealOrder?(r.push(i),Ba(t,e,r)):i();};n?n(o):o();}},Dn.prototype.render=function(e){this.i=null,this.l=new Map;var t=Yt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},Dn.prototype.componentDidUpdate=Dn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){Ba(e,n,t);});};var up=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,pp=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,fp=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,mp=/[A-Z0-9]/g,dp=typeof document<"u",hp=function(e){return (typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Re.prototype.isReactComponent=true,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Re.prototype,e,{configurable:true,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:true,writable:true,value:t});}});});var Va=B.event;B.event=function(e){return Va&&(e=Va(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var gp={configurable:true,get:function(){return this.class}},ja=B.vnode;B.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,i={},o=r.indexOf("-")==-1;for(var a in n){var l=n[a];if(!(a==="value"&&"defaultValue"in n&&l==null||dp&&a==="children"&&r==="noscript"||a==="class"||a==="className")){var s=a.toLowerCase();a==="defaultValue"&&"value"in n&&n.value==null?a="value":a==="download"&&l===true?l="":s==="translate"&&l==="no"?l=false:s[0]==="o"&&s[1]==="n"?s==="ondoubleclick"?a="ondblclick":s!=="onchange"||r!=="input"&&r!=="textarea"||hp(n.type)?s==="onfocus"?a="onfocusin":s==="onblur"?a="onfocusout":fp.test(a)&&(a=s):s=a="oninput":o&&pp.test(a)?a=a.replace(mp,"-$&").toLowerCase():l===null&&(l=void 0),s==="oninput"&&i[a=s]&&(a="oninputCapture"),i[a]=l;}}r=="select"&&(i.multiple&&Array.isArray(i.value)&&(i.value=Yt(n.children).forEach(function(c){c.props.selected=i.value.indexOf(c.props.value)!=-1;})),i.defaultValue!=null&&(i.value=Yt(n.children).forEach(function(c){c.props.selected=i.multiple?i.defaultValue.indexOf(c.props.value)!=-1:i.defaultValue==c.props.value;}))),n.class&&!n.className?(i.class=n.class,Object.defineProperty(i,"className",gp)):n.className&&(i.class=i.className=n.className),t.props=i;})(e),e.$$typeof=up,ja&&ja(e);};var Ha=B.__r;B.__r=function(e){Ha&&Ha(e),e.__c;};var Wa=B.diffed;B.diffed=function(e){Wa&&Wa(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value);};var vp={};function ht(e,t){let n=vp,r=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:true,i=typeof n.includeHtml=="boolean"?n.includeHtml:true;return Ja(e,r,i)}function Ja(e,t,n){if(yp(e)){if("value"in e)return e.type==="html"&&!n?"":e.value;if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return Xa(e.children,t,n)}return Array.isArray(e)?Xa(e,t,n):""}function Xa(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=Ja(e[i],t,n);return r.join("")}function yp(e){return !!(e&&typeof e=="object")}var Qa=document.createElement("i");function At(e){let t="&"+e+";";Qa.innerHTML=t;let n=Qa.textContent;return n.charCodeAt(n.length-1)===59&&e!=="semi"||n===t?false:n}function ce(e,t,n,r){let i=e.length,o=0,a;if(t<0?t=-t>i?0:i+t:t=t>i?i:t,n=n>0?n:0,r.length<1e4)a=Array.from(r),a.unshift(t,n),e.splice(...a);else for(n&&e.splice(t,n);o<r.length;)a=r.slice(o,o+1e4),a.unshift(t,0),e.splice(...a),o+=1e4,t+=1e4;}function ke(e,t){return e.length>0?(ce(e,e.length,0,t),e):t}var Za={}.hasOwnProperty;function On(e){let t={},n=-1;for(;++n<e.length;)bp(t,e[n]);return t}function bp(e,t){let n;for(n in t){let i=(Za.call(e,n)?e[n]:void 0)||(e[n]={}),o=t[n],a;if(o)for(a in o){Za.call(i,a)||(i[a]=[]);let l=o[a];xp(i[a],Array.isArray(l)?l:l?[l]:[]);}}}function xp(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add==="after"?e:r).push(t[n]);ce(e,0,0,r);}function Fn(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"\uFFFD":String.fromCodePoint(n)}function ye(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var pe=rt(/[A-Za-z]/),ae=rt(/[\dA-Za-z]/),el=rt(/[#-'*+\--9=?A-Z^-~]/);function gt(e){return e!==null&&(e<32||e===127)}var en=rt(/\d/),tl=rt(/[\dA-Fa-f]/),nl=rt(/[!-/:-@[-`{-~]/);function T(e){return e!==null&&e<-2}function Y(e){return e!==null&&(e<0||e===32)}function D(e){return e===-2||e===-1||e===32}var vt=rt(/\p{P}|\p{S}/u),je=rt(/\s/);function rt(e){return t;function t(n){return n!==null&&n>-1&&e.test(String.fromCharCode(n))}}function Me(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let o=e.charCodeAt(n),a="";if(o===37&&ae(e.charCodeAt(n+1))&&ae(e.charCodeAt(n+2)))i=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(a=String.fromCharCode(o));else if(o>55295&&o<57344){let l=e.charCodeAt(n+1);o<56320&&l>56319&&l<57344?(a=String.fromCharCode(o,l),i=1):a="\uFFFD";}else a=String.fromCharCode(o);a&&(t.push(e.slice(r,n),encodeURIComponent(a)),r=n+i+1,a=""),i&&(n+=i,i=0);}return t.join("")+e.slice(r)}function N(e,t,n,r){let i=r?r-1:Number.POSITIVE_INFINITY,o=0;return a;function a(s){return D(s)?(e.enter(n),l(s)):t(s)}function l(s){return D(s)&&o++<i?(e.consume(s),l):(e.exit(n),t(s))}}var rl={tokenize:wp};function wp(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(l){if(l===null){e.consume(l);return}return e.enter("lineEnding"),e.consume(l),e.exit("lineEnding"),N(e,t,"linePrefix")}function i(l){return e.enter("paragraph"),o(l)}function o(l){let s=e.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=s),n=s,a(l)}function a(l){if(l===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(l);return}return T(l)?(e.consume(l),e.exit("chunkText"),o):(e.consume(l),a)}}var ol={tokenize:kp},il={tokenize:_p};function kp(e){let t=this,n=[],r=0,i,o,a;return l;function l(_){if(r<n.length){let M=n[r];return t.containerState=M[1],e.attempt(M[0].continuation,s,c)(_)}return c(_)}function s(_){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&S();let M=t.events.length,A=M,x;for(;A--;)if(t.events[A][0]==="exit"&&t.events[A][1].type==="chunkFlow"){x=t.events[A][1].end;break}y(r);let U=M;for(;U<t.events.length;)t.events[U][1].end={...x},U++;return ce(t.events,A+1,0,t.events.slice(M)),t.events.length=U,c(_)}return l(_)}function c(_){if(r===n.length){if(!i)return f(_);if(i.currentConstruct&&i.currentConstruct.concrete)return h(_);t.interrupt=!!(i.currentConstruct&&!i._gfmTableDynamicInterruptHack);}return t.containerState={},e.check(il,p,u)(_)}function p(_){return i&&S(),y(r),f(_)}function u(_){return t.parser.lazy[t.now().line]=r!==n.length,a=t.now().offset,h(_)}function f(_){return t.containerState={},e.attempt(il,m,h)(_)}function m(_){return r++,n.push([t.currentConstruct,t.containerState]),f(_)}function h(_){if(_===null){i&&S(),y(0),e.consume(_);return}return i=i||t.parser.flow(t.now()),e.enter("chunkFlow",{_tokenizer:i,contentType:"flow",previous:o}),v(_)}function v(_){if(_===null){w(e.exit("chunkFlow"),true),y(0),e.consume(_);return}return T(_)?(e.consume(_),w(e.exit("chunkFlow")),r=0,t.interrupt=void 0,l):(e.consume(_),v)}function w(_,M){let A=t.sliceStream(_);if(M&&A.push(null),_.previous=o,o&&(o.next=_),o=_,i.defineSkip(_.start),i.write(A),t.parser.lazy[_.start.line]){let x=i.events.length;for(;x--;)if(i.events[x][1].start.offset<a&&(!i.events[x][1].end||i.events[x][1].end.offset>a))return;let U=t.events.length,q=U,W,k;for(;q--;)if(t.events[q][0]==="exit"&&t.events[q][1].type==="chunkFlow"){if(W){k=t.events[q][1].end;break}W=true;}for(y(r),x=U;x<t.events.length;)t.events[x][1].end={...k},x++;ce(t.events,q+1,0,t.events.slice(U)),t.events.length=x;}}function y(_){let M=n.length;for(;M-- >_;){let A=n[M];t.containerState=A[1],A[0].exit.call(t,e);}n.length=_;}function S(){i.write([null]),o=void 0,i=void 0,t.containerState._closeFlow=void 0;}}function _p(e,t,n){return N(e,e.attempt(this.parser.constructs.document,t,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function Xe(e){if(e===null||Y(e)||je(e))return 1;if(vt(e))return 2}function it(e,t,n){let r=[],i=-1;for(;++i<e.length;){let o=e[i].resolveAll;o&&!r.includes(o)&&(t=o(t,n),r.push(o));}return t}var tn={name:"attention",resolveAll:zp,tokenize:Sp};function zp(e,t){let n=-1,r,i,o,a,l,s,c,p;for(;++n<e.length;)if(e[n][0]==="enter"&&e[n][1].type==="attentionSequence"&&e[n][1]._close){for(r=n;r--;)if(e[r][0]==="exit"&&e[r][1].type==="attentionSequence"&&e[r][1]._open&&t.sliceSerialize(e[r][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[r][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[r][1].end.offset-e[r][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;s=e[r][1].end.offset-e[r][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1;let u={...e[r][1].end},f={...e[n][1].start};al(u,-s),al(f,s),a={type:s>1?"strongSequence":"emphasisSequence",start:u,end:{...e[r][1].end}},l={type:s>1?"strongSequence":"emphasisSequence",start:{...e[n][1].start},end:f},o={type:s>1?"strongText":"emphasisText",start:{...e[r][1].end},end:{...e[n][1].start}},i={type:s>1?"strong":"emphasis",start:{...a.start},end:{...l.end}},e[r][1].end={...a.start},e[n][1].start={...l.end},c=[],e[r][1].end.offset-e[r][1].start.offset&&(c=ke(c,[["enter",e[r][1],t],["exit",e[r][1],t]])),c=ke(c,[["enter",i,t],["enter",a,t],["exit",a,t],["enter",o,t]]),c=ke(c,it(t.parser.constructs.insideSpan.null,e.slice(r+1,n),t)),c=ke(c,[["exit",o,t],["enter",l,t],["exit",l,t],["exit",i,t]]),e[n][1].end.offset-e[n][1].start.offset?(p=2,c=ke(c,[["enter",e[n][1],t],["exit",e[n][1],t]])):p=0,ce(e,r-1,n-r+3,c),n=r+c.length-p-2;break}}for(n=-1;++n<e.length;)e[n][1].type==="attentionSequence"&&(e[n][1].type="data");return e}function Sp(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=Xe(r),o;return a;function a(s){return o=s,e.enter("attentionSequence"),l(s)}function l(s){if(s===o)return e.consume(s),l;let c=e.exit("attentionSequence"),p=Xe(s),u=!p||p===2&&i||n.includes(s),f=!i||i===2&&p||n.includes(r);return c._open=!!(o===42?u:u&&(i||!f)),c._close=!!(o===42?f:f&&(p||!u)),t(s)}}function al(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t;}var Gr={name:"autolink",tokenize:Cp};function Cp(e,t,n){let r=0;return i;function i(m){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),o}function o(m){return pe(m)?(e.consume(m),a):m===64?n(m):c(m)}function a(m){return m===43||m===45||m===46||ae(m)?(r=1,l(m)):c(m)}function l(m){return m===58?(e.consume(m),r=0,s):(m===43||m===45||m===46||ae(m))&&r++<32?(e.consume(m),l):(r=0,c(m))}function s(m){return m===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):m===null||m===32||m===60||gt(m)?n(m):(e.consume(m),s)}function c(m){return m===64?(e.consume(m),p):el(m)?(e.consume(m),c):n(m)}function p(m){return ae(m)?u(m):n(m)}function u(m){return m===46?(e.consume(m),r=0,p):m===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):f(m)}function f(m){if((m===45||ae(m))&&r++<63){let h=m===45?f:u;return e.consume(m),h}return n(m)}}var He={partial:true,tokenize:Ep};function Ep(e,t,n){return r;function r(o){return D(o)?N(e,i,"linePrefix")(o):i(o)}function i(o){return o===null||T(o)?t(o):n(o)}}var Un={continuation:{tokenize:Tp},exit:Ap,name:"blockQuote",tokenize:Ip};function Ip(e,t,n){let r=this;return i;function i(a){if(a===62){let l=r.containerState;return l.open||(e.enter("blockQuote",{_container:true}),l.open=true),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(a),e.exit("blockQuoteMarker"),o}return n(a)}function o(a){return D(a)?(e.enter("blockQuotePrefixWhitespace"),e.consume(a),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(a))}}function Tp(e,t,n){let r=this;return i;function i(a){return D(a)?N(e,o,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(a):o(a)}function o(a){return e.attempt(Un,t,n)(a)}}function Ap(e){e.exit("blockQuote");}var Bn={name:"characterEscape",tokenize:Pp};function Pp(e,t,n){return r;function r(o){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(o),e.exit("escapeMarker"),i}function i(o){return nl(o)?(e.enter("characterEscapeValue"),e.consume(o),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):n(o)}}var Vn={name:"characterReference",tokenize:Lp};function Lp(e,t,n){let r=this,i=0,o,a;return l;function l(u){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(u),e.exit("characterReferenceMarker"),s}function s(u){return u===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(u),e.exit("characterReferenceMarkerNumeric"),c):(e.enter("characterReferenceValue"),o=31,a=ae,p(u))}function c(u){return u===88||u===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(u),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),o=6,a=tl,p):(e.enter("characterReferenceValue"),o=7,a=en,p(u))}function p(u){if(u===59&&i){let f=e.exit("characterReferenceValue");return a===ae&&!At(r.sliceSerialize(f))?n(u):(e.enter("characterReferenceMarker"),e.consume(u),e.exit("characterReferenceMarker"),e.exit("characterReference"),t)}return a(u)&&i++<o?(e.consume(u),p):n(u)}}var ll={partial:true,tokenize:Rp},jn={concrete:true,name:"codeFenced",tokenize:Mp};function Mp(e,t,n){let r=this,i={partial:true,tokenize:A},o=0,a=0,l;return s;function s(x){return c(x)}function c(x){let U=r.events[r.events.length-1];return o=U&&U[1].type==="linePrefix"?U[2].sliceSerialize(U[1],true).length:0,l=x,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),p(x)}function p(x){return x===l?(a++,e.consume(x),p):a<3?n(x):(e.exit("codeFencedFenceSequence"),D(x)?N(e,u,"whitespace")(x):u(x))}function u(x){return x===null||T(x)?(e.exit("codeFencedFence"),r.interrupt?t(x):e.check(ll,v,M)(x)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),f(x))}function f(x){return x===null||T(x)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),u(x)):D(x)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),N(e,m,"whitespace")(x)):x===96&&x===l?n(x):(e.consume(x),f)}function m(x){return x===null||T(x)?u(x):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),h(x))}function h(x){return x===null||T(x)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),u(x)):x===96&&x===l?n(x):(e.consume(x),h)}function v(x){return e.attempt(i,M,w)(x)}function w(x){return e.enter("lineEnding"),e.consume(x),e.exit("lineEnding"),y}function y(x){return o>0&&D(x)?N(e,S,"linePrefix",o+1)(x):S(x)}function S(x){return x===null||T(x)?e.check(ll,v,M)(x):(e.enter("codeFlowValue"),_(x))}function _(x){return x===null||T(x)?(e.exit("codeFlowValue"),S(x)):(e.consume(x),_)}function M(x){return e.exit("codeFenced"),t(x)}function A(x,U,q){let W=0;return k;function k(F){return x.enter("lineEnding"),x.consume(F),x.exit("lineEnding"),Z}function Z(F){return x.enter("codeFencedFence"),D(F)?N(x,G,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(F):G(F)}function G(F){return F===l?(x.enter("codeFencedFenceSequence"),P(F)):q(F)}function P(F){return F===l?(W++,x.consume(F),P):W>=a?(x.exit("codeFencedFenceSequence"),D(F)?N(x,H,"whitespace")(F):H(F)):q(F)}function H(F){return F===null||T(F)?(x.exit("codeFencedFence"),U(F)):q(F)}}}function Rp(e,t,n){let r=this;return i;function i(a){return a===null?n(a):(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}var nn={name:"codeIndented",tokenize:Dp},Np={partial:true,tokenize:Op};function Dp(e,t,n){let r=this;return i;function i(c){return e.enter("codeIndented"),N(e,o,"linePrefix",5)(c)}function o(c){let p=r.events[r.events.length-1];return p&&p[1].type==="linePrefix"&&p[2].sliceSerialize(p[1],true).length>=4?a(c):n(c)}function a(c){return c===null?s(c):T(c)?e.attempt(Np,a,s)(c):(e.enter("codeFlowValue"),l(c))}function l(c){return c===null||T(c)?(e.exit("codeFlowValue"),a(c)):(e.consume(c),l)}function s(c){return e.exit("codeIndented"),t(c)}}function Op(e,t,n){let r=this;return i;function i(a){return r.parser.lazy[r.now().line]?n(a):T(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),i):N(e,o,"linePrefix",5)(a)}function o(a){let l=r.events[r.events.length-1];return l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):T(a)?i(a):n(a)}}var Xr={name:"codeText",previous:Up,resolve:Fp,tokenize:Bp};function Fp(e){let t=e.length-4,n=3,r,i;if((e[n][1].type==="lineEnding"||e[n][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(r=n;++r<t;)if(e[r][1].type==="codeTextData"){e[n][1].type="codeTextPadding",e[t][1].type="codeTextPadding",n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!=="lineEnding"&&(i=r):(r===t||e[r][1].type==="lineEnding")&&(e[i][1].type="codeTextData",r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function Up(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function Bp(e,t,n){let i=0,o,a;return l;function l(f){return e.enter("codeText"),e.enter("codeTextSequence"),s(f)}function s(f){return f===96?(e.consume(f),i++,s):(e.exit("codeTextSequence"),c(f))}function c(f){return f===null?n(f):f===32?(e.enter("space"),e.consume(f),e.exit("space"),c):f===96?(a=e.enter("codeTextSequence"),o=0,u(f)):T(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),c):(e.enter("codeTextData"),p(f))}function p(f){return f===null||f===32||f===96||T(f)?(e.exit("codeTextData"),c(f)):(e.consume(f),p)}function u(f){return f===96?(e.consume(f),o++,u):o===i?(e.exit("codeTextSequence"),e.exit("codeText"),t(f)):(a.type="codeTextData",p(f))}}var Hn=class{constructor(t){this.left=t?[...t]:[],this.right=[];}get(t){if(t<0||t>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+t+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return t<this.left.length?this.left[t]:this.right[this.right.length-t+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(t,n){let r=n??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(t,r):t>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-t+this.left.length).reverse():this.left.slice(t).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(t,n,r){let i=n||0;this.setCursor(Math.trunc(t));let o=this.right.splice(this.right.length-i,Number.POSITIVE_INFINITY);return r&&rn(this.left,r),o.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(t){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(t);}pushMany(t){this.setCursor(Number.POSITIVE_INFINITY),rn(this.left,t);}unshift(t){this.setCursor(0),this.right.push(t);}unshiftMany(t){this.setCursor(0),rn(this.right,t.reverse());}setCursor(t){if(!(t===this.left.length||t>this.left.length&&this.right.length===0||t<0&&this.left.length===0))if(t<this.left.length){let n=this.left.splice(t,Number.POSITIVE_INFINITY);rn(this.right,n.reverse());}else {let n=this.right.splice(this.left.length+this.right.length-t,Number.POSITIVE_INFINITY);rn(this.left,n.reverse());}}};function rn(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4;}function Wn(e){let t={},n=-1,r,i,o,a,l,s,c,p=new Hn(e);for(;++n<p.length;){for(;n in t;)n=t[n];if(r=p.get(n),n&&r[1].type==="chunkFlow"&&p.get(n-1)[1].type==="listItemPrefix"&&(s=r[1]._tokenizer.events,o=0,o<s.length&&s[o][1].type==="lineEndingBlank"&&(o+=2),o<s.length&&s[o][1].type==="content"))for(;++o<s.length&&s[o][1].type!=="content";)s[o][1].type==="chunkText"&&(s[o][1]._isInFirstContentOfListItem=true,o++);if(r[0]==="enter")r[1].contentType&&(Object.assign(t,Vp(p,n)),n=t[n],c=true);else if(r[1]._container){for(o=n,i=void 0;o--;)if(a=p.get(o),a[1].type==="lineEnding"||a[1].type==="lineEndingBlank")a[0]==="enter"&&(i&&(p.get(i)[1].type="lineEndingBlank"),a[1].type="lineEnding",i=o);else if(!(a[1].type==="linePrefix"||a[1].type==="listItemIndent"))break;i&&(r[1].end={...p.get(i)[1].start},l=p.slice(i,n),l.unshift(r),p.splice(i,n-i+1,l));}}return ce(e,0,Number.POSITIVE_INFINITY,p.slice(0)),!c}function Vp(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,o=[],a=n._tokenizer;a||(a=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(a._contentTypeTextTrailing=true));let l=a.events,s=[],c={},p,u,f=-1,m=n,h=0,v=0,w=[v];for(;m;){for(;e.get(++i)[1]!==m;);o.push(i),m._tokenizer||(p=r.sliceStream(m),m.next||p.push(null),u&&a.defineSkip(m.start),m._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=true),a.write(p),m._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=void 0)),u=m,m=m.next;}for(m=n;++f<l.length;)l[f][0]==="exit"&&l[f-1][0]==="enter"&&l[f][1].type===l[f-1][1].type&&l[f][1].start.line!==l[f][1].end.line&&(v=f+1,w.push(v),m._tokenizer=void 0,m.previous=void 0,m=m.next);for(a.events=[],m?(m._tokenizer=void 0,m.previous=void 0):w.pop(),f=w.length;f--;){let y=l.slice(w[f],w[f+1]),S=o.pop();s.push([S,S+y.length-1]),e.splice(S,2,y);}for(s.reverse(),f=-1;++f<s.length;)c[h+s[f][0]]=h+s[f][1],h+=s[f][1]-s[f][0]-1;return c}var Jr={resolve:Hp,tokenize:Wp},jp={partial:true,tokenize:$p};function Hp(e){return Wn(e),e}function Wp(e,t){let n;return r;function r(l){return e.enter("content"),n=e.enter("chunkContent",{contentType:"content"}),i(l)}function i(l){return l===null?o(l):T(l)?e.check(jp,a,o)(l):(e.consume(l),i)}function o(l){return e.exit("chunkContent"),e.exit("content"),t(l)}function a(l){return e.consume(l),e.exit("chunkContent"),n.next=e.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,i}}function $p(e,t,n){let r=this;return i;function i(a){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),N(e,o,"linePrefix")}function o(a){if(a===null||T(a))return n(a);let l=r.events[r.events.length-1];return !r.parser.constructs.disable.null.includes("codeIndented")&&l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):e.interrupt(r.parser.constructs.flow,n,t)(a)}}function $n(e,t,n,r,i,o,a,l,s){let c=s||Number.POSITIVE_INFINITY,p=0;return u;function u(y){return y===60?(e.enter(r),e.enter(i),e.enter(o),e.consume(y),e.exit(o),f):y===null||y===32||y===41||gt(y)?n(y):(e.enter(r),e.enter(a),e.enter(l),e.enter("chunkString",{contentType:"string"}),v(y))}function f(y){return y===62?(e.enter(o),e.consume(y),e.exit(o),e.exit(i),e.exit(r),t):(e.enter(l),e.enter("chunkString",{contentType:"string"}),m(y))}function m(y){return y===62?(e.exit("chunkString"),e.exit(l),f(y)):y===null||y===60||T(y)?n(y):(e.consume(y),y===92?h:m)}function h(y){return y===60||y===62||y===92?(e.consume(y),m):m(y)}function v(y){return !p&&(y===null||y===41||Y(y))?(e.exit("chunkString"),e.exit(l),e.exit(a),e.exit(r),t(y)):p<c&&y===40?(e.consume(y),p++,v):y===41?(e.consume(y),p--,v):y===null||y===32||y===40||gt(y)?n(y):(e.consume(y),y===92?w:v)}function w(y){return y===40||y===41||y===92?(e.consume(y),v):v(y)}}function qn(e,t,n,r,i,o){let a=this,l=0,s;return c;function c(m){return e.enter(r),e.enter(i),e.consume(m),e.exit(i),e.enter(o),p}function p(m){return l>999||m===null||m===91||m===93&&!s||m===94&&!l&&"_hiddenFootnoteSupport"in a.parser.constructs?n(m):m===93?(e.exit(o),e.enter(i),e.consume(m),e.exit(i),e.exit(r),t):T(m)?(e.enter("lineEnding"),e.consume(m),e.exit("lineEnding"),p):(e.enter("chunkString",{contentType:"string"}),u(m))}function u(m){return m===null||m===91||m===93||T(m)||l++>999?(e.exit("chunkString"),p(m)):(e.consume(m),s||(s=!D(m)),m===92?f:u)}function f(m){return m===91||m===92||m===93?(e.consume(m),l++,u):u(m)}}function Yn(e,t,n,r,i,o){let a;return l;function l(f){return f===34||f===39||f===40?(e.enter(r),e.enter(i),e.consume(f),e.exit(i),a=f===40?41:f,s):n(f)}function s(f){return f===a?(e.enter(i),e.consume(f),e.exit(i),e.exit(r),t):(e.enter(o),c(f))}function c(f){return f===a?(e.exit(o),s(a)):f===null?n(f):T(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),N(e,c,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),p(f))}function p(f){return f===a||f===null||T(f)?(e.exit("chunkString"),c(f)):(e.consume(f),f===92?u:p)}function u(f){return f===a||f===92?(e.consume(f),p):p(f)}}function yt(e,t){let n;return r;function r(i){return T(i)?(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),n=true,r):D(i)?N(e,r,n?"linePrefix":"lineSuffix")(i):t(i)}}var Qr={name:"definition",tokenize:Yp},qp={partial:true,tokenize:Kp};function Yp(e,t,n){let r=this,i;return o;function o(m){return e.enter("definition"),a(m)}function a(m){return qn.call(r,e,l,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(m)}function l(m){return i=ye(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),m===58?(e.enter("definitionMarker"),e.consume(m),e.exit("definitionMarker"),s):n(m)}function s(m){return Y(m)?yt(e,c)(m):c(m)}function c(m){return $n(e,p,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(m)}function p(m){return e.attempt(qp,u,u)(m)}function u(m){return D(m)?N(e,f,"whitespace")(m):f(m)}function f(m){return m===null||T(m)?(e.exit("definition"),r.parser.defined.push(i),t(m)):n(m)}}function Kp(e,t,n){return r;function r(l){return Y(l)?yt(e,i)(l):n(l)}function i(l){return Yn(e,o,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(l)}function o(l){return D(l)?N(e,a,"whitespace")(l):a(l)}function a(l){return l===null||T(l)?t(l):n(l)}}var Zr={name:"hardBreakEscape",tokenize:Gp};function Gp(e,t,n){return r;function r(o){return e.enter("hardBreakEscape"),e.consume(o),i}function i(o){return T(o)?(e.exit("hardBreakEscape"),t(o)):n(o)}}var ei={name:"headingAtx",resolve:Xp,tokenize:Jp};function Xp(e,t){let n=e.length-2,r=3,i,o;return e[r][1].type==="whitespace"&&(r+=2),n-2>r&&e[n][1].type==="whitespace"&&(n-=2),e[n][1].type==="atxHeadingSequence"&&(r===n-1||n-4>r&&e[n-2][1].type==="whitespace")&&(n-=r+1===n?2:4),n>r&&(i={type:"atxHeadingText",start:e[r][1].start,end:e[n][1].end},o={type:"chunkText",start:e[r][1].start,end:e[n][1].end,contentType:"text"},ce(e,r,n-r+1,[["enter",i,t],["enter",o,t],["exit",o,t],["exit",i,t]])),e}function Jp(e,t,n){let r=0;return i;function i(p){return e.enter("atxHeading"),o(p)}function o(p){return e.enter("atxHeadingSequence"),a(p)}function a(p){return p===35&&r++<6?(e.consume(p),a):p===null||Y(p)?(e.exit("atxHeadingSequence"),l(p)):n(p)}function l(p){return p===35?(e.enter("atxHeadingSequence"),s(p)):p===null||T(p)?(e.exit("atxHeading"),t(p)):D(p)?N(e,l,"whitespace")(p):(e.enter("atxHeadingText"),c(p))}function s(p){return p===35?(e.consume(p),s):(e.exit("atxHeadingSequence"),l(p))}function c(p){return p===null||p===35||Y(p)?(e.exit("atxHeadingText"),l(p)):(e.consume(p),c)}}var sl=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],ti=["pre","script","style","textarea"];var ni={concrete:true,name:"htmlFlow",resolveTo:ef,tokenize:tf},Qp={partial:true,tokenize:rf},Zp={partial:true,tokenize:nf};function ef(e){let t=e.length;for(;t--&&!(e[t][0]==="enter"&&e[t][1].type==="htmlFlow"););return t>1&&e[t-2][1].type==="linePrefix"&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function tf(e,t,n){let r=this,i,o,a,l,s;return c;function c(g){return p(g)}function p(g){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(g),u}function u(g){return g===33?(e.consume(g),f):g===47?(e.consume(g),o=true,v):g===63?(e.consume(g),i=3,r.interrupt?t:d):pe(g)?(e.consume(g),a=String.fromCharCode(g),w):n(g)}function f(g){return g===45?(e.consume(g),i=2,m):g===91?(e.consume(g),i=5,l=0,h):pe(g)?(e.consume(g),i=4,r.interrupt?t:d):n(g)}function m(g){return g===45?(e.consume(g),r.interrupt?t:d):n(g)}function h(g){let xe="CDATA[";return g===xe.charCodeAt(l++)?(e.consume(g),l===xe.length?r.interrupt?t:G:h):n(g)}function v(g){return pe(g)?(e.consume(g),a=String.fromCharCode(g),w):n(g)}function w(g){if(g===null||g===47||g===62||Y(g)){let xe=g===47,qe=a.toLowerCase();return !xe&&!o&&ti.includes(qe)?(i=1,r.interrupt?t(g):G(g)):sl.includes(a.toLowerCase())?(i=6,xe?(e.consume(g),y):r.interrupt?t(g):G(g)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(g):o?S(g):_(g))}return g===45||ae(g)?(e.consume(g),a+=String.fromCharCode(g),w):n(g)}function y(g){return g===62?(e.consume(g),r.interrupt?t:G):n(g)}function S(g){return D(g)?(e.consume(g),S):k(g)}function _(g){return g===47?(e.consume(g),k):g===58||g===95||pe(g)?(e.consume(g),M):D(g)?(e.consume(g),_):k(g)}function M(g){return g===45||g===46||g===58||g===95||ae(g)?(e.consume(g),M):A(g)}function A(g){return g===61?(e.consume(g),x):D(g)?(e.consume(g),A):_(g)}function x(g){return g===null||g===60||g===61||g===62||g===96?n(g):g===34||g===39?(e.consume(g),s=g,U):D(g)?(e.consume(g),x):q(g)}function U(g){return g===s?(e.consume(g),s=null,W):g===null||T(g)?n(g):(e.consume(g),U)}function q(g){return g===null||g===34||g===39||g===47||g===60||g===61||g===62||g===96||Y(g)?A(g):(e.consume(g),q)}function W(g){return g===47||g===62||D(g)?_(g):n(g)}function k(g){return g===62?(e.consume(g),Z):n(g)}function Z(g){return g===null||T(g)?G(g):D(g)?(e.consume(g),Z):n(g)}function G(g){return g===45&&i===2?(e.consume(g),X):g===60&&i===1?(e.consume(g),re):g===62&&i===4?(e.consume(g),J):g===63&&i===3?(e.consume(g),d):g===93&&i===5?(e.consume(g),he):T(g)&&(i===6||i===7)?(e.exit("htmlFlowData"),e.check(Qp,_e,P)(g)):g===null||T(g)?(e.exit("htmlFlowData"),P(g)):(e.consume(g),G)}function P(g){return e.check(Zp,H,_e)(g)}function H(g){return e.enter("lineEnding"),e.consume(g),e.exit("lineEnding"),F}function F(g){return g===null||T(g)?P(g):(e.enter("htmlFlowData"),G(g))}function X(g){return g===45?(e.consume(g),d):G(g)}function re(g){return g===47?(e.consume(g),a="",de):G(g)}function de(g){if(g===62){let xe=a.toLowerCase();return ti.includes(xe)?(e.consume(g),J):G(g)}return pe(g)&&a.length<8?(e.consume(g),a+=String.fromCharCode(g),de):G(g)}function he(g){return g===93?(e.consume(g),d):G(g)}function d(g){return g===62?(e.consume(g),J):g===45&&i===2?(e.consume(g),d):G(g)}function J(g){return g===null||T(g)?(e.exit("htmlFlowData"),_e(g)):(e.consume(g),J)}function _e(g){return e.exit("htmlFlow"),t(g)}}function nf(e,t,n){let r=this;return i;function i(a){return T(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o):n(a)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}function rf(e,t,n){return r;function r(i){return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),e.attempt(He,t,n)}}var ri={name:"htmlText",tokenize:of};function of(e,t,n){let r=this,i,o,a;return l;function l(d){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(d),s}function s(d){return d===33?(e.consume(d),c):d===47?(e.consume(d),A):d===63?(e.consume(d),_):pe(d)?(e.consume(d),q):n(d)}function c(d){return d===45?(e.consume(d),p):d===91?(e.consume(d),o=0,h):pe(d)?(e.consume(d),S):n(d)}function p(d){return d===45?(e.consume(d),m):n(d)}function u(d){return d===null?n(d):d===45?(e.consume(d),f):T(d)?(a=u,re(d)):(e.consume(d),u)}function f(d){return d===45?(e.consume(d),m):u(d)}function m(d){return d===62?X(d):d===45?f(d):u(d)}function h(d){let J="CDATA[";return d===J.charCodeAt(o++)?(e.consume(d),o===J.length?v:h):n(d)}function v(d){return d===null?n(d):d===93?(e.consume(d),w):T(d)?(a=v,re(d)):(e.consume(d),v)}function w(d){return d===93?(e.consume(d),y):v(d)}function y(d){return d===62?X(d):d===93?(e.consume(d),y):v(d)}function S(d){return d===null||d===62?X(d):T(d)?(a=S,re(d)):(e.consume(d),S)}function _(d){return d===null?n(d):d===63?(e.consume(d),M):T(d)?(a=_,re(d)):(e.consume(d),_)}function M(d){return d===62?X(d):_(d)}function A(d){return pe(d)?(e.consume(d),x):n(d)}function x(d){return d===45||ae(d)?(e.consume(d),x):U(d)}function U(d){return T(d)?(a=U,re(d)):D(d)?(e.consume(d),U):X(d)}function q(d){return d===45||ae(d)?(e.consume(d),q):d===47||d===62||Y(d)?W(d):n(d)}function W(d){return d===47?(e.consume(d),X):d===58||d===95||pe(d)?(e.consume(d),k):T(d)?(a=W,re(d)):D(d)?(e.consume(d),W):X(d)}function k(d){return d===45||d===46||d===58||d===95||ae(d)?(e.consume(d),k):Z(d)}function Z(d){return d===61?(e.consume(d),G):T(d)?(a=Z,re(d)):D(d)?(e.consume(d),Z):W(d)}function G(d){return d===null||d===60||d===61||d===62||d===96?n(d):d===34||d===39?(e.consume(d),i=d,P):T(d)?(a=G,re(d)):D(d)?(e.consume(d),G):(e.consume(d),H)}function P(d){return d===i?(e.consume(d),i=void 0,F):d===null?n(d):T(d)?(a=P,re(d)):(e.consume(d),P)}function H(d){return d===null||d===34||d===39||d===60||d===61||d===96?n(d):d===47||d===62||Y(d)?W(d):(e.consume(d),H)}function F(d){return d===47||d===62||Y(d)?W(d):n(d)}function X(d){return d===62?(e.consume(d),e.exit("htmlTextData"),e.exit("htmlText"),t):n(d)}function re(d){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(d),e.exit("lineEnding"),de}function de(d){return D(d)?N(e,he,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(d):he(d)}function he(d){return e.enter("htmlTextData"),a(d)}}var bt={name:"labelEnd",resolveAll:cf,resolveTo:uf,tokenize:pf},af={tokenize:ff},lf={tokenize:mf},sf={tokenize:df};function cf(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){let i=r.type==="labelImage"?4:2;r.type="data",t+=i;}}return e.length!==n.length&&ce(e,0,e.length,n),e}function uf(e,t){let n=e.length,r=0,i,o,a,l;for(;n--;)if(i=e[n][1],o){if(i.type==="link"||i.type==="labelLink"&&i._inactive)break;e[n][0]==="enter"&&i.type==="labelLink"&&(i._inactive=true);}else if(a){if(e[n][0]==="enter"&&(i.type==="labelImage"||i.type==="labelLink")&&!i._balanced&&(o=n,i.type!=="labelLink")){r=2;break}}else i.type==="labelEnd"&&(a=n);let s={type:e[o][1].type==="labelLink"?"link":"image",start:{...e[o][1].start},end:{...e[e.length-1][1].end}},c={type:"label",start:{...e[o][1].start},end:{...e[a][1].end}},p={type:"labelText",start:{...e[o+r+2][1].end},end:{...e[a-2][1].start}};return l=[["enter",s,t],["enter",c,t]],l=ke(l,e.slice(o+1,o+r+3)),l=ke(l,[["enter",p,t]]),l=ke(l,it(t.parser.constructs.insideSpan.null,e.slice(o+r+4,a-3),t)),l=ke(l,[["exit",p,t],e[a-2],e[a-1],["exit",c,t]]),l=ke(l,e.slice(a+1)),l=ke(l,[["exit",s,t]]),ce(e,o,e.length,l),e}function pf(e,t,n){let r=this,i=r.events.length,o,a;for(;i--;)if((r.events[i][1].type==="labelImage"||r.events[i][1].type==="labelLink")&&!r.events[i][1]._balanced){o=r.events[i][1];break}return l;function l(f){return o?o._inactive?u(f):(a=r.parser.defined.includes(ye(r.sliceSerialize({start:o.end,end:r.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(f),e.exit("labelMarker"),e.exit("labelEnd"),s):n(f)}function s(f){return f===40?e.attempt(af,p,a?p:u)(f):f===91?e.attempt(lf,p,a?c:u)(f):a?p(f):u(f)}function c(f){return e.attempt(sf,p,u)(f)}function p(f){return t(f)}function u(f){return o._balanced=true,n(f)}}function ff(e,t,n){return r;function r(u){return e.enter("resource"),e.enter("resourceMarker"),e.consume(u),e.exit("resourceMarker"),i}function i(u){return Y(u)?yt(e,o)(u):o(u)}function o(u){return u===41?p(u):$n(e,a,l,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(u)}function a(u){return Y(u)?yt(e,s)(u):p(u)}function l(u){return n(u)}function s(u){return u===34||u===39||u===40?Yn(e,c,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(u):p(u)}function c(u){return Y(u)?yt(e,p)(u):p(u)}function p(u){return u===41?(e.enter("resourceMarker"),e.consume(u),e.exit("resourceMarker"),e.exit("resource"),t):n(u)}}function mf(e,t,n){let r=this;return i;function i(l){return qn.call(r,e,o,a,"reference","referenceMarker","referenceString")(l)}function o(l){return r.parser.defined.includes(ye(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(l):n(l)}function a(l){return n(l)}}function df(e,t,n){return r;function r(o){return e.enter("reference"),e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),i}function i(o){return o===93?(e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),e.exit("reference"),t):n(o)}}var ii={name:"labelStartImage",resolveAll:bt.resolveAll,tokenize:hf};function hf(e,t,n){let r=this;return i;function i(l){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(l),e.exit("labelImageMarker"),o}function o(l){return l===91?(e.enter("labelMarker"),e.consume(l),e.exit("labelMarker"),e.exit("labelImage"),a):n(l)}function a(l){return l===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(l):t(l)}}var oi={name:"labelStartLink",resolveAll:bt.resolveAll,tokenize:gf};function gf(e,t,n){let r=this;return i;function i(a){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(a),e.exit("labelMarker"),e.exit("labelLink"),o}function o(a){return a===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(a):t(a)}}var on={name:"lineEnding",tokenize:vf};function vf(e,t){return n;function n(r){return e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),N(e,t,"linePrefix")}}var xt={name:"thematicBreak",tokenize:yf};function yf(e,t,n){let r=0,i;return o;function o(c){return e.enter("thematicBreak"),a(c)}function a(c){return i=c,l(c)}function l(c){return c===i?(e.enter("thematicBreakSequence"),s(c)):r>=3&&(c===null||T(c))?(e.exit("thematicBreak"),t(c)):n(c)}function s(c){return c===i?(e.consume(c),r++,s):(e.exit("thematicBreakSequence"),D(c)?N(e,l,"whitespace")(c):l(c))}}var be={continuation:{tokenize:kf},exit:zf,name:"list",tokenize:wf},bf={partial:true,tokenize:Sf},xf={partial:true,tokenize:_f};function wf(e,t,n){let r=this,i=r.events[r.events.length-1],o=i&&i[1].type==="linePrefix"?i[2].sliceSerialize(i[1],true).length:0,a=0;return l;function l(m){let h=r.containerState.type||(m===42||m===43||m===45?"listUnordered":"listOrdered");if(h==="listUnordered"?!r.containerState.marker||m===r.containerState.marker:en(m)){if(r.containerState.type||(r.containerState.type=h,e.enter(h,{_container:true})),h==="listUnordered")return e.enter("listItemPrefix"),m===42||m===45?e.check(xt,n,c)(m):c(m);if(!r.interrupt||m===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),s(m)}return n(m)}function s(m){return en(m)&&++a<10?(e.consume(m),s):(!r.interrupt||a<2)&&(r.containerState.marker?m===r.containerState.marker:m===41||m===46)?(e.exit("listItemValue"),c(m)):n(m)}function c(m){return e.enter("listItemMarker"),e.consume(m),e.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||m,e.check(He,r.interrupt?n:p,e.attempt(bf,f,u))}function p(m){return r.containerState.initialBlankLine=true,o++,f(m)}function u(m){return D(m)?(e.enter("listItemPrefixWhitespace"),e.consume(m),e.exit("listItemPrefixWhitespace"),f):n(m)}function f(m){return r.containerState.size=o+r.sliceSerialize(e.exit("listItemPrefix"),true).length,t(m)}}function kf(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(He,i,o);function i(l){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,N(e,t,"listItemIndent",r.containerState.size+1)(l)}function o(l){return r.containerState.furtherBlankLines||!D(l)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,a(l)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(xf,t,a)(l))}function a(l){return r.containerState._closeFlow=true,r.interrupt=void 0,N(e,e.attempt(be,t,n),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(l)}}function _f(e,t,n){let r=this;return N(e,i,"listItemIndent",r.containerState.size+1);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="listItemIndent"&&a[2].sliceSerialize(a[1],true).length===r.containerState.size?t(o):n(o)}}function zf(e){e.exit(this.containerState.type);}function Sf(e,t,n){let r=this;return N(e,i,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function i(o){let a=r.events[r.events.length-1];return !D(o)&&a&&a[1].type==="listItemPrefixWhitespace"?t(o):n(o)}}var Kn={name:"setextUnderline",resolveTo:Cf,tokenize:Ef};function Cf(e,t){let n=e.length,r,i,o;for(;n--;)if(e[n][0]==="enter"){if(e[n][1].type==="content"){r=n;break}e[n][1].type==="paragraph"&&(i=n);}else e[n][1].type==="content"&&e.splice(n,1),!o&&e[n][1].type==="definition"&&(o=n);let a={type:"setextHeading",start:{...e[r][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",o?(e.splice(i,0,["enter",a,t]),e.splice(o+1,0,["exit",e[r][1],t]),e[r][1].end={...e[o][1].end}):e[r][1]=a,e.push(["exit",a,t]),e}function Ef(e,t,n){let r=this,i;return o;function o(c){let p=r.events.length,u;for(;p--;)if(r.events[p][1].type!=="lineEnding"&&r.events[p][1].type!=="linePrefix"&&r.events[p][1].type!=="content"){u=r.events[p][1].type==="paragraph";break}return !r.parser.lazy[r.now().line]&&(r.interrupt||u)?(e.enter("setextHeadingLine"),i=c,a(c)):n(c)}function a(c){return e.enter("setextHeadingLineSequence"),l(c)}function l(c){return c===i?(e.consume(c),l):(e.exit("setextHeadingLineSequence"),D(c)?N(e,s,"lineSuffix")(c):s(c))}function s(c){return c===null||T(c)?(e.exit("setextHeadingLine"),t(c)):n(c)}}var cl={tokenize:If};function If(e){let t=this,n=e.attempt(He,r,e.attempt(this.parser.constructs.flowInitial,i,N(e,e.attempt(this.parser.constructs.flow,i,e.attempt(Jr,i)),"linePrefix")));return n;function r(o){if(o===null){e.consume(o);return}return e.enter("lineEndingBlank"),e.consume(o),e.exit("lineEndingBlank"),t.currentConstruct=void 0,n}function i(o){if(o===null){e.consume(o);return}return e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),t.currentConstruct=void 0,n}}var ul={resolveAll:dl()},pl=ml("string"),fl=ml("text");function ml(e){return {resolveAll:dl(e==="text"?Tf:void 0),tokenize:t};function t(n){let r=this,i=this.parser.constructs[e],o=n.attempt(i,a,l);return a;function a(p){return c(p)?o(p):l(p)}function l(p){if(p===null){n.consume(p);return}return n.enter("data"),n.consume(p),s}function s(p){return c(p)?(n.exit("data"),o(p)):(n.consume(p),s)}function c(p){if(p===null)return  true;let u=i[p],f=-1;if(u)for(;++f<u.length;){let m=u[f];if(!m.previous||m.previous.call(r,r.previous))return  true}return  false}}}function dl(e){return t;function t(n,r){let i=-1,o;for(;++i<=n.length;)o===void 0?n[i]&&n[i][1].type==="data"&&(o=i,i++):(!n[i]||n[i][1].type!=="data")&&(i!==o+2&&(n[o][1].end=n[i-1][1].end,n.splice(o+2,i-o-2),i=o+2),o=void 0);return e?e(n,r):n}}function Tf(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type==="lineEnding")&&e[n-1][1].type==="data"){let r=e[n-1][1],i=t.sliceStream(r),o=i.length,a=-1,l=0,s;for(;o--;){let c=i[o];if(typeof c=="string"){for(a=c.length;c.charCodeAt(a-1)===32;)l++,a--;if(a)break;a=-1;}else if(c===-2)s=true,l++;else if(c!==-1){o++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(l=0),l){let c={type:n===e.length||s||l<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:o?a:r.start._bufferIndex+a,_index:r.start._index+o,line:r.end.line,column:r.end.column-l,offset:r.end.offset-l},end:{...r.end}};r.end={...c.start},r.start.offset===r.end.offset?Object.assign(r,c):(e.splice(n,0,["enter",c,t],["exit",c,t]),n+=2);}n++;}return e}var ai={};yo(ai,{attentionMarkers:()=>Of,contentInitial:()=>Pf,disable:()=>Ff,document:()=>Af,flow:()=>Mf,flowInitial:()=>Lf,insideSpan:()=>Df,string:()=>Rf,text:()=>Nf});var Af={42:be,43:be,45:be,48:be,49:be,50:be,51:be,52:be,53:be,54:be,55:be,56:be,57:be,62:Un},Pf={91:Qr},Lf={[-2]:nn,[-1]:nn,32:nn},Mf={35:ei,42:xt,45:[Kn,xt],60:ni,61:Kn,95:xt,96:jn,126:jn},Rf={38:Vn,92:Bn},Nf={[-5]:on,[-4]:on,[-3]:on,33:ii,38:Vn,42:tn,60:[Gr,ri],91:oi,92:[Zr,Bn],93:bt,95:tn,96:Xr},Df={null:[tn,ul]},Of={null:[42,95]},Ff={null:[]};function hl(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},o=[],a=[],l=[],c={attempt:W(U),check:W(q),consume:M,enter:A,exit:x,interrupt:W(q,{interrupt:true})},p={code:null,containerState:{},defineSkip:y,events:[],now:w,parser:e,previous:null,sliceSerialize:h,sliceStream:v,write:m},u=t.tokenize.call(p,c);return t.resolveAll&&o.push(t),p;function m(P){return a=ke(a,P),S(),a[a.length-1]!==null?[]:(k(t,0),p.events=it(o,p.events,p),p.events)}function h(P,H){return Bf(v(P),H)}function v(P){return Uf(a,P)}function w(){let{_bufferIndex:P,_index:H,line:F,column:X,offset:re}=r;return {_bufferIndex:P,_index:H,line:F,column:X,offset:re}}function y(P){i[P.line]=P.column,G();}function S(){let P;for(;r._index<a.length;){let H=a[r._index];if(typeof H=="string")for(P=r._index,r._bufferIndex<0&&(r._bufferIndex=0);r._index===P&&r._bufferIndex<H.length;)_(H.charCodeAt(r._bufferIndex));else _(H);}}function _(P){u=u(P);}function M(P){T(P)?(r.line++,r.column=1,r.offset+=P===-3?2:1,G()):P!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===a[r._index].length&&(r._bufferIndex=-1,r._index++)),p.previous=P;}function A(P,H){let F=H||{};return F.type=P,F.start=w(),p.events.push(["enter",F,p]),l.push(F),F}function x(P){let H=l.pop();return H.end=w(),p.events.push(["exit",H,p]),H}function U(P,H){k(P,H.from);}function q(P,H){H.restore();}function W(P,H){return F;function F(X,re,de){let he,d,J,_e;return Array.isArray(X)?xe(X):"tokenize"in X?xe([X]):g(X);function g(ue){return Ze;function Ze(ze){let Ee=ze!==null&&ue[ze],Oe=ze!==null&&ue.null,Et=[...Array.isArray(Ee)?Ee:Ee?[Ee]:[],...Array.isArray(Oe)?Oe:Oe?[Oe]:[]];return xe(Et)(ze)}}function xe(ue){return he=ue,d=0,ue.length===0?de:qe(ue[d])}function qe(ue){return Ze;function Ze(ze){return _e=Z(),J=ue,ue.partial||(p.currentConstruct=ue),ue.name&&p.parser.constructs.disable.null.includes(ue.name)?Ct():ue.tokenize.call(H?Object.assign(Object.create(p),H):p,c,jt,Ct)(ze)}}function jt(ue){return P(J,_e),re}function Ct(ue){return _e.restore(),++d<he.length?qe(he[d]):de}}}function k(P,H){P.resolveAll&&!o.includes(P)&&o.push(P),P.resolve&&ce(p.events,H,p.events.length-H,P.resolve(p.events.slice(H),p)),P.resolveTo&&(p.events=P.resolveTo(p.events,p));}function Z(){let P=w(),H=p.previous,F=p.currentConstruct,X=p.events.length,re=Array.from(l);return {from:X,restore:de};function de(){r=P,p.previous=H,p.currentConstruct=F,p.events.length=X,l=re,G();}}function G(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1);}}function Uf(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,o=t.end._bufferIndex,a;if(n===i)a=[e[n].slice(r,o)];else {if(a=e.slice(n,i),r>-1){let l=a[0];typeof l=="string"?a[0]=l.slice(r):a.shift();}o>0&&a.push(e[i].slice(0,o));}return a}function Bf(e,t){let n=-1,r=[],i;for(;++n<e.length;){let o=e[n],a;if(typeof o=="string")a=o;else switch(o){case  -5:{a="\r";break}case  -4:{a=`
`;break}case  -3:{a=`\r
`;break}case  -2:{a=t?" ":"	";break}case  -1:{if(!t&&i)continue;a=" ";break}default:a=String.fromCharCode(o);}i=o===-2,r.push(a);}return r.join("")}function li(e){let r={constructs:On([ai,...(e||{}).extensions||[]]),content:i(rl),defined:[],document:i(ol),flow:i(cl),lazy:{},string:i(pl),text:i(fl)};return r;function i(o){return a;function a(l){return hl(r,o,l)}}}function si(e){for(;!Wn(e););return e}var gl=/[\0\t\n\r]/g;function ci(){let e=1,t="",n=true,r;return i;function i(o,a,l){let s=[],c,p,u,f,m;for(o=t+(typeof o=="string"?o.toString():new TextDecoder(a||void 0).decode(o)),u=0,t="",n&&(o.charCodeAt(0)===65279&&u++,n=void 0);u<o.length;){if(gl.lastIndex=u,c=gl.exec(o),f=c&&c.index!==void 0?c.index:o.length,m=o.charCodeAt(f),!c){t=o.slice(u);break}if(m===10&&u===f&&r)s.push(-3),r=void 0;else switch(r&&(s.push(-5),r=void 0),u<f&&(s.push(o.slice(u,f)),e+=f-u),m){case 0:{s.push(65533),e++;break}case 9:{for(p=Math.ceil(e/4)*4,s.push(-2);e++<p;)s.push(-1);break}case 10:{s.push(-4),e=1;break}default:r=true,e=1;}u=f+1;}return l&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var Vf=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function vl(e){return e.replace(Vf,jf)}function jf(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let i=n.charCodeAt(1),o=i===120||i===88;return Fn(n.slice(o?2:1),o?16:10)}return At(n)||e}var bl={}.hasOwnProperty;function ui(e,t,n){return t&&typeof t=="object"&&(n=t,t=void 0),Hf(n)(si(li(n).document().write(ci()(e,t,true))))}function Hf(e){let t={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:o(O),autolinkProtocol:W,autolinkEmail:W,atxHeading:o(fn),blockQuote:o(ze),characterEscape:W,characterReference:W,codeFenced:o(Ee),codeFencedFenceInfo:a,codeFencedFenceMeta:a,codeIndented:o(Ee,a),codeText:o(Oe,a),codeTextData:W,data:W,codeFlowValue:W,definition:o(Et),definitionDestinationString:a,definitionLabelString:a,definitionTitleString:a,emphasis:o(dr),hardBreakEscape:o(mn),hardBreakTrailing:o(mn),htmlFlow:o(C,a),htmlFlowData:W,htmlText:o(C,a),htmlTextData:W,image:o(L),label:a,link:o(O),listItem:o(K),listItemValue:f,listOrdered:o(R,u),listUnordered:o(R),paragraph:o(Q),reference:g,referenceString:a,resourceDestinationString:a,resourceTitleString:a,setextHeading:o(fn),strong:o(Fe),thematicBreak:o(Ht)},exit:{atxHeading:s(),atxHeadingSequence:A,autolink:s(),autolinkEmail:Ze,autolinkProtocol:ue,blockQuote:s(),characterEscapeValue:k,characterReferenceMarkerHexadecimal:qe,characterReferenceMarkerNumeric:qe,characterReferenceValue:jt,characterReference:Ct,codeFenced:s(w),codeFencedFence:v,codeFencedFenceInfo:m,codeFencedFenceMeta:h,codeFlowValue:k,codeIndented:s(y),codeText:s(F),codeTextData:k,data:k,definition:s(),definitionDestinationString:M,definitionLabelString:S,definitionTitleString:_,emphasis:s(),hardBreakEscape:s(G),hardBreakTrailing:s(G),htmlFlow:s(P),htmlFlowData:k,htmlText:s(H),htmlTextData:k,image:s(re),label:he,labelText:de,lineEnding:Z,link:s(X),listItem:s(),listOrdered:s(),listUnordered:s(),paragraph:s(),referenceString:xe,resourceDestinationString:d,resourceTitleString:J,resource:_e,setextHeading:s(q),setextHeadingLineSequence:U,setextHeadingText:x,strong:s(),thematicBreak:s()}};xl(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(z){let I={type:"root",children:[]},V={stack:[I],tokenStack:[],config:t,enter:l,exit:c,buffer:a,resume:p,data:n},$=[],ee=-1;for(;++ee<z.length;)if(z[ee][1].type==="listOrdered"||z[ee][1].type==="listUnordered")if(z[ee][0]==="enter")$.push(ee);else {let Te=$.pop();ee=i(z,Te,ee);}for(ee=-1;++ee<z.length;){let Te=t[z[ee][0]];bl.call(Te,z[ee][1].type)&&Te[z[ee][1].type].call(Object.assign({sliceSerialize:z[ee][2].sliceSerialize},V),z[ee][1]);}if(V.tokenStack.length>0){let Te=V.tokenStack[V.tokenStack.length-1];(Te[1]||yl).call(V,void 0,Te[0]);}for(I.position={start:ot(z.length>0?z[0][1].start:{line:1,column:1,offset:0}),end:ot(z.length>0?z[z.length-2][1].end:{line:1,column:1,offset:0})},ee=-1;++ee<t.transforms.length;)I=t.transforms[ee](I)||I;return I}function i(z,I,V){let $=I-1,ee=-1,Te=false,Ue,ne,fe,Se;for(;++$<=V;){let ge=z[$];switch(ge[1].type){case "listUnordered":case "listOrdered":case "blockQuote":{ge[0]==="enter"?ee++:ee--,Se=void 0;break}case "lineEndingBlank":{ge[0]==="enter"&&(Ue&&!Se&&!ee&&!fe&&(fe=$),Se=void 0);break}case "linePrefix":case "listItemValue":case "listItemMarker":case "listItemPrefix":case "listItemPrefixWhitespace":break;default:Se=void 0;}if(!ee&&ge[0]==="enter"&&ge[1].type==="listItemPrefix"||ee===-1&&ge[0]==="exit"&&(ge[1].type==="listUnordered"||ge[1].type==="listOrdered")){if(Ue){let et=$;for(ne=void 0;et--;){let Pe=z[et];if(Pe[1].type==="lineEnding"||Pe[1].type==="lineEndingBlank"){if(Pe[0]==="exit")continue;ne&&(z[ne][1].type="lineEndingBlank",Te=true),Pe[1].type="lineEnding",ne=et;}else if(!(Pe[1].type==="linePrefix"||Pe[1].type==="blockQuotePrefix"||Pe[1].type==="blockQuotePrefixWhitespace"||Pe[1].type==="blockQuoteMarker"||Pe[1].type==="listItemIndent"))break}fe&&(!ne||fe<ne)&&(Ue._spread=true),Ue.end=Object.assign({},ne?z[ne][1].start:ge[1].end),z.splice(ne||$,0,["exit",Ue,ge[2]]),$++,V++;}if(ge[1].type==="listItemPrefix"){let et={type:"listItem",_spread:false,start:Object.assign({},ge[1].start),end:void 0};Ue=et,z.splice($,0,["enter",et,ge[2]]),$++,V++,fe=void 0,Se=true;}}}return z[I][1]._spread=Te,V}function o(z,I){return V;function V($){l.call(this,z($),$),I&&I.call(this,$);}}function a(){this.stack.push({type:"fragment",children:[]});}function l(z,I,V){this.stack[this.stack.length-1].children.push(z),this.stack.push(z),this.tokenStack.push([I,V||void 0]),z.position={start:ot(I.start),end:void 0};}function s(z){return I;function I(V){z&&z.call(this,V),c.call(this,V);}}function c(z,I){let V=this.stack.pop(),$=this.tokenStack.pop();if($)$[0].type!==z.type&&(I?I.call(this,z,$[0]):($[1]||yl).call(this,z,$[0]));else throw new Error("Cannot close `"+z.type+"` ("+nt({start:z.start,end:z.end})+"): it\u2019s not open");V.position.end=ot(z.end);}function p(){return ht(this.stack.pop())}function u(){this.data.expectingFirstListItemValue=true;}function f(z){if(this.data.expectingFirstListItemValue){let I=this.stack[this.stack.length-2];I.start=Number.parseInt(this.sliceSerialize(z),10),this.data.expectingFirstListItemValue=void 0;}}function m(){let z=this.resume(),I=this.stack[this.stack.length-1];I.lang=z;}function h(){let z=this.resume(),I=this.stack[this.stack.length-1];I.meta=z;}function v(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=true);}function w(){let z=this.resume(),I=this.stack[this.stack.length-1];I.value=z.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0;}function y(){let z=this.resume(),I=this.stack[this.stack.length-1];I.value=z.replace(/(\r?\n|\r)$/g,"");}function S(z){let I=this.resume(),V=this.stack[this.stack.length-1];V.label=I,V.identifier=ye(this.sliceSerialize(z)).toLowerCase();}function _(){let z=this.resume(),I=this.stack[this.stack.length-1];I.title=z;}function M(){let z=this.resume(),I=this.stack[this.stack.length-1];I.url=z;}function A(z){let I=this.stack[this.stack.length-1];if(!I.depth){let V=this.sliceSerialize(z).length;I.depth=V;}}function x(){this.data.setextHeadingSlurpLineEnding=true;}function U(z){let I=this.stack[this.stack.length-1];I.depth=this.sliceSerialize(z).codePointAt(0)===61?1:2;}function q(){this.data.setextHeadingSlurpLineEnding=void 0;}function W(z){let V=this.stack[this.stack.length-1].children,$=V[V.length-1];(!$||$.type!=="text")&&($=Ie(),$.position={start:ot(z.start),end:void 0},V.push($)),this.stack.push($);}function k(z){let I=this.stack.pop();I.value+=this.sliceSerialize(z),I.position.end=ot(z.end);}function Z(z){let I=this.stack[this.stack.length-1];if(this.data.atHardBreak){let V=I.children[I.children.length-1];V.position.end=ot(z.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(I.type)&&(W.call(this,z),k.call(this,z));}function G(){this.data.atHardBreak=true;}function P(){let z=this.resume(),I=this.stack[this.stack.length-1];I.value=z;}function H(){let z=this.resume(),I=this.stack[this.stack.length-1];I.value=z;}function F(){let z=this.resume(),I=this.stack[this.stack.length-1];I.value=z;}function X(){let z=this.stack[this.stack.length-1];if(this.data.inReference){let I=this.data.referenceType||"shortcut";z.type+="Reference",z.referenceType=I,delete z.url,delete z.title;}else delete z.identifier,delete z.label;this.data.referenceType=void 0;}function re(){let z=this.stack[this.stack.length-1];if(this.data.inReference){let I=this.data.referenceType||"shortcut";z.type+="Reference",z.referenceType=I,delete z.url,delete z.title;}else delete z.identifier,delete z.label;this.data.referenceType=void 0;}function de(z){let I=this.sliceSerialize(z),V=this.stack[this.stack.length-2];V.label=vl(I),V.identifier=ye(I).toLowerCase();}function he(){let z=this.stack[this.stack.length-1],I=this.resume(),V=this.stack[this.stack.length-1];if(this.data.inReference=true,V.type==="link"){let $=z.children;V.children=$;}else V.alt=I;}function d(){let z=this.resume(),I=this.stack[this.stack.length-1];I.url=z;}function J(){let z=this.resume(),I=this.stack[this.stack.length-1];I.title=z;}function _e(){this.data.inReference=void 0;}function g(){this.data.referenceType="collapsed";}function xe(z){let I=this.resume(),V=this.stack[this.stack.length-1];V.label=I,V.identifier=ye(this.sliceSerialize(z)).toLowerCase(),this.data.referenceType="full";}function qe(z){this.data.characterReferenceType=z.type;}function jt(z){let I=this.sliceSerialize(z),V=this.data.characterReferenceType,$;V?($=Fn(I,V==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):$=At(I);let ee=this.stack[this.stack.length-1];ee.value+=$;}function Ct(z){let I=this.stack.pop();I.position.end=ot(z.end);}function ue(z){k.call(this,z);let I=this.stack[this.stack.length-1];I.url=this.sliceSerialize(z);}function Ze(z){k.call(this,z);let I=this.stack[this.stack.length-1];I.url="mailto:"+this.sliceSerialize(z);}function ze(){return {type:"blockquote",children:[]}}function Ee(){return {type:"code",lang:null,meta:null,value:""}}function Oe(){return {type:"inlineCode",value:""}}function Et(){return {type:"definition",identifier:"",label:null,title:null,url:""}}function dr(){return {type:"emphasis",children:[]}}function fn(){return {type:"heading",depth:0,children:[]}}function mn(){return {type:"break"}}function C(){return {type:"html",value:""}}function L(){return {type:"image",title:null,url:"",alt:null}}function O(){return {type:"link",title:null,url:"",children:[]}}function R(z){return {type:"list",ordered:z.type==="listOrdered",start:null,spread:z._spread,children:[]}}function K(z){return {type:"listItem",spread:z._spread,checked:null,children:[]}}function Q(){return {type:"paragraph",children:[]}}function Fe(){return {type:"strong",children:[]}}function Ie(){return {type:"text",value:""}}function Ht(){return {type:"thematicBreak"}}}function ot(e){return {line:e.line,column:e.column,offset:e.offset}}function xl(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?xl(e,r):Wf(e,r);}}function Wf(e,t){let n;for(n in t)if(bl.call(t,n))switch(n){case "canContainEols":{let r=t[n];r&&e[n].push(...r);break}case "transforms":{let r=t[n];r&&e[n].push(...r);break}case "enter":case "exit":{let r=t[n];r&&Object.assign(e[n],r);break}}}function yl(e,t){throw e?new Error("Cannot close `"+e.type+"` ("+nt({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+nt({start:t.start,end:t.end})+") is open"):new Error("Cannot close document, a token (`"+t.type+"`, "+nt({start:t.start,end:t.end})+") is still open")}function Gn(e){let t=this;t.parser=n;function n(r){return ui(r,{...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})}}function wl(e,t){let n={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),true)};return e.patch(t,n),e.applyData(t,n)}function kl(e,t){let n={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:"text",value:`
`}]}function _l(e,t){let n=t.value?t.value+`
`:"",r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=["language-"+i[0]]);let o={type:"element",tagName:"code",properties:r,children:[{type:"text",value:n}]};return t.meta&&(o.data={meta:t.meta}),e.patch(t,o),o=e.applyData(t,o),o={type:"element",tagName:"pre",properties:{},children:[o]},e.patch(t,o),o}function zl(e,t){let n={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Sl(e,t){let n={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Cl(e,t){let n=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=String(t.identifier).toUpperCase(),i=Me(r.toLowerCase()),o=e.footnoteOrder.indexOf(r),a,l=e.footnoteCounts.get(r);l===void 0?(l=0,e.footnoteOrder.push(r),a=e.footnoteOrder.length):a=o+1,l+=1,e.footnoteCounts.set(r,l);let s={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+i,id:n+"fnref-"+i+(l>1?"-"+l:""),dataFootnoteRef:true,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(a)}]};e.patch(t,s);let c={type:"element",tagName:"sup",properties:{},children:[s]};return e.patch(t,c),e.applyData(t,c)}function El(e,t){let n={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Il(e,t){if(e.options.allowDangerousHtml){let n={type:"raw",value:t.value};return e.patch(t,n),e.applyData(t,n)}}function Xn(e,t){let n=t.referenceType,r="]";if(n==="collapsed"?r+="[]":n==="full"&&(r+="["+(t.label||t.identifier)+"]"),t.type==="imageReference")return [{type:"text",value:"!["+t.alt+r}];let i=e.all(t),o=i[0];o&&o.type==="text"?o.value="["+o.value:i.unshift({type:"text",value:"["});let a=i[i.length-1];return a&&a.type==="text"?a.value+=r:i.push({type:"text",value:r}),i}function Tl(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Xn(e,t);let i={src:Me(r.url||""),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"img",properties:i,children:[]};return e.patch(t,o),e.applyData(t,o)}function Al(e,t){let n={src:Me(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"img",properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function Pl(e,t){let n={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,n);let r={type:"element",tagName:"code",properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function Ll(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Xn(e,t);let i={href:Me(r.url||"")};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"a",properties:i,children:e.all(t)};return e.patch(t,o),e.applyData(t,o)}function Ml(e,t){let n={href:Me(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"a",properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Rl(e,t,n){let r=e.all(t),i=n?$f(n):Nl(t),o={},a=[];if(typeof t.checked=="boolean"){let p=r[0],u;p&&p.type==="element"&&p.tagName==="p"?u=p:(u={type:"element",tagName:"p",properties:{},children:[]},r.unshift(u)),u.children.length>0&&u.children.unshift({type:"text",value:" "}),u.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:true},children:[]}),o.className=["task-list-item"];}let l=-1;for(;++l<r.length;){let p=r[l];(i||l!==0||p.type!=="element"||p.tagName!=="p")&&a.push({type:"text",value:`
`}),p.type==="element"&&p.tagName==="p"&&!i?a.push(...p.children):a.push(p);}let s=r[r.length-1];s&&(i||s.type!=="element"||s.tagName!=="p")&&a.push({type:"text",value:`
`});let c={type:"element",tagName:"li",properties:o,children:a};return e.patch(t,c),e.applyData(t,c)}function $f(e){let t=false;if(e.type==="list"){t=e.spread||false;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=Nl(n[r]);}return t}function Nl(e){let t=e.spread;return t??e.children.length>1}function Dl(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start=="number"&&t.start!==1&&(n.start=t.start);++i<r.length;){let a=r[i];if(a.type==="element"&&a.tagName==="li"&&a.properties&&Array.isArray(a.properties.className)&&a.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}let o={type:"element",tagName:t.ordered?"ol":"ul",properties:n,children:e.wrap(r,true)};return e.patch(t,o),e.applyData(t,o)}function Ol(e,t){let n={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Fl(e,t){let n={type:"root",children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function Ul(e,t){let n={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Bl(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let a={type:"element",tagName:"thead",properties:{},children:e.wrap([r],true)};e.patch(t.children[0],a),i.push(a);}if(n.length>0){let a={type:"element",tagName:"tbody",properties:{},children:e.wrap(n,true)},l=Tt(t.children[1]),s=Nn(t.children[t.children.length-1]);l&&s&&(a.position={start:l,end:s}),i.push(a);}let o={type:"element",tagName:"table",properties:{},children:e.wrap(i,true)};return e.patch(t,o),e.applyData(t,o)}function Vl(e,t,n){let r=n?n.children:void 0,o=(r?r.indexOf(t):1)===0?"th":"td",a=n&&n.type==="table"?n.align:void 0,l=a?a.length:t.children.length,s=-1,c=[];for(;++s<l;){let u=t.children[s],f={},m=a?a[s]:void 0;m&&(f.align=m);let h={type:"element",tagName:o,properties:f,children:[]};u&&(h.children=e.all(u),e.patch(u,h),h=e.applyData(u,h)),c.push(h);}let p={type:"element",tagName:"tr",properties:{},children:e.wrap(c,true)};return e.patch(t,p),e.applyData(t,p)}function jl(e,t){let n={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Wl(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,o=[];for(;r;)o.push(Hl(t.slice(i,r.index),i>0,true),r[0]),i=r.index+r[0].length,r=n.exec(t);return o.push(Hl(t.slice(i),i>0,false)),o.join("")}function Hl(e,t,n){let r=0,i=e.length;if(t){let o=e.codePointAt(r);for(;o===9||o===32;)r++,o=e.codePointAt(r);}if(n){let o=e.codePointAt(i-1);for(;o===9||o===32;)i--,o=e.codePointAt(i-1);}return i>r?e.slice(r,i):""}function $l(e,t){let n={type:"text",value:Wl(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function ql(e,t){let n={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var Yl={blockquote:wl,break:kl,code:_l,delete:zl,emphasis:Sl,footnoteReference:Cl,heading:El,html:Il,imageReference:Tl,image:Al,inlineCode:Pl,linkReference:Ll,link:Ml,listItem:Rl,list:Dl,paragraph:Ol,root:Fl,strong:Ul,table:Bl,tableCell:jl,tableRow:Vl,text:$l,thematicBreak:ql,toml:Jn,yaml:Jn,definition:Jn,footnoteDefinition:Jn};function Jn(){}var{defineProperty:Gf}=Object,Zl=typeof self=="object"?self:globalThis,Kl=(e,t)=>{switch(e){case "Function":case "SharedWorker":case "Worker":case "eval":case "setInterval":case "setTimeout":throw new TypeError("unable to deserialize "+e)}return new Zl[e](t)},Xf=(e,t)=>{let n=(i,o)=>(e.set(o,i),i),r=i=>{if(e.has(i))return e.get(i);let[o,a]=t[i];switch(o){case 0:case  -1:return n(a,i);case 1:{let l=n([],i);for(let s of a)l.push(r(s));return l}case 2:{let l=n({},i);for(let[s,c]of a){let p=r(s),u=r(c);p==="__proto__"?Gf(l,p,{value:u,configurable:true,enumerable:true,writable:true}):l[p]=u;}return l}case 3:return n(new Date(a),i);case 4:{let{source:l,flags:s}=a;return n(new RegExp(l,s),i)}case 5:{let l=n(new Map,i);for(let[s,c]of a)l.set(r(s),r(c));return l}case 6:{let l=n(new Set,i);for(let s of a)l.add(r(s));return l}case 7:{let{name:l,message:s}=a;return n(typeof Zl[l]=="function"?Kl(l,s):new Error(s),i)}case 8:return n(BigInt(a),i);case "BigInt":return n(Object(BigInt(a)),i);case "ArrayBuffer":return n(new Uint8Array(a).buffer,a);case "DataView":{let{buffer:l}=new Uint8Array(a);return n(new DataView(l),a)}case "-0":return  -0}return n(Kl(o,a),i)};return r},mi=e=>Xf(new Map,e)(0);var wt="",{toString:Jf}={},{keys:Qf,is:Zf}=Object,an=e=>{let t=typeof e;if(t!=="object"||!e)return [0,t];let n=Jf.call(e).slice(8,-1);switch(n){case "Array":return [1,wt];case "Object":return [2,wt];case "Date":return [3,wt];case "RegExp":return [4,wt];case "Map":return [5,wt];case "Set":return [6,wt];case "DataView":return [1,n]}return n.includes("Array")?[1,n]:e instanceof Error?[7,e.name||"Error"]:[2,n]},Zn=([e,t])=>e===0&&(t==="function"||t==="symbol"),em=(e,t,n,r)=>{let i=(a,l)=>{let s=r.push(a)-1;return n.set(l,s),s},o=a=>{if(n.has(a))return n.get(a);let[l,s]=an(a);switch(l){case 0:{let p=a;switch(s){case "bigint":l=8,p=a.toString();break;case "number":if(!a&&Zf(a,-0))return r.push(["-0"])-1;break;case "function":case "symbol":if(e)throw new TypeError("unable to serialize "+s);p=null;break;case "undefined":return i([-1],a)}return i([l,p],a)}case 1:{if(s){let f=a;return s==="DataView"?f=new Uint8Array(a.buffer):s==="ArrayBuffer"&&(f=new Uint8Array(a)),i([s,[...f]],a)}let p=[],u=i([l,p],a);for(let f of a)p.push(o(f));return u}case 2:{if(s)switch(s){case "BigInt":return i([s,a.toString()],a);case "Boolean":case "Number":case "String":return i([s,a.valueOf()],a)}if(t&&"toJSON"in a)return o(a.toJSON());let p=[],u=i([l,p],a);for(let f of Qf(a))(e||!Zn(an(a[f])))&&p.push([o(f),o(a[f])]);return u}case 3:return i([l,isNaN(a.getTime())?wt:a.toISOString()],a);case 4:{let{source:p,flags:u}=a;return i([l,{source:p,flags:u}],a)}case 5:{let p=[],u=i([l,p],a);for(let[f,m]of a)(e||!(Zn(an(f))||Zn(an(m))))&&p.push([o(f),o(m)]);return u}case 6:{let p=[],u=i([l,p],a);for(let f of a)(e||!Zn(an(f)))&&p.push(o(f));return u}}let{message:c}=a;return i([l,{name:s,message:c}],a)};return o},di=(e,{json:t,lossy:n}={})=>{let r=[];return em(!(t||n),!!t,new Map,r)(e),r};var Pt=typeof structuredClone=="function"?(e,t)=>t&&("json"in t||"lossy"in t)?mi(di(e,t)):structuredClone(e):(e,t)=>mi(di(e,t));function tm(e,t){let n=[{type:"text",value:"\u21A9"}];return t>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),n}function nm(e,t){return "Back to reference "+(e+1)+(t>1?"-"+t:"")}function es(e){let t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",n=e.options.footnoteBackContent||tm,r=e.options.footnoteBackLabel||nm,i=e.options.footnoteLabel||"Footnotes",o=e.options.footnoteLabelTagName||"h2",a=e.options.footnoteLabelProperties||{className:["sr-only"]},l=[],s=-1;for(;++s<e.footnoteOrder.length;){let c=e.footnoteById.get(e.footnoteOrder[s]);if(!c)continue;let p=e.all(c),u=String(c.identifier).toUpperCase(),f=Me(u.toLowerCase()),m=0,h=[],v=e.footnoteCounts.get(u);for(;v!==void 0&&++m<=v;){h.length>0&&h.push({type:"text",value:" "});let S=typeof n=="string"?n:n(s,m);typeof S=="string"&&(S={type:"text",value:S}),h.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+f+(m>1?"-"+m:""),dataFootnoteBackref:"",ariaLabel:typeof r=="string"?r:r(s,m),className:["data-footnote-backref"]},children:Array.isArray(S)?S:[S]});}let w=p[p.length-1];if(w&&w.type==="element"&&w.tagName==="p"){let S=w.children[w.children.length-1];S&&S.type==="text"?S.value+=" ":w.children.push({type:"text",value:" "}),w.children.push(...h);}else p.push(...h);let y={type:"element",tagName:"li",properties:{id:t+"fn-"+f},children:e.wrap(p,true)};e.patch(c,y),l.push(y);}if(l.length!==0)return {type:"element",tagName:"section",properties:{dataFootnotes:true,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...Pt(a),id:"footnote-label"},children:[{type:"text",value:i}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(l,true)},{type:"text",value:`
`}]}}var at=(function(e){if(e==null)return am;if(typeof e=="function")return er(e);if(typeof e=="object")return Array.isArray(e)?rm(e):im(e);if(typeof e=="string")return om(e);throw new Error("Expected function, string, or object as test")});function rm(e){let t=[],n=-1;for(;++n<e.length;)t[n]=at(e[n]);return er(r);function r(...i){let o=-1;for(;++o<t.length;)if(t[o].apply(this,i))return  true;return  false}}function im(e){let t=e;return er(n);function n(r){let i=r,o;for(o in e)if(i[o]!==t[o])return  false;return  true}}function om(e){return er(t);function t(n){return n&&n.type===e}}function er(e){return t;function t(n,r,i){return !!(lm(n)&&e.call(this,n,typeof r=="number"?r:void 0,i||void 0))}}function am(){return  true}function lm(e){return e!==null&&typeof e=="object"&&"type"in e}var ts=[],tr=true,kt=false,nr="skip";function ln(e,t,n,r){let i;typeof t=="function"&&typeof n!="function"?(r=n,n=t):i=t;let o=at(i),a=r?-1:1;l(e,void 0,[])();function l(s,c,p){let u=s&&typeof s=="object"?s:{};if(typeof u.type=="string"){let m=typeof u.tagName=="string"?u.tagName:typeof u.name=="string"?u.name:void 0;Object.defineProperty(f,"name",{value:"node ("+(s.type+(m?"<"+m+">":""))+")"});}return f;function f(){let m=ts,h,v,w;if((!t||o(s,c,p[p.length-1]||void 0))&&(m=sm(n(s,p)),m[0]===kt))return m;if("children"in s&&s.children){let y=s;if(y.children&&m[0]!==nr)for(v=(r?y.children.length:-1)+a,w=p.concat(y);v>-1&&v<y.children.length;){let S=y.children[v];if(h=l(S,v,w)(),h[0]===kt)return h;v=typeof h[1]=="number"?h[1]:v+a;}}return m}}}function sm(e){return Array.isArray(e)?e:typeof e=="number"?[tr,e]:e==null?ts:[e]}function _t(e,t,n,r){let i,o,a;typeof t=="function"&&typeof n!="function"?(o=void 0,a=t,i=n):(o=t,a=n,i=r),ln(e,o,l,i);function l(s,c){let p=c[c.length-1],u=p?p.children.indexOf(s):void 0;return a(s,u,p)}}var hi={}.hasOwnProperty,cm={};function rs(e,t){let n=t||cm,r=new Map,i=new Map,o=new Map,a={...Yl,...n.handlers},l={all:c,applyData:pm,definitionById:r,footnoteById:i,footnoteCounts:o,footnoteOrder:[],handlers:a,one:s,options:n,patch:um,wrap:mm};return _t(e,function(p){if(p.type==="definition"||p.type==="footnoteDefinition"){let u=p.type==="definition"?r:i,f=String(p.identifier).toUpperCase();u.has(f)||u.set(f,p);}}),l;function s(p,u){let f=p.type,m=l.handlers[f];if(hi.call(l.handlers,f)&&m)return m(l,p,u);if(l.options.passThrough&&l.options.passThrough.includes(f)){if("children"in p){let{children:v,...w}=p,y=Pt(w);return y.children=l.all(p),y}return Pt(p)}return (l.options.unknownHandler||fm)(l,p,u)}function c(p){let u=[];if("children"in p){let f=p.children,m=-1;for(;++m<f.length;){let h=l.one(f[m],p);if(h){if(m&&f[m-1].type==="break"&&(!Array.isArray(h)&&h.type==="text"&&(h.value=ns(h.value)),!Array.isArray(h)&&h.type==="element")){let v=h.children[0];v&&v.type==="text"&&(v.value=ns(v.value));}Array.isArray(h)?u.push(...h):u.push(h);}}}return u}}function um(e,t){e.position&&(t.position=Vr(e));}function pm(e,t){let n=t;if(e&&e.data){let r=e.data.hName,i=e.data.hChildren,o=e.data.hProperties;if(typeof r=="string")if(n.type==="element")n.tagName=r;else {let a="children"in n?n.children:[n];n={type:"element",tagName:r,properties:{},children:a};}n.type==="element"&&o&&Object.assign(n.properties,Pt(o)),"children"in n&&n.children&&i!==null&&i!==void 0&&(n.children=i);}return n}function fm(e,t){let n=t.data||{},r="value"in t&&!(hi.call(n,"hProperties")||hi.call(n,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function mm(e,t){let n=[],r=-1;for(t&&n.push({type:"text",value:`
`});++r<e.length;)r&&n.push({type:"text",value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:"text",value:`
`}),n}function ns(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function rr(e,t){let n=rs(e,t),r=n.one(e,void 0),i=es(n),o=Array.isArray(r)?{type:"root",children:r}:r||{type:"root",children:[]};return i&&(o.children.push({type:"text",value:`
`},i)),o}function ir(e,t){return e&&"run"in e?async function(n,r){let i=rr(n,{file:r,...t});await e.run(i,r);}:function(n,r){return rr(n,{file:r,...e||t})}}function gi(e){if(e)throw e}var lr=bo(fs());function sn(e){if(typeof e!="object"||e===null)return  false;let t=Object.getPrototypeOf(e);return (t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function vi(){let e=[],t={run:n,use:r};return t;function n(...i){let o=-1,a=i.pop();if(typeof a!="function")throw new TypeError("Expected function as last argument, not "+a);l(null,...i);function l(s,...c){let p=e[++o],u=-1;if(s){a(s);return}for(;++u<i.length;)(c[u]===null||c[u]===void 0)&&(c[u]=i[u]);i=c,p?ms(p,l)(...c):a(null,...c);}}function r(i){if(typeof i!="function")throw new TypeError("Expected `middelware` to be a function, not "+i);return e.push(i),t}}function ms(e,t){let n;return r;function r(...a){let l=e.length>a.length,s;l&&a.push(i);try{s=e.apply(this,a);}catch(c){let p=c;if(l&&n)throw p;return i(p)}l||(s&&s.then&&typeof s.then=="function"?s.then(o,i):s instanceof Error?i(s):o(s));}function i(a,...l){n||(n=true,t(a,...l));}function o(a){i(null,a);}}var De={basename:dm,dirname:hm,extname:gm,join:vm,sep:"/"};function dm(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');cn(e);let n=0,r=-1,i=e.length,o;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else r<0&&(o=true,r=i+1);return r<0?"":e.slice(n,r)}if(t===e)return "";let a=-1,l=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else a<0&&(o=true,a=i+1),l>-1&&(e.codePointAt(i)===t.codePointAt(l--)?l<0&&(r=i):(l=-1,r=a));return n===r?r=a:r<0&&(r=e.length),e.slice(n,r)}function hm(e){if(cn(e),e.length===0)return ".";let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||(r=true);return t<0?e.codePointAt(0)===47?"/":".":t===1&&e.codePointAt(0)===47?"//":e.slice(0,t)}function gm(e){cn(e);let t=e.length,n=-1,r=0,i=-1,o=0,a;for(;t--;){let l=e.codePointAt(t);if(l===47){if(a){r=t+1;break}continue}n<0&&(a=true,n=t+1),l===46?i<0?i=t:o!==1&&(o=1):i>-1&&(o=-1);}return i<0||n<0||o===0||o===1&&i===n-1&&i===r+1?"":e.slice(i,n)}function vm(...e){let t=-1,n;for(;++t<e.length;)cn(e[t]),e[t]&&(n=n===void 0?e[t]:n+"/"+e[t]);return n===void 0?".":ym(n)}function ym(e){cn(e);let t=e.codePointAt(0)===47,n=bm(e,!t);return n.length===0&&!t&&(n="."),n.length>0&&e.codePointAt(e.length-1)===47&&(n+="/"),t?"/"+n:n}function bm(e,t){let n="",r=0,i=-1,o=0,a=-1,l,s;for(;++a<=e.length;){if(a<e.length)l=e.codePointAt(a);else {if(l===47)break;l=47;}if(l===47){if(!(i===a-1||o===1))if(i!==a-1&&o===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(s=n.lastIndexOf("/"),s!==n.length-1){s<0?(n="",r=0):(n=n.slice(0,s),r=n.length-1-n.lastIndexOf("/")),i=a,o=0;continue}}else if(n.length>0){n="",r=0,i=a,o=0;continue}}t&&(n=n.length>0?n+"/..":"..",r=2);}else n.length>0?n+="/"+e.slice(i+1,a):n=e.slice(i+1,a),r=a-i-1;i=a,o=0;}else l===46&&o>-1?o++:o=-1;}return n}function cn(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}var ds={cwd:xm};function xm(){return "/"}function Lt(e){return !!(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function hs(e){if(typeof e=="string")e=new URL(e);else if(!Lt(e)){let t=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if(e.protocol!=="file:"){let t=new TypeError("The URL must be of scheme file");throw t.code="ERR_INVALID_URL_SCHEME",t}return wm(e)}function wm(e){if(e.hostname!==""){let r=new TypeError('File URL host must be "localhost" or empty on darwin');throw r.code="ERR_INVALID_FILE_URL_HOST",r}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let r=t.codePointAt(n+2);if(r===70||r===102){let i=new TypeError("File URL path must not include encoded / characters");throw i.code="ERR_INVALID_FILE_URL_PATH",i}}return decodeURIComponent(t)}var yi=["history","path","basename","stem","extname","dirname"],zt=class{constructor(t){let n;t?Lt(t)?n={path:t}:typeof t=="string"||km(t)?n={value:t}:n=t:n={},this.cwd="cwd"in n?"":ds.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let r=-1;for(;++r<yi.length;){let o=yi[r];o in n&&n[o]!==void 0&&n[o]!==null&&(this[o]=o==="history"?[...n[o]]:n[o]);}let i;for(i in n)yi.includes(i)||(this[i]=n[i]);}get basename(){return typeof this.path=="string"?De.basename(this.path):void 0}set basename(t){xi(t,"basename"),bi(t,"basename"),this.path=De.join(this.dirname||"",t);}get dirname(){return typeof this.path=="string"?De.dirname(this.path):void 0}set dirname(t){gs(this.basename,"dirname"),this.path=De.join(t||"",this.basename);}get extname(){return typeof this.path=="string"?De.extname(this.path):void 0}set extname(t){if(bi(t,"extname"),gs(this.dirname,"extname"),t){if(t.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(t.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=De.join(this.dirname,this.stem+(t||""));}get path(){return this.history[this.history.length-1]}set path(t){Lt(t)&&(t=hs(t)),xi(t,"path"),this.path!==t&&this.history.push(t);}get stem(){return typeof this.path=="string"?De.basename(this.path,this.extname):void 0}set stem(t){xi(t,"stem"),bi(t,"stem"),this.path=De.join(this.dirname||"",t+(this.extname||""));}fail(t,n,r){let i=this.message(t,n,r);throw i.fatal=true,i}info(t,n,r){let i=this.message(t,n,r);return i.fatal=void 0,i}message(t,n,r){let i=new se(t,n,r);return this.path&&(i.name=this.path+":"+i.name,i.file=this.path),i.fatal=false,this.messages.push(i),i}toString(t){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(t||void 0).decode(this.value)}};function bi(e,t){if(e&&e.includes(De.sep))throw new Error("`"+t+"` cannot be a path: did not expect `"+De.sep+"`")}function xi(e,t){if(!e)throw new Error("`"+t+"` cannot be empty")}function gs(e,t){if(!e)throw new Error("Setting `"+t+"` requires `path` to be set too")}function km(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var vs=(function(e){let r=this.constructor.prototype,i=r[e],o=function(){return i.apply(o,arguments)};return Object.setPrototypeOf(o,r),o});var _m={}.hasOwnProperty,zi=class e extends vs{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=vi();}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let r=this.attachers[n];t.use(...r);}return t.data((0, lr.default)(true,{},this.namespace)),t}data(t,n){return typeof t=="string"?arguments.length===2?(_i("data",this.frozen),this.namespace[t]=n,this):_m.call(this.namespace,t)&&this.namespace[t]||void 0:t?(_i("data",this.frozen),this.namespace=t,this):this.namespace}freeze(){if(this.frozen)return this;let t=this;for(;++this.freezeIndex<this.attachers.length;){let[n,...r]=this.attachers[this.freezeIndex];if(r[0]===false)continue;r[0]===true&&(r[0]=void 0);let i=n.call(t,...r);typeof i=="function"&&this.transformers.use(i);}return this.frozen=true,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(t){this.freeze();let n=ar(t),r=this.parser||this.Parser;return wi("parse",r),r(String(n),n)}process(t,n){let r=this;return this.freeze(),wi("process",this.parser||this.Parser),ki("process",this.compiler||this.Compiler),n?i(void 0,n):new Promise(i);function i(o,a){let l=ar(t),s=r.parse(l);r.run(s,l,function(p,u,f){if(p||!u||!f)return c(p);let m=u,h=r.stringify(m,f);Sm(h)?f.value=h:f.result=h,c(p,f);});function c(p,u){p||!u?a(p):o?o(u):n(void 0,u);}}}processSync(t){let n=false,r;return this.freeze(),wi("processSync",this.parser||this.Parser),ki("processSync",this.compiler||this.Compiler),this.process(t,i),bs("processSync","process",n),r;function i(o,a){n=true,gi(o),r=a;}}run(t,n,r){ys(t),this.freeze();let i=this.transformers;return !r&&typeof n=="function"&&(r=n,n=void 0),r?o(void 0,r):new Promise(o);function o(a,l){let s=ar(n);i.run(t,s,c);function c(p,u,f){let m=u||t;p?l(p):a?a(m):r(void 0,m,f);}}}runSync(t,n){let r=false,i;return this.run(t,n,o),bs("runSync","run",r),i;function o(a,l){gi(a),i=l,r=true;}}stringify(t,n){this.freeze();let r=ar(n),i=this.compiler||this.Compiler;return ki("stringify",i),ys(t),i(t,r)}use(t,...n){let r=this.attachers,i=this.namespace;if(_i("use",this.frozen),t!=null)if(typeof t=="function")s(t,n);else if(typeof t=="object")Array.isArray(t)?l(t):a(t);else throw new TypeError("Expected usable value, not `"+t+"`");return this;function o(c){if(typeof c=="function")s(c,[]);else if(typeof c=="object")if(Array.isArray(c)){let[p,...u]=c;s(p,u);}else a(c);else throw new TypeError("Expected usable value, not `"+c+"`")}function a(c){if(!("plugins"in c)&&!("settings"in c))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");l(c.plugins),c.settings&&(i.settings=(0, lr.default)(true,i.settings,c.settings));}function l(c){let p=-1;if(c!=null)if(Array.isArray(c))for(;++p<c.length;){let u=c[p];o(u);}else throw new TypeError("Expected a list of plugins, not `"+c+"`")}function s(c,p){let u=-1,f=-1;for(;++u<r.length;)if(r[u][0]===c){f=u;break}if(f===-1)r.push([c,...p]);else if(p.length>0){let[m,...h]=p,v=r[f][1];sn(v)&&sn(m)&&(m=(0, lr.default)(true,v,m)),r[f]=[c,m,...h];}}}},Si=new zi().freeze();function wi(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function ki(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function _i(e,t){if(t)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function ys(e){if(!sn(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function bs(e,t,n){if(!n)throw new Error("`"+e+"` finished async. Use `"+t+"` instead")}function ar(e){return zm(e)?e:new zt(e)}function zm(e){return !!(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function Sm(e){return typeof e=="string"||Cm(e)}function Cm(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Em="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",xs=[],ws={allowDangerousHtml:true},Im=/^(https?|ircs?|mailto|xmpp)$/i,Tm=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function Ci(e){let t=Am(e),n=Pm(e);return Lm(t.runSync(t.parse(n),n),e)}function Am(e){let t=e.rehypePlugins||xs,n=e.remarkPlugins||xs,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...ws}:ws;return Si().use(Gn).use(n).use(ir,r).use(t)}function Pm(e){let t=e.children||"",n=new zt;return typeof t=="string"?n.value=t:(void 0),n}function Lm(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,o=t.disallowedElements,a=t.skipHtml,l=t.unwrapDisallowed,s=t.urlTransform||ks;for(let p of Tm)Object.hasOwn(t,p.from)&&(""+p.from+(p.to?"use `"+p.to+"` instead":"remove it")+Em+p.id,void 0);return t.className&&(e={type:"element",tagName:"div",properties:{className:t.className},children:e.type==="root"?e.children:[e]}),_t(e,c),Wr(e,{Fragment:we,components:i,ignoreInvalidStyle:true,jsx:b,jsxs:b,passKeys:true,passNode:true});function c(p,u,f){if(p.type==="raw"&&f&&typeof u=="number")return a?f.children.splice(u,1):f.children[u]={type:"text",value:p.value},u;if(p.type==="element"){let m;for(m in Zt)if(Object.hasOwn(Zt,m)&&Object.hasOwn(p.properties,m)){let h=p.properties[m],v=Zt[m];(v===null||v.includes(p.tagName))&&(p.properties[m]=s(String(h||""),m,p));}}if(p.type==="element"){let m=n?!n.includes(p.tagName):o?o.includes(p.tagName):false;if(!m&&r&&typeof u=="number"&&(m=!r(p,u,f)),m&&f&&typeof u=="number")return l&&p.children?f.children.splice(u,1,...p.children):f.children.splice(u,1),u}}}function ks(e){let t=e.indexOf(":"),n=e.indexOf("?"),r=e.indexOf("#"),i=e.indexOf("/");return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||Im.test(e.slice(0,t))?e:""}function Ei(e,t){let n=String(e);if(typeof t!="string")throw new TypeError("Expected character");let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function Ii(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function Ti(e,t,n){let i=at((n||{}).ignore||[]),o=Mm(t),a=-1;for(;++a<o.length;)ln(e,"text",l);function l(c,p){let u=-1,f;for(;++u<p.length;){let m=p[u],h=f?f.children:void 0;if(i(m,h?h.indexOf(m):void 0,f))return;f=m;}if(f)return s(c,p)}function s(c,p){let u=p[p.length-1],f=o[a][0],m=o[a][1],h=0,w=u.children.indexOf(c),y=false,S=[];f.lastIndex=0;let _=f.exec(c.value);for(;_;){let M=_.index,A={index:_.index,input:_.input,stack:[...p,c]},x=m(..._,A);if(typeof x=="string"&&(x=x.length>0?{type:"text",value:x}:void 0),x===false?f.lastIndex=M+1:(h!==M&&S.push({type:"text",value:c.value.slice(h,M)}),Array.isArray(x)?S.push(...x):x&&S.push(x),h=M+_[0].length,y=true),!f.global)break;_=f.exec(c.value);}return y?(h<c.value.length&&S.push({type:"text",value:c.value.slice(h)}),u.children.splice(w,1,...S)):S=[c],w+S.length}}function Mm(e){let t=[];if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let i=n[r];t.push([Rm(i[0]),Nm(i[1])]);}return t}function Rm(e){return typeof e=="string"?new RegExp(Ii(e),"g"):e}function Nm(e){return typeof e=="function"?e:function(){return e}}var Ai="phrasing",Pi=["autolink","link","image","label"];function Mi(){return {transforms:[Vm],enter:{literalAutolink:Dm,literalAutolinkEmail:Li,literalAutolinkHttp:Li,literalAutolinkWww:Li},exit:{literalAutolink:Bm,literalAutolinkEmail:Um,literalAutolinkHttp:Om,literalAutolinkWww:Fm}}}function Ri(){return {unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:Ai,notInConstruct:Pi},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:Ai,notInConstruct:Pi},{character:":",before:"[ps]",after:"\\/",inConstruct:Ai,notInConstruct:Pi}]}}function Dm(e){this.enter({type:"link",title:null,url:"",children:[]},e);}function Li(e){this.config.enter.autolinkProtocol.call(this,e);}function Om(e){this.config.exit.autolinkProtocol.call(this,e);}function Fm(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url="http://"+this.sliceSerialize(e);}function Um(e){this.config.exit.autolinkEmail.call(this,e);}function Bm(e){this.exit(e);}function Vm(e){Ti(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,jm],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,Hm]],{ignore:["link","linkReference"]});}function jm(e,t,n,r,i){let o="";if(!_s(i)||(/^w/i.test(t)&&(n=t+n,t="",o="http://"),!Wm(n)))return  false;let a=$m(n+r);if(!a[0])return  false;let l={type:"link",title:null,url:o+t+a[0],children:[{type:"text",value:t+a[0]}]};return a[1]?[l,{type:"text",value:a[1]}]:l}function Hm(e,t,n,r){return !_s(r,true)||/[-\d_]$/.test(n)?false:{type:"link",title:null,url:"mailto:"+t+"@"+n,children:[{type:"text",value:t+"@"+n}]}}function Wm(e){let t=e.split(".");return !(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function $m(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return [e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(")"),i=Ei(e,"("),o=Ei(e,")");for(;r!==-1&&i>o;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(")"),o++;return [e,n]}function _s(e,t){let n=e.input.charCodeAt(e.index-1);return (e.index===0||je(n)||vt(n))&&(!t||n!==47)}zs.peek=ed;function qm(){this.buffer();}function Ym(e){this.enter({type:"footnoteReference",identifier:"",label:""},e);}function Km(){this.buffer();}function Gm(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e);}function Xm(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ye(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function Jm(e){this.exit(e);}function Qm(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ye(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function Zm(e){this.exit(e);}function ed(){return "["}function zs(e,t,n,r){let i=n.createTracker(r),o=i.move("[^"),a=n.enter("footnoteReference"),l=n.enter("reference");return o+=i.move(n.safe(n.associationId(e),{after:"]",before:o})),l(),a(),o+=i.move("]"),o}function Ni(){return {enter:{gfmFootnoteCallString:qm,gfmFootnoteCall:Ym,gfmFootnoteDefinitionLabelString:Km,gfmFootnoteDefinition:Gm},exit:{gfmFootnoteCallString:Xm,gfmFootnoteCall:Jm,gfmFootnoteDefinitionLabelString:Qm,gfmFootnoteDefinition:Zm}}}function Di(e){let t=false;return e&&e.firstLineBlank&&(t=true),{handlers:{footnoteDefinition:n,footnoteReference:zs},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(r,i,o,a){let l=o.createTracker(a),s=l.move("[^"),c=o.enter("footnoteDefinition"),p=o.enter("label");return s+=l.move(o.safe(o.associationId(r),{before:s,after:"]"})),p(),s+=l.move("]:"),r.children&&r.children.length>0&&(l.shift(4),s+=l.move((t?`
`:" ")+o.indentLines(o.containerFlow(r,l.current()),t?Ss:td))),c(),s}}function td(e,t,n){return t===0?e:Ss(e,t,n)}function Ss(e,t,n){return (n?"":"    ")+e}var nd=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];Cs.peek=od;function Oi(){return {canContainEols:["delete"],enter:{strikethrough:rd},exit:{strikethrough:id}}}function Fi(){return {unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:nd}],handlers:{delete:Cs}}}function rd(e){this.enter({type:"delete",children:[]},e);}function id(e){this.exit(e);}function Cs(e,t,n,r){let i=n.createTracker(r),o=n.enter("strikethrough"),a=i.move("~~");return a+=n.containerPhrasing(e,{...i.current(),before:a,after:"~"}),a+=i.move("~~"),o(),a}function od(){return "~"}function ad(e){return e.length}function Is(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||ad,o=[],a=[],l=[],s=[],c=0,p=-1;for(;++p<e.length;){let v=[],w=[],y=-1;for(e[p].length>c&&(c=e[p].length);++y<e[p].length;){let S=ld(e[p][y]);if(n.alignDelimiters!==false){let _=i(S);w[y]=_,(s[y]===void 0||_>s[y])&&(s[y]=_);}v.push(S);}a[p]=v,l[p]=w;}let u=-1;if(typeof r=="object"&&"length"in r)for(;++u<c;)o[u]=Es(r[u]);else {let v=Es(r);for(;++u<c;)o[u]=v;}u=-1;let f=[],m=[];for(;++u<c;){let v=o[u],w="",y="";v===99?(w=":",y=":"):v===108?w=":":v===114&&(y=":");let S=n.alignDelimiters===false?1:Math.max(1,s[u]-w.length-y.length),_=w+"-".repeat(S)+y;n.alignDelimiters!==false&&(S=w.length+S+y.length,S>s[u]&&(s[u]=S),m[u]=S),f[u]=_;}a.splice(1,0,f),l.splice(1,0,m),p=-1;let h=[];for(;++p<a.length;){let v=a[p],w=l[p];u=-1;let y=[];for(;++u<c;){let S=v[u]||"",_="",M="";if(n.alignDelimiters!==false){let A=s[u]-(w[u]||0),x=o[u];x===114?_=" ".repeat(A):x===99?A%2?(_=" ".repeat(A/2+.5),M=" ".repeat(A/2-.5)):(_=" ".repeat(A/2),M=_):M=" ".repeat(A);}n.delimiterStart!==false&&!u&&y.push("|"),n.padding!==false&&!(n.alignDelimiters===false&&S==="")&&(n.delimiterStart!==false||u)&&y.push(" "),n.alignDelimiters!==false&&y.push(_),y.push(S),n.alignDelimiters!==false&&y.push(M),n.padding!==false&&y.push(" "),(n.delimiterEnd!==false||u!==c-1)&&y.push("|");}h.push(n.delimiterEnd===false?y.join("").replace(/ +$/,""):y.join(""));}return h.join(`
`)}function ld(e){return e==null?"":String(e)}function Es(e){let t=typeof e=="string"?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function Ts(e,t,n,r){let i=n.enter("blockquote"),o=n.createTracker(r);o.move("> "),o.shift(2);let a=n.indentLines(n.containerFlow(e,o.current()),sd);return i(),a}function sd(e,t,n){return ">"+(n?"":" ")+e}function Ps(e,t){return As(e,t.inConstruct,true)&&!As(e,t.notInConstruct,false)}function As(e,t,n){if(typeof t=="string"&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return  true;return  false}function Ui(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&Ps(n.stack,n.unsafe[i]))return /[ \t]/.test(r.before)?"":" ";return `\\
`}function Ls(e,t){let n=String(e),r=n.indexOf(t),i=r,o=0,a=0;if(typeof t!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===i?++o>a&&(a=o):o=1,i=r+t.length,r=n.indexOf(t,i);return a}function Ms(e,t){return !!(t.options.fences===false&&e.value&&!e.lang&&/[^ \r\n]/.test(e.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function Rs(e){let t=e.options.fence||"`";if(t!=="`"&&t!=="~")throw new Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function Ns(e,t,n,r){let i=Rs(n),o=e.value||"",a=i==="`"?"GraveAccent":"Tilde";if(Ms(e,n)){let u=n.enter("codeIndented"),f=n.indentLines(o,cd);return u(),f}let l=n.createTracker(r),s=i.repeat(Math.max(Ls(o,i)+1,3)),c=n.enter("codeFenced"),p=l.move(s);if(e.lang){let u=n.enter(`codeFencedLang${a}`);p+=l.move(n.safe(e.lang,{before:p,after:" ",encode:["`"],...l.current()})),u();}if(e.lang&&e.meta){let u=n.enter(`codeFencedMeta${a}`);p+=l.move(" "),p+=l.move(n.safe(e.meta,{before:p,after:`
`,encode:["`"],...l.current()})),u();}return p+=l.move(`
`),o&&(p+=l.move(o+`
`)),p+=l.move(s),c(),p}function cd(e,t,n){return (n?"":"    ")+e}function Mt(e){let t=e.options.quote||'"';if(t!=='"'&&t!=="'")throw new Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function Ds(e,t,n,r){let i=Mt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("definition"),l=n.enter("label"),s=n.createTracker(r),c=s.move("[");return c+=s.move(n.safe(n.associationId(e),{before:c,after:"]",...s.current()})),c+=s.move("]: "),l(),!e.url||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),c+=s.move("<"),c+=s.move(n.safe(e.url,{before:c,after:">",...s.current()})),c+=s.move(">")):(l=n.enter("destinationRaw"),c+=s.move(n.safe(e.url,{before:c,after:e.title?" ":`
`,...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),c+=s.move(" "+i),c+=s.move(n.safe(e.title,{before:c,after:i,...s.current()})),c+=s.move(i),l()),a(),c}function Os(e){let t=e.options.emphasis||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function lt(e){return "&#x"+e.toString(16).toUpperCase()+";"}function Rt(e,t,n){let r=Xe(e),i=Xe(t);return r===void 0?i===void 0?n==="_"?{inside:true,outside:true}:{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:true}:r===1?i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:false}:i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:false}:{inside:false,outside:false}}Bi.peek=ud;function Bi(e,t,n,r){let i=Os(n),o=n.enter("emphasis"),a=n.createTracker(r),l=a.move(i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),c=s.charCodeAt(0),p=Rt(r.before.charCodeAt(r.before.length-1),c,i);p.inside&&(s=lt(c)+s.slice(1));let u=s.charCodeAt(s.length-1),f=Rt(r.after.charCodeAt(0),u,i);f.inside&&(s=s.slice(0,-1)+lt(u));let m=a.move(i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+m}function ud(e,t,n){return n.options.emphasis||"*"}function Fs(e,t){let n=false;return _t(e,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return n=true,kt}),!!((!e.depth||e.depth<3)&&ht(e)&&(t.options.setext||n))}function Us(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),o=n.createTracker(r);if(Fs(e,n)){let p=n.enter("headingSetext"),u=n.enter("phrasing"),f=n.containerPhrasing(e,{...o.current(),before:`
`,after:`
`});return u(),p(),f+`
`+(i===1?"=":"-").repeat(f.length-(Math.max(f.lastIndexOf("\r"),f.lastIndexOf(`
`))+1))}let a="#".repeat(i),l=n.enter("headingAtx"),s=n.enter("phrasing");o.move(a+" ");let c=n.containerPhrasing(e,{before:"# ",after:`
`,...o.current()});return /^[\t ]/.test(c)&&(c=lt(c.charCodeAt(0))+c.slice(1)),c=c?a+" "+c:a,n.options.closeAtx&&(c+=" "+a),s(),l(),c}Vi.peek=pd;function Vi(e){return e.value||""}function pd(){return "<"}ji.peek=fd;function ji(e,t,n,r){let i=Mt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("image"),l=n.enter("label"),s=n.createTracker(r),c=s.move("![");return c+=s.move(n.safe(e.alt,{before:c,after:"]",...s.current()})),c+=s.move("]("),l(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),c+=s.move("<"),c+=s.move(n.safe(e.url,{before:c,after:">",...s.current()})),c+=s.move(">")):(l=n.enter("destinationRaw"),c+=s.move(n.safe(e.url,{before:c,after:e.title?" ":")",...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),c+=s.move(" "+i),c+=s.move(n.safe(e.title,{before:c,after:i,...s.current()})),c+=s.move(i),l()),c+=s.move(")"),a(),c}function fd(){return "!"}Hi.peek=md;function Hi(e,t,n,r){let i=e.referenceType,o=n.enter("imageReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("!["),c=n.safe(e.alt,{before:s,after:"]",...l.current()});s+=l.move(c+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let u=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!c||c!==u?s+=l.move(u+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function md(){return "!"}Wi.peek=dd;function Wi(e,t,n){let r=e.value||"",i="`",o=-1;for(;new RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++o<n.unsafe.length;){let a=n.unsafe[o],l=n.compilePattern(a),s;if(a.atBreak)for(;s=l.exec(r);){let c=s.index;r.charCodeAt(c)===10&&r.charCodeAt(c-1)===13&&c--,r=r.slice(0,c)+" "+r.slice(s.index+1);}}return i+r+i}function dd(){return "`"}function $i(e,t){let n=ht(e);return !!(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(n===e.url||"mailto:"+n===e.url)&&/^[a-z][a-z+.-]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}qi.peek=hd;function qi(e,t,n,r){let i=Mt(n),o=i==='"'?"Quote":"Apostrophe",a=n.createTracker(r),l,s;if($i(e,n)){let p=n.stack;n.stack=[],l=n.enter("autolink");let u=a.move("<");return u+=a.move(n.containerPhrasing(e,{before:u,after:">",...a.current()})),u+=a.move(">"),l(),n.stack=p,u}l=n.enter("link"),s=n.enter("label");let c=a.move("[");return c+=a.move(n.containerPhrasing(e,{before:c,after:"](",...a.current()})),c+=a.move("]("),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter("destinationLiteral"),c+=a.move("<"),c+=a.move(n.safe(e.url,{before:c,after:">",...a.current()})),c+=a.move(">")):(s=n.enter("destinationRaw"),c+=a.move(n.safe(e.url,{before:c,after:e.title?" ":")",...a.current()}))),s(),e.title&&(s=n.enter(`title${o}`),c+=a.move(" "+i),c+=a.move(n.safe(e.title,{before:c,after:i,...a.current()})),c+=a.move(i),s()),c+=a.move(")"),l(),c}function hd(e,t,n){return $i(e,n)?"<":"["}Yi.peek=gd;function Yi(e,t,n,r){let i=e.referenceType,o=n.enter("linkReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("["),c=n.containerPhrasing(e,{before:s,after:"]",...l.current()});s+=l.move(c+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let u=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!c||c!==u?s+=l.move(u+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function gd(){return "["}function Nt(e){let t=e.options.bullet||"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function Bs(e){let t=Nt(e),n=e.options.bulletOther;if(!n)return t==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw new Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function Vs(e){let t=e.options.bulletOrdered||".";if(t!=="."&&t!==")")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function sr(e){let t=e.options.rule||"*";if(t!=="*"&&t!=="-"&&t!=="_")throw new Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function js(e,t,n,r){let i=n.enter("list"),o=n.bulletCurrent,a=e.ordered?Vs(n):Nt(n),l=e.ordered?a==="."?")":".":Bs(n),s=t&&n.bulletLastUsed?a===n.bulletLastUsed:false;if(!e.ordered){let p=e.children?e.children[0]:void 0;if((a==="*"||a==="-")&&p&&(!p.children||!p.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(s=true),sr(n)===a&&p){let u=-1;for(;++u<e.children.length;){let f=e.children[u];if(f&&f.type==="listItem"&&f.children&&f.children[0]&&f.children[0].type==="thematicBreak"){s=true;break}}}}s&&(a=l),n.bulletCurrent=a;let c=n.containerFlow(e,r);return n.bulletLastUsed=a,n.bulletCurrent=o,i(),c}function Hs(e){let t=e.options.listItemIndent||"one";if(t!=="tab"&&t!=="one"&&t!=="mixed")throw new Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function Ws(e,t,n,r){let i=Hs(n),o=n.bulletCurrent||Nt(n);t&&t.type==="list"&&t.ordered&&(o=(typeof t.start=="number"&&t.start>-1?t.start:1)+(n.options.incrementListMarker===false?0:t.children.indexOf(e))+o);let a=o.length+1;(i==="tab"||i==="mixed"&&(t&&t.type==="list"&&t.spread||e.spread))&&(a=Math.ceil(a/4)*4);let l=n.createTracker(r);l.move(o+" ".repeat(a-o.length)),l.shift(a);let s=n.enter("listItem"),c=n.indentLines(n.containerFlow(e,l.current()),p);return s(),c;function p(u,f,m){return f?(m?"":" ".repeat(a))+u:(m?o:o+" ".repeat(a-o.length))+u}}function $s(e,t,n,r){let i=n.enter("paragraph"),o=n.enter("phrasing"),a=n.containerPhrasing(e,r);return o(),i(),a}var Ki=at(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function qs(e,t,n,r){return (e.children.some(function(a){return Ki(a)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function Ys(e){let t=e.options.strong||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}Gi.peek=vd;function Gi(e,t,n,r){let i=Ys(n),o=n.enter("strong"),a=n.createTracker(r),l=a.move(i+i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),c=s.charCodeAt(0),p=Rt(r.before.charCodeAt(r.before.length-1),c,i);p.inside&&(s=lt(c)+s.slice(1));let u=s.charCodeAt(s.length-1),f=Rt(r.after.charCodeAt(0),u,i);f.inside&&(s=s.slice(0,-1)+lt(u));let m=a.move(i+i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+m}function vd(e,t,n){return n.options.strong||"*"}function Ks(e,t,n,r){return n.safe(e.value,r)}function Gs(e){let t=e.options.ruleRepetition||3;if(t<3)throw new Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function Xs(e,t,n){let r=(sr(n)+(n.options.ruleSpaces?" ":"")).repeat(Gs(n));return n.options.ruleSpaces?r.slice(0,-1):r}var un={blockquote:Ts,break:Ui,code:Ns,definition:Ds,emphasis:Bi,hardBreak:Ui,heading:Us,html:Vi,image:ji,imageReference:Hi,inlineCode:Wi,link:qi,linkReference:Yi,list:js,listItem:Ws,paragraph:$s,root:qs,strong:Gi,text:Ks,thematicBreak:Xs};function Ji(){return {enter:{table:yd,tableData:Js,tableHeader:Js,tableRow:xd},exit:{codeText:wd,table:bd,tableData:Xi,tableHeader:Xi,tableRow:Xi}}}function yd(e){let t=e._align;this.enter({type:"table",align:t.map(function(n){return n==="none"?null:n}),children:[]},e),this.data.inTable=true;}function bd(e){this.exit(e),this.data.inTable=void 0;}function xd(e){this.enter({type:"tableRow",children:[]},e);}function Xi(e){this.exit(e);}function Js(e){this.enter({type:"tableCell",children:[]},e);}function wd(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,kd));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e);}function kd(e,t){return t==="|"?t:e}function Qi(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,o=n?" ":"|";return {unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:true,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:true,character:":",after:"-"},{atBreak:true,character:"-",after:"[:|-]"}],handlers:{inlineCode:f,table:a,tableCell:s,tableRow:l}};function a(m,h,v,w){return c(p(m,v,w),m.align)}function l(m,h,v,w){let y=u(m,v,w),S=c([y]);return S.slice(0,S.indexOf(`
`))}function s(m,h,v,w){let y=v.enter("tableCell"),S=v.enter("phrasing"),_=v.containerPhrasing(m,{...w,before:o,after:o});return S(),y(),_}function c(m,h){return Is(m,{align:h,alignDelimiters:r,padding:n,stringLength:i})}function p(m,h,v){let w=m.children,y=-1,S=[],_=h.enter("table");for(;++y<w.length;)S[y]=u(w[y],h,v);return _(),S}function u(m,h,v){let w=m.children,y=-1,S=[],_=h.enter("tableRow");for(;++y<w.length;)S[y]=s(w[y],m,h,v);return _(),S}function f(m,h,v){let w=un.inlineCode(m,h,v);return v.stack.includes("tableCell")&&(w=w.replace(/\|/g,"\\$&")),w}}function Zi(){return {exit:{taskListCheckValueChecked:Qs,taskListCheckValueUnchecked:Qs,paragraph:_d}}}function eo(){return {unsafe:[{atBreak:true,character:"-",after:"[:|-]"}],handlers:{listItem:zd}}}function Qs(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type==="taskListCheckValueChecked";}function _d(e){let t=this.stack[this.stack.length-2];if(t&&t.type==="listItem"&&typeof t.checked=="boolean"){let n=this.stack[this.stack.length-1];n.type;let r=n.children[0];if(r&&r.type==="text"){let i=t.children,o=-1,a;for(;++o<i.length;){let l=i[o];if(l.type==="paragraph"){a=l;break}}a===n&&(r.value=r.value.slice(1),r.value.length===0?n.children.shift():n.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,n.position.start=Object.assign({},r.position.start)));}}this.exit(e);}function zd(e,t,n,r){let i=e.children[0],o=typeof e.checked=="boolean"&&i&&i.type==="paragraph",a="["+(e.checked?"x":" ")+"] ",l=n.createTracker(r);o&&l.move(a);let s=un.listItem(e,t,n,{...r,...l.current()});return o&&(s=s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,c)),s;function c(p){return p+a}}function to(){return [Mi(),Ni(),Oi(),Ji(),Zi()]}function no(e){return {extensions:[Ri(),Di(e),Fi(),Qi(e),eo()]}}var Sd={tokenize:Ad,partial:true},Zs={tokenize:Pd,partial:true},ec={tokenize:Ld,partial:true},tc={tokenize:Md,partial:true},Cd={tokenize:Rd,partial:true},nc={name:"wwwAutolink",tokenize:Id,previous:ic},rc={name:"protocolAutolink",tokenize:Td,previous:oc},Je={name:"emailAutolink",tokenize:Ed,previous:ac},We={};function io(){return {text:We}}var St=48;for(;St<123;)We[St]=Je,St++,St===58?St=65:St===91&&(St=97);We[43]=Je;We[45]=Je;We[46]=Je;We[95]=Je;We[72]=[Je,rc];We[104]=[Je,rc];We[87]=[Je,nc];We[119]=[Je,nc];function Ed(e,t,n){let r=this,i,o;return a;function a(u){return !ro(u)||!ac.call(r,r.previous)||oo(r.events)?n(u):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),l(u))}function l(u){return ro(u)?(e.consume(u),l):u===64?(e.consume(u),s):n(u)}function s(u){return u===46?e.check(Cd,p,c)(u):u===45||u===95||ae(u)?(o=true,e.consume(u),s):p(u)}function c(u){return e.consume(u),i=true,s}function p(u){return o&&i&&pe(r.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),t(u)):n(u)}}function Id(e,t,n){let r=this;return i;function i(a){return a!==87&&a!==119||!ic.call(r,r.previous)||oo(r.events)?n(a):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check(Sd,e.attempt(Zs,e.attempt(ec,o),n),n)(a))}function o(a){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),t(a)}}function Td(e,t,n){let r=this,i="",o=false;return a;function a(u){return (u===72||u===104)&&oc.call(r,r.previous)&&!oo(r.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),i+=String.fromCodePoint(u),e.consume(u),l):n(u)}function l(u){if(pe(u)&&i.length<5)return i+=String.fromCodePoint(u),e.consume(u),l;if(u===58){let f=i.toLowerCase();if(f==="http"||f==="https")return e.consume(u),s}return n(u)}function s(u){return u===47?(e.consume(u),o?c:(o=true,s)):n(u)}function c(u){return u===null||gt(u)||Y(u)||je(u)||vt(u)?n(u):e.attempt(Zs,e.attempt(ec,p),n)(u)}function p(u){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),t(u)}}function Ad(e,t,n){let r=0;return i;function i(a){return (a===87||a===119)&&r<3?(r++,e.consume(a),i):a===46&&r===3?(e.consume(a),o):n(a)}function o(a){return a===null?n(a):t(a)}}function Pd(e,t,n){let r,i,o;return a;function a(c){return c===46||c===95?e.check(tc,s,l)(c):c===null||Y(c)||je(c)||c!==45&&vt(c)?s(c):(o=true,e.consume(c),a)}function l(c){return c===95?r=true:(i=r,r=void 0),e.consume(c),a}function s(c){return i||r||!o?n(c):t(c)}}function Ld(e,t){let n=0,r=0;return i;function i(a){return a===40?(n++,e.consume(a),i):a===41&&r<n?o(a):a===33||a===34||a===38||a===39||a===41||a===42||a===44||a===46||a===58||a===59||a===60||a===63||a===93||a===95||a===126?e.check(tc,t,o)(a):a===null||Y(a)||je(a)?t(a):(e.consume(a),i)}function o(a){return a===41&&r++,e.consume(a),i}}function Md(e,t,n){return r;function r(l){return l===33||l===34||l===39||l===41||l===42||l===44||l===46||l===58||l===59||l===63||l===95||l===126?(e.consume(l),r):l===38?(e.consume(l),o):l===93?(e.consume(l),i):l===60||l===null||Y(l)||je(l)?t(l):n(l)}function i(l){return l===null||l===40||l===91||Y(l)||je(l)?t(l):r(l)}function o(l){return pe(l)?a(l):n(l)}function a(l){return l===59?(e.consume(l),r):pe(l)?(e.consume(l),a):n(l)}}function Rd(e,t,n){return r;function r(o){return e.consume(o),i}function i(o){return ae(o)?n(o):t(o)}}function ic(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||Y(e)}function oc(e){return !pe(e)}function ac(e){return !(e===47||ro(e))}function ro(e){return e===43||e===45||e===46||e===95||ae(e)}function oo(e){let t=e.length,n=false;for(;t--;){let r=e[t][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){n=true;break}if(r._gfmAutolinkLiteralWalkedInto){n=false;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=true),n}var Nd={tokenize:jd,partial:true};function ao(){return {document:{91:{name:"gfmFootnoteDefinition",tokenize:Ud,continuation:{tokenize:Bd},exit:Vd}},text:{91:{name:"gfmFootnoteCall",tokenize:Fd},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:Dd,resolveTo:Od}}}}function Dd(e,t,n){let r=this,i=r.events.length,o=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a;for(;i--;){let s=r.events[i][1];if(s.type==="labelImage"){a=s;break}if(s.type==="gfmFootnoteCall"||s.type==="labelLink"||s.type==="label"||s.type==="image"||s.type==="link")break}return l;function l(s){if(!a||!a._balanced)return n(s);let c=ye(r.sliceSerialize({start:a.end,end:r.now()}));return c.codePointAt(0)!==94||!o.includes(c.slice(1))?n(s):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(s),e.exit("gfmFootnoteCallLabelMarker"),t(s))}}function Od(e,t){let n=e.length;for(;n--;)if(e[n][1].type==="labelImage"&&e[n][0]==="enter"){e[n][1];break}e[n+1][1].type="data",e[n+3][1].type="gfmFootnoteCallLabelMarker";let i={type:"gfmFootnoteCall",start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},o={type:"gfmFootnoteCallMarker",start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};o.end.column++,o.end.offset++,o.end._bufferIndex++;let a={type:"gfmFootnoteCallString",start:Object.assign({},o.end),end:Object.assign({},e[e.length-1][1].start)},l={type:"chunkString",contentType:"string",start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],["enter",i,t],e[n+3],e[n+4],["enter",o,t],["exit",o,t],["enter",a,t],["enter",l,t],["exit",l,t],["exit",a,t],e[e.length-2],e[e.length-1],["exit",i,t]];return e.splice(n,e.length-n+1,...s),e}function Fd(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o=0,a;return l;function l(u){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(u),e.exit("gfmFootnoteCallLabelMarker"),s}function s(u){return u!==94?n(u):(e.enter("gfmFootnoteCallMarker"),e.consume(u),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",c)}function c(u){if(o>999||u===93&&!a||u===null||u===91||Y(u))return n(u);if(u===93){e.exit("chunkString");let f=e.exit("gfmFootnoteCallString");return i.includes(ye(r.sliceSerialize(f)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(u),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),t):n(u)}return Y(u)||(a=true),o++,e.consume(u),u===92?p:c}function p(u){return u===91||u===92||u===93?(e.consume(u),o++,c):c(u)}}function Ud(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o,a=0,l;return s;function s(h){return e.enter("gfmFootnoteDefinition")._container=true,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(h),e.exit("gfmFootnoteDefinitionLabelMarker"),c}function c(h){return h===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(h),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",p):n(h)}function p(h){if(a>999||h===93&&!l||h===null||h===91||Y(h))return n(h);if(h===93){e.exit("chunkString");let v=e.exit("gfmFootnoteDefinitionLabelString");return o=ye(r.sliceSerialize(v)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(h),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),f}return Y(h)||(l=true),a++,e.consume(h),h===92?u:p}function u(h){return h===91||h===92||h===93?(e.consume(h),a++,p):p(h)}function f(h){return h===58?(e.enter("definitionMarker"),e.consume(h),e.exit("definitionMarker"),i.includes(o)||i.push(o),N(e,m,"gfmFootnoteDefinitionWhitespace")):n(h)}function m(h){return t(h)}}function Bd(e,t,n){return e.check(He,t,e.attempt(Nd,t,n))}function Vd(e){e.exit("gfmFootnoteDefinition");}function jd(e,t,n){let r=this;return N(e,i,"gfmFootnoteDefinitionIndent",5);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="gfmFootnoteDefinitionIndent"&&a[2].sliceSerialize(a[1],true).length===4?t(o):n(o)}}function lo(e){let n=(e||{}).singleTilde,r={name:"strikethrough",tokenize:o,resolveAll:i};return n==null&&(n=true),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function i(a,l){let s=-1;for(;++s<a.length;)if(a[s][0]==="enter"&&a[s][1].type==="strikethroughSequenceTemporary"&&a[s][1]._close){let c=s;for(;c--;)if(a[c][0]==="exit"&&a[c][1].type==="strikethroughSequenceTemporary"&&a[c][1]._open&&a[s][1].end.offset-a[s][1].start.offset===a[c][1].end.offset-a[c][1].start.offset){a[s][1].type="strikethroughSequence",a[c][1].type="strikethroughSequence";let p={type:"strikethrough",start:Object.assign({},a[c][1].start),end:Object.assign({},a[s][1].end)},u={type:"strikethroughText",start:Object.assign({},a[c][1].end),end:Object.assign({},a[s][1].start)},f=[["enter",p,l],["enter",a[c][1],l],["exit",a[c][1],l],["enter",u,l]],m=l.parser.constructs.insideSpan.null;m&&ce(f,f.length,0,it(m,a.slice(c+1,s),l)),ce(f,f.length,0,[["exit",u,l],["enter",a[s][1],l],["exit",a[s][1],l],["exit",p,l]]),ce(a,c-1,s-c+3,f),s=c+f.length-2;break}}for(s=-1;++s<a.length;)a[s][1].type==="strikethroughSequenceTemporary"&&(a[s][1].type="data");return a}function o(a,l,s){let c=this.previous,p=this.events,u=0;return f;function f(h){return c===126&&p[p.length-1][1].type!=="characterEscape"?s(h):(a.enter("strikethroughSequenceTemporary"),m(h))}function m(h){let v=Xe(c);if(h===126)return u>1?s(h):(a.consume(h),u++,m);if(u<2&&!n)return s(h);let w=a.exit("strikethroughSequenceTemporary"),y=Xe(h);return w._open=!y||y===2&&!!v,w._close=!v||v===2&&!!y,l(h)}}}var cr=class{constructor(){this.map=[];}add(t,n,r){Hd(this,t,n,r);}consume(t){if(this.map.sort(function(o,a){return o[0]-a[0]}),this.map.length===0)return;let n=this.map.length,r=[];for(;n>0;)n-=1,r.push(t.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),t.length=this.map[n][0];r.push(t.slice()),t.length=0;let i=r.pop();for(;i;){for(let o of i)t.push(o);i=r.pop();}this.map.length=0;}};function Hd(e,t,n,r){let i=0;if(!(n===0&&r.length===0)){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1;}e.map.push([t,n,r]);}}function lc(e,t){let n=false,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]==="enter")i[1].type==="tableContent"&&r.push(e[t+1][1].type==="tableDelimiterMarker"?"left":"none");else if(i[1].type==="tableContent"){if(e[t-1][1].type==="tableDelimiterMarker"){let o=r.length-1;r[o]=r[o]==="left"?"center":"right";}}else if(i[1].type==="tableDelimiterRow")break}else i[0]==="enter"&&i[1].type==="tableDelimiterRow"&&(n=true);t+=1;}return r}function so(){return {flow:{null:{name:"table",tokenize:Wd,resolveAll:$d}}}}function Wd(e,t,n){let r=this,i=0,o=0,a;return l;function l(k){let Z=r.events.length-1;for(;Z>-1;){let H=r.events[Z][1].type;if(H==="lineEnding"||H==="linePrefix")Z--;else break}let G=Z>-1?r.events[Z][1].type:null,P=G==="tableHead"||G==="tableRow"?x:s;return P===x&&r.parser.lazy[r.now().line]?n(k):P(k)}function s(k){return e.enter("tableHead"),e.enter("tableRow"),c(k)}function c(k){return k===124||(a=true,o+=1),p(k)}function p(k){return k===null?n(k):T(k)?o>1?(o=0,r.interrupt=true,e.exit("tableRow"),e.enter("lineEnding"),e.consume(k),e.exit("lineEnding"),m):n(k):D(k)?N(e,p,"whitespace")(k):(o+=1,a&&(a=false,i+=1),k===124?(e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),a=true,p):(e.enter("data"),u(k)))}function u(k){return k===null||k===124||Y(k)?(e.exit("data"),p(k)):(e.consume(k),k===92?f:u)}function f(k){return k===92||k===124?(e.consume(k),u):u(k)}function m(k){return r.interrupt=false,r.parser.lazy[r.now().line]?n(k):(e.enter("tableDelimiterRow"),a=false,D(k)?N(e,h,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(k):h(k))}function h(k){return k===45||k===58?w(k):k===124?(a=true,e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),v):A(k)}function v(k){return D(k)?N(e,w,"whitespace")(k):w(k)}function w(k){return k===58?(o+=1,a=true,e.enter("tableDelimiterMarker"),e.consume(k),e.exit("tableDelimiterMarker"),y):k===45?(o+=1,y(k)):k===null||T(k)?M(k):A(k)}function y(k){return k===45?(e.enter("tableDelimiterFiller"),S(k)):A(k)}function S(k){return k===45?(e.consume(k),S):k===58?(a=true,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(k),e.exit("tableDelimiterMarker"),_):(e.exit("tableDelimiterFiller"),_(k))}function _(k){return D(k)?N(e,M,"whitespace")(k):M(k)}function M(k){return k===124?h(k):k===null||T(k)?!a||i!==o?A(k):(e.exit("tableDelimiterRow"),e.exit("tableHead"),t(k)):A(k)}function A(k){return n(k)}function x(k){return e.enter("tableRow"),U(k)}function U(k){return k===124?(e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),U):k===null||T(k)?(e.exit("tableRow"),t(k)):D(k)?N(e,U,"whitespace")(k):(e.enter("data"),q(k))}function q(k){return k===null||k===124||Y(k)?(e.exit("data"),U(k)):(e.consume(k),k===92?W:q)}function W(k){return k===92||k===124?(e.consume(k),q):q(k)}}function $d(e,t){let n=-1,r=true,i=0,o=[0,0,0,0],a=[0,0,0,0],l=false,s=0,c,p,u,f=new cr;for(;++n<e.length;){let m=e[n],h=m[1];m[0]==="enter"?h.type==="tableHead"?(l=false,s!==0&&(sc(f,t,s,c,p),p=void 0,s=0),c={type:"table",start:Object.assign({},h.start),end:Object.assign({},h.end)},f.add(n,0,[["enter",c,t]])):h.type==="tableRow"||h.type==="tableDelimiterRow"?(r=true,u=void 0,o=[0,0,0,0],a=[0,n+1,0,0],l&&(l=false,p={type:"tableBody",start:Object.assign({},h.start),end:Object.assign({},h.end)},f.add(n,0,[["enter",p,t]])),i=h.type==="tableDelimiterRow"?2:p?3:1):i&&(h.type==="data"||h.type==="tableDelimiterMarker"||h.type==="tableDelimiterFiller")?(r=false,a[2]===0&&(o[1]!==0&&(a[0]=a[1],u=ur(f,t,o,i,void 0,u),o=[0,0,0,0]),a[2]=n)):h.type==="tableCellDivider"&&(r?r=false:(o[1]!==0&&(a[0]=a[1],u=ur(f,t,o,i,void 0,u)),o=a,a=[o[1],n,0,0])):h.type==="tableHead"?(l=true,s=n):h.type==="tableRow"||h.type==="tableDelimiterRow"?(s=n,o[1]!==0?(a[0]=a[1],u=ur(f,t,o,i,n,u)):a[1]!==0&&(u=ur(f,t,a,i,n,u)),i=0):i&&(h.type==="data"||h.type==="tableDelimiterMarker"||h.type==="tableDelimiterFiller")&&(a[3]=n);}for(s!==0&&sc(f,t,s,c,p),f.consume(t.events),n=-1;++n<t.events.length;){let m=t.events[n];m[0]==="enter"&&m[1].type==="table"&&(m[1]._align=lc(t.events,n));}return e}function ur(e,t,n,r,i,o){let a=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",l="tableContent";n[0]!==0&&(o.end=Object.assign({},Dt(t.events,n[0])),e.add(n[0],0,[["exit",o,t]]));let s=Dt(t.events,n[1]);if(o={type:a,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[["enter",o,t]]),n[2]!==0){let c=Dt(t.events,n[2]),p=Dt(t.events,n[3]),u={type:l,start:Object.assign({},c),end:Object.assign({},p)};if(e.add(n[2],0,[["enter",u,t]]),r!==2){let f=t.events[n[2]],m=t.events[n[3]];if(f[1].end=Object.assign({},m[1].end),f[1].type="chunkText",f[1].contentType="text",n[3]>n[2]+1){let h=n[2]+1,v=n[3]-n[2]-1;e.add(h,v,[]);}}e.add(n[3]+1,0,[["exit",u,t]]);}return i!==void 0&&(o.end=Object.assign({},Dt(t.events,i)),e.add(i,0,[["exit",o,t]]),o=void 0),o}function sc(e,t,n,r,i){let o=[],a=Dt(t.events,n);i&&(i.end=Object.assign({},a),o.push(["exit",i,t])),r.end=Object.assign({},a),o.push(["exit",r,t]),e.add(n+1,0,o);}function Dt(e,t){let n=e[t],r=n[0]==="enter"?"start":"end";return n[1][r]}var qd={name:"tasklistCheck",tokenize:Yd};function co(){return {text:{91:qd}}}function Yd(e,t,n){let r=this;return i;function i(s){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(s):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),o)}function o(s){return Y(s)?(e.enter("taskListCheckValueUnchecked"),e.consume(s),e.exit("taskListCheckValueUnchecked"),a):s===88||s===120?(e.enter("taskListCheckValueChecked"),e.consume(s),e.exit("taskListCheckValueChecked"),a):n(s)}function a(s){return s===93?(e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),l):n(s)}function l(s){return T(s)?t(s):D(s)?e.check({tokenize:Kd},t,n)(s):n(s)}}function Kd(e,t,n){return N(e,r,"whitespace");function r(i){return i===null?n(i):t(i)}}function cc(e){return On([io(),ao(),lo(e),so(),co()])}var Gd={};function pr(e){let t=this,n=e||Gd,r=t.data(),i=r.micromarkExtensions||(r.micromarkExtensions=[]),o=r.fromMarkdownExtensions||(r.fromMarkdownExtensions=[]),a=r.toMarkdownExtensions||(r.toMarkdownExtensions=[]);i.push(cc(n)),o.push(to()),a.push(no(n));}var Xd="83f39b0-2026-12-25T16:33:18.429Z".split("-")[0],Jd="https://chat.converzen.de",uc=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.159 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"})}),pc=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 18L18 6M6 6l12 12"})}),Qd=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"})}),Zd=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"})}),Ot=({custom:e,fallback:t,className:n})=>e?b("span",{className:n,dangerouslySetInnerHTML:{__html:e}}):t,eh=({title:e,subtitle:t,onClose:n,onClear:r,darkMode:i,icons:o,authControl:a,accessory:l})=>b("div",{className:`cvz-p-4 cvz-shadow-md cvz-flex cvz-justify-between cvz-items-start ${i?"cvz-bg-gradient-to-b cvz-from-gray-900 cvz-to-gray-800 cvz-text-white":"cvz-bg-gradient-to-b cvz-from-blue-600 cvz-to-blue-500 cvz-text-white"}`,children:[b("div",{className:"cvz-flex cvz-items-center cvz-gap-3",children:[b("div",{className:"cvz-relative",children:[b("div",{className:`cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-border-2 ${i?"cvz-border-gray-800":"cvz-border-blue-600"}`}),b("div",{className:"cvz-absolute cvz-top-0 cvz-left-0 cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-animate-ping cvz-opacity-75"})]}),b("div",{children:[b("h3",{className:"cvz-font-bold cvz-text-lg cvz-leading-tight",children:e}),t&&b("p",{className:`cvz-text-xs cvz-mt-0.5 ${i?"cvz-text-gray-300":"cvz-text-blue-100"}`,children:t})]})]}),b("div",{className:"cvz-flex cvz-gap-2 cvz-items-center",children:[l,a,b("button",{onClick:r,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Clear History",children:b(Ot,{custom:o?.clear,fallback:b(Zd,{}),className:"cvz-w-5 cvz-h-5"})}),b("button",{onClick:n,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Close Chat",children:b(Ot,{custom:o?.close,fallback:b(pc,{}),className:"cvz-w-6 cvz-h-6"})})]})]}),th=({content:e,enableMarkdown:t,darkMode:n})=>t?b("div",{className:"cvz-markdown-content",children:b(Ci,{remarkPlugins:[pr],components:{p:({children:r})=>b("p",{className:`cvz-mb-2 cvz-last:cvz-mb-0 ${n?"cvz-text-gray-100":""}`,children:r}),h1:({children:r})=>b("h1",{className:`cvz-text-xl cvz-font-bold cvz-mb-2 cvz-mt-4 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h2:({children:r})=>b("h2",{className:`cvz-text-lg cvz-font-bold cvz-mb-2 cvz-mt-3 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h3:({children:r})=>b("h3",{className:`cvz-text-base cvz-font-bold cvz-mb-1 cvz-mt-2 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),ul:({children:r})=>b("ul",{className:`cvz-list-disc cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),ol:({children:r})=>b("ol",{className:`cvz-list-decimal cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),li:({children:r})=>b("li",{className:"cvz-ml-2",children:r}),code:({children:r})=>b("code",{className:`cvz-px-1 cvz-py-0.5 cvz-rounded cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),pre:({children:r})=>b("pre",{className:`cvz-p-2 cvz-rounded cvz-overflow-x-auto cvz-mb-2 cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),blockquote:({children:r})=>b("blockquote",{className:`cvz-border-l-4 cvz-pl-3 cvz-italic cvz-mb-2 ${n?"cvz-border-gray-600 cvz-text-gray-300":"cvz-border-gray-300"}`,children:r}),strong:({children:r})=>b("strong",{className:"cvz-font-bold",children:r}),em:({children:r})=>b("em",{className:"cvz-italic",children:r}),a:({children:r,href:i})=>b("a",{href:i,className:`cvz-underline ${n?"cvz-text-blue-400 cvz-hover:cvz-text-blue-300":"cvz-text-blue-600 cvz-hover:cvz-text-blue-800"}`,target:"_blank",rel:"noopener noreferrer",children:r}),table:({children:r})=>b("div",{className:"cvz-overflow-x-auto cvz-mb-2",children:b("table",{className:`cvz-w-full cvz-text-sm cvz-border-collapse ${n?"cvz-text-gray-100":""}`,children:r})}),thead:({children:r})=>b("thead",{className:`${n?"cvz-bg-gray-700":"cvz-bg-gray-100"}`,children:r}),tbody:({children:r})=>b("tbody",{children:r}),tr:({children:r})=>b("tr",{className:`cvz-border-b ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:r}),th:({children:r})=>b("th",{className:`cvz-px-3 cvz-py-1.5 cvz-text-left cvz-font-semibold cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r}),td:({children:r})=>b("td",{className:`cvz-px-3 cvz-py-1.5 cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r})},children:e})}):Be("span",null,e),nh="Anzeige",rh=({cards:e,sponsoredLabel:t,darkMode:n})=>b("div",{className:"cvz-mt-2 cvz-flex cvz-flex-col cvz-gap-2","data-cvz-cards":true,children:e.map(r=>{let i=r.sponsored!==false;return b("a",{href:r.url,target:"_blank",rel:i?"sponsored noopener noreferrer":"noopener noreferrer",className:`cvz-flex cvz-gap-3 cvz-items-center cvz-p-2 cvz-rounded-xl cvz-border cvz-no-underline cvz-transition-colors ${n?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-bg-white cvz-border-gray-200 cvz-text-gray-800 hover:cvz-bg-gray-50"}`,children:[r.imageUrl&&b("img",{src:r.imageUrl,alt:"",loading:"lazy",className:"cvz-w-12 cvz-h-12 cvz-rounded-lg cvz-object-cover cvz-flex-shrink-0"}),b("span",{className:"cvz-flex cvz-flex-col cvz-min-w-0 cvz-text-xs",children:[i&&b("span",{className:`cvz-uppercase cvz-tracking-wide cvz-font-semibold ${n?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:t||nh}),b("span",{className:"cvz-font-semibold cvz-text-sm cvz-truncate",children:r.title}),r.description&&b("span",{className:n?"cvz-text-gray-300":"cvz-text-gray-600",children:r.description}),r.merchant&&b("span",{className:n?"cvz-text-gray-400":"cvz-text-gray-500",children:r.merchant})]})]},r.url)})}),ih=({messages:e,isStreaming:t,streamingMessage:n,thinkingMessage:r,activeToolCall:i,isFinalizingRef:o,messagesEndRef:a,enableMarkdown:l,darkMode:s,icons:c,sponsoredLabel:p,interruptedLabel:u})=>{let f=pt(null),[m,h]=ve(true);return Ae(()=>{let v=f.current;if(!v)return;let w=()=>{let{scrollTop:y,scrollHeight:S,clientHeight:_}=v,M=S-y-_<100;h(M);};return v.addEventListener("scroll",w),()=>v.removeEventListener("scroll",w)},[]),Ae(()=>{m&&a.current&&a.current.scrollIntoView({behavior:"smooth"});},[e,n,r,i,m,a]),b("div",{ref:f,className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-4 cvz-space-y-4 ${s?"cvz-bg-gray-900 cvz-scrollbar-dark":"cvz-bg-gray-50 cvz-scrollbar-light"}`,children:[e.length===0&&!n&&b("div",{className:`cvz-flex cvz-flex-col cvz-items-center cvz-justify-center cvz-h-full cvz-space-y-2 ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:[b(Ot,{custom:c?.launcher,fallback:b(uc,{}),className:"cvz-w-6 cvz-h-6"}),b("p",{className:"cvz-text-sm",children:"Start a conversation"})]}),e.map(v=>b("div",{children:[b("div",{className:`cvz-flex ${v.role==="USER"?"cvz-justify-end":"cvz-justify-start"}`,children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-text-sm cvz-shadow-sm ${v.role==="USER"?s?"cvz-bg-blue-500 cvz-text-white cvz-rounded-br-none":"cvz-bg-blue-600 cvz-text-white cvz-rounded-br-none":s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border cvz-border-gray-700 cvz-rounded-bl-none":"cvz-bg-white cvz-text-gray-800 cvz-border cvz-border-gray-100 cvz-rounded-bl-none"}`,children:b(th,{content:v.content,enableMarkdown:l,darkMode:s})})}),v.role==="ASSISTANT"&&v.interrupted&&b("div",{className:`cvz-mt-1 cvz-ml-1 cvz-text-[11px] cvz-italic ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,"data-cvz-interrupted":true,children:u||"Interrupted"}),v.role==="ASSISTANT"&&v.cards&&v.cards.length>0&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:"cvz-max-w-[85%] cvz-w-full",children:b(rh,{cards:v.cards,sponsoredLabel:p,darkMode:s})})})]},v.createdAt.toString())),t&&n&&!o.current&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-text-sm cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border-gray-700":"cvz-bg-white cvz-text-gray-800 cvz-border-gray-100"}`,children:n})}),t&&!n&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:i?b("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:["Calling ",i,"\u2026"]}):r?b("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:r}):b("div",{className:"cvz-flex cvz-space-x-1",children:[b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"0ms"}}),b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"150ms"}}),b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"300ms"}})]})})}),b("div",{ref:a})]})},oh=({value:e,onChange:t,onSubmit:n,isLoading:r,placeholder:i,darkMode:o,icons:a,accessory:l})=>b("form",{onSubmit:n,className:`cvz-p-4 cvz-border-t ${o?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:[b("div",{className:"cvz-flex cvz-items-center cvz-gap-2",children:[l,b("div",{className:"cvz-relative cvz-flex cvz-items-center cvz-flex-1",children:[b("input",{type:"text",value:e,onChange:s=>t(s.target.value),placeholder:i,className:`cvz-w-full cvz-border cvz-text-sm cvz-rounded-full cvz-pl-4 cvz-pr-12 cvz-py-3 cvz-focus:cvz-outline-none cvz-focus:cvz-ring-1 cvz-transition-all ${o?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100 cvz-placeholder-gray-400 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500":"cvz-bg-gray-50 cvz-border-gray-200 cvz-text-gray-900 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500"}`}),b("button",{type:"submit",disabled:!e.trim()||r,className:`cvz-absolute cvz-right-2 cvz-p-2 cvz-text-white cvz-rounded-full cvz-disabled:cvz-opacity-50 cvz-transition-colors cvz-shadow-sm ${o?"cvz-bg-blue-500 cvz-hover:cvz-bg-blue-600 cvz-disabled:cvz-hover:cvz-bg-blue-500":"cvz-bg-blue-600 cvz-hover:cvz-bg-blue-700 cvz-disabled:cvz-hover:cvz-bg-blue-600"}`,children:b(Ot,{custom:a?.send,fallback:b(Qd,{}),className:"cvz-w-5 cvz-h-5"})})]})]}),b("div",{className:"cvz-text-center cvz-mt-2",children:b("p",{className:`cvz-text-[10px] ${o?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:["Powered by ConverZen",b("span",{className:o?"cvz-text-gray-600":"cvz-text-gray-300",children:[" \xB7 ",Xd]})]})})]}),fc=({config:e,core:t,headerAccessory:n,inputAccessory:r,footer:i})=>{let[o,a]=ve(""),[l,s]=ve(false),c=na(e.endUserLabels),p=pt(null),u=async _=>{if(_?.preventDefault(),!o.trim()||t.isStreaming)return;let M=o;a(""),await t.sendMessage(M);},f=async()=>{window.confirm("Are you sure you want to clear your chat history?")&&await t.clearHistory();},m=oa(e.style),h=aa(e.style),v=la(e.style),w=sa(e.style,t.isOpen),y=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="bottom-left")||typeof e.style.position=="object"&&e.style.position.bottom,S=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="top-right")||typeof e.style.position=="object"&&e.style.position.right;return b("div",{className:"cvz-fixed cvz-z-[9999] cvz-font-sans",style:m,children:[b("div",{className:`
          cvz-absolute cvz-rounded-2xl cvz-shadow-2xl cvz-flex cvz-flex-col cvz-overflow-hidden
          cvz-transition-all cvz-duration-300
          ${e.darkMode?"cvz-bg-gray-800":"cvz-bg-white"}
          ${y?"cvz-bottom-20":"cvz-top-20"}
          ${S?"cvz-right-0":"cvz-left-0"}
          ${y&&S?"cvz-origin-bottom-right":y&&!S?"cvz-origin-bottom-left":!y&&S?"cvz-origin-top-right":"cvz-origin-top-left"}
          ${t.isOpen?"cvz-opacity-100 cvz-scale-100 cvz-translate-y-0":"cvz-opacity-0 cvz-scale-95 cvz-translate-y-4 cvz-pointer-events-none"}
        `,style:{...h,borderColor:v,borderWidth:"1px",borderStyle:"solid"},children:[b(eh,{title:e.headerMsg||"Support Chat",subtitle:e.subheaderMsg||"We typically reply in a few minutes",onClose:()=>t.close(),onClear:f,darkMode:e.darkMode,icons:e.icons,accessory:n,authControl:e.endUserLicensing?b("button",{onClick:()=>s(true),className:`cvz-text-xs cvz-font-medium cvz-px-2 cvz-py-1 cvz-rounded-md cvz-transition-colors cvz-whitespace-nowrap ${e.darkMode?"cvz-text-gray-200 hover:cvz-bg-gray-700/50":"cvz-text-white hover:cvz-bg-blue-600/50"}`,title:t.endUserAuth?Ne(c.signedInAs,{email:t.endUserAuth.email}):c.signIn,children:t.endUserAuth?c.account:c.signIn}):void 0}),b("div",{ref:_=>t.setCaptchaContainer(_),className:`cvz-flex cvz-justify-center cvz-overflow-hidden cvz-transition-all cvz-duration-200 ${t.captchaPending?"cvz-max-h-32 cvz-py-2":"cvz-max-h-0 cvz-py-0"}`}),b(ih,{messages:t.messages,isStreaming:t.isStreaming,streamingMessage:t.streamingMessage,thinkingMessage:t.thinkingMessage,activeToolCall:t.activeToolCall,isFinalizingRef:t.isFinalizingRef,messagesEndRef:p,enableMarkdown:e.enableMarkdown,darkMode:e.darkMode,icons:e.icons,sponsoredLabel:e.sponsoredLabel,interruptedLabel:e.voiceInterruptedLabel}),t.showAuthNudge&&b("div",{className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-justify-between cvz-gap-2 ${e.darkMode?"cvz-bg-amber-900/40 cvz-text-amber-200":"cvz-bg-amber-50 cvz-text-amber-800"}`,children:[b("span",{children:Ve(t.endUserAuth)?c.balanceUsedUp:c.limitReached}),b("button",{onClick:()=>s(true),className:"cvz-underline cvz-font-medium cvz-shrink-0",children:Ve(t.endUserAuth)?c.account:c.signIn})]}),b(oh,{value:o,onChange:a,onSubmit:u,isLoading:t.isLoading||t.isStreaming,placeholder:e.promptPlaceholder||"Type a message...",darkMode:e.darkMode,icons:e.icons,accessory:r}),i,e.endUserLicensing&&b(ia,{open:l,onClose:()=>s(false),darkMode:e.darkMode,baseUrl:e.chatUrl||Jd,labels:c,locale:e.locale,endUserAuth:t.endUserAuth,login:t.loginEndUser,onSignOut:t.deauthenticateEndUser,savePendingCheckout:_=>En(e).savePendingCheckout(_),initialEmail:Xo()??void 0})]}),b("button",{onClick:()=>t.isOpen?t.close():t.open(),className:`
          cvz-flex cvz-items-center cvz-justify-center
          cvz-w-14 cvz-h-14 cvz-rounded-full cvz-shadow-lg cvz-transition-all cvz-duration-300
          ${t.isOpen?"cvz-rotate-90":"cvz-hover:cvz-scale-105"}
        `,style:{backgroundColor:w.backgroundColor},onMouseEnter:_=>{!t.isOpen&&e.style?.buttonColor?.hover&&(_.currentTarget.style.backgroundColor=e.style.buttonColor.hover);},onMouseLeave:_=>{t.isOpen||(_.currentTarget.style.backgroundColor=w.backgroundColor);},children:b("div",{className:"cvz-text-white",children:t.isOpen?b(Ot,{custom:e.icons?.close,fallback:b(pc,{}),className:"cvz-w-6 cvz-h-6"}):b(Ot,{custom:e.icons?.launcher,fallback:b(uc,{}),className:"cvz-w-6 cvz-h-6"})})})]})};async function*ah(e){let t=new TextDecoder,n="",r=0;try{for(;;){let{done:i,value:o}=await e.read();if(i){if(n.trim()){let l=lh(n);for(let s of l)r+=1,yield s;}break}n+=t.decode(o,{stream:!0});let a=n.split(`
`);n=a.pop()||"";for(let l of a)if(l.startsWith("data: ")){let s=l.slice(6).trim();if(s)try{let c=JSON.parse(s);r+=1,yield c;}catch(c){console.error("Failed to parse SSE data:",s,c);}}}}finally{e.releaseLock(),console.log(`parseSSEStream: yielded ${r} events`);}}function lh(e){let t=[],n=e.split(`
`);for(let r of n)if(r.startsWith("data: ")){let i=r.slice(6).trim();if(i)try{t.push(JSON.parse(i));}catch(o){console.error("Failed to parse SSE data:",i,o);}}return t}async function*mc(e){let{baseUrl:t,message:n,sessionId:r,persona:i,authToken:o,authType:a,maxTokens:l,clientId:s,extraContext:c,abortSignal:p}=e,u={"Content-Type":"application/json",Accept:"text/event-stream"};s&&(u["X-Client-Id"]=s),a==="apiKey"?u["X-API-Key"]=o:u.Authorization=`Bearer ${o}`;let f={message:n};!r&&a==="apiKey"&&i&&(f.persona=typeof i=="string"?{alias:i}:i),r&&(f.session=r),l&&(f.max_tokens=l),c&&Object.assign(f,c);let m;r?m="/api/chat/continuation/stream":m="/api/chat/completion/stream";let h=await fetch(`${t}${m}`,{method:"POST",headers:u,body:JSON.stringify(f),signal:p});if(!h.ok){let w=`HTTP ${h.status}: ${h.statusText}`;try{console.error(`error from completion: ${h.status} : ${h.statusText}`),w=(await h.json()).message||w;}catch{}yield {type:"error",message:`${h.status} ${w}`};return}if(!h.body){yield {type:"error",message:"No response body received"};return}let v=h.body.getReader();yield*ah(v);}var fo="cvz_client_id",Ft="cvz_client_id_v2",pn="cvz_client_id_captcha_gated",hc="cvz_client_id_last_forced_reissue",gc="issue_client_id";var sh=["invalid client_id","client_id does not belong to this account"];function ch(e){return typeof e=="object"&&e!==null&&"provider"in e&&"site_key"in e}function Bt(e){try{return localStorage.getItem(e)}catch{return null}}function Vt(e,t){try{localStorage.setItem(e,t);}catch{}}function st(e,t){return `${e}:${t}`}function Ut(e){try{localStorage.removeItem(e);}catch{}}function uh(e){return Bt(st(pn,e))==="1"}function ph(e,t){Vt(st(pn,e),t?"1":"0");}function fh(e){let t=Bt(Ft);if(!t)return null;Vt(st(Ft,e),t);let n=Bt(pn);return n!==null&&Vt(st(pn,e),n),Ut(Ft),Ut(pn),Ut(hc),t}function vc(e){let t=e instanceof Error?e.message:typeof e=="string"?e:"";return sh.some(n=>t.includes(n))}function mh(){let e=Bt(fo);if(e)return e;let t=crypto.randomUUID();return Vt(fo,t),t}var uo=null;function dh(e){return uo||(uo=new Promise((t,n)=>{let r=document.createElement("script");r.src=`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(e)}`,r.async=true,r.onload=()=>t(),r.onerror=()=>n(new Error("failed to load reCAPTCHA script")),document.head.appendChild(r);})),uo}async function hh(e){return await dh(e),new Promise((t,n)=>{if(!window.grecaptcha){n(new Error("grecaptcha unavailable after script load"));return}window.grecaptcha.ready(()=>{window.grecaptcha.execute(e,{action:gc}).then(t,n);});})}var po=null;function gh(){return po||(po=new Promise((e,t)=>{let n=document.createElement("script");n.src="https://challenges.cloudflare.com/turnstile/v0/api.js",n.async=true,n.onload=()=>e(),n.onerror=()=>t(new Error("failed to load Turnstile script")),document.head.appendChild(n);})),po}async function vh(e,t){return await gh(),new Promise((n,r)=>{if(!window.turnstile){r(new Error("turnstile unavailable after script load"));return}let i=t?.getContainer?.()??null,o=i??document.createElement("div"),a=!i;a?(o.style.position="fixed",o.style.top="-9999px",o.style.left="-9999px",document.body.appendChild(o)):o.replaceChildren();let l,s=()=>{t?.onPending?.(false),l&&window.turnstile?.remove(l),a&&o.remove();};t?.onPending?.(true),l=window.turnstile.render(o,{sitekey:e,action:gc,callback:c=>{n(c),s();},"error-callback":c=>{r(c instanceof Error?c:new Error("Turnstile challenge failed")),s();}});})}function yh(e,t,n){return e==="recaptcha_v3"?hh(t):vh(t,n)}function dc(e,t,n){return fetch(`${e}/api/chat/client_id`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({widget_public_id:t,...n?{recaptcha_token:n}:{}})})}async function mo(e,t,n){if(!t)return mh();let r=Bt(st(Ft,t))??fh(t);if(r)return r;try{let i=await dc(e,t),o=!1;if(i.status===400){let l=await i.json();if(ch(l)){o=!0;let s=await yh(l.provider,l.site_key,n);i=await dc(e,t,s);}else return console.warn("cvzWidget: client_id issuance failed (400)"),null}if(!i.ok)return console.warn(`cvzWidget: client_id issuance failed (${i.status})`),null;ph(t,o);let a=await i.json();return Vt(st(Ft,t),a.client_id),Ut(fo),a.client_id}catch(i){return console.warn("cvzWidget: client_id issuance failed",i),null}}async function yc(e,t,n){if(!t)return null;let r=st(Ft,t),i=st(hc,t);if(!uh(t)){let o=Number(Bt(i)??"0");if(Date.now()-o<36e5)return Ut(r),null}return Vt(i,String(Date.now())),Ut(r),mo(e,t,n)}var bh="cvz_chat_history";function xh(e){let t=new TextEncoder().encode(e),n="";return t.forEach(r=>{n+=String.fromCharCode(r);}),btoa(n)}function wh(e){let t=atob(e),n=Uint8Array.from(t,r=>r.charCodeAt(0));return new TextDecoder().decode(n)}function ho(e=bh){async function t(r,i){try{localStorage.setItem(e,xh(JSON.stringify({sessionId:r,messages:i})));}catch{}}async function n(){let r={sessionId:"",messages:[]};try{let i=localStorage.getItem(e);if(!i)return r;let o;try{o=JSON.parse(wh(i));}catch{o=JSON.parse(i);}return {sessionId:o.sessionId||"",messages:o.messages||[]}}catch{return r}}return {save:t,load:n}}var $e={rate_limited:"You've reached the usage limit for this assistant. Please try again later.",mic_denied:"Microphone access was blocked. Allow the microphone for this site to talk.",no_mic:"No microphone was found.",unavailable:"Voice is not available right now. Please try again in a moment.",connection_lost:"The voice connection was lost.",mic_muted:"Your microphone was muted by your device."},Qe=class extends Error{constructor(n,r,i,o=false){super(i??r);this.kind=n;this.userMessage=r;this.unauthorized=o;this.name="VoiceStartError";}kind;userMessage;unauthorized};async function kh(e){let t=(await e.text().catch(()=>"")).trim();if(!t||t.startsWith("<"))return "";try{let n=JSON.parse(t);if(typeof n=="string")return n.trim();if(n&&typeof n=="object"){let{message:r,error:i}=n;return (typeof r=="string"?r:typeof i=="string"?i:"").trim()}return ""}catch{return t}}async function fr(e,t){let n=await kh(e),r=`${t} rejected (${e.status})${n?`: ${n}`:""}`;if(e.status===429)return new Qe("rate_limited",n.slice(0,500)||$e.rate_limited,r);let i=e.status===401||e.status===403;return new Qe("unavailable",$e.unavailable,r,i)}function xc(e){let t=e?.name,n=`microphone: ${e instanceof Error?`${e.name}: ${e.message}`:String(e)}`;return t==="NotAllowedError"||t==="SecurityError"?new Qe("mic_denied",$e.mic_denied,n):t==="NotFoundError"||t==="OverconstrainedError"?new Qe("no_mic",$e.no_mic,n):new Qe("unavailable",$e.unavailable,n)}var _h=["rate_limited","mic_denied","no_mic","unavailable"];function zh(e){if(e instanceof Qe)return  true;if(!e||typeof e!="object")return  false;let t=e;return t.name==="VoiceStartError"&&typeof t.kind=="string"&&_h.includes(t.kind)&&typeof t.userMessage=="string"}function wc(e){return zh(e)?e:new Qe("unavailable",$e.unavailable,e instanceof Error?e.message:String(e))}var ct="https://chat.converzen.de",kc="Hi, how can I help you ?",Sh=5;function _c(e){return typeof e=="string"&&/^https?:\/\//i.test(e.trim())}function go(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function zc(e){if(!Array.isArray(e))return [];let t=[];for(let n of e){if(t.length>=Sh)break;if(!n||typeof n!="object")continue;let r=n,i=go(r.title);!i||!_c(r.url)||t.push({title:i,url:r.url.trim(),description:go(r.description),imageUrl:_c(r.imageUrl)?r.imageUrl.trim():void 0,merchant:go(r.merchant),sponsored:r.sponsored!==false});}return t}function Sc(e,t={}){let n=t.voiceSessionFactory,r=new Set,i=null,o={getContainer:()=>i,onPending:C=>u({captchaPending:C})},a=En(e),l={messages:[],sessionId:null,isOpen:e.autoOpen??false,isLoading:false,isStreaming:false,streamingMessage:"",thinkingMessage:"",activeToolCall:null,captchaPending:false,endUserAuth:(()=>{if(!e.endUserLicensing)return null;let C=a.loadAuth();return Ve(C)?C:null})(),showAuthNudge:false,voiceStatus:"idle",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null,voiceTtsPref:null},s=null,c=false;function p(){r.forEach(C=>C());}function u(C){l={...l,...C},p();}let f={current:false},m=e.persistMessages!==false,h=ho(e.historyKey),v=e.onSaveMessages??(m?h.save:async()=>{}),w=e.onLoadMessages??(m?h.load:async()=>({sessionId:"",messages:[]})),y=null,S=null,_=null,M="",A=null,x="",U=null;function q(){if(!_){let C=e.chatUrl||ct;_=mo(C,e.publicId,o);}return _}async function W(C=false){if(e.apiKey)return {token:e.apiKey,type:"apiKey"};if(!e.getToken)throw new Error("Either apiKey or getToken must be provided");let L=e.getToken;if(!C){let K=S,Q=K?.expiresAt==null?null:K.expiresAt<1e12?K.expiresAt*1e3:K.expiresAt;if(K&&(Q==null||Q>Date.now()+5e3))return {token:K.token,type:"bearer"}}let O=async()=>{let K=await L(await q());return typeof K=="string"?{token:K,expiresAt:void 0}:K},R;try{R=await O();}catch(K){if(!vc(K))throw K;let Q=e.chatUrl||ct;_=Promise.resolve(await yc(Q,e.publicId,o)),R=await O();}return S=R,{token:R.token,type:"bearer"}}async function k(C=false){return !C&&Ve(l.endUserAuth)?{token:l.endUserAuth.token,type:"bearer"}:W(C)}function Z(){let C=e.persona;return C?typeof C=="string"?{alias:C}:C:null}async function G(){if(Ve(l.endUserAuth))return l.endUserAuth.token;if(!e.apiKey&&e.getToken)return (await W()).token;if(!e.apiKey)throw new Error("Either apiKey or getToken must be provided");let C=e.chatUrl||ct,L=await q(),O=await fetch(`${C}/api/chat/get_token`,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":e.apiKey},body:JSON.stringify({user_id:"voice-widget",media_type:"voice",client_id:L??void 0,persona:Z()})});if(!O.ok)throw await fr(O,"voice token request");let R=await O.json();if(!R||typeof R.token!="string")throw new Error("voice token response missing token");return R.token}async function P(C,L){let O=c;if(c=false,!C){u({voiceStage:"idle"});return}f.current=true;let R=l.messages,K=[...R].reverse().find(Ht=>Ht.role==="USER"),Q={content:C,role:"ASSISTANT",createdAt:new Date().toISOString(),...O?{interrupted:true}:{}},Fe=[...R,Q],Ie=L||l.sessionId||"";u({messages:Fe,sessionId:L||l.sessionId,voiceStage:"idle"}),setTimeout(()=>{f.current=false;},0),await v(Ie,Fe),g(K?.content??"",Q,Ie);}function H(C){switch(C.type){case "status":u({voiceStage:C.stage});break;case "input":{let L=C.text?.trim();if(!L)break;let O=[...l.messages,{content:L,role:"USER",createdAt:new Date().toISOString()}];if(u({messages:O}),v(l.sessionId||"",O),e.onUserMessage)try{e.onUserMessage({question:L,sessionId:l.sessionId});}catch(R){console.error("cvzWidget: onUserMessage failed",R);}break}case "response":P(C.text,C.session_id);break;case "interrupted":c=true;break;case "tts_state":u({voiceTts:C.enabled});break;case "duck":case "unduck":break;case "error":{c=false;let L=C.code==="rate_limited"&&e.endUserLicensing;F(C.message||"Voice error",{voiceStage:"idle",...L?{showAuthNudge:true}:{}});break}}}function F(C,L={}){let O=[...l.messages,{content:C,role:"SYSTEM",createdAt:new Date().toISOString()}];u({...L,messages:O}),v(l.sessionId||"",O);}function X(){let C=e.extraContext?.mcp_resources;if(!Array.isArray(C))return;let L=C.filter(O=>typeof O=="string"&&O.length>0);return L.length>0?L:void 0}async function re(C,L=false){if(!n||s||l.voiceStatus==="connecting"||l.voiceStatus==="connected")return;u({voiceStatus:"connecting",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null}),c=false;let O=false;try{O=Ve(l.endUserAuth);let R=await G(),K=e.chatUrl||ct;s=await n({baseUrl:K,token:R,sessionId:l.sessionId,audioElement:C,tts:l.voiceTtsPref,mcpResources:X(),audioProcessing:e.voiceAudioProcessing,callbacks:{onStatusChange:Q=>u(Q==="connected"?{voiceStatus:Q}:{voiceStatus:Q,voiceStage:"idle"}),onEvent:H,onMicMuted:Q=>{Q?F(e.voiceMicMutedLabel||$e.mic_muted,{voiceMicMuted:!0}):u({voiceMicMuted:!1});},onError:Q=>{console.warn("cvzVoiceWidget: voice connection failed:",Q),s?.stop(),s=null,F($e.connection_lost,{voiceError:$e.connection_lost});}}});}catch(R){s=null;let K=wc(R);if(K.unauthorized&&O&&!L)return ze(),u({voiceStatus:"idle"}),re(C,true);console.warn("cvzVoiceWidget: voice could not start:",K.message);let Q={voiceStatus:"failed",voiceStage:"idle",voiceError:K.userMessage};if(K.kind==="rate_limited"&&e.endUserLicensing){u({...Q,showAuthNudge:true});return}F(K.userMessage,Q);}}function de(){s&&(s.stop(),s=null),u({voiceStatus:"stopped",voiceStage:"idle",voiceMicMuted:false,voiceTts:null});}function he(C){s?.send({type:"set_tts",enabled:C})?u({voiceTtsPref:C,voiceTts:C}):u({voiceTtsPref:C});}function d(C){if(l.voiceStatus!=="connected"||!s||!s.send({type:"text_input",text:C}))return  false;if(e.onUserMessage)try{e.onUserMessage({question:C,sessionId:l.sessionId});}catch(O){console.error("cvzWidget: onUserMessage failed",O);}let L=[...l.messages,{content:C,role:"USER",createdAt:new Date().toISOString()}];return u({messages:L,voiceStage:"thinking"}),v(l.sessionId||"",L),true}async function J(C,L,O,R=0){try{let Q=await k(R>0),Fe=e.chatUrl||ct,Ie=l.sessionId||"",Ht=mc({baseUrl:Fe,sessionId:Ie,message:C.content,persona:e.persona,authToken:Q.token,authType:Q.type,clientId:await q()??void 0,extraContext:e.extraContext,abortSignal:O.signal}),z="",I=!1,V=!1,$=!1,ee=0,Te=350,Ue=async()=>{if(!ee)return;let ne=Te-(Date.now()-ee);ne>0&&await new Promise(fe=>setTimeout(fe,ne));};for await(let ne of Ht){if(O.signal.aborted)break;switch(ne.type){case "session_created":case "session_continued":ne.session_id&&ne.session_id!==Ie&&(Ie=ne.session_id,u({sessionId:ne.session_id}));break;case "thinking":ne.content&&($||(ee=Date.now()),$=!0,x+=ne.content,U||(U=requestAnimationFrame(()=>{let fe=x;x="",U=null,u({thinkingMessage:l.thinkingMessage+fe});})));break;case "tool_call_started":ne.name&&(await Ue(),$=!0,ee=Date.now(),u({activeToolCall:ne.name}));break;case "token":ne.content&&($&&(await Ue(),$=!1,ee=0,x="",u({thinkingMessage:"",activeToolCall:null})),M+=ne.content,z+=ne.content,A||(A=requestAnimationFrame(()=>{let fe=M;M="",A=null,u({streamingMessage:l.streamingMessage+fe});})));break;case "done":{if(z&&Ie){f.current=!0;let fe={content:z,role:"ASSISTANT",createdAt:new Date().toISOString(),sources:ne.sources},Se=[...L,fe];u({messages:Se,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),x="",setTimeout(()=>{f.current=!1;},0),await v(Ie,Se),g(C.content,fe,Ie);}else u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),x="";y=null;return}case "error":{let fe=ne.code||"",Se=ne.message||"",ge=R===0&&Ve(l.endUserAuth);if((fe==="auth_failed"||Se.includes("401")||Se.includes("403")||Se.includes("Unauthorized")||Se.includes("Forbidden"))&&R<1&&(e.getToken&&!e.apiKey||ge)){S=null,ge&&ze(),I=!0;break}if(fe==="session_expired"&&Ie&&R<1){u({sessionId:null}),V=!0;break}if(fe==="rate_limited"&&e.endUserLicensing){u({showAuthNudge:!0,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),x="",y=null;return}let et={content:Se||"An error occurred",role:"SYSTEM",createdAt:new Date().toISOString()},Pe=[...L,et];u({messages:Pe,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),x="",await v(Ie||"",Pe),y=null;return}}}if((I||V)&&R<1)return J(C,L,O,R+1);!O.signal.aborted&&!I&&!V&&(u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),x="",y=null);}catch(Q){let Fe=R===0&&Ve(l.endUserAuth);if(Q instanceof Error&&(Q.message.includes("401")||Q.message.includes("403"))&&R<1&&(e.getToken&&!e.apiKey||Fe))return S=null,Fe&&ze(),J(C,L,O,R+1);throw Q}}function _e(C,L){if(L.length===0)return;let O=l.messages.indexOf(C);if(O===-1)return;let R=l.messages.slice();R[O]={...C,cards:L},u({messages:R}),v(l.sessionId||"",R).catch(K=>console.error("cvzWidget: failed to save cards",K));}function g(C,L,O){let R=e.onAssistantMessage;R&&Promise.resolve().then(()=>R({question:C,answer:L.content,sessionId:O})).then(K=>_e(L,zc(K))).catch(K=>console.error("cvzWidget: onAssistantMessage failed",K));}function xe(C){let L=[...l.messages].reverse().find(O=>O.role==="ASSISTANT");L&&_e(L,zc(C));}async function qe(C){if(!C.trim()||l.isStreaming||d(C.trim()))return;y&&y.abort();let L={content:C.trim(),role:"USER",createdAt:new Date().toISOString()};if(e.onUserMessage)try{e.onUserMessage({question:L.content,sessionId:l.sessionId});}catch(R){console.error("cvzWidget: onUserMessage failed",R);}let O=[...l.messages,L];u({messages:O,isLoading:true,isStreaming:true,streamingMessage:"",thinkingMessage:"",activeToolCall:null}),x="";try{let R=new AbortController;y=R,await J(L,O,R);}catch(R){if(R instanceof Error&&R.name==="AbortError"){u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),x="",y=null;return}let K={content:`Error: ${R instanceof Error?R.message:"Failed to send message"}`,role:"SYSTEM",createdAt:new Date().toISOString()},Q=[...O,K];u({messages:Q,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),x="",await v(l.sessionId||"",Q),y=null;}}async function jt(){y&&(y.abort(),y=null),u({messages:[{content:e.initialGreeting||kc,role:"SYSTEM",createdAt:new Date().toISOString()}],streamingMessage:"",thinkingMessage:"",activeToolCall:null,sessionId:null,isStreaming:false,isLoading:false}),x="",await v("",[]);}function Ct(){u({isOpen:true}),q();}function ue(){u({isOpen:false});}function Ze(C){Oe(),a.saveAuth(C);let L=l.showAuthNudge&&s!==null;u({endUserAuth:C,showAuthNudge:false}),L&&de();}function ze(){a.clearAuth(),u({endUserAuth:null,showAuthNudge:false});}let Ee=null;function Oe(){Ee?.abort(),Ee=null,a.clearPendingLogin();}async function Et(C){let L=new AbortController;Ee=L;let O=e.chatUrl||ct,R=await Ir(O,C.pendingId,L.signal);return R.status==="aborted"||(R.status==="verified"?Ze({token:R.chat_token,expiresAt:R.expires_at,email:C.email}):R.status==="timed_out"&&Oe()),R.status}async function dr(C,L){let O=e.chatUrl||ct,R=await W(),K=await Qo(O,R,C,Z(),e.locale);Oe();let Q={pendingId:K,email:C,startedAt:Date.now()};return a.savePendingLogin(Q),L?.(),Et(Q)}function fn(C){i=C;}if((async()=>{try{let C=await w(),L=[],O=null;C&&typeof C=="object"&&"messages"in C&&"sessionId"in C?(L=C.messages||[],O=C.sessionId||null):Array.isArray(C)&&(L=C),L.length===0&&(L=[{content:e.initialGreeting||kc,role:"SYSTEM",createdAt:new Date().toISOString()}]),u({sessionId:O,messages:L});}catch(C){console.error("Failed to load messages:",C);}})(),e.endUserLicensing){let C=a.loadPendingLogin();C&&!l.endUserAuth&&Et(C);let L=a.loadPendingCheckout();if(L){let O=e.chatUrl||ct;Ir(O,L.pendingId).finally(()=>{a.clearPendingCheckout();});}}function mn(){Ee?.abort(),Ee=null,s&&(s.stop(),s=null),y&&(y.abort(),y=null),A&&(cancelAnimationFrame(A),A=null),U&&(cancelAnimationFrame(U),U=null);}return {getState:()=>l,subscribe(C){return r.add(C),()=>r.delete(C)},sendMessage:qe,open:Ct,close:ue,clearHistory:jt,authenticateEndUser:Ze,deauthenticateEndUser:ze,loginEndUser:dr,getTenantAuthToken:W,setCaptchaContainer:fn,addCards:xe,startVoice:C=>re(C),stopVoice:de,setVoiceTts:he,isFinalizingRef:f,dispose:mn}}function Ch(e){let t=e.getSettings?.()??{},n=r=>r===void 0?void 0:!!r;return {echo_cancellation:n(t.echoCancellation),noise_suppression:n(t.noiseSuppression),auto_gain_control:n(t.autoGainControl)}}function Cc({track:e,report:t,onMicMuted:n,log:r}){let i=Date.now(),o=new AbortController,{signal:a}=o,l=false,s=null,c=false,p,u=false,f=(w,y)=>{r(`client event: ${w}`),t({type:"client_event",event:w,call_ms:Date.now()-i,...y?{mic:y}:{}});},m=async()=>{if(!(l||c||s||document.visibilityState!=="visible")){if(!navigator.wakeLock){f("wake_lock_failed");return}c=true;try{let w=await navigator.wakeLock.request("screen");if(l){w.release().catch(()=>{});return}s=w,f("wake_lock_on"),w.addEventListener("release",()=>{s===w&&(s=null),l||f("wake_lock_off");});}catch(w){r(`wake lock refused: ${String(w)}`),l||f("wake_lock_failed");}finally{c=false;}}},h=()=>{u||p!==void 0||(p=setTimeout(()=>{p=void 0,u=true,n?.(true);},1500));},v=()=>{clearTimeout(p),p=void 0,u&&(u=false,n?.(false));};return e&&(f("mic_settings",Ch(e)),e.addEventListener("mute",()=>{f("mic_muted"),h();},{signal:a}),e.addEventListener("unmute",()=>{f("mic_unmuted"),v();},{signal:a}),e.addEventListener("ended",()=>{f("mic_ended"),h();},{signal:a}),e.muted&&(f("mic_muted"),h())),document.addEventListener("visibilitychange",()=>{let w=document.visibilityState==="visible";f(w?"page_visible":"page_hidden"),w&&m();},{signal:a}),m(),()=>{if(l)return;l=true,o.abort(),clearTimeout(p);let w=s;s=null,w?.release().catch(()=>{});}}function Eh(e){let t=Object.entries({echoCancellation:e?.echoCancellation,noiseSuppression:e?.noiseSuppression,autoGainControl:e?.autoGainControl}).filter(([,n])=>typeof n=="boolean");return t.length>0?Object.fromEntries(t):true}var Ih=20;async function Ec(e){let{baseUrl:t,token:n,sessionId:r,audioElement:i,tts:o,mcpResources:a,audioProcessing:l,callbacks:s}=e,c=x=>s.onLog?.(x),p;try{p=await navigator.mediaDevices.getUserMedia({audio:Eh(l)});}catch(x){throw xc(x)}let u=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]}),f=false,m,h=()=>{if(!f){f=true,m?.();try{u.close();}catch{}if(p.getTracks().forEach(x=>{try{x.stop();}catch{}}),i)try{i.srcObject=null;}catch{}}};u.oniceconnectionstatechange=()=>{let x=u.iceConnectionState;c(`ICE: ${x}`),x==="connected"||x==="completed"?s.onStatusChange("connected"):(x==="failed"||x==="disconnected")&&(s.onStatusChange("failed"),s.onError(`ICE ${x}`));},u.ontrack=x=>{c("remote audio track received"),i&&(i.srcObject=x.streams[0]);},p.getAudioTracks().forEach(x=>u.addTrack(x,p));let v=u.createDataChannel("events"),w=[];v.onopen=()=>{c("events data channel open"),w.splice(0).forEach(x=>A(x));},v.onclose=()=>c("events data channel closed"),v.onmessage=x=>{if(typeof x.data=="string")try{s.onEvent(JSON.parse(x.data));}catch(U){c(`bad data-channel message: ${String(U)}`);}};let y=await u.createOffer();await u.setLocalDescription(y);let S=(r??"").trim()||null,_=await fetch(`${t}/api/voice/webrtc/offer`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({sdp:y.sdp,session_id:S,...typeof o=="boolean"?{tts:o}:{},...a&&a.length>0?{mcp_resources:a}:{}})});if(!_.ok)throw h(),await fr(_,"voice offer");let M=await _.json();await u.setRemoteDescription({type:"answer",sdp:M.sdp}),c("remote description set - ICE checks starting");function A(x){if(f||v.readyState!=="open")return  false;try{return v.send(JSON.stringify(x)),!0}catch(U){return c(`data-channel send failed: ${String(U)}`),false}}return f||(m=Cc({track:p.getAudioTracks()[0],report:x=>{!A(x)&&v.readyState==="connecting"&&w.length<Ih&&w.push(x);},onMicMuted:s.onMicMuted,log:c})),{stop:h,send:A}}var mr=null;function Ic(){return mr}function Tc(e){let t=zn(()=>Sc(e,{voiceSessionFactory:Ec}),[e]),n=$a(t.subscribe,t.getState);return Ae(()=>(mr=t,()=>{mr===t&&(mr=null),t.dispose();}),[t]),{...n,sendMessage:t.sendMessage,open:t.open,close:t.close,clearHistory:t.clearHistory,authenticateEndUser:t.authenticateEndUser,deauthenticateEndUser:t.deauthenticateEndUser,loginEndUser:t.loginEndUser,getTenantAuthToken:t.getTenantAuthToken,setCaptchaContainer:t.setCaptchaContainer,addCards:t.addCards,startVoice:t.startVoice,stopVoice:t.stopVoice,setVoiceTts:t.setVoiceTts,isFinalizingRef:t.isFinalizingRef,dispose:t.dispose}}var Th=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"})}),Ah=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"})}),Ac=({active:e,connecting:t,onClick:n,label:r,darkMode:i})=>b("button",{type:"button",onClick:n,title:r||(e?"Stop voice":"Talk"),"aria-label":r||(e?"Stop voice":"Talk"),className:`cvz-flex cvz-items-center cvz-justify-center cvz-w-11 cvz-h-11 cvz-rounded-full cvz-shrink-0 cvz-transition-colors cvz-shadow-sm ${e?"cvz-bg-red-600 cvz-text-white hover:cvz-bg-red-700":i?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200"} ${t?"cvz-animate-pulse":""}`,children:e?b(Ah,{}):b(Th,{})}),Ph=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"})}),Lh=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"})}),Pc=({enabled:e,onToggle:t,disabled:n,muteLabel:r,unmuteLabel:i,darkMode:o})=>{let a=e?r||"Mute spoken replies":i||"Speak replies";return b("button",{type:"button",onClick:t,disabled:n,title:a,"aria-label":a,"aria-pressed":!e,className:`cvz-flex cvz-items-center cvz-justify-center cvz-w-11 cvz-h-11 cvz-rounded-full cvz-shrink-0 cvz-transition-colors cvz-shadow-sm disabled:cvz-opacity-50 ${e?o?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200":o?"cvz-bg-amber-500/20 cvz-text-amber-300 hover:cvz-bg-amber-500/30":"cvz-bg-amber-100 cvz-text-amber-700 hover:cvz-bg-amber-200"}`,children:e?b(Ph,{}):b(Lh,{})})},Mh={idle:"",listening:"Listening",transcribing:"Transcribing",thinking:"Thinking",speaking:"Speaking"},Lc=({status:e,stage:t,darkMode:n,error:r,micMuted:i})=>{let o;if(e==="connecting")o="Connecting";else if(e==="failed")o="Voice error";else if(e==="connected"&&i)o="Mic muted";else if(e==="connected")o=Mh[t]||"Connected";else return null;return b("span",{title:e==="failed"&&r?r:void 0,className:`cvz-rounded-full cvz-px-2.5 cvz-py-1 cvz-text-[11px] cvz-font-medium cvz-whitespace-nowrap ${e==="failed"?"cvz-bg-red-500/20 cvz-text-red-100":n?"cvz-bg-white/10 cvz-text-gray-100":"cvz-bg-white/20 cvz-text-white"}`,children:o})};var Rh=({config:e})=>{let t=Tc(e),n=pt(null),r=t.voiceStatus==="connecting"||t.voiceStatus==="connected",i=t.voiceStatus==="connected"&&t.voiceTts!==null?t.voiceTts:t.voiceTtsPref??true,o=()=>{r?t.stopVoice():t.startVoice(n.current);},a=pt(false);return Ae(()=>{e.voiceAutoStart&&(t.isOpen&&!a.current&&t.voiceStatus==="idle"&&(a.current=true,t.startVoice(n.current)),t.isOpen||(a.current=false));},[t.isOpen,e.voiceAutoStart]),b(fc,{config:e,core:t,headerAccessory:b(Lc,{status:t.voiceStatus,stage:t.voiceStage,darkMode:e.darkMode,error:t.voiceError,micMuted:t.voiceMicMuted}),inputAccessory:b(we,{children:[b(Ac,{active:r,connecting:t.voiceStatus==="connecting",onClick:o,label:e.voiceButtonLabel,darkMode:e.darkMode}),b(Pc,{enabled:i,onToggle:()=>t.setVoiceTts(!i),disabled:t.voiceStatus==="connecting",muteLabel:e.voiceMuteLabel,unmuteLabel:e.voiceUnmuteLabel,darkMode:e.darkMode})]}),footer:b("audio",{ref:n,autoPlay:true,style:{display:"none"}})})},Mc=Rh;var Nh="cvz-voice-widget-host",vo=class{hostElement=null;root=null;buildId="83f39b0-2026-12-25T16:33:18.429Z";init(t){if(this.hostElement){console.warn("cvzVoiceWidget is already initialized.");return}console.log("init: Initializing cvzVoiceWidget...",this.buildId),{hostElement:this.hostElement,root:this.root}=Do(t,Mc,Nh);}addCards(t){let n=Ic();if(!n){console.warn("addCards: cvzVoiceWidget is not initialized.");return}n.addCards(t);}hide(){if(!this.hostElement){console.warn("hide: cvzVoiceWidget is not initialized.");return}this.root&&(Kt(null,this.root),this.root=null),this.hostElement&&(this.hostElement.remove(),this.hostElement=null);}},Rc=new vo;typeof window<"u"&&(window.cvzVoiceWidget=Rc);var qS=Rc;
return qS;})();