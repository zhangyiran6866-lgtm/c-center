import { registerMicroApps } from 'qiankun'
import { nextTick } from 'vue' // 记得导入 nextTick
import config from '@/qiankun-config/subAppConfig'

const { subApps } = config

export function registerApps() {
  try {
    registerMicroApps(subApps, {
      beforeLoad: [
        async (app) => {
         // console.log('before load', app)
          // 等待下一次 DOM 更新周期，保证 #sub-container 已经渲染到页面
          await nextTick()
          console.log('确认挂载容器已渲染，开始加载子应用', app.name)
        }
      ],
      beforeMount: [
        (app) => {
          console.log('before mount', app)
        }
      ],
      afterUnmount: [
        (app) => {
          console.log('after unmount', app)
        }
      ]
    })
  } catch (err) {
    console.log(err)
  }
}
