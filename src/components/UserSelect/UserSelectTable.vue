<template>
  <Dialog
    v-model="dialogVisible"
    title="用户选择"
    width="65%"
    :append-to-body="true"
    @close="closeDialog"
  >
    <el-row :gutter="20">
      <!-- 左侧部门树 -->
      <el-col :span="6" :xs="24">
        <ContentWrap class="h-1/1">
          <DeptTree @node-click="handleDeptNodeClick" />
        </ContentWrap>
      </el-col>
      <el-col :span="18" :xs="24">
        <!-- 搜索 -->
        <ContentWrap>
          <el-form
            class="-mb-15px"
            :model="queryParams"
            ref="queryFormRef"
            :inline="true"
            label-width="68px"
            @submit.prevent="handleQuery"
          >
            <el-form-item label="用户名称" prop="username">
              <el-input
                v-model="queryParams.username"
                placeholder="请输入用户名称"
                clearable
                @keyup.enter="handleQuery"
                class="!w-240px"
              />
            </el-form-item>
            <el-form-item>
              <el-button @click="handleQuery">
                <Icon class="mr-5px" icon="ep:search" />
                搜索
              </el-button>
            </el-form-item>
          </el-form>
        </ContentWrap>

        <ContentWrap v-if="chooseType">
          <div style="margin-bottom: 10px"> 已选择</div>
          <div class="flex gap-2">
            <el-tag
              v-for="tag in tags"
              :key="tag.userId"
              closable
              type="primary"
              @close="handleClose(tag)"
            >
              {{ tag.userName }}
            </el-tag>
          </div>
        </ContentWrap>
        <ContentWrap>
          <el-table
            ref="tableRef"
            v-loading="loading"
            :data="list"
            height="400"
            @current-change="handleCurrentChange"
          >
            <el-table-column label="用户编号" align="center" key="id" prop="id" />
            <el-table-column
              label="用户名称"
              align="center"
              prop="username"
              :show-overflow-tooltip="true"
            />
            <el-table-column
              label="部门"
              align="center"
              key="deptName"
              prop="deptName"
              :show-overflow-tooltip="true"
            />
          </el-table>
          <Pagination
            size="small"
            v-model:page="queryParams.pageNo"
            :total="total"
            v-model:limit="queryParams.pageSize"
            @pagination="getList"
          />
        </ContentWrap>
      </el-col>
    </el-row>
  </Dialog>
</template>

<script setup lang="ts">
import * as UserApi from '@/api/system/user'
import DeptTree from './DeptTree.vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
  chooseType: {
    //是否需要多选
    type: Boolean,
    default: false
  }
})
interface TagsItem {
  userName: string
  userId: string
}
const tags = ref<any>([])
defineOptions({ name: 'UserSelectButton' })

const dialogVisible = ref(false)
const loading = ref(true) // 列表的加载中
const total = ref(0) // 列表的总页数
const list = ref([]) // 列表的数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  username: undefined,
  nickname: undefined,
  mobile: undefined,
  status: undefined,
  deptId: undefined,
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const tableRef = ref()

const open = (copyChoose: any) => {
  console.log(dialogVisible.value, '')
  dialogVisible.value = true
  console.log(copyChoose, dialogVisible.value)
  if (props.chooseType) {
    tags.value = copyChoose || []
  } else {
  }
  // queryParams.username = undefined
  getList()
}

defineExpose({ open })

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await UserApi.getUserPage(queryParams)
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

/** 处理部门被点击 */
const handleDeptNodeClick = async (row) => {
  queryParams.deptId = row.id
  await getList()
}

/** 处理人员选择 */
const emit = defineEmits(['chooseSuccess', 'closeDialog'])

const handleCurrentChange = (val: UserApi.UserVO | undefined) => {
  console.log(val, 'val')
  if (val) {
    if (!props.chooseType) {
      dialogVisible.value = false
      emit('chooseSuccess', val)
    } else {
      dialogVisible.value = true

      let tagArray = { userId: val.id, userName: val.username }

      if (tags.value && tags.value.some((item: any) => item.userId == tagArray.userId)) {
        ElMessage.warning(`${tagArray.userName}已选择`)
      } else {
        tags.value?.push(tagArray)
      }
    }
  }
}
const handleClose = (tag: any) => {
  tags.value.splice(
    tags.value.findIndex((item) => item.userId == tag.userId),
    1
  )
}
const closeDialog = (val) => {
  dialogVisible.value = false
  queryFormRef.value.resetFields()
  if (props.chooseType) {
    emit('closeDialog', tags)
  }
}
const handleConfirm = () => {
  emit('closeDialog', tags)
}
// defineExpose({ close })
/** 初始化 */
onMounted(() => {
  getList()
})
</script>
