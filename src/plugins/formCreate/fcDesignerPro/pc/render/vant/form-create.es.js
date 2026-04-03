/*!
 * FormCreate商业版可视化表单设计器-让表单设计更简单
 * fc-designer-pro v5.5.0
 * (c) 2018-2024 FormCreate Team  https://form-create.com/
 * license 仅限于被授权主体（个人、企业或组织）使用
 */
(function(){"use strict";try{if(typeof document!="undefined"){var e=document.createElement("style");e.appendChild(document.createTextNode('._fc-step-form{width:100%}._fc-step-form .van-step{line-height:1.4;text-align:left}._fc-popup.van-popup{display:flex;height:100%;padding-bottom:110px;padding-top:50px}._fc-popup-title{color:#333;font-size:16px;left:0;position:absolute;text-align:center;top:16px;width:100%}._fc-popup-content{display:flex;flex:1;overflow:auto}._fc-popup-footer{bottom:0;left:0;padding:10px;position:absolute;right:0}._fc-data-table{width:100%}._fc-data-table .el-table{--el-table-header-bg-color:#e8eefc}._fc-data-table .el-pagination{display:flex;margin-top:10px}._fc-data-table .el-pagination.left{justify-content:flex-start}._fc-data-table .el-pagination.center{justify-content:center}._fc-data-table .el-pagination.right{justify-content:flex-end}._fc-data-table ._fc-data-table-img-list .el-image{height:60px;max-width:150px}._fc-table{overflow:auto}._fc-table>table{border-bottom:1px solid #ebeef5;border-right:1px solid #ebeef5;border-color:#ebeef5 currentcolor currentcolor #ebeef5;border-style:solid none none solid;border-width:1px 0 0 1px;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-table td,._fc-table tr{min-height:50px}._fc-table td{border-bottom:0;border-right:0;border-color:currentcolor #ebeef5 #ebeef5 currentcolor;border-style:none solid solid none;border-width:0 1px 1px 0;box-sizing:border-box;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:5px;position:relative}._fc-table-form{color:var(--fc-text-color-2);overflow:auto}._fc-table-form .form-create .el-form-item{margin-bottom:1px}._fc-table-form .form-create .el-form-item.is-error{margin-bottom:22px}._fc-table-form .el-form-item__label,._fc-table-form .van-field__label{display:none!important}._fc-table-form .el-form-item__content{display:flex;margin-left:0!important;width:100%!important}._fc-tf-head-idx,._fc-tf-idx{font-weight:500;min-width:40px;text-align:center;width:40px}._fc-tf-btn,._fc-tf-edit{min-width:70px;text-align:center;width:70px}._fc-tf-btn .fc-icon{cursor:pointer}._fc-table-form._fc-disabled ._fc-tf-btn .fc-icon,._fc-table-form._fc-disabled>.el-button{cursor:not-allowed}._fc-tf-table{border:1px solid #ebeef5;border-bottom:0;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-table-form ._fc-tf-table>thead>tr>th{border:0;border-bottom:1px solid #ebeef5;font-weight:500;height:40px}._fc-table-form ._fc-tf-table>thead>tr>th+th{border-left:1px solid #ebeef5}._fc-table-form tr{min-height:50px}._fc-table-form ._fc-read-view{text-align:center;width:100%}._fc-table-form td{border:0;border-bottom:1px solid #ebeef5;box-sizing:border-box;min-height:50px;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:5px;position:relative}._fc-table-form td+td{border-left:1px solid #ebeef5}._fc-tf-table .el-cascader,._fc-tf-table .el-date-editor,._fc-tf-table .el-input-number,._fc-tf-table .el-select,._fc-tf-table .el-slider{width:100%}._fc-tf-head-required:before{color:#f56c6c;content:"*";margin-right:4px}._fc-infinite-table-form{color:var(--fc-text-color-2);overflow:auto}._fc-infinite-table-form .form-create .el-form-item{margin-bottom:1px}._fc-infinite-table-form .form-create .el-form-item.is-error{margin-bottom:22px}._fc-infinite-table-form .el-form-item__label,._fc-infinite-table-form .van-field__label{display:none!important}._fc-infinite-table-form .el-form-item__content{display:flex;margin-left:0!important;width:100%!important}._fc-itf-table ._fc-itf-head-idx,._fc-itf-table ._fc-itf-idx{font-weight:500;min-width:40px;padding:0;text-align:center;width:40px}._fc-itf-idx div{border:1px solid #bfbfbf;border-radius:6px;cursor:pointer;display:inline-flex;height:18px;justify-content:center;line-height:16px;width:18px}._fc-itf-sub-idx{width:30px}._fc-itf-btn,._fc-itf-edit{min-width:70px;text-align:center;width:70px}._fc-itf-btn .fc-icon{cursor:pointer}._fc-infinite-table-form._fc-disabled ._fc-itf-btn .fc-icon,._fc-infinite-table-form._fc-disabled>.el-button{cursor:not-allowed}._fc-itf-table{border:1px solid #ebeef5;border-bottom:0;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-itf-table>thead>tr>th{border:0;border-bottom:1px solid #ebeef5;font-weight:500;height:40px}._fc-itf-table ._fc-itf-table>thead{display:none}._fc-itf-table ._fc-itf-table{border-right:0}._fc-itf-table>thead>tr>th+th{border-left:1px solid #ebeef5}._fc-itf-table tr{min-height:50px}._fc-itf-table ._fc-read-view{text-align:center;width:100%}._fc-itf-table td{border:0;border-bottom:1px solid #ebeef5;box-sizing:border-box;min-height:50px;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:10px;position:relative}._fc-itf-table td+td{border-left:1px solid #ebeef5}._fc-itf-table .el-cascader,._fc-itf-table .el-date-editor,._fc-itf-table .el-input-number,._fc-itf-table .el-select,._fc-itf-table .el-slider{width:100%}._fc-infinite-table-form ._fc-itf-sub{padding:5px 0 5px 10px}._fc-itf-sub ._fc-table-form{background-color:var(--fc-bg-color-1)}._fc-itf-sub ._fc-tf-table{border:0}._fc-itf-idx+._fc-itf-idx,._fc-itf-sub-idx+._fc-itf-head-idx{border-left:0}._fc-itf-head-required:before{color:#f56c6c;content:"*";margin-right:4px}._fc-nested-table-form{color:var(--fc-text-color-2);overflow:auto}._fc-nested-table-form .form-create .el-form-item{margin-bottom:1px}._fc-nested-table-form .form-create .el-form-item.is-error{margin-bottom:22px}._fc-nested-table-form .el-form-item__label,._fc-nested-table-form .van-field__label{display:none!important}._fc-nested-table-form .el-form-item__content{display:flex;margin-left:0!important;width:100%!important}._fc-ntf-table ._fc-ntf-head-idx,._fc-ntf-table ._fc-ntf-idx{font-weight:500;min-width:40px;padding:0;text-align:center;width:40px}._fc-ntf-idx div{border:1px solid #bfbfbf;border-radius:6px;cursor:pointer;display:inline-flex;height:18px;justify-content:center;line-height:16px;width:18px}._fc-ntf-sub-idx{width:30px}._fc-ntf-btn,._fc-ntf-edit{min-width:70px;text-align:center;width:70px}._fc-ntf-btn .fc-icon{cursor:pointer}._fc-nested-table-form._fc-disabled ._fc-ntf-btn .fc-icon,._fc-nested-table-form._fc-disabled>.el-button{cursor:not-allowed}._fc-ntf-table{border:1px solid #ebeef5;border-bottom:0;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-ntf-table>thead>tr>th{border:0;border-bottom:1px solid #ebeef5;font-weight:500;height:40px}._fc-ntf-table>thead>tr>th+th{border-left:1px solid #ebeef5}._fc-ntf-table tr{min-height:50px}._fc-ntf-table ._fc-read-view{text-align:center;width:100%}._fc-ntf-table td{border:0;border-bottom:1px solid #ebeef5;box-sizing:border-box;min-height:50px;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:10px;position:relative}._fc-ntf-table td+td{border-left:1px solid #ebeef5}._fc-ntf-table .el-cascader,._fc-ntf-table .el-date-editor,._fc-ntf-table .el-input-number,._fc-ntf-table .el-select,._fc-ntf-table .el-slider{width:100%}._fc-nested-table-form ._fc-ntf-sub{background-color:#fafafa}._fc-ntf-sub ._fc-table-form{background-color:var(--fc-bg-color-1)}._fc-ntf-sub ._fc-tf-table{border:0}._fc-ntf-idx+._fc-ntf-idx,._fc-ntf-sub-idx+._fc-ntf-head-idx{border-left:0}._fc-ntf-head-required:before{color:#f56c6c;content:"*";margin-right:4px}._fc-cell{display:inline-block}._fc-cell .el-cascader,._fc-cell .el-date-editor,._fc-cell .el-input-number,._fc-cell .el-select,._fc-cell .el-slider{width:100%}._fc-line-form{align-items:flex-start;display:flex;flex-flow:wrap;width:100%}.form-create-m ._fc-line-form{display:flex;flex-wrap:wrap}.form-create ._fc-line-form ._fc-line-form,.form-create ._fc-line-form ._fd-drag-item,.form-create ._fc-line-form ._fd-drag-tool,.form-create ._fc-line-form .el-col-24{display:inline-flex;flex:initial;flex:unset!important;flex-wrap:wrap;max-width:100%;width:auto!important}._fc-m-con .form-create ._fc-line-form>.el-col-24{width:100%!important}._fc-line-form .el-form-item{display:inline-flex;vertical-align:middle}._fc-line-form .el-select,._fc-line-form .el-slider{width:220px}.form-create-m .van-checkbox--horizontal,.form-create-m .van-radio--horizontal{margin-bottom:5px}.form-create-m .el-input__wrapper,.form-create-m .el-select__wrapper{border-radius:0;box-shadow:none;padding-right:0}.form-create-m .el-input__wrapper:before,.form-create-m .el-select__wrapper:before{border-bottom:1px solid var(--van-cell-border-color);bottom:0;box-sizing:border-box;content:" ";left:var(--van-padding-md);pointer-events:none;position:absolute;right:var(--van-padding-md);transform:scaleY(.5)}.form-create-m .el-select__suffix{display:none}.form-create-m .el-input__wrapper:after,.form-create-m .el-select__wrapper:after{color:var(--van-cell-right-icon-color);content:"\\e660";font:normal normal normal 14px/1 var(--van-icon-font-family,"vant-icon")}.form-create-m .el-date-editor.el-input,.form-create-m .el-date-editor.el-input__wrapper,.form-create-m .el-tree{width:100%}.form-create-m .el-upload--picture-card,.form-create-m .el-upload-list{--el-upload-list-picture-card-size:64px;--el-upload-picture-card-size:64px}@font-face{font-family:fc-icon;src:url(data:font/woff;base64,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) format("woff")}.fc-icon{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:fc-icon!important;font-size:16px;font-style:normal}.icon-up:before{content:"\\e697";display:inline-block;transform:rotate(180deg)}.icon-down:before{content:"\\e609"}.icon-alignitems-flexstart:before{content:"\\e67f";display:inline-block;transform:rotate(180deg)}.icon-align-center:before{content:"\\e6a5";display:inline-block;transform:rotate(90deg)}.icon-align-flexstart:before{content:"\\e6a4";display:inline-block;transform:rotate(90deg)}.icon-align-spacearound:before{content:"\\e670";display:inline-block;transform:rotate(-90deg)}.icon-align-spacebetween:before{content:"\\e695";display:inline-block;transform:rotate(-90deg)}.icon-align-stretch:before{content:"\\e6a7";display:inline-block;transform:rotate(-90deg)}.icon-align-flexend:before{content:"\\e6a4";display:inline-block;transform:rotate(-90deg)}.icon-justify-flexend:before{content:"\\e6a4";display:inline-block;transform:rotate(180deg)}.icon-direction-row:before{content:"\\e68b";display:inline-block;transform:rotate(180deg)}.icon-direction-column:before{content:"\\e68b";display:inline-block;transform:rotate(-90deg)}.icon-direction-columnreverse:before{content:"\\e68b";display:inline-block;transform:rotate(90deg)}.icon-arrow:before{content:"\\e697";display:inline-block;transform:rotate(180deg)}.icon-cell:before{content:"\\e654"}.icon-table:before{content:"\\eb0a"}.icon-next-step:before{content:"\\e6b4";display:inline-block;transform:rotateY(180deg)}.icon-grid:before{content:"\\e65c";display:inline-block;transform:rotate(90deg)}.icon-alignitems-stretch:before{content:"\\e67e"}.icon-alignitems-flexend:before{content:"\\e67f"}.icon-check:before{content:"\\e680"}.icon-auto:before{content:"\\e681"}.icon-config-event:before{content:"\\e66e"}.icon-calendar:before{content:"\\e683"}.icon-config-style:before{content:"\\e684"}.icon-copy:before{content:"\\e676"}.icon-config-advanced:before{content:"\\e686"}.icon-config-props:before{content:"\\e687"}.icon-delete-circle2:before{content:"\\e688"}.icon-delete-circle:before,.icon-delete2:before{content:"\\e689"}.icon-delete:before{content:"\\e68a"}.icon-direction-rowreverse:before{content:"\\e68b"}.icon-display-flex:before{content:"\\e68c"}.icon-dialog:before{content:"\\e66f"}.icon-drag:before{content:"\\e68e"}.icon-display-block:before{content:"\\e68f"}.icon-data:before{content:"\\e690"}.icon-edit2:before{content:"\\e691"}.icon-edit:before{content:"\\e692"}.icon-add-col:before{content:"\\e693"}.icon-display-inlineblock:before{content:"\\e694"}.icon-config-base:before{content:"\\e6bf"}.icon-config-validate:before{content:"\\e696"}.icon-down:before{content:"\\e697"}.icon-display-inline:before{content:"\\e698"}.icon-eye:before{content:"\\e699"}.icon-eye-close:before{content:"\\e69a"}.icon-import:before{content:"\\e6a6"}.icon-preview:before{content:"\\e69b"}.icon-flex-nowrap:before{content:"\\e69c"}.icon-folder:before{content:"\\e69d"}.icon-form-circle:before{content:"\\e69e"}.icon-flex-wrap:before{content:"\\e69f"}.icon-form:before{content:"\\e6a0"}.icon-form-item:before{content:"\\e6a1"}.icon-icon:before{content:"\\e6a2"}.icon-image:before{content:"\\e6a3"}.icon-justify-flexstart:before{content:"\\e6a4"}.icon-justify-center:before{content:"\\e6a5"}.icon-justify-spacearound:before{content:"\\e670"}.icon-justify-stretch:before{content:"\\e6a7"}.icon-link2:before{content:"\\e6a8"}.icon-justify-spacebetween:before{content:"\\e695"}.icon-minus:before{content:"\\e6aa"}.icon-menu2:before{content:"\\e6ab"}.icon-more:before{content:"\\e6ac"}.icon-menu:before{content:"\\e6ad"}.icon-language:before{content:"\\e6ae"}.icon-pad:before{content:"\\e6af"}.icon-mobile:before{content:"\\e6b0"}.icon-page-max:before{content:"\\e6b1"}.icon-move:before{content:"\\e6b2"}.icon-page-min:before{content:"\\e6b3"}.icon-pre-step:before{content:"\\e6b4"}.icon-pc:before{content:"\\e6b5"}.icon-page:before{content:"\\e6b6"}.icon-refresh:before{content:"\\e6b7"}.icon-radius:before{content:"\\e6b8"}.icon-save-filled:before{content:"\\e6b9"}.icon-question:before{content:"\\e6ba"}.icon-scroll:before{content:"\\e6bb"}.icon-script:before{content:"\\e6bc"}.icon-setting:before{content:"\\e6bd"}.icon-save-online:before,.icon-save:before{content:"\\e6be"}.icon-task-add:before{content:"\\e68d"}.icon-shadow:before{content:"\\e6c0"}.icon-variable:before{content:"\\e6c1"}.icon-yes:before{content:"\\e6c2"}.icon-shadow-inset:before{content:"\\e6c3"}.icon-date:before{content:"\\e642"}.icon-date-range:before{content:"\\e643"}.icon-collapse:before{content:"\\e644"}.icon-slider:before{content:"\\e665"}.icon-switch:before{content:"\\e646"}.icon-subform:before{content:"\\e647"}.icon-time-range:before{content:"\\e685"}.icon-tree-select:before{content:"\\e649"}.icon-value:before{content:"\\e64a"}.icon-table-form3:before{content:"\\e6a9"}.icon-alert:before{content:"\\e64c"}.icon-card:before{content:"\\e64d"}.icon-checkbox:before{content:"\\e64e"}.icon-cascader:before{content:"\\e64f"}.icon-button:before{content:"\\e650"}.icon-data-table:before{content:"\\e651"}.icon-group:before{content:"\\e652"}.icon-divider:before{content:"\\e653"}.icon-flex:before{content:"\\e654"}.icon-descriptions:before{content:"\\e655"}.icon-html:before{content:"\\e656"}.icon-editor:before{content:"\\e657"}.icon-input:before{content:"\\e658"}.icon-link:before{content:"\\e659"}.icon-password:before{content:"\\e65a"}.icon-radio:before{content:"\\e65b"}.icon-row:before{content:"\\e65c"}.icon-inline:before{content:"\\e65d"}.icon-rate:before{content:"\\e65e"}.icon-color:before{content:"\\e65f"}.icon-select:before{content:"\\e660"}.icon-json:before{content:"\\e661"}.icon-number:before{content:"\\e662"}.icon-space:before{content:"\\e664"}.icon-step-form:before{content:"\\e663"}.icon-table-form:before{content:"\\e666"}.icon-table-form2:before{content:"\\e667"}.icon-time:before{content:"\\e668"}.icon-span:before{content:"\\e669"}.icon-textarea:before{content:"\\e66a"}.icon-tooltip:before{content:"\\e66b"}.icon-slot:before{content:"\\e66c"}.icon-transfer:before{content:"\\e66d"}.icon-upload:before{content:"\\e673"}.icon-tag:before{content:"\\e671"}.icon-watermark:before{content:"\\e672"}.icon-tab:before{content:"\\e674"}.icon-tree:before{content:"\\e675"}.icon-table:before{content:"\\e677"}.icon-add-child:before{content:"\\e678"}.icon-add2:before{content:"\\e679"}.icon-add:before{content:"\\e67a"}.icon-alignitems-baseline:before{content:"\\e67b"}.icon-add-circle:before{content:"\\e67c"}.icon-alignitems-center:before{content:"\\e67d"}')),document.head.appendChild(e)}}catch(t){console.error("vite-plugin-css-injected-by-js",t)}})();
import { defineComponent as te, reactive as fe, markRaw as Se, nextTick as ve, createVNode as F, ref as ke, toRef as ne, watch as ue, computed as Oe, Fragment as _e, resolveComponent as R, mergeProps as oe, isVNode as Lt, getCurrentInstance as Rt, provide as Xn, inject as Qn, toRefs as Wt, onBeforeMount as Zn, watchEffect as er, onMounted as tr, onBeforeUnmount as nr, onUpdated as rr, withDirectives as Cn, createApp as ir, h as be, openBlock as B, createElementBlock as se, resolveDirective as Sn, createElementVNode as Pe, createTextVNode as je, withCtx as he, renderList as pt, createBlock as me, toDisplayString as Ut, resolveDynamicComponent as ut, createCommentVNode as He, onUnmounted as ar, normalizeStyle as or, renderSlot as yt, normalizeClass as Ht, shallowRef as zt } from "vue";
import { showNotify as ur, Field as Kt } from "vant";
import { ElMessage as On } from "element-plus";
/*!
 * @form-create/vant v3.2.14
 * (c) 2018-2024 xaboy
 * Github https://github.com/xaboy/form-create
 * Released under the MIT License.
 */
var sr = "fcSubForm", lr = te({
  name: sr,
  props: {
    rule: Array,
    options: {
      type: Object,
      default: function() {
        return fe({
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
      form: Se(this.formCreateInject.form.$form())
    };
  },
  emits: ["fc:subform", "update:modelValue", "change", "itemMounted"],
  watch: {
    modelValue: function(t) {
      this.setValue(t);
    }
  },
  methods: {
    formData: function(t) {
      this.cacheValue = JSON.stringify(t), this.$emit("update:modelValue", t), this.$emit("change", t);
    },
    setValue: function(t) {
      var e = JSON.stringify(t);
      this.cacheValue !== e && (this.cacheValue = e, this.subApi.coverValue(t || {}));
    },
    add$f: function(t) {
      var e = this;
      this.subApi = t, ve(function() {
        e.$emit("itemMounted", t);
      });
    }
  },
  render: function() {
    var t = this.form;
    return F(t, {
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
});
function Xt(n, t) {
  var e = Object.keys(n);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(n);
    t && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(n, i).enumerable;
    })), e.push.apply(e, r);
  }
  return e;
}
function V(n) {
  for (var t = 1; t < arguments.length; t++) {
    var e = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Xt(Object(e), !0).forEach(function(r) {
      ce(n, r, e[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(e)) : Xt(Object(e)).forEach(function(r) {
      Object.defineProperty(n, r, Object.getOwnPropertyDescriptor(e, r));
    });
  }
  return n;
}
function X(n) {
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? X = function(t) {
    return typeof t;
  } : X = function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, X(n);
}
function fr(n, t) {
  if (!(n instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function ce(n, t, e) {
  return t in n ? Object.defineProperty(n, t, {
    value: e,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : n[t] = e, n;
}
function cr(n, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  n.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: n,
      writable: !0,
      configurable: !0
    }
  }), t && jt(n, t);
}
function bt(n) {
  return bt = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  }, bt(n);
}
function jt(n, t) {
  return jt = Object.setPrototypeOf || function(r, i) {
    return r.__proto__ = i, r;
  }, jt(n, t);
}
function dr() {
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
function pr(n) {
  if (n === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return n;
}
function hr(n, t) {
  if (t && (typeof t == "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return pr(n);
}
function mr(n) {
  var t = dr();
  return function() {
    var r = bt(n), i;
    if (t) {
      var a = bt(this).constructor;
      i = Reflect.construct(r, arguments, a);
    } else
      i = r.apply(this, arguments);
    return hr(this, i);
  };
}
function N(n) {
  return vr(n) || gr(n) || yr(n) || br();
}
function vr(n) {
  if (Array.isArray(n))
    return Pt(n);
}
function gr(n) {
  if (typeof Symbol < "u" && n[Symbol.iterator] != null || n["@@iterator"] != null)
    return Array.from(n);
}
function yr(n, t) {
  if (!!n) {
    if (typeof n == "string")
      return Pt(n, t);
    var e = Object.prototype.toString.call(n).slice(8, -1);
    if (e === "Object" && n.constructor && (e = n.constructor.name), e === "Map" || e === "Set")
      return Array.from(n);
    if (e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))
      return Pt(n, t);
  }
}
function Pt(n, t) {
  (t == null || t > n.length) && (t = n.length);
  for (var e = 0, r = new Array(t); e < t; e++)
    r[e] = n[e];
  return r;
}
function br() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
var b = {
  type: function(t, e) {
    return Object.prototype.toString.call(t) === "[object " + e + "]";
  },
  Undef: function(t) {
    return t == null;
  },
  Element: function(t) {
    return X(t) === "object" && t !== null && t.nodeType === 1 && !b.Object(t);
  },
  trueArray: function(t) {
    return Array.isArray(t) && t.length > 0;
  },
  Function: function(t) {
    var e = this.getType(t);
    return e === "Function" || e === "AsyncFunction";
  },
  getType: function(t) {
    var e = Object.prototype.toString.call(t);
    return /^\[object (.*)\]$/.exec(e)[1];
  },
  empty: function(t) {
    return t == null || Array.isArray(t) && Array.isArray(t) && !t.length ? !0 : typeof t == "string" && !t;
  }
};
["Date", "Object", "String", "Boolean", "Array", "Number"].forEach(function(n) {
  b[n] = function(t) {
    return b.type(t, n);
  };
});
function z(n, t) {
  return {}.hasOwnProperty.call(n, t);
}
var _r = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Vn = { exports: {} };
(function(n, t) {
  (function(e, r) {
    n.exports = r();
  })(_r, function() {
    var e = 1e3, r = 6e4, i = 36e5, a = "millisecond", o = "second", u = "minute", s = "hour", l = "day", f = "week", c = "month", d = "quarter", h = "year", m = "date", y = "Invalid Date", S = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, M = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, P = {
      name: "en",
      weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
      months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
      ordinal: function($) {
        var w = ["th", "st", "nd", "rd"], O = $ % 100;
        return "[" + $ + (w[(O - 20) % 10] || w[O] || w[0]) + "]";
      }
    }, T = function($, w, O) {
      var C = String($);
      return !C || C.length >= w ? $ : "" + Array(w + 1 - C.length).join(O) + $;
    }, G = {
      s: T,
      z: function($) {
        var w = -$.utcOffset(), O = Math.abs(w), C = Math.floor(O / 60), j = O % 60;
        return (w <= 0 ? "+" : "-") + T(C, 2, "0") + ":" + T(j, 2, "0");
      },
      m: function Y($, w) {
        if ($.date() < w.date())
          return -Y(w, $);
        var O = 12 * (w.year() - $.year()) + (w.month() - $.month()), C = $.clone().add(O, c), j = w - C < 0, I = $.clone().add(O + (j ? -1 : 1), c);
        return +(-(O + (w - C) / (j ? C - I : I - C)) || 0);
      },
      a: function($) {
        return $ < 0 ? Math.ceil($) || 0 : Math.floor($);
      },
      p: function($) {
        return {
          M: c,
          y: h,
          w: f,
          d: l,
          D: m,
          h: s,
          m: u,
          s: o,
          ms: a,
          Q: d
        }[$] || String($ || "").toLowerCase().replace(/s$/, "");
      },
      u: function($) {
        return $ === void 0;
      }
    }, q = "en", Q = {};
    Q[q] = P;
    var k = "$isDayjsObject", L = function($) {
      return $ instanceof ge || !(!$ || !$[k]);
    }, Z = function Y($, w, O) {
      var C;
      if (!$)
        return q;
      if (typeof $ == "string") {
        var j = $.toLowerCase();
        Q[j] && (C = j), w && (Q[j] = w, C = j);
        var I = $.split("-");
        if (!C && I.length > 1)
          return Y(I[0]);
      } else {
        var J = $.name;
        Q[J] = $, C = J;
      }
      return !O && C && (q = C), C || !O && q;
    }, H = function($, w) {
      if (L($))
        return $.clone();
      var O = X(w) == "object" ? w : {};
      return O.date = $, O.args = arguments, new ge(O);
    }, x = G;
    x.l = Z, x.i = L, x.w = function(Y, $) {
      return H(Y, {
        locale: $.$L,
        utc: $.$u,
        x: $.$x,
        $offset: $.$offset
      });
    };
    var ge = function() {
      function Y(w) {
        this.$L = Z(w.locale, null, !0), this.parse(w), this.$x = this.$x || w.x || {}, this[k] = !0;
      }
      var $ = Y.prototype;
      return $.parse = function(w) {
        this.$d = function(O) {
          var C = O.date, j = O.utc;
          if (C === null)
            return new Date(NaN);
          if (x.u(C))
            return new Date();
          if (C instanceof Date)
            return new Date(C);
          if (typeof C == "string" && !/Z$/i.test(C)) {
            var I = C.match(S);
            if (I) {
              var J = I[2] - 1 || 0, ee = (I[7] || "0").substring(0, 3);
              return j ? new Date(Date.UTC(I[1], J, I[3] || 1, I[4] || 0, I[5] || 0, I[6] || 0, ee)) : new Date(I[1], J, I[3] || 1, I[4] || 0, I[5] || 0, I[6] || 0, ee);
            }
          }
          return new Date(C);
        }(w), this.init();
      }, $.init = function() {
        var w = this.$d;
        this.$y = w.getFullYear(), this.$M = w.getMonth(), this.$D = w.getDate(), this.$W = w.getDay(), this.$H = w.getHours(), this.$m = w.getMinutes(), this.$s = w.getSeconds(), this.$ms = w.getMilliseconds();
      }, $.$utils = function() {
        return x;
      }, $.isValid = function() {
        return this.$d.toString() !== y;
      }, $.isSame = function(w, O) {
        var C = H(w);
        return this.startOf(O) <= C && C <= this.endOf(O);
      }, $.isAfter = function(w, O) {
        return H(w) < this.startOf(O);
      }, $.isBefore = function(w, O) {
        return this.endOf(O) < H(w);
      }, $.$g = function(w, O, C) {
        return x.u(w) ? this[O] : this.set(C, w);
      }, $.unix = function() {
        return Math.floor(this.valueOf() / 1e3);
      }, $.valueOf = function() {
        return this.$d.getTime();
      }, $.startOf = function(w, O) {
        var C = this, j = !!x.u(O) || O, I = x.p(w), J = function(p, g) {
          var _ = x.w(C.$u ? Date.UTC(C.$y, g, p) : new Date(C.$y, g, p), C);
          return j ? _ : _.endOf(l);
        }, ee = function(p, g) {
          return x.w(C.toDate()[p].apply(C.toDate("s"), (j ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(g)), C);
        }, re = this.$W, ae = this.$M, pe = this.$D, $e = "set" + (this.$u ? "UTC" : "");
        switch (I) {
          case h:
            return j ? J(1, 0) : J(31, 11);
          case c:
            return j ? J(1, ae) : J(0, ae + 1);
          case f:
            var W = this.$locale().weekStart || 0, Ee = (re < W ? re + 7 : re) - W;
            return J(j ? pe - Ee : pe + (6 - Ee), ae);
          case l:
          case m:
            return ee($e + "Hours", 0);
          case s:
            return ee($e + "Minutes", 1);
          case u:
            return ee($e + "Seconds", 2);
          case o:
            return ee($e + "Milliseconds", 3);
          default:
            return this.clone();
        }
      }, $.endOf = function(w) {
        return this.startOf(w, !1);
      }, $.$set = function(w, O) {
        var C, j = x.p(w), I = "set" + (this.$u ? "UTC" : ""), J = (C = {}, C[l] = I + "Date", C[m] = I + "Date", C[c] = I + "Month", C[h] = I + "FullYear", C[s] = I + "Hours", C[u] = I + "Minutes", C[o] = I + "Seconds", C[a] = I + "Milliseconds", C)[j], ee = j === l ? this.$D + (O - this.$W) : O;
        if (j === c || j === h) {
          var re = this.clone().set(m, 1);
          re.$d[J](ee), re.init(), this.$d = re.set(m, Math.min(this.$D, re.daysInMonth())).$d;
        } else
          J && this.$d[J](ee);
        return this.init(), this;
      }, $.set = function(w, O) {
        return this.clone().$set(w, O);
      }, $.get = function(w) {
        return this[x.p(w)]();
      }, $.add = function(w, O) {
        var C, j = this;
        w = Number(w);
        var I = x.p(O), J = function(pe) {
          var $e = H(j);
          return x.w($e.date($e.date() + Math.round(pe * w)), j);
        };
        if (I === c)
          return this.set(c, this.$M + w);
        if (I === h)
          return this.set(h, this.$y + w);
        if (I === l)
          return J(1);
        if (I === f)
          return J(7);
        var ee = (C = {}, C[u] = r, C[s] = i, C[o] = e, C)[I] || 1, re = this.$d.getTime() + w * ee;
        return x.w(re, this);
      }, $.subtract = function(w, O) {
        return this.add(-1 * w, O);
      }, $.format = function(w) {
        var O = this, C = this.$locale();
        if (!this.isValid())
          return C.invalidDate || y;
        var j = w || "YYYY-MM-DDTHH:mm:ssZ", I = x.z(this), J = this.$H, ee = this.$m, re = this.$M, ae = C.weekdays, pe = C.months, $e = C.meridiem, W = function(g, _, D, A) {
          return g && (g[_] || g(O, j)) || D[_].slice(0, A);
        }, Ee = function(g) {
          return x.s(J % 12 || 12, g, "0");
        }, v = $e || function(p, g, _) {
          var D = p < 12 ? "AM" : "PM";
          return _ ? D.toLowerCase() : D;
        };
        return j.replace(M, function(p, g) {
          return g || function(_) {
            switch (_) {
              case "YY":
                return String(O.$y).slice(-2);
              case "YYYY":
                return x.s(O.$y, 4, "0");
              case "M":
                return re + 1;
              case "MM":
                return x.s(re + 1, 2, "0");
              case "MMM":
                return W(C.monthsShort, re, pe, 3);
              case "MMMM":
                return W(pe, re);
              case "D":
                return O.$D;
              case "DD":
                return x.s(O.$D, 2, "0");
              case "d":
                return String(O.$W);
              case "dd":
                return W(C.weekdaysMin, O.$W, ae, 2);
              case "ddd":
                return W(C.weekdaysShort, O.$W, ae, 3);
              case "dddd":
                return ae[O.$W];
              case "H":
                return String(J);
              case "HH":
                return x.s(J, 2, "0");
              case "h":
                return Ee(1);
              case "hh":
                return Ee(2);
              case "a":
                return v(J, ee, !0);
              case "A":
                return v(J, ee, !1);
              case "m":
                return String(ee);
              case "mm":
                return x.s(ee, 2, "0");
              case "s":
                return String(O.$s);
              case "ss":
                return x.s(O.$s, 2, "0");
              case "SSS":
                return x.s(O.$ms, 3, "0");
              case "Z":
                return I;
            }
            return null;
          }(p) || I.replace(":", "");
        });
      }, $.utcOffset = function() {
        return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
      }, $.diff = function(w, O, C) {
        var j, I = this, J = x.p(O), ee = H(w), re = (ee.utcOffset() - this.utcOffset()) * r, ae = this - ee, pe = function() {
          return x.m(I, ee);
        };
        switch (J) {
          case h:
            j = pe() / 12;
            break;
          case c:
            j = pe();
            break;
          case d:
            j = pe() / 3;
            break;
          case f:
            j = (ae - re) / 6048e5;
            break;
          case l:
            j = (ae - re) / 864e5;
            break;
          case s:
            j = ae / i;
            break;
          case u:
            j = ae / r;
            break;
          case o:
            j = ae / e;
            break;
          default:
            j = ae;
        }
        return C ? j : x.a(j);
      }, $.daysInMonth = function() {
        return this.endOf(c).$D;
      }, $.$locale = function() {
        return Q[this.$L];
      }, $.locale = function(w, O) {
        if (!w)
          return this.$L;
        var C = this.clone(), j = Z(w, O, !0);
        return j && (C.$L = j), C;
      }, $.clone = function() {
        return x.w(this.$d, this);
      }, $.toDate = function() {
        return new Date(this.valueOf());
      }, $.toJSON = function() {
        return this.isValid() ? this.toISOString() : null;
      }, $.toISOString = function() {
        return this.$d.toISOString();
      }, $.toString = function() {
        return this.$d.toUTCString();
      }, Y;
    }(), lt = ge.prototype;
    return H.prototype = lt, [["$ms", a], ["$s", o], ["$m", u], ["$H", s], ["$W", l], ["$M", c], ["$y", h], ["$D", m]].forEach(function(Y) {
      lt[Y[1]] = function($) {
        return this.$g($, Y[0], Y[1]);
      };
    }), H.extend = function(Y, $) {
      return Y.$i || (Y($, ge, H), Y.$i = !0), H;
    }, H.locale = Z, H.isDayjs = L, H.unix = function(Y) {
      return H(1e3 * Y);
    }, H.en = Q[q], H.Ls = Q, H.p = {}, H;
  });
})(Vn);
var rt = Vn.exports, $r = "fcCalendar", wr = te({
  name: $r,
  inheritAttrs: !1,
  props: {
    placeholder: String,
    disabled: Boolean,
    clearable: Boolean,
    type: String,
    modelValue: [String, Array],
    minDate: [String, Date],
    maxDate: [String, Date]
  },
  emits: ["update:modelValue", "change", "fc.el"],
  setup: function(t, e) {
    var r = ke(!1), i = ne(t, "modelValue"), a = ke(i.value);
    ue(function() {
      return i.value;
    }, function(h) {
      a.value = h;
    });
    var o = function(m) {
      return rt(m).format("YYYY-MM-DD");
    }, u = function(m) {
      return rt(m).toDate();
    }, s = Oe(function() {
      var h = i.value;
      return Array.isArray(h) ? h.map(u) : h ? u(h) : null;
    }), l = Oe(function() {
      return {
        minDate: t.minDate ? rt(t.minDate).toDate() : void 0,
        maxDate: t.maxDate ? rt(t.maxDate).toDate() : void 0
      };
    }), f = function(m) {
      Array.isArray(m) ? a.value = m.map(o) : m ? a.value = o(m) : a.value = m;
    }, c = function() {
      e.emit("update:modelValue", a.value), e.emit("change", a.value);
    }, d = {
      range: function() {
        return a.value.length ? a.value.join(" - ") : "";
      },
      multiple: function() {
        return a.value.length ? "\u9009\u62E9\u4E86 ".concat(a.value.length, " \u4E2A\u65E5\u671F") : "";
      }
    };
    return {
      show: r,
      inputValue: a,
      defaultDate: s,
      dateRange: l,
      open: function() {
        t.disabled || (r.value = !0);
      },
      confirm: function(m) {
        f(m), r.value = !1, c();
      },
      getStrValue: function() {
        return a.value ? z(d, t.type) ? d[t.type]() : a.value || "" : "";
      },
      clear: function(m) {
        m.stopPropagation();
        var y = Array.isArray(a.value) ? [] : "";
        f(y), c();
      }
    };
  },
  render: function() {
    var t = this, e = function() {
      return t.$props.clearable && !b.empty(t.inputValue) ? F("i", {
        class: "van-badge__wrapper van-icon van-icon-clear van-field__clear",
        onClick: t.clear
      }, null) : void 0;
    };
    return F(_e, null, [F(R("van-field"), {
      ref: "el",
      placeholder: this.placeholder,
      readonly: !0,
      disabled: this.$props.disabled,
      onClick: this.open,
      "model-value": this.getStrValue(),
      isLink: !0,
      border: !1
    }, {
      "right-icon": e
    }), F(R("van-calendar"), oe(V(V({}, this.$attrs), this.dateRange), {
      show: this.show,
      "onUpdate:show": function(i) {
        return t.show = i;
      },
      type: this.type,
      onConfirm: this.confirm,
      defaultDate: this.defaultDate
    }), null)]);
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
}), Cr = "fcCascader", Sr = te({
  name: Cr,
  inheritAttrs: !1,
  props: {
    placeholder: String,
    disabled: Boolean,
    clearable: Boolean,
    fieldNames: Object,
    modelValue: [String, Number],
    options: Array,
    minDate: [String, Date],
    maxDate: [String, Date]
  },
  emits: ["update:modelValue", "fc.el"],
  setup: function(t, e) {
    var r = ke(!1), i = ne(t, "modelValue"), a = ne(t, "options"), o = ne(t, "fieldNames", {}), u = function c(d, h, m) {
      for (var y = 0; y < d.length; y++) {
        if (d[y][o.value.value || "value"] === h)
          return [].concat(N(m), [d[y]]);
        if (d[y][o.value.children || "children"]) {
          var S = c(d[y][o.value.children || "children"], h, [].concat(N(m), [d[y]]));
          if (S)
            return S;
        }
      }
    }, s = function(d) {
      if (d == null || d === "")
        return "";
      var h = u(a.value, d, []);
      return h ? h.map(function(m) {
        return m[o.value.text || "text"];
      }).join(" / ") : d;
    }, l = ke(s(i.value));
    ue(function() {
      return i.value;
    }, function(c) {
      l.value = s(c);
    }), ue(function() {
      return a.value;
    }, function() {
      i.value != null && i.value !== "" && (l.value = s(i.value));
    }, {
      deep: !0
    });
    var f = function(d) {
      e.emit("update:modelValue", d);
    };
    return {
      show: r,
      inputValue: l,
      options: a,
      open: function() {
        t.disabled || (r.value = !0);
      },
      confirm: function(d) {
        var h = d.selectedOptions, m = d.value;
        l.value = h.map(function(y) {
          return y[o.value.text || "text"];
        }).join(" / "), r.value = !1, f(m);
      },
      clear: function(d) {
        d.stopPropagation(), l.value = "", f("");
      }
    };
  },
  render: function() {
    var t = this, e = function() {
      return t.$props.clearable && t.inputValue ? F("i", {
        class: "van-badge__wrapper van-icon van-icon-clear van-field__clear",
        onClick: t.clear
      }, null) : void 0;
    };
    return F(_e, null, [F(R("van-field"), {
      ref: "el",
      placeholder: this.placeholder,
      readonly: !0,
      disabled: this.$props.disabled,
      onClick: this.open,
      "model-value": this.inputValue,
      border: !1,
      isLink: !0
    }, {
      "right-icon": e
    }), F(R("van-popup"), {
      show: this.show,
      "onUpdate:show": function(i) {
        return t.show = i;
      },
      round: !0,
      position: "bottom"
    }, {
      default: function() {
        return [F(R("van-cascader"), oe(t.$attrs, {
          modelValue: t.modelValue,
          fieldNames: t.fieldNames,
          options: t.options,
          onClose: function() {
            return t.show = !1;
          },
          onFinish: t.confirm
        }), null)];
      }
    })]);
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
});
function Or(n) {
  return typeof n == "function" || Object.prototype.toString.call(n) === "[object Object]" && !Lt(n);
}
var Vr = "fcCheckbox", Fr = te({
  name: Vr,
  inheritAttrs: !1,
  props: {
    modelValue: Array,
    options: Array
  },
  emits: ["update:modelValue"],
  setup: function(t, e) {
    var r = ne(t, "modelValue", []), i = ne(t, "options");
    return {
      options: i,
      modelValue: r,
      onInput: function(o) {
        e.emit("update:modelValue", o);
      }
    };
  },
  render: function() {
    var t;
    return F(R("van-checkbox-group"), oe({
      direction: "horizontal"
    }, this.$attrs, {
      modelValue: Array.isArray(this.modelValue) ? this.modelValue : [],
      "onUpdate:modelValue": this.onInput
    }), Or(t = (this.options || []).map(function(e) {
      var r = V({}, e), i = e.text, a = e.value;
      return delete r.text, delete r.value, F(R("van-checkbox"), oe({
        name: a,
        shape: "square"
      }, r), {
        default: function() {
          return [i || e.label || a];
        }
      });
    })) ? t : {
      default: function() {
        return [t];
      }
    });
  }
}), Dr = "fcSelect", Ar = te({
  name: Dr,
  inheritAttrs: !1,
  props: {
    disabled: Boolean,
    placeholder: String,
    columnsFieldNames: Object,
    modelValue: [String, Number],
    options: Array
  },
  emits: ["update:modelValue", "fc.el"],
  setup: function(t, e) {
    var r = ke(!1), i = ne(t, "modelValue"), a = ne(t, "options"), o = ne(t, "columnsFieldNames", {}), u = Oe(function() {
      if (i.value == null || i.value === "")
        return "";
      for (var l = 0; l < (a.value || []).length; l++)
        if (a.value[l][o.value.value || "value"] === i.value)
          return a.value[l][o.value.text || "text"];
      return i.value;
    }), s = function(f) {
      e.emit("update:modelValue", f);
    };
    return {
      show: r,
      inputValue: u,
      options: a,
      open: function() {
        t.disabled || (r.value = !0);
      },
      confirm: function(f) {
        var c = f.selectedValues;
        s(c[0]), r.value = !1;
      }
    };
  },
  render: function() {
    var t = this;
    return F(_e, null, [F(R("van-field"), {
      ref: "el",
      placeholder: this.placeholder,
      readonly: !0,
      disabled: this.$props.disabled,
      onClick: this.open,
      "model-value": this.inputValue,
      isLink: !0
    }, null), F(R("van-popup"), {
      show: this.show,
      "onUpdate:show": function(r) {
        return t.show = r;
      },
      round: !0,
      position: "bottom"
    }, {
      default: function() {
        return [F(R("van-picker"), oe(t.$attrs, {
          modelValue: [t.modelValue],
          columnsFieldNames: t.columnsFieldNames,
          columns: t.options,
          onCancel: function() {
            return t.show = !1;
          },
          onConfirm: t.confirm
        }), null)];
      }
    })]);
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
});
function Xe(n) {
  return Array.isArray(n) ? n : [null, void 0, ""].indexOf(n) > -1 ? [] : [n];
}
var Er = "fcUploader";
function Qt(n, t) {
  return X(n) === "object" ? n : {
    url: n,
    is_string: !0,
    name: Rr(n),
    uid: t
  };
}
function Zt(n) {
  return V(V({}, n), {}, {
    file: n,
    value: n
  });
}
function Rr(n) {
  return ("" + n).split("/").pop();
}
var jr = te({
  name: Er,
  inheritAttrs: !1,
  props: {
    formCreateInject: Object,
    modelValue: Array,
    afterRead: Function,
    action: String,
    headers: Object,
    method: String,
    data: Object,
    uploadName: String,
    onSuccess: Function,
    onError: Function,
    maxCount: Number
  },
  emits: ["update:modelValue", "delete"],
  setup: function(t, e) {
    var r = ne(t, "afterRead"), i = ne(t, "modelValue", []), a = ke(Xe(i.value).map(Qt).map(Zt));
    ue(function() {
      return i.value;
    }, function(u) {
      a.value = Xe(u).map(Qt).map(Zt);
    });
    var o = function() {
      var s = a.value.map(function(l) {
        return l.is_string ? l.url : l.value || l.url;
      }).filter(function(l) {
        return l !== void 0;
      });
      e.emit("update:modelValue", t.maxCount === 1 ? s[0] || "" : s);
    };
    return {
      fileList: a,
      modelValue: i,
      onDelete: function(s) {
        o(), e.emit("delete", s);
      },
      uploadFile: function(s) {
        if (s.status = "uploading", r.value)
          return r.value(s);
        var l = t.data || {};
        l[t.uploadName || "file"] = s.file, t.formCreateInject.api.fetch({
          action: t.action,
          dataType: "formData",
          source: "upload",
          headers: t.headers || {},
          method: t.method || "post",
          data: l
        }).then(function(f) {
          s.status = "success", t.onSuccess && t.onSuccess(f, s), o();
        }).catch(function(f) {
          s.status = "failed", s.message = "\u4E0A\u4F20\u5931\u8D25", t.onError && t.onError(f, s);
        });
      }
    };
  },
  render: function() {
    var t = this;
    return F(R("van-uploader"), oe(this.$attrs, {
      "model-value": this.fileList,
      "onUpdate:model-value": function(r) {
        return t.fileList = r;
      },
      afterRead: this.uploadFile,
      onDelete: this.onDelete
    }), null);
  }
});
function Pr(n) {
  return typeof n == "function" || Object.prototype.toString.call(n) === "[object Object]" && !Lt(n);
}
var Tr = "fcRadio", Ir = te({
  name: Tr,
  inheritAttrs: !1,
  props: {
    modelValue: [String, Number],
    options: Array
  },
  emits: ["update:modelValue"],
  setup: function(t, e) {
    var r = ne(t, "modelValue", []), i = ne(t, "options");
    return {
      options: i,
      modelValue: r,
      onInput: function(o) {
        e.emit("update:modelValue", o);
      }
    };
  },
  render: function() {
    var t;
    return F(R("van-radio-group"), oe({
      direction: "horizontal"
    }, this.$attrs, {
      modelValue: this.modelValue,
      "onUpdate:modelValue": this.onInput
    }), Pr(t = (this.options || []).map(function(e) {
      var r = V({}, e), i = e.text, a = e.value;
      return delete r.text, delete r.value, F(R("van-radio"), oe({
        name: a
      }, r), {
        default: function() {
          return [i || e.label || a];
        }
      });
    })) ? t : {
      default: function() {
        return [t];
      }
    });
  }
}), Mr = "fcDatePicker", Nr = te({
  name: Mr,
  inheritAttrs: !1,
  props: {
    disabled: Boolean,
    clearable: Boolean,
    placeholder: String,
    modelValue: [String, Number],
    minDate: [String, Date],
    maxDate: [String, Date]
  },
  emits: ["update:modelValue", "fc.el"],
  setup: function(t, e) {
    var r = ke(!1), i = ne(t, "modelValue"), a = Oe(function() {
      return i.value == null || i.value === "" ? [] : i.value.split("-");
    }), o = Oe(function() {
      return {
        minDate: t.minDate ? rt(t.minDate).toDate() : void 0,
        maxDate: t.maxDate ? rt(t.maxDate).toDate() : void 0
      };
    }), u = function(l) {
      e.emit("update:modelValue", l);
    };
    return {
      show: r,
      formValue: a,
      dateRange: o,
      open: function() {
        t.disabled || (r.value = !0);
      },
      confirm: function(l) {
        var f = l.selectedValues;
        u(f.join("-")), r.value = !1;
      },
      clear: function(l) {
        l.stopPropagation(), u("");
      }
    };
  },
  render: function() {
    var t = this, e = function() {
      return t.$props.clearable && t.modelValue ? F("i", {
        class: "van-badge__wrapper van-icon van-icon-clear van-field__clear",
        onClick: t.clear
      }, null) : void 0;
    };
    return F(_e, null, [F(R("van-field"), {
      ref: "el",
      placeholder: this.placeholder,
      readonly: !0,
      disabled: this.$props.disabled,
      onClick: this.open,
      "model-value": this.modelValue,
      border: !1,
      isLink: !0
    }, {
      "right-icon": e
    }), F(R("van-popup"), {
      show: this.show,
      "onUpdate:show": function(i) {
        return t.show = i;
      },
      round: !0,
      position: "bottom"
    }, {
      default: function() {
        return [F(R("van-date-picker"), oe({
          columnsType: ["year", "month", "day"]
        }, V(V({}, t.$attrs), t.dateRange), {
          modelValue: t.formValue,
          onConfirm: t.confirm,
          onCancel: function() {
            return t.show = !1;
          }
        }), null)];
      }
    })]);
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
}), kr = "fcTimePicker", xr = te({
  name: kr,
  inheritAttrs: !1,
  props: {
    disabled: Boolean,
    clearable: Boolean,
    placeholder: String,
    modelValue: [String, Number]
  },
  emits: ["update:modelValue", "fc.el"],
  setup: function(t, e) {
    var r = ke(!1), i = ne(t, "modelValue"), a = Oe(function() {
      return i.value == null || i.value === "" ? [] : i.value.split(":");
    }), o = function(s) {
      e.emit("update:modelValue", s);
    };
    return {
      show: r,
      formValue: a,
      open: function() {
        t.disabled || (r.value = !0);
      },
      confirm: function(s) {
        var l = s.selectedValues;
        o(l.join(":")), r.value = !1;
      },
      clear: function(s) {
        s.stopPropagation(), o("");
      }
    };
  },
  render: function() {
    var t = this, e = function() {
      return t.$props.clearable && t.modelValue ? F("i", {
        class: "van-badge__wrapper van-icon van-icon-clear van-field__clear",
        onClick: t.clear
      }, null) : void 0;
    };
    return F(_e, null, [F(R("van-field"), {
      ref: "el",
      placeholder: this.placeholder,
      readonly: !0,
      disabled: this.$props.disabled,
      onClick: this.open,
      "model-value": this.modelValue,
      border: !1,
      isLink: !0
    }, {
      "right-icon": e
    }), F(R("van-popup"), {
      show: this.show,
      "onUpdate:show": function(i) {
        return t.show = i;
      },
      round: !0,
      position: "bottom"
    }, {
      default: function() {
        return [F(R("van-time-picker"), oe({
          columnsType: ["hour", "minute"]
        }, t.$attrs, {
          modelValue: t.formValue,
          onConfirm: t.confirm,
          onCancel: function() {
            return t.show = !1;
          }
        }), null)];
      }
    })]);
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
});
function Ce(n, t, e) {
  n[t] = e;
}
function qe(n, t) {
  delete n[t];
}
function st(n) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, e = arguments.length > 2 ? arguments[2] : void 0, r = !1;
  for (var i in t)
    if (Object.prototype.hasOwnProperty.call(t, i)) {
      var a = t[i];
      if ((r = Array.isArray(a)) || b.Object(a)) {
        var o = n[i] === void 0;
        if (r)
          r = !1, o && Ce(n, i, []);
        else if (a._clone && e !== void 0)
          if (e)
            a = a.getRule(), o && Ce(n, i, {});
          else {
            Ce(n, i, a._clone());
            continue;
          }
        else
          o && Ce(n, i, {});
        n[i] = st(n[i], a, e);
      } else
        Ce(n, i, a), b.Undef(a) || (b.Undef(a.__json) || (n[i].__json = a.__json), b.Undef(a.__origin) || (n[i].__origin = a.__origin));
    }
  return e !== void 0 && Array.isArray(n) ? n.filter(function(u) {
    return !u || !u.__ctrl;
  }) : n;
}
function Fe(n) {
  return st({}, {
    value: n
  }).value;
}
var Br = Object.assign || function(n) {
  for (var t, e = 1; e < arguments.length; e++)
    for (var r in t = arguments[e], t)
      Object.prototype.hasOwnProperty.call(t, r) && Ce(n, r, t[r]);
  return n;
};
function E() {
  return Br.apply(this, arguments);
}
function Tt(n) {
  return X(n) !== "object" || n === null ? n : n instanceof Array ? N(n) : V({}, n);
}
var Lr = "fcGroup", Ur = te({
  name: Lr,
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
      default: !1
    },
    disabled: {
      type: Boolean,
      default: void 0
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
      form: Se(this.formCreateInject.form.$form())
    };
  },
  emits: ["update:modelValue", "change", "itemMounted", "remove", "add"],
  watch: {
    rule: {
      handler: function(t, e) {
        var r = this;
        Object.keys(this.cacheRule).forEach(function(i) {
          var a = r.cacheRule[i];
          if (a.$f) {
            var o = a.$f.formData();
            if (t === e)
              a.$f.deferSyncValue(function() {
                st(a.rule, t), a.$f.setValue(o);
              }, !0);
            else {
              var u = a.$f.formData();
              a.$f.once("reloading", function() {
                a.$f.setValue(u);
              }), a.rule = Fe(t);
            }
          }
        });
      },
      deep: !0
    },
    expand: function(t) {
      var e = t - this.modelValue.length;
      e > 0 && this.expandRule(e);
    },
    modelValue: {
      handler: function(t) {
        var e = this;
        t = t || [];
        var r = Object.keys(this.sort), i = r.length, a = i - t.length;
        if (a < 0) {
          for (var o = a; o < 0; o++)
            this.addRule(t.length + o, !0);
          for (var u = 0; u < i; u++)
            this.setValue(r[u], t[u]);
        } else {
          if (a > 0)
            for (var s = 0; s < a; s++)
              this.removeRule(r[i - s - 1]);
          t.forEach(function(l, f) {
            e.setValue(r[f], t[f]);
          });
        }
      },
      deep: !0
    }
  },
  methods: {
    _value: function(t) {
      return t && z(t, this.field) ? t[this.field] : t;
    },
    cache: function(t, e) {
      this.cacheValue[t] = JSON.stringify(e);
    },
    input: function(t) {
      this.$emit("update:modelValue", t), this.$emit("change", t);
    },
    formData: function(t, e) {
      var r = this, i = this.cacheRule, a = this.sort;
      if (a.filter(function(u) {
        return i[u].$f;
      }).length === a.length) {
        var o = a.map(function(u) {
          var s = t === u ? e : V({}, r.cacheRule[u].$f.form), l = r.field ? s[r.field] || null : s;
          return r.cache(u, l), l;
        });
        this.input(o);
      }
    },
    setValue: function(t, e) {
      var r = this.field;
      r && (e = ce({}, r, this._value(e))), this.cacheValue[t] !== JSON.stringify(r ? e[r] : e) && this.cache(t, e);
    },
    addRule: function(t, e) {
      var r = this, i = this.formCreateInject.form.copyRules(this.rule || []), a = this.options ? V({}, this.options) : {
        submitBtn: !1,
        resetBtn: !1
      };
      if (this.defaultValue) {
        a.formData || (a.formData = {});
        var o = Fe(this.defaultValue);
        E(a.formData, this.field ? ce({}, this.field, o) : o);
      }
      this.parse && this.parse({
        rule: i,
        options: a,
        index: this.sort.length
      }), this.cacheRule[++this.len] = {
        rule: i,
        options: a
      }, e && ve(function() {
        return r.$emit("add", i, Object.keys(r.cacheRule).length - 1);
      });
    },
    add$f: function(t, e, r) {
      var i = this;
      this.cacheRule[e].$f = r, ve(function() {
        i.$emit("itemMounted", r, Object.keys(i.cacheRule).indexOf(e));
      });
    },
    removeRule: function(t, e) {
      var r = this, i = Object.keys(this.cacheRule).indexOf(t);
      delete this.cacheRule[t], delete this.cacheValue[t], e && ve(function() {
        return r.$emit("remove", i);
      });
    },
    add: function(t) {
      if (!(this.disabled || this.onBeforeAdd(this.modelValue) === !1)) {
        var e = N(this.modelValue);
        e.push(this.defaultValue ? Fe(this.defaultValue) : this.field ? null : {}), this.input(e);
      }
    },
    del: function(t, e) {
      if (!(this.disabled || this.onBeforeRemove(this.modelValue, t) === !1)) {
        this.removeRule(e, !0);
        var r = N(this.modelValue);
        r.splice(t, 1), this.input(r);
      }
    },
    addIcon: function(t) {
      return F("div", {
        class: "_fc-m-group-btn _fc-m-group-plus-minus",
        onClick: this.add
      }, null);
    },
    delIcon: function(t, e) {
      var r = this;
      return F("div", {
        class: "_fc-m-group-btn _fc-m-group-plus-minus _fc-m-group-minus",
        onClick: function() {
          return r.del(t, e);
        }
      }, null);
    },
    sortUpIcon: function(t) {
      var e = this;
      return F("div", {
        class: "_fc-m-group-btn _fc-m-group-arrow _fc-m-group-up",
        onClick: function() {
          return e.changeSort(t, -1);
        }
      }, null);
    },
    sortDownIcon: function(t) {
      var e = this;
      return F("div", {
        class: "_fc-m-group-btn _fc-m-group-arrow _fc-m-group-down",
        onClick: function() {
          return e.changeSort(t, 1);
        }
      }, null);
    },
    changeSort: function(t, e) {
      var r = this, i = this.sort[t];
      this.sort[t] = this.sort[t + e], this.sort[t + e] = i, this.formCreateInject.subForm(this.sort.map(function(a) {
        return r.cacheRule[a].$f;
      })), this.formData(0);
    },
    makeIcon: function(t, e, r) {
      var i = this;
      if (this.$slots.button)
        return this.$slots.button({
          total: t,
          index: e,
          vm: this,
          key: r,
          del: function() {
            return i.del(e, r);
          },
          add: this.add
        });
      var a = [];
      return (!this.max || t < this.max) && t === e + 1 && a.push(this.addIcon(r)), t > this.min && a.push(this.delIcon(e, r)), this.sortBtn && e && a.push(this.sortUpIcon(e)), this.sortBtn && e !== t - 1 && a.push(this.sortDownIcon(e)), a;
    },
    emitEvent: function(t, e, r, i) {
      this.$emit.apply(this, [t].concat(N(e), [this.cacheRule[i].$f, r]));
    },
    expandRule: function(t) {
      for (var e = 0; e < t; e++)
        this.addRule(e);
    }
  },
  created: function() {
    var t = this;
    ue(function() {
      return V({}, t.cacheRule);
    }, function(i) {
      t.sort = Object.keys(i);
    }, {
      immediate: !0
    });
    for (var e = (this.expand || 0) - this.modelValue.length, r = 0; r < this.modelValue.length; r++)
      this.addRule(r);
    e > 0 && this.expandRule(e);
  },
  render: function() {
    var t = this, e = this.sort, r = this.button, i = this.form, a = this.$props.disabled, o = e.length === 0 ? this.$slots.default ? this.$slots.default({
      vm: this,
      add: this.add
    }) : F("div", {
      key: "a_def",
      class: "_fc-m-group-plus-minus _fc-m-group-add fc-clock",
      onClick: this.add
    }, null) : e.map(function(u, s) {
      var l = t.cacheRule[u], f = l.rule, c = l.options, d = r && !a ? t.makeIcon(e.length, s, u) : [];
      return F("div", {
        class: "_fc-m-group-container",
        key: u
      }, [F(i, oe({
        key: u
      }, {
        disabled: a,
        "onUpdate:modelValue": function(m) {
          return t.formData(u, m);
        },
        "onEmit-event": function(m) {
          for (var y = arguments.length, S = new Array(y > 1 ? y - 1 : 0), M = 1; M < y; M++)
            S[M - 1] = arguments[M];
          return t.emitEvent(m, S, s, u);
        },
        "onUpdate:api": function(m) {
          return t.add$f(s, u, m);
        },
        inFor: !0,
        modelValue: t.field ? ce({}, t.field, t._value(t.modelValue[s])) : t.modelValue[s],
        rule: f,
        option: c,
        extendOption: !0
      }), null), F("div", {
        class: "_fc-m-group-idx"
      }, [s + 1]), d.length ? F("div", {
        class: "_fc-m-group-handle fc-clock"
      }, [d]) : null]);
    });
    return F("div", {
      key: "con",
      class: "_fc-m-group " + (a ? "_fc-m-group-disabled" : "")
    }, [o]);
  }
}), Fn = {
  name: "IconWarning"
}, Hr = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, Yr = /* @__PURE__ */ Pe("path", {
  fill: "currentColor",
  d: "M512 64a448 448 0 110 896 448 448 0 010-896zm0 832a384 384 0 000-768 384 384 0 000 768zm48-176a48 48 0 11-96 0 48 48 0 0196 0zm-48-464a32 32 0 0132 32v288a32 32 0 01-64 0V288a32 32 0 0132-32z"
}, null, -1), Jr = [Yr];
function Gr(n, t, e, r, i, a) {
  return B(), se("svg", Hr, Jr);
}
Fn.render = Gr;
var qr = [lr, Fn, wr, Sr, Fr, Ir, Ar, Nr, xr, Ur, jr];
function Qe(n, t) {
  var e = null;
  return function() {
    for (var r = this, i = arguments.length, a = new Array(i), o = 0; o < i; o++)
      a[o] = arguments[o];
    e !== null && clearTimeout(e), e = setTimeout(function() {
      return n.call.apply(n, [r].concat(a));
    }, t);
  };
}
function ot(n) {
  var t = n.replace(/([A-Z])/g, "-$1").toLocaleLowerCase();
  return t.indexOf("-") === 0 && (t = t.substr(1)), t;
}
function Wr(n) {
  return n.replace(n[0], n[0].toLocaleUpperCase());
}
var ht = function(t, e) {
  if (!(!t || t === e)) {
    if (t.props.formCreateInject)
      return t.props.formCreateInject;
    if (t.parent)
      return ht(t.parent, e);
  }
};
function zr(n, t, e) {
  return te({
    name: "FormCreate" + (n.isMobile ? "Mobile" : ""),
    components: t,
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
      var a = Rt();
      Xn("parentFC", a);
      var o = Qn("parentFC", null), u = o;
      if (o)
        for (; u.setupState.parent; )
          u = u.setupState.parent;
      else
        u = a;
      var s = Wt(i), l = s.rule, f = s.modelValue, c = s.subForm, d = s.inFor, h = fe({
        ctxInject: {},
        destroyed: !1,
        isShow: !0,
        unique: 1,
        renderRule: N(l.value || []),
        updateValue: JSON.stringify(f.value || {})
      }), m = new n(a), y = m.api(), S = d.value, M = function() {
        if (o) {
          var L = ht(a, o);
          if (L) {
            var Z;
            S ? (Z = Xe(L.getSubForm()), Z.push(y)) : Z = y, L.subForm(Z);
          }
        }
      }, P = function() {
        var L = ht(a, o);
        if (L)
          if (S) {
            var Z = Xe(L.getSubForm()), H = Z.indexOf(y);
            H > -1 && Z.splice(H, 1);
          } else
            L.subForm();
      }, T = null;
      Zn(function() {
        er(function() {
          var k = "", L = i.option && i.option.globalClass || {};
          Object.keys(L).forEach(function(Z) {
            var H = "";
            L[Z].style && Object.keys(L[Z].style).forEach(function(x) {
              H += ot(x) + ":" + L[Z].style[x] + ";";
            }), L[Z].content && (H += L[Z].content + ";"), H && (k += ".".concat(Z, "{").concat(H, "}"));
          }), i.option && i.option.style && (k += i.option.style), T || (T = document.createElement("style"), T.type = "text/css", document.head.appendChild(T)), T.innerHTML = k || "";
        });
      });
      var G = Qe(function() {
        m.bus.$emit("$loadData.$topForm");
      }, 100), q = Qe(function() {
        m.bus.$emit("$loadData.$form");
      }, 100), Q = function(L) {
        m.bus.$emit("change-$form." + L);
      };
      return tr(function() {
        o && (y.top.bus.$on("$loadData.$form", G), y.top.bus.$on("change", Q)), m.mounted();
      }), nr(function() {
        o && (y.top.bus.$off("$loadData.$form", G), y.top.bus.$off("change", Q)), T && document.head.removeChild(T), P(), h.destroyed = !0, m.unmount();
      }), rr(function() {
        m.updated();
      }), ue(c, function(k) {
        k ? M() : P();
      }, {
        immediate: !0
      }), ue(function() {
        return N(l.value);
      }, function(k) {
        m.$handle.isBreakWatch() || k.length === h.renderRule.length && k.every(function(L) {
          return h.renderRule.indexOf(L) > -1;
        }) || (m.$handle.updateAppendData(), m.$handle.reloadRule(l.value), a.setupState.renderRule());
      }), ue(function() {
        return i.option;
      }, function() {
        m.initOptions(), y.refresh();
      }, {
        deep: !0
      }), ue(function() {
        return [i.disabled, i.preview];
      }, function() {
        y.refresh();
      }), ue(f, function(k) {
        JSON.stringify(k || {}) !== h.updateValue && (y.config.forceCoverValue ? y.coverValue(k || {}) : y.setValue(k || {}));
      }, {
        deep: !0,
        flush: "post"
      }), ue(function() {
        return i.index;
      }, function() {
        y.coverValue({}), m.$handle.updateAppendData(), ve(function() {
          ve(function() {
            y.clearValidateState();
          });
        });
      }, {
        flush: "sync"
      }), V(V({
        fc: Se(m),
        parent: o && Se(o),
        top: Se(u),
        fapi: Se(y)
      }, Wt(h)), {}, {
        getGroupInject: function() {
          return ht(a, o);
        },
        refresh: function() {
          ++h.unique;
        },
        renderRule: function() {
          h.renderRule = N(l.value || []);
        },
        updateValue: function(L) {
          if (!h.destroyed) {
            var Z = JSON.stringify(L);
            h.updateValue !== Z && (h.updateValue = Z, a.emit("update:modelValue", L), ve(function() {
              q(), o || G();
            }));
          }
        }
      });
    },
    created: function() {
      var i = Rt();
      i.emit("update:api", i.setupState.fapi), i.setupState.fc.init();
    }
  });
}
var Dn = ["props"], An = ["class", "style", "directives"], En = ["on", "hook"], ze = function n(t) {
  var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i = [].concat(Dn, N(r.normal || [])), a = [].concat(An, N(r.array || [])), o = [].concat(En, N(r.functional || [])), u = r.props || [];
  return t.reduce(function(s, l) {
    for (var f in l)
      if (s[f])
        if (u.indexOf(f) > -1)
          s[f] = n([l[f]], s[f]);
        else if (i.indexOf(f) > -1)
          s[f] = V(V({}, s[f]), l[f]);
        else if (a.indexOf(f) > -1) {
          var c = s[f] instanceof Array ? s[f] : [s[f]], d = l[f] instanceof Array ? l[f] : [l[f]];
          s[f] = [].concat(N(c), N(d));
        } else if (o.indexOf(f) > -1)
          for (var h in l[f])
            if (s[f][h]) {
              var m = s[f][h] instanceof Array ? s[f][h] : [s[f][h]], y = l[f][h] instanceof Array ? l[f][h] : [l[f][h]];
              s[f][h] = [].concat(N(m), N(y));
            } else
              s[f][h] = l[f][h];
        else if (f === "hook")
          for (var S in l[f])
            s[f][S] ? s[f][S] = Kr(s[f][S], l[f][S]) : s[f][S] = l[f][S];
        else
          s[f] = l[f];
      else
        i.indexOf(f) > -1 || o.indexOf(f) > -1 || u.indexOf(f) > -1 ? s[f] = V({}, l[f]) : a.indexOf(f) > -1 ? s[f] = l[f] instanceof Array ? N(l[f]) : X(l[f]) === "object" ? V({}, l[f]) : l[f] : s[f] = l[f];
    return s;
  }, e);
}, Kr = function(t, e) {
  return function() {
    t && t.apply(this, arguments), e && e.apply(this, arguments);
  };
}, It = ["type", "slot", "ignore", "emitPrefix", "value", "name", "native", "hidden", "display", "inject", "options", "emit", "link", "prefix", "suffix", "update", "sync", "optionsTo", "key", "slotUpdate", "computed", "preview", "component", "cache", "modelEmit"], _t = ["validate", "children", "control"], $t = ["effect", "deep"];
function Rn() {
  return [].concat(It, N(Dn), N(An), N(En), _t, $t);
}
function jn(n, t, e) {
  return "[form-create ".concat(n, "]: ").concat(t) + (e ? `

rule: ` + JSON.stringify(e.getRule ? e.getRule() : e) : "");
}
function Yt(n, t) {
  console.error(jn("err", n, t));
}
function Xr(n) {
  Yt(n.toString()), console.error(n);
}
function Ae(n) {
  var t = n.replace(/(-[a-z])/g, function(e) {
    return e.replace("-", "").toLocaleUpperCase();
  });
  return Pn(t);
}
function Pn(n) {
  return n.replace(n[0], n[0].toLowerCase());
}
var Mt = "[[FORM-CREATE-PREFIX-", Nt = "-FORM-CREATE-SUFFIX]]";
function Tn(n, t) {
  return JSON.stringify(st(Array.isArray(n) ? [] : {}, n, !0), function(e, r) {
    if (!(r && r._isVue === !0)) {
      if (typeof r != "function")
        return r;
      if (r.__json)
        return r.__json;
      if (r.__origin && (r = r.__origin), !r.__emit)
        return Mt + r + Nt;
    }
  }, t);
}
function en(n) {
  return new Function("return " + n)();
}
function xe(n, t) {
  if (n && b.String(n) && n.length > 4) {
    var e = n.trim(), r = !1;
    try {
      if (e.indexOf(Nt) > 0 && e.indexOf(Mt) === 0)
        e = e.replace(Nt, "").replace(Mt, ""), r = !0;
      else if (e.indexOf("$FN:") === 0)
        e = e.substring(4), r = !0;
      else if (e.indexOf("$EXEC:") === 0)
        e = e.substring(6), r = !0;
      else if (e.indexOf("$GLOBAL:") === 0) {
        var i = e.substring(8);
        return e = function() {
          for (var u = arguments.length, s = new Array(u), l = 0; l < u; l++)
            s[l] = arguments[l];
          var f = s[0].api.getGlobalEvent(i);
          if (f)
            return f.call.apply(f, [this].concat(s));
        }, e.__json = n, e.__inject = !0, e;
      } else {
        if (e.indexOf("$FNX:") === 0)
          return e = en("function($inject){" + e.substring(5) + "}"), e.__json = n, e.__inject = !0, e;
        (!t && e.indexOf("function ") === 0 && e !== "function " || !t && e.indexOf("function(") === 0 && e !== "function(") && (r = !0);
      }
      if (!r)
        return n;
      var a = en(e);
      return a.__json = n, a;
    } catch (o) {
      Yt("\u89E3\u6790\u5931\u8D25:".concat(e, `

err: `).concat(o));
      return;
    }
  }
  return n;
}
function Qr(n, t) {
  return JSON.parse(n, function(e, r) {
    return b.Undef(r) || !r.indexOf ? r : xe(r, t);
  });
}
function In(n, t) {
  return {
    value: n,
    enumerable: !1,
    configurable: !1,
    writable: !!t
  };
}
function Jt(n, t) {
  return Mn([n], t || !1)[0];
}
function Mn(n, t) {
  return st([], N(n), t || !1);
}
function Ne(n, t) {
  return ze(Array.isArray(t) ? t : [t], n, {
    array: _t,
    normal: $t
  }), n;
}
function tn(n) {
  var t = b.Function(n.getRule) ? n.getRule() : n;
  return t.type || (t.type = "input"), t;
}
function Zr(n, t) {
  return n ? (Object.keys(t || {}).forEach(function(e) {
    t[e] && (n[e] = Ne(n[e] || {}, t[e]));
  }), n) : t;
}
function Nn(n, t) {
  Object.defineProperties(n, Object.keys(t).reduce(function(e, r) {
    return e[r] = {
      get: function() {
        return t[r]();
      }
    }, e;
  }, {}));
}
function We(n) {
  return n.__fc__ || (n.__origin__ ? n.__origin__.__fc__ : null);
}
function U(n, t) {
  try {
    t = n();
  } catch (e) {
    Xr(e);
  }
  return t;
}
function Vt() {
  var n = {}, t = function(r) {
    return r || "default";
  };
  return {
    setSlot: function(r, i) {
      r = t(r), !(!i || Array.isArray(i) && i.length) && (n[r] || (n[r] = []), n[r].push(i));
    },
    getSlot: function(r, i) {
      r = t(r);
      var a = [];
      return (n[r] || []).forEach(function(o) {
        if (Array.isArray(o))
          a.push.apply(a, N(o));
        else if (b.Function(o)) {
          var u = o.apply(void 0, N(i || []));
          Array.isArray(u) ? a.push.apply(a, N(u)) : a.push(u);
        } else
          b.Undef(o) || a.push(o);
      }), a;
    },
    getSlots: function() {
      var r = this, i = {};
      return Object.keys(n).forEach(function(a) {
        i[a] = function() {
          for (var o = arguments.length, u = new Array(o), s = 0; s < o; s++)
            u[s] = arguments[s];
          return r.getSlot(a, u);
        };
      }), i;
    },
    slotLen: function(r) {
      return r = t(r), n[r] ? n[r].length : 0;
    },
    mergeBag: function(r) {
      var i = this;
      if (!r)
        return this;
      var a = b.Function(r.getSlots) ? r.getSlots() : r;
      return Array.isArray(r) || Lt(r) ? this.setSlot(void 0, function() {
        return r;
      }) : Object.keys(a).forEach(function(o) {
        i.setSlot(o, a[o]);
      }), this;
    }
  };
}
function nn(n) {
  var t = V({}, n.props || {});
  return Object.keys(n.on || {}).forEach(function(e) {
    e.indexOf("-") > 0 && (e = Ae(e));
    var r = "on".concat(Wr(e));
    Array.isArray(t[r]) ? t[r] = [].concat(N(t[r]), [n.on[e]]) : t[r] ? t[r] = [t[r], n.on[e]] : t[r] = n.on[e];
  }), t.key = n.key, t.ref = n.ref, t.class = n.class, t.id = n.id, t.style = n.style, t.slot && delete t.slot, t;
}
function ft(n, t) {
  return Object.setPrototypeOf(n, t), n;
}
var rn = function(t, e) {
  return typeof t == "string" ? String(e) : typeof t == "number" ? Number(e) : e;
}, Ke = {
  "==": function(t, e) {
    return JSON.stringify(t) === JSON.stringify(rn(t, e));
  },
  "!=": function(t, e) {
    return !Ke["=="](t, e);
  },
  ">": function(t, e) {
    return t > e;
  },
  ">=": function(t, e) {
    return t >= e;
  },
  "<": function(t, e) {
    return t < e;
  },
  "<=": function(t, e) {
    return t <= e;
  },
  on: function(t, e) {
    return t && t.indexOf && t.indexOf(rn(t[0], e)) > -1;
  },
  notOn: function(t, e) {
    return !Ke.on(t, e);
  },
  in: function(t, e) {
    return e && e.indexOf && e.indexOf(t) > -1;
  },
  notIn: function(t, e) {
    return !Ke.in(t, e);
  },
  between: function(t, e) {
    return t > e[0] && t < e[1];
  },
  notBetween: function(t, e) {
    return t < e[0] || t > e[1];
  },
  empty: function(t) {
    return b.empty(t);
  },
  notEmpty: function(t) {
    return !b.empty(t);
  },
  pattern: function(t, e) {
    return new RegExp(e, "g").test(t);
  }
};
function De(n, t) {
  return (Array.isArray(t) ? t : (t || "").split(".")).forEach(function(e) {
    n != null && (n = n[e]);
  }), n;
}
function ei(n) {
  for (var t = /{{\s*(.*?)\s*}}/g, e, r = {}; (e = t.exec(n)) !== null; )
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
function Ct(n, t) {
  return function(e, r, i) {
    var a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, o = new Gt(n, e, r, i, a);
    return t && (b.Function(t) ? t(o) : o.props(t)), o;
  };
}
function Gt(n, t, e, r, i) {
  this._data = E(kn(), {
    type: n,
    title: t,
    field: e,
    value: r,
    props: i || {}
  }), this.event = this.on;
}
E(Gt.prototype, {
  getRule: function() {
    return this._data;
  },
  setProp: function(t, e) {
    return Ce(this._data, t, e), this;
  },
  modelField: function(t) {
    return this._data.modelField = t, this;
  },
  _clone: function() {
    var t = new this.constructor();
    return t._data = Jt(this._data), t;
  }
});
function xn(n) {
  n.forEach(function(t) {
    Gt.prototype[t] = function(e) {
      return Ne(this._data, ce({}, t, arguments.length < 2 ? e : ce({}, e, arguments[1]))), this;
    };
  });
}
xn(Rn());
var ti = Ct("");
function ni(n, t, e) {
  var r = ti("", t);
  return r._data.type = n, r._data.title = e, r;
}
function ri() {
  return {
    create: ni,
    factory: Ct
  };
}
function ii(n, t, e) {
  var r = "fail to ".concat(n, " ").concat(e.status, "'"), i = new Error(r);
  return i.status = e.status, i.url = n, i;
}
function an(n) {
  var t = n.responseText || n.response;
  if (!t)
    return t;
  try {
    return JSON.parse(t);
  } catch {
    return t;
  }
}
function Bn(n) {
  if (!(typeof XMLHttpRequest > "u")) {
    var t = new XMLHttpRequest(), e = n.action || "";
    if (n.query) {
      var r = new URLSearchParams(n.query).toString();
      e.includes("?") ? e += "&".concat(r) : e += "?".concat(r);
    }
    t.onerror = function(u) {
      n.onError(u);
    }, t.onload = function() {
      if (t.status < 200 || t.status >= 300)
        return n.onError(ii(e, n, t), an(t));
      n.onSuccess(an(t));
    }, t.open(n.method || "get", e, !0);
    var i;
    n.data && ((n.dataType || "").toLowerCase() !== "json" ? (i = new FormData(), Object.keys(n.data).map(function(o) {
      i.append(o, n.data[o]);
    })) : (i = JSON.stringify(n.data), t.setRequestHeader("content-type", "application/json"))), n.withCredentials && "withCredentials" in t && (t.withCredentials = !0);
    var a = n.headers || {};
    Object.keys(a).forEach(function(o) {
      a[o] != null && t.setRequestHeader(o, a[o]);
    }), t.send(i);
  }
}
function on(n, t, e) {
  return new Promise(function(r, i) {
    (t || Bn)(V(V({}, n), {}, {
      onSuccess: function(o) {
        var u = function(f) {
          return f;
        }, s = xe(n.parse);
        b.Function(s) ? u = s : s && b.String(s) && (u = function(f) {
          return De(f, s);
        }), r(u(o, void 0, e));
      },
      onError: function(o) {
        i(o);
      }
    }));
  });
}
function it(n) {
  return Fe(n);
}
function ai(n) {
  function t(a) {
    return b.Undef(a) ? a = n.fields() : Array.isArray(a) || (a = [a]), a;
  }
  function e(a, o, u) {
    t(a).forEach(function(s) {
      n.getCtxs(s).forEach(function(l) {
        Ce(l.rule, o, u), n.$render.clearCache(l);
      });
    });
  }
  function r() {
    var a = n.subForm;
    return Object.keys(a).reduce(function(o, u) {
      var s = a[u];
      return s && (Array.isArray(s) ? o.push.apply(o, N(s)) : o.push(s)), o;
    }, []);
  }
  var i = {
    get config() {
      return n.options;
    },
    set config(a) {
      n.fc.options.value = a;
    },
    get options() {
      return n.options;
    },
    set options(a) {
      n.fc.options.value = a;
    },
    get form() {
      return n.form;
    },
    get rule() {
      return n.rules;
    },
    get parent() {
      return n.vm.setupState.parent && n.vm.setupState.parent.setupState.fapi;
    },
    get top() {
      return i.parent ? i.parent.top : i;
    },
    get children() {
      return r();
    },
    get siblings() {
      var a = n.vm.setupState.getGroupInject();
      if (a) {
        var o = a.getSubForm();
        if (Array.isArray(o))
          return N(o);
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
        return Object.keys(n.form).forEach(function(s) {
          n.ignoreFields.indexOf(s) === -1 && (u[s] = it(n.form[s]));
        }), u;
      } else
        return t(o).reduce(function(s, l) {
          return s[l] = i.getValue(l), s;
        }, {});
    },
    getValue: function(o) {
      var u = n.getFieldCtx(o);
      return u ? it(u.rule.value) : n.options.appendValue !== !1 && z(n.appendData, o) ? it(n.appendData[o]) : void 0;
    },
    coverValue: function(o) {
      var u = V({}, o || {});
      n.deferSyncValue(function() {
        n.appendData = {}, i.fields().forEach(function(s) {
          var l = n.fieldCtx[s];
          if (l) {
            var f = z(o, s);
            l.forEach(function(c) {
              c.rule.value = f ? o[s] : void 0;
            }), delete u[s];
          }
        }), E(n.appendData, u);
      }, !0);
    },
    setValue: function(o) {
      var u = o;
      arguments.length >= 2 && (u = ce({}, o, arguments[1])), n.deferSyncValue(function() {
        Object.keys(u).forEach(function(s) {
          var l = n.fieldCtx[s];
          if (!l)
            return n.appendData[s] = u[s];
          l.forEach(function(f) {
            f.rule.value = u[s];
          });
        });
      }, !0);
    },
    removeField: function(o) {
      var u = n.getCtx(o);
      return n.deferSyncValue(function() {
        n.getCtxs(o).forEach(function(s) {
          s.rm();
        });
      }, !0), u ? u.origin : void 0;
    },
    removeRule: function(o) {
      var u = o && We(o);
      if (!!u)
        return u.rm(), u.origin;
    },
    fields: function() {
      return n.fields();
    },
    append: function(o, u, s) {
      var l = n.sort.length - 1, f, c = n.getCtx(u);
      if (c)
        if (s) {
          if (f = c.getPending("children", c.rule.children), !Array.isArray(f))
            return;
          l = c.rule.children.length - 1;
        } else
          l = c.root.indexOf(c.origin), f = c.root;
      else
        f = n.rules;
      f.splice(l + 1, 0, o);
    },
    prepend: function(o, u, s) {
      var l = 0, f, c = n.getCtx(u);
      if (c)
        if (s) {
          if (f = c.getPending("children", c.rule.children), !Array.isArray(f))
            return;
        } else
          l = c.root.indexOf(c.origin), f = c.root;
      else
        f = n.rules;
      f.splice(l, 0, o);
    },
    hidden: function(o, u) {
      e(u, "hidden", !!o), n.refresh();
    },
    hiddenStatus: function(o) {
      var u = n.getCtx(o);
      if (!!u)
        return !!u.rule.hidden;
    },
    display: function(o, u) {
      e(u, "display", !!o), n.refresh();
    },
    displayStatus: function(o) {
      var u = n.getCtx(o);
      if (!!u)
        return !!u.rule.display;
    },
    disabled: function(o, u) {
      t(u).forEach(function(s) {
        n.getCtxs(s).forEach(function(l) {
          Ce(l.rule.props, "disabled", !!o);
        });
      }), n.refresh();
    },
    all: function(o) {
      return Object.keys(n.ctxs).map(function(u) {
        var s = n.ctxs[u];
        return o ? s.origin : s.rule;
      });
    },
    model: function(o) {
      return n.fields().reduce(function(u, s) {
        var l = n.fieldCtx[s][0];
        return u[s] = o ? l.origin : l.rule, u;
      }, {});
    },
    component: function(o) {
      return Object.keys(n.nameCtx).reduce(function(u, s) {
        var l = n.nameCtx[s].map(function(f) {
          return o ? f.origin : f.rule;
        });
        return u[s] = l.length === 1 ? l[0] : l, u;
      }, {});
    },
    bind: function() {
      return i.form;
    },
    reload: function(o) {
      n.reloadRule(o);
    },
    updateOptions: function(o) {
      n.fc.updateOptions(o), i.refresh();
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
      var u = b.Object(o) ? We(o) : n.getCtxs(o);
      !u || (u = Array.isArray(u) ? u : [u], u.forEach(function(s) {
        if (!s.deleted) {
          var l = n.subForm[s.id];
          l && (Array.isArray(l) ? l.forEach(function(f) {
            f.refresh();
          }) : l && l.refresh()), n.$render.clearCache(s);
        }
      }), n.refresh());
    },
    refresh: function() {
      r().forEach(function(o) {
        o.refresh();
      }), n.$render.clearCacheAll(), n.refresh();
    },
    refreshOptions: function() {
      n.$manager.updateOptions(n.options), i.refresh();
    },
    hideForm: function(o) {
      n.vm.setupState.isShow = !o;
    },
    changeStatus: function() {
      return n.changeStatus;
    },
    clearChangeStatus: function() {
      n.changeStatus = !1;
    },
    updateRule: function(o, u) {
      n.getCtxs(o).forEach(function(s) {
        E(s.rule, u);
      });
    },
    updateRules: function(o) {
      Object.keys(o).forEach(function(u) {
        i.updateRule(u, o[u]);
      });
    },
    mergeRule: function(o, u) {
      n.getCtxs(o).forEach(function(s) {
        Ne(s.rule, u);
      });
    },
    mergeRules: function(o) {
      Object.keys(o).forEach(function(u) {
        i.mergeRule(u, o[u]);
      });
    },
    getRule: function(o, u) {
      var s = n.getCtx(o);
      if (s)
        return u ? s.origin : s.rule;
    },
    getRenderRule: function(o) {
      var u = n.getCtx(o);
      if (u)
        return u.prop;
    },
    getRefRule: function(o) {
      var u = n.getCtxs(o);
      if (u) {
        var s = u.map(function(l) {
          return l.rule;
        });
        return s.length === 1 ? s[0] : s;
      }
    },
    setEffect: function(o, u, s) {
      var l = n.getCtx(o);
      l && u && (u[0] === "$" && (u = u.substr(1)), z(l.rule, "$" + u) && Ce(l.rule, "$" + u, s), z(l.rule, "effect") || (l.rule.effect = {}), Ce(l.rule.effect, u, s));
    },
    clearEffectData: function(o, u) {
      var s = n.getCtx(o);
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
      t(o).forEach(function(u) {
        n.getCtxs(u).forEach(function(s) {
          n.$render.clearCache(s), s.rule.value = it(s.defaultValue);
        });
      }), ve(function() {
        i.clearValidateState();
      }), o == null && (b.Function(n.options.onReset) && U(function() {
        return n.options.onReset(i);
      }), n.vm.emit("reset", i));
    },
    method: function(o, u) {
      var s = i.el(o);
      if (!s || !s[u])
        throw new Error(jn("err", "".concat(u, " \u65B9\u6CD5\u4E0D\u5B58\u5728")));
      return function() {
        return s[u].apply(s, arguments);
      };
    },
    exec: function(o, u) {
      for (var s = arguments.length, l = new Array(s > 2 ? s - 2 : 0), f = 2; f < s; f++)
        l[f - 2] = arguments[f];
      return U(function() {
        return i.method(o, u).apply(void 0, l);
      });
    },
    toJson: function(o) {
      return Tn(i.rule, o);
    },
    trigger: function(o, u) {
      for (var s = i.el(o), l = arguments.length, f = new Array(l > 2 ? l - 2 : 0), c = 2; c < l; c++)
        f[c - 2] = arguments[c];
      s && s.$emit.apply(s, [u].concat(f));
    },
    el: function(o) {
      var u = n.getCtx(o);
      if (u)
        return u.el || n.vm.refs[u.ref];
    },
    closeModal: function(o) {
      n.bus.$emit("fc:closeModal:" + o);
    },
    getSubForm: function(o) {
      var u = n.getCtx(o);
      return u ? n.subForm[u.id] : void 0;
    },
    getChildrenRuleList: function(o) {
      var u = X(o) === "object", s = u ? We(o) : n.getCtx(o), l = s ? s.rule : u ? o : i.getRule(o);
      if (!l)
        return [];
      var f = [], c = function(h) {
        h && h.forEach(function(m) {
          X(m) === "object" && (m.field && f.push(m), f.push.apply(f, N(i.getChildrenRuleList(m))));
        });
      };
      return c(s ? s.loadChildrenPending() : l.children), f;
    },
    getParentRule: function(o) {
      var u = X(o) === "object", s = u ? We(o) : n.getCtx(o);
      return s.parent.rule;
    },
    getParentSubRule: function(o) {
      var u = X(o) === "object", s = u ? We(o) : n.getCtx(o);
      if (s) {
        var l = s.getParentGroup();
        if (l)
          return l.rule;
      }
    },
    getChildrenFormData: function(o) {
      var u = i.getChildrenRuleList(o);
      return u.reduce(function(s, l) {
        return s[l.field] = it(l.value), s;
      }, {});
    },
    setChildrenFormData: function(o, u, s) {
      var l = i.getChildrenRuleList(o);
      n.deferSyncValue(function() {
        l.forEach(function(f) {
          z(u, f.field) ? f.value = u[f.field] : s && (f.value = void 0);
        });
      });
    },
    getGlobalEvent: function(o) {
      var u = i.options.globalEvent[o];
      if (u)
        return X(u) === "object" && (u = u.handle), xe(u);
    },
    getGlobalData: function(o) {
      return new Promise(function(u, s) {
        var l = i.options.globalData[o];
        l || u(n.fc.loadData[o]), l.type === "fetch" ? i.fetch(l).then(function(f) {
          u(f);
        }).catch(s) : u(l.data);
      });
    },
    nextTick: function(o) {
      n.bus.$once("next-tick", o), n.refresh();
    },
    nextRefresh: function(o) {
      n.nextRefresh(), o && U(o);
    },
    deferSyncValue: function(o, u) {
      n.deferSyncValue(o, u);
    },
    emit: function(o) {
      for (var u, s = arguments.length, l = new Array(s > 1 ? s - 1 : 0), f = 1; f < s; f++)
        l[f - 1] = arguments[f];
      (u = n.vm).emit.apply(u, [o].concat(l));
    },
    bus: n.bus,
    fetch: function(o) {
      return new Promise(function(u, s) {
        o = Fe(o), o = n.loadFetchVar(o), n.beforeFetch(o).then(function() {
          return on(o, n.fc.create.fetch, i).then(function(l) {
            U(function() {
              return o.onSuccess && o.onSuccess(l);
            }), u(l);
          }).catch(function(l) {
            U(function() {
              return o.onError && o.onError(l);
            }), s(l);
          });
        });
      });
    },
    watchFetch: function(o, u, s) {
      return n.fc.watchLoadData(function(l, f) {
        var c = Fe(o);
        c = n.loadFetchVar(c, l), n.beforeFetch(c).then(function() {
          return on(c, n.fc.create.fetch, i).then(function(d) {
            U(function() {
              return c.onSuccess && c.onSuccess(d);
            }), u && u(d, f);
          }).catch(function(d) {
            U(function() {
              return c.onError && c.onError(d);
            }), s && s(d);
          });
        });
      });
    },
    getData: function(o, u) {
      return n.fc.getLoadData(o, u);
    },
    setData: function(o, u, s) {
      return n.fc.setData(o, u, s);
    },
    refreshData: function(o) {
      return n.fc.refreshData(o);
    },
    t: function(o, u) {
      return n.fc.t(o, u);
    },
    getLocale: function() {
      return n.fc.getLocale();
    },
    helper: {
      tidyFields: t,
      props: e
    }
  };
  return ["on", "once", "off"].forEach(function(a) {
    i[a] = function() {
      var o;
      (o = n.bus)["$".concat(a)].apply(o, arguments);
    };
  }), i.changeValue = i.changeField = i.setValue, i;
}
function oi(n) {
  E(n.prototype, {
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
function ui(n) {
  return n == null ? "" : X(n) === "object" ? JSON.stringify(n, null, 2) : String(n);
}
var si = 0;
function St() {
  var n = 370 + ++si;
  return "F" + Math.random().toString(36).substr(3, 3) + Number("".concat(Date.now())).toString(36) + n.toString(36) + "c";
}
function Ye(n, t, e) {
  var r = n, i;
  return (t || "").split(".").forEach(function(a) {
    i && ((!r[i] || X(r[i]) != "object") && (r[i] = {}), r = r[i]), i = a;
  }), r[i] = e, r;
}
function li(n) {
  E(n.prototype, {
    initRender: function() {
      this.cacheConfig = {};
    },
    getTypeSlot: function(e) {
      var r = function i(a) {
        if (a) {
          var o = void 0;
          return e.rule.field && (o = a.slots["field-" + ot(e.rule.field)] || a.slots["field-" + e.rule.field]), o || (o = a.slots["type-" + ot(e.type)] || a.slots["type-" + e.type]), o || i(a.setupState.parent);
        }
      };
      return r(this.vm);
    },
    render: function() {
      var e = this;
      if (!!this.vm.setupState.isShow) {
        this.$manager.beforeRender();
        var r = Vt();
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
      !i || (this.cacheConfig[e.trueType] || (this.cacheConfig[e.trueType] = Oe(function() {
        var a = r.$handle.options.global;
        return Ne({}, [a["*"], a[e.originType] || a[e.type] || a[e.type] || {}]);
      })), e.prop = Ne({}, [this.cacheConfig[e.trueType].value, e.prop]));
    },
    setOptions: function(e) {
      var r = e.loadPending({
        key: "options",
        origin: e.prop.options,
        def: []
      });
      e.prop.options = r, e.prop.optionsTo && r && Ye(e.prop, e.prop.optionsTo, r);
    },
    deepSet: function(e) {
      var r = e.rule.deep;
      r && Object.keys(r).sort(function(i, a) {
        return i.length < a.length ? -1 : 1;
      }).forEach(function(i) {
        Ye(e.prop, i, r[i]);
      });
    },
    parseSide: function(e, r) {
      return b.Object(e) ? Ne({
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
          var s = u.cache !== !1, l = u.preview;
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
              preview: l,
              api: i.$handle.api,
              model: u.model || {},
              slotValue: d
            };
            d.length && a.slotUpdate && U(function() {
              return a.slotUpdate(m);
            });
            var y = {}, S = e.loadChildrenPending();
            e.parser.renderChildren ? y = e.parser.renderChildren(S, e) : e.parser.loadChildren !== !1 && (y = i.renderChildren(S, e));
            var M = i.getTypeSlot(e), P;
            return M ? (m.children = y, P = M(m)) : P = l ? e.parser.preview(Tt(y), e) : e.parser.render(Tt(y), e), P = i.renderSides(P, e), !(!e.input && b.Undef(u.native)) && u.native !== !0 && (i.fc.targetFormDriver("updateWrap", e), P = i.$manager.makeWrap(e, P)), e.none && (Array.isArray(P) ? P = P.map(function(T) {
              return !T || !T.__v_isVNode ? T : i.none(T);
            }) : P = i.none(P)), s && i.setCache(e, function() {
              return i.stable(P);
            }, r), P;
          }, this.setCache(e, o, r);
        }
        return function() {
          var f = i.getCache(e);
          if (f)
            return f.apply(void 0, arguments);
          if (i.cache[e.id])
            return;
          var c = i.renderCtx(e, e.parent);
          if (c)
            return c();
        };
      } catch (f) {
        console.error(f);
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
        a && a.__v_isVNode && a.children && X(a.children) === "object" && (a.children.$stable = !0, r.stable(a.children));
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
      return E(a, {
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
        var s = this.getModelField(e), l = {
          callback: function(c) {
            r.onInput(e, c);
          },
          modelField: s,
          value: this.$handle.getFormData(e)
        };
        u.push({
          on: V(ce({}, "update:".concat(s), l.callback), e.prop.modelEmit ? ce({}, e.prop.modelEmit, function() {
            return r.onEmitInput(e);
          }) : {}),
          props: ce({}, s, l.value)
        }), e.prop.model = l;
      }
      return ze(u, e.prop), e.prop;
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
      if (!b.trueArray(e))
        return {};
      var a = Vt();
      return e.map(function(o) {
        if (!!o) {
          if (b.String(o))
            return a.setSlot(null, o);
          if (o.__fc__)
            return i.renderSlot(a, o.__fc__, r);
          o.type && ve(function() {
            i.$handle.loadChildren(e, r), i.$handle.refresh();
          });
        }
      }), a.getSlots();
    },
    defaultRender: function(e, r) {
      var i = e.prop;
      return i.component ? typeof i.component == "string" ? this.vNode.make(i.component, i, r) : this.vNode.makeComponent(i.component, i, r) : this.vNode[e.type] ? this.vNode[e.type](i, r) : this.vNode[e.originType] ? this.vNode[e.originType](i, r) : this.vNode.make(Pn(i.type), i, r);
    },
    renderRule: function(e, r, i) {
      var a = this;
      if (!!e) {
        if (b.String(e))
          return e;
        var o;
        if (i)
          o = e.type;
        else if (o = e.is, e.type) {
          o = Ae(e.type);
          var u = this.vNode.aliasMap[o];
          u && (o = Ae(u));
        }
        if (!!o) {
          var s = Vt();
          b.trueArray(e.children) && e.children.forEach(function(f) {
            f && s.setSlot(f == null ? void 0 : f.slot, function() {
              return a.renderRule(f);
            });
          });
          var l = V({}, e);
          return delete l.type, delete l.is, this.vNode.make(o, l, s.mergeBag(r).getSlots());
        }
      }
    }
  });
}
var fi = 1;
function qt(n) {
  E(this, {
    $handle: n,
    fc: n.fc,
    vm: n.vm,
    $manager: n.$manager,
    vNode: new n.fc.CreateNode(n.vm),
    id: fi++
  }), Nn(this, {
    options: function() {
      return n.options;
    },
    sort: function() {
      return n.sort;
    }
  }), this.initCache(), this.initRender();
}
oi(qt);
li(qt);
function ci(n) {
  E(n.prototype, {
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
      if (b.Function(r) && (i !== !1 && !b.Undef(i) || r.__inject))
        return this.inject(e, r, i);
      if (!a && Array.isArray(r) && r[0] && (b.String(r[0]) || b.Function(r[0])))
        return this.parseEventLst(e, r, i, !0);
      if (b.String(r)) {
        var o = xe(r);
        if (o && r !== o)
          return o.__inject ? this.parseEvent(e, o, i, !0) : o;
      }
    },
    parseEmit: function(e) {
      var r = this, i = {}, a = e.rule, o = a.emitPrefix, u = a.field, s = a.name, l = a.inject, f = a.emit || [];
      return b.trueArray(f) && f.forEach(function(c) {
        if (!!c) {
          var d, h = o || u || s;
          if (b.Object(c) && (d = c.inject, c = c.name, h = c.prefix || h), h) {
            var m = ot("".concat(h, "-").concat(c)), y = function() {
              var P, T, G;
              r.vm.emitsOptions && (r.vm.emitsOptions[m] = null);
              for (var q = arguments.length, Q = new Array(q), k = 0; k < q; k++)
                Q[k] = arguments[k];
              (P = r.vm).emit.apply(P, [m].concat(Q)), (T = r.vm).emit.apply(T, ["emit-event", m].concat(Q)), (G = r.bus).$emit.apply(G, [m].concat(Q));
            };
            if (y.__emit = !0, !d && l === !1)
              i[c] = y;
            else {
              var S = d || l || r.options.injectEvent;
              i[c] = b.Undef(S) ? y : r.inject(a, y, S);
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
        for (var s = a.getInjectData(e, i), l = arguments.length, f = new Array(l), c = 0; c < l; c++)
          f[c] = arguments[c];
        return s.args = [].concat(f), f.unshift(s), r.apply(this, f);
      };
      return o.__origin = r, o.__json = r.__json, o;
    },
    loadStrVar: function(e, r) {
      var i = this;
      if (e && typeof e == "string" && e.indexOf("{{") > -1 && e.indexOf("}}") > -1) {
        var a = e, o = ei(e), u;
        if (o.forEach(function(s) {
          var l = s.split("||"), f = l[0].trim();
          if (f) {
            var c = (l[1] || "").trim(), d = r ? r(f, c) : i.fc.getLoadData(f, c);
            u = d, e = e.replaceAll("{{".concat(s, "}}"), d == null ? "" : d);
          }
        }), o.length === 1 && a === "{{".concat(o[0], "}}"))
          return u;
      }
      return e;
    },
    loadFetchVar: function(e, r) {
      var i = this, a = function(l) {
        return i.loadStrVar(l, r);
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
var un = ["hook:updated", "hook:mounted"];
function di(n) {
  E(n.prototype, {
    usePage: function() {
      var e = this, r = this.options.page;
      if (!!r) {
        var i = 25, a = pi(this.rules);
        b.Object(r) && (r.first && (i = parseInt(r.first, 10) || i), r.limit && (a = parseInt(r.limit, 10) || a)), E(this, {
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
        e.pageEnd ? (e.bus.$off(un, i), e.bus.$emit("page-end")) : (e.first += e.limit, e.pageEnd = e.rules.length <= e.first, e.loadRule(), e.refresh());
      };
      this.bus.$on(un, r);
    }
  });
}
function pi(n) {
  return n.length < 31 ? 31 : Math.ceil(n.length / 3);
}
function hi(n) {
  E(n.prototype, {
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
function mi(n) {
  Object.defineProperties(n.origin, {
    __fc__: In(Se(n), !0)
  });
}
function Ln(n, t, e) {
  var r = St(), i = !!t.field;
  E(this, {
    id: r,
    ref: r,
    wrapRef: r + "fi",
    rule: t,
    origin: t.__origin__ || t,
    name: t.name,
    pending: {},
    none: !1,
    watch: [],
    linkOn: [],
    root: [],
    ctrlRule: [],
    children: [],
    parent: null,
    group: t.subRule ? this : null,
    cacheConfig: null,
    prop: V({}, t),
    computed: {},
    payload: {},
    refRule: {},
    input: i,
    el: void 0,
    exportEl: void 0,
    defaultValue: i ? Fe(e) : void 0,
    field: t.field || void 0
  }), this.updateKey(), mi(this), this.update(n, !0);
}
E(Ln.prototype, {
  getParentGroup: function() {
    for (var t = this.parent; t; ) {
      if (t.group)
        return t;
      t = t.parent;
    }
  },
  loadChildrenPending: function() {
    var t = this, e = this.rule.children || [];
    return Array.isArray(e) ? e : this.loadPending({
      key: "children",
      origin: e,
      def: [],
      onLoad: function(i) {
        t.$handle && t.$handle.loadChildren(i, t);
      },
      onUpdate: function(i, a) {
        t.$handle && (i === a ? t.$handle.loadChildren(i, t) : t.$handle.updateChildren(t, i, a));
      },
      onReload: function(i) {
        t.$handle ? t.$handle.updateChildren(t, [], i) : delete t.pending.children;
      }
    });
  },
  loadPending: function(t) {
    var e = this, r = t.key, i = t.origin, a = t.def, o = t.onLoad, u = t.onReload, s = t.onUpdate;
    if (this.pending[r] && this.pending[r].origin === i)
      return this.getPending(r, a);
    delete this.pending[r];
    var l = i;
    if (b.Function(i)) {
      var f = U(function() {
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
      f && b.Function(f.then) ? (f.then(function(c) {
        var d = c || a;
        e.setPending(r, i, d), o && o(d), e.$api && e.$api.sync(e.rule);
      }).catch(function(c) {
        console.error(c);
      }), l = a, this.setPending(r, i, l)) : (l = f || a, this.setPending(r, i, l), o && o(l));
    }
    return l;
  },
  getPending: function(t, e) {
    return this.pending[t] && this.pending[t].value || e;
  },
  setPending: function(t, e, r) {
    this.pending[t] = {
      origin: e,
      value: fe(r)
    };
  },
  effectData: function(t) {
    return this.payload[t] || (this.payload[t] = {}), this.payload[t];
  },
  clearEffectData: function(t) {
    t === void 0 ? this.payload = {} : delete this.payload[t];
  },
  updateKey: function(t) {
    this.key = St(), t && this.parent && this.parent.updateKey(t);
  },
  updateType: function() {
    this.originType = this.rule.type, this.type = Ae(this.rule.type), this.trueType = this.$handle.getType(this.originType);
  },
  setParser: function(t) {
    this.parser = t, t.init(this);
  },
  initProp: function() {
    var t = this, e = V({}, this.rule);
    delete e.children, delete e.validate, this.prop = Ne({}, [e].concat(N(Object.keys(this.payload).map(function(r) {
      return t.payload[r];
    })), [this.computed])), this.prop.validate = [].concat(N(this.refRule.__$validate.value || []), N(this.prop.validate || []));
  },
  initNone: function() {
    this.none = !(b.Undef(this.prop.display) || !!this.prop.display);
  },
  injectValidate: function() {
    return this.prop.validate;
  },
  check: function(t) {
    return this.vm === t.vm;
  },
  unwatch: function() {
    this.watch.forEach(function(t) {
      return t();
    }), this.watch = [], this.refRule = {};
  },
  unlink: function() {
    this.linkOn.forEach(function(t) {
      return t();
    }), this.linkOn = [];
  },
  link: function() {
    this.unlink(), this.$handle.appendLink(this);
  },
  watchTo: function() {
    this.$handle.watchCtx(this);
  },
  delete: function() {
    this.unwatch(), this.unlink(), this.rmCtrl(), this.parent && this.parent.children.splice(this.parent.children.indexOf(this) >>> 0, 1), E(this, {
      deleted: !0,
      computed: {},
      parent: null,
      children: [],
      cacheConfig: null,
      none: !1
    });
  },
  rmCtrl: function() {
    this.ctrlRule.forEach(function(t) {
      return t.__fc__ && t.__fc__.rm();
    }), this.ctrlRule = [];
  },
  rm: function() {
    var t = this, e = function() {
      var i = t.root.indexOf(t.origin);
      i > -1 && (t.root.splice(i, 1), t.$handle && t.$handle.refresh());
    };
    if (this.deleted) {
      e();
      return;
    }
    this.$handle.noWatch(function() {
      t.$handle.deferSyncValue(function() {
        t.rmCtrl(), e(), t.$handle.rmCtx(t), E(t, {
          root: []
        });
      }, t.input);
    });
  },
  update: function(t, e) {
    E(this, {
      deleted: !1,
      $handle: t,
      $render: t.$render,
      $api: t.api,
      vm: t.vm,
      vNode: t.$render.vNode,
      updated: !1,
      cacheValue: this.rule.value
    }), !e && this.unwatch(), this.watchTo(), this.link(), this.updateType();
  }
});
function vi(n) {
  E(n.prototype, {
    nextRefresh: function(e) {
      var r = this, i = this.loadedId;
      ve(function() {
        i === r.loadedId && (e ? e() : r.refresh());
      });
    },
    parseRule: function(e) {
      var r = this, i = tn(e);
      return Object.defineProperties(i, {
        __origin__: In(e, !0)
      }), gi(i), this.appendValue(i), [i, i.prefix, i.suffix].forEach(function(a) {
        !a || r.loadFn(a, i);
      }), this.loadCtrl(i), i.update && (i.update = xe(i.update)), i;
    },
    loadFn: function(e, r) {
      var i = this;
      ["on", "props", "deep"].forEach(function(a) {
        e[a] && i.parseInjectEvent(r, e[a]);
      });
    },
    loadCtrl: function(e) {
      e.control && e.control.forEach(function(r) {
        r.handle && (r.handle = xe(r.handle));
      });
    },
    syncProp: function(e) {
      var r = this, i = e.rule;
      b.trueArray(i.sync) && ze([{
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
      var i = this, a = function s(l) {
        var f = e[l - 1];
        if (!f || !f.__fc__)
          return l > 0 ? s(l - 1) : -1;
        var c = i.sort.indexOf(f.__fc__.id);
        return c > -1 ? c : s(l - 1);
      }, o = function(l, f) {
        b.trueArray(l) && i._loadRule(l, f);
      }, u = e.map(function(s, l) {
        if (!(r && !b.Object(s)) && !(!i.pageEnd && !r && l >= i.first)) {
          if (s.__fc__ && s.__fc__.root === e && i.ctxs[s.__fc__.id])
            return o(s.__fc__.loadChildrenPending(), s.__fc__), s.__fc__;
          var f = tn(s), c = function() {
            return !!(f.field && i.fieldCtx[f.field] && i.fieldCtx[f.field][0] !== s.__fc__);
          };
          i.fc.targetFormDriver("loadRule", {
            rule: f,
            api: i.api
          }, i.fc), i.ruleEffect(f, "init", {
            repeat: c()
          }), c() && i.vm.emit("repeat-field", s, i.api);
          var d, h = !1, m = !!s.__fc__, y = f.value;
          if (m) {
            if (d = s.__fc__, y = d.defaultValue, d.deleted) {
              if (sn(d))
                return;
              d.update(i);
            } else if (!d.check(i)) {
              if (sn(d))
                return;
              e[l] = s = s._clone ? s._clone() : Jt(s), d = null, h = !0;
            }
          }
          if (d)
            d.originType !== d.rule.type && d.updateType(), i.bindParser(d), i.appendValue(d.rule), d.parent && d.parent !== r && i.rmSubRuleData(d);
          else {
            var S = i.parseRule(s);
            d = new Ln(i, S, y), i.bindParser(d);
          }
          i.parseEmit(d), i.syncProp(d), d.parent = r || null, d.root = e, i.setCtx(d), !h && !m && (i.effect(d, "load"), i.targetHook(d, "load")), i.effect(d, "created");
          var M = d.loadChildrenPending();
          if (d.parser.loadChildren === !1 || o(M, d), !r) {
            var P = a(l);
            P > -1 || !l ? i.sort.splice(P + 1, 0, d.id) : i.sort.push(d.id);
          }
          var T = d.rule;
          return d.updated || (d.updated = !0, b.Function(T.update) && i.bus.$once("load-end", function() {
            i.refreshUpdate(d, T.value, "init");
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
      var r = this, i = yi(e), a = [], o = this.api;
      if (!i.length)
        return !1;
      for (var u = function(h) {
        var m = i[h], y = m.handle || function(M) {
          return (Ke[m.condition || "=="] || Ke["=="])(M, m.value);
        };
        if (!b.trueArray(m.rule))
          return "continue";
        var S = V(V({}, m), {}, {
          valid: U(function() {
            return y(e.rule.value, o);
          }),
          ctrl: bi(e, m.rule),
          isHidden: b.String(m.rule[0])
        });
        if (S.valid && S.ctrl || !S.valid && !S.ctrl && !S.isHidden)
          return "continue";
        a.push(S);
      }, s = 0; s < i.length; s++)
        var l = u(s);
      if (!a.length)
        return !1;
      var f = [], c = !1;
      return this.deferSyncValue(function() {
        a.reverse().forEach(function(d) {
          var h = d.isHidden, m = d.valid, y = d.rule, S = d.prepend, M = d.append, P = d.child, T = d.ctrl, G = d.method;
          if (h) {
            m ? e.ctrlRule.push({
              __ctrl: !0,
              children: y,
              valid: m
            }) : T && e.ctrlRule.splice(e.ctrlRule.indexOf(T) >>> 0, 1), f[m ? "push" : "unshift"](function() {
              G === "disabled" || G === "enabled" ? r.api.disabled(!m, y) : G === "display" ? r.api.display(m, y) : G === "required" ? (y.forEach(function(k) {
                r.api.setEffect(k, "required", m);
              }), m || r.api.clearValidateState(y)) : r.api.hidden(!m, y);
            });
            return;
          }
          if (m) {
            c = !0;
            var q = {
              type: "fragment",
              native: !0,
              __ctrl: !0,
              children: y
            };
            e.ctrlRule.push(q), r.bus.$once("load-start", function() {
              S ? o.prepend(q, S, P) : M || P ? o.append(q, M || e.id, P) : e.root.splice(e.root.indexOf(e.origin) + 1, 0, q);
            });
          } else {
            e.ctrlRule.splice(e.ctrlRule.indexOf(T), 1);
            var Q = We(T);
            Q && Q.rm();
          }
        });
      }), f.length && (this.loading ? f.length && this.bus.$once("load-end", function() {
        f.forEach(function(d) {
          return d();
        });
      }) : f.length && ve(function() {
        f.forEach(function(d) {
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
      var i = V({}, this.ctxs);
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
function gi(n) {
  var t = kn();
  return Object.keys(t).forEach(function(e) {
    z(n, e) || (n[e] = t[e]);
  }), n;
}
function yi(n) {
  var t = n.rule.control || [];
  return b.Object(t) ? [t] : t;
}
function bi(n, t) {
  for (var e = 0; e < n.ctrlRule.length; e++) {
    var r = n.ctrlRule[e];
    if (r.children === t)
      return r;
  }
}
function sn(n) {
  return !!n.rule.__ctrl;
}
function _i(n) {
  E(n.prototype, {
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
          o && z(o, s) ? u[s] = r[s] : z(i.api.form, s) ? i.api.form[s] = r[s] : i.api.top !== i.api && z(i.api.top.form, s) && (i.api.top.form[s] = r[s]);
        }), Object.keys(u).length && i.api.setChildrenFormData(a.rule, u);
      });
    },
    onBaseInput: function(e, r) {
      this.setFormData(e, r), e.modelValue = r, this.nextRefresh(), this.$render.clearCache(e);
    },
    setFormData: function(e, r) {
      e.modelValue = r;
      var i = e.getParentGroup();
      i && (this.subRuleData[i.id] || (this.subRuleData[i.id] = {}), this.subRuleData[i.id][e.field] = e.rule.value), Ce(this.formData, e.id, r);
    },
    rmSubRuleData: function(e) {
      var r = e.getParentGroup();
      r && this.subRuleData[r.id] && delete this.subRuleData[r.id][e.field];
    },
    getFormData: function(e) {
      return this.formData[e.id];
    },
    syncForm: function() {
      var e = this, r = fe({}), i = this.fields(), a = [];
      this.options.appendValue !== !1 && Object.keys(this.appendData).reduce(function(o, u) {
        return i.indexOf(u) === -1 && (o[u] = ne(e.appendData, u)), o;
      }, r), i.reduce(function(o, u) {
        var s = (e.fieldCtx[u] || []).filter(function(l) {
          return !e.isIgnore(l.rule);
        })[0] || e.fieldCtx[u][0];
        return e.isIgnore(s.rule) && a.push(u), o[u] = ne(s.rule, "value"), o;
      }, r), this.form = r, this.ignoreFields = a, this.syncValue();
    },
    isIgnore: function(e) {
      return e.ignore === !0 || e.ignore === "hidden" && e.hidden || this.options.ignoreHiddenFields && e.hidden;
    },
    appendValue: function(e) {
      (!e.field || !z(this.appendData, e.field)) && !this.options.forceCoverValue || (e.value = this.appendData[e.field], delete this.appendData[e.field]);
    },
    addSubForm: function(e, r) {
      this.subForm[e.id] = r;
    },
    deferSyncValue: function(e, r) {
      this.deferSyncFn || (this.deferSyncFn = e), this.deferSyncFn.sync || (this.deferSyncFn.sync = r), U(e), this.deferSyncFn === e && (this.deferSyncFn = null, e.sync && this.syncForm());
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
      return JSON.stringify(this.getFormData(e), ln) !== JSON.stringify(r, ln);
    },
    isQuote: function(e, r) {
      return (b.Object(r) || Array.isArray(r)) && r === e.rule.value;
    },
    refreshUpdate: function(e, r, i, a) {
      var o = this;
      if (b.Function(e.rule.update)) {
        var u = U(function() {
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
      b.trueArray(i) && i.forEach(function(a) {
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
function ln(n, t) {
  return typeof t == "function" ? "" + t : t;
}
var mt = {
  init: function(t) {
  },
  toFormValue: function(t, e) {
    return t;
  },
  toValue: function(t, e) {
    return t;
  },
  mounted: function(t) {
  },
  render: function(t, e) {
    return e.$handle.fc.renderDriver && e.$handle.fc.renderDriver.defaultRender ? e.$handle.fc.renderDriver.defaultRender(e, t) : e.$render.defaultRender(e, t);
  },
  preview: function(t, e) {
    return e.$handle.fc.renderDriver && e.$handle.fc.renderDriver.defaultPreview ? e.$handle.fc.renderDriver.defaultPreview(e, t) : this.render(t, e);
  },
  mergeProp: function(t) {
  }
}, $i = ["field", "value", "vm", "template", "name", "config", "control", "inject", "sync", "payload", "optionsTo", "update", "slotUpdate", "computed", "component", "cache"];
function wi(n) {
  E(n.prototype, {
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
        var a = i.parsers || {}, o = a[e.originType] || a[Ae(e.type)] || a[e.trueType];
        if (o)
          return o;
      }
      return r[e.originType] || r[Ae(e.type)] || r[e.trueType] || mt;
    },
    bindParser: function(e) {
      e.setParser(this.getParser(e));
    },
    getType: function(e) {
      var r = this.fc.CreateNode.aliasMap, i = r[e] || r[Ae(e)] || e;
      return Ae(i);
    },
    noWatch: function(e) {
      this.noWatchFn || (this.noWatchFn = e), U(e), this.noWatchFn === e && (this.noWatchFn = null);
    },
    watchCtx: function(e) {
      var r = this, i = Rn();
      if (i.filter(function(o) {
        return o[0] !== "_" && o[0] !== "$" && $i.indexOf(o) === -1;
      }).forEach(function(o) {
        var u = ne(e.rule, o), s = o === "children";
        e.refRule[o] = u, e.watch.push(ue(s ? function() {
          return b.Function(u.value) ? u.value : N(u.value || []);
        } : function() {
          return u.value;
        }, function(l, f) {
          var c = u.value;
          if (!r.isBreakWatch()) {
            if (s && e.parser.loadChildren === !1) {
              r.$render.clearCache(e), r.nextRefresh();
              return;
            }
            if (r.watching = !0, ve(function() {
              r.targetHook(e, "watch", {
                key: o,
                oldValue: f,
                newValue: c
              });
            }), o === "hidden" && Boolean(c) !== Boolean(f) && (r.$render.clearCacheAll(), ve(function() {
              r.targetHook(e, "hidden", {
                value: c
              });
            })), o === "ignore" && e.input || o === "hidden" && e.input && (e.rule.ignore === "hidden" || r.options.ignoreHiddenFields))
              r.syncForm();
            else if (o === "link") {
              e.link();
              return;
            } else
              ["props", "on", "deep"].indexOf(o) > -1 ? (r.parseInjectEvent(e.rule, c || {}), o === "props" && e.input && r.setFormData(e, e.parser.toFormValue(e.rule.value, e))) : o === "emit" ? r.parseEmit(e) : ["prefix", "suffix"].indexOf(o) > -1 ? c && r.loadFn(c, e.rule) : o === "type" ? (e.updateType(), r.bindParser(e)) : s && (b.Function(f) && (f = e.getPending("children", [])), b.Function(c) && (c = e.loadChildrenPending()), r.updateChildren(e, c, f));
            r.$render.clearCache(e), r.refresh(), r.watching = !1;
          }
        }, {
          deep: !s,
          sync: s
        }));
      }), e.refRule.__$title = Oe(function() {
        var o = (X(e.rule.title) === "object" ? e.rule.title.title : e.rule.title) || "";
        if (o) {
          var u = o.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
          u && (o = r.api.t(u[1]));
        }
        return o;
      }), e.refRule.__$info = Oe(function() {
        var o = (X(e.rule.info) === "object" ? e.rule.info.info : e.rule.info) || "";
        if (o) {
          var u = o.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
          u && (o = r.api.t(u[1]));
        }
        return o;
      }), e.refRule.__$validate = Oe(function() {
        return Xe(e.rule.validate).map(function(o) {
          var u = V({}, o);
          if (u.message) {
            var s = u.message.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
            s && (u.message = r.api.t(s[1], {
              title: e.refRule.__$title.value
            }));
          }
          if (b.Function(u.validator)) {
            var l = e;
            return u.validator = function() {
              for (var f, c = arguments.length, d = new Array(c), h = 0; h < c; h++)
                d[h] = arguments[h];
              return (f = o.validator).call.apply(f, [{
                that: this,
                id: l.id,
                field: l.field,
                rule: l.rule,
                api: l.$handle.api
              }].concat(d));
            }, u;
          }
          return u;
        });
      }), e.input) {
        var a = ne(e.rule, "value");
        e.watch.push(ue(function() {
          return a.value;
        }, function() {
          var o = e.parser.toFormValue(a.value, e);
          r.isChange(e, o) && r.setValue(e, a.value, o, !0);
        }));
      }
      this.bus.$once("load-end", function() {
        var o = e.rule.computed;
        !o || (X(o) !== "object" && (o = {
          value: o
        }), Object.keys(o).forEach(function(u) {
          var s = void 0, l = Oe(function() {
            var c = o[u];
            if (!!c) {
              var d = r.compute(e, c);
              return c.linkage && d === void 0 ? s : d;
            }
          }), f = function(d) {
            u === "value" ? r.onInput(e, d) : u[0] === "$" ? r.api.setEffect(e.id, u, d) : Ye(e.rule, u, d);
          };
          (u === "value" ? [void 0, null, ""].indexOf(e.rule.value) > -1 : l.value !== De(e.rule, u)) && f(l.value), e.watch.push(ue(l, function(c) {
            s = c, setTimeout(function() {
              f(c);
            });
          }));
        }));
      }), this.watchEffect(e);
    },
    compute: function(e, r) {
      var i = this, a;
      if (X(r) === "object") {
        var o = e.getParentGroup(), u = function f(c) {
          if (c = Array.isArray(c) ? {
            mode: "AND",
            group: c
          } : c, !b.trueArray(c.group))
            return !0;
          for (var d = c.mode === "OR", h = !0, m = function(P) {
            var T = c.group[P], G = void 0, q = T.field;
            if (T.variable && (q = JSON.stringify(i.fc.getLoadData(T.variable) || "")), T.mode ? G = f(T) : Ke[T.condition] ? b.Function(T.handler) ? G = U(function() {
              return T.handler(i.api, e.rule);
            }) : G = new Function("$condition", "$val", "$form", "$group", "$rule", "with($form){with(this){with($group){ return $condition['".concat(T.condition, "'](").concat(q, ", ").concat(T.compare ? T.compare : "$val", "); }}}")).call(i.api.form, Ke, T.value, i.api.top.form, o ? i.subRuleData[o.id] || {} : {}, e.rule) : G = !1, d && G)
              return {
                v: !0
              };
            d || (h = h && G);
          }, y = 0; y < c.group.length; y++) {
            var S = m(y);
            if (X(S) === "object")
              return S.v;
          }
          return d ? !1 : h;
        }, s = u(r);
        return s = r.invert === !0 ? !s : s, r.linkage ? s ? U(function() {
          return i.computeValue(r.linkage, e, o);
        }, void 0) : void 0 : s;
      } else if (b.Function(r))
        a = function() {
          return r(i.api.form, i.api);
        };
      else {
        var l = e.getParentGroup();
        a = function() {
          return i.computeValue(r, e, l);
        };
      }
      return U(a, void 0);
    },
    computeValue: function(e, r, i) {
      var a = this, o = Object.keys(this.fc.formulas).reduce(function(u, s) {
        return u[s] = function() {
          for (var l, f = arguments.length, c = new Array(f), d = 0; d < f; d++)
            c[d] = arguments[d];
          return (l = a.fc.formulas[s]).call.apply(l, [{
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
          (r || []).indexOf(o) === -1 && o && !b.String(o) && o.__fc__ && o.__fc__.parent === e && a.rmCtx(o.__fc__);
        }), b.trueArray(r) && (a.loadChildren(r, e), a.bus.$emit("update", a.api));
      });
    },
    rmSub: function(e) {
      var r = this;
      b.trueArray(e) && e.forEach(function(i) {
        i && i.__fc__ && r.rmCtx(i.__fc__);
      });
    },
    rmCtx: function(e) {
      var r = this;
      if (!e.deleted) {
        var i = e.id, a = e.field, o = e.input, u = e.name;
        qe(this.ctxs, i), qe(this.formData, i), qe(this.subForm, i), qe(this.vm.setupState.ctxInject, i);
        var s = e.getParentGroup();
        s && this.subRuleData[s.id] && qe(this.subRuleData[s.id], a), e.group && qe(this.subRuleData, i), o && this.rmIdCtx(e, a, "field"), u && this.rmIdCtx(e, u, "name"), o && !z(this.fieldCtx, a) && qe(this.form, a), this.deferSyncValue(function() {
          if (!r.reloading) {
            if (e.parser.loadChildren !== !1) {
              var f = e.getPending("children", e.rule.children);
              b.trueArray(f) && f.forEach(function(c) {
                return c.__fc__ && r.rmCtx(c.__fc__);
              });
            }
            e.root === r.rules && r.vm.setupState.renderRule();
          }
        }, o);
        var l = this.sort.indexOf(i);
        return l > -1 && this.sort.splice(l, 1), this.$render.clearCache(e), e.delete(), this.effect(e, "deleted"), this.targetHook(e, "deleted"), o && !this.fieldCtx[a] && this.vm.emit("remove-field", a, e.rule, this.api), e.rule.__ctrl || this.vm.emit("remove-rule", e.rule, this.api), e;
      }
    }
  });
}
function Ci(n) {
  E(n.prototype, {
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
      var u = this.options[e] || this.options[Ae("on-" + e)];
      if (u) {
        var s = xe(u);
        b.Function(s) && U(function() {
          return s.apply(void 0, a);
        });
      }
      (r = this.bus).$emit.apply(r, [e].concat(a));
    },
    targetHook: function(e, r, i) {
      var a, o, u = this, s = (a = e.prop) === null || a === void 0 || (o = a.hook) === null || o === void 0 ? void 0 : o[r];
      s && (s = Array.isArray(s) ? s : [s], s.forEach(function(l) {
        U(function() {
          return l(V(V({}, i || {}), {}, {
            rule: e.rule,
            api: u.api
          }));
        });
      }));
    }
  });
}
function Si(n) {
  E(n.prototype, {
    useProvider: function() {
      var e = this, r = this.fc.providers;
      Object.keys(r).forEach(function(i) {
        var a = r[i];
        b.Function(a) && (a = a(e.fc)), a._c = Vi(a), e.onEffect(a), e.providers[i] = a;
      });
    },
    onEffect: function(e) {
      var r = this, i = [];
      (e._c || ["*"]).forEach(function(a) {
        var o = a === "*" ? "*" : r.getType(a);
        i.indexOf(o) > -1 || (i.push(o), r.bus.$on("p:".concat(e.name, ":").concat(o, ":").concat(e.input ? 1 : 0), function(u, s) {
          e[u] && e[u].apply(e, N(s));
        }));
      }), e._used = i;
    },
    watchEffect: function(e) {
      var r = this, i = {
        required: function() {
          var o, u;
          return (z(e.rule, "$required") ? e.rule.$required : (o = e.rule) === null || o === void 0 || (u = o.effect) === null || u === void 0 ? void 0 : u.required) || !1;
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
        e.watch.push(ue(i[a], function(o) {
          r.effect(e, "watch", ce({}, a, o));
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
      if (z(e, "$" + r))
        return e["$" + r];
      if (z(e, "effect") && z(e.effect, r))
        return e.effect[r];
    },
    emitEffect: function(e, r, i) {
      var a = this, o = e.ctx, u = e.rule, s = e.input, l = e.type, f = e.custom;
      if (!(!l || ["fcFragment", "fragment"].indexOf(l) > -1)) {
        var c = f || Object.keys(u).reduce(function(d, h) {
          return h[0] === "$" && (d[h.substr(1)] = u[h]), d;
        }, V({}, u.effect || {}));
        Object.keys(c).forEach(function(d) {
          var h = a.providers[d];
          if (!(!h || h.input && !s)) {
            var m;
            if (!h._c)
              m = "*";
            else if (h._used.indexOf(l) > -1)
              m = l;
            else
              return;
            var y = V({
              value: c[d],
              getValue: function() {
                return a.getEffect(u, d);
              }
            }, i || {});
            o && (y.getProp = function() {
              return o.effectData(d);
            }, y.clearProp = function() {
              return o.clearEffectData(d);
            }, y.mergeProp = function(S) {
              return Ne(y.getProp(), [S]);
            }, y.id = o.id), a.bus.$emit("p:".concat(d, ":").concat(m, ":").concat(h.input ? 1 : 0), r, [y, u, a.api]);
          }
        });
      }
    }
  });
}
function Oi(n) {
  return n.filter(function(t, e, r) {
    return r.indexOf(t, 0) === e;
  });
}
function Vi(n) {
  var t = n.components;
  if (Array.isArray(t)) {
    var e = Oi(t.filter(function(r) {
      return r !== "*";
    }));
    return e.length ? e : !1;
  } else
    return b.String(t) ? [t] : !1;
}
function Te(n) {
  var t = this;
  Nn(this, {
    options: function() {
      return n.options.value || {};
    },
    bus: function() {
      return n.bus;
    },
    preview: function() {
      return n.vm.props.preview != null ? n.vm.props.preview : n.options.value.preview || !1;
    }
  }), E(this, {
    fc: n,
    vm: n.vm,
    watching: !1,
    loading: !1,
    reloading: !1,
    noWatchFn: null,
    deferSyncFn: null,
    isMounted: !1,
    formData: fe({}),
    subRuleData: fe({}),
    subForm: {},
    form: fe({}),
    appendData: {},
    ignoreFields: [],
    providers: {},
    cycleLoad: null,
    loadedId: 1,
    nextTick: null,
    changeStatus: !1,
    pageEnd: !0,
    nextReload: function() {
      t.lifecycle("reload");
    }
  }), this.initData(n.rules), this.$manager = new n.manager(this), this.$render = new qt(this), this.api = n.extendApiFn.reduce(function(e, r) {
    return E(e, U(function() {
      return r(e, t);
    }, {})), e;
  }, ai(this));
}
E(Te.prototype, {
  initData: function(t) {
    E(this, {
      ctxs: {},
      fieldCtx: {},
      nameCtx: {},
      sort: [],
      rules: t
    });
  },
  init: function() {
    this.updateAppendData(), this.useProvider(), this.usePage(), this.loadRule(), this.$manager.__init(), this.lifecycle("created");
  },
  updateAppendData: function() {
    this.appendData = V(V(V({}, this.options.formData || {}), this.fc.vm.props.modelValue || {}), this.appendData);
  },
  isBreakWatch: function() {
    return this.loading || this.noWatchFn || this.reloading;
  },
  beforeFetch: function(t) {
    var e = this;
    return new Promise(function(r) {
      var i = e.options.beforeFetch && U(function() {
        return e.options.beforeFetch(t, {
          api: e.api
        });
      });
      i && b.Function(i.then) ? i.then(r) : r();
    });
  }
});
ci(Te);
di(Te);
hi(Te);
vi(Te);
_i(Te);
wi(Te);
Ci(Te);
Si(Te);
var Fi = "fcFragment", Ft = te({
  name: Fi,
  inheritAttrs: !1,
  props: ["vnode"],
  render: function() {
    return this.vnode;
  }
});
function Di(n) {
  return Object.keys(n).map(function(t) {
    var e = n[t], r = Sn(t);
    if (!!r)
      return [r, e.value, e.arg, e.modifiers];
  }).filter(function(t) {
    return !!t;
  });
}
function fn(n, t) {
  var e = n.directives;
  return e ? (Array.isArray(e) || (e = [e]), Cn(t, e.reduce(function(r, i) {
    return r.concat(Di(i));
  }, []))) : t;
}
function Ai() {
  var n = {};
  function t() {
  }
  return E(t.prototype, {
    make: function(r, i, a) {
      return fn(i, this.h(r, nn(i), a));
    },
    makeComponent: function(r, i, a) {
      try {
        return fn(i, F(r, nn(i), a));
      } catch (o) {
        return console.error(o), F("");
      }
    },
    h: function(r, i, a) {
      var o = Rt().appContext.config.isNativeTag(r);
      o && delete i.formCreateInject;
      try {
        return F(o ? r : R(r), i, a);
      } catch (u) {
        return console.error(u), F("");
      }
    },
    aliasMap: n
  }), E(t, {
    aliasMap: n,
    alias: function(r, i) {
      n[r] = i;
    },
    use: function(r) {
      Object.keys(r).forEach(function(i) {
        var a = ot(i), o = ui(i).toLocaleLowerCase(), u = r[i];
        [i, a, o].forEach(function(s) {
          t.alias(i, u), t.prototype[s] = function(l, f) {
            return this.make(u, l, f);
          };
        });
      });
    }
  }), t;
}
function Ei(n) {
  var t = /* @__PURE__ */ function(e) {
    cr(i, e);
    var r = mr(i);
    function i() {
      return fr(this, i), r.apply(this, arguments);
    }
    return i;
  }(Un);
  return Object.assign(t.prototype, n), t;
}
function Un(n) {
  E(this, {
    $handle: n,
    vm: n.vm,
    options: {},
    ref: "fcForm",
    mergeOptionsRule: {
      normal: ["form", "row", "info", "submitBtn", "resetBtn"]
    }
  }), this.updateKey(), this.init();
}
E(Un.prototype, {
  __init: function() {
    var t = this;
    this.$render = this.$handle.$render, this.$r = function() {
      var e;
      return (e = t.$render).renderRule.apply(e, arguments);
    };
  },
  updateKey: function() {
    this.key = St();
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
  getSlot: function(t) {
    var e = function r(i) {
      if (i) {
        var a = i.slots[t];
        return a || r(i.setupState.parent);
      }
    };
    return e(this.vm);
  },
  mergeOptions: function(t, e) {
    var r = this;
    return ze(t.map(function(i) {
      return r.tidyOptions(i);
    }), e, this.mergeOptionsRule);
  },
  updateOptions: function(t) {
    this.$handle.fc.targetFormDriver("updateOptions", t, {
      handle: this.$handle,
      api: this.$handle.api
    }), this.options = this.mergeOptions([t], this.getDefaultOptions()), this.update();
  },
  tidyOptions: function(t) {
    return t;
  },
  tidyRule: function(t) {
  },
  mergeProp: function(t) {
  },
  getDefaultOptions: function() {
    return {};
  },
  render: function(t) {
  }
});
var Ri = function(t) {
  var e = {
    name: "loadData",
    _fn: [],
    mounted: function(i, a, o) {
      this.deleted(i);
      var u = Xe(i.getValue()), s = [];
      u.forEach(function(l) {
        if (l && (l.attr || l.template)) {
          var f = function(m) {
            var y;
            l.template ? y = t.$handle.loadStrVar(l.template, m) : y = m(l.attr, l.default), l.copy !== !1 && (y = Fe(y));
            var S = l.modify ? a : i.getProp();
            l.to === "child" ? S.children ? S.children[0] = y : S.children = [y] : Ye(S, l.to || "options", y), o.sync(a);
          }, c = function(m) {
            return f(m);
          }, d = t.watchLoadData(c);
          f = Qe(f, l.wait || 300), l.watch !== !1 ? s.push(d) : d();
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
}, ji = function(t) {
  var e = {
    name: "t",
    _fn: [],
    loaded: function(i, a, o) {
      this.deleted(i);
      var u = i.getValue() || {}, s = [];
      Object.keys(u).forEach(function(l) {
        var f = u[l];
        if (f) {
          var c = X(f) === "object", d = function(S) {
            var M = t.t(c ? f.attr : f, c ? f.params : null, S), P = c && f.modify ? a : i.getProp();
            l === "child" ? P.children ? P.children[0] = M : P.children = [M] : Ye(P, l, M), o.sync(a);
          }, h = function(S) {
            return d(S);
          }, m = t.watchLoadData(h);
          d = Qe(d, f.wait || 300), f.watch !== !1 ? s.push(m) : m();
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
}, kt = {
  name: "componentValidate",
  load: function(t, e, r) {
    var i = t.getValue();
    if (!i || i.method === !1)
      t.clearProp(), r.clearValidateState([e.field]);
    else {
      b.Object(i) || (i = {
        method: i
      });
      var a = i.method;
      delete i.method, t.getProp().validate = [V(V({}, i), {}, {
        validator: function() {
          var u = We(e);
          if (u) {
            for (var s = arguments.length, l = new Array(s), f = 0; f < s; f++)
              l[f] = arguments[f];
            return r.exec.apply(r, [u.id, b.String(a) ? a : "formCreateValidate"].concat(l, [{
              attr: t,
              rule: e,
              api: r
            }]));
          }
        }
      })];
    }
  },
  watch: function() {
    kt.load.apply(kt, arguments);
  }
}, Pi = function(t) {
  function e(a) {
    return b.String(a) && (a = {
      action: a,
      to: "options"
    }), a;
  }
  function r(a, o, u) {
    var s = a.value;
    i.deleted(a), b.Function(s) && (s = s(o, u)), s = e(s);
    var l = function(m) {
      m === void 0 ? a.clearProp() : Ye(a.getProp(), s.to || "options", m), u.sync(o);
    };
    if (!s || !s.action && !s.key) {
      l(void 0);
      return;
    }
    if (s = Fe(s), s.to || (s.to = "options"), s.key) {
      var f = t.$handle.options.globalData[s.key];
      if (!f) {
        l(void 0);
        return;
      }
      if (f.type === "static") {
        l(f.data);
        return;
      } else
        s = V(V({}, s), f);
    }
    var c = s.onError, d = function() {
      if (!a.getValue())
        return a.clearProp(), u.sync(o), !0;
    };
    i._fn[a.id] = t.watchLoadData(Qe(function(h, m) {
      if (m && s.watch === !1)
        return i._fn[a.id]();
      var y = t.$handle.loadFetchVar(Fe(s), h), S = V(V({
        headers: {}
      }, y), {}, {
        onSuccess: function(P, T) {
          if (!d()) {
            var G = function(k) {
              return T ? k : z(k, "data") ? k.data : k;
            }, q = xe(y.parse);
            b.Function(q) ? G = q : q && b.String(q) && (G = function(k) {
              return De(k, q);
            }), l(G(P, o, u)), u.sync(o);
          }
        },
        onError: function(P) {
          l(void 0), !d() && (c || function(T) {
            return Yt(T.message || "fetch fail " + y.action);
          })(P, o, u);
        }
      });
      t.$handle.beforeFetch(S, {
        rule: o,
        api: u
      }).then(function() {
        if (b.Function(y.action)) {
          y.action(o, u).then(function(M) {
            S.onSuccess(M, !0);
          }).catch(function(M) {
            S.onError(M);
          });
          return;
        }
        U(function() {
          return t.create.fetch(S, {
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
}, Ti = {
  fetch: Pi,
  loadData: Ri,
  t: ji,
  componentValidate: kt
};
function Ii(n) {
  n = n || /* @__PURE__ */ new Map();
  var t = {
    $on: function(r, i) {
      var a = n.get(r), o = a && a.push(i);
      o || n.set(r, [i]);
    },
    $once: function(r, i) {
      i._once = !0, t.$on(r, i);
    },
    $off: function(r, i) {
      var a = n.get(r);
      a && a.splice(a.indexOf(i) >>> 0, 1);
    },
    $emit: function(r) {
      for (var i = arguments.length, a = new Array(i > 1 ? i - 1 : 0), o = 1; o < i; o++)
        a[o - 1] = arguments[o];
      (n.get(r) || []).slice().map(function(u) {
        u._once && (t.$off(r, u), delete u._once), u.apply(void 0, a);
      }), (n.get("*") || []).slice().map(function(u) {
        u(r, a);
      });
    }
  };
  return t;
}
var Mi = "html", Ni = {
  name: Mi,
  loadChildren: !1,
  render: function(t, e) {
    return e.prop.props.innerHTML = t.default(), e.vNode.make(e.prop.props.tag || "div", e.prop);
  },
  renderChildren: function(t) {
    return {
      default: function() {
        return t.filter(function(r) {
          return b.String(r);
        }).join("");
      }
    };
  }
};
function ki(n) {
  n = n + "=";
  for (var t = decodeURIComponent(document.cookie), e = t.split(";"), r = 0; r < e.length; r++) {
    for (var i = e[r]; i.charAt(0) === " "; )
      i = i.substring(1);
    if (i.indexOf(n) === 0) {
      i = i.substring(n.length, i.length);
      try {
        return JSON.parse(i);
      } catch {
        return i;
      }
    }
  }
  return null;
}
function xi(n) {
  var t = localStorage.getItem(n);
  if (t)
    try {
      return JSON.parse(t);
    } catch {
      return t;
    }
  return null;
}
function Hn(n, t) {
  if (!t)
    return null;
  var e = t.split("."), r = n(e.shift());
  return e.length ? r == null ? null : De(r, e) : r;
}
function Bi(n) {
  return Hn(ki, n);
}
function Li(n) {
  return Hn(xi, n);
}
function Ui(n, t) {
  var e;
  return arguments.length === 2 ? (e = arguments[1], t = e[n]) : e = arguments[2], {
    id: t,
    prop: e
  };
}
function Dt() {
  return Ui.apply(void 0, ["name"].concat(Array.prototype.slice.call(arguments)));
}
function Hi(n) {
  var t = n.key || [], e = n.array || [], r = n.normal || [];
  It.push.apply(It, N(t)), _t.push.apply(_t, N(e)), $t.push.apply($t, N(r)), xn([].concat(N(t), N(e), N(r)));
}
var Yi = 1, we = {};
function Yn(n) {
  var t = ce({}, Ft.name, Ft), e = {}, r = {}, i = {}, a = {}, o = [], u = [], s = [n.extendApi], l = V({}, Ti), f = ri(), c = {
    global: {}
  }, d = fe({}), h = Ai(), m = {}, y = n.isMobile === !0, S = {};
  Hi(n.attrs || {});
  function M(v) {
    var p = we[v];
    if (Array.isArray(p))
      return p.map(function(g) {
        return g.api();
      });
    if (p)
      return p.api();
  }
  function P(v) {
    o.push(v);
  }
  function T() {
    var v = Dt.apply(void 0, arguments);
    v.id && v.prop && (r[v.id] = v.prop);
  }
  function G() {
    var v = Dt.apply(void 0, arguments);
    v.id && v.prop && (l[v.id] = b.Function(v.prop) ? v.prop : V(V({}, v.prop), {}, {
      name: v.id
    }));
  }
  function q(v) {
    h.use(v);
  }
  function Q() {
    var v = Dt.apply(void 0, arguments);
    if (!v.id || !v.prop)
      return mt;
    var p = Ae(v.id), g = v.prop, _ = g.merge === !0 ? e[p] : void 0;
    e[p] = ft(g, _ || mt), f[p] = Ct(p), g.maker && E(f, g.maker);
  }
  function k(v, p) {
    var g;
    if (b.String(v)) {
      if (g = v, p === void 0)
        return t[g];
    } else
      g = v.displayName || v.name, p = v;
    if (!(!g || !p)) {
      var _ = Ae(g);
      t[g] = p, t[_] = p, delete h.aliasMap[g], delete h.aliasMap[_], delete e[g], delete e[_], p.formCreateParser && Q(g, p.formCreateParser);
    }
  }
  function L() {
    return zr(ae, t, r);
  }
  function Z(v, p) {
    var g = L();
    return ir({
      data: function() {
        return fe({
          rule: v,
          option: p
        });
      },
      render: function() {
        return be(g, V({
          ref: "fc"
        }, this.$data));
      }
    });
  }
  function H() {
    return Ft;
  }
  function x(v, p) {
    return b.Function(v.install) ? v.install(ge, p) : b.Function(v) && v(ge, p), this;
  }
  function ge(v, p) {
    var g = Z(v, p || {});
    o.forEach(function(A) {
      U(function() {
        return A(ge, g);
      });
    });
    var _ = document.createElement("div");
    ((p == null ? void 0 : p.el) || document.body).appendChild(_);
    var D = g.mount(_);
    return D.$refs.fc.fapi;
  }
  ft(ge, S);
  function lt(v) {
    var p = V({}, n);
    return v ? p.inherit = {
      components: t,
      parsers: e,
      directives: r,
      modelFields: i,
      providers: l,
      useApps: o,
      maker: f,
      formulas: m,
      loadData: d
    } : delete p.inherit, Yn(p);
  }
  function Y(v, p) {
    i[v] = p;
  }
  function $(v, p) {
    m[v] = p;
  }
  function w(v, p) {
    var g = a[v] || {}, _ = g.parsers || {};
    p.parsers && Object.keys(p.parsers).forEach(function(D) {
      _[D] = ft(p.parsers[D], mt);
    }), p.name = v, a[v] = V(V(V({}, g), p), {}, {
      parsers: _
    });
  }
  function O(v) {
    v && Object.keys(we).forEach(function(p) {
      var g = Array.isArray(we[p]) ? we[p] : [we[p]];
      g.forEach(function(_) {
        _.bus.$emit("$loadData." + v);
      });
    });
  }
  function C(v, p) {
    Ye(d, v, p), O(v);
  }
  function j(v, p) {
    var g = function() {
      for (var D = arguments.length, A = new Array(D), K = 0; K < D; K++)
        A[K] = arguments[K];
      return U(function() {
        return p.apply(void 0, A);
      });
    };
    g._driver = !0, C(v, g);
  }
  function I(v, p) {
    var g = (v || "").split(".");
    v = g.shift();
    var _ = g.join(".");
    if (z(d, v)) {
      var D = d[v];
      return D && D._driver ? D = D(_) : g.length && (D = De(D, g)), D == null || D === "" ? p : D;
    } else
      return p;
  }
  function J(v) {
    s.push(v);
  }
  function ee(v) {
    delete d[v], O(v);
  }
  function re(v, p) {
    u.push({
      name: v,
      callback: p
    });
  }
  function ae(v) {
    var p = this;
    E(this, {
      id: Yi++,
      create: ge,
      vm: v,
      manager: Ei(n.manager),
      parsers: e,
      providers: l,
      modelFields: i,
      formulas: m,
      isMobile: y,
      rules: v.props.rule,
      name: v.props.name || St(),
      inFor: v.props.inFor,
      prop: {
        components: t,
        directives: r
      },
      drivers: a,
      renderDriver: null,
      refreshData: O,
      loadData: d,
      CreateNode: h,
      bus: new Ii(),
      unwatch: [],
      options: ke({}),
      extendApiFn: s,
      fetchCache: /* @__PURE__ */ new WeakMap(),
      tmpData: fe({})
    }), u.forEach(function(g) {
      p.bus.$on(g.name, g.callback);
    }), ve(function() {
      ue(p.options, function() {
        p.$handle.$manager.updateOptions(p.options.value), p.api().refresh();
      }, {
        deep: !0
      });
    }), E(v.appContext.components, t), E(v.appContext.directives, r), this.$handle = new Te(this), this.name && (this.inFor ? (we[this.name] || (we[this.name] = []), we[this.name].push(this)) : we[this.name] = this);
  }
  ae.isMobile = y, E(ae.prototype, {
    init: function() {
      var p = this;
      this.isSub() && this.unwatch.push(ue(function() {
        return p.vm.setupState.parent.setupState.fc.options.value;
      }, function() {
        p.initOptions(), p.$handle.api.refresh();
      }, {
        deep: !0
      })), this.vm.props.driver && (this.renderDriver = X(this.vm.props.driver) === "object" ? this.vm.props.driver : this.drivers[this.vm.props.driver]), !this.renderDriver && this.vm.setupState.parent && (this.renderDriver = this.vm.setupState.parent.setupState.fc.renderDriver), this.renderDriver || (this.renderDriver = this.drivers.default), this.initOptions(), this.$handle.init();
    },
    targetFormDriver: function(p) {
      for (var g = this, _ = arguments.length, D = new Array(_ > 1 ? _ - 1 : 0), A = 1; A < _; A++)
        D[A - 1] = arguments[A];
      if (this.renderDriver && this.renderDriver[p])
        return U(function() {
          var K;
          return (K = g.renderDriver)[p].apply(K, D);
        });
    },
    t: function(p, g, _) {
      var D = _ ? _("$t." + p) : this.globalLanguageDriver(p);
      return D == null && this.vm.appContext.config.globalProperties.$i18n ? this.vm.appContext.config.globalProperties.$i18n.t(p, g) : (D == null && (D = ""), D && g && Object.keys(g).forEach(function(A) {
        var K = new RegExp("{".concat(A, "}"), "g");
        D = D.replace(K, g[A]);
      }), D);
    },
    globalDataDriver: function(p) {
      var g = this, _ = p.split("."), D = _.shift(), A = this.options.value.globalData && this.options.value.globalData[D];
      if (A) {
        if (A.type === "static")
          return De(A.data, _);
        var K, le = this.fetchCache.get(A);
        if (le) {
          if (le.status && (K = De(le.data, _)), !le.loading)
            return K;
          le.loading = !1, this.fetchCache.set(A, le);
        } else
          this.fetchCache.set(A, {
            status: !1
          });
        var ie = Qe(function() {
          et();
          var Re = g.fetchCache.get(A);
          g.options.value.globalData && Object.values(g.options.value.globalData).indexOf(A) !== -1 ? (Re && (Re.loading = !0, g.fetchCache.set(A, Re)), g.bus.$emit("$loadData.$globalData." + D)) : g.fetchCache.delete(A);
        }, A.wait || 600), Ie = function(Le) {
          g.fetchCache.set(A, {
            status: !0,
            data: Le
          }), g.bus.$emit("$loadData.$globalData." + D);
        }, Je = function(Le, Ue) {
          if (Ue && A.watch === !1)
            return et();
          if (Ue) {
            ie();
            return;
          }
          var Ot = g.$handle.loadFetchVar(Tt(A), Le);
          g.$handle.api.fetch(Ot).then(function(Ge) {
            Ie(Ge);
          }).catch(function(Ge) {
            Ie(null);
          });
        }, et = this.watchLoadData(Je);
        return this.unwatch.push(et), K;
      }
    },
    getLocale: function() {
      var p = this.vm.setupState.top.props.locale;
      return p && X(p) === "object" ? p.name : typeof p == "string" ? p : this.vm.appContext.config.globalProperties.$i18n && this.vm.appContext.config.globalProperties.$i18n.locale ? this.vm.appContext.config.globalProperties.$i18n.locale : "zh-cn";
    },
    globalLanguageDriver: function(p) {
      var g = this.vm.setupState.top.props.locale, _ = void 0;
      if (g && X(g) === "object" && (_ = De(g, p)), _ == null) {
        var D = this.options.value.language || {}, A = this.getLocale();
        _ = De(D[A], p);
      }
      return _;
    },
    globalVarDriver: function(p) {
      var g = this, _ = p.split("."), D = _.shift(), A = this.options.value.globalVariable && this.options.value.globalVariable[D];
      if (A) {
        var K = b.Function(A) ? A : A.handle;
        if (K) {
          var le, ie = this.watchLoadData(function(Ie, Je) {
            if (Je)
              return ie(), g.bus.$emit("$loadData.$var." + D), le;
            le = U(function() {
              return K(Ie, g.$handle.api);
            });
          });
          return this.unwatch.push(ie), le;
        }
      }
    },
    setData: function(p, g, _) {
      _ ? C(p, g) : (Ye(this.vm.setupState.top.setupState.fc.tmpData, p, g), this.bus.$emit("$loadData." + p));
    },
    getLoadData: function(p, g) {
      var _ = null;
      if (p != null) {
        var D = p.split("."), A = D.shift();
        if (A === "$topForm")
          _ = this.$handle.api.top.formData();
        else if (A === "$form")
          _ = this.$handle.api.formData();
        else if (A === "$options")
          _ = this.options.value;
        else if (A === "$globalData")
          _ = this.globalDataDriver(D.join(".")), D = [];
        else if (A === "$var")
          _ = this.globalVarDriver(D.join(".")), D = [];
        else if (A === "$locale")
          _ = this.getLocale(), D = [];
        else if (A === "$t")
          _ = this.globalLanguageDriver(D.join(".")), D = [];
        else {
          var K = this.vm.setupState.top.setupState.fc.tmpData;
          _ = z(K, A) ? De(K, p) : I(p), D = [];
        }
        _ && D.length && (_ = De(_, D));
      }
      return _ == null || _ === "" ? g : _;
    },
    watchLoadData: function(p) {
      var g = this, _ = {}, D = function(ie) {
        U(function() {
          p(A, ie);
        });
      }, A = function(ie, Ie) {
        if (_[ie])
          return _[ie].val;
        var Je = Oe(function() {
          return g.getLoadData(ie, Ie);
        }), et = ie.split("."), Re = et.shift(), Le = et.shift() || "", Ue = Qe(function() {
          var Ge = g.getLoadData(ie, Ie);
          if (_[ie])
            JSON.stringify(Ge) !== JSON.stringify(_[ie].val) && (_[ie].val = Ge, D(!0));
          else
            return;
        }, 0), Ot = ue(Je, function(Ge) {
          Ue();
        });
        return g.bus.$on("$loadData." + Re, Ue), Le && g.bus.$on("$loadData." + Re + "." + Le, Ue), _[ie] = {
          fn: function() {
            g.bus.$off("$loadData." + Re, Ue), Le && g.bus.$off("$loadData." + Re + "." + Le, Ue), Ot();
          },
          val: Je.value
        }, Je.value;
      };
      D(!1);
      var K = function() {
        Object.keys(_).forEach(function(ie) {
          return _[ie].fn();
        }), _ = {};
      };
      return this.unwatch.push(K), K;
    },
    isSub: function() {
      return this.vm.setupState.parent && this.vm.props.extendOption;
    },
    initOptions: function() {
      this.options.value = {};
      var p = V({
        formData: {},
        submitBtn: {},
        resetBtn: {},
        globalEvent: {},
        globalData: {}
      }, Fe(c));
      this.isSub() && (p = this.mergeOptions(p, this.vm.setupState.parent.setupState.fc.options.value || {}, !0)), p = this.mergeOptions(p, this.vm.props.option), this.updateOptions(p);
    },
    mergeOptions: function(p, g, _) {
      return g = Fe(g), _ && ["page", "onSubmit", "mounted", "reload", "formData", "el", "globalClass", "style"].forEach(function(D) {
        delete g[D];
      }), g.global && (p.global = Zr(p.global, g.global), delete g.global), this.$handle.$manager.mergeOptions([g], p), p;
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
          var g = we[this.name].indexOf(this);
          we[this.name].splice(g, 1);
        } else
          delete we[this.name];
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
  function pe(v) {
    E(v, {
      version: n.version,
      ui: n.ui,
      isMobile: y,
      extendApi: J,
      getData: I,
      setDataDriver: j,
      setData: C,
      removeData: ee,
      refreshData: O,
      maker: f,
      component: k,
      directive: T,
      setModelField: Y,
      setFormula: $,
      setDriver: w,
      register: G,
      $vnode: H,
      parser: Q,
      use: x,
      factory: lt,
      componentAlias: q,
      copyRule: Jt,
      copyRules: Mn,
      mergeRule: Ne,
      fetch: Bn,
      $form: L,
      parseFn: xe,
      parseJson: Qr,
      toJson: Tn,
      useApp: P,
      getApi: M,
      on: re
    });
  }
  function $e(v) {
    E(v, {
      create: ge,
      install: function(g, _) {
        c = V(V({}, c), _ || {});
        var D = "_installedFormCreate_" + n.ui;
        if (g[D] !== !0) {
          g[D] = !0;
          var A = function(ie) {
            var Ie = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            return ge(ie, Ie);
          };
          pe(A), g.config.globalProperties.$formCreate = A;
          var K = L();
          g.component(K.name, K), o.forEach(function(le) {
            U(function() {
              return le(v, g);
            });
          });
        }
      }
    });
  }
  if (pe(S), $e(S), j("$cookie", Bi), j("$localStorage", Li), h.use({
    fragment: "fcFragment"
  }), n.install && ge.use(n), P(function(v, p) {
    p.mixin({
      props: ["formCreateInject"]
    });
  }), Q(Ni), n.inherit) {
    var W = n.inherit;
    W.components && E(t, W.components), W.parsers && E(e, W.parsers), W.directives && E(r, W.directives), W.modelFields && E(i, W.modelFields), W.providers && E(l, W.providers), W.useApps && E(o, W.useApps), W.maker && E(f, W.maker), W.loadData && E(d, W.loadData), W.formulas && E(m, W.formulas);
  }
  var Ee = L();
  return ft(Ee, S), Object.defineProperties(Ee, {
    fetch: {
      get: function() {
        return S.fetch;
      },
      set: function(p) {
        S.fetch = p;
      }
    }
  }), Ee.util = S, Ee;
}
var At = "hidden", Ji = {
  name: At,
  maker: ce({}, At, function(n, t) {
    return Ct(At)("", n, t);
  }),
  render: function() {
    return [];
  }
}, Gi = {
  name: "FcRow",
  render: function(t, e) {
    return e.vNode.col({
      props: {
        span: 24
      }
    }, {
      default: function() {
        return [e.vNode.row(e.prop, t)];
      }
    });
  }
}, qi = {
  name: "checkbox",
  mergeProp: function(t) {
    var e = t.prop.props;
    z(e, "options") || (e.options = t.prop.options || []);
  }
}, Wi = {
  name: "radio",
  mergeProp: function(t) {
    var e = t.prop.props;
    z(e, "options") || (e.options = t.prop.options || []);
  }
}, zi = {
  name: "select",
  mergeProp: function(t) {
    var e = t.prop.props;
    z(e, "options") || (e.options = t.prop.options || []);
  }
}, Ki = {
  name: "cascader",
  mergeProp: function(t) {
    var e = t.prop.props;
    z(e, "options") || (e.options = t.prop.options || []);
  }
}, Xi = [Ji, Gi, Ki, qi, Wi, zi], ye = "van", Qi = {
  button: ye + "-button",
  icon: ye + "-icon",
  slider: ye + "-slider",
  stepper: ye + "-stepper",
  rate: ye + "-rate",
  uploader: "fc-uploader",
  cell: ye + "-cell",
  timePicker: "fc-time-picker",
  datePicker: "fc-date-picker",
  switch: ye + "-switch",
  select: "fc-select",
  cascader: "fc-cascader",
  calendar: "fc-calendar",
  checkbox: "fc-checkbox",
  radio: "fc-radio",
  input: ye + "-field",
  field: ye + "-field",
  formItem: ye + "-field",
  form: ye + "-form",
  col: ye + "-col",
  row: ye + "-row",
  group: "fc-group",
  array: "fc-group",
  object: "fc-sub-form",
  subForm: "fc-sub-form"
};
function Zi() {
  return {
    form: {
      required: "auto",
      labelAlign: "right",
      inputAlign: "right"
    },
    row: {
      show: !0,
      gutter: 0
    },
    submitBtn: {
      type: "primary",
      loading: !1,
      disabled: !1,
      block: !0,
      innerText: "\u63D0\u4EA4",
      size: "small",
      show: !0,
      col: void 0,
      click: void 0
    },
    resetBtn: {
      type: "default",
      loading: !1,
      disabled: !1,
      block: !0,
      innerText: "\u91CD\u7F6E",
      size: "small",
      show: !1,
      col: void 0,
      click: void 0
    }
  };
}
function cn(n, t) {
  if (!!z(n, t) && b.String(n[t])) {
    var e;
    n[t] = (e = {}, ce(e, t, n[t]), ce(e, "show", !0), e);
  }
}
function Me(n) {
  return n === !1;
}
function ea(n, t) {
  z(n, t) && !b.Object(n[t]) && (n[t] = {
    show: !!n[t]
  });
}
function dn(n) {
  var t = V({}, n);
  return delete t.children, t;
}
var ta = {
  validate: function() {
    var t = this.form();
    return t ? t.validate() : new Promise(function(e) {
      return e();
    });
  },
  validateField: function(t) {
    var e = this;
    return new Promise(function(r, i) {
      var a = e.form();
      a ? a.validate(t).then(r).catch(i) : r();
    });
  },
  clearValidateState: function(t) {
    var e = this.form();
    if (e)
      return e.resetValidation(t.id);
  },
  tidyOptions: function(t) {
    return ["submitBtn", "resetBtn", "row", "info", "wrap", "col", "title"].forEach(function(e) {
      ea(t, e);
    }), t;
  },
  tidyRule: function(t) {
    var e = t.prop;
    return cn(e, "title"), cn(e, "info"), e;
  },
  mergeProp: function(t) {
    var e = this, r = {
      info: {
        icon: !0
      },
      title: {},
      col: {
        span: 24
      },
      wrap: {}
    };
    ["info", "wrap", "col", "title"].forEach(function(i) {
      t.prop[i] = ze([e.options[i] || {}, t.prop[i] || {}], r[i]);
    });
  },
  getDefaultOptions: function() {
    return Zi();
  },
  update: function() {
    var t = this.options.form;
    this.rule = {
      props: V({}, t),
      on: {
        submit: function(r) {
          r.preventDefault();
        }
      },
      class: [t.className, t.class, "form-create-m", this.$handle.preview ? "is-preview" : ""],
      style: t.style,
      type: "form"
    };
  },
  beforeRender: function() {
    var t = this.key, e = this.ref;
    E(this.rule, {
      key: t,
      ref: e
    });
  },
  render: function(t) {
    var e = this;
    return t.slotLen() && !this.$handle.preview && t.setSlot(void 0, function() {
      return e.makeFormBtn();
    }), this.$r(this.rule, Me(this.options.row.show) ? t.getSlots() : [this.makeRow(t)]);
  },
  makeWrap: function(t, e) {
    var r = this, i = t.prop, a = "".concat(this.key).concat(t.key), o = i.col, u = this.isTitle(i) && i.wrap.title !== !1, s = this.rule.props.col;
    delete i.wrap.title;
    var l = Me(i.wrap.show) ? e : this.$r(ze([i.wrap, {
      props: V(V({
        modelValue: t.rule.value,
        label: u ? i.title.title : void 0
      }, dn(i.wrap || {})), {}, {
        name: t.id,
        rules: t.injectValidate()
      }),
      class: this.$render.mergeClass(i.className, "fc-form-item"),
      key: "".concat(a, "fi"),
      ref: t.wrapRef,
      type: "formItem"
    }]), V({
      input: function() {
        return e;
      }
    }, u ? {
      label: function() {
        return r.makeInfo(i, a, t);
      }
    } : {}));
    return Me(s) || Me(o.show) ? l : this.makeCol(i, a, [l]);
  },
  isTitle: function(t) {
    if (this.options.form.title === !1)
      return !1;
    var e = t.title;
    return !(!e.title && !e.native || Me(e.show));
  },
  makeInfo: function(t, e, r) {
    var i = V({}, t.title), a = V({}, t.info), o = this.getSlot("title"), u = [o ? o({
      title: r.refRule.__$title.value,
      rule: r.rule,
      options: this.options
    }) : r.refRule.__$title.value], s = !Me(a.show) && (a.info || a.native) && !Me(a.icon);
    s && u[a.align !== "left" ? "unshift" : "push"](this.$r({
      type: a.icon === !0 ? "icon-warning" : a.icon,
      style: "width:1em;"
    }));
    var l = ze([i, {
      props: dn(i),
      key: "".concat(e, "tit"),
      class: "fc-form-title",
      type: i.type || "span"
    }]);
    return s && a.info && !l.props.onClick && (l.props.onClick = function() {
      ur({
        type: "warning",
        message: r.refRule.__$info.value,
        duration: 1e3
      });
    }), delete l.props.show, delete l.props.title, delete l.props.native, this.$r(l, u);
  },
  makeCol: function(t, e, r) {
    var i = t.col;
    return this.$r({
      class: this.$render.mergeClass(i.class, "fc-form-col"),
      type: "col",
      props: i || {
        span: 24
      },
      key: "".concat(e, "col")
    }, r);
  },
  makeRow: function(t) {
    var e = this.options.row || {};
    return this.$r({
      type: "row",
      props: e,
      class: this.$render.mergeClass(e.class, "fc-form-row"),
      key: "".concat(this.key, "row")
    }, t);
  },
  makeFormBtn: function() {
    var t = [];
    if (Me(this.options.submitBtn.show) || t.push(this.makeSubmitBtn()), Me(this.options.resetBtn.show) || t.push(this.makeResetBtn()), !!t.length)
      return this.$r({
        type: "cell",
        class: "fc-form-cell fc-form-footer",
        key: "".concat(this.key, "fb")
      }, t);
  },
  makeResetBtn: function() {
    var t = this, e = V({}, this.options.resetBtn), r = e.innerText;
    return delete e.innerText, delete e.click, delete e.col, delete e.show, this.$r({
      type: "button",
      props: e,
      class: "fc-reset-btn",
      style: {
        width: e.width
      },
      on: {
        click: function() {
          var a = t.$handle.api;
          t.options.resetBtn.click ? t.options.resetBtn.click(a) : a.resetFields();
        }
      },
      key: "".concat(this.key, "b2")
    }, [r]);
  },
  makeSubmitBtn: function() {
    var t = this, e = V({}, this.options.submitBtn), r = e.innerText;
    return delete e.innerText, delete e.click, delete e.col, delete e.show, this.$r({
      type: "button",
      props: e,
      class: "fc-submit-btn",
      style: {
        width: e.width
      },
      on: {
        click: function() {
          var a = t.$handle.api;
          t.options.submitBtn.click ? t.options.submitBtn.click(a) : a.submit().catch(function() {
          });
        }
      },
      key: "".concat(this.key, "b1")
    }, [r]);
  }
};
function na(n, t) {
  t === void 0 && (t = {});
  var e = t.insertAt;
  if (!(!n || typeof document > "u")) {
    var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
    i.type = "text/css", e === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = n : i.appendChild(document.createTextNode(n));
  }
}
var ra = '.form-create-m{width:100%}.form-create-m .fc-none,.form-create-m.is-preview .fc-clock{display:none!important}.form-create-m .van-field:has(.van-field__value>.van-field__body>.van-field__control>.van-field):after{display:none}.form-create-m .van-field>.van-field__value>.van-field__body>.van-field__control>.van-field:after{display:block}.form-create-m .fc-form-item>.van-field__value>.van-field__body>.van-field__control>.van-cell{padding:0}.form-create-m .fc-form-item .fc-form-item{--van-padding-md:0;padding-left:0;padding-right:0}.form-create-m>.van-row>.van-col--24:last-of-type>.van-cell:last-of-type:after{display:none}.form-create-m .fc-reset-btn{margin-top:12px}.form-create-m .fc-form-title{align-items:center;display:inline-flex}.form-create-m.is-preview .van-field__label--required:before{display:none}._fc-m-group{align-items:flex-end;display:flex;flex-direction:column;justify-content:center;min-height:38px;width:100%}._fc-m-group-disabled ._fc-m-group-add,._fc-m-group-disabled ._fc-m-group-btn{cursor:not-allowed}._fc-m-group-handle{background-color:#fff;border:1px dashed #d9d9d9;border-radius:15px;bottom:-15px;display:flex;flex-direction:row;padding:3px 8px;position:absolute;right:30px;transform:scale(1.1)}._fc-m-group-btn{cursor:pointer}._fc-m-group-idx{align-items:center;background:#eee;border-radius:15px;bottom:-15px;display:flex;font-weight:700;height:30px;justify-content:center;left:10px;position:absolute;width:30px}._fc-m-group-handle ._fc-m-group-btn+._fc-m-group-btn{margin-left:7px}._fc-m-group-container{border:1px dashed #d9d9d9;border-radius:5px;box-sizing:border-box;display:flex;flex-direction:column;margin-bottom:25px;padding:5px 5px 25px;position:relative;width:100%}._fc-m-group-arrow{height:20px;position:relative;width:20px}._fc-m-group-arrow:before{border-left:2px solid #999;border-top:2px solid #999;content:"";height:9px;left:5px;position:absolute;top:8px;transform:rotate(45deg);width:9px}._fc-m-group-arrow._fc-m-group-down{transform:rotate(180deg)}._fc-m-group-plus-minus{cursor:pointer;height:20px;position:relative;width:20px}._fc-m-group-plus-minus:after,._fc-m-group-plus-minus:before{background-color:#409eff;content:"";height:2px;left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:60%}._fc-m-group-plus-minus:before{transform:translate(-50%,-50%) rotate(90deg)}._fc-m-group-plus-minus._fc-m-group-minus:before{display:none}._fc-m-group-plus-minus._fc-m-group-minus:after{background-color:#f56c6c}._fc-m-group-add{border:1px solid rgba(64,158,255,.5);border-radius:15px;cursor:pointer;height:25px;transform:scale(1.1);width:25px}._fc-m-group-add._fc-m-group-plus-minus:after,._fc-m-group-add._fc-m-group-plus-minus:before{width:50%}';
na(ra);
function pn(n, t) {
  return b.Boolean(n) ? n = {
    show: n
  } : !b.Undef(n) && !b.Object(n) && (n = {
    show: t
  }), n;
}
function ia(n, t) {
  return {
    formEl: function() {
      return t.$manager.form();
    },
    wrapEl: function(r) {
      var i = t.getFieldCtx(r);
      if (!!i)
        return t.vm.refs[i.wrapRef];
    },
    validate: function(r) {
      return new Promise(function(i, a) {
        var o = n.children, u = [t.$manager.validate()];
        o.forEach(function(s) {
          u.push(s.validate());
        }), Promise.all(u).then(function() {
          i(!0), r && r(!0);
        }).catch(function(s) {
          a(s), r && r(s), t.vm.emit("validate-fail", s, {
            api: n
          });
        });
      });
    },
    validateField: function(r, i) {
      return new Promise(function(a, o) {
        var u = t.getFieldCtx(r);
        if (!!u) {
          var s = t.subForm[u.id], l = [t.$manager.validateField(u.id)];
          Xe(s).forEach(function(f) {
            l.push(f.validate());
          }), Promise.all(l).then(function() {
            a(null), i && i(null);
          }).catch(function(f) {
            o(f), i && i(f), t.vm.emit("validate-field-fail", f, {
              field: r,
              api: n
            });
          });
        }
      });
    },
    clearValidateState: function(r) {
      var i = this, a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      n.helper.tidyFields(r).forEach(function(o) {
        a && i.clearSubValidateState(o), t.getCtxs(o).forEach(function(u) {
          t.$manager.clearValidateState(u);
        });
      });
    },
    clearSubValidateState: function(r) {
      n.helper.tidyFields(r).forEach(function(i) {
        t.getCtxs(i).forEach(function(a) {
          var o = t.subForm[a.id];
          !o || (Array.isArray(o) ? o.forEach(function(u) {
            u.clearValidateState();
          }) : o && o.clearValidateState());
        });
      });
    },
    btn: {
      loading: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        n.submitBtnProps({
          loading: !!r
        });
      },
      disabled: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        n.submitBtnProps({
          disabled: !!r
        });
      },
      show: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        n.submitBtnProps({
          show: !!r
        });
      }
    },
    resetBtn: {
      loading: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        n.resetBtnProps({
          loading: !!r
        });
      },
      disabled: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        n.resetBtnProps({
          disabled: !!r
        });
      },
      show: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        n.resetBtnProps({
          show: !!r
        });
      }
    },
    submitBtnProps: function() {
      var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, i = pn(t.options.submitBtn, !0);
      E(i, r), t.options.submitBtn = i, n.refreshOptions();
    },
    resetBtnProps: function() {
      var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, i = pn(t.options.resetBtn, !1);
      E(i, r), t.options.resetBtn = i, n.refreshOptions();
    },
    submit: function(r, i) {
      return new Promise(function(a, o) {
        n.validate().then(function() {
          var u = n.formData();
          b.Function(r) && U(function() {
            return r(u, n);
          }), b.Function(t.options.onSubmit) && U(function() {
            return t.options.onSubmit(u, n);
          }), t.vm.emit("submit", u, n), a(u);
        }).catch(function() {
          for (var u = arguments.length, s = new Array(u), l = 0; l < u; l++)
            s[l] = arguments[l];
          b.Function(i) && U(function() {
            return i.apply(void 0, [n].concat(s));
          }), o.apply(void 0, s);
        });
      });
    }
  };
}
var xt = {
  name: "required",
  load: function(t, e, r) {
    var i = aa(t.getValue());
    if (i.required === !1)
      t.clearProp(), r.clearValidateState([e.field]);
    else {
      var a = V({
        required: !0,
        validator: function(s) {
          return !b.empty(s);
        },
        trigger: ["onChange", "onSubmit"]
      }, i);
      if (!a.message)
        a.message = e.__fc__.refRule.__$title.value + (r.getLocale() === "en" ? " is required" : "\u4E0D\u80FD\u4E3A\u7A7A");
      else {
        var o = a.message.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
        o && (a.message = r.t(o[1], {
          title: e.__fc__.refRule.__$title.value
        }));
      }
      t.getProp().validate = [a];
    }
    r.sync(e);
  },
  watch: function() {
    xt.load.apply(xt, arguments);
  }
};
function aa(n) {
  return b.Boolean(n) ? {
    required: n
  } : b.String(n) ? {
    message: n
  } : b.Undef(n) ? {
    required: !1
  } : b.Function(n) ? {
    validator: n
  } : b.Object(n) ? n : {};
}
function oa(n) {
  n.componentAlias(Qi), qr.forEach(function(t) {
    n.component(t.name, t);
  }), n.register(xt), Xi.forEach(function(t) {
    n.parser(t);
  }), Kt.props && (Kt.props.modelValue = {
    type: [String, Number, Array, Object, Boolean],
    default: ""
  });
}
function ua() {
  return Yn({
    ui: "vant",
    version: "3.2.14",
    manager: ta,
    extendApi: ia,
    install: oa,
    isMobile: !0,
    attrs: {
      normal: ["col", "wrap"],
      key: ["title", "info"]
    }
  });
}
var de = ua();
typeof window < "u" && (window.formCreateMobile = de);
de.maker;
/*!
 * @form-create/component-elm-select v3.2.0
 * (c) 2018-2024 xaboy
 * Github https://github.com/xaboy/form-create with select
 * Released under the MIT License.
 */
function hn(n, t) {
  var e = Object.keys(n);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(n);
    t && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(n, i).enumerable;
    })), e.push.apply(e, r);
  }
  return e;
}
function sa(n) {
  for (var t = 1; t < arguments.length; t++) {
    var e = arguments[t] != null ? arguments[t] : {};
    t % 2 ? hn(Object(e), !0).forEach(function(r) {
      la(n, r, e[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(e)) : hn(Object(e)).forEach(function(r) {
      Object.defineProperty(n, r, Object.getOwnPropertyDescriptor(e, r));
    });
  }
  return n;
}
function vt(n) {
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? vt = function(t) {
    return typeof t;
  } : vt = function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, vt(n);
}
function la(n, t, e) {
  return t in n ? Object.defineProperty(n, t, {
    value: e,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : n[t] = e, n;
}
function fa(n, t) {
  return Object.keys(n).reduce(function(e, r) {
    return (!t || t.indexOf(r) === -1) && e.push(n[r]), e;
  }, []);
}
var wt = {
  type: function(t, e) {
    return Object.prototype.toString.call(t) === "[object " + e + "]";
  },
  Undef: function(t) {
    return t == null;
  },
  Element: function(t) {
    return vt(t) === "object" && t !== null && t.nodeType === 1 && !wt.Object(t);
  },
  trueArray: function(t) {
    return Array.isArray(t) && t.length > 0;
  },
  Function: function(t) {
    var e = this.getType(t);
    return e === "Function" || e === "AsyncFunction";
  },
  getType: function(t) {
    var e = Object.prototype.toString.call(t);
    return /^\[object (.*)\]$/.exec(e)[1];
  },
  empty: function(t) {
    return t == null || Array.isArray(t) && Array.isArray(t) && !t.length ? !0 : typeof t == "string" && !t;
  }
};
["Date", "Object", "String", "Boolean", "Array", "Number"].forEach(function(n) {
  wt[n] = function(t) {
    return wt.type(t, n);
  };
});
function ca(n, t) {
  return {}.hasOwnProperty.call(n, t);
}
var da = "fcSelect", pa = te({
  name: da,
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
  setup: function(t) {
    var e = ne(t.formCreateInject, "options", []), r = ne(t, "modelValue"), i = function() {
      return Array.isArray(e.value) ? e.value : [];
    };
    return {
      options: i,
      value: r
    };
  },
  render: function() {
    var t = this, e, r, i = function(s, l) {
      return F(R("ElOption"), oe(s, {
        key: "" + l + "-" + s.value
      }), null);
    }, a = function(s, l) {
      return F(R("ElOptionGroup"), {
        label: s.label,
        key: "" + l + "-" + s.label
      }, {
        default: function() {
          return [wt.trueArray(s.options) && s.options.map(function(c, d) {
            return i(c, d);
          })];
        }
      });
    }, o = this.options();
    return F(R("ElSelect"), oe(this.$attrs, {
      modelValue: this.value,
      "onUpdate:modelValue": function(s) {
        return t.$emit("update:modelValue", s);
      },
      ref: "el"
    }), sa({
      default: function() {
        return [o.map(function(s, l) {
          return ca(s || "", "options") ? a(s, l) : i(s, l);
        }), (e = (r = t.$slots).default) === null || e === void 0 ? void 0 : e.call(r)];
      }
    }, fa(this.$slots, ["default"])));
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
});
/*!
 * @form-create/component-elm-tree v3.2.0
 * (c) 2018-2024 xaboy
 * Github https://github.com/xaboy/form-create with tree
 * Released under the MIT License.
 */
function ha(n) {
  return Array.isArray(n) ? n : [null, void 0, ""].indexOf(n) > -1 ? [] : [n];
}
var ma = "fcTree", va = te({
  name: ma,
  inheritAttrs: !1,
  formCreateParser: {
    mergeProp: function(t) {
      var e = t.prop.props;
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
        var t;
        this.type === "selected" ? t = this.$refs.tree.getCurrentKey() : t = this.$refs.tree.getCheckedKeys(), this.$emit("update:modelValue", t);
      }
    },
    setValue: function() {
      if (!!this.$refs.tree) {
        var t = this.type;
        t === "selected" ? this.$refs.tree.setCurrentKey(this.modelValue) : this.$refs.tree.setCheckedKeys(ha(this.modelValue));
      }
    }
  },
  render: function() {
    return F(R("ElTree"), oe(this.$attrs, {
      ref: "tree",
      onCheck: this.updateValue,
      "onNode-click": this.updateValue
    }), this.$slots);
  },
  mounted: function() {
    this.setValue(), this.$emit("fc.el", this.$refs.tree);
  }
});
/*!
 * @form-create/component-elm-upload v3.2.14
 * (c) 2018-2024 xaboy
 * Github https://github.com/xaboy/form-create with upload
 * Released under the MIT License.
 */
function mn(n, t) {
  var e = Object.keys(n);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(n);
    t && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(n, i).enumerable;
    })), e.push.apply(e, r);
  }
  return e;
}
function Bt(n) {
  for (var t = 1; t < arguments.length; t++) {
    var e = arguments[t] != null ? arguments[t] : {};
    t % 2 ? mn(Object(e), !0).forEach(function(r) {
      ga(n, r, e[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(e)) : mn(Object(e)).forEach(function(r) {
      Object.defineProperty(n, r, Object.getOwnPropertyDescriptor(e, r));
    });
  }
  return n;
}
function gt(n) {
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? gt = function(t) {
    return typeof t;
  } : gt = function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, gt(n);
}
function ga(n, t, e) {
  return t in n ? Object.defineProperty(n, t, {
    value: e,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : n[t] = e, n;
}
function ct(n) {
  return Array.isArray(n) ? n : [null, void 0, ""].indexOf(n) > -1 ? [] : [n];
}
function ya(n, t) {
  return Object.keys(n).reduce(function(e, r) {
    return (!t || t.indexOf(r) === -1) && e.push(n[r]), e;
  }, []);
}
function ba(n, t) {
  t === void 0 && (t = {});
  var e = t.insertAt;
  if (!(!n || typeof document > "u")) {
    var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
    i.type = "text/css", e === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = n : i.appendChild(document.createTextNode(n));
  }
}
var _a = "._fc-upload{width:100%}._fc-exceed .el-upload{display:none}.el-upload-list.is-disabled .el-upload{cursor:not-allowed!important}";
ba(_a);
var Jn = {
  name: "IconUpload"
}, $a = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, wa = /* @__PURE__ */ Pe("path", {
  fill: "currentColor",
  d: "M160 832h704a32 32 0 110 64H160a32 32 0 110-64zm384-578.304V704h-64V247.296L237.248 490.048 192 444.8 508.8 128l316.8 316.8-45.312 45.248L544 253.696z"
}, null, -1), Ca = [wa];
function Sa(n, t, e, r, i, a) {
  return B(), se("svg", $a, Ca);
}
Jn.render = Sa;
function vn(n, t) {
  return gt(n) === "object" ? n : {
    url: n,
    is_string: !0,
    name: Oa(n),
    uid: t
  };
}
function gn(n) {
  return Bt(Bt({}, n), {}, {
    file: n,
    value: n
  });
}
function Oa(n) {
  return ("" + n).split("/").pop();
}
var Va = "fcUpload", Fa = te({
  name: Va,
  inheritAttrs: !1,
  formCreateParser: {
    toFormValue: function(t) {
      return ct(t);
    },
    toValue: function(t, e) {
      return e.prop.props.limit === 1 ? t[0] || "" : t;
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
    this.fileList = ct(this.modelValue).map(vn).map(gn);
  },
  watch: {
    modelValue: function(t) {
      this.fileList = ct(t).map(vn).map(gn);
    }
  },
  methods: {
    handlePreview: function(t) {
      this.onPreview ? this.onPreview.apply(this, arguments) : this.listType === "text" ? window.open(t.url) : (this.previewImage = t.url, this.previewVisible = !0);
    },
    update: function(t) {
      var e = t.map(function(r) {
        return r.is_string ? r.url : r.value || r.url;
      }).filter(function(r) {
        return r !== void 0 && r.indexOf("blob:") !== 0;
      });
      this.$emit("update:modelValue", e);
    },
    handleCancel: function() {
      this.previewVisible = !1;
    },
    handleChange: function(t, e) {
      this.$emit.apply(this, ["change"].concat(Array.prototype.slice.call(arguments))), t.status === "success" && this.update(e);
    },
    handleRemove: function(t, e) {
      this.$emit.apply(this, ["remove"].concat(Array.prototype.slice.call(arguments))), this.update(e);
    }
  },
  render: function() {
    var t, e, r = this, i = ct(this.modelValue).length;
    return F("div", {
      class: "_fc-upload"
    }, [F(R("ElUpload"), oe({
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
    }), Bt({
      default: function() {
        return [((t = (e = r.$slots).default) === null || t === void 0 ? void 0 : t.call(e)) || (["text", "picture"].indexOf(r.listType) === -1 ? F(R("ElIcon"), null, {
          default: function() {
            return [F(Jn, null, null)];
          }
        }) : F(R("ElButton"), {
          type: "primary"
        }, {
          default: function() {
            return [je("\u70B9\u51FB\u4E0A\u4F20")];
          }
        }))];
      }
    }, ya(this.$slots, ["default"]))), F(R("ElDialog"), {
      appendToBody: !0,
      modal: this.previewMask,
      title: this.modalTitle,
      modelValue: this.previewVisible,
      onClose: this.handleCancel
    }, {
      default: function() {
        return [F("img", {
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
const Ve = {
  type(n, t) {
    return Object.prototype.toString.call(n) === "[object " + t + "]";
  },
  Undef(n) {
    return n == null;
  },
  Element(n) {
    return typeof n == "object" && n !== null && n.nodeType === 1 && !Ve.Object(n);
  },
  trueArray(n) {
    return Array.isArray(n) && n.length > 0;
  },
  Function(n) {
    const t = this.getType(n);
    return t === "Function" || t === "AsyncFunction";
  },
  getType(n) {
    const t = Object.prototype.toString.call(n);
    return /^\[object (.*)\]$/.exec(t)[1];
  },
  empty(n) {
    return n == null || Array.isArray(n) && Array.isArray(n) && !n.length ? !0 : typeof n == "string" && !n;
  }
};
["Date", "Object", "String", "Boolean", "Array", "Number"].forEach((n) => {
  Ve[n] = function(t) {
    return Ve.type(t, n);
  };
});
function Gn(n, t) {
  return {}.hasOwnProperty.call(n, t);
}
const tt = {
  Add: (n, t) => {
    let e, r, i;
    try {
      e = n.toString().split(".")[1].length;
    } catch {
      e = 0;
    }
    try {
      r = t.toString().split(".")[1].length;
    } catch {
      r = 0;
    }
    return i = Math.pow(10, Math.max(e, r)), (n * i + t * i) / i;
  },
  Sub: (n, t) => {
    let e, r, i;
    try {
      e = n.toString().split(".")[1].length;
    } catch {
      e = 0;
    }
    try {
      r = t.toString().split(".")[1].length;
    } catch {
      r = 0;
    }
    i = Math.pow(10, Math.max(e, r));
    let a = e >= r ? e : r;
    return Number(((n * i - t * i) / i).toFixed(a));
  },
  Mul: (n, t) => {
    let e = 0, r = n.toString(), i = t.toString();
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
  Div: (n, t) => {
    let e = 0, r = 0;
    try {
      e = n.toString().split(".")[1].length;
    } catch {
    }
    try {
      r = t.toString().split(".")[1].length;
    } catch {
    }
    let i = Number(n.toString().replace(".", "")), a = Number(t.toString().replace(".", ""));
    return i / a * Math.pow(10, r - e);
  }
}, at = {
  ADD: function(n, t) {
    return tt.Add(n, t);
  },
  SUB: function(n, t) {
    return tt.Sub(n, t);
  },
  MUL: function(n, t) {
    return tt.Mul(n, t);
  },
  DIV: function(n, t) {
    return tt.Div(n, t);
  },
  SUM: function(...n) {
    return (n || []).reduce((t, e) => tt.Add(t, Array.isArray(e) ? at.SUM(...e) : e || 0), 0);
  },
  MAX: function(...n) {
    const t = Array.isArray(n[0]) ? n[0] : n;
    return Math.max(...t.map((e) => parseFloat(e)).filter((e) => !isNaN(e)));
  },
  MIN: function(...n) {
    const t = Array.isArray(n[0]) ? n[0] : n;
    return Math.min(...t.map((e) => parseFloat(e)).filter((e) => !isNaN(e)));
  },
  ABS: function(n) {
    return parseFloat(Math.abs(n)) || 0;
  },
  AVG: function(...n) {
    const t = Array.isArray(n[0]) ? n[0] : n;
    return t.length ? tt.Div(at.SUM(t), t.length) : 0;
  },
  POWER: function(n, t) {
    return Math.pow(parseFloat(n), parseFloat(t));
  },
  RAND: function() {
    return Math.random();
  },
  CEIL: function(n) {
    return Math.ceil(parseFloat(n)) || 0;
  },
  FLOOR: function(n) {
    return Math.floor(parseFloat(n) || 0);
  },
  FIXED: function(n, t) {
    const e = Math.pow(10, t || 0);
    return (Math.floor(parseFloat(n) * e) / e).toFixed(t || 0);
  },
  ISNUMBER: function(n) {
    return n === "" || n === null ? !1 : !isNaN(Number(n));
  },
  PI: function() {
    return Number(Math.PI);
  },
  ROUND: function(n, t) {
    return n = parseFloat(n), isNaN(n) ? 0 : parseFloat(n.toFixed(parseFloat(t) || 0));
  },
  SQRT: function(n) {
    return Math.sqrt(parseFloat(n)) || 0;
  },
  TONUMBER: function(n) {
    return parseFloat(n) || 0;
  },
  NOW: function() {
    const n = new Date(), t = n.getFullYear(), e = ("0" + (n.getMonth() + 1)).slice(-2), r = ("0" + n.getDate()).slice(-2), i = ("0" + n.getHours()).slice(-2), a = ("0" + n.getMinutes()).slice(-2), o = ("0" + n.getSeconds()).slice(-2);
    return t + "-" + e + "-" + r + " " + i + ":" + a + ":" + o;
  },
  TODAY: function() {
    const n = new Date(), t = n.getFullYear(), e = ("0" + (n.getMonth() + 1)).slice(-2), r = ("0" + n.getDate()).slice(-2);
    return t + "-" + e + "-" + r;
  },
  YEAR: function(n) {
    return n ? new Date(n).getFullYear() : null;
  },
  MONTH: function(n) {
    return n ? new Date(n).getMonth() + 1 : null;
  },
  DAY: function(n) {
    return n ? new Date(n).getDate() : null;
  },
  HOUR: function(n) {
    return n ? new Date(n).getHours() : null;
  },
  MINUTE: function(n) {
    return n ? new Date(n).getMinutes() : null;
  },
  SECOND: function(n) {
    return n ? new Date(n).getSeconds() : null;
  },
  DIFFDAYS: function(n, t) {
    const e = new Date(n), r = new Date(t);
    return parseInt(Math.ceil(Math.abs(r.getTime() - e.getTime()) / (1e3 * 60 * 60 * 24)));
  },
  DIFFHOURS: function(n, t) {
    const e = new Date(n), r = new Date(t);
    return parseFloat(Math.abs(r.getTime() - e.getTime()) / (1e3 * 60 * 60)).toFixed(2);
  },
  DIFFMINUTES: function(n, t) {
    const e = new Date(n), r = new Date(t);
    return parseInt(Math.ceil(Math.abs(r.getTime() - e.getTime()) / (1e3 * 60)));
  },
  TIMESTAMP: function(n) {
    return Date.parse(n);
  },
  STARTSWITH: function(n, t) {
    return ("" + n).substring(0, ("" + t).length) === t;
  },
  EMPTY: function(n) {
    return Ve.empty(n);
  },
  NOTEMPTY: function(n) {
    return !Ve.empty(n);
  },
  LEN: function(n) {
    return Array.isArray(n) ? n.length : 0;
  },
  MOD: function(n, t) {
    return n = parseFloat(n), t = parseFloat(t), !n || !t || isNaN(n) || isNaN(t) ? 0 : n % t;
  },
  SLICELEFT: function(n, t) {
    return ("" + n).slice(0, Number(t) || 0);
  },
  SLICERIGHT: function(n, t) {
    return ("" + n).slice(Number(t) * -1);
  },
  TOLOWER: function(n) {
    return ("" + n).toLowerCase();
  },
  TOUPPER: function(n) {
    return ("" + n).toUpperCase();
  },
  INCLUDES: function(n, t) {
    return (n || "").indexOf(t || "");
  },
  REPLACE: function(n, t, e) {
    return (n || "").replace(t || "", e || "");
  },
  REPLACEALL: function(n, t, e) {
    return (n || "").replaceAll(t || "", e || "");
  },
  TRIM: function(n) {
    return (n || "").trim();
  },
  TOCHINSESAMOUNT: function(n) {
    let t = ["\u96F6", "\u58F9", "\u8D30", "\u53C1", "\u8086", "\u4F0D", "\u9646", "\u67D2", "\u634C", "\u7396"], e = ["", "\u4E07", "\u4EBF", "\u4E07\u4EBF", "\u4EBF\u4EBF"], r = ["", "\u62FE", "\u4F70", "\u4EDF"], i = ["\u89D2", "\u5206"];
    function a(d) {
      let h = "", m = "", y = 0, S = !0;
      for (; d > 0; ) {
        let M = d % 10;
        M === 0 ? S || (S = !0, m = t[M] + m) : (S = !1, h = t[M], h += r[y], m = h + m), y++, d = Math.floor(d / 10);
      }
      return m;
    }
    let o = 0, u = "", s = "", l = !1;
    if (n === 0)
      return t[0];
    let f = Math.floor(n), c = Math.round((n - f) * 100);
    for (; f > 0; ) {
      let d = f % 1e4;
      l && (s = t[0] + s), u = a(d), u += d !== 0 ? e[o] : e[0], s = u + s, l = d < 1e3 && d > 0, f = Math.floor(f / 1e4), o++;
    }
    return s && (s += "\u5143"), c > 0 ? (s += t[Math.floor(c / 10)] + i[0], c % 10 !== 0 && (s += t[c % 10] + i[1])) : s && (s += "\u6574"), s;
  },
  UNION: function(...n) {
    return (Array.isArray(n[0]) ? n[0] : n).filter((e, r, i) => i.indexOf(e) === r);
  },
  AND: function(...n) {
    return !!n.reduce((t, e) => t && e, !0);
  },
  OR: function(...n) {
    return !!n.reduce((t, e) => t || e, !1);
  },
  IF: function(n, t = !0, e = !1) {
    return n ? t : e;
  },
  DEFAULT: function(n, t) {
    return Ve.Undef(n) ? t : n;
  },
  CASE: function(...n) {
    for (let t = 0; t < n.length - 1; t += 2)
      if (n[t])
        return n[t + 1];
    return null;
  },
  COLUMN: function(n, t) {
    const e = [];
    return Array.isArray(n) && n.forEach(function(r) {
      Array.isArray(r) ? e.push(...at.COLUMN(r, t)) : r && e.push(r[t]);
    }), e;
  },
  VALUE: function(n, t, e) {
    const r = ("" + t).split(".");
    let i = n;
    for (let a = 0; a < r.length; a++)
      if (Gn(i, r[a]))
        i = i[r[a]];
      else
        return e;
    return i;
  },
  CONCAT: function(...n) {
    return "".concat(...n);
  },
  INTERSECTIONSET: function(n, t) {
    const e = [];
    for (let r = 0; r < n.length; r++) {
      const i = n[r];
      t.indexOf(i) !== -1 && e.indexOf(i) === -1 && e.push(i);
    }
    return e;
  },
  LIST: function(...n) {
    return n;
  },
  IN: function(n, t) {
    return (n || []).indexOf(t) > -1;
  },
  FALSE: function() {
    return !1;
  },
  TRUE: function() {
    return !0;
  },
  NOT: function(n) {
    return !n;
  },
  EQ: function(n, t) {
    return n === t;
  },
  GE: function(n, t) {
    return n >= t;
  },
  GT: function(n, t) {
    return n > t;
  },
  LE: function(n, t) {
    return n <= t;
  },
  LT: function(n, t) {
    return n < t;
  },
  NE: function(n, t) {
    return n !== t;
  }
};
const Be = (n, t) => {
  const e = n.__vccOpts || n;
  for (const [r, i] of t)
    e[r] = i;
  return e;
}, qn = (n) => {
  const t = [];
  return n.forEach((e) => {
    e.field && t.push(e.__fc__.id), e.children && t.push(...qn(e.children));
  }), t;
}, Da = te({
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
      default: () => fe({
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
      Form: Se(this.formCreateInject.form.$form())
    };
  },
  watch: {
    active() {
      this.init();
    },
    modelValue(n) {
      this.setValue(n);
    }
  },
  methods: {
    init() {
      this.steps.forEach((n, t) => {
        this.cacheRule[t] = {
          type: "FcRow",
          native: !0,
          display: t === this.active,
          children: n.rule
        };
      });
    },
    onPrev() {
      this.active--;
    },
    validate() {
      return new Promise((n, t) => {
        const e = qn(this.cacheRule[this.active].children);
        e.length > 0 ? this.subApi.formEl().validateField(e).then(() => {
          n();
        }).catch((r) => {
          t(r);
        }) : n();
      });
    },
    onNext() {
      this.autoValidate ? this.validate().then(() => {
        this.active++;
      }).catch((n) => {
      }) : this.active++, this.$emit("next", { active: this.active, api: this.subApi });
    },
    submit() {
      const n = () => {
        this.$emit("submit", this.subApi.formData(), this.subApi);
      };
      this.autoValidate ? this.validate().then(() => {
        n();
      }).catch((t) => {
      }) : n();
    },
    addSubApi(n) {
      this.subApi = n, this.$emit("itemMounted", n);
    },
    formData(n) {
      this.cacheValue = JSON.stringify(n), this.$emit("update:modelValue", n), this.$emit("change", n);
    },
    setValue(n) {
      const t = JSON.stringify(n);
      this.cacheValue !== t && (this.cacheValue = t, this.subApi.coverValue(n || {}));
    }
  },
  created() {
    this.init();
  }
}), Aa = { class: "_fc-step-form" };
function Ea(n, t, e, r, i, a) {
  const o = R("van-step"), u = R("van-steps"), s = R("van-button"), l = R("van-col"), f = R("van-row");
  return B(), se("div", Aa, [
    F(u, oe({ active: n.active }, n.stepsProps), {
      default: he(() => [
        (B(!0), se(_e, null, pt(n.steps, (c) => (B(), me(o, oe({ ref_for: !0 }, c.props), {
          default: he(() => [
            je(Ut(c.props.title), 1)
          ]),
          _: 2
        }, 1040))), 256))
      ]),
      _: 1
    }, 16, ["active"]),
    (B(), me(ut(n.Form), {
      option: n.options,
      rule: n.cacheRule,
      extendOption: !0,
      modelValue: n.modelValue,
      "onUpdate:api": n.addSubApi,
      onEmitEvent: n.$emit,
      "onUpdate:modelValue": n.formData
    }, null, 40, ["option", "rule", "modelValue", "onUpdate:api", "onEmitEvent", "onUpdate:modelValue"])),
    F(f, null, {
      default: he(() => [
        F(l, {
          span: 24,
          style: { "margin-top": "15px" }
        }, {
          default: he(() => [
            n.active > 0 ? (B(), me(s, {
              key: 0,
              block: "",
              size: "small",
              onClick: n.onPrev
            }, {
              default: he(() => [
                je("\u4E0A\u4E00\u6B65")
              ]),
              _: 1
            }, 8, ["onClick"])) : He("", !0),
            n.active < n.cacheRule.length - 1 ? (B(), me(s, {
              key: 1,
              block: "",
              size: "small",
              type: "primary",
              onClick: n.onNext
            }, {
              default: he(() => [
                je("\u4E0B\u4E00\u6B65")
              ]),
              _: 1
            }, 8, ["onClick"])) : He("", !0),
            n.active === n.cacheRule.length - 1 ? (B(), me(s, {
              key: 2,
              block: "",
              size: "small",
              class: "fc-clock",
              type: "primary",
              onClick: n.submit,
              style: { "margin-top": "10px" }
            }, {
              default: he(() => [
                je("\u63D0\u4EA4 ")
              ]),
              _: 1
            }, 8, ["onClick"])) : He("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    })
  ]);
}
const Ra = /* @__PURE__ */ Be(Da, [["render", Ea]]);
function nt(n, t, e) {
  n[t] = e;
}
function Wn(n, t = {}, e) {
  let r = !1;
  for (let i in t)
    if (Object.prototype.hasOwnProperty.call(t, i)) {
      let a = t[i];
      if ((r = Array.isArray(a)) || Ve.Object(a)) {
        let o = n[i] === void 0;
        if (r)
          r = !1, o && nt(n, i, []);
        else if (a._clone && e !== void 0)
          if (e)
            a = a.getRule(), o && nt(n, i, {});
          else {
            nt(n, i, a._clone());
            continue;
          }
        else
          o && nt(n, i, {});
        n[i] = Wn(n[i], a, e);
      } else
        nt(n, i, a), Ve.Undef(a) || (Ve.Undef(a.__json) || (n[i].__json = a.__json), Ve.Undef(a.__origin) || (n[i].__origin = a.__origin));
    }
  return e !== void 0 && Array.isArray(n) ? n.filter((i) => !i || !i.__ctrl) : n;
}
function Ze(n) {
  return Wn({}, { value: n }).value;
}
const ja = te({
  name: "FcPopup",
  emits: ["confirm", "submit", "validateFail"],
  props: {
    formData: Object,
    options: {
      type: Object,
      default: () => fe({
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
    formCreateInject: Object,
    title: String
  },
  data() {
    return {
      visible: !1,
      fapi: {},
      value: {},
      formRule: [],
      Form: Se(this.formCreateInject.form.$form())
    };
  },
  methods: {
    open(n) {
      this.$nextTick(() => {
        this.visible = !0, this.value = Ze(n || this.formData || {}), this.formRule = Ze(this.rule || []);
      });
    },
    close() {
      this.visible = !1;
    },
    handleConfirm() {
      this.$emit("confirm", this.fapi), this.fapi.submit().then((n) => {
        this.$emit("submit", n, this.fapi, this.close), this.autoClose && this.close();
      }).catch((n) => {
        this.$emit("validateFail", n, this.fapi);
      });
    }
  },
  mounted() {
    this.formCreateInject.api.top.bus.$on("fc.closeDialog", this.close), ar(() => {
      this.formCreateInject.api.top.bus.$off("fc.closeDialog", this.close);
    });
  }
}), Pa = { class: "_fc-popup-title" }, Ta = { class: "_fc-popup-content" }, Ia = { class: "_fc-popup-footer" };
function Ma(n, t, e, r, i, a) {
  const o = R("van-button"), u = R("van-popup");
  return B(), me(u, oe({
    class: "_fc-popup",
    closeable: ""
  }, n.$attrs, {
    show: n.visible,
    "onUpdate:show": t[1] || (t[1] = (s) => n.visible = s)
  }), {
    default: he(() => [
      Pe("div", Pa, Ut(n.title), 1),
      Pe("div", Ta, [
        (B(), me(ut(n.Form), {
          option: n.options,
          rule: n.formRule,
          extendOption: !0,
          api: n.fapi,
          "onUpdate:api": t[0] || (t[0] = (s) => n.fapi = s),
          "model-value": n.value,
          onEmitEvent: n.$emit
        }, null, 40, ["option", "rule", "api", "model-value", "onEmitEvent"]))
      ]),
      Pe("div", Ia, [
        n.footer !== !1 ? (B(), se(_e, { key: 0 }, [
          F(o, {
            block: "",
            size: "small",
            type: "primary",
            class: "fc-clock",
            onClick: n.handleConfirm
          }, {
            default: he(() => [
              je("\u786E\u5B9A")
            ]),
            _: 1
          }, 8, ["onClick"]),
          F(o, {
            block: "",
            size: "small",
            class: "fc-clock",
            style: { "margin-top": "10px" },
            onClick: n.close
          }, {
            default: he(() => [
              je("\u5173\u95ED")
            ]),
            _: 1
          }, 8, ["onClick"])
        ], 64)) : He("", !0)
      ])
    ]),
    _: 1
  }, 16, ["show"]);
}
const Na = /* @__PURE__ */ Be(ja, [["render", Ma]]);
function ka(n, t, e) {
  return `[form-create ${n}]: ${t}` + (e ? `

rule: ` + JSON.stringify(e.getRule ? e.getRule() : e) : "");
}
function xa(n, t) {
  console.error(ka("err", n, t));
}
const yn = "[[FORM-CREATE-PREFIX-", bn = "-FORM-CREATE-SUFFIX]]";
function _n(n) {
  return new Function("return " + n)();
}
function $n(n, t) {
  if (n && Ve.String(n) && n.length > 4) {
    let e = n.trim(), r = !1;
    try {
      if (e.indexOf(bn) > 0 && e.indexOf(yn) === 0)
        e = e.replace(bn, "").replace(yn, ""), r = !0;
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
        }, e.__json = n, e.__inject = !0, e;
      } else {
        if (e.indexOf("$FNX:") === 0)
          return e = _n("function($inject){" + e.substring(5) + "}"), e.__json = n, e.__inject = !0, e;
        (!t && e.indexOf("function ") === 0 && e !== "function " || !t && e.indexOf("function(") === 0 && e !== "function(") && (r = !0);
      }
      if (!r)
        return n;
      const i = _n(e);
      return i.__json = n, i;
    } catch (i) {
      xa(`\u89E3\u6790\u5931\u8D25:${e}

err: ${i}`);
      return;
    }
  }
  return n;
}
const Ba = te({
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
      let n = this.list || [];
      const t = [];
      return this.column.forEach((e) => {
        e.prop && Array.isArray(e.filter) && e.filter.length > 0 && t.push((r) => e.filter.indexOf(r[e.prop]) > -1);
      }), t.forEach((e) => {
        n = n.filter(e);
      }), n;
    }
  },
  render() {
    return Cn(be("div", {
      class: "_fc-data-table"
    }, [
      be(R("el-table"), {
        data: this.filterList,
        ...this.$attrs,
        key: this.id,
        ref: "table",
        onSortChange: (n) => {
          this.$emit("sortChange", n), n.order ? (this.orderBy = n.order === "descending" ? "DESC" : "ASC", this.order = n.prop) : (this.orderBy = "", this.order = ""), this.initPage();
        }
      }, () => {
        const n = this.column.filter((e) => e.hidden !== !0).map((e) => this.makeColumn(e));
        this.selection && n.unshift(be(R("el-table-column"), {
          type: "selection",
          width: "50px"
        }));
        const t = this.makeButtonCol();
        return t && n.push(t), this.index && n.unshift(be(R("el-table-column"), {
          type: "index",
          width: "50px"
        })), n;
      }),
      this.makePage()
    ]), [
      [Sn("loading"), this.loading]
    ]);
  },
  methods: {
    getEl() {
      return this.$refs.table;
    },
    deepGet(n, t, e) {
      t = (t || "").split(".");
      let r = 0, i = t.length;
      for (; n != null && r < i; )
        n = n[t[r++]];
      return r && r === i && n !== void 0 ? n : e;
    },
    initPage() {
      this.loading = !1, this.page && this.page.open ? (this.currentPage = 1, this.nextList()) : this.globalDataKey || this.fetch ? this.fetchData().then(({ list: n }) => {
        this.list = n;
      }) : this.list = this.data;
    },
    btnProps(n, t) {
      const e = n.prop || [], r = {
        type: n.type,
        size: n.size,
        round: e.indexOf("round") > -1,
        link: e.indexOf("link") > -1,
        plain: e.indexOf("plain") > -1,
        disabled: e.indexOf("disabled") > -1,
        onClick: (a) => {
          a.stopPropagation();
          const o = $n(n.click);
          try {
            o && o(t, this.formCreateInject.api);
          } catch (u) {
            console.error(u);
          }
          this.$emit("handleClick", { name: n.name, scope: t, column: t.row });
        }
      }, i = $n(n.handle);
      try {
        const a = i && i(r, t, this.formCreateInject.api);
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
        this.fetchData(!0).then(({ list: n, total: t }) => {
          this.list = n, this.total = t;
        });
      else {
        const n = this.data, t = this.getLimit(), e = this.currentPage * t;
        this.list = n.slice(e - t, e), this.total = n.length;
      }
    },
    fetchData(n) {
      return new Promise((t) => {
        let e = this.fetch;
        if (this.globalDataKey) {
          const r = typeof this.globalDataKey == "string" ? this.globalDataKey : this.globalDataKey.key;
          e = this.formCreateInject.api.options.globalData[r];
        }
        if (e)
          if (e.type === "fetch" || !this.globalDataKey) {
            e = { ...e };
            let r = {};
            if (n) {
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
              let l = o ? this.deepGet(a, o) : 0;
              l || (l = s.length || 0), t({ list: s, total: l });
            }).catch((a) => {
              console.error(a), this.loading = !1;
            });
          } else {
            let r = e.data || [], i = e.data.length;
            if (n) {
              const a = this.getLimit(), o = this.currentPage * a;
              r = r.slice(o - a, o), i = r.length;
            }
            t({ list: r, total: i });
          }
        else
          t({ list: [], total: 0 });
      });
    },
    changePage(n) {
      this.currentPage = n, this.nextList();
    },
    makePage() {
      if (this.page && this.page.open === !0)
        return be(R("el-pagination"), {
          layout: "prev, pager, next",
          total: this.total,
          currentPage: this.currentPage,
          "onUpdate:currentPage": (n) => {
            this.changePage(n);
          },
          class: this.page.position || "right",
          ...this.page.props || {},
          pageSize: this.page.props && this.page.props.pageSize || 20
        });
    },
    makeButtonCol() {
      if (this.button && this.button.open === !0 && this.button.column)
        return be(R("el-table-column"), {
          label: this.button.label || "\u64CD\u4F5C",
          fixed: this.button.fixed === void 0 ? "right" : this.button.fixed,
          width: this.button.width || "100px"
        }, {
          default: (n) => this.button.column.filter((t) => t.hidden !== !0).map((t) => be(R("el-button"), this.btnProps(t, n), () => [t.name]))
        });
    },
    makeColumn(n) {
      return be(R("el-table-column"), {
        label: n.label,
        prop: n.prop,
        width: n.width,
        align: n.align,
        className: n.className,
        fixed: n.fixed,
        sortable: n.sortable
      }, {
        default: !n.format || n.format === "default" ? void 0 : (t) => this.makeTd(n, t)
      });
    },
    makeTd(n, t) {
      return n.format === "custom" && n.render ? n.render(t, be, R, this.formCreateInject.api) : n.format === "tag" ? be(R("el-tag"), { disableTransitions: !0 }, () => [this.deepGet(t.row, n.prop, "")]) : n.format === "image" ? be("div", {
        class: "_fc-data-table-img-list"
      }, (() => {
        let e = this.deepGet(t.row, n.prop, "");
        return e = (Array.isArray(e) ? e : [e]).filter((r) => !!r), e.map((r, i) => be(R("el-image"), {
          src: r,
          previewSrcList: e,
          previewTeleported: !0,
          initialIndex: i,
          fit: "cover"
        }));
      })()) : "" + this.deepGet(t.row, n.prop, "");
    }
  },
  created() {
    this.initPage(), this.$watch(() => this.data && this.data.length, () => {
      !this.globalDataKey && !this.fetch && this.initPage();
    });
  }
});
const La = {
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
      const n = {};
      return this.border === !1 ? n.border = "0 none" : (this.borderColor && (n.borderColor = this.borderColor), this.borderWidth && (n.borderWidth = this.borderWidth)), n;
    }
  },
  methods: {
    initRule() {
      const n = this.rule;
      n.style || (n.style = {}), n.layout || (n.layout = []), n.row || (n.row = 1), n.col || (n.col = 1);
    },
    loadRule() {
      const n = [], t = this.rule || { row: 1, col: 1 };
      for (let r = 0; r < t.row; r++) {
        const i = [];
        n.push(i);
        for (let a = 0; a < t.col; a++)
          i.push({ rowspan: 1, colspan: 1, slot: [], show: !0 });
      }
      [...t.layout || []].forEach((r, i) => {
        if ((!r.row || r.row <= 0) && (!r.col || r.col <= 0) || !n[r.top] || !n[r.top][r.left] || !n[r.top][r.left].show) {
          t.layout.splice(i, 1);
          return;
        }
        const a = n[r.top][r.left];
        a.layout = r;
        let o = 1, u = 1;
        if (r.col && (o = r.col + r.left > t.col ? t.col - r.left : r.col, a.colspan = o), r.row && (u = r.row + r.top > t.row ? t.row - r.top : r.row, a.rowspan = u), u && o)
          for (let s = 0; s < u; s++) {
            const l = n[r.top + s];
            if (l)
              for (let f = 0; f < o; f++)
                !f && !s || (l[r.left + f] && (l[r.left + f].show = !1), a.slot.push(`${r.top + s}:${r.left + f}`));
          }
      });
      const e = (r) => !!(!r || r.layout || !r.show);
      n.forEach((r, i) => {
        r.forEach((a, o) => {
          let u = !1, s = !1;
          if (a.layout) {
            const l = a.layout.col || 1, f = a.layout.row || 1;
            for (let c = 0; c < l; c++)
              if (!n[i + f] || e(n[i + f][o + c])) {
                s = !0;
                continue;
              }
            for (let c = 0; c < f; c++)
              if (!n[i + c] || e(n[i + c][o + l])) {
                u = !0;
                continue;
              }
          } else
            u = e(r[o + 1]), s = n[i + 1] ? e(n[i + 1][o]) : !0;
          a.right = u, a.bottom = s;
        });
      }), this.lattice = n;
    }
  }
}, Ua = { class: "_fc-table" };
function Ha(n, t, e, r, i, a) {
  const o = R("el-col");
  return B(), me(o, { span: 24 }, {
    default: he(() => [
      Pe("div", Ua, [
        Pe("table", {
          border: "1",
          cellspacing: "0",
          cellpadding: "0",
          style: or(a.tableColor)
        }, [
          (B(!0), se(_e, null, pt(e.rule.row, (u, s) => (B(), se("tr", { key: s }, [
            (B(!0), se(_e, null, pt(e.rule.col, (l, f) => (B(), se(_e, {
              key: `${s}${f}`
            }, [
              i.lattice[s][f].show ? (B(), se("td", oe({
                key: 0,
                ref_for: !0
              }, i.lattice[s][f] ? { colspan: i.lattice[s][f].colspan, rowspan: i.lattice[s][f].rowspan } : {}, {
                valign: "top",
                class: i.tdClass && i.tdClass[`${s}:${f}`] || "",
                style: [a.tableColor, i.tdStyle && i.tdStyle[`${s}:${f}`] || {}]
              }), [
                yt(n.$slots, `${s}:${f}`),
                (B(!0), se(_e, null, pt(i.lattice[s][f].slot, (c) => yt(n.$slots, `${c}`)), 256))
              ], 16)) : He("", !0)
            ], 64))), 128))
          ]))), 128))
        ], 4)
      ])
    ]),
    _: 3
  });
}
const Ya = /* @__PURE__ */ Be(La, [["render", Ha]]);
const Ja = {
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
      default: () => fe({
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
      Form: Se(this.formCreateInject.form.$form()),
      copyTrs: "",
      oldValue: ""
    };
  },
  methods: {
    formChange(n, t, e, r, i) {
      i === !1 && this.updateValue();
    },
    updateValue() {
      const n = this.trs.map((e, r) => ({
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
      }), t = JSON.stringify(n);
      t !== this.oldValue && (this.oldValue = t, this.$emit("update:modelValue", n), this.$emit("change", n));
    },
    setRawData(n, t) {
      const e = this.trs[n];
      this.fapi.setChildrenFormData(e, t, !0);
    },
    updateTable() {
      const n = JSON.stringify(this.modelValue);
      this.oldValue !== n && (this.oldValue = n, this.trs = this.trs.splice(0, this.modelValue.length), this.modelValue.length || this.addRaw(), this.modelValue.forEach((t, e) => {
        this.trs[e] || this.addRaw(), this.setRawData(e, t || {});
      }), this.rule[0].children[1].children = this.trs);
    },
    delRaw(n) {
      this.disabled || (this.trs.splice(n, 1), this.updateValue(), this.trs.length ? this.trs.forEach((t) => this.updateRaw(t)) : this.addRaw(), this.$emit("delete", n));
    },
    addRaw(n) {
      if (n && this.disabled)
        return;
      const t = this.formCreateInject.form.parseJson(this.copyTrs)[0];
      this.trs.push(t), this.updateRaw(t), n && (this.$emit("add", this.trs.length), this.updateValue());
    },
    updateRaw(n) {
      const t = this.trs.indexOf(n);
      n.children[0].props.innerText = t + 1, n.children[n.children.length - 1].children[0].props.onClick = () => {
        this.delRaw(t);
      };
    },
    loadRule() {
      const n = [{
        type: "th",
        native: !0,
        class: "_fc-tf-head-idx",
        props: {
          innerText: "#"
        }
      }];
      let t = [{
        type: "td",
        class: "_fc-tf-idx",
        native: !0,
        props: {
          innerText: "0"
        }
      }];
      this.columns.forEach((e) => {
        n.push({
          type: "th",
          native: !0,
          style: e.style,
          class: e.required ? "_fc-tf-head-required" : "",
          props: {
            innerText: e.label || ""
          }
        }), t.push({
          type: "td",
          native: !0,
          children: [...e.rule || []]
        });
      }), n.push({
        type: "th",
        native: !0,
        class: "_fc-tf-edit fc-clock",
        props: {
          innerText: "\u64CD\u4F5C"
        }
      }), t.push({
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
          children: t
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
                  children: n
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
}, Ga = /* @__PURE__ */ Pe("i", {
  class: "fc-icon icon-add-circle",
  style: { "font-weight": "700" }
}, null, -1);
function qa(n, t, e, r, i, a) {
  const o = R("el-button");
  return B(), se("div", {
    class: Ht(["_fc-table-form", { "_fc-disabled": e.disabled }])
  }, [
    (B(), me(ut(i.Form), {
      option: e.options,
      rule: i.rule,
      extendOption: !0,
      disabled: e.disabled,
      onChange: a.formChange,
      api: i.fapi,
      "onUpdate:api": t[0] || (t[0] = (u) => i.fapi = u),
      onEmitEvent: n.$emit
    }, null, 40, ["option", "rule", "disabled", "onChange", "api", "onEmitEvent"])),
    !e.max || e.max > this.trs.length ? (B(), me(o, {
      key: 0,
      link: "",
      type: "primary",
      class: "fc-clock",
      onClick: t[1] || (t[1] = (u) => a.addRaw(!0))
    }, {
      default: he(() => [
        Ga,
        je(" \u6DFB\u52A0 ")
      ]),
      _: 1
    })) : He("", !0)
  ], 2);
}
const Wa = /* @__PURE__ */ Be(Ja, [["render", qa]]);
const za = {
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
      default: () => fe({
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
    "formCreateInject.preview"(n) {
      this.trs.forEach((t, e) => {
        t.children[1] && (t.children[1].children[0].props.colspan = this.rule[0].children[0].children[0].children.length - (n ? 1 : 0)), t.children[0].children[0].children[0].hidden = this.layerMax === 1 || n && !(this.modelValue && this.modelValue[e] && Array.isArray(this.modelValue[e][this.subField]) && this.modelValue[e][this.subField].length > 0);
      });
    }
  },
  data() {
    return {
      rule: [],
      trs: [],
      fapi: {},
      Form: Se(this.formCreateInject.form.$form()),
      copyTrs: "",
      oldValue: ""
    };
  },
  methods: {
    formChange(n, t, e, r, i) {
      i === !1 && this.updateValue();
    },
    updateValue() {
      const n = this.trs.map((e, r) => {
        const i = {
          ...this.modelValue[r] || {},
          ...this.fapi.getChildrenFormData(e)
        };
        return !Gn(i, this.subField) && this.modelValue[r] && (i[this.subField] = this.modelValue[r][this.subField]), i[this.subField] == null && delete i[this.subField], i;
      }), t = JSON.stringify(n);
      t !== this.oldValue && (this.oldValue = t, this.$emit("update:modelValue", n), this.$emit("change", n));
    },
    setRawData(n, t) {
      const e = this.trs[n];
      this.fapi.setChildrenFormData(e, t, !0);
    },
    updateTable() {
      const n = JSON.stringify(this.modelValue);
      this.oldValue !== n && (this.oldValue = n, this.trs = this.trs.splice(0, this.modelValue.length), this.modelValue.length || this.addRaw(), this.modelValue.forEach((t, e) => {
        this.trs[e] || this.addRaw(), this.setRawData(e, t || {});
      }), this.rule[0].children[1].children = this.trs);
    },
    delRaw(n) {
      this.disabled || (this.trs.splice(n, 1), this.updateValue(), this.trs.length ? this.trs.forEach((t) => this.updateRaw(t)) : this.addRaw(), this.$emit("delete", n));
    },
    addRaw(n) {
      if (n && this.disabled)
        return;
      const t = this.formCreateInject.form.parseJson(this.copyTrs)[0], e = {
        type: "template",
        subRule: !0,
        children: []
      };
      e.children.push(t), this.trs.push(e), this.trs.forEach((r) => this.updateRaw(r)), n && this.$emit("add", this.trs);
    },
    updateRaw(n) {
      const t = this.trs.indexOf(n), e = n.children[0];
      e.children[0].children[0].hidden = this.layerMax === 1 || this.preview && !(this.modelValue && this.modelValue[t] && Array.isArray(this.modelValue[t][this.subField]) && this.modelValue[t][this.subField].length > 0), e.children[0].children[0].props.onClick = (r) => {
        if (this.trs[t].children.length === 1) {
          if (this.disabled && !(this.modelValue && this.modelValue[t] && Array.isArray(this.modelValue[t][this.subField]) && this.modelValue[t][this.subField].length > 0))
            return;
          this.trs[t].children.push({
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
                value: [...this.modelValue[t] && this.modelValue[t][this.subField] || []],
                props: {
                  disabled: this.disabled,
                  layerMax: this.layerMax === 0 ? 0 : this.layerMax > 1 ? this.layerMax - 1 : 1,
                  max: this.max || 0,
                  columns: Ze(this.columns),
                  options: Ze(this.options)
                }
              }]
            }]
          });
        }
        const i = r.self.children[0] === "-" ? "+" : "-";
        r.self.children = [i], this.trs[t].children[1].display = i === "-";
      }, e.children[1].props.innerText = t + 1, e.children[e.children.length - 1].children[0].props.onClick = () => {
        this.delRaw(t);
      };
    },
    loadRule() {
      const n = [{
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
      let t = [{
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
        n.push({
          type: "th",
          native: !0,
          class: e.required ? "_fc-itf-head-required" : "",
          style: e.style,
          props: {
            innerText: e.label || ""
          }
        }), t.push({
          type: "td",
          native: !0,
          children: [...e.rule || []]
        });
      }), n.push({
        type: "th",
        native: !0,
        class: "_fc-itf-edit fc-clock",
        props: {
          innerText: "\u64CD\u4F5C"
        }
      }), t.push({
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
          children: t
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
                  children: n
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
}, Ka = /* @__PURE__ */ Pe("i", {
  class: "fc-icon icon-add-circle",
  style: { "font-weight": "700" }
}, null, -1);
function Xa(n, t, e, r, i, a) {
  const o = R("el-button");
  return B(), se("div", {
    class: Ht(["_fc-infinite-table-form", { "_fc-disabled": e.disabled }])
  }, [
    (B(), me(ut(i.Form), {
      option: e.options,
      rule: i.rule,
      extendOption: !0,
      onChange: a.formChange,
      disabled: e.disabled,
      api: i.fapi,
      "onUpdate:api": t[0] || (t[0] = (u) => i.fapi = u),
      onEmitEvent: n.$emit
    }, null, 40, ["option", "rule", "onChange", "disabled", "api", "onEmitEvent"])),
    !e.max || e.max > this.trs.length ? (B(), me(o, {
      key: 0,
      link: "",
      type: "primary",
      class: "fc-clock",
      onClick: t[1] || (t[1] = (u) => a.addRaw(!0))
    }, {
      default: he(() => [
        Ka,
        je(" \u6DFB\u52A0 ")
      ]),
      _: 1
    })) : He("", !0)
  ], 2);
}
const Qa = /* @__PURE__ */ Be(za, [["render", Xa]]);
const Za = {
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
      default: () => fe({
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
    "formCreateInject.preview"(n) {
      this.trs.forEach((t) => {
        const e = t.children[1].children[0].props.colspan;
        t.children[1].children[0].props.colspan = n ? e - 1 : e + 1;
      });
    }
  },
  data() {
    return {
      rule: [],
      trs: [],
      fapi: {},
      Form: Se(this.formCreateInject.form.$form()),
      copyTrs: "",
      oldValue: ""
    };
  },
  methods: {
    formChange(n, t, e, r, i) {
      i === !1 && this.updateValue();
    },
    updateValue() {
      const n = this.trs.map((e, r) => ({
        ...this.modelValue[r] || {},
        ...this.fapi.getChildrenFormData(e)
      })).filter((e) => {
        if (e == null)
          return !1;
        let r = !1;
        return Object.keys(e).forEach((i) => {
          r || (r = r || e[i] !== void 0 && e[i] !== "" && e[i] !== null && (Array.isArray(e[i]) ? !!e[i].length : !0));
        }), r;
      }), t = JSON.stringify(n);
      t !== this.oldValue && (this.oldValue = t, this.$emit("update:modelValue", n), this.$emit("change", n));
    },
    setRawData(n, t) {
      const e = this.trs[n];
      this.fapi.setChildrenFormData(e, t, !0);
    },
    updateTable() {
      const n = JSON.stringify(this.modelValue);
      this.oldValue !== n && (this.oldValue = n, this.trs = this.trs.splice(0, this.modelValue.length), this.modelValue.length || this.addRaw(), this.modelValue.forEach((t, e) => {
        this.trs[e] || this.addRaw(), this.setRawData(e, t || {});
      }), this.rule[0].children[1].children = this.trs);
    },
    delRaw(n) {
      this.disabled || (this.trs.splice(n, 1), this.updateValue(), this.trs.length ? this.trs.forEach((t) => this.updateRaw(t)) : this.addRaw(), this.$emit("delete", n));
    },
    addRaw(n) {
      if (n && this.disabled)
        return;
      const t = this.formCreateInject.form.parseJson(this.copyTrs)[0], e = {
        type: "template",
        subRule: !0,
        children: []
      };
      e.children.push(t), e.children.push({
        type: "tr",
        native: !0,
        display: !1,
        children: [{
          type: "td",
          native: !0,
          props: {
            colspan: t.children.length - (this.preview ? 1 : 0)
          },
          class: "_fc-ntf-sub",
          children: [{
            type: "TableForm",
            field: this.nestedField,
            value: [],
            props: {
              disabled: this.disabled,
              max: this.nestedMax || 0,
              columns: Ze(this.nested),
              options: Ze(this.options)
            }
          }]
        }]
      }), this.trs.push(e), this.updateRaw(e), n && this.$emit("add", this.trs);
    },
    updateRaw(n) {
      const t = this.trs.indexOf(n), e = n.children[0];
      e.children[0].children[0].props.onClick = (r) => {
        const i = r.self.children[0] === "-" ? "+" : "-";
        r.self.children = [i], this.trs[t].children[1].display = i === "-";
      }, e.children[1].props.innerText = t + 1, e.children[e.children.length - 1].children[0].props.onClick = () => {
        this.delRaw(t);
      };
    },
    loadRule() {
      const n = [{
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
      let t = [{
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
        n.push({
          type: "th",
          native: !0,
          class: e.required ? "_fc-ntf-head-required" : "",
          style: e.style,
          props: {
            innerText: e.label || ""
          }
        }), t.push({
          type: "td",
          native: !0,
          children: [...e.rule || []]
        });
      }), n.push({
        type: "th",
        native: !0,
        class: "_fc-ntf-edit fc-clock",
        props: {
          innerText: "\u64CD\u4F5C"
        }
      }), t.push({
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
          children: t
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
                  children: n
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
}, eo = /* @__PURE__ */ Pe("i", {
  class: "fc-icon icon-add-circle",
  style: { "font-weight": "700" }
}, null, -1);
function to(n, t, e, r, i, a) {
  const o = R("el-button");
  return B(), se("div", {
    class: Ht(["_fc-nested-table-form", { "_fc-disabled": e.disabled }])
  }, [
    (B(), me(ut(i.Form), {
      option: e.options,
      rule: i.rule,
      extendOption: !0,
      onChange: a.formChange,
      disabled: e.disabled,
      api: i.fapi,
      "onUpdate:api": t[0] || (t[0] = (u) => i.fapi = u),
      onEmitEvent: n.$emit
    }, null, 40, ["option", "rule", "onChange", "disabled", "api", "onEmitEvent"])),
    !e.max || e.max > this.trs.length ? (B(), me(o, {
      key: 0,
      link: "",
      type: "primary",
      class: "fc-clock",
      onClick: t[1] || (t[1] = (u) => a.addRaw(!0))
    }, {
      default: he(() => [
        eo,
        je(" \u6DFB\u52A0 ")
      ]),
      _: 1
    })) : He("", !0)
  ], 2);
}
const no = /* @__PURE__ */ Be(Za, [["render", to]]);
const ro = te({
  name: "FcCell"
}), io = {
  ref: "cell",
  class: "_fc-cell"
};
function ao(n, t, e, r, i, a) {
  return B(), se("div", io, [
    yt(n.$slots, "default")
  ], 512);
}
const oo = /* @__PURE__ */ Be(ro, [["render", ao]]), uo = te({
  name: "FcValue",
  props: ["modelValue"],
  watch: {
    modelValue(n) {
      this.$emit("change", n);
    }
  }
}), so = { class: "_fc-value" };
function lo(n, t, e, r, i, a) {
  return B(), se("div", so, Ut(n.modelValue), 1);
}
const fo = /* @__PURE__ */ Be(uo, [["render", lo]]), co = te({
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
      const { rule: n, preview: t, api: e } = this.formCreateInject, r = n.__fc__.prop;
      return {
        rule: n,
        prop: r,
        preview: t,
        api: e,
        model: r.model || {}
      };
    }
  },
  render() {
    const n = this.getSlot();
    return F(_e, {}, n ? [n(this.slotArg)] : []);
  },
  methods: {
    getSlot() {
      const n = (t) => {
        if (t) {
          let e = t.slots[this.slotName];
          return e || n(t.setupState.parent);
        }
      };
      return n(this.parentFC);
    }
  }
}), po = te({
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
      fcSubForm: zt(this.formCreateInject.form.component("fcSubForm")),
      fcGroup: zt(this.formCreateInject.form.component("fcGroup")),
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
    var n, t;
    if (this.rule)
      return this.type === "object" ? F(this.fcSubForm, {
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
      }) : this.type === "array" ? F(this.fcGroup, {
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
      }) : F(_e, {
        key: this.uni
      }, [(t = (n = this.$slots).default) == null ? void 0 : t.call(n)]);
  },
  methods: {
    loadRule() {
      let n = Ze(this.rule);
      typeof n == "string" && (n = this.formCreateInject.form.parseJson(n)), Array.isArray(n) ? this.formRule = n : typeof n == "object" && (this.formRule = n.rule || [], this.formOptions = {
        submitBtn: !1,
        resetBtn: !1,
        ...n.options || {}
      }), n != null ? ["array", "object"].indexOf(this.type) === -1 && (this.formCreateInject.rule.children = [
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
const ho = te({
  name: "fcInlineForm"
}), mo = { class: "_fc-line-form" };
function vo(n, t, e, r, i, a) {
  return B(), se("div", mo, [
    yt(n.$slots, "default")
  ]);
}
const go = /* @__PURE__ */ Be(ho, [["render", vo]]);
const yo = Object.assign || function(n) {
  for (let t, e = 1; e < arguments.length; e++)
    for (let r in t = arguments[e], t)
      Object.prototype.hasOwnProperty.call(t, r) && nt(n, r, t[r]);
  return n;
};
function bo() {
  return yo.apply(this, arguments);
}
const _o = (n, t) => On({
  message: n,
  type: t || "info",
  customClass: "_fc-message-tip"
});
function $o(n) {
  const t = document.createElement("textarea");
  t.style.position = "fixed", t.style.top = 0, t.style.left = "-9999px", t.value = n, document.body.appendChild(t), t.focus(), t.select();
  try {
    document.execCommand("copy");
  } catch {
    console.log("Oops, unable to copy");
  }
  _o("\u5DF2\u590D\u5236!", "success"), document.body.removeChild(t);
}
const wo = (n, t) => {
  let e = [n];
  const r = t.split(".");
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
}, dt = (n, t, e) => {
  const r = n.vm.setupState.top.setupState.fc.$handle;
  let i = [n.$handle];
  n.$handle !== r && i.push(r);
  let a = t;
  t.indexOf(".") > -1 && ([i, a] = wo(r, t)), i.forEach((o) => {
    Object.values(o.ctxs).forEach((u) => {
      u.rule._fc_id === a && e(u.rule, o.api);
    });
  });
}, zn = {
  openModel(n, t) {
    t.api.open(n.model);
  },
  closeModel(n, t) {
    t.api.close(n.model);
  },
  hidden(n, t, e) {
    const r = typeof n.id == "string" ? [n.id] : n.id || [];
    let i = !!n.status;
    n.compute && (i = !!e.$handle.compute(t.self.__fc__, n.formula)), r.forEach((a) => {
      dt(e, a, (o) => {
        o.hidden = i;
      });
    });
  },
  disabled(n, t, e) {
    const r = typeof n.id == "string" ? [n.id] : n.id || [];
    let i = !!n.status;
    n.compute && (i = !!e.$handle.compute(t.self.__fc__, n.formula)), r.forEach((a) => {
      dt(e, a, (o) => {
        o.props || (o.props = {}), o.props.disabled = i;
      });
    });
  },
  resetFields(n, t) {
    t.api.top.resetFields();
  },
  clearFields(n, t) {
    t.api.top.coverValue({});
  },
  validate(n, t) {
    return t.api.top.validate();
  },
  validateFields(n, t, e) {
    const r = typeof n.id == "string" ? [n.id] : n.id || [], i = [];
    return r.forEach((a) => {
      dt(e, a, (o, u) => {
        o.field && i.push(u.validateField(o.field));
      });
    }), i.length ? Promise.all(i) : void 0;
  },
  submit(n, t) {
    return t.api.top.submit();
  },
  setValue(n, t, e) {
    (n.formData || []).forEach((r) => {
      let i = r.value;
      r.compute && (i = e.$handle.compute(t.self.__fc__, r.formula)), dt(e, r.id, (a) => {
        a.value = i;
      });
    });
  },
  fetch(n, t) {
    const { append: e, response: r, fetch: i } = n;
    return e && (i.data = { ...t.api.formData(), ...i.data || {} }), new Promise((a, o) => {
      t.api.fetch(n.fetch).then((u) => {
        r && t.api.setData(r, u), a(u);
      }).catch((u) => {
        o(u);
      });
    });
  },
  copy(n, t, e) {
    let r = n.content || "";
    n.compute && (r = e.$handle.compute(t.self.__fc__, n.formula)), $o(r);
  },
  callback(n, t) {
    return n.callback && n.callback(t);
  },
  message(n) {
    On(n || {});
  }
};
function Co(n, t) {
  return n.reduce((e, r) => e.then(() => r(t)), Promise.resolve());
}
const So = function(n) {
  return {
    name: "behavior",
    load(t, e) {
      const r = t.getValue(), i = {}, a = {};
      r && Object.keys(r).forEach((o) => {
        if (Array.isArray(r[o])) {
          const u = [];
          if (r[o].forEach((s) => {
            const { method: l, config: f, expression: c, stopPropagation: d, ignoreError: h } = s;
            u.push((m) => new Promise((y) => {
              if (c && n.$handle.compute(e.__fc__, c) === !1) {
                y();
                return;
              }
              const S = (...P) => {
                (!d || n.$handle.compute(e.__fc__, d) !== !0) && y(...P);
              };
              let M;
              try {
                M = zn[l](f || {}, m, n);
              } catch (P) {
                console.error(P), h !== !1 && S();
                return;
              }
              M && M.then ? M.then(S).catch(() => {
                h !== !1 && S();
              }) : S(M);
            }));
          }), u.length) {
            const s = n.$handle.inject(e, function(l) {
              Co(u, l);
            }, e.inject || n.$handle.options.injectEvent);
            o.indexOf("hook_") > -1 ? a[o.replace("hook_", "")] = s : i[o] = s;
          }
        }
      }), t.getProp().on = i, t.getProp().hook = a;
    }
  };
};
function Oo(n) {
  n.__proto__.setBehavior = (t) => {
    bo(zn, t);
  }, n.extendApi((t) => ({
    open(e, ...r) {
      (t.el(e) || t.top.el(e)).open(...r);
    },
    close(e) {
      e ? (t.el(e) || t.top.el(e)).close() : (t.top.bus.$emit("fc.closeDialog"), t !== t.top && t.bus.$emit("fc.closeDialog"));
    }
  }));
}
const wn = {
  date: "YYYY-MM-DD",
  month: "YYYY-MM",
  datetime: "YYYY-MM-DD HH:mm:ss",
  timerange: "HH:mm:ss",
  daterange: "YYYY-MM-DD",
  monthrange: "YYYY-MM",
  datetimerange: "YYYY-MM-DD HH:mm:ss",
  year: "YYYY"
};
function Vo(n) {
  return n / 20 + "em";
}
function Fo(n) {
  var t;
  !((t = n.wrap) != null && t.class) || (n.wrap.class === "fc-wrap-top" ? (n.wrap.labelAlign = "top", delete n.wrap.class) : n.wrap.class === "fc-wrap-left" ? (n.wrap.labelAlign = "left", delete n.wrap.class) : n.wrap.class === "fc-wrap-right" && (n.wrap.labelAlign = "right", delete n.wrap.class));
}
const Kn = function(n, t, e) {
  return t.forEach((r) => {
    n.indexOf(r[e || "id"]) > -1 && n.splice(n.indexOf(r[e || "id"]), 1, r.label || r.text), Ve.trueArray(r.children) && Kn(n, r.children, e);
  }), n;
}, Do = function(n, t) {
  return t.forEach((e) => {
    n.indexOf(e.value) > -1 && (n[n.indexOf(e.value)] = e.label || e.text);
  }), n;
};
function Et(n) {
  if (n) {
    if (!Array.isArray(n))
      return [n];
  } else
    return [];
  return n;
}
function Ao(n) {
  Object.keys(at).forEach((t) => {
    n.setFormula(t, at[t]);
  }), Oo(n), n.register("behavior", So), n.setDriver("elm", {
    defaultPreview(t, e) {
      let r = t.rule.value;
      const i = t.$render.vNode.h, a = t.type, o = t.$handle.subForm[t.id], u = t.prop.readMode;
      if (u === !1 || u === "custom" || !t.input || t.rule.subForm || (Array.isArray(o) ? o.length : o) || ["fcGroup", "fcSubForm", "tableForm", "stepForm", "nestedTableForm", "infiniteTableForm"].indexOf(t.trueType) > -1)
        return t.parser.render(e, t);
      if (["radio", "select", "checkbox"].indexOf(a) > -1)
        r = Do([...Et(r)], t.prop.props.options || t.prop.props.formCreateInject.options || []).join(", ");
      else if (["timePicker", "datePicker", "slider"].indexOf(a) > -1)
        r = Array.isArray(r) ? r.join(" - ") : r;
      else if (a === "cascader")
        r = [...Et(r)], Array.isArray(r[0]) || (r = [r]), r = r.map((s) => Kn(s, t.prop.props.options || t.prop.props.formCreateInject.options || [], "value").join("/")).join(", ");
      else {
        if (a === "fcEditor" || u === "html")
          return i("div", { innerHTML: r });
        if (a === "uploader" || u === "image")
          return r = Et(r), i("div", { class: "_fc-upload" }, r.map(function(s) {
            return i("div", { class: "_fc-upload-preview" }, [
              i("van-image", { src: s, fit: "cover" })
            ]);
          }));
        (typeof r == "boolean" || a === "switch") && (r = r ? "\u662F" : "\u5426");
      }
      return i("span", { class: "_fc-read-view" }, ["" + (r == null ? "" : r)]);
    },
    updateWrap(t) {
      var r, i;
      let e = (i = (r = t.prop) == null ? void 0 : r.wrap) == null ? void 0 : i.style;
      t.prop.col && t.prop.col.span && (t.prop.col.span = 24), e && (e = Array.isArray(e) ? e : [e], e.forEach((a) => {
        delete a.marginBottom;
      })), Fo(t.prop);
    },
    updateOptions(t) {
      var e, r, i;
      ((e = t.form) == null ? void 0 : e.labelWidth) && t.form.labelWidth.indexOf("px") > -1 && (t.form.labelWidth = Vo(parseInt(t.form.labelWidth))), (r = t.form) != null && r.labelPosition && (t.form.labelAlign = t.form.labelPosition, delete t.form.labelPosition), (i = t.form) != null && i.hideRequiredAsterisk && (t.form.colon = t.form.hideRequiredAsterisk, delete t.form.hideRequiredAsterisk);
    },
    parsers: {
      inputNumber: {
        mergeProp(t) {
          t.prop.component = "vanStepper";
          const e = t.prop.props;
          e.decimalLength = e.precision, e.integer = e.precision === 0, delete e.precision;
        }
      },
      radio: {
        mergeProp(t) {
          t.prop.options && (t.prop.props.options = t.prop.options);
        }
      },
      checkbox: {
        mergeProp(t) {
          t.prop.options && (t.prop.props.options = t.prop.options);
        }
      },
      select: {
        mergeProp(t) {
          t.prop.props.multiple === !0 ? t.prop.component = pa : (t.prop.options && (t.prop.props.options = t.prop.options), t.prop.props.options = (t.prop.props.options || []).map((e) => ({
            text: e.label,
            value: e.value
          })));
        }
      },
      rate: {
        mergeProp(t) {
          t.prop.props.count = t.prop.props.max, delete t.prop.props.max;
        }
      },
      timePicker: {
        mergeProp(t) {
          t.prop.component = "elTimePicker";
          const e = t.prop.props;
          e.valueFormat || (e.valueFormat = "HH:mm:ss");
        }
      },
      datePicker: {
        mergeProp(t) {
          t.prop.component = "elDatePicker";
          const e = t.prop.props;
          e.valueFormat || (e.valueFormat = wn[e.type] || wn.date);
        }
      },
      colorPicker: {
        mergeProp(t) {
          t.prop.component = "elColorPicker";
        }
      },
      cascader: {
        mergeProp(t) {
          t.prop.component = "elCascader";
        }
      },
      elDivider: {
        mergeProp(t) {
          t.prop.component = "vanDivider";
        }
      },
      upload: {
        mergeProp(t) {
          t.prop.component = Fa;
        }
      },
      tree: {
        mergeProp(t) {
          t.prop.component = va;
        }
      },
      row: {
        mergeProp(t) {
          t.prop.component = "vanRow";
        }
      },
      col: {
        mergeProp(t) {
          t.prop.component = "vanCol", t.prop.props.xs && (t.prop.props = { ...t.prop.props, ...t.prop.props.xs });
        }
      },
      fcDialog: {
        mergeProp(t) {
          t.prop.component = "FcPopup";
        }
      },
      fcDrawer: {
        mergeProp(t) {
          t.prop.component = "FcPopup";
        }
      }
    }
  });
}
Ao(de);
de.component("FcSlot", co);
de.component("FcJson", po);
de.component("StepForm", Ra);
de.component("FcPopup", Na);
de.component("FcTable", Ya);
de.component("FcCell", oo);
de.component("FcInlineForm", go);
de.component("TableForm", Wa);
de.component("NestedTableForm", no);
de.component("InfiniteTableForm", Qa);
de.component("DataTable", Ba);
de.component("FcValue", fo);
export {
  de as default,
  Ao as useAdvanced
};
