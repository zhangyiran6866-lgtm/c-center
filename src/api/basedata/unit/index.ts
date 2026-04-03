import request from '@/config/axios'

// 商品单位信息 VO
export interface UnitVO {
  id: number // 编码自增
  name: string // 单位名称
  status: string // 状态
}

// 商品单位信息 API
export const UnitApi = {
  //查询商品单位信息全部
  getUnitList: async () => {
    return await request.get({ url: '/basedata/unit/list'})
  },

  // 查询商品单位信息分页
  getUnitPage: async (params: any) => {
    return await request.get({ url: `/basedata/unit/page`, params })
  },

  // 查询商品单位信息详情
  getUnit: async (id: number) => {
    return await request.get({ url: `/basedata/unit/get?id=` + id })
  },

  // 新增商品单位信息
  createUnit: async (data: UnitVO) => {
    return await request.post({ url: `/basedata/unit/create`, data })
  },

  // 修改商品单位信息
  updateUnit: async (data: UnitVO) => {
    return await request.put({ url: `/basedata/unit/update`, data })
  },

  // 删除商品单位信息
  deleteUnit: async (id: number) => {
    return await request.delete({ url: `/basedata/unit/delete?id=` + id })
  },

  // 导出商品单位信息 Excel
  exportUnit: async (params) => {
    return await request.download({ url: `/basedata/unit/export-excel`, params })
  },
}
