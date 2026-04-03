<template>
  <div class="tool-header">
    <div class="header-title">
      <!-- <el-menu class="el-menu-demo" mode="horizontal" @select="handleSelect">
        <el-menu-item :index="index" v-for="(item, index) in centerMenu" :key="item.code">{{
          item.title
        }}</el-menu-item>
      </el-menu> -->
    </div>
    <div class="header-tools">
      <el-link class="tool-item" type="primary" link :underline="false" @click="goSubSystem('performance_new')">
        新绩效系统
      </el-link>
      <ElDropdown class="custom-hover" trigger="click">
        <div class="flex items-center">
          其他系统
        </div>
        <template #dropdown>
          <ElDropdownMenu>
            <ElDropdownItem>
              <el-link type="primary" link :underline="false" @click="goSubSystem('admin_wx')">管理小程序</el-link>
            </ElDropdownItem>
            <ElDropdownItem>
              <el-link type="primary" link :underline="false" @click="goSubSystem('exam')"
                target="_blank">在线考试系统</el-link>
            </ElDropdownItem>
            <ElDropdownItem>
              <el-link type="primary" link :underline="false" @click="goSubSystem('dajian')"
                target="_blank">共享吹风机系统</el-link>
            </ElDropdownItem>
            <ElDropdownItem>
              <el-link type="primary" link :underline="false" @click="goSubSystem('dashboard')"
                target="_blank">线下BU销售分析</el-link>
            </ElDropdownItem>
          </ElDropdownMenu>
        </template>
      </ElDropdown>
      <Screenfull v-if="screenfull" class="tool-item" />
      <UserInfo class="tool-item" />
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="30%">
      <div style="display: flex; justify-content: center; align-items: center">
        <img :src="dialogQrcode" alt="小程序二维码" />
      </div>
      <p style="text-align: center; margin: 10px 0">登录系统用 企微用户 中文名 + 初始密码登录， 绑定微信关联手机号后可微信一键登录</p>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Notice } from './Notice'
import { Message } from './Message'
import request from '@/config/axios'
import { UserInfo } from './UserInfo'
import { centerMenu } from '@/utils/menu'
import { Screenfull } from './Screenfull'
import { useCache } from '@/hooks/web/useCache'
import { useAppStore } from '@/store/modules/app'
import { useUserStoreWithOut } from '@/store/modules/user'

const { wsCache } = useCache()
const appStore = useAppStore()
const screenfull = computed(() => appStore.getScreenfull)
const dialogVisible = ref(false)
const dialogTitle = ref('')
const dialogQrcode = ref('')

/**去子系统 */
const goSubSystem = async (code: string) => {
  const accessToken = wsCache.get('ACCESS_TOKEN')
  const refreshToken = wsCache.get('REFRESH_TOKEN')
  if (code === 'dashboard') {
    window.open(`https://dashboard.zhuoxi.group/index.html?token=${accessToken}`, '_blank')
    return
  }
  const system = centerMenu.find((s) => s.code === code)
  if (!system) return
  if (code === 'exam') {
    // 线上
    const userStore = useUserStoreWithOut() // 用户信息缓存
    const data = await request.get({
      baseURL: `https://exam-api.zhuoxi.group` + '/exam',
      url: `/api/sys/user/zx-login?userId=${userStore.getUser.id}`
    })
    window.location.href = `https://exam.zhuoxi.group/?token=${data.token}`
    return
  }
  if (system.isWechat) {
    dialogVisible.value = true
    dialogTitle.value = system.title
    dialogQrcode.value = system.wechatQrcode
    return
  }
  if (system.url) {
    if (code === 'performance_new' || code === 'exam' || code === 'dajian') {
      window.open(system.url + `?accessToken=${accessToken}&refreshToken=${refreshToken}`)
    } else {
      window.location.href = system.url + `?accessToken=${accessToken}&refreshToken=${refreshToken}`
    }
  }
}

</script>

<style lang="scss" scoped>
.tool-header {
  height: var(--top-tool-height);
  padding: 0 var(--top-tool-p-x);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  position: relative;
  z-index: 9;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to right, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.8));
    z-index: -1;
  }

  .header-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    flex: 1;
    text-align: center;
    position: relative;
    z-index: 2;
  }

  .header-tools {
    width: 500px;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
    position: relative;
    z-index: 2;

    .tool-item {
      padding: 0 8px;
      cursor: pointer;
      color: #666;
      transition: all 0.3s;

      &:hover {
        color: var(--el-color-primary);
      }
    }
  }
}
</style>
