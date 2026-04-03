import request from '@/config/axios'

// 商务达播日报数据 VO
export interface DtMinistryDeptVO {
  id: number // 住建id
  day: Date // 日期
  monday: string // 周
  platformId: number // 平台
  shopId: number // 店铺
  brandId: number // 品牌
  salesCount: number // 销量
  playPrice: number // 支付金额
  refundPrice: number // 退款金额
  salesPrice: number // 净销售额
  status: number // 状态
}

// 商务达播日报数据 API
export const DtMinistryDeptApi = {
  // 查询商务达播日报数据分页
  getDtMinistryDeptPage: async (params: any) => {
    return await request.get({ url: `/basedata/dt-ministry-dept/page`, params })
  },

  // 查询商务达播日报数据详情
  getDtMinistryDept: async (id: number) => {
    return await request.get({ url: `/basedata/dt-ministry-dept/get?id=` + id })
  },

  // 新增商务达播日报数据
  createDtMinistryDept: async (data: DtMinistryDeptVO) => {
    return await request.post({ url: `/basedata/dt-ministry-dept/create`, data })
  },

  // 修改商务达播日报数据
  updateDtMinistryDept: async (data: DtMinistryDeptVO) => {
    return await request.put({ url: `/basedata/dt-ministry-dept/update`, data })
  },

  // 删除商务达播日报数据
  deleteDtMinistryDept: async (id: number) => {
    return await request.delete({ url: `/basedata/dt-ministry-dept/delete?id=` + id })
  },

  // 下载用户导入模板
  importDtMinistryDeptTemplate: async ()=> {
    return request.download({ url: '/basedata/dt-ministry-dept/get-import-template' })
  },

  // 导出商务达播日报数据 Excel
  exportDtMinistryDept: async (params) => {
    return await request.download({ url: `/basedata/dt-ministry-dept/export-excel`, params })
  },
}
