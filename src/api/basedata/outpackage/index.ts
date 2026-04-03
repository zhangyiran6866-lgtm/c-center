import request from '@/config/axios'

// 商品外包 API
export const OutPackageApi = {
  // 查询商品外包表格
  getOutPackageTable: async (data: any) => {
    return await request.post({ url: `/basedata/spu-product-information/getSpuPageList`,data })
  },

  // 查询商品外包分页
  getOutPackagePage: async (params: any) => {
    return await request.get({ url: `/basedata/spu-product-information/page`, params })
  },

  // 查询商品外包不分页(全状态)
  getOutPackageAllList: async () => {
    return await request.get({ url: `/basedata/spu-product-information/getListAll` })
  },

  // 查询商品外包不分页(运行中)
  getOutPackageList: async () => {
    return await request.get({ url: `/basedata/spu-product-information/list` })
  },

   // 查询商品外包不分页分状态（待上线）
   getOutPackageList1: async () => {
    return await request.get({ url: `/basedata/spu-product-information/getList` })
  },

  // 查询商品体系信息 1-研发2-品牌3-生产4-物流5-销售6-品控7-财务8-日志
  getOutPackageSystem: async (params:any) => {
    return await request.get({ url:`/basedata/spu-product-information/getSpuAttribute`,params})
  },

  // 新增商品体系信息
  addOutPackageSystem: async (data:any) => {
    return await request.post({ url:`/basedata/spu-product-information/createSpuAttribute`,data})
  },

  // 查询商品外包详情
  getOutPackage: async (id: number) => {
    return await request.get({ url: `/basedata/spu-product-information/get?id=` + id })
  },

  // 新增商品外包
  createOutPackage: async (data: any) => {
    return await request.post({ url: `/basedata/spu-product-information/create`, data })
  },

  // 修改商品外包
  updateOutPackage: async (data: any) => {
    return await request.put({ url: `/basedata/spu-product-information/update`, data })
  },

  // 删除商品外包
  deleteOutPackage: async (id: number) => {
    return await request.delete({ url: `/basedata/spu-product-information/delete?id=` + id })
  },

  // 审核商品外包
  auditButton:async (data:any) =>{
    return await request.post({ url:`/basedata/spu-product-information/audit`,data})
  },

  // 查询是否可以上线
  isOnline: async (id:number) => {
    return await request.get({ url: `/basedata/spu-product-information/getOnline?id=` + id})
  },

  //升级商品外包
  upGradeOutPackage:async (data:any) => {
    return await request.post({ url:`/basedata/spu-product-information/upgrade`,data})
  },

  //查询商品外包更新日志
  getOutPackageLog: async (id:number) => {
    return await request.get({ url :`/basedata/spu-product-information/getUpgradeList?id=`+ id})
  },

  // 导出商品外包 Excel
  exportOutPackage: async (params) => {
    return await request.download({ url: `/basedata/spu-product-information/export-excel`, params })
  },
}
