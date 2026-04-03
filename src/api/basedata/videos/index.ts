import request from '@/config/axios'

// 商品视频信息 VO
export interface VideosVO {
  id: number // 编码 自增
  name: string // 视频名称
  type: string // 分类
  url: string // 视频地址
  remark: string // 备注
  status: string // 状态
}

// 商品视频信息 API
export const VideosApi = {
  // 查询商品视频信息分页
  getVideosPage: async (params: any) => {
    return await request.get({ url: `/basedata/videos/page`, params })
  },

  // 查询商品视频信息不分页
  getVideosList: async () => {
    return await request.get({ url: `/basedata/videos/list` })
  },

  // 查询商品视频信息详情
  getVideos: async (id: number) => {
    return await request.get({ url: `/basedata/videos/get?id=` + id })
  },

  // 新增商品视频信息
  createVideos: async (data: VideosVO) => {
    return await request.post({ url: `/basedata/videos/create`, data })
  },

  // 修改商品视频信息
  updateVideos: async (data: VideosVO) => {
    return await request.put({ url: `/basedata/videos/update`, data })
  },

  // 删除商品视频信息
  deleteVideos: async (id: number) => {
    return await request.delete({ url: `/basedata/videos/delete?id=` + id })
  },

  // 导出商品视频信息 Excel
  exportVideos: async (params) => {
    return await request.download({ url: `/basedata/videos/export-excel`, params })
  },
}
