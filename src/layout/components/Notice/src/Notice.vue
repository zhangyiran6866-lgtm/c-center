<script setup lang="ts">
import { ref, reactive, toRefs, computed, watch, onMounted } from 'vue'
import { propTypes } from '@/utils/propTypes'
import { useTodoStore } from '@/store/modules/todo'

defineOptions({ name: 'Notice' })

defineProps({
  color: propTypes.string.def('')
})

const { push } = useRouter() // 路由
const todoStore = useTodoStore()
const showAll = ref(false) // 控制是否显示全部
const loading = ref(false) // 控制加载状态

/** 获取通知列表 */
const todoList = computed(() => {
  return {
    count: todoStore.getTodoCount,
    dataList: todoStore.getTodoItems
  }
})

const displayedTodoList = computed(() => {
  if (showAll.value) {
    return todoList.value.dataList
  }
  return todoList.value.dataList?.slice(0, 4)
})

const gotoUrl = async (name, id) => {
  await todoStore.readTodo(id)
  push({ name: name })
}

const toggleShowAll = async () => {
  showAll.value = !showAll.value
  loading.value = true
  try {
    await todoStore.getTodoList(showAll.value)
  } finally {
    loading.value = false
  }
}

onMounted(() => {})
</script>
<template>
  <div class="flex items-center justify-center h-full">
    <el-popover placement="bottom-end" title="待办事项" trigger="click" width="400px">
      <template #reference>
        <!-- <el-badge :value="todoList.count" class="item"> -->
        <!-- <el-tag type="primary" size="large">待办</el-tag> -->
        <!-- <el-button size="large">待办</el-button> -->
        <!-- <span style="font-size: 16px">待办</span>
        </el-badge> -->
      </template>
      <el-row v-if="todoList?.dataList?.length > 0" v-loading="loading">
        <el-col :span="24">
          <div :class="['todo-list-container', { expanded: showAll }]">
            <div
              class="flex items-center justify-between mb-20px"
              v-for="item in displayedTodoList"
              :key="item.id"
            >
              <div class="flex items-center">
                <el-tag
                  class="mr-4px"
                  :type="item.systemCode === 'human' ? 'primary' : 'warning'"
                  >{{ item.systemCode === 'human' ? '绩效' : '订单' }}</el-tag
                >
                {{ item.userName }} <span>{{ item.message }}</span>
              </div>
              <el-link
                type="primary"
                :underline="false"
                @click="gotoUrl(item.componentName, item.id)"
              >
                {{ item.operate }}
                <el-icon>
                  <ArrowRightBold />
                </el-icon>
              </el-link>
            </div>
          </div>
        </el-col>
        <el-col :span="24" class="flex justify-center" v-if="todoList?.count > 4">
          <el-link type="primary" @click="toggleShowAll">
            {{ showAll ? '收起' : '......查看更多......' }}
          </el-link>
        </el-col>
      </el-row>
      <el-empty v-else description="暂无数据" />
    </el-popover>
  </div>
</template>

<style scoped lang="scss">
.item {
  padding-right: 10px;
  margin-top: 10px;
  margin-right: 10px;
}

.todo-list-container {
  max-height: 300px;
  overflow-y: auto;

  &.expanded {
    max-height: 500px;
  }

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #909399;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-track {
    background-color: #f5f7fa;
  }
}
</style>
