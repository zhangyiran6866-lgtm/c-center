import request from '@/config/axios';
import { getAccessToken } from '@/utils/auth';

const token = getAccessToken()

let requestAPiUrl
// console.log(import.meta.env.DEV)
if(!import.meta.env.DEV){
  requestAPiUrl = import.meta.env.VITE_REQUST_URL
}else{
  requestAPiUrl = import.meta.env.VITE_REQUST_URL + '/performance-api'
  // requestAPiUrl = import.meta.env.VITE_REQUST_URL
}

// 获取STS临时token
export async function getStsToken() {
  return await request.post({ url: `${requestAPiUrl}/oss/getStsToken` })
}

// 获取老系统登录参数
export async function userunionLogin() {
  return await request.post({ url: `${requestAPiUrl}/user/unionLogin` })
}

// 获取验证码
export async function kpiUserTaskTotalScore(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiUserTask/totalScore`, data })
}

// 获取验证码
export async function getSmsCode(data: any) {
  return await request.post({ url: `${requestAPiUrl}/jiyan/public/validate`, data })
}

// 登录
export async function login(data: any) {
  return await request.post({ url: `${requestAPiUrl}/user/login`, data })
}

// 获取首页数据
export async function getMainData() {
  return await request.post({ url: `${requestAPiUrl}/user/mainPage` })
}

export async function getUserInfo(data: any) {
  return await request.post({ url: `${requestAPiUrl}/api/user/info`, data })
}

export async function logout(data: any) {
  return await request.post({ url: `${requestAPiUrl}/api/user/logout`, data })
}

// 获取部门列表
export async function getDepartmentList() {
  return await request.post({ url: `${requestAPiUrl}/department/getAllDepartments` })
}

// 获取部门下用户列表
export async function getEmployeeList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/user/getByDepartment`, data })
}

// 获取部门下用户列表 tree
export async function getMySubordinates(data: any) {
  return await request.post({ url: `${requestAPiUrl}/user/getMySubordinates`, data })
}

/** ************************* 考核模版 ************************** */

// 获取考核模版列表
export async function getTemplateList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/template/page`, data })
}

// 获取绩效模版列表
export async function getJixiaoTemplateListNew(data: any) {
  return await request.post({ url: `${requestAPiUrl}/templateInput/page/dept`, data })
}

// 新建考核模板
export async function createTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/template/createNew`, data })
}

// 创建保存考核模版
export async function saveTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/template/create`, data })
}

// 查询单个考核模版
export async function getTemplateDetail(data: { id: any }) {
  const { id } = data
  return await request.post({ url: `${requestAPiUrl}/template/detail/${id}`, data })
}

// 查询单个考核模版
export async function getTemplateAbilityDetail(data: { id: any }) {
  const { id } = data
  return await request.post({ url: `${requestAPiUrl}/template/ability/detail/${id}`, data })
}

// 编辑保存考核模版
export async function updateTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/template/modify`, data })
}

// 编辑保存考核模版新
export async function updateTemplateNew(data: any) {
  return await request.post({ url: `${requestAPiUrl}/assessment/modify`, data })
}


// 删除考核模版
export async function removeTemplate(data: { id: any }) {
  const { id } = data
  return await request.post({ url: `${requestAPiUrl}/template/remove/${id}`, data })
}

// 考核模版设置任务
export async function saveTemplateAddTask(data: any) {
  return await request.post({ url: `${requestAPiUrl}/template/task/add`, data })
}

// 考核模版-考核能力-添加考核事项
export async function saveTemplateAddAbility(data: any) {
  return await request.post({ url: `${requestAPiUrl}/assessment/create`, data })
}

// 考核模版-更新考核事项
export async function updateTemplateAddAbility(data: any) {
  return await request.post({ url: `${requestAPiUrl}/assessment/modify`, data })
}

// 考核模版设置修改任务 未使用
export async function updateTemplateAddTask(data: any) {
  return await request.post({ url: `${requestAPiUrl}/template/task/itemValue/modify`, data })
}

// 考核模版移除任务
export async function templateRemoveTask(data: any) {
  return await request.post({ url: `${requestAPiUrl}/template/task/remove`, data })
}

// 考核模版 配置任务权重
export async function templateTaskWeight(data: any) {
  return await request.post({ url: `${requestAPiUrl}/template/task/weight/save`, data })
}

// 考核模版下发
export async function templateSend(data: any) {
  return await request.post({ url: `${requestAPiUrl}/template/send`, data })
}

// 绩效模版下发
export async function jxTemplateSend(data: any) {
  return await request.post({ url: `${requestAPiUrl}/templateInput/send`, data })
}

/** ************************* 考核任务 ************************** */

// 获取考核任务列表
export async function getTaskList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/task/page`, data })
}

// 获取考核任务列表
export async function getTaskDetailList(id: any) {
  return await request.post({ url: `${requestAPiUrl}/template/detail/${id}` })
}

// 创建保存考核任务
export async function saveTask(data: any) {
  return await request.post({ url: `${requestAPiUrl}/task/create`, data })
}

// 查询单个考核任务
export async function getTaskDetail(data: { id: any }) {
  const { id } = data
  return await request.post({ url: `${requestAPiUrl}/task/detail/${id}`, data })
}

// 编辑保存考核任务
export async function updateTask(data: any) {
  return await request.post({ url: `${requestAPiUrl}/task/modify`, data })
}

// 删除考核任务
export async function removeTask(data: { id: any }) {
  const { id } = data
  return await request.post({ url: `${requestAPiUrl}/task/remove/${id}`, data })
}

// 考核任务列表 任务下发给部门
export async function assignTask(data: any) {
  return await request.post({ url: `${requestAPiUrl}/task/send`, data })
}

/** ************************* 指标项 ************************** */

// 根据单个任务查询考核指标项列表
export async function getTaskItemList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/taskItem/page`, data })
}

// 创建保存考核指标项
export async function saveTaskItem(data: any) {
  return await request.post({ url: `${requestAPiUrl}/taskItem/create`, data })
}
export async function saveTaskItemNew(data: any) {
  return await request.post({ url: `${requestAPiUrl}/templateInput/createNew`, data })
}

// 查询单个考核指标项
export async function getTaskItemDetail(data: { id: any }) {
  const { id } = data
  return await request.post({ url: `${requestAPiUrl}/taskItem/detail/${id}`, data })
}

// 编辑保存考核指标项
export async function updateTaskItem(data: any) {
  return await request.post({ url: `${requestAPiUrl}/taskItem/modify`, data })
}

// 删除考核指标项
export async function removeTaskItem(data: { id: any }) {
  const { id } = data
  return await request.post({ url: `${requestAPiUrl}/taskItem/remove/${id}`, data })
}

// 添加指标到指定任务
export async function sendItemToTask(data: { id: any; taskId: any }) {
  return await request.post({ url: `${requestAPiUrl}/taskItem/sendToTask`, data })
}

// 从指定任务移除指标项  暂未使用
export async function removeTargetItemByTaskId(data: { id: any }) {
  const { id } = data
  return await request.post({ url: `${requestAPiUrl}/taskItem/remove/${id}`, data })
}

// 从指定任务移除指标项
export async function removeTargetItemFromTaskId(data: { id: any; taskId: any }) {
  return await request.post({ url: `${requestAPiUrl}/taskItem/removeFromTask`, data })
}

/** ************************* 考核标准 ************************** */

// 根据单个任务查询考核标准列表
export async function getStandardItemList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/taskScore/page`, data })
}

// 创建保存考核指标项
export async function saveStandardItem(data: any) {
  return await request.post({ url: `${requestAPiUrl}/taskScore/create`, data })
}

// 查询单个考核指标项
export async function getStandardItemDetail(data: { taskId: any }) {
  const { taskId } = data
  return await request.post({ url: `${requestAPiUrl}/taskScore/detail/${taskId}`, data })
}

// 编辑保存考核指标项
export async function updateStandardItem(data: any) {
  return await request.post({ url: `${requestAPiUrl}/taskScore/modify`, data })
}

// 删除考核指标项
export async function removeStandardItem(data: { id: any }) {
  const { id } = data
  return await request.post({ url: `${requestAPiUrl}/taskScore/remove/${id}`, data })
}

/** ************************* 月度考核管理 ************************** */

// 获取所在部门考核列表 不支持deparmentId
export async function getMyKpiDepartmentList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiDepartment/my/list`, data })
}

// 获取部门考核列表 支持departmentId 未使用
export async function getKpiDepartmentList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiDepartment/list`, data })
}

// 获取部门下个人考核列表
export async function getKpiDepartmentListByEmployee(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiDepartment/employee/list`, data })
}

// 查询部门/模版 所有考核人员
export async function getUsersByKpiId(data: { kpiDepartmentId: any }) {
  return await request.post({ url: `${requestAPiUrl}/kpiDepartment/employee`, data })
}

// 查询部门/个人所有考核任务
export async function getTaskListByKpiId(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiUserTask/list`, data })
}
// 查询部门下面人员的绩效情况
export async function getDepartJixiao(data: any) {
  return await request.post({ url: `${requestAPiUrl}/userScore/page`, data })
}

// 查询部门/个人 填报周期筛选的所有考核任务
export async function getDayloopTaskList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/task/dayLoop`, data })
}

// 人员管理保存权重
export async function userTaskSaveWeight(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiUserTask/weight/save`, data })
}

// 查询个人考核任务 指标项的评分标准 getUserKpiGrade getDepartmentGrade
export async function getKpiScoreByUserId(type: any, kpiTaskId: any) {
  return await request.post({ url: `${requestAPiUrl}/taskScore/${type}/${kpiTaskId}` })
}

// 查询个人考核任务 指标项
export async function getTaskItemsById(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiUserTask/getTaskItems`, data })
}

// 保存设置个人考核任务 指标项
export async function setTaskItemsById(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiUserTask/setPlanValue`, data })
}

// 移除模版/部门 任务下的考核员工
export async function removeUserByKpiId(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiDepartment/removeEmployee`, data })
}

// 模版或部门 考核任务 下发到个人
export async function sendTaskByUserId(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiDepartment/send`, data })
}

// 确认部门考核任务
export async function confirmKpiDepartTask(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiDepartment/confirm`, data })
}

// 确认个人考核任务
export async function confirmKpiUserTask(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiUserTask/confirm`, data })
}

// 获取已填报考核指标结果
export async function getInputTasks(kpiUserTaskId: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/report/${kpiUserTaskId}` })
}

// 获取已填报考核指标结果(每日填报)
export async function getInputDayloopTasks(kpiUserTaskId: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/report/dayloop/${kpiUserTaskId}` })
}

// 填报指标结果
export async function inputReportTask(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/report`, data })
}

// 给考核任务打分
export async function makeScoreReportTask(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/score`, data })
}

// 获取人员参与考核月份
export async function getAllMonthByUid(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiUserTask/getAllMonth`, data })
}

/** ************************* 绩效模版 ************************** */

// 获取绩效模版列表
export async function getJixiaoTemplateList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/templateInput/page`, data })
}

// 创建保存绩效模版
export async function saveJixiaoTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/templateInput/create`, data })
}

// 查询单个绩效模版
export async function getJixiaoTemplateDetail(data: { id: any }) {
  const { id } = data
  return await request.post({ url: `${requestAPiUrl}/templateInput/detail/${id}`, data })
}

// 编辑保存绩效模版
export async function updateJixiaoTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/templateInput/modify`, data })
}

// 删除绩效模版
export async function removeJixiaoTemplate(data: { id: any }) {
  const { id } = data
  return await request.post({ url: `${requestAPiUrl}/templateInput/remove/${id}`, data })
}

// 绩效模版添加指标
export async function addTaskItemFromJxTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/templateInput/taskItem/add`, data })
}

// 绩效模版移除指标
export async function removeTaskItemFromJxTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/templateInput/taskItem/remove`, data })
}

// 获取部门/个人所有填报指标
export async function getTaskItemFromJxTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/inputItem/list`, data })
}

// 获取部门/个人所有填报指标
export async function getTaskItemFromJxTemplatepage(data: any) {
  return await request.post({ url: `${requestAPiUrl}/inputItem/page`, data })
}


// 获取部门/个人所有日报
export async function getTaskReportpage(data: any) {
  return await request.post({ url: `${requestAPiUrl}/inputItem/page/table `, data })
}

// 获取部门/个人所有填报指标
export async function inputItemcheck(data: any) {
  return await request.post({ url: `${requestAPiUrl}/inputItem/check`, data })
}

// 填报绩效模版指标
export async function inputTaskItemFromJxTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/item/report`, data })
}

// 审核日报/kpiTaskInput
export async function inputReportcheck(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/item/report/table/check`, data })
}

// 新填报日报模版指标
export async function inputnewTaskItemFromJxTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/item/report/table`, data })
}

// 填报绩效模版指标 -- 日报
export async function inputTaskItemFromJxTemplateData(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/item/report/data`, data })
}

// 历史汇报时间
export async function historytime(id: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/report/historyDate/${id}` })
}

// 保存所有任务配置的权重
export async function taskWeightSave(data: any) {
  return await request.post({ url: `${requestAPiUrl}/template/task/weight/save`, data })
}

// 校验企业微信是否授权
export async function wechatLogin(id: any) {
  return await request.post({ url: `${requestAPiUrl}/user/wechatLogin${id}` })
}

// 查询指定人员分配的考核模版
export async function queryUsersHaveTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiDepartment/user/template`, data })
}

// 同步用户模版到下个月
export async function syncUsersCurMonthTmpToNextMth(data: any) {
  return await request.post({ url: `${requestAPiUrl}/template/sendToNextMonth`, data })
}

// 获取系统资源配置数据
export async function getResourceList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/resource/list`, data })
}

// 保存加减分处理
export async function saveIncentive(data: any) {
  return await request.post({ url: `${requestAPiUrl}/incentive/create`, data })
}
// 保存加减分处理
export async function updateIncentive(data: any) {
  return await request.post({ url: `${requestAPiUrl}/incentive/modify`, data })
}

// 查询加减分处理
export async function queryIncentiveList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/incentive/list`, data })
}

//查询个人绩效详情
export async function querykpiUserTask(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiUserTask/listNew`, data })
}

//查询个人绩效
export async function queryKpiScore(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiUserTask/listByVersion`, data })
}

// 导出考核事项
export async function exportTaskExcel(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiUserTask/excel`, data })
}
// 导出全部考核事项
export async function exportTaskExcelAll(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiUserTask/excel/allPeople/score`, data })
}

// 我的汇报列表
export async function kpiTaskInputMyTemplate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/myTemplate`, data })
}

// 我的汇报列表-内容1
export async function inputItemtMyReport(data: any) {
  return await request.post({ url: `${requestAPiUrl}/inputItem/my/report`, data })
}

// 我的汇报列表-删除
export async function itemreportremove(id: any) {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/item/report/remove/${id}` })
}

// 商品管理
// 获取商品列表
export async function goodsListGoods(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/listGoods`, data })
}
// 获取品牌列表
export async function brandList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/brand/list`, data })
}
// 获取商品分类
export async function goodsListCategory(data: any) {
  return await request.get({ url: `${requestAPiUrl}/goods/listCategory`, data })
}
// 添加商品
export async function goodsCreateGoods(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/createGoods`, data })
}
// 商品上下架
export async function goodsEditGoodsStatus(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/editGoodsStatus`, data })
}
// 删除商品
export async function goodsDeleteGoods(id: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/deleteGoods/${id}` })
}

// 获取商品详情
export async function goodsDetail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/goods/detail/${id}` })
}
// 修改商品信息
export async function goodsEditGoods(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/editGoods`, data })
}

//  获取商品属性
export async function goodsGetGoodsProperty(id: any) {
  return await request.get({ url: `${requestAPiUrl}/goods/getGoodsProperty/${id}` })
}
//  添加商品属性
export async function goodsAddProperty(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/addProperty`, data })
}
//  编辑商品属性
export async function goodsEditProperty(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/editProperty`, data })
}
//  添加商品属性值
export async function goodsAddPropertyValue(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/addPropertyValue`, data })
}
//  编辑商品属性值
export async function goodsEditPropertyValue(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/editPropertyValue`, data })
}

// 查询商品规格列表
export async function goodsListGoodsPrice(id: any) {
  return await request.get({ url: `${requestAPiUrl}/goods/listGoodsPrice/${id}` })
}
//  添加商品规格
export async function goodsAddGoodsPrice(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/addGoodsPrice`, data })
}
//  修改商品规格
export async function goodsUpdateGoodsPrice(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/updateGoodsPrice`, data })
}
// 删除商品规格
export async function goodsDeleteGoodsPrice(id: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/deleteGoodsPrice/${id}` })
}

// 客户管理
// 获取客户列表
export async function memberListMember(data: any) {
  return await request.post({ url: `${requestAPiUrl}/member/listMember`, data })
}

// 获取客户详情
export async function memberDetail(id: any) {
  return await request.post({ url: `${requestAPiUrl}/member/detail/${id}` })
}

// 获取来源渠道列表
export async function memberListChannel(data: any) {
  return await request.post({ url: `${requestAPiUrl}/member/listChannel`, data })
}

// 获取客户报价单列表
export async function quotationGoodsList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/quotationGoods/list`, data })
}

// 获取销售人员列表
export async function memberListTradeManager(data: any) {
  return await request.post({ url: `${requestAPiUrl}/member/listTradeManager`, data })
}
// 添加客户
export async function memberCreate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/member/create`, data })
}
// 修改客户类型
export async function memberChangeMemberType(data: any) {
  return await request.post({ url: `${requestAPiUrl}/member/changeMemberType`, data })
}
// 修改分配的销售负责人
export async function memberChangeTradeManager(data: any) {
  return await request.post({ url: `${requestAPiUrl}/member/changeTradeManager`, data })
}

// 删除客户
export async function memberDeleteMember(id: any) {
  return await request.post({ url: `${requestAPiUrl}/member/deleteMember/${id}` })
}

// 合同
// 列表查询客户合同
export async function userContractList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/userContract/list`, data })
}
// 新增客户合同
export async function userContractCreate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/userContract/create`, data })
}
// 客户等级列表
export async function memberGetLevelList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/member/getLevelList`, data })
}

// 客户合同详情
export async function userContractDetail(id: any) {
  return await request.post({ url: `${requestAPiUrl}/userContract/detail/${id}` })
}
// 修改客户合同
export async function userContractModify(data: any) {
  return await request.post({ url: `${requestAPiUrl}/userContract/modify`, data })
}
// 删除客户合同
export async function userContractRemove(id: any) {
  return await request.post({ url: `${requestAPiUrl}/userContract/remove/${id}` })
}
// 批量导入用户
export async function memberBatchImport(data: any) {
  return await request.post({ url: `${requestAPiUrl}/member/batchImport`, data })
}

// 省市区-地址
// 获取省份列表
export async function provinceList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/province/list`, data })
}
// 获取省份城市列表
export async function cityList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/city/list`, data })
}
// 获取城市区县列表
export async function districtList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/district/list`, data })
}

// 获取客户报价单列表
export async function quotationlist(data: any) {
  return await request.post({ url: `${requestAPiUrl}/quotation/list`, data })
}

// 添加报价单
export async function quotationCreate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/quotation/create`, data })
}

// 添加报价单商品
export async function quotationGoodsCreate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/quotationGoods/create`, data })
}
// 报价单详情
export async function quotationDetail(id: any) {
  return await request.post({ url: `${requestAPiUrl}/quotation/detail/${id}` })
}

// 删除报价单
export async function quotationRemove(id: any) {
  return await request.post({ url: `${requestAPiUrl}/quotation/remove/${id}` })
}
// 提交审批报价单
export async function quotationApproval(id: any) {
  return await request.post({ url: `${requestAPiUrl}/quotation/approval/${id}` })
}

// 获取用户账户数据信息
export async function getUserAccountInfo(data: any) {
  return await request.post({ url: `${requestAPiUrl}/order/getUserAccountInfo`, data })
}

// 获取用户优惠卷
export async function getUserNoUse(data: any) {
  return await request.post({ url: `${requestAPiUrl}/coupon/getUserNoUse`, data })
}


// 检测项类型
export async function mesindextype() {
  return await request.get({ url: `${requestAPiUrl}/system/dict/data/type/mes_index_type` })
}

// 缺陷等级
export async function mesdefectlevel() {
  return await request.get({ url: `${requestAPiUrl}/system/dict/data/type/mes_defect_level` })
}

// 常见缺陷列表
export async function qcqcdefectlist(params: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/qc/qcdefect/list`, params })
}

// 常见缺陷-添加
export async function qcqcdefectAdd(data: any) {
  return await request.post({ url: `${requestAPiUrl}/mes//qc/qcdefect`, data })
}

// 常见缺陷-详情
export async function qcdefectDetail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/qc/qcdefect/${id}` })
}

// 常见缺陷-修改
export async function qcdefectEdit(data: any) {
  return await request.put({ url: `${requestAPiUrl}/mes/qc/qcdefect`, data })
}

// 工序设置-刪除
export async function qcqcdefectDelete(id: any) {
  return await request.delete({ url: `${requestAPiUrl}/mes/qc/qcdefect/${id}` })
}

// 检测项设置

// 检测项设置-列表
export async function qcqcindexlist(params: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/qc/qcindex/list`, params })
}

// 检测项设置-添加
export async function qcqcindexAdd(data: any) {
  return await request.post({ url: `${requestAPiUrl}/mes/qc/qcindex`, data })
}

// 检测项设置-详情
export async function qcindexDetail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/qc/qcindex/${id}` })
}

// 检测项设置-修改
export async function qcindexEdit(data: any) {
  return await request.put({ url: `${requestAPiUrl}/mes/qc/qcindex`, data })
}

// 检测项设置-刪除
export async function qcindexDelete(id: any) {
  return await request.delete({ url: `${requestAPiUrl}/mes/qc/qcindex/${id}` })
}

// 检测项设置-自动生成
export async function autocodeQIC() {
  return await request.get({ url: `${requestAPiUrl}/system/autocode/request.get/QC` })
}

// 检测模板

// 检测种类
export async function mesqctype() {
  return await request.get({ url: `${requestAPiUrl}/system/dict/data/type/mes_qc_type` })
}

// 检测项设置-自动生成
export async function QCTEMPLATECODE() {
  return await request.get({ url: `${requestAPiUrl}/system/autocode/request.get/QC_TEM` })
}

// 检测模板-列表
export async function qctemplatelist(params: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/qc/qctemplate/list`, params })
}

// 检测模板-添加
export async function qctemplateAdd(data: any) {
  return await request.post({ url: `${requestAPiUrl}/mes/qc/qctemplate`, data })
}

// 检测模板-详情
export async function qctemplateDetail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/qc/qctemplate/${id}` })
}

// 检测模板-修改
export async function qctemplateEdit(data: any) {
  return await request.put({ url: `${requestAPiUrl}/mes/qc/qctemplate`, data })
}

// 检测模板-刪除
export async function qctemplateDelete(id: any) {
  return await request.delete({ url: `${requestAPiUrl}/mes/qc/qctemplate/${id}` })
}

// 检测项

// 检测模板-单位
export async function unitmeasureselectall() {
  return await request.get({ url: `${requestAPiUrl}/mes/md/unitmeasure/selectall` })
}

// 检测模板-列表
export async function templateindexlist(params: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/qc/templateindex/list`, params })
}

// 检测模板-添加
export async function templateindexAdd(data: any) {
  return await request.post({ url: `${requestAPiUrl}/mes/qc/templateindex`, data })
}

// 检测模板-详情
export async function templateindexDetail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/qc/templateindex/${id}` })
}

// 检测模板-修改
export async function templateindexEdit(data: any) {
  return await request.put({ url: `${requestAPiUrl}/mes/qc/templateindex`, data })
}

// 检测模板-刪除
export async function templateindexDelete(id: any) {
  return await request.delete({ url: `${requestAPiUrl}/mes/qc/templateindex/${id}` })
}



// 设置角色
export async function setRole(data: any) {
  return await request.post({ url: `${requestAPiUrl}/user/login`, data })
}

// 菜单tree列表
export async function getPermissionMenuTreeList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/menu/myMenuTree`, data })
}

// 菜单列表
export async function getPermissionAllMenuList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/menu//allMenuTree`, data })
}

// 菜单详情
export async function getMenuDetail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/menu/detail/${id}` })
}

// 新增保存菜单
export async function addMenu(data: any) {
  return await request.post({ url: `${requestAPiUrl}/menu/addMenu`, data })
}

// 编辑保存菜单
export async function updateMenu(data: any) {
  return await request.post({ url: `${requestAPiUrl}/menu/editMenu`, data })
}

// 删除菜单
export async function removeMenu(id: any) {
  return await request.post({ url: `${requestAPiUrl}/menu/delete/${id}` })
}

// 角色列表
export async function getPermissionRoleList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/role/listRole`, data })
}

// 角色详情
export async function getRoleDetail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/role/detail/${id}` })
}

// 新增保存角色
export async function addRole(data: any) {
  return await request.post({ url: `${requestAPiUrl}/role/addRole`, data })
}

// 编辑保存角色
export async function updateRole(data: any) {
  return await request.post({ url: `${requestAPiUrl}/role/editRole`, data })
}

// 删除角色
export async function removeRole(id: any) {
  return await request.post({ url: `${requestAPiUrl}/role/deleteRole/${id}` })
}

// 查询已分配菜单
export async function queryAssignedMenus(data: any) {
  return await request.post({ url: `${requestAPiUrl}/role/listRoleMenu`, data })
}

// 给角色分配菜单
export async function assignMenu(data: any) {
  return await request.post({ url: `${requestAPiUrl}/role/addRoleMenu`, data })
}

// 查询用户已分配角色列表
export async function queryuserRolesList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/role/listUserRole`, data })
}

// 给用户分配角色
export async function assignRoles(data: any) {
  return await request.post({ url: `${requestAPiUrl}/role/setRoleToUser`, data })
}

// 物料产品分类-添加
export async function sysGroupCreate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/sysGroup/create`, data })
}

// 物料产品分类-删除
export async function sysGroupRemove(id: any) {
  return await request.post({ url: `${requestAPiUrl}/sysGroup/remove/${id}` })
}

// 物料产品分类-修改
export async function sysGroupModify(data: any) {
  return await request.post({ url: `${requestAPiUrl}/sysGroup/modify`, data })
}

// 物料产品分类-详情
export async function sysGroupDetail(id: any) {
  return await request.post({ url: `${requestAPiUrl}/sysGroup/detail/${id}` })
}

// 物料产品树
export async function sysGroupList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/sysGroup/list`, data })
}


// 查询材料列表
export async function getMaterialsList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/materials/page`, data })
}

// 添加物料
export async function addMaterial(data: any) {
  return await request.post({ url: `${requestAPiUrl}/materials/create`, data })
}

// 修改物料
export async function updateMaterial(data: any) {
  return await request.post({ url: `${requestAPiUrl}/materials/modify`, data })
}

// 查询物料
export async function queryMaterialDetail(data: any) {
  return await request.post({ url: `${requestAPiUrl}/materials/detail`, data })
}
// 通用包材
export async function queryMaterialPackageDetail(data: any) {
  return await request.post({ url: `${requestAPiUrl}/materials/package/detail`, data })
}
// 基础调味料
export async function queryMaterialBasicDetail(data: any) {
  return await request.post({ url: `${requestAPiUrl}/materials/basic/detail`, data })
}
// 复合调味料
export async function queryMaterialCompoundDetail(data: any) {
  return await request.post({ url: `${requestAPiUrl}/materials/compound/detail`, data })
}

// /materials/package 通用包材
// /materials/basic 基础调味料
// /materials/compound 复合调味料

// 查询成品绑定的材料列表
export async function getGoodsMaterialsList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goodsMaterials/list`, data })
}

// 成品绑定材料列表
export async function setGoodsMaterialsList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goodsMaterials/create`, data })
}

// 成品解除绑定材料列表
export async function removeGoodsMaterial(id: any) {
  return await request.post({ url: `${requestAPiUrl}/goodsMaterials/remove/${id}` })
}

// 查询材料设置的图标列表
export async function queryMaterialIcons(id: any) {
  return await request.post({ url: `${requestAPiUrl}/materialsIcon/currentList/${id}` })
}

// 生效图标
export async function effectiveMaterialIcon(id: any) {
  return await request.post({ url: `${requestAPiUrl}/materialsIcon/effective/${id}` })
}

// 启用图标
export async function enableMaterialIcon(data: any) {
  return await request.post({ url: `${requestAPiUrl}/materialsIcon/enabled`, data })
}

// 添加图标
export async function addMaterialIcon(data: any) {
  return await request.post({ url: `${requestAPiUrl}/materialsIcon/create`, data })
}

// 移除图标
export async function removeMaterialIcon(id: any) {
  return await request.post({ url: `${requestAPiUrl}/materialsIcon/remove/${id}` })
}

// 成品库
// 一。列表-基本信息
// 添加源商品
export async function gtGoodsCreate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/gtGoods/create`, data })
}

// 修改源商品 ---加工工艺
export async function gtGoodsModify(data: any) {
  return await request.post({ url: `${requestAPiUrl}/gtGoods/modify`, data })
}
// 删除源商品
export async function gtGoodsRemove(id: any) {
  return await request.post({ url: `${requestAPiUrl}/gtGoods/remove/${id}` })
}
// 查询源商品详情
export async function gtGoodsDetail(id: any) {
  return await request.post({ url: `${requestAPiUrl}/gtGoods/detail/${id}` })
}
// 查询源商品列表
export async function gtGoodsPage(data: any) {
  return await request.post({ url: `${requestAPiUrl}/gtGoods/page`, data })
}
// 二。价格
// 查询源商品价格
export async function gtGoodsPriceDetail(id: any) {
  return await request.post({ url: `${requestAPiUrl}/gtGoodsPrice/detail/${id}` })
}
// 修改源商品价格
export async function gtGoodsPriceModify(data: any) {
  return await request.post({ url: `${requestAPiUrl}/gtGoodsPrice/modify`, data })
}

// 三。赠品
// 查询源商品的赠品列表
export async function gtGoodsGiftList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/gtGoodsGift/list`, data })
}
// 添加源商品的赠品
export async function gtGoodsGiftCreate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/gtGoodsGift/create`, data })
}
// 删除源商品的赠品
export async function gtGoodsGiftremovebatch(data: any) {
  return await request.post({ url: `${requestAPiUrl}/gtGoodsGift/remove/batch`, data })
}

// 三。组合装商品
// 查询源商品的组合装商品列表
export async function gtGoodsSuiteList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/GoodsSuite/list`, data })
}
// 添加源商品的组合装商品
export async function gtGoodsSuiteCreate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/GoodsSuite/create`, data })
}
// 删除源商品的组合装商品
export async function gtGoodsSuiteremovebatch(data: any) {
  return await request.post({ url: `${requestAPiUrl}/GoodsSuite/remove/batch`, data })
}

// 添加物流方式
export async function gtGoodsLogisticvCreate(data: any) {
  return await request.post({ url: `${requestAPiUrl}/GoodsLogistic/create`, data })
}
// 查询商品的物流信息
export async function gtGoodsLogisticvList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/GoodsLogistic/list`, data })
}
// 删除物流方式
export async function gtGoodsLogisticRemove(id: any) {
  return await request.post({ url: `${requestAPiUrl}/GoodsLogistic/remove/${id}` })
}

// 菜单列表
// export export function  getMainData ()  {
//   return await request.post(`/user/mainPage`)
// }
// 资源列表
export async function getMaterialResList() {
  return await request.post({ url: `${requestAPiUrl}/resource/list/gtGoods` })
}

// 删除菜单
export async function removeMaterial(id: any) {
  return await request.post({ url: `${requestAPiUrl}/materials/remove/${id}` })
}

// 查询历史研发
export async function materialsGetHistory(id: any) {
  return await request.post({ url: `${requestAPiUrl}/materials/getHistory/${id}` })
}
// 查询内外包历史研发
export async function outsourcingGetHistory(id: any) {
  return await request.post({ url: `${requestAPiUrl}/gtGoods/getHistory/${id}` })
}

// 提交生效审批
export async function materialsSendApproval(id: any) {
  return await request.post({ url: `${requestAPiUrl}/materials/sendApproval/${id}` })
}

// 优惠卷详情
export async function couponCouponDetail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/coupon/couponDetail/${id}` })
}
// 创建优惠卷
export async function couponDoAddCoupon(data: any) {
  return await request.post({ url: `${requestAPiUrl}/coupon/doAddCoupon`, data })
}
// 修改优惠卷
export async function couponUpdateCoupon(data: any) {
  return await request.post({ url: `${requestAPiUrl}/coupon/updateCoupon`, data })
}
// 优惠卷列表
export async function couponListCoupon(data: any) {
  return await request.post({ url: `${requestAPiUrl}/coupon/listCoupon`, data })
}
// 关闭优惠券状态
export async function couponUpdateCouponStatus(data: any) {
  return await request.post({ url: `${requestAPiUrl}/coupon/updateCouponStatus`, data })
}

// 发放优惠卷
export async function couponSendCoupon(data: any) {
  return await request.post({ url: `${requestAPiUrl}/coupon/sendCoupon`, data })
}

// 优惠卷发送记录1
export async function couponSendCouponLog(data: any) {
  return await request.post({ url: `${requestAPiUrl}/coupon/sendCouponLog`, data })
}

// 工序设置列表
export async function processList(params: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/pro/process/list`, params })
}

// 工序设置修改列表
export async function processcontentList(params: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/pro/processcontent/list`, params })
}

// 工序设置-编号自动生成1x
export async function getPROCESSCODE() {
  return await request.get({ url: `${requestAPiUrl}/system/autocode/get/PC` })
}

// 工序设置-添加
export async function proprocess(data: any) {
  return await request.post({ url: `${requestAPiUrl}/mes/pro/process`, data })
}

// 工序设置修改-添加
export async function proprocesscontent(data: any) {
  return await request.post({ url: `${requestAPiUrl}/mes/pro/processcontent`, data })
}

// 工序设置-详情
export async function proprocessDeatail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/pro/process/${id}` })
}

// 工序设置修改-详情
export async function proprocesscontentDeatail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/pro/processcontent/${id}` })
}

// 工序设置-刪除
export async function proprocessDelete(id: any) {
  return await request.delete({ url: `${requestAPiUrl}/mes/pro/process/${id}` })
}

// 工序设置修改-刪除
export async function proprocesscontentDelete(id: any) {
  return await request.delete({ url: `${requestAPiUrl}/mes/pro/processcontent/${id}` })
}

// 工序设置-修改
export async function proprocessEdit(data: any) {
  return await request.put({ url: `${requestAPiUrl}/mes/pro/process`, data })
}
// 工序设置修改-修改
export async function proprocesscontentEdit(data: any) {
  return await request.put({ url: `${requestAPiUrl}/mes/pro/processcontent`, data })
}

// 工艺

// 工艺流程-列表
export async function proprorouteList(params: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/pro/proroute/list`, params })
}

// 工艺流程-编号自动生成
export async function getROUTECODE() {
  return await request.get({ url: `${requestAPiUrl}/system/autocode/get/RC` })
}

// 工艺流程-添加
export async function proproroute(data: any) {
  return await request.post({ url: `${requestAPiUrl}/mes/pro/proroute`, data })
}

// 工艺流程-详情
export async function proprorouteDeatail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/pro/proroute/${id}` })
}

// 工艺流程-修改
export async function proprorouteEdit(data: any) {
  return await request.put({ url: `${requestAPiUrl}/mes/pro/proroute`, data })
}

// 工艺流程-刪除
export async function proprorouteDelete(id: any) {
  return await request.delete({ url: `${requestAPiUrl}/mes/pro/proroute/${id}` })
}


// 组成工序-列表
export async function prorouteprocessList(params: any) {

  return await request.get({ url: `${requestAPiUrl}/mes/pro/routeprocess/list`, params })
}

// 组成工序-添加
export async function prorouteprocess(data: any) {
  return await request.post({ url: `${requestAPiUrl}/mes/pro/routeprocess`, data })
}

// 组成工序-详情
export async function prorouteprocessDeatail(id: any) {
  return await request.get({ url: `${requestAPiUrl}/mes/pro/routeprocess/${id}` })
}

// 组成工序-修改
export async function prorouteprocessEdit(data: any) {
  return await request.put({ url: `${requestAPiUrl}/mes/pro/routeprocess`, data })
}

// 组成工序-刪除
export async function prorouteprocessDelete(id: any) {
  return await request.delete({ url: `${requestAPiUrl}/mes/pro/routeprocess/${id}` })
}

// 工序
export async function processlistAll() {
  return await request.get({ url: `${requestAPiUrl}/mes/pro/process/listAll` })
}

// 与下一道工序关系
export async function meslinktype() {
  return await request.get({ url: `${requestAPiUrl}/system/dict/data/type/mes_link_type` })
}

// 是否
export async function sysyesno() {
  return await request.get({ url: `${requestAPiUrl}/system/dict/data/type/sys_yes_no` })
}

export async function luckysheetLoad(data: any) {
  return await request.post({ url: `${requestAPiUrl}/luckysheet/api/load`, data })
}

export async function luckysheetLoadsheet(data: any) {
  return await request.post({ url: `${requestAPiUrl}/luckysheet/api/loadsheet`, data })
}

export async function luckysheetWebsocket(data: any) {
  return await request.post({ url: `${requestAPiUrl}/luckysheet/websocket/luckysheet`, data })
}

export async function queryInspectionList() {
  return await request.get({ url: `${requestAPiUrl}/api/list/quality-inspection` })
}

export async function queryTheServiceList() {
  return await request.get({ url: `${requestAPiUrl}/api/list/the-service` })
}

export async function queryRulesPresetList() {
  return await request.get({ url: `${requestAPiUrl}/api/list/rules-preset` })
}

// 查询货品档案
export async function queryGoods(data: any) {
  return await request.post({ url: `${requestAPiUrl}/openapi2/goods_query.php`, data })
}

// 查询货品品牌
export async function queryGoodsBrand(data: any) {
  return await request.post({ url: `${requestAPiUrl}/wdtBrands/page`, data })
}

// 查询组合装货品
export async function querySuitesBrand(data: any) {
  return await request.post({ url: `${requestAPiUrl}/wdtSuites/page`, data })
}

// 查询货品档案
export async function queryGoodsArchive(data: any) {
  return await request.post({ url: `${requestAPiUrl}/wdtGoods/page`, data })
}
// 获取商品规格列表
export async function listQuotationGoodsPrice(data: any) {
  return await request.post({ url: `${requestAPiUrl}/goods/listQuotationGoodsPrice`, data })
}

export async function queryPopularList(params: any) {
  return await request.get({ url: `${requestAPiUrl}/api/popular/list`, params })
}

// 获取部门下用户分页列表
export async function getByDepartmentListPage(data: any) {
  return await request.post({ url: `${requestAPiUrl}/user/getByDepartment/page`, data })
}
// 获取人事评审列表
export async function getHumanScorePage(data: any) {
  return await request.post({ url: `${requestAPiUrl}/user/getByDepartment/page`, data })
}

// 查询人力资源评分列表
export async function queryIncentivePage(data: any) {
  return await request.post({ url: `${requestAPiUrl}/incentive/page`, data })
}

// 修改人力资源评分
export async function modifyIncentivePage(data: any) {
  return await request.post({ url: `${requestAPiUrl}/incentive/modify`, data })
}

// 获取考核名称列表
export async function getAssessmentList(data: any) {
  return await request.post({ url: `${requestAPiUrl}/task/pageSimple`, data })
}

// 上级领导评分
export async function leaderScore(data: any) {
  return await request.post({ url: `${requestAPiUrl}/leaderScore/create`, data })
}

// 获取上级领导评分
export async function getLeaderScore(data: any) {
  return await request.post({ url: `${requestAPiUrl}/leaderScore/list`, data })
}


// 获取公式列表
export async function getFormulaList(data:any) {
  return await request.post({url:`${requestAPiUrl}/fillValueSql/list`,data})
}

// 获取公式分页
export async function getFormulaPage(data:any) {
  return await request.post({url:`${requestAPiUrl}/fillValueSql/page`,data})
}

// 获取公式详情
export async function getFormulaDetail(id:string | number) {
  return await request.post({url:`${requestAPiUrl}/fillValueSql/detail/${id}`})
}

// 新增公式
export async function addFormula(data:any) {
  return await request.post({url:`${requestAPiUrl}/fillValueSql/create`,data})
}

// 编辑公式
export async function editFormula(data:any) {
  return await request.post({url:`${requestAPiUrl}/fillValueSql/modify`,data})
}

// 删除公式
export async function deleteFormula(id:string | number) {
  return await request.post({url:`${requestAPiUrl}/fillValueSql/remove/${id}`})
}

//测试公式
export async function testFormula(data:any) {
  return await request.post({url:`${requestAPiUrl}/fillValueSql/testSql`,data})
}

//绩效结转
export async function handleSettlement(data:any) {
  return await request.post({url:`${requestAPiUrl}/kpiUserTask/settlement`,data})
}
//查询派发情况
export async function getUserReviewList(data:any) {
  return await request.post({url:`${requestAPiUrl}/kpiUserTask/settlement`,data})
}
//获取填报/审核数量
export async function getNoticeNumber() {
  return await request.post({ url: `${requestAPiUrl}/kpiTaskInput/report/notice` })
}
  /** ************************* 派发情况 ************************** */
  // 查询派发情况
  export async function getDistributeStatus(data) {
  const { id } = data
   return await request.post({ url: `${requestAPiUrl}/user/getByDepartment`, data })
  }
  // 查询日报派发情况
  export async function getDailySent(data) {
   return await request.post({ url: `${requestAPiUrl}/templateInput/owner`, data })
  }

