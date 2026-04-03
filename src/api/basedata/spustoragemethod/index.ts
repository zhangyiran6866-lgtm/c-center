import request from '@/config/axios'

// 商品存储方式管理 VO
export interface SpuStorageMethodVO {
  id: number // 主键id
  spuId: number // 外包商品id
  storageType: number // 存储类型（如冷藏、常温、干燥等)
  storageCondition: number // 存储条件（温度、湿度等）
  packageMethod: number // 包装方式（如散装、包装箱等）
  detailedDescription: string // 详细说明
  auditStatus: string // 审批状态
  auditRemark: string // 审批意见
}

// 商品存储方式管理 API
export const SpuStorageMethodApi = {
  // 查询商品存储方式管理分页
  getSpuStorageMethodPage: async (params: any) => {
    return await request.get({ url: `/basedata/spu-storage-method/page`, params })
  },

  // 查询商品存储方式管理详情
  getSpuStorageMethod: async (id: number) => {
    return await request.get({ url: `/basedata/spu-storage-method/get?id=` + id })
  },
  
  // 审核
  auditButton:async (data:any) =>{
    return await request.post({ url:`/basedata/spu-storage-method/audit`,data})
  },

  // 查询是否可以上线
  isOnline: async (id:number) => {
    return await request.get({ url: `/basedata/spu-storage-method/getOnline?id=` + id})
  },

  // 新增商品存储方式管理
  createSpuStorageMethod: async (data: SpuStorageMethodVO) => {
    return await request.post({ url: `/basedata/spu-storage-method/create`, data })
  },

  // 修改商品存储方式管理
  updateSpuStorageMethod: async (data: SpuStorageMethodVO) => {
    return await request.put({ url: `/basedata/spu-storage-method/update`, data })
  },

  // 删除商品存储方式管理
  deleteSpuStorageMethod: async (id: number) => {
    return await request.delete({ url: `/basedata/spu-storage-method/delete?id=` + id })
  },

  // 导出商品存储方式管理 Excel
  exportSpuStorageMethod: async (params) => {
    return await request.download({ url: `/basedata/spu-storage-method/export-excel`, params })
  },
}
