import request from '@/config/axios'

// 用户授信账单 API
export const CreditStatementApi = {
  // 查询用户授信账单分页
  getUserCreditPage: async (params: any) => {
    return await request.get({ url: `/pay/credit-account-order/page`, params })
  },

  // 查询用户授信账单详情
  getUserCreditDetail: async (id: number) => {
    return await request.get({ url: `/pay/credit-account-item/page?creditAccountOrderId=` + id })
  },
  //下载
  downloadPdf:async(ids: number[])=>{
    return await request.download({ url: `/pay/credit-account-order/createCreditAccountPdf?ids=` + ids })
  },
  // 授信还款
  creditRepayment: async (data: any) => {
    return await request.post({ url: `/pay/credit-account-order/updateWalletPayCreditAccount`, data })
  }
  
}
