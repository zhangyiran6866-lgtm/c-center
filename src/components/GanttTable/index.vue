<template>
	<div class="gantt">
		<div class="legend">
			<!-- 渲染图例 -->
			<i class="plan"></i>
			<label>计划</label>
			<i class="actuality"></i>
			<label>实际</label>
		</div>
		<el-table :data="data">
			<!-- 渲染表格 -->
			<el-table-column v-for="(column, index) in columnsConfig" :key="index" v-bind="column" width="110" />
			<el-table-column v-for="monthItem in monthData" :key="monthItem.month" align="center"  min-width="80"
				:prop="monthItem.month" :label="monthItem.month">
				<template #header>
					<span>{{ monthItem.month.substring(5) + '月' }}</span>
				</template>
				<el-table-column v-for="day in monthItem.dayArray" :key="day" align="center" min-width="50" :prop="day">
					<template #header>
						<span>{{ day.substring(8) }}</span>
					</template>
					<template #default="scope">
						<i class="plan" v-if="showPlan(scope)"></i>
						<i class="empty" v-else></i>
						<i class="actuality" v-if="showActuality(scope)"></i>
						<i class="empty" v-else></i>
					</template>
				</el-table-column>
			</el-table-column>
		</el-table>
	</div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
	data: {
		type: Array,
		default: () => { }
	},
	columnsConfig: {
		type: Array,
		default: () => { }
	},
	ganttConfig: {
		type: Object,
		default: () => { }
	}
})

const monthData = ref({})

const init = () => {
	let minDate = undefined
	let maxDate = undefined

	props.data.forEach((row, index) => {
		let current = null
		if(row[props.ganttConfig.planBeginColumn]){
			current = new Date(row[props.ganttConfig.planBeginColumn])
			if (minDate) {
				minDate = minDate.getTime() < current.getTime() ? minDate : current
			} else {
				minDate = current
			}
		}
		if(row[props.ganttConfig.planEndColumn]){
			current = new Date(row[props.ganttConfig.planEndColumn])
			if (maxDate) {
				maxDate = maxDate.getTime() > current.getTime() ? maxDate : current
			} else {
				maxDate = current
			}
		}
		if(row[props.ganttConfig.actualityBeginColumn]){
			current = props.ganttConfig.actualityBeginColumn || row[props.ganttConfig.actualityBeginColumn] ? new Date(row[props.ganttConfig.actualityBeginColumn]) : undefined
			if (current) {
				minDate = minDate.getTime() < current.getTime() ? minDate : current
			}
		}
		if(row[props.ganttConfig.actualityEndColumn]){
			current = props.ganttConfig.actualityEndColumn || row[props.ganttConfig.actualityEndColumn] ? new Date(row[props.ganttConfig.actualityEndColumn]) : undefined
			if (current) {
				maxDate = maxDate.getTime() > current.getTime() ? maxDate : current
			}
		}
	})

	// 甘特图前后各放宽2天
	minDate = new Date(minDate.getTime() - 2 * 24 * 60 * 60 * 1000)
	maxDate = new Date(maxDate.getTime() + 2 * 24 * 60 * 60 * 1000)
	let current = new Date(format(minDate))
	while (!isAfter(current, maxDate)) {
		const month = formatYearMonth(current)
		const day = format(current)
		if (monthData.value[month]) {
			monthData.value[month].dayArray.push(day)
		} else {
			monthData.value[month] = {
				month: month,
				dayArray: [day]
			}
		}
		// 加一天
		current = after(current)
	}
}
/**
 * 格式化 YYYY-MM-DD
 */
const format = (date) => {
	const day = String(date.getDate()).padStart(2, '0')
	return formatYearMonth(date) + '-' + day
}
/**
 * 格式化 YYYY-MM
 */
const formatYearMonth = (date) => {
	const year = date.getFullYear()
	const month = String(date.getMonth() + 1).padStart(2, '0')
	return year + '-' + month
}
/**
 * 加一天
 */
const after = (date) => {
	return new Date(date.getTime() + 24 * 60 * 60 * 1000)
}
/**
 * date1是否大于等于date2
 */
const isAfter = (date1, date2) => {
	return date1.getTime() >= date2.getTime()
}
/**
 * 显示计划进度
 */
const showPlan = ({ row, column }) => {
	const currentDay = new Date(column.property)
	const begin = new Date(row[props.ganttConfig.planBeginColumn])
	const end = new Date(row[props.ganttConfig.planEndColumn])
	return currentDay.getTime() >= begin.getTime() && currentDay.getTime() <= end.getTime()
}
/**
 * 显示实际进度
 */
const showActuality = ({ row, column }) => {
	const currentDay = new Date(column.property)
	const begin = props.ganttConfig.actualityBeginColumn || row[props.ganttConfig.actualityBeginColumn] ? new Date(row[props.ganttConfig.actualityBeginColumn]) : undefined
	const end = props.ganttConfig.actualityEndColumn || row[props.ganttConfig.actualityEndColumn] ? new Date(row[props.ganttConfig.actualityEndColumn]) : undefined
	return begin && end && currentDay.getTime() >= begin.getTime() && currentDay.getTime() <= end.getTime()
}
init()
</script>

<style lang="scss" scoped>
.plan {
	display: flex;
	width: calc(100% + 24px);
	height: 16px;
	background-color: limegreen;
	margin: 0 -12px;
}

.actuality {
	display: flex;
	width: calc(100% + 24px);
	height: 16px;
	background-color: yellow;
	margin: 0 -12px;
}

.empty {
	display: flex;
	width: calc(100% + 24px);
	height: 16px;
	margin: 0 -12px;
}

.legend {
	display: flex;
	line-height: 40px;
	flex-direction: row;
	justify-content: right;
	align-items: center;
	padding: 0 20px;

	* {
		margin: 0 5px;
	}

	i {
		width: 32px;
		height: 16px;
	}
}
</style>
