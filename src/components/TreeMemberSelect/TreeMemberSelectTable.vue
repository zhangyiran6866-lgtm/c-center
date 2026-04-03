<template>
  <Dialog v-model="dialogVisible" title="用户选择" width="1000" @close="closeDialog">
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
            <el-form-item label="用户名称">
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
        <ContentWrap>
          <div class="flex items-center gap-2">
            <div> 已选择 : </div>
            <el-tag v-for="member in choseMembers" :key="member.id" type="primary" class="mr-1">
              {{ member.username }}
            </el-tag>
          </div>
        </ContentWrap>
        <ContentWrap>
          <!-- 单选 -->
          <!-- <el-table size="small" ref="tableRef" v-if="!props.multiple" v-loading="loading" :data="list" height="330" @current-change="handleSelectCurrentChange"> -->
          <el-table
            size="small"
            ref="tableRef"
            v-if="!props.multiple"
            v-loading="loading"
            :data="list"
            height="330"
          >
            <el-table-column width="50">
              <template #default="scope">
                <el-radio
                  v-model="selectedRow"
                  :value="scope.row.id"
                  @change="handleSelectCurrentChange"
                />
              </template>
            </el-table-column>
            <el-table-column label="用户编号" align="center" key="id" prop="id" width="80" />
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
          <!-- 多选 -->
          <el-table
            ref="tableRef"
            v-else
            v-loading="loading"
            :data="list"
            height="450"
            @selection-change="handleSelectionChange"
          >
            <el-table-column type="selection" width="50" />
            <el-table-column label="用户编号" align="center" key="id" prop="id" width="80" />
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
            :total="total"
            v-model:page="queryParams.pageNo"
            v-model:limit="queryParams.pageSize"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </ContentWrap>
      </el-col>
    </el-row>
    <template #footer>
      <el-button type="primary" @click.prevent="submitForm">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import * as UserApi from '@/api/system/user'
import DeptTree from './MemberDeptTree.vue'
import { ElMessage } from 'element-plus'
import { UserVO } from '@/api/system/user'
import { multiply } from 'lodash-es'

const props = defineProps({
  chooseType: {
    type: Boolean,
    default: false
  },
  multiple: {
    type: Boolean,
    default: false
  }
})
const choseMembers = ref<UserVO[]>([])

defineOptions({ name: 'TreeMemberSelectButton' })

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

const selectedRow = ref()

const open = (copyChoose: any) => {
  dialogVisible.value = true

  if (props.chooseType) {
    choseMembers.value = copyChoose
  }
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
  selectedRow.value = undefined
  choseMembers.value = []
}

/** 处理部门被点击 */
const handleDeptNodeClick = async (row) => {
  queryParams.deptId = row.id
  await getList()
}

// 分页选择
const handleSizeChange = (newPageSize) => {
  queryParams.pageSize = newPageSize
}

const handleCurrentChange = (newPage) => {
  queryParams.pageNo = newPage
  getList()
}

/** 处理人员选择 */
const emit = defineEmits(['chosesuccess', 'closeDialog'])

// const handleSelectCurrentChange = (val: UserVO | undefined) => {
//   choseMembers.value = [val];
// }

const handleSelectCurrentChange = (val?: UserVO | undefined) => {
  const selectedData: UserVO | undefined = list.value.find(
    (row: UserVO) => row.id === selectedRow.value
  )
  choseMembers.value = [selectedData]
  allchoseProducts.value = [selectedData]
}

const allchoseProducts = ref([])
const handleSelectionChange = (val: []) => {
  // choseMembers.value = val;

  // 把选中的加入数组allchoseProducts并去重(跨页选择)
  allchoseProducts.value.push(...val)

  const uniquechoseRowsArr = allchoseProducts.value.filter(
    (item: any, index, self) => index === self.findIndex((t: any) => t.id === item.id)
  )
  // allchoseProducts.value = uniquechoseRowsArr
  choseMembers.value = uniquechoseRowsArr
}

const closeDialog = (val) => {
  dialogVisible.value = false
  if (props.chooseType) {
    emit('closeDialog', choseMembers)
  }
}

// const handleRowClick = (row, column, event) => {
//   console.log(row, column, event)
//   if (column.label) {
//     console.log(row, 'row')
//     selectedRow.value = row.id
//     handleSelectCurrentChange()
//   }
// }
const submitForm = () => {
  // if (!props.multiple) {
  // }
  dialogVisible.value = false
  emit('chosesuccess', choseMembers.value)
}
/** 初始化 */
onMounted(() => {
  getList()
})
</script>
