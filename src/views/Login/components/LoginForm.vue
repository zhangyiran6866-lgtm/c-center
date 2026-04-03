<template>
  <div class="container">

    <div class="login-title">
      <div class="box" @click="doSocialLogin(30)">
        <div :class="isVxiframe ? 'text-check' : 'text'">扫码登录</div>
        <div :class="isVxiframe ? 'line-check' : 'line'"></div>
      </div>
      <div class="box" @click="isVxiframe = false">
        <div :class="!isVxiframe ? 'text-check' : 'text'">账号登录</div>
        <div :class="!isVxiframe ? 'line-check' : 'line'"></div>
      </div>
    </div>
    <iframe v-if="isVxiframe" :src="iframeValue" class="login-form" height="450" width="450"
      frameborder="none"></iframe>
    <el-form v-else v-show="getShow" ref="formLogin" :model="loginData.loginForm" :rules="LoginRules" class="login-form"
      label-position="top" label-width="120px" size="large">
      <el-row>
        <el-col :span="24" style="padding-right: 10px; padding-left: 10px; margin-top: 20px">
          <el-form-item prop="username">
            <el-input v-model="loginData.loginForm.username" :placeholder="t('login.usernamePlaceholder')"
              :prefix-icon="iconAvatar" />
          </el-form-item>
        </el-col>
        <el-col :span="24" style="padding-right: 10px; padding-left: 10px; margin-top: 20px">
          <el-form-item prop="password">
            <el-input v-model="loginData.loginForm.password" :placeholder="t('login.passwordPlaceholder')"
              :prefix-icon="iconLock" show-password type="password" @keyup.enter="getCode()" />
          </el-form-item>
        </el-col>
        <el-col :span="24" style="padding-right: 10px; padding-left: 10px; margin-top: -10px">
          <el-form-item>
            <el-row justify="space-between" style="width: 100%">
              <el-col :span="6">
                <el-checkbox v-model="loginData.loginForm.rememberMe">
                  {{ t('login.remember') }}
                </el-checkbox>
              </el-col>
              <el-col :offset="6" :span="12">
                <el-link style="float: right" type="default">{{
                  t('login.forgetPassword')
                }}</el-link>
              </el-col>
            </el-row>
          </el-form-item>
        </el-col>
        <el-col :span="24" style="padding-right: 10px; padding-left: 10px; margin-top: 20px">
          <el-form-item>
            <XButton :title="t('login.login')" class="w-[100%] login-btn" type="primary" @click="getCode()" />
          </el-form-item>
        </el-col>
        <Verify ref="verify" :captchaType="captchaType" :imgSize="{ width: '400px', height: '200px' }" mode="pop"
          @success="handleLogin" />
      </el-row>
    </el-form>

  </div>
</template>
<script lang="ts" setup>
import { ElLoading } from 'element-plus'
import LoginFormTitle from './LoginFormTitle.vue'
import type { RouteLocationNormalizedLoaded, RouteRecordRaw } from 'vue-router'
import { useCache } from '@/hooks/web/useCache'
import { userunionLogin, getDepartmentList } from '@/api/jixiaoApi/index'

import { useIcon } from '@/hooks/web/useIcon'

import * as authUtil from '@/utils/auth'
import { usePermissionStore } from '@/store/modules/permission'
import { useUserStoreWithOut } from '@/store/modules/user'
import { usePermissionStoreWithOut } from '@/store/modules/permission'
import * as LoginApi from '@/api/login'
import { LoginStateEnum, useFormValid, useLoginState } from './useLogin'

defineOptions({ name: 'LoginForm' })

const { wsCache } = useCache()

const { t } = useI18n()
const message = useMessage()
const iconHouse = useIcon({ icon: 'ep:house' })
const iconAvatar = useIcon({ icon: 'ep:avatar' })
const iconLock = useIcon({ icon: 'ep:lock' })
const formLogin = ref()
const { validForm } = useFormValid(formLogin)
const { setLoginState, getLoginState } = useLoginState()
const { currentRoute, push } = useRouter()
const router = useRouter()
const permissionStore = usePermissionStore()
const redirect = ref<string>('')
const loginLoading = ref(false)
const verify = ref()
const captchaType = ref('blockPuzzle') // blockPuzzle 滑块 clickWord 点击文字

const getShow = computed(() => unref(getLoginState) === LoginStateEnum.LOGIN)
const isVxiframe = ref(true)

const LoginRules = {
  tenantName: [required],
  username: [required],
  password: [required]
}
const loginData = reactive({
  isShowPassword: false,
  captchaEnable: import.meta.env.VITE_APP_CAPTCHA_ENABLE,
  tenantEnable: import.meta.env.VITE_APP_TENANT_ENABLE,
  loginForm: {
    client_id: 'taojin-sso-demo-by-password',
    client_secret: 'test',
    tenantName: '卓希平台',
    username: '',
    password: '',
    captchaVerification: '',
    rememberMe: true, // 默认记录我。如果不需要，可手动修改
    grant_type: 'password'
    // tenant_id: '1'
  }
})

const socialList = [
  // { icon: 'ant-design:alipay-circle-filled', type:31},
  { icon: 'ant-design:wechat-filled', type: 30 }
  // { icon: 'ant-design:dingtalk-circle-filled', type: 20 },
  // { icon: 'ant-design:github-filled', type: 0 },
  // { icon: 'ant-design:alipay-circle-filled', type: 0 }
]
// 获取验证码
const getCode = async () => {
  // 情况一，未开启：则直接登录
  if (loginData.captchaEnable === 'false') {
    await handleLogin({})
  } else {
    // 情况二，已开启：则展示验证码；只有完成验证码的情况，才进行登录
    // 弹出验证码
    verify.value.show()
  }
}
// 获取租户 ID
const getTenantId = async () => {
  if (loginData.tenantEnable === 'true') {
    const res = await LoginApi.getTenantIdByName(loginData.loginForm.tenantName)
    authUtil.setTenantId(res)
  }
}
// 记住我
const getLoginFormCache = () => {
  const loginForm = authUtil.getLoginForm()
  if (loginForm) {
    loginData.loginForm = {
      ...loginData.loginForm,
      username: loginForm.username ? loginForm.username : loginData.loginForm.username,
      password: loginForm.password ? loginForm.password : loginData.loginForm.password,
      rememberMe: loginForm.rememberMe,
      tenantName: loginForm.tenantName ? loginForm.tenantName : loginData.loginForm.tenantName
    }
  }
}
// 根据域名，获得租户信息
const getTenantByWebsite = async () => {
  const website = location.host
  const res = await LoginApi.getTenantByWebsite(website)
  if (res) {
    loginData.loginForm.tenantName = res.name
    authUtil.setTenantId(res.id)
  }
}
const loading = ref() // ElLoading.service 返回的实例
// 登录
const handleLogin = async (params) => {
  loginLoading.value = true

  try {
    await getTenantId()
    const data = await validForm()
    if (!data) {
      return
    }
    loginData.loginForm.captchaVerification = params.captchaVerification
    // const res = await LoginApi.login(loginData.loginForm)
    const res = await LoginApi.loginNew(loginData.loginForm)
    // console.log(res,'res22222')
    if (!res) {
      return
    }
 
    loading.value = ElLoading.service({
      lock: true,
      text: '正在加载系统中...',
      background: 'rgba(0, 0, 0, 0.7)'
    })
    
    if (loginData.loginForm.rememberMe) {
      authUtil.setLoginForm(loginData.loginForm)
    } else {
      authUtil.removeLoginForm()
    }

    authUtil.setToken(res)

    // 首次登录去修改密码功能已移除
   
    
    if (!redirect.value) {
      redirect.value = '/'
    }

    // 判断是否为SSO登录
    if (redirect.value.indexOf('sso') !== -1) {
      window.location.href = window.location.href.replace('/login?redirect=', '')
    } else {
      push({ path: redirect.value || permissionStore.addRouters[0].path })
    }
  } finally {
    loginLoading.value = false
    loading.value.close()
    let subUrl = localStorage.getItem('subSystem')
    const accessToken = wsCache.get('ACCESS_TOKEN')
    const refreshToken = wsCache.get('REFRESH_TOKEN')

    if (subUrl === 'performance') {
      window.location.href =
        import.meta.env.VITE_PERFORMANCE_URL +
        `?accessToken=${accessToken}&refreshToken=${refreshToken}`
    } else if (subUrl === 'report') {
      window.location.href =
        import.meta.env.VITE_BI_URL + `?accessToken=${accessToken}&refreshToken=${refreshToken}`
    } else if (subUrl === 'system') {
      window.location.href =
        import.meta.env.VITE_SYSTEM_URL + `?accessToken=${accessToken}&refreshToken=${refreshToken}`
    } else if (subUrl === 'standard') {
      window.location.href =
        import.meta.env.VITE_STANDARD_URL +
        `?accessToken=${accessToken}&refreshToken=${refreshToken}`
    } else if (subUrl === 'oms') {
      window.location.href =
        import.meta.env.VITE_OMS_URL + `?accessToken=${accessToken}&refreshToken=${refreshToken}`
    } else if (subUrl === 'crm') {
      window.location.href =
        import.meta.env.VITE_CRM_URL + `?accessToken=${accessToken}&refreshToken=${refreshToken}`
    } else if (subUrl === 'project') {
      window.location.href =
        import.meta.env.VITE_PROJECT_URL +
        `?accessToken=${accessToken}&refreshToken=${refreshToken}`
    } else if (subUrl === 'tb') {
      window.location.href =
        import.meta.env.VITE_TB_URL + `?accessToken=${accessToken}&refreshToken=${refreshToken}`
    }
  }
}

const iframeValue = ref()

// 社交登录
const doSocialLogin = async (type: number) => {
  if (type === 0) {
    message.error('此方式未配置')
  } else {
    loginLoading.value = true
    if (loginData.tenantEnable === 'true') {
      // 尝试先通过 tenantName 获取租户
      await getTenantId()
      // 如果获取不到，则需要弹出提示，进行处理
      if (!authUtil.getTenantId()) {
        try {
          const data = await message.prompt('请输入租户名称', t('common.reminder'))
          if (data?.action !== 'confirm') throw 'cancel'
          const res = await LoginApi.getTenantIdByName(data.value)
          authUtil.setTenantId(res)
        } catch (error) {
          if (error === 'cancel') return
        } finally {
          loginLoading.value = false
        }
      }
    }
    // 计算 redirectUri
    // tricky: type、redirect需要先encode一次，否则钉钉回调会丢失。
    // 配合 Login/SocialLogin.vue#getUrlValue() 使用
    isVxiframe.value = true
    // console.log('location.origin', location.origin)
    // 本机没有，下面url配置这里设置为线上地址
    const redirectUri =
      // location.origin +
      'https://www.zhuoxi.group' +
      '/social-login?' +
      encodeURIComponent(`type=${type}&redirect=${redirect.value || '/'}`)

    // console.log(redirectUri, 'redirectUri')
    //  'http://www.zhuoxi.group' +
    // 获取跳转链接
    const res = await LoginApi.socialAuthRedirect(type, encodeURIComponent(redirectUri))
    // window.location.href = res
    iframeValue.value = res
    // console.log(res, 'res')
    // console.log('登录二维码', iframeValue.value)
  }
}

watch(
  () => currentRoute.value,
  (route: RouteLocationNormalizedLoaded) => {
    redirect.value = route?.query?.redirect as string
  },
  {
    immediate: true
  }
)
onMounted(() => {
  getLoginFormCache()
  getTenantByWebsite()
  doSocialLogin(30)
})
</script>

<style lang="scss" scoped>
.container {
  width: 460px;
  height: 490px;
  background-color: #fff;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  .login-title {
    width: 100%;

    height: 80px;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    align-items: center;
  }

  .box {
    width: 45%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;

    .text {
      font-size: 20px;
      color: #393c3d;
      letter-spacing: 1px;
    }

    .text-check {
      font-size: 20px;
      color: #393c3d;
      letter-spacing: 1px;
      font-weight: bold;
    }

    .line {
      width: 30%;
      height: 4px;
      background-color: #fff;
      border-radius: 10px;
      margin: 10px 0px;
    }

    .line-check {
      width: 30%;
      height: 4px;
      background-color: #fc5600;
      border-radius: 10px;
      margin: 10px 0px;
    }
  }

  .login-form {
    flex: 1;
    width: 90%;
  }

  :deep(.anticon) {
    &:hover {
      color: var(--el-color-primary) !important;
    }
  }

  // :deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
  //   color: #393c3d;
  // }
  // :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
  //   background-color: #393c3d;
  //   border-color: #393c3d;
  // }

  .login-code {
    float: right;
    width: 100%;
    height: 38px;

    img {
      width: 100%;
      height: auto;
      max-width: 100px;
      vertical-align: middle;
      cursor: pointer;
    }
  }

  .login-btn {
    background-color: #fc5600;
    color: #fff;
    border: none;
    font-size: 16px;
    letter-spacing: 4px;
    font-weight: 600;
  }
}
</style>
