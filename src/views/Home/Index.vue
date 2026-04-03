<template>
  <div class="home-container">
    <div class="content-header">
      <!-- 个人信息详情 -->
      <div class="infoBox">
        <div class="weather">
          <img v-if="weatherInfo?.weather === '多云'" src="@/assets/imgs/home/cloudy2.png"
            style="width: 70px; height: 70px" alt="" />
          <img v-else-if="weatherInfo?.weather === '小雨'" src="@/assets/imgs/home/rain.png"
            style="width: 70px; height: 70px" alt="" />
          <img v-else-if="weatherInfo?.weather === '中雨' || weatherInfo?.weather === '大雨'"
            src="@/assets/imgs/home/bigrain.png" style="width: 70px; height: 70px" alt="" />
          <img v-else-if="weatherInfo?.weather === '雷阵雨'" src="@/assets/imgs/home/thunder.png"
            style="width: 70px; height: 70px" alt="" />
          <img v-else-if="weatherInfo?.weather === '晴'" src="@/assets/imgs/home/day.png"
            style="width: 70px; height: 70px" alt="" />
          <img v-else src="@/assets/imgs/home/cloudy2.png" style="width: 70px; height: 70px" alt="" />
          <div class="welcome">
            <span>Hi，欢迎登录本系统</span>
            <span style="margin-top: 10px; font-size: 18px">{{ weatherInfo?.date }}</span>
          </div>
        </div>
        <div class="work">
          <img src="@/assets/imgs/home/work.png" style="width: 50px; height: 50px" alt="" />
          <span style="color: #44a3ee; font-weight: bold; font-size: 18px; margin-left: 20px">打卡时间</span>
          <div class="time">
            <span>{{ userInfo?.workTime ? userInfo.workTime : '10:00' }}</span>
            <span> |</span>
            <span>{{ userInfo?.endWorkTime ? userInfo.endWorkTime : '19:00' }}</span>
          </div>
          <div class="schedule">
            <div class="schedule-item">
              <img src="@/assets/imgs/home/sun2.png" alt="" style="width: 30px; height: 30px" />
              <span style="margin-right: 10px; margin-left: 10px">上班</span>
              <span style="color: #7f7f7f; width: 60px">{{
                userInfo?.checkinTime ? userInfo.checkinTime : '未打卡'
              }}</span>
            </div>
            <div class="schedule-item" style="margin-top: 10px">
              <img src="@/assets/imgs/home/moon2.png" alt="" style="width: 30px; height: 30px" />
              <span style="margin-right: 10px; margin-left: 10px">下班</span>
              <span style="color: #7f7f7f; width: 60px">{{
                userInfo?.endCheckinTime ? userInfo.endCheckinTime : '未打卡'
              }}</span>
            </div>
          </div>
        </div>
        <div class="numerical">
          <div class="project">
            <span style="font-weight: bold">项目任务</span>
            <div class="project-item">
              <div class="point"></div>
              <div class="text">今日任务</div>
              <div :style="projectInfo?.taskCompleteRatio === -1 ? 'color: #7F7F7F' : 'color: #EC808D'">{{
                projectInfo?.taskCompleteRatio === -1
                  ? '暂无'
                  : projectInfo.taskCompleteRatio + '%'
              }}</div>
            </div>
            <div class="project-item">
              <div class="point"></div>
              <div class="text">明日计划</div>
              <img v-if="projectInfo.planComplete" src="@/assets/imgs/home/right.png" alt=""
                style="width: 20px; height: 20px; margin-left: 5px" />
              <img v-else src="@/assets/imgs/home/danger.png" alt=""
                style="width: 20px; height: 20px; margin-left: 5px" />
              <!-- <div>{{ projectInfo.planComplete ? '已提交' : '未提交' }}</div> -->
            </div>
          </div>
          <div class="project">
            <span style="font-weight: bold">绩效信息</span>
            <div class="project-item">
              <div class="point"></div>
              <div class="text">日报填报</div>
              <div>{{ performanceInfo?.needReportCount }}</div>
            </div>
            <div class="project-item">
              <div class="point"></div>
              <div class="text">上月得分</div>
              <div style="color: #f59a23">{{ performanceInfo?.totalScore }}</div>
            </div>
          </div>
        </div>
      </div>
      <!-- 常用应用 -->
      <el-card class="application" style="border-radius: 10px;" :body-style="{ padding: '0px' }" shadow="always">
        <template #header>
          <div class="card-header">
            <img src="@/assets/imgs/home/setting.png" alt="" style="width: 20px; height: 20px; margin-right: 10px" />
            <span style="font-size: 18px; font-weight: bold;">常用应用</span>
          </div>
        </template>
        <div class="applicationBox">
          <div class="item-box" @click="goEntrance('/oms-app/trade/order')">
            <img src="/src/assets/imgs/newIndex/order.png" style="width: 68px;height: 68px;" alt="" />
            <span>
              订单列表
            </span>
          </div>
          <div class="item-box" @click="goEntrance('/oms-app/member/wallet/user-credit')">
            <img src="/src/assets/imgs/newIndex/credit.png" style="width: 68px;height: 68px;" alt="" />
            <span>
              授信审核
            </span>
          </div>
          <div class="item-box" @click="goEntrance('/oms-app/trade/after-sale')">
            <img src="/src/assets/imgs/newIndex/available.png" style="width: 68px;height: 68px;" alt="" />
            <span>
              售后退款
            </span>
          </div>
          <div class="item-box" @click="goEntrance('/oms-app/trade/materialFlow')">
            <img src="/src/assets/imgs/newIndex/logistics.png" style="width: 68px;height: 68px;" alt="" />
            <span>
              物流查询
            </span>
          </div>
          <div class="item-box" @click="goEntrance('/performance-app/dailyReport/report')">
            <img src="/src/assets/imgs/newIndex/lManage.png" style="width: 68px;height: 68px;" alt="" />
            <span>
              日报填报
            </span>
          </div>
          <div class="item-box" @click="goEntrance('/crm-app/invoice/invoice')">
            <img src="/src/assets/imgs/newIndex/invoicing.png" style="width: 68px;height: 68px;" alt="" />
            <span>
              开票管理
            </span>
          </div>
          <div class="item-box" @click="goEntrance('/oms-app/trade/orderShipment')">
            <img src="/src/assets/imgs/newIndex/operation.png" style="width: 68px;height: 68px;" alt="" />
            <span>
              发货管理
            </span>
          </div>
          <div class="item-box" @click="goEntrance('/crm-app/customer/customer')">
            <img src="/src/assets/imgs/newIndex/customer.png" style="width: 68px;height: 68px;" alt="" />
            <span>
              客户管理
            </span>
          </div>
          <div class="item-box" @click="goEntrance('/crm-app/expenseManage/expenseApplication')">
            <img src="/src/assets/imgs/newIndex/marketing.png" style="width: 68px;height: 68px;" alt="" />
            <span>
              费用申请
            </span>
          </div>
          <div class="item-box" @click="goEntrance('/oms-app/member/wallet/accountReview')">
            <img src="/src/assets/imgs/newIndex/recorded.png" style="width: 68px;height: 68px;" alt="" />
            <span>
              上账审核
            </span>
          </div>
          <div class="item-box" @click="goEntrance('/bi-app/goods/commodity')">
            <img src="/src/assets/imgs/newIndex/marketing.png" style="width: 68px;height: 68px;" alt="" />
            <span>
              商品分析
            </span>
          </div>
        </div>
      </el-card>
      <!-- 产品信息 -->
      <el-card class="productBox" style="border-radius: 10px;" :body-style="{ padding: '0px' }" shadow="always">
        <template #header>
          <div class="card-header">
            <img src="@/assets/imgs/home/setting.png" alt="" style="width: 20px; height: 20px; margin-right: 10px" />
            <span style="font-size: 18px; font-weight: bold">产品信息</span>（近一年）
          </div>
        </template>
        <div class="product-item" v-for="(item, index) in productList" :key="index">
          <!-- <div class="p-index">{{ index }}</div> -->
          <img class="index-img" src="/src/assets/imgs/newIndex/index1.png" v-if="index === 0" alt="" width="20px" />
          <img class="index-img" src="/src/assets/imgs/newIndex/index2.png" v-if="index === 1" alt="" width="20px" />
          <img class="index-img" src="/src/assets/imgs/newIndex/index3.png" v-if="index === 2" alt="" width="20px" />
          <img :src="item.coverImages" alt="" width="50" height="50" />
          <div class="p-item-b">
            <div class="p-item-c">
              <span class="p-item-name">{{ item.spmc }}</span>
              <span class="p-item-money">销售数量
                <span style="color:#f59a23;font-weight: bold;margin-left: 5px;margin-right: 5px;font-size: large;">{{
                  item.xssl }}</span>
              </span>
            </div>
            <div class="p-item-c">
              <div>
                <el-tag style="margin-right: 6px;" size="small" type="primary">{{ item.tasteName }}</el-tag>
                <el-tag style="margin-right: 6px;" size="small" type="warning">{{ item.netContentName }}</el-tag>
                <el-tag style="margin-right: 6px;" size="small" type="success">{{ item.channelName }}</el-tag>
              </div>
              <span class="p-item-money">
                <!-- 较昨日 -->
                <!-- <el-icon color="#FF3D22" size="20" v-if="item.periodRate > 0">
                  <Top />
                </el-icon>
                <el-icon color="#00B80C" size="20" v-else>
                  <Bottom />
                </el-icon> -->
                <!-- <span :style="item.periodRate > 0 ? 'color: #FF3D22' : 'color: #00B80C'">
                  {{ item.periodRate > 0 ? '+' + item.periodRate + '%' : item.periodRate + '%' }}
                </span>
                <img src="/src/assets/imgs/newIndex/up.png" alt="" v-if="item.periodRate > 0" style="width: 25px;" />
                <img src="/src/assets/imgs/newIndex/down.png" alt="" v-else style="width: 25px;" /> -->
              </span>

            </div>
          </div>
        </div>
      </el-card>
    </div>

    <!-- 关键指标信息 -->
    <div class="shortcut-box">
      <div class="shortcut-title">
        <img src="@/assets/imgs/home/setting.png" alt="" style="width: 20px; height: 20px; margin-right: 10px" />
        <div style="font-size: 18px; font-weight: bold">关键指标</div>（线下）
      </div>
      <div class="shortcut-list">
        <div class="shortcut-item">
          <div class="s-name">
            <img src="/src/assets/imgs/newIndex/setting1.png" alt="" width="36" />
            今日销售额（万）
          </div>
          <div class="s-money">{{ keyData?.dayAmount ? formatToTenThousand(keyData?.dayAmount) : '---' }}</div>
          <div class="s-com">
            较昨日
            <span style="font-weight: bold;margin-left: 5px;font-size: large;"
              :style="keyData?.dayAmountGrowthRate > 0 ? 'color: #ED5D5E' : 'color: #3BD4A4'">{{
                keyData?.dayAmountGrowthRate
              }}</span>
            <img src="/src/assets/imgs/newIndex/growth.png" alt="" width="20" v-if="keyData?.dayAmountGrowthRate > 0" />
            <img src="/src/assets/imgs/newIndex/decline.png" alt="" width="20" v-else />
          </div>
        </div>
        <div class="shortcut-item">
          <div class="s-name">
            <img src="/src/assets/imgs/newIndex/setting2.png" alt="" width="36" />
            本月销售额（万）
          </div>
          <div class="s-money">{{ keyData?.monthAmount ? formatToTenThousand(keyData?.monthAmount) : '---' }}</div>
          <div class="s-com">
            较上月
            <span style="font-weight: bold;margin-left: 5px;font-size: large;"
              :style="keyData?.monthAmountGrowthRate > 0 ? 'color: #ED5D5E' : 'color: #3BD4A4'">{{
                keyData?.monthAmountGrowthRate }}</span>
            <img src="/src/assets/imgs/newIndex/growth.png" alt="" width="20"
              v-if="keyData?.monthAmountGrowthRate > 0" />
            <img src="/src/assets/imgs/newIndex/decline.png" alt="" width="20" v-else />
          </div>
        </div>
        <div class="shortcut-item">
          <div class="s-name">
            <img src="/src/assets/imgs/newIndex/setting3.png" alt="" width="36" />
            年度销售额（万）
          </div>
          <div class="s-money">{{ keyData?.yearAmount ? formatToTenThousand(keyData?.yearAmount) : '---' }}</div>
          <div class="s-com">
            较去年 <span style="font-weight: bold;margin-left: 5px;font-size: large;"
              :style="keyData?.yearAmountGrowthRate > 0 ? 'color: #ED5D5E' : 'color: #3BD4A4'">{{
                keyData?.yearAmountGrowthRate ? keyData?.yearAmountGrowthRate : '---' }}</span>
            <img src="/src/assets/imgs/newIndex/growth.png" alt="" width="20"
              v-if="keyData?.yearAmountGrowthRate > 0" />
            <img src="/src/assets/imgs/newIndex/decline.png" alt="" width="20" v-else />
          </div>
        </div>
        <div class="shortcut-item">
          <div class="s-name">
            <img src="/src/assets/imgs/newIndex/setting2.png" alt="" width="36" />
            本月授信支付（万）
          </div>
          <div class="s-money">{{ keyData?.monthCreditAmount ? formatToTenThousand(keyData?.monthCreditAmount) : '---'
          }}
          </div>
          <div class="s-com">
            较上月 <span style="font-weight: bold;margin-left: 5px;font-size: large;"
              :style="keyData?.monthCreditAmountGrowthRate > 0 ? 'color: #ED5D5E' : 'color: #3BD4A4'">{{
                keyData?.monthCreditAmountGrowthRate }}%</span>
            <img src="/src/assets/imgs/newIndex/growth.png" alt="" width="20"
              v-if="keyData?.monthCreditAmountGrowthRate > 0" />
            <img src="/src/assets/imgs/newIndex/decline.png" alt="" width="20" v-else />
          </div>
        </div>
        <div class="shortcut-item">
          <div class="s-name">
            <img src="/src/assets/imgs/newIndex/setting3.png" alt="" width="36" />
            年度授信支付（万）
          </div>
          <div class="s-money">{{ keyData?.yearCreditAmount ? formatToTenThousand(keyData?.yearCreditAmount) : '---' }}
          </div>
          <div class="s-com">
            较去年 <span style="font-weight: bold;margin-left: 5px;font-size: large;"
              :style="keyData?.yearCreditAmountGrowthRate > 0 ? 'color: #ED5D5E' : 'color: #3BD4A4'">{{
                keyData?.yearCreditAmountGrowthRate ? keyData?.yearCreditAmountGrowthRate : '---' }}</span>
          </div>
        </div>

        <div class="shortcut-item">
          <div class="s-name">
            <img src="/src/assets/imgs/newIndex/setting2.png" alt="" width="36" />本月退款额（万）
          </div>
          <div class="s-money">{{ keyData?.monthRefundAmount ? formatToTenThousand(keyData?.monthRefundAmount) : '--' }}
          </div>
          <div class="s-com">
            较上月 <span style="font-weight: bold;margin-left: 5px;font-size: large;"
              :style="keyData?.monthRefundGrowthRate > 0 ? 'color: #ED5D5E' : 'color: #3BD4A4'">{{
                keyData?.monthRefundGrowthRate }}</span>
            <img src="/src/assets/imgs/newIndex/growth.png" alt="" width="20"
              v-if="keyData?.monthRefundGrowthRate > 0" />
            <img src="/src/assets/imgs/newIndex/decline.png" alt="" width="20" v-else />
          </div>

        </div>
        <div class="shortcut-item">
          <div class="s-name">
            <img src="/src/assets/imgs/newIndex/setting3.png" alt="" width="36" />年度退款额（万）
          </div>
          <div class="s-money">{{ keyData?.yearRefundAmount ? formatToTenThousand(keyData?.yearRefundAmount) : '---' }}
          </div>
          <div class="s-com">
            较去年 <span style="font-weight: bold;margin-left: 5px;font-size: large;"
              :style="keyData?.yearRefundGrowthRate > 0 ? 'color: #ED5D5E' : 'color: #3BD4A4'">{{
                keyData?.yearRefundGrowthRate ? keyData?.yearRefundGrowthRate : '---' }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="chart-box">
      <!-- 订单数据 -->
      <div class="orderBox">
        <OrderLineChart :date-range="orderData.dates" :order-data="orderData.xsjes"
          :order-count-data="orderData.xssls" />
      </div>
      <!-- 通知公告 -->
      <el-card class="noticeBox" style="border-radius: 10px;" :body-style="{ padding: '0px' }" shadow="always">
        <template #header>
          <div class="notice-title">
            <img src="@/assets/imgs/home/setting.png" alt="" style="width: 20px; height: 20px; margin-right: 10px" />
            <div style="font-size: 18px; font-weight: bold; margin-right: 40px">待办事项</div>
            <el-button style="margin-left: auto" type="primary" @click="assignDialogVisible = true"
             v-hasPermi="['bpm:business-field:create']">任务指派</el-button>
          </div>
        </template>
        <el-tabs v-model="activeName" @tab-click="handleClick">
          <el-tab-pane :label="`待办任务(${toToCount?.todoTaskCount || 0})`" name="first" value="1" />
          <el-tab-pane :label="`已办任务(${toToCount?.doneTaskCount || 0})`" name="second" value="2" />
          <el-tab-pane :label="`我发起任务(${toToCount?.myStartTaskCount || 0})`" name="third" value="3" />
          <el-tab-pane :label="`我的任务(${toToCount?.myTaskCount || 0})`" name="fourth" value="4" />
          <el-tab-pane :label="`抄送我的(${toToCount?.copyToMeTaskCount || 0})`" name="fifth" value="5" />
        </el-tabs>
        <div style="padding: 10px;">
          <el-table :data="list" height="400" v-loading="loading" style="width: 100%">
            <el-table-column label="任务描述" prop="description" show-overflow-tooltip />
            <el-table-column label="开始时间" prop="taskTime" width="120">
              <template #default="scope">
                {{ scope.row.taskTime ? dayjs(scope.row.taskTime).format('YYYY-MM-DD HH:mm:ss') : '' }}
              </template>
            </el-table-column>
            <el-table-column label="超时(h)" prop="timeOut" width="80" align="center" />
            <el-table-column label="创建人" prop="createUserName" width="80" />
            <el-table-column label="指派人" prop="assigneeUserName" width="80" />
            <el-table-column label="状态" prop="status" width="100" align="center">
              <template #default="scope">
                <el-tag :type="getStatusType(scope.row.status)">
                  {{ getStatusLabel(scope.row.status) }}
                </el-tag>
              </template>
            </el-table-column>
            <!-- <el-table-column label="操作" width="80" align="center" fixed="right">
              <template #default="scope">
                <el-button link type="primary" @click="handleAudit(scope.row)">详情</el-button>
              </template>
            </el-table-column> -->
          </el-table>
          <el-pagination v-model:current-page="queryParams.pageNo" v-model:page-size="queryParams.pageSize"
            :page-sizes="[10, 20, 50, 100]" layout="total, sizes, prev, pager, next, jumper" :total="total"
            @size-change="getDoneList" @current-change="getDoneList"
            style="margin-top: 10px; justify-content: flex-end" />
        </div>
      </el-card>

    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="30%">
      <div style="display: flex; justify-content: center; align-items: center">
        <img :src="dialogQrcode" alt="小程序二维码" />
      </div>
      <p style="text-align: center; margin: 10px 0">登录系统用 企微用户 中文名 + 初始密码登录， 绑定微信关联手机号后可微信一键登录</p>
    </el-dialog>

    <!-- 任务指派弹窗 -->
    <Dialog v-model="assignDialogVisible" title="任务指派" width="500px">
      <el-form :model="assignForm" ref="assignFormRef" :rules="assignRules" label-width="120px">
        <el-form-item label="任务开始时间" prop="taskTime">
          <el-date-picker v-model="assignForm.taskTime" type="datetime" placeholder="选择日期时间"
            value-format="YYYY-MM-DD HH:mm:ss" style="width: 100%" />
        </el-form-item>
        <el-form-item label="超时时间(h)" prop="timeOut">
          <el-input-number v-model="assignForm.timeOut" :min="1" :precision="0" placeholder="请输入正整数"
            style="width: 100%" />
        </el-form-item>
        <el-form-item label="指派人" prop="assigneeUserId">
          <el-select v-model="assignForm.assigneeUserId" placeholder="请选择指派人"  filterable style="width: 100%">
            <el-option v-for="user in userList" :key="user.id" :label="user.nickname" :value="user.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="任务描述" prop="description">
          <el-input v-model="assignForm.description" type="textarea" placeholder="请输入任务描述" :rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="assignDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleAssignConfirm" :loading="assignLoading">确定</el-button>
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script lang="ts" setup>
  import dayjs from 'dayjs'
  import request from '@/config/axios'
  import { onMounted, ref, reactive } from 'vue'
  import { getSimpleUserList } from '@/api/system/user/index'
  import * as TaskApi from '@/api/bpm/task'
  import { NoticeApi } from '@/api/home/index'
  import { centerMenu } from '../../utils/menu'
  import { useAppStore } from '@/store/modules/app'
  import { dateFormatter } from '@/utils/formatTime'
  import { useTodoStore } from '@/store/modules/todo'
  import * as processApi from '@/api/bpm/processInstance'
  import OrderLineChart from './components/orderLineChart.vue'
  import { CACHE_KEY, useCache } from '@/hooks/web/useCache'
  import { useUserStoreWithOut } from '@/store/modules/user'
  import { BpmProcessInstanceStatus } from '@/utils/constants'
  import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
  import { Bottom, Top, Grid, HelpFilled } from '@element-plus/icons-vue'
  defineOptions({ name: 'Home' })
  const { push } = useRouter() // 路由
  const activeName = ref('first')
  const { wsCache } = useCache()
  const message = useMessage()
  const TodoRef = ref()
  const loading = ref(true)
  const currentDate = new Date()
  const appStore = useAppStore()
  const footer = computed(() => appStore.getFooter)
  const chooseDate = ref(dayjs(currentDate).format('YYYY-MM-DD'))
  const dialogVisible = ref(false)
  const dialogTitle = ref('')
  const dialogQrcode = ref('')
  const todoStore = useTodoStore()
  const schedule = ref()
  const scheduleDetail = ref()
  const total = ref(0) // 列表的总页数
  const list = ref<any>([]) // 列表的数据
  const intervalRef = ref<NodeJS.Timeout | null>(null) // 添加定时器
  const queryParams = reactive({
    pageNo: 1,
    pageSize: 10,
    name: '',
    category: undefined,
    processDefinitionKey: '',
    createTime: []
  })
  const userList = ref<any[]>([])
  const assignDialogVisible = ref(false)
  const assignLoading = ref(false)
  const assignFormRef = ref()
  const assignForm = reactive({
    taskTime: '',
    timeOut: undefined,
    assigneeUserId: [],
    description: ''
  })
  const assignRules = reactive({
    taskTime: [{ required: true, message: '请选择任务开始时间', trigger: 'change' }],
    timeOut: [{ required: true, message: '请输入超时时间', trigger: 'blur' }],
    assigneeUserId: [{ required: true, message: '请选择指派人', trigger: 'change' }],
    description: [{ required: true, message: '请输入任务描述', trigger: 'blur' }]
  })

  const getUserList = async () => {
    try {
      const data = await getSimpleUserList()
      userList.value = data
    } catch (error) {
      console.error('获取用户列表失败', error)
    }
  }

  const handleAssignConfirm = async () => {
    if (!assignFormRef.value) return
    await assignFormRef.value.validate(async (valid) => {
      if (valid) {
        assignLoading.value = true
        try {
          await TaskApi.taskAssignedApproval(assignForm)
          message.success('指派成功')
          assignDialogVisible.value = false
          // 重置表单
          Object.assign(assignForm, {
            taskTime: '',
            timeOut: undefined,
            assigneeUserId: [],
            description: ''
          })
          // 刷新待办列表
          getDoneList()
          getTaskCount()
        } catch (error) {
          console.error('指派失败', error)
        } finally {
          assignLoading.value = false
        }
      }
    })
  }
  const tabIndex = ref(1)
  const getStatusLabel = (status: number) => {
    const map = {
      1: '审批中',
      2: '已完成',
      3: '已驳回',
      4: '已取消',
      5: '办理中',
      6: '确认中'
    }
    return map[status] || '未知'
  }

  const getStatusType = (status: number) => {
    const map = {
      1: '',
      2: 'success',
      3: 'danger',
      4: 'info'
    }
    return map[status] || ''
  }

  const handleClick = (tab: any) => {
    tabIndex.value = Number(tab.index) + 1
    // if (tab.index === '0') {
    //   getTodoList()
    // } else if (tab.index === '1') {

    // } else if (tab.index === '2') {
    //   getCopyList()
    // }
    getDoneList()
    getTaskCount()
  }

  // 转成万元
  const formatToTenThousand = (value) => {
    return (value / 10000).toFixed(2)
  }

  /** 处理审批按钮 */
  const handleAudit = (row: any) => {
    push({
      name: 'BpmProcessInstanceDetail',
      query: {
        id: row.processInstance.id,
        taskId: row.id
      }
    })
  }

  /** 获取日程 */
  const getSchedule = async () => {
    schedule.value = await NoticeApi.getSchedule()
    getScheduleDetail(chooseDate.value)
  }

  /** 获取日程详情 */
  const getScheduleDetail = async (time: string) => {
    scheduleDetail.value = await NoticeApi.getScheduleDetail(time)
  }

  /** 获取订单数据 */
  const orderData = reactive({
    dates: [],
    xsjes: [],
    xssls: []

  })
  const catchOrderData = async () => {
    try {
      const res = await NoticeApi.getOrderData()

      orderData.xsjes = res.xsjes?.map((item) => {
        return (item / 10000).toFixed(2)
      })
      orderData.xssls = res.xssls
      orderData.dates = res.dates

    } catch {

    }

  }

  /** 获取产品信息 */
  const productList = ref()
  const getProduct = async () => {
    let params = {
      pageNo: 1,
      pageSize: 5,
      granularity: 'month',
      period: dayjs(currentDate).format('YYYYMM'),
      querytype: 'all',
      returnType: 'detail',
    }
    try {
      const res = await NoticeApi.getProductInfo(params)
      productList.value = res.list
    } catch {

    }
  }

  /** 获取关键指标 */
  const keyData = ref()
  const getKeyData = async () => {
    try {
      const res = await NoticeApi.getImportantInfo()
      keyData.value = res
    } catch { }
  }

  /**查看子系统 */
  const goEntrance = (url: string) => {
    push(url)
  }


  /** 获取每日数据 */
  const dataList = ref()
  const getDailyData = async () => {
    dataList.value = await NoticeApi.getDailyData()
  }

  /** 打开通知详情 */
  const NoticeRef = ref()
  const openNoticeDetail = (id: number) => {
    NoticeRef.value.open(id)
  }

  /** 获取消息列表 */
  const noticeList = ref()
  const getNotice = async () => {
    noticeList.value = await NoticeApi.getNoticeList()
    noticeList.value.forEach((element) => {
      if (NoticeRef.value.isUnRead(element.readStatus)) {
        openNoticeDetail(element.id)
      }
    })
  }

  /** 打开待办设置 */
  const openTodoSetting = () => {
    TodoRef.value.open()
  }

  const router = useRouter()
  const gotoUrl = async (name, id) => {
    await todoStore.readTodo(id)
    router.push({ name: name })
  }

  /** 获取所有数据接口 */
  const getAllApi = async () => {
    await Promise.all([
      getDailyData(),
      getNotice(),
      todoStore.getTodoList(false),
      getSchedule()
    ]).catch((err) => {
      console.log(err)
      loading.value = false
    })
    loading.value = false
  }

  /**去子系统 */
  const goSubSystem = async (code: string) => {
    const accessToken = wsCache.get('ACCESS_TOKEN')
    const refreshToken = wsCache.get('REFRESH_TOKEN')
    const system = centerMenu.find((s) => s.code === code)
    if (!system) return
    if (code === 'exam') {
      // 线上
      const userStore = useUserStoreWithOut() // 用户信息缓存
      const data = await request.get({
        baseURL: `https://exam-api.zhuoxi.group` + '/exam',
        url: `/api/sys/user/zx-login?userId=${userStore.getUser.id}`
      })
      window.location.href = `https://exam.zhuoxi.group/?token=${data.token}`
      return
    }
    if (system.isWechat) {
      dialogVisible.value = true
      dialogTitle.value = system.title
      dialogQrcode.value = system.wechatQrcode
      return
    }
    if (system.url) {
      window.location.href = system.url + `?accessToken=${accessToken}&refreshToken=${refreshToken}`
    }
  }

  //获取待办数量
  const toToCount = ref() as any
  const getTaskCount = async () => {
    loading.value = true
    try {
      const data = await TaskApi.getTodoCount()
      toToCount.value = data
    } finally {
      loading.value = false
    }
  }

  /** 查询代办列表 */
  // const getTodoList = async () => {
  //   loading.value = true
  //   try {
  //     const data = await TaskApi.getTaskTodoPage(queryParams)
  //     list.value = data.list
  //     total.value = data.total
  //   } finally {
  //     loading.value = false
  //   }
  // }

  /** 查询已办列表 */
  const getDoneList = async () => {
    loading.value = true
    try {
      const data = await TaskApi.getTodoTaskPage({ ...queryParams, label: tabIndex.value })
      list.value = data.list
      total.value = data.total
    } finally {
      loading.value = false
    }
  }

  /** 查询抄送列表 */
  const getCopyList = async () => {
    loading.value = true
    try {
      const data = await processApi.getProcessInstanceCopyPage(queryParams)
      list.value = data.list
      total.value = data.total
    } finally {
      loading.value = false
    }
  }

  /** 查询个人信息和天气信息 */
  const userInfo = ref()
  const weatherInfo = ref()
  const getUserInfo = async () => {
    try {
      userInfo.value = await NoticeApi.getUserWechatInfo()
      weatherInfo.value = userInfo.value?.weatherData?.now
    } catch { }
  }

  /**查询个人任务情况 */
  const projectInfo = ref({
    taskCompleteRatio: -1,
    planComplete: false
  })
  const getTaskInfo = async () => {
    try {
      projectInfo.value = await NoticeApi.getDailyTask()
    } catch { }
  }

  /** 查询个人绩效情况 */
  const performanceInfo = ref({
    totalScore: 0,
    needReportCount: 0
  })
  const getPerformanceInfo = async () => {
    try {
      performanceInfo.value = await NoticeApi.getPerformance()
    } catch { }
  }

  /** 查看更多跳转页面 */
  const goMore = () => {
    // window.location.href = import.meta.env.VITE_BASE_URL + '/system-app/bpm/task/todo'
    push('/system-app/bpm/task/todo')
  }

  onMounted(() => {
    getPerformanceInfo()
    catchOrderData()
    getTaskCount()
    getDoneList()
    // getTodoList()
    getUserInfo()
    getTaskInfo()
    getProduct()
    getKeyData()
    getUserList()
    // 每隔 3 分钟调用 getTaskCount
    intervalRef.value = setInterval(
      () => {
        getTaskCount()
      },
      3 * 60 * 1000
    ) // 3分钟 = 3 * 60 * 1000 毫秒
  })

  // 在组件卸载时清除定时器
  onUnmounted(() => {
    if (intervalRef.value) {
      clearInterval(intervalRef.value)
      intervalRef.value = null
    }
  })
</script>
<style lang="scss" scoped>
  .home-container {
    padding: 24px 24px 100px 24px;
    height: 100vh;
    margin: 0;
    overflow-y: scroll;

    .content-header {
      width: 100%;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      justify-content: space-between;
      margin-bottom: 20px;
      gap: 10px;

      .infoBox {
        flex: 2;
        min-width: 400px;
        background-color: #fff;
        padding: 5px;
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        box-shadow: 0px 0px 12px rgba(0, 0, 0, .1);

        .weather {
          width: 100%;
          height: 100px;
          background-image: linear-gradient(120deg, #a4dbe2 0%, #4589e9 100%);
          border-radius: 5px;
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;

          .welcome {
            color: #fff;
            font-size: 22px;
            display: flex;
            flex-direction: column;
            margin-left: 10px;
          }
        }

        .work {
          height: 100px;
          background-color: #f0f6ff;
          margin: 5px;
          border-radius: 5px;
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;

          .time {
            color: black;
            font-weight: bold;
            margin: 0px 25px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
          }

          .schedule {
            display: flex;
            flex-direction: column;

            .schedule-item {
              display: flex;
              flex-direction: row;
              justify-content: center;
              align-items: center;
            }
          }
        }

        .numerical {
          display: flex;
          flex-direction: row;
          flex: 1;

          .project {
            background-color: #f0f6ff;
            flex: 1;
            margin: 0px 5px;
            border-radius: 5px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 10px;

            .project-item {
              display: flex;
              flex-direction: row;
              align-items: center;
              margin-top: 15px;

              .point {
                width: 15px;
                height: 15px;
                background-color: #2d9aff;
                border-radius: 50%;
                margin-right: 20px;
              }

              .text {
                margin-right: 10px;
              }
            }
          }
        }
      }

      .application {
        flex: 2;
        min-width: 420px;
        display: flex;
        flex-direction: column;

        .card-header {
          display: flex;
          flex-direction: row;
          align-items: center;

        }

        .applicationBox {
          min-width: 420px;
          width: 100%;
          background-color: #fff;
          border-radius: 10px;
          display: flex;
          flex-wrap: wrap;


          .application-title {
            padding: 10px;

          }


          .item-box {
            height: 100px;
            min-width: 100px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;

            span {
              color: #666;
            }
          }
        }
      }


      .productBox {
        flex: 4;
        min-width: 500px;
        background-color: #fff;
        border-radius: 10px;

        .card-header {
          display: flex;
          flex-direction: row;
          align-items: center;

        }

        .product-item {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 10px;
          border-bottom: 2px solid #f7f9fc;
          position: relative;

          .index-img {
            position: absolute;
            top: 6px;
            left: 6px;
            z-index: 2;
          }

          .p-index {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: #E6F7FF;
            color: #2c6bff;
            display: flex;
            justify-content: center;
            align-items: center;
            font-weight: bold;
            font-size: large;
            margin-right: 5px;
          }

          .p-item-b {
            display: flex;
            flex-direction: column;
            width: 100%;
            margin-left: 5px;
            gap: 6px;
            color: rgb(0, 0, 0) 65%;

            .p-item-c {
              display: flex;
              flex-direction: row;
              justify-content: space-between;

              .p-item-name {
                color: #3f3f3f;
                font-size: 14px;
                line-height: 16px;
              }

              .p-item-money {
                color: #797979;
                font-size: 14px;
                display: flex;
                flex-direction: row;
                align-items: center;
              }
            }

          }
        }
      }


    }

    .shortcut-box {
      width: 100%;
      height: auto;
      border-radius: 10px;
      background-color: #ffffff;
      margin-bottom: 20px;
      box-shadow: 0px 0px 12px rgba(0, 0, 0, .1);

      .shortcut-title {
        display: flex;
        flex-direction: row;
        align-items: center;
        padding: 10px 20px;
        border-bottom: #f0f6ff 1px solid;
      }

      .shortcut-list {
        display: flex;
        flex-direction: row;
        justify-content: space-around;
        flex-wrap: wrap;

        .shortcut-item {
          width: 180px;
          height: 130px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding-bottom: 10px;
          background-color: #F6F9FF;
          border: 1px solid #E8EFFF;
          border-radius: 10px;
          margin: 10px 0px;

          .s-name {
            color: #7F7F7F;
            font-weight: 400;
            font-size: 14px;
            display: flex;
            flex-direction: row;
            align-items: center;
          }

          .s-money {
            color: #202020;
            font-weight: 500;
            font-size: 28px;
            line-height: 38px;
            margin: 10px 0px;
          }

          .s-com {
            color: #202020;
            line-height: 14px;
            display: flex;
            flex-direction: row;
            align-items: center;
          }
        }
      }
    }

    .chart-box {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      gap: 10px;

      .orderBox {
        flex: 2;
        background-color: #fff;
        border-radius: 10px;
        box-shadow: 0px 0px 12px rgba(0, 0, 0, .1);
        min-width: 800px;
      }

      .noticeBox {
        min-width: 420px;
        flex: 1;
        background-color: #fff;
        padding: 0px 15px 20px;

        .notice-title {
          display: flex;
          flex-direction: row;
          align-items: center;
        }

        .todo-box {
          padding-top: 5px;
          padding-bottom: 10px;
          border-bottom: #E4E7ED 1px solid;
          padding-right: 15px;

          .todo-status {
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 5px;
          }

          .todo-name {
            display: flex;
            flex-direction: row;
            font-size: large;
            font-weight: bold;
            margin-bottom: 5px;
          }

          .todo-date {
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            color: #797979;
          }

        }
      }
    }



    .content-wrapper {
      display: flex;
      gap: 24px;
      width: 100%;
      margin: 0 auto;

      .left-section {
        flex: 1;
        // min-width: 0; // 防止flex子项溢出

        .system-card {
          height: 100%;
          border-radius: 12px;
          border: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow:
            0 1px 2px 0 rgba(0, 0, 0, 0.03),
            0 1px 6px -1px rgba(0, 0, 0, 0.02),
            0 2px 4px 0 rgba(0, 0, 0, 0.02);

          .enter-system {
            .enter-system-icon {
              width: 50px;
              height: 50px;

              img {
                width: 100%;
                height: 100%;
                object-fit: contain;
              }
            }
          }

          &:hover {
            transform: translateY(-4px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            background: linear-gradient(135deg, #409eff, #2c6bff);
            color: white;

            .card-desc {
              color: rgba(255, 255, 255, 0.85);
            }

            .enter-system {
              .enter-system-icon {
                img {
                  content: url('@/assets/imgs/index/jinru2.png');
                }
              }

              :deep(.el-button) {
                color: white;

                &:hover {
                  color: rgba(255, 255, 255, 0.85);
                }
              }
            }
          }

          .card-title {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 16px;
            color: inherit;
          }

          .card-desc {
            font-size: 14px;
            color: #666;
            margin-bottom: 24px;
            line-height: 1.6;
            min-height: 66px;
          }

          .card-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;

            .enter-system {
              :deep(.el-button) {
                font-size: 15px;
                padding: 8px 0;

                .el-icon {
                  margin-left: 4px;
                  transition: transform 0.3s ease;
                }

                &:hover {
                  .el-icon {
                    transform: translateX(4px);
                  }
                }
              }
            }

            .system-icon {
              margin-top: 20px;

              img {
                width: 180px;
                height: 180px;
                object-fit: contain;
              }
            }
          }
        }

        :deep(.el-row) {
          margin: 0 -12px;

          .el-col {
            padding: 0 12px;
            margin-bottom: 24px;
          }
        }
      }

      .right-section {
        width: 360px;
        flex-shrink: 0;

        .notice-header,
        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 5px 10px;
          line-height: 10px;
          border-left: 4px solid #409eff;

          span:first-child {
            font-size: 16px;
            font-weight: 600;
          }
        }

        .notice-list {
          .notice-item {
            padding: 12px 0;
            display: flex;
            align-items: center;
            border-bottom: 1px solid rgba(0, 0, 0, 0.06);
            cursor: pointer;
            transition: all 0.3s;

            &:hover {
              color: #409eff;
              padding-left: 8px;
            }

            &:last-child {
              border-bottom: none;
            }
          }
        }

        .calendar-days {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          gap: 8px;

          .day-item {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 12px 8px;
            background-color: #f7f9fc;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s;

            &:hover {
              background-color: #409eff;
              color: white;
              transform: translateY(-2px);
            }

            .day-number {
              font-size: 18px;
              font-weight: 600;
              margin-bottom: 6px;
            }

            .day-label {
              font-size: 13px;
              color: #666;
            }

            &:hover .day-label {
              color: rgba(255, 255, 255, 0.85);
            }
          }
        }

        .schedule-box {
          display: flex;
          padding: 10px 15px 5px;
          background-color: #f7f8fa;
          flex-direction: column;
          align-items: center;

          .point {
            width: 5px;
            height: 5px;
            margin-top: 5px;
            background-color: transparent;
            border-radius: 50%;
          }

          .point-gray {
            width: 5px;
            height: 5px;
            margin-top: 5px;
            background-color: #d9d9d9;
            border-radius: 50%;
          }

          .point-green {
            width: 5px;
            height: 5px;
            margin-top: 5px;
            background-color: #25c251;
            border-radius: 50%;
          }
        }
      }
    }
  }
</style>
