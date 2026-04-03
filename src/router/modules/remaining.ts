import { Layout } from '@/utils/routerHelper'

const { t } = useI18n()
/**
 * redirect: noredirect        当设置 noredirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'          设定路由的名字，一定要填写不然使用<keep-alive>时会出现各种问题
 * meta : {
 hidden: true              当设置 true 的时候该路由不会再侧边栏出现 如404，login等页面(默认 false)

 alwaysShow: true          当你一个路由下面的 children 声明的路由大于1个时，自动会变成嵌套的模式，
 只有一个时，会将那个子路由当做根路由显示在侧边栏，
 若你想不管路由下面的 children 声明的个数都显示你的根路由，
 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，
 一直显示根路由(默认 false)

 title: 'title'            设置该路由在侧边栏和面包屑中展示的名字

 icon: 'svg-name'          设置该路由的图标

 noCache: true             如果设置为true，则不会被 <keep-alive> 缓存(默认 false)

 breadcrumb: false         如果设置为false，则不会在breadcrumb面包屑中显示(默认 true)

 affix: true               如果设置为true，则会一直固定在tag项中(默认 false)

 noTagsView: true          如果设置为true，则不会出现在tag中(默认 false)

 activeMenu: '/dashboard'  显示高亮的路由路径

 followAuth: '/dashboard'  跟随哪个路由进行权限过滤

 canTo: true               设置为true即使hidden为true，也依然可以进行路由跳转(默认 false)
 }
 **/
const remainingRouter: AppRouteRecordRaw[] = [
  {
    path: '/redirect',
    component: Layout,
    name: 'RedirectLayout',
    children: [
      {
        path: '/redirect/:path(.*)',
        name: 'Redirect',
        component: () => import('@/views/Redirect/Redirect.vue'),
        meta: {}
      }
    ],
    meta: {
      hidden: true,
      noTagsView: true
    }
  },
  {
    path: '/',
    component: Layout,
    redirect: '/index',
    name: 'Home',
    meta: {},
    children: [
      {
        path: 'index',
        component: () => import('@/views/Home/Index.vue'),
        name: 'Index',
        meta: {
          title: t('router.home'),
          icon: 'ep:home-filled',
          noCache: false,
          affix: true //是否默认开启
        }
      }
    ]
  },
  {
    path: '/login',
    component: () => import('@/views/Login/Login.vue'),
    name: 'Login',
    meta: {
      hidden: true,
      title: t('router.login'),
      noTagsView: true
    }
  },
  {
    path: '/user',
    component: Layout,
    name: 'UserInfo',
    meta: {
      hidden: true
    },
    children: [
      {
        path: 'profile',
        component: () => import('@/views/Profile/Index.vue'),
        name: 'Profile',
        meta: {
          canTo: true,
          hidden: true,
          noTagsView: false,
          icon: 'ep:user',
          title: t('common.profile')
        }
      },
    ]
  },
  {
    path: '/sso',
    component: () => import('@/views/Login/Login.vue'),
    name: 'SSOLogin',
    meta: {
      hidden: true,
      title: t('router.login'),
      noTagsView: true
    }
  },
  {
    path: '/social-login',
    component: () => import('@/views/Login/SocialLogin.vue'),
    name: 'SocialLogin',
    meta: {
      hidden: true,
      title: t('router.socialLogin'),
      noTagsView: true
    }
  },
  {
    path: '/403',
    component: () => import('@/views/Error/403.vue'),
    name: 'NoAccess',
    meta: {
      hidden: true,
      title: '403',
      noTagsView: true
    }
  },
  {
    path: '/404',
    component: () => import('@/views/Error/404.vue'),
    name: 'NoFound',
    meta: {
      hidden: true,
      title: '404',
      noTagsView: true
    }
  },
  {
    path: '/500',
    component: () => import('@/views/Error/500.vue'),
    name: 'Error',
    meta: {
      hidden: true,
      title: '500',
      noTagsView: true
    }
  },
  {
    path: '/bpm',
    component: Layout,
    name: 'bpm',
    meta: {
      hidden: true
    },
    children: [
      {
        path: 'manager/form/edit',
        component: () => import('@/views/bpm/form/editor/index.vue'),
        name: 'BpmFormEditor',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '设计流程表单',
          activeMenu: '/bpm/manager/form'
        }
      },
      {
        path: 'manager/model/edit',
        component: () => import('@/views/bpm/model/editor/index.vue'),
        name: 'BpmModelEditor',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '设计流程',
          activeMenu: '/bpm/manager/model'
        }
      },
      {
        path: 'manager/simple/model',
        component: () => import('@/views/bpm/simple/SimpleModelDesign.vue'),
        name: 'SimpleModelDesign',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '仿钉钉设计流程',
          activeMenu: '/bpm/manager/model'
        }
      },
      {
        path: 'manager/definition',
        component: () => import('@/views/bpm/definition/index.vue'),
        name: 'BpmProcessDefinition',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '流程定义',
          activeMenu: '/bpm/manager/model'
        }
      },
      {
        path: 'process-instance/detail',
        component: () => import('@/views/bpm/processInstance/detail/index.vue'),
        name: 'BpmProcessInstanceDetail',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '流程详情',
          activeMenu: '/bpm/task/my'
        },
        props: (route) => ({
          id: route.query.id,
          taskId: route.query.taskId,
          activityId: route.query.activityId
        })
      },
      {
        path: 'oa/leave/create',
        component: () => import('@/views/bpm/oa/leave/create.vue'),
        name: 'OALeaveCreate',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '发起 OA 请假',
          activeMenu: '/bpm/oa/leave'
        }
      },
      {
        path: 'oa/leave/detail',
        component: () => import('@/views/bpm/oa/leave/detail.vue'),
        name: 'OALeaveDetail',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '查看 OA 请假',
          activeMenu: '/bpm/oa/leave'
        }
      },
      {
        path: 'manager/model/create',
        component: () => import('@/views/bpm/model/form/index.vue'),
        name: 'BpmModelCreate',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '创建流程',
          activeMenu: '/bpm/manager/model'
        }
      },
      {
        path: 'manager/model/update/:id',
        component: () => import('@/views/bpm/model/form/index.vue'),
        name: 'BpmModelUpdate',
        meta: {
          noCache: true,
          hidden: true,
          canTo: true,
          title: '修改流程',
          activeMenu: '/bpm/manager/model'
        }
      }
    ]
  },
  {
    path: '/oms-app',
    name: 'oms-App',
    component: () => import('@/layout/Layout.vue'), // ✅ 使用主应用 layout
    meta: {
      hidden: false,
      title: 'OMS订单系统',
      affix: true, //是否默认开启
      noTagsView: true
    },
    children: [
      {
        path: '/oms-app:pathMatch(.*)*',
        name: 'oms-children',
        meta: {
          hidden: true,
          title: 'OMS订单系统',
          affix: true, //是否默认开启
          isMicroApp: true,
        }, // ✅ 用 meta 标识这是微应用
        component: () => import('@/layout/Layout.vue') // ✅ 统一承载子应用的组件
      }
    ]
  },
  {
    path: '/standard-app',
    name: 'standard-App',
    component: () => import('@/layout/Layout.vue'), // ✅ 使用主应用 layout
    meta: {
      hidden: false,
      title: '标准库系统',
      affix: true, //是否默认开启
      noTagsView: true
    },
    children: [
      {
        path: '/standard-app:pathMatch(.*)*',
        name: 'standard-children',
        meta: {
          hidden: true,
          title: '标准库系统',
          affix: true, //是否默认开启
          isMicroApp: true,

        }, // ✅ 用 meta 标识这是微应用
        component: () => import('@/layout/Layout.vue') // ✅ 统一承载子应用的组件
      }
    ]
  },
  {
    path: '/crm-app',
    name: 'crm-App',
    component: () => import('@/layout/Layout.vue'), // ✅ 使用主应用 layout
    meta: {
      hidden: false,
      title: 'CRM系统',
      affix: true, //是否默认开启
      noTagsView: true
    },
    children: [
      {
        path: '/crm-app:pathMatch(.*)*',
        name: 'crm-children',
        meta: {
          hidden: true,
          title: 'CRM系统',
          affix: true, //是否默认开启
          isMicroApp: true,

        }, // ✅ 用 meta 标识这是微应用
        component: () => import('@/layout/Layout.vue') // ✅ 统一承载子应用的组件
      }
    ]
  },
  {
    path: '/performance-app',
    name: 'performance-App',
    component: () => import('@/layout/Layout.vue'), // ✅ 使用主应用 layout
    meta: {
      hidden: false,
      title: '绩效系统',
      affix: true, //是否默认开启
      noTagsView: true
    },
    children: [
      {
        path: '/performance-app:pathMatch(.*)*',
        name: 'performance-children',
        meta: {
          hidden: true,
          title: '绩效系统',
          affix: true, //是否默认开启
          isMicroApp: true,

        }, // ✅ 用 meta 标识这是微应用
        component: () => import('@/layout/Layout.vue') // ✅ 统一承载子应用的组件
      }
    ]
  },
  {
    path: '/project-app',
    name: 'project-App',
    component: () => import('@/layout/Layout.vue'), // ✅ 使用主应用 layout
    meta: {
      hidden: false,
      title: '项目任务系统',
      affix: true, //是否默认开启
      noTagsView: true
    },
    children: [
      {
        path: '/project-app:pathMatch(.*)*',
        name: 'project-children',
        meta: {
          hidden: true,
          title: 'project系统',
          affix: true, //是否默认开启
          isMicroApp: true,

        }, // ✅ 用 meta 标识这是微应用
        component: () => import('@/layout/Layout.vue') // ✅ 统一承载子应用的组件
      }
    ]
  },
  // {
  //   path: '/scm-app',
  //   name: 'scm-App',
  //   component: () => import('@/layout/Layout.vue'), // ✅ 使用主应用 layout
  //   meta: {
  //     hidden: false,
  //     title: 'SCM系统',
  //     affix: true, //是否默认开启
  //     noTagsView: true
  //   },
  //   children: [
  //     {
  //       path: '/scm-app:pathMatch(.*)*',
  //       name: 'scm-children',
  //       meta: {
  //         hidden: true,
  //         title: 'scm系统',
  //         affix: true, //是否默认开启
  //         isMicroApp: true,

  //       }, // ✅ 用 meta 标识这是微应用
  //       component: () => import('@/layout/Layout.vue') // ✅ 统一承载子应用的组件
  //     }
  //   ]
  // },
  {
    path: '/bi-app',
    name: 'bi-App',
    component: () => import('@/layout/Layout.vue'), // ✅ 使用主应用 layout
    meta: {
      hidden: false,
      title: 'BI报表系统',
      affix: true, //是否默认开启
      noTagsView: true
    },
    children: [
      {
        path: '/bi-app:pathMatch(.*)*',
        name: 'bi-children',
        meta: {
          hidden: true,
          title: 'BI系统',
          affix: true, //是否默认开启
          isMicroApp: true,

        }, // ✅ 用 meta 标识这是微应用
        component: () => import('@/layout/Layout.vue') // ✅ 统一承载子应用的组件
      }
    ]
  },
  {
    path: '/system-app',
    name: 'system-App',
    component: () => import('@/layout/Layout.vue'), // ✅ 使用主应用 layout
    meta: {
      hidden: false,
      title: '基础系统',
      affix: true, //是否默认开启
      noTagsView: true
    },
    children: [
      {
        path: '/system-app/:pathMatch(.*)*',
        name: 'system-children',
        meta: {
          hidden: true,
          title: '基础系统',
          affix: true, //是否默认开启
          isMicroApp: true,

        }, // ✅ 用 meta 标识这是微应用
        component: () => import('@/layout/Layout.vue') // ✅ 统一承载子应用的组件
      }
    ]
  },
]
export default remainingRouter
