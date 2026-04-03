<!-- OrderDataChart.vue -->
<template>
    <div ref="chartContainer" class="line-chart"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import * as echarts from 'echarts/core'
import { LineChart } from 'echarts/charts'
import {
    TitleComponent,
    TooltipComponent,
    GridComponent,
    LegendComponent
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

// 注册必须的组件
echarts.use([
    TitleComponent,
    TooltipComponent,
    GridComponent,
    LegendComponent,
    LineChart,
    CanvasRenderer
])


// 定义组件props
const props = defineProps({
    orderData: {
        type: Array,
        default: () => []
    },
    orderCountData: {
        type: Array,
        default: () => []
    },
    dateRange: {
        type: Array,
        default: () => []
    }
})

const chartContainer = ref(null)
let chartInstance = null

// 生成当月日期（整个月，跨度为一天）
const generateMonthDates = () => {
    const dates = []
    const now = new Date()
    const year = now.getFullYear()
    const month = now.getMonth()
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    for (let i = 1; i <= daysInMonth; i++) {
        dates.push(`${month + 1}月${i}日`)
    }
    return dates
}

// 生成模拟数据
const generateMockData = () => {
    const dates = generateMonthDates()
    const orderData = []
    const orderCountData = []

    // 生成更真实的波动数据
    let orderBase = 25
    let orderCountBase = 50

    dates.forEach((date, index) => {
        // 订单数据 - 模拟工作日和周末的波动
        const dayOfWeek = (index + 1) % 7
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

        if (isWeekend) {
            // 周末订单量稍低
            orderBase = 20 + Math.random() * 15
            orderCountBase = 120 + Math.random() * 80
        } else {
            // 工作日订单量较高
            orderBase = 25 + Math.random() * 20
            orderCountBase = 150 + Math.random() * 100
        }

        // 添加一些趋势变化
        const trend = Math.sin(index * 0.2) * 5
        const countTrend = Math.sin(index * 0.2) * 30

        orderData.push(+(orderBase + trend + (Math.random() * 8 - 4)).toFixed(1))
        orderCountData.push(Math.round(orderCountBase + countTrend + (Math.random() * 40 - 20)))
    })

    return {
        dates,
        orderData,
        orderCountData
    }
}

// 基础配置项
const getBaseOptions = () => {
    const mockData = generateMockData()
    const dates = props.dateRange.length > 0 ? props.dateRange : mockData.dates
    const orderData = props.orderData.length > 0 ? props.orderData : mockData.orderData
    const orderCountData = props.orderCountData.length > 0 ? props.orderCountData : mockData.orderCountData

    return {
        title: {
            text: '订单金额与订单数量折线图',
            left: 'center',
            textStyle: {
                fontSize: 18,
                fontWeight: 'bold',
                color: '#2c3e50'
            },

        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross',
                label: {
                    backgroundColor: '#6a7985'
                }
            },
            formatter: function (params) {
                let result = `<div style="font-weight: bold; margin-bottom: 5px;">${params[0].axisValue}</div>`
                params.forEach(param => {
                    const value = param.value
                    const seriesName = param.seriesName
                    const unit = seriesName === '订单金额' ? '万元' : '笔订单'
                    result += `
                        <div style="display: flex; align-items: center; margin: 3px 0;">
                            <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: ${param.color}; margin-right: 8px;"></span>
                            <span style="flex: 1;">${seriesName}:</span>
                            <span style="font-weight: bold; margin-left: 10px;">${value} ${unit}</span>
                        </div>
                    `
                })
                return result
            }
        },
        legend: {
            data: ['订单金额', '订单数量'],
            top: 50,
            textStyle: {
                fontSize: 12
            }
        },
        grid: {
            left: '4%',
            right: '2%',
            bottom: '12%',
            top: 100,
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: dates,
            axisLine: {
                lineStyle: {
                    color: '#bdc3c7'
                }
            },
            axisLabel: {
                color: '#7f8c8d',
                fontSize: 10,
                interval: 0,
                rotate: 45,
                margin: 15,
                formatter: function (value, index) {
                    return value.replace('月', '/').replace('日', '')
                }
            },
            splitLine: {
                show: false,
                lineStyle: {
                    color: '#ecf0f1',
                    type: 'dashed'
                }
            }
        },
        yAxis: [
            {
                type: 'value',
                name: '金额(万元)',
                position: 'left',
                nameTextStyle: {
                    color: '#7f8c8d',
                    fontSize: 12,
                    padding: [0, 0, 0, 40]
                },
                axisLine: {
                    lineStyle: {
                        color: '#bdc3c7'
                    }
                },
                axisLabel: {
                    color: '#7f8c8d',
                    formatter: '{value} 万'
                },
                splitLine: {
                    show: false,
                    lineStyle: {
                        color: '#ecf0f1'
                    }
                }
            },
            {
                type: 'value',
                name: '数量(笔)',
                position: 'right',
                nameTextStyle: {
                    color: '#7f8c8d',
                    fontSize: 12,
                    padding: [0, 40, 0, 0]
                },
                axisLine: {
                    lineStyle: {
                        color: '#bdc3c7'
                    }
                },
                axisLabel: {
                    color: '#7f8c8d',
                    formatter: '{value} 笔'
                },
                splitLine: {
                    show: false
                }
            }
        ],
        series: [
            {
                name: '订单金额',
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 6,
                yAxisIndex: 0,
                lineStyle: {
                    width: 3,
                    color: '#3498db'
                },
                itemStyle: {
                    color: '#3498db'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(52, 152, 219, 0.6)' },
                            { offset: 1, color: 'rgba(255, 255, 255, 0.1)' }
                        ]
                    }
                },
                emphasis: {
                    focus: 'series',
                    itemStyle: {
                        borderWidth: 2,
                        borderColor: '#fff',
                        shadowBlur: 10,
                        shadowColor: 'rgba(52, 152, 219, 0.8)'
                    }
                },
                data: orderData
            },
            {
                name: '订单数量',
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 6,
                yAxisIndex: 1,
                lineStyle: {
                    width: 3,
                    color: '#e67e22'
                },
                itemStyle: {
                    color: '#e67e22'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(230, 126, 34, 0.6)' },
                            { offset: 1, color: 'rgba(255, 255, 255, 0.1)' }
                        ]
                    }
                },
                emphasis: {
                    focus: 'series',
                    itemStyle: {
                        borderWidth: 2,
                        borderColor: '#fff',
                        shadowBlur: 10,
                        shadowColor: 'rgba(230, 126, 34, 0.8)'
                    }
                },
                data: orderCountData
            }
        ]
    }
}

// 初始化图表
const initChart = () => {
    if (!chartInstance) {
        chartContainer.value.style.height = '550px'
        chartInstance = echarts.init(chartContainer.value)
    }

    const options = getBaseOptions()
    chartInstance.setOption(options)
    window.addEventListener('resize', handleResize)
}

// 响应式调整
const handleResize = () => {
    chartInstance?.resize()
}

// 销毁图表
const disposeChart = () => {
    if (chartInstance) {
        window.removeEventListener('resize', handleResize)
        chartInstance.dispose()
        chartInstance = null
    }
}

// 生命周期
onMounted(() => {
    initChart()
})

onBeforeUnmount(() => {
    disposeChart()
})

// 监听数据变化
watch(
    () => [props.orderData, props.orderCountData, props.dateRange],
    () => {
        if (chartInstance) {
            const options = getBaseOptions()
            chartInstance.setOption(options)
        }
    },
    { deep: true }
)
</script>

<style scoped>
.line-chart {
    width: 100%;
    border-radius: 10px;
    padding: 15px;
}
</style>
