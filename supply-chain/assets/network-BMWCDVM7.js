import{a as Ms,b as ut}from"./network-chunk-YMHWHSO4.js";var Yt=Ms((tS,xi)=>{"use strict";var Ea=typeof Reflect=="object"?Reflect:null,Dd=Ea&&typeof Ea.apply=="function"?Ea.apply:function(t,a,r){return Function.prototype.apply.call(t,a,r)},Co;Ea&&typeof Ea.ownKeys=="function"?Co=Ea.ownKeys:Object.getOwnPropertySymbols?Co=function(t){return Object.getOwnPropertyNames(t).concat(Object.getOwnPropertySymbols(t))}:Co=function(t){return Object.getOwnPropertyNames(t)};function Kh(e){console&&console.warn&&console.warn(e)}var Pd=Number.isNaN||function(t){return t!==t};function se(){se.init.call(this)}xi.exports=se;xi.exports.once=ep;se.EventEmitter=se;se.prototype._events=void 0;se.prototype._eventsCount=0;se.prototype._maxListeners=void 0;var kd=10;function Eo(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof e)}Object.defineProperty(se,"defaultMaxListeners",{enumerable:!0,get:function(){return kd},set:function(e){if(typeof e!="number"||e<0||Pd(e))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");kd=e}});se.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};se.prototype.setMaxListeners=function(t){if(typeof t!="number"||t<0||Pd(t))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+t+".");return this._maxListeners=t,this};function Fd(e){return e._maxListeners===void 0?se.defaultMaxListeners:e._maxListeners}se.prototype.getMaxListeners=function(){return Fd(this)};se.prototype.emit=function(t){for(var a=[],r=1;r<arguments.length;r++)a.push(arguments[r]);var o=t==="error",n=this._events;if(n!==void 0)o=o&&n.error===void 0;else if(!o)return!1;if(o){var i;if(a.length>0&&(i=a[0]),i instanceof Error)throw i;var s=new Error("Unhandled error."+(i?" ("+i.message+")":""));throw s.context=i,s}var l=n[t];if(l===void 0)return!1;if(typeof l=="function")Dd(l,this,a);else for(var d=l.length,u=Od(l,d),r=0;r<d;++r)Dd(u[r],this,a);return!0};function zd(e,t,a,r){var o,n,i;if(Eo(a),n=e._events,n===void 0?(n=e._events=Object.create(null),e._eventsCount=0):(n.newListener!==void 0&&(e.emit("newListener",t,a.listener?a.listener:a),n=e._events),i=n[t]),i===void 0)i=n[t]=a,++e._eventsCount;else if(typeof i=="function"?i=n[t]=r?[a,i]:[i,a]:r?i.unshift(a):i.push(a),o=Fd(e),o>0&&i.length>o&&!i.warned){i.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+i.length+" "+String(t)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=e,s.type=t,s.count=i.length,Kh(s)}return e}se.prototype.addListener=function(t,a){return zd(this,t,a,!1)};se.prototype.on=se.prototype.addListener;se.prototype.prependListener=function(t,a){return zd(this,t,a,!0)};function Zh(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function Id(e,t,a){var r={fired:!1,wrapFn:void 0,target:e,type:t,listener:a},o=Zh.bind(r);return o.listener=a,r.wrapFn=o,o}se.prototype.once=function(t,a){return Eo(a),this.on(t,Id(this,t,a)),this};se.prototype.prependOnceListener=function(t,a){return Eo(a),this.prependListener(t,Id(this,t,a)),this};se.prototype.removeListener=function(t,a){var r,o,n,i,s;if(Eo(a),o=this._events,o===void 0)return this;if(r=o[t],r===void 0)return this;if(r===a||r.listener===a)--this._eventsCount===0?this._events=Object.create(null):(delete o[t],o.removeListener&&this.emit("removeListener",t,r.listener||a));else if(typeof r!="function"){for(n=-1,i=r.length-1;i>=0;i--)if(r[i]===a||r[i].listener===a){s=r[i].listener,n=i;break}if(n<0)return this;n===0?r.shift():Qh(r,n),r.length===1&&(o[t]=r[0]),o.removeListener!==void 0&&this.emit("removeListener",t,s||a)}return this};se.prototype.off=se.prototype.removeListener;se.prototype.removeAllListeners=function(t){var a,r,o;if(r=this._events,r===void 0)return this;if(r.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):r[t]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete r[t]),this;if(arguments.length===0){var n=Object.keys(r),i;for(o=0;o<n.length;++o)i=n[o],i!=="removeListener"&&this.removeAllListeners(i);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(a=r[t],typeof a=="function")this.removeListener(t,a);else if(a!==void 0)for(o=a.length-1;o>=0;o--)this.removeListener(t,a[o]);return this};function Md(e,t,a){var r=e._events;if(r===void 0)return[];var o=r[t];return o===void 0?[]:typeof o=="function"?a?[o.listener||o]:[o]:a?Jh(o):Od(o,o.length)}se.prototype.listeners=function(t){return Md(this,t,!0)};se.prototype.rawListeners=function(t){return Md(this,t,!1)};se.listenerCount=function(e,t){return typeof e.listenerCount=="function"?e.listenerCount(t):Nd.call(e,t)};se.prototype.listenerCount=Nd;function Nd(e){var t=this._events;if(t!==void 0){var a=t[e];if(typeof a=="function")return 1;if(a!==void 0)return a.length}return 0}se.prototype.eventNames=function(){return this._eventsCount>0?Co(this._events):[]};function Od(e,t){for(var a=new Array(t),r=0;r<t;++r)a[r]=e[r];return a}function Qh(e,t){for(;t+1<e.length;t++)e[t]=e[t+1];e.pop()}function Jh(e){for(var t=new Array(e.length),a=0;a<t.length;++a)t[a]=e[a].listener||e[a];return t}function ep(e,t){return new Promise(function(a,r){function o(i){e.removeListener(t,n),r(i)}function n(){typeof e.removeListener=="function"&&e.removeListener("error",o),a([].slice.call(arguments))}Bd(e,t,n,{once:!0}),t!=="error"&&tp(e,o,{once:!0})})}function tp(e,t,a){typeof e.on=="function"&&Bd(e,"error",t,a)}function Bd(e,t,a,r){if(typeof e.on=="function")r.once?e.once(t,a):e.on(t,a);else if(typeof e.addEventListener=="function")e.addEventListener(t,function o(n){r.once&&e.removeEventListener(t,o),a(n)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}});var Yo=Ms((mS,Su)=>{Su.exports=function(t){return t!==null&&typeof t=="object"&&typeof t.addUndirectedEdgeWithKey=="function"&&typeof t.dropNode=="function"&&typeof t.multi=="boolean"}});var Ns=()=>({checkValidity(e){let t=e.input,a={message:"",isValid:!0,invalidKeys:[]};if(!t)return a;let r=!0;if("checkValidity"in t&&(r=t.checkValidity()),r)return a;if(a.isValid=!1,"validationMessage"in t&&(a.message=t.validationMessage),!("validity"in t))return a.invalidKeys.push("customError"),a;for(let o in t.validity){if(o==="valid")continue;let n=o;t.validity[n]&&a.invalidKeys.push(n)}return a}});var Xr=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};var jf=Object.defineProperty,Xf=Object.getOwnPropertyDescriptor,Os=e=>{throw TypeError(e)},k=(e,t,a,r)=>{for(var o=r>1?void 0:r?Xf(t,a):t,n=e.length-1,i;n>=0;n--)(i=e[n])&&(o=(r?i(t,a,o):i(o))||o);return r&&o&&jf(t,a,o),o},Bs=(e,t,a)=>t.has(e)||Os("Cannot "+a),Gs=(e,t,a)=>(Bs(e,t,"read from private field"),a?a.call(e):t.get(e)),Us=(e,t,a)=>t.has(e)?Os("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),Ws=(e,t,a,r)=>(Bs(e,t,"write to private field"),r?r.call(e,a):t.set(e,a),a);var Yr=globalThis,Kr=Yr.ShadowRoot&&(Yr.ShadyCSS===void 0||Yr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,In=Symbol(),$s=new WeakMap,rr=class{constructor(t,a,r){if(this._$cssResult$=!0,r!==In)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=a}get styleSheet(){let t=this.o,a=this.t;if(Kr&&t===void 0){let r=a!==void 0&&a.length===1;r&&(t=$s.get(a)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&$s.set(a,t))}return t}toString(){return this.cssText}},Hs=e=>new rr(typeof e=="string"?e:e+"",void 0,In),de=(e,...t)=>{let a=e.length===1?e[0]:t.reduce((r,o,n)=>r+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+e[n+1],e[0]);return new rr(a,e,In)},qs=(e,t)=>{if(Kr)e.adoptedStyleSheets=t.map(a=>a instanceof CSSStyleSheet?a:a.styleSheet);else for(let a of t){let r=document.createElement("style"),o=Yr.litNonce;o!==void 0&&r.setAttribute("nonce",o),r.textContent=a.cssText,e.appendChild(r)}},Mn=Kr?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let a="";for(let r of t.cssRules)a+=r.cssText;return Hs(a)})(e):e;var{is:Yf,defineProperty:Kf,getOwnPropertyDescriptor:Zf,getOwnPropertyNames:Qf,getOwnPropertySymbols:Jf,getPrototypeOf:eh}=Object,_t=globalThis,Vs=_t.trustedTypes,th=Vs?Vs.emptyScript:"",ah=_t.reactiveElementPolyfillSupport,or=(e,t)=>e,nr={toAttribute(e,t){switch(t){case Boolean:e=e?th:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let a=e;switch(t){case Boolean:a=e!==null;break;case Number:a=e===null?null:Number(e);break;case Object:case Array:try{a=JSON.parse(e)}catch{a=null}}return a}},Zr=(e,t)=>!Yf(e,t),js={attribute:!0,type:String,converter:nr,reflect:!1,useDefault:!1,hasChanged:Zr};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),_t.litPropertyMetadata??(_t.litPropertyMetadata=new WeakMap);var ct=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,a=js){if(a.state&&(a.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((a=Object.create(a)).wrapped=!0),this.elementProperties.set(t,a),!a.noAccessor){let r=Symbol(),o=this.getPropertyDescriptor(t,r,a);o!==void 0&&Kf(this.prototype,t,o)}}static getPropertyDescriptor(t,a,r){let{get:o,set:n}=Zf(this.prototype,t)??{get(){return this[a]},set(i){this[a]=i}};return{get:o,set(i){let s=o?.call(this);n?.call(this,i),this.requestUpdate(t,s,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??js}static _$Ei(){if(this.hasOwnProperty(or("elementProperties")))return;let t=eh(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(or("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(or("properties"))){let a=this.properties,r=[...Qf(a),...Jf(a)];for(let o of r)this.createProperty(o,a[o])}let t=this[Symbol.metadata];if(t!==null){let a=litPropertyMetadata.get(t);if(a!==void 0)for(let[r,o]of a)this.elementProperties.set(r,o)}this._$Eh=new Map;for(let[a,r]of this.elementProperties){let o=this._$Eu(a,r);o!==void 0&&this._$Eh.set(o,a)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let a=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let o of r)a.unshift(Mn(o))}else t!==void 0&&a.push(Mn(t));return a}static _$Eu(t,a){let r=a.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,a=this.constructor.elementProperties;for(let r of a.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return qs(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,a,r){this._$AK(t,r)}_$ET(t,a){let r=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,r);if(o!==void 0&&r.reflect===!0){let n=(r.converter?.toAttribute!==void 0?r.converter:nr).toAttribute(a,r.type);this._$Em=t,n==null?this.removeAttribute(o):this.setAttribute(o,n),this._$Em=null}}_$AK(t,a){let r=this.constructor,o=r._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let n=r.getPropertyOptions(o),i=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:nr;this._$Em=o;let s=i.fromAttribute(a,n.type);this[o]=s??this._$Ej?.get(o)??s,this._$Em=null}}requestUpdate(t,a,r,o=!1,n){if(t!==void 0){let i=this.constructor;if(o===!1&&(n=this[t]),r??(r=i.getPropertyOptions(t)),!((r.hasChanged??Zr)(n,a)||r.useDefault&&r.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,r))))return;this.C(t,a,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,a,{useDefault:r,reflect:o,wrapped:n},i){r&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,i??a??this[t]),n!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(a=void 0),this._$AL.set(t,a)),o===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(a){Promise.reject(a)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[o,n]of this._$Ep)this[o]=n;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[o,n]of r){let{wrapped:i}=n,s=this[o];i!==!0||this._$AL.has(o)||s===void 0||this.C(o,void 0,n,s)}}let t=!1,a=this._$AL;try{t=this.shouldUpdate(a),t?(this.willUpdate(a),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(a)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(a)}willUpdate(t){}_$AE(t){this._$EO?.forEach(a=>a.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(a=>this._$ET(a,this[a]))),this._$EM()}updated(t){}firstUpdated(t){}};ct.elementStyles=[],ct.shadowRootOptions={mode:"open"},ct[or("elementProperties")]=new Map,ct[or("finalized")]=new Map,ah?.({ReactiveElement:ct}),(_t.reactiveElementVersions??(_t.reactiveElementVersions=[])).push("2.1.2");var sr=globalThis,Xs=e=>e,Qr=sr.trustedTypes,Ys=Qr?Qr.createPolicy("lit-html",{createHTML:e=>e}):void 0,On="$lit$",ft=`lit$${Math.random().toFixed(9).slice(2)}$`,Bn="?"+ft,rh=`<${Bn}>`,Nt=document,lr=()=>Nt.createComment(""),dr=e=>e===null||typeof e!="object"&&typeof e!="function",Gn=Array.isArray,tl=e=>Gn(e)||typeof e?.[Symbol.iterator]=="function",Nn=`[ 	
\f\r]`,ir=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ks=/-->/g,Zs=/>/g,It=RegExp(`>|${Nn}(?:([^\\s"'>=/]+)(${Nn}*=${Nn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Qs=/'/g,Js=/"/g,al=/^(?:script|style|textarea|title)$/i,Un=e=>(t,...a)=>({_$litType$:e,strings:t,values:a}),ie=Un(1),rl=Un(2),ol=Un(3),Ve=Symbol.for("lit-noChange"),ue=Symbol.for("lit-nothing"),el=new WeakMap,Mt=Nt.createTreeWalker(Nt,129);function nl(e,t){if(!Gn(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ys!==void 0?Ys.createHTML(t):t}var il=(e,t)=>{let a=e.length-1,r=[],o,n=t===2?"<svg>":t===3?"<math>":"",i=ir;for(let s=0;s<a;s++){let l=e[s],d,u,c=-1,h=0;for(;h<l.length&&(i.lastIndex=h,u=i.exec(l),u!==null);)h=i.lastIndex,i===ir?u[1]==="!--"?i=Ks:u[1]!==void 0?i=Zs:u[2]!==void 0?(al.test(u[2])&&(o=RegExp("</"+u[2],"g")),i=It):u[3]!==void 0&&(i=It):i===It?u[0]===">"?(i=o??ir,c=-1):u[1]===void 0?c=-2:(c=i.lastIndex-u[2].length,d=u[1],i=u[3]===void 0?It:u[3]==='"'?Js:Qs):i===Js||i===Qs?i=It:i===Ks||i===Zs?i=ir:(i=It,o=void 0);let f=i===It&&e[s+1].startsWith("/>")?" ":"";n+=i===ir?l+rh:c>=0?(r.push(d),l.slice(0,c)+On+l.slice(c)+ft+f):l+ft+(c===-2?s:f)}return[nl(e,n+(e[a]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},ur=class e{constructor({strings:t,_$litType$:a},r){let o;this.parts=[];let n=0,i=0,s=t.length-1,l=this.parts,[d,u]=il(t,a);if(this.el=e.createElement(d,r),Mt.currentNode=this.el.content,a===2||a===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(o=Mt.nextNode())!==null&&l.length<s;){if(o.nodeType===1){if(o.hasAttributes())for(let c of o.getAttributeNames())if(c.endsWith(On)){let h=u[i++],f=o.getAttribute(c).split(ft),p=/([.?@])?(.*)/.exec(h);l.push({type:1,index:n,name:p[2],strings:f,ctor:p[1]==="."?eo:p[1]==="?"?to:p[1]==="@"?ao:Bt}),o.removeAttribute(c)}else c.startsWith(ft)&&(l.push({type:6,index:n}),o.removeAttribute(c));if(al.test(o.tagName)){let c=o.textContent.split(ft),h=c.length-1;if(h>0){o.textContent=Qr?Qr.emptyScript:"";for(let f=0;f<h;f++)o.append(c[f],lr()),Mt.nextNode(),l.push({type:2,index:++n});o.append(c[h],lr())}}}else if(o.nodeType===8)if(o.data===Bn)l.push({type:2,index:n});else{let c=-1;for(;(c=o.data.indexOf(ft,c+1))!==-1;)l.push({type:7,index:n}),c+=ft.length-1}n++}}static createElement(t,a){let r=Nt.createElement("template");return r.innerHTML=t,r}};function Ot(e,t,a=e,r){if(t===Ve)return t;let o=r!==void 0?a._$Co?.[r]:a._$Cl,n=dr(t)?void 0:t._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),n===void 0?o=void 0:(o=new n(e),o._$AT(e,a,r)),r!==void 0?(a._$Co??(a._$Co=[]))[r]=o:a._$Cl=o),o!==void 0&&(t=Ot(e,o._$AS(e,t.values),o,r)),t}var Jr=class{constructor(t,a){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=a}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:a},parts:r}=this._$AD,o=(t?.creationScope??Nt).importNode(a,!0);Mt.currentNode=o;let n=Mt.nextNode(),i=0,s=0,l=r[0];for(;l!==void 0;){if(i===l.index){let d;l.type===2?d=new fa(n,n.nextSibling,this,t):l.type===1?d=new l.ctor(n,l.name,l.strings,this,t):l.type===6&&(d=new ro(n,this,t)),this._$AV.push(d),l=r[++s]}i!==l?.index&&(n=Mt.nextNode(),i++)}return Mt.currentNode=Nt,o}p(t){let a=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,a),a+=r.strings.length-2):r._$AI(t[a])),a++}},fa=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,a,r,o){this.type=2,this._$AH=ue,this._$AN=void 0,this._$AA=t,this._$AB=a,this._$AM=r,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,a=this._$AM;return a!==void 0&&t?.nodeType===11&&(t=a.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,a=this){t=Ot(this,t,a),dr(t)?t===ue||t==null||t===""?(this._$AH!==ue&&this._$AR(),this._$AH=ue):t!==this._$AH&&t!==Ve&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):tl(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==ue&&dr(this._$AH)?this._$AA.nextSibling.data=t:this.T(Nt.createTextNode(t)),this._$AH=t}$(t){let{values:a,_$litType$:r}=t,o=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=ur.createElement(nl(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===o)this._$AH.p(a);else{let n=new Jr(o,this),i=n.u(this.options);n.p(a),this.T(i),this._$AH=n}}_$AC(t){let a=el.get(t.strings);return a===void 0&&el.set(t.strings,a=new ur(t)),a}k(t){Gn(this._$AH)||(this._$AH=[],this._$AR());let a=this._$AH,r,o=0;for(let n of t)o===a.length?a.push(r=new e(this.O(lr()),this.O(lr()),this,this.options)):r=a[o],r._$AI(n),o++;o<a.length&&(this._$AR(r&&r._$AB.nextSibling,o),a.length=o)}_$AR(t=this._$AA.nextSibling,a){for(this._$AP?.(!1,!0,a);t!==this._$AB;){let r=Xs(t).nextSibling;Xs(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Bt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,a,r,o,n){this.type=1,this._$AH=ue,this._$AN=void 0,this.element=t,this.name=a,this._$AM=o,this.options=n,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=ue}_$AI(t,a=this,r,o){let n=this.strings,i=!1;if(n===void 0)t=Ot(this,t,a,0),i=!dr(t)||t!==this._$AH&&t!==Ve,i&&(this._$AH=t);else{let s=t,l,d;for(t=n[0],l=0;l<n.length-1;l++)d=Ot(this,s[r+l],a,l),d===Ve&&(d=this._$AH[l]),i||(i=!dr(d)||d!==this._$AH[l]),d===ue?t=ue:t!==ue&&(t+=(d??"")+n[l+1]),this._$AH[l]=d}i&&!o&&this.j(t)}j(t){t===ue?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},eo=class extends Bt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===ue?void 0:t}},to=class extends Bt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==ue)}},ao=class extends Bt{constructor(t,a,r,o,n){super(t,a,r,o,n),this.type=5}_$AI(t,a=this){if((t=Ot(this,t,a,0)??ue)===Ve)return;let r=this._$AH,o=t===ue&&r!==ue||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,n=t!==ue&&(r===ue||o);o&&this.element.removeEventListener(this.name,this,r),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ro=class{constructor(t,a,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=a,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){Ot(this,t)}},sl={M:On,P:ft,A:Bn,C:1,L:il,R:Jr,D:tl,V:Ot,I:fa,H:Bt,N:to,U:ao,B:eo,F:ro},oh=sr.litHtmlPolyfillSupport;oh?.(ur,fa),(sr.litHtmlVersions??(sr.litHtmlVersions=[])).push("3.3.3");var ll=(e,t,a)=>{let r=a?.renderBefore??t,o=r._$litPart$;if(o===void 0){let n=a?.renderBefore??null;r._$litPart$=o=new fa(t.insertBefore(lr(),n),n,void 0,a??{})}return o._$AI(e),o};var cr=globalThis,St=class extends ct{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var a;let t=super.createRenderRoot();return(a=this.renderOptions).renderBefore??(a.renderBefore=t.firstChild),t}update(t){let a=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ll(a,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ve}};St._$litElement$=!0,St.finalized=!0,cr.litElementHydrateSupport?.({LitElement:St});var nh=cr.litElementPolyfillSupport;nh?.({LitElement:St});(cr.litElementVersions??(cr.litElementVersions=[])).push("4.2.2");var we=e=>(t,a)=>{a!==void 0?a.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};var ih={attribute:!0,type:String,converter:nr,reflect:!1,hasChanged:Zr},sh=(e=ih,t,a)=>{let{kind:r,metadata:o}=a,n=globalThis.litPropertyMetadata.get(o);if(n===void 0&&globalThis.litPropertyMetadata.set(o,n=new Map),r==="setter"&&((e=Object.create(e)).wrapped=!0),n.set(a.name,e),r==="accessor"){let{name:i}=a;return{set(s){let l=t.get.call(this);t.set.call(this,s),this.requestUpdate(i,l,e,!0,s)},init(s){return s!==void 0&&this.C(i,void 0,e,s),s}}}if(r==="setter"){let{name:i}=a;return function(s){let l=this[i];t.call(this,s),this.requestUpdate(i,l,e,!0,s)}}throw Error("Unsupported decorator location: "+r)};function B(e){return(t,a)=>typeof a=="object"?sh(e,t,a):((r,o,n)=>{let i=o.hasOwnProperty(n);return o.constructor.createProperty(n,r),i?Object.getOwnPropertyDescriptor(o,n):void 0})(e,t,a)}function Pe(e){return B({...e,state:!0,attribute:!1})}var Gt=(e,t,a)=>(a.configurable=!0,a.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,a),a);function ge(e,t){return(a,r,o)=>{let n=i=>i.renderRoot?.querySelector(e)??null;if(t){let{get:i,set:s}=typeof r=="object"?a:o??(()=>{let l=Symbol();return{get(){return this[l]},set(d){this[l]=d}}})();return Gt(a,r,{get(){let l=i.call(this);return l===void 0&&(l=n(this),(l!==null||this.hasUpdated)&&s.call(this,l)),l}})}return Gt(a,r,{get(){return n(this)}})}}var lh=de`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden],
  :host([hidden]) {
    display: none !important;
  }
`,dh=/;\s+$/;function uh(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function dl(e){let{property:t,value:a,element:r}=e;if(a){let o=r.getAttribute("style")||"";o&&(o.match(dh)||(o+=";"),o+=" ");let n=`${t}: ${a}`;return o.includes(n)?void 0:`${o}${n};`}return null}var oo,ve=class extends St{constructor(){super(),Us(this,oo,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,a)=>{if(this.internals?.states)try{a?this.internals.states.add(t):this.internals.states.delete(t)}catch(r){if(String(r).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw r}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,a]of e.elementProperties)a.default==="inherit"&&a.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${a.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[lh,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,a){Gs(this,oo)||(this.constructor.elementProperties.forEach((r,o)=>{r.reflect&&this[o]!=null&&this.initialReflectedProperties.set(o,this[o])}),Ws(this,oo,!0)),super.attributeChangedCallback(e,t,a)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,a)=>{e.has(a)&&this[a]==null&&(this[a]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let a=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});a.error=t,this.dispatchEvent(a)}throw t}}setStyle(e,t){if(!this.style){let a=dl({property:uh(e),value:t,element:this});a&&this.setAttribute("style",a);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let a=dl({property:e,value:t,element:this});a&&this.setAttribute("style",a);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};oo=new WeakMap;k([B()],ve.prototype,"dir",2);k([B()],ve.prototype,"lang",2);k([B({type:Boolean,reflect:!0,attribute:"did-ssr"})],ve.prototype,"didSSR",2);var ch=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),Re=class extends ve{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Xr))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[ch()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let a of t.observedAttributes)e.add(a);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let a of e)t.append(this.name,a);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],a=e[1],r=e[2];r||(r=this.validationTarget),this.internals.setValidity(t,a,r||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,a=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&a),this.customStates.set("user-valid",t&&a)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,a]=e;this.internals.setFormValue(t,a)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},a=this.validationTarget||this.input||void 0,r="";for(let o of e){let{isValid:n,message:i,invalidKeys:s}=o.checkValidity(this);n||(r||(r=i),s?.length>=0&&s.forEach(l=>t[l]=!0))}r||(r=this.validationMessage),this.setValidity(t,r,a)}};Re.formAssociated=!0;k([B({reflect:!0})],Re.prototype,"name",2);k([B({type:Boolean})],Re.prototype,"disabled",2);k([B({state:!0,attribute:!1})],Re.prototype,"valueHasChanged",2);k([B({state:!0,attribute:!1})],Re.prototype,"hasInteracted",2);k([B({attribute:"custom-error",reflect:!0})],Re.prototype,"customError",2);k([B({attribute:!1,state:!0,type:Object})],Re.prototype,"validity",1);var ul={small:"s",medium:"m",large:"l"},cl=new Set;function ha(e,t){t in ul&&!cl.has(`${e}:${t}`)&&(cl.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${ul[t]}" instead. The long-form value will be removed in the next major version.`))}var pa=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=a=>{let r=a.target;(this.slotNames.includes("[default]")&&!r.name||r.name&&this.slotNames.includes(r.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};var ma=de`
  :host([size='xs']) {
    font-size: var(--wa-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    font-size: var(--wa-font-size-s);
  }

  :host([size='m']),
  :host([size='medium']) {
    font-size: var(--wa-font-size-m);
  }

  :host([size='l']),
  :host([size='large']) {
    font-size: var(--wa-font-size-l);
  }

  :host([size='xl']) {
    font-size: var(--wa-font-size-xl);
  }
`;var fl=de`
  @layer wa-component {
    :host {
      display: inline-block;

      /* Workaround because Chrome doesn't like :host(:has()) below
       * https://issues.chromium.org/issues/40062355
       * Firefox doesn't like this nested rule, so both are needed */
      &:has(wa-badge) {
        position: relative;
      }
    }

    /* Apply relative positioning only when needed to position wa-badge
     * This avoids creating a new stacking context for every button */
    :host(:has(wa-badge)) {
      position: relative;
    }
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    transition-property: background, border, box-shadow, color, opacity, transform;
    transition-duration: var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    transform-origin: center;
    cursor: pointer;
    padding: 0 var(--wa-form-control-padding-inline);
    font-family: inherit;
    font-size: inherit;
    font-weight: var(--wa-font-weight-action);
    height: var(--wa-form-control-height);
    width: 100%;

    background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));

    border-color: transparent;
    color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-form-control-border-radius));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-form-control-border-radius));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-form-control-border-radius));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-form-control-border-radius));
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
  }

  /* Hover and active transforms */
  .button:not(.disabled):not(.loading) {
    @media (hover: hover) {
      &:hover {
        transform: var(--wa-button-transform-hover);
      }
    }
    &:active {
      transform: var(--wa-button-transform-active);
    }

    @media (prefers-reduced-motion: reduce) {
      &:hover,
      &:active {
        transform: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled-outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='accent']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
        var(--wa-color-mix-active)
      );
    }
  }

  /* Focus states */
  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled state */
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    /* When disabled, prevent mouse events from bubbling up from children */
    .button {
      pointer-events: none;
    }
  }

  /* Keep it last so Safari doesn't stop parsing this block */
  .button::-moz-focus-inner {
    border: 0;
  }

  /* Icon buttons */
  .button.is-icon-button {
    outline-offset: 2px;
    width: var(--wa-form-control-height);
    aspect-ratio: 1;
  }

  /* Icon buttons with a caret need to grow to fit both the icon and the caret */
  .button.is-icon-button.caret {
    width: auto;
    aspect-ratio: auto;
    min-width: var(--wa-form-control-height);
  }

  /* Pill modifier */
  :host([pill]) .button {
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-border-radius-pill));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-border-radius-pill));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-border-radius-pill));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-border-radius-pill));
  }

  /*
   * Label
   */

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .label {
    display: inline-block;
  }

  .is-icon-button .label {
    display: flex;
    justify-content: center;
  }

  .label::slotted(wa-icon) {
    align-self: center;
  }

  /*
   * Caret modifier
   */

  wa-icon[part='caret'] {
    display: flex;
    align-self: center;
    align-items: center;

    &::part(svg) {
      width: 0.875em;
      height: 0.875em;
    }

    .button:has(&) .end {
      display: none;
    }
  }

  /*
   * Loading modifier
   */

  .loading {
    position: relative;
    cursor: wait;

    .start,
    .label,
    .end,
    .caret {
      /* Hidden with opacity, not visibility, so the label stays in the accessibility tree */
      opacity: 0;

      /* Unlike visibility: hidden, opacity leaves the content clickable */
      pointer-events: none;
    }

    wa-spinner {
      --indicator-color: currentColor;
      --track-color: color-mix(in oklab, currentColor, transparent 90%);

      position: absolute;
      font-size: 1em;
      height: 1em;
      width: 1em;
      top: calc(50% - 0.5em);
      left: calc(50% - 0.5em);
    }
  }

  /*
   * Badges
   */

  .button ::slotted(wa-badge) {
    border-color: var(--wa-color-surface-default);
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  :host(:dir(rtl)) ::slotted(wa-badge) {
    translate: -50% -50%;
  }

  /*
  * Button spacing
  */

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.75em;
  }

  slot[name='end']::slotted(*),
  .button:not(.visually-hidden-label) [part='caret'] {
    margin-inline-start: 0.75em;
  }
`;var no=de`
  :where(:root),
  .wa-neutral,
  :host([variant='neutral']) {
    --wa-color-fill-loud: var(--wa-color-neutral-fill-loud);
    --wa-color-fill-normal: var(--wa-color-neutral-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-neutral-fill-quiet);
    --wa-color-border-loud: var(--wa-color-neutral-border-loud);
    --wa-color-border-normal: var(--wa-color-neutral-border-normal);
    --wa-color-border-quiet: var(--wa-color-neutral-border-quiet);
    --wa-color-on-loud: var(--wa-color-neutral-on-loud);
    --wa-color-on-normal: var(--wa-color-neutral-on-normal);
    --wa-color-on-quiet: var(--wa-color-neutral-on-quiet);
  }

  .wa-brand,
  :host([variant='brand']) {
    --wa-color-fill-loud: var(--wa-color-brand-fill-loud);
    --wa-color-fill-normal: var(--wa-color-brand-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-brand-fill-quiet);
    --wa-color-border-loud: var(--wa-color-brand-border-loud);
    --wa-color-border-normal: var(--wa-color-brand-border-normal);
    --wa-color-border-quiet: var(--wa-color-brand-border-quiet);
    --wa-color-on-loud: var(--wa-color-brand-on-loud);
    --wa-color-on-normal: var(--wa-color-brand-on-normal);
    --wa-color-on-quiet: var(--wa-color-brand-on-quiet);
  }

  .wa-success,
  :host([variant='success']) {
    --wa-color-fill-loud: var(--wa-color-success-fill-loud);
    --wa-color-fill-normal: var(--wa-color-success-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-success-fill-quiet);
    --wa-color-border-loud: var(--wa-color-success-border-loud);
    --wa-color-border-normal: var(--wa-color-success-border-normal);
    --wa-color-border-quiet: var(--wa-color-success-border-quiet);
    --wa-color-on-loud: var(--wa-color-success-on-loud);
    --wa-color-on-normal: var(--wa-color-success-on-normal);
    --wa-color-on-quiet: var(--wa-color-success-on-quiet);
  }

  .wa-warning,
  :host([variant='warning']) {
    --wa-color-fill-loud: var(--wa-color-warning-fill-loud);
    --wa-color-fill-normal: var(--wa-color-warning-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-warning-fill-quiet);
    --wa-color-border-loud: var(--wa-color-warning-border-loud);
    --wa-color-border-normal: var(--wa-color-warning-border-normal);
    --wa-color-border-quiet: var(--wa-color-warning-border-quiet);
    --wa-color-on-loud: var(--wa-color-warning-on-loud);
    --wa-color-on-normal: var(--wa-color-warning-on-normal);
    --wa-color-on-quiet: var(--wa-color-warning-on-quiet);
  }

  .wa-danger,
  :host([variant='danger']) {
    --wa-color-fill-loud: var(--wa-color-danger-fill-loud);
    --wa-color-fill-normal: var(--wa-color-danger-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-danger-fill-quiet);
    --wa-color-border-loud: var(--wa-color-danger-border-loud);
    --wa-color-border-normal: var(--wa-color-danger-border-normal);
    --wa-color-border-quiet: var(--wa-color-danger-border-quiet);
    --wa-color-on-loud: var(--wa-color-danger-on-loud);
    --wa-color-on-normal: var(--wa-color-danger-on-normal);
    --wa-color-on-quiet: var(--wa-color-danger-on-quiet);
  }
`;function xe(e,t){let a={waitUntilFirstUpdate:!1,...t};return(r,o)=>{let{update:n}=r,i=Array.isArray(e)?e:[e];r.update=function(s){i.forEach(l=>{let d=l;if(s.has(d)){let u=s.get(d),c=this[d];u!==c&&(!a.waitUntilFirstUpdate||this.hasUpdated)&&this[o](u,c)}}),n.call(this,s)}}}var Wn=new Set,ga=new Map,ht,$n="ltr",Hn="en",hl=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(hl){let e=new MutationObserver(pl);$n=document.documentElement.dir||"ltr",Hn=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function fr(...e){e.map(t=>{let a=t.$code.toLowerCase();ga.has(a)?ga.set(a,Object.assign(Object.assign({},ga.get(a)),t)):ga.set(a,t),ht||(ht=t)}),pl()}function pl(){hl&&($n=document.documentElement.dir||"ltr",Hn=document.documentElement.lang||navigator.language),[...Wn.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var io=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Wn.add(this.host)}hostDisconnected(){Wn.delete(this.host)}dir(){return`${this.host.dir||$n}`.toLowerCase()}lang(){let t=`${this.host.lang||Hn}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return ht?ht.$code.toLowerCase():"en"}}getTranslationData(t){var a,r;let o;try{o=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let n=o.language.toLowerCase(),i=(r=(a=o.region)===null||a===void 0?void 0:a.toLowerCase())!==null&&r!==void 0?r:"",s=ga.get(`${n}-${i}`),l=ga.get(n);return{locale:o,language:n,region:i,primary:s,secondary:l}}exists(t,a){var r;let{primary:o,secondary:n}=this.getTranslationData((r=a.lang)!==null&&r!==void 0?r:this.lang());return a=Object.assign({includeFallback:!1},a),!!(o&&o[t]||n&&n[t]||a.includeFallback&&ht&&ht[t])}term(t,...a){let{primary:r,secondary:o}=this.getTranslationData(this.lang()),n;if(r&&r[t])n=r[t];else if(o&&o[t])n=o[t];else if(ht&&ht[t])n=ht[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof n=="function"?n(...a):n}date(t,a){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),a).format(t)}number(t,a){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),a).format(t)}relativeTime(t,a,r){return new Intl.RelativeTimeFormat(this.lang(),r).format(t,a)}};var ml={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,a)=>`${e} moved to position ${t} of ${a}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,a)=>`${e}, ${t} of ${a}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,a)=>`${e}\u2013${t} of ${a}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};fr(ml);var gl=ml;var Te=class extends io{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};fr(gl);var so={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},lo=e=>(...t)=>({_$litDirective$:e,values:t}),va=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,a,r){this._$Ct=t,this._$AM=a,this._$Ci=r}_$AS(t,a){return this.update(t,a)}update(t,a){return this.render(...a)}};var De=lo(class extends va{constructor(e){if(super(e),e.type!==so.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(let r in t)t[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(t)}let a=e.element.classList;for(let r of this.st)r in t||(a.remove(r),this.st.delete(r));for(let r in t){let o=!!t[r];o===this.st.has(r)||this.nt?.has(r)||(o?(a.add(r),this.st.add(r)):(a.remove(r),this.st.delete(r)))}return Ve}});var ke=e=>e??ue;var xl=Symbol.for(""),fh=e=>{if(e?.r===xl)return e?._$litStatic$};var qn=(e,...t)=>({_$litStatic$:t.reduce((a,r,o)=>a+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(r)+e[o+1],e[0]),r:xl}),vl=new Map,Vn=e=>(t,...a)=>{let r=a.length,o,n,i=[],s=[],l,d=0,u=!1;for(;d<r;){for(l=t[d];d<r&&(n=a[d],(o=fh(n))!==void 0);)l+=o+t[++d],u=!0;d!==r&&s.push(n),i.push(l),d++}if(d===r&&i.push(t[r]),u){let c=i.join("$$lit$$");(t=vl.get(c))===void 0&&(i.raw=i,vl.set(c,t=i)),a=s}return e(t,...a)},uo=Vn(ie),E2=Vn(rl),A2=Vn(ol);var te=class extends Re{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new pa(this,"[default]","start","end"),this.localize=new Te(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Ns()]}handleSizeChange(){ha(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let a=!1,r=()=>{if(a||(a=!0,window.removeEventListener("click",o),e.defaultPrevented))return;let n=this.constructLightDOMButton();this.parentElement?.append(n),n.click(),n.remove()},o=n=>{n===e&&r()};window.addEventListener("click",o),setTimeout(r)}handleInvalid(){this.dispatchEvent(new Xr)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,a=!1,r=!1,o=!1;[...e].forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE){let i=n;i.localName==="wa-icon"?(a=!0,t||(t=i.label!==void 0)):o=!0}else n.nodeType===Node.TEXT_NODE&&(n.textContent?.trim()||"").length>0&&(r=!0)}),this.isIconButton=a&&!r&&!o,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?qn`a`:qn`button`;return uo`
      <${t}
        part="base button"
        class=${De({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${ke(e?void 0:this.disabled)}
        type=${ke(e?void 0:this.type)}
        title=${this.title}
        name=${ke(e?void 0:this.name)}
        value=${ke(e?void 0:this.value)}
        href=${ke(e?this.href:void 0)}
        target=${ke(e?this.target:void 0)}
        download=${ke(e?this.download:void 0)}
        rel=${ke(e&&this.rel?this.rel:void 0)}
        role=${ke(e?void 0:"button")}
        aria-disabled=${ke(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?uo`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?uo`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};te.shadowRootOptions={...Re.shadowRootOptions,delegatesFocus:!0};te.css=[fl,no,ma];k([ge(".button")],te.prototype,"button",2);k([ge("slot:not([name])")],te.prototype,"labelSlot",2);k([Pe()],te.prototype,"invalid",2);k([Pe()],te.prototype,"isIconButton",2);k([B()],te.prototype,"title",2);k([B({reflect:!0})],te.prototype,"variant",2);k([B({reflect:!0})],te.prototype,"appearance",2);k([B({reflect:!0})],te.prototype,"size",2);k([xe("size")],te.prototype,"handleSizeChange",1);k([B({attribute:"with-caret",type:Boolean,reflect:!0})],te.prototype,"withCaret",2);k([B({attribute:"with-start",type:Boolean})],te.prototype,"withStart",2);k([B({attribute:"with-end",type:Boolean})],te.prototype,"withEnd",2);k([B({type:Boolean})],te.prototype,"disabled",2);k([B({type:Boolean,reflect:!0})],te.prototype,"loading",2);k([B({type:Boolean,reflect:!0})],te.prototype,"pill",2);k([B()],te.prototype,"type",2);k([B({reflect:!0})],te.prototype,"name",2);k([B({reflect:!0})],te.prototype,"value",2);k([B({reflect:!0})],te.prototype,"href",2);k([B()],te.prototype,"target",2);k([B()],te.prototype,"rel",2);k([B()],te.prototype,"download",2);k([B({attribute:"formaction"})],te.prototype,"formAction",2);k([B({attribute:"formenctype"})],te.prototype,"formEnctype",2);k([B({attribute:"formmethod"})],te.prototype,"formMethod",2);k([B({attribute:"formnovalidate",type:Boolean})],te.prototype,"formNoValidate",2);k([B({attribute:"formtarget"})],te.prototype,"formTarget",2);k([xe("disabled",{waitUntilFirstUpdate:!0})],te.prototype,"handleDisabledChange",1);k([xe("href")],te.prototype,"handleHrefChange",1);k([xe("loading",{waitUntilFirstUpdate:!0})],te.prototype,"handleLoadingChange",1);te=k([we("wa-button")],te);te.disableWarning?.("change-in-update");var bl=de`
  :host {
    --track-width: 2px;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --speed: 2s;
    --size: 1em;

    /*
      Resizing a spinner element using anything but font-size will break the animation because the animation uses em
      units. Therefore, if a spinner is used in a flex container without \`flex: none\` applied, the spinner can
      grow/shrink and break the animation. The use of \`flex: none\` on the host element prevents this by always having
      the spinner sized according to its actual dimensions.
    */
    flex: none;
    display: inline-flex;
    width: var(--size);
    height: var(--size);
  }

  svg {
    width: 100%;
    height: 100%;
    aspect-ratio: 1;
    animation: spin var(--speed) linear infinite;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - var(--track-width) / 2);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
    r: var(--radius);
    fill: none;
    stroke-width: var(--track-width);
  }

  .track {
    stroke: var(--track-color);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: calc(0.597 * var(--circumference)), calc(0.796 * var(--circumference));
    stroke-dashoffset: calc(-0.04 * var(--circumference));
    animation: dash 1.5s ease-in-out infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: calc(0.008 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.278 * var(--circumference));
    }
    100% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.987 * var(--circumference));
    }
  }
`;var jn=class extends ve{constructor(){super(...arguments),this.localize=new Te(this)}render(){return ie`
      <svg
        part="base spinner"
        role="progressbar"
        aria-label=${this.localize.term("loading")}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}};jn.css=bl;jn=k([we("wa-spinner")],jn);var yl=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};var wl=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};var _l=de`
  :host {
    --primary-color: currentColor;
    --primary-opacity: 1;
    --secondary-color: currentColor;
    --secondary-opacity: 0.4;
    --rotate-angle: 0deg;

    box-sizing: content-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: -0.125em;
  }

  /* #region Canvas — the box the icon is centered within (mirrors Font Awesome's icon canvas). Orthogonal to font-size. */

  /* Fixed width (default): 1.25em × 1em (20 × 16px) */
  :host(:not([canvas])),
  :host([canvas='fixed']) {
    width: 1.25em;
    height: 1em;
    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Auto: hug the icon's width. \`auto-width\` is the deprecated alias for canvas="auto". */
  :host([canvas='auto']),
  :host([auto-width]:not([canvas])) {
    width: auto;
    height: 1em;
  }

  /* Square: 1.25em × 1.25em (20 × 20px) */
  :host([canvas='square']) {
    width: 1.25em;
    height: 1.25em;
    min-width: 1.25em;
    min-height: 1.25em;
  }

  /* Roomy: 1.5em × 1.5em (24 × 24px) */
  :host([canvas='roomy']) {
    width: 1.5em;
    height: 1.5em;
    min-width: 1.5em;
    min-height: 1.5em;
  }

  /* #endregion */

  svg {
    /* NOTE: Avoid setting fill here. A stylesheet rule beats SVG presentation attributes, breaking stroke-based
       libraries like Lucide (fill="none" stroke="currentColor") and attribute-based mutators (issue #1733). The default
       library applies fill="currentColor" in its mutator instead. */
    height: 1em;
    overflow: visible;
    width: auto;

    /* Duotone colors with path-specific opacity fallback */
    path[data-duotone-primary] {
      color: var(--primary-color);
      opacity: var(--path-opacity, var(--primary-opacity));
    }

    path[data-duotone-secondary] {
      color: var(--secondary-color);
      opacity: var(--path-opacity, var(--secondary-opacity));
    }
  }

  /* Rotation */
  :host([rotate]) {
    transform: rotate(var(--rotate-angle, 0deg));
  }

  /* Flipping */
  :host([flip='x']) {
    transform: scaleX(-1);
  }
  :host([flip='y']) {
    transform: scaleY(-1);
  }
  :host([flip='both']) {
    transform: scale(-1, -1);
  }

  /* Rotation and Flipping combined */
  :host([rotate][flip='x']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleX(-1);
  }
  :host([rotate][flip='y']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleY(-1);
  }
  :host([rotate][flip='both']) {
    transform: rotate(var(--rotate-angle, 0deg)) scale(-1, -1);
  }

  /* #region Animations — ported from Font Awesome 7.3 (--fa-* props mapped to wa-icon's --* names) */

  :host([animation='beat']) {
    animation-name: beat;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='bounce']) {
    animation-name: bounce;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
  }

  :host([animation='fade']) {
    animation-name: fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='beat-fade']) {
    animation-name: beat-fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip']) {
    animation-name: flip;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.5s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip-360']) {
    animation-name: flip-360;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='shake']) {
    animation-name: shake;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.75s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='spin']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-pulse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, steps(8));
  }

  /* spin-reverse is FA's reverse modifier expressed as a standalone value; reverse any spin via --animation-direction: reverse */
  :host([animation='spin-reverse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, reverse);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap']) {
    animation-name: spin-snap;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-4']) {
    animation-name: spin-snap-4;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2.4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-8']) {
    animation-name: spin-snap-8;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='buzz']) {
    animation-name: buzz;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.6s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='wag']) {
    animation-name: wag;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: bottom center;
  }

  :host([animation='float']) {
    animation-name: float;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
    will-change: transform;
  }

  :host([animation='swing']) {
    animation-name: swing;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: top center;
  }

  :host([animation='jello']) {
    animation-name: jello;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
  }

  @media (prefers-reduced-motion: reduce) {
    :host([animation='beat']),
    :host([animation='bounce']),
    :host([animation='fade']),
    :host([animation='beat-fade']),
    :host([animation='flip']),
    :host([animation='flip-360']),
    :host([animation='shake']),
    :host([animation='spin']),
    :host([animation='spin-pulse']),
    :host([animation='spin-reverse']),
    :host([animation='spin-snap']),
    :host([animation='spin-snap-4']),
    :host([animation='spin-snap-8']),
    :host([animation='buzz']),
    :host([animation='wag']),
    :host([animation='float']),
    :host([animation='swing']),
    :host([animation='jello']) {
      animation: none !important;
      transition: none !important;
    }
  }

  /* #endregion */

  /* #region Keyframes — ported verbatim from Font Awesome 7.3 */

  @keyframes beat {
    0% {
      transform: scale(1);
    }
    25% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    45% {
      transform: scale(calc(1.22 * var(--beat-scale, 1.22)));
    }
    65% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    90% {
      transform: scale(1);
    }
  }

  @keyframes bounce {
    0% {
      transform: scale(1, 1) translateY(0);
      /* No fallback by design (ported from FA 7.3): the first segment uses the user's --animation-timing or the CSS
         initial ease, while the explicit cubic-beziers on later stops drive the bounce physics. */
      animation-timing-function: var(--animation-timing);
    }
    14% {
      transform: scale(var(--bounce-start-scale-x, 1.06), var(--bounce-start-scale-y, 0.94))
        translateY(var(--bounce-anticipation, 3px));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    32% {
      transform: scale(var(--bounce-jump-scale-x, 0.94), var(--bounce-jump-scale-y, 1.12))
        translateY(calc(-1 * var(--bounce-height, 0.5em)));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    52% {
      transform: scale(1, 1) translateY(calc(-1 * var(--bounce-height, 0.5em) * 1.1));
      animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
    }
    70% {
      transform: scale(var(--bounce-land-scale-x, 1.06), var(--bounce-land-scale-y, 0.92)) translateY(0);
      animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
    }
    85% {
      transform: scale(0.98, 1.04) translateY(calc(-2px * var(--bounce-rebound, 1)));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: scale(1, 1) translateY(0);
    }
  }

  @keyframes fade {
    0% {
      opacity: 1;
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    40% {
      opacity: var(--fade-opacity, 0.4);
      transform: scale(0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes beat-fade {
    0% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    25% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    45% {
      opacity: 1;
      transform: scale(var(--beat-fade-scale, 1.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    65% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
    }
  }

  @keyframes flip {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    35% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: linear;
    }
    65% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.5));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    92% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes flip-360 {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    50% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    80% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes shake {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(35deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    20% {
      transform: rotate(-22deg) translateX(-1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    35% {
      transform: rotate(15deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    50% {
      transform: rotate(-9deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    65% {
      transform: rotate(5deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    78% {
      transform: rotate(-3deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    90% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    12% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    16.67% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    28.67% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    33.33% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    45.33% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    62% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    66.67% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    78.67% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    83.33% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    95.33% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-4 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    15% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    40% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    65% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    90% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-8 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    9% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    12.5% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    21.5% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    34% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    37.5% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    46.5% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    59% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    62.5% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    71.5% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    84% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    87.5% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    96.5% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes buzz {
    0% {
      transform: translateX(0) rotate(0deg);
      animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
    }
    5% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.5deg);
    }
    10% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.5deg);
    }
    15% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.3deg);
    }
    20% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.3deg);
    }
    25% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.7)) rotate(0.2deg);
    }
    30% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
    }
    35% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.4)) rotate(0.1deg);
    }
    40% {
      transform: translateX(0) rotate(0deg);
    }
    100% {
      transform: translateX(0) rotate(0deg);
    }
  }

  @keyframes wag {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    12% {
      transform: rotate(var(--wag-angle, 12deg));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    24% {
      transform: rotate(2deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    36% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.85));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    48% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    58% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.6));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes float {
    0% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    15% {
      transform: translateY(calc(-0.4 * var(--float-height, 6px))) translateX(var(--float-drift, 1px))
        rotate(var(--float-tilt, 1deg)) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    35% {
      transform: translateY(calc(-1 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-stretch-x, 0.98), var(--float-stretch-y, 1.03));
      animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
    }
    50% {
      transform: translateY(calc(-0.92 * var(--float-height, 6px))) translateX(calc(-0.5 * var(--float-drift, 1px)))
        rotate(calc(-0.5 * var(--float-tilt, 1deg))) scale(0.995, 1.01);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    70% {
      transform: translateY(calc(-0.3 * var(--float-height, 6px))) translateX(calc(-1 * var(--float-drift, 1px)))
        rotate(calc(-1 * var(--float-tilt, 1deg))) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    90% {
      transform: translateY(calc(0.05 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
    }
  }

  @keyframes swing {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(var(--swing-angle, 22deg));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    18% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.85));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    28% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.65));
      animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
    }
    38% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.45));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    56% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.1));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    64% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes jello {
    0% {
      transform: scale(1, 1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    12% {
      transform: scale(var(--jello-scale-x, 1.15), calc(2 - var(--jello-scale-x, 1.15)));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    24% {
      transform: scale(calc(2 - var(--jello-scale-y, 1.12)), var(--jello-scale-y, 1.12));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    36% {
      transform: scale(
        calc(1 + (var(--jello-scale-x, 1.15) - 1) * 0.5),
        calc(2 - (1 + (var(--jello-scale-x, 1.15) - 1) * 0.5))
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: scale(
        calc(2 - (1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)),
        calc(1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    58% {
      transform: scale(1.02, 0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: scale(1, 1);
    }
    100% {
      transform: scale(1, 1);
    }
  }

  /* #endregion */
`;var Xn="",Yn="";function Ut(){return Xn||(Xn=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Xn}function co(){return Yn||(Yn=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Yn}var hh="",Kn="";function Sl(){return hh.replace(/\/$/,"")}function ph(e){Kn=e}function Tl(){if(!Kn){let e=document.querySelector("[data-fa-kit-code]");e&&ph(e.getAttribute("data-fa-kit-code")||"")}return Kn}var Cl="7.3.0";function Zn(e,t,a){let r="solid";return t==="chisel"&&(r="chisel-regular"),t==="etch"&&(r="etch-solid"),t==="graphite"&&(r="graphite-thin"),t==="jelly"&&(r="jelly-regular",a==="duo-regular"&&(r="jelly-duo-regular"),a==="fill-regular"&&(r="jelly-fill-regular")),t==="jelly-duo"&&(r="jelly-duo-regular"),t==="jelly-fill"&&(r="jelly-fill-regular"),t==="notdog"&&(a==="solid"&&(r="notdog-solid"),a==="duo-solid"&&(r="notdog-duo-solid")),t==="notdog-duo"&&(r="notdog-duo-solid"),t==="slab"&&((a==="solid"||a==="regular")&&(r="slab-regular"),a==="press-regular"&&(r="slab-press-regular")),t==="slab-press"&&(r="slab-press-regular"),t==="slab-duo"&&(r="slab-duo-regular"),t==="slab-press-duo"&&(r="slab-press-duo-regular"),t==="thumbprint"&&(r="thumbprint-light"),t==="utility"&&(r="utility-semibold"),t==="utility-duo"&&(r="utility-duo-semibold"),t==="utility-fill"&&(r="utility-fill-semibold"),t==="whiteboard"&&(r="whiteboard-semibold"),t==="mosaic"&&(r="mosaic-solid"),t==="pixel"&&(r="pixel-regular"),t==="vellum"&&(r="vellum-solid"),t==="classic"&&(a==="thin"&&(r="thin"),a==="light"&&(r="light"),a==="regular"&&(r="regular"),a==="solid"&&(r="solid")),t==="duotone"&&(a==="thin"&&(r="duotone-thin"),a==="light"&&(r="duotone-light"),a==="regular"&&(r="duotone-regular"),a==="solid"&&(r="duotone")),t==="sharp"&&(a==="thin"&&(r="sharp-thin"),a==="light"&&(r="sharp-light"),a==="regular"&&(r="sharp-regular"),a==="solid"&&(r="sharp-solid")),t==="sharp-duotone"&&(a==="thin"&&(r="sharp-duotone-thin"),a==="light"&&(r="sharp-duotone-light"),a==="regular"&&(r="sharp-duotone-regular"),a==="solid"&&(r="sharp-duotone-solid")),t==="brands"&&(r="brands"),r}function mh(e,t,a){let r=Zn(e,t,a),o=Sl();if(o)return`${o}/${r}/${e}.svg`;let n=Tl();return n.length>0?`https://ka-p.fontawesome.com/releases/v${Cl}/svgs/${r}/${e}.svg?token=${encodeURIComponent(n)}`:`https://ka-f.fontawesome.com/releases/v${Cl}/svgs/${r}/${e}.svg`}var gh={name:"default",resolver:(e,t,a)=>mh(e,t||Ut(),a||co()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let a=t.family||Ut(),{variant:r}=t;if(a==="duotone"||a==="sharp-duotone"||a==="notdog-duo"||a==="notdog"&&r==="duo-solid"||a==="jelly-duo"||a==="jelly"&&r==="duo-regular"||a==="utility-duo"||a==="slab-duo"||a==="slab-press-duo"||a==="thumbprint"){let o=[...e.querySelectorAll("path")],n=o.find(s=>!s.hasAttribute("opacity")),i=o.find(s=>s.hasAttribute("opacity"));if(!n||!i)return;if(n.setAttribute("data-duotone-primary",""),i.setAttribute("data-duotone-secondary",""),t.swapOpacity&&n&&i){let s=i.getAttribute("opacity")||"0.4";n.style.setProperty("--path-opacity",s),i.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},El=gh;var Al={};function vh(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var fo={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Ll=new Map,xh={name:"system",resolver:(e,t="classic",a="solid")=>{let r=s=>{let l=s?.[a]?.[e]??(fo[a]??fo.solid)[e]??fo.regular[e]??fo.regular["circle-question"];return l?vh(l):""},o=Zn(e,Ut(),co()),n=Al[o];if(!n)return r();let i=Ll.get(o);return i||(i=n().then(s=>s.default,()=>{}),Ll.set(o,i)),i.then(r)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},Rl=xh;var bh=[El,Rl],Dl=new Set;function kl(e){Dl.add(e)}function Pl(e){Dl.delete(e)}function ho(e){return bh.find(t=>t.name===e)}var{I:Eb}=sl;var Fl=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var hr=Symbol(),po=Symbol(),Qn,Jn=new Map,_e=class extends ve{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let a;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=ie`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let r=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(r,this),this.svg}try{if(a=await fetch(e,{mode:"cors"}),!a.ok)return a.status===410?hr:po}catch{return po}try{let r=document.createElement("div");r.innerHTML=await a.text();let o=r.firstElementChild;if(o?.tagName?.toLowerCase()!=="svg")return hr;Qn||(Qn=new DOMParser);let i=Qn.parseFromString(o.outerHTML,"text/html").body.querySelector("svg");return i?(i.part.add("svg"),document.adoptNode(i)):hr}catch{return hr}}}connectedCallback(){super.connectedCallback(),kl(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Pl(this)}async getIconSource(){let e=ho(this.library),t=this.family||Ut();if(this.name&&e){let a=this.canvas==="auto"||this.autoWidth,r;try{r=await e.resolver(this.name,t,this.variant,a)}catch{r=void 0}return{url:r,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),a=t?ho(this.library):void 0;if(!e){this.svg=null;return}let r=Jn.get(e);r||(r=this.resolveIcon(e,a),Jn.set(e,r));let o=await r;o===po&&Jn.delete(e);let n=await this.getIconSource();if(e===n.url){if(Fl(o)){this.svg=o;return}switch(o){case po:case hr:this.svg=null,this.dispatchEvent(new yl);break;default:this.svg=o.cloneNode(!0),a?.mutator?.(this.svg,this),this.dispatchEvent(new wl)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=ho(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let a=this.shadowRoot?.querySelector("svg");a&&t?.mutator?.(a,this)}render(){return this.hasUpdated?this.svg:ie`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};_e.css=_l;k([Pe()],_e.prototype,"svg",2);k([B({reflect:!0})],_e.prototype,"name",2);k([B({reflect:!0})],_e.prototype,"family",2);k([B({reflect:!0})],_e.prototype,"variant",2);k([B({reflect:!0})],_e.prototype,"canvas",2);k([B({attribute:"auto-width",type:Boolean,reflect:!0})],_e.prototype,"autoWidth",2);k([B({attribute:"swap-opacity",type:Boolean,reflect:!0})],_e.prototype,"swapOpacity",2);k([B()],_e.prototype,"src",2);k([B()],_e.prototype,"label",2);k([B({reflect:!0})],_e.prototype,"library",2);k([B({type:Number,reflect:!0})],_e.prototype,"rotate",2);k([B({type:String,reflect:!0})],_e.prototype,"flip",2);k([B({type:String,reflect:!0})],_e.prototype,"animation",2);k([xe("label")],_e.prototype,"handleLabelChange",1);k([xe(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],_e.prototype,"setIcon",1);_e=k([we("wa-icon")],_e);var zl=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};var Il=de`
  :host {
    --arrow-color: black;
    --arrow-size: var(--wa-tooltip-arrow-size);
    --popup-border-width: 0px;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45) to calculate the length of the arrow after rotation.
     *
     * The diamond will be translated inward by --arrow-base-offset, the border thickness, to centralise it on
     * the inner edge of the popup border. This also means we need to increase the size of the arrow by the
     * same amount to compensate.
     *
     * A diamond shaped clipping mask is used to avoid overlap of popup content. This extends slightly inward so
     * the popup border is covered with no sub-pixel rounding artifacts. The diamond corners are mitred at 22.5º
     * to properly merge any arrow border with the popup border. The constant 1.4142 is derived from 1 + tan(22.5).
     *
     */
    --arrow-base-offset: var(--popup-border-width);
    --arrow-size-diagonal: calc((var(--arrow-size) + var(--arrow-base-offset)) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));
    --arrow-size-div: calc(var(--arrow-size-diagonal) * 2);
    --arrow-clipping-corner: calc(var(--arrow-base-offset) * 1.4142);

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);

    /* Clear UA styles for [popover] */
    :where(&) {
      inset: unset;
      padding: unset;
      margin: unset;
      width: unset;
      height: unset;
      color: unset;
      background: unset;
      border: unset;
      overflow: unset;
    }
  }

  .popup-fixed {
    position: fixed;
  }

  .popup:not(.popup-active) {
    display: none;
  }

  .arrow {
    position: absolute;
    width: var(--arrow-size-div);
    height: var(--arrow-size-div);
    background: var(--arrow-color);
    z-index: 3;
    clip-path: polygon(
      var(--arrow-clipping-corner) 100%,
      var(--arrow-base-offset) calc(100% - var(--arrow-base-offset)),
      calc(var(--arrow-base-offset) - 2px) calc(100% - var(--arrow-base-offset)),
      calc(100% - var(--arrow-base-offset)) calc(var(--arrow-base-offset) - 2px),
      calc(100% - var(--arrow-base-offset)) var(--arrow-base-offset),
      100% var(--arrow-clipping-corner),
      100% 100%
    );
    rotate: 45deg;
  }

  :host([data-current-placement|='left']) .arrow {
    rotate: -45deg;
  }

  :host([data-current-placement|='right']) .arrow {
    rotate: 135deg;
  }

  :host([data-current-placement|='bottom']) .arrow {
    rotate: 225deg;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge-visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: 899;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

  /* Built-in animations */
  .show {
    animation: show var(--show-duration) ease;
  }

  .hide {
    animation: show var(--hide-duration) ease reverse;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .show-with-scale {
    animation: show-with-scale var(--show-duration) ease;
  }

  .hide-with-scale {
    animation: show-with-scale var(--hide-duration) ease reverse;
  }

  @keyframes show-with-scale {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }
`;var et=Math.min,je=Math.max,mr=Math.round,gr=Math.floor,tt=e=>({x:e,y:e}),yh={left:"right",right:"left",bottom:"top",top:"bottom"};function ei(e,t,a){return je(e,et(t,a))}function Wt(e,t){return typeof e=="function"?e(t):e}function Tt(e){return e.split("-")[0]}function $t(e){return e.split("-")[1]}function ti(e){return e==="x"?"y":"x"}function go(e){return e==="y"?"height":"width"}function at(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function vo(e){return ti(at(e))}function Ol(e,t,a){a===void 0&&(a=!1);let r=$t(e),o=vo(e),n=go(o),i=o==="x"?r===(a?"end":"start")?"right":"left":r==="start"?"bottom":"top";return t.reference[n]>t.floating[n]&&(i=pr(i)),[i,pr(i)]}function Bl(e){let t=pr(e);return[mo(e),t,mo(t)]}function mo(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Ml=["left","right"],Nl=["right","left"],wh=["top","bottom"],_h=["bottom","top"];function Sh(e,t,a){switch(e){case"top":case"bottom":return a?t?Nl:Ml:t?Ml:Nl;case"left":case"right":return t?wh:_h;default:return[]}}function Gl(e,t,a,r){let o=$t(e),n=Sh(Tt(e),a==="start",r);return o&&(n=n.map(i=>i+"-"+o),t&&(n=n.concat(n.map(mo)))),n}function pr(e){let t=Tt(e);return yh[t]+e.slice(t.length)}function Th(e){var t,a,r,o;return{top:(t=e.top)!=null?t:0,right:(a=e.right)!=null?a:0,bottom:(r=e.bottom)!=null?r:0,left:(o=e.left)!=null?o:0}}function ai(e){return typeof e!="number"?Th(e):{top:e,right:e,bottom:e,left:e}}function Ht(e){let{x:t,y:a,width:r,height:o}=e;return{width:r,height:o,top:a,left:t,right:t+r,bottom:a+o,x:t,y:a}}function Ul(e,t,a){let{reference:r,floating:o}=e,n=at(t),i=vo(t),s=go(i),l=Tt(t),d=n==="y",u=r.x+r.width/2-o.width/2,c=r.y+r.height/2-o.height/2,h=r[s]/2-o[s]/2,f;switch(l){case"top":f={x:u,y:r.y-o.height};break;case"bottom":f={x:u,y:r.y+r.height};break;case"right":f={x:r.x+r.width,y:c};break;case"left":f={x:r.x-o.width,y:c};break;default:f={x:r.x,y:r.y}}let p=$t(t);return p&&(f[i]+=h*(p==="end"?1:-1)*(a&&d?-1:1)),f}async function Wl(e,t){var a;t===void 0&&(t={});let{x:r,y:o,platform:n,rects:i,elements:s,strategy:l}=e,{boundary:d="clippingAncestors",rootBoundary:u="viewport",elementContext:c="floating",altBoundary:h=!1,padding:f=0}=Wt(t,e),p=ai(f),g=s[h?c==="floating"?"reference":"floating":c],m=Ht(await n.getClippingRect({element:(a=await(n.isElement==null?void 0:n.isElement(g)))==null||a?g:g.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(s.floating)),boundary:d,rootBoundary:u,strategy:l})),x=c==="floating"?{x:r,y:o,width:i.floating.width,height:i.floating.height}:i.reference,b=await(n.getOffsetParent==null?void 0:n.getOffsetParent(s.floating)),w=await(n.isElement==null?void 0:n.isElement(b))&&await(n.getScale==null?void 0:n.getScale(b))||{x:1,y:1},y=Ht(n.convertOffsetParentRelativeRectToViewportRelativeRect?await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:s,rect:x,offsetParent:b,strategy:l}):x);return{top:(m.top-y.top+p.top)/w.y,bottom:(y.bottom-m.bottom+p.bottom)/w.y,left:(m.left-y.left+p.left)/w.x,right:(y.right-m.right+p.right)/w.x}}var Ch=50,$l=async(e,t,a)=>{let{placement:r="bottom",strategy:o="absolute",middleware:n=[],platform:i}=a,s=i.detectOverflow?i:{...i,detectOverflow:Wl},l=await(i.isRTL==null?void 0:i.isRTL(t)),d=await i.getElementRects({reference:e,floating:t,strategy:o}),{x:u,y:c}=Ul(d,r,l),h=r,f=0,p={};for(let v=0;v<n.length;v++){let g=n[v];if(!g)continue;let{name:m,fn:x}=g,{x:b,y:w,data:y,reset:_}=await x({x:u,y:c,initialPlacement:r,placement:h,strategy:o,middlewareData:p,rects:d,platform:s,elements:{reference:e,floating:t}});u=b??u,c=w??c,p[m]={...p[m],...y},_&&f<Ch&&(f++,typeof _=="object"&&(_.placement&&(h=_.placement),_.rects&&(d=_.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:o}):_.rects),{x:u,y:c}=Ul(d,h,l)),v=-1)}return{x:u,y:c,placement:h,strategy:o,middlewareData:p}},Hl=e=>({name:"arrow",options:e,async fn(t){let{x:a,y:r,placement:o,rects:n,platform:i,elements:s,middlewareData:l}=t,{element:d,padding:u=0}=Wt(e,t)||{};if(d==null)return{};let c=ai(u),h={x:a,y:r},f=vo(o),p=go(f),v=await i.getDimensions(d),g=f==="y",m=g?"top":"left",x=g?"bottom":"right",b=g?"clientHeight":"clientWidth",w=n.reference[p]+n.reference[f]-h[f]-n.floating[p],y=h[f]-n.reference[f],_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(d)),E=_?_[b]:0;(!E||!await(i.isElement==null?void 0:i.isElement(_)))&&(E=s.floating[b]||n.floating[p]);let A=w/2-y/2,P=E/2-v[p]/2-1,L=et(c[m],P),F=et(c[x],P),R=E-v[p]-F,M=E/2-v[p]/2+A,D=ei(L,M,R),z=!l.arrow&&$t(o)!=null&&M!==D&&n.reference[p]/2-(M<L?L:F)-v[p]/2<0,O=z?M<L?M-L:M-R:0;return{[f]:h[f]+O,data:{[f]:D,centerOffset:M-D-O,...z&&{alignmentOffset:O}},reset:z}}});var ql=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var a,r;let{placement:o,middlewareData:n,rects:i,initialPlacement:s,platform:l,elements:d}=t,{mainAxis:u=!0,crossAxis:c=!0,fallbackPlacements:h,fallbackStrategy:f="bestFit",fallbackAxisSideDirection:p="none",flipAlignment:v=!0,...g}=Wt(e,t);if((a=n.arrow)!=null&&a.alignmentOffset)return{};let m=Tt(o),x=at(s),b=Tt(s)===s,w=await(l.isRTL==null?void 0:l.isRTL(d.floating)),y=h||(b||!v?[pr(s)]:Bl(s)),_=p!=="none";!h&&_&&y.push(...Gl(s,v,p,w));let E=[s,...y],A=await l.detectOverflow(t,g),P=[],L=((r=n.flip)==null?void 0:r.overflows)||[];if(u&&P.push(A[m]),c){let D=Ol(o,i,w);P.push(A[D[0]],A[D[1]])}if(L=[...L,{placement:o,overflows:P}],!P.every(D=>D<=0)){var F,R;let D=(((F=n.flip)==null?void 0:F.index)||0)+1,z=E[D];if(z&&(!(c==="alignment"?x!==at(z):!1)||L.every(S=>at(S.placement)===x?S.overflows[0]>0:!0)))return{data:{index:D,overflows:L},reset:{placement:z}};let O=(R=L.filter(N=>N.overflows[0]<=0).sort((N,S)=>N.overflows[1]-S.overflows[1])[0])==null?void 0:R.placement;if(!O)switch(f){case"bestFit":{var M;let N=(M=L.filter(S=>{if(_){let C=at(S.placement);return C===x||C==="y"}return!0}).map(S=>[S.placement,S.overflows.filter(C=>C>0).reduce((C,I)=>C+I,0)]).sort((S,C)=>S[1]-C[1])[0])==null?void 0:M[0];N&&(O=N);break}case"initialPlacement":O=s;break}if(o!==O)return{reset:{placement:O}}}return{}}}};var Eh=new Set(["left","top"]);async function Ah(e,t){let{placement:a,platform:r,elements:o}=e,n=await(r.isRTL==null?void 0:r.isRTL(o.floating)),i=Tt(a),s=$t(a),l=at(a)==="y",d=Eh.has(i)?-1:1,u=n&&l?-1:1,c=Wt(t,e),{mainAxis:h,crossAxis:f,alignmentAxis:p}=typeof c=="number"?{mainAxis:c,crossAxis:0,alignmentAxis:null}:{mainAxis:c.mainAxis||0,crossAxis:c.crossAxis||0,alignmentAxis:c.alignmentAxis};return s&&typeof p=="number"&&(f=s==="end"?p*-1:p),l?{x:f*u,y:h*d}:{x:h*d,y:f*u}}var Vl=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var a,r;let{x:o,y:n,placement:i,middlewareData:s}=t,l=await Ah(t,e);return i===((a=s.offset)==null?void 0:a.placement)&&(r=s.arrow)!=null&&r.alignmentOffset?{}:{x:o+l.x,y:n+l.y,data:{...l,placement:i}}}}},jl=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:a,y:r,placement:o,platform:n}=t,{mainAxis:i=!0,crossAxis:s=!1,limiter:l={fn:x=>{let{x:b,y:w}=x;return{x:b,y:w}}},...d}=Wt(e,t),u={x:a,y:r},c=await n.detectOverflow(t,d),h=at(o),f=ti(h),p=u[f],v=u[h],g=(x,b)=>ei(b+c[x==="y"?"top":"left"],b,b-c[x==="y"?"bottom":"right"]);i&&(p=g(f,p)),s&&(v=g(h,v));let m=l.fn({...t,[f]:p,[h]:v});return{...m,data:{x:m.x-a,y:m.y-r,enabled:{[f]:i,[h]:s}}}}}};var Xl=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:a,rects:r,platform:o,elements:n}=t,{apply:i=()=>{},...s}=Wt(e,t),l=await o.detectOverflow(t,s),d=Tt(a),u=$t(a),c=at(a)==="y",{width:h,height:f}=r.floating,p,v;d==="top"||d==="bottom"?(p=d,v=u===(await(o.isRTL==null?void 0:o.isRTL(n.floating))?"start":"end")?"left":"right"):(v=d,p=u==="end"?"top":"bottom");let g=f-l.top-l.bottom,m=h-l.left-l.right,x=et(f-l[p],g),b=et(h-l[v],m),w=t.middlewareData.shift,y=!w,_=x,E=b;w!=null&&w.enabled.x&&(E=m),w!=null&&w.enabled.y&&(_=g),y&&!u&&(c?E=h-2*je(l.left,l.right):_=f-2*je(l.top,l.bottom)),await i({...t,availableWidth:E,availableHeight:_});let A=await o.getDimensions(n.floating);return h!==A.width||f!==A.height?{reset:{rects:!0}}:{}}}};function xo(){return typeof window<"u"}function Vt(e){return Kl(e)?(e.nodeName||"").toLowerCase():"#document"}function Ae(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function rt(e){var t;return(t=(Kl(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Kl(e){return xo()?e instanceof Node||e instanceof Ae(e).Node:!1}function Xe(e){return xo()?e instanceof Element||e instanceof Ae(e).Element:!1}function mt(e){return xo()?e instanceof HTMLElement||e instanceof Ae(e).HTMLElement:!1}function Yl(e){return!xo()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Ae(e).ShadowRoot}function vr(e){let{overflow:t,overflowX:a,overflowY:r,display:o}=Ye(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+a)&&o!=="inline"&&o!=="contents"}function Zl(e){return/^(table|td|th)$/.test(Vt(e))}function xr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var Lh=/transform|translate|scale|rotate|perspective|filter/,Rh=/paint|layout|strict|content/,qt=e=>!!e&&e!=="none",ri;function xa(e){let t=Xe(e)?Ye(e):e;return qt(t.transform)||qt(t.translate)||qt(t.scale)||qt(t.rotate)||qt(t.perspective)||!bo()&&(qt(t.backdropFilter)||qt(t.filter))||Lh.test(t.willChange||"")||Rh.test(t.contain||"")}function Ql(e){let t=Ct(e);for(;mt(t)&&!ba(t);){if(xa(t))return t;if(xr(t))return null;t=Ct(t)}return null}function bo(){return ri==null&&(ri=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ri}function ba(e){return/^(html|body|#document)$/.test(Vt(e))}function Ye(e){return Ae(e).getComputedStyle(e)}function br(e){return Xe(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ct(e){if(Vt(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Yl(e)&&e.host||rt(e);return Yl(t)?t.host:t}function Jl(e){let t=Ct(e);return ba(t)?(e.ownerDocument||e).body:mt(t)&&vr(t)?t:Jl(t)}function pt(e,t,a){var r;t===void 0&&(t=[]),a===void 0&&(a=!0);let o=Jl(e),n=o===((r=e.ownerDocument)==null?void 0:r.body),i=Ae(o);if(n){let s=yo(i);return t.concat(i,i.visualViewport||[],vr(o)?o:[],s&&a?pt(s):[])}else return t.concat(o,pt(o,[],a))}function yo(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function ad(e){let t=Ye(e),a=parseFloat(t.width)||0,r=parseFloat(t.height)||0,o=mt(e),n=o?e.offsetWidth:a,i=o?e.offsetHeight:r,s=mr(a)!==n||mr(r)!==i;return s&&(a=n,r=i),{width:a,height:r,$:s}}function ni(e){return Xe(e)?e:e.contextElement}function ya(e){let t=ni(e);if(!mt(t))return tt(1);let a=t.getBoundingClientRect(),{width:r,height:o,$:n}=ad(t),i=(n?mr(a.width):a.width)/r,s=(n?mr(a.height):a.height)/o;return(!i||!Number.isFinite(i))&&(i=1),(!s||!Number.isFinite(s))&&(s=1),{x:i,y:s}}var Dh=tt(0);function rd(e){let t=Ae(e);return!bo()||!t.visualViewport?Dh:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function kh(e,t,a){return t===void 0&&(t=!1),!!a&&t&&a===Ae(e)}function jt(e,t,a,r){t===void 0&&(t=!1),a===void 0&&(a=!1);let o=e.getBoundingClientRect(),n=ni(e),i=tt(1);t&&(r?Xe(r)&&(i=ya(r)):i=ya(e));let s=kh(n,a,r)?rd(n):tt(0),l=(o.left+s.x)/i.x,d=(o.top+s.y)/i.y,u=o.width/i.x,c=o.height/i.y;if(n&&r){let h=Ae(n),f=Xe(r)?Ae(r):r,p=h,v=yo(p);for(;v&&f!==p;){let g=ya(v),m=v.getBoundingClientRect(),x=Ye(v),b=m.left+(v.clientLeft+parseFloat(x.paddingLeft))*g.x,w=m.top+(v.clientTop+parseFloat(x.paddingTop))*g.y;l*=g.x,d*=g.y,u*=g.x,c*=g.y,l+=b,d+=w,p=Ae(v),v=yo(p)}}return Ht({width:u,height:c,x:l,y:d})}function wo(e,t){let a=br(e).scrollLeft;return t?t.left+a:jt(rt(e)).left+a}function od(e,t){let a=e.getBoundingClientRect(),r=a.left+t.scrollLeft-wo(e,a),o=a.top+t.scrollTop;return{x:r,y:o}}function Ph(e){let{elements:t,rect:a,offsetParent:r,strategy:o}=e,n=o==="fixed",i=rt(r),s=t?xr(t.floating):!1;if(r===i||s&&n)return a;let l={scrollLeft:0,scrollTop:0},d=tt(1),u=tt(0),c=mt(r);if((c||!n)&&((Vt(r)!=="body"||vr(i))&&(l=br(r)),c)){let f=jt(r);d=ya(r),u.x=f.x+r.clientLeft,u.y=f.y+r.clientTop}let h=i&&!c&&!n?od(i,l):tt(0);return{width:a.width*d.x,height:a.height*d.y,x:a.x*d.x-l.scrollLeft*d.x+u.x+h.x,y:a.y*d.y-l.scrollTop*d.y+u.y+h.y}}function Fh(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function zh(e){let t=br(e),a=e.ownerDocument.body,r=je(e.scrollWidth,e.clientWidth,a.scrollWidth,a.clientWidth),o=je(e.scrollHeight,e.clientHeight,a.scrollHeight,a.clientHeight),n=-t.scrollLeft+wo(e),i=-t.scrollTop;return Ye(a).direction==="rtl"&&(n+=je(e.clientWidth,a.clientWidth)-r),{width:r,height:o,x:n,y:i}}var Ih=25;function Mh(e,t,a){a===void 0&&(a="viewport");let r=a==="layoutViewport",o=Ae(e),n=rt(e),i=o.visualViewport,s=n.clientWidth,l=n.clientHeight,d=0,u=0;if(i){let h=!bo()||t==="fixed";r?h||(d=-i.offsetLeft,u=-i.offsetTop):(s=i.width,l=i.height,h&&(d=i.offsetLeft,u=i.offsetTop))}if(wo(n)<=0){let h=n.ownerDocument,f=h.body,p=getComputedStyle(f),v=h.compatMode==="CSS1Compat"&&parseFloat(p.marginLeft)+parseFloat(p.marginRight)||0,g=Math.abs(n.clientWidth-f.clientWidth-v),m=getComputedStyle(n).scrollbarGutter==="stable both-edges"?g/2:g;m<=Ih&&(s-=m)}return{width:s,height:l,x:d,y:u}}function Nh(e,t){let a=jt(e,!0,t==="fixed"),r=a.top+e.clientTop,o=a.left+e.clientLeft,n=ya(e),i=e.clientWidth*n.x,s=e.clientHeight*n.y,l=o*n.x,d=r*n.y;return{width:i,height:s,x:l,y:d}}function ed(e,t,a){let r;if(t==="viewport"||t==="layoutViewport")r=Mh(e,a,t);else if(t==="document")r=zh(rt(e));else if(Xe(t))r=Nh(t,a);else{let o=rd(e);r={x:t.x-o.x,y:t.y-o.y,width:t.width,height:t.height}}return Ht(r)}function Oh(e,t){let a=t.get(e);if(a)return a;let r=pt(e,[],!1).filter(s=>Xe(s)&&Vt(s)!=="body"),o=null,n=Ye(e).position==="fixed",i=n?Ct(e):e;for(;Xe(i)&&!ba(i);){let s=Ye(i),l=xa(i),d=o?o.position:n?"fixed":"";!l&&(d==="fixed"||d==="absolute"&&s.position==="static")?r=r.filter(c=>c!==i):o=s,i=Ct(i)}return t.set(e,r),r}function Bh(e){let{element:t,boundary:a,rootBoundary:r,strategy:o}=e,i=[...a==="clippingAncestors"?xr(t)?[]:Oh(t,this._c):[].concat(a),r],s=ed(t,i[0],o),l=s.top,d=s.right,u=s.bottom,c=s.left;for(let h=1;h<i.length;h++){let f=ed(t,i[h],o);l=je(f.top,l),d=et(f.right,d),u=et(f.bottom,u),c=je(f.left,c)}return{width:d-c,height:u-l,x:c,y:l}}function Gh(e){let{width:t,height:a}=ad(e);return{width:t,height:a}}function Uh(e,t,a){let r=mt(t),o=rt(t),n=a==="fixed",i=jt(e,!0,n,t),s={scrollLeft:0,scrollTop:0},l=tt(0);if((r||!n)&&((Vt(t)!=="body"||vr(o))&&(s=br(t)),r)){let h=jt(t,!0,n,t);l.x=h.x+t.clientLeft,l.y=h.y+t.clientTop}!r&&o&&(l.x=wo(o));let d=o&&!r&&!n?od(o,s):tt(0),u=i.left+s.scrollLeft-l.x-d.x,c=i.top+s.scrollTop-l.y-d.y;return{x:u,y:c,width:i.width,height:i.height}}function oi(e){return Ye(e).position==="static"}function td(e,t){if(!mt(e)||Ye(e).position==="fixed")return null;if(t)return t(e);let a=e.offsetParent;return rt(e)===a&&(a=a.ownerDocument.body),a}function nd(e,t){let a=Ae(e);if(xr(e))return a;if(!mt(e)){let o=Ct(e);for(;o&&!ba(o);){if(Xe(o)&&!oi(o))return o;o=Ct(o)}return a}let r=td(e,t);for(;r&&Zl(r)&&oi(r);)r=td(r,t);return r&&ba(r)&&oi(r)&&!xa(r)?a:r||Ql(e)||a}var Wh=async function(e){let t=this.getOffsetParent||nd,a=this.getDimensions,r=await a(e.floating);return{reference:Uh(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function $h(e){return Ye(e).direction==="rtl"}var yr={convertOffsetParentRelativeRectToViewportRelativeRect:Ph,getDocumentElement:rt,getClippingRect:Bh,getOffsetParent:nd,getElementRects:Wh,getClientRects:Fh,getDimensions:Gh,getScale:ya,isElement:Xe,isRTL:$h};function id(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Hh(e,t,a){let r=null,o,n=rt(e);function i(){var u;clearTimeout(o),(u=r)==null||u.disconnect(),r=null}function s(u,c){u===void 0&&(u=!1),c===void 0&&(c=1),i();let h=e.getBoundingClientRect(),{left:f,top:p,width:v,height:g}=h;if(u||t(),!v||!g)return;let m=gr(p),x=gr(n.clientWidth-(f+v)),b=gr(n.clientHeight-(p+g)),w=gr(f),_={rootMargin:-m+"px "+-x+"px "+-b+"px "+-w+"px",threshold:je(0,et(1,c))||1},E=!0;function A(P){let L=P[0].intersectionRatio;if(!id(h,e.getBoundingClientRect()))return s();if(L!==c){if(!E)return s();L?s(!1,L):o=setTimeout(()=>{s(!1,1e-7)},1e3)}E=!1}try{r=new IntersectionObserver(A,{..._,root:n.ownerDocument})}catch{r=new IntersectionObserver(A,_)}r.observe(e)}let l=Ae(e),d=()=>s(a);return l.addEventListener("resize",d),s(!0),()=>{l.removeEventListener("resize",d),i()}}function sd(e,t,a,r){r===void 0&&(r={});let{ancestorScroll:o=!0,ancestorResize:n=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:s=typeof IntersectionObserver=="function",animationFrame:l=!1}=r,d=ni(e),u=o||n?[...d?pt(d):[],...t?pt(t):[]]:[];u.forEach(m=>{o&&m.addEventListener("scroll",a),n&&m.addEventListener("resize",a)});let c=d&&s?Hh(d,a,n):null,h=-1,f=null;i&&(f=new ResizeObserver(m=>{let[x]=m;x&&x.target===d&&f&&t&&(f.unobserve(t),cancelAnimationFrame(h),h=requestAnimationFrame(()=>{var b;(b=f)==null||b.observe(t)})),a()}),d&&!l&&f.observe(d),t&&f.observe(t));let p,v=l?jt(e):null;l&&g();function g(){let m=jt(e);v&&!id(v,m)&&a(),v=m,p=requestAnimationFrame(g)}return a(),()=>{var m;u.forEach(x=>{o&&x.removeEventListener("scroll",a),n&&x.removeEventListener("resize",a)}),c?.(),(m=f)==null||m.disconnect(),f=null,l&&cancelAnimationFrame(p)}}var ld=Vl;var dd=jl,ud=ql,ii=Xl;var cd=Hl;var fd=(e,t,a)=>{let r=new Map,o=a??{},n={...yr,...o.platform,_c:r};return $l(e,t,{...o,platform:n})};function hd(e){return qh(e)}function si(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function qh(e){for(let t=e;t;t=si(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=si(e);t;t=si(t)){if(!(t instanceof Element))continue;let a=getComputedStyle(t);if(a.display!=="contents"&&(a.position!=="static"||xa(a)||t.tagName==="BODY"))return t}return null}function pd(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var Vh=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),ne=class extends ve{constructor(){super(...arguments),this.localize=new Te(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),a=this.placement.includes("top")||this.placement.includes("bottom"),r=0,o=0,n=0,i=0,s=0,l=0,d=0,u=0;a?e.top<t.top?(r=e.left,o=e.bottom,n=e.right,i=e.bottom,s=t.left,l=t.top,d=t.right,u=t.top):(r=t.left,o=t.bottom,n=t.right,i=t.bottom,s=e.left,l=e.top,d=e.right,u=e.top):e.left<t.left?(r=e.right,o=e.top,n=t.left,i=t.top,s=e.right,l=e.bottom,d=t.left,u=t.bottom):(r=t.right,o=t.top,n=e.left,i=e.top,s=t.right,l=t.bottom,d=e.left,u=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${r}px`),this.style.setProperty("--hover-bridge-top-left-y",`${o}px`),this.style.setProperty("--hover-bridge-top-right-x",`${n}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${d}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${u}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Vh,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||pd(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=sd(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[ld({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(ii({apply:({rects:r})=>{let o=this.sync==="width"||this.sync==="both",n=this.sync==="height"||this.sync==="both";this.popup.style.width=o?`${r.reference.width}px`:"",this.popup.style.height=n?`${r.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!pd(this.anchor)&&this.boundary==="scroll"&&(t=pt(this.anchorEl).filter(r=>r instanceof Element)),this.flip&&e.push(ud({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(dd({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(ii({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:r,availableHeight:o})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${o}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${r}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(cd({element:this.arrowEl,padding:this.arrowPadding}));let a=this.SUPPORTS_POPOVER?r=>yr.getOffsetParent(r,hd):yr.getOffsetParent;fd(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...yr,getOffsetParent:a}}).then(({x:r,y:o,middlewareData:n,placement:i})=>{let s=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${r}px`,top:`${o}px`}),this.arrow){let d=n.arrow.x,u=n.arrow.y,c="",h="",f="",p="";if(this.arrowPlacement==="start"){let v=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";c=typeof u=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",h=s?v:"",p=s?"":v}else if(this.arrowPlacement==="end"){let v=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";h=s?"":v,p=s?v:"",f=typeof u=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(p=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":"",c=typeof u=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(p=typeof d=="number"?`${d}px`:"",c=typeof u=="number"?`${u}px`:"");Object.assign(this.arrowEl.style,{top:c,right:h,bottom:f,left:p,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new zl)}render(){return ie`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${De({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${De({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?ie`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};ne.css=Il;k([ge(".popup")],ne.prototype,"popup",2);k([ge(".arrow")],ne.prototype,"arrowEl",2);k([B({attribute:!1,type:Boolean})],ne.prototype,"SUPPORTS_POPOVER",2);k([B()],ne.prototype,"anchor",2);k([B({type:Boolean,reflect:!0})],ne.prototype,"active",2);k([B({reflect:!0})],ne.prototype,"placement",2);k([B()],ne.prototype,"boundary",2);k([B({type:Number})],ne.prototype,"distance",2);k([B({type:Number})],ne.prototype,"skidding",2);k([B({type:Boolean})],ne.prototype,"arrow",2);k([B({attribute:"arrow-placement"})],ne.prototype,"arrowPlacement",2);k([B({attribute:"arrow-padding",type:Number})],ne.prototype,"arrowPadding",2);k([B({type:Boolean})],ne.prototype,"flip",2);k([B({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],ne.prototype,"flipFallbackPlacements",2);k([B({attribute:"flip-fallback-strategy"})],ne.prototype,"flipFallbackStrategy",2);k([B({type:Object})],ne.prototype,"flipBoundary",2);k([B({attribute:"flip-padding",type:Number})],ne.prototype,"flipPadding",2);k([B({type:Boolean})],ne.prototype,"shift",2);k([B({type:Object})],ne.prototype,"shiftBoundary",2);k([B({attribute:"shift-padding",type:Number})],ne.prototype,"shiftPadding",2);k([B({attribute:"auto-size"})],ne.prototype,"autoSize",2);k([B()],ne.prototype,"sync",2);k([B({type:Object})],ne.prototype,"autoSizeBoundary",2);k([B({attribute:"auto-size-padding",type:Number})],ne.prototype,"autoSizePadding",2);k([B({attribute:"hover-bridge",type:Boolean})],ne.prototype,"hoverBridge",2);ne=k([we("wa-popup")],ne);var md=de`
  :host {
    --size: 25rem;
    --spacing: var(--wa-space-l);
    --backdrop-color: var(--wa-color-overlay-modal);
    --backdrop-filter: none;
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);

    display: none;
  }

  :host([open]) {
    display: block;
  }

  .drawer {
    display: flex;
    flex-direction: column;
    top: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    overflow: hidden;
    color: inherit;
    background-color: var(--wa-color-surface-raised);
    border: none;
    box-shadow: var(--wa-shadow-l);
    overflow: auto;
    padding: 0;
    margin: 0;
    animation-duration: var(--show-duration);
    animation-timing-function: ease;

    &.show::backdrop {
      animation: show-backdrop var(--show-duration, 200ms) ease;
    }

    &.hide::backdrop {
      animation: show-backdrop var(--hide-duration, 200ms) ease reverse;
    }

    &.show.top {
      animation: show-drawer-from-top var(--show-duration) ease;
    }

    &.hide.top {
      animation: show-drawer-from-top var(--hide-duration) ease reverse;
    }

    &.show.end {
      animation: show-drawer-from-end var(--show-duration) ease;

      &:dir(rtl) {
        animation-name: show-drawer-from-start;
      }
    }

    &.hide.end {
      animation: show-drawer-from-end var(--hide-duration) ease reverse;

      &:dir(rtl) {
        animation-name: show-drawer-from-start;
      }
    }

    &.show.bottom {
      animation: show-drawer-from-bottom var(--show-duration) ease;
    }

    &.hide.bottom {
      animation: show-drawer-from-bottom var(--hide-duration) ease reverse;
    }

    &.show.start {
      animation: show-drawer-from-start var(--show-duration) ease;

      &:dir(rtl) {
        animation-name: show-drawer-from-end;
      }
    }

    &.hide.start {
      animation: show-drawer-from-start var(--hide-duration) ease reverse;

      &:dir(rtl) {
        animation-name: show-drawer-from-end;
      }
    }

    &.pulse {
      animation: pulse 250ms ease;
    }
  }

  .drawer:focus {
    outline: none;
  }

  .top {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .end {
    top: 0;
    inset-inline-end: 0;
    bottom: auto;
    inset-inline-start: auto;
    width: var(--size);
    height: 100%;
  }

  .bottom {
    top: auto;
    inset-inline-end: auto;
    bottom: 0;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .start {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: var(--size);
    height: 100%;
  }

  .header {
    display: flex;
    flex-wrap: nowrap;
    padding-inline-start: var(--spacing);
    padding-block-end: 0;

    /* Subtract the close button's padding so that the X is visually aligned with the edges of the dialog content */
    padding-inline-end: calc(var(--spacing) - var(--wa-form-control-padding-block));
    padding-block-start: calc(var(--spacing) - var(--wa-form-control-padding-block));
  }

  .title {
    align-self: center;
    flex: 1 1 auto;
    font: inherit;
    font-size: var(--wa-font-size-l);
    font-weight: var(--wa-font-weight-heading);
    line-height: var(--wa-line-height-condensed);
    margin: 0;
  }

  .header-actions {
    align-self: start;
    display: flex;
    flex-shrink: 0;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--wa-space-2xs);
    padding-inline-start: var(--spacing);
  }

  .header-actions wa-button,
  .header-actions ::slotted(wa-button) {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .body {
    flex: 1 1 auto;
    display: block;
    padding: var(--spacing);
    overflow: auto;
    -webkit-overflow-scrolling: touch;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  .footer {
    display: flex;
    flex-wrap: wrap;
    gap: var(--wa-space-xs);
    justify-content: end;
    padding: var(--spacing);
    padding-block-start: 0;
  }

  .footer ::slotted(wa-button:not(:last-of-type)) {
    margin-inline-end: var(--wa-spacing-xs);
  }

  .drawer::backdrop {
    /*
        NOTE: the ::backdrop element doesn't inherit properly in Safari yet, but it will in 17.4! At that time, we can
        remove the fallback values here.
      */
    background-color: var(--backdrop-color, rgb(0 0 0 / 0.25));
    backdrop-filter: var(--backdrop-filter);
  }

  @keyframes pulse {
    0% {
      scale: 1;
    }
    50% {
      scale: 1.01;
    }
    100% {
      scale: 1;
    }
  }

  @keyframes show-drawer {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }

  @keyframes show-drawer-from-top {
    from {
      opacity: 0;
      translate: 0 -100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-end {
    from {
      opacity: 0;
      translate: 100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-bottom {
    from {
      opacity: 0;
      translate: 0 100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-start {
    from {
      opacity: 0;
      translate: -100% 0;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-backdrop {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (forced-colors: active) {
    .drawer {
      border: solid 1px white;
    }
  }
`;var gd=class{constructor(e,t){this.element=e,this.callback=t}start(...e){if(!!1){this.observer??(this.observer=new ResizeObserver(()=>this.check())),this.observer.observe(this.element);for(let t of e)this.observer.observe(t);this.initialCheckHandle??(this.initialCheckHandle=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()}))}}stop(){this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),this.observer?.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}};function jh(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function vd(e,t){let a=t.getBoundingClientRect();return e.clientX>=a.left&&e.clientX<=a.right&&e.clientY>=a.top&&e.clientY<=a.bottom}var li=new Set;function Xh(){let e=document.documentElement.clientWidth;return Math.abs(window.innerWidth-e)}function Yh(){let e=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(e)||!e?0:e}function _o(e){if(li.add(e),!document.documentElement.classList.contains("wa-scroll-lock")){let t=Xh()+Yh(),a=getComputedStyle(document.documentElement).scrollbarGutter;(!a||a==="auto")&&(a="stable"),t<2&&(a=""),document.documentElement.style.setProperty("--wa-scroll-lock-gutter",a),document.documentElement.classList.add("wa-scroll-lock"),document.documentElement.style.setProperty("--wa-scroll-lock-size",`${t}px`)}}function So(e){li.delete(e),li.size===0&&(document.documentElement.classList.remove("wa-scroll-lock"),document.documentElement.style.removeProperty("--wa-scroll-lock-size"))}function di(e,t,a="vertical",r="smooth"){let o=jh(e,t),n=o.top+t.scrollTop,i=o.left+t.scrollLeft,s=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,d=t.scrollTop,u=t.scrollTop+t.offsetHeight;(a==="horizontal"||a==="both")&&(i<s?t.scrollTo({left:i,behavior:r}):i+e.clientWidth>l&&t.scrollTo({left:i-t.offsetWidth+e.clientWidth,behavior:r})),(a==="vertical"||a==="both")&&(n<d?t.scrollTo({top:n,behavior:r}):n+e.clientHeight>u&&t.scrollTo({top:n-t.offsetHeight+e.clientHeight,behavior:r}))}function xd(e){return e.split(" ").map(t=>t.trim()).filter(t=>t!=="")}var wa=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};var _a=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};var Sa=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};var Ta=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};var Xt=[];function To(e){wr(e),Xt.push(e)}function wr(e){for(let t=Xt.length-1;t>=0;t--)if(Xt[t]===e){Xt.splice(t,1);break}}function _r(e){return Xt.length>0&&Xt[Xt.length-1]===e}async function ui(e,t,a){return e.animate(t,a).finished.catch(()=>{})}async function Et(e,t){e.getAnimations(),e.classList.add(t),await new Promise(r=>requestAnimationFrame(()=>r()));let a=[];for(let r of e.getAnimations())r instanceof CSSAnimation&&r.effect?.getComputedTiming().endTime!==1/0&&a.push(r.finished);await Promise.allSettled(a),e.classList.remove(t)}function ci(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}var Fe=class extends ve{constructor(){super(...arguments),this.localize=new Te(this),this.hasSlotController=new pa(this,"footer","header-actions","label"),this.renderedWatcher=new gd(this,e=>this.handleRenderedChange(e)),this.open=!1,this.label="",this.placement="end",this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=e=>{e.key==="Escape"&&this.open&&_r(this)&&(e.preventDefault(),e.stopPropagation(),this.requestClose(this.drawer))}}firstUpdated(e){super.firstUpdated(e),this.open&&(this.addOpenListeners(),this.drawer.showModal(),_o(this),this.renderedWatcher.start(this.drawer))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),So(this),this.removeOpenListeners()}async requestClose(e){let t=new _a({source:e});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0,Et(this.drawer,"pulse");return}this.removeOpenListeners(),await Et(this.drawer,"hide"),this.open=!1,this.drawer.close(),So(this),this.renderedWatcher.stop();let a=this.originalTrigger;typeof a?.focus=="function"&&setTimeout(()=>a.focus()),this.dispatchEvent(new Sa)}addOpenListeners(){document.addEventListener("keydown",this.handleDocumentKeyDown),To(this)}removeOpenListeners(){document.removeEventListener("keydown",this.handleDocumentKeyDown),wr(this)}handleDialogCancel(e){e.preventDefault(),!this.drawer.classList.contains("hide")&&e.target===this.drawer&&_r(this)&&this.requestClose(this.drawer)}handleDialogClick(e){let a=e.target.closest('[data-drawer="close"]');a&&(e.stopPropagation(),this.requestClose(a))}async handleDialogPointerDown(e){e.target===this.drawer&&!vd(e,this.drawer)&&(this.lightDismiss?this.requestClose(this.drawer):await Et(this.drawer,"pulse"))}handleRenderedChange(e){if(!this.open){this.renderedWatcher.stop();return}!e&&this.drawer.open?(this.removeOpenListeners(),this.drawer.close(),So(this)):e&&!this.drawer.open&&(this.addOpenListeners(),this.drawer.showModal(),_o(this))}handleOpenChange(){this.open&&!this.drawer.open?this.show():this.drawer.open?(this.open=!0,this.requestClose(this.drawer)):this.open||this.renderedWatcher.stop()}async show(){let e=new wa;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.drawer.showModal(),_o(this),this.renderedWatcher.start(this.drawer),requestAnimationFrame(()=>{let t=this.querySelector("[autofocus]");t&&typeof t.focus=="function"?t.focus():this.drawer.focus()}),await Et(this.drawer,"show"),this.dispatchEvent(new Ta)}render(){let e=!this.withoutHeader,t=this.hasSlotController.test("footer","withFooter"),a=this.label.length>0||this.hasSlotController.test("label","withLabel");return ie`
      <dialog
        part="dialog"
        aria-labelledby=${ke(e&&a?"title":void 0)}
        aria-label=${ke(!e&&this.label?this.label:void 0)}
        class=${De({drawer:!0,open:this.open,top:this.placement==="top",end:this.placement==="end",bottom:this.placement==="bottom",start:this.placement==="start"})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${e?ie`
              <div part="header" class="header">
                <h2 part="title" class="title" id="title">
                  <!-- If there's no label, use an invisible character to prevent the header from collapsing -->
                  <slot name="label"> ${this.label.length>0?this.label:"\u200B"} </slot>
                </h2>
                <div part="header-actions" class="header-actions">
                  <slot name="header-actions"></slot>
                  <wa-button
                    part="close-button"
                    exportparts="base:close-button__base, button:close-button__button"
                    class="close"
                    appearance="plain"
                    @click="${r=>this.requestClose(r.target)}"
                  >
                    <wa-icon
                      name="xmark"
                      label=${this.localize.term("close")}
                      library="system"
                      variant="solid"
                    ></wa-icon>
                  </wa-button>
                </div>
              </div>
            `:""}

        <div part="body" class="body"><slot></slot></div>

        <div part="footer" class="footer" ?hidden=${!t}>
          <slot name="footer"></slot>
        </div>
      </dialog>
    `}};Fe.css=md;k([ge(".drawer")],Fe.prototype,"drawer",2);k([B({type:Boolean,reflect:!0})],Fe.prototype,"open",2);k([B({reflect:!0})],Fe.prototype,"label",2);k([B({reflect:!0})],Fe.prototype,"placement",2);k([B({attribute:"without-header",type:Boolean,reflect:!0})],Fe.prototype,"withoutHeader",2);k([B({attribute:"light-dismiss",type:Boolean})],Fe.prototype,"lightDismiss",2);k([B({attribute:"with-footer",type:Boolean})],Fe.prototype,"withFooter",2);k([B({attribute:"with-label",type:Boolean})],Fe.prototype,"withLabel",2);k([xe("open",{waitUntilFirstUpdate:!0})],Fe.prototype,"handleOpenChange",1);Fe=k([we("wa-drawer")],Fe);document.addEventListener("click",e=>{let t=e.target.closest("[data-drawer]");if(t instanceof Element){let[a,r]=xd(t.getAttribute("data-drawer")||"");if(a==="open"&&r?.length){let n=t.getRootNode().getElementById(r);n?.localName==="wa-drawer"?n.open=!0:console.warn(`A drawer with an ID of "${r}" could not be found in this document.`)}}}),document.addEventListener("pointerdown",()=>{});var bd=de`
  :host {
    --tag-max-size: 10ch;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);
  }

  /* Add ellipses to multi select options */
  :host wa-tag::part(content) {
    display: initial;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    max-width: var(--tag-max-size);
  }

  :host .disabled [part~='combobox'] {
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  :host .enabled:is(.open, :focus-within) [part~='combobox'] {
    outline-color: var(--wa-color-focus);
  }

  /** The popup */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;

    /* Pass through from select to the popup */
    --show-duration: inherit;
    --hide-duration: inherit;

    &::part(popup) {
      z-index: 900;
    }

    &[data-current-placement^='top']::part(popup) {
      transform-origin: bottom;
    }

    &[data-current-placement^='bottom']::part(popup) {
      transform-origin: top;
    }
  }

  /* Combobox */
  .combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    align-items: center;
    justify-content: start;

    min-height: var(--wa-form-control-height);

    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    color: var(--wa-form-control-value-color);
    cursor: pointer;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    overflow: hidden;
    padding: 0 var(--wa-form-control-padding-inline);
    position: relative;
    vertical-align: middle;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Pills */
    :host([pill]) & {
      border-radius: var(--wa-border-radius-pill);
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .combobox {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  .display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    line-height: var(--wa-form-control-value-line-height);
    color: var(--wa-form-control-value-color);
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;

    &:focus {
      outline: none;
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
    }
  }

  /*
   * Tags can be any content, so check for a non-empty container rather than wa-tag. has-selection forces a restyle
   * when the selection changes, since WebKit doesn't re-evaluate :has(:not(:empty)) when tags are cleared.
   */
  .select.multiple.has-selection {
    --_padding-with-tags: calc(var(--wa-form-control-height) * 0.1 - var(--wa-form-control-border-width));

    & .combobox:has(.tags:not(:empty)) {
      padding-block: var(--_padding-with-tags);
      padding-inline-start: var(--_padding-with-tags);
    }
  }

  /* Visually hide the display input when multiple is enabled */
  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .display-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .value-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    padding: 0;
    margin: 0;
  }

  .tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25em;

    /* Nested inside the box, so a step down from the box's radius */
    & wa-tag:not([pill]) {
      border-radius: var(--wa-border-radius-s);
    }

    .disabled & {
      cursor: not-allowed !important;
    }
  }

  /* Start and End */

  .start,
  .end {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
  }

  .end::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  .start::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .start::slotted(*) {
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - var(--_padding-with-tags));
  }

  /* Clear button */
  [part~='clear-button'] {
    flex: 0 0 auto;
    display: inline-flex;
    align-self: stretch;
    align-items: center;
    justify-content: center;
    inline-size: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    background: none;
    padding: 0;
    transition: color var(--wa-transition-normal);
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half that growth on each side. Keeps the glyph
       on the same trailing axis as the segmented-field pickers' clear buttons. */
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.125em);
    margin-inline-end: -0.125em;

    &:focus {
      outline: none;
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }
  }

  /* Expand icon */
  .expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
    transition: rotate var(--wa-transition-slow) var(--wa-transition-easing);
    rotate: 0deg;
    margin-inline-start: var(--wa-form-control-padding-inline);

    .open & {
      rotate: -180deg;
    }
  }

  /* Listbox */
  .listbox {
    display: block;
    position: relative;
    font: inherit;
    box-shadow: var(--wa-shadow-m);
    background: var(--wa-color-surface-raised);
    border-color: var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    padding: 0.25em;
    overflow: auto;
    overscroll-behavior: none;

    /* Make sure it adheres to the popup's auto size */
    max-width: var(--auto-size-available-width);
    max-height: var(--auto-size-available-height);

    &::slotted(wa-divider) {
      --spacing: 0.5em;
    }
  }

  /* Space options with half the listbox's padding */
  .listbox slot:not([name]) {
    display: flex;
    flex-direction: column;
    gap: 0.125em;
  }

  slot:not([name])::slotted(small) {
    display: block;
    font-size: var(--wa-font-size-smaller);
    font-weight: var(--wa-font-weight-semibold);
    color: var(--wa-color-text-quiet);
    padding-block: 0.5em;
    padding-inline: 2.25em;
  }
`;var yd=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};var wd=(e={})=>{let{validationElement:t,validationProperty:a}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),a||(a="value");let r={observedAttributes:["required"],message:t?.validationMessage,checkValidity(o){let n={message:"",isValid:!0,invalidKeys:[]};return(o.required??o.hasAttribute("required"))&&!o[a]&&(n.message=typeof r.message=="function"?r.message(o):r.message||"",n.isValid=!1,n.invalidKeys.push("valueMissing")),n}};return r};var _d=de`
  :host {
    display: flex;
    flex-direction: column;
  }

  /* Treat wrapped labels, inputs, and hints as direct children of the host element */
  [part~='form-control'] {
    display: contents;
  }

  /* Label */
  :is([part~='form-control-label'], [part~='label']):has(*:not(:empty)),
  :is([part~='form-control-label'], [part~='label']).has-label {
    display: inline-flex;
    color: var(--wa-form-control-label-color);
    font-weight: var(--wa-form-control-label-font-weight);
    line-height: var(--wa-form-control-label-line-height);
    margin-block-end: 0.5em;
  }

  :host([required]) :is([part~='form-control-label'], [part~='label'])::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
    color: var(--wa-form-control-required-content-color);
  }

  /* Help text */
  [part~='hint'] {
    display: block;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);

    &:not(.has-slotted, .has-hint, .has-count) {
      display: none;
    }
  }
`;function Ca(e,t){return new Promise(a=>{function r(o){o.target===e&&(e.removeEventListener(t,r),a())}e.addEventListener(t,r)})}var Sr=class extends va{constructor(t){if(super(t),this.it=ue,t.type!==so.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===ue||t==null)return this._t=void 0,this.it=t;if(t===Ve)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let a=[t];return a.raw=a,this._t={_$litType$:this.constructor.resultType,strings:a,values:[]}}};Sr.directiveName="unsafeHTML",Sr.resultType=1;var Sd=lo(Sr);var ae=class extends Re{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new pa(this,"hint","label"),this.localize=new Te(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>ie`
        <wa-tag
          part="tag"
          exportparts="
            content:tag__content,
            remove-button:tag__remove-button,
            remove-button__base:tag__remove-button__base,
            remove-button__button:tag__remove-button__button
          "
          ?pill=${this.pill}
          size=${this.size}
          with-remove
          data-value=${e.value}
          @wa-remove=${t=>this.handleTagRemove(t,e)}
        >
          ${e.label}
        </wa-tag>
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,a=t.closest('[part~="clear-button"]')!==null,r=t.closest("wa-button")!==null;if(!(a||r)){if(e.key==="Escape"&&this.open&&_r(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let o=this.getAllOptions(),n=o.indexOf(this.currentOption),i=Math.max(0,n);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(i=n+1,i>o.length-1&&(i=0)):e.key==="ArrowUp"?(i=n-1,i<0&&(i=o.length-1)):e.key==="Home"?i=0:e.key==="End"&&(i=o.length-1),this.setCurrentOption(o[i])}if(e.key?.length===1||e.key==="Backspace"){let o=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let n of o)if(n.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(n);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[wd({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((a,r)=>a===t[r])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let a=this._value;this._value=e??null,this.rawValuesEqual(a,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(a=>!a.disabled).map(a=>a.value));let t=e;return e!=null&&(t=e.filter(a=>this.optionValues.has(a)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){ha(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(a=>a.hasAttribute("selected")||a.defaultSelected);if(t.length>0){let a=t.map(r=>r.value);this._defaultValue=this.multiple?a:a[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),To(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),wr(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let a=e.composedPath().some(r=>r instanceof Element&&r.tagName.toLowerCase()==="wa-button");this.disabled||a||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new yd),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let a=e.target.closest("wa-option");a&&!a.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(a):this.setSelectedOptions(a),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let a=e.filter(r=>t.includes(r.value));this.setSelectedOptions(a)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let a=t;if(!a){let r=e.target.closest("wa-tag[data-value]");if(r){let o=r.dataset.value;a=this.selectedOptions.find(n=>n.value===o)}}a&&(this.toggleOptionSelection(a,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(a=>{a.current=!1,a.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&di(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),a=Array.isArray(e)?e:[e];t.forEach(r=>{a.includes(r)||(r.selected=!1)}),a.length&&a.forEach(r=>r.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(i=>{if(!this.hasInteracted&&!this.valueHasChanged){let s=this.defaultValue,l=Array.isArray(s)?s:[s];return i.hasAttribute("selected")||i.defaultSelected||i.selected||l?.includes(i.value)}return i.selected}),a=new Set(t.map(i=>i.value));for(let i of this.selectionOrder.keys())a.has(i)||this.selectionOrder.delete(i);let o=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let i of t)this.selectionOrder.has(i.value)||this.selectionOrder.set(i.value,o++);this.selectedOptions=t.sort((i,s)=>{let l=this.selectionOrder.get(i.value)??0,d=this.selectionOrder.get(s.value)??0;return l-d});let n=new Set(this.selectedOptions.map(i=>i.value));if(n.size>0||this._value){let i=this._value;if(this._value==null){let s=this.defaultValue??[];this._value=Array.isArray(s)?s:[s]}this._value=this._value?.filter(s=>!this.optionValues?.has(s))??null,this._value?.unshift(...n),this.requestUpdate("value",i)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let i=this.selectedOptions[0];this.displayLabel=i?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let a=this.getTag(e,t);return a?typeof a=="string"?Sd(a):a:null}else if(t===this.maxOptionsVisible)return ie`
          <wa-tag
            part="tag"
            exportparts="
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base,
              remove-button__button:tag__remove-button__button
            "
            ?pill=${this.pill}
            size=${this.size}
            >+${this.selectedOptions.length-t}</wa-tag
          >
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],a=e.filter(r=>t.includes(r.value));this.setSelectedOptions(a),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new wa;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Et(this.popup.popup,"show"),this.currentOption&&di(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Ta)}else{let e=new _a;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Et(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Sa)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Ca(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Ca(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),a=this.label?!0:!!e,r=this.hint?!0:!!t,o=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return ie`
      <div
        part="form-control"
        class=${De({"form-control":!0,"form-control-has-label":a})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${De({label:!0,"has-label":a})}
          aria-hidden=${a?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${De({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
            placement=${this.placement}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
              @click=${this.handleComboboxClick}
            >
              <slot part="start" name="start" class="start"></slot>

              <input
                part="display-input"
                class="display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                ?required=${this.required}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-invalid=${!this.validity.valid}
                aria-controls="listbox"
                aria-expanded=${this.open?"true":"false"}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?"true":"false"}
                aria-describedby="hint"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
              />

              <!-- Tags need to wait for first hydration before populating otherwise it will create a hydration mismatch. -->
              ${this.multiple&&this.hasUpdated?ie`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

              <input
                class="value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(", "):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
              />

              ${o?ie`
                    <button
                      part="clear-button"
                      type="button"
                      aria-label=${this.localize.term("clearEntry")}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                      </slot>
                    </button>
                  `:""}

              <slot name="end" part="end" class="end"></slot>

              <slot name="expand-icon" part="expand-icon" class="expand-icon">
                <wa-icon library="system" name="chevron-down" variant="solid"></wa-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?"true":"false"}
              aria-multiselectable=${this.multiple?"true":"false"}
              aria-labelledby="label"
              part="listbox"
              class="listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
            >
              <slot @slotchange=${this.handleDefaultSlotChange}></slot>
            </div>
          </wa-popup>
        </div>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${De({"has-slotted":r})}
          aria-hidden=${r?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};ae.css=[bd,_d,ma];k([ge(".select")],ae.prototype,"popup",2);k([ge(".combobox")],ae.prototype,"combobox",2);k([ge(".display-input")],ae.prototype,"displayInput",2);k([ge(".value-input")],ae.prototype,"valueInput",2);k([ge(".listbox")],ae.prototype,"listbox",2);k([Pe()],ae.prototype,"displayLabel",2);k([Pe()],ae.prototype,"currentOption",2);k([Pe()],ae.prototype,"selectedOptions",2);k([B({reflect:!0})],ae.prototype,"name",2);k([B({attribute:!1})],ae.prototype,"defaultValue",1);k([B({attribute:"value",reflect:!1})],ae.prototype,"value",1);k([B({reflect:!0})],ae.prototype,"size",2);k([xe("size")],ae.prototype,"handleSizeChange",1);k([B()],ae.prototype,"placeholder",2);k([B({type:Boolean,reflect:!0})],ae.prototype,"multiple",2);k([B({attribute:"max-options-visible",type:Number})],ae.prototype,"maxOptionsVisible",2);k([B({type:Boolean})],ae.prototype,"disabled",2);k([B({attribute:"with-clear",type:Boolean})],ae.prototype,"withClear",2);k([B({type:Boolean,reflect:!0})],ae.prototype,"open",2);k([B({reflect:!0})],ae.prototype,"appearance",2);k([B({type:Boolean,reflect:!0})],ae.prototype,"pill",2);k([B()],ae.prototype,"label",2);k([B({reflect:!0})],ae.prototype,"placement",2);k([B({attribute:"hint"})],ae.prototype,"hint",2);k([B({attribute:"with-label",type:Boolean})],ae.prototype,"withLabel",2);k([B({attribute:"with-hint",type:Boolean})],ae.prototype,"withHint",2);k([B({type:Boolean,reflect:!0})],ae.prototype,"required",2);k([B({attribute:!1})],ae.prototype,"getTag",2);k([xe("disabled",{waitUntilFirstUpdate:!0})],ae.prototype,"handleDisabledChange",1);k([xe("value",{waitUntilFirstUpdate:!0})],ae.prototype,"handleValueChange",1);k([xe("open",{waitUntilFirstUpdate:!0})],ae.prototype,"handleOpenChange",1);ae=k([we("wa-select")],ae);ae.disableWarning?.("change-in-update");var Td=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};var Cd=de`
  @layer wa-component {
    :host {
      display: inline-flex;
      gap: 0.5em;
      border-radius: var(--wa-border-radius-m);
      align-items: center;
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
      border-style: var(--wa-border-style);
      border-width: var(--wa-border-width-s);
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      font-size: inherit;
      line-height: 1;
      white-space: nowrap;
      user-select: none;
      -webkit-user-select: none;
      height: calc(var(--wa-form-control-height) * 0.8);
      line-height: calc(var(--wa-form-control-height) - var(--wa-form-control-border-width) * 2);
      padding: 0 0.75em;
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }

    :host([appearance='filled']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: transparent;
    }

    :host([appearance='filled-outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }

    :host([appearance='accent']) {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
  }

  .content {
    font-size: var(--wa-font-size-smaller);
  }

  [part='remove-button'] {
    line-height: 1;
  }

  [part='remove-button']::part(button) {
    padding: 0;
    height: 1em;
    width: 1em;
    color: currentColor;
  }

  @media (hover: hover) {
    :host(:hover) > [part='remove-button']::part(button) {
      background-color: transparent;
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
    }
  }

  :host(:active) > [part='remove-button']::part(button) {
    background-color: transparent;
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
  }

  /*
   * Pill modifier
   */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }
`;var gt=class extends ve{constructor(){super(...arguments),this.localize=new Te(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){ha(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Td)}render(){return ie`
      <slot part="content" class="content"></slot>

      ${this.withRemove?ie`
            <wa-button
              part="remove-button"
              exportparts="base:remove-button__base, button:remove-button__button"
              class="remove"
              appearance="plain"
              size=${this.size}
              @click=${this.handleRemoveClick}
              tabindex="-1"
            >
              <wa-icon name="xmark" library="system" variant="solid" label=${this.localize.term("remove")}></wa-icon>
            </wa-button>
          `:""}
    `}};gt.css=[Cd,no,ma];k([B({reflect:!0})],gt.prototype,"variant",2);k([B({reflect:!0})],gt.prototype,"appearance",2);k([B({reflect:!0})],gt.prototype,"size",2);k([xe("size")],gt.prototype,"handleSizeChange",1);k([B({type:Boolean,reflect:!0})],gt.prototype,"pill",2);k([B({attribute:"with-remove",type:Boolean})],gt.prototype,"withRemove",2);gt=k([we("wa-tag")],gt);var Ed=de`
  :host {
    --current-text-color: var(--wa-color-brand-on-loud);

    display: block;
    color: var(--wa-color-text-normal);
    -webkit-user-select: none;
    user-select: none;

    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    padding: 0.5em 1em 0.5em 0.25em;
    border-radius: var(--wa-border-radius-s);
    line-height: var(--wa-line-height-condensed);
    transition: var(--wa-transition-fast) background-color var(--wa-transition-easing);
    cursor: pointer;
  }

  :host(:focus) {
    outline: none;
  }

  @media (hover: hover) {
    :host(:not(:state(disabled), :state(current)):is(:state(hover), :hover)) {
      background-color: var(--wa-color-neutral-fill-normal);
      color: var(--wa-color-neutral-on-normal);
    }
  }

  :host(:state(current)),
  :host(:state(disabled):state(current)) {
    background-color: var(--wa-form-control-activated-color);
    color: var(--current-text-color);
    opacity: 1;
  }

  :host(:state(disabled)) {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .label {
    flex: 1 1 auto;
    display: inline-block;
  }

  .check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--wa-font-size-smaller);
    visibility: hidden;
    width: 2em;
  }

  :host(:state(selected)) .check {
    visibility: visible;
  }

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .start::slotted(*) {
    margin-inline-end: 0.5em;
  }

  .end::slotted(*) {
    margin-inline-start: 0.5em;
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`;function Tr(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(o=>Tr(o,--t)).join("");let a=e;if(a.nodeType===Node.TEXT_NODE)return a.textContent??"";if(a.nodeType===Node.ELEMENT_NODE){let r=a;if(r.hasAttribute("slot")||r.matches("style, script"))return"";if(r instanceof HTMLSlotElement){let o=r.assignedNodes({flatten:!0});if(o.length>0)return Tr(o,--t)}return t>-1?Tr(r,--t):r.textContent??""}return a.hasChildNodes()?Tr(a.childNodes,--t):""}var Ke=class extends ve{constructor(){super(...arguments),this.localize=new Te(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=Tr(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),ue):ie`
      ${e?ie`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:ie`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};Ke.css=Ed;k([ge(".label")],Ke.prototype,"defaultSlot",2);k([Pe()],Ke.prototype,"current",2);k([B({reflect:!0})],Ke.prototype,"value",2);k([B({type:Boolean})],Ke.prototype,"disabled",2);k([B({type:Boolean,attribute:!1})],Ke.prototype,"selected",2);k([B({type:Boolean,attribute:"selected"})],Ke.prototype,"defaultSelected",2);k([B()],Ke.prototype,"label",1);Ke=k([we("wa-option")],Ke);var Ad=de`
  :host {
    --spacing: var(--wa-space-m);
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);

    display: block;
  }

  details {
    display: block;
    overflow-anchor: none;
    border: var(--wa-panel-border-width) var(--wa-color-surface-border) var(--wa-panel-border-style);
    background-color: var(--wa-color-surface-default);
    border-radius: var(--wa-panel-border-radius);
    color: var(--wa-color-text-normal);

    /* Print styles */
    @media print {
      background: none;
      border: solid var(--wa-border-width-s) var(--wa-color-surface-border);

      summary {
        list-style: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) details {
    background-color: transparent;
    border-color: transparent;
    border-radius: 0;
  }

  :host([appearance='outlined']) details {
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='filled']) details {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) details {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-border-quiet);
  }

  :host([disabled]) details {
    opacity: 0.5;
    cursor: not-allowed;
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing);
    padding: var(--spacing); /* Add padding here */
    border-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));
    user-select: none;
    -webkit-user-select: none;
    cursor: pointer;

    &::marker,
    &::-webkit-details-marker {
      display: none;
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: calc(var(--wa-panel-border-width) + var(--wa-focus-ring-offset));
    }
  }

  :host([open]) summary {
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  /* 'Start' icon placement */
  :host([icon-placement='start']) summary {
    flex-direction: row-reverse;
    justify-content: start;
  }

  [part~='icon'] {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-text-quiet);
    transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
  }

  :host([open]) [part~='icon'] {
    rotate: 90deg;
  }

  :host([open]:dir(rtl)) [part~='icon'] {
    rotate: -90deg;
  }

  :host([open]) slot[name='expand-icon'],
  :host(:not([open])) slot[name='collapse-icon'] {
    display: none;
  }

  .body.animating {
    overflow: hidden;
  }

  .content {
    display: block;
    box-sizing: border-box; /* Ensure contents don't overflow */
    padding-block-start: var(--spacing);
    padding-inline: var(--spacing); /* Add horizontal padding */
    padding-block-end: var(--spacing); /* Add bottom padding */
  }
`;var Ce=class extends ve{constructor(){super(...arguments),this.localize=new Te(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let a of t)a.type==="attributes"&&a.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(r=>{if(!(r instanceof HTMLElement))return!1;let o=r.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(o)?!0:r instanceof Re?!("disabled"in r)||!r.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(a=>{a!==this&&a.open&&(a.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new wa;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let a=ci(getComputedStyle(this.body).getPropertyValue("--show-duration")),r=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await ui(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:a,easing:r}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Ta)}else{let t=new _a;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let a=ci(getComputedStyle(this.body).getPropertyValue("--hide-duration")),r=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await ui(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:a,easing:r}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Sa)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Ca(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Ca(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ie`
      <details part="base details">
        <summary
          part="header"
          role="button"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="content"
          aria-disabled=${this.disabled?"true":"false"}
          tabindex=${this.disabled?"-1":"0"}
          @click=${this.handleSummaryClick}
          @keydown=${this.handleSummaryKeyDown}
        >
          <slot name="summary" part="summary">${this.summary}</slot>

          <span part="icon">
            <slot name="expand-icon">
              <wa-icon library="system" variant="solid" name=${e?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
            <slot name="collapse-icon">
              <wa-icon library="system" variant="solid" name=${e?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
          </span>
        </summary>

        <div
          class=${De({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};Ce.css=Ad;k([ge("details")],Ce.prototype,"details",2);k([ge("summary")],Ce.prototype,"header",2);k([ge(".body")],Ce.prototype,"body",2);k([ge(".expand-icon-slot")],Ce.prototype,"expandIconSlot",2);k([Pe()],Ce.prototype,"isAnimating",2);k([B({type:Boolean,reflect:!0})],Ce.prototype,"open",2);k([B()],Ce.prototype,"summary",2);k([B({reflect:!0})],Ce.prototype,"name",2);k([B({type:Boolean,reflect:!0})],Ce.prototype,"disabled",2);k([B({reflect:!0})],Ce.prototype,"appearance",2);k([B({attribute:"icon-placement",reflect:!0})],Ce.prototype,"iconPlacement",2);k([xe("open",{waitUntilFirstUpdate:!0})],Ce.prototype,"handleOpenChange",1);Ce=k([we("wa-details")],Ce);var Ld={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Rd=([e,t,a])=>{let r=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(o=>{r.setAttribute(o,String(t[o]))}),a?.length&&a.forEach(o=>{let n=Rd(o);r.appendChild(n)}),r},fi=(e,t={})=>{let r={...Ld,...t};return Rd(["svg",r,e])};var hi=[["path",{d:"M5 12h14"}]];var pi=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var mi=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var gi=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var vi=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var $d=ut(Yt(),1);function ap(){let e=arguments[0];for(let t=1,a=arguments.length;t<a;t++)if(arguments[t])for(let r in arguments[t])e[r]=arguments[t][r];return e}var be=ap;typeof Object.assign=="function"&&(be=Object.assign);function Ue(e,t,a,r){let o=e._nodes.get(t),n=null;return o&&(r==="mixed"?n=o.out&&o.out[a]||o.undirected&&o.undirected[a]:r==="directed"?n=o.out&&o.out[a]:n=o.undirected&&o.undirected[a]),n}function Se(e){return typeof e=="object"&&e!==null}function Hd(e){let t;for(t in e)return!1;return!0}function Ge(e,t,a){Object.defineProperty(e,t,{enumerable:!1,configurable:!1,writable:!0,value:a})}function Ze(e,t,a){let r={enumerable:!0,configurable:!0};typeof a=="function"?r.get=a:(r.value=a,r.writable=!1),Object.defineProperty(e,t,r)}function Gd(e){return!(!Se(e)||e.attributes&&!Array.isArray(e.attributes))}function rp(){let e=Math.floor(Math.random()*256)&255;return()=>e++}function vt(){let e=arguments,t=null,a=-1;return{[Symbol.iterator](){return this},next(){let r=null;do{if(t===null){if(a++,a>=e.length)return{done:!0};t=e[a][Symbol.iterator]()}if(r=t.next(),r.done){t=null;continue}break}while(!0);return r}}}function La(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var Ar=class extends Error{constructor(t){super(),this.name="GraphError",this.message=t}},V=class e extends Ar{constructor(t){super(t),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},$=class e extends Ar{constructor(t){super(t),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}},Y=class e extends Ar{constructor(t){super(t),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,e.prototype.constructor)}};function qd(e,t){this.key=e,this.attributes=t,this.clear()}qd.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function Vd(e,t){this.key=e,this.attributes=t,this.clear()}Vd.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function jd(e,t){this.key=e,this.attributes=t,this.clear()}jd.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function Ra(e,t,a,r,o){this.key=t,this.attributes=o,this.undirected=e,this.source=a,this.target=r}Ra.prototype.attach=function(){let e="out",t="in";this.undirected&&(e=t="undirected");let a=this.source.key,r=this.target.key;this.source[e][r]=this,!(this.undirected&&a===r)&&(this.target[t][a]=this)};Ra.prototype.attachMulti=function(){let e="out",t="in",a=this.source.key,r=this.target.key;this.undirected&&(e=t="undirected");let o=this.source[e],n=o[r];if(typeof n>"u"){o[r]=this,this.undirected&&a===r||(this.target[t][a]=this);return}n.previous=this,this.next=n,o[r]=this,this.target[t][a]=this};Ra.prototype.detach=function(){let e=this.source.key,t=this.target.key,a="out",r="in";this.undirected&&(a=r="undirected"),delete this.source[a][t],delete this.target[r][e]};Ra.prototype.detachMulti=function(){let e=this.source.key,t=this.target.key,a="out",r="in";this.undirected&&(a=r="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[a][t],delete this.target[r][e]):(this.next.previous=void 0,this.source[a][t]=this.next,this.target[r][e]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var Xd=0,Yd=1,op=2,Kd=3;function xt(e,t,a,r,o,n,i){let s,l,d,u;if(r=""+r,a===Xd){if(s=e._nodes.get(r),!s)throw new $(`Graph.${t}: could not find the "${r}" node in the graph.`);d=o,u=n}else if(a===Kd){if(o=""+o,l=e._edges.get(o),!l)throw new $(`Graph.${t}: could not find the "${o}" edge in the graph.`);let c=l.source.key,h=l.target.key;if(r===c)s=l.target;else if(r===h)s=l.source;else throw new $(`Graph.${t}: the "${r}" node is not attached to the "${o}" edge (${c}, ${h}).`);d=n,u=i}else{if(l=e._edges.get(r),!l)throw new $(`Graph.${t}: could not find the "${r}" edge in the graph.`);a===Yd?s=l.source:s=l.target,d=o,u=n}return[s,d,u]}function np(e,t,a){e.prototype[t]=function(r,o,n){let[i,s]=xt(this,t,a,r,o,n);return i.attributes[s]}}function ip(e,t,a){e.prototype[t]=function(r,o){let[n]=xt(this,t,a,r,o);return n.attributes}}function sp(e,t,a){e.prototype[t]=function(r,o,n){let[i,s]=xt(this,t,a,r,o,n);return i.attributes.hasOwnProperty(s)}}function lp(e,t,a){e.prototype[t]=function(r,o,n,i){let[s,l,d]=xt(this,t,a,r,o,n,i);return s.attributes[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function dp(e,t,a){e.prototype[t]=function(r,o,n,i){let[s,l,d]=xt(this,t,a,r,o,n,i);if(typeof d!="function")throw new V(`Graph.${t}: updater should be a function.`);let u=s.attributes,c=d(u[l]);return u[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function up(e,t,a){e.prototype[t]=function(r,o,n){let[i,s]=xt(this,t,a,r,o,n);return delete i.attributes[s],this.emit("nodeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:s}),this}}function cp(e,t,a){e.prototype[t]=function(r,o,n){let[i,s]=xt(this,t,a,r,o,n);if(!Se(s))throw new V(`Graph.${t}: provided attributes are not a plain object.`);return i.attributes=s,this.emit("nodeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function fp(e,t,a){e.prototype[t]=function(r,o,n){let[i,s]=xt(this,t,a,r,o,n);if(!Se(s))throw new V(`Graph.${t}: provided attributes are not a plain object.`);return be(i.attributes,s),this.emit("nodeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:s}),this}}function hp(e,t,a){e.prototype[t]=function(r,o,n){let[i,s]=xt(this,t,a,r,o,n);if(typeof s!="function")throw new V(`Graph.${t}: provided updater is not a function.`);return i.attributes=s(i.attributes),this.emit("nodeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var pp=[{name:e=>`get${e}Attribute`,attacher:np},{name:e=>`get${e}Attributes`,attacher:ip},{name:e=>`has${e}Attribute`,attacher:sp},{name:e=>`set${e}Attribute`,attacher:lp},{name:e=>`update${e}Attribute`,attacher:dp},{name:e=>`remove${e}Attribute`,attacher:up},{name:e=>`replace${e}Attributes`,attacher:cp},{name:e=>`merge${e}Attributes`,attacher:fp},{name:e=>`update${e}Attributes`,attacher:hp}];function mp(e){pp.forEach(function({name:t,attacher:a}){a(e,t("Node"),Xd),a(e,t("Source"),Yd),a(e,t("Target"),op),a(e,t("Opposite"),Kd)})}function gp(e,t,a){e.prototype[t]=function(r,o){let n;if(this.type!=="mixed"&&a!=="mixed"&&a!==this.type)throw new Y(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+r,s=""+o;if(o=arguments[2],n=Ue(this,i,s,a),!n)throw new $(`Graph.${t}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(a!=="mixed")throw new Y(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,n=this._edges.get(r),!n)throw new $(`Graph.${t}: could not find the "${r}" edge in the graph.`)}return n.attributes[o]}}function vp(e,t,a){e.prototype[t]=function(r){let o;if(this.type!=="mixed"&&a!=="mixed"&&a!==this.type)throw new Y(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new Y(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let n=""+r,i=""+arguments[1];if(o=Ue(this,n,i,a),!o)throw new $(`Graph.${t}: could not find an edge for the given path ("${n}" - "${i}").`)}else{if(a!=="mixed")throw new Y(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,o=this._edges.get(r),!o)throw new $(`Graph.${t}: could not find the "${r}" edge in the graph.`)}return o.attributes}}function xp(e,t,a){e.prototype[t]=function(r,o){let n;if(this.type!=="mixed"&&a!=="mixed"&&a!==this.type)throw new Y(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+r,s=""+o;if(o=arguments[2],n=Ue(this,i,s,a),!n)throw new $(`Graph.${t}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(a!=="mixed")throw new Y(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,n=this._edges.get(r),!n)throw new $(`Graph.${t}: could not find the "${r}" edge in the graph.`)}return n.attributes.hasOwnProperty(o)}}function bp(e,t,a){e.prototype[t]=function(r,o,n){let i;if(this.type!=="mixed"&&a!=="mixed"&&a!==this.type)throw new Y(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new Y(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+r,l=""+o;if(o=arguments[2],n=arguments[3],i=Ue(this,s,l,a),!i)throw new $(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(a!=="mixed")throw new Y(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,i=this._edges.get(r),!i)throw new $(`Graph.${t}: could not find the "${r}" edge in the graph.`)}return i.attributes[o]=n,this.emit("edgeAttributesUpdated",{key:i.key,type:"set",attributes:i.attributes,name:o}),this}}function yp(e,t,a){e.prototype[t]=function(r,o,n){let i;if(this.type!=="mixed"&&a!=="mixed"&&a!==this.type)throw new Y(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new Y(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+r,l=""+o;if(o=arguments[2],n=arguments[3],i=Ue(this,s,l,a),!i)throw new $(`Graph.${t}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(a!=="mixed")throw new Y(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,i=this._edges.get(r),!i)throw new $(`Graph.${t}: could not find the "${r}" edge in the graph.`)}if(typeof n!="function")throw new V(`Graph.${t}: updater should be a function.`);return i.attributes[o]=n(i.attributes[o]),this.emit("edgeAttributesUpdated",{key:i.key,type:"set",attributes:i.attributes,name:o}),this}}function wp(e,t,a){e.prototype[t]=function(r,o){let n;if(this.type!=="mixed"&&a!=="mixed"&&a!==this.type)throw new Y(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+r,s=""+o;if(o=arguments[2],n=Ue(this,i,s,a),!n)throw new $(`Graph.${t}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(a!=="mixed")throw new Y(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,n=this._edges.get(r),!n)throw new $(`Graph.${t}: could not find the "${r}" edge in the graph.`)}return delete n.attributes[o],this.emit("edgeAttributesUpdated",{key:n.key,type:"remove",attributes:n.attributes,name:o}),this}}function _p(e,t,a){e.prototype[t]=function(r,o){let n;if(this.type!=="mixed"&&a!=="mixed"&&a!==this.type)throw new Y(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+r,s=""+o;if(o=arguments[2],n=Ue(this,i,s,a),!n)throw new $(`Graph.${t}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(a!=="mixed")throw new Y(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,n=this._edges.get(r),!n)throw new $(`Graph.${t}: could not find the "${r}" edge in the graph.`)}if(!Se(o))throw new V(`Graph.${t}: provided attributes are not a plain object.`);return n.attributes=o,this.emit("edgeAttributesUpdated",{key:n.key,type:"replace",attributes:n.attributes}),this}}function Sp(e,t,a){e.prototype[t]=function(r,o){let n;if(this.type!=="mixed"&&a!=="mixed"&&a!==this.type)throw new Y(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+r,s=""+o;if(o=arguments[2],n=Ue(this,i,s,a),!n)throw new $(`Graph.${t}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(a!=="mixed")throw new Y(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,n=this._edges.get(r),!n)throw new $(`Graph.${t}: could not find the "${r}" edge in the graph.`)}if(!Se(o))throw new V(`Graph.${t}: provided attributes are not a plain object.`);return be(n.attributes,o),this.emit("edgeAttributesUpdated",{key:n.key,type:"merge",attributes:n.attributes,data:o}),this}}function Tp(e,t,a){e.prototype[t]=function(r,o){let n;if(this.type!=="mixed"&&a!=="mixed"&&a!==this.type)throw new Y(`Graph.${t}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${t}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+r,s=""+o;if(o=arguments[2],n=Ue(this,i,s,a),!n)throw new $(`Graph.${t}: could not find an edge for the given path ("${i}" - "${s}").`)}else{if(a!=="mixed")throw new Y(`Graph.${t}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(r=""+r,n=this._edges.get(r),!n)throw new $(`Graph.${t}: could not find the "${r}" edge in the graph.`)}if(typeof o!="function")throw new V(`Graph.${t}: provided updater is not a function.`);return n.attributes=o(n.attributes),this.emit("edgeAttributesUpdated",{key:n.key,type:"update",attributes:n.attributes}),this}}var Cp=[{name:e=>`get${e}Attribute`,attacher:gp},{name:e=>`get${e}Attributes`,attacher:vp},{name:e=>`has${e}Attribute`,attacher:xp},{name:e=>`set${e}Attribute`,attacher:bp},{name:e=>`update${e}Attribute`,attacher:yp},{name:e=>`remove${e}Attribute`,attacher:wp},{name:e=>`replace${e}Attributes`,attacher:_p},{name:e=>`merge${e}Attributes`,attacher:Sp},{name:e=>`update${e}Attributes`,attacher:Tp}];function Ep(e){Cp.forEach(function({name:t,attacher:a}){a(e,t("Edge"),"mixed"),a(e,t("DirectedEdge"),"directed"),a(e,t("UndirectedEdge"),"undirected")})}var Ap=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function Lp(e,t,a,r){let o=!1;for(let n in t){if(n===r)continue;let i=t[n];if(o=a(i.key,i.attributes,i.source.key,i.target.key,i.source.attributes,i.target.attributes,i.undirected),e&&o)return i.key}}function Rp(e,t,a,r){let o,n,i,s=!1;for(let l in t)if(l!==r){o=t[l];do{if(n=o.source,i=o.target,s=a(o.key,o.attributes,n.key,i.key,n.attributes,i.attributes,o.undirected),e&&s)return o.key;o=o.next}while(o!==void 0)}}function bi(e,t){let a=Object.keys(e),r=a.length,o,n=0;return{[Symbol.iterator](){return this},next(){do if(o)o=o.next;else{if(n>=r)return{done:!0};let i=a[n++];if(i===t){o=void 0;continue}o=e[i]}while(!o);return{done:!1,value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected}}}}}function Dp(e,t,a,r){let o=t[a];if(!o)return;let n=o.source,i=o.target;if(r(o.key,o.attributes,n.key,i.key,n.attributes,i.attributes,o.undirected)&&e)return o.key}function kp(e,t,a,r){let o=t[a];if(!o)return;let n=!1;do{if(n=r(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),e&&n)return o.key;o=o.next}while(o!==void 0)}function yi(e,t){let a=e[t];if(a.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!a)return{done:!0};let o={edge:a.key,attributes:a.attributes,source:a.source.key,target:a.target.key,sourceAttributes:a.source.attributes,targetAttributes:a.target.attributes,undirected:a.undirected};return a=a.next,{done:!1,value:o}}};let r=!1;return{[Symbol.iterator](){return this},next(){return r===!0?{done:!0}:(r=!0,{done:!1,value:{edge:a.key,attributes:a.attributes,source:a.source.key,target:a.target.key,sourceAttributes:a.source.attributes,targetAttributes:a.target.attributes,undirected:a.undirected}})}}}function Pp(e,t){if(e.size===0)return[];if(t==="mixed"||t===e.type)return Array.from(e._edges.keys());let a=t==="undirected"?e.undirectedSize:e.directedSize,r=new Array(a),o=t==="undirected",n=e._edges.values(),i=0,s,l;for(;s=n.next(),s.done!==!0;)l=s.value,l.undirected===o&&(r[i++]=l.key);return r}function Zd(e,t,a,r){if(t.size===0)return;let o=a!=="mixed"&&a!==t.type,n=a==="undirected",i,s,l=!1,d=t._edges.values();for(;i=d.next(),i.done!==!0;){if(s=i.value,o&&s.undirected!==n)continue;let{key:u,attributes:c,source:h,target:f}=s;if(l=r(u,c,h.key,f.key,h.attributes,f.attributes,s.undirected),e&&l)return u}}function Fp(e,t){if(e.size===0)return La();let a=t!=="mixed"&&t!==e.type,r=t==="undirected",o=e._edges.values();return{[Symbol.iterator](){return this},next(){let n,i;for(;;){if(n=o.next(),n.done)return n;if(i=n.value,!(a&&i.undirected!==r))break}return{value:{edge:i.key,attributes:i.attributes,source:i.source.key,target:i.target.key,sourceAttributes:i.source.attributes,targetAttributes:i.target.attributes,undirected:i.undirected},done:!1}}}}function wi(e,t,a,r,o,n){let i=t?Rp:Lp,s;if(a!=="undirected"&&(r!=="out"&&(s=i(e,o.in,n),e&&s)||r!=="in"&&(s=i(e,o.out,n,r?void 0:o.key),e&&s))||a!=="directed"&&(s=i(e,o.undirected,n),e&&s))return s}function zp(e,t,a,r){let o=[];return wi(!1,e,t,a,r,function(n){o.push(n)}),o}function Ip(e,t,a){let r=La();return e!=="undirected"&&(t!=="out"&&typeof a.in<"u"&&(r=vt(r,bi(a.in))),t!=="in"&&typeof a.out<"u"&&(r=vt(r,bi(a.out,t?void 0:a.key)))),e!=="directed"&&typeof a.undirected<"u"&&(r=vt(r,bi(a.undirected))),r}function _i(e,t,a,r,o,n,i){let s=a?kp:Dp,l;if(t!=="undirected"&&(typeof o.in<"u"&&r!=="out"&&(l=s(e,o.in,n,i),e&&l)||typeof o.out<"u"&&r!=="in"&&(r||o.key!==n)&&(l=s(e,o.out,n,i),e&&l))||t!=="directed"&&typeof o.undirected<"u"&&(l=s(e,o.undirected,n,i),e&&l))return l}function Mp(e,t,a,r,o){let n=[];return _i(!1,e,t,a,r,o,function(i){n.push(i)}),n}function Np(e,t,a,r){let o=La();return e!=="undirected"&&(typeof a.in<"u"&&t!=="out"&&r in a.in&&(o=vt(o,yi(a.in,r))),typeof a.out<"u"&&t!=="in"&&r in a.out&&(t||a.key!==r)&&(o=vt(o,yi(a.out,r)))),e!=="directed"&&typeof a.undirected<"u"&&r in a.undirected&&(o=vt(o,yi(a.undirected,r))),o}function Op(e,t){let{name:a,type:r,direction:o}=t;e.prototype[a]=function(n,i){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return[];if(!arguments.length)return Pp(this,r);if(arguments.length===1){n=""+n;let s=this._nodes.get(n);if(typeof s>"u")throw new $(`Graph.${a}: could not find the "${n}" node in the graph.`);return zp(this.multi,r==="mixed"?this.type:r,o,s)}if(arguments.length===2){n=""+n,i=""+i;let s=this._nodes.get(n);if(!s)throw new $(`Graph.${a}:  could not find the "${n}" source node in the graph.`);if(!this._nodes.has(i))throw new $(`Graph.${a}:  could not find the "${i}" target node in the graph.`);return Mp(r,this.multi,o,s,i)}throw new V(`Graph.${a}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Bp(e,t){let{name:a,type:r,direction:o}=t,n="forEach"+a[0].toUpperCase()+a.slice(1,-1);e.prototype[n]=function(d,u,c){if(!(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)){if(arguments.length===1)return c=d,Zd(!1,this,r,c);if(arguments.length===2){d=""+d,c=u;let h=this._nodes.get(d);if(typeof h>"u")throw new $(`Graph.${n}: could not find the "${d}" node in the graph.`);return wi(!1,this.multi,r==="mixed"?this.type:r,o,h,c)}if(arguments.length===3){d=""+d,u=""+u;let h=this._nodes.get(d);if(!h)throw new $(`Graph.${n}:  could not find the "${d}" source node in the graph.`);if(!this._nodes.has(u))throw new $(`Graph.${n}:  could not find the "${u}" target node in the graph.`);return _i(!1,r,this.multi,o,h,u,c)}throw new V(`Graph.${n}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let i="map"+a[0].toUpperCase()+a.slice(1);e.prototype[i]=function(){let d=Array.prototype.slice.call(arguments),u=d.pop(),c;if(d.length===0){let h=0;r!=="directed"&&(h+=this.undirectedSize),r!=="undirected"&&(h+=this.directedSize),c=new Array(h);let f=0;d.push((p,v,g,m,x,b,w)=>{c[f++]=u(p,v,g,m,x,b,w)})}else c=[],d.push((h,f,p,v,g,m,x)=>{c.push(u(h,f,p,v,g,m,x))});return this[n].apply(this,d),c};let s="filter"+a[0].toUpperCase()+a.slice(1);e.prototype[s]=function(){let d=Array.prototype.slice.call(arguments),u=d.pop(),c=[];return d.push((h,f,p,v,g,m,x)=>{u(h,f,p,v,g,m,x)&&c.push(h)}),this[n].apply(this,d),c};let l="reduce"+a[0].toUpperCase()+a.slice(1);e.prototype[l]=function(){let d=Array.prototype.slice.call(arguments);if(d.length<2||d.length>4)throw new V(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${d.length}).`);if(typeof d[d.length-1]=="function"&&typeof d[d.length-2]!="function")throw new V(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u,c;d.length===2?(u=d[0],c=d[1],d=[]):d.length===3?(u=d[1],c=d[2],d=[d[0]]):d.length===4&&(u=d[2],c=d[3],d=[d[0],d[1]]);let h=c;return d.push((f,p,v,g,m,x,b)=>{h=u(h,f,p,v,g,m,x,b)}),this[n].apply(this,d),h}}function Gp(e,t){let{name:a,type:r,direction:o}=t,n="find"+a[0].toUpperCase()+a.slice(1,-1);e.prototype[n]=function(l,d,u){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return!1;if(arguments.length===1)return u=l,Zd(!0,this,r,u);if(arguments.length===2){l=""+l,u=d;let c=this._nodes.get(l);if(typeof c>"u")throw new $(`Graph.${n}: could not find the "${l}" node in the graph.`);return wi(!0,this.multi,r==="mixed"?this.type:r,o,c,u)}if(arguments.length===3){l=""+l,d=""+d;let c=this._nodes.get(l);if(!c)throw new $(`Graph.${n}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(d))throw new $(`Graph.${n}:  could not find the "${d}" target node in the graph.`);return _i(!0,r,this.multi,o,c,d,u)}throw new V(`Graph.${n}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let i="some"+a[0].toUpperCase()+a.slice(1,-1);e.prototype[i]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();return l.push((c,h,f,p,v,g,m)=>d(c,h,f,p,v,g,m)),!!this[n].apply(this,l)};let s="every"+a[0].toUpperCase()+a.slice(1,-1);e.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();return l.push((c,h,f,p,v,g,m)=>!d(c,h,f,p,v,g,m)),!this[n].apply(this,l)}}function Up(e,t){let{name:a,type:r,direction:o}=t,n=a.slice(0,-1)+"Entries";e.prototype[n]=function(i,s){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return La();if(!arguments.length)return Fp(this,r);if(arguments.length===1){i=""+i;let l=this._nodes.get(i);if(!l)throw new $(`Graph.${n}: could not find the "${i}" node in the graph.`);return Ip(r,o,l)}if(arguments.length===2){i=""+i,s=""+s;let l=this._nodes.get(i);if(!l)throw new $(`Graph.${n}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(s))throw new $(`Graph.${n}:  could not find the "${s}" target node in the graph.`);return Np(r,o,l,s)}throw new V(`Graph.${n}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Wp(e){Ap.forEach(t=>{Op(e,t),Bp(e,t),Gp(e,t),Up(e,t)})}var $p=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function Fo(){this.A=null,this.B=null}Fo.prototype.wrap=function(e){this.A===null?this.A=e:this.B===null&&(this.B=e)};Fo.prototype.has=function(e){return this.A!==null&&e in this.A||this.B!==null&&e in this.B};function Cr(e,t,a,r,o){for(let n in r){let i=r[n],s=i.source,l=i.target,d=s===a?l:s;if(t&&t.has(d.key))continue;let u=o(d.key,d.attributes);if(e&&u)return d.key}}function Si(e,t,a,r,o){if(t!=="mixed"){if(t==="undirected")return Cr(e,null,r,r.undirected,o);if(typeof a=="string")return Cr(e,null,r,r[a],o)}let n=new Fo,i;if(t!=="undirected"){if(a!=="out"){if(i=Cr(e,null,r,r.in,o),e&&i)return i;n.wrap(r.in)}if(a!=="in"){if(i=Cr(e,n,r,r.out,o),e&&i)return i;n.wrap(r.out)}}if(t!=="directed"&&(i=Cr(e,n,r,r.undirected,o),e&&i))return i}function Hp(e,t,a){if(e!=="mixed"){if(e==="undirected")return Object.keys(a.undirected);if(typeof t=="string")return Object.keys(a[t])}let r=[];return Si(!1,e,t,a,function(o){r.push(o)}),r}function Er(e,t,a){let r=Object.keys(a),o=r.length,n=0;return{[Symbol.iterator](){return this},next(){let i=null;do{if(n>=o)return e&&e.wrap(a),{done:!0};let s=a[r[n++]],l=s.source,d=s.target;if(i=l===t?d:l,e&&e.has(i.key)){i=null;continue}}while(i===null);return{done:!1,value:{neighbor:i.key,attributes:i.attributes}}}}}function qp(e,t,a){if(e!=="mixed"){if(e==="undirected")return Er(null,a,a.undirected);if(typeof t=="string")return Er(null,a,a[t])}let r=La(),o=new Fo;return e!=="undirected"&&(t!=="out"&&(r=vt(r,Er(o,a,a.in))),t!=="in"&&(r=vt(r,Er(o,a,a.out)))),e!=="directed"&&(r=vt(r,Er(o,a,a.undirected))),r}function Vp(e,t){let{name:a,type:r,direction:o}=t;e.prototype[a]=function(n){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return[];n=""+n;let i=this._nodes.get(n);if(typeof i>"u")throw new $(`Graph.${a}: could not find the "${n}" node in the graph.`);return Hp(r==="mixed"?this.type:r,o,i)}}function jp(e,t){let{name:a,type:r,direction:o}=t,n="forEach"+a[0].toUpperCase()+a.slice(1,-1);e.prototype[n]=function(d,u){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return;d=""+d;let c=this._nodes.get(d);if(typeof c>"u")throw new $(`Graph.${n}: could not find the "${d}" node in the graph.`);Si(!1,r==="mixed"?this.type:r,o,c,u)};let i="map"+a[0].toUpperCase()+a.slice(1);e.prototype[i]=function(d,u){let c=[];return this[n](d,(h,f)=>{c.push(u(h,f))}),c};let s="filter"+a[0].toUpperCase()+a.slice(1);e.prototype[s]=function(d,u){let c=[];return this[n](d,(h,f)=>{u(h,f)&&c.push(h)}),c};let l="reduce"+a[0].toUpperCase()+a.slice(1);e.prototype[l]=function(d,u,c){if(arguments.length<3)throw new V(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let h=c;return this[n](d,(f,p)=>{h=u(h,f,p)}),h}}function Xp(e,t){let{name:a,type:r,direction:o}=t,n=a[0].toUpperCase()+a.slice(1,-1),i="find"+n;e.prototype[i]=function(d,u){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return;d=""+d;let c=this._nodes.get(d);if(typeof c>"u")throw new $(`Graph.${i}: could not find the "${d}" node in the graph.`);return Si(!0,r==="mixed"?this.type:r,o,c,u)};let s="some"+n;e.prototype[s]=function(d,u){return!!this[i](d,u)};let l="every"+n;e.prototype[l]=function(d,u){return!this[i](d,(h,f)=>!u(h,f))}}function Yp(e,t){let{name:a,type:r,direction:o}=t,n=a.slice(0,-1)+"Entries";e.prototype[n]=function(i){if(r!=="mixed"&&this.type!=="mixed"&&r!==this.type)return La();i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new $(`Graph.${n}: could not find the "${i}" node in the graph.`);return qp(r==="mixed"?this.type:r,o,s)}}function Kp(e){$p.forEach(t=>{Vp(e,t),jp(e,t),Xp(e,t),Yp(e,t)})}function Ao(e,t,a,r,o){let n=r._nodes.values(),i=r.type,s,l,d,u,c,h,f;for(;s=n.next(),s.done!==!0;){let p=!1;if(l=s.value,i!=="undirected"){u=l.out;for(d in u){c=u[d];do{if(h=c.target,p=!0,f=o(l.key,h.key,l.attributes,h.attributes,c.key,c.attributes,c.undirected),e&&f)return c;c=c.next}while(c)}}if(i!=="directed"){u=l.undirected;for(d in u)if(!(t&&l.key>d)){c=u[d];do{if(h=c.target,h.key!==d&&(h=c.source),p=!0,f=o(l.key,h.key,l.attributes,h.attributes,c.key,c.attributes,c.undirected),e&&f)return c;c=c.next}while(c)}}if(a&&!p&&(f=o(l.key,null,l.attributes,null,null,null,null),e&&f))return null}}function Zp(e,t){let a={key:e};return Hd(t.attributes)||(a.attributes=be({},t.attributes)),a}function Qp(e,t,a){let r={key:t,source:a.source.key,target:a.target.key};return Hd(a.attributes)||(r.attributes=be({},a.attributes)),e==="mixed"&&a.undirected&&(r.undirected=!0),r}function Jp(e){if(!Se(e))throw new V('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in e))throw new V("Graph.import: serialized node is missing its key.");if("attributes"in e&&(!Se(e.attributes)||e.attributes===null))throw new V("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function em(e){if(!Se(e))throw new V('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in e))throw new V("Graph.import: serialized edge is missing its source.");if(!("target"in e))throw new V("Graph.import: serialized edge is missing its target.");if("attributes"in e&&(!Se(e.attributes)||e.attributes===null))throw new V("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in e&&typeof e.undirected!="boolean")throw new V("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var tm=rp(),am=new Set(["directed","undirected","mixed"]),Ud=new Set(["domain","_events","_eventsCount","_maxListeners"]),rm=[{name:e=>`${e}Edge`,generateKey:!0},{name:e=>`${e}DirectedEdge`,generateKey:!0,type:"directed"},{name:e=>`${e}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:e=>`${e}EdgeWithKey`},{name:e=>`${e}DirectedEdgeWithKey`,type:"directed"},{name:e=>`${e}UndirectedEdgeWithKey`,type:"undirected"}],om={allowSelfLoops:!0,multi:!1,type:"mixed"};function nm(e,t,a){if(a&&!Se(a))throw new V(`Graph.addNode: invalid attributes. Expecting an object but got "${a}"`);if(t=""+t,a=a||{},e._nodes.has(t))throw new Y(`Graph.addNode: the "${t}" node already exist in the graph.`);let r=new e.NodeDataClass(t,a);return e._nodes.set(t,r),e.emit("nodeAdded",{key:t,attributes:a}),r}function Wd(e,t,a){let r=new e.NodeDataClass(t,a);return e._nodes.set(t,r),e.emit("nodeAdded",{key:t,attributes:a}),r}function Qd(e,t,a,r,o,n,i,s){if(!r&&e.type==="undirected")throw new Y(`Graph.${t}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(r&&e.type==="directed")throw new Y(`Graph.${t}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Se(s))throw new V(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`);if(n=""+n,i=""+i,s=s||{},!e.allowSelfLoops&&n===i)throw new Y(`Graph.${t}: source & target are the same ("${n}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=e._nodes.get(n),d=e._nodes.get(i);if(!l)throw new $(`Graph.${t}: source node "${n}" not found.`);if(!d)throw new $(`Graph.${t}: target node "${i}" not found.`);let u={key:null,undirected:r,source:n,target:i,attributes:s};if(a)o=e._edgeKeyGenerator();else if(o=""+o,e._edges.has(o))throw new Y(`Graph.${t}: the "${o}" edge already exists in the graph.`);if(!e.multi&&(r?typeof l.undirected[i]<"u":typeof l.out[i]<"u"))throw new Y(`Graph.${t}: an edge linking "${n}" to "${i}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let c=new Ra(r,o,l,d,s);e._edges.set(o,c);let h=n===i;return r?(l.undirectedDegree++,d.undirectedDegree++,h&&(l.undirectedLoops++,e._undirectedSelfLoopCount++)):(l.outDegree++,d.inDegree++,h&&(l.directedLoops++,e._directedSelfLoopCount++)),e.multi?c.attachMulti():c.attach(),r?e._undirectedSize++:e._directedSize++,u.key=o,e.emit("edgeAdded",u),o}function im(e,t,a,r,o,n,i,s,l){if(!r&&e.type==="undirected")throw new Y(`Graph.${t}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(r&&e.type==="directed")throw new Y(`Graph.${t}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new V(`Graph.${t}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Se(s))throw new V(`Graph.${t}: invalid attributes. Expecting an object but got "${s}"`)}n=""+n,i=""+i;let d;if(l&&(d=s,s=void 0),!e.allowSelfLoops&&n===i)throw new Y(`Graph.${t}: source & target are the same ("${n}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let u=e._nodes.get(n),c=e._nodes.get(i),h,f;if(!a&&(h=e._edges.get(o),h)){if((h.source.key!==n||h.target.key!==i)&&(!r||h.source.key!==i||h.target.key!==n))throw new Y(`Graph.${t}: inconsistency detected when attempting to merge the "${o}" edge with "${n}" source & "${i}" target vs. ("${h.source.key}", "${h.target.key}").`);f=h}if(!f&&!e.multi&&u&&(f=r?u.undirected[i]:u.out[i]),f){let x=[f.key,!1,!1,!1];if(l?!d:!s)return x;if(l){let b=f.attributes;f.attributes=d(b),e.emit("edgeAttributesUpdated",{type:"replace",key:f.key,attributes:f.attributes})}else be(f.attributes,s),e.emit("edgeAttributesUpdated",{type:"merge",key:f.key,attributes:f.attributes,data:s});return x}s=s||{},l&&d&&(s=d(s));let p={key:null,undirected:r,source:n,target:i,attributes:s};if(a)o=e._edgeKeyGenerator();else if(o=""+o,e._edges.has(o))throw new Y(`Graph.${t}: the "${o}" edge already exists in the graph.`);let v=!1,g=!1;u||(u=Wd(e,n,{}),v=!0,n===i&&(c=u,g=!0)),c||(c=Wd(e,i,{}),g=!0),h=new Ra(r,o,u,c,s),e._edges.set(o,h);let m=n===i;return r?(u.undirectedDegree++,c.undirectedDegree++,m&&(u.undirectedLoops++,e._undirectedSelfLoopCount++)):(u.outDegree++,c.inDegree++,m&&(u.directedLoops++,e._directedSelfLoopCount++)),e.multi?h.attachMulti():h.attach(),r?e._undirectedSize++:e._directedSize++,p.key=o,e.emit("edgeAdded",p),[o,!0,v,g]}function Aa(e,t){e._edges.delete(t.key);let{source:a,target:r,attributes:o}=t,n=t.undirected,i=a===r;n?(a.undirectedDegree--,r.undirectedDegree--,i&&(a.undirectedLoops--,e._undirectedSelfLoopCount--)):(a.outDegree--,r.inDegree--,i&&(a.directedLoops--,e._directedSelfLoopCount--)),e.multi?t.detachMulti():t.detach(),n?e._undirectedSize--:e._directedSize--,e.emit("edgeDropped",{key:t.key,attributes:o,source:a.key,target:r.key,undirected:n})}var le=class e extends $d.EventEmitter{constructor(t){if(super(),t=be({},om,t),typeof t.multi!="boolean")throw new V(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${t.multi}".`);if(!am.has(t.type))throw new V(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${t.type}".`);if(typeof t.allowSelfLoops!="boolean")throw new V(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${t.allowSelfLoops}".`);let a=t.type==="mixed"?qd:t.type==="directed"?Vd:jd;Ge(this,"NodeDataClass",a);let r="geid_"+tm()+"_",o=0,n=()=>{let i;do i=r+o++;while(this._edges.has(i));return i};Ge(this,"_attributes",{}),Ge(this,"_nodes",new Map),Ge(this,"_edges",new Map),Ge(this,"_directedSize",0),Ge(this,"_undirectedSize",0),Ge(this,"_directedSelfLoopCount",0),Ge(this,"_undirectedSelfLoopCount",0),Ge(this,"_edgeKeyGenerator",n),Ge(this,"_options",t),Ud.forEach(i=>Ge(this,i,this[i])),Ze(this,"order",()=>this._nodes.size),Ze(this,"size",()=>this._edges.size),Ze(this,"directedSize",()=>this._directedSize),Ze(this,"undirectedSize",()=>this._undirectedSize),Ze(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),Ze(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),Ze(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),Ze(this,"multi",this._options.multi),Ze(this,"type",this._options.type),Ze(this,"allowSelfLoops",this._options.allowSelfLoops),Ze(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(t){return this._nodes.has(""+t)}hasDirectedEdge(t,a){if(this.type==="undirected")return!1;if(arguments.length===1){let r=""+t,o=this._edges.get(r);return!!o&&!o.undirected}else if(arguments.length===2){t=""+t,a=""+a;let r=this._nodes.get(t);return r?r.out.hasOwnProperty(a):!1}throw new V(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(t,a){if(this.type==="directed")return!1;if(arguments.length===1){let r=""+t,o=this._edges.get(r);return!!o&&o.undirected}else if(arguments.length===2){t=""+t,a=""+a;let r=this._nodes.get(t);return r?r.undirected.hasOwnProperty(a):!1}throw new V(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(t,a){if(arguments.length===1){let r=""+t;return this._edges.has(r)}else if(arguments.length===2){t=""+t,a=""+a;let r=this._nodes.get(t);return r?typeof r.out<"u"&&r.out.hasOwnProperty(a)||typeof r.undirected<"u"&&r.undirected.hasOwnProperty(a):!1}throw new V(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(t,a){if(this.type==="undirected")return;if(t=""+t,a=""+a,this.multi)throw new Y("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let r=this._nodes.get(t);if(!r)throw new $(`Graph.directedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(a))throw new $(`Graph.directedEdge: could not find the "${a}" target node in the graph.`);let o=r.out&&r.out[a]||void 0;if(o)return o.key}undirectedEdge(t,a){if(this.type==="directed")return;if(t=""+t,a=""+a,this.multi)throw new Y("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let r=this._nodes.get(t);if(!r)throw new $(`Graph.undirectedEdge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(a))throw new $(`Graph.undirectedEdge: could not find the "${a}" target node in the graph.`);let o=r.undirected&&r.undirected[a]||void 0;if(o)return o.key}edge(t,a){if(this.multi)throw new Y("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");t=""+t,a=""+a;let r=this._nodes.get(t);if(!r)throw new $(`Graph.edge: could not find the "${t}" source node in the graph.`);if(!this._nodes.has(a))throw new $(`Graph.edge: could not find the "${a}" target node in the graph.`);let o=r.out&&r.out[a]||r.undirected&&r.undirected[a]||void 0;if(o)return o.key}areDirectedNeighbors(t,a){t=""+t,a=""+a;let r=this._nodes.get(t);if(!r)throw new $(`Graph.areDirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:a in r.in||a in r.out}areOutNeighbors(t,a){t=""+t,a=""+a;let r=this._nodes.get(t);if(!r)throw new $(`Graph.areOutNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:a in r.out}areInNeighbors(t,a){t=""+t,a=""+a;let r=this._nodes.get(t);if(!r)throw new $(`Graph.areInNeighbors: could not find the "${t}" node in the graph.`);return this.type==="undirected"?!1:a in r.in}areUndirectedNeighbors(t,a){t=""+t,a=""+a;let r=this._nodes.get(t);if(!r)throw new $(`Graph.areUndirectedNeighbors: could not find the "${t}" node in the graph.`);return this.type==="directed"?!1:a in r.undirected}areNeighbors(t,a){t=""+t,a=""+a;let r=this._nodes.get(t);if(!r)throw new $(`Graph.areNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&(a in r.in||a in r.out)||this.type!=="directed"&&a in r.undirected}areInboundNeighbors(t,a){t=""+t,a=""+a;let r=this._nodes.get(t);if(!r)throw new $(`Graph.areInboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&a in r.in||this.type!=="directed"&&a in r.undirected}areOutboundNeighbors(t,a){t=""+t,a=""+a;let r=this._nodes.get(t);if(!r)throw new $(`Graph.areOutboundNeighbors: could not find the "${t}" node in the graph.`);return this.type!=="undirected"&&a in r.out||this.type!=="directed"&&a in r.undirected}inDegree(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.inDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:a.inDegree}outDegree(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.outDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:a.outDegree}directedDegree(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.directedDegree: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:a.inDegree+a.outDegree}undirectedDegree(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.undirectedDegree: could not find the "${t}" node in the graph.`);return this.type==="directed"?0:a.undirectedDegree}inboundDegree(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.inboundDegree: could not find the "${t}" node in the graph.`);let r=0;return this.type!=="directed"&&(r+=a.undirectedDegree),this.type!=="undirected"&&(r+=a.inDegree),r}outboundDegree(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.outboundDegree: could not find the "${t}" node in the graph.`);let r=0;return this.type!=="directed"&&(r+=a.undirectedDegree),this.type!=="undirected"&&(r+=a.outDegree),r}degree(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.degree: could not find the "${t}" node in the graph.`);let r=0;return this.type!=="directed"&&(r+=a.undirectedDegree),this.type!=="undirected"&&(r+=a.inDegree+a.outDegree),r}inDegreeWithoutSelfLoops(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.inDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:a.inDegree-a.directedLoops}outDegreeWithoutSelfLoops(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.outDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:a.outDegree-a.directedLoops}directedDegreeWithoutSelfLoops(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.directedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="undirected"?0:a.inDegree+a.outDegree-a.directedLoops*2}undirectedDegreeWithoutSelfLoops(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);return this.type==="directed"?0:a.undirectedDegree-a.undirectedLoops*2}inboundDegreeWithoutSelfLoops(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let r=0,o=0;return this.type!=="directed"&&(r+=a.undirectedDegree,o+=a.undirectedLoops*2),this.type!=="undirected"&&(r+=a.inDegree,o+=a.directedLoops),r-o}outboundDegreeWithoutSelfLoops(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let r=0,o=0;return this.type!=="directed"&&(r+=a.undirectedDegree,o+=a.undirectedLoops*2),this.type!=="undirected"&&(r+=a.outDegree,o+=a.directedLoops),r-o}degreeWithoutSelfLoops(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.degreeWithoutSelfLoops: could not find the "${t}" node in the graph.`);let r=0,o=0;return this.type!=="directed"&&(r+=a.undirectedDegree,o+=a.undirectedLoops*2),this.type!=="undirected"&&(r+=a.inDegree+a.outDegree,o+=a.directedLoops*2),r-o}source(t){t=""+t;let a=this._edges.get(t);if(!a)throw new $(`Graph.source: could not find the "${t}" edge in the graph.`);return a.source.key}target(t){t=""+t;let a=this._edges.get(t);if(!a)throw new $(`Graph.target: could not find the "${t}" edge in the graph.`);return a.target.key}extremities(t){t=""+t;let a=this._edges.get(t);if(!a)throw new $(`Graph.extremities: could not find the "${t}" edge in the graph.`);return[a.source.key,a.target.key]}opposite(t,a){t=""+t,a=""+a;let r=this._edges.get(a);if(!r)throw new $(`Graph.opposite: could not find the "${a}" edge in the graph.`);let o=r.source.key,n=r.target.key;if(t===o)return n;if(t===n)return o;throw new $(`Graph.opposite: the "${t}" node is not attached to the "${a}" edge (${o}, ${n}).`)}hasExtremity(t,a){t=""+t,a=""+a;let r=this._edges.get(t);if(!r)throw new $(`Graph.hasExtremity: could not find the "${t}" edge in the graph.`);return r.source.key===a||r.target.key===a}isUndirected(t){t=""+t;let a=this._edges.get(t);if(!a)throw new $(`Graph.isUndirected: could not find the "${t}" edge in the graph.`);return a.undirected}isDirected(t){t=""+t;let a=this._edges.get(t);if(!a)throw new $(`Graph.isDirected: could not find the "${t}" edge in the graph.`);return!a.undirected}isSelfLoop(t){t=""+t;let a=this._edges.get(t);if(!a)throw new $(`Graph.isSelfLoop: could not find the "${t}" edge in the graph.`);return a.source===a.target}addNode(t,a){return nm(this,t,a).key}mergeNode(t,a){if(a&&!Se(a))throw new V(`Graph.mergeNode: invalid attributes. Expecting an object but got "${a}"`);t=""+t,a=a||{};let r=this._nodes.get(t);return r?(a&&(be(r.attributes,a),this.emit("nodeAttributesUpdated",{type:"merge",key:t,attributes:r.attributes,data:a})),[t,!1]):(r=new this.NodeDataClass(t,a),this._nodes.set(t,r),this.emit("nodeAdded",{key:t,attributes:a}),[t,!0])}updateNode(t,a){if(a&&typeof a!="function")throw new V(`Graph.updateNode: invalid updater function. Expecting a function but got "${a}"`);t=""+t;let r=this._nodes.get(t);if(r){if(a){let n=r.attributes;r.attributes=a(n),this.emit("nodeAttributesUpdated",{type:"replace",key:t,attributes:r.attributes})}return[t,!1]}let o=a?a({}):{};return r=new this.NodeDataClass(t,o),this._nodes.set(t,r),this.emit("nodeAdded",{key:t,attributes:o}),[t,!0]}dropNode(t){t=""+t;let a=this._nodes.get(t);if(!a)throw new $(`Graph.dropNode: could not find the "${t}" node in the graph.`);let r;if(this.type!=="undirected"){for(let o in a.out){r=a.out[o];do Aa(this,r),r=r.next;while(r)}for(let o in a.in){r=a.in[o];do Aa(this,r),r=r.next;while(r)}}if(this.type!=="directed")for(let o in a.undirected){r=a.undirected[o];do Aa(this,r),r=r.next;while(r)}this._nodes.delete(t),this.emit("nodeDropped",{key:t,attributes:a.attributes})}dropEdge(t){let a;if(arguments.length>1){let r=""+arguments[0],o=""+arguments[1];if(a=Ue(this,r,o,this.type),!a)throw new $(`Graph.dropEdge: could not find the "${r}" -> "${o}" edge in the graph.`)}else if(t=""+t,a=this._edges.get(t),!a)throw new $(`Graph.dropEdge: could not find the "${t}" edge in the graph.`);return Aa(this,a),this}dropDirectedEdge(t,a){if(arguments.length<2)throw new Y("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new Y("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");t=""+t,a=""+a;let r=Ue(this,t,a,"directed");if(!r)throw new $(`Graph.dropDirectedEdge: could not find a "${t}" -> "${a}" edge in the graph.`);return Aa(this,r),this}dropUndirectedEdge(t,a){if(arguments.length<2)throw new Y("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new Y("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let r=Ue(this,t,a,"undirected");if(!r)throw new $(`Graph.dropUndirectedEdge: could not find a "${t}" -> "${a}" edge in the graph.`);return Aa(this,r),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let t=this._nodes.values(),a;for(;a=t.next(),a.done!==!0;)a.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(t){return this._attributes[t]}getAttributes(){return this._attributes}hasAttribute(t){return this._attributes.hasOwnProperty(t)}setAttribute(t,a){return this._attributes[t]=a,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}updateAttribute(t,a){if(typeof a!="function")throw new V("Graph.updateAttribute: updater should be a function.");let r=this._attributes[t];return this._attributes[t]=a(r),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:t}),this}removeAttribute(t){return delete this._attributes[t],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:t}),this}replaceAttributes(t){if(!Se(t))throw new V("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=t,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(t){if(!Se(t))throw new V("Graph.mergeAttributes: provided attributes are not a plain object.");return be(this._attributes,t),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:t}),this}updateAttributes(t){if(typeof t!="function")throw new V("Graph.updateAttributes: provided updater is not a function.");return this._attributes=t(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(t,a){if(typeof t!="function")throw new V("Graph.updateEachNodeAttributes: expecting an updater function.");if(a&&!Gd(a))throw new V("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let r=this._nodes.values(),o,n;for(;o=r.next(),o.done!==!0;)n=o.value,n.attributes=t(n.key,n.attributes);this.emit("eachNodeAttributesUpdated",{hints:a||null})}updateEachEdgeAttributes(t,a){if(typeof t!="function")throw new V("Graph.updateEachEdgeAttributes: expecting an updater function.");if(a&&!Gd(a))throw new V("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let r=this._edges.values(),o,n,i,s;for(;o=r.next(),o.done!==!0;)n=o.value,i=n.source,s=n.target,n.attributes=t(n.key,n.attributes,i.key,s.key,i.attributes,s.attributes,n.undirected);this.emit("eachEdgeAttributesUpdated",{hints:a||null})}forEachAdjacencyEntry(t){if(typeof t!="function")throw new V("Graph.forEachAdjacencyEntry: expecting a callback.");Ao(!1,!1,!1,this,t)}forEachAdjacencyEntryWithOrphans(t){if(typeof t!="function")throw new V("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");Ao(!1,!1,!0,this,t)}forEachAssymetricAdjacencyEntry(t){if(typeof t!="function")throw new V("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");Ao(!1,!0,!1,this,t)}forEachAssymetricAdjacencyEntryWithOrphans(t){if(typeof t!="function")throw new V("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");Ao(!1,!0,!0,this,t)}nodes(){return Array.from(this._nodes.keys())}forEachNode(t){if(typeof t!="function")throw new V("Graph.forEachNode: expecting a callback.");let a=this._nodes.values(),r,o;for(;r=a.next(),r.done!==!0;)o=r.value,t(o.key,o.attributes)}findNode(t){if(typeof t!="function")throw new V("Graph.findNode: expecting a callback.");let a=this._nodes.values(),r,o;for(;r=a.next(),r.done!==!0;)if(o=r.value,t(o.key,o.attributes))return o.key}mapNodes(t){if(typeof t!="function")throw new V("Graph.mapNode: expecting a callback.");let a=this._nodes.values(),r,o,n=new Array(this.order),i=0;for(;r=a.next(),r.done!==!0;)o=r.value,n[i++]=t(o.key,o.attributes);return n}someNode(t){if(typeof t!="function")throw new V("Graph.someNode: expecting a callback.");let a=this._nodes.values(),r,o;for(;r=a.next(),r.done!==!0;)if(o=r.value,t(o.key,o.attributes))return!0;return!1}everyNode(t){if(typeof t!="function")throw new V("Graph.everyNode: expecting a callback.");let a=this._nodes.values(),r,o;for(;r=a.next(),r.done!==!0;)if(o=r.value,!t(o.key,o.attributes))return!1;return!0}filterNodes(t){if(typeof t!="function")throw new V("Graph.filterNodes: expecting a callback.");let a=this._nodes.values(),r,o,n=[];for(;r=a.next(),r.done!==!0;)o=r.value,t(o.key,o.attributes)&&n.push(o.key);return n}reduceNodes(t,a){if(typeof t!="function")throw new V("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new V("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let r=a,o=this._nodes.values(),n,i;for(;n=o.next(),n.done!==!0;)i=n.value,r=t(r,i.key,i.attributes);return r}nodeEntries(){let t=this._nodes.values();return{[Symbol.iterator](){return this},next(){let a=t.next();if(a.done)return a;let r=a.value;return{value:{node:r.key,attributes:r.attributes},done:!1}}}}export(){let t=new Array(this._nodes.size),a=0;this._nodes.forEach((o,n)=>{t[a++]=Zp(n,o)});let r=new Array(this._edges.size);return a=0,this._edges.forEach((o,n)=>{r[a++]=Qp(this.type,n,o)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:t,edges:r}}import(t,a=!1){if(t instanceof e)return t.forEachNode((l,d)=>{a?this.mergeNode(l,d):this.addNode(l,d)}),t.forEachEdge((l,d,u,c,h,f,p)=>{a?p?this.mergeUndirectedEdgeWithKey(l,u,c,d):this.mergeDirectedEdgeWithKey(l,u,c,d):p?this.addUndirectedEdgeWithKey(l,u,c,d):this.addDirectedEdgeWithKey(l,u,c,d)}),this;if(!Se(t))throw new V("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(t.attributes){if(!Se(t.attributes))throw new V("Graph.import: invalid attributes. Expecting a plain object.");a?this.mergeAttributes(t.attributes):this.replaceAttributes(t.attributes)}let r,o,n,i,s;if(t.nodes){if(n=t.nodes,!Array.isArray(n))throw new V("Graph.import: invalid nodes. Expecting an array.");for(r=0,o=n.length;r<o;r++){i=n[r],Jp(i);let{key:l,attributes:d}=i;a?this.mergeNode(l,d):this.addNode(l,d)}}if(t.edges){let l=!1;if(this.type==="undirected"&&(l=!0),n=t.edges,!Array.isArray(n))throw new V("Graph.import: invalid edges. Expecting an array.");for(r=0,o=n.length;r<o;r++){s=n[r],em(s);let{source:d,target:u,attributes:c,undirected:h=l}=s,f;"key"in s?(f=a?h?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:h?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,f.call(this,s.key,d,u,c)):(f=a?h?this.mergeUndirectedEdge:this.mergeDirectedEdge:h?this.addUndirectedEdge:this.addDirectedEdge,f.call(this,d,u,c))}}return this}nullCopy(t){let a=new e(be({},this._options,t));return a.replaceAttributes(be({},this.getAttributes())),a}emptyCopy(t){let a=this.nullCopy(t);return this._nodes.forEach((r,o)=>{let n=be({},r.attributes);r=new a.NodeDataClass(o,n),a._nodes.set(o,r)}),a}copy(t){if(t=t||{},typeof t.type=="string"&&t.type!==this.type&&t.type!=="mixed")throw new Y(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${t.type}" because this would mean losing information about the current graph.`);if(typeof t.multi=="boolean"&&t.multi!==this.multi&&t.multi!==!0)throw new Y("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof t.allowSelfLoops=="boolean"&&t.allowSelfLoops!==this.allowSelfLoops&&t.allowSelfLoops!==!0)throw new Y("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let a=this.emptyCopy(t),r=this._edges.values(),o,n;for(;o=r.next(),o.done!==!0;)n=o.value,Qd(a,"copy",!1,n.undirected,n.key,n.source.key,n.target.key,be({},n.attributes));return a}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let t={};this._nodes.forEach((n,i)=>{t[i]=n.attributes});let a={},r={};this._edges.forEach((n,i)=>{let s=n.undirected?"--":"->",l="",d=n.source.key,u=n.target.key,c;n.undirected&&d>u&&(c=d,d=u,u=c);let h=`(${d})${s}(${u})`;i.startsWith("geid_")?this.multi&&(typeof r[h]>"u"?r[h]=0:r[h]++,l+=`${r[h]}. `):l+=`[${i}]: `,l+=h,a[l]=n.attributes});let o={};for(let n in this)this.hasOwnProperty(n)&&!Ud.has(n)&&typeof this[n]!="function"&&typeof n!="symbol"&&(o[n]=this[n]);return o.attributes=this._attributes,o.nodes=t,o.edges=a,Ge(o,"constructor",this.constructor),o}};typeof Symbol<"u"&&(le.prototype[Symbol.for("nodejs.util.inspect.custom")]=le.prototype.inspect);rm.forEach(e=>{["add","merge","update"].forEach(t=>{let a=e.name(t),r=t==="add"?Qd:im;e.generateKey?le.prototype[a]=function(o,n,i){return r(this,a,!0,(e.type||this.type)==="undirected",null,o,n,i,t==="update")}:le.prototype[a]=function(o,n,i,s){return r(this,a,!1,(e.type||this.type)==="undirected",o,n,i,s,t==="update")}})});mp(le);Ep(le);Wp(le);Kp(le);var Lo=class extends le{constructor(t){let a=be({type:"directed"},t);if("multi"in a&&a.multi!==!1)throw new V("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(a.type!=="directed")throw new V('DirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}},Ro=class extends le{constructor(t){let a=be({type:"undirected"},t);if("multi"in a&&a.multi!==!1)throw new V("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(a.type!=="undirected")throw new V('UndirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}},Do=class extends le{constructor(t){let a=be({multi:!0},t);if("multi"in a&&a.multi!==!0)throw new V("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(a)}},ko=class extends le{constructor(t){let a=be({type:"directed",multi:!0},t);if("multi"in a&&a.multi!==!0)throw new V("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(a.type!=="directed")throw new V('MultiDirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}},Po=class extends le{constructor(t){let a=be({type:"undirected",multi:!0},t);if("multi"in a&&a.multi!==!0)throw new V("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(a.type!=="undirected")throw new V('MultiUndirectedGraph.from: inconsistent "'+a.type+'" type in given options!');super(a)}};function Da(e){e.from=function(t,a){let r=be({},t.options,a),o=new e(r);return o.import(t),o}}Da(le);Da(Lo);Da(Ro);Da(Do);Da(ko);Da(Po);le.Graph=le;le.DirectedGraph=Lo;le.UndirectedGraph=Ro;le.MultiGraph=Do;le.MultiDirectedGraph=ko;le.MultiUndirectedGraph=Po;le.InvalidArgumentsGraphError=V;le.NotFoundGraphError=$;le.UsageGraphError=Y;function Io(e,t){(t==null||t>e.length)&&(t=e.length);for(var a=0,r=Array(t);a<t;a++)r[a]=e[a];return r}function Mo(e,t){if(e){if(typeof e=="string")return Io(e,t);var a={}.toString.call(e).slice(8,-1);return a==="Object"&&e.constructor&&(a=e.constructor.name),a==="Map"||a==="Set"?Array.from(e):a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?Io(e,t):void 0}}function sm(e){if(Array.isArray(e))return e}function lm(e,t){var a=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(a!=null){var r,o,n,i,s=[],l=!0,d=!1;try{if(n=(a=a.call(e)).next,t===0){if(Object(a)!==a)return;l=!1}else for(;!(l=(r=n.call(a)).done)&&(s.push(r.value),s.length!==t);l=!0);}catch(u){d=!0,o=u}finally{try{if(!l&&a.return!=null&&(i=a.return(),Object(i)!==i))return}finally{if(d)throw o}}return s}}function dm(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function oe(e,t){return sm(e)||lm(e,t)||Mo(e,t)||dm()}function G(e,t){var a=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!a){if(Array.isArray(e)||(a=Mo(e))||t&&e&&typeof e.length=="number"){a&&(e=a);var r=0,o=function(){};return{s:o,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(l){throw l},f:o}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var n,i=!0,s=!1;return{s:function(){a=a.call(e)},n:function(){var l=a.next();return i=l.done,l},e:function(l){s=!0,n=l},f:function(){try{i||a.return==null||a.return()}finally{if(s)throw n}}}}function ze(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function Rr(e,t,a){return e[0]=t,e[4]=typeof a=="number"?a:t,e}function Ti(e,t){var a=Math.sin(t),r=Math.cos(t);return e[0]=r,e[1]=a,e[3]=-a,e[4]=r,e}function Ci(e,t,a){return e[6]=t,e[7]=a,e}function bt(e,t){var a=e[0],r=e[1],o=e[2],n=e[3],i=e[4],s=e[5],l=e[6],d=e[7],u=e[8],c=t[0],h=t[1],f=t[2],p=t[3],v=t[4],g=t[5],m=t[6],x=t[7],b=t[8];return e[0]=c*a+h*n+f*l,e[1]=c*r+h*i+f*d,e[2]=c*o+h*s+f*u,e[3]=p*a+v*n+g*l,e[4]=p*r+v*i+g*d,e[5]=p*o+v*s+g*u,e[6]=m*a+x*n+b*l,e[7]=m*r+x*i+b*d,e[8]=m*o+x*s+b*u,e}function No(e,t){var a=Math.cos(t),r=Math.sin(t);return{x:a*e.x+r*e.y,y:-r*e.x+a*e.y}}function Kt(e,t){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,r=e[0],o=e[1],n=e[3],i=e[4],s=e[6],l=e[7],d=t.x,u=t.y;return{x:d*r+u*n+s*a,y:d*o+u*i+l*a}}function Oo(e,t){var a=e.height/e.width,r=t.height/t.width;return a<1&&r>1||a>1&&r<1?1:Math.min(Math.max(r,1/r),Math.max(1/a,a))}function yt(e,t,a,r,o){var n=e.angle,i=e.ratio,s=e.x,l=e.y,d=t.width,u=t.height,c=ze(),h=Math.min(d,u)-2*r,f=Oo(t,a);return o?(bt(c,Ci(ze(),s,l)),bt(c,Rr(ze(),i)),bt(c,Ti(ze(),n)),bt(c,Rr(ze(),d/h/2/f,u/h/2/f))):(bt(c,Rr(ze(),2*(h/d)*f,2*(h/u)*f)),bt(c,Ti(ze(),-n)),bt(c,Rr(ze(),1/i)),bt(c,Ci(ze(),-s,-l))),c}function Ei(e,t,a){var r=Kt(e,{x:Math.cos(t.angle),y:Math.sin(t.angle)},0),o=r.x,n=r.y;return 1/Math.sqrt(Math.pow(o,2)+Math.pow(n,2))/a.width}function Bo(e,t,a,r,o){var n=Math.floor(t/o*r),i=Math.floor(e.drawingBufferHeight/o-a/o*r);return[n,i]}var ka={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},Jd=new Int8Array(4),zo=new Int32Array(Jd.buffer,0,1),eu=new Float32Array(Jd.buffer,0,1),um=/^\s*rgba?\s*\(/,cm=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function Dr(e){var t=0,a=0,r=0,o=1,n=e.toLowerCase();if(n==="transparent")return{r:0,g:0,b:0,a:0};if(n in ka)return Dr(ka[n]);if(e[0]==="#")e.length===4?(t=parseInt(e.charAt(1)+e.charAt(1),16),a=parseInt(e.charAt(2)+e.charAt(2),16),r=parseInt(e.charAt(3)+e.charAt(3),16)):(t=parseInt(e.charAt(1)+e.charAt(2),16),a=parseInt(e.charAt(3)+e.charAt(4),16),r=parseInt(e.charAt(5)+e.charAt(6),16)),e.length===9&&(o=parseInt(e.charAt(7)+e.charAt(8),16)/255);else if(um.test(e)){var i=e.match(cm);i&&(t=+i[1],a=+i[2],r=+i[3],i[4]&&(o=+i[4]))}return{r:t,g:a,b:r,a:o}}function kr(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,a=Dr(e),r=a.r,o=a.g,n=a.b,i=a.a;return t?[r/255*i,o/255*i,n/255*i,i]:[r/255,o/255,n/255,i]}var Pa={};for(Lr in ka)Pa[Lr]=Ie(ka[Lr]),Pa[ka[Lr]]=Pa[Lr];var Lr;function tu(e,t,a,r,o){return zo[0]=r<<24|a<<16|t<<8|e,o&&(zo[0]=zo[0]&4278190079),eu[0]}function Ie(e){if(e=e.toLowerCase(),typeof Pa[e]<"u")return Pa[e];var t=Dr(e),a=t.r,r=t.g,o=t.b,n=t.a;n=n*255|0;var i=tu(a,r,o,n,!0);return Pa[e]=i,i}function We(e,t){eu[0]=Ie(e);var a=zo[0];t&&(a=a|16777216);var r=a&255,o=a>>8&255,n=a>>16&255,i=a>>24&255;return[r,o,n,i]}function Zt(e){var t=e>>>8&255,a=e>>>16&255,r=e>>>24&255,o=e&255;return(o<<24|r<<16|a<<8|t)>>>0}function Go(e,t,a,r){return(a<<24|t<<16|e<<8|r)>>>0}function Ai(e,t,a,r,o,n){var i=Bo(e,a,r,o,n),s=oe(i,2),l=s[0],d=s[1],u=new Uint8Array(4);e.bindFramebuffer(e.FRAMEBUFFER,t),e.readPixels(l,d,1,1,e.RGBA,e.UNSIGNED_BYTE,u);var c=oe(u,4),h=c[0],f=c[1],p=c[2],v=c[3];return[h,f,p,v]}function Li(e){var t=Dr(e),a=t.r,r=t.g,o=t.b,n=t.a,i=(a/255).toFixed(6),s=(r/255).toFixed(6),l=(o/255).toFixed(6),d=n.toFixed(6);return"vec4(".concat(i,", ").concat(s,", ").concat(l,", ").concat(d,")")}function fm(e,t){if(typeof e!="object"||!e)return e;var a;if(typeof Symbol<"u"&&(a=e[Symbol.toPrimitive])!==void 0){var r=a.call(e,t||"default");if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function ou(e){var t=fm(e,"string");return typeof t=="symbol"?t:t+""}function T(e,t,a){return(t=ou(t))in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function au(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),a.push.apply(a,r)}return a}function W(e){for(var t=1;t<arguments.length;t++){var a=arguments[t]!=null?arguments[t]:{};t%2?au(Object(a),!0).forEach(function(r){T(e,r,a[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):au(Object(a)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(a,r))})}return e}function Q(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function ru(e,t){for(var a=0;a<t.length;a++){var r=t[a];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,ou(r.key),r)}}function J(e,t,a){return t&&ru(e.prototype,t),a&&ru(e,a),Object.defineProperty(e,"prototype",{writable:!1}),e}function Qt(e){return Qt=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},Qt(e)}function nu(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(nu=function(){return!!e})()}function hm(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function pm(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return hm(e)}function fe(e,t,a){return t=Qt(t),pm(e,nu()?Reflect.construct(t,a||[],Qt(e).constructor):t.apply(e,a))}function Ri(e,t){return Ri=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(a,r){return a.__proto__=r,a},Ri(e,t)}function he(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Ri(e,t)}function mm(e){if(Array.isArray(e))return Io(e)}function gm(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function vm(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function j(e){return mm(e)||gm(e)||Mo(e)||vm()}function ee(e){"@babel/helpers - typeof";return ee=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ee(e)}function Qe(e){return ee(e)==="object"&&e!==null&&"attribute"in e}function Fa(){var e=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:e,uniforms:[]}}function Di(e){var t,a=WebGL2RenderingContext,r=a.UNSIGNED_BYTE,o=(t=e?.color)!==null&&t!==void 0?t:{attribute:"color"};if(!Qe(o)){var n=o,i=`
vec4 layer_fill() {
  return `.concat(Li(n),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:i}}var s=o.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:r,normalized:!0,source:s}],glsl:l}}function ki(e,t){if(typeof e=="string"){var a=kr(e).map(function(d){return d.toFixed(6)}),r=oe(a,4),o=r[0],n=r[1],i=r[2],s=r[3];return{glsl:"vec4(".concat(o,", ").concat(n,", ").concat(i,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in e&&e.node)return{glsl:e.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=e;return{glsl:"v_".concat(t),attributes:[{name:"a_".concat(t),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function ot(e){var t=e?.color;if(t===void 0){var a=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:a,uniforms:[],attributes:[]}}var r=ki(t,"plainColor"),o=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(r.glsl,`;
}
`);return{name:"plain",glsl:o,uniforms:[],attributes:r.attributes,needsNodeColors:r.needsNodeColors}}function Pi(){var e=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:e,uniforms:[],attributes:[]}}function Fi(e){var t=e??{},a=t.segments,r=a===void 0?32:a,o=`
const float LOOP_PI = 3.141592653589793;

float loopWorldRadius() {
  float nodeWorldRadius = v_sourceNodeSize * u_correctionRatio / u_sizeRatio;
  return max(v_loopRadius * nodeWorldRadius, 0.001);
}

// Cubic B\xE9zier with P0 = P3 = source.
// Control points extend outward orthogonal to the node surface at exit/entry angles.
vec2 path_loop_position(float t, vec2 source, vec2 target) {
  float R = loopWorldRadius();
  float angle = v_loopAngle + (v_loopFixedOrientation > 0.5 ? u_cameraAngle : 0.0);
  float halfSpread = v_loopSpread * 0.5;

  float exitAngle = angle - halfSpread;
  float entryAngle = angle + halfSpread;

  // Control point distance: at t=0.5 the B\xE9zier reaches 0.75 * cpDist * cos(halfSpread)
  // from source. Solve for cpDist so the loop tip reaches exactly R.
  float cpDist = R / (0.75 * cos(halfSpread));

  vec2 cp1 = source + cpDist * vec2(cos(exitAngle), sin(exitAngle));
  vec2 cp2 = source + cpDist * vec2(cos(entryAngle), sin(entryAngle));

  float u = 1.0 - t;
  vec2 d1 = cp1 - source;
  vec2 d2 = cp2 - source;
  return source + 3.0 * t * u * (u * d1 + t * d2);
}

// Approximate arc length via chord sampling
float path_loop_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_loop_position(0.0, source, target);
  const int STEPS = 16;
  for (int i = 1; i <= STEPS; i++) {
    float t = float(i) / float(STEPS);
    vec2 cur = path_loop_position(t, source, target);
    len += length(cur - prev);
    prev = cur;
  }
  return len;
}
`;return{name:"loop",segments:r,glsl:o,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(i){return i+4}}}}var cu=ut(Yt());function iu(e){return ee(e)==="object"&&"glsl"in e&&!("attributes"in e)}function su(e){return ee(e)==="object"&&"glsl"in e&&!("attributes"in e)}var Pr={shapes:[Fa()],variables:{},layers:[Di()],label:{},backdrop:{},labelAttachments:{}},za={paths:[Pi(),Fi()],extremities:[],variables:{},layers:[ot()],defaultHead:"none",defaultTail:"none",label:{}},Uo=["nodes","topNodes"],Wo=["edges","topEdges"],$o=[].concat(Wo,Uo),lu={nodes:Pr,edges:za,depthLayers:j($o)};var xm=function(t){return t},bm=function(t){return t*t},ym=function(t){return t*(2-t)},wm=function(t){return(t*=2)<1?.5*t*t:-.5*(--t*(t-2)-1)},_m=function(t){return t*t*t},Sm=function(t){return--t*t*t+1},Tm=function(t){return(t*=2)<1?.5*t*t*t:.5*((t-=2)*t*t+2)},Cm=function(t){return t===0?0:Math.pow(2,10*(t-1))},Em=function(t){return t===1?1:1-Math.pow(2,-10*t)},Am=function(t){return t===0?0:t===1?1:t<.5?Math.pow(2,10*(2*t-1))/2:(2-Math.pow(2,-10*(2*t-1)))/2},zi={linear:xm,quadraticIn:bm,quadraticOut:ym,quadraticInOut:wm,cubicIn:_m,cubicOut:Sm,cubicInOut:Tm,exponentialIn:Cm,exponentialOut:Em,exponentialInOut:Am};function Ho(e){return e?typeof e=="function"?e:zi[e]:zi.linear}function Mi(e){return ee(e)==="object"&&e!==null&&"attribute"in e}function fu(e){return typeof e=="function"}function hu(e){return ee(e)==="object"&&e!==null&&"when"in e&&typeof e.when=="function"&&"then"in e}function pu(e){return ee(e)==="object"&&e!==null&&"whenState"in e&&"then"in e}function mu(e){return ee(e)==="object"&&e!==null&&"whenData"in e&&"then"in e}var Lm={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},Rm={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},Dm={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function gu(e){return W(W({},Lm),e)}function vu(e){return W(W({},Rm),e)}function Ni(e){return W(W({},Dm),e)}var km={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},Pm={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var Vo={nodes:W(W({},km),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:W(W({},Pm),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function Fm(e){return"min"in e||"max"in e||"minValue"in e||"maxValue"in e||"easing"in e}function zm(e){return"dict"in e}function jo(e,t){return typeof e=="string"?t[e]===!0:Array.isArray(e)?e.every(function(a){return t[a]===!0}):ee(e)==="object"&&e!==null?Object.entries(e).every(function(a){var r=oe(a,2),o=r[0],n=r[1];return t[o]===n}):!1}function Im(e,t){var a=t[e.attribute];return a===void 0?e.defaultValue:a}function Mm(e,t,a){var r,o,n,i,s=t[e.attribute];if(s===void 0)return e.defaultValue;var l=Number(s);if(isNaN(l))return e.defaultValue;if(e.min===void 0&&e.max===void 0)return l;var d=(r=e.minValue)!==null&&r!==void 0?r:l,u=(o=e.maxValue)!==null&&o!==void 0?o:l;if(u===d){var c;return(c=e.min)!==null&&c!==void 0?c:l}var h=(l-d)/(u-d);h=Math.max(0,Math.min(1,h));var f=Ho(e.easing);h=f(h);var p=(n=e.min)!==null&&n!==void 0?n:0,v=(i=e.max)!==null&&i!==void 0?i:1;return p+h*(v-p)}function Nm(e,t){var a=t[e.attribute];if(a===void 0)return e.defaultValue;var r=String(a);return r in e.dict?e.dict[r]:e.defaultValue}function Om(e,t,a){return zm(e)?Nm(e,t):Fm(e)?Mm(e,t):Im(e,t)}function xu(e,t){return typeof e=="string"?!!t[e]:Array.isArray(e)?e.every(function(a){return!!t[a]}):ee(e)==="object"&&e!==null?Object.entries(e).every(function(a){var r=oe(a,2),o=r[0],n=r[1];return t[o]===n}):!1}function qo(e,t,a,r,o,n){if(e==null)return n;if(ee(e)!=="object"&&typeof e!="function")return e;if(hu(e)){var i=e.when(t,a,r,o)?e.then:e.else;return i===void 0?n:qo(i,t,a,r,o,n)}if(pu(e)){var s=jo(e.whenState,a)?e.then:e.else;return s===void 0?n:qo(s,t,a,r,o,n)}if(mu(e)){var l=xu(e.whenData,t)?e.then:e.else;return l===void 0?n:qo(l,t,a,r,o,n)}if(fu(e)){var d=e(t,a,r,o);return d??n}if(Mi(e)){var u=Om(e,t);return u??n}return e}function Je(e){if(e==null)return"static";if(hu(e))return"graph-state";if(pu(e)){var t=Je(e.then),a=e.else!==void 0?Je(e.else):"static";return $e("item-state",$e(t,a))}if(mu(e)){var r=Je(e.then),o=e.else!==void 0?Je(e.else):"static";return $e(r,o)}return fu(e)?"graph-state":(Mi(e),"static")}function $e(e,t){return e==="graph-state"||t==="graph-state"?"graph-state":e==="item-state"||t==="item-state"?"item-state":"static"}function Oi(e){if(!e)return{dependency:"static",xAttribute:null,yAttribute:null};var t=Array.isArray(e)?e:[e],a="static",r=null,o=null,n=G(t),i;try{for(n.s();!(i=n.n()).done;){var s=i.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,d=0,u=Object.values(l);d<u.length;d++)for(var c=u[d],h=0,f=Object.values(c);h<f.length;h++){var p=f[h];a=$e(a,Je(p))}else if("matchState"in s&&"cases"in s){a=$e(a,"item-state");for(var v=s.cases,g=0,m=Object.values(v);g<m.length;g++)for(var x=m[g],b=0,w=Object.values(x);b<w.length;b++){var y=w[b];a=$e(a,Je(y))}}else if("when"in s&&"then"in s)a="graph-state";else if("whenState"in s){a=$e(a,"item-state");var _=s.then;if(_&&ee(_)==="object")for(var E=0,A=Object.values(_);E<A.length;E++){var P=A[E];a=$e(a,Je(P))}var L=s.else;if(L&&ee(L)==="object")for(var F=0,R=Object.values(L);F<R.length;F++){var M=R[F];a=$e(a,Je(M))}}else if("whenData"in s){var D=s.then;if(D&&ee(D)==="object")for(var z=0,O=Object.values(D);z<O.length;z++){var N=O[z];a=$e(a,Je(N))}var S=s.else;if(S&&ee(S)==="object")for(var C=0,I=Object.values(S);C<I.length;C++){var H=I[C];a=$e(a,Je(H))}}else for(var q=0,Z=Object.entries(s);q<Z.length;q++){var X=oe(Z[q],2),K=X[0],qe=X[1];if(!Gi.has(K)&&(a=$e(a,Je(qe)),(K==="x"||K==="y")&&Mi(qe))){var Le=qe.attribute;K==="x"&&!r&&(r=Le),K==="y"&&!o&&(o=Le)}}}}catch(dt){n.e(dt)}finally{n.f()}return{dependency:a,xAttribute:r,yAttribute:o}}var wt={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},Bi={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},Gi=new Set(["when","whenState","whenData","then","else"]),du=Object.keys(wt),Bm=Object.values(wt),uu=Object.keys(Bi),Gm=Object.values(Bi);function Ia(e,t,a,r,o,n,i){for(var s in t){var l;if(!Gi.has(s)){var d=(l=e[s])!==null&&l!==void 0?l:i[s];e[s]=qo(t[s],a,r,o,n,d)}}"depth"in t&&!("labelDepth"in t)&&(e.labelDepth=e.depth)}function bu(e,t,a,r,o,n,i){var s=G(t),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if("matchData"in d&&"cases"in d){var u,c=String((u=a[d.matchData])!==null&&u!==void 0?u:""),h=d.cases;c in h&&Ia(e,h[c],a,r,o,n,i)}else if("matchState"in d&&"cases"in d){var f,p=String((f=r[d.matchState])!==null&&f!==void 0?f:""),v=d.cases;p in v&&Ia(e,v[p],a,r,o,n,i)}else if("when"in d&&"then"in d){var g=d.when;if(!g(a,r,o,n))continue;Ia(e,d.then,a,r,o,n,i)}else if("whenState"in d&&"then"in d){if(!jo(d.whenState,r))continue;Ia(e,d.then,a,r,o,n,i)}else if("whenData"in d&&"then"in d){if(!xu(d.whenData,a))continue;Ia(e,d.then,a,r,o,n,i)}else Ia(e,d,a,r,o,n,i)}}catch(m){s.e(m)}finally{s.f()}}function Ui(e,t,a,r,o,n){for(var i=n||{},s=i,l=0,d=du.length;l<d;l++)s[du[l]]=Bm[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!e){var u,c,h,f,p;return s.x=(u=t.x)!==null&&u!==void 0?u:0,s.y=(c=t.y)!==null&&c!==void 0?c:0,i.size=(h=t.size)!==null&&h!==void 0?h:10,i.color=(f=t.color)!==null&&f!==void 0?f:"#666",i.label=(p=t.label)!==null&&p!==void 0?p:"",i}var v=Array.isArray(e)?e:[e];return bu(s,v,t,a,r,o,wt),i}function Wi(e,t,a,r,o,n){for(var i=n||{},s=i,l=0,d=uu.length;l<d;l++)s[uu[l]]=Gm[l];if(!e){var u,c,h;return i.size=(u=t.size)!==null&&u!==void 0?u:1,i.color=(c=t.color)!==null&&c!==void 0?c:"#ccc",i.label=(h=t.label)!==null&&h!==void 0?h:"",i}var f=Array.isArray(e)?e:[e];return bu(s,f,t,a,r,o,Bi),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),i}function Um(e,t,a){var r,o;if(e==null)return a;if(typeof e=="function")return(r=e(t))!==null&&r!==void 0?r:a;if(ee(e)==="object"&&"when"in e){var n,i=e,s=i.when(t),l=s?i.then:i.else;return l===void 0?a:typeof l=="function"?(n=l(t))!==null&&n!==void 0?n:a:l??a}if(ee(e)==="object"&&"whenState"in e){var d,u=e,c=jo(u.whenState,t),h=c?u.then:u.else;return h===void 0?a:typeof h=="function"?(d=h(t))!==null&&d!==void 0?d:a:h??a}return(o=e)!==null&&o!==void 0?o:a}function $i(e,t){var a={};if(!e)return a;var r=Array.isArray(e)?e:[e],o=G(r),n;try{for(o.s();!(n=o.n()).done;){var i=n.value;if("when"in i&&"then"in i){var s=i.when(t),l=s?i.then:i.else;l&&ee(l)==="object"&&Ii(a,l,t)}else if("whenState"in i&&"then"in i){var d=jo(i.whenState,t),u=d?i.then:i.else;u&&ee(u)==="object"&&Ii(a,u,t)}else Ii(a,i,t)}}catch(c){o.e(c)}finally{o.f()}return a}function Ii(e,t,a){for(var r=0,o=Object.entries(t);r<o.length;r++){var n=oe(o[r],2),i=n[0],s=n[1];Gi.has(i)||(e[i]=Um(s,a))}}var Xo=(function(e){function t(){var a;return Q(this,t),a=fe(this,t),a.rawEmitter=a,a}return he(t,e),J(t)})(cu.EventEmitter);var yu=lu;function Hi(e,t){var a=t.size;if(a!==0){var r=e.length;e.length+=a;var o=0;t.forEach(function(n){e[r+o]=n,o++})}}function wu(e){e=e||{};for(var t=0,a=arguments.length<=1?0:arguments.length-1;t<a;t++){var r=t+1<1||arguments.length<=t+1?void 0:arguments[t+1];r&&Object.assign(e,r)}return e}function Ma(e,t){for(var a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&t[a]!==e[a])return!0;return!1}function _u(e,t){var a=e,r=t;for(var o in a)if(Object.prototype.hasOwnProperty.call(a,o)&&a[o]!==r[o])return!1;for(var n in r)if(Object.prototype.hasOwnProperty.call(r,n)&&r[n]!==a[n])return!1;return!0}function Jt(e,t,a){a?e.add(t):e.delete(t)}var Tu=ut(Yo());var Cu={easing:"quadraticInOut",duration:150};function At(e){return e.labelVisibility==="visible"&&e.visibility!=="hidden"}function qi(e){return e.backdropVisibility==="visible"&&e.visibility!=="hidden"}function Ko(e){return[e.rotationAlignment==="graph"?1:0,e.labelRotationAlignment==="graph"?1:0]}function Vi(e,t,a){var r=e[t];if(r)for(var o=0;o<r.length;o++){var n=r[o];if(!(a<n.offset||a>=n.offset+n.count)){if(n.count===1)r.splice(o,1);else if(a===n.offset)n.offset++,n.count--;else if(a===n.offset+n.count-1)n.count--;else{var i=a+1,s=n.offset+n.count-i;n.count=a-n.offset,r.splice(o+1,0,{offset:i,count:s})}return}}}function ji(e,t,a){if(!e[t]){e[t]=[{offset:a,count:1}];return}for(var r=e[t],o=r.length,n=0;n<r.length;n++)if(a<r[n].offset){o=n;break}var i=o>0?r[o-1]:null,s=o<r.length?r[o]:null,l=i&&i.offset+i.count===a,d=s&&a+1===s.offset;l&&d?(i.count+=1+s.count,r.splice(o,1)):l?i.count++:d?(s.offset--,s.count++):r.splice(o,0,{offset:a,count:1})}function Eu(e){if(!(0,Tu.default)(e))throw new Error("Sigma: invalid graph instance.")}function Zo(e){var t=oe(e.x,2),a=t[0],r=t[1],o=oe(e.y,2),n=o[0],i=o[1],s=Math.max(r-a,i-n),l=(r+a)/2,d=(i+n)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(d)&&(d=0);var u=function(h){return{x:.5+(h.x-l)/s,y:.5+(h.y-d)/s}};return u.applyTo=function(c){c.x=.5+(c.x-l)/s,c.y=.5+(c.y-d)/s},u.inverse=function(c){return{x:l+s*(c.x-.5),y:d+s*(c.y-.5)}},u.ratio=s,u}var Qo={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(t){return[t]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function Jo(e){if(typeof e.labelDensity!="number"||e.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var t=e.minCameraRatio,a=e.maxCameraRatio;if(typeof t=="number"&&typeof a=="number"&&a<t)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function Au(e){return wu({},Qo,e)}var Wm=new Set(["italic","oblique"]),$m=new Set(["bold","bolder","lighter"]);function en(e){for(var t="normal",a="normal",r=e.trim(),o=r.split(/\s+/),n=0,i=0;i<o.length;i++){var s=o[i].toLowerCase();if(Wm.has(s))a=s,n=i+1;else if($m.has(s)||/^\d{3}$/.test(s))t=s,n=i+1;else if(s==="normal")n=i+1;else break}var l=o.slice(n).join(" ");return{family:l||r,weight:t,style:a}}function Na(e,t,a){var r=document.createElement(e);if(t)for(var o in t)r.style[o]=t[o];if(a)for(var n in a)r.setAttribute(n,a[n]);return r}function Fr(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var zu=ut(Yt());function Hm(e){var t=e.type===WebGL2RenderingContext.FLOAT&&!e.normalized,a=e.type===WebGL2RenderingContext.UNSIGNED_BYTE&&e.size===4&&e.normalized;if(!t&&!a)throw new Error('Attribute "'.concat(e.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return e.normalized?1:e.size}function sn(e){var t=0;return e.forEach(function(a){return t+=Hm(a)}),t}function Iu(e,t,a){var r=e==="VERTEX"?t.VERTEX_SHADER:t.FRAGMENT_SHADER,o=t.createShader(r);if(o===null)throw new Error("loadShader: error while creating the shader");t.shaderSource(o,a),t.compileShader(o);var n=t.getShaderParameter(o,t.COMPILE_STATUS);if(!n){var i=t.getShaderInfoLog(o);throw t.deleteShader(o),new Error(`loadShader: error while compiling the shader:
`.concat(i,`
`).concat(a))}return o}function Ba(e,t){return Iu("VERTEX",e,t)}function Ga(e,t){return Iu("FRAGMENT",e,t)}function Ua(e,t){var a=e.createProgram();if(a===null)throw new Error("loadProgram: error while creating the program.");var r,o;for(r=0,o=t.length;r<o;r++)e.attachShader(a,t[r]);e.linkProgram(a);var n=e.getProgramParameter(a,e.LINK_STATUS);if(!n){var i=e.getProgramInfoLog(a);throw e.deleteProgram(a),new Error("loadProgram: error while linking the program: ".concat(i))}return a}function Xi(e){var t=e.gl,a=e.buffer,r=e.program,o=e.vertexShader,n=e.fragmentShader;t.deleteShader(o),t.deleteShader(n),t.deleteProgram(r),t.deleteBuffer(a)}function re(e){return e%1===0?e.toFixed(1):e.toString()}var ln=new Map,Mu=new Map,qm=0;function Qi(e,t){var a,r=(a=e.variables)===null||a===void 0||(a=a[t.source||t.name.replace(/^a_/,"")])===null||a===void 0?void 0:a.default,o=typeof r=="number"?r:typeof t.defaultValue=="number"?t.defaultValue:0;return re(o)}function Or(e,t,a){var r,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(i){return"v_".concat(i.name.replace(/^a_/,""))},n=[t,a].concat(j(e.uniforms.filter(function(i){return i.type==="float"}).map(function(i){var s;return re((s=i.value)!==null&&s!==void 0?s:0)})),j(((r=e.attributes)!==null&&r!==void 0?r:[]).map(o)));return"sdf_".concat(e.name,"(").concat(n.join(", "),")")}function Vm(e){var t,a=e.name,r=e.uniforms.filter(function(i){return i.type==="float"&&i.value!==void 0&&i.value!==0}).map(function(i){return"".concat(i.name.replace("u_",""),"=").concat(i.value)}).sort(),o=((t=e.attributes)!==null&&t!==void 0?t:[]).map(function(i){var s;return"".concat(i.name,"@").concat((s=i.source)!==null&&s!==void 0?s:"","=").concat(Qi(e,i))}),n=[].concat(j(r),j(o));return n.length>0&&(a+="#"+n.join("#")),a}function Nu(e){var t=Vm(e);if(!ln.has(t)){var a={},r=G(e.uniforms),o;try{for(r.s();!(o=r.n()).done;){var n=o.value;n.type==="float"&&n.value!==void 0&&(a[n.name]=n.value)}}catch(i){r.e(i)}finally{r.f()}ln.set(t,{shape:e,uniformValues:a,slug:t}),Mu.set(t,qm++)}return t}function Wa(e){var t;return(t=Mu.get(e))!==null&&t!==void 0?t:-1}function Ou(e){var t=[],a=new Set,r=new Set,o=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,n=G(e),i;try{for(n.s();!(i=n.n()).done;){var s=i.value;if(!r.has(s.name)){r.add(s.name);var l=s.glsl;o.test(l)&&(a.has("rotate2D")?l=l.replace(o,""):a.add("rotate2D")),t.push(l)}}}catch(d){n.e(d)}finally{n.f()}return t.join(`
`)}function Bu(){return Ou(Array.from(ln.values()).map(function(e){return e.shape}))}function Gu(e){var t=Array.from(ln.entries());if(t.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var a=t.map(function(r,o){var n=oe(r,2),i=n[0],s=n[1].shape,l=Or(s,"uv","size",function(d){var u=d.name.replace(/^a_/,"");return e!=null&&e.has(u)?"g_".concat(u):Qi(s,d)});return"    case ".concat(o,": return ").concat(l,"; // ").concat(i)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return length(uv) - size;
  }
}
`)}function dn(e){return Ou(e)}function $a(e){return j(new Map(e.flatMap(function(t){return t.uniforms}).map(function(t){return[t.name,t]})).values())}function Uu(e,t){if(e.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var a=function(c){return Or(c,"uv","size")},r=function(c){var h,f;return(h=c.inradiusFactorGLSL)!==null&&h!==void 0?h:re((f=c.inradiusFactor)!==null&&f!==void 0?f:1)};if(e.length===1){var o=e[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(a(o),`;
  context.inradiusFactor = `).concat(r(o),`;
}
`)}var n=e.map(function(u,c){return"    case ".concat(c,": // ").concat(u.name,`
      context.sdf = `).concat(a(u),`;
      context.inradiusFactor = `).concat(r(u),`;
      break;`)}).join(`
`),i=e[0],s="",l="shapeId";if(t&&t.length>1){var d=t.map(function(u,c){return"    case ".concat(u,": return ").concat(c,"; // ").concat(e[c].name)}).join(`
`);s=`
int globalToLocalShapeId(int globalId) {
  switch (globalId) {
`.concat(d,`
    default: return 0;
  }
}
`),l="globalToLocalShapeId(shapeId)"}return"".concat(s,`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  switch (`).concat(l,`) {
`).concat(n,`
    default:
      context.sdf = `).concat(a(i),`;
      context.inradiusFactor = `).concat(r(i),`;
  }
}
`)}var ta={right:0,left:1,above:2,below:3,over:4},aa=5,un=3,Ji=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,cn=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,es=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Wu=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,$u=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,Hu=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,qu=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,ts=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,fn=2,it=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(fn,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Dt=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(fn,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Vu=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(fn,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),ra=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function ju(e,t){var a=function(i){return Or(i,"uv","size")};if(e.length===1)return{code:Lu(a(e[0])),multiShape:!1};var r=e.map(function(n,i){return"    case ".concat(t?t[i]:i,": return ").concat(a(n),";")}).join(`
`),o=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(r,`
    default: return `).concat(a(e[0]),`;
  }
}
int g_shapeId;
`).concat(Lu("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:o,multiShape:!0}}function Lu(e){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(e,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function jm(e,t){for(;!{}.hasOwnProperty.call(e,t)&&(e=Qt(e))!==null;);return e}function Yi(){return Yi=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,t,a){var r=jm(e,t);if(r){var o=Object.getOwnPropertyDescriptor(r,t);return o.get?o.get.call(arguments.length<3?e:a):o.value}},Yi.apply(null,arguments)}function ye(e,t,a,r){var o=Yi(Qt(1&r?e.prototype:e),t,a);return 2&r&&typeof o=="function"?function(n){return o.apply(a,n)}:o}var Xm=1024,Ym=1.5,Xu=-1,Br=(function(){function e(t,a){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Xm;Q(this,e),T(this,"texture",null),T(this,"dirty",!1),T(this,"dirtyRangeStart",1/0),T(this,"dirtyRangeEnd",-1),T(this,"indexMap",new Map),T(this,"freeIndices",[]),T(this,"nextIndex",0),this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),this.TEXELS_PER_ITEM=a,this.capacity=this.roundUpToPowerOfTwo(r);var o=this.computeTextureDimensions(this.capacity);this.textureWidth=o.width,this.textureHeight=o.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return J(e,[{key:"computeTextureDimensions",value:function(a){var r=a*this.TEXELS_PER_ITEM,o=Math.min(r,this.maxTextureSize),n=Math.ceil(r/o);return{width:o,height:n}}},{key:"roundUpToPowerOfTwo",value:function(a){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,a))))}},{key:"createTexture",value:function(){var a=this.gl;this.texture=a.createTexture(),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,a.RGBA32F,this.textureWidth,this.textureHeight,0,a.RGBA,a.FLOAT,this.data),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.bindTexture(a.TEXTURE_2D,null)}},{key:"resize",value:function(a){if(!(a<=this.capacity)){var r=this.roundUpToPowerOfTwo(Math.ceil(a*Ym)),o=this.gl,n=this.computeTextureDimensions(r),i=new Float32Array(n.width*n.height*4);i.set(this.data),this.texture&&o.deleteTexture(this.texture),this.data=i,this.capacity=r,this.textureWidth=n.width,this.textureHeight=n.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(a){var r=this.indexMap.get(a);if(r!==void 0)return r;var o;return this.freeIndices.length>0?o=this.freeIndices.pop():(o=this.nextIndex++,o>=this.capacity&&this.resize(o+1)),this.indexMap.set(a,o),o}},{key:"free",value:function(a){var r=this.indexMap.get(a);if(r!==void 0){this.indexMap.delete(a),this.freeIndices.push(r);for(var o=r*this.TEXELS_PER_ITEM*4,n=0;n<this.TEXELS_PER_ITEM*4;n++)this.data[o+n]=0;this.markDirty(r)}}},{key:"getIndex",value:function(a){var r;return(r=this.indexMap.get(a))!==null&&r!==void 0?r:-1}},{key:"has",value:function(a){return this.indexMap.has(a)}},{key:"markDirty",value:function(a){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,a),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,a+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var a=this.gl,r=this.textureWidth;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.texture);var o=this.dirtyRangeStart*this.TEXELS_PER_ITEM,n=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(o<n)for(var i=Math.floor(o/r),s=Math.floor((n-1)/r),l=i;l<=s;l++){var d=l*r,u=Math.min(d+r,this.capacity*this.TEXELS_PER_ITEM),c=Math.max(o,d),h=Math.min(n,u);if(c<h){var f=c-d,p=h-c,v=this.data.subarray(c*4,h*4);a.texSubImage2D(a.TEXTURE_2D,0,f,l,p,1,a.RGBA,a.FLOAT,v)}}a.bindTexture(a.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(a){var r=this.gl;r.activeTexture(r.TEXTURE0+a),r.bindTexture(r.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function He(e){var t={},a={},r=0,o=G(e),n;try{for(o.s();!(n=o.n()).done;){var i=n.value,s=G(i.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,u=d.name.replace(/^a_/,"");u in t||(t[u]=r,a[u]=d,r+=d.size)}}catch(c){s.e(c)}finally{s.f()}}}catch(c){o.e(c)}finally{o.f()}return{floatsPerItem:r,texelsPerItem:Math.max(1,Math.ceil(r/4)),offsets:t,specs:a}}var hn=(function(e){function t(a,r,o){var n;return Q(this,t),n=fe(this,t,[a,r.texelsPerItem,o]),n.floatsPerItem=r.floatsPerItem,n}return he(t,e),J(t,[{key:"updateAllAttributes",value:function(r,o){var n=this.indexMap.get(r);n===void 0&&(n=this.allocate(r));for(var i=n*this.TEXELS_PER_ITEM*4,s=Math.min(o.length,this.floatsPerItem),l=0;l<s;l++)this.data[i+l]=o[l];this.markDirty(n)}},{key:"updateAllAttributesAtRow",value:function(r,o){r>=this.capacity&&this.resize(r+1);for(var n=r*this.TEXELS_PER_ITEM*4,i=Math.min(o.length,this.floatsPerItem),s=0;s<i;s++)this.data[n+s]=o[s];this.markDirty(r)}}])})(Br);function pn(e,t,a){for(var r=[],o=new Set,n=0;n<e.length;n++){var i=e[n],s=G(i.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,u=d.name.replace(/^a_/,"");if(!o.has(u)){o.add(u);var c=t.offsets[u];if(c!==void 0){var h=a?.get(n);r.push({sourceKey:d.source||u,packedOffset:c,size:d.size,isColor:d.size===4&&!!d.normalized,defaultNum:typeof d.defaultValue=="number"?d.defaultValue:d.defaultValue===!0?1:0,defaultColor:typeof d.defaultValue=="string"?d.defaultValue:"",sourceIndex:n,hasLifecycleHook:!!(h!=null&&h.getAttributeData)})}}}}catch(f){s.e(f)}finally{s.f()}}return r}function mn(e,t,a,r,o,n){a.fill(0);for(var i=0,s=e.length;i<s;i++){var l=e[i],d=l.packedOffset,u=void 0;if(l.hasLifecycleHook){var c=o.get(l.sourceIndex-n);u=c.getAttributeData(t,l.sourceKey),u===null&&(u=t[l.sourceKey])}else u=t[l.sourceKey];if(l.isColor){var h=typeof u=="string"?u:l.defaultColor||r,f=We(h),p=oe(f,4),v=p[0],g=p[1],m=p[2],x=p[3];a[d]=v/255,a[d+1]=g/255,a[d+2]=m/255,a[d+3]=x/255}else if(l.size===1)a[d]=typeof u=="number"?u:typeof u=="boolean"?u?1:0:l.defaultNum;else{var b=Array.isArray(u)?u:null;if(b)for(var w=0;w<l.size;w++){var y;a[d+w]=(y=b[w])!==null&&y!==void 0?y:0}}}}var tn=["r","g","b","a"];function Oa(e,t){var a=e.offsets,r=e.specs,o=e.texelsPerItem,n=e.floatsPerItem,i=Object.keys(a);if(i.length===0||n===0)return{fetchCode:"",varyingAssignments:""};var s=t.varPrefix,l=t.baseTexelExpr,d=t.textureWidthUniform,u=t.textureSamplerUniform,c=t.outputPrefix,h=c===void 0?"v_":c,f=[];f.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),f.push("");for(var p=0;p<o;p++)f.push("  ivec2 ".concat(s,"Coord").concat(p," = ivec2((").concat(s,"BaseTexel + ").concat(p,") % ").concat(d,", (").concat(s,"BaseTexel + ").concat(p,") / ").concat(d,");")),f.push("  vec4 ".concat(s,"Texel").concat(p," = texelFetch(").concat(u,", ").concat(s,"Coord").concat(p,", 0);"));f.push("");for(var v=[],g=function(){var w=x[m],y=r[w],_=a[w],E=Math.floor(_/4),A=_%4,P="".concat(s,"Texel").concat(E),L="".concat(s,"Texel").concat(E+1),F="".concat(s,"Fetched_").concat(w);if(y.size===1)f.push("  float ".concat(F," = ").concat(P,".").concat(tn[A],";"));else if(y.size===4&&A===0)f.push("  vec4 ".concat(F," = ").concat(P,";"));else{var R=A+y.size;if(R<=4){var M="vec".concat(y.size),D=tn.slice(A,R).join("");f.push("  ".concat(M," ").concat(F," = ").concat(P,".").concat(D,";"))}else{var z=y.size===4?"vec4":"vec".concat(y.size),O=tn.slice(A).map(function(C){return"".concat(P,".").concat(C)}),N=tn.slice(0,R-4).map(function(C){return"".concat(L,".").concat(C)}),S=[].concat(j(O),j(N)).join(", ");f.push("  ".concat(z," ").concat(F," = ").concat(z,"(").concat(S,");"))}}v.push("  ".concat(h).concat(w," = ").concat(F,";"))},m=0,x=i;m<x.length;m++)g();return{fetchCode:f.join(`
`),varyingAssignments:v.join(`
`)}}function as(e,t,a){if(!(!t||a.type==="sampler2D"))switch(a.type){case"float":e.uniform1f(t,a.value);break;case"int":case"bool":e.uniform1i(t,a.value);break;case"vec2":e.uniform2fv(t,a.value);break;case"vec3":e.uniform3fv(t,a.value);break;case"vec4":e.uniform4fv(t,a.value);break;case"mat3":e.uniformMatrix3fv(t,!1,a.value);break;case"mat4":e.uniformMatrix4fv(t,!1,a.value);break}}var Km=T(T(T(T(T(T(T(T({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function an(e){var t=e.match(/^(#version[^\n]*\n)/);return t?t[1]+`#define PICKING_MODE
`+e.slice(t[1].length):`#define PICKING_MODE
`+e}var st=(function(){function e(t,a,r){Q(this,e),T(this,"floats",new Float32Array),T(this,"ints",new Uint32Array),T(this,"constantArray",new Float32Array),T(this,"capacity",0),T(this,"verticesCount",0),T(this,"bufferGeneration",0),T(this,"uploadedGeneration",new Map),T(this,"constantBufferGeneration",0),T(this,"uploadedConstantGeneration",new Map),T(this,"renderOffset",0),T(this,"renderCount",-1),T(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),T(this,"shadersLogged",!1),T(this,"pickProgram",null);var o=this.getDefinition();if(this.VERTICES=o.VERTICES,this.VERTEX_SHADER_SOURCE=o.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=o.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=o.UNIFORMS,this.ATTRIBUTES=o.ATTRIBUTES,this.METHOD=o.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in o?o.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in o?o.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in o,this.ATTRIBUTES_ITEMS_COUNT=sn(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=r,this.normalProgram=this.getProgramInfo("normal",t,o.VERTEX_SHADER_SOURCE,o.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",t,an(o.VERTEX_SHADER_SOURCE),an(o.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var n=sn(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*n);for(var i=0;i<this.CONSTANT_DATA.length;i++){var s=this.CONSTANT_DATA[i];if(s.length!==n)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(n,")"));for(var l=0;l<s.length;l++)this.constantArray[i*n+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return J(e,[{key:"kill",value:function(){Xi(this.normalProgram),this.pickProgram&&Xi(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(a,r,o,n,i){var s=r.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=Ba(r,o),d=Ga(r,n),u=Ua(r,[l,d]),c={};this.UNIFORMS.forEach(function(p){var v=r.getUniformLocation(u,p);v&&(c[p]=v)});var h={};this.ATTRIBUTES.forEach(function(p){h[p.name]=r.getAttribLocation(u,p.name)});var f;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(p){h[p.name]=r.getAttribLocation(u,p.name)}),f=r.createBuffer(),f===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:a,program:u,gl:r,frameBuffer:i,buffer:s,constantBuffer:f||{},uniformLocations:c,attributeLocations:h,isPicking:a==="pick",vertexShader:l,fragmentShader:d}}},{key:"bindProgram",value:function(a){var r=this,o=0,n=a.gl,i=a.buffer;if(this.isInstanced){if(n.bindBuffer(n.ARRAY_BUFFER,a.constantBuffer),o=0,this.CONSTANT_ATTRIBUTES.forEach(function(u){return o+=r.bindAttribute(u,a,o,!1)}),this.uploadedConstantGeneration.get(a.constantBuffer)!==this.constantBufferGeneration){var l;n.bufferData(n.ARRAY_BUFFER,this.constantArray,n.STATIC_DRAW),this.uploadedConstantGeneration.set(a.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(n.bindBuffer(n.ARRAY_BUFFER,a.buffer),o=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(u){return o+=r.bindAttribute(u,a,o,!0)}),this.uploadedGeneration.get(i)!==this.bufferGeneration){var d;n.bufferData(n.ARRAY_BUFFER,this.floats,n.DYNAMIC_DRAW),this.uploadedGeneration.set(i,this.bufferGeneration),(d=this.renderer)!==null&&d!==void 0&&d.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(n.bindBuffer(n.ARRAY_BUFFER,i),o=0,this.ATTRIBUTES.forEach(function(u){return o+=r.bindAttribute(u,a,o)}),this.uploadedGeneration.get(i)!==this.bufferGeneration){var s;n.bufferData(n.ARRAY_BUFFER,this.floats,n.DYNAMIC_DRAW),this.uploadedGeneration.set(i,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}n.bindBuffer(n.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(a){var r=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(o){return r.unbindAttribute(o,a,!1)}),this.ATTRIBUTES.forEach(function(o){return r.unbindAttribute(o,a,!0)})):this.ATTRIBUTES.forEach(function(o){return r.unbindAttribute(o,a)})}},{key:"bindAttribute",value:function(a,r,o,n){var i=Km[a.type];if(typeof i!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(a.type,'"'));var s=r.attributeLocations[a.name],l=r.gl;if(s!==-1){l.enableVertexAttribArray(s);var d=this.isInstanced?(n?this.ATTRIBUTES_ITEMS_COUNT:sn(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,a.size,a.type,a.normalized||!1,d,o),this.isInstanced&&n&&l.vertexAttribDivisor(s,1)}return a.size*i}},{key:"unbindAttribute",value:function(a,r,o){var n=r.attributeLocations[a.name],i=r.gl;n!==-1&&(i.disableVertexAttribArray(n),this.isInstanced&&o&&i.vertexAttribDivisor(n,0))}},{key:"reallocate",value:function(a){a!==this.capacity&&(this.capacity=a,this.verticesCount=this.VERTICES*a,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(a,r){var o;as(r.gl,(o=r.uniformLocations[a.name])!==null&&o!==void 0?o:null,a)}},{key:"renderProgram",value:function(a,r){var o=r.gl,n=r.program,i=r.isPicking;i?o.disable(o.BLEND):o.enable(o.BLEND),o.useProgram(n),this.setUniforms(a,r),this.drawWebGL(this.METHOD,r)}},{key:"render",value:function(a,r,o){var n;if(!this.shadersLogged&&(n=this.renderer)!==null&&n!==void 0&&n.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:an(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:an(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=r??0,this.renderCount=o??-1;var i=this.normalProgram.gl;if(i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,a.width*a.pixelRatio,a.height*a.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(a,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&a.pickingFrameBuffer){var s=Math.ceil(a.width*a.pixelRatio/a.downSizingRatio),l=Math.ceil(a.height*a.pixelRatio/a.downSizingRatio);i.bindFramebuffer(i.FRAMEBUFFER,a.pickingFrameBuffer),i.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(a,this.pickProgram),this.unbindProgram(this.pickProgram),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,a.width*a.pixelRatio,a.height*a.pixelRatio)}}}},{key:"drawWebGL",value:function(a,r){var o,n=r.gl,i=this.renderCount>=0?this.renderCount:this.capacity;(o=this.renderer)!==null&&o!==void 0&&o.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=i*this.VERTICES),this.isInstanced?n.drawArraysInstanced(a,0,this.VERTICES,i):n.drawArrays(a,this.renderOffset*this.VERTICES,i*this.VERTICES)}}])})(),kt=2,Gr=7,Yu={below:0,above:1,left:2,right:3};function Zm(){var e=`#version 300 es
precision highp float;

uniform mat3 u_matrix;
uniform vec2 u_resolution;
uniform float u_labelPixelSnapping;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;

uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

// Atlas size is fixed at 2048\xD72048 \u2014 matches AttachmentManager.ATLAS_SIZE.
uniform sampler2D u_atlasTexture;
const vec2 u_atlasSize = vec2(2048.0);

// Per-instance
in float a_nodeIndex;           // node-data texture index
in vec4 a_atlasRect;            // x, y, width, height in atlas pixels
in vec2 a_attachmentSize;       // attachment dimensions (CSS px)
in float a_positionMode;        // label position: 0=right 1=left 2=above 3=below 4=over
in float a_attachmentPlacement; // 0=below 1=above 2=left 3=right (relative to label)
in float a_labelWidth;          // label width (CSS px)
in float a_labelHeight;         // label height: font line box (CSS px)
in float a_textHeight;          // actual glyph height (CSS px)
in float a_labelAngle;          // label rotation angle (radians)

// Per-vertex (constant)
in vec2 a_quadCorner;           // [-1,-1], [1,-1], [-1,1], [1,1]

out vec2 v_texCoord;

`.concat(it,`
`).concat(Dt,`
`).concat(ra,`
`).concat(ts,`
`).concat(cn,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePos = nodeData.xy;
  float nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; we just read the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  vec3 nodeClip = u_matrix * vec3(nodePos, 1.0);

  // Node radius in physical pixels (matches label/background).
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusPixels = nodeRadiusGraphSpace * matrixScaleX * u_resolution.x / 2.0;

  // CSS-px inputs -> physical px, scaled by the zoom-dependent label ratio, so
  // the attachment stays glued to the label box exactly as the label scales.
  float zoomScale = u_zoomLabelSizeRatio;
  vec2 labelHalf = vec2(a_labelWidth, a_labelHeight) * 0.5 * zoomScale * u_pixelRatio;
  vec2 attachHalf = a_attachmentSize * 0.5 * zoomScale * u_pixelRatio;
  float gap = `).concat(kt.toFixed(1),` * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Graph-aligned labels add the camera angle so the attachment orbits with the box.
  mat2 labelRotMat = rotate2D(a_labelAngle - labelRotation * u_cameraAngle);

  // Label box center relative to the node center (pre-rotation). The shape-aware
  // edge distance comes from the frame texture, so placement matches the label.
  vec2 boxCenter = vec2(0.0);
  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * 0.5 * zoomScale * u_pixelRatio;
    boxCenter = labelBoxCenter(a_positionMode, labelStart, labelHalf, textHalf);
  }

  // Horizontal anchor of below/above attachments tracks the label position, so
  // the attachment hangs from the label edge nearest the node (or is centered
  // when the label itself is node-centered): right->left, left->right, else center.
  float anchorX = 0.0;
  if (a_positionMode < 0.5) anchorX = -labelHalf.x + attachHalf.x;       // right label
  else if (a_positionMode < 1.5) anchorX = labelHalf.x - attachHalf.x;   // left label

  // Attachment center relative to the box (pre-rotation, Y-down). This offset
  // depends only on the box, the gap and the attachment size \u2014 never the shape.
  vec2 attachCenter;
  if (a_attachmentPlacement < 0.5) {
    // below
    attachCenter = boxCenter + vec2(anchorX, labelHalf.y + gap + attachHalf.y);
  } else if (a_attachmentPlacement < 1.5) {
    // above
    attachCenter = boxCenter + vec2(anchorX, -(labelHalf.y + gap + attachHalf.y));
  } else if (a_attachmentPlacement < 2.5) {
    // left, top-aligned
    attachCenter = boxCenter + vec2(-(labelHalf.x + gap + attachHalf.x), -labelHalf.y + attachHalf.y);
  } else {
    // right, top-aligned
    attachCenter = boxCenter + vec2(labelHalf.x + gap + attachHalf.x, -labelHalf.y + attachHalf.y);
  }

  // Rotate the whole assembly by the label angle, around the node center.
  vec2 rotatedCenter = labelRotMat * attachCenter;
  vec2 cornerOffset = labelRotMat * (a_quadCorner * attachHalf);

  // Node center in screen px (Y-down).
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;

  // Snap node center to the pixel grid so label/backdrop/attachment move as one.
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Snap the quad's top-left to integer pixels so atlas texels map 1:1.
  vec2 centerScreen = nodeScreen + rotatedCenter + snapDelta;
  vec2 topLeft = centerScreen - attachHalf;
  topLeft = mix(topLeft, round(topLeft), u_labelPixelSnapping);
  centerScreen = topLeft + attachHalf;

  vec2 vertexScreen = centerScreen + cornerOffset;
  gl_Position = vec4(
    vertexScreen.x * 2.0 / u_resolution.x - 1.0,
    1.0 - vertexScreen.y * 2.0 / u_resolution.y,
    0.0, 1.0
  );

  vec2 texOrigin = a_atlasRect.xy / u_atlasSize;
  vec2 texSize = a_atlasRect.zw / u_atlasSize;
  vec2 uv = (a_quadCorner + 1.0) / 2.0;
  v_texCoord = texOrigin + uv * texSize;
}
`);return e}var Qm=`#version 300 es
precision highp float;

uniform sampler2D u_atlasTexture;

in vec2 v_texCoord;

layout(location = 0) out vec4 fragColor;
#ifdef PICKING_MODE
layout(location = 1) out vec4 pickColor;
#endif

void main() {
  // Canvas textures are premultiplied; output directly for (ONE, 1-SRC_ALPHA) blending
  vec4 color = texture(u_atlasTexture, v_texCoord);
  if (color.a < 0.01) discard;
  fragColor = color;
#ifdef PICKING_MODE
  pickColor = vec4(0.0); // Attachments are not pickable
#endif
}
`;function Jm(e,t,a,r){var o,n,i=r.label,s=i===void 0?{}:i,l=(o=s.margin)!==null&&o!==void 0?o:aa,d=(n=s.zoomToLabelSizeRatioFunction)!==null&&n!==void 0?n:function(){return 1},u=Zm(),c=Qm,h=(function(f){function p(){var v;Q(this,p);for(var g=arguments.length,m=new Array(g),x=0;x<g;x++)m[x]=arguments[x];return v=fe(this,p,[].concat(m)),T(v,"totalCount",0),T(v,"bufferCapacity",0),v}return he(p,f),J(p,[{key:"getDefinition",value:function(){var g=WebGL2RenderingContext,m=g.FLOAT,x=g.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:c,METHOD:x,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_atlasRect",size:4,type:m},{name:"a_attachmentSize",size:2,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_attachmentPlacement",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(g,m){var x=this.floats,b=g*this.STRIDE;x[b++]=m.nodeIndex,x[b++]=m.atlasX,x[b++]=m.atlasY,x[b++]=m.atlasW,x[b++]=m.atlasH,x[b++]=m.attachWidth,x[b++]=m.attachHeight,x[b++]=m.positionMode,x[b++]=m.attachmentPlacement,x[b++]=m.labelWidth,x[b++]=m.labelHeight,x[b++]=m.textHeight,x[b++]=m.labelAngle}},{key:"setUniforms",value:function(g,m){var x=m.gl,b=m.uniformLocations;x.uniformMatrix3fv(b.u_matrix,!1,g.matrix),x.uniform2f(b.u_resolution,g.width*g.pixelRatio,g.height*g.pixelRatio),x.uniform1f(b.u_labelPixelSnapping,g.labelPixelSnapping),x.uniform1f(b.u_sizeRatio,g.sizeRatio),x.uniform1f(b.u_correctionRatio,g.correctionRatio),x.uniform1f(b.u_cameraAngle,g.cameraAngle),x.uniform1f(b.u_pixelRatio,g.pixelRatio),x.uniform1f(b.u_labelMargin,p.labelMargin),x.uniform1f(b.u_zoomLabelSizeRatio,1/d(g.zoomRatio)),x.uniform1i(b.u_nodeDataTexture,g.nodeDataTextureUnit),x.uniform1i(b.u_nodeDataTextureWidth,g.nodeDataTextureWidth),x.uniform1i(b.u_nodeFrameTexture,g.nodeFrameTextureUnit),x.uniform1i(b.u_nodeFrameTextureWidth,g.nodeFrameTextureWidth),x.uniform1i(b.u_atlasTexture,Gr)}},{key:"reallocateAttachments",value:function(g){this.totalCount=g,g>this.bufferCapacity&&(this.bufferCapacity=Math.max(g,Math.ceil(this.bufferCapacity*1.5)||10),ye(p,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(g,m){var x=m.gl;this.totalCount!==0&&x.drawArraysInstanced(g,0,this.VERTICES,this.totalCount)}}])})(st);return T(h,"labelMargin",l),new h(e,t,a)}var Lt=5;function gn(e,t){return[].concat(j(t),j(e.map(function(a){var r;return{attributes:(r=a.attributes)!==null&&r!==void 0?r:[]}})))}function Ha(e,t){var a=He(gn(e,t)),r=new Set(e.flatMap(function(d){var u;return(u=d.attributes)!==null&&u!==void 0?u:[]}).map(function(d){return d.name.replace(/^a_/,"")})),o={},n={},i=G(r),s;try{for(i.s();!(s=i.n()).done;){var l=s.value;o[l]=a.offsets[l],n[l]=a.specs[l]}}catch(d){i.e(d)}finally{i.f()}return W(W({},a),{},{offsets:o,specs:n})}function Ku(e,t){var a=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),r=new Set,o=e.flatMap(function(f){return f.uniforms}).filter(function(f){return a.has(f.name)||r.has(f.name)?!1:(r.add(f.name),!0)}).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),n=t.flatMap(function(f){return f.uniforms}).filter(function(f){return a.has(f.name)||r.has(f.name)?!1:(r.add(f.name),!0)}).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),i=gn(e,t),s=new Set,l=i.flatMap(function(f){return f.attributes}).filter(function(f){var p=f.name.replace(/^a_/,"");return s.has(p)?!1:(s.add(p),!0)}).map(function(f){var p=f.name.replace(/^a_/,""),v=f.size===1?"float":"vec".concat(f.size);return"out ".concat(v," v_").concat(p,";")}).join(`
`),d=Oa(He(i),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),u=d.fetchCode,c=d.varyingAssignments,h=`#version 300 es

// Standard node attributes (per instance) - minimal buffer usage
in float a_nodeIndex;  // Index into node data texture AND layer attribute texture
in vec4 a_id;          // Node ID for picking
in float a_opacity;    // Node opacity, applied once to the final fragment

// Constant attributes (per vertex, same for all instances)
in vec2 a_quadCorner;  // (-1,-1), (1,-1), (1,1), (-1,1) for quad corners

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;

// Layer attribute texture uniforms
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

`.concat(o,`
`).concat(n,`

// Standard varyings
out vec2 v_uv;                    // Normalized coordinates [-1, 1]
out vec4 v_id;
out float v_opacity;
out float v_antialiasingWidth;    // Width for antialiasing in UV space
out float v_pixelSize;            // Node size in pixels (for pixel-mode borders)
out float v_pixelToUV;            // Conversion factor: multiply by this to convert screen pixels to UV units
out float v_shapeId;              // Shape ID for multi-shape programs

// Layer varyings
`).concat(l,`

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(it,`
`).concat(Dt,`

void main() {
  // Fetch node geometry: vec4(x, y, size, shapeId).
  int nodeIdx = int(a_nodeIndex);

  // Hidden nodes are flagged with a negative row by NodeProgram.process(). Push
  // the whole quad outside the clip volume: every vertex lands at the same
  // out-of-range position, so the primitive is fully clipped and rasterizes
  // nothing \u2014 neither to the frame buffer nor to the picking buffer.
  if (nodeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    return;
  }

  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_position = nodeData.xy;
  float a_size = nodeData.z;
  v_shapeId = nodeData.w;  // Pass shape ID to fragment shader

  // Per-node rotation alignment: 0 = viewport (screen-upright), 1 = graph.
  float nodeRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).r;

`).concat(u,`

  // Calculate the actual size in pixels
  float size = a_size * u_correctionRatio / u_sizeRatio * 2.0;

  // In PICKING_MODE, inflate the quad by nodePickingPadding pixels on each side
  #ifdef PICKING_MODE
    float paddedSize = size + u_pickingPadding * u_correctionRatio;
    vec2 offset = a_quadCorner * paddedSize;
  #else
    vec2 offset = a_quadCorner * size;
  #endif
  // Counter-rotate the quad offset so viewport-aligned nodes stay upright as the
  // camera turns. Graph-aligned nodes (nodeRotation=1) skip it and turn with the
  // camera. The angle scales by (1 - nodeRotation) so both fall out of one path.
  {
    float ca = u_cameraAngle * (1.0 - nodeRotation);
    float c = cos(ca);
    float s = sin(ca);
    offset = mat2(c, s, -s, c) * offset;
  }
  vec2 position = a_position + offset;

  gl_Position = vec4(
    (u_matrix * vec3(position, 1)).xy,
    0,
    1
  );

  // In PICKING_MODE, UV is scaled beyond [-1, 1] to match the inflated quad
  #ifdef PICKING_MODE
    v_uv = a_quadCorner * (paddedSize / size);
  #else
    v_uv = a_quadCorner;
  #endif

  // Pass ID to fragment shader
  v_id = a_id;
  v_opacity = a_opacity;

  // Pass pixel size for layers that need pixel-mode calculations
  // Multiply by 2 because 'size' is half-width (offset from center), not full diameter
  v_pixelSize = size * 2.0;

  // Conversion factor from screen pixels to UV units
  // Same derivation as v_antialiasingWidth which represents ~1 pixel in UV space
  // P pixels in UV space = P * u_correctionRatio / size
  v_pixelToUV = u_correctionRatio / size;

  // We use an antialiasing width of 1px (so v_pixelToUV)
  v_antialiasingWidth = v_pixelToUV;

  // Pass layer attributes to fragment shader (fetched from texture)
`).concat(c,`
}
`);return h}function Zu(e,t,a){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,o=t.map(function(p,v){var g="layer_".concat(p.name),m=[].concat(j(p.attributes.map(function(x){return"v_".concat(x.name.replace(/^a_/,""))})),j(p.uniforms.map(function(x){return x.name}))).join(", ");return"  // Layer ".concat(v+1,": ").concat(p.name,`
  color = blendOver(color, `).concat(g,"(").concat(m,"));")}).join(`

`),n=new Set(["u_correctionRatio"]),i=new Set,s=e.flatMap(function(p){return p.uniforms}).filter(function(p){return n.has(p.name)||i.has(p.name)?!1:(i.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),l=t.flatMap(function(p){return p.uniforms}).filter(function(p){return n.has(p.name)||i.has(p.name)?!1:(i.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),d=new Set,u=gn(e,t).flatMap(function(p){return p.attributes}).filter(function(p){var v=p.name.replace(/^a_/,"");return d.has(v)?!1:(d.add(v),!0)}).map(function(p){var v=p.name.replace(/^a_/,""),g=p.size===1?"float":"vec".concat(p.size);return"in ".concat(g," v_").concat(v,";")}).join(`
`),c=dn(e),h=Uu(e,a),f=`#version 300 es
precision highp float;

// Standard varyings
in vec2 v_uv;
in vec4 v_id;
in float v_opacity;
in float v_antialiasingWidth;
in float v_pixelSize;
in float v_pixelToUV;
in float v_shapeId;  // Shape ID for multi-shape programs

// Standard uniforms (needed for some layer calculations like pixel-mode borders)
uniform float u_correctionRatio;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Shape uniforms
`.concat(s,`

// Layer uniforms
`).concat(l,`

// Layer varyings
`).concat(u,`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

// LayerContext struct - provides rendering context to all layers
struct LayerContext {
  float sdf;             // Signed distance from shape boundary (negative inside)
  vec2 uv;               // UV coordinates [-1, 1], center at (0,0)
  float shapeSize;       // Effective shape size (~diameter) in UV space (1.0 - aaWidth)
  float shapeHalfSize;   // Effective shape half size (~radius) in UV space
  float pixelSize;       // Node full size (~diameter) in screen pixels
  float aaWidth;         // Anti-aliasing width for smooth transitions
  float correctionRatio; // Scaling factor for consistent rendering across zoom levels
  float pixelToUV;       // Conversion factor: multiply screen pixels by this to get UV units
  float inradiusFactor;  // Ratio of inradius to circumradius (shape depth factor)
};

LayerContext context;  // Global instance, populated before layer calls

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// SDF shape functions
`).concat(c,`

// Shape selector function (sets context.sdf and context.inradiusFactor)
`).concat(h,`

// Layer functions
`).concat(t.map(function(p){return p.glsl}).join(`

`),`

void main() {
  // 1. Setup LayerContext (available to all layer functions)
  context.shapeSize = 1.0 - v_antialiasingWidth;
  context.shapeHalfSize = context.shapeSize * 0.5;
  context.pixelSize = v_pixelSize;
  context.uv = v_uv;
  context.aaWidth = v_antialiasingWidth;
  context.correctionRatio = u_correctionRatio;
  context.pixelToUV = v_pixelToUV;

  // Query shape SDF based on shapeId (sets context.sdf and context.inradiusFactor)
  queryNodeSDF(int(v_shapeId), v_uv, context.shapeSize);

  // 2. Early discard for pixels fully outside the shape (with AA margin)
  // In PICKING_MODE, allow extra fragments up to the picking padding distance
  #ifdef PICKING_MODE
    if (context.sdf > u_pickingPadding * v_pixelToUV + context.aaWidth) discard;
  #else
    if (context.sdf > context.aaWidth) discard;
  #endif

  // 3. Apply layers sequentially with "over" compositing
  vec4 color = vec4(0.0);

`).concat(o,`

  #ifdef PICKING_MODE
    // Picking pass: output node ID for pixels within the picking area.
    if (context.sdf > u_pickingPadding * v_pixelToUV) discard;
    fragColor = v_id;
  #else
`).concat(r?`    // Visual pass: apply antialiasing at shape boundary, node opacity once
    // smoothstep provides smooth transition from opaque to transparent
    float alpha = smoothstep(context.aaWidth, -context.aaWidth, context.sdf) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) shape boundary, node opacity applied once
    float alpha = (context.sdf < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    // Mix with transparent to fade both color AND alpha together (avoids bright halo)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return f}function Qu(e,t){var a=new Set;return a.add("u_matrix"),a.add("u_sizeRatio"),a.add("u_correctionRatio"),a.add("u_cameraAngle"),a.add("u_pickingPadding"),a.add("u_nodeDataTexture"),a.add("u_nodeDataTextureWidth"),a.add("u_layerAttributeTexture"),a.add("u_layerAttributeTextureWidth"),a.add("u_layerAttributeTexelsPerNode"),e.forEach(function(r){r.uniforms.forEach(function(o){return a.add(o.name)})}),t.forEach(function(r){r.uniforms.forEach(function(o){return a.add(o.name)})}),Array.from(a)}function Ju(e){var t=WebGL2RenderingContext,a=t.UNSIGNED_BYTE,r=t.FLOAT;return[{name:"a_nodeIndex",size:1,type:r},{name:"a_id",size:4,type:a,normalized:!0},{name:"a_opacity",size:1,type:r}]}function Ki(e){var t=e.shapes,a=e.layers,r=e.shapeGlobalIds,o=e.antialias,n=o===void 0?!0:o;return{vertexShader:Ku(t,a),fragmentShader:Zu(t,a,r,n),uniforms:Qu(t,a),attributes:Ju()}}function ec(e,t,a){var r=Ha(e,t),o=r.specs;return Object.keys(o).map(function(n){return"flat ".concat(a," ").concat(o[n].size===1?"float":"vec".concat(o[n].size)," v_").concat(n,";")}).join(`
`)}function tc(e){var t,a,r=e.shapes,o=e.layers,n=e.shapeGlobalIds,i=Oa(Ha(r,o),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=r.length===1?"float inradiusFactor = ".concat(re((t=r[0].inradiusFactor)!==null&&t!==void 0?t:1),";"):"float inradiusFactor = ".concat(re((a=r[0].inradiusFactor)!==null&&a!==void 0?a:1),`;
  switch (int(shapeId)) {
`).concat(r.map(function(d,u){var c,h=n?n[u]:u;return"    case ".concat(h,": inradiusFactor = ").concat(re((c=d.inradiusFactor)!==null&&c!==void 0?c:1),"; break;")}).join(`
`),`
    default: break;
  }`),l=`#version 300 es

in float a_nodeIndex;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in vec4 a_backdropColor;
in vec4 a_backdropShadowColor;
in float a_backdropShadowBlur;
in float a_backdropPadding;
in vec4 a_backdropBorderColor;
in vec4 a_backdropExtra; // [borderWidth, cornerRadius, labelPadding, area]
in vec2 a_labelBoxOffset;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

out vec2 v_uv;
out vec2 v_nodeCenter;
out float v_nodeRadius;
out vec2 v_labelCenter;
out vec2 v_labelHalfSize;
out float v_aaWidth;
out float v_shapeId;
out float v_nodeRotation;
out float v_labelAngle;
out vec4 v_backdropColor;
out vec4 v_backdropShadowColor;
out float v_backdropShadowBlur;
out float v_backdropPadding;
out vec4 v_backdropBorderColor;
out float v_backdropBorderWidth;
out float v_backdropCornerRadius;
out float v_backdropArea;
`.concat(ec(r,o,"out"),`

`).concat(it,`
`).concat(Dt,`
`).concat(ra,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(i.fetchCode,`
`).concat(i.varyingAssignments,`

  // Node data: (x, y, size, shapeId). shapeId (global) is forwarded to the
  // fragment shader, which keeps the shape SDF for the outline.
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;
  float shapeId = nodeData.w;

  // Per-node rotation alignment (0 = viewport, 1 = graph). nodeRotation drives
  // the fragment's shape outline; labelRotation turns the label box with camera.
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;
  v_nodeRotation = nodeRotation;

  `).concat(Ji,`
  // CSS pixel attributes are multiplied by u_pixelRatio to match nodeRadiusPixels,
  // which is already in physical pixels (nodeRadiusNDC * u_resolution.x / 2.0).
  float padding = a_backdropPadding * u_pixelRatio;
  float shadowBlur = a_backdropShadowBlur * u_pixelRatio;
  // Unpack a_backdropExtra: [borderWidth, cornerRadius, labelPadding, area]
  float borderWidth = a_backdropExtra.x * u_pixelRatio;
  float cornerRadius = a_backdropExtra.y * u_pixelRatio;
  float labelPad = a_backdropExtra.z * u_pixelRatio;
  float backdropArea = a_backdropExtra.w;
  // Use 2x shadowBlur so the Gaussian fully decays before the quad edge
  float totalExpansion = shadowBlur * 2.0 + borderWidth;
  float enlargedRadius = nodeRadiusPixels + padding;

  // Circumscribed radius for the quad bounds. Non-circular shapes reach past
  // their inradius out to their circumradius (= enlargedRadius / inradiusFactor),
  // in any direction once rotated. The axis-aligned quad must contain that, or
  // the fill/shadow gets clipped (square corners, triangle tip, etc.).
  `).concat(s,`
  float boundRadius = enlargedRadius / inradiusFactor;

  // Apply zoom-dependent label size scaling
  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Only apply labelPad when a label is actually present
  float effectiveLabelPad = labelW > 0.0 ? labelPad : 0.0;
  vec2 labelHalfSize = vec2(labelW * 0.5 + effectiveLabelPad, labelH * 0.5 + effectiveLabelPad);
  vec2 labelOffset = vec2(0.0);

  // Effective label angle: intrinsic angle plus the camera angle when the label
  // is graph-aligned, so the box orbits the node in lockstep with the frame-pass.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 snapDelta = vec2(0.0);

  if (labelW > 0.0) {
    // labelW > 0.0 means this node's label is displayed, so the frame-pass wrote
    // its edge distance this frame.
    float edgeDistPixels = nodeRadiusPixels * readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;
    // labelMargin matches the label shader's margin (gap from node edge to text)
    float labelStart = edgeDistPixels + labelMargin;
    // Above/below center on the actual glyph height, not the font line box, so
    // the box stays aligned with the rendered text (matches labelBoxCenter()).
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;

    // Snap node center to pixel grid so label/backdrop/attachment move as a unit
    vec2 nodeScreen = vec2(
      (nodeClip.x + 1.0) * u_resolution.x,
      (1.0 - nodeClip.y) * u_resolution.y
    ) * 0.5;
    snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

    if (a_positionMode < 0.5) {
      // Right: box spans from node center to text end + padding
      float boxRightEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(boxRightEdge * 0.5, 0.0);
      labelHalfSize.x = boxRightEdge * 0.5;
    } else if (a_positionMode < 1.5) {
      // Left: mirror of right
      float boxLeftEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(-boxLeftEdge * 0.5, 0.0);
      labelHalfSize.x = boxLeftEdge * 0.5;
    } else if (a_positionMode < 2.5) {
      // Above: text bottom at labelStart, centered horizontally
      labelOffset = vec2(0.0, -(labelStart + textHalf));
    } else if (a_positionMode < 3.5) {
      // Below: text top at labelStart, centered horizontally
      labelOffset = vec2(0.0, labelStart + textHalf);
    }
    // over (>=4): labelOffset stays (0,0) \u2014 text centered on the node.

    // The attachment-cover shift is in label space (like the attachment itself),
    // so rotate it together with the position offset \u2014 otherwise the box drifts
    // off the attachment as the label angle grows.
    labelOffset = labelRotMat * (labelOffset + a_labelBoxOffset * zoomScale * u_pixelRatio);
  }

  // For node-only mode, zero out label dimensions
  if (backdropArea > 0.5 && backdropArea < 1.5) {
    labelHalfSize = vec2(0.0);
    labelOffset = vec2(0.0);
  }

  vec2 minBound, maxBound;

  bool hasLabelBounds = labelW > 0.0 && (backdropArea > 1.5 || backdropArea < 0.5);

  if (hasLabelBounds) {
    // Union with label bounds (area=both) or label-only bounds (area=label)
    vec2 labelMin, labelMax;

    if (a_labelAngle != 0.0) {
      vec2 corner1 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, -labelHalfSize.y);
      vec2 corner2 = labelOffset + labelRotMat * vec2(labelHalfSize.x, -labelHalfSize.y);
      vec2 corner3 = labelOffset + labelRotMat * vec2(labelHalfSize.x, labelHalfSize.y);
      vec2 corner4 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, labelHalfSize.y);
      labelMin = min(min(corner1, corner2), min(corner3, corner4));
      labelMax = max(max(corner1, corner2), max(corner3, corner4));
    } else {
      labelMin = labelOffset - labelHalfSize;
      labelMax = labelOffset + labelHalfSize;
    }

    if (backdropArea > 1.5) {
      // Label-only: bounds from label rect only
      minBound = labelMin - totalExpansion;
      maxBound = labelMax + totalExpansion;
    } else {
      // Both: union of node + label
      minBound = min(-vec2(boundRadius), labelMin) - totalExpansion;
      maxBound = max(vec2(boundRadius), labelMax) + totalExpansion;
    }
  } else {
    // Node-only or no visible label
    float totalRadius = boundRadius + totalExpansion;
    minBound = -vec2(totalRadius);
    maxBound = vec2(totalRadius);
  }

  vec2 quadSize = maxBound - minBound;
  vec2 quadCenter = (minBound + maxBound) * 0.5;

  vec2 localPos = quadCenter + a_quadCorner * quadSize * 0.5 + snapDelta;
  vec2 ndcOffset = localPos * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);

  v_uv = localPos;
  v_nodeCenter = vec2(0.0);
  v_nodeRadius = nodeRadiusPixels;
  v_labelCenter = labelOffset;
  v_labelHalfSize = labelHalfSize;
  v_aaWidth = 1.0;
  v_shapeId = shapeId;
  v_labelAngle = labelAngle;
  v_backdropColor = a_backdropColor;
  v_backdropShadowColor = a_backdropShadowColor;
  v_backdropShadowBlur = a_backdropShadowBlur;
  v_backdropPadding = a_backdropPadding;
  v_backdropBorderColor = a_backdropBorderColor;
  v_backdropBorderWidth = borderWidth;
  v_backdropCornerRadius = cornerRadius;
  v_backdropArea = backdropArea;
}
`);return l}function ac(e){var t=e.shapes,a=e.layers,r=e.shapeGlobalIds,o=dn(t),n=$a(t).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),i=function(f){return Or(f,"nodeUV","1.0")},s;if(t.length===1)s="float nodeSdfNormalized = ".concat(i(t[0]),";");else{var l=t.map(function(h,f){var p=r?r[f]:f;return"    case ".concat(p,": nodeSdfNormalized = ").concat(i(h),"; break;")}).join(`
`),d=i(t[0]);s=`float nodeSdfNormalized;
  int shapeId = int(v_shapeId);
  switch (shapeId) {
`.concat(l,`
    default: nodeSdfNormalized = `).concat(d,`;
  }`)}var u=`float effectiveRadius = max(enlargedRadius - cornerRadius, 0.01);
  float ca = u_cameraAngle * v_nodeRotation;
  float ca_c = cos(ca);
  float ca_s = sin(ca);
  vec2 rotatedScreenUV = mat2(ca_c, -ca_s, ca_s, ca_c) * screenUV;
  vec2 nodeUV = vec2(rotatedScreenUV.x, -rotatedScreenUV.y) / effectiveRadius;`,c=`#version 300 es
precision highp float;

in vec2 v_uv;
in vec2 v_nodeCenter;
in float v_nodeRadius;
in vec2 v_labelCenter;
in vec2 v_labelHalfSize;
in float v_aaWidth;
in float v_shapeId;
in float v_nodeRotation;
in float v_labelAngle;
in vec4 v_backdropColor;
in vec4 v_backdropShadowColor;
in float v_backdropShadowBlur;
in float v_backdropPadding;
in vec4 v_backdropBorderColor;
in float v_backdropBorderWidth;
in float v_backdropCornerRadius;
in float v_backdropArea;
`.concat(ec(t,a,"in"),`

uniform float u_cameraAngle;
`).concat(n,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(o,`
`).concat(Wu,`
`).concat($u,`
`).concat(Hu,`
`).concat(qu,`

void main() {
  vec4 backdropColor = v_backdropColor;
  vec4 shadowColor = v_backdropShadowColor;
  float shadowBlur = v_backdropShadowBlur;
  float padding = v_backdropPadding;
  vec4 borderColor = v_backdropBorderColor;
  float borderWidth = v_backdropBorderWidth;
  float cornerRadius = v_backdropCornerRadius;

  float enlargedRadius = v_nodeRadius + padding;
  vec2 screenUV = v_uv - v_nodeCenter;
  `).concat(u,`

  // Query the correct shape SDF based on shapeId
  `).concat(s,`
  float nodeSdfPixels = nodeSdfNormalized * effectiveRadius - cornerRadius;

  // Label SDF with optional corner radius and rotation
  float labelSdfPixels;
  if (v_labelHalfSize.x > 0.0) {
    vec2 labelP = v_uv - v_labelCenter;
    labelSdfPixels = sdfRoundedRotatedBox(labelP, v_labelHalfSize, v_labelAngle, cornerRadius);
  } else {
    labelSdfPixels = 10000.0;
  }

  // Select area: 0=both, 1=node, 2=label
  float combinedSdf;
  if (v_backdropArea > 1.5) {
    combinedSdf = labelSdfPixels;
  } else if (v_backdropArea > 0.5) {
    combinedSdf = nodeSdfPixels;
  } else {
    combinedSdf = min(nodeSdfPixels, labelSdfPixels);
  }

  // Fill + border composite
  float outerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf);
  vec4 background;
  if (borderWidth > 0.5) {
    float innerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf + borderWidth);
    float fillAlpha = innerEdge * backdropColor.a;
    vec4 fill = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
    float borderAlpha = (outerEdge - innerEdge) * borderColor.a;
    vec4 border = vec4(borderColor.rgb * borderAlpha, borderAlpha);
    background = fill + border * (1.0 - fill.a);
  } else {
    float fillAlpha = outerEdge * backdropColor.a;
    background = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
  }

  // Gaussian-like shadow falloff (mimics canvas shadowBlur)
  vec4 shadow = vec4(0.0);
  float sigma = shadowBlur / 2.5;
  if (sigma > 0.001) {
    float shadowDist = max(0.0, combinedSdf);
    float shadowAlpha = exp(-(shadowDist * shadowDist) / (2.0 * sigma * sigma)) * shadowColor.a;
    shadow = vec4(shadowColor.rgb * shadowAlpha, shadowAlpha);
  }

  fragColor = background + shadow * (1.0 - background.a);
  fragPicking = vec4(0.0);
}
`);return c}function rc(e){var t=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],a=G($a(e)),r;try{for(a.s();!(r=a.n()).done;){var o=r.value;t.includes(o.name)||t.push(o.name)}}catch(n){a.e(n)}finally{a.f()}return t}function oc(e){return{vertexShader:tc(e),fragmentShader:ac(e),uniforms:rc(e.shapes)}}function nc(e,t,a,r){var o,n,i=r.label,s=i===void 0?{}:i,l=r.shapes,d=r.layers,u=r.getAttributeTexture,c=r.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var h=(o=s.margin)!==null&&o!==void 0?o:5,f=(n=s.zoomToLabelSizeRatioFunction)!==null&&n!==void 0?n:function(){return 1},p={shapes:l,layers:d,shapeGlobalIds:c},v=oc(p),g=(function(m){function x(){var b;Q(this,x);for(var w=arguments.length,y=new Array(w),_=0;_<w;_++)y[_]=arguments[_];return b=fe(this,x,[].concat(y)),T(b,"totalBackdropCount",0),T(b,"bufferCapacity",0),b}return he(x,m),J(x,[{key:"getDefinition",value:function(){var w=WebGL2RenderingContext,y=w.FLOAT,_=w.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:v.vertexShader,FRAGMENT_SHADER_SOURCE:v.fragmentShader,METHOD:_,UNIFORMS:v.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelAngle",size:1,type:y},{name:"a_backdropColor",size:4,type:y},{name:"a_backdropShadowColor",size:4,type:y},{name:"a_backdropShadowBlur",size:1,type:y},{name:"a_backdropPadding",size:1,type:y},{name:"a_backdropBorderColor",size:4,type:y},{name:"a_backdropExtra",size:4,type:y},{name:"a_labelBoxOffset",size:2,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(w,y){var _=this.floats,E=this.STRIDE,A=w*E;_[A++]=y.nodeIndex,_[A++]=y.labelWidth,_[A++]=y.labelHeight,_[A++]=y.textHeight,_[A++]=ta[y.position],_[A++]=y.labelAngle,_[A++]=y.backdropColor[0],_[A++]=y.backdropColor[1],_[A++]=y.backdropColor[2],_[A++]=y.backdropColor[3],_[A++]=y.backdropShadowColor[0],_[A++]=y.backdropShadowColor[1],_[A++]=y.backdropShadowColor[2],_[A++]=y.backdropShadowColor[3],_[A++]=y.backdropShadowBlur,_[A++]=y.backdropPadding,_[A++]=y.backdropBorderColor[0],_[A++]=y.backdropBorderColor[1],_[A++]=y.backdropBorderColor[2],_[A++]=y.backdropBorderColor[3],_[A++]=y.backdropBorderWidth,_[A++]=y.backdropCornerRadius,_[A++]=y.backdropLabelPadding,_[A++]=y.backdropArea,_[A++]=y.labelBoxOffset[0],_[A++]=y.labelBoxOffset[1]}},{key:"setUniforms",value:function(w,y){var _=y.gl,E=y.uniformLocations;_.uniformMatrix3fv(E.u_matrix,!1,w.matrix),_.uniform1f(E.u_sizeRatio,w.sizeRatio),_.uniform1f(E.u_correctionRatio,w.correctionRatio),_.uniform1f(E.u_cameraAngle,w.cameraAngle),_.uniform2f(E.u_resolution,w.width*w.pixelRatio,w.height*w.pixelRatio),_.uniform1f(E.u_pixelRatio,w.pixelRatio),_.uniform1f(E.u_labelMargin,x.labelMargin),_.uniform1f(E.u_zoomLabelSizeRatio,1/f(w.zoomRatio)),_.uniform1f(E.u_labelPixelSnapping,w.labelPixelSnapping),_.uniform1i(E.u_nodeDataTexture,w.nodeDataTextureUnit),_.uniform1i(E.u_nodeDataTextureWidth,w.nodeDataTextureWidth),_.uniform1i(E.u_nodeFrameTexture,w.nodeFrameTextureUnit),_.uniform1i(E.u_nodeFrameTextureWidth,w.nodeFrameTextureWidth);var A=u();E.u_layerAttributeTexture&&A&&(A.bind(Lt),_.uniform1i(E.u_layerAttributeTexture,Lt),_.uniform1i(E.u_layerAttributeTextureWidth,A.getTextureWidth()),_.uniform1i(E.u_layerAttributeTexelsPerNode,A.getTexelsPerItem()));var P=G($a(l)),L;try{for(P.s();!(L=P.n()).done;){var F=L.value;this.setTypedUniform(F,y)}}catch(R){P.e(R)}finally{P.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(w,y){var _=y.gl;this.totalBackdropCount!==0&&(this.isInstanced?_.drawArraysInstanced(w,0,this.VERTICES,this.totalBackdropCount):_.drawArrays(w,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(w){this.totalBackdropCount=w,w>this.bufferCapacity&&(this.bufferCapacity=Math.max(w,Math.ceil(this.bufferCapacity*1.5)||10),ye(x,"reallocate",this,3)([this.bufferCapacity]))}}])})(st);return T(g,"labelMargin",h),new g(e,t,a)}var rs=(function(e){function t(){var a;Q(this,t);for(var r=arguments.length,o=new Array(r),n=0;n<r;n++)o[n]=arguments[n];return a=fe(this,t,[].concat(o)),T(a,"totalCharacterCount",0),T(a,"bufferCapacity",0),a}return he(t,e),J(t,[{key:"processLabel",value:function(r,o,n){if(n.hidden||!n.text)return 0;for(var i=n.text,s=i.length,l=0;l<s;l++){var d=i[l];this.processCharacter(o+l,n,d,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(r,o){var n=o.gl;this.totalCharacterCount!==0&&(this.isInstanced?n.drawArraysInstanced(r,0,this.VERTICES,this.totalCharacterCount):n.drawArrays(r,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(r){this.totalCharacterCount=r,r>this.bufferCapacity&&(this.bufferCapacity=Math.max(r,Math.ceil(this.bufferCapacity*1.5)||1e3),ye(t,"reallocate",this,3)([this.bufferCapacity]))}}])})(st);function eg(){var e=`#version 300 es

in float a_nodeIndex;
in vec4 a_id;
in vec4 a_color;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in float a_padding;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pickingPadding;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

out vec4 v_id;
out vec4 v_color;

`.concat(it,`
`).concat(Dt,`
`).concat(ra,`
`).concat(ts,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;

  // Shape-aware edge distance, read once from the shared frame texture.
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  `).concat(Ji,`

  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;
#ifdef PICKING_MODE
  float padding = u_pickingPadding * u_pixelRatio;
#else
  float padding = a_padding * u_pixelRatio;
#endif

  if (labelW <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    v_color = vec4(0.0);
    return;
  }

  vec2 labelHalfSize = vec2(labelW * 0.5 + padding, labelH * 0.5 + padding);
  vec2 labelOffset = vec2(0.0);

  // Graph-aligned labels add the camera angle so the rect orbits with the text.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;
    // Box center uses the text half-size; the padding expands the quad below.
    labelOffset = labelRotMat * labelBoxCenter(a_positionMode, labelStart, vec2(labelW * 0.5, labelH * 0.5), textHalf);
  }

  // Rotate the rect with the label so it stays aligned with the (rotated) text.
  vec2 localPos = labelOffset + labelRotMat * (a_quadCorner * labelHalfSize);
  vec2 ndcOffset = (localPos + snapDelta) * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);
  v_id = a_id;
  v_color = a_color;
}
`);return e}var tg=`#version 300 es
precision highp float;

in vec4 v_id;
in vec4 v_color;

out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    fragColor = v_id;
  #else
    if (v_color.a <= 0.0) discard;
    // v_color is non-premultiplied RGBA (0-1); convert to premultiplied for blending
    fragColor = vec4(v_color.rgb * v_color.a, v_color.a);
  #endif
}
`;function ag(e,t,a,r){var o,n,i=r.label,s=i===void 0?{}:i,l=(o=s.margin)!==null&&o!==void 0?o:aa,d=(n=s.zoomToLabelSizeRatioFunction)!==null&&n!==void 0?n:function(){return 1},u=eg(),c=(function(h){function f(){var p;Q(this,f);for(var v=arguments.length,g=new Array(v),m=0;m<v;m++)g[m]=arguments[m];return p=fe(this,f,[].concat(g)),T(p,"totalCount",0),T(p,"bufferCapacity",0),p}return he(f,h),J(f,[{key:"getDefinition",value:function(){var v=WebGL2RenderingContext,g=v.FLOAT,m=v.UNSIGNED_BYTE,x=v.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:tg,METHOD:x,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:g},{name:"a_id",size:4,type:m,normalized:!0},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_labelWidth",size:1,type:g},{name:"a_labelHeight",size:1,type:g},{name:"a_textHeight",size:1,type:g},{name:"a_positionMode",size:1,type:g},{name:"a_labelAngle",size:1,type:g},{name:"a_padding",size:1,type:g}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:g}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(v,g){var m=this.floats,x=this.ints,b=v*this.STRIDE;m[b++]=g.nodeIndex,x[b++]=g.id,m[b++]=g.color,m[b++]=g.labelWidth,m[b++]=g.labelHeight,m[b++]=g.textHeight,m[b++]=g.positionMode,m[b++]=g.labelAngle,m[b++]=g.padding}},{key:"setUniforms",value:function(v,g){var m=g.gl,x=g.uniformLocations;m.uniformMatrix3fv(x.u_matrix,!1,v.matrix),m.uniform1f(x.u_sizeRatio,v.sizeRatio),m.uniform1f(x.u_correctionRatio,v.correctionRatio),m.uniform1f(x.u_cameraAngle,v.cameraAngle),m.uniform2f(x.u_resolution,v.width*v.pixelRatio,v.height*v.pixelRatio),m.uniform1f(x.u_pixelRatio,v.pixelRatio),m.uniform1f(x.u_labelMargin,f.labelMargin),m.uniform1f(x.u_zoomLabelSizeRatio,1/d(v.zoomRatio)),m.uniform1f(x.u_labelPixelSnapping,v.labelPixelSnapping),m.uniform1f(x.u_pickingPadding,v.labelPickingPadding),m.uniform1i(x.u_nodeDataTexture,v.nodeDataTextureUnit),m.uniform1i(x.u_nodeDataTextureWidth,v.nodeDataTextureWidth),m.uniform1i(x.u_nodeFrameTexture,v.nodeFrameTextureUnit),m.uniform1i(x.u_nodeFrameTextureWidth,v.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(v,g){var m=g.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(v){this.totalCount=v,v>this.bufferCapacity&&(this.bufferCapacity=Math.max(v,Math.ceil(this.bufferCapacity*1.5)||10),ye(f,"reallocate",this,3)([this.bufferCapacity]))}}])})(st);return T(c,"labelMargin",l),new c(e,t,a)}var nt={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},zr=2,Mr=1e20;function rg(e,t,a,r,o){var n=e+o*4,i=document.createElement("canvas");i.width=n,i.height=n;var s=i.getContext("2d",{willReadFrequently:!0});return s.font="".concat(r," ").concat(a," ").concat(e,"px ").concat(t),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:n,gridOuter:new Float64Array(n*n),gridInner:new Float64Array(n*n),f:new Float64Array(n),z:new Float64Array(n+1),v:new Uint16Array(n)}}function og(e,t,a,r,o){var n=e.ctx,i=e.canvasSize,s=n.measureText(t),l=s.width,d=s.actualBoundingBoxAscent,u=s.actualBoundingBoxDescent,c=s.actualBoundingBoxLeft,h=s.actualBoundingBoxRight,f=Math.ceil(d),p=Math.ceil(c),v=Math.max(0,Math.min(i-a,Math.ceil(c)+Math.ceil(h))),g=Math.min(i-a,f+Math.ceil(u)),m=v+2*a,x=g+2*a,b=Math.max(m*x,0),w=new Uint8ClampedArray(b),y={data:w,width:m,height:x,glyphWidth:v,glyphHeight:g,glyphTop:f,glyphLeft:p,glyphAdvance:l};if(v===0||g===0)return y;var _=e.gridInner,E=e.gridOuter;n.clearRect(a,a,v,g),n.fillText(t,a+p,a+f);var A=n.getImageData(a,a,v,g);E.fill(Mr,0,b),_.fill(0,0,b);for(var P=0;P<g;P++)for(var L=0;L<v;L++){var F=A.data[4*(P*v+L)+3]/255;if(F!==0){var R=(P+a)*m+L+a;if(F===1)E[R]=0,_[R]=Mr;else{var M=.5-F;E[R]=M>0?M*M:0,_[R]=M<0?M*M:0}}}Ru(E,0,0,m,x,m,e.f,e.v,e.z),Ru(_,a,a,v,g,m,e.f,e.v,e.z);for(var D=0;D<b;D++){var z=Math.sqrt(E[D])-Math.sqrt(_[D]);w[D]=Math.round(255-255*(z/r+o))}return y}function Ru(e,t,a,r,o,n,i,s,l){for(var d=t;d<t+r;d++)Du(e,a*n+d,n,o,i,s,l);for(var u=a;u<a+o;u++)Du(e,u*n+t,1,r,i,s,l)}function Du(e,t,a,r,o,n,i){n[0]=0,i[0]=-Mr,i[1]=Mr,o[0]=e[t];for(var s=1,l=0,d=0;s<r;s++){o[s]=e[t+s*a];var u=s*s;do{var c=n[l];d=(o[s]-o[c]+u-c*c)/(s-c)/2}while(d<=i[l]&&--l>-1);l++,n[l]=s,i[l]=d,i[l+1]=Mr}for(var h=0,f=0;h<r;h++){for(;i[f+1]<h;)f++;var p=n[f],v=h-p;e[t+h*a]=o[p]+v*v}}var ea=(function(e){function t(){var a,r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Q(this,t),a=fe(this,t),T(a,"fonts",new Map),T(a,"textures",[]),T(a,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),T(a,"pendingGlyphs",[]),T(a,"debounceTimer",null),a.options=W(W({},nt),r),a.canvas=document.createElement("canvas"),a.canvas.width=a.options.maxTextureSize,a.canvas.height=a.options.maxTextureSize,a.ctx=a.canvas.getContext("2d",{willReadFrequently:!0}),a.measureCanvas=document.createElement("canvas"),a.measureCtx=a.measureCanvas.getContext("2d"),a.textures.push(a.ctx.getImageData(0,0,1,1)),a}return he(t,e),J(t,[{key:"getFontKey",value:function(r){return"".concat(r.family,"-").concat(r.weight,"-").concat(r.style)}},{key:"registerFont",value:function(r){var o=this.getFontKey(r);if(this.fonts.has(o))return o;var n=rg(this.options.fontSize,r.family,r.weight,r.style,this.options.buffer);return this.fonts.set(o,{descriptor:r,generator:n,glyphs:new Map}),o}},{key:"ensureGlyphs",value:function(r,o){var n=this.fonts.get(o);if(!n)throw new Error('Font "'.concat(o,'" is not registered. Call registerFont() first.'));var i=!1,s=G(r),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,u=d.codePointAt(0);u!==void 0&&(n.glyphs.has(u)||(this.pendingGlyphs.push({fontKey:o,charCode:u}),i=!0))}}catch(c){s.e(c)}finally{s.f()}i&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(r,o){var n=this.fonts.get(o);if(!n)throw new Error('Font "'.concat(o,'" is not registered.'));var i=n.descriptor,s=i.family,l=i.weight,d=i.style;return this.measureCtx.font="".concat(d," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(r).width}},{key:"getGlyph",value:function(r,o){var n=this.fonts.get(o);if(n)return n.glyphs.get(r)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var r=0,o=G(this.fonts.values()),n;try{for(o.s();!(n=o.n()).done;){var i=n.value;r+=i.glyphs.size}}catch(s){o.e(s)}finally{o.f()}return r}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var r=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){r.debounceTimer=null,r.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var r=this.options,o=r.maxTextureSize,n=r.buffer,i=r.radius,s=r.cutoff,l=G(this.pendingGlyphs),d;try{for(l.s();!(d=l.n()).done;){var u=d.value,c=u.fontKey,h=u.charCode,f=this.fonts.get(c);if(!(!f||f.glyphs.has(h))){var p=String.fromCodePoint(h),v=og(f.generator,p,n,i,s),g=v.width,m=v.height;this.cursor.x+g+zr>o&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+zr,this.cursor.rowHeight=0),this.cursor.y+m+zr>o&&(this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,o,o));for(var x=v.data,b=new Uint8ClampedArray(g*m*4),w=0;w<x.length;w++){var y=w*4;b[y]=255,b[y+1]=255,b[y+2]=255,b[y+3]=x[w]}var _=new ImageData(b,g,m);this.ctx.putImageData(_,this.cursor.x,this.cursor.y);var E={charCode:h,width:v.glyphWidth,height:v.glyphHeight,bearingX:-v.glyphLeft-n,bearingY:v.glyphTop+n,advance:v.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:g,atlasHeight:m,atlasIndex:this.cursor.atlasIndex};f.glyphs.set(h,E),this.cursor.x+=g+zr,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,m)}}}catch(A){l.e(A)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(t.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var r=this.options.maxTextureSize,o=this.cursor.y>0||this.cursor.rowHeight>0,n=Math.min(r,Math.max(this.cursor.x,o?r:1)),i=Math.min(r,this.cursor.y+this.cursor.rowHeight+zr),s=this.ctx.getImageData(0,0,n,i);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(zu.EventEmitter);T(ea,"ATLAS_UPDATED_EVENT","atlasUpdated");var ng=nt.fontSize;function ic(){var e=`  // -------------------------------------------------------------------------
  // Step 3: Calculate position offset from the shared edge distance
  // -------------------------------------------------------------------------
  vec2 positionOffset = vec2(0.0);

  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    float boundaryDistPixels = nodeRadiusPixels * edgeDist;
    positionOffset = screenDir * (boundaryDistPixels + margin);
  }`,t=`#version 300 es

// ============================================================================
// Attributes
// ============================================================================

// Per-character (instanced)
in float a_nodeIndex;        // Index into node data texture
in vec2 a_charOffset;        // Character offset from label origin (pixels)
in vec2 a_charSize;          // Character dimensions (pixels)
in vec4 a_texCoords;         // Atlas coords: (x, y, width, height) in pixels
in vec4 a_color;             // Text color (RGBA)
in float a_margin;           // Gap between node edge and label (pixels)
in float a_positionMode;     // Position: 0=right, 1=left, 2=above, 3=below, 4=over
in float a_labelWidth;       // Total label width (pixels)
in float a_labelHeight;      // Label height (pixels)
in float a_verticalCenter;   // Vertical center offset from baseline (pixels)
in float a_textHeight;       // Actual text height: maxAscent + maxDescent (pixels)
in float a_labelAngle;       // Label rotation angle (radians)

// Per-vertex (constant quad corners)
in vec2 a_quadCorner;        // Quad corner: [-1,-1], [1,-1], [-1,1], [1,1]

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pixelRatio;

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
out float v_fontScale;

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float ATLAS_FONT_SIZE = `.concat(re(ng),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(it,`
`).concat(Dt,`
`).concat(ra,`
`).concat(es,`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Step 0: Fetch node data + shared edge distance from textures
  // -------------------------------------------------------------------------
  // Node-data texture format: vec4(x, y, size, shapeId)
  // 2D texture layout: texCoord = (index % width, index / width)
  int nodeIdx = int(a_nodeIndex);
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_anchorPosition = nodeData.xy;
  float a_nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; the label just reads the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  // Apply zoom-dependent label size scaling
  // Positional values are in CSS pixels; multiply by u_pixelRatio to convert to
  // physical pixels, which is what the NDC conversion (/ u_resolution) expects.
  float zoomScale = u_zoomLabelSizeRatio;
  float margin = a_margin * zoomScale * u_pixelRatio;
  vec2 charOffset = a_charOffset * zoomScale * u_pixelRatio;
  vec2 charSize = a_charSize * zoomScale * u_pixelRatio;
  float labelWidth = a_labelWidth * zoomScale * u_pixelRatio;
  float labelHeight = a_labelHeight * zoomScale;

  // Font scale: ratio of CSS label size to the base atlas font size.
  // Divided by u_pixelRatio because the atlas is generated at ATLAS_FONT_SIZE * pixelRatio,
  // which cancels out the u_pixelRatio in the fragment shader's gamma formula and keeps
  // the anti-aliasing band width consistent across pixel densities.
  v_fontScale = a_labelHeight * zoomScale / (ATLAS_FONT_SIZE * u_pixelRatio);

  // -------------------------------------------------------------------------
  // Step 1: Transform node position to clip space
  // -------------------------------------------------------------------------
  vec3 anchorClip = u_matrix * vec3(a_anchorPosition, 1.0);

  // -------------------------------------------------------------------------
  // Step 2: Convert node size to screen pixels
  // -------------------------------------------------------------------------
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = a_nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
  float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;

`).concat(e,`

  // -------------------------------------------------------------------------
  // Step 4: Calculate final vertex position
  // -------------------------------------------------------------------------
  vec2 cornerOffset = (a_quadCorner + 1.0) * 0.5;
  vec2 charPixelPos = positionOffset + charOffset + cornerOffset * charSize;

  // Apply text alignment based on position mode
  float verticalCenter = a_verticalCenter * zoomScale * u_pixelRatio;
  float textHeight = a_textHeight * zoomScale * u_pixelRatio;
  float baselineToDescent = textHeight / 2.0 - verticalCenter;
  float baselineToAscent = textHeight / 2.0 + verticalCenter;

  if (a_positionMode < 0.5) {
    // Right: vertically center
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 1.5) {
    // Left: right-align and vertically center
    charPixelPos.x -= labelWidth;
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 2.5) {
    // Above: center horizontally, bottom of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y -= baselineToDescent;
  } else if (a_positionMode < 3.5) {
    // Below: center horizontally, top of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += baselineToAscent;
  } else {
    // Over: center both
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += verticalCenter;
  }

  // Apply label angle rotation. Graph-aligned labels add the camera angle so the
  // whole label orbits the node in lockstep with the frame-pass edge distance.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);
  charPixelPos = labelRotMat * charPixelPos;

  // Snap node center to pixel grid so label/backdrop/attachment move as a unit
  vec2 nodeScreen = vec2(
    (anchorClip.x + 1.0) * u_resolution.x,
    (1.0 - anchorClip.y) * u_resolution.y
  ) * 0.5;
  charPixelPos += (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Convert to NDC (flip Y: screen Y-down -> clip Y-up)
  vec2 ndcOffset = vec2(charPixelPos.x, -charPixelPos.y) * 2.0 / u_resolution;
  gl_Position = vec4(anchorClip.xy + ndcOffset, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 5: Texture coordinates
  // -------------------------------------------------------------------------
  v_texCoord = (a_texCoords.xy + cornerOffset * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 6: Pass color
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
}
`);return t}function sc(){var e=`#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
in float v_fontScale;

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
    // Sample SDF value from atlas (high = inside glyph, low = outside)
    float sdfValue = texture(u_atlas, v_texCoord).a;

    // Edge threshold: 1.0 - cutoff = 0.75 for default cutoff=0.25
    // This is where the glyph edge is located in the SDF
    float edgeThreshold = 1.0 - u_sdfBuffer;

    // Gamma controls the anti-aliasing band width.
    // Scale inversely with font scale so small labels get a wider AA band
    // (smoother) and large labels get a tighter band (sharper).
    float gamma = u_gamma / (u_pixelRatio * v_fontScale);

    // Pure gamma-based anti-aliasing using smoothstep
    // The AA band extends from (threshold - gamma) to (threshold + gamma)
    float alpha = smoothstep(edgeThreshold - gamma, edgeThreshold + gamma, sdfValue);

    // Premultiplied alpha output for correct blending
    float finalAlpha = v_color.a * alpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  #endif
}
`;return e}function lc(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function dc(){return{vertexShader:ic(),fragmentShader:sc(),uniforms:lc()}}function uc(e,t,a,r){var o,n,i=r.label,s=i===void 0?{}:i,l=(o=s.margin)!==null&&o!==void 0?o:aa,d=(n=s.zoomToLabelSizeRatioFunction)!==null&&n!==void 0?n:function(){return 1},u=dc(),c=(function(h){function f(p,v,g){var m,x,b,w;if(Q(this,f),w=fe(this,f,[p,v,g]),T(w,"atlasTexture",null),T(w,"atlasNeedsUpdate",!1),T(w,"labelGlyphCache",new Map),w.atlasFontSize=nt.fontSize*Fr(),w.atlasManager=new ea({fontSize:w.atlasFontSize}),w.gamma=.025,w.sdfBuffer=nt.cutoff,w.atlasTexture=p.createTexture(),!w.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");p.bindTexture(p.TEXTURE_2D,w.atlasTexture),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.bindTexture(p.TEXTURE_2D,null),w.atlasManager.on(ea.ATLAS_UPDATED_EVENT,function(){w.atlasNeedsUpdate=!0});var y={family:((m=s.font)===null||m===void 0?void 0:m.family)||"sans-serif",weight:((x=s.font)===null||x===void 0?void 0:x.weight)||"normal",style:((b=s.font)===null||b===void 0?void 0:b.style)||"normal"};return w.defaultFontKey=w.atlasManager.registerFont(y),w}return he(f,h),J(f,[{key:"getDefinition",value:function(){var v=WebGL2RenderingContext,g=v.FLOAT,m=v.UNSIGNED_BYTE,x=v.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u.vertexShader,FRAGMENT_SHADER_SOURCE:u.fragmentShader,METHOD:x,UNIFORMS:u.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:g},{name:"a_charOffset",size:2,type:g},{name:"a_charSize",size:2,type:g},{name:"a_texCoords",size:4,type:g},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_margin",size:1,type:g},{name:"a_positionMode",size:1,type:g},{name:"a_labelWidth",size:1,type:g},{name:"a_labelHeight",size:1,type:g},{name:"a_verticalCenter",size:1,type:g},{name:"a_textHeight",size:1,type:g},{name:"a_labelAngle",size:1,type:g}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:g}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(v,g){if(g.hidden||!g.text){this.labelGlyphCache.delete(v);return}var m=g.text,x=g.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,x);var b=[],w=[],y=0,_=0,E=0,A=G(m),P;try{for(A.s();!(P=A.n()).done;){var L=P.value,F=L.codePointAt(0);if(F===void 0){b.push(void 0),w.push(y);continue}var R=this.atlasManager.getGlyph(F,x);b.push(R),w.push(y),R&&(y+=R.advance,_=Math.max(_,R.bearingY),E=Math.max(E,R.atlasHeight-R.bearingY))}}catch(M){A.e(M)}finally{A.f()}this.labelGlyphCache.set(v,{glyphs:b,xOffsets:w,totalWidth:y,totalHeight:_+E,verticalCenterOffset:(_-E)/2})}},{key:"processCharacter",value:function(v,g,m,x){var b=this.floats,w=this.STRIDE,y=v*w,_=this.labelGlyphCache.get(g.parentKey);if(!_||!_.glyphs[x]){for(var E=0;E<w;E++)b[y+E]=0;return}var A=_.glyphs[x],P=_.xOffsets[x],L=g.size/this.atlasFontSize,F=Ie(g.color),R=y;b[R++]=g.nodeIndex,b[R++]=(P+A.bearingX)*L,b[R++]=-A.bearingY*L,b[R++]=A.atlasWidth*L,b[R++]=A.atlasHeight*L,b[R++]=A.atlasX,b[R++]=A.atlasY,b[R++]=A.atlasWidth,b[R++]=A.atlasHeight,b[R++]=F,b[R++]=g.margin,b[R++]=ta[g.position],b[R++]=_.totalWidth*L,b[R++]=g.size,b[R++]=_.verticalCenterOffset*L,b[R++]=_.totalHeight*L,b[R++]=g.labelAngle}},{key:"processLabel",value:function(v,g,m){return this.prepareLabelGlyphs(v,m),ye(f,"processLabel",this,3)([v,g,m])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var v=this.normalProgram.gl,g=this.atlasManager.getTextures();if(g.length!==0){var m=g[0];v.bindTexture(v.TEXTURE_2D,this.atlasTexture),v.texImage2D(v.TEXTURE_2D,0,v.RGBA,m.width,m.height,0,v.RGBA,v.UNSIGNED_BYTE,m.data),v.bindTexture(v.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(v,g){var m=g.gl,x=g.uniformLocations;m.uniformMatrix3fv(x.u_matrix,!1,v.matrix),m.uniform1f(x.u_sizeRatio,v.sizeRatio),m.uniform1f(x.u_correctionRatio,v.correctionRatio),m.uniform1f(x.u_cameraAngle,v.cameraAngle),m.uniform2f(x.u_resolution,v.width*v.pixelRatio,v.height*v.pixelRatio);var b=this.atlasManager.getTextures();b.length>0?m.uniform2f(x.u_atlasSize,b[0].width,b[0].height):m.uniform2f(x.u_atlasSize,1,1),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.uniform1i(x.u_atlas,0),x.u_nodeDataTexture!==void 0&&m.uniform1i(x.u_nodeDataTexture,v.nodeDataTextureUnit),x.u_nodeDataTextureWidth!==void 0&&m.uniform1i(x.u_nodeDataTextureWidth,v.nodeDataTextureWidth),m.uniform1i(x.u_nodeFrameTexture,v.nodeFrameTextureUnit),m.uniform1i(x.u_nodeFrameTextureWidth,v.nodeFrameTextureWidth),m.uniform1f(x.u_gamma,this.gamma),m.uniform1f(x.u_sdfBuffer,this.sdfBuffer),m.uniform1f(x.u_pixelRatio,v.pixelRatio),m.uniform1f(x.u_zoomLabelSizeRatio,1/f.zoomToLabelSizeRatioFunction(v.zoomRatio)),m.uniform1f(x.u_labelPixelSnapping,v.labelPixelSnapping)}},{key:"renderProgram",value:function(v,g){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),ye(f,"renderProgram",this,3)([v,g])}},{key:"registerFont",value:function(v){var g=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",m=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:v,weight:g,style:m})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(v,g,m){var x=m||this.defaultFontKey;this.atlasManager.ensureGlyphs(v,x),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var b=0,w=0,y=0,_=G(v),E;try{for(_.s();!(E=_.n()).done;){var A=E.value,P=A.codePointAt(0);if(P!==void 0){var L=this.atlasManager.getGlyph(P,x);L&&(b+=L.advance,w=Math.max(w,L.bearingY),y=Math.max(y,L.atlasHeight-L.bearingY))}}}catch(R){_.e(R)}finally{_.f()}var F=g/this.atlasFontSize;return{width:b*F,height:g,textHeight:(w+y)*F}}},{key:"ensureGlyphsReady",value:function(v,g){var m=g||this.defaultFontKey,x=G(v),b;try{for(x.s();!(b=x.n()).done;){var w=b.value;this.atlasManager.ensureGlyphs(w,m)}}catch(y){x.e(y)}finally{x.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var v=this.normalProgram.gl;this.atlasTexture&&(v.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),ye(f,"kill",this,3)([])}}])})(rs);return T(c,"labelMargin",l),T(c,"zoomToLabelSizeRatioFunction",d),new c(e,t,a)}var ig=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function sg(e,t,a){var r=dn(e),o=$a(e).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),n=ju(e,a),i=n.code,s=n.multiShape,l=Ha(e,t),d=Object.keys(l.specs).map(function(p){return"float v_".concat(p,";")}).join(`
`),u=Oa(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),c=u.fetchCode,h=u.varyingAssignments,f=`#version 300 es
precision highp float;

uniform float u_cameraAngle;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;
`.concat(o,`

in float a_nodeIndex;     // node-data texture index (also the target frame texel)
in float a_positionMode;  // 0=right 1=left 2=above 3=below 4=over
in float a_labelAngle;    // intrinsic label angle (radians)

out float v_edgeDist;

// Shape attributes (plain globals: this pass is vertex-only)
`).concat(d,`

`).concat(it,`
`).concat(Dt,`
`).concat(r,`
`).concat(i,`
`).concat(es,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(c,`
`).concat(h,`
  `).concat(s?`// Multi-shape: the shape id lives in the node-data texture's .w channel:
  g_shapeId = int(readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).w);`:"// Single-shape mode, shape id not needed",`

  // Per-node rotation alignment (0 = viewport, 1 = graph).
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;

  // Effective angle: intrinsic (style-given) plus the camera angle when the label
  // is graph-aligned. The companions place the box at this same angle.
  float effectiveAngle = a_labelAngle - labelRotation * u_cameraAngle;

  // The "over" mode (4) sits on the node center, so it has no edge distance.
  float edgeDist = 0.0;
  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    // Rotate by the effective label angle. Inlined rather than via rotate2D()
    // because the shape SDFs (getShapeGLSLForShapes) already define that helper
    // for multi-shape programs, and redefining it would be a GLSL error.
    float ea_c = cos(effectiveAngle);
    float ea_s = sin(effectiveAngle);
    vec2 rotatedScreenDir = mat2(ea_c, -ea_s, ea_s, ea_c) * screenDir;
    // Screen (Y-down) -> SDF (Y-up).
    vec2 sdfDir = vec2(rotatedScreenDir.x, -rotatedScreenDir.y);
    // Counter-rotate into the shape's local frame for graph-aligned nodes, so the
    // boundary is queried against the shape's actual on-screen orientation.
    float nodeCa = -u_cameraAngle * nodeRotation;
    float nc = cos(nodeCa), ns = sin(nodeCa);
    sdfDir = mat2(nc, -ns, ns, nc) * sdfDir;
    edgeDist = findEdgeDistance(sdfDir, 1.0);
  }
  v_edgeDist = edgeDist;

  // Scatter to this node's texel center in the frame texture.
  float x = mod(a_nodeIndex, u_frameTextureWidth);
  float y = floor(a_nodeIndex / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return f}var os=(function(){function e(t,a){Q(this,e),T(this,"uniformLocations",{});var r=a.shapes,o=a.layers,n=a.shapeGlobalIds;if(r.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=t,this.shapeUniforms=$a(r),this.hasAttributeData=Object.keys(Ha(r,o).offsets).length>0,this.vertexShader=Ba(t,sg(r,o,n)),this.fragmentShader=Ga(t,ig),this.program=Ua(t,[this.vertexShader,this.fragmentShader]);var i=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(j(this.shapeUniforms.map(function(m){return m.name}))),s=G(i),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;this.uniformLocations[d]=t.getUniformLocation(this.program,d)}}catch(m){s.e(m)}finally{s.f()}var u=e.FLOATS_PER_POINT*4;this.vao=t.createVertexArray(),this.buffer=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buffer);var c=G([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),h;try{for(c.s();!(h=c.n()).done;){var f=oe(h.value,2),p=f[0],v=f[1],g=t.getAttribLocation(this.program,p);g>=0&&(t.enableVertexAttribArray(g),t.vertexAttribPointer(g,1,t.FLOAT,!1,u,v))}}catch(m){c.e(m)}finally{c.f()}t.bindVertexArray(null)}return J(e,[{key:"run",value:function(a,r,o,n,i){if(r!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,a.subarray(0,r*e.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(l.u_cameraAngle,n.cameraAngle),s.uniform1i(l.u_nodeDataTexture,n.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,n.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,o.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,o.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(Lt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Lt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,i.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,i.getTexelsPerItem()));var d=G(this.shapeUniforms),u;try{for(d.s();!(u=d.n()).done;){var c=u.value;as(s,this.uniformLocations[c.name],c)}}catch(h){d.e(h)}finally{d.f()}o.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var a=this.gl;a.deleteProgram(this.program),a.deleteShader(this.vertexShader),a.deleteShader(this.fragmentShader),a.deleteBuffer(this.buffer),a.deleteVertexArray(this.vao)}}])})();T(os,"FLOATS_PER_POINT",3);function ns(e,t,a,r,o){var n,i=r.label,s=i===void 0?{}:i,l=r.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var d={},u=[],c;l.forEach(function(E,A){var P=Nu(E);A===0&&(c=P),d[E.name]=A,u[A]=Wa(P)});var h=j(r.layers),f=Ki({shapes:l,layers:h,shapeGlobalIds:l.length>1?u:void 0,antialias:o}),p=uc(e,null,a,{label:s}),v=nc(e,null,a,{shapes:l,layers:h,getAttributeTexture:function(){return _.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?u:void 0}),g=ag(e,t,a,{label:s}),m=r.labelAttachments&&Object.keys(r.labelAttachments).length>0?Jm(e,null,a,{label:s}):null,x=new os(e,{shapes:l,layers:h,shapeGlobalIds:l.length>1?u:void 0}),b=gn(l,h),w=He(b),y=(n=(function(E){function A(P,L,F){var R;Q(this,A),R=fe(this,A,[P,L,F]),T(R,"layerLifecycles",new Map),T(R,"layersNeedingRegeneration",new Set),T(R,"attrDescriptors",[]),R._pickingBuffer=L;var M=y.layerTextures.get(P);M||(M=new hn(P,w),y.layerTextures.set(P,M)),R.layerAttributeTexture=M;var D=y.textureRefCounts.get(P)||0;y.textureRefCounts.set(P,D+1),R.packedAttributeData=new Float32Array(w.floatsPerItem),h.forEach(function(O,N){if(O.lifecycle){var S={gl:P,renderer:{refresh:function(){return F.refresh()}},getUniformLocation:function(H){return P.getUniformLocation(R.normalProgram.program,H)},requestShaderRegeneration:function(){R.layersNeedingRegeneration.add(N)},requestRefresh:function(){F.refresh()}},C=O.lifecycle(S);R.layerLifecycles.set(N,C)}}),R.layerLifecycles.forEach(function(O){var N;(N=O.init)===null||N===void 0||N.call(O)});var z=new Map;return R.layerLifecycles.forEach(function(O,N){O.getAttributeData&&z.set(N,O)}),R.attrDescriptors=pn(b,w,z),R}return he(A,E),J(A,[{key:"getDefinition",value:function(){var L=WebGL2RenderingContext,F=L.FLOAT,R=L.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:f.vertexShader,FRAGMENT_SHADER_SOURCE:f.fragmentShader,METHOD:R,UNIFORMS:f.uniforms,ATTRIBUTES:f.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:F}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var L=this;if(this.layersNeedingRegeneration.size!==0){h=h.map(function(N,S){if(L.layersNeedingRegeneration.has(S)){var C=L.layerLifecycles.get(S);if(C!=null&&C.regenerate){var I=C.regenerate();return W(W({},I),{},{lifecycle:N.lifecycle})}}return N}),this.layersNeedingRegeneration.clear(),f=Ki({shapes:l,layers:h,shapeGlobalIds:l.length>1?u:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var F=this.normalProgram.gl,R=this.normalProgram,M=R.program,D=R.buffer,z=R.vertexShader,O=R.fragmentShader;F.deleteProgram(M),F.deleteBuffer(D),F.deleteShader(z),F.deleteShader(O),this.normalProgram=this.getProgramInfo("normal",F,f.vertexShader,f.fragmentShader,this._pickingBuffer)}}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(L,F,R,M){var D=F*this.STRIDE;if(R.visibility==="hidden"){for(var z=D+this.STRIDE;D<z;D++)this.floats[D]=0;this.floats[F*this.STRIDE]=Xu;return}this.processVisibleItem(Zt(L),D,R,M)}},{key:"processVisibleItem",value:function(L,F,R,M){var D,z=this.floats,O=this.ints;if(z[F++]=M,O[F++]=L,z[F++]=(D=R.opacity)!==null&&D!==void 0?D:1,w.floatsPerItem!==0){var N=this.packedAttributeData;mn(this.attrDescriptors,R,N,R.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributesAtRow(M,N)}}},{key:"setUniforms",value:function(L,F){var R=this,M=F.gl,D=F.uniformLocations;D.u_matrix&&M.uniformMatrix3fv(D.u_matrix,!1,L.matrix),D.u_sizeRatio&&M.uniform1f(D.u_sizeRatio,L.sizeRatio),D.u_correctionRatio&&M.uniform1f(D.u_correctionRatio,L.correctionRatio),D.u_pickingPadding&&M.uniform1f(D.u_pickingPadding,L.nodePickingPadding),D.u_cameraAngle&&M.uniform1f(D.u_cameraAngle,L.cameraAngle),D.u_nodeDataTexture&&M.uniform1i(D.u_nodeDataTexture,L.nodeDataTextureUnit),D.u_nodeDataTextureWidth&&M.uniform1i(D.u_nodeDataTextureWidth,L.nodeDataTextureWidth),D.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(Lt),M.uniform1i(D.u_layerAttributeTexture,Lt)),D.u_layerAttributeTextureWidth&&M.uniform1i(D.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),D.u_layerAttributeTexelsPerNode&&M.uniform1i(D.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(z){z.uniforms.forEach(function(O){R.setTypedUniform(O,F)})}),h.forEach(function(z){z.uniforms.forEach(function(O){R.setTypedUniform(O,F)})})}},{key:"render",value:function(L,F,R){this.maybeRegenerateShaders(),ye(A,"render",this,3)([L,F,R])}},{key:"renderProgram",value:function(L,F){var R=F.gl,M=F.program;R.useProgram(M),F===this.normalProgram&&this.layerLifecycles.forEach(function(D){var z;(z=D.beforeRender)===null||z===void 0||z.call(D)}),ye(A,"renderProgram",this,3)([L,F])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(R){var M;(M=R.kill)===null||M===void 0||M.call(R)}),this.layerLifecycles.clear();var L=this.normalProgram.gl,F=(y.textureRefCounts.get(L)||1)-1;F<=0?(this.layerAttributeTexture.kill(),y.layerTextures.delete(L),y.textureRefCounts.delete(L)):y.textureRefCounts.set(L,F),ye(A,"kill",this,3)([])}}])})(st),T(n,"layerTextures",new WeakMap),T(n,"textureRefCounts",new WeakMap),n),_=new y(e,null,a);return{nodeProgram:_,labelProgram:p,backdropProgram:v,labelBackgroundProgram:g,attachmentProgram:m,framePass:x,shapeSlug:c,shapeNameToIndex:l.length>1?d:void 0,shapeGlobalIds:l.length>1?u:void 0}}var Rt=6;function Ur(e){var t=e.offsets,a=e.specs,r=e.floatsPerItem,o=Object.keys(t);if(o.length===0||r===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var n=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,i=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=o.map(function(f){var p=a[f].size===1?"float":"vec".concat(a[f].size);return"".concat(p," v_").concat(f,";")}),l=s.map(function(f){return"out ".concat(f)}).join(`
`),d=s.map(function(f){return"in ".concat(f)}).join(`
`),u=Oa(e,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),c=u.fetchCode,h=u.varyingAssignments;return{uniformDeclarations:n,uniformNames:i,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:d,fetchCode:c,varyingAssignments:h}}function lg(e){return`
float findSourceClampT_`.concat(e,`(vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  float lo = 0.0, hi = 0.5;
  float nodeExtent = sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // Counter-rotate the query point so viewport-aligned nodes (rotateAlign=0) are
  // clamped against their on-screen orientation; graph-aligned nodes skip it.
  float ca = u_cameraAngle * (1.0 - sourceRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(e,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - source) / nodeExtent);
    float sdf = querySDF(sourceShapeId, localPos, effectiveSize);
    if (sdf < 0.0) lo = mid;
    else hi = mid;
  }

  float pathLen = path_`).concat(e,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 + marginT;
}
`)}function dg(e){return`
float findTargetClampT_`.concat(e,`(vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  float lo = 0.5, hi = 1.0;
  float nodeExtent = targetSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // See findSourceClampT_ for the rotation rationale.
  float ca = u_cameraAngle * (1.0 - targetRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(e,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - target) / nodeExtent);
    float sdf = querySDF(targetShapeId, localPos, effectiveSize);
    if (sdf < 0.0) hi = mid;
    else lo = mid;
  }

  float pathLen = path_`).concat(e,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 - marginT;
}
`)}function cc(e){return`
// Auto-generated numerical tangent (from position via finite differences)
vec2 path_`.concat(e,`_tangent(float t, vec2 source, vec2 target) {
  float epsilon = 0.001;
  float t1 = max(0.0, t - epsilon);
  float t2 = min(1.0, t + epsilon);
  vec2 p1 = path_`).concat(e,`_position(t1, source, target);
  vec2 p2 = path_`).concat(e,`_position(t2, source, target);
  return normalize(p2 - p1);
}

// Auto-generated normal (perpendicular to tangent)
vec2 path_`).concat(e,`_normal(float t, vec2 source, vec2 target) {
  vec2 tangent = path_`).concat(e,`_tangent(t, source, target);
  return vec2(-tangent.y, tangent.x);
}
`)}function ug(e){return`
// Auto-generated path length (samples position 16 times)
float path_`.concat(e,`_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_`).concat(e,`_position(0.0, source, target);
  for (int i = 1; i <= 16; i++) {
    float t = float(i) / 16.0;
    vec2 curr = path_`).concat(e,`_position(t, source, target);
    len += length(curr - prev);
    prev = curr;
  }
  return len;
}
`)}function cg(e){return`
// Auto-generated closest_t (coarse sample + ternary search)
float path_`.concat(e,`_closest_t(vec2 p, vec2 source, vec2 target) {
  // Coarse search: find best among 10 samples
  float bestT = 0.0;
  float bestDist = 1e10;
  for (int i = 0; i <= 10; i++) {
    float t = float(i) / 10.0;
    vec2 pos = path_`).concat(e,`_position(t, source, target);
    float d = length(p - pos);
    if (d < bestDist) {
      bestDist = d;
      bestT = t;
    }
  }

  // Refine with ternary search
  float lo = max(0.0, bestT - 0.1);
  float hi = min(1.0, bestT + 0.1);
  for (int i = 0; i < 10; i++) {
    float mid1 = lo + (hi - lo) / 3.0;
    float mid2 = hi - (hi - lo) / 3.0;
    float d1 = length(p - path_`).concat(e,`_position(mid1, source, target));
    float d2 = length(p - path_`).concat(e,`_position(mid2, source, target));
    if (d1 < d2) {
      hi = mid2;
    } else {
      lo = mid1;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function fg(e){return`
// Auto-generated signed distance (via closest_t + normal)
float path_`.concat(e,`_distance(vec2 p, vec2 source, vec2 target) {
  float closestT = path_`).concat(e,`_closest_t(p, source, target);
  vec2 closest = path_`).concat(e,`_position(closestT, source, target);
  vec2 diff = p - closest;
  float dist = length(diff);
  if (dist < 0.0001) return 0.0;

  // Get normal at closest point
  vec2 normal = path_`).concat(e,`_normal(closestT, source, target);
  return dist * sign(dot(diff, normal));
}
`)}function hg(e){return`
// Auto-generated t_at_distance (binary search)
float path_`.concat(e,`_t_at_distance(float targetDist, vec2 source, vec2 target) {
  if (targetDist <= 0.0) return 0.0;

  float totalLen = path_`).concat(e,`_length(source, target);
  if (targetDist >= totalLen) return 1.0;

  // Binary search for t
  float lo = 0.0, hi = 1.0;
  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;

    // Compute arc length from 0 to mid
    float arcLen = 0.0;
    vec2 prev = path_`).concat(e,`_position(0.0, source, target);
    for (int j = 1; j <= 8; j++) {
      float t = mid * float(j) / 8.0;
      vec2 curr = path_`).concat(e,`_position(t, source, target);
      arcLen += length(curr - prev);
      prev = curr;
    }

    if (arcLen < targetDist) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function rn(e,t){var a=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(t,"\\s*\\("));return a.test(e)}function fc(e,t){var a=[];return rn(t,"path_".concat(e,"_length"))||a.push(ug(e)),rn(t,"path_".concat(e,"_closest_t"))||a.push(cg(e)),rn(t,"path_".concat(e,"_distance"))||a.push(fg(e)),rn(t,"path_".concat(e,"_t_at_distance"))||a.push(hg(e)),a.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(a.join(`
`)):""}function hc(e){var t,a,r,o=e.paths,n=e.layers,i=(t=e.extremities)!==null&&t!==void 0?t:[];if(o.length===0)throw new Error("At least one path is required in 'paths'");if(n.length===0)throw new Error("At least one layer is required in 'layers'");var s=(a=e.defaultHead)!==null&&a!==void 0?a:"none",l=(r=e.defaultTail)!==null&&r!==void 0?r:"none";return{paths:o,extremities:i,layers:n,path:o[0],layer:n[0],defaultHead:s,defaultTail:l}}var pc=WebGL2RenderingContext,Nr=pc.FLOAT,ku=pc.UNSIGNED_BYTE;function pg(e,t,a){var r=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),o=new Set(r);return e.forEach(function(n){return n.uniforms.forEach(function(i){return o.add(i.name)})}),t.forEach(function(n){return n.uniforms.forEach(function(i){return o.add(i.name)})}),a.forEach(function(n){return n.uniforms.forEach(function(i){return o.add(i.name)})}),Array.from(o)}function is(e){var t=new Set,a=[],r=G(e),o;try{for(r.s();!(o=r.n()).done;){var n=o.value;t.has(n.name)||(t.add(n.name),a.push("// Path: ".concat(n.name)),a.push(n.glsl),a.push(cc(n.name)),a.push(fc(n.name,n.glsl)))}}catch(i){r.e(i)}finally{r.f()}return a.join(`

`)}function mg(e){var t=[],a=G(e),r;try{for(a.s();!(r=a.n()).done;){var o=r.value;t.push("// Extremity: ".concat(o.name)),t.push(o.glsl)}}catch(n){a.e(n)}finally{a.f()}return t.join(`

`)}var gg=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function vg(e,t){var a=t.queryName,r=t.pathFunc,o=t.returnType,n=t.params,i=t.args;if(e.length===1)return"".concat(o," ").concat(a,"(int pathId, ").concat(n,`) {
  return path_`).concat(e[0].name,"_").concat(r,"(").concat(i,`);
}`);var s=e.map(function(l,d){return"    case ".concat(d,": return path_").concat(l.name,"_").concat(r,"(").concat(i,");")}).join(`
`);return"".concat(o," ").concat(a,"(int pathId, ").concat(n,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(e[0].name,"_").concat(r,"(").concat(i,`);
  }
}`)}function ss(e){return gg.map(function(t){return vg(e,t)}).join(`

`)}function xg(e){if(e.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(e[0].name,`(uv, lengthRatio, widthRatio);
}`);var t=e.map(function(a,r){return"    case ".concat(r,": return extremity_").concat(a.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(t,`
    default: return extremity_`).concat(e[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function bg(e){var t=[],a=G(e),r;try{for(a.s();!(r=a.n()).done;){var o=r.value;t.push(lg(o.name)),t.push(dg(o.name))}}catch(s){a.e(s)}finally{a.f()}if(e.length===1)t.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  return findSourceClampT_`.concat(e[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  return findTargetClampT_`).concat(e[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
}`));else{var n=e.map(function(s,l){return"    case ".concat(l,": return findSourceClampT_").concat(s.name,"(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);")}).join(`
`),i=e.map(function(s,l){return"    case ".concat(l,": return findTargetClampT_").concat(s.name,"(source, target, targetSize, targetShapeId, targetRotateAlign, margin);")}).join(`
`);t.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  switch (pathId) {
`.concat(n,`
    default: return findSourceClampT_`).concat(e[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
  }
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  switch (pathId) {
`).concat(i,`
    default: return findTargetClampT_`).concat(e[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
  }
}`))}return t.join(`

`)}function yg(e,t,a,r,o){var n=He([].concat(j(e),j(a))),i=Ur(n),s=Ha(r,o),l=Object.keys(s.offsets),d=function(E){var A=s.specs[E].size;return A===1?"float":"vec".concat(A)},u=l.map(function(_){return"".concat(d(_)," v_source_").concat(_,`;
`).concat(d(_)," v_target_").concat(_,";")}).join(`
`),c=Oa(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),h=Oa(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),f=l.map(function(_){return"".concat(d(_)," g_").concat(_,";")}).join(`
`),p=l.map(function(_){return"  g_".concat(_," = v_source_").concat(_,";")}).join(`
`),v=l.map(function(_){return"  g_".concat(_," = v_target_").concat(_,";")}).join(`
`),g=new Set,m=[],x=function(E){g.has(E.name)||(g.add(E.name),m.push("uniform ".concat(E.type," ").concat(E.name,";")))};e.forEach(function(_){return _.uniforms.forEach(x)}),t.forEach(function(_){return _.uniforms.forEach(x)});var b=t.map(function(_){return re(_.widthFactor)}).join(", "),w=Math.max.apply(Math,j(e.map(function(_){return _.minBodyLengthRatio||0}))),y=`#version 300 es

// Node and edge data textures
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;

// Edge attribute texture (for path-specific attributes like curvature)
`.concat(i.uniformDeclarations,`

// Node attribute texture (for node shape attributes)
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

// Render params needed for clamping
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;

// Edge-frame texture dimensions, for scattering each point to its texel
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;

// Custom path/extremity uniforms
`).concat(m.join(`
`),`

// Path attribute varyings \u2014 assigned so path functions can read them as globals
`).concat(i.vertexVaryingDeclarations,`

// Node size varyings \u2014 read by path functions like loop
out float v_sourceNodeSize;
out float v_targetNodeSize;

// Node shape attributes per endpoint, and the ones querySDF reads
`).concat(u,`
`).concat(f,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(t.length,"] = float[](").concat(b,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(it,`
`).concat(Dt,`

// Shape SDFs for node boundary clamping
`).concat(Bu(),`
`).concat(Gu(new Set(l)),`

// Path functions
`).concat(is(e),`
`).concat(ss(e),`
`).concat(bg(e),`

void main() {
  // One point per edge-data row; the row index is the edge-frame texel target.
  int edgeIdx = gl_VertexID;
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes and assign to path-function globals
`).concat(i.fetchCode,`
`).concat(i.varyingAssignments,`

  // Fetch node shape attributes for both endpoints
`).concat(c.fetchCode,`
`).concat(c.varyingAssignments,`
`).concat(h.fetchCode,`
`).concat(h.varyingAssignments,`

  // Fetch node geometry (texel 0) and rotation flags (texel 1).
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
  float a_sourceSize = srcNodeData.z;
  float a_targetSize = tgtNodeData.z;
  float a_sourceShapeId = srcNodeData.w;
  float a_targetShapeId = tgtNodeData.w;
  // Per-node rotation alignment (0 = viewport, 1 = graph), for boundary clamping.
  float a_sourceRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx).r;
  float a_targetRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx).r;

  v_sourceNodeSize = a_sourceSize;
  v_targetNodeSize = a_targetSize;

  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(re(w),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(p,`
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
`).concat(v,`
  float tEnd = queryFindTargetClampT(pathId, a_source, a_target, a_targetSize, int(a_targetShapeId), a_targetRotateAlign, 0.0);

  // straightenFactor (frame .z) is consumed only by the body, which runs to the
  // node center when an extremity is absent. Derive the straightening math from
  // these gated clamps \u2014 not the ungated boundary ones above \u2014 so it matches the
  // geometry it drives. The ungated tStart/tEnd remain what labels read.
  float bodyTStart = tailLengthRatio > 0.0 ? tStart : 0.0;
  float bodyTEnd = headLengthRatio > 0.0 ? tEnd : 1.0;

  // Path length and zone boundaries (needed for straightening check)
  float pathLength = queryPathLength(pathId, a_source, a_target);
  float visibleLength = pathLength * (bodyTEnd - bodyTStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  float tTailEnd = bodyTStart + tailLengthT;
  float tHeadStart = bodyTEnd - headLengthT;
  if (tTailEnd > tHeadStart) {
    float mid = (bodyTStart + bodyTEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Straighten factor: blend toward straight line when path twists in extremity zones
  float straightenFactor = 0.0;
  {
    float maxDeviation = 0.0;
    if (tailLengthT > 0.0001) {
      vec2 tailTang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
      vec2 tailChord = queryPathPosition(pathId, bodyTStart, a_source, a_target)
                     - queryPathPosition(pathId, tTailEnd, a_source, a_target);
      float tailChordLen = length(tailChord);
      if (tailChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(-tailTang, tailChord / tailChordLen));
      }
    }
    if (headLengthT > 0.0001) {
      vec2 headTang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
      vec2 headChord = queryPathPosition(pathId, bodyTEnd, a_source, a_target)
                     - queryPathPosition(pathId, tHeadStart, a_source, a_target);
      float headChordLen = length(headChord);
      if (headChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(headTang, headChord / headChordLen));
      }
    }
    straightenFactor = smoothstep(0.035, 0.5, maxDeviation);
  }

  // When straightening, blend the ungated tStart/tEnd (the label-facing clamps)
  // toward straight-line clamp positions.
  if (straightenFactor > 0.001) {
    if (tailLengthRatio > 0.0) {
`).concat(p,`
      float srcExtent = a_sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
      float srcEffective = 1.0 - u_correctionRatio / srcExtent;
      float srcCa = u_cameraAngle * (1.0 - a_sourceRotateAlign);
      mat2 srcRot = mat2(cos(srcCa), -sin(srcCa), sin(srcCa), cos(srcCa));
      float lo = 0.0, hi = 0.5;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = srcRot * ((pos - a_source) / srcExtent);
        float sdf = querySDF(int(a_sourceShapeId), localPos, srcEffective);
        if (sdf < 0.0) lo = mid; else hi = mid;
      }
      tStart = mix(tStart, (lo + hi) * 0.5, straightenFactor);
    }
    if (headLengthRatio > 0.0) {
`).concat(v,`
      float tgtExtent = a_targetSize * u_correctionRatio / u_sizeRatio * 2.0;
      float tgtEffective = 1.0 - u_correctionRatio / tgtExtent;
      float tgtCa = u_cameraAngle * (1.0 - a_targetRotateAlign);
      mat2 tgtRot = mat2(cos(tgtCa), -sin(tgtCa), sin(tgtCa), cos(tgtCa));
      float lo = 0.5, hi = 1.0;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = tgtRot * ((pos - a_target) / tgtExtent);
        float sdf = querySDF(int(a_targetShapeId), localPos, tgtEffective);
        if (sdf < 0.0) hi = mid; else lo = mid;
      }
      tEnd = mix(tEnd, (lo + hi) * 0.5, straightenFactor);
    }
  }

  v_clamp = vec4(tStart, tEnd, straightenFactor, pathLength);

  // Scatter this point to its edge's texel center in the frame texture.
  float x = mod(float(edgeIdx), u_frameTextureWidth);
  float y = floor(float(edgeIdx) / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return y}var on=0,Pu=1,nn=2;function wg(e,t,a){var r=[];a&&(r.push([on,0,-1],[on,0,1]),r.push([on,1,-1],[on,1,1]));for(var o=0;o<=e;o++){var n=o/e;r.push([Pu,n,-1],[Pu,n,1])}return t&&(r.push([nn,0,-1],[nn,0,1]),r.push([nn,1,-1],[nn,1,1])),{data:r,attributes:[{name:"a_zone",size:1,type:Nr},{name:"a_zoneT",size:1,type:Nr},{name:"a_side",size:1,type:Nr}],verticesPerEdge:r.length}}function _g(e,t,a,r){var o=He([].concat(j(e),j(a))),n=Ur(o),i=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],d=function(m){!i.has(m.name)&&!s.has(m.name)&&(s.add(m.name),l.push("uniform ".concat(m.type," ").concat(m.name,";")))};e.forEach(function(g){return g.uniforms.forEach(d)}),t.forEach(function(g){return g.uniforms.forEach(d)}),a.forEach(function(g){return g.uniforms.forEach(d)});var u=r.map(function(g){var m=g.size===1?"float":"vec".concat(g.size);return"in ".concat(m," ").concat(g.name,";")}).join(`
`),c=t.map(function(g){return re(g.widthFactor)}).join(", "),h=Math.max.apply(Math,j(e.map(function(g){return g.minBodyLengthRatio||0}))),f=a.some(function(g){return g.needsNodeColors}),p=e.some(function(g){return g.needsNodeSize}),v=`#version 300 es

// Constant attributes (per vertex)
`.concat(u,`

// Per-edge attributes
// Edge data (source/target indices, thickness, extremity ratios, path/extremity IDs)
// is fetched from edge data texture via edge index
in float a_edgeIndex;   // Index into edge data texture
in vec4 a_color;        // Edge color
in vec4 a_id;           // Edge ID for picking
in float a_opacity;     // Edge opacity

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_zoomRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture;
uniform int u_edgeFrameTextureWidth;

// Edge path attribute texture uniforms
`).concat(n.uniformDeclarations,`

// Custom uniforms
`).concat(l.join(`
`),`

// Standard varyings
out vec4 v_color;
out float v_opacity;
out vec4 v_id;
out float v_thickness;       // Edge body thickness (in consistent units)
out float v_t;
out float v_tStart;
out float v_tEnd;
out float v_side;
out float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
out vec2 v_source;
out vec2 v_target;
out float v_edgeLength;
`).concat(p?`
out float v_sourceNodeSize;  // Source node size (mirrored in labels/generator.ts as plain float)
out float v_targetNodeSize;  // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(f?`
out vec4 v_sourceColor;
out vec4 v_targetColor;`:"",`
// Zone varyings
out float v_zone;            // 0=tail, 1=body, 2=head
out float v_zoneT;           // Position within zone [0,1]
out float v_headLengthRatio; // Head length as ratio of thickness
out float v_tailLengthRatio; // Tail length as ratio of thickness
out float v_headWidthRatio;  // Head width factor
out float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat out int v_pathId;
flat out int v_headId;
flat out int v_tailId;

// Path/layer attribute varyings (fetched from edge attribute texture)
`).concat(n.vertexVaryingDeclarations,`

const float bias = 255.0 / 254.0;

// Width factor array for extremities (shared pool for head/tail)
const float EXTREMITY_WIDTH_FACTORS[`).concat(t.length,"] = float[](").concat(c,`);

// All path functions
`).concat(is(e),`

// Path selector functions
`).concat(ss(e),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(it,`
`).concat(f?Vu:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(ra,`

void main() {
  // Fetch edge data from edge texture (2 texels per edge)
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, (headId << 4) | tailId
  int edgeIdx = int(a_edgeIndex);

  // Hidden edges are flagged with a negative row by EdgeProgram.process(). Push
  // the whole primitive outside the clip volume: every vertex lands at the same
  // out-of-range position, so it is fully clipped and rasterizes nothing \u2014
  // neither to the frame buffer nor to the picking buffer.
  if (edgeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    return;
  }

  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  // edgeData0.w is now reserved (curvature moved to path attribute texture)
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes from edge attribute texture
`).concat(n.fetchCode,`

  // Assign path/layer attribute varyings
`).concat(n.varyingAssignments,`

  // Fetch source and target node geometry (texel 0 of the two-texel node stride)
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
`).concat(p?`
  // Assign node size varyings early (path functions like loops need them during clamping)
  v_sourceNodeSize = srcNodeData.z;
  v_targetNodeSize = tgtNodeData.z;`:"",`
`).concat(f?`
  v_sourceColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  v_targetColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);`:"",`

  // Convert thickness to WebGL units
  float minThickness = u_minEdgeThickness;
  float pixelsThickness = max(a_thickness, minThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // Extremity parameters from ID lookups (shared pool)
  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(re(h),`;

  // Per-edge values from the frame-pass texture (read by edge index).
  // tStart/tEnd are the ungated boundary clamps: re-apply the body's extremity
  // gating here (no extremity \u2192 body runs to the node center, 0/1).
  vec4 frameClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  float tStart           = a_tailLengthRatio > 0.0 ? frameClamp.x : 0.0;
  float tEnd             = a_headLengthRatio > 0.0 ? frameClamp.y : 1.0;
  float straightenFactor = frameClamp.z;
  float pathLength       = frameClamp.w;

  // Anti-aliasing width (~1 pixel, normalized by thickness)
  float antialiasingWidth = u_correctionRatio / webGLThickness;

  float visibleLength = pathLength * (tEnd - tStart);

  // Compute extremity lengths in world units
  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  // Handle short edges: scale down extremities if needed
  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  // Convert lengths to t-values
  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  // Zone boundaries in t-space
  float tTailEnd = tStart + tailLengthT;
  float tHeadStart = tEnd - headLengthT;

  // Ensure body has non-negative length
  if (tTailEnd > tHeadStart) {
    float mid = (tStart + tEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Convert to webGL units for geometry expansion
  float aaWidthWebGL = antialiasingWidth * webGLThickness;

  // Extra geometry width for picking padding (0 in visual mode)
  #ifdef PICKING_MODE
    float pickingPaddingWebGL = u_pickingPadding * u_correctionRatio;
  #else
    float pickingPaddingWebGL = 0.0;
  #endif

  // Straight-line direction and normal (for blending when straightenFactor > 0)
  vec2 straightDir = length(a_target - a_source) > 0.0001
    ? normalize(a_target - a_source) : vec2(1.0, 0.0);
  vec2 straightNormal = vec2(-straightDir.y, straightDir.x);

  // Zone-based vertex processing using path selectors
  vec2 position;
  vec2 normal;
  float t;
  float zone = a_zone;
  float zoneT = a_zoneT;
  float side = a_side;

  // Scaled extremity width factors (geometry must be at least as wide as body)
  float scaledTailWidth = max(tailWidthFactor * extremityScale, 1.0);
  float scaledHeadWidth = max(headWidthFactor * extremityScale, 1.0);

  if (zone < 0.5) {
    // TAIL ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tStart, a_source, a_target),
                         queryPathPosition(pathId, tTailEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tStart, tTailEnd, zoneT);

  } else if (zone < 1.5) {
    // BODY ZONE: follows path curvature with width = 1.0
    t = mix(tTailEnd, tHeadStart, zoneT);
    normal = queryPathNormal(pathId, t, a_source, a_target);
    float halfWidth = webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = queryPathPosition(pathId, t, a_source, a_target) + normal * side * halfWidth;

  } else {
    // HEAD ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tHeadStart, a_source, a_target),
                         queryPathPosition(pathId, tEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tHeadStart, tEnd, zoneT);
  }

  // Blend toward straight line based on path twist in extremity zones
  if (straightenFactor > 0.001) {
    float zoneWidth = zone < 0.5 ? webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      zone < 1.5 ? webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    vec2 straightPos = mix(a_source, a_target, t) + straightNormal * side * zoneWidth;
    position = mix(position, straightPos, straightenFactor);
  }

  gl_Position = vec4((u_matrix * vec3(position, 1.0)).xy, 0.0, 1.0);

  // Pass varyings to fragment shader
  v_color = a_color;
  v_color.a *= bias;
  v_opacity = a_opacity;
  v_id = a_id;
  v_thickness = webGLThickness;
  v_t = t;
  v_tStart = tStart;
  v_tEnd = tEnd;
  v_side = side;
  v_antialiasingWidth = antialiasingWidth;
  v_source = a_source;
  v_target = a_target;
  v_edgeLength = pathLength;

  // Zone varyings
  v_zone = zone;
  v_zoneT = zoneT;
  v_headLengthRatio = headLengthRatio * extremityScale;
  v_tailLengthRatio = tailLengthRatio * extremityScale;
  // Scale extremity width proportionally with length when crushed
  v_headWidthRatio = headWidthFactor * extremityScale;
  v_tailWidthRatio = tailWidthFactor * extremityScale;

  // Multi-path varyings
  v_pathId = pathId;
  v_headId = headId;
  v_tailId = tailId;
}
`);return v}function Sg(e,t,a,r){var o=He([].concat(j(e),j(a))),n=Ur(o),i=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],d=function(x){!i.has(x.name)&&!s.has(x.name)&&(s.add(x.name),l.push("uniform ".concat(x.type," ").concat(x.name,";")))};e.forEach(function(m){return m.uniforms.forEach(d)}),t.forEach(function(m){return m.uniforms.forEach(d)}),a.forEach(function(m){return m.uniforms.forEach(d)});var u=t.map(function(m){var x;return re((x=m.baseRatio)!==null&&x!==void 0?x:.5)}).join(", "),c=function(x){var b,w;return t.length>1?"EXTREMITY_BASE_RATIOS[".concat(x,"]"):re((b=(w=t[0])===null||w===void 0?void 0:w.baseRatio)!==null&&b!==void 0?b:.5)},h=t.some(function(m){return Qe(m.length)?!0:m.length>0}),f=a.some(function(m){return m.needsNodeColors}),p=e.some(function(m){return m.needsNodeSize}),v=a.map(function(m,x){return"  // Layer ".concat(x+1,": ").concat(m.name,`
  color = blendOver(color, layer_`).concat(m.name,"(context));")}).join(`

`),g=`#version 300 es
precision highp float;

// Standard varyings
in vec4 v_color;
in float v_opacity;
in vec4 v_id;
in float v_thickness;       // Edge body thickness
in float v_t;
in float v_tStart;
in float v_tEnd;
in float v_side;
in float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
in vec2 v_source;
in vec2 v_target;
in float v_edgeLength;
`.concat(p?`
in float v_sourceNodeSize;   // Source node size (mirrored in labels/generator.ts as plain float)
in float v_targetNodeSize;   // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(f?`
in vec4 v_sourceColor;
in vec4 v_targetColor;`:"",`
// Zone varyings
in float v_zone;            // 0=tail, 1=body, 2=head
in float v_zoneT;           // Position within zone [0,1]
in float v_headLengthRatio; // Head length as ratio of thickness (scaled for short edges)
in float v_tailLengthRatio; // Tail length as ratio of thickness (scaled for short edges)
in float v_headWidthRatio;  // Head width factor
in float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat in int v_pathId;
flat in int v_headId;
flat in int v_tailId;

// Path/layer attribute varyings (from vertex shader texture fetch)
`).concat(n.fragmentVaryingDeclarations,`

// Standard uniforms (needed by some path types)
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Custom uniforms
`).concat(l.join(`
`),`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

`).concat(t.length>1?`// Base ratio array for extremities (shared pool for head/tail)
const float EXTREMITY_BASE_RATIOS[`.concat(t.length,"] = float[](").concat(u,");"):"",`

// EdgeContext struct
struct EdgeContext {
  float t;                   // Position along path [0, 1]
  float sdf;                 // Signed distance from centerline
  vec2 position;             // World position
  vec2 tangent;              // Path tangent
  vec2 normal;               // Path normal
  float thickness;           // Edge thickness
  float aaWidth;             // Anti-aliasing width
  float edgeLength;          // Total path length
  float tStart;              // Clamped start t
  float tEnd;                // Clamped end t
  float distanceFromSource;  // Arc distance from source
  float distanceToTarget;    // Arc distance to target
};

EdgeContext context;

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// All path functions
`).concat(is(e),`

// Path selector functions
`).concat(ss(e),`

// All extremity functions
`).concat(mg(t),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(xg(t),`

// Layer functions
`).concat(a.map(function(m){return m.glsl}).join(`

`),`

// Helper: Compute arc length using path selector
float computeArcLengthMulti(int pathId, float t0, float t1, vec2 source, vec2 target, int samples) {
  float arcLen = 0.0;
  vec2 prev = queryPathPosition(pathId, t0, source, target);
  for (int i = 1; i <= samples; i++) {
    float t = t0 + (t1 - t0) * float(i) / float(samples);
    vec2 curr = queryPathPosition(pathId, t, source, target);
    arcLen += length(curr - prev);
    prev = curr;
  }
  return arcLen;
}

void main() {
  // Compute normalized t within visible edge (0 = start, 1 = end)
  float tNorm = (v_t - v_tStart) / max(v_tEnd - v_tStart, 0.0001);

  // Edge body half-thickness
  float halfThickness = v_thickness * 0.5;

  // Convert normalized AA width to webGL units (~1 pixel)
  float aaWidthWebGL = v_antialiasingWidth * v_thickness;

  // Distance from centerline based on v_side interpolation
  float zoneWidthFactor = v_zone < 0.5 ? v_tailWidthRatio :
                          v_zone < 1.5 ? 1.0 :
                          v_headWidthRatio;
  // In PICKING_MODE, inflate halfGeometryWidth to match the inflated vertex geometry
  #ifdef PICKING_MODE
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL + u_pickingPadding * aaWidthWebGL;
  #else
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL;
  #endif
  float distFromCenter = abs(v_side) * halfGeometryWidth;

  // Populate EdgeContext (for layer functions)
  context.t = tNorm;
  context.sdf = distFromCenter - halfThickness;
  context.position = queryPathPosition(v_pathId, v_t, v_source, v_target);
  context.tangent = queryPathTangent(v_pathId, v_t, v_source, v_target);
  context.normal = vec2(-context.tangent.y, context.tangent.x);
  context.thickness = v_thickness;
  context.aaWidth = aaWidthWebGL;
  context.edgeLength = v_edgeLength;
  context.tStart = v_tStart;
  context.tEnd = v_tEnd;

  // Compute arc distances
  float visibleLength = v_edgeLength * (v_tEnd - v_tStart);
  float pathT = v_t;
  float pathTNorm = tNorm;
`).concat(e.every(function(m){return m.linearParameterization})?`  // All paths have linear parameterization: t maps directly to arc distance
  context.distanceFromSource = pathTNorm * visibleLength;
  context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;`:e.every(function(m){return!m.linearParameterization})?`  // No paths have linear parameterization: use numerical integration
  context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
  context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);`:`  // Mixed parameterization: use analytical for linear paths, numerical for others
  if (`.concat(e.filter(function(m){return m.linearParameterization}).map(function(m){return"v_pathId == ".concat(e.indexOf(m))}).join(" || "),`) {
    context.distanceFromSource = pathTNorm * visibleLength;
    context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;
  } else {
    context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
    context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);
  }`),`

  // Compute SDF based on zone using extremity selector (shared pool)
  float bodySDF = distFromCenter - halfThickness;
  float finalSDF;

`).concat(h?`  // Base ratios, from baseRatioLookup
  float headBaseRatio = `.concat(c("v_headId"),`;
  float tailBaseRatio = `).concat(c("v_tailId"),`;

  if (v_zone < 0.5) {
    // TAIL ZONE: v_zoneT goes 0 (tip) to 1 (base)
    vec2 uv = vec2((1.0 - v_zoneT) * v_tailLengthRatio, v_side * v_tailWidthRatio * 0.5);
    float tailSDF = queryExtremitySDF(v_tailId, uv, v_tailLengthRatio, v_tailWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT > 1 - baseRatio)
    if (v_zoneT > 1.0 - tailBaseRatio) {
      finalSDF = min(tailSDF, bodySDF);
    } else {
      finalSDF = tailSDF;
    }
  } else if (v_zone < 1.5) {
    // BODY ZONE: distance from centerline
    finalSDF = bodySDF;
  } else {
    // HEAD ZONE: v_zoneT goes 0 (base) to 1 (tip)
    vec2 uv = vec2(v_zoneT * v_headLengthRatio, v_side * v_headWidthRatio * 0.5);
    float headSDF = queryExtremitySDF(v_headId, uv, v_headLengthRatio, v_headWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT < baseRatio)
    if (v_zoneT < headBaseRatio) {
      finalSDF = min(headSDF, bodySDF);
    } else {
      finalSDF = headSDF;
    }
  }`):`  // No extremity draws tail/head geometry, so every vertex is body zone.
  finalSDF = bodySDF;`,`

  #ifdef PICKING_MODE
    // Picking pass: output edge ID for pixels within the picking area
    if (finalSDF > u_pickingPadding * aaWidthWebGL) discard;
    fragColor = v_id;
  #else
`).concat(r?`    // Visual pass: anti-aliased edge with layers, edge opacity applied once
    float alpha = smoothstep(aaWidthWebGL, -aaWidthWebGL, finalSDF) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) edge with layers, edge opacity applied once
    float alpha = (finalSDF < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    if (alpha < 0.01) discard;

    // Apply layers sequentially with "over" compositing
    vec4 color = vec4(0.0);

`).concat(v,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return g}function Tg(e,t,a){var r=Qe(t.length)?!0:t.length>0,o=Qe(a.length)?!0:a.length>0;if(e.generateConstantData){var n=e.generateConstantData();return{data:n.data,attributes:n.attributes,verticesPerEdge:n.verticesPerEdge}}return wg(e.segments,r,o)}function Zi(e){var t,a=hc(e),r=a.paths,o=a.extremities,n=a.layers,i=(t=e.antialias)!==null&&t!==void 0?t:!0,s=new Map,l=new Map,d=new Map,u=G(r),c;try{for(u.s();!(c=u.n()).done;){var h=c.value,f=G(o),p;try{for(f.s();!(p=f.n()).done;){var v=p.value,g=G(o),m;try{for(g.s();!(m=g.n()).done;){var x=m.value,b="".concat(h.name,":").concat(v.name,":").concat(x.name),w=Tg(h,v,x);s.set(b,w.verticesPerEdge),l.set(b,w.data);var y=G(w.attributes),_;try{for(y.s();!(_=y.n()).done;){var E=_.value;d.has(E.name)||d.set(E.name,E)}}catch(X){y.e(X)}finally{y.f()}}}catch(X){g.e(X)}finally{g.f()}}}catch(X){f.e(X)}finally{f.f()}}}catch(X){u.e(X)}finally{u.f()}var A=Array.from(d.values()),P={};A.forEach(function(X,K){P[X.name]=K});var L=0,F="",R=G(s),M;try{for(R.s();!(M=R.n()).done;){var D=oe(M.value,2),z=D[0],O=D[1];O>L&&(L=O,F=z)}}catch(X){R.e(X)}finally{R.f()}var N=l.get(F)||[],S=F.split(":"),C=oe(S,1),I=C[0],H=r.find(function(X){return X.name===I}),q=[];H!=null&&H.generateConstantData?q=H.generateConstantData().attributes:q=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var Z=N.map(function(X){var K=new Array(A.length).fill(0);return q.forEach(function(qe,Le){var dt=P[qe.name];dt!==void 0&&Le<X.length&&(K[dt]=X[Le])}),K});return{vertexShader:_g(r,o,n,A),fragmentShader:Sg(r,o,n,i),uniforms:pg(r,o,n),attributes:Cg(),verticesPerEdge:L,constantData:Z,constantAttributes:A,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Cg(e,t,a){return[{name:"a_edgeIndex",size:1,type:Nr},{name:"a_color",size:4,type:ku,normalized:!0},{name:"a_id",size:4,type:ku,normalized:!0},{name:"a_opacity",size:1,type:Nr}]}var Eg=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,mc=(function(){function e(t,a){Q(this,e),T(this,"uniformLocations",{});var r=a.paths,o=a.extremities,n=a.layers,i=a.nodeShapes,s=a.nodeLayers;this.gl=t,this.hasAttributeData=He([].concat(j(r),j(n))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(Ha(i,s).offsets).length>0,this.vertexShader=Ba(t,yg(r,o,n,i,s)),this.fragmentShader=Ga(t,Eg),this.program=Ua(t,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var d=0,u=[].concat(j(r),j(o));d<u.length;d++){var c=u[d],h=G(c.uniforms),f;try{for(h.s();!(f=h.n()).done;){var p=f.value;l.has(p.name)||(l.add(p.name),this.customUniforms.push(p))}}catch(b){h.e(b)}finally{h.f()}}var v=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(j(this.customUniforms.map(function(b){return b.name}))),g=G(v),m;try{for(g.s();!(m=g.n()).done;){var x=m.value;this.uniformLocations[x]=t.getUniformLocation(this.program,x)}}catch(b){g.e(b)}finally{g.f()}this.vao=t.createVertexArray()}return J(e,[{key:"run",value:function(a,r,o,n,i){if(o!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,a.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,a.correctionRatio),l.u_cameraAngle&&s.uniform1f(l.u_cameraAngle,a.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,a.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,a.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,a.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,a.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,a.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&n&&(n.bind(Rt),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,Rt),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,n.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&s.uniform1i(l.u_edgeAttributeTexelsPerEdge,n.getTexelsPerItem())),this.hasNodeAttributeData&&i&&(i.bind(Lt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Lt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,i.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,i.getTexelsPerItem()));var d=G(this.customUniforms),u;try{for(d.s();!(u=d.n()).done;){var c=u.value;as(s,this.uniformLocations[c.name],c)}}catch(h){d.e(h)}finally{d.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,o),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var a=this.gl;a.deleteProgram(this.program),a.deleteShader(this.vertexShader),a.deleteShader(this.fragmentShader),a.deleteVertexArray(this.vao)}}])})();function Ir(e,t,a,r,o,n){if(e.length===1)return"".concat(r," ").concat(t,"(int pathId, ").concat(o,`) {
  return path_`).concat(e[0].name,"_").concat(a,"(").concat(n,`);
}`);var i=e.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(a,"(").concat(n,");")}).join(`
`);return"".concat(r," ").concat(t,"(int pathId, ").concat(o,`) {
  switch (pathId) {
`).concat(i,`
    default: return path_`).concat(e[0].name,"_").concat(a,"(").concat(n,`);
  }
}`)}var Ag=`
vec3 computeEdgeLabelBodyBounds(
  float tStart, float tEnd, float pathLength,
  float webGLThickness, float headLengthRatio, float tailLengthRatio
) {
  float visibleLength = pathLength * (tEnd - tStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float totalNeededLength = headLength + tailLength;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    float extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float bodyStartDist = tStart * pathLength + tailLength;
  float bodyEndDist = tEnd * pathLength - headLength;
  return vec3(bodyStartDist, bodyEndDist, max(bodyEndDist - bodyStartDist, 0.0));
}
`;function Lg(e,t){var a=re(e),r=re(t);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(a,`) return 0.0;
  if (ratio < `).concat(r,") return (ratio - ").concat(a,") / (").concat(r," - ").concat(a,`);
  return 1.0;
}
`)}var Rg=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,Dg=`
float computeEdgeLabelPerpOffset(
  float positionMode,
  float halfThickness, float marginWebGL, float halfTextHeight,
  float readingSign, float screenDir
) {
  float magnitude = halfThickness + marginWebGL + halfTextHeight;
  if (positionMode == 1.0) return magnitude * readingSign;
  if (positionMode == 2.0) return -magnitude * readingSign;
  if (positionMode == 3.0) return magnitude * screenDir;
  return 0.0;
}
`;function gc(e){var t=e.paths,a=e.minVisibilityThreshold,r=e.fullVisibilityThreshold,o=t.some(function(s){return s.hasSharpCorners}),n=t.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||cc(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(fc(s.name,s.glsl),`

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(s.cornerSkipGlsl||"",`
`)}).join(`
`),i=o?`// Corner function selectors (only some paths have sharp corners)
vec2 queryGetCornerTs(int pathId, vec2 source, vec2 target) {
  switch (pathId) {
`.concat(t.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerTs(source, target);"):"    case ".concat(l,": return vec2(-1.0, -1.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(-1.0, -1.0);
  }
}

vec2 queryGetCornerConcavity(int pathId, vec2 source, vec2 target, float perpOffset) {
  switch (pathId) {
`).concat(t.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerConcavity(source, target, perpOffset);"):"    case ".concat(l,": return vec2(0.0, 0.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(0.0, 0.0);
  }
}`):"";return`
// ============================================================================
// Node data fetch (geometry texel) and per-edge clamp fetch (edge-frame texture)
// ============================================================================

`.concat(it,`
`).concat(ra,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(n,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(Ir(t,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ir(t,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ir(t,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Ir(t,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(Ir(t,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(i,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(Ag,`
`).concat(Lg(a,r),`
`).concat(Rg,`
`).concat(Dg,`
`)}var kg=nt.fontSize,Pg=new Map,vc=24,Fu=(vc+1)*2;function Fg(e){var t=e.paths,a=e.fontSizeMode,r=e.headLengthRatio,o=e.tailLengthRatio,n=e.minVisibilityThreshold,i=e.fullVisibilityThreshold,s=e.keepUpright,l=a==="scaled",d=ot(),u=He([].concat(j(t),[d])),c=Ur(u),h=`#version 300 es

// Per-instance attributes
in float a_edgeIndex;
in float a_edgeAttrIndex;
in float a_baseFontSize;
in float a_totalTextWidth;
in float a_positionMode;
in float a_margin;
in float a_padding;
in vec4 a_color;
in vec4 a_id;

// Per-vertex (constant) attribute: strip vertex index
in float a_vertexIndex;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`.concat(l?"uniform float u_zoomSizeRatio;":"",`

`).concat(c.uniformDeclarations,`

out vec4 v_color;
out vec4 v_id;
out float v_alphaModifier;

const float ATLAS_FONT_SIZE = `).concat(re(kg),`;
const float HEAD_RATIO = `).concat(re(r),`;
const float TAIL_RATIO = `).concat(re(o),`;
const int RIBBON_SEGMENTS = `).concat(vc,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(c.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(gc({paths:t,minVisibilityThreshold:n,fullVisibilityThreshold:i}),`

void main() {
  int vIdx = int(a_vertexIndex);
  int pairIdx = vIdx / 2;
  int side = vIdx - pairIdx * 2; // 0 = left/bottom, 1 = right/top

  // --- Fetch edge data (2 texels per edge) ---
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 e0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 e1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, e0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, e1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  int pathId = int(edgeData1.z);

  // --- Fetch path attributes (curvature, etc.) ---
  {
    int edgeIdx = int(a_edgeAttrIndex);
`).concat(c.fetchCode,`
`).concat(c.varyingAssignments,`
  }

  // --- Fetch node data: geometry (texel 0) + rotation flags (texel 1) ---
  vec4 srcN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcN.xy;
  vec2 target = tgtN.xy;
  float sourceSize = srcN.z;
  float targetSize = tgtN.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;

  // --- Pixel-to-graph conversion (fixed font mode) ---
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // --- Body bounds (shared with edge label shader) ---
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, HEAD_RATIO, TAIL_RATIO
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // --- Text dimensions ---
  float baseFontSize = a_baseFontSize;
  `).concat(l?`float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  float textWidthWebGL = a_totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float marginWebGL = a_margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;`:`float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  float textWidthWebGL = a_totalTextWidth * fontScale * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;
  float marginWebGL = a_margin * pixelToGraph;`,`
  float paddingWebGL = a_padding * pixelToGraph;

  // --- Alpha modifier (shared with edge label shader) ---
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);
  if (alphaModifier <= 0.0 || textWidthWebGL <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    v_alphaModifier = 0.0;
    return;
  }

  // --- Perpendicular offset (shared with edge label shader) ---
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;
  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);
  float readingSign = `).concat(s?"screenDir":"1.0",`;
  float halfThickness = webGLThickness * 0.5;
  float perpOffset = computeEdgeLabelPerpOffset(
    a_positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // --- Ribbon span (clipped to body) ---
  float halfTextWebGL = textWidthWebGL * 0.5;
  float labelStartDist = max(bodyCenterDist - halfTextWebGL, bodyStartDist);
  float labelEndDist = min(bodyCenterDist + halfTextWebGL, bodyEndDist);

  // Sample centerline at this pair, then apply perpendicular offset.
  // The ribbon follows the centerline path (simple & robust); for curved edges
  // this closely matches the offset path the characters sit on.
  float u = float(pairIdx) / float(RIBBON_SEGMENTS);
  float arcDist = mix(labelStartDist, labelEndDist, u);
  float t = queryPathTAtDistance(pathId, arcDist, source, target);
  vec2 pos = queryPathPosition(pathId, t, source, target);
  vec2 tan = queryPathTangent(pathId, t, source, target);
  vec2 perp = vec2(-tan.y, tan.x);

  vec2 centerPos = pos + perp * perpOffset;

  float halfRibbon = halfTextHeight + paddingWebGL;
  float sideSign = side == 0 ? -1.0 : 1.0;
  vec2 ribbonPos = centerPos + perp * (sideSign * halfRibbon);

  vec3 clipPos = u_matrix * vec3(ribbonPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  v_color = a_color;
  v_id = a_id;
  v_alphaModifier = alphaModifier;
}
`);return h}var zg=`#version 300 es
precision highp float;

in vec4 v_color;
in vec4 v_id;
in float v_alphaModifier;

out vec4 fragColor;

void main() {
#ifdef PICKING_MODE
  if (v_alphaModifier <= 0.0) discard;
  fragColor = v_id;
#else
  float alpha = v_color.a * v_alphaModifier;
  if (alpha <= 0.0) discard;
  fragColor = vec4(v_color.rgb * alpha, alpha);
#endif
}
`;function xc(e,t,a,r){var o=r.shaderConfig,n=o.paths,i=o.fontSizeMode;if(n.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=ot(),l=He([].concat(j(n),[s])),d=pn([].concat(j(n),[s]),l),u=Fg(o),c=(function(h){function f(p,v,g){var m;return Q(this,f),m=fe(this,f,[p,v,g]),T(m,"totalCount",0),T(m,"bufferCapacity",0),T(m,"edgeAttributeTexture",null),m.edgeAttributeTexture=new hn(p,l),m.packedAttributeData=new Float32Array(l.floatsPerItem),m}return he(f,h),J(f,[{key:"getDefinition",value:function(){for(var v=WebGL2RenderingContext,g=v.FLOAT,m=v.UNSIGNED_BYTE,x=v.TRIANGLE_STRIP,b=[],w=0;w<Fu;w++)b.push([w]);var y=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return i==="scaled"&&y.push("u_zoomSizeRatio"),l.floatsPerItem>0&&y.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:Fu,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:zg,METHOD:x,UNIFORMS:y,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:g},{name:"a_edgeAttrIndex",size:1,type:g},{name:"a_baseFontSize",size:1,type:g},{name:"a_totalTextWidth",size:1,type:g},{name:"a_positionMode",size:1,type:g},{name:"a_margin",size:1,type:g},{name:"a_padding",size:1,type:g},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_id",size:4,type:m,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:g}],CONSTANT_DATA:b}}},{key:"processEdgeLabelBackground",value:function(v,g,m){var x=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){x=this.edgeAttributeTexture.allocate(g);var b=this.packedAttributeData;mn(d,m.edgeAttributes,b,"",Pg,0),this.edgeAttributeTexture.updateAllAttributes(g,b)}var w=this.floats,y=this.ints,_=v*this.STRIDE;w[_++]=m.edgeIndex,w[_++]=x,w[_++]=m.baseFontSize,w[_++]=m.totalTextWidth,w[_++]=m.positionMode,w[_++]=m.margin,w[_++]=m.padding,w[_++]=m.color,y[_++]=m.id}},{key:"setUniforms",value:function(v,g){var m=g.gl,x=g.uniformLocations;if(m.uniformMatrix3fv(x.u_matrix,!1,v.matrix),m.uniform1f(x.u_sizeRatio,v.sizeRatio),m.uniform1f(x.u_correctionRatio,v.correctionRatio),m.uniform1f(x.u_pixelRatio,v.pixelRatio),m.uniform1f(x.u_cameraAngle,v.cameraAngle),m.uniform2f(x.u_resolution,v.width,v.height),x.u_nodeDataTexture!==void 0&&m.uniform1i(x.u_nodeDataTexture,v.nodeDataTextureUnit),x.u_nodeDataTextureWidth!==void 0&&m.uniform1i(x.u_nodeDataTextureWidth,v.nodeDataTextureWidth),x.u_edgeDataTexture!==void 0&&m.uniform1i(x.u_edgeDataTexture,v.edgeDataTextureUnit),x.u_edgeDataTextureWidth!==void 0&&m.uniform1i(x.u_edgeDataTextureWidth,v.edgeDataTextureWidth),x.u_edgeFrameTexture!==void 0&&m.uniform1i(x.u_edgeFrameTexture,v.edgeFrameTextureUnit),x.u_edgeFrameTextureWidth!==void 0&&m.uniform1i(x.u_edgeFrameTextureWidth,v.edgeFrameTextureWidth),i==="scaled"&&x.u_zoomSizeRatio!==void 0){var b=this.renderer.getSetting("zoomToSizeRatioFunction");m.uniform1f(x.u_zoomSizeRatio,1/b(v.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&x.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Rt),m.uniform1i(x.u_edgeAttributeTexture,Rt),m.uniform1i(x.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),m.uniform1i(x.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(v,g){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),ye(f,"renderProgram",this,3)([v,g])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),ye(f,"kill",this,3)([])}},{key:"drawWebGL",value:function(v,g){var m=g.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(v){this.totalCount=v,v>this.bufferCapacity&&(this.bufferCapacity=Math.max(v,Math.ceil(this.bufferCapacity*1.5)||10),ye(f,"reallocate",this,3)([this.bufferCapacity]))}}])})(st);return new c(e,t,a)}function bc(e){var t,a,r,o,n,i;return{paths:e.paths,headLengthRatio:(t=e.headLengthRatio)!==null&&t!==void 0?t:0,tailLengthRatio:(a=e.tailLengthRatio)!==null&&a!==void 0?a:0,fontSizeMode:(r=e.fontSizeMode)!==null&&r!==void 0?r:"fixed",minVisibilityThreshold:(o=e.minVisibilityThreshold)!==null&&o!==void 0?o:.7,fullVisibilityThreshold:(n=e.fullVisibilityThreshold)!==null&&n!==void 0?n:.8,keepUpright:(i=e.keepUpright)!==null&&i!==void 0?i:!0}}var Ig=nt.fontSize,Mg=17/64;function Ng(e){var t=e.paths,a=e.hasBorder,r=a===void 0?!1:a,o=e.fontSizeMode,n=o===void 0?"fixed":o,i=e.minVisibilityThreshold,s=i===void 0?.5:i,l=e.fullVisibilityThreshold,d=l===void 0?.6:l,u=e.keepUpright,c=u===void 0?!0:u,h=n==="scaled",f=t.some(function(x){return x.hasSharpCorners}),p=ot(),v=He([].concat(j(t),[p])),g=Ur(v),m=`#version 300 es

// ============================================================================
// Attributes - Per Character (Instanced)
// ============================================================================

// Edge geometry: indices for texture lookup
// Edge data (source/target node indices, thickness, head/tail ratios) is fetched from edge data texture
// Edge path attributes (curvature, etc.) are fetched from edge attribute texture
in float a_edgeIndex;       // Index into edge data texture
in float a_edgeAttrIndex;   // Index into edge attribute texture (for curvature, etc.)
in float a_baseFontSize;    // Base font size in pixels (per-label)

// Character metrics (in glyph units = atlas font size pixels)
in vec4 a_charMetrics;      // (charTextOffset, charAdvance, totalTextWidth, positionMode)
in vec4 a_charDims;         // (charSize.x, charSize.y, charOffset.x, charOffset.y)

// Atlas texture coordinates
in vec4 a_texCoords;        // (x, y, width, height) in atlas pixels

// Label parameters
in vec2 a_labelParams;      // (margin, unused)

// Appearance
in vec4 a_color;            // Character color (RGBA, normalized)
`.concat(r?"in vec4 a_borderColor;      // Border color (RGBA, normalized)":"",`

// ============================================================================
// Attributes - Per Vertex (Constant)
// ============================================================================

in vec2 a_quadCorner;       // Quad corner: (0,0), (1,0), (0,1), (1,1)

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;    // Required by node shape SDFs
// u_sdfBufferPixels kept for ABI compatibility but unused in shader
uniform float u_sdfBufferPixels;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture; // Shared texture with node position/size/shape data
uniform int u_nodeDataTextureWidth;  // Width of 2D node data texture for coordinate calculation
uniform sampler2D u_edgeDataTexture; // Shared texture with edge data
uniform int u_edgeDataTextureWidth;  // Width of 2D edge data texture for coordinate calculation
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`).concat(h?"uniform float u_zoomSizeRatio;  // Zoom-based size ratio from zoomToSizeRatioFunction":"",`

// Edge path attribute texture uniforms (for curvature and other path attributes)
`).concat(g.uniformDeclarations,`

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
`).concat(r?"out vec4 v_borderColor;":"",`
out float v_edgeFade;  // 0 = fully visible, 1 = fully faded (outside body)
out float v_alphaModifier;  // 0-1 based on label visibility ratio
out float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(r?"out float v_positionMode;  // Position mode for conditional border (0=over needs border)":"",`

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float FADE_WIDTH_PIXELS = 15.0;  // Width of fade gradient in pixels
const float ATLAS_FONT_SIZE = `).concat(re(Ig),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(re(Mg),`;  // Baseline to visual center ratio

// ============================================================================
// Path Attribute Variables (set in main, used by path functions)
// ============================================================================
// Path attributes are fetched from the edge attribute texture and stored in
// variables with v_ prefix (e.g., v_curvature) for path functions to access.
`).concat(g.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables (set in main, used by some path functions like loops).
// These mirror the v_sourceNodeSize / v_targetNodeSize varyings in generator.ts,
// but are plain floats here since the label shader is vertex-only.
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(gc({paths:t,minVisibilityThreshold:s,fullVisibilityThreshold:d}),`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Fetch edge data from edge texture (2 texels per edge)
  // -------------------------------------------------------------------------
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, extremityIds
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  // edgeData0.w is reserved
  float headLengthRatio = edgeData1.x;
  float tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);  // Path type for multi-path support
  float baseFontSize = a_baseFontSize;

  // -------------------------------------------------------------------------
  // Fetch path attributes from edge attribute texture
  // -------------------------------------------------------------------------
  // Note: The fetch code uses 'edgeIdx' variable, so we set it to the attribute texture index
  {
    int edgeIdx = int(a_edgeAttrIndex);  // Use attribute texture index for path attributes
`).concat(g.fetchCode,`
`).concat(g.varyingAssignments,`
  }

  // -------------------------------------------------------------------------
  // Fetch node data from node texture (geometry texel + rotation-flags texel)
  // -------------------------------------------------------------------------
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcNodeData.xy;
  vec2 target = tgtNodeData.xy;
  float sourceSize = srcNodeData.z;
  float targetSize = tgtNodeData.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;
  float charTextOffset = a_charMetrics.x;
  float charAdvance = a_charMetrics.y;
  float totalTextWidth = a_charMetrics.z;
  float positionMode = a_charMetrics.w;
  vec2 charSize = a_charDims.xy;
  vec2 charOffset = a_charDims.zw;
  float margin = a_labelParams.x;

  // -------------------------------------------------------------------------
  // Compute pixel-to-graph conversion (for fixed font size mode)
  // -------------------------------------------------------------------------
  // This converts screen pixels to graph units such that N pixels on screen
  // becomes N pixels regardless of zoom level.
  // matrixScaleX is how much the matrix scales graph units to clip space
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  // -------------------------------------------------------------------------
  // Step 1: Convert thickness to WebGL units
  // -------------------------------------------------------------------------
  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // -------------------------------------------------------------------------
  // Step 2: Compute body bounds (truncated at node boundaries + extremities)
  // -------------------------------------------------------------------------
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, headLengthRatio, tailLengthRatio
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // -------------------------------------------------------------------------
  // Step 3: Compute font scale and text dimensions
  // -------------------------------------------------------------------------
  // Font size modes:
  // - "fixed": Constant pixel size regardless of zoom, using pixelToGraph conversion
  // - "scaled": Scales with zoom using zoomToSizeRatioFunction
  `).concat(h?`// Scaled mode: font scales with zoom
  float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  // Convert glyph-unit metrics to WebGL units (scales with zoom)
  float textWidthWebGL = totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float charOffsetWebGL = charTextOffset * fontScale * u_correctionRatio / u_sizeRatio;
  float charAdvanceWebGL = charAdvance * fontScale * u_correctionRatio / u_sizeRatio;`:`// Fixed mode: font stays constant in screen pixels
  float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  // Convert glyph-unit metrics to graph units using pixelToGraph (zoom-independent)
  float textWidthWebGL = totalTextWidth * fontScale * pixelToGraph;
  float charOffsetWebGL = charTextOffset * fontScale * pixelToGraph;
  float charAdvanceWebGL = charAdvance * fontScale * pixelToGraph;`,`

  // Font scale varying for fragment shader gamma scaling.
  // Ratio of rendered font size to atlas font size \u2014 used to tighten the
  // anti-aliasing band for large labels so they stay sharp.
  v_fontScale = fontScale;

  // -------------------------------------------------------------------------
  // Step 4: Alpha modifier from how much of the label fits in the body
  // -------------------------------------------------------------------------
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);

  // -------------------------------------------------------------------------
  // Step 5: Compute character center offset (truncation check moved to after curvature adjustment)
  // -------------------------------------------------------------------------
  // Body center in arc distance
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;

  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);

  // Reversed labels lay their characters out from target to source
  float readingSign = `).concat(c?"screenDir":"1.0",`;

  // Character center position relative to label center (on centerline, before curvature adjustment)
  float charCenterOffset = readingSign * (charOffsetWebGL + charAdvanceWebGL * 0.5 - textWidthWebGL * 0.5);

  // -------------------------------------------------------------------------
  // Step 6: Compute perpendicular offset based on position mode
  // -------------------------------------------------------------------------
  // Position modes: 0=over, 1=above, 2=below, 3=auto
  // Needed early for curvature-adaptive character spacing in Step 7
  float halfThickness = webGLThickness * 0.5;
  `).concat(h?`// Scaled mode: margin and text height scale with zoom (same factor as font)
  float marginWebGL = margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;`:`// Fixed mode: margin and text height stay constant in screen pixels
  float marginWebGL = margin * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;`,`
  float perpOffset = computeEdgeLabelPerpOffset(
    positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // -------------------------------------------------------------------------
  // Step 7: Position character on path using offset path traversal
  // -------------------------------------------------------------------------
  // For "over" mode (perpOffset = 0), use simple centerline placement
  // For above/below modes, walk along the offset path to find correct position
  float charT;

  if (perpOffset == 0.0) {
    // Simple case: place on centerline
    float charArcDist = bodyCenterDist + charCenterOffset;
    charT = queryPathTAtDistance(pathId, charArcDist, source, target);
  } else {
    // Offset path traversal: walk along the offset curve to find character position
    // This ensures even character spacing regardless of curvature

    `).concat(f?`// -----------------------------------------------------------------------
    // Corner skip setup for step/taxi edges with above/below labels
    // -----------------------------------------------------------------------
    // At concave corners (inner side of the bend), characters would bunch up
    // because the offset path has near-zero arc length. We detect corner
    // crossings during the offset path traversal and add skip distance.

    // Get corner t values and concavity
    vec2 cornerTs = queryGetCornerTs(pathId, source, target);
    vec2 concavity = queryGetCornerConcavity(pathId, source, target, perpOffset);

    // Skip distance in graph units, proportional to on-screen font size
    // For fixed mode: use pixelToGraph so gap stays constant regardless of zoom
    // For scaled mode: use the same conversion as text width
    `.concat(h?"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;":"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * pixelToGraph;",`

    // Corner t values for detecting crossings during traversal
    float corner1T = cornerTs.x;
    float corner2T = cornerTs.y;
    bool corner1IsConcave = concavity.x > 0.5;
    bool corner2IsConcave = concavity.y > 0.5;`):"",`

    // Target distance along offset path from center
    float targetOffsetDist = abs(charCenterOffset);

    // Handle center character (charCenterOffset \u2248 0) - no search needed
    if (targetOffsetDist < 0.0001) {
      charT = centerT;
    } else {
      vec2 centerPos = queryPathPosition(pathId, centerT, source, target);
      vec2 centerNormal = queryPathNormal(pathId, centerT, source, target);
      vec2 offsetCenter = centerPos + centerNormal * perpOffset;

      float searchDir = charCenterOffset > 0.0 ? 1.0 : -1.0;

      // Search bounds (t values for body start and end)
      float tBodyStart = queryPathTAtDistance(pathId, bodyStartDist, source, target);
      float tBodyEnd = queryPathTAtDistance(pathId, bodyEndDist, source, target);

      // Walk along offset path to find character position
      float accumDist = 0.0;
      vec2 prevOffsetPos = offsetCenter;
      float prevT = centerT;
      float foundT = centerT;

      // Search range depends on direction
      float tSearchEnd = searchDir > 0.0 ? tBodyEnd : tBodyStart;

      `).concat(f?`// Track which concave corners we've crossed to add skip distance
      bool crossedCorner1 = false;
      bool crossedCorner2 = false;
      float effectiveTargetDist = targetOffsetDist;`:"",`

      const int STEPS = 32;
      for (int i = 1; i <= STEPS; i++) {
        // Step along centerline t, from center toward target
        float stepT = centerT + searchDir * float(i) * abs(tSearchEnd - centerT) / float(STEPS);

        `).concat(f?`// Check for concave corner crossings and add skip distance
        // Corner 1 crossing check
        if (corner1IsConcave && !crossedCorner1) {
          bool crossingCorner1 = (searchDir > 0.0)
            ? (prevT < corner1T && stepT >= corner1T)
            : (prevT > corner1T && stepT <= corner1T);
          if (crossingCorner1) {
            crossedCorner1 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }

        // Corner 2 crossing check
        if (corner2IsConcave && !crossedCorner2) {
          bool crossingCorner2 = (searchDir > 0.0)
            ? (prevT < corner2T && stepT >= corner2T)
            : (prevT > corner2T && stepT <= corner2T);
          if (crossingCorner2) {
            crossedCorner2 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }`:"",`

        // Compute offset position at this t
        vec2 stepPos = queryPathPosition(pathId, stepT, source, target);
        vec2 stepNormal = queryPathNormal(pathId, stepT, source, target);
        vec2 offsetPos = stepPos + stepNormal * perpOffset;

        // Distance along offset path
        float segDist = length(offsetPos - prevOffsetPos);

        `).concat(f?`if (accumDist + segDist >= effectiveTargetDist) {
          // Interpolate within segment to find exact t
          float remaining = effectiveTargetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`:`if (accumDist + segDist >= targetOffsetDist) {
          // Interpolate within segment to find exact t
          float remaining = targetOffsetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`,`

        accumDist += segDist;
        prevOffsetPos = offsetPos;
        prevT = stepT;
        // Update foundT to last valid position in case loop exhausts without finding target
        foundT = stepT;
      }

      charT = foundT;
    }
  }

  // Get position and tangent at final character position
  vec2 pathPos = queryPathPosition(pathId, charT, source, target);
  vec2 tangent = queryPathTangent(pathId, charT, source, target);

  // Compute perpendicular direction (90 degrees from tangent)
  vec2 perpDir = vec2(-tangent.y, tangent.x);

  // Apply perpendicular offset to path position
  vec2 offsetPathPos = pathPos + perpDir * perpOffset;

  // -------------------------------------------------------------------------
  // Step 8: Build character quad
  // -------------------------------------------------------------------------
  // Character size in screen pixels
  vec2 charSizePixels = charSize * fontScale;

  // Character offset from origin to the atlas region's top-left corner.
  // bearingX/bearingY already include the SDF buffer.
  vec2 charOffsetPixels = charOffset * fontScale;

  // The character's local X offset from pathPos (which is at character center)
  float charLocalX = -charAdvance * 0.5 * fontScale;

  // Build quad position:
  // - Start at character origin (charLocalX on X axis, 0 on Y axis = baseline)
  // - Add bearing offset to get to atlas region corner
  // - Add quad corner * size to get vertex position
  vec2 quadPos;
  quadPos.x = charLocalX + charOffsetPixels.x + a_quadCorner.x * charSizePixels.x;
  // charOffset.y = -bearingY (negated), so -charOffsetPixels.y = bearingY * fontScale
  // (distance from baseline to atlas region top, positive = upward)
  // Quad corner (0,0) = bottom-left, (1,1) = top-right
  quadPos.y = -charOffsetPixels.y - charSizePixels.y * (1.0 - a_quadCorner.y);

  // Center vertically on the path by offsetting by half the visual text height
  // VERTICAL_CENTER_RATIO is the distance from baseline to visual center as a ratio of atlas font size
  float verticalCenterOffset = VERTICAL_CENTER_RATIO * ATLAS_FONT_SIZE * fontScale;
  quadPos.y -= verticalCenterOffset;

  // -------------------------------------------------------------------------
  // Step 9: Rotate quad to align with tangent
  // -------------------------------------------------------------------------
  // Rotation matrix from the reading direction
  // readingDir = (cos(angle), sin(angle)), so we can build rotation directly
  vec2 readingDir = tangent * readingSign;
  mat2 rotation = mat2(readingDir.x, readingDir.y, -readingDir.y, readingDir.x);

  // Convert pixel offset to WebGL units for rotation
  `).concat(h?"vec2 quadPosWebGL = quadPos * u_correctionRatio / u_sizeRatio; // Scaled mode":"vec2 quadPosWebGL = quadPos * pixelToGraph; // Fixed mode: use pixelToGraph for zoom-independent size",`

  // Rotate around character center on path
  vec2 rotatedOffset = rotation * quadPosWebGL;

  // Final position in graph space (using offset path position for above/below modes)
  vec2 worldPos = offsetPathPos + rotatedOffset;

  // -------------------------------------------------------------------------
  // Step 10: Transform to clip space
  // -------------------------------------------------------------------------
  vec3 clipPos = u_matrix * vec3(worldPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 11: Texture coordinates
  // -------------------------------------------------------------------------
  // Flip Y for texture coordinates (texture Y goes down, quad Y goes up)
  vec2 texCorner = vec2(a_quadCorner.x, 1.0 - a_quadCorner.y);
  v_texCoord = (a_texCoords.xy + texCorner * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 12: Pass color, border color, and alpha modifier
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
`).concat(r?`  v_borderColor = a_borderColor;
  v_borderColor.a *= bias;
  v_positionMode = positionMode;`:"",`
  v_alphaModifier = alphaModifier;

  // -------------------------------------------------------------------------
  // Step 13: Compute edge fade for soft truncation
  // -------------------------------------------------------------------------
  // Convert fade width from pixels to WebGL units
  `).concat(h?"float fadeWidthWebGL = FADE_WIDTH_PIXELS * u_correctionRatio / u_sizeRatio;":"float fadeWidthWebGL = FADE_WIDTH_PIXELS * pixelToGraph;",`

  // Compute the arc position of THIS VERTEX (not just character center)
  // The quad extends from charCenter - advance/2 to charCenter + advance/2
  // a_quadCorner.x is 0 for left edge, 1 for right edge
  float vertexLocalOffset = readingSign * (a_quadCorner.x - 0.5) * charAdvanceWebGL;
  float vertexArcOffset = charCenterOffset + vertexLocalOffset;

  // Compute distance from body edges (positive = inside body, negative = outside)
  float halfBody = bodyLength * 0.5;
  float distFromStart = vertexArcOffset + halfBody;  // Distance from body start edge
  float distFromEnd = halfBody - vertexArcOffset;    // Distance from body end edge
  float distFromEdge = min(distFromStart, distFromEnd);

  // Compute fade: 0 = fully visible (deep inside body), 1 = fully faded (at body edge)
  // Fade goes from 0 (at 2*fadeWidth inside) to 1 (at body edge)
  // This ensures text is fully transparent before reaching extremities
  v_edgeFade = 1.0 - smoothstep(0.0, fadeWidthWebGL * 2.0, distFromEdge);
}
`);return m}function Og(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.hasBorder,a=t===void 0?!1:t,r=`#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
`.concat(a?"in vec4 v_borderColor;":"",`
in float v_edgeFade;  // 0 = fully visible, 1 = fully faded
in float v_alphaModifier;  // 0-1 based on label visibility ratio
in float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(a?"in float v_positionMode;  // Position mode (0=over, 1=above, 2=below, 3=auto)":"",`

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;
`).concat(a?"uniform float u_borderWidth;  // Border width in SDF units (normalized)":"",`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Edge labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
  // SDF stores normalized distance: 0.5 = on edge, >0.5 = inside glyph
  float sdfValue = texture(u_atlas, v_texCoord).a;

  // Edge threshold accounting for SDF buffer padding
  float edge = 1.0 - u_sdfBuffer;

  // Scale gamma inversely with font scale so small labels get a wider AA band
  // (smoother) and large labels get a tighter band (sharper).
  float aaWidth = u_gamma / (u_pixelRatio * v_fontScale);

  // Apply edge fade for soft truncation at body boundaries
  // Also apply visibility-based alpha modifier for short edge labels
  float edgeAlpha = (1.0 - v_edgeFade) * v_alphaModifier;

`).concat(a?`  // Fill alpha: fully opaque inside the glyph
  float fillAlpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Only apply border for "over" position mode (v_positionMode == 0.0)
  // Labels positioned above/below/auto don't overlap the edge line and don't need borders
  if (v_positionMode < 0.5) {
    // Border rendering: compute alpha for both fill and border regions
    // Border extends from (edge - borderWidth) to edge
    float borderEdge = edge - u_borderWidth;

    // Border alpha: opaque in the border region (between borderEdge and edge)
    float borderAlpha = smoothstep(borderEdge - aaWidth, borderEdge + aaWidth, sdfValue);

    // Composite: fill on top of border
    // Border is visible where borderAlpha > 0 but fillAlpha < 1
    vec3 borderColorPremult = v_borderColor.rgb * v_borderColor.a * borderAlpha * edgeAlpha;
    vec3 fillColorPremult = v_color.rgb * v_color.a * fillAlpha * edgeAlpha;

    // Blend fill over border (fill replaces border where fill is opaque)
    float finalBorderAlpha = borderAlpha * (1.0 - fillAlpha);
    vec3 finalColor = fillColorPremult + v_borderColor.rgb * v_borderColor.a * finalBorderAlpha * edgeAlpha;
    float finalAlpha = (v_color.a * fillAlpha + v_borderColor.a * finalBorderAlpha) * edgeAlpha;

    fragColor = vec4(finalColor, finalAlpha);
  } else {
    // No border for above/below/auto positions - simple text rendering
    float finalAlpha = v_color.a * fillAlpha * edgeAlpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  }`:`  // Smooth transition from transparent to opaque at glyph edge
  float alpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Premultiplied alpha output
  float finalAlpha = v_color.a * alpha * edgeAlpha;
  fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);`,`
  #endif
}
`);return r}function Bg(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",r=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];a==="scaled"&&r.push("u_zoomSizeRatio"),t&&r.push("u_borderWidth");var o=G(e),n;try{for(o.s();!(n=o.n()).done;){var i=n.value,s=G(i.uniforms),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;r.includes(d.name)||r.push(d.name)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){o.e(u)}finally{o.f()}return r}function yc(e){var t=e.hasBorder,a=t===void 0?!1:t,r=e.fontSizeMode,o=r===void 0?"fixed":r;return{vertexShader:Ng(e),fragmentShader:Og({hasBorder:a}),uniforms:Bg(e.paths,a,o)}}var Gg=new Map;function Ug(e){switch(e){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function wc(e,t,a,r){var o=r.color,n=r.margin,i=r.textBorder,s=bc(r),l=s.paths,d=s.fontSizeMode,u=s.minVisibilityThreshold,c=s.fullVisibilityThreshold,h=s.keepUpright,f=!!i,p=yc({paths:l,hasBorder:f,fontSizeMode:d,minVisibilityThreshold:u,fullVisibilityThreshold:c,keepUpright:h}),v=(function(g){function m(x,b,w){var y;Q(this,m),y=fe(this,m,[x,b,w]),T(y,"atlasTexture",null),T(y,"atlasNeedsUpdate",!1),T(y,"refreshTimeout",null),T(y,"labelGlyphCache",new Map),T(y,"edgeAttributeTexture",null);var _=ot();if(y.attributeLayout=He([].concat(j(l),[_])),y.attrDescriptors=pn([].concat(j(l),[_]),y.attributeLayout),y.edgeAttributeTexture=new hn(x,y.attributeLayout),y.packedAttributeData=new Float32Array(y.attributeLayout.floatsPerItem),y.atlasManager=new ea,y.gamma=.025,y.sdfBuffer=nt.cutoff,y.atlasTexture=x.createTexture(),!y.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");x.bindTexture(x.TEXTURE_2D,y.atlasTexture),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.bindTexture(x.TEXTURE_2D,null),y.atlasManager.on(ea.ATLAS_UPDATED_EVENT,function(){y.atlasNeedsUpdate=!0,y.refreshTimeout!==null&&clearTimeout(y.refreshTimeout),y.refreshTimeout=setTimeout(function(){y.refreshTimeout=null,y.renderer.refresh()},0)});var E={family:"sans-serif",weight:"normal",style:"normal"};return y.defaultFontKey=y.atlasManager.registerFont(E),y}return he(m,g),J(m,[{key:"getDefinition",value:function(){var b=WebGL2RenderingContext,w=b.FLOAT,y=b.UNSIGNED_BYTE,_=b.TRIANGLE_STRIP,E=new Set,A=[],P=G(l),L;try{for(P.s();!(L=P.n()).done;){var F=L.value,R=G(F.attributes),M;try{for(R.s();!(M=R.n()).done;){var D=M.value,z=D.name.startsWith("a_")?D.name:"a_".concat(D.name);E.has(z)||(E.add(z),A.push({name:z,size:D.size,type:D.type}))}}catch(O){R.e(O)}finally{R.f()}}}catch(O){P.e(O)}finally{P.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:_,UNIFORMS:p.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:w},{name:"a_edgeAttrIndex",size:1,type:w},{name:"a_baseFontSize",size:1,type:w},{name:"a_charMetrics",size:4,type:w},{name:"a_charDims",size:4,type:w},{name:"a_texCoords",size:4,type:w},{name:"a_labelParams",size:2,type:w},{name:"a_color",size:4,type:y,normalized:!0}].concat(j(f?[{name:"a_borderColor",size:4,type:y,normalized:!0}]:[]),j(A.filter(function(O){return!["a_curvature","curvature"].includes(O.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:w}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(b,w){if(w.hidden||!w.text){this.labelGlyphCache.delete(b);return}var y=w.text,_=w.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,_);var E=[],A=[],P=0,L=G(y),F;try{for(L.s();!(F=L.n()).done;){var R=F.value,M=R.codePointAt(0);if(M===void 0){E.push(void 0),A.push(P);continue}var D=this.atlasManager.getGlyph(M,_);E.push(D),A.push(P),D&&(P+=D.advance)}}catch(z){L.e(z)}finally{L.f()}this.labelGlyphCache.set(b,{glyphs:E,xOffsets:A,totalWidth:P})}},{key:"processCharacter",value:function(b,w,y,_){var E,A,P,L=this.floats,F=this.STRIDE,R=b*F,M=this.labelGlyphCache.get(w.parentKey);if(!M||!M.glyphs[_]){for(var D=0;D<F;D++)L[R+D]=0;return}var z=M.glyphs[_],O=M.xOffsets[_],N=m.labelColor,S=N&&ee(N)==="object"&&"color"in N&&N.color?N.color:w.color,C=Ie(S),I=R;L[I++]=w.edgeIndex,L[I++]=(E=(A=this.edgeAttributeTexture)===null||A===void 0?void 0:A.getIndex(w.parentKey))!==null&&E!==void 0?E:0,L[I++]=w.size,L[I++]=O,L[I++]=z.advance,L[I++]=M.totalWidth,L[I++]=Ug(w.position),L[I++]=z.atlasWidth,L[I++]=z.atlasHeight,L[I++]=z.bearingX,L[I++]=-z.bearingY,L[I++]=z.atlasX,L[I++]=z.atlasY,L[I++]=z.atlasWidth,L[I++]=z.atlasHeight;var H=(P=m.labelMargin)!==null&&P!==void 0?P:w.margin;if(L[I++]=H,L[I++]=0,L[I++]=C,f&&i){var q;typeof i.color=="string"?q=i.color:q=i.color.color||"#ffffff",L[I++]=Ie(q)}var Z=new Set,X=G(l),K;try{for(X.s();!(K=X.n()).done;){var qe=K.value,Le=G(qe.attributes),dt;try{for(Le.s();!(dt=Le.n()).done;){var ca=dt.value,er=ca.name.startsWith("a_")?ca.name.slice(2):ca.name;if(er!=="curvature"&&!Z.has(er)){Z.add(er);for(var tr=0;tr<ca.size;tr++)L[I++]=0}}}catch(ar){Le.e(ar)}finally{Le.f()}}}catch(ar){X.e(ar)}finally{X.f()}}},{key:"processEdgeLabel",value:function(b,w,y){if(this.prepareLabelGlyphs(b,y),this.edgeAttributeTexture&&!y.hidden&&y.text){this.edgeAttributeTexture.allocate(b);var _=this.packedAttributeData;mn(this.attrDescriptors,y.edgeAttributes,_,"",Gg,0),this.edgeAttributeTexture.updateAllAttributes(b,_)}return ye(m,"processLabel",this,3)([b,w,y])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var b=this.normalProgram.gl,w=this.atlasManager.getTextures();if(w.length!==0){var y=w[0];b.bindTexture(b.TEXTURE_2D,this.atlasTexture),b.texImage2D(b.TEXTURE_2D,0,b.RGBA,y.width,y.height,0,b.RGBA,b.UNSIGNED_BYTE,y.data),b.bindTexture(b.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(b,w){var y=w.gl,_=w.uniformLocations,E=this.atlasManager.getTextures(),A=E.length>0?[E[0].width,E[0].height]:[1,1];if(y.uniformMatrix3fv(_.u_matrix,!1,b.matrix),y.uniform1f(_.u_sizeRatio,b.sizeRatio),y.uniform1f(_.u_correctionRatio,b.correctionRatio),y.uniform1f(_.u_pixelRatio,b.pixelRatio),y.uniform1f(_.u_cameraAngle,b.cameraAngle),y.uniform1f(_.u_sdfBufferPixels,nt.buffer),y.uniform2f(_.u_resolution,b.width,b.height),y.uniform2f(_.u_atlasSize,A[0],A[1]),y.uniform1f(_.u_gamma,this.gamma),y.uniform1f(_.u_sdfBuffer,this.sdfBuffer),y.activeTexture(y.TEXTURE0),y.bindTexture(y.TEXTURE_2D,this.atlasTexture),y.uniform1i(_.u_atlas,0),_.u_nodeDataTexture!==void 0&&y.uniform1i(_.u_nodeDataTexture,b.nodeDataTextureUnit),_.u_nodeDataTextureWidth!==void 0&&y.uniform1i(_.u_nodeDataTextureWidth,b.nodeDataTextureWidth),_.u_edgeDataTexture!==void 0&&y.uniform1i(_.u_edgeDataTexture,b.edgeDataTextureUnit),_.u_edgeDataTextureWidth!==void 0&&y.uniform1i(_.u_edgeDataTextureWidth,b.edgeDataTextureWidth),_.u_edgeFrameTexture!==void 0&&y.uniform1i(_.u_edgeFrameTexture,b.edgeFrameTextureUnit),_.u_edgeFrameTextureWidth!==void 0&&y.uniform1i(_.u_edgeFrameTextureWidth,b.edgeFrameTextureWidth),f&&i&&_.u_borderWidth!==void 0){var P=i.width/nt.buffer*this.sdfBuffer;y.uniform1f(_.u_borderWidth,P)}if(this.edgeAttributeTexture&&_.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Rt),y.uniform1i(_.u_edgeAttributeTexture,Rt),y.uniform1i(_.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),y.uniform1i(_.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),d==="scaled"&&_.u_zoomSizeRatio!==void 0){var L=this.renderer.getSetting("zoomToSizeRatioFunction"),F=1/L(b.zoomRatio);y.uniform1f(_.u_zoomSizeRatio,F)}}},{key:"renderProgram",value:function(b,w){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),ye(m,"renderProgram",this,3)([b,w])}},{key:"registerFont",value:function(b){var w=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",y=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:b,weight:w,style:y})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(b,w){var y=w||this.defaultFontKey,_=G(b),E;try{for(_.s();!(E=_.n()).done;){var A=E.value;this.atlasManager.ensureGlyphs(A,y)}}catch(P){_.e(P)}finally{_.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(b,w){var y=w||this.defaultFontKey;this.atlasManager.ensureGlyphs(b,y),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var _=0,E=G(b),A;try{for(E.s();!(A=E.n()).done;){var P=A.value,L=P.codePointAt(0);if(L!==void 0){var F=this.atlasManager.getGlyph(L,y);F&&(_+=F.advance)}}}catch(R){E.e(R)}finally{E.f()}return _}},{key:"measureLabel",value:function(b,w,y){var _=this.measureLabelAtlasWidth(b,y),E=w/nt.fontSize;return{width:_*E,height:w,textHeight:w}}},{key:"kill",value:function(){var b=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(b.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),ye(m,"kill",this,3)([])}}])})(rs);return T(v,"labelColor",o),T(v,"labelMargin",n),new v(e,t,a)}function Wg(){var e=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:e,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function ls(e,t,a,r,o,n,i){var s,l,d=hc(r),u=d.paths,c=d.layers,h=d.defaultHead,f=d.defaultTail,p=[Wg()].concat(j(d.extremities)),v={},g={};u.forEach(function(R,M){return v[R.name]=M}),p.forEach(function(R,M){return g[R.name]=M});var m=(s=g[h])!==null&&s!==void 0?s:0,x=(l=g[f])!==null&&l!==void 0?l:0,b=null,w=He([].concat(j(u),j(c))),y=(function(R){function M(D,z,O){var N;Q(this,M),b||(b=Zi({paths:u,extremities:p,layers:c,antialias:o})),N=fe(this,M,[D,z,O]),T(N,"layerLifecycles",new Map),T(N,"needsShaderRegeneration",!1),T(N,"edgeAttributeTexture",null),T(N,"layout",w),T(N,"attrDescriptors",[]),T(N,"lifecycleIndexOffset",u.length),N._pickingBuffer=z,N.edgeAttributeTexture=new hn(D,N.layout),N.packedAttributeData=new Float32Array(N.layout.floatsPerItem),c.forEach(function(C,I){if(C.lifecycle){var H={gl:D,renderer:{refresh:function(){return O.refresh()}},getUniformLocation:function(Z){return D.getUniformLocation(N.normalProgram.program,Z)},requestShaderRegeneration:function(){N.needsShaderRegeneration=!0},requestRefresh:function(){O.refresh()}};N.layerLifecycles.set(I,C.lifecycle(H))}}),N.layerLifecycles.forEach(function(C){var I;return(I=C.init)===null||I===void 0?void 0:I.call(C)});var S=new Map;return N.layerLifecycles.forEach(function(C,I){C.getAttributeData&&S.set(u.length+I,C)}),N.attrDescriptors=pn([].concat(j(u),j(c)),N.layout,S),N}return he(M,R),J(M,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(z,O,N){var S=z,C=0,I=m,H=x,q=O?S.selfLoopPath:N&&S.parallelPath?S.parallelPath:S.path;q&&v[q]!==void 0&&(C=v[q]),S.head&&S.head!=="none"&&g[S.head]!==void 0&&(I=g[S.head]),S.tail&&S.tail!=="none"&&g[S.tail]!==void 0&&(H=g[S.tail]);var Z=p[I],X=p[H];return{pathId:C,headId:I,tailId:H,headLengthRatio:Qe(Z.length)?0:Z.length,tailLengthRatio:Qe(X.length)?0:X.length}}},{key:"getDefinition",value:function(){var z=WebGL2RenderingContext,O=z.TRIANGLE_STRIP,N=O,S=b;return{VERTICES:S.verticesPerEdge,VERTEX_SHADER_SOURCE:S.vertexShader,FRAGMENT_SHADER_SOURCE:S.fragmentShader,METHOD:N,UNIFORMS:S.uniforms,ATTRIBUTES:S.attributes,CONSTANT_ATTRIBUTES:S.constantAttributes,CONSTANT_DATA:S.constantData}}},{key:"maybeRegenerateShaders",value:function(){var z=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var O=c.map(function(Z,X){var K=z.layerLifecycles.get(X);return K!=null&&K.regenerate?K.regenerate():Z});b=Zi({paths:u,extremities:p,layers:O,antialias:this.renderer.getSetting("antialiasEdges")});var N=this.normalProgram.gl,S=this.normalProgram,C=S.program,I=S.buffer,H=S.vertexShader,q=S.fragmentShader;N.deleteProgram(C),N.deleteBuffer(I),N.deleteShader(H),N.deleteShader(q),this.normalProgram=this.getProgramInfo("normal",N,b.vertexShader,b.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(z,O,N,S,C,I){var H=O*this.STRIDE;if(C.visibility==="hidden"||N.visibility==="hidden"||S.visibility==="hidden"){for(var q=H+this.STRIDE;H<q;H++)this.floats[H]=0;this.floats[O*this.STRIDE]=Xu;return}this.processVisibleItem(Zt(z),H,N,S,C,I)}},{key:"processVisibleItem",value:function(z,O,N,S,C,I){var H,q=this.floats,Z=this.ints;q[O++]=I,q[O++]=Ie(C.color),Z[O++]=z,q[O++]=(H=C.opacity)!==null&&H!==void 0?H:1;var X=this.packedAttributeData;mn(this.attrDescriptors,C,X,C.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(I,X)}},{key:"setUniforms",value:function(z,O){var N=this,S=O.gl,C=O.uniformLocations;C.u_matrix&&S.uniformMatrix3fv(C.u_matrix,!1,z.matrix),C.u_sizeRatio&&S.uniform1f(C.u_sizeRatio,z.sizeRatio),C.u_correctionRatio&&S.uniform1f(C.u_correctionRatio,z.correctionRatio),C.u_zoomRatio&&S.uniform1f(C.u_zoomRatio,z.zoomRatio),C.u_pixelRatio&&S.uniform1f(C.u_pixelRatio,z.pixelRatio),C.u_cameraAngle&&S.uniform1f(C.u_cameraAngle,z.cameraAngle),C.u_feather&&S.uniform1f(C.u_feather,z.antiAliasingFeather),C.u_minEdgeThickness&&S.uniform1f(C.u_minEdgeThickness,z.minEdgeThickness),C.u_pickingPadding&&S.uniform1f(C.u_pickingPadding,z.edgePickingPadding),C.u_nodeDataTexture&&S.uniform1i(C.u_nodeDataTexture,z.nodeDataTextureUnit),C.u_nodeDataTextureWidth&&S.uniform1i(C.u_nodeDataTextureWidth,z.nodeDataTextureWidth),C.u_edgeDataTexture&&S.uniform1i(C.u_edgeDataTexture,z.edgeDataTextureUnit),C.u_edgeDataTextureWidth&&S.uniform1i(C.u_edgeDataTextureWidth,z.edgeDataTextureWidth),C.u_edgeFrameTexture&&S.uniform1i(C.u_edgeFrameTexture,z.edgeFrameTextureUnit),C.u_edgeFrameTextureWidth&&S.uniform1i(C.u_edgeFrameTextureWidth,z.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Rt),C.u_edgeAttributeTexture&&S.uniform1i(C.u_edgeAttributeTexture,Rt),C.u_edgeAttributeTextureWidth&&S.uniform1i(C.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),C.u_edgeAttributeTexelsPerEdge&&S.uniform1i(C.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var I=new Set;u.forEach(function(H){H.uniforms.forEach(function(q){I.has(q.name)||(I.add(q.name),N.setTypedUniform(q,O))})}),p.forEach(function(H){H.uniforms.forEach(function(q){I.has(q.name)||(I.add(q.name),N.setTypedUniform(q,O))})}),c.forEach(function(H){H.uniforms.forEach(function(q){I.has(q.name)||(I.add(q.name),N.setTypedUniform(q,O))})})}},{key:"render",value:function(z,O,N){this.maybeRegenerateShaders(),ye(M,"render",this,3)([z,O,N])}},{key:"renderProgram",value:function(z,O){this.layerLifecycles.forEach(function(N){var S;return(S=N.beforeRender)===null||S===void 0?void 0:S.call(N)}),ye(M,"renderProgram",this,3)([z,O])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(z){var O;return(O=z.kill)===null||O===void 0?void 0:O.call(z)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),ye(M,"kill",this,3)([])}}])})(st),_=p[m],E=p[x],A=W({paths:u,headLengthRatio:Qe(_.length)?0:_.length,tailLengthRatio:Qe(E.length)?0:E.length},r.label),P=bc(A),L=function(){return{labelProgram:wc(e,null,a,A),labelBackgroundProgram:xc(e,t,a,{shaderConfig:P})}},F=new mc(e,{paths:u,extremities:p,layers:c,nodeShapes:n,nodeLayers:i});return{edgeProgram:new y(e,null,a),createLabelPrograms:L,framePass:F}}function $g(e){return ee(e)==="object"&&"uniforms"in e&&Array.isArray(e.uniforms)}function Hg(e){return ee(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function qg(e){return ee(e)==="object"&&"uniforms"in e&&"attributes"in e&&"segments"in e}function Vg(e){return ee(e)==="object"&&"uniforms"in e&&"attributes"in e&&"length"in e}function jg(e){return ee(e)==="object"&&"uniforms"in e&&"attributes"in e&&"glsl"in e}function Xg(e){return ee(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Yg(e){return ee(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Kg(e){return ee(e)==="object"&&"glsl"in e&&"name"in e&&!("uniforms"in e)}function Zg(e){if($g(e))return e;if(Xg(e))return{name:e.name,glsl:e.glsl,inradiusFactor:e.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(e)))}function Qg(e){if(Hg(e))return e;if(iu(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(e)))}function Jg(e){if(qg(e))return e;if(Yg(e))return{name:e.name,glsl:e.glsl,segments:e.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(e)))}function ev(e){if(jg(e))return e;if(su(e))return{name:e.name,glsl:e.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(e)))}function tv(e){if(Vg(e))return e;if(Kg(e))return{name:e.name,glsl:e.glsl,length:e.length,widthFactor:e.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(e)))}function _c(e){var t,a,r=(t=e?.shapes)!==null&&t!==void 0?t:Pr.shapes,o=(a=e?.layers)!==null&&a!==void 0?a:Pr.layers,n=r.map(Zg),i=o.map(Qg);if(n.length===0)throw new Error("At least one node shape must be specified.");if(i.length===0)throw new Error("At least one node layer must be specified.");return{shapes:n,layers:i}}function av(e){var t,a,r,o=(t=e?.paths)!==null&&t!==void 0?t:za.paths,n=(a=e?.extremities)!==null&&a!==void 0?a:za.extremities,i=(r=e?.layers)!==null&&r!==void 0?r:za.layers,s=o.map(Jg),l=n.map(tv).filter(function(u){return u!==null}),d=i.map(ev);if(s.length===0)throw new Error("At least one edge path must be specified.");if(d.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:d}}function Sc(e,t){var a={},r=G(e),o;try{for(r.s();!(o=r.n()).done;){var n=o.value;n.variables&&Object.assign(a,n.variables)}}catch(i){r.e(i)}finally{r.f()}return Object.assign(a,t||{}),a}function Tc(e,t,a,r,o){var n=_c(r),i=n.shapes,s=n.layers,l=Sc(i,r?.variables),d=ns(e,t,a,{shapes:i,layers:s,label:r?.label,backdrop:r?.backdrop,labelAttachments:r?.labelAttachments},o);return W(W({},d),{},{variables:l})}function Cc(e,t,a,r,o,n){var i=av(r),s=i.paths,l=i.extremities,d=i.layers,u=_c(n),c=u.shapes,h=u.layers,f=Sc(s,r?.variables),p=ls(e,t,a,{paths:s,extremities:l,layers:d,defaultHead:r?.defaultHead,defaultTail:r?.defaultTail,label:r?.label},o,c,h);return W(W({},p),{},{variables:f,paths:s})}var rv=2;function Ec(e,t,a){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:rv,o=t.canvas,n=o.width,i=o.height,s=a.x,l=a.y,d=a.rowHeight,u=a.maxRowWidth,c={},h=[],f=G(e),p;try{for(f.s();!(p=f.n()).done;){var v=p.value,g=v.width+r,m=v.height+r;if(g>n||m>i||s+g>n&&l+d+m>i){h.push(v);continue}s+g>n&&(u=Math.max(u,s),s=0,l+=d,d=m),v.draw(t,s,l),c[v.key]={x:s,y:l,width:v.width,height:v.height},s+=g,d=Math.max(d,m)}}catch(x){f.e(x)}finally{f.f()}return u=Math.max(u,s),{atlas:c,cursor:{x:s,y:l,rowHeight:d,maxRowWidth:u},remaining:h}}function Me(e,t,a,r){var o=Object.defineProperty;try{o({},"",{})}catch{o=0}Me=function(n,i,s,l){function d(u,c){Me(n,u,function(h){return this._invoke(u,c,h)})}i?o?o(n,i,{value:s,enumerable:!l,configurable:!l,writable:!l}):n[i]=s:(d("next",0),d("throw",1),d("return",2))},Me(e,t,a,r)}function Ne(){var e,t,a=typeof Symbol=="function"?Symbol:{},r=a.iterator||"@@iterator",o=a.toStringTag||"@@toStringTag";function n(f,p,v,g){var m=p&&p.prototype instanceof s?p:s,x=Object.create(m.prototype);return Me(x,"_invoke",(function(b,w,y){var _,E,A,P=0,L=y||[],F=!1,R={p:0,n:0,v:e,a:M,f:M.bind(e,4),d:function(D,z){return _=D,E=0,A=e,R.n=z,i}};function M(D,z){for(E=D,A=z,t=0;!F&&P&&!O&&t<L.length;t++){var O,N=L[t],S=R.p,C=N[2];D>3?(O=C===z)&&(A=N[(E=N[4])?5:(E=3,3)],N[4]=N[5]=e):N[0]<=S&&((O=D<2&&S<N[1])?(E=0,R.v=z,R.n=N[1]):S<C&&(O=D<3||N[0]>z||z>C)&&(N[4]=D,N[5]=z,R.n=C,E=0))}if(O||D>1)return i;throw F=!0,z}return function(D,z,O){if(P>1)throw TypeError("Generator is already running");for(F&&z===1&&M(z,O),E=z,A=O;(t=E<2?e:A)||!F;){_||(E?E<3?(E>1&&(R.n=-1),M(E,A)):R.n=A:R.v=A);try{if(P=2,_){if(E||(D="next"),t=_[D]){if(!(t=t.call(_,A)))throw TypeError("iterator result is not an object");if(!t.done)return t;A=t.value,E<2&&(E=0)}else E===1&&(t=_.return)&&t.call(_),E<2&&(A=TypeError("The iterator does not provide a '"+D+"' method"),E=1);_=e}else if((t=(F=R.n<0)?A:b.call(w,R))!==i)break}catch(N){_=e,E=1,A=N}finally{P=1}}return{value:t,done:F}}})(f,v,g),!0),x}var i={};function s(){}function l(){}function d(){}t=Object.getPrototypeOf;var u=[][r]?t(t([][r]())):(Me(t={},r,function(){return this}),t),c=d.prototype=s.prototype=Object.create(u);function h(f){return Object.setPrototypeOf?Object.setPrototypeOf(f,d):(f.__proto__=d,Me(f,o,"GeneratorFunction")),f.prototype=Object.create(c),f}return l.prototype=d,Me(c,"constructor",d),Me(d,"constructor",l),l.displayName="GeneratorFunction",Me(d,o,"GeneratorFunction"),Me(c),Me(c,o,"Generator"),Me(c,r,function(){return this}),Me(c,"toString",function(){return"[object Generator]"}),(Ne=function(){return{w:n,m:h}})()}function Ac(e,t,a,r,o,n,i){try{var s=e[n](i),l=s.value}catch(d){return void a(d)}s.done?t(l):Promise.resolve(l).then(r,o)}function Va(e){return function(){var t=this,a=arguments;return new Promise(function(r,o){var n=e.apply(t,a);function i(l){Ac(n,r,o,i,s,"next",l)}function s(l){Ac(n,r,o,i,s,"throw",l)}i(void 0)})}}var vn=new Map,Lc=!1;function ov(e){return new Promise(function(t,a){var r=new FileReader;r.onload=function(){return t(r.result)},r.onerror=a,r.readAsDataURL(e)})}function nv(e){if(!vn.has(e)){var t=fetch(e).then(function(a){return a.blob()}).then(ov).catch(function(){return vn.delete(e),null});vn.set(e,t)}return vn.get(e)}function iv(e){return ds.apply(this,arguments)}function ds(){return ds=Va(Ne().m(function e(t){var a,r,o;return Ne().w(function(n){for(;;)switch(n.n){case 0:return a=document.createElement("div"),a.innerHTML=t,r=Array.from(a.querySelectorAll("img[src]")),o=r.filter(function(i){return!i.getAttribute("src").startsWith("data:")}),n.n=1,Promise.all(o.map((function(){var i=Va(Ne().m(function s(l){var d;return Ne().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,nv(l.getAttribute("src"));case 1:d=u.v,d&&l.setAttribute("src",d);case 2:return u.a(2)}},s)}));return function(s){return i.apply(this,arguments)}})()));case 1:return n.a(2,a.innerHTML)}},e)})),ds.apply(this,arguments)}function Rc(e){return us.apply(this,arguments)}function us(){return us=Va(Ne().m(function e(t){var a,r,o,n,i,s,l,d,u,c,h,f,p,v=arguments;return Ne().w(function(g){for(;;)switch(g.n){case 0:if(a=v.length>1&&v[1]!==void 0?v[1]:1,r=t instanceof SVGElement?new XMLSerializer().serializeToString(t):t,o=new DOMParser,n=o.parseFromString(r,"image/svg+xml"),i=n.querySelector("svg"),i){g.n=1;break}return g.a(2,null);case 1:if(s=parseFloat(i.getAttribute("width")||""),l=parseFloat(i.getAttribute("height")||""),(!(s>0)||!(l>0))&&(d=i.getAttribute("viewBox"),d&&(u=d.trim().split(/[\s,]+/),s=parseFloat(u[2]),l=parseFloat(u[3]))),!(!(s>0)||!(l>0))){g.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),g.a(2,null);case 2:return c=Math.ceil(s*a),h=Math.ceil(l*a),f=new Blob([r],{type:"image/svg+xml"}),p=URL.createObjectURL(f),g.a(2,new Promise(function(m){var x=new Image;x.onload=function(){var b=document.createElement("canvas");b.width=c,b.height=h,b.getContext("2d").drawImage(x,0,0,c,h),URL.revokeObjectURL(p);try{b.getContext("2d").getImageData(0,0,1,1)}catch(w){if(w instanceof DOMException&&w.name==="SecurityError"){Lc||(Lc=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),m(null);return}throw w}m(b)},x.onerror=function(){URL.revokeObjectURL(p),m(null)},x.src=p}))}},e)})),us.apply(this,arguments)}function sv(e,t){var a=document.createElement("div");a.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",a.innerHTML=(t?"<style>".concat(t,"</style>"):"")+e,document.body.appendChild(a);var r=a.getBoundingClientRect(),o=r.width,n=r.height;return document.body.removeChild(a),{width:Math.ceil(o),height:Math.ceil(n)}}function lv(e,t,a,r){return cs.apply(this,arguments)}function cs(){return cs=Va(Ne().m(function e(t,a,r,o){var n,i,s,l,d,u,c,h,f=arguments;return Ne().w(function(p){for(;;)switch(p.n){case 0:return n=f.length>4&&f[4]!==void 0?f[4]:1,i=t instanceof HTMLElement?t.outerHTML:t,p.n=1,iv(i);case 1:return s=p.v,(r==null||o==null)&&(l=sv(s,a),r=r??l.width,o=o??l.height),d=Math.ceil(r*n),u=Math.ceil(o*n),c=a?"<style>".concat(a,"</style>"):"",h='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(d,'" height="').concat(u,'" viewBox="0 0 ').concat(r," ").concat(o,'">')+'<foreignObject width="'.concat(r,'" height="').concat(o,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(c).concat(s,"</body>")+"</foreignObject></svg>",p.a(2,Rc(h,1))}},e)})),cs.apply(this,arguments)}function dv(e){return fs.apply(this,arguments)}function fs(){return fs=Va(Ne().m(function e(t){var a,r=arguments,o;return Ne().w(function(n){for(;;)switch(n.n){case 0:a=r.length>1&&r[1]!==void 0?r[1]:1,o=t.type,n.n=o==="canvas"?1:o==="svg"?2:o==="html"?3:4;break;case 1:return n.a(2,t.canvas);case 2:return n.a(2,Rc(t.svg,a));case 3:return n.a(2,lv(t.html,t.css,t.width,t.height,a));case 4:return n.a(2)}},e)})),fs.apply(this,arguments)}var qa=2048,Dc=(function(){function e(t,a,r){Q(this,e),T(this,"cache",new Map),T(this,"pending",new Set),T(this,"atlas",{}),T(this,"glTexture",null),T(this,"dirty",!0),this.gl=t,this.renderers=a,this.scheduleRender=r,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=qa,this.packCanvas.height=qa,this.packCtx=this.packCanvas.getContext("2d")}return J(e,[{key:"renderAttachment",value:function(a,r,o){var n=this,i="".concat(a,":").concat(r);if(!(this.cache.has(i)||this.pending.has(i))){var s=this.renderers[r];if(s){var l=s(o);if(l){this.pending.add(i);var d=o.pixelRatio;Promise.resolve(l).then((function(){var u=Va(Ne().m(function c(h){var f;return Ne().w(function(p){for(;;)switch(p.n){case 0:if(n.pending.has(i)){p.n=1;break}return p.a(2);case 1:if(n.pending.delete(i),h){p.n=2;break}return p.a(2);case 2:return p.n=3,dv(h,d);case 3:if(f=p.v,!(!f||f.width===0||f.height===0)){p.n=4;break}return p.a(2);case 4:n.cache.set(i,{image:f,width:f.width,height:f.height}),n.dirty=!0,n.scheduleRender();case 5:return p.a(2)}},c)}));return function(c){return u.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var a=[];if(this.cache.forEach(function(d,u){a.push({key:u,width:d.width,height:d.height,draw:function(h,f,p){h.drawImage(d.image,f,p)}})}),a.length===0){this.atlas={},this.deleteGLTexture();return}var r={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,qa,qa);var o=Ec(a,this.packCtx,r),n=o.atlas,i=o.remaining;this.atlas=n,i.length>0&&console.warn("Sigma: ".concat(i.length," label attachment(s) could not fit in the ").concat(qa,"x").concat(qa," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Gr),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(a){if(this.glTexture){var r=this.gl;r.activeTexture(r.TEXTURE0+a),r.bindTexture(r.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(a,r){var o="".concat(a,":").concat(r);return this.atlas[o]||null}},{key:"invalidateNode",value:function(a){var r="".concat(a,":"),o=G(this.cache.keys()),n;try{for(o.s();!(n=o.n()).done;){var i=n.value;i.startsWith(r)&&(this.cache.delete(i),this.dirty=!0)}}catch(u){o.e(u)}finally{o.f()}var s=G(this.pending),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;d.startsWith(r)&&this.pending.delete(d)}}catch(u){s.e(u)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),hs=(function(){function e(t){Q(this,e),T(this,"buckets",new Map),T(this,"keyDepth",new Map);var a=G(t),r;try{for(a.s();!(r=a.n()).done;){var o=r.value;this.buckets.set(o,new Set)}}catch(n){a.e(n)}finally{a.f()}}return J(e,[{key:"has",value:function(a){return this.keyDepth.has(a)}},{key:"getBucket",value:function(a){return this.buckets.get(a)}},{key:"set",value:function(a,r){var o,n=this.keyDepth.get(a);if(n!==r){var i=this.buckets.get(r);if(!i)throw new Error('Sigma: "'.concat(r,'" is not a declared depth layer'));n!==void 0&&((o=this.buckets.get(n))===null||o===void 0||o.delete(a)),i.add(a),this.keyDepth.set(a,r)}}},{key:"remove",value:function(a){var r=this.keyDepth.get(a);r!==void 0&&(this.buckets.get(r).delete(a),this.keyDepth.delete(a))}},{key:"clearAll",value:function(){var a=G(this.buckets.values()),r;try{for(a.s();!(r=a.n()).done;){var o=r.value;o.clear()}}catch(n){a.e(n)}finally{a.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(a,r){var o=this.buckets.get(a);return!o||o.size===0?[]:j(o).sort(function(n,i){return r(n)-r(i)})}}])})(),kc=(function(e){function t(a,r){return Q(this,t),fe(this,t,[a,2,r])}return he(t,e),J(t,[{key:"updateNode",value:function(r,o,n,i,s,l,d,u){var c=this.indexMap.get(r);if(c===void 0)throw new Error('Node "'.concat(r,'" not allocated in NodeDataTexture'));var h=We(u),f=oe(h,4),p=f[0],v=f[1],g=f[2],m=f[3],x=c*2*4;this.data[x]=o,this.data[x+1]=n,this.data[x+2]=i,this.data[x+3]=s,this.data[x+4]=l,this.data[x+5]=d,this.data[x+6]=p*65536+v*256+g,this.data[x+7]=m/255,this.markDirty(c)}}])})(Br),uv=1024,cv=1.5,ps=(function(){function e(t,a){var r;if(Q(this,e),T(this,"texture",null),T(this,"framebuffer",null),!t.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=t,this.maxTextureSize=t.getParameter(t.MAX_TEXTURE_SIZE),this.channels=a.channels,this.capacity=this.roundUpToPowerOfTwo((r=a.initialCapacity)!==null&&r!==void 0?r:uv);var o=this.computeDimensions(this.capacity);this.textureWidth=o.width,this.textureHeight=o.height,this.create()}return J(e,[{key:"roundUpToPowerOfTwo",value:function(a){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,a))))}},{key:"computeDimensions",value:function(a){var r=Math.min(a,this.maxTextureSize),o=Math.ceil(a/r);return{width:r,height:o}}},{key:"create",value:function(){var a=this.gl,r=this.channels===1?a.R32F:a.RGBA32F,o=this.channels===1?a.RED:a.RGBA;if(this.texture=a.createTexture(),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,r,this.textureWidth,this.textureHeight,0,o,a.FLOAT,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),this.framebuffer=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,this.framebuffer),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,this.texture,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindTexture(a.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(a){if(!(a<=this.capacity)){var r=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(a*cv));var o=this.computeDimensions(this.capacity);this.textureWidth=o.width,this.textureHeight=o.height,this.texture&&r.deleteTexture(this.texture),this.framebuffer&&r.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var a=this.gl;a.bindFramebuffer(a.FRAMEBUFFER,this.framebuffer),a.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(a){var r=this.gl;r.activeTexture(r.TEXTURE0+a),r.bindTexture(r.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var a=this.gl;this.texture&&(a.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(a.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),Pc=(function(e){function t(a,r){return Q(this,t),fe(this,t,[a,2,r])}return he(t,e),J(t,[{key:"updateEdge",value:function(r,o,n,i,s,l){var d=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,u=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,c=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,h=this.indexMap.get(r);if(h===void 0)throw new Error('Edge "'.concat(r,'" not allocated in EdgeDataTexture'));var f=h*this.TEXELS_PER_ITEM*4;this.data[f+0]=o,this.data[f+1]=n,this.data[f+2]=i,this.data[f+3]=0,this.data[f+4]=s,this.data[f+5]=l,this.data[f+6]=d,this.data[f+7]=(u&15)<<4|c&15,this.markDirty(h)}}])})(Br);var YS=ut(Yt()),KS=ut(Yo());function fv(e,t){if(e==null)return{};var a={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;a[r]=e[r]}return a}function Fc(e,t){if(e==null)return{};var a,r,o=fv(e,t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);for(r=0;r<n.length;r++)a=n[r],t.indexOf(a)===-1&&{}.propertyIsEnumerable.call(e,a)&&(o[a]=e[a])}return o}var hv=["factor"],pv=["factor"],zc=1.5,ms={x:.5,y:.5,angle:0,ratio:1},Ic=(function(e){function t(){var a;Q(this,t);for(var r=arguments.length,o=new Array(r),n=0;n<r;n++)o[n]=arguments[n];return a=fe(this,t,[].concat(o)),T(a,"minRatio",null),T(a,"maxRatio",null),T(a,"enabled",!0),T(a,"enabledZooming",!0),T(a,"enabledPanning",!0),T(a,"enabledRotation",!0),T(a,"constrainState",null),T(a,"state",W({},ms)),T(a,"previousState",W({},ms)),T(a,"nextFrame",null),T(a,"currentAnimationFrom",null),T(a,"currentAnimationTo",null),T(a,"animationCallback",null),a}return he(t,e),J(t,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return W({},this.state)}},{key:"getPreviousState",value:function(){return W({},this.previousState)}},{key:"getBoundedRatio",value:function(r){var o=r;return typeof this.minRatio=="number"&&(o=Math.max(o,this.minRatio)),typeof this.maxRatio=="number"&&(o=Math.min(o,this.maxRatio)),o}},{key:"validateState",value:function(r){var o=this.getState();return this.enabledPanning&&typeof r.x=="number"&&(o.x=r.x),this.enabledPanning&&typeof r.y=="number"&&(o.y=r.y),this.enabledZooming&&typeof r.ratio=="number"&&(o.ratio=this.getBoundedRatio(r.ratio)),this.enabledRotation&&typeof r.angle=="number"&&(o.angle=r.angle),this.constrainState?this.constrainState(o):o}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(r){if(!this.enabled)return this;var o=this.validateState(r);return _u(this.state,o)?this:(this.previousState=this.state,this.state=o,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(r){return this.setState(r(this.getState())),this}},{key:"animate",value:function(r,o){var n=this;return this.enabled?new Promise(function(i){return n.runAnimation(r,W(W({},Cu),o),i)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=r.factor,n=o===void 0?zc:o,i=Fc(r,hv);return this.animate({ratio:this.ratio/n},i)}},{key:"zoomOut",value:function(){var r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=r.factor,n=o===void 0?zc:o,i=Fc(r,pv);return this.animate({ratio:this.ratio*n},i)}},{key:"reset",value:function(r){return this.animate(ms,r)}},{key:"runAnimation",value:function(r,o,n){var i=this,s=Ho(o.easing),l=Date.now(),d=this.getState(),u=this.validateState(r),c=function(){if(!i.enabled){i.cancelAnimation();return}var f=o.duration>0?(Date.now()-l)/o.duration:1;if(f>=1){i.nextFrame=null,i.setState(u),i.resolveAnimation(),i.emitAnimationEnd(!0);return}var p=s(f);i.setState({x:d.x+(u.x-d.x)*p,y:d.y+(u.y-d.y)*p,angle:d.angle+(u.angle-d.angle)*p,ratio:d.ratio+(u.ratio-d.ratio)*p}),i.nextFrame=requestAnimationFrame(c)};this.cancelAnimation(),this.currentAnimationFrom=d,this.currentAnimationTo=u,this.animationCallback=n,this.emit("animationStart",{from:d,to:u}),c()}},{key:"resolveAnimation",value:function(){var r=this.animationCallback;this.animationCallback=null,r&&r()}},{key:"emitAnimationEnd",value:function(r){var o=this.currentAnimationFrom,n=this.currentAnimationTo;!o||!n||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:o,to:n,completed:r}))}}],[{key:"from",value:function(r){var o=new t;return o.setState(r)}}])})(Xo);function Oe(e,t){var a=t.getBoundingClientRect();return{x:e.clientX-a.left,y:e.clientY-a.top}}function lt(e,t){var a=W(W({},Oe(e,t)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){a.sigmaDefaultPrevented=!0},original:e});return a}function oa(e){var t="x"in e?e:W(W({},e.touches[0]||e.previousTouches[0]),{},{original:e.original,sigmaDefaultPrevented:e.sigmaDefaultPrevented,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0,t.sigmaDefaultPrevented=!0}});return t}function mv(e,t){var a=lt(e,t);return a.delta=Zc(e),a}var gv=2;function yn(e){for(var t=[],a=0,r=Math.min(e.length,gv);a<r;a++)t.push(e[a]);return t}function Wr(e,t,a){var r={touches:yn(e.touches).map(function(o){return Oe(o,a)}),previousTouches:t.map(function(o){return Oe(o,a)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){r.sigmaDefaultPrevented=!0},original:e};return r}function Zc(e){if(typeof e.deltaY<"u")return e.deltaY*-3/360;if(typeof e.detail<"u")return e.detail/-9;throw new Error("Captor: could not extract delta from event.")}var Qc=(function(e){function t(a,r){var o;return Q(this,t),o=fe(this,t),o.container=a,o.renderer=r,o}return he(t,e),J(t)})(Xo),vv=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],xv=vv.reduce(function(e,t){return W(W({},e),{},T({},t,Qo[t]))},{});function $r(e){return e instanceof PointerEvent&&e.pointerType==="touch"}var bv=(function(e){function t(a,r){var o;return Q(this,t),o=fe(this,t,[a,r]),T(o,"enabled",!0),T(o,"draggedEvents",0),T(o,"downStartTime",null),T(o,"lastMouseX",null),T(o,"lastMouseY",null),T(o,"isMouseDown",!1),T(o,"isMoving",!1),T(o,"isPanningStage",!1),T(o,"movingTimeout",null),T(o,"startCameraState",null),T(o,"clicks",0),T(o,"doubleClickTimeout",null),T(o,"isRightMouseDown",!1),T(o,"startRotationAngle",null),T(o,"startCameraAngle",null),T(o,"currentWheelDirection",0),T(o,"lastWheelAnimationId",0),T(o,"settings",xv),o.handleRightClick=o.handleRightClick.bind(o),o.handleDown=o.handleDown.bind(o),o.handleUp=o.handleUp.bind(o),o.handleMove=o.handleMove.bind(o),o.handleWheel=o.handleWheel.bind(o),o.handleLeave=o.handleLeave.bind(o),o.handleEnter=o.handleEnter.bind(o),a.addEventListener("contextmenu",o.handleRightClick,{capture:!1}),a.addEventListener("pointerdown",o.handleDown,{capture:!1}),a.addEventListener("wheel",o.handleWheel,{capture:!1,passive:!1}),a.addEventListener("pointerleave",o.handleLeave,{capture:!1}),a.addEventListener("pointerenter",o.handleEnter,{capture:!1}),document.addEventListener("pointermove",o.handleMove,{capture:!1}),document.addEventListener("pointerup",o.handleUp,{capture:!1}),o}return he(t,e),J(t,[{key:"kill",value:function(){var r=this.container;r.removeEventListener("contextmenu",this.handleRightClick),r.removeEventListener("pointerdown",this.handleDown),r.removeEventListener("wheel",this.handleWheel),r.removeEventListener("pointerleave",this.handleLeave),r.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(r){var o=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(r);setTimeout(function(){o.clicks=0,o.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",lt(r,this.container))}}},{key:"handleRightClick",value:function(r){this.enabled&&(this.settings.enableCameraMouseRotation&&r.preventDefault(),this.emit("rightClick",lt(r,this.container)))}},{key:"handleDoubleClick",value:function(r){if(this.enabled){r.preventDefault(),r.stopPropagation();var o=lt(r,this.container);if(this.emit("doubleClick",o),!o.sigmaDefaultPrevented){var n=this.renderer.getCamera(),i=n.getBoundedRatio(n.getState().ratio/this.settings.doubleClickZoomingRatio);n.animate(this.renderer.getViewportZoomedState(Oe(r,this.container),i),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(r){if(!(!this.enabled||$r(r))){if(r.button===0){this.startCameraState=this.renderer.getCamera().getState();var o=Oe(r,this.container),n=o.x,i=o.y;this.lastMouseX=n,this.lastMouseY=i,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(r.button===2&&this.settings.enableCameraMouseRotation){var s=Oe(r,this.container),l=s.x,d=s.y,u=this.container.offsetWidth/2,c=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(d-c,l-u),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",lt(r,this.container))}}},{key:"handleUp",value:function(r){var o=this;if(!(!this.enabled||$r(r)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",lt(r,this.container));return}var n=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var i=Oe(r,this.container),s=i.x,l=i.y,d=n.getState(),u=n.getPreviousState();this.isMoving?n.animate({x:d.x+this.settings.inertiaRatio*(d.x-u.x),y:d.y+this.settings.inertiaRatio*(d.y-u.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&n.setState({x:d.x,y:d.y}),this.isMoving=!1,setTimeout(function(){var c=o.draggedEvents>0;o.draggedEvents=0;var h=o.renderer.getSetting("hideEdgesOnMove")||o.renderer.getSetting("hideLabelsOnMove");c&&h&&o.renderer.refresh()},0),this.emit("mouseup",lt(r,this.container)),(r.target===this.container||r.composedPath()[0]===this.container)&&this.handleClick(r)}}},{key:"handleMove",value:function(r){var o=this;if(!(!this.enabled||$r(r))){var n=lt(r,this.container);if(this.emit("mousemovebody",n),(r.target===this.container||r.composedPath()[0]===this.container)&&this.emit("mousemove",n),this.isMouseDown&&this.draggedEvents++,!n.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){o.movingTimeout=null,o.isMoving=!1},this.settings.dragTimeout);var i=this.renderer.getCamera(),s=Oe(r,this.container),l=s.x,d=s.y,u=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),c=this.renderer.viewportToFramedGraph({x:l,y:d}),h=u.x-c.x,f=u.y-c.y,p=i.getState(),v=p.x+h,g=p.y+f;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),i.setState({x:v,y:g}),this.lastMouseX=l,this.lastMouseY=d,r.preventDefault(),r.stopPropagation()}if(this.isRightMouseDown){var m=Oe(r,this.container),x=m.x,b=m.y,w=this.container.offsetWidth/2,y=this.container.offsetHeight/2,_=Math.atan2(b-y,x-w),E=_-this.startRotationAngle,A=this.renderer.getCamera();A.setState({angle:this.startCameraAngle+E}),r.preventDefault(),r.stopPropagation()}}}}},{key:"handleLeave",value:function(r){$r(r)||this.emit("mouseleave",lt(r,this.container))}},{key:"handleEnter",value:function(r){$r(r)||this.emit("mouseenter",lt(r,this.container))}},{key:"handleWheel",value:function(r){var o=this,n=this.renderer.getCamera();if(!(!this.enabled||!n.enabledZooming)){var i=mv(r,this.container);if(this.emit("wheel",i),!i.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!r.ctrlKey&&!r.metaKey){this.renderer._showGestureHint("wheel");return}var l=Zc(r);if(l){r.preventDefault(),r.stopPropagation();var d=n.getState().ratio,u=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,c=n.getBoundedRatio(d*u),h=l>0?1:-1,f=Date.now();if(d!==c&&!(this.currentWheelDirection===h&&this.lastWheelTriggerTime&&f-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var p=++this.lastWheelAnimationId;n.animate(this.renderer.getViewportZoomedState(Oe(r,this.container),c),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){o.lastWheelAnimationId===p&&(o.currentWheelDirection=0)}),this.currentWheelDirection=h,this.lastWheelTriggerTime=f}}}}}}},{key:"setSettings",value:function(r){this.settings=r}}])})(Qc),yv=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],wv=yv.reduce(function(e,t){return W(W({},e),{},T({},t,Qo[t]))},{}),_v=(function(e){function t(a,r){var o;return Q(this,t),o=fe(this,t,[a,r]),T(o,"enabled",!0),T(o,"isMoving",!1),T(o,"hasMoved",!1),T(o,"isPanningStage",!1),T(o,"isZoomingStage",!1),T(o,"touchMode",0),T(o,"startTouchesPositions",[]),T(o,"lastTouches",[]),T(o,"lastTap",null),T(o,"settings",wv),o.handleStart=o.handleStart.bind(o),o.handleLeave=o.handleLeave.bind(o),o.handleMove=o.handleMove.bind(o),a.addEventListener("touchstart",o.handleStart,{capture:!1}),a.addEventListener("touchcancel",o.handleLeave,{capture:!1}),document.addEventListener("touchend",o.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",o.handleMove,{capture:!1,passive:!1}),o}return he(t,e),J(t,[{key:"kill",value:function(){var r=this.container;r.removeEventListener("touchstart",this.handleStart),r.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(r){var o=this.settings.gestureTarget;return o==="graph"?!0:o==="page"?!1:r>=2}},{key:"syncStageFlags",value:function(){var r=this.touchMode===1&&this.hasMoved,o=this.touchMode===2;r!==this.isPanningStage&&(this.isPanningStage=r,this.renderer._setPanning(r)),o!==this.isZoomingStage&&(this.isZoomingStage=o,this.renderer._setZooming(o))}},{key:"handleStart",value:function(r){var o=this;if(this.enabled){var n=yn(r.touches);if(this.touchMode=n.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=n.map(function(f){return Oe(f,o.container)}),this.touchMode===2){var i=oe(this.startTouchesPositions,2),s=i[0],l=s.x,d=s.y,u=i[1],c=u.x,h=u.y;this.startTouchesAngle=Math.atan2(h-d,c-l),this.startTouchesDistance=Math.sqrt(Math.pow(c-l,2)+Math.pow(h-d,2))}this.syncStageFlags(),this.emit("touchdown",Wr(r,this.lastTouches,this.container)),this.lastTouches=n,this.lastTouchesPositions=this.startTouchesPositions,r.cancelable&&(this.doesCapture(r.touches.length)||this.renderer._hasNodeDrag())&&r.preventDefault()}}},{key:"handleLeave",value:function(r){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(r.cancelable&&this.doesCapture(this.touchMode)&&r.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(r.touches.length===1){this.handleStart(r);break}case 1:if(this.isMoving){var o=this.renderer.getCamera(),n=o.getState(),i=o.getPreviousState();o.animate({x:n.x+this.settings.inertiaRatio*(n.x-i.x),y:n.y+this.settings.inertiaRatio*(n.y-i.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",Wr(r,this.lastTouches,this.container)),!r.touches.length){var s=Oe(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],d=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!r.touches.length&&d<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var u=Wr(r,this.lastTouches,this.container);if(this.emit("doubletap",u),this.lastTap=null,!u.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var c=this.renderer.getCamera(),h=c.getBoundedRatio(c.getState().ratio/this.settings.doubleClickZoomingRatio);c.animate(this.renderer.getViewportZoomedState(s,h),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var f=Wr(r,this.lastTouches,this.container);this.emit("tap",f),this.lastTap={time:Date.now(),position:f.touches[0]||f.previousTouches[0]}}}this.lastTouches=yn(r.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(r){var o=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var n=this.doesCapture(r.touches.length);n&&r.preventDefault();var i=yn(r.touches),s=i.map(function(q){return Oe(q,o.container)}),l=this.lastTouches;this.lastTouches=i,this.lastTouchesPositions=s;var d=Wr(r,l,this.container);if(this.emit("touchmove",d),!d.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function(q,Z){var X=o.startTouchesPositions[Z];return X&&(q.x!==X.x||q.y!==X.y)})),!!this.hasMoved)){if(!n){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){o.isMoving=!1},this.settings.dragTimeout);var u=this.renderer.getCamera(),c=this.startCameraState,h=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var f=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),p=f.x,v=f.y,g=this.renderer.viewportToFramedGraph(s[0]),m=g.x,x=g.y;u.setState({x:c.x+p-m,y:c.y+v-x});break}case 2:{var b={x:.5,y:.5,angle:0,ratio:1},w=s[0],y=w.x,_=w.y,E=s[1],A=E.x,P=E.y,L=Math.atan2(P-_,A-y)-this.startTouchesAngle,F=Math.hypot(P-_,A-y)/this.startTouchesDistance,R=u.getBoundedRatio(c.ratio/F);b.ratio=R,b.angle=c.angle+L;var M=this.getDimensions(),D=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:c}),z=Math.min(M.width,M.height)-2*h,O=z/M.width,N=z/M.height,S=R/z,C=y-z/2/O,I=_-z/2/N,H=No({x:C,y:I},b.angle);C=H.x,I=H.y,b.x=D.x-C*S,b.y=D.y+I*S,u.setState(b);break}}}}}},{key:"setSettings",value:function(r){this.settings=r}}])})(Qc),Sv=(function(){function e(t,a,r,o){Q(this,e),T(this,"pendingNode",null),T(this,"session",null),this.graph=t,this.viewportToGraph=a,this.setNodesState=r,this.emit=o}return J(e,[{key:"start",value:function(a,r,o,n,i){var s=o(a),l=!1;if(this.emit("nodeDragStart",{node:a,allDraggedNodes:s,event:r,preventSigmaDefault:function(){l=!0}}),l)return!1;var d=new Map,u=G(s),c;try{for(u.s();!(c=u.n()).done;){var h=c.value;d.set(h,{x:this.graph.getNodeAttribute(h,n),y:this.graph.getNodeAttribute(h,i)})}}catch(f){u.e(f)}finally{u.f()}return this.session={node:a,allNodes:s,startPosition:this.viewportToGraph(r),startNodePositions:d,xAttr:n,yAttr:i},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(a,r){var o=this.session,n=o.allNodes,i=o.startNodePositions,s=o.startPosition,l=o.xAttr,d=o.yAttr,u=this.viewportToGraph(a),c={x:u.x-s.x,y:u.y-s.y},h=G(n),f;try{for(h.s();!(f=h.n()).done;){var p=f.value,v=i.get(p);if(!(!v||!this.graph.hasNode(p))){var g={x:v.x+c.x,y:v.y+c.y};r?this.graph.mergeNodeAttributes(p,r(g,p)):(this.graph.setNodeAttribute(p,l,g.x),this.graph.setNodeAttribute(p,d,g.y))}}}catch(m){h.e(m)}finally{h.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var a=this.session,r=a.node,o=a.allNodes;return this.setNodesState(o,{isDragged:!1}),this.session=null,{node:r,allNodes:o}}},{key:"removeNode",value:function(a){a===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===a?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(a)&&(this.session.allNodes=this.session.allNodes.filter(function(r){return r!==a}),this.session.startNodePositions.delete(a)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function Mc(e,t){return e<t?"".concat(e,"\0").concat(t):"".concat(t,"\0").concat(e)}var Tv=(function(){function e(t,a){Q(this,e),T(this,"groups",new Map),T(this,"edgeToGroupKey",new Map),this.graph=t,this.onGroupChanged=a}return J(e,[{key:"getGroupKey",value:function(a){return Mc(this.graph.source(a),this.graph.target(a))}},{key:"sortGroup",value:function(a,r){var o=this,n=r.split("\0")[0];a.sort(function(i,s){var l=o.graph.source(i)===n||!o.graph.isDirected(i)?0:1,d=o.graph.source(s)===n||!o.graph.isDirected(s)?0:1;return l-d})}},{key:"register",value:function(a){var r=this.getGroupKey(a),o=this.groups.get(r);o||(o=[],this.groups.set(r,o)),o.includes(a)||o.push(a),this.edgeToGroupKey.set(a,r),o.length>1&&this.sortGroup(o,r),this.onGroupChanged(o,o.length)}},{key:"unregister",value:function(a){var r=this.edgeToGroupKey.get(a);if(r){this.edgeToGroupKey.delete(a);var o=this.groups.get(r);if(o){var n=o.indexOf(a);n!==-1&&o.splice(n,1),o.length===0?this.groups.delete(r):this.onGroupChanged(o,o.length)}}}},{key:"getGroup",value:function(a){var r,o=this.edgeToGroupKey.get(a);return o?(r=this.groups.get(o))!==null&&r!==void 0?r:[]:[]}},{key:"getSiblings",value:function(a){return this.getGroup(a).filter(function(r){return r!==a})}},{key:"rebuild",value:function(){var a=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,d,u,c){var h=Mc(u,c),f=a.groups.get(h);f||(f=[],a.groups.set(h,f)),f.push(l),a.edgeToGroupKey.set(l,h)});var r=G(this.groups),o;try{for(r.s();!(o=r.n()).done;){var n=oe(o.value,2),i=n[0],s=n[1];s.length>1&&this.sortGroup(s,i),this.onGroupChanged(s,s.length)}}catch(l){r.e(l)}finally{r.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function Nc(e,t){var a;if(e===!1||e==="extend"||e==="separate")return e;var r=e[t];return r!==void 0?r:(a=e.default)!==null&&a!==void 0?a:!1}function Oc(e){return e===!1?!1:e==="extend"||e==="separate"?!0:Object.values(e).some(function(t){return t==="extend"||t==="separate"})}function Bc(e){return e==="separate"?!0:e===!1||e==="extend"?!1:e.default==="separate"?!0:Object.values(e).includes("separate")}var Ee={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(t,a,r){return t.setNodeState(a,{isHovered:r})},getCursor:function(t,a){var r;return(r=t.nodeDataCache[a])===null||r===void 0?void 0:r.cursor},isHitValid:function(t,a){var r;return((r=t.nodeDataCache[a])===null||r===void 0?void 0:r.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(t){return!!t.settings.enableEdgeEvents},writesPickingThisFrame:function(t){return!!t.settings.enableEdgeEvents},setHover:function(t,a,r){return t.setEdgeState(a,{isHovered:r})},getCursor:function(t,a){var r;return(r=t.edgeDataCache[a])===null||r===void 0?void 0:r.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(t){return Bc(t.settings.nodeLabelEvents)},writesPickingThisFrame:function(t){return Oc(t.settings.nodeLabelEvents)},setHover:function(t,a,r){return t.setNodeState(a,{isLabelHovered:r})},getCursor:function(t,a){var r;return(r=t.nodeDataCache[a])===null||r===void 0?void 0:r.labelCursor},resolveForVerb:function(t,a,r){var o=Nc(r.settings.nodeLabelEvents,a);return o===!1?null:o==="extend"?{kind:"node",key:t.key}:t}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(t){return Bc(t.settings.edgeLabelEvents)},writesPickingThisFrame:function(t){return Oc(t.settings.edgeLabelEvents)},setHover:function(t,a,r){return t.setEdgeState(a,{isLabelHovered:r})},getCursor:function(t,a){var r;return(r=t.edgeDataCache[a])===null||r===void 0?void 0:r.labelCursor},resolveForVerb:function(t,a,r){var o=Nc(r.settings.edgeLabelEvents,a);return o===!1?null:o==="extend"?{kind:"edge",key:t.key}:t}}},sa=["node","edge","nodeLabel","edgeLabel"];function Cv(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function ia(e,t,a){var r;return(r=e.idsByKind[t].get(a))!==null&&r!==void 0?r:0}function xn(e,t){var a=G(sa),r;try{for(a.s();!(r=a.n()).done;){var o=r.value;if(o===t||Ee[o].parent===t){var n=G(e.idsByKind[o].values()),i;try{for(n.s();!(i=n.n()).done;){var s=i.value;e.lookup[s]=null}}catch(h){n.e(h)}finally{n.f()}e.idsByKind[o]=new Map}}}catch(h){a.e(h)}finally{a.f()}var l=1,d=G(sa),u;try{for(d.s();!(u=d.n()).done;){var c=u.value;if(c===t)break;l+=e.idsByKind[c].size}}catch(h){d.e(h)}finally{d.f()}e.nextId=l}function Gc(e,t,a){var r=e.nextId++;return e.idsByKind[t].set(a,r),e.lookup[r]={kind:t,key:a},r}function Uc(e,t,a){for(var r=0,o=wn(t);r<o.length;r++){var n=o[r],i=e.idsByKind[n].get(a);i!==void 0&&(e.lookup[i]=null,e.idsByKind[n].delete(a))}}function Ev(e,t){var a=G(sa),r;try{for(a.s();!(r=a.n()).done;){var o=r.value;if(Ee[o].parent!==null){var n=G(e.idsByKind[o].values()),i;try{for(n.s();!(i=n.n()).done;){var s=i.value;e.lookup[s]=null}}catch(y){n.e(y)}finally{n.f()}e.idsByKind[o]=new Map}}}catch(y){a.e(y)}finally{a.f()}e.nextId=1;var l=G(sa),d;try{for(l.s();!(d=l.n()).done;){var u=d.value;if(Ee[u].parent===null){var c=G(e.idsByKind[u].values()),h;try{for(c.s();!(h=c.n()).done;){var f=h.value;f>=e.nextId&&(e.nextId=f+1)}}catch(y){c.e(y)}finally{c.f()}}}}catch(y){l.e(y)}finally{l.f()}var p=G(sa),v;try{for(p.s();!(v=p.n()).done;){var g=v.value,m=Ee[g];if(!(m.parent===null||!m.isEnabled(t))){var x=G(e.idsByKind[m.parent].keys()),b;try{for(x.s();!(b=x.n()).done;){var w=b.value;e.idsByKind[g].set(w,e.nextId),e.lookup[e.nextId]={kind:g,key:w},e.nextId++}}catch(y){x.e(y)}finally{x.f()}}}}catch(y){p.e(y)}finally{p.f()}}function Av(e,t){var a=G(sa),r;try{for(a.s();!(r=a.n()).done;){var o=r.value,n=e[o],i=t[o];if(n!==i){if(n.size!==i.size)return!1;var s=G(n),l;try{for(s.s();!(l=s.n()).done;){var d=oe(l.value,2),u=d[0],c=d[1];if(i.get(u)!==c)return!1}}catch(h){s.e(h)}finally{s.f()}}}}catch(h){a.e(h)}finally{a.f()}return!0}function Wc(e,t,a){Ee[t.kind].setHover(e,t.key,a)}function Lv(e,t){return Ee[t.kind].getCursor(e,t.key)}function Hr(e,t){return"".concat(t).concat(Ee[e].eventSuffix)}function qr(e,t){return W(W({},t),{},T({},Ee[e.kind].payloadKey,e.key))}function Rv(e,t,a){var r=Ee[t.kind].resolveForVerb;return r?r(t,a,e):t}function Dv(e,t){var a=Ee[t.kind].isHitValid;return a?a(e,t.key):!0}function wn(e){return sa.filter(function(t){return t===e||Ee[t].parent===e})}function Jc(e,t,a){return t&&(t=Rv(e,t,a)),t&&!Dv(e,t)&&(t=null),t}function gs(e,t,a){var r=a==="wheel"?e.stateManager.hovered:e.getHitAtPosition(t);return Jc(e,r,a)}function kv(e,t){return!e||!t?e===t:e.kind===t.kind&&e.key===t.key}function ef(e,t,a){var r={event:a,preventSigmaDefault:function(){return a.preventSigmaDefault()}},o=e.dragManager.session,n=o?{kind:"node",key:o.node}:Jc(e,t,"enter"),i=e.stateManager,s=i.hovered;kv(s,n)||(s&&(Wc(e,s,!1),e.emit(Hr(s.kind,"leave"),qr(s,r))),i.setHovered(n),n&&(Wc(e,n,!0),e.emit(Hr(n.kind,"enter"),qr(n,r))),e.updateContainerCursor())}function Pv(e,t,a,r){r.handleResize=function(){return e.scheduleRefresh()},window.addEventListener("resize",r.handleResize),r.handleMove=function(n){e.hoverResolver.pointerMoved(oa(n))},r.handleMoveBody=function(n){var i=oa(n),s=e.dragManager;if(s.pendingNode&&!s.session){var l=e.nodeStyleAnalysis,d=l.xAttribute,u=l.yAttribute,c=e.settings;s.start(s.pendingNode,i,c.getDraggedNodes,d||"x",u||"y"),s.pendingNode=null}s.session&&(s.applyMove(i,e.settings.dragPositionToAttributes),e.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:i}),i.preventSigmaDefault()),e.emit("moveBody",{event:i,preventSigmaDefault:function(){return i.preventSigmaDefault()}})},r.handleLeave=function(n){var i=oa(n),s={event:i,preventSigmaDefault:function(){return i.preventSigmaDefault()}};e.hoverResolver.pointerLeft(),ef(e,null,i),e.emit("leaveStage",s)},r.handleEnter=function(n){var i=oa(n);e.emit("enterStage",{event:i,preventSigmaDefault:function(){return i.preventSigmaDefault()}})};var o=function(i){return function(s){var l=oa(s),d={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},u=gs(e,l,i);if(u){e.emit(Hr(u.kind,i),qr(u,d));return}e.emit("".concat(i,"Stage"),d)}};r.handleClick=o("click"),r.handleRightClick=o("rightClick"),r.handleDoubleClick=o("doubleClick"),r.handleWheel=o("wheel"),r.handleDown=function(n){var i=oa(n),s={event:i,preventSigmaDefault:function(){return i.preventSigmaDefault()}},l=gs(e,i,"down");if(l){l.kind==="node"&&e.settings.enableNodeDrag&&(e.dragManager.pendingNode=l.key),e.emit(Hr(l.kind,"down"),qr(l,s));return}e.emit("downStage",s)},r.handleUp=function(n){var i=oa(n),s={event:i,preventSigmaDefault:function(){return i.preventSigmaDefault()}},l=e.dragManager.end();l&&e.emit("nodeDragEnd",W({node:l.node,allDraggedNodes:l.allNodes},s));var d=gs(e,i,"up");if(d){e.emit(Hr(d.kind,"up"),qr(d,s));return}e.emit("upStage",s)},t.on("mousemove",r.handleMove),t.on("mousemovebody",r.handleMoveBody),t.on("click",r.handleClick),t.on("rightClick",r.handleRightClick),t.on("doubleClick",r.handleDoubleClick),t.on("wheel",r.handleWheel),t.on("mousedown",r.handleDown),t.on("mouseup",r.handleUp),t.on("mouseleave",r.handleLeave),t.on("mouseenter",r.handleEnter),a.on("touchdown",r.handleDown),a.on("touchdown",r.handleMove),a.on("touchup",r.handleUp),a.on("touchmove",r.handleMove),a.on("tap",r.handleClick),a.on("doubletap",r.handleDoubleClick),a.on("touchmove",r.handleMoveBody)}function Fv(e,t){var a=e.graph,r=new Set(["x","y","zIndex","type"]);t.eachNodeAttributesUpdatedGraphUpdate=function(o){var n,i=(n=o.hints)===null||n===void 0?void 0:n.attributes,s=!i||i.some(function(l){return r.has(l)});e.refresh({partialGraph:{nodes:a.nodes()},skipIndexation:!s,schedule:!0})},t.eachEdgeAttributesUpdatedGraphUpdate=function(o){var n,i=(n=o.hints)===null||n===void 0?void 0:n.attributes,s=i&&["zIndex","type"].some(function(l){return i?.includes(l)});e.refresh({partialGraph:{edges:a.edges()},skipIndexation:!s,schedule:!0})},t.addNodeGraphUpdate=function(o){e.refresh({partialGraph:{nodes:[o.key]},skipIndexation:!1,schedule:!0})},t.updateNodeGraphUpdate=function(o){e.refresh({partialGraph:{nodes:[o.key]},skipIndexation:!1,schedule:!0})},t.dropNodeGraphUpdate=function(o){e.removeNode(o.key),e.scheduleProcess()},t.addEdgeGraphUpdate=function(o){var n=o.key;e.markNodesDirty([o.source,o.target]),e.edgeGroups.register(n);var i=e.edgeGroups.getSiblings(n);e.refresh({partialGraph:{edges:[n].concat(j(i))},schedule:!0})},t.updateEdgeGraphUpdate=function(o){e.refresh({partialGraph:{edges:[o.key]},skipIndexation:!1,schedule:!0})},t.dropEdgeGraphUpdate=function(o){var n=o.key;e.markNodesDirty([o.source,o.target]);var i=e.edgeGroups.getSiblings(n);e.edgeGroups.unregister(n),e.removeEdge(n);var s=G(i),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;e.addEdge(d)}}catch(u){s.e(u)}finally{s.f()}e.scheduleProcess()},t.clearEdgesGraphUpdate=function(){e.clearEdgeState(),e.clearEdgeIndices(),e.refresh({schedule:!0})},t.clearGraphUpdate=function(){e.clearEdgeState(),e.clearNodeState(),e.clearEdgeIndices(),e.clearNodeIndices(),e.refresh({schedule:!0})},a.on("nodeAdded",t.addNodeGraphUpdate),a.on("nodeDropped",t.dropNodeGraphUpdate),a.on("nodeAttributesUpdated",t.updateNodeGraphUpdate),a.on("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),a.on("edgeAdded",t.addEdgeGraphUpdate),a.on("edgeDropped",t.dropEdgeGraphUpdate),a.on("edgeAttributesUpdated",t.updateEdgeGraphUpdate),a.on("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),a.on("edgesCleared",t.clearEdgesGraphUpdate),a.on("cleared",t.clearGraphUpdate)}function zv(e,t){e.removeListener("nodeAdded",t.addNodeGraphUpdate),e.removeListener("nodeDropped",t.dropNodeGraphUpdate),e.removeListener("nodeAttributesUpdated",t.updateNodeGraphUpdate),e.removeListener("eachNodeAttributesUpdated",t.eachNodeAttributesUpdatedGraphUpdate),e.removeListener("edgeAdded",t.addEdgeGraphUpdate),e.removeListener("edgeDropped",t.dropEdgeGraphUpdate),e.removeListener("edgeAttributesUpdated",t.updateEdgeGraphUpdate),e.removeListener("eachEdgeAttributesUpdated",t.eachEdgeAttributesUpdatedGraphUpdate),e.removeListener("edgesCleared",t.clearEdgesGraphUpdate),e.removeListener("cleared",t.clearGraphUpdate)}var Iv={x:.5,y:.5,angle:0,ratio:1},Mv=8,Nv=.001;function Ov(e){var t=e.coords,a=e.nodeData,r=e.dimensions,o=e.stagePadding,n=e.zoomToSizeRatioFunction,i=e.itemSizesReference,s=e.fitLabels,l=e.nodeLabelBox,d=Object.keys(t);if(!d.length)return e.extent;for(var u=n(1)||1,c=i==="positions",h=r.width,f=r.height,p=e.extent,v=0;v<Mv;v++){for(var g=Zo(p),m={width:p.x[1]-p.x[0]||1,height:p.y[1]-p.y[0]||1},x=yt(Iv,r,m,o),b=$c(x,g({x:0,y:0}),h,f),w=$c(x,g({x:1,y:0}),h,f),y=Math.hypot(w.x-b.x,w.y-b.y)||1,_=1/0,E=-1/0,A=1/0,P=-1/0,L=0,F=d.length;L<F;L++){var R=d[L],M=a[R],D=M.size/u*(c?y:1),z=-D,O=D,N=-D,S=D;if(s){var C=l(M,D);C&&(C.minX<z&&(z=C.minX),C.maxX>O&&(O=C.maxX),C.minY<N&&(N=C.minY),C.maxY>S&&(S=C.maxY))}var I=t[R],H=I.x,q=I.y;_=Math.min(_,H+z/y),E=Math.max(E,H+O/y),A=Math.min(A,q-S/y),P=Math.max(P,q-N/y)}var Z={x:[_,E],y:[A,P]},X=Math.max(Z.x[1]-Z.x[0],Z.y[1]-Z.y[0])||1,K=Math.max(Math.abs(Z.x[0]-p.x[0]),Math.abs(Z.x[1]-p.x[1]),Math.abs(Z.y[0]-p.y[0]),Math.abs(Z.y[1]-p.y[1]));if(p=Z,K/X<Nv)break}return p}function $c(e,t,a,r){var o=Kt(e,t);return{x:(1+o.x)*a/2,y:(1-o.y)*r/2}}var Bv=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),Gv=1500,Uv=`.sigma-gesture-hint {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1em;
  background: #00000066;
  color: #ffffff;
  font-size: 1em;
  pointer-events: none;
  transition: opacity 0.1s;
}`;function Hc(e){var t,a,r=Na("style");r.textContent=e,document.head.appendChild(r);var o=((t=(a=r.sheet)===null||a===void 0?void 0:a.cssRules.length)!==null&&t!==void 0?t:0)>0;return r.remove(),o}var na=null;function Wv(){return na===null&&(na=Uv,Hc("@scope {}")&&(na=`@scope {
`.concat(na,`
}`)),Hc("@layer sigma-gesture-hint {}")&&(na=`@layer sigma-gesture-hint {
`.concat(na,`
}`))),na}var $v=(function(){function e(t){Q(this,e),T(this,"hideTimeout",null),this.styleElement=Na("style"),this.styleElement.textContent=Wv(),t.appendChild(this.styleElement),this.element=Na("div",{opacity:"0"},{class:"sigma-gesture-hint"}),t.appendChild(this.element)}return J(e,[{key:"show",value:function(a,r){var o=this,n=a==="touch"?r.sharedGestureTouchMessage:Bv?r.sharedGestureAppleWheelMessage:r.sharedGestureWheelMessage;n&&(this.element.textContent=n,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){o.hideTimeout=null,o.element.style.opacity="0"},Gv))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),Hv=(function(){function e(t){Q(this,e),T(this,"readBuffer",null),T(this,"fence",null),T(this,"result",new Uint8Array(4)),T(this,"generation",0),T(this,"readGeneration",0),T(this,"lastEvent",null),T(this,"active",!1),T(this,"dirty",!1),T(this,"rafId",null),T(this,"killed",!1),this.options=t}return J(e,[{key:"pointerMoved",value:function(a){this.lastEvent=a,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var a=this.options,r=a.gl,o=a.getFrameBuffer,n=a.getPixelRatio,i=a.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=Bo(r,s.x,s.y,n(),i()),d=oe(l,2),u=d[0],c=d[1];this.readBuffer||(this.readBuffer=r.createBuffer()),r.bindFramebuffer(r.FRAMEBUFFER,o()),r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.bufferData(r.PIXEL_PACK_BUFFER,4,r.STREAM_READ),r.readPixels(u,c,1,1,r.RGBA,r.UNSIGNED_BYTE,0),r.bindBuffer(r.PIXEL_PACK_BUFFER,null),r.bindFramebuffer(r.FRAMEBUFFER,null),this.fence=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),r.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(a){var r=this;this.rafId=requestAnimationFrame(function(){r.rafId=null,r.poll(a)})}},{key:"poll",value:function(a){var r=this.options,o=r.gl,n=r.onIndex;if(!(this.killed||!this.fence)){var i=o.clientWaitSync(this.fence,0,0);if(i===o.TIMEOUT_EXPIRED){this.schedulePoll(a);return}if(o.deleteSync(this.fence),this.fence=null,i!==o.WAIT_FAILED&&this.readGeneration===this.generation){o.bindBuffer(o.PIXEL_PACK_BUFFER,this.readBuffer),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,this.result),o.bindBuffer(o.PIXEL_PACK_BUFFER,null);var s=oe(this.result,4),l=s[0],d=s[1],u=s[2],c=s[3];this.active&&n(Go(l,d,u,c),a)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var a=this.options.gl;this.fence&&a.deleteSync(this.fence),this.fence=null,this.readBuffer&&a.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),qc=(function(){function e(t,a){Q(this,e),this.key=t,this.size=a}return J(e,null,[{key:"compare",value:function(a,r){return a.size>r.size?-1:a.size<r.size||a.key>r.key?1:-1}}])})(),bn=(function(){function e(){Q(this,e),T(this,"width",0),T(this,"height",0),T(this,"cellSize",0),T(this,"columns",0),T(this,"rows",0),T(this,"cells",{})}return J(e,[{key:"resizeAndClear",value:function(a,r){this.width=a.width,this.height=a.height,this.cellSize=r,this.columns=Math.ceil(a.width/r),this.rows=Math.ceil(a.height/r),this.cells={}}},{key:"getIndex",value:function(a){var r=Math.floor(a.x/this.cellSize),o=Math.floor(a.y/this.cellSize);return o*this.columns+r}},{key:"add",value:function(a,r,o){var n=new qc(a,r),i=this.getIndex(o),s=this.cells[i];s||(s=[],this.cells[i]=s),s.push(n)}},{key:"organize",value:function(){for(var a in this.cells){var r=this.cells[a];r.sort(qc.compare)}}},{key:"getLabelsToDisplay",value:function(a,r,o){var n=this.cellSize*this.cellSize,i=n/a/a,s=i*r/n,l=Math.ceil(s),d=[];if(o)for(var u=Math.max(0,Math.floor(o.x1/this.cellSize)),c=Math.min(this.columns-1,Math.floor(o.x2/this.cellSize)),h=Math.max(0,Math.floor(o.y1/this.cellSize)),f=Math.min(this.rows-1,Math.floor(o.y2/this.cellSize)),p=h;p<=f;p++)for(var v=u;v<=c;v++){var g=p*this.columns+v,m=this.cells[g];if(m)for(var x=0;x<Math.min(l,m.length);x++)d.push(m[x].key)}else for(var b in this.cells)for(var w=this.cells[b],y=0;y<Math.min(l,w.length);y++)d.push(w[y].key);return d}}])})();function qv(e){var t=e.graph,a=e.hoveredNode,r=e.highlightedNodes,o=e.displayedNodeLabels,n=new Set,i=new Set(r);a&&i.add(a);var s=G(i),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;t.hasNode(d)&&t.forEachEdge(d,function(f){n.add(f)})}}catch(f){s.e(f)}finally{s.f()}var u=G(o),c;try{var h=function(){var p=c.value;if(i.has(p))return 1;t.forEachEdge(p,function(v,g,m,x){var b=m===p?x:m;o.has(b)&&n.add(v)})};for(u.s();!(c=u.n()).done;)h()}catch(f){u.e(f)}finally{u.f()}return Array.from(n)}var ja=150,Xa=50,Vv={both:0,node:1,label:2},jv={over:0,above:1,below:2,auto:3},Vc=12,Xv=3,Yv=(function(){function e(t){Q(this,e),T(this,"labelGrid",new bn),T(this,"edgeAnchorGrid",new bn),T(this,"displayedNodeLabels",new Set),T(this,"displayedEdgeLabels",new Set),T(this,"edgeLabelCandidates",[]),T(this,"renderedNodeLabels",new Set),T(this,"labelSizeCache",new Map),T(this,"framePassPoints",new Float32Array(0)),T(this,"labelsDirty",!0),this.internals=t}return J(e,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new bn,this.edgeAnchorGrid=new bn}},{key:"processWebGLLabels",value:function(a){for(var r,o=this.internals,n=o.labelProgram,i=o.primitives,s=o.nodeDataCache,l=(i==null||(r=i.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",d=new Map,u=0,c=a.length;u<c;u++){var h=a[u],f=s[h];if(!(f.visibility==="hidden"||!f.label)){var p=f.labelFont||l,v=d.get(p);v?v.push(f.label):d.set(p,[f.label])}}var g=G(d),m;try{for(g.s();!(m=g.n()).done;){var x=oe(m.value,2),b=x[0],w=x[1],y=en(b),_=y.family,E=y.weight,A=y.style,P=n.registerFont(_,E,A);n.ensureGlyphsReady(w,P)}}catch(L){g.e(L)}finally{g.f()}}},{key:"measureNodeLabel",value:function(a){var r,o;if(!a.label)return{width:0,height:0,textHeight:0};var n=this.internals,i=n.labelProgram,s=n.primitives,l=(r=a.labelSize)!==null&&r!==void 0?r:14,d=a.labelFont||(s==null||(o=s.nodes)===null||o===void 0||(o=o.label)===null||o===void 0||(o=o.font)===null||o===void 0?void 0:o.family)||"sans-serif",u="".concat(a.label,"|").concat(l,"|").concat(d);if(this.labelSizeCache.has(u))return this.labelSizeCache.get(u);var c=en(d),h=c.family,f=c.weight,p=c.style,v=i.registerFont(h,f,p),g=i.measureLabel(a.label,l,v);return this.labelSizeCache.set(u,g),g}},{key:"nodeLabelBox",value:function(a,r){var o,n,i,s,l;if(a.visibility==="hidden"||a.labelVisibility==="hidden")return null;var d=this.measureNodeLabel(a),u=d.width,c=d.height,h=d.textHeight;if(!u)return null;var f=(o=(n=this.internals.primitives)===null||n===void 0||(n=n.nodes)===null||n===void 0||(n=n.label)===null||n===void 0?void 0:n.margin)!==null&&o!==void 0?o:aa,p=r+f,v=a.labelBackgroundColor?(i=a.labelBackgroundPadding)!==null&&i!==void 0?i:un:0,g=u/2,m=c/2,x=g+v,b=m+v,w=h/2,y=0,_=0;switch((s=a.labelPosition)!==null&&s!==void 0?s:"right"){case"left":y=-(p+g);break;case"above":_=-(p+w);break;case"below":_=p+w;break;case"over":break;default:y=p+g}var E=(l=a.labelAngle)!==null&&l!==void 0?l:0,A=No({x:y,y:_},E),P=A.x,L=A.y,F=Math.abs(Math.cos(E)),R=Math.abs(Math.sin(E)),M=F*x+R*b,D=R*x+F*b;return{minX:P-M,maxX:P+M,minY:L-D,maxY:L+D}}},{key:"computeDisplayedNodeLabels",value:function(){var a=this.internals.getCameraState(),r=this.internals.getDimensions(),o=r.width,n=r.height,i=this.internals.viewportToFramedGraph({x:-ja,y:-Xa}),s=this.internals.viewportToFramedGraph({x:o+ja,y:-Xa}),l=this.internals.viewportToFramedGraph({x:-ja,y:n+Xa}),d=this.internals.viewportToFramedGraph({x:o+ja,y:n+Xa}),u=Math.min(i.x,s.x,l.x,d.x),c=Math.max(i.x,s.x,l.x,d.x),h=Math.min(i.y,s.y,l.y,d.y),f=Math.max(i.y,s.y,l.y,d.y),p=yt({x:.5,y:.5,ratio:1,angle:0},{width:o,height:n},this.internals.getGraphDimensions(),this.internals.getStagePadding()),v=function(C){var I=Kt(p,C);return{x:(1+I.x)*o/2,y:(1-I.y)*n/2}},g=v({x:u,y:h}),m=v({x:c,y:h}),x=v({x:u,y:f}),b=v({x:c,y:f}),w={x1:Math.min(g.x,m.x,x.x,b.x),y1:Math.min(g.y,m.y,x.y,b.y),x2:Math.max(g.x,m.x,x.x,b.x),y2:Math.max(g.y,m.y,x.y,b.y)},y=this.internals,_=y.settings,E=y.nodeDataCache,A=y.nodesWithForcedLabels,P=this.labelGrid.getLabelsToDisplay(a.ratio,_.labelDensity,w);Hi(P,A);for(var L=0,F=P.length;L<F;L++){var R=P[L],M=E[R];if(!this.displayedNodeLabels.has(R)&&!(M.visibility==="hidden"||M.labelVisibility==="hidden")&&M.label&&!(M.x<u||M.x>c||M.y<h||M.y>f)){var D=this.internals.framedGraphToViewport(M),z=D.x,O=D.y,N=this.internals.scaleSize(M.size);!At(M)&&N<_.labelRenderedSizeThreshold||z<-ja-N||z>o+ja+N||O<-Xa-N||O>n+Xa+N||this.displayedNodeLabels.add(R)}}}},{key:"buildFramePassPoints",value:function(){var a=this.internals,r=a.nodeDataCache,o=a.nodeDataTexture;if(!o)return{data:this.framePassPoints,count:0};var n=this.displayedNodeLabels.size*3;this.framePassPoints.length<n&&(this.framePassPoints=new Float32Array(n));var i=this.framePassPoints,s=0,l=G(this.displayedNodeLabels),d;try{for(l.s();!(d=l.n()).done;){var u,c,h=d.value,f=r[h];if(f){var p=o.getIndex(h);p<0||(i[s*3]=p,i[s*3+1]=(u=ta[f.labelPosition||wt.labelPosition])!==null&&u!==void 0?u:0,i[s*3+2]=(c=f.labelAngle)!==null&&c!==void 0?c:0,s++)}}}catch(v){l.e(v)}finally{l.f()}return{data:i,count:s}}},{key:"renderWebGLLabels",value:function(a,r){var o=this.internals,n=o.nodeDataCache,i=o.labelProgram,s=o.primitives,l=o.nodeDataTexture,d=[],u=G(this.displayedNodeLabels),c;try{for(u.s();!(c=u.n()).done;){var h=c.value;if(!this.renderedNodeLabels.has(h)){var f=n[h];r&&f.labelDepth!==r||(this.renderedNodeLabels.add(h),d.push(h))}}}catch(Le){u.e(Le)}finally{u.f()}if(d.length!==0){if(this.labelsDirty){for(var p,v,g,m=0,x=0,b=d.length;x<b;x++){var w=n[d[x]];m+=w.label.length}i.reallocate(m);for(var y=14,_=(p=s==null||(v=s.nodes)===null||v===void 0||(v=v.label)===null||v===void 0?void 0:v.margin)!==null&&p!==void 0?p:aa,E=wt.labelPosition,A=(s==null||(g=s.nodes)===null||g===void 0||(g=g.label)===null||g===void 0||(g=g.font)===null||g===void 0?void 0:g.family)||"sans-serif",P=new Map,L=0,F=0,R=d.length;F<R;F++){var M,D,z,O,N=d[F],S=n[N],C=S.labelFont||A,I=P.get(C);if(I===void 0){var H=en(C),q=H.family,Z=H.weight,X=H.style;I=i.registerFont(q,Z,X),P.set(C,I)}var K={text:S.label,x:S.x,y:S.y,size:(M=S.labelSize)!==null&&M!==void 0?M:y,color:S.labelColor,nodeSize:S.size,margin:_,position:(D=S.labelPosition)!==null&&D!==void 0?D:E,hidden:!1,forceLabel:At(S),type:"default",zIndex:(z=S.zIndex)!==null&&z!==void 0?z:0,parentType:"node",parentKey:N,fontKey:I,labelAngle:(O=S.labelAngle)!==null&&O!==void 0?O:0,nodeIndex:l.getIndex(N)},qe=i.processLabel(N,L,K);L+=qe}i.invalidateBuffers()}i.render(a)}}},{key:"renderBackdrops",value:function(a,r){var o=this.internals,n=o.backdropProgram,i=o.nodeDataCache,s=o.nodesWithBackdrop,l=o.attachmentManager,d=o.pixelRatio,u=o.nodeDataTexture,c=[],h=G(s),f;try{for(h.s();!(f=h.n()).done;){var p,v=f.value,g=i[v];if(!(!g||g.visibility==="hidden")&&!(r&&g.depth!==r)){var m=(p=u?.getIndex(v))!==null&&p!==void 0?p:-1;m<0||c.push({key:v,nodeIndex:m})}}}catch(zt){h.e(zt)}finally{h.f()}if(c.length!==0){n.reallocate(c.length);for(var x=0;x<c.length;x++){var b,w,y,_,E,A,P,L,F=c[x],R=F.key,M=F.nodeIndex,D=i[R],z=this.displayedNodeLabels.has(R),O=z?this.measureNodeLabel(D):{width:0,height:0,textHeight:0},N=O.textHeight,S=O.width,C=O.height,I=0,H=0;if(z&&D.labelAttachment&&l){var q=l.getEntry(R,D.labelAttachment);if(q){var Z=D.labelAttachmentPlacement||"below";if(Z==="below"||Z==="above"){var X=q.height/d;C+=X+kt,S=Math.max(S,q.width/d),H=Z==="below"?(X+kt)/2:-(X+kt)/2}else{var K=q.width/d;S+=K+kt,C=Math.max(C,q.height/d),I=Z==="right"?(K+kt)/2:-(K+kt)/2}}}var qe=D.backdropColor?We(D.backdropColor):[255,255,255,255],Le=D.backdropShadowColor?We(D.backdropShadowColor):[0,0,0,128],dt=qe.map(function(zt){return zt/255}),ca=Le.map(function(zt){return zt/255}),er=(b=D.backdropShadowBlur)!==null&&b!==void 0?b:12,tr=(w=D.backdropPadding)!==null&&w!==void 0?w:6,ar=D.backdropBorderColor?We(D.backdropBorderColor):[0,0,0,0],Uf=ar.map(function(zt){return zt/255}),Wf=(y=D.backdropBorderWidth)!==null&&y!==void 0?y:0,$f=(_=D.backdropCornerRadius)!==null&&_!==void 0?_:0,Is=(E=D.backdropLabelPadding)!==null&&E!==void 0?E:-1,Hf=Is<0?tr:Is,qf=(A=Vv[(P=D.backdropArea)!==null&&P!==void 0?P:"both"])!==null&&A!==void 0?A:0,Vf={key:R,nodeIndex:M,label:D.label,labelWidth:S,labelHeight:C,textHeight:N,type:"default",position:D.labelPosition||wt.labelPosition,labelAngle:(L=D.labelAngle)!==null&&L!==void 0?L:0,backdropColor:dt,backdropShadowColor:ca,backdropShadowBlur:er,backdropPadding:tr,backdropBorderColor:Uf,backdropBorderWidth:Wf,backdropCornerRadius:$f,backdropLabelPadding:Hf,backdropArea:qf,labelBoxOffset:[I,H]};n.processBackdrop(x,Vf)}n.invalidateBuffers(),n.render(a)}}},{key:"renderLabelBackgrounds",value:function(a,r){var o=this.internals,n=o.labelBackgroundProgram,i=o.nodeDataCache,s=o.nodeDataTexture,l=Ee.nodeLabel.writesPickingThisFrame(this.internals),d=[],u=G(this.displayedNodeLabels),c;try{for(u.s();!(c=u.n()).done;){var h=c.value,f=i[h];!f||f.visibility==="hidden"||r&&f.labelDepth!==r||!l&&!f.labelBackgroundColor||d.push(h)}}catch(M){u.e(M)}finally{u.f()}if(d.length!==0){n.reallocate(d.length);for(var p=0;p<d.length;p++){var v,g,m,x,b=d[p],w=i[b],y=(v=s?.getIndex(b))!==null&&v!==void 0?v:-1;if(!(y<0)){var _=this.measureNodeLabel(w),E=_.width,A=_.height,P=_.textHeight,L=ia(this.internals.pickingState,"nodeLabel",b)||ia(this.internals.pickingState,"node",b),F=w.labelBackgroundColor?Ie(w.labelBackgroundColor):Ie("transparent"),R={nodeIndex:y,id:Zt(L),color:F,labelWidth:E,labelHeight:A,textHeight:P,positionMode:(g=ta[w.labelPosition||wt.labelPosition])!==null&&g!==void 0?g:0,labelAngle:(m=w.labelAngle)!==null&&m!==void 0?m:0,padding:(x=w.labelBackgroundPadding)!==null&&x!==void 0?x:un};n.processLabelBackground(p,R)}}n.invalidateBuffers(),n.render(a)}}},{key:"cacheAttachments",value:function(a){var r=this.internals,o=r.attachmentManager,n=r.pixelRatio,i=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.graph;if(o){var d=G(s),u;try{for(d.s();!(u=d.n()).done;){var c=u.value;if(this.displayedNodeLabels.has(c)){var h=i[c];if(!(!h||h.visibility==="hidden")&&!(a&&h.depth!==a)&&h.labelAttachment){var f=l.getNodeAttributes(c),p=this.measureNodeLabel(h),v=p.width,g=p.height,m={node:c,attributes:f,pixelRatio:n,labelWidth:v,labelHeight:g};o.renderAttachment(c,h.labelAttachment,m)}}}}catch(x){d.e(x)}finally{d.f()}o.regenerateAtlas()}}},{key:"renderAttachments",value:function(a,r){var o=this.internals,n=o.attachmentManager,i=o.attachmentProgram,s=o.nodeDataCache,l=o.nodesWithBackdrop,d=o.pixelRatio,u=o.nodeDataTexture;if(!(!n||!i)){var c=0;i.reallocateAttachments(l.size);var h=G(l),f;try{for(h.s();!(f=h.n()).done;){var p,v,g,m,x=f.value;if(this.displayedNodeLabels.has(x)){var b=s[x];if(!(!b||b.visibility==="hidden")&&!(r&&b.labelDepth!==r)&&b.labelAttachment){var w=n.getEntry(x,b.labelAttachment);if(w){var y=(p=u?.getIndex(x))!==null&&p!==void 0?p:-1;if(!(y<0)){var _=this.measureNodeLabel(b),E=_.width,A=_.height,P=_.textHeight,L=(v=Yu[b.labelAttachmentPlacement||"below"])!==null&&v!==void 0?v:0;i.processAttachment(c,{nodeIndex:y,atlasX:w.x,atlasY:w.y,atlasW:w.width,atlasH:w.height,attachWidth:w.width/d,attachHeight:w.height/d,positionMode:(g=ta[b.labelPosition||wt.labelPosition])!==null&&g!==void 0?g:0,attachmentPlacement:L,labelWidth:E,labelHeight:A,textHeight:P,labelAngle:(m=b.labelAngle)!==null&&m!==void 0?m:0}),c++}}}}}}catch(F){h.e(F)}finally{h.f()}c!==0&&(i.reallocateAttachments(c),n.bindTexture(Gr),i.invalidateBuffers(),i.render(a))}}},{key:"computeDisplayedEdgeLabels",value:function(){var a=this.internals,r=a.graph,o=a.stateManager,n=a.settings,i=a.edgesWithForcedLabels,s=o.getHighlightedNodes(),l=n.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,n.labelDensity)):this.displayedNodeLabels,d=o.hovered,u=qv({graph:r,hoveredNode:d?.kind==="node"?d.key:null,displayedNodeLabels:l,highlightedNodes:s});Hi(u,i),this.edgeLabelCandidates=u,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(a){for(var r=this.internals,o=r.graph,n=r.nodeDataCache,i=r.edgeDataCache,s=[],l=new Set,d=0,u=this.edgeLabelCandidates.length;d<u;d++){var c=this.edgeLabelCandidates[d];if(!l.has(c)){l.add(c);var h=o.extremities(c),f=n[h[0]],p=n[h[1]],v=i[c];!v||!f||!p||v.visibility==="hidden"||v.labelVisibility==="hidden"||f.visibility==="hidden"||p.visibility==="hidden"||a&&v.labelDepth!==a||v.label&&s.push(c)}}return s}},{key:"renderEdgeLabels",value:function(a,r){var o=this.internals,n=o.graph,i=o.nodeDataCache,s=o.edgeDataCache,l=o.primitives,d=o.edgeLabelProgram,u=o.nodeDataTexture,c=o.edgeDataTexture;if(d){var h=this.filterEdgeLabelsForDepth(r),f=G(h),p;try{for(f.s();!(p=f.n()).done;){var v=p.value;this.displayedEdgeLabels.add(v)}}catch(K){f.e(K)}finally{f.f()}if(h.length!==0){if(this.labelsDirty){var g,m,x=0,b=G(h),w;try{for(b.s();!(w=b.n()).done;){var y=w.value;x+=s[y].label.length}}catch(K){b.e(K)}finally{b.f()}d.reallocate(x);var _=(g=l==null||(m=l.edges)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.margin)!==null&&g!==void 0?g:5,E="over",A=0,P=G(h),L;try{for(P.s();!(L=P.n()).done;){var F,R,M=L.value,D=n.extremities(M),z=D[0],O=D[1],N=i[z],S=i[O],C=s[M],I=u.getIndex(z),H=u.getIndex(O),q=c.getIndex(M),Z={text:C.label,x:(N.x+S.x)/2,y:(N.y+S.y)/2,size:Vc,color:C.labelColor,nodeSize:0,nodeIndex:-1,margin:_,position:(F=C.labelPosition)!==null&&F!==void 0?F:E,hidden:!1,forceLabel:At(C),type:"default",zIndex:(R=C.zIndex)!==null&&R!==void 0?R:0,parentType:"edge",parentKey:M,fontKey:"",labelAngle:0,sourceX:N.x,sourceY:N.y,targetX:S.x,targetY:S.y,sourceSize:N.size,targetSize:S.size,sourceShape:N.shape||"circle",targetShape:S.shape||"circle",edgeSize:C.size,offset:0,edgeAttributes:C,sourceNodeIndex:I,targetNodeIndex:H,edgeIndex:q},X=d.processEdgeLabel(M,A,Z);A+=X}}catch(K){P.e(K)}finally{P.f()}d.invalidateBuffers()}d.render(a)}}}},{key:"renderEdgeLabelBackgrounds",value:function(a,r){var o,n,i=this.internals,s=i.edgeLabelBackgroundProgram,l=i.edgeLabelProgram,d=i.edgeDataCache,u=i.primitives,c=i.edgeDataTexture;if(!(!c||!l||!s)){var h=Ee.edgeLabel.writesPickingThisFrame(this.internals),f=(o=u==null||(n=u.edges)===null||n===void 0||(n=n.label)===null||n===void 0?void 0:n.margin)!==null&&o!==void 0?o:5,p="over",v=this.filterEdgeLabelsForDepth(r),g=[],m=G(v),x;try{for(m.s();!(x=m.n()).done;){var b=x.value;!h&&!d[b].labelBackgroundColor||g.push(b)}}catch(N){m.e(N)}finally{m.f()}if(g.length!==0){s.reallocate(g.length);for(var w=0;w<g.length;w++){var y,_,E,A=g[w],P=d[A],L=P.label,F=l.measureLabelAtlasWidth(L),R=(y=P.labelPosition)!==null&&y!==void 0?y:p,M=typeof R=="string"&&(_=jv[R])!==null&&_!==void 0?_:0,D=ia(this.internals.pickingState,"edgeLabel",A)||ia(this.internals.pickingState,"edge",A),z=P.labelBackgroundColor?Ie(P.labelBackgroundColor):Ie("transparent"),O={edgeIndex:c.getIndex(A),baseFontSize:Vc,totalTextWidth:F,positionMode:M,margin:f,padding:(E=P.labelBackgroundPadding)!==null&&E!==void 0?E:Xv,color:z,id:Zt(D),edgeAttributes:P};s.processEdgeLabelBackground(w,A,O)}s.invalidateBuffers(),s.render(a)}}}}])})(),Kv=(function(){function e(t,a,r,o){Q(this,e),T(this,"nodeStates",new Map),T(this,"edgeStates",new Map),T(this,"hovered",null),T(this,"dirtyNodes",new Set),T(this,"dirtyEdges",new Set),T(this,"graphStateChanged",!1),T(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=t,this.customNodeStateDefaults=a,this.customEdgeStateDefaults=r,this.customGraphStateDefaults=o,this.graphState=Ni(o)}return J(e,[{key:"getNodeState",value:function(a){a=""+a;var r=this.nodeStates.get(a);return r||(r=gu(this.customNodeStateDefaults),this.nodeStates.set(a,r)),r}},{key:"getEdgeState",value:function(a){a=""+a;var r=this.edgeStates.get(a);return r||(r=vu(this.customEdgeStateDefaults),this.edgeStates.set(a,r)),r}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var a=new Set,r=G(this.nodeStates),o;try{for(r.s();!(o=r.n()).done;){var n=oe(o.value,2),i=n[0],s=n[1];s.isHighlighted&&a.add(i)}}catch(l){r.e(l)}finally{r.f()}return a}},{key:"setNodeState",value:function(a,r){a=""+a;var o=this.getNodeState(a);if(Ma(o,r)){var n=W(W({},o),r);this.nodeStates.set(a,n),this.dirtyNodes.add(a),this.updateHoveredNodeTracking(a,o,n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(a,r){a=""+a;var o=this.getEdgeState(a);if(Ma(o,r)){var n=W(W({},o),r);this.edgeStates.set(a,n),this.dirtyEdges.add(a),this.updateHoveredEdgeTracking(a,o,n),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(a){if(Ma(this.graphState,a)){var r=W(W({},this.graphState),a);r.isIdle=!r.isPanning&&!r.isZooming&&!r.isDragging,this.graphState=r,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(a,r){var o=!1,n=G(a),i;try{for(n.s();!(i=n.n()).done;){var s=i.value;s=""+s;var l=this.getNodeState(s);if(Ma(l,r)){var d=W(W({},l),r);this.nodeStates.set(s,d),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,d),o=!0}}}catch(u){n.e(u)}finally{n.f()}o&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(a,r){var o=!1,n=G(a),i;try{for(n.s();!(i=n.n()).done;){var s=i.value;s=""+s;var l=this.getEdgeState(s);if(Ma(l,r)){var d=W(W({},l),r);this.edgeStates.set(s,d),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,d),o=!0}}}catch(u){n.e(u)}finally{n.f()}o&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"markNodesDirty",value:function(a){var r=G(a),o;try{for(r.s();!(o=r.n()).done;){var n=o.value;this.dirtyNodes.add(n)}}catch(i){r.e(i)}finally{r.f()}this.scheduleRefresh()}},{key:"removeNode",value:function(a){this.nodeStates.delete(a),this.dirtyNodes.delete(a),this.clearHoveredFor("node",a),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"removeEdge",value:function(a){this.edgeStates.delete(a),this.dirtyEdges.delete(a),this.clearHoveredFor("edge",a),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"pruneNodes",value:function(a){var r=G(this.nodeStates.keys()),o;try{for(r.s();!(o=r.n()).done;){var n=o.value;a(n)||this.removeNode(n)}}catch(i){r.e(i)}finally{r.f()}}},{key:"pruneEdges",value:function(a){var r=G(this.edgeStates.keys()),o;try{for(r.s();!(o=r.n()).done;){var n=o.value;a(n)||this.removeEdge(n)}}catch(i){r.e(i)}finally{r.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(wn("node")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(wn("edge")),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}},{key:"resetGraphState",value:function(){this.graphState=Ni(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(a){this.hovered=a}},{key:"clearHoveredFor",value:function(a,r){this.hovered&&this.hovered.key===r&&wn(a).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(a){this.hovered&&a.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var a,r=!1,o=!1,n=!1,i=G(this.nodeStates),s;try{for(i.s();!(s=i.n()).done;){var l=oe(s.value,2),d=l[1];if(d.isHovered&&(r=!0),d.isHighlighted&&(o=!0),d.isDragged&&(n=!0),r&&o&&n)break}}catch(c){i.e(c)}finally{i.f()}!r&&((a=this.hovered)===null||a===void 0?void 0:a.kind)==="edge"&&(r=!0);var u=!this.graphState.isPanning&&!this.graphState.isZooming&&!n;(this.graphState.hasHovered!==r||this.graphState.hasHighlighted!==o||this.graphState.isDragging!==n||this.graphState.isIdle!==u)&&(this.graphStateChanged=!0),this.graphState=W(W({},this.graphState),{},{hasHovered:r,hasHighlighted:o,isDragging:n,isIdle:u})}},{key:"updateGraphStateFromEdges",value:function(){var a,r=((a=this.hovered)===null||a===void 0?void 0:a.kind)==="node";if(!r){var o=G(this.edgeStates),n;try{for(o.s();!(n=o.n()).done;){var i=oe(n.value,2),s=i[1];if(s.isHovered){r=!0;break}}}catch(l){o.e(l)}finally{o.f()}}this.graphState.hasHovered!==r&&(this.graphStateChanged=!0),this.graphState=W(W({},this.graphState),{},{hasHovered:r})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(a,r,o){var n;if(r.isHovered!==o.isHovered)if(o.isHovered){var i;if(((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key!==a){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,W(W({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:a}}else((n=this.hovered)===null||n===void 0?void 0:n.kind)==="node"&&this.hovered.key===a&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(a,r,o){var n;if(r.isHovered!==o.isHovered)if(o.isHovered){var i;if(((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key!==a){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,W(W({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:a}}else((n=this.hovered)===null||n===void 0?void 0:n.kind)==="edge"&&this.hovered.key===a&&(this.hovered=null)}}])})(),jc=1,Xc=2,Yc=3,Kc=4,Zv=(function(e){function t(a,r){var o,n,i,s,l,d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};Q(this,t),l=fe(this,t),T(l,"nodeReducer",null),T(l,"edgeReducer",null),T(l,"stageCanvas",null),T(l,"mouseLayer",null),T(l,"gestureHint",null),T(l,"extraElements",{}),T(l,"webGLContext",null),T(l,"pickingFrameBuffer",null),T(l,"pickingTexture",null),T(l,"pickingDepthBuffer",null),T(l,"activeListeners",{}),T(l,"nodeVariableEntries",[]),T(l,"edgeVariableEntries",[]),T(l,"edgePathsByName",new Map),T(l,"nodeProgramIndex",{}),T(l,"edgeProgramIndex",{}),T(l,"edgeTextureIndexCache",{}),T(l,"nodeGraphCoords",{}),T(l,"nodeExtent",{x:[0,1],y:[0,1]}),T(l,"matrix",ze()),T(l,"invMatrix",ze()),T(l,"correctionRatio",1),T(l,"frameId",0),T(l,"customBBox",null),T(l,"gpuTimerExt",void 0),T(l,"activeGpuTimerQuery",null),T(l,"pendingGpuTimerQueries",[]),T(l,"normalizationFunction",Zo({x:[0,1],y:[0,1]})),T(l,"graphToViewportRatio",1),T(l,"pickingState",Cv()),T(l,"prevNodeVisibilities",{}),T(l,"width",0),T(l,"height",0),T(l,"autoRescaleFrozen",!1),T(l,"stylesDeclaration",null),T(l,"resolvedStageStyle",{}),T(l,"renderFrame",null),T(l,"contextLost",!1),T(l,"pendingProcess","full"),T(l,"needToRefreshState",!1),T(l,"checkEdgesEventsFrame",null),T(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),T(l,"depthLayers",j($o)),T(l,"customLayerPrograms",new Map),T(l,"nodeShapeSlug",null),T(l,"sdfAtlas",null),T(l,"depthRanges",{nodes:{},edges:{}}),T(l,"nodeBaseDepth",{}),T(l,"edgeBaseDepth",{});var u=d.primitives,c=d.styles,h=d.settings,f=h===void 0?{}:h,p=d.nodeReducer,v=d.edgeReducer,g=d.customNodeState,m=d.customEdgeState,x=d.customGraphState;l.stateManager=new Kv(function(){return l.scheduleStateRefresh()},g,m,x);var b=u??yu;l.stylesDeclaration=c?{nodes:(o=c.nodes)!==null&&o!==void 0?o:Vo.nodes,edges:(n=c.edges)!==null&&n!==void 0?n:Vo.edges,stage:c.stage}:Vo,l.nodeReducer=p??null,l.edgeReducer=v??null;var w=Oi(l.stylesDeclaration.nodes);l.nodeReducer&&(w.dependency="graph-state"),l.edgeStyleAnalysis=Oi(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=$i(l.stylesDeclaration.stage,l.stateManager.graphState));var y=Au(f);if(Jo(y),y.enableNodeDrag){var _=w.xAttribute,E=w.yAttribute;if((!_||!E)&&!y.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(Eu(a),!(r instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=r,l.edgeGroups=new Tv(a,function(S,C){for(var I=0;I<S.length;I++){var H=l.stateManager.getEdgeState(S[I]);H.parallelIndex=I,H.parallelCount=C}});var A=new Sv(a,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(S,C){return l.emit(S,C)});if(l.depthLayers=(i=b.depthLayers)!==null&&i!==void 0?i:j($o),!(c!=null&&c.nodes)&&!Uo.every(function(S){return l.depthLayers.includes(S)}))throw new Error("Sigma: depthLayers must include ".concat(Uo.join(", ")," for the built-in node styles."));if(!(c!=null&&c.edges)&&!Wo.every(function(S){return l.depthLayers.includes(S)}))throw new Error("Sigma: depthLayers must include ".concat(Wo.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new hs(l.depthLayers),edges:new hs(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=Na("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var P=new kc(l.webGLContext),L=new ps(l.webGLContext,{channels:1}),F=new Pc(l.webGLContext),R=new ps(l.webGLContext,{channels:4}),M=l.webGLContext,D=new Hv({gl:M,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(C,I){var H;return ef(l.internals,(H=l.pickingState.lookup[C])!==null&&H!==void 0?H:null,I)}}),z=l.initPrograms(b,y),O=b==null||(s=b.nodes)===null||s===void 0?void 0:s.labelAttachments,N=null;return O&&Object.keys(O).length>0&&(N=new Dc(M,O,function(){return l.scheduleRender()})),l.internals=W(W({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:y,primitives:b,pixelRatio:Fr(),graph:a,stateManager:l.stateManager,dragManager:A,hoverResolver:D,nodeStyleAnalysis:w,pickingState:l.pickingState},z),{},{attachmentManager:N,nodeDataTexture:P,nodeFrameTexture:L,edgeDataTexture:F,edgeFrameTexture:R,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(C){return l.getHitAtPosition(C)},setNodeState:function(C,I){return l.setNodeState(C,I)},setEdgeState:function(C,I){return l.setEdgeState(C,I)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(C){return l.viewportToFramedGraph(C)},viewportToGraph:function(C){return l.viewportToGraph(C)},framedGraphToViewport:function(C){return l.framedGraphToViewport(C)},scaleSize:function(C){return l.scaleSize(C)},emit:function(C,I){return l.emit(C,I)}}),l.labelRenderer=new Yv(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new Ic,l.bindCameraHandlers(),l.mouseCaptor=new bv(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new _v(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return he(t,e),J(t,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new ea,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var r=this.webGLContext;if(!this.pickingFrameBuffer)return this;var o=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),n=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);r.bindFramebuffer(r.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&r.deleteTexture(this.pickingTexture);var i=r.createTexture();i&&(r.bindTexture(r.TEXTURE_2D,i),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,o,n,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,i,0),this.pickingTexture=i),this.pickingDepthBuffer&&r.deleteRenderbuffer(this.pickingDepthBuffer);var s=r.createRenderbuffer();return s&&(r.bindRenderbuffer(r.RENDERBUFFER,s),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT16,o,n),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,s),this.pickingDepthBuffer=s),r.bindFramebuffer(r.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var r=this;return this.activeListeners.camera=function(){r.refreshMatrices(),r.labelRenderer.labelsDirty=!0,r.scheduleRender()},this.activeListeners.cameraAnimationStart=function(o){var n=o.from,i=o.to;n.ratio!==i.ratio&&r.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){r.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(r){var o;if(this.contextLost)return null;var n=this.webGLContext;n.bindFramebuffer(n.FRAMEBUFFER,this.pickingFrameBuffer);var i=Ai(n,this.pickingFrameBuffer,r.x,r.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=Go.apply(void 0,j(i));return(o=this.pickingState.lookup[s])!==null&&o!==void 0?o:null}},{key:"bindEventHandlers",value:function(){return Pv(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){var r=this;return Fv({graph:this.internals.graph,edgeGroups:this.edgeGroups,updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this),scheduleProcess:function(){r.pendingProcess="full",r.scheduleRender()},markNodesDirty:function(n){r.internals.nodeStyleAnalysis.dependency==="graph-state"&&r.stateManager.markNodesDirty(n)}},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){zv(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(r){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:Wa(r.shape||"circle")}},{key:"processNodes",value:function(){var r=this,o=this.internals.graph,n=this.internals.settings,i=this.getDimensions(),s=n.autoRescale,l=n.autoRescaleContent,d=this.nodeExtent;if(s===!1){var u=i.width,c=i.height;d={x:[-u/2,u/2],y:[-c/2,c/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(d=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(d=Ov({extent:d,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:i,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:n.zoomToSizeRatioFunction,itemSizesReference:n.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(H,q){return r.labelRenderer.nodeLabelBox(H,q)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=d,this.normalizationFunction=Zo(this.customBBox||this.nodeExtent);var h=new Ic,f=yt(h.getState(),i,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(i,n.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(i,n.labelGridCellSize);var p=n.renderEdgeLabels&&n.edgeLabelAnchors==="allNodes",v=!1;xn(this.pickingState,"node");for(var g=o.nodes(),m=0,x=g.length;m<x;m++){var b=g[m],w=this.internals.nodeDataCache[b],y=this.nodeGraphCoords[b];w.x=y.x,w.y=y.y,this.normalizationFunction.applyTo(w),w.visibility!==this.prevNodeVisibilities[b]&&(v=!0),typeof w.label=="string"&&w.visibility!=="hidden"&&w.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(b,w.size,this.framedGraphToViewport(w,{matrix:f})),p&&w.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(b,w.size,this.framedGraphToViewport(w,{matrix:f}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(g.length);var _=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var E=this.internals.nodeDataCache,A=G(this.depthLayers),P;try{for(A.s();!(P=A.n()).done;){var L=P.value,F=this.itemBuckets.nodes.getSorted(L,function(I){return E[I].zIndex});if(F.length!==0){this.depthRanges.nodes[L]=[{offset:_,count:F.length}];var R=G(F),M;try{for(R.s();!(M=R.n()).done;){var D=M.value;this.nodeBaseDepth[D]=L,Gc(this.pickingState,"node",D),this.addNodeToProgram(D,_++)}}catch(I){R.e(I)}finally{R.f()}}}}catch(I){A.e(I)}finally{A.f()}this.nodeProgram.invalidateBuffers();for(var z=0,O=g.length;z<O;z++)this.prevNodeVisibilities[g[z]]=this.internals.nodeDataCache[g[z]].visibility;this.labelRenderer.processWebGLLabels(g);var N=G(this.customLayerPrograms.values()),S;try{for(N.s();!(S=N.n()).done;){var C=S.value.program;C.cacheData&&C.cacheData()}}catch(I){N.e(I)}finally{N.f()}return v}},{key:"processEdges",value:function(){var r=this.internals.graph,o=r.edges();this.edgeProgram.reallocate(o.length);var n=0;xn(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var i=this.internals.edgeDataCache,s=G(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,u=this.itemBuckets.edges.getSorted(d,function(p){return i[p].zIndex});if(u.length!==0){this.depthRanges.edges[d]=[{offset:n,count:u.length}];var c=G(u),h;try{for(c.s();!(h=c.n()).done;){var f=h.value;this.edgeBaseDepth[f]=d,Gc(this.pickingState,"edge",f),this.addEdgeToProgram(f,n++)}}catch(p){c.e(p)}finally{c.f()}}}}catch(p){s.e(p)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(r,o,n){var i=this.nodeProgramIndex[r];i!==void 0&&(Vi(this.depthRanges.nodes,o,i),ji(this.depthRanges.nodes,n,i))}},{key:"updateEdgeDepthRanges",value:function(r,o,n){var i=this.edgeProgramIndex[r];i!==void 0&&(Vi(this.depthRanges.edges,o,i),ji(this.depthRanges.edges,n,i))}},{key:"handleSettingsUpdate",value:function(){var r=this,o=this.internals.settings;return this.camera.minRatio=o.minCameraRatio,this.camera.maxRatio=o.maxCameraRatio,this.camera.enabledZooming=o.enableCameraZooming,this.camera.enabledPanning=o.enableCameraPanning,this.camera.enabledRotation=o.enableCameraRotation,o.cameraPanBoundaries?this.camera.constrainState=function(n){return r.cleanCameraState(n,o.cameraPanBoundaries&&ee(o.cameraPanBoundaries)==="object"?o.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=o.gestureTarget==="graph"?"none":o.gestureTarget==="shared"?"pan-x pan-y":"auto",o.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(r){var o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=o.tolerance,i=n===void 0?0:n,s=o.boundaries,l=W({},r),d=s||this.nodeExtent,u=oe(d.x,2),c=u[0],h=u[1],f=oe(d.y,2),p=f[0],v=f[1],g=[this.graphToViewport({x:c,y:p},{cameraState:r}),this.graphToViewport({x:h,y:p},{cameraState:r}),this.graphToViewport({x:c,y:v},{cameraState:r}),this.graphToViewport({x:h,y:v},{cameraState:r})],m=1/0,x=-1/0,b=1/0,w=-1/0;g.forEach(function(D){var z=D.x,O=D.y;m=Math.min(m,z),x=Math.max(x,z),b=Math.min(b,O),w=Math.max(w,O)});var y=x-m,_=w-b,E=this.getDimensions(),A=E.width,P=E.height,L=0,F=0;if(y>=A?x<A-i?L=x-(A-i):m>i&&(L=m-i):x>A+i?L=x-(A+i):m<-i&&(L=m+i),_>=P?w<P-i?F=w-(P-i):b>i&&(F=b-i):w>P+i?F=w-(P+i):b<-i&&(F=b+i),L||F){var R=this.viewportToFramedGraph({x:0,y:0},{cameraState:r}),M=this.viewportToFramedGraph({x:L,y:F},{cameraState:r});L=M.x-R.x,F=M.y-R.y,l.x+=L,l.y+=F}return l}},{key:"refreshMatrices",value:function(){var r=this.camera.getState(),o=this.getDimensions(),n=this.getGraphDimensions(),i=this.getStagePadding();this.matrix=yt(r,o,n,i),this.invMatrix=yt(r,o,n,i,!0),this.correctionRatio=Ei(this.matrix,r,o),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var r;this.emit("beforeProcess"),(r=this.internals.attachmentManager)===null||r===void 0||r.clear();var o=W({},this.pickingState.idsByKind),n=this.processNodes();(this.pendingProcess==="full"||n)&&this.processEdges(),Ev(this.pickingState,this.internals),Av(o,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var r=this;if(this.contextLost)return this;this.emit("beforeRender");var o=function(){return r.internals.hoverResolver.frameRendered(),r.emit("afterRender"),r};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return o();var n=this.mouseCaptor,i=this.camera.isAnimating()||n.isMoving||n.draggedEvents||n.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,d=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=d}var u=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;u&&u.forEach(function(K){return K.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var c=this.getRenderParams(),h=Ee.edge.writesPickingThisFrame(this.internals)?c:W(W({},c),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var f=this.webGLContext,p=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),v=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(f.bindFramebuffer(f.FRAMEBUFFER,this.pickingFrameBuffer),f.viewport(0,0,p,v),f.clear(f.COLOR_BUFFER_BIT|f.DEPTH_BUFFER_BIT),f.bindFramebuffer(f.FRAMEBUFFER,null),f.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),f.clear(f.COLOR_BUFFER_BIT|f.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(Yc),this.internals.edgeDataTexture.bind(Kc),this.edgeFramePass.run(c,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(jc),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var g=this.labelRenderer.buildFramePassPoints(),m=g.data,x=g.count;this.nodeFramePass.run(m,x,this.internals.nodeFrameTexture,c,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(Xc)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var b=G(this.customLayerPrograms.values()),w;try{for(b.s();!(w=b.n()).done;){var y=w.value.program;y.preRender&&y.preRender(c)}}catch(K){b.e(K)}finally{b.f()}f.bindFramebuffer(f.FRAMEBUFFER,null),f.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),f.blendFunc(f.ONE,f.ONE_MINUS_SRC_ALPHA);var _=!this.internals.settings.hideLabelsOnMove||!i,E=G(this.depthLayers),A;try{for(E.s();!(A=E.n()).done;){var P=A.value,L=G(this.customLayerPrograms.values()),F;try{for(L.s();!(F=L.n()).done;){var R=F.value;R.depth===P&&R.program.render(c)}}catch(K){L.e(K)}finally{L.f()}var M=this.depthRanges.edges[P];if(M&&(!this.internals.settings.hideEdgesOnMove||!i)){var D=G(M),z;try{for(D.s();!(z=D.n()).done;){var O=z.value,N=O.offset,S=O.count;S>0&&this.edgeProgram.render(h,N,S)}}catch(K){D.e(K)}finally{D.f()}}this.internals.settings.renderEdgeLabels&&_&&(this.labelRenderer.renderEdgeLabelBackgrounds(Ee.edgeLabel.writesPickingThisFrame(this.internals)?c:W(W({},c),{},{pickingFrameBuffer:null}),P),this.labelRenderer.renderEdgeLabels(c,P)),this.labelRenderer.cacheAttachments(P),this.labelRenderer.renderBackdrops(W(W({},c),{},{pickingFrameBuffer:null}),P);var C=this.depthRanges.nodes[P];if(C){var I=G(C),H;try{for(I.s();!(H=I.n()).done;){var q=H.value,Z=q.offset,X=q.count;X>0&&this.nodeProgram.render(c,Z,X)}}catch(K){I.e(K)}finally{I.f()}}_&&(this.labelRenderer.renderAttachments(W(W({},c),{},{pickingFrameBuffer:null}),P),this.labelRenderer.renderLabelBackgrounds(Ee.nodeLabel.writesPickingThisFrame(this.internals)?c:W(W({},c),{},{pickingFrameBuffer:null}),P),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(c,P))}}catch(K){E.e(K)}finally{E.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(f.bindFramebuffer(f.READ_FRAMEBUFFER,this.pickingFrameBuffer),f.bindFramebuffer(f.DRAW_FRAMEBUFFER,null),f.blitFramebuffer(0,0,p,v,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,f.COLOR_BUFFER_BIT,f.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),u&&this.logRenderStats(u),o()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(r){return r!==null})}},{key:"logRenderStats",value:function(r){var o={},n=G(r),i;try{for(n.s();!(i=n.n()).done;){var s=i.value;o[s.constructor.name]=W({},s.debugStats)}}catch(l){n.e(l)}finally{n.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(o)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var r=this.getGpuTimerExtension();if(r){var o=this.webGLContext,n=o.createQuery();n&&(o.beginQuery(r.TIME_ELAPSED_EXT,n),this.activeGpuTimerQuery=n)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var r=this.webGLContext,o=this.gpuTimerExt;if(!o){this.pendingGpuTimerQueries.forEach(function(c){var h=c.query;return r.deleteQuery(h)}),this.pendingGpuTimerQueries=[];return}var n=r.getParameter(o.GPU_DISJOINT_EXT),i=[],s=G(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(!r.getQueryParameter(d.query,r.QUERY_RESULT_AVAILABLE)){i.push(d);continue}if(!n){var u=r.getQueryParameter(d.query,r.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(d.frameId," GPU time = ").concat((u/1e6).toFixed(2),"ms"))}r.deleteQuery(d.query)}}catch(c){s.e(c)}finally{s.f()}this.pendingGpuTimerQueries=i}}},{key:"postEvaluateNode",value:function(r,o,n){var i=r;i.x===void 0&&(i.x=o.x),i.y===void 0&&(i.y=o.y),r.highlighted=n.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var d,u,c=oe(this.nodeVariableEntries[s],2),h=c[0],f=c[1];i[h]=(d=(u=i[h])!==null&&u!==void 0?u:o[h])!==null&&d!==void 0?d:f.default}}},{key:"addNode",value:function(r){var o=this.internals.graph.getNodeAttributes(r),n=this.stateManager.getNodeState(r),i=this.internals.nodeDataCache[r]||{};if(Ui(this.stylesDeclaration.nodes,o,n,this.stateManager.graphState,this.internals.graph,i),this.postEvaluateNode(i,o,n),this.nodeReducer){var s=this.nodeReducer(r,i,o,n,this.stateManager.graphState,this.internals.graph);i=W(W({},i),s)}if(typeof i.x!="number"||typeof i.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(r,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!i.shape||!(i.shape in this.internals.nodeShapeMap))&&(i.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(i.shape=this.nodeShapeSlug),this.internals.nodeDataCache[r]=i,this.nodeGraphCoords[r]={x:i.x,y:i.y},Jt(this.internals.nodesWithForcedLabels,r,At(i)),Jt(this.internals.nodesWithBackdrop,r,qi(i)),this.itemBuckets.nodes.set(r,i.depth)}},{key:"updateNode",value:function(r){this.addNode(r);var o=this.internals.nodeDataCache[r];this.normalizationFunction.applyTo(o)}},{key:"removeNode",value:function(r){Uc(this.pickingState,"node",r),this.itemBuckets.nodes.remove(r),delete this.internals.nodeDataCache[r],delete this.nodeGraphCoords[r],delete this.nodeProgramIndex[r],this.internals.nodeDataTexture.free(r),this.internals.dragManager.removeNode(r),this.stateManager.removeNode(r),this.internals.nodesWithForcedLabels.delete(r),this.internals.nodesWithBackdrop.delete(r)}},{key:"postEvaluateEdge",value:function(r,o){for(var n=r,i=0,s=this.edgeVariableEntries.length;i<s;i++){var l,d,u=oe(this.edgeVariableEntries[i],2),c=u[0],h=u[1];n[c]=(l=(d=n[c])!==null&&d!==void 0?d:o[c])!==null&&l!==void 0?l:h.default}}},{key:"applyEdgeSpread",value:function(r,o,n){var i;if(!(n.parallelCount<=1)){var s=this.internals.graph.source(r),l=this.internals.graph.target(r),d=s===l,u=d?o.selfLoopPath||o.path:o.parallelPath||o.path,c=u?this.edgePathsByName.get(u):void 0;if(c!=null&&c.spread){var h=(i=o.parallelSpread)!==null&&i!==void 0?i:.25,f=c.spread.compute(n.parallelIndex,n.parallelCount,h);!d&&this.internals.graph.isDirected(r)&&s>l&&(f=-f),o[c.spread.variable]=f}}}},{key:"addEdge",value:function(r){var o=this.internals.graph.getEdgeAttributes(r),n=this.stateManager.getEdgeState(r),i={};if(Wi(this.stylesDeclaration.edges,o,n,this.stateManager.graphState,this.internals.graph,i),this.postEvaluateEdge(i,o),this.edgeReducer){var s=this.edgeReducer(r,i,o,n,this.stateManager.graphState,this.internals.graph);i=W(W({},i),s)}this.applyEdgeSpread(r,i,n),this.internals.edgeDataCache[r]=i,Jt(this.internals.edgesWithForcedLabels,r,At(i)),this.itemBuckets.edges.set(r,i.depth)}},{key:"updateEdge",value:function(r){this.addEdge(r)}},{key:"removeEdge",value:function(r){this.itemBuckets.edges.remove(r),delete this.internals.edgeDataCache[r],delete this.edgeProgramIndex[r],delete this.edgeTextureIndexCache[r],this.internals.edgeDataTexture.free(r),Uc(this.pickingState,"edge",r),this.stateManager.removeEdge(r),this.internals.edgesWithForcedLabels.delete(r)}},{key:"clearNodeIndices",value:function(){var r;this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.nodeProgramIndex={},(r=this.internals.nodeDataTexture)===null||r===void 0||r.clear(),this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){var r;this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},(r=this.internals.edgeDataTexture)===null||r===void 0||r.clear(),this.internals.edgesWithForcedLabels.clear(),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes(),xn(this.pickingState,"node")}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges(),xn(this.pickingState,"edge")}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(r,o){var n,i=this.internals.nodeDataCache[r];this.internals.nodeDataTexture.allocate(r),(n=this.internals.nodeDataTexture).updateNode.apply(n,[r,i.x,i.y,i.size,this.getNodeShapeId(i)].concat(j(Ko(i)),[i.color]));var s=this.internals.nodeDataTexture.getIndex(r);this.nodeProgram.process(ia(this.pickingState,"node",r),o,i,s),this.nodeProgramIndex[r]=o}},{key:"addEdgeToProgram",value:function(r,o){var n,i,s=this.internals.edgeDataCache[r],l=this.internals.graph.source(r),d=this.internals.graph.target(r),u=this.internals.edgeDataTexture.allocate(r);this.edgeTextureIndexCache[r]=u;var c=l===d,h=!c&&((n=(i=this.stateManager.getEdgeState(r))===null||i===void 0?void 0:i.parallelCount)!==null&&n!==void 0?n:1)>1,f=this.edgeProgram.resolveEdgeIds(s,c,h),p=f.pathId,v=f.headId,g=f.tailId,m=f.headLengthRatio,x=f.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(r,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(d),s.size,m,x,p,v,g),this.edgeProgram.process(ia(this.pickingState,"edge",r),o,this.internals.nodeDataCache[l],this.internals.nodeDataCache[d],s,u),this.edgeProgramIndex[r]=o}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:Yc,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:Xc,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:Kc,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:jc,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var r=this.internals.settings,o=r.stagePadding,n=r.autoRescale;return n&&o||0}},{key:"getLayerElement",value:function(r){if(r==="mouse")return this.mouseLayer;var o=this.extraElements[r];if(!o)throw new Error('Sigma: layer "'.concat(r,'" does not exist'));return o}},{key:"initWebGLContext",value:function(){var r=this,o=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=o,this.stageCanvas.addEventListener("webglcontextlost",function(n){r.webGLContext&&(n.preventDefault(),r.contextLost=!0,r.renderFrame&&(cancelAnimationFrame(r.renderFrame),r.renderFrame=null),r.gpuTimerExt=void 0,r.activeGpuTimerQuery=null,r.pendingGpuTimerQueries=[],r.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){r.webGLContext&&!r.webGLContext.isContextLost()&&r.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var r=this.webGLContext,o=r.createFramebuffer();if(!o)throw new Error("Sigma: cannot create picking frame buffer");r.bindFramebuffer(r.FRAMEBUFFER,o);var n=r.createTexture();if(!n)throw new Error("Sigma: cannot create picking texture");r.bindTexture(r.TEXTURE_2D,n),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,n,0);var i=r.createRenderbuffer();if(!i)throw new Error("Sigma: cannot create picking depth buffer");if(r.bindRenderbuffer(r.RENDERBUFFER,i),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT16,1,1),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,i),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");r.bindFramebuffer(r.FRAMEBUFFER,null),this.pickingFrameBuffer=o,this.pickingTexture=n,this.pickingDepthBuffer=i}},{key:"initPrograms",value:function(r,o){var n=this,i=this.webGLContext,s=Tc(i,this.pickingFrameBuffer,n,r?.nodes,o.antialiasNodes),l=s.nodeProgram,d=s.labelProgram,u=s.backdropProgram,c=s.labelBackgroundProgram,h=s.attachmentProgram,f=s.framePass,p=s.shapeSlug,v=s.shapeNameToIndex,g=s.shapeGlobalIds,m=s.variables;this.nodeProgram=l,this.nodeFramePass=f,this.nodeVariableEntries=Object.entries(m),p&&(this.nodeShapeSlug=p);var x=Cc(i,this.pickingFrameBuffer,n,r?.edges,o.antialiasEdges,r?.nodes),b=x.edgeProgram,w=x.createLabelPrograms,y=x.framePass,_=x.variables,E=x.paths;return this.createEdgeLabelPrograms=w,this.edgeProgram=b,this.edgeFramePass=y,this.edgeVariableEntries=Object.entries(_),this.edgePathsByName=new Map(E.map(function(A){return[A.name,A]})),{labelProgram:d,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:u,labelBackgroundProgram:c,attachmentProgram:h,nodeShapeMap:v??null,nodeGlobalShapeIds:g??null}}},{key:"restoreWebGLContext",value:function(){var r,o,n,i,s,l=this.internals;this.initPickingFramebuffer(),(r=l.nodeDataTexture)===null||r===void 0||r.restore(),(o=l.nodeFrameTexture)===null||o===void 0||o.restore(),(n=l.edgeDataTexture)===null||n===void 0||n.restore(),(i=l.edgeFrameTexture)===null||i===void 0||i.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var d=G(this.customLayerPrograms.values()),u;try{for(d.s();!(u=d.n()).done;){var c=u.value;c.program.kill(),c.program=c.factory(this.webGLContext)}}catch(h){d.e(h)}finally{d.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(r,o){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[r])throw new Error('Sigma: a layer named "'.concat(r,'" already exists'));var i=Na(o,{position:"absolute"},{class:"sigma-".concat(r)});return n.style&&Object.assign(i.style,n.style),this.extraElements[r]=i,"beforeLayer"in n&&n.beforeLayer?this.getLayerElement(n.beforeLayer).before(i):"afterLayer"in n&&n.afterLayer?this.getLayerElement(n.afterLayer).after(i):this.container.appendChild(i),i}},{key:"createCanvas",value:function(r){var o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(r,"canvas",o)}},{key:"createWebGLContext",value:function(r){var o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=this.createCanvas(r,o);o.hidden&&n.remove();var i=n.getContext("webgl2",W({preserveDrawingBuffer:!1,antialias:!1,depth:!0},o));if(!i)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i}},{key:"killLayer",value:function(r){if(r==="stage"||r==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(r,'"'));var o=this.extraElements[r];if(!o)throw new Error("Sigma: cannot kill layer ".concat(r,", which does not exist"));return o.remove(),delete this.extraElements[r],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(r,o,n){var i;if(!this.depthLayers.includes(o))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(o,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(i=this.customLayerPrograms.get(r))===null||i===void 0||i.program.kill();var s=n(this.webGLContext);return this.customLayerPrograms.set(r,{depth:o,factory:n,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(r){var o=this.customLayerPrograms.get(r);return o&&(o.program.kill(),this.customLayerPrograms.delete(r),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(r){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=r,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(r){return r===this.internals.graph?this:(this.stateManager.pruneNodes(function(o){return r.hasNode(o)}),this.stateManager.pruneEdges(function(o){return r.hasEdge(o)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=r,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var r=this.customBBox||this.nodeExtent;return{width:r.x[1]-r.x[0]||1,height:r.y[1]-r.y[0]||1}}},{key:"getNodeDisplayData",value:function(r){var o=this.internals.nodeDataCache[r];return o?Object.assign({},o):void 0}},{key:"getEdgeDisplayData",value:function(r){var o=this.internals.edgeDataCache[r];return o?Object.assign({},o):void 0}},{key:"getNodeState",value:function(r){return this.stateManager.getNodeState(r)}},{key:"getEdgeState",value:function(r){return this.stateManager.getEdgeState(r)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(r,o){return this.stateManager.setNodeState(r,o),this}},{key:"setEdgeState",value:function(r,o){return this.stateManager.setEdgeState(r,o),this}},{key:"setGraphState",value:function(r){return this.stateManager.setGraphState(r),this}},{key:"_setPanning",value:function(r){this.stateManager.setGraphState({isPanning:r})}},{key:"_setZooming",value:function(r){this.stateManager.setGraphState({isZooming:r})}},{key:"_hasNodeDrag",value:function(){var r=this.internals.dragManager;return!!(r.pendingNode||r.session)}},{key:"_showGestureHint",value:function(r){var o=this.internals.settings;o.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new $v(this.container),this.gestureHint.show(r,o))}},{key:"setNodesState",value:function(r,o){return this.stateManager.setNodesState(r,o),this}},{key:"setEdgesState",value:function(r,o){return this.stateManager.setEdgesState(r,o),this}},{key:"updateContainerCursor",value:function(){var r=this.stateManager.hovered,o=this.resolvedStageStyle.cursor||"";this.container.style.cursor=r&&Lv(this.internals,r)||o}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=$i(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return W({},this.internals.settings)}},{key:"getSetting",value:function(r){return this.internals.settings[r]}},{key:"getStyles",value:function(){return W({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return W({},this.internals.primitives)}},{key:"setSetting",value:function(r,o){return this.internals.settings[r]=o,Jo(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(r,o){return this.setSetting(r,o(this.internals.settings[r])),this}},{key:"setSettings",value:function(r){return this.internals.settings=W(W({},this.internals.settings),r),Jo(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(r){var o=this.width,n=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=Fr(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!r&&o===this.width&&n===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var i=0,s=[this.mouseLayer].concat(j(Object.values(this.extraElements)));i<s.length;i++){var l=s[i];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var r=this,o;this.stateManager.flushGraphStateFlags();var n=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",i=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(n)this.internals.graph.forEachNode(function(p){r.refreshNodeState(p)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=G(this.stateManager.dirtyNodes),d;try{for(l.s();!(d=l.n()).done;){var u=d.value;this.refreshNodeState(u)&&(s=!0)}}catch(p){l.e(p)}finally{l.f()}}if(i)this.internals.graph.forEachEdge(function(p){r.refreshEdgeState(p)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var c=G(this.stateManager.dirtyEdges),h;try{for(c.s();!(h=c.n()).done;){var f=h.value;this.refreshEdgeState(f)&&(s=!0)}}catch(p){c.e(p)}finally{c.f()}}this.stateManager.graphStateChanged&&(o=this.stylesDeclaration)!==null&&o!==void 0&&o.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(r){var o=this.internals.nodeDataCache[r];if(!o||this.nodeReducer){var n,i,s,l,d=(n=this.internals.nodeDataCache[r])===null||n===void 0?void 0:n.depth,u=(i=this.internals.nodeDataCache[r])===null||i===void 0?void 0:i.zIndex,c=(s=this.internals.nodeDataCache[r])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(r);var h=this.internals.nodeDataCache[r];this.internals.attachmentManager&&h.labelAttachment!==c&&this.internals.attachmentManager.invalidateNode(r);var f;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&h.shape&&h.shape in this.internals.nodeShapeMap?f=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[h.shape]]:f=Wa(h.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[r,h.x,h.y,h.size,f].concat(j(Ko(h)),[h.color])),d&&h.depth!==d&&this.updateNodeDepthRanges(r,d,h.depth);var p=this.nodeProgramIndex[r];return p!==void 0&&(this.addNodeToProgram(r,p),this.nodeProgram.invalidateBuffers()),u!==void 0&&h.zIndex!==u}var v=this.internals.graph.getNodeAttributes(r),g=this.stateManager.getNodeState(r),m=o.size,x=o.shape,b=o.depth,w=o.zIndex,y=o.labelAttachment,_=o.rotationAlignment,E=o.labelRotationAlignment,A=o.color;Ui(this.stylesDeclaration.nodes,v,g,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,v,g);var P=this.nodeGraphCoords[r],L=o.x!==P.x||o.y!==P.y;if(L&&(P.x=o.x,P.y=o.y),this.normalizationFunction.applyTo(o),this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.attachmentManager&&o.labelAttachment!==y&&this.internals.attachmentManager.invalidateNode(r),Jt(this.internals.nodesWithForcedLabels,r,At(o)),Jt(this.internals.nodesWithBackdrop,r,qi(o)),L||o.size!==m||o.shape!==x||o.rotationAlignment!==_||o.labelRotationAlignment!==E||o.color!==A){var F,R;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&o.shape&&o.shape in this.internals.nodeShapeMap?R=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[o.shape]]:R=Wa(o.shape||"circle"),(F=this.internals.nodeDataTexture).updateNode.apply(F,[r,o.x,o.y,o.size,R].concat(j(Ko(o)),[o.color]))}this.itemBuckets.nodes.set(r,o.depth),o.depth!==b&&this.updateNodeDepthRanges(r,b,o.depth);var M=this.nodeProgramIndex[r];return M!==void 0&&(this.addNodeToProgram(r,M),this.nodeProgram.invalidateBuffers()),o.zIndex!==w}},{key:"refreshEdgeState",value:function(r){var o=this.internals.edgeDataCache[r];if(!o||this.edgeReducer){var n=o?.depth,i=o?.zIndex;this.updateEdge(r);var s=this.internals.edgeDataCache[r];n&&s.depth!==n&&this.updateEdgeDepthRanges(r,n,s.depth);var l=this.edgeProgramIndex[r];return l!==void 0&&(this.addEdgeToProgram(r,l),this.edgeProgram.invalidateBuffers()),i!==void 0&&s.zIndex!==i}var d=this.internals.graph.getEdgeAttributes(r),u=this.stateManager.getEdgeState(r),c=o.depth,h=o.zIndex,f=o.size,p=o.path,v=o.selfLoopPath,g=o.parallelPath,m=o.head,x=o.tail;Wi(this.stylesDeclaration.edges,d,u,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,d),this.applyEdgeSpread(r,o,u),Jt(this.internals.edgesWithForcedLabels,r,At(o)),this.itemBuckets.edges.set(r,o.depth),o.depth!==c&&this.updateEdgeDepthRanges(r,c,o.depth);var b=this.edgeProgramIndex[r];if(b!==void 0){var w=o.size!==f||o.path!==p||o.selfLoopPath!==v||o.parallelPath!==g||o.head!==m||o.tail!==x;if(w)this.addEdgeToProgram(r,b),this.edgeProgram.invalidateBuffers();else{var y=this.internals.graph.source(r),_=this.internals.graph.target(r),E=this.internals.nodeDataCache[y],A=this.internals.nodeDataCache[_],P=this.edgeTextureIndexCache[r];this.edgeProgram.process(ia(this.pickingState,"edge",r),b,E,A,o,P),this.edgeProgram.invalidateBuffers()}}return o.zIndex!==h}},{key:"refresh",value:function(r){var o=this,n=r?.skipIndexation!==void 0?r?.skipIndexation:!1,i=r?.schedule!==void 0?r.schedule:!1,s=!r||!r.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(E){return o.addNode(E)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(E){return o.addEdge(E)}),this.pendingProcess="full";else{for(var l,d,u=((l=r.partialGraph)===null||l===void 0?void 0:l.nodes)||[],c=0,h=u?.length||0;c<h;c++){var f,p,v=""+u[c],g=(f=this.internals.nodeDataCache[v])===null||f===void 0?void 0:f.labelAttachment;if(this.updateNode(v),this.internals.attachmentManager&&((p=this.internals.nodeDataCache[v])!==null&&p!==void 0&&p.labelAttachment||g)&&this.internals.attachmentManager.invalidateNode(v),n){var m=this.nodeProgramIndex[v];if(m===void 0)throw new Error('Sigma: node "'.concat(v,`" can't be repaint`));this.addNodeToProgram(v,m)}}n&&u.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var x=(r==null||(d=r.partialGraph)===null||d===void 0?void 0:d.edges)||[],b=0,w=x.length;b<w;b++){var y=""+x[b];if(this.updateEdge(y),n){var _=this.edgeProgramIndex[y];if(_===void 0)throw new Error('Sigma: edge "'.concat(y,`" can't be repaint`));this.addEdgeToProgram(y,_)}}n&&x.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!n&&this.pendingProcess!=="full"&&(this.pendingProcess=x.length>0?"full":"nodes")}return i?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var r=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){r.render()})),this}},{key:"scheduleRefresh",value:function(r){return this.refresh(W(W({},r),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(r,o){var n=this.camera.getState(),i=n.ratio,s=n.angle,l=n.x,d=n.y,u=this.internals.settings,c=u.minCameraRatio,h=u.maxCameraRatio;typeof h=="number"&&(o=Math.min(o,h)),typeof c=="number"&&(o=Math.max(o,c));var f=o/i,p={x:this.width/2,y:this.height/2},v=this.viewportToFramedGraph(r),g=this.viewportToFramedGraph(p);return{angle:s,x:(v.x-g.x)*(1-f)+l,y:(v.y-g.y)*(1-f)+d,ratio:o}}},{key:"viewRectangle",value:function(){var r=this.viewportToFramedGraph({x:0,y:0}),o=this.viewportToFramedGraph({x:this.width,y:0}),n=this.viewportToFramedGraph({x:0,y:this.height});return{x1:r.x,y1:r.y,x2:o.x,y2:o.y,height:o.y-n.y}}},{key:"framedGraphToViewport",value:function(r){var o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=!!o.cameraState||!!o.viewportDimensions||!!o.graphDimensions||!!o.padding,i=o.matrix||(n?yt(o.cameraState||this.camera.getState(),o.viewportDimensions||this.getDimensions(),o.graphDimensions||this.getGraphDimensions(),o.padding||this.getStagePadding()):this.matrix),s=Kt(i,r);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(r){var o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=!!o.cameraState||!!o.viewportDimensions||!!o.graphDimensions||!!o.padding,i=o.matrix||(n?yt(o.cameraState||this.camera.getState(),o.viewportDimensions||this.getDimensions(),o.graphDimensions||this.getGraphDimensions(),o.padding||this.getStagePadding(),!0):this.invMatrix),s=Kt(i,{x:r.x/this.width*2-1,y:1-r.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(r){var o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(r,o))}},{key:"graphToViewport",value:function(r){var o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(r),o)}},{key:"graphToFramedGraph",value:function(r){return this.normalizationFunction(r)}},{key:"framedGraphToGraph",value:function(r){return this.normalizationFunction.inverse(r)}},{key:"getGraphToViewportRatio",value:function(){var r={x:0,y:0},o={x:1,y:1},n=Math.sqrt(Math.pow(r.x-o.x,2)+Math.pow(r.y-o.y,2)),i=this.graphToViewport(r),s=this.graphToViewport(o),l=Math.sqrt(Math.pow(i.x-s.x,2)+Math.pow(i.y-s.y,2));return l/n}},{key:"computeNodeExtent",value:function(){var r=this.nodeGraphCoords,o=Object.keys(r);if(!o.length)return{x:[0,1],y:[0,1]};for(var n=1/0,i=-1/0,s=1/0,l=-1/0,d=0,u=o.length;d<u;d++){var c=r[o[d]],h=c.x,f=c.y;h<n&&(n=h),h>i&&(i=h),f<s&&(s=f),f>l&&(l=f)}return{x:[n,i],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(r){return this.customBBox=r,this.scheduleRender(),this}},{key:"kill",value:function(){var r,o,n,i,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(r=this.internals.edgeLabelProgram)===null||r===void 0||r.kill(),(o=this.internals.edgeLabelBackgroundProgram)===null||o===void 0||o.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(n=this.internals.attachmentProgram)===null||n===void 0||n.kill(),(i=this.internals.attachmentManager)===null||i===void 0||i.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var d=G(this.customLayerPrograms.values()),u;try{for(d.s();!(u=d.n()).done;){var c=u.value.program;c.kill()}}catch(p){d.e(p)}finally{d.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var h;(h=this.webGLContext.getExtension("WEBGL_lose_context"))===null||h===void 0||h.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var f in this.extraElements)this.extraElements[f].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return r/this.internals.settings.zoomToSizeRatioFunction(o)*(this.getSetting("itemSizesReference")==="positions"?o*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(Xo),tf=Zv;var iT=ut(Yt());function af(e,t){return typeof e=="number"?e:(ee(e)==="object"&&e!==null&&"attribute"in e,t)}function rf(e){var t=e??{},a=t.cornerRadius,r=t.rotation,o=af(a,0),n=af(r,0),i=`
`.concat(cn,`
float sdf_square(vec2 uv, float size, float cornerRadius, float rotation) {
  // Apply rotation if needed
  vec2 p = uv;
  if (rotation != 0.0) {
    p = rotate2D(rotation) * p;
  }

  // Distance to box with given corner radius
  // Based on Inigo Quilez's box SDF: https://iquilezles.org/articles/distfunctions2d/
  vec2 d = abs(p) - vec2(size - cornerRadius);
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - cornerRadius;
}
`);return{name:"square",glsl:i,uniforms:[{name:"u_cornerRadius",type:"float",value:o},{name:"u_rotation",type:"float",value:n}],inradiusFactor:Math.SQRT1_2}}function of(e){var t=e??{},a=t.segments,r=a===void 0?16:a,o=t.orientation,n=o===void 0?"automatic":o,i=t.rotateWithCamera,s=i===void 0?!1:i,l=t.curveOffset,d=l===void 0?.5:l,u=t.curvePosition,c=u===void 0?.5:u,h,f=0;typeof n=="number"?(h=3,f=n):n==="horizontal"?h=1:n==="vertical"?h=2:h=0;var p=`
// S-curve path constants (baked from options)
const int CURVEDS_ORIENTATION = `.concat(h,`;
const float CURVEDS_FIXED_ANGLE = `).concat(re(f),`;
const bool CURVEDS_ROTATE_WITH_CAMERA = `).concat(s?"true":"false",`;
const float CURVEDS_OFFSET = `).concat(re(d),`;
const float CURVEDS_POSITION = `).concat(re(c),`;

// ============================================================================
// HELPER: Rotate a 2D vector by angle (counter-clockwise)
// ============================================================================
vec2 curvedS_rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}

// ============================================================================
// HELPER: Get control point direction based on orientation
// ============================================================================
vec2 getCurvedSControlDirection(vec2 source, vec2 target) {
  vec2 delta = target - source;

  if (CURVEDS_ORIENTATION == 1) {
    // Horizontal: control points extend horizontally
    return vec2(sign(delta.x), 0.0);
  } else if (CURVEDS_ORIENTATION == 2) {
    // Vertical: control points extend vertically
    return vec2(0.0, sign(delta.y));
  } else if (CURVEDS_ORIENTATION == 3) {
    // Fixed angle
    return vec2(cos(CURVEDS_FIXED_ANGLE), sin(CURVEDS_FIXED_ANGLE));
  } else {
    // Automatic: choose based on which delta is larger
    if (abs(delta.x) >= abs(delta.y)) {
      return vec2(sign(delta.x), 0.0);
    } else {
      return vec2(0.0, sign(delta.y));
    }
  }
}

// ============================================================================
// HELPER: Get cubic B\xE9zier control points
// ============================================================================
void getCurvedSControlPoints(vec2 source, vec2 target, out vec2 c1, out vec2 c2) {
  vec2 dir = getCurvedSControlDirection(source, target);
  float dist = length(target - source);

  // Control point distances based on curveOffset
  float offset1 = dist * CURVEDS_OFFSET * CURVEDS_POSITION * 2.0;
  float offset2 = dist * CURVEDS_OFFSET * (1.0 - CURVEDS_POSITION) * 2.0;

  c1 = source + dir * offset1;
  c2 = target - dir * offset2;
}

// ============================================================================
// HELPER: Evaluate cubic B\xE9zier: B(t) = (1-t)\xB3P\u2080 + 3(1-t)\xB2tP\u2081 + 3(1-t)t\xB2P\u2082 + t\xB3P\u2083
// ============================================================================
vec2 curvedS_cubicBezier(float t, vec2 p0, vec2 p1, vec2 p2, vec2 p3) {
  float t2 = t * t;
  float t3 = t2 * t;
  float mt = 1.0 - t;
  float mt2 = mt * mt;
  float mt3 = mt2 * mt;

  return mt3 * p0 + 3.0 * mt2 * t * p1 + 3.0 * mt * t2 * p2 + t3 * p3;
}

// ============================================================================
// HELPER: Evaluate cubic B\xE9zier derivative: B'(t)
// ============================================================================
vec2 curvedS_cubicBezierDerivative(float t, vec2 p0, vec2 p1, vec2 p2, vec2 p3) {
  float t2 = t * t;
  float mt = 1.0 - t;
  float mt2 = mt * mt;

  // B'(t) = 3(1-t)\xB2(P\u2081-P\u2080) + 6(1-t)t(P\u2082-P\u2081) + 3t\xB2(P\u2083-P\u2082)
  return 3.0 * mt2 * (p1 - p0) + 6.0 * mt * t * (p2 - p1) + 3.0 * t2 * (p3 - p2);
}

// ============================================================================
// POSITION - Core function for vertex placement
// ============================================================================
vec2 path_curvedS_position(float t, vec2 source, vec2 target) {
  // Apply camera rotation if not rotating with camera
  vec2 src = source;
  vec2 tgt = target;
  if (!CURVEDS_ROTATE_WITH_CAMERA) {
    src = curvedS_rotate(source, -u_cameraAngle);
    tgt = curvedS_rotate(target, -u_cameraAngle);
  }

  vec2 delta = tgt - src;

  // Handle degenerate case (very close nodes) -> straight line
  if (length(delta) < 0.0001) {
    vec2 result = mix(src, tgt, t);
    if (!CURVEDS_ROTATE_WITH_CAMERA) {
      result = curvedS_rotate(result, u_cameraAngle);
    }
    return result;
  }

  // Get control points
  vec2 c1, c2;
  getCurvedSControlPoints(src, tgt, c1, c2);

  // Evaluate B\xE9zier
  vec2 result = curvedS_cubicBezier(t, src, c1, c2, tgt);

  // Rotate back to world space if needed
  if (!CURVEDS_ROTATE_WITH_CAMERA) {
    result = curvedS_rotate(result, u_cameraAngle);
  }

  return result;
}
`);return{name:"curvedS",segments:r,minBodyLengthRatio:0,glsl:p,uniforms:[],attributes:[]}}var uT=ut(Yo());var hT=ut(Yt());function nf(e,t){return{type:"number",default:e,variable:t?.variable}}function sf(e,t){return{type:"color",default:e,variable:t?.variable}}function lf(e,t){return{type:"boolean",default:e,variable:t?.variable}}function df(e,t){return{type:{enum:e},default:t,variable:!1}}function uf(e,t){return{type:"array",items:e,minItems:t?.minItems}}function vs(e,t){(t==null||t>e.length)&&(t=e.length);for(var a=0,r=Array(t);a<t;a++)r[a]=e[a];return r}function Qv(e){if(Array.isArray(e))return vs(e)}function Jv(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function e0(e,t){if(e){if(typeof e=="string")return vs(e,t);var a={}.toString.call(e).slice(8,-1);return a==="Object"&&e.constructor&&(a=e.constructor.name),a==="Map"||a==="Set"?Array.from(e):a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?vs(e,t):void 0}}function t0(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ya(e){return Qv(e)||Jv(e)||e0(e)||t0()}function Sn(e){"@babel/helpers - typeof";return Sn=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Sn(e)}function xs(e){return Sn(e)==="object"&&e!==null&&"attribute"in e}function cf(e){return typeof e=="string"}function _n(e){return Sn(e)==="object"&&e!==null&&"attribute"in e}function a0(e){var t=e.filter(function(g){return g.fill}).length,a=re(t||1),r=e.flatMap(function(g,m){if(g.fill)return[];var x=g.size,b=g.mode,w=b==="pixels",y;return _n(x)?y="v_borderSize_".concat(m+1):y=re(typeof x=="number"?x:0),w?["  float borderSize_".concat(m+1," = ").concat(y," * context.pixelToUV;")]:["  float borderSize_".concat(m+1," = context.shapeHalfSize * ").concat(y,";")]}).join(`
`),o=e.flatMap(function(g,m){return g.fill?[]:["borderSize_".concat(m+1)]}).join(" + "),n=o||"0.0",i=e.flatMap(function(g,m){return g.fill?["  float borderSize_".concat(m+1," = fillBorderSize;")]:[]}).join(`
`),s=e.map(function(g,m){return"  float boundary_".concat(m+1," = boundary_").concat(m," - borderSize_").concat(m+1,";")}).join(`
`),l=e.map(function(g,m){var x=g.color;return xs(x)?"  vec4 borderColor_".concat(m+1," = v_borderColor_").concat(m+1,";"):"  vec4 borderColor_".concat(m+1," = u_borderColor_").concat(m+1,";")}).join(`
`),d=e.map(function(g,m){return"  borderColor_".concat(m+1,`.a *= bias;
  if (borderSize_`).concat(m+1," <= 2.0 * context.aaWidth) { borderColor_").concat(m+1," = ").concat(m===0?"borderColor_1":"borderColor_".concat(m),"; }")}).join(`
`),u=e.map(function(g,m){return m===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(m,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(m+1,", borderColor_").concat(m,", (context.sdf - boundary_").concat(m,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(m+1,`) {
    color = borderColor_`).concat(m+1,`;
  } else `)}).join(""),c=[].concat(Ya(e.flatMap(function(g,m){var x=g.color;return xs(x)?["vec4 v_borderColor_".concat(m+1)]:[]})),Ya(e.flatMap(function(g,m){var x=g.size;return _n(x)?["float v_borderSize_".concat(m+1)]:[]}))),h=e.flatMap(function(g,m){var x=g.color;return cf(x)?["vec4 u_borderColor_".concat(m+1)]:[]}),f=[].concat(Ya(c),Ya(h)).join(", "),p=_n(e[0].size),v=`
vec4 layer_border(`.concat(f,`) {
  const float bias = 255.0 / 254.0;

  // Calculate border sizes (using context.shapeSize and context.pixelSize)
`).concat(r,`
`).concat(p?`
  // Early return if first border size is effectively zero (layer disabled)
  if (borderSize_1 <= context.aaWidth) {
    return vec4(0.0);
  }
`:"",`
  // Calculate fill border size (distribute remaining space)
  // Use inradiusFactor to get actual shape depth from the bounding size
  // For circle/square (inradiusFactor=1.0), this equals shapeSize
  // For triangle (inradiusFactor=0.5), this is half of shapeSize
  float shapeDepth = context.shapeSize * context.inradiusFactor;
  float fillBorderSize = (shapeDepth - (`).concat(n,")) / ").concat(a,`;
`).concat(i,`

  // Calculate cumulative boundaries (from outside to inside in SDF space)
  float boundary_0 = 0.0;  // Shape edge at context.sdf=0
`).concat(s,`

  // Set up colors
`).concat(l,`
`).concat(d,`

  // Select color based on SDF position with antialiasing
  // Note: outer edge AA (context.sdf > 0 transition) is handled by the composed generator's smoothstep
  vec4 color = vec4(0.0);
  `).concat(u,"{ color = borderColor_").concat(e.length,`; }

  return color;
}
`);return v}function ff(e){var t,a=(t=e?.borders)!==null&&t!==void 0?t:[];if(a.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var r=WebGL2RenderingContext,o=r.UNSIGNED_BYTE,n=r.FLOAT,i=a.flatMap(function(l,d){var u=l.color;return cf(u)?[{name:"u_borderColor_".concat(d+1),type:"vec4",value:kr(u)}]:[]}),s=[].concat(Ya(a.flatMap(function(l,d){var u=l.color;return xs(u)?[{name:"borderColor_".concat(d+1),size:4,type:o,normalized:!0,source:u.attribute,defaultValue:u.default}]:[]})),Ya(a.flatMap(function(l,d){var u=l.size;return _n(u)?[{name:"borderSize_".concat(d+1),size:1,type:n,source:u.attribute,defaultValue:u.default}]:[]})));return{name:"border",uniforms:i,attributes:s,glsl:a0(a)}}var xT={borders:uf({size:nf(.1,{variable:!0}),color:sf("#000000",{variable:!0}),mode:df(["relative","pixels"],"relative"),fill:lf(!1)})};function r0(e,t){if(typeof e!="object"||!e)return e;var a=e[Symbol.toPrimitive];if(a!==void 0){var r=a.call(e,t||"default");if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function o0(e){var t=r0(e,"string");return typeof t=="symbol"?t:t+""}function n0(e,t,a){return(t=o0(t))in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function hf(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),a.push.apply(a,r)}return a}function pf(e){for(var t=1;t<arguments.length;t++){var a=arguments[t]!=null?arguments[t]:{};t%2?hf(Object(a),!0).forEach(function(r){n0(e,r,a[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):hf(Object(a)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(a,r))})}return e}function bs(e,t){if(!t.length)throw new Error("getCameraStateToFitViewportToNodes: There should be at least one node.");var a=1/0,r=-1/0,o=1/0,n=-1/0,i=1/0,s=-1/0,l=1/0,d=-1/0,u=e.getGraph();t.forEach(function(L){var F=e.getNodeDisplayData(L);if(!F)throw new Error("getCameraStateToFitViewportToNodes: Node ".concat(L," not found in sigma's graph."));var R=u.getNodeAttributes(L),M=R.x,D=R.y,z=F.x,O=F.y;a=Math.min(a,M),r=Math.max(r,M),o=Math.min(o,D),n=Math.max(n,D),i=Math.min(i,z),s=Math.max(s,z),l=Math.min(l,O),d=Math.max(d,O)});var c=e.getCustomBBox()||e.getBBox(),h=c.x,f=c.y,p=h[1]-h[0]||1,v=f[1]-f[0]||1,g=(i+s)/2,m=(l+d)/2,x=r-a||p,b=n-o||v,w=e.getDimensions(),y=w.width,_=w.height,E=Oo({width:y,height:_},{width:p,height:v}),A=(b/x<_/y?x:b)/Math.max(p,v)*E,P=e.getCamera();return pf(pf({},P.getState()),{},{angle:0,x:g,y:m,ratio:A})}function ys(e,t){(t==null||t>e.length)&&(t=e.length);for(var a=0,r=Array(t);a<t;a++)r[a]=e[a];return r}function i0(e){if(Array.isArray(e))return ys(e)}function s0(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Ss(e,t){if(e){if(typeof e=="string")return ys(e,t);var a={}.toString.call(e).slice(8,-1);return a==="Object"&&e.constructor&&(a=e.constructor.name),a==="Map"||a==="Set"?Array.from(e):a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?ys(e,t):void 0}}function l0(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Cn(e){return i0(e)||s0(e)||Ss(e)||l0()}function yf(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function d0(e,t){if(typeof e!="object"||!e)return e;var a=e[Symbol.toPrimitive];if(a!==void 0){var r=a.call(e,t||"default");if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function wf(e){var t=d0(e,"string");return typeof t=="symbol"?t:t+""}function mf(e,t){for(var a=0;a<t.length;a++){var r=t[a];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,wf(r.key),r)}}function _f(e,t,a){return t&&mf(e.prototype,t),a&&mf(e,a),Object.defineProperty(e,"prototype",{writable:!1}),e}function Ka(e){return Ka=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},Ka(e)}function Sf(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Sf=function(){return!!e})()}function u0(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function c0(e,t){if(t&&(typeof t=="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return u0(e)}function Tf(e,t,a){return t=Ka(t),c0(e,Sf()?Reflect.construct(t,a||[],Ka(e).constructor):t.apply(e,a))}function ws(e,t){return ws=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(a,r){return a.__proto__=r,a},ws(e,t)}function Cf(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&ws(e,t)}function f0(){var e=`#version 300 es
in vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
  `;return e}var En=[-1,1,1,1,-1,-1,1,-1],h0=new Float32Array(En),p0=(function(e){function t(a,r,o){var n;yf(this,t),n=Tf(this,t,[a,r,o]),n.verticesCount=En.length/2;var i=n.normalProgram.buffer;return a.bindBuffer(a.ARRAY_BUFFER,i),a.bufferData(a.ARRAY_BUFFER,h0,a.STATIC_DRAW),a.bindBuffer(a.ARRAY_BUFFER,null),n}return Cf(t,e),_f(t,[{key:"getDefinition",value:function(){var r=this.getCustomLayerDefinition(),o=r.FRAGMENT_SHADER_SOURCE,n=r.CAMERA_UNIFORMS,i=r.DATA_UNIFORMS;return{UNIFORMS:[].concat(Cn(n),Cn(i)),FRAGMENT_SHADER_SOURCE:o,VERTEX_SHADER_SOURCE:f0(),VERTICES:4,METHOD:WebGL2RenderingContext.TRIANGLE_STRIP,ATTRIBUTES:[{name:"a_position",size:2,type:WebGL2RenderingContext.FLOAT}]}}},{key:"hasNothingToRender",value:function(){return!1}},{key:"setUniforms",value:function(r,o){this.setCameraUniforms(r,o)}},{key:"cacheData",value:function(){var r=this.normalProgram.gl;r.useProgram(this.normalProgram.program),this.cacheDataUniforms(this.normalProgram)}},{key:"render",value:function(r){this.bindProgram(this.normalProgram),this.renderProgram(r,this.normalProgram),this.unbindProgram(this.normalProgram)}},{key:"drawWebGL",value:function(r,o){var n=o.gl;n.drawArrays(r,0,En.length/2)}},{key:"bindProgram",value:function(r){var o=this,n=r.gl,i=r.buffer;n.bindBuffer(n.ARRAY_BUFFER,i);var s=0;this.ATTRIBUTES.forEach(function(l){return s+=o.bindAttribute(l,r,s)})}}])})(st),m0=0;function Ef(e,t,a){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:"webgl-layer-".concat(m0++);return t.addCustomLayerProgram(r,e,function(o){return new a(o,null,t)}),function(){return t.removeCustomLayerProgram(r)}}function g0(e,t){var a=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!a){if(Array.isArray(e)||(a=Ss(e))||t&&e&&typeof e.length=="number"){a&&(e=a);var r=0,o=function(){};return{s:o,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(l){throw l},f:o}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var n,i=!0,s=!1;return{s:function(){a=a.call(e)},n:function(){var l=a.next();return i=l.done,l},e:function(l){s=!0,n=l},f:function(){try{i||a.return==null||a.return()}finally{if(s)throw n}}}}function v0(e,t){for(;!{}.hasOwnProperty.call(e,t)&&(e=Ka(e))!==null;);return e}function _s(){return _s=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(e,t,a){var r=v0(e,t);if(r){var o=Object.getOwnPropertyDescriptor(r,t);return o.get?o.get.call(arguments.length<3?e:a):o.value}},_s.apply(null,arguments)}function gf(e,t,a,r){var o=_s(Ka(1&r?e.prototype:e),t,a);return 2&r&&typeof o=="function"?function(n){return o.apply(a,n)}:o}function Tn(e,t,a){return(t=wf(t))in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function x0(){var e=`#version 300 es
precision highp float;

in vec2 v_offset;
in float v_weight;

out vec4 fragColor;

void main() {
  float dist = length(v_offset);
  if (dist > 1.0) discard;
  float score = smoothstep(1.0, 0.0, dist) * v_weight;
  fragColor = vec4(score, 0.0, 0.0, 0.0);
}
  `;return e}function b0(){var e=`#version 300 es
in vec2 a_position;

uniform sampler2D u_nodesTexture;
uniform int u_nodesTextureWidth;
uniform mat3 u_matrix;
uniform float u_radius;
uniform float u_correctionRatio;
uniform float u_zoomModifier;

out vec2 v_offset;
out float v_weight;

void main() {
  vec3 nodeData = texelFetch(u_nodesTexture, ivec2(gl_InstanceID % u_nodesTextureWidth, gl_InstanceID / u_nodesTextureWidth), 0).xyz;
  vec2 nodePos = nodeData.xy;
  v_weight = nodeData.z;

  float factor = 0.5 / u_correctionRatio;
  float radius = u_radius * u_zoomModifier;
  float correctedRadius = radius / factor;

  vec2 worldPos = nodePos + a_position * correctedRadius;
  vec3 clip = u_matrix * vec3(worldPos, 1.0);

  gl_Position = vec4(clip.xy, 0.0, 1.0);
  v_offset = a_position;
}
  `;return e}var y0=new Float32Array(En);function w0(e,t,a){var r=t.radius,o=t.zoomToRadiusRatioFunction,n=t.getWeight;return(function(i){function s(l,d,u){var c;if(yf(this,s),c=Tf(this,s,[l,d,u]),Tn(c,"nodeCount",0),Tn(c,"densityWidth",0),Tn(c,"densityHeight",0),!l.getExtension("EXT_color_buffer_float"))throw new Error("createDensitySplatProgram: EXT_color_buffer_float extension is required");l.activeTexture(l.TEXTURE0),c.nodesTextureWidth=Math.min(e.length||1,l.getParameter(l.MAX_TEXTURE_SIZE)),c.nodesDataArray=new Float32Array(e.length*3),c.nodesTexture=l.createTexture(),l.bindTexture(l.TEXTURE_2D,c.nodesTexture),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.NEAREST),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.NEAREST);var h=Ba(l,b0()),f=Ga(l,x0());return c.splatProgram=Ua(l,[h,f]),l.deleteShader(h),l.deleteShader(f),c.splatPositionLocation=l.getAttribLocation(c.splatProgram,"a_position"),c.splatUniforms={u_nodesTexture:l.getUniformLocation(c.splatProgram,"u_nodesTexture"),u_nodesTextureWidth:l.getUniformLocation(c.splatProgram,"u_nodesTextureWidth"),u_matrix:l.getUniformLocation(c.splatProgram,"u_matrix"),u_radius:l.getUniformLocation(c.splatProgram,"u_radius"),u_correctionRatio:l.getUniformLocation(c.splatProgram,"u_correctionRatio"),u_zoomModifier:l.getUniformLocation(c.splatProgram,"u_zoomModifier")},c.splatBuffer=l.createBuffer(),l.bindBuffer(l.ARRAY_BUFFER,c.splatBuffer),l.bufferData(l.ARRAY_BUFFER,y0,l.STATIC_DRAW),l.useProgram(c.splatProgram),l.uniform1i(c.splatUniforms.u_nodesTexture,0),c.densityFBO=l.createFramebuffer(),c.densityTexture=l.createTexture(),l.bindTexture(l.TEXTURE_2D,c.densityTexture),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.NEAREST),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.NEAREST),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),c}return Cf(s,i),_f(s,[{key:"updateNodesData",value:function(){var d=0,u=g0(e),c;try{for(u.s();!(c=u.n()).done;){var h=c.value,f=this.renderer.getNodeDisplayData(h);f&&(this.nodesDataArray[d*3]=f.x,this.nodesDataArray[d*3+1]=f.y,this.nodesDataArray[d*3+2]=n?n(h):1,d++)}}catch(p){u.e(p)}finally{u.f()}this.nodeCount=d}},{key:"ensureDensityTextureSize",value:function(d,u){if(!(this.densityWidth===d&&this.densityHeight===u)){var c=this.normalProgram.gl;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,this.densityTexture),c.texImage2D(c.TEXTURE_2D,0,c.R32F,d,u,0,c.RED,c.FLOAT,null),c.bindFramebuffer(c.FRAMEBUFFER,this.densityFBO),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,this.densityTexture,0);var h=c.checkFramebufferStatus(c.FRAMEBUFFER);if(h!==c.FRAMEBUFFER_COMPLETE)throw new Error("Density framebuffer incomplete (status 0x".concat(h.toString(16),")"));this.densityWidth=d,this.densityHeight=u}}},{key:"getCustomLayerDefinition",value:function(){return a.definition}},{key:"setCameraUniforms",value:function(d,u){a.setCameraUniforms&&a.setCameraUniforms(d,u)}},{key:"cacheDataUniforms",value:function(d){a.cacheUniforms(d)}},{key:"preRender",value:function(d){if(this.nodeCount!==0){var u=this.normalProgram.gl,c=u.canvas;this.ensureDensityTextureSize(c.width,c.height),u.bindFramebuffer(u.FRAMEBUFFER,this.densityFBO),u.viewport(0,0,this.densityWidth,this.densityHeight),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND),u.blendFunc(u.ONE,u.ONE),u.useProgram(this.splatProgram),u.uniformMatrix3fv(this.splatUniforms.u_matrix,!1,d.matrix),u.uniform1f(this.splatUniforms.u_correctionRatio,d.correctionRatio),u.uniform1f(this.splatUniforms.u_zoomModifier,1/o(d.zoomRatio)),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,this.nodesTexture),u.bindBuffer(u.ARRAY_BUFFER,this.splatBuffer),u.enableVertexAttribArray(this.splatPositionLocation),u.vertexAttribPointer(this.splatPositionLocation,2,u.FLOAT,!1,0,0),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,this.nodeCount),u.disableVertexAttribArray(this.splatPositionLocation)}}},{key:"render",value:function(d){var u=this.normalProgram.gl;u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,this.densityTexture),this.bindProgram(this.normalProgram),this.renderProgram(d,this.normalProgram),this.unbindProgram(this.normalProgram)}},{key:"cacheData",value:function(){gf(s,"cacheData",this,3)([]);var d=this.normalProgram.gl;d.useProgram(this.splatProgram),d.uniform1f(this.splatUniforms.u_radius,r),d.uniform1i(this.splatUniforms.u_nodesTextureWidth,this.nodesTextureWidth),this.updateNodesData();var u=this.nodesTextureWidth,c=Math.ceil(this.nodeCount/u)||1,h=this.nodesDataArray.subarray(0,this.nodeCount*3);d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,this.nodesTexture);var f=u*c*3;if(this.nodeCount*3<f){var p=new Float32Array(f);p.set(h),d.texImage2D(d.TEXTURE_2D,0,d.RGB32F,u,c,0,d.RGB,d.FLOAT,p)}else d.texImage2D(d.TEXTURE_2D,0,d.RGB32F,u,c,0,d.RGB,d.FLOAT,h);d.bindTexture(d.TEXTURE_2D,null)}},{key:"kill",value:function(){var d=this.normalProgram.gl;d.deleteProgram(this.splatProgram),d.deleteBuffer(this.splatBuffer),d.deleteTexture(this.densityTexture),d.deleteFramebuffer(this.densityFBO),d.deleteTexture(this.nodesTexture),gf(s,"kill",this,3)([])}}])})(p0)}function _0(e){if(Array.isArray(e))return e}function S0(e,t){var a=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(a!=null){var r,o,n,i,s=[],l=!0,d=!1;try{if(n=(a=a.call(e)).next,t===0){if(Object(a)!==a)return;l=!1}else for(;!(l=(r=n.call(a)).done)&&(s.push(r.value),s.length!==t);l=!0);}catch(u){d=!0,o=u}finally{try{if(!l&&a.return!=null&&(i=a.return(),Object(i)!==i))return}finally{if(d)throw o}}return s}}function T0(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function vf(e,t){return _0(e)||S0(e,t)||Ss(e,t)||T0()}function xf(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),a.push.apply(a,r)}return a}function bf(e){for(var t=1;t<arguments.length;t++){var a=arguments[t]!=null?arguments[t]:{};t%2?xf(Object(a),!0).forEach(function(r){Tn(e,r,a[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):xf(Object(a)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(a,r))})}return e}function C0(e){var t=e.feather,a=e.border,r=e.levels,o=r.map(function(d){return d.threshold}).sort(function(d,u){return u-d}),n=o.slice(0).reverse(),i=n.map(function(d,u,c){return u<c.length-1?(d+c[u+1])/2:d+1}),s=i.slice().reverse(),l=`#version 300 es
#define LEVELS_COUNT `.concat(n.length,`
#define PI 3.141592653589793238

precision highp float;

const vec4 u_levelColor_0 = vec4(0.0, 0.0, 0.0, 0.0);
const vec4 u_levelColor_`).concat(o.length+1,` = vec4(0.0, 0.0, 0.0, 0.0);
const float incLevels[LEVELS_COUNT] = float[](`).concat(n.map(function(d){return re(d)}).join(","),`);
const float incLimits[LEVELS_COUNT] = float[](`).concat(i.map(function(d){return re(d)}).join(","),`);

// Density texture from splat pass:
uniform sampler2D u_densityTexture;

// Levels uniforms:
`).concat(o.map(function(d,u){return"uniform vec4 u_levelColor_".concat(u+1,";")}).join(`
`),`

// Border color:
`).concat(a?"uniform vec4 u_borderColor;":"",`

// Output
out vec4 fragColor;

// Library:
float linearstep(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

float hypot(vec2 v) {
  float x = abs(v.x);
  float y = abs(v.y);
  float t = min(x, y);
  x = max(x, y);
  t = t / x;
  return x * sqrt(1.0 + t * t);
}

// Fixed width contour lines via screen-space derivatives.
// See: https://observablehq.com/@rreusser/locally-scaled-domain-coloring-part-1-contour-plots
float contour(float score, float thickness, float feather) {
  float level = incLevels[0];
  for (int i = 0; i < LEVELS_COUNT - 1; i++) {
    if (score >= incLimits[i]) {
      level = incLevels[i + 1];
    } else {
      break;
    }
  }
  float gradient = (atan(score)) * 2.0 / PI;
  float normalizedGradient = (atan(score) - atan(level)) * 2.0 / PI;

  float screenSpaceGradient = hypot(vec2(dFdx(gradient), dFdy(gradient)));
  return linearstep(
    0.5 * (thickness + feather),
    0.5 * (thickness - feather),
    (0.5 - abs(fract(normalizedGradient) - 0.5)) / screenSpaceGradient
  );
}

void main() {
  float score = texelFetch(u_densityTexture, ivec2(gl_FragCoord.xy), 0).r;

  // Level colors are 1-indexed (u_levelColor_1 .. u_levelColor_N), with sentinel
  // transparent constants at indices 0 and N+1 for boundary transitions.
  // levelsDesc is sorted descending, so u_levelColor_1 = highest threshold's color.
  // nextColor picks the adjacent level color for feathered blending at boundaries:
  //   above the midpoint limit \u2192 blend toward higher level (i), below \u2192 toward lower level (i+2).
  vec4 levelColor = u_levelColor_`).concat(o.length+1,`;
  vec4 nextColor = u_levelColor_`).concat(o.length+1,`;
  `).concat(o.map(function(d,u){return"if (score > ".concat(re(d),`) {
    levelColor = u_levelColor_`).concat(u+1,`;
    `).concat(a?"":"nextColor = score > ".concat(re(s[u])," ? u_levelColor_").concat(u," : u_levelColor_").concat(u+2,";"),`
  }`)}).join(" else "),`

  // When thickness=0 (no border), the inverted linearstep in contour() produces a soft 50% blend
  // at level boundaries, creating a feathered transition between adjacent level colors.
  float t = contour(score, `).concat(re(a?a.thickness:0),", ").concat(re(t),`);

  // Premultiply before mixing to avoid dark fringe when blending toward transparent
  vec4 baseColor = vec4(levelColor.rgb * levelColor.a, levelColor.a);
  vec4 blendColor = `).concat(a?"u_borderColor":"nextColor",`;
  blendColor = vec4(blendColor.rgb * blendColor.a, blendColor.a);
  fragColor = mix(baseColor, blendColor, t);
}
`);return l}var E0={radius:100,feather:1.5,zoomToRadiusRatioFunction:function(t){return Math.sqrt(t)},levels:[{color:"#cccccc",threshold:.5}]};function Af(e,t){var a=bf(bf({},E0),t||{}),r=a.levels,o=a.radius,n=a.zoomToRadiusRatioFunction,i=a.border,s=a.feather,l=a.getWeight;return w0(e,{radius:o,zoomToRadiusRatioFunction:n,getWeight:l},{definition:{FRAGMENT_SHADER_SOURCE:C0({levels:r,border:i,feather:s}),DATA_UNIFORMS:["u_densityTexture"].concat(Cn(r.map(function(d,u){return"u_levelColor_".concat(u+1)})),Cn(i?["u_borderColor"]:[])),CAMERA_UNIFORMS:[]},cacheUniforms:function(u){var c=u.gl,h=u.uniformLocations;if(c.uniform1i(h.u_densityTexture,0),r.forEach(function(b,w){var y=b.color,_=h["u_levelColor_".concat(w+1)],E=We(y||"#0000"),A=vf(E,4),P=A[0],L=A[1],F=A[2],R=A[3];c.uniform4f(_,P/255,L/255,F/255,R/255)}),i){var f=We(i.color),p=vf(f,4),v=p[0],g=p[1],m=p[2],x=p[3];c.uniform4f(h.u_borderColor,v/255,g/255,m/255,x/255)}}})}var A0="#C7CDD0",An="#F4F6F7",Ts="#89969E",L0="#080A0B",Lf={family:6,material:7,company:4.5,location:3.8},R0={"motor-drive":"left","energy-storage":"right",electronics:"below","body-frame":"above"};function Rf(e,t,{onHover:a=()=>{},onSelect:r=()=>{},onCamera:o=()=>{},reducedMotion:n=!1}={}){if(!e||!t?.nodes?.length)throw new Error("A network container and records are required.");let i=new le({type:"directed",multi:!0,allowSelfLoops:!1}),s=new Map(t.nodes.map(S=>[S.id,S])),l=new Map(t.groups.map(S=>[S.id,S])),d=S=>S?.length===1&&l.get(S[0])?.color||Ts,u=new Set,c=[],h=!1,f=null,p=null,v=null,g=new Set,m=!1,x=!1,b=0,w;t.nodes.forEach(S=>{let C=d(S.familyIds);i.addNode(S.id,{...S,y:-S.y,size:Lf[S.type]||Lf.company,shape:S.type==="location"||S.type==="company"?"square":"circle",color:S.type==="family"||S.type==="material"?C:Ts,focusColor:C,labelPosition:S.type==="family"?R0[S.id]||"above":S.type==="material"?"above":"right",labelPriority:S.type==="family"?4:S.type==="material"?3:1})}),t.edges.forEach((S,C)=>{if(!i.hasNode(S.source)||!i.hasNode(S.target))throw new Error(`Network relationship has an unknown endpoint: ${S.id||C}`);i.addDirectedEdgeWithKey(S.id||`edge-${C}`,S.source,S.target,{...S,color:d(S.familyIds),size:S.type==="category-material"?1.3:1})});try{w=new tf(i,e,{customNodeState:{isDimmed:!1,isActive:!1,isFocused:!1,showLabel:!1,isEntering:!1},customEdgeState:{isDimmed:!1,isActive:!1,isEntering:!1},primitives:{depthLayers:["regions","edges","nodes","topEdges","topNodes"],nodes:{shapes:[Fa(),rf()],layers:[ff({borders:[{size:.75,color:L0,mode:"pixels"},{fill:!0,color:{attribute:"color"}}]})]},edges:{paths:[of({orientation:"horizontal"})],layers:[ot()]}},styles:{nodes:[{size:{attribute:"size"},shape:{attribute:"shape"},color:{attribute:"color"},opacity:.82,label:{attribute:"label"},labelSize:16,labelFont:'"General Sans", sans-serif',labelColor:A0,labelPosition:{attribute:"labelPosition"},labelVisibility:"hidden",labelBackgroundColor:"#080A0BE6",labelBackgroundPadding:3,cursor:"pointer",labelCursor:"pointer",zIndex:{attribute:"labelPriority"}},{whenState:"showLabel",then:{labelVisibility:"auto"}},{whenData:{type:"family"},then:{labelVisibility:"visible"}},{whenState:"isEntering",then:{opacity:.42}},{whenState:"isDimmed",then:{opacity:.17,labelVisibility:"hidden"}},{whenState:"isActive",then:{color:{attribute:"focusColor"},opacity:1,depth:"topNodes"}},{whenState:"isFocused",then:{color:An,opacity:1,size:12,labelColor:An,labelVisibility:"visible",depth:"topNodes",labelDepth:"topNodes",zIndex:20}},{whenState:"isHovered",then:{color:An,opacity:1,labelColor:An,labelVisibility:"visible",depth:"topNodes",labelDepth:"topNodes",zIndex:30}}],edges:[{path:"curvedS",color:{attribute:"color"},size:{attribute:"size"},opacity:.62,depth:"edges"},{whenState:"isEntering",then:{opacity:.22}},{whenState:"isDimmed",then:{opacity:.055}},{whenState:"isActive",then:{opacity:.92,size:2.1,depth:"topEdges"}}]},settings:{renderLabels:!0,renderEdgeLabels:!1,hideEdgesOnMove:!1,hideLabelsOnMove:!1,nodeLabelEvents:"extend",enableEdgeEvents:!1,itemSizesReference:"screen",zoomToSizeRatioFunction:()=>1,autoRescale:"once",autoRescaleContent:"positions",stagePadding:e.clientWidth<680?28:64,minCameraRatio:.075,maxCameraRatio:2.2,enableCameraRotation:!1,enableCameraMouseRotation:!1,enableNodeDrag:!1,nodePickingPadding:6,labelDensity:e.clientWidth<680?.025:.3,labelGridCellSize:150,labelRenderedSizeThreshold:0,cameraPanBoundaries:{tolerance:180},gestureTarget:"graph",zoomDuration:n?0:220,doubleClickZoomingDuration:n?0:250,inertiaDuration:n?0:180}})}catch(S){throw w?.kill(),e.replaceChildren(),S}let y=w.getCamera();function _(){let S=e.clientWidth<680?t.nodes.filter(I=>I.type==="company").map(I=>I.id):i.nodes(),C=bs(w,S);return C.ratio=e.clientWidth<680?C.ratio*1.24:1.12,C}let E=_();y.setState(E),m=y.ratio<.56,x=y.ratio<.9;function A(S,C){let I=setTimeout(()=>{u.delete(I),h||S()},C);return u.add(I),I}function P(S,C=!1){if(!S||!i.hasNode(S))return new Set;let I=new Set([S,...i.neighbors(S)]);return C&&s.get(S).type==="material"?i.outNeighbors(S).forEach(H=>{s.get(H)?.type==="company"&&i.outNeighbors(H).forEach(q=>I.add(q))}):C&&s.get(S).type==="location"&&i.inNeighbors(S).forEach(H=>i.inNeighbors(H).forEach(q=>I.add(q))),I}function L(S){return new Set(t.nodes.filter(C=>C.familyIds?.includes(S)).map(C=>C.id))}function F(){if(h)return;g=v?P(v):f?P(f,!0):p?L(p):new Set;let S=g.size>0;i.forEachNode((C,I)=>{w.setNodeState(C,{isDimmed:S&&!g.has(C),isActive:g.has(C),isFocused:C===f,showLabel:I.type==="family"||I.type==="material"&&x||m})}),i.forEachEdge((C,I,H,q)=>{let Z=S&&g.has(H)&&g.has(q);w.setEdgeState(C,{isActive:Z,isDimmed:S&&!Z})}),w.scheduleRefresh({skipIndexation:!0})}function R(S){if(h||!i.hasNode(S))return null;let{x:C,y:I}=i.getNodeAttributes(S);return w.graphToViewport({x:C,y:I})}function M(S,C=!0){if(h||!S.length)return;w.refresh();let I=bs(w,S);I.ratio=Math.min(1.12,Math.max(.18,I.ratio*1.28)),C&&!n?y.animate(I,{duration:500,easing:"quadraticInOut"}):y.setState(I)}function D(S){let C=s.get(S),I=i.neighbors(S);if(C.type==="material")return[S,...I.filter(H=>s.get(H).type==="company")];if(C.type==="company"){let H=I.filter(q=>s.get(q).type==="location");return[S,...H.length?H:I.filter(q=>s.get(q).type==="material")]}return C.type==="location"?[S,...I]:[...L(S)].filter(H=>s.get(H).type!=="location")}function z(S){let C=S&&i.hasNode(S)?S:null;v===C||h||(v=C,F())}function O({node:S}){if(f)return;z(S);let C=R(S);C&&a({id:S,...C})}function N(){f||(z(null),a(null))}w.on("enterNode",O),w.on("leaveNode",N),w.on("clickNode",({node:S})=>r(S)),w.on("afterRender",()=>{h||o()}),w.on("resize",()=>{b&&cancelAnimationFrame(b),b=requestAnimationFrame(()=>{if(b=0,h)return;let S=e.clientWidth<680?28:64;w.getSetting("stagePadding")!==S&&w.setSetting("stagePadding",S),w.setSetting("labelDensity",e.clientWidth<680?.025:.3),w.refresh(),E=_(),!f&&!p&&y.setState(E)})}),y.on("updated",()=>{let S=y.ratio<.56,C=y.ratio<.9;(S!==m||C!==x)&&(m=S,x=C,F())});for(let S of t.groups){let C=t.nodes.filter(I=>I.type!=="family"&&I.familyIds?.length===1&&I.familyIds[0]===S.id).map(I=>I.id);if(C.length)try{c.push(Ef("regions",w,Af(C,{radius:23,feather:1.2,zoomToRadiusRatioFunction:()=>1,levels:[{color:`${S.color}0D`,threshold:.5}],border:{color:`${S.color}20`,thickness:.65}}),`family-${S.id}`))}catch{}}if(F(),w.refresh(),!n){let S=["family","material","company","location"];i.forEachNode(C=>w.setNodeState(C,{isEntering:!0})),i.forEachEdge(C=>w.setEdgeState(C,{isEntering:!0})),S.forEach((C,I)=>A(()=>{i.forEachNode((H,q)=>{q.type===C&&w.setNodeState(H,{isEntering:!1})}),i.forEachEdge((H,q,Z,X)=>{s.get(X)?.type===C&&w.setEdgeState(H,{isEntering:!1})}),w.scheduleRefresh({skipIndexation:!0})},80+I*100))}return{setFocus(S,{animate:C=!0}={}){h||(f=S&&i.hasNode(S)?S:null,v=null,f&&M(D(f),C),F())},setFamily(S,{animate:C=!0}={}){h||(p=l.has(S)?S:null,f=null,v=null,p?M([...L(p)].filter(I=>s.get(I).type!=="location"),C):C&&!n?y.animate(E,{duration:500,easing:"quadraticInOut"}):y.setState(E),F())},setHover:z,reset({animate:S=!0}={}){h||(f=p=v=null,F(),S&&!n?y.animate(E,{duration:500,easing:"quadraticInOut"}):y.setState(E))},zoomIn(){h||y.zoomIn({factor:1.45,duration:n?0:220})},zoomOut(){h||y.zoomOut({factor:1.45,duration:n?0:220})},getNodePoint:R,getCameraState(){return{...y.getState()}},restoreCamera(S){!h&&S&&[S.x,S.y,S.ratio].every(Number.isFinite)&&y.setState({...S,angle:0})},getState(){return{nodeCount:i.order,edgeCount:i.size,focusId:f,familyId:p,hoverId:v,activeIds:[...g],camera:{...y.getState()},detailedLabels:m,positions:Object.fromEntries(t.nodes.map(S=>[S.id,{x:S.x,y:S.y}])),destroyed:h}},destroy(){h||(h=!0,b&&cancelAnimationFrame(b),u.forEach(clearTimeout),u.clear(),c.forEach(S=>S()),y.cancelAnimation(),w.kill())}}}var D0=new Intl.DisplayNames(["en"],{type:"region"}),Ln=e=>{try{return D0.of(e)||e}catch{return e||""}},Df=e=>typeof e=="number"&&Number.isFinite(e),kf=(e,t=1)=>Df(e)?`${(e*100).toLocaleString("en-US",{maximumFractionDigits:t})}%`:"\u2014";function Pf(e,t="",a=!1){return Df(e)?`${e.toLocaleString("en-US",{maximumFractionDigits:a?4:e>=100?0:e>=10?1:2})}${t?` ${t}`:""}`:"Not reported"}var Ff=e=>{try{let t=new URL(e);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}};function pe(e=""){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}var ce=e=>document.querySelector(e),Ja=matchMedia("(prefers-reduced-motion: reduce)"),Ft=matchMedia("(max-width: 700px)"),k0="2ad3ffe0f18d",Rn=new Map,U={network:null,atlas:null,view:null,selected:null,hover:null,family:null,token:0,year:null,material:null,restore:null,trigger:null},Vr,ua,Pt,Dn,Qa,Cs,Es=!1,me=ce("#entity-popup"),da=ce("#entity-panel"),Fn=ce("#entity-drawer"),zf={plus:pi,minus:hi,scan:mi,search:gi,x:vi};function Ds(e=document){e.querySelectorAll("[data-icon]").forEach(t=>{zf[t.dataset.icon]&&t.replaceChildren(fi(zf[t.dataset.icon],{width:18,height:18,"stroke-width":1.5,"aria-hidden":"true"}))})}async function As(e){return Rn.has(e)||Rn.set(e,fetch(new URL(`${e}?v=${k0}`,document.baseURI)).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()}).catch(t=>{throw Rn.delete(e),t})),Rn.get(e)}var ks=e=>U.nodes?.get(U.network.aliases[e]||e),P0=e=>U.network.edges.filter(t=>t.source===e||t.target===e).map(t=>ks(t.source===e?t.target:t.source)).filter(Boolean),zn=e=>{ce("#network-status").textContent=e},F0=()=>Ft.matches&&U.selected?ce("#drawer-content"):da,Ps=e=>U.network.groups.find(t=>t.id===e.familyIds?.[0])?.color||"#C7CDD0";function z0(e){return`<div class="entity-relations">${e.map(t=>`<button type="button" data-entity="${pe(t.id)}">${pe(t.label)}</button>`).join("")}</div>`}function If(e){return e.type==="company"?(e.materialIds||[]).map(t=>U.atlas.materials.find(a=>a.id===t)?.roboticsRole).filter(Boolean).filter((t,a,r)=>r.indexOf(t)===a).slice(0,2).join(" "):e.type==="location"?[e.region,Ln(e.country)].filter(Boolean).join(", "):e.description||""}function Of(e,t){let a=P0(e.id).filter(o=>o.type!=="family"),r=e.type==="company"?a.filter(o=>o.type==="material"):a;return`<div class="entity-heading"><h2 id="${t&&Ft.matches?"drawer-entity-title":"entity-title"}">${pe(e.label)}</h2><wa-button class="entity-close" appearance="plain" data-close-entity aria-label="Close details"><span data-icon="x"></span></wa-button></div>${If(e)?`<p class="entity-description">${pe(If(e))}</p>`:""}${z0(t?r:r.slice(0,4))}${t?'<div class="entity-detail"></div>':`<button type="button" class="entity-open" data-entity="${pe(e.id)}">Open record</button>`}`}function jr(){Pt?.remove(),Pt=null}async function I0(){return Dn||(Dn=new Promise((e,t)=>{if(window.LeaderLine)return e(window.LeaderLine);let a=document.createElement("script");a.src=new URL("./assets/leader-line-1.0.8.min.js",document.baseURI),a.onload=()=>e(window.LeaderLine),a.onerror=()=>{Dn=null,t(new Error("Connector unavailable"))},document.head.append(a)})),Dn}function Bf(e){return{getBoundingClientRect(){let t=ce("#network-canvas").getBoundingClientRect(),a=U.view?.getNodePoint(e)||{x:t.width/2,y:t.height/2};return new DOMRect(t.x+a.x-5,t.y+a.y-5,10,10)}}}async function Fs(e){if(Ft.matches||!me.active||!U.view)return jr();try{let t=await I0();if(e!==(U.selected||U.hover)||!me.active)return;let a=U.view.getNodePoint(e);if(!a)return;let r=t.pointAnchor(ce("#network-canvas"),{x:a.x,y:a.y});Pt?Pt.setOptions({start:r}):(Pt=new t(r,da,{color:"#8D969C",size:1,path:"straight",startPlug:"behind",endPlug:"behind",hide:!0}),Pt.show(Ja.matches?"none":"draw",{duration:180})),Pt.position()}catch{}}function Ls(){me.active&&(me.reposition(),Fs(U.selected||U.hover))}function M0(e){if(U.selected||Ft.matches)return;let t=ks(e);t&&(U.hover=t.id,da.classList.remove("is-pinned"),da.innerHTML=Of(t,!1),Ds(da),da.style.setProperty("--entity-color",Ps(t)),me.anchor=Bf(t.id),me.active=!0,U.view?.setHover(t.id),me.updateComplete.then(()=>Fs(t.id)))}function kn(){clearTimeout(Vr),clearTimeout(ua),!U.selected&&(U.hover=null,me.active=!1,jr(),U.view?.setHover(null))}function N0(e){clearTimeout(Vr),clearTimeout(ua),!(U.selected||Ft.matches)&&(e?.id?Vr=setTimeout(()=>M0(e.id),110):ua=setTimeout(()=>{Es||kn()},240))}function zs(e){let t=new URL(location.href);for(let a of["company","material","location","family"])t.searchParams.delete(a);e?(t.searchParams.set(e.type==="family"?"family":e.type,e.id),e.type==="company"&&U.material&&e.materialIds?.includes(U.material)&&t.searchParams.set("material",U.material)):U.family&&t.searchParams.set("family",U.family),U.year||t.searchParams.delete("year"),history.replaceState(null,"",t)}async function la(e,{animate:t=!0,updateURL:a=!0}={}){let r=ks(e);if(!r)return;if(r.type==="family")return Za(r.id);clearTimeout(Vr),clearTimeout(ua),jr(),U.selected||(U.restore=U.view?.getCameraState(),U.trigger=document.activeElement),U.hover=null,U.selected=r.id,r.type==="material"&&(U.material=r.id);let o=++U.token;U.view?.setHover(null),U.view?.setFocus(r.id,{animate:t&&!Ja.matches}),Qa?.destroy(),Qa=null,da.classList.add("is-pinned");let n=F0();n.innerHTML=Of(r,!0),Ds(n),n.style.setProperty("--entity-color",Ps(r)),Ft.matches?(me.active=!1,Fn.open=!0):(Fn.open=!1,me.anchor=Bf(r.id),me.active=!0,me.updateComplete.then(()=>Fs(r.id))),a&&zs(r),zn(r.label),await G0(r,n,o)}function O0(e,t={}){let a={...U.atlas.sources,...t};return`<ul class="source-list">${[...new Set(e)].map(r=>{let o=a[r],n=Ff(o?.url);return o&&n?`<li><a href="${pe(n)}" target="_blank" rel="noopener noreferrer">${pe(o.title||r)}</a>${o.locator?`<p>${pe(o.locator)}</p>`:""}</li>`:""}).join("")}</ul>`}function B0(e){if(e.type==="company")return(e.recordRefs||[]).map(t=>{let a=U.atlas.materials.find(n=>n.id===t.materialId),r=a?.cohorts?.find(n=>n.id===t.cohortId)||(a?{...a.cohort,companies:a.companies}:null),o=r?.companies.find(n=>n.id===t.companyId);return o?{material:a,cohort:r,company:o}:null}).filter(Boolean).sort((t,a)=>String(a.cohort.year).localeCompare(String(t.cohort.year)));if(e.type==="material"){let t=U.atlas.materials.find(a=>a.id===e.id);return(t.cohorts||[{...t.cohort,companies:t.companies}]).map(a=>({material:t,cohort:a}))}return[]}async function G0(e,t,a){let r=t.querySelector(".entity-detail");if(!r)return;let o=[],n=!1;if(e.type==="company"){let c=await Promise.allSettled((e.detailUrls||[]).map(h=>As(h)));o=c.filter(h=>h.status==="fulfilled").map(h=>h.value),n=c.some(h=>h.status==="rejected")}if(a!==U.token||U.selected!==e.id)return;let i=e.type==="location"?[U.atlas.facilities.find(c=>c.id===e.id)].filter(Boolean):(e.locationIds||[]).map(c=>U.atlas.facilities.find(h=>h.id===c)).filter(Boolean),s=[...e.sourceIds||[],...i.flatMap(c=>c.sourceIds||[])],l=Object.assign({},...o.map(c=>c.sources||{})),d=B0(e);U.material&&d.some(c=>c.material.id===U.material)&&(d=d.filter(c=>c.material.id===U.material)),U.year&&d.some(c=>String(c.cohort.year)===String(U.year))&&(d=d.filter(c=>String(c.cohort.year)===String(U.year)));let u=d.map(({material:c,cohort:h,company:f})=>{s.push(...f?.sourceIds||h.sourceIds||[],...h.denominatorSourceIds||[]);let p=f?[typeof f.amount=="number"?Pf(f.amount,f.unit):"",typeof f.share=="number"?`${kf(f.share)} of world ${h.shareBasis==="capacity"?"capacity":"production"}`:""].filter(Boolean).join(" \xB7 "):"";return`<div class="evidence-record"><p>${pe(c.name)}${h.year?` \xB7 ${pe(h.year)}`:""}</p><p>${pe(f?.basis||h.basis||"")}${p?` \xB7 ${pe(p)}`:""}</p>${f?.qualification?`<p>${pe(f.qualification)}</p>`:""}${!f&&c.note?`<p>${pe(c.note)}</p>`:""}</div>`}).join("");if(r.innerHTML=`${i.length?'<div class="entity-map" aria-label="Documented production locations"></div>':""}${i.length?`<ul class="entity-locations">${i.map(c=>`<li><button type="button" data-entity="${pe(c.id)}">${pe(c.name)}</button><p>${pe([c.region,Ln(c.country)].filter(Boolean).join(", "))} \xB7 ${c.precision==="site"?"Site reference":"Locality reference"}</p></li>`).join("")}</ul>`:""}<wa-details class="entity-evidence" summary="Evidence">${u}${e.type==="location"&&i[0]?.locationNote?`<p>${pe(i[0].locationNote)}</p>`:""}${O0(s,l)}${n?'<p>Additional company records could not load.</p><button type="button" data-retry-detail>Retry</button>':""}</wa-details>`,i.length)try{Cs||(Cs=import("./network-chunk-CISIWFGM.js"));let{createLocationMap:c}=await Cs;if(a!==U.token)return;Qa=c(r.querySelector(".entity-map"),i,{color:Ps(e),reducedMotion:Ja.matches})}catch{r.querySelector(".entity-map")?.remove()}Ls()}function Pn({restore:e=!0,updateURL:t=!0}={}){let a=!!U.selected;++U.token,clearTimeout(Vr),clearTimeout(ua),U.selected=null,U.hover=null,me.active=!1,Fn.open=!1,jr(),Qa?.destroy(),Qa=null,U.view?.setFocus(null,{animate:!1}),U.view?.setHover(null),e&&U.restore&&U.view?.restoreCamera(U.restore),U.restore=null,t&&zs(null),a&&U.trigger?.isConnected&&U.trigger.focus({preventScroll:!0})}function Za(e,{animate:t=!0}={}){Pn({restore:!1,updateURL:!1}),U.family=e||null,U.material=null,U.year=null,document.querySelectorAll("[data-family]").forEach(a=>a.setAttribute("aria-pressed",String(a.dataset.family===(e||"")))),ce("#family-select").value=e||"",U.view?.setFamily(U.family,{animate:t&&!Ja.matches}),zs(null)}function Mf(){Za(null),ce("#network-search").value="",Rs(""),U.view?.reset({animate:!Ja.matches}),zn("Supply chain overview")}function Gf(e){let t=e.trim().toLocaleLowerCase();return[...U.nodes.values()].filter(a=>a.type!=="family").filter(a=>!t||[a.label,...a.aliasNames||[],a.country?Ln(a.country):"",...(a.materialIds||[]).map(r=>U.nodes.get(r)?.label||"")].join(" ").toLocaleLowerCase().includes(t))}function Rs(e){let t=Gf(e);return ce("#network-suggestions").innerHTML=t.slice(0,50).map(a=>`<option value="${pe(a.label)}">${pe(a.type==="location"?"Location":a.type)}</option>`).join(""),ce("#network-fallback").innerHTML=`<ul>${t.map(a=>`<li><button type="button" data-entity="${pe(a.id)}">${pe(a.label)}</button></li>`).join("")}</ul>`,t}function Nf(){let e=ce("#network-search").value.trim(),t=Gf(e),a=t.find(r=>r.label.toLocaleLowerCase()===e.toLocaleLowerCase()||r.aliasNames?.some(o=>o.toLocaleLowerCase()===e.toLocaleLowerCase()));a||t.length===1?la((a||t[0]).id):zn(t.length?`${t.length} matching records. Choose a suggestion.`:"No matching records.")}async function U0(){me.flipBoundary=ce("#atlas"),me.shiftBoundary=ce("#atlas"),me.autoSizeBoundary=ce("#atlas"),me.flipPadding=20,me.shiftPadding=20,me.autoSizePadding=20,me.autoSize="vertical",Ds();let[e,t]=await Promise.all([As("./data/network.json"),As("./data/atlas.json")]);U.network=e,U.atlas=t,U.nodes=new Map(e.nodes.map(o=>[o.id,o])),Rs(""),await document.fonts.load('16px "General Sans"');try{U.view=Rf(ce("#network-canvas"),e,{onHover:N0,onSelect:la,onCamera:Ls,reducedMotion:Ja.matches})}catch(o){console.warn("Network renderer unavailable; using records.",o),ce("#network-fallback").hidden=!1,document.documentElement.dataset.networkFallback="true"}document.addEventListener("click",o=>{let n=o.target.closest("[data-entity],[data-close-entity],[data-family],[data-retry-detail]");if(n){if(n.hasAttribute("data-close-entity"))return Pn();if(n.hasAttribute("data-family"))return Za(n.dataset.family);if(n.hasAttribute("data-retry-detail"))return la(U.selected,{animate:!1});la(n.dataset.entity)}}),ce("#network-search-form").addEventListener("submit",o=>{o.preventDefault(),Nf()}),ce("#network-search").addEventListener("input",o=>Rs(o.target.value)),ce("#network-search").addEventListener("change",Nf),ce("#family-select").addEventListener("change",o=>Za(o.target.value)),ce("#zoom-in").addEventListener("click",()=>U.view?.zoomIn()),ce("#zoom-out").addEventListener("click",()=>U.view?.zoomOut()),ce("#network-reset").addEventListener("click",Mf),me.addEventListener("pointerenter",()=>{Es=!0,clearTimeout(ua)}),me.addEventListener("pointerleave",()=>{Es=!1,ua=setTimeout(kn,240)}),me.addEventListener("wa-reposition",()=>Pt?.position()),Fn.addEventListener("wa-after-hide",()=>{Ft.matches&&U.selected&&Pn()}),document.addEventListener("keydown",o=>{o.key==="Escape"&&(o.preventDefault(),U.selected?Pn():kn())}),Ft.addEventListener("change",()=>{U.selected?la(U.selected,{animate:!1,updateURL:!1}):kn()}),window.addEventListener("resize",Ls),window.addEventListener("pagehide",()=>{U.view?.destroy(),Qa?.destroy(),jr()},{once:!0});let a=new URL(location.href).searchParams;U.year=a.get("year"),U.material=a.get("material"),a.get("family")&&Za(a.get("family"),{animate:!1});let r=a.get("company")||a.get("location")||a.get("material");r&&await la(r,{animate:!1,updateURL:!1}),document.documentElement.dataset.atlasReady="true",window.__supplyAtlas={selectEntity:la,selectFamily:Za,reset:Mf,get state(){return{selected:U.selected,family:U.family,hover:U.hover,view:U.view?.getState(),nodeCount:e.nodes.length,edgeCount:e.edges.length}},point:o=>U.view?.getNodePoint(o),network:e}}U0().catch(e=>{console.error(e),ce("#network-fallback").hidden=!1,zn("The interactive atlas could not load. The research records remain available below.")});
