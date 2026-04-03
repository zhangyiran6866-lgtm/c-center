import request from '@/config/axios'

// 商品图片信息 VO
export interface PicturesVO {
  id: number // 编码自增
  name: string // 图片名称
  type: string // 类型
  url: string // 图片地址
  remark: string // 备注
  status: string // 状态
}

// 商品图片信息 API
export const PicturesApi = {
  // 查询商品图片信息分页
  getPicturesPage: async (params: any) => {
    return await request.get({ url: `/basedata/pictures/page`, params })
  },

  // 查询商品图片信息不分页
  getPicturesList: async () => {
    return await request.get({ url: `/basedata/pictures/list` })
  },

  // 查询商品图片信息详情
  getPictures: async (id: number) => {
    return await request.get({ url: `/basedata/pictures/get?id=` + id })
  },

  // 新增商品图片信息
  createPictures: async (data: PicturesVO) => {
    return await request.post({ url: `/basedata/pictures/create`, data })
  },

  // 修改商品图片信息
  updatePictures: async (data: PicturesVO) => {
    return await request.put({ url: `/basedata/pictures/update`, data })
  },

  // 删除商品图片信息
  deletePictures: async (id: number) => {
    return await request.delete({ url: `/basedata/pictures/delete?id=` + id })
  },

  // 导出商品图片信息 Excel
  exportPictures: async (params) => {
    return await request.download({ url: `/basedata/pictures/export-excel`, params })
  },
}
