(function(exports){'use strict';var Pu=Object.create;var pr=Object.defineProperty;var Lu=Object.getOwnPropertyDescriptor;var Mu=Object.getOwnPropertyNames;var Ru=Object.getPrototypeOf,Nu=Object.prototype.hasOwnProperty;var $t=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},go=(e,t)=>{for(var n in t)pr(e,n,{get:t[n],enumerable:true});},Du=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Mu(t))!Nu.call(e,i)&&i!==n&&pr(e,i,{get:()=>t[i],enumerable:!(r=Lu(t,i))||r.enumerable});return e};var yo=(e,t,n)=>(n=e!=null?Pu(Ru(e)):{},Du(pr(n,"default",{value:e,enumerable:true}),e));var Ga=$t((dy,Xa)=>{"use strict";var $a=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,Uc=/\n/g,Bc=/^\s*/,jc=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,Hc=/^:\s*/,Vc=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,Wc=/^[;\s]*/,$c=/^\s+|\s+$/g,qc=`
`,qa="/",Ya="*",st="",Yc="comment",Kc="declaration";function Xc(e,t){if(typeof e!="string")throw new TypeError("First argument must be a string");if(!e)return [];t=t||{};var n=1,r=1;function i(d){var y=d.match(Uc);y&&(n+=y.length);var w=d.lastIndexOf(qc);r=~w?d.length-w:r+d.length;}function a(){var d={line:n,column:r};return function(y){return y.position=new o(d),u(),y}}function o(d){this.start=d,this.end={line:n,column:r},this.source=t.source;}o.prototype.content=e;function l(d){var y=new Error(t.source+":"+n+":"+r+": "+d);if(y.reason=d,y.filename=t.source,y.line=n,y.column=r,y.source=e,!t.silent)throw y}function s(d){var y=d.exec(e);if(y){var w=y[0];return i(w),e=e.slice(w.length),y}}function u(){s(Bc);}function c(d){var y;for(d=d||[];y=p();)y!==!1&&d.push(y);return d}function p(){var d=a();if(!(qa!=e.charAt(0)||Ya!=e.charAt(1))){for(var y=2;st!=e.charAt(y)&&(Ya!=e.charAt(y)||qa!=e.charAt(y+1));)++y;if(y+=2,st===e.charAt(y-1))return l("End of comment missing");var w=e.slice(2,y-2);return r+=2,i(w),e=e.slice(y),r+=2,d({type:Yc,comment:w})}}function f(){var d=a(),y=s(jc);if(y){if(p(),!s(Hc))return l("property missing ':'");var w=s(Vc),v=d({type:Kc,property:Ka(y[0].replace($a,st)),value:w?Ka(w[0].replace($a,st)):st});return s(Wc),v}}function m(){var d=[];c(d);for(var y;y=f();)y!==!1&&(d.push(y),c(d));return d}return u(),m()}function Ka(e){return e?e.replace($c,st):st}Xa.exports=Xc;});var Ja=$t(Zt=>{"use strict";var Gc=Zt&&Zt.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(Zt,"__esModule",{value:!0});Zt.default=Qc;var Jc=Gc(Ga());function Qc(e,t){let n=null;if(!e||typeof e!="string")return n;let r=(0,Jc.default)(e),i=typeof t=="function";return r.forEach(a=>{if(a.type!=="declaration")return;let{property:o,value:l}=a;i?t(o,l,a):l&&(n=n||{},n[o]=l);}),n}});var Za=$t(Rn=>{"use strict";Object.defineProperty(Rn,"__esModule",{value:!0});Rn.camelCase=void 0;var Zc=/^--[a-zA-Z0-9_-]+$/,ep=/-([a-z])/g,tp=/^[^-]+$/,np=/^-(webkit|moz|ms|o|khtml)-/,rp=/^-(ms)-/,ip=function(e){return !e||tp.test(e)||Zc.test(e)},op=function(e,t){return t.toUpperCase()},Qa=function(e,t){return "".concat(t,"-")},ap=function(e,t){return t===void 0&&(t={}),ip(e)?e:(e=e.toLowerCase(),t.reactCompat?e=e.replace(rp,Qa):e=e.replace(np,Qa),e.replace(ep,op))};Rn.camelCase=ap;});var tl=$t((qr,el)=>{"use strict";var lp=qr&&qr.__importDefault||function(e){return e&&e.__esModule?e:{default:e}},sp=lp(Ja()),up=Za();function $r(e,t){var n={};return !e||typeof e!="string"||(0,sp.default)(e,function(r,i){r&&i&&(n[(0,up.camelCase)(r,t)]=i);}),n}$r.default=$r;el.exports=$r;});var Cs=$t((Wk,Ss)=>{"use strict";var ir=Object.prototype.hasOwnProperty,zs=Object.prototype.toString,vs=Object.defineProperty,bs=Object.getOwnPropertyDescriptor,xs=function(t){return typeof Array.isArray=="function"?Array.isArray(t):zs.call(t)==="[object Array]"},ws=function(t){if(!t||zs.call(t)!=="[object Object]")return !1;var n=ir.call(t,"constructor"),r=t.constructor&&t.constructor.prototype&&ir.call(t.constructor.prototype,"isPrototypeOf");if(t.constructor&&!n&&!r)return !1;var i;for(i in t);return typeof i>"u"||ir.call(t,i)},ks=function(t,n){vs&&n.name==="__proto__"?vs(t,n.name,{enumerable:!0,configurable:!0,value:n.newValue,writable:!0}):t[n.name]=n.newValue;},_s=function(t,n){if(n==="__proto__")if(ir.call(t,n)){if(bs)return bs(t,n).value}else return;return t[n]};Ss.exports=function e(){var t,n,r,i,a,o,l=arguments[0],s=1,u=arguments.length,c=!1;for(typeof l=="boolean"&&(c=l,l=arguments[1]||{},s=2),(l==null||typeof l!="object"&&typeof l!="function")&&(l={});s<u;++s)if(t=arguments[s],t!=null)for(n in t)r=_s(l,n),i=_s(t,n),l!==i&&(c&&i&&(ws(i)||(a=xs(i)))?(a?(a=!1,o=r&&xs(r)?r:[]):o=r&&ws(r)?r:{},ks(l,{name:n,newValue:e(c,o,i)})):typeof i<"u"&&ks(l,{name:n,newValue:i}));return l};});var bn,j,ko,Ye,vo,_o,zo,fr,dn,qt,So,hr,mr,dr,gn={},yn=[],Uu=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Yt=Array.isArray;function He(e,t){for(var n in t)e[n]=t[n];return e}function gr(e){e&&e.parentNode&&e.parentNode.removeChild(e);}function Me(e,t,n){var r,i,a,o={};for(a in t)a=="key"?r=t[a]:a=="ref"?i=t[a]:o[a]=t[a];if(arguments.length>2&&(o.children=arguments.length>3?bn.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)o[a]===void 0&&(o[a]=e.defaultProps[a]);return hn(e,o,r,i,null)}function hn(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++ko,__i:-1,__u:0};return i==null&&j.vnode!=null&&j.vnode(a),a}function ze(e){return e.children}function Ie(e,t){this.props=e,this.context=t;}function rt(e,t){if(t==null)return e.__?rt(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?rt(e):null}function Bu(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],i=[],a=He({},t);a.__v=t.__v+1,j.vnode&&j.vnode(a),yr(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??rt(t),!!(32&t.__u),i),a.__v=t.__v,a.__.__k[a.__i]=a,To(r,a,i),t.__e=t.__=null,a.__e!=n&&Co(a);}}function Co(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Co(e)}function bo(e){(!e.__d&&(e.__d=true)&&Ye.push(e)&&!vn.__r++||vo!=j.debounceRendering)&&((vo=j.debounceRendering)||_o)(vn);}function vn(){try{for(var e,t=1;Ye.length;)Ye.length>t&&Ye.sort(zo),e=Ye.shift(),t=Ye.length,Bu(e);}finally{Ye.length=vn.__r=0;}}function Eo(e,t,n,r,i,a,o,l,s,u,c){var p,f,m,d,y,w,v=r&&r.__k||yn,z=t.length;for(s=ju(n,t,v,s,z),p=0;p<z;p++)(m=n.__k[p])!=null&&(f=m.__i!=-1&&v[m.__i]||gn,m.__i=p,w=yr(e,m,f,i,a,o,l,s,u,c),d=m.__e,m.ref&&f.ref!=m.ref&&(f.ref&&vr(f.ref,null,m),c.push(m.ref,m.__c||d,m)),y==null&&d!=null&&(y=d),4&m.__u?(s=Ao(m,s,e),f.__e&&(f.__e=null)):typeof m.type=="function"&&w!==void 0?s=w:d&&(s=d.nextSibling),m.__u&=-7);return n.__e=y,s}function ju(e,t,n,r,i){var a,o,l,s,u,c=n.length,p=c,f=0;for(e.__k=new Array(i),a=0;a<i;a++)(o=t[a])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o=="string"||typeof o=="number"||typeof o=="bigint"||o.constructor==String?o=e.__k[a]=hn(null,o,null,null,null):Yt(o)?o=e.__k[a]=hn(ze,{children:o},null,null,null):o.constructor===void 0&&o.__b>0?o=e.__k[a]=hn(o.type,o.props,o.key,o.ref?o.ref:null,o.__v):e.__k[a]=o,s=a+f,o.__=e,o.__b=e.__b+1,l=null,(u=o.__i=Hu(o,n,s,p))!=-1&&(p--,(l=n[u])&&(l.__u|=2)),l==null||l.__v==null?(u==-1&&(i>c?f--:i<c&&f++),typeof o.type!="function"&&(o.__u|=4)):u!=s&&(u==s-1?f--:u==s+1?f++:(u>s?f--:f++,o.__u|=4))):e.__k[a]=null;if(p)for(a=0;a<c;a++)(l=n[a])!=null&&(2&l.__u)==0&&(l.__e==r&&(r=rt(l)),Lo(l,l));return r}function Ao(e,t,n){var r,i;if(typeof e.type=="function"){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=Ao(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=rt(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Kt(e,t){return t=t||[],e==null||typeof e=="boolean"||(Yt(e)?e.some(function(n){Kt(n,t);}):t.push(e)),t}function Hu(e,t,n,r){var i,a,o,l=e.key,s=e.type,u=t[n],c=u!=null&&(2&u.__u)==0;if(u===null&&l==null||c&&l==u.key&&s==u.type)return n;if(r>(c?1:0)){for(i=n-1,a=n+1;i>=0||a<t.length;)if((u=t[o=i>=0?i--:a++])!=null&&(2&u.__u)==0&&l==u.key&&s==u.type)return o}return  -1}function xo(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Uu.test(t)?n:n+"px";}function mn(e,t,n,r,i){var a,o;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else {if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||xo(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||xo(e.style,t,n[t]);}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(So,"$1")),o=t.toLowerCase(),t=o in e||t=="onFocusOut"||t=="onFocusIn"?o.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?r?n[qt]=r[qt]:(n[qt]=hr,e.addEventListener(t,a?dr:mr,a)):e.removeEventListener(t,a?dr:mr,a);else {if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===false&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n));}}function wo(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[dn]==null)t[dn]=hr++;else if(t[dn]<n[qt])return;return n(j.event?j.event(t):t)}}}function yr(e,t,n,r,i,a,o,l,s,u){var c,p,f,m,d,y,w,v,z,S,M,P,k,$,Y,q,x=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(s=!!(32&n.__u),a=[l=t.__e=n.__e]),(c=j.__b)&&c(t);e:if(typeof x=="function"){p=o.length;try{if(z=t.props,S=x.prototype&&x.prototype.render,M=(c=x.contextType)&&r[c.__c],P=c?M?M.props.value:c.__:r,n.__c?v=(f=t.__c=n.__c).__=f.__E:(S?t.__c=f=new x(z,P):(t.__c=f=new Ie(z,P),f.constructor=x,f.render=Wu),M&&M.sub(f),f.state||(f.state={}),f.__n=r,m=f.__d=!0,f.__h=[],f._sb=[]),S&&f.__s==null&&(f.__s=f.state),S&&x.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=He({},f.__s)),He(f.__s,x.getDerivedStateFromProps(z,f.__s))),d=f.props,y=f.state,f.__v=t,m)S&&x.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),S&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else {if(S&&x.getDerivedStateFromProps==null&&z!==d&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(z,P),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(z,f.__s,P)===!1){t.__v!=n.__v&&(f.props=z,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(Q){Q&&(Q.__=t);}),yn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&o.push(f),l=rt(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(z,f.__s,P),S&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(d,y,w);});}if(f.context=P,f.props=z,f.__P=e,f.__e=!1,k=j.__r,$=0,S)f.state=f.__s,f.__d=!1,k&&k(t),c=f.render(f.props,f.state,f.context),yn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,k&&k(t),c=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++$<25);f.state=f.__s,f.getChildContext!=null&&(r=He(He({},r),f.getChildContext())),S&&!m&&f.getSnapshotBeforeUpdate!=null&&(w=f.getSnapshotBeforeUpdate(d,y)),Y=c!=null&&c.type===ze&&c.key==null?Po(c.props.children):c,l=Eo(e,Yt(Y)?Y:[Y],t,n,r,i,a,o,l,s,u),f.base=t.__e,t.__u&=-161,f.__h.length&&o.push(f),v&&(f.__E=f.__=null);}catch(Q){if(o.length=p,t.__v=null,s||a!=null){if(Q.then){for(t.__u|=s?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;a!=null&&(a[a.indexOf(l)]=null),t.__e=l;}else if(a!=null)for(q=a.length;q--;)gr(a[q]);}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),Q.then||Io(t),j.__e(Q,t,n);}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=Vu(n.__e,t,n,r,i,a,o,s,u);return (c=j.diffed)&&c(t),128&t.__u?void 0:l}function Io(e){e&&(e.__c&&(e.__c.__e=true),e.__k&&e.__k.some(Io));}function To(e,t,n){for(var r=0;r<n.length;r++)vr(n[r],n[++r],n[++r]);j.__c&&j.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(a){a.call(i);});}catch(a){j.__e(a,i.__v);}});}function Po(e){return typeof e!="object"||e==null||e.__b>0?e:Yt(e)?e.map(Po):e.constructor!==void 0?null:He({},e)}function Vu(e,t,n,r,i,a,o,l,s){var u,c,p,f,m,d,y,w=n.props||gn,v=t.props,z=t.type;if(z=="svg"?i="http://www.w3.org/2000/svg":z=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),a!=null){for(u=0;u<a.length;u++)if((m=a[u])&&"setAttribute"in m==!!z&&(z?m.localName==z:m.nodeType==3)){e=m,a[u]=null;break}}if(e==null){if(z==null)return document.createTextNode(v);e=document.createElementNS(i,z,v.is&&v),l&&(j.__m&&j.__m(t,a),l=false),a=null;}if(z==null)w===v||l&&e.data==v||(e.data=v);else {if(a=z=="textarea"&&v.defaultValue!=null?null:a&&bn.call(e.childNodes),!l&&a!=null)for(w={},u=0;u<e.attributes.length;u++)w[(m=e.attributes[u]).name]=m.value;for(u in w)m=w[u],u=="dangerouslySetInnerHTML"?p=m:u=="children"||u in v||u=="value"&&"defaultValue"in v||u=="checked"&&"defaultChecked"in v||mn(e,u,null,m,i);for(u in v)m=v[u],u=="children"?f=m:u=="dangerouslySetInnerHTML"?c=m:u=="value"?d=m:u=="checked"?y=m:l&&typeof m!="function"||w[u]===m||mn(e,u,m,w[u],i);if(c)l||p&&(c.__html==p.__html||c.__html==e.innerHTML)||(e.innerHTML=c.__html),t.__k=[];else if(p&&(e.innerHTML=""),Eo(t.type=="template"?e.content:e,Yt(f)?f:[f],t,n,r,z=="foreignObject"?"http://www.w3.org/1999/xhtml":i,a,o,a?a[0]:n.__k&&rt(n,0),l,s),a!=null)for(u=a.length;u--;)gr(a[u]);l&&z!="textarea"||(u="value",z=="progress"&&d==null?e.removeAttribute("value"):d!=null&&(d!==e[u]||z=="progress"&&!d||z=="option"&&d!=w[u])&&mn(e,u,d,w[u],i),u="checked",y!=null&&y!=e[u]&&mn(e,u,y,w[u],i));}return e}function vr(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t));}else e.current=t;}catch(i){j.__e(i,n);}}function Lo(e,t,n){var r,i;if(j.unmount&&j.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||vr(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount();}catch(a){j.__e(a,t);}r.base=r.__P=r.__n=null;}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&Lo(r[i],t,n||typeof e.type!="function");n||gr(e.__e),e.__c=e.__=e.__e=void 0;}function Wu(e,t,n){return this.constructor(e,n)}function Xt(e,t,n){var r,i,a,o;t==document&&(t=document.documentElement),j.__&&j.__(e,t),i=(r="undefined"=="function")?null:t.__k,a=[],o=[],yr(t,e=(t).__k=Me(ze,null,[e]),i||gn,gn,t.namespaceURI,i?null:t.firstChild?bn.call(t.childNodes):null,a,i?i.__e:t.firstChild,r,o),To(a,e,o),e.props.children=null;}bn=yn.slice,j={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&!i.__)try{if((a=i.constructor)&&a.getDerivedStateFromError!=null&&(i.setState(a.getDerivedStateFromError(e)),o=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),o=i.__d),o)return i.__E=i}catch(l){e=l;}throw e}},ko=0,Ie.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=He({},this.state),typeof e=="function"&&(e=e(He({},n),this.props)),e&&He(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),bo(this));},Ie.prototype.forceUpdate=function(e){this.__v&&(this.__e=true,e&&this.__h.push(e),bo(this));},Ie.prototype.render=ze,Ye=[],_o=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,zo=function(e,t){return e.__v.__b-t.__v.__b},vn.__r=0,fr=Math.random().toString(8),dn="__d"+fr,qt="__a"+fr,So=/(PointerCapture)$|Capture$/i,hr=0,mr=wo(false),dr=wo(true);var _t,ne,br,Mo,wn=0,jo=[],ae=j,Ro=ae.__b,No=ae.__r,Do=ae.diffed,Fo=ae.__c,Oo=ae.unmount,Uo=ae.__;function kn(e,t){ae.__h&&ae.__h(ne,e,wn||t),wn=0;var n=ne.__H||(ne.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function ge(e){return wn=1,Ho(Wo,e)}function Ho(e,t,n){var r=kn(_t++,2);if(r.t=e,!r.__c&&(r.__=[Wo(void 0,t),function(l){var s=r.__N?r.__N[0]:r.__[0],u=r.t(s,l);s!==u&&(r.__N=[u,r.__[1]],r.__c.setState({}));}],r.__c=ne,!ne.__f)){var i=function(l,s,u){if(!r.__c.__H)return  true;var c=false,p=r.__c.props!==l;if(r.__c.__H.__.some(function(m){if(m.__N){c=true;var d=m.__[0];m.__=m.__N,m.__N=void 0,d!==m.__[0]&&(p=true);}}),a){var f=a.call(this,l,s,u);return c?f||p:f}return !c||p};ne.__f=true;var a=ne.shouldComponentUpdate,o=ne.componentWillUpdate;ne.componentWillUpdate=function(l,s,u){if(this.__e){var c=a;a=void 0,i(l,s,u),a=c;}o&&o.call(this,l,s,u);},ne.shouldComponentUpdate=i;}return r.__N||r.__}function Te(e,t){var n=kn(_t++,3);!ae.__s&&wr(n.__H,t)&&(n.__=e,n.u=t,ne.__H.__h.push(n));}function Vo(e,t){var n=kn(_t++,4);!ae.__s&&wr(n.__H,t)&&(n.__=e,n.u=t,ne.__h.push(n));}function _n(e){return wn=5,zn(function(){return {current:e}},[])}function zn(e,t){var n=kn(_t++,7);return wr(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function $u(){for(var e;e=jo.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(xn),t.__h.some(xr),t.__h=[];}catch(n){t.__h=[],ae.__e(n,e.__v);}}}ae.__b=function(e){ne=null,Ro&&Ro(e);},ae.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Uo&&Uo(e,t);},ae.__r=function(e){No&&No(e),_t=0;var t=(ne=e.__c).__H;t&&(br===ne?(t.__h=[],ne.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})):(t.__h.some(xn),t.__h.some(xr),t.__h=[],_t=0)),br=ne;},ae.diffed=function(e){Do&&Do(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(jo.push(t)!==1&&Mo===ae.requestAnimationFrame||((Mo=ae.requestAnimationFrame)||qu)($u)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0);})),br=ne=null;},ae.__c=function(e,t){t.some(function(n){try{n.__h.some(xn),n.__h=n.__h.filter(function(r){return !r.__||xr(r)});}catch(r){t.some(function(i){i.__h&&(i.__h=[]);}),t=[],ae.__e(r,n.__v);}}),Fo&&Fo(e,t);},ae.unmount=function(e){Oo&&Oo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{xn(r);}catch(i){t=i;}}),n.__H=void 0,t&&ae.__e(t,n.__v));};var Bo=typeof requestAnimationFrame=="function";function qu(e){var t,n=function(){clearTimeout(r),Bo&&cancelAnimationFrame(t),setTimeout(e);},r=setTimeout(n,35);Bo&&(t=requestAnimationFrame(n));}function xn(e){var t=ne,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),ne=t;}function xr(e){var t=ne;e.__c=e.__(),ne=t;}function wr(e,t){return !e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Wo(e,t){return typeof t=="function"?t(e):t}function Xu(e,t){for(var n in t)e[n]=t[n];return e}function $o(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return  true;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return  true;return  false}function ea(e,t){var n=t(),r=ge({t:{__:n,u:t}}),i=r[0].t,a=r[1];return Vo(function(){i.__=n,i.u=t,kr(i)&&a({t:i});},[e,n,t]),Te(function(){return kr(i)&&a({t:i}),e(function(){kr(i)&&a({t:i});})},[e]),n}function kr(e){try{return !((t=e.__)===(n=e.u())&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return  true}var t,n;}function qo(e,t){this.props=e,this.context=t;}(qo.prototype=new Ie).isPureReactComponent=true,qo.prototype.shouldComponentUpdate=function(e,t){return $o(this.props,e)||$o(this.state,t)};var Yo=j.__b;j.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Yo&&Yo(e);};var Gu=j.__e;j.__e=function(e,t,n,r){if(e.then){for(var i,a=t;a=a.__;)if((i=a.__c)&&i.__c)return t.__e==null&&(t.__e=n.__e,t.__k=n.__k||[]),i.__c(e,t)}Gu(e,t,n,r);};var Ko=j.unmount;function ta(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c();}),e.__c.__H=null),(e=Xu({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=true,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return ta(r,t,n)})),e}function na(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return na(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=true,e.__c.__P=n)),e}function _r(){this.__u=0,this.o=null,this.__b=null;}function ra(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function Sn(){this.i=null,this.l=null;}j.unmount=function(e){var t=e.__c;t&&(t.__z=true),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),Ko&&Ko(e);},(_r.prototype=new Ie).__c=function(e,t){var n=t.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var i=ra(r.__v),a=false,o=function(){a||r.__z||(a=true,n.__R=null,i?i(s):s());};n.__R=o;var l=n.__P;n.__P=null;var s=function(){if(!--r.__u){if(r.state.__a){var u=r.state.__a;r.__v.__k[0]=na(u,u.__c.__P,u.__c.__O);}var c;for(r.setState({__a:r.__b=null});c=r.o.pop();)c.__P=l,c.forceUpdate();}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(o,o);},_r.prototype.componentWillUnmount=function(){this.o=[];},_r.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=ta(this.__b,n,r.__O=r.__P);}this.__b=null;}var i=t.__a&&Me(ze,null,e.fallback);return i&&(i.__u&=-33),[Me(ze,null,t.__a?null:e.children),i]};var Xo=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2];}};(Sn.prototype=new Ie).__a=function(e){var t=this,n=ra(t.__v),r=t.l.get(e);return r[0]++,function(i){var a=function(){t.props.revealOrder?(r.push(i),Xo(t,e,r)):i();};n?n(a):a();}},Sn.prototype.render=function(e){this.i=null,this.l=new Map;var t=Kt(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},Sn.prototype.componentDidUpdate=Sn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){Xo(e,n,t);});};var Ju=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Qu=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Zu=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,ec=/[A-Z0-9]/g,tc=typeof document<"u",nc=function(e){return (typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};Ie.prototype.isReactComponent=true,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Ie.prototype,e,{configurable:true,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:true,writable:true,value:t});}});});var Go=j.event;j.event=function(e){return Go&&(e=Go(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var rc={configurable:true,get:function(){return this.class}},Jo=j.vnode;j.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,i={},a=r.indexOf("-")==-1;for(var o in n){var l=n[o];if(!(o==="value"&&"defaultValue"in n&&l==null||tc&&o==="children"&&r==="noscript"||o==="class"||o==="className")){var s=o.toLowerCase();o==="defaultValue"&&"value"in n&&n.value==null?o="value":o==="download"&&l===true?l="":s==="translate"&&l==="no"?l=false:s[0]==="o"&&s[1]==="n"?s==="ondoubleclick"?o="ondblclick":s!=="onchange"||r!=="input"&&r!=="textarea"||nc(n.type)?s==="onfocus"?o="onfocusin":s==="onblur"?o="onfocusout":Zu.test(o)&&(o=s):s=o="oninput":a&&Qu.test(o)?o=o.replace(ec,"-$&").toLowerCase():l===null&&(l=void 0),s==="oninput"&&i[o=s]&&(o="oninputCapture"),i[o]=l;}}r=="select"&&(i.multiple&&Array.isArray(i.value)&&(i.value=Kt(n.children).forEach(function(u){u.props.selected=i.value.indexOf(u.props.value)!=-1;})),i.defaultValue!=null&&(i.value=Kt(n.children).forEach(function(u){u.props.selected=i.multiple?i.defaultValue.indexOf(u.props.value)!=-1:i.defaultValue==u.props.value;}))),n.class&&!n.className?(i.class=n.class,Object.defineProperty(i,"className",rc)):n.className&&(i.class=i.className=n.className),t.props=i;})(e),e.$$typeof=Ju,Jo&&Jo(e);};var Qo=j.__r;j.__r=function(e){Qo&&Qo(e),e.__c;};var Zo=j.diffed;j.diffed=function(e){Zo&&Zo(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value);};async function*ic(e){let t=new TextDecoder,n="",r=0;try{for(;;){let{done:i,value:a}=await e.read();if(i){if(n.trim()){let l=oc(n);for(let s of l)r+=1,yield s;}break}n+=t.decode(a,{stream:!0});let o=n.split(`
`);n=o.pop()||"";for(let l of o)if(l.startsWith("data: ")){let s=l.slice(6).trim();if(s)try{let u=JSON.parse(s);r+=1,yield u;}catch(u){console.error("Failed to parse SSE data:",s,u);}}}}finally{e.releaseLock(),console.log(`parseSSEStream: yielded ${r} events`);}}function oc(e){let t=[],n=e.split(`
`);for(let r of n)if(r.startsWith("data: ")){let i=r.slice(6).trim();if(i)try{t.push(JSON.parse(i));}catch(a){console.error("Failed to parse SSE data:",i,a);}}return t}async function*oa(e){let{baseUrl:t,message:n,sessionId:r,persona:i,authToken:a,authType:o,maxTokens:l,clientId:s,extraContext:u,abortSignal:c}=e,p={"Content-Type":"application/json",Accept:"text/event-stream"};s&&(p["X-Client-Id"]=s),o==="apiKey"?p["X-API-Key"]=a:p.Authorization=`Bearer ${a}`;let f={message:n};!r&&o==="apiKey"&&i&&(f.persona=typeof i=="string"?{alias:i}:i),r&&(f.session=r),l&&(f.max_tokens=l),u&&Object.assign(f,u);let m;r?m="/api/chat/continuation/stream":m="/api/chat/completion/stream";let d=await fetch(`${t}${m}`,{method:"POST",headers:p,body:JSON.stringify(f),signal:c});if(!d.ok){let w=`HTTP ${d.status}: ${d.statusText}`;try{console.error(`error from completion: ${d.status} : ${d.statusText}`),w=(await d.json()).message||w;}catch{}yield {type:"error",message:`${d.status} ${w}`};return}if(!d.body){yield {type:"error",message:"No response body received"};return}let y=d.body.getReader();yield*ic(y);}var Cr="cvz_client_id",zt="cvz_client_id_v2",Gt="cvz_client_id_captcha_gated",la="cvz_client_id_last_forced_reissue",sa="issue_client_id";var ac=["invalid client_id","client_id does not belong to this account"];function lc(e){return typeof e=="object"&&e!==null&&"provider"in e&&"site_key"in e}function Ct(e){try{return localStorage.getItem(e)}catch{return null}}function Et(e,t){try{localStorage.setItem(e,t);}catch{}}function Ke(e,t){return `${e}:${t}`}function St(e){try{localStorage.removeItem(e);}catch{}}function sc(e){return Ct(Ke(Gt,e))==="1"}function uc(e,t){Et(Ke(Gt,e),t?"1":"0");}function cc(e){let t=Ct(zt);if(!t)return null;Et(Ke(zt,e),t);let n=Ct(Gt);return n!==null&&Et(Ke(Gt,e),n),St(zt),St(Gt),St(la),t}function ua(e){let t=e instanceof Error?e.message:typeof e=="string"?e:"";return ac.some(n=>t.includes(n))}function pc(){let e=Ct(Cr);if(e)return e;let t=crypto.randomUUID();return Et(Cr,t),t}var zr=null;function fc(e){return zr||(zr=new Promise((t,n)=>{let r=document.createElement("script");r.src=`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(e)}`,r.async=true,r.onload=()=>t(),r.onerror=()=>n(new Error("failed to load reCAPTCHA script")),document.head.appendChild(r);})),zr}async function mc(e){return await fc(e),new Promise((t,n)=>{if(!window.grecaptcha){n(new Error("grecaptcha unavailable after script load"));return}window.grecaptcha.ready(()=>{window.grecaptcha.execute(e,{action:sa}).then(t,n);});})}var Sr=null;function dc(){return Sr||(Sr=new Promise((e,t)=>{let n=document.createElement("script");n.src="https://challenges.cloudflare.com/turnstile/v0/api.js",n.async=true,n.onload=()=>e(),n.onerror=()=>t(new Error("failed to load Turnstile script")),document.head.appendChild(n);})),Sr}async function hc(e,t){return await dc(),new Promise((n,r)=>{if(!window.turnstile){r(new Error("turnstile unavailable after script load"));return}let i=t?.getContainer?.()??null,a=i??document.createElement("div"),o=!i;o?(a.style.position="fixed",a.style.top="-9999px",a.style.left="-9999px",document.body.appendChild(a)):a.replaceChildren();let l,s=()=>{t?.onPending?.(false),l&&window.turnstile?.remove(l),o&&a.remove();};t?.onPending?.(true),l=window.turnstile.render(a,{sitekey:e,action:sa,callback:u=>{n(u),s();},"error-callback":u=>{r(u instanceof Error?u:new Error("Turnstile challenge failed")),s();}});})}function gc(e,t,n){return e==="recaptcha_v3"?mc(t):hc(t,n)}function aa(e,t,n){return fetch(`${e}/api/chat/client_id`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({widget_public_id:t,...n?{recaptcha_token:n}:{}})})}async function Er(e,t,n){if(!t)return pc();let r=Ct(Ke(zt,t))??cc(t);if(r)return r;try{let i=await aa(e,t),a=!1;if(i.status===400){let l=await i.json();if(lc(l)){a=!0;let s=await gc(l.provider,l.site_key,n);i=await aa(e,t,s);}else return console.warn("cvzWidget: client_id issuance failed (400)"),null}if(!i.ok)return console.warn(`cvzWidget: client_id issuance failed (${i.status})`),null;uc(t,a);let o=await i.json();return Et(Ke(zt,t),o.client_id),St(Cr),o.client_id}catch(i){return console.warn("cvzWidget: client_id issuance failed",i),null}}async function ca(e,t,n){if(!t)return null;let r=Ke(zt,t),i=Ke(la,t);if(!sc(t)){let a=Number(Ct(i)??"0");if(Date.now()-a<36e5)return St(r),null}return Et(i,String(Date.now())),St(r),Er(e,t,n)}var yc="cvz_chat_history";function vc(e){let t=new TextEncoder().encode(e),n="";return t.forEach(r=>{n+=String.fromCharCode(r);}),btoa(n)}function bc(e){let t=atob(e),n=Uint8Array.from(t,r=>r.charCodeAt(0));return new TextDecoder().decode(n)}function Ar(e=yc){async function t(r,i){try{localStorage.setItem(e,vc(JSON.stringify({sessionId:r,messages:i})));}catch{}}async function n(){let r={sessionId:"",messages:[]};try{let i=localStorage.getItem(e);if(!i)return r;let a;try{a=JSON.parse(bc(i));}catch{a=JSON.parse(i);}return {sessionId:a.sessionId||"",messages:a.messages||[]}}catch{return r}}return {save:t,load:n}}var it={rate_limited:"You've reached the usage limit for this assistant. Please try again later.",mic_denied:"Microphone access was blocked. Allow the microphone for this site to talk.",no_mic:"No microphone was found.",unavailable:"Voice is not available right now. Please try again in a moment.",connection_lost:"The voice connection was lost.",mic_muted:"Your microphone was muted by your device."},At=class extends Error{constructor(n,r,i){super(i??r);this.kind=n;this.userMessage=r;this.name="VoiceStartError";}kind;userMessage};async function xc(e){let t=(await e.text().catch(()=>"")).trim();if(!t||t.startsWith("<"))return "";try{let n=JSON.parse(t);if(typeof n=="string")return n.trim();if(n&&typeof n=="object"){let{message:r,error:i}=n;return (typeof r=="string"?r:typeof i=="string"?i:"").trim()}return ""}catch{return t}}async function fa(e,t){let n=await xc(e),r=`${t} rejected (${e.status})${n?`: ${n}`:""}`;return e.status===429?new At("rate_limited",n.slice(0,500)||it.rate_limited,r):new At("unavailable",it.unavailable,r)}var wc=["rate_limited","mic_denied","no_mic","unavailable"];function kc(e){if(e instanceof At)return  true;if(!e||typeof e!="object")return  false;let t=e;return t.name==="VoiceStartError"&&typeof t.kind=="string"&&wc.includes(t.kind)&&typeof t.userMessage=="string"}function ma(e){return kc(e)?e:new At("unavailable",it.unavailable,e instanceof Error?e.message:String(e))}var Tr="cvz_end_user_auth_v1",da="cvz_end_user_last_email",Pr="cvz_end_user_pending_checkout_v1";function Lr(e){try{return localStorage.getItem(e)}catch{return null}}function Ir(e,t){try{localStorage.setItem(e,t);}catch{}}function ha(e){try{localStorage.removeItem(e);}catch{}}function ga(){let e=Lr(Tr);if(!e)return null;try{let t=JSON.parse(e);if(typeof t.token=="string"&&typeof t.expiresAt=="number"&&typeof t.email=="string")return t}catch{}return null}function ot(e){return e?e.expiresAt-300>Date.now()/1e3:false}function ya(e){Ir(Tr,JSON.stringify(e)),Ir(da,e.email);}function va(){ha(Tr);}function ba(){return Lr(da)}function xa(e){Ir(Pr,JSON.stringify(e));}function wa(){let e=Lr(Pr);if(!e)return null;try{let t=JSON.parse(e);if(typeof t.pendingId=="string"&&typeof t.planId=="number")return t}catch{}return null}function ka(){ha(Pr);}function _a(e){return e.type==="apiKey"?{"X-API-Key":e.token}:{Authorization:`Bearer ${e.token}`}}async function Cn(e){try{let t=await e.json();if(t&&typeof t.message=="string")return t.message;if(t&&typeof t.error=="string")return t.error}catch{}return `${e.status} ${e.statusText}`}async function za(e,t,n){let r=await fetch(`${e}/api/chat/end_user/start_login`,{method:"POST",headers:{"Content-Type":"application/json",..._a(t)},body:JSON.stringify({email:n})});if(!r.ok)throw new Error(await Cn(r));return (await r.json()).pending_id}function En(e,t){return new Promise(n=>{let r=new EventSource(`${e}/api/chat/end_user/wait/${encodeURIComponent(t)}`),i=false,a=o=>{i||(i=true,r.close(),n(o));};r.onmessage=o=>{try{a(JSON.parse(o.data));}catch{a({status:"error"});}},r.onerror=()=>{a({status:"timed_out"});};})}async function Mr(e,t){let n=await fetch(`${e}/api/chat/end_user/plans`,{headers:_a(t)});if(!n.ok)throw new Error(await Cn(n));return (await n.json()).plans}async function Rr(e,t){let n=await fetch(`${e}/api/chat/end_user/me`,{headers:{Authorization:`Bearer ${t}`}});if(!n.ok)throw new Error(await Cn(n));return await n.json()}async function Sa(e,t,n,r,i){let a=await fetch(`${e}/api/chat/end_user/checkout`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({plan_id:n,success_url:r,cancel_url:i})});if(!a.ok)throw new Error(await Cn(a));let o=await a.json();return {checkoutUrl:o.checkout_url,pendingId:o.pending_id}}var It="https://chat.converzen.de",Ca="Hi, how can I help you ?",_c=5;function Ea(e){return typeof e=="string"&&/^https?:\/\//i.test(e.trim())}function Nr(e){return typeof e=="string"&&e.trim()?e.trim():void 0}function Aa(e){if(!Array.isArray(e))return [];let t=[];for(let n of e){if(t.length>=_c)break;if(!n||typeof n!="object")continue;let r=n,i=Nr(r.title);!i||!Ea(r.url)||t.push({title:i,url:r.url.trim(),description:Nr(r.description),imageUrl:Ea(r.imageUrl)?r.imageUrl.trim():void 0,merchant:Nr(r.merchant),sponsored:r.sponsored!==false});}return t}function Ia(e,t={}){let n=t.voiceSessionFactory,r=new Set,i=null,a={getContainer:()=>i,onPending:E=>c({captchaPending:E})},o={messages:[],sessionId:null,isOpen:e.autoOpen??false,isLoading:false,isStreaming:false,streamingMessage:"",thinkingMessage:"",activeToolCall:null,captchaPending:false,endUserAuth:(()=>{let E=ga();return ot(E)?E:null})(),showAuthNudge:false,voiceStatus:"idle",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null,voiceTtsPref:null},l=null,s=false;function u(){r.forEach(E=>E());}function c(E){o={...o,...E},u();}let p={current:false},f=e.persistMessages!==false,m=Ar(e.historyKey),d=e.onSaveMessages??(f?m.save:async()=>{}),y=e.onLoadMessages??(f?m.load:async()=>({sessionId:"",messages:[]})),w=null,v=null,z=null,S="",M=null,P="",k=null;function $(){if(!z){let E=e.chatUrl||It;z=Er(E,e.publicId,a);}return z}async function Y(E=false){if(e.apiKey)return {token:e.apiKey,type:"apiKey"};if(!e.getToken)throw new Error("Either apiKey or getToken must be provided");let F=e.getToken;if(!E){let ee=v,oe=ee?.expiresAt==null?null:ee.expiresAt<1e12?ee.expiresAt*1e3:ee.expiresAt;if(ee&&(oe==null||oe>Date.now()+5e3))return {token:ee.token,type:"bearer"}}let U=async()=>{let ee=await F(await $());return typeof ee=="string"?{token:ee,expiresAt:void 0}:ee},N;try{N=await U();}catch(ee){if(!ua(ee))throw ee;let oe=e.chatUrl||It;z=Promise.resolve(await ca(oe,e.publicId,a)),N=await U();}return v=N,{token:N.token,type:"bearer"}}async function q(E=false){return !E&&ot(o.endUserAuth)?{token:o.endUserAuth.token,type:"bearer"}:Y(E)}function x(){let E=e.persona;return E?typeof E=="string"?{alias:E}:E:null}async function Q(){if(!e.apiKey&&e.getToken)return (await Y()).token;if(!e.apiKey)throw new Error("Either apiKey or getToken must be provided");let E=e.chatUrl||It,F=await $(),U=await fetch(`${E}/api/chat/get_token`,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":e.apiKey},body:JSON.stringify({user_id:"voice-widget",media_type:"voice",client_id:F??void 0,persona:x()})});if(!U.ok)throw await fa(U,"voice token request");let N=await U.json();if(!N||typeof N.token!="string")throw new Error("voice token response missing token");return N.token}async function K(E,F){let U=s;if(s=false,!E){c({voiceStage:"idle"});return}p.current=true;let N=o.messages,ee=[...N].reverse().find(wt=>wt.role==="USER"),oe={content:E,role:"ASSISTANT",createdAt:new Date().toISOString(),...U?{interrupted:true}:{}},Le=[...N,oe],xe=F||o.sessionId||"";c({messages:Le,sessionId:F||o.sessionId,voiceStage:"idle"}),setTimeout(()=>{p.current=false;},0),await d(xe,Le),he(ee?.content??"",oe,xe);}function T(E){switch(E.type){case "status":c({voiceStage:E.stage});break;case "input":{let F=E.text?.trim();if(!F)break;let U=[...o.messages,{content:F,role:"USER",createdAt:new Date().toISOString()}];if(c({messages:U}),d(o.sessionId||"",U),e.onUserMessage)try{e.onUserMessage({question:F,sessionId:o.sessionId});}catch(N){console.error("cvzWidget: onUserMessage failed",N);}break}case "response":K(E.text,E.session_id);break;case "interrupted":s=true;break;case "tts_state":c({voiceTts:E.enabled});break;case "duck":case "unduck":break;case "error":{s=false,H(E.message||"Voice error",{voiceStage:"idle"});break}}}function H(E,F={}){let U=[...o.messages,{content:E,role:"SYSTEM",createdAt:new Date().toISOString()}];c({...F,messages:U}),d(o.sessionId||"",U);}function W(){let E=e.extraContext?.mcp_resources;if(!Array.isArray(E))return;let F=E.filter(U=>typeof U=="string"&&U.length>0);return F.length>0?F:void 0}async function Z(E){if(n&&!(l||o.voiceStatus==="connecting"||o.voiceStatus==="connected")){c({voiceStatus:"connecting",voiceStage:"idle",voiceError:null,voiceMicMuted:false,voiceTts:null}),s=false;try{let F=await Q(),U=e.chatUrl||It;l=await n({baseUrl:U,token:F,sessionId:o.sessionId,audioElement:E,tts:o.voiceTtsPref,mcpResources:W(),audioProcessing:e.voiceAudioProcessing,callbacks:{onStatusChange:N=>c(N==="connected"?{voiceStatus:N}:{voiceStatus:N,voiceStage:"idle"}),onEvent:T,onMicMuted:N=>{N?H(e.voiceMicMutedLabel||it.mic_muted,{voiceMicMuted:!0}):c({voiceMicMuted:!1});},onError:N=>{console.warn("cvzVoiceWidget: voice connection failed:",N),l?.stop(),l=null,H(it.connection_lost,{voiceError:it.connection_lost});}}});}catch(F){l=null;let U=ma(F);console.warn("cvzVoiceWidget: voice could not start:",U.message);let N={voiceStatus:"failed",voiceStage:"idle",voiceError:U.userMessage};if(U.kind==="rate_limited"&&e.endUserLicensing){c({...N,showAuthNudge:true});return}H(U.userMessage,N);}}}function R(){l&&(l.stop(),l=null),c({voiceStatus:"stopped",voiceStage:"idle",voiceMicMuted:false,voiceTts:null});}function te(E){l?.send({type:"set_tts",enabled:E})?c({voiceTtsPref:E,voiceTts:E}):c({voiceTtsPref:E});}function de(E){if(o.voiceStatus!=="connected"||!l||!l.send({type:"text_input",text:E}))return  false;if(e.onUserMessage)try{e.onUserMessage({question:E,sessionId:o.sessionId});}catch(U){console.error("cvzWidget: onUserMessage failed",U);}let F=[...o.messages,{content:E,role:"USER",createdAt:new Date().toISOString()}];return c({messages:F,voiceStage:"thinking"}),d(o.sessionId||"",F),true}async function h(E,F,U,N=0){try{let oe=await q(N>0),Le=e.chatUrl||It,xe=o.sessionId||"",wt=oa({baseUrl:Le,sessionId:xe,message:E.content,persona:e.persona,authToken:oe.token,authType:oe.type,clientId:await $()??void 0,extraContext:e.extraContext,abortSignal:U.signal}),Bt="",jt=!1,Ht=!1,tt=!1,nt=0,_=350,A=async()=>{if(!nt)return;let L=_-(Date.now()-nt);L>0&&await new Promise(B=>setTimeout(B,L));};for await(let L of wt){if(U.signal.aborted)break;switch(L.type){case "session_created":case "session_continued":L.session_id&&L.session_id!==xe&&(xe=L.session_id,c({sessionId:L.session_id}));break;case "thinking":L.content&&(tt||(nt=Date.now()),tt=!0,P+=L.content,k||(k=requestAnimationFrame(()=>{let B=P;P="",k=null,c({thinkingMessage:o.thinkingMessage+B});})));break;case "tool_call_started":L.name&&(await A(),tt=!0,nt=Date.now(),c({activeToolCall:L.name}));break;case "token":L.content&&(tt&&(await A(),tt=!1,nt=0,P="",c({thinkingMessage:"",activeToolCall:null})),S+=L.content,Bt+=L.content,M||(M=requestAnimationFrame(()=>{let B=S;S="",M=null,c({streamingMessage:o.streamingMessage+B});})));break;case "done":{if(Bt&&xe){p.current=!0;let B={content:Bt,role:"ASSISTANT",createdAt:new Date().toISOString(),sources:L.sources},G=[...F,B];c({messages:G,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),P="",setTimeout(()=>{p.current=!1;},0),await d(xe,G),he(E.content,B,xe);}else c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),P="";w=null;return}case "error":{let B=L.code||"",G=L.message||"",we=N===0&&ot(o.endUserAuth);if((B==="auth_failed"||G.includes("401")||G.includes("403")||G.includes("Unauthorized")||G.includes("Forbidden"))&&N<1&&(e.getToken&&!e.apiKey||we)){v=null,we&&Oe(),jt=!0;break}if(B==="session_expired"&&xe&&N<1){c({sessionId:null}),Ht=!0;break}if(B==="rate_limited"&&e.endUserLicensing){c({showAuthNudge:!0,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),P="",w=null;return}let Be={content:G||"An error occurred",role:"SYSTEM",createdAt:new Date().toISOString()},Se=[...F,Be];c({messages:Se,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),P="",await d(xe||"",Se),w=null;return}}}if((jt||Ht)&&N<1)return h(E,F,U,N+1);!U.signal.aborted&&!jt&&!Ht&&(c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:!1,isLoading:!1}),P="",w=null);}catch(oe){let Le=N===0&&ot(o.endUserAuth);if(oe instanceof Error&&(oe.message.includes("401")||oe.message.includes("403"))&&N<1&&(e.getToken&&!e.apiKey||Le))return v=null,Le&&Oe(),h(E,F,U,N+1);throw oe}}function ue(E,F){if(F.length===0)return;let U=o.messages.indexOf(E);if(U===-1)return;let N=o.messages.slice();N[U]={...E,cards:F},c({messages:N}),d(o.sessionId||"",N).catch(ee=>console.error("cvzWidget: failed to save cards",ee));}function he(E,F,U){let N=e.onAssistantMessage;N&&Promise.resolve().then(()=>N({question:E,answer:F.content,sessionId:U})).then(ee=>ue(F,Aa(ee))).catch(ee=>console.error("cvzWidget: onAssistantMessage failed",ee));}function g(E){let F=[...o.messages].reverse().find(U=>U.role==="ASSISTANT");F&&ue(F,Aa(E));}async function me(E){if(!E.trim()||o.isStreaming||de(E.trim()))return;w&&w.abort();let F={content:E.trim(),role:"USER",createdAt:new Date().toISOString()};if(e.onUserMessage)try{e.onUserMessage({question:F.content,sessionId:o.sessionId});}catch(N){console.error("cvzWidget: onUserMessage failed",N);}let U=[...o.messages,F];c({messages:U,isLoading:true,isStreaming:true,streamingMessage:"",thinkingMessage:"",activeToolCall:null}),P="";try{let N=new AbortController;w=N,await h(F,U,N);}catch(N){if(N instanceof Error&&N.name==="AbortError"){c({streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),P="",w=null;return}let ee={content:`Error: ${N instanceof Error?N.message:"Failed to send message"}`,role:"SYSTEM",createdAt:new Date().toISOString()},oe=[...U,ee];c({messages:oe,streamingMessage:"",thinkingMessage:"",activeToolCall:null,isStreaming:false,isLoading:false}),P="",await d(o.sessionId||"",oe),w=null;}}async function Fe(){w&&(w.abort(),w=null),c({messages:[{content:e.initialGreeting||Ca,role:"SYSTEM",createdAt:new Date().toISOString()}],streamingMessage:"",thinkingMessage:"",activeToolCall:null,sessionId:null,isStreaming:false,isLoading:false}),P="",await d("",[]);}function Ut(){c({isOpen:true}),$();}function xt(){c({isOpen:false});}function ce(E){ya(E),c({endUserAuth:E,showAuthNudge:false});}function Oe(){va(),c({endUserAuth:null});}function Ae(E){i=E;}if((async()=>{try{let E=await y(),F=[],U=null;E&&typeof E=="object"&&"messages"in E&&"sessionId"in E?(F=E.messages||[],U=E.sessionId||null):Array.isArray(E)&&(F=E),F.length===0&&(F=[{content:e.initialGreeting||Ca,role:"SYSTEM",createdAt:new Date().toISOString()}]),c({sessionId:U,messages:F});}catch(E){console.error("Failed to load messages:",E);}})(),e.endUserLicensing){let E=wa();if(E){let F=e.chatUrl||It;En(F,E.pendingId).finally(()=>{ka();});}}function Ue(){l&&(l.stop(),l=null),w&&(w.abort(),w=null),M&&(cancelAnimationFrame(M),M=null),k&&(cancelAnimationFrame(k),k=null);}return {getState:()=>o,subscribe(E){return r.add(E),()=>r.delete(E)},sendMessage:me,open:Ut,close:xt,clearHistory:Fe,authenticateEndUser:ce,deauthenticateEndUser:Oe,getTenantAuthToken:Y,setCaptchaContainer:Ae,addCards:g,startVoice:Z,stopVoice:R,setVoiceTts:te,isFinalizingRef:p,dispose:Ue}}var An=null;function Ta(){return An}function Pa(e){let t=zn(()=>Ia(e),[e]),n=ea(t.subscribe,t.getState);return Te(()=>(An=t,()=>{An===t&&(An=null),t.dispose();}),[t]),{...n,sendMessage:t.sendMessage,open:t.open,close:t.close,clearHistory:t.clearHistory,authenticateEndUser:t.authenticateEndUser,deauthenticateEndUser:t.deauthenticateEndUser,getTenantAuthToken:t.getTenantAuthToken,setCaptchaContainer:t.setCaptchaContainer,addCards:t.addCards,startVoice:t.startVoice,stopVoice:t.stopVoice,setVoiceTts:t.setVoiceTts,isFinalizingRef:t.isFinalizingRef,dispose:t.dispose}}var zc=0;function b(e,t,n,r,i,a){t||(t={});var o,l,s=t;if("ref"in s)for(l in s={},t)l=="ref"?o=t[l]:s[l]=t[l];var u={type:e,props:s,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--zc,__i:-1,__u:0,__source:i,__self:a};if(typeof e=="function"&&(o=e.defaultProps))for(l in o)s[l]===void 0&&(s[l]=o[l]);return j.vnode&&j.vnode(u),u}var Sc=60*1e3;function Cc(e,t){try{return new Intl.NumberFormat(void 0,{style:"currency",currency:t.toUpperCase()}).format(e/100)}catch{return `${(e/100).toFixed(2)} ${t.toUpperCase()}`}}function Ec(e){return new Date(e*1e3).toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}var La=({open:e,onClose:t,darkMode:n,baseUrl:r,getBaseAuth:i,endUserAuth:a,onAuthenticated:o,initialEmail:l})=>{let[s,u]=ge("email"),[c,p]=ge(""),[f,m]=ge(null),[d,y]=ge(0),[w,v]=ge(null),[z,S]=ge([]),[M,P]=ge(null),[k,$]=ge(Date.now());if(Te(()=>{e&&(m(null),a?(p(a.email),u("status"),Rr(r,a.token).then(v).catch(R=>m(R instanceof Error?R.message:String(R)))):(p(l??""),u("email")));},[e]),Te(()=>{if(d<=Date.now())return;let R=setInterval(()=>$(Date.now()),1e3);return ()=>clearInterval(R)},[d]),!e)return null;let Y=Math.max(0,Math.ceil((d-k)/1e3)),q=async()=>{let R=c.trim();if(!R||!R.includes("@")){m("Enter a valid email address.");return}m(null),u("waiting");try{let te=await i(),de=await za(r,te,R);y(Date.now()+Sc);let h=await En(r,de);if(h.status==="verified"){let ue={token:h.chat_token,expiresAt:h.expires_at,email:R};o(ue);try{let he=await Rr(r,ue.token);if(v(he),he.total_vtokens_remaining>0||he.subscription_status==="active")u("status");else {let me=await Mr(r,{token:ue.token,type:"bearer"});S(me),u("plans");}}catch{u("status");}}else h.status==="timed_out"?(m("That link expired before it was clicked. You can send a new one below."),u("email")):(m("Something went wrong confirming your login. Please try again."),u("email"));}catch(te){m(te instanceof Error?te.message:String(te)),u("email");}},x=async()=>{if(a){m(null);try{let R=await Mr(r,{token:a.token,type:"bearer"});S(R),u("plans");}catch(R){m(R instanceof Error?R.message:String(R));}}},Q=async R=>{if(a){m(null),P(R.id);try{let te=window.location.href,{checkoutUrl:de,pendingId:h}=await Sa(r,a.token,R.id,te,te);xa({pendingId:h,planId:R.id}),window.location.href=de;}catch(te){m(te instanceof Error?te.message:String(te)),P(null);}}},K=n?"cvz-text-gray-100":"cvz-text-gray-800",T=n?"cvz-text-gray-400":"cvz-text-gray-500",H=n?"cvz-bg-gray-800":"cvz-bg-white",W=n?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100":"cvz-bg-white cvz-border-gray-300 cvz-text-gray-800",Z="cvz-bg-blue-600 hover:cvz-bg-blue-700 cvz-text-white disabled:cvz-opacity-50 disabled:cvz-cursor-not-allowed";return b("div",{className:"cvz-absolute cvz-inset-0 cvz-z-20 cvz-flex cvz-flex-col",children:b("div",{className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-5 cvz-flex cvz-flex-col cvz-gap-4 ${H}`,children:[b("div",{className:"cvz-flex cvz-justify-between cvz-items-start",children:[b("h3",{className:`cvz-font-bold cvz-text-lg ${K}`,children:"Account"}),b("button",{onClick:t,className:`cvz-p-1 cvz-rounded-md ${n?"cvz-text-gray-400 hover:cvz-text-white":"cvz-text-gray-400 hover:cvz-text-gray-700"}`,title:"Close",children:"\u2715"})]}),f&&b("p",{className:"cvz-text-sm cvz-text-red-500",children:f}),s==="email"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[b("p",{className:`cvz-text-sm ${T}`,children:"Enter your email and we'll send you a login link - use it to access a plan you've already bought, or to start a new one."}),b("input",{type:"email",value:c,onInput:R=>p(R.target.value),placeholder:"you@example.com",className:`cvz-border cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm ${W}`,onKeyDown:R=>{R.key==="Enter"&&q();}}),b("button",{onClick:q,disabled:Y>0,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${Z}`,children:Y>0?`Wait ${Y}s to resend`:"Send login link"})]}),s==="waiting"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-2 cvz-items-center cvz-py-6 cvz-text-center",children:[b("p",{className:`cvz-text-sm ${K}`,children:"Check your email"}),b("p",{className:`cvz-text-xs ${T}`,children:["We sent a login link to ",c,". Click it to continue - this can stay open while you do."]})]}),s==="status"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[b("p",{className:`cvz-text-sm ${K}`,children:["Signed in as ",a?.email]}),w?b("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-text-sm cvz-flex cvz-flex-col cvz-gap-1 ${n?"cvz-border-gray-600":"cvz-border-gray-200"} ${K}`,children:[b("span",{children:[Math.floor(w.total_vtokens_remaining).toLocaleString()," tokens left"]}),w.plan_name&&b("span",{className:T,children:["Plan: ",w.plan_name]}),w.current_period_end&&b("span",{className:T,children:["Renews ",Ec(w.current_period_end)]})]}):b("p",{className:`cvz-text-sm ${T}`,children:"Loading your balance..."}),b("button",{onClick:x,className:`cvz-rounded-lg cvz-px-3 cvz-py-2 cvz-text-sm cvz-font-medium ${Z}`,children:"Buy more"}),b("button",{onClick:()=>{u("email"),m(null);},className:`cvz-text-xs cvz-underline cvz-self-start ${T}`,children:"Use a different email"})]}),s==="plans"&&b("div",{className:"cvz-flex cvz-flex-col cvz-gap-3",children:[z.length===0&&b("p",{className:`cvz-text-sm ${T}`,children:"No plans are available right now."}),z.map(R=>b("div",{className:`cvz-rounded-lg cvz-border cvz-p-3 cvz-flex cvz-justify-between cvz-items-center ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:[b("div",{children:[b("p",{className:`cvz-text-sm cvz-font-medium ${K}`,children:R.name}),b("p",{className:`cvz-text-xs ${T}`,children:[Cc(R.price_cents,R.currency),R.kind==="subscription"?" / period":""," \xB7 ",R.included_vtokens.toLocaleString()," tokens"]})]}),b("button",{onClick:()=>Q(R),disabled:M===R.id,className:`cvz-rounded-lg cvz-px-3 cvz-py-1.5 cvz-text-sm cvz-font-medium ${Z}`,children:M===R.id?"Redirecting...":"Buy"})]},R.id)),a&&b("button",{onClick:()=>u("status"),className:`cvz-text-xs cvz-underline cvz-self-start ${T}`,children:"Back"})]})]})})};var Ac="calc(100vw - 2rem)",Ic="calc(100dvh - 8rem)",Ma=e=>{if(!e?.position)return {bottom:"1rem",right:"1rem"};if(typeof e.position=="string")switch(e.position){case "bottom-right":return {bottom:"1rem",right:"1rem"};case "bottom-left":return {bottom:"1rem",left:"1rem"};case "top-right":return {top:"1rem",right:"1rem"};case "top-left":return {top:"1rem",left:"1rem"};default:return {bottom:"1rem",right:"1rem"}}else {let t={};return e.position.bottom&&(t.bottom=e.position.bottom),e.position.top&&(t.top=e.position.top),e.position.left&&(t.left=e.position.left),e.position.right&&(t.right=e.position.right),t}},Ra=e=>{let t={maxWidth:Ac,maxHeight:Ic};if(!e?.dialogSize)return {width:"350px",height:"500px",...t};if(typeof e.dialogSize=="string")switch(e.dialogSize){case "small":return {width:"300px",height:"400px",...t};case "medium":return {width:"350px",height:"500px",...t};case "large":return {width:"400px",height:"600px",...t};default:return {width:"350px",height:"500px",...t}}else return {width:`${Math.max(250,e.dialogSize.width)}px`,height:`${Math.max(300,e.dialogSize.height)}px`,...t}},Na=e=>e?.frameColor||"#E5E7EB",Da=(e,t)=>{let n=e?.buttonColor;return t?{backgroundColor:n?.open||"#1F2937"}:{backgroundColor:n?.normal||"#2563EB","--hover-color":n?.hover||"#1D4ED8"}};function Fa(e,t){let n={};return (e[e.length-1]===""?[...e,""]:e).join((n.padRight?" ":"")+","+(n.padLeft===false?"":" ")).trim()}var Tc=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Pc=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Lc={};function In(e,t){return ((Lc).jsx?Pc:Tc).test(e)}var Mc=/[ \t\n\f\r]/g;function Dr(e){return typeof e=="object"?e.type==="text"?Oa(e.value):false:Oa(e)}function Oa(e){return e.replace(Mc,"")===""}var Ve=class{constructor(t,n,r){this.normal=n,this.property=t,r&&(this.space=r);}};Ve.prototype.normal={};Ve.prototype.property={};Ve.prototype.space=void 0;function Fr(e,t){let n={},r={};for(let i of e)Object.assign(n,i.property),Object.assign(r,i.normal);return new Ve(n,r,t)}function Jt(e){return e.toLowerCase()}var fe=class{constructor(t,n){this.attribute=n,this.property=t;}};fe.prototype.attribute="";fe.prototype.booleanish=false;fe.prototype.boolean=false;fe.prototype.commaOrSpaceSeparated=false;fe.prototype.commaSeparated=false;fe.prototype.defined=false;fe.prototype.mustUseProperty=false;fe.prototype.number=false;fe.prototype.overloadedBoolean=false;fe.prototype.property="";fe.prototype.spaceSeparated=false;fe.prototype.space=void 0;var Qt={};go(Qt,{boolean:()=>V,booleanish:()=>re,commaOrSpaceSeparated:()=>ke,commaSeparated:()=>We,number:()=>C,overloadedBoolean:()=>Tn,spaceSeparated:()=>J});var Rc=0,V=at(),re=at(),Tn=at(),C=at(),J=at(),We=at(),ke=at();function at(){return 2**++Rc}var Or=Object.keys(Qt),lt=class extends fe{constructor(t,n,r,i){let a=-1;if(super(t,n),Ua(this,"space",i),typeof r=="number")for(;++a<Or.length;){let o=Or[a];Ua(this,Or[a],(r&Qt[o])===Qt[o]);}}};lt.prototype.defined=true;function Ua(e,t,n){n&&(e[t]=n);}function Ce(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let a=new lt(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(a.mustUseProperty=true),t[r]=a,n[Jt(r)]=r,n[Jt(a.attribute)]=r;}return new Ve(t,n,e.space)}var Ur=Ce({properties:{ariaActiveDescendant:null,ariaAtomic:re,ariaAutoComplete:null,ariaBusy:re,ariaChecked:re,ariaColCount:C,ariaColIndex:C,ariaColSpan:C,ariaControls:J,ariaCurrent:null,ariaDescribedBy:J,ariaDetails:null,ariaDisabled:re,ariaDropEffect:J,ariaErrorMessage:null,ariaExpanded:re,ariaFlowTo:J,ariaGrabbed:re,ariaHasPopup:null,ariaHidden:re,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:J,ariaLevel:C,ariaLive:null,ariaModal:re,ariaMultiLine:re,ariaMultiSelectable:re,ariaOrientation:null,ariaOwns:J,ariaPlaceholder:null,ariaPosInSet:C,ariaPressed:re,ariaReadOnly:re,ariaRelevant:null,ariaRequired:re,ariaRoleDescription:J,ariaRowCount:C,ariaRowIndex:C,ariaRowSpan:C,ariaSelected:re,ariaSetSize:C,ariaSort:null,ariaValueMax:C,ariaValueMin:C,ariaValueNow:C,ariaValueText:null,role:null},transform(e,t){return t==="role"?t:"aria-"+t.slice(4).toLowerCase()}});function Pn(e,t){return t in e?e[t]:t}function Ln(e,t){return Pn(e,t.toLowerCase())}var Ba=Ce({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:We,acceptCharset:J,accessKey:J,action:null,allow:null,allowFullScreen:V,allowPaymentRequest:V,allowUserMedia:V,alpha:V,alt:null,as:null,async:V,autoCapitalize:null,autoComplete:J,autoFocus:V,autoPlay:V,blocking:J,capture:null,charSet:null,checked:V,cite:null,className:J,closedBy:null,colorSpace:null,cols:C,colSpan:C,command:null,commandFor:null,content:null,contentEditable:re,controls:V,controlsList:J,coords:C|We,crossOrigin:null,data:null,dateTime:null,decoding:null,default:V,defer:V,dir:null,dirName:null,disabled:V,download:Tn,draggable:re,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:V,formTarget:null,headers:J,height:C,hidden:Tn,high:C,href:null,hrefLang:null,htmlFor:J,httpEquiv:J,id:null,imageSizes:null,imageSrcSet:null,inert:V,inputMode:null,integrity:null,is:null,isMap:V,itemId:null,itemProp:J,itemRef:J,itemScope:V,itemType:J,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:V,low:C,manifest:null,max:null,maxLength:C,media:null,method:null,min:null,minLength:C,multiple:V,muted:V,name:null,nonce:null,noModule:V,noValidate:V,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:V,optimum:C,pattern:null,ping:J,placeholder:null,playsInline:V,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:V,referrerPolicy:null,rel:J,required:V,reversed:V,rows:C,rowSpan:C,sandbox:J,scope:null,scoped:V,seamless:V,selected:V,shadowRootClonable:V,shadowRootCustomElementRegistry:V,shadowRootDelegatesFocus:V,shadowRootMode:null,shadowRootSerializable:V,shape:null,size:C,sizes:null,slot:null,span:C,spellCheck:re,src:null,srcDoc:null,srcLang:null,srcSet:null,start:C,step:null,style:null,tabIndex:C,target:null,title:null,translate:null,type:null,typeMustMatch:V,useMap:null,value:re,width:C,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:J,axis:null,background:null,bgColor:null,border:C,borderColor:null,bottomMargin:C,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:V,declare:V,event:null,face:null,frame:null,frameBorder:null,hSpace:C,leftMargin:C,link:null,longDesc:null,lowSrc:null,marginHeight:C,marginWidth:C,noResize:V,noHref:V,noShade:V,noWrap:V,object:null,profile:null,prompt:null,rev:null,rightMargin:C,rules:null,scheme:null,scrolling:re,standby:null,summary:null,text:null,topMargin:C,valueType:null,version:null,vAlign:null,vLink:null,vSpace:C,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:V,disablePictureInPicture:V,disableRemotePlayback:V,exportParts:We,part:J,prefix:null,property:null,results:C,security:null,unselectable:null},space:"html",transform:Ln});var ja=Ce({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:ke,accentHeight:C,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:C,amplitude:C,arabicForm:null,ascent:C,attributeName:null,attributeType:null,azimuth:C,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:C,by:null,calcMode:null,capHeight:C,className:J,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:C,diffuseConstant:C,direction:null,display:null,dur:null,divisor:C,dominantBaseline:null,download:V,dx:null,dy:null,edgeMode:null,editable:null,elevation:C,enableBackground:null,end:null,event:null,exponent:C,externalResourcesRequired:null,fill:null,fillOpacity:C,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:We,g2:We,glyphName:We,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:C,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:C,horizOriginX:C,horizOriginY:C,id:null,ideographic:C,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:C,k:C,k1:C,k2:C,k3:C,k4:C,kernelMatrix:ke,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:C,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:C,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:C,overlineThickness:C,paintOrder:null,panose1:null,path:null,pathLength:C,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:J,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:C,pointsAtY:C,pointsAtZ:C,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:ke,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:ke,rev:ke,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:ke,requiredFeatures:ke,requiredFonts:ke,requiredFormats:ke,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:C,specularExponent:C,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:C,strikethroughThickness:C,string:null,stroke:null,strokeDashArray:ke,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:C,strokeOpacity:C,strokeWidth:null,style:null,surfaceScale:C,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:ke,tabIndex:C,tableValues:null,target:null,targetX:C,targetY:C,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:ke,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:C,underlineThickness:C,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:C,values:null,vAlphabetic:C,vMathematical:C,vectorEffect:null,vHanging:C,vIdeographic:C,version:null,vertAdvY:C,vertOriginX:C,vertOriginY:C,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:C,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Pn});var Br=Ce({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,t){return "xlink:"+t.slice(5).toLowerCase()}});var jr=Ce({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Ln});var Hr=Ce({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,t){return "xml:"+t.slice(3).toLowerCase()}});var Vr={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"};var Nc=/[A-Z]/g,Ha=/-[a-z]/g,Dc=/^data[-\w.:]+$/i;function Wr(e,t){let n=Jt(t),r=t,i=fe;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)==="data"&&Dc.test(t)){if(t.charAt(4)==="-"){let a=t.slice(5).replace(Ha,Oc);r="data"+a.charAt(0).toUpperCase()+a.slice(1);}else {let a=t.slice(4);if(!Ha.test(a)){let o=a.replace(Nc,Fc);o.charAt(0)!=="-"&&(o="-"+o),t="data"+o;}}i=lt;}return new i(r,t)}function Fc(e){return "-"+e.toLowerCase()}function Oc(e){return e.charAt(1).toUpperCase()}var Va=Fr([Ur,Ba,Br,jr,Hr],"html"),Mn=Fr([Ur,ja,Br,jr,Hr],"svg");function Wa(e){return e.join(" ").trim()}var ol=yo(tl());var Nn=nl("end"),Tt=nl("start");function nl(e){return t;function t(n){let r=n&&n.position&&n.position[e]||{};if(typeof r.line=="number"&&r.line>0&&typeof r.column=="number"&&r.column>0)return {line:r.line,column:r.column,offset:typeof r.offset=="number"&&r.offset>-1?r.offset:void 0}}}function Yr(e){let t=Tt(e),n=Nn(e);if(t&&n)return {start:t,end:n}}function Xe(e){return !e||typeof e!="object"?"":"position"in e||"type"in e?rl(e.position):"start"in e||"end"in e?rl(e):"line"in e||"column"in e?Kr(e):""}function Kr(e){return il(e&&e.line)+":"+il(e&&e.column)}function rl(e){return Kr(e&&e.start)+"-"+Kr(e&&e.end)}function il(e){return e&&typeof e=="number"?e:1}var le=class extends Error{constructor(t,n,r){super(),typeof n=="string"&&(r=n,n=void 0);let i="",a={},o=false;if(n&&("line"in n&&"column"in n?a={place:n}:"start"in n&&"end"in n?a={place:n}:"type"in n?a={ancestors:[n],place:n.position}:a={...n}),typeof t=="string"?i=t:!a.cause&&t&&(o=true,i=t.message,a.cause=t),!a.ruleId&&!a.source&&typeof r=="string"){let s=r.indexOf(":");s===-1?a.ruleId=r:(a.source=r.slice(0,s),a.ruleId=r.slice(s+1));}if(!a.place&&a.ancestors&&a.ancestors){let s=a.ancestors[a.ancestors.length-1];s&&(a.place=s.position);}let l=a.place&&"start"in a.place?a.place.start:a.place;this.ancestors=a.ancestors||void 0,this.cause=a.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=i,this.line=l?l.line:void 0,this.name=Xe(a.place)||"1:1",this.place=a.place||void 0,this.reason=this.message,this.ruleId=a.ruleId||void 0,this.source=a.source||void 0,this.stack=o&&a.cause&&typeof a.cause.stack=="string"?a.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0;}};le.prototype.file="";le.prototype.name="";le.prototype.reason="";le.prototype.message="";le.prototype.stack="";le.prototype.column=void 0;le.prototype.line=void 0;le.prototype.ancestors=void 0;le.prototype.cause=void 0;le.prototype.fatal=void 0;le.prototype.place=void 0;le.prototype.ruleId=void 0;le.prototype.source=void 0;var Xr={}.hasOwnProperty,cp=new Map,pp=/[A-Z]/g,fp=new Set(["table","tbody","thead","tfoot","tr"]),mp=new Set(["td","th"]),al="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function Gr(e,t){if(!t||t.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");r=wp(n,t.jsxDEV);}else {if(typeof t.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof t.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");r=xp(n,t.jsx,t.jsxs);}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||"react",evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||false,passKeys:t.passKeys!==false,passNode:t.passNode||false,schema:t.space==="svg"?Mn:Va,stylePropertyNameCase:t.stylePropertyNameCase||"dom",tableCellAlignToStyle:t.tableCellAlignToStyle!==false},a=ll(i,e,void 0);return a&&typeof a!="string"?a:i.create(e,i.Fragment,{children:a||void 0},void 0)}function ll(e,t,n){if(t.type==="element")return dp(e,t,n);if(t.type==="mdxFlowExpression"||t.type==="mdxTextExpression")return hp(e,t);if(t.type==="mdxJsxFlowElement"||t.type==="mdxJsxTextElement")return yp(e,t,n);if(t.type==="mdxjsEsm")return gp(e,t);if(t.type==="root")return vp(e,t,n);if(t.type==="text")return bp(e,t)}function dp(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()==="svg"&&r.space==="html"&&(i=Mn,e.schema=i),e.ancestors.push(t);let a=ul(e,t.tagName,false),o=kp(e,t),l=Qr(e,t);return fp.has(t.tagName)&&(l=l.filter(function(s){return typeof s=="string"?!Dr(s):true})),sl(e,o,a,t),Jr(o,l),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function hp(e,t){if(t.data&&t.data.estree&&e.evaluater){let r=t.data.estree.body[0];return r.type,e.evaluater.evaluateExpression(r.expression)}en(e,t.position);}function gp(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);en(e,t.position);}function yp(e,t,n){let r=e.schema,i=r;t.name==="svg"&&r.space==="html"&&(i=Mn,e.schema=i),e.ancestors.push(t);let a=t.name===null?e.Fragment:ul(e,t.name,true),o=_p(e,t),l=Qr(e,t);return sl(e,o,a,t),Jr(o,l),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function vp(e,t,n){let r={};return Jr(r,Qr(e,t)),e.create(t,e.Fragment,r,n)}function bp(e,t){return t.value}function sl(e,t,n,r){typeof n!="string"&&n!==e.Fragment&&e.passNode&&(t.node=r);}function Jr(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n);}}function xp(e,t,n){return r;function r(i,a,o,l){let u=Array.isArray(o.children)?n:t;return l?u(a,o,l):u(a,o)}}function wp(e,t){return n;function n(r,i,a,o){let l=Array.isArray(a.children),s=Tt(r);return t(i,a,o,l,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function kp(e,t){let n={},r,i;for(i in t.properties)if(i!=="children"&&Xr.call(t.properties,i)){let a=zp(e,i,t.properties[i]);if(a){let[o,l]=a;e.tableCellAlignToStyle&&o==="align"&&typeof l=="string"&&mp.has(t.tagName)?r=l:n[o]=l;}}if(r){let a=n.style||(n.style={});a[e.stylePropertyNameCase==="css"?"text-align":"textAlign"]=r;}return n}function _p(e,t){let n={};for(let r of t.attributes)if(r.type==="mdxJsxExpressionAttribute")if(r.data&&r.data.estree&&e.evaluater){let a=r.data.estree.body[0];a.type;let o=a.expression;o.type;let l=o.properties[0];l.type,Object.assign(n,e.evaluater.evaluateExpression(l.argument));}else en(e,t.position);else {let i=r.name,a;if(r.value&&typeof r.value=="object")if(r.value.data&&r.value.data.estree&&e.evaluater){let l=r.value.data.estree.body[0];l.type,a=e.evaluater.evaluateExpression(l.expression);}else en(e,t.position);else a=r.value===null?true:r.value;n[i]=a;}return n}function Qr(e,t){let n=[],r=-1,i=e.passKeys?new Map:cp;for(;++r<t.children.length;){let a=t.children[r],o;if(e.passKeys){let s=a.type==="element"?a.tagName:a.type==="mdxJsxFlowElement"||a.type==="mdxJsxTextElement"?a.name:void 0;if(s){let u=i.get(s)||0;o=s+"-"+u,i.set(s,u+1);}}let l=ll(e,a,o);l!==void 0&&n.push(l);}return n}function zp(e,t,n){let r=Wr(e.schema,t);if(!(n==null||typeof n=="number"&&Number.isNaN(n))){if(Array.isArray(n)&&(n=r.commaSeparated?Fa(n):Wa(n)),r.property==="style"){let i=typeof n=="object"?n:Sp(e,String(n));return e.stylePropertyNameCase==="css"&&(i=Cp(i)),["style",i]}return [e.elementAttributeNameCase==="react"&&r.space?Vr[r.property]||r.property:r.attribute,n]}}function Sp(e,t){try{return (0,ol.default)(t,{reactCompat:!0})}catch(n){if(e.ignoreInvalidStyle)return {};let r=n,i=new le("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:r,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw i.file=e.filePath||void 0,i.url=al+"#cannot-parse-style-attribute",i}}function ul(e,t,n){let r;if(!n)r={type:"Literal",value:t};else if(t.includes(".")){let i=t.split("."),a=-1,o;for(;++a<i.length;){let l=In(i[a])?{type:"Identifier",name:i[a]}:{type:"Literal",value:i[a]};o=o?{type:"MemberExpression",object:o,property:l,computed:!!(a&&l.type==="Literal"),optional:false}:l;}r=o;}else r=In(t)&&!/^[a-z]/.test(t)?{type:"Identifier",name:t}:{type:"Literal",value:t};if(r.type==="Literal"){let i=r.value;return Xr.call(e.components,i)?e.components[i]:i}if(e.evaluater)return e.evaluater.evaluateExpression(r);en(e);}function en(e,t){let n=new le("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw n.file=e.filePath||void 0,n.url=al+"#cannot-handle-mdx-estrees-without-createevaluater",n}function Cp(e){let t={},n;for(n in e)Xr.call(e,n)&&(t[Ep(n)]=e[n]);return t}function Ep(e){let t=e.replace(pp,Ap);return t.slice(0,3)==="ms-"&&(t="-"+t),t}function Ap(e){return "-"+e.toLowerCase()}var tn={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]};var Ip={};function ut(e,t){let n=Ip,r=typeof n.includeImageAlt=="boolean"?n.includeImageAlt:true,i=typeof n.includeHtml=="boolean"?n.includeHtml:true;return pl(e,r,i)}function pl(e,t,n){if(Tp(e)){if("value"in e)return e.type==="html"&&!n?"":e.value;if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return cl(e.children,t,n)}return Array.isArray(e)?cl(e,t,n):""}function cl(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=pl(e[i],t,n);return r.join("")}function Tp(e){return !!(e&&typeof e=="object")}var fl=document.createElement("i");function Pt(e){let t="&"+e+";";fl.innerHTML=t;let n=fl.textContent;return n.charCodeAt(n.length-1)===59&&e!=="semi"||n===t?false:n}function se(e,t,n,r){let i=e.length,a=0,o;if(t<0?t=-t>i?0:i+t:t=t>i?i:t,n=n>0?n:0,r.length<1e4)o=Array.from(r),o.unshift(t,n),e.splice(...o);else for(n&&e.splice(t,n);a<r.length;)o=r.slice(a,a+1e4),o.unshift(t,0),e.splice(...o),a+=1e4,t+=1e4;}function be(e,t){return e.length>0?(se(e,e.length,0,t),e):t}var ml={}.hasOwnProperty;function Dn(e){let t={},n=-1;for(;++n<e.length;)Pp(t,e[n]);return t}function Pp(e,t){let n;for(n in t){let i=(ml.call(e,n)?e[n]:void 0)||(e[n]={}),a=t[n],o;if(a)for(o in a){ml.call(i,o)||(i[o]=[]);let l=a[o];Lp(i[o],Array.isArray(l)?l:l?[l]:[]);}}}function Lp(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add==="after"?e:r).push(t[n]);se(e,0,0,r);}function Fn(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)===65535||(n&65535)===65534||n>1114111?"\uFFFD":String.fromCodePoint(n)}function ye(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var pe=Ge(/[A-Za-z]/),ie=Ge(/[\dA-Za-z]/),dl=Ge(/[#-'*+\--9=?A-Z^-~]/);function ct(e){return e!==null&&(e<32||e===127)}var nn=Ge(/\d/),hl=Ge(/[\dA-Fa-f]/),gl=Ge(/[!-/:-@[-`{-~]/);function I(e){return e!==null&&e<-2}function X(e){return e!==null&&(e<0||e===32)}function O(e){return e===-2||e===-1||e===32}var pt=Ge(/\p{P}|\p{S}/u),Re=Ge(/\s/);function Ge(e){return t;function t(n){return n!==null&&n>-1&&e.test(String.fromCharCode(n))}}function Ee(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let a=e.charCodeAt(n),o="";if(a===37&&ie(e.charCodeAt(n+1))&&ie(e.charCodeAt(n+2)))i=2;else if(a<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a))||(o=String.fromCharCode(a));else if(a>55295&&a<57344){let l=e.charCodeAt(n+1);a<56320&&l>56319&&l<57344?(o=String.fromCharCode(a,l),i=1):o="\uFFFD";}else o=String.fromCharCode(a);o&&(t.push(e.slice(r,n),encodeURIComponent(o)),r=n+i+1,o=""),i&&(n+=i,i=0);}return t.join("")+e.slice(r)}function D(e,t,n,r){let i=r?r-1:Number.POSITIVE_INFINITY,a=0;return o;function o(s){return O(s)?(e.enter(n),l(s)):t(s)}function l(s){return O(s)&&a++<i?(e.consume(s),l):(e.exit(n),t(s))}}var yl={tokenize:Mp};function Mp(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(l){if(l===null){e.consume(l);return}return e.enter("lineEnding"),e.consume(l),e.exit("lineEnding"),D(e,t,"linePrefix")}function i(l){return e.enter("paragraph"),a(l)}function a(l){let s=e.enter("chunkText",{contentType:"text",previous:n});return n&&(n.next=s),n=s,o(l)}function o(l){if(l===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(l);return}return I(l)?(e.consume(l),e.exit("chunkText"),a):(e.consume(l),o)}}var bl={tokenize:Rp},vl={tokenize:Np};function Rp(e){let t=this,n=[],r=0,i,a,o;return l;function l(S){if(r<n.length){let M=n[r];return t.containerState=M[1],e.attempt(M[0].continuation,s,u)(S)}return u(S)}function s(S){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&z();let M=t.events.length,P=M,k;for(;P--;)if(t.events[P][0]==="exit"&&t.events[P][1].type==="chunkFlow"){k=t.events[P][1].end;break}v(r);let $=M;for(;$<t.events.length;)t.events[$][1].end={...k},$++;return se(t.events,P+1,0,t.events.slice(M)),t.events.length=$,u(S)}return l(S)}function u(S){if(r===n.length){if(!i)return f(S);if(i.currentConstruct&&i.currentConstruct.concrete)return d(S);t.interrupt=!!(i.currentConstruct&&!i._gfmTableDynamicInterruptHack);}return t.containerState={},e.check(vl,c,p)(S)}function c(S){return i&&z(),v(r),f(S)}function p(S){return t.parser.lazy[t.now().line]=r!==n.length,o=t.now().offset,d(S)}function f(S){return t.containerState={},e.attempt(vl,m,d)(S)}function m(S){return r++,n.push([t.currentConstruct,t.containerState]),f(S)}function d(S){if(S===null){i&&z(),v(0),e.consume(S);return}return i=i||t.parser.flow(t.now()),e.enter("chunkFlow",{_tokenizer:i,contentType:"flow",previous:a}),y(S)}function y(S){if(S===null){w(e.exit("chunkFlow"),true),v(0),e.consume(S);return}return I(S)?(e.consume(S),w(e.exit("chunkFlow")),r=0,t.interrupt=void 0,l):(e.consume(S),y)}function w(S,M){let P=t.sliceStream(S);if(M&&P.push(null),S.previous=a,a&&(a.next=S),a=S,i.defineSkip(S.start),i.write(P),t.parser.lazy[S.start.line]){let k=i.events.length;for(;k--;)if(i.events[k][1].start.offset<o&&(!i.events[k][1].end||i.events[k][1].end.offset>o))return;let $=t.events.length,Y=$,q,x;for(;Y--;)if(t.events[Y][0]==="exit"&&t.events[Y][1].type==="chunkFlow"){if(q){x=t.events[Y][1].end;break}q=true;}for(v(r),k=$;k<t.events.length;)t.events[k][1].end={...x},k++;se(t.events,Y+1,0,t.events.slice($)),t.events.length=k;}}function v(S){let M=n.length;for(;M-- >S;){let P=n[M];t.containerState=P[1],P[0].exit.call(t,e);}n.length=S;}function z(){i.write([null]),a=void 0,i=void 0,t.containerState._closeFlow=void 0;}}function Np(e,t,n){return D(e,e.attempt(this.parser.constructs.document,t,n),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function $e(e){if(e===null||X(e)||Re(e))return 1;if(pt(e))return 2}function Je(e,t,n){let r=[],i=-1;for(;++i<e.length;){let a=e[i].resolveAll;a&&!r.includes(a)&&(t=a(t,n),r.push(a));}return t}var rn={name:"attention",resolveAll:Dp,tokenize:Fp};function Dp(e,t){let n=-1,r,i,a,o,l,s,u,c;for(;++n<e.length;)if(e[n][0]==="enter"&&e[n][1].type==="attentionSequence"&&e[n][1]._close){for(r=n;r--;)if(e[r][0]==="exit"&&e[r][1].type==="attentionSequence"&&e[r][1]._open&&t.sliceSerialize(e[r][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[r][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[r][1].end.offset-e[r][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;s=e[r][1].end.offset-e[r][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1;let p={...e[r][1].end},f={...e[n][1].start};xl(p,-s),xl(f,s),o={type:s>1?"strongSequence":"emphasisSequence",start:p,end:{...e[r][1].end}},l={type:s>1?"strongSequence":"emphasisSequence",start:{...e[n][1].start},end:f},a={type:s>1?"strongText":"emphasisText",start:{...e[r][1].end},end:{...e[n][1].start}},i={type:s>1?"strong":"emphasis",start:{...o.start},end:{...l.end}},e[r][1].end={...o.start},e[n][1].start={...l.end},u=[],e[r][1].end.offset-e[r][1].start.offset&&(u=be(u,[["enter",e[r][1],t],["exit",e[r][1],t]])),u=be(u,[["enter",i,t],["enter",o,t],["exit",o,t],["enter",a,t]]),u=be(u,Je(t.parser.constructs.insideSpan.null,e.slice(r+1,n),t)),u=be(u,[["exit",a,t],["enter",l,t],["exit",l,t],["exit",i,t]]),e[n][1].end.offset-e[n][1].start.offset?(c=2,u=be(u,[["enter",e[n][1],t],["exit",e[n][1],t]])):c=0,se(e,r-1,n-r+3,u),n=r+u.length-c-2;break}}for(n=-1;++n<e.length;)e[n][1].type==="attentionSequence"&&(e[n][1].type="data");return e}function Fp(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=$e(r),a;return o;function o(s){return a=s,e.enter("attentionSequence"),l(s)}function l(s){if(s===a)return e.consume(s),l;let u=e.exit("attentionSequence"),c=$e(s),p=!c||c===2&&i||n.includes(s),f=!i||i===2&&c||n.includes(r);return u._open=!!(a===42?p:p&&(i||!f)),u._close=!!(a===42?f:f&&(c||!p)),t(s)}}function xl(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t;}var Zr={name:"autolink",tokenize:Op};function Op(e,t,n){let r=0;return i;function i(m){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),a}function a(m){return pe(m)?(e.consume(m),o):m===64?n(m):u(m)}function o(m){return m===43||m===45||m===46||ie(m)?(r=1,l(m)):u(m)}function l(m){return m===58?(e.consume(m),r=0,s):(m===43||m===45||m===46||ie(m))&&r++<32?(e.consume(m),l):(r=0,u(m))}function s(m){return m===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):m===null||m===32||m===60||ct(m)?n(m):(e.consume(m),s)}function u(m){return m===64?(e.consume(m),c):dl(m)?(e.consume(m),u):n(m)}function c(m){return ie(m)?p(m):n(m)}function p(m){return m===46?(e.consume(m),r=0,c):m===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(m),e.exit("autolinkMarker"),e.exit("autolink"),t):f(m)}function f(m){if((m===45||ie(m))&&r++<63){let d=m===45?f:p;return e.consume(m),d}return n(m)}}var Ne={partial:true,tokenize:Up};function Up(e,t,n){return r;function r(a){return O(a)?D(e,i,"linePrefix")(a):i(a)}function i(a){return a===null||I(a)?t(a):n(a)}}var On={continuation:{tokenize:jp},exit:Hp,name:"blockQuote",tokenize:Bp};function Bp(e,t,n){let r=this;return i;function i(o){if(o===62){let l=r.containerState;return l.open||(e.enter("blockQuote",{_container:true}),l.open=true),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(o),e.exit("blockQuoteMarker"),a}return n(o)}function a(o){return O(o)?(e.enter("blockQuotePrefixWhitespace"),e.consume(o),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(o))}}function jp(e,t,n){let r=this;return i;function i(o){return O(o)?D(e,a,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(o):a(o)}function a(o){return e.attempt(On,t,n)(o)}}function Hp(e){e.exit("blockQuote");}var Un={name:"characterEscape",tokenize:Vp};function Vp(e,t,n){return r;function r(a){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(a),e.exit("escapeMarker"),i}function i(a){return gl(a)?(e.enter("characterEscapeValue"),e.consume(a),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):n(a)}}var Bn={name:"characterReference",tokenize:Wp};function Wp(e,t,n){let r=this,i=0,a,o;return l;function l(p){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(p),e.exit("characterReferenceMarker"),s}function s(p){return p===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(p),e.exit("characterReferenceMarkerNumeric"),u):(e.enter("characterReferenceValue"),a=31,o=ie,c(p))}function u(p){return p===88||p===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(p),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),a=6,o=hl,c):(e.enter("characterReferenceValue"),a=7,o=nn,c(p))}function c(p){if(p===59&&i){let f=e.exit("characterReferenceValue");return o===ie&&!Pt(r.sliceSerialize(f))?n(p):(e.enter("characterReferenceMarker"),e.consume(p),e.exit("characterReferenceMarker"),e.exit("characterReference"),t)}return o(p)&&i++<a?(e.consume(p),c):n(p)}}var wl={partial:true,tokenize:qp},jn={concrete:true,name:"codeFenced",tokenize:$p};function $p(e,t,n){let r=this,i={partial:true,tokenize:P},a=0,o=0,l;return s;function s(k){return u(k)}function u(k){let $=r.events[r.events.length-1];return a=$&&$[1].type==="linePrefix"?$[2].sliceSerialize($[1],true).length:0,l=k,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),c(k)}function c(k){return k===l?(o++,e.consume(k),c):o<3?n(k):(e.exit("codeFencedFenceSequence"),O(k)?D(e,p,"whitespace")(k):p(k))}function p(k){return k===null||I(k)?(e.exit("codeFencedFence"),r.interrupt?t(k):e.check(wl,y,M)(k)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),f(k))}function f(k){return k===null||I(k)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),p(k)):O(k)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),D(e,m,"whitespace")(k)):k===96&&k===l?n(k):(e.consume(k),f)}function m(k){return k===null||I(k)?p(k):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),d(k))}function d(k){return k===null||I(k)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),p(k)):k===96&&k===l?n(k):(e.consume(k),d)}function y(k){return e.attempt(i,M,w)(k)}function w(k){return e.enter("lineEnding"),e.consume(k),e.exit("lineEnding"),v}function v(k){return a>0&&O(k)?D(e,z,"linePrefix",a+1)(k):z(k)}function z(k){return k===null||I(k)?e.check(wl,y,M)(k):(e.enter("codeFlowValue"),S(k))}function S(k){return k===null||I(k)?(e.exit("codeFlowValue"),z(k)):(e.consume(k),S)}function M(k){return e.exit("codeFenced"),t(k)}function P(k,$,Y){let q=0;return x;function x(W){return k.enter("lineEnding"),k.consume(W),k.exit("lineEnding"),Q}function Q(W){return k.enter("codeFencedFence"),O(W)?D(k,K,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(W):K(W)}function K(W){return W===l?(k.enter("codeFencedFenceSequence"),T(W)):Y(W)}function T(W){return W===l?(q++,k.consume(W),T):q>=o?(k.exit("codeFencedFenceSequence"),O(W)?D(k,H,"whitespace")(W):H(W)):Y(W)}function H(W){return W===null||I(W)?(k.exit("codeFencedFence"),$(W)):Y(W)}}}function qp(e,t,n){let r=this;return i;function i(o){return o===null?n(o):(e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),a)}function a(o){return r.parser.lazy[r.now().line]?n(o):t(o)}}var on={name:"codeIndented",tokenize:Kp},Yp={partial:true,tokenize:Xp};function Kp(e,t,n){let r=this;return i;function i(u){return e.enter("codeIndented"),D(e,a,"linePrefix",5)(u)}function a(u){let c=r.events[r.events.length-1];return c&&c[1].type==="linePrefix"&&c[2].sliceSerialize(c[1],true).length>=4?o(u):n(u)}function o(u){return u===null?s(u):I(u)?e.attempt(Yp,o,s)(u):(e.enter("codeFlowValue"),l(u))}function l(u){return u===null||I(u)?(e.exit("codeFlowValue"),o(u)):(e.consume(u),l)}function s(u){return e.exit("codeIndented"),t(u)}}function Xp(e,t,n){let r=this;return i;function i(o){return r.parser.lazy[r.now().line]?n(o):I(o)?(e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),i):D(e,a,"linePrefix",5)(o)}function a(o){let l=r.events[r.events.length-1];return l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(o):I(o)?i(o):n(o)}}var ei={name:"codeText",previous:Jp,resolve:Gp,tokenize:Qp};function Gp(e){let t=e.length-4,n=3,r,i;if((e[n][1].type==="lineEnding"||e[n][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(r=n;++r<t;)if(e[r][1].type==="codeTextData"){e[n][1].type="codeTextPadding",e[t][1].type="codeTextPadding",n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!=="lineEnding"&&(i=r):(r===t||e[r][1].type==="lineEnding")&&(e[i][1].type="codeTextData",r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function Jp(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function Qp(e,t,n){let i=0,a,o;return l;function l(f){return e.enter("codeText"),e.enter("codeTextSequence"),s(f)}function s(f){return f===96?(e.consume(f),i++,s):(e.exit("codeTextSequence"),u(f))}function u(f){return f===null?n(f):f===32?(e.enter("space"),e.consume(f),e.exit("space"),u):f===96?(o=e.enter("codeTextSequence"),a=0,p(f)):I(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),u):(e.enter("codeTextData"),c(f))}function c(f){return f===null||f===32||f===96||I(f)?(e.exit("codeTextData"),u(f)):(e.consume(f),c)}function p(f){return f===96?(e.consume(f),a++,p):a===i?(e.exit("codeTextSequence"),e.exit("codeText"),t(f)):(o.type="codeTextData",c(f))}}var Hn=class{constructor(t){this.left=t?[...t]:[],this.right=[];}get(t){if(t<0||t>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+t+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return t<this.left.length?this.left[t]:this.right[this.right.length-t+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(t,n){let r=n??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(t,r):t>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-t+this.left.length).reverse():this.left.slice(t).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(t,n,r){let i=n||0;this.setCursor(Math.trunc(t));let a=this.right.splice(this.right.length-i,Number.POSITIVE_INFINITY);return r&&an(this.left,r),a.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(t){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(t);}pushMany(t){this.setCursor(Number.POSITIVE_INFINITY),an(this.left,t);}unshift(t){this.setCursor(0),this.right.push(t);}unshiftMany(t){this.setCursor(0),an(this.right,t.reverse());}setCursor(t){if(!(t===this.left.length||t>this.left.length&&this.right.length===0||t<0&&this.left.length===0))if(t<this.left.length){let n=this.left.splice(t,Number.POSITIVE_INFINITY);an(this.right,n.reverse());}else {let n=this.right.splice(this.left.length+this.right.length-t,Number.POSITIVE_INFINITY);an(this.left,n.reverse());}}};function an(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4;}function Vn(e){let t={},n=-1,r,i,a,o,l,s,u,c=new Hn(e);for(;++n<c.length;){for(;n in t;)n=t[n];if(r=c.get(n),n&&r[1].type==="chunkFlow"&&c.get(n-1)[1].type==="listItemPrefix"&&(s=r[1]._tokenizer.events,a=0,a<s.length&&s[a][1].type==="lineEndingBlank"&&(a+=2),a<s.length&&s[a][1].type==="content"))for(;++a<s.length&&s[a][1].type!=="content";)s[a][1].type==="chunkText"&&(s[a][1]._isInFirstContentOfListItem=true,a++);if(r[0]==="enter")r[1].contentType&&(Object.assign(t,Zp(c,n)),n=t[n],u=true);else if(r[1]._container){for(a=n,i=void 0;a--;)if(o=c.get(a),o[1].type==="lineEnding"||o[1].type==="lineEndingBlank")o[0]==="enter"&&(i&&(c.get(i)[1].type="lineEndingBlank"),o[1].type="lineEnding",i=a);else if(!(o[1].type==="linePrefix"||o[1].type==="listItemIndent"))break;i&&(r[1].end={...c.get(i)[1].start},l=c.slice(i,n),l.unshift(r),c.splice(i,n-i+1,l));}}return se(e,0,Number.POSITIVE_INFINITY,c.slice(0)),!u}function Zp(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,a=[],o=n._tokenizer;o||(o=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(o._contentTypeTextTrailing=true));let l=o.events,s=[],u={},c,p,f=-1,m=n,d=0,y=0,w=[y];for(;m;){for(;e.get(++i)[1]!==m;);a.push(i),m._tokenizer||(c=r.sliceStream(m),m.next||c.push(null),p&&o.defineSkip(m.start),m._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=true),o.write(c),m._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=void 0)),p=m,m=m.next;}for(m=n;++f<l.length;)l[f][0]==="exit"&&l[f-1][0]==="enter"&&l[f][1].type===l[f-1][1].type&&l[f][1].start.line!==l[f][1].end.line&&(y=f+1,w.push(y),m._tokenizer=void 0,m.previous=void 0,m=m.next);for(o.events=[],m?(m._tokenizer=void 0,m.previous=void 0):w.pop(),f=w.length;f--;){let v=l.slice(w[f],w[f+1]),z=a.pop();s.push([z,z+v.length-1]),e.splice(z,2,v);}for(s.reverse(),f=-1;++f<s.length;)u[d+s[f][0]]=d+s[f][1],d+=s[f][1]-s[f][0]-1;return u}var ti={resolve:tf,tokenize:nf},ef={partial:true,tokenize:rf};function tf(e){return Vn(e),e}function nf(e,t){let n;return r;function r(l){return e.enter("content"),n=e.enter("chunkContent",{contentType:"content"}),i(l)}function i(l){return l===null?a(l):I(l)?e.check(ef,o,a)(l):(e.consume(l),i)}function a(l){return e.exit("chunkContent"),e.exit("content"),t(l)}function o(l){return e.consume(l),e.exit("chunkContent"),n.next=e.enter("chunkContent",{contentType:"content",previous:n}),n=n.next,i}}function rf(e,t,n){let r=this;return i;function i(o){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),D(e,a,"linePrefix")}function a(o){if(o===null||I(o))return n(o);let l=r.events[r.events.length-1];return !r.parser.constructs.disable.null.includes("codeIndented")&&l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],true).length>=4?t(o):e.interrupt(r.parser.constructs.flow,n,t)(o)}}function Wn(e,t,n,r,i,a,o,l,s){let u=s||Number.POSITIVE_INFINITY,c=0;return p;function p(v){return v===60?(e.enter(r),e.enter(i),e.enter(a),e.consume(v),e.exit(a),f):v===null||v===32||v===41||ct(v)?n(v):(e.enter(r),e.enter(o),e.enter(l),e.enter("chunkString",{contentType:"string"}),y(v))}function f(v){return v===62?(e.enter(a),e.consume(v),e.exit(a),e.exit(i),e.exit(r),t):(e.enter(l),e.enter("chunkString",{contentType:"string"}),m(v))}function m(v){return v===62?(e.exit("chunkString"),e.exit(l),f(v)):v===null||v===60||I(v)?n(v):(e.consume(v),v===92?d:m)}function d(v){return v===60||v===62||v===92?(e.consume(v),m):m(v)}function y(v){return !c&&(v===null||v===41||X(v))?(e.exit("chunkString"),e.exit(l),e.exit(o),e.exit(r),t(v)):c<u&&v===40?(e.consume(v),c++,y):v===41?(e.consume(v),c--,y):v===null||v===32||v===40||ct(v)?n(v):(e.consume(v),v===92?w:y)}function w(v){return v===40||v===41||v===92?(e.consume(v),y):y(v)}}function $n(e,t,n,r,i,a){let o=this,l=0,s;return u;function u(m){return e.enter(r),e.enter(i),e.consume(m),e.exit(i),e.enter(a),c}function c(m){return l>999||m===null||m===91||m===93&&!s||m===94&&!l&&"_hiddenFootnoteSupport"in o.parser.constructs?n(m):m===93?(e.exit(a),e.enter(i),e.consume(m),e.exit(i),e.exit(r),t):I(m)?(e.enter("lineEnding"),e.consume(m),e.exit("lineEnding"),c):(e.enter("chunkString",{contentType:"string"}),p(m))}function p(m){return m===null||m===91||m===93||I(m)||l++>999?(e.exit("chunkString"),c(m)):(e.consume(m),s||(s=!O(m)),m===92?f:p)}function f(m){return m===91||m===92||m===93?(e.consume(m),l++,p):p(m)}}function qn(e,t,n,r,i,a){let o;return l;function l(f){return f===34||f===39||f===40?(e.enter(r),e.enter(i),e.consume(f),e.exit(i),o=f===40?41:f,s):n(f)}function s(f){return f===o?(e.enter(i),e.consume(f),e.exit(i),e.exit(r),t):(e.enter(a),u(f))}function u(f){return f===o?(e.exit(a),s(o)):f===null?n(f):I(f)?(e.enter("lineEnding"),e.consume(f),e.exit("lineEnding"),D(e,u,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),c(f))}function c(f){return f===o||f===null||I(f)?(e.exit("chunkString"),u(f)):(e.consume(f),f===92?p:c)}function p(f){return f===o||f===92?(e.consume(f),c):c(f)}}function ft(e,t){let n;return r;function r(i){return I(i)?(e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),n=true,r):O(i)?D(e,r,n?"linePrefix":"lineSuffix")(i):t(i)}}var ni={name:"definition",tokenize:af},of={partial:true,tokenize:lf};function af(e,t,n){let r=this,i;return a;function a(m){return e.enter("definition"),o(m)}function o(m){return $n.call(r,e,l,n,"definitionLabel","definitionLabelMarker","definitionLabelString")(m)}function l(m){return i=ye(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),m===58?(e.enter("definitionMarker"),e.consume(m),e.exit("definitionMarker"),s):n(m)}function s(m){return X(m)?ft(e,u)(m):u(m)}function u(m){return Wn(e,c,n,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(m)}function c(m){return e.attempt(of,p,p)(m)}function p(m){return O(m)?D(e,f,"whitespace")(m):f(m)}function f(m){return m===null||I(m)?(e.exit("definition"),r.parser.defined.push(i),t(m)):n(m)}}function lf(e,t,n){return r;function r(l){return X(l)?ft(e,i)(l):n(l)}function i(l){return qn(e,a,n,"definitionTitle","definitionTitleMarker","definitionTitleString")(l)}function a(l){return O(l)?D(e,o,"whitespace")(l):o(l)}function o(l){return l===null||I(l)?t(l):n(l)}}var ri={name:"hardBreakEscape",tokenize:sf};function sf(e,t,n){return r;function r(a){return e.enter("hardBreakEscape"),e.consume(a),i}function i(a){return I(a)?(e.exit("hardBreakEscape"),t(a)):n(a)}}var ii={name:"headingAtx",resolve:uf,tokenize:cf};function uf(e,t){let n=e.length-2,r=3,i,a;return e[r][1].type==="whitespace"&&(r+=2),n-2>r&&e[n][1].type==="whitespace"&&(n-=2),e[n][1].type==="atxHeadingSequence"&&(r===n-1||n-4>r&&e[n-2][1].type==="whitespace")&&(n-=r+1===n?2:4),n>r&&(i={type:"atxHeadingText",start:e[r][1].start,end:e[n][1].end},a={type:"chunkText",start:e[r][1].start,end:e[n][1].end,contentType:"text"},se(e,r,n-r+1,[["enter",i,t],["enter",a,t],["exit",a,t],["exit",i,t]])),e}function cf(e,t,n){let r=0;return i;function i(c){return e.enter("atxHeading"),a(c)}function a(c){return e.enter("atxHeadingSequence"),o(c)}function o(c){return c===35&&r++<6?(e.consume(c),o):c===null||X(c)?(e.exit("atxHeadingSequence"),l(c)):n(c)}function l(c){return c===35?(e.enter("atxHeadingSequence"),s(c)):c===null||I(c)?(e.exit("atxHeading"),t(c)):O(c)?D(e,l,"whitespace")(c):(e.enter("atxHeadingText"),u(c))}function s(c){return c===35?(e.consume(c),s):(e.exit("atxHeadingSequence"),l(c))}function u(c){return c===null||c===35||X(c)?(e.exit("atxHeadingText"),l(c)):(e.consume(c),u)}}var kl=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],oi=["pre","script","style","textarea"];var ai={concrete:true,name:"htmlFlow",resolveTo:mf,tokenize:df},pf={partial:true,tokenize:gf},ff={partial:true,tokenize:hf};function mf(e){let t=e.length;for(;t--&&!(e[t][0]==="enter"&&e[t][1].type==="htmlFlow"););return t>1&&e[t-2][1].type==="linePrefix"&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function df(e,t,n){let r=this,i,a,o,l,s;return u;function u(g){return c(g)}function c(g){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(g),p}function p(g){return g===33?(e.consume(g),f):g===47?(e.consume(g),a=true,y):g===63?(e.consume(g),i=3,r.interrupt?t:h):pe(g)?(e.consume(g),o=String.fromCharCode(g),w):n(g)}function f(g){return g===45?(e.consume(g),i=2,m):g===91?(e.consume(g),i=5,l=0,d):pe(g)?(e.consume(g),i=4,r.interrupt?t:h):n(g)}function m(g){return g===45?(e.consume(g),r.interrupt?t:h):n(g)}function d(g){let me="CDATA[";return g===me.charCodeAt(l++)?(e.consume(g),l===me.length?r.interrupt?t:K:d):n(g)}function y(g){return pe(g)?(e.consume(g),o=String.fromCharCode(g),w):n(g)}function w(g){if(g===null||g===47||g===62||X(g)){let me=g===47,Fe=o.toLowerCase();return !me&&!a&&oi.includes(Fe)?(i=1,r.interrupt?t(g):K(g)):kl.includes(o.toLowerCase())?(i=6,me?(e.consume(g),v):r.interrupt?t(g):K(g)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(g):a?z(g):S(g))}return g===45||ie(g)?(e.consume(g),o+=String.fromCharCode(g),w):n(g)}function v(g){return g===62?(e.consume(g),r.interrupt?t:K):n(g)}function z(g){return O(g)?(e.consume(g),z):x(g)}function S(g){return g===47?(e.consume(g),x):g===58||g===95||pe(g)?(e.consume(g),M):O(g)?(e.consume(g),S):x(g)}function M(g){return g===45||g===46||g===58||g===95||ie(g)?(e.consume(g),M):P(g)}function P(g){return g===61?(e.consume(g),k):O(g)?(e.consume(g),P):S(g)}function k(g){return g===null||g===60||g===61||g===62||g===96?n(g):g===34||g===39?(e.consume(g),s=g,$):O(g)?(e.consume(g),k):Y(g)}function $(g){return g===s?(e.consume(g),s=null,q):g===null||I(g)?n(g):(e.consume(g),$)}function Y(g){return g===null||g===34||g===39||g===47||g===60||g===61||g===62||g===96||X(g)?P(g):(e.consume(g),Y)}function q(g){return g===47||g===62||O(g)?S(g):n(g)}function x(g){return g===62?(e.consume(g),Q):n(g)}function Q(g){return g===null||I(g)?K(g):O(g)?(e.consume(g),Q):n(g)}function K(g){return g===45&&i===2?(e.consume(g),Z):g===60&&i===1?(e.consume(g),R):g===62&&i===4?(e.consume(g),ue):g===63&&i===3?(e.consume(g),h):g===93&&i===5?(e.consume(g),de):I(g)&&(i===6||i===7)?(e.exit("htmlFlowData"),e.check(pf,he,T)(g)):g===null||I(g)?(e.exit("htmlFlowData"),T(g)):(e.consume(g),K)}function T(g){return e.check(ff,H,he)(g)}function H(g){return e.enter("lineEnding"),e.consume(g),e.exit("lineEnding"),W}function W(g){return g===null||I(g)?T(g):(e.enter("htmlFlowData"),K(g))}function Z(g){return g===45?(e.consume(g),h):K(g)}function R(g){return g===47?(e.consume(g),o="",te):K(g)}function te(g){if(g===62){let me=o.toLowerCase();return oi.includes(me)?(e.consume(g),ue):K(g)}return pe(g)&&o.length<8?(e.consume(g),o+=String.fromCharCode(g),te):K(g)}function de(g){return g===93?(e.consume(g),h):K(g)}function h(g){return g===62?(e.consume(g),ue):g===45&&i===2?(e.consume(g),h):K(g)}function ue(g){return g===null||I(g)?(e.exit("htmlFlowData"),he(g)):(e.consume(g),ue)}function he(g){return e.exit("htmlFlow"),t(g)}}function hf(e,t,n){let r=this;return i;function i(o){return I(o)?(e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),a):n(o)}function a(o){return r.parser.lazy[r.now().line]?n(o):t(o)}}function gf(e,t,n){return r;function r(i){return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),e.attempt(Ne,t,n)}}var li={name:"htmlText",tokenize:yf};function yf(e,t,n){let r=this,i,a,o;return l;function l(h){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(h),s}function s(h){return h===33?(e.consume(h),u):h===47?(e.consume(h),P):h===63?(e.consume(h),S):pe(h)?(e.consume(h),Y):n(h)}function u(h){return h===45?(e.consume(h),c):h===91?(e.consume(h),a=0,d):pe(h)?(e.consume(h),z):n(h)}function c(h){return h===45?(e.consume(h),m):n(h)}function p(h){return h===null?n(h):h===45?(e.consume(h),f):I(h)?(o=p,R(h)):(e.consume(h),p)}function f(h){return h===45?(e.consume(h),m):p(h)}function m(h){return h===62?Z(h):h===45?f(h):p(h)}function d(h){let ue="CDATA[";return h===ue.charCodeAt(a++)?(e.consume(h),a===ue.length?y:d):n(h)}function y(h){return h===null?n(h):h===93?(e.consume(h),w):I(h)?(o=y,R(h)):(e.consume(h),y)}function w(h){return h===93?(e.consume(h),v):y(h)}function v(h){return h===62?Z(h):h===93?(e.consume(h),v):y(h)}function z(h){return h===null||h===62?Z(h):I(h)?(o=z,R(h)):(e.consume(h),z)}function S(h){return h===null?n(h):h===63?(e.consume(h),M):I(h)?(o=S,R(h)):(e.consume(h),S)}function M(h){return h===62?Z(h):S(h)}function P(h){return pe(h)?(e.consume(h),k):n(h)}function k(h){return h===45||ie(h)?(e.consume(h),k):$(h)}function $(h){return I(h)?(o=$,R(h)):O(h)?(e.consume(h),$):Z(h)}function Y(h){return h===45||ie(h)?(e.consume(h),Y):h===47||h===62||X(h)?q(h):n(h)}function q(h){return h===47?(e.consume(h),Z):h===58||h===95||pe(h)?(e.consume(h),x):I(h)?(o=q,R(h)):O(h)?(e.consume(h),q):Z(h)}function x(h){return h===45||h===46||h===58||h===95||ie(h)?(e.consume(h),x):Q(h)}function Q(h){return h===61?(e.consume(h),K):I(h)?(o=Q,R(h)):O(h)?(e.consume(h),Q):q(h)}function K(h){return h===null||h===60||h===61||h===62||h===96?n(h):h===34||h===39?(e.consume(h),i=h,T):I(h)?(o=K,R(h)):O(h)?(e.consume(h),K):(e.consume(h),H)}function T(h){return h===i?(e.consume(h),i=void 0,W):h===null?n(h):I(h)?(o=T,R(h)):(e.consume(h),T)}function H(h){return h===null||h===34||h===39||h===60||h===61||h===96?n(h):h===47||h===62||X(h)?q(h):(e.consume(h),H)}function W(h){return h===47||h===62||X(h)?q(h):n(h)}function Z(h){return h===62?(e.consume(h),e.exit("htmlTextData"),e.exit("htmlText"),t):n(h)}function R(h){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(h),e.exit("lineEnding"),te}function te(h){return O(h)?D(e,de,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(h):de(h)}function de(h){return e.enter("htmlTextData"),o(h)}}var mt={name:"labelEnd",resolveAll:wf,resolveTo:kf,tokenize:_f},vf={tokenize:zf},bf={tokenize:Sf},xf={tokenize:Cf};function wf(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){let i=r.type==="labelImage"?4:2;r.type="data",t+=i;}}return e.length!==n.length&&se(e,0,e.length,n),e}function kf(e,t){let n=e.length,r=0,i,a,o,l;for(;n--;)if(i=e[n][1],a){if(i.type==="link"||i.type==="labelLink"&&i._inactive)break;e[n][0]==="enter"&&i.type==="labelLink"&&(i._inactive=true);}else if(o){if(e[n][0]==="enter"&&(i.type==="labelImage"||i.type==="labelLink")&&!i._balanced&&(a=n,i.type!=="labelLink")){r=2;break}}else i.type==="labelEnd"&&(o=n);let s={type:e[a][1].type==="labelLink"?"link":"image",start:{...e[a][1].start},end:{...e[e.length-1][1].end}},u={type:"label",start:{...e[a][1].start},end:{...e[o][1].end}},c={type:"labelText",start:{...e[a+r+2][1].end},end:{...e[o-2][1].start}};return l=[["enter",s,t],["enter",u,t]],l=be(l,e.slice(a+1,a+r+3)),l=be(l,[["enter",c,t]]),l=be(l,Je(t.parser.constructs.insideSpan.null,e.slice(a+r+4,o-3),t)),l=be(l,[["exit",c,t],e[o-2],e[o-1],["exit",u,t]]),l=be(l,e.slice(o+1)),l=be(l,[["exit",s,t]]),se(e,a,e.length,l),e}function _f(e,t,n){let r=this,i=r.events.length,a,o;for(;i--;)if((r.events[i][1].type==="labelImage"||r.events[i][1].type==="labelLink")&&!r.events[i][1]._balanced){a=r.events[i][1];break}return l;function l(f){return a?a._inactive?p(f):(o=r.parser.defined.includes(ye(r.sliceSerialize({start:a.end,end:r.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(f),e.exit("labelMarker"),e.exit("labelEnd"),s):n(f)}function s(f){return f===40?e.attempt(vf,c,o?c:p)(f):f===91?e.attempt(bf,c,o?u:p)(f):o?c(f):p(f)}function u(f){return e.attempt(xf,c,p)(f)}function c(f){return t(f)}function p(f){return a._balanced=true,n(f)}}function zf(e,t,n){return r;function r(p){return e.enter("resource"),e.enter("resourceMarker"),e.consume(p),e.exit("resourceMarker"),i}function i(p){return X(p)?ft(e,a)(p):a(p)}function a(p){return p===41?c(p):Wn(e,o,l,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(p)}function o(p){return X(p)?ft(e,s)(p):c(p)}function l(p){return n(p)}function s(p){return p===34||p===39||p===40?qn(e,u,n,"resourceTitle","resourceTitleMarker","resourceTitleString")(p):c(p)}function u(p){return X(p)?ft(e,c)(p):c(p)}function c(p){return p===41?(e.enter("resourceMarker"),e.consume(p),e.exit("resourceMarker"),e.exit("resource"),t):n(p)}}function Sf(e,t,n){let r=this;return i;function i(l){return $n.call(r,e,a,o,"reference","referenceMarker","referenceString")(l)}function a(l){return r.parser.defined.includes(ye(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(l):n(l)}function o(l){return n(l)}}function Cf(e,t,n){return r;function r(a){return e.enter("reference"),e.enter("referenceMarker"),e.consume(a),e.exit("referenceMarker"),i}function i(a){return a===93?(e.enter("referenceMarker"),e.consume(a),e.exit("referenceMarker"),e.exit("reference"),t):n(a)}}var si={name:"labelStartImage",resolveAll:mt.resolveAll,tokenize:Ef};function Ef(e,t,n){let r=this;return i;function i(l){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(l),e.exit("labelImageMarker"),a}function a(l){return l===91?(e.enter("labelMarker"),e.consume(l),e.exit("labelMarker"),e.exit("labelImage"),o):n(l)}function o(l){return l===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(l):t(l)}}var ui={name:"labelStartLink",resolveAll:mt.resolveAll,tokenize:Af};function Af(e,t,n){let r=this;return i;function i(o){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(o),e.exit("labelMarker"),e.exit("labelLink"),a}function a(o){return o===94&&"_hiddenFootnoteSupport"in r.parser.constructs?n(o):t(o)}}var ln={name:"lineEnding",tokenize:If};function If(e,t){return n;function n(r){return e.enter("lineEnding"),e.consume(r),e.exit("lineEnding"),D(e,t,"linePrefix")}}var dt={name:"thematicBreak",tokenize:Tf};function Tf(e,t,n){let r=0,i;return a;function a(u){return e.enter("thematicBreak"),o(u)}function o(u){return i=u,l(u)}function l(u){return u===i?(e.enter("thematicBreakSequence"),s(u)):r>=3&&(u===null||I(u))?(e.exit("thematicBreak"),t(u)):n(u)}function s(u){return u===i?(e.consume(u),r++,s):(e.exit("thematicBreakSequence"),O(u)?D(e,l,"whitespace")(u):l(u))}}var ve={continuation:{tokenize:Rf},exit:Df,name:"list",tokenize:Mf},Pf={partial:true,tokenize:Ff},Lf={partial:true,tokenize:Nf};function Mf(e,t,n){let r=this,i=r.events[r.events.length-1],a=i&&i[1].type==="linePrefix"?i[2].sliceSerialize(i[1],true).length:0,o=0;return l;function l(m){let d=r.containerState.type||(m===42||m===43||m===45?"listUnordered":"listOrdered");if(d==="listUnordered"?!r.containerState.marker||m===r.containerState.marker:nn(m)){if(r.containerState.type||(r.containerState.type=d,e.enter(d,{_container:true})),d==="listUnordered")return e.enter("listItemPrefix"),m===42||m===45?e.check(dt,n,u)(m):u(m);if(!r.interrupt||m===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),s(m)}return n(m)}function s(m){return nn(m)&&++o<10?(e.consume(m),s):(!r.interrupt||o<2)&&(r.containerState.marker?m===r.containerState.marker:m===41||m===46)?(e.exit("listItemValue"),u(m)):n(m)}function u(m){return e.enter("listItemMarker"),e.consume(m),e.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||m,e.check(Ne,r.interrupt?n:c,e.attempt(Pf,f,p))}function c(m){return r.containerState.initialBlankLine=true,a++,f(m)}function p(m){return O(m)?(e.enter("listItemPrefixWhitespace"),e.consume(m),e.exit("listItemPrefixWhitespace"),f):n(m)}function f(m){return r.containerState.size=a+r.sliceSerialize(e.exit("listItemPrefix"),true).length,t(m)}}function Rf(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(Ne,i,a);function i(l){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,D(e,t,"listItemIndent",r.containerState.size+1)(l)}function a(l){return r.containerState.furtherBlankLines||!O(l)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,o(l)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(Lf,t,o)(l))}function o(l){return r.containerState._closeFlow=true,r.interrupt=void 0,D(e,e.attempt(ve,t,n),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(l)}}function Nf(e,t,n){let r=this;return D(e,i,"listItemIndent",r.containerState.size+1);function i(a){let o=r.events[r.events.length-1];return o&&o[1].type==="listItemIndent"&&o[2].sliceSerialize(o[1],true).length===r.containerState.size?t(a):n(a)}}function Df(e){e.exit(this.containerState.type);}function Ff(e,t,n){let r=this;return D(e,i,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function i(a){let o=r.events[r.events.length-1];return !O(a)&&o&&o[1].type==="listItemPrefixWhitespace"?t(a):n(a)}}var Yn={name:"setextUnderline",resolveTo:Of,tokenize:Uf};function Of(e,t){let n=e.length,r,i,a;for(;n--;)if(e[n][0]==="enter"){if(e[n][1].type==="content"){r=n;break}e[n][1].type==="paragraph"&&(i=n);}else e[n][1].type==="content"&&e.splice(n,1),!a&&e[n][1].type==="definition"&&(a=n);let o={type:"setextHeading",start:{...e[r][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",a?(e.splice(i,0,["enter",o,t]),e.splice(a+1,0,["exit",e[r][1],t]),e[r][1].end={...e[a][1].end}):e[r][1]=o,e.push(["exit",o,t]),e}function Uf(e,t,n){let r=this,i;return a;function a(u){let c=r.events.length,p;for(;c--;)if(r.events[c][1].type!=="lineEnding"&&r.events[c][1].type!=="linePrefix"&&r.events[c][1].type!=="content"){p=r.events[c][1].type==="paragraph";break}return !r.parser.lazy[r.now().line]&&(r.interrupt||p)?(e.enter("setextHeadingLine"),i=u,o(u)):n(u)}function o(u){return e.enter("setextHeadingLineSequence"),l(u)}function l(u){return u===i?(e.consume(u),l):(e.exit("setextHeadingLineSequence"),O(u)?D(e,s,"lineSuffix")(u):s(u))}function s(u){return u===null||I(u)?(e.exit("setextHeadingLine"),t(u)):n(u)}}var _l={tokenize:Bf};function Bf(e){let t=this,n=e.attempt(Ne,r,e.attempt(this.parser.constructs.flowInitial,i,D(e,e.attempt(this.parser.constructs.flow,i,e.attempt(ti,i)),"linePrefix")));return n;function r(a){if(a===null){e.consume(a);return}return e.enter("lineEndingBlank"),e.consume(a),e.exit("lineEndingBlank"),t.currentConstruct=void 0,n}function i(a){if(a===null){e.consume(a);return}return e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),t.currentConstruct=void 0,n}}var zl={resolveAll:Al()},Sl=El("string"),Cl=El("text");function El(e){return {resolveAll:Al(e==="text"?jf:void 0),tokenize:t};function t(n){let r=this,i=this.parser.constructs[e],a=n.attempt(i,o,l);return o;function o(c){return u(c)?a(c):l(c)}function l(c){if(c===null){n.consume(c);return}return n.enter("data"),n.consume(c),s}function s(c){return u(c)?(n.exit("data"),a(c)):(n.consume(c),s)}function u(c){if(c===null)return  true;let p=i[c],f=-1;if(p)for(;++f<p.length;){let m=p[f];if(!m.previous||m.previous.call(r,r.previous))return  true}return  false}}}function Al(e){return t;function t(n,r){let i=-1,a;for(;++i<=n.length;)a===void 0?n[i]&&n[i][1].type==="data"&&(a=i,i++):(!n[i]||n[i][1].type!=="data")&&(i!==a+2&&(n[a][1].end=n[i-1][1].end,n.splice(a+2,i-a-2),i=a+2),a=void 0);return e?e(n,r):n}}function jf(e,t){let n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type==="lineEnding")&&e[n-1][1].type==="data"){let r=e[n-1][1],i=t.sliceStream(r),a=i.length,o=-1,l=0,s;for(;a--;){let u=i[a];if(typeof u=="string"){for(o=u.length;u.charCodeAt(o-1)===32;)l++,o--;if(o)break;o=-1;}else if(u===-2)s=true,l++;else if(u!==-1){a++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(l=0),l){let u={type:n===e.length||s||l<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:a?o:r.start._bufferIndex+o,_index:r.start._index+a,line:r.end.line,column:r.end.column-l,offset:r.end.offset-l},end:{...r.end}};r.end={...u.start},r.start.offset===r.end.offset?Object.assign(r,u):(e.splice(n,0,["enter",u,t],["exit",u,t]),n+=2);}n++;}return e}var ci={};go(ci,{attentionMarkers:()=>Xf,contentInitial:()=>Vf,disable:()=>Gf,document:()=>Hf,flow:()=>$f,flowInitial:()=>Wf,insideSpan:()=>Kf,string:()=>qf,text:()=>Yf});var Hf={42:ve,43:ve,45:ve,48:ve,49:ve,50:ve,51:ve,52:ve,53:ve,54:ve,55:ve,56:ve,57:ve,62:On},Vf={91:ni},Wf={[-2]:on,[-1]:on,32:on},$f={35:ii,42:dt,45:[Yn,dt],60:ai,61:Yn,95:dt,96:jn,126:jn},qf={38:Bn,92:Un},Yf={[-5]:ln,[-4]:ln,[-3]:ln,33:si,38:Bn,42:rn,60:[Zr,li],91:ui,92:[ri,Un],93:mt,95:rn,96:ei},Kf={null:[rn,zl]},Xf={null:[42,95]},Gf={null:[]};function Il(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},a=[],o=[],l=[],u={attempt:q($),check:q(Y),consume:M,enter:P,exit:k,interrupt:q(Y,{interrupt:true})},c={code:null,containerState:{},defineSkip:v,events:[],now:w,parser:e,previous:null,sliceSerialize:d,sliceStream:y,write:m},p=t.tokenize.call(c,u);return t.resolveAll&&a.push(t),c;function m(T){return o=be(o,T),z(),o[o.length-1]!==null?[]:(x(t,0),c.events=Je(a,c.events,c),c.events)}function d(T,H){return Qf(y(T),H)}function y(T){return Jf(o,T)}function w(){let{_bufferIndex:T,_index:H,line:W,column:Z,offset:R}=r;return {_bufferIndex:T,_index:H,line:W,column:Z,offset:R}}function v(T){i[T.line]=T.column,K();}function z(){let T;for(;r._index<o.length;){let H=o[r._index];if(typeof H=="string")for(T=r._index,r._bufferIndex<0&&(r._bufferIndex=0);r._index===T&&r._bufferIndex<H.length;)S(H.charCodeAt(r._bufferIndex));else S(H);}}function S(T){p=p(T);}function M(T){I(T)?(r.line++,r.column=1,r.offset+=T===-3?2:1,K()):T!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===o[r._index].length&&(r._bufferIndex=-1,r._index++)),c.previous=T;}function P(T,H){let W=H||{};return W.type=T,W.start=w(),c.events.push(["enter",W,c]),l.push(W),W}function k(T){let H=l.pop();return H.end=w(),c.events.push(["exit",H,c]),H}function $(T,H){x(T,H.from);}function Y(T,H){H.restore();}function q(T,H){return W;function W(Z,R,te){let de,h,ue,he;return Array.isArray(Z)?me(Z):"tokenize"in Z?me([Z]):g(Z);function g(ce){return Oe;function Oe(Ae){let Ue=Ae!==null&&ce[Ae],E=Ae!==null&&ce.null,F=[...Array.isArray(Ue)?Ue:Ue?[Ue]:[],...Array.isArray(E)?E:E?[E]:[]];return me(F)(Ae)}}function me(ce){return de=ce,h=0,ce.length===0?te:Fe(ce[h])}function Fe(ce){return Oe;function Oe(Ae){return he=Q(),ue=ce,ce.partial||(c.currentConstruct=ce),ce.name&&c.parser.constructs.disable.null.includes(ce.name)?xt():ce.tokenize.call(H?Object.assign(Object.create(c),H):c,u,Ut,xt)(Ae)}}function Ut(ce){return T(ue,he),R}function xt(ce){return he.restore(),++h<de.length?Fe(de[h]):te}}}function x(T,H){T.resolveAll&&!a.includes(T)&&a.push(T),T.resolve&&se(c.events,H,c.events.length-H,T.resolve(c.events.slice(H),c)),T.resolveTo&&(c.events=T.resolveTo(c.events,c));}function Q(){let T=w(),H=c.previous,W=c.currentConstruct,Z=c.events.length,R=Array.from(l);return {from:Z,restore:te};function te(){r=T,c.previous=H,c.currentConstruct=W,c.events.length=Z,l=R,K();}}function K(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1);}}function Jf(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,a=t.end._bufferIndex,o;if(n===i)o=[e[n].slice(r,a)];else {if(o=e.slice(n,i),r>-1){let l=o[0];typeof l=="string"?o[0]=l.slice(r):o.shift();}a>0&&o.push(e[i].slice(0,a));}return o}function Qf(e,t){let n=-1,r=[],i;for(;++n<e.length;){let a=e[n],o;if(typeof a=="string")o=a;else switch(a){case  -5:{o="\r";break}case  -4:{o=`
`;break}case  -3:{o=`\r
`;break}case  -2:{o=t?" ":"	";break}case  -1:{if(!t&&i)continue;o=" ";break}default:o=String.fromCharCode(a);}i=a===-2,r.push(o);}return r.join("")}function pi(e){let r={constructs:Dn([ci,...(e||{}).extensions||[]]),content:i(yl),defined:[],document:i(bl),flow:i(_l),lazy:{},string:i(Sl),text:i(Cl)};return r;function i(a){return o;function o(l){return Il(r,a,l)}}}function fi(e){for(;!Vn(e););return e}var Tl=/[\0\t\n\r]/g;function mi(){let e=1,t="",n=true,r;return i;function i(a,o,l){let s=[],u,c,p,f,m;for(a=t+(typeof a=="string"?a.toString():new TextDecoder(o||void 0).decode(a)),p=0,t="",n&&(a.charCodeAt(0)===65279&&p++,n=void 0);p<a.length;){if(Tl.lastIndex=p,u=Tl.exec(a),f=u&&u.index!==void 0?u.index:a.length,m=a.charCodeAt(f),!u){t=a.slice(p);break}if(m===10&&p===f&&r)s.push(-3),r=void 0;else switch(r&&(s.push(-5),r=void 0),p<f&&(s.push(a.slice(p,f)),e+=f-p),m){case 0:{s.push(65533),e++;break}case 9:{for(c=Math.ceil(e/4)*4,s.push(-2);e++<c;)s.push(-1);break}case 10:{s.push(-4),e=1;break}default:r=true,e=1;}p=f+1;}return l&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var Zf=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function Pl(e){return e.replace(Zf,em)}function em(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let i=n.charCodeAt(1),a=i===120||i===88;return Fn(n.slice(a?2:1),a?16:10)}return Pt(n)||e}var Ml={}.hasOwnProperty;function di(e,t,n){return t&&typeof t=="object"&&(n=t,t=void 0),tm(n)(fi(pi(n).document().write(mi()(e,t,true))))}function tm(e){let t={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:a(xe),autolinkProtocol:q,autolinkEmail:q,atxHeading:a(N),blockQuote:a(Ae),characterEscape:q,characterReference:q,codeFenced:a(Ue),codeFencedFenceInfo:o,codeFencedFenceMeta:o,codeIndented:a(Ue,o),codeText:a(E,o),codeTextData:q,data:q,codeFlowValue:q,definition:a(F),definitionDestinationString:o,definitionLabelString:o,definitionTitleString:o,emphasis:a(U),hardBreakEscape:a(ee),hardBreakTrailing:a(ee),htmlFlow:a(oe,o),htmlFlowData:q,htmlText:a(oe,o),htmlTextData:q,image:a(Le),label:o,link:a(xe),listItem:a(Bt),listItemValue:f,listOrdered:a(wt,p),listUnordered:a(wt),paragraph:a(jt),reference:g,referenceString:o,resourceDestinationString:o,resourceTitleString:o,setextHeading:a(N),strong:a(Ht),thematicBreak:a(nt)},exit:{atxHeading:s(),atxHeadingSequence:P,autolink:s(),autolinkEmail:Oe,autolinkProtocol:ce,blockQuote:s(),characterEscapeValue:x,characterReferenceMarkerHexadecimal:Fe,characterReferenceMarkerNumeric:Fe,characterReferenceValue:Ut,characterReference:xt,codeFenced:s(w),codeFencedFence:y,codeFencedFenceInfo:m,codeFencedFenceMeta:d,codeFlowValue:x,codeIndented:s(v),codeText:s(W),codeTextData:x,data:x,definition:s(),definitionDestinationString:M,definitionLabelString:z,definitionTitleString:S,emphasis:s(),hardBreakEscape:s(K),hardBreakTrailing:s(K),htmlFlow:s(T),htmlFlowData:x,htmlText:s(H),htmlTextData:x,image:s(R),label:de,labelText:te,lineEnding:Q,link:s(Z),listItem:s(),listOrdered:s(),listUnordered:s(),paragraph:s(),referenceString:me,resourceDestinationString:h,resourceTitleString:ue,resource:he,setextHeading:s(Y),setextHeadingLineSequence:$,setextHeadingText:k,strong:s(),thematicBreak:s()}};Rl(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(_){let A={type:"root",children:[]},L={stack:[A],tokenStack:[],config:t,enter:l,exit:u,buffer:o,resume:c,data:n},B=[],G=-1;for(;++G<_.length;)if(_[G][1].type==="listOrdered"||_[G][1].type==="listUnordered")if(_[G][0]==="enter")B.push(G);else {let we=B.pop();G=i(_,we,G);}for(G=-1;++G<_.length;){let we=t[_[G][0]];Ml.call(we,_[G][1].type)&&we[_[G][1].type].call(Object.assign({sliceSerialize:_[G][2].sliceSerialize},L),_[G][1]);}if(L.tokenStack.length>0){let we=L.tokenStack[L.tokenStack.length-1];(we[1]||Ll).call(L,void 0,we[0]);}for(A.position={start:Qe(_.length>0?_[0][1].start:{line:1,column:1,offset:0}),end:Qe(_.length>0?_[_.length-2][1].end:{line:1,column:1,offset:0})},G=-1;++G<t.transforms.length;)A=t.transforms[G](A)||A;return A}function i(_,A,L){let B=A-1,G=-1,we=false,Be,Se,Vt,Wt;for(;++B<=L;){let _e=_[B];switch(_e[1].type){case "listUnordered":case "listOrdered":case "blockQuote":{_e[0]==="enter"?G++:G--,Wt=void 0;break}case "lineEndingBlank":{_e[0]==="enter"&&(Be&&!Wt&&!G&&!Vt&&(Vt=B),Wt=void 0);break}case "linePrefix":case "listItemValue":case "listItemMarker":case "listItemPrefix":case "listItemPrefixWhitespace":break;default:Wt=void 0;}if(!G&&_e[0]==="enter"&&_e[1].type==="listItemPrefix"||G===-1&&_e[0]==="exit"&&(_e[1].type==="listUnordered"||_e[1].type==="listOrdered")){if(Be){let kt=B;for(Se=void 0;kt--;){let je=_[kt];if(je[1].type==="lineEnding"||je[1].type==="lineEndingBlank"){if(je[0]==="exit")continue;Se&&(_[Se][1].type="lineEndingBlank",we=true),je[1].type="lineEnding",Se=kt;}else if(!(je[1].type==="linePrefix"||je[1].type==="blockQuotePrefix"||je[1].type==="blockQuotePrefixWhitespace"||je[1].type==="blockQuoteMarker"||je[1].type==="listItemIndent"))break}Vt&&(!Se||Vt<Se)&&(Be._spread=true),Be.end=Object.assign({},Se?_[Se][1].start:_e[1].end),_.splice(Se||B,0,["exit",Be,_e[2]]),B++,L++;}if(_e[1].type==="listItemPrefix"){let kt={type:"listItem",_spread:false,start:Object.assign({},_e[1].start),end:void 0};Be=kt,_.splice(B,0,["enter",kt,_e[2]]),B++,L++,Vt=void 0,Wt=true;}}}return _[A][1]._spread=we,L}function a(_,A){return L;function L(B){l.call(this,_(B),B),A&&A.call(this,B);}}function o(){this.stack.push({type:"fragment",children:[]});}function l(_,A,L){this.stack[this.stack.length-1].children.push(_),this.stack.push(_),this.tokenStack.push([A,L||void 0]),_.position={start:Qe(A.start),end:void 0};}function s(_){return A;function A(L){_&&_.call(this,L),u.call(this,L);}}function u(_,A){let L=this.stack.pop(),B=this.tokenStack.pop();if(B)B[0].type!==_.type&&(A?A.call(this,_,B[0]):(B[1]||Ll).call(this,_,B[0]));else throw new Error("Cannot close `"+_.type+"` ("+Xe({start:_.start,end:_.end})+"): it\u2019s not open");L.position.end=Qe(_.end);}function c(){return ut(this.stack.pop())}function p(){this.data.expectingFirstListItemValue=true;}function f(_){if(this.data.expectingFirstListItemValue){let A=this.stack[this.stack.length-2];A.start=Number.parseInt(this.sliceSerialize(_),10),this.data.expectingFirstListItemValue=void 0;}}function m(){let _=this.resume(),A=this.stack[this.stack.length-1];A.lang=_;}function d(){let _=this.resume(),A=this.stack[this.stack.length-1];A.meta=_;}function y(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=true);}function w(){let _=this.resume(),A=this.stack[this.stack.length-1];A.value=_.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0;}function v(){let _=this.resume(),A=this.stack[this.stack.length-1];A.value=_.replace(/(\r?\n|\r)$/g,"");}function z(_){let A=this.resume(),L=this.stack[this.stack.length-1];L.label=A,L.identifier=ye(this.sliceSerialize(_)).toLowerCase();}function S(){let _=this.resume(),A=this.stack[this.stack.length-1];A.title=_;}function M(){let _=this.resume(),A=this.stack[this.stack.length-1];A.url=_;}function P(_){let A=this.stack[this.stack.length-1];if(!A.depth){let L=this.sliceSerialize(_).length;A.depth=L;}}function k(){this.data.setextHeadingSlurpLineEnding=true;}function $(_){let A=this.stack[this.stack.length-1];A.depth=this.sliceSerialize(_).codePointAt(0)===61?1:2;}function Y(){this.data.setextHeadingSlurpLineEnding=void 0;}function q(_){let L=this.stack[this.stack.length-1].children,B=L[L.length-1];(!B||B.type!=="text")&&(B=tt(),B.position={start:Qe(_.start),end:void 0},L.push(B)),this.stack.push(B);}function x(_){let A=this.stack.pop();A.value+=this.sliceSerialize(_),A.position.end=Qe(_.end);}function Q(_){let A=this.stack[this.stack.length-1];if(this.data.atHardBreak){let L=A.children[A.children.length-1];L.position.end=Qe(_.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(A.type)&&(q.call(this,_),x.call(this,_));}function K(){this.data.atHardBreak=true;}function T(){let _=this.resume(),A=this.stack[this.stack.length-1];A.value=_;}function H(){let _=this.resume(),A=this.stack[this.stack.length-1];A.value=_;}function W(){let _=this.resume(),A=this.stack[this.stack.length-1];A.value=_;}function Z(){let _=this.stack[this.stack.length-1];if(this.data.inReference){let A=this.data.referenceType||"shortcut";_.type+="Reference",_.referenceType=A,delete _.url,delete _.title;}else delete _.identifier,delete _.label;this.data.referenceType=void 0;}function R(){let _=this.stack[this.stack.length-1];if(this.data.inReference){let A=this.data.referenceType||"shortcut";_.type+="Reference",_.referenceType=A,delete _.url,delete _.title;}else delete _.identifier,delete _.label;this.data.referenceType=void 0;}function te(_){let A=this.sliceSerialize(_),L=this.stack[this.stack.length-2];L.label=Pl(A),L.identifier=ye(A).toLowerCase();}function de(){let _=this.stack[this.stack.length-1],A=this.resume(),L=this.stack[this.stack.length-1];if(this.data.inReference=true,L.type==="link"){let B=_.children;L.children=B;}else L.alt=A;}function h(){let _=this.resume(),A=this.stack[this.stack.length-1];A.url=_;}function ue(){let _=this.resume(),A=this.stack[this.stack.length-1];A.title=_;}function he(){this.data.inReference=void 0;}function g(){this.data.referenceType="collapsed";}function me(_){let A=this.resume(),L=this.stack[this.stack.length-1];L.label=A,L.identifier=ye(this.sliceSerialize(_)).toLowerCase(),this.data.referenceType="full";}function Fe(_){this.data.characterReferenceType=_.type;}function Ut(_){let A=this.sliceSerialize(_),L=this.data.characterReferenceType,B;L?(B=Fn(A,L==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):B=Pt(A);let G=this.stack[this.stack.length-1];G.value+=B;}function xt(_){let A=this.stack.pop();A.position.end=Qe(_.end);}function ce(_){x.call(this,_);let A=this.stack[this.stack.length-1];A.url=this.sliceSerialize(_);}function Oe(_){x.call(this,_);let A=this.stack[this.stack.length-1];A.url="mailto:"+this.sliceSerialize(_);}function Ae(){return {type:"blockquote",children:[]}}function Ue(){return {type:"code",lang:null,meta:null,value:""}}function E(){return {type:"inlineCode",value:""}}function F(){return {type:"definition",identifier:"",label:null,title:null,url:""}}function U(){return {type:"emphasis",children:[]}}function N(){return {type:"heading",depth:0,children:[]}}function ee(){return {type:"break"}}function oe(){return {type:"html",value:""}}function Le(){return {type:"image",title:null,url:"",alt:null}}function xe(){return {type:"link",title:null,url:"",children:[]}}function wt(_){return {type:"list",ordered:_.type==="listOrdered",start:null,spread:_._spread,children:[]}}function Bt(_){return {type:"listItem",spread:_._spread,checked:null,children:[]}}function jt(){return {type:"paragraph",children:[]}}function Ht(){return {type:"strong",children:[]}}function tt(){return {type:"text",value:""}}function nt(){return {type:"thematicBreak"}}}function Qe(e){return {line:e.line,column:e.column,offset:e.offset}}function Rl(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?Rl(e,r):nm(e,r);}}function nm(e,t){let n;for(n in t)if(Ml.call(t,n))switch(n){case "canContainEols":{let r=t[n];r&&e[n].push(...r);break}case "transforms":{let r=t[n];r&&e[n].push(...r);break}case "enter":case "exit":{let r=t[n];r&&Object.assign(e[n],r);break}}}function Ll(e,t){throw e?new Error("Cannot close `"+e.type+"` ("+Xe({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+Xe({start:t.start,end:t.end})+") is open"):new Error("Cannot close document, a token (`"+t.type+"`, "+Xe({start:t.start,end:t.end})+") is still open")}function Kn(e){let t=this;t.parser=n;function n(r){return di(r,{...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})}}function Nl(e,t){let n={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),true)};return e.patch(t,n),e.applyData(t,n)}function Dl(e,t){let n={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:"text",value:`
`}]}function Fl(e,t){let n=t.value?t.value+`
`:"",r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=["language-"+i[0]]);let a={type:"element",tagName:"code",properties:r,children:[{type:"text",value:n}]};return t.meta&&(a.data={meta:t.meta}),e.patch(t,a),a=e.applyData(t,a),a={type:"element",tagName:"pre",properties:{},children:[a]},e.patch(t,a),a}function Ol(e,t){let n={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Ul(e,t){let n={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Bl(e,t){let n=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=String(t.identifier).toUpperCase(),i=Ee(r.toLowerCase()),a=e.footnoteOrder.indexOf(r),o,l=e.footnoteCounts.get(r);l===void 0?(l=0,e.footnoteOrder.push(r),o=e.footnoteOrder.length):o=a+1,l+=1,e.footnoteCounts.set(r,l);let s={type:"element",tagName:"a",properties:{href:"#"+n+"fn-"+i,id:n+"fnref-"+i+(l>1?"-"+l:""),dataFootnoteRef:true,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(o)}]};e.patch(t,s);let u={type:"element",tagName:"sup",properties:{},children:[s]};return e.patch(t,u),e.applyData(t,u)}function jl(e,t){let n={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Hl(e,t){if(e.options.allowDangerousHtml){let n={type:"raw",value:t.value};return e.patch(t,n),e.applyData(t,n)}}function Xn(e,t){let n=t.referenceType,r="]";if(n==="collapsed"?r+="[]":n==="full"&&(r+="["+(t.label||t.identifier)+"]"),t.type==="imageReference")return [{type:"text",value:"!["+t.alt+r}];let i=e.all(t),a=i[0];a&&a.type==="text"?a.value="["+a.value:i.unshift({type:"text",value:"["});let o=i[i.length-1];return o&&o.type==="text"?o.value+=r:i.push({type:"text",value:r}),i}function Vl(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Xn(e,t);let i={src:Ee(r.url||""),alt:t.alt};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:"element",tagName:"img",properties:i,children:[]};return e.patch(t,a),e.applyData(t,a)}function Wl(e,t){let n={src:Ee(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"img",properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function $l(e,t){let n={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,n);let r={type:"element",tagName:"code",properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function ql(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Xn(e,t);let i={href:Ee(r.url||"")};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:"element",tagName:"a",properties:i,children:e.all(t)};return e.patch(t,a),e.applyData(t,a)}function Yl(e,t){let n={href:Ee(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:"element",tagName:"a",properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Kl(e,t,n){let r=e.all(t),i=n?rm(n):Xl(t),a={},o=[];if(typeof t.checked=="boolean"){let c=r[0],p;c&&c.type==="element"&&c.tagName==="p"?p=c:(p={type:"element",tagName:"p",properties:{},children:[]},r.unshift(p)),p.children.length>0&&p.children.unshift({type:"text",value:" "}),p.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:true},children:[]}),a.className=["task-list-item"];}let l=-1;for(;++l<r.length;){let c=r[l];(i||l!==0||c.type!=="element"||c.tagName!=="p")&&o.push({type:"text",value:`
`}),c.type==="element"&&c.tagName==="p"&&!i?o.push(...c.children):o.push(c);}let s=r[r.length-1];s&&(i||s.type!=="element"||s.tagName!=="p")&&o.push({type:"text",value:`
`});let u={type:"element",tagName:"li",properties:a,children:o};return e.patch(t,u),e.applyData(t,u)}function rm(e){let t=false;if(e.type==="list"){t=e.spread||false;let n=e.children,r=-1;for(;!t&&++r<n.length;)t=Xl(n[r]);}return t}function Xl(e){let t=e.spread;return t??e.children.length>1}function Gl(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start=="number"&&t.start!==1&&(n.start=t.start);++i<r.length;){let o=r[i];if(o.type==="element"&&o.tagName==="li"&&o.properties&&Array.isArray(o.properties.className)&&o.properties.className.includes("task-list-item")){n.className=["contains-task-list"];break}}let a={type:"element",tagName:t.ordered?"ol":"ul",properties:n,children:e.wrap(r,true)};return e.patch(t,a),e.applyData(t,a)}function Jl(e,t){let n={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Ql(e,t){let n={type:"root",children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function Zl(e,t){let n={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function es(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let o={type:"element",tagName:"thead",properties:{},children:e.wrap([r],true)};e.patch(t.children[0],o),i.push(o);}if(n.length>0){let o={type:"element",tagName:"tbody",properties:{},children:e.wrap(n,true)},l=Tt(t.children[1]),s=Nn(t.children[t.children.length-1]);l&&s&&(o.position={start:l,end:s}),i.push(o);}let a={type:"element",tagName:"table",properties:{},children:e.wrap(i,true)};return e.patch(t,a),e.applyData(t,a)}function ts(e,t,n){let r=n?n.children:void 0,a=(r?r.indexOf(t):1)===0?"th":"td",o=n&&n.type==="table"?n.align:void 0,l=o?o.length:t.children.length,s=-1,u=[];for(;++s<l;){let p=t.children[s],f={},m=o?o[s]:void 0;m&&(f.align=m);let d={type:"element",tagName:a,properties:f,children:[]};p&&(d.children=e.all(p),e.patch(p,d),d=e.applyData(p,d)),u.push(d);}let c={type:"element",tagName:"tr",properties:{},children:e.wrap(u,true)};return e.patch(t,c),e.applyData(t,c)}function ns(e,t){let n={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function is(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,a=[];for(;r;)a.push(rs(t.slice(i,r.index),i>0,true),r[0]),i=r.index+r[0].length,r=n.exec(t);return a.push(rs(t.slice(i),i>0,false)),a.join("")}function rs(e,t,n){let r=0,i=e.length;if(t){let a=e.codePointAt(r);for(;a===9||a===32;)r++,a=e.codePointAt(r);}if(n){let a=e.codePointAt(i-1);for(;a===9||a===32;)i--,a=e.codePointAt(i-1);}return i>r?e.slice(r,i):""}function os(e,t){let n={type:"text",value:is(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function as(e,t){let n={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var ls={blockquote:Nl,break:Dl,code:Fl,delete:Ol,emphasis:Ul,footnoteReference:Bl,heading:jl,html:Hl,imageReference:Vl,image:Wl,inlineCode:$l,linkReference:ql,link:Yl,listItem:Kl,list:Gl,paragraph:Jl,root:Ql,strong:Zl,table:es,tableCell:ns,tableRow:ts,text:os,thematicBreak:as,toml:Gn,yaml:Gn,definition:Gn,footnoteDefinition:Gn};function Gn(){}var{defineProperty:lm}=Object,ms=typeof self=="object"?self:globalThis,ss=(e,t)=>{switch(e){case "Function":case "SharedWorker":case "Worker":case "eval":case "setInterval":case "setTimeout":throw new TypeError("unable to deserialize "+e)}return new ms[e](t)},sm=(e,t)=>{let n=(i,a)=>(e.set(a,i),i),r=i=>{if(e.has(i))return e.get(i);let[a,o]=t[i];switch(a){case 0:case  -1:return n(o,i);case 1:{let l=n([],i);for(let s of o)l.push(r(s));return l}case 2:{let l=n({},i);for(let[s,u]of o){let c=r(s),p=r(u);c==="__proto__"?lm(l,c,{value:p,configurable:true,enumerable:true,writable:true}):l[c]=p;}return l}case 3:return n(new Date(o),i);case 4:{let{source:l,flags:s}=o;return n(new RegExp(l,s),i)}case 5:{let l=n(new Map,i);for(let[s,u]of o)l.set(r(s),r(u));return l}case 6:{let l=n(new Set,i);for(let s of o)l.add(r(s));return l}case 7:{let{name:l,message:s}=o;return n(typeof ms[l]=="function"?ss(l,s):new Error(s),i)}case 8:return n(BigInt(o),i);case "BigInt":return n(Object(BigInt(o)),i);case "ArrayBuffer":return n(new Uint8Array(o).buffer,o);case "DataView":{let{buffer:l}=new Uint8Array(o);return n(new DataView(l),o)}case "-0":return  -0}return n(ss(a,o),i)};return r},yi=e=>sm(new Map,e)(0);var ht="",{toString:um}={},{keys:cm,is:pm}=Object,sn=e=>{let t=typeof e;if(t!=="object"||!e)return [0,t];let n=um.call(e).slice(8,-1);switch(n){case "Array":return [1,ht];case "Object":return [2,ht];case "Date":return [3,ht];case "RegExp":return [4,ht];case "Map":return [5,ht];case "Set":return [6,ht];case "DataView":return [1,n]}return n.includes("Array")?[1,n]:e instanceof Error?[7,e.name||"Error"]:[2,n]},Qn=([e,t])=>e===0&&(t==="function"||t==="symbol"),fm=(e,t,n,r)=>{let i=(o,l)=>{let s=r.push(o)-1;return n.set(l,s),s},a=o=>{if(n.has(o))return n.get(o);let[l,s]=sn(o);switch(l){case 0:{let c=o;switch(s){case "bigint":l=8,c=o.toString();break;case "number":if(!o&&pm(o,-0))return r.push(["-0"])-1;break;case "function":case "symbol":if(e)throw new TypeError("unable to serialize "+s);c=null;break;case "undefined":return i([-1],o)}return i([l,c],o)}case 1:{if(s){let f=o;return s==="DataView"?f=new Uint8Array(o.buffer):s==="ArrayBuffer"&&(f=new Uint8Array(o)),i([s,[...f]],o)}let c=[],p=i([l,c],o);for(let f of o)c.push(a(f));return p}case 2:{if(s)switch(s){case "BigInt":return i([s,o.toString()],o);case "Boolean":case "Number":case "String":return i([s,o.valueOf()],o)}if(t&&"toJSON"in o)return a(o.toJSON());let c=[],p=i([l,c],o);for(let f of cm(o))(e||!Qn(sn(o[f])))&&c.push([a(f),a(o[f])]);return p}case 3:return i([l,isNaN(o.getTime())?ht:o.toISOString()],o);case 4:{let{source:c,flags:p}=o;return i([l,{source:c,flags:p}],o)}case 5:{let c=[],p=i([l,c],o);for(let[f,m]of o)(e||!(Qn(sn(f))||Qn(sn(m))))&&c.push([a(f),a(m)]);return p}case 6:{let c=[],p=i([l,c],o);for(let f of o)(e||!Qn(sn(f)))&&c.push(a(f));return p}}let{message:u}=o;return i([l,{name:s,message:u}],o)};return a},vi=(e,{json:t,lossy:n}={})=>{let r=[];return fm(!(t||n),!!t,new Map,r)(e),r};var Lt=typeof structuredClone=="function"?(e,t)=>t&&("json"in t||"lossy"in t)?yi(vi(e,t)):structuredClone(e):(e,t)=>yi(vi(e,t));function mm(e,t){let n=[{type:"text",value:"\u21A9"}];return t>1&&n.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),n}function dm(e,t){return "Back to reference "+(e+1)+(t>1?"-"+t:"")}function ds(e){let t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",n=e.options.footnoteBackContent||mm,r=e.options.footnoteBackLabel||dm,i=e.options.footnoteLabel||"Footnotes",a=e.options.footnoteLabelTagName||"h2",o=e.options.footnoteLabelProperties||{className:["sr-only"]},l=[],s=-1;for(;++s<e.footnoteOrder.length;){let u=e.footnoteById.get(e.footnoteOrder[s]);if(!u)continue;let c=e.all(u),p=String(u.identifier).toUpperCase(),f=Ee(p.toLowerCase()),m=0,d=[],y=e.footnoteCounts.get(p);for(;y!==void 0&&++m<=y;){d.length>0&&d.push({type:"text",value:" "});let z=typeof n=="string"?n:n(s,m);typeof z=="string"&&(z={type:"text",value:z}),d.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+f+(m>1?"-"+m:""),dataFootnoteBackref:"",ariaLabel:typeof r=="string"?r:r(s,m),className:["data-footnote-backref"]},children:Array.isArray(z)?z:[z]});}let w=c[c.length-1];if(w&&w.type==="element"&&w.tagName==="p"){let z=w.children[w.children.length-1];z&&z.type==="text"?z.value+=" ":w.children.push({type:"text",value:" "}),w.children.push(...d);}else c.push(...d);let v={type:"element",tagName:"li",properties:{id:t+"fn-"+f},children:e.wrap(c,true)};e.patch(u,v),l.push(v);}if(l.length!==0)return {type:"element",tagName:"section",properties:{dataFootnotes:true,className:["footnotes"]},children:[{type:"element",tagName:a,properties:{...Lt(o),id:"footnote-label"},children:[{type:"text",value:i}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(l,true)},{type:"text",value:`
`}]}}var Ze=(function(e){if(e==null)return vm;if(typeof e=="function")return Zn(e);if(typeof e=="object")return Array.isArray(e)?hm(e):gm(e);if(typeof e=="string")return ym(e);throw new Error("Expected function, string, or object as test")});function hm(e){let t=[],n=-1;for(;++n<e.length;)t[n]=Ze(e[n]);return Zn(r);function r(...i){let a=-1;for(;++a<t.length;)if(t[a].apply(this,i))return  true;return  false}}function gm(e){let t=e;return Zn(n);function n(r){let i=r,a;for(a in e)if(i[a]!==t[a])return  false;return  true}}function ym(e){return Zn(t);function t(n){return n&&n.type===e}}function Zn(e){return t;function t(n,r,i){return !!(bm(n)&&e.call(this,n,typeof r=="number"?r:void 0,i||void 0))}}function vm(){return  true}function bm(e){return e!==null&&typeof e=="object"&&"type"in e}var hs=[],er=true,gt=false,tr="skip";function un(e,t,n,r){let i;typeof t=="function"&&typeof n!="function"?(r=n,n=t):i=t;let a=Ze(i),o=r?-1:1;l(e,void 0,[])();function l(s,u,c){let p=s&&typeof s=="object"?s:{};if(typeof p.type=="string"){let m=typeof p.tagName=="string"?p.tagName:typeof p.name=="string"?p.name:void 0;Object.defineProperty(f,"name",{value:"node ("+(s.type+(m?"<"+m+">":""))+")"});}return f;function f(){let m=hs,d,y,w;if((!t||a(s,u,c[c.length-1]||void 0))&&(m=xm(n(s,c)),m[0]===gt))return m;if("children"in s&&s.children){let v=s;if(v.children&&m[0]!==tr)for(y=(r?v.children.length:-1)+o,w=c.concat(v);y>-1&&y<v.children.length;){let z=v.children[y];if(d=l(z,y,w)(),d[0]===gt)return d;y=typeof d[1]=="number"?d[1]:y+o;}}return m}}}function xm(e){return Array.isArray(e)?e:typeof e=="number"?[er,e]:e==null?hs:[e]}function yt(e,t,n,r){let i,a,o;typeof t=="function"&&typeof n!="function"?(a=void 0,o=t,i=n):(a=t,o=n,i=r),un(e,a,l,i);function l(s,u){let c=u[u.length-1],p=c?c.children.indexOf(s):void 0;return o(s,p,c)}}var bi={}.hasOwnProperty,wm={};function ys(e,t){let n=t||wm,r=new Map,i=new Map,a=new Map,o={...ls,...n.handlers},l={all:u,applyData:_m,definitionById:r,footnoteById:i,footnoteCounts:a,footnoteOrder:[],handlers:o,one:s,options:n,patch:km,wrap:Sm};return yt(e,function(c){if(c.type==="definition"||c.type==="footnoteDefinition"){let p=c.type==="definition"?r:i,f=String(c.identifier).toUpperCase();p.has(f)||p.set(f,c);}}),l;function s(c,p){let f=c.type,m=l.handlers[f];if(bi.call(l.handlers,f)&&m)return m(l,c,p);if(l.options.passThrough&&l.options.passThrough.includes(f)){if("children"in c){let{children:y,...w}=c,v=Lt(w);return v.children=l.all(c),v}return Lt(c)}return (l.options.unknownHandler||zm)(l,c,p)}function u(c){let p=[];if("children"in c){let f=c.children,m=-1;for(;++m<f.length;){let d=l.one(f[m],c);if(d){if(m&&f[m-1].type==="break"&&(!Array.isArray(d)&&d.type==="text"&&(d.value=gs(d.value)),!Array.isArray(d)&&d.type==="element")){let y=d.children[0];y&&y.type==="text"&&(y.value=gs(y.value));}Array.isArray(d)?p.push(...d):p.push(d);}}}return p}}function km(e,t){e.position&&(t.position=Yr(e));}function _m(e,t){let n=t;if(e&&e.data){let r=e.data.hName,i=e.data.hChildren,a=e.data.hProperties;if(typeof r=="string")if(n.type==="element")n.tagName=r;else {let o="children"in n?n.children:[n];n={type:"element",tagName:r,properties:{},children:o};}n.type==="element"&&a&&Object.assign(n.properties,Lt(a)),"children"in n&&n.children&&i!==null&&i!==void 0&&(n.children=i);}return n}function zm(e,t){let n=t.data||{},r="value"in t&&!(bi.call(n,"hProperties")||bi.call(n,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function Sm(e,t){let n=[],r=-1;for(t&&n.push({type:"text",value:`
`});++r<e.length;)r&&n.push({type:"text",value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:"text",value:`
`}),n}function gs(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function nr(e,t){let n=ys(e,t),r=n.one(e,void 0),i=ds(n),a=Array.isArray(r)?{type:"root",children:r}:r||{type:"root",children:[]};return i&&(a.children.push({type:"text",value:`
`},i)),a}function rr(e,t){return e&&"run"in e?async function(n,r){let i=nr(n,{file:r,...t});await e.run(i,r);}:function(n,r){return nr(n,{file:r,...e||t})}}function xi(e){if(e)throw e}var ar=yo(Cs());function cn(e){if(typeof e!="object"||e===null)return  false;let t=Object.getPrototypeOf(e);return (t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function wi(){let e=[],t={run:n,use:r};return t;function n(...i){let a=-1,o=i.pop();if(typeof o!="function")throw new TypeError("Expected function as last argument, not "+o);l(null,...i);function l(s,...u){let c=e[++a],p=-1;if(s){o(s);return}for(;++p<i.length;)(u[p]===null||u[p]===void 0)&&(u[p]=i[p]);i=u,c?Es(c,l)(...u):o(null,...u);}}function r(i){if(typeof i!="function")throw new TypeError("Expected `middelware` to be a function, not "+i);return e.push(i),t}}function Es(e,t){let n;return r;function r(...o){let l=e.length>o.length,s;l&&o.push(i);try{s=e.apply(this,o);}catch(u){let c=u;if(l&&n)throw c;return i(c)}l||(s&&s.then&&typeof s.then=="function"?s.then(a,i):s instanceof Error?i(s):a(s));}function i(o,...l){n||(n=true,t(o,...l));}function a(o){i(null,o);}}var Pe={basename:Cm,dirname:Em,extname:Am,join:Im,sep:"/"};function Cm(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');pn(e);let n=0,r=-1,i=e.length,a;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else r<0&&(a=true,r=i+1);return r<0?"":e.slice(n,r)}if(t===e)return "";let o=-1,l=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else o<0&&(a=true,o=i+1),l>-1&&(e.codePointAt(i)===t.codePointAt(l--)?l<0&&(r=i):(l=-1,r=o));return n===r?r=o:r<0&&(r=e.length),e.slice(n,r)}function Em(e){if(pn(e),e.length===0)return ".";let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||(r=true);return t<0?e.codePointAt(0)===47?"/":".":t===1&&e.codePointAt(0)===47?"//":e.slice(0,t)}function Am(e){pn(e);let t=e.length,n=-1,r=0,i=-1,a=0,o;for(;t--;){let l=e.codePointAt(t);if(l===47){if(o){r=t+1;break}continue}n<0&&(o=true,n=t+1),l===46?i<0?i=t:a!==1&&(a=1):i>-1&&(a=-1);}return i<0||n<0||a===0||a===1&&i===n-1&&i===r+1?"":e.slice(i,n)}function Im(...e){let t=-1,n;for(;++t<e.length;)pn(e[t]),e[t]&&(n=n===void 0?e[t]:n+"/"+e[t]);return n===void 0?".":Tm(n)}function Tm(e){pn(e);let t=e.codePointAt(0)===47,n=Pm(e,!t);return n.length===0&&!t&&(n="."),n.length>0&&e.codePointAt(e.length-1)===47&&(n+="/"),t?"/"+n:n}function Pm(e,t){let n="",r=0,i=-1,a=0,o=-1,l,s;for(;++o<=e.length;){if(o<e.length)l=e.codePointAt(o);else {if(l===47)break;l=47;}if(l===47){if(!(i===o-1||a===1))if(i!==o-1&&a===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(s=n.lastIndexOf("/"),s!==n.length-1){s<0?(n="",r=0):(n=n.slice(0,s),r=n.length-1-n.lastIndexOf("/")),i=o,a=0;continue}}else if(n.length>0){n="",r=0,i=o,a=0;continue}}t&&(n=n.length>0?n+"/..":"..",r=2);}else n.length>0?n+="/"+e.slice(i+1,o):n=e.slice(i+1,o),r=o-i-1;i=o,a=0;}else l===46&&a>-1?a++:a=-1;}return n}function pn(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}var As={cwd:Lm};function Lm(){return "/"}function Mt(e){return !!(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function Is(e){if(typeof e=="string")e=new URL(e);else if(!Mt(e)){let t=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if(e.protocol!=="file:"){let t=new TypeError("The URL must be of scheme file");throw t.code="ERR_INVALID_URL_SCHEME",t}return Mm(e)}function Mm(e){if(e.hostname!==""){let r=new TypeError('File URL host must be "localhost" or empty on darwin');throw r.code="ERR_INVALID_FILE_URL_HOST",r}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let r=t.codePointAt(n+2);if(r===70||r===102){let i=new TypeError("File URL path must not include encoded / characters");throw i.code="ERR_INVALID_FILE_URL_PATH",i}}return decodeURIComponent(t)}var ki=["history","path","basename","stem","extname","dirname"],vt=class{constructor(t){let n;t?Mt(t)?n={path:t}:typeof t=="string"||Rm(t)?n={value:t}:n=t:n={},this.cwd="cwd"in n?"":As.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let r=-1;for(;++r<ki.length;){let a=ki[r];a in n&&n[a]!==void 0&&n[a]!==null&&(this[a]=a==="history"?[...n[a]]:n[a]);}let i;for(i in n)ki.includes(i)||(this[i]=n[i]);}get basename(){return typeof this.path=="string"?Pe.basename(this.path):void 0}set basename(t){zi(t,"basename"),_i(t,"basename"),this.path=Pe.join(this.dirname||"",t);}get dirname(){return typeof this.path=="string"?Pe.dirname(this.path):void 0}set dirname(t){Ts(this.basename,"dirname"),this.path=Pe.join(t||"",this.basename);}get extname(){return typeof this.path=="string"?Pe.extname(this.path):void 0}set extname(t){if(_i(t,"extname"),Ts(this.dirname,"extname"),t){if(t.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(t.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=Pe.join(this.dirname,this.stem+(t||""));}get path(){return this.history[this.history.length-1]}set path(t){Mt(t)&&(t=Is(t)),zi(t,"path"),this.path!==t&&this.history.push(t);}get stem(){return typeof this.path=="string"?Pe.basename(this.path,this.extname):void 0}set stem(t){zi(t,"stem"),_i(t,"stem"),this.path=Pe.join(this.dirname||"",t+(this.extname||""));}fail(t,n,r){let i=this.message(t,n,r);throw i.fatal=true,i}info(t,n,r){let i=this.message(t,n,r);return i.fatal=void 0,i}message(t,n,r){let i=new le(t,n,r);return this.path&&(i.name=this.path+":"+i.name,i.file=this.path),i.fatal=false,this.messages.push(i),i}toString(t){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(t||void 0).decode(this.value)}};function _i(e,t){if(e&&e.includes(Pe.sep))throw new Error("`"+t+"` cannot be a path: did not expect `"+Pe.sep+"`")}function zi(e,t){if(!e)throw new Error("`"+t+"` cannot be empty")}function Ts(e,t){if(!e)throw new Error("Setting `"+t+"` requires `path` to be set too")}function Rm(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Ps=(function(e){let r=this.constructor.prototype,i=r[e],a=function(){return i.apply(a,arguments)};return Object.setPrototypeOf(a,r),a});var Nm={}.hasOwnProperty,Ai=class e extends Ps{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=wi();}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let r=this.attachers[n];t.use(...r);}return t.data((0, ar.default)(true,{},this.namespace)),t}data(t,n){return typeof t=="string"?arguments.length===2?(Ei("data",this.frozen),this.namespace[t]=n,this):Nm.call(this.namespace,t)&&this.namespace[t]||void 0:t?(Ei("data",this.frozen),this.namespace=t,this):this.namespace}freeze(){if(this.frozen)return this;let t=this;for(;++this.freezeIndex<this.attachers.length;){let[n,...r]=this.attachers[this.freezeIndex];if(r[0]===false)continue;r[0]===true&&(r[0]=void 0);let i=n.call(t,...r);typeof i=="function"&&this.transformers.use(i);}return this.frozen=true,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(t){this.freeze();let n=or(t),r=this.parser||this.Parser;return Si("parse",r),r(String(n),n)}process(t,n){let r=this;return this.freeze(),Si("process",this.parser||this.Parser),Ci("process",this.compiler||this.Compiler),n?i(void 0,n):new Promise(i);function i(a,o){let l=or(t),s=r.parse(l);r.run(s,l,function(c,p,f){if(c||!p||!f)return u(c);let m=p,d=r.stringify(m,f);Fm(d)?f.value=d:f.result=d,u(c,f);});function u(c,p){c||!p?o(c):a?a(p):n(void 0,p);}}}processSync(t){let n=false,r;return this.freeze(),Si("processSync",this.parser||this.Parser),Ci("processSync",this.compiler||this.Compiler),this.process(t,i),Ms("processSync","process",n),r;function i(a,o){n=true,xi(a),r=o;}}run(t,n,r){Ls(t),this.freeze();let i=this.transformers;return !r&&typeof n=="function"&&(r=n,n=void 0),r?a(void 0,r):new Promise(a);function a(o,l){let s=or(n);i.run(t,s,u);function u(c,p,f){let m=p||t;c?l(c):o?o(m):r(void 0,m,f);}}}runSync(t,n){let r=false,i;return this.run(t,n,a),Ms("runSync","run",r),i;function a(o,l){xi(o),i=l,r=true;}}stringify(t,n){this.freeze();let r=or(n),i=this.compiler||this.Compiler;return Ci("stringify",i),Ls(t),i(t,r)}use(t,...n){let r=this.attachers,i=this.namespace;if(Ei("use",this.frozen),t!=null)if(typeof t=="function")s(t,n);else if(typeof t=="object")Array.isArray(t)?l(t):o(t);else throw new TypeError("Expected usable value, not `"+t+"`");return this;function a(u){if(typeof u=="function")s(u,[]);else if(typeof u=="object")if(Array.isArray(u)){let[c,...p]=u;s(c,p);}else o(u);else throw new TypeError("Expected usable value, not `"+u+"`")}function o(u){if(!("plugins"in u)&&!("settings"in u))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");l(u.plugins),u.settings&&(i.settings=(0, ar.default)(true,i.settings,u.settings));}function l(u){let c=-1;if(u!=null)if(Array.isArray(u))for(;++c<u.length;){let p=u[c];a(p);}else throw new TypeError("Expected a list of plugins, not `"+u+"`")}function s(u,c){let p=-1,f=-1;for(;++p<r.length;)if(r[p][0]===u){f=p;break}if(f===-1)r.push([u,...c]);else if(c.length>0){let[m,...d]=c,y=r[f][1];cn(y)&&cn(m)&&(m=(0, ar.default)(true,y,m)),r[f]=[u,m,...d];}}}},Ii=new Ai().freeze();function Si(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function Ci(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function Ei(e,t){if(t)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function Ls(e){if(!cn(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function Ms(e,t,n){if(!n)throw new Error("`"+e+"` finished async. Use `"+t+"` instead")}function or(e){return Dm(e)?e:new vt(e)}function Dm(e){return !!(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function Fm(e){return typeof e=="string"||Om(e)}function Om(e){return !!(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var Um="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",Rs=[],Ns={allowDangerousHtml:true},Bm=/^(https?|ircs?|mailto|xmpp)$/i,jm=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function Ti(e){let t=Hm(e),n=Vm(e);return Wm(t.runSync(t.parse(n),n),e)}function Hm(e){let t=e.rehypePlugins||Rs,n=e.remarkPlugins||Rs,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...Ns}:Ns;return Ii().use(Kn).use(n).use(rr,r).use(t)}function Vm(e){let t=e.children||"",n=new vt;return typeof t=="string"?n.value=t:(void 0),n}function Wm(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,a=t.disallowedElements,o=t.skipHtml,l=t.unwrapDisallowed,s=t.urlTransform||Ds;for(let c of jm)Object.hasOwn(t,c.from)&&(""+c.from+(c.to?"use `"+c.to+"` instead":"remove it")+Um+c.id,void 0);return t.className&&(e={type:"element",tagName:"div",properties:{className:t.className},children:e.type==="root"?e.children:[e]}),yt(e,u),Gr(e,{Fragment:ze,components:i,ignoreInvalidStyle:true,jsx:b,jsxs:b,passKeys:true,passNode:true});function u(c,p,f){if(c.type==="raw"&&f&&typeof p=="number")return o?f.children.splice(p,1):f.children[p]={type:"text",value:c.value},p;if(c.type==="element"){let m;for(m in tn)if(Object.hasOwn(tn,m)&&Object.hasOwn(c.properties,m)){let d=c.properties[m],y=tn[m];(y===null||y.includes(c.tagName))&&(c.properties[m]=s(String(d||""),m,c));}}if(c.type==="element"){let m=n?!n.includes(c.tagName):a?a.includes(c.tagName):false;if(!m&&r&&typeof p=="number"&&(m=!r(c,p,f)),m&&f&&typeof p=="number")return l&&c.children?f.children.splice(p,1,...c.children):f.children.splice(p,1),p}}}function Ds(e){let t=e.indexOf(":"),n=e.indexOf("?"),r=e.indexOf("#"),i=e.indexOf("/");return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||Bm.test(e.slice(0,t))?e:""}function Pi(e,t){let n=String(e);if(typeof t!="string")throw new TypeError("Expected character");let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function Li(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function Mi(e,t,n){let i=Ze((n||{}).ignore||[]),a=$m(t),o=-1;for(;++o<a.length;)un(e,"text",l);function l(u,c){let p=-1,f;for(;++p<c.length;){let m=c[p],d=f?f.children:void 0;if(i(m,d?d.indexOf(m):void 0,f))return;f=m;}if(f)return s(u,c)}function s(u,c){let p=c[c.length-1],f=a[o][0],m=a[o][1],d=0,w=p.children.indexOf(u),v=false,z=[];f.lastIndex=0;let S=f.exec(u.value);for(;S;){let M=S.index,P={index:S.index,input:S.input,stack:[...c,u]},k=m(...S,P);if(typeof k=="string"&&(k=k.length>0?{type:"text",value:k}:void 0),k===false?f.lastIndex=M+1:(d!==M&&z.push({type:"text",value:u.value.slice(d,M)}),Array.isArray(k)?z.push(...k):k&&z.push(k),d=M+S[0].length,v=true),!f.global)break;S=f.exec(u.value);}return v?(d<u.value.length&&z.push({type:"text",value:u.value.slice(d)}),p.children.splice(w,1,...z)):z=[u],w+z.length}}function $m(e){let t=[];if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let i=n[r];t.push([qm(i[0]),Ym(i[1])]);}return t}function qm(e){return typeof e=="string"?new RegExp(Li(e),"g"):e}function Ym(e){return typeof e=="function"?e:function(){return e}}var Ri="phrasing",Ni=["autolink","link","image","label"];function Fi(){return {transforms:[Zm],enter:{literalAutolink:Km,literalAutolinkEmail:Di,literalAutolinkHttp:Di,literalAutolinkWww:Di},exit:{literalAutolink:Qm,literalAutolinkEmail:Jm,literalAutolinkHttp:Xm,literalAutolinkWww:Gm}}}function Oi(){return {unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:Ri,notInConstruct:Ni},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:Ri,notInConstruct:Ni},{character:":",before:"[ps]",after:"\\/",inConstruct:Ri,notInConstruct:Ni}]}}function Km(e){this.enter({type:"link",title:null,url:"",children:[]},e);}function Di(e){this.config.enter.autolinkProtocol.call(this,e);}function Xm(e){this.config.exit.autolinkProtocol.call(this,e);}function Gm(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url="http://"+this.sliceSerialize(e);}function Jm(e){this.config.exit.autolinkEmail.call(this,e);}function Qm(e){this.exit(e);}function Zm(e){Mi(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,ed],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,td]],{ignore:["link","linkReference"]});}function ed(e,t,n,r,i){let a="";if(!Fs(i)||(/^w/i.test(t)&&(n=t+n,t="",a="http://"),!nd(n)))return  false;let o=rd(n+r);if(!o[0])return  false;let l={type:"link",title:null,url:a+t+o[0],children:[{type:"text",value:t+o[0]}]};return o[1]?[l,{type:"text",value:o[1]}]:l}function td(e,t,n,r){return !Fs(r,true)||/[-\d_]$/.test(n)?false:{type:"link",title:null,url:"mailto:"+t+"@"+n,children:[{type:"text",value:t+"@"+n}]}}function nd(e){let t=e.split(".");return !(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function rd(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return [e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(")"),i=Pi(e,"("),a=Pi(e,")");for(;r!==-1&&i>a;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(")"),a++;return [e,n]}function Fs(e,t){let n=e.input.charCodeAt(e.index-1);return (e.index===0||Re(n)||pt(n))&&(!t||n!==47)}Os.peek=fd;function id(){this.buffer();}function od(e){this.enter({type:"footnoteReference",identifier:"",label:""},e);}function ad(){this.buffer();}function ld(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e);}function sd(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ye(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function ud(e){this.exit(e);}function cd(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=ye(this.sliceSerialize(e)).toLowerCase(),n.label=t;}function pd(e){this.exit(e);}function fd(){return "["}function Os(e,t,n,r){let i=n.createTracker(r),a=i.move("[^"),o=n.enter("footnoteReference"),l=n.enter("reference");return a+=i.move(n.safe(n.associationId(e),{after:"]",before:a})),l(),o(),a+=i.move("]"),a}function Ui(){return {enter:{gfmFootnoteCallString:id,gfmFootnoteCall:od,gfmFootnoteDefinitionLabelString:ad,gfmFootnoteDefinition:ld},exit:{gfmFootnoteCallString:sd,gfmFootnoteCall:ud,gfmFootnoteDefinitionLabelString:cd,gfmFootnoteDefinition:pd}}}function Bi(e){let t=false;return e&&e.firstLineBlank&&(t=true),{handlers:{footnoteDefinition:n,footnoteReference:Os},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function n(r,i,a,o){let l=a.createTracker(o),s=l.move("[^"),u=a.enter("footnoteDefinition"),c=a.enter("label");return s+=l.move(a.safe(a.associationId(r),{before:s,after:"]"})),c(),s+=l.move("]:"),r.children&&r.children.length>0&&(l.shift(4),s+=l.move((t?`
`:" ")+a.indentLines(a.containerFlow(r,l.current()),t?Us:md))),u(),s}}function md(e,t,n){return t===0?e:Us(e,t,n)}function Us(e,t,n){return (n?"":"    ")+e}var dd=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];Bs.peek=yd;function ji(){return {canContainEols:["delete"],enter:{strikethrough:hd},exit:{strikethrough:gd}}}function Hi(){return {unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:dd}],handlers:{delete:Bs}}}function hd(e){this.enter({type:"delete",children:[]},e);}function gd(e){this.exit(e);}function Bs(e,t,n,r){let i=n.createTracker(r),a=n.enter("strikethrough"),o=i.move("~~");return o+=n.containerPhrasing(e,{...i.current(),before:o,after:"~"}),o+=i.move("~~"),a(),o}function yd(){return "~"}function vd(e){return e.length}function Hs(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||vd,a=[],o=[],l=[],s=[],u=0,c=-1;for(;++c<e.length;){let y=[],w=[],v=-1;for(e[c].length>u&&(u=e[c].length);++v<e[c].length;){let z=bd(e[c][v]);if(n.alignDelimiters!==false){let S=i(z);w[v]=S,(s[v]===void 0||S>s[v])&&(s[v]=S);}y.push(z);}o[c]=y,l[c]=w;}let p=-1;if(typeof r=="object"&&"length"in r)for(;++p<u;)a[p]=js(r[p]);else {let y=js(r);for(;++p<u;)a[p]=y;}p=-1;let f=[],m=[];for(;++p<u;){let y=a[p],w="",v="";y===99?(w=":",v=":"):y===108?w=":":y===114&&(v=":");let z=n.alignDelimiters===false?1:Math.max(1,s[p]-w.length-v.length),S=w+"-".repeat(z)+v;n.alignDelimiters!==false&&(z=w.length+z+v.length,z>s[p]&&(s[p]=z),m[p]=z),f[p]=S;}o.splice(1,0,f),l.splice(1,0,m),c=-1;let d=[];for(;++c<o.length;){let y=o[c],w=l[c];p=-1;let v=[];for(;++p<u;){let z=y[p]||"",S="",M="";if(n.alignDelimiters!==false){let P=s[p]-(w[p]||0),k=a[p];k===114?S=" ".repeat(P):k===99?P%2?(S=" ".repeat(P/2+.5),M=" ".repeat(P/2-.5)):(S=" ".repeat(P/2),M=S):M=" ".repeat(P);}n.delimiterStart!==false&&!p&&v.push("|"),n.padding!==false&&!(n.alignDelimiters===false&&z==="")&&(n.delimiterStart!==false||p)&&v.push(" "),n.alignDelimiters!==false&&v.push(S),v.push(z),n.alignDelimiters!==false&&v.push(M),n.padding!==false&&v.push(" "),(n.delimiterEnd!==false||p!==u-1)&&v.push("|");}d.push(n.delimiterEnd===false?v.join("").replace(/ +$/,""):v.join(""));}return d.join(`
`)}function bd(e){return e==null?"":String(e)}function js(e){let t=typeof e=="string"?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function Vs(e,t,n,r){let i=n.enter("blockquote"),a=n.createTracker(r);a.move("> "),a.shift(2);let o=n.indentLines(n.containerFlow(e,a.current()),xd);return i(),o}function xd(e,t,n){return ">"+(n?"":" ")+e}function $s(e,t){return Ws(e,t.inConstruct,true)&&!Ws(e,t.notInConstruct,false)}function Ws(e,t,n){if(typeof t=="string"&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return  true;return  false}function Vi(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&$s(n.stack,n.unsafe[i]))return /[ \t]/.test(r.before)?"":" ";return `\\
`}function qs(e,t){let n=String(e),r=n.indexOf(t),i=r,a=0,o=0;if(typeof t!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===i?++a>o&&(o=a):a=1,i=r+t.length,r=n.indexOf(t,i);return o}function Ys(e,t){return !!(t.options.fences===false&&e.value&&!e.lang&&/[^ \r\n]/.test(e.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function Ks(e){let t=e.options.fence||"`";if(t!=="`"&&t!=="~")throw new Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function Xs(e,t,n,r){let i=Ks(n),a=e.value||"",o=i==="`"?"GraveAccent":"Tilde";if(Ys(e,n)){let p=n.enter("codeIndented"),f=n.indentLines(a,wd);return p(),f}let l=n.createTracker(r),s=i.repeat(Math.max(qs(a,i)+1,3)),u=n.enter("codeFenced"),c=l.move(s);if(e.lang){let p=n.enter(`codeFencedLang${o}`);c+=l.move(n.safe(e.lang,{before:c,after:" ",encode:["`"],...l.current()})),p();}if(e.lang&&e.meta){let p=n.enter(`codeFencedMeta${o}`);c+=l.move(" "),c+=l.move(n.safe(e.meta,{before:c,after:`
`,encode:["`"],...l.current()})),p();}return c+=l.move(`
`),a&&(c+=l.move(a+`
`)),c+=l.move(s),u(),c}function wd(e,t,n){return (n?"":"    ")+e}function Rt(e){let t=e.options.quote||'"';if(t!=='"'&&t!=="'")throw new Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function Gs(e,t,n,r){let i=Rt(n),a=i==='"'?"Quote":"Apostrophe",o=n.enter("definition"),l=n.enter("label"),s=n.createTracker(r),u=s.move("[");return u+=s.move(n.safe(n.associationId(e),{before:u,after:"]",...s.current()})),u+=s.move("]: "),l(),!e.url||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(e.url,{before:u,after:e.title?" ":`
`,...s.current()}))),l(),e.title&&(l=n.enter(`title${a}`),u+=s.move(" "+i),u+=s.move(n.safe(e.title,{before:u,after:i,...s.current()})),u+=s.move(i),l()),o(),u}function Js(e){let t=e.options.emphasis||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function et(e){return "&#x"+e.toString(16).toUpperCase()+";"}function Nt(e,t,n){let r=$e(e),i=$e(t);return r===void 0?i===void 0?n==="_"?{inside:true,outside:true}:{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:true}:r===1?i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:true}:{inside:false,outside:false}:i===void 0?{inside:false,outside:false}:i===1?{inside:true,outside:false}:{inside:false,outside:false}}Wi.peek=kd;function Wi(e,t,n,r){let i=Js(n),a=n.enter("emphasis"),o=n.createTracker(r),l=o.move(i),s=o.move(n.containerPhrasing(e,{after:i,before:l,...o.current()})),u=s.charCodeAt(0),c=Nt(r.before.charCodeAt(r.before.length-1),u,i);c.inside&&(s=et(u)+s.slice(1));let p=s.charCodeAt(s.length-1),f=Nt(r.after.charCodeAt(0),p,i);f.inside&&(s=s.slice(0,-1)+et(p));let m=o.move(i);return a(),n.attentionEncodeSurroundingInfo={after:f.outside,before:c.outside},l+s+m}function kd(e,t,n){return n.options.emphasis||"*"}function Qs(e,t){let n=false;return yt(e,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return n=true,gt}),!!((!e.depth||e.depth<3)&&ut(e)&&(t.options.setext||n))}function Zs(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),a=n.createTracker(r);if(Qs(e,n)){let c=n.enter("headingSetext"),p=n.enter("phrasing"),f=n.containerPhrasing(e,{...a.current(),before:`
`,after:`
`});return p(),c(),f+`
`+(i===1?"=":"-").repeat(f.length-(Math.max(f.lastIndexOf("\r"),f.lastIndexOf(`
`))+1))}let o="#".repeat(i),l=n.enter("headingAtx"),s=n.enter("phrasing");a.move(o+" ");let u=n.containerPhrasing(e,{before:"# ",after:`
`,...a.current()});return /^[\t ]/.test(u)&&(u=et(u.charCodeAt(0))+u.slice(1)),u=u?o+" "+u:o,n.options.closeAtx&&(u+=" "+o),s(),l(),u}$i.peek=_d;function $i(e){return e.value||""}function _d(){return "<"}qi.peek=zd;function qi(e,t,n,r){let i=Rt(n),a=i==='"'?"Quote":"Apostrophe",o=n.enter("image"),l=n.enter("label"),s=n.createTracker(r),u=s.move("![");return u+=s.move(n.safe(e.alt,{before:u,after:"]",...s.current()})),u+=s.move("]("),l(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(l=n.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(n.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=n.enter("destinationRaw"),u+=s.move(n.safe(e.url,{before:u,after:e.title?" ":")",...s.current()}))),l(),e.title&&(l=n.enter(`title${a}`),u+=s.move(" "+i),u+=s.move(n.safe(e.title,{before:u,after:i,...s.current()})),u+=s.move(i),l()),u+=s.move(")"),o(),u}function zd(){return "!"}Yi.peek=Sd;function Yi(e,t,n,r){let i=e.referenceType,a=n.enter("imageReference"),o=n.enter("label"),l=n.createTracker(r),s=l.move("!["),u=n.safe(e.alt,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),o();let c=n.stack;n.stack=[],o=n.enter("reference");let p=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return o(),n.stack=c,a(),i==="full"||!u||u!==p?s+=l.move(p+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Sd(){return "!"}Ki.peek=Cd;function Ki(e,t,n){let r=e.value||"",i="`",a=-1;for(;new RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++a<n.unsafe.length;){let o=n.unsafe[a],l=n.compilePattern(o),s;if(o.atBreak)for(;s=l.exec(r);){let u=s.index;r.charCodeAt(u)===10&&r.charCodeAt(u-1)===13&&u--,r=r.slice(0,u)+" "+r.slice(s.index+1);}}return i+r+i}function Cd(){return "`"}function Xi(e,t){let n=ut(e);return !!(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(n===e.url||"mailto:"+n===e.url)&&/^[a-z][a-z+.-]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}Gi.peek=Ed;function Gi(e,t,n,r){let i=Rt(n),a=i==='"'?"Quote":"Apostrophe",o=n.createTracker(r),l,s;if(Xi(e,n)){let c=n.stack;n.stack=[],l=n.enter("autolink");let p=o.move("<");return p+=o.move(n.containerPhrasing(e,{before:p,after:">",...o.current()})),p+=o.move(">"),l(),n.stack=c,p}l=n.enter("link"),s=n.enter("label");let u=o.move("[");return u+=o.move(n.containerPhrasing(e,{before:u,after:"](",...o.current()})),u+=o.move("]("),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter("destinationLiteral"),u+=o.move("<"),u+=o.move(n.safe(e.url,{before:u,after:">",...o.current()})),u+=o.move(">")):(s=n.enter("destinationRaw"),u+=o.move(n.safe(e.url,{before:u,after:e.title?" ":")",...o.current()}))),s(),e.title&&(s=n.enter(`title${a}`),u+=o.move(" "+i),u+=o.move(n.safe(e.title,{before:u,after:i,...o.current()})),u+=o.move(i),s()),u+=o.move(")"),l(),u}function Ed(e,t,n){return Xi(e,n)?"<":"["}Ji.peek=Ad;function Ji(e,t,n,r){let i=e.referenceType,a=n.enter("linkReference"),o=n.enter("label"),l=n.createTracker(r),s=l.move("["),u=n.containerPhrasing(e,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),o();let c=n.stack;n.stack=[],o=n.enter("reference");let p=n.safe(n.associationId(e),{before:s,after:"]",...l.current()});return o(),n.stack=c,a(),i==="full"||!u||u!==p?s+=l.move(p+"]"):i==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Ad(){return "["}function Dt(e){let t=e.options.bullet||"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function eu(e){let t=Dt(e),n=e.options.bulletOther;if(!n)return t==="*"?"-":"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw new Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function tu(e){let t=e.options.bulletOrdered||".";if(t!=="."&&t!==")")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function lr(e){let t=e.options.rule||"*";if(t!=="*"&&t!=="-"&&t!=="_")throw new Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function nu(e,t,n,r){let i=n.enter("list"),a=n.bulletCurrent,o=e.ordered?tu(n):Dt(n),l=e.ordered?o==="."?")":".":eu(n),s=t&&n.bulletLastUsed?o===n.bulletLastUsed:false;if(!e.ordered){let c=e.children?e.children[0]:void 0;if((o==="*"||o==="-")&&c&&(!c.children||!c.children[0])&&n.stack[n.stack.length-1]==="list"&&n.stack[n.stack.length-2]==="listItem"&&n.stack[n.stack.length-3]==="list"&&n.stack[n.stack.length-4]==="listItem"&&n.indexStack[n.indexStack.length-1]===0&&n.indexStack[n.indexStack.length-2]===0&&n.indexStack[n.indexStack.length-3]===0&&(s=true),lr(n)===o&&c){let p=-1;for(;++p<e.children.length;){let f=e.children[p];if(f&&f.type==="listItem"&&f.children&&f.children[0]&&f.children[0].type==="thematicBreak"){s=true;break}}}}s&&(o=l),n.bulletCurrent=o;let u=n.containerFlow(e,r);return n.bulletLastUsed=o,n.bulletCurrent=a,i(),u}function ru(e){let t=e.options.listItemIndent||"one";if(t!=="tab"&&t!=="one"&&t!=="mixed")throw new Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function iu(e,t,n,r){let i=ru(n),a=n.bulletCurrent||Dt(n);t&&t.type==="list"&&t.ordered&&(a=(typeof t.start=="number"&&t.start>-1?t.start:1)+(n.options.incrementListMarker===false?0:t.children.indexOf(e))+a);let o=a.length+1;(i==="tab"||i==="mixed"&&(t&&t.type==="list"&&t.spread||e.spread))&&(o=Math.ceil(o/4)*4);let l=n.createTracker(r);l.move(a+" ".repeat(o-a.length)),l.shift(o);let s=n.enter("listItem"),u=n.indentLines(n.containerFlow(e,l.current()),c);return s(),u;function c(p,f,m){return f?(m?"":" ".repeat(o))+p:(m?a:a+" ".repeat(o-a.length))+p}}function ou(e,t,n,r){let i=n.enter("paragraph"),a=n.enter("phrasing"),o=n.containerPhrasing(e,r);return a(),i(),o}var Qi=Ze(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function au(e,t,n,r){return (e.children.some(function(o){return Qi(o)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function lu(e){let t=e.options.strong||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}Zi.peek=Id;function Zi(e,t,n,r){let i=lu(n),a=n.enter("strong"),o=n.createTracker(r),l=o.move(i+i),s=o.move(n.containerPhrasing(e,{after:i,before:l,...o.current()})),u=s.charCodeAt(0),c=Nt(r.before.charCodeAt(r.before.length-1),u,i);c.inside&&(s=et(u)+s.slice(1));let p=s.charCodeAt(s.length-1),f=Nt(r.after.charCodeAt(0),p,i);f.inside&&(s=s.slice(0,-1)+et(p));let m=o.move(i+i);return a(),n.attentionEncodeSurroundingInfo={after:f.outside,before:c.outside},l+s+m}function Id(e,t,n){return n.options.strong||"*"}function su(e,t,n,r){return n.safe(e.value,r)}function uu(e){let t=e.options.ruleRepetition||3;if(t<3)throw new Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function cu(e,t,n){let r=(lr(n)+(n.options.ruleSpaces?" ":"")).repeat(uu(n));return n.options.ruleSpaces?r.slice(0,-1):r}var fn={blockquote:Vs,break:Vi,code:Xs,definition:Gs,emphasis:Wi,hardBreak:Vi,heading:Zs,html:$i,image:qi,imageReference:Yi,inlineCode:Ki,link:Gi,linkReference:Ji,list:nu,listItem:iu,paragraph:ou,root:au,strong:Zi,text:su,thematicBreak:cu};function to(){return {enter:{table:Td,tableData:pu,tableHeader:pu,tableRow:Ld},exit:{codeText:Md,table:Pd,tableData:eo,tableHeader:eo,tableRow:eo}}}function Td(e){let t=e._align;this.enter({type:"table",align:t.map(function(n){return n==="none"?null:n}),children:[]},e),this.data.inTable=true;}function Pd(e){this.exit(e),this.data.inTable=void 0;}function Ld(e){this.enter({type:"tableRow",children:[]},e);}function eo(e){this.exit(e);}function pu(e){this.enter({type:"tableCell",children:[]},e);}function Md(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,Rd));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e);}function Rd(e,t){return t==="|"?t:e}function no(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,a=n?" ":"|";return {unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:true,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:true,character:":",after:"-"},{atBreak:true,character:"-",after:"[:|-]"}],handlers:{inlineCode:f,table:o,tableCell:s,tableRow:l}};function o(m,d,y,w){return u(c(m,y,w),m.align)}function l(m,d,y,w){let v=p(m,y,w),z=u([v]);return z.slice(0,z.indexOf(`
`))}function s(m,d,y,w){let v=y.enter("tableCell"),z=y.enter("phrasing"),S=y.containerPhrasing(m,{...w,before:a,after:a});return z(),v(),S}function u(m,d){return Hs(m,{align:d,alignDelimiters:r,padding:n,stringLength:i})}function c(m,d,y){let w=m.children,v=-1,z=[],S=d.enter("table");for(;++v<w.length;)z[v]=p(w[v],d,y);return S(),z}function p(m,d,y){let w=m.children,v=-1,z=[],S=d.enter("tableRow");for(;++v<w.length;)z[v]=s(w[v],m,d,y);return S(),z}function f(m,d,y){let w=fn.inlineCode(m,d,y);return y.stack.includes("tableCell")&&(w=w.replace(/\|/g,"\\$&")),w}}function ro(){return {exit:{taskListCheckValueChecked:fu,taskListCheckValueUnchecked:fu,paragraph:Nd}}}function io(){return {unsafe:[{atBreak:true,character:"-",after:"[:|-]"}],handlers:{listItem:Dd}}}function fu(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type==="taskListCheckValueChecked";}function Nd(e){let t=this.stack[this.stack.length-2];if(t&&t.type==="listItem"&&typeof t.checked=="boolean"){let n=this.stack[this.stack.length-1];n.type;let r=n.children[0];if(r&&r.type==="text"){let i=t.children,a=-1,o;for(;++a<i.length;){let l=i[a];if(l.type==="paragraph"){o=l;break}}o===n&&(r.value=r.value.slice(1),r.value.length===0?n.children.shift():n.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,n.position.start=Object.assign({},r.position.start)));}}this.exit(e);}function Dd(e,t,n,r){let i=e.children[0],a=typeof e.checked=="boolean"&&i&&i.type==="paragraph",o="["+(e.checked?"x":" ")+"] ",l=n.createTracker(r);a&&l.move(o);let s=fn.listItem(e,t,n,{...r,...l.current()});return a&&(s=s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,u)),s;function u(c){return c+o}}function oo(){return [Fi(),Ui(),ji(),to(),ro()]}function ao(e){return {extensions:[Oi(),Bi(e),Hi(),no(e),io()]}}var Fd={tokenize:Hd,partial:true},mu={tokenize:Vd,partial:true},du={tokenize:Wd,partial:true},hu={tokenize:$d,partial:true},Od={tokenize:qd,partial:true},gu={name:"wwwAutolink",tokenize:Bd,previous:vu},yu={name:"protocolAutolink",tokenize:jd,previous:bu},qe={name:"emailAutolink",tokenize:Ud,previous:xu},De={};function so(){return {text:De}}var bt=48;for(;bt<123;)De[bt]=qe,bt++,bt===58?bt=65:bt===91&&(bt=97);De[43]=qe;De[45]=qe;De[46]=qe;De[95]=qe;De[72]=[qe,yu];De[104]=[qe,yu];De[87]=[qe,gu];De[119]=[qe,gu];function Ud(e,t,n){let r=this,i,a;return o;function o(p){return !lo(p)||!xu.call(r,r.previous)||uo(r.events)?n(p):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),l(p))}function l(p){return lo(p)?(e.consume(p),l):p===64?(e.consume(p),s):n(p)}function s(p){return p===46?e.check(Od,c,u)(p):p===45||p===95||ie(p)?(a=true,e.consume(p),s):c(p)}function u(p){return e.consume(p),i=true,s}function c(p){return a&&i&&pe(r.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),t(p)):n(p)}}function Bd(e,t,n){let r=this;return i;function i(o){return o!==87&&o!==119||!vu.call(r,r.previous)||uo(r.events)?n(o):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check(Fd,e.attempt(mu,e.attempt(du,a),n),n)(o))}function a(o){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),t(o)}}function jd(e,t,n){let r=this,i="",a=false;return o;function o(p){return (p===72||p===104)&&bu.call(r,r.previous)&&!uo(r.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),i+=String.fromCodePoint(p),e.consume(p),l):n(p)}function l(p){if(pe(p)&&i.length<5)return i+=String.fromCodePoint(p),e.consume(p),l;if(p===58){let f=i.toLowerCase();if(f==="http"||f==="https")return e.consume(p),s}return n(p)}function s(p){return p===47?(e.consume(p),a?u:(a=true,s)):n(p)}function u(p){return p===null||ct(p)||X(p)||Re(p)||pt(p)?n(p):e.attempt(mu,e.attempt(du,c),n)(p)}function c(p){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),t(p)}}function Hd(e,t,n){let r=0;return i;function i(o){return (o===87||o===119)&&r<3?(r++,e.consume(o),i):o===46&&r===3?(e.consume(o),a):n(o)}function a(o){return o===null?n(o):t(o)}}function Vd(e,t,n){let r,i,a;return o;function o(u){return u===46||u===95?e.check(hu,s,l)(u):u===null||X(u)||Re(u)||u!==45&&pt(u)?s(u):(a=true,e.consume(u),o)}function l(u){return u===95?r=true:(i=r,r=void 0),e.consume(u),o}function s(u){return i||r||!a?n(u):t(u)}}function Wd(e,t){let n=0,r=0;return i;function i(o){return o===40?(n++,e.consume(o),i):o===41&&r<n?a(o):o===33||o===34||o===38||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===60||o===63||o===93||o===95||o===126?e.check(hu,t,a)(o):o===null||X(o)||Re(o)?t(o):(e.consume(o),i)}function a(o){return o===41&&r++,e.consume(o),i}}function $d(e,t,n){return r;function r(l){return l===33||l===34||l===39||l===41||l===42||l===44||l===46||l===58||l===59||l===63||l===95||l===126?(e.consume(l),r):l===38?(e.consume(l),a):l===93?(e.consume(l),i):l===60||l===null||X(l)||Re(l)?t(l):n(l)}function i(l){return l===null||l===40||l===91||X(l)||Re(l)?t(l):r(l)}function a(l){return pe(l)?o(l):n(l)}function o(l){return l===59?(e.consume(l),r):pe(l)?(e.consume(l),o):n(l)}}function qd(e,t,n){return r;function r(a){return e.consume(a),i}function i(a){return ie(a)?n(a):t(a)}}function vu(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||X(e)}function bu(e){return !pe(e)}function xu(e){return !(e===47||lo(e))}function lo(e){return e===43||e===45||e===46||e===95||ie(e)}function uo(e){let t=e.length,n=false;for(;t--;){let r=e[t][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){n=true;break}if(r._gfmAutolinkLiteralWalkedInto){n=false;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=true),n}var Yd={tokenize:eh,partial:true};function co(){return {document:{91:{name:"gfmFootnoteDefinition",tokenize:Jd,continuation:{tokenize:Qd},exit:Zd}},text:{91:{name:"gfmFootnoteCall",tokenize:Gd},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:Kd,resolveTo:Xd}}}}function Kd(e,t,n){let r=this,i=r.events.length,a=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o;for(;i--;){let s=r.events[i][1];if(s.type==="labelImage"){o=s;break}if(s.type==="gfmFootnoteCall"||s.type==="labelLink"||s.type==="label"||s.type==="image"||s.type==="link")break}return l;function l(s){if(!o||!o._balanced)return n(s);let u=ye(r.sliceSerialize({start:o.end,end:r.now()}));return u.codePointAt(0)!==94||!a.includes(u.slice(1))?n(s):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(s),e.exit("gfmFootnoteCallLabelMarker"),t(s))}}function Xd(e,t){let n=e.length;for(;n--;)if(e[n][1].type==="labelImage"&&e[n][0]==="enter"){e[n][1];break}e[n+1][1].type="data",e[n+3][1].type="gfmFootnoteCallLabelMarker";let i={type:"gfmFootnoteCall",start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},a={type:"gfmFootnoteCallMarker",start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};a.end.column++,a.end.offset++,a.end._bufferIndex++;let o={type:"gfmFootnoteCallString",start:Object.assign({},a.end),end:Object.assign({},e[e.length-1][1].start)},l={type:"chunkString",contentType:"string",start:Object.assign({},o.start),end:Object.assign({},o.end)},s=[e[n+1],e[n+2],["enter",i,t],e[n+3],e[n+4],["enter",a,t],["exit",a,t],["enter",o,t],["enter",l,t],["exit",l,t],["exit",o,t],e[e.length-2],e[e.length-1],["exit",i,t]];return e.splice(n,e.length-n+1,...s),e}function Gd(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a=0,o;return l;function l(p){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(p),e.exit("gfmFootnoteCallLabelMarker"),s}function s(p){return p!==94?n(p):(e.enter("gfmFootnoteCallMarker"),e.consume(p),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",u)}function u(p){if(a>999||p===93&&!o||p===null||p===91||X(p))return n(p);if(p===93){e.exit("chunkString");let f=e.exit("gfmFootnoteCallString");return i.includes(ye(r.sliceSerialize(f)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(p),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),t):n(p)}return X(p)||(o=true),a++,e.consume(p),p===92?c:u}function c(p){return p===91||p===92||p===93?(e.consume(p),a++,u):u(p)}}function Jd(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a,o=0,l;return s;function s(d){return e.enter("gfmFootnoteDefinition")._container=true,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionLabelMarker"),u}function u(d){return d===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",c):n(d)}function c(d){if(o>999||d===93&&!l||d===null||d===91||X(d))return n(d);if(d===93){e.exit("chunkString");let y=e.exit("gfmFootnoteDefinitionLabelString");return a=ye(r.sliceSerialize(y)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(d),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),f}return X(d)||(l=true),o++,e.consume(d),d===92?p:c}function p(d){return d===91||d===92||d===93?(e.consume(d),o++,c):c(d)}function f(d){return d===58?(e.enter("definitionMarker"),e.consume(d),e.exit("definitionMarker"),i.includes(a)||i.push(a),D(e,m,"gfmFootnoteDefinitionWhitespace")):n(d)}function m(d){return t(d)}}function Qd(e,t,n){return e.check(Ne,t,e.attempt(Yd,t,n))}function Zd(e){e.exit("gfmFootnoteDefinition");}function eh(e,t,n){let r=this;return D(e,i,"gfmFootnoteDefinitionIndent",5);function i(a){let o=r.events[r.events.length-1];return o&&o[1].type==="gfmFootnoteDefinitionIndent"&&o[2].sliceSerialize(o[1],true).length===4?t(a):n(a)}}function po(e){let n=(e||{}).singleTilde,r={name:"strikethrough",tokenize:a,resolveAll:i};return n==null&&(n=true),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function i(o,l){let s=-1;for(;++s<o.length;)if(o[s][0]==="enter"&&o[s][1].type==="strikethroughSequenceTemporary"&&o[s][1]._close){let u=s;for(;u--;)if(o[u][0]==="exit"&&o[u][1].type==="strikethroughSequenceTemporary"&&o[u][1]._open&&o[s][1].end.offset-o[s][1].start.offset===o[u][1].end.offset-o[u][1].start.offset){o[s][1].type="strikethroughSequence",o[u][1].type="strikethroughSequence";let c={type:"strikethrough",start:Object.assign({},o[u][1].start),end:Object.assign({},o[s][1].end)},p={type:"strikethroughText",start:Object.assign({},o[u][1].end),end:Object.assign({},o[s][1].start)},f=[["enter",c,l],["enter",o[u][1],l],["exit",o[u][1],l],["enter",p,l]],m=l.parser.constructs.insideSpan.null;m&&se(f,f.length,0,Je(m,o.slice(u+1,s),l)),se(f,f.length,0,[["exit",p,l],["enter",o[s][1],l],["exit",o[s][1],l],["exit",c,l]]),se(o,u-1,s-u+3,f),s=u+f.length-2;break}}for(s=-1;++s<o.length;)o[s][1].type==="strikethroughSequenceTemporary"&&(o[s][1].type="data");return o}function a(o,l,s){let u=this.previous,c=this.events,p=0;return f;function f(d){return u===126&&c[c.length-1][1].type!=="characterEscape"?s(d):(o.enter("strikethroughSequenceTemporary"),m(d))}function m(d){let y=$e(u);if(d===126)return p>1?s(d):(o.consume(d),p++,m);if(p<2&&!n)return s(d);let w=o.exit("strikethroughSequenceTemporary"),v=$e(d);return w._open=!v||v===2&&!!y,w._close=!y||y===2&&!!v,l(d)}}}var sr=class{constructor(){this.map=[];}add(t,n,r){th(this,t,n,r);}consume(t){if(this.map.sort(function(a,o){return a[0]-o[0]}),this.map.length===0)return;let n=this.map.length,r=[];for(;n>0;)n-=1,r.push(t.slice(this.map[n][0]+this.map[n][1]),this.map[n][2]),t.length=this.map[n][0];r.push(t.slice()),t.length=0;let i=r.pop();for(;i;){for(let a of i)t.push(a);i=r.pop();}this.map.length=0;}};function th(e,t,n,r){let i=0;if(!(n===0&&r.length===0)){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1;}e.map.push([t,n,r]);}}function wu(e,t){let n=false,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]==="enter")i[1].type==="tableContent"&&r.push(e[t+1][1].type==="tableDelimiterMarker"?"left":"none");else if(i[1].type==="tableContent"){if(e[t-1][1].type==="tableDelimiterMarker"){let a=r.length-1;r[a]=r[a]==="left"?"center":"right";}}else if(i[1].type==="tableDelimiterRow")break}else i[0]==="enter"&&i[1].type==="tableDelimiterRow"&&(n=true);t+=1;}return r}function fo(){return {flow:{null:{name:"table",tokenize:nh,resolveAll:rh}}}}function nh(e,t,n){let r=this,i=0,a=0,o;return l;function l(x){let Q=r.events.length-1;for(;Q>-1;){let H=r.events[Q][1].type;if(H==="lineEnding"||H==="linePrefix")Q--;else break}let K=Q>-1?r.events[Q][1].type:null,T=K==="tableHead"||K==="tableRow"?k:s;return T===k&&r.parser.lazy[r.now().line]?n(x):T(x)}function s(x){return e.enter("tableHead"),e.enter("tableRow"),u(x)}function u(x){return x===124||(o=true,a+=1),c(x)}function c(x){return x===null?n(x):I(x)?a>1?(a=0,r.interrupt=true,e.exit("tableRow"),e.enter("lineEnding"),e.consume(x),e.exit("lineEnding"),m):n(x):O(x)?D(e,c,"whitespace")(x):(a+=1,o&&(o=false,i+=1),x===124?(e.enter("tableCellDivider"),e.consume(x),e.exit("tableCellDivider"),o=true,c):(e.enter("data"),p(x)))}function p(x){return x===null||x===124||X(x)?(e.exit("data"),c(x)):(e.consume(x),x===92?f:p)}function f(x){return x===92||x===124?(e.consume(x),p):p(x)}function m(x){return r.interrupt=false,r.parser.lazy[r.now().line]?n(x):(e.enter("tableDelimiterRow"),o=false,O(x)?D(e,d,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(x):d(x))}function d(x){return x===45||x===58?w(x):x===124?(o=true,e.enter("tableCellDivider"),e.consume(x),e.exit("tableCellDivider"),y):P(x)}function y(x){return O(x)?D(e,w,"whitespace")(x):w(x)}function w(x){return x===58?(a+=1,o=true,e.enter("tableDelimiterMarker"),e.consume(x),e.exit("tableDelimiterMarker"),v):x===45?(a+=1,v(x)):x===null||I(x)?M(x):P(x)}function v(x){return x===45?(e.enter("tableDelimiterFiller"),z(x)):P(x)}function z(x){return x===45?(e.consume(x),z):x===58?(o=true,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(x),e.exit("tableDelimiterMarker"),S):(e.exit("tableDelimiterFiller"),S(x))}function S(x){return O(x)?D(e,M,"whitespace")(x):M(x)}function M(x){return x===124?d(x):x===null||I(x)?!o||i!==a?P(x):(e.exit("tableDelimiterRow"),e.exit("tableHead"),t(x)):P(x)}function P(x){return n(x)}function k(x){return e.enter("tableRow"),$(x)}function $(x){return x===124?(e.enter("tableCellDivider"),e.consume(x),e.exit("tableCellDivider"),$):x===null||I(x)?(e.exit("tableRow"),t(x)):O(x)?D(e,$,"whitespace")(x):(e.enter("data"),Y(x))}function Y(x){return x===null||x===124||X(x)?(e.exit("data"),$(x)):(e.consume(x),x===92?q:Y)}function q(x){return x===92||x===124?(e.consume(x),Y):Y(x)}}function rh(e,t){let n=-1,r=true,i=0,a=[0,0,0,0],o=[0,0,0,0],l=false,s=0,u,c,p,f=new sr;for(;++n<e.length;){let m=e[n],d=m[1];m[0]==="enter"?d.type==="tableHead"?(l=false,s!==0&&(ku(f,t,s,u,c),c=void 0,s=0),u={type:"table",start:Object.assign({},d.start),end:Object.assign({},d.end)},f.add(n,0,[["enter",u,t]])):d.type==="tableRow"||d.type==="tableDelimiterRow"?(r=true,p=void 0,a=[0,0,0,0],o=[0,n+1,0,0],l&&(l=false,c={type:"tableBody",start:Object.assign({},d.start),end:Object.assign({},d.end)},f.add(n,0,[["enter",c,t]])),i=d.type==="tableDelimiterRow"?2:c?3:1):i&&(d.type==="data"||d.type==="tableDelimiterMarker"||d.type==="tableDelimiterFiller")?(r=false,o[2]===0&&(a[1]!==0&&(o[0]=o[1],p=ur(f,t,a,i,void 0,p),a=[0,0,0,0]),o[2]=n)):d.type==="tableCellDivider"&&(r?r=false:(a[1]!==0&&(o[0]=o[1],p=ur(f,t,a,i,void 0,p)),a=o,o=[a[1],n,0,0])):d.type==="tableHead"?(l=true,s=n):d.type==="tableRow"||d.type==="tableDelimiterRow"?(s=n,a[1]!==0?(o[0]=o[1],p=ur(f,t,a,i,n,p)):o[1]!==0&&(p=ur(f,t,o,i,n,p)),i=0):i&&(d.type==="data"||d.type==="tableDelimiterMarker"||d.type==="tableDelimiterFiller")&&(o[3]=n);}for(s!==0&&ku(f,t,s,u,c),f.consume(t.events),n=-1;++n<t.events.length;){let m=t.events[n];m[0]==="enter"&&m[1].type==="table"&&(m[1]._align=wu(t.events,n));}return e}function ur(e,t,n,r,i,a){let o=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",l="tableContent";n[0]!==0&&(a.end=Object.assign({},Ft(t.events,n[0])),e.add(n[0],0,[["exit",a,t]]));let s=Ft(t.events,n[1]);if(a={type:o,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[["enter",a,t]]),n[2]!==0){let u=Ft(t.events,n[2]),c=Ft(t.events,n[3]),p={type:l,start:Object.assign({},u),end:Object.assign({},c)};if(e.add(n[2],0,[["enter",p,t]]),r!==2){let f=t.events[n[2]],m=t.events[n[3]];if(f[1].end=Object.assign({},m[1].end),f[1].type="chunkText",f[1].contentType="text",n[3]>n[2]+1){let d=n[2]+1,y=n[3]-n[2]-1;e.add(d,y,[]);}}e.add(n[3]+1,0,[["exit",p,t]]);}return i!==void 0&&(a.end=Object.assign({},Ft(t.events,i)),e.add(i,0,[["exit",a,t]]),a=void 0),a}function ku(e,t,n,r,i){let a=[],o=Ft(t.events,n);i&&(i.end=Object.assign({},o),a.push(["exit",i,t])),r.end=Object.assign({},o),a.push(["exit",r,t]),e.add(n+1,0,a);}function Ft(e,t){let n=e[t],r=n[0]==="enter"?"start":"end";return n[1][r]}var ih={name:"tasklistCheck",tokenize:oh};function mo(){return {text:{91:ih}}}function oh(e,t,n){let r=this;return i;function i(s){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(s):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),a)}function a(s){return X(s)?(e.enter("taskListCheckValueUnchecked"),e.consume(s),e.exit("taskListCheckValueUnchecked"),o):s===88||s===120?(e.enter("taskListCheckValueChecked"),e.consume(s),e.exit("taskListCheckValueChecked"),o):n(s)}function o(s){return s===93?(e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),l):n(s)}function l(s){return I(s)?t(s):O(s)?e.check({tokenize:ah},t,n)(s):n(s)}}function ah(e,t,n){return D(e,r,"whitespace");function r(i){return i===null?n(i):t(i)}}function _u(e){return Dn([so(),co(),po(e),fo(),mo()])}var lh={};function cr(e){let t=this,n=e||lh,r=t.data(),i=r.micromarkExtensions||(r.micromarkExtensions=[]),a=r.fromMarkdownExtensions||(r.fromMarkdownExtensions=[]),o=r.toMarkdownExtensions||(r.toMarkdownExtensions=[]);i.push(_u(n)),a.push(oo()),o.push(ao(n));}var sh="af70690-2026-12-25T14:50:04.338Z".split("-")[0],uh="https://chat.converzen.de",zu=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.159 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"})}),Su=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-6 cvz-h-6",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 18L18 6M6 6l12 12"})}),ch=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"})}),ph=()=>b("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor",className:"cvz-w-5 cvz-h-5",children:b("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"})}),Ot=({custom:e,fallback:t,className:n})=>e?b("span",{className:n,dangerouslySetInnerHTML:{__html:e}}):t,fh=({title:e,subtitle:t,onClose:n,onClear:r,darkMode:i,icons:a,authControl:o,accessory:l})=>b("div",{className:`cvz-p-4 cvz-shadow-md cvz-flex cvz-justify-between cvz-items-start ${i?"cvz-bg-gradient-to-b cvz-from-gray-900 cvz-to-gray-800 cvz-text-white":"cvz-bg-gradient-to-b cvz-from-blue-600 cvz-to-blue-500 cvz-text-white"}`,children:[b("div",{className:"cvz-flex cvz-items-center cvz-gap-3",children:[b("div",{className:"cvz-relative",children:[b("div",{className:`cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-border-2 ${i?"cvz-border-gray-800":"cvz-border-blue-600"}`}),b("div",{className:"cvz-absolute cvz-top-0 cvz-left-0 cvz-w-2.5 cvz-h-2.5 cvz-bg-green-400 cvz-rounded-full cvz-animate-ping cvz-opacity-75"})]}),b("div",{children:[b("h3",{className:"cvz-font-bold cvz-text-lg cvz-leading-tight",children:e}),t&&b("p",{className:`cvz-text-xs cvz-mt-0.5 ${i?"cvz-text-gray-300":"cvz-text-blue-100"}`,children:t})]})]}),b("div",{className:"cvz-flex cvz-gap-2 cvz-items-center",children:[l,o,b("button",{onClick:r,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Clear History",children:b(Ot,{custom:a?.clear,fallback:b(ph,{}),className:"cvz-w-5 cvz-h-5"})}),b("button",{onClick:n,className:`cvz-transition-colors cvz-p-1 cvz-rounded-md ${i?"cvz-text-gray-400 cvz-hover:cvz-text-white cvz-hover:cvz-bg-gray-700/50":"cvz-text-blue-200 cvz-hover:cvz-text-white cvz-hover:cvz-bg-blue-600/50"}`,title:"Close Chat",children:b(Ot,{custom:a?.close,fallback:b(Su,{}),className:"cvz-w-6 cvz-h-6"})})]})]}),mh=({content:e,enableMarkdown:t,darkMode:n})=>t?b("div",{className:"cvz-markdown-content",children:b(Ti,{remarkPlugins:[cr],components:{p:({children:r})=>b("p",{className:`cvz-mb-2 cvz-last:cvz-mb-0 ${n?"cvz-text-gray-100":""}`,children:r}),h1:({children:r})=>b("h1",{className:`cvz-text-xl cvz-font-bold cvz-mb-2 cvz-mt-4 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h2:({children:r})=>b("h2",{className:`cvz-text-lg cvz-font-bold cvz-mb-2 cvz-mt-3 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),h3:({children:r})=>b("h3",{className:`cvz-text-base cvz-font-bold cvz-mb-1 cvz-mt-2 cvz-first:cvz-mt-0 ${n?"cvz-text-gray-100":""}`,children:r}),ul:({children:r})=>b("ul",{className:`cvz-list-disc cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),ol:({children:r})=>b("ol",{className:`cvz-list-decimal cvz-list-inside cvz-mb-2 cvz-space-y-1 ${n?"cvz-text-gray-100":""}`,children:r}),li:({children:r})=>b("li",{className:"cvz-ml-2",children:r}),code:({children:r})=>b("code",{className:`cvz-px-1 cvz-py-0.5 cvz-rounded cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),pre:({children:r})=>b("pre",{className:`cvz-p-2 cvz-rounded cvz-overflow-x-auto cvz-mb-2 cvz-text-sm cvz-font-mono ${n?"cvz-bg-gray-700 cvz-text-gray-100":"cvz-bg-gray-100"}`,children:r}),blockquote:({children:r})=>b("blockquote",{className:`cvz-border-l-4 cvz-pl-3 cvz-italic cvz-mb-2 ${n?"cvz-border-gray-600 cvz-text-gray-300":"cvz-border-gray-300"}`,children:r}),strong:({children:r})=>b("strong",{className:"cvz-font-bold",children:r}),em:({children:r})=>b("em",{className:"cvz-italic",children:r}),a:({children:r,href:i})=>b("a",{href:i,className:`cvz-underline ${n?"cvz-text-blue-400 cvz-hover:cvz-text-blue-300":"cvz-text-blue-600 cvz-hover:cvz-text-blue-800"}`,target:"_blank",rel:"noopener noreferrer",children:r}),table:({children:r})=>b("div",{className:"cvz-overflow-x-auto cvz-mb-2",children:b("table",{className:`cvz-w-full cvz-text-sm cvz-border-collapse ${n?"cvz-text-gray-100":""}`,children:r})}),thead:({children:r})=>b("thead",{className:`${n?"cvz-bg-gray-700":"cvz-bg-gray-100"}`,children:r}),tbody:({children:r})=>b("tbody",{children:r}),tr:({children:r})=>b("tr",{className:`cvz-border-b ${n?"cvz-border-gray-600":"cvz-border-gray-200"}`,children:r}),th:({children:r})=>b("th",{className:`cvz-px-3 cvz-py-1.5 cvz-text-left cvz-font-semibold cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r}),td:({children:r})=>b("td",{className:`cvz-px-3 cvz-py-1.5 cvz-border ${n?"cvz-border-gray-600":"cvz-border-gray-300"}`,children:r})},children:e})}):Me("span",null,e),dh="Anzeige",hh=({cards:e,sponsoredLabel:t,darkMode:n})=>b("div",{className:"cvz-mt-2 cvz-flex cvz-flex-col cvz-gap-2","data-cvz-cards":true,children:e.map(r=>{let i=r.sponsored!==false;return b("a",{href:r.url,target:"_blank",rel:i?"sponsored noopener noreferrer":"noopener noreferrer",className:`cvz-flex cvz-gap-3 cvz-items-center cvz-p-2 cvz-rounded-xl cvz-border cvz-no-underline cvz-transition-colors ${n?"cvz-bg-gray-800 cvz-border-gray-700 cvz-text-gray-100 hover:cvz-bg-gray-700":"cvz-bg-white cvz-border-gray-200 cvz-text-gray-800 hover:cvz-bg-gray-50"}`,children:[r.imageUrl&&b("img",{src:r.imageUrl,alt:"",loading:"lazy",className:"cvz-w-12 cvz-h-12 cvz-rounded-lg cvz-object-cover cvz-flex-shrink-0"}),b("span",{className:"cvz-flex cvz-flex-col cvz-min-w-0 cvz-text-xs",children:[i&&b("span",{className:`cvz-uppercase cvz-tracking-wide cvz-font-semibold ${n?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:t||dh}),b("span",{className:"cvz-font-semibold cvz-text-sm cvz-truncate",children:r.title}),r.description&&b("span",{className:n?"cvz-text-gray-300":"cvz-text-gray-600",children:r.description}),r.merchant&&b("span",{className:n?"cvz-text-gray-400":"cvz-text-gray-500",children:r.merchant})]})]},r.url)})}),gh=({messages:e,isStreaming:t,streamingMessage:n,thinkingMessage:r,activeToolCall:i,isFinalizingRef:a,messagesEndRef:o,enableMarkdown:l,darkMode:s,icons:u,sponsoredLabel:c,interruptedLabel:p})=>{let f=_n(null),[m,d]=ge(true);return Te(()=>{let y=f.current;if(!y)return;let w=()=>{let{scrollTop:v,scrollHeight:z,clientHeight:S}=y,M=z-v-S<100;d(M);};return y.addEventListener("scroll",w),()=>y.removeEventListener("scroll",w)},[]),Te(()=>{m&&o.current&&o.current.scrollIntoView({behavior:"smooth"});},[e,n,r,i,m,o]),b("div",{ref:f,className:`cvz-flex-1 cvz-overflow-y-auto cvz-p-4 cvz-space-y-4 ${s?"cvz-bg-gray-900 cvz-scrollbar-dark":"cvz-bg-gray-50 cvz-scrollbar-light"}`,children:[e.length===0&&!n&&b("div",{className:`cvz-flex cvz-flex-col cvz-items-center cvz-justify-center cvz-h-full cvz-space-y-2 ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:[b(Ot,{custom:u?.launcher,fallback:b(zu,{}),className:"cvz-w-6 cvz-h-6"}),b("p",{className:"cvz-text-sm",children:"Start a conversation"})]}),e.map(y=>b("div",{children:[b("div",{className:`cvz-flex ${y.role==="USER"?"cvz-justify-end":"cvz-justify-start"}`,children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-text-sm cvz-shadow-sm ${y.role==="USER"?s?"cvz-bg-blue-500 cvz-text-white cvz-rounded-br-none":"cvz-bg-blue-600 cvz-text-white cvz-rounded-br-none":s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border cvz-border-gray-700 cvz-rounded-bl-none":"cvz-bg-white cvz-text-gray-800 cvz-border cvz-border-gray-100 cvz-rounded-bl-none"}`,children:b(mh,{content:y.content,enableMarkdown:l,darkMode:s})})}),y.role==="ASSISTANT"&&y.interrupted&&b("div",{className:`cvz-mt-1 cvz-ml-1 cvz-text-[11px] cvz-italic ${s?"cvz-text-gray-500":"cvz-text-gray-400"}`,"data-cvz-interrupted":true,children:p||"Interrupted"}),y.role==="ASSISTANT"&&y.cards&&y.cards.length>0&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:"cvz-max-w-[85%] cvz-w-full",children:b(hh,{cards:y.cards,sponsoredLabel:c,darkMode:s})})})]},y.createdAt.toString())),t&&n&&!a.current&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-text-sm cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-text-gray-100 cvz-border-gray-700":"cvz-bg-white cvz-text-gray-800 cvz-border-gray-100"}`,children:n})}),t&&!n&&b("div",{className:"cvz-flex cvz-justify-start",children:b("div",{className:`cvz-max-w-[85%] cvz-p-3 cvz-rounded-2xl cvz-rounded-bl-none cvz-shadow-sm cvz-border ${s?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:i?b("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:["Calling ",i,"\u2026"]}):r?b("span",{className:`cvz-text-sm cvz-italic ${s?"cvz-text-gray-400":"cvz-text-gray-500"}`,children:r}):b("div",{className:"cvz-flex cvz-space-x-1",children:[b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"0ms"}}),b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"150ms"}}),b("div",{className:`cvz-w-2 cvz-h-2 cvz-rounded-full cvz-animate-bounce ${s?"cvz-bg-gray-500":"cvz-bg-gray-400"}`,style:{animationDelay:"300ms"}})]})})}),b("div",{ref:o})]})},yh=({value:e,onChange:t,onSubmit:n,isLoading:r,placeholder:i,darkMode:a,icons:o,accessory:l})=>b("form",{onSubmit:n,className:`cvz-p-4 cvz-border-t ${a?"cvz-bg-gray-800 cvz-border-gray-700":"cvz-bg-white cvz-border-gray-100"}`,children:[b("div",{className:"cvz-flex cvz-items-center cvz-gap-2",children:[l,b("div",{className:"cvz-relative cvz-flex cvz-items-center cvz-flex-1",children:[b("input",{type:"text",value:e,onChange:s=>t(s.target.value),placeholder:i,className:`cvz-w-full cvz-border cvz-text-sm cvz-rounded-full cvz-pl-4 cvz-pr-12 cvz-py-3 cvz-focus:cvz-outline-none cvz-focus:cvz-ring-1 cvz-transition-all ${a?"cvz-bg-gray-700 cvz-border-gray-600 cvz-text-gray-100 cvz-placeholder-gray-400 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500":"cvz-bg-gray-50 cvz-border-gray-200 cvz-text-gray-900 cvz-focus:cvz-border-blue-500 cvz-focus:cvz-ring-blue-500"}`}),b("button",{type:"submit",disabled:!e.trim()||r,className:`cvz-absolute cvz-right-2 cvz-p-2 cvz-text-white cvz-rounded-full cvz-disabled:cvz-opacity-50 cvz-transition-colors cvz-shadow-sm ${a?"cvz-bg-blue-500 cvz-hover:cvz-bg-blue-600 cvz-disabled:cvz-hover:cvz-bg-blue-500":"cvz-bg-blue-600 cvz-hover:cvz-bg-blue-700 cvz-disabled:cvz-hover:cvz-bg-blue-600"}`,children:b(Ot,{custom:o?.send,fallback:b(ch,{}),className:"cvz-w-5 cvz-h-5"})})]})]}),b("div",{className:"cvz-text-center cvz-mt-2",children:b("p",{className:`cvz-text-[10px] ${a?"cvz-text-gray-500":"cvz-text-gray-400"}`,children:["Powered by ConverZen",b("span",{className:a?"cvz-text-gray-600":"cvz-text-gray-300",children:[" \xB7 ",sh]})]})})]}),Cu=({config:e,core:t,headerAccessory:n,inputAccessory:r,footer:i})=>{let[a,o]=ge(""),[l,s]=ge(false),u=_n(null),c=async z=>{if(z?.preventDefault(),!a.trim()||t.isStreaming)return;let S=a;o(""),await t.sendMessage(S);},p=async()=>{window.confirm("Are you sure you want to clear your chat history?")&&await t.clearHistory();},f=Ma(e.style),m=Ra(e.style),d=Na(e.style),y=Da(e.style,t.isOpen),w=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="bottom-left")||typeof e.style.position=="object"&&e.style.position.bottom,v=!e.style?.position||typeof e.style.position=="string"&&(e.style.position==="bottom-right"||e.style.position==="top-right")||typeof e.style.position=="object"&&e.style.position.right;return b("div",{className:"cvz-fixed cvz-z-[9999] cvz-font-sans",style:f,children:[b("div",{className:`
          cvz-absolute cvz-rounded-2xl cvz-shadow-2xl cvz-flex cvz-flex-col cvz-overflow-hidden
          cvz-transition-all cvz-duration-300
          ${e.darkMode?"cvz-bg-gray-800":"cvz-bg-white"}
          ${w?"cvz-bottom-20":"cvz-top-20"}
          ${v?"cvz-right-0":"cvz-left-0"}
          ${w&&v?"cvz-origin-bottom-right":w&&!v?"cvz-origin-bottom-left":!w&&v?"cvz-origin-top-right":"cvz-origin-top-left"}
          ${t.isOpen?"cvz-opacity-100 cvz-scale-100 cvz-translate-y-0":"cvz-opacity-0 cvz-scale-95 cvz-translate-y-4 cvz-pointer-events-none"}
        `,style:{...m,borderColor:d,borderWidth:"1px",borderStyle:"solid"},children:[b(fh,{title:e.headerMsg||"Support Chat",subtitle:e.subheaderMsg||"We typically reply in a few minutes",onClose:()=>t.close(),onClear:p,darkMode:e.darkMode,icons:e.icons,accessory:n,authControl:e.endUserLicensing?b("button",{onClick:()=>s(true),className:`cvz-text-xs cvz-font-medium cvz-px-2 cvz-py-1 cvz-rounded-md cvz-transition-colors cvz-whitespace-nowrap ${e.darkMode?"cvz-text-gray-200 hover:cvz-bg-gray-700/50":"cvz-text-white hover:cvz-bg-blue-600/50"}`,title:t.endUserAuth?`Signed in as ${t.endUserAuth.email}`:"Authenticate",children:t.endUserAuth?"Account":"Authenticate"}):void 0}),b("div",{ref:z=>t.setCaptchaContainer(z),className:`cvz-flex cvz-justify-center cvz-overflow-hidden cvz-transition-all cvz-duration-200 ${t.captchaPending?"cvz-max-h-32 cvz-py-2":"cvz-max-h-0 cvz-py-0"}`}),b(gh,{messages:t.messages,isStreaming:t.isStreaming,streamingMessage:t.streamingMessage,thinkingMessage:t.thinkingMessage,activeToolCall:t.activeToolCall,isFinalizingRef:t.isFinalizingRef,messagesEndRef:u,enableMarkdown:e.enableMarkdown,darkMode:e.darkMode,icons:e.icons,sponsoredLabel:e.sponsoredLabel,interruptedLabel:e.voiceInterruptedLabel}),t.showAuthNudge&&!ot(t.endUserAuth)&&b("div",{className:`cvz-px-4 cvz-py-2 cvz-text-xs cvz-flex cvz-items-center cvz-justify-between cvz-gap-2 ${e.darkMode?"cvz-bg-amber-900/40 cvz-text-amber-200":"cvz-bg-amber-50 cvz-text-amber-800"}`,children:[b("span",{children:"You've reached the free limit - authenticate to keep chatting."}),b("button",{onClick:()=>s(true),className:"cvz-underline cvz-font-medium cvz-shrink-0",children:"Authenticate"})]}),b(yh,{value:a,onChange:o,onSubmit:c,isLoading:t.isLoading||t.isStreaming,placeholder:e.promptPlaceholder||"Type a message...",darkMode:e.darkMode,icons:e.icons,accessory:r}),i,e.endUserLicensing&&b(La,{open:l,onClose:()=>s(false),darkMode:e.darkMode,baseUrl:e.chatUrl||uh,getBaseAuth:()=>t.getTenantAuthToken(),endUserAuth:t.endUserAuth,onAuthenticated:t.authenticateEndUser,initialEmail:ba()??void 0})]}),b("button",{onClick:()=>t.isOpen?t.close():t.open(),className:`
          cvz-flex cvz-items-center cvz-justify-center
          cvz-w-14 cvz-h-14 cvz-rounded-full cvz-shadow-lg cvz-transition-all cvz-duration-300
          ${t.isOpen?"cvz-rotate-90":"cvz-hover:cvz-scale-105"}
        `,style:{backgroundColor:y.backgroundColor},onMouseEnter:z=>{!t.isOpen&&e.style?.buttonColor?.hover&&(z.currentTarget.style.backgroundColor=e.style.buttonColor.hover);},onMouseLeave:z=>{t.isOpen||(z.currentTarget.style.backgroundColor=y.backgroundColor);},children:b("div",{className:"cvz-text-white",children:t.isOpen?b(Ot,{custom:e.icons?.close,fallback:b(Su,{}),className:"cvz-w-6 cvz-h-6"}):b(Ot,{custom:e.icons?.launcher,fallback:b(zu,{}),className:"cvz-w-6 cvz-h-6"})})})]})};var vh=({config:e})=>{let t=Pa(e);return b(Cu,{config:e,core:t})},Eu=vh;var Au=`*, ::before, ::after {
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
`;if(j){j.debounceRendering;j.debounceRendering=t=>{requestAnimationFrame(t);};}function Iu(e,t,n="cvz-widget-host"){let r=document.createElement("div");r.id=n,document.body.appendChild(r);let i=r.attachShadow({mode:"open"}),a=document.createElement("style");a.textContent=Au,i.appendChild(a);let o=document.createElement("div");return o.id="cvz-root",i.appendChild(o),Xt(Me(t,{config:e}),o),{hostElement:r,root:o}}var ho=class{hostElement=null;root=null;buildId="af70690-2026-12-25T14:50:04.338Z";init(t){if(this.hostElement){console.warn("cvzWidget is already initialized.");return}console.log("init: Initializing cvzWidget...",this.buildId),{hostElement:this.hostElement,root:this.root}=Iu(t,Eu);}addCards(t){let n=Ta();if(!n){console.warn("addCards: cvzWidget is not initialized.");return}n.addCards(t);}hide(){if(!this.hostElement){console.warn("hide: cvzWidget is not initialized.");return}this.root&&(Xt(null,this.root),this.root=null),this.hostElement&&(this.hostElement.remove(),this.hostElement=null);}},Tu=new ho;typeof window<"u"&&(window.cvzWidget=Tu);var gS=Tu;exports.default=gS;exports.mountApp=Iu;Object.defineProperty(exports,'__esModule',{value:true});return exports;})({});