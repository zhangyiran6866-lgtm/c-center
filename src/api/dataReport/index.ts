import request from '@/config/axios'
import { getUsersByDeptid } from '../system/user'

// 日报指标数据类型配置 VO
export interface DateIndicatorVO {
  id: number // id
  name: string // 指标类型名称,如:数值,文本,日期,长文本,特殊: 店铺, 部门
  type: number // 任务指标类型,date_type类型为select时,要根据对应字典规定的数据进行设定,其他dataType,均为0
  dataType: string // 指标对应数据类型,作用生成对应表字段类型
}

// 获取人员 API
export const userApi = {
   //获取列表
   getUsersByDeptId:async(data:any)=>{
    return await request.post({ url :'/system/user/getPersonPageByDept',data})
  },

  //根据指定人员ID获取人员信息
  getUserByIds:async(ids)=>{
    const data = {
      userIds:ids
    }
    return await request.post({ url :`/human/formula-template/getFormulaTemplateUserByIds`,data})
  },

  // 模板导入
  importTemplate:async(data:any)=>{
    return await request.upload({ url :'/human/template-input/importReportData',data})
  },

  // 模板导出
  exportTemplate:async(data:any)=>{
    return await request.post({ url :'/human/template-input/exportReportData',data})
  }
}

// 日报模板 API
export const dateTemplate = {
  //获取日报模板列表分页
  getDateTemplatePage:async(params:any)=>{
    return await request.get({ url :'/human/template-input/page',params})
  },

  // 获取日报模板列表不分页
  getDateTemplateList:async(id?:number) => {
    return await request.get({url :`/human/template-input/getTemplateInputList?departmentId=${id}`})
  },

  // 获取日报模板列表不分页派发给指定成员
  getDateTemplateListByUser:async() => {
    return await request.get({url :`/human/template-input/getTemplateInputOwnerList`})
  },

  // 获取日报模板的派发人员
  getDateTemplateUser:async(id:number) => {
    return await request.get({ url:`/human/template-input/getTemplateInputOwnerUserList?templateInputId=${id}`})
  },

  //获取日报模板详情
  getDateTemplate:async(id:number)=>{
    return await request.get({ url :`/human/template-input/get?id=${id}`})
  },

  //新建日报模板
  createDateTemplate:async(data:any)=>{
    return await request.post({ url :'/human/template-input/create',data})
  },

  //编辑日报模板
  updateDateTemplate:async(data:any)=>{
    return await request.put({ url :'/human/template-input/update',data})
  },

  //删除日报模板
  deleteDateTemplate:async(id:any)=>{
    return await request.delete({ url :`/human/template-input/delete?id=${id}`})
  },

  //获取要填报的日报项
  getDateTemplateItem:async(data:any)=>{
    return await request.post({ url:`/human/template-input-field/list?`,data})
  },

  // 删除日报填报项
  deleteTemplateItem:async(data:any)=>{
    return await request.post({ url:`/human/template-input/deleteReportData`,data})
  },

  //日报派发
  sendDateTemplateItem:async(data)=>{
    return await request.post({ url:`/human/template-input/send`,data})
  }

}

// 日报指标API
export const indicatorApi = {
  //查询日报指标
  getIndicator:async (data:any)=>{
    return await request.post({ url:'/human/template-input-field/page',data})
  },

  //删除日报指标
  deleteIndicator:async (id:number)=>{
    return await request.delete({ url:`/human/template-input-field/delete?id=${id}`})
  },

  //新增日报指标
  createIndicator:async(data:any)=>{
    return await request.post({ url:`/human/template-input-field/create`,data})
  }
}

// 日报指标数据类型配置 API
export const DateIndicatorApi = {
  // 查询日报指标数据类型配置分页
  getDateIndicatorPage: async (params: any) => {
    return await request.get({ url: `/human/template-input-data-type-resources/page`, params })
  },

  // 查询日报指标数据类型配置不分页
  getDateIndicatorList: async () => {
    return await request.get({ url: `/human/template-input-data-type-resources/list` })
  },

  // 查询日报指标数据类型配置详情
  getDateIndicator: async (id: number) => {
    return await request.get({ url: `/human/template-input-data-type-resources/get?id=` + id })
  },

  // 新增日报指标数据类型配置
  createDateIndicator: async (data: DateIndicatorVO) => {
    return await request.post({ url: `/human/template-input-data-type-resources/create`, data })
  },

  // 修改日报指标数据类型配置
  updateDateIndicator: async (data: DateIndicatorVO) => {
    return await request.put({ url: `/human/template-input-data-type-resources/update`, data })
  },

  // 删除日报指标数据类型配置
  deleteDateIndicator: async (id: number) => {
    return await request.delete({ url: `/human/template-input-data-type-resources/delete?id=` + id })
  },

  // 导出日报指标数据类型配置 Excel
  exportDateIndicator: async (params) => {
    return await request.download({ url: `/human/template-input-data-type-resources/export-excel`, params })
  }
}


// 日报填报相关 API
export const TemplateInputApi = {

  //新建日报填报
  createReportData:async(data:any)=>{
    return await request.post({ url :'/human/template-input/reportData',data})
  },

  //编辑日报填报
  updateReportData:async(data:any)=>{
    return await request.post({ url :'/human/template-input/updateReportData',data})
  },

  //查看日报填报
  getReportData:async(params:any)=>{
    return await request.get({ url :'/human/template-input/getReportData',params})
  },

  // 获取日报填报分页
  getReportDataPage:async(data:any)=>{
    return await request.post({ url :'/human/template-input/getReportDataPage',data})
  },

  // 获取日报填报指标
  getReportDataFiled:async(id:number)=>{
    return await request.get({ url :`/human/template-input-field/getReportDataField?templateInputId=${id}`})
  },

  // 审核日报
  checkReportData:async(data:any)=>{
    return await request.post({ url :'/human/template-input/checkReportData',data})
  },

}
