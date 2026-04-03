import request from '@/config/axios'

// CRM 发票 VO
export interface InvoiceVO {
  id: number // 自增
  invoiceAmount: number // 开票金额
  contractAmount: number // 合同金额
  time: Date // 开票时间
  typeId: number // 开票类型
  enterpriseId: number // 开票主体
  titleType: number // 抬头类型
  title: number // 开票抬头
  taxNumber: string // 纳税号
  accountOpeningBank: string // 开户行
  bankAccount: string // 银行账号
  telephone: string // 电话
  address: string // 开票地址
  contactId: number // 邮递联系人
  contactMobile: string // 邮递联系方式
  contactAddress: string // 邮递详细地址
  contractId: number // 关联合同
  attachments: string // 附件
  remark: string // 备注
  electronicSeal: string // 电子印章
  processInstanceId: number // 审批流程编号
  approver: number // 审批人
  carbonCopy: number // 抄送人
  status: number // 审批状态
}

// CRM 发票 API
export const InvoiceApi = {
  // 根据会员ID查询客户信息
  getCustomerByMemberId: async (memberId: number) => {
    return await request.get({ url: `/crm/authentication-company/getByMemberId?userId=` + memberId })
  },

  // 查询需要开票的订单
  getOrderList: async (params: any) => {
    return await request.get({ url: `/trade/order/invoiceOrder`, params })
  },

  // 查询CRM 发票分页
  getInvoicePage: async (params: any) => {
    return await request.get({ url: `/crm/invoice/page`, params })
  },

  // 查询CRM 发票详情
  getInvoice: async (id: number) => {
    return await request.get({ url: `/crm/invoice/get?id=` + id })
  },

  // 新增CRM 发票
  createInvoice: async (data: InvoiceVO) => {
    return await request.post({ url: `/crm/invoice/create`, data })
  },

  // 修改CRM 发票
  updateInvoice: async (data: InvoiceVO) => {
    return await request.put({ url: `/crm/invoice/update`, data })
  },

  // 删除CRM 发票
  deleteInvoice: async (id: number) => {
    return await request.delete({ url: `/crm/invoice/delete?id=` + id })
  },

  // 导出CRM 发票 Excel
  exportInvoice: async (params) => {
    return await request.download({ url: `/crm/invoice/export-excel`, params })
  }
}