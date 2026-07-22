import type { Task, NewTask, TaskStatus } from '../types/task'

const BASE_URL = 'https://dummyjson.com/todos'

interface ApiTodo {
  id: number
  todo: string
  completed: boolean
}

interface ApiTodosResponse {
  todos: ApiTodo[]
}

class TaskService {
  private mapTodo(todo: ApiTodo, index: number): Task {
    const status: TaskStatus = todo.completed
      ? 'done'
      : index % 2 === 0
        ? 'in-progress'
        : 'pending'

    const dueDate = new Date()
    dueDate.setDate(dueDate.getDate() + index + 2)

    return {
      id: todo.id,
      title: todo.todo,
      description: `Task fetched from API (ID: ${todo.id}).`,
      status,
      dueDate: dueDate.toISOString().split('T')[0],
    }
  }

  async fetchTasks(): Promise<Task[]> {
    const response = await fetch(`${BASE_URL}?limit=5`)

    if (!response.ok) {
      throw new Error('Failed to fetch tasks')
    }

    const data: ApiTodosResponse = await response.json()

    return data.todos.map((todo, index) => this.mapTodo(todo, index))
  }

  async createTask(task: NewTask): Promise<number> {
    const response = await fetch(`${BASE_URL}/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        todo: task.title,
        completed: task.status === 'done',
        userId: 1,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to create task')
    }

    const data: ApiTodo = await response.json()

    return data.id
  }

  async updateTask(id: number, updates: Partial<NewTask>) {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        todo: updates.title,
        completed: updates.status === 'done',
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to update task')
    }
  }

  async deleteTask(id: number) {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error('Failed to delete task')
    }
  }
}

export const taskService = new TaskService()