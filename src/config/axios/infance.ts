// 一、配置axios
// import useUserStore from '@/stores/modules/user'
import { Message } from '@arco-design/web-vue'
import axios from 'axios'
// import { useRouter } from 'vue-router'
import { clearLoginInfo, getAccessToken } from ""
import { removeToken } from '@/utils/auth'


// const userStore = useUserStore()
const baseUrl = '/'

// import store from '@/store/index' 如果使用vuex，那么token，userinfo都可以在登录以后存储到store中，不需要使用storage
// 获取浏览器的接口地址。
// axios配置
axios.defaults.baseURL = baseUrl

// 设置请求最大时长
axios.defaults.timeout = 50000
axios.defaults.withCredentials = true

// 请求拦截器，设置token
axios.interceptors.request.use(
  (config) => {
    const token = getAccessToken()
    if (token) {
      config.headers.Authorization = token
      // config.headers['Login-Token'] = token
    }
    return config
  },
  (error) => {
    // console.log(error)
    return Promise.reject(error)
  }
)

// 响应拦截器
axios.interceptors.response.use((response: any) => {
  if (response.status === 200) {
    if (response.data.code === '200') {
      return Promise.resolve(response.data)
    }
    if (response.data.errorCode === '300000' || response.data.errorCode === '300001' || response.data.errorCode === '300002') {
      removeToken()
      clearLoginInfo()
      setTimeout(() => {
        window.location.href = '/#/login'
      }, 500)
      return
    }
    Message.error(response.data.errorMsg || '请求失败')
    return Promise.reject(response.data)
  }
  return Promise.reject(response.data)
})

// 2、封装请求方式
// @param url 接口地址
// @param data 携带参数
// @param file 上传文件对象
// @param auth 是否携带token
// get请求
export function get(url: string, params: any) {
  return axios.get(url, { params })
}
// post请求
export function post(url: string, data?: object) {
  return axios.post(url, data)
}
// put请求
export function put(url: string, data: object) {
  return axios.put(url, data)
}
// delete 请求
export function del(url: string, data: object) {
  return axios.delete(url, data)
}
// upload 请求
export function uploader(url: string, file: File) {
  const params = new FormData()
  params.append('file', file)
  return axios.post(url, params)
}
