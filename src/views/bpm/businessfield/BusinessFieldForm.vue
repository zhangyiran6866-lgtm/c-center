<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="业务类型" prop="businessType">
        <el-select v-model="formData.businessType" placeholder="请选择业务类型">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="字段名称" prop="fieldName">
        <el-input v-model="formData.fieldName" placeholder="请输入字段名称" />
      </el-form-item>
      <el-form-item label="字段key" prop="fieldKey">
        <el-input v-model="formData.fieldKey" placeholder="请输入字段key" />
      </el-form-item>
      <el-form-item label="数据类型" prop="fieldType">
        <el-select v-model="formData.fieldType" placeholder="请选择数据类型">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="业务类型代码" prop="businessCode">
        <el-input v-model="formData.businessCode" placeholder="请输入业务类型代码" />
      </el-form-item>
      <el-form-item label="是否可为空0：否1：是" prop="isNull">
        <el-input v-model="formData.isNull" placeholder="请输入是否可为空0：否1：是" />
      </el-form-item>
      <el-form-item label="描述" prop="description">
        <Editor v-model="formData.description" height="150px" />
      </el-form-item>
      <el-form-item label="关联java类目" prop="className">
        <el-input v-model="formData.className" placeholder="请输入关联java类目" />
      </el-form-item>
      <el-form-item label="java字段名" prop="javaFieldName">
        <el-input v-model="formData.javaFieldName" placeholder="请输入java字段名" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { BusinessFieldApi, BusinessFieldVO } from '@/api/bpm/businessfield'

/** 业务字段信息 表单 */
defineOptions({ name: 'BusinessFieldForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  businessType: undefined,
  fieldName: undefined,
  fieldKey: undefined,
  fieldType: undefined,
  businessCode: undefined,
  isNull: undefined,
  description: undefined,
  className: undefined,
  javaFieldName: undefined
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
      formData.value = await BusinessFieldApi.getBusinessField(id)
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
    const data = formData.value as unknown as BusinessFieldVO
    if (formType.value === 'create') {
      await BusinessFieldApi.createBusinessField(data)
      message.success(t('common.createSuccess'))
    } else {
      await BusinessFieldApi.updateBusinessField(data)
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
    businessType: undefined,
    fieldName: undefined,
    fieldKey: undefined,
    fieldType: undefined,
    businessCode: undefined,
    isNull: undefined,
    description: undefined,
    className: undefined,
    javaFieldName: undefined
  }
  formRef.value?.resetFields()
}
</script>