<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="发起人用户id" prop="userId">
        <el-input v-model="formData.userId" placeholder="请输入发起人用户id" />
      </el-form-item>
      <el-form-item label="项目发起名称" prop="projectName">
        <el-input v-model="formData.projectName" placeholder="请输入项目发起名称" />
      </el-form-item>
      <el-form-item label="类型" prop="type">
        <el-select v-model="formData.type" placeholder="请选择类型">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.BPM_COORDINATION_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="问题描述" prop="problemDescription">
        <Editor v-model="formData.problemDescription" height="150px" />
      </el-form-item>
      <el-form-item label="发起时间" prop="startTime">
        <el-date-picker
          v-model="formData.startTime"
          type="date"
          value-format="x"
          placeholder="选择发起时间"
        />
      </el-form-item>
      <el-form-item label="期望完成时间" prop="endTime">
        <el-date-picker
          v-model="formData.endTime"
          type="date"
          value-format="x"
          placeholder="选择期望完成时间"
        />
      </el-form-item>
      <el-form-item label="是否紧急" prop="isUrgent">
        <el-select v-model="formData.isUrgent" placeholder="请选择是否紧急">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="流程实例id" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入流程实例id" />
      </el-form-item>
      <el-form-item label="问题严重类型" prop="seriousType">
        <el-select v-model="formData.seriousType" placeholder="请选择问题严重类型">
          <el-option
            v-for="dict in getStrDictOptions(DICT_TYPE.BPM_SEROUIS_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="审批状态" prop="auditStatus">
        <el-radio-group v-model="formData.auditStatus">
          <el-radio
            v-for="dict in getStrDictOptions(DICT_TYPE.PT_AUDIT_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="formData.remark" placeholder="请输入备注" />
      </el-form-item>
      <el-form-item label="处理状态" prop="processingStatus">
        <el-radio-group v-model="formData.processingStatus">
          <el-radio
            v-for="dict in getStrDictOptions(DICT_TYPE.BPM_PROCESSING_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="图片地址" prop="url">
        <UploadImg v-model="formData.imageUrl" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { DepartProblemWorkApi, DepartProblemWorkVO } from '@/api/bpm/departproblemwork'

/** 部门问题协同信息 表单 */
defineOptions({ name: 'DepartProblemWorkForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  userId: undefined,
  projectName: undefined,
  type: undefined,
  problemDescription: undefined,
  startTime: undefined,
  endTime: undefined,
  isUrgent: undefined,
  processInstanceId: undefined,
  seriousType: undefined,
  auditStatus: undefined,
  remark: undefined,
  processingStatus: undefined,
  imageUrl: undefined,
})
const formRules = reactive({
  projectName: [{ required: true, message: '项目发起名称不能为空', trigger: 'blur' }],
  type: [{ required: true, message: '类型不能为空', trigger: 'change' }],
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
      formData.value = await DepartProblemWorkApi.getDepartProblemWork(id)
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
    const data = formData.value as unknown as DepartProblemWorkVO
    if (formType.value === 'create') {
      await DepartProblemWorkApi.createDepartProblemWork(data)
      message.success(t('common.createSuccess'))
    } else {
      await DepartProblemWorkApi.updateDepartProblemWork(data)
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
    userId: undefined,
    projectName: undefined,
    type: undefined,
    problemDescription: undefined,
    startTime: undefined,
    endTime: undefined,
    isUrgent: undefined,
    processInstanceId: undefined,
    seriousType: undefined,
    auditStatus: undefined,
    remark: undefined,
    processingStatus: undefined,
    imageUrl: undefined,
  }
  formRef.value?.resetFields()
}
</script>