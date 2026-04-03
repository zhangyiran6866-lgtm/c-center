/**
 * 数据字典工具类
 */
import { useDictStoreWithOut } from '@/store/modules/dict'
import { ElementPlusInfoType } from '@/types/elementPlus'

const dictStore = useDictStoreWithOut()

/**
 * 获取 dictType 对应的数据字典数组
 *
 * @param dictType 数据类型
 * @returns {*|Array} 数据字典数组
 */
export interface DictDataType {
  dictType: string
  label: string
  value: string | number | boolean
  colorType: ElementPlusInfoType | ''
  cssClass: string
}

export interface NumberDictDataType extends DictDataType {
  value: number
}

export interface StringDictDataType extends DictDataType {
  value: string
}

export const getDictOptions = (dictType: string) => {
  return dictStore.getDictByType(dictType) || []
}

export const getIntDictOptions = (dictType: string): NumberDictDataType[] => {
  // 获得通用的 DictDataType 列表
  const dictOptions: DictDataType[] = getDictOptions(dictType)
  // 转换成 number 类型的 NumberDictDataType 类型
  // why 需要特殊转换：避免 IDEA 在 v-for="dict in getIntDictOptions(...)" 时，el-option 的 key 会告警
  const dictOption: NumberDictDataType[] = []
  dictOptions.forEach((dict: DictDataType) => {
    dictOption.push({
      ...dict,
      value: parseInt(dict.value + '')
    })
  })
  return dictOption
}

export const getStrDictOptions = (dictType: string) => {
  // 获得通用的 DictDataType 列表
  const dictOptions: DictDataType[] = getDictOptions(dictType)
  // 转换成 string 类型的 StringDictDataType 类型
  // why 需要特殊转换：避免 IDEA 在 v-for="dict in getStrDictOptions(...)" 时，el-option 的 key 会告警
  const dictOption: StringDictDataType[] = []
  dictOptions.forEach((dict: DictDataType) => {
    dictOption.push({
      ...dict,
      value: dict.value + ''
    })
  })
  return dictOption
}

export const getBoolDictOptions = (dictType: string) => {
  const dictOption: DictDataType[] = []
  const dictOptions: DictDataType[] = getDictOptions(dictType)
  dictOptions.forEach((dict: DictDataType) => {
    dictOption.push({
      ...dict,
      value: dict.value + '' === 'true'
    })
  })
  return dictOption
}

/**
 * 获取指定字典类型的指定值对应的字典对象
 * @param dictType 字典类型
 * @param value 字典值
 * @return DictDataType 字典对象
 */
export const getDictObj = (dictType: string, value: any): DictDataType | undefined => {
  const dictOptions: DictDataType[] = getDictOptions(dictType)
  for (const dict of dictOptions) {
    if (dict.value === value + '') {
      return dict
    }
  }
}

/**
 * 获得字典数据的文本展示
 *
 * @param dictType 字典类型
 * @param value 字典数据的值
 * @return 字典名称
 */
export const getDictLabel = (dictType: string, value: any): string => {
  const dictOptions: DictDataType[] = getDictOptions(dictType)
  const dictLabel = ref('')
  dictOptions.forEach((dict: DictDataType) => {
    if (dict.value === value + '') {
      dictLabel.value = dict.label
    }
  })
  return dictLabel.value
}

export enum DICT_TYPE {
  USER_TYPE = 'user_type',
  PT_IN_PACKAGE_STATUS = 'PT_IN_PACKAGE_STATUS',
  COMMON_STATUS = 'common_status',
  PT_SHOP_AUDIT_STATUS = 'pt_shop_audit_status',
  PT_SHOP_STATUS = 'pt_shop_status',
  BELONGING_PLATFORM_TYPE = 'belonging_platform_type',
  BPM_SEROUIS_STATUS = 'BPM_SEROUIS_STATUS',
  BPM_PROCESSING_STATUS = 'BPM_PROCESSING_STATUS',
  BPM_COORDINATION_TYPE = 'bpm_coordination_type',
  TERMINAL = 'terminal', // 终端
  DATE_INTERVAL = 'date_interval', // 数据间隔

  // ========== SYSTEM 模块 ==========
  SYSTEM_USER_SEX = 'system_user_sex',
  SYSTEM_MENU_TYPE = 'system_menu_type',
  SYSTEM_ROLE_TYPE = 'system_role_type',
  SYSTEM_DATA_SCOPE = 'system_data_scope',
  SYSTEM_NOTICE_TYPE = 'system_notice_type',
  SYSTEM_LOGIN_TYPE = 'system_login_type',
  SYSTEM_LOGIN_RESULT = 'system_login_result',
  SYSTEM_SMS_CHANNEL_CODE = 'system_sms_channel_code',
  SYSTEM_SMS_TEMPLATE_TYPE = 'system_sms_template_type',
  SYSTEM_SMS_SEND_STATUS = 'system_sms_send_status',
  SYSTEM_SMS_RECEIVE_STATUS = 'system_sms_receive_status',
  SYSTEM_OAUTH2_GRANT_TYPE = 'system_oauth2_grant_type',
  SYSTEM_MAIL_SEND_STATUS = 'system_mail_send_status',
  SYSTEM_NOTIFY_TEMPLATE_TYPE = 'system_notify_template_type',
  SYSTEM_SOCIAL_TYPE = 'system_social_type',

  // ========== INFRA 模块 ==========
  INFRA_BOOLEAN_STRING = 'infra_boolean_string',
  INFRA_JOB_STATUS = 'infra_job_status',
  INFRA_JOB_LOG_STATUS = 'infra_job_log_status',
  INFRA_API_ERROR_LOG_PROCESS_STATUS = 'infra_api_error_log_process_status',
  INFRA_CONFIG_TYPE = 'infra_config_type',
  INFRA_CODEGEN_TEMPLATE_TYPE = 'infra_codegen_template_type',
  INFRA_CODEGEN_FRONT_TYPE = 'infra_codegen_front_type',
  INFRA_CODEGEN_SCENE = 'infra_codegen_scene',
  INFRA_FILE_STORAGE = 'infra_file_storage',
  INFRA_OPERATE_TYPE = 'infra_operate_type',

  // ========== BPM 模块 ==========
  BPM_MODEL_FORM_TYPE = 'bpm_model_form_type',
  BPM_TASK_CANDIDATE_STRATEGY = 'bpm_task_candidate_strategy',
  BPM_PROCESS_INSTANCE_STATUS = 'bpm_process_instance_status',
  BPM_TASK_STATUS = 'bpm_task_status',
  BPM_OA_LEAVE_TYPE = 'bpm_oa_leave_type',
  BPM_PROCESS_LISTENER_TYPE = 'bpm_process_listener_type',
  BPM_PROCESS_LISTENER_VALUE_TYPE = 'bpm_process_listener_value_type',

  // ========== PAY 模块 ==========
  PAY_CHANNEL_CODE = 'pay_channel_code', // 支付渠道编码类型
  PAY_ORDER_STATUS = 'pay_order_status', // 商户支付订单状态
  PAY_REFUND_STATUS = 'pay_refund_status', // 退款订单状态
  PAY_NOTIFY_STATUS = 'pay_notify_status', // 商户支付回调状态
  PAY_NOTIFY_TYPE = 'pay_notify_type', // 商户支付回调状态
  PAY_TRANSFER_STATUS = 'pay_transfer_status', // 转账订单状态
  PAY_TRANSFER_TYPE = 'pay_transfer_type', // 转账订单状态

  // ========== MP 模块 ==========
  MP_AUTO_REPLY_REQUEST_MATCH = 'mp_auto_reply_request_match', // 自动回复请求匹配类型
  MP_MESSAGE_TYPE = 'mp_message_type', // 消息类型

  // ========== Member 会员模块 ==========
  MEMBER_POINT_BIZ_TYPE = 'member_point_biz_type', // 积分的业务类型
  MEMBER_EXPERIENCE_BIZ_TYPE = 'member_experience_biz_type', // 会员经验业务类型

  // ========== MALL - 商品模块 ==========
  PRODUCT_SPU_STATUS = 'product_spu_status', //商品状态

  // ========== MALL - 交易模块 ==========
  EXPRESS_CHARGE_MODE = 'trade_delivery_express_charge_mode', //快递的计费方式
  TRADE_AFTER_SALE_STATUS = 'trade_after_sale_status', // 售后 - 状态
  TRADE_AFTER_SALE_WAY = 'trade_after_sale_way', // 售后 - 方式
  TRADE_AFTER_SALE_TYPE = 'trade_after_sale_type', // 售后 - 类型
  TRADE_ORDER_TYPE = 'trade_order_type', // 订单 - 类型
  TRADE_ORDER_STATUS = 'trade_order_status', // 订单 - 状态
  RECEIVE_STATUS = 'receive_status', // 预订单 - 状态
  TRADE_ORDER_ITEM_AFTER_SALE_STATUS = 'trade_order_item_after_sale_status', // 订单项 - 售后状态
    
  TRADE_DELIVERY_TYPE = 'trade_delivery_type', // 配送方式
  TRADE_ORDER_BANK = 'trade_order_bank', //交易银行
  BROKERAGE_ENABLED_CONDITION = 'brokerage_enabled_condition', // 分佣模式
  BROKERAGE_BIND_MODE = 'brokerage_bind_mode', // 分销关系绑定模式
  BROKERAGE_BANK_NAME = 'brokerage_bank_name', // 佣金提现银行
  BROKERAGE_WITHDRAW_TYPE = 'brokerage_withdraw_type', // 佣金提现类型
  BROKERAGE_RECORD_BIZ_TYPE = 'brokerage_record_biz_type', // 佣金业务类型
  BROKERAGE_RECORD_STATUS = 'brokerage_record_status', // 佣金状态
  BROKERAGE_WITHDRAW_STATUS = 'brokerage_withdraw_status', // 佣金提现状态
  PRODUCT_WDT_GOODS_TYPE = 'product_wdt_goods_type', // 旺店通货品类别
  TRADE_WDT_ORDER_PROCESS_STATUS = 'trade_wdt_order_process_status', // 旺店通订单系统状态
  TRADE_WDT_ORDER_REFUND_STATUS = 'trade_wdt_order_refund_status', // 旺店通订单退款状态
  TRADE_WDT_ORDER_PAY_METHOD = 'trade_wdt_order_pay_method', // 旺店通订单支付方式
  TRADE_WDT_ORDER_DELIVERY_TERM = 'trade_wdt_order_delivery_term', // 旺店通订单发货条件
  TRADE_WDT_ORDER_PAY_STATUS = 'trade_wdt_order_pay_status', // 旺店通订单支付状态
  TRADE_WDT_ORDER_TRADE_STATUS = 'trade_wdt_order_trade_status', // 旺店通订单平台状态
  WDT_SYN_ORDER_STATUS = 'wdt_syn_order_status', //同步旺店通状态
  FINANCE_CHECK_STATUS = 'finance_check_status', //审核状态
  DELIVERY_TERY = 'delivery_type', //发货类型
  GIFT_RADIO_TYPE = 'gift_ratio_type',//搭赠比例
  REFUND_CHANNEL='refund_channel',
  // ========== MALL - 营销模块 ==========
  PROMOTION_DISCOUNT_TYPE = 'promotion_discount_type', // 优惠类型
  PROMOTION_PRODUCT_SCOPE = 'promotion_product_scope', // 营销的商品范围
  PROMOTION_COUPON_TEMPLATE_VALIDITY_TYPE = 'promotion_coupon_template_validity_type', // 优惠劵模板的有限期类型
  PROMOTION_COUPON_STATUS = 'promotion_coupon_status', // 优惠劵的状态
  PROMOTION_COUPON_TAKE_TYPE = 'promotion_coupon_take_type', // 优惠劵的领取方式
  PROMOTION_ACTIVITY_STATUS = 'promotion_activity_status', // 优惠活动的状态
  PROMOTION_CONDITION_TYPE = 'promotion_condition_type', // 营销的条件类型枚举
  PROMOTION_BARGAIN_RECORD_STATUS = 'promotion_bargain_record_status', // 砍价记录的状态
  PROMOTION_COMBINATION_RECORD_STATUS = 'promotion_combination_record_status', // 拼团记录的状态
  PROMOTION_BANNER_POSITION = 'promotion_banner_position', // banner 定位

  // ========== CRM - 客户管理模块 ==========
  CRM_AUDIT_STATUS = 'crm_audit_status', // CRM 审批状态
  CRM_BIZ_TYPE = 'crm_biz_type', // CRM 业务类型
  CRM_BUSINESS_END_STATUS_TYPE = 'crm_business_end_status_type', // CRM 商机结束状态类型
  CRM_RECEIVABLE_RETURN_TYPE = 'crm_receivable_return_type', // CRM 回款的还款方式
  CRM_CUSTOMER_INDUSTRY = 'crm_customer_industry', // CRM 客户所属行业
  CRM_CUSTOMER_LEVEL = 'crm_customer_level', // CRM 客户级别
  CRM_CUSTOMER_SOURCE = 'crm_customer_source', // CRM 客户来源
  CRM_PRODUCT_STATUS = 'crm_product_status', // CRM 商品状态
  CRM_PERMISSION_LEVEL = 'crm_permission_level', // CRM 数据权限的级别
  CRM_PRODUCT_UNIT = 'crm_product_unit', // CRM 产品单位
  CRM_FOLLOW_UP_TYPE = 'crm_follow_up_type', // CRM 跟进方式
  CRM_CUSTOMER_TAG = 'crm_customer_tag', //CRM客户标签
  CRM_BOOLEAN_STRING = 'crm_boolean_string',
  CRM_ADVANCE_ORDER_STATUS = 'crm_advance_order_status',
  CRM_CUSTOMER_CATEGORY = 'crm_customer_category',
  CRM_ENTERPRISE_DOMINANT_ELECTRONIC_SEAL_STATUS = 'crm_enterprise_dominant_electronic_seal_status',
  CRM_ENTERPRISE_DOMINANT_FORBIDDEN_STATUS = 'crm_enterprise_dominant_forbidden_status',

  // ========== ERP - 企业资源计划模块  ==========
  ERP_AUDIT_STATUS = 'erp_audit_status', // ERP 审批状态
  ERP_STOCK_RECORD_BIZ_TYPE = 'erp_stock_record_biz_type', // 库存明细的业务类型

  // ========== AI - 人工智能模块  ==========
  AI_PLATFORM = 'ai_platform', // AI 平台
  AI_IMAGE_STATUS = 'ai_image_status', // AI 图片状态
  AI_MUSIC_STATUS = 'ai_music_status', // AI 音乐状态
  AI_GENERATE_MODE = 'ai_generate_mode', // AI 生成模式
  AI_WRITE_TYPE = 'ai_write_type', // AI 写作类型
  AI_WRITE_LENGTH = 'ai_write_length', // AI 写作长度
  AI_WRITE_FORMAT = 'ai_write_format', // AI 写作格式
  AI_WRITE_TONE = 'ai_write_tone', // AI 写作语气
  AI_WRITE_LANGUAGE = 'ai_write_language', // AI 写作语言

  // ==============信息标准库=================
  PT_PLATFORM_TYPE = 'pt_platform_type', //平台类型
  PT_AUDIT_STATUS = 'pt_audit_status', //审核状态
  GOOS_INGREDIENTS_STATUS = 'goos_ingredients_status', //商品配料状态
  GOODS_SUPPLIERS = 'goods_suppliers', //商品配料供应商
  INGREDIENTS_TYPE = 'ingredients_type', //商品配料类型
  REGION_TYPE = 'region_type', //区域类型分类
  JX_RB_INDEX_TYPE = 'jx_rb_index_type', //绩效日报指标类型
  JX_DATAREPORT_INDEX = 'jx_datareport_index', //日報填報指標類型
  BRAND_IMAGE_TYPE = 'brand_image_type', //品牌图片类型
  BRAND_VIDEO_TYPE = 'brand_video_type', //视频类型
  PT_LOGISTICS_PACKAGE_STATUS = 'pt_logistics_package_status', // 物流包装类型
  PACKAGE_METHOD_TYPE = 'package_method_type', // 商品打包方式
  SPU_STORAGE_TYPE = 'spu_storage_type', //商品存储类型
  PT_MEDIA_TYPE = 'pt_media_type', //合作媒体类型
  PARTNERS_MEDIA_TYPE = 'partners_media_type', //合作类型
  PACKAGE_FLAVOR_TYPE = 'package_flavor_type', //商品口味
  ORDINARY_SPU_EXAMINE_STATUS = 'ordinary_spu_examine_status', // 关联商品审核状态
  SPU_SOLID_CONTENT = 'spu_solid_content', // 商品固形物含量
  SPU_NET_CONTENT = 'spu_net_content', // 净含量

  // ==============绩效信息库=================
  JX_SHANGJI_PF_INDEX = 'jx_shangji_pf_index',
  PERFORMANCE_UNIT = 'performance_unit',
  // ========== 项目 模块 ==========
  TASK_TYPE = 'task_type', // 工作类型
  TASK_STATUS = 'task_status', //项目状态 /任务状态
  PROJECT_STAGE = 'project_stage', //项目阶段
  PT_TASK_TYPE = 'pt_task_type', // 任务类型
  APPROVAL_FLOW_STATUS = 'approval_flow_status', //流转状态
  //  BPM_SEROUIS_STATUS='bmp_serouis_status' //优先级
  TASK_NATURE = 'task_nature', //任务性质
  BT_PRODUCT_TYPE = 'bt_product_type', //产品类型
  PROJECT_STATUS = 'project_status', //项目状态
  PRODUCT_TYPE = 'product_type', //产品类型
  PRODUCT_STATUS = 'product_status', //产品状态
  EXAMINE_COMMON_STATUS = 'examine_common_status', //产品审批状态
  PROJECT_STEP_STATUS = 'project_step_status',

  // ==============绩效模版=================
  PERFORMANCE_METHOD = 'performance_method', //考核方式
  PERFORMANCE_STANDARD = 'performance_standard', //评定标准
  SCORE_RULES_CALMETHOD = 'score_rules_calmethod', //计算方式
  RULES_CALMETHOD = 'rules_calmethod', // 关联规则
  RULE_DETAIL_CALMETHOD = 'rule_detail_calmethod', // 关联规则
  RULE_DETAIL_STRING_CALMETHOD = 'rule_detail_string_calmethod', // 关联规则字符串

  // ==============授信模版=================
  USER_CREDIT_RECORD_STATUS = 'user_credit_record_status',

  // ==============经销商=================
  DEALER_TYPE = 'dealer_type',
  // ==============表单=================
  FORM_TYPE = 'form_type',
  CHECK_STATUS = 'CHECK_STATUS',
  SCHEDULE_TYPE = 'schedule_type',
  TASK_PROJECT = 'task_project'
}
