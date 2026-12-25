(function(){'use strict';var Oc=Object.create;var fr=Object.defineProperty;var Fc=Object.getOwnPropertyDescriptor;var Uc=Object.getOwnPropertyNames;var Bc=Object.getPrototypeOf,Vc=Object.prototype.hasOwnProperty;var qt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},vo=(e,t)=>{for(var n in t)fr(e,n,{get:t[n],enumerable:true});},jc=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Uc(t))!Vc.call(e,i)&&i!==n&&fr(e,i,{get:()=>t[i],enumerable:!(r=Fc(t,i))||r.enumerable});return e};var yo=(e,t,n)=>(n=e!=null?Oc(Bc(e)):{},jc(fr(n,"default",{value:e,enumerable:true}),e));var za=qt((ov,_a)=>{"use strict";var ba=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,hu=/\n/g,gu=/^\s*/,vu=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,yu=/^:\s*/,bu=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,xu=/^[;\s]*/,wu=/^\s+|\s+$/g,ku=`
`,xa="/",wa="*",ut="",_u="comment",zu="declaration";function Su(e,t){if(typeof e!="string")throw new TypeError("First argument must be a string");if(!e)return [];t=t||{};var n=1,r=1;function i(d){var v=d.match(hu);v&&(n+=v.length);var x=d.lastIndexOf(ku);r=~x?d.length-x:r+d.length;}function a(){var d={line:n,column:r};return function(v){return v.position=new o(d),c(),v}}function o(d){this.start=d,this.end={line:n,column:r},this.source=t.source;}o.prototype.content=e;function l(d){var v=new Error(t.source+":"+n+":"+r+": "+d);if(v.reason=d,v.filename=t.source,v.line=n,v.column=r,v.source=e,!t.silent)throw v}function s(d){var v=d.exec(e);if(v){var x=v[0];return i(x),e=e.slice(x.length),v}}function c(){s(gu);}function u(d){var v;for(d=d||[];v=p();)v!==!1&&d.push(v);return d}function p(){var d=a();if(!(xa!=e.charAt(0)||wa!=e.charAt(1))){for(var v=2;ut!=e.charAt(v)&&(wa!=e.charAt(v)||xa!=e.charAt(v+1));)++v;if(v+=2,ut===e.charAt(v-1))return l("End of comment missing");var x=e.slice(2,v-2);return r+=2,i(x),e=e.slice(v),r+=2,d({type:_u,comment:x})}}function f(){var d=a(),v=s(vu);if(v){if(p(),!s(yu))return l("property missing ':'");var x=s(bu),y=d({type:zu,property:ka(v[0].replace(ba,ut)),value:x?ka(x[0].replace(ba,ut)):ut});return s(xu),y}}function m(){var d=[];u(d);for(var v;v=f();)v!==!1&&(d.push(v),u(d));return d}return c(),m()}function ka(e){return e?e.replace(wu,ut):ut}_a.exports=Su;});var Sa=qt(Zt=>{"use strict";var Cu=Zt&&Zt.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(Zt,"__esModule",{value:!0});Zt.default=Au;var Eu=Cu(za());function Au(e,t){let n=null;if(!e||typeof e!="string")return n;let r=(0,Eu.default)(e),i=typeof t=="function";return r.forEach(a=>{if(a.type!=="declaration")return;let{property:o,value:l}=a;i?t(o,l,a):l&&(n=n||{},n[o]=l);}),n}});var Ea=qt(Ln=>{"use strict";Object.defineProperty(Ln,"__esModule",{value:!0});Ln.camelCase=void 0;var Tu=/^--[a-zA-Z0-9_-]+$/,Iu=/-([a-z])/g,Pu=/^[^-]+$/,Lu=/^-(webkit|moz|ms|o|khtml)-/,Mu=/^-(ms)-/,Ru=function(e){return !e||Pu.test(e)||Tu.test(e)},Nu=function(e,t){return t.toUpperCase()},Ca=function(e,t){return "".concat(t,"-")},Du=function(e,t){return t===void 0&&(t={}),Ru(e)?e:(e=e.toLowerCase(),t.reactCompat?e=e.replace(Mu,Ca):e=e.replace(Lu,Ca),e.replace(Iu,Nu))};Ln.camelCase=Du;});var Ta=qt((Ur,Aa)=>{"use strict";var Ou=Ur&&Ur.__importDefault||function(e){return e&&e.__esModule?e:{default:e}},Fu=Ou(Sa()),Uu=Ea();function Fr(e,t){var n={};return !e||typeof e!="string"||(0,Fu.default)(e,function(r,i){r&&i&&(n[(0,Uu.camelCase)(r,t)]=i);}),n}Fr.default=Fr;Aa.exports=Fr;});var ds=qt((K0,ms)=>{"use strict";var rr=Object.prototype.hasOwnProperty,fs=Object.prototype.toString,as=Object.defineProperty,ls=Object.getOwnPropertyDescriptor,ss=function(t){return typeof Array.isArray=="function"?Array.isArray(t):fs.call(t)==="[object Array]"},cs=function(t){if(!t||fs.call(t)!=="[object Object]")return !1;var n=rr.call(t,"constructor"),r=t.constructor&&t.constructor.prototype&&rr.call(t.constructor.prototype,"isPrototypeOf");if(t.constructor&&!n&&!r)return !1;var i;for(i in t);return typeof i>"u"||rr.call(t,i)},us=function(t,n){as&&n.name==="__proto__"?as(t,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):t[n.name]=n.newValue;},ps=function(t,n){if(n==="__proto__")if(rr.call(t,n)){if(ls)return ls(t,n).value}else return;return t[n]};ms.exports=function e(){var t,n,r,i,a,o,l=arguments[0],s=1,c=arguments.length,u=!1;for(typeof l=="boolean"&&(u=l,l=arguments[1]||{},s=2),(l==null||typeof l!="object"&&typeof l!="function")&&(l={});s<c;++s)if(t=arguments[s],t!=null)for(n in t)r=ps(l,n),i=ps(t,n),l!==i&&(u&&i&&(cs(i)||(a=ss(i)))?(a?(a=!1,o=r&&ss(r)?r:[]):o=r&&cs(r)?r:{},us(l,{name:n,newValue:e(u,o,i)})):typeof i<"u"&&us(l,{name:n,newValue:i}));return l};});var xn,V,_o,Ge,bo,zo,So,mr,hn,Yt,Co,gr,dr,hr,vn={},yn=[],Wc=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Kt=Array.isArray;function He(e,t){for(var n in t)e[n]=t[n];return e}function vr(e){e&&e.parentNode&&e.parentNode.removeChild(e);}function Me(e,t,n){var r,i,a,o={};for(a in t)a=="key"?r=t[a]:a=="ref"?i=t[a]:o[a]=t[a];if(arguments.length>2&&(o.children=arguments.length>3?xn.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)o[a]===void 0&&(o[a]=e.defaultProps[a]);return gn(e,o,r,i,null)}function gn(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++_o,__i:-1,__u:0};return i==null&&V.vnode!=null&&V.vnode(a),a}function be(e){return e.children}function Ie(e,t){this.props=e,this.context=t;}function ot(e,t){if(t==null)return e.__?ot(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ot(e):null}function qc(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],i=[],a=He({},t);a.__v=t.__v+1,V.vnode&&V.vnode(a),yr(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??ot(t),!!(32&t.__u),i),a.__v=t.__v,a.__.__k[a.__i]=a,Po(r,a,i),t.__e=t.__=null,a.__e!=n&&Eo(a);}}function Eo(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Eo(e)}function xo(e){(!e.__d&&(e.__d=true)&&Ge.push(e)&&!bn.__r++||bo!=V.debounceRendering)&&((bo=V.debounceRendering)||zo)(bn);}function bn(){try{for(var e,t=1;Ge.length;)Ge.length>t&&Ge.sort(So),e=Ge.shift(),t=Ge.length,qc(e);}finally{Ge.length=bn.__r=0;}}function Ao(e,t,n,r,i,a,o,l,s,c,u){var p,f,m,d,v,x,y=r&&r.__k||yn,_=t.length;for(s=Yc(n,t,y,s,_),p=0;p<_;p++)(m=n.__k[p])!=null&&(f=m.__i!=-1&&y[m.__i]||vn,m.__i=p,x=yr(e,m,f,i,a,o,l,s,c,u),d=m.__e,m.ref&&f.ref!=m.ref&&(f.ref&&br(f.ref,null,m),u.push(m.ref,m.__c||d,m)),v==null&&d!=null&&(v=d),4&m.__u?(s=To(m,s,e),f.__e&&(f.__e=null)):typeof m.type=="function"&&x!==void 0?s=x:d&&(s=d.nextSibling),m.__u&=-7);return n.__e=v,s}function Yc(e,t,n,r,i){var a,o,l,s,c,u=n.length,p=u,f=0;for(e.__k=new Array(i),a=0;a<i;a++)(o=t[a])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o=="string"||typeof o=="number"||typeof o=="bigint"||o.constructor==String?o=e.__k[a]=gn(null,o,null,null,null):Kt(o)?o=e.__k[a]=gn(be,{children:o},null,null,null):o.constructor===void 0&&o.__b>0?o=e.__k[a]=gn(o.type,o.props,o.key,o.ref?o.ref:null,o.__v):e.__k[a]=o,s=a+f,o.__=e,o.__b=e.__b+1,l=null,(c=o.__i=Kc(o,n,s,p))!=-1&&(p--,(l=n[c])&&(l.__u|=2)),l==null||l.__v==null?(c==-1&&(i>u?f--:i<u&&f++),typeof o.type!="function"&&(o.__u|=4)):c!=s&&(c==s-1?f--:c==s+1?f++:(c>s?f--:f++,o.__u|=4))):e.__k[a]=null;if(p)for(a=0;a<u;a++)(l=n[a])!=null&&(2&l.__u)==0&&(l.__e==r&&(r=ot(l)),Mo(l,l));return r}function To(e,t,n){var r,i;if(typeof e.type=="function"){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=To(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=ot(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Gt(e,t){return t=t||[],e==null||typeof e=="boolean"||(Kt(e)?e.some(function(n){Gt(n,t);}):t.push(e)),t}function Kc(e,t,n,r){var i,a,o,l=e.key,s=e.type,c=t[n],u=c!=null&&(2&c.__u)==0;if(c===null&&l==null||u&&l==c.key&&s==c.type)return n;if(r>(u?1:0)){for(i=n-1,a=n+1;i>=0||a<t.length;)if((c=t[o=i>=0?i--:a++])!=null&&(2&c.__u)==0&&l==c.key&&s==c.type)return o}return  -1}function wo(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Wc.test(t)?n:n+"px";}function dn(e,t,n,r,i){var a,o;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else {if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||wo(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||wo(e.style,t,n[t]);}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(Co,"$1")),o=t.toLowerCase(),t=o in e||t=="onFocusOut"||t=="onFocusIn"?o.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?r?n[Yt]=r[Yt]:(n[Yt]=gr,e.addEventListener(t,a?hr:dr,a)):e.removeEventListener(t,a?hr:dr,a);else {if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===false&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n));}}function ko(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[hn]==null)t[hn]=gr++;else if(t[hn]<n[Yt])return;return n(V.event?V.event(t):t)}}}function yr(e,t,n,r,i,a,o,l,s,c){var u,p,f,m,d,v,x,y,_,S,M,I,w,$,Y,q,k=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(s=!!(32&n.__u),a=[l=t.__e=n.__e]),(u=V.__b)&&u(t);e:if(typeof k=="function"){p=o.length;try{if(_=t.props,S=k.prototype&&k.prototype.render,M=(u=k.contextType)&&r[u.__c],I=u?M?M.props.value:u.__:r,n.__c?y=(f=t.__c=n.__c).__=f.__E:(S?t.__c=f=new k(_,I):(t.__c=f=new Ie(_,I),f.constructor=k,f.render=Xc),M&&M.sub(f),f.state||(f.state={}),f.__n=r,m=f.__d=!0,f.__h=[],f._sb=[]),S&&f.__s==null&&(f.__s=f.state),S&&k.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=He({},f.__s)),He(f.__s,k.getDerivedStateFromProps(_,f.__s))),d=f.props,v=f.state,f.__v=t,m)S&&k.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),S&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else {if(S&&k.getDerivedStateFromProps==null&&_!==d&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(_,I),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(_,f.__s,I)===!1){t.__v!=n.__v&&(f.props=_,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(Q){Q&&(Q.__=t);}),yn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&o.push(f),l=ot(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(_,f.__s,I),S&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(d,v,x);});}if(f.context=I,f.props=_,f.__P=e,f.__e=!1,w=V.__r,$=0,S)f.state=f.__s,f.__d=!1,w&&w(t),u=f.render(f.props,f.state,f.context),yn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,w&&w(t),u=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++$<25);f.state=f.__s,f.getChildContext!=null&&(r=He(He({},r),f.getChildContext())),S&&!m&&f.getSnapshotBeforeUpdate!=null&&(x=f.getSnapshotBeforeUpdate(d,v)),Y=u!=null&&u.type===be&&u.key==null?Lo(u.props.children):u,l=Ao(e,Kt(Y)?Y:[Y],t,n,r,i,a,o,l,s,c),f.base=t.__e,t.__u&=-161,f.__h.length&&o.push(f),y&&(f.__E=f.__=null);}catch(Q){if(o.length=p,t.__v=null,s||a!=null){if(Q.then){for(t.__u|=s?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;a!=null&&(a[a.indexOf(l)]=null),t.__e=l;}else if(a!=null)for(q=a.length;q--;)vr(a[q]);}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),Q.then||Io(t),V.__e(Q,t,n);}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=Gc(n.__e,t,n,r,i,a,o,s,c);return (u=V.diffed)&&u(t),128&t.__u?void 0:l}function Io(e){e&&(e.__c&&(e.__c.__e=true),e.__k&&e.__k.some(Io));}function Po(e,t,n){for(var r=0;r<n.length;r++)br(n[r],n[++r],n[++r]);V.__c&&V.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(a){a.call(i);});}catch(a){V.__e(a,i.__v);}});}function Lo(e){return typeof e!="object"||e==null||e.__b>0?e:Kt(e)?e.map(Lo):e.constructor!==void 0?null:He({},e)}function Gc(e,t,n,r,i,a,o,l,s){var c,u,p,f,m,d,v,x=n.props||vn,y=t.props,_=t.type;if(_=="svg"?i="http://www.w3.org/2000/svg":_=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),a!=null){for(c=0;c<a.length;c++)if((m=a[c])&&"setAttribute"in m==!!_&&(_?m.localName==_:m.nodeType==3)){e=m,a[c]=null;break}}if(e==null){if(_==null)return document.createTextNode(y);e=document.createElementNS(i,_,y.is&&y),l&&(V.__m&&V.__m(t,a),l=false),a=null;}if(_==null)x===y||l&&e.data==y||(e.data=y);else {if(a=_=="textarea"&&y.defaultValue!=null?null:a&&xn.call(e.childNodes),!l&&a!=null)for(x={},c=0;c<e.attributes.length;c++)x[(m=e.attributes[c]).name]=m.value;for(c in x)m=x[c],c=="dangerouslySetInnerHTML"?p=m:c=="children"||c in y||c=="value"&&"defaultValue"in y||c=="checked"&&"defaultChecked"in y||dn(e,c,null,m,i);for(c in y)m=y[c],c=="children"?f=m:c=="dangerouslySetInnerHTML"?u=m:c=="value"?d=m:c=="checked"?v=m:l&&typeof m!="function"||x[c]===m||dn(e,c,m,x[c],i);if(u)l||p&&(u.__html==p.__html||u.__html==e.innerHTML)||(e.innerHTML=u.__html),t.__k=[];else if(p&&(e.innerHTML=""),Ao(t.type=="template"?e.content:e,Kt(f)?f:[f],t,n,r,_=="foreignObject"?"http://www.w3.org/1999/xhtml":i,a,o,a?a[0]:n.__k&&ot(n,0),l,s),a!=null)for(c=a.length;c--;)vr(a[c]);l&&_!="textarea"||(c="value",_=="progress"&&d==null?e.removeAttribute("value"):d!=null&&(d!==e[c]||_=="progress"&&!d||_=="option"&&d!=x[c])&&dn(e,c,d,x[c],i),c="checked",v!=null&&v!=e[c]&&dn(e,c,v,x[c],i));}return e}function br(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t));}else e.current=t;}catch(i){V.__e(i,n);}}function Mo(e,t,n){var r,i;if(V.unmount&&V.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||br(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount();}catch(a){V.__e(a,t);}r.base=r.__P=r.__n=null;}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&Mo(r[i],t,n||typeof e.type!="function");n||vr(e.__e),e.__c=e.__=e.__e=void 0;}function Xc(e,t,n){return this.constructor(e,n)}function Xt(e,t,n){var r,i,a,o;t==document&&(t=document.documentElement),V.__&&V.__(e,t),i=(r="undefined"=="function")?null:t.__k,a=[],o=[],yr(t,e=(t).__k=Me(be,null,[e]),i||vn,vn,t.namespaceURI,i?null:t.firstChild?xn.call(t.childNodes):null,a,i?i.__e:t.firstChild,r,o),Po(a,e,o),e.props.children=null;}xn=yn.slice,V={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&!i.__)try{if((a=i.constructor)&&a.getDerivedStateFromError!=null&&(i.setState(a.getDerivedStateFromError(e)),o=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),o=i.__d),o)return i.__E=i}catch(l){e=l;}throw e}},_o=0,Ie.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=He({},this.state),typeof e=="function"&&(e=e(He({},n),this.props)),e&&He(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),xo(this));},Ie.prototype.forceUpdate=function(e){this.__v&&(this.__e=true,e&&this.__h.push(e),xo(this));},Ie.prototype.render=be,Ge=[],zo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,So=function(e,t){return e.__v.__b-t.__v.__b},bn.__r=0,mr=Math.random().toString(8),hn="__d"+mr,Yt="__a"+mr,Co=/(PointerCapture)$|Capture$/i,gr=0,dr=ko(false),hr=ko(true);var Ro=`*, ::before, ::after {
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
`;if(V){V.debounceRendering;V.debounceRendering=t=>{requestAnimationFrame(t);};}function No(e,t,n="cvz-widget-host"){let r=document.createElement("div");r.id=n,document.body.appendChild(r);let i=r.attachShadow({mode:"open"}),a=document.createElement("style");a.textContent=Ro,i.appendChild(a);let o=document.createElement("div");return o.id="cvz-root",i.appendChild(o),Xt(Me(t,{config:e}),o),{hostElement:r,root:o}}var St,ne,xr,Do,kn=0,$o=[],ae=V,Oo=ae.__b,Fo=ae.__r,Uo=ae.diffed,Bo=ae.__c,Vo=ae.unmount,jo=ae.__;function _n(e,t){ae.__h&&ae.__h(ne,e,kn||t),kn=0;var n=ne.__H||(ne.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function ge(e){return kn=1,Wo(Yo,e)}function Wo(e,t,n){var r=_n(St++,2);if(r.t=e,!r.__c&&(r.__=[Yo(void 0,t),function(l){var s=r.__N?r.__N[0]:r.__[0],c=r.t(s,l);s!==c&&(r.__N=[c,r.__[1]],r.__c.setState({}));}],r.__c=ne,!ne.__f)){var i=function(l,s,c){if(!r.__c.__H)return  true;var u=false,p=r.__c.props!==l;if(r.__c.__H.__.some(function(m){if(m.__N){u=true;var d=m.__[0];m.__=m.__N,m.__N=void 0,d!==m.__[0]&&(p=true);}}),a){var f=a.call(this,l,s,c);return u?f||p:f}return !u||p};ne.__f=true;var a=ne.shouldComponentUpdate,o=ne.componentWillUpdate;ne.componentWillUpdate=function(l,s,c){if(this.__e){var u=a;a=void 0,i(l,s,c),a=u;}o&&o.call(this,l,s,c);},ne.shouldComponentUpdate=i;}return r.__N||r.__}function Se(e,t){var n=_n(St++,3);!ae.__s&&kr(n.__H,t)&&(n.__=e,n.u=t,ne.__H.__h.push(n));}function qo(e,t){var n=_n(St++,4);!ae.__s&&kr(n.__H,t)&&(n.__=e,n.u=t,ne.__h.push(n));}function at(e){return kn=5,zn(function(){return {current:e}},[])}function zn(e,t){var n=_n(St++,7);return kr(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Qc(){for(var e;e=$o.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(wn),t.__h.some(wr),t.__h=[];}catch(n){t.__h=[],ae.__e(n,e.__v);}}}ae.__b=function(e){ne=null,Oo&&Oo(e);},ae.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),jo&&jo(e,t);},ae.__r=function(e){Fo&&Fo(e),St=0;var t=(ne=e.__c).__H;t&&(xr===ne?(t.__h=[],ne.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})):(t.__h.some(wn),t.__h.some(wr),t.__h=[],St=0)),xr=ne;},ae.diffed=function(e){Uo&&Uo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&($o.push(t)!==1&&Do===ae.requestAnimationFrame||((Do=ae.requestAnimationFrame)||Zc)(Qc)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0);})),xr=ne=null;},ae.__c=function(e,t){t.some(function(n){try{n.__h.some(wn),n.__h=n.__h.filter(function(r){return !r.__||wr(r)});}catch(r){t.some(function(i){i.__h&&(i.__h=[]);}),t=[],ae.__e(r,n.__v);}}),Bo&&Bo(e,t);},ae.unmount=function(e){Vo&&Vo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{wn(r);}catch(i){t=i;}}),n.__H=void 0,t&&ae.__e(t,n.__v));};var Ho=typeof requestAnimationFrame=="function";function Zc(e){var t,n=function(){clearTimeout(r),Ho&&cancelAnimationFrame(t),setTimeout(e);},r=setTimeout(n,35);Ho&&(t=requestAnimationFrame(n));}function wn(e){var t=ne,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),ne=t;}function wr(e){var t=ne;e.__c=e.__(),ne=t;}function kr(e,t){return !e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Yo(e,t){return typeof t=="function"?t(e):t}var zr="cvz_end_user_auth_v1",Ko="cvz_end_user_last_email",Sr="cvz_end_user_pending_checkout_v1";function Cr(e){try{return localStorage.getItem(e)}catch{return null}}function _r(e,t){try{localStorage.setItem(e,t);}catch{}}function Go(e){try{localStorage.removeItem(e);}catch{}}function Xo(){let e=Cr(zr);if(!e)return null;try{let t=JSON.parse(e);if(typeof t.token=="string"&&typeof t.expiresAt=="number"&&typeof t.email=="string")return t}catch{}return null}function lt(e){return e?e.expiresAt-300>Date.now()/1e3:false}function Jo(e){_r(zr,JSON.stringify(e)),_r(Ko,e.email);}function Qo(){Go(zr);}function Zo(){return Cr(Ko)}function ea(e){_r(Sr,JSON.stringify(e));}function ta(){let e=Cr(Sr);if(!e)return null;try{let t=JSON.parse(e);if(typeof t.pendingId=="string"&&typeof t.planId=="number")return t}catch{}return null}function na(){Go(Sr);}function ra(e){return e.type==="apiKey"?{"X-API-Key":e.token}:{Authorization:`Bearer ${e.token}`}}async function Sn(e){try{let t=await e.json();if(t&&typeof t.message=="string")return t.message;if(t&&typeof t.error=="string")return t.error}catch{}return `${e.status} ${e.statusText}`}async function ia(e,t,n){let r=await fetch(`${e}/api/chat/end_user/start_login`,{method:"POST",headers:{"Content-Type":"application/json",...ra(t)},body:JSON.stringify({email:n})});if(!r.ok)throw new Error(await Sn(r));return (await r.json()).pending_id}function Cn(e,t){return new Promise(n=>{let r=new EventSource(`${e}/api/chat/end_user/wait/${encodeURIComponent(t)}`),i=false,a=o=>{i||(i=true,r.close(),n(o));};r.onmessage=o=>{try{a(JSON.parse(o.data));}catch{a({status:"error"});}},r.onerror=()=>{a({status:"timed_out"});};})}async function Er(e,t){let n=await fetch(`${e}/api/chat/end_user/plans`,{headers:ra(t)});if(!n.ok)throw new Error(await Sn(n));return (await n.json()).plans}async function Ar(e,t){let n=await fetch(`${e}/api/chat/end_user/me`,{headers:{Authorization:`Bearer ${t}`}});if(!n.ok)throw new Error(await Sn(n));return await n.json()}async function oa(e,t,n,r,i){let a=await fetch(`${e}/api/chat/end_user/checkout`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({plan_id:n,success_url:r,cancel_url:i})});if(!a.ok)throw new Error(await Sn(a));let o=await a.json();return {checkoutUrl:o.checkout_url,pendingId:o.pending_id}}var eu=0;function b(e,t,n,r,i,a){t||(t={});var o,l,s=t;if("ref"in s)for(l in s={},t)l=="ref"?o=t[l]:s[l]=t[l];var c={type:e,props:s,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--eu,__i:-1,__u:0,__source:i,__self:a};if(typeof e=="function"&&(o=e.defaultProps))for(l in o)s[l]===void 0&&(s[l]=o[l]);return V.vnode&&V.vnode(c),c}var tu=60*1e3;function nu(e,t){try{return new Intl.NumberFormat(void 0,{style:"currency",currency:t.toUpperCase()}).format(e/100)}catch{return `${(e/100).toFixed(2)} ${t.toUpperCase()}`}}function ru(e){return new Date(e*1e3).toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}var aa=({open:e,onClose:t,darkMode:n,baseUrl:r,getBaseAuth:i,endUserAuth:a,onAuthenticated:o,initialEmail:l})=>{let[s,c]=ge("email"),[u,p]=ge(""),[f,m]=ge(null),[d,v]=ge(0),[x,y]=ge(null),[_,S]=ge([]),[M,I]=ge(null),[w,$]=ge(Date.now());if(Se(()=>{e&&(m(null),a?(p(a.email),c("status"),Ar(r,a.token).then(y).catch(R=>m(R instanceof Error?R.message:String(R)))):(p(l??""),c("email")));},[e]),Se(()=>{if(d<=Date.now())return;let R=setInterval(()=>$(Date.now()),1e3);return ()=>clearInterval(R)},[d]),!e)return null;let Y=Math.max(0,Math.ceil((d-w)/1e3)),q=async()=>{let R=u.trim();if(!R||!R.includes("@")){m("Enter a valid email address.");return}m(null),c("waiting");try{let te=await i(),de=await ia(r,te,R);v(Date.now()+tu);let h=await Cn(r,de);if(h.status==="verified"){let ce={token:h.chat_token,expiresAt:h.expires_at,email:R};o(ce);try{let he=await Ar(r,ce.token);if(y(he),he.total_vtokens_remaining>0||he.subscription_status==="active")c("status");else {let me=await Er(r,{token:ce.token,type:"bearer"});S(me),c("plans");}}catch{c("status");}}else h.status==="timed_out"?(m("That link expired before it was clicked. You can send a new one below."),c("email")):(m("Something went wrong confirming your login. Please try again."),c("email"));}catch(te){m(te instanceof Error?te.message:String(te)),c("email");}},k=async()=>{if(a){m(null);try{let R=await Er(r,{token:a.token,type:"bearer"});S(R),c("plans");}catch(R){m(R instanceof Error?R.message:String(R));}}},Q=async R=>{if(a){m(null),I(R.id);try{let te=window.location.href,{checkoutUrl:de,pendingId:h}=await oa(r,a.token,R.id,te,te);ea({pendingId:h,planId:R.id}),window.location.href=de;}catch(te){m(te instanceof Error?te.message:String(te)),I(null);}}},K=n?"cvz-text-gray-100":"cvz-text-gray-800",P=n?"cvz-text-gray-400":"cvz-text-gray-500",j=n?"cvz-bg-gray-800":"cvz-bg-white",W=n?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100":"cvz-bg-white cvz-border-gray-300 cvz-text-gray-800",Z="cvz-bg-blue-600 hover:cvz-bg-blue-700 cvz-text-white disabled:cvz-opacity-50 disabled:cvz-cursor-not-allowed";return b("div",{className:"cvz-absolute cvz-inset-0 cvz-z-20 cvz-flex cvz-flex-col",children:b("div",{className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-5 cvz-flex cvz-flex-col cvz-gap-4 ${j}`,children:[b("div",{className:"cvz-flex cvz-justify-between cvz-items-start",children:[b("h3",{className:`cvz-font-bold cvz-text-lg ${K}`,children:"Account"}),b("button",{onClick:t,className:`cvz-p-1 cvz-rounded-md ${n?"cvz-text-gray-400 hover:cvz-text-white":"cvz-text-gray-400 hover:cvz-text-gray-700"}`,title:"Close",children:"\u2715"})]}),f&&b("p",{className:"cvz-text-sm cvz-text-red-500",children:f}),s==="email"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[b("p",{className:`cvz-text-sm ${P}`,children:"Enter your email and we'll send you a login link - use it to access a plan you've already bought, or to start a new one."}),b("input",{type:"email",value:u,onInput:R=>p(R.target.value),placeholder:"you@example.com",className:`cvz-border cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm ${W}`,onKeyDown:R=>{R.key==="Enter"&&q();}}),b("button",{onClick:q,disabled:Y>0,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${Z}`,children:Y>0?`Wait ${Y}s to resend`:"Send login link"})]}),s==="waiting"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-2 cvz-items-center cvz-py-6 cvz-text-center",children:[b("p",{className:`cvz-text-sm ${K}`,children:"Check your email"}),b("p",{className:`cvz-text-xs ${P}`,children:["We sent a login link to ",u,". Click it to continue - this can stay open while you do."]})]}),s==="status"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[b("p",{className:`cvz-text-sm ${K}`,children:["Signed in as ",a?.email]}),x?b("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-text-sm cvz-flex cvz-flex-col cvz-gap-1 ${n?"cvz-border-gray-600":"cvz-border-gray-200"} ${K}`,children:[b("span",{children:[Math.floor(x.total_vtokens_remaining).toLocaleString()," tokens left"]}),x.plan_name&&b("span",{className:P,children:["Plan: ",x.plan_name]}),x.current_period_end&&b("span",{className:P,children:["Renews ",ru(x.current_period_end)]})]}):b("p",{className:`cvz-text-sm ${P}`,children:"Loading your balance..."}),b("button",{onClick:k,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${Z}`,children:"Buy more"}),b("button",{onClick:()=>{c("email"),m(null);},className:`cvz-text-xs cvz-underline cvz-self-start ${P}`,children:"Use a different email"})]}),s==="plans"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[_.length===0&&b("p",{className:`cvz-text-sm ${P}`,children:"No plans are available right now."}),_.map(R=>b("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-flex cvz-justify-between cvz-items-center ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[b("div",{children:[b("p",{className:`cvz-text-sm cvz-font-medium ${K}`,children:R.name}),b("p",{className:`cvz-text-xs ${P}`,children:[nu(R.price_cents,R.currency),R.kind==="subscription"?" / period":""," \xB7 ",R.included_vtokens.toLocaleString()," tokens"]})]}),b("button",{onClick:()=>Q(R),disabled:M===R.id,className:`cvz-rounded-lg cvz-px-3 cvz-py-1.5 cvz-text-sm cvz-font-medium ${Z}`,children:M===R.id?"Redirecting...":"Buy"})]},R.id)),a&&b("button",{onClick:()=>c("status"),className:`cvz-text-xs cvz-underline cvz-self-start ${P}`,children:"Back"})]})]})})};var iu="calc(100vw - 2rem)",ou="calc(100dvh - 8rem)",la=e=>{if(!e?.position)return {bottom:"1rem",right:"1rem"};if(typeof e.position=="string")switch(e.position){case "bottom-right":return {bottom:"1rem",right:"1rem"};case "bottom-left":return {bottom:"1rem",left:"1rem"};case "top-right":return {top:"1rem",right:"1rem"};case "top-left":return {top:"1rem",left:"1rem"};default:return {bottom:"1rem",right:"1rem"}}else {let t={};return e.position.bottom&&(t.bottom=e.position.bottom),e.position.top&&(t.top=e.position.top),e.position.left&&(t.left=e.position.left),e.position.right&&(t.right=e.position.right),t}},sa=e=>{let t={maxWidth:iu,maxHeight:ou};if(!e?.dialogSize)return {width:"350px",height:"500px",...t};if(typeof e.dialogSize=="string")switch(e.dialogSize){case "small":return {width:"300px",height:"400px",...t};case "medium":return {width:"350px",height:"500px",...t};case "large":return {width:"400px",height:"600px",...t};default:return {width:"350px",height:"500px",...t}}else return {width:`${Math.max(250,e.dialogSize.width)}px`,height:`${Math.max(300,e.dialogSize.height)}px`,...t}},ca=e=>e?.frameColor||"#E5E7EB",ua=(e,t)=>{let n=e?.buttonColor;return t?{backgroundColor:n?.open||"#1F2937"}:{backgroundColor:n?.normal||"#2563EB","--hover-color":n?.hover||"#1D4ED8"}};function pa(e,t){let n={};return (e[e.length-1]===""?[...e,""]:e).join((n.padRight?" ":"")+","+(n.padLeft===false?"":" ")).trim()}var au=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,lu=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,su={};function En(e,t){return ((su).jsx?lu:au).test(e)}var cu=/[ \t\n\f\r]/g;function Tr(e){return typeof e=="object"?e.type==="text"?fa(e.value):false:fa(e)}function fa(e){return e.replace(cu,"")===""}var $e=class{constructor(t,n,r){this.normal=n,this.property=t,r&&(this.space=r);}};$e.prototype.normal={};$e.prototype.property={};$e.prototype.space=void 0;function Ir(e,t){let n={},r={};for(let i of e)Object.assign(n,i.property),Object.assign(r,i.normal);return new $e(n,r,t)}function Jt(e){return e.toLowerCase()}var fe=class{constructor(t,n){this.attribute=n,this.property=t;}};fe.prototype.attribute="";fe.prototype.booleanish=false;fe.prototype.boolean=false;fe.prototype.commaOrSpaceSeparated=false;fe.prototype.commaSeparated=false;fe.prototype.defined=false;fe.prototype.mustUseProperty=false;fe.prototype.number=false;fe.prototype.overloadedBoolean=false;fe.prototype.property="";fe.prototype.spaceSeparated=false;fe.prototype.space=void 0;var Qt={};vo(Qt,{boolean:()=>H,booleanish:()=>re,commaOrSpaceSeparated:()=>_e,commaSeparated:()=>We,number:()=>C,overloadedBoolean:()=>An,spaceSeparated:()=>J});var uu=0,H=st(),re=st(),An=st(),C=st(),J=st(),We=st(),_e=st();function st(){return 2**++uu}var Pr=Object.keys(Qt),ct=class extends fe{constructor(t,n,r,i){let a=-1;if(super(t,n),ma(this,"space",i),typeof r=="number")for(;++a<Pr.length;){let o=Pr[a];ma(this,Pr[a],(r&Qt[o])===Qt[o]);}}};ct.prototype.defined=true;function ma(e,t,n){n&&(e[t]=n);}function Ee(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let a=new ct(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(a.mustUseProperty=true),t[r]=a,n[Jt(r)]=r,n[Jt(a.attribute)]=r;}return new $e(t,n,e.space)}var Lr=Ee({properties:{ariaActiveDescendant:null,ariaAtomic:re,ariaAutoComplete:null,ariaBusy:re,ariaChecked:re,ariaColCount:C,ariaColIndex:C,ariaColSpan:C,ariaControls:J,ariaCurrent:null,ariaDescribedBy:J,ariaDetails:null,ariaDisabled:re,ariaDropEffect:J,ariaErrorMessage:null,ariaExpanded:re,ariaFlowTo:J,ariaGrabbed:re,ariaHasPopup:null,ariaHidden:re,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:J,ariaLevel:C,ariaLive:null,ariaModal:re,ariaMultiLine:re,ariaMultiSelectable:re,ariaOrientation:null,ariaOwns:J,ariaPlaceholder:null,ariaPosInSet:C,ariaPressed:re,ariaReadOnly:re,ariaRelevant:null,ariaRequired:re,ariaRoleDescription:J,ariaRowCount:C,ariaRowIndex:C,ariaRowSpan:C,ariaSelected:re,ariaSetSize:C,ariaSort:null,ariaValueMax:C,ariaValueMin:C,ariaValueNow:C,ariaValueText:null,role:null},transform(e,t){return t==="role"?t:"aria-"+t.slice(4).toLowerCase()}});function Tn(e,t){return t in e?e[t]:t}function In(e,t){return Tn(e,t.toLowerCase())}var da=Ee({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:We,acceptCharset:J,accessKey:J,action:null,allow:null,allowFullScreen:H,allowPaymentRequest:H,allowUserMedia:H,alpha:H,alt:null,as:null,async:H,autoCapitalize:null,autoComplete:J,autoFocus:H,autoPlay:H,blocking:J,capture:null,charSet:null,checked:H,cite:null,className:J,closedBy:null,colorSpace:null,cols:C,colSpan:C,command:null,commandFor:null,content:null,contentEditable:re,controls:H,controlsList:J,coords:C|We,crossOrigin:null,data:null,dateTime:null,decoding:null,default:H,defer:H,dir:null,dirName:null,disabled:H,download:An,draggable:re,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:H,formTarget:null,headers:J,height:C,hidden:An,high:C,href:null,hrefLang:null,htmlFor:J,httpEquiv:J,id:null,imageSizes:null,imageSrcSet:null,inert:H,inputMode:null,integrity:null,is:null,isMap:H,itemId:null,itemProp:J,itemRef:J,itemScope:H,itemType:J,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:H,low:C,manifest:null,max:null,maxLength:C,media:null,method:null,min:null,minLength:C,multiple:H,muted:H,name:null,nonce:null,noModule:H,noValidate:H,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:H,optimum:C,pattern:null,ping:J,placeholder:null,playsInline:H,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:H,referrerPolicy:null,rel:J,required:H,reversed:H,rows:C,rowSpan:C,sandbox:J,scope:null,scoped:H,seamless:H,selected:H,shadowRootClonable:H,shadowRootCustomElementRegistry:H,shadowRootDelegatesFocus:H,shadowRootMode:null,shadowRootSerializable:H,shape:null,size:C,sizes:null,slot:null,span:C,spellCheck:re,src:null,srcDoc:null,srcLang:null,srcSet:null,start:C,step:null,style:null,tabIndex:C,target:null,title:null,translate:null,type:null,typeMustMatch:H,useMap:null,value:re,width:C,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:J,axis:null,background:null,bgColor:null,border:C,borderColor:null,bottomMargin:C,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:H,declare:H,event:null,face:null,frame:null,frameBorder:null,hSpace:C,leftMargin:C,link:null,longDesc:null,lowSrc:null,marginHeight:C,marginWidth:C,noResize:H,noHref:H,noShade:H,noWrap:H,object:null,profile:null,prompt:null,rev:null,rightMargin:C,rules:null,scheme:null,scrolling:re,standby:null,summary:null,text:null,topMargin:C,valueType:null,version:null,vAlign:null,vLink:null,vSpace:C,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:H,disablePictureInPicture:H,disableRemotePlayback:H,exportParts:We,part:J,prefix:null,property:null,results:C,security:null,unselectable:null},space:"html",transform:In});var ha=Ee({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:_e,accentHeight:C,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:C,amplitude:C,arabicForm:null,ascent:C,attributeName:null,attributeType:null,azimuth:C,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:C,by:null,calcMode:null,capHeight:C,className:J,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:C,diffuseConstant:C,direction:null,display:null,dur:null,divisor:C,dominantBaseline:null,download:H,dx:null,dy:null,edgeMode:null,editable:null,elevation:C,enableBackground:null,end:null,event:null,exponent:C,externalResourcesRequired:null,fill:null,fillOpacity:C,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:We,g2:We,glyphName:We,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:C,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:C,horizOriginX:C,horizOriginY:C,id:null,ideographic:C,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:C,k:C,k1:C,k2:C,k3:C,k4:C,kernelMatrix:_e,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:C,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:C,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:C,overlineThickness:C,paintOrder:null,panose1:null,path:null,pathLength:C,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:J,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:C,pointsAtY:C,pointsAtZ:C,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:_e,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:_e,rev:_e,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:_e,requiredFeatures:_e,requiredFonts:_e,requiredFormats:_e,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:C,specularExponent:C,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:C,strikethroughThickness:C,string:null,stroke:null,strokeDashArray:_e,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:C,strokeOpacity:C,strokeWidth:null,style:null,surfaceScale:C,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:_e,tabIndex:C,tableValues:null,target:null,targetX:C,targetY:C,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:_e,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:C,underlineThickness:C,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:C,values:null,vAlphabetic:C,vMathematical:C,vectorEffect:null,vHanging:C,vIdeographic:C,version:null,vertAdvY:C,vertOriginX:C,vertOriginY:C,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:C,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Tn});var Mr=Ee({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,t){return "xlink:"+t.slice(5).toLowerCase()}});var Rr=Ee({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:In});var Nr=Ee({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,t){return "xml:"+t.slice(3).toLowerCase()}});var Dr={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"};var pu=/[A-Z]/g,ga=/-[a-z]/g,fu=/^data[-\w.:]+$/i;function Or(e,t){let n=Jt(t),r=t,i=fe;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&fu.test(t)){if(t.charAt(4)==="-"){let a=t.slice(5).replace(ga,du);r="data"+a.charAt(0).toUpperCase()+a.slice(1);}else {let a=t.slice(4);if(!ga.test(a)){let o=a.replace(pu,mu);o.charAt(0)!=="-"&&(o="-"+o),t="data"+o;}}i=ct;}return new i(r,t)}function mu(e){return "-"+e.toLowerCase()}function du(e){return e.charAt(1).toUpperCase()}var va=Ir([Lr,da,Mr,Rr,Nr],"html"),Pn=Ir([Lr,ha,Mr,Rr,Nr],"svg");function ya(e){return e.join(" ").trim()}var Ma=yo(Ta());var Mn=Ia("end"),Ct=Ia("start");function Ia(e){return t;function t(n){let r=n&&n.position&&n.position[e]||{};if(typeof r.line=="number"&&r.line>0&&typeof r.column=="number"&&r.column>0)return {line:r.line,column:r.column,offset:typeof r.offset=="number"&&r.offset>-1?r.offset:void 0}}}function Br(e){let t=Ct(e),n=Mn(e);if(t&&n)return {start:t,end:n}}function Xe(e){return !e||typeof e!="object"?"":"position"in e||"type"in e?Pa(e.position):"start"in e||"end"in e?Pa(e):"line"in e||"column"in e?Vr(e):""}function Vr(e){return La(e&&e.line)+":"+La(e&&e.column)}function Pa(e){return Vr(e&&e.start)+"-"+Vr(e&&e.end)}function La(e){return e&&typeof e=="number"?e:1}var le=class extends Error{constructor(t,n,r){super(),typeof n=="string"&&(r=n,n=void 0);let i="",a={},o=false;if(n&&("line"in n&&"column"in n?a={place:n}:"start"in n&&"end"in n?a={place:n}:"type"in n?a={ancestors:[n],place:n.position}:a={...n}),typeof t=="string"?i=t:!a.cause&&t&&(o=true,i=t.message,a.cause=t),!a.ruleId&&!a.source&&typeof r=="string"){let s=r.indexOf(":");s===-1?a.ruleId=r:(a.source=r.slice(0,s),a.ruleId=r.slice(s+1));}if(!a.place&&a.ancestors&&a.ancestors){let s=a.ancestors[a.ancestors.length-1];s&&(a.place=s.position);}let l=a.place&&"start"in a.place?a.place.start:a.place;this.ancestors=a.ancestors||void 0,this.cause=a.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=i,this.line=l?l.line:void 0,this.name=Xe(a.place)||"1:1",this.place=a.place||void 0,this.reason=this.message,this.ruleId=a.ruleId||void 0,this.source=a.source||void 0,this.stack=o&&a.cause&&typeof a.cause.stack=="string"?a.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0;}};le.prototype.file="";le.prototype.name="";le.prototype.reason="";le.prototype.message="";le.prototype.stack="";le.prototype.column=void 0;le.prototype.line=void 0;le.prototype.ancestors=void 0;le.prototype.cause=void 0;le.prototype.fatal=void 0;le.prototype.place=void 0;le.prototype.ruleId=void 0;le.prototype.source=void 0;var jr={}.hasOwnProperty,Bu=new Map,Vu=/[A-Z]/g,ju=new Set(["table","tbody","thead","tfoot","tr"]),Hu=new Set(["td","th"]),Ra="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function Hr(e,t){if(!t||t.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");r=Ju(n,t.jsxDEV);}else {if(typeof t.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof t.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");r=Xu(n,t.jsx,t.jsxs);}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||"react",evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||false,passKeys:t.passKeys!==false,passNode:t.passNode||false,schema:t.space==="svg"?Pn:va,stylePropertyNameCase:t.stylePropertyNameCase||"dom",tableCellAlignToStyle:t.tableCellAlignToStyle!==false},a=Na(i,e,void 0);return a&&typeof a!="string"?a:i.create(e,i.Fragment,{children:a||void 0},void 0)}function Na(e,t,n){if(t.type==="element")return $u(e,t,n);if(t.type==="mdxFlowExpression"||t.type==="mdxTextExpression")return Wu(e,t);if(t.type==="mdxJsxFlowElement"||t.type==="mdxJsxTextElement")return Yu(e,t,n);if(t.type==="mdxjsEsm")return qu(e,t);if(t.type==="root")return Ku(e,t,n);if(t.type==="text")return Gu(e,t)}function $u(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()==="svg"&&r.space==="html"&&(i=Pn,e.schema=i),e.ancestors.push(t);let a=Oa(e,t.tagName,false),o=Qu(e,t),l=Wr(e,t);return ju.has(t.tagName)&&(l=l.filter(function(s){return typeof s=="string"?!Tr(s):true})),Da(e,o,a,t),$r(o,l),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function Wu(e,t){if(t.data&&t.data.estree&&e.evaluater){let r=t.data.estree.body[0];return r.type,e.evaluater.evaluateExpression(r.expression)}en(e,t.position);}function qu(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);en(e,t.position);}function Yu(e,t,n){let r=e.schema,i=r;t.name==="svg"&&r.space==="html"&&(i=Pn,e.schema=i),e.ancestors.push(t);let a=t.name===null?e.Fragment:Oa(e,t.name,true),o=Zu(e,t),l=Wr(e,t);return Da(e,o,a,t),$r(o,l),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function Ku(e,t,n){let r={};return $r(r,Wr(e,t)),e.create(t,e.Fragment,r,n)}function Gu(e,t){return t.value}function Da(e,t,n,r){typeof n!="string"&&n!==e.Fragment&&e.passNode&&(t.node=r);}function $r(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n);}}function Xu(e,t,n){return r;function r(i,a,o,l){let c=Array.isArray(o.children)?n:t;return l?c(a,o,l):c(a,o)}}function Ju(e,t){return n;function n(r,i,a,o){let l=Array.isArray(a.children),s=Ct(r);return t(i,a,o,l,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function Qu(e,t){let n={},r,i;for(i in t.properties)if(i!=="children"&&jr.call(t.properties,i)){let a=ep(e,i,t.properties[i]);if(a){let[o,l]=a;e.tableCellAlignToStyle&&o==="align"&&typeof l=="string"&&Hu.has(t.tagName)?r=l:n[o]=l;}}if(r){let a=n.style||(n.style={});a[e.stylePropertyNameCase==="css"?"text-align":"textAlign"]=r;}return n}function Zu(e,t){let n={};for(let r of t.attributes)if(r.type==="mdxJsxExpressionAttribute")if(r.data&&r.data.estree&&e.evaluater){let a=r.data.estree.body[0];a.type;let o=a.expression;o.type;let l=o.properties[0];l.type,Object.assign(n,e.evaluater.evaluateExpression(l.argument));}else en(e,t.position);else {let i=r.name,a;if(r.value&&typeof r.value=="object")if(r.value.data&&r.value.data.estree&&e.evaluater){let l=r.value.data.estree.body[0];l.type,a=e.evaluater.evaluateExpression(l.expression);}else en(e,t.position);else a=r.value===null?true:r.value;n[i]=a;}return n}function Wr(e,t){let n=[],r=-1,i=e.passKeys?new Map:Bu;for(;++r<t.children.length;){let a=t.children[r],o;if(e.passKeys){let s=a.type==="element"?a.tagName:a.type==="mdxJsxFlowElement"||a.type==="mdxJsxTextElement"?a.name:void 0;if(s){let c=i.get(s)||0;o=s+"-"+c,i.set(s,c+1);}}let l=Na(e,a,o);l!==void 0&&n.push(l);}return n}function ep(e,t,n){let r=Or(e.schema,t);if(!(n==null||typeof n=="number"&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?pa(n):ya(n)),r.property==="style"){let i=typeof n=="object"?n:tp(e,String(n));return e.stylePropertyNameCase==="css"&&(i=np(i)),["style",i]}return [e.elementAttributeNameCase==="react"&&r.space?Dr[r.property]||r.property:r.attribute,n]}}function tp(e,t){try{return (0,Ma.default)(t,{reactCompat:!0})}catch(n){if(e.ignoreInvalidStyle)return {};let r=n,i=new le("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:r,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw i.file=e.filePath||void 0,i.url=Ra+"#cannot-parse-style-attribute",i}}function Oa(e,t,n){let r;if(!n)r={type:"Literal",value:t};else if(t.includes(".")){let i=t.split("."),a=-1,o;for(;++a<i.length;){let l=En(i[a])?{type:"Identifier",name:i[a]}:{type:"Literal",value:i[a]};o=o?{type:"MemberExpression",object:o,property:l,computed:!!(a&&l.type==="Literal"),optional:false}:l;}r=o;}else r=En(t)&&!/^[a-z]/.test(t)?{type:"Identifier",name:t}:{type:"Literal",value:t};if(r.type==="Literal"){let i=r.value;return jr.call(e.components,i)?e.components[i]:i}if(e.evaluater)return e.evaluater.evaluateExpression(r);en(e);}function en(e,t){let n=new le("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=e.filePath||void 0,n.url=Ra+"#cannot-handle-mdx-estrees-without-createevaluater",n}function np(e){let t={},n;for(n in e)jr.call(e,n)&&(t[rp(n)]=e[n]);return t}function rp(e){let t=e.replace(Vu,ip);return t.slice(0,3)==="ms-"&&(t="-"+t),t}function ip(e){return "-"+e.toLowerCase()}var tn={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]};function lp(e,t){for(var n in t)e[n]=t[n];return e}function Fa(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return  true;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return  true;return  false}function Ya(e,t){var n=t(),r=ge({t:{__:n,u:t}}),i=r[0].t,a=r[1];return qo(function(){i.__=n,i.u=t,qr(i)&&a({t:i});},[e,n,t]),Se(function(){return qr(i)&&a({t:i}),e(function(){qr(i)&&a({t:i});})},[e]),n}function qr(e){try{return !((t=e.__)===(n=e.u())&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return  true}var t,n;}function Ua(e,t){this.props=e,this.context=t;}(Ua.prototype=new Ie).isPureReactComponent=true,Ua.prototype.shouldComponentUpdate=function(e,t){return Fa(this.props,e)||Fa(this.state,t)};var Ba=V.__b;V.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Ba&&Ba(e);};var sp=V.__e;V.__e=function(e,t,n,r){if(e.then){for(var i,a=t;a=a.__;)if((i=a.__c)&&i.__c)return t.__e==null&&(t.__e=n.__e,t.__k=n.__k||[]),i.__c(e,t)}sp(e,t,n,r);};var Va=V.unmount;function Ka(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c();}),e.__c.__H=null),(e=lp({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=true,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return Ka(r,t,n)})),e}function Ga(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return Ga(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=true,e.__c.__P=n)),e}function Yr(){this.__u=0,this.o=null,this.__b=null;}function Xa(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function Rn(){this.i=null,this.l=null;}V.unmount=function(e){var t=e.__c;t&&(t.__z=true),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),Va&&Va(e);},(Yr.prototype=new Ie).__c=function(e,t){var n=t.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var i=Xa(r.__v),a=false,o=function(){a||r.__z||(a=true,n.__R=null,i?i(s):s());};n.__R=o;var l=n.__P;n.__P=null;var s=function(){if(!--r.__u){if(r.state.__a){var c=r.state.__a;r.__v.__k[0]=Ga(c,c.__c.__P,c.__c.__O);}var u;for(r.setState({__a:r.__b=null});u=r.o.pop();)u.__P=l,u.forceUpdate();}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(o,o);},Yr.prototype.componentWillUnmount=function(){this.o=[];},Yr.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=Ka(this.__b,n,r.__O=r.__P);}this.__b=null;}var i=t.__a&&Me(be,null,e.fallback);return i&&(i.__u&=-33),[Me(be,null,t.__a?null:e.children),i]};var ja=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2];}};(Rn.prototype=new Ie).__a=function(e){var t=this,n=Xa(t.__v),r=t.l.get(e);return r[0]++,function(i){var a=function(){t.props.revealOrder?(r.push(i),ja(t,e,r)):i();};n?n(a):a();}},Rn.prototype.render=function(e){this.i=null,this.l=new Map;var t=Gt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},Rn.prototype.componentDidUpdate=Rn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){ja(e,n,t);});};var cp=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,up=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,pp=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,fp=/[A-Z0-9]/g,mp=typeof document<"u",dp=function(e){return (typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Ie.prototype.isReactComponent=true,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Ie.prototype,e,{configurable:true,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:true,writable:true,value:t});}});});var Ha=V.event;V.event=function(e){return Ha&&(e=Ha(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var hp={configurable:true,get:function(){return this.class}},$a=V.vnode;V.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,i={},a=r.indexOf("-")==-1;for(var o in n){var l=n[o];if(!(o==="value"&&"defaultValue"in n&&l==null||mp&&o==="children"&&r==="noscript"||o==="class"||o==="className")){var s=o.toLowerCase();o==="defaultValue"&&"value"in n&&n.value==null?o="value":o==="download"&&l===true?l="":s==="translate"&&l==="no"?l=false:s[0]==="o"&&s[1]==="n"?s==="ondoubleclick"?o="ondblclick":s!=="onchange"||r!=="input"&&r!=="textarea"||dp(n.type)?s==="onfocus"?o="onfocusin":s==="onblur"?o="onfocusout":pp.test(o)&&(o=s):s=o="oninput":a&&up.test(o)?o=o.replace(fp,"-$&").toLowerCase():l===null&&(l=void 0),s==="oninput"&&i[o=s]&&(o="oninputCapture"),i[o]=l;}}r=="select"&&(i.multiple&&Array.isArray(i.value)&&(i.value=Gt(n.children).forEach(function(c){c.props.selected=i.value.indexOf(c.props.value)!=-1;})),i.defaultValue!=null&&(i.value=Gt(n.children).forEach(function(c){c.props.selected=i.multiple?i.defaultValue.indexOf(c.props.value)!=-1:i.defaultValue==c.props.value;}))),n.class&&!n.className?(i.class=n.class,Object.defineProperty(i,"className",hp)):n.className&&(i.class=i.className=n.className),t.props=i;})(e),e.$$typeof=cp,$a&&$a(e);};var Wa=V.__r;V.__r=function(e){Wa&&Wa(e),e.__c;};var qa=V.diffed;V.diffed=function(e){qa&&qa(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value);};var gp={};function pt(e,t){let n=gp,r=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:true,i=typeof n.includeHtml=="boolean"?n.includeHtml:true;return Za(e,r,i)}function Za(e,t,n){if(vp(e)){if("value"in e)return e.type==="html"&&!n?"":e.value;if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return Qa(e.children,t,n)}return Array.isArray(e)?Qa(e,t,n):""}function Qa(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=Za(e[i],t,n);return r.join("")}function vp(e){return !!(e&&typeof e=="object")}var el=document.createElement("i");function Et(e){let t="&"+e+";";el.innerHTML=t;let n=el.textContent;return n.charCodeAt(n.length-1)===59&&e!=="semi"||n===t?false:n}function se(e,t,n,r){let i=e.length,a=0,o;if(t<0?t=-t>i?0:i+t:t=t>i?i:t,n=n>0?n:0,r.length<1e4)o=Array.from(r),o.unshift(t,n),e.splice(...o);else for(n&&e.splice(t,n);a<r.length;)o=r.slice(a,a+1e4),o.unshift(t,0),e.splice(...o),a+=1e4,t+=1e4;}function xe(e,t){return e.length>0?(se(e,e.length,0,t),e):t}var tl={}.hasOwnProperty;function Nn(e){let t={},n=-1;for(;++n<e.length;)yp(t,e[n]);return t}function yp(e,t){let n;for(n in t){let i=(tl.call(e,n)?e[n]:void 0)||(e[n]={}),a=t[n],o;if(a)for(o in a){tl.call(i,o)||(i[o]=[]);let l=a[o];bp(i[o],Array.isArray(l)?l:l?[l]:[]);}}}function bp(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add==="after"?e:r).push(t[n]);se(e,0,0,r);}function Dn(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"\uFFFD":String.fromCodePoint(n)}function ve(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var pe=Je(/[A-Za-z]/),ie=Je(/[\dA-Za-z]/),nl=Je(/[#-'*+\--9=?A-Z^-~]/);function ft(e){return e!==null&&(e<32||e===127)}var nn=Je(/\d/),rl=Je(/[\dA-Fa-f]/),il=Je(/[!-/:-@[-`{-~]/);function T(e){return e!==null&&e<-2}function G(e){return e!==null&&(e<0||e===32)}function F(e){return e===-2||e===-1||e===32}var mt=Je(/\p{P}|\p{S}/u),Re=Je(/\s/);function Je(e){return t;function t(n){return n!==null&&n>-1&&e.test(String.fromCharCode(n))}}function Ae(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let a=e.charCodeAt(n),o="";if(a===37&&ie(e.charCodeAt(n+1))&&ie(e.charCodeAt(n+2)))i=2;else if(a<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a))||(o=String.fromCharCode(a));else if(a>55295&&a<57344){let l=e.charCodeAt(n+1);a<56320&&l>56319&&l<57344?(o=String.fromCharCode(a,l),i=1):o="\uFFFD";}else o=String.fromCharCode(a);o&&(t.push(e.slice(r,n),encodeURIComponent(o)),r=n+i+1,o=""),i&&(n+=i,i=0);}return t.join("")+e.slice(r)}function D(e,t,n,r){let i=r?r-1:Number.POSITIVE_INFINITY,a=0;return o;function o(s){return F(s)?(e.enter(n),l(s)):t(s)}function l(s){return F(s)&&a++<i?(e.consume(s),l):(e.exit(n),t(s))}}var ol={tokenize:xp};function xp(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(l){if(l===null){e.consume(l);return}return e.enter("lineEnding"),e.consume(l),e.exit("lineEnding"),D(e,t,"linePrefix")}function i(l){return e.enter("paragraph"),a(l)}function a(l){let s=e.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=s),n=s,o(l)}function o(l){if(l===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(l);return}return T(l)?(e.consume(l),e.exit("chunkText"),a):(e.consume(l),o)}}var ll={tokenize:wp},al={tokenize:kp};function wp(e){let t=this,n=[],r=0,i,a,o;return l;function l(S){if(r<n.length){let M=n[r];return t.containerState=M[1],e.attempt(M[0].continuation,s,c)(S)}return c(S)}function s(S){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&_();let M=t.events.length,I=M,w;for(;I--;)if(t.events[I][0]==="exit"&&t.events[I][1].type==="chunkFlow"){w=t.events[I][1].end;break}y(r);let $=M;for(;$<t.events.length;)t.events[$][1].end={...w},$++;return se(t.events,I+1,0,t.events.slice(M)),t.events.length=$,c(S)}return l(S)}function c(S){if(r===n.length){if(!i)return f(S);if(i.currentConstruct&&i.currentConstruct.concrete)return d(S);t.interrupt=!!(i.currentConstruct&&!i._gfmTableDynamicInterruptHack);}return t.containerState={},e.check(al,u,p)(S)}function u(S){return i&&_(),y(r),f(S)}function p(S){return t.parser.lazy[t.now().line]=r!==n.length,o=t.now().offset,d(S)}function f(S){return t.containerState={},e.attempt(al,m,d)(S)}function m(S){return r++,n.push([t.currentConstruct,t.containerState]),f(S)}function d(S){if(S===null){i&&_(),y(0),e.consume(S);return}return i=i||t.parser.flow(t.now()),e.enter("chunkFlow",{_tokenizer:i,contentType:"flow",previous:a}),v(S)}function v(S){if(S===null){x(e.exit("chunkFlow"),true),y(0),e.consume(S);return}return T(S)?(e.consume(S),x(e.exit("chunkFlow")),r=0,t.interrupt=void 0,l):(e.consume(S),v)}function x(S,M){let I=t.sliceStream(S);if(M&&I.push(null),S.previous=a,a&&(a.next=S),a=S,i.defineSkip(S.start),i.write(I),t.parser.lazy[S.start.line]){let w=i.events.length;for(;w--;)if(i.events[w][1].start.offset<o&&(!i.events[w][1].end||i.events[w][1].end.offset>o))return;let $=t.events.length,Y=$,q,k;for(;Y--;)if(t.events[Y][0]==="exit"&&t.events[Y][1].type==="chunkFlow"){if(q){k=t.events[Y][1].end;break}q=true;}for(y(r),w=$;w<t.events.length;)t.events[w][1].end={...k},w++;se(t.events,Y+1,0,t.events.slice($)),t.events.length=w;}}function y(S){let M=n.length;for(;M-- >S;){let I=n[M];t.containerState=I[1],I[0].exit.call(t,e);}n.length=S;}function _(){i.write([null]),a=void 0,i=void 0,t.containerState._closeFlow=void 0;}}function kp(e,t,n){return D(e,e.attempt(this.parser.constructs.document,t,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function qe(e){if(e===null||G(e)||Re(e))return 1;if(mt(e))return 2}function Qe(e,t,n){let r=[],i=-1;for(;++i<e.length;){let a=e[i].resolveAll;a&&!r.includes(a)&&(t=a(t,n),r.push(a));}return t}var rn={name:"attention",resolveAll:_p,tokenize:zp};function _p(e,t){let n=-1,r,i,a,o,l,s,c,u;for(;++n<e.length;)if(e[n][0]==="enter"&&e[n][1].type==="attentionSequence"&&e[n][1]._close){for(r=n;r--;)if(e[r][0]==="exit"&&e[r][1].type==="attentionSequence"&&e[r][1]._open&&t.sliceSerialize(e[r][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[r][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[r][1].end.offset-e[r][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;s=e[r][1].end.offset-e[r][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1;let p={...e[r][1].end},f={...e[n][1].start};sl(p,-s),sl(f,s),o={type:s>1?"strongSequence":"emphasisSequence",start:p,end:{...e[r][1].end}},l={type:s>1?"strongSequence":"emphasisSequence",start:{...e[n][1].start},end:f},a={type:s>1?"strongText":"emphasisText",start:{...e[r][1].end},end:{...e[n][1].start}},i={type:s>1?"strong":"emphasis",start:{...o.start},end:{...l.end}},e[r][1].end={...o.start},e[n][1].start={...l.end},c=[],e[r][1].end.offset-e[r][1].start.offset&&(c=xe(c,[["enter",e[r][1],t],["exit",e[r][1],t]])),c=xe(c,[["enter",i,t],["enter",o,t],["exit",o,t],["enter",a,t]]),c=xe(c,Qe(t.parser.constructs.insideSpan.null,e.slice(r+1,n),t)),c=xe(c,[["exit",a,t],["enter",l,t],["exit",l,t],["exit",i,t]]),e[n][1].end.offset-e[n][1].start.offset?(u=2,c=xe(c,[["enter",e[n][1],t],["exit",e[n][1],t]])):u=0,se(e,r-1,n-r+3,c),n=r+c.length-u-2;break}}for(n=-1;++n<e.length;)e[n][1].type==="attentionSequence"&&(e[n][1].type="data");return e}function zp(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=qe(r),a;return o;function o(s){return a=s,e.enter("attentionSequence"),l(s)}function l(s){if(s===a)return e.consume(s),l;let c=e.exit("attentionSequence"),u=qe(s),p=!u||u===2&&i||n.includes(s),f=!i||i===2&&u||n.includes(r);return c._open=!!(a===42?p:p&&(i||!f)),c._close=!!(a===42?f:f&&(u||!p)),t(s)}}function sl(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t;}var Kr={name:"autolink",tokenize:Sp};function Sp(e,t,n){let r=0;return i;function i(m){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),a}function a(m){return pe(m)?(e.consume(m),o):m===64?n(m):c(m)}function o(m){return m===43||m===45||m===46||ie(m)?(r=1,l(m)):c(m)}function l(m){return m===58?(e.consume(m),r=0,s):(m===43||m===45||m===46||ie(m))&&r++<32?(e.consume(m),l):(r=0,c(m))}function s(m){return m===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):m===null||m===32||m===60||ft(m)?n(m):(e.consume(m),s)}function c(m){return m===64?(e.consume(m),u):nl(m)?(e.consume(m),c):n(m)}function u(m){return ie(m)?p(m):n(m)}function p(m){return m===46?(e.consume(m),r=0,u):m===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):f(m)}function f(m){if((m===45||ie(m))&&r++<63){let d=m===45?f:p;return e.consume(m),d}return n(m)}}var Ne={partial:true,tokenize:Cp};function Cp(e,t,n){return r;function r(a){return F(a)?D(e,i,"linePrefix")(a):i(a)}function i(a){return a===null||T(a)?t(a):n(a)}}var On={continuation:{tokenize:Ap},exit:Tp,name:"blockQuote",tokenize:Ep};function Ep(e,t,n){let r=this;return i;function i(o){if(o===62){let l=r.containerState;return l.open||(e.enter("blockQuote",{_container:true}),l.open=true),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(o),e.exit("blockQuoteMarker"),a}return n(o)}function a(o){return F(o)?(e.enter("blockQuotePrefixWhitespace"),e.consume(o),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(o))}}function Ap(e,t,n){let r=this;return i;function i(o){return F(o)?D(e,a,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(o):a(o)}function a(o){return e.attempt(On,t,n)(o)}}function Tp(e){e.exit("blockQuote");}var Fn={name:"characterEscape",tokenize:Ip};function Ip(e,t,n){return r;function r(a){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(a),e.exit("escapeMarker"),i}function i(a){return il(a)?(e.enter("characterEscapeValue"),e.consume(a),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):n(a)}}var Un={name:"characterReference",tokenize:Pp};function Pp(e,t,n){let r=this,i=0,a,o;return l;function l(p){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(p),e.exit("characterReferenceMarker"),s}function s(p){return p===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(p),e.exit("characterReferenceMarkerNumeric"),c):(e.enter("characterReferenceValue"),a=31,o=ie,u(p))}function c(p){return p===88||p===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(p),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),a=6,o=rl,u):(e.enter("characterReferenceValue"),a=7,o=nn,u(p))}function u(p){if(p===59&&i){let f=e.exit("characterReferenceValue");return o===ie&&!Et(r.sliceSerialize(f))?n(p):(e.enter("characterReferenceMarker"),e.consume(p),e.exit("characterReferenceMarker"),e.exit("characterReference"),t)}return o(p)&&i++<a?(e.consume(p),u):n(p)}}var cl={partial:true,tokenize:Mp},Bn={concrete:true,name:"codeFenced",tokenize:Lp};function Lp(e,t,n){let r=this,i={partial:true,tokenize:I},a=0,o=0,l;return s;function s(w){return c(w)}function c(w){let $=r.events[r.events.length-1];return a=$&&$[1].type==="linePrefix"?$[2].sliceSerialize($[1],true).length:0,l=w,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),u(w)}function u(w){return w===l?(o++,e.consume(w),u):o<3?n(w):(e.exit("codeFencedFenceSequence"),F(w)?D(e,p,"whitespace")(w):p(w))}function p(w){return w===null||T(w)?(e.exit("codeFencedFence"),r.interrupt?t(w):e.check(cl,v,M)(w)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),f(w))}function f(w){return w===null||T(w)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),p(w)):F(w)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),D(e,m,"whitespace")(w)):w===96&&w===l?n(w):(e.consume(w),f)}function m(w){return w===null||T(w)?p(w):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),d(w))}function d(w){return w===null||T(w)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),p(w)):w===96&&w===l?n(w):(e.consume(w),d)}function v(w){return e.attempt(i,M,x)(w)}function x(w){return e.enter("lineEnding"),e.consume(w),e.exit("lineEnding"),y}function y(w){return a>0&&F(w)?D(e,_,"linePrefix",a+1)(w):_(w)}function _(w){return w===null||T(w)?e.check(cl,v,M)(w):(e.enter("codeFlowValue"),S(w))}function S(w){return w===null||T(w)?(e.exit("codeFlowValue"),_(w)):(e.consume(w),S)}function M(w){return e.exit("codeFenced"),t(w)}function I(w,$,Y){let q=0;return k;function k(W){return w.enter("lineEnding"),w.consume(W),w.exit("lineEnding"),Q}function Q(W){return w.enter("codeFencedFence"),F(W)?D(w,K,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(W):K(W)}function K(W){return W===l?(w.enter("codeFencedFenceSequence"),P(W)):Y(W)}function P(W){return W===l?(q++,w.consume(W),P):q>=o?(w.exit("codeFencedFenceSequence"),F(W)?D(w,j,"whitespace")(W):j(W)):Y(W)}function j(W){return W===null||T(W)?(w.exit("codeFencedFence"),$(W)):Y(W)}}}function Mp(e,t,n){let r=this;return i;function i(o){return o===null?n(o):(e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),a)}function a(o){return r.parser.lazy[r.now().line]?n(o):t(o)}}var on={name:"codeIndented",tokenize:Np},Rp={partial:true,tokenize:Dp};function Np(e,t,n){let r=this;return i;function i(c){return e.enter("codeIndented"),D(e,a,"linePrefix",5)(c)}function a(c){let u=r.events[r.events.length-1];return u&&u[1].type==="linePrefix"&&u[2].sliceSerialize(u[1],true).length>=4?o(c):n(c)}function o(c){return c===null?s(c):T(c)?e.attempt(Rp,o,s)(c):(e.enter("codeFlowValue"),l(c))}function l(c){return c===null||T(c)?(e.exit("codeFlowValue"),o(c)):(e.consume(c),l)}function s(c){return e.exit("codeIndented"),t(c)}}function Dp(e,t,n){let r=this;return i;function i(o){return r.parser.lazy[r.now().line]?n(o):T(o)?(e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),i):D(e,a,"linePrefix",5)(o)}function a(o){let l=r.events[r.events.length-1];return l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(o):T(o)?i(o):n(o)}}var Gr={name:"codeText",previous:Fp,resolve:Op,tokenize:Up};function Op(e){let t=e.length-4,n=3,r,i;if((e[n][1].type==="lineEnding"||e[n][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(r=n;++r<t;)if(e[r][1].type==="codeTextData"){e[n][1].type="codeTextPadding",e[t][1].type="codeTextPadding",n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!=="lineEnding"&&(i=r):(r===t||e[r][1].type==="lineEnding")&&(e[i][1].type="codeTextData",r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function Fp(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function Up(e,t,n){let i=0,a,o;return l;function l(f){return e.enter("codeText"),e.enter("codeTextSequence"),s(f)}function s(f){return f===96?(e.consume(f),i++,s):(e.exit("codeTextSequence"),c(f))}function c(f){return f===null?n(f):f===32?(e.enter("space"),e.consume(f),e.exit("space"),c):f===96?(o=e.enter("codeTextSequence"),a=0,p(f)):T(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),c):(e.enter("codeTextData"),u(f))}function u(f){return f===null||f===32||f===96||T(f)?(e.exit("codeTextData"),c(f)):(e.consume(f),u)}function p(f){return f===96?(e.consume(f),a++,p):a===i?(e.exit("codeTextSequence"),e.exit("codeText"),t(f)):(o.type="codeTextData",u(f))}}var Vn=class{constructor(t){this.left=t?[...t]:[],this.right=[];}get(t){if(t<0||t>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+t+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return t<this.left.length?this.left[t]:this.right[this.right.length-t+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(t,n){let r=n??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(t,r):t>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-t+this.left.length).reverse():this.left.slice(t).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(t,n,r){let i=n||0;this.setCursor(Math.trunc(t));let a=this.right.splice(this.right.length-i,Number.POSITIVE_INFINITY);return r&&an(this.left,r),a.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(t){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(t);}pushMany(t){this.setCursor(Number.POSITIVE_INFINITY),an(this.left,t);}unshift(t){this.setCursor(0),this.right.push(t);}unshiftMany(t){this.setCursor(0),an(this.right,t.reverse());}setCursor(t){if(!(t===this.left.length||t>this.left.length&&this.right.length===0||t<0&&this.left.length===0))if(t<this.left.length){let n=this.left.splice(t,Number.POSITIVE_INFINITY);an(this.right,n.reverse());}else {let n=this.right.splice(this.left.length+this.right.length-t,Number.POSITIVE_INFINITY);an(this.left,n.reverse());}}};function an(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4;}function jn(e){let t={},n=-1,r,i,a,o,l,s,c,u=new Vn(e);for(;++n<u.length;){for(;n in t;)n=t[n];if(r=u.get(n),n&&r[1].type==="chunkFlow"&&u.get(n-1)[1].type==="listItemPrefix"&&(s=r[1]._tokenizer.events,a=0,a<s.length&&s[a][1].type==="lineEndingBlank"&&(a+=2),a<s.length&&s[a][1].type==="content"))for(;++a<s.length&&s[a][1].type!=="content";)s[a][1].type==="chunkText"&&(s[a][1]._isInFirstContentOfListItem=true,a++);if(r[0]==="enter")r[1].contentType&&(Object.assign(t,Bp(u,n)),n=t[n],c=true);else if(r[1]._container){for(a=n,i=void 0;a--;)if(o=u.get(a),o[1].type==="lineEnding"||o[1].type==="lineEndingBlank")o[0]==="enter"&&(i&&(u.get(i)[1].type="lineEndingBlank"),o[1].type="lineEnding",i=a);else if(!(o[1].type==="linePrefix"||o[1].type==="listItemIndent"))break;i&&(r[1].end={...u.get(i)[1].start},l=u.slice(i,n),l.unshift(r),u.splice(i,n-i+1,l));}}return se(e,0,Number.POSITIVE_INFINITY,u.slice(0)),!c}function Bp(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,a=[],o=n._tokenizer;o||(o=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(o._contentTypeTextTrailing=true));let l=o.events,s=[],c={},u,p,f=-1,m=n,d=0,v=0,x=[v];for(;m;){for(;e.get(++i)[1]!==m;);a.push(i),m._tokenizer||(u=r.sliceStream(m),m.next||u.push(null),p&&o.defineSkip(m.start),m._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=true),o.write(u),m._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=void 0)),p=m,m=m.next;}for(m=n;++f<l.length;)l[f][0]==="exit"&&l[f-1][0]==="enter"&&l[f][1].type===l[f-1][1].type&&l[f][1].start.line!==l[f][1].end.line&&(v=f+1,x.push(v),m._tokenizer=void 0,m.previous=void 0,m=m.next);for(o.events=[],m?(m._tokenizer=void 0,m.previous=void 0):x.pop(),f=x.length;f--;){let y=l.slice(x[f],x[f+1]),_=a.pop();s.push([_,_+y.length-1]),e.splice(_,2,y);}for(s.reverse(),f=-1;++f<s.length;)c[d+s[f][0]]=d+s[f][1],d+=s[f][1]-s[f][0]-1;return c}var Xr={resolve:jp,tokenize:Hp},Vp={partial:true,tokenize:$p};function jp(e){return jn(e),e}function Hp(e,t){let n;return r;function r(l){return e.enter("content"),n=e.enter("chunkContent",{contentType:"content"}),i(l)}function i(l){return l===null?a(l):T(l)?e.check(Vp,o,a)(l):(e.consume(l),i)}function a(l){return e.exit("chunkContent"),e.exit("content"),t(l)}function o(l){return e.consume(l),e.exit("chunkContent"),n.next=e.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,i}}function $p(e,t,n){let r=this;return i;function i(o){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),D(e,a,"linePrefix")}function a(o){if(o===null||T(o))return n(o);let l=r.events[r.events.length-1];return !r.parser.constructs.disable.null.includes("codeIndented")&&l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(o):e.interrupt(r.parser.constructs.flow,n,t)(o)}}function Hn(e,t,n,r,i,a,o,l,s){let c=s||Number.POSITIVE_INFINITY,u=0;return p;function p(y){return y===60?(e.enter(r),e.enter(i),e.enter(a),e.consume(y),e.exit(a),f):y===null||y===32||y===41||ft(y)?n(y):(e.enter(r),e.enter(o),e.enter(l),e.enter("chunkString",{contentType:"string"}),v(y))}function f(y){return y===62?(e.enter(a),e.consume(y),e.exit(a),e.exit(i),e.exit(r),t):(e.enter(l),e.enter("chunkString",{contentType:"string"}),m(y))}function m(y){return y===62?(e.exit("chunkString"),e.exit(l),f(y)):y===null||y===60||T(y)?n(y):(e.consume(y),y===92?d:m)}function d(y){return y===60||y===62||y===92?(e.consume(y),m):m(y)}function v(y){return !u&&(y===null||y===41||G(y))?(e.exit("chunkString"),e.exit(l),e.exit(o),e.exit(r),t(y)):u<c&&y===40?(e.consume(y),u++,v):y===41?(e.consume(y),u--,v):y===null||y===32||y===40||ft(y)?n(y):(e.consume(y),y===92?x:v)}function x(y){return y===40||y===41||y===92?(e.consume(y),v):v(y)}}function $n(e,t,n,r,i,a){let o=this,l=0,s;return c;function c(m){return e.enter(r),e.enter(i),e.consume(m),e.exit(i),e.enter(a),u}function u(m){return l>999||m===null||m===91||m===93&&!s||m===94&&!l&&"_hiddenFootnoteSupport"in o.parser.constructs?n(m):m===93?(e.exit(a),e.enter(i),e.consume(m),e.exit(i),e.exit(r),t):T(m)?(e.enter("lineEnding"),e.consume(m),e.exit("lineEnding"),u):(e.enter("chunkString",{contentType:"string"}),p(m))}function p(m){return m===null||m===91||m===93||T(m)||l++>999?(e.exit("chunkString"),u(m)):(e.consume(m),s||(s=!F(m)),m===92?f:p)}function f(m){return m===91||m===92||m===93?(e.consume(m),l++,p):p(m)}}function Wn(e,t,n,r,i,a){let o;return l;function l(f){return f===34||f===39||f===40?(e.enter(r),e.enter(i),e.consume(f),e.exit(i),o=f===40?41:f,s):n(f)}function s(f){return f===o?(e.enter(i),e.consume(f),e.exit(i),e.exit(r),t):(e.enter(a),c(f))}function c(f){return f===o?(e.exit(a),s(o)):f===null?n(f):T(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),D(e,c,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),u(f))}function u(f){return f===o||f===null||T(f)?(e.exit("chunkString"),c(f)):(e.consume(f),f===92?p:u)}function p(f){return f===o||f===92?(e.consume(f),u):u(f)}}function dt(e,t){let n;return r;function r(i){return T(i)?(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),n=true,r):F(i)?D(e,r,n?"linePrefix":"lineSuffix")(i):t(i)}}var Jr={name:"definition",tokenize:qp},Wp={partial:true,tokenize:Yp};function qp(e,t,n){let r=this,i;return a;function a(m){return e.enter("definition"),o(m)}function o(m){return $n.call(r,e,l,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(m)}function l(m){return i=ve(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),m===58?(e.enter("definitionMarker"),e.consume(m),e.exit("definitionMarker"),s):n(m)}function s(m){return G(m)?dt(e,c)(m):c(m)}function c(m){return Hn(e,u,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(m)}function u(m){return e.attempt(Wp,p,p)(m)}function p(m){return F(m)?D(e,f,"whitespace")(m):f(m)}function f(m){return m===null||T(m)?(e.exit("definition"),r.parser.defined.push(i),t(m)):n(m)}}function Yp(e,t,n){return r;function r(l){return G(l)?dt(e,i)(l):n(l)}function i(l){return Wn(e,a,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(l)}function a(l){return F(l)?D(e,o,"whitespace")(l):o(l)}function o(l){return l===null||T(l)?t(l):n(l)}}var Qr={name:"hardBreakEscape",tokenize:Kp};function Kp(e,t,n){return r;function r(a){return e.enter("hardBreakEscape"),e.consume(a),i}function i(a){return T(a)?(e.exit("hardBreakEscape"),t(a)):n(a)}}var Zr={name:"headingAtx",resolve:Gp,tokenize:Xp};function Gp(e,t){let n=e.length-2,r=3,i,a;return e[r][1].type==="whitespace"&&(r+=2),n-2>r&&e[n][1].type==="whitespace"&&(n-=2),e[n][1].type==="atxHeadingSequence"&&(r===n-1||n-4>r&&e[n-2][1].type==="whitespace")&&(n-=r+1===n?2:4),n>r&&(i={type:"atxHeadingText",start:e[r][1].start,end:e[n][1].end},a={type:"chunkText",start:e[r][1].start,end:e[n][1].end,contentType:"text"},se(e,r,n-r+1,[["enter",i,t],["enter",a,t],["exit",a,t],["exit",i,t]])),e}function Xp(e,t,n){let r=0;return i;function i(u){return e.enter("atxHeading"),a(u)}function a(u){return e.enter("atxHeadingSequence"),o(u)}function o(u){return u===35&&r++<6?(e.consume(u),o):u===null||G(u)?(e.exit("atxHeadingSequence"),l(u)):n(u)}function l(u){return u===35?(e.enter("atxHeadingSequence"),s(u)):u===null||T(u)?(e.exit("atxHeading"),t(u)):F(u)?D(e,l,"whitespace")(u):(e.enter("atxHeadingText"),c(u))}function s(u){return u===35?(e.consume(u),s):(e.exit("atxHeadingSequence"),l(u))}function c(u){return u===null||u===35||G(u)?(e.exit("atxHeadingText"),l(u)):(e.consume(u),c)}}var ul=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],ei=["pre","script","style","textarea"];var ti={concrete:true,name:"htmlFlow",resolveTo:Zp,tokenize:ef},Jp={partial:true,tokenize:nf},Qp={partial:true,tokenize:tf};function Zp(e){let t=e.length;for(;t--&&!(e[t][0]==="enter"&&e[t][1].type==="htmlFlow"););return t>1&&e[t-2][1].type==="linePrefix"&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function ef(e,t,n){let r=this,i,a,o,l,s;return c;function c(g){return u(g)}function u(g){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(g),p}function p(g){return g===33?(e.consume(g),f):g===47?(e.consume(g),a=true,v):g===63?(e.consume(g),i=3,r.interrupt?t:h):pe(g)?(e.consume(g),o=String.fromCharCode(g),x):n(g)}function f(g){return g===45?(e.consume(g),i=2,m):g===91?(e.consume(g),i=5,l=0,d):pe(g)?(e.consume(g),i=4,r.interrupt?t:h):n(g)}function m(g){return g===45?(e.consume(g),r.interrupt?t:h):n(g)}function d(g){let me="CDATA[";return g===me.charCodeAt(l++)?(e.consume(g),l===me.length?r.interrupt?t:K:d):n(g)}function v(g){return pe(g)?(e.consume(g),o=String.fromCharCode(g),x):n(g)}function x(g){if(g===null||g===47||g===62||G(g)){let me=g===47,Fe=o.toLowerCase();return !me&&!a&&ei.includes(Fe)?(i=1,r.interrupt?t(g):K(g)):ul.includes(o.toLowerCase())?(i=6,me?(e.consume(g),y):r.interrupt?t(g):K(g)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(g):a?_(g):S(g))}return g===45||ie(g)?(e.consume(g),o+=String.fromCharCode(g),x):n(g)}function y(g){return g===62?(e.consume(g),r.interrupt?t:K):n(g)}function _(g){return F(g)?(e.consume(g),_):k(g)}function S(g){return g===47?(e.consume(g),k):g===58||g===95||pe(g)?(e.consume(g),M):F(g)?(e.consume(g),S):k(g)}function M(g){return g===45||g===46||g===58||g===95||ie(g)?(e.consume(g),M):I(g)}function I(g){return g===61?(e.consume(g),w):F(g)?(e.consume(g),I):S(g)}function w(g){return g===null||g===60||g===61||g===62||g===96?n(g):g===34||g===39?(e.consume(g),s=g,$):F(g)?(e.consume(g),w):Y(g)}function $(g){return g===s?(e.consume(g),s=null,q):g===null||T(g)?n(g):(e.consume(g),$)}function Y(g){return g===null||g===34||g===39||g===47||g===60||g===61||g===62||g===96||G(g)?I(g):(e.consume(g),Y)}function q(g){return g===47||g===62||F(g)?S(g):n(g)}function k(g){return g===62?(e.consume(g),Q):n(g)}function Q(g){return g===null||T(g)?K(g):F(g)?(e.consume(g),Q):n(g)}function K(g){return g===45&&i===2?(e.consume(g),Z):g===60&&i===1?(e.consume(g),R):g===62&&i===4?(e.consume(g),ce):g===63&&i===3?(e.consume(g),h):g===93&&i===5?(e.consume(g),de):T(g)&&(i===6||i===7)?(e.exit("htmlFlowData"),e.check(Jp,he,P)(g)):g===null||T(g)?(e.exit("htmlFlowData"),P(g)):(e.consume(g),K)}function P(g){return e.check(Qp,j,he)(g)}function j(g){return e.enter("lineEnding"),e.consume(g),e.exit("lineEnding"),W}function W(g){return g===null||T(g)?P(g):(e.enter("htmlFlowData"),K(g))}function Z(g){return g===45?(e.consume(g),h):K(g)}function R(g){return g===47?(e.consume(g),o="",te):K(g)}function te(g){if(g===62){let me=o.toLowerCase();return ei.includes(me)?(e.consume(g),ce):K(g)}return pe(g)&&o.length<8?(e.consume(g),o+=String.fromCharCode(g),te):K(g)}function de(g){return g===93?(e.consume(g),h):K(g)}function h(g){return g===62?(e.consume(g),ce):g===45&&i===2?(e.consume(g),h):K(g)}function ce(g){return g===null||T(g)?(e.exit("htmlFlowData"),he(g)):(e.consume(g),ce)}function he(g){return e.exit("htmlFlow"),t(g)}}function tf(e,t,n){let r=this;return i;function i(o){return T(o)?(e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),a):n(o)}function a(o){return r.parser.lazy[r.now().line]?n(o):t(o)}}function nf(e,t,n){return r;function r(i){return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),e.attempt(Ne,t,n)}}var ni={name:"htmlText",tokenize:rf};function rf(e,t,n){let r=this,i,a,o;return l;function l(h){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(h),s}function s(h){return h===33?(e.consume(h),c):h===47?(e.consume(h),I):h===63?(e.consume(h),S):pe(h)?(e.consume(h),Y):n(h)}function c(h){return h===45?(e.consume(h),u):h===91?(e.consume(h),a=0,d):pe(h)?(e.consume(h),_):n(h)}function u(h){return h===45?(e.consume(h),m):n(h)}function p(h){return h===null?n(h):h===45?(e.consume(h),f):T(h)?(o=p,R(h)):(e.consume(h),p)}function f(h){return h===45?(e.consume(h),m):p(h)}function m(h){return h===62?Z(h):h===45?f(h):p(h)}function d(h){let ce="CDATA[";return h===ce.charCodeAt(a++)?(e.consume(h),a===ce.length?v:d):n(h)}function v(h){return h===null?n(h):h===93?(e.consume(h),x):T(h)?(o=v,R(h)):(e.consume(h),v)}function x(h){return h===93?(e.consume(h),y):v(h)}function y(h){return h===62?Z(h):h===93?(e.consume(h),y):v(h)}function _(h){return h===null||h===62?Z(h):T(h)?(o=_,R(h)):(e.consume(h),_)}function S(h){return h===null?n(h):h===63?(e.consume(h),M):T(h)?(o=S,R(h)):(e.consume(h),S)}function M(h){return h===62?Z(h):S(h)}function I(h){return pe(h)?(e.consume(h),w):n(h)}function w(h){return h===45||ie(h)?(e.consume(h),w):$(h)}function $(h){return T(h)?(o=$,R(h)):F(h)?(e.consume(h),$):Z(h)}function Y(h){return h===45||ie(h)?(e.consume(h),Y):h===47||h===62||G(h)?q(h):n(h)}function q(h){return h===47?(e.consume(h),Z):h===58||h===95||pe(h)?(e.consume(h),k):T(h)?(o=q,R(h)):F(h)?(e.consume(h),q):Z(h)}function k(h){return h===45||h===46||h===58||h===95||ie(h)?(e.consume(h),k):Q(h)}function Q(h){return h===61?(e.consume(h),K):T(h)?(o=Q,R(h)):F(h)?(e.consume(h),Q):q(h)}function K(h){return h===null||h===60||h===61||h===62||h===96?n(h):h===34||h===39?(e.consume(h),i=h,P):T(h)?(o=K,R(h)):F(h)?(e.consume(h),K):(e.consume(h),j)}function P(h){return h===i?(e.consume(h),i=void 0,W):h===null?n(h):T(h)?(o=P,R(h)):(e.consume(h),P)}function j(h){return h===null||h===34||h===39||h===60||h===61||h===96?n(h):h===47||h===62||G(h)?q(h):(e.consume(h),j)}function W(h){return h===47||h===62||G(h)?q(h):n(h)}function Z(h){return h===62?(e.consume(h),e.exit("htmlTextData"),e.exit("htmlText"),t):n(h)}function R(h){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(h),e.exit("lineEnding"),te}function te(h){return F(h)?D(e,de,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(h):de(h)}function de(h){return e.enter("htmlTextData"),o(h)}}var ht={name:"labelEnd",resolveAll:sf,resolveTo:cf,tokenize:uf},of={tokenize:pf},af={tokenize:ff},lf={tokenize:mf};function sf(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){let i=r.type==="labelImage"?4:2;r.type="data",t+=i;}}return e.length!==n.length&&se(e,0,e.length,n),e}function cf(e,t){let n=e.length,r=0,i,a,o,l;for(;n--;)if(i=e[n][1],a){if(i.type==="link"||i.type==="labelLink"&&i._inactive)break;e[n][0]==="enter"&&i.type==="labelLink"&&(i._inactive=true);}else if(o){if(e[n][0]==="enter"&&(i.type==="labelImage"||i.type==="labelLink")&&!i._balanced&&(a=n,i.type!=="labelLink")){r=2;break}}else i.type==="labelEnd"&&(o=n);let s={type:e[a][1].type==="labelLink"?"link":"image",start:{...e[a][1].start},end:{...e[e.length-1][1].end}},c={type:"label",start:{...e[a][1].start},end:{...e[o][1].end}},u={type:"labelText",start:{...e[a+r+2][1].end},end:{...e[o-2][1].start}};return l=[["enter",s,t],["enter",c,t]],l=xe(l,e.slice(a+1,a+r+3)),l=xe(l,[["enter",u,t]]),l=xe(l,Qe(t.parser.constructs.insideSpan.null,e.slice(a+r+4,o-3),t)),l=xe(l,[["exit",u,t],e[o-2],e[o-1],["exit",c,t]]),l=xe(l,e.slice(o+1)),l=xe(l,[["exit",s,t]]),se(e,a,e.length,l),e}function uf(e,t,n){let r=this,i=r.events.length,a,o;for(;i--;)if((r.events[i][1].type==="labelImage"||r.events[i][1].type==="labelLink")&&!r.events[i][1]._balanced){a=r.events[i][1];break}return l;function l(f){return a?a._inactive?p(f):(o=r.parser.defined.includes(ve(r.sliceSerialize({start:a.end,end:r.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(f),e.exit("labelMarker"),e.exit("labelEnd"),s):n(f)}function s(f){return f===40?e.attempt(of,u,o?u:p)(f):f===91?e.attempt(af,u,o?c:p)(f):o?u(f):p(f)}function c(f){return e.attempt(lf,u,p)(f)}function u(f){return t(f)}function p(f){return a._balanced=true,n(f)}}function pf(e,t,n){return r;function r(p){return e.enter("resource"),e.enter("resourceMarker"),e.consume(p),e.exit("resourceMarker"),i}function i(p){return G(p)?dt(e,a)(p):a(p)}function a(p){return p===41?u(p):Hn(e,o,l,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(p)}function o(p){return G(p)?dt(e,s)(p):u(p)}function l(p){return n(p)}function s(p){return p===34||p===39||p===40?Wn(e,c,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(p):u(p)}function c(p){return G(p)?dt(e,u)(p):u(p)}function u(p){return p===41?(e.enter("resourceMarker"),e.consume(p),e.exit("resourceMarker"),e.exit("resource"),t):n(p)}}function ff(e,t,n){let r=this;return i;function i(l){return $n.call(r,e,a,o,"reference","referenceMarker","referenceString")(l)}function a(l){return r.parser.defined.includes(ve(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(l):n(l)}function o(l){return n(l)}}function mf(e,t,n){return r;function r(a){return e.enter("reference"),e.enter("referenceMarker"),e.consume(a),e.exit("referenceMarker"),i}function i(a){return a===93?(e.enter("referenceMarker"),e.consume(a),e.exit("referenceMarker"),e.exit("reference"),t):n(a)}}var ri={name:"labelStartImage",resolveAll:ht.resolveAll,tokenize:df};function df(e,t,n){let r=this;return i;function i(l){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(l),e.exit("labelImageMarker"),a}function a(l){return l===91?(e.enter("labelMarker"),e.consume(l),e.exit("labelMarker"),e.exit("labelImage"),o):n(l)}function o(l){return l===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(l):t(l)}}var ii={name:"labelStartLink",resolveAll:ht.resolveAll,tokenize:hf};function hf(e,t,n){let r=this;return i;function i(o){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(o),e.exit("labelMarker"),e.exit("labelLink"),a}function a(o){return o===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(o):t(o)}}var ln={name:"lineEnding",tokenize:gf};function gf(e,t){return n;function n(r){return e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),D(e,t,"linePrefix")}}var gt={name:"thematicBreak",tokenize:vf};function vf(e,t,n){let r=0,i;return a;function a(c){return e.enter("thematicBreak"),o(c)}function o(c){return i=c,l(c)}function l(c){return c===i?(e.enter("thematicBreakSequence"),s(c)):r>=3&&(c===null||T(c))?(e.exit("thematicBreak"),t(c)):n(c)}function s(c){return c===i?(e.consume(c),r++,s):(e.exit("thematicBreakSequence"),F(c)?D(e,l,"whitespace")(c):l(c))}}var ye={continuation:{tokenize:wf},exit:_f,name:"list",tokenize:xf},yf={partial:true,tokenize:zf},bf={partial:true,tokenize:kf};function xf(e,t,n){let r=this,i=r.events[r.events.length-1],a=i&&i[1].type==="linePrefix"?i[2].sliceSerialize(i[1],true).length:0,o=0;return l;function l(m){let d=r.containerState.type||(m===42||m===43||m===45?"listUnordered":"listOrdered");if(d==="listUnordered"?!r.containerState.marker||m===r.containerState.marker:nn(m)){if(r.containerState.type||(r.containerState.type=d,e.enter(d,{_container:true})),d==="listUnordered")return e.enter("listItemPrefix"),m===42||m===45?e.check(gt,n,c)(m):c(m);if(!r.interrupt||m===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),s(m)}return n(m)}function s(m){return nn(m)&&++o<10?(e.consume(m),s):(!r.interrupt||o<2)&&(r.containerState.marker?m===r.containerState.marker:m===41||m===46)?(e.exit("listItemValue"),c(m)):n(m)}function c(m){return e.enter("listItemMarker"),e.consume(m),e.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||m,e.check(Ne,r.interrupt?n:u,e.attempt(yf,f,p))}function u(m){return r.containerState.initialBlankLine=true,a++,f(m)}function p(m){return F(m)?(e.enter("listItemPrefixWhitespace"),e.consume(m),e.exit("listItemPrefixWhitespace"),f):n(m)}function f(m){return r.containerState.size=a+r.sliceSerialize(e.exit("listItemPrefix"),true).length,t(m)}}function wf(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(Ne,i,a);function i(l){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,D(e,t,"listItemIndent",r.containerState.size+1)(l)}function a(l){return r.containerState.furtherBlankLines||!F(l)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,o(l)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(bf,t,o)(l))}function o(l){return r.containerState._closeFlow=true,r.interrupt=void 0,D(e,e.attempt(ye,t,n),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(l)}}function kf(e,t,n){let r=this;return D(e,i,"listItemIndent",r.containerState.size+1);function i(a){let o=r.events[r.events.length-1];return o&&o[1].type==="listItemIndent"&&o[2].sliceSerialize(o[1],true).length===r.containerState.size?t(a):n(a)}}function _f(e){e.exit(this.containerState.type);}function zf(e,t,n){let r=this;return D(e,i,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function i(a){let o=r.events[r.events.length-1];return !F(a)&&o&&o[1].type==="listItemPrefixWhitespace"?t(a):n(a)}}var qn={name:"setextUnderline",resolveTo:Sf,tokenize:Cf};function Sf(e,t){let n=e.length,r,i,a;for(;n--;)if(e[n][0]==="enter"){if(e[n][1].type==="content"){r=n;break}e[n][1].type==="paragraph"&&(i=n);}else e[n][1].type==="content"&&e.splice(n,1),!a&&e[n][1].type==="definition"&&(a=n);let o={type:"setextHeading",start:{...e[r][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",a?(e.splice(i,0,["enter",o,t]),e.splice(a+1,0,["exit",e[r][1],t]),e[r][1].end={...e[a][1].end}):e[r][1]=o,e.push(["exit",o,t]),e}function Cf(e,t,n){let r=this,i;return a;function a(c){let u=r.events.length,p;for(;u--;)if(r.events[u][1].type!=="lineEnding"&&r.events[u][1].type!=="linePrefix"&&r.events[u][1].type!=="content"){p=r.events[u][1].type==="paragraph";break}return !r.parser.lazy[r.now().line]&&(r.interrupt||p)?(e.enter("setextHeadingLine"),i=c,o(c)):n(c)}function o(c){return e.enter("setextHeadingLineSequence"),l(c)}function l(c){return c===i?(e.consume(c),l):(e.exit("setextHeadingLineSequence"),F(c)?D(e,s,"lineSuffix")(c):s(c))}function s(c){return c===null||T(c)?(e.exit("setextHeadingLine"),t(c)):n(c)}}var pl={tokenize:Ef};function Ef(e){let t=this,n=e.attempt(Ne,r,e.attempt(this.parser.constructs.flowInitial,i,D(e,e.attempt(this.parser.constructs.flow,i,e.attempt(Xr,i)),"linePrefix")));return n;function r(a){if(a===null){e.consume(a);return}return e.enter("lineEndingBlank"),e.consume(a),e.exit("lineEndingBlank"),t.currentConstruct=void 0,n}function i(a){if(a===null){e.consume(a);return}return e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),t.currentConstruct=void 0,n}}var fl={resolveAll:gl()},ml=hl("string"),dl=hl("text");function hl(e){return {resolveAll:gl(e==="text"?Af:void 0),tokenize:t};function t(n){let r=this,i=this.parser.constructs[e],a=n.attempt(i,o,l);return o;function o(u){return c(u)?a(u):l(u)}function l(u){if(u===null){n.consume(u);return}return n.enter("data"),n.consume(u),s}function s(u){return c(u)?(n.exit("data"),a(u)):(n.consume(u),s)}function c(u){if(u===null)return  true;let p=i[u],f=-1;if(p)for(;++f<p.length;){let m=p[f];if(!m.previous||m.previous.call(r,r.previous))return  true}return  false}}}function gl(e){return t;function t(n,r){let i=-1,a;for(;++i<=n.length;)a===void 0?n[i]&&n[i][1].type==="data"&&(a=i,i++):(!n[i]||n[i][1].type!=="data")&&(i!==a+2&&(n[a][1].end=n[i-1][1].end,n.splice(a+2,i-a-2),i=a+2),a=void 0);return e?e(n,r):n}}function Af(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type==="lineEnding")&&e[n-1][1].type==="data"){let r=e[n-1][1],i=t.sliceStream(r),a=i.length,o=-1,l=0,s;for(;a--;){let c=i[a];if(typeof c=="string"){for(o=c.length;c.charCodeAt(o-1)===32;)l++,o--;if(o)break;o=-1;}else if(c===-2)s=true,l++;else if(c!==-1){a++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(l=0),l){let c={type:n===e.length||s||l<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:a?o:r.start._bufferIndex+o,_index:r.start._index+a,line:r.end.line,column:r.end.column-l,offset:r.end.offset-l},end:{...r.end}};r.end={...c.start},r.start.offset===r.end.offset?Object.assign(r,c):(e.splice(n,0,["enter",c,t],["exit",c,t]),n+=2);}n++;}return e}var oi={};vo(oi,{attentionMarkers:()=>Df,contentInitial:()=>If,disable:()=>Of,document:()=>Tf,flow:()=>Lf,flowInitial:()=>Pf,insideSpan:()=>Nf,string:()=>Mf,text:()=>Rf});var Tf={42:ye,43:ye,45:ye,48:ye,49:ye,50:ye,51:ye,52:ye,53:ye,54:ye,55:ye,56:ye,57:ye,62:On},If={91:Jr},Pf={[-2]:on,[-1]:on,32:on},Lf={35:Zr,42:gt,45:[qn,gt],60:ti,61:qn,95:gt,96:Bn,126:Bn},Mf={38:Un,92:Fn},Rf={[-5]:ln,[-4]:ln,[-3]:ln,33:ri,38:Un,42:rn,60:[Kr,ni],91:ii,92:[Qr,Fn],93:ht,95:rn,96:Gr},Nf={null:[rn,fl]},Df={null:[42,95]},Of={null:[]};function vl(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},a=[],o=[],l=[],c={attempt:q($),check:q(Y),consume:M,enter:I,exit:w,interrupt:q(Y,{interrupt:true})},u={code:null,containerState:{},defineSkip:y,events:[],now:x,parser:e,previous:null,sliceSerialize:d,sliceStream:v,write:m},p=t.tokenize.call(u,c);return t.resolveAll&&a.push(t),u;function m(P){return o=xe(o,P),_(),o[o.length-1]!==null?[]:(k(t,0),u.events=Qe(a,u.events,u),u.events)}function d(P,j){return Uf(v(P),j)}function v(P){return Ff(o,P)}function x(){let{_bufferIndex:P,_index:j,line:W,column:Z,offset:R}=r;return {_bufferIndex:P,_index:j,line:W,column:Z,offset:R}}function y(P){i[P.line]=P.column,K();}function _(){let P;for(;r._index<o.length;){let j=o[r._index];if(typeof j=="string")for(P=r._index,r._bufferIndex<0&&(r._bufferIndex=0);r._index===P&&r._bufferIndex<j.length;)S(j.charCodeAt(r._bufferIndex));else S(j);}}function S(P){p=p(P);}function M(P){T(P)?(r.line++,r.column=1,r.offset+=P===-3?2:1,K()):P!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===o[r._index].length&&(r._bufferIndex=-1,r._index++)),u.previous=P;}function I(P,j){let W=j||{};return W.type=P,W.start=x(),u.events.push(["enter",W,u]),l.push(W),W}function w(P){let j=l.pop();return j.end=x(),u.events.push(["exit",j,u]),j}function $(P,j){k(P,j.from);}function Y(P,j){j.restore();}function q(P,j){return W;function W(Z,R,te){let de,h,ce,he;return Array.isArray(Z)?me(Z):"tokenize"in Z?me([Z]):g(Z);function g(ue){return Ue;function Ue(Te){let Be=Te!==null&&ue[Te],E=Te!==null&&ue.null,O=[...Array.isArray(Be)?Be:Be?[Be]:[],...Array.isArray(E)?E:E?[E]:[]];return me(O)(Te)}}function me(ue){return de=ue,h=0,ue.length===0?te:Fe(ue[h])}function Fe(ue){return Ue;function Ue(Te){return he=Q(),ce=ue,ue.partial||(u.currentConstruct=ue),ue.name&&u.parser.constructs.disable.null.includes(ue.name)?kt():ue.tokenize.call(j?Object.assign(Object.create(u),j):u,c,Bt,kt)(Te)}}function Bt(ue){return P(ce,he),R}function kt(ue){return he.restore(),++h<de.length?Fe(de[h]):te}}}function k(P,j){P.resolveAll&&!a.includes(P)&&a.push(P),P.resolve&&se(u.events,j,u.events.length-j,P.resolve(u.events.slice(j),u)),P.resolveTo&&(u.events=P.resolveTo(u.events,u));}function Q(){let P=x(),j=u.previous,W=u.currentConstruct,Z=u.events.length,R=Array.from(l);return {from:Z,restore:te};function te(){r=P,u.previous=j,u.currentConstruct=W,u.events.length=Z,l=R,K();}}function K(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1);}}function Ff(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,a=t.end._bufferIndex,o;if(n===i)o=[e[n].slice(r,a)];else {if(o=e.slice(n,i),r>-1){let l=o[0];typeof l=="string"?o[0]=l.slice(r):o.shift();}a>0&&o.push(e[i].slice(0,a));}return o}function Uf(e,t){let n=-1,r=[],i;for(;++n<e.length;){let a=e[n],o;if(typeof a=="string")o=a;else switch(a){case  -5:{o="\r";break}case  -4:{o=`
`;break}case  -3:{o=`\r
`;break}case  -2:{o=t?" ":"	";break}case  -1:{if(!t&&i)continue;o=" ";break}default:o=String.fromCharCode(a);}i=a===-2,r.push(o);}return r.join("")}function ai(e){let r={constructs:Nn([oi,...(e||{}).extensions||[]]),content:i(ol),defined:[],document:i(ll),flow:i(pl),lazy:{},string:i(ml),text:i(dl)};return r;function i(a){return o;function o(l){return vl(r,a,l)}}}function li(e){for(;!jn(e););return e}var yl=/[\0\t\n\r]/g;function si(){let e=1,t="",n=true,r;return i;function i(a,o,l){let s=[],c,u,p,f,m;for(a=t+(typeof a=="string"?a.toString():new TextDecoder(o||void 0).decode(a)),p=0,t="",n&&(a.charCodeAt(0)===65279&&p++,n=void 0);p<a.length;){if(yl.lastIndex=p,c=yl.exec(a),f=c&&c.index!==void 0?c.index:a.length,m=a.charCodeAt(f),!c){t=a.slice(p);break}if(m===10&&p===f&&r)s.push(-3),r=void 0;else switch(r&&(s.push(-5),r=void 0),p<f&&(s.push(a.slice(p,f)),e+=f-p),m){case 0:{s.push(65533),e++;break}case 9:{for(u=Math.ceil(e/4)*4,s.push(-2);e++<u;)s.push(-1);break}case 10:{s.push(-4),e=1;break}default:r=true,e=1;}p=f+1;}return l&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var Bf=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function bl(e){return e.replace(Bf,Vf)}function Vf(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let i=n.charCodeAt(1),a=i===120||i===88;return Dn(n.slice(a?2:1),a?16:10)}return Et(n)||e}var wl={}.hasOwnProperty;function ci(e,t,n){return t&&typeof t=="object"&&(n=t,t=void 0),jf(n)(li(ai(n).document().write(si()(e,t,true))))}function jf(e){let t={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:a(we),autolinkProtocol:q,autolinkEmail:q,atxHeading:a(N),blockQuote:a(Te),characterEscape:q,characterReference:q,codeFenced:a(Be),codeFencedFenceInfo:o,codeFencedFenceMeta:o,codeIndented:a(Be,o),codeText:a(E,o),codeTextData:q,data:q,codeFlowValue:q,definition:a(O),definitionDestinationString:o,definitionLabelString:o,definitionTitleString:o,emphasis:a(U),hardBreakEscape:a(ee),hardBreakTrailing:a(ee),htmlFlow:a(oe,o),htmlFlowData:q,htmlText:a(oe,o),htmlTextData:q,image:a(Le),label:o,link:a(we),listItem:a(Vt),listItemValue:f,listOrdered:a(_t,p),listUnordered:a(_t),paragraph:a(jt),reference:g,referenceString:o,resourceDestinationString:o,resourceTitleString:o,setextHeading:a(N),strong:a(Ht),thematicBreak:a(it)},exit:{atxHeading:s(),atxHeadingSequence:I,autolink:s(),autolinkEmail:Ue,autolinkProtocol:ue,blockQuote:s(),characterEscapeValue:k,characterReferenceMarkerHexadecimal:Fe,characterReferenceMarkerNumeric:Fe,characterReferenceValue:Bt,characterReference:kt,codeFenced:s(x),codeFencedFence:v,codeFencedFenceInfo:m,codeFencedFenceMeta:d,codeFlowValue:k,codeIndented:s(y),codeText:s(W),codeTextData:k,data:k,definition:s(),definitionDestinationString:M,definitionLabelString:_,definitionTitleString:S,emphasis:s(),hardBreakEscape:s(K),hardBreakTrailing:s(K),htmlFlow:s(P),htmlFlowData:k,htmlText:s(j),htmlTextData:k,image:s(R),label:de,labelText:te,lineEnding:Q,link:s(Z),listItem:s(),listOrdered:s(),listUnordered:s(),paragraph:s(),referenceString:me,resourceDestinationString:h,resourceTitleString:ce,resource:he,setextHeading:s(Y),setextHeadingLineSequence:$,setextHeadingText:w,strong:s(),thematicBreak:s()}};kl(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(z){let A={type:"root",children:[]},L={stack:[A],tokenStack:[],config:t,enter:l,exit:c,buffer:o,resume:u,data:n},B=[],X=-1;for(;++X<z.length;)if(z[X][1].type==="listOrdered"||z[X][1].type==="listUnordered")if(z[X][0]==="enter")B.push(X);else {let ke=B.pop();X=i(z,ke,X);}for(X=-1;++X<z.length;){let ke=t[z[X][0]];wl.call(ke,z[X][1].type)&&ke[z[X][1].type].call(Object.assign({sliceSerialize:z[X][2].sliceSerialize},L),z[X][1]);}if(L.tokenStack.length>0){let ke=L.tokenStack[L.tokenStack.length-1];(ke[1]||xl).call(L,void 0,ke[0]);}for(A.position={start:Ze(z.length>0?z[0][1].start:{line:1,column:1,offset:0}),end:Ze(z.length>0?z[z.length-2][1].end:{line:1,column:1,offset:0})},X=-1;++X<t.transforms.length;)A=t.transforms[X](A)||A;return A}function i(z,A,L){let B=A-1,X=-1,ke=false,Ve,Ce,$t,Wt;for(;++B<=L;){let ze=z[B];switch(ze[1].type){case "listUnordered":case "listOrdered":case "blockQuote":{ze[0]==="enter"?X++:X--,Wt=void 0;break}case "lineEndingBlank":{ze[0]==="enter"&&(Ve&&!Wt&&!X&&!$t&&($t=B),Wt=void 0);break}case "linePrefix":case "listItemValue":case "listItemMarker":case "listItemPrefix":case "listItemPrefixWhitespace":break;default:Wt=void 0;}if(!X&&ze[0]==="enter"&&ze[1].type==="listItemPrefix"||X===-1&&ze[0]==="exit"&&(ze[1].type==="listUnordered"||ze[1].type==="listOrdered")){if(Ve){let zt=B;for(Ce=void 0;zt--;){let je=z[zt];if(je[1].type==="lineEnding"||je[1].type==="lineEndingBlank"){if(je[0]==="exit")continue;Ce&&(z[Ce][1].type="lineEndingBlank",ke=true),je[1].type="lineEnding",Ce=zt;}else if(!(je[1].type==="linePrefix"||je[1].type==="blockQuotePrefix"||je[1].type==="blockQuotePrefixWhitespace"||je[1].type==="blockQuoteMarker"||je[1].type==="listItemIndent"))break}$t&&(!Ce||$t<Ce)&&(Ve._spread=true),Ve.end=Object.assign({},Ce?z[Ce][1].start:ze[1].end),z.splice(Ce||B,0,["exit",Ve,ze[2]]),B++,L++;}if(ze[1].type==="listItemPrefix"){let zt={type:"listItem",_spread:false,start:Object.assign({},ze[1].start),end:void 0};Ve=zt,z.splice(B,0,["enter",zt,ze[2]]),B++,L++,$t=void 0,Wt=true;}}}return z[A][1]._spread=ke,L}function a(z,A){return L;function L(B){l.call(this,z(B),B),A&&A.call(this,B);}}function o(){this.stack.push({type:"fragment",children:[]});}function l(z,A,L){this.stack[this.stack.length-1].children.push(z),this.stack.push(z),this.tokenStack.push([A,L||void 0]),z.position={start:Ze(A.start),end:void 0};}function s(z){return A;function A(L){z&&z.call(this,L),c.call(this,L);}}function c(z,A){let L=this.stack.pop(),B=this.tokenStack.pop();if(B)B[0].type!==z.type&&(A?A.call(this,z,B[0]):(B[1]||xl).call(this,z,B[0]));else throw new Error("Cannot close `"+z.type+"` ("+Xe({start:z.start,end:z.end})+"): it\u2019s not open");L.position.end=Ze(z.end);}function u(){return pt(this.stack.pop())}function p(){this.data.expectingFirstListItemValue=true;}function f(z){if(this.data.expectingFirstListItemValue){let A=this.stack[this.stack.length-2];A.start=Number.parseInt(this.sliceSerialize(z),10),this.data.expectingFirstListItemValue=void 0;}}function m(){let z=this.resume(),A=this.stack[this.stack.length-1];A.lang=z;}function d(){let z=this.resume(),A=this.stack[this.stack.length-1];A.meta=z;}function v(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=true);}function x(){let z=this.resume(),A=this.stack[this.stack.length-1];A.value=z.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0;}function y(){let z=this.resume(),A=this.stack[this.stack.length-1];A.value=z.replace(/(\r?\n|\r)$/g,"");}function _(z){let A=this.resume(),L=this.stack[this.stack.length-1];L.label=A,L.identifier=ve(this.sliceSerialize(z)).toLowerCase();}function S(){let z=this.resume(),A=this.stack[this.stack.length-1];A.title=z;}function M(){let z=this.resume(),A=this.stack[this.stack.length-1];A.url=z;}function I(z){let A=this.stack[this.stack.length-1];if(!A.depth){let L=this.sliceSerialize(z).length;A.depth=L;}}function w(){this.data.setextHeadingSlurpLineEnding=true;}function $(z){let A=this.stack[this.stack.length-1];A.depth=this.sliceSerialize(z).codePointAt(0)===61?1:2;}function Y(){this.data.setextHeadingSlurpLineEnding=void 0;}function q(z){let L=this.stack[this.stack.length-1].children,B=L[L.length-1];(!B||B.type!=="text")&&(B=rt(),B.position={start:Ze(z.start),end:void 0},L.push(B)),this.stack.push(B);}function k(z){let A=this.stack.pop();A.value+=this.sliceSerialize(z),A.position.end=Ze(z.end);}function Q(z){let A=this.stack[this.stack.length-1];if(this.data.atHardBreak){let L=A.children[A.children.length-1];L.position.end=Ze(z.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(A.type)&&(q.call(this,z),k.call(this,z));}function K(){this.data.atHardBreak=true;}function P(){let z=this.resume(),A=this.stack[this.stack.length-1];A.value=z;}function j(){let z=this.resume(),A=this.stack[this.stack.length-1];A.value=z;}function W(){let z=this.resume(),A=this.stack[this.stack.length-1];A.value=z;}function Z(){let z=this.stack[this.stack.length-1];if(this.data.inReference){let A=this.data.referenceType||"shortcut";z.type+="Reference",z.referenceType=A,delete z.url,delete z.title;}else delete z.identifier,delete z.label;this.data.referenceType=void 0;}function R(){let z=this.stack[this.stack.length-1];if(this.data.inReference){let A=this.data.referenceType||"shortcut";z.type+="Reference",z.referenceType=A,delete z.url,delete z.title;}else delete z.identifier,delete z.label;this.data.referenceType=void 0;}function te(z){let A=this.sliceSerialize(z),L=this.stack[this.stack.length-2];L.label=bl(A),L.identifier=ve(A).toLowerCase();}function de(){let z=this.stack[this.stack.length-1],A=this.resume(),L=this.stack[this.stack.length-1];if(this.data.inReference=true,L.type==="link"){let B=z.children;L.children=B;}else L.alt=A;}function h(){let z=this.resume(),A=this.stack[this.stack.length-1];A.url=z;}function ce(){let z=this.resume(),A=this.stack[this.stack.length-1];A.title=z;}function he(){this.data.inReference=void 0;}function g(){this.data.referenceType="collapsed";}function me(z){let A=this.resume(),L=this.stack[this.stack.length-1];L.label=A,L.identifier=ve(this.sliceSerialize(z)).toLowerCase(),this.data.referenceType="full";}function Fe(z){this.data.characterReferenceType=z.type;}function Bt(z){let A=this.sliceSerialize(z),L=this.data.characterReferenceType,B;L?(B=Dn(A,L==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):B=Et(A);let X=this.stack[this.stack.length-1];X.value+=B;}function kt(z){let A=this.stack.pop();A.position.end=Ze(z.end);}function ue(z){k.call(this,z);let A=this.stack[this.stack.length-1];A.url=this.sliceSerialize(z);}function Ue(z){k.call(this,z);let A=this.stack[this.stack.length-1];A.url="mailto:"+this.sliceSerialize(z);}function Te(){return {type:"blockquote",children:[]}}function Be(){return {type:"code",lang:null,meta:null,value:""}}function E(){return {type:"inlineCode",value:""}}function O(){return {type:"definition",identifier:"",label:null,title:null,url:""}}function U(){return {type:"emphasis",children:[]}}function N(){return {type:"heading",depth:0,children:[]}}function ee(){return {type:"break"}}function oe(){return {type:"html",value:""}}function Le(){return {type:"image",title:null,url:"",alt:null}}function we(){return {type:"link",title:null,url:"",children:[]}}function _t(z){return {type:"list",ordered:z.type==="listOrdered",start:null,spread:z._spread,children:[]}}function Vt(z){return {type:"listItem",spread:z._spread,checked:null,children:[]}}function jt(){return {type:"paragraph",children:[]}}function Ht(){return {type:"strong",children:[]}}function rt(){return {type:"text",value:""}}function it(){return {type:"thematicBreak"}}}function Ze(e){return {line:e.line,column:e.column,offset:e.offset}}function kl(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?kl(e,r):Hf(e,r);}}function Hf(e,t){let n;for(n in t)if(wl.call(t,n))switch(n){case "canContainEols":{let r=t[n];r&&e[n].push(...r);break}case "transforms":{let r=t[n];r&&e[n].push(...r);break}case "enter":case "exit":{let r=t[n];r&&Object.assign(e[n],r);break}}}function xl(e,t){throw e?new Error("Cannot close `"+e.type+"` ("+Xe({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+Xe({start:t.start,end:t.end})+") is open"):new Error("Cannot close document, a token (`"+t.type+"`, "+Xe({start:t.start,end:t.end})+") is still open")}function Yn(e){let t=this;t.parser=n;function n(r){return ci(r,{...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})}}function _l(e,t){let n={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),true)};return e.patch(t,n),e.applyData(t,n)}function zl(e,t){let n={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:"text",value:`
`}]}function Sl(e,t){let n=t.value?t.value+`
`:"",r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=["language-"+i[0]]);let a={type:"element",tagName:"code",properties:r,children:[{type:"text",value:n}]};return t.meta&&(a.data={meta:t.meta}),e.patch(t,a),a=e.applyData(t,a),a={type:"element",tagName:"pre",properties:{},children:[a]},e.patch(t,a),a}function Cl(e,t){let n={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function El(e,t){let n={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Al(e,t){let n=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=String(t.identifier).toUpperCase(),i=Ae(r.toLowerCase()),a=e.footnoteOrder.indexOf(r),o,l=e.footnoteCounts.get(r);l===void 0?(l=0,e.footnoteOrder.push(r),o=e.footnoteOrder.length):o=a+1,l+=1,e.footnoteCounts.set(r,l);let s={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+i,id:n+"fnref-"+i+(l>1?"-"+l:""),dataFootnoteRef:true,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(o)}]};e.patch(t,s);let c={type:"element",tagName:"sup",properties:{},children:[s]};return e.patch(t,c),e.applyData(t,c)}function Tl(e,t){let n={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Il(e,t){if(e.options.allowDangerousHtml){let n={type:"raw",value:t.value};return e.patch(t,n),e.applyData(t,n)}}function Kn(e,t){let n=t.referenceType,r="]";if(n==="collapsed"?r+="[]":n==="full"&&(r+="["+(t.label||t.identifier)+"]"),t.type==="imageReference")return [{type:"text",value:"!["+t.alt+r}];let i=e.all(t),a=i[0];a&&a.type==="text"?a.value="["+a.value:i.unshift({type:"text",value:"["});let o=i[i.length-1];return o&&o.type==="text"?o.value+=r:i.push({type:"text",value:r}),i}function Pl(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Kn(e,t);let i={src:Ae(r.url||""),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:"element",tagName:"img",properties:i,children:[]};return e.patch(t,a),e.applyData(t,a)}function Ll(e,t){let n={src:Ae(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"img",properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function Ml(e,t){let n={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,n);let r={type:"element",tagName:"code",properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function Rl(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Kn(e,t);let i={href:Ae(r.url||"")};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:"element",tagName:"a",properties:i,children:e.all(t)};return e.patch(t,a),e.applyData(t,a)}function Nl(e,t){let n={href:Ae(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"a",properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Dl(e,t,n){let r=e.all(t),i=n?$f(n):Ol(t),a={},o=[];if(typeof t.checked=="boolean"){let u=r[0],p;u&&u.type==="element"&&u.tagName==="p"?p=u:(p={type:"element",tagName:"p",properties:{},children:[]},r.unshift(p)),p.children.length>0&&p.children.unshift({type:"text",value:" "}),p.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:true},children:[]}),a.className=["task-list-item"];}let l=-1;for(;++l<r.length;){let u=r[l];(i||l!==0||u.type!=="element"||u.tagName!=="p")&&o.push({type:"text",value:`
`}),u.type==="element"&&u.tagName==="p"&&!i?o.push(...u.children):o.push(u);}let s=r[r.length-1];s&&(i||s.type!=="element"||s.tagName!=="p")&&o.push({type:"text",value:`
`});let c={type:"element",tagName:"li",properties:a,children:o};return e.patch(t,c),e.applyData(t,c)}function $f(e){let t=false;if(e.type==="list"){t=e.spread||false;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=Ol(n[r]);}return t}function Ol(e){let t=e.spread;return t??e.children.length>1}function Fl(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start=="number"&&t.start!==1&&(n.start=t.start);++i<r.length;){let o=r[i];if(o.type==="element"&&o.tagName==="li"&&o.properties&&Array.isArray(o.properties.className)&&o.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}let a={type:"element",tagName:t.ordered?"ol":"ul",properties:n,children:e.wrap(r,true)};return e.patch(t,a),e.applyData(t,a)}function Ul(e,t){let n={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Bl(e,t){let n={type:"root",children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function Vl(e,t){let n={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function jl(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let o={type:"element",tagName:"thead",properties:{},children:e.wrap([r],true)};e.patch(t.children[0],o),i.push(o);}if(n.length>0){let o={type:"element",tagName:"tbody",properties:{},children:e.wrap(n,true)},l=Ct(t.children[1]),s=Mn(t.children[t.children.length-1]);l&&s&&(o.position={start:l,end:s}),i.push(o);}let a={type:"element",tagName:"table",properties:{},children:e.wrap(i,true)};return e.patch(t,a),e.applyData(t,a)}function Hl(e,t,n){let r=n?n.children:void 0,a=(r?r.indexOf(t):1)===0?"th":"td",o=n&&n.type==="table"?n.align:void 0,l=o?o.length:t.children.length,s=-1,c=[];for(;++s<l;){let p=t.children[s],f={},m=o?o[s]:void 0;m&&(f.align=m);let d={type:"element",tagName:a,properties:f,children:[]};p&&(d.children=e.all(p),e.patch(p,d),d=e.applyData(p,d)),c.push(d);}let u={type:"element",tagName:"tr",properties:{},children:e.wrap(c,true)};return e.patch(t,u),e.applyData(t,u)}function $l(e,t){let n={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function ql(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,a=[];for(;r;)a.push(Wl(t.slice(i,r.index),i>0,true),r[0]),i=r.index+r[0].length,r=n.exec(t);return a.push(Wl(t.slice(i),i>0,false)),a.join("")}function Wl(e,t,n){let r=0,i=e.length;if(t){let a=e.codePointAt(r);for(;a===9||a===32;)r++,a=e.codePointAt(r);}if(n){let a=e.codePointAt(i-1);for(;a===9||a===32;)i--,a=e.codePointAt(i-1);}return i>r?e.slice(r,i):""}function Yl(e,t){let n={type:"text",value:ql(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function Kl(e,t){let n={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var Gl={blockquote:_l,break:zl,code:Sl,delete:Cl,emphasis:El,footnoteReference:Al,heading:Tl,html:Il,imageReference:Pl,image:Ll,inlineCode:Ml,linkReference:Rl,link:Nl,listItem:Dl,list:Fl,paragraph:Ul,root:Bl,strong:Vl,table:jl,tableCell:$l,tableRow:Hl,text:Yl,thematicBreak:Kl,toml:Gn,yaml:Gn,definition:Gn,footnoteDefinition:Gn};function Gn(){}var{defineProperty:Kf}=Object,ts=typeof self=="object"?self:globalThis,Xl=(e,t)=>{switch(e){case "Function":case "SharedWorker":case "Worker":case "eval":case "setInterval":case "setTimeout":throw new TypeError("unable to deserialize "+e)}return new ts[e](t)},Gf=(e,t)=>{let n=(i,a)=>(e.set(a,i),i),r=i=>{if(e.has(i))return e.get(i);let[a,o]=t[i];switch(a){case 0:case  -1:return n(o,i);case 1:{let l=n([],i);for(let s of o)l.push(r(s));return l}case 2:{let l=n({},i);for(let[s,c]of o){let u=r(s),p=r(c);u==="__proto__"?Kf(l,u,{value:p,configurable:true,enumerable:true,writable:true}):l[u]=p;}return l}case 3:return n(new Date(o),i);case 4:{let{source:l,flags:s}=o;return n(new RegExp(l,s),i)}case 5:{let l=n(new Map,i);for(let[s,c]of o)l.set(r(s),r(c));return l}case 6:{let l=n(new Set,i);for(let s of o)l.add(r(s));return l}case 7:{let{name:l,message:s}=o;return n(typeof ts[l]=="function"?Xl(l,s):new Error(s),i)}case 8:return n(BigInt(o),i);case "BigInt":return n(Object(BigInt(o)),i);case "ArrayBuffer":return n(new Uint8Array(o).buffer,o);case "DataView":{let{buffer:l}=new Uint8Array(o);return n(new DataView(l),o)}case "-0":return  -0}return n(Xl(a,o),i)};return r},fi=e=>Gf(new Map,e)(0);var vt="",{toString:Xf}={},{keys:Jf,is:Qf}=Object,sn=e=>{let t=typeof e;if(t!=="object"||!e)return [0,t];let n=Xf.call(e).slice(8,-1);switch(n){case "Array":return [1,vt];case "Object":return [2,vt];case "Date":return [3,vt];case "RegExp":return [4,vt];case "Map":return [5,vt];case "Set":return [6,vt];case "DataView":return [1,n]}return n.includes("Array")?[1,n]:e instanceof Error?[7,e.name||"Error"]:[2,n]},Jn=([e,t])=>e===0&&(t==="function"||t==="symbol"),Zf=(e,t,n,r)=>{let i=(o,l)=>{let s=r.push(o)-1;return n.set(l,s),s},a=o=>{if(n.has(o))return n.get(o);let[l,s]=sn(o);switch(l){case 0:{let u=o;switch(s){case "bigint":l=8,u=o.toString();break;case "number":if(!o&&Qf(o,-0))return r.push(["-0"])-1;break;case "function":case "symbol":if(e)throw new TypeError("unable to serialize "+s);u=null;break;case "undefined":return i([-1],o)}return i([l,u],o)}case 1:{if(s){let f=o;return s==="DataView"?f=new Uint8Array(o.buffer):s==="ArrayBuffer"&&(f=new Uint8Array(o)),i([s,[...f]],o)}let u=[],p=i([l,u],o);for(let f of o)u.push(a(f));return p}case 2:{if(s)switch(s){case "BigInt":return i([s,o.toString()],o);case "Boolean":case "Number":case "String":return i([s,o.valueOf()],o)}if(t&&"toJSON"in o)return a(o.toJSON());let u=[],p=i([l,u],o);for(let f of Jf(o))(e||!Jn(sn(o[f])))&&u.push([a(f),a(o[f])]);return p}case 3:return i([l,isNaN(o.getTime())?vt:o.toISOString()],o);case 4:{let{source:u,flags:p}=o;return i([l,{source:u,flags:p}],o)}case 5:{let u=[],p=i([l,u],o);for(let[f,m]of o)(e||!(Jn(sn(f))||Jn(sn(m))))&&u.push([a(f),a(m)]);return p}case 6:{let u=[],p=i([l,u],o);for(let f of o)(e||!Jn(sn(f)))&&u.push(a(f));return p}}let{message:c}=o;return i([l,{name:s,message:c}],o)};return a},mi=(e,{json:t,lossy:n}={})=>{let r=[];return Zf(!(t||n),!!t,new Map,r)(e),r};var At=typeof structuredClone=="function"?(e,t)=>t&&("json"in t||"lossy"in t)?fi(mi(e,t)):structuredClone(e):(e,t)=>fi(mi(e,t));function em(e,t){let n=[{type:"text",value:"\u21A9"}];return t>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),n}function tm(e,t){return "Back to reference "+(e+1)+(t>1?"-"+t:"")}function ns(e){let t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",n=e.options.footnoteBackContent||em,r=e.options.footnoteBackLabel||tm,i=e.options.footnoteLabel||"Footnotes",a=e.options.footnoteLabelTagName||"h2",o=e.options.footnoteLabelProperties||{className:["sr-only"]},l=[],s=-1;for(;++s<e.footnoteOrder.length;){let c=e.footnoteById.get(e.footnoteOrder[s]);if(!c)continue;let u=e.all(c),p=String(c.identifier).toUpperCase(),f=Ae(p.toLowerCase()),m=0,d=[],v=e.footnoteCounts.get(p);for(;v!==void 0&&++m<=v;){d.length>0&&d.push({type:"text",value:" "});let _=typeof n=="string"?n:n(s,m);typeof _=="string"&&(_={type:"text",value:_}),d.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+f+(m>1?"-"+m:""),dataFootnoteBackref:"",ariaLabel:typeof r=="string"?r:r(s,m),className:["data-footnote-backref"]},children:Array.isArray(_)?_:[_]});}let x=u[u.length-1];if(x&&x.type==="element"&&x.tagName==="p"){let _=x.children[x.children.length-1];_&&_.type==="text"?_.value+=" ":x.children.push({type:"text",value:" "}),x.children.push(...d);}else u.push(...d);let y={type:"element",tagName:"li",properties:{id:t+"fn-"+f},children:e.wrap(u,true)};e.patch(c,y),l.push(y);}if(l.length!==0)return {type:"element",tagName:"section",properties:{dataFootnotes:true,className:["footnotes"]},children:[{type:"element",tagName:a,properties:{...At(o),id:"footnote-label"},children:[{type:"text",value:i}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(l,true)},{type:"text",value:`
`}]}}var et=(function(e){if(e==null)return om;if(typeof e=="function")return Qn(e);if(typeof e=="object")return Array.isArray(e)?nm(e):rm(e);if(typeof e=="string")return im(e);throw new Error("Expected function, string, or object as test")});function nm(e){let t=[],n=-1;for(;++n<e.length;)t[n]=et(e[n]);return Qn(r);function r(...i){let a=-1;for(;++a<t.length;)if(t[a].apply(this,i))return  true;return  false}}function rm(e){let t=e;return Qn(n);function n(r){let i=r,a;for(a in e)if(i[a]!==t[a])return  false;return  true}}function im(e){return Qn(t);function t(n){return n&&n.type===e}}function Qn(e){return t;function t(n,r,i){return !!(am(n)&&e.call(this,n,typeof r=="number"?r:void 0,i||void 0))}}function om(){return  true}function am(e){return e!==null&&typeof e=="object"&&"type"in e}var rs=[],Zn=true,yt=false,er="skip";function cn(e,t,n,r){let i;typeof t=="function"&&typeof n!="function"?(r=n,n=t):i=t;let a=et(i),o=r?-1:1;l(e,void 0,[])();function l(s,c,u){let p=s&&typeof s=="object"?s:{};if(typeof p.type=="string"){let m=typeof p.tagName=="string"?p.tagName:typeof p.name=="string"?p.name:void 0;Object.defineProperty(f,"name",{value:"node ("+(s.type+(m?"<"+m+">":""))+")"});}return f;function f(){let m=rs,d,v,x;if((!t||a(s,c,u[u.length-1]||void 0))&&(m=lm(n(s,u)),m[0]===yt))return m;if("children"in s&&s.children){let y=s;if(y.children&&m[0]!==er)for(v=(r?y.children.length:-1)+o,x=u.concat(y);v>-1&&v<y.children.length;){let _=y.children[v];if(d=l(_,v,x)(),d[0]===yt)return d;v=typeof d[1]=="number"?d[1]:v+o;}}return m}}}function lm(e){return Array.isArray(e)?e:typeof e=="number"?[Zn,e]:e==null?rs:[e]}function bt(e,t,n,r){let i,a,o;typeof t=="function"&&typeof n!="function"?(a=void 0,o=t,i=n):(a=t,o=n,i=r),cn(e,a,l,i);function l(s,c){let u=c[c.length-1],p=u?u.children.indexOf(s):void 0;return o(s,p,u)}}var di={}.hasOwnProperty,sm={};function os(e,t){let n=t||sm,r=new Map,i=new Map,a=new Map,o={...Gl,...n.handlers},l={all:c,applyData:um,definitionById:r,footnoteById:i,footnoteCounts:a,footnoteOrder:[],handlers:o,one:s,options:n,patch:cm,wrap:fm};return bt(e,function(u){if(u.type==="definition"||u.type==="footnoteDefinition"){let p=u.type==="definition"?r:i,f=String(u.identifier).toUpperCase();p.has(f)||p.set(f,u);}}),l;function s(u,p){let f=u.type,m=l.handlers[f];if(di.call(l.handlers,f)&&m)return m(l,u,p);if(l.options.passThrough&&l.options.passThrough.includes(f)){if("children"in u){let{children:v,...x}=u,y=At(x);return y.children=l.all(u),y}return At(u)}return (l.options.unknownHandler||pm)(l,u,p)}function c(u){let p=[];if("children"in u){let f=u.children,m=-1;for(;++m<f.length;){let d=l.one(f[m],u);if(d){if(m&&f[m-1].type==="break"&&(!Array.isArray(d)&&d.type==="text"&&(d.value=is(d.value)),!Array.isArray(d)&&d.type==="element")){let v=d.children[0];v&&v.type==="text"&&(v.value=is(v.value));}Array.isArray(d)?p.push(...d):p.push(d);}}}return p}}function cm(e,t){e.position&&(t.position=Br(e));}function um(e,t){let n=t;if(e&&e.data){let r=e.data.hName,i=e.data.hChildren,a=e.data.hProperties;if(typeof r=="string")if(n.type==="element")n.tagName=r;else {let o="children"in n?n.children:[n];n={type:"element",tagName:r,properties:{},children:o};}n.type==="element"&&a&&Object.assign(n.properties,At(a)),"children"in n&&n.children&&i!==null&&i!==void 0&&(n.children=i);}return n}function pm(e,t){let n=t.data||{},r="value"in t&&!(di.call(n,"hProperties")||di.call(n,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function fm(e,t){let n=[],r=-1;for(t&&n.push({type:"text",value:`
`});++r<e.length;)r&&n.push({type:"text",value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:"text",value:`
`}),n}function is(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function tr(e,t){let n=os(e,t),r=n.one(e,void 0),i=ns(n),a=Array.isArray(r)?{type:"root",children:r}:r||{type:"root",children:[]};return i&&(a.children.push({type:"text",value:`
`},i)),a}function nr(e,t){return e&&"run"in e?async function(n,r){let i=tr(n,{file:r,...t});await e.run(i,r);}:function(n,r){return tr(n,{file:r,...e||t})}}function hi(e){if(e)throw e}var or=yo(ds());function un(e){if(typeof e!="object"||e===null)return  false;let t=Object.getPrototypeOf(e);return (t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function gi(){let e=[],t={run:n,use:r};return t;function n(...i){let a=-1,o=i.pop();if(typeof o!="function")throw new TypeError("Expected function as last argument, not "+o);l(null,...i);function l(s,...c){let u=e[++a],p=-1;if(s){o(s);return}for(;++p<i.length;)(c[p]===null||c[p]===void 0)&&(c[p]=i[p]);i=c,u?hs(u,l)(...c):o(null,...c);}}function r(i){if(typeof i!="function")throw new TypeError("Expected `middelware` to be a function, not "+i);return e.push(i),t}}function hs(e,t){let n;return r;function r(...o){let l=e.length>o.length,s;l&&o.push(i);try{s=e.apply(this,o);}catch(c){let u=c;if(l&&n)throw u;return i(u)}l||(s&&s.then&&typeof s.then=="function"?s.then(a,i):s instanceof Error?i(s):a(s));}function i(o,...l){n||(n=true,t(o,...l));}function a(o){i(null,o);}}var Pe={basename:mm,dirname:dm,extname:hm,join:gm,sep:"/"};function mm(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');pn(e);let n=0,r=-1,i=e.length,a;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else r<0&&(a=true,r=i+1);return r<0?"":e.slice(n,r)}if(t===e)return "";let o=-1,l=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else o<0&&(a=true,o=i+1),l>-1&&(e.codePointAt(i)===t.codePointAt(l--)?l<0&&(r=i):(l=-1,r=o));return n===r?r=o:r<0&&(r=e.length),e.slice(n,r)}function dm(e){if(pn(e),e.length===0)return ".";let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||(r=true);return t<0?e.codePointAt(0)===47?"/":".":t===1&&e.codePointAt(0)===47?"//":e.slice(0,t)}function hm(e){pn(e);let t=e.length,n=-1,r=0,i=-1,a=0,o;for(;t--;){let l=e.codePointAt(t);if(l===47){if(o){r=t+1;break}continue}n<0&&(o=true,n=t+1),l===46?i<0?i=t:a!==1&&(a=1):i>-1&&(a=-1);}return i<0||n<0||a===0||a===1&&i===n-1&&i===r+1?"":e.slice(i,n)}function gm(...e){let t=-1,n;for(;++t<e.length;)pn(e[t]),e[t]&&(n=n===void 0?e[t]:n+"/"+e[t]);return n===void 0?".":vm(n)}function vm(e){pn(e);let t=e.codePointAt(0)===47,n=ym(e,!t);return n.length===0&&!t&&(n="."),n.length>0&&e.codePointAt(e.length-1)===47&&(n+="/"),t?"/"+n:n}function ym(e,t){let n="",r=0,i=-1,a=0,o=-1,l,s;for(;++o<=e.length;){if(o<e.length)l=e.codePointAt(o);else {if(l===47)break;l=47;}if(l===47){if(!(i===o-1||a===1))if(i!==o-1&&a===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(s=n.lastIndexOf("/"),s!==n.length-1){s<0?(n="",r=0):(n=n.slice(0,s),r=n.length-1-n.lastIndexOf("/")),i=o,a=0;continue}}else if(n.length>0){n="",r=0,i=o,a=0;continue}}t&&(n=n.length>0?n+"/..":"..",r=2);}else n.length>0?n+="/"+e.slice(i+1,o):n=e.slice(i+1,o),r=o-i-1;i=o,a=0;}else l===46&&a>-1?a++:a=-1;}return n}function pn(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}var gs={cwd:bm};function bm(){return "/"}function Tt(e){return !!(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function vs(e){if(typeof e=="string")e=new URL(e);else if(!Tt(e)){let t=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if(e.protocol!=="file:"){let t=new TypeError("The URL must be of scheme file");throw t.code="ERR_INVALID_URL_SCHEME",t}return xm(e)}function xm(e){if(e.hostname!==""){let r=new TypeError('File URL host must be "localhost" or empty on darwin');throw r.code="ERR_INVALID_FILE_URL_HOST",r}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let r=t.codePointAt(n+2);if(r===70||r===102){let i=new TypeError("File URL path must not include encoded / characters");throw i.code="ERR_INVALID_FILE_URL_PATH",i}}return decodeURIComponent(t)}var vi=["history","path","basename","stem","extname","dirname"],xt=class{constructor(t){let n;t?Tt(t)?n={path:t}:typeof t=="string"||wm(t)?n={value:t}:n=t:n={},this.cwd="cwd"in n?"":gs.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let r=-1;for(;++r<vi.length;){let a=vi[r];a in n&&n[a]!==void 0&&n[a]!==null&&(this[a]=a==="history"?[...n[a]]:n[a]);}let i;for(i in n)vi.includes(i)||(this[i]=n[i]);}get basename(){return typeof this.path=="string"?Pe.basename(this.path):void 0}set basename(t){bi(t,"basename"),yi(t,"basename"),this.path=Pe.join(this.dirname||"",t);}get dirname(){return typeof this.path=="string"?Pe.dirname(this.path):void 0}set dirname(t){ys(this.basename,"dirname"),this.path=Pe.join(t||"",this.basename);}get extname(){return typeof this.path=="string"?Pe.extname(this.path):void 0}set extname(t){if(yi(t,"extname"),ys(this.dirname,"extname"),t){if(t.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(t.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=Pe.join(this.dirname,this.stem+(t||""));}get path(){return this.history[this.history.length-1]}set path(t){Tt(t)&&(t=vs(t)),bi(t,"path"),this.path!==t&&this.history.push(t);}get stem(){return typeof this.path=="string"?Pe.basename(this.path,this.extname):void 0}set stem(t){bi(t,"stem"),yi(t,"stem"),this.path=Pe.join(this.dirname||"",t+(this.extname||""));}fail(t,n,r){let i=this.message(t,n,r);throw i.fatal=true,i}info(t,n,r){let i=this.message(t,n,r);return i.fatal=void 0,i}message(t,n,r){let i=new le(t,n,r);return this.path&&(i.name=this.path+":"+i.name,i.file=this.path),i.fatal=false,this.messages.push(i),i}toString(t){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(t||void 0).decode(this.value)}};function yi(e,t){if(e&&e.includes(Pe.sep))throw new Error("`"+t+"` cannot be a path: did not expect `"+Pe.sep+"`")}function bi(e,t){if(!e)throw new Error("`"+t+"` cannot be empty")}function ys(e,t){if(!e)throw new Error("Setting `"+t+"` requires `path` to be set too")}function wm(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var bs=(function(e){let r=this.constructor.prototype,i=r[e],a=function(){return i.apply(a,arguments)};return Object.setPrototypeOf(a,r),a});var km={}.hasOwnProperty,_i=class e extends bs{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=gi();}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let r=this.attachers[n];t.use(...r);}return t.data((0, or.default)(true,{},this.namespace)),t}data(t,n){return typeof t=="string"?arguments.length===2?(ki("data",this.frozen),this.namespace[t]=n,this):km.call(this.namespace,t)&&this.namespace[t]||void 0:t?(ki("data",this.frozen),this.namespace=t,this):this.namespace}freeze(){if(this.frozen)return this;let t=this;for(;++this.freezeIndex<this.attachers.length;){let[n,...r]=this.attachers[this.freezeIndex];if(r[0]===false)continue;r[0]===true&&(r[0]=void 0);let i=n.call(t,...r);typeof i=="function"&&this.transformers.use(i);}return this.frozen=true,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(t){this.freeze();let n=ir(t),r=this.parser||this.Parser;return xi("parse",r),r(String(n),n)}process(t,n){let r=this;return this.freeze(),xi("process",this.parser||this.Parser),wi("process",this.compiler||this.Compiler),n?i(void 0,n):new Promise(i);function i(a,o){let l=ir(t),s=r.parse(l);r.run(s,l,function(u,p,f){if(u||!p||!f)return c(u);let m=p,d=r.stringify(m,f);zm(d)?f.value=d:f.result=d,c(u,f);});function c(u,p){u||!p?o(u):a?a(p):n(void 0,p);}}}processSync(t){let n=false,r;return this.freeze(),xi("processSync",this.parser||this.Parser),wi("processSync",this.compiler||this.Compiler),this.process(t,i),ws("processSync","process",n),r;function i(a,o){n=true,hi(a),r=o;}}run(t,n,r){xs(t),this.freeze();let i=this.transformers;return !r&&typeof n=="function"&&(r=n,n=void 0),r?a(void 0,r):new Promise(a);function a(o,l){let s=ir(n);i.run(t,s,c);function c(u,p,f){let m=p||t;u?l(u):o?o(m):r(void 0,m,f);}}}runSync(t,n){let r=false,i;return this.run(t,n,a),ws("runSync","run",r),i;function a(o,l){hi(o),i=l,r=true;}}stringify(t,n){this.freeze();let r=ir(n),i=this.compiler||this.Compiler;return wi("stringify",i),xs(t),i(t,r)}use(t,...n){let r=this.attachers,i=this.namespace;if(ki("use",this.frozen),t!=null)if(typeof t=="function")s(t,n);else if(typeof t=="object")Array.isArray(t)?l(t):o(t);else throw new TypeError("Expected usable value, not `"+t+"`");return this;function a(c){if(typeof c=="function")s(c,[]);else if(typeof c=="object")if(Array.isArray(c)){let[u,...p]=c;s(u,p);}else o(c);else throw new TypeError("Expected usable value, not `"+c+"`")}function o(c){if(!("plugins"in c)&&!("settings"in c))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");l(c.plugins),c.settings&&(i.settings=(0, or.default)(true,i.settings,c.settings));}function l(c){let u=-1;if(c!=null)if(Array.isArray(c))for(;++u<c.length;){let p=c[u];a(p);}else throw new TypeError("Expected a list of plugins, not `"+c+"`")}function s(c,u){let p=-1,f=-1;for(;++p<r.length;)if(r[p][0]===c){f=p;break}if(f===-1)r.push([c,...u]);else if(u.length>0){let[m,...d]=u,v=r[f][1];un(v)&&un(m)&&(m=(0, or.default)(true,v,m)),r[f]=[c,m,...d];}}}},zi=new _i().freeze();function xi(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function wi(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function ki(e,t){if(t)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function xs(e){if(!un(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function ws(e,t,n){if(!n)throw new Error("`"+e+"` finished async. Use `"+t+"` instead")}function ir(e){return _m(e)?e:new xt(e)}function _m(e){return !!(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function zm(e){return typeof e=="string"||Sm(e)}function Sm(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Cm="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",ks=[],_s={allowDangerousHtml:true},Em=/^(https?|ircs?|mailto|xmpp)$/i,Am=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function Si(e){let t=Tm(e),n=Im(e);return Pm(t.runSync(t.parse(n),n),e)}function Tm(e){let t=e.rehypePlugins||ks,n=e.remarkPlugins||ks,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,..._s}:_s;return zi().use(Yn).use(n).use(nr,r).use(t)}function Im(e){let t=e.children||"",n=new xt;return typeof t=="string"?n.value=t:(void 0),n}function Pm(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,a=t.disallowedElements,o=t.skipHtml,l=t.unwrapDisallowed,s=t.urlTransform||zs;for(let u of Am)Object.hasOwn(t,u.from)&&(""+u.from+(u.to?"use `"+u.to+"` instead":"remove it")+Cm+u.id,void 0);return t.className&&(e={type:"element",tagName:"div",properties:{className:t.className},children:e.type==="root"?e.children:[e]}),bt(e,c),Hr(e,{Fragment:be,components:i,ignoreInvalidStyle:true,jsx:b,jsxs:b,passKeys:true,passNode:true});function c(u,p,f){if(u.type==="raw"&&f&&typeof p=="number")return o?f.children.splice(p,1):f.children[p]={type:"text",value:u.value},p;if(u.type==="element"){let m;for(m in tn)if(Object.hasOwn(tn,m)&&Object.hasOwn(u.properties,m)){let d=u.properties[m],v=tn[m];(v===null||v.includes(u.tagName))&&(u.properties[m]=s(String(d||""),m,u));}}if(u.type==="element"){let m=n?!n.includes(u.tagName):a?a.includes(u.tagName):false;if(!m&&r&&typeof p=="number"&&(m=!r(u,p,f)),m&&f&&typeof p=="number")return l&&u.children?f.children.splice(p,1,...u.children):f.children.splice(p,1),p}}}function zs(e){let t=e.indexOf(":"),n=e.indexOf("?"),r=e.indexOf("#"),i=e.indexOf("/");return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||Em.test(e.slice(0,t))?e:""}function Ci(e,t){let n=String(e);if(typeof t!="string")throw new TypeError("Expected character");let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function Ei(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function Ai(e,t,n){let i=et((n||{}).ignore||[]),a=Lm(t),o=-1;for(;++o<a.length;)cn(e,"text",l);function l(c,u){let p=-1,f;for(;++p<u.length;){let m=u[p],d=f?f.children:void 0;if(i(m,d?d.indexOf(m):void 0,f))return;f=m;}if(f)return s(c,u)}function s(c,u){let p=u[u.length-1],f=a[o][0],m=a[o][1],d=0,x=p.children.indexOf(c),y=false,_=[];f.lastIndex=0;let S=f.exec(c.value);for(;S;){let M=S.index,I={index:S.index,input:S.input,stack:[...u,c]},w=m(...S,I);if(typeof w=="string"&&(w=w.length>0?{type:"text",value:w}:void 0),w===false?f.lastIndex=M+1:(d!==M&&_.push({type:"text",value:c.value.slice(d,M)}),Array.isArray(w)?_.push(...w):w&&_.push(w),d=M+S[0].length,y=true),!f.global)break;S=f.exec(c.value);}return y?(d<c.value.length&&_.push({type:"text",value:c.value.slice(d)}),p.children.splice(x,1,..._)):_=[c],x+_.length}}function Lm(e){let t=[];if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let i=n[r];t.push([Mm(i[0]),Rm(i[1])]);}return t}function Mm(e){return typeof e=="string"?new RegExp(Ei(e),"g"):e}function Rm(e){return typeof e=="function"?e:function(){return e}}var Ti="phrasing",Ii=["autolink","link","image","label"];function Li(){return {transforms:[Bm],enter:{literalAutolink:Nm,literalAutolinkEmail:Pi,literalAutolinkHttp:Pi,literalAutolinkWww:Pi},exit:{literalAutolink:Um,literalAutolinkEmail:Fm,literalAutolinkHttp:Dm,literalAutolinkWww:Om}}}function Mi(){return {unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:Ti,notInConstruct:Ii},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:Ti,notInConstruct:Ii},{character:":",before:"[ps]",after:"\\/",inConstruct:Ti,notInConstruct:Ii}]}}function Nm(e){this.enter({type:"link",title:null,url:"",children:[]},e);}function Pi(e){this.config.enter.autolinkProtocol.call(this,e);}function Dm(e){this.config.exit.autolinkProtocol.call(this,e);}function Om(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url="http://"+this.sliceSerialize(e);}function Fm(e){this.config.exit.autolinkEmail.call(this,e);}function Um(e){this.exit(e);}function Bm(e){Ai(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,Vm],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,jm]],{ignore:["link","linkReference"]});}function Vm(e,t,n,r,i){let a="";if(!Ss(i)||(/^w/i.test(t)&&(n=t+n,t="",a="http://"),!Hm(n)))return  false;let o=$m(n+r);if(!o[0])return  false;let l={type:"link",title:null,url:a+t+o[0],children:[{type:"text",value:t+o[0]}]};return o[1]?[l,{type:"text",value:o[1]}]:l}function jm(e,t,n,r){return !Ss(r,true)||/[-\d_]$/.test(n)?false:{type:"link",title:null,url:"mailto:"+t+"@"+n,children:[{type:"text",value:t+"@"+n}]}}function Hm(e){let t=e.split(".");return !(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function $m(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return [e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(")"),i=Ci(e,"("),a=Ci(e,")");for(;r!==-1&&i>a;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(")"),a++;return [e,n]}function Ss(e,t){let n=e.input.charCodeAt(e.index-1);return (e.index===0||Re(n)||mt(n))&&(!t||n!==47)}Cs.peek=Zm;function Wm(){this.buffer();}function qm(e){this.enter({type:"footnoteReference",identifier:"",label:""},e);}function Ym(){this.buffer();}function Km(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e);}function Gm(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ve(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function Xm(e){this.exit(e);}function Jm(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ve(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function Qm(e){this.exit(e);}function Zm(){return "["}function Cs(e,t,n,r){let i=n.createTracker(r),a=i.move("[^"),o=n.enter("footnoteReference"),l=n.enter("reference");return a+=i.move(n.safe(n.associationId(e),{after:"]",before:a})),l(),o(),a+=i.move("]"),a}function Ri(){return {enter:{gfmFootnoteCallString:Wm,gfmFootnoteCall:qm,gfmFootnoteDefinitionLabelString:Ym,gfmFootnoteDefinition:Km},exit:{gfmFootnoteCallString:Gm,gfmFootnoteCall:Xm,gfmFootnoteDefinitionLabelString:Jm,gfmFootnoteDefinition:Qm}}}function Ni(e){let t=false;return e&&e.firstLineBlank&&(t=true),{handlers:{footnoteDefinition:n,footnoteReference:Cs},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(r,i,a,o){let l=a.createTracker(o),s=l.move("[^"),c=a.enter("footnoteDefinition"),u=a.enter("label");return s+=l.move(a.safe(a.associationId(r),{before:s,after:"]"})),u(),s+=l.move("]:"),r.children&&r.children.length>0&&(l.shift(4),s+=l.move((t?`
`:" ")+a.indentLines(a.containerFlow(r,l.current()),t?Es:ed))),c(),s}}function ed(e,t,n){return t===0?e:Es(e,t,n)}function Es(e,t,n){return (n?"":"    ")+e}var td=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];As.peek=id;function Di(){return {canContainEols:["delete"],enter:{strikethrough:nd},exit:{strikethrough:rd}}}function Oi(){return {unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:td}],handlers:{delete:As}}}function nd(e){this.enter({type:"delete",children:[]},e);}function rd(e){this.exit(e);}function As(e,t,n,r){let i=n.createTracker(r),a=n.enter("strikethrough"),o=i.move("~~");return o+=n.containerPhrasing(e,{...i.current(),before:o,after:"~"}),o+=i.move("~~"),a(),o}function id(){return "~"}function od(e){return e.length}function Is(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||od,a=[],o=[],l=[],s=[],c=0,u=-1;for(;++u<e.length;){let v=[],x=[],y=-1;for(e[u].length>c&&(c=e[u].length);++y<e[u].length;){let _=ad(e[u][y]);if(n.alignDelimiters!==false){let S=i(_);x[y]=S,(s[y]===void 0||S>s[y])&&(s[y]=S);}v.push(_);}o[u]=v,l[u]=x;}let p=-1;if(typeof r=="object"&&"length"in r)for(;++p<c;)a[p]=Ts(r[p]);else {let v=Ts(r);for(;++p<c;)a[p]=v;}p=-1;let f=[],m=[];for(;++p<c;){let v=a[p],x="",y="";v===99?(x=":",y=":"):v===108?x=":":v===114&&(y=":");let _=n.alignDelimiters===false?1:Math.max(1,s[p]-x.length-y.length),S=x+"-".repeat(_)+y;n.alignDelimiters!==false&&(_=x.length+_+y.length,_>s[p]&&(s[p]=_),m[p]=_),f[p]=S;}o.splice(1,0,f),l.splice(1,0,m),u=-1;let d=[];for(;++u<o.length;){let v=o[u],x=l[u];p=-1;let y=[];for(;++p<c;){let _=v[p]||"",S="",M="";if(n.alignDelimiters!==false){let I=s[p]-(x[p]||0),w=a[p];w===114?S=" ".repeat(I):w===99?I%2?(S=" ".repeat(I/2+.5),M=" ".repeat(I/2-.5)):(S=" ".repeat(I/2),M=S):M=" ".repeat(I);}n.delimiterStart!==false&&!p&&y.push("|"),n.padding!==false&&!(n.alignDelimiters===false&&_==="")&&(n.delimiterStart!==false||p)&&y.push(" "),n.alignDelimiters!==false&&y.push(S),y.push(_),n.alignDelimiters!==false&&y.push(M),n.padding!==false&&y.push(" "),(n.delimiterEnd!==false||p!==c-1)&&y.push("|");}d.push(n.delimiterEnd===false?y.join("").replace(/ +$/,""):y.join(""));}return d.join(`
`)}function ad(e){return e==null?"":String(e)}function Ts(e){let t=typeof e=="string"?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function Ps(e,t,n,r){let i=n.enter("blockquote"),a=n.createTracker(r);a.move("> "),a.shift(2);let o=n.indentLines(n.containerFlow(e,a.current()),ld);return i(),o}function ld(e,t,n){return ">"+(n?"":" ")+e}function Ms(e,t){return Ls(e,t.inConstruct,true)&&!Ls(e,t.notInConstruct,false)}function Ls(e,t,n){if(typeof t=="string"&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return  true;return  false}function Fi(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&Ms(n.stack,n.unsafe[i]))return /[ \t]/.test(r.before)?"":" ";return `\\
`}function Rs(e,t){let n=String(e),r=n.indexOf(t),i=r,a=0,o=0;if(typeof t!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===i?++a>o&&(o=a):a=1,i=r+t.length,r=n.indexOf(t,i);return o}function Ns(e,t){return !!(t.options.fences===false&&e.value&&!e.lang&&/[^ \r\n]/.test(e.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function Ds(e){let t=e.options.fence||"`";if(t!=="`"&&t!=="~")throw new Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function Os(e,t,n,r){let i=Ds(n),a=e.value||"",o=i==="`"?"GraveAccent":"Tilde";if(Ns(e,n)){let p=n.enter("codeIndented"),f=n.indentLines(a,sd);return p(),f}let l=n.createTracker(r),s=i.repeat(Math.max(Rs(a,i)+1,3)),c=n.enter("codeFenced"),u=l.move(s);if(e.lang){let p=n.enter(`codeFencedLang${o}`);u+=l.move(n.safe(e.lang,{before:u,after:" ",encode:["`"],...l.current()})),p();}if(e.lang&&e.meta){let p=n.enter(`codeFencedMeta${o}`);u+=l.move(" "),u+=l.move(n.safe(e.meta,{before:u,after:`
`,encode:["`"],...l.current()})),p();}return u+=l.move(`
`),a&&(u+=l.move(a+`
`)),u+=l.move(s),c(),u}function sd(e,t,n){return (n?"":"    ")+e}function It(e){let t=e.options.quote||'"';if(t!=='"'&&t!=="'")throw new Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function Fs(e,t,n,r){let i=It(n),a=i==='"'?"Quote":"Apostrophe",o=n.enter("definition"),l=n.enter("label"),s=n.createTracker(r),c=s.move("[");return c+=s.move(n.safe(n.associationId(e),{before:c,after:"]",...s.current()})),c+=s.move("]: "),l(),!e.url||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),c+=s.move("<"),c+=s.move(n.safe(e.url,{before:c,after:">",...s.current()})),c+=s.move(">")):(l=n.enter("destinationRaw"),c+=s.move(n.safe(e.url,{before:c,after:e.title?" ":`
`,...s.current()}))),l(),e.title&&(l=n.enter(`title${a}`),c+=s.move(" "+i),c+=s.move(n.safe(e.title,{before:c,after:i,...s.current()})),c+=s.move(i),l()),o(),c}function Us(e){let t=e.options.emphasis||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function tt(e){return "&#x"+e.toString(16).toUpperCase()+";"}function Pt(e,t,n){let r=qe(e),i=qe(t);return r===void 0?i===void 0?n==="_"?{inside:true,outside:true}:{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:true}:r===1?i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:false}:i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:false}:{inside:false,outside:false}}Ui.peek=cd;function Ui(e,t,n,r){let i=Us(n),a=n.enter("emphasis"),o=n.createTracker(r),l=o.move(i),s=o.move(n.containerPhrasing(e,{after:i,before:l,...o.current()})),c=s.charCodeAt(0),u=Pt(r.before.charCodeAt(r.before.length-1),c,i);u.inside&&(s=tt(c)+s.slice(1));let p=s.charCodeAt(s.length-1),f=Pt(r.after.charCodeAt(0),p,i);f.inside&&(s=s.slice(0,-1)+tt(p));let m=o.move(i);return a(),n.attentionEncodeSurroundingInfo={after:f.outside,before:u.outside},l+s+m}function cd(e,t,n){return n.options.emphasis||"*"}function Bs(e,t){let n=false;return bt(e,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return n=true,yt}),!!((!e.depth||e.depth<3)&&pt(e)&&(t.options.setext||n))}function Vs(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),a=n.createTracker(r);if(Bs(e,n)){let u=n.enter("headingSetext"),p=n.enter("phrasing"),f=n.containerPhrasing(e,{...a.current(),before:`
`,after:`
`});return p(),u(),f+`
`+(i===1?"=":"-").repeat(f.length-(Math.max(f.lastIndexOf("\r"),f.lastIndexOf(`
`))+1))}let o="#".repeat(i),l=n.enter("headingAtx"),s=n.enter("phrasing");a.move(o+" ");let c=n.containerPhrasing(e,{before:"# ",after:`
`,...a.current()});return /^[\t ]/.test(c)&&(c=tt(c.charCodeAt(0))+c.slice(1)),c=c?o+" "+c:o,n.options.closeAtx&&(c+=" "+o),s(),l(),c}Bi.peek=ud;function Bi(e){return e.value||""}function ud(){return "<"}Vi.peek=pd;function Vi(e,t,n,r){let i=It(n),a=i==='"'?"Quote":"Apostrophe",o=n.enter("image"),l=n.enter("label"),s=n.createTracker(r),c=s.move("![");return c+=s.move(n.safe(e.alt,{before:c,after:"]",...s.current()})),c+=s.move("]("),l(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),c+=s.move("<"),c+=s.move(n.safe(e.url,{before:c,after:">",...s.current()})),c+=s.move(">")):(l=n.enter("destinationRaw"),c+=s.move(n.safe(e.url,{before:c,after:e.title?" ":")",...s.current()}))),l(),e.title&&(l=n.enter(`title${a}`),c+=s.move(" "+i),c+=s.move(n.safe(e.title,{before:c,after:i,...s.current()})),c+=s.move(i),l()),c+=s.move(")"),o(),c}function pd(){return "!"}ji.peek=fd;function ji(e,t,n,r){let i=e.referenceType,a=n.enter("imageReference"),o=n.enter("label"),l=n.createTracker(r),s=l.move("!["),c=n.safe(e.alt,{before:s,after:"]",...l.current()});s+=l.move(c+"]["),o();let u=n.stack;n.stack=[],o=n.enter("reference");let p=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return o(),n.stack=u,a(),i==="full"||!c||c!==p?s+=l.move(p+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function fd(){return "!"}Hi.peek=md;function Hi(e,t,n){let r=e.value||"",i="`",a=-1;for(;new RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++a<n.unsafe.length;){let o=n.unsafe[a],l=n.compilePattern(o),s;if(o.atBreak)for(;s=l.exec(r);){let c=s.index;r.charCodeAt(c)===10&&r.charCodeAt(c-1)===13&&c--,r=r.slice(0,c)+" "+r.slice(s.index+1);}}return i+r+i}function md(){return "`"}function $i(e,t){let n=pt(e);return !!(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(n===e.url||"mailto:"+n===e.url)&&/^[a-z][a-z+.-]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}Wi.peek=dd;function Wi(e,t,n,r){let i=It(n),a=i==='"'?"Quote":"Apostrophe",o=n.createTracker(r),l,s;if($i(e,n)){let u=n.stack;n.stack=[],l=n.enter("autolink");let p=o.move("<");return p+=o.move(n.containerPhrasing(e,{before:p,after:">",...o.current()})),p+=o.move(">"),l(),n.stack=u,p}l=n.enter("link"),s=n.enter("label");let c=o.move("[");return c+=o.move(n.containerPhrasing(e,{before:c,after:"](",...o.current()})),c+=o.move("]("),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter("destinationLiteral"),c+=o.move("<"),c+=o.move(n.safe(e.url,{before:c,after:">",...o.current()})),c+=o.move(">")):(s=n.enter("destinationRaw"),c+=o.move(n.safe(e.url,{before:c,after:e.title?" ":")",...o.current()}))),s(),e.title&&(s=n.enter(`title${a}`),c+=o.move(" "+i),c+=o.move(n.safe(e.title,{before:c,after:i,...o.current()})),c+=o.move(i),s()),c+=o.move(")"),l(),c}function dd(e,t,n){return $i(e,n)?"<":"["}qi.peek=hd;function qi(e,t,n,r){let i=e.referenceType,a=n.enter("linkReference"),o=n.enter("label"),l=n.createTracker(r),s=l.move("["),c=n.containerPhrasing(e,{before:s,after:"]",...l.current()});s+=l.move(c+"]["),o();let u=n.stack;n.stack=[],o=n.enter("reference");let p=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return o(),n.stack=u,a(),i==="full"||!c||c!==p?s+=l.move(p+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function hd(){return "["}function Lt(e){let t=e.options.bullet||"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function js(e){let t=Lt(e),n=e.options.bulletOther;if(!n)return t==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw new Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function Hs(e){let t=e.options.bulletOrdered||".";if(t!=="."&&t!==")")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function ar(e){let t=e.options.rule||"*";if(t!=="*"&&t!=="-"&&t!=="_")throw new Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function $s(e,t,n,r){let i=n.enter("list"),a=n.bulletCurrent,o=e.ordered?Hs(n):Lt(n),l=e.ordered?o==="."?")":".":js(n),s=t&&n.bulletLastUsed?o===n.bulletLastUsed:false;if(!e.ordered){let u=e.children?e.children[0]:void 0;if((o==="*"||o==="-")&&u&&(!u.children||!u.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(s=true),ar(n)===o&&u){let p=-1;for(;++p<e.children.length;){let f=e.children[p];if(f&&f.type==="listItem"&&f.children&&f.children[0]&&f.children[0].type==="thematicBreak"){s=true;break}}}}s&&(o=l),n.bulletCurrent=o;let c=n.containerFlow(e,r);return n.bulletLastUsed=o,n.bulletCurrent=a,i(),c}function Ws(e){let t=e.options.listItemIndent||"one";if(t!=="tab"&&t!=="one"&&t!=="mixed")throw new Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function qs(e,t,n,r){let i=Ws(n),a=n.bulletCurrent||Lt(n);t&&t.type==="list"&&t.ordered&&(a=(typeof t.start=="number"&&t.start>-1?t.start:1)+(n.options.incrementListMarker===false?0:t.children.indexOf(e))+a);let o=a.length+1;(i==="tab"||i==="mixed"&&(t&&t.type==="list"&&t.spread||e.spread))&&(o=Math.ceil(o/4)*4);let l=n.createTracker(r);l.move(a+" ".repeat(o-a.length)),l.shift(o);let s=n.enter("listItem"),c=n.indentLines(n.containerFlow(e,l.current()),u);return s(),c;function u(p,f,m){return f?(m?"":" ".repeat(o))+p:(m?a:a+" ".repeat(o-a.length))+p}}function Ys(e,t,n,r){let i=n.enter("paragraph"),a=n.enter("phrasing"),o=n.containerPhrasing(e,r);return a(),i(),o}var Yi=et(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function Ks(e,t,n,r){return (e.children.some(function(o){return Yi(o)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function Gs(e){let t=e.options.strong||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}Ki.peek=gd;function Ki(e,t,n,r){let i=Gs(n),a=n.enter("strong"),o=n.createTracker(r),l=o.move(i+i),s=o.move(n.containerPhrasing(e,{after:i,before:l,...o.current()})),c=s.charCodeAt(0),u=Pt(r.before.charCodeAt(r.before.length-1),c,i);u.inside&&(s=tt(c)+s.slice(1));let p=s.charCodeAt(s.length-1),f=Pt(r.after.charCodeAt(0),p,i);f.inside&&(s=s.slice(0,-1)+tt(p));let m=o.move(i+i);return a(),n.attentionEncodeSurroundingInfo={after:f.outside,before:u.outside},l+s+m}function gd(e,t,n){return n.options.strong||"*"}function Xs(e,t,n,r){return n.safe(e.value,r)}function Js(e){let t=e.options.ruleRepetition||3;if(t<3)throw new Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function Qs(e,t,n){let r=(ar(n)+(n.options.ruleSpaces?" ":"")).repeat(Js(n));return n.options.ruleSpaces?r.slice(0,-1):r}var fn={blockquote:Ps,break:Fi,code:Os,definition:Fs,emphasis:Ui,hardBreak:Fi,heading:Vs,html:Bi,image:Vi,imageReference:ji,inlineCode:Hi,link:Wi,linkReference:qi,list:$s,listItem:qs,paragraph:Ys,root:Ks,strong:Ki,text:Xs,thematicBreak:Qs};function Xi(){return {enter:{table:vd,tableData:Zs,tableHeader:Zs,tableRow:bd},exit:{codeText:xd,table:yd,tableData:Gi,tableHeader:Gi,tableRow:Gi}}}function vd(e){let t=e._align;this.enter({type:"table",align:t.map(function(n){return n==="none"?null:n}),children:[]},e),this.data.inTable=true;}function yd(e){this.exit(e),this.data.inTable=void 0;}function bd(e){this.enter({type:"tableRow",children:[]},e);}function Gi(e){this.exit(e);}function Zs(e){this.enter({type:"tableCell",children:[]},e);}function xd(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,wd));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e);}function wd(e,t){return t==="|"?t:e}function Ji(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,a=n?" ":"|";return {unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:true,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:true,character:":",after:"-"},{atBreak:true,character:"-",after:"[:|-]"}],handlers:{inlineCode:f,table:o,tableCell:s,tableRow:l}};function o(m,d,v,x){return c(u(m,v,x),m.align)}function l(m,d,v,x){let y=p(m,v,x),_=c([y]);return _.slice(0,_.indexOf(`
`))}function s(m,d,v,x){let y=v.enter("tableCell"),_=v.enter("phrasing"),S=v.containerPhrasing(m,{...x,before:a,after:a});return _(),y(),S}function c(m,d){return Is(m,{align:d,alignDelimiters:r,padding:n,stringLength:i})}function u(m,d,v){let x=m.children,y=-1,_=[],S=d.enter("table");for(;++y<x.length;)_[y]=p(x[y],d,v);return S(),_}function p(m,d,v){let x=m.children,y=-1,_=[],S=d.enter("tableRow");for(;++y<x.length;)_[y]=s(x[y],m,d,v);return S(),_}function f(m,d,v){let x=fn.inlineCode(m,d,v);return v.stack.includes("tableCell")&&(x=x.replace(/\|/g,"\\$&")),x}}function Qi(){return {exit:{taskListCheckValueChecked:ec,taskListCheckValueUnchecked:ec,paragraph:kd}}}function Zi(){return {unsafe:[{atBreak:true,character:"-",after:"[:|-]"}],handlers:{listItem:_d}}}function ec(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type==="taskListCheckValueChecked";}function kd(e){let t=this.stack[this.stack.length-2];if(t&&t.type==="listItem"&&typeof t.checked=="boolean"){let n=this.stack[this.stack.length-1];n.type;let r=n.children[0];if(r&&r.type==="text"){let i=t.children,a=-1,o;for(;++a<i.length;){let l=i[a];if(l.type==="paragraph"){o=l;break}}o===n&&(r.value=r.value.slice(1),r.value.length===0?n.children.shift():n.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,n.position.start=Object.assign({},r.position.start)));}}this.exit(e);}function _d(e,t,n,r){let i=e.children[0],a=typeof e.checked=="boolean"&&i&&i.type==="paragraph",o="["+(e.checked?"x":" ")+"] ",l=n.createTracker(r);a&&l.move(o);let s=fn.listItem(e,t,n,{...r,...l.current()});return a&&(s=s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,c)),s;function c(u){return u+o}}function eo(){return [Li(),Ri(),Di(),Xi(),Qi()]}function to(e){return {extensions:[Mi(),Ni(e),Oi(),Ji(e),Zi()]}}var zd={tokenize:Td,partial:true},tc={tokenize:Id,partial:true},nc={tokenize:Pd,partial:true},rc={tokenize:Ld,partial:true},Sd={tokenize:Md,partial:true},ic={name:"wwwAutolink",tokenize:Ed,previous:ac},oc={name:"protocolAutolink",tokenize:Ad,previous:lc},Ye={name:"emailAutolink",tokenize:Cd,previous:sc},De={};function ro(){return {text:De}}var wt=48;for(;wt<123;)De[wt]=Ye,wt++,wt===58?wt=65:wt===91&&(wt=97);De[43]=Ye;De[45]=Ye;De[46]=Ye;De[95]=Ye;De[72]=[Ye,oc];De[104]=[Ye,oc];De[87]=[Ye,ic];De[119]=[Ye,ic];function Cd(e,t,n){let r=this,i,a;return o;function o(p){return !no(p)||!sc.call(r,r.previous)||io(r.events)?n(p):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),l(p))}function l(p){return no(p)?(e.consume(p),l):p===64?(e.consume(p),s):n(p)}function s(p){return p===46?e.check(Sd,u,c)(p):p===45||p===95||ie(p)?(a=true,e.consume(p),s):u(p)}function c(p){return e.consume(p),i=true,s}function u(p){return a&&i&&pe(r.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),t(p)):n(p)}}function Ed(e,t,n){let r=this;return i;function i(o){return o!==87&&o!==119||!ac.call(r,r.previous)||io(r.events)?n(o):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check(zd,e.attempt(tc,e.attempt(nc,a),n),n)(o))}function a(o){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),t(o)}}function Ad(e,t,n){let r=this,i="",a=false;return o;function o(p){return (p===72||p===104)&&lc.call(r,r.previous)&&!io(r.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),i+=String.fromCodePoint(p),e.consume(p),l):n(p)}function l(p){if(pe(p)&&i.length<5)return i+=String.fromCodePoint(p),e.consume(p),l;if(p===58){let f=i.toLowerCase();if(f==="http"||f==="https")return e.consume(p),s}return n(p)}function s(p){return p===47?(e.consume(p),a?c:(a=true,s)):n(p)}function c(p){return p===null||ft(p)||G(p)||Re(p)||mt(p)?n(p):e.attempt(tc,e.attempt(nc,u),n)(p)}function u(p){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),t(p)}}function Td(e,t,n){let r=0;return i;function i(o){return (o===87||o===119)&&r<3?(r++,e.consume(o),i):o===46&&r===3?(e.consume(o),a):n(o)}function a(o){return o===null?n(o):t(o)}}function Id(e,t,n){let r,i,a;return o;function o(c){return c===46||c===95?e.check(rc,s,l)(c):c===null||G(c)||Re(c)||c!==45&&mt(c)?s(c):(a=true,e.consume(c),o)}function l(c){return c===95?r=true:(i=r,r=void 0),e.consume(c),o}function s(c){return i||r||!a?n(c):t(c)}}function Pd(e,t){let n=0,r=0;return i;function i(o){return o===40?(n++,e.consume(o),i):o===41&&r<n?a(o):o===33||o===34||o===38||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===60||o===63||o===93||o===95||o===126?e.check(rc,t,a)(o):o===null||G(o)||Re(o)?t(o):(e.consume(o),i)}function a(o){return o===41&&r++,e.consume(o),i}}function Ld(e,t,n){return r;function r(l){return l===33||l===34||l===39||l===41||l===42||l===44||l===46||l===58||l===59||l===63||l===95||l===126?(e.consume(l),r):l===38?(e.consume(l),a):l===93?(e.consume(l),i):l===60||l===null||G(l)||Re(l)?t(l):n(l)}function i(l){return l===null||l===40||l===91||G(l)||Re(l)?t(l):r(l)}function a(l){return pe(l)?o(l):n(l)}function o(l){return l===59?(e.consume(l),r):pe(l)?(e.consume(l),o):n(l)}}function Md(e,t,n){return r;function r(a){return e.consume(a),i}function i(a){return ie(a)?n(a):t(a)}}function ac(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||G(e)}function lc(e){return !pe(e)}function sc(e){return !(e===47||no(e))}function no(e){return e===43||e===45||e===46||e===95||ie(e)}function io(e){let t=e.length,n=false;for(;t--;){let r=e[t][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){n=true;break}if(r._gfmAutolinkLiteralWalkedInto){n=false;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=true),n}var Rd={tokenize:Vd,partial:true};function oo(){return {document:{91:{name:"gfmFootnoteDefinition",tokenize:Fd,continuation:{tokenize:Ud},exit:Bd}},text:{91:{name:"gfmFootnoteCall",tokenize:Od},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:Nd,resolveTo:Dd}}}}function Nd(e,t,n){let r=this,i=r.events.length,a=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o;for(;i--;){let s=r.events[i][1];if(s.type==="labelImage"){o=s;break}if(s.type==="gfmFootnoteCall"||s.type==="labelLink"||s.type==="label"||s.type==="image"||s.type==="link")break}return l;function l(s){if(!o||!o._balanced)return n(s);let c=ve(r.sliceSerialize({start:o.end,end:r.now()}));return c.codePointAt(0)!==94||!a.includes(c.slice(1))?n(s):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(s),e.exit("gfmFootnoteCallLabelMarker"),t(s))}}function Dd(e,t){let n=e.length;for(;n--;)if(e[n][1].type==="labelImage"&&e[n][0]==="enter"){e[n][1];break}e[n+1][1].type="data",e[n+3][1].type="gfmFootnoteCallLabelMarker";let i={type:"gfmFootnoteCall",start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},a={type:"gfmFootnoteCallMarker",start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};a.end.column++,a.end.offset++,a.end._bufferIndex++;let o={type:"gfmFootnoteCallString",start:Object.assign({},a.end),end:Object.assign({},e[e.length-1][1].start)},l={type:"chunkString",contentType:"string",start:Object.assign({},o.start),end:Object.assign({},o.end)},s=[e[n+1],e[n+2],["enter",i,t],e[n+3],e[n+4],["enter",a,t],["exit",a,t],["enter",o,t],["enter",l,t],["exit",l,t],["exit",o,t],e[e.length-2],e[e.length-1],["exit",i,t]];return e.splice(n,e.length-n+1,...s),e}function Od(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a=0,o;return l;function l(p){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(p),e.exit("gfmFootnoteCallLabelMarker"),s}function s(p){return p!==94?n(p):(e.enter("gfmFootnoteCallMarker"),e.consume(p),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",c)}function c(p){if(a>999||p===93&&!o||p===null||p===91||G(p))return n(p);if(p===93){e.exit("chunkString");let f=e.exit("gfmFootnoteCallString");return i.includes(ve(r.sliceSerialize(f)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(p),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),t):n(p)}return G(p)||(o=true),a++,e.consume(p),p===92?u:c}function u(p){return p===91||p===92||p===93?(e.consume(p),a++,c):c(p)}}function Fd(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a,o=0,l;return s;function s(d){return e.enter("gfmFootnoteDefinition")._container=true,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionLabelMarker"),c}function c(d){return d===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",u):n(d)}function u(d){if(o>999||d===93&&!l||d===null||d===91||G(d))return n(d);if(d===93){e.exit("chunkString");let v=e.exit("gfmFootnoteDefinitionLabelString");return a=ve(r.sliceSerialize(v)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),f}return G(d)||(l=true),o++,e.consume(d),d===92?p:u}function p(d){return d===91||d===92||d===93?(e.consume(d),o++,u):u(d)}function f(d){return d===58?(e.enter("definitionMarker"),e.consume(d),e.exit("definitionMarker"),i.includes(a)||i.push(a),D(e,m,"gfmFootnoteDefinitionWhitespace")):n(d)}function m(d){return t(d)}}function Ud(e,t,n){return e.check(Ne,t,e.attempt(Rd,t,n))}function Bd(e){e.exit("gfmFootnoteDefinition");}function Vd(e,t,n){let r=this;return D(e,i,"gfmFootnoteDefinitionIndent",5);function i(a){let o=r.events[r.events.length-1];return o&&o[1].type==="gfmFootnoteDefinitionIndent"&&o[2].sliceSerialize(o[1],true).length===4?t(a):n(a)}}function ao(e){let n=(e||{}).singleTilde,r={name:"strikethrough",tokenize:a,resolveAll:i};return n==null&&(n=true),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function i(o,l){let s=-1;for(;++s<o.length;)if(o[s][0]==="enter"&&o[s][1].type==="strikethroughSequenceTemporary"&&o[s][1]._close){let c=s;for(;c--;)if(o[c][0]==="exit"&&o[c][1].type==="strikethroughSequenceTemporary"&&o[c][1]._open&&o[s][1].end.offset-o[s][1].start.offset===o[c][1].end.offset-o[c][1].start.offset){o[s][1].type="strikethroughSequence",o[c][1].type="strikethroughSequence";let u={type:"strikethrough",start:Object.assign({},o[c][1].start),end:Object.assign({},o[s][1].end)},p={type:"strikethroughText",start:Object.assign({},o[c][1].end),end:Object.assign({},o[s][1].start)},f=[["enter",u,l],["enter",o[c][1],l],["exit",o[c][1],l],["enter",p,l]],m=l.parser.constructs.insideSpan.null;m&&se(f,f.length,0,Qe(m,o.slice(c+1,s),l)),se(f,f.length,0,[["exit",p,l],["enter",o[s][1],l],["exit",o[s][1],l],["exit",u,l]]),se(o,c-1,s-c+3,f),s=c+f.length-2;break}}for(s=-1;++s<o.length;)o[s][1].type==="strikethroughSequenceTemporary"&&(o[s][1].type="data");return o}function a(o,l,s){let c=this.previous,u=this.events,p=0;return f;function f(d){return c===126&&u[u.length-1][1].type!=="characterEscape"?s(d):(o.enter("strikethroughSequenceTemporary"),m(d))}function m(d){let v=qe(c);if(d===126)return p>1?s(d):(o.consume(d),p++,m);if(p<2&&!n)return s(d);let x=o.exit("strikethroughSequenceTemporary"),y=qe(d);return x._open=!y||y===2&&!!v,x._close=!v||v===2&&!!y,l(d)}}}var lr=class{constructor(){this.map=[];}add(t,n,r){jd(this,t,n,r);}consume(t){if(this.map.sort(function(a,o){return a[0]-o[0]}),this.map.length===0)return;let n=this.map.length,r=[];for(;n>0;)n-=1,r.push(t.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),t.length=this.map[n][0];r.push(t.slice()),t.length=0;let i=r.pop();for(;i;){for(let a of i)t.push(a);i=r.pop();}this.map.length=0;}};function jd(e,t,n,r){let i=0;if(!(n===0&&r.length===0)){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1;}e.map.push([t,n,r]);}}function cc(e,t){let n=false,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]==="enter")i[1].type==="tableContent"&&r.push(e[t+1][1].type==="tableDelimiterMarker"?"left":"none");else if(i[1].type==="tableContent"){if(e[t-1][1].type==="tableDelimiterMarker"){let a=r.length-1;r[a]=r[a]==="left"?"center":"right";}}else if(i[1].type==="tableDelimiterRow")break}else i[0]==="enter"&&i[1].type==="tableDelimiterRow"&&(n=true);t+=1;}return r}function lo(){return {flow:{null:{name:"table",tokenize:Hd,resolveAll:$d}}}}function Hd(e,t,n){let r=this,i=0,a=0,o;return l;function l(k){let Q=r.events.length-1;for(;Q>-1;){let j=r.events[Q][1].type;if(j==="lineEnding"||j==="linePrefix")Q--;else break}let K=Q>-1?r.events[Q][1].type:null,P=K==="tableHead"||K==="tableRow"?w:s;return P===w&&r.parser.lazy[r.now().line]?n(k):P(k)}function s(k){return e.enter("tableHead"),e.enter("tableRow"),c(k)}function c(k){return k===124||(o=true,a+=1),u(k)}function u(k){return k===null?n(k):T(k)?a>1?(a=0,r.interrupt=true,e.exit("tableRow"),e.enter("lineEnding"),e.consume(k),e.exit("lineEnding"),m):n(k):F(k)?D(e,u,"whitespace")(k):(a+=1,o&&(o=false,i+=1),k===124?(e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),o=true,u):(e.enter("data"),p(k)))}function p(k){return k===null||k===124||G(k)?(e.exit("data"),u(k)):(e.consume(k),k===92?f:p)}function f(k){return k===92||k===124?(e.consume(k),p):p(k)}function m(k){return r.interrupt=false,r.parser.lazy[r.now().line]?n(k):(e.enter("tableDelimiterRow"),o=false,F(k)?D(e,d,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(k):d(k))}function d(k){return k===45||k===58?x(k):k===124?(o=true,e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),v):I(k)}function v(k){return F(k)?D(e,x,"whitespace")(k):x(k)}function x(k){return k===58?(a+=1,o=true,e.enter("tableDelimiterMarker"),e.consume(k),e.exit("tableDelimiterMarker"),y):k===45?(a+=1,y(k)):k===null||T(k)?M(k):I(k)}function y(k){return k===45?(e.enter("tableDelimiterFiller"),_(k)):I(k)}function _(k){return k===45?(e.consume(k),_):k===58?(o=true,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(k),e.exit("tableDelimiterMarker"),S):(e.exit("tableDelimiterFiller"),S(k))}function S(k){return F(k)?D(e,M,"whitespace")(k):M(k)}function M(k){return k===124?d(k):k===null||T(k)?!o||i!==a?I(k):(e.exit("tableDelimiterRow"),e.exit("tableHead"),t(k)):I(k)}function I(k){return n(k)}function w(k){return e.enter("tableRow"),$(k)}function $(k){return k===124?(e.enter("tableCellDivider"),e.consume(k),e.exit("tableCellDivider"),$):k===null||T(k)?(e.exit("tableRow"),t(k)):F(k)?D(e,$,"whitespace")(k):(e.enter("data"),Y(k))}function Y(k){return k===null||k===124||G(k)?(e.exit("data"),$(k)):(e.consume(k),k===92?q:Y)}function q(k){return k===92||k===124?(e.consume(k),Y):Y(k)}}function $d(e,t){let n=-1,r=true,i=0,a=[0,0,0,0],o=[0,0,0,0],l=false,s=0,c,u,p,f=new lr;for(;++n<e.length;){let m=e[n],d=m[1];m[0]==="enter"?d.type==="tableHead"?(l=false,s!==0&&(uc(f,t,s,c,u),u=void 0,s=0),c={type:"table",start:Object.assign({},d.start),end:Object.assign({},d.end)},f.add(n,0,[["enter",c,t]])):d.type==="tableRow"||d.type==="tableDelimiterRow"?(r=true,p=void 0,a=[0,0,0,0],o=[0,n+1,0,0],l&&(l=false,u={type:"tableBody",start:Object.assign({},d.start),end:Object.assign({},d.end)},f.add(n,0,[["enter",u,t]])),i=d.type==="tableDelimiterRow"?2:u?3:1):i&&(d.type==="data"||d.type==="tableDelimiterMarker"||d.type==="tableDelimiterFiller")?(r=false,o[2]===0&&(a[1]!==0&&(o[0]=o[1],p=sr(f,t,a,i,void 0,p),a=[0,0,0,0]),o[2]=n)):d.type==="tableCellDivider"&&(r?r=false:(a[1]!==0&&(o[0]=o[1],p=sr(f,t,a,i,void 0,p)),a=o,o=[a[1],n,0,0])):d.type==="tableHead"?(l=true,s=n):d.type==="tableRow"||d.type==="tableDelimiterRow"?(s=n,a[1]!==0?(o[0]=o[1],p=sr(f,t,a,i,n,p)):o[1]!==0&&(p=sr(f,t,o,i,n,p)),i=0):i&&(d.type==="data"||d.type==="tableDelimiterMarker"||d.type==="tableDelimiterFiller")&&(o[3]=n);}for(s!==0&&uc(f,t,s,c,u),f.consume(t.events),n=-1;++n<t.events.length;){let m=t.events[n];m[0]==="enter"&&m[1].type==="table"&&(m[1]._align=cc(t.events,n));}return e}function sr(e,t,n,r,i,a){let o=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",l="tableContent";n[0]!==0&&(a.end=Object.assign({},Mt(t.events,n[0])),e.add(n[0],0,[["exit",a,t]]));let s=Mt(t.events,n[1]);if(a={type:o,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[["enter",a,t]]),n[2]!==0){let c=Mt(t.events,n[2]),u=Mt(t.events,n[3]),p={type:l,start:Object.assign({},c),end:Object.assign({},u)};if(e.add(n[2],0,[["enter",p,t]]),r!==2){let f=t.events[n[2]],m=t.events[n[3]];if(f[1].end=Object.assign({},m[1].end),f[1].type="chunkText",f[1].contentType="text",n[3]>n[2]+1){let d=n[2]+1,v=n[3]-n[2]-1;e.add(d,v,[]);}}e.add(n[3]+1,0,[["exit",p,t]]);}return i!==void 0&&(a.end=Object.assign({},Mt(t.events,i)),e.add(i,0,[["exit",a,t]]),a=void 0),a}function uc(e,t,n,r,i){let a=[],o=Mt(t.events,n);i&&(i.end=Object.assign({},o),a.push(["exit",i,t])),r.end=Object.assign({},o),a.push(["exit",r,t]),e.add(n+1,0,a);}function Mt(e,t){let n=e[t],r=n[0]==="enter"?"start":"end";return n[1][r]}var Wd={name:"tasklistCheck",tokenize:qd};function so(){return {text:{91:Wd}}}function qd(e,t,n){let r=this;return i;function i(s){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(s):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),a)}function a(s){return G(s)?(e.enter("taskListCheckValueUnchecked"),e.consume(s),e.exit("taskListCheckValueUnchecked"),o):s===88||s===120?(e.enter("taskListCheckValueChecked"),e.consume(s),e.exit("taskListCheckValueChecked"),o):n(s)}function o(s){return s===93?(e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),l):n(s)}function l(s){return T(s)?t(s):F(s)?e.check({tokenize:Yd},t,n)(s):n(s)}}function Yd(e,t,n){return D(e,r,"whitespace");function r(i){return i===null?n(i):t(i)}}function pc(e){return Nn([ro(),oo(),ao(e),lo(),so()])}var Kd={};function cr(e){let t=this,n=e||Kd,r=t.data(),i=r.micromarkExtensions||(r.micromarkExtensions=[]),a=r.fromMarkdownExtensions||(r.fromMarkdownExtensions=[]),o=r.toMarkdownExtensions||(r.toMarkdownExtensions=[]);i.push(pc(n)),a.push(eo()),o.push(to(n));}var Gd="af70690-2026-12-25T14:50:04.348Z".split("-")[0],Xd="https://chat.converzen.de",fc=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.159 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"})}),mc=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 18L18 6M6 6l12 12"})}),Jd=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"})}),Qd=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"})}),Rt=({custom:e,fallback:t,className:n})=>e?b("span",{className:n,dangerouslySetInnerHTML:{__html:e}}):t,Zd=({title:e,subtitle:t,onClose:n,onClear:r,darkMode:i,icons:a,authControl:o,accessory:l})=>b("div",{className:`cvz-p-4 cvz-shadow-md cvz-flex cvz-justify-between cvz-items-start ${i?"cvz-bg-gradient-to-b cvz-from-gray-900 cvz-to-gray-800 cvz-text-white":"cvz-bg-gradient-to-b cvz-from-blue-600 cvz-to-blue-500 cvz-text-white"}`,children:[b("div",{className:"cvz-flex cvz-items-center cvz-gap-3",children:[b("div",{className:"cvz-relative",children:[b("div",{className:`cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-border-2 ${i?"cvz-border-gray-800":"cvz-border-blue-600"}`}),b("div",{className:"cvz-absolute cvz-top-0 cvz-left-0 cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-animate-ping cvz-opacity-75"})]}),b("div",{children:[b("h3",{className:"cvz-font-bold cvz-text-lg cvz-leading-tight",children:e}),t&&b("p",{className:`cvz-text-xs cvz-mt-0.5 ${i?"cvz-text-gray-300":"cvz-text-blue-100"}`,children:t})]})]}),b("div",{className:"cvz-flex cvz-gap-2 cvz-items-center",children:[l,o,b("button",{onClick:r,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Clear History",children:b(Rt,{custom:a?.clear,fallback:b(Qd,{}),className:"cvz-w-5 cvz-h-5"})}),b("button",{onClick:n,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Close Chat",children:b(Rt,{custom:a?.close,fallback:b(mc,{}),className:"cvz-w-6 cvz-h-6"})})]})]}),eh=({content:e,enableMarkdown:t,darkMode:n})=>t?b("div",{className:"cvz-markdown-content",children:b(Si,{remarkPlugins:[cr],components:{p:({children:r})=>b("p",{className:`cvz-mb-2 cvz-last:cvz-mb-0 ${n?"cvz-text-gray-100":""}`,children:r}),h1:({children:r})=>b("h1",{className:`cvz-text-xl cvz-font-bold cvz-mb-2 cvz-mt-4 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h2:({children:r})=>b("h2",{className:`cvz-text-lg cvz-font-bold cvz-mb-2 cvz-mt-3 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h3:({children:r})=>b("h3",{className:`cvz-text-base cvz-font-bold cvz-mb-1 cvz-mt-2 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),ul:({children:r})=>b("ul",{className:`cvz-list-disc cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),ol:({children:r})=>b("ol",{className:`cvz-list-decimal cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),li:({children:r})=>b("li",{className:"cvz-ml-2",children:r}),code:({children:r})=>b("code",{className:`cvz-px-1 cvz-py-0.5 cvz-rounded cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),pre:({children:r})=>b("pre",{className:`cvz-p-2 cvz-rounded cvz-overflow-x-auto cvz-mb-2 cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),blockquote:({children:r})=>b("blockquote",{className:`cvz-border-l-4 cvz-pl-3 cvz-italic cvz-mb-2 ${n?"cvz-border-gray-600 cvz-text-gray-300":"cvz-border-gray-300"}`,children:r}),strong:({children:r})=>b("strong",{className:"cvz-font-bold",children:r}),em:({children:r})=>b("em",{className:"cvz-italic",children:r}),a:({children:r,href:i})=>b("a",{href:i,className:`cvz-underline ${n?"cvz-text-blue-400 cvz-hover:cvz-text-blue-300":"cvz-text-blue-600 cvz-hover:cvz-text-blue-800"}`,target:"_blank",rel:"noopener noreferrer",children:r}),table:({children:r})=>b("div",{className:"cvz-overflow-x-auto cvz-mb-2",children:b("table",{className:`cvz-w-full cvz-text-sm cvz-border-collapse ${n?"cvz-text-gray-100":""}`,children:r})}),thead:({children:r})=>b("thead",{className:`${n?"cvz-bg-gray-700":"cvz-bg-gray-100"}`,children:r}),tbody:({children:r})=>b("tbody",{children:r}),tr:({children:r})=>b("tr",{className:`cvz-border-b ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:r}),th:({children:r})=>b("th",{className:`cvz-px-3 cvz-py-1.5 cvz-text-left cvz-font-semibold cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r}),td:({children:r})=>b("td",{className:`cvz-px-3 cvz-py-1.5 cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r})},children:e})}):Me("span",null,e),th="Anzeige",nh=({cards:e,sponsoredLabel:t,darkMode:n})=>b("div",{className:"cvz-mt-2 cvz-flex cvz-flex-col cvz-gap-2","data-cvz-cards":true,children:e.map(r=>{let i=r.sponsored!==false;return b("a",{href:r.url,target:"_blank",rel:i?"sponsored noopener noreferrer":"noopener noreferrer",className:`cvz-flex cvz-gap-3 cvz-items-center cvz-p-2 cvz-rounded-xl cvz-border cvz-no-underline cvz-transition-colors ${n?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-bg-white cvz-border-gray-200 cvz-text-gray-800 hover:cvz-bg-gray-50"}`,children:[r.imageUrl&&b("img",{src:r.imageUrl,alt:"",loading:"lazy",className:"cvz-w-12 cvz-h-12 cvz-rounded-lg cvz-object-cover cvz-flex-shrink-0"}),b("span",{className:"cvz-flex cvz-flex-col cvz-min-w-0 cvz-text-xs",children:[i&&b("span",{className:`cvz-uppercase cvz-tracking-wide cvz-font-semibold ${n?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:t||th}),b("span",{className:"cvz-font-semibold cvz-text-sm cvz-truncate",children:r.title}),r.description&&b("span",{className:n?"cvz-text-gray-300":"cvz-text-gray-600",children:r.description}),r.merchant&&b("span",{className:n?"cvz-text-gray-400":"cvz-text-gray-500",children:r.merchant})]})]},r.url)})}),rh=({messages:e,isStreaming:t,streamingMessage:n,thinkingMessage:r,activeToolCall:i,isFinalizingRef:a,messagesEndRef:o,enableMarkdown:l,darkMode:s,icons:c,sponsoredLabel:u,interruptedLabel:p})=>{let f=at(null),[m,d]=ge(true);return Se(()=>{let v=f.current;if(!v)return;let x=()=>{let{scrollTop:y,scrollHeight:_,clientHeight:S}=v,M=_-y-S<100;d(M);};return v.addEventListener("scroll",x),()=>v.removeEventListener("scroll",x)},[]),Se(()=>{m&&o.current&&o.current.scrollIntoView({behavior:"smooth"});},[e,n,r,i,m,o]),b("div",{ref:f,className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-4 cvz-space-y-4 ${s?"cvz-bg-gray-900 cvz-scrollbar-dark":"cvz-bg-gray-50 cvz-scrollbar-light"}`,children:[e.length===0&&!n&&b("div",{className:`cvz-flex cvz-flex-col cvz-items-center cvz-justify-center cvz-h-full cvz-space-y-2 ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:[b(Rt,{custom:c?.launcher,fallback:b(fc,{}),className:"cvz-w-6 cvz-h-6"}),b("p",{className:"cvz-text-sm",children:"Start a conversation"})]}),e.map(v=>b("div",{children:[b("div",{className:`cvz-flex ${v.role==="USER"?"cvz-justify-end":"cvz-justify-start"}`,children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-text-sm cvz-shadow-sm ${v.role==="USER"?s?"cvz-bg-blue-500 cvz-text-white cvz-rounded-br-none":"cvz-bg-blue-600 cvz-text-white cvz-rounded-br-none":s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border cvz-border-gray-700 cvz-rounded-bl-none":"cvz-bg-white cvz-text-gray-800 cvz-border cvz-border-gray-100 cvz-rounded-bl-none"}`,children:b(eh,{content:v.content,enableMarkdown:l,darkMode:s})})}),v.role==="ASSISTANT"&&v.interrupted&&b("div",{className:`cvz-mt-1 cvz-ml-1 cvz-text-[11px] cvz-italic ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,"data-cvz-interrupted":true,children:p||"Interrupted"}),v.role==="ASSISTANT"&&v.cards&&v.cards.length>0&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:"cvz-max-w-[85%] cvz-w-full",children:b(nh,{cards:v.cards,sponsoredLabel:u,darkMode:s})})})]},v.createdAt.toString())),t&&n&&!a.current&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-text-sm cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border-gray-700":"cvz-bg-white cvz-text-gray-800 cvz-border-gray-100"}`,children:n})}),t&&!n&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:i?b("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:["Calling ",i,"\u2026"]}):r?b("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:r}):b("div",{className:"cvz-flex cvz-space-x-1",children:[b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"0ms"}}),b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"150ms"}}),b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"300ms"}})]})})}),b("div",{ref:o})]})},ih=({value:e,onChange:t,onSubmit:n,isLoading:r,placeholder:i,darkMode:a,icons:o,accessory:l})=>b("form",{onSubmit:n,className:`cvz-p-4 cvz-border-t ${a?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:[b("div",{className:"cvz-flex cvz-items-center cvz-gap-2",children:[l,b("div",{className:"cvz-relative cvz-flex cvz-items-center cvz-flex-1",children:[b("input",{type:"text",value:e,onChange:s=>t(s.target.value),placeholder:i,className:`cvz-w-full cvz-border cvz-text-sm cvz-rounded-full cvz-pl-4 cvz-pr-12 cvz-py-3 cvz-focus:cvz-outline-none cvz-focus:cvz-ring-1 cvz-transition-all ${a?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100 cvz-placeholder-gray-400 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500":"cvz-bg-gray-50 cvz-border-gray-200 cvz-text-gray-900 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500"}`}),b("button",{type:"submit",disabled:!e.trim()||r,className:`cvz-absolute cvz-right-2 cvz-p-2 cvz-text-white cvz-rounded-full cvz-disabled:cvz-opacity-50 cvz-transition-colors cvz-shadow-sm ${a?"cvz-bg-blue-500 cvz-hover:cvz-bg-blue-600 cvz-disabled:cvz-hover:cvz-bg-blue-500":"cvz-bg-blue-600 cvz-hover:cvz-bg-blue-700 cvz-disabled:cvz-hover:cvz-bg-blue-600"}`,children:b(Rt,{custom:o?.send,fallback:b(Jd,{}),className:"cvz-w-5 cvz-h-5"})})]})]}),b("div",{className:"cvz-text-center cvz-mt-2",children:b("p",{className:`cvz-text-[10px] ${a?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:["Powered by ConverZen",b("span",{className:a?"cvz-text-gray-600":"cvz-text-gray-300",children:[" \xB7 ",Gd]})]})})]}),dc=({config:e,core:t,headerAccessory:n,inputAccessory:r,footer:i})=>{let[a,o]=ge(""),[l,s]=ge(false),c=at(null),u=async _=>{if(_?.preventDefault(),!a.trim()||t.isStreaming)return;let S=a;o(""),await t.sendMessage(S);},p=async()=>{window.confirm("Are you sure you want to clear your chat history?")&&await t.clearHistory();},f=la(e.style),m=sa(e.style),d=ca(e.style),v=ua(e.style,t.isOpen),x=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="bottom-left")||typeof e.style.position=="object"&&e.style.position.bottom,y=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="top-right")||typeof e.style.position=="object"&&e.style.position.right;return b("div",{className:"cvz-fixed cvz-z-[9999] cvz-font-sans",style:f,children:[b("div",{className:`
          cvz-absolute cvz-rounded-2xl cvz-shadow-2xl cvz-flex cvz-flex-col cvz-overflow-hidden
          cvz-transition-all cvz-duration-300
          ${e.darkMode?"cvz-bg-gray-800":"cvz-bg-white"}
          ${x?"cvz-bottom-20":"cvz-top-20"}
          ${y?"cvz-right-0":"cvz-left-0"}
          ${x&&y?"cvz-origin-bottom-right":x&&!y?"cvz-origin-bottom-left":!x&&y?"cvz-origin-top-right":"cvz-origin-top-left"}
          ${t.isOpen?"cvz-opacity-100 cvz-scale-100 cvz-translate-y-0":"cvz-opacity-0 cvz-scale-95 cvz-translate-y-4 cvz-pointer-events-none"}
        `,style:{...m,borderColor:d,borderWidth:"1px",borderStyle:"solid"},children:[b(Zd,{title:e.headerMsg||"Support Chat",subtitle:e.subheaderMsg||"We typically reply in a few minutes",onClose:()=>t.close(),onClear:p,darkMode:e.darkMode,icons:e.icons,accessory:n,authControl:e.endUserLicensing?b("button",{onClick:()=>s(true),className:`cvz-text-xs cvz-font-medium cvz-px-2 cvz-py-1 cvz-rounded-md cvz-transition-colors cvz-whitespace-nowrap ${e.darkMode?"cvz-text-gray-200 hover:cvz-bg-gray-700/50":"cvz-text-white hover:cvz-bg-blue-600/50"}`,title:t.endUserAuth?`Signed in as ${t.endUserAuth.email}`:"Authenticate",children:t.endUserAuth?"Account":"Authenticate"}):void 0}),b("div",{ref:_=>t.setCaptchaContainer(_),className:`cvz-flex cvz-justify-center cvz-overflow-hidden cvz-transition-all cvz-duration-200 ${t.captchaPending?"cvz-max-h-32 cvz-py-2":"cvz-max-h-0 cvz-py-0"}`}),b(rh,{messages:t.messages,isStreaming:t.isStreaming,streamingMessage:t.streamingMessage,thinkingMessage:t.thinkingMessage,activeToolCall:t.activeToolCall,isFinalizingRef:t.isFinalizingRef,messagesEndRef:c,enableMarkdown:e.enableMarkdown,darkMode:e.darkMode,icons:e.icons,sponsoredLabel:e.sponsoredLabel,interruptedLabel:e.voiceInterruptedLabel}),t.showAuthNudge&&!lt(t.endUserAuth)&&b("div",{className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-justify-between cvz-gap-2 ${e.darkMode?"cvz-bg-amber-900/40 cvz-text-amber-200":"cvz-bg-amber-50 cvz-text-amber-800"}`,children:[b("span",{children:"You've reached the free limit - authenticate to keep chatting."}),b("button",{onClick:()=>s(true),className:"cvz-underline cvz-font-medium cvz-shrink-0",children:"Authenticate"})]}),b(ih,{value:a,onChange:o,onSubmit:u,isLoading:t.isLoading||t.isStreaming,placeholder:e.promptPlaceholder||"Type a message...",darkMode:e.darkMode,icons:e.icons,accessory:r}),i,e.endUserLicensing&&b(aa,{open:l,onClose:()=>s(false),darkMode:e.darkMode,baseUrl:e.chatUrl||Xd,getBaseAuth:()=>t.getTenantAuthToken(),endUserAuth:t.endUserAuth,onAuthenticated:t.authenticateEndUser,initialEmail:Zo()??void 0})]}),b("button",{onClick:()=>t.isOpen?t.close():t.open(),className:`
          cvz-flex cvz-items-center cvz-justify-center
          cvz-w-14 cvz-h-14 cvz-rounded-full cvz-shadow-lg cvz-transition-all cvz-duration-300
          ${t.isOpen?"cvz-rotate-90":"cvz-hover:cvz-scale-105"}
        `,style:{backgroundColor:v.backgroundColor},onMouseEnter:_=>{!t.isOpen&&e.style?.buttonColor?.hover&&(_.currentTarget.style.backgroundColor=e.style.buttonColor.hover);},onMouseLeave:_=>{t.isOpen||(_.currentTarget.style.backgroundColor=v.backgroundColor);},children:b("div",{className:"cvz-text-white",children:t.isOpen?b(Rt,{custom:e.icons?.close,fallback:b(mc,{}),className:"cvz-w-6 cvz-h-6"}):b(Rt,{custom:e.icons?.launcher,fallback:b(fc,{}),className:"cvz-w-6 cvz-h-6"})})})]})};async function*oh(e){let t=new TextDecoder,n="",r=0;try{for(;;){let{done:i,value:a}=await e.read();if(i){if(n.trim()){let l=ah(n);for(let s of l)r+=1,yield s;}break}n+=t.decode(a,{stream:!0});let o=n.split(`
`);n=o.pop()||"";for(let l of o)if(l.startsWith("data: ")){let s=l.slice(6).trim();if(s)try{let c=JSON.parse(s);r+=1,yield c;}catch(c){console.error("Failed to parse SSE data:",s,c);}}}}finally{e.releaseLock(),console.log(`parseSSEStream: yielded ${r} events`);}}function ah(e){let t=[],n=e.split(`
`);for(let r of n)if(r.startsWith("data: ")){let i=r.slice(6).trim();if(i)try{t.push(JSON.parse(i));}catch(a){console.error("Failed to parse SSE data:",i,a);}}return t}async function*hc(e){let{baseUrl:t,message:n,sessionId:r,persona:i,authToken:a,authType:o,maxTokens:l,clientId:s,extraContext:c,abortSignal:u}=e,p={"Content-Type":"application/json",Accept:"text/event-stream"};s&&(p["X-Client-Id"]=s),o==="apiKey"?p["X-API-Key"]=a:p.Authorization=`Bearer ${a}`;let f={message:n};!r&&o==="apiKey"&&i&&(f.persona=typeof i=="string"?{alias:i}:i),r&&(f.session=r),l&&(f.max_tokens=l),c&&Object.assign(f,c);let m;r?m="/api/chat/continuation/stream":m="/api/chat/completion/stream";let d=await fetch(`${t}${m}`,{method:"POST",headers:p,body:JSON.stringify(f),signal:u});if(!d.ok){let x=`HTTP ${d.status}: ${d.statusText}`;try{console.error(`error from completion: ${d.status} : ${d.statusText}`),x=(await d.json()).message||x;}catch{}yield {type:"error",message:`${d.status} ${x}`};return}if(!d.body){yield {type:"error",message:"No response body received"};return}let v=d.body.getReader();yield*oh(v);}var po="cvz_client_id",Nt="cvz_client_id_v2",mn="cvz_client_id_captcha_gated",vc="cvz_client_id_last_forced_reissue",yc="issue_client_id";var lh=["invalid client_id","client_id does not belong to this account"];function sh(e){return typeof e=="object"&&e!==null&&"provider"in e&&"site_key"in e}function Ot(e){try{return localStorage.getItem(e)}catch{return null}}function Ft(e,t){try{localStorage.setItem(e,t);}catch{}}function nt(e,t){return `${e}:${t}`}function Dt(e){try{localStorage.removeItem(e);}catch{}}function ch(e){return Ot(nt(mn,e))==="1"}function uh(e,t){Ft(nt(mn,e),t?"1":"0");}function ph(e){let t=Ot(Nt);if(!t)return null;Ft(nt(Nt,e),t);let n=Ot(mn);return n!==null&&Ft(nt(mn,e),n),Dt(Nt),Dt(mn),Dt(vc),t}function bc(e){let t=e instanceof Error?e.message:typeof e=="string"?e:"";return lh.some(n=>t.includes(n))}function fh(){let e=Ot(po);if(e)return e;let t=crypto.randomUUID();return Ft(po,t),t}var co=null;function mh(e){return co||(co=new Promise((t,n)=>{let r=document.createElement("script");r.src=`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(e)}`,r.async=true,r.onload=()=>t(),r.onerror=()=>n(new Error("failed to load reCAPTCHA script")),document.head.appendChild(r);})),co}async function dh(e){return await mh(e),new Promise((t,n)=>{if(!window.grecaptcha){n(new Error("grecaptcha unavailable after script load"));return}window.grecaptcha.ready(()=>{window.grecaptcha.execute(e,{action:yc}).then(t,n);});})}var uo=null;function hh(){return uo||(uo=new Promise((e,t)=>{let n=document.createElement("script");n.src="https://challenges.cloudflare.com/turnstile/v0/api.js",n.async=true,n.onload=()=>e(),n.onerror=()=>t(new Error("failed to load Turnstile script")),document.head.appendChild(n);})),uo}async function gh(e,t){return await hh(),new Promise((n,r)=>{if(!window.turnstile){r(new Error("turnstile unavailable after script load"));return}let i=t?.getContainer?.()??null,a=i??document.createElement("div"),o=!i;o?(a.style.position="fixed",a.style.top="-9999px",a.style.left="-9999px",document.body.appendChild(a)):a.replaceChildren();let l,s=()=>{t?.onPending?.(false),l&&window.turnstile?.remove(l),o&&a.remove();};t?.onPending?.(true),l=window.turnstile.render(a,{sitekey:e,action:yc,callback:c=>{n(c),s();},"error-callback":c=>{r(c instanceof Error?c:new Error("Turnstile challenge failed")),s();}});})}function vh(e,t,n){return e==="recaptcha_v3"?dh(t):gh(t,n)}function gc(e,t,n){return fetch(`${e}/api/chat/client_id`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({widget_public_id:t,...n?{recaptcha_token:n}:{}})})}async function fo(e,t,n){if(!t)return fh();let r=Ot(nt(Nt,t))??ph(t);if(r)return r;try{let i=await gc(e,t),a=!1;if(i.status===400){let l=await i.json();if(sh(l)){a=!0;let s=await vh(l.provider,l.site_key,n);i=await gc(e,t,s);}else return console.warn("cvzWidget: client_id issuance failed (400)"),null}if(!i.ok)return console.warn(`cvzWidget: client_id issuance failed (${i.status})`),null;uh(t,a);let o=await i.json();return Ft(nt(Nt,t),o.client_id),Dt(po),o.client_id}catch(i){return console.warn("cvzWidget: client_id issuance failed",i),null}}async function xc(e,t,n){if(!t)return null;let r=nt(Nt,t),i=nt(vc,t);if(!ch(t)){let a=Number(Ot(i)??"0");if(Date.now()-a<36e5)return Dt(r),null}return Ft(i,String(Date.now())),Dt(r),fo(e,t,n)}var yh="cvz_chat_history";function bh(e){let t=new TextEncoder().encode(e),n="";return t.forEach(r=>{n+=String.fromCharCode(r);}),btoa(n)}function xh(e){let t=atob(e),n=Uint8Array.from(t,r=>r.charCodeAt(0));return new TextDecoder().decode(n)}function mo(e=yh){async function t(r,i){try{localStorage.setItem(e,bh(JSON.stringify({sessionId:r,messages:i})));}catch{}}async function n(){let r={sessionId:"",messages:[]};try{let i=localStorage.getItem(e);if(!i)return r;let a;try{a=JSON.parse(xh(i));}catch{a=JSON.parse(i);}return {sessionId:a.sessionId||"",messages:a.messages||[]}}catch{return r}}return {save:t,load:n}}var Oe={rate_limited:"You've reached the usage limit for this assistant. Please try again later.",mic_denied:"Microphone access was blocked. Allow the microphone for this site to talk.",no_mic:"No microphone was found.",unavailable:"Voice is not available right now. Please try again in a moment.",connection_lost:"The voice connection was lost.",mic_muted:"Your microphone was muted by your device."},Ke=class extends Error{constructor(n,r,i){super(i??r);this.kind=n;this.userMessage=r;this.name="VoiceStartError";}kind;userMessage};async function wh(e){let t=(await e.text().catch(()=>"")).trim();if(!t||t.startsWith("<"))return "";try{let n=JSON.parse(t);if(typeof n=="string")return n.trim();if(n&&typeof n=="object"){let{message:r,error:i}=n;return (typeof r=="string"?r:typeof i=="string"?i:"").trim()}return ""}catch{return t}}async function ur(e,t){let n=await wh(e),r=`${t} rejected (${e.status})${n?`: ${n}`:""}`;return e.status===429?new Ke("rate_limited",n.slice(0,500)||Oe.rate_limited,r):new Ke("unavailable",Oe.unavailable,r)}function kc(e){let t=e?.name,n=`microphone: ${e instanceof Error?`${e.name}: ${e.message}`:String(e)}`;return t==="NotAllowedError"||t==="SecurityError"?new Ke("mic_denied",Oe.mic_denied,n):t==="NotFoundError"||t==="OverconstrainedError"?new Ke("no_mic",Oe.no_mic,n):new Ke("unavailable",Oe.unavailable,n)}var kh=["rate_limited","mic_denied","no_mic","unavailable"];function _h(e){if(e instanceof Ke)return  true;if(!e||typeof e!="object")return  false;let t=e;return t.name==="VoiceStartError"&&typeof t.kind=="string"&&kh.includes(t.kind)&&typeof t.userMessage=="string"}function _c(e){return _h(e)?e:new Ke("unavailable",Oe.unavailable,e instanceof Error?e.message:String(e))}var Ut="https://chat.converzen.de",zc="Hi, how can I help you ?",zh=5;function Sc(e){return typeof e=="string"&&/^https?:\/\//i.test(e.trim())}function ho(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Cc(e){if(!Array.isArray(e))return [];let t=[];for(let n of e){if(t.length>=zh)break;if(!n||typeof n!="object")continue;let r=n,i=ho(r.title);!i||!Sc(r.url)||t.push({title:i,url:r.url.trim(),description:ho(r.description),imageUrl:Sc(r.imageUrl)?r.imageUrl.trim():void 0,merchant:ho(r.merchant),sponsored:r.sponsored!==false});}return t}function Ec(e,t={}){let n=t.voiceSessionFactory,r=new Set,i=null,a={getContainer:()=>i,onPending:E=>u({captchaPending:E})},o={messages:[],sessionId:null,isOpen:e.autoOpen??false,isLoading:false,isStreaming:false,streamingMessage:"",thinkingMessage:"",activeToolCall:null,captchaPending:false,endUserAuth:(()=>{let E=Xo();return lt(E)?E:null})(),showAuthNudge:false,voiceStatus:"idle",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null,voiceTtsPref:null},l=null,s=false;function c(){r.forEach(E=>E());}function u(E){o={...o,...E},c();}let p={current:false},f=e.persistMessages!==false,m=mo(e.historyKey),d=e.onSaveMessages??(f?m.save:async()=>{}),v=e.onLoadMessages??(f?m.load:async()=>({sessionId:"",messages:[]})),x=null,y=null,_=null,S="",M=null,I="",w=null;function $(){if(!_){let E=e.chatUrl||Ut;_=fo(E,e.publicId,a);}return _}async function Y(E=false){if(e.apiKey)return {token:e.apiKey,type:"apiKey"};if(!e.getToken)throw new Error("Either apiKey or getToken must be provided");let O=e.getToken;if(!E){let ee=y,oe=ee?.expiresAt==null?null:ee.expiresAt<1e12?ee.expiresAt*1e3:ee.expiresAt;if(ee&&(oe==null||oe>Date.now()+5e3))return {token:ee.token,type:"bearer"}}let U=async()=>{let ee=await O(await $());return typeof ee=="string"?{token:ee,expiresAt:void 0}:ee},N;try{N=await U();}catch(ee){if(!bc(ee))throw ee;let oe=e.chatUrl||Ut;_=Promise.resolve(await xc(oe,e.publicId,a)),N=await U();}return y=N,{token:N.token,type:"bearer"}}async function q(E=false){return !E&&lt(o.endUserAuth)?{token:o.endUserAuth.token,type:"bearer"}:Y(E)}function k(){let E=e.persona;return E?typeof E=="string"?{alias:E}:E:null}async function Q(){if(!e.apiKey&&e.getToken)return (await Y()).token;if(!e.apiKey)throw new Error("Either apiKey or getToken must be provided");let E=e.chatUrl||Ut,O=await $(),U=await fetch(`${E}/api/chat/get_token`,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":e.apiKey},body:JSON.stringify({user_id:"voice-widget",media_type:"voice",client_id:O??void 0,persona:k()})});if(!U.ok)throw await ur(U,"voice token request");let N=await U.json();if(!N||typeof N.token!="string")throw new Error("voice token response missing token");return N.token}async function K(E,O){let U=s;if(s=false,!E){u({voiceStage:"idle"});return}p.current=true;let N=o.messages,ee=[...N].reverse().find(_t=>_t.role==="USER"),oe={content:E,role:"ASSISTANT",createdAt:new Date().toISOString(),...U?{interrupted:true}:{}},Le=[...N,oe],we=O||o.sessionId||"";u({messages:Le,sessionId:O||o.sessionId,voiceStage:"idle"}),setTimeout(()=>{p.current=false;},0),await d(we,Le),he(ee?.content??"",oe,we);}function P(E){switch(E.type){case "status":u({voiceStage:E.stage});break;case "input":{let O=E.text?.trim();if(!O)break;let U=[...o.messages,{content:O,role:"USER",createdAt:new Date().toISOString()}];if(u({messages:U}),d(o.sessionId||"",U),e.onUserMessage)try{e.onUserMessage({question:O,sessionId:o.sessionId});}catch(N){console.error("cvzWidget: onUserMessage failed",N);}break}case "response":K(E.text,E.session_id);break;case "interrupted":s=true;break;case "tts_state":u({voiceTts:E.enabled});break;case "duck":case "unduck":break;case "error":{s=false,j(E.message||"Voice error",{voiceStage:"idle"});break}}}function j(E,O={}){let U=[...o.messages,{content:E,role:"SYSTEM",createdAt:new Date().toISOString()}];u({...O,messages:U}),d(o.sessionId||"",U);}function W(){let E=e.extraContext?.mcp_resources;if(!Array.isArray(E))return;let O=E.filter(U=>typeof U=="string"&&U.length>0);return O.length>0?O:void 0}async function Z(E){if(n&&!(l||o.voiceStatus==="connecting"||o.voiceStatus==="connected")){u({voiceStatus:"connecting",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null}),s=false;try{let O=await Q(),U=e.chatUrl||Ut;l=await n({baseUrl:U,token:O,sessionId:o.sessionId,audioElement:E,tts:o.voiceTtsPref,mcpResources:W(),audioProcessing:e.voiceAudioProcessing,callbacks:{onStatusChange:N=>u(N==="connected"?{voiceStatus:N}:{voiceStatus:N,voiceStage:"idle"}),onEvent:P,onMicMuted:N=>{N?j(e.voiceMicMutedLabel||Oe.mic_muted,{voiceMicMuted:!0}):u({voiceMicMuted:!1});},onError:N=>{console.warn("cvzVoiceWidget: voice connection failed:",N),l?.stop(),l=null,j(Oe.connection_lost,{voiceError:Oe.connection_lost});}}});}catch(O){l=null;let U=_c(O);console.warn("cvzVoiceWidget: voice could not start:",U.message);let N={voiceStatus:"failed",voiceStage:"idle",voiceError:U.userMessage};if(U.kind==="rate_limited"&&e.endUserLicensing){u({...N,showAuthNudge:true});return}j(U.userMessage,N);}}}function R(){l&&(l.stop(),l=null),u({voiceStatus:"stopped",voiceStage:"idle",voiceMicMuted:false,voiceTts:null});}function te(E){l?.send({type:"set_tts",enabled:E})?u({voiceTtsPref:E,voiceTts:E}):u({voiceTtsPref:E});}function de(E){if(o.voiceStatus!=="connected"||!l||!l.send({type:"text_input",text:E}))return  false;if(e.onUserMessage)try{e.onUserMessage({question:E,sessionId:o.sessionId});}catch(U){console.error("cvzWidget: onUserMessage failed",U);}let O=[...o.messages,{content:E,role:"USER",createdAt:new Date().toISOString()}];return u({messages:O,voiceStage:"thinking"}),d(o.sessionId||"",O),true}async function h(E,O,U,N=0){try{let oe=await q(N>0),Le=e.chatUrl||Ut,we=o.sessionId||"",_t=hc({baseUrl:Le,sessionId:we,message:E.content,persona:e.persona,authToken:oe.token,authType:oe.type,clientId:await $()??void 0,extraContext:e.extraContext,abortSignal:U.signal}),Vt="",jt=!1,Ht=!1,rt=!1,it=0,z=350,A=async()=>{if(!it)return;let L=z-(Date.now()-it);L>0&&await new Promise(B=>setTimeout(B,L));};for await(let L of _t){if(U.signal.aborted)break;switch(L.type){case "session_created":case "session_continued":L.session_id&&L.session_id!==we&&(we=L.session_id,u({sessionId:L.session_id}));break;case "thinking":L.content&&(rt||(it=Date.now()),rt=!0,I+=L.content,w||(w=requestAnimationFrame(()=>{let B=I;I="",w=null,u({thinkingMessage:o.thinkingMessage+B});})));break;case "tool_call_started":L.name&&(await A(),rt=!0,it=Date.now(),u({activeToolCall:L.name}));break;case "token":L.content&&(rt&&(await A(),rt=!1,it=0,I="",u({thinkingMessage:"",activeToolCall:null})),S+=L.content,Vt+=L.content,M||(M=requestAnimationFrame(()=>{let B=S;S="",M=null,u({streamingMessage:o.streamingMessage+B});})));break;case "done":{if(Vt&&we){p.current=!0;let B={content:Vt,role:"ASSISTANT",createdAt:new Date().toISOString(),sources:L.sources},X=[...O,B];u({messages:X,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),I="",setTimeout(()=>{p.current=!1;},0),await d(we,X),he(E.content,B,we);}else u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),I="";x=null;return}case "error":{let B=L.code||"",X=L.message||"",ke=N===0&&lt(o.endUserAuth);if((B==="auth_failed"||X.includes("401")||X.includes("403")||X.includes("Unauthorized")||X.includes("Forbidden"))&&N<1&&(e.getToken&&!e.apiKey||ke)){y=null,ke&&Ue(),jt=!0;break}if(B==="session_expired"&&we&&N<1){u({sessionId:null}),Ht=!0;break}if(B==="rate_limited"&&e.endUserLicensing){u({showAuthNudge:!0,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),I="",x=null;return}let Ve={content:X||"An error occurred",role:"SYSTEM",createdAt:new Date().toISOString()},Ce=[...O,Ve];u({messages:Ce,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),I="",await d(we||"",Ce),x=null;return}}}if((jt||Ht)&&N<1)return h(E,O,U,N+1);!U.signal.aborted&&!jt&&!Ht&&(u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),I="",x=null);}catch(oe){let Le=N===0&&lt(o.endUserAuth);if(oe instanceof Error&&(oe.message.includes("401")||oe.message.includes("403"))&&N<1&&(e.getToken&&!e.apiKey||Le))return y=null,Le&&Ue(),h(E,O,U,N+1);throw oe}}function ce(E,O){if(O.length===0)return;let U=o.messages.indexOf(E);if(U===-1)return;let N=o.messages.slice();N[U]={...E,cards:O},u({messages:N}),d(o.sessionId||"",N).catch(ee=>console.error("cvzWidget: failed to save cards",ee));}function he(E,O,U){let N=e.onAssistantMessage;N&&Promise.resolve().then(()=>N({question:E,answer:O.content,sessionId:U})).then(ee=>ce(O,Cc(ee))).catch(ee=>console.error("cvzWidget: onAssistantMessage failed",ee));}function g(E){let O=[...o.messages].reverse().find(U=>U.role==="ASSISTANT");O&&ce(O,Cc(E));}async function me(E){if(!E.trim()||o.isStreaming||de(E.trim()))return;x&&x.abort();let O={content:E.trim(),role:"USER",createdAt:new Date().toISOString()};if(e.onUserMessage)try{e.onUserMessage({question:O.content,sessionId:o.sessionId});}catch(N){console.error("cvzWidget: onUserMessage failed",N);}let U=[...o.messages,O];u({messages:U,isLoading:true,isStreaming:true,streamingMessage:"",thinkingMessage:"",activeToolCall:null}),I="";try{let N=new AbortController;x=N,await h(O,U,N);}catch(N){if(N instanceof Error&&N.name==="AbortError"){u({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),I="",x=null;return}let ee={content:`Error: ${N instanceof Error?N.message:"Failed to send message"}`,role:"SYSTEM",createdAt:new Date().toISOString()},oe=[...U,ee];u({messages:oe,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),I="",await d(o.sessionId||"",oe),x=null;}}async function Fe(){x&&(x.abort(),x=null),u({messages:[{content:e.initialGreeting||zc,role:"SYSTEM",createdAt:new Date().toISOString()}],streamingMessage:"",thinkingMessage:"",activeToolCall:null,sessionId:null,isStreaming:false,isLoading:false}),I="",await d("",[]);}function Bt(){u({isOpen:true}),$();}function kt(){u({isOpen:false});}function ue(E){Jo(E),u({endUserAuth:E,showAuthNudge:false});}function Ue(){Qo(),u({endUserAuth:null});}function Te(E){i=E;}if((async()=>{try{let E=await v(),O=[],U=null;E&&typeof E=="object"&&"messages"in E&&"sessionId"in E?(O=E.messages||[],U=E.sessionId||null):Array.isArray(E)&&(O=E),O.length===0&&(O=[{content:e.initialGreeting||zc,role:"SYSTEM",createdAt:new Date().toISOString()}]),u({sessionId:U,messages:O});}catch(E){console.error("Failed to load messages:",E);}})(),e.endUserLicensing){let E=ta();if(E){let O=e.chatUrl||Ut;Cn(O,E.pendingId).finally(()=>{na();});}}function Be(){l&&(l.stop(),l=null),x&&(x.abort(),x=null),M&&(cancelAnimationFrame(M),M=null),w&&(cancelAnimationFrame(w),w=null);}return {getState:()=>o,subscribe(E){return r.add(E),()=>r.delete(E)},sendMessage:me,open:Bt,close:kt,clearHistory:Fe,authenticateEndUser:ue,deauthenticateEndUser:Ue,getTenantAuthToken:Y,setCaptchaContainer:Te,addCards:g,startVoice:Z,stopVoice:R,setVoiceTts:te,isFinalizingRef:p,dispose:Be}}function Sh(e){let t=e.getSettings?.()??{},n=r=>r===void 0?void 0:!!r;return {echo_cancellation:n(t.echoCancellation),noise_suppression:n(t.noiseSuppression),auto_gain_control:n(t.autoGainControl)}}function Ac({track:e,report:t,onMicMuted:n,log:r}){let i=Date.now(),a=new AbortController,{signal:o}=a,l=false,s=null,c=false,u,p=false,f=(x,y)=>{r(`client event: ${x}`),t({type:"client_event",event:x,call_ms:Date.now()-i,...y?{mic:y}:{}});},m=async()=>{if(!(l||c||s||document.visibilityState!=="visible")){if(!navigator.wakeLock){f("wake_lock_failed");return}c=true;try{let x=await navigator.wakeLock.request("screen");if(l){x.release().catch(()=>{});return}s=x,f("wake_lock_on"),x.addEventListener("release",()=>{s===x&&(s=null),l||f("wake_lock_off");});}catch(x){r(`wake lock refused: ${String(x)}`),l||f("wake_lock_failed");}finally{c=false;}}},d=()=>{p||u!==void 0||(u=setTimeout(()=>{u=void 0,p=true,n?.(true);},1500));},v=()=>{clearTimeout(u),u=void 0,p&&(p=false,n?.(false));};return e&&(f("mic_settings",Sh(e)),e.addEventListener("mute",()=>{f("mic_muted"),d();},{signal:o}),e.addEventListener("unmute",()=>{f("mic_unmuted"),v();},{signal:o}),e.addEventListener("ended",()=>{f("mic_ended"),d();},{signal:o}),e.muted&&(f("mic_muted"),d())),document.addEventListener("visibilitychange",()=>{let x=document.visibilityState==="visible";f(x?"page_visible":"page_hidden"),x&&m();},{signal:o}),m(),()=>{if(l)return;l=true,a.abort(),clearTimeout(u);let x=s;s=null,x?.release().catch(()=>{});}}function Ch(e){let t=Object.entries({echoCancellation:e?.echoCancellation,noiseSuppression:e?.noiseSuppression,autoGainControl:e?.autoGainControl}).filter(([,n])=>typeof n=="boolean");return t.length>0?Object.fromEntries(t):true}var Eh=20;async function Tc(e){let{baseUrl:t,token:n,sessionId:r,audioElement:i,tts:a,mcpResources:o,audioProcessing:l,callbacks:s}=e,c=w=>s.onLog?.(w),u;try{u=await navigator.mediaDevices.getUserMedia({audio:Ch(l)});}catch(w){throw kc(w)}let p=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]}),f=false,m,d=()=>{if(!f){f=true,m?.();try{p.close();}catch{}if(u.getTracks().forEach(w=>{try{w.stop();}catch{}}),i)try{i.srcObject=null;}catch{}}};p.oniceconnectionstatechange=()=>{let w=p.iceConnectionState;c(`ICE: ${w}`),w==="connected"||w==="completed"?s.onStatusChange("connected"):(w==="failed"||w==="disconnected")&&(s.onStatusChange("failed"),s.onError(`ICE ${w}`));},p.ontrack=w=>{c("remote audio track received"),i&&(i.srcObject=w.streams[0]);},u.getAudioTracks().forEach(w=>p.addTrack(w,u));let v=p.createDataChannel("events"),x=[];v.onopen=()=>{c("events data channel open"),x.splice(0).forEach(w=>I(w));},v.onclose=()=>c("events data channel closed"),v.onmessage=w=>{if(typeof w.data=="string")try{s.onEvent(JSON.parse(w.data));}catch($){c(`bad data-channel message: ${String($)}`);}};let y=await p.createOffer();await p.setLocalDescription(y);let _=(r??"").trim()||null,S=await fetch(`${t}/api/voice/webrtc/offer`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({sdp:y.sdp,session_id:_,...typeof a=="boolean"?{tts:a}:{},...o&&o.length>0?{mcp_resources:o}:{}})});if(!S.ok)throw d(),await ur(S,"voice offer");let M=await S.json();await p.setRemoteDescription({type:"answer",sdp:M.sdp}),c("remote description set - ICE checks starting");function I(w){if(f||v.readyState!=="open")return  false;try{return v.send(JSON.stringify(w)),!0}catch($){return c(`data-channel send failed: ${String($)}`),false}}return f||(m=Ac({track:u.getAudioTracks()[0],report:w=>{!I(w)&&v.readyState==="connecting"&&x.length<Eh&&x.push(w);},onMicMuted:s.onMicMuted,log:c})),{stop:d,send:I}}var pr=null;function Ic(){return pr}function Pc(e){let t=zn(()=>Ec(e,{voiceSessionFactory:Tc}),[e]),n=Ya(t.subscribe,t.getState);return Se(()=>(pr=t,()=>{pr===t&&(pr=null),t.dispose();}),[t]),{...n,sendMessage:t.sendMessage,open:t.open,close:t.close,clearHistory:t.clearHistory,authenticateEndUser:t.authenticateEndUser,deauthenticateEndUser:t.deauthenticateEndUser,getTenantAuthToken:t.getTenantAuthToken,setCaptchaContainer:t.setCaptchaContainer,addCards:t.addCards,startVoice:t.startVoice,stopVoice:t.stopVoice,setVoiceTts:t.setVoiceTts,isFinalizingRef:t.isFinalizingRef,dispose:t.dispose}}var Ah=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"})}),Th=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"})}),Lc=({active:e,connecting:t,onClick:n,label:r,darkMode:i})=>b("button",{type:"button",onClick:n,title:r||(e?"Stop voice":"Talk"),"aria-label":r||(e?"Stop voice":"Talk"),className:`cvz-flex cvz-items-center cvz-justify-center cvz-w-11 cvz-h-11 cvz-rounded-full cvz-shrink-0 cvz-transition-colors cvz-shadow-sm ${e?"cvz-bg-red-600 cvz-text-white hover:cvz-bg-red-700":i?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200"} ${t?"cvz-animate-pulse":""}`,children:e?b(Th,{}):b(Ah,{})}),Ih=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"})}),Ph=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"})}),Mc=({enabled:e,onToggle:t,disabled:n,muteLabel:r,unmuteLabel:i,darkMode:a})=>{let o=e?r||"Mute spoken replies":i||"Speak replies";return b("button",{type:"button",onClick:t,disabled:n,title:o,"aria-label":o,"aria-pressed":!e,className:`cvz-flex cvz-items-center cvz-justify-center cvz-w-11 cvz-h-11 cvz-rounded-full cvz-shrink-0 cvz-transition-colors cvz-shadow-sm disabled:cvz-opacity-50 ${e?a?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200":a?"cvz-bg-amber-500/20 cvz-text-amber-300 hover:cvz-bg-amber-500/30":"cvz-bg-amber-100 cvz-text-amber-700 hover:cvz-bg-amber-200"}`,children:e?b(Ih,{}):b(Ph,{})})},Lh={idle:"",listening:"Listening",transcribing:"Transcribing",thinking:"Thinking",speaking:"Speaking"},Rc=({status:e,stage:t,darkMode:n,error:r,micMuted:i})=>{let a;if(e==="connecting")a="Connecting";else if(e==="failed")a="Voice error";else if(e==="connected"&&i)a="Mic muted";else if(e==="connected")a=Lh[t]||"Connected";else return null;return b("span",{title:e==="failed"&&r?r:void 0,className:`cvz-rounded-full cvz-px-2.5 cvz-py-1 cvz-text-[11px] cvz-font-medium cvz-whitespace-nowrap ${e==="failed"?"cvz-bg-red-500/20 cvz-text-red-100":n?"cvz-bg-white/10 cvz-text-gray-100":"cvz-bg-white/20 cvz-text-white"}`,children:a})};var Mh=({config:e})=>{let t=Pc(e),n=at(null),r=t.voiceStatus==="connecting"||t.voiceStatus==="connected",i=t.voiceStatus==="connected"&&t.voiceTts!==null?t.voiceTts:t.voiceTtsPref??true,a=()=>{r?t.stopVoice():t.startVoice(n.current);},o=at(false);return Se(()=>{e.voiceAutoStart&&(t.isOpen&&!o.current&&t.voiceStatus==="idle"&&(o.current=true,t.startVoice(n.current)),t.isOpen||(o.current=false));},[t.isOpen,e.voiceAutoStart]),b(dc,{config:e,core:t,headerAccessory:b(Rc,{status:t.voiceStatus,stage:t.voiceStage,darkMode:e.darkMode,error:t.voiceError,micMuted:t.voiceMicMuted}),inputAccessory:b(be,{children:[b(Lc,{active:r,connecting:t.voiceStatus==="connecting",onClick:a,label:e.voiceButtonLabel,darkMode:e.darkMode}),b(Mc,{enabled:i,onToggle:()=>t.setVoiceTts(!i),disabled:t.voiceStatus==="connecting",muteLabel:e.voiceMuteLabel,unmuteLabel:e.voiceUnmuteLabel,darkMode:e.darkMode})]}),footer:b("audio",{ref:n,autoPlay:true,style:{display:"none"}})})},Nc=Mh;var Rh="cvz-voice-widget-host",go=class{hostElement=null;root=null;buildId="af70690-2026-12-25T14:50:04.348Z";init(t){if(this.hostElement){console.warn("cvzVoiceWidget is already initialized.");return}console.log("init: Initializing cvzVoiceWidget...",this.buildId),{hostElement:this.hostElement,root:this.root}=No(t,Nc,Rh);}addCards(t){let n=Ic();if(!n){console.warn("addCards: cvzVoiceWidget is not initialized.");return}n.addCards(t);}hide(){if(!this.hostElement){console.warn("hide: cvzVoiceWidget is not initialized.");return}this.root&&(Xt(null,this.root),this.root=null),this.hostElement&&(this.hostElement.remove(),this.hostElement=null);}},Dc=new go;typeof window<"u"&&(window.cvzVoiceWidget=Dc);var BS=Dc;
return BS;})();