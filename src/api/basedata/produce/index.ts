import request from '@/config/axios'

// 生产商信息 VO
export interface ProduceVO {
  id: number // 编码 自增
  name: string // 生产商名称
  address: string // 地址
  contactPhone: string // 联系电话
  contactPerson: string // 联系人
  position: string // 职务
  email: string // Email
  capacity: string // 生产能力
  equipment: string // 生产设备
  esDate: Date // 成立日期
  taxNo: string // 税号
  remark: string // 备注
  status: string // 状态
  cert: string // 认证信息
  outAddress: string // 外联地址
  outTel: string // 外联电话
}

// 生产商信息 API
export const ProduceApi = {
  // 查询生产商信息分页
  getProducePage: async (params: any) => {
    return await request.get({ url: `/basedata/produce/page`, params })
  },

  // 查询生产商信息不分页
  getProduceList: async () => {
    return await request.get({ url: `/basedata/produce/list` })
  },

  // 查询生产商信息详情
  getProduce: async (id: number) => {
    return await request.get({ url: `/basedata/produce/get?id=` + id })
  },

  // 新增生产商信息
  createProduce: async (data: ProduceVO) => {
    return await request.post({ url: `/basedata/produce/create`, data })
  },

  // 修改生产商信息
  updateProduce: async (data: ProduceVO) => {
    return await request.put({ url: `/basedata/produce/update`, data })
  },

  // 删除生产商信息
  deleteProduce: async (id: number) => {
    return await request.delete({ url: `/basedata/produce/delete?id=` + id })
  },

  // 导出生产商信息 Excel
  exportProduce: async (params) => {
    return await request.download({ url: `/basedata/produce/export-excel`, params })
  },
}
