<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="平台ID" prop="platformId">
        <el-input v-model="formData.platformId" placeholder="请输入平台ID" />
      </el-form-item>
      <el-form-item label="子平台ID" prop="subPlatformId">
        <el-input v-model="formData.subPlatformId" placeholder="请输入子平台ID" />
      </el-form-item>
      <el-form-item label="代表店铺所有属性的唯一编码，用于店铺区分，ERP内支持自定义（ERP店铺界面设置）" prop="shopNo">
        <el-input v-model="formData.shopNo" placeholder="请输入代表店铺所有属性的唯一编码，用于店铺区分，ERP内支持自定义（ERP店铺界面设置）" />
      </el-form-item>
      <el-form-item label="ERP店铺界面的店铺名称" prop="shopName">
        <el-input v-model="formData.shopName" placeholder="请输入ERP店铺界面的店铺名称" />
      </el-form-item>
      <el-form-item label="平台授权账号ID" prop="accountId">
        <el-input v-model="formData.accountId" placeholder="请输入平台授权账号ID" />
      </el-form-item>
      <el-form-item label="平台授权账号昵称" prop="accountNick">
        <el-input v-model="formData.accountNick" placeholder="请输入平台授权账号昵称" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的省份ID" prop="province">
        <el-input v-model="formData.province" placeholder="请输入ERP店铺设置中的省份ID" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的城市ID" prop="city">
        <el-input v-model="formData.city" placeholder="请输入ERP店铺设置中的城市ID" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的区县ID" prop="district">
        <el-input v-model="formData.district" placeholder="请输入ERP店铺设置中的区县ID" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的省份名称信息" prop="provinceName">
        <el-input v-model="formData.provinceName" placeholder="请输入ERP店铺设置中的省份名称信息" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的城市名称信息" prop="cityName">
        <el-input v-model="formData.cityName" placeholder="请输入ERP店铺设置中的城市名称信息" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的区县名称信息" prop="districtName">
        <el-input v-model="formData.districtName" placeholder="请输入ERP店铺设置中的区县名称信息" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的地址信息" prop="address">
        <el-input v-model="formData.address" placeholder="请输入ERP店铺设置中的地址信息" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的联系人信息" prop="contact">
        <el-input v-model="formData.contact" placeholder="请输入ERP店铺设置中的联系人信息" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的邮编信息" prop="zip">
        <el-input v-model="formData.zip" placeholder="请输入ERP店铺设置中的邮编信息" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的手机信息" prop="mobile">
        <el-input v-model="formData.mobile" placeholder="请输入ERP店铺设置中的手机信息" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的电话信息" prop="telno">
        <el-input v-model="formData.telno" placeholder="请输入ERP店铺设置中的电话信息" />
      </el-form-item>
      <el-form-item label="ERP店铺设置中的备注信息" prop="remark">
        <el-input v-model="formData.remark" placeholder="请输入ERP店铺设置中的备注信息" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { ShopApi, ShopVO } from '@/api/wdt/shop'

/** 店铺信息 表单 */
defineOptions({ name: 'ShopForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  platformId: undefined,
  subPlatformId: undefined,
  shopId: undefined,
  shopNo: undefined,
  shopName: undefined,
  accountId: undefined,
  accountNick: undefined,
  province: undefined,
  city: undefined,
  district: undefined,
  provinceName: undefined,
  cityName: undefined,
  districtName: undefined,
  address: undefined,
  contact: undefined,
  zip: undefined,
  mobile: undefined,
  telno: undefined,
  remark: undefined,
})
const formRules = reactive({
  platformId: [{ required: true, message: '平台ID不能为空', trigger: 'blur' }],
  subPlatformId: [{ required: true, message: '子平台ID不能为空', trigger: 'blur' }],
  shopNo: [{ required: true, message: '代表店铺所有属性的唯一编码，用于店铺区分，ERP内支持自定义（ERP店铺界面设置）不能为空', trigger: 'blur' }],
  shopName: [{ required: true, message: 'ERP店铺界面的店铺名称不能为空', trigger: 'blur' }],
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
      formData.value = await ShopApi.getShop(id)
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
    const data = formData.value as unknown as ShopVO
    if (formType.value === 'create') {
      await ShopApi.createShop(data)
      message.success(t('common.createSuccess'))
    } else {
      await ShopApi.updateShop(data)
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
    platformId: undefined,
    subPlatformId: undefined,
    shopId: undefined,
    shopNo: undefined,
    shopName: undefined,
    accountId: undefined,
    accountNick: undefined,
    province: undefined,
    city: undefined,
    district: undefined,
    provinceName: undefined,
    cityName: undefined,
    districtName: undefined,
    address: undefined,
    contact: undefined,
    zip: undefined,
    mobile: undefined,
    telno: undefined,
    remark: undefined,
  }
  formRef.value?.resetFields()
}
</script>