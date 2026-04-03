import { App } from 'vue'
import RemoteSearchSelect from './RemoteSearchSelect.vue'

// 导出组件
export { RemoteSearchSelect }

// 导出安装函数
export default {
  install(app: App) {
    app.component('RemoteSearchSelect', RemoteSearchSelect)
  }
}