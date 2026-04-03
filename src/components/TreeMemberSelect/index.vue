<template>
  <el-input
    v-model="formData.username"
    placeholder="请选择"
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
  <MemberSelectTable ref="selectRef" @chosesuccess="getMember" :multiple="props.multiple" />
</template>

<script lang="ts" setup>
import * as UserApi from '@/api/system/user'
import MemberSelectTable from './TreeMemberSelectTable.vue'
const props = defineProps({
  memberIds: {
    type: Number || Array,
    default: null
  },
  memberNames: {
    type: Array,
    default: null
  },
  disabled: {
    type: Boolean,
    default: false
  },
  multiple: {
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
    if (item.id == props.memberIds) {
      member = item
    }
  })
  formData.value.member = member
  formData.value.memberIds = props.memberIds ? props.memberIds : ''

  formData.value.username = props.memberNames ? props.memberNames.join(',') : ''
}
getUsers()

// 获得选择的用户并传给父组件
const emit = defineEmits(['chosesuccess'])
const getMember = (val) => {
  formData.value = val
  emit('chosesuccess', val)

  let names: any[] = []
  val.forEach((item) => {
    names.push(item.username)
  })
  formData.value.username = names.join(',')
}
</script>
