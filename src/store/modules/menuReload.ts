// // src/utils/menuReload.ts
//
// import { useUserStoreWithOut } from '@/store/modules/user'
// import { usePermissionStoreWithOut } from '@/store/modules/permission'
// import router from '@/router'
//
// export async function reloadMenusFromBackend() {
//   const userStore = useUserStoreWithOut()
//   const permissionStore = usePermissionStoreWithOut()
//
//   // 清除现有动态路由
//   permissionStore.addRouters.forEach((route) => {
//     console.log(route.name)
//     if (route.name && router.hasRoute(route.name)) {
//       router.removeRoute(route.name)
//     }
//   })
//
//   // 再次调用接口获取用户信息和菜单（含缓存更新）
//   await userStore.resetUserInfoAction('system')
//
//   // 重新生成菜单路由（从缓存中获取刚刚存入的菜单）
//   await permissionStore.generateRoutes()
//
//   // 添加新的动态路由
//   permissionStore.addRouters.forEach((route) => {
//     router.addRoute(route)
//   })
//   // ✅ 强制触发当前路由重渲染
//   //const currentRoute = router.currentRoute.value
// }
