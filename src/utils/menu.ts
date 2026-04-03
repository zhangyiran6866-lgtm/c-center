import oms from '@/assets/imgs/index/oms.png'
import performance from '@/assets/imgs/index/performance.png'
import project from '@/assets/imgs/index/project.png'
import elearning from '@/assets/imgs/index/elearning.png'
import base from '@/assets/imgs/index/base.png'
import crm from '@/assets/imgs/index/crm.png'
import dryer from '@/assets/imgs/index/dryer.png'
import bii from '@/assets/imgs/index/bii.png'
import bzk from '@/assets/imgs/index/bzk.png'
import cg from '@/assets/imgs/index/cg.png'
import admin_wx from '@/assets/imgs/index/admin_wx.png'
import shop_wx from '@/assets/imgs/index/shop_wx.png'
import admin_qrcode from '@/assets/imgs/index/admin_qrcode.jpg'
import shop_qrcode from '@/assets/imgs/index/shop_qrcode.png'

export const centerMenu = [
  // {
  //   code: 'oms',
  //   title: 'OMS订单系统',
  //   description: '实现从订单接收到交付的全流程自动化管理，提升运营效率，优化客户体验。',
  //   icon: oms,
  //   url: import.meta.env.VITE_OMS_URL,
  //   name: 'oms-app'
  // },
  // {
  //   code: 'performance',
  //   title: '绩效系统',
  //   description:
  //     '用于评估和管理员工工作表现，通过设定目标、跟踪进度、评估结果，帮助提升员工效率和组织绩效。',
  //   icon: performance,
  //   url: import.meta.env.VITE_PERFORMANCE_URL,
  //   name: 'performance-app'
  // },
  // {
  //   code: 'project',
  //   title: '项目任务系统',
  //   description:
  //     '处理订单的系统，是物流管理系统的一部分，主要管理订单进入、处理、导出，并提供整个系统的一个订单。',
  //   icon: project,
  //   url: import.meta.env.VITE_PROJECT_URL,
  //   name: 'project-app'
  // },
  // {
  //   code: 'bzk',
  //   title: '标准库系统',
  //   description:
  //     '提供企业标准化数据管理，集中存储商品信息、供应商资料、质量标准等核心数据，支持高效查询和数据共享，确保企业数据一致性。',
  //   icon: bzk,
  //   url: import.meta.env.VITE_STANDARD_URL,
  //   name: 'bzk-app'
  // },
  // {
  //   code: 'system',
  //   title: '基础系统',
  //   description:
  //     '提供统一的权限控制和运维管理和实时监控，保障系统安全稳定运行，同时支持个性化配置。',
  //   icon: base,
  //   url: import.meta.env.VITE_SYSTEM_URL,
  //   name: 'system-app'
  // },
  // {
  //   code: 'crm',
  //   title: 'CRM系统',
  //   description:
  //     '用于管理与客户互动和关系的工具，旨在提升客户满意度、增强客户忠诚度并推动销售增长。',
  //   icon: crm,
  //   url: import.meta.env.VITE_CRM_URL,
  //   name: 'crm-app'
  // },
  // {
  //   code: 'bi',
  //   title: 'BI数据分析',
  //   description:
  //     '是一种数据分析和决策支持工具，通过整合多源数据，提供数据可视化、报表生成、多维分析和预测建模等功能。',
  //   icon: bii,
  //   url: import.meta.env.VITE_BI_URL,
  //   name: 'BI-app'
  // },
  // {
  //   code: 'cg',
  //   title: '采购系统',
  //   description:
  //     '实现从需求提报到供应商管理的全流程数字化，优化采购流程，降低采购成本，提高供应链透明度，确保采购合规性与效率。',
  //   icon: cg
  // },
  {
    code: 'admin_wx',
    title: '管理小程序',
    description:
      '为管理人员提供移动端操作界面，支持随时随地查看运营数据、处理审批流程、管理团队任务，提升管理效率与决策速度。',
    icon: admin_wx,
    wechatQrcode: admin_qrcode,
    isWechat: true
  },
  // {
  //   code: 'shop_wx',
  //   title: '商城小程序',
  //   description:
  //     '为用户提供便捷的移动购物体验，集成商品浏览、购买、支付、售后等功能，支持个性化推荐，提升用户购物体验与转化率。',
  //   icon: shop_wx,
  //   wechatQrcode: shop_qrcode,
  //   isWechat: true
  // },
  {
    code: 'dajian',
    title: '共享吹风机系统',
    description: '是一种智能化的共享服务解决方案，旨在为学生提供便捷、安全的吹风机使用体验',
    icon: dryer,
    url: import.meta.env.VITE_DAJIAN_URL
  },
  {
    code: 'exam',
    title: 'E-Learning系统',
    description:
      '提供在线学习和培训平台，包含丰富的课程资源、考核测评和学习进度跟踪，支持员工持续成长与技能提升。',
    icon: elearning,
    url: import.meta.env.VITE_STANDARD_URL
  },
  {
    code: 'performance_new',
    title: '新绩效系统',
    description: '新一代绩效管理系统',
    icon: performance,
    url: (import.meta as any).env.VITE_NEW_PERFORMANCE_URL
  }
]


