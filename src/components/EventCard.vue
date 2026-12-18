
<script setup>
defineProps({
  event: {
    type: Object,
    required: true
  }
});
</script>

<template>
  <article class="event-card">
    <h2>{{ event.title }}</h2>

    <p>{{ event.description || 'Sin descripción disponible' }}</p>

    <p><strong>Fecha:</strong> {{ event.starts_at || 'Sin fecha' }}</p>

    <p><strong>Lugar:</strong> {{ event.venue || 'Sin lugar' }}</p>

    <p><strong>Capacidad:</strong> {{ event.capacity ?? 'No especificada' }}</p>

    <span class="event-status">{{ event.status }}</span>

    <div class="card-actions">
      <slot name="actions"></slot>
    </div>
  </article>
</template>

<style scoped>
.event-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  text-align: left;
}

.event-card h2 {
  color: #5b21b6;
  margin-top: 0;
}

.event-status {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 20px;
  background: #ede9fe;
  color: #5b21b6;
  font-weight: bold;
}

.card-actions {
  margin-top: 15px;
}
</style>
