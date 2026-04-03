import request from '@/config/axios'

// 商品分类信息 VO
export interface CategoryVO {
  id: number // 分类编号
  parentId: number // 父分类编号
  name: string // 分类名称
  picUrl: string // 移动端分类图
  sort: number // 分类排序
  status: number // 开启状态
}

// 商品分类信息 API
export const CategoryApi = {
  // 查询商品分类信息分页
  getCategoryPage: async (params: any) => {
    return await request.get({ url: `/basedata/category/page`, params })
  },

   // 查询商品分类信息不分页
   getCategoryList: async () => {
    return await request.get({ url: `/basedata/category/list` })
  },


  // 查询商品分类信息详情
  getCategory: async (id: number) => {
    return await request.get({ url: `/basedata/category/get?id=` + id })
  },

  // 新增商品分类信息
  createCategory: async (data: CategoryVO) => {
    return await request.post({ url: `/basedata/category/create`, data })
  },

  // 修改商品分类信息
  updateCategory: async (data: CategoryVO) => {
    return await request.put({ url: `/basedata/category/update`, data })
  },

  // 删除商品分类信息
  deleteCategory: async (id: number) => {
    return await request.delete({ url: `/basedata/category/delete?id=` + id })
  },

  // 导出商品分类信息 Excel
  exportCategory: async (params) => {
    return await request.download({ url: `/basedata/category/export-excel`, params })
  },
}
