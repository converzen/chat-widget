(function(exports){'use strict';var Du=Object.create;var xr=Object.defineProperty;var Ou=Object.getOwnPropertyDescriptor;var Fu=Object.getOwnPropertyNames;var Uu=Object.getPrototypeOf,Bu=Object.prototype.hasOwnProperty;var Vt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},So=(e,t)=>{for(var n in t)xr(e,n,{get:t[n],enumerable:true});},Hu=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Fu(t))!Bu.call(e,i)&&i!==n&&xr(e,i,{get:()=>t[i],enumerable:!(r=Ou(t,i))||r.enumerable});return e};var Co=(e,t,n)=>(n=e!=null?Du(Uu(e)):{},Hu(xr(n,"default",{value:e,enumerable:true}),e));var el=Vt((Cv,Za)=>{"use strict";var Xa=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,Kc=/\n/g,Yc=/^\s*/,Xc=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,Gc=/^:\s*/,Jc=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,Qc=/^[;\s]*/,Zc=/^\s+|\s+$/g,ep=`
`,Ga="/",Ja="*",dt="",tp="comment",np="declaration";function rp(e,t){if(typeof e!="string")throw new TypeError("First argument must be a string");if(!e)return [];t=t||{};var n=1,r=1;function i(d){var y=d.match(Kc);y&&(n+=y.length);var z=d.lastIndexOf(ep);r=~z?d.length-z:r+d.length;}function o(){var d={line:n,column:r};return function(y){return y.position=new a(d),u(),y}}function a(d){this.start=d,this.end={line:n,column:r},this.source=t.source;}a.prototype.content=e;function l(d){var y=new Error(t.source+":"+n+":"+r+": "+d);if(y.reason=d,y.filename=t.source,y.line=n,y.column=r,y.source=e,!t.silent)throw y}function s(d){var y=d.exec(e);if(y){var z=y[0];return i(z),e=e.slice(z.length),y}}function u(){s(Yc);}function p(d){var y;for(d=d||[];y=c();)y!==!1&&d.push(y);return d}function c(){var d=o();if(!(Ga!=e.charAt(0)||Ja!=e.charAt(1))){for(var y=2;dt!=e.charAt(y)&&(Ja!=e.charAt(y)||Ga!=e.charAt(y+1));)++y;if(y+=2,dt===e.charAt(y-1))return l("End of comment missing");var z=e.slice(2,y-2);return r+=2,i(z),e=e.slice(y),r+=2,d({type:tp,comment:z})}}function f(){var d=o(),y=s(Xc);if(y){if(c(),!s(Gc))return l("property missing ':'");var z=s(Jc),b=d({type:np,property:Qa(y[0].replace(Xa,dt)),value:z?Qa(z[0].replace(Xa,dt)):dt});return s(Qc),b}}function m(){var d=[];p(d);for(var y;y=f();)y!==!1&&(d.push(y),p(d));return d}return u(),m()}function Qa(e){return e?e.replace(Zc,dt):dt}Za.exports=rp;});var tl=Vt(Zt=>{"use strict";var ip=Zt&&Zt.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(Zt,"__esModule",{value:!0});Zt.default=ap;var op=ip(el());function ap(e,t){let n=null;if(!e||typeof e!="string")return n;let r=(0,op.default)(e),i=typeof t=="function";return r.forEach(o=>{if(o.type!=="declaration")return;let{property:a,value:l}=o;i?t(a,l,o):l&&(n=n||{},n[a]=l);}),n}});var rl=Vt(Bn=>{"use strict";Object.defineProperty(Bn,"__esModule",{value:!0});Bn.camelCase=void 0;var lp=/^--[a-zA-Z0-9_-]+$/,sp=/-([a-z])/g,up=/^[^-]+$/,cp=/^-(webkit|moz|ms|o|khtml)-/,pp=/^-(ms)-/,fp=function(e){return !e||up.test(e)||lp.test(e)},mp=function(e,t){return t.toUpperCase()},nl=function(e,t){return "".concat(t,"-")},dp=function(e,t){return t===void 0&&(t={}),fp(e)?e:(e=e.toLowerCase(),t.reactCompat?e=e.replace(pp,nl):e=e.replace(cp,nl),e.replace(sp,mp))};Bn.camelCase=dp;});var ol=Vt((Zr,il)=>{"use strict";var hp=Zr&&Zr.__importDefault||function(e){return e&&e.__esModule?e:{default:e}},gp=hp(tl()),vp=rl();function Qr(e,t){var n={};return !e||typeof e!="string"||(0,gp.default)(e,function(r,i){r&&i&&(n[(0,vp.camelCase)(r,t)]=i);}),n}Qr.default=Qr;il.exports=Qr;});var Ts=Vt((n0,Is)=>{"use strict";var cr=Object.prototype.hasOwnProperty,As=Object.prototype.toString,ks=Object.defineProperty,_s=Object.getOwnPropertyDescriptor,zs=function(t){return typeof Array.isArray=="function"?Array.isArray(t):As.call(t)==="[object Array]"},Ss=function(t){if(!t||As.call(t)!=="[object Object]")return !1;var n=cr.call(t,"constructor"),r=t.constructor&&t.constructor.prototype&&cr.call(t.constructor.prototype,"isPrototypeOf");if(t.constructor&&!n&&!r)return !1;var i;for(i in t);return typeof i>"u"||cr.call(t,i)},Cs=function(t,n){ks&&n.name==="__proto__"?ks(t,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):t[n.name]=n.newValue;},Es=function(t,n){if(n==="__proto__")if(cr.call(t,n)){if(_s)return _s(t,n).value}else return;return t[n]};Is.exports=function e(){var t,n,r,i,o,a,l=arguments[0],s=1,u=arguments.length,p=!1;for(typeof l=="boolean"&&(p=l,l=arguments[1]||{},s=2),(l==null||typeof l!="object"&&typeof l!="function")&&(l={});s<u;++s)if(t=arguments[s],t!=null)for(n in t)r=Es(l,n),i=Es(t,n),l!==i&&(p&&i&&(Ss(i)||(o=zs(i)))?(o?(o=!1,a=r&&zs(r)?r:[]):a=r&&Ss(r)?r:{},Cs(l,{name:n,newValue:e(p,a,i)})):typeof i<"u"&&Cs(l,{name:n,newValue:i}));return l};});var kn,H,Po,nt,Eo,Lo,Mo,wr,vn,Wt,Ro,zr,kr,_r,bn={},xn=[],Wu=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,$t=Array.isArray;function We(e,t){for(var n in t)e[n]=t[n];return e}function Sr(e){e&&e.parentNode&&e.parentNode.removeChild(e);}function Ue(e,t,n){var r,i,o,a={};for(o in t)o=="key"?r=t[o]:o=="ref"?i=t[o]:a[o]=t[o];if(arguments.length>2&&(a.children=arguments.length>3?kn.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)a[o]===void 0&&(a[o]=e.defaultProps[o]);return yn(e,a,r,i,null)}function yn(e,t,n,r,i){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Po,__i:-1,__u:0};return i==null&&H.vnode!=null&&H.vnode(o),o}function we(e){return e.children}function Ne(e,t){this.props=e,this.context=t;}function pt(e,t){if(t==null)return e.__?pt(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?pt(e):null}function $u(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],i=[],o=We({},t);o.__v=t.__v+1,H.vnode&&H.vnode(o),Cr(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??pt(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,Uo(r,o,i),t.__e=t.__=null,o.__e!=n&&No(o);}}function No(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),No(e)}function Ao(e){(!e.__d&&(e.__d=true)&&nt.push(e)&&!wn.__r++||Eo!=H.debounceRendering)&&((Eo=H.debounceRendering)||Lo)(wn);}function wn(){try{for(var e,t=1;nt.length;)nt.length>t&&nt.sort(Mo),e=nt.shift(),t=nt.length,$u(e);}finally{nt.length=wn.__r=0;}}function Do(e,t,n,r,i,o,a,l,s,u,p){var c,f,m,d,y,z,b=r&&r.__k||xn,_=t.length;for(s=qu(n,t,b,s,_),c=0;c<_;c++)(m=n.__k[c])!=null&&(f=m.__i!=-1&&b[m.__i]||bn,m.__i=c,z=Cr(e,m,f,i,o,a,l,s,u,p),d=m.__e,m.ref&&f.ref!=m.ref&&(f.ref&&Er(f.ref,null,m),p.push(m.ref,m.__c||d,m)),y==null&&d!=null&&(y=d),4&m.__u?(s=Oo(m,s,e),f.__e&&(f.__e=null)):typeof m.type=="function"&&z!==void 0?s=z:d&&(s=d.nextSibling),m.__u&=-7);return n.__e=y,s}function qu(e,t,n,r,i){var o,a,l,s,u,p=n.length,c=p,f=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=yn(null,a,null,null,null):$t(a)?a=e.__k[o]=yn(we,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=yn(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,s=o+f,a.__=e,a.__b=e.__b+1,l=null,(u=a.__i=Ku(a,n,s,c))!=-1&&(c--,(l=n[u])&&(l.__u|=2)),l==null||l.__v==null?(u==-1&&(i>p?f--:i<p&&f++),typeof a.type!="function"&&(a.__u|=4)):u!=s&&(u==s-1?f--:u==s+1?f++:(u>s?f--:f++,a.__u|=4))):e.__k[o]=null;if(c)for(o=0;o<p;o++)(l=n[o])!=null&&(2&l.__u)==0&&(l.__e==r&&(r=pt(l)),Ho(l,l));return r}function Oo(e,t,n){var r,i;if(typeof e.type=="function"){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=Oo(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=pt(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function qt(e,t){return t=t||[],e==null||typeof e=="boolean"||($t(e)?e.some(function(n){qt(n,t);}):t.push(e)),t}function Ku(e,t,n,r){var i,o,a,l=e.key,s=e.type,u=t[n],p=u!=null&&(2&u.__u)==0;if(u===null&&l==null||p&&l==u.key&&s==u.type)return n;if(r>(p?1:0)){for(i=n-1,o=n+1;i>=0||o<t.length;)if((u=t[a=i>=0?i--:o++])!=null&&(2&u.__u)==0&&l==u.key&&s==u.type)return a}return  -1}function Io(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Wu.test(t)?n:n+"px";}function gn(e,t,n,r,i){var o,a;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else {if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Io(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||Io(e.style,t,n[t]);}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Ro,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[Wt]=r[Wt]:(n[Wt]=zr,e.addEventListener(t,o?_r:kr,o)):e.removeEventListener(t,o?_r:kr,o);else {if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===false&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n));}}function To(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[vn]==null)t[vn]=zr++;else if(t[vn]<n[Wt])return;return n(H.event?H.event(t):t)}}}function Cr(e,t,n,r,i,o,a,l,s,u){var p,c,f,m,d,y,z,b,_,C,M,L,k,W,K,$,w=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(s=!!(32&n.__u),o=[l=t.__e=n.__e]),(p=H.__b)&&p(t);e:if(typeof w=="function"){c=a.length;try{if(_=t.props,C=w.prototype&&w.prototype.render,M=(p=w.contextType)&&r[p.__c],L=p?M?M.props.value:p.__:r,n.__c?b=(f=t.__c=n.__c).__=f.__E:(C?t.__c=f=new w(_,L):(t.__c=f=new Ne(_,L),f.constructor=w,f.render=Xu),M&&M.sub(f),f.state||(f.state={}),f.__n=r,m=f.__d=!0,f.__h=[],f._sb=[]),C&&f.__s==null&&(f.__s=f.state),C&&w.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=We({},f.__s)),We(f.__s,w.getDerivedStateFromProps(_,f.__s))),d=f.props,y=f.state,f.__v=t,m)C&&w.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),C&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else {if(C&&w.getDerivedStateFromProps==null&&_!==d&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(_,L),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(_,f.__s,L)===!1){t.__v!=n.__v&&(f.props=_,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(G){G&&(G.__=t);}),xn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&a.push(f),l=pt(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(_,f.__s,L),C&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(d,y,z);});}if(f.context=L,f.props=_,f.__P=e,f.__e=!1,k=H.__r,W=0,C)f.state=f.__s,f.__d=!1,k&&k(t),p=f.render(f.props,f.state,f.context),xn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,k&&k(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++W<25);f.state=f.__s,f.getChildContext!=null&&(r=We(We({},r),f.getChildContext())),C&&!m&&f.getSnapshotBeforeUpdate!=null&&(z=f.getSnapshotBeforeUpdate(d,y)),K=p!=null&&p.type===we&&p.key==null?Bo(p.props.children):p,l=Do(e,$t(K)?K:[K],t,n,r,i,o,a,l,s,u),f.base=t.__e,t.__u&=-161,f.__h.length&&a.push(f),b&&(f.__E=f.__=null);}catch(G){if(a.length=c,t.__v=null,s||o!=null){if(G.then){for(t.__u|=s?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;o!=null&&(o[o.indexOf(l)]=null),t.__e=l;}else if(o!=null)for($=o.length;$--;)Sr(o[$]);}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),G.then||Fo(t),H.__e(G,t,n);}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=Yu(n.__e,t,n,r,i,o,a,s,u);return (p=H.diffed)&&p(t),128&t.__u?void 0:l}function Fo(e){e&&(e.__c&&(e.__c.__e=true),e.__k&&e.__k.some(Fo));}function Uo(e,t,n){for(var r=0;r<n.length;r++)Er(n[r],n[++r],n[++r]);H.__c&&H.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i);});}catch(o){H.__e(o,i.__v);}});}function Bo(e){return typeof e!="object"||e==null||e.__b>0?e:$t(e)?e.map(Bo):e.constructor!==void 0?null:We({},e)}function Yu(e,t,n,r,i,o,a,l,s){var u,p,c,f,m,d,y,z=n.props||bn,b=t.props,_=t.type;if(_=="svg"?i="http://www.w3.org/2000/svg":_=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(u=0;u<o.length;u++)if((m=o[u])&&"setAttribute"in m==!!_&&(_?m.localName==_:m.nodeType==3)){e=m,o[u]=null;break}}if(e==null){if(_==null)return document.createTextNode(b);e=document.createElementNS(i,_,b.is&&b),l&&(H.__m&&H.__m(t,o),l=false),o=null;}if(_==null)z===b||l&&e.data==b||(e.data=b);else {if(o=_=="textarea"&&b.defaultValue!=null?null:o&&kn.call(e.childNodes),!l&&o!=null)for(z={},u=0;u<e.attributes.length;u++)z[(m=e.attributes[u]).name]=m.value;for(u in z)m=z[u],u=="dangerouslySetInnerHTML"?c=m:u=="children"||u in b||u=="value"&&"defaultValue"in b||u=="checked"&&"defaultChecked"in b||gn(e,u,null,m,i);for(u in b)m=b[u],u=="children"?f=m:u=="dangerouslySetInnerHTML"?p=m:u=="value"?d=m:u=="checked"?y=m:l&&typeof m!="function"||z[u]===m||gn(e,u,m,z[u],i);if(p)l||c&&(p.__html==c.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(c&&(e.innerHTML=""),Do(t.type=="template"?e.content:e,$t(f)?f:[f],t,n,r,_=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:n.__k&&pt(n,0),l,s),o!=null)for(u=o.length;u--;)Sr(o[u]);l&&_!="textarea"||(u="value",_=="progress"&&d==null?e.removeAttribute("value"):d!=null&&(d!==e[u]||_=="progress"&&!d||_=="option"&&d!=z[u])&&gn(e,u,d,z[u],i),u="checked",y!=null&&y!=e[u]&&gn(e,u,y,z[u],i));}return e}function Er(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t));}else e.current=t;}catch(i){H.__e(i,n);}}function Ho(e,t,n){var r,i;if(H.unmount&&H.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||Er(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount();}catch(o){H.__e(o,t);}r.base=r.__P=r.__n=null;}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&Ho(r[i],t,n||typeof e.type!="function");n||Sr(e.__e),e.__c=e.__=e.__e=void 0;}function Xu(e,t,n){return this.constructor(e,n)}function Kt(e,t,n){var r,i,o,a;t==document&&(t=document.documentElement),H.__&&H.__(e,t),i=(r="undefined"=="function")?null:t.__k,o=[],a=[],Cr(t,e=(t).__k=Ue(we,null,[e]),i||bn,bn,t.namespaceURI,i?null:t.firstChild?kn.call(t.childNodes):null,o,i?i.__e:t.firstChild,r,a),Uo(o,e,a),e.props.children=null;}kn=xn.slice,H={__e:function(e,t,n,r){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),a=i.__d),a)return i.__E=i}catch(l){e=l;}throw e}},Po=0,Ne.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=We({},this.state),typeof e=="function"&&(e=e(We({},n),this.props)),e&&We(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Ao(this));},Ne.prototype.forceUpdate=function(e){this.__v&&(this.__e=true,e&&this.__h.push(e),Ao(this));},Ne.prototype.render=we,nt=[],Lo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Mo=function(e,t){return e.__v.__b-t.__v.__b},wn.__r=0,wr=Math.random().toString(8),vn="__d"+wr,Wt="__a"+wr,Ro=/(PointerCapture)$|Capture$/i,zr=0,kr=To(false),_r=To(true);var Et,te,Ar,jo,zn=0,Go=[],oe=H,Vo=oe.__b,Wo=oe.__r,$o=oe.diffed,qo=oe.__c,Ko=oe.unmount,Yo=oe.__;function Sn(e,t){oe.__h&&oe.__h(te,e,zn||t),zn=0;var n=te.__H||(te.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function ye(e){return zn=1,Jo(Zo,e)}function Jo(e,t,n){var r=Sn(Et++,2);if(r.t=e,!r.__c&&(r.__=[Zo(void 0,t),function(l){var s=r.__N?r.__N[0]:r.__[0],u=r.t(s,l);s!==u&&(r.__N=[u,r.__[1]],r.__c.setState({}));}],r.__c=te,!te.__f)){var i=function(l,s,u){if(!r.__c.__H)return  true;var p=false,c=r.__c.props!==l;if(r.__c.__H.__.some(function(m){if(m.__N){p=true;var d=m.__[0];m.__=m.__N,m.__N=void 0,d!==m.__[0]&&(c=true);}}),o){var f=o.call(this,l,s,u);return p?f||c:f}return !p||c};te.__f=true;var o=te.shouldComponentUpdate,a=te.componentWillUpdate;te.componentWillUpdate=function(l,s,u){if(this.__e){var p=o;o=void 0,i(l,s,u),o=p;}a&&a.call(this,l,s,u);},te.shouldComponentUpdate=i;}return r.__N||r.__}function De(e,t){var n=Sn(Et++,3);!oe.__s&&Tr(n.__H,t)&&(n.__=e,n.u=t,te.__H.__h.push(n));}function Qo(e,t){var n=Sn(Et++,4);!oe.__s&&Tr(n.__H,t)&&(n.__=e,n.u=t,te.__h.push(n));}function Cn(e){return zn=5,En(function(){return {current:e}},[])}function En(e,t){var n=Sn(Et++,7);return Tr(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Gu(){for(var e;e=Go.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(_n),t.__h.some(Ir),t.__h=[];}catch(n){t.__h=[],oe.__e(n,e.__v);}}}oe.__b=function(e){te=null,Vo&&Vo(e);},oe.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Yo&&Yo(e,t);},oe.__r=function(e){Wo&&Wo(e),Et=0;var t=(te=e.__c).__H;t&&(Ar===te?(t.__h=[],te.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})):(t.__h.some(_n),t.__h.some(Ir),t.__h=[],Et=0)),Ar=te;},oe.diffed=function(e){$o&&$o(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Go.push(t)!==1&&jo===oe.requestAnimationFrame||((jo=oe.requestAnimationFrame)||Ju)(Gu)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0);})),Ar=te=null;},oe.__c=function(e,t){t.some(function(n){try{n.__h.some(_n),n.__h=n.__h.filter(function(r){return !r.__||Ir(r)});}catch(r){t.some(function(i){i.__h&&(i.__h=[]);}),t=[],oe.__e(r,n.__v);}}),qo&&qo(e,t);},oe.unmount=function(e){Ko&&Ko(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{_n(r);}catch(i){t=i;}}),n.__H=void 0,t&&oe.__e(t,n.__v));};var Xo=typeof requestAnimationFrame=="function";function Ju(e){var t,n=function(){clearTimeout(r),Xo&&cancelAnimationFrame(t),setTimeout(e);},r=setTimeout(n,35);Xo&&(t=requestAnimationFrame(n));}function _n(e){var t=te,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),te=t;}function Ir(e){var t=te;e.__c=e.__(),te=t;}function Tr(e,t){return !e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Zo(e,t){return typeof t=="function"?t(e):t}function ec(e,t){for(var n in t)e[n]=t[n];return e}function ea(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return  true;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return  true;return  false}function ua(e,t){var n=t(),r=ye({t:{__:n,u:t}}),i=r[0].t,o=r[1];return Qo(function(){i.__=n,i.u=t,Pr(i)&&o({t:i});},[e,n,t]),De(function(){return Pr(i)&&o({t:i}),e(function(){Pr(i)&&o({t:i});})},[e]),n}function Pr(e){try{return !((t=e.__)===(n=e.u())&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return  true}var t,n;}function ta(e,t){this.props=e,this.context=t;}(ta.prototype=new Ne).isPureReactComponent=true,ta.prototype.shouldComponentUpdate=function(e,t){return ea(this.props,e)||ea(this.state,t)};var na=H.__b;H.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),na&&na(e);};var tc=H.__e;H.__e=function(e,t,n,r){if(e.then){for(var i,o=t;o=o.__;)if((i=o.__c)&&i.__c)return t.__e==null&&(t.__e=n.__e,t.__k=n.__k||[]),i.__c(e,t)}tc(e,t,n,r);};var ra=H.unmount;function ca(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c();}),e.__c.__H=null),(e=ec({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=true,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return ca(r,t,n)})),e}function pa(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return pa(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=true,e.__c.__P=n)),e}function Lr(){this.__u=0,this.o=null,this.__b=null;}function fa(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function An(){this.i=null,this.l=null;}H.unmount=function(e){var t=e.__c;t&&(t.__z=true),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),ra&&ra(e);},(Lr.prototype=new Ne).__c=function(e,t){var n=t.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var i=fa(r.__v),o=false,a=function(){o||r.__z||(o=true,n.__R=null,i?i(s):s());};n.__R=a;var l=n.__P;n.__P=null;var s=function(){if(!--r.__u){if(r.state.__a){var u=r.state.__a;r.__v.__k[0]=pa(u,u.__c.__P,u.__c.__O);}var p;for(r.setState({__a:r.__b=null});p=r.o.pop();)p.__P=l,p.forceUpdate();}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(a,a);},Lr.prototype.componentWillUnmount=function(){this.o=[];},Lr.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=ca(this.__b,n,r.__O=r.__P);}this.__b=null;}var i=t.__a&&Ue(we,null,e.fallback);return i&&(i.__u&=-33),[Ue(we,null,t.__a?null:e.children),i]};var ia=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2];}};(An.prototype=new Ne).__a=function(e){var t=this,n=fa(t.__v),r=t.l.get(e);return r[0]++,function(i){var o=function(){t.props.revealOrder?(r.push(i),ia(t,e,r)):i();};n?n(o):o();}},An.prototype.render=function(e){this.i=null,this.l=new Map;var t=qt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},An.prototype.componentDidUpdate=An.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){ia(e,n,t);});};var nc=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,rc=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,ic=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,oc=/[A-Z0-9]/g,ac=typeof document<"u",lc=function(e){return (typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Ne.prototype.isReactComponent=true,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Ne.prototype,e,{configurable:true,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:true,writable:true,value:t});}});});var oa=H.event;H.event=function(e){return oa&&(e=oa(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var sc={configurable:true,get:function(){return this.class}},aa=H.vnode;H.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,i={},o=r.indexOf("-")==-1;for(var a in n){var l=n[a];if(!(a==="value"&&"defaultValue"in n&&l==null||ac&&a==="children"&&r==="noscript"||a==="class"||a==="className")){var s=a.toLowerCase();a==="defaultValue"&&"value"in n&&n.value==null?a="value":a==="download"&&l===true?l="":s==="translate"&&l==="no"?l=false:s[0]==="o"&&s[1]==="n"?s==="ondoubleclick"?a="ondblclick":s!=="onchange"||r!=="input"&&r!=="textarea"||lc(n.type)?s==="onfocus"?a="onfocusin":s==="onblur"?a="onfocusout":ic.test(a)&&(a=s):s=a="oninput":o&&rc.test(a)?a=a.replace(oc,"-$&").toLowerCase():l===null&&(l=void 0),s==="oninput"&&i[a=s]&&(a="oninputCapture"),i[a]=l;}}r=="select"&&(i.multiple&&Array.isArray(i.value)&&(i.value=qt(n.children).forEach(function(u){u.props.selected=i.value.indexOf(u.props.value)!=-1;})),i.defaultValue!=null&&(i.value=qt(n.children).forEach(function(u){u.props.selected=i.multiple?i.defaultValue.indexOf(u.props.value)!=-1:i.defaultValue==u.props.value;}))),n.class&&!n.className?(i.class=n.class,Object.defineProperty(i,"className",sc)):n.className&&(i.class=i.className=n.className),t.props=i;})(e),e.$$typeof=nc,aa&&aa(e);};var la=H.__r;H.__r=function(e){la&&la(e),e.__c;};var sa=H.diffed;H.diffed=function(e){sa&&sa(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value);};async function*uc(e){let t=new TextDecoder,n="",r=0;try{for(;;){let{done:i,value:o}=await e.read();if(i){if(n.trim()){let l=cc(n);for(let s of l)r+=1,yield s;}break}n+=t.decode(o,{stream:!0});let a=n.split(`
`);n=a.pop()||"";for(let l of a)if(l.startsWith("data: ")){let s=l.slice(6).trim();if(s)try{let u=JSON.parse(s);r+=1,yield u;}catch(u){console.error("Failed to parse SSE data:",s,u);}}}}finally{e.releaseLock(),console.log(`parseSSEStream: yielded ${r} events`);}}function cc(e){let t=[],n=e.split(`
`);for(let r of n)if(r.startsWith("data: ")){let i=r.slice(6).trim();if(i)try{t.push(JSON.parse(i));}catch(o){console.error("Failed to parse SSE data:",i,o);}}return t}async function*da(e){let{baseUrl:t,message:n,sessionId:r,persona:i,authToken:o,authType:a,maxTokens:l,clientId:s,extraContext:u,abortSignal:p}=e,c={"Content-Type":"application/json",Accept:"text/event-stream"};s&&(c["X-Client-Id"]=s),a==="apiKey"?c["X-API-Key"]=o:c.Authorization=`Bearer ${o}`;let f={message:n};!r&&a==="apiKey"&&i&&(f.persona=typeof i=="string"?{alias:i}:i),r&&(f.session=r),l&&(f.max_tokens=l),u&&Object.assign(f,u);let m;r?m="/api/chat/continuation/stream":m="/api/chat/completion/stream";let d=await fetch(`${t}${m}`,{method:"POST",headers:c,body:JSON.stringify(f),signal:p});if(!d.ok){let z=`HTTP ${d.status}: ${d.statusText}`;try{console.error(`error from completion: ${d.status} : ${d.statusText}`),z=(await d.json()).message||z;}catch{}yield {type:"error",message:`${d.status} ${z}`};return}if(!d.body){yield {type:"error",message:"No response body received"};return}let y=d.body.getReader();yield*uc(y);}var Nr="cvz_client_id",At="cvz_client_id_v2",Yt="cvz_client_id_captcha_gated",ga="cvz_client_id_last_forced_reissue",va="issue_client_id";var pc=["invalid client_id","client_id does not belong to this account"];function fc(e){return typeof e=="object"&&e!==null&&"provider"in e&&"site_key"in e}function Tt(e){try{return localStorage.getItem(e)}catch{return null}}function Pt(e,t){try{localStorage.setItem(e,t);}catch{}}function rt(e,t){return `${e}:${t}`}function It(e){try{localStorage.removeItem(e);}catch{}}function mc(e){return Tt(rt(Yt,e))==="1"}function dc(e,t){Pt(rt(Yt,e),t?"1":"0");}function hc(e){let t=Tt(At);if(!t)return null;Pt(rt(At,e),t);let n=Tt(Yt);return n!==null&&Pt(rt(Yt,e),n),It(At),It(Yt),It(ga),t}function ya(e){let t=e instanceof Error?e.message:typeof e=="string"?e:"";return pc.some(n=>t.includes(n))}function gc(){let e=Tt(Nr);if(e)return e;let t=crypto.randomUUID();return Pt(Nr,t),t}var Mr=null;function vc(e){return Mr||(Mr=new Promise((t,n)=>{let r=document.createElement("script");r.src=`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(e)}`,r.async=true,r.onload=()=>t(),r.onerror=()=>n(new Error("failed to load reCAPTCHA script")),document.head.appendChild(r);})),Mr}async function yc(e){return await vc(e),new Promise((t,n)=>{if(!window.grecaptcha){n(new Error("grecaptcha unavailable after script load"));return}window.grecaptcha.ready(()=>{window.grecaptcha.execute(e,{action:va}).then(t,n);});})}var Rr=null;function bc(){return Rr||(Rr=new Promise((e,t)=>{let n=document.createElement("script");n.src="https://challenges.cloudflare.com/turnstile/v0/api.js",n.async=true,n.onload=()=>e(),n.onerror=()=>t(new Error("failed to load Turnstile script")),document.head.appendChild(n);})),Rr}async function xc(e,t){return await bc(),new Promise((n,r)=>{if(!window.turnstile){r(new Error("turnstile unavailable after script load"));return}let i=t?.getContainer?.()??null,o=i??document.createElement("div"),a=!i;a?(o.style.position="fixed",o.style.top="-9999px",o.style.left="-9999px",document.body.appendChild(o)):o.replaceChildren();let l,s=()=>{t?.onPending?.(false),l&&window.turnstile?.remove(l),a&&o.remove();};t?.onPending?.(true),l=window.turnstile.render(o,{sitekey:e,action:va,callback:u=>{n(u),s();},"error-callback":u=>{r(u instanceof Error?u:new Error("Turnstile challenge failed")),s();}});})}function wc(e,t,n){return e==="recaptcha_v3"?yc(t):xc(t,n)}function ha(e,t,n){return fetch(`${e}/api/chat/client_id`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({widget_public_id:t,...n?{recaptcha_token:n}:{}})})}async function Dr(e,t,n){if(!t)return gc();let r=Tt(rt(At,t))??hc(t);if(r)return r;try{let i=await ha(e,t),o=!1;if(i.status===400){let l=await i.json();if(fc(l)){o=!0;let s=await wc(l.provider,l.site_key,n);i=await ha(e,t,s);}else return console.warn("cvzWidget: client_id issuance failed (400)"),null}if(!i.ok)return console.warn(`cvzWidget: client_id issuance failed (${i.status})`),null;dc(t,o);let a=await i.json();return Pt(rt(At,t),a.client_id),It(Nr),a.client_id}catch(i){return console.warn("cvzWidget: client_id issuance failed",i),null}}async function ba(e,t,n){if(!t)return null;let r=rt(At,t),i=rt(ga,t);if(!mc(t)){let o=Number(Tt(i)??"0");if(Date.now()-o<36e5)return It(r),null}return Pt(i,String(Date.now())),It(r),Dr(e,t,n)}var kc="cvz_chat_history";function _c(e){let t=new TextEncoder().encode(e),n="";return t.forEach(r=>{n+=String.fromCharCode(r);}),btoa(n)}function zc(e){let t=atob(e),n=Uint8Array.from(t,r=>r.charCodeAt(0));return new TextDecoder().decode(n)}function Or(e=kc){async function t(r,i){try{localStorage.setItem(e,_c(JSON.stringify({sessionId:r,messages:i})));}catch{}}async function n(){let r={sessionId:"",messages:[]};try{let i=localStorage.getItem(e);if(!i)return r;let o;try{o=JSON.parse(zc(i));}catch{o=JSON.parse(i);}return {sessionId:o.sessionId||"",messages:o.messages||[]}}catch{return r}}return {save:t,load:n}}var it={rate_limited:"You've reached the usage limit for this assistant. Please try again later.",mic_denied:"Microphone access was blocked. Allow the microphone for this site to talk.",no_mic:"No microphone was found.",unavailable:"Voice is not available right now. Please try again in a moment.",connection_lost:"The voice connection was lost.",mic_muted:"Your microphone was muted by your device.",background_voices:"I can hear other voices in the background. Please move somewhere quieter or closer to the microphone."},Lt=class extends Error{constructor(n,r,i,o=false){super(i??r);this.kind=n;this.userMessage=r;this.unauthorized=o;this.name="VoiceStartError";}kind;userMessage;unauthorized};async function Sc(e){let t=(await e.text().catch(()=>"")).trim();if(!t||t.startsWith("<"))return "";try{let n=JSON.parse(t);if(typeof n=="string")return n.trim();if(n&&typeof n=="object"){let{message:r,error:i}=n;return (typeof r=="string"?r:typeof i=="string"?i:"").trim()}return ""}catch{return t}}async function wa(e,t){let n=await Sc(e),r=`${t} rejected (${e.status})${n?`: ${n}`:""}`;if(e.status===429)return new Lt("rate_limited",n.slice(0,500)||it.rate_limited,r);let i=e.status===401||e.status===403;return new Lt("unavailable",it.unavailable,r,i)}var Cc=["rate_limited","mic_denied","no_mic","unavailable"];function Ec(e){if(e instanceof Lt)return  true;if(!e||typeof e!="object")return  false;let t=e;return t.name==="VoiceStartError"&&typeof t.kind=="string"&&Cc.includes(t.kind)&&typeof t.userMessage=="string"}function ka(e){return Ec(e)?e:new Lt("unavailable",it.unavailable,e instanceof Error?e.message:String(e))}var Ac="cvz_end_user_auth_v2",Ur="cvz_end_user_last_email",Ic="cvz_end_user_pending_checkout_v2",Tc="cvz_end_user_pending_login_v1";function Tn(e){try{return localStorage.getItem(e)}catch{return null}}function In(e,t){try{localStorage.setItem(e,t);}catch{}}function Xt(e){try{localStorage.removeItem(e);}catch{}}function Te(e){return e?e.expiresAt-300>Date.now()/1e3:false}function Fr(e,t){if(!e)return null;try{let n=JSON.parse(e);if(n&&t(n))return n}catch{}return null}function Pn(e){let t=JSON.stringify([e.publicId??null,e.persona??null,e.historyKey??null]),n=`${Ac}:${t}`,r=`${Tc}:${t}`,i=`${Ic}:${t}`;return {authKey:n,loadAuth:()=>Fr(Tn(n),o=>typeof o.token=="string"&&typeof o.expiresAt=="number"&&typeof o.email=="string"),saveAuth(o){In(n,JSON.stringify(o)),In(Ur,o.email);},clearAuth:()=>Xt(n),forget(){Xt(Ur),Xt(n);},loadPendingLogin:()=>Fr(Tn(r),o=>typeof o.pendingId=="string"&&typeof o.email=="string"&&typeof o.startedAt=="number"&&Date.now()-o.startedAt<18e5),savePendingLogin:o=>In(r,JSON.stringify(o)),clearPendingLogin:()=>Xt(r),loadPendingCheckout:()=>Fr(Tn(i),o=>typeof o.pendingId=="string"&&typeof o.planId=="number"),savePendingCheckout:o=>In(i,JSON.stringify(o)),clearPendingCheckout:()=>Xt(i)}}function Ln(){return Tn(Ur)}function Br(e){return e.type==="apiKey"?{"X-API-Key":e.token}:{Authorization:`Bearer ${e.token}`}}async function Gt(e){try{let t=await e.json();if(t&&typeof t=="string")return t;if(t&&typeof t.message=="string")return t.message;if(t&&typeof t.error=="string")return t.error}catch{}return `${e.status} ${e.statusText}`}async function _a(e,t,n,r,i,o){let a=await fetch(`${e}/api/chat/end_user/start_login`,{method:"POST",headers:{"Content-Type":"application/json",...Br(t),...t.type==="apiKey"&&o?{"X-Client-Id":o}:{}},body:JSON.stringify({email:n,persona:r??void 0,language:i})});if(!a.ok)throw new Error(await Gt(a));return (await a.json()).pending_id}async function za(e,t,n,r,i,o){let a=await fetch(`${e}/api/chat/end_user/account_link`,{method:"POST",headers:{"Content-Type":"application/json",...Br(t),...t.type==="apiKey"&&o?{"X-Client-Id":o}:{}},body:JSON.stringify({persona:r??void 0,language:i,return_url:n})});if(!a.ok)throw Object.assign(new Error(await Gt(a)),{status:a.status});let l=await a.json();return {url:l.url,pendingId:l.pending_id??null}}function Hr(e,t,n){return new Promise(r=>{let i=new EventSource(`${e}/api/chat/end_user/wait/${encodeURIComponent(t)}`),o=l=>{clearTimeout(a),i.close(),r(l);},a=setTimeout(()=>o({status:"timed_out"}),18e5);n?.addEventListener("abort",()=>o({status:"aborted"})),i.onmessage=l=>{try{o(JSON.parse(l.data));}catch{o({status:"error"});}},i.onerror=()=>{i.readyState===EventSource.CLOSED&&o({status:"error"});};})}async function Sa(e,t){let n=await fetch(`${e}/api/chat/end_user/plans`,{headers:Br(t)});if(!n.ok)throw new Error(await Gt(n));return (await n.json()).plans}async function Ca(e,t){let n=await fetch(`${e}/api/chat/end_user/me`,{headers:{Authorization:`Bearer ${t}`}});if(!n.ok)throw new Error(await Gt(n));return await n.json()}async function Ea(e,t,n,r,i){let o=await fetch(`${e}/api/chat/end_user/checkout`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({plan_id:n,success_url:r,cancel_url:i})});if(!o.ok)throw new Error(await Gt(o));let a=await o.json();return {checkoutUrl:a.checkout_url,pendingId:a.pending_id}}var $e="https://chat.converzen.de",Aa="Hi, how can I help you ?",Pc=5;function Ia(e){return typeof e=="string"&&/^https?:\/\//i.test(e.trim())}function jr(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Ta(e){if(!Array.isArray(e))return [];let t=[];for(let n of e){if(t.length>=Pc)break;if(!n||typeof n!="object")continue;let r=n,i=jr(r.title);!i||!Ia(r.url)||t.push({title:i,url:r.url.trim(),description:jr(r.description),imageUrl:Ia(r.imageUrl)?r.imageUrl.trim():void 0,merchant:jr(r.merchant),sponsored:r.sponsored!==false});}return t}function Pa(e,t={}){let n=t.voiceSessionFactory,r=new Set,i=null,o={getContainer:()=>i,onPending:E=>c({captchaPending:E})},a=Pn(e),l={messages:[],sessionId:null,isOpen:e.autoOpen??false,isLoading:false,isStreaming:false,streamingMessage:"",thinkingMessage:"",activeToolCall:null,captchaPending:false,endUserAuth:(()=>{if(!e.endUserLicensing)return null;let E=a.loadAuth();return Te(E)?E:null})(),showAuthNudge:false,voiceStatus:"idle",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null,voiceTtsPref:null},s=null,u=false;function p(){r.forEach(E=>E());}function c(E){l={...l,...E},p();}let f={current:false},m=e.persistMessages!==false,d=Or(e.historyKey),y=e.onSaveMessages??(m?d.save:async()=>{}),z=e.onLoadMessages??(m?d.load:async()=>({sessionId:"",messages:[]})),b=null,_=null,C=null,M="",L=null,k="",W=null;function K(){if(!C){let E=e.chatUrl||$e;C=Dr(E,e.publicId,o);}return C}async function $(E=false){if(e.apiKey)return {token:e.apiKey,type:"apiKey"};if(!e.getToken)throw new Error("Either apiKey or getToken must be provided");let P=e.getToken;if(!E){let S=_,I=S?.expiresAt==null?null:S.expiresAt<1e12?S.expiresAt*1e3:S.expiresAt;if(S&&(I==null||I>Date.now()+5e3))return {token:S.token,type:"bearer"}}let N=async()=>{let S=await P(await K());return typeof S=="string"?{token:S,expiresAt:void 0}:S},v;try{v=await N();}catch(S){if(!ya(S))throw S;let I=e.chatUrl||$e;C=Promise.resolve(await ba(I,e.publicId,o)),v=await N();}return _=v,{token:v.token,type:"bearer"}}async function w(E=false){return !E&&Te(l.endUserAuth)?{token:l.endUserAuth.token,type:"bearer"}:$(E)}function G(){let E=e.persona;return E?typeof E=="string"?{alias:E}:E:null}async function X(){if(Te(l.endUserAuth))return l.endUserAuth.token;if(!e.apiKey&&e.getToken)return (await $()).token;if(!e.apiKey)throw new Error("Either apiKey or getToken must be provided");let E=e.chatUrl||$e,P=await K(),N=await fetch(`${E}/api/chat/get_token`,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":e.apiKey},body:JSON.stringify({user_id:"voice-widget",media_type:"voice",client_id:P??void 0,persona:G()})});if(!N.ok)throw await wa(N,"voice token request");let v=await N.json();if(!v||typeof v.token!="string")throw new Error("voice token response missing token");return v.token}async function R(E,P){let N=u;if(u=false,!E){c({voiceStage:"idle"});return}f.current=true;let v=l.messages,S=[...v].reverse().find(me=>me.role==="USER"),I={content:E,role:"ASSISTANT",createdAt:new Date().toISOString(),...N?{interrupted:true}:{}},U=[...v,I],q=P||l.sessionId||"";c({messages:U,sessionId:P||l.sessionId,voiceStage:"idle",showAuthNudge:false}),setTimeout(()=>{f.current=false;},0),await y(q,U),g(S?.content??"",I,q);}function V(E){switch(E.type){case "status":c({voiceStage:E.stage});break;case "input":{let P=E.text?.trim();if(!P)break;let N=[...l.messages,{content:P,role:"USER",createdAt:new Date().toISOString()}];if(c({messages:N}),y(l.sessionId||"",N),e.onUserMessage)try{e.onUserMessage({question:P,sessionId:l.sessionId});}catch(v){console.error("cvzWidget: onUserMessage failed",v);}break}case "response":R(E.text,E.session_id);break;case "interrupted":u=true;break;case "tts_state":c({voiceTts:E.enabled});break;case "duck":case "unduck":break;case "notice":{let P=E.code==="background_voices"?e.voiceBackgroundVoicesLabel||it.background_voices:E.message;P&&B(P);break}case "error":{u=false;let P=E.code==="rate_limited"&&e.endUserLicensing;B(E.message||"Voice error",{voiceStage:"idle",...P?{showAuthNudge:true}:{}});break}}}function B(E,P={}){let N=[...l.messages,{content:E,role:"SYSTEM",createdAt:new Date().toISOString()}];c({...P,messages:N}),y(l.sessionId||"",N);}function Q(){let E=e.extraContext?.mcp_resources;if(!Array.isArray(E))return;let P=E.filter(N=>typeof N=="string"&&N.length>0);return P.length>0?P:void 0}async function Z(E,P=false){if(!n||s||l.voiceStatus==="connecting"||l.voiceStatus==="connected")return;c({voiceStatus:"connecting",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null}),u=false;let N=false;try{N=Te(l.endUserAuth);let v=await X(),S=e.chatUrl||$e;s=await n({baseUrl:S,token:v,sessionId:l.sessionId,audioElement:E,tts:l.voiceTtsPref,mcpResources:Q(),audioProcessing:e.voiceAudioProcessing,callbacks:{onStatusChange:I=>c(I==="connected"?{voiceStatus:I}:{voiceStatus:I,voiceStage:"idle"}),onEvent:V,onMicMuted:I=>{I?B(e.voiceMicMutedLabel||it.mic_muted,{voiceMicMuted:!0}):c({voiceMicMuted:!1});},onError:I=>{console.warn("cvzVoiceWidget: voice connection failed:",I),s?.stop(),s=null,B(it.connection_lost,{voiceError:it.connection_lost});}}});}catch(v){s=null;let S=ka(v);if(S.unauthorized&&N&&!P)return Ee(),c({voiceStatus:"idle"}),Z(E,true);console.warn("cvzVoiceWidget: voice could not start:",S.message);let I={voiceStatus:"failed",voiceStage:"idle",voiceError:S.userMessage};if(S.kind==="rate_limited"&&e.endUserLicensing){c({...I,showAuthNudge:true});return}B(S.userMessage,I);}}function ge(){s&&(s.stop(),s=null),c({voiceStatus:"stopped",voiceStage:"idle",voiceMicMuted:false,voiceTts:null});}function se(E){s?.send({type:"set_tts",enabled:E})?c({voiceTtsPref:E,voiceTts:E}):c({voiceTtsPref:E});}function h(E){if(l.voiceStatus!=="connected"||!s||!s.send({type:"text_input",text:E}))return  false;if(e.onUserMessage)try{e.onUserMessage({question:E,sessionId:l.sessionId});}catch(N){console.error("cvzWidget: onUserMessage failed",N);}let P=[...l.messages,{content:E,role:"USER",createdAt:new Date().toISOString()}];return c({messages:P,voiceStage:"thinking"}),y(l.sessionId||"",P),true}async function fe(E,P,N,v=0){try{let I=await w(v>0),U=e.chatUrl||$e,q=l.sessionId||"",me=da({baseUrl:U,sessionId:q,message:E.content,persona:e.persona,authToken:I.token,authType:I.type,clientId:await K()??void 0,extraContext:e.extraContext,abortSignal:N.signal}),ve="",Se=!1,Ve=!1,Re=!1,ce=0,et=350,Ae=async()=>{if(!ce)return;let de=et-(Date.now()-ce);de>0&&await new Promise(Ie=>setTimeout(Ie,de));};for await(let de of me){if(N.signal.aborted)break;switch(de.type){case "session_created":case "session_continued":de.session_id&&de.session_id!==q&&(q=de.session_id,c({sessionId:de.session_id}));break;case "thinking":de.content&&(Re||(ce=Date.now()),Re=!0,k+=de.content,W||(W=requestAnimationFrame(()=>{let Ie=k;k="",W=null,c({thinkingMessage:l.thinkingMessage+Ie});})));break;case "tool_call_started":de.name&&(await Ae(),Re=!0,ce=Date.now(),c({activeToolCall:de.name}));break;case "token":de.content&&(Re&&(await Ae(),Re=!1,ce=0,k="",c({thinkingMessage:"",activeToolCall:null})),M+=de.content,ve+=de.content,L||(L=requestAnimationFrame(()=>{let Ie=M;M="",L=null,c({streamingMessage:l.streamingMessage+Ie});})));break;case "done":{if(ve&&q){f.current=!0;let Ie={content:ve,role:"ASSISTANT",createdAt:new Date().toISOString(),sources:de.sources},tt=[...P,Ie];c({messages:tt,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1,showAuthNudge:!1}),k="",setTimeout(()=>{f.current=!1;},0),await y(q,tt),g(E.content,Ie,q);}else c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),k="";b=null;return}case "error":{let Ie=de.code||"",tt=de.message||"",_o=v===0&&Te(l.endUserAuth);if((Ie==="auth_failed"||tt.includes("401")||tt.includes("403")||tt.includes("Unauthorized")||tt.includes("Forbidden"))&&v<1&&(e.getToken&&!e.apiKey||_o)){_=null,_o&&Ee(),Se=!0;break}if(Ie==="session_expired"&&q&&v<1){c({sessionId:null}),Ve=!0;break}if(Ie==="rate_limited"&&e.endUserLicensing){c({showAuthNudge:!0,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),k="",b=null;return}let Nu={content:tt||"An error occurred",role:"SYSTEM",createdAt:new Date().toISOString()},zo=[...P,Nu];c({messages:zo,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),k="",await y(q||"",zo),b=null;return}}}if((Se||Ve)&&v<1)return fe(E,P,N,v+1);!N.signal.aborted&&!Se&&!Ve&&(c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),k="",b=null);}catch(I){let U=v===0&&Te(l.endUserAuth);if(I instanceof Error&&(I.message.includes("401")||I.message.includes("403"))&&v<1&&(e.getToken&&!e.apiKey||U))return _=null,U&&Ee(),fe(E,P,N,v+1);throw I}}function _e(E,P){if(P.length===0)return;let N=l.messages.indexOf(E);if(N===-1)return;let v=l.messages.slice();v[N]={...E,cards:P},c({messages:v}),y(l.sessionId||"",v).catch(S=>console.error("cvzWidget: failed to save cards",S));}function g(E,P,N){let v=e.onAssistantMessage;v&&Promise.resolve().then(()=>v({question:E,answer:P.content,sessionId:N})).then(S=>_e(P,Ta(S))).catch(S=>console.error("cvzWidget: onAssistantMessage failed",S));}function O(E){let P=[...l.messages].reverse().find(N=>N.role==="ASSISTANT");P&&_e(P,Ta(E));}async function ee(E){if(!E.trim()||l.isStreaming||h(E.trim()))return;b&&b.abort();let P={content:E.trim(),role:"USER",createdAt:new Date().toISOString()};if(e.onUserMessage)try{e.onUserMessage({question:P.content,sessionId:l.sessionId});}catch(v){console.error("cvzWidget: onUserMessage failed",v);}let N=[...l.messages,P];c({messages:N,isLoading:true,isStreaming:true,streamingMessage:"",thinkingMessage:"",activeToolCall:null}),k="";try{let v=new AbortController;b=v,await fe(P,N,v);}catch(v){if(v instanceof Error&&v.name==="AbortError"){c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),k="",b=null;return}let S={content:`Error: ${v instanceof Error?v.message:"Failed to send message"}`,role:"SYSTEM",createdAt:new Date().toISOString()},I=[...N,S];c({messages:I,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),k="",await y(l.sessionId||"",I),b=null;}}async function ie(){b&&(b.abort(),b=null),c({messages:[{content:e.initialGreeting||Aa,role:"SYSTEM",createdAt:new Date().toISOString()}],streamingMessage:"",thinkingMessage:"",activeToolCall:null,sessionId:null,isStreaming:false,isLoading:false}),k="",await y("",[]);}function Ge(){c({isOpen:true}),K();}function ue(){c({isOpen:false});}function Je(E){a.saveAuth(E),Ce(E);}function Ce(E){Ze();let P=l.showAuthNudge&&s!==null,N=l.endUserAuth;c({endUserAuth:E,showAuthNudge:false}),N&&N.email!==E.email?Me():P&&ge();}function Me(){s&&ge(),ie();}function Ee(){a.clearAuth(),c({endUserAuth:null,showAuthNudge:false});}function jt(){Ze(),a.forget(),c({endUserAuth:null,showAuthNudge:false}),Me();}function mn(E){if(E.key!==a.authKey)return;let P=a.loadAuth();Te(P)?Ce(P):l.endUserAuth&&(c({endUserAuth:null,showAuthNudge:false}),Ln()===null&&Me());}let Qe=null;function Ze(){Qe?.abort(),Qe=null,a.clearPendingLogin();}async function Ct(E){let P=new AbortController;Qe=P;let N=e.chatUrl||$e,v=await Hr(N,E.pendingId,P.signal);return v.status==="aborted"||(v.status==="verified"?Je({token:v.chat_token,expiresAt:v.expires_at,email:v.email??E.email}):v.status==="timed_out"&&Ze()),v.status}async function vr(E,P){let N=e.chatUrl||$e,v=await $(),S=v.type==="apiKey"?await K():null,I=await _a(N,v,E,G(),e.locale,S);Ze();let U={pendingId:I,email:E,startedAt:Date.now()};return a.savePendingLogin(U),P?.(),Ct(U)}async function dn(E,P){let N=window.open("","_blank");N&&(N.opener=null);try{let v=e.chatUrl||$e,S=E&&Te(l.endUserAuth)?l.endUserAuth:null,I=S?{token:S.token,type:"bearer"}:await $(),U=I.type==="apiKey"?await K():null,{url:q,pendingId:me}=await za(v,I,window.location.href,G(),e.locale,U),ve=me?{pendingId:me,email:"",startedAt:Date.now()}:null;return ve&&(Ze(),a.savePendingLogin(ve)),N?N.location.href=q:window.location.href=q,P?.(),ve?await Ct(ve):"opened"}catch(v){throw N?.close(),E&&v.status===401&&Ee(),v}}function hn(){l.showAuthNudge&&c({showAuthNudge:false});}function yr(E){i=E;}if((async()=>{try{let E=await z(),P=[],N=null;E&&typeof E=="object"&&"messages"in E&&"sessionId"in E?(P=E.messages||[],N=E.sessionId||null):Array.isArray(E)&&(P=E),P.length===0&&(P=[{content:e.initialGreeting||Aa,role:"SYSTEM",createdAt:new Date().toISOString()}]),c({sessionId:N,messages:P});}catch(E){console.error("Failed to load messages:",E);}})(),e.endUserLicensing){typeof window<"u"&&window.addEventListener?.("storage",mn);let E=a.loadPendingLogin();E&&!l.endUserAuth&&Ct(E);let P=a.loadPendingCheckout();if(P){let N=e.chatUrl||$e;Hr(N,P.pendingId).finally(()=>{a.clearPendingCheckout();});}}function br(){typeof window<"u"&&window.removeEventListener?.("storage",mn),Qe?.abort(),Qe=null,s&&(s.stop(),s=null),b&&(b.abort(),b=null),L&&(cancelAnimationFrame(L),L=null),W&&(cancelAnimationFrame(W),W=null);}return {getState:()=>l,subscribe(E){return r.add(E),()=>r.delete(E)},sendMessage:ee,open:Ge,close:ue,clearHistory:ie,authenticateEndUser:Je,deauthenticateEndUser:Ee,signOutEndUser:jt,loginEndUser:vr,openAccountPage:dn,dismissAuthNudge:hn,getTenantAuthToken:$,setCaptchaContainer:yr,addCards:O,startVoice:E=>Z(E),stopVoice:ge,setVoiceTts:se,isFinalizingRef:f,dispose:br}}var Mn=null;function La(){return Mn}function Ma(e){let t=En(()=>Pa(e),[e]),n=ua(t.subscribe,t.getState);return De(()=>(Mn=t,()=>{Mn===t&&(Mn=null),t.dispose();}),[t]),{...n,sendMessage:t.sendMessage,open:t.open,close:t.close,clearHistory:t.clearHistory,authenticateEndUser:t.authenticateEndUser,deauthenticateEndUser:t.deauthenticateEndUser,signOutEndUser:t.signOutEndUser,loginEndUser:t.loginEndUser,openAccountPage:t.openAccountPage,dismissAuthNudge:t.dismissAuthNudge,getTenantAuthToken:t.getTenantAuthToken,setCaptchaContainer:t.setCaptchaContainer,addCards:t.addCards,startVoice:t.startVoice,stopVoice:t.stopVoice,setVoiceTts:t.setVoiceTts,isFinalizingRef:t.isFinalizingRef,dispose:t.dispose}}var Lc={signIn:"Sign in",account:"Account",limitReached:"You've reached the free limit. Sign in to use your own token budget.",balanceUsedUp:"Your token budget is used up.",emailIntro:"Enter your email and we'll send you a login link, so you can use your own token budget.",emailPlaceholder:"you@example.com",invalidEmail:"Enter a valid email address.",sendLink:"Send login link",resendWait:"Wait {seconds}s to resend",checkEmail:"Check your email",linkSent:"We sent a login link to {email}. Open it to continue - you can leave this open.",linkExpired:"That link expired before it was opened. You can send a new one below.",loginFailed:"Something went wrong confirming your login. Please try again.",signedInAs:"Signed in as {email}",loadingBalance:"Loading your balance...",tokensLeft:"{tokens} tokens left",plan:"Plan: {plan}",renews:"Renews {date}",noBalance:"You have no tokens left. The free limit applies until your budget is topped up.",buyMore:"Buy more",buy:"Buy",redirecting:"Redirecting...",perPeriod:"{price} / period",planTokens:"{tokens} tokens",accountPage:"Top up or manage",accountPageIntro:"Sign in with your email address on the account page. It opens in a new tab.",accountPageOpened:"Continue in the tab that just opened. Once you have signed in there, you can go on here.",differentEmail:"Use a different email",signOut:"Sign out",signOutHint:"Ends the conversation on this device. Your tokens stay in your account.",back:"Back",close:"Close"};function Ra(e){return {...Lc,...e}}function Oe(e,t){return e.replace(/\{(\w+)\}/g,(n,r)=>r in t?String(t[r]):n)}var Mc=0;function x(e,t,n,r,i,o){t||(t={});var a,l,s=t;if("ref"in s)for(l in s={},t)l=="ref"?a=t[l]:s[l]=t[l];var u={type:e,props:s,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Mc,__i:-1,__u:0,__source:i,__self:o};if(typeof e=="function"&&(a=e.defaultProps))for(l in a)s[l]===void 0&&(s[l]=a[l]);return H.vnode&&H.vnode(u),u}var Rc=60*1e3;function Na(e,t,n){try{return new Intl.NumberFormat(n,{style:"currency",currency:t.toUpperCase()}).format(e/100)}catch{return `${(e/100).toFixed(2)} ${t.toUpperCase()}`}}function Nc(e,t){return new Date(e*1e3).toLocaleDateString(t,{year:"numeric",month:"short",day:"numeric"})}function Rn(e){return e instanceof Error?e.message:String(e)}var Da=({open:e,onClose:t,darkMode:n,baseUrl:r,labels:i,locale:o,endUserAuth:a,login:l,onSignOut:s,openAccountPage:u,onHasTokens:p,savePendingCheckout:c,initialEmail:f})=>{let[m,d]=ye("email"),[y,z]=ye(""),[b,_]=ye(null),[C,M]=ye(0),[L,k]=ye(null),[W,K]=ye([]),[$,w]=ye(null),[G,X]=ye(Date.now()),R=a?.token;if(De(()=>{if(!e)return;if(_(null),!a||!R){z(f??""),d(ie=>ie==="waiting"?ie:"email");return}let O=false;z(a.email),d("status"),k(null);let ee=()=>{Ca(r,R).then(ie=>{O||(k(ie),ie.total_vtokens_remaining>0&&p());}).catch(ie=>!O&&_(Rn(ie)));};if(ee(),u){let ie=()=>document.visibilityState==="visible"&&ee();return document.addEventListener("visibilitychange",ie),()=>{O=true,document.removeEventListener("visibilitychange",ie);}}return Sa(r,{token:R,type:"bearer"}).then(ie=>!O&&K(ie)).catch(()=>!O&&K([])),()=>{O=true;}},[e,R]),De(()=>{if(C<=Date.now())return;let O=setInterval(()=>X(Date.now()),1e3);return ()=>clearInterval(O)},[C]),!e)return null;let V=Math.max(0,Math.ceil((C-G)/1e3)),B=()=>{let O=y.trim();if(!O||!O.includes("@")){_(i.invalidEmail);return}Q(()=>l(O,()=>{X(Date.now()),M(Date.now()+Rc),d("waiting");}));},Q=async O=>{_(null);try{let ee=await O();ee==="verified"?d("status"):ee==="timed_out"?(_(i.linkExpired),d("email")):ee!=="aborted"&&ee!=="opened"&&(_(i.loginFailed),d("email"));}catch(ee){_(Rn(ee)),d("email");}},Z=async()=>{_(null);try{await u?.(!0);}catch(O){_(Rn(O));}},ge=async O=>{if(a){_(null),w(O.id);try{let ee=window.location.href,{checkoutUrl:ie,pendingId:Ge}=await Ea(r,a.token,O.id,ee,ee);c({pendingId:Ge,planId:O.id}),window.location.href=ie;}catch(ee){_(Rn(ee)),w(null);}}},se=n?"cvz-text-gray-100":"cvz-text-gray-800",h=n?"cvz-text-gray-400":"cvz-text-gray-500",fe=n?"cvz-bg-gray-800":"cvz-bg-white",_e=n?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100":"cvz-bg-white cvz-border-gray-300 cvz-text-gray-800",g="cvz-bg-blue-600 hover:cvz-bg-blue-700 cvz-text-white disabled:cvz-opacity-50 disabled:cvz-cursor-not-allowed";return x("div",{className:"cvz-absolute cvz-inset-0 cvz-z-20 cvz-flex cvz-flex-col",children:x("div",{className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-5 cvz-flex cvz-flex-col cvz-gap-4 ${fe}`,children:[x("div",{className:"cvz-flex cvz-justify-between cvz-items-start",children:[x("h3",{className:`cvz-font-bold cvz-text-lg ${se}`,children:i.account}),x("button",{onClick:t,className:`cvz-p-1 cvz-rounded-md ${n?"cvz-text-gray-400 hover:cvz-text-white":"cvz-text-gray-400 hover:cvz-text-gray-700"}`,title:i.close,children:"\u2715"})]}),b&&x("p",{className:"cvz-text-sm cvz-text-red-500",children:b}),m==="email"&&u&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[x("p",{className:`cvz-text-sm ${h}`,children:i.accountPageIntro}),x("button",{onClick:()=>{Q(()=>u(!1,()=>d("waiting")));},className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.signIn})]}),m==="email"&&!u&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[x("p",{className:`cvz-text-sm ${h}`,children:i.emailIntro}),x("input",{type:"email",value:y,onInput:O=>z(O.target.value),placeholder:i.emailPlaceholder,className:`cvz-border cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm ${_e}`,onKeyDown:O=>{O.key==="Enter"&&B();}}),x("button",{onClick:B,disabled:V>0,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:V>0?Oe(i.resendWait,{seconds:V}):i.sendLink})]}),m==="waiting"&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-2 cvz-items-center cvz-py-6 cvz-text-center",children:[u?x("p",{className:`cvz-text-sm ${se}`,children:i.accountPageOpened}):x(we,{children:[x("p",{className:`cvz-text-sm ${se}`,children:i.checkEmail}),x("p",{className:`cvz-text-xs ${h}`,children:Oe(i.linkSent,{email:y.trim()})})]}),x("button",{onClick:()=>d("email"),className:`cvz-text-xs cvz-underline ${h}`,children:i.back})]}),m==="status"&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[x("p",{className:`cvz-text-sm ${se}`,children:Oe(i.signedInAs,{email:a?.email??""})}),L?x("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-text-sm cvz-flex cvz-flex-col cvz-gap-1 ${n?"cvz-border-gray-600":"cvz-border-gray-200"} ${se}`,children:[x("span",{children:Oe(i.tokensLeft,{tokens:Math.floor(L.total_vtokens_remaining).toLocaleString(o)})}),L.plan_name&&x("span",{className:h,children:Oe(i.plan,{plan:L.plan_name})}),L.current_period_end&&x("span",{className:h,children:Oe(i.renews,{date:Nc(L.current_period_end,o)})}),L.total_vtokens_remaining<=0&&x("span",{className:h,children:i.noBalance})]}):!b&&x("p",{className:`cvz-text-sm ${h}`,children:i.loadingBalance}),u&&x("button",{onClick:Z,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.accountPage}),W.length>0&&x("button",{onClick:()=>d("plans"),className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${g}`,children:i.buyMore}),x("button",{onClick:()=>{z(""),d("email"),_(null);},className:`cvz-text-xs cvz-underline cvz-self-start ${h}`,children:i.differentEmail}),x("div",{className:`cvz-flex cvz-flex-col cvz-gap-1 cvz-border-t cvz-pt-3 ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[x("button",{onClick:()=>{s(),t();},className:`cvz-rounded-lg cvz-border cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${n?"cvz-border-gray-600 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-border-gray-300 cvz-text-gray-800 hover:cvz-bg-gray-100"}`,children:i.signOut}),x("p",{className:`cvz-text-xs ${h}`,children:i.signOutHint})]})]}),m==="plans"&&x("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[W.map(O=>x("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-flex cvz-justify-between cvz-items-center ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[x("div",{children:[x("p",{className:`cvz-text-sm cvz-font-medium ${se}`,children:O.name}),x("p",{className:`cvz-text-xs ${h}`,children:[O.kind==="subscription"?Oe(i.perPeriod,{price:Na(O.price_cents,O.currency,o)}):Na(O.price_cents,O.currency,o)," \xB7 ",Oe(i.planTokens,{tokens:O.included_vtokens.toLocaleString(o)})]})]}),x("button",{onClick:()=>ge(O),disabled:$===O.id,className:`cvz-rounded-lg cvz-px-3 cvz-py-1.5 cvz-text-sm cvz-font-medium ${g}`,children:$===O.id?i.redirecting:i.buy})]},O.id)),a&&x("button",{onClick:()=>d("status"),className:`cvz-text-xs cvz-underline cvz-self-start ${h}`,children:i.back})]})]})})};var Dc="calc(100vw - 2rem)",Oc="calc(100dvh - 8rem)",Oa=e=>{if(!e?.position)return {bottom:"1rem",right:"1rem"};if(typeof e.position=="string")switch(e.position){case "bottom-right":return {bottom:"1rem",right:"1rem"};case "bottom-left":return {bottom:"1rem",left:"1rem"};case "top-right":return {top:"1rem",right:"1rem"};case "top-left":return {top:"1rem",left:"1rem"};default:return {bottom:"1rem",right:"1rem"}}else {let t={};return e.position.bottom&&(t.bottom=e.position.bottom),e.position.top&&(t.top=e.position.top),e.position.left&&(t.left=e.position.left),e.position.right&&(t.right=e.position.right),t}},Fa=e=>{let t={maxWidth:Dc,maxHeight:Oc};if(!e?.dialogSize)return {width:"350px",height:"500px",...t};if(typeof e.dialogSize=="string")switch(e.dialogSize){case "small":return {width:"300px",height:"400px",...t};case "medium":return {width:"350px",height:"500px",...t};case "large":return {width:"400px",height:"600px",...t};default:return {width:"350px",height:"500px",...t}}else return {width:`${Math.max(250,e.dialogSize.width)}px`,height:`${Math.max(300,e.dialogSize.height)}px`,...t}},Ua=e=>e?.frameColor||"#E5E7EB",Ba=(e,t)=>{let n=e?.buttonColor;return t?{backgroundColor:n?.open||"#1F2937"}:{backgroundColor:n?.normal||"#2563EB","--hover-color":n?.hover||"#1D4ED8"}};function Ha(e,t){let n={};return (e[e.length-1]===""?[...e,""]:e).join((n.padRight?" ":"")+","+(n.padLeft===false?"":" ")).trim()}var Fc=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Uc=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Bc={};function Nn(e,t){return ((Bc).jsx?Uc:Fc).test(e)}var Hc=/[ \t\n\f\r]/g;function Vr(e){return typeof e=="object"?e.type==="text"?ja(e.value):false:ja(e)}function ja(e){return e.replace(Hc,"")===""}var qe=class{constructor(t,n,r){this.normal=n,this.property=t,r&&(this.space=r);}};qe.prototype.normal={};qe.prototype.property={};qe.prototype.space=void 0;function Wr(e,t){let n={},r={};for(let i of e)Object.assign(n,i.property),Object.assign(r,i.normal);return new qe(n,r,t)}function Jt(e){return e.toLowerCase()}var he=class{constructor(t,n){this.attribute=n,this.property=t;}};he.prototype.attribute="";he.prototype.booleanish=false;he.prototype.boolean=false;he.prototype.commaOrSpaceSeparated=false;he.prototype.commaSeparated=false;he.prototype.defined=false;he.prototype.mustUseProperty=false;he.prototype.number=false;he.prototype.overloadedBoolean=false;he.prototype.property="";he.prototype.spaceSeparated=false;he.prototype.space=void 0;var Qt={};So(Qt,{boolean:()=>j,booleanish:()=>ne,commaOrSpaceSeparated:()=>ze,commaSeparated:()=>Ke,number:()=>A,overloadedBoolean:()=>Dn,spaceSeparated:()=>J});var jc=0,j=ft(),ne=ft(),Dn=ft(),A=ft(),J=ft(),Ke=ft(),ze=ft();function ft(){return 2**++jc}var $r=Object.keys(Qt),mt=class extends he{constructor(t,n,r,i){let o=-1;if(super(t,n),Va(this,"space",i),typeof r=="number")for(;++o<$r.length;){let a=$r[o];Va(this,$r[o],(r&Qt[a])===Qt[a]);}}};mt.prototype.defined=true;function Va(e,t,n){n&&(e[t]=n);}function Pe(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let o=new mt(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(o.mustUseProperty=true),t[r]=o,n[Jt(r)]=r,n[Jt(o.attribute)]=r;}return new qe(t,n,e.space)}var qr=Pe({properties:{ariaActiveDescendant:null,ariaAtomic:ne,ariaAutoComplete:null,ariaBusy:ne,ariaChecked:ne,ariaColCount:A,ariaColIndex:A,ariaColSpan:A,ariaControls:J,ariaCurrent:null,ariaDescribedBy:J,ariaDetails:null,ariaDisabled:ne,ariaDropEffect:J,ariaErrorMessage:null,ariaExpanded:ne,ariaFlowTo:J,ariaGrabbed:ne,ariaHasPopup:null,ariaHidden:ne,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:J,ariaLevel:A,ariaLive:null,ariaModal:ne,ariaMultiLine:ne,ariaMultiSelectable:ne,ariaOrientation:null,ariaOwns:J,ariaPlaceholder:null,ariaPosInSet:A,ariaPressed:ne,ariaReadOnly:ne,ariaRelevant:null,ariaRequired:ne,ariaRoleDescription:J,ariaRowCount:A,ariaRowIndex:A,ariaRowSpan:A,ariaSelected:ne,ariaSetSize:A,ariaSort:null,ariaValueMax:A,ariaValueMin:A,ariaValueNow:A,ariaValueText:null,role:null},transform(e,t){return t==="role"?t:"aria-"+t.slice(4).toLowerCase()}});function On(e,t){return t in e?e[t]:t}function Fn(e,t){return On(e,t.toLowerCase())}var Wa=Pe({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:Ke,acceptCharset:J,accessKey:J,action:null,allow:null,allowFullScreen:j,allowPaymentRequest:j,allowUserMedia:j,alpha:j,alt:null,as:null,async:j,autoCapitalize:null,autoComplete:J,autoFocus:j,autoPlay:j,blocking:J,capture:null,charSet:null,checked:j,cite:null,className:J,closedBy:null,colorSpace:null,cols:A,colSpan:A,command:null,commandFor:null,content:null,contentEditable:ne,controls:j,controlsList:J,coords:A|Ke,crossOrigin:null,data:null,dateTime:null,decoding:null,default:j,defer:j,dir:null,dirName:null,disabled:j,download:Dn,draggable:ne,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:j,formTarget:null,headers:J,height:A,hidden:Dn,high:A,href:null,hrefLang:null,htmlFor:J,httpEquiv:J,id:null,imageSizes:null,imageSrcSet:null,inert:j,inputMode:null,integrity:null,is:null,isMap:j,itemId:null,itemProp:J,itemRef:J,itemScope:j,itemType:J,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:j,low:A,manifest:null,max:null,maxLength:A,media:null,method:null,min:null,minLength:A,multiple:j,muted:j,name:null,nonce:null,noModule:j,noValidate:j,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:j,optimum:A,pattern:null,ping:J,placeholder:null,playsInline:j,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:j,referrerPolicy:null,rel:J,required:j,reversed:j,rows:A,rowSpan:A,sandbox:J,scope:null,scoped:j,seamless:j,selected:j,shadowRootClonable:j,shadowRootCustomElementRegistry:j,shadowRootDelegatesFocus:j,shadowRootMode:null,shadowRootSerializable:j,shape:null,size:A,sizes:null,slot:null,span:A,spellCheck:ne,src:null,srcDoc:null,srcLang:null,srcSet:null,start:A,step:null,style:null,tabIndex:A,target:null,title:null,translate:null,type:null,typeMustMatch:j,useMap:null,value:ne,width:A,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:J,axis:null,background:null,bgColor:null,border:A,borderColor:null,bottomMargin:A,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:j,declare:j,event:null,face:null,frame:null,frameBorder:null,hSpace:A,leftMargin:A,link:null,longDesc:null,lowSrc:null,marginHeight:A,marginWidth:A,noResize:j,noHref:j,noShade:j,noWrap:j,object:null,profile:null,prompt:null,rev:null,rightMargin:A,rules:null,scheme:null,scrolling:ne,standby:null,summary:null,text:null,topMargin:A,valueType:null,version:null,vAlign:null,vLink:null,vSpace:A,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:j,disablePictureInPicture:j,disableRemotePlayback:j,exportParts:Ke,part:J,prefix:null,property:null,results:A,security:null,unselectable:null},space:"html",transform:Fn});var $a=Pe({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:ze,accentHeight:A,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:A,amplitude:A,arabicForm:null,ascent:A,attributeName:null,attributeType:null,azimuth:A,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:A,by:null,calcMode:null,capHeight:A,className:J,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:A,diffuseConstant:A,direction:null,display:null,dur:null,divisor:A,dominantBaseline:null,download:j,dx:null,dy:null,edgeMode:null,editable:null,elevation:A,enableBackground:null,end:null,event:null,exponent:A,externalResourcesRequired:null,fill:null,fillOpacity:A,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Ke,g2:Ke,glyphName:Ke,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:A,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:A,horizOriginX:A,horizOriginY:A,id:null,ideographic:A,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:A,k:A,k1:A,k2:A,k3:A,k4:A,kernelMatrix:ze,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:A,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:A,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:A,overlineThickness:A,paintOrder:null,panose1:null,path:null,pathLength:A,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:J,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:A,pointsAtY:A,pointsAtZ:A,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:ze,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:ze,rev:ze,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:ze,requiredFeatures:ze,requiredFonts:ze,requiredFormats:ze,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:A,specularExponent:A,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:A,strikethroughThickness:A,string:null,stroke:null,strokeDashArray:ze,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:A,strokeOpacity:A,strokeWidth:null,style:null,surfaceScale:A,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:ze,tabIndex:A,tableValues:null,target:null,targetX:A,targetY:A,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:ze,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:A,underlineThickness:A,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:A,values:null,vAlphabetic:A,vMathematical:A,vectorEffect:null,vHanging:A,vIdeographic:A,version:null,vertAdvY:A,vertOriginX:A,vertOriginY:A,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:A,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:On});var Kr=Pe({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,t){return "xlink:"+t.slice(5).toLowerCase()}});var Yr=Pe({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Fn});var Xr=Pe({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,t){return "xml:"+t.slice(3).toLowerCase()}});var Gr={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"};var Vc=/[A-Z]/g,qa=/-[a-z]/g,Wc=/^data[-\w.:]+$/i;function Jr(e,t){let n=Jt(t),r=t,i=he;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&Wc.test(t)){if(t.charAt(4)==="-"){let o=t.slice(5).replace(qa,qc);r="data"+o.charAt(0).toUpperCase()+o.slice(1);}else {let o=t.slice(4);if(!qa.test(o)){let a=o.replace(Vc,$c);a.charAt(0)!=="-"&&(a="-"+a),t="data"+a;}}i=mt;}return new i(r,t)}function $c(e){return "-"+e.toLowerCase()}function qc(e){return e.charAt(1).toUpperCase()}var Ka=Wr([qr,Wa,Kr,Yr,Xr],"html"),Un=Wr([qr,$a,Kr,Yr,Xr],"svg");function Ya(e){return e.join(" ").trim()}var ul=Co(ol());var Hn=al("end"),Mt=al("start");function al(e){return t;function t(n){let r=n&&n.position&&n.position[e]||{};if(typeof r.line=="number"&&r.line>0&&typeof r.column=="number"&&r.column>0)return {line:r.line,column:r.column,offset:typeof r.offset=="number"&&r.offset>-1?r.offset:void 0}}}function ei(e){let t=Mt(e),n=Hn(e);if(t&&n)return {start:t,end:n}}function ot(e){return !e||typeof e!="object"?"":"position"in e||"type"in e?ll(e.position):"start"in e||"end"in e?ll(e):"line"in e||"column"in e?ti(e):""}function ti(e){return sl(e&&e.line)+":"+sl(e&&e.column)}function ll(e){return ti(e&&e.start)+"-"+ti(e&&e.end)}function sl(e){return e&&typeof e=="number"?e:1}var ae=class extends Error{constructor(t,n,r){super(),typeof n=="string"&&(r=n,n=void 0);let i="",o={},a=false;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof t=="string"?i=t:!o.cause&&t&&(a=true,i=t.message,o.cause=t),!o.ruleId&&!o.source&&typeof r=="string"){let s=r.indexOf(":");s===-1?o.ruleId=r:(o.source=r.slice(0,s),o.ruleId=r.slice(s+1));}if(!o.place&&o.ancestors&&o.ancestors){let s=o.ancestors[o.ancestors.length-1];s&&(o.place=s.position);}let l=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=i,this.line=l?l.line:void 0,this.name=ot(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=a&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0;}};ae.prototype.file="";ae.prototype.name="";ae.prototype.reason="";ae.prototype.message="";ae.prototype.stack="";ae.prototype.column=void 0;ae.prototype.line=void 0;ae.prototype.ancestors=void 0;ae.prototype.cause=void 0;ae.prototype.fatal=void 0;ae.prototype.place=void 0;ae.prototype.ruleId=void 0;ae.prototype.source=void 0;var ni={}.hasOwnProperty,yp=new Map,bp=/[A-Z]/g,xp=new Set(["table","tbody","thead","tfoot","tr"]),wp=new Set(["td","th"]),cl="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function ri(e,t){if(!t||t.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");r=Ip(n,t.jsxDEV);}else {if(typeof t.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof t.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");r=Ap(n,t.jsx,t.jsxs);}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||"react",evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||false,passKeys:t.passKeys!==false,passNode:t.passNode||false,schema:t.space==="svg"?Un:Ka,stylePropertyNameCase:t.stylePropertyNameCase||"dom",tableCellAlignToStyle:t.tableCellAlignToStyle!==false},o=pl(i,e,void 0);return o&&typeof o!="string"?o:i.create(e,i.Fragment,{children:o||void 0},void 0)}function pl(e,t,n){if(t.type==="element")return kp(e,t,n);if(t.type==="mdxFlowExpression"||t.type==="mdxTextExpression")return _p(e,t);if(t.type==="mdxJsxFlowElement"||t.type==="mdxJsxTextElement")return Sp(e,t,n);if(t.type==="mdxjsEsm")return zp(e,t);if(t.type==="root")return Cp(e,t,n);if(t.type==="text")return Ep(e,t)}function kp(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()==="svg"&&r.space==="html"&&(i=Un,e.schema=i),e.ancestors.push(t);let o=ml(e,t.tagName,false),a=Tp(e,t),l=oi(e,t);return xp.has(t.tagName)&&(l=l.filter(function(s){return typeof s=="string"?!Vr(s):true})),fl(e,a,o,t),ii(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function _p(e,t){if(t.data&&t.data.estree&&e.evaluater){let r=t.data.estree.body[0];return r.type,e.evaluater.evaluateExpression(r.expression)}en(e,t.position);}function zp(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);en(e,t.position);}function Sp(e,t,n){let r=e.schema,i=r;t.name==="svg"&&r.space==="html"&&(i=Un,e.schema=i),e.ancestors.push(t);let o=t.name===null?e.Fragment:ml(e,t.name,true),a=Pp(e,t),l=oi(e,t);return fl(e,a,o,t),ii(a,l),e.ancestors.pop(),e.schema=r,e.create(t,o,a,n)}function Cp(e,t,n){let r={};return ii(r,oi(e,t)),e.create(t,e.Fragment,r,n)}function Ep(e,t){return t.value}function fl(e,t,n,r){typeof n!="string"&&n!==e.Fragment&&e.passNode&&(t.node=r);}function ii(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n);}}function Ap(e,t,n){return r;function r(i,o,a,l){let u=Array.isArray(a.children)?n:t;return l?u(o,a,l):u(o,a)}}function Ip(e,t){return n;function n(r,i,o,a){let l=Array.isArray(o.children),s=Mt(r);return t(i,o,a,l,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function Tp(e,t){let n={},r,i;for(i in t.properties)if(i!=="children"&&ni.call(t.properties,i)){let o=Lp(e,i,t.properties[i]);if(o){let[a,l]=o;e.tableCellAlignToStyle&&a==="align"&&typeof l=="string"&&wp.has(t.tagName)?r=l:n[a]=l;}}if(r){let o=n.style||(n.style={});o[e.stylePropertyNameCase==="css"?"text-align":"textAlign"]=r;}return n}function Pp(e,t){let n={};for(let r of t.attributes)if(r.type==="mdxJsxExpressionAttribute")if(r.data&&r.data.estree&&e.evaluater){let o=r.data.estree.body[0];o.type;let a=o.expression;a.type;let l=a.properties[0];l.type,Object.assign(n,e.evaluater.evaluateExpression(l.argument));}else en(e,t.position);else {let i=r.name,o;if(r.value&&typeof r.value=="object")if(r.value.data&&r.value.data.estree&&e.evaluater){let l=r.value.data.estree.body[0];l.type,o=e.evaluater.evaluateExpression(l.expression);}else en(e,t.position);else o=r.value===null?true:r.value;n[i]=o;}return n}function oi(e,t){let n=[],r=-1,i=e.passKeys?new Map:yp;for(;++r<t.children.length;){let o=t.children[r],a;if(e.passKeys){let s=o.type==="element"?o.tagName:o.type==="mdxJsxFlowElement"||o.type==="mdxJsxTextElement"?o.name:void 0;if(s){let u=i.get(s)||0;a=s+"-"+u,i.set(s,u+1);}}let l=pl(e,o,a);l!==void 0&&n.push(l);}return n}function Lp(e,t,n){let r=Jr(e.schema,t);if(!(n==null||typeof n=="number"&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?Ha(n):Ya(n)),r.property==="style"){let i=typeof n=="object"?n:Mp(e,String(n));return e.stylePropertyNameCase==="css"&&(i=Rp(i)),["style",i]}return [e.elementAttributeNameCase==="react"&&r.space?Gr[r.property]||r.property:r.attribute,n]}}function Mp(e,t){try{return (0,ul.default)(t,{reactCompat:!0})}catch(n){if(e.ignoreInvalidStyle)return {};let r=n,i=new ae("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:r,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw i.file=e.filePath||void 0,i.url=cl+"#cannot-parse-style-attribute",i}}function ml(e,t,n){let r;if(!n)r={type:"Literal",value:t};else if(t.includes(".")){let i=t.split("."),o=-1,a;for(;++o<i.length;){let l=Nn(i[o])?{type:"Identifier",name:i[o]}:{type:"Literal",value:i[o]};a=a?{type:"MemberExpression",object:a,property:l,computed:!!(o&&l.type==="Literal"),optional:false}:l;}r=a;}else r=Nn(t)&&!/^[a-z]/.test(t)?{type:"Identifier",name:t}:{type:"Literal",value:t};if(r.type==="Literal"){let i=r.value;return ni.call(e.components,i)?e.components[i]:i}if(e.evaluater)return e.evaluater.evaluateExpression(r);en(e);}function en(e,t){let n=new ae("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=e.filePath||void 0,n.url=cl+"#cannot-handle-mdx-estrees-without-createevaluater",n}function Rp(e){let t={},n;for(n in e)ni.call(e,n)&&(t[Np(n)]=e[n]);return t}function Np(e){let t=e.replace(bp,Dp);return t.slice(0,3)==="ms-"&&(t="-"+t),t}function Dp(e){return "-"+e.toLowerCase()}var tn={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]};var Op={};function ht(e,t){let n=Op,r=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:true,i=typeof n.includeHtml=="boolean"?n.includeHtml:true;return hl(e,r,i)}function hl(e,t,n){if(Fp(e)){if("value"in e)return e.type==="html"&&!n?"":e.value;if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return dl(e.children,t,n)}return Array.isArray(e)?dl(e,t,n):""}function dl(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=hl(e[i],t,n);return r.join("")}function Fp(e){return !!(e&&typeof e=="object")}var gl=document.createElement("i");function Rt(e){let t="&"+e+";";gl.innerHTML=t;let n=gl.textContent;return n.charCodeAt(n.length-1)===59&&e!=="semi"||n===t?false:n}function le(e,t,n,r){let i=e.length,o=0,a;if(t<0?t=-t>i?0:i+t:t=t>i?i:t,n=n>0?n:0,r.length<1e4)a=Array.from(r),a.unshift(t,n),e.splice(...a);else for(n&&e.splice(t,n);o<r.length;)a=r.slice(o,o+1e4),a.unshift(t,0),e.splice(...a),o+=1e4,t+=1e4;}function ke(e,t){return e.length>0?(le(e,e.length,0,t),e):t}var vl={}.hasOwnProperty;function jn(e){let t={},n=-1;for(;++n<e.length;)Up(t,e[n]);return t}function Up(e,t){let n;for(n in t){let i=(vl.call(e,n)?e[n]:void 0)||(e[n]={}),o=t[n],a;if(o)for(a in o){vl.call(i,a)||(i[a]=[]);let l=o[a];Bp(i[a],Array.isArray(l)?l:l?[l]:[]);}}}function Bp(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add==="after"?e:r).push(t[n]);le(e,0,0,r);}function Vn(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"\uFFFD":String.fromCodePoint(n)}function be(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var pe=at(/[A-Za-z]/),re=at(/[\dA-Za-z]/),yl=at(/[#-'*+\--9=?A-Z^-~]/);function gt(e){return e!==null&&(e<32||e===127)}var nn=at(/\d/),bl=at(/[\dA-Fa-f]/),xl=at(/[!-/:-@[-`{-~]/);function T(e){return e!==null&&e<-2}function Y(e){return e!==null&&(e<0||e===32)}function F(e){return e===-2||e===-1||e===32}var vt=at(/\p{P}|\p{S}/u),Be=at(/\s/);function at(e){return t;function t(n){return n!==null&&n>-1&&e.test(String.fromCharCode(n))}}function Le(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let o=e.charCodeAt(n),a="";if(o===37&&re(e.charCodeAt(n+1))&&re(e.charCodeAt(n+2)))i=2;else if(o<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o))||(a=String.fromCharCode(o));else if(o>55295&&o<57344){let l=e.charCodeAt(n+1);o<56320&&l>56319&&l<57344?(a=String.fromCharCode(o,l),i=1):a="\uFFFD";}else a=String.fromCharCode(o);a&&(t.push(e.slice(r,n),encodeURIComponent(a)),r=n+i+1,a=""),i&&(n+=i,i=0);}return t.join("")+e.slice(r)}function D(e,t,n,r){let i=r?r-1:Number.POSITIVE_INFINITY,o=0;return a;function a(s){return F(s)?(e.enter(n),l(s)):t(s)}function l(s){return F(s)&&o++<i?(e.consume(s),l):(e.exit(n),t(s))}}var wl={tokenize:Hp};function Hp(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(l){if(l===null){e.consume(l);return}return e.enter("lineEnding"),e.consume(l),e.exit("lineEnding"),D(e,t,"linePrefix")}function i(l){return e.enter("paragraph"),o(l)}function o(l){let s=e.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=s),n=s,a(l)}function a(l){if(l===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(l);return}return T(l)?(e.consume(l),e.exit("chunkText"),o):(e.consume(l),a)}}var _l={tokenize:jp},kl={tokenize:Vp};function jp(e){let t=this,n=[],r=0,i,o,a;return l;function l(C){if(r<n.length){let M=n[r];return t.containerState=M[1],e.attempt(M[0].continuation,s,u)(C)}return u(C)}function s(C){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&_();let M=t.events.length,L=M,k;for(;L--;)if(t.events[L][0]==="exit"&&t.events[L][1].type==="chunkFlow"){k=t.events[L][1].end;break}b(r);let W=M;for(;W<t.events.length;)t.events[W][1].end={...k},W++;return le(t.events,L+1,0,t.events.slice(M)),t.events.length=W,u(C)}return l(C)}function u(C){if(r===n.length){if(!i)return f(C);if(i.currentConstruct&&i.currentConstruct.concrete)return d(C);t.interrupt=!!(i.currentConstruct&&!i._gfmTableDynamicInterruptHack);}return t.containerState={},e.check(kl,p,c)(C)}function p(C){return i&&_(),b(r),f(C)}function c(C){return t.parser.lazy[t.now().line]=r!==n.length,a=t.now().offset,d(C)}function f(C){return t.containerState={},e.attempt(kl,m,d)(C)}function m(C){return r++,n.push([t.currentConstruct,t.containerState]),f(C)}function d(C){if(C===null){i&&_(),b(0),e.consume(C);return}return i=i||t.parser.flow(t.now()),e.enter("chunkFlow",{_tokenizer:i,contentType:"flow",previous:o}),y(C)}function y(C){if(C===null){z(e.exit("chunkFlow"),true),b(0),e.consume(C);return}return T(C)?(e.consume(C),z(e.exit("chunkFlow")),r=0,t.interrupt=void 0,l):(e.consume(C),y)}function z(C,M){let L=t.sliceStream(C);if(M&&L.push(null),C.previous=o,o&&(o.next=C),o=C,i.defineSkip(C.start),i.write(L),t.parser.lazy[C.start.line]){let k=i.events.length;for(;k--;)if(i.events[k][1].start.offset<a&&(!i.events[k][1].end||i.events[k][1].end.offset>a))return;let W=t.events.length,K=W,$,w;for(;K--;)if(t.events[K][0]==="exit"&&t.events[K][1].type==="chunkFlow"){if($){w=t.events[K][1].end;break}$=true;}for(b(r),k=W;k<t.events.length;)t.events[k][1].end={...w},k++;le(t.events,K+1,0,t.events.slice(W)),t.events.length=k;}}function b(C){let M=n.length;for(;M-- >C;){let L=n[M];t.containerState=L[1],L[0].exit.call(t,e);}n.length=C;}function _(){i.write([null]),o=void 0,i=void 0,t.containerState._closeFlow=void 0;}}function Vp(e,t,n){return D(e,e.attempt(this.parser.constructs.document,t,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function Ye(e){if(e===null||Y(e)||Be(e))return 1;if(vt(e))return 2}function lt(e,t,n){let r=[],i=-1;for(;++i<e.length;){let o=e[i].resolveAll;o&&!r.includes(o)&&(t=o(t,n),r.push(o));}return t}var rn={name:"attention",resolveAll:Wp,tokenize:$p};function Wp(e,t){let n=-1,r,i,o,a,l,s,u,p;for(;++n<e.length;)if(e[n][0]==="enter"&&e[n][1].type==="attentionSequence"&&e[n][1]._close){for(r=n;r--;)if(e[r][0]==="exit"&&e[r][1].type==="attentionSequence"&&e[r][1]._open&&t.sliceSerialize(e[r][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[r][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[r][1].end.offset-e[r][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;s=e[r][1].end.offset-e[r][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1;let c={...e[r][1].end},f={...e[n][1].start};zl(c,-s),zl(f,s),a={type:s>1?"strongSequence":"emphasisSequence",start:c,end:{...e[r][1].end}},l={type:s>1?"strongSequence":"emphasisSequence",start:{...e[n][1].start},end:f},o={type:s>1?"strongText":"emphasisText",start:{...e[r][1].end},end:{...e[n][1].start}},i={type:s>1?"strong":"emphasis",start:{...a.start},end:{...l.end}},e[r][1].end={...a.start},e[n][1].start={...l.end},u=[],e[r][1].end.offset-e[r][1].start.offset&&(u=ke(u,[["enter",e[r][1],t],["exit",e[r][1],t]])),u=ke(u,[["enter",i,t],["enter",a,t],["exit",a,t],["enter",o,t]]),u=ke(u,lt(t.parser.constructs.insideSpan.null,e.slice(r+1,n),t)),u=ke(u,[["exit",o,t],["enter",l,t],["exit",l,t],["exit",i,t]]),e[n][1].end.offset-e[n][1].start.offset?(p=2,u=ke(u,[["enter",e[n][1],t],["exit",e[n][1],t]])):p=0,le(e,r-1,n-r+3,u),n=r+u.length-p-2;break}}for(n=-1;++n<e.length;)e[n][1].type==="attentionSequence"&&(e[n][1].type="data");return e}function $p(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=Ye(r),o;return a;function a(s){return o=s,e.enter("attentionSequence"),l(s)}function l(s){if(s===o)return e.consume(s),l;let u=e.exit("attentionSequence"),p=Ye(s),c=!p||p===2&&i||n.includes(s),f=!i||i===2&&p||n.includes(r);return u._open=!!(o===42?c:c&&(i||!f)),u._close=!!(o===42?f:f&&(p||!c)),t(s)}}function zl(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t;}var ai={name:"autolink",tokenize:qp};function qp(e,t,n){let r=0;return i;function i(m){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),o}function o(m){return pe(m)?(e.consume(m),a):m===64?n(m):u(m)}function a(m){return m===43||m===45||m===46||re(m)?(r=1,l(m)):u(m)}function l(m){return m===58?(e.consume(m),r=0,s):(m===43||m===45||m===46||re(m))&&r++<32?(e.consume(m),l):(r=0,u(m))}function s(m){return m===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):m===null||m===32||m===60||gt(m)?n(m):(e.consume(m),s)}function u(m){return m===64?(e.consume(m),p):yl(m)?(e.consume(m),u):n(m)}function p(m){return re(m)?c(m):n(m)}function c(m){return m===46?(e.consume(m),r=0,p):m===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):f(m)}function f(m){if((m===45||re(m))&&r++<63){let d=m===45?f:c;return e.consume(m),d}return n(m)}}var He={partial:true,tokenize:Kp};function Kp(e,t,n){return r;function r(o){return F(o)?D(e,i,"linePrefix")(o):i(o)}function i(o){return o===null||T(o)?t(o):n(o)}}var Wn={continuation:{tokenize:Xp},exit:Gp,name:"blockQuote",tokenize:Yp};function Yp(e,t,n){let r=this;return i;function i(a){if(a===62){let l=r.containerState;return l.open||(e.enter("blockQuote",{_container:true}),l.open=true),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(a),e.exit("blockQuoteMarker"),o}return n(a)}function o(a){return F(a)?(e.enter("blockQuotePrefixWhitespace"),e.consume(a),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(a))}}function Xp(e,t,n){let r=this;return i;function i(a){return F(a)?D(e,o,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(a):o(a)}function o(a){return e.attempt(Wn,t,n)(a)}}function Gp(e){e.exit("blockQuote");}var $n={name:"characterEscape",tokenize:Jp};function Jp(e,t,n){return r;function r(o){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(o),e.exit("escapeMarker"),i}function i(o){return xl(o)?(e.enter("characterEscapeValue"),e.consume(o),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):n(o)}}var qn={name:"characterReference",tokenize:Qp};function Qp(e,t,n){let r=this,i=0,o,a;return l;function l(c){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(c),e.exit("characterReferenceMarker"),s}function s(c){return c===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(c),e.exit("characterReferenceMarkerNumeric"),u):(e.enter("characterReferenceValue"),o=31,a=re,p(c))}function u(c){return c===88||c===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(c),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),o=6,a=bl,p):(e.enter("characterReferenceValue"),o=7,a=nn,p(c))}function p(c){if(c===59&&i){let f=e.exit("characterReferenceValue");return a===re&&!Rt(r.sliceSerialize(f))?n(c):(e.enter("characterReferenceMarker"),e.consume(c),e.exit("characterReferenceMarker"),e.exit("characterReference"),t)}return a(c)&&i++<o?(e.consume(c),p):n(c)}}var Sl={partial:true,tokenize:ef},Kn={concrete:true,name:"codeFenced",tokenize:Zp};function Zp(e,t,n){let r=this,i={partial:true,tokenize:L},o=0,a=0,l;return s;function s(k){return u(k)}function u(k){let W=r.events[r.events.length-1];return o=W&&W[1].type==="linePrefix"?W[2].sliceSerialize(W[1],true).length:0,l=k,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),p(k)}function p(k){return k===l?(a++,e.consume(k),p):a<3?n(k):(e.exit("codeFencedFenceSequence"),F(k)?D(e,c,"whitespace")(k):c(k))}function c(k){return k===null||T(k)?(e.exit("codeFencedFence"),r.interrupt?t(k):e.check(Sl,y,M)(k)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),f(k))}function f(k){return k===null||T(k)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),c(k)):F(k)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),D(e,m,"whitespace")(k)):k===96&&k===l?n(k):(e.consume(k),f)}function m(k){return k===null||T(k)?c(k):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),d(k))}function d(k){return k===null||T(k)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),c(k)):k===96&&k===l?n(k):(e.consume(k),d)}function y(k){return e.attempt(i,M,z)(k)}function z(k){return e.enter("lineEnding"),e.consume(k),e.exit("lineEnding"),b}function b(k){return o>0&&F(k)?D(e,_,"linePrefix",o+1)(k):_(k)}function _(k){return k===null||T(k)?e.check(Sl,y,M)(k):(e.enter("codeFlowValue"),C(k))}function C(k){return k===null||T(k)?(e.exit("codeFlowValue"),_(k)):(e.consume(k),C)}function M(k){return e.exit("codeFenced"),t(k)}function L(k,W,K){let $=0;return w;function w(B){return k.enter("lineEnding"),k.consume(B),k.exit("lineEnding"),G}function G(B){return k.enter("codeFencedFence"),F(B)?D(k,X,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(B):X(B)}function X(B){return B===l?(k.enter("codeFencedFenceSequence"),R(B)):K(B)}function R(B){return B===l?($++,k.consume(B),R):$>=a?(k.exit("codeFencedFenceSequence"),F(B)?D(k,V,"whitespace")(B):V(B)):K(B)}function V(B){return B===null||T(B)?(k.exit("codeFencedFence"),W(B)):K(B)}}}function ef(e,t,n){let r=this;return i;function i(a){return a===null?n(a):(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}var on={name:"codeIndented",tokenize:nf},tf={partial:true,tokenize:rf};function nf(e,t,n){let r=this;return i;function i(u){return e.enter("codeIndented"),D(e,o,"linePrefix",5)(u)}function o(u){let p=r.events[r.events.length-1];return p&&p[1].type==="linePrefix"&&p[2].sliceSerialize(p[1],true).length>=4?a(u):n(u)}function a(u){return u===null?s(u):T(u)?e.attempt(tf,a,s)(u):(e.enter("codeFlowValue"),l(u))}function l(u){return u===null||T(u)?(e.exit("codeFlowValue"),a(u)):(e.consume(u),l)}function s(u){return e.exit("codeIndented"),t(u)}}function rf(e,t,n){let r=this;return i;function i(a){return r.parser.lazy[r.now().line]?n(a):T(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),i):D(e,o,"linePrefix",5)(a)}function o(a){let l=r.events[r.events.length-1];return l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):T(a)?i(a):n(a)}}var li={name:"codeText",previous:af,resolve:of,tokenize:lf};function of(e){let t=e.length-4,n=3,r,i;if((e[n][1].type==="lineEnding"||e[n][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(r=n;++r<t;)if(e[r][1].type==="codeTextData"){e[n][1].type="codeTextPadding",e[t][1].type="codeTextPadding",n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!=="lineEnding"&&(i=r):(r===t||e[r][1].type==="lineEnding")&&(e[i][1].type="codeTextData",r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function af(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function lf(e,t,n){let i=0,o,a;return l;function l(f){return e.enter("codeText"),e.enter("codeTextSequence"),s(f)}function s(f){return f===96?(e.consume(f),i++,s):(e.exit("codeTextSequence"),u(f))}function u(f){return f===null?n(f):f===32?(e.enter("space"),e.consume(f),e.exit("space"),u):f===96?(a=e.enter("codeTextSequence"),o=0,c(f)):T(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),u):(e.enter("codeTextData"),p(f))}function p(f){return f===null||f===32||f===96||T(f)?(e.exit("codeTextData"),u(f)):(e.consume(f),p)}function c(f){return f===96?(e.consume(f),o++,c):o===i?(e.exit("codeTextSequence"),e.exit("codeText"),t(f)):(a.type="codeTextData",p(f))}}var Yn=class{constructor(t){this.left=t?[...t]:[],this.right=[];}get(t){if(t<0||t>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+t+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return t<this.left.length?this.left[t]:this.right[this.right.length-t+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(t,n){let r=n??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(t,r):t>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-t+this.left.length).reverse():this.left.slice(t).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(t,n,r){let i=n||0;this.setCursor(Math.trunc(t));let o=this.right.splice(this.right.length-i,Number.POSITIVE_INFINITY);return r&&an(this.left,r),o.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(t){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(t);}pushMany(t){this.setCursor(Number.POSITIVE_INFINITY),an(this.left,t);}unshift(t){this.setCursor(0),this.right.push(t);}unshiftMany(t){this.setCursor(0),an(this.right,t.reverse());}setCursor(t){if(!(t===this.left.length||t>this.left.length&&this.right.length===0||t<0&&this.left.length===0))if(t<this.left.length){let n=this.left.splice(t,Number.POSITIVE_INFINITY);an(this.right,n.reverse());}else {let n=this.right.splice(this.left.length+this.right.length-t,Number.POSITIVE_INFINITY);an(this.left,n.reverse());}}};function an(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4;}function Xn(e){let t={},n=-1,r,i,o,a,l,s,u,p=new Yn(e);for(;++n<p.length;){for(;n in t;)n=t[n];if(r=p.get(n),n&&r[1].type==="chunkFlow"&&p.get(n-1)[1].type==="listItemPrefix"&&(s=r[1]._tokenizer.events,o=0,o<s.length&&s[o][1].type==="lineEndingBlank"&&(o+=2),o<s.length&&s[o][1].type==="content"))for(;++o<s.length&&s[o][1].type!=="content";)s[o][1].type==="chunkText"&&(s[o][1]._isInFirstContentOfListItem=true,o++);if(r[0]==="enter")r[1].contentType&&(Object.assign(t,sf(p,n)),n=t[n],u=true);else if(r[1]._container){for(o=n,i=void 0;o--;)if(a=p.get(o),a[1].type==="lineEnding"||a[1].type==="lineEndingBlank")a[0]==="enter"&&(i&&(p.get(i)[1].type="lineEndingBlank"),a[1].type="lineEnding",i=o);else if(!(a[1].type==="linePrefix"||a[1].type==="listItemIndent"))break;i&&(r[1].end={...p.get(i)[1].start},l=p.slice(i,n),l.unshift(r),p.splice(i,n-i+1,l));}}return le(e,0,Number.POSITIVE_INFINITY,p.slice(0)),!u}function sf(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,o=[],a=n._tokenizer;a||(a=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(a._contentTypeTextTrailing=true));let l=a.events,s=[],u={},p,c,f=-1,m=n,d=0,y=0,z=[y];for(;m;){for(;e.get(++i)[1]!==m;);o.push(i),m._tokenizer||(p=r.sliceStream(m),m.next||p.push(null),c&&a.defineSkip(m.start),m._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=true),a.write(p),m._isInFirstContentOfListItem&&(a._gfmTasklistFirstContentOfListItem=void 0)),c=m,m=m.next;}for(m=n;++f<l.length;)l[f][0]==="exit"&&l[f-1][0]==="enter"&&l[f][1].type===l[f-1][1].type&&l[f][1].start.line!==l[f][1].end.line&&(y=f+1,z.push(y),m._tokenizer=void 0,m.previous=void 0,m=m.next);for(a.events=[],m?(m._tokenizer=void 0,m.previous=void 0):z.pop(),f=z.length;f--;){let b=l.slice(z[f],z[f+1]),_=o.pop();s.push([_,_+b.length-1]),e.splice(_,2,b);}for(s.reverse(),f=-1;++f<s.length;)u[d+s[f][0]]=d+s[f][1],d+=s[f][1]-s[f][0]-1;return u}var si={resolve:cf,tokenize:pf},uf={partial:true,tokenize:ff};function cf(e){return Xn(e),e}function pf(e,t){let n;return r;function r(l){return e.enter("content"),n=e.enter("chunkContent",{contentType:"content"}),i(l)}function i(l){return l===null?o(l):T(l)?e.check(uf,a,o)(l):(e.consume(l),i)}function o(l){return e.exit("chunkContent"),e.exit("content"),t(l)}function a(l){return e.consume(l),e.exit("chunkContent"),n.next=e.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,i}}function ff(e,t,n){let r=this;return i;function i(a){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),D(e,o,"linePrefix")}function o(a){if(a===null||T(a))return n(a);let l=r.events[r.events.length-1];return !r.parser.constructs.disable.null.includes("codeIndented")&&l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(a):e.interrupt(r.parser.constructs.flow,n,t)(a)}}function Gn(e,t,n,r,i,o,a,l,s){let u=s||Number.POSITIVE_INFINITY,p=0;return c;function c(b){return b===60?(e.enter(r),e.enter(i),e.enter(o),e.consume(b),e.exit(o),f):b===null||b===32||b===41||gt(b)?n(b):(e.enter(r),e.enter(a),e.enter(l),e.enter("chunkString",{contentType:"string"}),y(b))}function f(b){return b===62?(e.enter(o),e.consume(b),e.exit(o),e.exit(i),e.exit(r),t):(e.enter(l),e.enter("chunkString",{contentType:"string"}),m(b))}function m(b){return b===62?(e.exit("chunkString"),e.exit(l),f(b)):b===null||b===60||T(b)?n(b):(e.consume(b),b===92?d:m)}function d(b){return b===60||b===62||b===92?(e.consume(b),m):m(b)}function y(b){return !p&&(b===null||b===41||Y(b))?(e.exit("chunkString"),e.exit(l),e.exit(a),e.exit(r),t(b)):p<u&&b===40?(e.consume(b),p++,y):b===41?(e.consume(b),p--,y):b===null||b===32||b===40||gt(b)?n(b):(e.consume(b),b===92?z:y)}function z(b){return b===40||b===41||b===92?(e.consume(b),y):y(b)}}function Jn(e,t,n,r,i,o){let a=this,l=0,s;return u;function u(m){return e.enter(r),e.enter(i),e.consume(m),e.exit(i),e.enter(o),p}function p(m){return l>999||m===null||m===91||m===93&&!s||m===94&&!l&&"_hiddenFootnoteSupport"in a.parser.constructs?n(m):m===93?(e.exit(o),e.enter(i),e.consume(m),e.exit(i),e.exit(r),t):T(m)?(e.enter("lineEnding"),e.consume(m),e.exit("lineEnding"),p):(e.enter("chunkString",{contentType:"string"}),c(m))}function c(m){return m===null||m===91||m===93||T(m)||l++>999?(e.exit("chunkString"),p(m)):(e.consume(m),s||(s=!F(m)),m===92?f:c)}function f(m){return m===91||m===92||m===93?(e.consume(m),l++,c):c(m)}}function Qn(e,t,n,r,i,o){let a;return l;function l(f){return f===34||f===39||f===40?(e.enter(r),e.enter(i),e.consume(f),e.exit(i),a=f===40?41:f,s):n(f)}function s(f){return f===a?(e.enter(i),e.consume(f),e.exit(i),e.exit(r),t):(e.enter(o),u(f))}function u(f){return f===a?(e.exit(o),s(a)):f===null?n(f):T(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),D(e,u,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),p(f))}function p(f){return f===a||f===null||T(f)?(e.exit("chunkString"),u(f)):(e.consume(f),f===92?c:p)}function c(f){return f===a||f===92?(e.consume(f),p):p(f)}}function yt(e,t){let n;return r;function r(i){return T(i)?(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),n=true,r):F(i)?D(e,r,n?"linePrefix":"lineSuffix")(i):t(i)}}var ui={name:"definition",tokenize:df},mf={partial:true,tokenize:hf};function df(e,t,n){let r=this,i;return o;function o(m){return e.enter("definition"),a(m)}function a(m){return Jn.call(r,e,l,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(m)}function l(m){return i=be(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),m===58?(e.enter("definitionMarker"),e.consume(m),e.exit("definitionMarker"),s):n(m)}function s(m){return Y(m)?yt(e,u)(m):u(m)}function u(m){return Gn(e,p,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(m)}function p(m){return e.attempt(mf,c,c)(m)}function c(m){return F(m)?D(e,f,"whitespace")(m):f(m)}function f(m){return m===null||T(m)?(e.exit("definition"),r.parser.defined.push(i),t(m)):n(m)}}function hf(e,t,n){return r;function r(l){return Y(l)?yt(e,i)(l):n(l)}function i(l){return Qn(e,o,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(l)}function o(l){return F(l)?D(e,a,"whitespace")(l):a(l)}function a(l){return l===null||T(l)?t(l):n(l)}}var ci={name:"hardBreakEscape",tokenize:gf};function gf(e,t,n){return r;function r(o){return e.enter("hardBreakEscape"),e.consume(o),i}function i(o){return T(o)?(e.exit("hardBreakEscape"),t(o)):n(o)}}var pi={name:"headingAtx",resolve:vf,tokenize:yf};function vf(e,t){let n=e.length-2,r=3,i,o;return e[r][1].type==="whitespace"&&(r+=2),n-2>r&&e[n][1].type==="whitespace"&&(n-=2),e[n][1].type==="atxHeadingSequence"&&(r===n-1||n-4>r&&e[n-2][1].type==="whitespace")&&(n-=r+1===n?2:4),n>r&&(i={type:"atxHeadingText",start:e[r][1].start,end:e[n][1].end},o={type:"chunkText",start:e[r][1].start,end:e[n][1].end,contentType:"text"},le(e,r,n-r+1,[["enter",i,t],["enter",o,t],["exit",o,t],["exit",i,t]])),e}function yf(e,t,n){let r=0;return i;function i(p){return e.enter("atxHeading"),o(p)}function o(p){return e.enter("atxHeadingSequence"),a(p)}function a(p){return p===35&&r++<6?(e.consume(p),a):p===null||Y(p)?(e.exit("atxHeadingSequence"),l(p)):n(p)}function l(p){return p===35?(e.enter("atxHeadingSequence"),s(p)):p===null||T(p)?(e.exit("atxHeading"),t(p)):F(p)?D(e,l,"whitespace")(p):(e.enter("atxHeadingText"),u(p))}function s(p){return p===35?(e.consume(p),s):(e.exit("atxHeadingSequence"),l(p))}function u(p){return p===null||p===35||Y(p)?(e.exit("atxHeadingText"),l(p)):(e.consume(p),u)}}var Cl=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],fi=["pre","script","style","textarea"];var mi={concrete:true,name:"htmlFlow",resolveTo:wf,tokenize:kf},bf={partial:true,tokenize:zf},xf={partial:true,tokenize:_f};function wf(e){let t=e.length;for(;t--&&!(e[t][0]==="enter"&&e[t][1].type==="htmlFlow"););return t>1&&e[t-2][1].type==="linePrefix"&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function kf(e,t,n){let r=this,i,o,a,l,s;return u;function u(g){return p(g)}function p(g){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(g),c}function c(g){return g===33?(e.consume(g),f):g===47?(e.consume(g),o=true,y):g===63?(e.consume(g),i=3,r.interrupt?t:h):pe(g)?(e.consume(g),a=String.fromCharCode(g),z):n(g)}function f(g){return g===45?(e.consume(g),i=2,m):g===91?(e.consume(g),i=5,l=0,d):pe(g)?(e.consume(g),i=4,r.interrupt?t:h):n(g)}function m(g){return g===45?(e.consume(g),r.interrupt?t:h):n(g)}function d(g){let O="CDATA[";return g===O.charCodeAt(l++)?(e.consume(g),l===O.length?r.interrupt?t:X:d):n(g)}function y(g){return pe(g)?(e.consume(g),a=String.fromCharCode(g),z):n(g)}function z(g){if(g===null||g===47||g===62||Y(g)){let O=g===47,ee=a.toLowerCase();return !O&&!o&&fi.includes(ee)?(i=1,r.interrupt?t(g):X(g)):Cl.includes(a.toLowerCase())?(i=6,O?(e.consume(g),b):r.interrupt?t(g):X(g)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(g):o?_(g):C(g))}return g===45||re(g)?(e.consume(g),a+=String.fromCharCode(g),z):n(g)}function b(g){return g===62?(e.consume(g),r.interrupt?t:X):n(g)}function _(g){return F(g)?(e.consume(g),_):w(g)}function C(g){return g===47?(e.consume(g),w):g===58||g===95||pe(g)?(e.consume(g),M):F(g)?(e.consume(g),C):w(g)}function M(g){return g===45||g===46||g===58||g===95||re(g)?(e.consume(g),M):L(g)}function L(g){return g===61?(e.consume(g),k):F(g)?(e.consume(g),L):C(g)}function k(g){return g===null||g===60||g===61||g===62||g===96?n(g):g===34||g===39?(e.consume(g),s=g,W):F(g)?(e.consume(g),k):K(g)}function W(g){return g===s?(e.consume(g),s=null,$):g===null||T(g)?n(g):(e.consume(g),W)}function K(g){return g===null||g===34||g===39||g===47||g===60||g===61||g===62||g===96||Y(g)?L(g):(e.consume(g),K)}function $(g){return g===47||g===62||F(g)?C(g):n(g)}function w(g){return g===62?(e.consume(g),G):n(g)}function G(g){return g===null||T(g)?X(g):F(g)?(e.consume(g),G):n(g)}function X(g){return g===45&&i===2?(e.consume(g),Q):g===60&&i===1?(e.consume(g),Z):g===62&&i===4?(e.consume(g),fe):g===63&&i===3?(e.consume(g),h):g===93&&i===5?(e.consume(g),se):T(g)&&(i===6||i===7)?(e.exit("htmlFlowData"),e.check(bf,_e,R)(g)):g===null||T(g)?(e.exit("htmlFlowData"),R(g)):(e.consume(g),X)}function R(g){return e.check(xf,V,_e)(g)}function V(g){return e.enter("lineEnding"),e.consume(g),e.exit("lineEnding"),B}function B(g){return g===null||T(g)?R(g):(e.enter("htmlFlowData"),X(g))}function Q(g){return g===45?(e.consume(g),h):X(g)}function Z(g){return g===47?(e.consume(g),a="",ge):X(g)}function ge(g){if(g===62){let O=a.toLowerCase();return fi.includes(O)?(e.consume(g),fe):X(g)}return pe(g)&&a.length<8?(e.consume(g),a+=String.fromCharCode(g),ge):X(g)}function se(g){return g===93?(e.consume(g),h):X(g)}function h(g){return g===62?(e.consume(g),fe):g===45&&i===2?(e.consume(g),h):X(g)}function fe(g){return g===null||T(g)?(e.exit("htmlFlowData"),_e(g)):(e.consume(g),fe)}function _e(g){return e.exit("htmlFlow"),t(g)}}function _f(e,t,n){let r=this;return i;function i(a){return T(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),o):n(a)}function o(a){return r.parser.lazy[r.now().line]?n(a):t(a)}}function zf(e,t,n){return r;function r(i){return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),e.attempt(He,t,n)}}var di={name:"htmlText",tokenize:Sf};function Sf(e,t,n){let r=this,i,o,a;return l;function l(h){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(h),s}function s(h){return h===33?(e.consume(h),u):h===47?(e.consume(h),L):h===63?(e.consume(h),C):pe(h)?(e.consume(h),K):n(h)}function u(h){return h===45?(e.consume(h),p):h===91?(e.consume(h),o=0,d):pe(h)?(e.consume(h),_):n(h)}function p(h){return h===45?(e.consume(h),m):n(h)}function c(h){return h===null?n(h):h===45?(e.consume(h),f):T(h)?(a=c,Z(h)):(e.consume(h),c)}function f(h){return h===45?(e.consume(h),m):c(h)}function m(h){return h===62?Q(h):h===45?f(h):c(h)}function d(h){let fe="CDATA[";return h===fe.charCodeAt(o++)?(e.consume(h),o===fe.length?y:d):n(h)}function y(h){return h===null?n(h):h===93?(e.consume(h),z):T(h)?(a=y,Z(h)):(e.consume(h),y)}function z(h){return h===93?(e.consume(h),b):y(h)}function b(h){return h===62?Q(h):h===93?(e.consume(h),b):y(h)}function _(h){return h===null||h===62?Q(h):T(h)?(a=_,Z(h)):(e.consume(h),_)}function C(h){return h===null?n(h):h===63?(e.consume(h),M):T(h)?(a=C,Z(h)):(e.consume(h),C)}function M(h){return h===62?Q(h):C(h)}function L(h){return pe(h)?(e.consume(h),k):n(h)}function k(h){return h===45||re(h)?(e.consume(h),k):W(h)}function W(h){return T(h)?(a=W,Z(h)):F(h)?(e.consume(h),W):Q(h)}function K(h){return h===45||re(h)?(e.consume(h),K):h===47||h===62||Y(h)?$(h):n(h)}function $(h){return h===47?(e.consume(h),Q):h===58||h===95||pe(h)?(e.consume(h),w):T(h)?(a=$,Z(h)):F(h)?(e.consume(h),$):Q(h)}function w(h){return h===45||h===46||h===58||h===95||re(h)?(e.consume(h),w):G(h)}function G(h){return h===61?(e.consume(h),X):T(h)?(a=G,Z(h)):F(h)?(e.consume(h),G):$(h)}function X(h){return h===null||h===60||h===61||h===62||h===96?n(h):h===34||h===39?(e.consume(h),i=h,R):T(h)?(a=X,Z(h)):F(h)?(e.consume(h),X):(e.consume(h),V)}function R(h){return h===i?(e.consume(h),i=void 0,B):h===null?n(h):T(h)?(a=R,Z(h)):(e.consume(h),R)}function V(h){return h===null||h===34||h===39||h===60||h===61||h===96?n(h):h===47||h===62||Y(h)?$(h):(e.consume(h),V)}function B(h){return h===47||h===62||Y(h)?$(h):n(h)}function Q(h){return h===62?(e.consume(h),e.exit("htmlTextData"),e.exit("htmlText"),t):n(h)}function Z(h){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(h),e.exit("lineEnding"),ge}function ge(h){return F(h)?D(e,se,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(h):se(h)}function se(h){return e.enter("htmlTextData"),a(h)}}var bt={name:"labelEnd",resolveAll:If,resolveTo:Tf,tokenize:Pf},Cf={tokenize:Lf},Ef={tokenize:Mf},Af={tokenize:Rf};function If(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){let i=r.type==="labelImage"?4:2;r.type="data",t+=i;}}return e.length!==n.length&&le(e,0,e.length,n),e}function Tf(e,t){let n=e.length,r=0,i,o,a,l;for(;n--;)if(i=e[n][1],o){if(i.type==="link"||i.type==="labelLink"&&i._inactive)break;e[n][0]==="enter"&&i.type==="labelLink"&&(i._inactive=true);}else if(a){if(e[n][0]==="enter"&&(i.type==="labelImage"||i.type==="labelLink")&&!i._balanced&&(o=n,i.type!=="labelLink")){r=2;break}}else i.type==="labelEnd"&&(a=n);let s={type:e[o][1].type==="labelLink"?"link":"image",start:{...e[o][1].start},end:{...e[e.length-1][1].end}},u={type:"label",start:{...e[o][1].start},end:{...e[a][1].end}},p={type:"labelText",start:{...e[o+r+2][1].end},end:{...e[a-2][1].start}};return l=[["enter",s,t],["enter",u,t]],l=ke(l,e.slice(o+1,o+r+3)),l=ke(l,[["enter",p,t]]),l=ke(l,lt(t.parser.constructs.insideSpan.null,e.slice(o+r+4,a-3),t)),l=ke(l,[["exit",p,t],e[a-2],e[a-1],["exit",u,t]]),l=ke(l,e.slice(a+1)),l=ke(l,[["exit",s,t]]),le(e,o,e.length,l),e}function Pf(e,t,n){let r=this,i=r.events.length,o,a;for(;i--;)if((r.events[i][1].type==="labelImage"||r.events[i][1].type==="labelLink")&&!r.events[i][1]._balanced){o=r.events[i][1];break}return l;function l(f){return o?o._inactive?c(f):(a=r.parser.defined.includes(be(r.sliceSerialize({start:o.end,end:r.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(f),e.exit("labelMarker"),e.exit("labelEnd"),s):n(f)}function s(f){return f===40?e.attempt(Cf,p,a?p:c)(f):f===91?e.attempt(Ef,p,a?u:c)(f):a?p(f):c(f)}function u(f){return e.attempt(Af,p,c)(f)}function p(f){return t(f)}function c(f){return o._balanced=true,n(f)}}function Lf(e,t,n){return r;function r(c){return e.enter("resource"),e.enter("resourceMarker"),e.consume(c),e.exit("resourceMarker"),i}function i(c){return Y(c)?yt(e,o)(c):o(c)}function o(c){return c===41?p(c):Gn(e,a,l,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(c)}function a(c){return Y(c)?yt(e,s)(c):p(c)}function l(c){return n(c)}function s(c){return c===34||c===39||c===40?Qn(e,u,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(c):p(c)}function u(c){return Y(c)?yt(e,p)(c):p(c)}function p(c){return c===41?(e.enter("resourceMarker"),e.consume(c),e.exit("resourceMarker"),e.exit("resource"),t):n(c)}}function Mf(e,t,n){let r=this;return i;function i(l){return Jn.call(r,e,o,a,"reference","referenceMarker","referenceString")(l)}function o(l){return r.parser.defined.includes(be(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(l):n(l)}function a(l){return n(l)}}function Rf(e,t,n){return r;function r(o){return e.enter("reference"),e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),i}function i(o){return o===93?(e.enter("referenceMarker"),e.consume(o),e.exit("referenceMarker"),e.exit("reference"),t):n(o)}}var hi={name:"labelStartImage",resolveAll:bt.resolveAll,tokenize:Nf};function Nf(e,t,n){let r=this;return i;function i(l){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(l),e.exit("labelImageMarker"),o}function o(l){return l===91?(e.enter("labelMarker"),e.consume(l),e.exit("labelMarker"),e.exit("labelImage"),a):n(l)}function a(l){return l===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(l):t(l)}}var gi={name:"labelStartLink",resolveAll:bt.resolveAll,tokenize:Df};function Df(e,t,n){let r=this;return i;function i(a){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(a),e.exit("labelMarker"),e.exit("labelLink"),o}function o(a){return a===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(a):t(a)}}var ln={name:"lineEnding",tokenize:Of};function Of(e,t){return n;function n(r){return e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),D(e,t,"linePrefix")}}var xt={name:"thematicBreak",tokenize:Ff};function Ff(e,t,n){let r=0,i;return o;function o(u){return e.enter("thematicBreak"),a(u)}function a(u){return i=u,l(u)}function l(u){return u===i?(e.enter("thematicBreakSequence"),s(u)):r>=3&&(u===null||T(u))?(e.exit("thematicBreak"),t(u)):n(u)}function s(u){return u===i?(e.consume(u),r++,s):(e.exit("thematicBreakSequence"),F(u)?D(e,l,"whitespace")(u):l(u))}}var xe={continuation:{tokenize:jf},exit:Wf,name:"list",tokenize:Hf},Uf={partial:true,tokenize:$f},Bf={partial:true,tokenize:Vf};function Hf(e,t,n){let r=this,i=r.events[r.events.length-1],o=i&&i[1].type==="linePrefix"?i[2].sliceSerialize(i[1],true).length:0,a=0;return l;function l(m){let d=r.containerState.type||(m===42||m===43||m===45?"listUnordered":"listOrdered");if(d==="listUnordered"?!r.containerState.marker||m===r.containerState.marker:nn(m)){if(r.containerState.type||(r.containerState.type=d,e.enter(d,{_container:true})),d==="listUnordered")return e.enter("listItemPrefix"),m===42||m===45?e.check(xt,n,u)(m):u(m);if(!r.interrupt||m===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),s(m)}return n(m)}function s(m){return nn(m)&&++a<10?(e.consume(m),s):(!r.interrupt||a<2)&&(r.containerState.marker?m===r.containerState.marker:m===41||m===46)?(e.exit("listItemValue"),u(m)):n(m)}function u(m){return e.enter("listItemMarker"),e.consume(m),e.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||m,e.check(He,r.interrupt?n:p,e.attempt(Uf,f,c))}function p(m){return r.containerState.initialBlankLine=true,o++,f(m)}function c(m){return F(m)?(e.enter("listItemPrefixWhitespace"),e.consume(m),e.exit("listItemPrefixWhitespace"),f):n(m)}function f(m){return r.containerState.size=o+r.sliceSerialize(e.exit("listItemPrefix"),true).length,t(m)}}function jf(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(He,i,o);function i(l){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,D(e,t,"listItemIndent",r.containerState.size+1)(l)}function o(l){return r.containerState.furtherBlankLines||!F(l)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,a(l)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(Bf,t,a)(l))}function a(l){return r.containerState._closeFlow=true,r.interrupt=void 0,D(e,e.attempt(xe,t,n),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(l)}}function Vf(e,t,n){let r=this;return D(e,i,"listItemIndent",r.containerState.size+1);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="listItemIndent"&&a[2].sliceSerialize(a[1],true).length===r.containerState.size?t(o):n(o)}}function Wf(e){e.exit(this.containerState.type);}function $f(e,t,n){let r=this;return D(e,i,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function i(o){let a=r.events[r.events.length-1];return !F(o)&&a&&a[1].type==="listItemPrefixWhitespace"?t(o):n(o)}}var Zn={name:"setextUnderline",resolveTo:qf,tokenize:Kf};function qf(e,t){let n=e.length,r,i,o;for(;n--;)if(e[n][0]==="enter"){if(e[n][1].type==="content"){r=n;break}e[n][1].type==="paragraph"&&(i=n);}else e[n][1].type==="content"&&e.splice(n,1),!o&&e[n][1].type==="definition"&&(o=n);let a={type:"setextHeading",start:{...e[r][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",o?(e.splice(i,0,["enter",a,t]),e.splice(o+1,0,["exit",e[r][1],t]),e[r][1].end={...e[o][1].end}):e[r][1]=a,e.push(["exit",a,t]),e}function Kf(e,t,n){let r=this,i;return o;function o(u){let p=r.events.length,c;for(;p--;)if(r.events[p][1].type!=="lineEnding"&&r.events[p][1].type!=="linePrefix"&&r.events[p][1].type!=="content"){c=r.events[p][1].type==="paragraph";break}return !r.parser.lazy[r.now().line]&&(r.interrupt||c)?(e.enter("setextHeadingLine"),i=u,a(u)):n(u)}function a(u){return e.enter("setextHeadingLineSequence"),l(u)}function l(u){return u===i?(e.consume(u),l):(e.exit("setextHeadingLineSequence"),F(u)?D(e,s,"lineSuffix")(u):s(u))}function s(u){return u===null||T(u)?(e.exit("setextHeadingLine"),t(u)):n(u)}}var El={tokenize:Yf};function Yf(e){let t=this,n=e.attempt(He,r,e.attempt(this.parser.constructs.flowInitial,i,D(e,e.attempt(this.parser.constructs.flow,i,e.attempt(si,i)),"linePrefix")));return n;function r(o){if(o===null){e.consume(o);return}return e.enter("lineEndingBlank"),e.consume(o),e.exit("lineEndingBlank"),t.currentConstruct=void 0,n}function i(o){if(o===null){e.consume(o);return}return e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),t.currentConstruct=void 0,n}}var Al={resolveAll:Ll()},Il=Pl("string"),Tl=Pl("text");function Pl(e){return {resolveAll:Ll(e==="text"?Xf:void 0),tokenize:t};function t(n){let r=this,i=this.parser.constructs[e],o=n.attempt(i,a,l);return a;function a(p){return u(p)?o(p):l(p)}function l(p){if(p===null){n.consume(p);return}return n.enter("data"),n.consume(p),s}function s(p){return u(p)?(n.exit("data"),o(p)):(n.consume(p),s)}function u(p){if(p===null)return  true;let c=i[p],f=-1;if(c)for(;++f<c.length;){let m=c[f];if(!m.previous||m.previous.call(r,r.previous))return  true}return  false}}}function Ll(e){return t;function t(n,r){let i=-1,o;for(;++i<=n.length;)o===void 0?n[i]&&n[i][1].type==="data"&&(o=i,i++):(!n[i]||n[i][1].type!=="data")&&(i!==o+2&&(n[o][1].end=n[i-1][1].end,n.splice(o+2,i-o-2),i=o+2),o=void 0);return e?e(n,r):n}}function Xf(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type==="lineEnding")&&e[n-1][1].type==="data"){let r=e[n-1][1],i=t.sliceStream(r),o=i.length,a=-1,l=0,s;for(;o--;){let u=i[o];if(typeof u=="string"){for(a=u.length;u.charCodeAt(a-1)===32;)l++,a--;if(a)break;a=-1;}else if(u===-2)s=true,l++;else if(u!==-1){o++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(l=0),l){let u={type:n===e.length||s||l<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:o?a:r.start._bufferIndex+a,_index:r.start._index+o,line:r.end.line,column:r.end.column-l,offset:r.end.offset-l},end:{...r.end}};r.end={...u.start},r.start.offset===r.end.offset?Object.assign(r,u):(e.splice(n,0,["enter",u,t],["exit",u,t]),n+=2);}n++;}return e}var vi={};So(vi,{attentionMarkers:()=>rm,contentInitial:()=>Jf,disable:()=>im,document:()=>Gf,flow:()=>Zf,flowInitial:()=>Qf,insideSpan:()=>nm,string:()=>em,text:()=>tm});var Gf={42:xe,43:xe,45:xe,48:xe,49:xe,50:xe,51:xe,52:xe,53:xe,54:xe,55:xe,56:xe,57:xe,62:Wn},Jf={91:ui},Qf={[-2]:on,[-1]:on,32:on},Zf={35:pi,42:xt,45:[Zn,xt],60:mi,61:Zn,95:xt,96:Kn,126:Kn},em={38:qn,92:$n},tm={[-5]:ln,[-4]:ln,[-3]:ln,33:hi,38:qn,42:rn,60:[ai,di],91:gi,92:[ci,$n],93:bt,95:rn,96:li},nm={null:[rn,Al]},rm={null:[42,95]},im={null:[]};function Ml(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},o=[],a=[],l=[],u={attempt:$(W),check:$(K),consume:M,enter:L,exit:k,interrupt:$(K,{interrupt:true})},p={code:null,containerState:{},defineSkip:b,events:[],now:z,parser:e,previous:null,sliceSerialize:d,sliceStream:y,write:m},c=t.tokenize.call(p,u);return t.resolveAll&&o.push(t),p;function m(R){return a=ke(a,R),_(),a[a.length-1]!==null?[]:(w(t,0),p.events=lt(o,p.events,p),p.events)}function d(R,V){return am(y(R),V)}function y(R){return om(a,R)}function z(){let{_bufferIndex:R,_index:V,line:B,column:Q,offset:Z}=r;return {_bufferIndex:R,_index:V,line:B,column:Q,offset:Z}}function b(R){i[R.line]=R.column,X();}function _(){let R;for(;r._index<a.length;){let V=a[r._index];if(typeof V=="string")for(R=r._index,r._bufferIndex<0&&(r._bufferIndex=0);r._index===R&&r._bufferIndex<V.length;)C(V.charCodeAt(r._bufferIndex));else C(V);}}function C(R){c=c(R);}function M(R){T(R)?(r.line++,r.column=1,r.offset+=R===-3?2:1,X()):R!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===a[r._index].length&&(r._bufferIndex=-1,r._index++)),p.previous=R;}function L(R,V){let B=V||{};return B.type=R,B.start=z(),p.events.push(["enter",B,p]),l.push(B),B}function k(R){let V=l.pop();return V.end=z(),p.events.push(["exit",V,p]),V}function W(R,V){w(R,V.from);}function K(R,V){V.restore();}function $(R,V){return B;function B(Q,Z,ge){let se,h,fe,_e;return Array.isArray(Q)?O(Q):"tokenize"in Q?O([Q]):g(Q);function g(ue){return Je;function Je(Ce){let Me=Ce!==null&&ue[Ce],Ee=Ce!==null&&ue.null,jt=[...Array.isArray(Me)?Me:Me?[Me]:[],...Array.isArray(Ee)?Ee:Ee?[Ee]:[]];return O(jt)(Ce)}}function O(ue){return se=ue,h=0,ue.length===0?ge:ee(ue[h])}function ee(ue){return Je;function Je(Ce){return _e=G(),fe=ue,ue.partial||(p.currentConstruct=ue),ue.name&&p.parser.constructs.disable.null.includes(ue.name)?Ge():ue.tokenize.call(V?Object.assign(Object.create(p),V):p,u,ie,Ge)(Ce)}}function ie(ue){return R(fe,_e),Z}function Ge(ue){return _e.restore(),++h<se.length?ee(se[h]):ge}}}function w(R,V){R.resolveAll&&!o.includes(R)&&o.push(R),R.resolve&&le(p.events,V,p.events.length-V,R.resolve(p.events.slice(V),p)),R.resolveTo&&(p.events=R.resolveTo(p.events,p));}function G(){let R=z(),V=p.previous,B=p.currentConstruct,Q=p.events.length,Z=Array.from(l);return {from:Q,restore:ge};function ge(){r=R,p.previous=V,p.currentConstruct=B,p.events.length=Q,l=Z,X();}}function X(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1);}}function om(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,o=t.end._bufferIndex,a;if(n===i)a=[e[n].slice(r,o)];else {if(a=e.slice(n,i),r>-1){let l=a[0];typeof l=="string"?a[0]=l.slice(r):a.shift();}o>0&&a.push(e[i].slice(0,o));}return a}function am(e,t){let n=-1,r=[],i;for(;++n<e.length;){let o=e[n],a;if(typeof o=="string")a=o;else switch(o){case  -5:{a="\r";break}case  -4:{a=`
`;break}case  -3:{a=`\r
`;break}case  -2:{a=t?" ":"	";break}case  -1:{if(!t&&i)continue;a=" ";break}default:a=String.fromCharCode(o);}i=o===-2,r.push(a);}return r.join("")}function yi(e){let r={constructs:jn([vi,...(e||{}).extensions||[]]),content:i(wl),defined:[],document:i(_l),flow:i(El),lazy:{},string:i(Il),text:i(Tl)};return r;function i(o){return a;function a(l){return Ml(r,o,l)}}}function bi(e){for(;!Xn(e););return e}var Rl=/[\0\t\n\r]/g;function xi(){let e=1,t="",n=true,r;return i;function i(o,a,l){let s=[],u,p,c,f,m;for(o=t+(typeof o=="string"?o.toString():new TextDecoder(a||void 0).decode(o)),c=0,t="",n&&(o.charCodeAt(0)===65279&&c++,n=void 0);c<o.length;){if(Rl.lastIndex=c,u=Rl.exec(o),f=u&&u.index!==void 0?u.index:o.length,m=o.charCodeAt(f),!u){t=o.slice(c);break}if(m===10&&c===f&&r)s.push(-3),r=void 0;else switch(r&&(s.push(-5),r=void 0),c<f&&(s.push(o.slice(c,f)),e+=f-c),m){case 0:{s.push(65533),e++;break}case 9:{for(p=Math.ceil(e/4)*4,s.push(-2);e++<p;)s.push(-1);break}case 10:{s.push(-4),e=1;break}default:r=true,e=1;}c=f+1;}return l&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var lm=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function Nl(e){return e.replace(lm,sm)}function sm(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let i=n.charCodeAt(1),o=i===120||i===88;return Vn(n.slice(o?2:1),o?16:10)}return Rt(n)||e}var Ol={}.hasOwnProperty;function wi(e,t,n){return t&&typeof t=="object"&&(n=t,t=void 0),um(n)(bi(yi(n).document().write(xi()(e,t,true))))}function um(e){let t={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:o(dn),autolinkProtocol:$,autolinkEmail:$,atxHeading:o(Qe),blockQuote:o(Ce),characterEscape:$,characterReference:$,codeFenced:o(Me),codeFencedFenceInfo:a,codeFencedFenceMeta:a,codeIndented:o(Me,a),codeText:o(Ee,a),codeTextData:$,data:$,codeFlowValue:$,definition:o(jt),definitionDestinationString:a,definitionLabelString:a,definitionTitleString:a,emphasis:o(mn),hardBreakEscape:o(Ze),hardBreakTrailing:o(Ze),htmlFlow:o(Ct,a),htmlFlowData:$,htmlText:o(Ct,a),htmlTextData:$,image:o(vr),label:a,link:o(dn),listItem:o(yr),listItemValue:f,listOrdered:o(hn,c),listUnordered:o(hn),paragraph:o(br),reference:g,referenceString:a,resourceDestinationString:a,resourceTitleString:a,setextHeading:o(Qe),strong:o(E),thematicBreak:o(N)},exit:{atxHeading:s(),atxHeadingSequence:L,autolink:s(),autolinkEmail:Je,autolinkProtocol:ue,blockQuote:s(),characterEscapeValue:w,characterReferenceMarkerHexadecimal:ee,characterReferenceMarkerNumeric:ee,characterReferenceValue:ie,characterReference:Ge,codeFenced:s(z),codeFencedFence:y,codeFencedFenceInfo:m,codeFencedFenceMeta:d,codeFlowValue:w,codeIndented:s(b),codeText:s(B),codeTextData:w,data:w,definition:s(),definitionDestinationString:M,definitionLabelString:_,definitionTitleString:C,emphasis:s(),hardBreakEscape:s(X),hardBreakTrailing:s(X),htmlFlow:s(R),htmlFlowData:w,htmlText:s(V),htmlTextData:w,image:s(Z),label:se,labelText:ge,lineEnding:G,link:s(Q),listItem:s(),listOrdered:s(),listUnordered:s(),paragraph:s(),referenceString:O,resourceDestinationString:h,resourceTitleString:fe,resource:_e,setextHeading:s(K),setextHeadingLineSequence:W,setextHeadingText:k,strong:s(),thematicBreak:s()}};Fl(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(v){let S={type:"root",children:[]},I={stack:[S],tokenStack:[],config:t,enter:l,exit:u,buffer:a,resume:p,data:n},U=[],q=-1;for(;++q<v.length;)if(v[q][1].type==="listOrdered"||v[q][1].type==="listUnordered")if(v[q][0]==="enter")U.push(q);else {let me=U.pop();q=i(v,me,q);}for(q=-1;++q<v.length;){let me=t[v[q][0]];Ol.call(me,v[q][1].type)&&me[v[q][1].type].call(Object.assign({sliceSerialize:v[q][2].sliceSerialize},I),v[q][1]);}if(I.tokenStack.length>0){let me=I.tokenStack[I.tokenStack.length-1];(me[1]||Dl).call(I,void 0,me[0]);}for(S.position={start:st(v.length>0?v[0][1].start:{line:1,column:1,offset:0}),end:st(v.length>0?v[v.length-2][1].end:{line:1,column:1,offset:0})},q=-1;++q<t.transforms.length;)S=t.transforms[q](S)||S;return S}function i(v,S,I){let U=S-1,q=-1,me=false,ve,Se,Ve,Re;for(;++U<=I;){let ce=v[U];switch(ce[1].type){case "listUnordered":case "listOrdered":case "blockQuote":{ce[0]==="enter"?q++:q--,Re=void 0;break}case "lineEndingBlank":{ce[0]==="enter"&&(ve&&!Re&&!q&&!Ve&&(Ve=U),Re=void 0);break}case "linePrefix":case "listItemValue":case "listItemMarker":case "listItemPrefix":case "listItemPrefixWhitespace":break;default:Re=void 0;}if(!q&&ce[0]==="enter"&&ce[1].type==="listItemPrefix"||q===-1&&ce[0]==="exit"&&(ce[1].type==="listUnordered"||ce[1].type==="listOrdered")){if(ve){let et=U;for(Se=void 0;et--;){let Ae=v[et];if(Ae[1].type==="lineEnding"||Ae[1].type==="lineEndingBlank"){if(Ae[0]==="exit")continue;Se&&(v[Se][1].type="lineEndingBlank",me=true),Ae[1].type="lineEnding",Se=et;}else if(!(Ae[1].type==="linePrefix"||Ae[1].type==="blockQuotePrefix"||Ae[1].type==="blockQuotePrefixWhitespace"||Ae[1].type==="blockQuoteMarker"||Ae[1].type==="listItemIndent"))break}Ve&&(!Se||Ve<Se)&&(ve._spread=true),ve.end=Object.assign({},Se?v[Se][1].start:ce[1].end),v.splice(Se||U,0,["exit",ve,ce[2]]),U++,I++;}if(ce[1].type==="listItemPrefix"){let et={type:"listItem",_spread:false,start:Object.assign({},ce[1].start),end:void 0};ve=et,v.splice(U,0,["enter",et,ce[2]]),U++,I++,Ve=void 0,Re=true;}}}return v[S][1]._spread=me,I}function o(v,S){return I;function I(U){l.call(this,v(U),U),S&&S.call(this,U);}}function a(){this.stack.push({type:"fragment",children:[]});}function l(v,S,I){this.stack[this.stack.length-1].children.push(v),this.stack.push(v),this.tokenStack.push([S,I||void 0]),v.position={start:st(S.start),end:void 0};}function s(v){return S;function S(I){v&&v.call(this,I),u.call(this,I);}}function u(v,S){let I=this.stack.pop(),U=this.tokenStack.pop();if(U)U[0].type!==v.type&&(S?S.call(this,v,U[0]):(U[1]||Dl).call(this,v,U[0]));else throw new Error("Cannot close `"+v.type+"` ("+ot({start:v.start,end:v.end})+"): it\u2019s not open");I.position.end=st(v.end);}function p(){return ht(this.stack.pop())}function c(){this.data.expectingFirstListItemValue=true;}function f(v){if(this.data.expectingFirstListItemValue){let S=this.stack[this.stack.length-2];S.start=Number.parseInt(this.sliceSerialize(v),10),this.data.expectingFirstListItemValue=void 0;}}function m(){let v=this.resume(),S=this.stack[this.stack.length-1];S.lang=v;}function d(){let v=this.resume(),S=this.stack[this.stack.length-1];S.meta=v;}function y(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=true);}function z(){let v=this.resume(),S=this.stack[this.stack.length-1];S.value=v.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0;}function b(){let v=this.resume(),S=this.stack[this.stack.length-1];S.value=v.replace(/(\r?\n|\r)$/g,"");}function _(v){let S=this.resume(),I=this.stack[this.stack.length-1];I.label=S,I.identifier=be(this.sliceSerialize(v)).toLowerCase();}function C(){let v=this.resume(),S=this.stack[this.stack.length-1];S.title=v;}function M(){let v=this.resume(),S=this.stack[this.stack.length-1];S.url=v;}function L(v){let S=this.stack[this.stack.length-1];if(!S.depth){let I=this.sliceSerialize(v).length;S.depth=I;}}function k(){this.data.setextHeadingSlurpLineEnding=true;}function W(v){let S=this.stack[this.stack.length-1];S.depth=this.sliceSerialize(v).codePointAt(0)===61?1:2;}function K(){this.data.setextHeadingSlurpLineEnding=void 0;}function $(v){let I=this.stack[this.stack.length-1].children,U=I[I.length-1];(!U||U.type!=="text")&&(U=P(),U.position={start:st(v.start),end:void 0},I.push(U)),this.stack.push(U);}function w(v){let S=this.stack.pop();S.value+=this.sliceSerialize(v),S.position.end=st(v.end);}function G(v){let S=this.stack[this.stack.length-1];if(this.data.atHardBreak){let I=S.children[S.children.length-1];I.position.end=st(v.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(S.type)&&($.call(this,v),w.call(this,v));}function X(){this.data.atHardBreak=true;}function R(){let v=this.resume(),S=this.stack[this.stack.length-1];S.value=v;}function V(){let v=this.resume(),S=this.stack[this.stack.length-1];S.value=v;}function B(){let v=this.resume(),S=this.stack[this.stack.length-1];S.value=v;}function Q(){let v=this.stack[this.stack.length-1];if(this.data.inReference){let S=this.data.referenceType||"shortcut";v.type+="Reference",v.referenceType=S,delete v.url,delete v.title;}else delete v.identifier,delete v.label;this.data.referenceType=void 0;}function Z(){let v=this.stack[this.stack.length-1];if(this.data.inReference){let S=this.data.referenceType||"shortcut";v.type+="Reference",v.referenceType=S,delete v.url,delete v.title;}else delete v.identifier,delete v.label;this.data.referenceType=void 0;}function ge(v){let S=this.sliceSerialize(v),I=this.stack[this.stack.length-2];I.label=Nl(S),I.identifier=be(S).toLowerCase();}function se(){let v=this.stack[this.stack.length-1],S=this.resume(),I=this.stack[this.stack.length-1];if(this.data.inReference=true,I.type==="link"){let U=v.children;I.children=U;}else I.alt=S;}function h(){let v=this.resume(),S=this.stack[this.stack.length-1];S.url=v;}function fe(){let v=this.resume(),S=this.stack[this.stack.length-1];S.title=v;}function _e(){this.data.inReference=void 0;}function g(){this.data.referenceType="collapsed";}function O(v){let S=this.resume(),I=this.stack[this.stack.length-1];I.label=S,I.identifier=be(this.sliceSerialize(v)).toLowerCase(),this.data.referenceType="full";}function ee(v){this.data.characterReferenceType=v.type;}function ie(v){let S=this.sliceSerialize(v),I=this.data.characterReferenceType,U;I?(U=Vn(S,I==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):U=Rt(S);let q=this.stack[this.stack.length-1];q.value+=U;}function Ge(v){let S=this.stack.pop();S.position.end=st(v.end);}function ue(v){w.call(this,v);let S=this.stack[this.stack.length-1];S.url=this.sliceSerialize(v);}function Je(v){w.call(this,v);let S=this.stack[this.stack.length-1];S.url="mailto:"+this.sliceSerialize(v);}function Ce(){return {type:"blockquote",children:[]}}function Me(){return {type:"code",lang:null,meta:null,value:""}}function Ee(){return {type:"inlineCode",value:""}}function jt(){return {type:"definition",identifier:"",label:null,title:null,url:""}}function mn(){return {type:"emphasis",children:[]}}function Qe(){return {type:"heading",depth:0,children:[]}}function Ze(){return {type:"break"}}function Ct(){return {type:"html",value:""}}function vr(){return {type:"image",title:null,url:"",alt:null}}function dn(){return {type:"link",title:null,url:"",children:[]}}function hn(v){return {type:"list",ordered:v.type==="listOrdered",start:null,spread:v._spread,children:[]}}function yr(v){return {type:"listItem",spread:v._spread,checked:null,children:[]}}function br(){return {type:"paragraph",children:[]}}function E(){return {type:"strong",children:[]}}function P(){return {type:"text",value:""}}function N(){return {type:"thematicBreak"}}}function st(e){return {line:e.line,column:e.column,offset:e.offset}}function Fl(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?Fl(e,r):cm(e,r);}}function cm(e,t){let n;for(n in t)if(Ol.call(t,n))switch(n){case "canContainEols":{let r=t[n];r&&e[n].push(...r);break}case "transforms":{let r=t[n];r&&e[n].push(...r);break}case "enter":case "exit":{let r=t[n];r&&Object.assign(e[n],r);break}}}function Dl(e,t){throw e?new Error("Cannot close `"+e.type+"` ("+ot({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+ot({start:t.start,end:t.end})+") is open"):new Error("Cannot close document, a token (`"+t.type+"`, "+ot({start:t.start,end:t.end})+") is still open")}function er(e){let t=this;t.parser=n;function n(r){return wi(r,{...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})}}function Ul(e,t){let n={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),true)};return e.patch(t,n),e.applyData(t,n)}function Bl(e,t){let n={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:"text",value:`
`}]}function Hl(e,t){let n=t.value?t.value+`
`:"",r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=["language-"+i[0]]);let o={type:"element",tagName:"code",properties:r,children:[{type:"text",value:n}]};return t.meta&&(o.data={meta:t.meta}),e.patch(t,o),o=e.applyData(t,o),o={type:"element",tagName:"pre",properties:{},children:[o]},e.patch(t,o),o}function jl(e,t){let n={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Vl(e,t){let n={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Wl(e,t){let n=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=String(t.identifier).toUpperCase(),i=Le(r.toLowerCase()),o=e.footnoteOrder.indexOf(r),a,l=e.footnoteCounts.get(r);l===void 0?(l=0,e.footnoteOrder.push(r),a=e.footnoteOrder.length):a=o+1,l+=1,e.footnoteCounts.set(r,l);let s={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+i,id:n+"fnref-"+i+(l>1?"-"+l:""),dataFootnoteRef:true,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(a)}]};e.patch(t,s);let u={type:"element",tagName:"sup",properties:{},children:[s]};return e.patch(t,u),e.applyData(t,u)}function $l(e,t){let n={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function ql(e,t){if(e.options.allowDangerousHtml){let n={type:"raw",value:t.value};return e.patch(t,n),e.applyData(t,n)}}function tr(e,t){let n=t.referenceType,r="]";if(n==="collapsed"?r+="[]":n==="full"&&(r+="["+(t.label||t.identifier)+"]"),t.type==="imageReference")return [{type:"text",value:"!["+t.alt+r}];let i=e.all(t),o=i[0];o&&o.type==="text"?o.value="["+o.value:i.unshift({type:"text",value:"["});let a=i[i.length-1];return a&&a.type==="text"?a.value+=r:i.push({type:"text",value:r}),i}function Kl(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return tr(e,t);let i={src:Le(r.url||""),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"img",properties:i,children:[]};return e.patch(t,o),e.applyData(t,o)}function Yl(e,t){let n={src:Le(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"img",properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function Xl(e,t){let n={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,n);let r={type:"element",tagName:"code",properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function Gl(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return tr(e,t);let i={href:Le(r.url||"")};r.title!==null&&r.title!==void 0&&(i.title=r.title);let o={type:"element",tagName:"a",properties:i,children:e.all(t)};return e.patch(t,o),e.applyData(t,o)}function Jl(e,t){let n={href:Le(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"a",properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Ql(e,t,n){let r=e.all(t),i=n?pm(n):Zl(t),o={},a=[];if(typeof t.checked=="boolean"){let p=r[0],c;p&&p.type==="element"&&p.tagName==="p"?c=p:(c={type:"element",tagName:"p",properties:{},children:[]},r.unshift(c)),c.children.length>0&&c.children.unshift({type:"text",value:" "}),c.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:true},children:[]}),o.className=["task-list-item"];}let l=-1;for(;++l<r.length;){let p=r[l];(i||l!==0||p.type!=="element"||p.tagName!=="p")&&a.push({type:"text",value:`
`}),p.type==="element"&&p.tagName==="p"&&!i?a.push(...p.children):a.push(p);}let s=r[r.length-1];s&&(i||s.type!=="element"||s.tagName!=="p")&&a.push({type:"text",value:`
`});let u={type:"element",tagName:"li",properties:o,children:a};return e.patch(t,u),e.applyData(t,u)}function pm(e){let t=false;if(e.type==="list"){t=e.spread||false;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=Zl(n[r]);}return t}function Zl(e){let t=e.spread;return t??e.children.length>1}function es(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start=="number"&&t.start!==1&&(n.start=t.start);++i<r.length;){let a=r[i];if(a.type==="element"&&a.tagName==="li"&&a.properties&&Array.isArray(a.properties.className)&&a.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}let o={type:"element",tagName:t.ordered?"ol":"ul",properties:n,children:e.wrap(r,true)};return e.patch(t,o),e.applyData(t,o)}function ts(e,t){let n={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function ns(e,t){let n={type:"root",children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function rs(e,t){let n={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function is(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let a={type:"element",tagName:"thead",properties:{},children:e.wrap([r],true)};e.patch(t.children[0],a),i.push(a);}if(n.length>0){let a={type:"element",tagName:"tbody",properties:{},children:e.wrap(n,true)},l=Mt(t.children[1]),s=Hn(t.children[t.children.length-1]);l&&s&&(a.position={start:l,end:s}),i.push(a);}let o={type:"element",tagName:"table",properties:{},children:e.wrap(i,true)};return e.patch(t,o),e.applyData(t,o)}function os(e,t,n){let r=n?n.children:void 0,o=(r?r.indexOf(t):1)===0?"th":"td",a=n&&n.type==="table"?n.align:void 0,l=a?a.length:t.children.length,s=-1,u=[];for(;++s<l;){let c=t.children[s],f={},m=a?a[s]:void 0;m&&(f.align=m);let d={type:"element",tagName:o,properties:f,children:[]};c&&(d.children=e.all(c),e.patch(c,d),d=e.applyData(c,d)),u.push(d);}let p={type:"element",tagName:"tr",properties:{},children:e.wrap(u,true)};return e.patch(t,p),e.applyData(t,p)}function as(e,t){let n={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function ss(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,o=[];for(;r;)o.push(ls(t.slice(i,r.index),i>0,true),r[0]),i=r.index+r[0].length,r=n.exec(t);return o.push(ls(t.slice(i),i>0,false)),o.join("")}function ls(e,t,n){let r=0,i=e.length;if(t){let o=e.codePointAt(r);for(;o===9||o===32;)r++,o=e.codePointAt(r);}if(n){let o=e.codePointAt(i-1);for(;o===9||o===32;)i--,o=e.codePointAt(i-1);}return i>r?e.slice(r,i):""}function us(e,t){let n={type:"text",value:ss(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function cs(e,t){let n={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var ps={blockquote:Ul,break:Bl,code:Hl,delete:jl,emphasis:Vl,footnoteReference:Wl,heading:$l,html:ql,imageReference:Kl,image:Yl,inlineCode:Xl,linkReference:Gl,link:Jl,listItem:Ql,list:es,paragraph:ts,root:ns,strong:rs,table:is,tableCell:as,tableRow:os,text:us,thematicBreak:cs,toml:nr,yaml:nr,definition:nr,footnoteDefinition:nr};function nr(){}var{defineProperty:hm}=Object,vs=typeof self=="object"?self:globalThis,fs=(e,t)=>{switch(e){case "Function":case "SharedWorker":case "Worker":case "eval":case "setInterval":case "setTimeout":throw new TypeError("unable to deserialize "+e)}return new vs[e](t)},gm=(e,t)=>{let n=(i,o)=>(e.set(o,i),i),r=i=>{if(e.has(i))return e.get(i);let[o,a]=t[i];switch(o){case 0:case  -1:return n(a,i);case 1:{let l=n([],i);for(let s of a)l.push(r(s));return l}case 2:{let l=n({},i);for(let[s,u]of a){let p=r(s),c=r(u);p==="__proto__"?hm(l,p,{value:c,configurable:true,enumerable:true,writable:true}):l[p]=c;}return l}case 3:return n(new Date(a),i);case 4:{let{source:l,flags:s}=a;return n(new RegExp(l,s),i)}case 5:{let l=n(new Map,i);for(let[s,u]of a)l.set(r(s),r(u));return l}case 6:{let l=n(new Set,i);for(let s of a)l.add(r(s));return l}case 7:{let{name:l,message:s}=a;return n(typeof vs[l]=="function"?fs(l,s):new Error(s),i)}case 8:return n(BigInt(a),i);case "BigInt":return n(Object(BigInt(a)),i);case "ArrayBuffer":return n(new Uint8Array(a).buffer,a);case "DataView":{let{buffer:l}=new Uint8Array(a);return n(new DataView(l),a)}case "-0":return  -0}return n(fs(o,a),i)};return r},zi=e=>gm(new Map,e)(0);var wt="",{toString:vm}={},{keys:ym,is:bm}=Object,sn=e=>{let t=typeof e;if(t!=="object"||!e)return [0,t];let n=vm.call(e).slice(8,-1);switch(n){case "Array":return [1,wt];case "Object":return [2,wt];case "Date":return [3,wt];case "RegExp":return [4,wt];case "Map":return [5,wt];case "Set":return [6,wt];case "DataView":return [1,n]}return n.includes("Array")?[1,n]:e instanceof Error?[7,e.name||"Error"]:[2,n]},ir=([e,t])=>e===0&&(t==="function"||t==="symbol"),xm=(e,t,n,r)=>{let i=(a,l)=>{let s=r.push(a)-1;return n.set(l,s),s},o=a=>{if(n.has(a))return n.get(a);let[l,s]=sn(a);switch(l){case 0:{let p=a;switch(s){case "bigint":l=8,p=a.toString();break;case "number":if(!a&&bm(a,-0))return r.push(["-0"])-1;break;case "function":case "symbol":if(e)throw new TypeError("unable to serialize "+s);p=null;break;case "undefined":return i([-1],a)}return i([l,p],a)}case 1:{if(s){let f=a;return s==="DataView"?f=new Uint8Array(a.buffer):s==="ArrayBuffer"&&(f=new Uint8Array(a)),i([s,[...f]],a)}let p=[],c=i([l,p],a);for(let f of a)p.push(o(f));return c}case 2:{if(s)switch(s){case "BigInt":return i([s,a.toString()],a);case "Boolean":case "Number":case "String":return i([s,a.valueOf()],a)}if(t&&"toJSON"in a)return o(a.toJSON());let p=[],c=i([l,p],a);for(let f of ym(a))(e||!ir(sn(a[f])))&&p.push([o(f),o(a[f])]);return c}case 3:return i([l,isNaN(a.getTime())?wt:a.toISOString()],a);case 4:{let{source:p,flags:c}=a;return i([l,{source:p,flags:c}],a)}case 5:{let p=[],c=i([l,p],a);for(let[f,m]of a)(e||!(ir(sn(f))||ir(sn(m))))&&p.push([o(f),o(m)]);return c}case 6:{let p=[],c=i([l,p],a);for(let f of a)(e||!ir(sn(f)))&&p.push(o(f));return c}}let{message:u}=a;return i([l,{name:s,message:u}],a)};return o},Si=(e,{json:t,lossy:n}={})=>{let r=[];return xm(!(t||n),!!t,new Map,r)(e),r};var Nt=typeof structuredClone=="function"?(e,t)=>t&&("json"in t||"lossy"in t)?zi(Si(e,t)):structuredClone(e):(e,t)=>zi(Si(e,t));function wm(e,t){let n=[{type:"text",value:"\u21A9"}];return t>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),n}function km(e,t){return "Back to reference "+(e+1)+(t>1?"-"+t:"")}function ys(e){let t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",n=e.options.footnoteBackContent||wm,r=e.options.footnoteBackLabel||km,i=e.options.footnoteLabel||"Footnotes",o=e.options.footnoteLabelTagName||"h2",a=e.options.footnoteLabelProperties||{className:["sr-only"]},l=[],s=-1;for(;++s<e.footnoteOrder.length;){let u=e.footnoteById.get(e.footnoteOrder[s]);if(!u)continue;let p=e.all(u),c=String(u.identifier).toUpperCase(),f=Le(c.toLowerCase()),m=0,d=[],y=e.footnoteCounts.get(c);for(;y!==void 0&&++m<=y;){d.length>0&&d.push({type:"text",value:" "});let _=typeof n=="string"?n:n(s,m);typeof _=="string"&&(_={type:"text",value:_}),d.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+f+(m>1?"-"+m:""),dataFootnoteBackref:"",ariaLabel:typeof r=="string"?r:r(s,m),className:["data-footnote-backref"]},children:Array.isArray(_)?_:[_]});}let z=p[p.length-1];if(z&&z.type==="element"&&z.tagName==="p"){let _=z.children[z.children.length-1];_&&_.type==="text"?_.value+=" ":z.children.push({type:"text",value:" "}),z.children.push(...d);}else p.push(...d);let b={type:"element",tagName:"li",properties:{id:t+"fn-"+f},children:e.wrap(p,true)};e.patch(u,b),l.push(b);}if(l.length!==0)return {type:"element",tagName:"section",properties:{dataFootnotes:true,className:["footnotes"]},children:[{type:"element",tagName:o,properties:{...Nt(a),id:"footnote-label"},children:[{type:"text",value:i}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(l,true)},{type:"text",value:`
`}]}}var ut=(function(e){if(e==null)return Cm;if(typeof e=="function")return or(e);if(typeof e=="object")return Array.isArray(e)?_m(e):zm(e);if(typeof e=="string")return Sm(e);throw new Error("Expected function, string, or object as test")});function _m(e){let t=[],n=-1;for(;++n<e.length;)t[n]=ut(e[n]);return or(r);function r(...i){let o=-1;for(;++o<t.length;)if(t[o].apply(this,i))return  true;return  false}}function zm(e){let t=e;return or(n);function n(r){let i=r,o;for(o in e)if(i[o]!==t[o])return  false;return  true}}function Sm(e){return or(t);function t(n){return n&&n.type===e}}function or(e){return t;function t(n,r,i){return !!(Em(n)&&e.call(this,n,typeof r=="number"?r:void 0,i||void 0))}}function Cm(){return  true}function Em(e){return e!==null&&typeof e=="object"&&"type"in e}var bs=[],ar=true,kt=false,lr="skip";function un(e,t,n,r){let i;typeof t=="function"&&typeof n!="function"?(r=n,n=t):i=t;let o=ut(i),a=r?-1:1;l(e,void 0,[])();function l(s,u,p){let c=s&&typeof s=="object"?s:{};if(typeof c.type=="string"){let m=typeof c.tagName=="string"?c.tagName:typeof c.name=="string"?c.name:void 0;Object.defineProperty(f,"name",{value:"node ("+(s.type+(m?"<"+m+">":""))+")"});}return f;function f(){let m=bs,d,y,z;if((!t||o(s,u,p[p.length-1]||void 0))&&(m=Am(n(s,p)),m[0]===kt))return m;if("children"in s&&s.children){let b=s;if(b.children&&m[0]!==lr)for(y=(r?b.children.length:-1)+a,z=p.concat(b);y>-1&&y<b.children.length;){let _=b.children[y];if(d=l(_,y,z)(),d[0]===kt)return d;y=typeof d[1]=="number"?d[1]:y+a;}}return m}}}function Am(e){return Array.isArray(e)?e:typeof e=="number"?[ar,e]:e==null?bs:[e]}function _t(e,t,n,r){let i,o,a;typeof t=="function"&&typeof n!="function"?(o=void 0,a=t,i=n):(o=t,a=n,i=r),un(e,o,l,i);function l(s,u){let p=u[u.length-1],c=p?p.children.indexOf(s):void 0;return a(s,c,p)}}var Ci={}.hasOwnProperty,Im={};function ws(e,t){let n=t||Im,r=new Map,i=new Map,o=new Map,a={...ps,...n.handlers},l={all:u,applyData:Pm,definitionById:r,footnoteById:i,footnoteCounts:o,footnoteOrder:[],handlers:a,one:s,options:n,patch:Tm,wrap:Mm};return _t(e,function(p){if(p.type==="definition"||p.type==="footnoteDefinition"){let c=p.type==="definition"?r:i,f=String(p.identifier).toUpperCase();c.has(f)||c.set(f,p);}}),l;function s(p,c){let f=p.type,m=l.handlers[f];if(Ci.call(l.handlers,f)&&m)return m(l,p,c);if(l.options.passThrough&&l.options.passThrough.includes(f)){if("children"in p){let{children:y,...z}=p,b=Nt(z);return b.children=l.all(p),b}return Nt(p)}return (l.options.unknownHandler||Lm)(l,p,c)}function u(p){let c=[];if("children"in p){let f=p.children,m=-1;for(;++m<f.length;){let d=l.one(f[m],p);if(d){if(m&&f[m-1].type==="break"&&(!Array.isArray(d)&&d.type==="text"&&(d.value=xs(d.value)),!Array.isArray(d)&&d.type==="element")){let y=d.children[0];y&&y.type==="text"&&(y.value=xs(y.value));}Array.isArray(d)?c.push(...d):c.push(d);}}}return c}}function Tm(e,t){e.position&&(t.position=ei(e));}function Pm(e,t){let n=t;if(e&&e.data){let r=e.data.hName,i=e.data.hChildren,o=e.data.hProperties;if(typeof r=="string")if(n.type==="element")n.tagName=r;else {let a="children"in n?n.children:[n];n={type:"element",tagName:r,properties:{},children:a};}n.type==="element"&&o&&Object.assign(n.properties,Nt(o)),"children"in n&&n.children&&i!==null&&i!==void 0&&(n.children=i);}return n}function Lm(e,t){let n=t.data||{},r="value"in t&&!(Ci.call(n,"hProperties")||Ci.call(n,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Mm(e,t){let n=[],r=-1;for(t&&n.push({type:"text",value:`
`});++r<e.length;)r&&n.push({type:"text",value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:"text",value:`
`}),n}function xs(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function sr(e,t){let n=ws(e,t),r=n.one(e,void 0),i=ys(n),o=Array.isArray(r)?{type:"root",children:r}:r||{type:"root",children:[]};return i&&(o.children.push({type:"text",value:`
`},i)),o}function ur(e,t){return e&&"run"in e?async function(n,r){let i=sr(n,{file:r,...t});await e.run(i,r);}:function(n,r){return sr(n,{file:r,...e||t})}}function Ei(e){if(e)throw e}var fr=Co(Ts());function cn(e){if(typeof e!="object"||e===null)return  false;let t=Object.getPrototypeOf(e);return (t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function Ai(){let e=[],t={run:n,use:r};return t;function n(...i){let o=-1,a=i.pop();if(typeof a!="function")throw new TypeError("Expected function as last argument, not "+a);l(null,...i);function l(s,...u){let p=e[++o],c=-1;if(s){a(s);return}for(;++c<i.length;)(u[c]===null||u[c]===void 0)&&(u[c]=i[c]);i=u,p?Ps(p,l)(...u):a(null,...u);}}function r(i){if(typeof i!="function")throw new TypeError("Expected `middelware` to be a function, not "+i);return e.push(i),t}}function Ps(e,t){let n;return r;function r(...a){let l=e.length>a.length,s;l&&a.push(i);try{s=e.apply(this,a);}catch(u){let p=u;if(l&&n)throw p;return i(p)}l||(s&&s.then&&typeof s.then=="function"?s.then(o,i):s instanceof Error?i(s):o(s));}function i(a,...l){n||(n=true,t(a,...l));}function o(a){i(null,a);}}var Fe={basename:Rm,dirname:Nm,extname:Dm,join:Om,sep:"/"};function Rm(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');pn(e);let n=0,r=-1,i=e.length,o;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else r<0&&(o=true,r=i+1);return r<0?"":e.slice(n,r)}if(t===e)return "";let a=-1,l=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(o){n=i+1;break}}else a<0&&(o=true,a=i+1),l>-1&&(e.codePointAt(i)===t.codePointAt(l--)?l<0&&(r=i):(l=-1,r=a));return n===r?r=a:r<0&&(r=e.length),e.slice(n,r)}function Nm(e){if(pn(e),e.length===0)return ".";let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||(r=true);return t<0?e.codePointAt(0)===47?"/":".":t===1&&e.codePointAt(0)===47?"//":e.slice(0,t)}function Dm(e){pn(e);let t=e.length,n=-1,r=0,i=-1,o=0,a;for(;t--;){let l=e.codePointAt(t);if(l===47){if(a){r=t+1;break}continue}n<0&&(a=true,n=t+1),l===46?i<0?i=t:o!==1&&(o=1):i>-1&&(o=-1);}return i<0||n<0||o===0||o===1&&i===n-1&&i===r+1?"":e.slice(i,n)}function Om(...e){let t=-1,n;for(;++t<e.length;)pn(e[t]),e[t]&&(n=n===void 0?e[t]:n+"/"+e[t]);return n===void 0?".":Fm(n)}function Fm(e){pn(e);let t=e.codePointAt(0)===47,n=Um(e,!t);return n.length===0&&!t&&(n="."),n.length>0&&e.codePointAt(e.length-1)===47&&(n+="/"),t?"/"+n:n}function Um(e,t){let n="",r=0,i=-1,o=0,a=-1,l,s;for(;++a<=e.length;){if(a<e.length)l=e.codePointAt(a);else {if(l===47)break;l=47;}if(l===47){if(!(i===a-1||o===1))if(i!==a-1&&o===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(s=n.lastIndexOf("/"),s!==n.length-1){s<0?(n="",r=0):(n=n.slice(0,s),r=n.length-1-n.lastIndexOf("/")),i=a,o=0;continue}}else if(n.length>0){n="",r=0,i=a,o=0;continue}}t&&(n=n.length>0?n+"/..":"..",r=2);}else n.length>0?n+="/"+e.slice(i+1,a):n=e.slice(i+1,a),r=a-i-1;i=a,o=0;}else l===46&&o>-1?o++:o=-1;}return n}function pn(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}var Ls={cwd:Bm};function Bm(){return "/"}function Dt(e){return !!(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function Ms(e){if(typeof e=="string")e=new URL(e);else if(!Dt(e)){let t=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if(e.protocol!=="file:"){let t=new TypeError("The URL must be of scheme file");throw t.code="ERR_INVALID_URL_SCHEME",t}return Hm(e)}function Hm(e){if(e.hostname!==""){let r=new TypeError('File URL host must be "localhost" or empty on darwin');throw r.code="ERR_INVALID_FILE_URL_HOST",r}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let r=t.codePointAt(n+2);if(r===70||r===102){let i=new TypeError("File URL path must not include encoded / characters");throw i.code="ERR_INVALID_FILE_URL_PATH",i}}return decodeURIComponent(t)}var Ii=["history","path","basename","stem","extname","dirname"],zt=class{constructor(t){let n;t?Dt(t)?n={path:t}:typeof t=="string"||jm(t)?n={value:t}:n=t:n={},this.cwd="cwd"in n?"":Ls.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let r=-1;for(;++r<Ii.length;){let o=Ii[r];o in n&&n[o]!==void 0&&n[o]!==null&&(this[o]=o==="history"?[...n[o]]:n[o]);}let i;for(i in n)Ii.includes(i)||(this[i]=n[i]);}get basename(){return typeof this.path=="string"?Fe.basename(this.path):void 0}set basename(t){Pi(t,"basename"),Ti(t,"basename"),this.path=Fe.join(this.dirname||"",t);}get dirname(){return typeof this.path=="string"?Fe.dirname(this.path):void 0}set dirname(t){Rs(this.basename,"dirname"),this.path=Fe.join(t||"",this.basename);}get extname(){return typeof this.path=="string"?Fe.extname(this.path):void 0}set extname(t){if(Ti(t,"extname"),Rs(this.dirname,"extname"),t){if(t.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(t.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=Fe.join(this.dirname,this.stem+(t||""));}get path(){return this.history[this.history.length-1]}set path(t){Dt(t)&&(t=Ms(t)),Pi(t,"path"),this.path!==t&&this.history.push(t);}get stem(){return typeof this.path=="string"?Fe.basename(this.path,this.extname):void 0}set stem(t){Pi(t,"stem"),Ti(t,"stem"),this.path=Fe.join(this.dirname||"",t+(this.extname||""));}fail(t,n,r){let i=this.message(t,n,r);throw i.fatal=true,i}info(t,n,r){let i=this.message(t,n,r);return i.fatal=void 0,i}message(t,n,r){let i=new ae(t,n,r);return this.path&&(i.name=this.path+":"+i.name,i.file=this.path),i.fatal=false,this.messages.push(i),i}toString(t){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(t||void 0).decode(this.value)}};function Ti(e,t){if(e&&e.includes(Fe.sep))throw new Error("`"+t+"` cannot be a path: did not expect `"+Fe.sep+"`")}function Pi(e,t){if(!e)throw new Error("`"+t+"` cannot be empty")}function Rs(e,t){if(!e)throw new Error("Setting `"+t+"` requires `path` to be set too")}function jm(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Ns=(function(e){let r=this.constructor.prototype,i=r[e],o=function(){return i.apply(o,arguments)};return Object.setPrototypeOf(o,r),o});var Vm={}.hasOwnProperty,Ni=class e extends Ns{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=Ai();}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let r=this.attachers[n];t.use(...r);}return t.data((0, fr.default)(true,{},this.namespace)),t}data(t,n){return typeof t=="string"?arguments.length===2?(Ri("data",this.frozen),this.namespace[t]=n,this):Vm.call(this.namespace,t)&&this.namespace[t]||void 0:t?(Ri("data",this.frozen),this.namespace=t,this):this.namespace}freeze(){if(this.frozen)return this;let t=this;for(;++this.freezeIndex<this.attachers.length;){let[n,...r]=this.attachers[this.freezeIndex];if(r[0]===false)continue;r[0]===true&&(r[0]=void 0);let i=n.call(t,...r);typeof i=="function"&&this.transformers.use(i);}return this.frozen=true,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(t){this.freeze();let n=pr(t),r=this.parser||this.Parser;return Li("parse",r),r(String(n),n)}process(t,n){let r=this;return this.freeze(),Li("process",this.parser||this.Parser),Mi("process",this.compiler||this.Compiler),n?i(void 0,n):new Promise(i);function i(o,a){let l=pr(t),s=r.parse(l);r.run(s,l,function(p,c,f){if(p||!c||!f)return u(p);let m=c,d=r.stringify(m,f);$m(d)?f.value=d:f.result=d,u(p,f);});function u(p,c){p||!c?a(p):o?o(c):n(void 0,c);}}}processSync(t){let n=false,r;return this.freeze(),Li("processSync",this.parser||this.Parser),Mi("processSync",this.compiler||this.Compiler),this.process(t,i),Os("processSync","process",n),r;function i(o,a){n=true,Ei(o),r=a;}}run(t,n,r){Ds(t),this.freeze();let i=this.transformers;return !r&&typeof n=="function"&&(r=n,n=void 0),r?o(void 0,r):new Promise(o);function o(a,l){let s=pr(n);i.run(t,s,u);function u(p,c,f){let m=c||t;p?l(p):a?a(m):r(void 0,m,f);}}}runSync(t,n){let r=false,i;return this.run(t,n,o),Os("runSync","run",r),i;function o(a,l){Ei(a),i=l,r=true;}}stringify(t,n){this.freeze();let r=pr(n),i=this.compiler||this.Compiler;return Mi("stringify",i),Ds(t),i(t,r)}use(t,...n){let r=this.attachers,i=this.namespace;if(Ri("use",this.frozen),t!=null)if(typeof t=="function")s(t,n);else if(typeof t=="object")Array.isArray(t)?l(t):a(t);else throw new TypeError("Expected usable value, not `"+t+"`");return this;function o(u){if(typeof u=="function")s(u,[]);else if(typeof u=="object")if(Array.isArray(u)){let[p,...c]=u;s(p,c);}else a(u);else throw new TypeError("Expected usable value, not `"+u+"`")}function a(u){if(!("plugins"in u)&&!("settings"in u))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");l(u.plugins),u.settings&&(i.settings=(0, fr.default)(true,i.settings,u.settings));}function l(u){let p=-1;if(u!=null)if(Array.isArray(u))for(;++p<u.length;){let c=u[p];o(c);}else throw new TypeError("Expected a list of plugins, not `"+u+"`")}function s(u,p){let c=-1,f=-1;for(;++c<r.length;)if(r[c][0]===u){f=c;break}if(f===-1)r.push([u,...p]);else if(p.length>0){let[m,...d]=p,y=r[f][1];cn(y)&&cn(m)&&(m=(0, fr.default)(true,y,m)),r[f]=[u,m,...d];}}}},Di=new Ni().freeze();function Li(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function Mi(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function Ri(e,t){if(t)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function Ds(e){if(!cn(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function Os(e,t,n){if(!n)throw new Error("`"+e+"` finished async. Use `"+t+"` instead")}function pr(e){return Wm(e)?e:new zt(e)}function Wm(e){return !!(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function $m(e){return typeof e=="string"||qm(e)}function qm(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Km="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",Fs=[],Us={allowDangerousHtml:true},Ym=/^(https?|ircs?|mailto|xmpp)$/i,Xm=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function Oi(e){let t=Gm(e),n=Jm(e);return Qm(t.runSync(t.parse(n),n),e)}function Gm(e){let t=e.rehypePlugins||Fs,n=e.remarkPlugins||Fs,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...Us}:Us;return Di().use(er).use(n).use(ur,r).use(t)}function Jm(e){let t=e.children||"",n=new zt;return typeof t=="string"?n.value=t:(void 0),n}function Qm(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,o=t.disallowedElements,a=t.skipHtml,l=t.unwrapDisallowed,s=t.urlTransform||Bs;for(let p of Xm)Object.hasOwn(t,p.from)&&(""+p.from+(p.to?"use `"+p.to+"` instead":"remove it")+Km+p.id,void 0);return t.className&&(e={type:"element",tagName:"div",properties:{className:t.className},children:e.type==="root"?e.children:[e]}),_t(e,u),ri(e,{Fragment:we,components:i,ignoreInvalidStyle:true,jsx:x,jsxs:x,passKeys:true,passNode:true});function u(p,c,f){if(p.type==="raw"&&f&&typeof c=="number")return a?f.children.splice(c,1):f.children[c]={type:"text",value:p.value},c;if(p.type==="element"){let m;for(m in tn)if(Object.hasOwn(tn,m)&&Object.hasOwn(p.properties,m)){let d=p.properties[m],y=tn[m];(y===null||y.includes(p.tagName))&&(p.properties[m]=s(String(d||""),m,p));}}if(p.type==="element"){let m=n?!n.includes(p.tagName):o?o.includes(p.tagName):false;if(!m&&r&&typeof c=="number"&&(m=!r(p,c,f)),m&&f&&typeof c=="number")return l&&p.children?f.children.splice(c,1,...p.children):f.children.splice(c,1),c}}}function Bs(e){let t=e.indexOf(":"),n=e.indexOf("?"),r=e.indexOf("#"),i=e.indexOf("/");return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||Ym.test(e.slice(0,t))?e:""}function Fi(e,t){let n=String(e);if(typeof t!="string")throw new TypeError("Expected character");let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function Ui(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function Bi(e,t,n){let i=ut((n||{}).ignore||[]),o=Zm(t),a=-1;for(;++a<o.length;)un(e,"text",l);function l(u,p){let c=-1,f;for(;++c<p.length;){let m=p[c],d=f?f.children:void 0;if(i(m,d?d.indexOf(m):void 0,f))return;f=m;}if(f)return s(u,p)}function s(u,p){let c=p[p.length-1],f=o[a][0],m=o[a][1],d=0,z=c.children.indexOf(u),b=false,_=[];f.lastIndex=0;let C=f.exec(u.value);for(;C;){let M=C.index,L={index:C.index,input:C.input,stack:[...p,u]},k=m(...C,L);if(typeof k=="string"&&(k=k.length>0?{type:"text",value:k}:void 0),k===false?f.lastIndex=M+1:(d!==M&&_.push({type:"text",value:u.value.slice(d,M)}),Array.isArray(k)?_.push(...k):k&&_.push(k),d=M+C[0].length,b=true),!f.global)break;C=f.exec(u.value);}return b?(d<u.value.length&&_.push({type:"text",value:u.value.slice(d)}),c.children.splice(z,1,..._)):_=[u],z+_.length}}function Zm(e){let t=[];if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let i=n[r];t.push([ed(i[0]),td(i[1])]);}return t}function ed(e){return typeof e=="string"?new RegExp(Ui(e),"g"):e}function td(e){return typeof e=="function"?e:function(){return e}}var Hi="phrasing",ji=["autolink","link","image","label"];function Wi(){return {transforms:[ld],enter:{literalAutolink:nd,literalAutolinkEmail:Vi,literalAutolinkHttp:Vi,literalAutolinkWww:Vi},exit:{literalAutolink:ad,literalAutolinkEmail:od,literalAutolinkHttp:rd,literalAutolinkWww:id}}}function $i(){return {unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:Hi,notInConstruct:ji},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:Hi,notInConstruct:ji},{character:":",before:"[ps]",after:"\\/",inConstruct:Hi,notInConstruct:ji}]}}function nd(e){this.enter({type:"link",title:null,url:"",children:[]},e);}function Vi(e){this.config.enter.autolinkProtocol.call(this,e);}function rd(e){this.config.exit.autolinkProtocol.call(this,e);}function id(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url="http://"+this.sliceSerialize(e);}function od(e){this.config.exit.autolinkEmail.call(this,e);}function ad(e){this.exit(e);}function ld(e){Bi(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,sd],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,ud]],{ignore:["link","linkReference"]});}function sd(e,t,n,r,i){let o="";if(!Hs(i)||(/^w/i.test(t)&&(n=t+n,t="",o="http://"),!cd(n)))return  false;let a=pd(n+r);if(!a[0])return  false;let l={type:"link",title:null,url:o+t+a[0],children:[{type:"text",value:t+a[0]}]};return a[1]?[l,{type:"text",value:a[1]}]:l}function ud(e,t,n,r){return !Hs(r,true)||/[-\d_]$/.test(n)?false:{type:"link",title:null,url:"mailto:"+t+"@"+n,children:[{type:"text",value:t+"@"+n}]}}function cd(e){let t=e.split(".");return !(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function pd(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return [e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(")"),i=Fi(e,"("),o=Fi(e,")");for(;r!==-1&&i>o;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(")"),o++;return [e,n]}function Hs(e,t){let n=e.input.charCodeAt(e.index-1);return (e.index===0||Be(n)||vt(n))&&(!t||n!==47)}js.peek=xd;function fd(){this.buffer();}function md(e){this.enter({type:"footnoteReference",identifier:"",label:""},e);}function dd(){this.buffer();}function hd(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e);}function gd(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=be(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function vd(e){this.exit(e);}function yd(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=be(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function bd(e){this.exit(e);}function xd(){return "["}function js(e,t,n,r){let i=n.createTracker(r),o=i.move("[^"),a=n.enter("footnoteReference"),l=n.enter("reference");return o+=i.move(n.safe(n.associationId(e),{after:"]",before:o})),l(),a(),o+=i.move("]"),o}function qi(){return {enter:{gfmFootnoteCallString:fd,gfmFootnoteCall:md,gfmFootnoteDefinitionLabelString:dd,gfmFootnoteDefinition:hd},exit:{gfmFootnoteCallString:gd,gfmFootnoteCall:vd,gfmFootnoteDefinitionLabelString:yd,gfmFootnoteDefinition:bd}}}function Ki(e){let t=false;return e&&e.firstLineBlank&&(t=true),{handlers:{footnoteDefinition:n,footnoteReference:js},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(r,i,o,a){let l=o.createTracker(a),s=l.move("[^"),u=o.enter("footnoteDefinition"),p=o.enter("label");return s+=l.move(o.safe(o.associationId(r),{before:s,after:"]"})),p(),s+=l.move("]:"),r.children&&r.children.length>0&&(l.shift(4),s+=l.move((t?`
`:" ")+o.indentLines(o.containerFlow(r,l.current()),t?Vs:wd))),u(),s}}function wd(e,t,n){return t===0?e:Vs(e,t,n)}function Vs(e,t,n){return (n?"":"    ")+e}var kd=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];Ws.peek=Sd;function Yi(){return {canContainEols:["delete"],enter:{strikethrough:_d},exit:{strikethrough:zd}}}function Xi(){return {unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:kd}],handlers:{delete:Ws}}}function _d(e){this.enter({type:"delete",children:[]},e);}function zd(e){this.exit(e);}function Ws(e,t,n,r){let i=n.createTracker(r),o=n.enter("strikethrough"),a=i.move("~~");return a+=n.containerPhrasing(e,{...i.current(),before:a,after:"~"}),a+=i.move("~~"),o(),a}function Sd(){return "~"}function Cd(e){return e.length}function qs(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||Cd,o=[],a=[],l=[],s=[],u=0,p=-1;for(;++p<e.length;){let y=[],z=[],b=-1;for(e[p].length>u&&(u=e[p].length);++b<e[p].length;){let _=Ed(e[p][b]);if(n.alignDelimiters!==false){let C=i(_);z[b]=C,(s[b]===void 0||C>s[b])&&(s[b]=C);}y.push(_);}a[p]=y,l[p]=z;}let c=-1;if(typeof r=="object"&&"length"in r)for(;++c<u;)o[c]=$s(r[c]);else {let y=$s(r);for(;++c<u;)o[c]=y;}c=-1;let f=[],m=[];for(;++c<u;){let y=o[c],z="",b="";y===99?(z=":",b=":"):y===108?z=":":y===114&&(b=":");let _=n.alignDelimiters===false?1:Math.max(1,s[c]-z.length-b.length),C=z+"-".repeat(_)+b;n.alignDelimiters!==false&&(_=z.length+_+b.length,_>s[c]&&(s[c]=_),m[c]=_),f[c]=C;}a.splice(1,0,f),l.splice(1,0,m),p=-1;let d=[];for(;++p<a.length;){let y=a[p],z=l[p];c=-1;let b=[];for(;++c<u;){let _=y[c]||"",C="",M="";if(n.alignDelimiters!==false){let L=s[c]-(z[c]||0),k=o[c];k===114?C=" ".repeat(L):k===99?L%2?(C=" ".repeat(L/2+.5),M=" ".repeat(L/2-.5)):(C=" ".repeat(L/2),M=C):M=" ".repeat(L);}n.delimiterStart!==false&&!c&&b.push("|"),n.padding!==false&&!(n.alignDelimiters===false&&_==="")&&(n.delimiterStart!==false||c)&&b.push(" "),n.alignDelimiters!==false&&b.push(C),b.push(_),n.alignDelimiters!==false&&b.push(M),n.padding!==false&&b.push(" "),(n.delimiterEnd!==false||c!==u-1)&&b.push("|");}d.push(n.delimiterEnd===false?b.join("").replace(/ +$/,""):b.join(""));}return d.join(`
`)}function Ed(e){return e==null?"":String(e)}function $s(e){let t=typeof e=="string"?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function Ks(e,t,n,r){let i=n.enter("blockquote"),o=n.createTracker(r);o.move("> "),o.shift(2);let a=n.indentLines(n.containerFlow(e,o.current()),Ad);return i(),a}function Ad(e,t,n){return ">"+(n?"":" ")+e}function Xs(e,t){return Ys(e,t.inConstruct,true)&&!Ys(e,t.notInConstruct,false)}function Ys(e,t,n){if(typeof t=="string"&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return  true;return  false}function Gi(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&Xs(n.stack,n.unsafe[i]))return /[ \t]/.test(r.before)?"":" ";return `\\
`}function Gs(e,t){let n=String(e),r=n.indexOf(t),i=r,o=0,a=0;if(typeof t!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===i?++o>a&&(a=o):o=1,i=r+t.length,r=n.indexOf(t,i);return a}function Js(e,t){return !!(t.options.fences===false&&e.value&&!e.lang&&/[^ \r\n]/.test(e.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function Qs(e){let t=e.options.fence||"`";if(t!=="`"&&t!=="~")throw new Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function Zs(e,t,n,r){let i=Qs(n),o=e.value||"",a=i==="`"?"GraveAccent":"Tilde";if(Js(e,n)){let c=n.enter("codeIndented"),f=n.indentLines(o,Id);return c(),f}let l=n.createTracker(r),s=i.repeat(Math.max(Gs(o,i)+1,3)),u=n.enter("codeFenced"),p=l.move(s);if(e.lang){let c=n.enter(`codeFencedLang${a}`);p+=l.move(n.safe(e.lang,{before:p,after:" ",encode:["`"],...l.current()})),c();}if(e.lang&&e.meta){let c=n.enter(`codeFencedMeta${a}`);p+=l.move(" "),p+=l.move(n.safe(e.meta,{before:p,after:`
`,encode:["`"],...l.current()})),c();}return p+=l.move(`
`),o&&(p+=l.move(o+`
`)),p+=l.move(s),u(),p}function Id(e,t,n){return (n?"":"    ")+e}function Ot(e){let t=e.options.quote||'"';if(t!=='"'&&t!=="'")throw new Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function eu(e,t,n,r){let i=Ot(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("definition"),l=n.enter("label"),s=n.createTracker(r),u=s.move("[");return u+=s.move(n.safe(n.associationId(e),{before:u,after:"]",...s.current()})),u+=s.move("]: "),l(),!e.url||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(e.url,{before:u,after:e.title?" ":`
`,...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),u+=s.move(" "+i),u+=s.move(n.safe(e.title,{before:u,after:i,...s.current()})),u+=s.move(i),l()),a(),u}function tu(e){let t=e.options.emphasis||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function ct(e){return "&#x"+e.toString(16).toUpperCase()+";"}function Ft(e,t,n){let r=Ye(e),i=Ye(t);return r===void 0?i===void 0?n==="_"?{inside:true,outside:true}:{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:true}:r===1?i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:false}:i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:false}:{inside:false,outside:false}}Ji.peek=Td;function Ji(e,t,n,r){let i=tu(n),o=n.enter("emphasis"),a=n.createTracker(r),l=a.move(i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),u=s.charCodeAt(0),p=Ft(r.before.charCodeAt(r.before.length-1),u,i);p.inside&&(s=ct(u)+s.slice(1));let c=s.charCodeAt(s.length-1),f=Ft(r.after.charCodeAt(0),c,i);f.inside&&(s=s.slice(0,-1)+ct(c));let m=a.move(i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+m}function Td(e,t,n){return n.options.emphasis||"*"}function nu(e,t){let n=false;return _t(e,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return n=true,kt}),!!((!e.depth||e.depth<3)&&ht(e)&&(t.options.setext||n))}function ru(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),o=n.createTracker(r);if(nu(e,n)){let p=n.enter("headingSetext"),c=n.enter("phrasing"),f=n.containerPhrasing(e,{...o.current(),before:`
`,after:`
`});return c(),p(),f+`
`+(i===1?"=":"-").repeat(f.length-(Math.max(f.lastIndexOf("\r"),f.lastIndexOf(`
`))+1))}let a="#".repeat(i),l=n.enter("headingAtx"),s=n.enter("phrasing");o.move(a+" ");let u=n.containerPhrasing(e,{before:"# ",after:`
`,...o.current()});return /^[\t ]/.test(u)&&(u=ct(u.charCodeAt(0))+u.slice(1)),u=u?a+" "+u:a,n.options.closeAtx&&(u+=" "+a),s(),l(),u}Qi.peek=Pd;function Qi(e){return e.value||""}function Pd(){return "<"}Zi.peek=Ld;function Zi(e,t,n,r){let i=Ot(n),o=i==='"'?"Quote":"Apostrophe",a=n.enter("image"),l=n.enter("label"),s=n.createTracker(r),u=s.move("![");return u+=s.move(n.safe(e.alt,{before:u,after:"]",...s.current()})),u+=s.move("]("),l(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(e.url,{before:u,after:e.title?" ":")",...s.current()}))),l(),e.title&&(l=n.enter(`title${o}`),u+=s.move(" "+i),u+=s.move(n.safe(e.title,{before:u,after:i,...s.current()})),u+=s.move(i),l()),u+=s.move(")"),a(),u}function Ld(){return "!"}eo.peek=Md;function eo(e,t,n,r){let i=e.referenceType,o=n.enter("imageReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("!["),u=n.safe(e.alt,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let c=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!u||u!==c?s+=l.move(c+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Md(){return "!"}to.peek=Rd;function to(e,t,n){let r=e.value||"",i="`",o=-1;for(;new RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++o<n.unsafe.length;){let a=n.unsafe[o],l=n.compilePattern(a),s;if(a.atBreak)for(;s=l.exec(r);){let u=s.index;r.charCodeAt(u)===10&&r.charCodeAt(u-1)===13&&u--,r=r.slice(0,u)+" "+r.slice(s.index+1);}}return i+r+i}function Rd(){return "`"}function no(e,t){let n=ht(e);return !!(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(n===e.url||"mailto:"+n===e.url)&&/^[a-z][a-z+.-]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}ro.peek=Nd;function ro(e,t,n,r){let i=Ot(n),o=i==='"'?"Quote":"Apostrophe",a=n.createTracker(r),l,s;if(no(e,n)){let p=n.stack;n.stack=[],l=n.enter("autolink");let c=a.move("<");return c+=a.move(n.containerPhrasing(e,{before:c,after:">",...a.current()})),c+=a.move(">"),l(),n.stack=p,c}l=n.enter("link"),s=n.enter("label");let u=a.move("[");return u+=a.move(n.containerPhrasing(e,{before:u,after:"](",...a.current()})),u+=a.move("]("),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter("destinationLiteral"),u+=a.move("<"),u+=a.move(n.safe(e.url,{before:u,after:">",...a.current()})),u+=a.move(">")):(s=n.enter("destinationRaw"),u+=a.move(n.safe(e.url,{before:u,after:e.title?" ":")",...a.current()}))),s(),e.title&&(s=n.enter(`title${o}`),u+=a.move(" "+i),u+=a.move(n.safe(e.title,{before:u,after:i,...a.current()})),u+=a.move(i),s()),u+=a.move(")"),l(),u}function Nd(e,t,n){return no(e,n)?"<":"["}io.peek=Dd;function io(e,t,n,r){let i=e.referenceType,o=n.enter("linkReference"),a=n.enter("label"),l=n.createTracker(r),s=l.move("["),u=n.containerPhrasing(e,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),a();let p=n.stack;n.stack=[],a=n.enter("reference");let c=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return a(),n.stack=p,o(),i==="full"||!u||u!==c?s+=l.move(c+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Dd(){return "["}function Ut(e){let t=e.options.bullet||"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function iu(e){let t=Ut(e),n=e.options.bulletOther;if(!n)return t==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw new Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function ou(e){let t=e.options.bulletOrdered||".";if(t!=="."&&t!==")")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function mr(e){let t=e.options.rule||"*";if(t!=="*"&&t!=="-"&&t!=="_")throw new Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function au(e,t,n,r){let i=n.enter("list"),o=n.bulletCurrent,a=e.ordered?ou(n):Ut(n),l=e.ordered?a==="."?")":".":iu(n),s=t&&n.bulletLastUsed?a===n.bulletLastUsed:false;if(!e.ordered){let p=e.children?e.children[0]:void 0;if((a==="*"||a==="-")&&p&&(!p.children||!p.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(s=true),mr(n)===a&&p){let c=-1;for(;++c<e.children.length;){let f=e.children[c];if(f&&f.type==="listItem"&&f.children&&f.children[0]&&f.children[0].type==="thematicBreak"){s=true;break}}}}s&&(a=l),n.bulletCurrent=a;let u=n.containerFlow(e,r);return n.bulletLastUsed=a,n.bulletCurrent=o,i(),u}function lu(e){let t=e.options.listItemIndent||"one";if(t!=="tab"&&t!=="one"&&t!=="mixed")throw new Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function su(e,t,n,r){let i=lu(n),o=n.bulletCurrent||Ut(n);t&&t.type==="list"&&t.ordered&&(o=(typeof t.start=="number"&&t.start>-1?t.start:1)+(n.options.incrementListMarker===false?0:t.children.indexOf(e))+o);let a=o.length+1;(i==="tab"||i==="mixed"&&(t&&t.type==="list"&&t.spread||e.spread))&&(a=Math.ceil(a/4)*4);let l=n.createTracker(r);l.move(o+" ".repeat(a-o.length)),l.shift(a);let s=n.enter("listItem"),u=n.indentLines(n.containerFlow(e,l.current()),p);return s(),u;function p(c,f,m){return f?(m?"":" ".repeat(a))+c:(m?o:o+" ".repeat(a-o.length))+c}}function uu(e,t,n,r){let i=n.enter("paragraph"),o=n.enter("phrasing"),a=n.containerPhrasing(e,r);return o(),i(),a}var oo=ut(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function cu(e,t,n,r){return (e.children.some(function(a){return oo(a)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function pu(e){let t=e.options.strong||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}ao.peek=Od;function ao(e,t,n,r){let i=pu(n),o=n.enter("strong"),a=n.createTracker(r),l=a.move(i+i),s=a.move(n.containerPhrasing(e,{after:i,before:l,...a.current()})),u=s.charCodeAt(0),p=Ft(r.before.charCodeAt(r.before.length-1),u,i);p.inside&&(s=ct(u)+s.slice(1));let c=s.charCodeAt(s.length-1),f=Ft(r.after.charCodeAt(0),c,i);f.inside&&(s=s.slice(0,-1)+ct(c));let m=a.move(i+i);return o(),n.attentionEncodeSurroundingInfo={after:f.outside,before:p.outside},l+s+m}function Od(e,t,n){return n.options.strong||"*"}function fu(e,t,n,r){return n.safe(e.value,r)}function mu(e){let t=e.options.ruleRepetition||3;if(t<3)throw new Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function du(e,t,n){let r=(mr(n)+(n.options.ruleSpaces?" ":"")).repeat(mu(n));return n.options.ruleSpaces?r.slice(0,-1):r}var fn={blockquote:Ks,break:Gi,code:Zs,definition:eu,emphasis:Ji,hardBreak:Gi,heading:ru,html:Qi,image:Zi,imageReference:eo,inlineCode:to,link:ro,linkReference:io,list:au,listItem:su,paragraph:uu,root:cu,strong:ao,text:fu,thematicBreak:du};function so(){return {enter:{table:Fd,tableData:hu,tableHeader:hu,tableRow:Bd},exit:{codeText:Hd,table:Ud,tableData:lo,tableHeader:lo,tableRow:lo}}}function Fd(e){let t=e._align;this.enter({type:"table",align:t.map(function(n){return n==="none"?null:n}),children:[]},e),this.data.inTable=true;}function Ud(e){this.exit(e),this.data.inTable=void 0;}function Bd(e){this.enter({type:"tableRow",children:[]},e);}function lo(e){this.exit(e);}function hu(e){this.enter({type:"tableCell",children:[]},e);}function Hd(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,jd));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e);}function jd(e,t){return t==="|"?t:e}function uo(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,o=n?" ":"|";return {unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:true,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:true,character:":",after:"-"},{atBreak:true,character:"-",after:"[:|-]"}],handlers:{inlineCode:f,table:a,tableCell:s,tableRow:l}};function a(m,d,y,z){return u(p(m,y,z),m.align)}function l(m,d,y,z){let b=c(m,y,z),_=u([b]);return _.slice(0,_.indexOf(`
`))}function s(m,d,y,z){let b=y.enter("tableCell"),_=y.enter("phrasing"),C=y.containerPhrasing(m,{...z,before:o,after:o});return _(),b(),C}function u(m,d){return qs(m,{align:d,alignDelimiters:r,padding:n,stringLength:i})}function p(m,d,y){let z=m.children,b=-1,_=[],C=d.enter("table");for(;++b<z.length;)_[b]=c(z[b],d,y);return C(),_}function c(m,d,y){let z=m.children,b=-1,_=[],C=d.enter("tableRow");for(;++b<z.length;)_[b]=s(z[b],m,d,y);return C(),_}function f(m,d,y){let z=fn.inlineCode(m,d,y);return y.stack.includes("tableCell")&&(z=z.replace(/\|/g,"\\$&")),z}}function co(){return {exit:{taskListCheckValueChecked:gu,taskListCheckValueUnchecked:gu,paragraph:Vd}}}function po(){return {unsafe:[{atBreak:true,character:"-",after:"[:|-]"}],handlers:{listItem:Wd}}}function gu(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type==="taskListCheckValueChecked";}function Vd(e){let t=this.stack[this.stack.length-2];if(t&&t.type==="listItem"&&typeof t.checked=="boolean"){let n=this.stack[this.stack.length-1];n.type;let r=n.children[0];if(r&&r.type==="text"){let i=t.children,o=-1,a;for(;++o<i.length;){let l=i[o];if(l.type==="paragraph"){a=l;break}}a===n&&(r.value=r.value.slice(1),r.value.length===0?n.children.shift():n.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,n.position.start=Object.assign({},r.position.start)));}}this.exit(e);}function Wd(e,t,n,r){let i=e.children[0],o=typeof e.checked=="boolean"&&i&&i.type==="paragraph",a="["+(e.checked?"x":" ")+"] ",l=n.createTracker(r);o&&l.move(a);let s=fn.listItem(e,t,n,{...r,...l.current()});return o&&(s=s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,u)),s;function u(p){return p+a}}function fo(){return [Wi(),qi(),Yi(),so(),co()]}function mo(e){return {extensions:[$i(),Ki(e),Xi(),uo(e),po()]}}var $d={tokenize:Gd,partial:true},vu={tokenize:Jd,partial:true},yu={tokenize:Qd,partial:true},bu={tokenize:Zd,partial:true},qd={tokenize:eh,partial:true},xu={name:"wwwAutolink",tokenize:Yd,previous:ku},wu={name:"protocolAutolink",tokenize:Xd,previous:_u},Xe={name:"emailAutolink",tokenize:Kd,previous:zu},je={};function go(){return {text:je}}var St=48;for(;St<123;)je[St]=Xe,St++,St===58?St=65:St===91&&(St=97);je[43]=Xe;je[45]=Xe;je[46]=Xe;je[95]=Xe;je[72]=[Xe,wu];je[104]=[Xe,wu];je[87]=[Xe,xu];je[119]=[Xe,xu];function Kd(e,t,n){let r=this,i,o;return a;function a(c){return !ho(c)||!zu.call(r,r.previous)||vo(r.events)?n(c):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),l(c))}function l(c){return ho(c)?(e.consume(c),l):c===64?(e.consume(c),s):n(c)}function s(c){return c===46?e.check(qd,p,u)(c):c===45||c===95||re(c)?(o=true,e.consume(c),s):p(c)}function u(c){return e.consume(c),i=true,s}function p(c){return o&&i&&pe(r.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),t(c)):n(c)}}function Yd(e,t,n){let r=this;return i;function i(a){return a!==87&&a!==119||!ku.call(r,r.previous)||vo(r.events)?n(a):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check($d,e.attempt(vu,e.attempt(yu,o),n),n)(a))}function o(a){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),t(a)}}function Xd(e,t,n){let r=this,i="",o=false;return a;function a(c){return (c===72||c===104)&&_u.call(r,r.previous)&&!vo(r.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),i+=String.fromCodePoint(c),e.consume(c),l):n(c)}function l(c){if(pe(c)&&i.length<5)return i+=String.fromCodePoint(c),e.consume(c),l;if(c===58){let f=i.toLowerCase();if(f==="http"||f==="https")return e.consume(c),s}return n(c)}function s(c){return c===47?(e.consume(c),o?u:(o=true,s)):n(c)}function u(c){return c===null||gt(c)||Y(c)||Be(c)||vt(c)?n(c):e.attempt(vu,e.attempt(yu,p),n)(c)}function p(c){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),t(c)}}function Gd(e,t,n){let r=0;return i;function i(a){return (a===87||a===119)&&r<3?(r++,e.consume(a),i):a===46&&r===3?(e.consume(a),o):n(a)}function o(a){return a===null?n(a):t(a)}}function Jd(e,t,n){let r,i,o;return a;function a(u){return u===46||u===95?e.check(bu,s,l)(u):u===null||Y(u)||Be(u)||u!==45&&vt(u)?s(u):(o=true,e.consume(u),a)}function l(u){return u===95?r=true:(i=r,r=void 0),e.consume(u),a}function s(u){return i||r||!o?n(u):t(u)}}function Qd(e,t){let n=0,r=0;return i;function i(a){return a===40?(n++,e.consume(a),i):a===41&&r<n?o(a):a===33||a===34||a===38||a===39||a===41||a===42||a===44||a===46||a===58||a===59||a===60||a===63||a===93||a===95||a===126?e.check(bu,t,o)(a):a===null||Y(a)||Be(a)?t(a):(e.consume(a),i)}function o(a){return a===41&&r++,e.consume(a),i}}function Zd(e,t,n){return r;function r(l){return l===33||l===34||l===39||l===41||l===42||l===44||l===46||l===58||l===59||l===63||l===95||l===126?(e.consume(l),r):l===38?(e.consume(l),o):l===93?(e.consume(l),i):l===60||l===null||Y(l)||Be(l)?t(l):n(l)}function i(l){return l===null||l===40||l===91||Y(l)||Be(l)?t(l):r(l)}function o(l){return pe(l)?a(l):n(l)}function a(l){return l===59?(e.consume(l),r):pe(l)?(e.consume(l),a):n(l)}}function eh(e,t,n){return r;function r(o){return e.consume(o),i}function i(o){return re(o)?n(o):t(o)}}function ku(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||Y(e)}function _u(e){return !pe(e)}function zu(e){return !(e===47||ho(e))}function ho(e){return e===43||e===45||e===46||e===95||re(e)}function vo(e){let t=e.length,n=false;for(;t--;){let r=e[t][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){n=true;break}if(r._gfmAutolinkLiteralWalkedInto){n=false;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=true),n}var th={tokenize:sh,partial:true};function yo(){return {document:{91:{name:"gfmFootnoteDefinition",tokenize:oh,continuation:{tokenize:ah},exit:lh}},text:{91:{name:"gfmFootnoteCall",tokenize:ih},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:nh,resolveTo:rh}}}}function nh(e,t,n){let r=this,i=r.events.length,o=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a;for(;i--;){let s=r.events[i][1];if(s.type==="labelImage"){a=s;break}if(s.type==="gfmFootnoteCall"||s.type==="labelLink"||s.type==="label"||s.type==="image"||s.type==="link")break}return l;function l(s){if(!a||!a._balanced)return n(s);let u=be(r.sliceSerialize({start:a.end,end:r.now()}));return u.codePointAt(0)!==94||!o.includes(u.slice(1))?n(s):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(s),e.exit("gfmFootnoteCallLabelMarker"),t(s))}}function rh(e,t){let n=e.length;for(;n--;)if(e[n][1].type==="labelImage"&&e[n][0]==="enter"){e[n][1];break}e[n+1][1].type="data",e[n+3][1].type="gfmFootnoteCallLabelMarker";let i={type:"gfmFootnoteCall",start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},o={type:"gfmFootnoteCallMarker",start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};o.end.column++,o.end.offset++,o.end._bufferIndex++;let a={type:"gfmFootnoteCallString",start:Object.assign({},o.end),end:Object.assign({},e[e.length-1][1].start)},l={type:"chunkString",contentType:"string",start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],["enter",i,t],e[n+3],e[n+4],["enter",o,t],["exit",o,t],["enter",a,t],["enter",l,t],["exit",l,t],["exit",a,t],e[e.length-2],e[e.length-1],["exit",i,t]];return e.splice(n,e.length-n+1,...s),e}function ih(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o=0,a;return l;function l(c){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(c),e.exit("gfmFootnoteCallLabelMarker"),s}function s(c){return c!==94?n(c):(e.enter("gfmFootnoteCallMarker"),e.consume(c),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",u)}function u(c){if(o>999||c===93&&!a||c===null||c===91||Y(c))return n(c);if(c===93){e.exit("chunkString");let f=e.exit("gfmFootnoteCallString");return i.includes(be(r.sliceSerialize(f)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(c),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),t):n(c)}return Y(c)||(a=true),o++,e.consume(c),c===92?p:u}function p(c){return c===91||c===92||c===93?(e.consume(c),o++,u):u(c)}}function oh(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o,a=0,l;return s;function s(d){return e.enter("gfmFootnoteDefinition")._container=true,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionLabelMarker"),u}function u(d){return d===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",p):n(d)}function p(d){if(a>999||d===93&&!l||d===null||d===91||Y(d))return n(d);if(d===93){e.exit("chunkString");let y=e.exit("gfmFootnoteDefinitionLabelString");return o=be(r.sliceSerialize(y)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),f}return Y(d)||(l=true),a++,e.consume(d),d===92?c:p}function c(d){return d===91||d===92||d===93?(e.consume(d),a++,p):p(d)}function f(d){return d===58?(e.enter("definitionMarker"),e.consume(d),e.exit("definitionMarker"),i.includes(o)||i.push(o),D(e,m,"gfmFootnoteDefinitionWhitespace")):n(d)}function m(d){return t(d)}}function ah(e,t,n){return e.check(He,t,e.attempt(th,t,n))}function lh(e){e.exit("gfmFootnoteDefinition");}function sh(e,t,n){let r=this;return D(e,i,"gfmFootnoteDefinitionIndent",5);function i(o){let a=r.events[r.events.length-1];return a&&a[1].type==="gfmFootnoteDefinitionIndent"&&a[2].sliceSerialize(a[1],true).length===4?t(o):n(o)}}function bo(e){let n=(e||{}).singleTilde,r={name:"strikethrough",tokenize:o,resolveAll:i};return n==null&&(n=true),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function i(a,l){let s=-1;for(;++s<a.length;)if(a[s][0]==="enter"&&a[s][1].type==="strikethroughSequenceTemporary"&&a[s][1]._close){let u=s;for(;u--;)if(a[u][0]==="exit"&&a[u][1].type==="strikethroughSequenceTemporary"&&a[u][1]._open&&a[s][1].end.offset-a[s][1].start.offset===a[u][1].end.offset-a[u][1].start.offset){a[s][1].type="strikethroughSequence",a[u][1].type="strikethroughSequence";let p={type:"strikethrough",start:Object.assign({},a[u][1].start),end:Object.assign({},a[s][1].end)},c={type:"strikethroughText",start:Object.assign({},a[u][1].end),end:Object.assign({},a[s][1].start)},f=[["enter",p,l],["enter",a[u][1],l],["exit",a[u][1],l],["enter",c,l]],m=l.parser.constructs.insideSpan.null;m&&le(f,f.length,0,lt(m,a.slice(u+1,s),l)),le(f,f.length,0,[["exit",c,l],["enter",a[s][1],l],["exit",a[s][1],l],["exit",p,l]]),le(a,u-1,s-u+3,f),s=u+f.length-2;break}}for(s=-1;++s<a.length;)a[s][1].type==="strikethroughSequenceTemporary"&&(a[s][1].type="data");return a}function o(a,l,s){let u=this.previous,p=this.events,c=0;return f;function f(d){return u===126&&p[p.length-1][1].type!=="characterEscape"?s(d):(a.enter("strikethroughSequenceTemporary"),m(d))}function m(d){let y=Ye(u);if(d===126)return c>1?s(d):(a.consume(d),c++,m);if(c<2&&!n)return s(d);let z=a.exit("strikethroughSequenceTemporary"),b=Ye(d);return z._open=!b||b===2&&!!y,z._close=!y||y===2&&!!b,l(d)}}}var dr=class{constructor(){this.map=[];}add(t,n,r){uh(this,t,n,r);}consume(t){if(this.map.sort(function(o,a){return o[0]-a[0]}),this.map.length===0)return;let n=this.map.length,r=[];for(;n>0;)n-=1,r.push(t.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),t.length=this.map[n][0];r.push(t.slice()),t.length=0;let i=r.pop();for(;i;){for(let o of i)t.push(o);i=r.pop();}this.map.length=0;}};function uh(e,t,n,r){let i=0;if(!(n===0&&r.length===0)){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1;}e.map.push([t,n,r]);}}function Su(e,t){let n=false,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]==="enter")i[1].type==="tableContent"&&r.push(e[t+1][1].type==="tableDelimiterMarker"?"left":"none");else if(i[1].type==="tableContent"){if(e[t-1][1].type==="tableDelimiterMarker"){let o=r.length-1;r[o]=r[o]==="left"?"center":"right";}}else if(i[1].type==="tableDelimiterRow")break}else i[0]==="enter"&&i[1].type==="tableDelimiterRow"&&(n=true);t+=1;}return r}function xo(){return {flow:{null:{name:"table",tokenize:ch,resolveAll:ph}}}}function ch(e,t,n){let r=this,i=0,o=0,a;return l;function l(w){let G=r.events.length-1;for(;G>-1;){let V=r.events[G][1].type;if(V==="lineEnding"||V==="linePrefix")G--;else break}let X=G>-1?r.events[G][1].type:null,R=X==="tableHead"||X==="tableRow"?k:s;return R===k&&r.parser.lazy[r.now().line]?n(w):R(w)}function s(w){return e.enter("tableHead"),e.enter("tableRow"),u(w)}function u(w){return w===124||(a=true,o+=1),p(w)}function p(w){return w===null?n(w):T(w)?o>1?(o=0,r.interrupt=true,e.exit("tableRow"),e.enter("lineEnding"),e.consume(w),e.exit("lineEnding"),m):n(w):F(w)?D(e,p,"whitespace")(w):(o+=1,a&&(a=false,i+=1),w===124?(e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),a=true,p):(e.enter("data"),c(w)))}function c(w){return w===null||w===124||Y(w)?(e.exit("data"),p(w)):(e.consume(w),w===92?f:c)}function f(w){return w===92||w===124?(e.consume(w),c):c(w)}function m(w){return r.interrupt=false,r.parser.lazy[r.now().line]?n(w):(e.enter("tableDelimiterRow"),a=false,F(w)?D(e,d,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(w):d(w))}function d(w){return w===45||w===58?z(w):w===124?(a=true,e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),y):L(w)}function y(w){return F(w)?D(e,z,"whitespace")(w):z(w)}function z(w){return w===58?(o+=1,a=true,e.enter("tableDelimiterMarker"),e.consume(w),e.exit("tableDelimiterMarker"),b):w===45?(o+=1,b(w)):w===null||T(w)?M(w):L(w)}function b(w){return w===45?(e.enter("tableDelimiterFiller"),_(w)):L(w)}function _(w){return w===45?(e.consume(w),_):w===58?(a=true,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(w),e.exit("tableDelimiterMarker"),C):(e.exit("tableDelimiterFiller"),C(w))}function C(w){return F(w)?D(e,M,"whitespace")(w):M(w)}function M(w){return w===124?d(w):w===null||T(w)?!a||i!==o?L(w):(e.exit("tableDelimiterRow"),e.exit("tableHead"),t(w)):L(w)}function L(w){return n(w)}function k(w){return e.enter("tableRow"),W(w)}function W(w){return w===124?(e.enter("tableCellDivider"),e.consume(w),e.exit("tableCellDivider"),W):w===null||T(w)?(e.exit("tableRow"),t(w)):F(w)?D(e,W,"whitespace")(w):(e.enter("data"),K(w))}function K(w){return w===null||w===124||Y(w)?(e.exit("data"),W(w)):(e.consume(w),w===92?$:K)}function $(w){return w===92||w===124?(e.consume(w),K):K(w)}}function ph(e,t){let n=-1,r=true,i=0,o=[0,0,0,0],a=[0,0,0,0],l=false,s=0,u,p,c,f=new dr;for(;++n<e.length;){let m=e[n],d=m[1];m[0]==="enter"?d.type==="tableHead"?(l=false,s!==0&&(Cu(f,t,s,u,p),p=void 0,s=0),u={type:"table",start:Object.assign({},d.start),end:Object.assign({},d.end)},f.add(n,0,[["enter",u,t]])):d.type==="tableRow"||d.type==="tableDelimiterRow"?(r=true,c=void 0,o=[0,0,0,0],a=[0,n+1,0,0],l&&(l=false,p={type:"tableBody",start:Object.assign({},d.start),end:Object.assign({},d.end)},f.add(n,0,[["enter",p,t]])),i=d.type==="tableDelimiterRow"?2:p?3:1):i&&(d.type==="data"||d.type==="tableDelimiterMarker"||d.type==="tableDelimiterFiller")?(r=false,a[2]===0&&(o[1]!==0&&(a[0]=a[1],c=hr(f,t,o,i,void 0,c),o=[0,0,0,0]),a[2]=n)):d.type==="tableCellDivider"&&(r?r=false:(o[1]!==0&&(a[0]=a[1],c=hr(f,t,o,i,void 0,c)),o=a,a=[o[1],n,0,0])):d.type==="tableHead"?(l=true,s=n):d.type==="tableRow"||d.type==="tableDelimiterRow"?(s=n,o[1]!==0?(a[0]=a[1],c=hr(f,t,o,i,n,c)):a[1]!==0&&(c=hr(f,t,a,i,n,c)),i=0):i&&(d.type==="data"||d.type==="tableDelimiterMarker"||d.type==="tableDelimiterFiller")&&(a[3]=n);}for(s!==0&&Cu(f,t,s,u,p),f.consume(t.events),n=-1;++n<t.events.length;){let m=t.events[n];m[0]==="enter"&&m[1].type==="table"&&(m[1]._align=Su(t.events,n));}return e}function hr(e,t,n,r,i,o){let a=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",l="tableContent";n[0]!==0&&(o.end=Object.assign({},Bt(t.events,n[0])),e.add(n[0],0,[["exit",o,t]]));let s=Bt(t.events,n[1]);if(o={type:a,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[["enter",o,t]]),n[2]!==0){let u=Bt(t.events,n[2]),p=Bt(t.events,n[3]),c={type:l,start:Object.assign({},u),end:Object.assign({},p)};if(e.add(n[2],0,[["enter",c,t]]),r!==2){let f=t.events[n[2]],m=t.events[n[3]];if(f[1].end=Object.assign({},m[1].end),f[1].type="chunkText",f[1].contentType="text",n[3]>n[2]+1){let d=n[2]+1,y=n[3]-n[2]-1;e.add(d,y,[]);}}e.add(n[3]+1,0,[["exit",c,t]]);}return i!==void 0&&(o.end=Object.assign({},Bt(t.events,i)),e.add(i,0,[["exit",o,t]]),o=void 0),o}function Cu(e,t,n,r,i){let o=[],a=Bt(t.events,n);i&&(i.end=Object.assign({},a),o.push(["exit",i,t])),r.end=Object.assign({},a),o.push(["exit",r,t]),e.add(n+1,0,o);}function Bt(e,t){let n=e[t],r=n[0]==="enter"?"start":"end";return n[1][r]}var fh={name:"tasklistCheck",tokenize:mh};function wo(){return {text:{91:fh}}}function mh(e,t,n){let r=this;return i;function i(s){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(s):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),o)}function o(s){return Y(s)?(e.enter("taskListCheckValueUnchecked"),e.consume(s),e.exit("taskListCheckValueUnchecked"),a):s===88||s===120?(e.enter("taskListCheckValueChecked"),e.consume(s),e.exit("taskListCheckValueChecked"),a):n(s)}function a(s){return s===93?(e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),l):n(s)}function l(s){return T(s)?t(s):F(s)?e.check({tokenize:dh},t,n)(s):n(s)}}function dh(e,t,n){return D(e,r,"whitespace");function r(i){return i===null?n(i):t(i)}}function Eu(e){return jn([go(),yo(),bo(e),xo(),wo()])}var hh={};function gr(e){let t=this,n=e||hh,r=t.data(),i=r.micromarkExtensions||(r.micromarkExtensions=[]),o=r.fromMarkdownExtensions||(r.fromMarkdownExtensions=[]),a=r.toMarkdownExtensions||(r.toMarkdownExtensions=[]);i.push(Eu(n)),o.push(fo()),a.push(mo(n));}var gh="7fd8174-2026-12-30T15:50:55.680Z".split("-")[0],vh="https://chat.converzen.de",Au=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.159 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"})}),Iu=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 18L18 6M6 6l12 12"})}),yh=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"})}),bh=()=>x("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:x("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"})}),Ht=({custom:e,fallback:t,className:n})=>e?x("span",{className:n,dangerouslySetInnerHTML:{__html:e}}):t,xh=({title:e,subtitle:t,onClose:n,onClear:r,darkMode:i,icons:o,authControl:a,accessory:l})=>x("div",{className:`cvz-p-4 cvz-shadow-md cvz-flex cvz-justify-between cvz-items-start ${i?"cvz-bg-gradient-to-b cvz-from-gray-900 cvz-to-gray-800 cvz-text-white":"cvz-bg-gradient-to-b cvz-from-blue-600 cvz-to-blue-500 cvz-text-white"}`,children:[x("div",{className:"cvz-flex cvz-items-center cvz-gap-3",children:[x("div",{className:"cvz-relative",children:[x("div",{className:`cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-border-2 ${i?"cvz-border-gray-800":"cvz-border-blue-600"}`}),x("div",{className:"cvz-absolute cvz-top-0 cvz-left-0 cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-animate-ping cvz-opacity-75"})]}),x("div",{children:[x("h3",{className:"cvz-font-bold cvz-text-lg cvz-leading-tight",children:e}),t&&x("p",{className:`cvz-text-xs cvz-mt-0.5 ${i?"cvz-text-gray-300":"cvz-text-blue-100"}`,children:t})]})]}),x("div",{className:"cvz-flex cvz-gap-2 cvz-items-center",children:[l,a,x("button",{onClick:r,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Clear History",children:x(Ht,{custom:o?.clear,fallback:x(bh,{}),className:"cvz-w-5 cvz-h-5"})}),x("button",{onClick:n,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Close Chat",children:x(Ht,{custom:o?.close,fallback:x(Iu,{}),className:"cvz-w-6 cvz-h-6"})})]})]}),wh=({content:e,enableMarkdown:t,darkMode:n})=>t?x("div",{className:"cvz-markdown-content",children:x(Oi,{remarkPlugins:[gr],components:{p:({children:r})=>x("p",{className:`cvz-mb-2 cvz-last:cvz-mb-0 ${n?"cvz-text-gray-100":""}`,children:r}),h1:({children:r})=>x("h1",{className:`cvz-text-xl cvz-font-bold cvz-mb-2 cvz-mt-4 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h2:({children:r})=>x("h2",{className:`cvz-text-lg cvz-font-bold cvz-mb-2 cvz-mt-3 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h3:({children:r})=>x("h3",{className:`cvz-text-base cvz-font-bold cvz-mb-1 cvz-mt-2 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),ul:({children:r})=>x("ul",{className:`cvz-list-disc cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),ol:({children:r})=>x("ol",{className:`cvz-list-decimal cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),li:({children:r})=>x("li",{className:"cvz-ml-2",children:r}),code:({children:r})=>x("code",{className:`cvz-px-1 cvz-py-0.5 cvz-rounded cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),pre:({children:r})=>x("pre",{className:`cvz-p-2 cvz-rounded cvz-overflow-x-auto cvz-mb-2 cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),blockquote:({children:r})=>x("blockquote",{className:`cvz-border-l-4 cvz-pl-3 cvz-italic cvz-mb-2 ${n?"cvz-border-gray-600 cvz-text-gray-300":"cvz-border-gray-300"}`,children:r}),strong:({children:r})=>x("strong",{className:"cvz-font-bold",children:r}),em:({children:r})=>x("em",{className:"cvz-italic",children:r}),a:({children:r,href:i})=>x("a",{href:i,className:`cvz-underline ${n?"cvz-text-blue-400 cvz-hover:cvz-text-blue-300":"cvz-text-blue-600 cvz-hover:cvz-text-blue-800"}`,target:"_blank",rel:"noopener noreferrer",children:r}),table:({children:r})=>x("div",{className:"cvz-overflow-x-auto cvz-mb-2",children:x("table",{className:`cvz-w-full cvz-text-sm cvz-border-collapse ${n?"cvz-text-gray-100":""}`,children:r})}),thead:({children:r})=>x("thead",{className:`${n?"cvz-bg-gray-700":"cvz-bg-gray-100"}`,children:r}),tbody:({children:r})=>x("tbody",{children:r}),tr:({children:r})=>x("tr",{className:`cvz-border-b ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:r}),th:({children:r})=>x("th",{className:`cvz-px-3 cvz-py-1.5 cvz-text-left cvz-font-semibold cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r}),td:({children:r})=>x("td",{className:`cvz-px-3 cvz-py-1.5 cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r})},children:e})}):Ue("span",null,e),kh="Anzeige",_h=({cards:e,sponsoredLabel:t,darkMode:n})=>x("div",{className:"cvz-mt-2 cvz-flex cvz-flex-col cvz-gap-2","data-cvz-cards":true,children:e.map(r=>{let i=r.sponsored!==false;return x("a",{href:r.url,target:"_blank",rel:i?"sponsored noopener noreferrer":"noopener noreferrer",className:`cvz-flex cvz-gap-3 cvz-items-center cvz-p-2 cvz-rounded-xl cvz-border cvz-no-underline cvz-transition-colors ${n?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-bg-white cvz-border-gray-200 cvz-text-gray-800 hover:cvz-bg-gray-50"}`,children:[r.imageUrl&&x("img",{src:r.imageUrl,alt:"",loading:"lazy",className:"cvz-w-12 cvz-h-12 cvz-rounded-lg cvz-object-cover cvz-flex-shrink-0"}),x("span",{className:"cvz-flex cvz-flex-col cvz-min-w-0 cvz-text-xs",children:[i&&x("span",{className:`cvz-uppercase cvz-tracking-wide cvz-font-semibold ${n?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:t||kh}),x("span",{className:"cvz-font-semibold cvz-text-sm cvz-truncate",children:r.title}),r.description&&x("span",{className:n?"cvz-text-gray-300":"cvz-text-gray-600",children:r.description}),r.merchant&&x("span",{className:n?"cvz-text-gray-400":"cvz-text-gray-500",children:r.merchant})]})]},r.url)})}),zh=({messages:e,isStreaming:t,streamingMessage:n,thinkingMessage:r,activeToolCall:i,isFinalizingRef:o,messagesEndRef:a,enableMarkdown:l,darkMode:s,icons:u,sponsoredLabel:p,interruptedLabel:c})=>{let f=Cn(null),[m,d]=ye(true);return De(()=>{let y=f.current;if(!y)return;let z=()=>{let{scrollTop:b,scrollHeight:_,clientHeight:C}=y,M=_-b-C<100;d(M);};return y.addEventListener("scroll",z),()=>y.removeEventListener("scroll",z)},[]),De(()=>{m&&a.current&&a.current.scrollIntoView({behavior:"smooth"});},[e,n,r,i,m,a]),x("div",{ref:f,className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-4 cvz-space-y-4 ${s?"cvz-bg-gray-900 cvz-scrollbar-dark":"cvz-bg-gray-50 cvz-scrollbar-light"}`,children:[e.length===0&&!n&&x("div",{className:`cvz-flex cvz-flex-col cvz-items-center cvz-justify-center cvz-h-full cvz-space-y-2 ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:[x(Ht,{custom:u?.launcher,fallback:x(Au,{}),className:"cvz-w-6 cvz-h-6"}),x("p",{className:"cvz-text-sm",children:"Start a conversation"})]}),e.map(y=>x("div",{children:[x("div",{className:`cvz-flex ${y.role==="USER"?"cvz-justify-end":"cvz-justify-start"}`,children:x("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-text-sm cvz-shadow-sm ${y.role==="USER"?s?"cvz-bg-blue-500 cvz-text-white cvz-rounded-br-none":"cvz-bg-blue-600 cvz-text-white cvz-rounded-br-none":s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border cvz-border-gray-700 cvz-rounded-bl-none":"cvz-bg-white cvz-text-gray-800 cvz-border cvz-border-gray-100 cvz-rounded-bl-none"}`,children:x(wh,{content:y.content,enableMarkdown:l,darkMode:s})})}),y.role==="ASSISTANT"&&y.interrupted&&x("div",{className:`cvz-mt-1 cvz-ml-1 cvz-text-[11px] cvz-italic ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,"data-cvz-interrupted":true,children:c||"Interrupted"}),y.role==="ASSISTANT"&&y.cards&&y.cards.length>0&&x("div",{className:"cvz-flex cvz-justify-start",children:x("div",{className:"cvz-max-w-[85%] cvz-w-full",children:x(_h,{cards:y.cards,sponsoredLabel:p,darkMode:s})})})]},y.createdAt.toString())),t&&n&&!o.current&&x("div",{className:"cvz-flex cvz-justify-start",children:x("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-text-sm cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border-gray-700":"cvz-bg-white cvz-text-gray-800 cvz-border-gray-100"}`,children:n})}),t&&!n&&x("div",{className:"cvz-flex cvz-justify-start",children:x("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:i?x("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:["Calling ",i,"\u2026"]}):r?x("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:r}):x("div",{className:"cvz-flex cvz-space-x-1",children:[x("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"0ms"}}),x("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"150ms"}}),x("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"300ms"}})]})})}),x("div",{ref:a})]})},Sh=({value:e,onChange:t,onSubmit:n,isLoading:r,placeholder:i,darkMode:o,icons:a,accessory:l})=>x("form",{onSubmit:n,className:`cvz-p-4 cvz-border-t ${o?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:[x("div",{className:"cvz-flex cvz-items-center cvz-gap-2",children:[l,x("div",{className:"cvz-relative cvz-flex cvz-items-center cvz-flex-1",children:[x("input",{type:"text",value:e,onChange:s=>t(s.target.value),placeholder:i,className:`cvz-w-full cvz-border cvz-text-sm cvz-rounded-full cvz-pl-4 cvz-pr-12 cvz-py-3 cvz-focus:cvz-outline-none cvz-focus:cvz-ring-1 cvz-transition-all ${o?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100 cvz-placeholder-gray-400 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500":"cvz-bg-gray-50 cvz-border-gray-200 cvz-text-gray-900 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500"}`}),x("button",{type:"submit",disabled:!e.trim()||r,className:`cvz-absolute cvz-right-2 cvz-p-2 cvz-text-white cvz-rounded-full cvz-disabled:cvz-opacity-50 cvz-transition-colors cvz-shadow-sm ${o?"cvz-bg-blue-500 cvz-hover:cvz-bg-blue-600 cvz-disabled:cvz-hover:cvz-bg-blue-500":"cvz-bg-blue-600 cvz-hover:cvz-bg-blue-700 cvz-disabled:cvz-hover:cvz-bg-blue-600"}`,children:x(Ht,{custom:a?.send,fallback:x(yh,{}),className:"cvz-w-5 cvz-h-5"})})]})]}),x("div",{className:"cvz-text-center cvz-mt-2",children:x("p",{className:`cvz-text-[10px] ${o?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:["Powered by ConverZen",x("span",{className:o?"cvz-text-gray-600":"cvz-text-gray-300",children:[" \xB7 ",gh]})]})})]}),Tu=({config:e,core:t,headerAccessory:n,inputAccessory:r,inputNotice:i,footer:o})=>{let[a,l]=ye(""),[s,u]=ye(false),p=Ra(e.endUserLabels),c=Cn(null),f=async M=>{if(M?.preventDefault(),!a.trim()||t.isStreaming)return;let L=a;l(""),await t.sendMessage(L);},m=async()=>{window.confirm("Are you sure you want to clear your chat history?")&&await t.clearHistory();},d=Oa(e.style),y=Fa(e.style),z=Ua(e.style),b=Ba(e.style,t.isOpen),_=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="bottom-left")||typeof e.style.position=="object"&&e.style.position.bottom,C=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="top-right")||typeof e.style.position=="object"&&e.style.position.right;return x("div",{className:"cvz-fixed cvz-z-[9999] cvz-font-sans",style:d,children:[x("div",{className:`
          cvz-absolute cvz-rounded-2xl cvz-shadow-2xl cvz-flex cvz-flex-col cvz-overflow-hidden
          cvz-transition-all cvz-duration-300
          ${e.darkMode?"cvz-bg-gray-800":"cvz-bg-white"}
          ${_?"cvz-bottom-20":"cvz-top-20"}
          ${C?"cvz-right-0":"cvz-left-0"}
          ${_&&C?"cvz-origin-bottom-right":_&&!C?"cvz-origin-bottom-left":!_&&C?"cvz-origin-top-right":"cvz-origin-top-left"}
          ${t.isOpen?"cvz-opacity-100 cvz-scale-100 cvz-translate-y-0":"cvz-opacity-0 cvz-scale-95 cvz-translate-y-4 cvz-pointer-events-none"}
        `,style:{...y,borderColor:z,borderWidth:"1px",borderStyle:"solid"},children:[x(xh,{title:e.headerMsg||"Support Chat",subtitle:e.subheaderMsg||"We typically reply in a few minutes",onClose:()=>t.close(),onClear:m,darkMode:e.darkMode,icons:e.icons,accessory:n,authControl:e.endUserLicensing?x("button",{onClick:()=>u(true),className:`cvz-text-xs cvz-font-medium cvz-px-2 cvz-py-1 cvz-rounded-md cvz-transition-colors cvz-whitespace-nowrap ${e.darkMode?"cvz-text-gray-200 hover:cvz-bg-gray-700/50":"cvz-text-white hover:cvz-bg-blue-600/50"}`,title:t.endUserAuth?Oe(p.signedInAs,{email:t.endUserAuth.email}):p.signIn,children:t.endUserAuth?p.account:p.signIn}):void 0}),x("div",{ref:M=>t.setCaptchaContainer(M),className:`cvz-flex cvz-justify-center cvz-overflow-hidden cvz-transition-all cvz-duration-200 ${t.captchaPending?"cvz-max-h-32 cvz-py-2":"cvz-max-h-0 cvz-py-0"}`}),x(zh,{messages:t.messages,isStreaming:t.isStreaming,streamingMessage:t.streamingMessage,thinkingMessage:t.thinkingMessage,activeToolCall:t.activeToolCall,isFinalizingRef:t.isFinalizingRef,messagesEndRef:c,enableMarkdown:e.enableMarkdown,darkMode:e.darkMode,icons:e.icons,sponsoredLabel:e.sponsoredLabel,interruptedLabel:e.voiceInterruptedLabel}),t.showAuthNudge&&x("div",{className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-justify-between cvz-gap-2 ${e.darkMode?"cvz-bg-amber-900/40 cvz-text-amber-200":"cvz-bg-amber-50 cvz-text-amber-800"}`,children:[x("span",{children:Te(t.endUserAuth)?p.balanceUsedUp:p.limitReached}),x("button",{onClick:()=>u(true),className:"cvz-underline cvz-font-medium cvz-shrink-0",children:Te(t.endUserAuth)?p.account:p.signIn})]}),i,x(Sh,{value:a,onChange:l,onSubmit:f,isLoading:t.isLoading||t.isStreaming,placeholder:e.promptPlaceholder||"Type a message...",darkMode:e.darkMode,icons:e.icons,accessory:r}),o,e.endUserLicensing&&x(Da,{open:s,onClose:()=>u(false),darkMode:e.darkMode,baseUrl:e.chatUrl||vh,labels:p,locale:e.locale,endUserAuth:t.endUserAuth,login:t.loginEndUser,onSignOut:t.signOutEndUser,openAccountPage:e.endUserLicensing==="page"?t.openAccountPage:void 0,onHasTokens:t.dismissAuthNudge,savePendingCheckout:M=>Pn(e).savePendingCheckout(M),initialEmail:Ln()??void 0})]}),x("button",{onClick:()=>t.isOpen?t.close():t.open(),className:`
          cvz-flex cvz-items-center cvz-justify-center
          cvz-w-14 cvz-h-14 cvz-rounded-full cvz-shadow-lg cvz-transition-all cvz-duration-300
          ${t.isOpen?"cvz-rotate-90":"cvz-hover:cvz-scale-105"}
        `,style:{backgroundColor:b.backgroundColor},onMouseEnter:M=>{!t.isOpen&&e.style?.buttonColor?.hover&&(M.currentTarget.style.backgroundColor=e.style.buttonColor.hover);},onMouseLeave:M=>{t.isOpen||(M.currentTarget.style.backgroundColor=b.backgroundColor);},children:x("div",{className:"cvz-text-white",children:t.isOpen?x(Ht,{custom:e.icons?.close,fallback:x(Iu,{}),className:"cvz-w-6 cvz-h-6"}):x(Ht,{custom:e.icons?.launcher,fallback:x(Au,{}),className:"cvz-w-6 cvz-h-6"})})})]})};var Ch=({config:e})=>{let t=Ma(e);return x(Tu,{config:e,core:t})},Pu=Ch;var Lu=`*, ::before, ::after {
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
`;if(H){H.debounceRendering;H.debounceRendering=t=>{requestAnimationFrame(t);};}function Mu(e,t,n="cvz-widget-host"){let r=document.createElement("div");r.id=n,document.body.appendChild(r);let i=r.attachShadow({mode:"open"}),o=document.createElement("style");o.textContent=Lu,i.appendChild(o);let a=document.createElement("div");return a.id="cvz-root",i.appendChild(a),Kt(Ue(t,{config:e}),a),{hostElement:r,root:a}}var ko=class{hostElement=null;root=null;buildId="7fd8174-2026-12-30T15:50:55.680Z";init(t){if(this.hostElement){console.warn("cvzWidget is already initialized.");return}console.log("init: Initializing cvzWidget...",this.buildId),{hostElement:this.hostElement,root:this.root}=Mu(t,Pu);}addCards(t){let n=La();if(!n){console.warn("addCards: cvzWidget is not initialized.");return}n.addCards(t);}hide(){if(!this.hostElement){console.warn("hide: cvzWidget is not initialized.");return}this.root&&(Kt(null,this.root),this.root=null),this.hostElement&&(this.hostElement.remove(),this.hostElement=null);}},Ru=new ko;typeof window<"u"&&(window.cvzWidget=Ru);var IS=Ru;exports.default=IS;exports.mountApp=Mu;Object.defineProperty(exports,'__esModule',{value:true});return exports;})({});