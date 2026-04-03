<template>
  <el-input
    v-model="formData.username"
    placeholder="选择一个人员"
    :disabled="props.disabled"
    clearable
    @click="openMemberSelect"
  >
    <template #suffix>
      <Icon
        v-if="props.disabled == false"
        @click="openMemberSelect"
        icon="ep:notebook"
        style="cursor: pointer"
      />
      <Icon v-else icon="ep:notebook" style="cursor: pointer" />
    </template>
  </el-input>
  <!-- 选人组件 -->
  <MemberSelectTable ref="selectRef" @chosesuccess="getMember" />
</template>

<script lang="ts" setup>
import * as UserApi from '@/api/system/user'
import MemberSelectTable from './MemberSelectTable.vue'
const props = defineProps({
  ownerUserId: {
    type: Number,
    default: null
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const formData = ref<any>({}) // 表单 Ref
const userOptions = ref<UserApi.UserVO[]>([]) // 用户列表

const selectRef = ref()
const openMemberSelect = () => {
  selectRef.value.open()
}

// 获得用户列表
const getUsers = async () => {
  userOptions.value = await UserApi.getSimpleUserList()
  // 编辑时的初始化输入框内容
  let member = {}
  userOptions.value.forEach((item) => {
    if (item.id == props.ownerUserId) {
      member = item
    }
  })
  formData.value = member
}
getUsers()

// 获得选择的用户并传给父组件
const emit = defineEmits(['chosesuccess'])
const getMember = (val) => {
  formData.value = val
  emit('chosesuccess', val)
}
</script>
