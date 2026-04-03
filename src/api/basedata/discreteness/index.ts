import request from '@/config/axios'

// 查询商品组合装
export const getProductCombinationPage = async (params: any) => {
  return await request.get({ url: `/basedata/spu-combine/page`, params })
}

// 删除商品组合装
export const deleteProductCombination = async (id: number) => {
  return await request.delete({ url: `/basedata/spu-combine/delete?id=${id}` })
}
//编辑商品组合装
export const editProductCombination = async (data: any) => {
  return await request.put({ url: `/basedata/spu-combine/update`, data })
}
//创建商品组合装
export const createProductCombination = async (data: any) => {
  return await request.get({ url: `/basedata/spu-combine/create`, data })
}
//导出商品组合装
export const downloadProductCombination = async (data: any) => {
  return await request.download({ url: `/basedata/spu-combine/export-excel`, data })
}
