import request from '@/config/axios';


// 通知API
export const NoticeApi = {
  // 查询用户企微打卡详情
  getUserWechatInfo: async () => {
    return request.get({ url: '/system/user/getQwCheck' })
  },

  // 获取天气详情
  getWeatherInfo: async () => {
    return request.get({ url: '/system/user/getQwCheck' })
  },

  // 获取日常任务管理情况
  getDailyTask: async () => {
    return await request.get({ url: `/basedata/task/taskComplete` })
  },

  // 获取绩效填报详情
  getPerformance: async () => {
    return await request.get({ url: `/human/template-input/pendingInputData` })
  },

  // 获取日程
  getSchedule: async () => {
    return await request.get({ url: `/system/notice/scheduleStatusList` })
  },

  // 获取日程详情
  getScheduleDetail: async (time: string) => {
    return await request.get({ url: `/system/notice/scheduleList?time=${time}` })
  },

  // 日程已读
  confirmSchedule: async (id: number) => {
    return await request.get({ url: `/system/schedule/read?id=${id}` })
  },

  // 获取每日数据
  getDailyData: async () => {
    return await request.get({ url: `/system/user-schedule-message/dailyData` })
  },

  // 获取通知列表
  getNoticeList: async () => {
    return await request.get({ url: `/system/notice/list` })
  },

  // 获取通知详情
  getNoticeDetail: async (id: number) => {
    return await request.get({ url: `/system/notice/get?id=${id}` })
  },

  // 获取通知列表
  getTodoSetting: async () => {
    return await request.get({ url: `/system/schedule-function/list` })
  },

  // 更改
  changeNoticeSetting: async (id: number) => {
    return await request.get({ url: `/system/schedule-function/checkOrCancel?id=${id}` })
  },

  // 获取通知列表
  getTodoList: async (getAll: boolean) => {
    return await request.get({ url: `/system/user-schedule-message/list?getAll=${getAll}` })
  },
  // 待办已读
  read: async (id: number) => {
    return await request.get({ url: `/system/notice/read?id=${id}` })
  },

  // 获取订单数据
  getOrderData: async () => {
    return await request.get({ url: `/report/systemReport/getIndexOrderReport` })
  },

  // 获取产品信息
  getProductInfo: async (data) => {
    return await request.post({ url: `/report/getData/getSpxxDayReportDetail`, data })
  },

  // 获取关键信息
  getImportantInfo: async () => {
    return await request.get({ url: `/report/systemReport/getKeyIndex` })
  },

}
