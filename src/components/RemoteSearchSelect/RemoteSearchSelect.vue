<template>
  <!-- 远程搜索带分页 -->
  <el-select
    style="width: 100%"
    v-model="selectedValue"
    filterable
    remote
    placeholder="请输入"
    :remote-method="remoteSearch"
    :loading="loading"
    @change="handleChange"
    @focus="handleFocus"
    @clear="handleClear"
    @blur="handleBlur"
    clearable
    :allow-create="allowCreate"
  >
    <el-option
      v-for="item in options"
      :key="item[keyField]"
      :label="item[labelField]"
      :value="item[valueField]"
    >
      <slot :item="item"></slot>
    </el-option>
    <div class="select-footer" v-if="total > 0">
      <div class="total-count">共 {{ total }} 条</div>
      <div class="select-pagination" v-if="total > pageSize">
        <el-pagination
          small
          layout="prev, pager, next"
          :total="total"
          :page-size="pageSize"
          v-model:current-page="currentPage"
          @current-change="handlePageChange"
        />
      </div>
    </div>
  </el-select>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import request from '@/config/axios'
import { useDebounceFn } from '@vueuse/core'

const props = defineProps({
  allowCreate: {
    type: Boolean,
    default: true
  },
  modelValue: {
    type: [String, Number],
    default: ''
  },
  apiUrl: {
    type: String,
    required: true
  },
  method: {
    type: String,
    default: 'get'
  },
  // 自定义字段映射
  // 显示的label
  labelField: {
    type: String,
    default: 'label'
  },
  // 显示的value
  valueField: {
    type: String,
    default: 'value'
  },
  keyField: {
    type: String,
    default: 'id'
  },
  // 请求参数自定义
  searchParamName: {
    type: String,
    default: 'keyword'
  },
  pageParamName: {
    type: String,
    default: 'pageNo'
  },
  pageSizeParamName: {
    type: String,
    default: 'pageSize'
  },
  // 响应数据结构配置
  responseListField: {
    type: String,
    default: 'list'
  },
  responseTotalField: {
    type: String,
    default: 'total'
  },
  // 额外的请求参数
  extraParams: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:modelValue', 'change', 'select'])

const selectedValue = ref(props.modelValue)
const options = ref([])
const originalOptions = ref([])
const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const keyword = ref('')
const isFirstFocus = ref(true)
const selectedOption = ref(null)
const route = useRoute()
// 监听 modelValue 变化
watch(() => props.modelValue, (newVal) => {
  selectedValue.value = newVal
})
// 使用防抖包装的远程搜索方法
const remoteSearch = useDebounceFn(async (query: string) => {
  
  if(route.path !== '/mall/trade/order'){
    if(query == '' || query == undefined){
        return
      }
      loading.value = true
      // 只在关键词变化时重置页码
      if (keyword.value !== query) {
        currentPage.value = 1
      }
      keyword.value = query
      try {
      const params = {
        [props.searchParamName]: query,
        [props.pageParamName]: currentPage.value,
        [props.pageSizeParamName]: pageSize.value,
        ...props.extraParams
      }
      let responseData = {}
      if(props.method == 'get'){
        responseData = await request.get({url:import.meta.env.VITE_BASE_URL + import.meta.env.VITE_API_URL + props.apiUrl,params: params})
      }else{
        responseData = await request.post({url:import.meta.env.VITE_BASE_URL + import.meta.env.VITE_API_URL + props.apiUrl,data: params})
      }
      console.log(responseData[props.responseListField])
      options.value = responseData[props.responseListField] || []
      total.value = responseData[props.responseTotalField] || 0
    } catch (error) {
      console.error('搜索出错：', error)
    } finally {
      loading.value = false
    }
  }else{
    // 在订单页面进行本地模糊匹配
    // 如果输入为空，显示所有选项
    if (query == '' || query == undefined) {
      options.value = originalOptions.value
      return
    }
    
    // 进行模糊匹配，不转换大小写，直接匹配原始字符串
    options.value = originalOptions.value.filter(item => {
      const label = String(item[props.labelField] || '')
      return label.indexOf(query) !== -1
    })
  }
}, 300)

const handleChange = (value) => {
  // 如果是新创建的值，直接使用该值
  if (typeof value === 'string' && !options.value.find(item => item[props.valueField] === value)) {
    selectedOption.value = {
      [props.labelField]: value,
      [props.valueField]: value,
      [props.keyField]: value,
      isCustomCreated: true
    }
  } else {
    selectedOption.value = options.value.find(item => item[props.valueField] === value)
  }
  emit('update:modelValue', value)
  emit('change', value)
  emit('select', selectedOption.value)
}

const setOptions = (option) => {
  options.value = option
  originalOptions.value = option
  total.value = 0
}
defineExpose({
  setOptions
})
const handleFocus = () => {
  remoteSearch(keyword.value)
  isFirstFocus.value = false
}
const handleClear = () => {
  selectedValue.value = ''
  keyword.value = ''
  selectedOption.value = null
  emit('update:modelValue', '')
  emit('change', '')
  emit('select', null)
  remoteSearch('')
}

const handlePageChange = async (page: number) => {
  currentPage.value = page
  if (keyword.value) {
    await remoteSearch(keyword.value)
  }
}

// 初始化加载
onMounted(() => {
  remoteSearch('')
  currentPage.value = 1
  console.log(123123)
})
</script>

<style scoped>
.select-footer {
  display: flex;
  padding: 8px;
  border-top: 1px solid #EBEEF5;
  align-items: center;
  justify-content: space-between;
}

.total-count {
  padding-left: 8px;
  font-size: 12px;
  color: #909399;
}

:deep(.el-pagination) {
  padding: 0;
  margin-left: 8px;
}
</style>

