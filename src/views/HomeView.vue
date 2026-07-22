<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'

import { useTaskStore } from '../stores/taskStore'
import type { Task, NewTask } from '../types/task'

import AppHeader from '../components/AppHeader.vue'
import TaskFilter from '../components/TaskFilter.vue'
import TaskCard from '../components/TaskCard.vue'
import AppSkeleton from '../components/AppSkeleton.vue'
import TaskForm from '../components/TaskForm.vue'
import DeleteConfirm from '../components/DeleteConfirm.vue'
import SuccessModal from '../components/SuccessModal.vue'

defineProps<{
  isDark: boolean
}>()

const emit = defineEmits<{
  toggleTheme: []
}>()

const store = useTaskStore()
const router = useRouter()

const {
  tasks,
  filteredTasks,
  isLoading,
  error,
} = storeToRefs(store)

const isFormOpen = ref(false)
const isDeleteOpen = ref(false)
const isSuccessOpen = ref(false)

const editingTask = ref<Task>()
const deletingTask = ref<{ id: number; title: string } | null>(null)

const success = ref({
  title: '',
  message: '',
})

const SUCCESS_MESSAGES = {
  create: {
    title: 'Task Created Successfully!',
    message: 'A new task has been created successfully.',
  },

  update: {
    title: 'Task Updated Successfully!',
    message: 'The task details have been updated successfully.',
  },

  delete: {
    title: 'Task Deleted Successfully!',
    message: 'The task has been deleted successfully.',
  },
}

onMounted(store.fetchTasks)

function showSuccess(title: string, message: string) {
  success.value = {
    title,
    message,
  }

  isSuccessOpen.value = true
}

function openAddTask() {
  editingTask.value = undefined
  isFormOpen.value = true
}

function openEditTask(task: Task) {
  editingTask.value = task
  isFormOpen.value = true
}

function openDeleteTask(id: number) {
  const task = tasks.value.find(t => t.id === id)

  if (!task) return

  deletingTask.value = {
    id: task.id,
    title: task.title,
  }

  isDeleteOpen.value = true
}

function openTask(id: number) {
  router.push(`/task/${id}`)
}

async function handleSave(data: NewTask) {
  const isEditing = !!editingTask.value

  if (isEditing) {
    await store.updateTask(editingTask.value!.id, data)

    showSuccess(
      SUCCESS_MESSAGES.update.title,
      SUCCESS_MESSAGES.update.message
    )
  } else {
    await store.addTask(data)

    showSuccess(
      SUCCESS_MESSAGES.create.title,
      SUCCESS_MESSAGES.create.message
    )
  }

  isFormOpen.value = false
}

async function handleDelete() {
  if (!deletingTask.value) return

  await store.deleteTask(deletingTask.value.id)

  showSuccess(
    SUCCESS_MESSAGES.delete.title,
    SUCCESS_MESSAGES.delete.message
  )

  isDeleteOpen.value = false
  deletingTask.value = null
}
</script>

<template>
  <div class="page">
    <AppHeader
      :is-dark="isDark"
      @toggle-theme="emit('toggleTheme')"
      @open-add-task="openAddTask"
    />

    <TaskFilter />

    <main class="main-content">
      <div class="container">
        <div v-if="error" class="state-box error-box">
          <p>{{ error }}</p>

          <button
            class="btn-retry"
            @click="store.fetchTasks()"
          >
            Try Again
          </button>
        </div>

        <AppSkeleton
          v-else-if="isLoading"
          :count="6"
        />

        <div
          v-else-if="!filteredTasks.length"
          class="state-box empty-box"
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            class="empty-icon"
          >
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
            <rect x="9" y="3" width="6" height="4" rx="1"/>
          </svg>

          <p class="empty-title">
            No tasks found
          </p>

          <p class="empty-sub">
            Try adjusting your search or filter, or add a new task.
          </p>
        </div>

        <div
          v-else
          class="task-grid"
        >
          <TaskCard
            v-for="task in filteredTasks"
            :key="task.id"
            :task="task"
            @edit="openEditTask"
            @delete="openDeleteTask"
            @click="openTask(task.id)"
          />
        </div>
      </div>
    </main>

    <TaskForm
      :is-open="isFormOpen"
      :task="editingTask"
      @save="handleSave"
      @close="isFormOpen = false"
    />

    <DeleteConfirm
      :is-open="isDeleteOpen"
      :task-title="deletingTask?.title ?? ''"
      @confirm="handleDelete"
      @cancel="isDeleteOpen = false"
    />

    <SuccessModal
      :is-open="isSuccessOpen"
      :title="success.title"
      :message="success.message"
      @close="isSuccessOpen = false"
    />
  </div>
</template>