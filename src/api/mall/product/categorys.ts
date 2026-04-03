import request from '@/config/axios'

// 查询商品品类列表
export function listCategory(query: any) {
  return request.get({ url: '/product/type/page', params: query })
}

// 查询商品品类详细
export function getCategory(id: number) {
  return request.get({ url: '/product/type/get', params: { id } })
}

// 新增商品品类
export function addCategory(data: any) {
  return request.post({ url: '/product/type/create', data })
}

// 修改商品品类
export function updateCategory(data: any) {
  return request.put({ url: '/product/type/update', data })
}

// 删除商品品类
export function delCategory(id:number) {
  return request.delete({ url: '/product/type/delete', params: { id } })
}

// 导出商品品类
export function exportCategory(query: any) {
  return request.download({ url: '/product/type/export-excel', query })
}
