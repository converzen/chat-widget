(function(){'use strict';var Wc=Object.create;var hr=Object.defineProperty;var qc=Object.getOwnPropertyDescriptor;var Kc=Object.getOwnPropertyNames;var Yc=Object.getPrototypeOf,Gc=Object.prototype.hasOwnProperty;var $t=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},xo=(e,t)=>{for(var n in t)hr(e,n,{get:t[n],enumerable:true});},Xc=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Kc(t))!Gc.call(e,i)&&i!==n&&hr(e,i,{get:()=>t[i],enumerable:!(r=qc(t,i))||r.enumerable});return e};var wo=(e,t,n)=>(n=e!=null?Wc(Yc(e)):{},Xc(hr(n,"default",{value:e,enumerable:true}),e));var za=$t((Ev,_a)=>{"use strict";var ba=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,Cu=/\n/g,Eu=/^\s*/,Au=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,Iu=/^:\s*/,Tu=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,Lu=/^[;\s]*/,Pu=/^\s+|\s+$/g,Mu=`
`,xa="/",wa="*",mt="",Nu="comment",Ru="declaration";function Du(e,t){if(typeof e!="string")throw new TypeError("First argument must be a string");if(!e)return [];t=t||{};var n=1,r=1;function i(m){var v=m.match(Cu);v&&(n+=v.length);var w=m.lastIndexOf(Mu);r=~w?m.length-w:r+m.length;}function o(){var m={line:n,column:r};return function(v){return v.position=new a(m),c(),v}}function a(m){this.start=m,this.end={line:n,column:r},this.source=t.source;}a.prototype.content=e;function l(m){var v=new Error(t.source+":"+n+":"+r+": "+m);if(v.reason=m,v.filename=t.source,v.line=n,v.column=r,v.source=e,!t.silent)throw v}function s(m){var v=m.exec(e);if(v){var w=v[0];return i(w),e=e.slice(w.length),v}}function c(){s(Eu);}function p(m){var v;for(m=m||[];v=u();)v!==!1&&m.push(v);return m}function u(){var m=o();if(!(xa!=e.charAt(0)||wa!=e.charAt(1))){for(var v=2;mt!=e.charAt(v)&&(wa!=e.charAt(v)||xa!=e.charAt(v+1));)++v;if(v+=2,mt===e.charAt(v-1))return l("End of comment missing");var w=e.slice(2,v-2);return r+=2,i(w),e=e.slice(v),r+=2,m({type:Nu,comment:w})}}function f(){var m=o(),v=s(Au);if(v){if(u(),!s(Iu))return l("property missing ':'");var w=s(Tu),b=m({type:Ru,property:ka(v[0].replace(ba,mt)),value:w?ka(w[0].replace(ba,mt)):mt});return s(Lu),b}}function d(){var m=[];p(m);for(var v;v=f();)v!==!1&&(m.push(v),p(m));return m}return c(),d()}function ka(e){return e?e.replace(Pu,mt):mt}_a.exports=Du;});var Sa=$t(Jt=>{"use strict";var Ou=Jt&&Jt.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(Jt,"__esModule",{value:!0});Jt.default=Uu;var Fu=Ou(za());function Uu(e,t){let n=null;if(!e||typeof e!="string")return n;let r=(0,Fu.default)(e),i=typeof t=="function";return r.forEach(o=>{if(o.type!=="declaration")return;let{property:a,value:l}=o;i?t(a,l,o):l&&(n=n||{},n[a]=l);}),n}});var Ea=$t(Nn=>{"use strict";Object.defineProperty(Nn,"__esModule",{value:!0});Nn.camelCase=void 0;var Bu=/^--[a-zA-Z0-9_-]+$/,Vu=/-([a-z])/g,Hu=/^[^-]+$/,ju=/^-(webkit|moz|ms|o|khtml)-/,$u=/^-(ms)-/,Wu=function(e){return !e||Hu.test(e)||Bu.test(e)},qu=function(e,t){return t.toUpperCase()},Ca=function(e,t){return "".concat(t,"-")},Ku=function(e,t){return t===void 0&&(t={}),Wu(e)?e:(e=e.toLowerCase(),t.reactCompat?e=e.replace($u,Ca):e=e.replace(ju,Ca),e.replace(Vu,qu))};Nn.camelCase=Ku;});var Ia=$t((Br,Aa)=>{"use strict";var Yu=Br&&Br.__importDefault||function(e){return e&&e.__esModule?e:{default:e}},Gu=Yu(Sa()),Xu=Ea();function Ur(e,t){var n={};return !e||typeof e!="string"||(0,Gu.default)(e,function(r,i){r&&i&&(n[(0,Xu.camelCase)(r,t)]=i);}),n}Ur.default=Ur;Aa.exports=Ur;});var ms=$t((gk,ds)=>{"use strict";var or=Object.prototype.hasOwnProperty,fs=Object.prototype.toString,as=Object.defineProperty,ls=Object.getOwnPropertyDescriptor,ss=function(t){return typeof Array.isArray=="function"?Array.isArray(t):fs.call(t)==="[object Array]"},cs=function(t){if(!t||fs.call(t)!=="[object Object]")return !1;var n=or.call(t,"constructor"),r=t.constructor&&t.constructor.prototype&&or.call(t.constructor.prototype,"isPrototypeOf");if(t.constructor&&!n&&!r)return !1;var i;for(i in t);return typeof i>"u"||or.call(t,i)},us=function(t,n){as&&n.name==="__proto__"?as(t,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):t[n.name]=n.newValue;},ps=function(t,n){if(n==="__proto__")if(or.call(t,n)){if(ls)return ls(t,n).value}else return;return t[n]};ds.exports=function e(){var t,n,r,i,o,a,l=arguments[0],s=1,c=arguments.length,p=!1;for(typeof l=="boolean"&&(p=l,l=arguments[1]||{},s=2),(l==null||typeof l!="object"&&typeof l!="function")&&(l={});s<c;++s)if(t=arguments[s],t!=null)for(n in t)r=ps(l,n),i=ps(t,n),l!==i&&(p&&i&&(cs(i)||(o=ss(i)))?(o?(o=!1,a=r&&ss(r)?r:[]):a=r&&cs(r)?r:{},us(l,{name:n,newValue:e(p,a,i)})):typeof i<"u"&&us(l,{name:n,newValue:i}));return l};});var xn,B,Co,tt,ko,Eo,Ao,gr,hn,Wt,Io,br,vr,yr,vn={},yn=[],Zc=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,qt=Array.isArray;function Ke(e,t){for(var n in t)e[n]=t[n];return e}function xr(e){e&&e.parentNode&&e.parentNode.removeChild(e);}function Be(e,t,n){var r,i,o,a={};for(o in t)o=="key"?r=t[o]:o=="ref"?i=t[o]:a[o]=t[o];if(arguments.length>2&&(a.children=arguments.length>3?xn.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)a[o]===void 0&&(a[o]=e.defaultProps[o]);return gn(e,a,r,i,null)}function gn(e,t,n,r,i){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Co,__i:-1,__u:0};return i==null&&B.vnode!=null&&B.vnode(o),o}function ke(e){return e.children}function Ne(e,t){this.props=e,this.context=t;}function ut(e,t){if(t==null)return e.__?ut(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ut(e):null}function eu(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],i=[],o=Ke({},t);o.__v=t.__v+1,B.vnode&&B.vnode(o),wr(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??ut(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,No(r,o,i),t.__e=t.__=null,o.__e!=n&&To(o);}}function To(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),To(e)}function _o(e){(!e.__d&&(e.__d=true)&&tt.push(e)&&!bn.__r++||ko!=B.debounceRendering)&&((ko=B.debounceRendering)||Eo)(bn);}function bn(){try{for(var e,t=1;tt.length;)tt.length>t&&tt.sort(Ao),e=tt.shift(),t=tt.length,eu(e);}finally{tt.length=bn.__r=0;}}function Lo(e,t,n,r,i,o,a,l,s,c,p){var u,f,d,m,v,w,b=r&&r.__k||yn,S=t.length;for(s=tu(n,t,b,s,S),u=0;u<S;u++)(d=n.__k[u])!=null&&(f=d.__i!=-1&&b[d.__i]||vn,d.__i=u,w=wr(e,d,f,i,o,a,l,s,c,p),m=d.__e,d.ref&&f.ref!=d.ref&&(f.ref&&kr(f.ref,null,d),p.push(d.ref,d.__c||m,d)),v==null&&m!=null&&(v=m),4&d.__u?(s=Po(d,s,e),f.__e&&(f.__e=null)):typeof d.type=="function"&&w!==void 0?s=w:m&&(s=m.nextSibling),d.__u&=-7);return n.__e=v,s}function tu(e,t,n,r,i){var o,a,l,s,c,p=n.length,u=p,f=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=gn(null,a,null,null,null):qt(a)?a=e.__k[o]=gn(ke,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=gn(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,s=o+f,a.__=e,a.__b=e.__b+1,l=null,(c=a.__i=nu(a,n,s,u))!=-1&&(u--,(l=n[c])&&(l.__u|=2)),l==null||l.__v==null?(c==-1&&(i>p?f--:i<p&&f++),typeof a.type!="function"&&(a.__u|=4)):c!=s&&(c==s-1?f--:c==s+1?f++:(c>s?f--:f++,a.__u|=4))):e.__k[o]=null;if(u)for(o=0;o<p;o++)(l=n[o])!=null&&(2&l.__u)==0&&(l.__e==r&&(r=ut(l)),Do(l,l));return r}function Po(e,t,n){var r,i;if(typeof e.type=="function"){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=Po(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=ut(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Kt(e,t){return t=t||[],e==null||typeof e=="boolean"||(qt(e)?e.some(function(n){Kt(n,t);}):t.push(e)),t}function nu(e,t,n,r){var i,o,a,l=e.key,s=e.type,c=t[n],p=c!=null&&(2&c.__u)==0;if(c===null&&l==null||p&&l==c.key&&s==c.type)return n;if(r>(p?1:0)){for(i=n-1,o=n+1;i>=0||o<t.length;)if((c=t[a=i>=0?i--:o++])!=null&&(2&c.__u)==0&&l==c.key&&s==c.type)return a}return  -1}function zo(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Zc.test(t)?n:n+"px";}function mn(e,t,n,r,i){var o,a;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else {if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||zo(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||zo(e.style,t,n[t]);}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Io,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[Wt]=r[Wt]:(n[Wt]=br,e.addEventListener(t,o?yr:vr,o)):e.removeEventListener(t,o?yr:vr,o);else {if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===false&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n));}}function So(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[hn]==null)t[hn]=br++;else if(t[hn]<n[Wt])return;return n(B.event?B.event(t):t)}}}function wr(e,t,n,r,i,o,a,l,s,c){var p,u,f,d,m,v,w,b,S,z,T,P,x,U,q,$,k=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(s=!!(32&n.__u),o=[l=t.__e=n.__e]),(p=B.__b)&&p(t);e:if(typeof k=="function"){u=a.length;try{if(S=t.props,z=k.prototype&&k.prototype.render,T=(p=k.contextType)&&r[p.__c],P=p?T?T.props.value:p.__:r,n.__c?b=(f=t.__c=n.__c).__=f.__E:(z?t.__c=f=new k(S,P):(t.__c=f=new Ne(S,P),f.constructor=k,f.render=iu),T&&T.sub(f),f.state||(f.state={}),f.__n=r,d=f.__d=!0,f.__h=[],f._sb=[]),z&&f.__s==null&&(f.__s=f.state),z&&k.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=Ke({},f.__s)),Ke(f.__s,k.getDerivedStateFromProps(S,f.__s))),m=f.props,v=f.state,f.__v=t,d)z&&k.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),z&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else {if(z&&k.getDerivedStateFromProps==null&&S!==m&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(S,P),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(S,f.__s,P)===!1){t.__v!=n.__v&&(f.props=S,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(Z){Z&&(Z.__=t);}),yn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&a.push(f),l=ut(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(S,f.__s,P),z&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(m,v,w);});}if(f.context=P,f.props=S,f.__P=e,f.__e=!1,x=B.__r,U=0,z)f.state=f.__s,f.__d=!1,x&&x(t),p=f.render(f.props,f.state,f.context),yn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,x&&x(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++U<25);f.state=f.__s,f.getChildContext!=null&&(r=Ke(Ke({},r),f.getChildContext())),z&&!d&&f.getSnapshotBeforeUpdate!=null&&(w=f.getSnapshotBeforeUpdate(m,v)),q=p!=null&&p.type===ke&&p.key==null?Ro(p.props.children):p,l=Lo(e,qt(q)?q:[q],t,n,r,i,o,a,l,s,c),f.base=t.__e,t.__u&=-161,f.__h.length&&a.push(f),b&&(f.__E=f.__=null);}catch(Z){if(a.length=u,t.__v=null,s||o!=null){if(Z.then){for(t.__u|=s?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;o!=null&&(o[o.indexOf(l)]=null),t.__e=l;}else if(o!=null)for($=o.length;$--;)xr(o[$]);}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),Z.then||Mo(t),B.__e(Z,t,n);}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=ru(n.__e,t,n,r,i,o,a,s,c);return (p=B.diffed)&&p(t),128&t.__u?void 0:l}function Mo(e){e&&(e.__c&&(e.__c.__e=true),e.__k&&e.__k.some(Mo));}function No(e,t,n){for(var r=0;r<n.length;r++)kr(n[r],n[++r],n[++r]);B.__c&&B.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i);});}catch(o){B.__e(o,i.__v);}});}function Ro(e){return typeof e!="object"||e==null||e.__b>0?e:qt(e)?e.map(Ro):e.constructor!==void 0?null:Ke({},e)}function ru(e,t,n,r,i,o,a,l,s){var c,p,u,f,d,m,v,w=n.props||vn,b=t.props,S=t.type;if(S=="svg"?i="http://www.w3.org/2000/svg":S=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(c=0;c<o.length;c++)if((d=o[c])&&"setAttribute"in d==!!S&&(S?d.localName==S:d.nodeType==3)){e=d,o[c]=null;break}}if(e==null){if(S==null)return document.createTextNode(b);e=document.createElementNS(i,S,b.is&&b),l&&(B.__m&&B.__m(t,o),l=false),o=null;}if(S==null)w===b||l&&e.data==b||(e.data=b);else {if(o=S=="textarea"&&b.defaultValue!=null?null:o&&xn.call(e.childNodes),!l&&o!=null)for(w={},c=0;c<e.attributes.length;c++)w[(d=e.attributes[c]).name]=d.value;for(c in w)d=w[c],c=="dangerouslySetInnerHTML"?u=d:c=="children"||c in b||c=="value"&&"defaultValue"in b||c=="checked"&&"defaultChecked"in b||mn(e,c,null,d,i);for(c in b)d=b[c],c=="children"?f=d:c=="dangerouslySetInnerHTML"?p=d:c=="value"?m=d:c=="checked"?v=d:l&&typeof d!="function"||w[c]===d||mn(e,c,d,w[c],i);if(p)l||u&&(p.__html==u.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(u&&(e.innerHTML=""),Lo(t.type=="template"?e.content:e,qt(f)?f:[f],t,n,r,S=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:n.__k&&ut(n,0),l,s),o!=null)for(c=o.length;c--;)xr(o[c]);l&&S!="textarea"||(c="value",S=="progress"&&m==null?e.removeAttribute("value"):m!=null&&(m!==e[c]||S=="progress"&&!m||S=="option"&&m!=w[c])&&mn(e,c,m,w[c],i),c="checked",v!=null&&v!=e[c]&&mn(e,c,v,w[c],i));}return e}function kr(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t));}else e.current=t;}catch(i){B.__e(i,n);}}function Do(e,t,n){var r,i;if(B.unmount&&B.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||kr(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount();}catch(o){B.__e(o,t);}r.base=r.__P=r.__n=null;}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&Do(r[i],t,n||typeof e.type!="function");n||xr(e.__e),e.__c=e.__=e.__e=void 0;}function iu(e,t,n){return this.constructor(e,n)}function Yt(e,t,n){var r,i,o,a;t==document&&(t=document.documentElement),B.__&&B.__(e,t),i=(r="undefined"=="function")?null:t.__k,o=[],a=[],wr(t,e=(t).__k=Be(ke,null,[e]),i||vn,vn,t.namespaceURI,i?null:t.firstChild?xn.call(t.childNodes):null,o,i?i.__e:t.firstChild,r,a),No(o,e,a),e.props.children=null;}xn=yn.slice,B={__e:function(e,t,n,r){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),a=i.__d),a)return i.__E=i}catch(l){e=l;}throw e}},Co=0,Ne.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Ke({},this.state),typeof e=="function"&&(e=e(Ke({},n),this.props)),e&&Ke(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),_o(this));},Ne.prototype.forceUpdate=function(e){this.__v&&(this.__e=true,e&&this.__h.push(e),_o(this));},Ne.prototype.render=ke,tt=[],Eo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ao=function(e,t){return e.__v.__b-t.__v.__b},bn.__r=0,gr=Math.random().toString(8),hn="__d"+gr,Wt="__a"+gr,Io=/(PointerCapture)$|Capture$/i,br=0,vr=So(false),yr=So(true);var Oo=`*, ::before, ::after {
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
`;if(B){B.debounceRendering;B.debounceRendering=t=>{requestAnimationFrame(t);};}function Fo(e,t,n="cvz-widget-host"){let r=document.createElement("div");r.id=n,document.body.appendChild(r);let i=r.attachShadow({mode:"open"}),o=document.createElement("style");o.textContent=Oo,i.appendChild(o);let a=document.createElement("div");return a.id="cvz-root",i.appendChild(a),Yt(Be(t,{config:e}),a),{hostElement:r,root:a}}var Et,oe,_r,Uo,kn=0,Ko=[],se=B,Bo=se.__b,Vo=se.__r,Ho=se.diffed,jo=se.__c,$o=se.unmount,Wo=se.__;function _n(e,t){se.__h&&se.__h(oe,e,kn||t),kn=0;var n=oe.__H||(oe.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function de(e){return kn=1,Yo(Xo,e)}function Yo(e,t,n){var r=_n(Et++,2);if(r.t=e,!r.__c&&(r.__=[Xo(void 0,t),function(l){var s=r.__N?r.__N[0]:r.__[0],c=r.t(s,l);s!==c&&(r.__N=[c,r.__[1]],r.__c.setState({}));}],r.__c=oe,!oe.__f)){var i=function(l,s,c){if(!r.__c.__H)return  true;var p=false,u=r.__c.props!==l;if(r.__c.__H.__.some(function(d){if(d.__N){p=true;var m=d.__[0];d.__=d.__N,d.__N=void 0,m!==d.__[0]&&(u=true);}}),o){var f=o.call(this,l,s,c);return p?f||u:f}return !p||u};oe.__f=true;var o=oe.shouldComponentUpdate,a=oe.componentWillUpdate;oe.componentWillUpdate=function(l,s,c){if(this.__e){var p=o;o=void 0,i(l,s,c),o=p;}a&&a.call(this,l,s,c);},oe.shouldComponentUpdate=i;}return r.__N||r.__}function Ee(e,t){var n=_n(Et++,3);!se.__s&&Sr(n.__H,t)&&(n.__=e,n.u=t,oe.__H.__h.push(n));}function Go(e,t){var n=_n(Et++,4);!se.__s&&Sr(n.__H,t)&&(n.__=e,n.u=t,oe.__h.push(n));}function pt(e){return kn=5,zn(function(){return {current:e}},[])}function zn(e,t){var n=_n(Et++,7);return Sr(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function au(){for(var e;e=Ko.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(wn),t.__h.some(zr),t.__h=[];}catch(n){t.__h=[],se.__e(n,e.__v);}}}se.__b=function(e){oe=null,Bo&&Bo(e);},se.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Wo&&Wo(e,t);},se.__r=function(e){Vo&&Vo(e),Et=0;var t=(oe=e.__c).__H;t&&(_r===oe?(t.__h=[],oe.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})):(t.__h.some(wn),t.__h.some(zr),t.__h=[],Et=0)),_r=oe;},se.diffed=function(e){Ho&&Ho(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Ko.push(t)!==1&&Uo===se.requestAnimationFrame||((Uo=se.requestAnimationFrame)||lu)(au)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0);})),_r=oe=null;},se.__c=function(e,t){t.some(function(n){try{n.__h.some(wn),n.__h=n.__h.filter(function(r){return !r.__||zr(r)});}catch(r){t.some(function(i){i.__h&&(i.__h=[]);}),t=[],se.__e(r,n.__v);}}),jo&&jo(e,t);},se.unmount=function(e){$o&&$o(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{wn(r);}catch(i){t=i;}}),n.__H=void 0,t&&se.__e(t,n.__v));};var qo=typeof requestAnimationFrame=="function";function lu(e){var t,n=function(){clearTimeout(r),qo&&cancelAnimationFrame(t),setTimeout(e);},r=setTimeout(n,35);qo&&(t=requestAnimationFrame(n));}function wn(e){var t=oe,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),oe=t;}function zr(e){var t=oe;e.__c=e.__(),oe=t;}function Sr(e,t){return !e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Xo(e,t){return typeof t=="function"?t(e):t}var su="cvz_end_user_auth_v2",Jo="cvz_end_user_last_email",cu="cvz_end_user_pending_checkout_v2",uu="cvz_end_user_pending_login_v1";function Cn(e){try{return localStorage.getItem(e)}catch{return null}}function Sn(e,t){try{localStorage.setItem(e,t);}catch{}}function Cr(e){try{localStorage.removeItem(e);}catch{}}function Re(e){return e?e.expiresAt-300>Date.now()/1e3:false}function Er(e,t){if(!e)return null;try{let n=JSON.parse(e);if(n&&t(n))return n}catch{}return null}function En(e){let t=JSON.stringify([e.publicId??null,e.persona??null,e.historyKey??null]),n=`${su}:${t}`,r=`${uu}:${t}`,i=`${cu}:${t}`;return {authKey:n,loadAuth:()=>Er(Cn(n),o=>typeof o.token=="string"&&typeof o.expiresAt=="number"&&typeof o.email=="string"),saveAuth(o){Sn(n,JSON.stringify(o)),Sn(Jo,o.email);},clearAuth:()=>Cr(n),loadPendingLogin:()=>Er(Cn(r),o=>typeof o.pendingId=="string"&&typeof o.email=="string"&&typeof o.startedAt=="number"&&Date.now()-o.startedAt<18e5),savePendingLogin:o=>Sn(r,JSON.stringify(o)),clearPendingLogin:()=>Cr(r),loadPendingCheckout:()=>Er(Cn(i),o=>typeof o.pendingId=="string"&&typeof o.planId=="number"),savePendingCheckout:o=>Sn(i,JSON.stringify(o)),clearPendingCheckout:()=>Cr(i)}}function Qo(){return Cn(Jo)}function Zo(e){return e.type==="apiKey"?{"X-API-Key":e.token}:{Authorization:`Bearer ${e.token}`}}async function An(e){try{let t=await e.json();if(t&&typeof t.message=="string")return t.message;if(t&&typeof t.error=="string")return t.error}catch{}return `${e.status} ${e.statusText}`}async function ea(e,t,n,r,i){let o=await fetch(`${e}/api/chat/end_user/start_login`,{method:"POST",headers:{"Content-Type":"application/json",...Zo(t)},body:JSON.stringify({email:n,persona:r??void 0,language:i})});if(!o.ok)throw new Error(await An(o));return (await o.json()).pending_id}function Ar(e,t,n){return new Promise(r=>{let i=new EventSource(`${e}/api/chat/end_user/wait/${encodeURIComponent(t)}`),o=l=>{clearTimeout(a),i.close(),r(l);},a=setTimeout(()=>o({status:"timed_out"}),18e5);n?.addEventListener("abort",()=>o({status:"aborted"})),i.onmessage=l=>{try{o(JSON.parse(l.data));}catch{o({status:"error"});}},i.onerror=()=>{i.readyState===EventSource.CLOSED&&o({status:"error"});};})}async function ta(e,t){let n=await fetch(`${e}/api/chat/end_user/plans`,{headers:Zo(t)});if(!n.ok)throw new Error(await An(n));return (await n.json()).plans}async function na(e,t){let n=await fetch(`${e}/api/chat/end_user/me`,{headers:{Authorization:`Bearer ${t}`}});if(!n.ok)throw new Error(await An(n));return await n.json()}async function ra(e,t,n,r,i){let o=await fetch(`${e}/api/chat/end_user/checkout`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({plan_id:n,success_url:r,cancel_url:i})});if(!o.ok)throw new Error(await An(o));let a=await o.json();return {checkoutUrl:a.checkout_url,pendingId:a.pending_id}}var pu={signIn:"Sign in",account:"Account",limitReached:"You've reached the free limit. Sign in to use your own token budget.",balanceUsedUp:"Your token budget is used up.",emailIntro:"Enter your email and we'll send you a login link, so you can use your own token budget.",emailPlaceholder:"you@example.com",invalidEmail:"Enter a valid email address.",sendLink:"Send login link",resendWait:"Wait {seconds}s to resend",checkEmail:"Check your email",linkSent:"We sent a login link to {email}. Open it to continue - you can leave this open.",linkExpired:"That link expired before it was opened. You can send a new one below.",loginFailed:"Something went wrong confirming your login. Please try again.",signedInAs:"Signed in as {email}",loadingBalance:"Loading your balance...",tokensLeft:"{tokens} tokens left",plan:"Plan: {plan}",renews:"Renews {date}",noBalance:"You have no tokens left. The free limit applies until your budget is topped up.",buyMore:"Buy more",buy:"Buy",redirecting:"Redirecting...",perPeriod:"{price} / period",planTokens:"{tokens} tokens",differentEmail:"Use a different email",signOut:"Sign out",back:"Back",close:"Close"};function ia(e){return {...pu,...e}}function De(e,t){return e.replace(/\{(\w+)\}/g,(n,r)=>r in t?String(t[r]):n)}var fu=0;function y(e,t,n,r,i,o){t||(t={});var a,l,s=t;if("ref"in s)for(l in s={},t)l=="ref"?a=t[l]:s[l]=t[l];var c={type:e,props:s,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--fu,__i:-1,__u:0,__source:i,__self:o};if(typeof e=="function"&&(a=e.defaultProps))for(l in a)s[l]===void 0&&(s[l]=a[l]);return B.vnode&&B.vnode(c),c}var du=60*1e3;function oa(e,t,n){try{return new Intl.NumberFormat(n,{style:"currency",currency:t.toUpperCase()}).format(e/100)}catch{return `${(e/100).toFixed(2)} ${t.toUpperCase()}`}}function mu(e,t){return new Date(e*1e3).toLocaleDateString(t,{year:"numeric",month:"short",day:"numeric"})}function Ir(e){return e instanceof Error?e.message:String(e)}var aa=({open:e,onClose:t,darkMode:n,baseUrl:r,labels:i,locale:o,endUserAuth:a,login:l,onSignOut:s,savePendingCheckout:c,initialEmail:p})=>{let[u,f]=de("email"),[d,m]=de(""),[v,w]=de(null),[b,S]=de(0),[z,T]=de(null),[P,x]=de([]),[U,q]=de(null),[$,k]=de(Date.now()),Z=a?.token;if(Ee(()=>{if(!e)return;if(w(null),!a||!Z){m(p??""),f(J=>J==="waiting"?J:"email");return}let h=false;return m(a.email),f("status"),T(null),na(r,Z).then(J=>!h&&T(J)).catch(J=>!h&&w(Ir(J))),ta(r,{token:Z,type:"bearer"}).then(J=>!h&&x(J)).catch(()=>!h&&x([])),()=>{h=true;}},[e,Z]),Ee(()=>{if(b<=Date.now())return;let h=setInterval(()=>k(Date.now()),1e3);return ()=>clearInterval(h)},[b]),!e)return null;let G=Math.max(0,Math.ceil((b-$)/1e3)),M=async()=>{let h=d.trim();if(!h||!h.includes("@")){w(i.invalidEmail);return}w(null);try{let J=await l(h,()=>{k(Date.now()),S(Date.now()+du),f("waiting");});J==="verified"?f("status"):J==="timed_out"?(w(i.linkExpired),f("email")):J!=="aborted"&&(w(i.loginFailed),f("email"));}catch(J){w(Ir(J)),f("email");}},j=async h=>{if(a){w(null),q(h.id);try{let J=window.location.href,{checkoutUrl:ze,pendingId:g}=await ra(r,a.token,h.id,J,J);c({pendingId:g,planId:h.id}),window.location.href=ze;}catch(J){w(Ir(J)),q(null);}}},O=n?"cvz-text-gray-100":"cvz-text-gray-800",X=n?"cvz-text-gray-400":"cvz-text-gray-500",re=n?"cvz-bg-gray-800":"cvz-bg-white",ge=n?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100":"cvz-bg-white cvz-border-gray-300 cvz-text-gray-800",ve="cvz-bg-blue-600 hover:cvz-bg-blue-700 cvz-text-white disabled:cvz-opacity-50 disabled:cvz-cursor-not-allowed";return y("div",{className:"cvz-absolute cvz-inset-0 cvz-z-20 cvz-flex cvz-flex-col",children:y("div",{className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-5 cvz-flex cvz-flex-col cvz-gap-4 ${re}`,children:[y("div",{className:"cvz-flex cvz-justify-between cvz-items-start",children:[y("h3",{className:`cvz-font-bold cvz-text-lg ${O}`,children:i.account}),y("button",{onClick:t,className:`cvz-p-1 cvz-rounded-md ${n?"cvz-text-gray-400 hover:cvz-text-white":"cvz-text-gray-400 hover:cvz-text-gray-700"}`,title:i.close,children:"\u2715"})]}),v&&y("p",{className:"cvz-text-sm cvz-text-red-500",children:v}),u==="email"&&y("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[y("p",{className:`cvz-text-sm ${X}`,children:i.emailIntro}),y("input",{type:"email",value:d,onInput:h=>m(h.target.value),placeholder:i.emailPlaceholder,className:`cvz-border cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm ${ge}`,onKeyDown:h=>{h.key==="Enter"&&M();}}),y("button",{onClick:M,disabled:G>0,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${ve}`,children:G>0?De(i.resendWait,{seconds:G}):i.sendLink})]}),u==="waiting"&&y("div",{className:"cvz-flex cvz-flex-col cvz-gap-2 cvz-items-center cvz-py-6 cvz-text-center",children:[y("p",{className:`cvz-text-sm ${O}`,children:i.checkEmail}),y("p",{className:`cvz-text-xs ${X}`,children:De(i.linkSent,{email:d.trim()})}),y("button",{onClick:()=>f("email"),className:`cvz-text-xs cvz-underline ${X}`,children:i.back})]}),u==="status"&&y("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[y("p",{className:`cvz-text-sm ${O}`,children:De(i.signedInAs,{email:a?.email??""})}),z?y("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-text-sm cvz-flex cvz-flex-col cvz-gap-1 ${n?"cvz-border-gray-600":"cvz-border-gray-200"} ${O}`,children:[y("span",{children:De(i.tokensLeft,{tokens:Math.floor(z.total_vtokens_remaining).toLocaleString(o)})}),z.plan_name&&y("span",{className:X,children:De(i.plan,{plan:z.plan_name})}),z.current_period_end&&y("span",{className:X,children:De(i.renews,{date:mu(z.current_period_end,o)})}),z.total_vtokens_remaining<=0&&y("span",{className:X,children:i.noBalance})]}):!v&&y("p",{className:`cvz-text-sm ${X}`,children:i.loadingBalance}),P.length>0&&y("button",{onClick:()=>f("plans"),className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${ve}`,children:i.buyMore}),y("button",{onClick:()=>{f("email"),w(null);},className:`cvz-text-xs cvz-underline cvz-self-start ${X}`,children:i.differentEmail}),y("button",{onClick:()=>{s(),t();},className:`cvz-text-xs cvz-underline cvz-self-start ${X}`,children:i.signOut})]}),u==="plans"&&y("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[P.map(h=>y("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-flex cvz-justify-between cvz-items-center ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[y("div",{children:[y("p",{className:`cvz-text-sm cvz-font-medium ${O}`,children:h.name}),y("p",{className:`cvz-text-xs ${X}`,children:[h.kind==="subscription"?De(i.perPeriod,{price:oa(h.price_cents,h.currency,o)}):oa(h.price_cents,h.currency,o)," \xB7 ",De(i.planTokens,{tokens:h.included_vtokens.toLocaleString(o)})]})]}),y("button",{onClick:()=>j(h),disabled:U===h.id,className:`cvz-rounded-lg cvz-px-3 cvz-py-1.5 cvz-text-sm cvz-font-medium ${ve}`,children:U===h.id?i.redirecting:i.buy})]},h.id)),a&&y("button",{onClick:()=>f("status"),className:`cvz-text-xs cvz-underline cvz-self-start ${X}`,children:i.back})]})]})})};var hu="calc(100vw - 2rem)",gu="calc(100dvh - 8rem)",la=e=>{if(!e?.position)return {bottom:"1rem",right:"1rem"};if(typeof e.position=="string")switch(e.position){case "bottom-right":return {bottom:"1rem",right:"1rem"};case "bottom-left":return {bottom:"1rem",left:"1rem"};case "top-right":return {top:"1rem",right:"1rem"};case "top-left":return {top:"1rem",left:"1rem"};default:return {bottom:"1rem",right:"1rem"}}else {let t={};return e.position.bottom&&(t.bottom=e.position.bottom),e.position.top&&(t.top=e.position.top),e.position.left&&(t.left=e.position.left),e.position.right&&(t.right=e.position.right),t}},sa=e=>{let t={maxWidth:hu,maxHeight:gu};if(!e?.dialogSize)return {width:"350px",height:"500px",...t};if(typeof e.dialogSize=="string")switch(e.dialogSize){case "small":return {width:"300px",height:"400px",...t};case "medium":return {width:"350px",height:"500px",...t};case "large":return {width:"400px",height:"600px",...t};default:return {width:"350px",height:"500px",...t}}else return {width:`${Math.max(250,e.dialogSize.width)}px`,height:`${Math.max(300,e.dialogSize.height)}px`,...t}},ca=e=>e?.frameColor||"#E5E7EB",ua=(e,t)=>{let n=e?.buttonColor;return t?{backgroundColor:n?.open||"#1F2937"}:{backgroundColor:n?.normal||"#2563EB","--hover-color":n?.hover||"#1D4ED8"}};function pa(e,t){let n={};return (e[e.length-1]===""?[...e,""]:e).join((n.padRight?" ":"")+","+(n.padLeft===false?"":" ")).trim()}var vu=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,yu=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,bu={};function In(e,t){return ((bu).jsx?yu:vu).test(e)}var xu=/[ \t\n\f\r]/g;function Tr(e){return typeof e=="object"?e.type==="text"?fa(e.value):false:fa(e)}function fa(e){return e.replace(xu,"")===""}var Ye=class{constructor(t,n,r){this.normal=n,this.property=t,r&&(this.space=r);}};Ye.prototype.normal={};Ye.prototype.property={};Ye.prototype.space=void 0;function Lr(e,t){let n={},r={};for(let i of e)Object.assign(n,i.property),Object.assign(r,i.normal);return new Ye(n,r,t)}function Gt(e){return e.toLowerCase()}var me=class{constructor(t,n){this.attribute=n,this.property=t;}};me.prototype.attribute="";me.prototype.booleanish=false;me.prototype.boolean=false;me.prototype.commaOrSpaceSeparated=false;me.prototype.commaSeparated=false;me.prototype.defined=false;me.prototype.mustUseProperty=false;me.prototype.number=false;me.prototype.overloadedBoolean=false;me.prototype.property="";me.prototype.spaceSeparated=false;me.prototype.space=void 0;var Xt={};xo(Xt,{boolean:()=>H,booleanish:()=>ae,commaOrSpaceSeparated:()=>Se,commaSeparated:()=>Ge,number:()=>E,overloadedBoolean:()=>Tn,spaceSeparated:()=>te});var wu=0,H=ft(),ae=ft(),Tn=ft(),E=ft(),te=ft(),Ge=ft(),Se=ft();function ft(){return 2**++wu}var Pr=Object.keys(Xt),dt=class extends me{constructor(t,n,r,i){let o=-1;if(super(t,n),da(this,"space",i),typeof r=="number")for(;++o<Pr.length;){let a=Pr[o];da(this,Pr[o],(r&Xt[a])===Xt[a]);}}};dt.prototype.defined=true;function da(e,t,n){n&&(e[t]=n);}function Le(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let o=new dt(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(o.mustUseProperty=true),t[r]=o,n[Gt(r)]=r,n[Gt(o.attribute)]=r;}return new Ye(t,n,e.space)}var Mr=Le({properties:{ariaActiveDescendant:null,ariaAtomic:ae,ariaAutoComplete:null,ariaBusy:ae,ariaChecked:ae,ariaColCount:E,ariaColIndex:E,ariaColSpan:E,ariaControls:te,ariaCurrent:null,ariaDescribedBy:te,ariaDetails:null,ariaDisabled:ae,ariaDropEffect:te,ariaErrorMessage:null,ariaExpanded:ae,ariaFlowTo:te,ariaGrabbed:ae,ariaHasPopup:null,ariaHidden:ae,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:te,ariaLevel:E,ariaLive:null,ariaModal:ae,ariaMultiLine:ae,ariaMultiSelectable:ae,ariaOrientation:null,ariaOwns:te,ariaPlaceholder:null,ariaPosInSet:E,ariaPressed:ae,ariaReadOnly:ae,ariaRelevant:null,ariaRequired:ae,ariaRoleDescription:te,ariaRowCount:E,ariaRowIndex:E,ariaRowSpan:E,ariaSelected:ae,ariaSetSize:E,ariaSort:null,ariaValueMax:E,ariaValueMin:E,ariaValueNow:E,ariaValueText:null,role:null},transform(e,t){return t==="role"?t:"aria-"+t.slice(4).toLowerCase()}});function Ln(e,t){return t in e?e[t]:t}function Pn(e,t){return Ln(e,t.toLowerCase())}var ma=Le({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:Ge,acceptCharset:te,accessKey:te,action:null,allow:null,allowFullScreen:H,allowPaymentRequest:H,allowUserMedia:H,alpha:H,alt:null,as:null,async:H,autoCapitalize:null,autoComplete:te,autoFocus:H,autoPlay:H,blocking:te,capture:null,charSet:null,checked:H,cite:null,className:te,closedBy:null,colorSpace:null,cols:E,colSpan:E,command:null,commandFor:null,content:null,contentEditable:ae,controls:H,controlsList:te,coords:E|Ge,crossOrigin:null,data:null,dateTime:null,decoding:null,default:H,defer:H,dir:null,dirName:null,disabled:H,download:Tn,draggable:ae,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:H,formTarget:null,headers:te,height:E,hidden:Tn,high:E,href:null,hrefLang:null,htmlFor:te,httpEquiv:te,id:null,imageSizes:null,imageSrcSet:null,inert:H,inputMode:null,integrity:null,is:null,isMap:H,itemId:null,itemProp:te,itemRef:te,itemScope:H,itemType:te,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:H,low:E,manifest:null,max:null,maxLength:E,media:null,method:null,min:null,minLength:E,multiple:H,muted:H,name:null,nonce:null,noModule:H,noValidate:H,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:H,optimum:E,pattern:null,ping:te,placeholder:null,playsInline:H,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:H,referrerPolicy:null,rel:te,required:H,reversed:H,rows:E,rowSpan:E,sandbox:te,scope:null,scoped:H,seamless:H,selected:H,shadowRootClonable:H,shadowRootCustomElementRegistry:H,shadowRootDelegatesFocus:H,shadowRootMode:null,shadowRootSerializable:H,shape:null,size:E,sizes:null,slot:null,span:E,spellCheck:ae,src:null,srcDoc:null,srcLang:null,srcSet:null,start:E,step:null,style:null,tabIndex:E,target:null,title:null,translate:null,type:null,typeMustMatch:H,useMap:null,value:ae,width:E,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:te,axis:null,background:null,bgColor:null,border:E,borderColor:null,bottomMargin:E,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:H,declare:H,event:null,face:null,frame:null,frameBorder:null,hSpace:E,leftMargin:E,link:null,longDesc:null,lowSrc:null,marginHeight:E,marginWidth:E,noResize:H,noHref:H,noShade:H,noWrap:H,object:null,profile:null,prompt:null,rev:null,rightMargin:E,rules:null,scheme:null,scrolling:ae,standby:null,summary:null,text:null,topMargin:E,valueType:null,version:null,vAlign:null,vLink:null,vSpace:E,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:H,disablePictureInPicture:H,disableRemotePlayback:H,exportParts:Ge,part:te,prefix:null,property:null,results:E,security:null,unselectable:null},space:"html",transform:Pn});var ha=Le({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:Se,accentHeight:E,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:E,amplitude:E,arabicForm:null,ascent:E,attributeName:null,attributeType:null,azimuth:E,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:E,by:null,calcMode:null,capHeight:E,className:te,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:E,diffuseConstant:E,direction:null,display:null,dur:null,divisor:E,dominantBaseline:null,download:H,dx:null,dy:null,edgeMode:null,editable:null,elevation:E,enableBackground:null,end:null,event:null,exponent:E,externalResourcesRequired:null,fill:null,fillOpacity:E,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Ge,g2:Ge,glyphName:Ge,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:E,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:E,horizOriginX:E,horizOriginY:E,id:null,ideographic:E,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:E,k:E,k1:E,k2:E,k3:E,k4:E,kernelMatrix:Se,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:E,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:E,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:E,overlineThickness:E,paintOrder:null,panose1:null,path:null,pathLength:E,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:te,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:E,pointsAtY:E,pointsAtZ:E,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:Se,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:Se,rev:Se,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:Se,requiredFeatures:Se,requiredFonts:Se,requiredFormats:Se,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:E,specularExponent:E,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:E,strikethroughThickness:E,string:null,stroke:null,strokeDashArray:Se,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:E,strokeOpacity:E,strokeWidth:null,style:null,surfaceScale:E,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:Se,tabIndex:E,tableValues:null,target:null,targetX:E,targetY:E,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:Se,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:E,underlineThickness:E,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:E,values:null,vAlphabetic:E,vMathematical:E,vectorEffect:null,vHanging:E,vIdeographic:E,version:null,vertAdvY:E,vertOriginX:E,vertOriginY:E,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:E,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Ln});var Nr=Le({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,t){return "xlink:"+t.slice(5).toLowerCase()}});var Rr=Le({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Pn});var Dr=Le({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,t){return "xml:"+t.slice(3).toLowerCase()}});var Or={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"};var ku=/[A-Z]/g,ga=/-[a-z]/g,_u=/^data[-\w.:]+$/i;function Fr(e,t){let n=Gt(t),r=t,i=me;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&_u.test(t)){if(t.charAt(4)==="-"){let o=t.slice(5).replace(ga,Su);r="data"+o.charAt(0).toUpperCase()+o.slice(1);}else {let o=t.slice(4);if(!ga.test(o)){let a=o.replace(ku,zu);a.charAt(0)!=="-"&&(a="-"+a),t="data"+a;}}i=dt;}return new i(r,t)}function zu(e){return "-"+e.toLowerCase()}function Su(e){return e.charAt(1).toUpperCase()}var va=Lr([Mr,ma,Nr,Rr,Dr],"html"),Mn=Lr([Mr,ha,Nr,Rr,Dr],"svg");function ya(e){return e.join(" ").trim()}var Ma=wo(Ia());var Rn=Ta("end"),At=Ta("start");function Ta(e){return t;function t(n){let r=n&&n.position&&n.position[e]||{};if(typeof r.line=="number"&&r.line>0&&typeof r.column=="number"&&r.column>0)return {line:r.line,column:r.column,offset:typeof r.offset=="number"&&r.offset>-1?r.offset:void 0}}}function Vr(e){let t=At(e),n=Rn(e);if(t&&n)return {start:t,end:n}}function nt(e){return !e||typeof e!="object"?"":"position"in e||"type"in e?La(e.position):"start"in e||"end"in e?La(e):"line"in e||"column"in e?Hr(e):""}function Hr(e){return Pa(e&&e.line)+":"+Pa(e&&e.column)}function La(e){return Hr(e&&e.start)+"-"+Hr(e&&e.end)}function Pa(e){return e&&typeof e=="number"?e:1}var ce=class extends Error{constructor(t,n,r){super(),typeof n=="string"&&(r=n,n=void 0);let i="",o={},a=false;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof t=="string"?i=t:!o.cause&&t&&(a=true,i=t.message,o.cause=t),!o.ruleId&&!o.source&&typeof r=="string"){let s=r.indexOf(":");s===-1?o.ruleId=r:(o.source=r.slice(0,s),o.ruleId=r.slice(s+1));}if(!o.place&&o.ancestors&&o.ancestors){let s=o.ancestors[o.ancestors.length-1];s&&(o.place=s.position);}let l=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=i,this.line=l?l.line:void 0,this.name=nt(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=a&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0;}};ce.prototype.file="";ce.prototype.name="";ce.prototype.reason="";ce.prototype.message="";ce.prototype.stack="";ce.prototype.column=void 0;ce.prototype.line=void 0;ce.prototype.ancestors=void 0;ce.prototype.cause=void 0;ce.prototype.fatal=void 0;ce.prototype.place=void 0;ce.prototype.ruleId=void 0;ce.prototype.source=void 0;var jr={}.hasOwnProperty,Ju=new Map,Qu=/[A-Z]/g,Zu=new Set(["table","tbody","thead","tfoot","tr"]),ep=new Set(["td","th"]),Na="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function $r(e,t){if(!t||t.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");r=sp(n,t.jsxDEV);}else {if(typeof t.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof t.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");r=lp(n,t.jsx,t.jsxs);}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||"react",evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||false,passKeys:t.passKeys!==false,passNode:t.passNode||false,schema:t.space==="svg"?Mn:va,stylePropertyNameCase:t.stylePropertyNameCase||"dom",tableCellAlignToStyle:t.tableCellAlignToStyle!==false},o=Ra(i,e,void 0);return o&&typeof o!="string"?o:i.create(e,i.Fragment,{children:o||void 0},void 0)}function Ra(e,t,n){if(t.type==="element")return tp(e,t,n);if(t.type==="mdxFlowExpression"||t.type==="mdxTextExpression")return np(e,t);if(t.type==="mdxJsxFlowElement"||t.type==="mdxJsxTextElement")return ip(e,t,n);if(t.type==="mdxjsEsm")return rp(e,t);if(t.type==="root")return op(e,t,n);if(t.type==="text")return ap(e,t)}function tp(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()==="svg"&&r.space==="html"&&(i=Mn,e.schema=i),e.ancestors.push(t);let o=Oa(e,t.tagName,false),a=cp(e,t),l=qr(e,t);return Zu.has(t.tagName)&&(l=l.filter(function(s){return typeof s=="string"?!Tr(s):true})),Da(e,a,o,t),Wr(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function np(e,t){if(t.data&&t.data.estree&&e.evaluater){let r=t.data.estree.body[0];return r.type,e.evaluater.evaluateExpression(r.expression)}Qt(e,t.position);}function rp(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);Qt(e,t.position);}function ip(e,t,n){let r=e.schema,i=r;t.name==="svg"&&r.space==="html"&&(i=Mn,e.schema=i),e.ancestors.push(t);let o=t.name===null?e.Fragment:Oa(e,t.name,true),a=up(e,t),l=qr(e,t);return Da(e,a,o,t),Wr(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function op(e,t,n){let r={};return Wr(r,qr(e,t)),e.create(t,e.Fragment,r,n)}function ap(e,t){return t.value}function Da(e,t,n,r){typeof n!="string"&&n!==e.Fragment&&e.passNode&&(t.node=r);}function Wr(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n);}}function lp(e,t,n){return r;function r(i,o,a,l){let c=Array.isArray(a.children)?n:t;return l?c(o,a,l):c(o,a)}}function sp(e,t){return n;function n(r,i,o,a){let l=Array.isArray(o.children),s=At(r);return t(i,o,a,l,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function cp(e,t){let n={},r,i;for(i in t.properties)if(i!=="children"&&jr.call(t.properties,i)){let o=pp(e,i,t.properties[i]);if(o){let[a,l]=o;e.tableCellAlignToStyle&&a==="align"&&typeof l=="string"&&ep.has(t.tagName)?r=l:n[a]=l;}}if(r){let o=n.style||(n.style={});o[e.stylePropertyNameCase==="css"?"text-align":"textAlign"]=r;}return n}function up(e,t){let n={};for(let r of t.attributes)if(r.type==="mdxJsxExpressionAttribute")if(r.data&&r.data.estree&&e.evaluater){let o=r.data.estree.body[0];o.type;let a=o.expression;a.type;let l=a.properties[0];l.type,Object.assign(n,e.evaluater.evaluateExpression(l.argument));}else Qt(e,t.position);else {let i=r.name,o;if(r.value&&typeof r.value=="object")if(r.value.data&&r.value.data.estree&&e.evaluater){let l=r.value.data.estree.body[0];l.type,o=e.evaluater.evaluateExpression(l.expression);}else Qt(e,t.position);else o=r.value===null?true:r.value;n[i]=o;}return n}function qr(e,t){let n=[],r=-1,i=e.passKeys?new Map:Ju;for(;++r<t.children.length;){let o=t.children[r],a;if(e.passKeys){let s=o.type==="element"?o.tagName:o.type==="mdxJsxFlowElement"||o.type==="mdxJsxTextElement"?o.name:void 0;if(s){let c=i.get(s)||0;a=s+"-"+c,i.set(s,c+1);}}let l=Ra(e,o,a);l!==void 0&&n.push(l);}return n}function pp(e,t,n){let r=Fr(e.schema,t);if(!(n==null||typeof n=="number"&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?pa(n):ya(n)),r.property==="style"){let i=typeof n=="object"?n:fp(e,String(n));return e.stylePropertyNameCase==="css"&&(i=dp(i)),["style",i]}return [e.elementAttributeNameCase==="react"&&r.space?Or[r.property]||r.property:r.attribute,n]}}function fp(e,t){try{return (0,Ma.default)(t,{reactCompat:!0})}catch(n){if(e.ignoreInvalidStyle)return {};let r=n,i=new ce("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:r,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw i.file=e.filePath||void 0,i.url=Na+"#cannot-parse-style-attribute",i}}function Oa(e,t,n){let r;if(!n)r={type:"Literal",value:t};else if(t.includes(".")){let i=t.split("."),o=-1,a;for(;++o<i.length;){let l=In(i[o])?{type:"Identifier",name:i[o]}:{type:"Literal",value:i[o]};a=a?{type:"MemberExpression",object:a,property:l,computed:!!(o&&l.type==="Literal"),optional:false}:l;}r=a;}else r=In(t)&&!/^[a-z]/.test(t)?{type:"Identifier",name:t}:{type:"Literal",value:t};if(r.type==="Literal"){let i=r.value;return jr.call(e.components,i)?e.components[i]:i}if(e.evaluater)return e.evaluater.evaluateExpression(r);Qt(e);}function Qt(e,t){let n=new ce("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=e.filePath||void 0,n.url=Na+"#cannot-handle-mdx-estrees-without-createevaluater",n}function dp(e){let t={},n;for(n in e)jr.call(e,n)&&(t[mp(n)]=e[n]);return t}function mp(e){let t=e.replace(Qu,hp);return t.slice(0,3)==="ms-"&&(t="-"+t),t}function hp(e){return "-"+e.toLowerCase()}var Zt={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]};function yp(e,t){for(var n in t)e[n]=t[n];return e}function Fa(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return  true;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return  true;return  false}function Ka(e,t){var n=t(),r=de({t:{__:n,u:t}}),i=r[0].t,o=r[1];return Go(function(){i.__=n,i.u=t,Kr(i)&&o({t:i});},[e,n,t]),Ee(function(){return Kr(i)&&o({t:i}),e(function(){Kr(i)&&o({t:i});})},[e]),n}function Kr(e){try{return !((t=e.__)===(n=e.u())&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return  true}var t,n;}function Ua(e,t){this.props=e,this.context=t;}(Ua.prototype=new Ne).isPureReactComponent=true,Ua.prototype.shouldComponentUpdate=function(e,t){return Fa(this.props,e)||Fa(this.state,t)};var Ba=B.__b;B.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Ba&&Ba(e);};var bp=B.__e;B.__e=function(e,t,n,r){if(e.then){for(var i,o=t;o=o.__;)if((i=o.__c)&&i.__c)return t.__e==null&&(t.__e=n.__e,t.__k=n.__k||[]),i.__c(e,t)}bp(e,t,n,r);};var Va=B.unmount;function Ya(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c();}),e.__c.__H=null),(e=yp({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=true,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return Ya(r,t,n)})),e}function Ga(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return Ga(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=true,e.__c.__P=n)),e}function Yr(){this.__u=0,this.o=null,this.__b=null;}function Xa(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function Dn(){this.i=null,this.l=null;}B.unmount=function(e){var t=e.__c;t&&(t.__z=true),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),Va&&Va(e);},(Yr.prototype=new Ne).__c=function(e,t){var n=t.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var i=Xa(r.__v),o=false,a=function(){o||r.__z||(o=true,n.__R=null,i?i(s):s());};n.__R=a;var l=n.__P;n.__P=null;var s=function(){if(!--r.__u){if(r.state.__a){var c=r.state.__a;r.__v.__k[0]=Ga(c,c.__c.__P,c.__c.__O);}var p;for(r.setState({__a:r.__b=null});p=r.o.pop();)p.__P=l,p.forceUpdate();}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(a,a);},Yr.prototype.componentWillUnmount=function(){this.o=[];},Yr.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=Ya(this.__b,n,r.__O=r.__P);}this.__b=null;}var i=t.__a&&Be(ke,null,e.fallback);return i&&(i.__u&=-33),[Be(ke,null,t.__a?null:e.children),i]};var Ha=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2];}};(Dn.prototype=new Ne).__a=function(e){var t=this,n=Xa(t.__v),r=t.l.get(e);return r[0]++,function(i){var o=function(){t.props.revealOrder?(r.push(i),Ha(t,e,r)):i();};n?n(o):o();}},Dn.prototype.render=function(e){this.i=null,this.l=new Map;var t=Kt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},Dn.prototype.componentDidUpdate=Dn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){Ha(e,n,t);});};var xp=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,wp=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,kp=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,_p=/[A-Z0-9]/g,zp=typeof document<"u",Sp=function(e){return (typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Ne.prototype.isReactComponent=true,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Ne.prototype,e,{configurable:true,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:true,writable:true,value:t});}});});var ja=B.event;B.event=function(e){return ja&&(e=ja(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Cp={configurable:true,get:function(){return this.class}},$a=B.vnode;B.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,i={},o=r.indexOf("-")==-1;for(var a in n){var l=n[a];if(!(a==="value"&&"defaultValue"in n&&l==null||zp&&a==="children"&&r==="noscript"||a==="class"||a==="className")){var s=a.toLowerCase();a==="defaultValue"&&"value"in n&&n.value==null?a="value":a==="download"&&l===true?l="":s==="translate"&&l==="no"?l=false:s[0]==="o"&&s[1]==="n"?s==="ondoubleclick"?a="ondblclick":s!=="onchange"||r!=="input"&&r!=="textarea"||Sp(n.type)?s==="onfocus"?a="onfocusin":s==="onblur"?a="onfocusout":kp.test(a)&&(a=s):s=a="oninput":o&&wp.test(a)?a=a.replace(_p,"-$&").toLowerCase():l===null&&(l=void 0),s==="oninput"&&i[a=s]&&(a="oninputCapture"),i[a]=l;}}r=="select"&&(i.multiple&&Array.isArray(i.value)&&(i.value=Kt(n.children).forEach(function(c){c.props.selected=i.value.indexOf(c.props.value)!=-1;})),i.defaultValue!=null&&(i.value=Kt(n.children).forEach(function(c){c.props.selected=i.multiple?i.defaultValue.indexOf(c.props.value)!=-1:i.defaultValue==c.props.value;}))),n.class&&!n.className?(i.class=n.class,Object.defineProperty(i,"className",Cp)):n.className&&(i.class=i.className=n.className),t.props=i;})(e),e.$$typeof=xp,$a&&$a(e);};var Wa=B.__r;B.__r=function(e){Wa&&Wa(e),e.__c;};var qa=B.diffed;B.diffed=function(e){qa&&qa(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value);};var Ep={};function ht(e,t){let n=Ep,r=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:true,i=typeof n.includeHtml=="boolean"?n.includeHtml:true;return Za(e,r,i)}function Za(e,t,n){if(Ap(e)){if("value"in e)return e.type==="html"&&!n?"":e.value;if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return Qa(e.children,t,n)}return Array.isArray(e)?Qa(e,t,n):""}function Qa(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=Za(e[i],t,n);return r.join("")}function Ap(e){return !!(e&&typeof e=="object")}var el=document.createElement("i");function It(e){let t="&"+e+";";el.innerHTML=t;let n=el.textContent;return n.charCodeAt(n.length-1)===59&&e!=="semi"||n===t?false:n}function ue(e,t,n,r){let i=e.length,o=0,a;if(t<0?t=-t>i?0:i+t:t=t>i?i:t,n=n>0?n:0,r.length<1e4)a=Array.from(r),a.unshift(t,n),e.splice(...a);else for(n&&e.splice(t,n);o<r.length;)a=r.slice(o,o+1e4),a.unshift(t,0),e.splice(...a),o+=1e4,t+=1e4;}function _e(e,t){return e.length>0?(ue(e,e.length,0,t),e):t}var tl={}.hasOwnProperty;function On(e){let t={},n=-1;for(;++n<e.length;)Ip(t,e[n]);return t}function Ip(e,t){let n;for(n in t){let i=(tl.call(e,n)?e[n]:void 0)||(e[n]={}),o=t[n],a;if(o)for(a in o){tl.call(i,a)||(i[a]=[]);let l=o[a];Tp(i[a],Array.isArray(l)?l:l?[l]:[]);}}}function Tp(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add==="after"?e:r).push(t[n]);ue(e,0,0,r);}function Fn(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"\uFFFD":String.fromCodePoint(n)}function ye(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var fe=rt(/[A-Za-z]/),le=rt(/[\dA-Za-z]/),nl=rt(/[#-'*+\--9=?A-Z^-~]/);function gt(e){return e!==null&&(e<32||e===127)}var en=rt(/\d/),rl=rt(/[\dA-Fa-f]/),il=rt(/[!-/:-@[-`{-~]/);function I(e){return e!==null&&e<-2}function K(e){return e!==null&&(e<0||e===32)}function D(e){return e===-2||e===-1||e===32}var vt=rt(/\p{P}|\p{S}/u),Ve=rt(/\s/);function rt(e){return t;function t(n){return n!==null&&n>-1&&e.test(String.fromCharCode(n))}}function Pe(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let o=e.charCodeAt(n),a="";if(o===37&&le(e.charCodeAt(n+1))&&le(e.charCodeAt(n+2)))i=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(a=String.fromCharCode(o));else if(o>55295&&o<57344){let l=e.charCodeAt(n+1);o<56320&&l>56319&&l<57344?(a=String.fromCharCode(o,l),i=1):a="\uFFFD";}else a=String.fromCharCode(o);a&&(t.push(e.slice(r,n),encodeURIComponent(a)),r=n+i+1,a=""),i&&(n+=i,i=0);}return t.join("")+e.slice(r)}function R(e,t,n,r){let i=r?r-1:Number.POSITIVE_INFINITY,o=0;return a;function a(s){return D(s)?(e.enter(n),l(s)):t(s)}function l(s){return D(s)&&o++<i?(e.consume(s),l):(e.exit(n),t(s))}}var ol={tokenize:Lp};function Lp(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(l){if(l===null){e.consume(l);return}return e.enter("lineEnding"),e.consume(l),e.exit("lineEnding"),R(e,t,"linePrefix")}function i(l){return e.enter("paragraph"),o(l)}function o(l){let s=e.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=s),n=s,a(l)}function a(l){if(l===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(l);return}return I(l)?(e.consume(l),e.exit("chunkText"),o):(e.consume(l),a)}}var ll={tokenize:Pp},al={tokenize:Mp};function Pp(e){let t=this,n=[],r=0,i,o,a;return l;function l(z){if(r<n.length){let T=n[r];return t.containerState=T[1],e.attempt(T[0].continuation,s,c)(z)}return c(z)}function s(z){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&S();let T=t.events.length,P=T,x;for(;P--;)if(t.events[P][0]==="exit"&&t.events[P][1].type==="chunkFlow"){x=t.events[P][1].end;break}b(r);let U=T;for(;U<t.events.length;)t.events[U][1].end={...x},U++;return ue(t.events,P+1,0,t.events.slice(T)),t.events.length=U,c(z)}return l(z)}function c(z){if(r===n.length){if(!i)return f(z);if(i.currentConstruct&&i.currentConstruct.concrete)return m(z);t.interrupt=!!(i.currentConstruct&&!i._gfmTableDynamicInterruptHack);}return t.containerState={},e.check(al,p,u)(z)}function p(z){return i&&S(),b(r),f(z)}function u(z){return t.parser.lazy[t.now().line]=r!==n.length,a=t.now().offset,m(z)}function f(z){return t.containerState={},e.attempt(al,d,m)(z)}function d(z){return r++,n.push([t.currentConstruct,t.containerState]),f(z)}function m(z){if(z===null){i&&S(),b(0),e.consume(z);return}return i=i||t.parser.flow(t.now()),e.enter("chunkFlow",{_tokenizer:i,contentType:"flow",previous:o}),v(z)}function v(z){if(z===null){w(e.exit("chunkFlow"),true),b(0),e.consume(z);return}return I(z)?(e.consume(z),w(e.exit("chunkFlow")),r=0,t.interrupt=void 0,l):(e.consume(z),v)}function w(z,T){let P=t.sliceStream(z);if(T&&P.push(null),z.previous=o,o&&(o.next=z),o=z,i.defineSkip(z.start),i.write(P),t.parser.lazy[z.start.line]){let x=i.events.length;for(;x--;)if(i.events[x][1].start.offset<a&&(!i.events[x][1].end||i.events[x][1].end.offset>a))return;let U=t.events.length,q=U,$,k;for(;q--;)if(t.events[q][0]==="exit"&&t.events[q][1].type==="chunkFlow"){if($){k=t.events[q][1].end;break}$=true;}for(b(r),x=U;x<t.events.length;)t.events[x][1].end={...k},x++;ue(t.events,q+1,0,t.events.slice(U)),t.events.length=x;}}function b(z){let T=n.length;for(;T-- >z;){let P=n[T];t.containerState=P[1],P[0].exit.call(t,e);}n.length=z;}function S(){i.write([null]),o=void 0,i=void 0,t.containerState._closeFlow=void 0;}}function Mp(e,t,n){return R(e,e.attempt(this.parser.constructs.document,t,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function Xe(e){if(e===null||K(e)||Ve(e))return 1;if(vt(e))return 2}function it(e,t,n){let r=[],i=-1;for(;++i<e.length;){let o=e[i].resolveAll;o&&!r.includes(o)&&(t=o(t,n),r.push(o));}return t}var tn={name:"attention",resolveAll:Np,tokenize:Rp};function Np(e,t){let n=-1,r,i,o,a,l,s,c,p;for(;++n<e.length;)if(e[n][0]==="enter"&&e[n][1].type==="attentionSequence"&&e[n][1]._close){for(r=n;r--;)if(e[r][0]==="exit"&&e[r][1].type==="attentionSequence"&&e[r][1]._open&&t.sliceSerialize(e[r][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[r][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[r][1].end.offset-e[r][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;s=e[r][1].end.offset-e[r][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1;let u={...e[r][1].end},f={...e[n][1].start};sl(u,-s),sl(f,s),a={type:s>1?"strongSequence":"emphasisSequence",start:u,end:{...e[r][1].end}},l={type:s>1?"strongSequence":"emphasisSequence",start:{...e[n][1].start},end:f},o={type:s>1?"strongText":"emphasisText",start:{...e[r][1].end},end:{...e[n][1].start}},i={type:s>1?"strong":"emphasis",start:{...a.start},end:{...l.end}},e[r][1].end={...a.start},e[n][1].start={...l.end},c=[],e[r][1].end.offset-e[r][1].start.offset&&(c=_e(c,[["enter",e[r][1],t],["exit",e[r][1],t]])),c=_e(c,[["enter",i,t],["enter",a,t],["exit",a,t],["enter",o,t]]),c=_e(c,it(t.parser.constructs.insideSpan.null,e.slice(r+1,n),t)),c=_e(c,[["exit",o,t],["enter",l,t],["exit",l,t],["exit",i,t]]),e[n][1].end.offset-e[n][1].start.offset?(p=2,c=_e(c,[["enter",e[n][1],t],["exit",e[n][1],t]])):p=0,ue(e,r-1,n-r+3,c),n=r+c.length-p-2;break}}for(n=-1;++n<e.length;)e[n][1].type==="attentionSequence"&&(e[n][1].type="data");return e}function Rp(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=Xe(r),o;return a;function a(s){return o=s,e.enter("attentionSequence"),l(s)}function l(s){if(s===o)return e.consume(s),l;let c=e.exit("attentionSequence"),p=Xe(s),u=!p||p===2&&i||n.includes(s),f=!i||i===2&&p||n.includes(r);return c._open=!!(o===42?u:u&&(i||!f)),c._close=!!(o===42?f:f&&(p||!u)),t(s)}}function sl(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t;}var Gr={name:"autolink",tokenize:Dp};function Dp(e,t,n){let r=0;return i;function i(d){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(d),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),o}function o(d){return fe(d)?(e.consume(d),a):d===64?n(d):c(d)}function a(d){return d===43||d===45||d===46||le(d)?(r=1,l(d)):c(d)}function l(d){return d===58?(e.consume(d),r=0,s):(d===43||d===45||d===46||le(d))&&r++<32?(e.consume(d),l):(r=0,c(d))}function s(d){return d===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(d),e.exit("autolinkMarker"),e.exit("autolink"),t):d===null||d===32||d===60||gt(d)?n(d):(e.consume(d),s)}function c(d){return d===64?(e.consume(d),p):nl(d)?(e.consume(d),c):n(d)}function p(d){return le(d)?u(d):n(d)}function u(d){return d===46?(e.consume(d),r=0,p):d===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(d),e.exit("autolinkMarker"),e.exit("autolink"),t):f(d)}function f(d){if((d===45||le(d))&&r++<63){let m=d===45?f:u;return e.consume(d),m}return n(d)}}var He={partial:true,tokenize:Op};function Op(e,t,n){return r;function r(o){return D(o)?R(e,i,"linePrefix")(o):i(o)}function i(o){return o===null||I(o)?t(o):n(o)}}var Un={continuation:{tokenize:Up},exit:Bp,name:"blockQuote",tokenize:Fp};function Fp(e,t,n){let r=this;return i;function i(a){if(a===62){let l=r.containerState;return l.open||(e.enter("blockQuote",{_container:true}),l.open=true),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(a),e.exit("blockQuoteMarker"),o}return n(a)}function o(a){return D(a)?(e.enter("blockQuotePrefixWhitespace"),e.consume(a),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(a))}}function Up(e,t,n){let r=this;return i;function i(a){return D(a)?R(e,o,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(a):o(a)}function o(a){return e.attempt(Un,t,n)(a)}}function Bp(e){e.exit("blockQuote");}var Bn={name:"characterEscape",tokenize:Vp};function Vp(e,t,n){return r;function r(o){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(o),e.exit("escapeMarker"),i}function i(o){return il(o)?(e.enter("characterEscapeValue"),e.consume(o),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):n(o)}}var Vn={name:"characterReference",tokenize:Hp};function Hp(e,t,n){let r=this,i=0,o,a;return l;function l(u){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(u),e.exit("characterReferenceMarker"),s}function s(u){return u===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(u),e.exit("characterReferenceMarkerNumeric"),c):(e.enter("characterReferenceValue"),o=31,a=le,p(u))}function c(u){return u===88||u===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(u),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),o=6,a=rl,p):(e.enter("characterReferenceValue"),o=7,a=en,p(u))}function p(u){if(u===59&&i){let f=e.exit("characterReferenceValue");return a===le&&!It(r.sliceSerialize(f))?n(u):(e.enter("characterReferenceMarker"),e.consume(u),e.exit("characterReferenceMarker"),e.exit("characterReference"),t)}return a(u)&&i++<o?(e.consume(u),p):n(u)}}var cl={partial:true,tokenize:$p},Hn={concrete:true,name:"codeFenced",tokenize:jp};function jp(e,t,n){let r=this,i={partial:true,tokenize:P},o=0,a=0,l;return s;function s(x){return c(x)}function c(x){let U=r.events[r.events.length-1];return o=U&&U[1].type==="linePrefix"?U[2].sliceSerialize(U[1],true).length:0,l=x,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),p(x)}function p(x){return x===l?(a++,e.consume(x),p):a<3?n(x):(e.exit("codeFencedFenceSequence"),D(x)?R(e,u,"whitespace")(x):u(x))}function u(x){return x===null||I(x)?(e.exit("codeFencedFence"),r.interrupt?t(x):e.check(cl,v,T)(x)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),f(x))}function f(x){return x===null||I(x)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),u(x)):D(x)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),R(e,d,"whitespace")(x)):x===96&&x===l?n(x):(e.consume(x),f)}function d(x){return x===null||I(x)?u(x):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),m(x))}function m(x){return x===null||I(x)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),u(x)):x===96&&x===l?n(x):(e.consume(x),m)}function v(x){return e.attempt(i,T,w)(x)}function w(x){return e.enter("lineEnding"),e.consume(x),e.exit("lineEnding"),b}function b(x){return o>0&&D(x)?R(e,S,"linePrefix",o+1)(x):S(x)}function S(x){return x===null||I(x)?e.check(cl,v,T)(x):(e.enter("codeFlowValue"),z(x))}function z(x){return x===null||I(x)?(e.exit("codeFlowValue"),S(x)):(e.consume(x),z)}function T(x){return e.exit("codeFenced"),t(x)}function P(x,U,q){let $=0;return k;function k(O){return x.enter("lineEnding"),x.consume(O),x.exit("lineEnding"),Z}function Z(O){return x.enter("codeFencedFence"),D(O)?R(x,G,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(O):G(O)}function G(O){return O===l?(x.enter("codeFencedFenceSequence"),M(O)):q(O)}function M(O){return O===l?($++,x.consume(O),M):$>=a?(x.exit("codeFencedFenceSequence"),D(O)?R(x,j,"whitespace")(O):j(O)):q(O)}function j(O){return O===null||I(O)?(x.exit("codeFencedFence"),U(O)):q(O)}}}function $p(e,t,n){let r=this;return i;function i(a){return a===null?n(a):(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}var nn={name:"codeIndented",tokenize:qp},Wp={partial:true,tokenize:Kp};function qp(e,t,n){let r=this;return i;function i(c){return e.enter("codeIndented"),R(e,o,"linePrefix",5)(c)}function o(c){let p=r.events[r.events.length-1];return p&&p[1].type==="linePrefix"&&p[2].sliceSerialize(p[1],true).length>=4?a(c):n(c)}function a(c){return c===null?s(c):I(c)?e.attempt(Wp,a,s)(c):(e.enter("codeFlowValue"),l(c))}function l(c){return c===null||I(c)?(e.exit("codeFlowValue"),a(c)):(e.consume(c),l)}function s(c){return e.exit("codeIndented"),t(c)}}function Kp(e,t,n){let r=this;return i;function i(a){return r.parser.lazy[r.now().line]?n(a):I(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),i):R(e,o,"linePrefix",5)(a)}function o(a){let l=r.events[r.events.length-1];return l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):I(a)?i(a):n(a)}}var Xr={name:"codeText",previous:Gp,resolve:Yp,tokenize:Xp};function Yp(e){let t=e.length-4,n=3,r,i;if((e[n][1].type==="lineEnding"||e[n][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(r=n;++r<t;)if(e[r][1].type==="codeTextData"){e[n][1].type="codeTextPadding",e[t][1].type="codeTextPadding",n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!=="lineEnding"&&(i=r):(r===t||e[r][1].type==="lineEnding")&&(e[i][1].type="codeTextData",r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function Gp(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function Xp(e,t,n){let i=0,o,a;return l;function l(f){return e.enter("codeText"),e.enter("codeTextSequence"),s(f)}function s(f){return f===96?(e.consume(f),i++,s):(e.exit("codeTextSequence"),c(f))}function c(f){return f===null?n(f):f===32?(e.enter("space"),e.consume(f),e.exit("space"),c):f===96?(a=e.enter("codeTextSequence"),o=0,u(f)):I(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),c):(e.enter("codeTextData"),p(f))}function p(f){return f===null||f===32||f===96||I(f)?(e.exit("codeTextData"),c(f)):(e.consume(f),p)}function u(f){return f===96?(e.consume(f),o++,u):o===i?(e.exit("codeTextSequence"),e.exit("codeText"),t(f)):(a.type="codeTextData",p(f))}}var jn=class{constructor(t){this.left=t?[...t]:[],this.right=[];}get(t){if(t<0||t>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+t+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return t<this.left.length?this.left[t]:this.right[this.right.length-t+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(t,n){let r=n??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(t,r):t>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-t+this.left.length).reverse():this.left.slice(t).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(t,n,r){let i=n||0;this.setCursor(Math.trunc(t));let o=this.right.splice(this.right.length-i,Number.POSITIVE_INFINITY);return r&&rn(this.left,r),o.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(t){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(t);}pushMany(t){this.setCursor(Number.POSITIVE_INFINITY),rn(this.left,t);}unshift(t){this.setCursor(0),this.right.push(t);}unshiftMany(t){this.setCursor(0),rn(this.right,t.reverse());}setCursor(t){if(!(t===this.left.length||t>this.left.length&&this.right.length===0||t<0&&this.left.length===0))if(t<this.left.length){let n=this.left.splice(t,Number.POSITIVE_INFINITY);rn(this.right,n.reverse());}else {let n=this.right.splice(this.left.length+this.right.length-t,Number.POSITIVE_INFINITY);rn(this.left,n.reverse());}}};function rn(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4;}function $n(e){let t={},n=-1,r,i,o,a,l,s,c,p=new jn(e);for(;++n<p.length;){for(;n in t;)n=t[n];if(r=p.get(n),n&&r[1].type==="chunkFlow"&&p.get(n-1)[1].type==="listItemPrefix"&&(s=r[1]._tokenizer.events,o=0,o<s.length&&s[o][1].type==="lineEndingBlank"&&(o+=2),o<s.length&&s[o][1].type==="content"))for(;++o<s.length&&s[o][1].type!=="content";)s[o][1].type==="chunkText"&&(s[o][1]._isInFirstContentOfListItem=true,o++);if(r[0]==="enter")r[1].contentType&&(Object.assign(t,Jp(p,n)),n=t[n],c=true);else if(r[1]._container){for(o=n,i=void 0;o--;)if(a=p.get(o),a[1].type==="lineEnding"||a[1].type==="lineEndingBlank")a[0]==="enter"&&(i&&(p.get(i)[1].type="lineEndingBlank"),a[1].type="lineEnding",i=o);else if(!(a[1].type==="linePrefix"||a[1].type==="listItemIndent"))break;i&&(r[1].end={...p.get(i)[1].start},l=p.slice(i,n),l.unshift(r),p.splice(i,n-i+1,l));}}return ue(e,0,Number.POSITIVE_INFINITY,p.slice(0)),!c}function Jp(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,o=[],a=n._tokenizer;a||(a=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(a._contentTypeTextTrailing=true));let l=a.events,s=[],c={},p,u,f=-1,d=n,m=0,v=0,w=[v];for(;d;){for(;e.get(++i)[1]!==d;);o.push(i),d._tokenizer||(p=r.sliceStream(d),d.next||p.push(null),u&&a.defineSkip(d.start),d._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=true),a.write(p),d._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=void 0)),u=d,d=d.next;}for(d=n;++f<l.length;)l[f][0]==="exit"&&l[f-1][0]==="enter"&&l[f][1].type===l[f-1][1].type&&l[f][1].start.line!==l[f][1].end.line&&(v=f+1,w.push(v),d._tokenizer=void 0,d.previous=void 0,d=d.next);for(a.events=[],d?(d._tokenizer=void 0,d.previous=void 0):w.pop(),f=w.length;f--;){let b=l.slice(w[f],w[f+1]),S=o.pop();s.push([S,S+b.length-1]),e.splice(S,2,b);}for(s.reverse(),f=-1;++f<s.length;)c[m+s[f][0]]=m+s[f][1],m+=s[f][1]-s[f][0]-1;return c}var Jr={resolve:Zp,tokenize:ef},Qp={partial:true,tokenize:tf};function Zp(e){return $n(e),e}function ef(e,t){let n;return r;function r(l){return e.enter("content"),n=e.enter("chunkContent",{contentType:"content"}),i(l)}function i(l){return l===null?o(l):I(l)?e.check(Qp,a,o)(l):(e.consume(l),i)}function o(l){return e.exit("chunkContent"),e.exit("content"),t(l)}function a(l){return e.consume(l),e.exit("chunkContent"),n.next=e.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,i}}function tf(e,t,n){let r=this;return i;function i(a){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),R(e,o,"linePrefix")}function o(a){if(a===null||I(a))return n(a);let l=r.events[r.events.length-1];return !r.parser.constructs.disable.null.includes("codeIndented")&&l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):e.interrupt(r.parser.constructs.flow,n,t)(a)}}function Wn(e,t,n,r,i,o,a,l,s){let c=s||Number.POSITIVE_INFINITY,p=0;return u;function u(b){return b===60?(e.enter(r),e.enter(i),e.enter(o),e.consume(b),e.exit(o),f):b===null||b===32||b===41||gt(b)?n(b):(e.enter(r),e.enter(a),e.enter(l),e.enter("chunkString",{contentType:"string"}),v(b))}function f(b){return b===62?(e.enter(o),e.consume(b),e.exit(o),e.exit(i),e.exit(r),t):(e.enter(l),e.enter("chunkString",{contentType:"string"}),d(b))}function d(b){return b===62?(e.exit("chunkString"),e.exit(l),f(b)):b===null||b===60||I(b)?n(b):(e.consume(b),b===92?m:d)}function m(b){return b===60||b===62||b===92?(e.consume(b),d):d(b)}function v(b){return !p&&(b===null||b===41||K(b))?(e.exit("chunkString"),e.exit(l),e.exit(a),e.exit(r),t(b)):p<c&&b===40?(e.consume(b),p++,v):b===41?(e.consume(b),p--,v):b===null||b===32||b===40||gt(b)?n(b):(e.consume(b),b===92?w:v)}function w(b){return b===40||b===41||b===92?(e.consume(b),v):v(b)}}function qn(e,t,n,r,i,o){let a=this,l=0,s;return c;function c(d){return e.enter(r),e.enter(i),e.consume(d),e.exit(i),e.enter(o),p}function p(d){return l>999||d===null||d===91||d===93&&!s||d===94&&!l&&"_hiddenFootnoteSupport"in a.parser.constructs?n(d):d===93?(e.exit(o),e.enter(i),e.consume(d),e.exit(i),e.exit(r),t):I(d)?(e.enter("lineEnding"),e.consume(d),e.exit("lineEnding"),p):(e.enter("chunkString",{contentType:"string"}),u(d))}function u(d){return d===null||d===91||d===93||I(d)||l++>999?(e.exit("chunkString"),p(d)):(e.consume(d),s||(s=!D(d)),d===92?f:u)}function f(d){return d===91||d===92||d===93?(e.consume(d),l++,u):u(d)}}function Kn(e,t,n,r,i,o){let a;return l;function l(f){return f===34||f===39||f===40?(e.enter(r),e.enter(i),e.consume(f),e.exit(i),a=f===40?41:f,s):n(f)}function s(f){return f===a?(e.enter(i),e.consume(f),e.exit(i),e.exit(r),t):(e.enter(o),c(f))}function c(f){return f===a?(e.exit(o),s(a)):f===null?n(f):I(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),R(e,c,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),p(f))}function p(f){return f===a||f===null||I(f)?(e.exit("chunkString"),c(f)):(e.consume(f),f===92?u:p)}function u(f){return f===a||f===92?(e.consume(f),p):p(f)}}function yt(e,t){let n;return r;function r(i){return I(i)?(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),n=true,r):D(i)?R(e,r,n?"linePrefix":"lineSuffix")(i):t(i)}}var Qr={name:"definition",tokenize:rf},nf={partial:true,tokenize:of};function rf(e,t,n){let r=this,i;return o;function o(d){return e.enter("definition"),a(d)}function a(d){return qn.call(r,e,l,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(d)}function l(d){return i=ye(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),d===58?(e.enter("definitionMarker"),e.consume(d),e.exit("definitionMarker"),s):n(d)}function s(d){return K(d)?yt(e,c)(d):c(d)}function c(d){return Wn(e,p,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(d)}function p(d){return e.attempt(nf,u,u)(d)}function u(d){return D(d)?R(e,f,"whitespace")(d):f(d)}function f(d){return d===null||I(d)?(e.exit("definition"),r.parser.defined.push(i),t(d)):n(d)}}function of(e,t,n){return r;function r(l){return K(l)?yt(e,i)(l):n(l)}function i(l){return Kn(e,o,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(l)}function o(l){return D(l)?R(e,a,"whitespace")(l):a(l)}function a(l){return l===null||I(l)?t(l):n(l)}}var Zr={name:"hardBreakEscape",tokenize:af};function af(e,t,n){return r;function r(o){return e.enter("hardBreakEscape"),e.consume(o),i}function i(o){return I(o)?(e.exit("hardBreakEscape"),t(o)):n(o)}}var ei={name:"headingAtx",resolve:lf,tokenize:sf};function lf(e,t){let n=e.length-2,r=3,i,o;return e[r][1].type==="whitespace"&&(r+=2),n-2>r&&e[n][1].type==="whitespace"&&(n-=2),e[n][1].type==="atxHeadingSequence"&&(r===n-1||n-4>r&&e[n-2][1].type==="whitespace")&&(n-=r+1===n?2:4),n>r&&(i={type:"atxHeadingText",start:e[r][1].start,end:e[n][1].end},o={type:"chunkText",start:e[r][1].start,end:e[n][1].end,contentType:"text"},ue(e,r,n-r+1,[["enter",i,t],["enter",o,t],["exit",o,t],["exit",i,t]])),e}function sf(e,t,n){let r=0;return i;function i(p){return e.enter("atxHeading"),o(p)}function o(p){return e.enter("atxHeadingSequence"),a(p)}function a(p){return p===35&&r++<6?(e.consume(p),a):p===null||K(p)?(e.exit("atxHeadingSequence"),l(p)):n(p)}function l(p){return p===35?(e.enter("atxHeadingSequence"),s(p)):p===null||I(p)?(e.exit("atxHeading"),t(p)):D(p)?R(e,l,"whitespace")(p):(e.enter("atxHeadingText"),c(p))}function s(p){return p===35?(e.consume(p),s):(e.exit("atxHeadingSequence"),l(p))}function c(p){return p===null||p===35||K(p)?(e.exit("atxHeadingText"),l(p)):(e.consume(p),c)}}var ul=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],ti=["pre","script","style","textarea"];var ni={concrete:true,name:"htmlFlow",resolveTo:pf,tokenize:ff},cf={partial:true,tokenize:mf},uf={partial:true,tokenize:df};function pf(e){let t=e.length;for(;t--&&!(e[t][0]==="enter"&&e[t][1].type==="htmlFlow"););return t>1&&e[t-2][1].type==="linePrefix"&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function ff(e,t,n){let r=this,i,o,a,l,s;return c;function c(g){return p(g)}function p(g){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(g),u}function u(g){return g===33?(e.consume(g),f):g===47?(e.consume(g),o=true,v):g===63?(e.consume(g),i=3,r.interrupt?t:h):fe(g)?(e.consume(g),a=String.fromCharCode(g),w):n(g)}function f(g){return g===45?(e.consume(g),i=2,d):g===91?(e.consume(g),i=5,l=0,m):fe(g)?(e.consume(g),i=4,r.interrupt?t:h):n(g)}function d(g){return g===45?(e.consume(g),r.interrupt?t:h):n(g)}function m(g){let xe="CDATA[";return g===xe.charCodeAt(l++)?(e.consume(g),l===xe.length?r.interrupt?t:G:m):n(g)}function v(g){return fe(g)?(e.consume(g),a=String.fromCharCode(g),w):n(g)}function w(g){if(g===null||g===47||g===62||K(g)){let xe=g===47,$e=a.toLowerCase();return !xe&&!o&&ti.includes($e)?(i=1,r.interrupt?t(g):G(g)):ul.includes(a.toLowerCase())?(i=6,xe?(e.consume(g),b):r.interrupt?t(g):G(g)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(g):o?S(g):z(g))}return g===45||le(g)?(e.consume(g),a+=String.fromCharCode(g),w):n(g)}function b(g){return g===62?(e.consume(g),r.interrupt?t:G):n(g)}function S(g){return D(g)?(e.consume(g),S):k(g)}function z(g){return g===47?(e.consume(g),k):g===58||g===95||fe(g)?(e.consume(g),T):D(g)?(e.consume(g),z):k(g)}function T(g){return g===45||g===46||g===58||g===95||le(g)?(e.consume(g),T):P(g)}function P(g){return g===61?(e.consume(g),x):D(g)?(e.consume(g),P):z(g)}function x(g){return g===null||g===60||g===61||g===62||g===96?n(g):g===34||g===39?(e.consume(g),s=g,U):D(g)?(e.consume(g),x):q(g)}function U(g){return g===s?(e.consume(g),s=null,$):g===null||I(g)?n(g):(e.consume(g),U)}function q(g){return g===null||g===34||g===39||g===47||g===60||g===61||g===62||g===96||K(g)?P(g):(e.consume(g),q)}function $(g){return g===47||g===62||D(g)?z(g):n(g)}function k(g){return g===62?(e.consume(g),Z):n(g)}function Z(g){return g===null||I(g)?G(g):D(g)?(e.consume(g),Z):n(g)}function G(g){return g===45&&i===2?(e.consume(g),X):g===60&&i===1?(e.consume(g),re):g===62&&i===4?(e.consume(g),J):g===63&&i===3?(e.consume(g),h):g===93&&i===5?(e.consume(g),ve):I(g)&&(i===6||i===7)?(e.exit("htmlFlowData"),e.check(cf,ze,M)(g)):g===null||I(g)?(e.exit("htmlFlowData"),M(g)):(e.consume(g),G)}function M(g){return e.check(uf,j,ze)(g)}function j(g){return e.enter("lineEnding"),e.consume(g),e.exit("lineEnding"),O}function O(g){return g===null||I(g)?M(g):(e.enter("htmlFlowData"),G(g))}function X(g){return g===45?(e.consume(g),h):G(g)}function re(g){return g===47?(e.consume(g),a="",ge):G(g)}function ge(g){if(g===62){let xe=a.toLowerCase();return ti.includes(xe)?(e.consume(g),J):G(g)}return fe(g)&&a.length<8?(e.consume(g),a+=String.fromCharCode(g),ge):G(g)}function ve(g){return g===93?(e.consume(g),h):G(g)}function h(g){return g===62?(e.consume(g),J):g===45&&i===2?(e.consume(g),h):G(g)}function J(g){return g===null||I(g)?(e.exit("htmlFlowData"),ze(g)):(e.consume(g),J)}function ze(g){return e.exit("htmlFlow"),t(g)}}function df(e,t,n){let r=this;return i;function i(a){return I(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o):n(a)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}function mf(e,t,n){return r;function r(i){return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),e.attempt(He,t,n)}}var ri={name:"htmlText",tokenize:hf};function hf(e,t,n){let r=this,i,o,a;return l;function l(h){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(h),s}function s(h){return h===33?(e.consume(h),c):h===47?(e.consume(h),P):h===63?(e.consume(h),z):fe(h)?(e.consume(h),q):n(h)}function c(h){return h===45?(e.consume(h),p):h===91?(e.consume(h),o=0,m):fe(h)?(e.consume(h),S):n(h)}function p(h){return h===45?(e.consume(h),d):n(h)}function u(h){return h===null?n(h):h===45?(e.consume(h),f):I(h)?(a=u,re(h)):(e.consume(h),u)}function f(h){return h===45?(e.consume(h),d):u(h)}function d(h){return h===62?X(h):h===45?f(h):u(h)}function m(h){let J="CDATA[";return h===J.charCodeAt(o++)?(e.consume(h),o===J.length?v:m):n(h)}function v(h){return h===null?n(h):h===93?(e.consume(h),w):I(h)?(a=v,re(h)):(e.consume(h),v)}function w(h){return h===93?(e.consume(h),b):v(h)}function b(h){return h===62?X(h):h===93?(e.consume(h),b):v(h)}function S(h){return h===null||h===62?X(h):I(h)?(a=S,re(h)):(e.consume(h),S)}function z(h){return h===null?n(h):h===63?(e.consume(h),T):I(h)?(a=z,re(h)):(e.consume(h),z)}function T(h){return h===62?X(h):z(h)}function P(h){return fe(h)?(e.consume(h),x):n(h)}function x(h){return h===45||le(h)?(e.consume(h),x):U(h)}function U(h){return I(h)?(a=U,re(h)):D(h)?(e.consume(h),U):X(h)}function q(h){return h===45||le(h)?(e.consume(h),q):h===47||h===62||K(h)?$(h):n(h)}function $(h){return h===47?(e.consume(h),X):h===58||h===95||fe(h)?(e.consume(h),k):I(h)?(a=$,re(h)):D(h)?(e.consume(h),$):X(h)}function k(h){return h===45||h===46||h===58||h===95||le(h)?(e.consume(h),k):Z(h)}function Z(h){return h===61?(e.consume(h),G):I(h)?(a=Z,re(h)):D(h)?(e.consume(h),Z):$(h)}function G(h){return h===null||h===60||h===61||h===62||h===96?n(h):h===34||h===39?(e.consume(h),i=h,M):I(h)?(a=G,re(h)):D(h)?(e.consume(h),G):(e.consume(h),j)}function M(h){return h===i?(e.consume(h),i=void 0,O):h===null?n(h):I(h)?(a=M,re(h)):(e.consume(h),M)}function j(h){return h===null||h===34||h===39||h===60||h===61||h===96?n(h):h===47||h===62||K(h)?$(h):(e.consume(h),j)}function O(h){return h===47||h===62||K(h)?$(h):n(h)}function X(h){return h===62?(e.consume(h),e.exit("htmlTextData"),e.exit("htmlText"),t):n(h)}function re(h){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(h),e.exit("lineEnding"),ge}function ge(h){return D(h)?R(e,ve,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(h):ve(h)}function ve(h){return e.enter("htmlTextData"),a(h)}}var bt={name:"labelEnd",resolveAll:bf,resolveTo:xf,tokenize:wf},gf={tokenize:kf},vf={tokenize:_f},yf={tokenize:zf};function bf(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){let i=r.type==="labelImage"?4:2;r.type="data",t+=i;}}return e.length!==n.length&&ue(e,0,e.length,n),e}function xf(e,t){let n=e.length,r=0,i,o,a,l;for(;n--;)if(i=e[n][1],o){if(i.type==="link"||i.type==="labelLink"&&i._inactive)break;e[n][0]==="enter"&&i.type==="labelLink"&&(i._inactive=true);}else if(a){if(e[n][0]==="enter"&&(i.type==="labelImage"||i.type==="labelLink")&&!i._balanced&&(o=n,i.type!=="labelLink")){r=2;break}}else i.type==="labelEnd"&&(a=n);let s={type:e[o][1].type==="labelLink"?"link":"image",start:{...e[o][1].start},end:{...e[e.length-1][1].end}},c={type:"label",start:{...e[o][1].start},end:{...e[a][1].end}},p={type:"labelText",start:{...e[o+r+2][1].end},end:{...e[a-2][1].start}};return l=[["enter",s,t],["enter",c,t]],l=_e(l,e.slice(o+1,o+r+3)),l=_e(l,[["enter",p,t]]),l=_e(l,it(t.parser.constructs.insideSpan.null,e.slice(o+r+4,a-3),t)),l=_e(l,[["exit",p,t],e[a-2],e[a-1],["exit",c,t]]),l=_e(l,e.slice(a+1)),l=_e(l,[["exit",s,t]]),ue(e,o,e.length,l),e}function wf(e,t,n){let r=this,i=r.events.length,o,a;for(;i--;)if((r.events[i][1].type==="labelImage"||r.events[i][1].type==="labelLink")&&!r.events[i][1]._balanced){o=r.events[i][1];break}return l;function l(f){return o?o._inactive?u(f):(a=r.parser.defined.includes(ye(r.sliceSerialize({start:o.end,end:r.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(f),e.exit("labelMarker"),e.exit("labelEnd"),s):n(f)}function s(f){return f===40?e.attempt(gf,p,a?p:u)(f):f===91?e.attempt(vf,p,a?c:u)(f):a?p(f):u(f)}function c(f){return e.attempt(yf,p,u)(f)}function p(f){return t(f)}function u(f){return o._balanced=true,n(f)}}function kf(e,t,n){return r;function r(u){return e.enter("resource"),e.enter("resourceMarker"),e.consume(u),e.exit("resourceMarker"),i}function i(u){return K(u)?yt(e,o)(u):o(u)}function o(u){return u===41?p(u):Wn(e,a,l,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(u)}function a(u){return K(u)?yt(e,s)(u):p(u)}function l(u){return n(u)}function s(u){return u===34||u===39||u===40?Kn(e,c,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(u):p(u)}function c(u){return K(u)?yt(e,p)(u):p(u)}function p(u){return u===41?(e.enter("resourceMarker"),e.consume(u),e.exit("resourceMarker"),e.exit("resource"),t):n(u)}}function _f(e,t,n){let r=this;return i;function i(l){return qn.call(r,e,o,a,"reference","referenceMarker","referenceString")(l)}function o(l){return r.parser.defined.includes(ye(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(l):n(l)}function a(l){return n(l)}}function zf(e,t,n){return r;function r(o){return e.enter("reference"),e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),i}function i(o){return o===93?(e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),e.exit("reference"),t):n(o)}}var ii={name:"labelStartImage",resolveAll:bt.resolveAll,tokenize:Sf};function Sf(e,t,n){let r=this;return i;function i(l){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(l),e.exit("labelImageMarker"),o}function o(l){return l===91?(e.enter("labelMarker"),e.consume(l),e.exit("labelMarker"),e.exit("labelImage"),a):n(l)}function a(l){return l===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(l):t(l)}}var oi={name:"labelStartLink",resolveAll:bt.resolveAll,tokenize:Cf};function Cf(e,t,n){let r=this;return i;function i(a){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(a),e.exit("labelMarker"),e.exit("labelLink"),o}function o(a){return a===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(a):t(a)}}var on={name:"lineEnding",tokenize:Ef};function Ef(e,t){return n;function n(r){return e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),R(e,t,"linePrefix")}}var xt={name:"thematicBreak",tokenize:Af};function Af(e,t,n){let r=0,i;return o;function o(c){return e.enter("thematicBreak"),a(c)}function a(c){return i=c,l(c)}function l(c){return c===i?(e.enter("thematicBreakSequence"),s(c)):r>=3&&(c===null||I(c))?(e.exit("thematicBreak"),t(c)):n(c)}function s(c){return c===i?(e.consume(c),r++,s):(e.exit("thematicBreakSequence"),D(c)?R(e,l,"whitespace")(c):l(c))}}var be={continuation:{tokenize:Pf},exit:Nf,name:"list",tokenize:Lf},If={partial:true,tokenize:Rf},Tf={partial:true,tokenize:Mf};function Lf(e,t,n){let r=this,i=r.events[r.events.length-1],o=i&&i[1].type==="linePrefix"?i[2].sliceSerialize(i[1],true).length:0,a=0;return l;function l(d){let m=r.containerState.type||(d===42||d===43||d===45?"listUnordered":"listOrdered");if(m==="listUnordered"?!r.containerState.marker||d===r.containerState.marker:en(d)){if(r.containerState.type||(r.containerState.type=m,e.enter(m,{_container:true})),m==="listUnordered")return e.enter("listItemPrefix"),d===42||d===45?e.check(xt,n,c)(d):c(d);if(!r.interrupt||d===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),s(d)}return n(d)}function s(d){return en(d)&&++a<10?(e.consume(d),s):(!r.interrupt||a<2)&&(r.containerState.marker?d===r.containerState.marker:d===41||d===46)?(e.exit("listItemValue"),c(d)):n(d)}function c(d){return e.enter("listItemMarker"),e.consume(d),e.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||d,e.check(He,r.interrupt?n:p,e.attempt(If,f,u))}function p(d){return r.containerState.initialBlankLine=true,o++,f(d)}function u(d){return D(d)?(e.enter("listItemPrefixWhitespace"),e.consume(d),e.exit("listItemPrefixWhitespace"),f):n(d)}function f(d){return r.containerState.size=o+r.sliceSerialize(e.exit("listItemPrefix"),true).length,t(d)}}function Pf(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(He,i,o);function i(l){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,R(e,t,"listItemIndent",r.containerState.size+1)(l)}function o(l){return r.containerState.furtherBlankLines||!D(l)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,a(l)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(Tf,t,a)(l))}function a(l){return r.containerState._closeFlow=true,r.interrupt=void 0,R(e,e.attempt(be,t,n),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(l)}}function Mf(e,t,n){let r=this;return R(e,i,"listItemIndent",r.containerState.size+1);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="listItemIndent"&&a[2].sliceSerialize(a[1],true).length===r.containerState.size?t(o):n(o)}}function Nf(e){e.exit(this.containerState.type);}function Rf(e,t,n){let r=this;return R(e,i,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function i(o){let a=r.events[r.events.length-1];return !D(o)&&a&&a[1].type==="listItemPrefixWhitespace"?t(o):n(o)}}var Yn={name:"setextUnderline",resolveTo:Df,tokenize:Of};function Df(e,t){let n=e.length,r,i,o;for(;n--;)if(e[n][0]==="enter"){if(e[n][1].type==="content"){r=n;break}e[n][1].type==="paragraph"&&(i=n);}else e[n][1].type==="content"&&e.splice(n,1),!o&&e[n][1].type==="definition"&&(o=n);let a={type:"setextHeading",start:{...e[r][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",o?(e.splice(i,0,["enter",a,t]),e.splice(o+1,0,["exit",e[r][1],t]),e[r][1].end={...e[o][1].end}):e[r][1]=a,e.push(["exit",a,t]),e}function Of(e,t,n){let r=this,i;return o;function o(c){let p=r.events.length,u;for(;p--;)if(r.events[p][1].type!=="lineEnding"&&r.events[p][1].type!=="linePrefix"&&r.events[p][1].type!=="content"){u=r.events[p][1].type==="paragraph";break}return !r.parser.lazy[r.now().line]&&(r.interrupt||u)?(e.enter("setextHeadingLine"),i=c,a(c)):n(c)}function a(c){return e.enter("setextHeadingLineSequence"),l(c)}function l(c){return c===i?(e.consume(c),l):(e.exit("setextHeadingLineSequence"),D(c)?R(e,s,"lineSuffix")(c):s(c))}function s(c){return c===null||I(c)?(e.exit("setextHeadingLine"),t(c)):n(c)}}var pl={tokenize:Ff};function Ff(e){let t=this,n=e.attempt(He,r,e.attempt(this.parser.constructs.flowInitial,i,R(e,e.attempt(this.parser.constructs.flow,i,e.attempt(Jr,i)),"linePrefix")));return n;function r(o){if(o===null){e.consume(o);return}return e.enter("lineEndingBlank"),e.consume(o),e.exit("lineEndingBlank"),t.currentConstruct=void 0,n}function i(o){if(o===null){e.consume(o);return}return e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),t.currentConstruct=void 0,n}}var fl={resolveAll:gl()},dl=hl("string"),ml=hl("text");function hl(e){return {resolveAll:gl(e==="text"?Uf:void 0),tokenize:t};function t(n){let r=this,i=this.parser.constructs[e],o=n.attempt(i,a,l);return a;function a(p){return c(p)?o(p):l(p)}function l(p){if(p===null){n.consume(p);return}return n.enter("data"),n.consume(p),s}function s(p){return c(p)?(n.exit("data"),o(p)):(n.consume(p),s)}function c(p){if(p===null)return  true;let u=i[p],f=-1;if(u)for(;++f<u.length;){let d=u[f];if(!d.previous||d.previous.call(r,r.previous))return  true}return  false}}}function gl(e){return t;function t(n,r){let i=-1,o;for(;++i<=n.length;)o===void 0?n[i]&&n[i][1].type==="data"&&(o=i,i++):(!n[i]||n[i][1].type!=="data")&&(i!==o+2&&(n[o][1].end=n[i-1][1].end,n.splice(o+2,i-o-2),i=o+2),o=void 0);return e?e(n,r):n}}function Uf(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type==="lineEnding")&&e[n-1][1].type==="data"){let r=e[n-1][1],i=t.sliceStream(r),o=i.length,a=-1,l=0,s;for(;o--;){let c=i[o];if(typeof c=="string"){for(a=c.length;c.charCodeAt(a-1)===32;)l++,a--;if(a)break;a=-1;}else if(c===-2)s=true,l++;else if(c!==-1){o++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(l=0),l){let c={type:n===e.length||s||l<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:o?a:r.start._bufferIndex+a,_index:r.start._index+o,line:r.end.line,column:r.end.column-l,offset:r.end.offset-l},end:{...r.end}};r.end={...c.start},r.start.offset===r.end.offset?Object.assign(r,c):(e.splice(n,0,["enter",c,t],["exit",c,t]),n+=2);}n++;}return e}var ai={};xo(ai,{attentionMarkers:()=>Kf,contentInitial:()=>Vf,disable:()=>Yf,document:()=>Bf,flow:()=>jf,flowInitial:()=>Hf,insideSpan:()=>qf,string:()=>$f,text:()=>Wf});var Bf={42:be,43:be,45:be,48:be,49:be,50:be,51:be,52:be,53:be,54:be,55:be,56:be,57:be,62:Un},Vf={91:Qr},Hf={[-2]:nn,[-1]:nn,32:nn},jf={35:ei,42:xt,45:[Yn,xt],60:ni,61:Yn,95:xt,96:Hn,126:Hn},$f={38:Vn,92:Bn},Wf={[-5]:on,[-4]:on,[-3]:on,33:ii,38:Vn,42:tn,60:[Gr,ri],91:oi,92:[Zr,Bn],93:bt,95:tn,96:Xr},qf={null:[tn,fl]},Kf={null:[42,95]},Yf={null:[]};function vl(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},o=[],a=[],l=[],c={attempt:$(U),check:$(q),consume:T,enter:P,exit:x,interrupt:$(q,{interrupt:true})},p={code:null,containerState:{},defineSkip:b,events:[],now:w,parser:e,previous:null,sliceSerialize:m,sliceStream:v,write:d},u=t.tokenize.call(p,c);return t.resolveAll&&o.push(t),p;function d(M){return a=_e(a,M),S(),a[a.length-1]!==null?[]:(k(t,0),p.events=it(o,p.events,p),p.events)}function m(M,j){return Xf(v(M),j)}function v(M){return Gf(a,M)}function w(){let{_bufferIndex:M,_index:j,line:O,column:X,offset:re}=r;return {_bufferIndex:M,_index:j,line:O,column:X,offset:re}}function b(M){i[M.line]=M.column,G();}function S(){let M;for(;r._index<a.length;){let j=a[r._index];if(typeof j=="string")for(M=r._index,r._bufferIndex<0&&(r._bufferIndex=0);r._index===M&&r._bufferIndex<j.length;)z(j.charCodeAt(r._bufferIndex));else z(j);}}function z(M){u=u(M);}function T(M){I(M)?(r.line++,r.column=1,r.offset+=M===-3?2:1,G()):M!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===a[r._index].length&&(r._bufferIndex=-1,r._index++)),p.previous=M;}function P(M,j){let O=j||{};return O.type=M,O.start=w(),p.events.push(["enter",O,p]),l.push(O),O}function x(M){let j=l.pop();return j.end=w(),p.events.push(["exit",j,p]),j}function U(M,j){k(M,j.from);}function q(M,j){j.restore();}function $(M,j){return O;function O(X,re,ge){let ve,h,J,ze;return Array.isArray(X)?xe(X):"tokenize"in X?xe([X]):g(X);function g(pe){return Ze;function Ze(Ae){let Ie=Ae!==null&&pe[Ae],We=Ae!==null&&pe.null,qe=[...Array.isArray(Ie)?Ie:Ie?[Ie]:[],...Array.isArray(We)?We:We?[We]:[]];return xe(qe)(Ae)}}function xe(pe){return ve=pe,h=0,pe.length===0?ge:$e(pe[h])}function $e(pe){return Ze;function Ze(Ae){return ze=Z(),J=pe,pe.partial||(p.currentConstruct=pe),pe.name&&p.parser.constructs.disable.null.includes(pe.name)?Ct():pe.tokenize.call(j?Object.assign(Object.create(p),j):p,c,Vt,Ct)(Ae)}}function Vt(pe){return M(J,ze),re}function Ct(pe){return ze.restore(),++h<ve.length?$e(ve[h]):ge}}}function k(M,j){M.resolveAll&&!o.includes(M)&&o.push(M),M.resolve&&ue(p.events,j,p.events.length-j,M.resolve(p.events.slice(j),p)),M.resolveTo&&(p.events=M.resolveTo(p.events,p));}function Z(){let M=w(),j=p.previous,O=p.currentConstruct,X=p.events.length,re=Array.from(l);return {from:X,restore:ge};function ge(){r=M,p.previous=j,p.currentConstruct=O,p.events.length=X,l=re,G();}}function G(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1);}}function Gf(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,o=t.end._bufferIndex,a;if(n===i)a=[e[n].slice(r,o)];else {if(a=e.slice(n,i),r>-1){let l=a[0];typeof l=="string"?a[0]=l.slice(r):a.shift();}o>0&&a.push(e[i].slice(0,o));}return a}function Xf(e,t){let n=-1,r=[],i;for(;++n<e.length;){let o=e[n],a;if(typeof o=="string")a=o;else switch(o){case  -5:{a="\r";break}case  -4:{a=`
`;break}case  -3:{a=`\r
`;break}case  -2:{a=t?" ":"	";break}case  -1:{if(!t&&i)continue;a=" ";break}default:a=String.fromCharCode(o);}i=o===-2,r.push(a);}return r.join("")}function li(e){let r={constructs:On([ai,...(e||{}).extensions||[]]),content:i(ol),defined:[],document:i(ll),flow:i(pl),lazy:{},string:i(dl),text:i(ml)};return r;function i(o){return a;function a(l){return vl(r,o,l)}}}function si(e){for(;!$n(e););return e}var yl=/[\0\t\n\r]/g;function ci(){let e=1,t="",n=true,r;return i;function i(o,a,l){let s=[],c,p,u,f,d;for(o=t+(typeof o=="string"?o.toString():new TextDecoder(a||void 0).decode(o)),u=0,t="",n&&(o.charCodeAt(0)===65279&&u++,n=void 0);u<o.length;){if(yl.lastIndex=u,c=yl.exec(o),f=c&&c.index!==void 0?c.index:o.length,d=o.charCodeAt(f),!c){t=o.slice(u);break}if(d===10&&u===f&&r)s.push(-3),r=void 0;else switch(r&&(s.push(-5),r=void 0),u<f&&(s.push(o.slice(u,f)),e+=f-u),d){case 0:{s.push(65533),e++;break}case 9:{for(p=Math.ceil(e/4)*4,s.push(-2);e++<p;)s.push(-1);break}case 10:{s.push(-4),e=1;break}default:r=true,e=1;}u=f+1;}return l&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var Jf=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function bl(e){return e.replace(Jf,Qf)}function Qf(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let i=n.charCodeAt(1),o=i===120||i===88;return Fn(n.slice(o?2:1),o?16:10)}return It(n)||e}var wl={}.hasOwnProperty;function ui(e,t,n){return t&&typeof t=="object"&&(n=t,t=void 0),Zf(n)(si(li(n).document().write(ci()(e,t,true))))}function Zf(e){let t={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:o(C),autolinkProtocol:$,autolinkEmail:$,atxHeading:o(jt),blockQuote:o(Ae),characterEscape:$,characterReference:$,codeFenced:o(Ie),codeFencedFenceInfo:a,codeFencedFenceMeta:a,codeIndented:o(Ie,a),codeText:o(We,a),codeTextData:$,data:$,codeFlowValue:$,definition:o(qe),definitionDestinationString:a,definitionLabelString:a,definitionTitleString:a,emphasis:o(Ht),hardBreakEscape:o(fn),hardBreakTrailing:o(fn),htmlFlow:o(dn,a),htmlFlowData:$,htmlText:o(dn,a),htmlTextData:$,image:o(mr),label:a,link:o(C),listItem:o(F),listItemValue:f,listOrdered:o(L,u),listUnordered:o(L),paragraph:o(N),reference:g,referenceString:a,resourceDestinationString:a,resourceTitleString:a,setextHeading:o(jt),strong:o(Y),thematicBreak:o(Ue)},exit:{atxHeading:s(),atxHeadingSequence:P,autolink:s(),autolinkEmail:Ze,autolinkProtocol:pe,blockQuote:s(),characterEscapeValue:k,characterReferenceMarkerHexadecimal:$e,characterReferenceMarkerNumeric:$e,characterReferenceValue:Vt,characterReference:Ct,codeFenced:s(w),codeFencedFence:v,codeFencedFenceInfo:d,codeFencedFenceMeta:m,codeFlowValue:k,codeIndented:s(b),codeText:s(O),codeTextData:k,data:k,definition:s(),definitionDestinationString:T,definitionLabelString:S,definitionTitleString:z,emphasis:s(),hardBreakEscape:s(G),hardBreakTrailing:s(G),htmlFlow:s(M),htmlFlowData:k,htmlText:s(j),htmlTextData:k,image:s(re),label:ve,labelText:ge,lineEnding:Z,link:s(X),listItem:s(),listOrdered:s(),listUnordered:s(),paragraph:s(),referenceString:xe,resourceDestinationString:h,resourceTitleString:J,resource:ze,setextHeading:s(q),setextHeadingLineSequence:U,setextHeadingText:x,strong:s(),thematicBreak:s()}};kl(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(_){let A={type:"root",children:[]},V={stack:[A],tokenStack:[],config:t,enter:l,exit:c,buffer:a,resume:p,data:n},W=[],ee=-1;for(;++ee<_.length;)if(_[ee][1].type==="listOrdered"||_[ee][1].type==="listUnordered")if(_[ee][0]==="enter")W.push(ee);else {let he=W.pop();ee=i(_,he,ee);}for(ee=-1;++ee<_.length;){let he=t[_[ee][0]];wl.call(he,_[ee][1].type)&&he[_[ee][1].type].call(Object.assign({sliceSerialize:_[ee][2].sliceSerialize},V),_[ee][1]);}if(V.tokenStack.length>0){let he=V.tokenStack[V.tokenStack.length-1];(he[1]||xl).call(V,void 0,he[0]);}for(A.position={start:ot(_.length>0?_[0][1].start:{line:1,column:1,offset:0}),end:ot(_.length>0?_[_.length-2][1].end:{line:1,column:1,offset:0})},ee=-1;++ee<t.transforms.length;)A=t.transforms[ee](A)||A;return A}function i(_,A,V){let W=A-1,ee=-1,he=false,Ce,Me,et,ie;for(;++W<=V;){let ne=_[W];switch(ne[1].type){case "listUnordered":case "listOrdered":case "blockQuote":{ne[0]==="enter"?ee++:ee--,ie=void 0;break}case "lineEndingBlank":{ne[0]==="enter"&&(Ce&&!ie&&!ee&&!et&&(et=W),ie=void 0);break}case "linePrefix":case "listItemValue":case "listItemMarker":case "listItemPrefix":case "listItemPrefixWhitespace":break;default:ie=void 0;}if(!ee&&ne[0]==="enter"&&ne[1].type==="listItemPrefix"||ee===-1&&ne[0]==="exit"&&(ne[1].type==="listUnordered"||ne[1].type==="listOrdered")){if(Ce){let we=W;for(Me=void 0;we--;){let Te=_[we];if(Te[1].type==="lineEnding"||Te[1].type==="lineEndingBlank"){if(Te[0]==="exit")continue;Me&&(_[Me][1].type="lineEndingBlank",he=true),Te[1].type="lineEnding",Me=we;}else if(!(Te[1].type==="linePrefix"||Te[1].type==="blockQuotePrefix"||Te[1].type==="blockQuotePrefixWhitespace"||Te[1].type==="blockQuoteMarker"||Te[1].type==="listItemIndent"))break}et&&(!Me||et<Me)&&(Ce._spread=true),Ce.end=Object.assign({},Me?_[Me][1].start:ne[1].end),_.splice(Me||W,0,["exit",Ce,ne[2]]),W++,V++;}if(ne[1].type==="listItemPrefix"){let we={type:"listItem",_spread:false,start:Object.assign({},ne[1].start),end:void 0};Ce=we,_.splice(W,0,["enter",we,ne[2]]),W++,V++,et=void 0,ie=true;}}}return _[A][1]._spread=he,V}function o(_,A){return V;function V(W){l.call(this,_(W),W),A&&A.call(this,W);}}function a(){this.stack.push({type:"fragment",children:[]});}function l(_,A,V){this.stack[this.stack.length-1].children.push(_),this.stack.push(_),this.tokenStack.push([A,V||void 0]),_.position={start:ot(A.start),end:void 0};}function s(_){return A;function A(V){_&&_.call(this,V),c.call(this,V);}}function c(_,A){let V=this.stack.pop(),W=this.tokenStack.pop();if(W)W[0].type!==_.type&&(A?A.call(this,_,W[0]):(W[1]||xl).call(this,_,W[0]));else throw new Error("Cannot close `"+_.type+"` ("+nt({start:_.start,end:_.end})+"): it\u2019s not open");V.position.end=ot(_.end);}function p(){return ht(this.stack.pop())}function u(){this.data.expectingFirstListItemValue=true;}function f(_){if(this.data.expectingFirstListItemValue){let A=this.stack[this.stack.length-2];A.start=Number.parseInt(this.sliceSerialize(_),10),this.data.expectingFirstListItemValue=void 0;}}function d(){let _=this.resume(),A=this.stack[this.stack.length-1];A.lang=_;}function m(){let _=this.resume(),A=this.stack[this.stack.length-1];A.meta=_;}function v(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=true);}function w(){let _=this.resume(),A=this.stack[this.stack.length-1];A.value=_.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0;}function b(){let _=this.resume(),A=this.stack[this.stack.length-1];A.value=_.replace(/(\r?\n|\r)$/g,"");}function S(_){let A=this.resume(),V=this.stack[this.stack.length-1];V.label=A,V.identifier=ye(this.sliceSerialize(_)).toLowerCase();}function z(){let _=this.resume(),A=this.stack[this.stack.length-1];A.title=_;}function T(){let _=this.resume(),A=this.stack[this.stack.length-1];A.url=_;}function P(_){let A=this.stack[this.stack.length-1];if(!A.depth){let V=this.sliceSerialize(_).length;A.depth=V;}}function x(){this.data.setextHeadingSlurpLineEnding=true;}function U(_){let A=this.stack[this.stack.length-1];A.depth=this.sliceSerialize(_).codePointAt(0)===61?1:2;}function q(){this.data.setextHeadingSlurpLineEnding=void 0;}function $(_){let V=this.stack[this.stack.length-1].children,W=V[V.length-1];(!W||W.type!=="text")&&(W=Q(),W.position={start:ot(_.start),end:void 0},V.push(W)),this.stack.push(W);}function k(_){let A=this.stack.pop();A.value+=this.sliceSerialize(_),A.position.end=ot(_.end);}function Z(_){let A=this.stack[this.stack.length-1];if(this.data.atHardBreak){let V=A.children[A.children.length-1];V.position.end=ot(_.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(A.type)&&($.call(this,_),k.call(this,_));}function G(){this.data.atHardBreak=true;}function M(){let _=this.resume(),A=this.stack[this.stack.length-1];A.value=_;}function j(){let _=this.resume(),A=this.stack[this.stack.length-1];A.value=_;}function O(){let _=this.resume(),A=this.stack[this.stack.length-1];A.value=_;}function X(){let _=this.stack[this.stack.length-1];if(this.data.inReference){let A=this.data.referenceType||"shortcut";_.type+="Reference",_.referenceType=A,delete _.url,delete _.title;}else delete _.identifier,delete _.label;this.data.referenceType=void 0;}function re(){let _=this.stack[this.stack.length-1];if(this.data.inReference){let A=this.data.referenceType||"shortcut";_.type+="Reference",_.referenceType=A,delete _.url,delete _.title;}else delete _.identifier,delete _.label;this.data.referenceType=void 0;}function ge(_){let A=this.sliceSerialize(_),V=this.stack[this.stack.length-2];V.label=bl(A),V.identifier=ye(A).toLowerCase();}function ve(){let _=this.stack[this.stack.length-1],A=this.resume(),V=this.stack[this.stack.length-1];if(this.data.inReference=true,V.type==="link"){let W=_.children;V.children=W;}else V.alt=A;}function h(){let _=this.resume(),A=this.stack[this.stack.length-1];A.url=_;}function J(){let _=this.resume(),A=this.stack[this.stack.length-1];A.title=_;}function ze(){this.data.inReference=void 0;}function g(){this.data.referenceType="collapsed";}function xe(_){let A=this.resume(),V=this.stack[this.stack.length-1];V.label=A,V.identifier=ye(this.sliceSerialize(_)).toLowerCase(),this.data.referenceType="full";}function $e(_){this.data.characterReferenceType=_.type;}function Vt(_){let A=this.sliceSerialize(_),V=this.data.characterReferenceType,W;V?(W=Fn(A,V==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):W=It(A);let ee=this.stack[this.stack.length-1];ee.value+=W;}function Ct(_){let A=this.stack.pop();A.position.end=ot(_.end);}function pe(_){k.call(this,_);let A=this.stack[this.stack.length-1];A.url=this.sliceSerialize(_);}function Ze(_){k.call(this,_);let A=this.stack[this.stack.length-1];A.url="mailto:"+this.sliceSerialize(_);}function Ae(){return {type:"blockquote",children:[]}}function Ie(){return {type:"code",lang:null,meta:null,value:""}}function We(){return {type:"inlineCode",value:""}}function qe(){return {type:"definition",identifier:"",label:null,title:null,url:""}}function Ht(){return {type:"emphasis",children:[]}}function jt(){return {type:"heading",depth:0,children:[]}}function fn(){return {type:"break"}}function dn(){return {type:"html",value:""}}function mr(){return {type:"image",title:null,url:"",alt:null}}function C(){return {type:"link",title:null,url:"",children:[]}}function L(_){return {type:"list",ordered:_.type==="listOrdered",start:null,spread:_._spread,children:[]}}function F(_){return {type:"listItem",spread:_._spread,checked:null,children:[]}}function N(){return {type:"paragraph",children:[]}}function Y(){return {type:"strong",children:[]}}function Q(){return {type:"text",value:""}}function Ue(){return {type:"thematicBreak"}}}function ot(e){return {line:e.line,column:e.column,offset:e.offset}}function kl(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?kl(e,r):ed(e,r);}}function ed(e,t){let n;for(n in t)if(wl.call(t,n))switch(n){case "canContainEols":{let r=t[n];r&&e[n].push(...r);break}case "transforms":{let r=t[n];r&&e[n].push(...r);break}case "enter":case "exit":{let r=t[n];r&&Object.assign(e[n],r);break}}}function xl(e,t){throw e?new Error("Cannot close `"+e.type+"` ("+nt({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+nt({start:t.start,end:t.end})+") is open"):new Error("Cannot close document, a token (`"+t.type+"`, "+nt({start:t.start,end:t.end})+") is still open")}function Gn(e){let t=this;t.parser=n;function n(r){return ui(r,{...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})}}function _l(e,t){let n={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),true)};return e.patch(t,n),e.applyData(t,n)}function zl(e,t){let n={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:"text",value:`
`}]}function Sl(e,t){let n=t.value?t.value+`
`:"",r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=["language-"+i[0]]);let o={type:"element",tagName:"code",properties:r,children:[{type:"text",value:n}]};return t.meta&&(o.data={meta:t.meta}),e.patch(t,o),o=e.applyData(t,o),o={type:"element",tagName:"pre",properties:{},children:[o]},e.patch(t,o),o}function Cl(e,t){let n={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function El(e,t){let n={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Al(e,t){let n=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=String(t.identifier).toUpperCase(),i=Pe(r.toLowerCase()),o=e.footnoteOrder.indexOf(r),a,l=e.footnoteCounts.get(r);l===void 0?(l=0,e.footnoteOrder.push(r),a=e.footnoteOrder.length):a=o+1,l+=1,e.footnoteCounts.set(r,l);let s={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+i,id:n+"fnref-"+i+(l>1?"-"+l:""),dataFootnoteRef:true,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(a)}]};e.patch(t,s);let c={type:"element",tagName:"sup",properties:{},children:[s]};return e.patch(t,c),e.applyData(t,c)}function Il(e,t){let n={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Tl(e,t){if(e.options.allowDangerousHtml){let n={type:"raw",value:t.value};return e.patch(t,n),e.applyData(t,n)}}function Xn(e,t){let n=t.referenceType,r="]";if(n==="collapsed"?r+="[]":n==="full"&&(r+="["+(t.label||t.identifier)+"]"),t.type==="imageReference")return [{type:"text",value:"!["+t.alt+r}];let i=e.all(t),o=i[0];o&&o.type==="text"?o.value="["+o.value:i.unshift({type:"text",value:"["});let a=i[i.length-1];return a&&a.type==="text"?a.value+=r:i.push({type:"text",value:r}),i}function Ll(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Xn(e,t);let i={src:Pe(r.url||""),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"img",properties:i,children:[]};return e.patch(t,o),e.applyData(t,o)}function Pl(e,t){let n={src:Pe(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"img",properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function Ml(e,t){let n={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,n);let r={type:"element",tagName:"code",properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function Nl(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Xn(e,t);let i={href:Pe(r.url||"")};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"a",properties:i,children:e.all(t)};return e.patch(t,o),e.applyData(t,o)}function Rl(e,t){let n={href:Pe(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"a",properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Dl(e,t,n){let r=e.all(t),i=n?td(n):Ol(t),o={},a=[];if(typeof t.checked=="boolean"){let p=r[0],u;p&&p.type==="element"&&p.tagName==="p"?u=p:(u={type:"element",tagName:"p",properties:{},children:[]},r.unshift(u)),u.children.length>0&&u.children.unshift({type:"text",value:" "}),u.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:true},children:[]}),o.className=["task-list-item"];}let l=-1;for(;++l<r.length;){let p=r[l];(i||l!==0||p.type!=="element"||p.tagName!=="p")&&a.push({type:"text",value:`
`}),p.type==="element"&&p.tagName==="p"&&!i?a.push(...p.children):a.push(p);}let s=r[r.length-1];s&&(i||s.type!=="element"||s.tagName!=="p")&&a.push({type:"text",value:`
`});let c={type:"element",tagName:"li",properties:o,children:a};return e.patch(t,c),e.applyData(t,c)}function td(e){let t=false;if(e.type==="list"){t=e.spread||false;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=Ol(n[r]);}return t}function Ol(e){let t=e.spread;return t??e.children.length>1}function Fl(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start=="number"&&t.start!==1&&(n.start=t.start);++i<r.length;){let a=r[i];if(a.type==="element"&&a.tagName==="li"&&a.properties&&Array.isArray(a.properties.className)&&a.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}let o={type:"element",tagName:t.ordered?"ol":"ul",properties:n,children:e.wrap(r,true)};return e.patch(t,o),e.applyData(t,o)}function Ul(e,t){let n={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Bl(e,t){let n={type:"root",children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function Vl(e,t){let n={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Hl(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let a={type:"element",tagName:"thead",properties:{},children:e.wrap([r],true)};e.patch(t.children[0],a),i.push(a);}if(n.length>0){let a={type:"element",tagName:"tbody",properties:{},children:e.wrap(n,true)},l=At(t.children[1]),s=Rn(t.children[t.children.length-1]);l&&s&&(a.position={start:l,end:s}),i.push(a);}let o={type:"element",tagName:"table",properties:{},children:e.wrap(i,true)};return e.patch(t,o),e.applyData(t,o)}function jl(e,t,n){let r=n?n.children:void 0,o=(r?r.indexOf(t):1)===0?"th":"td",a=n&&n.type==="table"?n.align:void 0,l=a?a.length:t.children.length,s=-1,c=[];for(;++s<l;){let u=t.children[s],f={},d=a?a[s]:void 0;d&&(f.align=d);let m={type:"element",tagName:o,properties:f,children:[]};u&&(m.children=e.all(u),e.patch(u,m),m=e.applyData(u,m)),c.push(m);}let p={type:"element",tagName:"tr",properties:{},children:e.wrap(c,true)};return e.patch(t,p),e.applyData(t,p)}function $l(e,t){let n={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function ql(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,o=[];for(;r;)o.push(Wl(t.slice(i,r.index),i>0,true),r[0]),i=r.index+r[0].length,r=n.exec(t);return o.push(Wl(t.slice(i),i>0,false)),o.join("")}function Wl(e,t,n){let r=0,i=e.length;if(t){let o=e.codePointAt(r);for(;o===9||o===32;)r++,o=e.codePointAt(r);}if(n){let o=e.codePointAt(i-1);for(;o===9||o===32;)i--,o=e.codePointAt(i-1);}return i>r?e.slice(r,i):""}function Kl(e,t){let n={type:"text",value:ql(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function Yl(e,t){let n={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var Gl={blockquote:_l,break:zl,code:Sl,delete:Cl,emphasis:El,footnoteReference:Al,heading:Il,html:Tl,imageReference:Ll,image:Pl,inlineCode:Ml,linkReference:Nl,link:Rl,listItem:Dl,list:Fl,paragraph:Ul,root:Bl,strong:Vl,table:Hl,tableCell:$l,tableRow:jl,text:Kl,thematicBreak:Yl,toml:Jn,yaml:Jn,definition:Jn,footnoteDefinition:Jn};function Jn(){}var{defineProperty:od}=Object,ts=typeof self=="object"?self:globalThis,Xl=(e,t)=>{switch(e){case "Function":case "SharedWorker":case "Worker":case "eval":case "setInterval":case "setTimeout":throw new TypeError("unable to deserialize "+e)}return new ts[e](t)},ad=(e,t)=>{let n=(i,o)=>(e.set(o,i),i),r=i=>{if(e.has(i))return e.get(i);let[o,a]=t[i];switch(o){case 0:case  -1:return n(a,i);case 1:{let l=n([],i);for(let s of a)l.push(r(s));return l}case 2:{let l=n({},i);for(let[s,c]of a){let p=r(s),u=r(c);p==="__proto__"?od(l,p,{value:u,configurable:true,enumerable:true,writable:true}):l[p]=u;}return l}case 3:return n(new Date(a),i);case 4:{let{source:l,flags:s}=a;return n(new RegExp(l,s),i)}case 5:{let l=n(new Map,i);for(let[s,c]of a)l.set(r(s),r(c));return l}case 6:{let l=n(new Set,i);for(let s of a)l.add(r(s));return l}case 7:{let{name:l,message:s}=a;return n(typeof ts[l]=="function"?Xl(l,s):new Error(s),i)}case 8:return n(BigInt(a),i);case "BigInt":return n(Object(BigInt(a)),i);case "ArrayBuffer":return n(new Uint8Array(a).buffer,a);case "DataView":{let{buffer:l}=new Uint8Array(a);return n(new DataView(l),a)}case "-0":return  -0}return n(Xl(o,a),i)};return r},di=e=>ad(new Map,e)(0);var wt="",{toString:ld}={},{keys:sd,is:cd}=Object,an=e=>{let t=typeof e;if(t!=="object"||!e)return [0,t];let n=ld.call(e).slice(8,-1);switch(n){case "Array":return [1,wt];case "Object":return [2,wt];case "Date":return [3,wt];case "RegExp":return [4,wt];case "Map":return [5,wt];case "Set":return [6,wt];case "DataView":return [1,n]}return n.includes("Array")?[1,n]:e instanceof Error?[7,e.name||"Error"]:[2,n]},Zn=([e,t])=>e===0&&(t==="function"||t==="symbol"),ud=(e,t,n,r)=>{let i=(a,l)=>{let s=r.push(a)-1;return n.set(l,s),s},o=a=>{if(n.has(a))return n.get(a);let[l,s]=an(a);switch(l){case 0:{let p=a;switch(s){case "bigint":l=8,p=a.toString();break;case "number":if(!a&&cd(a,-0))return r.push(["-0"])-1;break;case "function":case "symbol":if(e)throw new TypeError("unable to serialize "+s);p=null;break;case "undefined":return i([-1],a)}return i([l,p],a)}case 1:{if(s){let f=a;return s==="DataView"?f=new Uint8Array(a.buffer):s==="ArrayBuffer"&&(f=new Uint8Array(a)),i([s,[...f]],a)}let p=[],u=i([l,p],a);for(let f of a)p.push(o(f));return u}case 2:{if(s)switch(s){case "BigInt":return i([s,a.toString()],a);case "Boolean":case "Number":case "String":return i([s,a.valueOf()],a)}if(t&&"toJSON"in a)return o(a.toJSON());let p=[],u=i([l,p],a);for(let f of sd(a))(e||!Zn(an(a[f])))&&p.push([o(f),o(a[f])]);return u}case 3:return i([l,isNaN(a.getTime())?wt:a.toISOString()],a);case 4:{let{source:p,flags:u}=a;return i([l,{source:p,flags:u}],a)}case 5:{let p=[],u=i([l,p],a);for(let[f,d]of a)(e||!(Zn(an(f))||Zn(an(d))))&&p.push([o(f),o(d)]);return u}case 6:{let p=[],u=i([l,p],a);for(let f of a)(e||!Zn(an(f)))&&p.push(o(f));return u}}let{message:c}=a;return i([l,{name:s,message:c}],a)};return o},mi=(e,{json:t,lossy:n}={})=>{let r=[];return ud(!(t||n),!!t,new Map,r)(e),r};var Tt=typeof structuredClone=="function"?(e,t)=>t&&("json"in t||"lossy"in t)?di(mi(e,t)):structuredClone(e):(e,t)=>di(mi(e,t));function pd(e,t){let n=[{type:"text",value:"\u21A9"}];return t>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),n}function fd(e,t){return "Back to reference "+(e+1)+(t>1?"-"+t:"")}function ns(e){let t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",n=e.options.footnoteBackContent||pd,r=e.options.footnoteBackLabel||fd,i=e.options.footnoteLabel||"Footnotes",o=e.options.footnoteLabelTagName||"h2",a=e.options.footnoteLabelProperties||{className:["sr-only"]},l=[],s=-1;for(;++s<e.footnoteOrder.length;){let c=e.footnoteById.get(e.footnoteOrder[s]);if(!c)continue;let p=e.all(c),u=String(c.identifier).toUpperCase(),f=Pe(u.toLowerCase()),d=0,m=[],v=e.footnoteCounts.get(u);for(;v!==void 0&&++d<=v;){m.length>0&&m.push({type:"text",value:" "});let S=typeof n=="string"?n:n(s,d);typeof S=="string"&&(S={type:"text",value:S}),m.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+f+(d>1?"-"+d:""),dataFootnoteBackref:"",ariaLabel:typeof r=="string"?r:r(s,d),className:["data-footnote-backref"]},children:Array.isArray(S)?S:[S]});}let w=p[p.length-1];if(w&&w.type==="element"&&w.tagName==="p"){let S=w.children[w.children.length-1];S&&S.type==="text"?S.value+=" ":w.children.push({type:"text",value:" "}),w.children.push(...m);}else p.push(...m);let b={type:"element",tagName:"li",properties:{id:t+"fn-"+f},children:e.wrap(p,true)};e.patch(c,b),l.push(b);}if(l.length!==0)return {type:"element",tagName:"section",properties:{dataFootnotes:true,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...Tt(a),id:"footnote-label"},children:[{type:"text",value:i}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(l,true)},{type:"text",value:`
`}]}}var at=(function(e){if(e==null)return gd;if(typeof e=="function")return er(e);if(typeof e=="object")return Array.isArray(e)?dd(e):md(e);if(typeof e=="string")return hd(e);throw new Error("Expected function, string, or object as test")});function dd(e){let t=[],n=-1;for(;++n<e.length;)t[n]=at(e[n]);return er(r);function r(...i){let o=-1;for(;++o<t.length;)if(t[o].apply(this,i))return  true;return  false}}function md(e){let t=e;return er(n);function n(r){let i=r,o;for(o in e)if(i[o]!==t[o])return  false;return  true}}function hd(e){return er(t);function t(n){return n&&n.type===e}}function er(e){return t;function t(n,r,i){return !!(vd(n)&&e.call(this,n,typeof r=="number"?r:void 0,i||void 0))}}function gd(){return  true}function vd(e){return e!==null&&typeof e=="object"&&"type"in e}var rs=[],tr=true,kt=false,nr="skip";function ln(e,t,n,r){let i;typeof t=="function"&&typeof n!="function"?(r=n,n=t):i=t;let o=at(i),a=r?-1:1;l(e,void 0,[])();function l(s,c,p){let u=s&&typeof s=="object"?s:{};if(typeof u.type=="string"){let d=typeof u.tagName=="string"?u.tagName:typeof u.name=="string"?u.name:void 0;Object.defineProperty(f,"name",{value:"node ("+(s.type+(d?"<"+d+">":""))+")"});}return f;function f(){let d=rs,m,v,w;if((!t||o(s,c,p[p.length-1]||void 0))&&(d=yd(n(s,p)),d[0]===kt))return d;if("children"in s&&s.children){let b=s;if(b.children&&d[0]!==nr)for(v=(r?b.children.length:-1)+a,w=p.concat(b);v>-1&&v<b.children.length;){let S=b.children[v];if(m=l(S,v,w)(),m[0]===kt)return m;v=typeof m[1]=="number"?m[1]:v+a;}}return d}}}function yd(e){return Array.isArray(e)?e:typeof e=="number"?[tr,e]:e==null?rs:[e]}function _t(e,t,n,r){let i,o,a;typeof t=="function"&&typeof n!="function"?(o=void 0,a=t,i=n):(o=t,a=n,i=r),ln(e,o,l,i);function l(s,c){let p=c[c.length-1],u=p?p.children.indexOf(s):void 0;return a(s,u,p)}}var hi={}.hasOwnProperty,bd={};function os(e,t){let n=t||bd,r=new Map,i=new Map,o=new Map,a={...Gl,...n.handlers},l={all:c,applyData:wd,definitionById:r,footnoteById:i,footnoteCounts:o,footnoteOrder:[],handlers:a,one:s,options:n,patch:xd,wrap:_d};return _t(e,function(p){if(p.type==="definition"||p.type==="footnoteDefinition"){let u=p.type==="definition"?r:i,f=String(p.identifier).toUpperCase();u.has(f)||u.set(f,p);}}),l;function s(p,u){let f=p.type,d=l.handlers[f];if(hi.call(l.handlers,f)&&d)return d(l,p,u);if(l.options.passThrough&&l.options.passThrough.includes(f)){if("children"in p){let{children:v,...w}=p,b=Tt(w);return b.children=l.all(p),b}return Tt(p)}return (l.options.unknownHandler||kd)(l,p,u)}function c(p){let u=[];if("children"in p){let f=p.children,d=-1;for(;++d<f.length;){let m=l.one(f[d],p);if(m){if(d&&f[d-1].type==="break"&&(!Array.isArray(m)&&m.type==="text"&&(m.value=is(m.value)),!Array.isArray(m)&&m.type==="element")){let v=m.children[0];v&&v.type==="text"&&(v.value=is(v.value));}Array.isArray(m)?u.push(...m):u.push(m);}}}return u}}function xd(e,t){e.position&&(t.position=Vr(e));}function wd(e,t){let n=t;if(e&&e.data){let r=e.data.hName,i=e.data.hChildren,o=e.data.hProperties;if(typeof r=="string")if(n.type==="element")n.tagName=r;else {let a="children"in n?n.children:[n];n={type:"element",tagName:r,properties:{},children:a};}n.type==="element"&&o&&Object.assign(n.properties,Tt(o)),"children"in n&&n.children&&i!==null&&i!==void 0&&(n.children=i);}return n}function kd(e,t){let n=t.data||{},r="value"in t&&!(hi.call(n,"hProperties")||hi.call(n,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function _d(e,t){let n=[],r=-1;for(t&&n.push({type:"text",value:`
`});++r<e.length;)r&&n.push({type:"text",value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:"text",value:`
`}),n}function is(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function rr(e,t){let n=os(e,t),r=n.one(e,void 0),i=ns(n),o=Array.isArray(r)?{type:"root",children:r}:r||{type:"root",children:[]};return i&&(o.children.push({type:"text",value:`
`},i)),o}function ir(e,t){return e&&"run"in e?async function(n,r){let i=rr(n,{file:r,...t});await e.run(i,r);}:function(n,r){return rr(n,{file:r,...e||t})}}function gi(e){if(e)throw e}var lr=wo(ms());function sn(e){if(typeof e!="object"||e===null)return  false;let t=Object.getPrototypeOf(e);return (t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function vi(){let e=[],t={run:n,use:r};return t;function n(...i){let o=-1,a=i.pop();if(typeof a!="function")throw new TypeError("Expected function as last argument, not "+a);l(null,...i);function l(s,...c){let p=e[++o],u=-1;if(s){a(s);return}for(;++u<i.length;)(c[u]===null||c[u]===void 0)&&(c[u]=i[u]);i=c,p?hs(p,l)(...c):a(null,...c);}}function r(i){if(typeof i!="function")throw new TypeError("Expected `middelware` to be a function, not "+i);return e.push(i),t}}function hs(e,t){let n;return r;function r(...a){let l=e.length>a.length,s;l&&a.push(i);try{s=e.apply(this,a);}catch(c){let p=c;if(l&&n)throw p;return i(p)}l||(s&&s.then&&typeof s.then=="function"?s.then(o,i):s instanceof Error?i(s):o(s));}function i(a,...l){n||(n=true,t(a,...l));}function o(a){i(null,a);}}var Oe={basename:zd,dirname:Sd,extname:Cd,join:Ed,sep:"/"};function zd(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');cn(e);let n=0,r=-1,i=e.length,o;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else r<0&&(o=true,r=i+1);return r<0?"":e.slice(n,r)}if(t===e)return "";let a=-1,l=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else a<0&&(o=true,a=i+1),l>-1&&(e.codePointAt(i)===t.codePointAt(l--)?l<0&&(r=i):(l=-1,r=a));return n===r?r=a:r<0&&(r=e.length),e.slice(n,r)}function Sd(e){if(cn(e),e.length===0)return ".";let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||(r=true);return t<0?e.codePointAt(0)===47?"/":".":t===1&&e.codePointAt(0)===47?"//":e.slice(0,t)}function Cd(e){cn(e);let t=e.length,n=-1,r=0,i=-1,o=0,a;for(;t--;){let l=e.codePointAt(t);if(l===47){if(a){r=t+1;break}continue}n<0&&(a=true,n=t+1),l===46?i<0?i=t:o!==1&&(o=1):i>-1&&(o=-1);}return i<0||n<0||o===0||o===1&&i===n-1&&i===r+1?"":e.slice(i,n)}function Ed(...e){let t=-1,n;for(;++t<e.length;)cn(e[t]),e[t]&&(n=n===void 0?e[t]:n+"/"+e[t]);return n===void 0?".":Ad(n)}function Ad(e){cn(e);let t=e.codePointAt(0)===47,n=Id(e,!t);return n.length===0&&!t&&(n="."),n.length>0&&e.codePointAt(e.length-1)===47&&(n+="/"),t?"/"+n:n}function Id(e,t){let n="",r=0,i=-1,o=0,a=-1,l,s;for(;++a<=e.length;){if(a<e.length)l=e.codePointAt(a);else {if(l===47)break;l=47;}if(l===47){if(!(i===a-1||o===1))if(i!==a-1&&o===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(s=n.lastIndexOf("/"),s!==n.length-1){s<0?(n="",r=0):(n=n.slice(0,s),r=n.length-1-n.lastIndexOf("/")),i=a,o=0;continue}}else if(n.length>0){n="",r=0,i=a,o=0;continue}}t&&(n=n.length>0?n+"/..":"..",r=2);}else n.length>0?n+="/"+e.slice(i+1,a):n=e.slice(i+1,a),r=a-i-1;i=a,o=0;}else l===46&&o>-1?o++:o=-1;}return n}function cn(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}var gs={cwd:Td};function Td(){return "/"}function Lt(e){return !!(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function vs(e){if(typeof e=="string")e=new URL(e);else if(!Lt(e)){let t=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if(e.protocol!=="file:"){let t=new TypeError("The URL must be of scheme file");throw t.code="ERR_INVALID_URL_SCHEME",t}return Ld(e)}function Ld(e){if(e.hostname!==""){let r=new TypeError('File URL host must be "localhost" or empty on darwin');throw r.code="ERR_INVALID_FILE_URL_HOST",r}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let r=t.codePointAt(n+2);if(r===70||r===102){let i=new TypeError("File URL path must not include encoded / characters");throw i.code="ERR_INVALID_FILE_URL_PATH",i}}return decodeURIComponent(t)}var yi=["history","path","basename","stem","extname","dirname"],zt=class{constructor(t){let n;t?Lt(t)?n={path:t}:typeof t=="string"||Pd(t)?n={value:t}:n=t:n={},this.cwd="cwd"in n?"":gs.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let r=-1;for(;++r<yi.length;){let o=yi[r];o in n&&n[o]!==void 0&&n[o]!==null&&(this[o]=o==="history"?[...n[o]]:n[o]);}let i;for(i in n)yi.includes(i)||(this[i]=n[i]);}get basename(){return typeof this.path=="string"?Oe.basename(this.path):void 0}set basename(t){xi(t,"basename"),bi(t,"basename"),this.path=Oe.join(this.dirname||"",t);}get dirname(){return typeof this.path=="string"?Oe.dirname(this.path):void 0}set dirname(t){ys(this.basename,"dirname"),this.path=Oe.join(t||"",this.basename);}get extname(){return typeof this.path=="string"?Oe.extname(this.path):void 0}set extname(t){if(bi(t,"extname"),ys(this.dirname,"extname"),t){if(t.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(t.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=Oe.join(this.dirname,this.stem+(t||""));}get path(){return this.history[this.history.length-1]}set path(t){Lt(t)&&(t=vs(t)),xi(t,"path"),this.path!==t&&this.history.push(t);}get stem(){return typeof this.path=="string"?Oe.basename(this.path,this.extname):void 0}set stem(t){xi(t,"stem"),bi(t,"stem"),this.path=Oe.join(this.dirname||"",t+(this.extname||""));}fail(t,n,r){let i=this.message(t,n,r);throw i.fatal=true,i}info(t,n,r){let i=this.message(t,n,r);return i.fatal=void 0,i}message(t,n,r){let i=new ce(t,n,r);return this.path&&(i.name=this.path+":"+i.name,i.file=this.path),i.fatal=false,this.messages.push(i),i}toString(t){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(t||void 0).decode(this.value)}};function bi(e,t){if(e&&e.includes(Oe.sep))throw new Error("`"+t+"` cannot be a path: did not expect `"+Oe.sep+"`")}function xi(e,t){if(!e)throw new Error("`"+t+"` cannot be empty")}function ys(e,t){if(!e)throw new Error("Setting `"+t+"` requires `path` to be set too")}function Pd(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var bs=(function(e){let r=this.constructor.prototype,i=r[e],o=function(){return i.apply(o,arguments)};return Object.setPrototypeOf(o,r),o});var Md={}.hasOwnProperty,zi=class e extends bs{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=vi();}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let r=this.attachers[n];t.use(...r);}return t.data((0, lr.default)(true,{},this.namespace)),t}data(t,n){return typeof t=="string"?arguments.length===2?(_i("data",this.frozen),this.namespace[t]=n,this):Md.call(this.namespace,t)&&this.namespace[t]||void 0:t?(_i("data",this.frozen),this.namespace=t,this):this.namespace}freeze(){if(this.frozen)return this;let t=this;for(;++this.freezeIndex<this.attachers.length;){let[n,...r]=this.attachers[this.freezeIndex];if(r[0]===false)continue;r[0]===true&&(r[0]=void 0);let i=n.call(t,...r);typeof i=="function"&&this.transformers.use(i);}return this.frozen=true,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(t){this.freeze();let n=ar(t),r=this.parser||this.Parser;return wi("parse",r),r(String(n),n)}process(t,n){let r=this;return this.freeze(),wi("process",this.parser||this.Parser),ki("process",this.compiler||this.Compiler),n?i(void 0,n):new Promise(i);function i(o,a){let l=ar(t),s=r.parse(l);r.run(s,l,function(p,u,f){if(p||!u||!f)return c(p);let d=u,m=r.stringify(d,f);Rd(m)?f.value=m:f.result=m,c(p,f);});function c(p,u){p||!u?a(p):o?o(u):n(void 0,u);}}}processSync(t){let n=false,r;return this.freeze(),wi("processSync",this.parser||this.Parser),ki("processSync",this.compiler||this.Compiler),this.process(t,i),ws("processSync","process",n),r;function i(o,a){n=true,gi(o),r=a;}}run(t,n,r){xs(t),this.freeze();let i=this.transformers;return !r&&typeof n=="function"&&(r=n,n=void 0),r?o(void 0,r):new Promise(o);function o(a,l){let s=ar(n);i.run(t,s,c);function c(p,u,f){let d=u||t;p?l(p):a?a(d):r(void 0,d,f);}}}runSync(t,n){let r=false,i;return this.run(t,n,o),ws("runSync","run",r),i;function o(a,l){gi(a),i=l,r=true;}}stringify(t,n){this.freeze();let r=ar(n),i=this.compiler||this.Compiler;return ki("stringify",i),xs(t),i(t,r)}use(t,...n){let r=this.attachers,i=this.namespace;if(_i("use",this.frozen),t!=null)if(typeof t=="function")s(t,n);else if(typeof t=="object")Array.isArray(t)?l(t):a(t);else throw new TypeError("Expected usable value, not `"+t+"`");return this;function o(c){if(typeof c=="function")s(c,[]);else if(typeof c=="object")if(Array.isArray(c)){let[p,...u]=c;s(p,u);}else a(c);else throw new TypeError("Expected usable value, not `"+c+"`")}function a(c){if(!("plugins"in c)&&!("settings"in c))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");l(c.plugins),c.settings&&(i.settings=(0, lr.default)(true,i.settings,c.settings));}function l(c){let p=-1;if(c!=null)if(Array.isArray(c))for(;++p<c.length;){let u=c[p];o(u);}else throw new TypeError("Expected a list of plugins, not `"+c+"`")}function s(c,p){let u=-1,f=-1;for(;++u<r.length;)if(r[u][0]===c){f=u;break}if(f===-1)r.push([c,...p]);else if(p.length>0){let[d,...m]=p,v=r[f][1];sn(v)&&sn(d)&&(d=(0, lr.default)(true,v,d)),r[f]=[c,d,...m];}}}},Si=new zi().freeze();function wi(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function ki(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function _i(e,t){if(t)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function xs(e){if(!sn(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function ws(e,t,n){if(!n)throw new Error("`"+e+"` finished async. Use `"+t+"` instead")}function ar(e){return Nd(e)?e:new zt(e)}function Nd(e){return !!(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function Rd(e){return typeof e=="string"||Dd(e)}function Dd(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Od="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",ks=[],_s={allowDangerousHtml:true},Fd=/^(https?|ircs?|mailto|xmpp)$/i,Ud=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function Ci(e){let t=Bd(e),n=Vd(e);return Hd(t.runSync(t.parse(n),n),e)}function Bd(e){let t=e.rehypePlugins||ks,n=e.remarkPlugins||ks,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,..._s}:_s;return Si().use(Gn).use(n).use(ir,r).use(t)}function Vd(e){let t=e.children||"",n=new zt;return typeof t=="string"?n.value=t:(void 0),n}function Hd(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,o=t.disallowedElements,a=t.skipHtml,l=t.unwrapDisallowed,s=t.urlTransform||zs;for(let p of Ud)Object.hasOwn(t,p.from)&&(""+p.from+(p.to?"use `"+p.to+"` instead":"remove it")+Od+p.id,void 0);return t.className&&(e={type:"element",tagName:"div",properties:{className:t.className},children:e.type==="root"?e.children:[e]}),_t(e,c),$r(e,{Fragment:ke,components:i,ignoreInvalidStyle:true,jsx:y,jsxs:y,passKeys:true,passNode:true});function c(p,u,f){if(p.type==="raw"&&f&&typeof u=="number")return a?f.children.splice(u,1):f.children[u]={type:"text",value:p.value},u;if(p.type==="element"){let d;for(d in Zt)if(Object.hasOwn(Zt,d)&&Object.hasOwn(p.properties,d)){let m=p.properties[d],v=Zt[d];(v===null||v.includes(p.tagName))&&(p.properties[d]=s(String(m||""),d,p));}}if(p.type==="element"){let d=n?!n.includes(p.tagName):o?o.includes(p.tagName):false;if(!d&&r&&typeof u=="number"&&(d=!r(p,u,f)),d&&f&&typeof u=="number")return l&&p.children?f.children.splice(u,1,...p.children):f.children.splice(u,1),u}}}function zs(e){let t=e.indexOf(":"),n=e.indexOf("?"),r=e.indexOf("#"),i=e.indexOf("/");return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||Fd.test(e.slice(0,t))?e:""}function Ei(e,t){let n=String(e);if(typeof t!="string")throw new TypeError("Expected character");let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function Ai(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function Ii(e,t,n){let i=at((n||{}).ignore||[]),o=jd(t),a=-1;for(;++a<o.length;)ln(e,"text",l);function l(c,p){let u=-1,f;for(;++u<p.length;){let d=p[u],m=f?f.children:void 0;if(i(d,m?m.indexOf(d):void 0,f))return;f=d;}if(f)return s(c,p)}function s(c,p){let u=p[p.length-1],f=o[a][0],d=o[a][1],m=0,w=u.children.indexOf(c),b=false,S=[];f.lastIndex=0;let z=f.exec(c.value);for(;z;){let T=z.index,P={index:z.index,input:z.input,stack:[...p,c]},x=d(...z,P);if(typeof x=="string"&&(x=x.length>0?{type:"text",value:x}:void 0),x===false?f.lastIndex=T+1:(m!==T&&S.push({type:"text",value:c.value.slice(m,T)}),Array.isArray(x)?S.push(...x):x&&S.push(x),m=T+z[0].length,b=true),!f.global)break;z=f.exec(c.value);}return b?(m<c.value.length&&S.push({type:"text",value:c.value.slice(m)}),u.children.splice(w,1,...S)):S=[c],w+S.length}}function jd(e){let t=[];if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let i=n[r];t.push([$d(i[0]),Wd(i[1])]);}return t}function $d(e){return typeof e=="string"?new RegExp(Ai(e),"g"):e}function Wd(e){return typeof e=="function"?e:function(){return e}}var Ti="phrasing",Li=["autolink","link","image","label"];function Mi(){return {transforms:[Jd],enter:{literalAutolink:qd,literalAutolinkEmail:Pi,literalAutolinkHttp:Pi,literalAutolinkWww:Pi},exit:{literalAutolink:Xd,literalAutolinkEmail:Gd,literalAutolinkHttp:Kd,literalAutolinkWww:Yd}}}function Ni(){return {unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:Ti,notInConstruct:Li},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:Ti,notInConstruct:Li},{character:":",before:"[ps]",after:"\\/",inConstruct:Ti,notInConstruct:Li}]}}function qd(e){this.enter({type:"link",title:null,url:"",children:[]},e);}function Pi(e){this.config.enter.autolinkProtocol.call(this,e);}function Kd(e){this.config.exit.autolinkProtocol.call(this,e);}function Yd(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url="http://"+this.sliceSerialize(e);}function Gd(e){this.config.exit.autolinkEmail.call(this,e);}function Xd(e){this.exit(e);}function Jd(e){Ii(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,Qd],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,Zd]],{ignore:["link","linkReference"]});}function Qd(e,t,n,r,i){let o="";if(!Ss(i)||(/^w/i.test(t)&&(n=t+n,t="",o="http://"),!em(n)))return  false;let a=tm(n+r);if(!a[0])return  false;let l={type:"link",title:null,url:o+t+a[0],children:[{type:"text",value:t+a[0]}]};return a[1]?[l,{type:"text",value:a[1]}]:l}function Zd(e,t,n,r){return !Ss(r,true)||/[-\d_]$/.test(n)?false:{type:"link",title:null,url:"mailto:"+t+"@"+n,children:[{type:"text",value:t+"@"+n}]}}function em(e){let t=e.split(".");return !(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function tm(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return [e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(")"),i=Ei(e,"("),o=Ei(e,")");for(;r!==-1&&i>o;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(")"),o++;return [e,n]}function Ss(e,t){let n=e.input.charCodeAt(e.index-1);return (e.index===0||Ve(n)||vt(n))&&(!t||n!==47)}Cs.peek=um;function nm(){this.buffer();}function rm(e){this.enter({type:"footnoteReference",identifier:"",label:""},e);}function im(){this.buffer();}function om(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e);}function am(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ye(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function lm(e){this.exit(e);}function sm(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ye(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function cm(e){this.exit(e);}function um(){return "["}function Cs(e,t,n,r){let i=n.createTracker(r),o=i.move("[^"),a=n.enter("footnoteReference"),l=n.enter("reference");return o+=i.move(n.safe(n.associationId(e),{after:"]",before:o})),l(),a(),o+=i.move("]"),o}function Ri(){return {enter:{gfmFootnoteCallString:nm,gfmFootnoteCall:rm,gfmFootnoteDefinitionLabelString:im,gfmFootnoteDefinition:om},exit:{gfmFootnoteCallString:am,gfmFootnoteCall:lm,gfmFootnoteDefinitionLabelString:sm,gfmFootnoteDefinition:cm}}}function Di(e){let t=false;return e&&e.firstLineBlank&&(t=true),{handlers:{footnoteDefinition:n,footnoteReference:Cs},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(r,i,o,a){let l=o.createTracker(a),s=l.move("[^"),c=o.enter("footnoteDefinition"),p=o.enter("label");return s+=l.move(o.safe(o.associationId(r),{before:s,after:"]"})),p(),s+=l.move("]:"),r.children&&r.children.length>0&&(l.shift(4),s+=l.move((t?`
`:" ")+o.indentLines(o.containerFlow(r,l.current()),t?Es:pm))),c(),s}}function pm(e,t,n){return t===0?e:Es(e,t,n)}function Es(e,t,n){return (n?"":"    ")+e}var fm=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];As.peek=hm;function Oi(){return {canContainEols:["delete"],enter:{strikethrough:dm},exit:{strikethrough:mm}}}function Fi(){return {unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:fm}],handlers:{delete:As}}}function dm(e){this.enter({type:"delete",children:[]},e);}function mm(e){this.exit(e);}function As(e,t,n,r){let i=n.createTracker(r),o=n.enter("strikethrough"),a=i.move("~~");return a+=n.containerPhrasing(e,{...i.current(),before:a,after:"~"}),a+=i.move("~~"),o(),a}function hm(){return "~"}function gm(e){return e.length}function Ts(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||gm,o=[],a=[],l=[],s=[],c=0,p=-1;for(;++p<e.length;){let v=[],w=[],b=-1;for(e[p].length>c&&(c=e[p].length);++b<e[p].length;){let S=vm(e[p][b]);if(n.alignDelimiters!==false){let z=i(S);w[b]=z,(s[b]===void 0||z>s[b])&&(s[b]=z);}v.push(S);}a[p]=v,l[p]=w;}let u=-1;if(typeof r=="object"&&"length"in r)for(;++u<c;)o[u]=Is(r[u]);else {let v=Is(r);for(;++u<c;)o[u]=v;}u=-1;let f=[],d=[];for(;++u<c;){let v=o[u],w="",b="";v===99?(w=":",b=":"):v===108?w=":":v===114&&(b=":");let S=n.alignDelimiters===false?1:Math.max(1,s[u]-w.length-b.length),z=w+"-".repeat(S)+b;n.alignDelimiters!==false&&(S=w.length+S+b.length,S>s[u]&&(s[u]=S),d[u]=S),f[u]=z;}a.splice(1,0,f),l.splice(1,0,d),p=-1;let m=[];for(;++p<a.length;){let v=a[p],w=l[p];u=-1;let b=[];for(;++u<c;){let S=v[u]||"",z="",T="";if(n.alignDelimiters!==false){let P=s[u]-(w[u]||0),x=o[u];x===114?z=" ".repeat(P):x===99?P%2?(z=" ".repeat(P/2+.5),T=" ".repeat(P/2-.5)):(z=" ".repeat(P/2),T=z):T=" ".repeat(P);}n.delimiterStart!==false&&!u&&b.push("|"),n.padding!==false&&!(n.alignDelimiters===false&&S==="")&&(n.delimiterStart!==false||u)&&b.push(" "),n.alignDelimiters!==false&&b.push(z),b.push(S),n.alignDelimiters!==false&&b.push(T),n.padding!==false&&b.push(" "),(n.delimiterEnd!==false||u!==c-1)&&b.push("|");}m.push(n.delimiterEnd===false?b.join("").replace(/ +$/,""):b.join(""));}return m.join(`
`)}function vm(e){return e==null?"":String(e)}function Is(e){let t=typeof e=="string"?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function Ls(e,t,n,r){let i=n.enter("blockquote"),o=n.createTracker(r);o.move("> "),o.shift(2);let a=n.indentLines(n.containerFlow(e,o.current()),ym);return i(),a}function ym(e,t,n){return ">"+(n?"":" ")+e}function Ms(e,t){return Ps(e,t.inConstruct,true)&&!Ps(e,t.notInConstruct,false)}function Ps(e,t,n){if(typeof t=="string"&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return  true;return  false}function Ui(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&Ms(n.stack,n.unsafe[i]))return /[ \t]/.test(r.before)?"":" ";return `\\
`}function Ns(e,t){let n=String(e),r=n.indexOf(t),i=r,o=0,a=0;if(typeof t!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===i?++o>a&&(a=o):o=1,i=r+t.length,r=n.indexOf(t,i);return a}function Rs(e,t){return !!(t.options.fences===false&&e.value&&!e.lang&&/[^ \r\n]/.test(e.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function Ds(e){let t=e.options.fence||"`";if(t!=="`"&&t!=="~")throw new Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function Os(e,t,n,r){let i=Ds(n),o=e.value||"",a=i==="`"?"GraveAccent":"Tilde";if(Rs(e,n)){let u=n.enter("codeIndented"),f=n.indentLines(o,bm);return u(),f}let l=n.createTracker(r),s=i.repeat(Math.max(Ns(o,i)+1,3)),c=n.enter("codeFenced"),p=l.move(s);if(e.lang){let u=n.enter(`codeFencedLang${a}`);p+=l.move(n.safe(e.lang,{before:p,after:" ",encode:["`"],...l.current()})),u();}if(e.lang&&e.meta){let u=n.enter(`codeFencedMeta${a}`);p+=l.move(" "),p+=l.move(n.safe(e.meta,{before:p,after:`
`,encode:["`"],...l.current()})),u();}return p+=l.move(`
`),o&&(p+=l.move(o+`
`)),p+=l.move(s),c(),p}function bm(e,t,n){return (n?"":"    ")+e}function Pt(e){let t=e.options.quote||'"';if(t!=='"'&&t!=="'")throw new Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function Fs(e,t,n,r){let i=Pt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("definition"),l=n.enter("label"),s=n.createTracker(r),c=s.move("[");return c+=s.move(n.safe(n.associationId(e),{before:c,after:"]",...s.current()})),c+=s.move("]: "),l(),!e.url||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),c+=s.move("<"),c+=s.move(n.safe(e.url,{before:c,after:">",...s.current()})),c+=s.move(">")):(l=n.enter("destinationRaw"),c+=s.move(n.safe(e.url,{before:c,after:e.title?" ":`
`,...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),c+=s.move(" "+i),c+=s.move(n.safe(e.title,{before:c,after:i,...s.current()})),c+=s.move(i),l()),a(),c}function Us(e){let t=e.options.emphasis||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function lt(e){return "&#x"+e.toString(16).toUpperCase()+";"}function Mt(e,t,n){let r=Xe(e),i=Xe(t);return r===void 0?i===void 0?n==="_"?{inside:true,outside:true}:{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:true}:r===1?i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:false}:i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:false}:{inside:false,outside:false}}Bi.peek=xm;function Bi(e,t,n,r){let i=Us(n),o=n.enter("emphasis"),a=n.createTracker(r),l=a.move(i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),c=s.charCodeAt(0),p=Mt(r.before.charCodeAt(r.before.length-1),c,i);p.inside&&(s=lt(c)+s.slice(1));let u=s.charCodeAt(s.length-1),f=Mt(r.after.charCodeAt(0),u,i);f.inside&&(s=s.slice(0,-1)+lt(u));let d=a.move(i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+d}function xm(e,t,n){return n.options.emphasis||"*"}function Bs(e,t){let n=false;return _t(e,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return n=true,kt}),!!((!e.depth||e.depth<3)&&ht(e)&&(t.options.setext||n))}function Vs(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),o=n.createTracker(r);if(Bs(e,n)){let p=n.enter("headingSetext"),u=n.enter("phrasing"),f=n.containerPhrasing(e,{...o.current(),before:`
`,after:`
`});return u(),p(),f+`
`+(i===1?"=":"-").repeat(f.length-(Math.max(f.lastIndexOf("\r"),f.lastIndexOf(`
`))+1))}let a="#".repeat(i),l=n.enter("headingAtx"),s=n.enter("phrasing");o.move(a+" ");let c=n.containerPhrasing(e,{before:"# ",after:`
`,...o.current()});return /^[\t ]/.test(c)&&(c=lt(c.charCodeAt(0))+c.slice(1)),c=c?a+" "+c:a,n.options.closeAtx&&(c+=" "+a),s(),l(),c}Vi.peek=wm;function Vi(e){return e.value||""}function wm(){return "<"}Hi.peek=km;function Hi(e,t,n,r){let i=Pt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("image"),l=n.enter("label"),s=n.createTracker(r),c=s.move("![");return c+=s.move(n.safe(e.alt,{before:c,after:"]",...s.current()})),c+=s.move("]("),l(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),c+=s.move("<"),c+=s.move(n.safe(e.url,{before:c,after:">",...s.current()})),c+=s.move(">")):(l=n.enter("destinationRaw"),c+=s.move(n.safe(e.url,{before:c,after:e.title?" ":")",...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),c+=s.move(" "+i),c+=s.move(n.safe(e.title,{before:c,after:i,...s.current()})),c+=s.move(i),l()),c+=s.move(")"),a(),c}function km(){return "!"}ji.peek=_m;function ji(e,t,n,r){let i=e.referenceType,o=n.enter("imageReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("!["),c=n.safe(e.alt,{before:s,after:"]",...l.current()});s+=l.move(c+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let u=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!c||c!==u?s+=l.move(u+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function _m(){return "!"}$i.peek=zm;function $i(e,t,n){let r=e.value||"",i="`",o=-1;for(;new RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++o<n.unsafe.length;){let a=n.unsafe[o],l=n.compilePattern(a),s;if(a.atBreak)for(;s=l.exec(r);){let c=s.index;r.charCodeAt(c)===10&&r.charCodeAt(c-1)===13&&c--,r=r.slice(0,c)+" "+r.slice(s.index+1);}}return i+r+i}function zm(){return "`"}function Wi(e,t){let n=ht(e);return !!(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(n===e.url||"mailto:"+n===e.url)&&/^[a-z][a-z+.-]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}qi.peek=Sm;function qi(e,t,n,r){let i=Pt(n),o=i==='"'?"Quote":"Apostrophe",a=n.createTracker(r),l,s;if(Wi(e,n)){let p=n.stack;n.stack=[],l=n.enter("autolink");let u=a.move("<");return u+=a.move(n.containerPhrasing(e,{before:u,after:">",...a.current()})),u+=a.move(">"),l(),n.stack=p,u}l=n.enter("link"),s=n.enter("label");let c=a.move("[");return c+=a.move(n.containerPhrasing(e,{before:c,after:"](",...a.current()})),c+=a.move("]("),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter("destinationLiteral"),c+=a.move("<"),c+=a.move(n.safe(e.url,{before:c,after:">",...a.current()})),c+=a.move(">")):(s=n.enter("destinationRaw"),c+=a.move(n.safe(e.url,{before:c,after:e.title?" ":")",...a.current()}))),s(),e.title&&(s=n.enter(`title${o}`),c+=a.move(" "+i),c+=a.move(n.safe(e.title,{before:c,after:i,...a.current()})),c+=a.move(i),s()),c+=a.move(")"),l(),c}function Sm(e,t,n){return Wi(e,n)?"<":"["}Ki.peek=Cm;function Ki(e,t,n,r){let i=e.referenceType,o=n.enter("linkReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("["),c=n.containerPhrasing(e,{before:s,after:"]",...l.current()});s+=l.move(c+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let u=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!c||c!==u?s+=l.move(u+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Cm(){return "["}function Nt(e){let t=e.options.bullet||"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function Hs(e){let t=Nt(e),n=e.options.bulletOther;if(!n)return t==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw new Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function js(e){let t=e.options.bulletOrdered||".";if(t!=="."&&t!==")")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function sr(e){let t=e.options.rule||"*";if(t!=="*"&&t!=="-"&&t!=="_")throw new Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function $s(e,t,n,r){let i=n.enter("list"),o=n.bulletCurrent,a=e.ordered?js(n):Nt(n),l=e.ordered?a==="."?")":".":Hs(n),s=t&&n.bulletLastUsed?a===n.bulletLastUsed:false;if(!e.ordered){let p=e.children?e.children[0]:void 0;if((a==="*"||a==="-")&&p&&(!p.children||!p.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(s=true),sr(n)===a&&p){let u=-1;for(;++u<e.children.length;){let f=e.children[u];if(f&&f.type==="listItem"&&f.children&&f.children[0]&&f.children[0].type==="thematicBreak"){s=true;break}}}}s&&(a=l),n.bulletCurrent=a;let c=n.containerFlow(e,r);return n.bulletLastUsed=a,n.bulletCurrent=o,i(),c}function Ws(e){let t=e.options.listItemIndent||"one";if(t!=="tab"&&t!=="one"&&t!=="mixed")throw new Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function qs(e,t,n,r){let i=Ws(n),o=n.bulletCurrent||Nt(n);t&&t.type==="list"&&t.ordered&&(o=(typeof t.start=="number"&&t.start>-1?t.start:1)+(n.options.incrementListMarker===false?0:t.children.indexOf(e))+o);let a=o.length+1;(i==="tab"||i==="mixed"&&(t&&t.type==="list"&&t.spread||e.spread))&&(a=Math.ceil(a/4)*4);let l=n.createTracker(r);l.move(o+" ".repeat(a-o.length)),l.shift(a);let s=n.enter("listItem"),c=n.indentLines(n.containerFlow(e,l.current()),p);return s(),c;function p(u,f,d){return f?(d?"":" ".repeat(a))+u:(d?o:o+" ".repeat(a-o.length))+u}}function Ks(e,t,n,r){let i=n.enter("paragraph"),o=n.enter("phrasing"),a=n.containerPhrasing(e,r);return o(),i(),a}var Yi=at(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function Ys(e,t,n,r){return (e.children.some(function(a){return Yi(a)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function Gs(e){let t=e.options.strong||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}Gi.peek=Em;function Gi(e,t,n,r){let i=Gs(n),o=n.enter("strong"),a=n.createTracker(r),l=a.move(i+i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),c=s.charCodeAt(0),p=Mt(r.before.charCodeAt(r.before.length-1),c,i);p.inside&&(s=lt(c)+s.slice(1));let u=s.charCodeAt(s.length-1),f=Mt(r.after.charCodeAt(0),u,i);f.inside&&(s=s.slice(0,-1)+lt(u));let d=a.move(i+i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+d}function Em(e,t,n){return n.options.strong||"*"}function Xs(e,t,n,r){return n.safe(e.value,r)}function Js(e){let t=e.options.ruleRepetition||3;if(t<3)throw new Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function Qs(e,t,n){let r=(sr(n)+(n.options.ruleSpaces?" ":"")).repeat(Js(n));return n.options.ruleSpaces?r.slice(0,-1):r}var un={blockquote:Ls,break:Ui,code:Os,definition:Fs,emphasis:Bi,hardBreak:Ui,heading:Vs,html:Vi,image:Hi,imageReference:ji,inlineCode:$i,link:qi,linkReference:Ki,list:$s,listItem:qs,paragraph:Ks,root:Ys,strong:Gi,text:Xs,thematicBreak:Qs};function Ji(){return {enter:{table:Am,tableData:Zs,tableHeader:Zs,tableRow:Tm},exit:{codeText:Lm,table:Im,tableData:Xi,tableHeader:Xi,tableRow:Xi}}}function Am(e){let t=e._align;this.enter({type:"table",align:t.map(function(n){return n==="none"?null:n}),children:[]},e),this.data.inTable=true;}function Im(e){this.exit(e),this.data.inTable=void 0;}function Tm(e){this.enter({type:"tableRow",children:[]},e);}function Xi(e){this.exit(e);}function Zs(e){this.enter({type:"tableCell",children:[]},e);}function Lm(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,Pm));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e);}function Pm(e,t){return t==="|"?t:e}function Qi(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,o=n?" ":"|";return {unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:true,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:true,character:":",after:"-"},{atBreak:true,character:"-",after:"[:|-]"}],handlers:{inlineCode:f,table:a,tableCell:s,tableRow:l}};function a(d,m,v,w){return c(p(d,v,w),d.align)}function l(d,m,v,w){let b=u(d,v,w),S=c([b]);return S.slice(0,S.indexOf(`
`))}function s(d,m,v,w){let b=v.enter("tableCell"),S=v.enter("phrasing"),z=v.containerPhrasing(d,{...w,before:o,after:o});return S(),b(),z}function c(d,m){return Ts(d,{align:m,alignDelimiters:r,padding:n,stringLength:i})}function p(d,m,v){let w=d.children,b=-1,S=[],z=m.enter("table");for(;++b<w.length;)S[b]=u(w[b],m,v);return z(),S}function u(d,m,v){let w=d.children,b=-1,S=[],z=m.enter("tableRow");for(;++b<w.length;)S[b]=s(w[b],d,m,v);return z(),S}function f(d,m,v){let w=un.inlineCode(d,m,v);return v.stack.includes("tableCell")&&(w=w.replace(/\|/g,"\\$&")),w}}function Zi(){return {exit:{taskListCheckValueChecked:ec,taskListCheckValueUnchecked:ec,paragraph:Mm}}}function eo(){return {unsafe:[{atBreak:true,character:"-",after:"[:|-]"}],handlers:{listItem:Nm}}}function ec(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type==="taskListCheckValueChecked";}function Mm(e){let t=this.stack[this.stack.length-2];if(t&&t.type==="listItem"&&typeof t.checked=="boolean"){let n=this.stack[this.stack.length-1];n.type;let r=n.children[0];if(r&&r.type==="text"){let i=t.children,o=-1,a;for(;++o<i.length;){let l=i[o];if(l.type==="paragraph"){a=l;break}}a===n&&(r.value=r.value.slice(1),r.value.length===0?n.children.shift():n.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,n.position.start=Object.assign({},r.position.start)));}}this.exit(e);}function Nm(e,t,n,r){let i=e.children[0],o=typeof e.checked=="boolean"&&i&&i.type==="paragraph",a="["+(e.checked?"x":" ")+"] ",l=n.createTracker(r);o&&l.move(a);let s=un.listItem(e,t,n,{...r,...l.current()});return o&&(s=s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,c)),s;function c(p){return p+a}}function to(){return [Mi(),Ri(),Oi(),Ji(),Zi()]}function no(e){return {extensions:[Ni(),Di(e),Fi(),Qi(e),eo()]}}var Rm={tokenize:Bm,partial:true},tc={tokenize:Vm,partial:true},nc={tokenize:Hm,partial:true},rc={tokenize:jm,partial:true},Dm={tokenize:$m,partial:true},ic={name:"wwwAutolink",tokenize:Fm,previous:ac},oc={name:"protocolAutolink",tokenize:Um,previous:lc},Je={name:"emailAutolink",tokenize:Om,previous:sc},je={};function io(){return {text:je}}var St=48;for(;St<123;)je[St]=Je,St++,St===58?St=65:St===91&&(St=97);je[43]=Je;je[45]=Je;je[46]=Je;je[95]=Je;je[72]=[Je,oc];je[104]=[Je,oc];je[87]=[Je,ic];je[119]=[Je,ic];function Om(e,t,n){let r=this,i,o;return a;function a(u){return !ro(u)||!sc.call(r,r.previous)||oo(r.events)?n(u):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),l(u))}function l(u){return ro(u)?(e.consume(u),l):u===64?(e.consume(u),s):n(u)}function s(u){return u===46?e.check(Dm,p,c)(u):u===45||u===95||le(u)?(o=true,e.consume(u),s):p(u)}function c(u){return e.consume(u),i=true,s}function p(u){return o&&i&&fe(r.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),t(u)):n(u)}}function Fm(e,t,n){let r=this;return i;function i(a){return a!==87&&a!==119||!ac.call(r,r.previous)||oo(r.events)?n(a):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check(Rm,e.attempt(tc,e.attempt(nc,o),n),n)(a))}function o(a){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),t(a)}}function Um(e,t,n){let r=this,i="",o=false;return a;function a(u){return (u===72||u===104)&&lc.call(r,r.previous)&&!oo(r.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),i+=String.fromCodePoint(u),e.consume(u),l):n(u)}function l(u){if(fe(u)&&i.length<5)return i+=String.fromCodePoint(u),e.consume(u),l;if(u===58){let f=i.toLowerCase();if(f==="http"||f==="https")return e.consume(u),s}return n(u)}function s(u){return u===47?(e.consume(u),o?c:(o=true,s)):n(u)}function c(u){return u===null||gt(u)||K(u)||Ve(u)||vt(u)?n(u):e.attempt(tc,e.attempt(nc,p),n)(u)}function p(u){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),t(u)}}function Bm(e,t,n){let r=0;return i;function i(a){return (a===87||a===119)&&r<3?(r++,e.consume(a),i):a===46&&r===3?(e.consume(a),o):n(a)}function o(a){return a===null?n(a):t(a)}}function Vm(e,t,n){let r,i,o;return a;function a(c){return c===46||c===95?e.check(rc,s,l)(c):c===null||K(c)||Ve(c)||c!==45&&vt(c)?s(c):(o=true,e.consume(c),a)}function l(c){return c===95?r=true:(i=r,r=void 0),e.consume(c),a}function s(c){return i||r||!o?n(c):t(c)}}function Hm(e,t){let n=0,r=0;return i;function i(a){return a===40?(n++,e.consume(a),i):a===41&&r<n?o(a):a===33||a===34||a===38||a===39||a===41||a===42||a===44||a===46||a===58||a===59||a===60||a===63||a===93||a===95||a===126?e.check(rc,t,o)(a):a===null||K(a)||Ve(a)?t(a):(e.consume(a),i)}function o(a){return a===41&&r++,e.consume(a),i}}function jm(e,t,n){return r;function r(l){return l===33||l===34||l===39||l===41||l===42||l===44||l===46||l===58||l===59||l===63||l===95||l===126?(e.consume(l),r):l===38?(e.consume(l),o):l===93?(e.consume(l),i):l===60||l===null||K(l)||Ve(l)?t(l):n(l)}function i(l){return l===null||l===40||l===91||K(l)||Ve(l)?t(l):r(l)}function o(l){return fe(l)?a(l):n(l)}function a(l){return l===59?(e.consume(l),r):fe(l)?(e.consume(l),a):n(l)}}function $m(e,t,n){return r;function r(o){return e.consume(o),i}function i(o){return le(o)?n(o):t(o)}}function ac(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||K(e)}function lc(e){return !fe(e)}function sc(e){return !(e===47||ro(e))}function ro(e){return e===43||e===45||e===46||e===95||le(e)}function oo(e){let t=e.length,n=false;for(;t--;){let r=e[t][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){n=true;break}if(r._gfmAutolinkLiteralWalkedInto){n=false;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=true),n}var Wm={tokenize:Qm,partial:true};function ao(){return {document:{91:{name:"gfmFootnoteDefinition",tokenize:Gm,continuation:{tokenize:Xm},exit:Jm}},text:{91:{name:"gfmFootnoteCall",tokenize:Ym},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:qm,resolveTo:Km}}}}function qm(e,t,n){let r=this,i=r.events.length,o=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a;for(;i--;){let s=r.events[i][1];if(s.type==="labelImage"){a=s;break}if(s.type==="gfmFootnoteCall"||s.type==="labelLink"||s.type==="label"||s.type==="image"||s.type==="link")break}return l;function l(s){if(!a||!a._balanced)return n(s);let c=ye(r.sliceSerialize({start:a.end,end:r.now()}));return c.codePointAt(0)!==94||!o.includes(c.slice(1))?n(s):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(s),e.exit("gfmFootnoteCallLabelMarker"),t(s))}}function Km(e,t){let n=e.length;for(;n--;)if(e[n][1].type==="labelImage"&&e[n][0]==="enter"){e[n][1];break}e[n+1][1].type="data",e[n+3][1].type="gfmFootnoteCallLabelMarker";let i={type:"gfmFootnoteCall",start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},o={type:"gfmFootnoteCallMarker",start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};o.end.column++,o.end.offset++,o.end._bufferIndex++;let a={type:"gfmFootnoteCallString",start:Object.assign({},o.end),end:Object.assign({},e[e.length-1][1].start)},l={type:"chunkString",contentType:"string",start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],["enter",i,t],e[n+3],e[n+4],["enter",o,t],["exit",o,t],["enter",a,t],["enter",l,t],["exit",l,t],["exit",a,t],e[e.length-2],e[e.length-1],["exit",i,t]];return e.splice(n,e.length-n+1,...s),e}function Ym(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o=0,a;return l;function l(u){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(u),e.exit("gfmFootnoteCallLabelMarker"),s}function s(u){return u!==94?n(u):(e.enter("gfmFootnoteCallMarker"),e.consume(u),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",c)}function c(u){if(o>999||u===93&&!a||u===null||u===91||K(u))return n(u);if(u===93){e.exit("chunkString");let f=e.exit("gfmFootnoteCallString");return i.includes(ye(r.sliceSerialize(f)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(u),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),t):n(u)}return K(u)||(a=true),o++,e.consume(u),u===92?p:c}function p(u){return u===91||u===92||u===93?(e.consume(u),o++,c):c(u)}}function Gm(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o,a=0,l;return s;function s(m){return e.enter("gfmFootnoteDefinition")._container=true,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionLabelMarker"),c}function c(m){return m===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",p):n(m)}function p(m){if(a>999||m===93&&!l||m===null||m===91||K(m))return n(m);if(m===93){e.exit("chunkString");let v=e.exit("gfmFootnoteDefinitionLabelString");return o=ye(r.sliceSerialize(v)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),f}return K(m)||(l=true),a++,e.consume(m),m===92?u:p}function u(m){return m===91||m===92||m===93?(e.consume(m),a++,p):p(m)}function f(m){return m===58?(e.enter("definitionMarker"),e.consume(m),e.exit("definitionMarker"),i.includes(o)||i.push(o),R(e,d,"gfmFootnoteDefinitionWhitespace")):n(m)}function d(m){return t(m)}}function Xm(e,t,n){return e.check(He,t,e.attempt(Wm,t,n))}function Jm(e){e.exit("gfmFootnoteDefinition");}function Qm(e,t,n){let r=this;return R(e,i,"gfmFootnoteDefinitionIndent",5);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="gfmFootnoteDefinitionIndent"&&a[2].sliceSerialize(a[1],true).length===4?t(o):n(o)}}function lo(e){let n=(e||{}).singleTilde,r={name:"strikethrough",tokenize:o,resolveAll:i};return n==null&&(n=true),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function i(a,l){let s=-1;for(;++s<a.length;)if(a[s][0]==="enter"&&a[s][1].type==="strikethroughSequenceTemporary"&&a[s][1]._close){let c=s;for(;c--;)if(a[c][0]==="exit"&&a[c][1].type==="strikethroughSequenceTemporary"&&a[c][1]._open&&a[s][1].end.offset-a[s][1].start.offset===a[c][1].end.offset-a[c][1].start.offset){a[s][1].type="strikethroughSequence",a[c][1].type="strikethroughSequence";let p={type:"strikethrough",start:Object.assign({},a[c][1].start),end:Object.assign({},a[s][1].end)},u={type:"strikethroughText",start:Object.assign({},a[c][1].end),end:Object.assign({},a[s][1].start)},f=[["enter",p,l],["enter",a[c][1],l],["exit",a[c][1],l],["enter",u,l]],d=l.parser.constructs.insideSpan.null;d&&ue(f,f.length,0,it(d,a.slice(c+1,s),l)),ue(f,f.length,0,[["exit",u,l],["enter",a[s][1],l],["exit",a[s][1],l],["exit",p,l]]),ue(a,c-1,s-c+3,f),s=c+f.length-2;break}}for(s=-1;++s<a.length;)a[s][1].type==="strikethroughSequenceTemporary"&&(a[s][1].type="data");return a}function o(a,l,s){let c=this.previous,p=this.events,u=0;return f;function f(m){return c===126&&p[p.length-1][1].type!=="characterEscape"?s(m):(a.enter("strikethroughSequenceTemporary"),d(m))}function d(m){let v=Xe(c);if(m===126)return u>1?s(m):(a.consume(m),u++,d);if(u<2&&!n)return s(m);let w=a.exit("strikethroughSequenceTemporary"),b=Xe(m);return w._open=!b||b===2&&!!v,w._close=!v||v===2&&!!b,l(m)}}}var cr=class{constructor(){this.map=[];}add(t,n,r){Zm(this,t,n,r);}consume(t){if(this.map.sort(function(o,a){return o[0]-a[0]}),this.map.length===0)return;let n=this.map.length,r=[];for(;n>0;)n-=1,r.push(t.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),t.length=this.map[n][0];r.push(t.slice()),t.length=0;let i=r.pop();for(;i;){for(let o of i)t.push(o);i=r.pop();}this.map.length=0;}};function Zm(e,t,n,r){let i=0;if(!(n===0&&r.length===0)){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1;}e.map.push([t,n,r]);}}function cc(e,t){let n=false,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]==="enter")i[1].type==="tableContent"&&r.push(e[t+1][1].type==="tableDelimiterMarker"?"left":"none");else if(i[1].type==="tableContent"){if(e[t-1][1].type==="tableDelimiterMarker"){let o=r.length-1;r[o]=r[o]==="left"?"center":"right";}}else if(i[1].type==="tableDelimiterRow")break}else i[0]==="enter"&&i[1].type==="tableDelimiterRow"&&(n=true);t+=1;}return r}function so(){return {flow:{null:{name:"table",tokenize:eh,resolveAll:th}}}}function eh(e,t,n){let r=this,i=0,o=0,a;return l;function l(k){let Z=r.events.length-1;for(;Z>-1;){let j=r.events[Z][1].type;if(j==="lineEnding"||j==="linePrefix")Z--;else break}let G=Z>-1?r.events[Z][1].type:null,M=G==="tableHead"||G==="tableRow"?x:s;return M===x&&r.parser.lazy[r.now().line]?n(k):M(k)}function s(k){return e.enter("tableHead"),e.enter("tableRow"),c(k)}function c(k){return k===124||(a=true,o+=1),p(k)}function p(k){return k===null?n(k):I(k)?o>1?(o=0,r.interrupt=true,e.exit("tableRow"),e.enter("lineEnding"),e.consume(k),e.exit("lineEnding"),d):n(k):D(k)?R(e,p,"whitespace")(k):(o+=1,a&&(a=false,i+=1),k===124?(e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),a=true,p):(e.enter("data"),u(k)))}function u(k){return k===null||k===124||K(k)?(e.exit("data"),p(k)):(e.consume(k),k===92?f:u)}function f(k){return k===92||k===124?(e.consume(k),u):u(k)}function d(k){return r.interrupt=false,r.parser.lazy[r.now().line]?n(k):(e.enter("tableDelimiterRow"),a=false,D(k)?R(e,m,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(k):m(k))}function m(k){return k===45||k===58?w(k):k===124?(a=true,e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),v):P(k)}function v(k){return D(k)?R(e,w,"whitespace")(k):w(k)}function w(k){return k===58?(o+=1,a=true,e.enter("tableDelimiterMarker"),e.consume(k),e.exit("tableDelimiterMarker"),b):k===45?(o+=1,b(k)):k===null||I(k)?T(k):P(k)}function b(k){return k===45?(e.enter("tableDelimiterFiller"),S(k)):P(k)}function S(k){return k===45?(e.consume(k),S):k===58?(a=true,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(k),e.exit("tableDelimiterMarker"),z):(e.exit("tableDelimiterFiller"),z(k))}function z(k){return D(k)?R(e,T,"whitespace")(k):T(k)}function T(k){return k===124?m(k):k===null||I(k)?!a||i!==o?P(k):(e.exit("tableDelimiterRow"),e.exit("tableHead"),t(k)):P(k)}function P(k){return n(k)}function x(k){return e.enter("tableRow"),U(k)}function U(k){return k===124?(e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),U):k===null||I(k)?(e.exit("tableRow"),t(k)):D(k)?R(e,U,"whitespace")(k):(e.enter("data"),q(k))}function q(k){return k===null||k===124||K(k)?(e.exit("data"),U(k)):(e.consume(k),k===92?$:q)}function $(k){return k===92||k===124?(e.consume(k),q):q(k)}}function th(e,t){let n=-1,r=true,i=0,o=[0,0,0,0],a=[0,0,0,0],l=false,s=0,c,p,u,f=new cr;for(;++n<e.length;){let d=e[n],m=d[1];d[0]==="enter"?m.type==="tableHead"?(l=false,s!==0&&(uc(f,t,s,c,p),p=void 0,s=0),c={type:"table",start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[["enter",c,t]])):m.type==="tableRow"||m.type==="tableDelimiterRow"?(r=true,u=void 0,o=[0,0,0,0],a=[0,n+1,0,0],l&&(l=false,p={type:"tableBody",start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[["enter",p,t]])),i=m.type==="tableDelimiterRow"?2:p?3:1):i&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")?(r=false,a[2]===0&&(o[1]!==0&&(a[0]=a[1],u=ur(f,t,o,i,void 0,u),o=[0,0,0,0]),a[2]=n)):m.type==="tableCellDivider"&&(r?r=false:(o[1]!==0&&(a[0]=a[1],u=ur(f,t,o,i,void 0,u)),o=a,a=[o[1],n,0,0])):m.type==="tableHead"?(l=true,s=n):m.type==="tableRow"||m.type==="tableDelimiterRow"?(s=n,o[1]!==0?(a[0]=a[1],u=ur(f,t,o,i,n,u)):a[1]!==0&&(u=ur(f,t,a,i,n,u)),i=0):i&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")&&(a[3]=n);}for(s!==0&&uc(f,t,s,c,p),f.consume(t.events),n=-1;++n<t.events.length;){let d=t.events[n];d[0]==="enter"&&d[1].type==="table"&&(d[1]._align=cc(t.events,n));}return e}function ur(e,t,n,r,i,o){let a=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",l="tableContent";n[0]!==0&&(o.end=Object.assign({},Rt(t.events,n[0])),e.add(n[0],0,[["exit",o,t]]));let s=Rt(t.events,n[1]);if(o={type:a,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[["enter",o,t]]),n[2]!==0){let c=Rt(t.events,n[2]),p=Rt(t.events,n[3]),u={type:l,start:Object.assign({},c),end:Object.assign({},p)};if(e.add(n[2],0,[["enter",u,t]]),r!==2){let f=t.events[n[2]],d=t.events[n[3]];if(f[1].end=Object.assign({},d[1].end),f[1].type="chunkText",f[1].contentType="text",n[3]>n[2]+1){let m=n[2]+1,v=n[3]-n[2]-1;e.add(m,v,[]);}}e.add(n[3]+1,0,[["exit",u,t]]);}return i!==void 0&&(o.end=Object.assign({},Rt(t.events,i)),e.add(i,0,[["exit",o,t]]),o=void 0),o}function uc(e,t,n,r,i){let o=[],a=Rt(t.events,n);i&&(i.end=Object.assign({},a),o.push(["exit",i,t])),r.end=Object.assign({},a),o.push(["exit",r,t]),e.add(n+1,0,o);}function Rt(e,t){let n=e[t],r=n[0]==="enter"?"start":"end";return n[1][r]}var nh={name:"tasklistCheck",tokenize:rh};function co(){return {text:{91:nh}}}function rh(e,t,n){let r=this;return i;function i(s){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(s):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),o)}function o(s){return K(s)?(e.enter("taskListCheckValueUnchecked"),e.consume(s),e.exit("taskListCheckValueUnchecked"),a):s===88||s===120?(e.enter("taskListCheckValueChecked"),e.consume(s),e.exit("taskListCheckValueChecked"),a):n(s)}function a(s){return s===93?(e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),l):n(s)}function l(s){return I(s)?t(s):D(s)?e.check({tokenize:ih},t,n)(s):n(s)}}function ih(e,t,n){return R(e,r,"whitespace");function r(i){return i===null?n(i):t(i)}}function pc(e){return On([io(),ao(),lo(e),so(),co()])}var oh={};function pr(e){let t=this,n=e||oh,r=t.data(),i=r.micromarkExtensions||(r.micromarkExtensions=[]),o=r.fromMarkdownExtensions||(r.fromMarkdownExtensions=[]),a=r.toMarkdownExtensions||(r.toMarkdownExtensions=[]);i.push(pc(n)),o.push(to()),a.push(no(n));}var ah="c860a91-2026-12-26T18:01:50.627Z".split("-")[0],lh="https://chat.converzen.de",fc=()=>y("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:y("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.159 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"})}),dc=()=>y("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:y("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 18L18 6M6 6l12 12"})}),sh=()=>y("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:y("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"})}),ch=()=>y("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:y("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"})}),Dt=({custom:e,fallback:t,className:n})=>e?y("span",{className:n,dangerouslySetInnerHTML:{__html:e}}):t,uh=({title:e,subtitle:t,onClose:n,onClear:r,darkMode:i,icons:o,authControl:a,accessory:l})=>y("div",{className:`cvz-p-4 cvz-shadow-md cvz-flex cvz-justify-between cvz-items-start ${i?"cvz-bg-gradient-to-b cvz-from-gray-900 cvz-to-gray-800 cvz-text-white":"cvz-bg-gradient-to-b cvz-from-blue-600 cvz-to-blue-500 cvz-text-white"}`,children:[y("div",{className:"cvz-flex cvz-items-center cvz-gap-3",children:[y("div",{className:"cvz-relative",children:[y("div",{className:`cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-border-2 ${i?"cvz-border-gray-800":"cvz-border-blue-600"}`}),y("div",{className:"cvz-absolute cvz-top-0 cvz-left-0 cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-animate-ping cvz-opacity-75"})]}),y("div",{children:[y("h3",{className:"cvz-font-bold cvz-text-lg cvz-leading-tight",children:e}),t&&y("p",{className:`cvz-text-xs cvz-mt-0.5 ${i?"cvz-text-gray-300":"cvz-text-blue-100"}`,children:t})]})]}),y("div",{className:"cvz-flex cvz-gap-2 cvz-items-center",children:[l,a,y("button",{onClick:r,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Clear History",children:y(Dt,{custom:o?.clear,fallback:y(ch,{}),className:"cvz-w-5 cvz-h-5"})}),y("button",{onClick:n,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Close Chat",children:y(Dt,{custom:o?.close,fallback:y(dc,{}),className:"cvz-w-6 cvz-h-6"})})]})]}),ph=({content:e,enableMarkdown:t,darkMode:n})=>t?y("div",{className:"cvz-markdown-content",children:y(Ci,{remarkPlugins:[pr],components:{p:({children:r})=>y("p",{className:`cvz-mb-2 cvz-last:cvz-mb-0 ${n?"cvz-text-gray-100":""}`,children:r}),h1:({children:r})=>y("h1",{className:`cvz-text-xl cvz-font-bold cvz-mb-2 cvz-mt-4 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h2:({children:r})=>y("h2",{className:`cvz-text-lg cvz-font-bold cvz-mb-2 cvz-mt-3 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h3:({children:r})=>y("h3",{className:`cvz-text-base cvz-font-bold cvz-mb-1 cvz-mt-2 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),ul:({children:r})=>y("ul",{className:`cvz-list-disc cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),ol:({children:r})=>y("ol",{className:`cvz-list-decimal cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),li:({children:r})=>y("li",{className:"cvz-ml-2",children:r}),code:({children:r})=>y("code",{className:`cvz-px-1 cvz-py-0.5 cvz-rounded cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),pre:({children:r})=>y("pre",{className:`cvz-p-2 cvz-rounded cvz-overflow-x-auto cvz-mb-2 cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),blockquote:({children:r})=>y("blockquote",{className:`cvz-border-l-4 cvz-pl-3 cvz-italic cvz-mb-2 ${n?"cvz-border-gray-600 cvz-text-gray-300":"cvz-border-gray-300"}`,children:r}),strong:({children:r})=>y("strong",{className:"cvz-font-bold",children:r}),em:({children:r})=>y("em",{className:"cvz-italic",children:r}),a:({children:r,href:i})=>y("a",{href:i,className:`cvz-underline ${n?"cvz-text-blue-400 cvz-hover:cvz-text-blue-300":"cvz-text-blue-600 cvz-hover:cvz-text-blue-800"}`,target:"_blank",rel:"noopener noreferrer",children:r}),table:({children:r})=>y("div",{className:"cvz-overflow-x-auto cvz-mb-2",children:y("table",{className:`cvz-w-full cvz-text-sm cvz-border-collapse ${n?"cvz-text-gray-100":""}`,children:r})}),thead:({children:r})=>y("thead",{className:`${n?"cvz-bg-gray-700":"cvz-bg-gray-100"}`,children:r}),tbody:({children:r})=>y("tbody",{children:r}),tr:({children:r})=>y("tr",{className:`cvz-border-b ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:r}),th:({children:r})=>y("th",{className:`cvz-px-3 cvz-py-1.5 cvz-text-left cvz-font-semibold cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r}),td:({children:r})=>y("td",{className:`cvz-px-3 cvz-py-1.5 cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r})},children:e})}):Be("span",null,e),fh="Anzeige",dh=({cards:e,sponsoredLabel:t,darkMode:n})=>y("div",{className:"cvz-mt-2 cvz-flex cvz-flex-col cvz-gap-2","data-cvz-cards":true,children:e.map(r=>{let i=r.sponsored!==false;return y("a",{href:r.url,target:"_blank",rel:i?"sponsored noopener noreferrer":"noopener noreferrer",className:`cvz-flex cvz-gap-3 cvz-items-center cvz-p-2 cvz-rounded-xl cvz-border cvz-no-underline cvz-transition-colors ${n?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-bg-white cvz-border-gray-200 cvz-text-gray-800 hover:cvz-bg-gray-50"}`,children:[r.imageUrl&&y("img",{src:r.imageUrl,alt:"",loading:"lazy",className:"cvz-w-12 cvz-h-12 cvz-rounded-lg cvz-object-cover cvz-flex-shrink-0"}),y("span",{className:"cvz-flex cvz-flex-col cvz-min-w-0 cvz-text-xs",children:[i&&y("span",{className:`cvz-uppercase cvz-tracking-wide cvz-font-semibold ${n?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:t||fh}),y("span",{className:"cvz-font-semibold cvz-text-sm cvz-truncate",children:r.title}),r.description&&y("span",{className:n?"cvz-text-gray-300":"cvz-text-gray-600",children:r.description}),r.merchant&&y("span",{className:n?"cvz-text-gray-400":"cvz-text-gray-500",children:r.merchant})]})]},r.url)})}),mh=({messages:e,isStreaming:t,streamingMessage:n,thinkingMessage:r,activeToolCall:i,isFinalizingRef:o,messagesEndRef:a,enableMarkdown:l,darkMode:s,icons:c,sponsoredLabel:p,interruptedLabel:u})=>{let f=pt(null),[d,m]=de(true);return Ee(()=>{let v=f.current;if(!v)return;let w=()=>{let{scrollTop:b,scrollHeight:S,clientHeight:z}=v,T=S-b-z<100;m(T);};return v.addEventListener("scroll",w),()=>v.removeEventListener("scroll",w)},[]),Ee(()=>{d&&a.current&&a.current.scrollIntoView({behavior:"smooth"});},[e,n,r,i,d,a]),y("div",{ref:f,className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-4 cvz-space-y-4 ${s?"cvz-bg-gray-900 cvz-scrollbar-dark":"cvz-bg-gray-50 cvz-scrollbar-light"}`,children:[e.length===0&&!n&&y("div",{className:`cvz-flex cvz-flex-col cvz-items-center cvz-justify-center cvz-h-full cvz-space-y-2 ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:[y(Dt,{custom:c?.launcher,fallback:y(fc,{}),className:"cvz-w-6 cvz-h-6"}),y("p",{className:"cvz-text-sm",children:"Start a conversation"})]}),e.map(v=>y("div",{children:[y("div",{className:`cvz-flex ${v.role==="USER"?"cvz-justify-end":"cvz-justify-start"}`,children:y("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-text-sm cvz-shadow-sm ${v.role==="USER"?s?"cvz-bg-blue-500 cvz-text-white cvz-rounded-br-none":"cvz-bg-blue-600 cvz-text-white cvz-rounded-br-none":s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border cvz-border-gray-700 cvz-rounded-bl-none":"cvz-bg-white cvz-text-gray-800 cvz-border cvz-border-gray-100 cvz-rounded-bl-none"}`,children:y(ph,{content:v.content,enableMarkdown:l,darkMode:s})})}),v.role==="ASSISTANT"&&v.interrupted&&y("div",{className:`cvz-mt-1 cvz-ml-1 cvz-text-[11px] cvz-italic ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,"data-cvz-interrupted":true,children:u||"Interrupted"}),v.role==="ASSISTANT"&&v.cards&&v.cards.length>0&&y("div",{className:"cvz-flex cvz-justify-start",children:y("div",{className:"cvz-max-w-[85%] cvz-w-full",children:y(dh,{cards:v.cards,sponsoredLabel:p,darkMode:s})})})]},v.createdAt.toString())),t&&n&&!o.current&&y("div",{className:"cvz-flex cvz-justify-start",children:y("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-text-sm cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border-gray-700":"cvz-bg-white cvz-text-gray-800 cvz-border-gray-100"}`,children:n})}),t&&!n&&y("div",{className:"cvz-flex cvz-justify-start",children:y("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:i?y("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:["Calling ",i,"\u2026"]}):r?y("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:r}):y("div",{className:"cvz-flex cvz-space-x-1",children:[y("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"0ms"}}),y("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"150ms"}}),y("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"300ms"}})]})})}),y("div",{ref:a})]})},hh=({value:e,onChange:t,onSubmit:n,isLoading:r,placeholder:i,darkMode:o,icons:a,accessory:l})=>y("form",{onSubmit:n,className:`cvz-p-4 cvz-border-t ${o?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:[y("div",{className:"cvz-flex cvz-items-center cvz-gap-2",children:[l,y("div",{className:"cvz-relative cvz-flex cvz-items-center cvz-flex-1",children:[y("input",{type:"text",value:e,onChange:s=>t(s.target.value),placeholder:i,className:`cvz-w-full cvz-border cvz-text-sm cvz-rounded-full cvz-pl-4 cvz-pr-12 cvz-py-3 cvz-focus:cvz-outline-none cvz-focus:cvz-ring-1 cvz-transition-all ${o?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100 cvz-placeholder-gray-400 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500":"cvz-bg-gray-50 cvz-border-gray-200 cvz-text-gray-900 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500"}`}),y("button",{type:"submit",disabled:!e.trim()||r,className:`cvz-absolute cvz-right-2 cvz-p-2 cvz-text-white cvz-rounded-full cvz-disabled:cvz-opacity-50 cvz-transition-colors cvz-shadow-sm ${o?"cvz-bg-blue-500 cvz-hover:cvz-bg-blue-600 cvz-disabled:cvz-hover:cvz-bg-blue-500":"cvz-bg-blue-600 cvz-hover:cvz-bg-blue-700 cvz-disabled:cvz-hover:cvz-bg-blue-600"}`,children:y(Dt,{custom:a?.send,fallback:y(sh,{}),className:"cvz-w-5 cvz-h-5"})})]})]}),y("div",{className:"cvz-text-center cvz-mt-2",children:y("p",{className:`cvz-text-[10px] ${o?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:["Powered by ConverZen",y("span",{className:o?"cvz-text-gray-600":"cvz-text-gray-300",children:[" \xB7 ",ah]})]})})]}),mc=({config:e,core:t,headerAccessory:n,inputAccessory:r,inputNotice:i,footer:o})=>{let[a,l]=de(""),[s,c]=de(false),p=ia(e.endUserLabels),u=pt(null),f=async T=>{if(T?.preventDefault(),!a.trim()||t.isStreaming)return;let P=a;l(""),await t.sendMessage(P);},d=async()=>{window.confirm("Are you sure you want to clear your chat history?")&&await t.clearHistory();},m=la(e.style),v=sa(e.style),w=ca(e.style),b=ua(e.style,t.isOpen),S=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="bottom-left")||typeof e.style.position=="object"&&e.style.position.bottom,z=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="top-right")||typeof e.style.position=="object"&&e.style.position.right;return y("div",{className:"cvz-fixed cvz-z-[9999] cvz-font-sans",style:m,children:[y("div",{className:`
          cvz-absolute cvz-rounded-2xl cvz-shadow-2xl cvz-flex cvz-flex-col cvz-overflow-hidden
          cvz-transition-all cvz-duration-300
          ${e.darkMode?"cvz-bg-gray-800":"cvz-bg-white"}
          ${S?"cvz-bottom-20":"cvz-top-20"}
          ${z?"cvz-right-0":"cvz-left-0"}
          ${S&&z?"cvz-origin-bottom-right":S&&!z?"cvz-origin-bottom-left":!S&&z?"cvz-origin-top-right":"cvz-origin-top-left"}
          ${t.isOpen?"cvz-opacity-100 cvz-scale-100 cvz-translate-y-0":"cvz-opacity-0 cvz-scale-95 cvz-translate-y-4 cvz-pointer-events-none"}
        `,style:{...v,borderColor:w,borderWidth:"1px",borderStyle:"solid"},children:[y(uh,{title:e.headerMsg||"Support Chat",subtitle:e.subheaderMsg||"We typically reply in a few minutes",onClose:()=>t.close(),onClear:d,darkMode:e.darkMode,icons:e.icons,accessory:n,authControl:e.endUserLicensing?y("button",{onClick:()=>c(true),className:`cvz-text-xs cvz-font-medium cvz-px-2 cvz-py-1 cvz-rounded-md cvz-transition-colors cvz-whitespace-nowrap ${e.darkMode?"cvz-text-gray-200 hover:cvz-bg-gray-700/50":"cvz-text-white hover:cvz-bg-blue-600/50"}`,title:t.endUserAuth?De(p.signedInAs,{email:t.endUserAuth.email}):p.signIn,children:t.endUserAuth?p.account:p.signIn}):void 0}),y("div",{ref:T=>t.setCaptchaContainer(T),className:`cvz-flex cvz-justify-center cvz-overflow-hidden cvz-transition-all cvz-duration-200 ${t.captchaPending?"cvz-max-h-32 cvz-py-2":"cvz-max-h-0 cvz-py-0"}`}),y(mh,{messages:t.messages,isStreaming:t.isStreaming,streamingMessage:t.streamingMessage,thinkingMessage:t.thinkingMessage,activeToolCall:t.activeToolCall,isFinalizingRef:t.isFinalizingRef,messagesEndRef:u,enableMarkdown:e.enableMarkdown,darkMode:e.darkMode,icons:e.icons,sponsoredLabel:e.sponsoredLabel,interruptedLabel:e.voiceInterruptedLabel}),t.showAuthNudge&&y("div",{className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-justify-between cvz-gap-2 ${e.darkMode?"cvz-bg-amber-900/40 cvz-text-amber-200":"cvz-bg-amber-50 cvz-text-amber-800"}`,children:[y("span",{children:Re(t.endUserAuth)?p.balanceUsedUp:p.limitReached}),y("button",{onClick:()=>c(true),className:"cvz-underline cvz-font-medium cvz-shrink-0",children:Re(t.endUserAuth)?p.account:p.signIn})]}),i,y(hh,{value:a,onChange:l,onSubmit:f,isLoading:t.isLoading||t.isStreaming,placeholder:e.promptPlaceholder||"Type a message...",darkMode:e.darkMode,icons:e.icons,accessory:r}),o,e.endUserLicensing&&y(aa,{open:s,onClose:()=>c(false),darkMode:e.darkMode,baseUrl:e.chatUrl||lh,labels:p,locale:e.locale,endUserAuth:t.endUserAuth,login:t.loginEndUser,onSignOut:t.deauthenticateEndUser,savePendingCheckout:T=>En(e).savePendingCheckout(T),initialEmail:Qo()??void 0})]}),y("button",{onClick:()=>t.isOpen?t.close():t.open(),className:`
          cvz-flex cvz-items-center cvz-justify-center
          cvz-w-14 cvz-h-14 cvz-rounded-full cvz-shadow-lg cvz-transition-all cvz-duration-300
          ${t.isOpen?"cvz-rotate-90":"cvz-hover:cvz-scale-105"}
        `,style:{backgroundColor:b.backgroundColor},onMouseEnter:T=>{!t.isOpen&&e.style?.buttonColor?.hover&&(T.currentTarget.style.backgroundColor=e.style.buttonColor.hover);},onMouseLeave:T=>{t.isOpen||(T.currentTarget.style.backgroundColor=b.backgroundColor);},children:y("div",{className:"cvz-text-white",children:t.isOpen?y(Dt,{custom:e.icons?.close,fallback:y(dc,{}),className:"cvz-w-6 cvz-h-6"}):y(Dt,{custom:e.icons?.launcher,fallback:y(fc,{}),className:"cvz-w-6 cvz-h-6"})})})]})};async function*gh(e){let t=new TextDecoder,n="",r=0;try{for(;;){let{done:i,value:o}=await e.read();if(i){if(n.trim()){let l=vh(n);for(let s of l)r+=1,yield s;}break}n+=t.decode(o,{stream:!0});let a=n.split(`
`);n=a.pop()||"";for(let l of a)if(l.startsWith("data: ")){let s=l.slice(6).trim();if(s)try{let c=JSON.parse(s);r+=1,yield c;}catch(c){console.error("Failed to parse SSE data:",s,c);}}}}finally{e.releaseLock(),console.log(`parseSSEStream: yielded ${r} events`);}}function vh(e){let t=[],n=e.split(`
`);for(let r of n)if(r.startsWith("data: ")){let i=r.slice(6).trim();if(i)try{t.push(JSON.parse(i));}catch(o){console.error("Failed to parse SSE data:",i,o);}}return t}async function*hc(e){let{baseUrl:t,message:n,sessionId:r,persona:i,authToken:o,authType:a,maxTokens:l,clientId:s,extraContext:c,abortSignal:p}=e,u={"Content-Type":"application/json",Accept:"text/event-stream"};s&&(u["X-Client-Id"]=s),a==="apiKey"?u["X-API-Key"]=o:u.Authorization=`Bearer ${o}`;let f={message:n};!r&&a==="apiKey"&&i&&(f.persona=typeof i=="string"?{alias:i}:i),r&&(f.session=r),l&&(f.max_tokens=l),c&&Object.assign(f,c);let d;r?d="/api/chat/continuation/stream":d="/api/chat/completion/stream";let m=await fetch(`${t}${d}`,{method:"POST",headers:u,body:JSON.stringify(f),signal:p});if(!m.ok){let w=`HTTP ${m.status}: ${m.statusText}`;try{console.error(`error from completion: ${m.status} : ${m.statusText}`),w=(await m.json()).message||w;}catch{}yield {type:"error",message:`${m.status} ${w}`};return}if(!m.body){yield {type:"error",message:"No response body received"};return}let v=m.body.getReader();yield*gh(v);}var fo="cvz_client_id",Ot="cvz_client_id_v2",pn="cvz_client_id_captcha_gated",vc="cvz_client_id_last_forced_reissue",yc="issue_client_id";var yh=["invalid client_id","client_id does not belong to this account"];function bh(e){return typeof e=="object"&&e!==null&&"provider"in e&&"site_key"in e}function Ut(e){try{return localStorage.getItem(e)}catch{return null}}function Bt(e,t){try{localStorage.setItem(e,t);}catch{}}function st(e,t){return `${e}:${t}`}function Ft(e){try{localStorage.removeItem(e);}catch{}}function xh(e){return Ut(st(pn,e))==="1"}function wh(e,t){Bt(st(pn,e),t?"1":"0");}function kh(e){let t=Ut(Ot);if(!t)return null;Bt(st(Ot,e),t);let n=Ut(pn);return n!==null&&Bt(st(pn,e),n),Ft(Ot),Ft(pn),Ft(vc),t}function bc(e){let t=e instanceof Error?e.message:typeof e=="string"?e:"";return yh.some(n=>t.includes(n))}function _h(){let e=Ut(fo);if(e)return e;let t=crypto.randomUUID();return Bt(fo,t),t}var uo=null;function zh(e){return uo||(uo=new Promise((t,n)=>{let r=document.createElement("script");r.src=`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(e)}`,r.async=true,r.onload=()=>t(),r.onerror=()=>n(new Error("failed to load reCAPTCHA script")),document.head.appendChild(r);})),uo}async function Sh(e){return await zh(e),new Promise((t,n)=>{if(!window.grecaptcha){n(new Error("grecaptcha unavailable after script load"));return}window.grecaptcha.ready(()=>{window.grecaptcha.execute(e,{action:yc}).then(t,n);});})}var po=null;function Ch(){return po||(po=new Promise((e,t)=>{let n=document.createElement("script");n.src="https://challenges.cloudflare.com/turnstile/v0/api.js",n.async=true,n.onload=()=>e(),n.onerror=()=>t(new Error("failed to load Turnstile script")),document.head.appendChild(n);})),po}async function Eh(e,t){return await Ch(),new Promise((n,r)=>{if(!window.turnstile){r(new Error("turnstile unavailable after script load"));return}let i=t?.getContainer?.()??null,o=i??document.createElement("div"),a=!i;a?(o.style.position="fixed",o.style.top="-9999px",o.style.left="-9999px",document.body.appendChild(o)):o.replaceChildren();let l,s=()=>{t?.onPending?.(false),l&&window.turnstile?.remove(l),a&&o.remove();};t?.onPending?.(true),l=window.turnstile.render(o,{sitekey:e,action:yc,callback:c=>{n(c),s();},"error-callback":c=>{r(c instanceof Error?c:new Error("Turnstile challenge failed")),s();}});})}function Ah(e,t,n){return e==="recaptcha_v3"?Sh(t):Eh(t,n)}function gc(e,t,n){return fetch(`${e}/api/chat/client_id`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({widget_public_id:t,...n?{recaptcha_token:n}:{}})})}async function mo(e,t,n){if(!t)return _h();let r=Ut(st(Ot,t))??kh(t);if(r)return r;try{let i=await gc(e,t),o=!1;if(i.status===400){let l=await i.json();if(bh(l)){o=!0;let s=await Ah(l.provider,l.site_key,n);i=await gc(e,t,s);}else return console.warn("cvzWidget: client_id issuance failed (400)"),null}if(!i.ok)return console.warn(`cvzWidget: client_id issuance failed (${i.status})`),null;wh(t,o);let a=await i.json();return Bt(st(Ot,t),a.client_id),Ft(fo),a.client_id}catch(i){return console.warn("cvzWidget: client_id issuance failed",i),null}}async function xc(e,t,n){if(!t)return null;let r=st(Ot,t),i=st(vc,t);if(!xh(t)){let o=Number(Ut(i)??"0");if(Date.now()-o<36e5)return Ft(r),null}return Bt(i,String(Date.now())),Ft(r),mo(e,t,n)}var Ih="cvz_chat_history";function Th(e){let t=new TextEncoder().encode(e),n="";return t.forEach(r=>{n+=String.fromCharCode(r);}),btoa(n)}function Lh(e){let t=atob(e),n=Uint8Array.from(t,r=>r.charCodeAt(0));return new TextDecoder().decode(n)}function ho(e=Ih){async function t(r,i){try{localStorage.setItem(e,Th(JSON.stringify({sessionId:r,messages:i})));}catch{}}async function n(){let r={sessionId:"",messages:[]};try{let i=localStorage.getItem(e);if(!i)return r;let o;try{o=JSON.parse(Lh(i));}catch{o=JSON.parse(i);}return {sessionId:o.sessionId||"",messages:o.messages||[]}}catch{return r}}return {save:t,load:n}}var Fe={rate_limited:"You've reached the usage limit for this assistant. Please try again later.",mic_denied:"Microphone access was blocked. Allow the microphone for this site to talk.",no_mic:"No microphone was found.",unavailable:"Voice is not available right now. Please try again in a moment.",connection_lost:"The voice connection was lost.",mic_muted:"Your microphone was muted by your device.",background_voices:"I can hear other voices in the background. Please move somewhere quieter or closer to the microphone."},Qe=class extends Error{constructor(n,r,i,o=false){super(i??r);this.kind=n;this.userMessage=r;this.unauthorized=o;this.name="VoiceStartError";}kind;userMessage;unauthorized};async function Ph(e){let t=(await e.text().catch(()=>"")).trim();if(!t||t.startsWith("<"))return "";try{let n=JSON.parse(t);if(typeof n=="string")return n.trim();if(n&&typeof n=="object"){let{message:r,error:i}=n;return (typeof r=="string"?r:typeof i=="string"?i:"").trim()}return ""}catch{return t}}async function fr(e,t){let n=await Ph(e),r=`${t} rejected (${e.status})${n?`: ${n}`:""}`;if(e.status===429)return new Qe("rate_limited",n.slice(0,500)||Fe.rate_limited,r);let i=e.status===401||e.status===403;return new Qe("unavailable",Fe.unavailable,r,i)}function kc(e){let t=e?.name,n=`microphone: ${e instanceof Error?`${e.name}: ${e.message}`:String(e)}`;return t==="NotAllowedError"||t==="SecurityError"?new Qe("mic_denied",Fe.mic_denied,n):t==="NotFoundError"||t==="OverconstrainedError"?new Qe("no_mic",Fe.no_mic,n):new Qe("unavailable",Fe.unavailable,n)}var Mh=["rate_limited","mic_denied","no_mic","unavailable"];function Nh(e){if(e instanceof Qe)return  true;if(!e||typeof e!="object")return  false;let t=e;return t.name==="VoiceStartError"&&typeof t.kind=="string"&&Mh.includes(t.kind)&&typeof t.userMessage=="string"}function _c(e){return Nh(e)?e:new Qe("unavailable",Fe.unavailable,e instanceof Error?e.message:String(e))}var ct="https://chat.converzen.de",zc="Hi, how can I help you ?",Rh=5;function Sc(e){return typeof e=="string"&&/^https?:\/\//i.test(e.trim())}function go(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Cc(e){if(!Array.isArray(e))return [];let t=[];for(let n of e){if(t.length>=Rh)break;if(!n||typeof n!="object")continue;let r=n,i=go(r.title);!i||!Sc(r.url)||t.push({title:i,url:r.url.trim(),description:go(r.description),imageUrl:Sc(r.imageUrl)?r.imageUrl.trim():void 0,merchant:go(r.merchant),sponsored:r.sponsored!==false});}return t}function Ec(e,t={}){let n=t.voiceSessionFactory,r=new Set,i=null,o={getContainer:()=>i,onPending:C=>u({captchaPending:C})},a=En(e),l={messages:[],sessionId:null,isOpen:e.autoOpen??false,isLoading:false,isStreaming:false,streamingMessage:"",thinkingMessage:"",activeToolCall:null,captchaPending:false,endUserAuth:(()=>{if(!e.endUserLicensing)return null;let C=a.loadAuth();return Re(C)?C:null})(),showAuthNudge:false,voiceStatus:"idle",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null,voiceTtsPref:null},s=null,c=false;function p(){r.forEach(C=>C());}function u(C){l={...l,...C},p();}let f={current:false},d=e.persistMessages!==false,m=ho(e.historyKey),v=e.onSaveMessages??(d?m.save:async()=>{}),w=e.onLoadMessages??(d?m.load:async()=>({sessionId:"",messages:[]})),b=null,S=null,z=null,T="",P=null,x="",U=null;function q(){if(!z){let C=e.chatUrl||ct;z=mo(C,e.publicId,o);}return z}async function $(C=false){if(e.apiKey)return {token:e.apiKey,type:"apiKey"};if(!e.getToken)throw new Error("Either apiKey or getToken must be provided");let L=e.getToken;if(!C){let Y=S,Q=Y?.expiresAt==null?null:Y.expiresAt<1e12?Y.expiresAt*1e3:Y.expiresAt;if(Y&&(Q==null||Q>Date.now()+5e3))return {token:Y.token,type:"bearer"}}let F=async()=>{let Y=await L(await q());return typeof Y=="string"?{token:Y,expiresAt:void 0}:Y},N;try{N=await F();}catch(Y){if(!bc(Y))throw Y;let Q=e.chatUrl||ct;z=Promise.resolve(await xc(Q,e.publicId,o)),N=await F();}return S=N,{token:N.token,type:"bearer"}}async function k(C=false){return !C&&Re(l.endUserAuth)?{token:l.endUserAuth.token,type:"bearer"}:$(C)}function Z(){let C=e.persona;return C?typeof C=="string"?{alias:C}:C:null}async function G(){if(Re(l.endUserAuth))return l.endUserAuth.token;if(!e.apiKey&&e.getToken)return (await $()).token;if(!e.apiKey)throw new Error("Either apiKey or getToken must be provided");let C=e.chatUrl||ct,L=await q(),F=await fetch(`${C}/api/chat/get_token`,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":e.apiKey},body:JSON.stringify({user_id:"voice-widget",media_type:"voice",client_id:L??void 0,persona:Z()})});if(!F.ok)throw await fr(F,"voice token request");let N=await F.json();if(!N||typeof N.token!="string")throw new Error("voice token response missing token");return N.token}async function M(C,L){let F=c;if(c=false,!C){u({voiceStage:"idle"});return}f.current=true;let N=l.messages,Y=[...N].reverse().find(A=>A.role==="USER"),Q={content:C,role:"ASSISTANT",createdAt:new Date().toISOString(),...F?{interrupted:true}:{}},Ue=[...N,Q],_=L||l.sessionId||"";u({messages:Ue,sessionId:L||l.sessionId,voiceStage:"idle",showAuthNudge:false}),setTimeout(()=>{f.current=false;},0),await v(_,Ue),g(Y?.content??"",Q,_);}function j(C){switch(C.type){case "status":u({voiceStage:C.stage});break;case "input":{let L=C.text?.trim();if(!L)break;let F=[...l.messages,{content:L,role:"USER",createdAt:new Date().toISOString()}];if(u({messages:F}),v(l.sessionId||"",F),e.onUserMessage)try{e.onUserMessage({question:L,sessionId:l.sessionId});}catch(N){console.error("cvzWidget: onUserMessage failed",N);}break}case "response":M(C.text,C.session_id);break;case "interrupted":c=true;break;case "tts_state":u({voiceTts:C.enabled});break;case "duck":case "unduck":break;case "notice":{let L=C.code==="background_voices"?e.voiceBackgroundVoicesLabel||Fe.background_voices:C.message;L&&O(L);break}case "error":{c=false;let L=C.code==="rate_limited"&&e.endUserLicensing;O(C.message||"Voice error",{voiceStage:"idle",...L?{showAuthNudge:true}:{}});break}}}function O(C,L={}){let F=[...l.messages,{content:C,role:"SYSTEM",createdAt:new Date().toISOString()}];u({...L,messages:F}),v(l.sessionId||"",F);}function X(){let C=e.extraContext?.mcp_resources;if(!Array.isArray(C))return;let L=C.filter(F=>typeof F=="string"&&F.length>0);return L.length>0?L:void 0}async function re(C,L=false){if(!n||s||l.voiceStatus==="connecting"||l.voiceStatus==="connected")return;u({voiceStatus:"connecting",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null}),c=false;let F=false;try{F=Re(l.endUserAuth);let N=await G(),Y=e.chatUrl||ct;s=await n({baseUrl:Y,token:N,sessionId:l.sessionId,audioElement:C,tts:l.voiceTtsPref,mcpResources:X(),audioProcessing:e.voiceAudioProcessing,callbacks:{onStatusChange:Q=>u(Q==="connected"?{voiceStatus:Q}:{voiceStatus:Q,voiceStage:"idle"}),onEvent:j,onMicMuted:Q=>{Q?O(e.voiceMicMutedLabel||Fe.mic_muted,{voiceMicMuted:!0}):u({voiceMicMuted:!1});},onError:Q=>{console.warn("cvzVoiceWidget: voice connection failed:",Q),s?.stop(),s=null,O(Fe.connection_lost,{voiceError:Fe.connection_lost});}}});}catch(N){s=null;let Y=_c(N);if(Y.unauthorized&&F&&!L)return Ie(),u({voiceStatus:"idle"}),re(C,true);console.warn("cvzVoiceWidget: voice could not start:",Y.message);let Q={voiceStatus:"failed",voiceStage:"idle",voiceError:Y.userMessage};if(Y.kind==="rate_limited"&&e.endUserLicensing){u({...Q,showAuthNudge:true});return}O(Y.userMessage,Q);}}function ge(){s&&(s.stop(),s=null),u({voiceStatus:"stopped",voiceStage:"idle",voiceMicMuted:false,voiceTts:null});}function ve(C){s?.send({type:"set_tts",enabled:C})?u({voiceTtsPref:C,voiceTts:C}):u({voiceTtsPref:C});}function h(C){if(l.voiceStatus!=="connected"||!s||!s.send({type:"text_input",text:C}))return  false;if(e.onUserMessage)try{e.onUserMessage({question:C,sessionId:l.sessionId});}catch(F){console.error("cvzWidget: onUserMessage failed",F);}let L=[...l.messages,{content:C,role:"USER",createdAt:new Date().toISOString()}];return u({messages:L,voiceStage:"thinking"}),v(l.sessionId||"",L),true}async function J(C,L,F,N=0){try{let Q=await k(N>0),Ue=e.chatUrl||ct,_=l.sessionId||"",A=hc({baseUrl:Ue,sessionId:_,message:C.content,persona:e.persona,authToken:Q.token,authType:Q.type,clientId:await q()??void 0,extraContext:e.extraContext,abortSignal:F.signal}),V="",W=!1,ee=!1,he=!1,Ce=0,Me=350,et=async()=>{if(!Ce)return;let ie=Me-(Date.now()-Ce);ie>0&&await new Promise(ne=>setTimeout(ne,ie));};for await(let ie of A){if(F.signal.aborted)break;switch(ie.type){case "session_created":case "session_continued":ie.session_id&&ie.session_id!==_&&(_=ie.session_id,u({sessionId:ie.session_id}));break;case "thinking":ie.content&&(he||(Ce=Date.now()),he=!0,x+=ie.content,U||(U=requestAnimationFrame(()=>{let ne=x;x="",U=null,u({thinkingMessage:l.thinkingMessage+ne});})));break;case "tool_call_started":ie.name&&(await et(),he=!0,Ce=Date.now(),u({activeToolCall:ie.name}));break;case "token":ie.content&&(he&&(await et(),he=!1,Ce=0,x="",u({thinkingMessage:"",activeToolCall:null})),T+=ie.content,V+=ie.content,P||(P=requestAnimationFrame(()=>{let ne=T;T="",P=null,u({streamingMessage:l.streamingMessage+ne});})));break;case "done":{if(V&&_){f.current=!0;let ne={content:V,role:"ASSISTANT",createdAt:new Date().toISOString(),sources:ie.sources},we=[...L,ne];u({messages:we,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1,showAuthNudge:!1}),x="",setTimeout(()=>{f.current=!1;},0),await v(_,we),g(C.content,ne,_);}else u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),x="";b=null;return}case "error":{let ne=ie.code||"",we=ie.message||"",Te=N===0&&Re(l.endUserAuth);if((ne==="auth_failed"||we.includes("401")||we.includes("403")||we.includes("Unauthorized")||we.includes("Forbidden"))&&N<1&&(e.getToken&&!e.apiKey||Te)){S=null,Te&&Ie(),W=!0;break}if(ne==="session_expired"&&_&&N<1){u({sessionId:null}),ee=!0;break}if(ne==="rate_limited"&&e.endUserLicensing){u({showAuthNudge:!0,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),x="",b=null;return}let $c={content:we||"An error occurred",role:"SYSTEM",createdAt:new Date().toISOString()},bo=[...L,$c];u({messages:bo,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),x="",await v(_||"",bo),b=null;return}}}if((W||ee)&&N<1)return J(C,L,F,N+1);!F.signal.aborted&&!W&&!ee&&(u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),x="",b=null);}catch(Q){let Ue=N===0&&Re(l.endUserAuth);if(Q instanceof Error&&(Q.message.includes("401")||Q.message.includes("403"))&&N<1&&(e.getToken&&!e.apiKey||Ue))return S=null,Ue&&Ie(),J(C,L,F,N+1);throw Q}}function ze(C,L){if(L.length===0)return;let F=l.messages.indexOf(C);if(F===-1)return;let N=l.messages.slice();N[F]={...C,cards:L},u({messages:N}),v(l.sessionId||"",N).catch(Y=>console.error("cvzWidget: failed to save cards",Y));}function g(C,L,F){let N=e.onAssistantMessage;N&&Promise.resolve().then(()=>N({question:C,answer:L.content,sessionId:F})).then(Y=>ze(L,Cc(Y))).catch(Y=>console.error("cvzWidget: onAssistantMessage failed",Y));}function xe(C){let L=[...l.messages].reverse().find(F=>F.role==="ASSISTANT");L&&ze(L,Cc(C));}async function $e(C){if(!C.trim()||l.isStreaming||h(C.trim()))return;b&&b.abort();let L={content:C.trim(),role:"USER",createdAt:new Date().toISOString()};if(e.onUserMessage)try{e.onUserMessage({question:L.content,sessionId:l.sessionId});}catch(N){console.error("cvzWidget: onUserMessage failed",N);}let F=[...l.messages,L];u({messages:F,isLoading:true,isStreaming:true,streamingMessage:"",thinkingMessage:"",activeToolCall:null}),x="";try{let N=new AbortController;b=N,await J(L,F,N);}catch(N){if(N instanceof Error&&N.name==="AbortError"){u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),x="",b=null;return}let Y={content:`Error: ${N instanceof Error?N.message:"Failed to send message"}`,role:"SYSTEM",createdAt:new Date().toISOString()},Q=[...F,Y];u({messages:Q,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),x="",await v(l.sessionId||"",Q),b=null;}}async function Vt(){b&&(b.abort(),b=null),u({messages:[{content:e.initialGreeting||zc,role:"SYSTEM",createdAt:new Date().toISOString()}],streamingMessage:"",thinkingMessage:"",activeToolCall:null,sessionId:null,isStreaming:false,isLoading:false}),x="",await v("",[]);}function Ct(){u({isOpen:true}),q();}function pe(){u({isOpen:false});}function Ze(C){a.saveAuth(C),Ae(C);}function Ae(C){Ht();let L=l.showAuthNudge&&s!==null;u({endUserAuth:C,showAuthNudge:false}),L&&ge();}function Ie(){a.clearAuth(),u({endUserAuth:null,showAuthNudge:false});}function We(C){if(C.key!==a.authKey)return;let L=a.loadAuth();Re(L)?Ae(L):l.endUserAuth&&u({endUserAuth:null,showAuthNudge:false});}let qe=null;function Ht(){qe?.abort(),qe=null,a.clearPendingLogin();}async function jt(C){let L=new AbortController;qe=L;let F=e.chatUrl||ct,N=await Ar(F,C.pendingId,L.signal);return N.status==="aborted"||(N.status==="verified"?Ze({token:N.chat_token,expiresAt:N.expires_at,email:C.email}):N.status==="timed_out"&&Ht()),N.status}async function fn(C,L){let F=e.chatUrl||ct,N=await $(),Y=await ea(F,N,C,Z(),e.locale);Ht();let Q={pendingId:Y,email:C,startedAt:Date.now()};return a.savePendingLogin(Q),L?.(),jt(Q)}function dn(C){i=C;}if((async()=>{try{let C=await w(),L=[],F=null;C&&typeof C=="object"&&"messages"in C&&"sessionId"in C?(L=C.messages||[],F=C.sessionId||null):Array.isArray(C)&&(L=C),L.length===0&&(L=[{content:e.initialGreeting||zc,role:"SYSTEM",createdAt:new Date().toISOString()}]),u({sessionId:F,messages:L});}catch(C){console.error("Failed to load messages:",C);}})(),e.endUserLicensing){typeof window<"u"&&window.addEventListener?.("storage",We);let C=a.loadPendingLogin();C&&!l.endUserAuth&&jt(C);let L=a.loadPendingCheckout();if(L){let F=e.chatUrl||ct;Ar(F,L.pendingId).finally(()=>{a.clearPendingCheckout();});}}function mr(){typeof window<"u"&&window.removeEventListener?.("storage",We),qe?.abort(),qe=null,s&&(s.stop(),s=null),b&&(b.abort(),b=null),P&&(cancelAnimationFrame(P),P=null),U&&(cancelAnimationFrame(U),U=null);}return {getState:()=>l,subscribe(C){return r.add(C),()=>r.delete(C)},sendMessage:$e,open:Ct,close:pe,clearHistory:Vt,authenticateEndUser:Ze,deauthenticateEndUser:Ie,loginEndUser:fn,getTenantAuthToken:$,setCaptchaContainer:dn,addCards:xe,startVoice:C=>re(C),stopVoice:ge,setVoiceTts:ve,isFinalizingRef:f,dispose:mr}}var Dh=/^(speakerphone|headset earpiece)$/,Oh=/speakerphone|conference|\bspeak ?\d|freisprechtelefon/,Fh=/head(set|phone)|earphone|earbud|ear ?pods|air ?pods|\bbuds\b|hands-?free|kopfh(ö|oe)rer|ohrh(ö|oe)rer|freisprech|casque|auricular|cuffie|\bw[hf]-\d|bluetooth/,Uh=/built-?in|internal|intern(es|e)?\b|integriert|(macbook|imac|iphone|ipad).*mi[ck]|microphone array|mikrofonarray|realtek|digital microphone/,Bh=/webcam|camera|kamera|\busb\b|\byeti\b|\br(ø|o)de\b/;function vo(e){let t=(e??"").trim().toLowerCase().replace(/^(default|communications|standard|kommunikation) - /,"");return Dh.test(t)?"built_in":Oh.test(t)?"external":Fh.test(t)?"headset":Uh.test(t)?"built_in":Bh.test(t)?"external":"unknown"}function Ac(){let e=navigator,t=e.userAgent??"";return /iPad|Tablet/.test(t)||/Macintosh/.test(t)&&e.maxTouchPoints>1?"tablet":e.userAgentData?.mobile||/iPhone|Mobile/.test(t)?"phone":/Android/.test(t)?"tablet":"computer"}var Vh=1e3;async function Ic(e,t){let n=[];try{n=(await Promise.race([navigator.mediaDevices.enumerateDevices(),new Promise(v=>setTimeout(()=>v([]),Vh))])).filter(v=>v.kind==="audioinput");}catch{}let r=m=>m.deviceId==="default"||m.deviceId==="communications",i=n.filter(m=>!r(m)),o=i.map(m=>vo(m.label)),a=vo(e.label);if(a!=="unknown")return {kind:a,guessed:false,inputs:o};let l=e.getSettings?.()??{},s=n.find(m=>m.deviceId===(l.deviceId||"default")),c=l.groupId||s?.groupId,u=i.filter(m=>m===s||c&&m.groupId===c).map(m=>vo(m.label)).find(m=>m!=="unknown");if(u)return {kind:u,guessed:false,inputs:o};if(t!=="computer"&&o.includes("headset"))return {kind:"headset",guessed:true,inputs:o};let f=new Set(o),[d]=f;return f.size===1&&d&&d!=="unknown"?{kind:d,guessed:true,inputs:o}:{kind:"unknown",guessed:false,inputs:o}}var Hh=1500;async function jh(e){let t=e.getSettings?.()??{},n=i=>i===void 0?void 0:!!i,r=Ac();return {device:r,...await Ic(e,r),echo_cancellation:n(t.echoCancellation),noise_suppression:n(t.noiseSuppression),auto_gain_control:n(t.autoGainControl)}}function Tc({track:e,report:t,onMicMuted:n,log:r}){let i=Date.now(),o=new AbortController,{signal:a}=o,l=false,s=null,c=false,p,u=false,f=(w,b)=>{r(`client event: ${w}`),t({type:"client_event",event:w,call_ms:Date.now()-i,...b?{mic:b}:{}});},d=async()=>{if(!(l||c||s||document.visibilityState!=="visible")){if(!navigator.wakeLock){f("wake_lock_failed");return}c=true;try{let w=await navigator.wakeLock.request("screen");if(l){w.release().catch(()=>{});return}s=w,f("wake_lock_on"),w.addEventListener("release",()=>{s===w&&(s=null),l||f("wake_lock_off");});}catch(w){r(`wake lock refused: ${String(w)}`),l||f("wake_lock_failed");}finally{c=false;}}},m=()=>{u||p!==void 0||(p=setTimeout(()=>{p=void 0,u=true,n?.(true);},Hh));},v=()=>{clearTimeout(p),p=void 0,u&&(u=false,n?.(false));};return e&&(jh(e).then(w=>{l||f("mic_settings",w);}),e.addEventListener("mute",()=>{f("mic_muted"),m();},{signal:a}),e.addEventListener("unmute",()=>{f("mic_unmuted"),v();},{signal:a}),e.addEventListener("ended",()=>{f("mic_ended"),m();},{signal:a}),e.muted&&(f("mic_muted"),m())),document.addEventListener("visibilitychange",()=>{let w=document.visibilityState==="visible";f(w?"page_visible":"page_hidden"),w&&d();},{signal:a}),d(),()=>{if(l)return;l=true,o.abort(),clearTimeout(p);let w=s;s=null,w?.release().catch(()=>{});}}function $h(e){let t=Object.entries({echoCancellation:e?.echoCancellation,noiseSuppression:e?.noiseSuppression,autoGainControl:e?.autoGainControl}).filter(([,n])=>typeof n=="boolean");return t.length>0?Object.fromEntries(t):true}var Wh=20;async function Lc(e){let{baseUrl:t,token:n,sessionId:r,audioElement:i,tts:o,mcpResources:a,audioProcessing:l,callbacks:s}=e,c=x=>s.onLog?.(x),p;try{p=await navigator.mediaDevices.getUserMedia({audio:$h(l)});}catch(x){throw kc(x)}let u=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]}),f=false,d,m=()=>{if(!f){f=true,d?.();try{u.close();}catch{}if(p.getTracks().forEach(x=>{try{x.stop();}catch{}}),i)try{i.srcObject=null;}catch{}}};u.oniceconnectionstatechange=()=>{let x=u.iceConnectionState;c(`ICE: ${x}`),x==="connected"||x==="completed"?s.onStatusChange("connected"):(x==="failed"||x==="disconnected")&&(s.onStatusChange("failed"),s.onError(`ICE ${x}`));},u.ontrack=x=>{c("remote audio track received"),i&&(i.srcObject=x.streams[0]);},p.getAudioTracks().forEach(x=>u.addTrack(x,p));let v=u.createDataChannel("events"),w=[];v.onopen=()=>{c("events data channel open"),w.splice(0).forEach(x=>P(x));},v.onclose=()=>c("events data channel closed"),v.onmessage=x=>{if(typeof x.data=="string")try{s.onEvent(JSON.parse(x.data));}catch(U){c(`bad data-channel message: ${String(U)}`);}};let b=await u.createOffer();await u.setLocalDescription(b);let S=(r??"").trim()||null,z=await fetch(`${t}/api/voice/webrtc/offer`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({sdp:b.sdp,session_id:S,...typeof o=="boolean"?{tts:o}:{},...a&&a.length>0?{mcp_resources:a}:{}})});if(!z.ok)throw m(),await fr(z,"voice offer");let T=await z.json();await u.setRemoteDescription({type:"answer",sdp:T.sdp}),c("remote description set - ICE checks starting");function P(x){if(f||v.readyState!=="open")return  false;try{return v.send(JSON.stringify(x)),!0}catch(U){return c(`data-channel send failed: ${String(U)}`),false}}return f||(d=Tc({track:p.getAudioTracks()[0],report:x=>{!P(x)&&v.readyState==="connecting"&&w.length<Wh&&w.push(x);},onMicMuted:s.onMicMuted,log:c})),{stop:m,send:P}}var dr=null;function Pc(){return dr}function Mc(e){let t=zn(()=>Ec(e,{voiceSessionFactory:Lc}),[e]),n=Ka(t.subscribe,t.getState);return Ee(()=>(dr=t,()=>{dr===t&&(dr=null),t.dispose();}),[t]),{...n,sendMessage:t.sendMessage,open:t.open,close:t.close,clearHistory:t.clearHistory,authenticateEndUser:t.authenticateEndUser,deauthenticateEndUser:t.deauthenticateEndUser,loginEndUser:t.loginEndUser,getTenantAuthToken:t.getTenantAuthToken,setCaptchaContainer:t.setCaptchaContainer,addCards:t.addCards,startVoice:t.startVoice,stopVoice:t.stopVoice,setVoiceTts:t.setVoiceTts,isFinalizingRef:t.isFinalizingRef,dispose:t.dispose}}var qh=()=>y("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:y("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"})}),Kh=()=>y("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",className:"cvz-w-5 cvz-h-5",children:y("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"})}),Nc=({active:e,connecting:t,onClick:n,label:r,darkMode:i})=>y("button",{type:"button",onClick:n,title:r||(e?"Stop voice":"Talk"),"aria-label":r||(e?"Stop voice":"Talk"),className:`cvz-flex cvz-items-center cvz-justify-center cvz-w-11 cvz-h-11 cvz-rounded-full cvz-shrink-0 cvz-transition-colors cvz-shadow-sm ${e?"cvz-bg-red-600 cvz-text-white hover:cvz-bg-red-700":i?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200"} ${t?"cvz-animate-pulse":""}`,children:e?y(Kh,{}):y(qh,{})}),Yh=()=>y("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:y("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"})}),Gh=()=>y("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:y("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"})}),Rc=({enabled:e,onToggle:t,disabled:n,muteLabel:r,unmuteLabel:i,darkMode:o})=>{let a=e?r||"Mute spoken replies":i||"Speak replies";return y("button",{type:"button",onClick:t,disabled:n,title:a,"aria-label":a,"aria-pressed":!e,className:`cvz-flex cvz-items-center cvz-justify-center cvz-w-11 cvz-h-11 cvz-rounded-full cvz-shrink-0 cvz-transition-colors cvz-shadow-sm disabled:cvz-opacity-50 ${e?o?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200":o?"cvz-bg-amber-500/20 cvz-text-amber-300 hover:cvz-bg-amber-500/30":"cvz-bg-amber-100 cvz-text-amber-700 hover:cvz-bg-amber-200"}`,children:e?y(Yh,{}):y(Gh,{})})},Xh={idle:"",listening:"Listening",transcribing:"Transcribing",thinking:"Thinking",speaking:"Speaking"},Dc=({status:e,stage:t,darkMode:n,error:r,micMuted:i})=>{let o;if(e==="connecting")o="Connecting";else if(e==="failed")o="Voice error";else if(e==="connected"&&i)o="Mic muted";else if(e==="connected")o=Xh[t]||"Connected";else return null;return y("span",{title:e==="failed"&&r?r:void 0,className:`cvz-rounded-full cvz-px-2.5 cvz-py-1 cvz-text-[11px] cvz-font-medium cvz-whitespace-nowrap ${e==="failed"?"cvz-bg-red-500/20 cvz-text-red-100":n?"cvz-bg-white/10 cvz-text-gray-100":"cvz-bg-white/20 cvz-text-white"}`,children:o})};var Oc="cvz_voice_consent";function Fc(e){try{return localStorage.getItem(Oc)===e.version}catch{return  false}}function Uc(e){try{localStorage.setItem(Oc,e.version);}catch{}}var Bc=({consent:e,onAccept:t,onCancel:n,darkMode:r})=>y("div",{role:"dialog","aria-label":e.title,className:`cvz-px-4 cvz-py-3 cvz-text-sm cvz-border-t cvz-overflow-y-auto cvz-shrink-0 ${r?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100":"cvz-bg-amber-50 cvz-border-amber-200 cvz-text-gray-800"}`,style:{maxHeight:"60%"},children:[y("p",{className:"cvz-font-semibold",children:e.title}),y("p",{className:"cvz-mt-1",children:e.text}),e.privacyUrl&&y("p",{className:"cvz-mt-1",children:y("a",{href:e.privacyUrl,target:"_blank",rel:"noopener",className:"cvz-underline",children:e.privacyLabel||"Privacy policy"})}),y("div",{className:"cvz-mt-3 cvz-flex cvz-gap-2",children:[y("button",{type:"button",onClick:t,className:"cvz-px-4 cvz-py-2 cvz-rounded-full cvz-font-medium cvz-bg-blue-600 cvz-text-white hover:cvz-bg-blue-700",children:e.acceptLabel}),y("button",{type:"button",onClick:n,className:`cvz-px-4 cvz-py-2 cvz-rounded-full cvz-font-medium ${r?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200"}`,children:e.cancelLabel})]})]}),Vc=({text:e,darkMode:t})=>y("div",{role:"status",className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-gap-2 cvz-shrink-0 ${t?"cvz-bg-gray-800 cvz-text-gray-100":"cvz-bg-amber-50 cvz-text-gray-800"}`,children:[y("span",{className:"cvz-w-2 cvz-h-2 cvz-rounded-full cvz-bg-red-600 cvz-animate-pulse cvz-shrink-0"}),y("span",{children:e})]});var Jh=({config:e})=>{let t=Mc(e),n=pt(null),r=t.voiceStatus==="connecting"||t.voiceStatus==="connected",i=t.voiceStatus==="connected"&&t.voiceTts!==null?t.voiceTts:t.voiceTtsPref??true,o=e.voiceConsent,[a,l]=de(false),s=()=>{o&&!Fc(o)?l(true):t.startVoice(n.current);},c=()=>{o&&(Uc(o),l(false),t.startVoice(n.current));},p=()=>{r?t.stopVoice():s();},u=pt(false);return Ee(()=>{e.voiceAutoStart&&(t.isOpen&&!u.current&&t.voiceStatus==="idle"&&(u.current=true,s()),t.isOpen||(u.current=false));},[t.isOpen,e.voiceAutoStart]),y(mc,{config:e,core:t,headerAccessory:y(Dc,{status:t.voiceStatus,stage:t.voiceStage,darkMode:e.darkMode,error:t.voiceError,micMuted:t.voiceMicMuted}),inputAccessory:y(ke,{children:[y(Nc,{active:r,connecting:t.voiceStatus==="connecting",onClick:p,label:e.voiceButtonLabel,darkMode:e.darkMode}),y(Rc,{enabled:i,onToggle:()=>t.setVoiceTts(!i),disabled:t.voiceStatus==="connecting",muteLabel:e.voiceMuteLabel,unmuteLabel:e.voiceUnmuteLabel,darkMode:e.darkMode})]}),inputNotice:o&&r?y(Vc,{text:o.recordingLabel,darkMode:e.darkMode}):o&&a?y(Bc,{consent:o,onAccept:c,onCancel:()=>l(false),darkMode:e.darkMode}):null,footer:y("audio",{ref:n,autoPlay:true,style:{display:"none"}})})},Hc=Jh;var Qh="cvz-voice-widget-host",yo=class{hostElement=null;root=null;buildId="c860a91-2026-12-26T18:01:50.627Z";init(t){if(this.hostElement){console.warn("cvzVoiceWidget is already initialized.");return}console.log("init: Initializing cvzVoiceWidget...",this.buildId),{hostElement:this.hostElement,root:this.root}=Fo(t,Hc,Qh);}addCards(t){let n=Pc();if(!n){console.warn("addCards: cvzVoiceWidget is not initialized.");return}n.addCards(t);}hide(){if(!this.hostElement){console.warn("hide: cvzVoiceWidget is not initialized.");return}this.root&&(Yt(null,this.root),this.root=null),this.hostElement&&(this.hostElement.remove(),this.hostElement=null);}},jc=new yo;typeof window<"u"&&(window.cvzVoiceWidget=jc);var mC=jc;
return mC;})();