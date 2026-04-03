import request from '@/config/axios'

// 吹风机学校 VO
export interface CfjSchoolVO {
  id: number // 主键
  schoolId: number // 拉取数据组合时辅助字段，对业务无影响
  title: string // 学校名称
  provinceId: number // 省id
  provinceName: string // 省名称
  cityId: number // 市id
  cityName: string // 市名称
  address: string // 学校地址(多)
  website: string // 学校官网(多)
  phone: string // 学校电话(多)
  email: string // 学校邮箱(多)
  tag: string // 学校标签(多)
  attach: string // 隶属于
  timeBuild: string // 学校创建时间
  area: string // 占地面积
  logo: string // 学校logo
  img: string // 学校图片
  code: string // 学校代码
  typeId: number // 学校类型id
  typeName: string // 学校类型名称
}

// 吹风机学校 API
export const CfjSchoolApi = {
  // 查询吹风机学校分页
  getCfjSchoolPage: async (params: any) => {
    return await request.get({ url: `/basedata/cfj-school/page`, params })
  },

  // 查询吹风机学校详情
  getCfjSchool: async (id: number) => {
    return await request.get({ url: `/basedata/cfj-school/get?id=` + id })
  },

  // 新增吹风机学校
  createCfjSchool: async (data: CfjSchoolVO) => {
    return await request.post({ url: `/basedata/cfj-school/create`, data })
  },

  // 修改吹风机学校
  updateCfjSchool: async (data: CfjSchoolVO) => {
    return await request.put({ url: `/basedata/cfj-school/update`, data })
  },

  // 删除吹风机学校
  deleteCfjSchool: async (id: number) => {
    return await request.delete({ url: `/basedata/cfj-school/delete?id=` + id })
  },

  // 导出吹风机学校 Excel
  exportCfjSchool: async (params) => {
    return await request.download({ url: `/basedata/cfj-school/export-excel`, params })
  }
}