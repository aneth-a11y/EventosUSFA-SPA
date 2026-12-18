
<script setup>
import { ref, onMounted } from 'vue';
import {
  getEvents,
  createEvent,
  updateEvent
} from './services/eventsApi';

import EventCard from './components/EventCard.vue';
import EventForm from './components/EventForm.vue';

const events = ref([]);
const loading = ref(true);
const error = ref('');
const success = ref('');

const showForm = ref(false);
const editingEvent = ref(null);
const saving = ref(false);
const validationErrors = ref({});

async function loadEvents() {
  loading.value = true;
  error.value = '';

  try {
    const data = await getEvents();
    events.value = Array.isArray(data)
  ? data
  : (data.value || data.data || []);
  } catch (err) {
    error.value = 'No se pudieron cargar los eventos. Comprueba que Laravel esté funcionando.';
  } finally {
    loading.value = false;
  }
}

function openCreateForm() {
  editingEvent.value = null;
  validationErrors.value = {};
  success.value = '';
  showForm.value = true;
}

function openEditForm(event) {
  editingEvent.value = { ...event };
  validationErrors.value = {};
  success.value = '';
  showForm.value = true;
}

function closeForm() {
  showForm.value = false;
  editingEvent.value = null;
  validationErrors.value = {};
}

async function saveEvent(eventData) {
  saving.value = true;
  validationErrors.value = {};
  error.value = '';
  success.value = '';

  try {
    if (editingEvent.value) {
      await updateEvent(editingEvent.value.id, eventData);
      success.value = 'Evento actualizado correctamente.';
    } else {
      await createEvent(eventData);
      success.value = 'Evento registrado correctamente.';
    }

    closeForm();
    await loadEvents();
  } catch (err) {
    if (err.status === 422) {
      validationErrors.value = err.errors || {};
      error.value = 'Revisa los campos marcados. Hay datos que no son válidos.';
    } else {
      error.value = err.message || 'Ocurrió un error al guardar el evento.';
    }
  } finally {
    saving.value = false;
  }
}

onMounted(loadEvents);
</script>

<template>
  <main class="container">
    <header class="page-header">
      <h1>EventosUSFA</h1>
      <p>Consulta y administra nuestros próximos eventos</p>
    </header>

    <div class="toolbar">
      <button v-if="!showForm" @click="openCreateForm">
        + Registrar evento
      </button>
    </div>

    <section v-if="success" class="message success" role="status">
      {{ success }}
    </section>

    <section v-if="error" class="message error" role="alert">
      {{ error }}
      <button v-if="!showForm" @click="loadEvents">Reintentar</button>
    </section>

    <EventForm
      v-if="showForm"
      :event="editingEvent"
      :saving="saving"
      :errors="validationErrors"
      @save="saveEvent"
      @cancel="closeForm"
    />

    <section v-if="loading" class="message">
      Cargando eventos...
    </section>

    <section v-else-if="events.length === 0" class="message">
      No hay eventos disponibles.
    </section>

    <section v-else class="events-grid">
      <EventCard
        v-for="event in events"
        :key="event.id"
        :event="event"
      >
        <template #actions>
          <button @click="openEditForm(event)">
            Editar
          </button>
        </template>
      </EventCard>
    </section>
  </main>
</template>

<style scoped>
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 35px 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 35px;
}

.page-header h1 {
  color: #6d28d9;
  font-size: 2.5rem;
}

.page-header p {
  color: #666;
}

.toolbar {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: #6d28d9;
  color: white;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 22px;
}

.message {
  text-align: center;
  padding: 20px;
}

.error {
  color: #b91c1c;
}

.success {
  color: #166534;
  background: #dcfce7;
  border-radius: 8px;
}
</style>
