/*!
 * FormCreate商业版可视化表单设计器-让表单设计更简单
 * fc-designer-pro v5.5.0
 * (c) 2018-2024 FormCreate Team  https://form-create.com/
 * license 仅限于被授权主体（个人、企业或组织）使用
 */
(function(){"use strict";try{if(typeof document!="undefined"){var e=document.createElement("style");e.appendChild(document.createTextNode('._fc-data-table{width:100%}._fc-data-table .el-table{--el-table-header-bg-color:#e8eefc}._fc-data-table .el-pagination{display:flex;margin-top:10px}._fc-data-table .el-pagination.left{justify-content:flex-start}._fc-data-table .el-pagination.center{justify-content:center}._fc-data-table .el-pagination.right{justify-content:flex-end}._fc-data-table ._fc-data-table-img-list .el-image{height:60px;max-width:150px}._fc-table{overflow:auto}._fc-table>table{border-bottom:1px solid #ebeef5;border-right:1px solid #ebeef5;border-color:#ebeef5 currentcolor currentcolor #ebeef5;border-style:solid none none solid;border-width:1px 0 0 1px;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-table td,._fc-table tr{min-height:50px}._fc-table td{border-bottom:0;border-right:0;border-color:currentcolor #ebeef5 #ebeef5 currentcolor;border-style:none solid solid none;border-width:0 1px 1px 0;box-sizing:border-box;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:5px;position:relative}._fc-step-form{width:100%}._fc-step-form>.el-steps{margin-bottom:20px}._fc-step-form .el-step .el-step__head{line-height:1.4}._fc-line-form{align-items:flex-start;display:flex;flex-flow:wrap;width:100%}.form-create-m ._fc-line-form{display:flex;flex-wrap:wrap}.form-create ._fc-line-form ._fc-line-form,.form-create ._fc-line-form ._fd-drag-item,.form-create ._fc-line-form ._fd-drag-tool,.form-create ._fc-line-form .el-col-24{display:inline-flex;flex:initial;flex:unset!important;flex-wrap:wrap;max-width:100%;width:auto!important}._fc-m-con .form-create ._fc-line-form>.el-col-24{width:100%!important}._fc-line-form .el-form-item{display:inline-flex;vertical-align:middle}._fc-line-form .el-select,._fc-line-form .el-slider{width:220px}._fc-nested-table-form{color:var(--fc-text-color-2);overflow:auto}._fc-nested-table-form .form-create .el-form-item{margin-bottom:1px}._fc-nested-table-form .form-create .el-form-item.is-error{margin-bottom:22px}._fc-nested-table-form .el-form-item__label,._fc-nested-table-form .van-field__label{display:none!important}._fc-nested-table-form .el-form-item__content{display:flex;margin-left:0!important;width:100%!important}._fc-ntf-table ._fc-ntf-head-idx,._fc-ntf-table ._fc-ntf-idx{font-weight:500;min-width:40px;padding:0;text-align:center;width:40px}._fc-ntf-idx div{border:1px solid #bfbfbf;border-radius:6px;cursor:pointer;display:inline-flex;height:18px;justify-content:center;line-height:16px;width:18px}._fc-ntf-sub-idx{width:30px}._fc-ntf-btn,._fc-ntf-edit{min-width:70px;text-align:center;width:70px}._fc-ntf-btn .fc-icon{cursor:pointer}._fc-nested-table-form._fc-disabled ._fc-ntf-btn .fc-icon,._fc-nested-table-form._fc-disabled>.el-button{cursor:not-allowed}._fc-ntf-table{border:1px solid #ebeef5;border-bottom:0;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-ntf-table>thead>tr>th{border:0;border-bottom:1px solid #ebeef5;font-weight:500;height:40px}._fc-ntf-table>thead>tr>th+th{border-left:1px solid #ebeef5}._fc-ntf-table tr{min-height:50px}._fc-ntf-table ._fc-read-view{text-align:center;width:100%}._fc-ntf-table td{border:0;border-bottom:1px solid #ebeef5;box-sizing:border-box;min-height:50px;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:10px;position:relative}._fc-ntf-table td+td{border-left:1px solid #ebeef5}._fc-ntf-table .el-cascader,._fc-ntf-table .el-date-editor,._fc-ntf-table .el-input-number,._fc-ntf-table .el-select,._fc-ntf-table .el-slider{width:100%}._fc-nested-table-form ._fc-ntf-sub{background-color:#fafafa}._fc-ntf-sub ._fc-table-form{background-color:var(--fc-bg-color-1)}._fc-ntf-sub ._fc-tf-table{border:0}._fc-ntf-idx+._fc-ntf-idx,._fc-ntf-sub-idx+._fc-ntf-head-idx{border-left:0}._fc-ntf-head-required:before{color:#f56c6c;content:"*";margin-right:4px}._fc-infinite-table-form{color:var(--fc-text-color-2);overflow:auto}._fc-infinite-table-form .form-create .el-form-item{margin-bottom:1px}._fc-infinite-table-form .form-create .el-form-item.is-error{margin-bottom:22px}._fc-infinite-table-form .el-form-item__label,._fc-infinite-table-form .van-field__label{display:none!important}._fc-infinite-table-form .el-form-item__content{display:flex;margin-left:0!important;width:100%!important}._fc-itf-table ._fc-itf-head-idx,._fc-itf-table ._fc-itf-idx{font-weight:500;min-width:40px;padding:0;text-align:center;width:40px}._fc-itf-idx div{border:1px solid #bfbfbf;border-radius:6px;cursor:pointer;display:inline-flex;height:18px;justify-content:center;line-height:16px;width:18px}._fc-itf-sub-idx{width:30px}._fc-itf-btn,._fc-itf-edit{min-width:70px;text-align:center;width:70px}._fc-itf-btn .fc-icon{cursor:pointer}._fc-infinite-table-form._fc-disabled ._fc-itf-btn .fc-icon,._fc-infinite-table-form._fc-disabled>.el-button{cursor:not-allowed}._fc-itf-table{border:1px solid #ebeef5;border-bottom:0;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-itf-table>thead>tr>th{border:0;border-bottom:1px solid #ebeef5;font-weight:500;height:40px}._fc-itf-table ._fc-itf-table>thead{display:none}._fc-itf-table ._fc-itf-table{border-right:0}._fc-itf-table>thead>tr>th+th{border-left:1px solid #ebeef5}._fc-itf-table tr{min-height:50px}._fc-itf-table ._fc-read-view{text-align:center;width:100%}._fc-itf-table td{border:0;border-bottom:1px solid #ebeef5;box-sizing:border-box;min-height:50px;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:10px;position:relative}._fc-itf-table td+td{border-left:1px solid #ebeef5}._fc-itf-table .el-cascader,._fc-itf-table .el-date-editor,._fc-itf-table .el-input-number,._fc-itf-table .el-select,._fc-itf-table .el-slider{width:100%}._fc-infinite-table-form ._fc-itf-sub{padding:5px 0 5px 10px}._fc-itf-sub ._fc-table-form{background-color:var(--fc-bg-color-1)}._fc-itf-sub ._fc-tf-table{border:0}._fc-itf-idx+._fc-itf-idx,._fc-itf-sub-idx+._fc-itf-head-idx{border-left:0}._fc-itf-head-required:before{color:#f56c6c;content:"*";margin-right:4px}._fc-table-form{color:var(--fc-text-color-2);overflow:auto}._fc-table-form .form-create .el-form-item{margin-bottom:1px}._fc-table-form .form-create .el-form-item.is-error{margin-bottom:22px}._fc-table-form .el-form-item__label,._fc-table-form .van-field__label{display:none!important}._fc-table-form .el-form-item__content{display:flex;margin-left:0!important;width:100%!important}._fc-tf-head-idx,._fc-tf-idx{font-weight:500;min-width:40px;text-align:center;width:40px}._fc-tf-btn,._fc-tf-edit{min-width:70px;text-align:center;width:70px}._fc-tf-btn .fc-icon{cursor:pointer}._fc-table-form._fc-disabled ._fc-tf-btn .fc-icon,._fc-table-form._fc-disabled>.el-button{cursor:not-allowed}._fc-tf-table{border:1px solid #ebeef5;border-bottom:0;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-table-form ._fc-tf-table>thead>tr>th{border:0;border-bottom:1px solid #ebeef5;font-weight:500;height:40px}._fc-table-form ._fc-tf-table>thead>tr>th+th{border-left:1px solid #ebeef5}._fc-table-form tr{min-height:50px}._fc-table-form ._fc-read-view{text-align:center;width:100%}._fc-table-form td{border:0;border-bottom:1px solid #ebeef5;box-sizing:border-box;min-height:50px;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:5px;position:relative}._fc-table-form td+td{border-left:1px solid #ebeef5}._fc-tf-table .el-cascader,._fc-tf-table .el-date-editor,._fc-tf-table .el-input-number,._fc-tf-table .el-select,._fc-tf-table .el-slider{width:100%}._fc-tf-head-required:before{color:#f56c6c;content:"*";margin-right:4px}._fc-dialog .el-dialog__headerbtn{align-items:center;color:var(--el-color-info);display:flex;justify-content:center}._fc-dialog .el-dialog__headerbtn:hover .fc-icon{color:var(--el-color-primary)}._fc-drawer .el-drawer__header{border-bottom:1px solid var(--fc-line-color-3);color:#333;font-size:15px;font-weight:600;margin-bottom:0;padding:14px 24px 14px 20px}._fc-drawer .el-drawer__body{padding:10px 24px 50px}._fc-drawer .el-drawer__close-btn{color:#909399;font-size:14px}._fc-drawer .el-drawer__footer{background:var(--fc-bg-color-1);bottom:0;box-shadow:0 -2px 4px #0000000d;left:0;padding:10px 0;position:absolute;right:0;text-align:center;width:100%;z-index:1}._fc-cell{display:inline-block}._fc-cell .el-cascader,._fc-cell .el-date-editor,._fc-cell .el-input-number,._fc-cell .el-select,._fc-cell .el-slider{width:100%}._fc-upload-preview{border-radius:5px;display:inline-block;height:120px;overflow:hidden;width:120px}@font-face{font-family:fc-icon;src:url(data:font/woff;base64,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) format("woff")}.fc-icon{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:fc-icon!important;font-size:16px;font-style:normal}.icon-up:before{content:"\\e697";display:inline-block;transform:rotate(180deg)}.icon-down:before{content:"\\e609"}.icon-alignitems-flexstart:before{content:"\\e67f";display:inline-block;transform:rotate(180deg)}.icon-align-center:before{content:"\\e6a5";display:inline-block;transform:rotate(90deg)}.icon-align-flexstart:before{content:"\\e6a4";display:inline-block;transform:rotate(90deg)}.icon-align-spacearound:before{content:"\\e670";display:inline-block;transform:rotate(-90deg)}.icon-align-spacebetween:before{content:"\\e695";display:inline-block;transform:rotate(-90deg)}.icon-align-stretch:before{content:"\\e6a7";display:inline-block;transform:rotate(-90deg)}.icon-align-flexend:before{content:"\\e6a4";display:inline-block;transform:rotate(-90deg)}.icon-justify-flexend:before{content:"\\e6a4";display:inline-block;transform:rotate(180deg)}.icon-direction-row:before{content:"\\e68b";display:inline-block;transform:rotate(180deg)}.icon-direction-column:before{content:"\\e68b";display:inline-block;transform:rotate(-90deg)}.icon-direction-columnreverse:before{content:"\\e68b";display:inline-block;transform:rotate(90deg)}.icon-arrow:before{content:"\\e697";display:inline-block;transform:rotate(180deg)}.icon-cell:before{content:"\\e654"}.icon-table:before{content:"\\eb0a"}.icon-next-step:before{content:"\\e6b4";display:inline-block;transform:rotateY(180deg)}.icon-grid:before{content:"\\e65c";display:inline-block;transform:rotate(90deg)}.icon-alignitems-stretch:before{content:"\\e67e"}.icon-alignitems-flexend:before{content:"\\e67f"}.icon-check:before{content:"\\e680"}.icon-auto:before{content:"\\e681"}.icon-config-event:before{content:"\\e66e"}.icon-calendar:before{content:"\\e683"}.icon-config-style:before{content:"\\e684"}.icon-copy:before{content:"\\e676"}.icon-config-advanced:before{content:"\\e686"}.icon-config-props:before{content:"\\e687"}.icon-delete-circle2:before{content:"\\e688"}.icon-delete-circle:before,.icon-delete2:before{content:"\\e689"}.icon-delete:before{content:"\\e68a"}.icon-direction-rowreverse:before{content:"\\e68b"}.icon-display-flex:before{content:"\\e68c"}.icon-dialog:before{content:"\\e66f"}.icon-drag:before{content:"\\e68e"}.icon-display-block:before{content:"\\e68f"}.icon-data:before{content:"\\e690"}.icon-edit2:before{content:"\\e691"}.icon-edit:before{content:"\\e692"}.icon-add-col:before{content:"\\e693"}.icon-display-inlineblock:before{content:"\\e694"}.icon-config-base:before{content:"\\e6bf"}.icon-config-validate:before{content:"\\e696"}.icon-down:before{content:"\\e697"}.icon-display-inline:before{content:"\\e698"}.icon-eye:before{content:"\\e699"}.icon-eye-close:before{content:"\\e69a"}.icon-import:before{content:"\\e6a6"}.icon-preview:before{content:"\\e69b"}.icon-flex-nowrap:before{content:"\\e69c"}.icon-folder:before{content:"\\e69d"}.icon-form-circle:before{content:"\\e69e"}.icon-flex-wrap:before{content:"\\e69f"}.icon-form:before{content:"\\e6a0"}.icon-form-item:before{content:"\\e6a1"}.icon-icon:before{content:"\\e6a2"}.icon-image:before{content:"\\e6a3"}.icon-justify-flexstart:before{content:"\\e6a4"}.icon-justify-center:before{content:"\\e6a5"}.icon-justify-spacearound:before{content:"\\e670"}.icon-justify-stretch:before{content:"\\e6a7"}.icon-link2:before{content:"\\e6a8"}.icon-justify-spacebetween:before{content:"\\e695"}.icon-minus:before{content:"\\e6aa"}.icon-menu2:before{content:"\\e6ab"}.icon-more:before{content:"\\e6ac"}.icon-menu:before{content:"\\e6ad"}.icon-language:before{content:"\\e6ae"}.icon-pad:before{content:"\\e6af"}.icon-mobile:before{content:"\\e6b0"}.icon-page-max:before{content:"\\e6b1"}.icon-move:before{content:"\\e6b2"}.icon-page-min:before{content:"\\e6b3"}.icon-pre-step:before{content:"\\e6b4"}.icon-pc:before{content:"\\e6b5"}.icon-page:before{content:"\\e6b6"}.icon-refresh:before{content:"\\e6b7"}.icon-radius:before{content:"\\e6b8"}.icon-save-filled:before{content:"\\e6b9"}.icon-question:before{content:"\\e6ba"}.icon-scroll:before{content:"\\e6bb"}.icon-script:before{content:"\\e6bc"}.icon-setting:before{content:"\\e6bd"}.icon-save-online:before,.icon-save:before{content:"\\e6be"}.icon-task-add:before{content:"\\e68d"}.icon-shadow:before{content:"\\e6c0"}.icon-variable:before{content:"\\e6c1"}.icon-yes:before{content:"\\e6c2"}.icon-shadow-inset:before{content:"\\e6c3"}.icon-date:before{content:"\\e642"}.icon-date-range:before{content:"\\e643"}.icon-collapse:before{content:"\\e644"}.icon-slider:before{content:"\\e665"}.icon-switch:before{content:"\\e646"}.icon-subform:before{content:"\\e647"}.icon-time-range:before{content:"\\e685"}.icon-tree-select:before{content:"\\e649"}.icon-value:before{content:"\\e64a"}.icon-table-form3:before{content:"\\e6a9"}.icon-alert:before{content:"\\e64c"}.icon-card:before{content:"\\e64d"}.icon-checkbox:before{content:"\\e64e"}.icon-cascader:before{content:"\\e64f"}.icon-button:before{content:"\\e650"}.icon-data-table:before{content:"\\e651"}.icon-group:before{content:"\\e652"}.icon-divider:before{content:"\\e653"}.icon-flex:before{content:"\\e654"}.icon-descriptions:before{content:"\\e655"}.icon-html:before{content:"\\e656"}.icon-editor:before{content:"\\e657"}.icon-input:before{content:"\\e658"}.icon-link:before{content:"\\e659"}.icon-password:before{content:"\\e65a"}.icon-radio:before{content:"\\e65b"}.icon-row:before{content:"\\e65c"}.icon-inline:before{content:"\\e65d"}.icon-rate:before{content:"\\e65e"}.icon-color:before{content:"\\e65f"}.icon-select:before{content:"\\e660"}.icon-json:before{content:"\\e661"}.icon-number:before{content:"\\e662"}.icon-space:before{content:"\\e664"}.icon-step-form:before{content:"\\e663"}.icon-table-form:before{content:"\\e666"}.icon-table-form2:before{content:"\\e667"}.icon-time:before{content:"\\e668"}.icon-span:before{content:"\\e669"}.icon-textarea:before{content:"\\e66a"}.icon-tooltip:before{content:"\\e66b"}.icon-slot:before{content:"\\e66c"}.icon-transfer:before{content:"\\e66d"}.icon-upload:before{content:"\\e673"}.icon-tag:before{content:"\\e671"}.icon-watermark:before{content:"\\e672"}.icon-tab:before{content:"\\e674"}.icon-tree:before{content:"\\e675"}.icon-table:before{content:"\\e677"}.icon-add-child:before{content:"\\e678"}.icon-add2:before{content:"\\e679"}.icon-add:before{content:"\\e67a"}.icon-alignitems-baseline:before{content:"\\e67b"}.icon-add-circle:before{content:"\\e67c"}.icon-alignitems-center:before{content:"\\e67d"}')),document.head.appendChild(e)}}catch(t){console.error("vite-plugin-css-injected-by-js",t)}})();
import { defineComponent as J, toRef as Z, ref as Dt, watch as q, computed as Re, createVNode as $, resolveComponent as O, mergeProps as ne, nextTick as ie, createTextVNode as me, markRaw as se, reactive as te, isVNode as cn, openBlock as R, createElementBlock as k, getCurrentInstance as wt, createElementVNode as oe, provide as tr, inject as nr, toRefs as Mt, onBeforeMount as rr, watchEffect as ir, onMounted as ar, onBeforeUnmount as or, onUpdated as ur, withDirectives as dn, createApp as sr, h as ue, resolveDirective as pn, createBlock as ee, withCtx as G, normalizeStyle as lr, Fragment as Ae, renderList as et, renderSlot as it, createCommentVNode as ge, toDisplayString as hn, shallowRef as Nt, resolveDynamicComponent as He, normalizeClass as jt, onUnmounted as mn, createSlots as fr } from "vue";
import { ElMessage as vn } from "element-plus";
/*!
 * @form-create/element-ui v3.2.14
 * (c) 2018-2024 xaboy
 * Github https://github.com/xaboy/form-create
 * Released under the MIT License.
 */
function Lt(t, n) {
  var e = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    n && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(t, i).enumerable;
    })), e.push.apply(e, r);
  }
  return e;
}
function C(t) {
  for (var n = 1; n < arguments.length; n++) {
    var e = arguments[n] != null ? arguments[n] : {};
    n % 2 ? Lt(Object(e), !0).forEach(function(r) {
      W(t, r, e[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : Lt(Object(e)).forEach(function(r) {
      Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(e, r));
    });
  }
  return t;
}
function M(t) {
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? M = function(n) {
    return typeof n;
  } : M = function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, M(t);
}
function cr(t, n) {
  if (!(t instanceof n))
    throw new TypeError("Cannot call a class as a function");
}
function W(t, n, e) {
  return n in t ? Object.defineProperty(t, n, {
    value: e,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[n] = e, t;
}
function dr(t, n) {
  if (typeof n != "function" && n !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(n && n.prototype, {
    constructor: {
      value: t,
      writable: !0,
      configurable: !0
    }
  }), n && Ct(t, n);
}
function at(t) {
  return at = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  }, at(t);
}
function Ct(t, n) {
  return Ct = Object.setPrototypeOf || function(r, i) {
    return r.__proto__ = i, r;
  }, Ct(t, n);
}
function pr() {
  if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == "function")
    return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    })), !0;
  } catch {
    return !1;
  }
}
function hr(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function mr(t, n) {
  if (n && (typeof n == "object" || typeof n == "function"))
    return n;
  if (n !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return hr(t);
}
function vr(t) {
  var n = pr();
  return function() {
    var r = at(t), i;
    if (n) {
      var a = at(this).constructor;
      i = Reflect.construct(r, arguments, a);
    } else
      i = r.apply(this, arguments);
    return mr(this, i);
  };
}
function j(t) {
  return gr(t) || yr(t) || br(t) || _r();
}
function gr(t) {
  if (Array.isArray(t))
    return Ft(t);
}
function yr(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null)
    return Array.from(t);
}
function br(t, n) {
  if (!!t) {
    if (typeof t == "string")
      return Ft(t, n);
    var e = Object.prototype.toString.call(t).slice(8, -1);
    if (e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set")
      return Array.from(t);
    if (e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))
      return Ft(t, n);
  }
}
function Ft(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, r = new Array(n); e < n; e++)
    r[e] = t[e];
  return r;
}
function _r() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function st(t, n) {
  return Object.keys(t).reduce(function(e, r) {
    return (!n || n.indexOf(r) === -1) && e.push(t[r]), e;
  }, []);
}
function ae(t) {
  return Array.isArray(t) ? t : [null, void 0, ""].indexOf(t) > -1 ? [] : [t];
}
var $r = "fcCheckbox", wr = J({
  name: $r,
  inheritAttrs: !1,
  props: {
    formCreateInject: Object,
    modelValue: {
      type: Array,
      default: function() {
        return [];
      }
    },
    type: String,
    options: Array,
    input: Boolean,
    inputValue: String
  },
  emits: ["update:modelValue", "fc.el"],
  setup: function(n, e) {
    var r = Z(n.formCreateInject, "options", []), i = Z(n, "options"), a = Z(n, "modelValue"), o = Z(n, "inputValue", ""), u = Dt(o.value), s = Z(n, "input", !1), f = function(h) {
      var m = j(ae(a.value)), y = m.indexOf(u.value);
      u.value = h, y > -1 && (m.splice(y, 1), m.push(h), c(m));
    };
    q(o, function(d) {
      if (!s.value) {
        u.value = d;
        return;
      }
      f(d);
    });
    var l = Re(function() {
      var d = r.value || [];
      return i.value && (d = i.value || []), Array.isArray(d) ? d : [];
    });
    q(a, function(d) {
      var h = null;
      if (!o.value && d != null && Array.isArray(d) && d.length > 0 && s.value) {
        var m = l.value.map(function(y) {
          return y.value;
        });
        d.forEach(function(y) {
          m.indexOf(y) === -1 && (h = y);
        });
      }
      h != null && (u.value = h);
    }, {
      immediate: !0
    });
    var c = function(h) {
      e.emit("update:modelValue", h);
    };
    return {
      options: l,
      value: a,
      onInput: c,
      updateCustomValue: f,
      makeInput: function(h) {
        if (!!s.value)
          return $(h, {
            value: u.value || void 0,
            label: u.value || void 0
          }, {
            default: function() {
              return [$(O("ElInput"), {
                size: "small",
                modelValue: u.value,
                "onUpdate:modelValue": f
              }, null)];
            }
          });
      }
    };
  },
  render: function() {
    var n, e, r = this, i = this.type === "button" ? "ElCheckboxButton" : "ElCheckbox", a = O(i);
    return $(O("ElCheckboxGroup"), ne(this.$attrs, {
      modelValue: this.value,
      "onUpdate:modelValue": this.onInput,
      ref: "el"
    }), C({
      default: function() {
        return [r.options.map(function(u, s) {
          var f = C({}, u), l = f.value, c = f.label;
          return delete f.value, delete f.label, $(a, ne(f, {
            label: l,
            value: l,
            key: i + s + "-" + l
          }), {
            default: function() {
              return [c || l || ""];
            }
          });
        }), (n = (e = r.$slots).default) === null || n === void 0 ? void 0 : n.call(e), r.makeInput(a)];
      }
    }, st(this.$slots, ["default"])));
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
});
function gn(t) {
  t = t || /* @__PURE__ */ new Map();
  var n = {
    $on: function(r, i) {
      var a = t.get(r), o = a && a.push(i);
      o || t.set(r, [i]);
    },
    $once: function(r, i) {
      i._once = !0, n.$on(r, i);
    },
    $off: function(r, i) {
      var a = t.get(r);
      a && a.splice(a.indexOf(i) >>> 0, 1);
    },
    $emit: function(r) {
      for (var i = arguments.length, a = new Array(i > 1 ? i - 1 : 0), o = 1; o < i; o++)
        a[o - 1] = arguments[o];
      (t.get(r) || []).slice().map(function(u) {
        u._once && (n.$off(r, u), delete u._once), u.apply(void 0, a);
      }), (t.get("*") || []).slice().map(function(u) {
        u(r, a);
      });
    }
  };
  return n;
}
function lt(t, n) {
  n === void 0 && (n = {});
  var e = n.insertAt;
  if (!(!t || typeof document > "u")) {
    var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
    i.type = "text/css", e === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = t : i.appendChild(document.createTextNode(t));
  }
}
var Cr = "._fc-frame ._fc-files img{display:inline-block;height:100%;vertical-align:top;width:100%}._fc-frame ._fc-upload-btn{border:1px dashed #c0ccda;cursor:pointer}._fc-frame._fc-disabled ._fc-upload-btn,._fc-frame._fc-disabled .el-button{color:#999;cursor:not-allowed!important}._fc-frame ._fc-upload-cover{background:rgba(0,0,0,.6);bottom:0;left:0;opacity:0;position:absolute;right:0;top:0;-webkit-transition:opacity .3s;-o-transition:opacity .3s;transition:opacity .3s}._fc-frame ._fc-upload-cover i{color:#fff;cursor:pointer;font-size:20px;margin:0 2px}._fc-frame ._fc-files:hover ._fc-upload-cover{opacity:1}._fc-frame .el-upload{display:block}._fc-frame ._fc-upload-icon{cursor:pointer}._fc-files,._fc-frame ._fc-upload-btn{background:#fff;border:1px solid #c0ccda;border-radius:4px;-webkit-box-shadow:2px 2px 5px rgba(0,0,0,.1);box-shadow:2px 2px 5px rgba(0,0,0,.1);-webkit-box-sizing:border-box;box-sizing:border-box;display:inline-block;height:58px;line-height:58px;margin-right:4px;overflow:hidden;position:relative;text-align:center;width:58px}";
lt(Cr);
var yn = {
  name: "IconCircleClose"
}, Fr = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, Or = /* @__PURE__ */ oe("path", {
  fill: "currentColor",
  d: "M466.752 512l-90.496-90.496a32 32 0 0145.248-45.248L512 466.752l90.496-90.496a32 32 0 1145.248 45.248L557.248 512l90.496 90.496a32 32 0 11-45.248 45.248L512 557.248l-90.496 90.496a32 32 0 01-45.248-45.248L466.752 512z"
}, null, -1), Vr = /* @__PURE__ */ oe("path", {
  fill: "currentColor",
  d: "M512 896a384 384 0 100-768 384 384 0 000 768zm0 64a448 448 0 110-896 448 448 0 010 896z"
}, null, -1), Sr = [Or, Vr];
function Er(t, n, e, r, i, a) {
  return R(), k("svg", Fr, Sr);
}
yn.render = Er;
var bn = {
  name: "IconDocument"
}, Rr = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, Ar = /* @__PURE__ */ oe("path", {
  fill: "currentColor",
  d: "M832 384H576V128H192v768h640V384zm-26.496-64L640 154.496V320h165.504zM160 64h480l256 256v608a32 32 0 01-32 32H160a32 32 0 01-32-32V96a32 32 0 0132-32zm160 448h384v64H320v-64zm0-192h160v64H320v-64zm0 384h384v64H320v-64z"
}, null, -1), Dr = [Ar];
function jr(t, n, e, r, i, a) {
  return R(), k("svg", Rr, Dr);
}
bn.render = jr;
var _n = {
  name: "IconDelete"
}, Ir = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, Pr = /* @__PURE__ */ oe("path", {
  fill: "currentColor",
  d: "M160 256H96a32 32 0 010-64h256V95.936a32 32 0 0132-32h256a32 32 0 0132 32V192h256a32 32 0 110 64h-64v672a32 32 0 01-32 32H192a32 32 0 01-32-32V256zm448-64v-64H416v64h192zM224 896h576V256H224v640zm192-128a32 32 0 01-32-32V416a32 32 0 0164 0v320a32 32 0 01-32 32zm192 0a32 32 0 01-32-32V416a32 32 0 0164 0v320a32 32 0 01-32 32z"
}, null, -1), kr = [Pr];
function Tr(t, n, e, r, i, a) {
  return R(), k("svg", Ir, kr);
}
_n.render = Tr;
var $n = {
  name: "IconView"
}, xr = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, Br = /* @__PURE__ */ oe("path", {
  fill: "currentColor",
  d: "M512 160c320 0 512 352 512 352S832 864 512 864 0 512 0 512s192-352 512-352zm0 64c-225.28 0-384.128 208.064-436.8 288 52.608 79.872 211.456 288 436.8 288 225.28 0 384.128-208.064 436.8-288-52.608-79.872-211.456-288-436.8-288zm0 64a224 224 0 110 448 224 224 0 010-448zm0 64a160.192 160.192 0 00-160 160c0 88.192 71.744 160 160 160s160-71.808 160-160-71.744-160-160-160z"
}, null, -1), Mr = [Br];
function Nr(t, n, e, r, i, a) {
  return R(), k("svg", xr, Mr);
}
$n.render = Nr;
var wn = {
  name: "IconFolderOpened"
}, Lr = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, Ur = /* @__PURE__ */ oe("path", {
  fill: "currentColor",
  d: "M878.08 448H241.92l-96 384h636.16l96-384zM832 384v-64H485.76L357.504 192H128v448l57.92-231.744A32 32 0 01216.96 384H832zm-24.96 512H96a32 32 0 01-32-32V160a32 32 0 0132-32h287.872l128.384 128H864a32 32 0 0132 32v96h23.04a32 32 0 0131.04 39.744l-112 448A32 32 0 01807.04 896z"
}, null, -1), Hr = [Ur];
function zr(t, n, e, r, i, a) {
  return R(), k("svg", Lr, Hr);
}
wn.render = zr;
function Ut(t) {
  return typeof t == "function" || Object.prototype.toString.call(t) === "[object Object]" && !cn(t);
}
var Gr = "fcFrame", Jr = J({
  name: Gr,
  props: {
    type: {
      type: String,
      default: "input"
    },
    field: String,
    helper: {
      type: Boolean,
      default: !0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    src: {
      type: String,
      required: !0
    },
    icon: {
      type: String,
      default: "IconFolderOpened"
    },
    width: {
      type: String,
      default: "500px"
    },
    height: {
      type: String,
      default: "370px"
    },
    maxLength: {
      type: Number,
      default: 0
    },
    okBtnText: {
      type: String,
      default: "\u786E\u5B9A"
    },
    closeBtnText: {
      type: String,
      default: "\u5173\u95ED"
    },
    modalTitle: String,
    handleIcon: {
      type: [String, Boolean],
      default: void 0
    },
    title: String,
    allowRemove: {
      type: Boolean,
      default: !0
    },
    onOpen: {
      type: Function,
      default: function() {
      }
    },
    onOk: {
      type: Function,
      default: function() {
      }
    },
    onCancel: {
      type: Function,
      default: function() {
      }
    },
    onLoad: {
      type: Function,
      default: function() {
      }
    },
    onBeforeRemove: {
      type: Function,
      default: function() {
      }
    },
    onRemove: {
      type: Function,
      default: function() {
      }
    },
    onHandle: Function,
    modal: {
      type: Object,
      default: function() {
        return {};
      }
    },
    srcKey: [String, Number],
    modelValue: [Array, String, Number, Object],
    previewMask: void 0,
    footer: {
      type: Boolean,
      default: !0
    },
    reload: {
      type: Boolean,
      default: !0
    },
    closeBtn: {
      type: Boolean,
      default: !0
    },
    okBtn: {
      type: Boolean,
      default: !0
    },
    formCreateInject: Object
  },
  emits: ["update:modelValue", "change"],
  components: {
    IconFolderOpened: wn,
    IconView: $n
  },
  data: function() {
    return {
      fileList: ae(this.modelValue),
      previewVisible: !1,
      frameVisible: !1,
      previewImage: "",
      bus: new gn()
    };
  },
  watch: {
    modelValue: function(n) {
      this.fileList = ae(n);
    }
  },
  methods: {
    close: function() {
      this.closeModel(!0);
    },
    closeModel: function(n) {
      this.bus.$emit(n ? "$close" : "$ok"), this.reload && (this.bus.$off("$ok"), this.bus.$off("$close")), this.frameVisible = !1;
    },
    handleCancel: function() {
      this.previewVisible = !1;
    },
    showModel: function() {
      this.disabled || this.onOpen() === !1 || (this.frameVisible = !0);
    },
    input: function() {
      var n = this.fileList, e = this.maxLength === 1 ? n[0] || "" : n;
      this.$emit("update:modelValue", e), this.$emit("change", e);
    },
    makeInput: function() {
      var n = this;
      return $(O("ElInput"), ne({
        type: "text",
        modelValue: this.fileList.map(function(e) {
          return n.getSrc(e);
        }).toString(),
        readonly: !0
      }, {
        key: 1
      }), {
        append: function() {
          return $(O("ElButton"), {
            icon: O(n.icon),
            onClick: function() {
              return n.showModel();
            }
          }, null);
        },
        suffix: function() {
          return n.fileList.length && !n.disabled ? $(O("ElIcon"), {
            class: "el-input__icon _fc-upload-icon",
            onClick: function() {
              n.fileList = [], n.input();
            }
          }, {
            default: function() {
              return [$(yn, null, null)];
            }
          }) : null;
        }
      });
    },
    makeGroup: function(n) {
      return (!this.maxLength || this.fileList.length < this.maxLength) && n.push(this.makeBtn()), $("div", {
        key: 2
      }, [n]);
    },
    makeItem: function(n, e) {
      return $("div", {
        class: "_fc-files",
        key: "3" + n
      }, [e]);
    },
    valid: function(n) {
      var e = this.formCreateInject.field || this.field;
      if (e && n !== e)
        throw new Error("[frame]\u65E0\u6548\u7684\u5B57\u6BB5\u503C");
    },
    makeIcons: function(n, e) {
      if (this.handleIcon !== !1 || this.allowRemove === !0) {
        var r = [];
        return (this.type !== "file" && this.handleIcon !== !1 || this.type === "file" && this.handleIcon) && r.push(this.makeHandleIcon(n, e)), this.allowRemove && r.push(this.makeRemoveIcon(n, e)), $("div", {
          class: "_fc-upload-cover",
          key: 4
        }, [r]);
      }
    },
    makeHandleIcon: function(n, e) {
      var r = this, i = O(this.handleIcon === !0 || this.handleIcon === void 0 ? "icon-view" : this.handleIcon);
      return $(O("ElIcon"), {
        onClick: function() {
          return r.handleClick(n);
        },
        key: "5" + e
      }, {
        default: function() {
          return [$(i, null, null)];
        }
      });
    },
    makeRemoveIcon: function(n, e) {
      var r = this;
      return $(O("ElIcon"), {
        onClick: function() {
          return r.handleRemove(n);
        },
        key: "6" + e
      }, {
        default: function() {
          return [$(_n, null, null)];
        }
      });
    },
    makeFiles: function() {
      var n = this;
      return this.makeGroup(this.fileList.map(function(e, r) {
        return n.makeItem(r, [$(O("ElIcon"), {
          onClick: function() {
            return n.handleClick(e);
          }
        }, {
          default: function() {
            return [$(bn, null, null)];
          }
        }), n.makeIcons(e, r)]);
      }));
    },
    makeImages: function() {
      var n = this;
      return this.makeGroup(this.fileList.map(function(e, r) {
        return n.makeItem(r, [$("img", {
          src: n.getSrc(e)
        }, null), n.makeIcons(e, r)]);
      }));
    },
    makeBtn: function() {
      var n = this, e = O(this.icon);
      return $("div", {
        class: "_fc-upload-btn",
        onClick: function() {
          return n.showModel();
        },
        key: 7
      }, [$(O("ElIcon"), null, {
        default: function() {
          return [$(e, null, null)];
        }
      })]);
    },
    handleClick: function(n) {
      if (this.onHandle)
        return this.onHandle(n);
      this.previewImage = this.getSrc(n), this.previewVisible = !0;
    },
    handleRemove: function(n) {
      this.disabled || this.onBeforeRemove(n) !== !1 && (this.fileList.splice(this.fileList.indexOf(n), 1), this.input(), this.onRemove(n));
    },
    getSrc: function(n) {
      return this.srcKey ? n[this.srcKey] : n;
    },
    frameLoad: function(n) {
      var e = this;
      this.onLoad(n);
      try {
        this.helper === !0 && (n.form_create_helper = {
          api: this.formCreateInject.api,
          close: function(i) {
            e.valid(i), e.closeModel();
          },
          set: function(i, a) {
            e.valid(i), !e.disabled && e.$emit("update:modelValue", a);
          },
          get: function(i) {
            return e.valid(i), e.modelValue;
          },
          onOk: function(i) {
            return e.bus.$on("$ok", i);
          },
          onClose: function(i) {
            return e.bus.$on("$close", i);
          }
        });
      } catch (r) {
        console.error(r);
      }
    },
    makeFooter: function() {
      var n = this, e = this.$props, r = e.okBtnText, i = e.closeBtnText, a = e.closeBtn, o = e.okBtn, u = e.footer;
      if (!!u)
        return $("div", null, [a ? $(O("ElButton"), {
          onClick: function() {
            return n.onCancel() !== !1 && (n.frameVisible = !1);
          }
        }, Ut(i) ? i : {
          default: function() {
            return [i];
          }
        }) : null, o ? $(O("ElButton"), {
          type: "primary",
          onClick: function() {
            return n.onOk() !== !1 && n.closeModel();
          }
        }, Ut(r) ? r : {
          default: function() {
            return [r];
          }
        }) : null]);
    }
  },
  render: function() {
    var n = this, e = this.type, r;
    e === "input" ? r = this.makeInput() : e === "image" ? r = this.makeImages() : r = this.makeFiles();
    var i = this.$props, a = i.width, o = a === void 0 ? "30%" : a, u = i.height, s = i.src, f = i.title, l = i.modalTitle;
    return ie(function() {
      n.$refs.frame && n.frameLoad(n.$refs.frame.contentWindow || {});
    }), $("div", {
      class: {
        "_fc-frame": !0,
        "_fc-disabled": this.disabled
      }
    }, [r, $(O("ElDialog"), {
      appendToBody: !0,
      modal: this.previewMask,
      title: l,
      modelValue: this.previewVisible,
      onClose: this.handleCancel
    }, {
      default: function() {
        return [$("img", {
          style: "width: 100%",
          src: n.previewImage
        }, null)];
      }
    }), $(O("ElDialog"), ne({
      appendToBody: !0
    }, C({
      width: o,
      title: f
    }, this.modal), {
      modelValue: this.frameVisible,
      onClose: function() {
        return n.closeModel(!0);
      }
    }), {
      default: function() {
        return [n.frameVisible || !n.reload ? $("iframe", {
          ref: "frame",
          src: s,
          frameBorder: "0",
          style: {
            height: u,
            border: "0 none",
            width: "100%"
          }
        }, null) : null];
      },
      footer: function() {
        return n.makeFooter();
      }
    })]);
  },
  beforeMount: function() {
    var n = this.formCreateInject, e = n.name, r = n.field, i = n.api;
    e && i.on("fc:closeModal:" + e, this.close), r && i.on("fc:closeModal:" + r, this.close);
  },
  beforeUnmount: function() {
    var n = this.formCreateInject, e = n.name, r = n.field, i = n.api;
    e && i.off("fc:closeModal:" + e, this.close), r && i.off("fc:closeModal:" + r, this.close);
  }
}), Yr = "fcRadio", qr = J({
  name: Yr,
  inheritAttrs: !1,
  props: {
    formCreateInject: Object,
    modelValue: {
      type: [String, Number, Boolean],
      default: ""
    },
    options: Array,
    type: String,
    input: Boolean,
    inputValue: String
  },
  emits: ["update:modelValue", "fc.el"],
  setup: function(n, e) {
    var r = Z(n.formCreateInject, "options", []), i = Z(n, "options"), a = Z(n, "modelValue"), o = Z(n, "inputValue", ""), u = Dt(o.value), s = Z(n, "input", !1);
    q(o, function(d) {
      if (!s.value) {
        u.value = d;
        return;
      }
      c(d);
    });
    var f = Re(function() {
      var d = r.value || [];
      return i.value && (d = i.value || []), Array.isArray(d) ? d : [];
    });
    q(a, function(d) {
      var h = !1;
      !o.value && d != null && s.value && (h = f.value.map(function(m) {
        return m.value;
      }).indexOf(d) === -1), h && (u.value = d);
    }, {
      immediate: !0
    });
    var l = function(h) {
      e.emit("update:modelValue", h);
    }, c = function(h) {
      var m = u.value;
      u.value = h, a.value === m && l(h);
    };
    return {
      options: f,
      value: a,
      onInput: l,
      updateCustomValue: c,
      customValue: u,
      makeInput: function(h) {
        if (!!s.value)
          return $(h, {
            checked: !1,
            value: u.value || void 0,
            label: u.value || void 0
          }, {
            default: function() {
              return [$(O("ElInput"), {
                size: "small",
                modelValue: u.value,
                "onUpdate:modelValue": c
              }, null)];
            }
          });
      }
    };
  },
  render: function() {
    var n, e, r = this, i = this.type === "button" ? "ElRadioButton" : "ElRadio", a = O(i);
    return $(O("ElRadioGroup"), ne(this.$attrs, {
      modelValue: this.value,
      "onUpdate:modelValue": this.onInput,
      ref: "el"
    }), C({
      default: function() {
        return [r.options.map(function(u, s) {
          var f = C({}, u), l = f.value, c = f.label;
          return delete f.value, delete f.label, $(a, ne(f, {
            label: l,
            value: l,
            key: i + s + "-" + l
          }), {
            default: function() {
              return [c || l || ""];
            }
          });
        }), (n = (e = r.$slots).default) === null || n === void 0 ? void 0 : n.call(e), r.makeInput(a)];
      }
    }, st(this.$slots, ["default"])));
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
}), g = {
  type: function(n, e) {
    return Object.prototype.toString.call(n) === "[object " + e + "]";
  },
  Undef: function(n) {
    return n == null;
  },
  Element: function(n) {
    return M(n) === "object" && n !== null && n.nodeType === 1 && !g.Object(n);
  },
  trueArray: function(n) {
    return Array.isArray(n) && n.length > 0;
  },
  Function: function(n) {
    var e = this.getType(n);
    return e === "Function" || e === "AsyncFunction";
  },
  getType: function(n) {
    var e = Object.prototype.toString.call(n);
    return /^\[object (.*)\]$/.exec(e)[1];
  },
  empty: function(n) {
    return n == null || Array.isArray(n) && Array.isArray(n) && !n.length ? !0 : typeof n == "string" && !n;
  }
};
["Date", "Object", "String", "Boolean", "Array", "Number"].forEach(function(t) {
  g[t] = function(n) {
    return g.type(n, t);
  };
});
function N(t, n) {
  return {}.hasOwnProperty.call(t, n);
}
var Wr = "fcSelect", Kr = J({
  name: Wr,
  inheritAttrs: !1,
  props: {
    formCreateInject: Object,
    modelValue: {
      type: [Array, String, Number, Boolean, Object],
      default: void 0
    },
    type: String
  },
  emits: ["update:modelValue", "fc.el"],
  setup: function(n) {
    var e = Z(n.formCreateInject, "options", []), r = Z(n, "modelValue"), i = function() {
      return Array.isArray(e.value) ? e.value : [];
    };
    return {
      options: i,
      value: r
    };
  },
  render: function() {
    var n = this, e, r, i = function(s, f) {
      return $(O("ElOption"), ne(s, {
        key: "" + f + "-" + s.value
      }), null);
    }, a = function(s, f) {
      return $(O("ElOptionGroup"), {
        label: s.label,
        key: "" + f + "-" + s.label
      }, {
        default: function() {
          return [g.trueArray(s.options) && s.options.map(function(c, d) {
            return i(c, d);
          })];
        }
      });
    }, o = this.options();
    return $(O("ElSelect"), ne(this.$attrs, {
      modelValue: this.value,
      "onUpdate:modelValue": function(s) {
        return n.$emit("update:modelValue", s);
      },
      ref: "el"
    }), C({
      default: function() {
        return [o.map(function(s, f) {
          return N(s || "", "options") ? a(s, f) : i(s, f);
        }), (e = (r = n.$slots).default) === null || e === void 0 ? void 0 : e.call(r)];
      }
    }, st(this.$slots, ["default"])));
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
}), Xr = "fcTree", Qr = J({
  name: Xr,
  inheritAttrs: !1,
  formCreateParser: {
    mergeProp: function(n) {
      var e = n.prop.props;
      e.nodeKey || (e.nodeKey = "id"), e.props || (e.props = {
        label: "title"
      });
    }
  },
  props: {
    type: String,
    modelValue: {
      type: [Array, String, Number],
      default: function() {
        return [];
      }
    }
  },
  emits: ["update:modelValue", "fc.el"],
  watch: {
    modelValue: function() {
      this.setValue();
    }
  },
  methods: {
    updateValue: function() {
      if (!!this.$refs.tree) {
        var n;
        this.type === "selected" ? n = this.$refs.tree.getCurrentKey() : n = this.$refs.tree.getCheckedKeys(), this.$emit("update:modelValue", n);
      }
    },
    setValue: function() {
      if (!!this.$refs.tree) {
        var n = this.type;
        n === "selected" ? this.$refs.tree.setCurrentKey(this.modelValue) : this.$refs.tree.setCheckedKeys(ae(this.modelValue));
      }
    }
  },
  render: function() {
    return $(O("ElTree"), ne(this.$attrs, {
      ref: "tree",
      onCheck: this.updateValue,
      onNodeClick: this.updateValue
    }), this.$slots);
  },
  mounted: function() {
    this.setValue(), this.$emit("fc.el", this.$refs.tree);
  }
}), Zr = "._fc-upload{width:100%}._fc-exceed .el-upload{display:none}.el-upload-list.is-disabled .el-upload{cursor:not-allowed!important}";
lt(Zr);
var Cn = {
  name: "IconUpload"
}, ei = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, ti = /* @__PURE__ */ oe("path", {
  fill: "currentColor",
  d: "M160 832h704a32 32 0 110 64H160a32 32 0 110-64zm384-578.304V704h-64V247.296L237.248 490.048 192 444.8 508.8 128l316.8 316.8-45.312 45.248L544 253.696z"
}, null, -1), ni = [ti];
function ri(t, n, e, r, i, a) {
  return R(), k("svg", ei, ni);
}
Cn.render = ri;
function Ht(t, n) {
  return M(t) === "object" ? t : {
    url: t,
    is_string: !0,
    name: ii(t),
    uid: n
  };
}
function zt(t) {
  return C(C({}, t), {}, {
    file: t,
    value: t
  });
}
function ii(t) {
  return ("" + t).split("/").pop();
}
var ai = "fcUpload", oi = J({
  name: ai,
  inheritAttrs: !1,
  formCreateParser: {
    toFormValue: function(n) {
      return ae(n);
    },
    toValue: function(n, e) {
      return e.prop.props.limit === 1 ? n[0] || "" : n;
    }
  },
  props: {
    previewMask: void 0,
    onPreview: Function,
    modalTitle: String,
    listType: String,
    modelValue: [Array, String]
  },
  emits: ["update:modelValue", "change", "remove", "fc.el"],
  data: function() {
    return {
      previewVisible: !1,
      previewImage: "",
      fileList: []
    };
  },
  created: function() {
    this.fileList = ae(this.modelValue).map(Ht).map(zt);
  },
  watch: {
    modelValue: function(n) {
      this.fileList = ae(n).map(Ht).map(zt);
    }
  },
  methods: {
    handlePreview: function(n) {
      this.onPreview ? this.onPreview.apply(this, arguments) : this.listType === "text" ? window.open(n.url) : (this.previewImage = n.url, this.previewVisible = !0);
    },
    update: function(n) {
      var e = n.map(function(r) {
        return r.is_string ? r.url : r.value || r.url;
      }).filter(function(r) {
        return r !== void 0 && r.indexOf("blob:") !== 0;
      });
      this.$emit("update:modelValue", e);
    },
    handleCancel: function() {
      this.previewVisible = !1;
    },
    handleChange: function(n, e) {
      this.$emit.apply(this, ["change"].concat(Array.prototype.slice.call(arguments))), n.status === "success" && this.update(e);
    },
    handleRemove: function(n, e) {
      this.$emit.apply(this, ["remove"].concat(Array.prototype.slice.call(arguments))), this.update(e);
    }
  },
  render: function() {
    var n, e, r = this, i = ae(this.modelValue).length;
    return $("div", {
      class: "_fc-upload"
    }, [$(O("ElUpload"), ne({
      key: i
    }, this.$attrs, {
      listType: this.listType || "picture-card",
      class: {
        "_fc-exceed": this.$attrs.limit ? this.$attrs.limit <= i : !1
      },
      onPreview: this.handlePreview,
      onChange: this.handleChange,
      onRemove: this.handleRemove,
      fileList: this.fileList,
      ref: "upload"
    }), C({
      default: function() {
        return [((n = (e = r.$slots).default) === null || n === void 0 ? void 0 : n.call(e)) || (["text", "picture"].indexOf(r.listType) === -1 ? $(O("ElIcon"), null, {
          default: function() {
            return [$(Cn, null, null)];
          }
        }) : $(O("ElButton"), {
          type: "primary"
        }, {
          default: function() {
            return [me("\u70B9\u51FB\u4E0A\u4F20")];
          }
        }))];
      }
    }, st(this.$slots, ["default"]))), $(O("ElDialog"), {
      appendToBody: !0,
      modal: this.previewMask,
      title: this.modalTitle,
      modelValue: this.previewVisible,
      onClose: this.handleCancel
    }, {
      default: function() {
        return [$("img", {
          style: "width: 100%",
          src: r.previewImage
        }, null)];
      }
    })]);
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.upload);
  }
});
function fe(t, n, e) {
  t[n] = e;
}
function ke(t, n) {
  delete t[n];
}
function qe(t) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, e = arguments.length > 2 ? arguments[2] : void 0, r = !1;
  for (var i in n)
    if (Object.prototype.hasOwnProperty.call(n, i)) {
      var a = n[i];
      if ((r = Array.isArray(a)) || g.Object(a)) {
        var o = t[i] === void 0;
        if (r)
          r = !1, o && fe(t, i, []);
        else if (a._clone && e !== void 0)
          if (e)
            a = a.getRule(), o && fe(t, i, {});
          else {
            fe(t, i, a._clone());
            continue;
          }
        else
          o && fe(t, i, {});
        t[i] = qe(t[i], a, e);
      } else
        fe(t, i, a), g.Undef(a) || (g.Undef(a.__json) || (t[i].__json = a.__json), g.Undef(a.__origin) || (t[i].__origin = a.__origin));
    }
  return e !== void 0 && Array.isArray(t) ? t.filter(function(u) {
    return !u || !u.__ctrl;
  }) : t;
}
function de(t) {
  return qe({}, {
    value: t
  }).value;
}
var ui = Object.assign || function(t) {
  for (var n, e = 1; e < arguments.length; e++)
    for (var r in n = arguments[e], n)
      Object.prototype.hasOwnProperty.call(n, r) && fe(t, r, n[r]);
  return t;
};
function V() {
  return ui.apply(this, arguments);
}
function Ot(t) {
  return M(t) !== "object" || t === null ? t : t instanceof Array ? j(t) : C({}, t);
}
var si = '._fc-group{display:flex;flex-direction:column;justify-content:center;min-height:38px;width:100%}._fc-group-disabled ._fc-group-add,._fc-group-disabled ._fc-group-btn{cursor:not-allowed}._fc-group-handle{background-color:#fff;border:1px dashed #d9d9d9;border-radius:15px;bottom:-15px;display:flex;flex-direction:row;padding:3px 8px;position:absolute;right:30px}._fc-group-btn{cursor:pointer}._fc-group-idx{align-items:center;background:#eee;border-radius:15px;bottom:-15px;display:flex;font-weight:700;height:30px;justify-content:center;left:10px;position:absolute;width:30px}._fc-group-handle ._fc-group-btn+._fc-group-btn{margin-left:7px}._fc-group-container{border:1px dashed #d9d9d9;border-radius:5px;display:flex;flex-direction:column;margin:5px 5px 25px;padding:20px 20px 25px;position:relative}._fc-group-arrow{height:20px;position:relative;width:20px}._fc-group-arrow:before{border-left:2px solid #999;border-top:2px solid #999;content:"";height:9px;left:5px;position:absolute;top:8px;transform:rotate(45deg);width:9px}._fc-group-arrow._fc-group-down{transform:rotate(180deg)}._fc-group-plus-minus{cursor:pointer;height:20px;position:relative;width:20px}._fc-group-plus-minus:after,._fc-group-plus-minus:before{background-color:#409eff;content:"";height:2px;left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:60%}._fc-group-plus-minus:before{transform:translate(-50%,-50%) rotate(90deg)}._fc-group-plus-minus._fc-group-minus:before{display:none}._fc-group-plus-minus._fc-group-minus:after{background-color:#f56c6c}._fc-group-add{border:1px solid rgba(64,158,255,.5);border-radius:15px;cursor:pointer;height:25px;width:25px}._fc-group-add._fc-group-plus-minus:after,._fc-group-add._fc-group-plus-minus:before{width:50%}';
lt(si);
var li = "fcGroup", fi = J({
  name: li,
  props: {
    field: String,
    rule: Array,
    expand: Number,
    options: Object,
    button: {
      type: Boolean,
      default: !0
    },
    max: {
      type: Number,
      default: 0
    },
    min: {
      type: Number,
      default: 0
    },
    modelValue: {
      type: Array,
      default: function() {
        return [];
      }
    },
    defaultValue: Object,
    sortBtn: {
      type: Boolean,
      default: !0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    syncDisabled: {
      type: Boolean,
      default: !0
    },
    onBeforeRemove: {
      type: Function,
      default: function() {
      }
    },
    onBeforeAdd: {
      type: Function,
      default: function() {
      }
    },
    formCreateInject: Object,
    parse: Function
  },
  data: function() {
    return {
      len: 0,
      cacheRule: {},
      cacheValue: {},
      sort: [],
      form: se(this.formCreateInject.form.$form())
    };
  },
  emits: ["update:modelValue", "change", "itemMounted", "remove", "add"],
  watch: {
    rule: {
      handler: function(n, e) {
        var r = this;
        Object.keys(this.cacheRule).forEach(function(i) {
          var a = r.cacheRule[i];
          if (a.$f) {
            var o = a.$f.formData();
            if (n === e)
              a.$f.deferSyncValue(function() {
                qe(a.rule, n), a.$f.setValue(o);
              }, !0);
            else {
              var u = a.$f.formData();
              a.$f.once("reloading", function() {
                a.$f.setValue(u);
              }), a.rule = de(n);
            }
          }
        });
      },
      deep: !0
    },
    expand: function(n) {
      var e = n - this.modelValue.length;
      e > 0 && this.expandRule(e);
    },
    modelValue: {
      handler: function(n) {
        var e = this;
        n = n || [];
        var r = this.sort, i = r.length, a = i - n.length;
        if (a < 0) {
          for (var o = a; o < 0; o++)
            this.addRule(n.length + o, !0);
          for (var u = 0; u < i; u++)
            this.setValue(r[u], n[u]);
        } else {
          if (a > 0)
            for (var s = 0; s < a; s++)
              this.removeRule(r[i - s - 1]);
          n.forEach(function(f, l) {
            e.setValue(r[l], n[l]);
          });
        }
      },
      deep: !0
    }
  },
  methods: {
    _value: function(n) {
      return n && N(n, this.field) ? n[this.field] : n;
    },
    cache: function(n, e) {
      this.cacheValue[n] = JSON.stringify(e);
    },
    input: function(n) {
      this.$emit("update:modelValue", n), this.$emit("change", n);
    },
    formData: function(n, e) {
      var r = this, i = this.cacheRule, a = this.sort;
      if (a.filter(function(u) {
        return i[u].$f;
      }).length === a.length) {
        var o = a.map(function(u) {
          var s = n === u ? e : C({}, r.cacheRule[u].$f.form), f = r.field ? s[r.field] || null : s;
          return r.cache(u, f), f;
        });
        this.input(o);
      }
    },
    setValue: function(n, e) {
      var r = this.field;
      r && (e = W({}, r, this._value(e))), this.cacheValue[n] !== JSON.stringify(r ? e[r] : e) && this.cache(n, e);
    },
    addRule: function(n, e) {
      var r = this, i = this.formCreateInject.form.copyRules(this.rule || []), a = this.options ? C({}, this.options) : {
        submitBtn: !1,
        resetBtn: !1
      };
      if (this.defaultValue) {
        a.formData || (a.formData = {});
        var o = de(this.defaultValue);
        V(a.formData, this.field ? W({}, this.field, o) : o);
      }
      this.parse && this.parse({
        rule: i,
        options: a,
        index: this.sort.length
      }), this.cacheRule[++this.len] = {
        rule: i,
        options: a
      }, e && ie(function() {
        return r.$emit("add", i, Object.keys(r.cacheRule).length - 1);
      });
    },
    add$f: function(n, e, r) {
      var i = this;
      this.cacheRule[e].$f = r, ie(function() {
        i.$emit("itemMounted", r, Object.keys(i.cacheRule).indexOf(e));
      });
    },
    removeRule: function(n, e) {
      var r = this, i = Object.keys(this.cacheRule).indexOf(n);
      delete this.cacheRule[n], delete this.cacheValue[n], e && ie(function() {
        return r.$emit("remove", i);
      });
    },
    add: function(n) {
      if (!(this.disabled || this.onBeforeAdd(this.modelValue) === !1)) {
        var e = j(this.modelValue);
        e.push(this.defaultValue ? de(this.defaultValue) : this.field ? null : {}), this.input(e);
      }
    },
    del: function(n, e) {
      if (!(this.disabled || this.onBeforeRemove(this.modelValue, n) === !1)) {
        this.removeRule(e, !0);
        var r = j(this.modelValue);
        r.splice(n, 1), this.input(r);
      }
    },
    addIcon: function(n) {
      return $("div", {
        class: "_fc-group-btn _fc-group-plus-minus",
        onClick: this.add
      }, null);
    },
    delIcon: function(n, e) {
      var r = this;
      return $("div", {
        class: "_fc-group-btn _fc-group-plus-minus _fc-group-minus",
        onClick: function() {
          return r.del(n, e);
        }
      }, null);
    },
    sortUpIcon: function(n) {
      var e = this;
      return $("div", {
        class: "_fc-group-btn _fc-group-arrow _fc-group-up",
        onClick: function() {
          return e.changeSort(n, -1);
        }
      }, null);
    },
    sortDownIcon: function(n) {
      var e = this;
      return $("div", {
        class: "_fc-group-btn _fc-group-arrow _fc-group-down",
        onClick: function() {
          return e.changeSort(n, 1);
        }
      }, null);
    },
    changeSort: function(n, e) {
      var r = this, i = this.sort[n];
      this.sort[n] = this.sort[n + e], this.sort[n + e] = i, this.formCreateInject.subForm(this.sort.map(function(a) {
        return r.cacheRule[a].$f;
      })), this.formData(0);
    },
    makeIcon: function(n, e, r) {
      var i = this;
      if (this.$slots.button)
        return this.$slots.button({
          total: n,
          index: e,
          vm: this,
          key: r,
          del: function() {
            return i.del(e, r);
          },
          add: this.add
        });
      var a = [];
      return (!this.max || n < this.max) && n === e + 1 && a.push(this.addIcon(r)), n > this.min && a.push(this.delIcon(e, r)), this.sortBtn && e && a.push(this.sortUpIcon(e)), this.sortBtn && e !== n - 1 && a.push(this.sortDownIcon(e)), a;
    },
    emitEvent: function(n, e, r, i) {
      this.$emit.apply(this, [n].concat(j(e), [this.cacheRule[i].$f, r]));
    },
    expandRule: function(n) {
      for (var e = 0; e < n; e++)
        this.addRule(e);
    }
  },
  created: function() {
    var n = this;
    q(function() {
      return C({}, n.cacheRule);
    }, function(i) {
      n.sort = Object.keys(i);
    }, {
      immediate: !0
    });
    for (var e = (this.expand || 0) - this.modelValue.length, r = 0; r < this.modelValue.length; r++)
      this.addRule(r);
    e > 0 && this.expandRule(e);
  },
  render: function() {
    var n = this, e = this.sort, r = this.button, i = this.form, a = this.disabled, o = e.length === 0 ? this.$slots.default ? this.$slots.default({
      vm: this,
      add: this.add
    }) : $("div", {
      key: "a_def",
      class: "_fc-group-plus-minus _fc-group-add fc-clock",
      onClick: this.add
    }, null) : e.map(function(u, s) {
      var f = n.cacheRule[u], l = f.rule, c = f.options, d = r && !a ? n.makeIcon(e.length, s, u) : [];
      return $("div", {
        class: "_fc-group-container",
        key: u
      }, [$(i, ne({
        key: u
      }, {
        disabled: a,
        "onUpdate:modelValue": function(m) {
          return n.formData(u, m);
        },
        "onEmit-event": function(m) {
          for (var y = arguments.length, w = new Array(y > 1 ? y - 1 : 0), D = 1; D < y; D++)
            w[D - 1] = arguments[D];
          return n.emitEvent(m, w, s, u);
        },
        "onUpdate:api": function(m) {
          return n.add$f(s, u, m);
        },
        inFor: !0,
        modelValue: n.field ? W({}, n.field, n._value(n.modelValue[s])) : n.modelValue[s],
        rule: l,
        option: c,
        extendOption: !0
      }), null), $("div", {
        class: "_fc-group-idx"
      }, [s + 1]), d.length ? $("div", {
        class: "_fc-group-handle fc-clock"
      }, [d]) : null]);
    });
    return $("div", {
      key: "con",
      class: "_fc-group " + (a ? "_fc-group-disabled" : "")
    }, [o]);
  }
}), ci = "fcSubForm", di = J({
  name: ci,
  props: {
    rule: Array,
    options: {
      type: Object,
      default: function() {
        return te({
          submitBtn: !1,
          resetBtn: !1
        });
      }
    },
    modelValue: {
      type: Object,
      default: function() {
        return {};
      }
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    syncDisabled: {
      type: Boolean,
      default: !0
    },
    formCreateInject: Object
  },
  data: function() {
    return {
      cacheValue: {},
      subApi: {},
      form: se(this.formCreateInject.form.$form())
    };
  },
  emits: ["fc:subform", "update:modelValue", "change", "itemMounted"],
  watch: {
    modelValue: function(n) {
      this.setValue(n);
    }
  },
  methods: {
    formData: function(n) {
      this.cacheValue = JSON.stringify(n), this.$emit("update:modelValue", n), this.$emit("change", n);
    },
    setValue: function(n) {
      var e = JSON.stringify(n);
      this.cacheValue !== e && (this.cacheValue = e, this.subApi.coverValue(n || {}));
    },
    add$f: function(n) {
      var e = this;
      this.subApi = n, ie(function() {
        e.$emit("itemMounted", n);
      });
    }
  },
  render: function() {
    var n = this.form;
    return $(n, {
      disabled: this.disabled,
      "onUpdate:modelValue": this.formData,
      modelValue: this.modelValue,
      "onEmit-event": this.$emit,
      "onUpdate:api": this.add$f,
      rule: this.rule,
      option: this.options,
      extendOption: !0
    }, null);
  }
}), Fn = {
  name: "IconWarning"
}, pi = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, hi = /* @__PURE__ */ oe("path", {
  fill: "currentColor",
  d: "M512 64a448 448 0 110 896 448 448 0 010-896zm0 832a384 384 0 000-768 384 384 0 000 768zm48-176a48 48 0 11-96 0 48 48 0 0196 0zm-48-464a32 32 0 0132 32v288a32 32 0 01-64 0V288a32 32 0 0132-32z"
}, null, -1), mi = [hi];
function vi(t, n, e, r, i, a) {
  return R(), k("svg", pi, mi);
}
Fn.render = vi;
var gi = [wr, Jr, qr, Kr, Qr, oi, fi, di, Fn];
function Be(t, n) {
  var e = null;
  return function() {
    for (var r = this, i = arguments.length, a = new Array(i), o = 0; o < i; o++)
      a[o] = arguments[o];
    e !== null && clearTimeout(e), e = setTimeout(function() {
      return t.call.apply(t, [r].concat(a));
    }, n);
  };
}
function Ye(t) {
  var n = t.replace(/([A-Z])/g, "-$1").toLocaleLowerCase();
  return n.indexOf("-") === 0 && (n = n.substr(1)), n;
}
function yi(t) {
  return t.replace(t[0], t[0].toLocaleUpperCase());
}
var tt = function(n, e) {
  if (!(!n || n === e)) {
    if (n.props.formCreateInject)
      return n.props.formCreateInject;
    if (n.parent)
      return tt(n.parent, e);
  }
};
function bi(t, n, e) {
  return J({
    name: "FormCreate" + (t.isMobile ? "Mobile" : ""),
    components: n,
    directives: e,
    props: {
      rule: {
        type: Array,
        required: !0,
        default: function() {
          return [];
        }
      },
      option: {
        type: Object,
        default: function() {
          return {};
        }
      },
      extendOption: Boolean,
      driver: [String, Object],
      modelValue: Object,
      disabled: {
        type: Boolean,
        default: void 0
      },
      preview: {
        type: Boolean,
        default: void 0
      },
      index: [String, Number],
      api: Object,
      locale: [String, Object],
      name: String,
      subForm: {
        type: Boolean,
        default: !0
      },
      inFor: Boolean
    },
    emits: ["update:api", "update:modelValue", "mounted", "submit", "reset", "change", "emit-event", "control", "remove-rule", "remove-field", "sync", "reload", "repeat-field", "update", "validate-field-fail", "validate-fail", "created"],
    render: function() {
      return this.fc.render();
    },
    setup: function(i) {
      var a = wt();
      tr("parentFC", a);
      var o = nr("parentFC", null), u = o;
      if (o)
        for (; u.setupState.parent; )
          u = u.setupState.parent;
      else
        u = a;
      var s = Mt(i), f = s.rule, l = s.modelValue, c = s.subForm, d = s.inFor, h = te({
        ctxInject: {},
        destroyed: !1,
        isShow: !0,
        unique: 1,
        renderRule: j(f.value || []),
        updateValue: JSON.stringify(l.value || {})
      }), m = new t(a), y = m.api(), w = d.value, D = function() {
        if (o) {
          var T = tt(a, o);
          if (T) {
            var z;
            w ? (z = ae(T.getSubForm()), z.push(y)) : z = y, T.subForm(z);
          }
        }
      }, E = function() {
        var T = tt(a, o);
        if (T)
          if (w) {
            var z = ae(T.getSubForm()), _e = z.indexOf(y);
            _e > -1 && z.splice(_e, 1);
          } else
            T.subForm();
      }, A = null;
      rr(function() {
        ir(function() {
          var I = "", T = i.option && i.option.globalClass || {};
          Object.keys(T).forEach(function(z) {
            var _e = "";
            T[z].style && Object.keys(T[z].style).forEach(function(We) {
              _e += Ye(We) + ":" + T[z].style[We] + ";";
            }), T[z].content && (_e += T[z].content + ";"), _e && (I += ".".concat(z, "{").concat(_e, "}"));
          }), i.option && i.option.style && (I += i.option.style), A || (A = document.createElement("style"), A.type = "text/css", document.head.appendChild(A)), A.innerHTML = I || "";
        });
      });
      var x = Be(function() {
        m.bus.$emit("$loadData.$topForm");
      }, 100), U = Be(function() {
        m.bus.$emit("$loadData.$form");
      }, 100), X = function(T) {
        m.bus.$emit("change-$form." + T);
      };
      return ar(function() {
        o && (y.top.bus.$on("$loadData.$form", x), y.top.bus.$on("change", X)), m.mounted();
      }), or(function() {
        o && (y.top.bus.$off("$loadData.$form", x), y.top.bus.$off("change", X)), A && document.head.removeChild(A), E(), h.destroyed = !0, m.unmount();
      }), ur(function() {
        m.updated();
      }), q(c, function(I) {
        I ? D() : E();
      }, {
        immediate: !0
      }), q(function() {
        return j(f.value);
      }, function(I) {
        m.$handle.isBreakWatch() || I.length === h.renderRule.length && I.every(function(T) {
          return h.renderRule.indexOf(T) > -1;
        }) || (m.$handle.updateAppendData(), m.$handle.reloadRule(f.value), a.setupState.renderRule());
      }), q(function() {
        return i.option;
      }, function() {
        m.initOptions(), y.refresh();
      }, {
        deep: !0
      }), q(function() {
        return [i.disabled, i.preview];
      }, function() {
        y.refresh();
      }), q(l, function(I) {
        JSON.stringify(I || {}) !== h.updateValue && (y.config.forceCoverValue ? y.coverValue(I || {}) : y.setValue(I || {}));
      }, {
        deep: !0,
        flush: "post"
      }), q(function() {
        return i.index;
      }, function() {
        y.coverValue({}), m.$handle.updateAppendData(), ie(function() {
          ie(function() {
            y.clearValidateState();
          });
        });
      }, {
        flush: "sync"
      }), C(C({
        fc: se(m),
        parent: o && se(o),
        top: se(u),
        fapi: se(y)
      }, Mt(h)), {}, {
        getGroupInject: function() {
          return tt(a, o);
        },
        refresh: function() {
          ++h.unique;
        },
        renderRule: function() {
          h.renderRule = j(f.value || []);
        },
        updateValue: function(T) {
          if (!h.destroyed) {
            var z = JSON.stringify(T);
            h.updateValue !== z && (h.updateValue = z, a.emit("update:modelValue", T), ie(function() {
              U(), o || x();
            }));
          }
        }
      });
    },
    created: function() {
      var i = wt();
      i.emit("update:api", i.setupState.fapi), i.setupState.fc.init();
    }
  });
}
var On = ["props"], Vn = ["class", "style", "directives"], Sn = ["on", "hook"], De = function t(n) {
  var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i = [].concat(On, j(r.normal || [])), a = [].concat(Vn, j(r.array || [])), o = [].concat(Sn, j(r.functional || [])), u = r.props || [];
  return n.reduce(function(s, f) {
    for (var l in f)
      if (s[l])
        if (u.indexOf(l) > -1)
          s[l] = t([f[l]], s[l]);
        else if (i.indexOf(l) > -1)
          s[l] = C(C({}, s[l]), f[l]);
        else if (a.indexOf(l) > -1) {
          var c = s[l] instanceof Array ? s[l] : [s[l]], d = f[l] instanceof Array ? f[l] : [f[l]];
          s[l] = [].concat(j(c), j(d));
        } else if (o.indexOf(l) > -1)
          for (var h in f[l])
            if (s[l][h]) {
              var m = s[l][h] instanceof Array ? s[l][h] : [s[l][h]], y = f[l][h] instanceof Array ? f[l][h] : [f[l][h]];
              s[l][h] = [].concat(j(m), j(y));
            } else
              s[l][h] = f[l][h];
        else if (l === "hook")
          for (var w in f[l])
            s[l][w] ? s[l][w] = _i(s[l][w], f[l][w]) : s[l][w] = f[l][w];
        else
          s[l] = f[l];
      else
        i.indexOf(l) > -1 || o.indexOf(l) > -1 || u.indexOf(l) > -1 ? s[l] = C({}, f[l]) : a.indexOf(l) > -1 ? s[l] = f[l] instanceof Array ? j(f[l]) : M(f[l]) === "object" ? C({}, f[l]) : f[l] : s[l] = f[l];
    return s;
  }, e);
}, _i = function(n, e) {
  return function() {
    n && n.apply(this, arguments), e && e.apply(this, arguments);
  };
}, Vt = ["type", "slot", "ignore", "emitPrefix", "value", "name", "native", "hidden", "display", "inject", "options", "emit", "link", "prefix", "suffix", "update", "sync", "optionsTo", "key", "slotUpdate", "computed", "preview", "component", "cache", "modelEmit"], ot = ["validate", "children", "control"], ut = ["effect", "deep"];
function En() {
  return [].concat(Vt, j(On), j(Vn), j(Sn), ot, ut);
}
function Rn(t, n, e) {
  return "[form-create ".concat(t, "]: ").concat(n) + (e ? `

rule: ` + JSON.stringify(e.getRule ? e.getRule() : e) : "");
}
function It(t, n) {
  console.error(Rn("err", t, n));
}
function $i(t) {
  It(t.toString()), console.error(t);
}
function he(t) {
  var n = t.replace(/(-[a-z])/g, function(e) {
    return e.replace("-", "").toLocaleUpperCase();
  });
  return An(n);
}
function An(t) {
  return t.replace(t[0], t[0].toLowerCase());
}
var St = "[[FORM-CREATE-PREFIX-", Et = "-FORM-CREATE-SUFFIX]]";
function Dn(t, n) {
  return JSON.stringify(qe(Array.isArray(t) ? [] : {}, t, !0), function(e, r) {
    if (!(r && r._isVue === !0)) {
      if (typeof r != "function")
        return r;
      if (r.__json)
        return r.__json;
      if (r.__origin && (r = r.__origin), !r.__emit)
        return St + r + Et;
    }
  }, n);
}
function Gt(t) {
  return new Function("return " + t)();
}
function Fe(t, n) {
  if (t && g.String(t) && t.length > 4) {
    var e = t.trim(), r = !1;
    try {
      if (e.indexOf(Et) > 0 && e.indexOf(St) === 0)
        e = e.replace(Et, "").replace(St, ""), r = !0;
      else if (e.indexOf("$FN:") === 0)
        e = e.substring(4), r = !0;
      else if (e.indexOf("$EXEC:") === 0)
        e = e.substring(6), r = !0;
      else if (e.indexOf("$GLOBAL:") === 0) {
        var i = e.substring(8);
        return e = function() {
          for (var u = arguments.length, s = new Array(u), f = 0; f < u; f++)
            s[f] = arguments[f];
          var l = s[0].api.getGlobalEvent(i);
          if (l)
            return l.call.apply(l, [this].concat(s));
        }, e.__json = t, e.__inject = !0, e;
      } else {
        if (e.indexOf("$FNX:") === 0)
          return e = Gt("function($inject){" + e.substring(5) + "}"), e.__json = t, e.__inject = !0, e;
        (!n && e.indexOf("function ") === 0 && e !== "function " || !n && e.indexOf("function(") === 0 && e !== "function(") && (r = !0);
      }
      if (!r)
        return t;
      var a = Gt(e);
      return a.__json = t, a;
    } catch (o) {
      It("\u89E3\u6790\u5931\u8D25:".concat(e, `

err: `).concat(o));
      return;
    }
  }
  return t;
}
function wi(t, n) {
  return JSON.parse(t, function(e, r) {
    return g.Undef(r) || !r.indexOf ? r : Fe(r, n);
  });
}
function jn(t, n) {
  return {
    value: t,
    enumerable: !1,
    configurable: !1,
    writable: !!n
  };
}
function Pt(t, n) {
  return In([t], n || !1)[0];
}
function In(t, n) {
  return qe([], j(t), n || !1);
}
function Ce(t, n) {
  return De(Array.isArray(n) ? n : [n], t, {
    array: ot,
    normal: ut
  }), t;
}
function Jt(t) {
  var n = g.Function(t.getRule) ? t.getRule() : t;
  return n.type || (n.type = "input"), n;
}
function Ci(t, n) {
  return t ? (Object.keys(n || {}).forEach(function(e) {
    n[e] && (t[e] = Ce(t[e] || {}, n[e]));
  }), t) : n;
}
function Pn(t, n) {
  Object.defineProperties(t, Object.keys(n).reduce(function(e, r) {
    return e[r] = {
      get: function() {
        return n[r]();
      }
    }, e;
  }, {}));
}
function Te(t) {
  return t.__fc__ || (t.__origin__ ? t.__origin__.__fc__ : null);
}
function P(t, n) {
  try {
    n = t();
  } catch (e) {
    $i(e);
  }
  return n;
}
function mt() {
  var t = {}, n = function(r) {
    return r || "default";
  };
  return {
    setSlot: function(r, i) {
      r = n(r), !(!i || Array.isArray(i) && i.length) && (t[r] || (t[r] = []), t[r].push(i));
    },
    getSlot: function(r, i) {
      r = n(r);
      var a = [];
      return (t[r] || []).forEach(function(o) {
        if (Array.isArray(o))
          a.push.apply(a, j(o));
        else if (g.Function(o)) {
          var u = o.apply(void 0, j(i || []));
          Array.isArray(u) ? a.push.apply(a, j(u)) : a.push(u);
        } else
          g.Undef(o) || a.push(o);
      }), a;
    },
    getSlots: function() {
      var r = this, i = {};
      return Object.keys(t).forEach(function(a) {
        i[a] = function() {
          for (var o = arguments.length, u = new Array(o), s = 0; s < o; s++)
            u[s] = arguments[s];
          return r.getSlot(a, u);
        };
      }), i;
    },
    slotLen: function(r) {
      return r = n(r), t[r] ? t[r].length : 0;
    },
    mergeBag: function(r) {
      var i = this;
      if (!r)
        return this;
      var a = g.Function(r.getSlots) ? r.getSlots() : r;
      return Array.isArray(r) || cn(r) ? this.setSlot(void 0, function() {
        return r;
      }) : Object.keys(a).forEach(function(o) {
        i.setSlot(o, a[o]);
      }), this;
    }
  };
}
function Yt(t) {
  var n = C({}, t.props || {});
  return Object.keys(t.on || {}).forEach(function(e) {
    e.indexOf("-") > 0 && (e = he(e));
    var r = "on".concat(yi(e));
    Array.isArray(n[r]) ? n[r] = [].concat(j(n[r]), [t.on[e]]) : n[r] ? n[r] = [n[r], t.on[e]] : n[r] = t.on[e];
  }), n.key = t.key, n.ref = t.ref, n.class = t.class, n.id = t.id, n.style = t.style, n.slot && delete n.slot, n;
}
function Qe(t, n) {
  return Object.setPrototypeOf(t, n), t;
}
var qt = function(n, e) {
  return typeof n == "string" ? String(e) : typeof n == "number" ? Number(e) : e;
}, xe = {
  "==": function(n, e) {
    return JSON.stringify(n) === JSON.stringify(qt(n, e));
  },
  "!=": function(n, e) {
    return !xe["=="](n, e);
  },
  ">": function(n, e) {
    return n > e;
  },
  ">=": function(n, e) {
    return n >= e;
  },
  "<": function(n, e) {
    return n < e;
  },
  "<=": function(n, e) {
    return n <= e;
  },
  on: function(n, e) {
    return n && n.indexOf && n.indexOf(qt(n[0], e)) > -1;
  },
  notOn: function(n, e) {
    return !xe.on(n, e);
  },
  in: function(n, e) {
    return e && e.indexOf && e.indexOf(n) > -1;
  },
  notIn: function(n, e) {
    return !xe.in(n, e);
  },
  between: function(n, e) {
    return n > e[0] && n < e[1];
  },
  notBetween: function(n, e) {
    return n < e[0] || n > e[1];
  },
  empty: function(n) {
    return g.empty(n);
  },
  notEmpty: function(n) {
    return !g.empty(n);
  },
  pattern: function(n, e) {
    return new RegExp(e, "g").test(n);
  }
};
function pe(t, n) {
  return (Array.isArray(n) ? n : (n || "").split(".")).forEach(function(e) {
    t != null && (t = t[e]);
  }), t;
}
function Fi(t) {
  for (var n = /{{\s*(.*?)\s*}}/g, e, r = {}; (e = n.exec(t)) !== null; )
    e[1] && (r[e[1]] = !0);
  return Object.keys(r);
}
function kn() {
  return {
    props: {},
    on: {},
    options: [],
    children: [],
    hidden: !1,
    display: !0,
    value: void 0
  };
}
function re(t, n) {
  return function(e, r, i) {
    var a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, o = new kt(t, e, r, i, a);
    return n && (g.Function(n) ? n(o) : o.props(n)), o;
  };
}
function kt(t, n, e, r, i) {
  this._data = V(kn(), {
    type: t,
    title: n,
    field: e,
    value: r,
    props: i || {}
  }), this.event = this.on;
}
V(kt.prototype, {
  getRule: function() {
    return this._data;
  },
  setProp: function(n, e) {
    return fe(this._data, n, e), this;
  },
  modelField: function(n) {
    return this._data.modelField = n, this;
  },
  _clone: function() {
    var n = new this.constructor();
    return n._data = Pt(this._data), n;
  }
});
function Tn(t) {
  t.forEach(function(n) {
    kt.prototype[n] = function(e) {
      return Ce(this._data, W({}, n, arguments.length < 2 ? e : W({}, e, arguments[1]))), this;
    };
  });
}
Tn(En());
var Oi = re("");
function Vi(t, n, e) {
  var r = Oi("", n);
  return r._data.type = t, r._data.title = e, r;
}
function Si() {
  return {
    create: Vi,
    factory: re
  };
}
function Ei(t, n, e) {
  var r = "fail to ".concat(t, " ").concat(e.status, "'"), i = new Error(r);
  return i.status = e.status, i.url = t, i;
}
function Wt(t) {
  var n = t.responseText || t.response;
  if (!n)
    return n;
  try {
    return JSON.parse(n);
  } catch {
    return n;
  }
}
function xn(t) {
  if (!(typeof XMLHttpRequest > "u")) {
    var n = new XMLHttpRequest(), e = t.action || "";
    if (t.query) {
      var r = new URLSearchParams(t.query).toString();
      e.includes("?") ? e += "&".concat(r) : e += "?".concat(r);
    }
    n.onerror = function(u) {
      t.onError(u);
    }, n.onload = function() {
      if (n.status < 200 || n.status >= 300)
        return t.onError(Ei(e, t, n), Wt(n));
      t.onSuccess(Wt(n));
    }, n.open(t.method || "get", e, !0);
    var i;
    t.data && ((t.dataType || "").toLowerCase() !== "json" ? (i = new FormData(), Object.keys(t.data).map(function(o) {
      i.append(o, t.data[o]);
    })) : (i = JSON.stringify(t.data), n.setRequestHeader("content-type", "application/json"))), t.withCredentials && "withCredentials" in n && (n.withCredentials = !0);
    var a = t.headers || {};
    Object.keys(a).forEach(function(o) {
      a[o] != null && n.setRequestHeader(o, a[o]);
    }), n.send(i);
  }
}
function Kt(t, n, e) {
  return new Promise(function(r, i) {
    (n || xn)(C(C({}, t), {}, {
      onSuccess: function(o) {
        var u = function(l) {
          return l;
        }, s = Fe(t.parse);
        g.Function(s) ? u = s : s && g.String(s) && (u = function(l) {
          return pe(l, s);
        }), r(u(o, void 0, e));
      },
      onError: function(o) {
        i(o);
      }
    }));
  });
}
function ze(t) {
  return de(t);
}
function Ri(t) {
  function n(a) {
    return g.Undef(a) ? a = t.fields() : Array.isArray(a) || (a = [a]), a;
  }
  function e(a, o, u) {
    n(a).forEach(function(s) {
      t.getCtxs(s).forEach(function(f) {
        fe(f.rule, o, u), t.$render.clearCache(f);
      });
    });
  }
  function r() {
    var a = t.subForm;
    return Object.keys(a).reduce(function(o, u) {
      var s = a[u];
      return s && (Array.isArray(s) ? o.push.apply(o, j(s)) : o.push(s)), o;
    }, []);
  }
  var i = {
    get config() {
      return t.options;
    },
    set config(a) {
      t.fc.options.value = a;
    },
    get options() {
      return t.options;
    },
    set options(a) {
      t.fc.options.value = a;
    },
    get form() {
      return t.form;
    },
    get rule() {
      return t.rules;
    },
    get parent() {
      return t.vm.setupState.parent && t.vm.setupState.parent.setupState.fapi;
    },
    get top() {
      return i.parent ? i.parent.top : i;
    },
    get children() {
      return r();
    },
    get siblings() {
      var a = t.vm.setupState.getGroupInject();
      if (a) {
        var o = a.getSubForm();
        if (Array.isArray(o))
          return j(o);
      }
    },
    get index() {
      var a = i.siblings;
      if (a) {
        var o = a.indexOf(i);
        return o > -1 ? o : void 0;
      }
    },
    formData: function(o) {
      if (o == null) {
        var u = {};
        return Object.keys(t.form).forEach(function(s) {
          t.ignoreFields.indexOf(s) === -1 && (u[s] = ze(t.form[s]));
        }), u;
      } else
        return n(o).reduce(function(s, f) {
          return s[f] = i.getValue(f), s;
        }, {});
    },
    getValue: function(o) {
      var u = t.getFieldCtx(o);
      return u ? ze(u.rule.value) : t.options.appendValue !== !1 && N(t.appendData, o) ? ze(t.appendData[o]) : void 0;
    },
    coverValue: function(o) {
      var u = C({}, o || {});
      t.deferSyncValue(function() {
        t.appendData = {}, i.fields().forEach(function(s) {
          var f = t.fieldCtx[s];
          if (f) {
            var l = N(o, s);
            f.forEach(function(c) {
              c.rule.value = l ? o[s] : void 0;
            }), delete u[s];
          }
        }), V(t.appendData, u);
      }, !0);
    },
    setValue: function(o) {
      var u = o;
      arguments.length >= 2 && (u = W({}, o, arguments[1])), t.deferSyncValue(function() {
        Object.keys(u).forEach(function(s) {
          var f = t.fieldCtx[s];
          if (!f)
            return t.appendData[s] = u[s];
          f.forEach(function(l) {
            l.rule.value = u[s];
          });
        });
      }, !0);
    },
    removeField: function(o) {
      var u = t.getCtx(o);
      return t.deferSyncValue(function() {
        t.getCtxs(o).forEach(function(s) {
          s.rm();
        });
      }, !0), u ? u.origin : void 0;
    },
    removeRule: function(o) {
      var u = o && Te(o);
      if (!!u)
        return u.rm(), u.origin;
    },
    fields: function() {
      return t.fields();
    },
    append: function(o, u, s) {
      var f = t.sort.length - 1, l, c = t.getCtx(u);
      if (c)
        if (s) {
          if (l = c.getPending("children", c.rule.children), !Array.isArray(l))
            return;
          f = c.rule.children.length - 1;
        } else
          f = c.root.indexOf(c.origin), l = c.root;
      else
        l = t.rules;
      l.splice(f + 1, 0, o);
    },
    prepend: function(o, u, s) {
      var f = 0, l, c = t.getCtx(u);
      if (c)
        if (s) {
          if (l = c.getPending("children", c.rule.children), !Array.isArray(l))
            return;
        } else
          f = c.root.indexOf(c.origin), l = c.root;
      else
        l = t.rules;
      l.splice(f, 0, o);
    },
    hidden: function(o, u) {
      e(u, "hidden", !!o), t.refresh();
    },
    hiddenStatus: function(o) {
      var u = t.getCtx(o);
      if (!!u)
        return !!u.rule.hidden;
    },
    display: function(o, u) {
      e(u, "display", !!o), t.refresh();
    },
    displayStatus: function(o) {
      var u = t.getCtx(o);
      if (!!u)
        return !!u.rule.display;
    },
    disabled: function(o, u) {
      n(u).forEach(function(s) {
        t.getCtxs(s).forEach(function(f) {
          fe(f.rule.props, "disabled", !!o);
        });
      }), t.refresh();
    },
    all: function(o) {
      return Object.keys(t.ctxs).map(function(u) {
        var s = t.ctxs[u];
        return o ? s.origin : s.rule;
      });
    },
    model: function(o) {
      return t.fields().reduce(function(u, s) {
        var f = t.fieldCtx[s][0];
        return u[s] = o ? f.origin : f.rule, u;
      }, {});
    },
    component: function(o) {
      return Object.keys(t.nameCtx).reduce(function(u, s) {
        var f = t.nameCtx[s].map(function(l) {
          return o ? l.origin : l.rule;
        });
        return u[s] = f.length === 1 ? f[0] : f, u;
      }, {});
    },
    bind: function() {
      return i.form;
    },
    reload: function(o) {
      t.reloadRule(o);
    },
    updateOptions: function(o) {
      t.fc.updateOptions(o), i.refresh();
    },
    onSubmit: function(o) {
      i.updateOptions({
        onSubmit: o
      });
    },
    sync: function(o) {
      if (Array.isArray(o)) {
        o.forEach(function(s) {
          return i.sync(s);
        });
        return;
      }
      var u = g.Object(o) ? Te(o) : t.getCtxs(o);
      !u || (u = Array.isArray(u) ? u : [u], u.forEach(function(s) {
        if (!s.deleted) {
          var f = t.subForm[s.id];
          f && (Array.isArray(f) ? f.forEach(function(l) {
            l.refresh();
          }) : f && f.refresh()), t.$render.clearCache(s);
        }
      }), t.refresh());
    },
    refresh: function() {
      r().forEach(function(o) {
        o.refresh();
      }), t.$render.clearCacheAll(), t.refresh();
    },
    refreshOptions: function() {
      t.$manager.updateOptions(t.options), i.refresh();
    },
    hideForm: function(o) {
      t.vm.setupState.isShow = !o;
    },
    changeStatus: function() {
      return t.changeStatus;
    },
    clearChangeStatus: function() {
      t.changeStatus = !1;
    },
    updateRule: function(o, u) {
      t.getCtxs(o).forEach(function(s) {
        V(s.rule, u);
      });
    },
    updateRules: function(o) {
      Object.keys(o).forEach(function(u) {
        i.updateRule(u, o[u]);
      });
    },
    mergeRule: function(o, u) {
      t.getCtxs(o).forEach(function(s) {
        Ce(s.rule, u);
      });
    },
    mergeRules: function(o) {
      Object.keys(o).forEach(function(u) {
        i.mergeRule(u, o[u]);
      });
    },
    getRule: function(o, u) {
      var s = t.getCtx(o);
      if (s)
        return u ? s.origin : s.rule;
    },
    getRenderRule: function(o) {
      var u = t.getCtx(o);
      if (u)
        return u.prop;
    },
    getRefRule: function(o) {
      var u = t.getCtxs(o);
      if (u) {
        var s = u.map(function(f) {
          return f.rule;
        });
        return s.length === 1 ? s[0] : s;
      }
    },
    setEffect: function(o, u, s) {
      var f = t.getCtx(o);
      f && u && (u[0] === "$" && (u = u.substr(1)), N(f.rule, "$" + u) && fe(f.rule, "$" + u, s), N(f.rule, "effect") || (f.rule.effect = {}), fe(f.rule.effect, u, s));
    },
    clearEffectData: function(o, u) {
      var s = t.getCtx(o);
      s && (u && u[0] === "$" && (u = u.substr(1)), s.clearEffectData(u), i.sync(o));
    },
    updateValidate: function(o, u, s) {
      s ? i.mergeRule(o, {
        validate: u
      }) : e(o, "validate", u);
    },
    updateValidates: function(o, u) {
      Object.keys(o).forEach(function(s) {
        i.updateValidate(s, o[s], u);
      });
    },
    refreshValidate: function() {
      i.refresh();
    },
    resetFields: function(o) {
      n(o).forEach(function(u) {
        t.getCtxs(u).forEach(function(s) {
          t.$render.clearCache(s), s.rule.value = ze(s.defaultValue);
        });
      }), ie(function() {
        i.clearValidateState();
      }), o == null && (g.Function(t.options.onReset) && P(function() {
        return t.options.onReset(i);
      }), t.vm.emit("reset", i));
    },
    method: function(o, u) {
      var s = i.el(o);
      if (!s || !s[u])
        throw new Error(Rn("err", "".concat(u, " \u65B9\u6CD5\u4E0D\u5B58\u5728")));
      return function() {
        return s[u].apply(s, arguments);
      };
    },
    exec: function(o, u) {
      for (var s = arguments.length, f = new Array(s > 2 ? s - 2 : 0), l = 2; l < s; l++)
        f[l - 2] = arguments[l];
      return P(function() {
        return i.method(o, u).apply(void 0, f);
      });
    },
    toJson: function(o) {
      return Dn(i.rule, o);
    },
    trigger: function(o, u) {
      for (var s = i.el(o), f = arguments.length, l = new Array(f > 2 ? f - 2 : 0), c = 2; c < f; c++)
        l[c - 2] = arguments[c];
      s && s.$emit.apply(s, [u].concat(l));
    },
    el: function(o) {
      var u = t.getCtx(o);
      if (u)
        return u.el || t.vm.refs[u.ref];
    },
    closeModal: function(o) {
      t.bus.$emit("fc:closeModal:" + o);
    },
    getSubForm: function(o) {
      var u = t.getCtx(o);
      return u ? t.subForm[u.id] : void 0;
    },
    getChildrenRuleList: function(o) {
      var u = M(o) === "object", s = u ? Te(o) : t.getCtx(o), f = s ? s.rule : u ? o : i.getRule(o);
      if (!f)
        return [];
      var l = [], c = function(h) {
        h && h.forEach(function(m) {
          M(m) === "object" && (m.field && l.push(m), l.push.apply(l, j(i.getChildrenRuleList(m))));
        });
      };
      return c(s ? s.loadChildrenPending() : f.children), l;
    },
    getParentRule: function(o) {
      var u = M(o) === "object", s = u ? Te(o) : t.getCtx(o);
      return s.parent.rule;
    },
    getParentSubRule: function(o) {
      var u = M(o) === "object", s = u ? Te(o) : t.getCtx(o);
      if (s) {
        var f = s.getParentGroup();
        if (f)
          return f.rule;
      }
    },
    getChildrenFormData: function(o) {
      var u = i.getChildrenRuleList(o);
      return u.reduce(function(s, f) {
        return s[f.field] = ze(f.value), s;
      }, {});
    },
    setChildrenFormData: function(o, u, s) {
      var f = i.getChildrenRuleList(o);
      t.deferSyncValue(function() {
        f.forEach(function(l) {
          N(u, l.field) ? l.value = u[l.field] : s && (l.value = void 0);
        });
      });
    },
    getGlobalEvent: function(o) {
      var u = i.options.globalEvent[o];
      if (u)
        return M(u) === "object" && (u = u.handle), Fe(u);
    },
    getGlobalData: function(o) {
      return new Promise(function(u, s) {
        var f = i.options.globalData[o];
        f || u(t.fc.loadData[o]), f.type === "fetch" ? i.fetch(f).then(function(l) {
          u(l);
        }).catch(s) : u(f.data);
      });
    },
    nextTick: function(o) {
      t.bus.$once("next-tick", o), t.refresh();
    },
    nextRefresh: function(o) {
      t.nextRefresh(), o && P(o);
    },
    deferSyncValue: function(o, u) {
      t.deferSyncValue(o, u);
    },
    emit: function(o) {
      for (var u, s = arguments.length, f = new Array(s > 1 ? s - 1 : 0), l = 1; l < s; l++)
        f[l - 1] = arguments[l];
      (u = t.vm).emit.apply(u, [o].concat(f));
    },
    bus: t.bus,
    fetch: function(o) {
      return new Promise(function(u, s) {
        o = de(o), o = t.loadFetchVar(o), t.beforeFetch(o).then(function() {
          return Kt(o, t.fc.create.fetch, i).then(function(f) {
            P(function() {
              return o.onSuccess && o.onSuccess(f);
            }), u(f);
          }).catch(function(f) {
            P(function() {
              return o.onError && o.onError(f);
            }), s(f);
          });
        });
      });
    },
    watchFetch: function(o, u, s) {
      return t.fc.watchLoadData(function(f, l) {
        var c = de(o);
        c = t.loadFetchVar(c, f), t.beforeFetch(c).then(function() {
          return Kt(c, t.fc.create.fetch, i).then(function(d) {
            P(function() {
              return c.onSuccess && c.onSuccess(d);
            }), u && u(d, l);
          }).catch(function(d) {
            P(function() {
              return c.onError && c.onError(d);
            }), s && s(d);
          });
        });
      });
    },
    getData: function(o, u) {
      return t.fc.getLoadData(o, u);
    },
    setData: function(o, u, s) {
      return t.fc.setData(o, u, s);
    },
    refreshData: function(o) {
      return t.fc.refreshData(o);
    },
    t: function(o, u) {
      return t.fc.t(o, u);
    },
    getLocale: function() {
      return t.fc.getLocale();
    },
    helper: {
      tidyFields: n,
      props: e
    }
  };
  return ["on", "once", "off"].forEach(function(a) {
    i[a] = function() {
      var o;
      (o = t.bus)["$".concat(a)].apply(o, arguments);
    };
  }), i.changeValue = i.changeField = i.setValue, i;
}
function Ai(t) {
  V(t.prototype, {
    initCache: function() {
      this.clearCacheAll();
    },
    clearCache: function(e) {
      if (!e.rule.cache) {
        if (!this.cache[e.id]) {
          e.parent && this.clearCache(e.parent);
          return;
        }
        (this.cache[e.id].use === !0 || this.cache[e.id].parent) && this.$handle.refresh(), this.cache[e.id].parent && this.clearCache(this.cache[e.id].parent), this.cache[e.id] = null;
      }
    },
    clearCacheAll: function() {
      this.cache = {};
    },
    setCache: function(e, r, i) {
      this.cache[e.id] = {
        vnode: r,
        use: !1,
        parent: i,
        slot: e.rule.slot
      };
    },
    getCache: function(e) {
      var r = this.cache[e.id];
      if (r)
        return r.use = !0, r.vnode;
    }
  });
}
function Bn(t) {
  return t == null ? "" : M(t) === "object" ? JSON.stringify(t, null, 2) : String(t);
}
var Di = 0;
function ft() {
  var t = 370 + ++Di;
  return "F" + Math.random().toString(36).substr(3, 3) + Number("".concat(Date.now())).toString(36) + t.toString(36) + "c";
}
function je(t, n, e) {
  var r = t, i;
  return (n || "").split(".").forEach(function(a) {
    i && ((!r[i] || M(r[i]) != "object") && (r[i] = {}), r = r[i]), i = a;
  }), r[i] = e, r;
}
function ji(t) {
  V(t.prototype, {
    initRender: function() {
      this.cacheConfig = {};
    },
    getTypeSlot: function(e) {
      var r = function i(a) {
        if (a) {
          var o = void 0;
          return e.rule.field && (o = a.slots["field-" + Ye(e.rule.field)] || a.slots["field-" + e.rule.field]), o || (o = a.slots["type-" + Ye(e.type)] || a.slots["type-" + e.type]), o || i(a.setupState.parent);
        }
      };
      return r(this.vm);
    },
    render: function() {
      var e = this;
      if (!!this.vm.setupState.isShow) {
        this.$manager.beforeRender();
        var r = mt();
        return this.sort.forEach(function(i) {
          e.renderSlot(r, e.$handle.ctxs[i]);
        }), this.$manager.render(r);
      }
    },
    renderSlot: function(e, r, i) {
      if (this.isFragment(r)) {
        r.initProp(), this.mergeGlobal(r), r.initNone();
        var a = this.renderChildren(r.loadChildrenPending(), r), o = a.default;
        o && e.setSlot(r.rule.slot, function() {
          return o();
        }), delete a.default, e.mergeBag(a);
      } else
        e.setSlot(r.rule.slot, this.renderCtx(r, i));
    },
    mergeGlobal: function(e) {
      var r = this, i = this.$handle.options.global;
      !i || (this.cacheConfig[e.trueType] || (this.cacheConfig[e.trueType] = Re(function() {
        var a = r.$handle.options.global;
        return Ce({}, [a["*"], a[e.originType] || a[e.type] || a[e.type] || {}]);
      })), e.prop = Ce({}, [this.cacheConfig[e.trueType].value, e.prop]));
    },
    setOptions: function(e) {
      var r = e.loadPending({
        key: "options",
        origin: e.prop.options,
        def: []
      });
      e.prop.options = r, e.prop.optionsTo && r && je(e.prop, e.prop.optionsTo, r);
    },
    deepSet: function(e) {
      var r = e.rule.deep;
      r && Object.keys(r).sort(function(i, a) {
        return i.length < a.length ? -1 : 1;
      }).forEach(function(i) {
        je(e.prop, i, r[i]);
      });
    },
    parseSide: function(e, r) {
      return g.Object(e) ? Ce({
        props: {
          formCreateInject: r.prop.props.formCreateInject
        }
      }, e) : e;
    },
    renderSides: function(e, r, i) {
      var a = r[i ? "rule" : "prop"];
      return [this.renderRule(this.parseSide(a.prefix, r)), e, this.renderRule(this.parseSide(a.suffix, r))];
    },
    renderId: function(e, r) {
      var i = this, a = this.$handle[r === "field" ? "fieldCtx" : "nameCtx"][e];
      return a ? a.map(function(o) {
        return i.renderCtx(o, o.parent);
      }) : void 0;
    },
    renderCtx: function(e, r) {
      var i = this;
      try {
        if (e.type === "hidden")
          return;
        var a = e.rule;
        if (!this.cache[e.id] || this.cache[e.id].slot !== a.slot) {
          var o;
          e.initProp(), this.mergeGlobal(e), e.initNone(), this.$manager.tidyRule(e), this.deepSet(e), this.setOptions(e), this.ctxProp(e);
          var u = e.prop;
          u.preview = !!(u.preview != null ? u.preview : this.$handle.preview), u.props.formCreateInject = this.injectProp(e);
          var s = u.cache !== !1, f = u.preview;
          if (u.hidden) {
            this.setCache(e, void 0, r);
            return;
          }
          o = function() {
            for (var c = arguments.length, d = new Array(c), h = 0; h < c; h++)
              d[h] = arguments[h];
            var m = {
              rule: a,
              prop: u,
              preview: f,
              api: i.$handle.api,
              model: u.model || {},
              slotValue: d
            };
            d.length && a.slotUpdate && P(function() {
              return a.slotUpdate(m);
            });
            var y = {}, w = e.loadChildrenPending();
            e.parser.renderChildren ? y = e.parser.renderChildren(w, e) : e.parser.loadChildren !== !1 && (y = i.renderChildren(w, e));
            var D = i.getTypeSlot(e), E;
            return D ? (m.children = y, E = D(m)) : E = f ? e.parser.preview(Ot(y), e) : e.parser.render(Ot(y), e), E = i.renderSides(E, e), !(!e.input && g.Undef(u.native)) && u.native !== !0 && (i.fc.targetFormDriver("updateWrap", e), E = i.$manager.makeWrap(e, E)), e.none && (Array.isArray(E) ? E = E.map(function(A) {
              return !A || !A.__v_isVNode ? A : i.none(A);
            }) : E = i.none(E)), s && i.setCache(e, function() {
              return i.stable(E);
            }, r), E;
          }, this.setCache(e, o, r);
        }
        return function() {
          var l = i.getCache(e);
          if (l)
            return l.apply(void 0, arguments);
          if (i.cache[e.id])
            return;
          var c = i.renderCtx(e, e.parent);
          if (c)
            return c();
        };
      } catch (l) {
        console.error(l);
        return;
      }
    },
    none: function(e) {
      if (e)
        return e.props.class = this.mergeClass(e.props.class, "fc-none"), e;
    },
    mergeClass: function(e, r) {
      if (Array.isArray(e))
        e.push(r);
      else
        return e ? [e, r] : r;
      return e;
    },
    stable: function(e) {
      var r = this, i = Array.isArray(e) ? e : [e];
      return i.forEach(function(a) {
        a && a.__v_isVNode && a.children && M(a.children) === "object" && (a.children.$stable = !0, r.stable(a.children));
      }), e;
    },
    getModelField: function(e) {
      return e.prop.modelField || e.parser.modelField || this.fc.modelFields[this.vNode.aliasMap[e.type]] || this.fc.modelFields[e.type] || this.fc.modelFields[e.originType] || "modelValue";
    },
    isFragment: function(e) {
      return e.type === "fragment" || e.type === "template";
    },
    injectProp: function(e) {
      var r = this, i = this.vm.setupState;
      i.ctxInject[e.id] || (i.ctxInject[e.id] = {
        api: this.$handle.api,
        form: this.fc.create,
        subForm: function(u) {
          r.$handle.addSubForm(e, u);
        },
        getSubForm: function() {
          return r.$handle.subForm[e.id];
        },
        slots: function() {
          return r.vm.setupState.top.slots;
        },
        options: [],
        children: [],
        preview: !1,
        id: e.id,
        field: e.field,
        rule: e.rule,
        input: e.input,
        updateValue: function(u) {
          r.$handle.onUpdateValue(e, u);
        }
      });
      var a = i.ctxInject[e.id];
      return V(a, {
        preview: e.prop.preview,
        options: e.prop.options,
        children: e.loadChildrenPending()
      }), a;
    },
    ctxProp: function(e) {
      var r = this, i = e.ref, a = e.key, o = e.rule;
      this.$manager.mergeProp(e), e.parser.mergeProp(e);
      var u = [{
        ref: i,
        key: o.key || "".concat(a, "fc"),
        slot: void 0,
        on: {
          vnodeMounted: function(c) {
            c.el.__rule__ = e.rule, r.onMounted(e, c.el);
          },
          "fc.updateValue": function(c) {
            r.$handle.onUpdateValue(e, c);
          },
          "fc.el": function(c) {
            e.exportEl = c, c && ((c.$el || c).__rule__ = e.rule);
          }
        }
      }];
      if (e.input) {
        this.vm.props.disabled === !0 && (e.prop.props.disabled = !0);
        var s = this.getModelField(e), f = {
          callback: function(c) {
            r.onInput(e, c);
          },
          modelField: s,
          value: this.$handle.getFormData(e)
        };
        u.push({
          on: C(W({}, "update:".concat(s), f.callback), e.prop.modelEmit ? W({}, e.prop.modelEmit, function() {
            return r.onEmitInput(e);
          }) : {}),
          props: W({}, s, f.value)
        }), e.prop.model = f;
      }
      return De(u, e.prop), e.prop;
    },
    onMounted: function(e, r) {
      e.el = this.vm.refs[e.ref] || r, e.parser.mounted(e), this.$handle.effect(e, "mounted"), this.$handle.targetHook(e, "mounted");
    },
    onInput: function(e, r) {
      if (e.prop.modelEmit) {
        this.$handle.onBaseInput(e, r);
        return;
      }
      this.$handle.onInput(e, r);
    },
    onEmitInput: function(e) {
      this.$handle.setValue(e, e.parser.toValue(e.modelValue, e), e.modelValue);
    },
    renderChildren: function(e, r) {
      var i = this;
      if (!g.trueArray(e))
        return {};
      var a = mt();
      return e.map(function(o) {
        if (!!o) {
          if (g.String(o))
            return a.setSlot(null, o);
          if (o.__fc__)
            return i.renderSlot(a, o.__fc__, r);
          o.type && ie(function() {
            i.$handle.loadChildren(e, r), i.$handle.refresh();
          });
        }
      }), a.getSlots();
    },
    defaultRender: function(e, r) {
      var i = e.prop;
      return i.component ? typeof i.component == "string" ? this.vNode.make(i.component, i, r) : this.vNode.makeComponent(i.component, i, r) : this.vNode[e.type] ? this.vNode[e.type](i, r) : this.vNode[e.originType] ? this.vNode[e.originType](i, r) : this.vNode.make(An(i.type), i, r);
    },
    renderRule: function(e, r, i) {
      var a = this;
      if (!!e) {
        if (g.String(e))
          return e;
        var o;
        if (i)
          o = e.type;
        else if (o = e.is, e.type) {
          o = he(e.type);
          var u = this.vNode.aliasMap[o];
          u && (o = he(u));
        }
        if (!!o) {
          var s = mt();
          g.trueArray(e.children) && e.children.forEach(function(l) {
            l && s.setSlot(l == null ? void 0 : l.slot, function() {
              return a.renderRule(l);
            });
          });
          var f = C({}, e);
          return delete f.type, delete f.is, this.vNode.make(o, f, s.mergeBag(r).getSlots());
        }
      }
    }
  });
}
var Ii = 1;
function Tt(t) {
  V(this, {
    $handle: t,
    fc: t.fc,
    vm: t.vm,
    $manager: t.$manager,
    vNode: new t.fc.CreateNode(t.vm),
    id: Ii++
  }), Pn(this, {
    options: function() {
      return t.options;
    },
    sort: function() {
      return t.sort;
    }
  }), this.initCache(), this.initRender();
}
Ai(Tt);
ji(Tt);
function Pi(t) {
  V(t.prototype, {
    parseInjectEvent: function(e, r) {
      var i = e.inject || this.options.injectEvent;
      return this.parseEventLst(e, r, i);
    },
    parseEventLst: function(e, r, i, a) {
      var o = this;
      return Object.keys(r).forEach(function(u) {
        var s = o.parseEvent(e, r[u], i, a);
        s && (r[u] = s);
      }), r;
    },
    parseEvent: function(e, r, i, a) {
      if (g.Function(r) && (i !== !1 && !g.Undef(i) || r.__inject))
        return this.inject(e, r, i);
      if (!a && Array.isArray(r) && r[0] && (g.String(r[0]) || g.Function(r[0])))
        return this.parseEventLst(e, r, i, !0);
      if (g.String(r)) {
        var o = Fe(r);
        if (o && r !== o)
          return o.__inject ? this.parseEvent(e, o, i, !0) : o;
      }
    },
    parseEmit: function(e) {
      var r = this, i = {}, a = e.rule, o = a.emitPrefix, u = a.field, s = a.name, f = a.inject, l = a.emit || [];
      return g.trueArray(l) && l.forEach(function(c) {
        if (!!c) {
          var d, h = o || u || s;
          if (g.Object(c) && (d = c.inject, c = c.name, h = c.prefix || h), h) {
            var m = Ye("".concat(h, "-").concat(c)), y = function() {
              var E, A, x;
              r.vm.emitsOptions && (r.vm.emitsOptions[m] = null);
              for (var U = arguments.length, X = new Array(U), I = 0; I < U; I++)
                X[I] = arguments[I];
              (E = r.vm).emit.apply(E, [m].concat(X)), (A = r.vm).emit.apply(A, ["emit-event", m].concat(X)), (x = r.bus).$emit.apply(x, [m].concat(X));
            };
            if (y.__emit = !0, !d && f === !1)
              i[c] = y;
            else {
              var w = d || f || r.options.injectEvent;
              i[c] = g.Undef(w) ? y : r.inject(a, y, w);
            }
          }
        }
      }), e.computed.on = i, i;
    },
    getInjectData: function(e, r) {
      var i = e.__fc__ && e.__fc__.$api, a = e.__fc__ && e.__fc__.$handle.vm || this.vm.props, o = a.props, u = o.option, s = o.rule;
      return {
        $f: i || this.api,
        api: i || this.api,
        rule: s,
        self: e.__origin__,
        option: u,
        inject: r
      };
    },
    inject: function(e, r, i) {
      if (r.__origin) {
        if (this.watching && !this.loading)
          return r;
        r = r.__origin;
      }
      var a = this, o = function() {
        for (var s = a.getInjectData(e, i), f = arguments.length, l = new Array(f), c = 0; c < f; c++)
          l[c] = arguments[c];
        return s.args = [].concat(l), l.unshift(s), r.apply(this, l);
      };
      return o.__origin = r, o.__json = r.__json, o;
    },
    loadStrVar: function(e, r) {
      var i = this;
      if (e && typeof e == "string" && e.indexOf("{{") > -1 && e.indexOf("}}") > -1) {
        var a = e, o = Fi(e), u;
        if (o.forEach(function(s) {
          var f = s.split("||"), l = f[0].trim();
          if (l) {
            var c = (f[1] || "").trim(), d = r ? r(l, c) : i.fc.getLoadData(l, c);
            u = d, e = e.replaceAll("{{".concat(s, "}}"), d == null ? "" : d);
          }
        }), o.length === 1 && a === "{{".concat(o[0], "}}"))
          return u;
      }
      return e;
    },
    loadFetchVar: function(e, r) {
      var i = this, a = function(f) {
        return i.loadStrVar(f, r);
      };
      if (e.action = a(e.action), e.headers) {
        var o = {};
        Object.keys(e.headers).forEach(function(s) {
          o[a(s)] = a(e.headers[s]);
        }), e.headers = o;
      }
      if (e.data) {
        var u = {};
        Object.keys(e.data).forEach(function(s) {
          u[a(s)] = a(e.data[s]);
        }), e.data = u;
      }
      return e;
    }
  });
}
var Xt = ["hook:updated", "hook:mounted"];
function ki(t) {
  V(t.prototype, {
    usePage: function() {
      var e = this, r = this.options.page;
      if (!!r) {
        var i = 25, a = Ti(this.rules);
        g.Object(r) && (r.first && (i = parseInt(r.first, 10) || i), r.limit && (a = parseInt(r.limit, 10) || a)), V(this, {
          first: i,
          limit: a,
          pageEnd: this.rules.length <= i
        }), this.bus.$on("page-end", function() {
          return e.vm.emit("page-end", e.api);
        }), this.pageLoad();
      }
    },
    pageLoad: function() {
      var e = this, r = function i() {
        e.pageEnd ? (e.bus.$off(Xt, i), e.bus.$emit("page-end")) : (e.first += e.limit, e.pageEnd = e.rules.length <= e.first, e.loadRule(), e.refresh());
      };
      this.bus.$on(Xt, r);
    }
  });
}
function Ti(t) {
  return t.length < 31 ? 31 : Math.ceil(t.length / 3);
}
function xi(t) {
  V(t.prototype, {
    clearNextTick: function() {
      this.nextTick && clearTimeout(this.nextTick), this.nextTick = null;
    },
    bindNextTick: function(e) {
      var r = this;
      this.clearNextTick(), this.nextTick = setTimeout(function() {
        e(), r.nextTick = null;
      }, 10);
    },
    render: function() {
      return ++this.loadedId, this.vm.setupState.unique > 0 ? this.$render.render() : (this.vm.setupState.unique = 1, []);
    }
  });
}
function Bi(t) {
  Object.defineProperties(t.origin, {
    __fc__: jn(se(t), !0)
  });
}
function Mn(t, n, e) {
  var r = ft(), i = !!n.field;
  V(this, {
    id: r,
    ref: r,
    wrapRef: r + "fi",
    rule: n,
    origin: n.__origin__ || n,
    name: n.name,
    pending: {},
    none: !1,
    watch: [],
    linkOn: [],
    root: [],
    ctrlRule: [],
    children: [],
    parent: null,
    group: n.subRule ? this : null,
    cacheConfig: null,
    prop: C({}, n),
    computed: {},
    payload: {},
    refRule: {},
    input: i,
    el: void 0,
    exportEl: void 0,
    defaultValue: i ? de(e) : void 0,
    field: n.field || void 0
  }), this.updateKey(), Bi(this), this.update(t, !0);
}
V(Mn.prototype, {
  getParentGroup: function() {
    for (var n = this.parent; n; ) {
      if (n.group)
        return n;
      n = n.parent;
    }
  },
  loadChildrenPending: function() {
    var n = this, e = this.rule.children || [];
    return Array.isArray(e) ? e : this.loadPending({
      key: "children",
      origin: e,
      def: [],
      onLoad: function(i) {
        n.$handle && n.$handle.loadChildren(i, n);
      },
      onUpdate: function(i, a) {
        n.$handle && (i === a ? n.$handle.loadChildren(i, n) : n.$handle.updateChildren(n, i, a));
      },
      onReload: function(i) {
        n.$handle ? n.$handle.updateChildren(n, [], i) : delete n.pending.children;
      }
    });
  },
  loadPending: function(n) {
    var e = this, r = n.key, i = n.origin, a = n.def, o = n.onLoad, u = n.onReload, s = n.onUpdate;
    if (this.pending[r] && this.pending[r].origin === i)
      return this.getPending(r, a);
    delete this.pending[r];
    var f = i;
    if (g.Function(i)) {
      var l = P(function() {
        return i({
          rule: e.rule,
          api: e.$api,
          update: function(d) {
            var h = d || a, m = e.getPending(r, a);
            e.setPending(r, i, h), s && s(h, m);
          },
          reload: function() {
            var d = e.getPending(r, a);
            delete e.pending[r], u && u(d), e.$api && e.$api.sync(e.rule);
          }
        });
      });
      l && g.Function(l.then) ? (l.then(function(c) {
        var d = c || a;
        e.setPending(r, i, d), o && o(d), e.$api && e.$api.sync(e.rule);
      }).catch(function(c) {
        console.error(c);
      }), f = a, this.setPending(r, i, f)) : (f = l || a, this.setPending(r, i, f), o && o(f));
    }
    return f;
  },
  getPending: function(n, e) {
    return this.pending[n] && this.pending[n].value || e;
  },
  setPending: function(n, e, r) {
    this.pending[n] = {
      origin: e,
      value: te(r)
    };
  },
  effectData: function(n) {
    return this.payload[n] || (this.payload[n] = {}), this.payload[n];
  },
  clearEffectData: function(n) {
    n === void 0 ? this.payload = {} : delete this.payload[n];
  },
  updateKey: function(n) {
    this.key = ft(), n && this.parent && this.parent.updateKey(n);
  },
  updateType: function() {
    this.originType = this.rule.type, this.type = he(this.rule.type), this.trueType = this.$handle.getType(this.originType);
  },
  setParser: function(n) {
    this.parser = n, n.init(this);
  },
  initProp: function() {
    var n = this, e = C({}, this.rule);
    delete e.children, delete e.validate, this.prop = Ce({}, [e].concat(j(Object.keys(this.payload).map(function(r) {
      return n.payload[r];
    })), [this.computed])), this.prop.validate = [].concat(j(this.refRule.__$validate.value || []), j(this.prop.validate || []));
  },
  initNone: function() {
    this.none = !(g.Undef(this.prop.display) || !!this.prop.display);
  },
  injectValidate: function() {
    return this.prop.validate;
  },
  check: function(n) {
    return this.vm === n.vm;
  },
  unwatch: function() {
    this.watch.forEach(function(n) {
      return n();
    }), this.watch = [], this.refRule = {};
  },
  unlink: function() {
    this.linkOn.forEach(function(n) {
      return n();
    }), this.linkOn = [];
  },
  link: function() {
    this.unlink(), this.$handle.appendLink(this);
  },
  watchTo: function() {
    this.$handle.watchCtx(this);
  },
  delete: function() {
    this.unwatch(), this.unlink(), this.rmCtrl(), this.parent && this.parent.children.splice(this.parent.children.indexOf(this) >>> 0, 1), V(this, {
      deleted: !0,
      computed: {},
      parent: null,
      children: [],
      cacheConfig: null,
      none: !1
    });
  },
  rmCtrl: function() {
    this.ctrlRule.forEach(function(n) {
      return n.__fc__ && n.__fc__.rm();
    }), this.ctrlRule = [];
  },
  rm: function() {
    var n = this, e = function() {
      var i = n.root.indexOf(n.origin);
      i > -1 && (n.root.splice(i, 1), n.$handle && n.$handle.refresh());
    };
    if (this.deleted) {
      e();
      return;
    }
    this.$handle.noWatch(function() {
      n.$handle.deferSyncValue(function() {
        n.rmCtrl(), e(), n.$handle.rmCtx(n), V(n, {
          root: []
        });
      }, n.input);
    });
  },
  update: function(n, e) {
    V(this, {
      deleted: !1,
      $handle: n,
      $render: n.$render,
      $api: n.api,
      vm: n.vm,
      vNode: n.$render.vNode,
      updated: !1,
      cacheValue: this.rule.value
    }), !e && this.unwatch(), this.watchTo(), this.link(), this.updateType();
  }
});
function Mi(t) {
  V(t.prototype, {
    nextRefresh: function(e) {
      var r = this, i = this.loadedId;
      ie(function() {
        i === r.loadedId && (e ? e() : r.refresh());
      });
    },
    parseRule: function(e) {
      var r = this, i = Jt(e);
      return Object.defineProperties(i, {
        __origin__: jn(e, !0)
      }), Ni(i), this.appendValue(i), [i, i.prefix, i.suffix].forEach(function(a) {
        !a || r.loadFn(a, i);
      }), this.loadCtrl(i), i.update && (i.update = Fe(i.update)), i;
    },
    loadFn: function(e, r) {
      var i = this;
      ["on", "props", "deep"].forEach(function(a) {
        e[a] && i.parseInjectEvent(r, e[a]);
      });
    },
    loadCtrl: function(e) {
      e.control && e.control.forEach(function(r) {
        r.handle && (r.handle = Fe(r.handle));
      });
    },
    syncProp: function(e) {
      var r = this, i = e.rule;
      g.trueArray(i.sync) && De([{
        on: i.sync.reduce(function(a, o) {
          return a["update:".concat(o)] = function(u) {
            i.props[o] = u, r.vm.emit("sync", o, u, i, r.fapi);
          }, a;
        }, {})
      }], e.computed);
    },
    loadRule: function() {
      var e = this;
      this.cycleLoad = !1, this.loading = !0, this.pageEnd && this.bus.$emit("load-start"), this.deferSyncValue(function() {
        if (e._loadRule(e.rules), e.loading = !1, e.cycleLoad && e.pageEnd)
          return e.loadRule();
        e.syncForm(), e.pageEnd && e.bus.$emit("load-end"), e.vm.setupState.renderRule();
      });
    },
    loadChildren: function(e, r) {
      if (this.cycleLoad = !1, this.loading = !0, this.bus.$emit("load-start"), this._loadRule(e, r), this.loading = !1, this.cycleLoad)
        return this.loadRule();
      this.syncForm(), this.bus.$emit("load-end"), this.$render.clearCache(r);
    },
    _loadRule: function(e, r) {
      var i = this, a = function s(f) {
        var l = e[f - 1];
        if (!l || !l.__fc__)
          return f > 0 ? s(f - 1) : -1;
        var c = i.sort.indexOf(l.__fc__.id);
        return c > -1 ? c : s(f - 1);
      }, o = function(f, l) {
        g.trueArray(f) && i._loadRule(f, l);
      }, u = e.map(function(s, f) {
        if (!(r && !g.Object(s)) && !(!i.pageEnd && !r && f >= i.first)) {
          if (s.__fc__ && s.__fc__.root === e && i.ctxs[s.__fc__.id])
            return o(s.__fc__.loadChildrenPending(), s.__fc__), s.__fc__;
          var l = Jt(s), c = function() {
            return !!(l.field && i.fieldCtx[l.field] && i.fieldCtx[l.field][0] !== s.__fc__);
          };
          i.fc.targetFormDriver("loadRule", {
            rule: l,
            api: i.api
          }, i.fc), i.ruleEffect(l, "init", {
            repeat: c()
          }), c() && i.vm.emit("repeat-field", s, i.api);
          var d, h = !1, m = !!s.__fc__, y = l.value;
          if (m) {
            if (d = s.__fc__, y = d.defaultValue, d.deleted) {
              if (Qt(d))
                return;
              d.update(i);
            } else if (!d.check(i)) {
              if (Qt(d))
                return;
              e[f] = s = s._clone ? s._clone() : Pt(s), d = null, h = !0;
            }
          }
          if (d)
            d.originType !== d.rule.type && d.updateType(), i.bindParser(d), i.appendValue(d.rule), d.parent && d.parent !== r && i.rmSubRuleData(d);
          else {
            var w = i.parseRule(s);
            d = new Mn(i, w, y), i.bindParser(d);
          }
          i.parseEmit(d), i.syncProp(d), d.parent = r || null, d.root = e, i.setCtx(d), !h && !m && (i.effect(d, "load"), i.targetHook(d, "load")), i.effect(d, "created");
          var D = d.loadChildrenPending();
          if (d.parser.loadChildren === !1 || o(D, d), !r) {
            var E = a(f);
            E > -1 || !f ? i.sort.splice(E + 1, 0, d.id) : i.sort.push(d.id);
          }
          var A = d.rule;
          return d.updated || (d.updated = !0, g.Function(A.update) && i.bus.$once("load-end", function() {
            i.refreshUpdate(d, A.value, "init");
          }), i.effect(d, "loaded")), i.refreshControl(d) && (i.cycleLoad = !0), d;
        }
      }).filter(function(s) {
        return !!s;
      });
      r && (r.children = u);
    },
    refreshControl: function(e) {
      return e.input && e.rule.control && this.useCtrl(e);
    },
    useCtrl: function(e) {
      var r = this, i = Li(e), a = [], o = this.api;
      if (!i.length)
        return !1;
      for (var u = function(h) {
        var m = i[h], y = m.handle || function(D) {
          return (xe[m.condition || "=="] || xe["=="])(D, m.value);
        };
        if (!g.trueArray(m.rule))
          return "continue";
        var w = C(C({}, m), {}, {
          valid: P(function() {
            return y(e.rule.value, o);
          }),
          ctrl: Ui(e, m.rule),
          isHidden: g.String(m.rule[0])
        });
        if (w.valid && w.ctrl || !w.valid && !w.ctrl && !w.isHidden)
          return "continue";
        a.push(w);
      }, s = 0; s < i.length; s++)
        var f = u(s);
      if (!a.length)
        return !1;
      var l = [], c = !1;
      return this.deferSyncValue(function() {
        a.reverse().forEach(function(d) {
          var h = d.isHidden, m = d.valid, y = d.rule, w = d.prepend, D = d.append, E = d.child, A = d.ctrl, x = d.method;
          if (h) {
            m ? e.ctrlRule.push({
              __ctrl: !0,
              children: y,
              valid: m
            }) : A && e.ctrlRule.splice(e.ctrlRule.indexOf(A) >>> 0, 1), l[m ? "push" : "unshift"](function() {
              x === "disabled" || x === "enabled" ? r.api.disabled(!m, y) : x === "display" ? r.api.display(m, y) : x === "required" ? (y.forEach(function(I) {
                r.api.setEffect(I, "required", m);
              }), m || r.api.clearValidateState(y)) : r.api.hidden(!m, y);
            });
            return;
          }
          if (m) {
            c = !0;
            var U = {
              type: "fragment",
              native: !0,
              __ctrl: !0,
              children: y
            };
            e.ctrlRule.push(U), r.bus.$once("load-start", function() {
              w ? o.prepend(U, w, E) : D || E ? o.append(U, D || e.id, E) : e.root.splice(e.root.indexOf(e.origin) + 1, 0, U);
            });
          } else {
            e.ctrlRule.splice(e.ctrlRule.indexOf(A), 1);
            var X = Te(A);
            X && X.rm();
          }
        });
      }), l.length && (this.loading ? l.length && this.bus.$once("load-end", function() {
        l.forEach(function(d) {
          return d();
        });
      }) : l.length && ie(function() {
        l.forEach(function(d) {
          return d();
        });
      })), this.vm.emit("control", e.origin, this.api), this.effect(e, "control"), c;
    },
    reloadRule: function(e) {
      return this._reloadRule(e);
    },
    _reloadRule: function(e) {
      var r = this;
      e || (e = this.rules);
      var i = C({}, this.ctxs);
      this.clearNextTick(), this.initData(e), this.fc.rules = e, this.deferSyncValue(function() {
        r.bus.$once("load-end", function() {
          Object.keys(i).filter(function(a) {
            return r.ctxs[a] === void 0;
          }).forEach(function(a) {
            return r.rmCtx(i[a]);
          }), r.$render.clearCacheAll();
        }), r.reloading = !0, r.loadRule(), r.reloading = !1, r.refresh(), r.bus.$emit("reloading", r.api);
      }), this.bus.$off("next-tick", this.nextReload), this.bus.$once("next-tick", this.nextReload), this.bus.$emit("update", this.api);
    },
    refresh: function() {
      this.vm.setupState.refresh();
    }
  });
}
function Ni(t) {
  var n = kn();
  return Object.keys(n).forEach(function(e) {
    N(t, e) || (t[e] = n[e]);
  }), t;
}
function Li(t) {
  var n = t.rule.control || [];
  return g.Object(n) ? [n] : n;
}
function Ui(t, n) {
  for (var e = 0; e < t.ctrlRule.length; e++) {
    var r = t.ctrlRule[e];
    if (r.children === n)
      return r;
  }
}
function Qt(t) {
  return !!t.rule.__ctrl;
}
function Hi(t) {
  V(t.prototype, {
    setValue: function(e, r, i, a) {
      e.deleted || (e.rule.value = r, this.changeStatus = !0, this.nextRefresh(), this.$render.clearCache(e), this.setFormData(e, i), this.syncValue(), this.valueChange(e, r), this.vm.emit("change", e.field, r, e.origin, this.api, a || !1), this.effect(e, "value"), this.targetHook(e, "value", {
        value: r
      }), this.emitEvent("change", e.field, r, {
        rule: e.origin,
        api: this.api,
        setFlag: a || !1
      }));
    },
    onInput: function(e, r) {
      var i;
      e.input && (this.isQuote(e, i = e.parser.toValue(r, e)) || this.isChange(e, r)) && this.setValue(e, i, r);
    },
    onUpdateValue: function(e, r) {
      var i = this;
      this.deferSyncValue(function() {
        var a = e.getParentGroup(), o = a ? i.subRuleData[a.id] : null, u = {};
        Object.keys(r || {}).forEach(function(s) {
          o && N(o, s) ? u[s] = r[s] : N(i.api.form, s) ? i.api.form[s] = r[s] : i.api.top !== i.api && N(i.api.top.form, s) && (i.api.top.form[s] = r[s]);
        }), Object.keys(u).length && i.api.setChildrenFormData(a.rule, u);
      });
    },
    onBaseInput: function(e, r) {
      this.setFormData(e, r), e.modelValue = r, this.nextRefresh(), this.$render.clearCache(e);
    },
    setFormData: function(e, r) {
      e.modelValue = r;
      var i = e.getParentGroup();
      i && (this.subRuleData[i.id] || (this.subRuleData[i.id] = {}), this.subRuleData[i.id][e.field] = e.rule.value), fe(this.formData, e.id, r);
    },
    rmSubRuleData: function(e) {
      var r = e.getParentGroup();
      r && this.subRuleData[r.id] && delete this.subRuleData[r.id][e.field];
    },
    getFormData: function(e) {
      return this.formData[e.id];
    },
    syncForm: function() {
      var e = this, r = te({}), i = this.fields(), a = [];
      this.options.appendValue !== !1 && Object.keys(this.appendData).reduce(function(o, u) {
        return i.indexOf(u) === -1 && (o[u] = Z(e.appendData, u)), o;
      }, r), i.reduce(function(o, u) {
        var s = (e.fieldCtx[u] || []).filter(function(f) {
          return !e.isIgnore(f.rule);
        })[0] || e.fieldCtx[u][0];
        return e.isIgnore(s.rule) && a.push(u), o[u] = Z(s.rule, "value"), o;
      }, r), this.form = r, this.ignoreFields = a, this.syncValue();
    },
    isIgnore: function(e) {
      return e.ignore === !0 || e.ignore === "hidden" && e.hidden || this.options.ignoreHiddenFields && e.hidden;
    },
    appendValue: function(e) {
      (!e.field || !N(this.appendData, e.field)) && !this.options.forceCoverValue || (e.value = this.appendData[e.field], delete this.appendData[e.field]);
    },
    addSubForm: function(e, r) {
      this.subForm[e.id] = r;
    },
    deferSyncValue: function(e, r) {
      this.deferSyncFn || (this.deferSyncFn = e), this.deferSyncFn.sync || (this.deferSyncFn.sync = r), P(e), this.deferSyncFn === e && (this.deferSyncFn = null, e.sync && this.syncForm());
    },
    syncValue: function() {
      var e = this;
      if (this.deferSyncFn)
        return this.deferSyncFn.sync = !0;
      var r = {};
      Object.keys(this.form).forEach(function(i) {
        e.ignoreFields.indexOf(i) === -1 && (r[i] = e.form[i]);
      }), this.vm.setupState.updateValue(r);
    },
    isChange: function(e, r) {
      return JSON.stringify(this.getFormData(e), Zt) !== JSON.stringify(r, Zt);
    },
    isQuote: function(e, r) {
      return (g.Object(r) || Array.isArray(r)) && r === e.rule.value;
    },
    refreshUpdate: function(e, r, i, a) {
      var o = this;
      if (g.Function(e.rule.update)) {
        var u = P(function() {
          return e.rule.update(r, e.origin, o.api, {
            origin: i || "change",
            linkField: a
          });
        });
        if (u === void 0)
          return;
        e.rule.hidden = u === !0;
      }
    },
    valueChange: function(e, r) {
      this.refreshRule(e, r), this.bus.$emit("change-" + e.field, r);
    },
    refreshRule: function(e, r, i, a) {
      this.refreshControl(e) && (this.$render.clearCacheAll(), this.loadRule(), this.bus.$emit("update", this.api), this.refresh()), this.refreshUpdate(e, r, i, a);
    },
    appendLink: function(e) {
      var r = this, i = e.rule.link;
      g.trueArray(i) && i.forEach(function(a) {
        var o = function() {
          return r.refreshRule(e, e.rule.value, "link", a);
        };
        r.bus.$on("change-" + a, o), e.linkOn.push(function() {
          return r.bus.$off("change-" + a, o);
        });
      });
    },
    fields: function() {
      return Object.keys(this.fieldCtx);
    }
  });
}
function Zt(t, n) {
  return typeof n == "function" ? "" + n : n;
}
var nt = {
  init: function(n) {
  },
  toFormValue: function(n, e) {
    return n;
  },
  toValue: function(n, e) {
    return n;
  },
  mounted: function(n) {
  },
  render: function(n, e) {
    return e.$handle.fc.renderDriver && e.$handle.fc.renderDriver.defaultRender ? e.$handle.fc.renderDriver.defaultRender(e, n) : e.$render.defaultRender(e, n);
  },
  preview: function(n, e) {
    return e.$handle.fc.renderDriver && e.$handle.fc.renderDriver.defaultPreview ? e.$handle.fc.renderDriver.defaultPreview(e, n) : this.render(n, e);
  },
  mergeProp: function(n) {
  }
}, zi = ["field", "value", "vm", "template", "name", "config", "control", "inject", "sync", "payload", "optionsTo", "update", "slotUpdate", "computed", "component", "cache"];
function Gi(t) {
  V(t.prototype, {
    getCtx: function(e) {
      return this.getFieldCtx(e) || this.getNameCtx(e)[0] || this.ctxs[e];
    },
    getCtxs: function(e) {
      return this.fieldCtx[e] || this.nameCtx[e] || (this.ctxs[e] ? [this.ctxs[e]] : []);
    },
    setIdCtx: function(e, r, i) {
      var a = "".concat(i, "Ctx");
      this[a][r] ? this[a][r].push(e) : this[a][r] = [e];
    },
    rmIdCtx: function(e, r, i) {
      var a = "".concat(i, "Ctx"), o = this[a][r];
      if (!o)
        return !1;
      var u = o.splice(o.indexOf(e) >>> 0, 1).length > 0;
      return o.length || delete this[a][r], u;
    },
    getFieldCtx: function(e) {
      return (this.fieldCtx[e] || [])[0];
    },
    getNameCtx: function(e) {
      return this.nameCtx[e] || [];
    },
    setCtx: function(e) {
      var r = e.id, i = e.field, a = e.name, o = e.rule;
      this.ctxs[r] = e, a && this.setIdCtx(e, a, "name"), e.input && (this.setIdCtx(e, i, "field"), this.setFormData(e, e.parser.toFormValue(o.value, e)), this.isMounted && !this.reloading && this.vm.emit("change", e.field, o.value, e.origin, this.api));
    },
    getParser: function(e) {
      var r = this.fc.parsers, i = this.fc.renderDriver;
      if (i) {
        var a = i.parsers || {}, o = a[e.originType] || a[he(e.type)] || a[e.trueType];
        if (o)
          return o;
      }
      return r[e.originType] || r[he(e.type)] || r[e.trueType] || nt;
    },
    bindParser: function(e) {
      e.setParser(this.getParser(e));
    },
    getType: function(e) {
      var r = this.fc.CreateNode.aliasMap, i = r[e] || r[he(e)] || e;
      return he(i);
    },
    noWatch: function(e) {
      this.noWatchFn || (this.noWatchFn = e), P(e), this.noWatchFn === e && (this.noWatchFn = null);
    },
    watchCtx: function(e) {
      var r = this, i = En();
      if (i.filter(function(o) {
        return o[0] !== "_" && o[0] !== "$" && zi.indexOf(o) === -1;
      }).forEach(function(o) {
        var u = Z(e.rule, o), s = o === "children";
        e.refRule[o] = u, e.watch.push(q(s ? function() {
          return g.Function(u.value) ? u.value : j(u.value || []);
        } : function() {
          return u.value;
        }, function(f, l) {
          var c = u.value;
          if (!r.isBreakWatch()) {
            if (s && e.parser.loadChildren === !1) {
              r.$render.clearCache(e), r.nextRefresh();
              return;
            }
            if (r.watching = !0, ie(function() {
              r.targetHook(e, "watch", {
                key: o,
                oldValue: l,
                newValue: c
              });
            }), o === "hidden" && Boolean(c) !== Boolean(l) && (r.$render.clearCacheAll(), ie(function() {
              r.targetHook(e, "hidden", {
                value: c
              });
            })), o === "ignore" && e.input || o === "hidden" && e.input && (e.rule.ignore === "hidden" || r.options.ignoreHiddenFields))
              r.syncForm();
            else if (o === "link") {
              e.link();
              return;
            } else
              ["props", "on", "deep"].indexOf(o) > -1 ? (r.parseInjectEvent(e.rule, c || {}), o === "props" && e.input && r.setFormData(e, e.parser.toFormValue(e.rule.value, e))) : o === "emit" ? r.parseEmit(e) : ["prefix", "suffix"].indexOf(o) > -1 ? c && r.loadFn(c, e.rule) : o === "type" ? (e.updateType(), r.bindParser(e)) : s && (g.Function(l) && (l = e.getPending("children", [])), g.Function(c) && (c = e.loadChildrenPending()), r.updateChildren(e, c, l));
            r.$render.clearCache(e), r.refresh(), r.watching = !1;
          }
        }, {
          deep: !s,
          sync: s
        }));
      }), e.refRule.__$title = Re(function() {
        var o = (M(e.rule.title) === "object" ? e.rule.title.title : e.rule.title) || "";
        if (o) {
          var u = o.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
          u && (o = r.api.t(u[1]));
        }
        return o;
      }), e.refRule.__$info = Re(function() {
        var o = (M(e.rule.info) === "object" ? e.rule.info.info : e.rule.info) || "";
        if (o) {
          var u = o.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
          u && (o = r.api.t(u[1]));
        }
        return o;
      }), e.refRule.__$validate = Re(function() {
        return ae(e.rule.validate).map(function(o) {
          var u = C({}, o);
          if (u.message) {
            var s = u.message.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
            s && (u.message = r.api.t(s[1], {
              title: e.refRule.__$title.value
            }));
          }
          if (g.Function(u.validator)) {
            var f = e;
            return u.validator = function() {
              for (var l, c = arguments.length, d = new Array(c), h = 0; h < c; h++)
                d[h] = arguments[h];
              return (l = o.validator).call.apply(l, [{
                that: this,
                id: f.id,
                field: f.field,
                rule: f.rule,
                api: f.$handle.api
              }].concat(d));
            }, u;
          }
          return u;
        });
      }), e.input) {
        var a = Z(e.rule, "value");
        e.watch.push(q(function() {
          return a.value;
        }, function() {
          var o = e.parser.toFormValue(a.value, e);
          r.isChange(e, o) && r.setValue(e, a.value, o, !0);
        }));
      }
      this.bus.$once("load-end", function() {
        var o = e.rule.computed;
        !o || (M(o) !== "object" && (o = {
          value: o
        }), Object.keys(o).forEach(function(u) {
          var s = void 0, f = Re(function() {
            var c = o[u];
            if (!!c) {
              var d = r.compute(e, c);
              return c.linkage && d === void 0 ? s : d;
            }
          }), l = function(d) {
            u === "value" ? r.onInput(e, d) : u[0] === "$" ? r.api.setEffect(e.id, u, d) : je(e.rule, u, d);
          };
          (u === "value" ? [void 0, null, ""].indexOf(e.rule.value) > -1 : f.value !== pe(e.rule, u)) && l(f.value), e.watch.push(q(f, function(c) {
            s = c, setTimeout(function() {
              l(c);
            });
          }));
        }));
      }), this.watchEffect(e);
    },
    compute: function(e, r) {
      var i = this, a;
      if (M(r) === "object") {
        var o = e.getParentGroup(), u = function l(c) {
          if (c = Array.isArray(c) ? {
            mode: "AND",
            group: c
          } : c, !g.trueArray(c.group))
            return !0;
          for (var d = c.mode === "OR", h = !0, m = function(E) {
            var A = c.group[E], x = void 0, U = A.field;
            if (A.variable && (U = JSON.stringify(i.fc.getLoadData(A.variable) || "")), A.mode ? x = l(A) : xe[A.condition] ? g.Function(A.handler) ? x = P(function() {
              return A.handler(i.api, e.rule);
            }) : x = new Function("$condition", "$val", "$form", "$group", "$rule", "with($form){with(this){with($group){ return $condition['".concat(A.condition, "'](").concat(U, ", ").concat(A.compare ? A.compare : "$val", "); }}}")).call(i.api.form, xe, A.value, i.api.top.form, o ? i.subRuleData[o.id] || {} : {}, e.rule) : x = !1, d && x)
              return {
                v: !0
              };
            d || (h = h && x);
          }, y = 0; y < c.group.length; y++) {
            var w = m(y);
            if (M(w) === "object")
              return w.v;
          }
          return d ? !1 : h;
        }, s = u(r);
        return s = r.invert === !0 ? !s : s, r.linkage ? s ? P(function() {
          return i.computeValue(r.linkage, e, o);
        }, void 0) : void 0 : s;
      } else if (g.Function(r))
        a = function() {
          return r(i.api.form, i.api);
        };
      else {
        var f = e.getParentGroup();
        a = function() {
          return i.computeValue(r, e, f);
        };
      }
      return P(a, void 0);
    },
    computeValue: function(e, r, i) {
      var a = this, o = Object.keys(this.fc.formulas).reduce(function(u, s) {
        return u[s] = function() {
          for (var f, l = arguments.length, c = new Array(l), d = 0; d < l; d++)
            c[d] = arguments[d];
          return (f = a.fc.formulas[s]).call.apply(f, [{
            that: this,
            rule: r.rule,
            api: a.api,
            fc: a.fc
          }].concat(c));
        }, u;
      }, {});
      return new Function("$formulas", "$form", "$group", "$rule", "$api", "with($form){with(this){with($group){with($formulas){ return ".concat(e, " }}}}")).call(this.api.form, o, this.api.top.form, i ? this.subRuleData[i.id] || {} : {}, r.rule, this.api);
    },
    updateChildren: function(e, r, i) {
      var a = this;
      this.deferSyncValue(function() {
        i && i.forEach(function(o) {
          (r || []).indexOf(o) === -1 && o && !g.String(o) && o.__fc__ && o.__fc__.parent === e && a.rmCtx(o.__fc__);
        }), g.trueArray(r) && (a.loadChildren(r, e), a.bus.$emit("update", a.api));
      });
    },
    rmSub: function(e) {
      var r = this;
      g.trueArray(e) && e.forEach(function(i) {
        i && i.__fc__ && r.rmCtx(i.__fc__);
      });
    },
    rmCtx: function(e) {
      var r = this;
      if (!e.deleted) {
        var i = e.id, a = e.field, o = e.input, u = e.name;
        ke(this.ctxs, i), ke(this.formData, i), ke(this.subForm, i), ke(this.vm.setupState.ctxInject, i);
        var s = e.getParentGroup();
        s && this.subRuleData[s.id] && ke(this.subRuleData[s.id], a), e.group && ke(this.subRuleData, i), o && this.rmIdCtx(e, a, "field"), u && this.rmIdCtx(e, u, "name"), o && !N(this.fieldCtx, a) && ke(this.form, a), this.deferSyncValue(function() {
          if (!r.reloading) {
            if (e.parser.loadChildren !== !1) {
              var l = e.getPending("children", e.rule.children);
              g.trueArray(l) && l.forEach(function(c) {
                return c.__fc__ && r.rmCtx(c.__fc__);
              });
            }
            e.root === r.rules && r.vm.setupState.renderRule();
          }
        }, o);
        var f = this.sort.indexOf(i);
        return f > -1 && this.sort.splice(f, 1), this.$render.clearCache(e), e.delete(), this.effect(e, "deleted"), this.targetHook(e, "deleted"), o && !this.fieldCtx[a] && this.vm.emit("remove-field", a, e.rule, this.api), e.rule.__ctrl || this.vm.emit("remove-rule", e.rule, this.api), e;
      }
    }
  });
}
function Ji(t) {
  V(t.prototype, {
    mounted: function() {
      var e = this, r = function() {
        e.isMounted = !0, e.lifecycle("mounted");
      };
      this.pageEnd ? r() : this.bus.$once("page-end", r);
    },
    lifecycle: function(e) {
      this.fc.targetFormDriver(e, this.api, this.fc), this.vm.emit(e, this.api), this.emitEvent(e, this.api);
    },
    emitEvent: function(e) {
      for (var r, i = arguments.length, a = new Array(i > 1 ? i - 1 : 0), o = 1; o < i; o++)
        a[o - 1] = arguments[o];
      var u = this.options[e] || this.options[he("on-" + e)];
      if (u) {
        var s = Fe(u);
        g.Function(s) && P(function() {
          return s.apply(void 0, a);
        });
      }
      (r = this.bus).$emit.apply(r, [e].concat(a));
    },
    targetHook: function(e, r, i) {
      var a, o, u = this, s = (a = e.prop) === null || a === void 0 || (o = a.hook) === null || o === void 0 ? void 0 : o[r];
      s && (s = Array.isArray(s) ? s : [s], s.forEach(function(f) {
        P(function() {
          return f(C(C({}, i || {}), {}, {
            rule: e.rule,
            api: u.api
          }));
        });
      }));
    }
  });
}
function Yi(t) {
  V(t.prototype, {
    useProvider: function() {
      var e = this, r = this.fc.providers;
      Object.keys(r).forEach(function(i) {
        var a = r[i];
        g.Function(a) && (a = a(e.fc)), a._c = Wi(a), e.onEffect(a), e.providers[i] = a;
      });
    },
    onEffect: function(e) {
      var r = this, i = [];
      (e._c || ["*"]).forEach(function(a) {
        var o = a === "*" ? "*" : r.getType(a);
        i.indexOf(o) > -1 || (i.push(o), r.bus.$on("p:".concat(e.name, ":").concat(o, ":").concat(e.input ? 1 : 0), function(u, s) {
          e[u] && e[u].apply(e, j(s));
        }));
      }), e._used = i;
    },
    watchEffect: function(e) {
      var r = this, i = {
        required: function() {
          var o, u;
          return (N(e.rule, "$required") ? e.rule.$required : (o = e.rule) === null || o === void 0 || (u = o.effect) === null || u === void 0 ? void 0 : u.required) || !1;
        }
      };
      Object.keys(e.rule.effect || {}).forEach(function(a) {
        i[a] = function() {
          return e.rule.effect[a];
        };
      }), Object.keys(e.rule).forEach(function(a) {
        a[0] === "$" && (i[a.substr(1)] = function() {
          return e.rule[a];
        });
      }), Object.keys(i).forEach(function(a) {
        e.watch.push(q(i[a], function(o) {
          r.effect(e, "watch", W({}, a, o));
        }, {
          deep: !0
        }));
      });
    },
    ruleEffect: function(e, r, i) {
      this.emitEffect({
        rule: e,
        input: !!e.field,
        type: this.getType(e.type)
      }, r, i);
    },
    effect: function(e, r, i) {
      this.emitEffect({
        rule: e.rule,
        input: e.input,
        type: e.trueType,
        ctx: e,
        custom: i
      }, r);
    },
    getEffect: function(e, r) {
      if (N(e, "$" + r))
        return e["$" + r];
      if (N(e, "effect") && N(e.effect, r))
        return e.effect[r];
    },
    emitEffect: function(e, r, i) {
      var a = this, o = e.ctx, u = e.rule, s = e.input, f = e.type, l = e.custom;
      if (!(!f || ["fcFragment", "fragment"].indexOf(f) > -1)) {
        var c = l || Object.keys(u).reduce(function(d, h) {
          return h[0] === "$" && (d[h.substr(1)] = u[h]), d;
        }, C({}, u.effect || {}));
        Object.keys(c).forEach(function(d) {
          var h = a.providers[d];
          if (!(!h || h.input && !s)) {
            var m;
            if (!h._c)
              m = "*";
            else if (h._used.indexOf(f) > -1)
              m = f;
            else
              return;
            var y = C({
              value: c[d],
              getValue: function() {
                return a.getEffect(u, d);
              }
            }, i || {});
            o && (y.getProp = function() {
              return o.effectData(d);
            }, y.clearProp = function() {
              return o.clearEffectData(d);
            }, y.mergeProp = function(w) {
              return Ce(y.getProp(), [w]);
            }, y.id = o.id), a.bus.$emit("p:".concat(d, ":").concat(m, ":").concat(h.input ? 1 : 0), r, [y, u, a.api]);
          }
        });
      }
    }
  });
}
function qi(t) {
  return t.filter(function(n, e, r) {
    return r.indexOf(n, 0) === e;
  });
}
function Wi(t) {
  var n = t.components;
  if (Array.isArray(n)) {
    var e = qi(n.filter(function(r) {
      return r !== "*";
    }));
    return e.length ? e : !1;
  } else
    return g.String(n) ? [n] : !1;
}
function ye(t) {
  var n = this;
  Pn(this, {
    options: function() {
      return t.options.value || {};
    },
    bus: function() {
      return t.bus;
    },
    preview: function() {
      return t.vm.props.preview != null ? t.vm.props.preview : t.options.value.preview || !1;
    }
  }), V(this, {
    fc: t,
    vm: t.vm,
    watching: !1,
    loading: !1,
    reloading: !1,
    noWatchFn: null,
    deferSyncFn: null,
    isMounted: !1,
    formData: te({}),
    subRuleData: te({}),
    subForm: {},
    form: te({}),
    appendData: {},
    ignoreFields: [],
    providers: {},
    cycleLoad: null,
    loadedId: 1,
    nextTick: null,
    changeStatus: !1,
    pageEnd: !0,
    nextReload: function() {
      n.lifecycle("reload");
    }
  }), this.initData(t.rules), this.$manager = new t.manager(this), this.$render = new Tt(this), this.api = t.extendApiFn.reduce(function(e, r) {
    return V(e, P(function() {
      return r(e, n);
    }, {})), e;
  }, Ri(this));
}
V(ye.prototype, {
  initData: function(n) {
    V(this, {
      ctxs: {},
      fieldCtx: {},
      nameCtx: {},
      sort: [],
      rules: n
    });
  },
  init: function() {
    this.updateAppendData(), this.useProvider(), this.usePage(), this.loadRule(), this.$manager.__init(), this.lifecycle("created");
  },
  updateAppendData: function() {
    this.appendData = C(C(C({}, this.options.formData || {}), this.fc.vm.props.modelValue || {}), this.appendData);
  },
  isBreakWatch: function() {
    return this.loading || this.noWatchFn || this.reloading;
  },
  beforeFetch: function(n) {
    var e = this;
    return new Promise(function(r) {
      var i = e.options.beforeFetch && P(function() {
        return e.options.beforeFetch(n, {
          api: e.api
        });
      });
      i && g.Function(i.then) ? i.then(r) : r();
    });
  }
});
Pi(ye);
ki(ye);
xi(ye);
Mi(ye);
Hi(ye);
Gi(ye);
Ji(ye);
Yi(ye);
var Ki = "fcFragment", vt = J({
  name: Ki,
  inheritAttrs: !1,
  props: ["vnode"],
  render: function() {
    return this.vnode;
  }
});
function Xi(t) {
  return Object.keys(t).map(function(n) {
    var e = t[n], r = pn(n);
    if (!!r)
      return [r, e.value, e.arg, e.modifiers];
  }).filter(function(n) {
    return !!n;
  });
}
function en(t, n) {
  var e = t.directives;
  return e ? (Array.isArray(e) || (e = [e]), dn(n, e.reduce(function(r, i) {
    return r.concat(Xi(i));
  }, []))) : n;
}
function Qi() {
  var t = {};
  function n() {
  }
  return V(n.prototype, {
    make: function(r, i, a) {
      return en(i, this.h(r, Yt(i), a));
    },
    makeComponent: function(r, i, a) {
      try {
        return en(i, $(r, Yt(i), a));
      } catch (o) {
        return console.error(o), $("");
      }
    },
    h: function(r, i, a) {
      var o = wt().appContext.config.isNativeTag(r);
      o && delete i.formCreateInject;
      try {
        return $(o ? r : O(r), i, a);
      } catch (u) {
        return console.error(u), $("");
      }
    },
    aliasMap: t
  }), V(n, {
    aliasMap: t,
    alias: function(r, i) {
      t[r] = i;
    },
    use: function(r) {
      Object.keys(r).forEach(function(i) {
        var a = Ye(i), o = Bn(i).toLocaleLowerCase(), u = r[i];
        [i, a, o].forEach(function(s) {
          n.alias(i, u), n.prototype[s] = function(f, l) {
            return this.make(u, f, l);
          };
        });
      });
    }
  }), n;
}
function Zi(t) {
  var n = /* @__PURE__ */ function(e) {
    dr(i, e);
    var r = vr(i);
    function i() {
      return cr(this, i), r.apply(this, arguments);
    }
    return i;
  }(Nn);
  return Object.assign(n.prototype, t), n;
}
function Nn(t) {
  V(this, {
    $handle: t,
    vm: t.vm,
    options: {},
    ref: "fcForm",
    mergeOptionsRule: {
      normal: ["form", "row", "info", "submitBtn", "resetBtn"]
    }
  }), this.updateKey(), this.init();
}
V(Nn.prototype, {
  __init: function() {
    var n = this;
    this.$render = this.$handle.$render, this.$r = function() {
      var e;
      return (e = n.$render).renderRule.apply(e, arguments);
    };
  },
  updateKey: function() {
    this.key = ft();
  },
  init: function() {
  },
  update: function() {
  },
  beforeRender: function() {
  },
  form: function() {
    return this.vm.refs[this.ref];
  },
  getSlot: function(n) {
    var e = function r(i) {
      if (i) {
        var a = i.slots[n];
        return a || r(i.setupState.parent);
      }
    };
    return e(this.vm);
  },
  mergeOptions: function(n, e) {
    var r = this;
    return De(n.map(function(i) {
      return r.tidyOptions(i);
    }), e, this.mergeOptionsRule);
  },
  updateOptions: function(n) {
    this.$handle.fc.targetFormDriver("updateOptions", n, {
      handle: this.$handle,
      api: this.$handle.api
    }), this.options = this.mergeOptions([n], this.getDefaultOptions()), this.update();
  },
  tidyOptions: function(n) {
    return n;
  },
  tidyRule: function(n) {
  },
  mergeProp: function(n) {
  },
  getDefaultOptions: function() {
    return {};
  },
  render: function(n) {
  }
});
var ea = function(n) {
  var e = {
    name: "loadData",
    _fn: [],
    mounted: function(i, a, o) {
      this.deleted(i);
      var u = ae(i.getValue()), s = [];
      u.forEach(function(f) {
        if (f && (f.attr || f.template)) {
          var l = function(m) {
            var y;
            f.template ? y = n.$handle.loadStrVar(f.template, m) : y = m(f.attr, f.default), f.copy !== !1 && (y = de(y));
            var w = f.modify ? a : i.getProp();
            f.to === "child" ? w.children ? w.children[0] = y : w.children = [y] : je(w, f.to || "options", y), o.sync(a);
          }, c = function(m) {
            return l(m);
          }, d = n.watchLoadData(c);
          l = Be(l, f.wait || 300), f.watch !== !1 ? s.push(d) : d();
        }
      }), this._fn[i.id] = s;
    },
    deleted: function(i) {
      this._fn[i.id] && this._fn[i.id].forEach(function(a) {
        a();
      }), i.clearProp();
    }
  };
  return e.watch = e.mounted, e;
}, ta = function(n) {
  var e = {
    name: "t",
    _fn: [],
    loaded: function(i, a, o) {
      this.deleted(i);
      var u = i.getValue() || {}, s = [];
      Object.keys(u).forEach(function(f) {
        var l = u[f];
        if (l) {
          var c = M(l) === "object", d = function(w) {
            var D = n.t(c ? l.attr : l, c ? l.params : null, w), E = c && l.modify ? a : i.getProp();
            f === "child" ? E.children ? E.children[0] = D : E.children = [D] : je(E, f, D), o.sync(a);
          }, h = function(w) {
            return d(w);
          }, m = n.watchLoadData(h);
          d = Be(d, l.wait || 300), l.watch !== !1 ? s.push(m) : m();
        }
      }), this._fn[i.id] = s;
    },
    deleted: function(i) {
      this._fn[i.id] && this._fn[i.id].forEach(function(a) {
        a();
      }), i.clearProp();
    }
  };
  return e.watch = e.loaded, e;
}, Rt = {
  name: "componentValidate",
  load: function(n, e, r) {
    var i = n.getValue();
    if (!i || i.method === !1)
      n.clearProp(), r.clearValidateState([e.field]);
    else {
      g.Object(i) || (i = {
        method: i
      });
      var a = i.method;
      delete i.method, n.getProp().validate = [C(C({}, i), {}, {
        validator: function() {
          var u = Te(e);
          if (u) {
            for (var s = arguments.length, f = new Array(s), l = 0; l < s; l++)
              f[l] = arguments[l];
            return r.exec.apply(r, [u.id, g.String(a) ? a : "formCreateValidate"].concat(f, [{
              attr: n,
              rule: e,
              api: r
            }]));
          }
        }
      })];
    }
  },
  watch: function() {
    Rt.load.apply(Rt, arguments);
  }
}, na = function(n) {
  function e(a) {
    return g.String(a) && (a = {
      action: a,
      to: "options"
    }), a;
  }
  function r(a, o, u) {
    var s = a.value;
    i.deleted(a), g.Function(s) && (s = s(o, u)), s = e(s);
    var f = function(m) {
      m === void 0 ? a.clearProp() : je(a.getProp(), s.to || "options", m), u.sync(o);
    };
    if (!s || !s.action && !s.key) {
      f(void 0);
      return;
    }
    if (s = de(s), s.to || (s.to = "options"), s.key) {
      var l = n.$handle.options.globalData[s.key];
      if (!l) {
        f(void 0);
        return;
      }
      if (l.type === "static") {
        f(l.data);
        return;
      } else
        s = C(C({}, s), l);
    }
    var c = s.onError, d = function() {
      if (!a.getValue())
        return a.clearProp(), u.sync(o), !0;
    };
    i._fn[a.id] = n.watchLoadData(Be(function(h, m) {
      if (m && s.watch === !1)
        return i._fn[a.id]();
      var y = n.$handle.loadFetchVar(de(s), h), w = C(C({
        headers: {}
      }, y), {}, {
        onSuccess: function(E, A) {
          if (!d()) {
            var x = function(I) {
              return A ? I : N(I, "data") ? I.data : I;
            }, U = Fe(y.parse);
            g.Function(U) ? x = U : U && g.String(U) && (x = function(I) {
              return pe(I, U);
            }), f(x(E, o, u)), u.sync(o);
          }
        },
        onError: function(E) {
          f(void 0), !d() && (c || function(A) {
            return It(A.message || "fetch fail " + y.action);
          })(E, o, u);
        }
      });
      n.$handle.beforeFetch(w, {
        rule: o,
        api: u
      }).then(function() {
        if (g.Function(y.action)) {
          y.action(o, u).then(function(D) {
            w.onSuccess(D, !0);
          }).catch(function(D) {
            w.onError(D);
          });
          return;
        }
        P(function() {
          return n.create.fetch(w, {
            inject: a,
            rule: o,
            api: u
          });
        });
      });
    }, s.wait || 600));
  }
  var i = {
    name: "fetch",
    _fn: [],
    mounted: function() {
      r.apply(void 0, arguments);
    },
    watch: function() {
      r.apply(void 0, arguments);
    },
    deleted: function(o) {
      this._fn[o.id] && this._fn[o.id](), o.clearProp();
    }
  };
  return i;
}, ra = {
  fetch: na,
  loadData: ea,
  t: ta,
  componentValidate: Rt
}, ia = "html", aa = {
  name: ia,
  loadChildren: !1,
  render: function(n, e) {
    return e.prop.props.innerHTML = n.default(), e.vNode.make(e.prop.props.tag || "div", e.prop);
  },
  renderChildren: function(n) {
    return {
      default: function() {
        return n.filter(function(r) {
          return g.String(r);
        }).join("");
      }
    };
  }
};
function oa(t) {
  t = t + "=";
  for (var n = decodeURIComponent(document.cookie), e = n.split(";"), r = 0; r < e.length; r++) {
    for (var i = e[r]; i.charAt(0) === " "; )
      i = i.substring(1);
    if (i.indexOf(t) === 0) {
      i = i.substring(t.length, i.length);
      try {
        return JSON.parse(i);
      } catch {
        return i;
      }
    }
  }
  return null;
}
function ua(t) {
  var n = localStorage.getItem(t);
  if (n)
    try {
      return JSON.parse(n);
    } catch {
      return n;
    }
  return null;
}
function Ln(t, n) {
  if (!n)
    return null;
  var e = n.split("."), r = t(e.shift());
  return e.length ? r == null ? null : pe(r, e) : r;
}
function sa(t) {
  return Ln(oa, t);
}
function la(t) {
  return Ln(ua, t);
}
function fa(t, n) {
  var e;
  return arguments.length === 2 ? (e = arguments[1], n = e[t]) : e = arguments[2], {
    id: n,
    prop: e
  };
}
function gt() {
  return fa.apply(void 0, ["name"].concat(Array.prototype.slice.call(arguments)));
}
function ca(t) {
  var n = t.key || [], e = t.array || [], r = t.normal || [];
  Vt.push.apply(Vt, j(n)), ot.push.apply(ot, j(e)), ut.push.apply(ut, j(r)), Tn([].concat(j(n), j(e), j(r)));
}
var da = 1, le = {};
function Un(t) {
  var n = W({}, vt.name, vt), e = {}, r = {}, i = {}, a = {}, o = [], u = [], s = [t.extendApi], f = C({}, ra), l = Si(), c = {
    global: {}
  }, d = te({}), h = Qi(), m = {}, y = t.isMobile === !0, w = {};
  ca(t.attrs || {});
  function D(v) {
    var p = le[v];
    if (Array.isArray(p))
      return p.map(function(b) {
        return b.api();
      });
    if (p)
      return p.api();
  }
  function E(v) {
    o.push(v);
  }
  function A() {
    var v = gt.apply(void 0, arguments);
    v.id && v.prop && (r[v.id] = v.prop);
  }
  function x() {
    var v = gt.apply(void 0, arguments);
    v.id && v.prop && (f[v.id] = g.Function(v.prop) ? v.prop : C(C({}, v.prop), {}, {
      name: v.id
    }));
  }
  function U(v) {
    h.use(v);
  }
  function X() {
    var v = gt.apply(void 0, arguments);
    if (!v.id || !v.prop)
      return nt;
    var p = he(v.id), b = v.prop, _ = b.merge === !0 ? e[p] : void 0;
    e[p] = Qe(b, _ || nt), l[p] = re(p), b.maker && V(l, b.maker);
  }
  function I(v, p) {
    var b;
    if (g.String(v)) {
      if (b = v, p === void 0)
        return n[b];
    } else
      b = v.displayName || v.name, p = v;
    if (!(!b || !p)) {
      var _ = he(b);
      n[b] = p, n[_] = p, delete h.aliasMap[b], delete h.aliasMap[_], delete e[b], delete e[_], p.formCreateParser && X(b, p.formCreateParser);
    }
  }
  function T() {
    return bi(pt, n, r);
  }
  function z(v, p) {
    var b = T();
    return sr({
      data: function() {
        return te({
          rule: v,
          option: p
        });
      },
      render: function() {
        return ue(b, C({
          ref: "fc"
        }, this.$data));
      }
    });
  }
  function _e() {
    return vt;
  }
  function We(v, p) {
    return g.Function(v.install) ? v.install(Ve, p) : g.Function(v) && v(Ve, p), this;
  }
  function Ve(v, p) {
    var b = z(v, p || {});
    o.forEach(function(S) {
      P(function() {
        return S(Ve, b);
      });
    });
    var _ = document.createElement("div");
    ((p == null ? void 0 : p.el) || document.body).appendChild(_);
    var F = b.mount(_);
    return F.$refs.fc.fapi;
  }
  Qe(Ve, w);
  function Yn(v) {
    var p = C({}, t);
    return v ? p.inherit = {
      components: n,
      parsers: e,
      directives: r,
      modelFields: i,
      providers: f,
      useApps: o,
      maker: l,
      formulas: m,
      loadData: d
    } : delete p.inherit, Un(p);
  }
  function qn(v, p) {
    i[v] = p;
  }
  function Wn(v, p) {
    m[v] = p;
  }
  function Kn(v, p) {
    var b = a[v] || {}, _ = b.parsers || {};
    p.parsers && Object.keys(p.parsers).forEach(function(F) {
      _[F] = Qe(p.parsers[F], nt);
    }), p.name = v, a[v] = C(C(C({}, b), p), {}, {
      parsers: _
    });
  }
  function Ke(v) {
    v && Object.keys(le).forEach(function(p) {
      var b = Array.isArray(le[p]) ? le[p] : [le[p]];
      b.forEach(function(_) {
        _.bus.$emit("$loadData." + v);
      });
    });
  }
  function ct(v, p) {
    je(d, v, p), Ke(v);
  }
  function dt(v, p) {
    var b = function() {
      for (var F = arguments.length, S = new Array(F), B = 0; B < F; B++)
        S[B] = arguments[B];
      return P(function() {
        return p.apply(void 0, S);
      });
    };
    b._driver = !0, ct(v, b);
  }
  function xt(v, p) {
    var b = (v || "").split(".");
    v = b.shift();
    var _ = b.join(".");
    if (N(d, v)) {
      var F = d[v];
      return F && F._driver ? F = F(_) : b.length && (F = pe(F, b)), F == null || F === "" ? p : F;
    } else
      return p;
  }
  function Xn(v) {
    s.push(v);
  }
  function Qn(v) {
    delete d[v], Ke(v);
  }
  function Zn(v, p) {
    u.push({
      name: v,
      callback: p
    });
  }
  function pt(v) {
    var p = this;
    V(this, {
      id: da++,
      create: Ve,
      vm: v,
      manager: Zi(t.manager),
      parsers: e,
      providers: f,
      modelFields: i,
      formulas: m,
      isMobile: y,
      rules: v.props.rule,
      name: v.props.name || ft(),
      inFor: v.props.inFor,
      prop: {
        components: n,
        directives: r
      },
      drivers: a,
      renderDriver: null,
      refreshData: Ke,
      loadData: d,
      CreateNode: h,
      bus: new gn(),
      unwatch: [],
      options: Dt({}),
      extendApiFn: s,
      fetchCache: /* @__PURE__ */ new WeakMap(),
      tmpData: te({})
    }), u.forEach(function(b) {
      p.bus.$on(b.name, b.callback);
    }), ie(function() {
      q(p.options, function() {
        p.$handle.$manager.updateOptions(p.options.value), p.api().refresh();
      }, {
        deep: !0
      });
    }), V(v.appContext.components, n), V(v.appContext.directives, r), this.$handle = new ye(this), this.name && (this.inFor ? (le[this.name] || (le[this.name] = []), le[this.name].push(this)) : le[this.name] = this);
  }
  pt.isMobile = y, V(pt.prototype, {
    init: function() {
      var p = this;
      this.isSub() && this.unwatch.push(q(function() {
        return p.vm.setupState.parent.setupState.fc.options.value;
      }, function() {
        p.initOptions(), p.$handle.api.refresh();
      }, {
        deep: !0
      })), this.vm.props.driver && (this.renderDriver = M(this.vm.props.driver) === "object" ? this.vm.props.driver : this.drivers[this.vm.props.driver]), !this.renderDriver && this.vm.setupState.parent && (this.renderDriver = this.vm.setupState.parent.setupState.fc.renderDriver), this.renderDriver || (this.renderDriver = this.drivers.default), this.initOptions(), this.$handle.init();
    },
    targetFormDriver: function(p) {
      for (var b = this, _ = arguments.length, F = new Array(_ > 1 ? _ - 1 : 0), S = 1; S < _; S++)
        F[S - 1] = arguments[S];
      if (this.renderDriver && this.renderDriver[p])
        return P(function() {
          var B;
          return (B = b.renderDriver)[p].apply(B, F);
        });
    },
    t: function(p, b, _) {
      var F = _ ? _("$t." + p) : this.globalLanguageDriver(p);
      return F == null && this.vm.appContext.config.globalProperties.$i18n ? this.vm.appContext.config.globalProperties.$i18n.t(p, b) : (F == null && (F = ""), F && b && Object.keys(b).forEach(function(S) {
        var B = new RegExp("{".concat(S, "}"), "g");
        F = F.replace(B, b[S]);
      }), F);
    },
    globalDataDriver: function(p) {
      var b = this, _ = p.split("."), F = _.shift(), S = this.options.value.globalData && this.options.value.globalData[F];
      if (S) {
        if (S.type === "static")
          return pe(S.data, _);
        var B, Q = this.fetchCache.get(S);
        if (Q) {
          if (Q.status && (B = pe(Q.data, _)), !Q.loading)
            return B;
          Q.loading = !1, this.fetchCache.set(S, Q);
        } else
          this.fetchCache.set(S, {
            status: !1
          });
        var H = Be(function() {
          Ne();
          var ve = b.fetchCache.get(S);
          b.options.value.globalData && Object.values(b.options.value.globalData).indexOf(S) !== -1 ? (ve && (ve.loading = !0, b.fetchCache.set(S, ve)), b.bus.$emit("$loadData.$globalData." + F)) : b.fetchCache.delete(S);
        }, S.wait || 600), $e = function(Se) {
          b.fetchCache.set(S, {
            status: !0,
            data: Se
          }), b.bus.$emit("$loadData.$globalData." + F);
        }, Ie = function(Se, Ee) {
          if (Ee && S.watch === !1)
            return Ne();
          if (Ee) {
            H();
            return;
          }
          var ht = b.$handle.loadFetchVar(Ot(S), Se);
          b.$handle.api.fetch(ht).then(function(Pe) {
            $e(Pe);
          }).catch(function(Pe) {
            $e(null);
          });
        }, Ne = this.watchLoadData(Ie);
        return this.unwatch.push(Ne), B;
      }
    },
    getLocale: function() {
      var p = this.vm.setupState.top.props.locale;
      return p && M(p) === "object" ? p.name : typeof p == "string" ? p : this.vm.appContext.config.globalProperties.$i18n && this.vm.appContext.config.globalProperties.$i18n.locale ? this.vm.appContext.config.globalProperties.$i18n.locale : "zh-cn";
    },
    globalLanguageDriver: function(p) {
      var b = this.vm.setupState.top.props.locale, _ = void 0;
      if (b && M(b) === "object" && (_ = pe(b, p)), _ == null) {
        var F = this.options.value.language || {}, S = this.getLocale();
        _ = pe(F[S], p);
      }
      return _;
    },
    globalVarDriver: function(p) {
      var b = this, _ = p.split("."), F = _.shift(), S = this.options.value.globalVariable && this.options.value.globalVariable[F];
      if (S) {
        var B = g.Function(S) ? S : S.handle;
        if (B) {
          var Q, H = this.watchLoadData(function($e, Ie) {
            if (Ie)
              return H(), b.bus.$emit("$loadData.$var." + F), Q;
            Q = P(function() {
              return B($e, b.$handle.api);
            });
          });
          return this.unwatch.push(H), Q;
        }
      }
    },
    setData: function(p, b, _) {
      _ ? ct(p, b) : (je(this.vm.setupState.top.setupState.fc.tmpData, p, b), this.bus.$emit("$loadData." + p));
    },
    getLoadData: function(p, b) {
      var _ = null;
      if (p != null) {
        var F = p.split("."), S = F.shift();
        if (S === "$topForm")
          _ = this.$handle.api.top.formData();
        else if (S === "$form")
          _ = this.$handle.api.formData();
        else if (S === "$options")
          _ = this.options.value;
        else if (S === "$globalData")
          _ = this.globalDataDriver(F.join(".")), F = [];
        else if (S === "$var")
          _ = this.globalVarDriver(F.join(".")), F = [];
        else if (S === "$locale")
          _ = this.getLocale(), F = [];
        else if (S === "$t")
          _ = this.globalLanguageDriver(F.join(".")), F = [];
        else {
          var B = this.vm.setupState.top.setupState.fc.tmpData;
          _ = N(B, S) ? pe(B, p) : xt(p), F = [];
        }
        _ && F.length && (_ = pe(_, F));
      }
      return _ == null || _ === "" ? b : _;
    },
    watchLoadData: function(p) {
      var b = this, _ = {}, F = function(H) {
        P(function() {
          p(S, H);
        });
      }, S = function(H, $e) {
        if (_[H])
          return _[H].val;
        var Ie = Re(function() {
          return b.getLoadData(H, $e);
        }), Ne = H.split("."), ve = Ne.shift(), Se = Ne.shift() || "", Ee = Be(function() {
          var Pe = b.getLoadData(H, $e);
          if (_[H])
            JSON.stringify(Pe) !== JSON.stringify(_[H].val) && (_[H].val = Pe, F(!0));
          else
            return;
        }, 0), ht = q(Ie, function(Pe) {
          Ee();
        });
        return b.bus.$on("$loadData." + ve, Ee), Se && b.bus.$on("$loadData." + ve + "." + Se, Ee), _[H] = {
          fn: function() {
            b.bus.$off("$loadData." + ve, Ee), Se && b.bus.$off("$loadData." + ve + "." + Se, Ee), ht();
          },
          val: Ie.value
        }, Ie.value;
      };
      F(!1);
      var B = function() {
        Object.keys(_).forEach(function(H) {
          return _[H].fn();
        }), _ = {};
      };
      return this.unwatch.push(B), B;
    },
    isSub: function() {
      return this.vm.setupState.parent && this.vm.props.extendOption;
    },
    initOptions: function() {
      this.options.value = {};
      var p = C({
        formData: {},
        submitBtn: {},
        resetBtn: {},
        globalEvent: {},
        globalData: {}
      }, de(c));
      this.isSub() && (p = this.mergeOptions(p, this.vm.setupState.parent.setupState.fc.options.value || {}, !0)), p = this.mergeOptions(p, this.vm.props.option), this.updateOptions(p);
    },
    mergeOptions: function(p, b, _) {
      return b = de(b), _ && ["page", "onSubmit", "mounted", "reload", "formData", "el", "globalClass", "style"].forEach(function(F) {
        delete b[F];
      }), b.global && (p.global = Ci(p.global, b.global), delete b.global), this.$handle.$manager.mergeOptions([b], p), p;
    },
    updateOptions: function(p) {
      this.options.value = this.mergeOptions(this.options.value, p), this.$handle.$manager.updateOptions(this.options.value), this.bus.$emit("$loadData.$options");
    },
    api: function() {
      return this.$handle.api;
    },
    render: function() {
      return this.$handle.render();
    },
    mounted: function() {
      this.$handle.mounted();
    },
    unmount: function() {
      var p = this;
      if (this.name)
        if (this.inFor) {
          var b = le[this.name].indexOf(this);
          le[this.name].splice(b, 1);
        } else
          delete le[this.name];
      u.forEach(function(_) {
        p.bus.$off(_.name, _.callback);
      }), this.tmpData = {}, this.unwatch.forEach(function(_) {
        return _();
      }), this.unwatch = [], this.$handle.reloadRule([]);
    },
    updated: function() {
      var p = this;
      this.$handle.bindNextTick(function() {
        return p.bus.$emit("next-tick", p.$handle.api);
      });
    }
  });
  function Bt(v) {
    V(v, {
      version: t.version,
      ui: t.ui,
      isMobile: y,
      extendApi: Xn,
      getData: xt,
      setDataDriver: dt,
      setData: ct,
      removeData: Qn,
      refreshData: Ke,
      maker: l,
      component: I,
      directive: A,
      setModelField: qn,
      setFormula: Wn,
      setDriver: Kn,
      register: x,
      $vnode: _e,
      parser: X,
      use: We,
      factory: Yn,
      componentAlias: U,
      copyRule: Pt,
      copyRules: In,
      mergeRule: Ce,
      fetch: xn,
      $form: T,
      parseFn: Fe,
      parseJson: wi,
      toJson: Dn,
      useApp: E,
      getApi: D,
      on: Zn
    });
  }
  function er(v) {
    V(v, {
      create: Ve,
      install: function(b, _) {
        c = C(C({}, c), _ || {});
        var F = "_installedFormCreate_" + t.ui;
        if (b[F] !== !0) {
          b[F] = !0;
          var S = function(H) {
            var $e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            return Ve(H, $e);
          };
          Bt(S), b.config.globalProperties.$formCreate = S;
          var B = T();
          b.component(B.name, B), o.forEach(function(Q) {
            P(function() {
              return Q(v, b);
            });
          });
        }
      }
    });
  }
  if (Bt(w), er(w), dt("$cookie", sa), dt("$localStorage", la), h.use({
    fragment: "fcFragment"
  }), t.install && Ve.use(t), E(function(v, p) {
    p.mixin({
      props: ["formCreateInject"]
    });
  }), X(aa), t.inherit) {
    var Y = t.inherit;
    Y.components && V(n, Y.components), Y.parsers && V(e, Y.parsers), Y.directives && V(r, Y.directives), Y.modelFields && V(i, Y.modelFields), Y.providers && V(f, Y.providers), Y.useApps && V(o, Y.useApps), Y.maker && V(l, Y.maker), Y.loadData && V(d, Y.loadData), Y.formulas && V(m, Y.formulas);
  }
  var Xe = T();
  return Qe(Xe, w), Object.defineProperties(Xe, {
    fetch: {
      get: function() {
        return w.fetch;
      },
      set: function(p) {
        w.fetch = p;
      }
    }
  }), Xe.util = w, Xe;
}
var tn = {
  date: "YYYY-MM-DD",
  month: "YYYY-MM",
  week: "YYYY-wo",
  datetime: "YYYY-MM-DD HH:mm:ss",
  timerange: "HH:mm:ss",
  daterange: "YYYY-MM-DD",
  monthrange: "YYYY-MM",
  datetimerange: "YYYY-MM-DD HH:mm:ss",
  year: "YYYY"
}, nn = "datePicker", pa = {
  name: nn,
  maker: function() {
    return ["year", "month", "date", "dates", "week", "datetime", "datetimeRange", "dateRange", "monthRange"].reduce(function(t, n) {
      return t[n] = re(nn, {
        type: n.toLowerCase()
      }), t;
    }, {});
  }(),
  mergeProp: function(n) {
    var e = n.prop.props;
    e.valueFormat || (e.valueFormat = tn[e.type] || tn.date);
  }
}, yt = "hidden", ha = {
  name: yt,
  maker: W({}, yt, function(t, n) {
    return re(yt)("", t, n);
  }),
  render: function() {
    return [];
  }
}, bt = "input", ma = {
  name: bt,
  maker: function() {
    var t = ["password", "url", "email", "text", "textarea"].reduce(function(n, e) {
      return n[e] = re(bt, {
        type: e
      }), n;
    }, {});
    return t.idate = re(bt, {
      type: "date"
    }), t;
  }(),
  mergeProp: function(n) {
    var e = n.prop.props;
    e && e.autosize && e.autosize.minRows && (e.rows = e.autosize.minRows || 2);
  }
}, rn = "slider", va = {
  name: rn,
  maker: {
    sliderRange: re(rn, {
      range: !0
    })
  },
  toFormValue: function(n, e) {
    var r = Array.isArray(n), i = e.prop.props, a = i.min || 0, o;
    return i.range === !0 ? o = r ? n : [a, parseFloat(n) || a] : o = r ? parseFloat(n[0]) || a : parseFloat(n), o;
  }
}, _t = "timePicker", ga = {
  name: _t,
  maker: {
    time: re(_t, function(t) {
      return t.props.isRange = !1;
    }),
    timeRange: re(_t, function(t) {
      return t.props.isRange = !0;
    })
  },
  mergeProp: function(n) {
    var e = n.prop.props;
    e.valueFormat || (e.valueFormat = "HH:mm:ss");
  }
}, ya = {
  name: "FcRow",
  render: function(n, e) {
    return e.vNode.col({
      props: {
        span: 24
      }
    }, {
      default: function() {
        return [e.vNode.row(e.prop, n)];
      }
    });
  }
}, ba = "select", _a = {
  name: ba,
  toFormValue: function(n, e) {
    return e.prop.props.multiple && !Array.isArray(n) ? ae(n) : n;
  }
}, $a = [pa, ha, ma, va, ga, ya, _a], L = "el", wa = {
  button: L + "-button",
  icon: L + "-icon",
  slider: L + "-slider",
  rate: L + "-rate",
  upload: "fc-upload",
  cascader: L + "-cascader",
  popover: L + "-popover",
  tooltip: L + "-tooltip",
  colorPicker: L + "-colorPicker",
  timePicker: L + "-time-picker",
  timeSelect: L + "-time-select",
  datePicker: L + "-date-picker",
  switch: L + "-switch",
  select: "fc-select",
  checkbox: "fc-checkbox",
  radio: "fc-radio",
  inputNumber: L + "-input-number",
  number: L + "-input-number",
  input: L + "-input",
  formItem: L + "-form-item",
  form: L + "-form",
  frame: "fc-frame",
  col: L + "-col",
  row: L + "-row",
  tree: "fc-tree",
  autoComplete: L + "-autocomplete",
  auto: L + "-autocomplete",
  group: "fc-group",
  array: "fc-group",
  object: "fc-sub-form",
  subForm: "fc-sub-form"
};
function Ca() {
  return {
    form: {
      inline: !1,
      labelPosition: "right",
      labelWidth: "125px",
      disabled: !1,
      size: void 0
    },
    row: {
      show: !0,
      gutter: 0
    },
    submitBtn: {
      type: "primary",
      loading: !1,
      disabled: !1,
      innerText: "\u63D0\u4EA4",
      show: !0,
      col: void 0,
      click: void 0
    },
    resetBtn: {
      type: "default",
      loading: !1,
      disabled: !1,
      innerText: "\u91CD\u7F6E",
      show: !1,
      col: void 0,
      click: void 0
    }
  };
}
function Fa(t) {
  return t.type === "tooltip";
}
function an(t, n) {
  if (!!N(t, n) && g.String(t[n])) {
    var e;
    t[n] = (e = {}, W(e, n, t[n]), W(e, "show", !0), e);
  }
}
function we(t) {
  return t === !1;
}
function Oa(t, n) {
  N(t, n) && !g.Object(t[n]) && (t[n] = {
    show: !!t[n]
  });
}
function $t(t) {
  var n = C({}, t);
  return delete n.children, n;
}
var Va = {
  validate: function() {
    var n = this.form();
    return n ? n.validate() : new Promise(function(e) {
      return e();
    });
  },
  validateField: function(n) {
    var e = this;
    return new Promise(function(r, i) {
      var a = e.form();
      a ? a.validateField(n, function(o, u) {
        u ? i(u) : r(o);
      }) : r();
    });
  },
  clearValidateState: function(n) {
    var e = this.vm.refs[n.wrapRef];
    e && e.clearValidate();
  },
  tidyOptions: function(n) {
    return ["submitBtn", "resetBtn", "row", "info", "wrap", "col", "title"].forEach(function(e) {
      Oa(n, e);
    }), n;
  },
  tidyRule: function(n) {
    var e = n.prop;
    return an(e, "title"), an(e, "info"), e;
  },
  mergeProp: function(n) {
    var e = this, r = {
      info: {
        trigger: "hover",
        placement: "top-start",
        icon: !0
      },
      title: {},
      col: {
        span: 24
      },
      wrap: {}
    };
    ["info", "wrap", "col", "title"].forEach(function(i) {
      n.prop[i] = De([e.options[i] || {}, n.prop[i] || {}], r[i]);
    });
  },
  getDefaultOptions: function() {
    return Ca();
  },
  update: function() {
    var n = this.options.form;
    this.rule = {
      props: C({}, n),
      on: {
        submit: function(r) {
          r.preventDefault();
        }
      },
      class: [n.className, n.class, "form-create", this.$handle.preview ? "is-preview" : ""],
      style: n.style,
      type: "form"
    };
  },
  beforeRender: function() {
    var n = this.key, e = this.ref, r = this.$handle;
    V(this.rule, {
      key: n,
      ref: e
    }), V(this.rule.props, {
      model: r.formData
    });
  },
  render: function(n) {
    var e = this;
    return n.slotLen() && !this.$handle.preview && n.setSlot(void 0, function() {
      return e.makeFormBtn();
    }), this.$r(this.rule, we(this.options.row.show) ? n.getSlots() : [this.makeRow(n)]);
  },
  makeWrap: function(n, e) {
    var r = this, i = n.prop, a = "".concat(this.key).concat(n.key), o = i.col, u = this.isTitle(i) && i.wrap.title !== !1, s = !o.labelWidth && !u ? 0 : o.labelWidth, f = this.rule.props, l = f.inline, c = f.col;
    delete i.wrap.title;
    var d = we(i.wrap.show) ? e : this.$r(De([i.wrap, {
      props: C(C({
        labelWidth: s === void 0 ? s : Bn(s),
        label: u ? i.title.title : void 0
      }, $t(i.wrap || {})), {}, {
        prop: n.id,
        rules: n.injectValidate()
      }),
      class: this.$render.mergeClass(i.className, "fc-form-item"),
      key: "".concat(a, "fi"),
      ref: n.wrapRef,
      type: "formItem"
    }]), C({
      default: function() {
        return e;
      }
    }, u ? {
      label: function() {
        return r.makeInfo(i, a, n);
      }
    } : {}));
    return l === !0 || we(c) || we(o.show) ? d : this.makeCol(i, a, [d]);
  },
  isTitle: function(n) {
    if (this.options.form.title === !1)
      return !1;
    var e = n.title;
    return !(!e.title && !e.native || we(e.show));
  },
  makeInfo: function(n, e, r) {
    var i = this, a = C({}, n.title), o = C({}, n.info), u = Fa(o), s = this.options.form, f = this.getSlot("title"), l = [f ? f({
      title: r.refRule.__$title.value,
      rule: r.rule,
      options: this.options
    }) : r.refRule.__$title.value + (s.labelSuffix || s["label-suffix"] || "")];
    if (!we(o.show) && (o.info || o.native) && !we(o.icon)) {
      var c = {
        type: o.type || "popover",
        props: $t(o),
        key: "".concat(e, "pop")
      };
      delete c.props.icon, delete c.props.show, delete c.props.info, delete c.props.align, delete c.props.native;
      var d = "content";
      o.info && !N(c.props, d) && (c.props[d] = r.refRule.__$info.value), l[o.align !== "left" ? "unshift" : "push"](this.$r(De([o, c]), W({}, a.slot || (u ? "default" : "reference"), function() {
        return i.$r({
          type: "ElIcon",
          style: "top:2px",
          key: "".concat(e, "i")
        }, {
          default: function() {
            return i.$r({
              type: o.icon === !0 ? "icon-warning" : o.icon
            });
          }
        }, !0);
      })));
    }
    var h = De([a, {
      props: $t(a),
      key: "".concat(e, "tit"),
      class: "fc-form-title",
      type: a.type || "span"
    }]);
    return delete h.props.show, delete h.props.title, delete h.props.native, this.$r(h, l);
  },
  makeCol: function(n, e, r) {
    var i = n.col;
    return this.$r({
      class: this.$render.mergeClass(i.class, "fc-form-col"),
      type: "col",
      props: i || {
        span: 24
      },
      key: "".concat(e, "col")
    }, r);
  },
  makeRow: function(n) {
    var e = this.options.row || {};
    return this.$r({
      type: "row",
      props: e,
      class: this.$render.mergeClass(e.class, "fc-form-row"),
      key: "".concat(this.key, "row")
    }, n);
  },
  makeFormBtn: function() {
    var n = [];
    if (we(this.options.submitBtn.show) || n.push(this.makeSubmitBtn()), we(this.options.resetBtn.show) || n.push(this.makeResetBtn()), !!n.length) {
      var e = this.$r({
        type: "formItem",
        class: "fc-form-item",
        key: "".concat(this.key, "fb")
      }, n);
      return this.rule.props.inline === !0 ? e : this.$r({
        type: "col",
        class: "fc-form-col fc-form-footer",
        props: {
          span: 24
        },
        key: "".concat(this.key, "fc")
      }, [e]);
    }
  },
  makeResetBtn: function() {
    var n = this, e = C({}, this.options.resetBtn), r = e.innerText;
    return delete e.innerText, delete e.click, delete e.col, delete e.show, this.$r({
      type: "button",
      props: e,
      class: "fc-reset-btn",
      style: {
        width: e.width
      },
      on: {
        click: function() {
          var a = n.$handle.api;
          n.options.resetBtn.click ? n.options.resetBtn.click(a) : a.resetFields();
        }
      },
      key: "".concat(this.key, "b2")
    }, [r]);
  },
  makeSubmitBtn: function() {
    var n = this, e = C({}, this.options.submitBtn), r = e.innerText;
    return delete e.innerText, delete e.click, delete e.col, delete e.show, this.$r({
      type: "button",
      props: e,
      class: "fc-submit-btn",
      style: {
        width: e.width
      },
      on: {
        click: function() {
          var a = n.$handle.api;
          n.options.submitBtn.click ? n.options.submitBtn.click(a) : a.submit().catch(function() {
          });
        }
      },
      key: "".concat(this.key, "b1")
    }, [r]);
  }
}, Me = {};
Sa(Me);
Ea(Me);
Ra(Me);
Aa(Me);
Da(Me);
function Sa(t) {
  ["group", "tree", "switch", "upload", "autoComplete", "checkbox", "cascader", "colorPicker", "datePicker", "frame", "inputNumber", "radio", "rate"].forEach(function(n) {
    t[n] = re(n);
  }), t.auto = t.autoComplete, t.number = t.inputNumber, t.color = t.colorPicker;
}
function Ea(t) {
  var n = "select", e = "multiple";
  t.selectMultiple = re(n, W({}, e, !0)), t.selectOne = re(n, W({}, e, !1));
}
function Ra(t) {
  var n = "tree", e = {
    treeSelected: "selected",
    treeChecked: "checked"
  };
  Object.keys(e).reduce(function(r, i) {
    return r[i] = re(n, {
      type: e[i]
    }), r;
  }, t);
}
function Aa(t) {
  var n = "upload", e = {
    image: ["image", 0],
    file: ["file", 0],
    uploadFileOne: ["file", 1],
    uploadImageOne: ["image", 1]
  };
  Object.keys(e).reduce(function(r, i) {
    return r[i] = re(n, function(a) {
      return a.props({
        uploadType: e[i][0],
        maxLength: e[i][1]
      });
    }), r;
  }, t), t.uploadImage = t.image, t.uploadFile = t.file;
}
function Da(t) {
  var n = {
    frameInputs: ["input", 0],
    frameFiles: ["file", 0],
    frameImages: ["image", 0],
    frameInputOne: ["input", 1],
    frameFileOne: ["file", 1],
    frameImageOne: ["image", 1]
  };
  return Object.keys(n).reduce(function(e, r) {
    return e[r] = re("frame", function(i) {
      return i.props({
        type: n[r][0],
        maxLength: n[r][1]
      });
    }), e;
  }, t), t.frameInput = t.frameInputs, t.frameFile = t.frameFiles, t.frameImage = t.frameImages, t;
}
var ja = ".form-create .form-create .el-form-item{margin-bottom:22px}.form-create{width:100%}.form-create .fc-none,.form-create.is-preview .el-form-item.is-required>.el-form-item__label-wrap>.el-form-item__label:before,.form-create.is-preview .el-form-item.is-required>.el-form-item__label:before,.form-create.is-preview .fc-clock{display:none!important}.fc-wrap-right .el-form-item__label{justify-content:flex-end}.fc-wrap-left .el-form-item__label{justify-content:flex-start}.fc-wrap-top.el-form-item{display:block}.fc-wrap-top.el-form-item .el-form-item__label{display:block;height:auto;line-height:22px;margin-bottom:8px;text-align:left}.el-form--large .fc-wrap-top.el-form-item .el-form-item__label{line-height:22px;margin-bottom:12px}.el-form--default .fc-wrap-top.el-form-item .el-form-item__label{line-height:22px;margin-bottom:8px}.el-form--small .fc-wrap-top.el-form-item .el-form-item__label{line-height:20px;margin-bottom:4px}.fc-form-footer{margin-top:12px}";
lt(ja);
function on(t, n) {
  return g.Boolean(t) ? t = {
    show: t
  } : !g.Undef(t) && !g.Object(t) && (t = {
    show: n
  }), t;
}
function Ia(t, n) {
  return {
    formEl: function() {
      return n.$manager.form();
    },
    wrapEl: function(r) {
      var i = n.getFieldCtx(r);
      if (!!i)
        return n.vm.refs[i.wrapRef];
    },
    validate: function(r) {
      return new Promise(function(i, a) {
        var o = t.children, u = [n.$manager.validate()];
        o.forEach(function(s) {
          u.push(s.validate());
        }), Promise.all(u).then(function() {
          i(!0), r && r(!0);
        }).catch(function(s) {
          a(s), r && r(s), n.vm.emit("validate-fail", s, {
            api: t
          });
        });
      });
    },
    validateField: function(r, i) {
      return new Promise(function(a, o) {
        var u = n.getFieldCtx(r);
        if (!!u) {
          var s = n.subForm[u.id], f = [n.$manager.validateField(u.id)];
          ae(s).forEach(function(l) {
            f.push(l.validate());
          }), Promise.all(f).then(function() {
            a(null), i && i(null);
          }).catch(function(l) {
            o(l), i && i(l), n.vm.emit("validate-field-fail", l, {
              field: r,
              api: t
            });
          });
        }
      });
    },
    clearValidateState: function(r) {
      var i = this, a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      t.helper.tidyFields(r).forEach(function(o) {
        a && i.clearSubValidateState(o), n.getCtxs(o).forEach(function(u) {
          n.$manager.clearValidateState(u);
        });
      });
    },
    clearSubValidateState: function(r) {
      t.helper.tidyFields(r).forEach(function(i) {
        n.getCtxs(i).forEach(function(a) {
          var o = n.subForm[a.id];
          !o || (Array.isArray(o) ? o.forEach(function(u) {
            u.clearValidateState();
          }) : o && o.clearValidateState());
        });
      });
    },
    btn: {
      loading: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.submitBtnProps({
          loading: !!r
        });
      },
      disabled: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.submitBtnProps({
          disabled: !!r
        });
      },
      show: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.submitBtnProps({
          show: !!r
        });
      }
    },
    resetBtn: {
      loading: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.resetBtnProps({
          loading: !!r
        });
      },
      disabled: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.resetBtnProps({
          disabled: !!r
        });
      },
      show: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.resetBtnProps({
          show: !!r
        });
      }
    },
    submitBtnProps: function() {
      var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, i = on(n.options.submitBtn, !0);
      V(i, r), n.options.submitBtn = i, t.refreshOptions();
    },
    resetBtnProps: function() {
      var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, i = on(n.options.resetBtn, !1);
      V(i, r), n.options.resetBtn = i, t.refreshOptions();
    },
    submit: function(r, i) {
      return new Promise(function(a, o) {
        t.validate().then(function() {
          var u = t.formData();
          g.Function(r) && P(function() {
            return r(u, t);
          }), g.Function(n.options.onSubmit) && P(function() {
            return n.options.onSubmit(u, t);
          }), n.vm.emit("submit", u, t), a(u);
        }).catch(function() {
          for (var u = arguments.length, s = new Array(u), f = 0; f < u; f++)
            s[f] = arguments[f];
          g.Function(i) && P(function() {
            return i.apply(void 0, [t].concat(s));
          }), o.apply(void 0, s);
        });
      });
    }
  };
}
var At = {
  name: "required",
  load: function(n, e, r) {
    var i = Pa(n.getValue());
    if (i.required === !1)
      n.clearProp(), r.clearValidateState([e.field]);
    else {
      var a = C({
        required: !0,
        validator: function(s, f, l) {
          g.empty(f) ? l(a.message) : l();
        }
      }, i);
      if (!a.message)
        a.message = e.__fc__.refRule.__$title.value + (r.getLocale() === "en" ? " is required" : "\u4E0D\u80FD\u4E3A\u7A7A");
      else {
        var o = a.message.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
        o && (a.message = r.t(o[1], {
          title: e.__fc__.refRule.__$title.value
        }));
      }
      n.getProp().validate = [a];
    }
    r.sync(e);
  },
  watch: function() {
    At.load.apply(At, arguments);
  }
};
function Pa(t) {
  return g.Boolean(t) ? {
    required: t
  } : g.String(t) ? {
    message: t
  } : g.Undef(t) ? {
    required: !1
  } : g.Function(t) ? {
    validator: t
  } : g.Object(t) ? t : {};
}
function ka(t) {
  t.componentAlias(wa), gi.forEach(function(n) {
    t.component(n.name, n);
  }), t.register(At), $a.forEach(function(n) {
    t.parser(n);
  }), Object.keys(Me).forEach(function(n) {
    t.maker[n] = Me[n];
  }), typeof window < "u" && window.ElementPlus && t.useApp(function(n, e) {
    e.use(window.ElementPlus);
  });
}
function Ta() {
  return Un({
    ui: "element-ui",
    version: "3.2.14",
    manager: Va,
    extendApi: Ia,
    install: ka,
    attrs: {
      normal: ["col", "wrap"],
      array: ["className"],
      key: ["title", "info"]
    }
  });
}
var K = Ta();
typeof window < "u" && (window.formCreate = K);
K.maker;
function Ue(t, n, e) {
  t[n] = e;
}
const ce = {
  type(t, n) {
    return Object.prototype.toString.call(t) === "[object " + n + "]";
  },
  Undef(t) {
    return t == null;
  },
  Element(t) {
    return typeof t == "object" && t !== null && t.nodeType === 1 && !ce.Object(t);
  },
  trueArray(t) {
    return Array.isArray(t) && t.length > 0;
  },
  Function(t) {
    const n = this.getType(t);
    return n === "Function" || n === "AsyncFunction";
  },
  getType(t) {
    const n = Object.prototype.toString.call(t);
    return /^\[object (.*)\]$/.exec(n)[1];
  },
  empty(t) {
    return t == null || Array.isArray(t) && Array.isArray(t) && !t.length ? !0 : typeof t == "string" && !t;
  }
};
["Date", "Object", "String", "Boolean", "Array", "Number"].forEach((t) => {
  ce[t] = function(n) {
    return ce.type(n, t);
  };
});
function Hn(t, n) {
  return {}.hasOwnProperty.call(t, n);
}
function zn(t, n = {}, e) {
  let r = !1;
  for (let i in n)
    if (Object.prototype.hasOwnProperty.call(n, i)) {
      let a = n[i];
      if ((r = Array.isArray(a)) || ce.Object(a)) {
        let o = t[i] === void 0;
        if (r)
          r = !1, o && Ue(t, i, []);
        else if (a._clone && e !== void 0)
          if (e)
            a = a.getRule(), o && Ue(t, i, {});
          else {
            Ue(t, i, a._clone());
            continue;
          }
        else
          o && Ue(t, i, {});
        t[i] = zn(t[i], a, e);
      } else
        Ue(t, i, a), ce.Undef(a) || (ce.Undef(a.__json) || (t[i].__json = a.__json), ce.Undef(a.__origin) || (t[i].__origin = a.__origin));
    }
  return e !== void 0 && Array.isArray(t) ? t.filter((i) => !i || !i.__ctrl) : t;
}
function Oe(t) {
  return zn({}, { value: t }).value;
}
function xa(t, n, e) {
  return `[form-create ${t}]: ${n}` + (e ? `

rule: ` + JSON.stringify(e.getRule ? e.getRule() : e) : "");
}
function Ba(t, n) {
  console.error(xa("err", t, n));
}
const un = "[[FORM-CREATE-PREFIX-", sn = "-FORM-CREATE-SUFFIX]]";
function ln(t) {
  return new Function("return " + t)();
}
function fn(t, n) {
  if (t && ce.String(t) && t.length > 4) {
    let e = t.trim(), r = !1;
    try {
      if (e.indexOf(sn) > 0 && e.indexOf(un) === 0)
        e = e.replace(sn, "").replace(un, ""), r = !0;
      else if (e.indexOf("$FN:") === 0)
        e = e.substring(4), r = !0;
      else if (e.indexOf("$EXEC:") === 0)
        e = e.substring(6), r = !0;
      else if (e.indexOf("$GLOBAL:") === 0) {
        const a = e.substring(8);
        return e = function(...o) {
          const u = o[0].api.getGlobalEvent(a);
          if (u)
            return u.call(this, ...o);
        }, e.__json = t, e.__inject = !0, e;
      } else {
        if (e.indexOf("$FNX:") === 0)
          return e = ln("function($inject){" + e.substring(5) + "}"), e.__json = t, e.__inject = !0, e;
        (!n && e.indexOf("function ") === 0 && e !== "function " || !n && e.indexOf("function(") === 0 && e !== "function(") && (r = !0);
      }
      if (!r)
        return t;
      const i = ln(e);
      return i.__json = t, i;
    } catch (i) {
      Ba(`\u89E3\u6790\u5931\u8D25:${e}

err: ${i}`);
      return;
    }
  }
  return t;
}
const Ma = J({
  name: "DataTable",
  emits: ["sortChange", "handleClick"],
  props: {
    column: {
      type: Array,
      default: () => []
    },
    globalDataKey: [String, Object],
    fetch: Object,
    data: {
      type: Array,
      default: () => []
    },
    button: Object,
    index: Boolean,
    selection: Boolean,
    page: Object,
    formCreateInject: Object
  },
  data() {
    return {
      total: 0,
      loading: !1,
      list: [],
      currentPage: 1,
      id: 1,
      order: "",
      orderBy: ""
    };
  },
  watch: {
    globalDataKey() {
      this.initPage();
    },
    fetch() {
      this.globalDataKey || this.initPage();
    },
    data() {
      !this.globalDataKey && !this.fetch && this.initPage();
    },
    selection() {
      this.id++;
    },
    index() {
      this.id++;
    },
    page: {
      handler() {
        this.initPage(), this.id++;
      },
      deep: !0
    },
    button: {
      handler() {
        this.id++;
      },
      deep: !0
    }
  },
  computed: {
    filterList() {
      let t = this.list || [];
      const n = [];
      return this.column.forEach((e) => {
        e.prop && Array.isArray(e.filter) && e.filter.length > 0 && n.push((r) => e.filter.indexOf(r[e.prop]) > -1);
      }), n.forEach((e) => {
        t = t.filter(e);
      }), t;
    }
  },
  render() {
    return dn(ue("div", {
      class: "_fc-data-table"
    }, [
      ue(O("el-table"), {
        data: this.filterList,
        ...this.$attrs,
        key: this.id,
        ref: "table",
        onSortChange: (t) => {
          this.$emit("sortChange", t), t.order ? (this.orderBy = t.order === "descending" ? "DESC" : "ASC", this.order = t.prop) : (this.orderBy = "", this.order = ""), this.initPage();
        }
      }, () => {
        const t = this.column.filter((e) => e.hidden !== !0).map((e) => this.makeColumn(e));
        this.selection && t.unshift(ue(O("el-table-column"), {
          type: "selection",
          width: "50px"
        }));
        const n = this.makeButtonCol();
        return n && t.push(n), this.index && t.unshift(ue(O("el-table-column"), {
          type: "index",
          width: "50px"
        })), t;
      }),
      this.makePage()
    ]), [
      [pn("loading"), this.loading]
    ]);
  },
  methods: {
    getEl() {
      return this.$refs.table;
    },
    deepGet(t, n, e) {
      n = (n || "").split(".");
      let r = 0, i = n.length;
      for (; t != null && r < i; )
        t = t[n[r++]];
      return r && r === i && t !== void 0 ? t : e;
    },
    initPage() {
      this.loading = !1, this.page && this.page.open ? (this.currentPage = 1, this.nextList()) : this.globalDataKey || this.fetch ? this.fetchData().then(({ list: t }) => {
        this.list = t;
      }) : this.list = this.data;
    },
    btnProps(t, n) {
      const e = t.prop || [], r = {
        type: t.type,
        size: t.size,
        round: e.indexOf("round") > -1,
        link: e.indexOf("link") > -1,
        plain: e.indexOf("plain") > -1,
        disabled: e.indexOf("disabled") > -1,
        onClick: (a) => {
          a.stopPropagation();
          const o = fn(t.click);
          try {
            o && o(n, this.formCreateInject.api);
          } catch (u) {
            console.error(u);
          }
          this.$emit("handleClick", { name: t.name, scope: n, column: n.row });
        }
      }, i = fn(t.handle);
      try {
        const a = i && i(r, n, this.formCreateInject.api);
        typeof a == "boolean" && (r.disabled = a);
      } catch (a) {
        console.error(a);
      }
      return r;
    },
    getLimit() {
      return this.page.props && this.page.props.pageSize || 20;
    },
    nextList() {
      if (this.globalDataKey || this.fetch)
        this.fetchData(!0).then(({ list: t, total: n }) => {
          this.list = t, this.total = n;
        });
      else {
        const t = this.data, n = this.getLimit(), e = this.currentPage * n;
        this.list = t.slice(e - n, e), this.total = t.length;
      }
    },
    fetchData(t) {
      return new Promise((n) => {
        let e = this.fetch;
        if (this.globalDataKey) {
          const r = typeof this.globalDataKey == "string" ? this.globalDataKey : this.globalDataKey.key;
          e = this.formCreateInject.api.options.globalData[r];
        }
        if (e)
          if (e.type === "fetch" || !this.globalDataKey) {
            e = { ...e };
            let r = {};
            if (t) {
              const a = this.page.props && this.page.props.pageSize || 20, o = this.page.pageField || "page", u = this.page.pageSizeField || "limit";
              r = {
                [o]: this.currentPage,
                [u]: a
              };
            }
            if (this.order) {
              const a = this.page.orderField || "order", o = this.page.orderByField || "orderBy";
              r[a] = this.order, r[o] = this.orderBy;
            }
            const i = Object.keys(r).map((a) => encodeURIComponent(a) + "=" + encodeURIComponent(r[a]), "").join("&");
            i && (e.action += (e.action.indexOf("?") !== -1 ? "&" : "?") + i), this.loading = !0, this.formCreateInject.api.fetch(e).then((a) => {
              this.loading = !1;
              const o = this.page.totalField, u = this.page.dataField, s = u ? this.deepGet(a, u, []) : a;
              let f = o ? this.deepGet(a, o) : 0;
              f || (f = s.length || 0), n({ list: s, total: f });
            }).catch((a) => {
              console.error(a), this.loading = !1;
            });
          } else {
            let r = e.data || [], i = e.data.length;
            if (t) {
              const a = this.getLimit(), o = this.currentPage * a;
              r = r.slice(o - a, o), i = r.length;
            }
            n({ list: r, total: i });
          }
        else
          n({ list: [], total: 0 });
      });
    },
    changePage(t) {
      this.currentPage = t, this.nextList();
    },
    makePage() {
      if (this.page && this.page.open === !0)
        return ue(O("el-pagination"), {
          layout: "prev, pager, next",
          total: this.total,
          currentPage: this.currentPage,
          "onUpdate:currentPage": (t) => {
            this.changePage(t);
          },
          class: this.page.position || "right",
          ...this.page.props || {},
          pageSize: this.page.props && this.page.props.pageSize || 20
        });
    },
    makeButtonCol() {
      if (this.button && this.button.open === !0 && this.button.column)
        return ue(O("el-table-column"), {
          label: this.button.label || "\u64CD\u4F5C",
          fixed: this.button.fixed === void 0 ? "right" : this.button.fixed,
          width: this.button.width || "100px"
        }, {
          default: (t) => this.button.column.filter((n) => n.hidden !== !0).map((n) => ue(O("el-button"), this.btnProps(n, t), () => [n.name]))
        });
    },
    makeColumn(t) {
      return ue(O("el-table-column"), {
        label: t.label,
        prop: t.prop,
        width: t.width,
        align: t.align,
        className: t.className,
        fixed: t.fixed,
        sortable: t.sortable
      }, {
        default: !t.format || t.format === "default" ? void 0 : (n) => this.makeTd(t, n)
      });
    },
    makeTd(t, n) {
      return t.format === "custom" && t.render ? t.render(n, ue, O, this.formCreateInject.api) : t.format === "tag" ? ue(O("el-tag"), { disableTransitions: !0 }, () => [this.deepGet(n.row, t.prop, "")]) : t.format === "image" ? ue("div", {
        class: "_fc-data-table-img-list"
      }, (() => {
        let e = this.deepGet(n.row, t.prop, "");
        return e = (Array.isArray(e) ? e : [e]).filter((r) => !!r), e.map((r, i) => ue(O("el-image"), {
          src: r,
          previewSrcList: e,
          previewTeleported: !0,
          initialIndex: i,
          fit: "cover"
        }));
      })()) : "" + this.deepGet(n.row, t.prop, "");
    }
  },
  created() {
    this.initPage(), this.$watch(() => this.data && this.data.length, () => {
      !this.globalDataKey && !this.fetch && this.initPage();
    });
  }
});
const be = (t, n) => {
  const e = t.__vccOpts || t;
  for (const [r, i] of n)
    e[r] = i;
  return e;
}, Na = {
  name: "FcTable",
  props: {
    label: String,
    width: [Number, String],
    border: {
      type: Boolean,
      default: !0
    },
    borderWidth: String,
    borderColor: String,
    rule: {
      type: Object,
      default: () => ({ row: 1, col: 1 })
    }
  },
  watch: {
    rule: {
      handler() {
        this.initRule(), this.loadRule(), this.tdStyle = this.rule.style || {}, this.tdClass = this.rule.class || {};
      },
      immediate: !0,
      deep: !0
    }
  },
  data() {
    return {
      tdStyle: {},
      tdClass: {},
      lattice: {}
    };
  },
  computed: {
    tableColor() {
      const t = {};
      return this.border === !1 ? t.border = "0 none" : (this.borderColor && (t.borderColor = this.borderColor), this.borderWidth && (t.borderWidth = this.borderWidth)), t;
    }
  },
  methods: {
    initRule() {
      const t = this.rule;
      t.style || (t.style = {}), t.layout || (t.layout = []), t.row || (t.row = 1), t.col || (t.col = 1);
    },
    loadRule() {
      const t = [], n = this.rule || { row: 1, col: 1 };
      for (let r = 0; r < n.row; r++) {
        const i = [];
        t.push(i);
        for (let a = 0; a < n.col; a++)
          i.push({ rowspan: 1, colspan: 1, slot: [], show: !0 });
      }
      [...n.layout || []].forEach((r, i) => {
        if ((!r.row || r.row <= 0) && (!r.col || r.col <= 0) || !t[r.top] || !t[r.top][r.left] || !t[r.top][r.left].show) {
          n.layout.splice(i, 1);
          return;
        }
        const a = t[r.top][r.left];
        a.layout = r;
        let o = 1, u = 1;
        if (r.col && (o = r.col + r.left > n.col ? n.col - r.left : r.col, a.colspan = o), r.row && (u = r.row + r.top > n.row ? n.row - r.top : r.row, a.rowspan = u), u && o)
          for (let s = 0; s < u; s++) {
            const f = t[r.top + s];
            if (f)
              for (let l = 0; l < o; l++)
                !l && !s || (f[r.left + l] && (f[r.left + l].show = !1), a.slot.push(`${r.top + s}:${r.left + l}`));
          }
      });
      const e = (r) => !!(!r || r.layout || !r.show);
      t.forEach((r, i) => {
        r.forEach((a, o) => {
          let u = !1, s = !1;
          if (a.layout) {
            const f = a.layout.col || 1, l = a.layout.row || 1;
            for (let c = 0; c < f; c++)
              if (!t[i + l] || e(t[i + l][o + c])) {
                s = !0;
                continue;
              }
            for (let c = 0; c < l; c++)
              if (!t[i + c] || e(t[i + c][o + f])) {
                u = !0;
                continue;
              }
          } else
            u = e(r[o + 1]), s = t[i + 1] ? e(t[i + 1][o]) : !0;
          a.right = u, a.bottom = s;
        });
      }), this.lattice = t;
    }
  }
}, La = { class: "_fc-table" };
function Ua(t, n, e, r, i, a) {
  const o = O("el-col");
  return R(), ee(o, { span: 24 }, {
    default: G(() => [
      oe("div", La, [
        oe("table", {
          border: "1",
          cellspacing: "0",
          cellpadding: "0",
          style: lr(a.tableColor)
        }, [
          (R(!0), k(Ae, null, et(e.rule.row, (u, s) => (R(), k("tr", { key: s }, [
            (R(!0), k(Ae, null, et(e.rule.col, (f, l) => (R(), k(Ae, {
              key: `${s}${l}`
            }, [
              i.lattice[s][l].show ? (R(), k("td", ne({
                key: 0,
                ref_for: !0
              }, i.lattice[s][l] ? { colspan: i.lattice[s][l].colspan, rowspan: i.lattice[s][l].rowspan } : {}, {
                valign: "top",
                class: i.tdClass && i.tdClass[`${s}:${l}`] || "",
                style: [a.tableColor, i.tdStyle && i.tdStyle[`${s}:${l}`] || {}]
              }), [
                it(t.$slots, `${s}:${l}`),
                (R(!0), k(Ae, null, et(i.lattice[s][l].slot, (c) => it(t.$slots, `${c}`)), 256))
              ], 16)) : ge("", !0)
            ], 64))), 128))
          ]))), 128))
        ], 4)
      ])
    ]),
    _: 3
  });
}
const Ha = /* @__PURE__ */ be(Na, [["render", Ua]]), za = J({
  name: "FcValue",
  props: ["modelValue"],
  watch: {
    modelValue(t) {
      this.$emit("change", t);
    }
  }
}), Ga = { class: "_fc-value" };
function Ja(t, n, e, r, i, a) {
  return R(), k("div", Ga, hn(t.modelValue), 1);
}
const Ya = /* @__PURE__ */ be(za, [["render", Ja]]), qa = J({
  name: "FcSlot",
  inheritAttrs: !1,
  inject: ["parentFC"],
  props: {
    name: String,
    formCreateInject: Object
  },
  computed: {
    slotName() {
      return this.name || "block_default";
    },
    slotArg() {
      const { rule: t, preview: n, api: e } = this.formCreateInject, r = t.__fc__.prop;
      return {
        rule: t,
        prop: r,
        preview: n,
        api: e,
        model: r.model || {}
      };
    }
  },
  render() {
    const t = this.getSlot();
    return $(Ae, {}, t ? [t(this.slotArg)] : []);
  },
  methods: {
    getSlot() {
      const t = (n) => {
        if (n) {
          let e = n.slots[this.slotName];
          return e || t(n.setupState.parent);
        }
      };
      return t(this.parentFC);
    }
  }
}), Wa = J({
  name: "FcJson",
  inheritAttrs: !1,
  props: {
    rule: [Array, String, Object],
    type: String,
    disabled: Boolean,
    expand: Number,
    button: {
      type: Boolean,
      default: !0
    },
    max: {
      type: Number,
      default: 0
    },
    min: {
      type: Number,
      default: 0
    },
    sortBtn: {
      type: Boolean,
      default: !0
    },
    modelValue: [Object, Array],
    formCreateInject: Object
  },
  data() {
    return {
      fcSubForm: Nt(this.formCreateInject.form.component("fcSubForm")),
      fcGroup: Nt(this.formCreateInject.form.component("fcGroup")),
      uni: 0,
      formRule: [],
      formOptions: {
        submitBtn: !1,
        resetBtn: !1
      }
    };
  },
  watch: {
    rule() {
      this.uni++, this.loadRule();
    },
    type() {
      this.loadRule();
    }
  },
  render() {
    var t, n;
    if (this.rule)
      return this.type === "object" ? $(this.fcSubForm, {
        key: 2,
        ...this.$attrs,
        modelValue: this.modelValue,
        "onUpdate:modelValue": (e) => {
          this.$emit("update:modelValue", e);
        },
        disabled: this.disabled,
        formCreateInject: this.formCreateInject,
        rule: this.formRule,
        options: this.formOptions
      }) : this.type === "array" ? $(this.fcGroup, {
        key: 3,
        ...this.$attrs,
        modelValue: this.modelValue,
        "onUpdate:modelValue": (e) => {
          this.$emit("update:modelValue", e);
        },
        sortBtn: this.sortBtn,
        min: this.min,
        max: this.max,
        expand: this.expand,
        button: this.button,
        disabled: this.disabled,
        formCreateInject: this.formCreateInject,
        rule: this.formRule,
        options: this.formOptions
      }) : $(Ae, {
        key: this.uni
      }, [(n = (t = this.$slots).default) == null ? void 0 : n.call(t)]);
  },
  methods: {
    loadRule() {
      let t = Oe(this.rule);
      typeof t == "string" && (t = this.formCreateInject.form.parseJson(t)), Array.isArray(t) ? this.formRule = t : typeof t == "object" && (this.formRule = t.rule || [], this.formOptions = {
        submitBtn: !1,
        resetBtn: !1,
        ...t.options || {}
      }), t != null ? ["array", "object"].indexOf(this.type) === -1 && (this.formCreateInject.rule.children = [
        {
          type: "template",
          _fc_drag_skip: !0,
          children: this.formRule
        }
      ]) : this.formCreateInject.rule.children = [];
    }
  },
  created() {
    this.rule && this.loadRule();
  }
});
const Gn = (t) => {
  const n = [];
  return t.forEach((e) => {
    e.field && n.push(e.field), e.children && n.push(...Gn(e.children));
  }), n;
}, Ka = J({
  name: "StepForm",
  props: {
    stepsProps: Object,
    modelValue: Object,
    formCreateInject: Object,
    autoValidate: Boolean,
    steps: {
      type: Array,
      required: !0,
      default: () => []
    },
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    }
  },
  emits: ["update:modelValue", "change", "itemMounted", "submit", "next"],
  data() {
    return {
      active: 0,
      cacheRule: [],
      cacheValue: {},
      subApi: {},
      Form: se(this.formCreateInject.form.$form())
    };
  },
  watch: {
    active() {
      this.init();
    },
    modelValue(t) {
      this.setValue(t);
    }
  },
  methods: {
    init() {
      this.steps.forEach((t, n) => {
        this.cacheRule[n] = {
          type: "FcRow",
          native: !0,
          display: n === this.active,
          children: t.rule
        };
      });
    },
    onPrev() {
      this.active--;
    },
    validate() {
      return new Promise((t, n) => {
        const e = Gn(this.cacheRule[this.active].children);
        e.length > 0 ? Promise.all(e.map((r) => this.subApi.validateField(r))).then(() => {
          t();
        }).catch((r) => {
          n(r);
        }) : t();
      });
    },
    onNext() {
      this.autoValidate ? this.validate().then(() => {
        this.active++;
      }).catch((t) => {
      }) : this.active++, this.$emit("next", { active: this.active, api: this.subApi });
    },
    submit() {
      const t = () => {
        this.$emit("submit", this.subApi.formData(), this.subApi);
      };
      this.autoValidate ? this.validate().then(() => {
        t();
      }).catch((n) => {
      }) : t();
    },
    addSubApi(t) {
      this.subApi = t, this.$emit("itemMounted", t);
    },
    formData(t) {
      this.cacheValue = JSON.stringify(t), this.$emit("update:modelValue", t), this.$emit("change", t);
    },
    setValue(t) {
      const n = JSON.stringify(t);
      this.cacheValue !== n && (this.cacheValue = n, this.subApi.coverValue(t || {}));
    }
  },
  created() {
    this.init();
  }
}), Xa = { class: "_fc-step-form" };
function Qa(t, n, e, r, i, a) {
  const o = O("el-step"), u = O("el-steps"), s = O("el-button"), f = O("el-col"), l = O("el-row");
  return R(), k("div", Xa, [
    $(u, ne({ active: t.active }, t.stepsProps), {
      default: G(() => [
        (R(!0), k(Ae, null, et(t.steps, (c) => (R(), ee(o, ne({ ref_for: !0 }, c.props), null, 16))), 256))
      ]),
      _: 1
    }, 16, ["active"]),
    (R(), ee(He(t.Form), {
      option: t.options,
      rule: t.cacheRule,
      extendOption: !0,
      modelValue: t.modelValue,
      "onUpdate:api": t.addSubApi,
      onEmitEvent: t.$emit,
      "onUpdate:modelValue": t.formData
    }, null, 40, ["option", "rule", "modelValue", "onUpdate:api", "onEmitEvent", "onUpdate:modelValue"])),
    $(l, null, {
      default: G(() => [
        $(f, {
          span: 24,
          style: { display: "flex", "justify-content": "flex-end", "margin-top": "15px" }
        }, {
          default: G(() => [
            t.active > 0 ? (R(), ee(s, {
              key: 0,
              onClick: t.onPrev
            }, {
              default: G(() => [
                me("\u4E0A\u4E00\u6B65")
              ]),
              _: 1
            }, 8, ["onClick"])) : ge("", !0),
            t.active < t.cacheRule.length - 1 ? (R(), ee(s, {
              key: 1,
              type: "primary",
              onClick: t.onNext
            }, {
              default: G(() => [
                me("\u4E0B\u4E00\u6B65")
              ]),
              _: 1
            }, 8, ["onClick"])) : ge("", !0),
            t.active === t.cacheRule.length - 1 ? (R(), ee(s, {
              key: 2,
              class: "fc-clock",
              type: "primary",
              onClick: t.submit
            }, {
              default: G(() => [
                me("\u63D0\u4EA4 ")
              ]),
              _: 1
            }, 8, ["onClick"])) : ge("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    })
  ]);
}
const Za = /* @__PURE__ */ be(Ka, [["render", Qa]]);
const eo = J({
  name: "fcInlineForm"
}), to = { class: "_fc-line-form" };
function no(t, n, e, r, i, a) {
  return R(), k("div", to, [
    it(t.$slots, "default")
  ]);
}
const ro = /* @__PURE__ */ be(eo, [["render", no]]);
const io = {
  name: "NestedTableForm",
  emits: ["change", "add", "delete", "update:modelValue"],
  props: {
    formCreateInject: Object,
    modelValue: {
      type: Array,
      default: () => []
    },
    nested: Array,
    nestedField: String,
    columns: {
      type: Array,
      required: !0,
      default: () => []
    },
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    },
    max: Number,
    nestedMax: Number,
    disabled: Boolean
  },
  computed: {
    preview() {
      return this.formCreateInject.preview;
    }
  },
  watch: {
    modelValue() {
      this.updateTable();
    },
    "formCreateInject.preview"(t) {
      this.trs.forEach((n) => {
        const e = n.children[1].children[0].props.colspan;
        n.children[1].children[0].props.colspan = t ? e - 1 : e + 1;
      });
    }
  },
  data() {
    return {
      rule: [],
      trs: [],
      fapi: {},
      Form: se(this.formCreateInject.form.$form()),
      copyTrs: "",
      oldValue: ""
    };
  },
  methods: {
    formChange(t, n, e, r, i) {
      i === !1 && this.updateValue();
    },
    updateValue() {
      const t = this.trs.map((e, r) => ({
        ...this.modelValue[r] || {},
        ...this.fapi.getChildrenFormData(e)
      })).filter((e) => {
        if (e == null)
          return !1;
        let r = !1;
        return Object.keys(e).forEach((i) => {
          r || (r = r || e[i] !== void 0 && e[i] !== "" && e[i] !== null && (Array.isArray(e[i]) ? !!e[i].length : !0));
        }), r;
      }), n = JSON.stringify(t);
      n !== this.oldValue && (this.oldValue = n, this.$emit("update:modelValue", t), this.$emit("change", t));
    },
    setRawData(t, n) {
      const e = this.trs[t];
      this.fapi.setChildrenFormData(e, n, !0);
    },
    updateTable() {
      const t = JSON.stringify(this.modelValue);
      this.oldValue !== t && (this.oldValue = t, this.trs = this.trs.splice(0, this.modelValue.length), this.modelValue.length || this.addRaw(), this.modelValue.forEach((n, e) => {
        this.trs[e] || this.addRaw(), this.setRawData(e, n || {});
      }), this.rule[0].children[1].children = this.trs);
    },
    delRaw(t) {
      this.disabled || (this.trs.splice(t, 1), this.updateValue(), this.trs.length ? this.trs.forEach((n) => this.updateRaw(n)) : this.addRaw(), this.$emit("delete", t));
    },
    addRaw(t) {
      if (t && this.disabled)
        return;
      const n = this.formCreateInject.form.parseJson(this.copyTrs)[0], e = {
        type: "template",
        subRule: !0,
        children: []
      };
      e.children.push(n), e.children.push({
        type: "tr",
        native: !0,
        display: !1,
        children: [{
          type: "td",
          native: !0,
          props: {
            colspan: n.children.length - (this.preview ? 1 : 0)
          },
          class: "_fc-ntf-sub",
          children: [{
            type: "TableForm",
            field: this.nestedField,
            value: [],
            props: {
              disabled: this.disabled,
              max: this.nestedMax || 0,
              columns: Oe(this.nested),
              options: Oe(this.options)
            }
          }]
        }]
      }), this.trs.push(e), this.updateRaw(e), t && this.$emit("add", this.trs);
    },
    updateRaw(t) {
      const n = this.trs.indexOf(t), e = t.children[0];
      e.children[0].children[0].props.onClick = (r) => {
        const i = r.self.children[0] === "-" ? "+" : "-";
        r.self.children = [i], this.trs[n].children[1].display = i === "-";
      }, e.children[1].props.innerText = n + 1, e.children[e.children.length - 1].children[0].props.onClick = () => {
        this.delRaw(n);
      };
    },
    loadRule() {
      const t = [{
        type: "th",
        native: !0,
        class: "_fc-ntf-sub-idx"
      }, {
        type: "th",
        native: !0,
        class: "_fc-ntf-head-idx",
        props: {
          innerText: "#"
        }
      }];
      let n = [{
        type: "td",
        class: "_fc-ntf-idx",
        native: !0,
        children: [
          {
            type: "div",
            hidden: !1,
            children: ["+"],
            inject: !0,
            props: {}
          }
        ]
      }, {
        type: "td",
        class: "_fc-ntf-idx",
        native: !0,
        props: {
          innerText: "0"
        }
      }];
      this.columns.forEach((e) => {
        t.push({
          type: "th",
          native: !0,
          class: e.required ? "_fc-ntf-head-required" : "",
          style: e.style,
          props: {
            innerText: e.label || ""
          }
        }), n.push({
          type: "td",
          native: !0,
          children: [...e.rule || []]
        });
      }), t.push({
        type: "th",
        native: !0,
        class: "_fc-ntf-edit fc-clock",
        props: {
          innerText: "\u64CD\u4F5C"
        }
      }), n.push({
        type: "td",
        native: !0,
        class: "_fc-ntf-btn fc-clock",
        children: [
          {
            type: "i",
            native: !0,
            class: "fc-icon icon-delete",
            props: {}
          }
        ]
      }), this.copyTrs = this.formCreateInject.form.toJson([
        {
          type: "tr",
          native: !0,
          children: n
        }
      ]), this.rule = [
        {
          type: "table",
          native: !0,
          class: "_fc-ntf-table",
          props: {
            border: "1",
            cellspacing: "0",
            cellpadding: "0"
          },
          children: [
            {
              type: "thead",
              native: !0,
              children: [
                {
                  type: "tr",
                  native: !0,
                  children: t
                }
              ]
            },
            {
              type: "tbody",
              native: !0,
              children: this.trs
            }
          ]
        }
      ], this.addRaw();
    }
  },
  created() {
    this.loadRule();
  },
  mounted() {
    this.updateTable();
  }
}, ao = /* @__PURE__ */ oe("i", {
  class: "fc-icon icon-add-circle",
  style: { "font-weight": "700" }
}, null, -1);
function oo(t, n, e, r, i, a) {
  const o = O("el-button");
  return R(), k("div", {
    class: jt(["_fc-nested-table-form", { "_fc-disabled": e.disabled }])
  }, [
    (R(), ee(He(i.Form), {
      option: e.options,
      rule: i.rule,
      extendOption: !0,
      onChange: a.formChange,
      disabled: e.disabled,
      api: i.fapi,
      "onUpdate:api": n[0] || (n[0] = (u) => i.fapi = u),
      onEmitEvent: t.$emit
    }, null, 40, ["option", "rule", "onChange", "disabled", "api", "onEmitEvent"])),
    !e.max || e.max > this.trs.length ? (R(), ee(o, {
      key: 0,
      link: "",
      type: "primary",
      class: "fc-clock",
      onClick: n[1] || (n[1] = (u) => a.addRaw(!0))
    }, {
      default: G(() => [
        ao,
        me(" \u6DFB\u52A0 ")
      ]),
      _: 1
    })) : ge("", !0)
  ], 2);
}
const uo = /* @__PURE__ */ be(io, [["render", oo]]);
const so = {
  name: "InfiniteTableForm",
  emits: ["change", "add", "delete", "update:modelValue"],
  props: {
    formCreateInject: Object,
    modelValue: {
      type: Array,
      default: () => []
    },
    columns: {
      type: Array,
      required: !0,
      default: () => []
    },
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    },
    max: Number,
    layerMax: {
      type: Number,
      default: 0
    },
    childrenField: String,
    disabled: Boolean
  },
  computed: {
    preview() {
      return this.formCreateInject.preview;
    },
    subField() {
      return this.childrenField || "children";
    }
  },
  watch: {
    modelValue() {
      this.updateTable();
    },
    "formCreateInject.preview"(t) {
      this.trs.forEach((n, e) => {
        n.children[1] && (n.children[1].children[0].props.colspan = this.rule[0].children[0].children[0].children.length - (t ? 1 : 0)), n.children[0].children[0].children[0].hidden = this.layerMax === 1 || t && !(this.modelValue && this.modelValue[e] && Array.isArray(this.modelValue[e][this.subField]) && this.modelValue[e][this.subField].length > 0);
      });
    }
  },
  data() {
    return {
      rule: [],
      trs: [],
      fapi: {},
      Form: se(this.formCreateInject.form.$form()),
      copyTrs: "",
      oldValue: ""
    };
  },
  methods: {
    formChange(t, n, e, r, i) {
      i === !1 && this.updateValue();
    },
    updateValue() {
      const t = this.trs.map((e, r) => {
        const i = {
          ...this.modelValue[r] || {},
          ...this.fapi.getChildrenFormData(e)
        };
        return !Hn(i, this.subField) && this.modelValue[r] && (i[this.subField] = this.modelValue[r][this.subField]), i[this.subField] == null && delete i[this.subField], i;
      }), n = JSON.stringify(t);
      n !== this.oldValue && (this.oldValue = n, this.$emit("update:modelValue", t), this.$emit("change", t));
    },
    setRawData(t, n) {
      const e = this.trs[t];
      this.fapi.setChildrenFormData(e, n, !0);
    },
    updateTable() {
      const t = JSON.stringify(this.modelValue);
      this.oldValue !== t && (this.oldValue = t, this.trs = this.trs.splice(0, this.modelValue.length), this.modelValue.length || this.addRaw(), this.modelValue.forEach((n, e) => {
        this.trs[e] || this.addRaw(), this.setRawData(e, n || {});
      }), this.rule[0].children[1].children = this.trs);
    },
    delRaw(t) {
      this.disabled || (this.trs.splice(t, 1), this.updateValue(), this.trs.length ? this.trs.forEach((n) => this.updateRaw(n)) : this.addRaw(), this.$emit("delete", t));
    },
    addRaw(t) {
      if (t && this.disabled)
        return;
      const n = this.formCreateInject.form.parseJson(this.copyTrs)[0], e = {
        type: "template",
        subRule: !0,
        children: []
      };
      e.children.push(n), this.trs.push(e), this.trs.forEach((r) => this.updateRaw(r)), t && this.$emit("add", this.trs);
    },
    updateRaw(t) {
      const n = this.trs.indexOf(t), e = t.children[0];
      e.children[0].children[0].hidden = this.layerMax === 1 || this.preview && !(this.modelValue && this.modelValue[n] && Array.isArray(this.modelValue[n][this.subField]) && this.modelValue[n][this.subField].length > 0), e.children[0].children[0].props.onClick = (r) => {
        if (this.trs[n].children.length === 1) {
          if (this.disabled && !(this.modelValue && this.modelValue[n] && Array.isArray(this.modelValue[n][this.subField]) && this.modelValue[n][this.subField].length > 0))
            return;
          this.trs[n].children.push({
            type: "tr",
            native: !0,
            display: !0,
            children: [{
              type: "td",
              native: !0,
              props: {
                colspan: this.rule[0].children[0].children[0].children.length - (this.preview ? 1 : 0)
              },
              class: "_fc-itf-sub",
              children: [{
                type: "infiniteTableForm",
                field: this.subField,
                value: [...this.modelValue[n] && this.modelValue[n][this.subField] || []],
                props: {
                  disabled: this.disabled,
                  layerMax: this.layerMax === 0 ? 0 : this.layerMax > 1 ? this.layerMax - 1 : 1,
                  max: this.max || 0,
                  columns: Oe(this.columns),
                  options: Oe(this.options)
                }
              }]
            }]
          });
        }
        const i = r.self.children[0] === "-" ? "+" : "-";
        r.self.children = [i], this.trs[n].children[1].display = i === "-";
      }, e.children[1].props.innerText = n + 1, e.children[e.children.length - 1].children[0].props.onClick = () => {
        this.delRaw(n);
      };
    },
    loadRule() {
      const t = [{
        type: "th",
        native: !0,
        class: "_fc-itf-sub-idx"
      }, {
        type: "th",
        native: !0,
        class: "_fc-itf-head-idx",
        props: {
          innerText: "#"
        }
      }];
      let n = [{
        type: "td",
        class: "_fc-itf-idx",
        native: !0,
        children: [
          {
            type: "div",
            hidden: !1,
            children: ["+"],
            inject: !0,
            props: {}
          }
        ]
      }, {
        type: "td",
        class: "_fc-itf-idx",
        native: !0,
        props: {
          innerText: "0"
        }
      }];
      this.columns.forEach((e) => {
        t.push({
          type: "th",
          native: !0,
          class: e.required ? "_fc-itf-head-required" : "",
          style: e.style,
          props: {
            innerText: e.label || ""
          }
        }), n.push({
          type: "td",
          native: !0,
          children: [...e.rule || []]
        });
      }), t.push({
        type: "th",
        native: !0,
        class: "_fc-itf-edit fc-clock",
        props: {
          innerText: "\u64CD\u4F5C"
        }
      }), n.push({
        type: "td",
        native: !0,
        class: "_fc-itf-btn fc-clock",
        children: [
          {
            type: "i",
            native: !0,
            class: "fc-icon icon-delete",
            props: {}
          }
        ]
      }), this.copyTrs = this.formCreateInject.form.toJson([
        {
          type: "tr",
          native: !0,
          children: n
        }
      ]), this.rule = [
        {
          type: "table",
          native: !0,
          class: "_fc-itf-table",
          props: {
            border: "1",
            cellspacing: "0",
            cellpadding: "0"
          },
          children: [
            {
              type: "thead",
              native: !0,
              children: [
                {
                  type: "tr",
                  native: !0,
                  children: t
                }
              ]
            },
            {
              type: "tbody",
              native: !0,
              children: this.trs
            }
          ]
        }
      ], this.addRaw();
    }
  },
  created() {
    this.loadRule();
  },
  mounted() {
    this.updateTable();
  }
}, lo = /* @__PURE__ */ oe("i", {
  class: "fc-icon icon-add-circle",
  style: { "font-weight": "700" }
}, null, -1);
function fo(t, n, e, r, i, a) {
  const o = O("el-button");
  return R(), k("div", {
    class: jt(["_fc-infinite-table-form", { "_fc-disabled": e.disabled }])
  }, [
    (R(), ee(He(i.Form), {
      option: e.options,
      rule: i.rule,
      extendOption: !0,
      onChange: a.formChange,
      disabled: e.disabled,
      api: i.fapi,
      "onUpdate:api": n[0] || (n[0] = (u) => i.fapi = u),
      onEmitEvent: t.$emit
    }, null, 40, ["option", "rule", "onChange", "disabled", "api", "onEmitEvent"])),
    !e.max || e.max > this.trs.length ? (R(), ee(o, {
      key: 0,
      link: "",
      type: "primary",
      class: "fc-clock",
      onClick: n[1] || (n[1] = (u) => a.addRaw(!0))
    }, {
      default: G(() => [
        lo,
        me(" \u6DFB\u52A0 ")
      ]),
      _: 1
    })) : ge("", !0)
  ], 2);
}
const co = /* @__PURE__ */ be(so, [["render", fo]]);
const po = {
  name: "TableForm",
  emits: ["change", "add", "delete", "update:modelValue"],
  props: {
    formCreateInject: Object,
    modelValue: {
      type: Array,
      default: () => []
    },
    columns: {
      type: Array,
      required: !0,
      default: () => []
    },
    filterEmptyColumn: {
      type: Boolean,
      default: !0
    },
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    },
    max: Number,
    disabled: Boolean
  },
  watch: {
    modelValue: {
      handler() {
        this.updateTable();
      },
      deep: !0
    }
  },
  data() {
    return {
      rule: [],
      trs: [],
      fapi: {},
      Form: se(this.formCreateInject.form.$form()),
      copyTrs: "",
      oldValue: ""
    };
  },
  methods: {
    formChange(t, n, e, r, i) {
      i === !1 && this.updateValue();
    },
    updateValue() {
      const t = this.trs.map((e, r) => ({
        ...this.modelValue[r] || {},
        ...this.fapi.getChildrenFormData(e)
      })).filter((e) => {
        if (!this.filterEmptyColumn)
          return !0;
        if (e == null)
          return !1;
        let r = !1;
        return Object.keys(e).forEach((i) => {
          r = r || e[i] !== void 0 && e[i] !== "" && e[i] !== null;
        }), r;
      }), n = JSON.stringify(t);
      n !== this.oldValue && (this.oldValue = n, this.$emit("update:modelValue", t), this.$emit("change", t));
    },
    setRawData(t, n) {
      const e = this.trs[t];
      this.fapi.setChildrenFormData(e, n, !0);
    },
    updateTable() {
      const t = JSON.stringify(this.modelValue);
      this.oldValue !== t && (this.oldValue = t, this.trs = this.trs.splice(0, this.modelValue.length), this.modelValue.length || this.addRaw(), this.modelValue.forEach((n, e) => {
        this.trs[e] || this.addRaw(), this.setRawData(e, n || {});
      }), this.rule[0].children[1].children = this.trs);
    },
    delRaw(t) {
      this.disabled || (this.trs.splice(t, 1), this.updateValue(), this.trs.length ? this.trs.forEach((n) => this.updateRaw(n)) : this.addRaw(), this.$emit("delete", t));
    },
    addRaw(t) {
      if (t && this.disabled)
        return;
      const n = this.formCreateInject.form.parseJson(this.copyTrs)[0];
      this.trs.push(n), this.updateRaw(n), t && (this.$emit("add", this.trs.length), this.updateValue());
    },
    updateRaw(t) {
      const n = this.trs.indexOf(t);
      t.children[0].props.innerText = n + 1, t.children[t.children.length - 1].children[0].props.onClick = () => {
        this.delRaw(n);
      };
    },
    loadRule() {
      const t = [{
        type: "th",
        native: !0,
        class: "_fc-tf-head-idx",
        props: {
          innerText: "#"
        }
      }];
      let n = [{
        type: "td",
        class: "_fc-tf-idx",
        native: !0,
        props: {
          innerText: "0"
        }
      }];
      this.columns.forEach((e) => {
        t.push({
          type: "th",
          native: !0,
          style: e.style,
          class: e.required ? "_fc-tf-head-required" : "",
          props: {
            innerText: e.label || ""
          }
        }), n.push({
          type: "td",
          native: !0,
          children: [...e.rule || []]
        });
      }), t.push({
        type: "th",
        native: !0,
        class: "_fc-tf-edit fc-clock",
        props: {
          innerText: "\u64CD\u4F5C"
        }
      }), n.push({
        type: "td",
        native: !0,
        class: "_fc-tf-btn fc-clock",
        children: [
          {
            type: "i",
            native: !0,
            class: "fc-icon icon-delete",
            props: {}
          }
        ]
      }), this.copyTrs = this.formCreateInject.form.toJson([
        {
          type: "tr",
          native: !0,
          subRule: !0,
          children: n
        }
      ]), this.rule = [
        {
          type: "table",
          native: !0,
          class: "_fc-tf-table",
          props: {
            border: "1",
            cellspacing: "0",
            cellpadding: "0"
          },
          children: [
            {
              type: "thead",
              native: !0,
              children: [
                {
                  type: "tr",
                  native: !0,
                  children: t
                }
              ]
            },
            {
              type: "tbody",
              native: !0,
              children: this.trs
            }
          ]
        }
      ], this.addRaw();
    }
  },
  created() {
    this.loadRule();
  },
  mounted() {
    this.updateTable();
  }
}, ho = /* @__PURE__ */ oe("i", {
  class: "fc-icon icon-add-circle",
  style: { "font-weight": "700" }
}, null, -1);
function mo(t, n, e, r, i, a) {
  const o = O("el-button");
  return R(), k("div", {
    class: jt(["_fc-table-form", { "_fc-disabled": e.disabled }])
  }, [
    (R(), ee(He(i.Form), {
      option: e.options,
      rule: i.rule,
      extendOption: !0,
      disabled: e.disabled,
      onChange: a.formChange,
      api: i.fapi,
      "onUpdate:api": n[0] || (n[0] = (u) => i.fapi = u),
      onEmitEvent: t.$emit
    }, null, 40, ["option", "rule", "disabled", "onChange", "api", "onEmitEvent"])),
    !e.max || e.max > this.trs.length ? (R(), ee(o, {
      key: 0,
      link: "",
      type: "primary",
      class: "fc-clock",
      onClick: n[1] || (n[1] = (u) => a.addRaw(!0))
    }, {
      default: G(() => [
        ho,
        me(" \u6DFB\u52A0 ")
      ]),
      _: 1
    })) : ge("", !0)
  ], 2);
}
const vo = /* @__PURE__ */ be(po, [["render", mo]]);
const go = J({
  name: "FcDialog",
  emits: ["confirm", "submit", "validateFail"],
  props: {
    formData: Object,
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    },
    rule: Array,
    autoClose: {
      type: Boolean,
      default: !0
    },
    footer: {
      type: Boolean,
      default: !0
    },
    modelValue: Boolean,
    formCreateInject: Object
  },
  data() {
    return {
      visible: !1,
      max: this.$attrs.fullscreen || !1,
      fapi: {},
      value: {},
      formRule: [],
      Form: se(this.formCreateInject.form.$form())
    };
  },
  methods: {
    open(t) {
      this.$nextTick(() => {
        this.visible = !0, this.value = Oe(t || this.formData || {}), this.formRule = Oe(this.rule || []);
      });
    },
    close() {
      this.visible = !1;
    },
    handleConfirm() {
      this.$emit("confirm", this.fapi), this.fapi.submit().then((t) => {
        this.$emit("submit", t, this.fapi, this.close), this.autoClose && this.close();
      }).catch((t) => {
        this.$emit("validateFail", t, this.fapi);
      });
    }
  },
  mounted() {
    this.formCreateInject.api.top.bus.$on("fc.closeDialog", this.close), mn(() => {
      this.formCreateInject.api.top.bus.$off("fc.closeDialog", this.close);
    });
  }
}), yo = {
  key: 0,
  class: "el-dialog__headerbtn",
  type: "button",
  style: { right: "48px" }
};
function bo(t, n, e, r, i, a) {
  const o = O("el-button"), u = O("el-dialog");
  return R(), ee(u, ne({ class: "_fc-dialog" }, t.$attrs, {
    fullscreen: t.max,
    modelValue: t.visible,
    "onUpdate:modelValue": n[3] || (n[3] = (s) => t.visible = s),
    destroyOnClose: ""
  }), fr({
    default: G(() => [
      t.$attrs.fullscreen ? ge("", !0) : (R(), k("button", yo, [
        t.max ? (R(), k("i", {
          key: 0,
          class: "fc-icon icon-page-min",
          onClick: n[0] || (n[0] = (s) => t.max = !1)
        })) : (R(), k("i", {
          key: 1,
          class: "fc-icon icon-page-max",
          onClick: n[1] || (n[1] = (s) => t.max = !0)
        }))
      ])),
      (R(), ee(He(t.Form), {
        option: t.options,
        rule: t.formRule,
        extendOption: !0,
        api: t.fapi,
        "onUpdate:api": n[2] || (n[2] = (s) => t.fapi = s),
        "model-value": t.value,
        onEmitEvent: t.$emit
      }, null, 40, ["option", "rule", "api", "model-value", "onEmitEvent"]))
    ]),
    _: 2
  }, [
    t.footer !== !1 ? {
      name: "footer",
      fn: G(() => [
        $(o, { onClick: t.close }, {
          default: G(() => [
            me("\u5173\u95ED")
          ]),
          _: 1
        }, 8, ["onClick"]),
        $(o, {
          type: "primary",
          onClick: t.handleConfirm
        }, {
          default: G(() => [
            me("\u786E\u5B9A")
          ]),
          _: 1
        }, 8, ["onClick"])
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["fullscreen", "modelValue"]);
}
const _o = /* @__PURE__ */ be(go, [["render", bo]]);
const $o = J({
  name: "FcDialog",
  emits: ["confirm", "submit", "validateFail"],
  props: {
    formData: Object,
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    },
    size: [Number, String],
    title: String,
    rule: Array,
    autoClose: {
      type: Boolean,
      default: !0
    },
    footer: {
      type: Boolean,
      default: !0
    },
    modelValue: Boolean,
    formCreateInject: Object
  },
  data() {
    return {
      visible: !1,
      max: this.size === "100%",
      fapi: {},
      value: {},
      formRule: [],
      Form: se(this.formCreateInject.form.$form())
    };
  },
  methods: {
    open(t) {
      this.$nextTick(() => {
        this.visible = !0, this.value = Oe(t || this.formData || {}), this.formRule = Oe(this.rule || []);
      });
    },
    close() {
      this.visible = !1;
    },
    handleConfirm() {
      this.$emit("confirm", this.fapi), this.fapi.submit().then((t) => {
        this.$emit("submit", t, this.fapi, this.close), this.autoClose && this.close();
      }).catch((t) => {
        this.$emit("validateFail", t, this.fapi);
      });
    }
  },
  mounted() {
    this.formCreateInject.api.top.bus.$on("fc.closeDialog", this.close), mn(() => {
      this.formCreateInject.api.top.bus.$off("fc.closeDialog", this.close);
    });
  }
}), wo = { class: "el-drawer__title" }, Co = {
  key: 0,
  class: "el-drawer__close-btn",
  type: "button"
};
function Fo(t, n, e, r, i, a) {
  const o = O("el-button"), u = O("el-drawer");
  return R(), ee(u, ne({ class: "_fc-drawer" }, t.$attrs, {
    size: t.max ? "100%" : t.size,
    modelValue: t.visible,
    "onUpdate:modelValue": n[3] || (n[3] = (s) => t.visible = s),
    destroyOnClose: ""
  }), {
    header: G(() => [
      oe("span", wo, hn(t.title), 1),
      t.size !== "100%" ? (R(), k("button", Co, [
        t.max ? (R(), k("i", {
          key: 0,
          class: "fc-icon icon-page-min",
          onClick: n[0] || (n[0] = (s) => t.max = !1)
        })) : (R(), k("i", {
          key: 1,
          class: "fc-icon icon-page-max",
          onClick: n[1] || (n[1] = (s) => t.max = !0)
        }))
      ])) : ge("", !0)
    ]),
    footer: G(() => [
      t.footer !== !1 ? (R(), k(Ae, { key: 0 }, [
        $(o, { onClick: t.close }, {
          default: G(() => [
            me("\u5173\u95ED")
          ]),
          _: 1
        }, 8, ["onClick"]),
        $(o, {
          type: "primary",
          onClick: t.handleConfirm
        }, {
          default: G(() => [
            me("\u786E\u5B9A")
          ]),
          _: 1
        }, 8, ["onClick"])
      ], 64)) : ge("", !0)
    ]),
    default: G(() => [
      (R(), ee(He(t.Form), {
        option: t.options,
        rule: t.formRule,
        extendOption: !0,
        api: t.fapi,
        "onUpdate:api": n[2] || (n[2] = (s) => t.fapi = s),
        "model-value": t.value,
        onEmitEvent: t.$emit
      }, null, 40, ["option", "rule", "api", "model-value", "onEmitEvent"]))
    ]),
    _: 1
  }, 16, ["size", "modelValue"]);
}
const Oo = /* @__PURE__ */ be($o, [["render", Fo]]);
const Vo = J({
  name: "FcCell"
}), So = {
  ref: "cell",
  class: "_fc-cell"
};
function Eo(t, n, e, r, i, a) {
  return R(), k("div", So, [
    it(t.$slots, "default")
  ], 512);
}
const Ro = /* @__PURE__ */ be(Vo, [["render", Eo]]);
const Le = {
  Add: (t, n) => {
    let e, r, i;
    try {
      e = t.toString().split(".")[1].length;
    } catch {
      e = 0;
    }
    try {
      r = n.toString().split(".")[1].length;
    } catch {
      r = 0;
    }
    return i = Math.pow(10, Math.max(e, r)), (t * i + n * i) / i;
  },
  Sub: (t, n) => {
    let e, r, i;
    try {
      e = t.toString().split(".")[1].length;
    } catch {
      e = 0;
    }
    try {
      r = n.toString().split(".")[1].length;
    } catch {
      r = 0;
    }
    i = Math.pow(10, Math.max(e, r));
    let a = e >= r ? e : r;
    return Number(((t * i - n * i) / i).toFixed(a));
  },
  Mul: (t, n) => {
    let e = 0, r = t.toString(), i = n.toString();
    try {
      e += r.split(".")[1].length;
    } catch {
    }
    try {
      e += i.split(".")[1].length;
    } catch {
    }
    return Number(r.replace(".", "")) * Number(i.replace(".", "")) / Math.pow(10, e);
  },
  Div: (t, n) => {
    let e = 0, r = 0;
    try {
      e = t.toString().split(".")[1].length;
    } catch {
    }
    try {
      r = n.toString().split(".")[1].length;
    } catch {
    }
    let i = Number(t.toString().replace(".", "")), a = Number(n.toString().replace(".", ""));
    return i / a * Math.pow(10, r - e);
  }
}, Je = {
  ADD: function(t, n) {
    return Le.Add(t, n);
  },
  SUB: function(t, n) {
    return Le.Sub(t, n);
  },
  MUL: function(t, n) {
    return Le.Mul(t, n);
  },
  DIV: function(t, n) {
    return Le.Div(t, n);
  },
  SUM: function(...t) {
    return (t || []).reduce((n, e) => Le.Add(n, Array.isArray(e) ? Je.SUM(...e) : e || 0), 0);
  },
  MAX: function(...t) {
    const n = Array.isArray(t[0]) ? t[0] : t;
    return Math.max(...n.map((e) => parseFloat(e)).filter((e) => !isNaN(e)));
  },
  MIN: function(...t) {
    const n = Array.isArray(t[0]) ? t[0] : t;
    return Math.min(...n.map((e) => parseFloat(e)).filter((e) => !isNaN(e)));
  },
  ABS: function(t) {
    return parseFloat(Math.abs(t)) || 0;
  },
  AVG: function(...t) {
    const n = Array.isArray(t[0]) ? t[0] : t;
    return n.length ? Le.Div(Je.SUM(n), n.length) : 0;
  },
  POWER: function(t, n) {
    return Math.pow(parseFloat(t), parseFloat(n));
  },
  RAND: function() {
    return Math.random();
  },
  CEIL: function(t) {
    return Math.ceil(parseFloat(t)) || 0;
  },
  FLOOR: function(t) {
    return Math.floor(parseFloat(t) || 0);
  },
  FIXED: function(t, n) {
    const e = Math.pow(10, n || 0);
    return (Math.floor(parseFloat(t) * e) / e).toFixed(n || 0);
  },
  ISNUMBER: function(t) {
    return t === "" || t === null ? !1 : !isNaN(Number(t));
  },
  PI: function() {
    return Number(Math.PI);
  },
  ROUND: function(t, n) {
    return t = parseFloat(t), isNaN(t) ? 0 : parseFloat(t.toFixed(parseFloat(n) || 0));
  },
  SQRT: function(t) {
    return Math.sqrt(parseFloat(t)) || 0;
  },
  TONUMBER: function(t) {
    return parseFloat(t) || 0;
  },
  NOW: function() {
    const t = new Date(), n = t.getFullYear(), e = ("0" + (t.getMonth() + 1)).slice(-2), r = ("0" + t.getDate()).slice(-2), i = ("0" + t.getHours()).slice(-2), a = ("0" + t.getMinutes()).slice(-2), o = ("0" + t.getSeconds()).slice(-2);
    return n + "-" + e + "-" + r + " " + i + ":" + a + ":" + o;
  },
  TODAY: function() {
    const t = new Date(), n = t.getFullYear(), e = ("0" + (t.getMonth() + 1)).slice(-2), r = ("0" + t.getDate()).slice(-2);
    return n + "-" + e + "-" + r;
  },
  YEAR: function(t) {
    return t ? new Date(t).getFullYear() : null;
  },
  MONTH: function(t) {
    return t ? new Date(t).getMonth() + 1 : null;
  },
  DAY: function(t) {
    return t ? new Date(t).getDate() : null;
  },
  HOUR: function(t) {
    return t ? new Date(t).getHours() : null;
  },
  MINUTE: function(t) {
    return t ? new Date(t).getMinutes() : null;
  },
  SECOND: function(t) {
    return t ? new Date(t).getSeconds() : null;
  },
  DIFFDAYS: function(t, n) {
    const e = new Date(t), r = new Date(n);
    return parseInt(Math.ceil(Math.abs(r.getTime() - e.getTime()) / (1e3 * 60 * 60 * 24)));
  },
  DIFFHOURS: function(t, n) {
    const e = new Date(t), r = new Date(n);
    return parseFloat(Math.abs(r.getTime() - e.getTime()) / (1e3 * 60 * 60)).toFixed(2);
  },
  DIFFMINUTES: function(t, n) {
    const e = new Date(t), r = new Date(n);
    return parseInt(Math.ceil(Math.abs(r.getTime() - e.getTime()) / (1e3 * 60)));
  },
  TIMESTAMP: function(t) {
    return Date.parse(t);
  },
  STARTSWITH: function(t, n) {
    return ("" + t).substring(0, ("" + n).length) === n;
  },
  EMPTY: function(t) {
    return ce.empty(t);
  },
  NOTEMPTY: function(t) {
    return !ce.empty(t);
  },
  LEN: function(t) {
    return Array.isArray(t) ? t.length : 0;
  },
  MOD: function(t, n) {
    return t = parseFloat(t), n = parseFloat(n), !t || !n || isNaN(t) || isNaN(n) ? 0 : t % n;
  },
  SLICELEFT: function(t, n) {
    return ("" + t).slice(0, Number(n) || 0);
  },
  SLICERIGHT: function(t, n) {
    return ("" + t).slice(Number(n) * -1);
  },
  TOLOWER: function(t) {
    return ("" + t).toLowerCase();
  },
  TOUPPER: function(t) {
    return ("" + t).toUpperCase();
  },
  INCLUDES: function(t, n) {
    return (t || "").indexOf(n || "");
  },
  REPLACE: function(t, n, e) {
    return (t || "").replace(n || "", e || "");
  },
  REPLACEALL: function(t, n, e) {
    return (t || "").replaceAll(n || "", e || "");
  },
  TRIM: function(t) {
    return (t || "").trim();
  },
  TOCHINSESAMOUNT: function(t) {
    let n = ["\u96F6", "\u58F9", "\u8D30", "\u53C1", "\u8086", "\u4F0D", "\u9646", "\u67D2", "\u634C", "\u7396"], e = ["", "\u4E07", "\u4EBF", "\u4E07\u4EBF", "\u4EBF\u4EBF"], r = ["", "\u62FE", "\u4F70", "\u4EDF"], i = ["\u89D2", "\u5206"];
    function a(d) {
      let h = "", m = "", y = 0, w = !0;
      for (; d > 0; ) {
        let D = d % 10;
        D === 0 ? w || (w = !0, m = n[D] + m) : (w = !1, h = n[D], h += r[y], m = h + m), y++, d = Math.floor(d / 10);
      }
      return m;
    }
    let o = 0, u = "", s = "", f = !1;
    if (t === 0)
      return n[0];
    let l = Math.floor(t), c = Math.round((t - l) * 100);
    for (; l > 0; ) {
      let d = l % 1e4;
      f && (s = n[0] + s), u = a(d), u += d !== 0 ? e[o] : e[0], s = u + s, f = d < 1e3 && d > 0, l = Math.floor(l / 1e4), o++;
    }
    return s && (s += "\u5143"), c > 0 ? (s += n[Math.floor(c / 10)] + i[0], c % 10 !== 0 && (s += n[c % 10] + i[1])) : s && (s += "\u6574"), s;
  },
  UNION: function(...t) {
    return (Array.isArray(t[0]) ? t[0] : t).filter((e, r, i) => i.indexOf(e) === r);
  },
  AND: function(...t) {
    return !!t.reduce((n, e) => n && e, !0);
  },
  OR: function(...t) {
    return !!t.reduce((n, e) => n || e, !1);
  },
  IF: function(t, n = !0, e = !1) {
    return t ? n : e;
  },
  DEFAULT: function(t, n) {
    return ce.Undef(t) ? n : t;
  },
  CASE: function(...t) {
    for (let n = 0; n < t.length - 1; n += 2)
      if (t[n])
        return t[n + 1];
    return null;
  },
  COLUMN: function(t, n) {
    const e = [];
    return Array.isArray(t) && t.forEach(function(r) {
      Array.isArray(r) ? e.push(...Je.COLUMN(r, n)) : r && e.push(r[n]);
    }), e;
  },
  VALUE: function(t, n, e) {
    const r = ("" + n).split(".");
    let i = t;
    for (let a = 0; a < r.length; a++)
      if (Hn(i, r[a]))
        i = i[r[a]];
      else
        return e;
    return i;
  },
  CONCAT: function(...t) {
    return "".concat(...t);
  },
  INTERSECTIONSET: function(t, n) {
    const e = [];
    for (let r = 0; r < t.length; r++) {
      const i = t[r];
      n.indexOf(i) !== -1 && e.indexOf(i) === -1 && e.push(i);
    }
    return e;
  },
  LIST: function(...t) {
    return t;
  },
  IN: function(t, n) {
    return (t || []).indexOf(n) > -1;
  },
  FALSE: function() {
    return !1;
  },
  TRUE: function() {
    return !0;
  },
  NOT: function(t) {
    return !t;
  },
  EQ: function(t, n) {
    return t === n;
  },
  GE: function(t, n) {
    return t >= n;
  },
  GT: function(t, n) {
    return t > n;
  },
  LE: function(t, n) {
    return t <= n;
  },
  LT: function(t, n) {
    return t < n;
  },
  NE: function(t, n) {
    return t !== n;
  }
}, rt = function(t, n, e) {
  return n.forEach((r) => {
    t.indexOf(r[e || "id"]) > -1 && t.splice(t.indexOf(r[e || "id"]), 1, r.label), ce.trueArray(r.children) && rt(t, r.children, e);
  }), t;
}, Ao = function(t, n) {
  return n.forEach((e) => {
    t.indexOf(e.value) > -1 && (t[t.indexOf(e.value)] = e.label);
  }), t;
};
function Ge(t) {
  if (t) {
    if (!Array.isArray(t))
      return [t];
  } else
    return [];
  return t;
}
function Do(t, n) {
  let e = n.rule.value;
  const r = n.$render.vNode.h, i = n.type, a = n.$handle.subForm[n.id], o = n.prop.readMode;
  if (n.prop.title.title && n.prop.title.title.trim() && (n.prop.title.title += "\uFF1A"), o === !1 || o === "custom" || !n.input || n.rule.subForm || (Array.isArray(a) ? a.length : a) || ["fcGroup", "fcSubForm", "tableForm", "stepForm", "nestedTableForm", "infiniteTableForm"].indexOf(n.trueType) > -1)
    return n.parser.render(t, n);
  if (["radio", "select", "checkbox"].indexOf(i) > -1)
    e = Ao([...Ge(e)], n.prop.props.options || n.prop.props.formCreateInject.options || []).join(", ");
  else if (["timePicker", "datePicker", "slider"].indexOf(i) > -1)
    e = Array.isArray(e) ? e.join(" - ") : e;
  else if (i === "cascader")
    e = [...Ge(e)], Array.isArray(e[0]) || (e = [e]), e = e.map((u) => rt(u, n.prop.props.options || n.prop.props.formCreateInject.options || [], "value").join("/")).join(", ");
  else if (i === "elTransfer") {
    const u = [...Ge(e)];
    e = rt(u, n.prop.props.data || n.prop.props.formCreateInject.options || [], "key").join(", ");
  } else if (["tree", "elTreeSelect"].indexOf(i) > -1) {
    const u = n.prop.props.data || n.prop.props.formCreateInject.options || [];
    e = rt([...Ge(e)], u, i === "elTreeSelect" ? "value" : "id").join(", ");
  } else {
    if (i === "fcEditor" || o === "html")
      return r("div", { innerHTML: e });
    if (i === "upload" || o === "image")
      return e = Ge(e), r("div", { class: "_fc-upload" }, e.map(function(u) {
        return r("div", { class: "_fc-upload-preview" }, [
          r("el-image", { src: u, previewSrcList: e, previewTeleported: !0, fit: "cover" })
        ]);
      }));
    (i === "switch" || i === "el-switch") && (n.prop.props.activeValue != null || n.prop.props.inactiveValue != null) ? e = n.prop.props.activeValue === e ? "\u662F" : "\u5426" : typeof e == "boolean" && (e = e ? "\u662F" : "\u5426");
  }
  return r("span", { class: "_fc-read-view" }, ["" + (e == null ? "" : e)]);
}
const jo = (t, n) => vn({
  message: t,
  type: n || "info",
  customClass: "_fc-message-tip"
});
function Io(t) {
  const n = document.createElement("textarea");
  n.style.position = "fixed", n.style.top = 0, n.style.left = "-9999px", n.value = t, document.body.appendChild(n), n.focus(), n.select();
  try {
    document.execCommand("copy");
  } catch {
    console.log("Oops, unable to copy");
  }
  jo("\u5DF2\u590D\u5236!", "success"), document.body.removeChild(n);
}
const Po = (t, n) => {
  let e = [t];
  const r = n.split(".");
  let i = 1;
  for (; r[i]; ) {
    let a = [];
    e.forEach((o) => {
      Object.values(o.ctxs).forEach((u) => {
        if (u.rule._fc_id === r[i - 1]) {
          const s = o.subForm[u.id];
          a.push(...Array.isArray(s) ? s : [s]);
        }
      });
    }), e = a.map((o) => o.rule[0].__fc__.$handle), i++;
  }
  return [e, r[i - 1]];
}, Ze = (t, n, e) => {
  const r = t.vm.setupState.top.setupState.fc.$handle;
  let i = [t.$handle];
  t.$handle !== r && i.push(r);
  let a = n;
  n.indexOf(".") > -1 && ([i, a] = Po(r, n)), i.forEach((o) => {
    Object.values(o.ctxs).forEach((u) => {
      u.rule._fc_id === a && e(u.rule, o.api);
    });
  });
}, Jn = {
  openModel(t, n) {
    n.api.open(t.model);
  },
  closeModel(t, n) {
    n.api.close(t.model);
  },
  hidden(t, n, e) {
    const r = typeof t.id == "string" ? [t.id] : t.id || [];
    let i = !!t.status;
    t.compute && (i = !!e.$handle.compute(n.self.__fc__, t.formula)), r.forEach((a) => {
      Ze(e, a, (o) => {
        o.hidden = i;
      });
    });
  },
  disabled(t, n, e) {
    const r = typeof t.id == "string" ? [t.id] : t.id || [];
    let i = !!t.status;
    t.compute && (i = !!e.$handle.compute(n.self.__fc__, t.formula)), r.forEach((a) => {
      Ze(e, a, (o) => {
        o.props || (o.props = {}), o.props.disabled = i;
      });
    });
  },
  resetFields(t, n) {
    n.api.top.resetFields();
  },
  clearFields(t, n) {
    n.api.top.coverValue({});
  },
  validate(t, n) {
    return n.api.top.validate();
  },
  validateFields(t, n, e) {
    const r = typeof t.id == "string" ? [t.id] : t.id || [], i = [];
    return r.forEach((a) => {
      Ze(e, a, (o, u) => {
        o.field && i.push(u.validateField(o.field));
      });
    }), i.length ? Promise.all(i) : void 0;
  },
  submit(t, n) {
    return n.api.top.submit();
  },
  setValue(t, n, e) {
    (t.formData || []).forEach((r) => {
      let i = r.value;
      r.compute && (i = e.$handle.compute(n.self.__fc__, r.formula)), Ze(e, r.id, (a) => {
        a.value = i;
      });
    });
  },
  fetch(t, n) {
    const { append: e, response: r, fetch: i } = t;
    return e && (i.data = { ...n.api.formData(), ...i.data || {} }), new Promise((a, o) => {
      n.api.fetch(t.fetch).then((u) => {
        r && n.api.setData(r, u), a(u);
      }).catch((u) => {
        o(u);
      });
    });
  },
  copy(t, n, e) {
    let r = t.content || "";
    t.compute && (r = e.$handle.compute(n.self.__fc__, t.formula)), Io(r);
  },
  callback(t, n) {
    return t.callback && t.callback(n);
  },
  message(t) {
    vn(t || {});
  }
};
function ko(t, n) {
  return t.reduce((e, r) => e.then(() => r(n)), Promise.resolve());
}
const To = function(t) {
  return {
    name: "behavior",
    load(n, e) {
      const r = n.getValue(), i = {}, a = {};
      r && Object.keys(r).forEach((o) => {
        if (Array.isArray(r[o])) {
          const u = [];
          if (r[o].forEach((s) => {
            const { method: f, config: l, expression: c, stopPropagation: d, ignoreError: h } = s;
            u.push((m) => new Promise((y) => {
              if (c && t.$handle.compute(e.__fc__, c) === !1) {
                y();
                return;
              }
              const w = (...E) => {
                (!d || t.$handle.compute(e.__fc__, d) !== !0) && y(...E);
              };
              let D;
              try {
                D = Jn[f](l || {}, m, t);
              } catch (E) {
                console.error(E), h !== !1 && w();
                return;
              }
              D && D.then ? D.then(w).catch(() => {
                h !== !1 && w();
              }) : w(D);
            }));
          }), u.length) {
            const s = t.$handle.inject(e, function(f) {
              ko(u, f);
            }, e.inject || t.$handle.options.injectEvent);
            o.indexOf("hook_") > -1 ? a[o.replace("hook_", "")] = s : i[o] = s;
          }
        }
      }), n.getProp().on = i, n.getProp().hook = a;
    }
  };
}, xo = Object.assign || function(t) {
  for (let n, e = 1; e < arguments.length; e++)
    for (let r in n = arguments[e], n)
      Object.prototype.hasOwnProperty.call(n, r) && Ue(t, r, n[r]);
  return t;
};
function Bo() {
  return xo.apply(this, arguments);
}
function Mo(t) {
  t.__proto__.setBehavior = (n) => {
    Bo(Jn, n);
  }, t.extendApi((n) => ({
    open(e, ...r) {
      (n.el(e) || n.top.el(e)).open(...r);
    },
    close(e) {
      e ? (n.el(e) || n.top.el(e)).close() : (n.top.bus.$emit("fc.closeDialog"), n !== n.top && n.bus.$emit("fc.closeDialog"));
    }
  }));
}
K.parser().preview = Do;
function No(t) {
  Object.keys(Je).forEach((n) => {
    t.setFormula(n, Je[n]);
  }), Mo(t), t.register("behavior", To);
}
No(K);
K.component("FcSlot", qa);
K.component("FcJson", Wa);
K.component("DataTable", Ma);
K.component("FcCell", Ro);
K.component("TableForm", vo);
K.component("StepForm", Za);
K.component("FcValue", Ya);
K.component("FcTable", Ha);
K.component("NestedTableForm", uo);
K.component("InfiniteTableForm", co);
K.component("FcDialog", _o);
K.component("FcDrawer", Oo);
K.component("FcInlineForm", ro);
export {
  K as default,
  No as useAdvanced
};
