import request from '@/config/axios'

// 配料分类信息 VO
export interface IngredientCategoryVO {
  id: number // 分类编号
  parentId: number // 父分类编号
  name: string // 分类名称
  picUrl: string // 移动端分类图
  sort: number // 分类排序
  status: number // 开启状态
}

// 配料分类信息 API
export const IngredientCategoryApi = {
  //查询配料分类信息全部
  getIngredientCategoryList: async (params: any) => {
    return await request.get({ url: `/basedata/ingredient-category/list`, params })
  },

  // 查询配料分类信息
  getIngredientCategoryPage: async (params: any) => {
    return await request.get({ url: `/basedata/ingredient-category/list`, params })
  },

  // 审核配料分类信息
  auditButton: async (data: any) => {
    return await request.post({ url: `/basedata/ingredient-category/audit`, data })
  },

  // 查询配料分类信息详情
  getIngredientCategory: async (id: number) => {
    return await request.get({ url: `/basedata/ingredient-category/get?id=` + id })
  },

  // 新增配料分类信息
  createIngredientCategory: async (data: IngredientCategoryVO) => {
    return await request.post({ url: `/basedata/ingredient-category/create`, data })
  },

  // 修改配料分类信息
  updateIngredientCategory: async (data: IngredientCategoryVO) => {
    return await request.put({ url: `/basedata/ingredient-category/update`, data })
  },

  // 删除配料分类信息
  deleteIngredientCategory: async (id: number) => {
    return await request.delete({ url: `/basedata/ingredient-category/delete?id=` + id })
  },

  // 导出配料分类信息 Excel
  exportIngredientCategory: async (params) => {
    return await request.download({ url: `/basedata/ingredient-category/export-excel`, params })
  },
}
