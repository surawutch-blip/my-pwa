
<script setup>
import AppHeader from '../components/AppHeader.vue'
import SummaryCard from '../components/SummaryCard.vue'
import PersonForm from '../components/PersonForm.vue'
import PersonTable from '../components/PersonTable.vue'

import { usePeople } from '../composables/usePeople.js'

const {
  people,
  message,
  addPerson,
  deletePerson,
  clearAll
} = usePeople()
</script>


<template>
  <div class="container">

    <AppHeader />

    <SummaryCard
      title="จำนวนบุคลากรทั้งหมด"
      :total="people.length"
    />

    <PersonForm
      @add-person="addPerson"
    />

    <p class="message">{{ message }}</p>

    <PersonTable
      :people="people"
      @delete-person="deletePerson"
      @clear-all="clearAll"
    />

  </div>
</template>

<style scoped>
.container {
  max-width: 1100px;
  margin: 30px auto;
  padding: 20px;
  font-family: sans-serif;
}

.message {
  color: #16a34a;
  font-weight: bold;
}
</style>
