<template>
  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="108px"
    >
      <el-form-item label="平台ID" prop="platformId">
        <el-input
          v-model="queryParams.platformId"
          placeholder="请输入平台ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <!-- <el-form-item label="子平台ID" prop="subPlatformId">
        <el-input
          v-model="queryParams.subPlatformId"
          placeholder="请输入子平台ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item> -->
      <el-form-item label="代表店铺编码" prop="shopNo">
        <el-input
          v-model="queryParams.shopNo"
          placeholder="请输入代表店铺编码"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="店铺名称" prop="shopName">
        <el-input
          v-model="queryParams.shopName"
          placeholder="请输入ERP店铺界面的店铺名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="授权账号ID" prop="accountId">
        <el-input
          v-model="queryParams.accountId"
          placeholder="请输入平台授权账号ID"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="授权账号昵称" prop="accountNick">
        <el-input
          v-model="queryParams.accountNick"
          placeholder="请输入平台授权账号昵称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <!-- 
      <el-form-item label="省份" prop="provinceName">
        <el-input
          v-model="queryParams.provinceName"
          placeholder="请输入省份名称信息"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="城市" prop="cityName">
        <el-input
          v-model="queryParams.cityName"
          placeholder="请输入城市名称信息"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="区县" prop="districtName">
        <el-input
          v-model="queryParams.districtName"
          placeholder="请输入区县名称信息"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item> -->
      <el-form-item label="地址信息" prop="address">
        <el-input
          v-model="queryParams.address"
          placeholder="请输入ERP店铺设置中的地址信息"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="联系人" prop="contact">
        <el-input
          v-model="queryParams.contact"
          placeholder="请输入联系人信息"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="邮编" prop="zip">
        <el-input
          v-model="queryParams.zip"
          placeholder="请输入邮编信息"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="手机" prop="mobile">
        <el-input
          v-model="queryParams.mobile"
          placeholder="请输入手机信息"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="电话" prop="telno">
        <el-input
          v-model="queryParams.telno"
          placeholder="请输入电话信息"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <!-- <el-form-item label="ERP店铺设置中的备注信息" prop="remark">
        <el-input
          v-model="queryParams.remark"
          placeholder="请输入ERP店铺设置中的备注信息"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item> -->
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['wdt:shop:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['wdt:shop:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table v-loading="loading" :data="list" :stripe="true" :show-overflow-tooltip="true">
      <el-table-column label="平台ID" align="center" prop="platformId" />
      <!-- <el-table-column label="子平台ID" align="center" prop="subPlatformId" /> -->
      <!-- <el-table-column label="店铺列表主键" align="center" prop="shopId" /> -->
      <el-table-column label="唯一编码" align="center" prop="shopNo" />
      <el-table-column label="店铺名称" align="center" width="260px" prop="shopName" />
      <!-- <el-table-column label="平台授权账号ID" align="center" prop="accountId" />
      <el-table-column label="平台授权账号昵称" align="center" prop="accountNick" />
      <el-table-column label="ERP店铺设置中的省份ID" align="center" prop="province" />
      <el-table-column label="ERP店铺设置中的城市ID" align="center" prop="city" />
      <el-table-column label="ERP店铺设置中的区县ID" align="center" prop="district" /> -->
      <el-table-column label="省份" align="center" prop="provinceName" />
      <el-table-column label="城市" align="center" prop="cityName" />
      <el-table-column label="区县" align="center" prop="districtName" />
      <el-table-column label="地址" align="center" prop="address" />
      <el-table-column label="联系人" align="center" prop="contact" />
      <!-- <el-table-column label="邮编" align="center" prop="zip" /> -->
      <el-table-column label="手机" align="center" prop="mobile" />
      <el-table-column label="电话" align="center" prop="telno" />
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="操作" align="center" width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['wdt:shop:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['wdt:shop:delete']"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <ShopForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import download from '@/utils/download'
import { ShopApi, ShopVO } from '@/api/wdt/shop'
import ShopForm from './ShopForm.vue'

/** 店铺信息 列表 */
defineOptions({ name: 'Shop' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<ShopVO[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  platformId: undefined,
  subPlatformId: undefined,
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
  remark: undefined
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await ShopApi.getShopPage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value.resetFields()
  handleQuery()
}

/** 添加/修改操作 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await ShopApi.deleteShop(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await ShopApi.exportShop(queryParams)
    download.excel(data, '店铺信息.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}

/** 初始化 **/
onMounted(() => {
  getList()
})
</script>
