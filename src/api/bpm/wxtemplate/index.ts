import request from '@/config/axios'

// 企微审批模板 VO
export interface WxTemplateVO {
  id: number // 编码 自增
  templateName: string // 审批模板名称
  attName: string // 属性名
  attValue: string // 属性键值
  attType: string // 属性类型
  status: string // 0：启用：1：不启用
  isNull: string // 0: 必填1：可选
}

// 企微审批模板 API
export const WxTemplateApi = {
  // 查询企微审批模板分页
  getWxTemplatePage: async (params: any) => {
    return await request.get({ url: `/bpm/wx-template/page`, params })
  },
  // 查询企微审批模板分页
  getWxTemplateList: async (params: any) => {
    return await request.get({ url: `/bpm/wx-template/list`, params })
  },
  getWxTemplateItemListById: async(wxTemplateId: any) =>{
    return await  request.get({url:`/bpm/wx-template/getWxTemplateItemListById?wxTemplateId=`+wxTemplateId})
  },
  // 查询企微审批模板详情
  getWxTemplate: async (id: number) => {
    return await request.get({ url: `/bpm/wx-template/get?id=` + id })
  },

  // 新增企微审批模板
  createWxTemplate: async (data: WxTemplateVO) => {
    return await request.post({ url: `/bpm/wx-template/create`, data })
  },

  // 修改企微审批模板
  updateWxTemplate: async (data: WxTemplateVO) => {
    return await request.put({ url: `/bpm/wx-template/update`, data })
  },

  // 删除企微审批模板
  deleteWxTemplate: async (id: number) => {
    return await request.delete({ url: `/bpm/wx-template/delete?id=` + id })
  },

  // 导出企微审批模板 Excel
  exportWxTemplate: async (params) => {
    return await request.download({ url: `/bpm/wx-template/export-excel`, params })
  },
  // 查询企微审批模板详情
  getWxTemplateDetailList: async (params: any) => {
    return await request.get({ url: `/bpm/wx-template-item/page` , params })
  },


}
