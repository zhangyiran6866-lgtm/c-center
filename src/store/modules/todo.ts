import { defineStore } from 'pinia'
import { NoticeApi } from '@/api/home/index'

export interface TodoState {
  todoList: any
  count: number
}

export const useTodoStore = defineStore('todo', {
  state: (): TodoState => ({
    todoList: [],
    count: 0
  }),

  actions: {
    async getTodoList(getAll:boolean) {
      try {
        const result = await NoticeApi.getTodoList(getAll)
        this.todoList = result.dataList || []
        this.count = result.count || 0
        return result
      } catch (error) {
        console.error('Failed to fetch todo list:', error)
        return { dataList: [], count: 0 }
      }
    },

    async readTodo(id: number) {
      try {
        await NoticeApi.read(id)
        // 更新已读状态
        await this.getTodoList(false)
      } catch (error) {
        console.error('Failed to mark todo as read:', error)
      }
    }
  },

  getters: {
    getTodoCount(): number {
      return this.count
    },
    
    getTodoItems(): any[] {
      return this.todoList
    }
  }
}) 