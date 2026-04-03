<template>
  <Dialog v-model="dialogVisible" title="转派任务" width="500">
    <el-form
      ref="formRef"
      v-loading="formLoading"
      :model="formData"
      :rules="formRules"
      label-width="110px"
    >
      <el-form-item label="新审批人" prop="assigneeUserId">
       <el-tree-select
        v-model="formData.assigneeUserId"
        :data="userList" 
        :props="{ value: 'id', label: 'name' }"
        :render-after-expand="false"
        default-expanded-all
        style="width: 340px"
        filterable
      />
    
      </el-form-item>
      <el-form-item label="转派理由" prop="reason">
        <el-input v-model="formData.reason" clearable placeholder="请输入转派理由" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button :disabled="formLoading" type="primary" @click="submitForm">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script lang="ts" setup>
import * as TaskApi from '@/api/bpm/task'
import * as UserApi from '@/api/system/user'
import * as DeptApi from '@/api/system/dept'
defineOptions({ name: 'TaskTransferForm' })

const value = ref()
const dialogVisible = ref(false) // 弹窗的是否展示
const formLoading = ref(false) // 表单的加载中
const formData = ref({
  id: '',
  assigneeUserId: undefined,
  reason: ''
})
const formRules = ref({
  assigneeUserId: [{ required: true, message: '新审批人不能为空', trigger: 'change' }],
  reason: [{ required: true, message: '转派理由不能为空', trigger: 'blur' }]
})

const formRef = ref() // 表单 Ref
const userList = ref<any[]>([]) // 用户列表




/** 打开弹窗 */
const open = async (id: string) => {
  dialogVisible.value = true
  resetForm()
  formData.value.id = id
  // 获得用户列表
  //userList.value = await UserApi.getSimpleUserList()
  //获取用户树形列表
   const params = { type: "1" }; // 
   let cdata = await DeptApi.getDeptPerson(params)
  userList.value = cdata
}
defineExpose({ open }) // 提供 openModal 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  if (!formRef) return
  const valid = await formRef.value.validate()
  if (!valid) return
  // 提交请求
  formLoading.value = true
  try {
    await TaskApi.transferTask(formData.value)
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: '',
    assigneeUserId: undefined,
    reason: ''
  }
  formRef.value?.resetFields()
}

const defaultProps = {
  children: 'children',
  label: 'label',
  isLeaf: (data) => !data.children || data.children.length === 0
}

const renderContent = (h, { node, data }) => {
  return h('span', null, [
    h('span', data.label),
    h('el-checkbox', {
      props: {
        value: !data.children || data.children.length === 0, // 只有叶子节点可以选择
        disabled: !!data.children && data.children.length > 0 // 如果有子节点，则禁用
      }
    })
  ])
}
</script>
