import request from '@/config/axios'

/** 用户钱包查询参数 */
export interface PayWalletUserReqVO {
  userId: number
}
/** 钱包 VO */
export interface WalletVO {
  id: number
  userId: number
  userType: number
  balance: number
  totalExpense: number
  totalRecharge: number
  freezePrice: number
  creditBalance: number
  // creditTotalExpense: number
  // creditTotalRecharge: number
  // creditFreezePrice: number
  creditLimit: number
}

/** 查询用户钱包详情 */
export const getWallet = async (params: PayWalletUserReqVO) => {
  return await request.get<WalletVO>({ url: `/pay/wallet/get`, params })
}

// 查询会员钱包列表
export const getWalletPage = async (data) => {
  return await request.post({ url: `/pay/wallet/page`, data })
}
