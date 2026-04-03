<template>
  <el-form
    ref="formRef"
    :model="formData"
    :rules="formRules"
    label-width="100px"
    v-loading="formLoading"
  >
    <el-form-item label="项目名称" prop="projectName">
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

    <el-col v-if="startUserSelectTasks.length > 0">
      <el-card class="mb-10px">
        <template #header>指定审批人</template>
        <el-form
          :model="startUserSelectAssignees"
          :rules="startUserSelectAssigneesFormRules"
          ref="startUserSelectAssigneesFormRef"
        >
          <el-form-item
            v-for="userTask in startUserSelectTasks"
            :key="userTask.id"
            :label="`任务【${userTask.name}】`"
            :prop="userTask.id"
          >
            <el-select
              v-model="startUserSelectAssignees[userTask.id]"
              multiple
              placeholder="请选择审批人"
              filterable
            >
              <el-option
                v-for="user in userList"
                :key="user.id"
                :label="user.username"
                :value="user.id"
              />
            </el-select>
          </el-form-item>
        </el-form>
      </el-card>
    </el-col>
  </el-form>
  <el-button @click="submitForm" type="primary">确 定</el-button>
</template>
<script setup lang="ts">
import { getIntDictOptions, getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { useTagsViewStore } from '@/store/modules/tagsView'
import { DepartProblemWorkApi, DepartProblemWorkVO } from '@/api/bpm/departproblemwork'
import * as UserApi from '@/api/system/user'
import * as DefinitionApi from '@/api/bpm/definition'
import { useRouter } from 'vue-router'
/** 部门问题协同信息 表单 */
defineOptions({ name: 'DepartProblemWorkForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const { push, currentRoute } = useRouter() // 路由
const route = useRoute() //路由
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
  imageUrl: undefined
})
const formRules = reactive({
  projectName: [{ required: true, message: '项目发起名称不能为空', trigger: 'blur' }],
  type: [{ required: true, message: '类型不能为空', trigger: 'change' }]
})
const formRef = ref() // 表单 Ref

// 指定审批人
const processDefineKey = 'depart_work' // 流程定义 Key
const startUserSelectTasks = ref([]) // 发起人需要选择审批人的用户任务列表
const startUserSelectAssignees = ref({}) // 发起人选择审批人的数据
const startUserSelectAssigneesFormRef = ref() // 发起人选择审批人的表单 Ref
const startUserSelectAssigneesFormRules = ref({}) // 发起人选择审批人的表单 Rules
const userList = ref<any[]>([]) // 用户列表

const { delView } = useTagsViewStore() // 视图操作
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
  if (!formRef) return
  const valid = await formRef.value.validate()
  if (!valid) return
  // 校验指定审批人
  if (startUserSelectTasks.value?.length > 0) {
    await startUserSelectAssigneesFormRef.value.validate()
  }
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as DepartProblemWorkVO
    if (startUserSelectTasks.value?.length > 0) {
      data.startUserSelectAssignees = startUserSelectAssignees.value
    }
    // if (formType.value === 'create') {

    // } else {
    //   await DepartProblemWorkApi.updateDepartProblemWork(data)
    //   message.success(t('common.updateSuccess'))
    // }
    await DepartProblemWorkApi.createDepartProblemWork(data)
    message.success(t('common.createSuccess'))
    await push({ name: 'DepartProblemWork' })
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}

/** 初始化 */
onMounted(async () => {
  const processDefinitionDetail = await DefinitionApi.getProcessDefinition(
    undefined,
    processDefineKey
  )
  if (!processDefinitionDetail) {
    message.error('部门问题协同的流程模型未配置，请检查！')
    return
  }
  startUserSelectTasks.value = processDefinitionDetail.startUserSelectTasks
  // 设置指定审批人
  if (startUserSelectTasks.value?.length > 0) {
    // 设置校验规则
    for (const userTask of startUserSelectTasks.value) {
      startUserSelectAssignees.value[userTask.id] = []
      startUserSelectAssigneesFormRules.value[userTask.id] = [
        { required: true, message: '请选择审批人', trigger: 'blur' }
      ]
    }
    // 加载用户列表
    userList.value = await UserApi.getSimpleUserList()
  }
})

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
    imageUrl: undefined
  }
  formRef.value?.resetFields()
}
</script>
