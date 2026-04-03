/*
 * @Author: zyr
 * @Date: 2024-11-13 15:59:13
 * @Last Modified by: zyr
 * @Last Modified time: 2024-11-14 15:55:15
 */
import request from '@/config/axios'

/** 绩效API */
export const PerformanceApi = {
  // 纠偏分值
  correctScore: async (data: any) => {
    return await request.post({ url: `/human/users-score/rectificationSore`, data })
  },

  // 全部人员考评结转
  transferAll: async (params: any) => {
    return await request.get({ url: `/human/users-score/calUserMonthCarryForwardScore`, params })
  },
  
  // 导出绩效打分
  exportPerformance: async (params:any) => {
    return await request.download({ url: `/human/export-user-score/export-excel`, params })
  },

  //获取个人派发情况
  getPersonalDispatch: async (data: any) => {
    return await request.post({ url: `/human/score-rules/getUserScoreRules`, data })
  },

  // 修改
  updatePersonalDispatch: async (data: any) => {
    return await request.post({ url: `/human/score-rules/editUserScoreRules`, data })
  },


  //绩效派发情况
  getUserReview: async (data: any) => {
    return await request.post({ url: `/human/rules/getUserReviewList`, data })
  },
  getHulesList: async (data: any) => {
    return await request.post({ url: '/human/rules/getList', data })
  },
  getHulesDetailList: async (data: any) => {
    return await request.post({ url: '/human/rules-detail/getList', data })
  },
  getScoreHulesDetailList: async (data: any) => {
    return await request.post({ url: '/human/score-rules-detail/getScoreRulesDetailList', data })
  },

  // 获取绩效待办通知
  getNotice:async(data:any)=>{
    return await request.post({url:'/human/template-input/reportNotice',data})
  },

  // 获取绩效模板列表
  getTemplatePage: async (params: any) => {
    return await request.get({ url: `/human/template/page`, params })
  },

  // 查询绩效模板详情
  getTemplate: async (id: number) => {
    return await request.get({ url: `/human/template/get?id=${id}` })
  },

  // 新建考核模板
  createTemplate: async (data: any) => {
    return await request.post({ url: `/human/template/create`, data })
  },

  // 编辑考核模板
  updateTemplate: async (data: any) => {
    return await request.put({ url: `/human/template/update`, data })
  },

  //新建公式
  addTemplateFormula: async (data: any) => {
    return await request.post({ url: `/human/formula-template/create`, data })
  },

  //编辑公式
  updateTemplateFormula: async (data: any) => {
    return await request.post({ url: `/human/formula-template/update`, data })
  },

  // 获取绩效公式详情
  getTemplateFormulaDetail: async (data: any) => {
    return await request.post({ url: `/human/formula-template/getFormulaTemplateDetail`, data })
  },

  // 获取日报模板列表
  getTemplateInputList: async () => {
    return await request.post({ url: `/human/filter-tabs/getTemplateInputNames` })
  },

  // 获取日报模板指标列表
  getTemplateInputFiledList: async (data: any) => {
    return await request.post({ url: `/human/filter-tabs-detail/getTemplateInputFieldNames`, data })
  },

  // 获取日报模板指标列表
  getTemplateInputFiledFilterList: async (data: any) => {
    return await request.post({
      url: `/human/filter-tabs-detail/getTemplateInputFieldFilterNames`,
      data
    })
  },

  // 获取考核事项
  getAssessmentList: async (params: any) => {
    return await request.get({ url: `/human/template-task/getTaskList`, params })
  },

  //根据模版id获取初始化规则
  getAssessmentRules: async (params: any) => {
    return await request.get({ url: `/human/template/getTemplateTaskGrading`, params })
  },

  //创建规则详情
  createTemplateRule: async (data: any) => {
    return await request.post({
      url: `/human/template-task-score-rule/createTaskGrading`,
      data
    })
  },

  // 查询模板下规则列表
  getRules: async (id: number) => {
    return await request.get({
      url: `/human/template-rule_relation/getDepartmentGradingNameList?templateId=${id}`
    })
  },

  // 根据规则id获取规则详情
  getRulesDetail: async (id: number) => {
    return await request.get({
      url: `/human/template-rule_relation/getTaskGradingScoreList?id=${id}`
    })
  },
  //获取评定标准
  getAssessList: async () => {
    return await request.get({
      url: '/human/template-resource/getList?type=standard'
    })
  },
  //派发
  distributionRule: async (data: any) => {
    return await request.post({
      url: `/human/template/sendTemplate`,
      data
    })
  },
  // 获取打分公式
  getScoringFormula: async (data) => {
    return await request.post({
      url: `/human/formula-template/getFormulaTemplateList`,
      data
    })
  },
  // 查询绩效模板详情
  getRulesTemplate: async (data) => {
    return await request.post({
      url: `human/template/getObjList`,
      data
    })
  },
  // 复制模板
  copyTemplate: async (id: number) => {
    return await request.get({
      url: `/human/template/copyTemplate?templateId=${id}`
    })
  },

  //人事评审列表
  getIncentivePage: async (params) => {
    return await request.get({
      url: `/human/incentive-record/page`,
      params
    })
  },
  // 创建人事评审
  createIncentive: async (data) => {
    return await request.post({
      url: `/human/incentive-record/create`,
      data
    })
  },
  //更新人事评审
  updateIncentive: async (data) => {
    return await request.put({
      url: `/human/incentive-record/update`,
      data
    })
  },
  //删除人事评审
  deleteIncentive: async (id) => {
    return await request.delete({
      url: `/human/incentive-record/delete?id=${id}`
    })
  },
  //查看个人绩效
  getPersonPerform: async (data) => {
    return await request.post({
      url: `/human/users-score/getUserScoreResult`,
      data
    })
  },
  //查看部门绩效
  getDeptScore: async (data) => {
    return await request.post({
      url: `/human/users-score/getDeptScoreResult`,
      data
    })
  }
}
export const scoreApi = {
  // 查询领导评分
  getLeaderScoreList: async (data: any) => {
    return await request.post({
      url: `/human/leader-score/get`,
      data
    })
  },

  // 新增领导评分
  addLeaderScore: async (data: any) => {
    return await request.post({
      url: `/human/leader-score/create`,
      data
    })
  }

  // 编辑领导评分
}

export const deductApi = {
  // 查询扣分模板
  getDeductScoreList: async (params: any) => {
    return await request.get({
      url: `/human/template-deduct-points/page`,
      params
    })
  },

  // 新增扣分模板
  addDeductScore: async (data: any) => {
    return await request.post({
      url: `/human/template-deduct-points/create`,
      data
    })
  },

  // 编辑扣分模板
  editDeductScore: async (data: any) => {
    return await request.put({
      url: `/human/template-deduct-points/update`,
      data
    })
  },

  // 根据用户ID获取模板
  getTemplateByUser: async (data: any) => {
    return await request.post({
      url: `/human/template-user/getCurrentTemplateByUserId`,
      data
    })
  },
  // 新增扣分记录
  addDeductRecord: async (data: any) => {
    return await request.post({
      url: `/human/deduct-points-records/create`,
      data
    })
  },
  // 查询扣分记录
  getDeductRecord: async (params: any) => {
    return await request.get({
      url: `/human/deduct-points-records/page`,
      params
    })
  },
  //失效扣分记录
  deleteDeductRecord: async (params:any) => {
    return await request.put({
      url: `/human/deduct-points-records/update`,
      data:params
    })
  }
}
