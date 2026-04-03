<template>
  <ElDrawer v-model="drawer" :z-index="990" direction="rtl" size="450px" title="通知管理">
    <el-row v-for="(item, index) in noticeList" :key="index">
      <el-col :span="24" class="notice-title">
        {{ item.systemName }}
      </el-col>
      <el-col :span="24" v-for="(item2, index2) in item.dataList" :key="index2" class="notice-item">
        <span>{{ item2.functionName }}</span>
        <el-switch
          v-model="item2.status"
          :active-value="1"
          :inactive-value="0"
          @change="handleChange(item2)"
        />
      </el-col>
    </el-row>
  </ElDrawer>
</template>

<script setup lang="ts">
import { NoticeApi } from '@/api/home/index'

const drawer = ref(false)
const noticeList = ref()

// 打开弹框
const open = async () => {
  drawer.value = true
  noticeList.value = await NoticeApi.getTodoSetting()
  console.log(noticeList.value)
}
defineExpose({ open })

const handleChange = async (item) => {
  return await NoticeApi.changeNoticeSetting(item.id)
}
</script>

<style scoped lang="scss">
.notice-title {
  padding: 10px;
  background-color: #f3f3f3;
  border: 1px solid #d9d9d9;
}

.notice-item {
  display: flex;
  padding: 5px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}
</style>
