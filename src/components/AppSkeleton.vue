<script setup lang="ts">
defineProps<{ count?: number }>()
</script>

<template>
  <div class="task-grid">
    <div v-for="n in (count ?? 6)" :key="n" class="skeleton-card">
      <div class="skeleton-line skeleton-title" />
      <div class="skeleton-line skeleton-desc" />
      <div class="skeleton-line skeleton-desc short" />
      <div class="skeleton-footer">
        <div class="skeleton-badge" />
        <div class="skeleton-date" />
      </div>
    </div>
  </div>
</template>


