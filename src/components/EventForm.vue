
<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  event: {
    type: Object,
    default: null
  },
  saving: {
    type: Boolean,
    default: false
  },
  errors: {
    type: Object,
    default: () => ({})
  }
});

const emit = defineEmits(['save', 'cancel']);

const form = ref({
  title: '',
  description: '',
  starts_at: '',
  venue: '',
  capacity: 1,
  status: 'programado'
});

watch(
  () => props.event,
  (event) => {
    form.value = event
      ? {
          title: event.title || '',
          description: event.description || '',
          starts_at: event.starts_at
            ? event.starts_at.slice(0, 16)
            : '',
          venue: event.venue || '',
          capacity: event.capacity ?? 1,
          status: event.status || 'programado'
        }
      : {
          title: '',
          description: '',
          starts_at: '',
          venue: '',
          capacity: 1,
          status: 'programado'
        };
  },
  { immediate: true }
);

function submitForm() {
  emit('save', {
    ...form.value,
    capacity: Number(form.value.capacity)
  });
}
</script>

<template>
  <form class="event-form" @submit.prevent="submitForm">
    <h2>{{ event ? 'Editar evento' : 'Registrar evento' }}</h2>

    <label for="title">Título</label>
    <input
      id="title"
      v-model="form.title"
      type="text"
      required
      maxlength="255"
    />
    <small v-if="errors.title" class="field-error">
      {{ errors.title[0] }}
    </small>

    <label for="description">Descripción</label>
    <textarea
      id="description"
      v-model="form.description"
      rows="3"
    ></textarea>
    <small v-if="errors.description" class="field-error">
      {{ errors.description[0] }}
    </small>

    <label for="starts_at">Fecha y hora</label>
    <input
      id="starts_at"
      v-model="form.starts_at"
      type="datetime-local"
      required
    />
    <small v-if="errors.starts_at" class="field-error">
      {{ errors.starts_at[0] }}
    </small>

    <label for="venue">Lugar</label>
    <input
      id="venue"
      v-model="form.venue"
      type="text"
      required
      maxlength="255"
    />
    <small v-if="errors.venue" class="field-error">
      {{ errors.venue[0] }}
    </small>

    <label for="capacity">Capacidad</label>
    <input
      id="capacity"
      v-model="form.capacity"
      type="number"
      min="1"
      required
    />
    <small v-if="errors.capacity" class="field-error">
      {{ errors.capacity[0] }}
    </small>

    <label for="status">Estado</label>
    <select id="status" v-model="form.status">
      <option value="programado">Programado</option>
      <option value="cancelado">Cancelado</option>
      <option value="finalizado">Finalizado</option>
    </select>
    <small v-if="errors.status" class="field-error">
      {{ errors.status[0] }}
    </small>

    <div class="form-actions">
      <button type="submit" :disabled="saving">
        {{ saving ? 'Guardando...' : 'Guardar evento' }}
      </button>

      <button type="button" class="cancel-button" @click="emit('cancel')">
        Cancelar
      </button>
    </div>
  </form>
</template>

<style scoped>
.event-form {
  max-width: 600px;
  margin: 25px auto;
  padding: 25px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.1);
}

.event-form h2 {
  color: #5b21b6;
  text-align: center;
}

.event-form label {
  display: block;
  margin-top: 15px;
  margin-bottom: 6px;
  font-weight: bold;
}

.event-form input,
.event-form textarea,
.event-form select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 7px;
  box-sizing: border-box;
  font: inherit;
}

.field-error {
  display: block;
  margin-top: 5px;
  color: #b91c1c;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 22px;
}

.form-actions button {
  flex: 1;
  padding: 11px;
  border: none;
  border-radius: 7px;
  background: #6d28d9;
  color: white;
  cursor: pointer;
}

.form-actions button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.form-actions .cancel-button {
  background: #666;
}
</style>
