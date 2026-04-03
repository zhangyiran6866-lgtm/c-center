<!-- src/components/IframeWrapper.vue -->
<template>
  <div class="iframe-wrapper">
    <iframe
      :src="src"
      frameborder="0"
      allowfullscreen
      ref="iframeRef"
      height="100vh"
      width="100vw"
      @load="onLoad"
    ></iframe>
  </div>
</template>

<script lang="ts" setup>
import { ref, defineProps, withDefaults } from 'vue'

const props = withDefaults(defineProps<{
  src: string
  height?: string
}>(), {
  height: '100%'
})

const iframeRef = ref<HTMLIFrameElement | null>(null)

const onLoad = () => {
  console.log('iframe loaded',props.src)
}
</script>

<style scoped>
.iframe-wrapper {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.iframe-wrapper iframe {
  width: 100%;
  height: 100%;
  border: none;
}
</style>