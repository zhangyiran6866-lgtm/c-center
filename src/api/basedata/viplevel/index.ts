import request from '@/config/axios'

// VIP等级 VO
export interface VipLevelVO {
  id: number // 编号
  name: string // 等级名称
  level: number // 等级
  experience: number // 升级经验
  discountPercent: number // 享受折扣
  icon: string // 等级图标
  backgroundUrl: string // 等级背景图
  status: number // 状态
}

// VIP等级 API
export const VipLevelApi = {
  // 查询VIP等级分页
  getVipLevelPage: async (params: any) => {
    return await request.get({ url: `/basedata/vip-level/page`, params })
  },

  // 查询VIP等级详情
  getVipLevel: async (id: number) => {
    return await request.get({ url: `/basedata/vip-level/get?id=` + id })
  },

  // 新增VIP等级
  createVipLevel: async (data: VipLevelVO) => {
    return await request.post({ url: `/basedata/vip-level/create`, data })
  },

  // 修改VIP等级
  updateVipLevel: async (data: VipLevelVO) => {
    return await request.put({ url: `/basedata/vip-level/update`, data })
  },

  // 删除VIP等级
  deleteVipLevel: async (id: number) => {
    return await request.delete({ url: `/basedata/vip-level/delete?id=` + id })
  },

  // 导出VIP等级 Excel
  exportVipLevel: async (params) => {
    return await request.download({ url: `/basedata/vip-level/export-excel`, params })
  },
}