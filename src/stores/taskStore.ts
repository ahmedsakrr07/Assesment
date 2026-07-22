import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { NewTask, Task, TaskStatus } from '../types/task'
import { taskService } from '../api/taskService'

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const searchQuery = ref('')
  const statusFilter = ref<TaskStatus | 'all'>('all')

  const nextId = ref(1)

  const filteredTasks = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()

    return tasks.value.filter(task => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(query)

      const matchesStatus =
        statusFilter.value === 'all' ||
        task.status === statusFilter.value

      return matchesSearch && matchesStatus
    })
  })

  async function fetchTasks() {
    if (isLoading.value || tasks.value.length > 0) return

    isLoading.value = true
    error.value = null

    try {
      tasks.value = await taskService.fetchTasks()

      nextId.value =
        Math.max(...tasks.value.map(task => task.id), 0) + 1
    } catch (err) {
      console.error(err)

      error.value =
        err instanceof Error
          ? err.message
          : 'Failed to fetch tasks'
    } finally {
      isLoading.value = false
    }
  }

  async function addTask(newTask: NewTask) {
    try {
      const id = await taskService.createTask(newTask)

      tasks.value.push({
        id,
        ...newTask,
      })
    } catch (err) {
      console.error(err)

      tasks.value.push({
        id: nextId.value++,
        ...newTask,
      })
    }
  }

  async function updateTask(id: number, updates: Partial<NewTask>) {
    const task = tasks.value.find(t => t.id === id)

    if (!task) return

    const previousTask = { ...task }

    Object.assign(task, updates)

    try {
      await taskService.updateTask(id, updates)
    } catch (err) {
      console.error(err)

      Object.assign(task, previousTask)
    }
  }

  async function deleteTask(id: number) {
    const index = tasks.value.findIndex(t => t.id === id)

    if (index === -1) return

    const deletedTask = tasks.value[index]

    tasks.value.splice(index, 1)

    try {
      await taskService.deleteTask(id)
    } catch (err) {
      console.error(err)

      tasks.value.splice(index, 0, deletedTask)
    }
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