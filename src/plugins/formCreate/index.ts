import type { App } from 'vue'
// 👇使用 form-create 需额外全局引入 element plus 组件
// import ElementPlus from 'element-plus'
// import 'element-plus/dist/index.css'
import FcDesigner from './fcDesignerPro/pc/index.es.js'
import FcDesignerMobile from './fcDesignerPro/mobile/index.es.js'
import formCreateMobile from './fcDesignerPro/mobile/mobile/form-create.vant.es.js'
// import vant from 'vant'
// import 'vant/lib/index.css'

//======================= 自定义组件 =======================
import { UploadFile, UploadImg, UploadImgs } from '@/components/UploadFile'
import { useApiSelect } from '@/components/FormCreate'
import { Editor } from '@/components/Editor'
import DictSelect from '@/components/FormCreate/src/components/DictSelect.vue'

const UserSelect = useApiSelect({
  name: 'UserSelect',
  labelField: 'nickname',
  valueField: 'id',
  url: '/system/user/simple-list'
})
const DeptSelect = useApiSelect({
  name: 'DeptSelect',
  labelField: 'name',
  valueField: 'id',
  url: '/system/dept/simple-list'
})
const ApiSelect = useApiSelect({
  name: 'ApiSelect'
})

const components = [
  UploadImg,
  UploadImgs,
  UploadFile,
  DictSelect,
  UserSelect,
  DeptSelect,
  ApiSelect,
  Editor
]

// 参考 http://www.form-create.com/v3/element-ui/auto-import.html 文档
export const setupFormCreate = (app: App<Element>) => {
  components.forEach((component) => {
    app.component(component.name as string, component)
  })
  
  // If these are indeed components and not plugins, use app.component
  // If they are plugins, we need to cast or fix the types
  if ((FcDesigner as any).install) {
    app.use(FcDesigner as any)
  } else {
    app.component('FcDesigner', FcDesigner as any)
  }

  if ((FcDesigner as any).formCreate) {
    app.use((FcDesigner as any).formCreate)
  }

  if ((FcDesignerMobile as any).install) {
    app.use(FcDesignerMobile as any)
  } else {
    app.component('FcDesignerMobile', FcDesignerMobile as any)
  }

  if ((formCreateMobile as any).install) {
    app.use(formCreateMobile as any)
  } else {
    app.component('FormCreateMobile', formCreateMobile as any)
  }
}
