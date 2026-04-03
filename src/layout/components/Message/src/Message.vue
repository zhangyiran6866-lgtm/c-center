<script lang="ts" setup>
import { formatDate } from '@/utils/formatTime'
import * as NotifyMessageApi from '@/api/system/notify/message'
import { getAccessToken } from '@/utils/auth'
// websocket相关
import { useWebSocket } from '@vueuse/core'
import { EpPropMergeType } from 'element-plus/es/utils'
defineOptions({ name: 'Message' })

const { push } = useRouter()
const router = useRouter()
const activeName = ref('notice')
const unreadCount = ref(0) // 未读消息数量
const list = ref<any[]>([]) // 消息列表

// 获得消息列表
const getList = async () => {
  list.value = await NotifyMessageApi.getUnreadNotifyMessageList()
  // 强制设置 unreadCount 为 0，避免小红点因为轮询太慢，不消除
  unreadCount.value = 0
}

// 获得未读消息数
const getUnreadCount = async () => {
  NotifyMessageApi.getUnreadNotifyMessageCount().then((data) => {
    unreadCount.value = data
  })
}

// 跳转我的站内信
const goMyList = () => {
  push({
    name: 'MyNotifyMessage'
  })
}

// ========== 初始化 =========
onMounted(() => {
  // 首次加载小红点
  getUnreadCount()
  // 轮询刷新小红点,
  // setInterval(
  //  () => {
  //   getUnreadCount()
  // },
  // 1000 * 60 * 10
  // )
})

// websocket 消息

// websocket相关内容
const message = useMessage() // 消息弹窗
// 获取websocket信息
const server = ref(
  (import.meta.env.VITE_BASE_URL + '/infra/ws').replace('http', 'ws') + '?token=' + getAccessToken()
)
/** 发起 WebSocket 连接 */
const { data } = useWebSocket(server.value, {
  autoReconnect: {
    retries: 5, // 自动重连次数
    delay: 3000, // 自动重连延迟
    onFailed() {
      server.value =
        (import.meta.env.VITE_BASE_URL + '/infra/ws').replace('http', 'ws') +
        '?token=' +
        getAccessToken()
      //console.log('Failed to connect WebSocket after 3 retries')
    }
  },
  heartbeat: {
    message: 'ping', // 心跳消息
    interval: 10000 // 心跳间隔
  }
})

/** 监听接收到的数据 */
const messageList = ref([] as { time: number; text: string }[]) // 消息列表
watchEffect(() => {
  if (!data.value) {
    return
  }
  try {
    server.value =
      (import.meta.env.VITE_BASE_URL + '/infra/ws').replace('http', 'ws') +
      '?token=' +
      getAccessToken()
    // 1. 收到心跳
    if (data.value === 'pong') {
      // state.recordList.push({
      //   text: '【心跳】',
      //   time: new Date().getTime()
      // })
      return
    }
    // 2.1 解析 type 消息类型
    const jsonMessage = JSON.parse(data.value)
    console.log(jsonMessage)
    const type = jsonMessage.type
    const content = JSON.parse(jsonMessage.content)
    const messageVal = JSON.parse(content.text)
    console.log(messageVal)
    if (!type) {
      message.error('未知的消息类型：' + data.value)
      return
    }
    // 2.2 消息类型：message-receive
    if (type === 'message-receive') {
      // 收到消息推送后调用通知方法
      openNotice(messageVal)
      return
    }
    // 2.3 消息类型：notice-push
    if (type === 'notice-push') {
      messageList.value.push({
        text: `【系统通知】：${content.title}`,
        time: new Date().getTime()
      })
      return
    }
    // message.error('未处理消息：' + data.value)
  } catch (error) {
    message.error('处理消息发生异常：' + data.value)
    console.error(error)
  }
})

// 消息弹框推送
const openNotice = (content: {
  content: string
  type: EpPropMergeType<StringConstructor, '' | 'success' | 'warning' | 'error' | 'info', unknown>
  url: string
}) => {
  // 定义notification实例实现手动关闭
  const notification = ElNotification({
    type: content.type ? content.type : 'info',
    message: content.url
      ? `<div>${content.content} <button style="color: #3d5cff; cursor: pointer;">点击处理</button><div>`
      : `<div class="shake>${content.content}<div>`,
    position: 'bottom-right',
    dangerouslyUseHTMLString: true,
    duration: content.url !== '' ? 0 : 4500, // 持续时间为0表示手动关闭
    customClass: 'shake',
    onClick: () => {
      if (content.url) {
        // router.push({
        //   name: content.url
        // })

        window.location.href = content.url
        notification.close()
      }
    }
  })
}
</script>
<template>
  <div class="message">
    <ElPopover :width="400" placement="bottom" trigger="click">
      <template #reference>
        <ElBadge :is-dot="unreadCount > 0" class="item">
          <Icon :size="18" class="cursor-pointer" icon="ep:bell" @click="getList" />
        </ElBadge>
      </template>
      <ElTabs v-model="activeName">
        <ElTabPane label="我的站内信" name="notice">
          <el-scrollbar class="message-list">
            <template v-for="item in list" :key="item.id">
              <div class="message-item">
                <img alt="" class="message-icon" src="@/assets/imgs/avatar.gif" />
                <div class="message-content">
                  <span class="message-title">
                    {{ item.templateNickname }}：{{ item.templateContent }}
                  </span>
                  <span class="message-date">
                    {{ formatDate(item.createTime) }}
                  </span>
                </div>
              </div>
            </template>
          </el-scrollbar>
        </ElTabPane>
      </ElTabs>
      <!-- 更多 -->
      <div style="margin-top: 10px; text-align: right">
        <XButton preIcon="ep:view" title="查看全部" type="primary" @click="goMyList" />
      </div>
    </ElPopover>
  </div>
</template>
<style lang="scss" scoped>
.message-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 260px;
  line-height: 45px;
}

.message-list {
  display: flex;
  height: 400px;
  flex-direction: column;

  .message-item {
    display: flex;
    align-items: center;
    padding: 20px 0;
    border-bottom: 1px solid var(--el-border-color-light);

    &:last-child {
      border: none;
    }

    .message-icon {
      width: 40px;
      height: 40px;
      margin: 0 20px 0 5px;
    }

    .message-content {
      display: flex;
      flex-direction: column;

      .message-title {
        margin-bottom: 5px;
      }

      .message-date {
        font-size: 12px;
        color: var(--el-text-color-secondary);
      }
    }
  }
}
</style>
<style>
/* 定义shake动画 */
@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translateX(-8px);
  }
  20%,
  40%,
  60%,
  80% {
    transform: translateX(8px);
  }
}

.shake {
  animation: shake 0.6s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
}
</style>
