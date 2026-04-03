import request from '@/config/axios'

// 角色级信息 VO
export interface RoleLevelVO {
  id:number
  // roleLevel: object,
  roleId: number // 角色id
  parentId: number // 父级id
  name: string // 角色级名称
  // code: string // 角色权限级字符串
  sort: number // 显示顺序
  status: number // 角色状态（0正常 1停用）
  remark: string // 备注
}

// 角色级信息 API
export const RoleLevelApi = {
  // 查询角色级信息分页
  getRoleLevelPage: async (params: any) => {
    return await request.get({ url: `/system/role-level/page`, params })
  },
  
  // 查询角色级信息不分页
  getRoleLevelList: async (params: any) => {
    return await request.get({ url: `/system/role-level/roleLevelList`, params })
  },
  
  // 查询角色级信息详情
  getRoleLevel: async (id: number) => {
    return await request.get({ url: `/system/role-level/get?id=` + id })
  },

  // 新增角色级信息
  createRoleLevel: async (data: RoleLevelVO) => {
    return await request.post({ url: `/system/role-level/create`, data })
  },

  // 修改角色级信息
  updateRoleLevel: async (data: RoleLevelVO) => {
    return await request.put({ url: `/system/role-level/update`, data })
  },

  // 删除角色级信息
  deleteRoleLevel: async (id: number) => {
    return await request.delete({ url: `/system/role-level/delete?id=` + id })
  },

  // 导出角色级信息 Excel
  exportRoleLevel: async (params) => {
    return await request.download({ url: `/system/role-level/export-excel`, params })
  },
}
