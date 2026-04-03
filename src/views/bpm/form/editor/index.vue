<template>
  <ContentWrap>
    <el-row>
      <el-col>
        <div class="float-right mb-2">
          <el-button size="small" type="primary" @click="showJson">生成 2JSON</el-button>
          <el-button size="small" type="success" @click="showOption">生成 Options</el-button>
          <el-button size="small" type="danger" @click="showTemplate">生成组件</el-button>
        </div>
      </el-col>
    </el-row>
    <!-- 表单设计器 -->
    <FcDesigner ref="designer" height="780px" :config="designerConfig" :field="field" :list="FormList" >
      <template #handle>
      <el-button round size="small" type="primary" @click="handleSave">
        <Icon class="mr-5px" icon="ep:plus" />
        保存
      </el-button>
    </template>
  </FcDesigner>     
  </ContentWrap>

  <!-- 弹窗：表单预览 -->
  <Dialog v-model="dialogVisible" :title="dialogTitle" max-height="600">
    <div v-if="dialogVisible" ref="editor">
      <el-button style="float: right" @click="copy(formData)">
        {{ t('common.copy') }}
      </el-button>
      <el-scrollbar height="580">
        <div>
          <pre><code v-dompurify-html="highlightedCode(formData)" class="hljs"></code></pre>
        </div>
      </el-scrollbar>
    </div>
  </Dialog>

  <Dialog v-model="dialogVisible_save" title="保存表单" width="600">
    <el-form ref="formRef" :model="formData_save" :rules="formRules" label-width="80px">
      
      <el-form-item label="表单名" prop="name">
        <el-input v-model="formData_save.name" placeholder="请输入表单名" />
      </el-form-item>
      <el-form-item label="所属分类" prop="category">
        <el-select v-model="formData_save.category" placeholder="请选择所属分类">
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.FORM_TYPE)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-radio-group v-model="formData_save.status">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.COMMON_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="formData_save.remark" placeholder="请输入备注" type="textarea" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button :disabled="formLoading" type="primary" @click="submitForm">确 定</el-button>
      <el-button @click="dialogVisible_save = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script lang="ts" setup>
import { useFormCreateDesigner } from '@/components/FormCreate'
import { encodeConf, encodeFields ,setConfAndFields,setConfAndFieldsString} from '@/utils/formCreate'
import { CommonStatusEnum } from '@/utils/constants'
import { getAccessToken } from '@/utils/auth' // 根据你的实际路径导入
import { useClipboard } from '@vueuse/core'
import { isString } from '@/utils/is'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'

import hljs from 'highlight.js' // 导入代码高亮文件
import 'highlight.js/styles/github.css' // 导入代码高亮样式
import xml from 'highlight.js/lib/languages/java'
import json from 'highlight.js/lib/languages/json'
import formCreate from '@form-create/element-ui'
import * as FormApi from '@/api/system/form'
import { valueEquals } from 'element-plus'
const { query } = useRoute() // 路由信息

defineOptions({ name: 'pcFormCreateEditor' })
const formLoading = ref(false)

const { t } = useI18n() // 国际化
const message = useMessage() // 消息

const designer = ref() // 表单设计器
const dialogVisible = ref(false) // 弹窗的是否展示
const dialogVisible_save = ref(false)
const dialogTitle = ref('') // 弹窗的标题
const formType = ref(-1) // 表单的类型：0 - 生成 JSON；1 - 生成 Options；2 - 生成组件
const formData=ref('')
const formData_save = ref<any>({
  id: undefined,
  name: '',
  status: CommonStatusEnum.ENABLE,
  remark: '',
  source:'1',//pc 
  category: '',
  conf: undefined,
  fields: undefined,
  createTime: undefined
})
const formRef = ref() // 表单 Ref
useFormCreateDesigner(designer) // 表单设计器增强

const  FormList = ref([
    {
        label: '事件交互',
        rule: "[{\"type\":\"fcDialog\",\"props\":{\"title\":\"弹出框\",\"rule\":[]},\"native\":true,\"ignore\":true,\"_fc_id\":\"id_Fa4umc4i4z4oacc\",\"name\":\"ref_Fgdkmc4i4z4oadc\",\"field\":\"F4tmmc4i4z4oaec\",\"display\":true,\"hidden\":false,\"_fc_drag_tag\":\"fcDialog\"}] ",
        children: [
            {
                label: '监听事件',
                info: '捕捉组件交互事件，便于实现动态响应和逻辑处理',
                rule: "[{\"type\":\"input\",\"field\":\"F7fjlxvqrlfzeic\",\"title\":\"输入框\",\"info\":\"\",\"$required\":false,\"_fc_id\":\"id_Fzbxlxvqrlfzejc\",\"name\":\"ref_Frkelxvqrlfzekc\",\"_fc_drag_tag\":\"input\",\"display\":true,\"hidden\":false,\"on\":{\"blur\":\"$FNX:$inject.api.getRefRule('ref_Fyd6lxvqrvboemc').children = ['触发了blur事件' + Date.now()]\",\"focus\":\"$FNX:$inject.api.getRefRule('ref_Fyd6lxvqrvboemc').children = ['触发了focus事件' + Date.now()]\",\"input\":\"$FNX:$inject.api.getRefRule('ref_Fyd6lxvqrvboemc').children = ['触发了input事件' + Date.now()]\"}},{\"type\":\"div\",\"native\":false,\"children\":[\"未触发\"],\"_fc_id\":\"id_F3xilxvqrvboelc\",\"name\":\"ref_Fyd6lxvqrvboemc\",\"_fc_drag_tag\":\"text\",\"style\":{\"color\":\"#666666FF\"},\"display\":true,\"hidden\":false,\"title\":\"结果\"}]",
            },
            {
                label: '执行动作',
                info: '允许触发特定行为，实现表单中的动态交互和流程控制',
                rule: "[{\"type\":\"div\",\"title\":\"动作顺序\",\"native\":false,\"style\":{\"whiteSpace\":\"pre-line\",\"display\":\"block\",\"width\":\"100%\"},\"children\":[\"1. 验证表单\\n2. 验证通过后禁用\\\"输入框\\\"组件\\n3. 修改\\\"输入框\\\"组件的值为\\\"FormCreate\\\"\"],\"_fc_id\":\"id_Fak3m1up7t31klc\",\"name\":\"ref_F500m1up7t31kmc\",\"display\":true,\"hidden\":false,\"_fc_drag_tag\":\"text\"},{\"type\":\"input\",\"field\":\"F71mm1up4r7pkic\",\"title\":\"输入框\",\"info\":\"\",\"$required\":true,\"_fc_id\":\"id_F22im1up4r7pkjc\",\"name\":\"ref_F2owm1up4r7pkkc\",\"display\":true,\"hidden\":false,\"_fc_drag_tag\":\"input\"},{\"type\":\"elButton\",\"children\":[\"执行\"],\"_fc_id\":\"id_Ftobm1up4gjhkgc\",\"name\":\"ref_Fm29m1up4gjhkhc\",\"display\":true,\"hidden\":false,\"_fc_drag_tag\":\"elButton\",\"$behavior\":{\"click\":[{\"method\":\"validate\",\"ignoreError\":false,\"stopPropagation\":\"\",\"expression\":\"\"},{\"method\":\"disabled\",\"ignoreError\":false,\"stopPropagation\":\"\",\"expression\":\"\",\"config\":{\"id\":[\"id_F22im1up4r7pkjc\"],\"compute\":false,\"status\":true}},{\"method\":\"setValue\",\"ignoreError\":false,\"stopPropagation\":\"\",\"expression\":\"\",\"config\":{\"formData\":[{\"id\":\"id_F22im1up4r7pkjc\",\"compute\":false,\"value\":\"FormCreate\"}]}}]},\"style\":{\"marginLeft\":\"125px\"}}]",
            }
        ],
    }])

 const formRules = reactive({
  name: [{ required: true, message: '表单名不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '开启状态不能为空', trigger: 'blur' }],
  category: [{ required: true, message: '所属分类不能为空', trigger: 'blur' }]
})
// 表单设计器配置
const designerConfig = ref({
  fieldReadonly: false,
  switchType: [], // 是否可以切换组件类型,或者可以相互切换的字段
  autoActive: true, // 是否自动选中拖入的组件
  useTemplate: false, // 是否生成vue2语法的模板组件
  formOptions: {
    form: {
      labelWidth: '100px' // 设置默认的 label 宽度为 100px
    }
  }, // 定义表单配置默认值
  hiddenDragMenu: false, // 隐藏拖拽操作按钮
  hiddenDragBtn: false, // 隐藏拖拽按钮
  hiddenMenu: [], // 隐藏部分菜单
  hiddenItem: [], // 隐藏部分组件
  hiddenItemConfig: {}, // 隐藏组件的部分配置项
  disabledItemConfig: {}, // 禁用组件的部分配置项
  showSaveBtn: false, // 是否显示保存按钮
  showConfig: true, // 是否显示右侧的配置界面
  showBaseForm: true, // 是否显示组件的基础配置表单
  showControl: true, // 是否显示组件联动
  showPropsForm: true, // 是否显示组件的属性配置表单
  showEventForm: true, // 是否显示组件的事件配置表单
  showValidateForm: true, // 是否显示组件的验证配置表单
  showFormConfig: true, // 是否显示表单配置
  showInputData: true, // 是否显示录入按钮
  showDevice: true, // 是否显示多端适配选项
  appendConfigData: [], // 定义渲染规则所需的formData,
  fieldList: []
})

interface FormField {
  label: string
  value:string
  children: Array<{
    label: string
    item?: string
    value?:string
    name?:string
    rule?: any
    update?: any
    props?: any
    validate?: any
  }>
}

const savedData = {
  

  // 多页数据（包含一个默认页和一个自定义页）
  "pageData": [
    
    // 自定义页面
    {
      "default": false,
      "type": "customPage",
      "main": {
        "name": "ref_page2",
        "label": "附加信息页1"
      },
      "config": {
        "labelField": "label"
      },
       "rule": [{
    "type": "input",
    "field": "Fti2mc5tid0iahc",
    "title": "输入框",
    "$required": false,
    "_fc_id": "id_F9thmc5tid0iaic",
    "name": "ref_Fqigmc5tid0iajc",
    "display": true,
    "hidden": false,
    "_fc_drag_tag": "input"
  },
  {
    "type": "input",
    "field": "Fjfsmc5tidc6akc",
    "title": "多行输入框",
    "$required": false,
    "props": {
      "type": "textarea"
    },
    "_fc_id": "id_Fhl7mc5tidc6alc",
    "name": "ref_Fmj4mc5tidc6amc",
    "display": true,
    "hidden": false,
    "_fc_drag_tag": "textarea"
  },
  {
    "type": "elMention",
    "field": "Fa82mc5tidu6anc",
    "title": "提及",
    "$required": false,
    "props": {
      "options": [{
          "label": "Fuphoenixes",
          "value": "Fuphoenixes"
        },
        {
          "label": "kooriookami",
          "value": "kooriookami"
        },
        {
          "label": "Jeremy",
          "value": "Jeremy"
        },
        {
          "label": "btea",
          "value": "btea"
        }
      ]
    },
    "_fc_id": "id_Fepmmc5tidu6aoc",
    "name": "ref_Famjmc5tidu6apc",
    "display": true,
    "hidden": false,
    "_fc_drag_tag": "elMention"
  }
]
      }
  ]
};



const submitForm = async () => {
  // 校验表单
  if (!formRef.value) return
  const valid = await formRef.value.validate()
  if (!valid) return
  // 提交请求
  formLoading.value = true
  try {
    const data = formData_save.value as unknown as FormApi.FormVO 

    data.conf = encodeConf(designer) // 表单配置
    console.log(data,"-=-=-=")
    data.fields = encodeFields(designer) // 表单字段
    console.log(data.fields,"-=-=-=")
    if (!data.id) {
      await FormApi.createForm(data)
      message.success('成功')
    } else {
      await FormApi.updateForm(data)
      message.success('成功')
    }
    dialogVisible_save.value = false
    close()
  } finally {
    formLoading.value = false
  }
}

/** 处理保存按钮 */
const handleSave = () => {
  dialogVisible_save.value = true
}

const field = ref<FormField[]>([])

const processFormFields = (columnData: any[]) => {
  return columnData.map((group) => {
    return {
      label: group.label,
      children: group.children.map((child) => {
       const parsedChild = JSON.parse(child);
        // Assign title to value if title exists    

          parsedChild.value = parsedChild.rule?.field;   
        return parsedChild;
      })
    }
  })
}

 

/** 打开弹窗 */
const openModel = (title: string) => {
  dialogVisible.value = true
  dialogTitle.value = title
}

/** 生成 JSON */
const showJson = () => {
  openModel('生成 JSON')
  formType.value = 0
  formData.value = designer.value.getRule()
}

/** 生成 Options */
const showOption = () => {
  openModel('生成 Options')
  formType.value = 1
  formData.value = designer.value.getOption()
}

/** 生成组件 */
const showTemplate = () => {
  openModel('生成组件')
  formType.value = 2
  formData.value = makeTemplate()
}

const makeTemplate = () => {
  const rule = designer.value.getRule()
  const opt = designer.value.getOption()
  return `<template>
    <form-create
      v-model:api="fApi"
      :rule="rule"
      :option="option"
      @submit="onSubmit"
    ></form-create>
  </template>
  <script setup lang=ts>
    const faps = ref(null)
    const rule = ref('')
    const option = ref('')
    const init = () => {
      rule.value = formCreate.parseJson('${formCreate.toJson(rule).replaceAll('\\', '\\\\')}')
      option.value = formCreate.parseJson('${JSON.stringify(opt)}')
    }
    const onSubmit = (formData) => {
      //todo 提交表单
    }
    init()
  <\/script>`
}

/** 复制 **/
const copy = async (text: string) => {
  const { copy, copied, isSupported } = useClipboard({ source: text })
  if (!isSupported) {
    message.error(t('common.copyError'))
  } else {
    await copy()
    if (unref(copied)) {
      message.success(t('common.copySuccess'))
    }
  }
}



/**
 * 代码高亮
 */
const highlightedCode = (code) => {
  // 处理语言和代码
  let language = 'json'
  if (formType.value === 2) {
    language = 'xml'
  }
  if (!isString(code)) {
    code = JSON.stringify(code)
  }
  // 高亮
  const result = hljs.highlight(language, code, true)
  return result.value || '&nbsp;'
}

/** 初始化 **/
onMounted(async () => {
      nextTick(() => {
      });
      golbalDataSource()
      setColumnList()
      setGolbalPages()


        // 注册代码高亮的各种语言
        hljs.registerLanguage('xml', xml)
        hljs.registerLanguage('json', json)

        

          // 场景一：新增表单
        const id = query.id as unknown as number
        if (!id) {
          return
        }
        
        // 场景二：修改表单
        const data = await FormApi.getForm(id)
        console.log(data,"------ad",data.category)
        formData.value = data
       data.category = Number(data.category)
        await nextTick() 
       setConfAndFieldsString(designer, data.conf, data.fields)


  
})


const setGolbalPages = () =>{
    
  // console.log('designer:', designer.value);
  // designer.value.pageData =  savedData.pageData;

  // //designer.value.setPageData(savedData.pageData);
  // console.log('designer:', designer.value.pageData);

  // console.log(designer.value.pageData,"=-=-=asdf")
}


//设置公用字段
const setColumnList = async ()=>{

  const { data: columnData } = await FormApi.getFormColumnJson()
  if (columnData && Array.isArray(columnData)) {
    const processedFields = processFormFields(columnData)
    field.value = processedFields
    designerConfig.value.fieldList = processedFields
    console.log(columnData)
    await nextTick()
  }

}

const golbalDataSource =()=>{
  
   //导入全局事件
    designer.value.setGlobalEvent({
        "event_Feq4lui56zxbabc": {
            "label": "自定义",
            "deletable": false,
            "handle": function ($inject) {
                console.log($inject);
            }
        },
    });
    //导入全局变量
    designer.value.setGlobalVariable({
        "var_Fppdlz6gytmzb1c": {
            "label": "token",
            "deletable": false,
            "handle": function (get, api) {
            return getAccessToken();
            }
        }
    })
    //导入全局样式
    designer.value.setGlobalClass({
        "cls_Fzmulzw3u0oib0c": {
            "label": "fff",
            "deletable": false,
            "style": {
                "color": "red"
            }
        }
    })
    //导入全局数据源
    designer.value.setGlobalData({
        "data_Fk6dlui4k0xuabc": {
            "label": "自定义数据",
            "type": "static",
            "data": [
                1,
                2,
                3,
                4
            ]
        },
        "data_Fs1elui4kttlacc": {
            "action": "http://121.40.188.195:9800/",
            "deletable": false,
            "method": "GET",
            "headers": { },
            "data": {},
            "parse": function (res) {
                return res.data;
                },
            "label": "自定义接口数据",
            "type": "fetch"
        }
    })
}

</script>
