import request from '@/config/axios'
import { GetParams } from '../../../types/global';

export interface UserVO {
  id: number
  roleLevel: object
  roleLevelId: string
  username: string
  nickname: string
  deptId: number
  postIds: string[]
  email: string
  mobile: string
  sex: number
  avatar: string
  loginIp: string
  status: number
  remark: string
  loginDate: Date
  createTime: Date
}

// 查询用户管理列表
export const getUserPage = (params: PageParam) => {
  return request.get({ url: '/system/user/page', params })
}

// 查询所有用户列表
export const getAllUser = () => {
  return request.get({ url: '/system/user/all' })
}

// 查询用户详情
export const getUser = (id: number) => {
  return request.get({ url: '/system/user/get?id=' + id })
}

// 新增用户
export const createUser = (data: UserVO) => {
  return request.post({ url: '/system/user/create', data })
}

// 修改用户
export const updateUser = (data: UserVO) => {
  return request.put({ url: '/system/user/update', data })
}

// 删除用户
export const deleteUser = (id: number) => {
  return request.delete({ url: '/system/user/delete?id=' + id })
}

// 导出用户
export const exportUser = (params) => {
  return request.download({ url: '/system/user/export', params })
}

// 下载用户导入模板
export const importUserTemplate = () => {
  return request.download({ url: '/system/user/get-import-template' })
}

// 用户密码重置
export const resetUserPwd = (id: number, password: string) => {
  const data = {
    id,
    password
  }
  return request.put({ url: '/system/user/update-password', data: data })
}

// 用户状态修改
export const updateUserStatus = (id: number, status: number) => {
  const data = {
    id,
    status
  }
  return request.put({ url: '/system/user/update-status', data: data })
}

// 获取用户精简信息列表
export const getSimpleUserList = (): Promise<UserVO[]> => {
  return request.get({ url: '/system/user/simple-list' })
}
// 获取待办任务分页/admin-api/bpm/todo/task/page
export const getTodoTaskPage = (params: PageParam) => {
  return request.get({ url: '/bpm/todo/task/page', params })
}

// 获取直管的员工
export const getManagerPerson = (data): Promise<UserVO[]> => {
  return request.post({ url: '/system/user/getManagePerson', data })
}

// 获得部门人员信息,树形结构
export const getDeptPerson = (data): Promise<UserVO[]> => {
  return request.post({ url: '/system/dept/getDeptPerson', data })
}

// 获得部门用户列表
export const getUsersByDeptid = (ids: any): Promise<UserVO[]> => {
  return request.get({ url: '/system/user/getUsersByDeptid?ids=' + ids })
}
//获取部门下的人员包括子部门的人
export const getUserAllPerson = async (data) => {
  return await request.post({ url: '/system/user/getManagePerson', data: data })
}
