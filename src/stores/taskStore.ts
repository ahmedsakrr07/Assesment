import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Task, NewTask, TaskStatus } from '../types/task'

const MOCK_TASKS: Task[] = [
  { id: 1, title: 'Fix Login Bug', description: 'Resolve the authentication token expiry issue', status: 'pending', dueDate: '2026-08-01' },
  { id: 2, title: 'Design Dashboard', description: 'Create wireframes for the new analytics dashboard', status: 'in-progress', dueDate: '2026-08-05' },
  { id: 3, title: 'Write Unit Tests', description: 'Add Vitest coverage for the store layer', status: 'done', dueDate: '2026-07-20' },
  { id: 4, title: 'Update API Docs', description: 'Document all new endpoints in Swagger', status: 'pending', dueDate: '2026-08-10' },
  { id: 5, title: 'Code Review', description: 'Review PRs for the payment module', status: 'in-progress', dueDate: '2026-07-25' },
]

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const searchQuery = ref('')
  const statusFilter = ref<TaskStatus | 'all'>('all')

  const filteredTasks = computed(() => {
    return tasks.value.filter(task => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase())

      const matchesStatus =
        statusFilter.value === 'all' || task.status === statusFilter.value

      return matchesSearch && matchesStatus
    })
  })

  async function fetchTasks() {
    if (tasks.value.length > 0) return

    isLoading.value = true
    error.value = null
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))

      const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
      if (!response.ok) throw new Error('API server returned error')

      const data = await response.json()
      tasks.value = data.map((todo: any, index: number) => {
        const status: TaskStatus = todo.completed ? 'done' : (index % 2 === 0 ? 'in-progress' : 'pending')
        const futureDate = new Date()
        futureDate.setDate(futureDate.getDate() + (index + 2))
        const dueDate = futureDate.toISOString().split('T')[0]

        return {
          id: todo.id,
          title: todo.title,
          description: `This task was dynamically fetched from JSONPlaceholder API (Todo ID: ${todo.id}).`,
          status,
          dueDate,
        }
      })
    } catch (err) {
      console.warn('API fetch failed. Falling back to local mock data...', err)
      tasks.value = MOCK_TASKS
      error.value = null
    } finally {
      isLoading.value = false
    }
  }

  function addTask(newTask: NewTask) {
    const id = tasks.value.length > 0
      ? Math.max(...tasks.value.map(t => t.id)) + 1
      : 1
    tasks.value.push({ id, ...newTask })
  }

  function updateTask(id: number, updates: Partial<NewTask>) {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tasks.value[index] = { ...tasks.value[index], ...updates }
    }
  }

  function deleteTask(id: number) {
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  return {
    tasks,
    isLoading,
    error,
    searchQuery,
    statusFilter,
    filteredTasks,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
  }
})
