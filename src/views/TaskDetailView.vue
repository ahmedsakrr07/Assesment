<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'
import AppHeader from '../components/AppHeader.vue'

const props = defineProps<{ isDark: boolean }>()
const emit = defineEmits<{ toggleTheme: [] }>()

const route = useRoute()
const router = useRouter()
const store = useTaskStore()

const taskId = computed(() => Number(route.params.id))

const task = computed(() => store.tasks.find(t => t.id === taskId.value))

const statusConfig = computed(() => {
  if (!task.value) return null
  const map = {
    'pending':     { label: 'Pending',     class: 'badge-pending' },
    'in-progress': { label: 'In Progress', class: 'badge-inprogress' },
    'done':        { label: 'Done',        class: 'badge-done' },
  }
  return map[task.value.status]
})

const formattedDate = computed(() => {
  if (!task.value) return ''
  return new Date(task.value.dueDate).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'long', year: 'numeric',
  })
})
</script>

<template>
  <div class="page">
    <AppHeader
      :is-dark="isDark"
      @toggle-theme="emit('toggleTheme')"
      @open-add-task="router.push('/')"
    />

    <main class="main-content">
      <div class="container">

        <button class="btn-back" @click="router.back()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Back to Tasks
        </button>

        <!-- Not Found -->
        <div v-if="!task && !store.isLoading" class="state-box">
          <p class="not-found">Task not found.</p>
          <button class="btn-back" @click="router.push('/')">Go Home</button>
        </div>

        <!-- Task Detail Card -->
        <div v-else-if="task" class="detail-card">

          <div class="detail-header">
            <h1 class="detail-title">{{ task.title }}</h1>
            <span v-if="statusConfig" :class="['badge', statusConfig.class]">
              {{ statusConfig.label }}
            </span>
          </div>

          <p class="detail-desc">{{ task.description || 'No description provided.' }}</p>

          <div class="detail-meta">
            <div class="meta-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>Due: {{ formattedDate }}</span>
            </div>
          </div>

        </div>

      </div>
    </main>
  </div>
</template>


