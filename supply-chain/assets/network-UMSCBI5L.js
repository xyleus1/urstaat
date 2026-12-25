import{a as Ef,b as Rp,c as Lp,d as Pp,e as so,f as lo,g as Bn,h as _i}from"./network-chunk-WSSYGI3T.js";var Ip=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};var ol=globalThis,al=ol.ShadowRoot&&(ol.ShadyCSS===void 0||ol.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Tf=Symbol(),Dp=new WeakMap,va=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Tf)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(al&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=Dp.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Dp.set(t,e))}return e}toString(){return this.cssText}},Fp=n=>new va(typeof n=="string"?n:n+"",void 0,Tf),vt=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((i,r,o)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+n[o+1],n[0]);return new va(t,n,Tf)},Np=(n,e)=>{if(al)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),r=ol.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=t.cssText,n.appendChild(i)}},Rf=al?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return Fp(t)})(n):n;var{is:u1,defineProperty:f1,getOwnPropertyDescriptor:d1,getOwnPropertyNames:h1,getOwnPropertySymbols:p1,getPrototypeOf:m1}=Object,Zi=globalThis,Up=Zi.trustedTypes,g1=Up?Up.emptyScript:"",x1=Zi.reactiveElementPolyfillSupport,ya=(n,e)=>n,wa={toAttribute(n,e){switch(e){case Boolean:n=n?g1:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},sl=(n,e)=>!u1(n,e),Op={attribute:!0,type:String,converter:wa,reflect:!1,useDefault:!1,hasChanged:sl};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),Zi.litPropertyMetadata??(Zi.litPropertyMetadata=new WeakMap);var Si=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Op){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),r=this.getPropertyDescriptor(e,i,t);r!==void 0&&f1(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){let{get:r,set:o}=d1(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:r,set(a){let s=r?.call(this);o?.call(this,a),this.requestUpdate(e,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Op}static _$Ei(){if(this.hasOwnProperty(ya("elementProperties")))return;let e=m1(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ya("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ya("properties"))){let t=this.properties,i=[...h1(t),...p1(t)];for(let r of i)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,r]of t)this.elementProperties.set(i,r)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let r=this._$Eu(t,i);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let r of i)t.unshift(Rf(r))}else e!==void 0&&t.push(Rf(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Np(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(r!==void 0&&i.reflect===!0){let o=(i.converter?.toAttribute!==void 0?i.converter:wa).toAttribute(t,i.type);this._$Em=e,o==null?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(e,t){let i=this.constructor,r=i._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let o=i.getPropertyOptions(r),a=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:wa;this._$Em=r;let s=a.fromAttribute(t,o.type);this[r]=s??this._$Ej?.get(r)??s,this._$Em=null}}requestUpdate(e,t,i,r=!1,o){if(e!==void 0){let a=this.constructor;if(r===!1&&(o=this[e]),i??(i=a.getPropertyOptions(e)),!((i.hasChanged??sl)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:o},a){i&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,a??t??this[e]),o!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[r,o]of this._$Ep)this[r]=o;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[r,o]of i){let{wrapped:a}=o,s=this[r];a!==!0||this._$AL.has(r)||s===void 0||this.C(r,void 0,o,s)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(e){}firstUpdated(e){}};Si.elementStyles=[],Si.shadowRootOptions={mode:"open"},Si[ya("elementProperties")]=new Map,Si[ya("finalized")]=new Map,x1?.({ReactiveElement:Si}),(Zi.reactiveElementVersions??(Zi.reactiveElementVersions=[])).push("2.1.2");var _a=globalThis,Bp=n=>n,ll=_a.trustedTypes,kp=ll?ll.createPolicy("lit-html",{createHTML:n=>n}):void 0,Pf="$lit$",Mi=`lit$${Math.random().toFixed(9).slice(2)}$`,If="?"+Mi,v1=`<${If}>`,Mr=document,Sa=()=>Mr.createComment(""),Ma=n=>n===null||typeof n!="object"&&typeof n!="function",Df=Array.isArray,qp=n=>Df(n)||typeof n?.[Symbol.iterator]=="function",Lf=`[ 	
\f\r]`,ba=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,zp=/-->/g,Hp=/>/g,_r=RegExp(`>|${Lf}(?:([^\\s"'>=/]+)(${Lf}*=${Lf}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Vp=/'/g,Gp=/"/g,$p=/^(?:script|style|textarea|title)$/i,Ff=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),mt=Ff(1),Xp=Ff(2),Yp=Ff(3),kn=Symbol.for("lit-noChange"),yt=Symbol.for("lit-nothing"),Wp=new WeakMap,Sr=Mr.createTreeWalker(Mr,129);function Zp(n,e){if(!Df(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return kp!==void 0?kp.createHTML(e):e}var Kp=(n,e)=>{let t=n.length-1,i=[],r,o=e===2?"<svg>":e===3?"<math>":"",a=ba;for(let s=0;s<t;s++){let c=n[s],l,u,f=-1,d=0;for(;d<c.length&&(a.lastIndex=d,u=a.exec(c),u!==null);)d=a.lastIndex,a===ba?u[1]==="!--"?a=zp:u[1]!==void 0?a=Hp:u[2]!==void 0?($p.test(u[2])&&(r=RegExp("</"+u[2],"g")),a=_r):u[3]!==void 0&&(a=_r):a===_r?u[0]===">"?(a=r??ba,f=-1):u[1]===void 0?f=-2:(f=a.lastIndex-u[2].length,l=u[1],a=u[3]===void 0?_r:u[3]==='"'?Gp:Vp):a===Gp||a===Vp?a=_r:a===zp||a===Hp?a=ba:(a=_r,r=void 0);let h=a===_r&&n[s+1].startsWith("/>")?" ":"";o+=a===ba?c+v1:f>=0?(i.push(l),c.slice(0,f)+Pf+c.slice(f)+Mi+h):c+Mi+(f===-2?s:h)}return[Zp(n,o+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},Ca=class n{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let o=0,a=0,s=e.length-1,c=this.parts,[l,u]=Kp(e,t);if(this.el=n.createElement(l,i),Sr.currentNode=this.el.content,t===2||t===3){let f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(r=Sr.nextNode())!==null&&c.length<s;){if(r.nodeType===1){if(r.hasAttributes())for(let f of r.getAttributeNames())if(f.endsWith(Pf)){let d=u[a++],h=r.getAttribute(f).split(Mi),m=/([.?@])?(.*)/.exec(d);c.push({type:1,index:o,name:m[2],strings:h,ctor:m[1]==="."?ul:m[1]==="?"?fl:m[1]==="@"?dl:Ar}),r.removeAttribute(f)}else f.startsWith(Mi)&&(c.push({type:6,index:o}),r.removeAttribute(f));if($p.test(r.tagName)){let f=r.textContent.split(Mi),d=f.length-1;if(d>0){r.textContent=ll?ll.emptyScript:"";for(let h=0;h<d;h++)r.append(f[h],Sa()),Sr.nextNode(),c.push({type:2,index:++o});r.append(f[d],Sa())}}}else if(r.nodeType===8)if(r.data===If)c.push({type:2,index:o});else{let f=-1;for(;(f=r.data.indexOf(Mi,f+1))!==-1;)c.push({type:7,index:o}),f+=Mi.length-1}o++}}static createElement(e,t){let i=Mr.createElement("template");return i.innerHTML=e,i}};function Cr(n,e,t=n,i){if(e===kn)return e;let r=i!==void 0?t._$Co?.[i]:t._$Cl,o=Ma(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),o===void 0?r=void 0:(r=new o(n),r._$AT(n,t,i)),i!==void 0?(t._$Co??(t._$Co=[]))[i]=r:t._$Cl=r),r!==void 0&&(e=Cr(n,r._$AS(n,e.values),r,i)),e}var cl=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??Mr).importNode(t,!0);Sr.currentNode=r;let o=Sr.nextNode(),a=0,s=0,c=i[0];for(;c!==void 0;){if(a===c.index){let l;c.type===2?l=new co(o,o.nextSibling,this,e):c.type===1?l=new c.ctor(o,c.name,c.strings,this,e):c.type===6&&(l=new hl(o,this,e)),this._$AV.push(l),c=i[++s]}a!==c?.index&&(o=Sr.nextNode(),a++)}return Sr.currentNode=Mr,r}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},co=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=yt,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Cr(this,e,t),Ma(e)?e===yt||e==null||e===""?(this._$AH!==yt&&this._$AR(),this._$AH=yt):e!==this._$AH&&e!==kn&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):qp(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==yt&&Ma(this._$AH)?this._$AA.nextSibling.data=e:this.T(Mr.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,r=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=Ca.createElement(Zp(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{let o=new cl(r,this),a=o.u(this.options);o.p(t),this.T(a),this._$AH=o}}_$AC(e){let t=Wp.get(e.strings);return t===void 0&&Wp.set(e.strings,t=new Ca(e)),t}k(e){Df(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,r=0;for(let o of e)r===t.length?t.push(i=new n(this.O(Sa()),this.O(Sa()),this,this.options)):i=t[r],i._$AI(o),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=Bp(e).nextSibling;Bp(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Ar=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,o){this.type=1,this._$AH=yt,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=o,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=yt}_$AI(e,t=this,i,r){let o=this.strings,a=!1;if(o===void 0)e=Cr(this,e,t,0),a=!Ma(e)||e!==this._$AH&&e!==kn,a&&(this._$AH=e);else{let s=e,c,l;for(e=o[0],c=0;c<o.length-1;c++)l=Cr(this,s[i+c],t,c),l===kn&&(l=this._$AH[c]),a||(a=!Ma(l)||l!==this._$AH[c]),l===yt?e=yt:e!==yt&&(e+=(l??"")+o[c+1]),this._$AH[c]=l}a&&!r&&this.j(e)}j(e){e===yt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ul=class extends Ar{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===yt?void 0:e}},fl=class extends Ar{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==yt)}},dl=class extends Ar{constructor(e,t,i,r,o){super(e,t,i,r,o),this.type=5}_$AI(e,t=this){if((e=Cr(this,e,t,0)??yt)===kn)return;let i=this._$AH,r=e===yt&&i!==yt||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==yt&&(i===yt||r);r&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},hl=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Cr(this,e)}},Jp={M:Pf,P:Mi,A:If,C:1,L:Kp,R:cl,D:qp,V:Cr,I:co,H:Ar,N:fl,U:dl,B:ul,F:hl},y1=_a.litHtmlPolyfillSupport;y1?.(Ca,co),(_a.litHtmlVersions??(_a.litHtmlVersions=[])).push("3.3.3");var jp=(n,e,t)=>{let i=t?.renderBefore??e,r=i._$litPart$;if(r===void 0){let o=t?.renderBefore??null;i._$litPart$=r=new co(e.insertBefore(Sa(),o),o,void 0,t??{})}return r._$AI(n),r};var Aa=globalThis,Ki=class extends Si{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;let e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=jp(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return kn}};Ki._$litElement$=!0,Ki.finalized=!0,Aa.litElementHydrateSupport?.({LitElement:Ki});var w1=Aa.litElementPolyfillSupport;w1?.({LitElement:Ki});(Aa.litElementVersions??(Aa.litElementVersions=[])).push("4.2.2");var Qp=vt`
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
`;var b1=Object.defineProperty,_1=Object.getOwnPropertyDescriptor,em=n=>{throw TypeError(n)},K=(n,e,t,i)=>{for(var r=i>1?void 0:i?_1(e,t):e,o=n.length-1,a;o>=0;o--)(a=n[o])&&(r=(i?a(e,t,r):a(r))||r);return i&&r&&b1(e,t,r),r},tm=(n,e,t)=>e.has(n)||em("Cannot "+t),nm=(n,e,t)=>(tm(n,e,"read from private field"),t?t.call(n):e.get(n)),im=(n,e,t)=>e.has(n)?em("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t),rm=(n,e,t,i)=>(tm(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t);var Yt=n=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(n,e)}):customElements.define(n,e)};var S1={attribute:!0,type:String,converter:wa,reflect:!1,hasChanged:sl},M1=(n=S1,e,t)=>{let{kind:i,metadata:r}=t,o=globalThis.litPropertyMetadata.get(r);if(o===void 0&&globalThis.litPropertyMetadata.set(r,o=new Map),i==="setter"&&((n=Object.create(n)).wrapped=!0),o.set(t.name,n),i==="accessor"){let{name:a}=t;return{set(s){let c=e.get.call(this);e.set.call(this,s),this.requestUpdate(a,c,n,!0,s)},init(s){return s!==void 0&&this.C(a,void 0,n,s),s}}}if(i==="setter"){let{name:a}=t;return function(s){let c=this[a];e.call(this,s),this.requestUpdate(a,c,n,!0,s)}}throw Error("Unsupported decorator location: "+i)};function ce(n){return(e,t)=>typeof t=="object"?M1(n,e,t):((i,r,o)=>{let a=r.hasOwnProperty(o);return r.constructor.createProperty(o,i),a?Object.getOwnPropertyDescriptor(r,o):void 0})(n,e,t)}function zn(n){return ce({...n,state:!0,attribute:!1})}var Er=(n,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(n,e,t),t);function Zt(n,e){return(t,i,r)=>{let o=a=>a.renderRoot?.querySelector(n)??null;if(e){let{get:a,set:s}=typeof i=="object"?t:r??(()=>{let c=Symbol();return{get(){return this[c]},set(l){this[c]=l}}})();return Er(t,i,{get(){let c=a.call(this);return c===void 0&&(c=o(this),(c!==null||this.hasUpdated)&&s.call(this,c)),c}})}return Er(t,i,{get(){return o(this)}})}}var C1=vt`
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
`,A1=/;\s+$/;function E1(n){return n.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function om(n){let{property:e,value:t,element:i}=n;if(t){let r=i.getAttribute("style")||"";r&&(r.match(A1)||(r+=";"),r+=" ");let o=`${e}: ${t}`;return r.includes(o)?void 0:`${r}${o};`}return null}var pl,Vt=class extends Ki{constructor(){super(),im(this,pl,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,t)=>{if(this.internals?.states)try{t?this.internals.states.add(e):this.internals.states.delete(e)}catch(i){if(String(i).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw i}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let n=this.constructor;for(let[e,t]of n.elementProperties)t.default==="inherit"&&t.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${t.initial}`,!0)}static get styles(){let n=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[C1,...n]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(n,e,t){nm(this,pl)||(this.constructor.elementProperties.forEach((i,r)=>{i.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),rm(this,pl,!0)),super.attributeChangedCallback(n,e,t)}willUpdate(n){super.willUpdate(n),this.initialReflectedProperties.forEach((e,t)=>{n.has(t)&&this[t]==null&&(this[t]=e)})}firstUpdated(n){super.firstUpdated(n),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(n){try{super.update(n)}catch(e){if(this.didSSR&&!this.hasUpdated){let t=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});t.error=e,this.dispatchEvent(t)}throw e}}setStyle(n,e){if(!this.style){let t=om({property:E1(n),value:e,element:this});t&&this.setAttribute("style",t);return}this.style[n]=e}setStyleProperty(n,e){if(!this.style){let t=om({property:n,value:e,element:this});t&&this.setAttribute("style",t);return}this.style.setProperty(n,e)}relayNativeEvent(n,e){n.stopImmediatePropagation(),this.dispatchEvent(new n.constructor(n.type,{...n,...e}))}};pl=new WeakMap;K([ce()],Vt.prototype,"dir",2);K([ce()],Vt.prototype,"lang",2);K([ce({type:Boolean,reflect:!0,attribute:"did-ssr"})],Vt.prototype,"didSSR",2);var Nf=new Set,uo=new Map,Ci,Uf="ltr",Of="en",am=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(am){let n=new MutationObserver(sm);Uf=document.documentElement.dir||"ltr",Of=document.documentElement.lang||navigator.language,n.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Ea(...n){n.map(e=>{let t=e.$code.toLowerCase();uo.has(t)?uo.set(t,Object.assign(Object.assign({},uo.get(t)),e)):uo.set(t,e),Ci||(Ci=e)}),sm()}function sm(){am&&(Uf=document.documentElement.dir||"ltr",Of=document.documentElement.lang||navigator.language),[...Nf.keys()].map(n=>{typeof n.requestUpdate=="function"&&n.requestUpdate()})}var ml=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Nf.add(this.host)}hostDisconnected(){Nf.delete(this.host)}dir(){return`${this.host.dir||Uf}`.toLowerCase()}lang(){let e=`${this.host.lang||Of}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Ci?Ci.$code.toLowerCase():"en"}}getTranslationData(e){var t,i;let r;try{r=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let o=r.language.toLowerCase(),a=(i=(t=r.region)===null||t===void 0?void 0:t.toLowerCase())!==null&&i!==void 0?i:"",s=uo.get(`${o}-${a}`),c=uo.get(o);return{locale:r,language:o,region:a,primary:s,secondary:c}}exists(e,t){var i;let{primary:r,secondary:o}=this.getTranslationData((i=t.lang)!==null&&i!==void 0?i:this.lang());return t=Object.assign({includeFallback:!1},t),!!(r&&r[e]||o&&o[e]||t.includeFallback&&Ci&&Ci[e])}term(e,...t){let{primary:i,secondary:r}=this.getTranslationData(this.lang()),o;if(i&&i[e])o=i[e];else if(r&&r[e])o=r[e];else if(Ci&&Ci[e])o=Ci[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof o=="function"?o(...t):o}date(e,t){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),t).format(e)}number(e,t){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),t).format(e)}relativeTime(e,t,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(e,t)}};var lm={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(n,e,t)=>`${n} moved to position ${e} of ${t}`,columns:"Columns",compactPageXOfY:(n,e)=>`${n} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:n=>`Create "${n}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:n=>`Enter at least ${n} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:n=>`Enter up to ${n} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:n=>`Filter by ${n}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(n,e)=>`Go to slide ${n} of ${e}`,heading:"Heading",headingLevel:n=>`Heading ${n}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(n,e)=>`Insert ${n} by ${e} table`,italic:"Italic",jumpBackwardX:n=>`Jump back ${n} pages`,jumpForwardX:n=>`Jump forward ${n} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:n=>n===1?"1 character":`${n} characters`,numCharactersRemaining:n=>n===1?"1 character remaining":`${n} characters remaining`,numOptionsAvailable:n=>n===0?"No options available":n===1?"1 option available":`${n} options available`,numOptionsSelected:n=>n===0?"No options selected":n===1?"1 option selected":`${n} options selected`,numRowsCopied:n=>n===1?"1 row copied":`${n} rows copied`,numRowsSelected:n=>n===1?"1 row selected":`${n} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(n,e,t)=>`${n}, ${e} of ${t}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(n,e)=>`Page ${n} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:n=>n===1?"Select a range no longer than 1 day":`Select a range no longer than ${n} days`,rangeTooShort:n=>n===1?"Select a range at least 1 day long":`Select a range at least ${n} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(n,e)=>`${n} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(n,e)=>`${n} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:n=>`Selected: ${n}`,selectedRangeLabel:n=>`Selected range: ${n}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(n,e)=>`Showing ${n} of ${e} rows`,showingXtoYofZ:(n,e,t)=>`${n}\u2013${e} of ${t}`,showPassword:"Show password",slideNum:n=>`Slide ${n}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(n,e)=>`Step ${n} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:n=>n===1?"1 suggestion available":`${n} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:n=>`${n} added`,tagAlreadyAdded:n=>`${n} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:n=>`${n} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:n=>n===1?"Add at least 1 tag":`Add at least ${n} tags`,tooManyTags:n=>n===1?"Add no more than 1 tag":`Add no more than ${n} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Ea(lm);var cm=lm;var fn=class extends ml{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Ea(cm);var ri=Math.min,Hn=Math.max,Ra=Math.round,La=Math.floor,oi=n=>({x:n,y:n}),T1={left:"right",right:"left",bottom:"top",top:"bottom"};function Bf(n,e,t){return Hn(n,ri(e,t))}function Tr(n,e){return typeof n=="function"?n(e):n}function Ji(n){return n.split("-")[0]}function Rr(n){return n.split("-")[1]}function kf(n){return n==="x"?"y":"x"}function xl(n){return n==="y"?"height":"width"}function ai(n){let e=n[0];return e==="t"||e==="b"?"y":"x"}function vl(n){return kf(ai(n))}function dm(n,e,t){t===void 0&&(t=!1);let i=Rr(n),r=vl(n),o=xl(r),a=r==="x"?i===(t?"end":"start")?"right":"left":i==="start"?"bottom":"top";return e.reference[o]>e.floating[o]&&(a=Ta(a)),[a,Ta(a)]}function hm(n){let e=Ta(n);return[gl(n),e,gl(e)]}function gl(n){return n.includes("start")?n.replace("start","end"):n.replace("end","start")}var um=["left","right"],fm=["right","left"],R1=["top","bottom"],L1=["bottom","top"];function P1(n,e,t){switch(n){case"top":case"bottom":return t?e?fm:um:e?um:fm;case"left":case"right":return e?R1:L1;default:return[]}}function pm(n,e,t,i){let r=Rr(n),o=P1(Ji(n),t==="start",i);return r&&(o=o.map(a=>a+"-"+r),e&&(o=o.concat(o.map(gl)))),o}function Ta(n){let e=Ji(n);return T1[e]+n.slice(e.length)}function I1(n){var e,t,i,r;return{top:(e=n.top)!=null?e:0,right:(t=n.right)!=null?t:0,bottom:(i=n.bottom)!=null?i:0,left:(r=n.left)!=null?r:0}}function zf(n){return typeof n!="number"?I1(n):{top:n,right:n,bottom:n,left:n}}function Lr(n){let{x:e,y:t,width:i,height:r}=n;return{width:i,height:r,top:t,left:e,right:e+i,bottom:t+r,x:e,y:t}}function mm(n,e,t){let{reference:i,floating:r}=n,o=ai(e),a=vl(e),s=xl(a),c=Ji(e),l=o==="y",u=i.x+i.width/2-r.width/2,f=i.y+i.height/2-r.height/2,d=i[s]/2-r[s]/2,h;switch(c){case"top":h={x:u,y:i.y-r.height};break;case"bottom":h={x:u,y:i.y+i.height};break;case"right":h={x:i.x+i.width,y:f};break;case"left":h={x:i.x-r.width,y:f};break;default:h={x:i.x,y:i.y}}let m=Rr(e);return m&&(h[a]+=d*(m==="end"?1:-1)*(t&&l?-1:1)),h}async function gm(n,e){var t;e===void 0&&(e={});let{x:i,y:r,platform:o,rects:a,elements:s,strategy:c}=n,{boundary:l="clippingAncestors",rootBoundary:u="viewport",elementContext:f="floating",altBoundary:d=!1,padding:h=0}=Tr(e,n),m=zf(h),g=s[d?f==="floating"?"reference":"floating":f],p=Lr(await o.getClippingRect({element:(t=await(o.isElement==null?void 0:o.isElement(g)))==null||t?g:g.contextElement||await(o.getDocumentElement==null?void 0:o.getDocumentElement(s.floating)),boundary:l,rootBoundary:u,strategy:c})),_=f==="floating"?{x:i,y:r,width:a.floating.width,height:a.floating.height}:a.reference,A=await(o.getOffsetParent==null?void 0:o.getOffsetParent(s.floating)),M=await(o.isElement==null?void 0:o.isElement(A))&&await(o.getScale==null?void 0:o.getScale(A))||{x:1,y:1},T=Lr(o.convertOffsetParentRelativeRectToViewportRelativeRect?await o.convertOffsetParentRelativeRectToViewportRelativeRect({elements:s,rect:_,offsetParent:A,strategy:c}):_);return{top:(p.top-T.top+m.top)/M.y,bottom:(T.bottom-p.bottom+m.bottom)/M.y,left:(p.left-T.left+m.left)/M.x,right:(T.right-p.right+m.right)/M.x}}var D1=50,xm=async(n,e,t)=>{let{placement:i="bottom",strategy:r="absolute",middleware:o=[],platform:a}=t,s=a.detectOverflow?a:{...a,detectOverflow:gm},c=await(a.isRTL==null?void 0:a.isRTL(e)),l=await a.getElementRects({reference:n,floating:e,strategy:r}),{x:u,y:f}=mm(l,i,c),d=i,h=0,m={};for(let v=0;v<o.length;v++){let g=o[v];if(!g)continue;let{name:p,fn:_}=g,{x:A,y:M,data:T,reset:E}=await _({x:u,y:f,initialPlacement:i,placement:d,strategy:r,middlewareData:m,rects:l,platform:s,elements:{reference:n,floating:e}});u=A??u,f=M??f,m[p]={...m[p],...T},E&&h<D1&&(h++,typeof E=="object"&&(E.placement&&(d=E.placement),E.rects&&(l=E.rects===!0?await a.getElementRects({reference:n,floating:e,strategy:r}):E.rects),{x:u,y:f}=mm(l,d,c)),v=-1)}return{x:u,y:f,placement:d,strategy:r,middlewareData:m}},vm=n=>({name:"arrow",options:n,async fn(e){let{x:t,y:i,placement:r,rects:o,platform:a,elements:s,middlewareData:c}=e,{element:l,padding:u=0}=Tr(n,e)||{};if(l==null)return{};let f=zf(u),d={x:t,y:i},h=vl(r),m=xl(h),v=await a.getDimensions(l),g=h==="y",p=g?"top":"left",_=g?"bottom":"right",A=g?"clientHeight":"clientWidth",M=o.reference[m]+o.reference[h]-d[h]-o.floating[m],T=d[h]-o.reference[h],E=await(a.getOffsetParent==null?void 0:a.getOffsetParent(l)),x=E?E[A]:0;(!x||!await(a.isElement==null?void 0:a.isElement(E)))&&(x=s.floating[A]||o.floating[m]);let C=M/2-T/2,B=x/2-v[m]/2-1,D=ri(f[p],B),P=ri(f[_],B),H=x-v[m]-P,W=x/2-v[m]/2+C,b=Bf(D,W,H),U=!c.arrow&&Rr(r)!=null&&W!==b&&o.reference[m]/2-(W<D?D:P)-v[m]/2<0,I=U?W<D?W-D:W-H:0;return{[h]:d[h]+I,data:{[h]:b,centerOffset:W-b-I,...U&&{alignmentOffset:I}},reset:U}}});var ym=function(n){return n===void 0&&(n={}),{name:"flip",options:n,async fn(e){var t,i;let{placement:r,middlewareData:o,rects:a,initialPlacement:s,platform:c,elements:l}=e,{mainAxis:u=!0,crossAxis:f=!0,fallbackPlacements:d,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:m="none",flipAlignment:v=!0,...g}=Tr(n,e);if((t=o.arrow)!=null&&t.alignmentOffset)return{};let p=Ji(r),_=ai(s),A=Ji(s)===s,M=await(c.isRTL==null?void 0:c.isRTL(l.floating)),T=d||(A||!v?[Ta(s)]:hm(s)),E=m!=="none";!d&&E&&T.push(...pm(s,v,m,M));let x=[s,...T],C=await c.detectOverflow(e,g),B=[],D=((i=o.flip)==null?void 0:i.overflows)||[];if(u&&B.push(C[p]),f){let b=dm(r,a,M);B.push(C[b[0]],C[b[1]])}if(D=[...D,{placement:r,overflows:B}],!B.every(b=>b<=0)){var P,H;let b=(((P=o.flip)==null?void 0:P.index)||0)+1,U=x[b];if(U&&(!(f==="alignment"?_!==ai(U):!1)||D.every(Y=>ai(Y.placement)===_?Y.overflows[0]>0:!0)))return{data:{index:b,overflows:D},reset:{placement:U}};let I=(H=D.filter(N=>N.overflows[0]<=0).sort((N,Y)=>N.overflows[1]-Y.overflows[1])[0])==null?void 0:H.placement;if(!I)switch(h){case"bestFit":{var W;let N=(W=D.filter(Y=>{if(E){let G=ai(Y.placement);return G===_||G==="y"}return!0}).map(Y=>[Y.placement,Y.overflows.filter(G=>G>0).reduce((G,X)=>G+X,0)]).sort((Y,G)=>Y[1]-G[1])[0])==null?void 0:W[0];N&&(I=N);break}case"initialPlacement":I=s;break}if(r!==I)return{reset:{placement:I}}}return{}}}};var F1=new Set(["left","top"]);async function N1(n,e){let{placement:t,platform:i,elements:r}=n,o=await(i.isRTL==null?void 0:i.isRTL(r.floating)),a=Ji(t),s=Rr(t),c=ai(t)==="y",l=F1.has(a)?-1:1,u=o&&c?-1:1,f=Tr(e,n),{mainAxis:d,crossAxis:h,alignmentAxis:m}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return s&&typeof m=="number"&&(h=s==="end"?m*-1:m),c?{x:h*u,y:d*l}:{x:d*l,y:h*u}}var wm=function(n){return n===void 0&&(n=0),{name:"offset",options:n,async fn(e){var t,i;let{x:r,y:o,placement:a,middlewareData:s}=e,c=await N1(e,n);return a===((t=s.offset)==null?void 0:t.placement)&&(i=s.arrow)!=null&&i.alignmentOffset?{}:{x:r+c.x,y:o+c.y,data:{...c,placement:a}}}}},bm=function(n){return n===void 0&&(n={}),{name:"shift",options:n,async fn(e){let{x:t,y:i,placement:r,platform:o}=e,{mainAxis:a=!0,crossAxis:s=!1,limiter:c={fn:_=>{let{x:A,y:M}=_;return{x:A,y:M}}},...l}=Tr(n,e),u={x:t,y:i},f=await o.detectOverflow(e,l),d=ai(r),h=kf(d),m=u[h],v=u[d],g=(_,A)=>Bf(A+f[_==="y"?"top":"left"],A,A-f[_==="y"?"bottom":"right"]);a&&(m=g(h,m)),s&&(v=g(d,v));let p=c.fn({...e,[h]:m,[d]:v});return{...p,data:{x:p.x-t,y:p.y-i,enabled:{[h]:a,[d]:s}}}}}};var _m=function(n){return n===void 0&&(n={}),{name:"size",options:n,async fn(e){let{placement:t,rects:i,platform:r,elements:o}=e,{apply:a=()=>{},...s}=Tr(n,e),c=await r.detectOverflow(e,s),l=Ji(t),u=Rr(t),f=ai(t)==="y",{width:d,height:h}=i.floating,m,v;l==="top"||l==="bottom"?(m=l,v=u===(await(r.isRTL==null?void 0:r.isRTL(o.floating))?"start":"end")?"left":"right"):(v=l,m=u==="end"?"top":"bottom");let g=h-c.top-c.bottom,p=d-c.left-c.right,_=ri(h-c[m],g),A=ri(d-c[v],p),M=e.middlewareData.shift,T=!M,E=_,x=A;M!=null&&M.enabled.x&&(x=p),M!=null&&M.enabled.y&&(E=g),T&&!u&&(f?x=d-2*Hn(c.left,c.right):E=h-2*Hn(c.top,c.bottom)),await a({...e,availableWidth:x,availableHeight:E});let C=await r.getDimensions(o.floating);return d!==C.width||h!==C.height?{reset:{rects:!0}}:{}}}};function yl(){return typeof window<"u"}function Ir(n){return Mm(n)?(n.nodeName||"").toLowerCase():"#document"}function nn(n){var e;return(n==null||(e=n.ownerDocument)==null?void 0:e.defaultView)||window}function si(n){var e;return(e=(Mm(n)?n.ownerDocument:n.document)||window.document)==null?void 0:e.documentElement}function Mm(n){return yl()?n instanceof Node||n instanceof nn(n).Node:!1}function Vn(n){return yl()?n instanceof Element||n instanceof nn(n).Element:!1}function Ei(n){return yl()?n instanceof HTMLElement||n instanceof nn(n).HTMLElement:!1}function Sm(n){return!yl()||typeof ShadowRoot>"u"?!1:n instanceof ShadowRoot||n instanceof nn(n).ShadowRoot}function Pa(n){let{overflow:e,overflowX:t,overflowY:i,display:r}=Gn(n);return/auto|scroll|overlay|hidden|clip/.test(e+i+t)&&r!=="inline"&&r!=="contents"}function Cm(n){return/^(table|td|th)$/.test(Ir(n))}function Ia(n){try{if(n.matches(":popover-open"))return!0}catch{}try{return n.matches(":modal")}catch{return!1}}var U1=/transform|translate|scale|rotate|perspective|filter/,O1=/paint|layout|strict|content/,Pr=n=>!!n&&n!=="none",Hf;function fo(n){let e=Vn(n)?Gn(n):n;return Pr(e.transform)||Pr(e.translate)||Pr(e.scale)||Pr(e.rotate)||Pr(e.perspective)||!wl()&&(Pr(e.backdropFilter)||Pr(e.filter))||U1.test(e.willChange||"")||O1.test(e.contain||"")}function Am(n){let e=ji(n);for(;Ei(e)&&!ho(e);){if(fo(e))return e;if(Ia(e))return null;e=ji(e)}return null}function wl(){return Hf==null&&(Hf=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Hf}function ho(n){return/^(html|body|#document)$/.test(Ir(n))}function Gn(n){return nn(n).getComputedStyle(n)}function Da(n){return Vn(n)?{scrollLeft:n.scrollLeft,scrollTop:n.scrollTop}:{scrollLeft:n.scrollX,scrollTop:n.scrollY}}function ji(n){if(Ir(n)==="html")return n;let e=n.assignedSlot||n.parentNode||Sm(n)&&n.host||si(n);return Sm(e)?e.host:e}function Em(n){let e=ji(n);return ho(e)?(n.ownerDocument||n).body:Ei(e)&&Pa(e)?e:Em(e)}function Ai(n,e,t){var i;e===void 0&&(e=[]),t===void 0&&(t=!0);let r=Em(n),o=r===((i=n.ownerDocument)==null?void 0:i.body),a=nn(r);if(o){let s=bl(a);return e.concat(a,a.visualViewport||[],Pa(r)?r:[],s&&t?Ai(s):[])}else return e.concat(r,Ai(r,[],t))}function bl(n){return n.parent&&Object.getPrototypeOf(n.parent)?n.frameElement:null}function Lm(n){let e=Gn(n),t=parseFloat(e.width)||0,i=parseFloat(e.height)||0,r=Ei(n),o=r?n.offsetWidth:t,a=r?n.offsetHeight:i,s=Ra(t)!==o||Ra(i)!==a;return s&&(t=o,i=a),{width:t,height:i,$:s}}function Gf(n){return Vn(n)?n:n.contextElement}function po(n){let e=Gf(n);if(!Ei(e))return oi(1);let t=e.getBoundingClientRect(),{width:i,height:r,$:o}=Lm(e),a=(o?Ra(t.width):t.width)/i,s=(o?Ra(t.height):t.height)/r;return(!a||!Number.isFinite(a))&&(a=1),(!s||!Number.isFinite(s))&&(s=1),{x:a,y:s}}var B1=oi(0);function Pm(n){let e=nn(n);return!wl()||!e.visualViewport?B1:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function k1(n,e,t){return e===void 0&&(e=!1),!!t&&e&&t===nn(n)}function Dr(n,e,t,i){e===void 0&&(e=!1),t===void 0&&(t=!1);let r=n.getBoundingClientRect(),o=Gf(n),a=oi(1);e&&(i?Vn(i)&&(a=po(i)):a=po(n));let s=k1(o,t,i)?Pm(o):oi(0),c=(r.left+s.x)/a.x,l=(r.top+s.y)/a.y,u=r.width/a.x,f=r.height/a.y;if(o&&i){let d=nn(o),h=Vn(i)?nn(i):i,m=d,v=bl(m);for(;v&&h!==m;){let g=po(v),p=v.getBoundingClientRect(),_=Gn(v),A=p.left+(v.clientLeft+parseFloat(_.paddingLeft))*g.x,M=p.top+(v.clientTop+parseFloat(_.paddingTop))*g.y;c*=g.x,l*=g.y,u*=g.x,f*=g.y,c+=A,l+=M,m=nn(v),v=bl(m)}}return Lr({width:u,height:f,x:c,y:l})}function _l(n,e){let t=Da(n).scrollLeft;return e?e.left+t:Dr(si(n)).left+t}function Im(n,e){let t=n.getBoundingClientRect(),i=t.left+e.scrollLeft-_l(n,t),r=t.top+e.scrollTop;return{x:i,y:r}}function z1(n){let{elements:e,rect:t,offsetParent:i,strategy:r}=n,o=r==="fixed",a=si(i),s=e?Ia(e.floating):!1;if(i===a||s&&o)return t;let c={scrollLeft:0,scrollTop:0},l=oi(1),u=oi(0),f=Ei(i);if((f||!o)&&((Ir(i)!=="body"||Pa(a))&&(c=Da(i)),f)){let h=Dr(i);l=po(i),u.x=h.x+i.clientLeft,u.y=h.y+i.clientTop}let d=a&&!f&&!o?Im(a,c):oi(0);return{width:t.width*l.x,height:t.height*l.y,x:t.x*l.x-c.scrollLeft*l.x+u.x+d.x,y:t.y*l.y-c.scrollTop*l.y+u.y+d.y}}function H1(n){return n.getClientRects?Array.from(n.getClientRects()):[]}function V1(n){let e=Da(n),t=n.ownerDocument.body,i=Hn(n.scrollWidth,n.clientWidth,t.scrollWidth,t.clientWidth),r=Hn(n.scrollHeight,n.clientHeight,t.scrollHeight,t.clientHeight),o=-e.scrollLeft+_l(n),a=-e.scrollTop;return Gn(t).direction==="rtl"&&(o+=Hn(n.clientWidth,t.clientWidth)-i),{width:i,height:r,x:o,y:a}}var G1=25;function W1(n,e,t){t===void 0&&(t="viewport");let i=t==="layoutViewport",r=nn(n),o=si(n),a=r.visualViewport,s=o.clientWidth,c=o.clientHeight,l=0,u=0;if(a){let d=!wl()||e==="fixed";i?d||(l=-a.offsetLeft,u=-a.offsetTop):(s=a.width,c=a.height,d&&(l=a.offsetLeft,u=a.offsetTop))}if(_l(o)<=0){let d=o.ownerDocument,h=d.body,m=getComputedStyle(h),v=d.compatMode==="CSS1Compat"&&parseFloat(m.marginLeft)+parseFloat(m.marginRight)||0,g=Math.abs(o.clientWidth-h.clientWidth-v),p=getComputedStyle(o).scrollbarGutter==="stable both-edges"?g/2:g;p<=G1&&(s-=p)}return{width:s,height:c,x:l,y:u}}function q1(n,e){let t=Dr(n,!0,e==="fixed"),i=t.top+n.clientTop,r=t.left+n.clientLeft,o=po(n),a=n.clientWidth*o.x,s=n.clientHeight*o.y,c=r*o.x,l=i*o.y;return{width:a,height:s,x:c,y:l}}function Tm(n,e,t){let i;if(e==="viewport"||e==="layoutViewport")i=W1(n,t,e);else if(e==="document")i=V1(si(n));else if(Vn(e))i=q1(e,t);else{let r=Pm(n);i={x:e.x-r.x,y:e.y-r.y,width:e.width,height:e.height}}return Lr(i)}function $1(n,e){let t=e.get(n);if(t)return t;let i=Ai(n,[],!1).filter(s=>Vn(s)&&Ir(s)!=="body"),r=null,o=Gn(n).position==="fixed",a=o?ji(n):n;for(;Vn(a)&&!ho(a);){let s=Gn(a),c=fo(a),l=r?r.position:o?"fixed":"";!c&&(l==="fixed"||l==="absolute"&&s.position==="static")?i=i.filter(f=>f!==a):r=s,a=ji(a)}return e.set(n,i),i}function X1(n){let{element:e,boundary:t,rootBoundary:i,strategy:r}=n,a=[...t==="clippingAncestors"?Ia(e)?[]:$1(e,this._c):[].concat(t),i],s=Tm(e,a[0],r),c=s.top,l=s.right,u=s.bottom,f=s.left;for(let d=1;d<a.length;d++){let h=Tm(e,a[d],r);c=Hn(h.top,c),l=ri(h.right,l),u=ri(h.bottom,u),f=Hn(h.left,f)}return{width:l-f,height:u-c,x:f,y:c}}function Y1(n){let{width:e,height:t}=Lm(n);return{width:e,height:t}}function Z1(n,e,t){let i=Ei(e),r=si(e),o=t==="fixed",a=Dr(n,!0,o,e),s={scrollLeft:0,scrollTop:0},c=oi(0);if((i||!o)&&((Ir(e)!=="body"||Pa(r))&&(s=Da(e)),i)){let d=Dr(e,!0,o,e);c.x=d.x+e.clientLeft,c.y=d.y+e.clientTop}!i&&r&&(c.x=_l(r));let l=r&&!i&&!o?Im(r,s):oi(0),u=a.left+s.scrollLeft-c.x-l.x,f=a.top+s.scrollTop-c.y-l.y;return{x:u,y:f,width:a.width,height:a.height}}function Vf(n){return Gn(n).position==="static"}function Rm(n,e){if(!Ei(n)||Gn(n).position==="fixed")return null;if(e)return e(n);let t=n.offsetParent;return si(n)===t&&(t=t.ownerDocument.body),t}function Dm(n,e){let t=nn(n);if(Ia(n))return t;if(!Ei(n)){let r=ji(n);for(;r&&!ho(r);){if(Vn(r)&&!Vf(r))return r;r=ji(r)}return t}let i=Rm(n,e);for(;i&&Cm(i)&&Vf(i);)i=Rm(i,e);return i&&ho(i)&&Vf(i)&&!fo(i)?t:i||Am(n)||t}var K1=async function(n){let e=this.getOffsetParent||Dm,t=this.getDimensions,i=await t(n.floating);return{reference:Z1(n.reference,await e(n.floating),n.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function J1(n){return Gn(n).direction==="rtl"}var Fa={convertOffsetParentRelativeRectToViewportRelativeRect:z1,getDocumentElement:si,getClippingRect:X1,getOffsetParent:Dm,getElementRects:K1,getClientRects:H1,getDimensions:Y1,getScale:po,isElement:Vn,isRTL:J1};function Fm(n,e){return n.x===e.x&&n.y===e.y&&n.width===e.width&&n.height===e.height}function j1(n,e,t){let i=null,r,o=si(n);function a(){var u;clearTimeout(r),(u=i)==null||u.disconnect(),i=null}function s(u,f){u===void 0&&(u=!1),f===void 0&&(f=1),a();let d=n.getBoundingClientRect(),{left:h,top:m,width:v,height:g}=d;if(u||e(),!v||!g)return;let p=La(m),_=La(o.clientWidth-(h+v)),A=La(o.clientHeight-(m+g)),M=La(h),E={rootMargin:-p+"px "+-_+"px "+-A+"px "+-M+"px",threshold:Hn(0,ri(1,f))||1},x=!0;function C(B){let D=B[0].intersectionRatio;if(!Fm(d,n.getBoundingClientRect()))return s();if(D!==f){if(!x)return s();D?s(!1,D):r=setTimeout(()=>{s(!1,1e-7)},1e3)}x=!1}try{i=new IntersectionObserver(C,{...E,root:o.ownerDocument})}catch{i=new IntersectionObserver(C,E)}i.observe(n)}let c=nn(n),l=()=>s(t);return c.addEventListener("resize",l),s(!0),()=>{c.removeEventListener("resize",l),a()}}function Nm(n,e,t,i){i===void 0&&(i={});let{ancestorScroll:r=!0,ancestorResize:o=!0,elementResize:a=typeof ResizeObserver=="function",layoutShift:s=typeof IntersectionObserver=="function",animationFrame:c=!1}=i,l=Gf(n),u=r||o?[...l?Ai(l):[],...e?Ai(e):[]]:[];u.forEach(p=>{r&&p.addEventListener("scroll",t),o&&p.addEventListener("resize",t)});let f=l&&s?j1(l,t,o):null,d=-1,h=null;a&&(h=new ResizeObserver(p=>{let[_]=p;_&&_.target===l&&h&&e&&(h.unobserve(e),cancelAnimationFrame(d),d=requestAnimationFrame(()=>{var A;(A=h)==null||A.observe(e)})),t()}),l&&!c&&h.observe(l),e&&h.observe(e));let m,v=c?Dr(n):null;c&&g();function g(){let p=Dr(n);v&&!Fm(v,p)&&t(),v=p,m=requestAnimationFrame(g)}return t(),()=>{var p;u.forEach(_=>{r&&_.removeEventListener("scroll",t),o&&_.removeEventListener("resize",t)}),f?.(),(p=h)==null||p.disconnect(),h=null,c&&cancelAnimationFrame(m)}}var Um=wm;var Om=bm,Bm=ym,Wf=_m;var km=vm;var zm=(n,e,t)=>{let i=new Map,r=t??{},o={...Fa,...r.platform,_c:i};return xm(n,e,{...r,platform:o})};function Hm(n){return Q1(n)}function qf(n){return n.assignedSlot?n.assignedSlot:n.parentNode instanceof ShadowRoot?n.parentNode.host:n.parentNode}function Q1(n){for(let e=n;e;e=qf(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=qf(n);e;e=qf(e)){if(!(e instanceof Element))continue;let t=getComputedStyle(e);if(t.display!=="contents"&&(t.position!=="static"||fo(t)||e.tagName==="BODY"))return e}return null}var Sl={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ml=n=>(...e)=>({_$litDirective$:n,values:e}),mo=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var An=Ml(class extends mo{constructor(n){if(super(n),n.type!==Sl.ATTRIBUTE||n.name!=="class"||n.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(n){return" "+Object.keys(n).filter(e=>n[e]).join(" ")+" "}update(n,[e]){if(this.st===void 0){this.st=new Set,n.strings!==void 0&&(this.nt=new Set(n.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(let i in e)e[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(e)}let t=n.element.classList;for(let i of this.st)i in e||(t.remove(i),this.st.delete(i));for(let i in e){let r=!!e[i];r===this.st.has(i)||this.nt?.has(i)||(r?(t.add(i),this.st.add(i)):(t.remove(i),this.st.delete(i)))}return kn}});function Vm(n){return n!==null&&typeof n=="object"&&"getBoundingClientRect"in n&&("contextElement"in n?n instanceof Element:!0)}var ey=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),dt=class extends Vt{constructor(){super(...arguments),this.localize=new fn(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let n=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),t=this.placement.includes("top")||this.placement.includes("bottom"),i=0,r=0,o=0,a=0,s=0,c=0,l=0,u=0;t?n.top<e.top?(i=n.left,r=n.bottom,o=n.right,a=n.bottom,s=e.left,c=e.top,l=e.right,u=e.top):(i=e.left,r=e.bottom,o=e.right,a=e.bottom,s=n.left,c=n.top,l=n.right,u=n.top):n.left<e.left?(i=n.right,r=n.top,o=e.left,a=e.top,s=n.right,c=n.bottom,l=e.left,u=e.bottom):(i=e.right,r=e.top,o=n.left,a=n.top,s=e.right,c=e.bottom,l=n.left,u=n.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${i}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${o}px`),this.style.setProperty("--hover-bridge-top-right-y",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${u}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=ey,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(n){super.updated(n),n.has("active")&&(this.active?this.start():this.stop()),n.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let n=this.getRootNode();this.anchorEl=n.getElementById(this.anchor)}else this.anchor instanceof Element||Vm(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let n=Nm(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){n();return}this.cleanup=n}async stop(){return new Promise(n=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>n())):n()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let n=[Um({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?n.push(Wf({apply:({rects:i})=>{let r=this.sync==="width"||this.sync==="both",o=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${i.reference.width}px`:"",this.popup.style.height=o?`${i.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!Vm(this.anchor)&&this.boundary==="scroll"&&(e=Ai(this.anchorEl).filter(i=>i instanceof Element)),this.flip&&n.push(Bm({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&n.push(Om({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?n.push(Wf({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:i,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${i}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&n.push(km({element:this.arrowEl,padding:this.arrowPadding}));let t=this.SUPPORTS_POPOVER?i=>Fa.getOffsetParent(i,Hm):Fa.getOffsetParent;zm(this.anchorEl,this.popup,{placement:this.placement,middleware:n,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Fa,getOffsetParent:t}}).then(({x:i,y:r,middlewareData:o,placement:a})=>{let s=this.localize.dir()==="rtl",c={top:"bottom",right:"left",bottom:"top",left:"right"}[a.split("-")[0]];if(this.setAttribute("data-current-placement",a),Object.assign(this.popup.style,{left:`${i}px`,top:`${r}px`}),this.arrow){let l=o.arrow.x,u=o.arrow.y,f="",d="",h="",m="";if(this.arrowPlacement==="start"){let v=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";f=typeof u=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",d=s?v:"",m=s?"":v}else if(this.arrowPlacement==="end"){let v=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=s?"":v,m=s?v:"",h=typeof u=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(m=typeof l=="number"?"calc(50% - var(--arrow-size-diagonal))":"",f=typeof u=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(m=typeof l=="number"?`${l}px`:"",f=typeof u=="number"?`${u}px`:"");Object.assign(this.arrowEl.style,{top:f,right:d,bottom:h,left:m,[c]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Ip)}render(){return mt`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${An({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${An({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?mt`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};dt.css=Qp;K([Zt(".popup")],dt.prototype,"popup",2);K([Zt(".arrow")],dt.prototype,"arrowEl",2);K([ce({attribute:!1,type:Boolean})],dt.prototype,"SUPPORTS_POPOVER",2);K([ce()],dt.prototype,"anchor",2);K([ce({type:Boolean,reflect:!0})],dt.prototype,"active",2);K([ce({reflect:!0})],dt.prototype,"placement",2);K([ce()],dt.prototype,"boundary",2);K([ce({type:Number})],dt.prototype,"distance",2);K([ce({type:Number})],dt.prototype,"skidding",2);K([ce({type:Boolean})],dt.prototype,"arrow",2);K([ce({attribute:"arrow-placement"})],dt.prototype,"arrowPlacement",2);K([ce({attribute:"arrow-padding",type:Number})],dt.prototype,"arrowPadding",2);K([ce({type:Boolean})],dt.prototype,"flip",2);K([ce({attribute:"flip-fallback-placements",converter:{fromAttribute:n=>n.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:n=>n.join(" ")}})],dt.prototype,"flipFallbackPlacements",2);K([ce({attribute:"flip-fallback-strategy"})],dt.prototype,"flipFallbackStrategy",2);K([ce({type:Object})],dt.prototype,"flipBoundary",2);K([ce({attribute:"flip-padding",type:Number})],dt.prototype,"flipPadding",2);K([ce({type:Boolean})],dt.prototype,"shift",2);K([ce({type:Object})],dt.prototype,"shiftBoundary",2);K([ce({attribute:"shift-padding",type:Number})],dt.prototype,"shiftPadding",2);K([ce({attribute:"auto-size"})],dt.prototype,"autoSize",2);K([ce()],dt.prototype,"sync",2);K([ce({type:Object})],dt.prototype,"autoSizeBoundary",2);K([ce({attribute:"auto-size-padding",type:Number})],dt.prototype,"autoSizePadding",2);K([ce({attribute:"hover-bridge",type:Boolean})],dt.prototype,"hoverBridge",2);dt=K([Yt("wa-popup")],dt);var Gm=vt`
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
`;var Wm=class{constructor(n,e){this.element=n,this.callback=e}start(...n){if(!!1){this.observer??(this.observer=new ResizeObserver(()=>this.check())),this.observer.observe(this.element);for(let e of n)this.observer.observe(e);this.initialCheckHandle??(this.initialCheckHandle=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()}))}}stop(){this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),this.observer?.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}};function ty(n,e){return{top:Math.round(n.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(n.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function qm(n,e){let t=e.getBoundingClientRect();return n.clientX>=t.left&&n.clientX<=t.right&&n.clientY>=t.top&&n.clientY<=t.bottom}var $f=new Set;function ny(){let n=document.documentElement.clientWidth;return Math.abs(window.innerWidth-n)}function iy(){let n=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(n)||!n?0:n}function Cl(n){if($f.add(n),!document.documentElement.classList.contains("wa-scroll-lock")){let e=ny()+iy(),t=getComputedStyle(document.documentElement).scrollbarGutter;(!t||t==="auto")&&(t="stable"),e<2&&(t=""),document.documentElement.style.setProperty("--wa-scroll-lock-gutter",t),document.documentElement.classList.add("wa-scroll-lock"),document.documentElement.style.setProperty("--wa-scroll-lock-size",`${e}px`)}}function Al(n){$f.delete(n),$f.size===0&&(document.documentElement.classList.remove("wa-scroll-lock"),document.documentElement.style.removeProperty("--wa-scroll-lock-size"))}function Xf(n,e,t="vertical",i="smooth"){let r=ty(n,e),o=r.top+e.scrollTop,a=r.left+e.scrollLeft,s=e.scrollLeft,c=e.scrollLeft+e.offsetWidth,l=e.scrollTop,u=e.scrollTop+e.offsetHeight;(t==="horizontal"||t==="both")&&(a<s?e.scrollTo({left:a,behavior:i}):a+n.clientWidth>c&&e.scrollTo({left:a-e.offsetWidth+n.clientWidth,behavior:i})),(t==="vertical"||t==="both")&&(o<l?e.scrollTo({top:o,behavior:i}):o+n.clientHeight>u&&e.scrollTo({top:o-e.offsetHeight+n.clientHeight,behavior:i}))}function $m(n){return n.split(" ").map(e=>e.trim()).filter(e=>e!=="")}var El=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};var Tl=class extends Event{constructor(n){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=n}};var Rl=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};var Ll=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};var Fr=[];function Pl(n){Na(n),Fr.push(n)}function Na(n){for(let e=Fr.length-1;e>=0;e--)if(Fr[e]===n){Fr.splice(e,1);break}}function Ua(n){return Fr.length>0&&Fr[Fr.length-1]===n}var go=class{constructor(n,...e){this.slotNames=[],this.handleSlotChange=t=>{let i=t.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=n).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(n=>{if(n.nodeType===Node.TEXT_NODE&&n.textContent.trim()!=="")return!0;if(n.nodeType===Node.ELEMENT_NODE){let e=n;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(n){return this.host.querySelector?.(`:scope > [slot="${n}"]`)!==null}test(n,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:n==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(n)}hostConnected(){let n=this.host.shadowRoot;n&&"addEventListener"in n&&n.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let n=this.host.shadowRoot;n&&"removeEventListener"in n&&n.removeEventListener("slotchange",this.handleSlotChange)}};async function Qi(n,e){n.getAnimations(),n.classList.add(e),await new Promise(i=>requestAnimationFrame(()=>i()));let t=[];for(let i of n.getAnimations())i instanceof CSSAnimation&&i.effect?.getComputedTiming().endTime!==1/0&&t.push(i.finished);await Promise.allSettled(t),n.classList.remove(e)}function Gt(n,e){let t={waitUntilFirstUpdate:!1,...e};return(i,r)=>{let{update:o}=i,a=Array.isArray(n)?n:[n];i.update=function(s){a.forEach(c=>{let l=c;if(s.has(l)){let u=s.get(l),f=this[l];u!==f&&(!t.waitUntilFirstUpdate||this.hasUpdated)&&this[r](u,f)}}),o.call(this,s)}}}var dn=n=>n??yt;var pn=class extends Vt{constructor(){super(...arguments),this.localize=new fn(this),this.hasSlotController=new go(this,"footer","header-actions","label"),this.renderedWatcher=new Wm(this,n=>this.handleRenderedChange(n)),this.open=!1,this.label="",this.placement="end",this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=n=>{n.key==="Escape"&&this.open&&Ua(this)&&(n.preventDefault(),n.stopPropagation(),this.requestClose(this.drawer))}}firstUpdated(n){super.firstUpdated(n),this.open&&(this.addOpenListeners(),this.drawer.showModal(),Cl(this),this.renderedWatcher.start(this.drawer))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),Al(this),this.removeOpenListeners()}async requestClose(n){let e=new Tl({source:n});if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0,Qi(this.drawer,"pulse");return}this.removeOpenListeners(),await Qi(this.drawer,"hide"),this.open=!1,this.drawer.close(),Al(this),this.renderedWatcher.stop();let t=this.originalTrigger;typeof t?.focus=="function"&&setTimeout(()=>t.focus()),this.dispatchEvent(new Rl)}addOpenListeners(){document.addEventListener("keydown",this.handleDocumentKeyDown),Pl(this)}removeOpenListeners(){document.removeEventListener("keydown",this.handleDocumentKeyDown),Na(this)}handleDialogCancel(n){n.preventDefault(),!this.drawer.classList.contains("hide")&&n.target===this.drawer&&Ua(this)&&this.requestClose(this.drawer)}handleDialogClick(n){let t=n.target.closest('[data-drawer="close"]');t&&(n.stopPropagation(),this.requestClose(t))}async handleDialogPointerDown(n){n.target===this.drawer&&!qm(n,this.drawer)&&(this.lightDismiss?this.requestClose(this.drawer):await Qi(this.drawer,"pulse"))}handleRenderedChange(n){if(!this.open){this.renderedWatcher.stop();return}!n&&this.drawer.open?(this.removeOpenListeners(),this.drawer.close(),Al(this)):n&&!this.drawer.open&&(this.addOpenListeners(),this.drawer.showModal(),Cl(this))}handleOpenChange(){this.open&&!this.drawer.open?this.show():this.drawer.open?(this.open=!0,this.requestClose(this.drawer)):this.open||this.renderedWatcher.stop()}async show(){let n=new El;if(this.dispatchEvent(n),n.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.drawer.showModal(),Cl(this),this.renderedWatcher.start(this.drawer),requestAnimationFrame(()=>{let e=this.querySelector("[autofocus]");e&&typeof e.focus=="function"?e.focus():this.drawer.focus()}),await Qi(this.drawer,"show"),this.dispatchEvent(new Ll)}render(){let n=!this.withoutHeader,e=this.hasSlotController.test("footer","withFooter"),t=this.label.length>0||this.hasSlotController.test("label","withLabel");return mt`
      <dialog
        part="dialog"
        aria-labelledby=${dn(n&&t?"title":void 0)}
        aria-label=${dn(!n&&this.label?this.label:void 0)}
        class=${An({drawer:!0,open:this.open,top:this.placement==="top",end:this.placement==="end",bottom:this.placement==="bottom",start:this.placement==="start"})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${n?mt`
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
                    @click="${i=>this.requestClose(i.target)}"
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

        <div part="footer" class="footer" ?hidden=${!e}>
          <slot name="footer"></slot>
        </div>
      </dialog>
    `}};pn.css=Gm;K([Zt(".drawer")],pn.prototype,"drawer",2);K([ce({type:Boolean,reflect:!0})],pn.prototype,"open",2);K([ce({reflect:!0})],pn.prototype,"label",2);K([ce({reflect:!0})],pn.prototype,"placement",2);K([ce({attribute:"without-header",type:Boolean,reflect:!0})],pn.prototype,"withoutHeader",2);K([ce({attribute:"light-dismiss",type:Boolean})],pn.prototype,"lightDismiss",2);K([ce({attribute:"with-footer",type:Boolean})],pn.prototype,"withFooter",2);K([ce({attribute:"with-label",type:Boolean})],pn.prototype,"withLabel",2);K([Gt("open",{waitUntilFirstUpdate:!0})],pn.prototype,"handleOpenChange",1);pn=K([Yt("wa-drawer")],pn);document.addEventListener("click",n=>{let e=n.target.closest("[data-drawer]");if(e instanceof Element){let[t,i]=$m(e.getAttribute("data-drawer")||"");if(t==="open"&&i?.length){let o=e.getRootNode().getElementById(i);o?.localName==="wa-drawer"?o.open=!0:console.warn(`A drawer with an ID of "${i}" could not be found in this document.`)}}}),document.addEventListener("pointerdown",()=>{});var Xm=()=>({checkValidity(n){let e=n.input,t={message:"",isValid:!0,invalidKeys:[]};if(!e)return t;let i=!0;if("checkValidity"in e&&(i=e.checkValidity()),i)return t;if(t.isValid=!1,"validationMessage"in e&&(t.message=e.validationMessage),!("validity"in e))return t.invalidKeys.push("customError"),t;for(let r in e.validity){if(r==="valid")continue;let o=r;e.validity[o]&&t.invalidKeys.push(o)}return t}});var Il=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};var ry=()=>({observedAttributes:["custom-error"],checkValidity(n){let e={message:"",isValid:!0,invalidKeys:[]};return n.customError&&(e.message=n.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),En=class extends Vt{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=n=>{n.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Il))},this.handleInteraction=n=>{let e=this.emittedEvents;e.includes(n.type)||e.push(n.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[ry()]}static get observedAttributes(){let n=new Set(super.observedAttributes||[]);for(let e of this.validators)if(e.observedAttributes)for(let t of e.observedAttributes)n.add(t);return[...n]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(n=>{this.addEventListener?.(n,this.handleInteraction)})}firstUpdated(...n){super.firstUpdated(...n),this.updateValidity()}willUpdate(n){if(!!1&&n.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),n.has("value")||n.has("disabled")||n.has("defaultValue")){let e=this.value;this.updateFormValue(e)}n.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(n),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(n){if(Array.isArray(n)){if(this.name){let e=new FormData;for(let t of n)e.append(this.name,t);this.setValue(e,e)}}else this.setValue(n,n)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(n){n?this.setAttribute("form",n):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...n){let e=n[0],t=n[1],i=n[2];i||(i=this.validationTarget),this.internals.setValidity(e,t,i||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let n=!!this.required,e=this.internals.validity.valid,t=this.hasInteracted;this.customStates.set("required",n),this.customStates.set("optional",!n),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&t),this.customStates.set("user-valid",e&&t)}setCustomValidity(n){if(!n){this.customError=null,this.setValidity({});return}this.customError=n,this.setValidity({customError:!0},n,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(n){this.disabled=n,this.updateValidity()}formStateRestoreCallback(n,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=n,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=n,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...n){let[e,t]=n;this.internals.setFormValue(e,t)}get allValidators(){let n=this.constructor.validators||[],e=this.validators||[];return[...n,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let n=this.allValidators;if(!n?.length)return;let e={customError:!!this.customError},t=this.validationTarget||this.input||void 0,i="";for(let r of n){let{isValid:o,message:a,invalidKeys:s}=r.checkValidity(this);o||(i||(i=a),s?.length>=0&&s.forEach(c=>e[c]=!0))}i||(i=this.validationMessage),this.setValidity(e,i,t)}};En.formAssociated=!0;K([ce({reflect:!0})],En.prototype,"name",2);K([ce({type:Boolean})],En.prototype,"disabled",2);K([ce({state:!0,attribute:!1})],En.prototype,"valueHasChanged",2);K([ce({state:!0,attribute:!1})],En.prototype,"hasInteracted",2);K([ce({attribute:"custom-error",reflect:!0})],En.prototype,"customError",2);K([ce({attribute:!1,state:!0,type:Object})],En.prototype,"validity",1);var Ym={small:"s",medium:"m",large:"l"},Zm=new Set;function xo(n,e){e in Ym&&!Zm.has(`${n}:${e}`)&&(Zm.add(`${n}:${e}`),console.warn(`[${n}] size="${e}" is deprecated. Use size="${Ym[e]}" instead. The long-form value will be removed in the next major version.`))}var vo=vt`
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
`;var Km=vt`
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
`;var Dl=vt`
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
`;var jm=Symbol.for(""),oy=n=>{if(n?.r===jm)return n?._$litStatic$};var Yf=(n,...e)=>({_$litStatic$:e.reduce((t,i,r)=>t+(o=>{if(o._$litStatic$!==void 0)return o._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${o}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+n[r+1],n[0]),r:jm}),Jm=new Map,Zf=n=>(e,...t)=>{let i=t.length,r,o,a=[],s=[],c,l=0,u=!1;for(;l<i;){for(c=e[l];l<i&&(o=t[l],(r=oy(o))!==void 0);)c+=r+e[++l],u=!0;l!==i&&s.push(o),a.push(c),l++}if(l===i&&a.push(e[i]),u){let f=a.join("$$lit$$");(e=Jm.get(f))===void 0&&(a.raw=a,Jm.set(f,e=a)),t=s}return n(e,...t)},Fl=Zf(mt),cT=Zf(Xp),uT=Zf(Yp);var tt=class extends En{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new go(this,"[default]","start","end"),this.localize=new fn(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Xm()]}handleSizeChange(){xo(this.localName,this.size)}constructLightDOMButton(){let n=document.createElement("button");for(let e of this.attributes)e.name!=="style"&&n.setAttribute(e.name,e.value);return n.type=this.type,n.style.position="absolute !important",n.style.width="0 !important",n.style.height="0 !important",n.style.clipPath="inset(50%) !important",n.style.overflow="hidden !important",n.style.whiteSpace="nowrap !important",this.name&&(n.name=this.name),n.value=this.value||"",n}handleClick(n){if(this.disabled||this.loading){n.preventDefault(),n.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let t=!1,i=()=>{if(t||(t=!0,window.removeEventListener("click",r),n.defaultPrevented))return;let o=this.constructLightDOMButton();this.parentElement?.append(o),o.click(),o.remove()},r=o=>{o===n&&i()};window.addEventListener("click",r),setTimeout(i)}handleInvalid(){this.dispatchEvent(new Il)}handleLabelSlotChange(){let n=this.labelSlot.assignedNodes({flatten:!0}),e=!1,t=!1,i=!1,r=!1;[...n].forEach(o=>{if(o.nodeType===Node.ELEMENT_NODE){let a=o;a.localName==="wa-icon"?(t=!0,e||(e=a.label!==void 0)):r=!0}else o.nodeType===Node.TEXT_NODE&&(o.textContent?.trim()||"").length>0&&(i=!0)}),this.isIconButton=t&&!i&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...n){}click(){this.button.click()}focus(n){this.button.focus(n)}blur(){this.button.blur()}render(){let n=this.isLink(),e=n?Yf`a`:Yf`button`;return Fl`
      <${e}
        part="base button"
        class=${An({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${dn(n?void 0:this.disabled)}
        type=${dn(n?void 0:this.type)}
        title=${this.title}
        name=${dn(n?void 0:this.name)}
        value=${dn(n?void 0:this.value)}
        href=${dn(n?this.href:void 0)}
        target=${dn(n?this.target:void 0)}
        download=${dn(n?this.download:void 0)}
        rel=${dn(n&&this.rel?this.rel:void 0)}
        role=${dn(n?void 0:"button")}
        aria-disabled=${dn(n&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Fl`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Fl`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};tt.shadowRootOptions={...En.shadowRootOptions,delegatesFocus:!0};tt.css=[Km,Dl,vo];K([Zt(".button")],tt.prototype,"button",2);K([Zt("slot:not([name])")],tt.prototype,"labelSlot",2);K([zn()],tt.prototype,"invalid",2);K([zn()],tt.prototype,"isIconButton",2);K([ce()],tt.prototype,"title",2);K([ce({reflect:!0})],tt.prototype,"variant",2);K([ce({reflect:!0})],tt.prototype,"appearance",2);K([ce({reflect:!0})],tt.prototype,"size",2);K([Gt("size")],tt.prototype,"handleSizeChange",1);K([ce({attribute:"with-caret",type:Boolean,reflect:!0})],tt.prototype,"withCaret",2);K([ce({attribute:"with-start",type:Boolean})],tt.prototype,"withStart",2);K([ce({attribute:"with-end",type:Boolean})],tt.prototype,"withEnd",2);K([ce({type:Boolean})],tt.prototype,"disabled",2);K([ce({type:Boolean,reflect:!0})],tt.prototype,"loading",2);K([ce({type:Boolean,reflect:!0})],tt.prototype,"pill",2);K([ce()],tt.prototype,"type",2);K([ce({reflect:!0})],tt.prototype,"name",2);K([ce({reflect:!0})],tt.prototype,"value",2);K([ce({reflect:!0})],tt.prototype,"href",2);K([ce()],tt.prototype,"target",2);K([ce()],tt.prototype,"rel",2);K([ce()],tt.prototype,"download",2);K([ce({attribute:"formaction"})],tt.prototype,"formAction",2);K([ce({attribute:"formenctype"})],tt.prototype,"formEnctype",2);K([ce({attribute:"formmethod"})],tt.prototype,"formMethod",2);K([ce({attribute:"formnovalidate",type:Boolean})],tt.prototype,"formNoValidate",2);K([ce({attribute:"formtarget"})],tt.prototype,"formTarget",2);K([Gt("disabled",{waitUntilFirstUpdate:!0})],tt.prototype,"handleDisabledChange",1);K([Gt("href")],tt.prototype,"handleHrefChange",1);K([Gt("loading",{waitUntilFirstUpdate:!0})],tt.prototype,"handleLoadingChange",1);tt=K([Yt("wa-button")],tt);tt.disableWarning?.("change-in-update");var Qm=vt`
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
`;var Kf=class extends Vt{constructor(){super(...arguments),this.localize=new fn(this)}render(){return mt`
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
    `}};Kf.css=Qm;Kf=K([Yt("wa-spinner")],Kf);var eg=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};var tg=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};var ng=vt`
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
`;var Jf="",jf="";function Nr(){return Jf||(Jf=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Jf}function Nl(){return jf||(jf=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),jf}var ay="",Qf="";function ig(){return ay.replace(/\/$/,"")}function sy(n){Qf=n}function rg(){if(!Qf){let n=document.querySelector("[data-fa-kit-code]");n&&sy(n.getAttribute("data-fa-kit-code")||"")}return Qf}var og="7.3.0";function ed(n,e,t){let i="solid";return e==="chisel"&&(i="chisel-regular"),e==="etch"&&(i="etch-solid"),e==="graphite"&&(i="graphite-thin"),e==="jelly"&&(i="jelly-regular",t==="duo-regular"&&(i="jelly-duo-regular"),t==="fill-regular"&&(i="jelly-fill-regular")),e==="jelly-duo"&&(i="jelly-duo-regular"),e==="jelly-fill"&&(i="jelly-fill-regular"),e==="notdog"&&(t==="solid"&&(i="notdog-solid"),t==="duo-solid"&&(i="notdog-duo-solid")),e==="notdog-duo"&&(i="notdog-duo-solid"),e==="slab"&&((t==="solid"||t==="regular")&&(i="slab-regular"),t==="press-regular"&&(i="slab-press-regular")),e==="slab-press"&&(i="slab-press-regular"),e==="slab-duo"&&(i="slab-duo-regular"),e==="slab-press-duo"&&(i="slab-press-duo-regular"),e==="thumbprint"&&(i="thumbprint-light"),e==="utility"&&(i="utility-semibold"),e==="utility-duo"&&(i="utility-duo-semibold"),e==="utility-fill"&&(i="utility-fill-semibold"),e==="whiteboard"&&(i="whiteboard-semibold"),e==="mosaic"&&(i="mosaic-solid"),e==="pixel"&&(i="pixel-regular"),e==="vellum"&&(i="vellum-solid"),e==="classic"&&(t==="thin"&&(i="thin"),t==="light"&&(i="light"),t==="regular"&&(i="regular"),t==="solid"&&(i="solid")),e==="duotone"&&(t==="thin"&&(i="duotone-thin"),t==="light"&&(i="duotone-light"),t==="regular"&&(i="duotone-regular"),t==="solid"&&(i="duotone")),e==="sharp"&&(t==="thin"&&(i="sharp-thin"),t==="light"&&(i="sharp-light"),t==="regular"&&(i="sharp-regular"),t==="solid"&&(i="sharp-solid")),e==="sharp-duotone"&&(t==="thin"&&(i="sharp-duotone-thin"),t==="light"&&(i="sharp-duotone-light"),t==="regular"&&(i="sharp-duotone-regular"),t==="solid"&&(i="sharp-duotone-solid")),e==="brands"&&(i="brands"),i}function ly(n,e,t){let i=ed(n,e,t),r=ig();if(r)return`${r}/${i}/${n}.svg`;let o=rg();return o.length>0?`https://ka-p.fontawesome.com/releases/v${og}/svgs/${i}/${n}.svg?token=${encodeURIComponent(o)}`:`https://ka-f.fontawesome.com/releases/v${og}/svgs/${i}/${n}.svg`}var cy={name:"default",resolver:(n,e,t)=>ly(n,e||Nr(),t||Nl()),mutator:(n,e)=>{if(n.hasAttribute("fill")||n.setAttribute("fill","currentColor"),e&&!n.hasAttribute("data-duotone-initialized")){let t=e.family||Nr(),{variant:i}=e;if(t==="duotone"||t==="sharp-duotone"||t==="notdog-duo"||t==="notdog"&&i==="duo-solid"||t==="jelly-duo"||t==="jelly"&&i==="duo-regular"||t==="utility-duo"||t==="slab-duo"||t==="slab-press-duo"||t==="thumbprint"){let r=[...n.querySelectorAll("path")],o=r.find(s=>!s.hasAttribute("opacity")),a=r.find(s=>s.hasAttribute("opacity"));if(!o||!a)return;if(o.setAttribute("data-duotone-primary",""),a.setAttribute("data-duotone-secondary",""),e.swapOpacity&&o&&a){let s=a.getAttribute("opacity")||"0.4";o.style.setProperty("--path-opacity",s),a.style.setProperty("--path-opacity","1")}n.setAttribute("data-duotone-initialized","")}}}},ag=cy;var sg={};function uy(n){return`data:image/svg+xml,${encodeURIComponent(n)}`}var Ul={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},lg=new Map,fy={name:"system",resolver:(n,e="classic",t="solid")=>{let i=s=>{let c=s?.[t]?.[n]??(Ul[t]??Ul.solid)[n]??Ul.regular[n]??Ul.regular["circle-question"];return c?uy(c):""},r=ed(n,Nr(),Nl()),o=sg[r];if(!o)return i();let a=lg.get(r);return a||(a=o().then(s=>s.default,()=>{}),lg.set(r,a)),a.then(i)},mutator:n=>{n.hasAttribute("fill")||n.setAttribute("fill","currentColor")}},cg=fy;var dy=[ag,cg],ug=new Set;function fg(n){ug.add(n)}function dg(n){ug.delete(n)}function Ol(n){return dy.find(e=>e.name===n)}var{I:c5}=Jp;var hg=(n,e)=>e===void 0?n?._$litType$!==void 0:n?._$litType$===e;var Oa=Symbol(),Bl=Symbol(),td,nd=new Map,Ut=class extends Vt{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(n,e)=>{let t;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=mt`<svg part="svg">
        <use part="use" href="${n}"></use>
      </svg>`,await this.updateComplete;let i=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(i,this),this.svg}try{if(t=await fetch(n,{mode:"cors"}),!t.ok)return t.status===410?Oa:Bl}catch{return Bl}try{let i=document.createElement("div");i.innerHTML=await t.text();let r=i.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Oa;td||(td=new DOMParser);let a=td.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return a?(a.part.add("svg"),document.adoptNode(a)):Oa}catch{return Oa}}}connectedCallback(){super.connectedCallback(),fg(this)}firstUpdated(n){super.firstUpdated(n),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),dg(this)}async getIconSource(){let n=Ol(this.library),e=this.family||Nr();if(this.name&&n){let t=this.canvas==="auto"||this.autoWidth,i;try{i=await n.resolver(this.name,e,this.variant,t)}catch{i=void 0}return{url:i,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:n,fromLibrary:e}=await this.getIconSource(),t=e?Ol(this.library):void 0;if(!n){this.svg=null;return}let i=nd.get(n);i||(i=this.resolveIcon(n,t),nd.set(n,i));let r=await i;r===Bl&&nd.delete(n);let o=await this.getIconSource();if(n===o.url){if(hg(r)){this.svg=r;return}switch(r){case Bl:case Oa:this.svg=null,this.dispatchEvent(new eg);break;default:this.svg=r.cloneNode(!0),t?.mutator?.(this.svg,this),this.dispatchEvent(new tg)}}}willUpdate(n){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(n)}updated(n){super.updated(n);let e=Ol(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let t=this.shadowRoot?.querySelector("svg");t&&e?.mutator?.(t,this)}render(){return this.hasUpdated?this.svg:mt`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Ut.css=ng;K([zn()],Ut.prototype,"svg",2);K([ce({reflect:!0})],Ut.prototype,"name",2);K([ce({reflect:!0})],Ut.prototype,"family",2);K([ce({reflect:!0})],Ut.prototype,"variant",2);K([ce({reflect:!0})],Ut.prototype,"canvas",2);K([ce({attribute:"auto-width",type:Boolean,reflect:!0})],Ut.prototype,"autoWidth",2);K([ce({attribute:"swap-opacity",type:Boolean,reflect:!0})],Ut.prototype,"swapOpacity",2);K([ce()],Ut.prototype,"src",2);K([ce()],Ut.prototype,"label",2);K([ce({reflect:!0})],Ut.prototype,"library",2);K([ce({type:Number,reflect:!0})],Ut.prototype,"rotate",2);K([ce({type:String,reflect:!0})],Ut.prototype,"flip",2);K([ce({type:String,reflect:!0})],Ut.prototype,"animation",2);K([Gt("label")],Ut.prototype,"handleLabelChange",1);K([Gt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Ut.prototype,"setIcon",1);Ut=K([Yt("wa-icon")],Ut);var pg=vt`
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
`;var mg=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};var gg=(n={})=>{let{validationElement:e,validationProperty:t}=n;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),t||(t="value");let i={observedAttributes:["required"],message:e?.validationMessage,checkValidity(r){let o={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[t]&&(o.message=typeof i.message=="function"?i.message(r):i.message||"",o.isValid=!1,o.invalidKeys.push("valueMissing")),o}};return i};var xg=vt`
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
`;function id(n,e){return new Promise(t=>{function i(r){r.target===n&&(n.removeEventListener(e,i),t())}n.addEventListener(e,i)})}var Ba=class extends mo{constructor(e){if(super(e),this.it=yt,e.type!==Sl.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===yt||e==null)return this._t=void 0,this.it=e;if(e===kn)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};Ba.directiveName="unsafeHTML",Ba.resultType=1;var vg=Ml(Ba);var Qe=class extends En{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new go(this,"hint","label"),this.localize=new fn(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=n=>mt`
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
          data-value=${n.value}
          @wa-remove=${e=>this.handleTagRemove(e,n)}
        >
          ${n.label}
        </wa-tag>
      `,this.handleDocumentFocusIn=n=>{let e=n.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=n=>{let e=n.target,t=e.closest('[part~="clear-button"]')!==null,i=e.closest("wa-button")!==null;if(!(t||i)){if(n.key==="Escape"&&this.open&&Ua(this)&&(n.preventDefault(),n.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),n.key==="Enter"||n.key===" "&&this.typeToSelectString===""){if(n.preventDefault(),n.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(n.key)){let r=this.getAllOptions(),o=r.indexOf(this.currentOption),a=Math.max(0,o);if(n.preventDefault(),!this.open&&(this.show(),this.currentOption))return;n.key==="ArrowDown"?(a=o+1,a>r.length-1&&(a=0)):n.key==="ArrowUp"?(a=o-1,a<0&&(a=r.length-1)):n.key==="Home"?a=0:n.key==="End"&&(a=r.length-1),this.setCurrentOption(r[a])}if(n.key?.length===1||n.key==="Backspace"){let r=this.getAllOptions();if(n.metaKey||n.ctrlKey||n.altKey)return;if(!this.open){if(n.key==="Backspace")return;this.show()}n.stopPropagation(),n.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),n.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=n.key.toLowerCase();for(let o of r)if(o.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(o);break}}}},this.handleDocumentMouseDown=n=>{let e=n.composedPath();this&&!e.includes(this)&&this.hide()}}static get validators(){let n=[gg({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...n]}get validationTarget(){return this.valueInput}set defaultValue(n){this._defaultValue=this.convertDefaultValue(n)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(n,e){return n==null&&e==null?!0:n==null||e==null||n.length!==e.length?!1:n.every((t,i)=>t===e[i])}convertDefaultValue(n){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(n)&&(n=n[0]),n}set value(n){let e=this.value;n instanceof FormData&&(n=n.getAll(this.name)),n!=null&&!Array.isArray(n)&&(n=[n]);let t=this._value;this._value=n??null,this.rawValuesEqual(t,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",e))}get value(){let n=this._value??this.defaultValue??null;n!=null&&(n=Array.isArray(n)?n:[n]),this.optionValues=new Set(this.getAllOptions().filter(t=>!t.disabled).map(t=>t.value));let e=n;return n!=null&&(e=n.filter(t=>this.optionValues.has(t)),e=this.multiple?e:e[0],e=e??null),e}handleSizeChange(){xo(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let e=this.getAllOptions().filter(t=>t.hasAttribute("selected")||t.defaultSelected);if(e.length>0){let t=e.map(i=>i.value);this._defaultValue=this.multiple?t:t[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Pl(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Na(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(n){n.preventDefault()}handleComboboxMouseDown(n){let t=n.composedPath().some(i=>i instanceof Element&&i.tagName.toLowerCase()==="wa-button");this.disabled||t||(n.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(n){n.stopPropagation(),this.handleDocumentKeyDown(n)}handleClearClick(n){n.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new mg),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(n){n.stopPropagation(),n.preventDefault()}handleOptionClick(n){let t=n.target.closest("wa-option");t&&!t.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(t):this.setSelectedOptions(t),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let n=this.getAllOptions();this.updateDefaultValue();let e=this.value;if(e==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(e)||(e=[e]);let t=n.filter(i=>e.includes(i.value));this.setSelectedOptions(t)}handleTagRemove(n,e){if(n.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let t=e;if(!t){let i=n.target.closest("wa-tag[data-value]");if(i){let r=i.dataset.value;t=this.selectedOptions.find(o=>o.value===r)}}t&&(this.toggleOptionSelection(t,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(n){this.getAllOptions().forEach(t=>{t.current=!1,t.tabIndex=-1}),n&&(this.currentOption=n,n.current=!0,n.tabIndex=0,n.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Xf(n,this.listbox,"vertical","auto"))}setSelectedOptions(n){let e=this.getAllOptions(),t=Array.isArray(n)?n:[n];e.forEach(i=>{t.includes(i)||(i.selected=!1)}),t.length&&t.forEach(i=>i.selected=!0),this.selectionChanged()}toggleOptionSelection(n,e){e===!0||e===!1?n.selected=e:n.selected=!n.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions().filter(a=>{if(!this.hasInteracted&&!this.valueHasChanged){let s=this.defaultValue,c=Array.isArray(s)?s:[s];return a.hasAttribute("selected")||a.defaultSelected||a.selected||c?.includes(a.value)}return a.selected}),t=new Set(e.map(a=>a.value));for(let a of this.selectionOrder.keys())t.has(a)||this.selectionOrder.delete(a);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let a of e)this.selectionOrder.has(a.value)||this.selectionOrder.set(a.value,r++);this.selectedOptions=e.sort((a,s)=>{let c=this.selectionOrder.get(a.value)??0,l=this.selectionOrder.get(s.value)??0;return c-l});let o=new Set(this.selectedOptions.map(a=>a.value));if(o.size>0||this._value){let a=this._value;if(this._value==null){let s=this.defaultValue??[];this._value=Array.isArray(s)?s:[s]}this._value=this._value?.filter(s=>!this.optionValues?.has(s))??null,this._value?.unshift(...o),this.requestUpdate("value",a)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let a=this.selectedOptions[0];this.displayLabel=a?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((n,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let t=this.getTag(n,e);return t?typeof t=="string"?vg(t):t:null}else if(e===this.maxOptionsVisible)return mt`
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
            >+${this.selectedOptions.length-e}</wa-tag
          >
        `;return null})}updated(n){super.updated(n),(n.has("value")||n.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let n=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value],t=n.filter(i=>e.includes(i.value));this.setSelectedOptions(t),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let n=new El;if(this.dispatchEvent(n),n.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Qi(this.popup.popup,"show"),this.currentOption&&Xf(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Ll)}else{let n=new Tl;if(this.dispatchEvent(n),n.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Qi(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Rl)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,id(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,id(this,"wa-after-hide")}focus(n){this.displayInput.focus(n)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let n=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),t=this.label?!0:!!n,i=this.hint?!0:!!e,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return mt`
      <div
        part="form-control"
        class=${An({"form-control":!0,"form-control-has-label":t})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${An({label:!0,"has-label":t})}
          aria-hidden=${t?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${An({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
              ${this.multiple&&this.hasUpdated?mt`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${r?mt`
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
          class=${An({"has-slotted":i})}
          aria-hidden=${i?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};Qe.css=[pg,xg,vo];K([Zt(".select")],Qe.prototype,"popup",2);K([Zt(".combobox")],Qe.prototype,"combobox",2);K([Zt(".display-input")],Qe.prototype,"displayInput",2);K([Zt(".value-input")],Qe.prototype,"valueInput",2);K([Zt(".listbox")],Qe.prototype,"listbox",2);K([zn()],Qe.prototype,"displayLabel",2);K([zn()],Qe.prototype,"currentOption",2);K([zn()],Qe.prototype,"selectedOptions",2);K([ce({reflect:!0})],Qe.prototype,"name",2);K([ce({attribute:!1})],Qe.prototype,"defaultValue",1);K([ce({attribute:"value",reflect:!1})],Qe.prototype,"value",1);K([ce({reflect:!0})],Qe.prototype,"size",2);K([Gt("size")],Qe.prototype,"handleSizeChange",1);K([ce()],Qe.prototype,"placeholder",2);K([ce({type:Boolean,reflect:!0})],Qe.prototype,"multiple",2);K([ce({attribute:"max-options-visible",type:Number})],Qe.prototype,"maxOptionsVisible",2);K([ce({type:Boolean})],Qe.prototype,"disabled",2);K([ce({attribute:"with-clear",type:Boolean})],Qe.prototype,"withClear",2);K([ce({type:Boolean,reflect:!0})],Qe.prototype,"open",2);K([ce({reflect:!0})],Qe.prototype,"appearance",2);K([ce({type:Boolean,reflect:!0})],Qe.prototype,"pill",2);K([ce()],Qe.prototype,"label",2);K([ce({reflect:!0})],Qe.prototype,"placement",2);K([ce({attribute:"hint"})],Qe.prototype,"hint",2);K([ce({attribute:"with-label",type:Boolean})],Qe.prototype,"withLabel",2);K([ce({attribute:"with-hint",type:Boolean})],Qe.prototype,"withHint",2);K([ce({type:Boolean,reflect:!0})],Qe.prototype,"required",2);K([ce({attribute:!1})],Qe.prototype,"getTag",2);K([Gt("disabled",{waitUntilFirstUpdate:!0})],Qe.prototype,"handleDisabledChange",1);K([Gt("value",{waitUntilFirstUpdate:!0})],Qe.prototype,"handleValueChange",1);K([Gt("open",{waitUntilFirstUpdate:!0})],Qe.prototype,"handleOpenChange",1);Qe=K([Yt("wa-select")],Qe);Qe.disableWarning?.("change-in-update");var yg=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};var wg=vt`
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
`;var Ti=class extends Vt{constructor(){super(...arguments),this.localize=new fn(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){xo(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new yg)}render(){return mt`
      <slot part="content" class="content"></slot>

      ${this.withRemove?mt`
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
    `}};Ti.css=[wg,Dl,vo];K([ce({reflect:!0})],Ti.prototype,"variant",2);K([ce({reflect:!0})],Ti.prototype,"appearance",2);K([ce({reflect:!0})],Ti.prototype,"size",2);K([Gt("size")],Ti.prototype,"handleSizeChange",1);K([ce({type:Boolean,reflect:!0})],Ti.prototype,"pill",2);K([ce({attribute:"with-remove",type:Boolean})],Ti.prototype,"withRemove",2);Ti=K([Yt("wa-tag")],Ti);var bg=vt`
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
`;function ka(n,e=0){if(!n||!globalThis.Node)return"";if(typeof n[Symbol.iterator]=="function")return(Array.isArray(n)?n:[...n]).map(r=>ka(r,--e)).join("");let t=n;if(t.nodeType===Node.TEXT_NODE)return t.textContent??"";if(t.nodeType===Node.ELEMENT_NODE){let i=t;if(i.hasAttribute("slot")||i.matches("style, script"))return"";if(i instanceof HTMLSlotElement){let r=i.assignedNodes({flatten:!0});if(r.length>0)return ka(r,--e)}return e>-1?ka(i,--e):i.textContent??""}return t.hasChildNodes()?ka(t.childNodes,--e):""}var Wn=class extends Vt{constructor(){super(...arguments),this.localize=new fn(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=n=>{n.type==="mouseenter"?this.customStates.set("hover",!0):n.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(n){let e=this._label;this._label=n||"",this._label!==e&&this.requestUpdate("label",e)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let n=this.closest("wa-select, wa-combobox");n&&customElements.whenDefined(n.localName).then(()=>n.handleDefaultSlotChange?.())}willUpdate(n){n.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(n)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let n=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",n)}}updated(n){n.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),n.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),n.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),n.has("current")&&this.customStates.set("current",this.current),super.updated(n)}async firstUpdated(n){if(super.firstUpdated(n),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let e=this.closest("wa-select, wa-combobox");e&&!e.hasInteracted&&(await customElements.whenDefined(e?.localName),await e.updateComplete,e.selectionChanged?.())}}updateDefaultLabel(){let n=this.cachedDefaultLabel;this.cachedDefaultLabel=ka(this).trim(),this.isDefaultLabelDirty=!1;let e=this.cachedDefaultLabel!==n;return!this._label&&e&&this.requestUpdate("label",n),e}render(){let n=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),yt):mt`
      ${n?mt`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:mt`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};Wn.css=bg;K([Zt(".label")],Wn.prototype,"defaultSlot",2);K([zn()],Wn.prototype,"current",2);K([ce({reflect:!0})],Wn.prototype,"value",2);K([ce({type:Boolean})],Wn.prototype,"disabled",2);K([ce({type:Boolean,attribute:!1})],Wn.prototype,"selected",2);K([ce({type:Boolean,attribute:"selected"})],Wn.prototype,"defaultSelected",2);K([ce()],Wn.prototype,"label",1);Wn=K([Yt("wa-option")],Wn);var _g={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Sg=([n,e,t])=>{let i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(r=>{i.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{let o=Sg(r);i.appendChild(o)}),i},rd=(n,e={})=>{let i={..._g,...e};return Sg(["svg",i,n])};var kl=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var od=[["path",{d:"M5 12h14"}]];var ad=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var sd=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var ld=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var cd=[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2"}]];var ud=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var o0=0,Hd=1,a0=2;var bs=1,s0=2,Ko=3,fr=0,ln=1,Fn=2,Gr=0,Jo=1,Vd=2,Gd=3,Wd=4,l0=5;var Wr=100,c0=101,u0=102,f0=103,d0=104,h0=200,p0=201,m0=202,g0=203,qd=204,$d=205,x0=206,v0=207,y0=208,w0=209,b0=210,_0=211,S0=212,M0=213,C0=214,gc=0,xc=1,vc=2,Bo=3,yc=4,wc=5,bc=6,_c=7,Xd=0,A0=1,E0=2,fi=0,Yd=1,Zd=2,Kd=3,Jd=4,jd=5,Qd=6,eh=7;var th=300,qr=301,jo=302,Kc=303,Jc=304,Sc=1e3,ci=1001,Mc=1002,Bt=1003,T0=1004;var _s=1005;var on=1006,jc=1007;var Kn=1008;var _n=1009,nh=1010,ih=1011,Qo=1012,Qc=1013,Jn=1014,Nn=1015,jn=1016,eu=1017,tu=1018,$r=1020,rh=35902,oh=35899,ah=1021,sh=1022,Qn=1023,Oi=1026,zi=1027,nu=1028,iu=1029,dr=1030,ru=1031;var ou=1033,Ss=33776,Ms=33777,Cs=33778,As=33779,au=35840,su=35841,lu=35842,cu=35843,uu=36196,fu=37492,du=37496,hu=37488,pu=37489,Es=37490,mu=37491,gu=37808,xu=37809,vu=37810,yu=37811,wu=37812,bu=37813,_u=37814,Su=37815,Mu=37816,Cu=37817,Au=37818,Eu=37819,Tu=37820,Ru=37821,Lu=36492,Pu=36494,Iu=36495,Du=36283,Fu=36284,Ts=36285,Nu=36286;var Za=2300,Cc=2301,hc=2302,Fd=2303,Nd=2400,Ud=2401,Od=2402;var R0=3200;var lh=0,L0=1,Hi="",jt="srgb",Ka="srgb-linear",Ja="linear",ft="srgb";var pc=7680;var P0=519,I0=512,D0=513,F0=514,ch=515,N0=516,U0=517,uh=518,fh=519,dh=35044,hh=35048;var ph="300 es",Rn=2e3,ja=2001;function hy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function py(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function O0(){let n=ko("canvas");return n.style.display="block",n}var Mg={},zo=null;function Qa(...n){let e="THREE."+n.shift();zo?zo("log",e,...n):console.log(e,...n)}function B0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=B0(n);let e="THREE."+n.shift();if(zo)zo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function He(...n){n=B0(n);let e="THREE."+n.shift();if(zo)zo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xa(...n){let e=n.join(" ");e in Mg||(Mg[e]=!0,Ue(...n))}function k0(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var z0={[gc]:gc,[vc]:bc,[yc]:yc,[Bo]:wc,[xc]:xc,[bc]:vc,[_c]:_c,[wc]:Bo},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cg=1234567,Uo=Math.PI/180,Ho=180/Math.PI;function hr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function mh(n,e){return(n%e+e)%e}function my(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function gy(n,e,t){return n!==e?(t-n)/(e-n):0}function Ya(n,e,t){return(1-t)*n+t*e}function xy(n,e,t,i){return Ya(n,e,1-Math.exp(-t*i))}function vy(n,e=1){return e-Math.abs(mh(n,e*2)-e)}function yy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function wy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function by(n,e){return n+Math.floor(Math.random()*(e-n+1))}function _y(n,e){return n+Math.random()*(e-n)}function Sy(n){return n*(.5-Math.random())}function My(n){n!==void 0&&(Cg=n);let e=Cg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cy(n){return n*Uo}function Ay(n){return n*Ho}function Ey(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ty(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ry(n,e,t,i,r){let o=Math.cos,a=Math.sin,s=o(t/2),c=a(t/2),l=o((e+i)/2),u=a((e+i)/2),f=o((e-i)/2),d=a((e-i)/2),h=o((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(s*u,c*f,c*d,s*l);break;case"YZY":n.set(c*d,s*u,c*f,s*l);break;case"ZXZ":n.set(c*f,c*d,s*u,s*l);break;case"XZX":n.set(s*u,c*m,c*h,s*l);break;case"YXY":n.set(c*h,s*u,c*m,s*l);break;case"ZYZ":n.set(c*m,c*h,s*u,s*l);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Uu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xh(n,e){if(e.constructor===Float32Array)return n;let t=Uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vh(n,e){if(e.constructor===Float32Array)return n;let t=Uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var yh={DEG2RAD:Uo,RAD2DEG:Ho,generateUUID:hr,clamp:$e,euclideanModulo:mh,mapLinear:my,inverseLerp:gy,lerp:Ya,damp:xy,pingpong:vy,smoothstep:yy,smootherstep:wy,randInt:by,randFloat:_y,randFloatSpread:Sy,seededRandom:My,degToRad:Cy,radToDeg:Ay,isPowerOfTwo:Ey,ceilPowerOfTwo:Ty,floorPowerOfTwo:gh,setQuaternionFromProperEuler:Ry,normalize:vh,denormalize:xh},Mh=class Mh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*i-a*r+e.x,this.y=o*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;var Ye=Mh,Pn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,a,s){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3],d=o[a+0],h=o[a+1],m=o[a+2],v=o[a+3];if(f!==v||c!==d||l!==h||u!==m){let g=c*d+l*h+u*m+f*v;g<0&&(d=-d,h=-h,m=-m,v=-v,g=-g);let p=1-s;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);p=Math.sin(p*_)/A,s=Math.sin(s*_)/A,c=c*p+d*s,l=l*p+h*s,u=u*p+m*s,f=f*p+v*s}else{c=c*p+d*s,l=l*p+h*s,u=u*p+m*s,f=f*p+v*s;let _=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=_,l*=_,u*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,o,a){let s=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=o[a],d=o[a+1],h=o[a+2],m=o[a+3];return e[t]=s*m+u*f+c*h-l*d,e[t+1]=c*m+u*d+l*f-s*h,e[t+2]=l*m+u*h+s*d-c*f,e[t+3]=u*m-s*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,a=e._order,s=Math.cos,c=Math.sin,l=s(i/2),u=s(r/2),f=s(o/2),d=c(i/2),h=c(r/2),m=c(o/2);switch(a){case"XYZ":this._x=d*u*f+l*h*m,this._y=l*h*f-d*u*m,this._z=l*u*m+d*h*f,this._w=l*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+l*h*m,this._y=l*h*f-d*u*m,this._z=l*u*m-d*h*f,this._w=l*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-l*h*m,this._y=l*h*f+d*u*m,this._z=l*u*m+d*h*f,this._w=l*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-l*h*m,this._y=l*h*f+d*u*m,this._z=l*u*m-d*h*f,this._w=l*u*f+d*h*m;break;case"YZX":this._x=d*u*f+l*h*m,this._y=l*h*f+d*u*m,this._z=l*u*m-d*h*f,this._w=l*u*f-d*h*m;break;case"XZY":this._x=d*u*f-l*h*m,this._y=l*h*f-d*u*m,this._z=l*u*m+d*h*f,this._w=l*u*f+d*h*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],a=t[1],s=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=i+s+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(o-l)*h,this._z=(a-r)*h}else if(i>s&&i>f){let h=2*Math.sqrt(1+i-s-f);this._w=(u-c)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(o+l)/h}else if(s>f){let h=2*Math.sqrt(1+s-i-f);this._w=(o-l)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-i-s);this._w=(a-r)/h,this._x=(o+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,a=e._w,s=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*s+r*l-o*c,this._y=r*u+a*c+o*s-i*l,this._z=o*u+a*l+i*c-r*s,this._w=a*u-i*s-r*c-o*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,o=e._z,a=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,o=-o,a=-a,s=-s);let c=1-t;if(s<.9995){let l=Math.acos(s),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+o*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+o*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ch=class Ch{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ag.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ag.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,a=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*a,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*a,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,a=e.y,s=e.z,c=e.w,l=2*(a*r-s*i),u=2*(s*t-o*r),f=2*(o*i-a*t);return this.x=t+c*l+a*f-s*u,this.y=i+c*u+s*l-o*f,this.z=r+c*f+o*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,a=t.x,s=t.y,c=t.z;return this.x=r*c-o*s,this.y=o*a-i*c,this.z=i*s-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fd.copy(this).projectOnVector(e),this.sub(fd)}reflect(e){return this.sub(fd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ch.prototype.isVector3=!0;var k=Ch,fd=new k,Ag=new Pn,Ah=class Ah{constructor(e,t,i,r,o,a,s,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,a,s,c,l)}set(e,t,i,r,o,a,s,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=s,u[3]=t,u[4]=o,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,a=i[0],s=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],h=i[5],m=i[8],v=r[0],g=r[3],p=r[6],_=r[1],A=r[4],M=r[7],T=r[2],E=r[5],x=r[8];return o[0]=a*v+s*_+c*T,o[3]=a*g+s*A+c*E,o[6]=a*p+s*M+c*x,o[1]=l*v+u*_+f*T,o[4]=l*g+u*A+f*E,o[7]=l*p+u*M+f*x,o[2]=d*v+h*_+m*T,o[5]=d*g+h*A+m*E,o[8]=d*p+h*M+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*s*l-i*o*u+i*s*c+r*o*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],c=e[6],l=e[7],u=e[8],f=u*a-s*l,d=s*c-u*o,h=l*o-a*c,m=t*f+i*d+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(r*l-u*i)*v,e[2]=(s*i-r*a)*v,e[3]=d*v,e[4]=(u*t-r*c)*v,e[5]=(r*o-s*t)*v,e[6]=h*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*o)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,a,s){let c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*a+l*s)+a+e,-r*l,r*c,-r*(-l*a+c*s)+s+t,0,0,1),this}scale(e,t){return Xa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dd.makeScale(e,t)),this}rotate(e){return Xa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dd.makeRotation(-e)),this}translate(e,t){return Xa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ah.prototype.isMatrix3=!0;var Ge=Ah,dd=new Ge,Eg=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tg=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ly(){let n={enabled:!0,workingColorSpace:Ka,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===ft&&(r.r=Ui(r.r),r.g=Ui(r.g),r.b=Ui(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=Oo(r.r),r.g=Oo(r.g),r.b=Oo(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hi?Ja:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ka]:{primaries:e,whitePoint:i,transfer:Ja,toXYZ:Eg,fromXYZ:Tg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Eg,fromXYZ:Tg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}var et=Ly();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var yo,Ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{yo===void 0&&(yo=ko("canvas")),yo.width=e.width,yo.height=e.height;let r=yo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=yo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=Ui(o[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ui(t[i]/255)*255):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Py=0,Vo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Py++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?o.push(hd(r[a].image)):o.push(hd(r[a]))}else o=hd(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function hd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Iy=0,pd=new k,an=class n extends ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ci,r=ci,o=on,a=Kn,s=Qn,c=_n,l=n.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=hr(),this.name="",this.source=new Vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pd).x}get height(){return this.source.getSize(pd).y}get depth(){return this.source.getSize(pd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sc:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sc:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=th;an.DEFAULT_ANISOTROPY=1;var Eh=class Eh{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*o,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*o,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*o,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,M=(h+1)/2,T=(p+1)/2,E=(u+d)/4,x=(f+v)/4,C=(m+g)/4;return A>M&&A>T?A<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(A),r=E/i,o=x/i):M>T?M<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(M),i=E/r,o=C/r):T<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(T),i=x/o,r=C/o),this.set(i,r,o,t),this}let _=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-v)/_,this.z=(d-u)/_,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eh.prototype.isVector4=!0;var ht=Eh,Ec=class extends ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new an({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Vo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ec{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},es=class extends an{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends an{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Zc=class Zc{constructor(e,t,i,r,o,a,s,c,l,u,f,d,h,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,a,s,c,l,u,f,d,h,m,v,g)}set(e,t,i,r,o,a,s,c,l,u,f,d,h,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=o,p[5]=a,p[9]=s,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/wo.setFromMatrixColumn(e,0).length(),o=1/wo.setFromMatrixColumn(e,1).length(),a=1/wo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,a=Math.cos(i),s=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){let d=a*u,h=a*f,m=s*u,v=s*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+m*l,t[5]=d-v*l,t[9]=-s*c,t[2]=v-d*l,t[6]=m+h*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,h=c*f,m=l*u,v=l*f;t[0]=d+v*s,t[4]=m*s-h,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-s,t[2]=h*s-m,t[6]=v+d*s,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,h=c*f,m=l*u,v=l*f;t[0]=d-v*s,t[4]=-a*f,t[8]=m+h*s,t[1]=h+m*s,t[5]=a*u,t[9]=v-d*s,t[2]=-a*l,t[6]=s,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,h=a*f,m=s*u,v=s*f;t[0]=c*u,t[4]=m*l-h,t[8]=d*l+v,t[1]=c*f,t[5]=v*l+d,t[9]=h*l-m,t[2]=-l,t[6]=s*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,h=a*l,m=s*c,v=s*l;t[0]=c*u,t[4]=v-d*f,t[8]=m*f+h,t[1]=f,t[5]=a*u,t[9]=-s*u,t[2]=-l*u,t[6]=h*f+m,t[10]=d-v*f}else if(e.order==="XZY"){let d=a*c,h=a*l,m=s*c,v=s*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+v,t[5]=a*u,t[9]=h*f-m,t[2]=m*f-h,t[6]=s*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dy,e,Fy)}lookAt(e,t,i){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),er.crossVectors(i,mn),er.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),er.crossVectors(i,mn)),er.normalize(),zl.crossVectors(mn,er),r[0]=er.x,r[4]=zl.x,r[8]=mn.x,r[1]=er.y,r[5]=zl.y,r[9]=mn.y,r[2]=er.z,r[6]=zl.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,a=i[0],s=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],h=i[13],m=i[2],v=i[6],g=i[10],p=i[14],_=i[3],A=i[7],M=i[11],T=i[15],E=r[0],x=r[4],C=r[8],B=r[12],D=r[1],P=r[5],H=r[9],W=r[13],b=r[2],U=r[6],I=r[10],N=r[14],Y=r[3],G=r[7],X=r[11],ie=r[15];return o[0]=a*E+s*D+c*b+l*Y,o[4]=a*x+s*P+c*U+l*G,o[8]=a*C+s*H+c*I+l*X,o[12]=a*B+s*W+c*N+l*ie,o[1]=u*E+f*D+d*b+h*Y,o[5]=u*x+f*P+d*U+h*G,o[9]=u*C+f*H+d*I+h*X,o[13]=u*B+f*W+d*N+h*ie,o[2]=m*E+v*D+g*b+p*Y,o[6]=m*x+v*P+g*U+p*G,o[10]=m*C+v*H+g*I+p*X,o[14]=m*B+v*W+g*N+p*ie,o[3]=_*E+A*D+M*b+T*Y,o[7]=_*x+A*P+M*U+T*G,o[11]=_*C+A*H+M*I+T*X,o[15]=_*B+A*W+M*N+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],a=e[1],s=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],m=e[3],v=e[7],g=e[11],p=e[15],_=c*h-l*d,A=s*h-l*f,M=s*d-c*f,T=a*h-l*u,E=a*d-c*u,x=a*f-s*u;return t*(v*_-g*A+p*M)-i*(m*_-g*T+p*E)+r*(m*A-v*T+p*x)-o*(m*M-v*E+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[1],a=e[5],s=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-s*l)-i*(o*u-s*c)+r*(o*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=t*s-i*a,A=t*c-r*a,M=t*l-o*a,T=i*c-r*s,E=i*l-o*s,x=r*l-o*c,C=u*v-f*m,B=u*g-d*m,D=u*p-h*m,P=f*g-d*v,H=f*p-h*v,W=d*p-h*g,b=_*W-A*H+M*P+T*D-E*B+x*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/b;return e[0]=(s*W-c*H+l*P)*U,e[1]=(r*H-i*W-o*P)*U,e[2]=(v*x-g*E+p*T)*U,e[3]=(d*E-f*x-h*T)*U,e[4]=(c*D-a*W-l*B)*U,e[5]=(t*W-r*D+o*B)*U,e[6]=(g*M-m*x-p*A)*U,e[7]=(u*x-d*M+h*A)*U,e[8]=(a*H-s*D+l*C)*U,e[9]=(i*D-t*H-o*C)*U,e[10]=(m*E-v*M+p*_)*U,e[11]=(f*M-u*E-h*_)*U,e[12]=(s*B-a*P-c*C)*U,e[13]=(t*P-i*B+r*C)*U,e[14]=(v*A-m*T-g*_)*U,e[15]=(u*T-f*A+d*_)*U,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,a=e.x,s=e.y,c=e.z,l=o*a,u=o*s;return this.set(l*a+i,l*s-r*c,l*c+r*s,0,l*s+r*c,u*s+i,u*c-r*a,0,l*c-r*s,u*c+r*a,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,a){return this.set(1,i,o,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,a=t._y,s=t._z,c=t._w,l=o+o,u=a+a,f=s+s,d=o*l,h=o*u,m=o*f,v=a*u,g=a*f,p=s*f,_=c*l,A=c*u,M=c*f,T=i.x,E=i.y,x=i.z;return r[0]=(1-(v+p))*T,r[1]=(h+M)*T,r[2]=(m-A)*T,r[3]=0,r[4]=(h-M)*E,r[5]=(1-(d+p))*E,r[6]=(g+_)*E,r[7]=0,r[8]=(m+A)*x,r[9]=(g-_)*x,r[10]=(1-(d+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let a=wo.set(r[0],r[1],r[2]).length(),s=wo.set(r[4],r[5],r[6]).length(),c=wo.set(r[8],r[9],r[10]).length();o<0&&(a=-a),qn.copy(this);let l=1/a,u=1/s,f=1/c;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,t.setFromRotationMatrix(qn),i.x=a,i.y=s,i.z=c,this}makePerspective(e,t,i,r,o,a,s=Rn,c=!1){let l=this.elements,u=2*o/(t-e),f=2*o/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),m,v;if(c)m=o/(a-o),v=a*o/(a-o);else if(s===Rn)m=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(s===ja)m=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,o,a,s=Rn,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),h=-(i+r)/(i-r),m,v;if(c)m=1/(a-o),v=a/(a-o);else if(s===Rn)m=-2/(a-o),v=-(a+o)/(a-o);else if(s===ja)m=-1/(a-o),v=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Zc.prototype.isMatrix4=!0;var st=Zc,wo=new k,qn=new st,Dy=new k(0,0,0),Fy=new k(1,1,1),er=new k,zl=new k,mn=new k,Rg=new st,Lg=new Pn,or=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],a=r[4],s=r[8],c=r[1],l=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin($e(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(s,h));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lg.setFromEuler(this),this.setFromQuaternion(Lg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};or.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ny=0,Pg=new k,bo=new Pn,Ri=new st,Hl=new k,za=new k,Uy=new k,Oy=new Pn,Ig=new k(1,0,0),Dg=new k(0,1,0),Fg=new k(0,0,1),Ng={type:"added"},By={type:"removed"},_o={type:"childadded",child:null},md={type:"childremoved",child:null},yn=class n extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new or,i=new Pn,r=new k(1,1,1);function o(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new Ge}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bo.setFromAxisAngle(e,t),this.quaternion.multiply(bo),this}rotateOnWorldAxis(e,t){return bo.setFromAxisAngle(e,t),this.quaternion.premultiply(bo),this}rotateX(e){return this.rotateOnAxis(Ig,e)}rotateY(e){return this.rotateOnAxis(Dg,e)}rotateZ(e){return this.rotateOnAxis(Fg,e)}translateOnAxis(e,t){return Pg.copy(e).applyQuaternion(this.quaternion),this.position.add(Pg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ig,e)}translateY(e){return this.translateOnAxis(Dg,e)}translateZ(e){return this.translateOnAxis(Fg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hl.copy(e):Hl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(za,Hl,this.up):Ri.lookAt(Hl,za,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),bo.setFromRotationMatrix(Ri),this.quaternion.premultiply(bo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ng),_o.child=e,this.dispatchEvent(_o),_o.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(By),md.child=e,this.dispatchEvent(md),md.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ng),_o.child=e,this.dispatchEvent(_o),_o.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,Uy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,Oy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*r,o[13]+=i-o[1]*t-o[5]*i-o[9]*r,o[14]+=r-o[2]*t-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let a=0,s=o.length;a<s;a++)o[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(s=>({...s})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(s,c){return s[c.uuid]===void 0&&(s[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let c=s.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];o(e.shapes,f)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let c=0,l=this.material.length;c<l;c++)s.push(o(e.materials,this.material[c]));r.material=s}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){let c=this.animations[s];r.animations.push(o(e.animations,c))}}if(t){let s=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),m=a(e.nodes);s.length>0&&(i.geometries=s),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(s){let c=[];for(let l in s){let u=s[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yn.DEFAULT_UP=new k(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ky={type:"move"},Wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,a=null,s=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,m=.005;l.inputState.pinching&&d>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(ky)))}return s!==null&&(s.visible=r!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ni;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},H0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},Vl={h:0,s:0,l:0};function gd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=mh(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,a=2*i-o;this.r=gd(a,o,e+1/3),this.g=gd(a,o,e),this.b=gd(a,o,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function i(o){o!==void 0&&parseFloat(o)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=H0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return et.workingToColorSpace(Jt.copy(this),e),Math.round($e(Jt.r*255,0,255))*65536+Math.round($e(Jt.g*255,0,255))*256+Math.round($e(Jt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Jt.copy(this),t);let i=Jt.r,r=Jt.g,o=Jt.b,a=Math.max(i,r,o),s=Math.min(i,r,o),c,l,u=(s+a)/2;if(s===a)c=0,l=0;else{let f=a-s;switch(l=u<=.5?f/(a+s):f/(2-a-s),a){case i:c=(r-o)/f+(r<o?6:0);break;case r:c=(o-i)/f+2;break;case o:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=jt){et.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,r=Jt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(Vl);let i=Ya(tr.h,Vl.h,t),r=Ya(tr.s,Vl.s,t),o=Ya(tr.l,Vl.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Je;Je.NAMES=H0;var ts=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new or,this.environmentIntensity=1,this.environmentRotation=new or,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new k,Li=new k,xd=new k,Pi=new k,So=new k,Mo=new k,Ug=new k,vd=new k,yd=new k,wd=new k,bd=new ht,_d=new ht,Sd=new ht,Fi=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),$n.subVectors(e,t),r.cross($n);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){$n.subVectors(r,t),Li.subVectors(i,t),xd.subVectors(e,t);let a=$n.dot($n),s=$n.dot(Li),c=$n.dot(xd),l=Li.dot(Li),u=Li.dot(xd),f=a*l-s*s;if(f===0)return o.set(0,0,0),null;let d=1/f,h=(l*c-s*u)*d,m=(a*u-s*c)*d;return o.set(1-h-m,m,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,r,o,a,s,c){return this.getBarycoord(e,t,i,r,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Pi.x),c.addScaledVector(a,Pi.y),c.addScaledVector(s,Pi.z),c)}static getInterpolatedAttribute(e,t,i,r,o,a){return bd.setScalar(0),_d.setScalar(0),Sd.setScalar(0),bd.fromBufferAttribute(e,t),_d.fromBufferAttribute(e,i),Sd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bd,o.x),a.addScaledVector(_d,o.y),a.addScaledVector(Sd,o.z),a}static isFrontFacing(e,t,i,r){return $n.subVectors(i,t),Li.subVectors(e,t),$n.cross(Li).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),$n.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,o=this.c,a,s;So.subVectors(r,i),Mo.subVectors(o,i),vd.subVectors(e,i);let c=So.dot(vd),l=Mo.dot(vd);if(c<=0&&l<=0)return t.copy(i);yd.subVectors(e,r);let u=So.dot(yd),f=Mo.dot(yd);if(u>=0&&f<=u)return t.copy(r);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(So,a);wd.subVectors(e,o);let h=So.dot(wd),m=Mo.dot(wd);if(m>=0&&h<=m)return t.copy(o);let v=h*l-c*m;if(v<=0&&l>=0&&m<=0)return s=l/(l-m),t.copy(i).addScaledVector(Mo,s);let g=u*m-h*f;if(g<=0&&f-u>=0&&h-m>=0)return Ug.subVectors(o,r),s=(f-u)/(f-u+(h-m)),t.copy(r).addScaledVector(Ug,s);let p=1/(g+v+d);return a=v*p,s=d*p,t.copy(i).addScaledVector(So,a).addScaledVector(Mo,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(o,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gl.copy(i.boundingBox)),Gl.applyMatrix4(e.matrixWorld),this.union(Gl)}let r=e.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ha),Wl.subVectors(this.max,Ha),Co.subVectors(e.a,Ha),Ao.subVectors(e.b,Ha),Eo.subVectors(e.c,Ha),nr.subVectors(Ao,Co),ir.subVectors(Eo,Ao),Ur.subVectors(Co,Eo);let t=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Ur.z,Ur.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Ur.z,0,-Ur.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Ur.y,Ur.x,0];return!Md(t,Co,Ao,Eo,Wl)||(t=[1,0,0,0,1,0,0,0,1],!Md(t,Co,Ao,Eo,Wl))?!1:(ql.crossVectors(nr,ir),t=[ql.x,ql.y,ql.z],Md(t,Co,Ao,Eo,Wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new k,new k,new k,new k,new k,new k,new k,new k],Xn=new k,Gl=new sn,Co=new k,Ao=new k,Eo=new k,nr=new k,ir=new k,Ur=new k,Ha=new k,Wl=new k,ql=new k,Or=new k;function Md(n,e,t,i,r){for(let o=0,a=n.length-3;o<=a;o+=3){Or.fromArray(n,o);let s=r.x*Math.abs(Or.x)+r.y*Math.abs(Or.y)+r.z*Math.abs(Or.z),c=e.dot(Or),l=t.dot(Or),u=i.dot(Or);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>s)return!1}return!0}var Lt=new k,$l=new Ye,zy=0,Ln=class extends ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dh,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?Uu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$l.fromBufferAttribute(this,t),$l.applyMatrix3(e),this.setXY(t,$l.x,$l.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vh(e,this.array)}};var ns=class extends Ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var is=class extends Ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pt=class extends Ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},Hy=new sn,Va=new k,Cd=new k,wn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hy.setFromPoints(e).getCenter(i);let r=0;for(let o=0,a=e.length;o<a;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);let t=Va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Va,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(Cd)),this.expandByPoint(Va.copy(e.center).sub(Cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vy=0,Tn=new st,Ad=new yn,To=new k,gn=new sn,Ga=new sn,Ot=new k,In=class n extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hy(e)?is:ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Ge().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return Ad.lookAt(e),Ad.updateMatrix(),this.applyMatrix4(Ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];gn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){let s=t[o];Ga.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(gn.min,Ga.min),gn.expandByPoint(Ot),Ot.addVectors(gn.max,Ga.max),gn.expandByPoint(Ot)):(gn.expandByPoint(Ga.min),gn.expandByPoint(Ga.max))}gn.getCenter(i);let r=0;for(let o=0,a=e.count;o<a;o++)Ot.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(Ot));if(t)for(let o=0,a=t.length;o<a;o++){let s=t[o],c=this.morphTargetsRelative;for(let l=0,u=s.count;l<u;l++)Ot.fromBufferAttribute(s,l),c&&(To.fromBufferAttribute(e,l),Ot.add(To)),r=Math.max(r,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,o=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let s=[],c=[],l=new Uint8Array(i.count);for(let B=0;B<i.count;B++)s[B]=new k,c[B]=new k;let u=new k,f=new k,d=new k,h=new Ye,m=new Ye,v=new Ye,g=new k,p=new k;function _(B,D,P){l[B]=l[D]=l[P]=1,u.fromBufferAttribute(i,B),f.fromBufferAttribute(i,D),d.fromBufferAttribute(i,P),h.fromBufferAttribute(o,B),m.fromBufferAttribute(o,D),v.fromBufferAttribute(o,P),f.sub(u),d.sub(u),m.sub(h),v.sub(h);let H=1/(m.x*v.y-v.x*m.y);isFinite(H)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(H),p.copy(d).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(H),s[B].add(g),s[D].add(g),s[P].add(g),c[B].add(p),c[D].add(p),c[P].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let B=0,D=A.length;B<D;++B){let P=A[B],H=P.start,W=P.count;for(let b=H,U=H+W;b<U;b+=3)_(e.getX(b+0),e.getX(b+1),e.getX(b+2))}let M=new k,T=new k,E=new k,x=new k;function C(B){E.fromBufferAttribute(r,B),x.copy(E);let D=s[B];M.copy(D),M.sub(E.multiplyScalar(E.dot(D))).normalize(),T.crossVectors(x,D);let H=T.dot(c[B])<0?-1:1;a.setXYZW(B,M.x,M.y,M.z,H)}for(let B=0,D=i.count;B<D;++B)l[B]&&C(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let r=new k,o=new k,a=new k,s=new k,c=new k,l=new k,u=new k,f=new k;if(e)for(let d=0,h=e.count;d<h;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,o),f.subVectors(r,o),u.cross(f),s.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),s.add(u),c.add(u),l.add(u),i.setXYZ(m,s.x,s.y,s.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,o),f.subVectors(r,o),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(s,c){let l=s.array,u=s.itemSize,f=s.normalized,d=new l.constructor(c.length*u),h=0,m=0;for(let v=0,g=c.length;v<g;v++){s.isInterleavedBufferAttribute?h=c[v]*s.data.stride+s.offset:h=c[v]*u;for(let p=0;p<u;p++)d[m++]=l[h++]}return new Ln(d,u,f)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let s in r){let c=r[s],l=e(c,i);t.setAttribute(s,l)}let o=this.morphAttributes;for(let s in o){let c=[],l=o[s];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=e(d,i);c.push(h)}t.morphAttributes[s]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,c=a.length;s<c;s++){let l=a[s];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let o=e.morphAttributes;for(let l in o){let u=[],f=o[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=hr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Og(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=hr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var rn=new k,Zn=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Uu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return new Ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vh(e,this.data.array)}},Ed=new k,Gy=new k,Wy=new Ge,Yn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ed.subVectors(i,t).cross(Gy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Ed),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wy.getNormalMatrix(e),r=this.coplanarPoint(Ed).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qy=0,ar=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=Jo,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qd,this.blendDst=$d,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=P0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pc,this.stencilZFail=pc,this.stencilZPass=pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let a=[];for(let s in o){let c=o[s];delete c.metadata,a.push(c)}return a}if(t){let o=r(e.textures),a=r(e.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Yn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Di=new k,Td=new k,Xl=new k,Yl=new k,qo=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Td.copy(e).add(t).multiplyScalar(.5),Xl.copy(t).sub(e).normalize(),Yl.copy(this.origin).sub(Td);let o=e.distanceTo(t)*.5,a=-this.direction.dot(Xl),s=Yl.dot(this.direction),c=-Yl.dot(Xl),l=Yl.lengthSq(),u=Math.abs(1-a*a),f,d,h,m;if(u>0)if(f=a*c-s,d=a*s-c,m=o*u,f>=0)if(d>=-m)if(d<=m){let v=1/u;f*=v,d*=v,h=f*(f+a*d+2*s)+d*(a*f+d+2*c)+l}else d=o,f=Math.max(0,-(a*d+s)),h=-f*f+d*(d+2*c)+l;else d=-o,f=Math.max(0,-(a*d+s)),h=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-a*o+s)),d=f>0?-o:Math.min(Math.max(-o,-c),o),h=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-o,-c),o),h=d*(d+2*c)+l):(f=Math.max(0,-(a*o+s)),d=f>0?o:Math.min(Math.max(-o,-c),o),h=-f*f+d*(d+2*c)+l);else d=a>0?-o:o,f=Math.max(0,-(a*d+s)),h=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Td).addScaledVector(Xl,d),h}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),r=Di.dot(Di)-i*i,o=e.radius*e.radius;if(r>o)return null;let a=Math.sqrt(o-r),s=i-a,c=i+a;return c<0?null:s<0?this.at(c,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,a,s,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(o=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(o=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||o>r||((o>i||isNaN(i))&&(i=o),(a<r||isNaN(r))&&(r=a),f>=0?(s=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(s=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||s>r)||((s>i||i!==i)&&(i=s),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,r,o){let a=this.origin,s=this.direction,c=s.x,l=s.y,u=s.z,f=e.x-a.x,d=e.y-a.y,h=e.z-a.z,m=t.x-a.x,v=t.y-a.y,g=t.z-a.z,p=i.x-a.x,_=i.y-a.y,A=i.z-a.z,M=Math.abs(c),T=Math.abs(l),E=Math.abs(u),x,C,B,D,P,H,W,b,U,I,N,Y;if(M>=T&&M>=E?(B=c,H=f,U=m,Y=p,c>=0?(x=l,C=u,D=d,P=h,W=v,b=g,I=_,N=A):(x=u,C=l,D=h,P=d,W=g,b=v,I=A,N=_)):T>=E?(B=l,H=d,U=v,Y=_,l>=0?(x=u,C=c,D=h,P=f,W=g,b=m,I=A,N=p):(x=c,C=u,D=f,P=h,W=m,b=g,I=p,N=A)):(B=u,H=h,U=g,Y=A,u>=0?(x=c,C=l,D=f,P=d,W=m,b=v,I=p,N=_):(x=l,C=c,D=d,P=f,W=v,b=m,I=_,N=p)),B===0)return null;let G=x/B,X=C/B,ie=1/B,we=D-G*H,Ie=P-X*H,Z=W-G*U,pe=b-X*U,Me=I-G*Y,Te=N-X*Y,he=Me*pe-Te*Z,Oe=we*Te-Ie*Me,gt=Z*Ie-pe*we;if(r){if(he<0||Oe<0||gt<0)return null}else if((he<0||Oe<0||gt<0)&&(he>0||Oe>0||gt>0))return null;let Be=he+Oe+gt;if(Be===0)return null;let nt=ie*(he*H+Oe*U+gt*Y);return(Be>0?nt<0:nt>0)?null:this.at(nt/Be,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zr=class extends ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.combine=Xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bg=new st,Br=new qo,Zl=new wn,kg=new k,Kl=new k,Jl=new k,jl=new k,Rd=new k,Ql=new k,zg=new k,ec=new k,Qt=class extends yn{constructor(e=new In,t=new zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let s=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(o&&s){Ql.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let u=s[c],f=o[c];u!==0&&(Rd.fromBufferAttribute(f,e),a?Ql.addScaledVector(Rd,u):Ql.addScaledVector(Rd.sub(t),u))}t.add(Ql)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(o),Br.copy(e.ray).recast(e.near),!(Zl.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Zl,kg)===null||Br.origin.distanceToSquared(kg)>(e.far-e.near)**2))&&(Bg.copy(o).invert(),Br.copy(e.ray).applyMatrix4(Bg),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,i){let r,o=this.geometry,a=this.material,s=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,d=o.groups,h=o.drawRange;if(s!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,h.start),A=Math.min(s.count,Math.min(g.start+g.count,h.start+h.count));for(let M=_,T=A;M<T;M+=3){let E=s.getX(M),x=s.getX(M+1),C=s.getX(M+2);r=tc(this,p,e,i,l,u,f,E,x,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,h.start),v=Math.min(s.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){let _=s.getX(g),A=s.getX(g+1),M=s.getX(g+2);r=tc(this,a,e,i,l,u,f,_,A,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,h.start),A=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let M=_,T=A;M<T;M+=3){let E=M,x=M+1,C=M+2;r=tc(this,p,e,i,l,u,f,E,x,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){let _=g,A=g+1,M=g+2;r=tc(this,a,e,i,l,u,f,_,A,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function $y(n,e,t,i,r,o,a,s){let c;if(e.side===ln?c=i.intersectTriangle(a,o,r,!0,s):c=i.intersectTriangle(r,o,a,e.side===fr,s),c===null)return null;ec.copy(s),ec.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ec);return l<t.near||l>t.far?null:{distance:l,point:ec.clone(),object:n}}function tc(n,e,t,i,r,o,a,s,c,l){n.getVertexPosition(s,Kl),n.getVertexPosition(c,Jl),n.getVertexPosition(l,jl);let u=$y(n,e,t,i,Kl,Jl,jl,zg);if(u){let f=new k;Fi.getBarycoord(zg,Kl,Jl,jl,f),r&&(u.uv=Fi.getInterpolatedAttribute(r,s,c,l,f,new Ye)),o&&(u.uv1=Fi.getInterpolatedAttribute(o,s,c,l,f,new Ye)),a&&(u.normal=Fi.getInterpolatedAttribute(a,s,c,l,f,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:s,b:c,c:l,normal:new k,materialIndex:0};Fi.getNormal(Kl,Jl,jl,d.normal),u.face=d,u.barycoord=f}return u}var rs=class extends an{constructor(e=null,t=1,i=1,r,o,a,s,c,l=Bt,u=Bt,f,d){super(null,a,s,c,l,u,r,o,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=class extends Ln{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ro=new st,Hg=new st,nc=[],Vg=new sn,Xy=new st,Wa=new Qt,qa=new wn,as=class extends Qt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Xy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ro),Vg.copy(e.boundingBox).applyMatrix4(Ro),this.boundingBox.union(Vg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ro),qa.copy(e.boundingSphere).applyMatrix4(Ro),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,a=e*o+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(i),e.ray.intersectsSphere(qa)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Ro),Hg.multiplyMatrices(i,Ro),Wa.matrixWorld=Hg,Wa.raycast(e,nc);for(let a=0,s=nc.length;a<s;a++){let c=nc[a];c.instanceId=o,c.object=this,t.push(c)}nc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(r*this.count),r,this.count,nu,Nn));let o=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let s=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return o[c]=s,o.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kr=new wn,Yy=new Ye(.5,.5),ic=new k,Hr=class{constructor(e=new Yn,t=new Yn,i=new Yn,r=new Yn,o=new Yn,a=new Yn){this.planes=[e,t,i,r,o,a]}set(e,t,i,r,o,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(o),s[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){let r=this.planes,o=e.elements,a=o[0],s=o[1],c=o[2],l=o[3],u=o[4],f=o[5],d=o[6],h=o[7],m=o[8],v=o[9],g=o[10],p=o[11],_=o[12],A=o[13],M=o[14],T=o[15];if(r[0].setComponents(l-a,h-u,p-m,T-_).normalize(),r[1].setComponents(l+a,h+u,p+m,T+_).normalize(),r[2].setComponents(l+s,h+f,p+v,T+A).normalize(),r[3].setComponents(l-s,h-f,p-v,T-A).normalize(),i)r[4].setComponents(c,d,g,M).normalize(),r[5].setComponents(l-c,h-d,p-g,T-M).normalize();else if(r[4].setComponents(l-c,h-d,p-g,T-M).normalize(),t===Rn)r[5].setComponents(l+c,h+d,p+g,T+M).normalize();else if(t===ja)r[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=Yy.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ic.x=r.normal.x>0?e.max.x:e.min.x,ic.y=r.normal.y>0?e.max.y:e.min.y,ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gg=new st,Lc=class n{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let o=t[r];Gg.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new Hr),i[r].setFromProjectionMatrix(Gg,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Hr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var $o=class extends ar{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pc=new k,Ic=new k,Wg=new st,$a=new qo,rc=new wn,Ld=new k,qg=new k,Dc=class extends yn{constructor(e=new In,t=new $o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,o=t.count;r<o;r++)Pc.fromBufferAttribute(t,r-1),Ic.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Pc.distanceTo(Ic);e.setAttribute("lineDistance",new Pt(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),rc.radius+=o,e.ray.intersectsSphere(rc)===!1)return;Wg.copy(r).invert(),$a.copy(e.ray).applyMatrix4(Wg);let s=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=s*s,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let h=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=h,g=m-1;v<g;v+=l){let p=u.getX(v),_=u.getX(v+1),A=oc(this,e,$a,c,p,_,v);A&&t.push(A)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(h),p=oc(this,e,$a,c,v,g,m-1);p&&t.push(p)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=h,g=m-1;v<g;v+=l){let p=oc(this,e,$a,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=oc(this,e,$a,c,m-1,h,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let s=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}};function oc(n,e,t,i,r,o,a){let s=n.geometry.attributes.position;if(Pc.fromBufferAttribute(s,r),Ic.fromBufferAttribute(s,o),t.distanceSqToSegment(Pc,Ic,Ld,qg)>i)return;Ld.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ld);if(!(l<e.near||l>e.far))return{distance:l,point:qg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var $g=new k,Xg=new k,ss=class extends Dc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,o=t.count;r<o;r+=2)$g.fromBufferAttribute(t,r),Xg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+$g.distanceTo(Xg);e.setAttribute("lineDistance",new Pt(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ls=class extends an{constructor(e=[],t=qr,i,r,o,a,s,c,l,u){super(e,t,i,r,o,a,s,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Bi=class extends an{constructor(e,t,i=Jn,r,o,a,s=Bt,c=Bt,l,u=Oi,f=1){if(u!==Oi&&u!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,o,a,s,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cs=class extends Bi{constructor(e,t=Jn,i=qr,r,o,a=Bt,s=Bt,c,l=Oi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,o,a,s,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},us=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ki=class n extends In{constructor(e=1,t=1,i=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:a};let s=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let c=[],l=[],u=[],f=[],d=0,h=0;m("z","y","x",-1,-1,i,t,e,a,o,0),m("z","y","x",1,-1,i,t,-e,a,o,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,o,4),m("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(f,2));function m(v,g,p,_,A,M,T,E,x,C,B){let D=M/x,P=T/C,H=M/2,W=T/2,b=E/2,U=x+1,I=C+1,N=0,Y=0,G=new k;for(let X=0;X<I;X++){let ie=X*P-W;for(let we=0;we<U;we++){let Ie=we*D-H;G[v]=Ie*_,G[g]=ie*A,G[p]=b,l.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[p]=E>0?1:-1,u.push(G.x,G.y,G.z),f.push(we/x),f.push(1-X/C),N+=1}}for(let X=0;X<C;X++)for(let ie=0;ie<x;ie++){let we=d+ie+U*X,Ie=d+ie+U*(X+1),Z=d+(ie+1)+U*(X+1),pe=d+(ie+1)+U*X;c.push(we,Ie,pe),c.push(Ie,Z,pe),Y+=6}s.addGroup(h,Y,B),h+=Y,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ac=new k,sc=new k,Pd=new k,lc=new Fi,fs=class extends In{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),o=Math.cos(Uo*t),a=e.getIndex(),s=e.getAttribute("position"),c=a?a.count:s.count,l=[0,0,0],u=["a","b","c"],f=new Array(3),d=new Map,h=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=lc;if(v.fromBufferAttribute(s,l[0]),g.fromBufferAttribute(s,l[1]),p.fromBufferAttribute(s,l[2]),lc.getNormal(Pd),f[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,f[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,f[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let A=(_+1)%3,M=f[_],T=f[A],E=lc[u[_]],x=lc[u[A]],C=`${M}_${T}`,B=`${T}_${M}`,D=d.get(B);D?(Pd.dot(D.normal)<=o&&(h.push(E.x,E.y,E.z),h.push(x.x,x.y,x.z)),d.set(B,null)):d.has(C)||d.set(C,{index0:l[_],index1:l[A],normal:Pd.clone()})}}for(let m of d.values())if(m){let{index0:v,index1:g}=m;ac.fromBufferAttribute(s,v),sc.fromBufferAttribute(s,g),h.push(ac.x,ac.y,ac.z),h.push(sc.x,sc.y,sc.z)}this.setAttribute("position",new Pt(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Fc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,o=i.length,a;t?a=t:a=e*i[o-1];let s=0,c=o-1,l;for(;s<=c;)if(r=Math.floor(s+(c-s)/2),l=i[r]-a,l<0)s=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(o-1);let u=i[r],d=i[r+1]-u,h=(a-u)/d;return(r+h)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);let a=this.getPoint(r),s=this.getPoint(o),c=t||(a.isVector2?new Ye:new k);return c.copy(s).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,r=[],o=[],a=[],s=new k,c=new st;for(let h=0;h<=e;h++){let m=h/e;r[h]=this.getTangentAt(m,new k)}o[0]=new k,a[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],s),a[0].crossVectors(r[0],o[0]);for(let h=1;h<=e;h++){if(o[h]=o[h-1].clone(),a[h]=a[h-1].clone(),s.crossVectors(r[h-1],r[h]),s.length()>Number.EPSILON){s.normalize();let m=Math.acos($e(r[h-1].dot(r[h]),-1,1));o[h].applyMatrix4(c.makeRotationAxis(s,m))}a[h].crossVectors(r[h],o[h])}if(t===!0){let h=Math.acos($e(o[0].dot(o[e]),-1,1));h/=e,r[0].dot(s.crossVectors(o[0],o[e]))>0&&(h=-h);for(let m=1;m<=e;m++)o[m].applyMatrix4(c.makeRotationAxis(r[m],h*m)),a[m].crossVectors(r[m],o[m])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Zy(n,e){let t=1-n;return t*t*t*e}function Ky(n,e){let t=1-n;return 3*t*t*n*e}function Jy(n,e){return 3*(1-n)*n*n*e}function jy(n,e){return n*n*n*e}function Id(n,e,t,i,r){return Zy(n,e)+Ky(n,t)+Jy(n,i)+jy(n,r)}var ds=class extends Fc{constructor(e=new k,t=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new k){let i=t,r=this.v0,o=this.v1,a=this.v2,s=this.v3;return i.set(Id(e,r.x,o.x,a.x,s.x),Id(e,r.y,o.y,a.y,s.y),Id(e,r.z,o.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Vr=class n extends In{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let o=e/2,a=t/2,s=Math.floor(i),c=Math.floor(r),l=s+1,u=c+1,f=e/s,d=t/c,h=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let _=p*d-a;for(let A=0;A<l;A++){let M=A*f-o;m.push(M,-_,0),v.push(0,0,1),g.push(A/s),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<s;_++){let A=_+l*p,M=_+l*(p+1),T=_+1+l*(p+1),E=_+1+l*p;h.push(A,M,E),h.push(M,T,E)}this.setIndex(h),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var hs=class extends In{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new k,o=new k;if(e.index!==null){let a=e.attributes.position,s=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let f=c[l],d=f.start,h=f.count;for(let m=d,v=d+h;m<v;m+=3)for(let g=0;g<3;g++){let p=s.getX(m+g),_=s.getX(m+(g+1)%3);r.fromBufferAttribute(a,p),o.fromBufferAttribute(a,_),Yg(r,o,i)===!0&&(t.push(r.x,r.y,r.z),t.push(o.x,o.y,o.z))}}}else{let a=e.attributes.position;for(let s=0,c=a.count/3;s<c;s++)for(let l=0;l<3;l++){let u=3*s+l,f=3*s+(l+1)%3;r.fromBufferAttribute(a,u),o.fromBufferAttribute(a,f),Yg(r,o,i)===!0&&(t.push(r.x,r.y,r.z),t.push(o.x,o.y,o.z))}}this.setAttribute("position",new Pt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Yg(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(r)===!0?!1:(t.add(i),t.add(r),!0)}function Xr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Zg(r))r.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Zg(r[0])){let o=[];for(let a=0,s=r.length;a<s;a++)o[a]=r[a].clone();e[t][i]=o}else e[t][i]=r.slice();else e[t][i]=r}}return e}function en(n){let e={};for(let t=0;t<n.length;t++){let i=Xr(n[t]);for(let r in i)e[r]=i[r]}return e}function Zg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Rs={clone:Xr,merge:en},e2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e2,this.fragmentShader=t2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=Qy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ye().fromArray(r.value);break;case"v3":this.uniforms[i].value=new k().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[i].value=new st().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nc=class extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Uc=class extends ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oc=class extends ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var sr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],o=t[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(o=r,r=t[++i],e<r)break t}a=t.length;break n}if(!(e>=o)){let s=t[1];e<s&&(i=2,o=s);for(let c=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=o,o=t[--i-1],e>=o)break t}a=i,i=0;break n}break e}for(;i<a;){let s=i+a>>>1;e<t[s]?a=s:i=s+1}if(r=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=e*r;for(let a=0;a!==r;++a)t[a]=i[o+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bc=class extends sr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nd,endingEnd:Nd}}intervalChanged_(e,t,i){let r=this.parameterPositions,o=e-2,a=e+1,s=r[o],c=r[a];if(s===void 0)switch(this.getSettings_().endingStart){case Ud:o=e,s=2*t-i;break;case Od:o=r.length-2,s=t+r[o]-r[o+1];break;default:o=e,s=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ud:a=e,c=2*i-t;break;case Od:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(c-i),this._offsetPrev=o*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let o=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=e*s,l=c-s,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(i-t)/(r-t),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,A=(-1-h)*g+(1.5+h)*v+.5*m,M=h*g-h*v;for(let T=0;T!==s;++T)o[T]=p*a[u+T]+_*a[l+T]+A*a[c+T]+M*a[f+T];return o}},kc=class extends sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let o=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=e*s,l=c-s,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==s;++d)o[d]=a[l+d]*f+a[c+d]*u;return o}},zc=class extends sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hc=class extends sr{interpolate_(e,t,i,r){let o=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=e*s,l=c-s,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-t)/(r-t),v=1-m;for(let g=0;g!==s;++g)o[g]=a[l+g]*v+a[c+g]*m;return o}let d=s*2,h=e-1;for(let m=0;m!==s;++m){let v=a[l+m],g=a[c+m],p=h*d+m*2,_=f[p],A=f[p+1],M=e*d+m*2,T=u[M],E=u[M+1],x=i2(i,t,_,T,r);o[m]=V0(x,v,A,E,g)}return o}};function V0(n,e,t,i,r){let o=1-n;return o*o*o*e+3*o*o*n*t+3*o*n*n*i+n*n*n*r}function n2(n,e,t,i,r){let o=1-n;return 3*o*o*(t-e)+6*o*n*(i-t)+3*n*n*(r-i)}function i2(n,e,t,i,r){let o=(n-e)/(r-e);for(let a=0;a<8;a++){let s=V0(o,e,t,i,r)-n;if(Math.abs(s)<1e-10)break;let c=n2(o,e,t,i,r);if(Math.abs(c)<1e-10)break;o=Math.max(0,Math.min(1,o-s/c))}return o}var bn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lo(t,this.TimeBufferType),this.values=Lo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Lo(e.times,Array),values:Lo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),cc(e.settings)&&(i.settings={inTangents:Lo(e.settings.inTangents,Array),outTangents:Lo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Za:t=this.InterpolantFactoryMethodDiscrete;break;case Cc:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth;break;case Fd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return hc;case this.InterpolantFactoryMethodBezier:return Fd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;cc(this.settings)&&(Kg(this.settings.inTangents,e),Kg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;cc(this.settings)&&(Jg(this.settings.inTangents,e),Jg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,o=0,a=r-1;for(;o!==r&&i[o]<e;)++o;for(;a!==-1&&i[a]>t;)--a;if(++a,o!==0||a!==r){o>=a&&(a=Math.max(a,1),o=a-1);let s=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,o=i.length;o===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==o;s++){let c=i[s];if(typeof c=="number"&&isNaN(c)){He("KeyframeTrack: Time is not a valid number.",this,s,c),e=!1;break}if(a!==null&&a>c){He("KeyframeTrack: Out of order keys.",this,s,c,a),e=!1;break}a=c}if(r!==void 0&&py(r))for(let s=0,c=r.length;s!==c;++s){let l=r[s];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===hc,o=e.length-1,a=1;for(let s=1;s<o;++s){let c=!1,l=e[s],u=e[s+1];if(l!==u&&(s!==1||l!==e[0]))if(r)c=!0;else{let f=s*i,d=f-i,h=f+i;for(let m=0;m!==i;++m){let v=t[f+m];if(v!==t[d+m]||v!==t[h+m]){c=!0;break}}}if(c){if(s!==a){e[a]=e[s];let f=s*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[f+h]}++a}}if(o>0){e[a]=e[o];for(let s=o*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,cc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Kg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Jg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Cc;var lr=class extends bn{constructor(e,t,i){super(e,t,i)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Za;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}};Vc.prototype.ValueTypeName="color";var Gc=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}};Gc.prototype.ValueTypeName="number";var Wc=class extends sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let o=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=(i-t)/(r-t),l=e*s;for(let u=l+s;l!==u;l+=4)Pn.slerpFlat(o,0,a,l-s,a,l,c);return o}},ps=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends bn{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Za;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}};qc.prototype.ValueTypeName="vector";var mc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(jg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!jg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function jg(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $c=class{constructor(e,t,i){let r=this,o=!1,a=0,s=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){s++,o===!1&&r.onStart!==void 0&&r.onStart(u,a,s),o=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,s),a===s&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],m=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},G0=new $c,Xo=class{constructor(e){this.manager=e!==void 0?e:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,o){i.load(e,r,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=new WeakMap,Xc=class extends Xo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,a=mc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(a),o.manager.itemEnd(e)},0);else{let f=Po.get(a);f===void 0&&(f=[],Po.set(a,f)),f.push({onLoad:t,onError:r})}return a}let s=ko("img");function c(){u(),t&&t(this);let f=Po.get(this)||[];for(let d=0;d<f.length;d++){let h=f[d];h.onLoad&&h.onLoad(this)}Po.delete(this),o.manager.itemEnd(e)}function l(f){u(),r&&r(f),mc.remove(`image:${e}`);let d=Po.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onError&&m.onError(f)}Po.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function u(){s.removeEventListener("load",c,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",c,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),mc.add(`image:${e}`,s),o.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}};var ms=class extends Xo{constructor(e){super(e)}load(e,t,i,r){let o=new an,a=new Xc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(s){o.image=s,o.needsUpdate=!0,t!==void 0&&t(o)},i,r),o}};var uc=new k,fc=new Pn,li=new k,gs=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uc,fc,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,fc,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(uc,fc,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,fc,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rr=new k,Qg=new Ye,e0=new Ye,xn=class extends gs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,Qg,e0),t.subVectors(e0,Qg)}setViewOffset(e,t,i,r,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;o+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yo=class extends gs{constructor(e=-1,t=1,i=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-e,a=i+e,s=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,a=o+l*this.view.width,s-=u*this.view.offsetY,c=s-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,s,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var xs=class extends In{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Io=-90,Do=1,Zo=class extends yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xn(Io,Do,e,t);r.layers=this.layers,this.add(r);let o=new xn(Io,Do,e,t);o.layers=this.layers,this.add(o);let a=new xn(Io,Do,e,t);a.layers=this.layers,this.add(a);let s=new xn(Io,Do,e,t);s.layers=this.layers,this.add(s);let c=new xn(Io,Do,e,t);c.layers=this.layers,this.add(c);let l=new xn(Io,Do,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,o,a,s,c]=t;for(let l of t)this.remove(l);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,a,s,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Yc=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bh="\\[\\]\\.:\\/",r2=new RegExp("["+bh+"]","g"),_h="[^"+bh+"]",o2="[^"+bh.replace("\\.","")+"]",a2=/((?:WC+[\/:])*)/.source.replace("WC",_h),s2=/(WCOD+)?/.source.replace("WCOD",o2),l2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),c2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),u2=new RegExp("^"+a2+s2+l2+c2+"$"),f2=["material","materials","bones","map"],Bd=class{constructor(e,t,i){let r=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r2,"")}static parseTrackName(e){let t=u2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);f2.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let a=0;a<o.length;a++){let s=o[a];if(s.name===t||s.uuid===t)return s;let c=i(s.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;He("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Bd;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j6=new Float32Array(1);var ur=class extends Rc{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var t0=new st,vs=class{constructor(e,t,i=0,r=1/0){this.ray=new qo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return t0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(t0),this}intersectObject(e,t=!0,i=[]){return kd(e,this,i,t),i.sort(n0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,o=e.length;r<o;r++)kd(e[r],this,i,t);return i.sort(n0),i}};function n0(n,e){return n.distance-e.distance}function kd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let o=n.children;for(let a=0,s=o.length;a<s;a++)kd(o[a],e,t,!0)}}var Th=class Th{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=r,this}};Th.prototype.isMatrix2=!0;var zd=Th,i0=new Ye,ys=class{constructor(e=new Ye(1/0,1/0),t=new Ye(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=i0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,i0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},r0=new k,dc=new k,Fo=new k,No=new k,Dd=new k,d2=new k,h2=new k,ws=class{constructor(e=new k,t=new k){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){r0.subVectors(e,this.start),dc.subVectors(this.end,this.start);let i=dc.dot(dc);if(i===0)return 0;let o=dc.dot(r0)/i;return t&&(o=$e(o,0,1)),o}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=d2,i=h2){let r=10000000000000001e-32,o,a,s=this.start,c=e.start,l=this.end,u=e.end;Fo.subVectors(l,s),No.subVectors(u,c),Dd.subVectors(s,c);let f=Fo.dot(Fo),d=No.dot(No),h=No.dot(Dd);if(f<=r&&d<=r)return t.copy(s),i.copy(c),t.distanceToSquared(i);if(f<=r)o=0,a=h/d,a=$e(a,0,1);else{let m=Fo.dot(Dd);if(d<=r)a=0,o=$e(-m/f,0,1);else{let v=Fo.dot(No),g=f*d-v*v;g!==0?o=$e((v*h-m*d)/g,0,1):o=0,a=(v*o+h)/d,a<0?(a=0,o=$e(-m/f,0,1)):a>1&&(a=1,o=$e((v-m)/f,0,1))}}return t.copy(s).addScaledVector(Fo,o),i.copy(c).addScaledVector(No,a),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Sh(n,e,t,i){let r=p2(i);switch(t){case ah:return n*e;case nu:return n*e/r.components*r.byteLength;case iu:return n*e/r.components*r.byteLength;case dr:return n*e*2/r.components*r.byteLength;case ru:return n*e*2/r.components*r.byteLength;case sh:return n*e*3/r.components*r.byteLength;case Qn:return n*e*4/r.components*r.byteLength;case ou:return n*e*4/r.components*r.byteLength;case Ss:case Ms:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cs:case As:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:case cu:return Math.max(n,16)*Math.max(e,8)/4;case au:case lu:return Math.max(n,8)*Math.max(e,8)/2;case uu:case fu:case hu:case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case du:case Es:case mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case yu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _u:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Su:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Au:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Eu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ru:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Lu:case Pu:case Iu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Du:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ts:case Nu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function p2(n){switch(n){case _n:case nh:return{byteLength:1,components:1};case Qo:case ih:case jn:return{byteLength:2,components:1};case eu:case tu:return{byteLength:2,components:4};case Jn:case Qc:case Nn:return{byteLength:4,components:1};case rh:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fx(){let n=null,e=!1,t=null,i=null;function r(o,a){i=n.requestAnimationFrame(r),t(o,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function g2(n){let e=new WeakMap;function t(s,c){let l=s.array,u=s.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),s.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:f}}function i(s,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,s),f.length===0)n.bufferSubData(l,0,u);else{f.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<f.length;h++){let m=f[d],v=f[h];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,m=f.length;h<m;h++){let v=f[h];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let c=e.get(s);c&&(n.deleteBuffer(c.buffer),e.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let l=e.get(s);if(l===void 0)e.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,s,c),l.version=s.version}}return{get:r,remove:o,update:a}}var x2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,y2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,M2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,A2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,L2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,P2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,I2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,z2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,H2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,V2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$2="gl_FragColor = linearToOutputTexel( gl_FragColor );",X2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Z2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,J2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Q2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ew=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ow=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,aw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,yw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ww=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_w=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Aw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ew=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lw=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nw=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Uw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ow=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ww=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$w=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,eb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,nb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ib=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,rb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ob=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ab=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ub=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,mb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_b=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Cb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Pb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ib=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Db=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Nb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ub=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ob=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Hb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$b=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:x2,alphahash_pars_fragment:v2,alphamap_fragment:y2,alphamap_pars_fragment:w2,alphatest_fragment:b2,alphatest_pars_fragment:_2,aomap_fragment:S2,aomap_pars_fragment:M2,batching_pars_vertex:C2,batching_vertex:A2,begin_vertex:E2,beginnormal_vertex:T2,bsdfs:R2,iridescence_fragment:L2,bumpmap_pars_fragment:P2,clipping_planes_fragment:I2,clipping_planes_pars_fragment:D2,clipping_planes_pars_vertex:F2,clipping_planes_vertex:N2,color_fragment:U2,color_pars_fragment:O2,color_pars_vertex:B2,color_vertex:k2,common:z2,defaultnormal_vertex:H2,displacementmap_pars_vertex:V2,displacementmap_vertex:G2,emissivemap_fragment:W2,emissivemap_pars_fragment:q2,colorspace_fragment:$2,colorspace_pars_fragment:X2,envmap_fragment:Y2,envmap_common_pars_fragment:Z2,envmap_pars_fragment:K2,envmap_pars_vertex:J2,envmap_physical_pars_fragment:lw,envmap_vertex:j2,fog_vertex:Q2,fog_pars_vertex:ew,fog_fragment:tw,fog_pars_fragment:nw,gradientmap_pars_fragment:iw,lightmap_pars_fragment:rw,lights_lambert_fragment:ow,lights_lambert_pars_fragment:aw,lights_pars_begin:sw,lights_toon_fragment:cw,lights_toon_pars_fragment:uw,lights_phong_fragment:fw,lights_phong_pars_fragment:dw,lights_physical_fragment:hw,lights_physical_pars_fragment:pw,lights_fragment_begin:mw,lights_fragment_maps:gw,lights_fragment_end:xw,lightprobes_pars_fragment:vw,logdepthbuf_fragment:yw,logdepthbuf_pars_fragment:ww,logdepthbuf_pars_vertex:bw,logdepthbuf_vertex:_w,map_fragment:Sw,map_pars_fragment:Mw,map_particle_fragment:Cw,map_particle_pars_fragment:Aw,metalnessmap_fragment:Ew,metalnessmap_pars_fragment:Tw,morphinstance_vertex:Rw,morphcolor_vertex:Lw,morphnormal_vertex:Pw,morphtarget_pars_vertex:Iw,morphtarget_vertex:Dw,normal_fragment_begin:Fw,normal_fragment_maps:Nw,normal_pars_fragment:Uw,normal_pars_vertex:Ow,normal_vertex:Bw,normalmap_pars_fragment:kw,clearcoat_normal_fragment_begin:zw,clearcoat_normal_fragment_maps:Hw,clearcoat_pars_fragment:Vw,iridescence_pars_fragment:Gw,opaque_fragment:Ww,packing:qw,premultiplied_alpha_fragment:$w,project_vertex:Xw,dithering_fragment:Yw,dithering_pars_fragment:Zw,roughnessmap_fragment:Kw,roughnessmap_pars_fragment:Jw,shadowmap_pars_fragment:jw,shadowmap_pars_vertex:Qw,shadowmap_vertex:eb,shadowmask_pars_fragment:tb,skinbase_vertex:nb,skinning_pars_vertex:ib,skinning_vertex:rb,skinnormal_vertex:ob,specularmap_fragment:ab,specularmap_pars_fragment:sb,tonemapping_fragment:lb,tonemapping_pars_fragment:cb,transmission_fragment:ub,transmission_pars_fragment:fb,uv_pars_fragment:db,uv_pars_vertex:hb,uv_vertex:pb,worldpos_vertex:mb,background_vert:gb,background_frag:xb,backgroundCube_vert:vb,backgroundCube_frag:yb,cube_vert:wb,cube_frag:bb,depth_vert:_b,depth_frag:Sb,distance_vert:Mb,distance_frag:Cb,equirect_vert:Ab,equirect_frag:Eb,linedashed_vert:Tb,linedashed_frag:Rb,meshbasic_vert:Lb,meshbasic_frag:Pb,meshlambert_vert:Ib,meshlambert_frag:Db,meshmatcap_vert:Fb,meshmatcap_frag:Nb,meshnormal_vert:Ub,meshnormal_frag:Ob,meshphong_vert:Bb,meshphong_frag:kb,meshphysical_vert:zb,meshphysical_frag:Hb,meshtoon_vert:Vb,meshtoon_frag:Gb,points_vert:Wb,points_frag:qb,shadow_vert:$b,shadow_frag:Xb,sprite_vert:Yb,sprite_frag:Zb},Se={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},cn={basic:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:en([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:en([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:en([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:en([Se.points,Se.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:en([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:en([Se.common,Se.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:en([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:en([Se.sprite,Se.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:en([Se.common,Se.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:en([Se.lights,Se.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};cn.physical={uniforms:en([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ou={r:0,b:0,g:0},Kb=new st,dx=new Ge;dx.set(-1,0,0,0,1,0,0,0,1);function Jb(n,e,t,i,r,o){let a=new Je(0),s=r===!0?0:1,c,l,u=null,f=0,d=null;function h(_){let A=_.isScene===!0?_.background:null;if(A&&A.isTexture){let M=_.backgroundBlurriness>0;A=e.get(A,M)}return A}function m(_){let A=!1,M=h(_);M===null?g(a,s):M&&M.isColor&&(g(M,1),A=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,A){let M=h(A);M&&M.isCubeTexture?(l===void 0&&(l=new Qt(new ki(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Xr(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kb.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dx),l.material.toneMapped=et.getTransfer(M.colorSpace)!==ft,(u!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Qt(new Vr(2,2),new Dn({name:"BackgroundMaterial",uniforms:Xr(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=et.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,A){_.getRGB(Ou,wh(n)),t.buffers.color.setClear(Ou.r,Ou.g,Ou.b,A,o)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,A=1){a.set(_),s=A,g(a,s)},getClearAlpha:function(){return s},setClearAlpha:function(_){s=_,g(a,s)},render:m,addToRenderList:v,dispose:p}}function jb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),o=r,a=!1;function s(P,H,W,b,U){let I=!1,N=f(P,b,W,H);o!==N&&(o=N,l(o.object)),I=h(P,b,W,U),I&&m(P,b,W,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,M(P,H,W,b),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function f(P,H,W,b){let U=b.wireframe===!0,I=i[H.id];I===void 0&&(I={},i[H.id]=I);let N=P.isInstancedMesh===!0?P.id:0,Y=I[N];Y===void 0&&(Y={},I[N]=Y);let G=Y[W.id];G===void 0&&(G={},Y[W.id]=G);let X=G[U];return X===void 0&&(X=d(c()),G[U]=X),X}function d(P){let H=[],W=[],b=[];for(let U=0;U<t;U++)H[U]=0,W[U]=0,b[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:W,attributeDivisors:b,object:P,attributes:{},index:null}}function h(P,H,W,b){let U=o.attributes,I=H.attributes,N=0,Y=W.getAttributes();for(let G in Y)if(Y[G].location>=0){let ie=U[G],we=I[G];if(we===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(we=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(we=P.instanceColor)),ie===void 0||ie.attribute!==we||we&&ie.data!==we.data)return!0;N++}return o.attributesNum!==N||o.index!==b}function m(P,H,W,b){let U={},I=H.attributes,N=0,Y=W.getAttributes();for(let G in Y)if(Y[G].location>=0){let ie=I[G];ie===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let we={};we.attribute=ie,ie&&ie.data&&(we.data=ie.data),U[G]=we,N++}o.attributes=U,o.attributesNum=N,o.index=b}function v(){let P=o.newAttributes;for(let H=0,W=P.length;H<W;H++)P[H]=0}function g(P){p(P,0)}function p(P,H){let W=o.newAttributes,b=o.enabledAttributes,U=o.attributeDivisors;W[P]=1,b[P]===0&&(n.enableVertexAttribArray(P),b[P]=1),U[P]!==H&&(n.vertexAttribDivisor(P,H),U[P]=H)}function _(){let P=o.newAttributes,H=o.enabledAttributes;for(let W=0,b=H.length;W<b;W++)H[W]!==P[W]&&(n.disableVertexAttribArray(W),H[W]=0)}function A(P,H,W,b,U,I,N){N===!0?n.vertexAttribIPointer(P,H,W,U,I):n.vertexAttribPointer(P,H,W,b,U,I)}function M(P,H,W,b){v();let U=b.attributes,I=W.getAttributes(),N=H.defaultAttributeValues;for(let Y in I){let G=I[Y];if(G.location>=0){let X=U[Y];if(X===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){let ie=X.normalized,we=X.itemSize,Ie=e.get(X);if(Ie===void 0)continue;let Z=Ie.buffer,pe=Ie.type,Me=Ie.bytesPerElement,Te=pe===n.INT||pe===n.UNSIGNED_INT||X.gpuType===Qc;if(X.isInterleavedBufferAttribute){let he=X.data,Oe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,gt=X.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Be=0;Be<G.locationSize;Be++)p(G.location+Be,he.meshPerAttribute);P.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Be=0;Be<G.locationSize;Be++)g(G.location+Be);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Be=0;Be<G.locationSize;Be++)A(G.location+Be,we/G.locationSize,pe,ie,Oe*Me,(gt+we/G.locationSize*Be)*Me,Te)}else{if(X.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)p(G.location+he,X.meshPerAttribute);P.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let he=0;he<G.locationSize;he++)g(G.location+he);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let he=0;he<G.locationSize;he++)A(G.location+he,we/G.locationSize,pe,ie,we*Me,we/G.locationSize*he*Me,Te)}}else if(N!==void 0){let ie=N[Y];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(G.location,ie);break;case 3:n.vertexAttrib3fv(G.location,ie);break;case 4:n.vertexAttrib4fv(G.location,ie);break;default:n.vertexAttrib1fv(G.location,ie)}}}}_()}function T(){B();for(let P in i){let H=i[P];for(let W in H){let b=H[W];for(let U in b){let I=b[U];for(let N in I)u(I[N].object),delete I[N];delete b[U]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let H=i[P.id];for(let W in H){let b=H[W];for(let U in b){let I=b[U];for(let N in I)u(I[N].object),delete I[N];delete b[U]}}delete i[P.id]}function x(P){for(let H in i){let W=i[H];for(let b in W){let U=W[b];if(U[P.id]===void 0)continue;let I=U[P.id];for(let N in I)u(I[N].object),delete I[N];delete U[P.id]}}}function C(P){for(let H in i){let W=i[H],b=P.isInstancedMesh===!0?P.id:0,U=W[b];if(U!==void 0){for(let I in U){let N=U[I];for(let Y in N)u(N[Y].object),delete N[Y];delete U[I]}delete W[b],Object.keys(W).length===0&&delete i[H]}}}function B(){D(),a=!0,o!==r&&(o=r,l(o.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:B,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:C,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Qb(n,e,t){let i;function r(c){i=c}function o(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function s(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let h=0;h<u;h++)d+=l[h];t.update(d,i,1)}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=s}function e_(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Qn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(x){let C=x===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==_n&&x!==Nn&&!C&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ue("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:M,maxSamples:T,samples:E}}function t_(n){let e=this,t=null,i=0,r=!1,o=!1,a=new Yn,s=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!r||m===null||m.length===0||o&&!g)o?u(null):l();else{let _=o?0:i,A=_*4,M=p.clippingState||null;c.value=M,M=u(m,d,A,h);for(let T=0;T!==A;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=h+v*4,_=d.matrixWorldInverse;s.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,M=h;A!==v;++A,M+=4)a.copy(f[A]).applyMatrix4(_,s),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Is=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ls(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ki(5,5,5),o=new Dn({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Gr});o.uniforms.tEquirect.value=t;let a=new Qt(r,o),s=t.minFilter;return t.minFilter===Kn&&(t.minFilter=on),new Zo(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(o)}},W0=256,n_=3,i_=20,hx=256,px=16,r_=3,o_=new k,a_=new Je,ku=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zo(1,10,null),this._boxMesh=new Qt(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,o={}){let{size:a=256,position:s=o_}=o,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,h=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(a_));let g=new Zo(i,r,u);return g.position.copy(s),g.update(c,e),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=h,c.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(W0,gh(e))}_fromTexture(e,t){e.mapping===qr||e.mapping===jo?this._setSize(e.image.length===0?W0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=q0(e,!1,!1),i=Math.log2(e)-n_;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=q0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),o.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qr||e.mapping===jo?(this._cubemapMaterial===null&&(this._cubemapMaterial=X0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=s_(),this._integrationMaterial=l_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/px);for(let a=0;a<=i;a++){let s=n.lodToRoughness(a,i);if(a>i-r_)o.roughness.value=s,this._renderCube(e,a,this._integrationMaterial);else{let c=s>0?Math.log2(t)+.5*Math.log2(6/(hx*Math.pow(s,4)))+.5:0;r.roughness.value=s,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c_());let i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(o,0,i)}};function q0(n,e,t){return new Is(n,{minFilter:Kn,generateMipmaps:e,type:jn,colorSpace:Ka,depthBuffer:t})}function Ds(n,e,t){return new Dn({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:ln,blending:Gr,depthTest:!1,depthWrite:!1})}function s_(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function l_(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:px}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c_(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $0(){return Ds("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function X0(){return Ds("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function u_(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?a(d):o(d)}function o(d){if(d&&d.isTexture){let h=d.mapping;if(h===Kc||h===Jc)if(e.has(d)){let m=e.get(d).texture;return s(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new Is(m.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",l),s(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,m=h===Kc||h===Jc,v=h===qr||h===jo;if(m||v){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new ku(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return m&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new ku(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function s(d,h){return h===Kc?d.mapping=qr:h===Jc&&(d.mapping=jo),d}function c(d){let h=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&h++;return h===m}function l(d){let h=d.target;h.removeEventListener("dispose",l);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function f_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Xa("WebGLRenderer: "+i+" extension not supported."),r}}}function d_(n,e,t,i){let r={},o=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function s(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",s),delete r[m.id],a.unregister(m);let v=o.get(m);v&&(e.remove(v),o.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return r[v.id]!==void 0||(v.addEventListener("dispose",s),r[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function f(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=v!==null?v.array.length:g.array.length/3-1,A=g.count>=65535?is:ns,M=new A(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){let x=v.array;p=v.version;for(let C=0,B=0;C<_;C+=3){let D=x[C+0],P=x[C+1],H=x[C+2];T[B++]=D,T[B++]=P,T[B++]=P,T[B++]=H,T[B++]=H,T[B++]=D}}else{p=g.version;for(let x=0,C=0;x<_;x+=3){let B=x+0,D=x+1,P=x+2;T[C++]=B,T[C++]=D,T[C++]=D,T[C++]=P,T[C++]=P,T[C++]=B}}M.version=p;let E=o.get(m);E&&e.remove(E),o.set(m,M)}function d(m){let v=o.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&f(m)}else f(m);return o.get(m)}function h(){for(let m in r){let v=r[m].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:d,dispose:h}}function h_(n,e,t){let i;function r(f){i=f}let o,a;function s(f){o=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,o,f*a),t.update(d,i,1)}function l(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,o,f*a,h),t.update(d,i,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,f,0,h);let v=0;for(let g=0;g<h;g++)v+=d[g];t.update(v,i,1)}this.setMode=r,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function p_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,s){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=s*(o/3);break;case n.LINES:t.lines+=s*(o/2);break;case n.LINE_STRIP:t.lines+=s*(o-1);break;case n.LINE_LOOP:t.lines+=s*o;break;case n.POINTS:t.points+=s*o;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function m_(n,e,t){let i=new WeakMap,r=new ht;function o(a,s,c){let l=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(s);if(d===void 0||d.count!==f){let B=function(){x.dispose(),i.delete(s),s.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let h=s.morphAttributes.position!==void 0,m=s.morphAttributes.normal!==void 0,v=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],_=s.morphAttributes.color||[],A=0;h===!0&&(A=1),m===!0&&(A=2),v===!0&&(A=3);let M=s.attributes.position.count*A,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*T*4*f),x=new es(E,M,T,f);x.type=Nn,x.needsUpdate=!0;let C=A*4;for(let D=0;D<f;D++){let P=g[D],H=p[D],W=_[D],b=M*T*4*D;for(let U=0;U<P.count;U++){let I=U*C;h===!0&&(r.fromBufferAttribute(P,U),E[b+I+0]=r.x,E[b+I+1]=r.y,E[b+I+2]=r.z,E[b+I+3]=0),m===!0&&(r.fromBufferAttribute(H,U),E[b+I+4]=r.x,E[b+I+5]=r.y,E[b+I+6]=r.z,E[b+I+7]=0),v===!0&&(r.fromBufferAttribute(W,U),E[b+I+8]=r.x,E[b+I+9]=r.y,E[b+I+10]=r.z,E[b+I+11]=W.itemSize===4?r.w:1)}}d={count:f,texture:x,size:new Ye(M,T)},i.set(s,d),s.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];let m=s.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function g_(n,e,t,i,r){let o=new WeakMap;function a(l){let u=r.render.frame,f=l.geometry,d=e.get(l,f);if(o.get(d)!==u&&(e.update(d),o.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),o.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;o.get(h)!==u&&(h.update(),o.set(h,u))}return d}function s(){o=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:s}}var x_={[Yd]:"LINEAR_TONE_MAPPING",[Zd]:"REINHARD_TONE_MAPPING",[Kd]:"CINEON_TONE_MAPPING",[Jd]:"ACES_FILMIC_TONE_MAPPING",[Qd]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[jd]:"CUSTOM_TONE_MAPPING"};function v_(n,e,t,i,r,o){let a=new vn(e,t,{type:n,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new In;u.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let f=new Nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Qt(u,f),h=new Yo(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,_=null,A=[],M=!1;this.setSize=function(T,E){a.setSize(T,E),s!==null&&s.setSize(T,E),c!==null&&c.setSize(T,E);for(let x=0;x<A.length;x++){let C=A[x];C.setSize&&C.setSize(T,E)}},this.setEffects=function(T){A=T,M=A.length>0&&A[0].isRenderPass===!0;let E=a.width,x=a.height;A.length>0&&s===null&&(s=new vn(E,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new vn(E,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&A.some(B=>B.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new Bi(E,x),o===!0&&(l.format=zi,l.type=$r)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let B=0;B<A.length;B++){let D=A[B];D.setSize&&D.setSize(E,x),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(T,E){if(g||T.toneMapping===fi&&A.length===0)return!1;if(_=E,E!==null){let x=E.width,C=E.height;(a.width!==x||a.height!==C)&&this.setSize(x,C)}return M===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=p,g=!0;let x=a,C=s;for(let B=0;B<A.length;B++){let D=A[B];D.enabled!==!1&&(D.render(T,C,x,E),D.needsSwap!==!1&&(x=C,C=C===s?c:s))}if(m!==T.outputColorSpace||v!==T.toneMapping){m=T.outputColorSpace,v=T.toneMapping,f.defines={},et.getTransfer(m)===ft&&(f.defines.SRGB_TRANSFER="");let B=x_[v];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(d,h),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var mx=new an,gx=new Bi(1,1),xx=new cs(1),vx=new es,yx=new Tc,wx=new ls,Y0=[],Z0=[],K0=new Float32Array(16),J0=new Float32Array(9),j0=new Float32Array(4);function ta(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,o=Y0[r];if(o===void 0&&(o=new Float32Array(r),Y0[r]=o),e!==0){i.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,n[a].toArray(o,s)}return o}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hu(n,e){let t=Z0[e];t===void 0&&(t=new Int32Array(e),Z0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function y_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function S_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,i))return;j0.set(i),n.uniformMatrix2fv(this.addr,!1,j0),Dt(t,i)}}function M_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,i))return;J0.set(i),n.uniformMatrix3fv(this.addr,!1,J0),Dt(t,i)}}function C_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,i))return;K0.set(i),n.uniformMatrix4fv(this.addr,!1,K0),Dt(t,i)}}function A_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function L_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function Vu(n){return n.version===0&&(n.compareFunction=fh,n.needsUpdate=!0),n}function F_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?o=Vu(gx):o=mx,t.setTexture2D(e||o,r)}function N_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||yx,r)}function U_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Vu(xx):o=wx,t.setTextureCube(e||o,r)}function O_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||vx,r)}function B_(n){switch(n){case 5126:return y_;case 35664:return w_;case 35665:return b_;case 35666:return __;case 35674:return S_;case 35675:return M_;case 35676:return C_;case 5124:case 35670:return A_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return R_;case 5125:return L_;case 36294:return P_;case 36295:return I_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return O_}}function k_(n,e){n.uniform1fv(this.addr,e)}function z_(n,e){let t=ta(e,this.size,2);n.uniform2fv(this.addr,t)}function H_(n,e){let t=ta(e,this.size,3);n.uniform3fv(this.addr,t)}function V_(n,e){let t=ta(e,this.size,4);n.uniform4fv(this.addr,t)}function G_(n,e){let t=ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function W_(n,e){let t=ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function q_(n,e){let t=ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $_(n,e){n.uniform1iv(this.addr,e)}function X_(n,e){n.uniform2iv(this.addr,e)}function Y_(n,e){n.uniform3iv(this.addr,e)}function Z_(n,e){n.uniform4iv(this.addr,e)}function K_(n,e){n.uniform1uiv(this.addr,e)}function J_(n,e){n.uniform2uiv(this.addr,e)}function j_(n,e){n.uniform3uiv(this.addr,e)}function Q_(n,e){n.uniform4uiv(this.addr,e)}function e3(n,e,t){let i=this.cache,r=e.length,o=Hu(t,r);It(i,o)||(n.uniform1iv(this.addr,o),Dt(i,o));let a;this.type===n.SAMPLER_2D_SHADOW?a=Vu(gx):a=mx;for(let s=0;s!==r;++s)t.setTexture2D(e[s]||a,o[s])}function t3(n,e,t){let i=this.cache,r=e.length,o=Hu(t,r);It(i,o)||(n.uniform1iv(this.addr,o),Dt(i,o));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||yx,o[a])}function n3(n,e,t){let i=this.cache,r=e.length,o=Hu(t,r);It(i,o)||(n.uniform1iv(this.addr,o),Dt(i,o));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Vu(xx):a=wx;for(let s=0;s!==r;++s)t.setTextureCube(e[s]||a,o[s])}function i3(n,e,t){let i=this.cache,r=e.length,o=Hu(t,r);It(i,o)||(n.uniform1iv(this.addr,o),Dt(i,o));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||vx,o[a])}function r3(n){switch(n){case 5126:return k_;case 35664:return z_;case 35665:return H_;case 35666:return V_;case 35674:return G_;case 35675:return W_;case 35676:return q_;case 5124:case 35670:return $_;case 35667:case 35671:return X_;case 35668:case 35672:return Y_;case 35669:case 35673:return Z_;case 5125:return K_;case 36294:return J_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return e3;case 35679:case 36299:case 36307:return t3;case 35680:case 36300:case 36308:case 36293:return n3;case 36289:case 36303:case 36311:case 36292:return i3}}var Ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=B_(t.type)}},Ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r3(t.type)}},Dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let s=r[o];s.setValue(e,t[s.id],i)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function Q0(n,e){n.seq.push(e),n.map[e.id]=e}function o3(n,e,t){let i=n.name,r=i.length;for(Rh.lastIndex=0;;){let o=Rh.exec(i),a=Rh.lastIndex,s=o[1],c=o[2]==="]",l=o[3];if(c&&(s=s|0),l===void 0||l==="["&&a+2===r){Q0(t,l===void 0?new Ph(s,n,e):new Ih(s,n,e));break}else{let f=t.map[s];f===void 0&&(f=new Dh(s),Q0(t,f)),t=f}}}var ea=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let s=e.getActiveUniform(t,a),c=e.getUniformLocation(t,s.name);o3(s,c,this)}let r=[],o=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):o.push(a);r.length>0&&(this.seq=r.concat(o))}setValue(e,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,a=t.length;o!==a;++o){let s=t[o],c=i[s.id];c.needsUpdate!==!1&&s.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,o=e.length;r!==o;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function ex(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var a3=37297,s3=0;function l3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=r;a<o;a++){let s=a+1;i.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return i.join(`
`)}var tx=new Ge;function c3(n){et._getMatrix(tx,et.workingColorSpace,n);let e=`mat3( ${tx.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Ja:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+l3(n.getShaderSource(e),s)}else return o}function u3(n,e){let t=c3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f3={[Yd]:"Linear",[Zd]:"Reinhard",[Kd]:"Cineon",[Jd]:"ACESFilmic",[Qd]:"AgX",[eh]:"Neutral",[jd]:"Custom"};function d3(n,e){let t=f3[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bu=new k;function h3(){et.getLuminanceCoefficients(Bu);let n=Bu.x.toFixed(4),e=Bu.y.toFixed(4),t=Bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function m3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function g3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(e,r),a=o.name,s=1;o.type===n.FLOAT_MAT2&&(s=2),o.type===n.FLOAT_MAT3&&(s=3),o.type===n.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:n.getAttribLocation(e,a),locationSize:s}}return t}function Ps(n){return n!==""}function ix(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(n){return n.replace(x3,v3)}function v3(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fh(t)}var y3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ox(n){return n.replace(y3,w3)}function w3(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function ax(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var b3={[bs]:"SHADOWMAP_TYPE_PCF",[Ko]:"SHADOWMAP_TYPE_VSM"};function _3(n){return b3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S3={[jo]:"ENVMAP_MODE_REFRACTION"};function M3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":S3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C3={[Xd]:"ENVMAP_BLENDING_MULTIPLY",[A0]:"ENVMAP_BLENDING_MIX",[E0]:"ENVMAP_BLENDING_ADD"};function A3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":C3[n.combine]||"ENVMAP_BLENDING_NONE"}function E3(n,e,t,i){let r=n.getContext(),o=t.defines,a=t.vertexShader,s=t.fragmentShader,c=_3(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=M3(t),f=A3(t),d=p3(t),h=m3(o),m=r.createProgram(),v,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ps).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ps).join(`
`),g.length>0&&(g+=`
`)):(v=[ax(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),g=[ax(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==fi?d3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,u3("linearToOutputTexel",t.outputColorSpace),h3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),a=Fh(a),a=ix(a,t),a=rx(a,t),s=Fh(s),s=ix(s,t),s=rx(s,t),a=ox(a),s=ox(s),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+v+a,A=p+g+s,M=ex(r,r.VERTEX_SHADER,_),T=ex(r,r.FRAGMENT_SHADER,A);r.attachShader(m,M),r.attachShader(m,T),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(D){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(m)||"",H=r.getShaderInfoLog(M)||"",W=r.getShaderInfoLog(T)||"",b=P.trim(),U=H.trim(),I=W.trim(),N=!0,Y=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,M,T);else{let G=nx(r,M,"vertex"),X=nx(r,T,"fragment");He("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+b+`
`+G+`
`+X)}else b!==""?Ue("WebGLProgram: Program Info Log:",b):(U===""||I==="")&&(Y=!1);Y&&(D.diagnostics={runnable:N,programLog:b,vertexShader:{log:U,prefix:v},fragmentShader:{log:I,prefix:g}})}r.deleteShader(M),r.deleteShader(T),x=new ea(r,m),C=g3(r,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let C;this.getAttributes=function(){return C===void 0&&E(this),C};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(m,a3)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s3++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var T3=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uh(e),t.set(e,i)),i}},Uh=class{constructor(e){this.id=T3++,this.code=e,this.usedTimes=0}};function R3(n){return n===dr||n===Es||n===Ts}function L3(n,e,t,i,r,o){let a=new Go,s=new Nh,c=new Set,l=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,C,B,D,P,H){let W=D.fog,b=P.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=e.get(x.envMap||U,I),Y=d[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Ue("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let X=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,ie=X!==void 0?X.length:0,we=0;b.morphAttributes.position!==void 0&&(we=1),b.morphAttributes.normal!==void 0&&(we=2),b.morphAttributes.color!==void 0&&(we=3);let Ie,Z,pe,Me;if(Y){let Ae=cn[Y];Ie=Ae.vertexShader,Z=Ae.fragmentShader}else{Ie=x.vertexShader,Z=x.fragmentShader;let Ae=s.getVertexShaderStage(x),at=s.getFragmentShaderStage(x);s.update(x,Ae,at),pe=Ae.id,Me=at.id}let Te=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Oe=P.isInstancedMesh===!0,gt=P.isBatchedMesh===!0,Be=!!x.map,nt=!!x.matcap,ct=!!N,Ke=ct&&N.isPMREMTexture===!0,Tt=!!x.aoMap,Mt=!!x.lightMap,zt=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,Mn=!!x.displacementMap,it=!!x.emissiveMap,lt=!!x.metalnessMap,tn=!!x.roughnessMap,Rt=x.anisotropy>0,z=x.clearcoat>0,Et=x.diffuseRoughness>0,je=x.dispersion>0,We=x.retroreflectivity>0,be=x.iridescence>0,xt=x.sheen>0,Ne=x.transmission>0,ze=Rt&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,w=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,fe=Et&&!!x.diffuseRoughnessMap,se=be&&!!x.iridescenceMap,xe=be&&!!x.iridescenceThicknessMap,me=xt&&!!x.sheenColorMap,re=xt&&!!x.sheenRoughnessMap,oe=!!x.specularMap,ve=!!x.specularColorMap,F=!!x.specularIntensityMap,ne=Ne&&!!x.transmissionMap,J=Ne&&!!x.thicknessMap,ye=!!x.gradientMap,ue=!!x.alphaMap,ge=x.alphaTest>0,Le=!!x.alphaHash,Xe=!!x.extensions,de=fi;x.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(de=n.toneMapping);let Pe=Ke?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,qe={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:Z,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:gt,batchingColor:gt&&P._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&P.instanceColor!==null,instancingMorph:Oe&&P.morphTexture!==null,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:nt,envMap:ct,envMapMode:ct&&N.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?Pe.length-1:null,envMapSize:Ke?Pe[0].width:null,aoMap:Tt,lightMap:Mt,bumpMap:zt,normalMap:pt,displacementMap:Mn,emissiveMap:it,normalMapObjectSpace:pt&&x.normalMapType===L0,normalMapTangentSpace:pt&&x.normalMapType===lh,packedNormalMap:pt&&x.normalMapType===lh&&R3(x.normalMap.format),metalnessMap:lt,roughnessMap:tn,anisotropy:Rt,anisotropyMap:ze,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:Et,diffuseRoughnessMap:fe,dispersion:je,retroreflection:We,iridescence:be,iridescenceMap:se,iridescenceThicknessMap:xe,sheen:xt,sheenColorMap:me,sheenRoughnessMap:re,specularMap:oe,specularColorMap:ve,specularIntensityMap:F,transmission:Ne,transmissionMap:ne,thicknessMap:J,gradientMap:ye,opaque:x.transparent===!1&&x.blending===Jo&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:ge,alphaHash:Le,combine:x.combine,mapUv:Be&&h(x.map.channel),aoMapUv:Tt&&h(x.aoMap.channel),lightMapUv:Mt&&h(x.lightMap.channel),bumpMapUv:zt&&h(x.bumpMap.channel),normalMapUv:pt&&h(x.normalMap.channel),displacementMapUv:Mn&&h(x.displacementMap.channel),emissiveMapUv:it&&h(x.emissiveMap.channel),metalnessMapUv:lt&&h(x.metalnessMap.channel),roughnessMapUv:tn&&h(x.roughnessMap.channel),anisotropyMapUv:ze&&h(x.anisotropyMap.channel),clearcoatMapUv:R&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&h(x.sheenRoughnessMap.channel),specularMapUv:oe&&h(x.specularMap.channel),specularColorMapUv:ve&&h(x.specularColorMap.channel),specularIntensityMapUv:F&&h(x.specularIntensityMap.channel),transmissionMapUv:ne&&h(x.transmissionMap.channel),thicknessMapUv:J&&h(x.thicknessMap.channel),alphaMapUv:ue&&h(x.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(pt||Rt),vertexNormals:!!b.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!b.attributes.uv&&(Be||ue),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||b.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:we,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:H.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&et.getTransfer(x.map.colorSpace)===ft,decodeVideoTextureEmissive:it&&x.emissiveMap.isVideoTexture===!0&&et.getTransfer(x.emissiveMap.colorSpace)===ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fn,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function v(x){let C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)C.push(B),C.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(g(C,x),p(C,x),C.push(n.outputColorSpace)),C.push(x.customProgramCacheKey),C.join()}function g(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapPMREM),x.push(C.envMapMaxLod),x.push(C.envMapSize),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.diffuseRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.numSunLights),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numSunLightShadows),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbes),x.push(C.numLightProbeGrids),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function p(x,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let C=d[x.type],B;if(C){let D=cn[C];B=Rs.clone(D.uniforms)}else B=x.uniforms;return B}function A(x,C){let B=u.get(C);return B!==void 0?++B.usedTimes:(B=new E3(n,C,x,r),l.push(B),u.set(C,B)),B}function M(x){if(--x.usedTimes===0){let C=l.indexOf(x);l[C]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){s.remove(x)}function E(){s.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:E}}function P3(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let s=n.get(a);return s===void 0&&(s={},n.set(a,s)),s}function i(a){n.delete(a)}function r(a,s,c){n.get(a)[s]=c}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function I3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function sx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lx(){let n=[],e=0,t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function s(d,h,m,v,g,p){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:h,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:p},n[e]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=m,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=p),e++,_}function c(d,h,m,v,g,p,_){_.reversedDepth===!0&&(g=-g);let A=s(d,h,m,v,g,p);m.transmission>0?i.push(A):m.transparent===!0?r.push(A):t.push(A)}function l(d,h,m,v,g,p){let _=s(d,h,m,v,g,p);m.transmission>0?i.unshift(_):m.transparent===!0?r.unshift(_):t.unshift(_)}function u(d,h){t.length>1&&t.sort(d||I3),i.length>1&&i.sort(h||sx),r.length>1&&r.sort(h||sx)}function f(){for(let d=e,h=n.length;d<h;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:c,unshift:l,finish:f,sort:u}}function D3(){let n=new WeakMap;function e(i,r){let o=n.get(i),a;return o===void 0?(a=new lx,n.set(i,[a])):r>=o.length?(a=new lx,o.push(a)):a=o[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function F3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Je};break;case"SpotLight":t={position:new k,direction:new k,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function N3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var U3=0;function O3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function B3(n){let e=new F3,t=N3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let r=new k,o=new st,a=new st;function s(l){let u=0,f=0,d=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let h=0,m=0,v=0,g=0,p=0,_=0,A=0,M=0,T=0,E=0,x=0,C=0,B=0,D=0;l.sort(O3);for(let H=0,W=l.length;H<W;H++){let b=l[H],U=b.color,I=b.intensity,N=b.distance,Y=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===dr?Y=b.shadow.map.texture:Y=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)u+=U.r*I,f+=U.g*I,d+=U.b*I;else if(b.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(b.sh.coefficients[G],I);D++}else if(b.isSunLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let X=b.shadow,ie=t.get(b);ie.shadowIntensity=X.intensity,ie.shadowBias=X.bias,ie.shadowNormalBias=X.normalBias,ie.shadowRadius=X.radius,ie.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=Y;let we=X.getViewportCount();for(let Ie=0;Ie<we;Ie++)i.sunShadowMatrix[v+Ie]=X.getMatrix(Ie),i.sunShadowCascade[v+Ie]=X._cascadeData[Ie];v+=we,m++}i.sun[h]=G,h++}else if(b.isDirectionalLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let X=b.shadow,ie=t.get(b);ie.shadowIntensity=X.intensity,ie.shadowBias=X.bias,ie.shadowNormalBias=X.normalBias,ie.shadowRadius=X.radius,ie.shadowMapSize=X.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=Y,i.directionalShadowMatrix[g]=b.shadow.matrix,T++}i.directional[g]=G,g++}else if(b.isSpotLight){let G=e.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(U).multiplyScalar(I),G.distance=N,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,i.spot[_]=G;let X=b.shadow;if(b.map&&(i.spotLightMap[C]=b.map,C++,X.updateMatrices(b),b.castShadow&&B++),i.spotLightMatrix[_]=X.matrix,b.castShadow){let ie=t.get(b);ie.shadowIntensity=X.intensity,ie.shadowBias=X.bias,ie.shadowNormalBias=X.normalBias,ie.shadowRadius=X.radius,ie.shadowMapSize=X.mapSize,i.spotShadow[_]=ie,i.spotShadowMap[_]=Y,x++}_++}else if(b.isRectAreaLight){let G=e.get(b);G.color.copy(U).multiplyScalar(I),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),i.rectArea[A]=G,A++}else if(b.isPointLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){let X=b.shadow,ie=t.get(b);ie.shadowIntensity=X.intensity,ie.shadowBias=X.bias,ie.shadowNormalBias=X.normalBias,ie.shadowRadius=X.radius,ie.shadowMapSize=X.mapSize,ie.shadowCameraNear=X.camera.near,ie.shadowCameraFar=X.camera.far,i.pointShadow[p]=ie,i.pointShadowMap[p]=Y,i.pointShadowMatrix[p]=b.shadow.matrix,E++}i.point[p]=G,p++}else if(b.isHemisphereLight){let G=e.get(b);G.skyColor.copy(b.color).multiplyScalar(I),G.groundColor.copy(b.groundColor).multiplyScalar(I),i.hemi[M]=G,M++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let P=i.hash;(P.sunLength!==h||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==A||P.hemiLength!==M||P.numSunShadows!==m||P.numDirectionalShadows!==T||P.numPointShadows!==E||P.numSpotShadows!==x||P.numSpotMaps!==C||P.numLightProbes!==D)&&(i.sun.length=h,i.directional.length=g,i.spot.length=_,i.rectArea.length=A,i.point.length=p,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+C-B,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=D,P.sunLength=h,P.directionalLength=g,P.pointLength=p,P.spotLength=_,P.rectAreaLength=A,P.hemiLength=M,P.numSunShadows=m,P.numDirectionalShadows=T,P.numPointShadows=E,P.numSpotShadows=x,P.numSpotMaps=C,P.numLightProbes=D,i.version=U3++)}function c(l,u){let f=0,d=0,h=0,m=0,v=0,g=0,p=u.matrixWorldInverse;for(let _=0,A=l.length;_<A;_++){let M=l[_];if(M.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),f++}else if(M.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(M.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let T=i.point[h];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:s,setupView:c,state:i}}function cx(n){let e=new B3(n),t=[],i=[],r=[];function o(f){u.camera=f,t.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function s(f){i.push(f)}function c(){e.setup(t),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:s}}function k3(n){let e=new WeakMap;function t(r,o=0){let a=e.get(r),s;return a===void 0?(s=new cx(n),e.set(r,[s])):o>=a.length?(s=new cx(n),a.push(s)):s=a[o],s}function i(){e=new WeakMap}return{get:t,dispose:i}}var z3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,V3=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],G3=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],ux=new st,Ls=new k,Lh=new k;function W3(n,e,t){let i=new Hr,r=new Ye,o=new Ye,a=new ht,s=new Uc,c=new Oc,l={},u=t.maxTextureSize,f={[fr]:ln,[ln]:fr,[Fn]:Fn},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:z3,fragmentShader:H3}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new In;m.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let p=this.type;this.render=function(E,x,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===s0&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let B=n.getRenderTarget(),D=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Gr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let W=p!==this.type;W&&x.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(U=>U.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,U=E.length;b<U;b++){let I=E[b],N=I.shadow;if(N===void 0){Ue("WebGLShadowMap:",I,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let Y=N.getFrameExtents();r.multiply(Y),o.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/Y.x),r.x=o.x*Y.x,N.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/Y.y),r.y=o.y*Y.y,N.mapSize.y=o.y));let G=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=G,N.map===null||W===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ko){if(I.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new vn(r.x,r.y,{format:dr,type:jn,minFilter:on,magFilter:on,generateMipmaps:!1}),N.map.texture.name=I.name+".shadowMap",N.map.depthTexture=new Bi(r.x,r.y,Nn),N.map.depthTexture.name=I.name+".shadowMapDepth",N.map.depthTexture.format=Oi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Bt,N.map.depthTexture.magFilter=Bt}else I.isPointLight?(N.map=new Is(r.x),N.map.depthTexture=new cs(r.x,Jn)):(N.map=new vn(r.x,r.y),N.map.depthTexture=new Bi(r.x,r.y,Jn)),N.map.depthTexture.name=I.name+".shadowMap",N.map.depthTexture.format=Oi,this.type===bs?(N.map.depthTexture.compareFunction=G?uh:ch,N.map.depthTexture.minFilter=on,N.map.depthTexture.magFilter=on):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Bt,N.map.depthTexture.magFilter=Bt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);let X=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();I.isPointLight!==!0&&N.updateMatrices(I,C);let ie=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:C.layers;for(let we=0;we<X;we++){let Ie=N.getCamera(we);if(I.isPointLight){let Z=N.camera,pe=N.matrix,Me=I.distance||Z.far;Me!==Z.far&&(Z.far=Me,Z.updateProjectionMatrix()),Ls.setFromMatrixPosition(I.matrixWorld),Z.position.copy(Ls),Lh.copy(Z.position),Lh.add(V3[we]),Z.up.copy(G3[we]),Z.lookAt(Lh),Z.updateMatrixWorld(),pe.makeTranslation(-Ls.x,-Ls.y,-Ls.z),ux.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),N._frustum.setFromProjectionMatrix(ux,Z.coordinateSystem,Z.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,we),n.clear();else{we===0&&(n.setRenderTarget(N.map),n.clear());let Z=N.getViewport(we);a.set(o.x*Z.x,o.y*Z.y,o.x*Z.z,o.y*Z.w),H.viewport(a)}i=N.getFrustum(we),M(x,C,Ie,I,ie,this.type)}N.isPointLightShadow!==!0&&this.type===Ko&&_(N,C),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(B,D,P)};function _(E,x){let C=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new vn(r.x,r.y,{format:dr,type:jn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,C,d,v,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,C,h,v,null)}function A(E,x,C,B){let D=null,P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)D=P;else if(D=C.isPointLight===!0?c:s,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=D.uuid,W=x.uuid,b=l[H];b===void 0&&(b={},l[H]=b);let U=b[W];U===void 0&&(U=D.clone(),b[W]=U,x.addEventListener("dispose",T)),D=U}if(D.visible=x.visible,D.wireframe=x.wireframe,B===Ko?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:f[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,C.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let H=n.properties.get(D);H.light=C}return D}function M(E,x,C,B,D,P){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Ko)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let b=e.update(E),U=E.material;if(Array.isArray(U)){let I=b.groups;for(let N=0,Y=I.length;N<Y;N++){let G=I[N],X=U[G.materialIndex];if(X&&X.visible){let ie=A(E,X,B,P);E.onBeforeShadow(n,E,x,C,b,ie,G),n.renderBufferDirect(C,null,b,ie,E,G),E.onAfterShadow(n,E,x,C,b,ie,G)}}}else if(U.visible){let I=A(E,U,B,P);E.onBeforeShadow(n,E,x,C,b,I,null),n.renderBufferDirect(C,null,b,I,E,null),E.onAfterShadow(n,E,x,C,b,I,null)}}let W=E.children;for(let b=0,U=W.length;b<U;b++)M(W[b],x,C,B,D,P)}function T(E){E.target.removeEventListener("dispose",T);for(let C in l){let B=l[C],D=E.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function q3(n,e){function t(){let F=!1,ne=new ht,J=null,ye=new ht(0,0,0,0);return{setMask:function(ue){J!==ue&&!F&&(n.colorMask(ue,ue,ue,ue),J=ue)},setLocked:function(ue){F=ue},setClear:function(ue,ge,Le,Xe,de){de===!0&&(ue*=Xe,ge*=Xe,Le*=Xe),ne.set(ue,ge,Le,Xe),ye.equals(ne)===!1&&(n.clearColor(ue,ge,Le,Xe),ye.copy(ne))},reset:function(){F=!1,J=null,ye.set(-1,0,0,0)}}}function i(){let F=!1,ne=!1,J=null,ye=null,ue=null;return{setReversed:function(ge){if(ne!==ge){let Le=e.get("EXT_clip_control");ge?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ne=ge;let Xe=ue;ue=null,this.setClear(Xe)}},getReversed:function(){return ne},setTest:function(ge){ge?he(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(ge){J!==ge&&!F&&(n.depthMask(ge),J=ge)},setFunc:function(ge){if(ne&&(ge=z0[ge]),ye!==ge){switch(ge){case gc:n.depthFunc(n.NEVER);break;case xc:n.depthFunc(n.ALWAYS);break;case vc:n.depthFunc(n.LESS);break;case Bo:n.depthFunc(n.LEQUAL);break;case yc:n.depthFunc(n.EQUAL);break;case wc:n.depthFunc(n.GEQUAL);break;case bc:n.depthFunc(n.GREATER);break;case _c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=ge}},setLocked:function(ge){F=ge},setClear:function(ge){ue!==ge&&(ue=ge,ne&&(ge=1-ge),n.clearDepth(ge))},reset:function(){F=!1,J=null,ye=null,ue=null,ne=!1}}}function r(){let F=!1,ne=null,J=null,ye=null,ue=null,ge=null,Le=null,Xe=null,de=null;return{setTest:function(Pe){F||(Pe?he(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(Pe){ne!==Pe&&!F&&(n.stencilMask(Pe),ne=Pe)},setFunc:function(Pe,qe,Ae){(J!==Pe||ye!==qe||ue!==Ae)&&(n.stencilFunc(Pe,qe,Ae),J=Pe,ye=qe,ue=Ae)},setOp:function(Pe,qe,Ae){(ge!==Pe||Le!==qe||Xe!==Ae)&&(n.stencilOp(Pe,qe,Ae),ge=Pe,Le=qe,Xe=Ae)},setLocked:function(Pe){F=Pe},setClear:function(Pe){de!==Pe&&(n.clearStencil(Pe),de=Pe)},reset:function(){F=!1,ne=null,J=null,ye=null,ue=null,ge=null,Le=null,Xe=null,de=null}}}let o=new t,a=new i,s=new r,c={},l=new WeakMap,u={},f={},d={},h=new WeakMap,m=[],v=null,g=!1,p=null,_=null,A=null,M=null,T=null,E=null,x=null,C=new Je(0,0,0),B=0,D=!1,P=null,H=null,W=null,b=null,U=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Y=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=Y>=2);let X=null,ie={},we=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),Z=new ht().fromArray(we),pe=new ht().fromArray(Ie);function Me(F,ne,J,ye){let ue=new Uint8Array(4),ge=n.createTexture();n.bindTexture(F,ge),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<J;Le++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(ne+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return ge}let Te={};Te[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),he(n.DEPTH_TEST),a.setFunc(Bo),zt(!1),pt(Hd),he(n.CULL_FACE),Tt(Gr);function he(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Oe(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function gt(F,ne){return d[F]!==ne?(n.bindFramebuffer(F,ne),d[F]=ne,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ne),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Be(F,ne){let J=m,ye=!1;if(F){J=h.get(ne),J===void 0&&(J=[],h.set(ne,J));let ue=F.textures;if(J.length!==ue.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Le=ue.length;ge<Le;ge++)J[ge]=n.COLOR_ATTACHMENT0+ge;J.length=ue.length,ye=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ye=!0);ye&&n.drawBuffers(J)}function nt(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let ct={[Wr]:n.FUNC_ADD,[c0]:n.FUNC_SUBTRACT,[u0]:n.FUNC_REVERSE_SUBTRACT};ct[f0]=n.MIN,ct[d0]=n.MAX;let Ke={[h0]:n.ZERO,[p0]:n.ONE,[m0]:n.SRC_COLOR,[qd]:n.SRC_ALPHA,[b0]:n.SRC_ALPHA_SATURATE,[y0]:n.DST_COLOR,[x0]:n.DST_ALPHA,[g0]:n.ONE_MINUS_SRC_COLOR,[$d]:n.ONE_MINUS_SRC_ALPHA,[w0]:n.ONE_MINUS_DST_COLOR,[v0]:n.ONE_MINUS_DST_ALPHA,[_0]:n.CONSTANT_COLOR,[S0]:n.ONE_MINUS_CONSTANT_COLOR,[M0]:n.CONSTANT_ALPHA,[C0]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(F,ne,J,ye,ue,ge,Le,Xe,de,Pe){if(F===Gr){g===!0&&(Oe(n.BLEND),g=!1);return}if(g===!1&&(he(n.BLEND),g=!0),F!==l0){if(F!==p||Pe!==D){if((_!==Wr||T!==Wr)&&(n.blendEquation(n.FUNC_ADD),_=Wr,T=Wr),Pe)switch(F){case Jo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vd:n.blendFunc(n.ONE,n.ONE);break;case Gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:He("WebGLState: Invalid blending: ",F);break}else switch(F){case Jo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gd:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wd:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",F);break}A=null,M=null,E=null,x=null,C.set(0,0,0),B=0,p=F,D=Pe}return}ue=ue||ne,ge=ge||J,Le=Le||ye,(ne!==_||ue!==T)&&(n.blendEquationSeparate(ct[ne],ct[ue]),_=ne,T=ue),(J!==A||ye!==M||ge!==E||Le!==x)&&(n.blendFuncSeparate(Ke[J],Ke[ye],Ke[ge],Ke[Le]),A=J,M=ye,E=ge,x=Le),(Xe.equals(C)===!1||de!==B)&&(n.blendColor(Xe.r,Xe.g,Xe.b,de),C.copy(Xe),B=de),p=F,D=!1}function Mt(F,ne){F.side===Fn?Oe(n.CULL_FACE):he(n.CULL_FACE);let J=F.side===ln;ne&&(J=!J),zt(J),F.blending===Jo&&F.transparent===!1?Tt(Gr):Tt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),o.setMask(F.colorWrite);let ye=F.stencilWrite;s.setTest(ye),ye&&(s.setMask(F.stencilWriteMask),s.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),s.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),it(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(F){P!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),P=F)}function pt(F){F!==o0?(he(n.CULL_FACE),F!==H&&(F===Hd?n.cullFace(n.BACK):F===a0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),H=F}function Mn(F){F!==W&&(N&&n.lineWidth(F),W=F)}function it(F,ne,J){F?(he(n.POLYGON_OFFSET_FILL),(b!==ne||U!==J)&&(b=ne,U=J,a.getReversed()&&(ne=-ne,J=-J),n.polygonOffset(ne,J))):Oe(n.POLYGON_OFFSET_FILL)}function lt(F){F?he(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function tn(F){F===void 0&&(F=n.TEXTURE0+I-1),X!==F&&(n.activeTexture(F),X=F)}function Rt(F,ne,J){J===void 0&&(X===null?J=n.TEXTURE0+I-1:J=X);let ye=ie[J];ye===void 0&&(ye={type:void 0,texture:void 0},ie[J]=ye),(ye.type!==F||ye.texture!==ne)&&(X!==J&&(n.activeTexture(J),X=J),n.bindTexture(F,ne||Te[F]),ye.type=F,ye.texture=ne)}function z(){let F=ie[X];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(F){He("WebGLState:",F)}}function je(){try{n.compressedTexImage3D(...arguments)}catch(F){He("WebGLState:",F)}}function We(){try{n.texSubImage2D(...arguments)}catch(F){He("WebGLState:",F)}}function be(){try{n.texSubImage3D(...arguments)}catch(F){He("WebGLState:",F)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){He("WebGLState:",F)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(F){He("WebGLState:",F)}}function ze(){try{n.texStorage2D(...arguments)}catch(F){He("WebGLState:",F)}}function R(){try{n.texStorage3D(...arguments)}catch(F){He("WebGLState:",F)}}function w(){try{n.texImage2D(...arguments)}catch(F){He("WebGLState:",F)}}function q(){try{n.texImage3D(...arguments)}catch(F){He("WebGLState:",F)}}function fe(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function se(F,ne){f[F]!==ne&&(n.pixelStorei(F,ne),f[F]=ne)}function xe(F){Z.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function me(F){pe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),pe.copy(F))}function re(F,ne){let J=l.get(ne);J===void 0&&(J=new WeakMap,l.set(ne,J));let ye=J.get(F);ye===void 0&&(ye=n.getUniformBlockIndex(ne,F.name),n.uniformBlockBinding(ne,ye,ye),J.set(F,ye))}function oe(F,ne,J){let ue=l.get(ne).get(F);c[ue]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,J),c[ue]=J)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,ie={},d={},c={},h=new WeakMap,m=[],v=null,g=!1,p=null,_=null,A=null,M=null,T=null,E=null,x=null,C=new Je(0,0,0),B=0,D=!1,P=null,H=null,W=null,b=null,U=null,Z.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:he,disable:Oe,bindFramebuffer:gt,drawBuffers:Be,useProgram:nt,setBlending:Tt,setMaterial:Mt,setFlipSided:zt,setCullFace:pt,setLineWidth:Mn,setPolygonOffset:it,setScissorTest:lt,activeTexture:tn,bindTexture:Rt,unbindTexture:z,compressedTexImage2D:Et,compressedTexImage3D:je,texImage2D:w,texImage3D:q,pixelStorei:se,getParameter:fe,updateUBOMapping:re,uniformBlockBinding:oe,texStorage2D:ze,texStorage3D:R,texSubImage2D:We,texSubImage3D:be,compressedTexSubImage2D:xt,compressedTexSubImage3D:Ne,scissor:xe,viewport:me,reset:ve}}function $3(n,e,t,i,r,o,a){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,u=new WeakMap,f=new Set,d,h=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,w){return g?new OffscreenCanvas(R,w):ko("canvas")}function _(R,w,q){let fe=1,se=ze(R);if((se.width>q||se.height>q)&&(fe=q/Math.max(se.width,se.height)),fe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let xe=Math.floor(fe*se.width),me=Math.floor(fe*se.height);d===void 0&&(d=p(xe,me));let re=w?p(xe,me):d;return re.width=xe,re.height=me,re.getContext("2d").drawImage(R,0,0,xe,me),Ue("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+xe+"x"+me+")."),re}else return"data"in R&&Ue("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function A(R){return R.generateMipmaps}function M(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,w,q,fe,se,xe=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;fe&&(me=e.get("EXT_texture_norm16"),me||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=w;if(w===n.RED&&(q===n.FLOAT&&(re=n.R32F),q===n.HALF_FLOAT&&(re=n.R16F),q===n.UNSIGNED_BYTE&&(re=n.R8),q===n.UNSIGNED_SHORT&&me&&(re=me.R16_EXT),q===n.SHORT&&me&&(re=me.R16_SNORM_EXT)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.R8UI),q===n.UNSIGNED_SHORT&&(re=n.R16UI),q===n.UNSIGNED_INT&&(re=n.R32UI),q===n.BYTE&&(re=n.R8I),q===n.SHORT&&(re=n.R16I),q===n.INT&&(re=n.R32I)),w===n.RG&&(q===n.FLOAT&&(re=n.RG32F),q===n.HALF_FLOAT&&(re=n.RG16F),q===n.UNSIGNED_BYTE&&(re=n.RG8),q===n.UNSIGNED_SHORT&&me&&(re=me.RG16_EXT),q===n.SHORT&&me&&(re=me.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.RG8UI),q===n.UNSIGNED_SHORT&&(re=n.RG16UI),q===n.UNSIGNED_INT&&(re=n.RG32UI),q===n.BYTE&&(re=n.RG8I),q===n.SHORT&&(re=n.RG16I),q===n.INT&&(re=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.RGB8UI),q===n.UNSIGNED_SHORT&&(re=n.RGB16UI),q===n.UNSIGNED_INT&&(re=n.RGB32UI),q===n.BYTE&&(re=n.RGB8I),q===n.SHORT&&(re=n.RGB16I),q===n.INT&&(re=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),q===n.UNSIGNED_INT&&(re=n.RGBA32UI),q===n.BYTE&&(re=n.RGBA8I),q===n.SHORT&&(re=n.RGBA16I),q===n.INT&&(re=n.RGBA32I)),w===n.RGB&&(q===n.UNSIGNED_SHORT&&me&&(re=me.RGB16_EXT),q===n.SHORT&&me&&(re=me.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),w===n.RGBA){let oe=xe?Ja:et.getTransfer(se);q===n.FLOAT&&(re=n.RGBA32F),q===n.HALF_FLOAT&&(re=n.RGBA16F),q===n.UNSIGNED_BYTE&&(re=oe===ft?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&me&&(re=me.RGBA16_EXT),q===n.SHORT&&me&&(re=me.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(R,w){let q;return R?w===null||w===Jn||w===$r?q=n.DEPTH24_STENCIL8:w===Nn?q=n.DEPTH32F_STENCIL8:w===Qo&&(q=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Jn||w===$r?q=n.DEPTH_COMPONENT24:w===Nn?q=n.DEPTH_COMPONENT32F:w===Qo&&(q=n.DEPTH_COMPONENT16),q}function C(R,w){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bt&&R.minFilter!==on?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function B(R){let w=new WeakRef(R);i.get(R).__ref=w,m.add(w),v.register(R,w,w)}function D(R){let w=i.get(R).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function P(R){W(R.target)}function H(R){b(R.target)}function W(R){R.removeEventListener("dispose",P),D(R),I(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function b(R){R.removeEventListener("dispose",H),D(R),Y(R)}function U(){for(let R of m){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?b(w):W(w))}m.clear(),f.clear()}function I(R){let w=i.get(R);if(w.__webglInit===void 0)return;let q=R.source,fe=h.get(q);if(fe){let se=fe[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&N(R),Object.keys(fe).length===0&&h.delete(q)}i.remove(R)}function N(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let q=R.source,fe=h.get(q);delete fe[w.__cacheKey],a.memory.textures--}function Y(R){let w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&W(q),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let xe=0;xe<w.__webglFramebuffer[se].length;xe++)n.deleteFramebuffer(w.__webglFramebuffer[se][xe]);else n.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)n.deleteFramebuffer(w.__webglFramebuffer[se]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let fe=R.textures;for(let se=0,xe=fe.length;se<xe;se++){let me=i.get(fe[se]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(fe[se])}i.remove(R)}let G=0;function X(){G=0}function ie(){return G}function we(R){G=R}function Ie(){let R=G;return R>=r.maxTextures&&Ue("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,R}function Z(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function pe(R,w){let q=i.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let fe=R.image;if(fe===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(q,R,w);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function Me(R,w){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){Mt(q,R,w);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function Te(R,w){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){Mt(q,R,w);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function he(R,w){let q=i.get(R);if(R.version>0&&q.__version!==R.version){zt(q,R,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}let Oe={[Sc]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[Mc]:n.MIRRORED_REPEAT},gt={[Bt]:n.NEAREST,[T0]:n.NEAREST_MIPMAP_NEAREST,[_s]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[jc]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},Be={[I0]:n.NEVER,[fh]:n.ALWAYS,[D0]:n.LESS,[ch]:n.LEQUAL,[F0]:n.EQUAL,[uh]:n.GEQUAL,[N0]:n.GREATER,[U0]:n.NOTEQUAL};function nt(R,w){if(w.type===Nn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===on||w.magFilter===jc||w.magFilter===_s||w.magFilter===Kn||w.minFilter===on||w.minFilter===jc||w.minFilter===_s||w.minFilter===Kn)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Oe[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Oe[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Oe[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,gt[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,gt[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Bt||w.minFilter!==_s&&w.minFilter!==Kn||w.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ct(R,w){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P),B(w));let fe=w.source,se=h.get(fe);se===void 0&&(se={},h.set(fe,se));let xe=Z(w);if(xe!==R.__cacheKey){se[xe]===void 0&&(se[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),se[xe].usedTimes++;let me=se[R.__cacheKey];me!==void 0&&(se[R.__cacheKey].usedTimes--,me.usedTimes===0&&N(w)),R.__cacheKey=xe,R.__webglTexture=se[xe].texture}return q}function Ke(R,w,q){return Math.floor(Math.floor(R/q)/w)}function Tt(R,w,q,fe){let xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,q,fe,w.data);else{xe.sort((F,ne)=>F.start-ne.start);let me=0;for(let F=1;F<xe.length;F++){let ne=xe[me],J=xe[F],ye=ne.start+ne.count,ue=Ke(J.start,w.width,4),ge=Ke(ne.start,w.width,4);J.start<=ye+1&&ue===ge&&Ke(J.start+J.count-1,w.width,4)===ue?ne.count=Math.max(ne.count,J.start+J.count-ne.start):(++me,xe[me]=J)}xe.length=me+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let F=0,ne=xe.length;F<ne;F++){let J=xe[F],ye=Math.floor(J.start/4),ue=Math.ceil(J.count/4),ge=ye%w.width,Le=Math.floor(ye/w.width),Xe=ue,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,ge,Le,Xe,de,q,fe,w.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function Mt(R,w,q){let fe=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(fe=n.TEXTURE_3D);let se=ct(R,w),xe=w.source;t.bindTexture(fe,R.__webglTexture,n.TEXTURE0+q);let me=i.get(xe);if(xe.version!==me.__version||se===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let de=et.getPrimaries(et.workingColorSpace),Pe=w.colorSpace===Hi?null:et.getPrimaries(w.colorSpace),qe=w.colorSpace===Hi||de===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let oe=_(w.image,!1,r.maxTextureSize);oe=Ne(w,oe);let ve=o.convert(w.format,w.colorSpace),F=o.convert(w.type),ne=E(w.internalFormat,ve,F,w.normalized,w.colorSpace,w.isVideoTexture);nt(fe,w);let J,ye=w.mipmaps,ue=w.isVideoTexture!==!0,ge=me.__version===void 0||se===!0,Le=xe.dataReady,Xe=C(w,oe);if(w.isDepthTexture)ne=x(w.format===zi,w.type),ge&&(ue?t.texStorage2D(n.TEXTURE_2D,1,ne,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,ne,oe.width,oe.height,0,ve,F,null));else if(w.isDataTexture)if(ye.length>0){ue&&ge&&t.texStorage2D(n.TEXTURE_2D,Xe,ne,ye[0].width,ye[0].height);for(let de=0,Pe=ye.length;de<Pe;de++)J=ye[de],ue?Le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,J.width,J.height,ve,F,J.data):t.texImage2D(n.TEXTURE_2D,de,ne,J.width,J.height,0,ve,F,J.data);w.generateMipmaps=!1}else ue?(ge&&t.texStorage2D(n.TEXTURE_2D,Xe,ne,oe.width,oe.height),Le&&Tt(w,oe,ve,F)):t.texImage2D(n.TEXTURE_2D,0,ne,oe.width,oe.height,0,ve,F,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,ne,ye[0].width,ye[0].height,oe.depth);for(let de=0,Pe=ye.length;de<Pe;de++)if(J=ye[de],w.format!==Qn)if(ve!==null)if(ue){if(Le)if(w.layerUpdates.size>0){let qe=Sh(J.width,J.height,w.format,w.type);for(let Ae of w.layerUpdates){let at=J.data.subarray(Ae*qe/J.data.BYTES_PER_ELEMENT,(Ae+1)*qe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ae,J.width,J.height,1,ve,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,oe.depth,ve,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,ne,J.width,J.height,oe.depth,0,J.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,oe.depth,ve,F,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,ne,J.width,J.height,oe.depth,0,ve,F,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ue&&ge&&t.texStorage2D(n.TEXTURE_2D,Xe,ne,ye[0].width,ye[0].height);for(let de=0,Pe=ye.length;de<Pe;de++)J=ye[de],w.format!==Qn?ve!==null?ue?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,J.width,J.height,ve,J.data):t.compressedTexImage2D(n.TEXTURE_2D,de,ne,J.width,J.height,0,J.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,J.width,J.height,ve,F,J.data):t.texImage2D(n.TEXTURE_2D,de,ne,J.width,J.height,0,ve,F,J.data)}else if(w.isDataArrayTexture)if(ue){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,ne,oe.width,oe.height,oe.depth),Le)if(w.layerUpdates.size>0){let de=Sh(oe.width,oe.height,w.format,w.type);for(let Pe of w.layerUpdates){let qe=oe.data.subarray(Pe*de/oe.data.BYTES_PER_ELEMENT,(Pe+1)*de/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pe,oe.width,oe.height,1,ve,F,qe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ve,F,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,oe.width,oe.height,oe.depth,0,ve,F,oe.data);else if(w.isData3DTexture)ue?(ge&&t.texStorage3D(n.TEXTURE_3D,Xe,ne,oe.width,oe.height,oe.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ve,F,oe.data)):t.texImage3D(n.TEXTURE_3D,0,ne,oe.width,oe.height,oe.depth,0,ve,F,oe.data);else if(w.isFramebufferTexture){if(ge)if(ue)t.texStorage2D(n.TEXTURE_2D,Xe,ne,oe.width,oe.height);else{let de=oe.width,Pe=oe.height;for(let qe=0;qe<Xe;qe++)t.texImage2D(n.TEXTURE_2D,qe,ne,de,Pe,0,ve,F,null),de>>=1,Pe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let de=n.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),oe.parentNode!==de){de.appendChild(oe),f.add(w),de.onpaint=Pe=>{let qe=Pe.changedElements;for(let Ae of f)qe.includes(Ae.image)&&(Ae.needsUpdate=!0)},de.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{let qe=n.RGBA,Ae=n.RGBA,at=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qe,Ae,at,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ye.length>0){if(ue&&ge){let de=ze(ye[0]);t.texStorage2D(n.TEXTURE_2D,Xe,ne,de.width,de.height)}for(let de=0,Pe=ye.length;de<Pe;de++)J=ye[de],ue?Le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ve,F,J):t.texImage2D(n.TEXTURE_2D,de,ne,ve,F,J);w.generateMipmaps=!1}else if(ue){if(ge){let de=ze(oe);t.texStorage2D(n.TEXTURE_2D,Xe,ne,de.width,de.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,F,oe)}else t.texImage2D(n.TEXTURE_2D,0,ne,ve,F,oe);A(w)&&w.mipmapsAutoUpdate===!0&&M(fe),me.__version=xe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function zt(R,w,q){if(w.image.length!==6)return;let fe=ct(R,w),se=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let xe=i.get(se);if(se.version!==xe.__version||fe===!0){t.activeTexture(n.TEXTURE0+q);let me=et.getPrimaries(et.workingColorSpace),re=w.colorSpace===Hi?null:et.getPrimaries(w.colorSpace),oe=w.colorSpace===Hi||me===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ve=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,ne=[];for(let Ae=0;Ae<6;Ae++)!ve&&!F?ne[Ae]=_(w.image[Ae],!0,r.maxCubemapSize):ne[Ae]=F?w.image[Ae].image:w.image[Ae],ne[Ae]=Ne(w,ne[Ae]);let J=ne[0],ye=o.convert(w.format,w.colorSpace),ue=o.convert(w.type),ge=E(w.internalFormat,ye,ue,w.normalized,w.colorSpace),Le=w.isVideoTexture!==!0,Xe=xe.__version===void 0||fe===!0,de=se.dataReady,Pe=C(w,J);nt(n.TEXTURE_CUBE_MAP,w);let qe;if(w.isDepthTexture){if(ge=x(w.format===zi,w.type),Xe)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,J.width,J.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ge,J.width,J.height,0,ye,ue,null)}else if(ve){Le&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,ge,J.width,J.height);for(let Ae=0;Ae<6;Ae++){qe=ne[Ae].mipmaps;for(let at=0;at<qe.length;at++){let bt=qe[at];w.format!==Qn?ye!==null?Le?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,bt.width,bt.height,ye,bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,ge,bt.width,bt.height,0,bt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,bt.width,bt.height,ye,ue,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,ge,bt.width,bt.height,0,ye,ue,bt.data)}}}else{if(qe=w.mipmaps,Le&&Xe){qe.length>0&&Pe++;let Ae=ze(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,ge,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(F){Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ne[Ae].width,ne[Ae].height,ye,ue,ne[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ge,ne[Ae].width,ne[Ae].height,0,ye,ue,ne[Ae].data);for(let at=0;at<qe.length;at++){let ni=qe[at].image[Ae].image;Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,ni.width,ni.height,ye,ue,ni.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,ge,ni.width,ni.height,0,ye,ue,ni.data)}}else{Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ye,ue,ne[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ge,ye,ue,ne[Ae]);for(let at=0;at<qe.length;at++){let bt=qe[at];Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,ye,ue,bt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,ge,ye,ue,bt.image[Ae])}}}A(w)&&w.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),xe.__version=se.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function pt(R,w,q,fe,se,xe){let me=o.convert(q.format,q.colorSpace),re=o.convert(q.type),oe=E(q.internalFormat,me,re,q.normalized,q.colorSpace),ve=i.get(w),F=i.get(q);if(F.__renderTarget=w,!ve.__hasExternalTextures){let ne=Math.max(1,w.width>>xe),J=Math.max(1,w.height>>xe);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,xe,oe,ne,J,w.depth,0,me,re,null):t.texImage2D(se,xe,oe,ne,J,0,me,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),be(w)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,se,F.__webglTexture,0,We(w)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,se,F.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mn(R,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let fe=w.depthTexture,se=fe&&fe.isDepthTexture?fe.type:null,xe=x(w.stencilBuffer,se),me=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(w)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We(w),xe,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,We(w),xe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,R)}else{let fe=w.textures;for(let se=0;se<fe.length;se++){let xe=fe[se],me=o.convert(xe.format,xe.colorSpace),re=o.convert(xe.type),oe=E(xe.internalFormat,me,re,xe.normalized,xe.colorSpace);be(w)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We(w),oe,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,We(w),oe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,oe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(R,w,q){let fe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(w.depthTexture);se.__renderTarget=w;let xe=fe?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||xe.width!==w.width||xe.height!==w.height)&&(xe.width=w.width,xe.height=w.height,w.depthTexture.needsUpdate=!0),fe?he(w.depthTexture,0):pe(w.depthTexture,0);let me=se.__webglTexture,re=We(w),oe=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ve=w.depthTexture.format===zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Oi)be(w)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,oe,me,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,ve,oe,me,0);else if(w.depthTexture.format===zi)be(w)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,oe,me,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,ve,oe,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(R){let w=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let fe=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),fe){let se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,fe.removeEventListener("dispose",se)};fe.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=fe}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let fe=0;fe<6;fe++)it(w.__webglFramebuffer[fe],R,fe);else R.texture.mipmaps.length>0?it(w.__webglFramebuffer[0],R,0):it(w.__webglFramebuffer,R,0);else if(q){w.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[fe]),w.__webglDepthbuffer[fe]===void 0)w.__webglDepthbuffer[fe]=n.createRenderbuffer(),Mn(w.__webglDepthbuffer[fe],R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,xe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Mn(w.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function tn(R,w,q){let fe=i.get(R);w!==void 0&&pt(fe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&lt(R)}function Rt(R){let w=R.texture,q=i.get(R),fe=i.get(w);R.addEventListener("dispose",H),B(R);let se=R.textures,xe=R.isWebGLCubeRenderTarget===!0,me=se.length>1;if(me||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=w.version,a.memory.textures++),xe){q.__webglFramebuffer=[];for(let re=0;re<6;re++)if(w.mipmaps.length>0){q.__webglFramebuffer[re]=[];for(let oe=0;oe<w.mipmaps.length;oe++)q.__webglFramebuffer[re][oe]=n.createFramebuffer()}else q.__webglFramebuffer[re]=n.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let re=0;re<w.mipmaps.length;re++)q.__webglFramebuffer[re]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(me)for(let re=0,oe=se.length;re<oe;re++){let ve=i.get(se[re]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let re=0;re<se.length;re++){let oe=se[re];q.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[re]);let ve=o.convert(oe.format,oe.colorSpace),F=o.convert(oe.type),ne=E(oe.internalFormat,ve,F,oe.normalized,oe.colorSpace,R.isXRRenderTarget===!0),J=We(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,ne,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,q.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Mn(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),nt(n.TEXTURE_CUBE_MAP,w);for(let re=0;re<6;re++)if(w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)pt(q.__webglFramebuffer[re][oe],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else pt(q.__webglFramebuffer[re],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);A(w)?M(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(me){for(let re=0,oe=se.length;re<oe;re++){let ve=se[re],F=i.get(ve),ne=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,F.__webglTexture),nt(ne,ve),pt(q.__webglFramebuffer,R,ve,n.COLOR_ATTACHMENT0+re,ne,0),A(ve)&&M(ne)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,fe.__webglTexture),nt(re,w),w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)pt(q.__webglFramebuffer[oe],R,w,n.COLOR_ATTACHMENT0,re,oe);else pt(q.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,re,0);A(w)?M(re):w.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&lt(R)}function z(R){let w=R.textures;for(let q=0,fe=w.length;q<fe;q++){let se=w[q];if(A(se)&&se.mipmapsAutoUpdate===!0){let xe=T(R),me=i.get(se).__webglTexture;t.bindTexture(xe,me),M(xe),t.unbindTexture()}}}let Et=[];function je(R){if(R.samples>0){if(be(R)===!1){let w=R.textures,q=R.width,fe=R.height,se=n.COLOR_BUFFER_BIT,xe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(R),re=w.length>1;if(re)for(let ve=0;ve<w.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ve=0;ve<w.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[ve]);let F=i.get(w[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,q,fe,0,0,q,fe,se,n.NEAREST),c===!0&&(Et.length=0,Et.push(n.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Et.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let ve=0;ve<w.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,me.__webglColorRenderbuffer[ve]);let F=i.get(w[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function We(R){return Math.min(r.maxSamples,R.samples)}function be(R){let w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xt(R){let w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Ne(R,w){let q=R.colorSpace,fe=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Ka&&q!==Hi&&(et.getTransfer(q)===ft?(fe!==Qn||se!==_n)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",q)),w}function ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ie,this.resetTextureUnits=X,this.getTextureUnits=ie,this.setTextureUnits=we,this.setTexture2D=pe,this.setTexture2DArray=Me,this.setTexture3D=Te,this.setTextureCube=he,this.rebindTextures=tn,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=be,this.dispose=U}function X3(n,e){function t(i,r=Hi){let o,a=et.getTransfer(r);if(i===_n)return n.UNSIGNED_BYTE;if(i===eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nh)return n.BYTE;if(i===ih)return n.SHORT;if(i===Qo)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===jn)return n.HALF_FLOAT;if(i===ah)return n.ALPHA;if(i===sh)return n.RGB;if(i===Qn)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===zi)return n.DEPTH_STENCIL;if(i===nu)return n.RED;if(i===iu)return n.RED_INTEGER;if(i===dr)return n.RG;if(i===ru)return n.RG_INTEGER;if(i===ou)return n.RGBA_INTEGER;if(i===Ss||i===Ms||i===Cs||i===As)if(a===ft)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ss)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ms)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===As)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ss)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ms)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cs)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===As)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===au||i===su||i===lu||i===cu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===au)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===su)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uu||i===fu||i===du||i===hu||i===pu||i===Es||i===mu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===uu||i===fu)return a===ft?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===du)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===hu)return o.COMPRESSED_R11_EAC;if(i===pu)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Es)return o.COMPRESSED_RG11_EAC;if(i===mu)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gu||i===xu||i===vu||i===yu||i===wu||i===bu||i===_u||i===Su||i===Mu||i===Cu||i===Au||i===Eu||i===Tu||i===Ru)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===gu)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xu)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vu)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yu)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wu)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bu)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_u)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Su)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mu)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cu)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Au)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eu)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tu)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ru)return a===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lu||i===Pu||i===Iu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Lu)return a===ft?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Iu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Du||i===Fu||i===Ts||i===Nu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Du)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Fu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ts)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Y3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new us(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dn({vertexShader:Y3,fragmentShader:Z3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qt(new Vr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends ui{constructor(e,t){super();let i=this,r=null,o=1,a=null,s="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,m=null,v=typeof XRWebGLBinding<"u",g=new Oh,p={},_=t.getContextAttributes(),A=null,M=null,T=[],E=[],x=new Ye,C=null,B=null,D=new xn;D.viewport=new ht;let P=new xn;P.viewport=new ht;let H=[D,P],W=new Yc,b=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=T[Z];return pe===void 0&&(pe=new Wo,T[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=T[Z];return pe===void 0&&(pe=new Wo,T[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=T[Z];return pe===void 0&&(pe=new Wo,T[Z]=pe),pe.getHandSpace()};function I(Z){let pe=E.indexOf(Z.inputSource);if(pe===-1)return;let Me=T[pe];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,l||a),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<T.length;Z++){let pe=E[Z];pe!==null&&(E[Z]=null,T[Z].disconnect(pe))}b=null,U=null,g.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(A),h=null,d=null,f=null,r=null,M=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(x.width,x.height,!1),B!==null){let Z=B.camera;Z.fov=B.fov,Z.zoom=B.zoom,Z.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){s=Z,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",N),r.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Te=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=_.stencil?zi:Oi,Te=_.stencil?$r:Jn);let Oe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new vn(d.textureWidth,d.textureHeight,{format:Qn,type:_n,depthTexture:new Bi(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new vn(h.framebufferWidth,h.framebufferHeight,{format:Qn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(s),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(Z){for(let pe=0;pe<Z.removed.length;pe++){let Me=Z.removed[pe],Te=E.indexOf(Me);Te>=0&&(E[Te]=null,T[Te].disconnect(Me))}for(let pe=0;pe<Z.added.length;pe++){let Me=Z.added[pe],Te=E.indexOf(Me);if(Te===-1){for(let Oe=0;Oe<T.length;Oe++)if(Oe>=E.length){E.push(Me),Te=Oe;break}else if(E[Oe]===null){E[Oe]=Me,Te=Oe;break}if(Te===-1)break}let he=T[Te];he&&he.connect(Me)}}function G(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let pe=Z.near,Me=Z.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),W.near=P.near=D.near=pe,W.far=P.far=D.far=Me,(b!==W.near||U!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),b=W.near,U=W.far),W.layers.mask=Z.layers.mask|6,D.layers.mask=W.layers.mask&-5,P.layers.mask=W.layers.mask&-3;let Te=Z.parent,he=W.cameras;G(W,Te);for(let Oe=0;Oe<he.length;Oe++)G(he[Oe],Te);W.projectionMatrix.copy(D.projectionMatrix),W.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&Z.isPerspectiveCamera&&(B={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,W,Te)};function X(Z,pe,Me){Me===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ho*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(Z){return p[Z]};let ie=null;function we(Z,pe){if(u=pe.getViewerPose(l||a),m=pe,u!==null){let Me=u.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Te=!1;Me.length!==W.cameras.length&&(W.cameras.length=0,Te=!0);for(let Be=0;Be<Me.length;Be++){let nt=Me[Be],ct=null;if(h!==null)ct=h.getViewport(nt);else{let Tt=f.getViewSubImage(d,nt);ct=Tt.viewport,Be===0&&(e.setRenderTargetTextures(M,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(M))}let Ke=H[Be];Ke===void 0&&(Ke=new xn,Ke.layers.enable(Be),Ke.viewport=new ht,H[Be]=Ke),Ke.matrix.fromArray(nt.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(nt.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(ct.x,ct.y,ct.width,ct.height),Be===0&&(W.matrix.copy(Ke.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Te===!0&&W.cameras.push(Ke)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Be=f.getDepthInformation(Me[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,r.renderState)}if(he&&he.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let Be=0;Be<Me.length;Be++){let nt=Me[Be].camera;if(nt){let ct=p[nt];ct||(ct=new us,p[nt]=ct);let Ke=f.getCameraImage(nt);ct.sourceTexture=Ke}}}}for(let Me=0;Me<T.length;Me++){let Te=E[Me],he=T[Me];Te!==null&&he!==void 0&&he.update(Te,pe,l||a)}ie&&ie(Z,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),m=null}let Ie=new fx;Ie.setAnimationLoop(we),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}},K3=new st,bx=new Ge;bx.set(-1,0,0,0,1,0,0,0,1);function J3(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,wh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,A,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?o(g,p):p.isMeshLambertMaterial?(o(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(o(g,p),f(g,p)):p.isMeshPhongMaterial?(o(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(o(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,M)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),v(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&s(g,p)):p.isPointsMaterial?c(g,p,_,A):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),A=_.envMap,M=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(K3.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bx),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function s(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=A*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function j3(n,e,t,i){let r={},o={};function a(_,A){let M=A.program;i.uniformBlockBinding(_,M,r[_.id])}function s(_,A){let M=r[_.id];M===void 0&&(m(_),M=c(_),r[_.id]=M,_.addEventListener("dispose",g));let T=A.program;i.updateUBOMapping(_,T);let E=e.render.frame;o[_.id]!==E&&(l(_),o[_.id]=E)}function c(_){let A=n.createBuffer(),M=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(_){let A=r[_.id],M=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let E=0,x=M.length;E<x;E++){let C=M[E];if(Array.isArray(C))for(let B=0,D=C.length;B<D;B++)u(C[B],E,B,T);else u(C,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,A,M,T){if(d(_,A,M,T)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let C=0;for(let B=0;B<x.length;B++){let D=x[B],P=v(D,!0);f(D,_.__data,C),C+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function f(_,A,M){typeof _=="number"||typeof _=="boolean"?A[M]=_:_.isMatrix3?(A[M]=_.elements[0],A[M+1]=_.elements[1],A[M+2]=_.elements[2],A[M+3]=0,A[M+4]=_.elements[3],A[M+5]=_.elements[4],A[M+6]=_.elements[5],A[M+7]=0,A[M+8]=_.elements[6],A[M+9]=_.elements[7],A[M+10]=_.elements[8],A[M+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-M),M):_.toArray(A,M)}function d(_,A,M,T){let E=_.value,x=A+"_"+M;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let C=T[x],B=!1;for(let D=0;D<E.length;D++)h(E[D],C,D)===!0&&(B=!0);return B}return h(E,T,x)}function h(_,A,M){if(A[M]===void 0)return typeof _=="number"||typeof _=="boolean"?A[M]=_:ArrayBuffer.isView(_)?A[M]=_.slice():A[M]=_.clone(),!0;{let T=A[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return A[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){let A=_.uniforms,M=0,T=16;for(let x=0,C=A.length;x<C;x++){let B=Array.isArray(A[x])?A[x]:[A[x]];for(let D=0,P=B.length;D<P;D++){let H=B[D],W=Array.isArray(H.value)?H.value:[H.value],b=Array.isArray(A[x])||Array.isArray(H.value),U=M;for(let N=0,Y=W.length;N<Y;N++){let G=W[N],X=v(G,b),ie=M%T,we=ie%X.boundary,Ie=ie+we;M+=we,Ie!==0&&T-Ie<X.storage&&(M+=T-Ie),N===0&&(U=M),M+=X.storage}let I=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new I((M-U)/Float32Array.BYTES_PER_ELEMENT),H.__offset=U}}let E=M%T;return E>0&&(M+=T-E),_.__size=M,_.__cache={},this}function v(_,A){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let A=_.target;A.removeEventListener("dispose",g),n.deleteBuffer(r[A.id]),delete r[A.id],delete o[A.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);r={},o={}}return{bind:a,update:s,dispose:p}}var Q3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function eS(){return di===null&&(di=new rs(Q3,16,16,dr,jn),di.name="DFG_LUT",di.minFilter=on,di.magFilter=on,di.wrapS=ci,di.wrapT=ci,di.generateMipmaps=!1,di.needsUpdate=!0),di}var zu=class{constructor(e={}){let{canvas:t=O0(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=_n}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=h,g=new Set([ou,ru,iu]),p=new Set([_n,Jn,Qo,$r,eu,tu]),_=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,E=null,x=[],C=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,P=!1,H=null,W=null,b=null,U=null;this._outputColorSpace=jt;let I=0,N=0,Y=null,G=-1,X=null,ie=new ht,we=new ht,Ie=null,Z=new Je(0),pe=0,Me=t.width,Te=t.height,he=1,Oe=null,gt=null,Be=new ht(0,0,Me,Te),nt=new ht(0,0,Me,Te),ct=!1,Ke=new Hr,Tt=new Lc,Mt=!1,zt=!1,pt=new st,Mn=new k,it=new ht,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function Rt(){return Y===null?he:1}let z=i;function Et(S,O){return t.getContext(S,O)}let je,We,be,xt,Ne,ze,R,w,q,fe,se,xe,me,re,oe,ve,F,ne,J,ye,ue,ge,Le;try{let S={alpha:!0,depth:r,stencil:o,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),z===null){let O="webgl2";if(z=Et(O,S),z===null)throw Et(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(S){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),He("WebGLRenderer: "+S.message),S}function Xe(){je=new f_(z),je.init(),ue=new X3(z,je),We=new e_(z,je,e,ue),be=new q3(z,je),We.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),W=z.createFramebuffer(),b=z.createFramebuffer(),U=z.createFramebuffer(),xt=new p_(z),Ne=new P3,ze=new $3(z,je,be,Ne,We,ue,xt),R=new u_(D),w=new g2(z),ge=new jb(z,w),q=new d_(z,w,xt,ge),fe=new g_(z,q,w,ge,xt),ne=new m_(z,We,ze),oe=new t_(Ne),se=new L3(D,R,je,We,ge,oe),xe=new J3(D,Ne),me=new D3,re=new k3(je),F=new Jb(D,R,be,fe,m,c),ve=new W3(D,fe,We),Le=new j3(z,xt,We,be),J=new Qb(z,je,xt),ye=new h_(z,je,xt),xt.programs=se.programs,D.capabilities=We,D.extensions=je,D.properties=Ne,D.renderLists=me,D.shadowMap=ve,D.state=be,D.info=xt}v!==_n&&(B=new v_(v,t.width,t.height,s,r,o));let de=new Bh(D,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=je.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=je.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(S){S!==void 0&&(he=S,this.setSize(Me,Te,!1))},this.getSize=function(S){return S.set(Me,Te)},this.setSize=function(S,O,j=!0){if(de.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=S,Te=O,t.width=Math.floor(S*he),t.height=Math.floor(O*he),j===!0&&(t.style.width=S+"px",t.style.height=O+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Me*he,Te*he).floor()},this.setDrawingBufferSize=function(S,O,j){Me=S,Te=O,he=j,t.width=Math.floor(S*j),t.height=Math.floor(O*j),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(v===_n){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ie)},this.getViewport=function(S){return S.copy(Be)},this.setViewport=function(S,O,j,y){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,O,j,y),be.viewport(ie.copy(Be).multiplyScalar(Rt()).round())},this.getScissor=function(S){return S.copy(nt)},this.setScissor=function(S,O,j,y){S.isVector4?nt.set(S.x,S.y,S.z,S.w):nt.set(S,O,j,y),be.scissor(we.copy(nt).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(S){be.setScissorTest(ct=S)},this.setOpaqueSort=function(S){Oe=S},this.setTransparentSort=function(S){gt=S},this.getClearColor=function(S){return S.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,j=!0){let y=0;if(S){let L=!1;if(Y!==null){let V=Y.texture.format;L=g.has(V)}if(L){let V=Y.texture.type,te=p.has(V),$=F.getClearColor(),ee=F.getClearAlpha(),ae=$.r,Ce=$.g,_e=$.b;te?(_[0]=ae,_[1]=Ce,_[2]=_e,_[3]=ee,z.clearBufferuiv(z.COLOR,0,_)):(A[0]=ae,A[1]=Ce,A[2]=_e,A[3]=ee,z.clearBufferiv(z.COLOR,0,A))}else y|=z.COLOR_BUFFER_BIT}O&&(y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y!==0&&z.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),H=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),F.dispose(),me.dispose(),re.dispose(),ze.dispose(),Ne.dispose(),R.dispose(),fe.dispose(),q.dispose(),ge.dispose(),Le.dispose(),se.dispose(),de.dispose(),de.removeEventListener("sessionstart",yr),de.removeEventListener("sessionend",$i),ii.stop()};function Pe(S){S.preventDefault(),Qa("WebGLRenderer: Context Lost."),P=!0}function qe(){Qa("WebGLRenderer: Context Restored."),P=!1;let S=xt.autoReset,O=ve.enabled,j=ve.autoUpdate,y=ve.needsUpdate,L=ve.type;Xe(),xt.autoReset=S,ve.enabled=O,ve.autoUpdate=j,ve.needsUpdate=y,ve.type=L}function Ae(S){He("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function at(S){let O=S.target;O.removeEventListener("dispose",at),bt(O)}function bt(S){ni(S),Ne.remove(S)}function ni(S){let O=Ne.get(S).programs;O!==void 0&&(O.forEach(function(j){se.releaseProgram(j)}),S.isShaderMaterial&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,j,y,L,V){O===null&&(O=lt);let te=L.isMesh&&L.matrixWorld.determinantAffine()<0,$=xa(S,O,j,y,L);be.setMaterial(y,te);let ee=j.index,ae=1;if(y.wireframe===!0){if(ee=q.getWireframeAttribute(j),ee===void 0)return;ae=2}let Ce=j.drawRange,_e=j.attributes.position,le=Ce.start*ae,Ee=(Ce.start+Ce.count)*ae;V!==null&&(le=Math.max(le,V.start*ae),Ee=Math.min(Ee,(V.start+V.count)*ae)),ee!==null?(le=Math.max(le,0),Ee=Math.min(Ee,ee.count)):_e!=null&&(le=Math.max(le,0),Ee=Math.min(Ee,_e.count));let Ve=Ee-le;if(Ve<0||Ve===1/0)return;ge.setup(L,y,$,j,ee);let De,Fe=J;if(ee!==null&&(De=w.get(ee),Fe=ye,Fe.setIndex(De)),L.isMesh)y.wireframe===!0?(be.setLineWidth(y.wireframeLinewidth*Rt()),Fe.setMode(z.LINES)):Fe.setMode(z.TRIANGLES);else if(L.isLine){let ut=y.linewidth;ut===void 0&&(ut=1),be.setLineWidth(ut*Rt()),L.isLineSegments?Fe.setMode(z.LINES):L.isLineLoop?Fe.setMode(z.LINE_LOOP):Fe.setMode(z.LINE_STRIP)}else L.isPoints?Fe.setMode(z.POINTS):L.isSprite&&Fe.setMode(z.TRIANGLES);if(L.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Fe.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let ut=L._multiDrawStarts,Re=L._multiDrawCounts,Ct=L._multiDrawCount,rt=ee?w.get(ee).bytesPerElement:1,Xt=Ne.get(y).currentProgram.getUniforms();for(let _t=0;_t<Ct;_t++)Xt.setValue(z,"_gl_DrawID",_t),Fe.render(ut[_t]/rt,Re[_t])}else if(L.isInstancedMesh)Fe.renderInstances(le,Ve,L.count);else if(j.isInstancedBufferGeometry){let ut=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Re=Math.min(j.instanceCount,ut);Fe.renderInstances(le,Ve,Re)}else Fe.render(le,Ve)};function pa(S,O,j,y){H!==null&&S.isNodeMaterial&&H.setObject(y,S),Mt===!0&&oe.setState(S,j,!1),S.transparent===!0&&S.side===Fn&&S.forceSinglePass===!1?(S.side=ln,S.needsUpdate=!0,wi(S,O,y),S.side=fr,S.needsUpdate=!0,wi(S,O,y),S.side=Fn):wi(S,O,y)}this.compile=function(S,O,j=null){j===null&&(j=S),H!==null&&H.renderStart(S,O,j),E=re.get(j),E.init(O),C.push(E),j.traverseVisible(function(L){L.isLight&&L.layers.test(O.layers)&&(E.pushLight(L),L.castShadow&&E.pushShadow(L))}),S!==j&&S.traverseVisible(function(L){L.isLight&&L.layers.test(O.layers)&&(E.pushLight(L),L.castShadow&&E.pushShadow(L))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),zt=this.localClippingEnabled,Mt=oe.init(this.clippingPlanes,zt),Mt===!0&&oe.setGlobalState(this.clippingPlanes,O),H!==null&&ve.render(E.state.shadowsArray,j,O);let y=new Set;return S.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let V=L.material;if(V)if(Array.isArray(V))for(let te=0;te<V.length;te++){let $=V[te];pa($,j,O,L),y.add($)}else pa(V,j,O,L),y.add(V)}),E=C.pop(),H!==null&&H.renderEnd(),y},this.compileAsync=function(S,O,j=null){let y=this.compile(S,O,j);return new Promise(L=>{function V(){if(y.forEach(function(te){let ee=Ne.get(te).currentProgram;(ee===void 0||ee.isReady())&&y.delete(te)}),y.size===0){L(S);return}setTimeout(V,10)}je.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let io=null;function ma(S){io&&io(S)}function yr(){ii.stop()}function $i(){ii.start()}let ii=new fx;ii.setAnimationLoop(ma),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(S){io=S,de.setAnimationLoop(S),S===null?ii.stop():ii.start()},de.addEventListener("sessionstart",yr),de.addEventListener("sessionend",$i),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;H!==null&&H.renderStart(S,O);let j=de.enabled===!0&&de.isPresenting===!0,y=B!==null&&(Y===null||j)&&B.begin(D,Y);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(O),O=de.getCamera()),S.isScene===!0&&S.onBeforeRender(D,S,O,Y),E=re.get(S,C.length),E.init(O),E.state.textureUnits=ze.getTextureUnits(),C.push(E),pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Tt.setFromArrayCamera(O):Ke.setFromProjectionMatrix(pt,Rn,O.reversedDepth),zt=this.localClippingEnabled,Mt=oe.init(this.clippingPlanes,zt),T=me.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let te=D.xr.getDepthSensingMesh();te!==null&&ro(te,O,-1/0,D.sortObjects)}ro(S,O,0,D.sortObjects),T.finish(),H!==null&&H.updateLights(E.state.lightsArray),D.sortObjects===!0&&T.sort(Oe,gt),tn=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,tn&&F.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&oe.beginShadows();let L=E.state.shadowsArray;if(ve.render(L,S,O),Mt===!0&&oe.endShadows(),(y&&B.hasRenderPass())===!1){let te=T.opaque,$=T.transmissive;if(E.setupLights(),O.isArrayCamera){let ee=O.cameras;if($.length>0)for(let ae=0,Ce=ee.length;ae<Ce;ae++){let _e=ee[ae];tl(te,$,S,_e)}tn&&F.render(S);for(let ae=0,Ce=ee.length;ae<Ce;ae++){let _e=ee[ae];oo(T,S,_e,_e.viewport)}}else $.length>0&&tl(te,$,S,O),tn&&F.render(S),oo(T,S,O)}Y!==null&&N===0&&(ze.updateMultisampleRenderTarget(Y),ze.updateRenderTargetMipmap(Y)),y&&B.end(D),S.isScene===!0&&S.onAfterRender(D,S,O),ge.resetDefaultState(),G=-1,X=null,C.pop(),C.length>0?(E=C[C.length-1],ze.setTextureUnits(E.state.textureUnits),Mt===!0&&oe.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,H!==null&&H.renderEnd()};function ro(S,O,j,y){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let te=O.isArrayCamera?Tt:Ke;if(!S.frustumCulled||S.intersectsFrustum(te)){y&&it.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pt);let $=fe.update(S),ee=S.material;ee.visible&&T.push(S,$,ee,j,it.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let te=O.isArrayCamera?Tt:Ke;if(!S.frustumCulled||S.intersectsFrustum(te)){let $=fe.update(S),ee=S.material;if(y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),it.copy(S.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),it.copy($.boundingSphere.center)),it.applyMatrix4(S.matrixWorld).applyMatrix4(pt)),Array.isArray(ee)){let ae=$.groups;for(let Ce=0,_e=ae.length;Ce<_e;Ce++){let le=ae[Ce],Ee=ee[le.materialIndex];Ee&&Ee.visible&&T.push(S,$,Ee,j,it.z,le,O)}}else ee.visible&&T.push(S,$,ee,j,it.z,null,O)}}}let V=S.children;for(let te=0,$=V.length;te<$;te++)ro(V[te],O,j,y)}function oo(S,O,j,y){let{opaque:L,transmissive:V,transparent:te}=S;E.setupLightsView(j),Mt===!0&&oe.setGlobalState(D.clippingPlanes,j),y&&be.viewport(ie.copy(y)),L.length>0&&Un(L,O,j),V.length>0&&Un(V,O,j),te.length>0&&Un(te,O,j),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function tl(S,O,j,y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[y.id]===void 0){let le=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[y.id]=new vn(1,1,{generateMipmaps:!0,type:le?jn:_n,minFilter:Kn,samples:Math.max(4,We.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let V=E.state.transmissionRenderTarget[y.id],te=y.viewport||ie;V.setSize(te.z*D.transmissionResolutionScale,te.w*D.transmissionResolutionScale);let $=D.getRenderTarget(),ee=D.getActiveCubeFace(),ae=D.getActiveMipmapLevel();D.setRenderTarget(V),D.getClearColor(Z),pe=D.getClearAlpha(),pe<1&&D.setClearColor(16777215,.5),D.clear(),tn&&F.render(j);let Ce=D.toneMapping;D.toneMapping=fi;let _e=y.viewport;if(y.viewport!==void 0&&(y.viewport=void 0),E.setupLightsView(y),Mt===!0&&oe.setGlobalState(D.clippingPlanes,y),Un(S,j,y),ze.updateMultisampleRenderTarget(V),ze.updateRenderTargetMipmap(V),je.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Ee=0,Ve=O.length;Ee<Ve;Ee++){let De=O[Ee],{object:Fe,geometry:ut,material:Re,group:Ct}=De;if(Re.side===Fn&&Fe.layers.test(y.layers)){let rt=Re.side;Re.side=ln,Re.needsUpdate=!0,ao(Fe,j,y,ut,Re,Ct),Re.side=rt,Re.needsUpdate=!0,le=!0}}le===!0&&(ze.updateMultisampleRenderTarget(V),ze.updateRenderTargetMipmap(V))}D.setRenderTarget($,ee,ae),D.setClearColor(Z,pe),_e!==void 0&&(y.viewport=_e),D.toneMapping=Ce}function Un(S,O,j){let y=O.isScene===!0?O.overrideMaterial:null;for(let L=0,V=S.length;L<V;L++){let te=S[L],{object:$,geometry:ee,group:ae}=te,Ce=te.material;Ce.allowOverride===!0&&y!==null&&(Ce=y),$.layers.test(j.layers)&&ao($,O,j,ee,Ce,ae)}}function ao(S,O,j,y,L,V){H!==null&&L.isNodeMaterial&&H.setObject(S,L),S.onBeforeRender(D,O,j,y,L,V),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),L.onBeforeRender(D,O,j,y,S,V),L.transparent===!0&&L.side===Fn&&L.forceSinglePass===!1?(L.side=ln,L.needsUpdate=!0,D.renderBufferDirect(j,O,y,L,S,V),L.side=fr,L.needsUpdate=!0,D.renderBufferDirect(j,O,y,L,S,V),L.side=Fn):D.renderBufferDirect(j,O,y,L,S,V),S.onAfterRender(D,O,j,y,L,V)}function nl(S){let O=0;for(let j of S)j.texture!==null&&O++;return O}function wi(S,O,j){O.isScene!==!0&&(O=lt);let y=Ne.get(S),L=E.state.lights,V=E.state.shadowsArray,te=L.state.version,$=se.getParameters(S,L.state,V,O,j,E.state.lightProbeGridArray),ee=se.getProgramCacheKey($),ae=y.programs;y.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,y.fog=O.fog;let Ce=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;y.envMap=R.get(S.envMap||y.environment,Ce),y.envMapRotation=y.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,ae===void 0&&(S.addEventListener("dispose",at),ae=new Map,y.programs=ae,y.programVariants=new Map);let _e=ae.get(ee);if(_e!==void 0){if(y.currentProgram===_e&&y.lightsStateVersion===te)return ga(S,$),_e}else $.uniforms=se.getUniforms(S),H!==null&&S.isNodeMaterial&&H.build(S,j,$),S.onBeforeCompile($,D),_e=se.acquireProgram($,ee),ae.set(ee,_e),y.uniforms=$.uniforms;let le=y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(le.clippingPlanes=oe.uniform),ga(S,$),y.needsLights=Af(S),y.lightsStateVersion=te,y.needsLights&&(le.ambientLightColor.value=L.state.ambient,le.lightProbe.value=L.state.probe,le.sunLights.value=L.state.sun,le.sunLightShadows.value=L.state.sunShadow,le.directionalLights.value=L.state.directional,le.directionalLightShadows.value=L.state.directionalShadow,le.spotLights.value=L.state.spot,le.spotLightShadows.value=L.state.spotShadow,le.rectAreaLights.value=L.state.rectArea,le.ltc_1.value=L.state.rectAreaLTC1,le.ltc_2.value=L.state.rectAreaLTC2,le.pointLights.value=L.state.point,le.pointLightShadows.value=L.state.pointShadow,le.hemisphereLights.value=L.state.hemi,le.sunShadowMatrix.value=L.state.sunShadowMatrix,le.sunShadowCascade.value=L.state.sunShadowCascade,le.directionalShadowMatrix.value=L.state.directionalShadowMatrix,le.spotLightMatrix.value=L.state.spotLightMatrix,le.spotLightMap.value=L.state.spotLightMap,le.pointShadowMatrix.value=L.state.pointShadowMatrix),y.numLightProbeGrids=nl(E.state.lightProbeGridArray),y.currentProgram=_e,y.uniformsList=null,_e}function Xi(S,O,j,y,L){let V=Ne.get(S),te=V.currentProgram.id+","+y+","+L,$=V.programVariants.get(te);return $===void 0?($=wi(S,O,j),V.programVariants.set(te,$)):(V.currentProgram=$,V.uniformsList=null,V.outputColorSpace=y,V.toneMapping=L),$}function wr(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=ea.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function ga(S,O){let j=Ne.get(S);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function xa(S,O,j,y,L){O.isScene!==!0&&(O=lt),ze.resetTextureUnits();let V=O.fog,te=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?O.environment:null,$=Y===null?D.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:et.workingColorSpace,ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ae=R.get(y.envMap||te,ee),Ce=y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,_e=!!j.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),le=!!j.morphAttributes.position,Ee=!!j.morphAttributes.normal,Ve=!!j.morphAttributes.color,De=fi;y.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(De=D.toneMapping);let Fe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ut=Fe!==void 0?Fe.length:0,Re=Ne.get(y),Ct=E.state.lights;if(Mt===!0&&(zt===!0||S!==X)){let St=S===X&&y.id===G;oe.setState(y,S,St)}let rt=!1,Xt=!1;y.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Ct.state.version||L.isBatchedMesh&&Re.batching===!1||!L.isBatchedMesh&&Re.batching===!0||L.isBatchedMesh&&Re.batchingColor===!0&&L._colorsTexture===null||L.isBatchedMesh&&Re.batchingColor===!1&&L._colorsTexture!==null||L.isInstancedMesh&&Re.instancing===!1||!L.isInstancedMesh&&Re.instancing===!0||L.isSkinnedMesh&&Re.skinning===!1||!L.isSkinnedMesh&&Re.skinning===!0||L.isInstancedMesh&&Re.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Re.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Re.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Re.instancingMorph===!1&&L.morphTexture!==null||Re.envMap!==ae||y.fog===!0&&Re.fog!==V||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==oe.numPlanes||Re.numIntersection!==oe.numIntersection)||Re.vertexAlphas!==Ce||Re.vertexTangents!==_e||Re.morphTargets!==le||Re.morphNormals!==Ee||Re.morphColors!==Ve||Re.morphTargetsCount!==ut||Re.numLightProbeGrids!==nl(E.state.lightProbeGridArray)?rt=!0:(Re.outputColorSpace!==$||Re.toneMapping!==De)&&(Xt=!0):(rt=!0,Re.__version=y.version);let _t=Re.currentProgram;(rt===!0||Xt===!0)&&(_t=Xt===!0?Xi(y,O,L,$,De):wi(y,O,L),H&&y.isNodeMaterial&&H.onUpdateProgram(y,_t,Re));let rl=!1,Yi=!1,br=!1,ot=_t.getUniforms(),Ht=Re.uniforms;if(be.useProgram(_t.program)&&(rl=!0,Yi=!0,br=!0),y.id!==G&&(G=y.id,Yi=!0),rl||X!==S){be.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ot.setValue(z,"projectionMatrix",S.projectionMatrix),ot.setValue(z,"viewMatrix",S.matrixWorldInverse);let Nt=ot.map.cameraPosition;Nt!==void 0&&Nt.setValue(z,Mn.setFromMatrixPosition(S.matrixWorld)),We.logarithmicDepthBuffer&&ot.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)&&ot.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),X!==S&&(X=S,Yi=!0,br=!0)}if(Re.needsLights&&(Ct.state.sunShadowMap.length>0&&ot.setValue(z,"sunShadowMap",Ct.state.sunShadowMap,ze),Ct.state.directionalShadowMap.length>0&&ot.setValue(z,"directionalShadowMap",Ct.state.directionalShadowMap,ze),Ct.state.spotShadowMap.length>0&&ot.setValue(z,"spotShadowMap",Ct.state.spotShadowMap,ze),Ct.state.pointShadowMap.length>0&&ot.setValue(z,"pointShadowMap",Ct.state.pointShadowMap,ze)),L.isSkinnedMesh){ot.setOptional(z,L,"bindMatrix"),ot.setOptional(z,L,"bindMatrixInverse");let St=L.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ot.setValue(z,"boneTexture",St.boneTexture,ze))}L.isBatchedMesh&&(ot.setOptional(z,L,"batchingTexture"),ot.setValue(z,"batchingTexture",L._matricesTexture,ze),ot.setOptional(z,L,"batchingIdTexture"),ot.setValue(z,"batchingIdTexture",L._indirectTexture,ze),ot.setOptional(z,L,"batchingColorTexture"),L._colorsTexture!==null&&ot.setValue(z,"batchingColorTexture",L._colorsTexture,ze));let On=j.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&ne.update(L,j,_t),(Yi||Re.receiveShadow!==L.receiveShadow)&&(Re.receiveShadow=L.receiveShadow,ot.setValue(z,"receiveShadow",L.receiveShadow)),(y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial)&&y.envMap===null&&O.environment!==null&&(Ht.envMapIntensity.value=O.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=eS()),Yi){if(ot.setValue(z,"toneMappingExposure",D.toneMappingExposure),Re.needsLights&&Cf(Ht,br),V&&y.fog===!0&&xe.refreshFogUniforms(Ht,V),xe.refreshMaterialUniforms(Ht,y,he,Te,E.state.transmissionRenderTarget[S.id]),Re.needsLights&&Re.numLightProbeGrids>0){let St=M,Nt=0;for(let bi of E.state.lightProbeGridArray)bi.texture!==null&&(St.textures[Nt]=bi.texture,St.min[Nt]=bi.boundingBox.min,St.max[Nt]=bi.boundingBox.max,St.resolution[Nt]=bi.resolution,Nt++);for(let bi in St)St[bi].length=Nt;Ht.probesSH.value=St.textures,Ht.probesMin.value=St.min,Ht.probesMax.value=St.max,Ht.probesResolution.value=St.resolution}ea.upload(z,wr(Re),Ht,ze)}if(y.isShaderMaterial&&y.uniformsNeedUpdate===!0&&(ea.upload(z,wr(Re),Ht,ze),y.uniformsNeedUpdate=!1),y.isSpriteMaterial&&ot.setValue(z,"center",L.center),ot.setValue(z,"modelViewMatrix",L.modelViewMatrix),ot.setValue(z,"normalMatrix",L.normalMatrix),ot.setValue(z,"modelMatrix",L.matrixWorld),y.uniformsGroups!==void 0){let St=y.uniformsGroups;for(let Nt=0,bi=St.length;Nt<bi;Nt++){let Tp=St[Nt];Le.update(Tp,_t),Le.bind(Tp,_t)}}return _t}function Cf(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Af(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(S,O,j){let y=Ne.get(S);y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,y.__autoAllocateDepthBuffer===!1&&(y.__useRenderToTexture=!1),Ne.get(S.texture).__webglTexture=O,Ne.get(S.depthTexture).__webglTexture=y.__autoAllocateDepthBuffer?void 0:j,y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let j=Ne.get(S);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,j=0){Y=S,I=O,N=j;let y=null,L=!1,V=!1;if(S){let $=Ne.get(S);if($.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(z.FRAMEBUFFER,$.__webglFramebuffer),ie.copy(S.viewport),we.copy(S.scissor),Ie=S.scissorTest,be.viewport(ie),be.scissor(we),be.setScissorTest(Ie),G=-1;return}else if($.__webglFramebuffer===void 0)ze.setupRenderTarget(S);else if($.__hasExternalTextures)ze.rebindTextures(S,Ne.get(S.texture).__webglTexture,Ne.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ce=S.depthTexture;if($.__boundDepthTexture!==Ce){if(Ce!==null&&Ne.has(Ce)&&(S.width!==Ce.image.width||S.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(S)}}let ee=S.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(V=!0);let ae=Ne.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ae[O])?y=ae[O][j]:y=ae[O],L=!0):S.samples>0&&ze.useMultisampledRTT(S)===!1?y=Ne.get(S).__webglMultisampledFramebuffer:Array.isArray(ae)?y=ae[j]:y=ae,ie.copy(S.viewport),we.copy(S.scissor),Ie=S.scissorTest}else ie.copy(Be).multiplyScalar(he).floor(),we.copy(nt).multiplyScalar(he).floor(),Ie=ct;if(j!==0&&(y=W),be.bindFramebuffer(z.FRAMEBUFFER,y)&&be.drawBuffers(S,y),be.viewport(ie),be.scissor(we),be.setScissorTest(Ie),L){let $=Ne.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,$.__webglTexture,j)}else if(V){let $=O;for(let ee=0;ee<S.textures.length;ee++){let ae=Ne.get(S.textures[ee]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ee,ae.__webglTexture,j,$)}}else if(S!==null&&j!==0){let $=Ne.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,$.__webglTexture,j)}G=-1};function il(S){let O=Ne.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=We.textureFormatReadable(S.format),O.__typeReadable=We.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,j,y,L,V,te,$=0){if(!(S&&S.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&te!==void 0&&(ee=ee[te],Array.isArray(ee)&&(ee=ee[0])),ee){be.bindFramebuffer(z.FRAMEBUFFER,ee);try{let ae=S.textures[$],Ce=ae.format,_e=ae.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+$);let le=il(ae);if(le.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-y&&j>=0&&j<=S.height-L&&z.readPixels(O,j,y,L,ue.convert(Ce),ue.convert(_e),V)}finally{let ae=Y!==null?Ne.get(Y).__webglFramebuffer:null;be.bindFramebuffer(z.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(S,O,j,y,L,V,te,$=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&te!==void 0&&(ee=ee[te],Array.isArray(ee)&&(ee=ee[0])),ee)if(O>=0&&O<=S.width-y&&j>=0&&j<=S.height-L){be.bindFramebuffer(z.FRAMEBUFFER,ee);let ae=S.textures[$],Ce=ae.format,_e=ae.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+$);let le=il(ae);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.bufferData(z.PIXEL_PACK_BUFFER,V.byteLength,z.STREAM_READ),z.readPixels(O,j,y,L,ue.convert(Ce),ue.convert(_e),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ve=Y!==null?Ne.get(Y).__webglFramebuffer:null;be.bindFramebuffer(z.FRAMEBUFFER,Ve);let De=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await k0(z,De,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,V),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ee),z.deleteSync(De),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,j=0){let y=Math.pow(2,-j),L=Math.floor(S.image.width*y),V=Math.floor(S.image.height*y),te=O!==null?O.x:0,$=O!==null?O.y:0;ze.setTexture2D(S,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,te,$,L,V),be.unbindTexture()},this.copyTextureToTexture=function(S,O,j=null,y=null,L=0,V=0){let te,$,ee,ae,Ce,_e,le,Ee,Ve,De=S.isCompressedTexture?S.mipmaps[V]:S.image;if(j!==null)te=j.max.x-j.min.x,$=j.max.y-j.min.y,ee=j.isBox3?j.max.z-j.min.z:1,ae=j.min.x,Ce=j.min.y,_e=j.isBox3?j.min.z:0;else{let ot=Math.pow(2,-L);te=Math.floor(De.width*ot),$=Math.floor(De.height*ot),S.isDataArrayTexture?ee=De.depth:S.isData3DTexture?ee=Math.floor(De.depth*ot):ee=1,ae=0,Ce=0,_e=0}y!==null?(le=y.x,Ee=y.y,Ve=y.z):(le=0,Ee=0,Ve=0);let Fe=ue.convert(O.format),ut=ue.convert(O.type),Re;O.isData3DTexture?(ze.setTexture3D(O,0),Re=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ze.setTexture2DArray(O,0),Re=z.TEXTURE_2D_ARRAY):(ze.setTexture2D(O,0),Re=z.TEXTURE_2D),be.activeTexture(z.TEXTURE0),be.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),be.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),be.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Ct=be.getParameter(z.UNPACK_ROW_LENGTH),rt=be.getParameter(z.UNPACK_IMAGE_HEIGHT),Xt=be.getParameter(z.UNPACK_SKIP_PIXELS),_t=be.getParameter(z.UNPACK_SKIP_ROWS),rl=be.getParameter(z.UNPACK_SKIP_IMAGES);be.pixelStorei(z.UNPACK_ROW_LENGTH,De.width),be.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De.height),be.pixelStorei(z.UNPACK_SKIP_PIXELS,ae),be.pixelStorei(z.UNPACK_SKIP_ROWS,Ce),be.pixelStorei(z.UNPACK_SKIP_IMAGES,_e);let Yi=S.isDataArrayTexture||S.isData3DTexture,br=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let ot=Ne.get(S),Ht=Ne.get(O),On=Ne.get(ot.__renderTarget),St=Ne.get(Ht.__renderTarget);be.bindFramebuffer(z.READ_FRAMEBUFFER,On.__webglFramebuffer),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Nt=0;Nt<ee;Nt++)Yi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(S).__webglTexture,L,_e+Nt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(O).__webglTexture,V,Ve+Nt)),z.blitFramebuffer(ae,Ce,ae+te,Ce+$,le,Ee,le+te,Ee+$,z.DEPTH_BUFFER_BIT,z.NEAREST);be.bindFramebuffer(z.READ_FRAMEBUFFER,null),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(L!==0||S.isRenderTargetTexture||Ne.has(S)){let ot=Ne.get(S),Ht=Ne.get(O);be.bindFramebuffer(z.READ_FRAMEBUFFER,b),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let On=0;On<ee;On++)Yi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.__webglTexture,L,_e+On):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ot.__webglTexture,L),br?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.__webglTexture,V,Ve+On):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ht.__webglTexture,V),L!==0?z.blitFramebuffer(ae,Ce,ae+te,Ce+$,le,Ee,le+te,Ee+$,z.COLOR_BUFFER_BIT,z.NEAREST):br?z.copyTexSubImage3D(Re,V,le,Ee,Ve+On,ae,Ce,te,$):z.copyTexSubImage2D(Re,V,le,Ee,ae,Ce,te,$);be.bindFramebuffer(z.READ_FRAMEBUFFER,null),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else br?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Re,V,le,Ee,Ve,te,$,ee,Fe,ut,De.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Re,V,le,Ee,Ve,te,$,ee,Fe,De.data):z.texSubImage3D(Re,V,le,Ee,Ve,te,$,ee,Fe,ut,De):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,V,le,Ee,te,$,Fe,ut,De.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,V,le,Ee,De.width,De.height,Fe,De.data):z.texSubImage2D(z.TEXTURE_2D,V,le,Ee,te,$,Fe,ut,De);be.pixelStorei(z.UNPACK_ROW_LENGTH,Ct),be.pixelStorei(z.UNPACK_IMAGE_HEIGHT,rt),be.pixelStorei(z.UNPACK_SKIP_PIXELS,Xt),be.pixelStorei(z.UNPACK_SKIP_ROWS,_t),be.pixelStorei(z.UNPACK_SKIP_IMAGES,rl),V===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Re),be.unbindTexture()},this.initRenderTarget=function(S){Ne.get(S).__webglFramebuffer===void 0&&ze.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ze.setTextureCube(S,0):S.isData3DTexture?ze.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ze.setTexture2DArray(S,0):ze.setTexture2D(S,0),be.unbindTexture()},this.resetState=function(){I=0,N=0,Y=null,be.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var nS={value:()=>{}};function Fs(){for(var n=0,e=arguments.length,t={},i;n<e;++n){if(!(i=arguments[n]+"")||i in t||/[\s.]/.test(i))throw new Error("illegal type: "+i);t[i]=[]}return new Gu(t)}function Gu(n){this._=n}function iS(n,e){return n.trim().split(/^|\s+/).map(function(t){var i="",r=t.indexOf(".");if(r>=0&&(i=t.slice(r+1),t=t.slice(0,r)),t&&!e.hasOwnProperty(t))throw new Error("unknown type: "+t);return{type:t,name:i}})}Gu.prototype=Fs.prototype={constructor:Gu,on:function(n,e){var t=this._,i=iS(n+"",t),r,o=-1,a=i.length;if(arguments.length<2){for(;++o<a;)if((r=(n=i[o]).type)&&(r=rS(t[r],n.name)))return r;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++o<a;)if(r=(n=i[o]).type)t[r]=_x(t[r],n.name,e);else if(e==null)for(r in t)t[r]=_x(t[r],n.name,null);return this},copy:function(){var n={},e=this._;for(var t in e)n[t]=e[t].slice();return new Gu(n)},call:function(n,e){if((r=arguments.length-2)>0)for(var t=new Array(r),i=0,r,o;i<r;++i)t[i]=arguments[i+2];if(!this._.hasOwnProperty(n))throw new Error("unknown type: "+n);for(o=this._[n],i=0,r=o.length;i<r;++i)o[i].value.apply(e,t)},apply:function(n,e,t){if(!this._.hasOwnProperty(n))throw new Error("unknown type: "+n);for(var i=this._[n],r=0,o=i.length;r<o;++r)i[r].value.apply(e,t)}};function rS(n,e){for(var t=0,i=n.length,r;t<i;++t)if((r=n[t]).name===e)return r.value}function _x(n,e,t){for(var i=0,r=n.length;i<r;++i)if(n[i].name===e){n[i]=nS,n=n.slice(0,i).concat(n.slice(i+1));break}return t!=null&&n.push({name:e,value:t}),n}var kh={capture:!0,passive:!1};function zh(n){n.preventDefault(),n.stopImmediatePropagation()}function Sx(n){var e=n.document.documentElement,t=Bn(n).on("dragstart.drag",zh,kh);"onselectstart"in e?t.on("selectstart.drag",zh,kh):(e.__noselect=e.style.MozUserSelect,e.style.MozUserSelect="none")}function Mx(n,e){var t=n.document.documentElement,i=Bn(n).on("dragstart.drag",null);e&&(i.on("click.drag",zh,kh),setTimeout(function(){i.on("click.drag",null)},0)),"onselectstart"in t?i.on("selectstart.drag",null):(t.style.MozUserSelect=t.__noselect,delete t.__noselect)}function oS(n,{sourceEvent:e,subject:t,target:i,identifier:r,active:o,x:a,y:s,dx:c,dy:l,dispatch:u}){Object.defineProperties(this,{type:{value:n,enumerable:!0,configurable:!0},sourceEvent:{value:e,enumerable:!0,configurable:!0},subject:{value:t,enumerable:!0,configurable:!0},target:{value:i,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:o,enumerable:!0,configurable:!0},x:{value:a,enumerable:!0,configurable:!0},y:{value:s,enumerable:!0,configurable:!0},dx:{value:c,enumerable:!0,configurable:!0},dy:{value:l,enumerable:!0,configurable:!0},_:{value:u}})}oS.prototype.on=function(){var n=this._.on.apply(this._,arguments);return n===this._?this:n};function oa(n,e,t){n.prototype=e.prototype=t,t.constructor=n}function Os(n,e){var t=Object.create(n.prototype);for(var i in e)t[i]=e[i];return t}function pr(){}var Jr=.7,ra=1/Jr,na="\\s*([+-]?\\d+)\\s*",Ns="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",hi="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",aS=/^#([0-9a-f]{3,8})$/,sS=new RegExp(`^rgb\\(${na},${na},${na}\\)$`),lS=new RegExp(`^rgb\\(${hi},${hi},${hi}\\)$`),cS=new RegExp(`^rgba\\(${na},${na},${na},${Ns}\\)$`),uS=new RegExp(`^rgba\\(${hi},${hi},${hi},${Ns}\\)$`),fS=new RegExp(`^hsl\\(${Ns},${hi},${hi}\\)$`),dS=new RegExp(`^hsla\\(${Ns},${hi},${hi},${Ns}\\)$`),Cx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};oa(pr,jr,{copy(n){return Object.assign(new this.constructor,this,n)},displayable(){return this.rgb().displayable()},hex:Ax,formatHex:Ax,formatHex8:hS,formatHsl:pS,formatRgb:Ex,toString:Ex});function Ax(){return this.rgb().formatHex()}function hS(){return this.rgb().formatHex8()}function pS(){return Ux(this).formatHsl()}function Ex(){return this.rgb().formatRgb()}function jr(n){var e,t;return n=(n+"").trim().toLowerCase(),(e=aS.exec(n))?(t=e[1].length,e=parseInt(e[1],16),t===6?Tx(e):t===3?new kt(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):t===8?Wu(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):t===4?Wu(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=sS.exec(n))?new kt(e[1],e[2],e[3],1):(e=lS.exec(n))?new kt(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=cS.exec(n))?Wu(e[1],e[2],e[3],e[4]):(e=uS.exec(n))?Wu(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=fS.exec(n))?Px(e[1],e[2]/100,e[3]/100,1):(e=dS.exec(n))?Px(e[1],e[2]/100,e[3]/100,e[4]):Cx.hasOwnProperty(n)?Tx(Cx[n]):n==="transparent"?new kt(NaN,NaN,NaN,0):null}function Tx(n){return new kt(n>>16&255,n>>8&255,n&255,1)}function Wu(n,e,t,i){return i<=0&&(n=e=t=NaN),new kt(n,e,t,i)}function $h(n){return n instanceof pr||(n=jr(n)),n?(n=n.rgb(),new kt(n.r,n.g,n.b,n.opacity)):new kt}function Bs(n,e,t,i){return arguments.length===1?$h(n):new kt(n,e,t,i??1)}function kt(n,e,t,i){this.r=+n,this.g=+e,this.b=+t,this.opacity=+i}oa(kt,Bs,Os(pr,{brighter(n){return n=n==null?ra:Math.pow(ra,n),new kt(this.r*n,this.g*n,this.b*n,this.opacity)},darker(n){return n=n==null?Jr:Math.pow(Jr,n),new kt(this.r*n,this.g*n,this.b*n,this.opacity)},rgb(){return this},clamp(){return new kt(Zr(this.r),Zr(this.g),Zr(this.b),$u(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Rx,formatHex:Rx,formatHex8:mS,formatRgb:Lx,toString:Lx}));function Rx(){return`#${Yr(this.r)}${Yr(this.g)}${Yr(this.b)}`}function mS(){return`#${Yr(this.r)}${Yr(this.g)}${Yr(this.b)}${Yr((isNaN(this.opacity)?1:this.opacity)*255)}`}function Lx(){let n=$u(this.opacity);return`${n===1?"rgb(":"rgba("}${Zr(this.r)}, ${Zr(this.g)}, ${Zr(this.b)}${n===1?")":`, ${n})`}`}function $u(n){return isNaN(n)?1:Math.max(0,Math.min(1,n))}function Zr(n){return Math.max(0,Math.min(255,Math.round(n)||0))}function Yr(n){return n=Zr(n),(n<16?"0":"")+n.toString(16)}function Px(n,e,t,i){return i<=0?n=e=t=NaN:t<=0||t>=1?n=e=NaN:e<=0&&(n=NaN),new ei(n,e,t,i)}function Ux(n){if(n instanceof ei)return new ei(n.h,n.s,n.l,n.opacity);if(n instanceof pr||(n=jr(n)),!n)return new ei;if(n instanceof ei)return n;n=n.rgb();var e=n.r/255,t=n.g/255,i=n.b/255,r=Math.min(e,t,i),o=Math.max(e,t,i),a=NaN,s=o-r,c=(o+r)/2;return s?(e===o?a=(t-i)/s+(t<i)*6:t===o?a=(i-e)/s+2:a=(e-t)/s+4,s/=c<.5?o+r:2-o-r,a*=60):s=c>0&&c<1?0:a,new ei(a,s,c,n.opacity)}function Yu(n,e,t,i){return arguments.length===1?Ux(n):new ei(n,e,t,i??1)}function ei(n,e,t,i){this.h=+n,this.s=+e,this.l=+t,this.opacity=+i}oa(ei,Yu,Os(pr,{brighter(n){return n=n==null?ra:Math.pow(ra,n),new ei(this.h,this.s,this.l*n,this.opacity)},darker(n){return n=n==null?Jr:Math.pow(Jr,n),new ei(this.h,this.s,this.l*n,this.opacity)},rgb(){var n=this.h%360+(this.h<0)*360,e=isNaN(n)||isNaN(this.s)?0:this.s,t=this.l,i=t+(t<.5?t:1-t)*e,r=2*t-i;return new kt(Hh(n>=240?n-240:n+120,r,i),Hh(n,r,i),Hh(n<120?n+240:n-120,r,i),this.opacity)},clamp(){return new ei(Ix(this.h),qu(this.s),qu(this.l),$u(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let n=$u(this.opacity);return`${n===1?"hsl(":"hsla("}${Ix(this.h)}, ${qu(this.s)*100}%, ${qu(this.l)*100}%${n===1?")":`, ${n})`}`}}));function Ix(n){return n=(n||0)%360,n<0?n+360:n}function qu(n){return Math.max(0,Math.min(1,n||0))}function Hh(n,e,t){return(n<60?e+(t-e)*n/60:n<180?t:n<240?e+(t-e)*(240-n)/60:e)*255}var Ox=Math.PI/180,Bx=180/Math.PI,Xu=18,kx=.96422,zx=1,Hx=.82521,Vx=4/29,ia=6/29,Gx=3*ia*ia,gS=ia*ia*ia;function Wx(n){if(n instanceof pi)return new pi(n.l,n.a,n.b,n.opacity);if(n instanceof Vi)return $x(n);n instanceof kt||(n=$h(n));var e=qh(n.r),t=qh(n.g),i=qh(n.b),r=Vh((.2225045*e+.7168786*t+.0606169*i)/zx),o,a;return e===t&&t===i?o=a=r:(o=Vh((.4360747*e+.3850649*t+.1430804*i)/kx),a=Vh((.0139322*e+.0971045*t+.7141733*i)/Hx)),new pi(116*r-16,500*(o-r),200*(r-a),n.opacity)}function qx(n,e,t,i){return arguments.length===1?Wx(n):new pi(n,e,t,i??1)}function pi(n,e,t,i){this.l=+n,this.a=+e,this.b=+t,this.opacity=+i}oa(pi,qx,Os(pr,{brighter(n){return new pi(this.l+Xu*(n??1),this.a,this.b,this.opacity)},darker(n){return new pi(this.l-Xu*(n??1),this.a,this.b,this.opacity)},rgb(){var n=(this.l+16)/116,e=isNaN(this.a)?n:n+this.a/500,t=isNaN(this.b)?n:n-this.b/200;return e=kx*Gh(e),n=zx*Gh(n),t=Hx*Gh(t),new kt(Wh(3.1338561*e-1.6168667*n-.4906146*t),Wh(-.9787684*e+1.9161415*n+.033454*t),Wh(.0719453*e-.2289914*n+1.4052427*t),this.opacity)}}));function Vh(n){return n>gS?Math.pow(n,1/3):n/Gx+Vx}function Gh(n){return n>ia?n*n*n:Gx*(n-Vx)}function Wh(n){return 255*(n<=.0031308?12.92*n:1.055*Math.pow(n,1/2.4)-.055)}function qh(n){return(n/=255)<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)}function xS(n){if(n instanceof Vi)return new Vi(n.h,n.c,n.l,n.opacity);if(n instanceof pi||(n=Wx(n)),n.a===0&&n.b===0)return new Vi(NaN,0<n.l&&n.l<100?0:NaN,n.l,n.opacity);var e=Math.atan2(n.b,n.a)*Bx;return new Vi(e<0?e+360:e,Math.sqrt(n.a*n.a+n.b*n.b),n.l,n.opacity)}function Zu(n,e,t,i){return arguments.length===1?xS(n):new Vi(n,e,t,i??1)}function Vi(n,e,t,i){this.h=+n,this.c=+e,this.l=+t,this.opacity=+i}function $x(n){if(isNaN(n.h))return new pi(n.l,0,0,n.opacity);var e=n.h*Ox;return new pi(n.l,Math.cos(e)*n.c,Math.sin(e)*n.c,n.opacity)}oa(Vi,Zu,Os(pr,{brighter(n){return new Vi(this.h,this.c,this.l+Xu*(n??1),this.opacity)},darker(n){return new Vi(this.h,this.c,this.l-Xu*(n??1),this.opacity)},rgb(){return $x(this).rgb()}}));var Xx=-.14861,Xh=1.78277,Yh=-.29227,Ku=-.90649,Us=1.97294,Dx=Us*Ku,Fx=Us*Xh,Nx=Xh*Yh-Ku*Xx;function vS(n){if(n instanceof Kr)return new Kr(n.h,n.s,n.l,n.opacity);n instanceof kt||(n=$h(n));var e=n.r/255,t=n.g/255,i=n.b/255,r=(Nx*i+Dx*e-Fx*t)/(Nx+Dx-Fx),o=i-r,a=(Us*(t-r)-Yh*o)/Ku,s=Math.sqrt(a*a+o*o)/(Us*r*(1-r)),c=s?Math.atan2(a,o)*Bx-120:NaN;return new Kr(c<0?c+360:c,s,r,n.opacity)}function Ju(n,e,t,i){return arguments.length===1?vS(n):new Kr(n,e,t,i??1)}function Kr(n,e,t,i){this.h=+n,this.s=+e,this.l=+t,this.opacity=+i}oa(Kr,Ju,Os(pr,{brighter(n){return n=n==null?ra:Math.pow(ra,n),new Kr(this.h,this.s,this.l*n,this.opacity)},darker(n){return n=n==null?Jr:Math.pow(Jr,n),new Kr(this.h,this.s,this.l*n,this.opacity)},rgb(){var n=isNaN(this.h)?0:(this.h+120)*Ox,e=+this.l,t=isNaN(this.s)?0:this.s*e*(1-e),i=Math.cos(n),r=Math.sin(n);return new kt(255*(e+t*(Xx*i+Xh*r)),255*(e+t*(Yh*i+Ku*r)),255*(e+t*(Us*i)),this.opacity)}}));function Kx(n,e,t,i,r){var o=n*n,a=o*n;return((1-3*n+3*o-a)*e+(4-6*o+3*a)*t+(1+3*n+3*o-3*a)*i+a*r)/6}function yS(n){var e=n.length-1;return function(t){var i=t<=0?t=0:t>=1?(t=1,e-1):Math.floor(t*e),r=n[i],o=n[i+1],a=i>0?n[i-1]:2*r-o,s=i<e-1?n[i+2]:2*o-r;return Kx((t-i/e)*e,a,r,o,s)}}function wS(n){var e=n.length;return function(t){var i=Math.floor(((t%=1)<0?++t:t)*e),r=n[(i+e-1)%e],o=n[i%e],a=n[(i+1)%e],s=n[(i+2)%e];return Kx((t-i/e)*e,r,o,a,s)}}var jh=n=>()=>n;function Jx(n,e){return function(t){return n+t*e}}function bS(n,e,t){return n=Math.pow(n,t),e=Math.pow(e,t)-n,t=1/t,function(i){return Math.pow(n+i*e,t)}}function Qh(n,e){var t=e-n;return t?Jx(n,t>180||t<-180?t-360*Math.round(t/360):t):jh(isNaN(n)?e:n)}function _S(n){return(n=+n)==1?hn:function(e,t){return t-e?bS(e,t,n):jh(isNaN(e)?t:e)}}function hn(n,e){var t=e-n;return t?Jx(n,t):jh(isNaN(n)?e:n)}var ep=(function n(e){var t=_S(e);function i(r,o){var a=t((r=Bs(r)).r,(o=Bs(o)).r),s=t(r.g,o.g),c=t(r.b,o.b),l=hn(r.opacity,o.opacity);return function(u){return r.r=a(u),r.g=s(u),r.b=c(u),r.opacity=l(u),r+""}}return i.gamma=n,i})(1);function jx(n){return function(e){var t=e.length,i=new Array(t),r=new Array(t),o=new Array(t),a,s;for(a=0;a<t;++a)s=Bs(e[a]),i[a]=s.r||0,r[a]=s.g||0,o[a]=s.b||0;return i=n(i),r=n(r),o=n(o),s.opacity=1,function(c){return s.r=i(c),s.g=r(c),s.b=o(c),s+""}}}var AD=jx(yS),ED=jx(wS);function Gi(n,e){return n=+n,e=+e,function(t){return n*(1-t)+e*t}}var Kh=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Zh=new RegExp(Kh.source,"g");function SS(n){return function(){return n}}function MS(n){return function(e){return n(e)+""}}function Qx(n,e){var t=Kh.lastIndex=Zh.lastIndex=0,i,r,o,a=-1,s=[],c=[];for(n=n+"",e=e+"";(i=Kh.exec(n))&&(r=Zh.exec(e));)(o=r.index)>t&&(o=e.slice(t,o),s[a]?s[a]+=o:s[++a]=o),(i=i[0])===(r=r[0])?s[a]?s[a]+=r:s[++a]=r:(s[++a]=null,c.push({i:a,x:Gi(i,r)})),t=Zh.lastIndex;return t<e.length&&(o=e.slice(t),s[a]?s[a]+=o:s[++a]=o),s.length<2?c[0]?MS(c[0].x):SS(e):(e=c.length,function(l){for(var u=0,f;u<e;++u)s[(f=c[u]).i]=f.x(l);return s.join("")})}var Yx=180/Math.PI,Jh={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function ev(n,e,t,i,r,o){var a,s,c;return(a=Math.sqrt(n*n+e*e))&&(n/=a,e/=a),(c=n*t+e*i)&&(t-=n*c,i-=e*c),(s=Math.sqrt(t*t+i*i))&&(t/=s,i/=s,c/=s),n*i<e*t&&(n=-n,e=-e,c=-c,a=-a),{translateX:r,translateY:o,rotate:Math.atan2(e,n)*Yx,skewX:Math.atan(c)*Yx,scaleX:a,scaleY:s}}var ju;function CS(n){let e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(n+"");return e.isIdentity?Jh:ev(e.a,e.b,e.c,e.d,e.e,e.f)}function AS(n){return n==null||(ju||(ju=document.createElementNS("http://www.w3.org/2000/svg","g")),ju.setAttribute("transform",n),!(n=ju.transform.baseVal.consolidate()))?Jh:(n=n.matrix,ev(n.a,n.b,n.c,n.d,n.e,n.f))}function tv(n,e,t,i){function r(l){return l.length?l.pop()+" ":""}function o(l,u,f,d,h,m){if(l!==f||u!==d){var v=h.push("translate(",null,e,null,t);m.push({i:v-4,x:Gi(l,f)},{i:v-2,x:Gi(u,d)})}else(f||d)&&h.push("translate("+f+e+d+t)}function a(l,u,f,d){l!==u?(l-u>180?u+=360:u-l>180&&(l+=360),d.push({i:f.push(r(f)+"rotate(",null,i)-2,x:Gi(l,u)})):u&&f.push(r(f)+"rotate("+u+i)}function s(l,u,f,d){l!==u?d.push({i:f.push(r(f)+"skewX(",null,i)-2,x:Gi(l,u)}):u&&f.push(r(f)+"skewX("+u+i)}function c(l,u,f,d,h,m){if(l!==f||u!==d){var v=h.push(r(h)+"scale(",null,",",null,")");m.push({i:v-4,x:Gi(l,f)},{i:v-2,x:Gi(u,d)})}else(f!==1||d!==1)&&h.push(r(h)+"scale("+f+","+d+")")}return function(l,u){var f=[],d=[];return l=n(l),u=n(u),o(l.translateX,l.translateY,u.translateX,u.translateY,f,d),a(l.rotate,u.rotate,f,d),s(l.skewX,u.skewX,f,d),c(l.scaleX,l.scaleY,u.scaleX,u.scaleY,f,d),l=u=null,function(h){for(var m=-1,v=d.length,g;++m<v;)f[(g=d[m]).i]=g.x(h);return f.join("")}}}var nv=tv(CS,"px, ","px)","deg)"),iv=tv(AS,", ",")",")"),ES=1e-12;function Zx(n){return((n=Math.exp(n))+1/n)/2}function TS(n){return((n=Math.exp(n))-1/n)/2}function RS(n){return((n=Math.exp(2*n))-1)/(n+1)}var rv=(function n(e,t,i){function r(o,a){var s=o[0],c=o[1],l=o[2],u=a[0],f=a[1],d=a[2],h=u-s,m=f-c,v=h*h+m*m,g,p;if(v<ES)p=Math.log(d/l)/e,g=function(x){return[s+x*h,c+x*m,l*Math.exp(e*x*p)]};else{var _=Math.sqrt(v),A=(d*d-l*l+i*v)/(2*l*t*_),M=(d*d-l*l-i*v)/(2*d*t*_),T=Math.log(Math.sqrt(A*A+1)-A),E=Math.log(Math.sqrt(M*M+1)-M);p=(E-T)/e,g=function(x){var C=x*p,B=Zx(T),D=l/(t*_)*(B*RS(e*C+T)-TS(T));return[s+D*h,c+D*m,l*B/Zx(e*C+T)]}}return g.duration=Math.abs(p)*1e3*e/Math.SQRT2,g}return r.rho=function(o){var a=Math.max(.001,+o),s=a*a,c=s*s;return n(a,s,c)},r})(Math.SQRT2,2,4);function ov(n){return function(e,t){var i=n((e=Yu(e)).h,(t=Yu(t)).h),r=hn(e.s,t.s),o=hn(e.l,t.l),a=hn(e.opacity,t.opacity);return function(s){return e.h=i(s),e.s=r(s),e.l=o(s),e.opacity=a(s),e+""}}}var TD=ov(Qh),RD=ov(hn);function av(n){return function(e,t){var i=n((e=Zu(e)).h,(t=Zu(t)).h),r=hn(e.c,t.c),o=hn(e.l,t.l),a=hn(e.opacity,t.opacity);return function(s){return e.h=i(s),e.c=r(s),e.l=o(s),e.opacity=a(s),e+""}}}var LD=av(Qh),PD=av(hn);function sv(n){return(function e(t){t=+t;function i(r,o){var a=n((r=Ju(r)).h,(o=Ju(o)).h),s=hn(r.s,o.s),c=hn(r.l,o.l),l=hn(r.opacity,o.opacity);return function(u){return r.h=a(u),r.s=s(u),r.l=c(Math.pow(u,t)),r.opacity=l(u),r+""}}return i.gamma=e,i})(1)}var ID=sv(Qh),DD=sv(hn);var aa=0,zs=0,ks=0,cv=1e3,Qu,Hs,ef=0,Qr=0,nf=0,Vs=typeof performance=="object"&&performance.now?performance:Date,uv=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(n){setTimeout(n,17)};function rf(){return Qr||(uv(LS),Qr=Vs.now()+nf)}function LS(){Qr=0}function tf(){this._call=this._time=this._next=null}tf.prototype=np.prototype={constructor:tf,restart:function(n,e,t){if(typeof n!="function")throw new TypeError("callback is not a function");t=(t==null?rf():+t)+(e==null?0:+e),!this._next&&Hs!==this&&(Hs?Hs._next=this:Qu=this,Hs=this),this._call=n,this._time=t,tp()},stop:function(){this._call&&(this._call=null,this._time=1/0,tp())}};function np(n,e,t){var i=new tf;return i.restart(n,e,t),i}function PS(){rf(),++aa;for(var n=Qu,e;n;)(e=Qr-n._time)>=0&&n._call.call(void 0,e),n=n._next;--aa}function lv(){Qr=(ef=Vs.now())+nf,aa=zs=0;try{PS()}finally{aa=0,DS(),Qr=0}}function IS(){var n=Vs.now(),e=n-ef;e>cv&&(nf-=e,ef=n)}function DS(){for(var n,e=Qu,t,i=1/0;e;)e._call?(i>e._time&&(i=e._time),n=e,e=e._next):(t=e._next,e._next=null,e=n?n._next=t:Qu=t);Hs=n,tp(i)}function tp(n){if(!aa){zs&&(zs=clearTimeout(zs));var e=n-Qr;e>24?(n<1/0&&(zs=setTimeout(lv,Math.ceil(n-Vs.now()-nf)+1)),ks&&(ks=clearInterval(ks))):(ks||(ef=Vs.now(),ks=setInterval(IS,cv)),aa=1,uv(lv))}}function ip(n,e,t){var i=new tf;return e=e==null?0:+e,i.restart(r=>{i.stop(),n(r+e)},e,t),i}function dv(n){return((n*=2)<=1?n*n*n:(n-=2)*n*n+2)/2}var rp=3,UD=(function n(e){e=+e;function t(i){return Math.pow(i,e)}return t.exponent=n,t})(rp),OD=(function n(e){e=+e;function t(i){return 1-Math.pow(1-i,e)}return t.exponent=n,t})(rp),BD=(function n(e){e=+e;function t(i){return((i*=2)<=1?Math.pow(i,e):2-Math.pow(2-i,e))/2}return t.exponent=n,t})(rp),FS=Math.PI,kD=FS/2;function of(n){return(Math.pow(2,-10*n)-.0009765625)*1.0009775171065494}var fv=4/11,zD=6/11,HD=8/11,VD=3/4,GD=9/11,WD=10/11,qD=15/16,$D=21/22,XD=63/64,YD=1/fv/fv;var op=1.70158,ZD=(function n(e){e=+e;function t(i){return(i=+i)*i*(e*(i-1)+i)}return t.overshoot=n,t})(op),KD=(function n(e){e=+e;function t(i){return--i*i*((i+1)*e+i)+1}return t.overshoot=n,t})(op),JD=(function n(e){e=+e;function t(i){return((i*=2)<1?i*i*((e+1)*i-e):(i-=2)*i*((e+1)*i+e)+2)/2}return t.overshoot=n,t})(op),sa=2*Math.PI,ap=1,sp=.3,jD=(function n(e,t){var i=Math.asin(1/(e=Math.max(1,e)))*(t/=sa);function r(o){return e*of(- --o)*Math.sin((i-o)/t)}return r.amplitude=function(o){return n(o,t*sa)},r.period=function(o){return n(e,o)},r})(ap,sp),QD=(function n(e,t){var i=Math.asin(1/(e=Math.max(1,e)))*(t/=sa);function r(o){return 1-e*of(o=+o)*Math.sin((o+i)/t)}return r.amplitude=function(o){return n(o,t*sa)},r.period=function(o){return n(e,o)},r})(ap,sp),eF=(function n(e,t){var i=Math.asin(1/(e=Math.max(1,e)))*(t/=sa);function r(o){return((o=o*2-1)<0?e*of(-o)*Math.sin((i-o)/t):2-e*of(o)*Math.sin((i+o)/t))/2}return r.amplitude=function(o){return n(o,t*sa)},r.period=function(o){return n(e,o)},r})(ap,sp);var NS=Fs("start","end","cancel","interrupt"),US=[],mv=0,hv=1,lp=2,af=3,pv=4,cp=5,sf=6;function lf(n,e,t,i,r,o){var a=n.__transition;if(!a)n.__transition={};else if(t in a)return;OS(n,t,{name:e,index:i,group:r,on:NS,tween:US,time:o.time,delay:o.delay,duration:o.duration,ease:o.ease,timer:null,state:mv})}function up(n,e){var t=ti(n,e);if(t.state>mv)throw new Error("too late; already scheduled");return t}function mi(n,e){var t=ti(n,e);if(t.state>af)throw new Error("too late; already running");return t}function ti(n,e){var t=n.__transition;if(!t||!(t=t[e]))throw new Error("transition not found");return t}function OS(n,e,t){var i=n.__transition,r;i[e]=t,t.timer=np(o,0,t.time);function o(l){t.state=hv,t.timer.restart(a,t.delay,t.time),t.delay<=l&&a(l-t.delay)}function a(l){var u,f,d,h;if(t.state!==hv)return c();for(u in i)if(h=i[u],h.name===t.name){if(h.state===af)return ip(a);h.state===pv?(h.state=sf,h.timer.stop(),h.on.call("interrupt",n,n.__data__,h.index,h.group),delete i[u]):+u<e&&(h.state=sf,h.timer.stop(),h.on.call("cancel",n,n.__data__,h.index,h.group),delete i[u])}if(ip(function(){t.state===af&&(t.state=pv,t.timer.restart(s,t.delay,t.time),s(l))}),t.state=lp,t.on.call("start",n,n.__data__,t.index,t.group),t.state===lp){for(t.state=af,r=new Array(d=t.tween.length),u=0,f=-1;u<d;++u)(h=t.tween[u].value.call(n,n.__data__,t.index,t.group))&&(r[++f]=h);r.length=f+1}}function s(l){for(var u=l<t.duration?t.ease.call(null,l/t.duration):(t.timer.restart(c),t.state=cp,1),f=-1,d=r.length;++f<d;)r[f].call(n,u);t.state===cp&&(t.on.call("end",n,n.__data__,t.index,t.group),c())}function c(){t.state=sf,t.timer.stop(),delete i[e];for(var l in i)return;delete n.__transition}}function Gs(n,e){var t=n.__transition,i,r,o=!0,a;if(t){e=e==null?null:e+"";for(a in t){if((i=t[a]).name!==e){o=!1;continue}r=i.state>lp&&i.state<cp,i.state=sf,i.timer.stop(),i.on.call(r?"interrupt":"cancel",n,n.__data__,i.index,i.group),delete t[a]}o&&delete n.__transition}}function BS(n){return this.each(function(){Gs(this,n)})}function kS(n,e){var t,i;return function(){var r=mi(this,n),o=r.tween;if(o!==t){i=t=o;for(var a=0,s=i.length;a<s;++a)if(i[a].name===e){i=i.slice(),i.splice(a,1);break}}r.tween=i}}function zS(n,e,t){var i,r;if(typeof t!="function")throw new Error;return function(){var o=mi(this,n),a=o.tween;if(a!==i){r=(i=a).slice();for(var s={name:e,value:t},c=0,l=r.length;c<l;++c)if(r[c].name===e){r[c]=s;break}c===l&&r.push(s)}o.tween=r}}function HS(n,e){var t=this._id;if(n+="",arguments.length<2){for(var i=ti(this.node(),t).tween,r=0,o=i.length,a;r<o;++r)if((a=i[r]).name===n)return a.value;return null}return this.each((e==null?kS:zS)(t,n,e))}function fp(n,e,t){var i=n._id;return n.each(function(){var r=mi(this,i);(r.value||(r.value={}))[e]=t.apply(this,arguments)}),function(r){return ti(r,i).value[e]}}function gv(n,e){var t;return(typeof e=="number"?Gi:e instanceof jr?ep:(t=jr(e))?(e=t,ep):Qx)(n,e)}function VS(n){return function(){this.removeAttribute(n)}}function GS(n){return function(){this.removeAttributeNS(n.space,n.local)}}function WS(n,e,t){var i,r=t+"",o;return function(){var a=this.getAttribute(n);return a===r?null:a===i?o:o=e(i=a,t)}}function qS(n,e,t){var i,r=t+"",o;return function(){var a=this.getAttributeNS(n.space,n.local);return a===r?null:a===i?o:o=e(i=a,t)}}function $S(n,e,t){var i,r,o;return function(){var a,s=t(this),c;return s==null?void this.removeAttribute(n):(a=this.getAttribute(n),c=s+"",a===c?null:a===i&&c===r?o:(r=c,o=e(i=a,s)))}}function XS(n,e,t){var i,r,o;return function(){var a,s=t(this),c;return s==null?void this.removeAttributeNS(n.space,n.local):(a=this.getAttributeNS(n.space,n.local),c=s+"",a===c?null:a===i&&c===r?o:(r=c,o=e(i=a,s)))}}function YS(n,e){var t=Ef(n),i=t==="transform"?iv:gv;return this.attrTween(n,typeof e=="function"?(t.local?XS:$S)(t,i,fp(this,"attr."+n,e)):e==null?(t.local?GS:VS)(t):(t.local?qS:WS)(t,i,e))}function ZS(n,e){return function(t){this.setAttribute(n,e.call(this,t))}}function KS(n,e){return function(t){this.setAttributeNS(n.space,n.local,e.call(this,t))}}function JS(n,e){var t,i;function r(){var o=e.apply(this,arguments);return o!==i&&(t=(i=o)&&KS(n,o)),t}return r._value=e,r}function jS(n,e){var t,i;function r(){var o=e.apply(this,arguments);return o!==i&&(t=(i=o)&&ZS(n,o)),t}return r._value=e,r}function QS(n,e){var t="attr."+n;if(arguments.length<2)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;var i=Ef(n);return this.tween(t,(i.local?JS:jS)(i,e))}function eM(n,e){return function(){up(this,n).delay=+e.apply(this,arguments)}}function tM(n,e){return e=+e,function(){up(this,n).delay=e}}function nM(n){var e=this._id;return arguments.length?this.each((typeof n=="function"?eM:tM)(e,n)):ti(this.node(),e).delay}function iM(n,e){return function(){mi(this,n).duration=+e.apply(this,arguments)}}function rM(n,e){return e=+e,function(){mi(this,n).duration=e}}function oM(n){var e=this._id;return arguments.length?this.each((typeof n=="function"?iM:rM)(e,n)):ti(this.node(),e).duration}function aM(n,e){if(typeof e!="function")throw new Error;return function(){mi(this,n).ease=e}}function sM(n){var e=this._id;return arguments.length?this.each(aM(e,n)):ti(this.node(),e).ease}function lM(n,e){return function(){var t=e.apply(this,arguments);if(typeof t!="function")throw new Error;mi(this,n).ease=t}}function cM(n){if(typeof n!="function")throw new Error;return this.each(lM(this._id,n))}function uM(n){typeof n!="function"&&(n=Pp(n));for(var e=this._groups,t=e.length,i=new Array(t),r=0;r<t;++r)for(var o=e[r],a=o.length,s=i[r]=[],c,l=0;l<a;++l)(c=o[l])&&n.call(c,c.__data__,l,o)&&s.push(c);return new qi(i,this._parents,this._name,this._id)}function fM(n){if(n._id!==this._id)throw new Error;for(var e=this._groups,t=n._groups,i=e.length,r=t.length,o=Math.min(i,r),a=new Array(i),s=0;s<o;++s)for(var c=e[s],l=t[s],u=c.length,f=a[s]=new Array(u),d,h=0;h<u;++h)(d=c[h]||l[h])&&(f[h]=d);for(;s<i;++s)a[s]=e[s];return new qi(a,this._parents,this._name,this._id)}function dM(n){return(n+"").trim().split(/^|\s+/).every(function(e){var t=e.indexOf(".");return t>=0&&(e=e.slice(0,t)),!e||e==="start"})}function hM(n,e,t){var i,r,o=dM(e)?up:mi;return function(){var a=o(this,n),s=a.on;s!==i&&(r=(i=s).copy()).on(e,t),a.on=r}}function pM(n,e){var t=this._id;return arguments.length<2?ti(this.node(),t).on.on(n):this.each(hM(t,n,e))}function mM(n){return function(){var e=this.parentNode;for(var t in this.__transition)if(+t!==n)return;e&&e.removeChild(this)}}function gM(){return this.on("end.remove",mM(this._id))}function xM(n){var e=this._name,t=this._id;typeof n!="function"&&(n=Rp(n));for(var i=this._groups,r=i.length,o=new Array(r),a=0;a<r;++a)for(var s=i[a],c=s.length,l=o[a]=new Array(c),u,f,d=0;d<c;++d)(u=s[d])&&(f=n.call(u,u.__data__,d,s))&&("__data__"in u&&(f.__data__=u.__data__),l[d]=f,lf(l[d],e,t,d,l,ti(u,t)));return new qi(o,this._parents,e,t)}function vM(n){var e=this._name,t=this._id;typeof n!="function"&&(n=Lp(n));for(var i=this._groups,r=i.length,o=[],a=[],s=0;s<r;++s)for(var c=i[s],l=c.length,u,f=0;f<l;++f)if(u=c[f]){for(var d=n.call(u,u.__data__,f,c),h,m=ti(u,t),v=0,g=d.length;v<g;++v)(h=d[v])&&lf(h,e,t,v,d,m);o.push(d),a.push(u)}return new qi(o,a,e,t)}var yM=lo.prototype.constructor;function wM(){return new yM(this._groups,this._parents)}function bM(n,e){var t,i,r;return function(){var o=so(this,n),a=(this.style.removeProperty(n),so(this,n));return o===a?null:o===t&&a===i?r:r=e(t=o,i=a)}}function xv(n){return function(){this.style.removeProperty(n)}}function _M(n,e,t){var i,r=t+"",o;return function(){var a=so(this,n);return a===r?null:a===i?o:o=e(i=a,t)}}function SM(n,e,t){var i,r,o;return function(){var a=so(this,n),s=t(this),c=s+"";return s==null&&(c=s=(this.style.removeProperty(n),so(this,n))),a===c?null:a===i&&c===r?o:(r=c,o=e(i=a,s))}}function MM(n,e){var t,i,r,o="style."+e,a="end."+o,s;return function(){var c=mi(this,n),l=c.on,u=c.value[o]==null?s||(s=xv(e)):void 0;(l!==t||r!==u)&&(i=(t=l).copy()).on(a,r=u),c.on=i}}function CM(n,e,t){var i=(n+="")=="transform"?nv:gv;return e==null?this.styleTween(n,bM(n,i)).on("end.style."+n,xv(n)):typeof e=="function"?this.styleTween(n,SM(n,i,fp(this,"style."+n,e))).each(MM(this._id,n)):this.styleTween(n,_M(n,i,e),t).on("end.style."+n,null)}function AM(n,e,t){return function(i){this.style.setProperty(n,e.call(this,i),t)}}function EM(n,e,t){var i,r;function o(){var a=e.apply(this,arguments);return a!==r&&(i=(r=a)&&AM(n,a,t)),i}return o._value=e,o}function TM(n,e,t){var i="style."+(n+="");if(arguments.length<2)return(i=this.tween(i))&&i._value;if(e==null)return this.tween(i,null);if(typeof e!="function")throw new Error;return this.tween(i,EM(n,e,t??""))}function RM(n){return function(){this.textContent=n}}function LM(n){return function(){var e=n(this);this.textContent=e??""}}function PM(n){return this.tween("text",typeof n=="function"?LM(fp(this,"text",n)):RM(n==null?"":n+""))}function IM(n){return function(e){this.textContent=n.call(this,e)}}function DM(n){var e,t;function i(){var r=n.apply(this,arguments);return r!==t&&(e=(t=r)&&IM(r)),e}return i._value=n,i}function FM(n){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(n==null)return this.tween(e,null);if(typeof n!="function")throw new Error;return this.tween(e,DM(n))}function NM(){for(var n=this._name,e=this._id,t=vv(),i=this._groups,r=i.length,o=0;o<r;++o)for(var a=i[o],s=a.length,c,l=0;l<s;++l)if(c=a[l]){var u=ti(c,e);lf(c,n,t,l,a,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new qi(i,this._parents,n,t)}function UM(){var n,e,t=this,i=t._id,r=t.size();return new Promise(function(o,a){var s={value:a},c={value:function(){--r===0&&o()}};t.each(function(){var l=mi(this,i),u=l.on;u!==n&&(e=(n=u).copy(),e._.cancel.push(s),e._.interrupt.push(s),e._.end.push(c)),l.on=e}),r===0&&o()})}var OM=0;function qi(n,e,t,i){this._groups=n,this._parents=e,this._name=t,this._id=i}function BM(n){return lo().transition(n)}function vv(){return++OM}var Wi=lo.prototype;qi.prototype=BM.prototype={constructor:qi,select:xM,selectAll:vM,selectChild:Wi.selectChild,selectChildren:Wi.selectChildren,filter:uM,merge:fM,selection:wM,transition:NM,call:Wi.call,nodes:Wi.nodes,node:Wi.node,size:Wi.size,empty:Wi.empty,each:Wi.each,on:pM,attr:YS,attrTween:QS,style:CM,styleTween:TM,text:PM,textTween:FM,remove:gM,tween:HS,delay:nM,duration:oM,ease:sM,easeVarying:cM,end:UM,[Symbol.iterator]:Wi[Symbol.iterator]};var kM={time:null,delay:0,duration:250,ease:dv};function zM(n,e){for(var t;!(t=n.__transition)||!(t=t[e]);)if(!(n=n.parentNode))throw new Error(`transition ${e} not found`);return t}function HM(n){var e,t;n instanceof qi?(e=n._id,n=n._name):(e=vv(),(t=kM).time=rf(),n=n==null?null:n+"");for(var i=this._groups,r=i.length,o=0;o<r;++o)for(var a=i[o],s=a.length,c,l=0;l<s;++l)(c=a[l])&&lf(c,n,e,l,a,t||zM(c,e));return new qi(i,this._parents,n,e)}lo.prototype.interrupt=BS;lo.prototype.transition=HM;var cf=n=>()=>n;function VM(n,{sourceEvent:e,target:t,transform:i,dispatch:r}){Object.defineProperties(this,{type:{value:n,enumerable:!0,configurable:!0},sourceEvent:{value:e,enumerable:!0,configurable:!0},target:{value:t,enumerable:!0,configurable:!0},transform:{value:i,enumerable:!0,configurable:!0},_:{value:r}})}function un(n,e,t){this.k=n,this.x=e,this.y=t}un.prototype={constructor:un,scale:function(n){return n===1?this:new un(this.k*n,this.x,this.y)},translate:function(n,e){return n===0&e===0?this:new un(this.k,this.x+this.k*n,this.y+this.k*e)},apply:function(n){return[n[0]*this.k+this.x,n[1]*this.k+this.y]},applyX:function(n){return n*this.k+this.x},applyY:function(n){return n*this.k+this.y},invert:function(n){return[(n[0]-this.x)/this.k,(n[1]-this.y)/this.k]},invertX:function(n){return(n-this.x)/this.k},invertY:function(n){return(n-this.y)/this.k},rescaleX:function(n){return n.copy().domain(n.range().map(this.invertX,this).map(n.invert,n))},rescaleY:function(n){return n.copy().domain(n.range().map(this.invertY,this).map(n.invert,n))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var hp=new un(1,0,0);GM.prototype=un.prototype;function GM(n){for(;!n.__zoom;)if(!(n=n.parentNode))return hp;return n.__zoom}function dp(n){n.stopImmediatePropagation()}function Ws(n){n.preventDefault(),n.stopImmediatePropagation()}function WM(n){return(!n.ctrlKey||n.type==="wheel")&&!n.button}function qM(){var n=this;return n instanceof SVGElement?(n=n.ownerSVGElement||n,n.hasAttribute("viewBox")?(n=n.viewBox.baseVal,[[n.x,n.y],[n.x+n.width,n.y+n.height]]):[[0,0],[n.width.baseVal.value,n.height.baseVal.value]]):[[0,0],[n.clientWidth,n.clientHeight]]}function yv(){return this.__zoom||hp}function $M(n){return-n.deltaY*(n.deltaMode===1?.05:n.deltaMode?1:.002)*(n.ctrlKey?10:1)}function XM(){return navigator.maxTouchPoints||"ontouchstart"in this}function YM(n,e,t){var i=n.invertX(e[0][0])-t[0][0],r=n.invertX(e[1][0])-t[1][0],o=n.invertY(e[0][1])-t[0][1],a=n.invertY(e[1][1])-t[1][1];return n.translate(r>i?(i+r)/2:Math.min(0,i)||Math.max(0,r),a>o?(o+a)/2:Math.min(0,o)||Math.max(0,a))}function wv(){var n=WM,e=qM,t=YM,i=$M,r=XM,o=[0,1/0],a=[[-1/0,-1/0],[1/0,1/0]],s=250,c=rv,l=Fs("start","zoom","end"),u,f,d,h=500,m=150,v=0,g=10;function p(b){b.property("__zoom",yv).on("wheel.zoom",C,{passive:!1}).on("mousedown.zoom",B).on("dblclick.zoom",D).filter(r).on("touchstart.zoom",P).on("touchmove.zoom",H).on("touchend.zoom touchcancel.zoom",W).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}p.transform=function(b,U,I,N){var Y=b.selection?b.selection():b;Y.property("__zoom",yv),b!==Y?T(b,U,I,N):Y.interrupt().each(function(){E(this,arguments).event(N).start().zoom(null,typeof U=="function"?U.apply(this,arguments):U).end()})},p.scaleBy=function(b,U,I,N){p.scaleTo(b,function(){var Y=this.__zoom.k,G=typeof U=="function"?U.apply(this,arguments):U;return Y*G},I,N)},p.scaleTo=function(b,U,I,N){p.transform(b,function(){var Y=e.apply(this,arguments),G=this.__zoom,X=I==null?M(Y):typeof I=="function"?I.apply(this,arguments):I,ie=G.invert(X),we=typeof U=="function"?U.apply(this,arguments):U;return t(A(_(G,we),X,ie),Y,a)},I,N)},p.translateBy=function(b,U,I,N){p.transform(b,function(){return t(this.__zoom.translate(typeof U=="function"?U.apply(this,arguments):U,typeof I=="function"?I.apply(this,arguments):I),e.apply(this,arguments),a)},null,N)},p.translateTo=function(b,U,I,N,Y){p.transform(b,function(){var G=e.apply(this,arguments),X=this.__zoom,ie=N==null?M(G):typeof N=="function"?N.apply(this,arguments):N;return t(hp.translate(ie[0],ie[1]).scale(X.k).translate(typeof U=="function"?-U.apply(this,arguments):-U,typeof I=="function"?-I.apply(this,arguments):-I),G,a)},N,Y)};function _(b,U){return U=Math.max(o[0],Math.min(o[1],U)),U===b.k?b:new un(U,b.x,b.y)}function A(b,U,I){var N=U[0]-I[0]*b.k,Y=U[1]-I[1]*b.k;return N===b.x&&Y===b.y?b:new un(b.k,N,Y)}function M(b){return[(+b[0][0]+ +b[1][0])/2,(+b[0][1]+ +b[1][1])/2]}function T(b,U,I,N){b.on("start.zoom",function(){E(this,arguments).event(N).start()}).on("interrupt.zoom end.zoom",function(){E(this,arguments).event(N).end()}).tween("zoom",function(){var Y=this,G=arguments,X=E(Y,G).event(N),ie=e.apply(Y,G),we=I==null?M(ie):typeof I=="function"?I.apply(Y,G):I,Ie=Math.max(ie[1][0]-ie[0][0],ie[1][1]-ie[0][1]),Z=Y.__zoom,pe=typeof U=="function"?U.apply(Y,G):U,Me=c(Z.invert(we).concat(Ie/Z.k),pe.invert(we).concat(Ie/pe.k));return function(Te){if(Te===1)Te=pe;else{var he=Me(Te),Oe=Ie/he[2];Te=new un(Oe,we[0]-he[0]*Oe,we[1]-he[1]*Oe)}X.zoom(null,Te)}})}function E(b,U,I){return!I&&b.__zooming||new x(b,U)}function x(b,U){this.that=b,this.args=U,this.active=0,this.sourceEvent=null,this.extent=e.apply(b,U),this.taps=0}x.prototype={event:function(b){return b&&(this.sourceEvent=b),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(b,U){return this.mouse&&b!=="mouse"&&(this.mouse[1]=U.invert(this.mouse[0])),this.touch0&&b!=="touch"&&(this.touch0[1]=U.invert(this.touch0[0])),this.touch1&&b!=="touch"&&(this.touch1[1]=U.invert(this.touch1[0])),this.that.__zoom=U,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(b){var U=Bn(this.that).datum();l.call(b,this.that,new VM(b,{sourceEvent:this.sourceEvent,target:p,transform:this.that.__zoom,dispatch:l}),U)}};function C(b,...U){if(!n.apply(this,arguments))return;var I=E(this,U).event(b),N=this.__zoom,Y=Math.max(o[0],Math.min(o[1],N.k*Math.pow(2,i.apply(this,arguments)))),G=_i(b);if(I.wheel)(I.mouse[0][0]!==G[0]||I.mouse[0][1]!==G[1])&&(I.mouse[1]=N.invert(I.mouse[0]=G)),clearTimeout(I.wheel);else{if(N.k===Y)return;I.mouse=[G,N.invert(G)],Gs(this),I.start()}Ws(b),I.wheel=setTimeout(X,m),I.zoom("mouse",t(A(_(N,Y),I.mouse[0],I.mouse[1]),I.extent,a));function X(){I.wheel=null,I.end()}}function B(b,...U){if(d||!n.apply(this,arguments))return;var I=b.currentTarget,N=E(this,U,!0).event(b),Y=Bn(b.view).on("mousemove.zoom",we,!0).on("mouseup.zoom",Ie,!0),G=_i(b,I),X=b.clientX,ie=b.clientY;Sx(b.view),dp(b),N.mouse=[G,this.__zoom.invert(G)],Gs(this),N.start();function we(Z){if(Ws(Z),!N.moved){var pe=Z.clientX-X,Me=Z.clientY-ie;N.moved=pe*pe+Me*Me>v}N.event(Z).zoom("mouse",t(A(N.that.__zoom,N.mouse[0]=_i(Z,I),N.mouse[1]),N.extent,a))}function Ie(Z){Y.on("mousemove.zoom mouseup.zoom",null),Mx(Z.view,N.moved),Ws(Z),N.event(Z).end()}}function D(b,...U){if(n.apply(this,arguments)){var I=this.__zoom,N=_i(b.changedTouches?b.changedTouches[0]:b,this),Y=I.invert(N),G=I.k*(b.shiftKey?.5:2),X=t(A(_(I,G),N,Y),e.apply(this,U),a);Ws(b),s>0?Bn(this).transition().duration(s).call(T,X,N,b):Bn(this).call(p.transform,X,N,b)}}function P(b,...U){if(n.apply(this,arguments)){var I=b.touches,N=I.length,Y=E(this,U,b.changedTouches.length===N).event(b),G,X,ie,we;for(dp(b),X=0;X<N;++X)ie=I[X],we=_i(ie,this),we=[we,this.__zoom.invert(we),ie.identifier],Y.touch0?!Y.touch1&&Y.touch0[2]!==we[2]&&(Y.touch1=we,Y.taps=0):(Y.touch0=we,G=!0,Y.taps=1+!!u);u&&(u=clearTimeout(u)),G&&(Y.taps<2&&(f=we[0],u=setTimeout(function(){u=null},h)),Gs(this),Y.start())}}function H(b,...U){if(this.__zooming){var I=E(this,U).event(b),N=b.changedTouches,Y=N.length,G,X,ie,we;for(Ws(b),G=0;G<Y;++G)X=N[G],ie=_i(X,this),I.touch0&&I.touch0[2]===X.identifier?I.touch0[0]=ie:I.touch1&&I.touch1[2]===X.identifier&&(I.touch1[0]=ie);if(X=I.that.__zoom,I.touch1){var Ie=I.touch0[0],Z=I.touch0[1],pe=I.touch1[0],Me=I.touch1[1],Te=(Te=pe[0]-Ie[0])*Te+(Te=pe[1]-Ie[1])*Te,he=(he=Me[0]-Z[0])*he+(he=Me[1]-Z[1])*he;X=_(X,Math.sqrt(Te/he)),ie=[(Ie[0]+pe[0])/2,(Ie[1]+pe[1])/2],we=[(Z[0]+Me[0])/2,(Z[1]+Me[1])/2]}else if(I.touch0)ie=I.touch0[0],we=I.touch0[1];else return;I.zoom("touch",t(A(X,ie,we),I.extent,a))}}function W(b,...U){if(this.__zooming){var I=E(this,U).event(b),N=b.changedTouches,Y=N.length,G,X;for(dp(b),d&&clearTimeout(d),d=setTimeout(function(){d=null},h),G=0;G<Y;++G)X=N[G],I.touch0&&I.touch0[2]===X.identifier?delete I.touch0:I.touch1&&I.touch1[2]===X.identifier&&delete I.touch1;if(I.touch1&&!I.touch0&&(I.touch0=I.touch1,delete I.touch1),I.touch0)I.touch0[1]=this.__zoom.invert(I.touch0[0]);else if(I.end(),I.taps===2&&(X=_i(X,this),Math.hypot(f[0]-X[0],f[1]-X[1])<g)){var ie=Bn(this).on("dblclick.zoom");ie&&ie.apply(this,arguments)}}}return p.wheelDelta=function(b){return arguments.length?(i=typeof b=="function"?b:cf(+b),p):i},p.filter=function(b){return arguments.length?(n=typeof b=="function"?b:cf(!!b),p):n},p.touchable=function(b){return arguments.length?(r=typeof b=="function"?b:cf(!!b),p):r},p.extent=function(b){return arguments.length?(e=typeof b=="function"?b:cf([[+b[0][0],+b[0][1]],[+b[1][0],+b[1][1]]]),p):e},p.scaleExtent=function(b){return arguments.length?(o[0]=+b[0],o[1]=+b[1],p):[o[0],o[1]]},p.translateExtent=function(b){return arguments.length?(a[0][0]=+b[0][0],a[1][0]=+b[1][0],a[0][1]=+b[0][1],a[1][1]=+b[1][1],p):[[a[0][0],a[0][1]],[a[1][0],a[1][1]]]},p.constrain=function(b){return arguments.length?(t=b,p):t},p.duration=function(b){return arguments.length?(s=+b,p):s},p.interpolate=function(b){return arguments.length?(c=b,p):c},p.on=function(){var b=l.on.apply(l,arguments);return b===l?p:b},p.clickDistance=function(b){return arguments.length?(v=(b=+b)*b,p):Math.sqrt(v)},p.tapDistance=function(b){return arguments.length?(g=+b,p):g},p}var gp=Math.asin(.17),pp=Math.cos(gp),mp=Math.sin(gp),uf=n=>n.y*pp+n.z*mp,la=(n,e,t)=>Math.min(t,Math.max(e,n)),ZM=n=>1-(1-n)**3;function bv(n,e,{invalidate:t,onNavigate:i,reducedMotion:r,bounds:o}){let a,s,c,l=!1,u=new un(1,0,0),f=u,d=null,h=Bn(n),m=5,v=P=>({x:P.invertX(a/2),y:-P.invertY(s/2),zoom:P.k});function g({x:P,y:H,zoom:W}){let b=la(W,c,m);return new un(b,a/2-P*b,s/2+H*b)}function p(P){let{x:H,y:W,zoom:b}=v(P);return g({x:la(H,o.minX,o.maxX),y:la(W,o.minY,o.maxY),zoom:b})}let _=wv().clickDistance(5).constrain(P=>l?u:p(P)).on("zoom",({sourceEvent:P,transform:H})=>{l||!P||(i(),d=null,u=f=H,t())});h.call(_).on("dblclick.zoom wheel.zoom",null);function A(P,H=0){f=p(g(P)),h.call(_.transform,f),d=H&&!r?{from:u,first:!0,duration:H}:null,d||(u=f),t()}function M(){d&&A(v(u))}function T(P,H=a/2,W=s/2,b=180){let U=la(f.k*P,c,m);if(U===f.k)return;let I=new un(U,H-f.invertX(H)*U,W-f.invertY(W)*U);A(v(I),b)}function E(P,H){A(v(new un(f.k,f.x-P,f.y-H)))}let x=-1/0,C=!1;h.on("pointerdown.camera",M,{capture:!0}).on("wheel.camera",P=>{if(P.defaultPrevented||!P.deltaX&&!P.deltaY||(P.preventDefault(),l))return;i();let H=performance.now();H-x>150&&(M(),C=Math.abs(P.deltaX)>Math.abs(P.deltaY)),x=H;let W=P.deltaMode===1?16:P.deltaMode===2?s:1,b=P.deltaX*W,U=P.deltaY*W;if(!P.ctrlKey&&(P.shiftKey||C)){E(P.shiftKey?b||U:b,P.shiftKey?0:U);return}let I=n.getBoundingClientRect(),N=la(-U*(P.ctrlKey?.009:.0014),-.24,.24);T(Math.exp(N),P.clientX-I.left,P.clientY-I.top,P.ctrlKey?0:115)},{passive:!1});function B(P,H){let W=a?v(f):null;a=P,s=H,c=Math.min(a/(o.maxX-o.minX),s/(o.maxY-o.minY))*.78,_.scaleExtent([c,m]),e.left=-P/2,e.right=P/2,e.top=H/2,e.bottom=-H/2,W&&A(W)}function D(P){if(d){let{duration:H,from:W}=d;d.first&&(d.start=P-1e3/60,d.first=!1);let b=ZM(la((P-d.start)/H,0,1));u=new un(W.k+(f.k-W.k)*b,W.x+(f.x-W.x)*b,W.y+(f.y-W.y)*b),b===1&&(u=f,d=null)}if(e.rotation.x=l?0:gp,l)e.position.set(0,0,3e3),e.zoom=1;else{let{x:H,y:W,zoom:b}=v(u);e.position.set(H,W*pp-3e3*mp,W*mp+3e3*pp),e.zoom=b}return e.updateProjectionMatrix(),e.updateMatrixWorld(),!!d}return B(n.clientWidth,n.clientHeight),{setFixed(P){M(),x=-1/0,l=P,t()},get visibleView(){return l?{x:0,y:0,zoom:1}:v(u)},get moving(){return!!d},moveTo:A,resize:B,update:D,zoomBy(P){l||(i(),T(P))},panBy(P,H){l||(i(),E(P,H))},destroy(){h.on(".zoom",null).on(".camera",null)}}}function _v(n,e){let t={};function i(d,h,m){t[d]={x:h,y:m,z:e.positions[d].z}}let r=["motor-drive","body-frame","electronics","energy-storage"],o=[...n.groups].sort((d,h)=>r.indexOf(d.id)-r.indexOf(h.id)),a=108,s=42,l=(o.reduce((d,h)=>d+h.materialIds.length,0)-1)*a+(o.length-1)*s,u=(e.bounds.minX+e.bounds.maxX-l)/2;for(let d of o){i(d.id,u+(d.materialIds.length-1)*a/2,510);for(let h of d.materialIds)i(h,u,330),u+=a;u+=s}function f(d,h,m){let v=n.nodes.filter(A=>A.type===d).map(A=>{let M=A[h],T=M.reduce((E,x)=>E+t[x].x,0)/M.length;return{id:A.id,anchor:T}});v.sort((A,M)=>A.anchor-M.anchor||A.id.localeCompare(M.id));let g=42/m.length,p=-1/0,_=1/0;for(let A of v)A.left=Math.max(A.anchor,p+g),p=A.left;for(let A=v.length-1;A>=0;A--){let M=v[A];_=Math.min(M.anchor,_-g),i(M.id,(M.left+_)/2,m[A%m.length])}}return f("company","materialIds",[63,-21,21,-63]),f("location","companyIds",[-306,-354]),t}function Sv(n,e,{width:t,height:i,top:r,bottom:o}){let a={},s=(A,M,T)=>{a[A]={x:M-t/2,y:i/2-T,z:0}},c=o-r,l=t<880&&c>=(t<540?210:260);if(!l){let A=Object.values(e),M=Math.min(...A.map(P=>P.x)),T=Math.max(...A.map(P=>P.x)),E=Math.min(150,t*.13),x=Math.max(100,E),C=(t-x-E)/(T-M),B=Math.min(Math.max(1,c-20)/864,C*1.25),D=P=>(r+o)/2+(78-P)*B;for(let[P,H]of Object.entries(e))s(P,x+(H.x-M)*C,D(H.y));return{positions:a,compact:l,tierY:[330,0,-330].map(D),scale:Math.min(.49*C,B*.95),markerSize:Math.max(4,Math.min(9,C*11))}}let u=[...n.groups].sort((A,M)=>e[A.id].x-e[M.id].x),f=u.map(A=>Math.max(2,Math.ceil(A.materialIds.length/2))),d=(t-24)/f.reduce((A,M)=>A+M,0),h=Math.min(d*.88,c*.085,52),m=[r+9,r+c*.42,r+c*.8],v=r+Math.max(32,Math.min(52,c*.13)),g=(v+m[1])/2,p=12;u.forEach((A,M)=>{let T=p+f[M]*d/2;s(A.id,T,v);let E=Math.ceil(A.materialIds.length/2);A.materialIds.forEach((x,C)=>{let B=C%2,D=B?Math.floor(A.materialIds.length/2):E,P=T+(Math.floor(C/2)-(D-1)/2)*d;s(x,P,g+(B-.5)*h*1.18)}),p+=f[M]*d});function _(A,M,T){let E=n.nodes.filter(D=>D.type===A).sort((D,P)=>e[D.id].x-e[P.id].x||D.id.localeCompare(P.id)),x=Math.max(2,Math.round(Math.sqrt(E.length*(T-M)/(t-24)))),C=Math.ceil(E.length/x),B=(t-24)/C;E.forEach(({id:D},P)=>{let H=P%x;s(D,12+(Math.floor(P/x)+.5)*B,M+H*(T-M)/(x-1))})}return _("company",m[1]+26,m[2]-26),_("location",m[2]+24,o),{positions:a,compact:l,tierY:m,scale:h/176,markerSize:Math.min(8,t/64)}}var Mv=new sn,ff=new k,ca=class extends xs{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Pt(e,3)),this.setAttribute("uv",new Pt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new ur(t,6,1);return this.setAttribute("instanceStart",new Zn(i,3,0)),this.setAttribute("instanceEnd",new Zn(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new ur(t,6,1);return this.setAttribute("instanceColorStart",new Zn(i,3,0)),this.setAttribute("instanceColorEnd",new Zn(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new hs(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Mv.setFromBufferAttribute(t),this.boundingBox.union(Mv))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let o=0,a=e.count;o<a;o++)ff.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(ff)),ff.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(ff));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Se.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ye},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};cn.line={uniforms:Rs.merge([Se.common,Se.fog,Se.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ua=class extends Dn{constructor(e){super({type:"LineMaterial",uniforms:Rs.clone(cn.line.uniforms),vertexShader:cn.line.vertexShader,fragmentShader:cn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var xp=new ht,Cv=new k,Av=new k,Wt=new ht,qt=new ht,gi=new ht,vp=new k,yp=new st,$t=new ws,Ev=new k,df=new sn,hf=new wn,xi=new ht,vi,eo;function Tv(n,e,t){return xi.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),xi.multiplyScalar(1/xi.w),xi.x=eo/t.width,xi.y=eo/t.height,xi.applyMatrix4(n.projectionMatrixInverse),xi.multiplyScalar(1/xi.w),Math.abs(Math.max(xi.x,xi.y))}function KM(n,e){let t=n.matrixWorld,i=n.geometry,r=i.attributes.instanceStart,o=i.attributes.instanceEnd,a=Math.min(i.instanceCount,r.count);for(let s=0,c=a;s<c;s++){$t.start.fromBufferAttribute(r,s),$t.end.fromBufferAttribute(o,s),$t.applyMatrix4(t);let l=new k,u=new k;vi.distanceSqToSegment($t.start,$t.end,u,l),u.distanceTo(l)<eo*.5&&e.push({point:u,pointOnLine:l,distance:vi.origin.distanceTo(u),object:n,face:null,faceIndex:s,uv:null,uv1:null})}}function JM(n,e,t){let i=e.projectionMatrix,o=n.material.resolution,a=n.matrixWorld,s=n.geometry,c=s.attributes.instanceStart,l=s.attributes.instanceEnd,u=Math.min(s.instanceCount,c.count),f=-e.near;vi.at(1,gi),gi.w=1,gi.applyMatrix4(e.matrixWorldInverse),gi.applyMatrix4(i),gi.multiplyScalar(1/gi.w),gi.x*=o.x/2,gi.y*=o.y/2,gi.z=0,vp.copy(gi),yp.multiplyMatrices(e.matrixWorldInverse,a);for(let d=0,h=u;d<h;d++){if(Wt.fromBufferAttribute(c,d),qt.fromBufferAttribute(l,d),Wt.w=1,qt.w=1,Wt.applyMatrix4(yp),qt.applyMatrix4(yp),Wt.z>f&&qt.z>f)continue;if(Wt.z>f){let A=Wt.z-qt.z,M=(Wt.z-f)/A;Wt.lerp(qt,M)}else if(qt.z>f){let A=qt.z-Wt.z,M=(qt.z-f)/A;qt.lerp(Wt,M)}Wt.applyMatrix4(i),qt.applyMatrix4(i),Wt.multiplyScalar(1/Wt.w),qt.multiplyScalar(1/qt.w),Wt.x*=o.x/2,Wt.y*=o.y/2,qt.x*=o.x/2,qt.y*=o.y/2,$t.start.copy(Wt),$t.start.z=0,$t.end.copy(qt),$t.end.z=0;let v=$t.closestPointToPointParameter(vp,!0);$t.at(v,Ev);let g=yh.lerp(Wt.z,qt.z,v),p=g>=-1&&g<=1,_=vp.distanceTo(Ev)<eo*.5;if(p&&_){$t.start.fromBufferAttribute(c,d),$t.end.fromBufferAttribute(l,d),$t.start.applyMatrix4(a),$t.end.applyMatrix4(a);let A=new k,M=new k;vi.distanceSqToSegment($t.start,$t.end,M,A),t.push({point:M,pointOnLine:A,distance:vi.origin.distanceTo(M),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}var pf=class extends Qt{constructor(e=new ca,t=new ua({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let a=0,s=0,c=t.count;a<c;a++,s+=2)Cv.fromBufferAttribute(t,a),Av.fromBufferAttribute(i,a),r[s]=s===0?0:r[s-1],r[s+1]=r[s]+Cv.distanceTo(Av);let o=new ur(r,2,1);return e.setAttribute("instanceDistanceStart",new Zn(o,1,0)),e.setAttribute("instanceDistanceEnd",new Zn(o,1,1)),this}raycast(e,t){let i=this.material.worldUnits,r=e.camera;if(r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;vi=e.ray;let a=this.matrixWorld,s=this.geometry,c=this.material;eo=c.linewidth+o,s.boundingSphere===null&&s.computeBoundingSphere(),hf.copy(s.boundingSphere).applyMatrix4(a);let l;if(i)l=eo*.5;else{let f=Math.max(r.near,hf.distanceToPoint(vi.origin));l=Tv(r,f,c.resolution)}if(hf.radius+=l,vi.intersectsSphere(hf)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),df.copy(s.boundingBox).applyMatrix4(a);let u;if(i)u=eo*.5;else{let f=Math.max(r.near,df.distanceToPoint(vi.origin));u=Tv(r,f,c.resolution)}df.expandByScalar(u),vi.intersectsBox(df)!==!1&&(i?KM(this,t):JM(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(xp),this.material.uniforms.resolution.value.set(xp.z,xp.w))}};function jM(n){var e=0,t=n.children,i=t&&t.length;if(!i)e=1;else for(;--i>=0;)e+=t[i].value;n.value=e}function QM(){return this.eachAfter(jM)}function e4(n,e){let t=-1;for(let i of this)n.call(e,i,++t,this);return this}function t4(n,e){for(var t=this,i=[t],r,o,a=-1;t=i.pop();)if(n.call(e,t,++a,this),r=t.children)for(o=r.length-1;o>=0;--o)i.push(r[o]);return this}function n4(n,e){for(var t=this,i=[t],r=[],o,a,s,c=-1;t=i.pop();)if(r.push(t),o=t.children)for(a=0,s=o.length;a<s;++a)i.push(o[a]);for(;t=r.pop();)n.call(e,t,++c,this);return this}function i4(n,e){let t=-1;for(let i of this)if(n.call(e,i,++t,this))return i}function r4(n){return this.eachAfter(function(e){for(var t=+n(e.data)||0,i=e.children,r=i&&i.length;--r>=0;)t+=i[r].value;e.value=t})}function o4(n){return this.eachBefore(function(e){e.children&&e.children.sort(n)})}function a4(n){for(var e=this,t=s4(e,n),i=[e];e!==t;)e=e.parent,i.push(e);for(var r=i.length;n!==t;)i.splice(r,0,n),n=n.parent;return i}function s4(n,e){if(n===e)return n;var t=n.ancestors(),i=e.ancestors(),r=null;for(n=t.pop(),e=i.pop();n===e;)r=n,n=t.pop(),e=i.pop();return r}function l4(){for(var n=this,e=[n];n=n.parent;)e.push(n);return e}function c4(){return Array.from(this)}function u4(){var n=[];return this.eachBefore(function(e){e.children||n.push(e)}),n}function f4(){var n=this,e=[];return n.each(function(t){t!==n&&e.push({source:t.parent,target:t})}),e}function*d4(){var n=this,e,t=[n],i,r,o;do for(e=t.reverse(),t=[];n=e.pop();)if(yield n,i=n.children)for(r=0,o=i.length;r<o;++r)t.push(i[r]);while(t.length)}function Xs(n,e){n instanceof Map?(n=[void 0,n],e===void 0&&(e=m4)):e===void 0&&(e=p4);for(var t=new $s(n),i,r=[t],o,a,s,c;i=r.pop();)if((a=e(i.data))&&(c=(a=Array.from(a)).length))for(i.children=a,s=c-1;s>=0;--s)r.push(o=a[s]=new $s(a[s])),o.parent=i,o.depth=i.depth+1;return t.eachBefore(x4)}function h4(){return Xs(this).eachBefore(g4)}function p4(n){return n.children}function m4(n){return Array.isArray(n)?n[1]:null}function g4(n){n.data.value!==void 0&&(n.value=n.data.value),n.data=n.data.data}function x4(n){var e=0;do n.height=e;while((n=n.parent)&&n.height<++e)}function $s(n){this.data=n,this.depth=this.height=0,this.parent=null}$s.prototype=Xs.prototype={constructor:$s,count:QM,each:e4,eachAfter:n4,eachBefore:t4,find:i4,sum:r4,sort:o4,path:a4,ancestors:l4,descendants:c4,leaves:u4,links:f4,copy:h4,[Symbol.iterator]:d4};function v4(n){return n==null?null:y4(n)}function y4(n){if(typeof n!="function")throw new Error;return n}function Rv(){return 0}function w4(n){return function(){return n}}var b4=1664525,_4=1013904223,Lv=4294967296;function S4(){let n=1;return()=>(n=(b4*n+_4)%Lv)/Lv}function M4(n){return typeof n=="object"&&"length"in n?n:Array.from(n)}function C4(n,e){let t=n.length,i,r;for(;t;)r=e()*t--|0,i=n[t],n[t]=n[r],n[r]=i;return n}function A4(n,e){for(var t=0,i=(n=C4(Array.from(n),e)).length,r=[],o,a;t<i;)o=n[t],a&&Uv(a,o)?++t:(a=T4(r=E4(r,o)),t=0);return a}function E4(n,e){var t,i;if(wp(e,n))return[e];for(t=0;t<n.length;++t)if(mf(e,n[t])&&wp(qs(n[t],e),n))return[n[t],e];for(t=0;t<n.length-1;++t)for(i=t+1;i<n.length;++i)if(mf(qs(n[t],n[i]),e)&&mf(qs(n[t],e),n[i])&&mf(qs(n[i],e),n[t])&&wp(Ov(n[t],n[i],e),n))return[n[t],n[i],e];throw new Error}function mf(n,e){var t=n.r-e.r,i=e.x-n.x,r=e.y-n.y;return t<0||t*t<i*i+r*r}function Uv(n,e){var t=n.r-e.r+Math.max(n.r,e.r,1)*1e-9,i=e.x-n.x,r=e.y-n.y;return t>0&&t*t>i*i+r*r}function wp(n,e){for(var t=0;t<e.length;++t)if(!Uv(n,e[t]))return!1;return!0}function T4(n){switch(n.length){case 1:return R4(n[0]);case 2:return qs(n[0],n[1]);case 3:return Ov(n[0],n[1],n[2])}}function R4(n){return{x:n.x,y:n.y,r:n.r}}function qs(n,e){var t=n.x,i=n.y,r=n.r,o=e.x,a=e.y,s=e.r,c=o-t,l=a-i,u=s-r,f=Math.sqrt(c*c+l*l);return{x:(t+o+c/f*u)/2,y:(i+a+l/f*u)/2,r:(f+r+s)/2}}function Ov(n,e,t){var i=n.x,r=n.y,o=n.r,a=e.x,s=e.y,c=e.r,l=t.x,u=t.y,f=t.r,d=i-a,h=i-l,m=r-s,v=r-u,g=c-o,p=f-o,_=i*i+r*r-o*o,A=_-a*a-s*s+c*c,M=_-l*l-u*u+f*f,T=h*m-d*v,E=(m*M-v*A)/(T*2)-i,x=(v*g-m*p)/T,C=(h*A-d*M)/(T*2)-r,B=(d*p-h*g)/T,D=x*x+B*B-1,P=2*(o+E*x+C*B),H=E*E+C*C-o*o,W=-(Math.abs(D)>1e-6?(P+Math.sqrt(P*P-4*D*H))/(2*D):H/P);return{x:i+E+x*W,y:r+C+B*W,r:W}}function Pv(n,e,t){var i=n.x-e.x,r,o,a=n.y-e.y,s,c,l=i*i+a*a;l?(o=e.r+t.r,o*=o,c=n.r+t.r,c*=c,o>c?(r=(l+c-o)/(2*l),s=Math.sqrt(Math.max(0,c/l-r*r)),t.x=n.x-r*i-s*a,t.y=n.y-r*a+s*i):(r=(l+o-c)/(2*l),s=Math.sqrt(Math.max(0,o/l-r*r)),t.x=e.x+r*i-s*a,t.y=e.y+r*a+s*i)):(t.x=e.x+t.r,t.y=e.y)}function Iv(n,e){var t=n.r+e.r-1e-6,i=e.x-n.x,r=e.y-n.y;return t>0&&t*t>i*i+r*r}function Dv(n){var e=n._,t=n.next._,i=e.r+t.r,r=(e.x*t.r+t.x*e.r)/i,o=(e.y*t.r+t.y*e.r)/i;return r*r+o*o}function gf(n){this._=n,this.next=null,this.previous=null}function L4(n,e){if(!(o=(n=M4(n)).length))return 0;var t,i,r,o,a,s,c,l,u,f,d;if(t=n[0],t.x=0,t.y=0,!(o>1))return t.r;if(i=n[1],t.x=-i.r,i.x=t.r,i.y=0,!(o>2))return t.r+i.r;Pv(i,t,r=n[2]),t=new gf(t),i=new gf(i),r=new gf(r),t.next=r.previous=i,i.next=t.previous=r,r.next=i.previous=t;e:for(c=3;c<o;++c){Pv(t._,i._,r=n[c]),r=new gf(r),l=i.next,u=t.previous,f=i._.r,d=t._.r;do if(f<=d){if(Iv(l._,r._)){i=l,t.next=i,i.previous=t,--c;continue e}f+=l._.r,l=l.next}else{if(Iv(u._,r._)){t=u,t.next=i,i.previous=t,--c;continue e}d+=u._.r,u=u.previous}while(l!==u.next);for(r.previous=t,r.next=i,t.next=i.previous=i=r,a=Dv(t);(r=r.next)!==i;)(s=Dv(r))<a&&(t=r,a=s);i=t.next}for(t=[i._],r=i;(r=r.next)!==i;)t.push(r._);for(r=A4(t,e),c=0;c<o;++c)t=n[c],t.x-=r.x,t.y-=r.y;return r.r}function P4(n){return Math.sqrt(n.value)}function _p(){var n=null,e=1,t=1,i=Rv;function r(o){let a=S4();return o.x=e/2,o.y=t/2,n?o.eachBefore(Fv(n)).eachAfter(bp(i,.5,a)).eachBefore(Nv(1)):o.eachBefore(Fv(P4)).eachAfter(bp(Rv,1,a)).eachAfter(bp(i,o.r/Math.min(e,t),a)).eachBefore(Nv(Math.min(e,t)/(2*o.r))),o}return r.radius=function(o){return arguments.length?(n=v4(o),r):n},r.size=function(o){return arguments.length?(e=+o[0],t=+o[1],r):[e,t]},r.padding=function(o){return arguments.length?(i=typeof o=="function"?o:w4(+o),r):i},r}function Fv(n){return function(e){e.children||(e.r=Math.max(0,+n(e)||0))}}function bp(n,e,t){return function(i){if(r=i.children){var r,o,a=r.length,s=n(i)*e||0,c;if(s)for(o=0;o<a;++o)r[o].r+=s;if(c=L4(r,t),s)for(o=0;o<a;++o)r[o].r-=s;i.r=c+s}}}function Nv(n){return function(e){var t=e.parent;e.r*=n,t&&(e.x=t.x+n*e.x,e.y=t.y+n*e.y)}}function Bv(n,e,t,i,r){for(var o=n.children,a,s=-1,c=o.length,l=n.value&&(i-e)/n.value;++s<c;)a=o[s],a.y0=t,a.y1=r,a.x0=e,a.x1=e+=a.value*l}function I4(n,e){this._=n,this.parent=null,this.children=null,this.A=null,this.a=this,this.z=0,this.m=0,this.c=0,this.s=0,this.t=null,this.i=e}I4.prototype=Object.create($s.prototype);function kv(n,e,t,i,r){for(var o=n.children,a,s=-1,c=o.length,l=n.value&&(r-t)/n.value;++s<c;)a=o[s],a.x0=e,a.x1=i,a.y0=t,a.y1=t+=a.value*l}var zv=(1+Math.sqrt(5))/2;function Hv(n,e,t,i,r,o){for(var a=[],s=e.children,c,l,u=0,f=0,d=s.length,h,m,v=e.value,g,p,_,A,M,T,E;u<d;){h=r-t,m=o-i;do g=s[f++].value;while(!g&&f<d);for(p=_=g,T=Math.max(m/h,h/m)/(v*n),E=g*g*T,M=Math.max(_/E,E/p);f<d;++f){if(g+=l=s[f].value,l<p&&(p=l),l>_&&(_=l),E=g*g*T,A=Math.max(_/E,E/p),A>M){g-=l;break}M=A}a.push(c={value:g,dice:h<m,children:s.slice(u,f)}),c.dice?Bv(c,t,i,r,v?i+=m*g/v:o):kv(c,t,i,v?t+=h*g/v:r,o),v-=g,u=f}return a}var EF=(function n(e){function t(i,r,o,a,s){Hv(e,i,r,o,a,s)}return t.ratio=function(i){return n((i=+i)>1?i:1)},t})(zv);var TF=(function n(e){function t(i,r,o,a,s){if((c=i._squarify)&&c.ratio===e)for(var c,l,u,f,d=-1,h,m=c.length,v=i.value;++d<m;){for(l=c[d],u=l.children,f=l.value=0,h=u.length;f<h;++f)l.value+=u[f].value;l.dice?Bv(l,r,o,a,v?o+=(s-o)*l.value/v:s):kv(l,r,o,v?r+=(a-r)*l.value/v:a,s),v-=l.value}else i._squarify=c=Hv(e,i,r,o,a,s),c.ratio=e}return t.ratio=function(i){return n((i=+i)>1?i:1)},t})(zv);function Vv(n){let e=new Map(n.nodes.map(l=>[l.id,l])),t=new Map(n.nodes.map(l=>[l.id,[]]));for(let l of n.edges)t.get(l.source)?.push(l.target),t.get(l.target)?.push(l.source);let i=Xs({children:n.groups.map(l=>({id:l.id,children:l.materialIds.filter(u=>e.get(u)?.type==="material").map(u=>({id:u,value:1}))}))}).sum(l=>l.value||0);_p().size([1300,1300]).padding(52)(i);let r={};for(let l of i.leaves())r[l.data.id]={x:yi((l.x-650)*2.12),y:yi(-(l.y-650)*.94),z:80,width:l.data.id==="carbon-fiber"?195:176,height:l.data.id==="carbon-fiber"?120:176};let o=new Map,a=[];for(let l of n.nodes.filter(u=>u.type==="company")){let u=t.get(l.id).filter(f=>e.get(f)?.type==="material");if(u.length===1){let f=o.get(u[0])||[];f.push(l),o.set(u[0],f)}else a.push({company:l,materialIds:u})}for(let[l,u]of o){let f=r[l];if(!f)continue;let d=Xs({children:u.sort((p,_)=>p.id.localeCompare(_.id)).map(p=>({id:p.id,value:1}))}).sum(p=>p.value||0),h=Math.max(66,Math.min(145,30+Math.sqrt(u.length)*27));_p().size([h,h]).padding(13)(d);let m=Math.atan2(f.y,f.x),v=Math.cos(m)*100,g=Math.sin(m)*91-14;for(let p of d.leaves())r[p.data.id]={x:yi(f.x+v+(p.x-h/2)*1.35),y:yi(f.y+g+(p.y-h/2)*1.04),z:-12}}a.sort((l,u)=>l.company.id.localeCompare(u.company.id));for(let{company:l,materialIds:u}of a){let f=u.map(h=>r[h]).filter(Boolean),d=xf(l.id);r[l.id]={x:yi(Sp(f,"x")+(d%83-41)),y:yi(Sp(f,"y")+((d>>>8)%71-35)),z:-12}}let s=new Map;for(let l of n.nodes.filter(u=>u.type==="location")){let f=t.get(l.id).filter(h=>e.get(h)?.type==="company")[0],d=s.get(f)||[];d.push(l.id),s.set(f,d)}for(let[l,u]of s){let f=r[l]||{x:0,y:0};u.sort().forEach((d,h)=>{let m=xf(d),v=f.x<0?-1:1;r[d]={x:yi(f.x+v*(34+h*19)),y:yi(f.y-52-m%26-h*11),z:-98}})}for(let l of n.groups){let u=l.materialIds.map(f=>r[f]).filter(Boolean);r[l.id]={x:yi(Sp(u,"x")),y:yi(Math.max(...u.map(f=>f.y))+154),z:70}}for(let l of n.nodes)r[l.id]||(r[l.id]={x:0,y:0,z:0});let c=Object.entries(r).filter(([l])=>e.get(l)?.type!=="family").map(([,l])=>l);return{version:1,coordinateMeaning:"Compositional coordinates; not production, capacity, distance or geography.",positions:r,bounds:{minX:Math.min(...c.map(l=>l.x-(l.width||8)/2))-45,maxX:Math.max(...c.map(l=>l.x+(l.width||8)/2))+45,minY:Math.min(...c.map(l=>l.y-(l.height||8)/2))-45,maxY:Math.max(...c.map(l=>l.y+(l.height||8)/2))+130}}}var yi=n=>Math.round(n*1e3)/1e3,Sp=(n,e)=>n.length?n.reduce((t,i)=>t+i[e],0)/n.length:0;function xf(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return e>>>0}var Gv="#080A0B",Wv="#C7CDD0",to="#F4F6F7",qv="#8B969D",vf=24,$v=(n,e,t)=>Math.min(t,Math.max(e,n));async function Xv(n,e,{onHover:t=()=>{},onSelect:i=()=>{},onBlank:r=()=>{},onCamera:o=()=>{},reducedMotion:a=!1,materials:s={materials:[]},atlas:c=null}={}){if(!n||!e?.nodes?.length)throw new Error("Material world requires a container and a network.");let l=new Map(e.nodes.map(y=>[y.id,y])),u=new Map(e.groups.map(y=>[y.id,y])),f=new Map((Array.isArray(s)?s:s?.materials||[]).map(y=>[y.id,y])),d=e.worldLayout?.positions?e.worldLayout:Vv(e),h=_v(e,d),m=new Map(e.nodes.map(y=>[y.id,new Set]));for(let y of e.edges){if(!l.has(y.source)||!l.has(y.target))throw new Error(`Unknown material-world edge endpoint: ${y.id}`);m.get(y.source).add(y.target),m.get(y.target).add(y.source)}let v=!1,g=!1,p=!1,_=null,A=!1,M=null,T=null,E=new Set,x=0,C=null,B=0,D=!0,P=!1,H=0,W=null,b=0,U=!1,I=Math.max(1,n.clientWidth),N=Math.max(1,n.clientHeight),Y=1,G=0,X=0,ie=[],we=new Set,Ie=[],Z=new Set,pe=[],Me=new Map,Te=new Map,he=new Map,Oe=new Map,gt=new Map,Be=new ms,nt=new k,ct=new st,Ke=new Pn,Tt=new k,Mt=new vs,zt=new Ye,pt=[],Mn=new Je(Gv),it;try{it=new zu({antialias:!0,alpha:!1,powerPreference:"high-performance"}),it.setClearColor(Gv,1),it.outputColorSpace=jt,it.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),it.setSize(I,N,!1)}catch(y){throw it?.dispose(),y}let lt=it.domElement;lt.className="material-world-canvas";let tn="Robotics material world. Drag to move, scroll or pinch to zoom.";lt.setAttribute("aria-label",tn),lt.setAttribute("role","img"),lt.tabIndex=0,Object.assign(lt.style,{display:"block",width:"100%",height:"100%",touchAction:"none",outlineOffset:"-3px"});let Rt=document.createElement("div");Rt.className="material-world-labels",Object.assign(Rt.style,{position:"absolute",inset:"0",overflow:"hidden",pointerEvents:"none"}),n.append(lt,Rt);let z=n.style.position;getComputedStyle(n).position==="static"&&(n.style.position="relative");let Et=new ts,je=new Yo(-1,1,1,-1,.5,7e3),We=bv(n,je,{invalidate:ue,reducedMotion:a,bounds:{...d.bounds,minX:Math.min(...Object.values(h).map(y=>y.x))-75,maxX:Math.max(...Object.values(h).map(y=>y.x))+75},onNavigate(){U=!0,wr()}}),be=["Materials","Producers","Sites"].map(y=>{let L=document.createElement("span");return L.className="world-tier",L.textContent=y,L.hidden=!0,Rt.append(L),L}),xt=y=>y.familyIds?.length===1&&u.get(y.familyIds[0])?.color||qv,Ne=e.nodes.filter(y=>y.type==="material").map(y=>y.id),ze=e.nodes.filter(y=>y.type==="company"||y.type==="location"),R=new ki(1,1,1),w=new zr({color:to,depthTest:!0}),q=new as(R,w,ze.length);q.instanceMatrix.setUsage(hh),q.frustumCulled=!1,Et.add(q),Z.add(R),Z.add(w);let fe=new ki(12,12,3),se=new fs(fe);fe.dispose();let xe=new $o({color:to,transparent:!0,opacity:.9,depthTest:!1}),me=new ss(se,xe);me.visible=!1,me.renderOrder=5,Et.add(me),Z.add(se),Z.add(xe);let re=new Map(e.edges.map(y=>[y.id,{folded:at(y,d.positions,1),color:new Je(xt(y))}]));function oe(y,L){let V=new ca,te=new ua({color:to,linewidth:L,vertexColors:!0,transparent:!0,opacity:y,depthWrite:!1,depthTest:!0,worldUnits:!1});te.resolution.set(I,N);let $=new pf(V,te);$.frustumCulled=!1,$.visible=!1,Et.add($),Z.add(V),Z.add(te);let ee=new Float32Array(e.edges.length*vf*6),ae=new Float32Array(ee.length);return V.setPositions(ee),V.setColors(ae),{geometry:V,material:te,mesh:$,positions:ee,colors:ae}}let ve=oe(.45,.85),F=oe(.95,1.45),ne=oe(0,2.1);ne.mesh.renderOrder=4;function J(y,L,V,te){y.addEventListener(L,V,te),pe.push(()=>y.removeEventListener(L,V,te))}function ye(){v||!B&&!document.hidden&&!p&&(B=requestAnimationFrame(Af))}function ue(){v||(D=!0,ye())}function ge(){let y=C?.positions||d.positions,L=C?.scale??1;if(C)for(let V of e.edges)re.get(V.id).split=at(V,y,L);for(let V of e.nodes){let te=he.get(V.id)||new k;te.copy(y[V.id]),he.set(V.id,te);let $=Te.get(V.id);$&&($.group.position.copy(te),$.group.scale.setScalar(L))}ze.forEach((V,te)=>{let $=he.get(V.id);Ke.setFromAxisAngle(new k(0,0,1),V.type==="location"?Math.PI/4:0);let ee=V.type==="location"?4.4:5.8,ae=C?C.markerSize*(V.type==="location"?.87:1):ee;Tt.set(ae,ae,V.type==="location"?1.4:3),ct.compose($,Ke,Tt),q.setMatrixAt(te,ct)}),q.instanceMatrix.needsUpdate=!0,ni(),ma()}function Le(y){let L=document.createElement("button");L.type="button",L.textContent=y.label,L.className=`material-world-label material-world-label--${y.type}`,L.dataset.nodeId=y.id,L.setAttribute("aria-label",`${y.type==="family"?"Explore":"Inspect"} ${y.label}`),Object.assign(L.style,{position:"absolute",left:"0",top:"0",display:"none",pointerEvents:"auto",border:"0",borderRadius:"0",background:"transparent",padding:"5px 7px",margin:"0",color:y.type==="family"?xt(y):Wv,fontFamily:'"General Sans", sans-serif',fontSize:y.type==="company"||y.type==="location"?"13px":"16px",fontWeight:y.type==="family"?"500":"400",lineHeight:"1.25",whiteSpace:"nowrap",textShadow:"0 1px 6px #080a0b, 0 0 4px #080a0b",cursor:"pointer",maxWidth:"240px",overflow:"hidden",textOverflow:"ellipsis",outlineOffset:"1px"}),J(L,"click",V=>{V.stopPropagation(),i(y.id)}),J(L,"pointerenter",V=>{V.pointerType!=="touch"&&!V.buttons&&Xi(y.id)}),J(L,"pointerleave",()=>{!_&&!P&&Xi(null)}),J(L,"focus",()=>{L.matches(":focus-visible")&&Xi(y.id)}),J(L,"blur",()=>{_||Xi(null)}),Rt.append(L),Me.set(y.id,{el:L,node:y,width:Math.min(240,Math.max(45,y.label.length*(y.type==="material"?8:6.7)+14)),height:26})}e.nodes.forEach(Le);let Xe=new Vr(1,1);Z.add(Xe);for(let y of Ne){let L=f.get(y),V=new Ni;V.name=`specimen:${y}`,Et.add(V);let te=L?.images||[],$=[];te.forEach((ee,ae)=>{let Ce=new zr({color:to,transparent:!0,alphaTest:.015,side:Fn,depthWrite:!0,toneMapped:!1});Ce.forceSinglePass=!0;let _e=new Qt(Xe,Ce),le=d.positions[y],Ee=(ee.width||1)/(ee.height||1),Ve=te.length>1?.76:1,De=le.width*Ve*Math.min(Ee,1.38),Fe=le.height*Ve/Math.max(Ee,.72);_e.scale.set(De,Fe,1),_e.position.x=te.length>1?ae===0?-39:40:0,_e.position.y=te.length>1?ae===0?15:-14:0,_e.position.z=ae*.4,_e.visible=!1,_e.userData={nodeId:y,source:ee,baseWidth:De,baseHeight:Fe},V.add(_e),pt.push(_e),Z.add(Ce),$.push({source:ee,mesh:_e,fullLoaded:!1})}),Te.set(y,{group:V,images:$,asset:L})}function de(y){if(!y)return Promise.reject(new Error("Missing specimen image URL"));if(!gt.has(y)){let L=Be.loadAsync(y).then(V=>{if(v)throw V.dispose(),new Error("Material world disposed");return V.colorSpace=jt,V.anisotropy=Math.min(8,it.capabilities.getMaxAnisotropy()),V.generateMipmaps=!0,V.minFilter=Kn,Z.add(V),V});gt.set(y,L)}return gt.get(y)}function Pe(y,L=!1){return L?y.cutoutUrl||y.url:y.cutoutThumbnailUrl||y.cutoutUrl||y.thumbnailUrl||y.url}async function qe(y,L,V=!1){try{let te=await de(Pe(L.source,V));if(v)return;if(L.mesh.material.map=te,L.mesh.material.needsUpdate=!0,L.mesh.visible=!0,!L.mesh.userData.alphaMask)try{let $=typeof OffscreenCanvas=="function"?new OffscreenCanvas(64,64):document.createElement("canvas");$.width=$.height=64;let ee=$.getContext("2d",{willReadFrequently:!0});ee.drawImage(te.image,0,0,64,64);let ae=ee.getImageData(0,0,64,64).data,Ce=new Uint8Array(4096),_e=63,le=63,Ee=0,Ve=0;for(let De=0;De<64;De++)for(let Fe=0;Fe<64;Fe++){let ut=ae[(De*64+Fe)*4+3];Ce[De*64+Fe]=ut,ut>32&&(_e=Math.min(_e,Fe),le=Math.min(le,De),Ee=Math.max(Ee,Fe),Ve=Math.max(Ve,De))}L.mesh.userData.alphaMask=Ce,L.mesh.userData.alphaBounds={minX:_e/64,minY:le/64,maxX:(Ee+1)/64,maxY:(Ve+1)/64}}catch{}L.fullLoaded||(L.fullLoaded=V||Pe(L.source)===Pe(L.source,!0)),we.add(y),ue()}catch(te){v||Ie.push({id:y,url:Pe(L.source,V),message:String(te.message||te)})}}function Ae(y){let L=Te.get(y);L&&L.images.forEach(V=>{!V.fullLoaded&&!V.fullRequested&&(V.fullRequested=!0,qe(y,V,!0))})}function at(y,L,V){let te=new k().copy(L[y.source]),$=new k().copy(L[y.target]),ee=l.get(y.source),ae=l.get(y.target),Ce=$.clone().sub(te),_e=Math.hypot(Ce.x,Ce.y)||1,le=Ce.x/_e,Ee=Ce.y/_e;ee.type==="material"&&(te.x+=le*52*V,te.y+=Ee*52*V),ae.type==="material"&&($.x-=le*54*V,$.y-=Ee*54*V);let Ve=(xf(y.id||`${y.source}:${y.target}`)%9-4)*4.2*V,De=$.clone().sub(te),Fe=te.clone().addScaledVector(De,.34),ut=te.clone().addScaledVector(De,.7);return Fe.x-=Ee*Ve,Fe.y+=le*Ve,ut.x+=Ee*Ve,ut.y-=le*Ve,y.type==="company-location"&&(Fe.z=te.z,ut.z=$.z),new ds(te,Fe,ut,$).getPoints(vf)}function bt(y,L,V=null){let{positions:te,colors:$,geometry:ee}=y,ae=0;for(let Ce of L){let{folded:_e,split:le,color:Ee}=re.get(Ce.id),Ve=C?le:_e,De=V===null?Ee:Ee.clone().lerp(new Je(to),.68);for(let Fe=0;Fe<vf;Fe++)V!==null&&Math.abs(Fe/vf-V)>.07||(Ve[Fe].toArray(te,ae),Ve[Fe+1].toArray(te,ae+3),De.toArray($,ae),De.toArray($,ae+3),ae+=6)}y.mesh.visible=ae>0,ee.instanceCount=ae/6,ae&&(ee.attributes.instanceStart.needsUpdate=!0,ee.attributes.instanceColorStart.needsUpdate=!0)}function ni(){bt(ve,e.edges),bt(F,pa())}function pa(){return E.size?e.edges.filter(y=>E.has(y.source)&&E.has(y.target)):[]}function io(y,L=!1){if(!l.has(y))return new Set;let V=new Set([y,...m.get(y)]);if(L&&l.get(y).type==="material"){for(let te of m.get(y))if(l.get(te)?.type==="company")for(let $ of m.get(te))l.get($)?.type==="location"&&V.add($)}if(L&&l.get(y).type==="location")for(let te of m.get(y))for(let $ of m.get(te))l.get($)?.type==="material"&&V.add($);return V}function ma(){ze.forEach((V,te)=>{let $=V.id===_||V.id===T,ee=new Je($?to:xt(V)),ae=E.size&&!E.has(V.id);ee.lerp(Mn,ae?.84:V.type==="location"?.3:.08),q.setColorAt(te,ee)}),q.instanceColor&&(q.instanceColor.needsUpdate=!0);let y=_||T,L=l.get(y);me.visible=!!(L&&["company","location"].includes(L.type)),me.visible&&me.position.copy(he.get(y))}function yr(){if(!v){E=_?io(_,!0):M?new Set(e.nodes.filter(y=>y.familyIds?.includes(M)).map(y=>y.id)):new Set;for(let[y,L]of Te){let V=E.size&&!E.has(y)?.3:1;L.images.forEach(te=>{te.mesh.material.opacity=V})}ve.material.opacity=E.size?.13:.45,bt(F,pa()),ma(),ue()}}function $i(y,L=new k){return L.copy(y).project(je),{x:(L.x+1)*I/2,y:(1-L.y)*N/2,visible:L.z>-1&&L.z<1}}function ii(y){if(v||!he.has(y))return null;let L=$i(he.get(y),nt);return{x:L.x,y:L.y}}function ro(){let y=Y/je.zoom;if(Oe.clear(),C){for(let[$,ee]of Me){let ae=$i(he.get($),nt);Oe.set($,ae),ee.node.type==="family"&&(ee.el.style.transform=`translate3d(${ae.x}px, ${ae.y}px, 0) translate(-50%, -50%)`)}return}let L=[],V=[];for(let $ of pt){if(!$.visible)continue;let ee=$.userData.alphaBounds||{minX:0,minY:0,maxX:1,maxY:1},ae=[[ee.minX,ee.minY],[ee.maxX,ee.minY],[ee.minX,ee.maxY],[ee.maxX,ee.maxY]].map(([le,Ee])=>$i(new k(le-.5,.5-Ee,0).applyMatrix4($.matrixWorld)));if(!ae.some(le=>le.visible))continue;let Ce=Math.min(...ae.map(le=>le.x)),_e=Math.min(...ae.map(le=>le.y));V.push({x:Ce,y:_e,width:Math.max(...ae.map(le=>le.x))-Ce,height:Math.max(...ae.map(le=>le.y))-_e})}for(let[$,ee]of Me){let{node:ae,el:Ce}=ee,_e=$i(he.get($),nt);Oe.set($,_e);let le=$===_,Ee=E.has($),Ve=E.size&&!Ee&&ae.type!=="family",De=_e.visible&&!Ve;if(ae.type==="material"&&De&&(De=le||y<.8||!!(M&&Ee)||!!(_&&Ee)),(ae.type==="company"||ae.type==="location")&&De&&(De=le||y<.43),ae.type==="family"&&E.size&&De&&(De=ae.id===M||[...E].some(Xt=>l.get(Xt)?.familyIds?.includes(ae.id))),!De||_e.x<-90||_e.x>I+90||_e.y<-30||_e.y>N+30){Ce.style.display="none";continue}let Fe=_e.x,ut=_e.y;if(ae.type==="material"){let Xt=he.get($).clone().add(new k(0,-(d.positions[$].height||176)*Te.get($).group.scale.y/2-7,0));ut=$i(Xt).y}else ae.type!=="family"&&(Fe+=10,ut-=11);let Re=ae.type==="material"||ae.type==="family",Ct=Fe-(Re?ee.width/2:0);if(ae.type==="company"||ae.type==="location"){let Xt=V.find(_t=>Ct<_t.x+_t.width+5&&Ct+ee.width+5>_t.x&&ut<_t.y+_t.height+3&&ut+ee.height+3>_t.y);if(Xt){if(!le){Ce.style.display="none";continue}Ct=Xt.x+Xt.width+9,Ct+ee.width>I-16&&(Ct=Xt.x-ee.width-9)}}let rt=le?100:ae.type==="family"?70:ae.type==="material"?60:Ee?45:10;L.push({...ee,id:$,x:Ct,y:ut,priority:rt,focused:le})}L.sort(($,ee)=>ee.priority-$.priority||$.id.localeCompare(ee.id));let te=[];for(let $ of L){let{el:ee,x:ae,y:Ce}=$,_e={x:ae,y:Ce,width:$.width,height:$.height};if(te.some(Ee=>ae<Ee.x+Ee.width+9&&ae+_e.width+9>Ee.x&&Ce<Ee.y+Ee.height+4&&Ce+_e.height+4>Ee.y)&&!$.focused){ee.style.display="none";continue}te.push(_e),ee.style.display="block",ee.style.transform=`translate3d(${Math.round(ae)}px,${Math.round(Ce)}px,0)`,ee.style.color=$.focused?to:$.node.type==="family"?xt($.node):Wv,ee.style.fontSize=$.focused?"18px":$.node.type==="company"||$.node.type==="location"?"13px":"16px",ee.style.zIndex=String($.priority)}}function oo(){let y=I<680,L=I<=900?126:82,V=Math.max(180,N-L-58),te=y?Math.min(I/430,V/885):Math.min((I-120)/2180,V/1270),$=y?d.positions.copper.x:(d.bounds.minX+d.bounds.maxX)/2,ee=y?uf(d.positions.copper):0;return{x:$,y:ee-(L-58)/(2*te),zoom:te}}function tl(y){let L=oo();if(!y)return L;let V=d.positions;if(u.has(y)){let _e=u.get(y).materialIds.map(Fe=>V[Fe]),le=new ys;for(let Fe of _e)le.expandByPoint(new Ye(Fe.x,uf(Fe)));let Ee=le.getSize(new Ye),Ve=le.getCenter(new Ye),De=Math.max(L.zoom,Math.min((I-64)/(Ee.x+285),(N-155)/(Ee.y+470)));return{x:Ve.x,y:Ve.y+30,zoom:De}}let te=V[y],$=I<=768,ee=Math.max(L.zoom,Math.min(($?I:I-475)/360,(N-152)/440,2.4)),ae=te.x+($?0:230)/ee,Ce=uf(te);return{x:ae,y:Ce,zoom:ee}}function Un(y){C||(U=!1,Y=oo().zoom,We.moveTo(tl(A&&_||M),y?340:0))}function ao(){let y=n.getBoundingClientRect().top,L=n.parentElement.querySelector(".world-intro").getBoundingClientRect().bottom-y+14,V=n.parentElement.querySelector(".network-dock").getBoundingClientRect().top-y-18;C=Sv(e,h,{width:I,height:N,top:L,bottom:V}),be.forEach((ee,ae)=>{ee.hidden=!1,ee.style.transform=`translateY(${Math.round(C.tierY[ae]-12)}px)`});let te=C.compact||I<960,$={"motor-drive":"Motor","body-frame":"Body",electronics:"Electronics","energy-storage":"Energy"};for(let[ee,{node:ae,el:Ce}]of Me){let _e=ae.type==="family";Ce.style.display=_e?"block":"none",_e&&(Ce.textContent=te&&$[ee]||ae.label,Ce.style.color=xt(ae),Ce.style.fontSize=te?"12px":"16px")}ge()}function nl(y){if(!!C!==y){if(wr(),X=0,ne.mesh.visible=!1,x=Number(y),We.setFixed(y),lt.style.cursor=y?"default":"grab",lt.setAttribute("aria-label",y?"Materials, producers and sites in fixed rows. Select a record to inspect it.":tn),y)ao();else{C=null,be.forEach(L=>{L.hidden=!0});for(let[L]of u)Me.get(L).el.textContent=l.get(L).label;ge(),U||Un(!1)}ue()}}function wi(y){if(v||_)return;let L=l.has(y)&&l.get(y).type!=="family"?y:null;T!==L&&(T=L,ma(),ue())}function Xi(y){if(v||P||_||p||We.moving||performance.now()<H)return;let L=T;wi(y);let V=T;if(L===V)return;let te=V&&ii(V);t(te?{id:V,...te}:null),lt.style.cursor=V?"pointer":C?"default":P?"grabbing":"grab"}function wr(){H=performance.now()+120,b&&cancelAnimationFrame(b),b=0,T&&(wi(null),t(null)),lt.style.cursor=C?"default":P?"grabbing":"grab"}function ga(y,L,V=!1){let te=lt.getBoundingClientRect(),$=y-te.left,ee=L-te.top;zt.set($/I*2-1,1-ee/N*2),Mt.setFromCamera(zt,je);let Ce=Mt.intersectObjects(pt.filter(le=>le.visible),!1).find(le=>{let Ee=le.object.userData.alphaMask;if(!Ee||!le.uv)return!0;let Ve=$v(Math.floor(le.uv.x*64),0,63),De=$v(Math.floor((1-le.uv.y)*64),0,63);return Ee[De*64+Ve]>32});if(Ce)return Ce.object.userData.nodeId;let _e=null;for(let le of e.nodes){if(le.type==="family"||!C&&le.type==="material")continue;let Ee=Oe.get(le.id);if(!Ee?.visible)continue;let Ve=Math.hypot(Ee.x-$,Ee.y-ee),De=le.type==="material"?Math.max(V?18:10,C.scale*75):Math.max(V?20:10,je.zoom*3);Ve<De&&(!_e||Ve/De<_e.score)&&(_e={id:le.id,score:Ve/De})}return _e?.id||null}J(n,"pointerdown",y=>{y.button===0&&(P=!0,wr())});function xa(){P=!1,lt.style.cursor=C?"default":"grab"}J(window,"pointerup",xa),J(window,"pointercancel",xa),J(window,"blur",xa),J(lt,"click",y=>{if(p||y.defaultPrevented)return;let L=ga(y.clientX,y.clientY,y.pointerType==="touch");L?i(L):r()}),J(lt,"pointermove",y=>{y.pointerType==="touch"||P||_||y.buttons||(W={x:y.clientX,y:y.clientY},b||(b=requestAnimationFrame(()=>{b=0,W&&!P&&Xi(ga(W.x,W.y))})))}),J(lt,"pointerleave",()=>{!P&&!_&&Xi(null),W=null}),J(n,"keydown",y=>{if(!(C||y.ctrlKey||y.metaKey||y.altKey)){if(y.key==="+"||y.key==="=")We.zoomBy(1.25);else if(y.key==="-")We.zoomBy(.8);else if(y.key==="ArrowLeft")We.panBy(-80,0);else if(y.key==="ArrowRight")We.panBy(80,0);else if(y.key==="ArrowUp")We.panBy(0,-80);else if(y.key==="ArrowDown")We.panBy(0,80);else return;y.preventDefault()}});function Cf(y){C||a||(ie=e.edges.filter(L=>L.source===y||L.target===y).slice(0,12),X=performance.now(),ue())}function Af(y){if(v||document.hidden||p){B=0;return}let L=We.moving,V=We.update(y),te=!1;if(X){let $=(y-X)/1150;$<1?(te=!0,ne.material.opacity=Math.sin($*Math.PI)*.9,bt(ne,ie,$)):(X=0,ne.mesh.visible=!1,D=!0)}(D||L||te)&&(D=!1,je.updateMatrixWorld(),Et.updateMatrixWorld(),it.render(Et,je),ro(),G++,o()),B=0,(D||V||te)&&ye()}function il(){if(v)return;let y=Math.max(1,n.clientWidth),L=Math.max(1,n.clientHeight);y===I&&L===N||(I=y,N=L,it.setSize(I,N,!1),We.resize(I,N),Y=oo().zoom,[ve,F,ne].forEach(V=>V.material.resolution.set(I,N)),C&&!p?ao():U||Un(!1),ue())}let S=new ResizeObserver(il);S.observe(n),J(document,"visibilitychange",()=>{document.hidden?(B&&cancelAnimationFrame(B),B=0):ue()}),ge(),Un(!1),We.update(performance.now()),yr(),lt.style.cursor="grab";let O=[];for(let[y,L]of Te)L.images.forEach(V=>O.push(qe(y,V)));if(await Promise.allSettled(O),v)throw new Error("Material world initialization was cancelled.");We.update(performance.now()),je.updateMatrixWorld(),Et.updateMatrixWorld(),it.render(Et,je),ro(),G++,g=!0,ue();function j(){return{type:"material-world",...We.visibleView,ratio:C?1:Y/je.zoom,layerSeparation:x,userNavigated:!C&&U}}return{setHover:wi,setFocus(y,{animate:L=!0,reveal:V=!0}={}){if(!v){if(_=l.has(y)?y:null,A=!!(_&&V&&!C),T=null,_&&!C){if(V&&Un(L),V||je.zoom>1)for(let te of io(_))l.get(te)?.type==="material"&&Ae(te);Cf(_)}yr()}},setFamily(y,{animate:L=!0}={}){v||(M=u.has(y)?y:null,_=T=null,Un(L),yr())},reset({animate:y=!0}={}){v||(_=M=T=null,U=!1,X=0,ne.mesh.visible=!1,yr(),Un(y))},setLayerSeparation(y){v||!Number.isFinite(Number(y))||nl(Number(y)>0)},setGeography(y){p=!!y,p&&wr(),lt.style.visibility=p?"hidden":"",Rt.style.visibility=p?"hidden":"",p?(B&&cancelAnimationFrame(B),B=0):(C&&ao(),ue())},zoomIn(){v||We.zoomBy(1.25)},zoomOut(){v||We.zoomBy(.8)},getNodePoint:ii,getCameraState:j,restoreCamera(y){v||y?.type!=="material-world"||(X=0,ie=[],ne.mesh.visible=!1,y.layerSeparation||(U=y.userNavigated,We.moveTo(y)))},getState(){return{ready:g,destroyed:v,mode:p?"geography":"material-world",nodeCount:l.size,edgeCount:e.edges.length,focusId:_,familyId:M,hoverId:T,activeIds:[...E],layerSeparation:x,targetSeparation:x,loadedMaterials:we.size,totalMaterials:Ne.length,camera:j(),positions:d.positions,rendering:!!B,frameCount:G,assetErrors:[...Ie],drawCalls:it.info.render.calls,triangles:it.info.render.triangles,detailedLabels:!C&&Y/je.zoom<.43,atlasAvailable:!!c}},destroy(){if(!v){v=!0,B&&cancelAnimationFrame(B),b&&cancelAnimationFrame(b),B=b=0,pe.forEach(y=>y()),S.disconnect(),We.destroy();for(let y of Z)y.dispose();gt.clear(),it.dispose(),lt.remove(),Rt.remove(),n.style.position=z}}}}var D4=new Intl.DisplayNames(["en"],{type:"region"}),Yv=n=>{try{return D4.of(n)||n}catch{return n||""}};function Sn(n=""){return String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}var Zv={"co-02d352f4fcc72cea":{file:"co-02d352f4fcc72cea.png",label:"Yunnan Tin Company",source:"https://www.ytc.cn/images/logo2.png"},"co-0482095682280660":{file:"co-0482095682280660.svg",label:"Codelco",source:"https://www.codelco.com/prontus_codelco/site/artic/20220408/imag/foto_0000000120220408100923/logo.svg"},"co-07a263d67743e48e":{file:"co-07a263d67743e48e.png",label:"Comilog (Moanda)",source:"https://comilog.eramet.com/wp-content/uploads/sites/4/2024/10/Eramet-Comilog-60.png"},"co-0927db7ef2921e35":{file:"co-0927db7ef2921e35.png",label:"Lynas Rare Earths",source:"https://companiesmarketcap.com/img/company-logos/256/LYC.AX.png"},"co-10a1b5246ace676b":{file:"co-10a1b5246ace676b.svg",label:"Neo Performance Materials",source:"https://s3-symbol-logo.tradingview.com/neo-performance-materials--big.svg"},"co-14493bd594630963":{file:"co-14493bd594630963.png",label:"Rio Tinto",source:"https://companiesmarketcap.com/img/company-logos/64/RIO.png"},"co-146a3f0b9d7b3310":{file:"co-146a3f0b9d7b3310.png",label:"Teijin",source:"https://www.teijin.com/common-files/img/symbol/apple-touch-icon.png"},"co-16d8d6d24af68005":{file:"co-16d8d6d24af68005.png",label:"Energy Fuels",source:"https://companiesmarketcap.com/img/company-logos/64/UUUU.png"},"co-17b7e72d51f2291a":{file:"co-17b7e72d51f2291a.png",label:"Vale",source:"https://companiesmarketcap.com/img/company-logos/64/VALE.png"},"co-1839650d72706cf5":{file:"co-1839650d72706cf5.png",label:"Korea Zinc",source:"https://www.koreazinc.co.kr/wp-content/themes/koreazinc/assets/images/main-logo_color.png"},"co-24ba2effa22859ce":{file:"co-24ba2effa22859ce.png",label:"Tsingshan Holding Group",source:"https://www.tssgroup.com.cn/style/images/favicon.png"},"co-28fef91b0bb0d190":{file:"co-28fef91b0bb0d190.png",label:"BHP Group",source:"https://companiesmarketcap.com/img/company-logos/256/BHP.png"},"co-299721b5c979d04f":{file:"co-299721b5c979d04f.ico",label:"State Power Investment Corporation (SPIC)",source:"https://www.spic.com.cn/favicon.ico"},"co-2d1b06d90b336a9a":{file:"co-2d1b06d90b336a9a.png",label:"Mineral Resources (MinRes)",source:"https://www.mineralresources.com.au/apple-icon.png?apple-icon.3gy-_03zw_jqq.png"},"co-3443f2de0b270c04":{file:"co-3443f2de0b270c04.png",label:"Zijin Mining Group",source:"https://www.zijinmining.com/upload/images/2022/06/02/ac25e2a8581a41008a0930d734236922.png"},"co-36fd0d54d73cb1ff":{file:"co-36fd0d54d73cb1ff.png",label:"Newmont",source:"https://companiesmarketcap.com/img/company-logos/64/NEM.png"},"co-3d89389f0c6b9f3e":{file:"co-3d89389f0c6b9f3e.svg",label:"Glencore",source:"https://www.glencore.com/.resources/gc/webresources/img/Glencore_logo.svg"},"co-3dd759fb11bdda05":{file:"co-3dd759fb11bdda05.png",label:"China Northern Rare Earth (Group) High-Tech",source:"https://companiesmarketcap.com/img/company-logos/64/600111.SS.png"},"co-42f4362bc90104db":{file:"co-42f4362bc90104db.png",label:"Hecla Mining",source:"https://www.hecla.com/wp-content/themes/hecla/assets/img/png/Hecla-Mining-alternate-logo.png"},"co-436bcffefb8ebe99":{file:"co-436bcffefb8ebe99.png",label:"PLS Group",source:"https://www.pls.com/xapple-touch-icon.png.pagespeed.ic.tB4iUE6RCi.png"},"co-4b309f1f4bd0ceaa":{file:"co-4b309f1f4bd0ceaa.png",label:"Ganfeng Lithium Group",source:"https://companiesmarketcap.com/img/company-logos/64/002460.SZ.png"},"co-4c68a5db23697026":{file:"co-4c68a5db23697026.svg",label:"AMG Brasil",source:"https://amg-br.com/img/AMG-logo-blue.svg"},"co-4ecf15d766960e6e":{file:"co-4ecf15d766960e6e.jpg",label:"Northam Platinum",source:"https://northam.co.za/templates/northam19/images/logo-northam-platinum-holdings.jpg"},"co-5918046f23ec098d":{file:"co-5918046f23ec098d.ico",label:"Chihong Germanium / Chihong Zinc and Germanium",source:"https://chxz.chinalco.com.cn/favicon.ico"},"co-5c9125b435d3799f":{file:"co-5c9125b435d3799f.png",label:"CMOC Group",source:"https://companiesmarketcap.com/img/company-logos/256/3993.HK.png"},"co-5e145fe851d5de4d":{file:"co-5e145fe851d5de4d.png",label:"African Rainbow Minerals (ARM)",source:"https://www.arm.co.za/images/logos/arm-logo.png"},"co-60ee519864e8738d":{file:"co-60ee519864e8738d.png",label:"Coeur Mining",source:"https://companiesmarketcap.com/img/company-logos/64/CDE.png"},"co-61831bcdee2ddd8a":{file:"co-61831bcdee2ddd8a.png",label:"Eurasian Resources Group (ERG)",source:"https://www.eurasianresources.lu/img/logo.png"},"co-626487ffc9680e98":{file:"co-626487ffc9680e98.png",label:"San Cristobal Mining",source:"https://sancristobalmining.com/wp-content/uploads/2025/04/cropped-SCM-Logo-03-2048x946-2-192x192.png"},"co-63329a91e8b39f8a":{file:"co-63329a91e8b39f8a.ico",label:"CTT / Managem",source:"https://www.managemgroup.com/sites/default/files/favicon_0.ico"},"co-665abd7ece9eced6":{file:"co-665abd7ece9eced6.png",label:"China Minmetals",source:"https://upload.wikimedia.org/wikipedia/en/thumb/a/a3/China_Minmetals_logo.png/250px-China_Minmetals_logo.png"},"co-68250e371b5901db":{file:"co-68250e371b5901db.png",label:"Freeport-McMoRan",source:"https://companiesmarketcap.com/img/company-logos/64/FCX.png"},"co-68a2b0fda5621a5d":{file:"co-68a2b0fda5621a5d.png",label:"Hindustan Zinc (Vedanta group)",source:"https://companiesmarketcap.com/img/company-logos/64/HINDZINC.NS.png"},"co-6d485672e250730b":{file:"co-6d485672e250730b.png",label:"China Rare Earth Group",source:"https://www.regcc.cn/zgxtjt/xhtml/images/logo1.png"},"co-6f1d62f61e5b972f":{file:"co-6f1d62f61e5b972f.webp",label:"Compa\xF1\xEDa Minera Lincuna",source:"https://www.lincuna.com.pe/wp-content/uploads/2024/06/Logo-Lincuna-3.webp"},"co-7474149952817cf3":{file:"co-7474149952817cf3.png",label:"Anglo American",source:"https://companiesmarketcap.com/img/company-logos/64/AAL.L.png"},"co-7cf631049bd2adec":{file:"1x.png",source:"https://www.1x.tech/favicon/favicon-32x32.png",label:"1X \xB7 NEO motor"},"co-7e32b39bcd8318d1":{file:"co-7e32b39bcd8318d1.svg",label:"Jinchuan Group",source:"https://s3-symbol-logo.tradingview.com/jinchuan-intl-res-co-ltd--big.svg"},"co-808062e8d4cc77db":{file:"co-808062e8d4cc77db.png",label:"Industrias Pe\xF1oles",source:"https://www.penoles.com.mx/assets/images/logos/penoles-logotipo.png"},"co-898c3baa0ac80a07":{file:"co-898c3baa0ac80a07.svg",label:"Mining Mineral Resources (MMR)",source:"https://mmrdrc.com/wp-content/uploads/2022/06/favicon.svg"},"co-8a132202521e0741":{file:"co-8a132202521e0741.png",label:"Mitsubishi Chemical",source:"https://www.m-chemical.co.jp/apple-touch-icon.png"},"co-8c872828154caa47":{file:"co-8c872828154caa47.png",label:"Minera\xE7\xE3o Taboca (CNMC)",source:"https://www.mtaboca.com.br/wp-content/uploads/2026/11/TABOCA-512X512-_Fundo-branco_Prancheta-1-300x300.png"},"co-8e9fc7f0d7da3f20":{file:"co-8e9fc7f0d7da3f20.png",label:"G\xE9camines",source:"https://gecamines.cd/wp-content/uploads/2023/12/cropped-Favicon-192x192.png"},"co-8fb0bdb366350b30":{file:"co-8fb0bdb366350b30.svg",label:"Lygend Resources & Technology",source:"https://s3-symbol-logo.tradingview.com/lygend-resources-and-technology-co--big.svg"},"co-9133782062d5076b":{file:"co-9133782062d5076b.png",label:"Formosa Plastics",source:"https://www.fpcusa.com/content/uploads/2021/04/formosa-logo-stacked.png"},"co-93e8a0dcaa490d3d":{file:"co-93e8a0dcaa490d3d.png",label:"Albemarle",source:"https://companiesmarketcap.com/img/company-logos/64/ALB.png"},"co-a0704d67bb60153d":{file:"co-a0704d67bb60153d.png",label:"Nornickel",source:"https://companiesmarketcap.com/img/company-logos/64/GMKN.ME.png"},"co-a4b8b4a145dcecc5":{file:"co-a4b8b4a145dcecc5.ico",label:"Chalco / Chinalco reporting group",source:"https://ylgf.chinalco.com.cn/favicon.ico"},"co-a759b0e7dff52a9b":{file:"co-a759b0e7dff52a9b.png",label:"Teck Resources",source:"https://companiesmarketcap.com/img/company-logos/256/TECK.png"},"co-a9a73426ca2e24a0":{file:"co-a9a73426ca2e24a0.jpg",label:"Yunnan Lincang Xinyuan Germanium Industry",source:"https://static.cninfo.com.cn/finalpage/2026-04-23/1225152695.PDF#page=1"},"co-aa81ff3d475ba7a2":{file:"co-aa81ff3d475ba7a2.png",label:"Alcoa Corporation",source:"https://www.alcoa.com/apple-touch-icon-180x180.png"},"co-ab1de182841bbe27":{file:"co-ab1de182841bbe27.ico",label:"Zhongfu Shenying Carbon Fiber",source:"https://www.zfsycf.com.cn/favicon.ico"},"co-afe6da850dee942e":{file:"co-afe6da850dee942e.png",label:"Pan American Silver",source:"https://companiesmarketcap.com/img/company-logos/64/PAAS.png"},"co-aff8df34a3c5c6c4":{file:"co-aff8df34a3c5c6c4.ico",label:"Umicore",source:"https://www.umicore.com/favicon.ico"},"co-b22742852162a851":{file:"co-b22742852162a851.svg",label:"Hexcel",source:"https://www.hexcel.com/wp-content/uploads/2025/11/hexcel-favicon.svg"},"co-b3919de8d6dd7a0a":{file:"co-b3919de8d6dd7a0a.png",label:"SQM",source:"https://companiesmarketcap.com/img/company-logos/64/SQM.png"},"co-b79f4fdd27fb83fd":{file:"co-b79f4fdd27fb83fd.png",label:"Southern Copper Corporation",source:"https://companiesmarketcap.com/img/company-logos/64/SCCO.png"},"co-b7f754a65f099047":{file:"co-b7f754a65f099047.png",label:"First Majestic Silver",source:"https://www.firstmajestic.com/favicon/apple-touch-icon.png"},"co-b89f18290f17c432":{file:"co-b89f18290f17c432.png",label:"Emirates Global Aluminium (EGA)",source:"https://www.ega.ae/media/redjjtda/apple-touch-icon.png?rmode=pad&width=180&height=180&v=1dad45d9342da50"},"co-b966682f8d987089":{file:"co-b966682f8d987089.png",label:"Buenaventura",source:"https://buenaventura.com/wp-content/uploads/2026/09/cropped-fav-192x192.png"},"co-bcf0027eaaf0e4c3":{file:"co-bcf0027eaaf0e4c3.png",label:"Volcan Compa\xF1\xEDa Minera",source:"https://www.volcan.com.pe/wp-content/uploads/2025/08/01a_Home_LogoVolcan_Negro.png"},"co-c2fcf3189523d65c":{file:"co-c2fcf3189523d65c.svg",label:"Shenghe Resources Holding",source:"https://s3-symbol-logo.tradingview.com/shenghe-resources-co-ltd--big.svg"},"co-c3006fc4b50e9cf8":{file:"co-c3006fc4b50e9cf8.png",label:"Nexa Resources",source:"https://companiesmarketcap.com/img/company-logos/64/NEXA.png"},"co-c8f50596d839197a":{file:"co-c8f50596d839197a.png",label:"Toray Industries, including Zoltek",source:"https://www.toray.com/apple-touch-icon.png"},"co-cd15530464f8ef20":{file:"co-cd15530464f8ef20.svg",label:"SGL Carbon",source:"https://www.sglcarbon.com/typo3conf/ext/sitepackage/Sites/Main/Resources/Public/Images/logo.svg"},"co-cd2746ea04bc9813":{file:"co-cd2746ea04bc9813.png",label:"Solvay",source:"https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Solvay_Logo_2025.svg/250px-Solvay_Logo_2025.svg.png"},"co-d378e50baeb57d28":{file:"co-d378e50baeb57d28.png",label:"KGHM Polska Mied\u017A",source:"https://companiesmarketcap.com/img/company-logos/256/KGH.WA.png"},"co-d4067a13fd5e0884":{file:"co-d4067a13fd5e0884.png",label:"Contemporary Amperex Technology (CATL)",source:"https://companiesmarketcap.com/img/company-logos/64/300750.SZ.png"},"co-d40a4c5d1c4e03d6":{file:"co-d40a4c5d1c4e03d6.png",label:"IREL (India)",source:"https://irel.co.in/o/IREL-theme/images/favicon.ico"},"co-d93c87ae42569e33":{file:"co-d93c87ae42569e33.svg",label:"CNGR Advanced Material",source:"https://s3-symbol-logo.tradingview.com/cngr-advanced-material-co-ltd-class-h--big.svg"},"co-d97ef623ef99d1ce":{file:"co-d97ef623ef99d1ce.ico",label:"Hyosung",source:"https://www.hyosung.com/resources/kr/images/common/favicon.ico"},"co-dccf69f4b21cab07":{file:"co-dccf69f4b21cab07.png",label:"\xC9tablissements Gallois",source:"https://simmadagascar.mg/wp-content/uploads/2024/11/Gallois-297x300.png"},"co-df5297535958bb7f":{file:"co-df5297535958bb7f.png",label:"Zhejiang Huayou Cobalt",source:"https://companiesmarketcap.com/img/company-logos/64/603799.SS.png"},"co-e04011ba2dc389e7":{file:"co-e04011ba2dc389e7.png",label:"Guangxi Nandan Nanfang Metal",source:"https://www.nanfangmetal.com/uploadfiles/Images/2024/11/20241101111626616.png"},"co-e2c08926681f908a":{label:"Sibanye-Stillwater",file:"co-e2c08926681f908a.png",source:"https://companiesmarketcap.com/img/company-logos/64/SBSW.png"},"co-ee4254493e63ba80":{file:"co-ee4254493e63ba80.png",label:"Polymetal JSC (Mangazeya group)",source:"https://www.polymetal.ru/images/favicon/apple-touch-icon.png"},"co-ef903cc81295c57b":{file:"co-ef903cc81295c57b.png",label:"Impala Platinum (Implats)",source:"https://www.implats.co.za/images/implats-logo-blue.png"},"co-f1003cc7242220be":{file:"co-f1003cc7242220be.svg",label:"Fresnillo plc",source:"https://s3-symbol-logo.tradingview.com/fresnillo--big.svg"},"co-f11a0f2581fa7d31":{file:"co-f11a0f2581fa7d31.png",label:"Vedanta Ltd.",source:"https://www.vedantalimited.com/img/favicon.png"},"co-f29679e82b1e6a2b":{file:"co-f29679e82b1e6a2b.png",label:"United Company RUSAL",source:"https://rusal.ru/local/templates/main/favicon/favicon-32x32.png"},"co-f34983f89bc2770a":{file:"co-f34983f89bc2770a.svg",label:"Valterra Platinum",source:"https://www.valterraplatinum.com/wp-content/themes/valterra/assets/images/icons/valterra-logo-colour.svg"},"co-f443d7f764872d6f":{file:"co-f443d7f764872d6f.ico",label:"East Hope Group",source:"https://www.easthope.cn/favicon.ico"},"company:asml":{file:"asml.ico",source:"https://www.asml.com/favicon.ico",label:"ASML"},"company:ati":{file:"ati.png",source:"https://www.ati-ia.com/Images/ATI_Logo.png",label:"ATI"},"company:atlas-motion":{file:"atlas-motion.png",source:"https://www.atlasmotion.com/meta/apple-touch-icon.png",label:"Atlas Motion"},"company:bosch-sensortec":{file:"bosch-sensortec.png",source:"https://www.bosch-sensortec.com/media/tech/tech_images/apple-touch-icon.png",label:"Bosch Sensortec"},"company:bota-systems":{file:"bota-systems.png",source:"https://botasys.com/wp-content/uploads/2025/11/Bota_LogoSquare_Black_centered-1.png",label:"Bota Systems"},"company:cubemars":{file:"cubemars.ico",source:"https://www.cubemars.com/favicon.ico",label:"CubeMars"},"company:dmg-mori":{file:"dmg-mori.ico",source:"https://en.dmgmori.com/resource/blob/7096/ba6ae5e78382131be27552769e45280b/home-en-favicon.ico",label:"DMG Mori"},"company:faulhaber":{file:"faulhaber.png",source:"https://www.faulhaber.com/Manifest/apple-icon-57x57.png",label:"FAULHABER"},"company:gelsight":{file:"gelsight.png",source:"https://www.gelsight.com/wp-content/uploads/2021/09/cropped-favicon-192x192.png",label:"GelSight"},"company:haas":{file:"haas.ico",source:"https://www.haascnc.com/favicon.ico",label:"Haas"},"company:hailo":{file:"hailo.png",source:"https://hailo.ai/wp-content/uploads/2023/10/cropped-favicon-192x192.png",label:"Hailo"},"company:heidenhain":{file:"heidenhain.png",source:"https://www.heidenhain.com/_assets/9885bdf0acc7f5c670d3a035d9276284/Icons/Favicon/favicon-32x32.png",label:"HEIDENHAIN"},"company:infineon":{file:"infineon.png",source:"https://www.infineon.com/content/dam/favicon-120x120.png",label:"Infineon"},"company:kollmorgen":{file:"kollmorgen.ico",source:"https://www.kollmorgen.com/themes/koll_forest/favicon.ico",label:"Kollmorgen"},"company:leaderdrive":{file:"leaderdrive.ico",source:"https://www.leaderdrive.com/favicon.ico",label:"Leaderdrive"},"company:less-common-metals":{file:"less-common-metals.png",source:"https://lesscommonmetals.com/wp-content/uploads/2023/07/cropped-LCM-Favicon-192x192.png",label:"Less Common Metals"},"company:lg-energy-solution":{file:"lg-energy-solution.ico",source:"https://www.lgensol.com/favicon.ico",label:"LG Energy Solution"},"company:mazak":{file:"mazak.png",source:"https://www.mazak.com/etc.clientlibs/mazak/clientlibs/clientlib-base/resources/icon-192x192.png",label:"Mazak"},"company:nabtesco":{file:"nabtesco.png",source:"https://www.nabtesco.com/cms/wp-content/uploads/cropped-favicon-192x192.png",label:"Nabtesco"},"company:noveon":{file:"noveon.jpg",source:"https://noveon.co/wp-content/uploads/2026/10/cropped-NOVEON-Favicon-192x192.jpg",label:"Noveon"},"company:nsk":{file:"nsk.png",source:"https://www.nsk.com/etc.clientlibs/nsk/clientlibs/clientlib-site/resources/images/apple-touch-icon.png",label:"NSK"},"company:ntn":{file:"ntn.ico",source:"https://www.ntnglobal.com/en/images/favicon.ico",label:"NTN"},"company:nvidia":{file:"nvidia.ico",source:"https://www.nvidia.com/favicon.ico",label:"NVIDIA"},"company:onsemi":{file:"onsemi.png",source:"https://www.onsemi.com/images/logo/onsemi_favicon.png",label:"onsemi"},"company:orbbec":{file:"orbbec.png",source:"https://new-orbbec3d-s3.s3.amazonaws.com/wp-content/uploads/2023/06/30053428/favicon-1.png",label:"Orbbec"},"company:proception":{file:"proception.ico",source:"https://www.proception.ai/favicon.ico?favicon.1fy03bgbetxwe.ico",label:"Proception",dark:!0},"company:qualcomm":{file:"qualcomm.ico",source:"https://www.qualcomm.com/etc.clientlibs/qcomm-martech/clientlibs/clientlib-react/resources/favicon/qualcomm/favicon.ico",label:"Qualcomm"},"company:realsense":{file:"realsense.png",source:"https://www.realsenseai.com/wp-content/uploads/2025/07/rs-favicon-512x512-1-150x150.png",label:"RealSense"},"company:renishaw":{file:"renishaw.ico",source:"https://www.renishaw.com/favicon.ico?favicon.1mdf79y8ucuz1.ico",label:"Renishaw"},"company:robotis":{file:"robotis.ico",source:"https://www.robotis.com/img/common/favicon_211001.ico",label:"ROBOTIS"},"company:samsung":{file:"samsung.png",source:"https://www.samsung.com/etc.clientlibs/samsung/clientlibs/consumer/global/clientlib-common/resources/pwa/icon/pwa_icon_192x192.png",label:"Samsung"},"company:shadow-robot":{file:"shadow-robot.png",source:"https://shadowrobot.com/wp-content/uploads/2022/04/cropped-SR-favicon-192x192.png",label:"Shadow Robot"},"company:shin-etsu":{file:"shin-etsu.ico",source:"https://www.shinetsu.co.jp/wp-content/uploads/2019/04/favicon.ico",label:"Shin-Etsu"},"company:tq":{file:"tq.ico",source:"https://www.tq-group.com/fileadmin/html/img/favicon.ico",label:"TQ"},"company:tsmc":{file:"tsmc.ico",source:"https://www.tsmc.com/themes/custom/bootstrap_sass/images/favicon.ico",label:"TSMC"},"company:xela":{file:"xela.png",source:"https://xelarobotics.com/wp-content/uploads/2025/11/cropped-favicon-192x192.png",label:"XELA"}};var Ys={"neodymium-praseodymium":"These rare earths help make strong permanent magnets for the rotors in joint motors.",copper:"Copper wire forms the coils in joint motors and carries power between the battery and drives.",lithium:"Lithium ions move between the electrodes of rechargeable cells as the robot charges and runs.",cobalt:"Cobalt helps stabilize the cathode in some lithium-ion cells used in robot battery packs.",nickel:"Nickel-rich cathodes let a battery cell store more energy for its weight.",manganese:"Manganese helps stabilize the crystal structure of some rechargeable battery cathodes.","natural-graphite":"Graphite forms the anode in many battery cells. Its layers hold lithium ions during charging.",silver:"Silver conducts current across switch contacts and through printed connections on circuit boards.",arsenic:"Arsenic combines with gallium to make semiconductors for infrared emitters in depth sensors.",gallium:"Gallium compounds help power chips switch current efficiently and infrared emitters illuminate a scene.",germanium:"Germanium lets infrared light pass through lenses used in thermal cameras.",indium:"Indium tin oxide forms transparent conductive coatings for optical sensors and displays.",platinum:"Thin platinum films change resistance with temperature, helping sensors monitor motors and electronics.",ruthenium:"Ruthenium compounds form resistive films in the tiny resistors on control boards.",tantalum:"Tantalum powder goes into compact capacitors that smooth voltage changes on control boards.",aluminum:"Lightweight aluminum is machined into actuator housings and formed into frame rails and panels.","magnesium-metal":"Magnesium alloys keep cast housings and frame parts light so motors have less mass to move.","carbon-fiber":"Carbon fibers reinforce resin to make stiff, lightweight composite panels and moving links.","s1:dysprosium-terbium":"These rare earths help motor magnets retain their strength as the motor heats up.","s1:iron-chromium-molybdenum":"These metals form wear-resistant steels for gears, screws and bearings in robot joints.","s1:uhmwpe-polymers":"Strong polyethylene fibers form lightweight tendons that pull robotic fingers closed.","s1:phosphorus-fluorine":"Phosphorus goes into iron phosphate cathodes. Fluorine compounds help carry ions in battery electrolytes.","s1:silicon":"Silicon wafers carry the circuits that process images and control motion.","s1:silicone-elastomers":"These flexible rubbers deform under pressure so fingertip sensors can detect contact.","s1:engineering-polymers":"These plastics are molded into lightweight covers that protect electronics and joints."},Zs={"s2:metallization-alloying":"Refined rare earths are converted to metals and mixed with iron and boron to make magnet alloy.","s3:ndfeb-magnets":"These permanent magnets create the magnetic field that motor coils push against to turn a joint.","s4:brushless-motors":"Electronic switches send current through coils in sequence to spin a magnetic rotor.","s5:rotary-actuators":"A motor, drive and position sensor work together to turn a joint to a commanded angle.","s2:copper-refining-drawing":"Copper is purified and drawn through progressively smaller dies to make fine wire for motor coils.","s3:magnet-wire":"A thin enamel coating insulates each turn of copper wire so a motor can pack many turns into a coil.","s2:heavy-rare-earth-refining":"Separating dysprosium and terbium provides additives that keep motor magnets strong at high temperatures.","s2:steelmaking-heat-treatment":"Alloying and heat treatment harden steel so gears and bearings can withstand repeated joint loads.","s3:precision-gear-blanks":"These steel pieces are machined into gears that reduce motor speed and increase torque.","s4:precision-reducers":"These gearboxes turn fast motor rotation into slower, stronger movement at the joint.","s3:bearing-races-rollers":"Hardened rolling elements run along precision tracks to support the load on a moving joint.","s4:precision-bearings":"Bearings support rotating shafts and keep joints aligned as they move under load.","s5:wrist-assemblies":"Compact bearings, motors and gears let the robot tilt and rotate its hand while holding an object.","s2:precision-grinding":"Grinding gives screw shafts and bearing tracks the smooth, accurate surfaces needed for controlled motion.","s3:screw-shafts-nuts":"Matching helical tracks guide a nut along a rotating screw to move a joint in a straight line.","s4:ball-roller-screws":"Balls or rollers reduce friction as the screw converts motor rotation into a push or pull.","s5:linear-actuators":"A motor drives a screw to extend or retract a rod that pushes or pulls a linkage.","s2:fiber-drawing":"Stretching polymer filaments aligns their chains to make strong, light fibers for hand tendons.","s3:tendons-cables":"Flexible cords transfer the pull of a motor to a robotic finger.","s4:miniature-transmissions":"Small gears and pulleys transmit motor torque to fingers in the limited space inside a hand.","s5:dexterous-hands":"Small motors, transmissions and sensors work together to place fingers and control grip force.","s4:coreless-motors":"A lightweight winding lets these compact motors accelerate quickly to move fingers.","s2:cathode-precursor-synthesis":"Metal compounds are combined in precise proportions to prepare powders for battery cathodes.","s3:cathode-active-materials":"These compounds store and release lithium ions at the positive electrode of a battery cell.","s4:battery-cells":"Each cell converts stored chemical energy into current for the robot\u2019s motors and electronics.","s5:battery-packs":"Cells are connected and monitored together to deliver the voltage and current the robot needs.","s2:purification-spheronization":"Graphite flakes are cleaned and rounded so they pack densely into a battery anode.","s3:anode-active-materials":"Graphite stores lithium ions as a cell charges and releases them as it powers the robot.","s2:electrolyte-lfp-synthesis":"Chemical processing produces salts for electrolytes and lithium iron phosphate for battery cathodes.","s3:electrolytes-lfp-cathodes":"The electrolyte carries ions between electrodes. An iron phosphate cathode stores them as the cell discharges.","s2:refining-paste-formulation":"Fine silver particles are mixed into a paste that can be printed onto electrical parts.","s3:conductive-contacts":"Metal contact surfaces carry current across the connectors between wires and circuit boards.","s4:pcbs-harnesses":"Circuit boards connect components. Bundled wires carry power and signals between the boards, motors and sensors.","s5:power-control-electronics":"These circuits convert battery power into controlled currents that drive the motors.","s2:compound-semiconductor-growth":"Growing crystals from several elements produces semiconductor material for light emitters and power switches.","s3:gaas-wafers":"Gallium arsenide wafers support infrared light sources used by some depth cameras.","s4:optoelectronics":"Emitters and detectors convert electrical signals to light and back to measure distance.","s5:vision-assemblies":"Lenses, image sensors and electronics capture the images and depth data the robot uses to navigate.","s3:gan-gaas-wafers":"Gallium nitride and gallium arsenide provide the starting layers for power switches and optical chips.","s4:power-ics":"These chips switch and regulate power from the battery for motors, sensors and processors.","s2:optical-material-processing":"Cutting and polishing infrared-transparent materials produces lenses for thermal cameras.","s3:optical-elements":"Lenses and filters focus the desired wavelengths of light onto a camera sensor.","s4:cameras-depth-sensors":"These sensors capture images and measure distance so the robot can locate objects.","s2:thin-film-deposition":"A very thin layer of material is deposited on a surface to give it electrical or optical properties.","s3:transparent-coatings":"A conductive film lets light reach a sensor while carrying an electrical signal.","s2:refining-film-deposition":"Purified metals are deposited in thin layers to make sensing elements and resistors.","s3:sensing-materials":"These materials change an electrical property in response to a physical change such as heat or strain.","s4:force-tactile-sensors":"Sensors in the hand or wrist measure contact and force so the robot can adjust its grip.","s5:sensor-assemblies":"Sensing elements and electronics work together to report touch, force or motion to the controller.","s3:resistive-films":"Thin resistive layers set how much current flows through parts of a control circuit.","s2:powder-processing":"Tantalum powder is pressed and heated into a porous structure for compact capacitors.","s3:capacitors":"Capacitors briefly store charge to smooth sudden changes in the power supplied to chips.","s2:wafer-fabrication-lithography":"Light patterns define the tiny structures that become transistors and wiring on silicon chips.","s3:logic-memory-dies":"These pieces of silicon process instructions and store data for the robot\u2019s computer.","s4:edge-processors":"Onboard chips process camera and sensor data quickly enough to guide the robot\u2019s next movement.","s5:onboard-compute":"Processors and memory run perception, planning and motion control inside the robot.","s3:cmos-mems-dies":"Image sensor chips detect light. Tiny mechanical structures on other chips measure motion.","s4:encoders-imus":"Encoders measure joint angles. Inertial sensors measure acceleration and rotation to help the robot balance.","s2:molding-flexible-circuits":"Flexible circuits are embedded in soft material so touch sensors can wrap around a fingertip.","s3:tactile-arrays":"A grid of sensing points maps where an object presses against a robotic finger.","s2:alloying-extrusion":"Aluminum alloy is forced through a die to make long sections for structural parts.","s3:billets-extrusions":"These metal bars and profiles are cut and machined into frame members and motor housings.","s4:cnc-formed-parts":"Machining cuts precise mounting features while bending turns flat sheet into brackets and panels.","s5:body-frame":"The frame supports the robot\u2019s weight, connects its joints and protects wiring and electronics.","s2:casting-rolling":"Cast aluminum is rolled into thin sheet that can be bent into enclosure panels.","s3:rolled-aluminum-sheet":"Flat, light aluminum stock can be cut and bent into covers for the robot\u2019s body.","s2:alloying-casting":"Molten magnesium alloy fills a mold to form light, complex shapes for structural parts.","s3:lightweight-alloys":"These metals reduce the weight of moving links and housings while supporting joint loads.","s2:prepreg-layup-cure":"Resin-coated carbon fiber layers are stacked in selected directions and cured to form a stiff panel.","s3:composite-laminates":"Layers of reinforced resin give frame parts stiffness without adding much weight.","s4:composite-parts":"Fiber-reinforced links and panels reduce the mass that joint motors must move.","s2:injection-molding":"Molten plastic is injected into a mold to form repeatable shapes such as sensor housings.","s3:polymer-housings":"Molded plastic shells protect wiring, sensors and circuit boards from impacts and debris.","s4:molded-parts":"Shaped plastic covers, clips and mounts protect components and route wiring through the robot."};var N4=new Map([["Hydro",3],["Protolabs",8],["MP Materials",9],["Boliden",10],["Elcowire",11],["Elektrisola",12],["maxon",13],["THK",15],["SKF",16],["Harmonic Drive",17],["Sony",21],["RLS",22],["MAB Robotics",23],["Basler",31],["Schaeffler",32]]),U4={"s1:dysprosium-terbium":["Dy_chips.jpg","Dysprosium chips"],"s1:iron-chromium-molybdenum":["Chrom_1.jpg","Chromium"],"s1:uhmwpe-polymers":["LIROS_Dyneema_hollow.jpg","Dyneema polyethylene braid"],"s1:phosphorus-fluorine":["Phosphor_rot.jpg","Red phosphorus"],"s1:silicon":["A_piece_of_zone_refined_silicon.JPG","Zone-refined silicon"],"s1:silicone-elastomers":["Silicone_rubber_keypad_example_1.jpg","Silicone rubber keypad"],"s1:engineering-polymers":["ABS_Printed_Bell_on_Makerbot_ThingOMatic.jpg","ABS plastic bell"]},O4={"Metallization / alloying":"neodymium-praseodymium","NdFeB magnets":"neodymium-praseodymium","Brushless motors":"copper","Coreless motors":"copper","In-house motor production":"copper","Precision reducers":"s1:iron-chromium-molybdenum","Precision bearings":"s1:iron-chromium-molybdenum","Ball / roller screws":"s1:iron-chromium-molybdenum","Rotary actuators":"copper","Dexterous hands":"s1:uhmwpe-polymers","Battery cells":"lithium","Power ICs":"gallium","Edge processors":"s1:silicon","Cameras / depth sensors":"germanium","Encoders / IMUs":"s1:silicon","Force / tactile sensors":"s1:silicone-elastomers","Wafer fabrication / lithography":"s1:silicon","Lithography equipment":"s1:silicon","Machine tools":"s1:iron-chromium-molybdenum"},Kv={"case:2:mp-materials:mag-alloy":"The Fort Worth plant turns separated rare earths into an alloy for permanent motor magnets.","case:3:mp-materials:magnet":"The Fort Worth plant turns alloy powder into permanent magnets that drive motor rotors.","case:2:elcowire:cu-rod":"The Helsingborg plant makes copper rod that can be drawn into thin wire for motor windings.","case:3:elektrisola:wire":"Enamel insulates the copper wire made for motor coils, letting adjacent turns sit close together.","case:4:maxon:motor":"The Cheonan plant makes brushless motors. Current in the windings spins a magnetic rotor to move a joint.","case:4:harmonic-drive:gear":"Precision gears reduce motor speed and increase torque so a joint can hold a load.","case:4:thk:bearing":"Crossed rollers support loads in several directions while a robotic joint turns.","case:4:thk:screw":"The Kofu plant makes ball screws that turn motor rotation into the push or pull of a linear actuator.","case:5:mab-robotics:actuator":"These joint modules combine a motor, drive and position sensor to control the angle of a limb.","case:5:schaeffler:linear":"A motor turns a ball screw inside this actuator to extend or retract a linkage.","case:3:sony:imager":"The Nagasaki site makes image sensors. Their pixels turn incoming light into electrical signals for cameras.","case:4:basler:camera":"Basler integrates image sensors into cameras that help robots locate objects and guide movement.","case:4:rls:encoder":"A magnetic ring and sensor measure a joint\u2019s angle, even as the robot powers on.","case:4:protolabs:panel":"Sheet metal is cut and bent into panels that protect electronics and provide mounting points.","case:3:hydro:bar":"The Cressona plant presses aluminum through a die to make bar stock for machined frame parts.","case:4:1x:neo-motor":"The Hayward line forms copper coils for the motors that move NEO\u2019s joints."},B4={"s1:dysprosium-terbium":["s2:heavy-rare-earth-refining"],"s1:iron-chromium-molybdenum":["s2:steelmaking-heat-treatment","s3:precision-gear-blanks","s4:precision-reducers","s3:bearing-races-rollers","s4:precision-bearings","s5:wrist-assemblies","s2:precision-grinding","s3:screw-shafts-nuts","s4:ball-roller-screws","s5:linear-actuators"],"s1:uhmwpe-polymers":["s2:fiber-drawing","s3:tendons-cables","s4:miniature-transmissions"],"s1:phosphorus-fluorine":["s2:electrolyte-lfp-synthesis","s3:electrolytes-lfp-cathodes"],"s1:silicon":["s2:wafer-fabrication-lithography","s3:logic-memory-dies","s4:edge-processors","s5:onboard-compute","s3:cmos-mems-dies","s4:encoders-imus"],"s1:silicone-elastomers":["s2:molding-flexible-circuits","s3:tactile-arrays"],"s1:engineering-polymers":["s2:injection-molding","s3:polymer-housings","s4:molded-parts"]},k4=new Map(Object.entries(B4).flatMap(([n,e])=>e.map(t=>[t,n]))),z4={mine:"mines",separation:"separates",refining:"refines",smelting:"smelts",manufacturing:"manufactures"},H4=new Intl.ListFormat("en");function Ks(n,e){return n.type==="material"?n.entityId||n.id:n.materialIds?.includes(e)?e:n.materialIds?.[0]||k4.get(n.id)||O4[n.capability]}function Jv(n,e,{atlas:t,flowData:i,nodes:r}){if(n.type==="material")return Ys[e];if(Zs[n.id])return Zs[n.id];if(Kv[n.id])return Kv[n.id];if(n.candidate){let a=i.nodes.find(s=>s.label===n.capability&&Zs[s.id]);return n.capability==="Machine tools"?"An example of a machine tool maker. Its equipment can cut metal into precise joint and frame parts.":n.capability==="Lithography equipment"?"An example of a lithography equipment maker. Its machines print circuit patterns on silicon wafers.":`Industry example for ${n.capability}. ${Zs[a?.id]||Ys[e]}`}let o=H4.format(n.materialIds.map(a=>r.get(a).label.toLowerCase().replace(" + "," and ")));if(n.type==="location"){let a=t.facilities.find(u=>u.id===n.id),s=a.materialStageTypes[e][0],c=r.get(n.companyIds[0]).label.split(", including")[0],l=z4[s]||"produces";return`${c} ${l} ${o} in ${a.region}. ${Ys[e]}`}return`Produces ${o}. ${Ys[e]}`}function jv(n,e,{nodes:t,assets:i}){let r=n.type==="location"?t.get(n.companyIds[0]):n.type==="company"?n:null;if(r){let l=N4.get(r.label);if(l!=null)return`<span class="preview-logo"><img alt="${Sn(r.label)}" src="../research/part-2/assets/identity/companies.webp" style="left:-${l*100}%"></span>`;let u=Zv[r.entityId==="company:catl"?"co-d4067a13fd5e0884":r.entityId||r.id];if(u)return`<img class="operator-logo${u.dark?" dark":""}" src="assets/operators/${Sn(u.file)}" alt="${Sn(u.label)}">`}let o=i.materials.find(l=>l.id===e),[a,s]=U4[e]||[],c=o?o.images[0].cutoutThumbnailUrl:`assets/inputs/${a}`;return`<img class="preview-specimen" alt="${Sn(o?.name||s)}" src="${Sn(c)}">`}function V4(n,e){if(n.type!=="sankey-link"){let u=Ks(n,e.material);return{image:jv(n,u,e),copy:Jv(n,u,e)}}let{source:t,target:i,type:r}=n.record,o=e.flowData.nodes.find(u=>u.id===t),a=e.flowData.nodes.find(u=>u.id===i),s=r==="producer"?Ks(a,e.material):Ks(o,e.material)||Ks(a,e.material),c=jv(o,s,e);if(r==="verified"&&["Sony","RLS"].includes(o.label)){let u=o.label==="Sony"?"Basler uses Sony\u2019s IMX900 image sensor in its ace 2 camera to turn light into digital images.":"An RLS encoder measures joint angle inside a hollow-shaft MAB Robotics actuator.";return{image:c,copy:u}}let l=o.type==="company"&&r!=="producer"?o:a;return{image:c,copy:Jv(l,Ks(l,e.material),e)}}function Mp(n,e,t=!1){let{image:i,copy:r}=V4(n,e),o=t?'<button type="button" class="entity-close" data-close-entity aria-label="Close details"><span data-icon="x"></span></button>':"";return`${i}<div class="card-copy"><h2 id="entity-title">${Sn(n.label)}</h2><p>${Sn(r)}</p></div>${o}`}var ke=n=>document.querySelector(n),el=matchMedia("(prefers-reduced-motion: reduce)"),Js=matchMedia("(max-width: 768px)"),G4="2c4bb479c355",yf=new Map,Q={network:null,atlas:null,assets:null,view:null,sankey:!1,flowData:null,includeCandidates:!1,layerSeparation:0,selected:null,hover:null,family:null,year:null,material:null,restore:null,trigger:null},js,wf,At,Qv=0,Ft=ke("#entity-popup"),mr=ke("#entity-panel"),fa=ke("#entity-drawer"),e1={plus:ad,minus:od,scan:sd,search:ld,x:ud,layers:kl,flow:cd};function i1(n=document){n.querySelectorAll("[data-icon]").forEach(e=>{e1[e.dataset.icon]&&e.replaceChildren(rd(e1[e.dataset.icon],{width:18,height:18,"stroke-width":1.5,"aria-hidden":"true"}))})}async function bf(n){return yf.has(n)||yf.set(n,fetch(new URL(`${n}?v=${G4}`,document.baseURI)).then(e=>{if(!e.ok)throw new Error(`Could not load ${n}`);return e.json()}).catch(e=>{throw yf.delete(n),e})),yf.get(n)}var xr=n=>Q.nodes?.get(Q.network?.aliases[n]||n)||Q.flowNodes?.get(n),Qs=n=>Q.flowData?.nodes.find(e=>e.id===n||e.entityId===n),vr=n=>{ke("#network-status").textContent=n},W4=()=>Q.sankey?ke("#supply-sankey"):ke("#network-canvas");function r1(n){if(!Q.sankey)return Q.view?.getNodePoint(n);let e=xr(n);if(e?.type!=="sankey-link")return At?.getNodePoint(n===Q.selected&&Q.selectedFlowId?Q.selectedFlowId:n);let t=At?.getNodePoint(e.record.source),i=At?.getNodePoint(e.record.target);return t&&i?{x:(t.x+i.x)/2,y:(t.y+i.y)/2}:t||i}var q4={getBoundingClientRect(){let{right:n,top:e}=ke("#record-boundary").getBoundingClientRect();return new DOMRect(n,e+(Q.sankey?66:20),0,0)}};function $4(n){return{getBoundingClientRect(){let e=W4().getBoundingClientRect(),t=r1(n)||{x:e.width*.6,y:e.height*.35};return new DOMRect(e.x+Math.max(16,Math.min(e.width-16,t.x))-5,e.y+Math.max(48,Math.min(e.height-16,t.y))-5,10,10)}}}function Ep(){Ft.active&&!Q.selected&&Ft.reposition()}function X4(n,e){if(Q.selected||Js.matches)return;let t=Q.sankey?Qs(n):xr(n);!t||!["material","company","location"].includes(t.type)||(Q.hover=n,mr.classList.remove("is-pinned"),mr.setAttribute("role","tooltip"),mr.innerHTML=Mp(t,Q),Ft.placement=e?"top":"right",Ft.anchor=e||$4(n),Ft.active=!0)}function Sf(){clearTimeout(js),!Q.selected&&(Q.hover=null,Ft.active=!1,Q.sankey||Q.view?.setHover(null))}function o1(n){if(clearTimeout(js),!(Q.selected||Js.matches)){if(!n?.id)return Sf();Q.hover!==n.id&&(Q.hover=null,Ft.active=!1),js=setTimeout(()=>X4(n.id,n.anchor),100)}}function Cp(){let n=new URL(location.href);n.hash="atlas",ke(".atlas-skip").href=n.href}function Mf(n){let e=new URL(location.href);for(let t of["company","material","location","family","node","link"])e.searchParams.delete(t);Q.sankey?e.searchParams.set("view","sankey"):e.searchParams.delete("view"),Q.sankey&&Q.includeCandidates?e.searchParams.set("examples","1"):e.searchParams.delete("examples"),n?(Q.sankey&&n.type!=="sankey-link"&&Qs(Q.selectedFlowId||n.id)?e.searchParams.set("node",Q.selectedFlowId||Qs(n.id).id):e.searchParams.set(n.type==="sankey-node"?"node":n.type==="sankey-link"?"link":n.type==="family"?"family":n.type,n.id),n.type==="company"&&Q.material&&n.materialIds?.includes(Q.material)&&e.searchParams.set("material",Q.material)):Q.family&&e.searchParams.set("family",Q.family),Q.family&&e.searchParams.set("family",Q.family),Q.year||e.searchParams.delete("year"),e.href!==location.href&&history.pushState(null,"",e),Cp()}function a1(n){let e=Js.matches,t=e?ke("#drawer-content"):mr;(e?mr:ke("#drawer-content")).replaceChildren(),t.innerHTML=Mp(n,Q,!0),i1(t),e?(Ft.active=!1,fa.label=n.label,fa.open=!0):(fa.open=!1,mr.classList.add("is-pinned"),mr.setAttribute("role","dialog"),Ft.placement="left-start",Ft.anchor=q4,Ft.active=!0)}function da(n,{animate:e=!0,updateURL:t=!0,reveal:i=!0}={}){let r=Q.sankey&&Qs(n),o=xr(r?.entityId)||xr(n);if(o){if(o.type==="family")return no(o.id);clearTimeout(js),Q.selected||(Q.trigger=document.activeElement,Q.restore=null),i&&!Q.sankey&&!Q.layerSeparation&&(Q.restore??(Q.restore=Q.view?.getCameraState())),Q.hover=null,Q.selected=o.id,Q.selectedFlowId=r?.id||null,o.type==="material"&&(Q.material=o.id),Q.view?.setHover(null),Q.sankey?o.type==="sankey-link"?(At?.setLinkSelection(o.id),i&&At?.revealNode(o.record.source)):At?.setSelection(Q.selectedFlowId||o.id,{reveal:i}):Q.view?.setFocus(o.id,{animate:e&&!el.matches,reveal:i}),a1(r||o),t&&Mf(o),vr(o.label)}}async function _f(n,{updateURL:e=!0}={}){let t=++Qv;if(gr({restore:!0,updateURL:!1}),Q.sankey=!!n,ke("#world-sankey").setAttribute("aria-pressed",String(Q.sankey)),ke("#supply-sankey").hidden=!Q.sankey,ke("#sankey-options").hidden=!Q.sankey,ke("#atlas").classList.toggle("is-sankey",Q.sankey),s1(),ke("#world-layers").disabled=Q.sankey,ke("#page-title").textContent=Q.sankey?"The machinery behind the machine":"Material supply",Q.view?.setGeography?.(Q.sankey),c1(),e&&Mf(null),!n){ha(ke("#network-search").value);return}try{ke("#supply-sankey").setAttribute("aria-busy","true"),wf||(wf=Promise.all([import("./network-chunk-MJ6WBOV3.js"),bf("./data/sankey.json")]).catch(o=>{throw wf=null,o}));let[{createSupplySankey:i},r]=await wf;if(t!==Qv||!Q.sankey)return;Q.flowData=r,Q.flowNodes=new Map(r.nodes.filter(o=>!Q.nodes.has(o.entityId)).map(o=>[o.id,{...o,type:"sankey-node",record:o}]));for(let o of r.links){let a=r.nodes.find(c=>c.id===o.source),s=r.nodes.find(c=>c.id===o.target);Q.flowNodes.set(o.id,{id:o.id,type:"sankey-link",label:`${a?.label||o.source} \u2192 ${s?.label||o.target}`,familyIds:o.familyIds,description:o.description,record:o})}At||(At=i(ke("#supply-sankey"),r,{onHover:o1,onSelect:Ap,onLinkSelect:Ap,onReset:()=>gr(),onCamera:Ep,reducedMotion:el.matches})),At.setFamily(Q.family),At.setSearch(ke("#network-search").value),At.resize(),ke("#supply-sankey").setAttribute("aria-busy","false"),ha(ke("#network-search").value),vr("Production supply chain")}catch(i){console.error(i),vr("The Sankey could not load. Material records remain available."),await _f(!1,{updateURL:e})}}function Y4(n){return da(n)}function Ap(n){da(n,{reveal:!1})}function s1(){let n=!Q.sankey&&Q.layerSeparation===1;ke("#zoom-in").disabled=ke("#zoom-out").disabled=n,ke("#atlas").classList.toggle("is-fixed",n)}function t1(n){let e=Number(n)>0,t=ke("#world-layers");Sf(),Q.layerSeparation=e?1:0,t.setAttribute("aria-pressed",String(e)),t.querySelector(".layer-action").textContent=e?"Join layers":"Split layers",s1(),Q.view?.setLayerSeparation(Q.layerSeparation),vr(e?"Materials, producers and sites in fixed rows":"Materials, producers and sites grouped together")}function gr({restore:n=!0,updateURL:e=!0}={}){let t=!!Q.selected;clearTimeout(js),Q.selected=Q.selectedFlowId=Q.hover=null,Ft.active=fa.open=!1,mr.replaceChildren(),Q.view?.setFocus(null,{animate:!1}),Q.view?.setHover(null),n&&Q.restore&&Q.view?.restoreCamera(Q.restore),Q.restore=null,At?.setSelection(null),e&&Mf(null),t&&Q.trigger?.isConnected&&Q.trigger.focus({preventScroll:!0})}function no(n,{animate:e=!0,updateURL:t=!0}={}){gr({restore:!1,updateURL:!1}),Q.family=n||null,Q.material=null,Q.year=null,document.querySelectorAll("[data-family]").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.family===(n||"")))),ke("#family-select").value=n||"",Q.view?.setFamily(Q.family,{animate:e&&!el.matches}),t&&Mf(null),Q.sankey&&At?.setFamily(Q.family)}function n1(){if(Q.sankey){Q.includeCandidates=!1,no(null),ke("#network-search").value="",ha(""),At?.reset(),At?.setSearch(""),At?.setCandidates(!1),vr("Production supply chain overview");return}no(null),ke("#network-search").value="",ha(""),Q.view?.reset({animate:!el.matches}),vr("Supply chain overview")}function l1(n){let e=n.trim().toLocaleLowerCase();return(Q.sankey&&Q.flowData?Q.flowData.nodes.filter(i=>(!i.candidate||Q.includeCandidates)&&(!Q.family||i.familyIds.includes(Q.family))).map(i=>({...xr(i.entityId)||xr(i.id),searchId:i.id,searchText:i.searchText,aliases:i.aliases})).filter(i=>i.id):[...Q.nodes.values()]).filter(i=>i.type!=="family").filter(i=>!e||[i.label,...i.aliasNames||i.aliases||[],i.searchText||"",i.country?Yv(i.country):"",...(i.materialIds||[]).map(r=>Q.nodes.get(r)?.label||"")].join(" ").toLocaleLowerCase().includes(e))}function ha(n){let e=l1(n);return ke("#network-suggestions").innerHTML=e.slice(0,50).map(t=>`<option value="${Sn(t.label)}">${Sn(t.type==="location"?"Location":t.type)}</option>`).join(""),ke("#network-fallback").innerHTML=`<ul>${e.map(t=>`<li><button type="button" data-entity="${Sn(t.id)}">${Sn(t.label)}</button></li>`).join("")}</ul>`,e}function c1(){let n=ke("#network-search");n.labels[0].textContent=Q.sankey?"Find a company, material, or process":"Find a material, company, or location";let e=n.clientWidth<242;n.placeholder=Q.sankey?e?"Search flows":"Find a company or process":e?"Search records":"Find a material or company"}function Z4(){let n=ke("#network-search").value.trim(),e=l1(n),t=e.find(i=>i.label.toLocaleLowerCase()===n.toLocaleLowerCase()||i.aliasNames?.some(r=>r.toLocaleLowerCase()===n.toLocaleLowerCase()));if(t||e.length===1){let i=t||e[0],r=i.searchId||i.id;r!==(Q.selectedFlowId||Q.selected)&&da(r)}else vr(e.length?`${e.length} matching records. Choose a suggestion.`:"No matching records.")}function K4(){let n=ke("#network-search");new ResizeObserver(c1).observe(n),n.addEventListener("input",()=>{ha(n.value),Q.sankey&&At?.setSearch(n.value)});let e,t=()=>{clearTimeout(e),Z4()};n.form.addEventListener("submit",i=>{i.preventDefault(),t()}),n.addEventListener("change",t),n.addEventListener("keydown",i=>{i.key!=="Enter"||i.isComposing||i.repeat||(clearTimeout(e),e=setTimeout(t,0))})}async function J4(){let[n,e,t]=await Promise.all([bf("./data/network.json"),bf("./data/atlas.json"),bf("./assets/materials/manifest.json")]);Object.assign(Q,{network:n,atlas:e,assets:t}),Q.nodes=new Map(n.nodes.map(i=>[i.id,i])),ha(""),await document.fonts.load('16px "General Sans"');try{return await Xv(ke("#network-canvas"),n,{onHover:i=>{Q.view&&o1(i)},onSelect:i=>{Q.view&&Ap(i)},onBlank:()=>{Q.selected&&gr()},onCamera:Ep,reducedMotion:el.matches,materials:t,atlas:e})}catch(i){return console.warn("Network renderer unavailable; using records.",i),ke("#network-fallback").hidden=!1,document.documentElement.dataset.networkFallback="true",null}}async function j4(){Cp(),Ft.flipBoundary=ke("#record-boundary")||ke("#atlas"),Ft.shiftBoundary=ke("#record-boundary")||ke("#atlas"),Ft.autoSizeBoundary=ke("#record-boundary")||ke("#atlas"),Ft.flipPadding=20,Ft.shiftPadding=20,Ft.autoSizePadding=20,Ft.autoSize="vertical",i1(),Q.view=await J4();let n=Q.network;Q.view&&(ke("#atlas").dataset.worldReady="true",ke("#world-poster").hidden=!0),document.addEventListener("click",t=>{let i=t.target.closest("[data-entity],[data-close-entity],[data-family]");if(i){if(i.hasAttribute("data-close-entity"))return gr();if(i.hasAttribute("data-family"))return no(i.dataset.family);da(i.dataset.entity)}}),K4(),ke("#family-select").addEventListener("change",t=>no(t.target.value)),ke("#zoom-in").addEventListener("click",()=>Q.sankey?At?.zoomIn():Q.view?.zoomIn()),ke("#zoom-out").addEventListener("click",()=>Q.sankey?At?.zoomOut():Q.view?.zoomOut()),ke("#network-reset").addEventListener("click",n1),ke("#world-layers").addEventListener("click",()=>t1(Q.layerSeparation?0:1)),ke("#world-sankey").addEventListener("click",()=>_f(!Q.sankey)),fa.addEventListener("wa-after-hide",()=>{!fa.open&&Js.matches&&Q.selected&&gr()}),document.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),Q.selected?gr():Sf())}),Js.addEventListener("change",()=>{Q.selected?a1(Q.selectedFlowId&&Qs(Q.selectedFlowId)||xr(Q.selected)):Sf()}),window.addEventListener("resize",Ep),window.addEventListener("pagehide",()=>{Q.view?.destroy(),At?.destroy()},{once:!0});async function e(){Cp();let t=new URL(location.href).searchParams,i=t.get("view")==="sankey";i!==Q.sankey&&await _f(i,{updateURL:!1}),i&&(Q.includeCandidates=t.get("examples")==="1",At?.setCandidates(Q.includeCandidates));let r=t.get("family")||null;r!==Q.family&&no(r,{animate:!1,updateURL:!1}),Q.material=t.get("material"),Q.year=t.get("year");let o=t.get("node")||t.get("link")||t.get("company")||t.get("location")||t.get("material");o?da(o,{animate:!1,updateURL:!1}):gr({updateURL:!1})}window.addEventListener("popstate",e),await e(),document.documentElement.dataset.atlasReady="true",window.__supplyAtlas={selectEntity:da,selectFamily:no,reset:n1,setLayers:t1,setSankey:_f,selectSankeyLink:Y4,get state(){return{selected:Q.selected,family:Q.family,hover:Q.hover,sankey:Q.sankey,sankeyLink:xr(Q.selected)?.type==="sankey-link"?Q.selected:null,flow:At?.getState(),layerSeparation:Q.layerSeparation,view:Q.view?.getState(),nodeCount:n.nodes.length,edgeCount:n.edges.length}},point:r1,network:n,get flowData(){return Q.flowData}}}j4().catch(n=>{console.error(n),ke("#network-fallback").hidden=!1,vr("The interactive atlas could not load. The research records remain available below.")});
