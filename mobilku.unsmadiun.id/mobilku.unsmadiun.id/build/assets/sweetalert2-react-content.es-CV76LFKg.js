import{c as y,s as u,u as g}from"./app-dviAfScn.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],P=y("Check",f);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],C=y("Plus",k),p=[{key:"title",getter:t=>t.getTitle()},{key:"html",getter:t=>t.getHtmlContainer()},{key:"confirmButtonText",getter:t=>t.getConfirmButton()},{key:"denyButtonText",getter:t=>t.getDenyButton()},{key:"cancelButtonText",getter:t=>t.getCancelButton()},{key:"footer",getter:t=>t.getFooter()},{key:"closeButtonHtml",getter:t=>t.getCloseButton()},{key:"iconHtml",getter:t=>t.getIconContent()},{key:"loaderHtml",getter:t=>t.getLoader()}],m=()=>{};function E(t){function l(e){const n={},o={},s=p.map(a=>a.key);return Object.entries(e).forEach(a=>{let[c,i]=a;s.includes(c)&&u.isValidElement(i)?(n[c]=i,o[c]=" "):o[c]=i}),[n,o]}function d(e,n){Object.entries(n).forEach(o=>{let[s,a]=o;const i=p.find(_=>_.key===s).getter(t),r=g.createRoot(i);r.render(a),e.__roots.push(r)})}function h(e){e.__roots.forEach(n=>{n.unmount()}),e.__roots=[]}return class extends t{static argsToParams(e){if(u.isValidElement(e[0])||u.isValidElement(e[1])){const n={};return["title","html","icon"].forEach((o,s)=>{e[s]!==void 0&&(n[o]=e[s])}),n}else return t.argsToParams(e)}_main(e,n){this.__roots=[],this.__params=Object.assign({},n,e);const[o,s]=l(this.__params),a=s.willOpen||m,c=s.didOpen||m,i=s.didDestroy||m;return super._main(Object.assign({},s,{willOpen:r=>{d(this,o),a(r)},didOpen:r=>{setTimeout(()=>{c(r)})},didDestroy:r=>{i(r),h(this)}}))}update(e){Object.assign(this.__params,e),h(this);const[n,o]=l(this.__params);super.update(o),d(this,n)}}}export{P as C,C as P,E as w};
