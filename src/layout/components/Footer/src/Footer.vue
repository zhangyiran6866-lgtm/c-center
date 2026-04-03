<script lang="ts" setup>
import { useAppStore } from '@/store/modules/app'
import { useDesign } from '@/hooks/web/useDesign'

// eslint-disable-next-line vue/no-reserved-component-names
defineOptions({ name: 'Footer' })

const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('footer')

const appStore = useAppStore()

const title = computed(() => appStore.getTitle)
</script>

<template>
  <div
    :class="prefixCls"
    class="text-center leading-[var(--app-footer-height)] dark:bg-[var(--el-bg-color)]"
  >
    <div class="text-14px">Copyright ©2025-{{ title }}</div>
    <div class="text-14px" ><a href="https://beian.miit.gov.cn" target="_blank">浙ICP备2023049702号-5</a></div>
  </div>
</template>
