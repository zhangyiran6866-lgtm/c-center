import request from '@/config/axios'

// 商品供应商 VO
export interface SupplierVO {
  id: number // 供应商编号
  name: string // 供应商名称
  contact: string // 联系人
  mobile: string // 手机号码
  telephone: string // 联系电话
  email: string // 电子邮箱
  fax: string // 传真
  remark: string // 备注
  status: number // 开启状态
  sort: number // 排序
  taxNo: string // 纳税人识别号
  taxPercent: number // 税率
  bankName: string // 开户行
  bankAccount: string // 开户账号
  bankAddress: string // 开户地址
}

// 商品供应商 API
export const SupplierApi = {
  // 获取全部供应商信息
  getSupplierList: async () => {
    return await request.get({ url: `/basedata/supplier/list` })
  },

  // 查询商品供应商分页
  getSupplierPage: async (params: any) => {
    return await request.get({ url: `/basedata/supplier/page`, params })
  },

   // 查询商品供应商分页
   getSupplierPageList: async (params: any) => {
    return await request.get({ url: `/basedata/supplier/pageList`, params })
  },

  // 查询商品供应商详情
  getSupplier: async (id: number) => {
    return await request.get({ url: `/basedata/supplier/get?id=` + id })
  },

  // 新增商品供应商
  createSupplier: async (data: SupplierVO) => {
    return await request.post({ url: `/basedata/supplier/create`, data })
  },

  // 修改商品供应商
  updateSupplier: async (data: SupplierVO) => {
    return await request.put({ url: `/basedata/supplier/update`, data })
  },

  // 删除商品供应商
  deleteSupplier: async (id: number) => {
    return await request.delete({ url: `/basedata/supplier/delete?id=` + id })
  },

  // 导出商品供应商 Excel
  exportSupplier: async (params) => {
    return await request.download({ url: `/basedata/supplier/export-excel`, params })
  },
}
