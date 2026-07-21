<script setup lang="ts">
import { computed } from 'vue'
import type { Task } from '../types/task'

const props = defineProps<{ task: Task }>()
const emit = defineEmits<{
  edit: [task: Task]
  delete: [id: number]
}>()

const statusConfig = computed(() => {
  const map = {
    'pending':     { label: 'Pending',     class: 'badge-pending' },
    'in-progress': { label: 'In Progress', class: 'badge-inprogress' },
    'done':        { label: 'Done',        class: 'badge-done' },
  }
  return map[props.task.status]
})

const formattedDate = computed(() => {
  return new Date(props.task.dueDate).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
})
</script>

<template>
  <div class="task-card">
    <div class="card-body">
      <h3 class="task-title">{{ task.title }}</h3>
      <p class="task-desc">{{ task.description }}</p>
    </div>

    <div class="card-footer">
      <span :class="['badge', statusConfig.class]">{{ statusConfig.label }}</span>

      <div class="card-meta">
        <span class="due-date">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          {{ formattedDate }}
        </span>

        <div class="card-actions">
          <button class="btn-icon btn-card-edit" title="Edit" @click.stop="emit('edit', task)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button class="btn-icon btn-card-delete" title="Delete" @click.stop="emit('delete', task.id)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>


