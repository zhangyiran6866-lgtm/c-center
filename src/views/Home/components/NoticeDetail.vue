<template>
  <ElDialog v-model="dialog" title="公告详情" @close="close()" :close-on-click-modal="false" :show-close="false">
    <el-scrollbar max-height="600px" class="pr-2">
      <div class="notice-title">{{ noticeDetail?.title }}</div>
      <div class="notice-time"
        >发布时间：{{ dayjs(noticeDetail?.createTime).format('YYYY-MM-DD HH:mm:ss') }}</div
      >
      <div class="notice-content" v-html="noticeDetail?.content"></div>
    </el-scrollbar>
    <!-- <div class="notice-footer">
      <el-button type="warning" @click="dialog=false" :disabled="isRead">{{ countdownView }} </el-button>
    </div> -->
    <div class="notice-footer">
      <el-button type="warning" @click="read()">{{ isUnRead(noticeDetail.status) ? countdownView : '确定' }} </el-button>
    </div>
    
  </ElDialog>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import { NoticeApi } from '@/api/home/index'
import { CACHE_KEY, useCache } from '@/hooks/web/useCache'
const { wsCache } = useCache()

const dialog = ref(false)
const noticeDetail = ref()
const currentId = ref()
const isRead = ref(true)
const countdownView = ref('已读')
const countdown = ref(5)

const close = function () {
  let noticeIds = wsCache.get(CACHE_KEY.NoticeIds)
  if (isUnRead(currentId.value)) {
    wsCache.set(CACHE_KEY.NoticeIds, noticeIds + ',' + currentId.value )
  } 
  if (isEmpty()){
    wsCache.set(CACHE_KEY.NoticeIds, currentId.value + ',')
  }
}

const countdownFn = function () {
  countdown.value = 5
  countdownView.value = `倒计时(${countdown.value})秒`
  isRead.value = true
  let sid = setInterval(()=> {
    countdown.value = countdown.value - 1
    countdownView.value = `倒计时(${countdown.value})秒`
    if(countdown.value === 0) {
      clearInterval(sid)
      isRead.value = false
      countdownView.value = `已读`
    }
  },1000)
  onUnmounted(() => clearInterval(sid))
}

// 打开弹框
const open = async (id: number) => {
  dialog.value = true
  currentId.value = id;
  noticeDetail.value = await NoticeApi.getNoticeDetail(id)
  // countdownFn()
}

// 判断是否首次阅读
const isEmpty = function () {
  let noticeIds = wsCache.get(CACHE_KEY.NoticeIds)
  return !noticeIds
}

// 判断是否未读
const isUnRead = function (readStatus) {
  return readStatus  == 0 && readStatus != null
}
const read = function () {
  dialog.value = false
  NoticeApi.read(currentId.value)
}
defineExpose({ open,isEmpty, isUnRead })
</script>

<style scoped lang="scss">
.notice-title {
  text-align: center;
  font-size: 24px;
  padding: 10px;
  border-bottom: 2px solid #cc5b5b;
}
.notice-time {
  text-align: right;
  font-size: 16px;
  color: gray;
  margin: 10px;
}
.notice-content {
  font-size: 18px;
  line-height: 1.5;
  padding: 10px 30px;
}
.notice-footer {
  display: flex;
  justify-content: center;
}
</style>
