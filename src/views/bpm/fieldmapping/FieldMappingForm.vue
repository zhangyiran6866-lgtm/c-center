<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible" width="1000px">
    <ContentWrap>
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="100px"
        v-loading="formLoading"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="表单名称" prop="businessCode">
              <el-select
                v-model="formData.businessCode"
                placeholder="请选择表单名称"
                clearable
                class="!w-240px"
                @change="handleBusinessChange"
                :disabled="formType === 'update'"
              >
                <el-option
                  v-for="business in businessList"
                  :key="business.id"
                  :label="business.businessCode"
                  :value="business.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="表单ID" prop="businessId">
              <el-input v-model="formData.businessId" disabled placeholder="请输入表单ID" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="企微模板名称" prop="templateName">
              <el-select
                v-model="formData.templateName"
                placeholder="请选择企微模板"
                clearable
                class="!w-240px"
                @change="handletemplateChange"
              >
                <el-option
                  v-for="template in templateList"
                  :key="template.id"
                  :label="template.templateName"
                  :value="template.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="模板ID" prop="templateName">
              <el-input v-model="formData.templateName" disabled placeholder="请输入模板ID" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </ContentWrap>
    <!-- 列表 -->
    <ContentWrap>
      <el-table :data="list" :span-method="mergeCells" border style="width: 100%">
        <el-table-column label="业务编码" align="center" prop="businessCode" />
        <!-- 合并模板名称和创建时间列为 表单信息 -->
        <el-table-column label="表单信息" align="center">
          <el-table-column label="字段名" align="center" prop="fieldName" />
          <el-table-column label="字段ID" align="center" prop="fieldKey" />
          <el-table-column label="类型" align="center" prop="fieldType" />
        </el-table-column>

        <el-table-column label="企微模板信息" align="center">
          <!-- 合并业务编码列 -->
          <!-- 可编辑状态列 -->
          <el-table-column label="字段名称" align="center" width="120px">
            <template #default="scope">
              <el-select
                v-model="scope.row.selectedValue"
                value-key="id"
                placeholder="请选择"
                size="small"
                clearable
                @change="(value) => handleTemplateSelectChange(value, scope.row)"
              >
                <el-option
                  v-for="item in templateDetailList"
                  :key="item.id"
                  :label="item.attName"
                  :value="item"
                />
              </el-select>
            </template>
            <!-- :disabled="
                    !scope.row.selectedTemplateId && selectedTemplateIds.value?.includes(item.id)
                  " -->
          </el-table-column>
          <el-table-column label="字段类型" align="center" prop="attType" />
          <el-table-column label="字段ID" align="center" prop="attValue" />
        </el-table-column>
      </el-table>
    </ContentWrap>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { BusinessFieldApi } from '@/api/bpm/businessfield'
import { WxTemplateApi } from '@/api/bpm/wxtemplate'
import { FieldMappingApi, FieldMappingVO } from '@/api/bpm/fieldmapping'

/** 业务审批映射 表单 */
defineOptions({ name: 'FieldMappingForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const selectedTemplateIds = ref<any[]>([])
const list = ref() // 列表的数据
const businessList = ref() //
const templateList = ref() //企业模版名称
const templateDetailList = ref() //详细可选的列表
const formData = ref({
  id: undefined,
  wxTemplateId: undefined,
  businessCode: undefined,
  businessId: undefined,
  templateName: undefined,
  isDisable: undefined
})
const formRules = reactive({
  isDisable: [
    { required: true, message: '是否为禁用状态 0 否 1是 默认为 0不能为空', trigger: 'blur' }
  ]
})
const formRef = ref() // 表单 Ref
const selectedValue = ref()
/** 监听表单名称变化，自动填充 businessId */
const handletemplateChange = async (selectedId: any) => {
  console.log(selectedId, 'selectedId')
  formData.value.templateName = selectedId
  list.value.forEach((item) => {
    item.wxTemplateItemId = null
    item.attValue = null
    item.attType = null
    item.selectedValue = []
  })

  await getTemplateDetail()
}
//获取企业模板下拉数据
const getTemplateDetail = async () => {
  const res = await WxTemplateApi.getWxTemplateItemListById(formData.value.templateName)
  console.log(res, '21212')
  templateDetailList.value = res
}
/** 监听表单名称变化，自动填充 businessId */
const handleBusinessChange = async (selectedId: any) => {
  const selectedBusiness = businessList.value.find((b) => b.id === selectedId)
  if (selectedBusiness) {
    formData.value.businessCode = selectedBusiness.businessCode
    formData.value.businessId = selectedBusiness.id // 自动填充 ID
  }
  await getCodeList()
}
const getCodeList = async () => {
  console.log(111)
  const res = await BusinessFieldApi.getFieldListByBusinessCode(formData.value.businessCode)
  list.value = res
}
/** 下拉选择变化，联动字段ID和字段类型 */
const handleTemplateSelectChange = (val: number | [], row: any) => {
  if (val) {
    const isSame = list.value.find(
      (item) => item.wxTemplateItemId && item.wxTemplateItemId === val.id
    )
    if (isSame) {
      console.log('存在相同的', isSame)
      row.wxTemplateItemId = null
      row.attValue = null
      row.attType = null
      row.selectedValue = []
      message.warning('该模板字段已被其他行选择')
      return
    } else {
      console.log('存在不相同的', isSame)
      row.wxTemplateItemId = val.id
      row.attValue = val.attValue
      row.attType = val.attType
    }
  } else {
    row.wxTemplateItemId = null
    row.attValue = null
    row.attType = null
  }
}
/** 查询列表 */
const getbusinessList = async () => {
  try {
    const data = await BusinessFieldApi.getBusinessFieldList(null)
    businessList.value = data
  } finally {
  }
}

/** 查询列表 */
const gettemplateList = async () => {
  try {
    const data = await WxTemplateApi.getWxTemplateList(null)
    templateList.value = data
  } finally {
  }
}
const templateId = ref()
/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  list.value = [] // 每次打开弹窗清空已选
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  console.log(formType.value, 'formType.value ')
  resetForm()
  templateDetailList.value = []
  await getbusinessList()
  await gettemplateList()

  // 默认选中 businessList 的第一个项
  if (formType.value === 'create') {
    if (businessList.value && businessList.value.length > 0) {
      const defaultBusiness = businessList.value[0]
      formData.value.businessId = defaultBusiness.id
      formData.value.businessCode = defaultBusiness.businessCode
      await handleBusinessChange(defaultBusiness.businessCode)
    }
  }
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      const data = await FieldMappingApi.getFieldMapping(id)
      templateId.value = id //映射id
      formData.value.businessCode = data.businessCode
      formData.value.businessId = data.id
      formData.value.templateName = data.wxTemplateId
      await getTemplateDetail()
      if (data?.fieldMappingItemList?.length > 0) {
        data?.fieldMappingItemList?.forEach((element) => {
          element.selectedValue = {
            attName: element.attName,
            attType: element.attType,
            attValue: element.attValue,
            id: element.wxTemplateItemId
          }
        })
      }
      console.log(data.fieldMappingItemList, 'data.fieldMappingItemList')
      list.value = data.fieldMappingItemList
      console.log(list.value, 'list.value')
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
    const submitData = {
      id: undefined,
      wxTemplateId: formData.value.templateName,
      businessCode: formData.value.businessCode,
      fieldMappingItemList: list.value.map((item) => {
        return {
          id: formType.value === 'create' ? undefined : item.id,
          businessFieldId: item.businessFieldId,
          wxTemplateItemId: item.wxTemplateItemId
        }
      })
    }

    if (formType.value === 'create') {
      console.log(submitData, 'submitData')
      await FieldMappingApi.createFieldMapping(submitData)
      message.success(t('common.createSuccess'))
    } else {
      submitData.id = templateId.value
      console.log(submitData, '提交的数据')
      await FieldMappingApi.updateFieldMapping(submitData)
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
    wxTemplateId: undefined,
    businessCode: undefined,
    isDisable: undefined
  }
  formRef.value?.resetFields()
}
// 状态选项
const statusOptions = ref([
  { value: 0, label: '启用' },
  { value: 1, label: '禁用' }
])
// 合并单元格逻辑
const mergeCells = ({ row, column, rowIndex, columnIndex }) => {
  if (column.property === 'businessCode') {
    const prevRow = list.value[rowIndex - 1]
    if (!prevRow || prevRow.businessCode !== row.businessCode) {
      let mergeCount = 1
      for (let i = rowIndex + 1; i < list.value.length; i++) {
        if (list.value[i].businessCode === row.businessCode) mergeCount++
        else break
      }
      return { rowspan: mergeCount, colspan: 1 }
    }
    return { rowspan: 0, colspan: 0 }
  }
}
</script>
