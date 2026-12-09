
<script setup>
defineProps({
  total: {
    type: Number,
    default: 0
  }
})
</script>

<template>
  <div class="summary">
    <p>จำนวนบุคลากรทั้งหมด</p>
    <h2>{{ total }} คน</h2>
  </div>
</template>

<style scoped>
.summary {
  background-color: #eff6ff;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
}

p {
  color: #64748b;
  margin: 0 0 10px;
}

h2 {
  color: #2563eb;
  font-size: 36px;
  margin: 0;
}
</style>
