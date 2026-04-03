import request from '@/config/axios'

// 市场数据上报 VO
export interface DtMarketDepartmentVO {
  id: number // 主键id
  orderNumber: string // 订单编号
  perpareOrderNumber: string // 预订单编码
  performanceTime: Date // 业绩时间
  region: string // 区域
  raleName: string // 销售名称
  city: string // 城市
  customName: string // 客户名称
  recipientName: string // 收件人姓名
  recipientPhone: string // 收件人电话
  address: string // 收货地址
  salesAmount: number // 销售金额
  cost: number // 成本
  expressFee: number // 快递费
  profit: number // 利润
  profitMargin: number // 利润率
  remark: string // 备注
  shopName: string // 商品名称
  actualQuantity: number // 实际数量
  giftQuantity: number // 搭赠数量
  merchantCode: string // 商家编码
  freight: number // 运费
  salesVolume: number // 销售额
  weight: number // 重量
  specifications: string // 规格
  taste: string // 口味
  attribute: string // 属性
  status: number // 开启状态
}

// 市场数据上报 API
export const DtMarketDepartmentApi = {
  // 查询市场数据上报分页
  getDtMarketDepartmentPage: async (params: any) => {
    return await request.get({ url: `/basedata/dt-market-department/page`, params })
  },

  // 查询市场数据上报详情
  getDtMarketDepartment: async (id: number) => {
    return await request.get({ url: `/basedata/dt-market-department/get?id=` + id })
  },

  // 新增市场数据上报
  createDtMarketDepartment: async (data: DtMarketDepartmentVO) => {
    return await request.post({ url: `/basedata/dt-market-department/create`, data })
  },

  // 修改市场数据上报
  updateDtMarketDepartment: async (data: DtMarketDepartmentVO) => {
    return await request.put({ url: `/basedata/dt-market-department/update`, data })
  },

  // 删除市场数据上报
  deleteDtMarketDepartment: async (id: number) => {
    return await request.delete({ url: `/basedata/dt-market-department/delete?id=` + id })
  },

  // 下载用户导入模板
  importDtMarketDepartmentTemplate: async ()=> {
    return request.download({ url: '/basedata/dt-market-department/get-import-template' })
  },

  // 导出市场数据上报 Excel
  exportDtMarketDepartment: async (params) => {
    return await request.download({ url: `/basedata/dt-market-department/export-excel`, params })
  },
}
