<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { Task, NewTask } from '../types/task'

const props = defineProps<{
  task?: Task
  isOpen: boolean
}>()

const emit = defineEmits<{
  save: [data: NewTask]
  close: []
}>()

const defaultForm: NewTask = {
  title: '',
  description: '',
  status: 'pending',
  dueDate: '',
}

const form = ref<NewTask>({ ...defaultForm })

const errors = ref({
  title: '',
  dueDate: '',
})

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

watch(
  () => props.isOpen,
  open => {
    if (!open) return

    if (props.task) {
      form.value = {
        title: props.task.title,
        description: props.task.description,
        status: props.task.status,
        dueDate: props.task.dueDate,
      }
    } else {
      form.value = { ...defaultForm }
    }

    errors.value = {
      title: '',
      dueDate: '',
    }
  }
)

function validate() {
  errors.value = {
    title: '',
    dueDate: '',
  }

  if (!form.value.title.trim()) {
    errors.value.title = 'Title is required'
  }

  if (!form.value.dueDate) {
    errors.value.dueDate = 'Due date is required'
  } else {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const selectedDate = new Date(form.value.dueDate)

    if (selectedDate <= today) {
      errors.value.dueDate = 'Due date must be in the future'
    }
  }

  return !errors.value.title && !errors.value.dueDate
}

function handleSubmit() {
  if (!validate()) return

  emit('save', {
    ...form.value,
  })
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="modal-overlay"
        @click.self="emit('close')"
      >
        <div
          class="modal-box"
          role="dialog"
          aria-modal="true"
        >
          <div class="modal-header">
            <h2 class="modal-title">
              {{ task ? 'Edit Task' : 'Add New Task' }}
            </h2>

            <button
              type="button"
              class="btn-close"
              @click="emit('close')"
            >
              ✕
            </button>
          </div>

          <form
            class="modal-form"
            @submit.prevent="handleSubmit"
          >
            <div class="field">
              <label
                for="title"
                class="field-label"
              >
                Title
                <span class="required">*</span>
              </label>

              <input
                id="title"
                v-model="form.title"
                type="text"
                class="field-input"
                :class="{ 'input-error': errors.title }"
                placeholder="Enter task title"
              />

              <span
                v-if="errors.title"
                class="error-msg"
              >
                {{ errors.title }}
              </span>
            </div>

            <div class="field">
              <label
                for="description"
                class="field-label"
              >
                Description
              </label>

              <textarea
                id="description"
                v-model="form.description"
                class="field-input"
                rows="3"
                placeholder="Enter task description"
              />
            </div>

            <div class="field">
              <label
                for="status"
                class="field-label"
              >
                Status
              </label>

              <select
                id="status"
                v-model="form.status"
                class="field-input"
              >
                <option value="pending">
                  Pending
                </option>

                <option value="in-progress">
                  In Progress
                </option>

                <option value="done">
                  Done
                </option>
              </select>
            </div>

            <div class="field">
              <label
                for="dueDate"
                class="field-label"
              >
                Due Date
                <span class="required">*</span>
              </label>

              <input
                id="dueDate"
                v-model="form.dueDate"
                type="date"
                :min="minDate"
                class="field-input"
                :class="{ 'input-error': errors.dueDate }"
              />

              <span
                v-if="errors.dueDate"
                class="error-msg"
              >
                {{ errors.dueDate }}
              </span>
            </div>

            <div class="modal-footer">
              <button
                type="button"
                class="btn-cancel"
                @click="emit('close')"
              >
                Cancel
              </button>

              <button
                type="submit"
                class="btn-save"
              >
                {{ task ? 'Save Changes' : 'Add Task' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>