import { RouteConfig } from 'vue-router'

const routers: RouteConfig[] = [
  {
    name: '路网采集线路任务',
    path: '/road-test-task',
    component: () => import('@/views/road-test-task/index.vue')
  },
  {
    name: '车辆设备测试',
    path: '/cat-test',
    component: () => import('@/views/road-test-task/index.vue')
  }
]

export default routers
