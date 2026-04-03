import { getAccessToken, getRefreshToken } from '@/utils/auth'

export default {
  subApps: [
    {
      name: 'oms-app', // 子应用名称，保持唯一性。
      entry: import.meta.env.VITE_OMS_URL, //'转发到当前设置的链接下面。
      container: '#sub-container', // 主应用中，组件中挂载子应用的dom
      activeRule: '/oms-app', // 路由匹配规则
      props: {
        isMicroFrontend: true, //传递参数给子应用
        mainappAccessToken: getAccessToken(),
        mainappRefreshToken: getRefreshToken()
      } // 主应用与子应用通信传值
    },
    {
      name: 'standard-app', // 子应用名称，保持唯一性。
      entry: import.meta.env.VITE_STANDARD_URL, //'转发到当前设置的链接下面。
      container: '#sub-container', // 主应用中，组件中挂载子应用的dom
      activeRule: '/standard-app', // 路由匹配规则
      props: {
        isMicroFrontend: true, //传递参数给子应用
        mainappAccessToken: getAccessToken(),
        mainappRefreshToken: getRefreshToken()
      } // 主应用与子应用通信传值
    },

    {
      name: 'crm-app', // 子应用名称，保持唯一性。
      entry: import.meta.env.VITE_CRM_URL, //'转发到当前设置的链接下面。
      container: '#sub-container', // 主应用中，组件中挂载子应用的dom
      activeRule: '/crm-app', // 路由匹配规则
      props: {
        isMicroFrontend: true, //传递参数给子应用
        mainappAccessToken: getAccessToken(),
        mainappRefreshToken: getRefreshToken()
      } // 主应用与子应用通信传值
    },
    {
      name: 'project-app', // 子应用名称，保持唯一性。
      entry: import.meta.env.VITE_PROJECT_URL, //'转发到当前设置的链接下面。
      container: '#sub-container', // 主应用中，组件中挂载子应用的dom
      activeRule: '/project-app', // 路由匹配规则
      props: {
        isMicroFrontend: true, //传递参数给子应用
        mainappAccessToken: getAccessToken(),
        mainappRefreshToken: getRefreshToken()
      } // 主应用与子应用通信传值
    },
    {
      name: 'performance-app', // 子应用名称，保持唯一性。
      entry: import.meta.env.VITE_PERFORMANCE_URL, //'转发到当前设置的链接下面。
      container: '#sub-container', // 主应用中，组件中挂载子应用的dom
      activeRule: '/performance-app', // 路由匹配规则
      props: {
        isMicroFrontend: true, //传递参数给子应用
        mainappAccessToken: getAccessToken(),
        mainappRefreshToken: getRefreshToken()
      } // 主应用与子应用通信传值
    },
    {
      name: 'bi-app', // 子应用名称，保持唯一性。
      entry: import.meta.env.VITE_BI_URL, //'转发到当前设置的链接下面。
      container: '#sub-container', // 主应用中，组件中挂载子应用的dom
      activeRule: '/bi-app', // 路由匹配规则
      props: {
        isMicroFrontend: true, //传递参数给子应用
        mainappAccessToken: getAccessToken(),
        mainappRefreshToken: getRefreshToken()
      } // 主应用与子应用通信传值
    },
    // {
    //   name: 'scm-app', // 子应用名称，保持唯一性。
    //   entry: import.meta.env.VITE_SCM_URL, //'转发到当前设置的链接下面。
    //   container: '#sub-container', // 主应用中，组件中挂载子应用的dom
    //   activeRule: '/scm-app', // 路由匹配规则
    //   props: {
    //     isMicroFrontend: true, //传递参数给子应用
    //     mainappAccessToken: getAccessToken(),
    //     mainappRefreshToken: getRefreshToken()
    //   } // 主应用与子应用通信传值
    // },
    {
      name: 'system-app', // 子应用名称，保持唯一性。
      entry: import.meta.env.VITE_SYSTEM_URL, //'', // 子应用入口，本地环境下指定端口。当主应用匹配到activeRule时，会被转发到当前设置的链接下面。
      container: '#sub-container', // 主应用中，组件中挂载子应用的dom
      activeRule: '/system-app', // 路由匹配规则
      props: {
        isMicroFrontend: true, //传递参数给子应用
        mainappAccessToken: getAccessToken(),
        mainappRefreshToken: getRefreshToken()
      } // 主应用与子应用通信传值
    },
  ]
}
