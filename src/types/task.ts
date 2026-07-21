
export type TaskStatus = 'pending' | 'in-progress' | 'done'

export interface Task {
  id: number
  title: string
  description: string
  status: TaskStatus
  dueDate: string
}

export type NewTask = Omit<Task, 'id'>
