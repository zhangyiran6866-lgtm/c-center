<template>
  <div>
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      v-loading="formLoading"
    >
      <el-form-item label="申请人" prop="userId">
        <el-input v-model="formData.userId" placeholder="请输入申请人" />
      </el-form-item>
      <el-form-item label="协同类型" prop="type">
        <el-select v-model="formData.type" placeholder="请选择协同类型">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="需求标题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入需求标题" />
      </el-form-item>
      <el-form-item label="需求说明" prop="detail">
        <el-input v-model="formData.detail" placeholder="请输入需求说明" />
      </el-form-item>
      <el-form-item label="开始时间" prop="startTime">
        <el-date-picker
          v-model="formData.startTime"
          type="date"
          value-format="x"
          placeholder="选择开始时间"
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
      <el-form-item label="参考图片" prop="day">
        <el-input v-model="formData.day" placeholder="请输入参考图片" />
      </el-form-item>
      <el-form-item label="审批结果" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio label="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="流程实例的编号" prop="processInstanceId">
        <el-input v-model="formData.processInstanceId" placeholder="请输入流程实例的编号" />
      </el-form-item>
    </el-form>
    <el-button @click="submitForm" type="primary">确 定</el-button>
  </div>
</template>
<script setup lang="ts">
import { XtDesignApi, XtDesignVO } from '@/api/bpm/xt/xtdesign'
import { useTagsViewStore } from '@/store/modules/tagsView'

/** 协同 设计需求 表单 */
defineOptions({ name: 'XtDesignForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗
const route = useRoute() //路由
const { push, currentRoute } = useRouter() // 路由

const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  userId: undefined,
  type: undefined,
  title: undefined,
  detail: undefined,
  startTime: undefined,
  endTime: undefined,
  day: undefined,
  status: undefined,
  processInstanceId: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '申请人不能为空', trigger: 'blur' }],
  title: [{ required: true, message: '需求标题不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '审批结果不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

const { delView } = useTagsViewStore() // 视图操作

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await XtDesignApi.getXtDesign(id)
    } finally {
      formLoading.value = false
    }
  }
}

/** 提交表单 */
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as XtDesignVO
    //if (formType.value === 'create') {
      await XtDesignApi.createXtDesign(data)
      message.success(t('common.createSuccess'))
    //} else {
     // await XtDesignApi.updateXtDesign(data)
     // message.success(t('common.updateSuccess'))
   // }
    //操作成功！
    // 关闭当前 Tab
   // delView(unref(currentRoute))
    await push({ name: 'XtDesign' })
  } finally {
    formLoading.value = false
  }
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: undefined,
    userId: undefined,
    type: undefined,
    title: undefined,
    detail: undefined,
    startTime: undefined,
    endTime: undefined,
    day: undefined,
    status: undefined,
    processInstanceId: undefined
  }
  formRef.value?.resetFields()
}

onMounted(() => {
  open(String(route.query.type), Number(route.query.id))
})
</script>
