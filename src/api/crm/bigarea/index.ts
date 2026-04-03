import request from '@/config/axios'

/**
 * 产品区域
 */
export interface BigareaVO {
  /**
   * 区域编号
   */
  id?: number
  /**
   * 父区域编号
   */
  parentId?: number
  /**
   * 区域名称
   */
  name: string
  /**
   * 移动端区域图
   */
  picUrl: string
  /**
   * 区域排序
   */
  sort: number
  /**
   * 开启状态
   */
  status: number
}

// 创建区域信息
export const createBigarea = (data: BigareaVO) => {
  return request.post({ url: '/crm/bigarea/create', data })
}

// 更新区域信息
export const updateBigarea = (data: BigareaVO) => {
  return request.put({ url: '/crm/bigarea/update', data })
}

// 删除区域信息
export const deleteBigarea = (id: number) => {
  return request.delete({ url: `/crm/bigarea/delete?id=${id}` })
}

// 获得区域信息
export const getBigarea = (id: number) => {
  return request.get({ url: `/crm/bigarea/get?id=${id}` })
}

// 获得区域信息列表
export const getBigareaList = (params: any) => {
  return request.get({ url: '/crm/bigarea/list', params })
}
