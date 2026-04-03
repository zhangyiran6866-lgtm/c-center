import request from '@/config/axios'

// 自营部门数据上报 VO
export interface DtSelftradeVO {
  id: number // 编码 自增
  platformId: number // 平台
  shopId: number // 店铺
  saleCount: number // 销量
  saleMoney: number // 销售金额
  payCount: number // 支付数量
  payMoney: number // 支付金额
  refundCount: number // 退款数量
  refundMoney: number // 退款金额
  adMoney: number // 广告费
  adDealMoney: number // 广告成交
  adRoi: string // 转化率
  status: string // 状态 s1:初始 s2:已审核 s3:驳回
}

// 自营部门数据上报 API
export const DtSelftradeApi = {
  // 查询自营部门数据上报分页
  getDtSelftradePage: async (params: any) => {
    return await request.get({ url: `/basedata/dt-selftrade/page`, params })
  },

  // 查询自营部门数据上报详情
  getDtSelftrade: async (id: number) => {
    return await request.get({ url: `/basedata/dt-selftrade/get?id=` + id })
  },

  // 新增自营部门数据上报
  createDtSelftrade: async (data: DtSelftradeVO) => {
    return await request.post({ url: `/basedata/dt-selftrade/create`, data })
  },

  // 修改自营部门数据上报
  updateDtSelftrade: async (data: DtSelftradeVO) => {
    return await request.put({ url: `/basedata/dt-selftrade/update`, data })
  },

  // 删除自营部门数据上报
  deleteDtSelftrade: async (id: number) => {
    return await request.delete({ url: `/basedata/dt-selftrade/delete?id=` + id })
  },

  // 导出自营部门数据上报 Excel
  exportDtSelftrade: async (params) => {
    return await request.download({ url: `/basedata/dt-selftrade/export-excel`, params })
  },

  // 下载用户导入模板
  importSelftradeTemplate: async ()=> {
    return request.download({ url: '/basedata/dt-selftrade/get-import-template' })
  },

  //审核自营部门数据
  auditDtSelftrade:async (params) => {
    return request.post({ url: '/basedata/dt-selftrade/audit',params })
  }
}
