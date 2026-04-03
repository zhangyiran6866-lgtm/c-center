import request from '@/config/axios'

// 商品内包 VO
export interface InPackageVO {
  id: number // 编码 自增
  name: string // 内包名称
  inVersion: string // 内包版本
  ingredientId: number // 配方ID
  packageDesignId: number // 包装ID
  productName: string // 产品名称
  productType: string // 产品类型
  standardCode: string // 产品标准代码
  storageCondition: string // 存储条件
  edibleMethod: string // 食用方法
  client: string // 委托方
  clientAddress: string // 委托方地址
  produceId: number // 生产商
  foodLicense: string // 食品许可证
  producer: string // 产地
  tip: string // 温馨提示
  nutritionalInfo: string // 营养成分
  status: string // 状态
}

// 商品内包 API
export const InPackageApi = {
  // 查询商品内包分页
  getInPackagePage: async (params: any) => {
    return await request.get({ url: `/basedata/in-package/page`, params })
  },

   // 查询商品内包列表
   getInPackageList: async () => {
    return await request.get({ url: `/basedata/in-package/list` })
  },

  //查询商品包装信息
  getInPackageInfo:async (id: number) => {
    return await request.get({ url:`/basedata/in-package/getInPackageAll?id=` + id})
  },

  // 查询商品内包详情
  getInPackage: async (id: number) => {
    return await request.get({ url: `/basedata/in-package/get?id=` + id })
  },

  //查询商品内包更新日志
  getInPackageLog: async (id:number) => {
    return await request.get({ url :`/basedata/in-package/getUpgradeList?id=`+ id})
  },

  // 新增商品内包
  createInPackage: async (data: InPackageVO) => {
    return await request.post({ url: `/basedata/in-package/create`, data })
  },

  // 修改商品内包
  updateInPackage: async (data: InPackageVO) => {
    return await request.put({ url: `/basedata/in-package/update`, data })
  },

  // 删除商品内包
  deleteInPackage: async (id: number) => {
    return await request.delete({ url: `/basedata/in-package/delete?id=` + id })
  },

  // 审核商品内包
  auditButton:async (data:any) =>{
    return await request.post({ url:`/basedata/in-package/audit`,data})
  },

  // 查询是否可以上线
  isOnline: async (id:number) => {
    return await request.get({ url: `/basedata/in-package/getOnline?id=` + id})
  },

  //升级商品内包
  upGradeInPackage:async (data:any) => {
    return await request.post({ url:`/basedata/in-package/upgrade`, data})
  },

  // 导出商品内包 Excel
  exportInPackage: async (params) => {
    return await request.download({ url: `/basedata/in-package/export-excel`, params })
  },
}
