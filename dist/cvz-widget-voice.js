(function(){'use strict';var iu=Object.create;var Sr=Object.defineProperty;var ou=Object.getOwnPropertyDescriptor;var au=Object.getOwnPropertyNames;var su=Object.getPrototypeOf,lu=Object.prototype.hasOwnProperty;var Yt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},Lo=(e,t)=>{for(var n in t)Sr(e,n,{get:t[n],enumerable:true});},cu=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of au(t))!lu.call(e,i)&&i!==n&&Sr(e,i,{get:()=>t[i],enumerable:!(r=ou(t,i))||r.enumerable});return e};var Mo=(e,t,n)=>(n=e!=null?iu(su(e)):{},cu(Sr(n,"default",{value:e,enumerable:true}),e));var Na=Yt((jv,Ma)=>{"use strict";var Ia=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,Uu=/\n/g,Bu=/^\s*/,Vu=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,Hu=/^:\s*/,ju=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,$u=/^[;\s]*/,Wu=/^\s+|\s+$/g,qu=`
`,Ta="/",Pa="*",mt="",Ku="comment",Yu="declaration";function Gu(e,t){if(typeof e!="string")throw new TypeError("First argument must be a string");if(!e)return [];t=t||{};var n=1,r=1;function i(m){var y=m.match(Uu);y&&(n+=y.length);var k=m.lastIndexOf(qu);r=~k?m.length-k:r+m.length;}function o(){var m={line:n,column:r};return function(y){return y.position=new a(m),c(),y}}function a(m){this.start=m,this.end={line:n,column:r},this.source=t.source;}a.prototype.content=e;function s(m){var y=new Error(t.source+":"+n+":"+r+": "+m);if(y.reason=m,y.filename=t.source,y.line=n,y.column=r,y.source=e,!t.silent)throw y}function l(m){var y=m.exec(e);if(y){var k=y[0];return i(k),e=e.slice(k.length),y}}function c(){l(Bu);}function u(m){var y;for(m=m||[];y=p();)y!==!1&&m.push(y);return m}function p(){var m=o();if(!(Ta!=e.charAt(0)||Pa!=e.charAt(1))){for(var y=2;mt!=e.charAt(y)&&(Pa!=e.charAt(y)||Ta!=e.charAt(y+1));)++y;if(y+=2,mt===e.charAt(y-1))return s("End of comment missing");var k=e.slice(2,y-2);return r+=2,i(k),e=e.slice(y),r+=2,m({type:Ku,comment:k})}}function f(){var m=o(),y=l(Vu);if(y){if(p(),!l(Hu))return s("property missing ':'");var k=l(ju),b=m({type:Yu,property:La(y[0].replace(Ia,mt)),value:k?La(k[0].replace(Ia,mt)):mt});return l($u),b}}function d(){var m=[];u(m);for(var y;y=f();)y!==!1&&(m.push(y),u(m));return m}return c(),d()}function La(e){return e?e.replace(Wu,mt):mt}Ma.exports=Gu;});var Ra=Yt(rn=>{"use strict";var Xu=rn&&rn.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(rn,"__esModule",{value:!0});rn.default=Qu;var Ju=Xu(Na());function Qu(e,t){let n=null;if(!e||typeof e!="string")return n;let r=(0,Ju.default)(e),i=typeof t=="function";return r.forEach(o=>{if(o.type!=="declaration")return;let{property:a,value:s}=o;i?t(a,s,o):s&&(n=n||{},n[a]=s);}),n}});var Oa=Yt(Bn=>{"use strict";Object.defineProperty(Bn,"__esModule",{value:!0});Bn.camelCase=void 0;var Zu=/^--[a-zA-Z0-9_-]+$/,ep=/-([a-z])/g,tp=/^[^-]+$/,np=/^-(webkit|moz|ms|o|khtml)-/,rp=/^-(ms)-/,ip=function(e){return !e||tp.test(e)||Zu.test(e)},op=function(e,t){return t.toUpperCase()},Da=function(e,t){return "".concat(t,"-")},ap=function(e,t){return t===void 0&&(t={}),ip(e)?e:(e=e.toLowerCase(),t.reactCompat?e=e.replace(rp,Da):e=e.replace(np,Da),e.replace(ep,op))};Bn.camelCase=ap;});var Ua=Yt((Xr,Fa)=>{"use strict";var sp=Xr&&Xr.__importDefault||function(e){return e&&e.__esModule?e:{default:e}},lp=sp(Ra()),cp=Oa();function Gr(e,t){var n={};return !e||typeof e!="string"||(0,lp.default)(e,function(r,i){r&&i&&(n[(0,cp.camelCase)(r,t)]=i);}),n}Gr.default=Gr;Fa.exports=Gr;});var zl=Yt((Lk,_l)=>{"use strict";var pr=Object.prototype.hasOwnProperty,kl=Object.prototype.toString,gl=Object.defineProperty,vl=Object.getOwnPropertyDescriptor,yl=function(t){return typeof Array.isArray=="function"?Array.isArray(t):kl.call(t)==="[object Array]"},bl=function(t){if(!t||kl.call(t)!=="[object Object]")return !1;var n=pr.call(t,"constructor"),r=t.constructor&&t.constructor.prototype&&pr.call(t.constructor.prototype,"isPrototypeOf");if(t.constructor&&!n&&!r)return !1;var i;for(i in t);return typeof i>"u"||pr.call(t,i)},xl=function(t,n){gl&&n.name==="__proto__"?gl(t,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):t[n.name]=n.newValue;},wl=function(t,n){if(n==="__proto__")if(pr.call(t,n)){if(vl)return vl(t,n).value}else return;return t[n]};_l.exports=function e(){var t,n,r,i,o,a,s=arguments[0],l=1,c=arguments.length,u=!1;for(typeof s=="boolean"&&(u=s,s=arguments[1]||{},l=2),(s==null||typeof s!="object"&&typeof s!="function")&&(s={});l<c;++l)if(t=arguments[l],t!=null)for(n in t)r=wl(s,n),i=wl(t,n),s!==i&&(u&&i&&(bl(i)||(o=yl(i)))?(o?(o=!1,a=r&&yl(r)?r:[]):a=r&&bl(r)?r:{},xl(s,{name:n,newValue:e(u,a,i)})):typeof i<"u"&&xl(s,{name:n,newValue:i}));return s};});var Sn,j,Fo,Ze,No,Uo,Bo,Cr,xn,Gt,Vo,Ir,Er,Ar,kn={},_n=[],fu=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Xt=Array.isArray;function We(e,t){for(var n in t)e[n]=t[n];return e}function Tr(e){e&&e.parentNode&&e.parentNode.removeChild(e);}function Ue(e,t,n){var r,i,o,a={};for(o in t)o=="key"?r=t[o]:o=="ref"?i=t[o]:a[o]=t[o];if(arguments.length>2&&(a.children=arguments.length>3?Sn.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)a[o]===void 0&&(a[o]=e.defaultProps[o]);return wn(e,a,r,i,null)}function wn(e,t,n,r,i){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Fo,__i:-1,__u:0};return i==null&&j.vnode!=null&&j.vnode(o),o}function be(e){return e.children}function Me(e,t){this.props=e,this.context=t;}function pt(e,t){if(t==null)return e.__?pt(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?pt(e):null}function du(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],i=[],o=We({},t);o.__v=t.__v+1,j.vnode&&j.vnode(o),Pr(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??pt(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,qo(r,o,i),t.__e=t.__=null,o.__e!=n&&Ho(o);}}function Ho(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Ho(e)}function Ro(e){(!e.__d&&(e.__d=true)&&Ze.push(e)&&!zn.__r++||No!=j.debounceRendering)&&((No=j.debounceRendering)||Uo)(zn);}function zn(){try{for(var e,t=1;Ze.length;)Ze.length>t&&Ze.sort(Bo),e=Ze.shift(),t=Ze.length,du(e);}finally{Ze.length=zn.__r=0;}}function jo(e,t,n,r,i,o,a,s,l,c,u){var p,f,d,m,y,k,b=r&&r.__k||_n,z=t.length;for(l=mu(n,t,b,l,z),p=0;p<z;p++)(d=n.__k[p])!=null&&(f=d.__i!=-1&&b[d.__i]||kn,d.__i=p,k=Pr(e,d,f,i,o,a,s,l,c,u),m=d.__e,d.ref&&f.ref!=d.ref&&(f.ref&&Lr(f.ref,null,d),u.push(d.ref,d.__c||m,d)),y==null&&m!=null&&(y=m),4&d.__u?(l=$o(d,l,e),f.__e&&(f.__e=null)):typeof d.type=="function"&&k!==void 0?l=k:m&&(l=m.nextSibling),d.__u&=-7);return n.__e=y,l}function mu(e,t,n,r,i){var o,a,s,l,c,u=n.length,p=u,f=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=wn(null,a,null,null,null):Xt(a)?a=e.__k[o]=wn(be,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=wn(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,l=o+f,a.__=e,a.__b=e.__b+1,s=null,(c=a.__i=hu(a,n,l,p))!=-1&&(p--,(s=n[c])&&(s.__u|=2)),s==null||s.__v==null?(c==-1&&(i>u?f--:i<u&&f++),typeof a.type!="function"&&(a.__u|=4)):c!=l&&(c==l-1?f--:c==l+1?f++:(c>l?f--:f++,a.__u|=4))):e.__k[o]=null;if(p)for(o=0;o<u;o++)(s=n[o])!=null&&(2&s.__u)==0&&(s.__e==r&&(r=pt(s)),Yo(s,s));return r}function $o(e,t,n){var r,i;if(typeof e.type=="function"){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=$o(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=pt(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Jt(e,t){return t=t||[],e==null||typeof e=="boolean"||(Xt(e)?e.some(function(n){Jt(n,t);}):t.push(e)),t}function hu(e,t,n,r){var i,o,a,s=e.key,l=e.type,c=t[n],u=c!=null&&(2&c.__u)==0;if(c===null&&s==null||u&&s==c.key&&l==c.type)return n;if(r>(u?1:0)){for(i=n-1,o=n+1;i>=0||o<t.length;)if((c=t[a=i>=0?i--:o++])!=null&&(2&c.__u)==0&&s==c.key&&l==c.type)return a}return  -1}function Do(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||fu.test(t)?n:n+"px";}function bn(e,t,n,r,i){var o,a;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else {if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Do(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||Do(e.style,t,n[t]);}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Vo,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[Gt]=r[Gt]:(n[Gt]=Ir,e.addEventListener(t,o?Ar:Er,o)):e.removeEventListener(t,o?Ar:Er,o);else {if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===false&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n));}}function Oo(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[xn]==null)t[xn]=Ir++;else if(t[xn]<n[Gt])return;return n(j.event?j.event(t):t)}}}function Pr(e,t,n,r,i,o,a,s,l,c){var u,p,f,d,m,y,k,b,z,S,N,D,_,M,V,W,w=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(l=!!(32&n.__u),o=[s=t.__e=n.__e]),(u=j.__b)&&u(t);e:if(typeof w=="function"){p=a.length;try{if(z=t.props,S=w.prototype&&w.prototype.render,N=(u=w.contextType)&&r[u.__c],D=u?N?N.props.value:u.__:r,n.__c?b=(f=t.__c=n.__c).__=f.__E:(S?t.__c=f=new w(z,D):(t.__c=f=new Me(z,D),f.constructor=w,f.render=vu),N&&N.sub(f),f.state||(f.state={}),f.__n=r,d=f.__d=!0,f.__h=[],f._sb=[]),S&&f.__s==null&&(f.__s=f.state),S&&w.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=We({},f.__s)),We(f.__s,w.getDerivedStateFromProps(z,f.__s))),m=f.props,y=f.state,f.__v=t,d)S&&w.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),S&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else {if(S&&w.getDerivedStateFromProps==null&&z!==m&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(z,D),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(z,f.__s,D)===!1){t.__v!=n.__v&&(f.props=z,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(J){J&&(J.__=t);}),_n.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&a.push(f),s=pt(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(z,f.__s,D),S&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(m,y,k);});}if(f.context=D,f.props=z,f.__P=e,f.__e=!1,_=j.__r,M=0,S)f.state=f.__s,f.__d=!1,_&&_(t),u=f.render(f.props,f.state,f.context),_n.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,_&&_(t),u=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++M<25);f.state=f.__s,f.getChildContext!=null&&(r=We(We({},r),f.getChildContext())),S&&!d&&f.getSnapshotBeforeUpdate!=null&&(k=f.getSnapshotBeforeUpdate(m,y)),V=u!=null&&u.type===be&&u.key==null?Ko(u.props.children):u,s=jo(e,Xt(V)?V:[V],t,n,r,i,o,a,s,l,c),f.base=t.__e,t.__u&=-161,f.__h.length&&a.push(f),b&&(f.__E=f.__=null);}catch(J){if(a.length=p,t.__v=null,l||o!=null){if(J.then){for(t.__u|=l?160:128;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;o!=null&&(o[o.indexOf(s)]=null),t.__e=s;}else if(o!=null)for(W=o.length;W--;)Tr(o[W]);}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),J.then||Wo(t),j.__e(J,t,n);}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):s=t.__e=gu(n.__e,t,n,r,i,o,a,l,c);return (u=j.diffed)&&u(t),128&t.__u?void 0:s}function Wo(e){e&&(e.__c&&(e.__c.__e=true),e.__k&&e.__k.some(Wo));}function qo(e,t,n){for(var r=0;r<n.length;r++)Lr(n[r],n[++r],n[++r]);j.__c&&j.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i);});}catch(o){j.__e(o,i.__v);}});}function Ko(e){return typeof e!="object"||e==null||e.__b>0?e:Xt(e)?e.map(Ko):e.constructor!==void 0?null:We({},e)}function gu(e,t,n,r,i,o,a,s,l){var c,u,p,f,d,m,y,k=n.props||kn,b=t.props,z=t.type;if(z=="svg"?i="http://www.w3.org/2000/svg":z=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(c=0;c<o.length;c++)if((d=o[c])&&"setAttribute"in d==!!z&&(z?d.localName==z:d.nodeType==3)){e=d,o[c]=null;break}}if(e==null){if(z==null)return document.createTextNode(b);e=document.createElementNS(i,z,b.is&&b),s&&(j.__m&&j.__m(t,o),s=false),o=null;}if(z==null)k===b||s&&e.data==b||(e.data=b);else {if(o=z=="textarea"&&b.defaultValue!=null?null:o&&Sn.call(e.childNodes),!s&&o!=null)for(k={},c=0;c<e.attributes.length;c++)k[(d=e.attributes[c]).name]=d.value;for(c in k)d=k[c],c=="dangerouslySetInnerHTML"?p=d:c=="children"||c in b||c=="value"&&"defaultValue"in b||c=="checked"&&"defaultChecked"in b||bn(e,c,null,d,i);for(c in b)d=b[c],c=="children"?f=d:c=="dangerouslySetInnerHTML"?u=d:c=="value"?m=d:c=="checked"?y=d:s&&typeof d!="function"||k[c]===d||bn(e,c,d,k[c],i);if(u)s||p&&(u.__html==p.__html||u.__html==e.innerHTML)||(e.innerHTML=u.__html),t.__k=[];else if(p&&(e.innerHTML=""),jo(t.type=="template"?e.content:e,Xt(f)?f:[f],t,n,r,z=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:n.__k&&pt(n,0),s,l),o!=null)for(c=o.length;c--;)Tr(o[c]);s&&z!="textarea"||(c="value",z=="progress"&&m==null?e.removeAttribute("value"):m!=null&&(m!==e[c]||z=="progress"&&!m||z=="option"&&m!=k[c])&&bn(e,c,m,k[c],i),c="checked",y!=null&&y!=e[c]&&bn(e,c,y,k[c],i));}return e}function Lr(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t));}else e.current=t;}catch(i){j.__e(i,n);}}function Yo(e,t,n){var r,i;if(j.unmount&&j.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||Lr(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount();}catch(o){j.__e(o,t);}r.base=r.__P=r.__n=null;}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&Yo(r[i],t,n||typeof e.type!="function");n||Tr(e.__e),e.__c=e.__=e.__e=void 0;}function vu(e,t,n){return this.constructor(e,n)}function Qt(e,t,n){var r,i,o,a;t==document&&(t=document.documentElement),j.__&&j.__(e,t),i=(r="undefined"=="function")?null:t.__k,o=[],a=[],Pr(t,e=(t).__k=Ue(be,null,[e]),i||kn,kn,t.namespaceURI,i?null:t.firstChild?Sn.call(t.childNodes):null,o,i?i.__e:t.firstChild,r,a),qo(o,e,a),e.props.children=null;}Sn=_n.slice,j={__e:function(e,t,n,r){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),a=i.__d),a)return i.__E=i}catch(s){e=s;}throw e}},Fo=0,Me.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=We({},this.state),typeof e=="function"&&(e=e(We({},n),this.props)),e&&We(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Ro(this));},Me.prototype.forceUpdate=function(e){this.__v&&(this.__e=true,e&&this.__h.push(e),Ro(this));},Me.prototype.render=be,Ze=[],Uo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Bo=function(e,t){return e.__v.__b-t.__v.__b},zn.__r=0,Cr=Math.random().toString(8),xn="__d"+Cr,Gt="__a"+Cr,Vo=/(PointerCapture)$|Capture$/i,Ir=0,Er=Oo(false),Ar=Oo(true);var Go=`*, ::before, ::after {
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
`;if(j){j.debounceRendering;j.debounceRendering=t=>{requestAnimationFrame(t);};}function Xo(e,t,n="cvz-widget-host"){let r=document.createElement("div");r.id=n,document.body.appendChild(r);let i=r.attachShadow({mode:"open"}),o=document.createElement("style");o.textContent=Go,i.appendChild(o);let a=document.createElement("div");return a.id="cvz-root",i.appendChild(a),Qt(Ue(t,{config:e}),a),{hostElement:r,root:a}}var Et,re,Mr,Jo,En=0,oa=[],ae=j,Qo=ae.__b,Zo=ae.__r,ea=ae.diffed,ta=ae.__c,na=ae.unmount,ra=ae.__;function An(e,t){ae.__h&&ae.__h(re,e,En||t),En=0;var n=re.__H||(re.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function he(e){return En=1,aa(la,e)}function aa(e,t,n){var r=An(Et++,2);if(r.t=e,!r.__c&&(r.__=[la(void 0,t),function(s){var l=r.__N?r.__N[0]:r.__[0],c=r.t(l,s);l!==c&&(r.__N=[c,r.__[1]],r.__c.setState({}));}],r.__c=re,!re.__f)){var i=function(s,l,c){if(!r.__c.__H)return  true;var u=false,p=r.__c.props!==s;if(r.__c.__H.__.some(function(d){if(d.__N){u=true;var m=d.__[0];d.__=d.__N,d.__N=void 0,m!==d.__[0]&&(p=true);}}),o){var f=o.call(this,s,l,c);return u?f||p:f}return !u||p};re.__f=true;var o=re.shouldComponentUpdate,a=re.componentWillUpdate;re.componentWillUpdate=function(s,l,c){if(this.__e){var u=o;o=void 0,i(s,l,c),o=u;}a&&a.call(this,s,l,c);},re.shouldComponentUpdate=i;}return r.__N||r.__}function Ee(e,t){var n=An(Et++,3);!ae.__s&&Rr(n.__H,t)&&(n.__=e,n.u=t,re.__H.__h.push(n));}function sa(e,t){var n=An(Et++,4);!ae.__s&&Rr(n.__H,t)&&(n.__=e,n.u=t,re.__h.push(n));}function et(e){return En=5,In(function(){return {current:e}},[])}function In(e,t){var n=An(Et++,7);return Rr(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function bu(){for(var e;e=oa.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Cn),t.__h.some(Nr),t.__h=[];}catch(n){t.__h=[],ae.__e(n,e.__v);}}}ae.__b=function(e){re=null,Qo&&Qo(e);},ae.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),ra&&ra(e,t);},ae.__r=function(e){Zo&&Zo(e),Et=0;var t=(re=e.__c).__H;t&&(Mr===re?(t.__h=[],re.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})):(t.__h.some(Cn),t.__h.some(Nr),t.__h=[],Et=0)),Mr=re;},ae.diffed=function(e){ea&&ea(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(oa.push(t)!==1&&Jo===ae.requestAnimationFrame||((Jo=ae.requestAnimationFrame)||xu)(bu)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0);})),Mr=re=null;},ae.__c=function(e,t){t.some(function(n){try{n.__h.some(Cn),n.__h=n.__h.filter(function(r){return !r.__||Nr(r)});}catch(r){t.some(function(i){i.__h&&(i.__h=[]);}),t=[],ae.__e(r,n.__v);}}),ta&&ta(e,t);},ae.unmount=function(e){na&&na(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{Cn(r);}catch(i){t=i;}}),n.__H=void 0,t&&ae.__e(t,n.__v));};var ia=typeof requestAnimationFrame=="function";function xu(e){var t,n=function(){clearTimeout(r),ia&&cancelAnimationFrame(t),setTimeout(e);},r=setTimeout(n,35);ia&&(t=requestAnimationFrame(n));}function Cn(e){var t=re,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),re=t;}function Nr(e){var t=re;e.__c=e.__(),re=t;}function Rr(e,t){return !e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function la(e,t){return typeof t=="function"?t(e):t}var wu="cvz_end_user_auth_v2",Or="cvz_end_user_last_email",ku="cvz_end_user_pending_checkout_v2",_u="cvz_end_user_pending_login_v1";function Pn(e){try{return localStorage.getItem(e)}catch{return null}}function Tn(e,t){try{localStorage.setItem(e,t);}catch{}}function Zt(e){try{localStorage.removeItem(e);}catch{}}function Ie(e){return e?e.expiresAt-300>Date.now()/1e3:false}function Dr(e,t){if(!e)return null;try{let n=JSON.parse(e);if(n&&t(n))return n}catch{}return null}function Ln(e){let t=JSON.stringify([e.publicId??null,e.persona??null,e.historyKey??null]),n=`${wu}:${t}`,r=`${_u}:${t}`,i=`${ku}:${t}`;return {authKey:n,loadAuth:()=>Dr(Pn(n),o=>typeof o.token=="string"&&typeof o.expiresAt=="number"&&typeof o.email=="string"),saveAuth(o){Tn(n,JSON.stringify(o)),Tn(Or,o.email);},clearAuth:()=>Zt(n),forget(){Zt(Or),Zt(n);},loadPendingLogin:()=>Dr(Pn(r),o=>typeof o.pendingId=="string"&&typeof o.email=="string"&&typeof o.startedAt=="number"&&Date.now()-o.startedAt<18e5),savePendingLogin:o=>Tn(r,JSON.stringify(o)),clearPendingLogin:()=>Zt(r),loadPendingCheckout:()=>Dr(Pn(i),o=>typeof o.pendingId=="string"&&typeof o.planId=="number"),savePendingCheckout:o=>Tn(i,JSON.stringify(o)),clearPendingCheckout:()=>Zt(i)}}function Mn(){return Pn(Or)}function Fr(e){return e.type==="apiKey"?{"X-API-Key":e.token}:{Authorization:`Bearer ${e.token}`}}async function en(e){try{let t=await e.json();if(t&&typeof t=="string")return t;if(t&&typeof t.message=="string")return t.message;if(t&&typeof t.error=="string")return t.error}catch{}return `${e.status} ${e.statusText}`}async function ca(e,t,n,r,i,o){let a=await fetch(`${e}/api/chat/end_user/start_login`,{method:"POST",headers:{"Content-Type":"application/json",...Fr(t),...t.type==="apiKey"&&o?{"X-Client-Id":o}:{}},body:JSON.stringify({email:n,persona:r??void 0,language:i})});if(!a.ok)throw new Error(await en(a));return (await a.json()).pending_id}async function ua(e,t,n,r,i,o){let a=await fetch(`${e}/api/chat/end_user/account_link`,{method:"POST",headers:{"Content-Type":"application/json",...Fr(t),...t.type==="apiKey"&&o?{"X-Client-Id":o}:{}},body:JSON.stringify({persona:r??void 0,language:i,return_url:n})});if(!a.ok)throw Object.assign(new Error(await en(a)),{status:a.status});let s=await a.json();return {url:s.url,pendingId:s.pending_id??null}}function Ur(e,t,n){return new Promise(r=>{let i=new EventSource(`${e}/api/chat/end_user/wait/${encodeURIComponent(t)}`),o=s=>{clearTimeout(a),i.close(),r(s);},a=setTimeout(()=>o({status:"timed_out"}),18e5);n?.addEventListener("abort",()=>o({status:"aborted"})),i.onmessage=s=>{try{o(JSON.parse(s.data));}catch{o({status:"error"});}},i.onerror=()=>{i.readyState===EventSource.CLOSED&&o({status:"error"});};})}async function pa(e,t){let n=await fetch(`${e}/api/chat/end_user/plans`,{headers:Fr(t)});if(!n.ok)throw new Error(await en(n));return (await n.json()).plans}async function fa(e,t){let n=await fetch(`${e}/api/chat/end_user/me`,{headers:{Authorization:`Bearer ${t}`}});if(!n.ok)throw new Error(await en(n));return await n.json()}async function da(e,t,n,r,i){let o=await fetch(`${e}/api/chat/end_user/checkout`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({plan_id:n,success_url:r,cancel_url:i})});if(!o.ok)throw new Error(await en(o));let a=await o.json();return {checkoutUrl:a.checkout_url,pendingId:a.pending_id}}var zu={signIn:"Sign in",account:"Account",limitReached:"You've reached the free limit. Sign in to use your own token budget.",balanceUsedUp:"Your token budget is used up.",emailIntro:"Enter your email and we'll send you a login link, so you can use your own token budget.",emailPlaceholder:"you@example.com",invalidEmail:"Enter a valid email address.",sendLink:"Send login link",resendWait:"Wait {seconds}s to resend",checkEmail:"Check your email",linkSent:"We sent a login link to {email}. Open it to continue - you can leave this open.",linkExpired:"That link expired before it was opened. You can send a new one below.",loginFailed:"Something went wrong confirming your login. Please try again.",signedInAs:"Signed in as {email}",loadingBalance:"Loading your balance...",tokensLeft:"{tokens} tokens left",plan:"Plan: {plan}",renews:"Renews {date}",noBalance:"You have no tokens left. The free limit applies until your budget is topped up.",buyMore:"Buy more",buy:"Buy",redirecting:"Redirecting...",perPeriod:"{price} / period",planTokens:"{tokens} tokens",accountPage:"Top up or manage",accountPageIntro:"Sign in with your email address on the account page. It opens in a new tab.",accountPageOpened:"Continue in the tab that just opened. Once you have signed in there, you can go on here.",differentEmail:"Use a different email",signOut:"Sign out",signOutHint:"Ends the conversation on this device. Your tokens stay in your account.",back:"Back",close:"Close"};function ma(e){return {...zu,...e}}function Ne(e,t){return e.replace(/\{(\w+)\}/g,(n,r)=>r in t?String(t[r]):n)}var Su=0;function v(e,t,n,r,i,o){t||(t={});var a,s,l=t;if("ref"in l)for(s in l={},t)s=="ref"?a=t[s]:l[s]=t[s];var c={type:e,props:l,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Su,__i:-1,__u:0,__source:i,__self:o};if(typeof e=="function"&&(a=e.defaultProps))for(s in a)l[s]===void 0&&(l[s]=a[s]);return j.vnode&&j.vnode(c),c}var Cu=60*1e3;function ha(e,t,n){try{return new Intl.NumberFormat(n,{style:"currency",currency:t.toUpperCase()}).format(e/100)}catch{return `${(e/100).toFixed(2)} ${t.toUpperCase()}`}}function Eu(e,t){return new Date(e*1e3).toLocaleDateString(t,{year:"numeric",month:"short",day:"numeric"})}function Nn(e){return e instanceof Error?e.message:String(e)}var ga=({open:e,onClose:t,darkMode:n,baseUrl:r,labels:i,locale:o,endUserAuth:a,login:s,onSignOut:l,openAccountPage:c,onHasTokens:u,savePendingCheckout:p,initialEmail:f})=>{let[d,m]=he("email"),[y,k]=he(""),[b,z]=he(null),[S,N]=he(0),[D,_]=he(null),[M,V]=he([]),[W,w]=he(null),[J,X]=he(Date.now()),R=a?.token;if(Ee(()=>{if(!e)return;if(z(null),!a||!R){k(f??""),m(ue=>ue==="waiting"?ue:"email");return}let O=false;k(a.email),m("status"),_(null);let te=()=>{fa(r,R).then(ue=>{O||(_(ue),ue.total_vtokens_remaining>0&&u());}).catch(ue=>!O&&z(Nn(ue)));};if(te(),c){let ue=()=>document.visibilityState==="visible"&&te();return document.addEventListener("visibilitychange",ue),()=>{O=true,document.removeEventListener("visibilitychange",ue);}}return pa(r,{token:R,type:"bearer"}).then(ue=>!O&&V(ue)).catch(()=>!O&&V([])),()=>{O=true;}},[e,R]),Ee(()=>{if(S<=Date.now())return;let O=setInterval(()=>X(Date.now()),1e3);return ()=>clearInterval(O)},[S]),!e)return null;let H=Math.max(0,Math.ceil((S-J)/1e3)),q=()=>{let O=y.trim();if(!O||!O.includes("@")){z(i.invalidEmail);return}Q(()=>s(O,()=>{X(Date.now()),N(Date.now()+Cu),m("waiting");}));},Q=async O=>{z(null);try{let te=await O();te==="verified"?m("status"):te==="timed_out"?(z(i.linkExpired),m("email")):te!=="aborted"&&te!=="opened"&&(z(i.loginFailed),m("email"));}catch(te){z(Nn(te)),m("email");}},ne=async()=>{z(null);try{await c?.(!0);}catch(O){z(Nn(O));}},xe=async O=>{if(a){z(null),w(O.id);try{let te=window.location.href,{checkoutUrl:ue,pendingId:Fe}=await da(r,a.token,O.id,te,te);p({pendingId:Fe,planId:O.id}),window.location.href=ue;}catch(te){z(Nn(te)),w(null);}}},de=n?"cvz-text-gray-100":"cvz-text-gray-800",h=n?"cvz-text-gray-400":"cvz-text-gray-500",ce=n?"cvz-bg-gray-800":"cvz-bg-white",Se=n?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100":"cvz-bg-white cvz-border-gray-300 cvz-text-gray-800",g="cvz-bg-blue-600 hover:cvz-bg-blue-700 cvz-text-white disabled:cvz-opacity-50 disabled:cvz-cursor-not-allowed";return v("div",{className:"cvz-absolute cvz-inset-0 cvz-z-20 cvz-flex cvz-flex-col",children:v("div",{className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-5 cvz-flex cvz-flex-col cvz-gap-4 ${ce}`,children:[v("div",{className:"cvz-flex cvz-justify-between cvz-items-start",children:[v("h3",{className:`cvz-font-bold cvz-text-lg ${de}`,children:i.account}),v("button",{onClick:t,className:`cvz-p-1 cvz-rounded-md ${n?"cvz-text-gray-400 hover:cvz-text-white":"cvz-text-gray-400 hover:cvz-text-gray-700"}`,title:i.close,children:"\u2715"})]}),b&&v("p",{className:"cvz-text-sm cvz-text-red-500",children:b}),d==="email"&&c&&v("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[v("p",{className:`cvz-text-sm ${h}`,children:i.accountPageIntro}),v("button",{onClick:()=>{Q(()=>c(!1,()=>m("waiting")));},className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.signIn})]}),d==="email"&&!c&&v("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[v("p",{className:`cvz-text-sm ${h}`,children:i.emailIntro}),v("input",{type:"email",value:y,onInput:O=>k(O.target.value),placeholder:i.emailPlaceholder,className:`cvz-border cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm ${Se}`,onKeyDown:O=>{O.key==="Enter"&&q();}}),v("button",{onClick:q,disabled:H>0,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:H>0?Ne(i.resendWait,{seconds:H}):i.sendLink})]}),d==="waiting"&&v("div",{className:"cvz-flex cvz-flex-col cvz-gap-2 cvz-items-center cvz-py-6 cvz-text-center",children:[c?v("p",{className:`cvz-text-sm ${de}`,children:i.accountPageOpened}):v(be,{children:[v("p",{className:`cvz-text-sm ${de}`,children:i.checkEmail}),v("p",{className:`cvz-text-xs ${h}`,children:Ne(i.linkSent,{email:y.trim()})})]}),v("button",{onClick:()=>m("email"),className:`cvz-text-xs cvz-underline ${h}`,children:i.back})]}),d==="status"&&v("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[v("p",{className:`cvz-text-sm ${de}`,children:Ne(i.signedInAs,{email:a?.email??""})}),D?v("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-text-sm cvz-flex cvz-flex-col cvz-gap-1 ${n?"cvz-border-gray-600":"cvz-border-gray-200"} ${de}`,children:[v("span",{children:Ne(i.tokensLeft,{tokens:Math.floor(D.total_vtokens_remaining).toLocaleString(o)})}),D.plan_name&&v("span",{className:h,children:Ne(i.plan,{plan:D.plan_name})}),D.current_period_end&&v("span",{className:h,children:Ne(i.renews,{date:Eu(D.current_period_end,o)})}),D.total_vtokens_remaining<=0&&v("span",{className:h,children:i.noBalance})]}):!b&&v("p",{className:`cvz-text-sm ${h}`,children:i.loadingBalance}),c&&v("button",{onClick:ne,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.accountPage}),M.length>0&&v("button",{onClick:()=>m("plans"),className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.buyMore}),v("button",{onClick:()=>{k(""),m("email"),z(null);},className:`cvz-text-xs cvz-underline cvz-self-start ${h}`,children:i.differentEmail}),v("div",{className:`cvz-flex cvz-flex-col cvz-gap-1 cvz-border-t cvz-pt-3 ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[v("button",{onClick:()=>{l(),t();},className:`cvz-rounded-lg cvz-border cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${n?"cvz-border-gray-600 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-border-gray-300 cvz-text-gray-800 hover:cvz-bg-gray-100"}`,children:i.signOut}),v("p",{className:`cvz-text-xs ${h}`,children:i.signOutHint})]})]}),d==="plans"&&v("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[M.map(O=>v("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-flex cvz-justify-between cvz-items-center ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[v("div",{children:[v("p",{className:`cvz-text-sm cvz-font-medium ${de}`,children:O.name}),v("p",{className:`cvz-text-xs ${h}`,children:[O.kind==="subscription"?Ne(i.perPeriod,{price:ha(O.price_cents,O.currency,o)}):ha(O.price_cents,O.currency,o)," \xB7 ",Ne(i.planTokens,{tokens:O.included_vtokens.toLocaleString(o)})]})]}),v("button",{onClick:()=>xe(O),disabled:W===O.id,className:`cvz-rounded-lg cvz-px-3 cvz-py-1.5 cvz-text-sm cvz-font-medium ${g}`,children:W===O.id?i.redirecting:i.buy})]},O.id)),a&&v("button",{onClick:()=>m("status"),className:`cvz-text-xs cvz-underline cvz-self-start ${h}`,children:i.back})]})]})})};var Au="calc(100vw - 2rem)",Iu="calc(100dvh - 8rem)",va=e=>{if(!e?.position)return {bottom:"1rem",right:"1rem"};if(typeof e.position=="string")switch(e.position){case "bottom-right":return {bottom:"1rem",right:"1rem"};case "bottom-left":return {bottom:"1rem",left:"1rem"};case "top-right":return {top:"1rem",right:"1rem"};case "top-left":return {top:"1rem",left:"1rem"};default:return {bottom:"1rem",right:"1rem"}}else {let t={};return e.position.bottom&&(t.bottom=e.position.bottom),e.position.top&&(t.top=e.position.top),e.position.left&&(t.left=e.position.left),e.position.right&&(t.right=e.position.right),t}},ya=e=>{let t={maxWidth:Au,maxHeight:Iu};if(!e?.dialogSize)return {width:"350px",height:"500px",...t};if(typeof e.dialogSize=="string")switch(e.dialogSize){case "small":return {width:"300px",height:"400px",...t};case "medium":return {width:"350px",height:"500px",...t};case "large":return {width:"400px",height:"600px",...t};default:return {width:"350px",height:"500px",...t}}else return {width:`${Math.max(250,e.dialogSize.width)}px`,height:`${Math.max(300,e.dialogSize.height)}px`,...t}},ba=e=>e?.frameColor||"#E5E7EB",xa=(e,t)=>{let n=e?.buttonColor;return t?{backgroundColor:n?.open||"#1F2937"}:{backgroundColor:n?.normal||"#2563EB","--hover-color":n?.hover||"#1D4ED8"}};function wa(e,t){let n={};return (e[e.length-1]===""?[...e,""]:e).join((n.padRight?" ":"")+","+(n.padLeft===false?"":" ")).trim()}var Tu=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Pu=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Lu={};function Rn(e,t){return ((Lu).jsx?Pu:Tu).test(e)}var Mu=/[ \t\n\f\r]/g;function Br(e){return typeof e=="object"?e.type==="text"?ka(e.value):false:ka(e)}function ka(e){return e.replace(Mu,"")===""}var qe=class{constructor(t,n,r){this.normal=n,this.property=t,r&&(this.space=r);}};qe.prototype.normal={};qe.prototype.property={};qe.prototype.space=void 0;function Vr(e,t){let n={},r={};for(let i of e)Object.assign(n,i.property),Object.assign(r,i.normal);return new qe(n,r,t)}function tn(e){return e.toLowerCase()}var ye=class{constructor(t,n){this.attribute=n,this.property=t;}};ye.prototype.attribute="";ye.prototype.booleanish=false;ye.prototype.boolean=false;ye.prototype.commaOrSpaceSeparated=false;ye.prototype.commaSeparated=false;ye.prototype.defined=false;ye.prototype.mustUseProperty=false;ye.prototype.number=false;ye.prototype.overloadedBoolean=false;ye.prototype.property="";ye.prototype.spaceSeparated=false;ye.prototype.space=void 0;var nn={};Lo(nn,{boolean:()=>$,booleanish:()=>ie,commaOrSpaceSeparated:()=>ze,commaSeparated:()=>Ke,number:()=>A,overloadedBoolean:()=>Dn,spaceSeparated:()=>Z});var Nu=0,$=ft(),ie=ft(),Dn=ft(),A=ft(),Z=ft(),Ke=ft(),ze=ft();function ft(){return 2**++Nu}var Hr=Object.keys(nn),dt=class extends ye{constructor(t,n,r,i){let o=-1;if(super(t,n),_a(this,"space",i),typeof r=="number")for(;++o<Hr.length;){let a=Hr[o];_a(this,Hr[o],(r&nn[a])===nn[a]);}}};dt.prototype.defined=true;function _a(e,t,n){n&&(e[t]=n);}function Te(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let o=new dt(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(o.mustUseProperty=true),t[r]=o,n[tn(r)]=r,n[tn(o.attribute)]=r;}return new qe(t,n,e.space)}var jr=Te({properties:{ariaActiveDescendant:null,ariaAtomic:ie,ariaAutoComplete:null,ariaBusy:ie,ariaChecked:ie,ariaColCount:A,ariaColIndex:A,ariaColSpan:A,ariaControls:Z,ariaCurrent:null,ariaDescribedBy:Z,ariaDetails:null,ariaDisabled:ie,ariaDropEffect:Z,ariaErrorMessage:null,ariaExpanded:ie,ariaFlowTo:Z,ariaGrabbed:ie,ariaHasPopup:null,ariaHidden:ie,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:Z,ariaLevel:A,ariaLive:null,ariaModal:ie,ariaMultiLine:ie,ariaMultiSelectable:ie,ariaOrientation:null,ariaOwns:Z,ariaPlaceholder:null,ariaPosInSet:A,ariaPressed:ie,ariaReadOnly:ie,ariaRelevant:null,ariaRequired:ie,ariaRoleDescription:Z,ariaRowCount:A,ariaRowIndex:A,ariaRowSpan:A,ariaSelected:ie,ariaSetSize:A,ariaSort:null,ariaValueMax:A,ariaValueMin:A,ariaValueNow:A,ariaValueText:null,role:null},transform(e,t){return t==="role"?t:"aria-"+t.slice(4).toLowerCase()}});function On(e,t){return t in e?e[t]:t}function Fn(e,t){return On(e,t.toLowerCase())}var za=Te({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:Ke,acceptCharset:Z,accessKey:Z,action:null,allow:null,allowFullScreen:$,allowPaymentRequest:$,allowUserMedia:$,alpha:$,alt:null,as:null,async:$,autoCapitalize:null,autoComplete:Z,autoFocus:$,autoPlay:$,blocking:Z,capture:null,charSet:null,checked:$,cite:null,className:Z,closedBy:null,colorSpace:null,cols:A,colSpan:A,command:null,commandFor:null,content:null,contentEditable:ie,controls:$,controlsList:Z,coords:A|Ke,crossOrigin:null,data:null,dateTime:null,decoding:null,default:$,defer:$,dir:null,dirName:null,disabled:$,download:Dn,draggable:ie,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:$,formTarget:null,headers:Z,height:A,hidden:Dn,high:A,href:null,hrefLang:null,htmlFor:Z,httpEquiv:Z,id:null,imageSizes:null,imageSrcSet:null,inert:$,inputMode:null,integrity:null,is:null,isMap:$,itemId:null,itemProp:Z,itemRef:Z,itemScope:$,itemType:Z,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:$,low:A,manifest:null,max:null,maxLength:A,media:null,method:null,min:null,minLength:A,multiple:$,muted:$,name:null,nonce:null,noModule:$,noValidate:$,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:$,optimum:A,pattern:null,ping:Z,placeholder:null,playsInline:$,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:$,referrerPolicy:null,rel:Z,required:$,reversed:$,rows:A,rowSpan:A,sandbox:Z,scope:null,scoped:$,seamless:$,selected:$,shadowRootClonable:$,shadowRootCustomElementRegistry:$,shadowRootDelegatesFocus:$,shadowRootMode:null,shadowRootSerializable:$,shape:null,size:A,sizes:null,slot:null,span:A,spellCheck:ie,src:null,srcDoc:null,srcLang:null,srcSet:null,start:A,step:null,style:null,tabIndex:A,target:null,title:null,translate:null,type:null,typeMustMatch:$,useMap:null,value:ie,width:A,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:Z,axis:null,background:null,bgColor:null,border:A,borderColor:null,bottomMargin:A,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:$,declare:$,event:null,face:null,frame:null,frameBorder:null,hSpace:A,leftMargin:A,link:null,longDesc:null,lowSrc:null,marginHeight:A,marginWidth:A,noResize:$,noHref:$,noShade:$,noWrap:$,object:null,profile:null,prompt:null,rev:null,rightMargin:A,rules:null,scheme:null,scrolling:ie,standby:null,summary:null,text:null,topMargin:A,valueType:null,version:null,vAlign:null,vLink:null,vSpace:A,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:$,disablePictureInPicture:$,disableRemotePlayback:$,exportParts:Ke,part:Z,prefix:null,property:null,results:A,security:null,unselectable:null},space:"html",transform:Fn});var Sa=Te({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:ze,accentHeight:A,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:A,amplitude:A,arabicForm:null,ascent:A,attributeName:null,attributeType:null,azimuth:A,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:A,by:null,calcMode:null,capHeight:A,className:Z,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:A,diffuseConstant:A,direction:null,display:null,dur:null,divisor:A,dominantBaseline:null,download:$,dx:null,dy:null,edgeMode:null,editable:null,elevation:A,enableBackground:null,end:null,event:null,exponent:A,externalResourcesRequired:null,fill:null,fillOpacity:A,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Ke,g2:Ke,glyphName:Ke,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:A,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:A,horizOriginX:A,horizOriginY:A,id:null,ideographic:A,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:A,k:A,k1:A,k2:A,k3:A,k4:A,kernelMatrix:ze,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:A,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:A,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:A,overlineThickness:A,paintOrder:null,panose1:null,path:null,pathLength:A,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:Z,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:A,pointsAtY:A,pointsAtZ:A,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:ze,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:ze,rev:ze,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:ze,requiredFeatures:ze,requiredFonts:ze,requiredFormats:ze,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:A,specularExponent:A,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:A,strikethroughThickness:A,string:null,stroke:null,strokeDashArray:ze,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:A,strokeOpacity:A,strokeWidth:null,style:null,surfaceScale:A,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:ze,tabIndex:A,tableValues:null,target:null,targetX:A,targetY:A,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:ze,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:A,underlineThickness:A,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:A,values:null,vAlphabetic:A,vMathematical:A,vectorEffect:null,vHanging:A,vIdeographic:A,version:null,vertAdvY:A,vertOriginX:A,vertOriginY:A,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:A,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:On});var $r=Te({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,t){return "xlink:"+t.slice(5).toLowerCase()}});var Wr=Te({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Fn});var qr=Te({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,t){return "xml:"+t.slice(3).toLowerCase()}});var Kr={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"};var Ru=/[A-Z]/g,Ca=/-[a-z]/g,Du=/^data[-\w.:]+$/i;function Yr(e,t){let n=tn(t),r=t,i=ye;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&Du.test(t)){if(t.charAt(4)==="-"){let o=t.slice(5).replace(Ca,Fu);r="data"+o.charAt(0).toUpperCase()+o.slice(1);}else {let o=t.slice(4);if(!Ca.test(o)){let a=o.replace(Ru,Ou);a.charAt(0)!=="-"&&(a="-"+a),t="data"+a;}}i=dt;}return new i(r,t)}function Ou(e){return "-"+e.toLowerCase()}function Fu(e){return e.charAt(1).toUpperCase()}var Ea=Vr([jr,za,$r,Wr,qr],"html"),Un=Vr([jr,Sa,$r,Wr,qr],"svg");function Aa(e){return e.join(" ").trim()}var ja=Mo(Ua());var Vn=Ba("end"),At=Ba("start");function Ba(e){return t;function t(n){let r=n&&n.position&&n.position[e]||{};if(typeof r.line=="number"&&r.line>0&&typeof r.column=="number"&&r.column>0)return {line:r.line,column:r.column,offset:typeof r.offset=="number"&&r.offset>-1?r.offset:void 0}}}function Jr(e){let t=At(e),n=Vn(e);if(t&&n)return {start:t,end:n}}function tt(e){return !e||typeof e!="object"?"":"position"in e||"type"in e?Va(e.position):"start"in e||"end"in e?Va(e):"line"in e||"column"in e?Qr(e):""}function Qr(e){return Ha(e&&e.line)+":"+Ha(e&&e.column)}function Va(e){return Qr(e&&e.start)+"-"+Qr(e&&e.end)}function Ha(e){return e&&typeof e=="number"?e:1}var se=class extends Error{constructor(t,n,r){super(),typeof n=="string"&&(r=n,n=void 0);let i="",o={},a=false;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof t=="string"?i=t:!o.cause&&t&&(a=true,i=t.message,o.cause=t),!o.ruleId&&!o.source&&typeof r=="string"){let l=r.indexOf(":");l===-1?o.ruleId=r:(o.source=r.slice(0,l),o.ruleId=r.slice(l+1));}if(!o.place&&o.ancestors&&o.ancestors){let l=o.ancestors[o.ancestors.length-1];l&&(o.place=l.position);}let s=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=s?s.column:void 0,this.fatal=void 0,this.file="",this.message=i,this.line=s?s.line:void 0,this.name=tt(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=a&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0;}};se.prototype.file="";se.prototype.name="";se.prototype.reason="";se.prototype.message="";se.prototype.stack="";se.prototype.column=void 0;se.prototype.line=void 0;se.prototype.ancestors=void 0;se.prototype.cause=void 0;se.prototype.fatal=void 0;se.prototype.place=void 0;se.prototype.ruleId=void 0;se.prototype.source=void 0;var Zr={}.hasOwnProperty,up=new Map,pp=/[A-Z]/g,fp=new Set(["table","tbody","thead","tfoot","tr"]),dp=new Set(["td","th"]),$a="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function ei(e,t){if(!t||t.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");r=wp(n,t.jsxDEV);}else {if(typeof t.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof t.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");r=xp(n,t.jsx,t.jsxs);}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||"react",evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||false,passKeys:t.passKeys!==false,passNode:t.passNode||false,schema:t.space==="svg"?Un:Ea,stylePropertyNameCase:t.stylePropertyNameCase||"dom",tableCellAlignToStyle:t.tableCellAlignToStyle!==false},o=Wa(i,e,void 0);return o&&typeof o!="string"?o:i.create(e,i.Fragment,{children:o||void 0},void 0)}function Wa(e,t,n){if(t.type==="element")return mp(e,t,n);if(t.type==="mdxFlowExpression"||t.type==="mdxTextExpression")return hp(e,t);if(t.type==="mdxJsxFlowElement"||t.type==="mdxJsxTextElement")return vp(e,t,n);if(t.type==="mdxjsEsm")return gp(e,t);if(t.type==="root")return yp(e,t,n);if(t.type==="text")return bp(e,t)}function mp(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()==="svg"&&r.space==="html"&&(i=Un,e.schema=i),e.ancestors.push(t);let o=Ka(e,t.tagName,false),a=kp(e,t),s=ni(e,t);return fp.has(t.tagName)&&(s=s.filter(function(l){return typeof l=="string"?!Br(l):true})),qa(e,a,o,t),ti(a,s),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function hp(e,t){if(t.data&&t.data.estree&&e.evaluater){let r=t.data.estree.body[0];return r.type,e.evaluater.evaluateExpression(r.expression)}on(e,t.position);}function gp(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);on(e,t.position);}function vp(e,t,n){let r=e.schema,i=r;t.name==="svg"&&r.space==="html"&&(i=Un,e.schema=i),e.ancestors.push(t);let o=t.name===null?e.Fragment:Ka(e,t.name,true),a=_p(e,t),s=ni(e,t);return qa(e,a,o,t),ti(a,s),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function yp(e,t,n){let r={};return ti(r,ni(e,t)),e.create(t,e.Fragment,r,n)}function bp(e,t){return t.value}function qa(e,t,n,r){typeof n!="string"&&n!==e.Fragment&&e.passNode&&(t.node=r);}function ti(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n);}}function xp(e,t,n){return r;function r(i,o,a,s){let c=Array.isArray(a.children)?n:t;return s?c(o,a,s):c(o,a)}}function wp(e,t){return n;function n(r,i,o,a){let s=Array.isArray(o.children),l=At(r);return t(i,o,a,s,{columnNumber:l?l.column-1:void 0,fileName:e,lineNumber:l?l.line:void 0},void 0)}}function kp(e,t){let n={},r,i;for(i in t.properties)if(i!=="children"&&Zr.call(t.properties,i)){let o=zp(e,i,t.properties[i]);if(o){let[a,s]=o;e.tableCellAlignToStyle&&a==="align"&&typeof s=="string"&&dp.has(t.tagName)?r=s:n[a]=s;}}if(r){let o=n.style||(n.style={});o[e.stylePropertyNameCase==="css"?"text-align":"textAlign"]=r;}return n}function _p(e,t){let n={};for(let r of t.attributes)if(r.type==="mdxJsxExpressionAttribute")if(r.data&&r.data.estree&&e.evaluater){let o=r.data.estree.body[0];o.type;let a=o.expression;a.type;let s=a.properties[0];s.type,Object.assign(n,e.evaluater.evaluateExpression(s.argument));}else on(e,t.position);else {let i=r.name,o;if(r.value&&typeof r.value=="object")if(r.value.data&&r.value.data.estree&&e.evaluater){let s=r.value.data.estree.body[0];s.type,o=e.evaluater.evaluateExpression(s.expression);}else on(e,t.position);else o=r.value===null?true:r.value;n[i]=o;}return n}function ni(e,t){let n=[],r=-1,i=e.passKeys?new Map:up;for(;++r<t.children.length;){let o=t.children[r],a;if(e.passKeys){let l=o.type==="element"?o.tagName:o.type==="mdxJsxFlowElement"||o.type==="mdxJsxTextElement"?o.name:void 0;if(l){let c=i.get(l)||0;a=l+"-"+c,i.set(l,c+1);}}let s=Wa(e,o,a);s!==void 0&&n.push(s);}return n}function zp(e,t,n){let r=Yr(e.schema,t);if(!(n==null||typeof n=="number"&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?wa(n):Aa(n)),r.property==="style"){let i=typeof n=="object"?n:Sp(e,String(n));return e.stylePropertyNameCase==="css"&&(i=Cp(i)),["style",i]}return [e.elementAttributeNameCase==="react"&&r.space?Kr[r.property]||r.property:r.attribute,n]}}function Sp(e,t){try{return (0,ja.default)(t,{reactCompat:!0})}catch(n){if(e.ignoreInvalidStyle)return {};let r=n,i=new se("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:r,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw i.file=e.filePath||void 0,i.url=$a+"#cannot-parse-style-attribute",i}}function Ka(e,t,n){let r;if(!n)r={type:"Literal",value:t};else if(t.includes(".")){let i=t.split("."),o=-1,a;for(;++o<i.length;){let s=Rn(i[o])?{type:"Identifier",name:i[o]}:{type:"Literal",value:i[o]};a=a?{type:"MemberExpression",object:a,property:s,computed:!!(o&&s.type==="Literal"),optional:false}:s;}r=a;}else r=Rn(t)&&!/^[a-z]/.test(t)?{type:"Identifier",name:t}:{type:"Literal",value:t};if(r.type==="Literal"){let i=r.value;return Zr.call(e.components,i)?e.components[i]:i}if(e.evaluater)return e.evaluater.evaluateExpression(r);on(e);}function on(e,t){let n=new se("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=e.filePath||void 0,n.url=$a+"#cannot-handle-mdx-estrees-without-createevaluater",n}function Cp(e){let t={},n;for(n in e)Zr.call(e,n)&&(t[Ep(n)]=e[n]);return t}function Ep(e){let t=e.replace(pp,Ap);return t.slice(0,3)==="ms-"&&(t="-"+t),t}function Ap(e){return "-"+e.toLowerCase()}var an={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]};function Pp(e,t){for(var n in t)e[n]=t[n];return e}function Ya(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return  true;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return  true;return  false}function rs(e,t){var n=t(),r=he({t:{__:n,u:t}}),i=r[0].t,o=r[1];return sa(function(){i.__=n,i.u=t,ri(i)&&o({t:i});},[e,n,t]),Ee(function(){return ri(i)&&o({t:i}),e(function(){ri(i)&&o({t:i});})},[e]),n}function ri(e){try{return !((t=e.__)===(n=e.u())&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return  true}var t,n;}function Ga(e,t){this.props=e,this.context=t;}(Ga.prototype=new Me).isPureReactComponent=true,Ga.prototype.shouldComponentUpdate=function(e,t){return Ya(this.props,e)||Ya(this.state,t)};var Xa=j.__b;j.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Xa&&Xa(e);};var Lp=j.__e;j.__e=function(e,t,n,r){if(e.then){for(var i,o=t;o=o.__;)if((i=o.__c)&&i.__c)return t.__e==null&&(t.__e=n.__e,t.__k=n.__k||[]),i.__c(e,t)}Lp(e,t,n,r);};var Ja=j.unmount;function is(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c();}),e.__c.__H=null),(e=Pp({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=true,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return is(r,t,n)})),e}function os(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return os(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=true,e.__c.__P=n)),e}function ii(){this.__u=0,this.o=null,this.__b=null;}function as(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function Hn(){this.i=null,this.l=null;}j.unmount=function(e){var t=e.__c;t&&(t.__z=true),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),Ja&&Ja(e);},(ii.prototype=new Me).__c=function(e,t){var n=t.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var i=as(r.__v),o=false,a=function(){o||r.__z||(o=true,n.__R=null,i?i(l):l());};n.__R=a;var s=n.__P;n.__P=null;var l=function(){if(!--r.__u){if(r.state.__a){var c=r.state.__a;r.__v.__k[0]=os(c,c.__c.__P,c.__c.__O);}var u;for(r.setState({__a:r.__b=null});u=r.o.pop();)u.__P=s,u.forceUpdate();}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(a,a);},ii.prototype.componentWillUnmount=function(){this.o=[];},ii.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=is(this.__b,n,r.__O=r.__P);}this.__b=null;}var i=t.__a&&Ue(be,null,e.fallback);return i&&(i.__u&=-33),[Ue(be,null,t.__a?null:e.children),i]};var Qa=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2];}};(Hn.prototype=new Me).__a=function(e){var t=this,n=as(t.__v),r=t.l.get(e);return r[0]++,function(i){var o=function(){t.props.revealOrder?(r.push(i),Qa(t,e,r)):i();};n?n(o):o();}},Hn.prototype.render=function(e){this.i=null,this.l=new Map;var t=Jt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},Hn.prototype.componentDidUpdate=Hn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){Qa(e,n,t);});};var Mp=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Np=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Rp=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,Dp=/[A-Z0-9]/g,Op=typeof document<"u",Fp=function(e){return (typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Me.prototype.isReactComponent=true,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Me.prototype,e,{configurable:true,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:true,writable:true,value:t});}});});var Za=j.event;j.event=function(e){return Za&&(e=Za(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Up={configurable:true,get:function(){return this.class}},es=j.vnode;j.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,i={},o=r.indexOf("-")==-1;for(var a in n){var s=n[a];if(!(a==="value"&&"defaultValue"in n&&s==null||Op&&a==="children"&&r==="noscript"||a==="class"||a==="className")){var l=a.toLowerCase();a==="defaultValue"&&"value"in n&&n.value==null?a="value":a==="download"&&s===true?s="":l==="translate"&&s==="no"?s=false:l[0]==="o"&&l[1]==="n"?l==="ondoubleclick"?a="ondblclick":l!=="onchange"||r!=="input"&&r!=="textarea"||Fp(n.type)?l==="onfocus"?a="onfocusin":l==="onblur"?a="onfocusout":Rp.test(a)&&(a=l):l=a="oninput":o&&Np.test(a)?a=a.replace(Dp,"-$&").toLowerCase():s===null&&(s=void 0),l==="oninput"&&i[a=l]&&(a="oninputCapture"),i[a]=s;}}r=="select"&&(i.multiple&&Array.isArray(i.value)&&(i.value=Jt(n.children).forEach(function(c){c.props.selected=i.value.indexOf(c.props.value)!=-1;})),i.defaultValue!=null&&(i.value=Jt(n.children).forEach(function(c){c.props.selected=i.multiple?i.defaultValue.indexOf(c.props.value)!=-1:i.defaultValue==c.props.value;}))),n.class&&!n.className?(i.class=n.class,Object.defineProperty(i,"className",Up)):n.className&&(i.class=i.className=n.className),t.props=i;})(e),e.$$typeof=Mp,es&&es(e);};var ts=j.__r;j.__r=function(e){ts&&ts(e),e.__c;};var ns=j.diffed;j.diffed=function(e){ns&&ns(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value);};var Bp={};function ht(e,t){let n=Bp,r=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:true,i=typeof n.includeHtml=="boolean"?n.includeHtml:true;return cs(e,r,i)}function cs(e,t,n){if(Vp(e)){if("value"in e)return e.type==="html"&&!n?"":e.value;if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return ls(e.children,t,n)}return Array.isArray(e)?ls(e,t,n):""}function ls(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=cs(e[i],t,n);return r.join("")}function Vp(e){return !!(e&&typeof e=="object")}var us=document.createElement("i");function It(e){let t="&"+e+";";us.innerHTML=t;let n=us.textContent;return n.charCodeAt(n.length-1)===59&&e!=="semi"||n===t?false:n}function le(e,t,n,r){let i=e.length,o=0,a;if(t<0?t=-t>i?0:i+t:t=t>i?i:t,n=n>0?n:0,r.length<1e4)a=Array.from(r),a.unshift(t,n),e.splice(...a);else for(n&&e.splice(t,n);o<r.length;)a=r.slice(o,o+1e4),a.unshift(t,0),e.splice(...a),o+=1e4,t+=1e4;}function _e(e,t){return e.length>0?(le(e,e.length,0,t),e):t}var ps={}.hasOwnProperty;function jn(e){let t={},n=-1;for(;++n<e.length;)Hp(t,e[n]);return t}function Hp(e,t){let n;for(n in t){let i=(ps.call(e,n)?e[n]:void 0)||(e[n]={}),o=t[n],a;if(o)for(a in o){ps.call(i,a)||(i[a]=[]);let s=o[a];jp(i[a],Array.isArray(s)?s:s?[s]:[]);}}}function jp(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add==="after"?e:r).push(t[n]);le(e,0,0,r);}function $n(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"\uFFFD":String.fromCodePoint(n)}function we(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var ge=nt(/[A-Za-z]/),oe=nt(/[\dA-Za-z]/),fs=nt(/[#-'*+\--9=?A-Z^-~]/);function gt(e){return e!==null&&(e<32||e===127)}var sn=nt(/\d/),ds=nt(/[\dA-Fa-f]/),ms=nt(/[!-/:-@[-`{-~]/);function P(e){return e!==null&&e<-2}function G(e){return e!==null&&(e<0||e===32)}function B(e){return e===-2||e===-1||e===32}var vt=nt(/\p{P}|\p{S}/u),Be=nt(/\s/);function nt(e){return t;function t(n){return n!==null&&n>-1&&e.test(String.fromCharCode(n))}}function Pe(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let o=e.charCodeAt(n),a="";if(o===37&&oe(e.charCodeAt(n+1))&&oe(e.charCodeAt(n+2)))i=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(a=String.fromCharCode(o));else if(o>55295&&o<57344){let s=e.charCodeAt(n+1);o<56320&&s>56319&&s<57344?(a=String.fromCharCode(o,s),i=1):a="\uFFFD";}else a=String.fromCharCode(o);a&&(t.push(e.slice(r,n),encodeURIComponent(a)),r=n+i+1,a=""),i&&(n+=i,i=0);}return t.join("")+e.slice(r)}function U(e,t,n,r){let i=r?r-1:Number.POSITIVE_INFINITY,o=0;return a;function a(l){return B(l)?(e.enter(n),s(l)):t(l)}function s(l){return B(l)&&o++<i?(e.consume(l),s):(e.exit(n),t(l))}}var hs={tokenize:$p};function $p(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(s){if(s===null){e.consume(s);return}return e.enter("lineEnding"),e.consume(s),e.exit("lineEnding"),U(e,t,"linePrefix")}function i(s){return e.enter("paragraph"),o(s)}function o(s){let l=e.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=l),n=l,a(s)}function a(s){if(s===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(s);return}return P(s)?(e.consume(s),e.exit("chunkText"),o):(e.consume(s),a)}}var vs={tokenize:Wp},gs={tokenize:qp};function Wp(e){let t=this,n=[],r=0,i,o,a;return s;function s(S){if(r<n.length){let N=n[r];return t.containerState=N[1],e.attempt(N[0].continuation,l,c)(S)}return c(S)}function l(S){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&z();let N=t.events.length,D=N,_;for(;D--;)if(t.events[D][0]==="exit"&&t.events[D][1].type==="chunkFlow"){_=t.events[D][1].end;break}b(r);let M=N;for(;M<t.events.length;)t.events[M][1].end={..._},M++;return le(t.events,D+1,0,t.events.slice(N)),t.events.length=M,c(S)}return s(S)}function c(S){if(r===n.length){if(!i)return f(S);if(i.currentConstruct&&i.currentConstruct.concrete)return m(S);t.interrupt=!!(i.currentConstruct&&!i._gfmTableDynamicInterruptHack);}return t.containerState={},e.check(gs,u,p)(S)}function u(S){return i&&z(),b(r),f(S)}function p(S){return t.parser.lazy[t.now().line]=r!==n.length,a=t.now().offset,m(S)}function f(S){return t.containerState={},e.attempt(gs,d,m)(S)}function d(S){return r++,n.push([t.currentConstruct,t.containerState]),f(S)}function m(S){if(S===null){i&&z(),b(0),e.consume(S);return}return i=i||t.parser.flow(t.now()),e.enter("chunkFlow",{_tokenizer:i,contentType:"flow",previous:o}),y(S)}function y(S){if(S===null){k(e.exit("chunkFlow"),true),b(0),e.consume(S);return}return P(S)?(e.consume(S),k(e.exit("chunkFlow")),r=0,t.interrupt=void 0,s):(e.consume(S),y)}function k(S,N){let D=t.sliceStream(S);if(N&&D.push(null),S.previous=o,o&&(o.next=S),o=S,i.defineSkip(S.start),i.write(D),t.parser.lazy[S.start.line]){let _=i.events.length;for(;_--;)if(i.events[_][1].start.offset<a&&(!i.events[_][1].end||i.events[_][1].end.offset>a))return;let M=t.events.length,V=M,W,w;for(;V--;)if(t.events[V][0]==="exit"&&t.events[V][1].type==="chunkFlow"){if(W){w=t.events[V][1].end;break}W=true;}for(b(r),_=M;_<t.events.length;)t.events[_][1].end={...w},_++;le(t.events,V+1,0,t.events.slice(M)),t.events.length=_;}}function b(S){let N=n.length;for(;N-- >S;){let D=n[N];t.containerState=D[1],D[0].exit.call(t,e);}n.length=S;}function z(){i.write([null]),o=void 0,i=void 0,t.containerState._closeFlow=void 0;}}function qp(e,t,n){return U(e,e.attempt(this.parser.constructs.document,t,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function Ye(e){if(e===null||G(e)||Be(e))return 1;if(vt(e))return 2}function rt(e,t,n){let r=[],i=-1;for(;++i<e.length;){let o=e[i].resolveAll;o&&!r.includes(o)&&(t=o(t,n),r.push(o));}return t}var ln={name:"attention",resolveAll:Kp,tokenize:Yp};function Kp(e,t){let n=-1,r,i,o,a,s,l,c,u;for(;++n<e.length;)if(e[n][0]==="enter"&&e[n][1].type==="attentionSequence"&&e[n][1]._close){for(r=n;r--;)if(e[r][0]==="exit"&&e[r][1].type==="attentionSequence"&&e[r][1]._open&&t.sliceSerialize(e[r][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[r][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[r][1].end.offset-e[r][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;l=e[r][1].end.offset-e[r][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1;let p={...e[r][1].end},f={...e[n][1].start};ys(p,-l),ys(f,l),a={type:l>1?"strongSequence":"emphasisSequence",start:p,end:{...e[r][1].end}},s={type:l>1?"strongSequence":"emphasisSequence",start:{...e[n][1].start},end:f},o={type:l>1?"strongText":"emphasisText",start:{...e[r][1].end},end:{...e[n][1].start}},i={type:l>1?"strong":"emphasis",start:{...a.start},end:{...s.end}},e[r][1].end={...a.start},e[n][1].start={...s.end},c=[],e[r][1].end.offset-e[r][1].start.offset&&(c=_e(c,[["enter",e[r][1],t],["exit",e[r][1],t]])),c=_e(c,[["enter",i,t],["enter",a,t],["exit",a,t],["enter",o,t]]),c=_e(c,rt(t.parser.constructs.insideSpan.null,e.slice(r+1,n),t)),c=_e(c,[["exit",o,t],["enter",s,t],["exit",s,t],["exit",i,t]]),e[n][1].end.offset-e[n][1].start.offset?(u=2,c=_e(c,[["enter",e[n][1],t],["exit",e[n][1],t]])):u=0,le(e,r-1,n-r+3,c),n=r+c.length-u-2;break}}for(n=-1;++n<e.length;)e[n][1].type==="attentionSequence"&&(e[n][1].type="data");return e}function Yp(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=Ye(r),o;return a;function a(l){return o=l,e.enter("attentionSequence"),s(l)}function s(l){if(l===o)return e.consume(l),s;let c=e.exit("attentionSequence"),u=Ye(l),p=!u||u===2&&i||n.includes(l),f=!i||i===2&&u||n.includes(r);return c._open=!!(o===42?p:p&&(i||!f)),c._close=!!(o===42?f:f&&(u||!p)),t(l)}}function ys(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t;}var oi={name:"autolink",tokenize:Gp};function Gp(e,t,n){let r=0;return i;function i(d){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(d),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),o}function o(d){return ge(d)?(e.consume(d),a):d===64?n(d):c(d)}function a(d){return d===43||d===45||d===46||oe(d)?(r=1,s(d)):c(d)}function s(d){return d===58?(e.consume(d),r=0,l):(d===43||d===45||d===46||oe(d))&&r++<32?(e.consume(d),s):(r=0,c(d))}function l(d){return d===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(d),e.exit("autolinkMarker"),e.exit("autolink"),t):d===null||d===32||d===60||gt(d)?n(d):(e.consume(d),l)}function c(d){return d===64?(e.consume(d),u):fs(d)?(e.consume(d),c):n(d)}function u(d){return oe(d)?p(d):n(d)}function p(d){return d===46?(e.consume(d),r=0,u):d===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(d),e.exit("autolinkMarker"),e.exit("autolink"),t):f(d)}function f(d){if((d===45||oe(d))&&r++<63){let m=d===45?f:p;return e.consume(d),m}return n(d)}}var Ve={partial:true,tokenize:Xp};function Xp(e,t,n){return r;function r(o){return B(o)?U(e,i,"linePrefix")(o):i(o)}function i(o){return o===null||P(o)?t(o):n(o)}}var Wn={continuation:{tokenize:Qp},exit:Zp,name:"blockQuote",tokenize:Jp};function Jp(e,t,n){let r=this;return i;function i(a){if(a===62){let s=r.containerState;return s.open||(e.enter("blockQuote",{_container:true}),s.open=true),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(a),e.exit("blockQuoteMarker"),o}return n(a)}function o(a){return B(a)?(e.enter("blockQuotePrefixWhitespace"),e.consume(a),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(a))}}function Qp(e,t,n){let r=this;return i;function i(a){return B(a)?U(e,o,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(a):o(a)}function o(a){return e.attempt(Wn,t,n)(a)}}function Zp(e){e.exit("blockQuote");}var qn={name:"characterEscape",tokenize:ef};function ef(e,t,n){return r;function r(o){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(o),e.exit("escapeMarker"),i}function i(o){return ms(o)?(e.enter("characterEscapeValue"),e.consume(o),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):n(o)}}var Kn={name:"characterReference",tokenize:tf};function tf(e,t,n){let r=this,i=0,o,a;return s;function s(p){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(p),e.exit("characterReferenceMarker"),l}function l(p){return p===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(p),e.exit("characterReferenceMarkerNumeric"),c):(e.enter("characterReferenceValue"),o=31,a=oe,u(p))}function c(p){return p===88||p===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(p),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),o=6,a=ds,u):(e.enter("characterReferenceValue"),o=7,a=sn,u(p))}function u(p){if(p===59&&i){let f=e.exit("characterReferenceValue");return a===oe&&!It(r.sliceSerialize(f))?n(p):(e.enter("characterReferenceMarker"),e.consume(p),e.exit("characterReferenceMarker"),e.exit("characterReference"),t)}return a(p)&&i++<o?(e.consume(p),u):n(p)}}var bs={partial:true,tokenize:rf},Yn={concrete:true,name:"codeFenced",tokenize:nf};function nf(e,t,n){let r=this,i={partial:true,tokenize:D},o=0,a=0,s;return l;function l(_){return c(_)}function c(_){let M=r.events[r.events.length-1];return o=M&&M[1].type==="linePrefix"?M[2].sliceSerialize(M[1],true).length:0,s=_,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),u(_)}function u(_){return _===s?(a++,e.consume(_),u):a<3?n(_):(e.exit("codeFencedFenceSequence"),B(_)?U(e,p,"whitespace")(_):p(_))}function p(_){return _===null||P(_)?(e.exit("codeFencedFence"),r.interrupt?t(_):e.check(bs,y,N)(_)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),f(_))}function f(_){return _===null||P(_)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),p(_)):B(_)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),U(e,d,"whitespace")(_)):_===96&&_===s?n(_):(e.consume(_),f)}function d(_){return _===null||P(_)?p(_):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),m(_))}function m(_){return _===null||P(_)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),p(_)):_===96&&_===s?n(_):(e.consume(_),m)}function y(_){return e.attempt(i,N,k)(_)}function k(_){return e.enter("lineEnding"),e.consume(_),e.exit("lineEnding"),b}function b(_){return o>0&&B(_)?U(e,z,"linePrefix",o+1)(_):z(_)}function z(_){return _===null||P(_)?e.check(bs,y,N)(_):(e.enter("codeFlowValue"),S(_))}function S(_){return _===null||P(_)?(e.exit("codeFlowValue"),z(_)):(e.consume(_),S)}function N(_){return e.exit("codeFenced"),t(_)}function D(_,M,V){let W=0;return w;function w(q){return _.enter("lineEnding"),_.consume(q),_.exit("lineEnding"),J}function J(q){return _.enter("codeFencedFence"),B(q)?U(_,X,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(q):X(q)}function X(q){return q===s?(_.enter("codeFencedFenceSequence"),R(q)):V(q)}function R(q){return q===s?(W++,_.consume(q),R):W>=a?(_.exit("codeFencedFenceSequence"),B(q)?U(_,H,"whitespace")(q):H(q)):V(q)}function H(q){return q===null||P(q)?(_.exit("codeFencedFence"),M(q)):V(q)}}}function rf(e,t,n){let r=this;return i;function i(a){return a===null?n(a):(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}var cn={name:"codeIndented",tokenize:af},of={partial:true,tokenize:sf};function af(e,t,n){let r=this;return i;function i(c){return e.enter("codeIndented"),U(e,o,"linePrefix",5)(c)}function o(c){let u=r.events[r.events.length-1];return u&&u[1].type==="linePrefix"&&u[2].sliceSerialize(u[1],true).length>=4?a(c):n(c)}function a(c){return c===null?l(c):P(c)?e.attempt(of,a,l)(c):(e.enter("codeFlowValue"),s(c))}function s(c){return c===null||P(c)?(e.exit("codeFlowValue"),a(c)):(e.consume(c),s)}function l(c){return e.exit("codeIndented"),t(c)}}function sf(e,t,n){let r=this;return i;function i(a){return r.parser.lazy[r.now().line]?n(a):P(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),i):U(e,o,"linePrefix",5)(a)}function o(a){let s=r.events[r.events.length-1];return s&&s[1].type==="linePrefix"&&s[2].sliceSerialize(s[1],true).length>=4?t(a):P(a)?i(a):n(a)}}var ai={name:"codeText",previous:cf,resolve:lf,tokenize:uf};function lf(e){let t=e.length-4,n=3,r,i;if((e[n][1].type==="lineEnding"||e[n][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(r=n;++r<t;)if(e[r][1].type==="codeTextData"){e[n][1].type="codeTextPadding",e[t][1].type="codeTextPadding",n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!=="lineEnding"&&(i=r):(r===t||e[r][1].type==="lineEnding")&&(e[i][1].type="codeTextData",r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function cf(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function uf(e,t,n){let i=0,o,a;return s;function s(f){return e.enter("codeText"),e.enter("codeTextSequence"),l(f)}function l(f){return f===96?(e.consume(f),i++,l):(e.exit("codeTextSequence"),c(f))}function c(f){return f===null?n(f):f===32?(e.enter("space"),e.consume(f),e.exit("space"),c):f===96?(a=e.enter("codeTextSequence"),o=0,p(f)):P(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),c):(e.enter("codeTextData"),u(f))}function u(f){return f===null||f===32||f===96||P(f)?(e.exit("codeTextData"),c(f)):(e.consume(f),u)}function p(f){return f===96?(e.consume(f),o++,p):o===i?(e.exit("codeTextSequence"),e.exit("codeText"),t(f)):(a.type="codeTextData",u(f))}}var Gn=class{constructor(t){this.left=t?[...t]:[],this.right=[];}get(t){if(t<0||t>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+t+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return t<this.left.length?this.left[t]:this.right[this.right.length-t+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(t,n){let r=n??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(t,r):t>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-t+this.left.length).reverse():this.left.slice(t).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(t,n,r){let i=n||0;this.setCursor(Math.trunc(t));let o=this.right.splice(this.right.length-i,Number.POSITIVE_INFINITY);return r&&un(this.left,r),o.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(t){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(t);}pushMany(t){this.setCursor(Number.POSITIVE_INFINITY),un(this.left,t);}unshift(t){this.setCursor(0),this.right.push(t);}unshiftMany(t){this.setCursor(0),un(this.right,t.reverse());}setCursor(t){if(!(t===this.left.length||t>this.left.length&&this.right.length===0||t<0&&this.left.length===0))if(t<this.left.length){let n=this.left.splice(t,Number.POSITIVE_INFINITY);un(this.right,n.reverse());}else {let n=this.right.splice(this.left.length+this.right.length-t,Number.POSITIVE_INFINITY);un(this.left,n.reverse());}}};function un(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4;}function Xn(e){let t={},n=-1,r,i,o,a,s,l,c,u=new Gn(e);for(;++n<u.length;){for(;n in t;)n=t[n];if(r=u.get(n),n&&r[1].type==="chunkFlow"&&u.get(n-1)[1].type==="listItemPrefix"&&(l=r[1]._tokenizer.events,o=0,o<l.length&&l[o][1].type==="lineEndingBlank"&&(o+=2),o<l.length&&l[o][1].type==="content"))for(;++o<l.length&&l[o][1].type!=="content";)l[o][1].type==="chunkText"&&(l[o][1]._isInFirstContentOfListItem=true,o++);if(r[0]==="enter")r[1].contentType&&(Object.assign(t,pf(u,n)),n=t[n],c=true);else if(r[1]._container){for(o=n,i=void 0;o--;)if(a=u.get(o),a[1].type==="lineEnding"||a[1].type==="lineEndingBlank")a[0]==="enter"&&(i&&(u.get(i)[1].type="lineEndingBlank"),a[1].type="lineEnding",i=o);else if(!(a[1].type==="linePrefix"||a[1].type==="listItemIndent"))break;i&&(r[1].end={...u.get(i)[1].start},s=u.slice(i,n),s.unshift(r),u.splice(i,n-i+1,s));}}return le(e,0,Number.POSITIVE_INFINITY,u.slice(0)),!c}function pf(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,o=[],a=n._tokenizer;a||(a=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(a._contentTypeTextTrailing=true));let s=a.events,l=[],c={},u,p,f=-1,d=n,m=0,y=0,k=[y];for(;d;){for(;e.get(++i)[1]!==d;);o.push(i),d._tokenizer||(u=r.sliceStream(d),d.next||u.push(null),p&&a.defineSkip(d.start),d._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=true),a.write(u),d._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=void 0)),p=d,d=d.next;}for(d=n;++f<s.length;)s[f][0]==="exit"&&s[f-1][0]==="enter"&&s[f][1].type===s[f-1][1].type&&s[f][1].start.line!==s[f][1].end.line&&(y=f+1,k.push(y),d._tokenizer=void 0,d.previous=void 0,d=d.next);for(a.events=[],d?(d._tokenizer=void 0,d.previous=void 0):k.pop(),f=k.length;f--;){let b=s.slice(k[f],k[f+1]),z=o.pop();l.push([z,z+b.length-1]),e.splice(z,2,b);}for(l.reverse(),f=-1;++f<l.length;)c[m+l[f][0]]=m+l[f][1],m+=l[f][1]-l[f][0]-1;return c}var si={resolve:df,tokenize:mf},ff={partial:true,tokenize:hf};function df(e){return Xn(e),e}function mf(e,t){let n;return r;function r(s){return e.enter("content"),n=e.enter("chunkContent",{contentType:"content"}),i(s)}function i(s){return s===null?o(s):P(s)?e.check(ff,a,o)(s):(e.consume(s),i)}function o(s){return e.exit("chunkContent"),e.exit("content"),t(s)}function a(s){return e.consume(s),e.exit("chunkContent"),n.next=e.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,i}}function hf(e,t,n){let r=this;return i;function i(a){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),U(e,o,"linePrefix")}function o(a){if(a===null||P(a))return n(a);let s=r.events[r.events.length-1];return !r.parser.constructs.disable.null.includes("codeIndented")&&s&&s[1].type==="linePrefix"&&s[2].sliceSerialize(s[1],true).length>=4?t(a):e.interrupt(r.parser.constructs.flow,n,t)(a)}}function Jn(e,t,n,r,i,o,a,s,l){let c=l||Number.POSITIVE_INFINITY,u=0;return p;function p(b){return b===60?(e.enter(r),e.enter(i),e.enter(o),e.consume(b),e.exit(o),f):b===null||b===32||b===41||gt(b)?n(b):(e.enter(r),e.enter(a),e.enter(s),e.enter("chunkString",{contentType:"string"}),y(b))}function f(b){return b===62?(e.enter(o),e.consume(b),e.exit(o),e.exit(i),e.exit(r),t):(e.enter(s),e.enter("chunkString",{contentType:"string"}),d(b))}function d(b){return b===62?(e.exit("chunkString"),e.exit(s),f(b)):b===null||b===60||P(b)?n(b):(e.consume(b),b===92?m:d)}function m(b){return b===60||b===62||b===92?(e.consume(b),d):d(b)}function y(b){return !u&&(b===null||b===41||G(b))?(e.exit("chunkString"),e.exit(s),e.exit(a),e.exit(r),t(b)):u<c&&b===40?(e.consume(b),u++,y):b===41?(e.consume(b),u--,y):b===null||b===32||b===40||gt(b)?n(b):(e.consume(b),b===92?k:y)}function k(b){return b===40||b===41||b===92?(e.consume(b),y):y(b)}}function Qn(e,t,n,r,i,o){let a=this,s=0,l;return c;function c(d){return e.enter(r),e.enter(i),e.consume(d),e.exit(i),e.enter(o),u}function u(d){return s>999||d===null||d===91||d===93&&!l||d===94&&!s&&"_hiddenFootnoteSupport"in a.parser.constructs?n(d):d===93?(e.exit(o),e.enter(i),e.consume(d),e.exit(i),e.exit(r),t):P(d)?(e.enter("lineEnding"),e.consume(d),e.exit("lineEnding"),u):(e.enter("chunkString",{contentType:"string"}),p(d))}function p(d){return d===null||d===91||d===93||P(d)||s++>999?(e.exit("chunkString"),u(d)):(e.consume(d),l||(l=!B(d)),d===92?f:p)}function f(d){return d===91||d===92||d===93?(e.consume(d),s++,p):p(d)}}function Zn(e,t,n,r,i,o){let a;return s;function s(f){return f===34||f===39||f===40?(e.enter(r),e.enter(i),e.consume(f),e.exit(i),a=f===40?41:f,l):n(f)}function l(f){return f===a?(e.enter(i),e.consume(f),e.exit(i),e.exit(r),t):(e.enter(o),c(f))}function c(f){return f===a?(e.exit(o),l(a)):f===null?n(f):P(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),U(e,c,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),u(f))}function u(f){return f===a||f===null||P(f)?(e.exit("chunkString"),c(f)):(e.consume(f),f===92?p:u)}function p(f){return f===a||f===92?(e.consume(f),u):u(f)}}function yt(e,t){let n;return r;function r(i){return P(i)?(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),n=true,r):B(i)?U(e,r,n?"linePrefix":"lineSuffix")(i):t(i)}}var li={name:"definition",tokenize:vf},gf={partial:true,tokenize:yf};function vf(e,t,n){let r=this,i;return o;function o(d){return e.enter("definition"),a(d)}function a(d){return Qn.call(r,e,s,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(d)}function s(d){return i=we(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),d===58?(e.enter("definitionMarker"),e.consume(d),e.exit("definitionMarker"),l):n(d)}function l(d){return G(d)?yt(e,c)(d):c(d)}function c(d){return Jn(e,u,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(d)}function u(d){return e.attempt(gf,p,p)(d)}function p(d){return B(d)?U(e,f,"whitespace")(d):f(d)}function f(d){return d===null||P(d)?(e.exit("definition"),r.parser.defined.push(i),t(d)):n(d)}}function yf(e,t,n){return r;function r(s){return G(s)?yt(e,i)(s):n(s)}function i(s){return Zn(e,o,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(s)}function o(s){return B(s)?U(e,a,"whitespace")(s):a(s)}function a(s){return s===null||P(s)?t(s):n(s)}}var ci={name:"hardBreakEscape",tokenize:bf};function bf(e,t,n){return r;function r(o){return e.enter("hardBreakEscape"),e.consume(o),i}function i(o){return P(o)?(e.exit("hardBreakEscape"),t(o)):n(o)}}var ui={name:"headingAtx",resolve:xf,tokenize:wf};function xf(e,t){let n=e.length-2,r=3,i,o;return e[r][1].type==="whitespace"&&(r+=2),n-2>r&&e[n][1].type==="whitespace"&&(n-=2),e[n][1].type==="atxHeadingSequence"&&(r===n-1||n-4>r&&e[n-2][1].type==="whitespace")&&(n-=r+1===n?2:4),n>r&&(i={type:"atxHeadingText",start:e[r][1].start,end:e[n][1].end},o={type:"chunkText",start:e[r][1].start,end:e[n][1].end,contentType:"text"},le(e,r,n-r+1,[["enter",i,t],["enter",o,t],["exit",o,t],["exit",i,t]])),e}function wf(e,t,n){let r=0;return i;function i(u){return e.enter("atxHeading"),o(u)}function o(u){return e.enter("atxHeadingSequence"),a(u)}function a(u){return u===35&&r++<6?(e.consume(u),a):u===null||G(u)?(e.exit("atxHeadingSequence"),s(u)):n(u)}function s(u){return u===35?(e.enter("atxHeadingSequence"),l(u)):u===null||P(u)?(e.exit("atxHeading"),t(u)):B(u)?U(e,s,"whitespace")(u):(e.enter("atxHeadingText"),c(u))}function l(u){return u===35?(e.consume(u),l):(e.exit("atxHeadingSequence"),s(u))}function c(u){return u===null||u===35||G(u)?(e.exit("atxHeadingText"),s(u)):(e.consume(u),c)}}var xs=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],pi=["pre","script","style","textarea"];var fi={concrete:true,name:"htmlFlow",resolveTo:zf,tokenize:Sf},kf={partial:true,tokenize:Ef},_f={partial:true,tokenize:Cf};function zf(e){let t=e.length;for(;t--&&!(e[t][0]==="enter"&&e[t][1].type==="htmlFlow"););return t>1&&e[t-2][1].type==="linePrefix"&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function Sf(e,t,n){let r=this,i,o,a,s,l;return c;function c(g){return u(g)}function u(g){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(g),p}function p(g){return g===33?(e.consume(g),f):g===47?(e.consume(g),o=true,y):g===63?(e.consume(g),i=3,r.interrupt?t:h):ge(g)?(e.consume(g),a=String.fromCharCode(g),k):n(g)}function f(g){return g===45?(e.consume(g),i=2,d):g===91?(e.consume(g),i=5,s=0,m):ge(g)?(e.consume(g),i=4,r.interrupt?t:h):n(g)}function d(g){return g===45?(e.consume(g),r.interrupt?t:h):n(g)}function m(g){let O="CDATA[";return g===O.charCodeAt(s++)?(e.consume(g),s===O.length?r.interrupt?t:X:m):n(g)}function y(g){return ge(g)?(e.consume(g),a=String.fromCharCode(g),k):n(g)}function k(g){if(g===null||g===47||g===62||G(g)){let O=g===47,te=a.toLowerCase();return !O&&!o&&pi.includes(te)?(i=1,r.interrupt?t(g):X(g)):xs.includes(a.toLowerCase())?(i=6,O?(e.consume(g),b):r.interrupt?t(g):X(g)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(g):o?z(g):S(g))}return g===45||oe(g)?(e.consume(g),a+=String.fromCharCode(g),k):n(g)}function b(g){return g===62?(e.consume(g),r.interrupt?t:X):n(g)}function z(g){return B(g)?(e.consume(g),z):w(g)}function S(g){return g===47?(e.consume(g),w):g===58||g===95||ge(g)?(e.consume(g),N):B(g)?(e.consume(g),S):w(g)}function N(g){return g===45||g===46||g===58||g===95||oe(g)?(e.consume(g),N):D(g)}function D(g){return g===61?(e.consume(g),_):B(g)?(e.consume(g),D):S(g)}function _(g){return g===null||g===60||g===61||g===62||g===96?n(g):g===34||g===39?(e.consume(g),l=g,M):B(g)?(e.consume(g),_):V(g)}function M(g){return g===l?(e.consume(g),l=null,W):g===null||P(g)?n(g):(e.consume(g),M)}function V(g){return g===null||g===34||g===39||g===47||g===60||g===61||g===62||g===96||G(g)?D(g):(e.consume(g),V)}function W(g){return g===47||g===62||B(g)?S(g):n(g)}function w(g){return g===62?(e.consume(g),J):n(g)}function J(g){return g===null||P(g)?X(g):B(g)?(e.consume(g),J):n(g)}function X(g){return g===45&&i===2?(e.consume(g),Q):g===60&&i===1?(e.consume(g),ne):g===62&&i===4?(e.consume(g),ce):g===63&&i===3?(e.consume(g),h):g===93&&i===5?(e.consume(g),de):P(g)&&(i===6||i===7)?(e.exit("htmlFlowData"),e.check(kf,Se,R)(g)):g===null||P(g)?(e.exit("htmlFlowData"),R(g)):(e.consume(g),X)}function R(g){return e.check(_f,H,Se)(g)}function H(g){return e.enter("lineEnding"),e.consume(g),e.exit("lineEnding"),q}function q(g){return g===null||P(g)?R(g):(e.enter("htmlFlowData"),X(g))}function Q(g){return g===45?(e.consume(g),h):X(g)}function ne(g){return g===47?(e.consume(g),a="",xe):X(g)}function xe(g){if(g===62){let O=a.toLowerCase();return pi.includes(O)?(e.consume(g),ce):X(g)}return ge(g)&&a.length<8?(e.consume(g),a+=String.fromCharCode(g),xe):X(g)}function de(g){return g===93?(e.consume(g),h):X(g)}function h(g){return g===62?(e.consume(g),ce):g===45&&i===2?(e.consume(g),h):X(g)}function ce(g){return g===null||P(g)?(e.exit("htmlFlowData"),Se(g)):(e.consume(g),ce)}function Se(g){return e.exit("htmlFlow"),t(g)}}function Cf(e,t,n){let r=this;return i;function i(a){return P(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o):n(a)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}function Ef(e,t,n){return r;function r(i){return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),e.attempt(Ve,t,n)}}var di={name:"htmlText",tokenize:Af};function Af(e,t,n){let r=this,i,o,a;return s;function s(h){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(h),l}function l(h){return h===33?(e.consume(h),c):h===47?(e.consume(h),D):h===63?(e.consume(h),S):ge(h)?(e.consume(h),V):n(h)}function c(h){return h===45?(e.consume(h),u):h===91?(e.consume(h),o=0,m):ge(h)?(e.consume(h),z):n(h)}function u(h){return h===45?(e.consume(h),d):n(h)}function p(h){return h===null?n(h):h===45?(e.consume(h),f):P(h)?(a=p,ne(h)):(e.consume(h),p)}function f(h){return h===45?(e.consume(h),d):p(h)}function d(h){return h===62?Q(h):h===45?f(h):p(h)}function m(h){let ce="CDATA[";return h===ce.charCodeAt(o++)?(e.consume(h),o===ce.length?y:m):n(h)}function y(h){return h===null?n(h):h===93?(e.consume(h),k):P(h)?(a=y,ne(h)):(e.consume(h),y)}function k(h){return h===93?(e.consume(h),b):y(h)}function b(h){return h===62?Q(h):h===93?(e.consume(h),b):y(h)}function z(h){return h===null||h===62?Q(h):P(h)?(a=z,ne(h)):(e.consume(h),z)}function S(h){return h===null?n(h):h===63?(e.consume(h),N):P(h)?(a=S,ne(h)):(e.consume(h),S)}function N(h){return h===62?Q(h):S(h)}function D(h){return ge(h)?(e.consume(h),_):n(h)}function _(h){return h===45||oe(h)?(e.consume(h),_):M(h)}function M(h){return P(h)?(a=M,ne(h)):B(h)?(e.consume(h),M):Q(h)}function V(h){return h===45||oe(h)?(e.consume(h),V):h===47||h===62||G(h)?W(h):n(h)}function W(h){return h===47?(e.consume(h),Q):h===58||h===95||ge(h)?(e.consume(h),w):P(h)?(a=W,ne(h)):B(h)?(e.consume(h),W):Q(h)}function w(h){return h===45||h===46||h===58||h===95||oe(h)?(e.consume(h),w):J(h)}function J(h){return h===61?(e.consume(h),X):P(h)?(a=J,ne(h)):B(h)?(e.consume(h),J):W(h)}function X(h){return h===null||h===60||h===61||h===62||h===96?n(h):h===34||h===39?(e.consume(h),i=h,R):P(h)?(a=X,ne(h)):B(h)?(e.consume(h),X):(e.consume(h),H)}function R(h){return h===i?(e.consume(h),i=void 0,q):h===null?n(h):P(h)?(a=R,ne(h)):(e.consume(h),R)}function H(h){return h===null||h===34||h===39||h===60||h===61||h===96?n(h):h===47||h===62||G(h)?W(h):(e.consume(h),H)}function q(h){return h===47||h===62||G(h)?W(h):n(h)}function Q(h){return h===62?(e.consume(h),e.exit("htmlTextData"),e.exit("htmlText"),t):n(h)}function ne(h){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(h),e.exit("lineEnding"),xe}function xe(h){return B(h)?U(e,de,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(h):de(h)}function de(h){return e.enter("htmlTextData"),a(h)}}var bt={name:"labelEnd",resolveAll:Lf,resolveTo:Mf,tokenize:Nf},If={tokenize:Rf},Tf={tokenize:Df},Pf={tokenize:Of};function Lf(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){let i=r.type==="labelImage"?4:2;r.type="data",t+=i;}}return e.length!==n.length&&le(e,0,e.length,n),e}function Mf(e,t){let n=e.length,r=0,i,o,a,s;for(;n--;)if(i=e[n][1],o){if(i.type==="link"||i.type==="labelLink"&&i._inactive)break;e[n][0]==="enter"&&i.type==="labelLink"&&(i._inactive=true);}else if(a){if(e[n][0]==="enter"&&(i.type==="labelImage"||i.type==="labelLink")&&!i._balanced&&(o=n,i.type!=="labelLink")){r=2;break}}else i.type==="labelEnd"&&(a=n);let l={type:e[o][1].type==="labelLink"?"link":"image",start:{...e[o][1].start},end:{...e[e.length-1][1].end}},c={type:"label",start:{...e[o][1].start},end:{...e[a][1].end}},u={type:"labelText",start:{...e[o+r+2][1].end},end:{...e[a-2][1].start}};return s=[["enter",l,t],["enter",c,t]],s=_e(s,e.slice(o+1,o+r+3)),s=_e(s,[["enter",u,t]]),s=_e(s,rt(t.parser.constructs.insideSpan.null,e.slice(o+r+4,a-3),t)),s=_e(s,[["exit",u,t],e[a-2],e[a-1],["exit",c,t]]),s=_e(s,e.slice(a+1)),s=_e(s,[["exit",l,t]]),le(e,o,e.length,s),e}function Nf(e,t,n){let r=this,i=r.events.length,o,a;for(;i--;)if((r.events[i][1].type==="labelImage"||r.events[i][1].type==="labelLink")&&!r.events[i][1]._balanced){o=r.events[i][1];break}return s;function s(f){return o?o._inactive?p(f):(a=r.parser.defined.includes(we(r.sliceSerialize({start:o.end,end:r.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(f),e.exit("labelMarker"),e.exit("labelEnd"),l):n(f)}function l(f){return f===40?e.attempt(If,u,a?u:p)(f):f===91?e.attempt(Tf,u,a?c:p)(f):a?u(f):p(f)}function c(f){return e.attempt(Pf,u,p)(f)}function u(f){return t(f)}function p(f){return o._balanced=true,n(f)}}function Rf(e,t,n){return r;function r(p){return e.enter("resource"),e.enter("resourceMarker"),e.consume(p),e.exit("resourceMarker"),i}function i(p){return G(p)?yt(e,o)(p):o(p)}function o(p){return p===41?u(p):Jn(e,a,s,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(p)}function a(p){return G(p)?yt(e,l)(p):u(p)}function s(p){return n(p)}function l(p){return p===34||p===39||p===40?Zn(e,c,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(p):u(p)}function c(p){return G(p)?yt(e,u)(p):u(p)}function u(p){return p===41?(e.enter("resourceMarker"),e.consume(p),e.exit("resourceMarker"),e.exit("resource"),t):n(p)}}function Df(e,t,n){let r=this;return i;function i(s){return Qn.call(r,e,o,a,"reference","referenceMarker","referenceString")(s)}function o(s){return r.parser.defined.includes(we(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(s):n(s)}function a(s){return n(s)}}function Of(e,t,n){return r;function r(o){return e.enter("reference"),e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),i}function i(o){return o===93?(e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),e.exit("reference"),t):n(o)}}var mi={name:"labelStartImage",resolveAll:bt.resolveAll,tokenize:Ff};function Ff(e,t,n){let r=this;return i;function i(s){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(s),e.exit("labelImageMarker"),o}function o(s){return s===91?(e.enter("labelMarker"),e.consume(s),e.exit("labelMarker"),e.exit("labelImage"),a):n(s)}function a(s){return s===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(s):t(s)}}var hi={name:"labelStartLink",resolveAll:bt.resolveAll,tokenize:Uf};function Uf(e,t,n){let r=this;return i;function i(a){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(a),e.exit("labelMarker"),e.exit("labelLink"),o}function o(a){return a===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(a):t(a)}}var pn={name:"lineEnding",tokenize:Bf};function Bf(e,t){return n;function n(r){return e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),U(e,t,"linePrefix")}}var xt={name:"thematicBreak",tokenize:Vf};function Vf(e,t,n){let r=0,i;return o;function o(c){return e.enter("thematicBreak"),a(c)}function a(c){return i=c,s(c)}function s(c){return c===i?(e.enter("thematicBreakSequence"),l(c)):r>=3&&(c===null||P(c))?(e.exit("thematicBreak"),t(c)):n(c)}function l(c){return c===i?(e.consume(c),r++,l):(e.exit("thematicBreakSequence"),B(c)?U(e,s,"whitespace")(c):s(c))}}var ke={continuation:{tokenize:Wf},exit:Kf,name:"list",tokenize:$f},Hf={partial:true,tokenize:Yf},jf={partial:true,tokenize:qf};function $f(e,t,n){let r=this,i=r.events[r.events.length-1],o=i&&i[1].type==="linePrefix"?i[2].sliceSerialize(i[1],true).length:0,a=0;return s;function s(d){let m=r.containerState.type||(d===42||d===43||d===45?"listUnordered":"listOrdered");if(m==="listUnordered"?!r.containerState.marker||d===r.containerState.marker:sn(d)){if(r.containerState.type||(r.containerState.type=m,e.enter(m,{_container:true})),m==="listUnordered")return e.enter("listItemPrefix"),d===42||d===45?e.check(xt,n,c)(d):c(d);if(!r.interrupt||d===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),l(d)}return n(d)}function l(d){return sn(d)&&++a<10?(e.consume(d),l):(!r.interrupt||a<2)&&(r.containerState.marker?d===r.containerState.marker:d===41||d===46)?(e.exit("listItemValue"),c(d)):n(d)}function c(d){return e.enter("listItemMarker"),e.consume(d),e.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||d,e.check(Ve,r.interrupt?n:u,e.attempt(Hf,f,p))}function u(d){return r.containerState.initialBlankLine=true,o++,f(d)}function p(d){return B(d)?(e.enter("listItemPrefixWhitespace"),e.consume(d),e.exit("listItemPrefixWhitespace"),f):n(d)}function f(d){return r.containerState.size=o+r.sliceSerialize(e.exit("listItemPrefix"),true).length,t(d)}}function Wf(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(Ve,i,o);function i(s){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,U(e,t,"listItemIndent",r.containerState.size+1)(s)}function o(s){return r.containerState.furtherBlankLines||!B(s)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,a(s)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(jf,t,a)(s))}function a(s){return r.containerState._closeFlow=true,r.interrupt=void 0,U(e,e.attempt(ke,t,n),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(s)}}function qf(e,t,n){let r=this;return U(e,i,"listItemIndent",r.containerState.size+1);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="listItemIndent"&&a[2].sliceSerialize(a[1],true).length===r.containerState.size?t(o):n(o)}}function Kf(e){e.exit(this.containerState.type);}function Yf(e,t,n){let r=this;return U(e,i,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function i(o){let a=r.events[r.events.length-1];return !B(o)&&a&&a[1].type==="listItemPrefixWhitespace"?t(o):n(o)}}var er={name:"setextUnderline",resolveTo:Gf,tokenize:Xf};function Gf(e,t){let n=e.length,r,i,o;for(;n--;)if(e[n][0]==="enter"){if(e[n][1].type==="content"){r=n;break}e[n][1].type==="paragraph"&&(i=n);}else e[n][1].type==="content"&&e.splice(n,1),!o&&e[n][1].type==="definition"&&(o=n);let a={type:"setextHeading",start:{...e[r][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",o?(e.splice(i,0,["enter",a,t]),e.splice(o+1,0,["exit",e[r][1],t]),e[r][1].end={...e[o][1].end}):e[r][1]=a,e.push(["exit",a,t]),e}function Xf(e,t,n){let r=this,i;return o;function o(c){let u=r.events.length,p;for(;u--;)if(r.events[u][1].type!=="lineEnding"&&r.events[u][1].type!=="linePrefix"&&r.events[u][1].type!=="content"){p=r.events[u][1].type==="paragraph";break}return !r.parser.lazy[r.now().line]&&(r.interrupt||p)?(e.enter("setextHeadingLine"),i=c,a(c)):n(c)}function a(c){return e.enter("setextHeadingLineSequence"),s(c)}function s(c){return c===i?(e.consume(c),s):(e.exit("setextHeadingLineSequence"),B(c)?U(e,l,"lineSuffix")(c):l(c))}function l(c){return c===null||P(c)?(e.exit("setextHeadingLine"),t(c)):n(c)}}var ws={tokenize:Jf};function Jf(e){let t=this,n=e.attempt(Ve,r,e.attempt(this.parser.constructs.flowInitial,i,U(e,e.attempt(this.parser.constructs.flow,i,e.attempt(si,i)),"linePrefix")));return n;function r(o){if(o===null){e.consume(o);return}return e.enter("lineEndingBlank"),e.consume(o),e.exit("lineEndingBlank"),t.currentConstruct=void 0,n}function i(o){if(o===null){e.consume(o);return}return e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),t.currentConstruct=void 0,n}}var ks={resolveAll:Cs()},_s=Ss("string"),zs=Ss("text");function Ss(e){return {resolveAll:Cs(e==="text"?Qf:void 0),tokenize:t};function t(n){let r=this,i=this.parser.constructs[e],o=n.attempt(i,a,s);return a;function a(u){return c(u)?o(u):s(u)}function s(u){if(u===null){n.consume(u);return}return n.enter("data"),n.consume(u),l}function l(u){return c(u)?(n.exit("data"),o(u)):(n.consume(u),l)}function c(u){if(u===null)return  true;let p=i[u],f=-1;if(p)for(;++f<p.length;){let d=p[f];if(!d.previous||d.previous.call(r,r.previous))return  true}return  false}}}function Cs(e){return t;function t(n,r){let i=-1,o;for(;++i<=n.length;)o===void 0?n[i]&&n[i][1].type==="data"&&(o=i,i++):(!n[i]||n[i][1].type!=="data")&&(i!==o+2&&(n[o][1].end=n[i-1][1].end,n.splice(o+2,i-o-2),i=o+2),o=void 0);return e?e(n,r):n}}function Qf(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type==="lineEnding")&&e[n-1][1].type==="data"){let r=e[n-1][1],i=t.sliceStream(r),o=i.length,a=-1,s=0,l;for(;o--;){let c=i[o];if(typeof c=="string"){for(a=c.length;c.charCodeAt(a-1)===32;)s++,a--;if(a)break;a=-1;}else if(c===-2)l=true,s++;else if(c!==-1){o++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(s=0),s){let c={type:n===e.length||l||s<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:o?a:r.start._bufferIndex+a,_index:r.start._index+o,line:r.end.line,column:r.end.column-s,offset:r.end.offset-s},end:{...r.end}};r.end={...c.start},r.start.offset===r.end.offset?Object.assign(r,c):(e.splice(n,0,["enter",c,t],["exit",c,t]),n+=2);}n++;}return e}var gi={};Lo(gi,{attentionMarkers:()=>ad,contentInitial:()=>ed,disable:()=>sd,document:()=>Zf,flow:()=>nd,flowInitial:()=>td,insideSpan:()=>od,string:()=>rd,text:()=>id});var Zf={42:ke,43:ke,45:ke,48:ke,49:ke,50:ke,51:ke,52:ke,53:ke,54:ke,55:ke,56:ke,57:ke,62:Wn},ed={91:li},td={[-2]:cn,[-1]:cn,32:cn},nd={35:ui,42:xt,45:[er,xt],60:fi,61:er,95:xt,96:Yn,126:Yn},rd={38:Kn,92:qn},id={[-5]:pn,[-4]:pn,[-3]:pn,33:mi,38:Kn,42:ln,60:[oi,di],91:hi,92:[ci,qn],93:bt,95:ln,96:ai},od={null:[ln,ks]},ad={null:[42,95]},sd={null:[]};function Es(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},o=[],a=[],s=[],c={attempt:W(M),check:W(V),consume:N,enter:D,exit:_,interrupt:W(V,{interrupt:true})},u={code:null,containerState:{},defineSkip:b,events:[],now:k,parser:e,previous:null,sliceSerialize:m,sliceStream:y,write:d},p=t.tokenize.call(u,c);return t.resolveAll&&o.push(t),u;function d(R){return a=_e(a,R),z(),a[a.length-1]!==null?[]:(w(t,0),u.events=rt(o,u.events,u),u.events)}function m(R,H){return cd(y(R),H)}function y(R){return ld(a,R)}function k(){let{_bufferIndex:R,_index:H,line:q,column:Q,offset:ne}=r;return {_bufferIndex:R,_index:H,line:q,column:Q,offset:ne}}function b(R){i[R.line]=R.column,X();}function z(){let R;for(;r._index<a.length;){let H=a[r._index];if(typeof H=="string")for(R=r._index,r._bufferIndex<0&&(r._bufferIndex=0);r._index===R&&r._bufferIndex<H.length;)S(H.charCodeAt(r._bufferIndex));else S(H);}}function S(R){p=p(R);}function N(R){P(R)?(r.line++,r.column=1,r.offset+=R===-3?2:1,X()):R!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===a[r._index].length&&(r._bufferIndex=-1,r._index++)),u.previous=R;}function D(R,H){let q=H||{};return q.type=R,q.start=k(),u.events.push(["enter",q,u]),s.push(q),q}function _(R){let H=s.pop();return H.end=k(),u.events.push(["exit",H,u]),H}function M(R,H){w(R,H.from);}function V(R,H){H.restore();}function W(R,H){return q;function q(Q,ne,xe){let de,h,ce,Se;return Array.isArray(Q)?O(Q):"tokenize"in Q?O([Q]):g(Q);function g(pe){return Je;function Je(Le){let je=Le!==null&&pe[Le],$e=Le!==null&&pe.null,Vt=[...Array.isArray(je)?je:je?[je]:[],...Array.isArray($e)?$e:$e?[$e]:[]];return O(Vt)(Le)}}function O(pe){return de=pe,h=0,pe.length===0?xe:te(pe[h])}function te(pe){return Je;function Je(Le){return Se=J(),ce=pe,pe.partial||(u.currentConstruct=pe),pe.name&&u.parser.constructs.disable.null.includes(pe.name)?Fe():pe.tokenize.call(H?Object.assign(Object.create(u),H):u,c,ue,Fe)(Le)}}function ue(pe){return R(ce,Se),ne}function Fe(pe){return Se.restore(),++h<de.length?te(de[h]):xe}}}function w(R,H){R.resolveAll&&!o.includes(R)&&o.push(R),R.resolve&&le(u.events,H,u.events.length-H,R.resolve(u.events.slice(H),u)),R.resolveTo&&(u.events=R.resolveTo(u.events,u));}function J(){let R=k(),H=u.previous,q=u.currentConstruct,Q=u.events.length,ne=Array.from(s);return {from:Q,restore:xe};function xe(){r=R,u.previous=H,u.currentConstruct=q,u.events.length=Q,s=ne,X();}}function X(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1);}}function ld(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,o=t.end._bufferIndex,a;if(n===i)a=[e[n].slice(r,o)];else {if(a=e.slice(n,i),r>-1){let s=a[0];typeof s=="string"?a[0]=s.slice(r):a.shift();}o>0&&a.push(e[i].slice(0,o));}return a}function cd(e,t){let n=-1,r=[],i;for(;++n<e.length;){let o=e[n],a;if(typeof o=="string")a=o;else switch(o){case  -5:{a="\r";break}case  -4:{a=`
`;break}case  -3:{a=`\r
`;break}case  -2:{a=t?" ":"	";break}case  -1:{if(!t&&i)continue;a=" ";break}default:a=String.fromCharCode(o);}i=o===-2,r.push(a);}return r.join("")}function vi(e){let r={constructs:jn([gi,...(e||{}).extensions||[]]),content:i(hs),defined:[],document:i(vs),flow:i(ws),lazy:{},string:i(_s),text:i(zs)};return r;function i(o){return a;function a(s){return Es(r,o,s)}}}function yi(e){for(;!Xn(e););return e}var As=/[\0\t\n\r]/g;function bi(){let e=1,t="",n=true,r;return i;function i(o,a,s){let l=[],c,u,p,f,d;for(o=t+(typeof o=="string"?o.toString():new TextDecoder(a||void 0).decode(o)),p=0,t="",n&&(o.charCodeAt(0)===65279&&p++,n=void 0);p<o.length;){if(As.lastIndex=p,c=As.exec(o),f=c&&c.index!==void 0?c.index:o.length,d=o.charCodeAt(f),!c){t=o.slice(p);break}if(d===10&&p===f&&r)l.push(-3),r=void 0;else switch(r&&(l.push(-5),r=void 0),p<f&&(l.push(o.slice(p,f)),e+=f-p),d){case 0:{l.push(65533),e++;break}case 9:{for(u=Math.ceil(e/4)*4,l.push(-2);e++<u;)l.push(-1);break}case 10:{l.push(-4),e=1;break}default:r=true,e=1;}p=f+1;}return s&&(r&&l.push(-5),t&&l.push(t),l.push(null)),l}}var ud=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function Is(e){return e.replace(ud,pd)}function pd(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let i=n.charCodeAt(1),o=i===120||i===88;return $n(n.slice(o?2:1),o?16:10)}return It(n)||e}var Ps={}.hasOwnProperty;function xi(e,t,n){return t&&typeof t=="object"&&(n=t,t=void 0),fd(n)(yi(vi(n).document().write(bi()(e,t,true))))}function fd(e){let t={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:o(yn),autolinkProtocol:W,autolinkEmail:W,atxHeading:o(Ht),blockQuote:o(Le),characterEscape:W,characterReference:W,codeFenced:o(je),codeFencedFenceInfo:a,codeFencedFenceMeta:a,codeIndented:o(je,a),codeText:o($e,a),codeTextData:W,data:W,codeFlowValue:W,definition:o(Vt),definitionDestinationString:a,definitionLabelString:a,definitionTitleString:a,emphasis:o(xr),hardBreakEscape:o(jt),hardBreakTrailing:o(jt),htmlFlow:o(Ct,a),htmlFlowData:W,htmlText:o(Ct,a),htmlTextData:W,image:o(lt),label:a,link:o(yn),listItem:o(ct),listItemValue:f,listOrdered:o($t,p),listUnordered:o($t),paragraph:o(ut),reference:g,referenceString:a,resourceDestinationString:a,resourceTitleString:a,setextHeading:o(Ht),strong:o(Wt),thematicBreak:o(kr)},exit:{atxHeading:l(),atxHeadingSequence:D,autolink:l(),autolinkEmail:Je,autolinkProtocol:pe,blockQuote:l(),characterEscapeValue:w,characterReferenceMarkerHexadecimal:te,characterReferenceMarkerNumeric:te,characterReferenceValue:ue,characterReference:Fe,codeFenced:l(k),codeFencedFence:y,codeFencedFenceInfo:d,codeFencedFenceMeta:m,codeFlowValue:w,codeIndented:l(b),codeText:l(q),codeTextData:w,data:w,definition:l(),definitionDestinationString:N,definitionLabelString:z,definitionTitleString:S,emphasis:l(),hardBreakEscape:l(X),hardBreakTrailing:l(X),htmlFlow:l(R),htmlFlowData:w,htmlText:l(H),htmlTextData:w,image:l(ne),label:de,labelText:xe,lineEnding:J,link:l(Q),listItem:l(),listOrdered:l(),listUnordered:l(),paragraph:l(),referenceString:O,resourceDestinationString:h,resourceTitleString:ce,resource:Se,setextHeading:l(V),setextHeadingLineSequence:M,setextHeadingText:_,strong:l(),thematicBreak:l()}};Ls(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(C){let I={type:"root",children:[]},K={stack:[I],tokenStack:[],config:t,enter:s,exit:c,buffer:a,resume:u,data:n},x=[],E=-1;for(;++E<C.length;)if(C[E][1].type==="listOrdered"||C[E][1].type==="listUnordered")if(C[E][0]==="enter")x.push(E);else {let T=x.pop();E=i(C,T,E);}for(E=-1;++E<C.length;){let T=t[C[E][0]];Ps.call(T,C[E][1].type)&&T[C[E][1].type].call(Object.assign({sliceSerialize:C[E][2].sliceSerialize},K),C[E][1]);}if(K.tokenStack.length>0){let T=K.tokenStack[K.tokenStack.length-1];(T[1]||Ts).call(K,void 0,T[0]);}for(I.position={start:it(C.length>0?C[0][1].start:{line:1,column:1,offset:0}),end:it(C.length>0?C[C.length-2][1].end:{line:1,column:1,offset:0})},E=-1;++E<t.transforms.length;)I=t.transforms[E](I)||I;return I}function i(C,I,K){let x=I-1,E=-1,T=false,L,F,Y,me;for(;++x<=K;){let ee=C[x];switch(ee[1].type){case "listUnordered":case "listOrdered":case "blockQuote":{ee[0]==="enter"?E++:E--,me=void 0;break}case "lineEndingBlank":{ee[0]==="enter"&&(L&&!me&&!E&&!Y&&(Y=x),me=void 0);break}case "linePrefix":case "listItemValue":case "listItemMarker":case "listItemPrefix":case "listItemPrefixWhitespace":break;default:me=void 0;}if(!E&&ee[0]==="enter"&&ee[1].type==="listItemPrefix"||E===-1&&ee[0]==="exit"&&(ee[1].type==="listUnordered"||ee[1].type==="listOrdered")){if(L){let Ce=x;for(F=void 0;Ce--;){let ve=C[Ce];if(ve[1].type==="lineEnding"||ve[1].type==="lineEndingBlank"){if(ve[0]==="exit")continue;F&&(C[F][1].type="lineEndingBlank",T=true),ve[1].type="lineEnding",F=Ce;}else if(!(ve[1].type==="linePrefix"||ve[1].type==="blockQuotePrefix"||ve[1].type==="blockQuotePrefixWhitespace"||ve[1].type==="blockQuoteMarker"||ve[1].type==="listItemIndent"))break}Y&&(!F||Y<F)&&(L._spread=true),L.end=Object.assign({},F?C[F][1].start:ee[1].end),C.splice(F||x,0,["exit",L,ee[2]]),x++,K++;}if(ee[1].type==="listItemPrefix"){let Ce={type:"listItem",_spread:false,start:Object.assign({},ee[1].start),end:void 0};L=Ce,C.splice(x,0,["enter",Ce,ee[2]]),x++,K++,Y=void 0,me=true;}}}return C[I][1]._spread=T,K}function o(C,I){return K;function K(x){s.call(this,C(x),x),I&&I.call(this,x);}}function a(){this.stack.push({type:"fragment",children:[]});}function s(C,I,K){this.stack[this.stack.length-1].children.push(C),this.stack.push(C),this.tokenStack.push([I,K||void 0]),C.position={start:it(I.start),end:void 0};}function l(C){return I;function I(K){C&&C.call(this,K),c.call(this,K);}}function c(C,I){let K=this.stack.pop(),x=this.tokenStack.pop();if(x)x[0].type!==C.type&&(I?I.call(this,C,x[0]):(x[1]||Ts).call(this,C,x[0]));else throw new Error("Cannot close `"+C.type+"` ("+tt({start:C.start,end:C.end})+"): it\u2019s not open");K.position.end=it(C.end);}function u(){return ht(this.stack.pop())}function p(){this.data.expectingFirstListItemValue=true;}function f(C){if(this.data.expectingFirstListItemValue){let I=this.stack[this.stack.length-2];I.start=Number.parseInt(this.sliceSerialize(C),10),this.data.expectingFirstListItemValue=void 0;}}function d(){let C=this.resume(),I=this.stack[this.stack.length-1];I.lang=C;}function m(){let C=this.resume(),I=this.stack[this.stack.length-1];I.meta=C;}function y(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=true);}function k(){let C=this.resume(),I=this.stack[this.stack.length-1];I.value=C.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0;}function b(){let C=this.resume(),I=this.stack[this.stack.length-1];I.value=C.replace(/(\r?\n|\r)$/g,"");}function z(C){let I=this.resume(),K=this.stack[this.stack.length-1];K.label=I,K.identifier=we(this.sliceSerialize(C)).toLowerCase();}function S(){let C=this.resume(),I=this.stack[this.stack.length-1];I.title=C;}function N(){let C=this.resume(),I=this.stack[this.stack.length-1];I.url=C;}function D(C){let I=this.stack[this.stack.length-1];if(!I.depth){let K=this.sliceSerialize(C).length;I.depth=K;}}function _(){this.data.setextHeadingSlurpLineEnding=true;}function M(C){let I=this.stack[this.stack.length-1];I.depth=this.sliceSerialize(C).codePointAt(0)===61?1:2;}function V(){this.data.setextHeadingSlurpLineEnding=void 0;}function W(C){let K=this.stack[this.stack.length-1].children,x=K[K.length-1];(!x||x.type!=="text")&&(x=wr(),x.position={start:it(C.start),end:void 0},K.push(x)),this.stack.push(x);}function w(C){let I=this.stack.pop();I.value+=this.sliceSerialize(C),I.position.end=it(C.end);}function J(C){let I=this.stack[this.stack.length-1];if(this.data.atHardBreak){let K=I.children[I.children.length-1];K.position.end=it(C.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(I.type)&&(W.call(this,C),w.call(this,C));}function X(){this.data.atHardBreak=true;}function R(){let C=this.resume(),I=this.stack[this.stack.length-1];I.value=C;}function H(){let C=this.resume(),I=this.stack[this.stack.length-1];I.value=C;}function q(){let C=this.resume(),I=this.stack[this.stack.length-1];I.value=C;}function Q(){let C=this.stack[this.stack.length-1];if(this.data.inReference){let I=this.data.referenceType||"shortcut";C.type+="Reference",C.referenceType=I,delete C.url,delete C.title;}else delete C.identifier,delete C.label;this.data.referenceType=void 0;}function ne(){let C=this.stack[this.stack.length-1];if(this.data.inReference){let I=this.data.referenceType||"shortcut";C.type+="Reference",C.referenceType=I,delete C.url,delete C.title;}else delete C.identifier,delete C.label;this.data.referenceType=void 0;}function xe(C){let I=this.sliceSerialize(C),K=this.stack[this.stack.length-2];K.label=Is(I),K.identifier=we(I).toLowerCase();}function de(){let C=this.stack[this.stack.length-1],I=this.resume(),K=this.stack[this.stack.length-1];if(this.data.inReference=true,K.type==="link"){let x=C.children;K.children=x;}else K.alt=I;}function h(){let C=this.resume(),I=this.stack[this.stack.length-1];I.url=C;}function ce(){let C=this.resume(),I=this.stack[this.stack.length-1];I.title=C;}function Se(){this.data.inReference=void 0;}function g(){this.data.referenceType="collapsed";}function O(C){let I=this.resume(),K=this.stack[this.stack.length-1];K.label=I,K.identifier=we(this.sliceSerialize(C)).toLowerCase(),this.data.referenceType="full";}function te(C){this.data.characterReferenceType=C.type;}function ue(C){let I=this.sliceSerialize(C),K=this.data.characterReferenceType,x;K?(x=$n(I,K==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):x=It(I);let E=this.stack[this.stack.length-1];E.value+=x;}function Fe(C){let I=this.stack.pop();I.position.end=it(C.end);}function pe(C){w.call(this,C);let I=this.stack[this.stack.length-1];I.url=this.sliceSerialize(C);}function Je(C){w.call(this,C);let I=this.stack[this.stack.length-1];I.url="mailto:"+this.sliceSerialize(C);}function Le(){return {type:"blockquote",children:[]}}function je(){return {type:"code",lang:null,meta:null,value:""}}function $e(){return {type:"inlineCode",value:""}}function Vt(){return {type:"definition",identifier:"",label:null,title:null,url:""}}function xr(){return {type:"emphasis",children:[]}}function Ht(){return {type:"heading",depth:0,children:[]}}function jt(){return {type:"break"}}function Ct(){return {type:"html",value:""}}function lt(){return {type:"image",title:null,url:"",alt:null}}function yn(){return {type:"link",title:null,url:"",children:[]}}function $t(C){return {type:"list",ordered:C.type==="listOrdered",start:null,spread:C._spread,children:[]}}function ct(C){return {type:"listItem",spread:C._spread,checked:null,children:[]}}function ut(){return {type:"paragraph",children:[]}}function Wt(){return {type:"strong",children:[]}}function wr(){return {type:"text",value:""}}function kr(){return {type:"thematicBreak"}}}function it(e){return {line:e.line,column:e.column,offset:e.offset}}function Ls(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?Ls(e,r):dd(e,r);}}function dd(e,t){let n;for(n in t)if(Ps.call(t,n))switch(n){case "canContainEols":{let r=t[n];r&&e[n].push(...r);break}case "transforms":{let r=t[n];r&&e[n].push(...r);break}case "enter":case "exit":{let r=t[n];r&&Object.assign(e[n],r);break}}}function Ts(e,t){throw e?new Error("Cannot close `"+e.type+"` ("+tt({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+tt({start:t.start,end:t.end})+") is open"):new Error("Cannot close document, a token (`"+t.type+"`, "+tt({start:t.start,end:t.end})+") is still open")}function tr(e){let t=this;t.parser=n;function n(r){return xi(r,{...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})}}function Ms(e,t){let n={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),true)};return e.patch(t,n),e.applyData(t,n)}function Ns(e,t){let n={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:"text",value:`
`}]}function Rs(e,t){let n=t.value?t.value+`
`:"",r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=["language-"+i[0]]);let o={type:"element",tagName:"code",properties:r,children:[{type:"text",value:n}]};return t.meta&&(o.data={meta:t.meta}),e.patch(t,o),o=e.applyData(t,o),o={type:"element",tagName:"pre",properties:{},children:[o]},e.patch(t,o),o}function Ds(e,t){let n={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Os(e,t){let n={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Fs(e,t){let n=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=String(t.identifier).toUpperCase(),i=Pe(r.toLowerCase()),o=e.footnoteOrder.indexOf(r),a,s=e.footnoteCounts.get(r);s===void 0?(s=0,e.footnoteOrder.push(r),a=e.footnoteOrder.length):a=o+1,s+=1,e.footnoteCounts.set(r,s);let l={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+i,id:n+"fnref-"+i+(s>1?"-"+s:""),dataFootnoteRef:true,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(a)}]};e.patch(t,l);let c={type:"element",tagName:"sup",properties:{},children:[l]};return e.patch(t,c),e.applyData(t,c)}function Us(e,t){let n={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Bs(e,t){if(e.options.allowDangerousHtml){let n={type:"raw",value:t.value};return e.patch(t,n),e.applyData(t,n)}}function nr(e,t){let n=t.referenceType,r="]";if(n==="collapsed"?r+="[]":n==="full"&&(r+="["+(t.label||t.identifier)+"]"),t.type==="imageReference")return [{type:"text",value:"!["+t.alt+r}];let i=e.all(t),o=i[0];o&&o.type==="text"?o.value="["+o.value:i.unshift({type:"text",value:"["});let a=i[i.length-1];return a&&a.type==="text"?a.value+=r:i.push({type:"text",value:r}),i}function Vs(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return nr(e,t);let i={src:Pe(r.url||""),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"img",properties:i,children:[]};return e.patch(t,o),e.applyData(t,o)}function Hs(e,t){let n={src:Pe(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"img",properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function js(e,t){let n={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,n);let r={type:"element",tagName:"code",properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function $s(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return nr(e,t);let i={href:Pe(r.url||"")};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"a",properties:i,children:e.all(t)};return e.patch(t,o),e.applyData(t,o)}function Ws(e,t){let n={href:Pe(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"a",properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function qs(e,t,n){let r=e.all(t),i=n?md(n):Ks(t),o={},a=[];if(typeof t.checked=="boolean"){let u=r[0],p;u&&u.type==="element"&&u.tagName==="p"?p=u:(p={type:"element",tagName:"p",properties:{},children:[]},r.unshift(p)),p.children.length>0&&p.children.unshift({type:"text",value:" "}),p.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:true},children:[]}),o.className=["task-list-item"];}let s=-1;for(;++s<r.length;){let u=r[s];(i||s!==0||u.type!=="element"||u.tagName!=="p")&&a.push({type:"text",value:`
`}),u.type==="element"&&u.tagName==="p"&&!i?a.push(...u.children):a.push(u);}let l=r[r.length-1];l&&(i||l.type!=="element"||l.tagName!=="p")&&a.push({type:"text",value:`
`});let c={type:"element",tagName:"li",properties:o,children:a};return e.patch(t,c),e.applyData(t,c)}function md(e){let t=false;if(e.type==="list"){t=e.spread||false;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=Ks(n[r]);}return t}function Ks(e){let t=e.spread;return t??e.children.length>1}function Ys(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start=="number"&&t.start!==1&&(n.start=t.start);++i<r.length;){let a=r[i];if(a.type==="element"&&a.tagName==="li"&&a.properties&&Array.isArray(a.properties.className)&&a.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}let o={type:"element",tagName:t.ordered?"ol":"ul",properties:n,children:e.wrap(r,true)};return e.patch(t,o),e.applyData(t,o)}function Gs(e,t){let n={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Xs(e,t){let n={type:"root",children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function Js(e,t){let n={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Qs(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let a={type:"element",tagName:"thead",properties:{},children:e.wrap([r],true)};e.patch(t.children[0],a),i.push(a);}if(n.length>0){let a={type:"element",tagName:"tbody",properties:{},children:e.wrap(n,true)},s=At(t.children[1]),l=Vn(t.children[t.children.length-1]);s&&l&&(a.position={start:s,end:l}),i.push(a);}let o={type:"element",tagName:"table",properties:{},children:e.wrap(i,true)};return e.patch(t,o),e.applyData(t,o)}function Zs(e,t,n){let r=n?n.children:void 0,o=(r?r.indexOf(t):1)===0?"th":"td",a=n&&n.type==="table"?n.align:void 0,s=a?a.length:t.children.length,l=-1,c=[];for(;++l<s;){let p=t.children[l],f={},d=a?a[l]:void 0;d&&(f.align=d);let m={type:"element",tagName:o,properties:f,children:[]};p&&(m.children=e.all(p),e.patch(p,m),m=e.applyData(p,m)),c.push(m);}let u={type:"element",tagName:"tr",properties:{},children:e.wrap(c,true)};return e.patch(t,u),e.applyData(t,u)}function el(e,t){let n={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function nl(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,o=[];for(;r;)o.push(tl(t.slice(i,r.index),i>0,true),r[0]),i=r.index+r[0].length,r=n.exec(t);return o.push(tl(t.slice(i),i>0,false)),o.join("")}function tl(e,t,n){let r=0,i=e.length;if(t){let o=e.codePointAt(r);for(;o===9||o===32;)r++,o=e.codePointAt(r);}if(n){let o=e.codePointAt(i-1);for(;o===9||o===32;)i--,o=e.codePointAt(i-1);}return i>r?e.slice(r,i):""}function rl(e,t){let n={type:"text",value:nl(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function il(e,t){let n={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var ol={blockquote:Ms,break:Ns,code:Rs,delete:Ds,emphasis:Os,footnoteReference:Fs,heading:Us,html:Bs,imageReference:Vs,image:Hs,inlineCode:js,linkReference:$s,link:Ws,listItem:qs,list:Ys,paragraph:Gs,root:Xs,strong:Js,table:Qs,tableCell:el,tableRow:Zs,text:rl,thematicBreak:il,toml:rr,yaml:rr,definition:rr,footnoteDefinition:rr};function rr(){}var{defineProperty:yd}=Object,pl=typeof self=="object"?self:globalThis,al=(e,t)=>{switch(e){case "Function":case "SharedWorker":case "Worker":case "eval":case "setInterval":case "setTimeout":throw new TypeError("unable to deserialize "+e)}return new pl[e](t)},bd=(e,t)=>{let n=(i,o)=>(e.set(o,i),i),r=i=>{if(e.has(i))return e.get(i);let[o,a]=t[i];switch(o){case 0:case  -1:return n(a,i);case 1:{let s=n([],i);for(let l of a)s.push(r(l));return s}case 2:{let s=n({},i);for(let[l,c]of a){let u=r(l),p=r(c);u==="__proto__"?yd(s,u,{value:p,configurable:true,enumerable:true,writable:true}):s[u]=p;}return s}case 3:return n(new Date(a),i);case 4:{let{source:s,flags:l}=a;return n(new RegExp(s,l),i)}case 5:{let s=n(new Map,i);for(let[l,c]of a)s.set(r(l),r(c));return s}case 6:{let s=n(new Set,i);for(let l of a)s.add(r(l));return s}case 7:{let{name:s,message:l}=a;return n(typeof pl[s]=="function"?al(s,l):new Error(l),i)}case 8:return n(BigInt(a),i);case "BigInt":return n(Object(BigInt(a)),i);case "ArrayBuffer":return n(new Uint8Array(a).buffer,a);case "DataView":{let{buffer:s}=new Uint8Array(a);return n(new DataView(s),a)}case "-0":return  -0}return n(al(o,a),i)};return r},_i=e=>bd(new Map,e)(0);var wt="",{toString:xd}={},{keys:wd,is:kd}=Object,fn=e=>{let t=typeof e;if(t!=="object"||!e)return [0,t];let n=xd.call(e).slice(8,-1);switch(n){case "Array":return [1,wt];case "Object":return [2,wt];case "Date":return [3,wt];case "RegExp":return [4,wt];case "Map":return [5,wt];case "Set":return [6,wt];case "DataView":return [1,n]}return n.includes("Array")?[1,n]:e instanceof Error?[7,e.name||"Error"]:[2,n]},or=([e,t])=>e===0&&(t==="function"||t==="symbol"),_d=(e,t,n,r)=>{let i=(a,s)=>{let l=r.push(a)-1;return n.set(s,l),l},o=a=>{if(n.has(a))return n.get(a);let[s,l]=fn(a);switch(s){case 0:{let u=a;switch(l){case "bigint":s=8,u=a.toString();break;case "number":if(!a&&kd(a,-0))return r.push(["-0"])-1;break;case "function":case "symbol":if(e)throw new TypeError("unable to serialize "+l);u=null;break;case "undefined":return i([-1],a)}return i([s,u],a)}case 1:{if(l){let f=a;return l==="DataView"?f=new Uint8Array(a.buffer):l==="ArrayBuffer"&&(f=new Uint8Array(a)),i([l,[...f]],a)}let u=[],p=i([s,u],a);for(let f of a)u.push(o(f));return p}case 2:{if(l)switch(l){case "BigInt":return i([l,a.toString()],a);case "Boolean":case "Number":case "String":return i([l,a.valueOf()],a)}if(t&&"toJSON"in a)return o(a.toJSON());let u=[],p=i([s,u],a);for(let f of wd(a))(e||!or(fn(a[f])))&&u.push([o(f),o(a[f])]);return p}case 3:return i([s,isNaN(a.getTime())?wt:a.toISOString()],a);case 4:{let{source:u,flags:p}=a;return i([s,{source:u,flags:p}],a)}case 5:{let u=[],p=i([s,u],a);for(let[f,d]of a)(e||!(or(fn(f))||or(fn(d))))&&u.push([o(f),o(d)]);return p}case 6:{let u=[],p=i([s,u],a);for(let f of a)(e||!or(fn(f)))&&u.push(o(f));return p}}let{message:c}=a;return i([s,{name:l,message:c}],a)};return o},zi=(e,{json:t,lossy:n}={})=>{let r=[];return _d(!(t||n),!!t,new Map,r)(e),r};var Tt=typeof structuredClone=="function"?(e,t)=>t&&("json"in t||"lossy"in t)?_i(zi(e,t)):structuredClone(e):(e,t)=>_i(zi(e,t));function zd(e,t){let n=[{type:"text",value:"\u21A9"}];return t>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),n}function Sd(e,t){return "Back to reference "+(e+1)+(t>1?"-"+t:"")}function fl(e){let t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",n=e.options.footnoteBackContent||zd,r=e.options.footnoteBackLabel||Sd,i=e.options.footnoteLabel||"Footnotes",o=e.options.footnoteLabelTagName||"h2",a=e.options.footnoteLabelProperties||{className:["sr-only"]},s=[],l=-1;for(;++l<e.footnoteOrder.length;){let c=e.footnoteById.get(e.footnoteOrder[l]);if(!c)continue;let u=e.all(c),p=String(c.identifier).toUpperCase(),f=Pe(p.toLowerCase()),d=0,m=[],y=e.footnoteCounts.get(p);for(;y!==void 0&&++d<=y;){m.length>0&&m.push({type:"text",value:" "});let z=typeof n=="string"?n:n(l,d);typeof z=="string"&&(z={type:"text",value:z}),m.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+f+(d>1?"-"+d:""),dataFootnoteBackref:"",ariaLabel:typeof r=="string"?r:r(l,d),className:["data-footnote-backref"]},children:Array.isArray(z)?z:[z]});}let k=u[u.length-1];if(k&&k.type==="element"&&k.tagName==="p"){let z=k.children[k.children.length-1];z&&z.type==="text"?z.value+=" ":k.children.push({type:"text",value:" "}),k.children.push(...m);}else u.push(...m);let b={type:"element",tagName:"li",properties:{id:t+"fn-"+f},children:e.wrap(u,true)};e.patch(c,b),s.push(b);}if(s.length!==0)return {type:"element",tagName:"section",properties:{dataFootnotes:true,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...Tt(a),id:"footnote-label"},children:[{type:"text",value:i}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(s,true)},{type:"text",value:`
`}]}}var ot=(function(e){if(e==null)return Id;if(typeof e=="function")return ar(e);if(typeof e=="object")return Array.isArray(e)?Cd(e):Ed(e);if(typeof e=="string")return Ad(e);throw new Error("Expected function, string, or object as test")});function Cd(e){let t=[],n=-1;for(;++n<e.length;)t[n]=ot(e[n]);return ar(r);function r(...i){let o=-1;for(;++o<t.length;)if(t[o].apply(this,i))return  true;return  false}}function Ed(e){let t=e;return ar(n);function n(r){let i=r,o;for(o in e)if(i[o]!==t[o])return  false;return  true}}function Ad(e){return ar(t);function t(n){return n&&n.type===e}}function ar(e){return t;function t(n,r,i){return !!(Td(n)&&e.call(this,n,typeof r=="number"?r:void 0,i||void 0))}}function Id(){return  true}function Td(e){return e!==null&&typeof e=="object"&&"type"in e}var dl=[],sr=true,kt=false,lr="skip";function dn(e,t,n,r){let i;typeof t=="function"&&typeof n!="function"?(r=n,n=t):i=t;let o=ot(i),a=r?-1:1;s(e,void 0,[])();function s(l,c,u){let p=l&&typeof l=="object"?l:{};if(typeof p.type=="string"){let d=typeof p.tagName=="string"?p.tagName:typeof p.name=="string"?p.name:void 0;Object.defineProperty(f,"name",{value:"node ("+(l.type+(d?"<"+d+">":""))+")"});}return f;function f(){let d=dl,m,y,k;if((!t||o(l,c,u[u.length-1]||void 0))&&(d=Pd(n(l,u)),d[0]===kt))return d;if("children"in l&&l.children){let b=l;if(b.children&&d[0]!==lr)for(y=(r?b.children.length:-1)+a,k=u.concat(b);y>-1&&y<b.children.length;){let z=b.children[y];if(m=s(z,y,k)(),m[0]===kt)return m;y=typeof m[1]=="number"?m[1]:y+a;}}return d}}}function Pd(e){return Array.isArray(e)?e:typeof e=="number"?[sr,e]:e==null?dl:[e]}function _t(e,t,n,r){let i,o,a;typeof t=="function"&&typeof n!="function"?(o=void 0,a=t,i=n):(o=t,a=n,i=r),dn(e,o,s,i);function s(l,c){let u=c[c.length-1],p=u?u.children.indexOf(l):void 0;return a(l,p,u)}}var Si={}.hasOwnProperty,Ld={};function hl(e,t){let n=t||Ld,r=new Map,i=new Map,o=new Map,a={...ol,...n.handlers},s={all:c,applyData:Nd,definitionById:r,footnoteById:i,footnoteCounts:o,footnoteOrder:[],handlers:a,one:l,options:n,patch:Md,wrap:Dd};return _t(e,function(u){if(u.type==="definition"||u.type==="footnoteDefinition"){let p=u.type==="definition"?r:i,f=String(u.identifier).toUpperCase();p.has(f)||p.set(f,u);}}),s;function l(u,p){let f=u.type,d=s.handlers[f];if(Si.call(s.handlers,f)&&d)return d(s,u,p);if(s.options.passThrough&&s.options.passThrough.includes(f)){if("children"in u){let{children:y,...k}=u,b=Tt(k);return b.children=s.all(u),b}return Tt(u)}return (s.options.unknownHandler||Rd)(s,u,p)}function c(u){let p=[];if("children"in u){let f=u.children,d=-1;for(;++d<f.length;){let m=s.one(f[d],u);if(m){if(d&&f[d-1].type==="break"&&(!Array.isArray(m)&&m.type==="text"&&(m.value=ml(m.value)),!Array.isArray(m)&&m.type==="element")){let y=m.children[0];y&&y.type==="text"&&(y.value=ml(y.value));}Array.isArray(m)?p.push(...m):p.push(m);}}}return p}}function Md(e,t){e.position&&(t.position=Jr(e));}function Nd(e,t){let n=t;if(e&&e.data){let r=e.data.hName,i=e.data.hChildren,o=e.data.hProperties;if(typeof r=="string")if(n.type==="element")n.tagName=r;else {let a="children"in n?n.children:[n];n={type:"element",tagName:r,properties:{},children:a};}n.type==="element"&&o&&Object.assign(n.properties,Tt(o)),"children"in n&&n.children&&i!==null&&i!==void 0&&(n.children=i);}return n}function Rd(e,t){let n=t.data||{},r="value"in t&&!(Si.call(n,"hProperties")||Si.call(n,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Dd(e,t){let n=[],r=-1;for(t&&n.push({type:"text",value:`
`});++r<e.length;)r&&n.push({type:"text",value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:"text",value:`
`}),n}function ml(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function cr(e,t){let n=hl(e,t),r=n.one(e,void 0),i=fl(n),o=Array.isArray(r)?{type:"root",children:r}:r||{type:"root",children:[]};return i&&(o.children.push({type:"text",value:`
`},i)),o}function ur(e,t){return e&&"run"in e?async function(n,r){let i=cr(n,{file:r,...t});await e.run(i,r);}:function(n,r){return cr(n,{file:r,...e||t})}}function Ci(e){if(e)throw e}var dr=Mo(zl());function mn(e){if(typeof e!="object"||e===null)return  false;let t=Object.getPrototypeOf(e);return (t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function Ei(){let e=[],t={run:n,use:r};return t;function n(...i){let o=-1,a=i.pop();if(typeof a!="function")throw new TypeError("Expected function as last argument, not "+a);s(null,...i);function s(l,...c){let u=e[++o],p=-1;if(l){a(l);return}for(;++p<i.length;)(c[p]===null||c[p]===void 0)&&(c[p]=i[p]);i=c,u?Sl(u,s)(...c):a(null,...c);}}function r(i){if(typeof i!="function")throw new TypeError("Expected `middelware` to be a function, not "+i);return e.push(i),t}}function Sl(e,t){let n;return r;function r(...a){let s=e.length>a.length,l;s&&a.push(i);try{l=e.apply(this,a);}catch(c){let u=c;if(s&&n)throw u;return i(u)}s||(l&&l.then&&typeof l.then=="function"?l.then(o,i):l instanceof Error?i(l):o(l));}function i(a,...s){n||(n=true,t(a,...s));}function o(a){i(null,a);}}var Re={basename:Od,dirname:Fd,extname:Ud,join:Bd,sep:"/"};function Od(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');hn(e);let n=0,r=-1,i=e.length,o;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else r<0&&(o=true,r=i+1);return r<0?"":e.slice(n,r)}if(t===e)return "";let a=-1,s=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else a<0&&(o=true,a=i+1),s>-1&&(e.codePointAt(i)===t.codePointAt(s--)?s<0&&(r=i):(s=-1,r=a));return n===r?r=a:r<0&&(r=e.length),e.slice(n,r)}function Fd(e){if(hn(e),e.length===0)return ".";let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||(r=true);return t<0?e.codePointAt(0)===47?"/":".":t===1&&e.codePointAt(0)===47?"//":e.slice(0,t)}function Ud(e){hn(e);let t=e.length,n=-1,r=0,i=-1,o=0,a;for(;t--;){let s=e.codePointAt(t);if(s===47){if(a){r=t+1;break}continue}n<0&&(a=true,n=t+1),s===46?i<0?i=t:o!==1&&(o=1):i>-1&&(o=-1);}return i<0||n<0||o===0||o===1&&i===n-1&&i===r+1?"":e.slice(i,n)}function Bd(...e){let t=-1,n;for(;++t<e.length;)hn(e[t]),e[t]&&(n=n===void 0?e[t]:n+"/"+e[t]);return n===void 0?".":Vd(n)}function Vd(e){hn(e);let t=e.codePointAt(0)===47,n=Hd(e,!t);return n.length===0&&!t&&(n="."),n.length>0&&e.codePointAt(e.length-1)===47&&(n+="/"),t?"/"+n:n}function Hd(e,t){let n="",r=0,i=-1,o=0,a=-1,s,l;for(;++a<=e.length;){if(a<e.length)s=e.codePointAt(a);else {if(s===47)break;s=47;}if(s===47){if(!(i===a-1||o===1))if(i!==a-1&&o===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(l=n.lastIndexOf("/"),l!==n.length-1){l<0?(n="",r=0):(n=n.slice(0,l),r=n.length-1-n.lastIndexOf("/")),i=a,o=0;continue}}else if(n.length>0){n="",r=0,i=a,o=0;continue}}t&&(n=n.length>0?n+"/..":"..",r=2);}else n.length>0?n+="/"+e.slice(i+1,a):n=e.slice(i+1,a),r=a-i-1;i=a,o=0;}else s===46&&o>-1?o++:o=-1;}return n}function hn(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}var Cl={cwd:jd};function jd(){return "/"}function Pt(e){return !!(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function El(e){if(typeof e=="string")e=new URL(e);else if(!Pt(e)){let t=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if(e.protocol!=="file:"){let t=new TypeError("The URL must be of scheme file");throw t.code="ERR_INVALID_URL_SCHEME",t}return $d(e)}function $d(e){if(e.hostname!==""){let r=new TypeError('File URL host must be "localhost" or empty on darwin');throw r.code="ERR_INVALID_FILE_URL_HOST",r}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let r=t.codePointAt(n+2);if(r===70||r===102){let i=new TypeError("File URL path must not include encoded / characters");throw i.code="ERR_INVALID_FILE_URL_PATH",i}}return decodeURIComponent(t)}var Ai=["history","path","basename","stem","extname","dirname"],zt=class{constructor(t){let n;t?Pt(t)?n={path:t}:typeof t=="string"||Wd(t)?n={value:t}:n=t:n={},this.cwd="cwd"in n?"":Cl.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let r=-1;for(;++r<Ai.length;){let o=Ai[r];o in n&&n[o]!==void 0&&n[o]!==null&&(this[o]=o==="history"?[...n[o]]:n[o]);}let i;for(i in n)Ai.includes(i)||(this[i]=n[i]);}get basename(){return typeof this.path=="string"?Re.basename(this.path):void 0}set basename(t){Ti(t,"basename"),Ii(t,"basename"),this.path=Re.join(this.dirname||"",t);}get dirname(){return typeof this.path=="string"?Re.dirname(this.path):void 0}set dirname(t){Al(this.basename,"dirname"),this.path=Re.join(t||"",this.basename);}get extname(){return typeof this.path=="string"?Re.extname(this.path):void 0}set extname(t){if(Ii(t,"extname"),Al(this.dirname,"extname"),t){if(t.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(t.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=Re.join(this.dirname,this.stem+(t||""));}get path(){return this.history[this.history.length-1]}set path(t){Pt(t)&&(t=El(t)),Ti(t,"path"),this.path!==t&&this.history.push(t);}get stem(){return typeof this.path=="string"?Re.basename(this.path,this.extname):void 0}set stem(t){Ti(t,"stem"),Ii(t,"stem"),this.path=Re.join(this.dirname||"",t+(this.extname||""));}fail(t,n,r){let i=this.message(t,n,r);throw i.fatal=true,i}info(t,n,r){let i=this.message(t,n,r);return i.fatal=void 0,i}message(t,n,r){let i=new se(t,n,r);return this.path&&(i.name=this.path+":"+i.name,i.file=this.path),i.fatal=false,this.messages.push(i),i}toString(t){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(t||void 0).decode(this.value)}};function Ii(e,t){if(e&&e.includes(Re.sep))throw new Error("`"+t+"` cannot be a path: did not expect `"+Re.sep+"`")}function Ti(e,t){if(!e)throw new Error("`"+t+"` cannot be empty")}function Al(e,t){if(!e)throw new Error("Setting `"+t+"` requires `path` to be set too")}function Wd(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Il=(function(e){let r=this.constructor.prototype,i=r[e],o=function(){return i.apply(o,arguments)};return Object.setPrototypeOf(o,r),o});var qd={}.hasOwnProperty,Ni=class e extends Il{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=Ei();}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let r=this.attachers[n];t.use(...r);}return t.data((0, dr.default)(true,{},this.namespace)),t}data(t,n){return typeof t=="string"?arguments.length===2?(Mi("data",this.frozen),this.namespace[t]=n,this):qd.call(this.namespace,t)&&this.namespace[t]||void 0:t?(Mi("data",this.frozen),this.namespace=t,this):this.namespace}freeze(){if(this.frozen)return this;let t=this;for(;++this.freezeIndex<this.attachers.length;){let[n,...r]=this.attachers[this.freezeIndex];if(r[0]===false)continue;r[0]===true&&(r[0]=void 0);let i=n.call(t,...r);typeof i=="function"&&this.transformers.use(i);}return this.frozen=true,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(t){this.freeze();let n=fr(t),r=this.parser||this.Parser;return Pi("parse",r),r(String(n),n)}process(t,n){let r=this;return this.freeze(),Pi("process",this.parser||this.Parser),Li("process",this.compiler||this.Compiler),n?i(void 0,n):new Promise(i);function i(o,a){let s=fr(t),l=r.parse(s);r.run(l,s,function(u,p,f){if(u||!p||!f)return c(u);let d=p,m=r.stringify(d,f);Yd(m)?f.value=m:f.result=m,c(u,f);});function c(u,p){u||!p?a(u):o?o(p):n(void 0,p);}}}processSync(t){let n=false,r;return this.freeze(),Pi("processSync",this.parser||this.Parser),Li("processSync",this.compiler||this.Compiler),this.process(t,i),Pl("processSync","process",n),r;function i(o,a){n=true,Ci(o),r=a;}}run(t,n,r){Tl(t),this.freeze();let i=this.transformers;return !r&&typeof n=="function"&&(r=n,n=void 0),r?o(void 0,r):new Promise(o);function o(a,s){let l=fr(n);i.run(t,l,c);function c(u,p,f){let d=p||t;u?s(u):a?a(d):r(void 0,d,f);}}}runSync(t,n){let r=false,i;return this.run(t,n,o),Pl("runSync","run",r),i;function o(a,s){Ci(a),i=s,r=true;}}stringify(t,n){this.freeze();let r=fr(n),i=this.compiler||this.Compiler;return Li("stringify",i),Tl(t),i(t,r)}use(t,...n){let r=this.attachers,i=this.namespace;if(Mi("use",this.frozen),t!=null)if(typeof t=="function")l(t,n);else if(typeof t=="object")Array.isArray(t)?s(t):a(t);else throw new TypeError("Expected usable value, not `"+t+"`");return this;function o(c){if(typeof c=="function")l(c,[]);else if(typeof c=="object")if(Array.isArray(c)){let[u,...p]=c;l(u,p);}else a(c);else throw new TypeError("Expected usable value, not `"+c+"`")}function a(c){if(!("plugins"in c)&&!("settings"in c))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");s(c.plugins),c.settings&&(i.settings=(0, dr.default)(true,i.settings,c.settings));}function s(c){let u=-1;if(c!=null)if(Array.isArray(c))for(;++u<c.length;){let p=c[u];o(p);}else throw new TypeError("Expected a list of plugins, not `"+c+"`")}function l(c,u){let p=-1,f=-1;for(;++p<r.length;)if(r[p][0]===c){f=p;break}if(f===-1)r.push([c,...u]);else if(u.length>0){let[d,...m]=u,y=r[f][1];mn(y)&&mn(d)&&(d=(0, dr.default)(true,y,d)),r[f]=[c,d,...m];}}}},Ri=new Ni().freeze();function Pi(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function Li(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function Mi(e,t){if(t)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function Tl(e){if(!mn(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function Pl(e,t,n){if(!n)throw new Error("`"+e+"` finished async. Use `"+t+"` instead")}function fr(e){return Kd(e)?e:new zt(e)}function Kd(e){return !!(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function Yd(e){return typeof e=="string"||Gd(e)}function Gd(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Xd="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",Ll=[],Ml={allowDangerousHtml:true},Jd=/^(https?|ircs?|mailto|xmpp)$/i,Qd=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function Di(e){let t=Zd(e),n=em(e);return tm(t.runSync(t.parse(n),n),e)}function Zd(e){let t=e.rehypePlugins||Ll,n=e.remarkPlugins||Ll,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...Ml}:Ml;return Ri().use(tr).use(n).use(ur,r).use(t)}function em(e){let t=e.children||"",n=new zt;return typeof t=="string"?n.value=t:(void 0),n}function tm(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,o=t.disallowedElements,a=t.skipHtml,s=t.unwrapDisallowed,l=t.urlTransform||Nl;for(let u of Qd)Object.hasOwn(t,u.from)&&(""+u.from+(u.to?"use `"+u.to+"` instead":"remove it")+Xd+u.id,void 0);return t.className&&(e={type:"element",tagName:"div",properties:{className:t.className},children:e.type==="root"?e.children:[e]}),_t(e,c),ei(e,{Fragment:be,components:i,ignoreInvalidStyle:true,jsx:v,jsxs:v,passKeys:true,passNode:true});function c(u,p,f){if(u.type==="raw"&&f&&typeof p=="number")return a?f.children.splice(p,1):f.children[p]={type:"text",value:u.value},p;if(u.type==="element"){let d;for(d in an)if(Object.hasOwn(an,d)&&Object.hasOwn(u.properties,d)){let m=u.properties[d],y=an[d];(y===null||y.includes(u.tagName))&&(u.properties[d]=l(String(m||""),d,u));}}if(u.type==="element"){let d=n?!n.includes(u.tagName):o?o.includes(u.tagName):false;if(!d&&r&&typeof p=="number"&&(d=!r(u,p,f)),d&&f&&typeof p=="number")return s&&u.children?f.children.splice(p,1,...u.children):f.children.splice(p,1),p}}}function Nl(e){let t=e.indexOf(":"),n=e.indexOf("?"),r=e.indexOf("#"),i=e.indexOf("/");return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||Jd.test(e.slice(0,t))?e:""}function Oi(e,t){let n=String(e);if(typeof t!="string")throw new TypeError("Expected character");let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function Fi(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function Ui(e,t,n){let i=ot((n||{}).ignore||[]),o=nm(t),a=-1;for(;++a<o.length;)dn(e,"text",s);function s(c,u){let p=-1,f;for(;++p<u.length;){let d=u[p],m=f?f.children:void 0;if(i(d,m?m.indexOf(d):void 0,f))return;f=d;}if(f)return l(c,u)}function l(c,u){let p=u[u.length-1],f=o[a][0],d=o[a][1],m=0,k=p.children.indexOf(c),b=false,z=[];f.lastIndex=0;let S=f.exec(c.value);for(;S;){let N=S.index,D={index:S.index,input:S.input,stack:[...u,c]},_=d(...S,D);if(typeof _=="string"&&(_=_.length>0?{type:"text",value:_}:void 0),_===false?f.lastIndex=N+1:(m!==N&&z.push({type:"text",value:c.value.slice(m,N)}),Array.isArray(_)?z.push(..._):_&&z.push(_),m=N+S[0].length,b=true),!f.global)break;S=f.exec(c.value);}return b?(m<c.value.length&&z.push({type:"text",value:c.value.slice(m)}),p.children.splice(k,1,...z)):z=[c],k+z.length}}function nm(e){let t=[];if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let i=n[r];t.push([rm(i[0]),im(i[1])]);}return t}function rm(e){return typeof e=="string"?new RegExp(Fi(e),"g"):e}function im(e){return typeof e=="function"?e:function(){return e}}var Bi="phrasing",Vi=["autolink","link","image","label"];function ji(){return {transforms:[um],enter:{literalAutolink:om,literalAutolinkEmail:Hi,literalAutolinkHttp:Hi,literalAutolinkWww:Hi},exit:{literalAutolink:cm,literalAutolinkEmail:lm,literalAutolinkHttp:am,literalAutolinkWww:sm}}}function $i(){return {unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:Bi,notInConstruct:Vi},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:Bi,notInConstruct:Vi},{character:":",before:"[ps]",after:"\\/",inConstruct:Bi,notInConstruct:Vi}]}}function om(e){this.enter({type:"link",title:null,url:"",children:[]},e);}function Hi(e){this.config.enter.autolinkProtocol.call(this,e);}function am(e){this.config.exit.autolinkProtocol.call(this,e);}function sm(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url="http://"+this.sliceSerialize(e);}function lm(e){this.config.exit.autolinkEmail.call(this,e);}function cm(e){this.exit(e);}function um(e){Ui(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,pm],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,fm]],{ignore:["link","linkReference"]});}function pm(e,t,n,r,i){let o="";if(!Rl(i)||(/^w/i.test(t)&&(n=t+n,t="",o="http://"),!dm(n)))return  false;let a=mm(n+r);if(!a[0])return  false;let s={type:"link",title:null,url:o+t+a[0],children:[{type:"text",value:t+a[0]}]};return a[1]?[s,{type:"text",value:a[1]}]:s}function fm(e,t,n,r){return !Rl(r,true)||/[-\d_]$/.test(n)?false:{type:"link",title:null,url:"mailto:"+t+"@"+n,children:[{type:"text",value:t+"@"+n}]}}function dm(e){let t=e.split(".");return !(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function mm(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return [e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(")"),i=Oi(e,"("),o=Oi(e,")");for(;r!==-1&&i>o;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(")"),o++;return [e,n]}function Rl(e,t){let n=e.input.charCodeAt(e.index-1);return (e.index===0||Be(n)||vt(n))&&(!t||n!==47)}Dl.peek=_m;function hm(){this.buffer();}function gm(e){this.enter({type:"footnoteReference",identifier:"",label:""},e);}function vm(){this.buffer();}function ym(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e);}function bm(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=we(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function xm(e){this.exit(e);}function wm(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=we(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function km(e){this.exit(e);}function _m(){return "["}function Dl(e,t,n,r){let i=n.createTracker(r),o=i.move("[^"),a=n.enter("footnoteReference"),s=n.enter("reference");return o+=i.move(n.safe(n.associationId(e),{after:"]",before:o})),s(),a(),o+=i.move("]"),o}function Wi(){return {enter:{gfmFootnoteCallString:hm,gfmFootnoteCall:gm,gfmFootnoteDefinitionLabelString:vm,gfmFootnoteDefinition:ym},exit:{gfmFootnoteCallString:bm,gfmFootnoteCall:xm,gfmFootnoteDefinitionLabelString:wm,gfmFootnoteDefinition:km}}}function qi(e){let t=false;return e&&e.firstLineBlank&&(t=true),{handlers:{footnoteDefinition:n,footnoteReference:Dl},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(r,i,o,a){let s=o.createTracker(a),l=s.move("[^"),c=o.enter("footnoteDefinition"),u=o.enter("label");return l+=s.move(o.safe(o.associationId(r),{before:l,after:"]"})),u(),l+=s.move("]:"),r.children&&r.children.length>0&&(s.shift(4),l+=s.move((t?`
`:" ")+o.indentLines(o.containerFlow(r,s.current()),t?Ol:zm))),c(),l}}function zm(e,t,n){return t===0?e:Ol(e,t,n)}function Ol(e,t,n){return (n?"":"    ")+e}var Sm=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];Fl.peek=Am;function Ki(){return {canContainEols:["delete"],enter:{strikethrough:Cm},exit:{strikethrough:Em}}}function Yi(){return {unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:Sm}],handlers:{delete:Fl}}}function Cm(e){this.enter({type:"delete",children:[]},e);}function Em(e){this.exit(e);}function Fl(e,t,n,r){let i=n.createTracker(r),o=n.enter("strikethrough"),a=i.move("~~");return a+=n.containerPhrasing(e,{...i.current(),before:a,after:"~"}),a+=i.move("~~"),o(),a}function Am(){return "~"}function Im(e){return e.length}function Bl(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||Im,o=[],a=[],s=[],l=[],c=0,u=-1;for(;++u<e.length;){let y=[],k=[],b=-1;for(e[u].length>c&&(c=e[u].length);++b<e[u].length;){let z=Tm(e[u][b]);if(n.alignDelimiters!==false){let S=i(z);k[b]=S,(l[b]===void 0||S>l[b])&&(l[b]=S);}y.push(z);}a[u]=y,s[u]=k;}let p=-1;if(typeof r=="object"&&"length"in r)for(;++p<c;)o[p]=Ul(r[p]);else {let y=Ul(r);for(;++p<c;)o[p]=y;}p=-1;let f=[],d=[];for(;++p<c;){let y=o[p],k="",b="";y===99?(k=":",b=":"):y===108?k=":":y===114&&(b=":");let z=n.alignDelimiters===false?1:Math.max(1,l[p]-k.length-b.length),S=k+"-".repeat(z)+b;n.alignDelimiters!==false&&(z=k.length+z+b.length,z>l[p]&&(l[p]=z),d[p]=z),f[p]=S;}a.splice(1,0,f),s.splice(1,0,d),u=-1;let m=[];for(;++u<a.length;){let y=a[u],k=s[u];p=-1;let b=[];for(;++p<c;){let z=y[p]||"",S="",N="";if(n.alignDelimiters!==false){let D=l[p]-(k[p]||0),_=o[p];_===114?S=" ".repeat(D):_===99?D%2?(S=" ".repeat(D/2+.5),N=" ".repeat(D/2-.5)):(S=" ".repeat(D/2),N=S):N=" ".repeat(D);}n.delimiterStart!==false&&!p&&b.push("|"),n.padding!==false&&!(n.alignDelimiters===false&&z==="")&&(n.delimiterStart!==false||p)&&b.push(" "),n.alignDelimiters!==false&&b.push(S),b.push(z),n.alignDelimiters!==false&&b.push(N),n.padding!==false&&b.push(" "),(n.delimiterEnd!==false||p!==c-1)&&b.push("|");}m.push(n.delimiterEnd===false?b.join("").replace(/ +$/,""):b.join(""));}return m.join(`
`)}function Tm(e){return e==null?"":String(e)}function Ul(e){let t=typeof e=="string"?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function Vl(e,t,n,r){let i=n.enter("blockquote"),o=n.createTracker(r);o.move("> "),o.shift(2);let a=n.indentLines(n.containerFlow(e,o.current()),Pm);return i(),a}function Pm(e,t,n){return ">"+(n?"":" ")+e}function jl(e,t){return Hl(e,t.inConstruct,true)&&!Hl(e,t.notInConstruct,false)}function Hl(e,t,n){if(typeof t=="string"&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return  true;return  false}function Gi(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&jl(n.stack,n.unsafe[i]))return /[ \t]/.test(r.before)?"":" ";return `\\
`}function $l(e,t){let n=String(e),r=n.indexOf(t),i=r,o=0,a=0;if(typeof t!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===i?++o>a&&(a=o):o=1,i=r+t.length,r=n.indexOf(t,i);return a}function Wl(e,t){return !!(t.options.fences===false&&e.value&&!e.lang&&/[^ \r\n]/.test(e.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function ql(e){let t=e.options.fence||"`";if(t!=="`"&&t!=="~")throw new Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function Kl(e,t,n,r){let i=ql(n),o=e.value||"",a=i==="`"?"GraveAccent":"Tilde";if(Wl(e,n)){let p=n.enter("codeIndented"),f=n.indentLines(o,Lm);return p(),f}let s=n.createTracker(r),l=i.repeat(Math.max($l(o,i)+1,3)),c=n.enter("codeFenced"),u=s.move(l);if(e.lang){let p=n.enter(`codeFencedLang${a}`);u+=s.move(n.safe(e.lang,{before:u,after:" ",encode:["`"],...s.current()})),p();}if(e.lang&&e.meta){let p=n.enter(`codeFencedMeta${a}`);u+=s.move(" "),u+=s.move(n.safe(e.meta,{before:u,after:`
`,encode:["`"],...s.current()})),p();}return u+=s.move(`
`),o&&(u+=s.move(o+`
`)),u+=s.move(l),c(),u}function Lm(e,t,n){return (n?"":"    ")+e}function Lt(e){let t=e.options.quote||'"';if(t!=='"'&&t!=="'")throw new Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function Yl(e,t,n,r){let i=Lt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("definition"),s=n.enter("label"),l=n.createTracker(r),c=l.move("[");return c+=l.move(n.safe(n.associationId(e),{before:c,after:"]",...l.current()})),c+=l.move("]: "),s(),!e.url||/[\0- \u007F]/.test(e.url)?(s=n.enter("destinationLiteral"),c+=l.move("<"),c+=l.move(n.safe(e.url,{before:c,after:">",...l.current()})),c+=l.move(">")):(s=n.enter("destinationRaw"),c+=l.move(n.safe(e.url,{before:c,after:e.title?" ":`
`,...l.current()}))),s(),e.title&&(s=n.enter(`title${o}`),c+=l.move(" "+i),c+=l.move(n.safe(e.title,{before:c,after:i,...l.current()})),c+=l.move(i),s()),a(),c}function Gl(e){let t=e.options.emphasis||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function at(e){return "&#x"+e.toString(16).toUpperCase()+";"}function Mt(e,t,n){let r=Ye(e),i=Ye(t);return r===void 0?i===void 0?n==="_"?{inside:true,outside:true}:{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:true}:r===1?i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:false}:i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:false}:{inside:false,outside:false}}Xi.peek=Mm;function Xi(e,t,n,r){let i=Gl(n),o=n.enter("emphasis"),a=n.createTracker(r),s=a.move(i),l=a.move(n.containerPhrasing(e,{after:i,before:s,...a.current()})),c=l.charCodeAt(0),u=Mt(r.before.charCodeAt(r.before.length-1),c,i);u.inside&&(l=at(c)+l.slice(1));let p=l.charCodeAt(l.length-1),f=Mt(r.after.charCodeAt(0),p,i);f.inside&&(l=l.slice(0,-1)+at(p));let d=a.move(i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:u.outside},s+l+d}function Mm(e,t,n){return n.options.emphasis||"*"}function Xl(e,t){let n=false;return _t(e,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return n=true,kt}),!!((!e.depth||e.depth<3)&&ht(e)&&(t.options.setext||n))}function Jl(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),o=n.createTracker(r);if(Xl(e,n)){let u=n.enter("headingSetext"),p=n.enter("phrasing"),f=n.containerPhrasing(e,{...o.current(),before:`
`,after:`
`});return p(),u(),f+`
`+(i===1?"=":"-").repeat(f.length-(Math.max(f.lastIndexOf("\r"),f.lastIndexOf(`
`))+1))}let a="#".repeat(i),s=n.enter("headingAtx"),l=n.enter("phrasing");o.move(a+" ");let c=n.containerPhrasing(e,{before:"# ",after:`
`,...o.current()});return /^[\t ]/.test(c)&&(c=at(c.charCodeAt(0))+c.slice(1)),c=c?a+" "+c:a,n.options.closeAtx&&(c+=" "+a),l(),s(),c}Ji.peek=Nm;function Ji(e){return e.value||""}function Nm(){return "<"}Qi.peek=Rm;function Qi(e,t,n,r){let i=Lt(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("image"),s=n.enter("label"),l=n.createTracker(r),c=l.move("![");return c+=l.move(n.safe(e.alt,{before:c,after:"]",...l.current()})),c+=l.move("]("),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter("destinationLiteral"),c+=l.move("<"),c+=l.move(n.safe(e.url,{before:c,after:">",...l.current()})),c+=l.move(">")):(s=n.enter("destinationRaw"),c+=l.move(n.safe(e.url,{before:c,after:e.title?" ":")",...l.current()}))),s(),e.title&&(s=n.enter(`title${o}`),c+=l.move(" "+i),c+=l.move(n.safe(e.title,{before:c,after:i,...l.current()})),c+=l.move(i),s()),c+=l.move(")"),a(),c}function Rm(){return "!"}Zi.peek=Dm;function Zi(e,t,n,r){let i=e.referenceType,o=n.enter("imageReference"),a=n.enter("label"),s=n.createTracker(r),l=s.move("!["),c=n.safe(e.alt,{before:l,after:"]",...s.current()});l+=s.move(c+"]["),a();let u=n.stack;n.stack=[],a=n.enter("reference");let p=n.safe(n.associationId(e),{before:l,after:"]",...s.current()});return a(),n.stack=u,o(),i==="full"||!c||c!==p?l+=s.move(p+"]"):i==="shortcut"?l=l.slice(0,-1):l+=s.move("]"),l}function Dm(){return "!"}eo.peek=Om;function eo(e,t,n){let r=e.value||"",i="`",o=-1;for(;new RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++o<n.unsafe.length;){let a=n.unsafe[o],s=n.compilePattern(a),l;if(a.atBreak)for(;l=s.exec(r);){let c=l.index;r.charCodeAt(c)===10&&r.charCodeAt(c-1)===13&&c--,r=r.slice(0,c)+" "+r.slice(l.index+1);}}return i+r+i}function Om(){return "`"}function to(e,t){let n=ht(e);return !!(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(n===e.url||"mailto:"+n===e.url)&&/^[a-z][a-z+.-]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}no.peek=Fm;function no(e,t,n,r){let i=Lt(n),o=i==='"'?"Quote":"Apostrophe",a=n.createTracker(r),s,l;if(to(e,n)){let u=n.stack;n.stack=[],s=n.enter("autolink");let p=a.move("<");return p+=a.move(n.containerPhrasing(e,{before:p,after:">",...a.current()})),p+=a.move(">"),s(),n.stack=u,p}s=n.enter("link"),l=n.enter("label");let c=a.move("[");return c+=a.move(n.containerPhrasing(e,{before:c,after:"](",...a.current()})),c+=a.move("]("),l(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),c+=a.move("<"),c+=a.move(n.safe(e.url,{before:c,after:">",...a.current()})),c+=a.move(">")):(l=n.enter("destinationRaw"),c+=a.move(n.safe(e.url,{before:c,after:e.title?" ":")",...a.current()}))),l(),e.title&&(l=n.enter(`title${o}`),c+=a.move(" "+i),c+=a.move(n.safe(e.title,{before:c,after:i,...a.current()})),c+=a.move(i),l()),c+=a.move(")"),s(),c}function Fm(e,t,n){return to(e,n)?"<":"["}ro.peek=Um;function ro(e,t,n,r){let i=e.referenceType,o=n.enter("linkReference"),a=n.enter("label"),s=n.createTracker(r),l=s.move("["),c=n.containerPhrasing(e,{before:l,after:"]",...s.current()});l+=s.move(c+"]["),a();let u=n.stack;n.stack=[],a=n.enter("reference");let p=n.safe(n.associationId(e),{before:l,after:"]",...s.current()});return a(),n.stack=u,o(),i==="full"||!c||c!==p?l+=s.move(p+"]"):i==="shortcut"?l=l.slice(0,-1):l+=s.move("]"),l}function Um(){return "["}function Nt(e){let t=e.options.bullet||"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function Ql(e){let t=Nt(e),n=e.options.bulletOther;if(!n)return t==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw new Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function Zl(e){let t=e.options.bulletOrdered||".";if(t!=="."&&t!==")")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function mr(e){let t=e.options.rule||"*";if(t!=="*"&&t!=="-"&&t!=="_")throw new Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function ec(e,t,n,r){let i=n.enter("list"),o=n.bulletCurrent,a=e.ordered?Zl(n):Nt(n),s=e.ordered?a==="."?")":".":Ql(n),l=t&&n.bulletLastUsed?a===n.bulletLastUsed:false;if(!e.ordered){let u=e.children?e.children[0]:void 0;if((a==="*"||a==="-")&&u&&(!u.children||!u.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(l=true),mr(n)===a&&u){let p=-1;for(;++p<e.children.length;){let f=e.children[p];if(f&&f.type==="listItem"&&f.children&&f.children[0]&&f.children[0].type==="thematicBreak"){l=true;break}}}}l&&(a=s),n.bulletCurrent=a;let c=n.containerFlow(e,r);return n.bulletLastUsed=a,n.bulletCurrent=o,i(),c}function tc(e){let t=e.options.listItemIndent||"one";if(t!=="tab"&&t!=="one"&&t!=="mixed")throw new Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function nc(e,t,n,r){let i=tc(n),o=n.bulletCurrent||Nt(n);t&&t.type==="list"&&t.ordered&&(o=(typeof t.start=="number"&&t.start>-1?t.start:1)+(n.options.incrementListMarker===false?0:t.children.indexOf(e))+o);let a=o.length+1;(i==="tab"||i==="mixed"&&(t&&t.type==="list"&&t.spread||e.spread))&&(a=Math.ceil(a/4)*4);let s=n.createTracker(r);s.move(o+" ".repeat(a-o.length)),s.shift(a);let l=n.enter("listItem"),c=n.indentLines(n.containerFlow(e,s.current()),u);return l(),c;function u(p,f,d){return f?(d?"":" ".repeat(a))+p:(d?o:o+" ".repeat(a-o.length))+p}}function rc(e,t,n,r){let i=n.enter("paragraph"),o=n.enter("phrasing"),a=n.containerPhrasing(e,r);return o(),i(),a}var io=ot(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function ic(e,t,n,r){return (e.children.some(function(a){return io(a)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function oc(e){let t=e.options.strong||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}oo.peek=Bm;function oo(e,t,n,r){let i=oc(n),o=n.enter("strong"),a=n.createTracker(r),s=a.move(i+i),l=a.move(n.containerPhrasing(e,{after:i,before:s,...a.current()})),c=l.charCodeAt(0),u=Mt(r.before.charCodeAt(r.before.length-1),c,i);u.inside&&(l=at(c)+l.slice(1));let p=l.charCodeAt(l.length-1),f=Mt(r.after.charCodeAt(0),p,i);f.inside&&(l=l.slice(0,-1)+at(p));let d=a.move(i+i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:u.outside},s+l+d}function Bm(e,t,n){return n.options.strong||"*"}function ac(e,t,n,r){return n.safe(e.value,r)}function sc(e){let t=e.options.ruleRepetition||3;if(t<3)throw new Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function lc(e,t,n){let r=(mr(n)+(n.options.ruleSpaces?" ":"")).repeat(sc(n));return n.options.ruleSpaces?r.slice(0,-1):r}var gn={blockquote:Vl,break:Gi,code:Kl,definition:Yl,emphasis:Xi,hardBreak:Gi,heading:Jl,html:Ji,image:Qi,imageReference:Zi,inlineCode:eo,link:no,linkReference:ro,list:ec,listItem:nc,paragraph:rc,root:ic,strong:oo,text:ac,thematicBreak:lc};function so(){return {enter:{table:Vm,tableData:cc,tableHeader:cc,tableRow:jm},exit:{codeText:$m,table:Hm,tableData:ao,tableHeader:ao,tableRow:ao}}}function Vm(e){let t=e._align;this.enter({type:"table",align:t.map(function(n){return n==="none"?null:n}),children:[]},e),this.data.inTable=true;}function Hm(e){this.exit(e),this.data.inTable=void 0;}function jm(e){this.enter({type:"tableRow",children:[]},e);}function ao(e){this.exit(e);}function cc(e){this.enter({type:"tableCell",children:[]},e);}function $m(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,Wm));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e);}function Wm(e,t){return t==="|"?t:e}function lo(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,o=n?" ":"|";return {unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:true,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:true,character:":",after:"-"},{atBreak:true,character:"-",after:"[:|-]"}],handlers:{inlineCode:f,table:a,tableCell:l,tableRow:s}};function a(d,m,y,k){return c(u(d,y,k),d.align)}function s(d,m,y,k){let b=p(d,y,k),z=c([b]);return z.slice(0,z.indexOf(`
`))}function l(d,m,y,k){let b=y.enter("tableCell"),z=y.enter("phrasing"),S=y.containerPhrasing(d,{...k,before:o,after:o});return z(),b(),S}function c(d,m){return Bl(d,{align:m,alignDelimiters:r,padding:n,stringLength:i})}function u(d,m,y){let k=d.children,b=-1,z=[],S=m.enter("table");for(;++b<k.length;)z[b]=p(k[b],m,y);return S(),z}function p(d,m,y){let k=d.children,b=-1,z=[],S=m.enter("tableRow");for(;++b<k.length;)z[b]=l(k[b],d,m,y);return S(),z}function f(d,m,y){let k=gn.inlineCode(d,m,y);return y.stack.includes("tableCell")&&(k=k.replace(/\|/g,"\\$&")),k}}function co(){return {exit:{taskListCheckValueChecked:uc,taskListCheckValueUnchecked:uc,paragraph:qm}}}function uo(){return {unsafe:[{atBreak:true,character:"-",after:"[:|-]"}],handlers:{listItem:Km}}}function uc(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type==="taskListCheckValueChecked";}function qm(e){let t=this.stack[this.stack.length-2];if(t&&t.type==="listItem"&&typeof t.checked=="boolean"){let n=this.stack[this.stack.length-1];n.type;let r=n.children[0];if(r&&r.type==="text"){let i=t.children,o=-1,a;for(;++o<i.length;){let s=i[o];if(s.type==="paragraph"){a=s;break}}a===n&&(r.value=r.value.slice(1),r.value.length===0?n.children.shift():n.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,n.position.start=Object.assign({},r.position.start)));}}this.exit(e);}function Km(e,t,n,r){let i=e.children[0],o=typeof e.checked=="boolean"&&i&&i.type==="paragraph",a="["+(e.checked?"x":" ")+"] ",s=n.createTracker(r);o&&s.move(a);let l=gn.listItem(e,t,n,{...r,...s.current()});return o&&(l=l.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,c)),l;function c(u){return u+a}}function po(){return [ji(),Wi(),Ki(),so(),co()]}function fo(e){return {extensions:[$i(),qi(e),Yi(),lo(e),uo()]}}var Ym={tokenize:Zm,partial:true},pc={tokenize:eh,partial:true},fc={tokenize:th,partial:true},dc={tokenize:nh,partial:true},Gm={tokenize:rh,partial:true},mc={name:"wwwAutolink",tokenize:Jm,previous:gc},hc={name:"protocolAutolink",tokenize:Qm,previous:vc},Ge={name:"emailAutolink",tokenize:Xm,previous:yc},He={};function ho(){return {text:He}}var St=48;for(;St<123;)He[St]=Ge,St++,St===58?St=65:St===91&&(St=97);He[43]=Ge;He[45]=Ge;He[46]=Ge;He[95]=Ge;He[72]=[Ge,hc];He[104]=[Ge,hc];He[87]=[Ge,mc];He[119]=[Ge,mc];function Xm(e,t,n){let r=this,i,o;return a;function a(p){return !mo(p)||!yc.call(r,r.previous)||go(r.events)?n(p):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),s(p))}function s(p){return mo(p)?(e.consume(p),s):p===64?(e.consume(p),l):n(p)}function l(p){return p===46?e.check(Gm,u,c)(p):p===45||p===95||oe(p)?(o=true,e.consume(p),l):u(p)}function c(p){return e.consume(p),i=true,l}function u(p){return o&&i&&ge(r.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),t(p)):n(p)}}function Jm(e,t,n){let r=this;return i;function i(a){return a!==87&&a!==119||!gc.call(r,r.previous)||go(r.events)?n(a):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check(Ym,e.attempt(pc,e.attempt(fc,o),n),n)(a))}function o(a){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),t(a)}}function Qm(e,t,n){let r=this,i="",o=false;return a;function a(p){return (p===72||p===104)&&vc.call(r,r.previous)&&!go(r.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),i+=String.fromCodePoint(p),e.consume(p),s):n(p)}function s(p){if(ge(p)&&i.length<5)return i+=String.fromCodePoint(p),e.consume(p),s;if(p===58){let f=i.toLowerCase();if(f==="http"||f==="https")return e.consume(p),l}return n(p)}function l(p){return p===47?(e.consume(p),o?c:(o=true,l)):n(p)}function c(p){return p===null||gt(p)||G(p)||Be(p)||vt(p)?n(p):e.attempt(pc,e.attempt(fc,u),n)(p)}function u(p){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),t(p)}}function Zm(e,t,n){let r=0;return i;function i(a){return (a===87||a===119)&&r<3?(r++,e.consume(a),i):a===46&&r===3?(e.consume(a),o):n(a)}function o(a){return a===null?n(a):t(a)}}function eh(e,t,n){let r,i,o;return a;function a(c){return c===46||c===95?e.check(dc,l,s)(c):c===null||G(c)||Be(c)||c!==45&&vt(c)?l(c):(o=true,e.consume(c),a)}function s(c){return c===95?r=true:(i=r,r=void 0),e.consume(c),a}function l(c){return i||r||!o?n(c):t(c)}}function th(e,t){let n=0,r=0;return i;function i(a){return a===40?(n++,e.consume(a),i):a===41&&r<n?o(a):a===33||a===34||a===38||a===39||a===41||a===42||a===44||a===46||a===58||a===59||a===60||a===63||a===93||a===95||a===126?e.check(dc,t,o)(a):a===null||G(a)||Be(a)?t(a):(e.consume(a),i)}function o(a){return a===41&&r++,e.consume(a),i}}function nh(e,t,n){return r;function r(s){return s===33||s===34||s===39||s===41||s===42||s===44||s===46||s===58||s===59||s===63||s===95||s===126?(e.consume(s),r):s===38?(e.consume(s),o):s===93?(e.consume(s),i):s===60||s===null||G(s)||Be(s)?t(s):n(s)}function i(s){return s===null||s===40||s===91||G(s)||Be(s)?t(s):r(s)}function o(s){return ge(s)?a(s):n(s)}function a(s){return s===59?(e.consume(s),r):ge(s)?(e.consume(s),a):n(s)}}function rh(e,t,n){return r;function r(o){return e.consume(o),i}function i(o){return oe(o)?n(o):t(o)}}function gc(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||G(e)}function vc(e){return !ge(e)}function yc(e){return !(e===47||mo(e))}function mo(e){return e===43||e===45||e===46||e===95||oe(e)}function go(e){let t=e.length,n=false;for(;t--;){let r=e[t][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){n=true;break}if(r._gfmAutolinkLiteralWalkedInto){n=false;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=true),n}var ih={tokenize:ph,partial:true};function vo(){return {document:{91:{name:"gfmFootnoteDefinition",tokenize:lh,continuation:{tokenize:ch},exit:uh}},text:{91:{name:"gfmFootnoteCall",tokenize:sh},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:oh,resolveTo:ah}}}}function oh(e,t,n){let r=this,i=r.events.length,o=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a;for(;i--;){let l=r.events[i][1];if(l.type==="labelImage"){a=l;break}if(l.type==="gfmFootnoteCall"||l.type==="labelLink"||l.type==="label"||l.type==="image"||l.type==="link")break}return s;function s(l){if(!a||!a._balanced)return n(l);let c=we(r.sliceSerialize({start:a.end,end:r.now()}));return c.codePointAt(0)!==94||!o.includes(c.slice(1))?n(l):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(l),e.exit("gfmFootnoteCallLabelMarker"),t(l))}}function ah(e,t){let n=e.length;for(;n--;)if(e[n][1].type==="labelImage"&&e[n][0]==="enter"){e[n][1];break}e[n+1][1].type="data",e[n+3][1].type="gfmFootnoteCallLabelMarker";let i={type:"gfmFootnoteCall",start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},o={type:"gfmFootnoteCallMarker",start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};o.end.column++,o.end.offset++,o.end._bufferIndex++;let a={type:"gfmFootnoteCallString",start:Object.assign({},o.end),end:Object.assign({},e[e.length-1][1].start)},s={type:"chunkString",contentType:"string",start:Object.assign({},a.start),end:Object.assign({},a.end)},l=[e[n+1],e[n+2],["enter",i,t],e[n+3],e[n+4],["enter",o,t],["exit",o,t],["enter",a,t],["enter",s,t],["exit",s,t],["exit",a,t],e[e.length-2],e[e.length-1],["exit",i,t]];return e.splice(n,e.length-n+1,...l),e}function sh(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o=0,a;return s;function s(p){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(p),e.exit("gfmFootnoteCallLabelMarker"),l}function l(p){return p!==94?n(p):(e.enter("gfmFootnoteCallMarker"),e.consume(p),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",c)}function c(p){if(o>999||p===93&&!a||p===null||p===91||G(p))return n(p);if(p===93){e.exit("chunkString");let f=e.exit("gfmFootnoteCallString");return i.includes(we(r.sliceSerialize(f)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(p),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),t):n(p)}return G(p)||(a=true),o++,e.consume(p),p===92?u:c}function u(p){return p===91||p===92||p===93?(e.consume(p),o++,c):c(p)}}function lh(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o,a=0,s;return l;function l(m){return e.enter("gfmFootnoteDefinition")._container=true,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionLabelMarker"),c}function c(m){return m===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",u):n(m)}function u(m){if(a>999||m===93&&!s||m===null||m===91||G(m))return n(m);if(m===93){e.exit("chunkString");let y=e.exit("gfmFootnoteDefinitionLabelString");return o=we(r.sliceSerialize(y)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(m),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),f}return G(m)||(s=true),a++,e.consume(m),m===92?p:u}function p(m){return m===91||m===92||m===93?(e.consume(m),a++,u):u(m)}function f(m){return m===58?(e.enter("definitionMarker"),e.consume(m),e.exit("definitionMarker"),i.includes(o)||i.push(o),U(e,d,"gfmFootnoteDefinitionWhitespace")):n(m)}function d(m){return t(m)}}function ch(e,t,n){return e.check(Ve,t,e.attempt(ih,t,n))}function uh(e){e.exit("gfmFootnoteDefinition");}function ph(e,t,n){let r=this;return U(e,i,"gfmFootnoteDefinitionIndent",5);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="gfmFootnoteDefinitionIndent"&&a[2].sliceSerialize(a[1],true).length===4?t(o):n(o)}}function yo(e){let n=(e||{}).singleTilde,r={name:"strikethrough",tokenize:o,resolveAll:i};return n==null&&(n=true),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function i(a,s){let l=-1;for(;++l<a.length;)if(a[l][0]==="enter"&&a[l][1].type==="strikethroughSequenceTemporary"&&a[l][1]._close){let c=l;for(;c--;)if(a[c][0]==="exit"&&a[c][1].type==="strikethroughSequenceTemporary"&&a[c][1]._open&&a[l][1].end.offset-a[l][1].start.offset===a[c][1].end.offset-a[c][1].start.offset){a[l][1].type="strikethroughSequence",a[c][1].type="strikethroughSequence";let u={type:"strikethrough",start:Object.assign({},a[c][1].start),end:Object.assign({},a[l][1].end)},p={type:"strikethroughText",start:Object.assign({},a[c][1].end),end:Object.assign({},a[l][1].start)},f=[["enter",u,s],["enter",a[c][1],s],["exit",a[c][1],s],["enter",p,s]],d=s.parser.constructs.insideSpan.null;d&&le(f,f.length,0,rt(d,a.slice(c+1,l),s)),le(f,f.length,0,[["exit",p,s],["enter",a[l][1],s],["exit",a[l][1],s],["exit",u,s]]),le(a,c-1,l-c+3,f),l=c+f.length-2;break}}for(l=-1;++l<a.length;)a[l][1].type==="strikethroughSequenceTemporary"&&(a[l][1].type="data");return a}function o(a,s,l){let c=this.previous,u=this.events,p=0;return f;function f(m){return c===126&&u[u.length-1][1].type!=="characterEscape"?l(m):(a.enter("strikethroughSequenceTemporary"),d(m))}function d(m){let y=Ye(c);if(m===126)return p>1?l(m):(a.consume(m),p++,d);if(p<2&&!n)return l(m);let k=a.exit("strikethroughSequenceTemporary"),b=Ye(m);return k._open=!b||b===2&&!!y,k._close=!y||y===2&&!!b,s(m)}}}var hr=class{constructor(){this.map=[];}add(t,n,r){fh(this,t,n,r);}consume(t){if(this.map.sort(function(o,a){return o[0]-a[0]}),this.map.length===0)return;let n=this.map.length,r=[];for(;n>0;)n-=1,r.push(t.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),t.length=this.map[n][0];r.push(t.slice()),t.length=0;let i=r.pop();for(;i;){for(let o of i)t.push(o);i=r.pop();}this.map.length=0;}};function fh(e,t,n,r){let i=0;if(!(n===0&&r.length===0)){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1;}e.map.push([t,n,r]);}}function bc(e,t){let n=false,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]==="enter")i[1].type==="tableContent"&&r.push(e[t+1][1].type==="tableDelimiterMarker"?"left":"none");else if(i[1].type==="tableContent"){if(e[t-1][1].type==="tableDelimiterMarker"){let o=r.length-1;r[o]=r[o]==="left"?"center":"right";}}else if(i[1].type==="tableDelimiterRow")break}else i[0]==="enter"&&i[1].type==="tableDelimiterRow"&&(n=true);t+=1;}return r}function bo(){return {flow:{null:{name:"table",tokenize:dh,resolveAll:mh}}}}function dh(e,t,n){let r=this,i=0,o=0,a;return s;function s(w){let J=r.events.length-1;for(;J>-1;){let H=r.events[J][1].type;if(H==="lineEnding"||H==="linePrefix")J--;else break}let X=J>-1?r.events[J][1].type:null,R=X==="tableHead"||X==="tableRow"?_:l;return R===_&&r.parser.lazy[r.now().line]?n(w):R(w)}function l(w){return e.enter("tableHead"),e.enter("tableRow"),c(w)}function c(w){return w===124||(a=true,o+=1),u(w)}function u(w){return w===null?n(w):P(w)?o>1?(o=0,r.interrupt=true,e.exit("tableRow"),e.enter("lineEnding"),e.consume(w),e.exit("lineEnding"),d):n(w):B(w)?U(e,u,"whitespace")(w):(o+=1,a&&(a=false,i+=1),w===124?(e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),a=true,u):(e.enter("data"),p(w)))}function p(w){return w===null||w===124||G(w)?(e.exit("data"),u(w)):(e.consume(w),w===92?f:p)}function f(w){return w===92||w===124?(e.consume(w),p):p(w)}function d(w){return r.interrupt=false,r.parser.lazy[r.now().line]?n(w):(e.enter("tableDelimiterRow"),a=false,B(w)?U(e,m,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(w):m(w))}function m(w){return w===45||w===58?k(w):w===124?(a=true,e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),y):D(w)}function y(w){return B(w)?U(e,k,"whitespace")(w):k(w)}function k(w){return w===58?(o+=1,a=true,e.enter("tableDelimiterMarker"),e.consume(w),e.exit("tableDelimiterMarker"),b):w===45?(o+=1,b(w)):w===null||P(w)?N(w):D(w)}function b(w){return w===45?(e.enter("tableDelimiterFiller"),z(w)):D(w)}function z(w){return w===45?(e.consume(w),z):w===58?(a=true,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(w),e.exit("tableDelimiterMarker"),S):(e.exit("tableDelimiterFiller"),S(w))}function S(w){return B(w)?U(e,N,"whitespace")(w):N(w)}function N(w){return w===124?m(w):w===null||P(w)?!a||i!==o?D(w):(e.exit("tableDelimiterRow"),e.exit("tableHead"),t(w)):D(w)}function D(w){return n(w)}function _(w){return e.enter("tableRow"),M(w)}function M(w){return w===124?(e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),M):w===null||P(w)?(e.exit("tableRow"),t(w)):B(w)?U(e,M,"whitespace")(w):(e.enter("data"),V(w))}function V(w){return w===null||w===124||G(w)?(e.exit("data"),M(w)):(e.consume(w),w===92?W:V)}function W(w){return w===92||w===124?(e.consume(w),V):V(w)}}function mh(e,t){let n=-1,r=true,i=0,o=[0,0,0,0],a=[0,0,0,0],s=false,l=0,c,u,p,f=new hr;for(;++n<e.length;){let d=e[n],m=d[1];d[0]==="enter"?m.type==="tableHead"?(s=false,l!==0&&(xc(f,t,l,c,u),u=void 0,l=0),c={type:"table",start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[["enter",c,t]])):m.type==="tableRow"||m.type==="tableDelimiterRow"?(r=true,p=void 0,o=[0,0,0,0],a=[0,n+1,0,0],s&&(s=false,u={type:"tableBody",start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[["enter",u,t]])),i=m.type==="tableDelimiterRow"?2:u?3:1):i&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")?(r=false,a[2]===0&&(o[1]!==0&&(a[0]=a[1],p=gr(f,t,o,i,void 0,p),o=[0,0,0,0]),a[2]=n)):m.type==="tableCellDivider"&&(r?r=false:(o[1]!==0&&(a[0]=a[1],p=gr(f,t,o,i,void 0,p)),o=a,a=[o[1],n,0,0])):m.type==="tableHead"?(s=true,l=n):m.type==="tableRow"||m.type==="tableDelimiterRow"?(l=n,o[1]!==0?(a[0]=a[1],p=gr(f,t,o,i,n,p)):a[1]!==0&&(p=gr(f,t,a,i,n,p)),i=0):i&&(m.type==="data"||m.type==="tableDelimiterMarker"||m.type==="tableDelimiterFiller")&&(a[3]=n);}for(l!==0&&xc(f,t,l,c,u),f.consume(t.events),n=-1;++n<t.events.length;){let d=t.events[n];d[0]==="enter"&&d[1].type==="table"&&(d[1]._align=bc(t.events,n));}return e}function gr(e,t,n,r,i,o){let a=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",s="tableContent";n[0]!==0&&(o.end=Object.assign({},Rt(t.events,n[0])),e.add(n[0],0,[["exit",o,t]]));let l=Rt(t.events,n[1]);if(o={type:a,start:Object.assign({},l),end:Object.assign({},l)},e.add(n[1],0,[["enter",o,t]]),n[2]!==0){let c=Rt(t.events,n[2]),u=Rt(t.events,n[3]),p={type:s,start:Object.assign({},c),end:Object.assign({},u)};if(e.add(n[2],0,[["enter",p,t]]),r!==2){let f=t.events[n[2]],d=t.events[n[3]];if(f[1].end=Object.assign({},d[1].end),f[1].type="chunkText",f[1].contentType="text",n[3]>n[2]+1){let m=n[2]+1,y=n[3]-n[2]-1;e.add(m,y,[]);}}e.add(n[3]+1,0,[["exit",p,t]]);}return i!==void 0&&(o.end=Object.assign({},Rt(t.events,i)),e.add(i,0,[["exit",o,t]]),o=void 0),o}function xc(e,t,n,r,i){let o=[],a=Rt(t.events,n);i&&(i.end=Object.assign({},a),o.push(["exit",i,t])),r.end=Object.assign({},a),o.push(["exit",r,t]),e.add(n+1,0,o);}function Rt(e,t){let n=e[t],r=n[0]==="enter"?"start":"end";return n[1][r]}var hh={name:"tasklistCheck",tokenize:gh};function xo(){return {text:{91:hh}}}function gh(e,t,n){let r=this;return i;function i(l){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(l):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(l),e.exit("taskListCheckMarker"),o)}function o(l){return G(l)?(e.enter("taskListCheckValueUnchecked"),e.consume(l),e.exit("taskListCheckValueUnchecked"),a):l===88||l===120?(e.enter("taskListCheckValueChecked"),e.consume(l),e.exit("taskListCheckValueChecked"),a):n(l)}function a(l){return l===93?(e.enter("taskListCheckMarker"),e.consume(l),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),s):n(l)}function s(l){return P(l)?t(l):B(l)?e.check({tokenize:vh},t,n)(l):n(l)}}function vh(e,t,n){return U(e,r,"whitespace");function r(i){return i===null?n(i):t(i)}}function wc(e){return jn([ho(),vo(),yo(e),bo(),xo()])}var yh={};function vr(e){let t=this,n=e||yh,r=t.data(),i=r.micromarkExtensions||(r.micromarkExtensions=[]),o=r.fromMarkdownExtensions||(r.fromMarkdownExtensions=[]),a=r.toMarkdownExtensions||(r.toMarkdownExtensions=[]);i.push(wc(n)),o.push(po()),a.push(fo(n));}var bh="68a02b0-2027-01-01T16:27:50.030Z".split("-")[0],xh="https://chat.converzen.de",kc=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.159 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"})}),_c=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 18L18 6M6 6l12 12"})}),wh=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"})}),kh=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"})}),Dt=({custom:e,fallback:t,className:n})=>e?v("span",{className:n,dangerouslySetInnerHTML:{__html:e}}):t,_h=({title:e,subtitle:t,onClose:n,onClear:r,darkMode:i,icons:o,authControl:a,accessory:s})=>v("div",{className:`cvz-p-4 cvz-shadow-md cvz-flex cvz-justify-between cvz-items-start ${i?"cvz-bg-gradient-to-b cvz-from-gray-900 cvz-to-gray-800 cvz-text-white":"cvz-bg-gradient-to-b cvz-from-blue-600 cvz-to-blue-500 cvz-text-white"}`,children:[v("div",{className:"cvz-flex cvz-items-center cvz-gap-3",children:[v("div",{className:"cvz-relative",children:[v("div",{className:`cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-border-2 ${i?"cvz-border-gray-800":"cvz-border-blue-600"}`}),v("div",{className:"cvz-absolute cvz-top-0 cvz-left-0 cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-animate-ping cvz-opacity-75"})]}),v("div",{children:[v("h3",{className:"cvz-font-bold cvz-text-lg cvz-leading-tight",children:e}),t&&v("p",{className:`cvz-text-xs cvz-mt-0.5 ${i?"cvz-text-gray-300":"cvz-text-blue-100"}`,children:t})]})]}),v("div",{className:"cvz-flex cvz-gap-2 cvz-items-center",children:[s,a,v("button",{onClick:r,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Clear History",children:v(Dt,{custom:o?.clear,fallback:v(kh,{}),className:"cvz-w-5 cvz-h-5"})}),v("button",{onClick:n,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Close Chat",children:v(Dt,{custom:o?.close,fallback:v(_c,{}),className:"cvz-w-6 cvz-h-6"})})]})]}),zh=({content:e,enableMarkdown:t,darkMode:n})=>t?v("div",{className:"cvz-markdown-content",children:v(Di,{remarkPlugins:[vr],components:{p:({children:r})=>v("p",{className:`cvz-mb-2 cvz-last:cvz-mb-0 ${n?"cvz-text-gray-100":""}`,children:r}),h1:({children:r})=>v("h1",{className:`cvz-text-xl cvz-font-bold cvz-mb-2 cvz-mt-4 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h2:({children:r})=>v("h2",{className:`cvz-text-lg cvz-font-bold cvz-mb-2 cvz-mt-3 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h3:({children:r})=>v("h3",{className:`cvz-text-base cvz-font-bold cvz-mb-1 cvz-mt-2 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),ul:({children:r})=>v("ul",{className:`cvz-list-disc cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),ol:({children:r})=>v("ol",{className:`cvz-list-decimal cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),li:({children:r})=>v("li",{className:"cvz-ml-2",children:r}),code:({children:r})=>v("code",{className:`cvz-px-1 cvz-py-0.5 cvz-rounded cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),pre:({children:r})=>v("pre",{className:`cvz-p-2 cvz-rounded cvz-overflow-x-auto cvz-mb-2 cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),blockquote:({children:r})=>v("blockquote",{className:`cvz-border-l-4 cvz-pl-3 cvz-italic cvz-mb-2 ${n?"cvz-border-gray-600 cvz-text-gray-300":"cvz-border-gray-300"}`,children:r}),strong:({children:r})=>v("strong",{className:"cvz-font-bold",children:r}),em:({children:r})=>v("em",{className:"cvz-italic",children:r}),a:({children:r,href:i})=>v("a",{href:i,className:`cvz-underline ${n?"cvz-text-blue-400 cvz-hover:cvz-text-blue-300":"cvz-text-blue-600 cvz-hover:cvz-text-blue-800"}`,target:"_blank",rel:"noopener noreferrer",children:r}),table:({children:r})=>v("div",{className:"cvz-overflow-x-auto cvz-mb-2",children:v("table",{className:`cvz-w-full cvz-text-sm cvz-border-collapse ${n?"cvz-text-gray-100":""}`,children:r})}),thead:({children:r})=>v("thead",{className:`${n?"cvz-bg-gray-700":"cvz-bg-gray-100"}`,children:r}),tbody:({children:r})=>v("tbody",{children:r}),tr:({children:r})=>v("tr",{className:`cvz-border-b ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:r}),th:({children:r})=>v("th",{className:`cvz-px-3 cvz-py-1.5 cvz-text-left cvz-font-semibold cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r}),td:({children:r})=>v("td",{className:`cvz-px-3 cvz-py-1.5 cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r})},children:e})}):Ue("span",null,e),Sh="Anzeige",Ch=({cards:e,sponsoredLabel:t,darkMode:n})=>v("div",{className:"cvz-mt-2 cvz-flex cvz-flex-col cvz-gap-2","data-cvz-cards":true,children:e.map(r=>{let i=r.sponsored!==false;return v("a",{href:r.url,target:"_blank",rel:i?"sponsored noopener noreferrer":"noopener noreferrer",className:`cvz-flex cvz-gap-3 cvz-items-center cvz-p-2 cvz-rounded-xl cvz-border cvz-no-underline cvz-transition-colors ${n?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-bg-white cvz-border-gray-200 cvz-text-gray-800 hover:cvz-bg-gray-50"}`,children:[r.imageUrl&&v("img",{src:r.imageUrl,alt:"",loading:"lazy",className:"cvz-w-12 cvz-h-12 cvz-rounded-lg cvz-object-cover cvz-flex-shrink-0"}),v("span",{className:"cvz-flex cvz-flex-col cvz-min-w-0 cvz-text-xs",children:[i&&v("span",{className:`cvz-uppercase cvz-tracking-wide cvz-font-semibold ${n?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:t||Sh}),v("span",{className:"cvz-font-semibold cvz-text-sm cvz-truncate",children:r.title}),r.description&&v("span",{className:n?"cvz-text-gray-300":"cvz-text-gray-600",children:r.description}),r.merchant&&v("span",{className:n?"cvz-text-gray-400":"cvz-text-gray-500",children:r.merchant})]})]},r.url)})}),Eh=({messages:e,isStreaming:t,streamingMessage:n,thinkingMessage:r,activeToolCall:i,isFinalizingRef:o,messagesEndRef:a,enableMarkdown:s,darkMode:l,icons:c,sponsoredLabel:u,interruptedLabel:p})=>{let f=et(null),[d,m]=he(true);return Ee(()=>{let y=f.current;if(!y)return;let k=()=>{let{scrollTop:b,scrollHeight:z,clientHeight:S}=y,N=z-b-S<100;m(N);};return y.addEventListener("scroll",k),()=>y.removeEventListener("scroll",k)},[]),Ee(()=>{d&&a.current&&a.current.scrollIntoView({behavior:"smooth"});},[e,n,r,i,d,a]),v("div",{ref:f,className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-4 cvz-space-y-4 ${l?"cvz-bg-gray-900 cvz-scrollbar-dark":"cvz-bg-gray-50 cvz-scrollbar-light"}`,children:[e.length===0&&!n&&v("div",{className:`cvz-flex cvz-flex-col cvz-items-center cvz-justify-center cvz-h-full cvz-space-y-2 ${l?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:[v(Dt,{custom:c?.launcher,fallback:v(kc,{}),className:"cvz-w-6 cvz-h-6"}),v("p",{className:"cvz-text-sm",children:"Start a conversation"})]}),e.map(y=>v("div",{children:[v("div",{className:`cvz-flex ${y.role==="USER"?"cvz-justify-end":"cvz-justify-start"}`,children:v("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-text-sm cvz-shadow-sm ${y.role==="USER"?l?"cvz-bg-blue-500 cvz-text-white cvz-rounded-br-none":"cvz-bg-blue-600 cvz-text-white cvz-rounded-br-none":l?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border cvz-border-gray-700 cvz-rounded-bl-none":"cvz-bg-white cvz-text-gray-800 cvz-border cvz-border-gray-100 cvz-rounded-bl-none"}`,children:v(zh,{content:y.content,enableMarkdown:s,darkMode:l})})}),y.role==="ASSISTANT"&&y.interrupted&&v("div",{className:`cvz-mt-1 cvz-ml-1 cvz-text-[11px] cvz-italic ${l?"cvz-text-gray-500":"cvz-text-gray-400"}`,"data-cvz-interrupted":true,children:p||"Interrupted"}),y.role==="ASSISTANT"&&y.cards&&y.cards.length>0&&v("div",{className:"cvz-flex cvz-justify-start",children:v("div",{className:"cvz-max-w-[85%] cvz-w-full",children:v(Ch,{cards:y.cards,sponsoredLabel:u,darkMode:l})})})]},y.createdAt.toString())),t&&n&&!o.current&&v("div",{className:"cvz-flex cvz-justify-start",children:v("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-text-sm cvz-shadow-sm cvz-border ${l?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border-gray-700":"cvz-bg-white cvz-text-gray-800 cvz-border-gray-100"}`,children:n})}),t&&!n&&v("div",{className:"cvz-flex cvz-justify-start",children:v("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-shadow-sm cvz-border ${l?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:i?v("span",{className:`cvz-text-sm cvz-italic ${l?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:["Calling ",i,"\u2026"]}):r?v("span",{className:`cvz-text-sm cvz-italic ${l?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:r}):v("div",{className:"cvz-flex cvz-space-x-1",children:[v("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${l?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"0ms"}}),v("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${l?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"150ms"}}),v("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${l?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"300ms"}})]})})}),v("div",{ref:a})]})},Ah=({value:e,onChange:t,onSubmit:n,isLoading:r,placeholder:i,darkMode:o,icons:a,accessory:s})=>v("form",{onSubmit:n,className:`cvz-p-4 cvz-border-t ${o?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:[v("div",{className:"cvz-flex cvz-items-center cvz-gap-2",children:[s,v("div",{className:"cvz-relative cvz-flex cvz-items-center cvz-flex-1",children:[v("input",{type:"text",value:e,onChange:l=>t(l.target.value),placeholder:i,className:`cvz-w-full cvz-border cvz-text-sm cvz-rounded-full cvz-pl-4 cvz-pr-12 cvz-py-3 cvz-focus:cvz-outline-none cvz-focus:cvz-ring-1 cvz-transition-all ${o?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100 cvz-placeholder-gray-400 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500":"cvz-bg-gray-50 cvz-border-gray-200 cvz-text-gray-900 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500"}`}),v("button",{type:"submit",disabled:!e.trim()||r,className:`cvz-absolute cvz-right-2 cvz-p-2 cvz-text-white cvz-rounded-full cvz-disabled:cvz-opacity-50 cvz-transition-colors cvz-shadow-sm ${o?"cvz-bg-blue-500 cvz-hover:cvz-bg-blue-600 cvz-disabled:cvz-hover:cvz-bg-blue-500":"cvz-bg-blue-600 cvz-hover:cvz-bg-blue-700 cvz-disabled:cvz-hover:cvz-bg-blue-600"}`,children:v(Dt,{custom:a?.send,fallback:v(wh,{}),className:"cvz-w-5 cvz-h-5"})})]})]}),v("div",{className:"cvz-text-center cvz-mt-2",children:v("p",{className:`cvz-text-[10px] ${o?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:["Powered by ConverZen",v("span",{className:o?"cvz-text-gray-600":"cvz-text-gray-300",children:[" \xB7 ",bh]})]})})]}),zc=({config:e,core:t,headerAccessory:n,inputAccessory:r,inputNotice:i,footer:o})=>{let[a,s]=he(""),[l,c]=he(false),u=ma(e.endUserLabels),p=et(null),f=async N=>{if(N?.preventDefault(),!a.trim()||t.isStreaming)return;let D=a;s(""),await t.sendMessage(D);},d=async()=>{window.confirm("Are you sure you want to clear your chat history?")&&await t.clearHistory();},m=va(e.style),y=ya(e.style),k=ba(e.style),b=xa(e.style,t.isOpen),z=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="bottom-left")||typeof e.style.position=="object"&&e.style.position.bottom,S=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="top-right")||typeof e.style.position=="object"&&e.style.position.right;return v("div",{className:"cvz-fixed cvz-z-[9999] cvz-font-sans",style:m,children:[v("div",{className:`
          cvz-absolute cvz-rounded-2xl cvz-shadow-2xl cvz-flex cvz-flex-col cvz-overflow-hidden
          cvz-transition-all cvz-duration-300
          ${e.darkMode?"cvz-bg-gray-800":"cvz-bg-white"}
          ${z?"cvz-bottom-20":"cvz-top-20"}
          ${S?"cvz-right-0":"cvz-left-0"}
          ${z&&S?"cvz-origin-bottom-right":z&&!S?"cvz-origin-bottom-left":!z&&S?"cvz-origin-top-right":"cvz-origin-top-left"}
          ${t.isOpen?"cvz-opacity-100 cvz-scale-100 cvz-translate-y-0":"cvz-opacity-0 cvz-scale-95 cvz-translate-y-4 cvz-pointer-events-none"}
        `,style:{...y,borderColor:k,borderWidth:"1px",borderStyle:"solid"},children:[v(_h,{title:e.headerMsg||"Support Chat",subtitle:e.subheaderMsg||"We typically reply in a few minutes",onClose:()=>t.close(),onClear:d,darkMode:e.darkMode,icons:e.icons,accessory:n,authControl:e.endUserLicensing?v("button",{onClick:()=>c(true),className:`cvz-text-xs cvz-font-medium cvz-px-2 cvz-py-1 cvz-rounded-md cvz-transition-colors cvz-whitespace-nowrap ${e.darkMode?"cvz-text-gray-200 hover:cvz-bg-gray-700/50":"cvz-text-white hover:cvz-bg-blue-600/50"}`,title:t.endUserAuth?Ne(u.signedInAs,{email:t.endUserAuth.email}):u.signIn,children:t.endUserAuth?u.account:u.signIn}):void 0}),v("div",{ref:N=>t.setCaptchaContainer(N),className:`cvz-flex cvz-justify-center cvz-overflow-hidden cvz-transition-all cvz-duration-200 ${t.captchaPending?"cvz-max-h-32 cvz-py-2":"cvz-max-h-0 cvz-py-0"}`}),v(Eh,{messages:t.messages,isStreaming:t.isStreaming,streamingMessage:t.streamingMessage,thinkingMessage:t.thinkingMessage,activeToolCall:t.activeToolCall,isFinalizingRef:t.isFinalizingRef,messagesEndRef:p,enableMarkdown:e.enableMarkdown,darkMode:e.darkMode,icons:e.icons,sponsoredLabel:e.sponsoredLabel,interruptedLabel:e.voiceInterruptedLabel}),t.showAuthNudge&&v("div",{className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-justify-between cvz-gap-2 ${e.darkMode?"cvz-bg-amber-900/40 cvz-text-amber-200":"cvz-bg-amber-50 cvz-text-amber-800"}`,children:[v("span",{children:Ie(t.endUserAuth)?u.balanceUsedUp:u.limitReached}),v("button",{onClick:()=>c(true),className:"cvz-underline cvz-font-medium cvz-shrink-0",children:Ie(t.endUserAuth)?u.account:u.signIn})]}),i,v(Ah,{value:a,onChange:s,onSubmit:f,isLoading:t.isLoading||t.isStreaming,placeholder:e.promptPlaceholder||"Type a message...",darkMode:e.darkMode,icons:e.icons,accessory:r}),o,e.endUserLicensing&&v(ga,{open:l,onClose:()=>c(false),darkMode:e.darkMode,baseUrl:e.chatUrl||xh,labels:u,locale:e.locale,endUserAuth:t.endUserAuth,login:t.loginEndUser,onSignOut:t.signOutEndUser,openAccountPage:e.endUserLicensing==="page"?t.openAccountPage:void 0,onHasTokens:t.dismissAuthNudge,savePendingCheckout:N=>Ln(e).savePendingCheckout(N),initialEmail:Mn()??void 0})]}),v("button",{onClick:()=>t.isOpen?t.close():t.open(),className:`
          cvz-flex cvz-items-center cvz-justify-center
          cvz-w-14 cvz-h-14 cvz-rounded-full cvz-shadow-lg cvz-transition-all cvz-duration-300
          ${t.isOpen?"cvz-rotate-90":"cvz-hover:cvz-scale-105"}
        `,style:{backgroundColor:b.backgroundColor},onMouseEnter:N=>{!t.isOpen&&e.style?.buttonColor?.hover&&(N.currentTarget.style.backgroundColor=e.style.buttonColor.hover);},onMouseLeave:N=>{t.isOpen||(N.currentTarget.style.backgroundColor=b.backgroundColor);},children:v("div",{className:"cvz-text-white",children:t.isOpen?v(Dt,{custom:e.icons?.close,fallback:v(_c,{}),className:"cvz-w-6 cvz-h-6"}):v(Dt,{custom:e.icons?.launcher,fallback:v(kc,{}),className:"cvz-w-6 cvz-h-6"})})})]})};var Sc="cvz_last_message";function Ih(e){try{let t=JSON.parse(localStorage.getItem(Sc)||"null");return t?.session===e&&Number(t.id)||0}catch{return 0}}function Th(e,t){try{localStorage.setItem(Sc,JSON.stringify({session:e,id:t}));}catch{}}async function*Ph(e){let t=e.getReader(),n=new TextDecoder,r="";try{for(;;){let{done:i,value:o}=await t.read();if(i)return;r+=n.decode(o,{stream:!0});let a=r.split(`
`);r=a.pop()??"";for(let s of a)s.startsWith("data:")&&(yield s.slice(5).trim());}}finally{t.releaseLock();}}function Cc(e){let t=null,n=0,r=null;async function i(s,{signal:l}){let c=e.persist?Ih(s):0,u=500,p=0,f=false;for(;!l.aborted&&Date.now()-n<18e5;){try{let d=await e.getHeaders(f),m=await fetch(`${e.baseUrl}/api/chat/messages/${s}`,{headers:{Accept:"text/event-stream",...d,...c?{"Last-Event-ID":String(c)}:{}},signal:l});if(m.ok&&m.body){u=500,p=0,f=!1;for await(let y of Ph(m.body)){if(l.aborted)return;let k=o(y);!k||Number(k.id)<=c||(c=Number(k.id),e.persist&&Th(s,c),e.onMessage(k));}}else if(m.status===401||m.status===403){if(f)return;f=!0;}else if(m.status===404){if(++p>=10)return;u=Math.min(u,5e3);}}catch{}if(l.aborted)return;await new Promise(d=>setTimeout(d,u)),u=Math.min(u*2,3e4);}}function o(s){try{let l=JSON.parse(s);return l?.v===1&&Number(l.id)>0?l:null}catch{return null}}function a(){r?.abort(),r=null,t=null;}return {touch(s){if(n=Date.now(),r&&t===s)return;a();let l=new AbortController;t=s,r=l,i(s,l).finally(()=>{r===l&&a();});},close:a}}async function*Lh(e){let t=new TextDecoder,n="",r=0;try{for(;;){let{done:i,value:o}=await e.read();if(i){if(n.trim()){let s=Mh(n);for(let l of s)r+=1,yield l;}break}n+=t.decode(o,{stream:!0});let a=n.split(`
`);n=a.pop()||"";for(let s of a)if(s.startsWith("data: ")){let l=s.slice(6).trim();if(l)try{let c=JSON.parse(l);r+=1,yield c;}catch(c){console.error("Failed to parse SSE data:",l,c);}}}}finally{e.releaseLock(),console.log(`parseSSEStream: yielded ${r} events`);}}function Mh(e){let t=[],n=e.split(`
`);for(let r of n)if(r.startsWith("data: ")){let i=r.slice(6).trim();if(i)try{t.push(JSON.parse(i));}catch(o){console.error("Failed to parse SSE data:",i,o);}}return t}async function*Ec(e){let{baseUrl:t,message:n,sessionId:r,persona:i,authToken:o,authType:a,maxTokens:s,clientId:l,extraContext:c,accepts:u,abortSignal:p}=e,f={"Content-Type":"application/json",Accept:"text/event-stream"};l&&(f["X-Client-Id"]=l),a==="apiKey"?f["X-API-Key"]=o:f.Authorization=`Bearer ${o}`;let d={message:n};!r&&a==="apiKey"&&i&&(d.persona=typeof i=="string"?{alias:i}:i),r&&(d.session=r),s&&(d.max_tokens=s),c&&Object.assign(d,c),u?.length&&(d.accepts=u);let m;r?m="/api/chat/continuation/stream":m="/api/chat/completion/stream";let y=await fetch(`${t}${m}`,{method:"POST",headers:f,body:JSON.stringify(d),signal:p});if(!y.ok){let b=`HTTP ${y.status}: ${y.statusText}`;try{console.error(`error from completion: ${y.status} : ${y.statusText}`),b=(await y.json()).message||b;}catch{}yield {type:"error",message:`${y.status} ${b}`};return}if(!y.body){yield {type:"error",message:"No response body received"};return}let k=y.body.getReader();yield*Lh(k);}var _o="cvz_client_id",Ot="cvz_client_id_v2",vn="cvz_client_id_captcha_gated",Ic="cvz_client_id_last_forced_reissue",Tc="issue_client_id";var Nh=["invalid client_id","client_id does not belong to this account"];function Rh(e){return typeof e=="object"&&e!==null&&"provider"in e&&"site_key"in e}function Ut(e){try{return localStorage.getItem(e)}catch{return null}}function Bt(e,t){try{localStorage.setItem(e,t);}catch{}}function st(e,t){return `${e}:${t}`}function Ft(e){try{localStorage.removeItem(e);}catch{}}function Dh(e){return Ut(st(vn,e))==="1"}function Oh(e,t){Bt(st(vn,e),t?"1":"0");}function Fh(e){let t=Ut(Ot);if(!t)return null;Bt(st(Ot,e),t);let n=Ut(vn);return n!==null&&Bt(st(vn,e),n),Ft(Ot),Ft(vn),Ft(Ic),t}function Pc(e){let t=e instanceof Error?e.message:typeof e=="string"?e:"";return Nh.some(n=>t.includes(n))}function Uh(){let e=Ut(_o);if(e)return e;let t=crypto.randomUUID();return Bt(_o,t),t}var wo=null;function Bh(e){return wo||(wo=new Promise((t,n)=>{let r=document.createElement("script");r.src=`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(e)}`,r.async=true,r.onload=()=>t(),r.onerror=()=>n(new Error("failed to load reCAPTCHA script")),document.head.appendChild(r);})),wo}async function Vh(e){return await Bh(e),new Promise((t,n)=>{if(!window.grecaptcha){n(new Error("grecaptcha unavailable after script load"));return}window.grecaptcha.ready(()=>{window.grecaptcha.execute(e,{action:Tc}).then(t,n);});})}var ko=null;function Hh(){return ko||(ko=new Promise((e,t)=>{let n=document.createElement("script");n.src="https://challenges.cloudflare.com/turnstile/v0/api.js",n.async=true,n.onload=()=>e(),n.onerror=()=>t(new Error("failed to load Turnstile script")),document.head.appendChild(n);})),ko}async function jh(e,t){return await Hh(),new Promise((n,r)=>{if(!window.turnstile){r(new Error("turnstile unavailable after script load"));return}let i=t?.getContainer?.()??null,o=i??document.createElement("div"),a=!i;a?(o.style.position="fixed",o.style.top="-9999px",o.style.left="-9999px",document.body.appendChild(o)):o.replaceChildren();let s,l=()=>{t?.onPending?.(false),s&&window.turnstile?.remove(s),a&&o.remove();};t?.onPending?.(true),s=window.turnstile.render(o,{sitekey:e,action:Tc,callback:c=>{n(c),l();},"error-callback":c=>{r(c instanceof Error?c:new Error("Turnstile challenge failed")),l();}});})}function $h(e,t,n){return e==="recaptcha_v3"?Vh(t):jh(t,n)}function Ac(e,t,n){return fetch(`${e}/api/chat/client_id`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({widget_public_id:t,...n?{recaptcha_token:n}:{}})})}async function zo(e,t,n){if(!t)return Uh();let r=Ut(st(Ot,t))??Fh(t);if(r)return r;try{let i=await Ac(e,t),o=!1;if(i.status===400){let s=await i.json();if(Rh(s)){o=!0;let l=await $h(s.provider,s.site_key,n);i=await Ac(e,t,l);}else return console.warn("cvzWidget: client_id issuance failed (400)"),null}if(!i.ok)return console.warn(`cvzWidget: client_id issuance failed (${i.status})`),null;Oh(t,o);let a=await i.json();return Bt(st(Ot,t),a.client_id),Ft(_o),a.client_id}catch(i){return console.warn("cvzWidget: client_id issuance failed",i),null}}async function Lc(e,t,n){if(!t)return null;let r=st(Ot,t),i=st(Ic,t);if(!Dh(t)){let o=Number(Ut(i)??"0");if(Date.now()-o<36e5)return Ft(r),null}return Bt(i,String(Date.now())),Ft(r),zo(e,t,n)}var Wh="cvz_chat_history";function qh(e){let t=new TextEncoder().encode(e),n="";return t.forEach(r=>{n+=String.fromCharCode(r);}),btoa(n)}function Kh(e){let t=atob(e),n=Uint8Array.from(t,r=>r.charCodeAt(0));return new TextDecoder().decode(n)}function So(e=Wh){async function t(r,i){try{localStorage.setItem(e,qh(JSON.stringify({sessionId:r,messages:i})));}catch{}}async function n(){let r={sessionId:"",messages:[]};try{let i=localStorage.getItem(e);if(!i)return r;let o;try{o=JSON.parse(Kh(i));}catch{o=JSON.parse(i);}return {sessionId:o.sessionId||"",messages:o.messages||[]}}catch{return r}}return {save:t,load:n}}var De={rate_limited:"You've reached the usage limit for this assistant. Please try again later.",mic_denied:"Microphone access was blocked. Allow the microphone for this site to talk.",no_mic:"No microphone was found.",unavailable:"Voice is not available right now. Please try again in a moment.",connection_lost:"The voice connection was lost.",mic_muted:"Your microphone was muted by your device.",background_voices:"I can hear other voices in the background. Please move somewhere quieter or closer to the microphone."},Xe=class extends Error{constructor(n,r,i,o=false){super(i??r);this.kind=n;this.userMessage=r;this.unauthorized=o;this.name="VoiceStartError";}kind;userMessage;unauthorized};async function Yh(e){let t=(await e.text().catch(()=>"")).trim();if(!t||t.startsWith("<"))return "";try{let n=JSON.parse(t);if(typeof n=="string")return n.trim();if(n&&typeof n=="object"){let{message:r,error:i}=n;return (typeof r=="string"?r:typeof i=="string"?i:"").trim()}return ""}catch{return t}}async function yr(e,t){let n=await Yh(e),r=`${t} rejected (${e.status})${n?`: ${n}`:""}`;if(e.status===429)return new Xe("rate_limited",n.slice(0,500)||De.rate_limited,r);let i=e.status===401||e.status===403;return new Xe("unavailable",De.unavailable,r,i)}function Nc(e){let t=e?.name,n=`microphone: ${e instanceof Error?`${e.name}: ${e.message}`:String(e)}`;return t==="NotAllowedError"||t==="SecurityError"?new Xe("mic_denied",De.mic_denied,n):t==="NotFoundError"||t==="OverconstrainedError"?new Xe("no_mic",De.no_mic,n):new Xe("unavailable",De.unavailable,n)}var Gh=["rate_limited","mic_denied","no_mic","unavailable"];function Xh(e){if(e instanceof Xe)return  true;if(!e||typeof e!="object")return  false;let t=e;return t.name==="VoiceStartError"&&typeof t.kind=="string"&&Gh.includes(t.kind)&&typeof t.userMessage=="string"}function Rc(e){return Xh(e)?e:new Xe("unavailable",De.unavailable,e instanceof Error?e.message:String(e))}var Oe="https://chat.converzen.de",Dc="Hi, how can I help you ?",Jh=5;function Oc(e){return typeof e=="string"&&/^https?:\/\//i.test(e.trim())}function Co(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Fc(e){if(!Array.isArray(e))return [];let t=[];for(let n of e){if(t.length>=Jh)break;if(!n||typeof n!="object")continue;let r=n,i=Co(r.title);!i||!Oc(r.url)||t.push({title:i,url:r.url.trim(),description:Co(r.description),imageUrl:Oc(r.imageUrl)?r.imageUrl.trim():void 0,merchant:Co(r.merchant),sponsored:r.sponsored!==false});}return t}function Uc(e,t={}){let n=t.voiceSessionFactory,r=new Set,i=null,o={getContainer:()=>i,onPending:x=>p({captchaPending:x})},a=Ln(e),s={messages:[],sessionId:null,isOpen:e.autoOpen??false,isLoading:false,isStreaming:false,streamingMessage:"",thinkingMessage:"",activeToolCall:null,captchaPending:false,endUserAuth:(()=>{if(!e.endUserLicensing)return null;let x=a.loadAuth();return Ie(x)?x:null})(),showAuthNudge:false,voiceStatus:"idle",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null,voiceTtsPref:null},l=null,c=false;function u(){r.forEach(x=>x());}function p(x){s={...s,...x},u(),d();}let f={active:false,speaking:false};function d(x=s.voiceStatus==="connected"){let E=x&&(s.voiceTts??s.voiceTtsPref??true);if(!(x===f.active&&E===f.speaking)){f={active:x,speaking:E};try{e.onVoiceChange?.({active:x,speaking:E});}catch(T){console.error("cvzWidget: onVoiceChange failed",T);}}}let m={current:false},y=e.persistMessages!==false,k=So(e.historyKey),b=e.onSaveMessages??(y?k.save:async()=>{}),z=e.onLoadMessages??(y?k.load:async()=>({sessionId:"",messages:[]})),S=null,N=null,D=null,_="",M=null,V="",W=null;function w(){if(!D){let x=e.chatUrl||Oe;D=zo(x,e.publicId,o);}return D}async function J(x=false){if(e.apiKey)return {token:e.apiKey,type:"apiKey"};if(!e.getToken)throw new Error("Either apiKey or getToken must be provided");let E=e.getToken;if(!x){let F=N,Y=F?.expiresAt==null?null:F.expiresAt<1e12?F.expiresAt*1e3:F.expiresAt;if(F&&(Y==null||Y>Date.now()+5e3))return {token:F.token,type:"bearer"}}let T=async()=>{let F=await E(await w());return typeof F=="string"?{token:F,expiresAt:void 0}:{...F,expiresAt:F.expiresAt??F.expires_at}},L;try{L=await T();}catch(F){if(!Pc(F))throw F;let Y=e.chatUrl||Oe;D=Promise.resolve(await Lc(Y,e.publicId,o)),L=await T();}return N=L,{token:L.token,type:"bearer"}}async function X(x=false){return !x&&Ie(s.endUserAuth)?{token:s.endUserAuth.token,type:"bearer"}:J(x)}function R(){let x=e.persona;return x?typeof x=="string"?{alias:x}:x:null}let H=e.onMessage?e.messageTypes??[]:[],q=H.map(x=>`custom:${x}`),Q=H.length>0?Cc({baseUrl:e.chatUrl||Oe,persist:y,getHeaders:async x=>{let E=await X(x),T=await w();return {...E.type==="apiKey"?{"X-API-Key":E.token}:{Authorization:`Bearer ${E.token}`},...T?{"X-Client-Id":T}:{}}},onMessage:x=>{if(!(x.ns!=="custom"||!H.includes(x.type)))try{e.onMessage?.(x);}catch(E){console.error("cvzWidget: onMessage failed",E);}}}):null;async function ne(){let x=new AbortController,E=setTimeout(()=>x.abort(),5e3);try{let T=await xe(),L=await fetch(`${e.chatUrl||Oe}/api/voice/info`,{headers:{Authorization:`Bearer ${T}`},signal:x.signal});return !L.ok||(await L.json()).recording!==!1}catch{return  true}finally{clearTimeout(E);}}async function xe(x=false){if(Ie(s.endUserAuth))return s.endUserAuth.token;if(!e.apiKey&&e.getToken)return (await J(x)).token;if(!e.apiKey)throw new Error("Either apiKey or getToken must be provided");let E=e.chatUrl||Oe,T=await w(),L=await fetch(`${E}/api/chat/get_token`,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":e.apiKey},body:JSON.stringify({user_id:"voice-widget",media_type:"voice",client_id:T??void 0,persona:R()})});if(!L.ok)throw await yr(L,"voice token request");let F=await L.json();if(!F||typeof F.token!="string")throw new Error("voice token response missing token");return F.token}async function de(x,E){let T=c;if(c=false,E&&Q?.touch(E),!x){p({voiceStage:"idle"});return}m.current=true;let L=s.messages,F=[...L].reverse().find(Ce=>Ce.role==="USER"),Y={content:x,role:"ASSISTANT",createdAt:new Date().toISOString(),...T?{interrupted:true}:{}},me=[...L,Y],ee=E||s.sessionId||"";p({messages:me,sessionId:E||s.sessionId,voiceStage:"idle",showAuthNudge:false}),setTimeout(()=>{m.current=false;},0),await b(ee,me),Je(F?.content??"",Y,ee);}function h(x){switch(x.type){case "status":p({voiceStage:x.stage});break;case "input":{let E=x.text?.trim();if(!E)break;let T=[...s.messages,{content:E,role:"USER",createdAt:new Date().toISOString()}];if(p({messages:T}),b(s.sessionId||"",T),e.onUserMessage)try{e.onUserMessage({question:E,sessionId:s.sessionId});}catch(L){console.error("cvzWidget: onUserMessage failed",L);}break}case "response":de(x.text,x.session_id);break;case "interrupted":c=true;break;case "tts_state":p({voiceTts:x.enabled});break;case "duck":case "unduck":break;case "notice":{let E=x.code==="background_voices"?e.voiceBackgroundVoicesLabel||De.background_voices:x.message;E&&ce(E);break}case "error":{c=false;let E=x.code==="rate_limited"&&e.endUserLicensing;ce(x.message||"Voice error",{voiceStage:"idle",...E?{showAuthNudge:true}:{}});break}}}function ce(x,E={}){let T=[...s.messages,{content:x,role:"SYSTEM",createdAt:new Date().toISOString()}];p({...E,messages:T}),b(s.sessionId||"",T);}function Se(){let x=e.extraContext?.mcp_resources;if(!Array.isArray(x))return;let E=x.filter(T=>typeof T=="string"&&T.length>0);return E.length>0?E:void 0}async function g(x,E=false){if(!n||l||s.voiceStatus==="connecting"||s.voiceStatus==="connected")return;p({voiceStatus:"connecting",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null}),c=false;let T=false;try{T=Ie(s.endUserAuth);let L=await xe(E),F=e.chatUrl||Oe;l=await n({baseUrl:F,token:L,sessionId:s.sessionId,audioElement:x,tts:s.voiceTtsPref,mcpResources:Se(),accepts:q,audioProcessing:e.voiceAudioProcessing,callbacks:{onStatusChange:Y=>p(Y==="connected"?{voiceStatus:Y}:{voiceStatus:Y,voiceStage:"idle"}),onEvent:h,onMicMuted:Y=>{Y?ce(e.voiceMicMutedLabel||De.mic_muted,{voiceMicMuted:!0}):p({voiceMicMuted:!1});},onError:Y=>{console.warn("cvzVoiceWidget: voice connection failed:",Y),l?.stop(),l=null,ce(De.connection_lost,{voiceError:De.connection_lost});}}});}catch(L){l=null;let F=Rc(L);if(F.unauthorized&&T&&!E)return lt(),p({voiceStatus:"idle"}),g(x,true);if(F.unauthorized&&!e.apiKey&&e.getToken&&!E)return p({voiceStatus:"idle"}),g(x,true);console.warn("cvzVoiceWidget: voice could not start:",F.message);let Y={voiceStatus:"failed",voiceStage:"idle",voiceError:F.userMessage};if(F.kind==="rate_limited"&&e.endUserLicensing){p({...Y,showAuthNudge:true});return}ce(F.userMessage,Y);}}function O(){l&&(l.stop(),l=null),p({voiceStatus:"stopped",voiceStage:"idle",voiceMicMuted:false,voiceTts:null});}function te(x){l?.send({type:"set_tts",enabled:x})?p({voiceTtsPref:x,voiceTts:x}):p({voiceTtsPref:x});}function ue(x){if(s.voiceStatus!=="connected"||!l||!l.send({type:"text_input",text:x}))return  false;if(e.onUserMessage)try{e.onUserMessage({question:x,sessionId:s.sessionId});}catch(T){console.error("cvzWidget: onUserMessage failed",T);}let E=[...s.messages,{content:x,role:"USER",createdAt:new Date().toISOString()}];return p({messages:E,voiceStage:"thinking"}),b(s.sessionId||"",E),true}async function Fe(x,E,T,L=0){try{let Y=await X(L>0),me=e.chatUrl||Oe,ee=s.sessionId||"",Ce=Ec({baseUrl:me,sessionId:ee,message:x.content,persona:e.persona,authToken:Y.token,authType:Y.type,clientId:await w()??void 0,extraContext:e.extraContext,accepts:q,abortSignal:T.signal}),ve="",_r=!1,zr=!1,qt=!1,Kt=0,nu=350,Io=async()=>{if(!Kt)return;let fe=nu-(Date.now()-Kt);fe>0&&await new Promise(Ae=>setTimeout(Ae,fe));};for await(let fe of Ce){if(T.signal.aborted)break;switch(fe.type){case "session_created":case "session_continued":fe.session_id&&Q?.touch(fe.session_id),fe.session_id&&fe.session_id!==ee&&(ee=fe.session_id,p({sessionId:fe.session_id}));break;case "thinking":fe.content&&(qt||(Kt=Date.now()),qt=!0,V+=fe.content,W||(W=requestAnimationFrame(()=>{let Ae=V;V="",W=null,p({thinkingMessage:s.thinkingMessage+Ae});})));break;case "tool_call_started":fe.name&&(await Io(),qt=!0,Kt=Date.now(),p({activeToolCall:fe.name}));break;case "token":fe.content&&(qt&&(await Io(),qt=!1,Kt=0,V="",p({thinkingMessage:"",activeToolCall:null})),_+=fe.content,ve+=fe.content,M||(M=requestAnimationFrame(()=>{let Ae=_;_="",M=null,p({streamingMessage:s.streamingMessage+Ae});})));break;case "done":{if(ve&&ee){m.current=!0;let Ae={content:ve,role:"ASSISTANT",createdAt:new Date().toISOString(),sources:fe.sources},Qe=[...E,Ae];p({messages:Qe,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1,showAuthNudge:!1}),V="",setTimeout(()=>{m.current=!1;},0),await b(ee,Qe),Je(x.content,Ae,ee);}else p({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),V="";S=null;return}case "error":{let Ae=fe.code||"",Qe=fe.message||"",To=L===0&&Ie(s.endUserAuth);if((Ae==="auth_failed"||Qe.includes("401")||Qe.includes("403")||Qe.includes("Unauthorized")||Qe.includes("Forbidden"))&&L<1&&(e.getToken&&!e.apiKey||To)){N=null,To&&lt(),_r=!0;break}if(Ae==="session_expired"&&ee&&L<1){p({sessionId:null}),zr=!0;break}if(Ae==="rate_limited"&&e.endUserLicensing){p({showAuthNudge:!0,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),V="",S=null;return}let ru={content:Qe||"An error occurred",role:"SYSTEM",createdAt:new Date().toISOString()},Po=[...E,ru];p({messages:Po,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),V="",await b(ee||"",Po),S=null;return}}}if((_r||zr)&&L<1)return Fe(x,E,T,L+1);!T.signal.aborted&&!_r&&!zr&&(p({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),V="",S=null);}catch(Y){let me=L===0&&Ie(s.endUserAuth);if(Y instanceof Error&&(Y.message.includes("401")||Y.message.includes("403"))&&L<1&&(e.getToken&&!e.apiKey||me))return N=null,me&&lt(),Fe(x,E,T,L+1);throw Y}}function pe(x,E){if(E.length===0)return;let T=s.messages.indexOf(x);if(T===-1)return;let L=s.messages.slice();L[T]={...x,cards:E},p({messages:L}),b(s.sessionId||"",L).catch(F=>console.error("cvzWidget: failed to save cards",F));}function Je(x,E,T){let L=e.onAssistantMessage;L&&Promise.resolve().then(()=>L({question:x,answer:E.content,sessionId:T})).then(F=>pe(E,Fc(F))).catch(F=>console.error("cvzWidget: onAssistantMessage failed",F));}function Le(x){let E=[...s.messages].reverse().find(T=>T.role==="ASSISTANT");E&&pe(E,Fc(x));}async function je(x){if(!x.trim()||s.isStreaming||ue(x.trim()))return;S&&S.abort();let E={content:x.trim(),role:"USER",createdAt:new Date().toISOString()};if(e.onUserMessage)try{e.onUserMessage({question:E.content,sessionId:s.sessionId});}catch(L){console.error("cvzWidget: onUserMessage failed",L);}let T=[...s.messages,E];p({messages:T,isLoading:true,isStreaming:true,streamingMessage:"",thinkingMessage:"",activeToolCall:null}),V="";try{let L=new AbortController;S=L,await Fe(E,T,L);}catch(L){if(L instanceof Error&&L.name==="AbortError"){p({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),V="",S=null;return}let F={content:`Error: ${L instanceof Error?L.message:"Failed to send message"}`,role:"SYSTEM",createdAt:new Date().toISOString()},Y=[...T,F];p({messages:Y,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),V="",await b(s.sessionId||"",Y),S=null;}}async function $e(){Q?.close(),S&&(S.abort(),S=null),p({messages:[{content:e.initialGreeting||Dc,role:"SYSTEM",createdAt:new Date().toISOString()}],streamingMessage:"",thinkingMessage:"",activeToolCall:null,sessionId:null,isStreaming:false,isLoading:false}),V="",await b("",[]);}function Vt(){p({isOpen:true}),w();}function xr(){p({isOpen:false});}function Ht(x){a.saveAuth(x),jt(x);}function jt(x){ut();let E=s.showAuthNudge&&l!==null,T=s.endUserAuth;p({endUserAuth:x,showAuthNudge:false}),T&&T.email!==x.email?Ct():E&&O();}function Ct(){l&&O(),$e();}function lt(){a.clearAuth(),p({endUserAuth:null,showAuthNudge:false});}function yn(){ut(),a.forget(),p({endUserAuth:null,showAuthNudge:false}),Ct();}function $t(x){if(x.key!==a.authKey)return;let E=a.loadAuth();Ie(E)?jt(E):s.endUserAuth&&(p({endUserAuth:null,showAuthNudge:false}),Mn()===null&&Ct());}let ct=null;function ut(){ct?.abort(),ct=null,a.clearPendingLogin();}async function Wt(x){let E=new AbortController;ct=E;let T=e.chatUrl||Oe,L=await Ur(T,x.pendingId,E.signal);return L.status==="aborted"||(L.status==="verified"?Ht({token:L.chat_token,expiresAt:L.expires_at,email:L.email??x.email}):L.status==="timed_out"&&ut()),L.status}async function wr(x,E){let T=e.chatUrl||Oe,L=await J(),F=L.type==="apiKey"?await w():null,Y=await ca(T,L,x,R(),e.locale,F);ut();let me={pendingId:Y,email:x,startedAt:Date.now()};return a.savePendingLogin(me),E?.(),Wt(me)}async function kr(x,E){let T=window.open("","_blank");T&&(T.opener=null);try{let L=e.chatUrl||Oe,F=x&&Ie(s.endUserAuth)?s.endUserAuth:null,Y=F?{token:F.token,type:"bearer"}:await J(),me=Y.type==="apiKey"?await w():null,{url:ee,pendingId:Ce}=await ua(L,Y,window.location.href,R(),e.locale,me),ve=Ce?{pendingId:Ce,email:"",startedAt:Date.now()}:null;return ve&&(ut(),a.savePendingLogin(ve)),T?T.location.href=ee:window.location.href=ee,E?.(),ve?await Wt(ve):"opened"}catch(L){throw T?.close(),x&&L.status===401&&lt(),L}}function C(){s.showAuthNudge&&p({showAuthNudge:false});}function I(x){i=x;}if((async()=>{try{let x=await z(),E=[],T=null;x&&typeof x=="object"&&"messages"in x&&"sessionId"in x?(E=x.messages||[],T=x.sessionId||null):Array.isArray(x)&&(E=x),E.length===0&&(E=[{content:e.initialGreeting||Dc,role:"SYSTEM",createdAt:new Date().toISOString()}]),p({sessionId:T,messages:E});}catch(x){console.error("Failed to load messages:",x);}})(),e.endUserLicensing){typeof window<"u"&&window.addEventListener?.("storage",$t);let x=a.loadPendingLogin();x&&!s.endUserAuth&&Wt(x);let E=a.loadPendingCheckout();if(E){let T=e.chatUrl||Oe;Ur(T,E.pendingId).finally(()=>{a.clearPendingCheckout();});}}function K(){Q?.close(),d(false),typeof window<"u"&&window.removeEventListener?.("storage",$t),ct?.abort(),ct=null,l&&(l.stop(),l=null),S&&(S.abort(),S=null),M&&(cancelAnimationFrame(M),M=null),W&&(cancelAnimationFrame(W),W=null);}return {getState:()=>s,subscribe(x){return r.add(x),()=>r.delete(x)},sendMessage:je,open:Vt,close:xr,clearHistory:$e,authenticateEndUser:Ht,deauthenticateEndUser:lt,signOutEndUser:yn,loginEndUser:wr,openAccountPage:kr,dismissAuthNudge:C,getTenantAuthToken:J,setCaptchaContainer:I,addCards:Le,startVoice:x=>g(x),stopVoice:O,setVoiceTts:te,recordsVoice:ne,isFinalizingRef:m,dispose:K}}var Qh=/^(speakerphone|headset earpiece)$/,Zh=/speakerphone|conference|\bspeak ?\d|freisprechtelefon/,eg=/head(set|phone)|earphone|earbud|ear ?pods|air ?pods|\bbuds\b|hands-?free|kopfh(ö|oe)rer|ohrh(ö|oe)rer|freisprech|casque|auricular|cuffie|\bw[hf]-\d|bluetooth/,tg=/built-?in|internal|intern(es|e)?\b|integriert|(macbook|imac|iphone|ipad).*mi[ck]|microphone array|mikrofonarray|realtek|digital microphone/,ng=/webcam|camera|kamera|\busb\b|\byeti\b|\br(ø|o)de\b/;function Eo(e){let t=(e??"").trim().toLowerCase().replace(/^(default|communications|standard|kommunikation) - /,"");return Qh.test(t)?"built_in":Zh.test(t)?"external":eg.test(t)?"headset":tg.test(t)?"built_in":ng.test(t)?"external":"unknown"}function Bc(){let e=navigator,t=e.userAgent??"";return /iPad|Tablet/.test(t)||/Macintosh/.test(t)&&e.maxTouchPoints>1?"tablet":e.userAgentData?.mobile||/iPhone|Mobile/.test(t)?"phone":/Android/.test(t)?"tablet":"computer"}var rg=1e3;async function Vc(e,t){let n=[];try{n=(await Promise.race([navigator.mediaDevices.enumerateDevices(),new Promise(y=>setTimeout(()=>y([]),rg))])).filter(y=>y.kind==="audioinput");}catch{}let r=m=>m.deviceId==="default"||m.deviceId==="communications",i=n.filter(m=>!r(m)),o=i.map(m=>Eo(m.label)),a=Eo(e.label);if(a!=="unknown")return {kind:a,guessed:false,inputs:o};let s=e.getSettings?.()??{},l=n.find(m=>m.deviceId===(s.deviceId||"default")),c=s.groupId||l?.groupId,p=i.filter(m=>m===l||c&&m.groupId===c).map(m=>Eo(m.label)).find(m=>m!=="unknown");if(p)return {kind:p,guessed:false,inputs:o};if(t!=="computer"&&o.includes("headset"))return {kind:"headset",guessed:true,inputs:o};let f=new Set(o),[d]=f;return f.size===1&&d&&d!=="unknown"?{kind:d,guessed:true,inputs:o}:{kind:"unknown",guessed:false,inputs:o}}var ig=1500;async function og(e){let t=e.getSettings?.()??{},n=i=>i===void 0?void 0:!!i,r=Bc();return {device:r,...await Vc(e,r),echo_cancellation:n(t.echoCancellation),noise_suppression:n(t.noiseSuppression),auto_gain_control:n(t.autoGainControl)}}function Hc({track:e,report:t,onMicMuted:n,log:r}){let i=Date.now(),o=new AbortController,{signal:a}=o,s=false,l=null,c=false,u,p=false,f=(k,b)=>{r(`client event: ${k}`),t({type:"client_event",event:k,call_ms:Date.now()-i,...b?{mic:b}:{}});},d=async()=>{if(!(s||c||l||document.visibilityState!=="visible")){if(!navigator.wakeLock){f("wake_lock_failed");return}c=true;try{let k=await navigator.wakeLock.request("screen");if(s){k.release().catch(()=>{});return}l=k,f("wake_lock_on"),k.addEventListener("release",()=>{l===k&&(l=null),s||f("wake_lock_off");});}catch(k){r(`wake lock refused: ${String(k)}`),s||f("wake_lock_failed");}finally{c=false;}}},m=()=>{p||u!==void 0||(u=setTimeout(()=>{u=void 0,p=true,n?.(true);},ig));},y=()=>{clearTimeout(u),u=void 0,p&&(p=false,n?.(false));};return e&&(og(e).then(k=>{s||f("mic_settings",k);}),e.addEventListener("mute",()=>{f("mic_muted"),m();},{signal:a}),e.addEventListener("unmute",()=>{f("mic_unmuted"),y();},{signal:a}),e.addEventListener("ended",()=>{f("mic_ended"),m();},{signal:a}),e.muted&&(f("mic_muted"),m())),document.addEventListener("visibilitychange",()=>{let k=document.visibilityState==="visible";f(k?"page_visible":"page_hidden"),k&&d();},{signal:a}),d(),()=>{if(s)return;s=true,o.abort(),clearTimeout(u);let k=l;l=null,k?.release().catch(()=>{});}}function ag(e){let t=Object.entries({echoCancellation:e?.echoCancellation,noiseSuppression:e?.noiseSuppression,autoGainControl:e?.autoGainControl}).filter(([,n])=>typeof n=="boolean");return t.length>0?Object.fromEntries(t):true}var sg=20;async function jc(e){let{baseUrl:t,token:n,sessionId:r,audioElement:i,tts:o,mcpResources:a,accepts:s,audioProcessing:l,callbacks:c}=e,u=M=>c.onLog?.(M),p;try{p=await navigator.mediaDevices.getUserMedia({audio:ag(l)});}catch(M){throw Nc(M)}let f=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]}),d=false,m,y=()=>{if(!d){d=true,m?.();try{f.close();}catch{}if(p.getTracks().forEach(M=>{try{M.stop();}catch{}}),i)try{i.srcObject=null;}catch{}}};f.oniceconnectionstatechange=()=>{let M=f.iceConnectionState;u(`ICE: ${M}`),M==="connected"||M==="completed"?c.onStatusChange("connected"):(M==="failed"||M==="disconnected")&&(c.onStatusChange("failed"),c.onError(`ICE ${M}`));},f.ontrack=M=>{u("remote audio track received"),i&&(i.srcObject=M.streams[0]);},p.getAudioTracks().forEach(M=>f.addTrack(M,p));let k=f.createDataChannel("events"),b=[];k.onopen=()=>{u("events data channel open"),b.splice(0).forEach(M=>_(M));},k.onclose=()=>u("events data channel closed"),k.onmessage=M=>{if(typeof M.data=="string")try{c.onEvent(JSON.parse(M.data));}catch(V){u(`bad data-channel message: ${String(V)}`);}};let z=await f.createOffer();await f.setLocalDescription(z);let S=(r??"").trim()||null,N=await fetch(`${t}/api/voice/webrtc/offer`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({sdp:z.sdp,session_id:S,...typeof o=="boolean"?{tts:o}:{},...a&&a.length>0?{mcp_resources:a}:{},...s&&s.length>0?{accepts:s}:{}})});if(!N.ok)throw y(),await yr(N,"voice offer");let D=await N.json();await f.setRemoteDescription({type:"answer",sdp:D.sdp}),u("remote description set - ICE checks starting");function _(M){if(d||k.readyState!=="open")return  false;try{return k.send(JSON.stringify(M)),!0}catch(V){return u(`data-channel send failed: ${String(V)}`),false}}return d||(m=Hc({track:p.getAudioTracks()[0],report:M=>{!_(M)&&k.readyState==="connecting"&&b.length<sg&&b.push(M);},onMicMuted:c.onMicMuted,log:u})),{stop:y,send:_}}var br=null;function $c(){return br}function Wc(e){let t=In(()=>Uc(e,{voiceSessionFactory:jc}),[e]),n=rs(t.subscribe,t.getState);return Ee(()=>(br=t,()=>{br===t&&(br=null),t.dispose();}),[t]),{...n,sendMessage:t.sendMessage,open:t.open,close:t.close,clearHistory:t.clearHistory,authenticateEndUser:t.authenticateEndUser,deauthenticateEndUser:t.deauthenticateEndUser,signOutEndUser:t.signOutEndUser,loginEndUser:t.loginEndUser,openAccountPage:t.openAccountPage,dismissAuthNudge:t.dismissAuthNudge,getTenantAuthToken:t.getTenantAuthToken,setCaptchaContainer:t.setCaptchaContainer,addCards:t.addCards,startVoice:t.startVoice,stopVoice:t.stopVoice,setVoiceTts:t.setVoiceTts,recordsVoice:t.recordsVoice,isFinalizingRef:t.isFinalizingRef,dispose:t.dispose}}var lg=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"})}),cg=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"})}),qc=({active:e,connecting:t,onClick:n,label:r,darkMode:i})=>v("button",{type:"button",onClick:n,title:r||(e?"Stop voice":"Talk"),"aria-label":r||(e?"Stop voice":"Talk"),className:`cvz-flex cvz-items-center cvz-justify-center cvz-w-11 cvz-h-11 cvz-rounded-full cvz-shrink-0 cvz-transition-colors cvz-shadow-sm ${e?"cvz-bg-red-600 cvz-text-white hover:cvz-bg-red-700":i?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200"} ${t?"cvz-animate-pulse":""}`,children:e?v(cg,{}):v(lg,{})}),ug=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"})}),pg=()=>v("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:v("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"})}),Kc=({enabled:e,onToggle:t,disabled:n,muteLabel:r,unmuteLabel:i,darkMode:o})=>{let a=e?r||"Mute spoken replies":i||"Speak replies";return v("button",{type:"button",onClick:t,disabled:n,title:a,"aria-label":a,"aria-pressed":!e,className:`cvz-flex cvz-items-center cvz-justify-center cvz-w-11 cvz-h-11 cvz-rounded-full cvz-shrink-0 cvz-transition-colors cvz-shadow-sm disabled:cvz-opacity-50 ${e?o?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200":o?"cvz-bg-amber-500/20 cvz-text-amber-300 hover:cvz-bg-amber-500/30":"cvz-bg-amber-100 cvz-text-amber-700 hover:cvz-bg-amber-200"}`,children:e?v(ug,{}):v(pg,{})})},fg={idle:"",listening:"Listening",transcribing:"Transcribing",thinking:"Thinking",speaking:"Speaking"},Yc=({status:e,stage:t,darkMode:n,error:r,micMuted:i})=>{let o;if(e==="connecting")o="Connecting";else if(e==="failed")o="Voice error";else if(e==="connected"&&i)o="Mic muted";else if(e==="connected")o=fg[t]||"Connected";else return null;return v("span",{title:e==="failed"&&r?r:void 0,className:`cvz-rounded-full cvz-px-2.5 cvz-py-1 cvz-text-[11px] cvz-font-medium cvz-whitespace-nowrap ${e==="failed"?"cvz-bg-red-500/20 cvz-text-red-100":n?"cvz-bg-white/10 cvz-text-gray-100":"cvz-bg-white/20 cvz-text-white"}`,children:o})};var Gc="cvz_voice_consent";function Xc(e){try{return localStorage.getItem(Gc)===e.version}catch{return  false}}function Jc(e){try{localStorage.setItem(Gc,e.version);}catch{}}var Qc=({consent:e,onAccept:t,onCancel:n,darkMode:r})=>v("div",{role:"dialog","aria-label":e.title,className:`cvz-px-4 cvz-py-3 cvz-text-sm cvz-border-t cvz-overflow-y-auto cvz-shrink-0 ${r?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100":"cvz-bg-amber-50 cvz-border-amber-200 cvz-text-gray-800"}`,style:{maxHeight:"60%"},children:[v("p",{className:"cvz-font-semibold",children:e.title}),v("p",{className:"cvz-mt-1",children:e.text}),e.privacyUrl&&v("p",{className:"cvz-mt-1",children:v("a",{href:e.privacyUrl,target:"_blank",rel:"noopener",className:"cvz-underline",children:e.privacyLabel||"Privacy policy"})}),v("div",{className:"cvz-mt-3 cvz-flex cvz-gap-2",children:[v("button",{type:"button",onClick:t,className:"cvz-px-4 cvz-py-2 cvz-rounded-full cvz-font-medium cvz-bg-blue-600 cvz-text-white hover:cvz-bg-blue-700",children:e.acceptLabel}),v("button",{type:"button",onClick:n,className:`cvz-px-4 cvz-py-2 cvz-rounded-full cvz-font-medium ${r?"cvz-bg-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-600":"cvz-bg-gray-100 cvz-text-gray-700 hover:cvz-bg-gray-200"}`,children:e.cancelLabel})]})]}),Zc=({text:e,darkMode:t})=>v("div",{role:"status",className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-gap-2 cvz-shrink-0 ${t?"cvz-bg-gray-800 cvz-text-gray-100":"cvz-bg-amber-50 cvz-text-gray-800"}`,children:[v("span",{className:"cvz-w-2 cvz-h-2 cvz-rounded-full cvz-bg-red-600 cvz-animate-pulse cvz-shrink-0"}),v("span",{children:e})]});var dg=({config:e})=>{let t=Wc(e),n=et(null),r=t.voiceStatus==="connecting"||t.voiceStatus==="connected",i=t.voiceStatus==="connected"&&t.voiceTts!==null?t.voiceTts:t.voiceTtsPref??true,o=e.voiceConsent,[a,s]=he(false),[l,c]=he(false),u=et(false),p=async()=>{if(!u.current){u.current=true;try{let y=!!o&&await t.recordsVoice();c(y),o&&y&&!Xc(o)?s(!0):await t.startVoice(n.current);}finally{u.current=false;}}},f=()=>{o&&(Jc(o),s(false),t.startVoice(n.current));},d=()=>{r?t.stopVoice():p();},m=et(false);return Ee(()=>{e.voiceAutoStart&&(t.isOpen&&!m.current&&t.voiceStatus==="idle"&&(m.current=true,p()),t.isOpen||(m.current=false));},[t.isOpen,e.voiceAutoStart]),v(zc,{config:e,core:t,headerAccessory:v(Yc,{status:t.voiceStatus,stage:t.voiceStage,darkMode:e.darkMode,error:t.voiceError,micMuted:t.voiceMicMuted}),inputAccessory:v(be,{children:[v(qc,{active:r,connecting:t.voiceStatus==="connecting",onClick:d,label:e.voiceButtonLabel,darkMode:e.darkMode}),v(Kc,{enabled:i,onToggle:()=>t.setVoiceTts(!i),disabled:t.voiceStatus==="connecting",muteLabel:e.voiceMuteLabel,unmuteLabel:e.voiceUnmuteLabel,darkMode:e.darkMode})]}),inputNotice:o&&l&&r?v(Zc,{text:o.recordingLabel,darkMode:e.darkMode}):o&&a?v(Qc,{consent:o,onAccept:f,onCancel:()=>s(false),darkMode:e.darkMode}):null,footer:v("audio",{ref:n,autoPlay:true,style:{display:"none"}})})},eu=dg;var mg="cvz-voice-widget-host",Ao=class{hostElement=null;root=null;buildId="68a02b0-2027-01-01T16:27:50.030Z";init(t){if(this.hostElement){console.warn("cvzVoiceWidget is already initialized.");return}console.log("init: Initializing cvzVoiceWidget...",this.buildId),{hostElement:this.hostElement,root:this.root}=Xo(t,eu,mg);}addCards(t){let n=$c();if(!n){console.warn("addCards: cvzVoiceWidget is not initialized.");return}n.addCards(t);}hide(){if(!this.hostElement){console.warn("hide: cvzVoiceWidget is not initialized.");return}this.root&&(Qt(null,this.root),this.root=null),this.hostElement&&(this.hostElement.remove(),this.hostElement=null);}},tu=new Ao;typeof window<"u"&&(window.cvzVoiceWidget=tu);var LC=tu;
return LC;})();