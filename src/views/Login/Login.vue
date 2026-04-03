<template>
  <div class="bgIMg">
    <div class="title">
      卓希数字化信息服务平台
    </div>
    <LoginForm />
    <!-- <div style="width: 100px;height: 100px;background-color: #fff;">1111111111</div> -->
  </div>
</template>
<script lang="ts" setup>
import { underlineToHump } from '@/utils'
import { useDesign } from '@/hooks/web/useDesign'
import { useAppStore } from '@/store/modules/app'
import { ThemeSwitch } from '@/layout/components/ThemeSwitch'
import { LocaleDropdown } from '@/layout/components/LocaleDropdown'

import { LoginForm, MobileForm, QrCodeForm, RegisterForm, SSOLoginVue } from './components'

defineOptions({ name: 'Login' })

const { t } = useI18n()
const appStore = useAppStore()
const { getPrefixCls } = useDesign()
const prefixCls = getPrefixCls('login')
</script>

<style lang="scss" scoped>
// $prefix-cls: #{$namespace}-login;

.bgIMg {
  width: 100vw;
  height: 100vh;
  background: url('@/assets/imgs/login.jpg') no-repeat;
  background-size: 100% 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 5%;

  .title {
    font-size: 48px;
    font-weight: bold;
    color: #fff;
    margin-bottom: 20px;
    letter-spacing: 5px;
  }
}

// .#{$prefix-cls} {
//   overflow: auto;

//   &__left {
//     &::before {
//       position: absolute;
//       top: 0;
//       left: 0;
//       z-index: -1;
//       width: 100%;
//       height: 100%;
//       background-image: url('@/assets/imgs/loginBg3.png');
//       background-position: center;
//       background-repeat: no-repeat;
//       content: '';
//     }
//   }
// }</style>
