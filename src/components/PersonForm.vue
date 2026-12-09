
<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-person'])

const name = ref('')
const age = ref('')
const department = ref('')
const position = ref('')
const phone = ref('')
const message = ref('')

function submitForm() {
  if (
    !name.value.trim() ||
    !Number.isInteger(age.value) ||
    age.value <= 0 ||
    !department.value.trim() ||
    !position.value.trim()
  ) {
    message.value = 'กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง'
    return
  }

  emit('add-person', {
    name: name.value,
    age: age.value,
    department: department.value,
    position: position.value,
    phone: phone.value
  })

  name.value = ''
  age.value = ''
  department.value = ''
  position.value = ''
  phone.value = ''
  message.value = ''
}
</script>

<template>
  <div class="person-form">
    <h2>บันทึกข้อมูลบุคลากร</h2>

    <label>ชื่อ-นามสกุล</label>
    <input v-model="name">

    <label>อายุ</label>
    <input v-model.number="age" type="number">

    <label>หน่วยงาน</label>
    <input v-model="department">

    <label>ตำแหน่ง</label>
    <input v-model="position">

    <label>เบอร์โทรศัพท์</label>
    <input v-model="phone" type="tel">

    <button @click="submitForm">
      เพิ่มข้อมูล
    </button>

    <p class="error">{{ message }}</p>
  </div>
</template>

<style scoped>
.person-form {
  padding: 20px;
  border: 1px solid #dddddd;
  border-radius: 12px;
  margin-bottom: 20px;
}

label {
  display: block;
  margin-top: 15px;
  margin-bottom: 5px;
}

input {
  width: 100%;
  padding: 12px;
  border: 1px solid #cccccc;
  border-radius: 8px;
  box-sizing: border-box;
  font-size: 16px;
}

button {
  background-color: #2563eb;
  color: white;
  padding: 12px 20px;
  margin-top: 15px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.error {
  color: #dc2626;
}
</style>
