<script setup lang="ts">
import { ref, onMounted } from 'vue'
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

const props = defineProps<{ isDark: boolean }>()
const emit = defineEmits<{ toggleTheme: [] }>()

const store = useTaskStore()
const router = useRouter()

const isFormOpen = ref(false)
const isDeleteOpen = ref(false)
const isSuccessOpen = ref(false)

const editingTask = ref<Task | undefined>(undefined)
const deletingTask = ref<{ id: number; title: string } | null>(null)

const successTitle = ref('')
const successMessage = ref('')

onMounted(() => store.fetchTasks())

function showSuccess(title: string, message: string) {
  successTitle.value = title
  successMessage.value = message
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
  const task = store.tasks.find(t => t.id === id)
  if (task) {
    deletingTask.value = { id: task.id, title: task.title }
    isDeleteOpen.value = true
  }
}

function handleSave(data: NewTask) {
  if (editingTask.value) {
    store.updateTask(editingTask.value.id, data)
    showSuccess('Task Updated Successfully!', 'The task details have been updated successfully.')
  } else {
    store.addTask(data)
    showSuccess('Task Created Successfully!', 'A new task has been created successfully.')
  }
  isFormOpen.value = false
}

function handleDelete() {
  if (deletingTask.value) {
    store.deleteTask(deletingTask.value.id)
    showSuccess('Task Deleted Successfully!', 'The task has been deleted successfully.')
    isDeleteOpen.value = false
    deletingTask.value = null
  }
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

        <div v-if="store.error" class="state-box error-box">
          <p>{{ store.error }}</p>
          <button class="btn-retry" @click="store.fetchTasks()">Try Again</button>
        </div>

        <AppSkeleton v-else-if="store.isLoading" :count="6" />

        <div
          v-else-if="store.filteredTasks.length === 0"
          class="state-box empty-box"
        >
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="empty-icon">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
            <rect x="9" y="3" width="6" height="4" rx="1"/>
          </svg>
          <p class="empty-title">No tasks found</p>
          <p class="empty-sub">Try adjusting your search or filter, or add a new task.</p>
        </div>

        <div v-else class="task-grid">
          <TaskCard
            v-for="task in store.filteredTasks"
            :key="task.id"
            :task="task"
            @edit="openEditTask"
            @delete="openDeleteTask"
            @click="router.push(`/task/${task.id}`)"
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
      :title="successTitle"
      :message="successMessage"
      @close="isSuccessOpen = false"
    />

  </div>
</template>


