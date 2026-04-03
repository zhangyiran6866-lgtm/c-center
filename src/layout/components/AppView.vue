<script lang="ts" setup>
import { useTagsViewStore } from '@/store/modules/tagsView'
import { useAppStore } from '@/store/modules/app'
import { Footer } from '@/layout/components/Footer'
import { useRoute } from 'vue-router'
import { start } from 'qiankun'
import { registerApps } from '@/qiankun-config/main'
import { onMounted, computed, ref, nextTick, watch, provide } from 'vue'

defineOptions({ name: 'AppView' })

const appStore = useAppStore()
const tagsViewStore = useTagsViewStore()
const route = useRoute()

const layout = computed(() => appStore.getLayout)
const fixedHeader = computed(() => appStore.getFixedHeader)
const footer = computed(() => appStore.getFooter)
const tagsView = computed(() => appStore.getTagsView)
const getCaches = computed(() => tagsViewStore.getCachedViews)

// 判断当前路由是否为子应用路径，控制显示子应用容器
const isMicroAppRoute = computed(() => { return route.path.startsWith('/system-app') || route.path.startsWith('/performance-app') || route.path.startsWith('/standard-app') || route.path.startsWith('/crm-app') || route.path.startsWith('/oms-app') || route.path.startsWith('/project-app') || route.path.startsWith('/bi-app') || route.path.startsWith('/scm-app') })

//region 无感刷新，防止切换白屏闪烁
const routerAlive = ref(true)
const reload = () => {
  routerAlive.value = false
  nextTick(() => (routerAlive.value = true))
}
provide('reload', reload)
//endregion

// qiankun 启动只执行一次
onMounted(() => {
  if (!window.qiankunStarted) {
    window.qiankunStarted = true
    registerApps()
    start({
      prefetch: false, // 新增
      excludeAssetFilter: (url) => { // 新增
        return url.includes('.css') ||
          url.includes('bpmn-embedded') ||
          url.includes('assets/');
      },
      sandbox: {
        strictStyleIsolation: false
      }
    })
  }
})
</script>

<template>
  <!-- 子应用容器，始终存在，用 v-show 控制显示隐藏 -->
  <div id="sub-container" style="width: 100%; height: 100vh; " v-if="isMicroAppRoute"></div>

  <!-- 主应用页面内容，v-show反向控制显示 -->
  <section v-else :class="[
    'p-[var(--app-content-padding)] w-[100%] bg-[var(--app-content-bg-color)] dark:bg-[var(--el-bg-color)]',
    {
      '!min-h-[calc(100%-var(--app-content-padding)-var(--app-content-padding)-var(--app-footer-height))]':
        (fixedHeader && (layout === 'topLeft' || layout === 'top') && footer) ||
        (!tagsView && layout === 'top' && footer),

      '!min-h-[calc(100%-var(--app-content-padding)-var(--app-content-padding)-var(--app-footer-height)-var(--tags-view-height))]':
        tagsView && layout === 'top' && footer,

      '!min-h-[calc(100%-var(--tags-view-height)-var(--app-content-padding)-var(--app-content-padding)-var(--top-tool-height)-var(--app-footer-height))]':
        !fixedHeader && layout === 'classic' && footer,

      '!min-h-[calc(100%-var(--tags-view-height)-var(--app-content-padding)-var(--app-content-padding)-var(--app-footer-height))]':
        !fixedHeader && layout === 'topLeft' && footer,

      '!min-h-[calc(100%-var(--top-tool-height)-var(--app-content-padding)-var(--app-content-padding))]':
        fixedHeader && layout === 'cutMenu' && footer,

      '!min-h-[calc(100%-var(--top-tool-height)-var(--app-content-padding)-var(--app-content-padding)-var(--tags-view-height))]':
        !fixedHeader && layout === 'cutMenu' && footer
    }
  ]">
    <router-view v-if="routerAlive">
      <template #default="{ Component, route }">
        <keep-alive :include="getCaches">
          <component :is="Component" :key="route.fullPath" />
        </keep-alive>
      </template>
    </router-view>
  </section>

  <!--Footer v-if="footer" /-->
</template>



<style lang="css">
/* 只作用于容器自身 */
#sub-container>div {
  width: 100%;
  height: 100vh;
  overflow: auto;
  /* 或 auto，根据需要 */
}
</style>
