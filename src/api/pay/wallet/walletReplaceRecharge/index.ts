import request from '@/config/axios'

// 会员钱包代充 VO
export interface WalletReplaceRechargeVO {
  id?: number // 自增
  userId: number | undefined // 用户编号
  ownerUserId: number | undefined // 负责人编号
  payPrice: number | undefined // 充值金额
  packageId?: number | undefined // 充值套餐
  totalPrice: number // 实际到账金额
  rechargeChannel: number | undefined // 充值渠道
  payTime: Date | undefined // 支付时间
  checkName?: number // 审核人
  checkStatus?: number // 审核状态
  checkRemark?: string // 审核批注
  checkTime?: Date // 审核时间
}

// 会员钱包代充 API
export const WalletReplaceRechargeApi = {
  // 查询会员钱包代充分页
  getWalletReplaceRechargePage: async (params: any) => {
    return await request.get({ url: `/pay/wallet-replace-recharge/page`, params })
  },

  // 查询会员钱包代充详情
  getWalletReplaceRecharge: async (id: number) => {
    return await request.get({ url: `/pay/wallet-replace-recharge/get?id=` + id })
  },

  // 新增会员钱包代充
  createWalletReplaceRecharge: async (data: WalletReplaceRechargeVO) => {
    return await request.post({ url: `/pay/wallet-replace-recharge/create`, data })
  },

  // 修改会员钱包代充
  updateWalletReplaceRecharge: async (data: WalletReplaceRechargeVO) => {
    return await request.put({ url: `/pay/wallet-replace-recharge/update`, data })
  },

  // 删除会员钱包代充
  deleteWalletReplaceRecharge: async (id: number) => {
    return await request.delete({ url: `/pay/wallet-replace-recharge/delete?id=` + id })
  },

  // 导出会员钱包代充 Excel
  exportWalletReplaceRecharge: async (params) => {
    return await request.download({ url: `/pay/wallet-replace-recharge/export-excel`, params })
  },

  // 财务审核代充值
  checkWalletReplaceRecharge: async (data) => {
    return await request.put({
      url: `/pay/wallet-replace-recharge/check?id=${data.id}&checkName=${data.checkName}&checkStatus=${data.checkStatus}&checkRemark=${data.checkRemark}&checkTime=${data.checkTime}`
    })
  },

  //上传交易凭证
  createProofRecharge: async (data: any) => {
    return await request.post({
      url: `/pay/wallet-replace-recharge/upload_transaction_vouchers`,
      data
    })
  },

  //获取交易凭证
  getProofRecharge: async (params) => {
    return await request.get({
      url: `/pay/wallet-replace-recharge/get_upload_transaction_vouchers?id=${params}`
    })
  }
}
