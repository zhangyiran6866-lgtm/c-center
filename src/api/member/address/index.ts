import request from '@/config/axios'

// 用户收件地址 VO
export interface AddressVO {
  id: number // 收件地址编号
  userId: number // 用户编号
  name: string // 收件人名称
  mobile: string // 手机号
  areaId: number // 地区编码
  detailAddress: string // 收件详细地址
  defaultStatus: boolean // 是否默认
}

// 用户收件地址 API
export const AddressApi = {
  // 查询用户收件地址分页
  getAddressPage: async (params: any) => {
    return await request.get({ url: `/member/address/page`, params })
  },

  // 查询用户收件地址不分页
  getAddressList: async (params: any) => {
    return await request.get({ url: `/member/address/list`, params })
  },

  // 查询用户收件地址详情
  getAddress: async (id: number) => {
    return await request.get({ url: `/member/address/get?id=` + id })
  },

  // 新增用户收件地址
  createAddress: async (data: AddressVO) => {
    return await request.post({ url: `/member/address/create`, data })
  },

  // 修改用户收件地址
  updateAddress: async (data: AddressVO) => {
    return await request.put({ url: `/member/address/update`, data })
  },

  // 删除用户收件地址
  deleteAddress: async (id: number) => {
    return await request.delete({ url: `/member/address/delete?id=` + id })
  },

  // 导出用户收件地址 Excel
  exportAddress: async (params) => {
    return await request.download({ url: `/member/address/export-excel`, params })
  },
}
