import { getDepartmentList, getResourceList, userunionLogin } from '@/api/jixiaoApi/index'
import { getInfo, loginOut, getInfoByMicro } from '@/api/login'
import { CACHE_KEY, deleteUserCache, useCache } from '@/hooks/web/useCache'
import { store } from '@/store'
import { getAccessToken, removeToken } from '@/utils/auth'
import strict from 'assert/strict'
import { defineStore } from 'pinia'

const { wsCache } = useCache()

interface UserVO {
  id: number
  avatar: string
  nickname: string
  username: string
  deptId: number
  deptName: string
  openidQw: string
}

interface UserInfoVO {
  // USER 缓存
  permissions: string[]
  roles: string[]
  isSetUser: boolean
  user: UserVO
}

export const useUserStore = defineStore('admin-user', {
  state: (): UserInfoVO => ({
    permissions: [],
    roles: [],
    isSetUser: false,
    user: {
      id: 0,
      avatar: '',
      nickname: '',
      username: '',
      deptId: 0,
      deptName: '',
      openidQw: ''
    }
  }),
  getters: {
    getPermissions(): string[] {
      return this.permissions
    },
    getRoles(): string[] {
      return this.roles
    },
    getIsSetUser(): boolean {
      return this.isSetUser
    },
    getUser(): UserVO {
      return this.user
    }
  },
  actions: {
    async setUserInfoAction() {
      if (!getAccessToken()) {
        this.resetState()
        return null
      }
      let userInfo = wsCache.get(CACHE_KEY.USER)
      userInfo = await getInfoByMicro('system')
      this.permissions = userInfo.permissions
      this.roles = userInfo.roles
      this.user = userInfo.user
      this.isSetUser = true
      wsCache.set(CACHE_KEY.USER, userInfo)
      // console.log(userInfo.menus)
      // wsCache.set(CACHE_KEY.ROLE_ROUTERS, userInfo.menus)
    },

    async setUserAvatarAction(avatar: string) {
      const userInfo = wsCache.get(CACHE_KEY.USER)
      // NOTE: 是否需要像`setUserInfoAction`一样判断`userInfo != null`
      this.user.avatar = avatar
      userInfo.user.avatar = avatar
      wsCache.set(CACHE_KEY.USER, userInfo)
    },
    async setUserNicknameAction(nickname: string) {
      const userInfo = wsCache.get(CACHE_KEY.USER)
      // NOTE: 是否需要像`setUserInfoAction`一样判断`userInfo != null`
      this.user.nickname = nickname
      userInfo.user.nickname = nickname
      wsCache.set(CACHE_KEY.USER, userInfo)
    },
    async loginOut() {
      await loginOut()
      removeToken()
      localStorage.removeItem('login-info')
      localStorage.removeItem('menuList')
      deleteUserCache() // 删除用户缓存
      localStorage.clear(); //删除所有缓存
      this.resetState()
    },
    resetState() {
      this.permissions = []
      this.roles = []
      this.isSetUser = false
      this.user = {
        id: 0,
        avatar: '',
        nickname: '',
        deptId: 0,
        deptName: '',
        username: '',
        openidQw: ''
      }
    }
  }
})

export const useUserStoreWithOut = () => {
  return useUserStore(store)
}
