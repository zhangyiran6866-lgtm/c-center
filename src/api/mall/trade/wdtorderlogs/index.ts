import request from '@/config/axios'

// 旺店通订单记录 VO
export interface WdtOrderLogsVO {
  id: number // 自增
  tid: string // 原始单号
  tradeStatus: number // 平台状态 【10未确认 20待尾款 30待发货 40部分发货 50已发货 60已签收 70已完成 80已退款 90已关闭(付款前取消)】
  payStatus: number // 支付状态：0未付款 1部分付款 2已付款
  deliveryTerm: number // 发货条件：1.款到发货  2.货到付款  3.分期付款  4.挂账单
  payMethod: number // 支付方式：1.在线转账  2.现金  3.银行转账  4.邮局汇款  5.预付款  6.刷卡  7.支付宝  8.微信支付
  refundStatus: number // 退款状态： 0.无退款  1.申请退款  2.部分退款  3.全部退款
  processStatus: number // 系统状态:10.待递交 15.部分递交 20.已递交 30.部分发货 40.已发货 50.部分结算 60.已完成 70.已取消
  tradeTime: Date // 下单时间
  payTime: Date // 支付时间
}

// 旺店通订单记录 API
export const WdtOrderLogsApi = {
  // 查询旺店通订单记录分页
  getWdtOrderLogsPage: async (params: any) => {
    return await request.get({ url: `/pay/wdt-order-logs/page`, params })
  },

  // 查询旺店通订单记录详情
  getWdtOrderLogs: async (id: number) => {
    return await request.get({ url: `/pay/wdt-order-logs/get?id=` + id })
  },

  // 新增旺店通订单记录
  createWdtOrderLogs: async (data: WdtOrderLogsVO) => {
    return await request.post({ url: `/pay/wdt-order-logs/create`, data })
  },

  // 修改旺店通订单记录
  updateWdtOrderLogs: async (data: WdtOrderLogsVO) => {
    return await request.put({ url: `/pay/wdt-order-logs/update`, data })
  },

  // 删除旺店通订单记录
  deleteWdtOrderLogs: async (id: number) => {
    return await request.delete({ url: `/pay/wdt-order-logs/delete?id=` + id })
  },

  // 导出旺店通订单记录 Excel
  exportWdtOrderLogs: async (params) => {
    return await request.download({ url: `/pay/wdt-order-logs/export-excel`, params })
  }
}