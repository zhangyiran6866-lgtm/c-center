<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="评审ID" prop="infoId">
        <el-input v-model="formData.infoId" placeholder="请输入评审ID" />
      </el-form-item>
      <el-form-item label="分值" prop="score">
        <el-input v-model="formData.score" placeholder="请输入分值" />
      </el-form-item>
      <el-form-item label="总分" prop="totalScore">
        <el-input v-model="formData.totalScore" placeholder="请输入总分" />
      </el-form-item>
      <el-form-item label="平均分" prop="avgScore">
        <el-input v-model="formData.avgScore" placeholder="请输入平均分" />
      </el-form-item>
      <el-form-item label="说明" prop="describe">
        <el-input v-model="formData.describe" placeholder="请输入说明" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { ReviewDetailApi, ReviewDetailVO } from '@/api/bpm/reviewdetail'

/** 评审信息细 表单 */
defineOptions({ name: 'ReviewDetailForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  infoId: undefined,
  score: undefined,
  totalScore: undefined,
  avgScore: undefined,
  describe: undefined
})
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await ReviewDetailApi.getReviewDetail(id)
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as ReviewDetailVO
    if (formType.value === 'create') {
      await ReviewDetailApi.createReviewDetail(data)
      message.success(t('common.createSuccess'))
    } else {
      await ReviewDetailApi.updateReviewDetail(data)
      message.success(t('common.updateSuccess'))
    }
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
    id: undefined,
    infoId: undefined,
    score: undefined,
    totalScore: undefined,
    avgScore: undefined,
    describe: undefined
  }
  formRef.value?.resetFields()
}
</script>