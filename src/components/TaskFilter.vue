<script setup lang="ts">
import { useTaskStore } from '../stores/taskStore'
import type { TaskStatus } from '../types/task'

const store = useTaskStore()

const filters: { label: string; value: TaskStatus | 'all' }[] = [
  { label: 'All',         value: 'all' },
  { label: 'Pending',     value: 'pending' },
  { label: 'In Progress', value: 'in-progress' },
  { label: 'Done',        value: 'done' },
]
</script>

<template>
  <div class="filter-bar">

    <div class="search-wrap">
      <svg class="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
      <input
        v-model="store.searchQuery"
        type="text"
        class="search-input"
        placeholder="Search tasks..."
      />
    </div>

    <div class="filter-tabs">
      <button
        v-for="f in filters"
        :key="f.value"
        :class="['tab-btn', { active: store.statusFilter === f.value }]"
        @click="store.statusFilter = f.value"
      >
        {{ f.label }}
      </button>
    </div>

  </div>
</template>


