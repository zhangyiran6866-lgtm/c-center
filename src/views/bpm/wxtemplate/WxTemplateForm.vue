<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible" width="800px">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="审批模板名称" prop="templateName">
        <el-input v-model="formData.templateName" placeholder="请输入审批模板名称" />
      </el-form-item>
      <el-form-item label="审批模板ID" prop="templateName">
        <el-input v-model="formData.templateId" placeholder="请输入审批模板ID" />
      </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select
            v-model="formData.status"
            placeholder="请选择0：启用：1：不启用"
            clearable
            class="!w-240px"
          >
            <el-option
              v-for="dict in getStrDictOptions(DICT_TYPE.COMMON_STATUS)"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>

      </el-form-item>
    </el-form>
    <!-- 列表 -->
    <ContentWrap>
      <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
        <el-table-column label="字段名称" align="center"  prop="attName" />
        <el-table-column label="字段ID" align="center" prop="attValue" />
        <el-table-column label="字段类型" align="center" prop="attType" />
        <el-table-column label="是否为空" align="center" prop="isNull" />
        <el-table-column label="状态" key="status" align="center">
          <template #default="scope">
            <el-switch
              v-model="scope.row.status"
              :active-value="0"
              :inactive-value="1"

            />
          </template>
        </el-table-column>
        <el-table-column
          label="创建时间"
          align="center"
          prop="createTime"
          :formatter="dateFormatter"
          width="180px"
        />

      </el-table>
      <!-- 分页 -->
      <Pagination
        :total="total"
        v-model:page="queryParams.pageNo"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
      />

    </ContentWrap>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { WxTemplateApi, WxTemplateVO } from '@/api/bpm/wxtemplate'
import {DICT_TYPE, getIntDictOptions, getStrDictOptions} from "@/utils/dict";
import {dateFormatter} from "@/utils/formatTime";

/** 企微审批模板 表单 */
defineOptions({ name: 'WxTemplateForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const list = ref<WxTemplateVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数

const loading = ref(true) // 列表的加载中
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  id: 0,
})
const formData = ref({
  id: undefined,
  templateName: undefined,
  attName: undefined,
  attValue: undefined,
  attType: undefined,
  status: undefined,
  isNull: undefined,
})
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await WxTemplateApi.getWxTemplateDetailList(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}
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
      formData.value = await WxTemplateApi.getWxTemplate(id)
      queryParams.id = id
      getList()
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
    const data = formData.value as unknown as WxTemplateVO
    if (formType.value === 'create') {
      await WxTemplateApi.createWxTemplate(data)
      message.success(t('common.createSuccess'))
    } else {
      await WxTemplateApi.updateWxTemplate(data)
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
    templateName: undefined,
    attName: undefined,
    attValue: undefined,
    attType: undefined,
    status: undefined,
    isNull: undefined,
  }
  formRef.value?.resetFields()
}

</script>
