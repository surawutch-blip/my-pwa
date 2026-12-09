
<script setup>
defineProps({
  people: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits([
  'delete-person',
  'clear-all'
])
</script>

<template>
  <div class="person-table">
    <h2>รายชื่อบุคลากร</h2>

    <button
      class="delete-all"
      @click="emit('clear-all')"
      :disabled="people.length === 0"
    >
      ลบข้อมูลทั้งหมด
    </button>

    <p v-if="people.length === 0">
      ยังไม่มีข้อมูลบุคลากร
    </p>

    <div class="table-wrapper">
      <table v-if="people.length > 0">
        <thead>
          <tr>
            <th>ลำดับ</th>
            <th>ชื่อ-นามสกุล</th>
            <th>อายุ</th>
            <th>หน่วยงาน</th>
            <th>ตำแหน่ง</th>
            <th>เบอร์โทรศัพท์</th>
            <th>อีเมล</th>
            <th>จัดการ</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(person, index) in people"
            :key="person.id"
          >
            <td>{{ index + 1 }}</td>
            <td>{{ person.name }}</td>
            <td>{{ person.age }}</td>
            <td>{{ person.department }}</td>
            <td>{{ person.position }}</td>
            <td>{{ person.phone || '-' }}</td>
            <td>{{ person.email || '-' }}</td>

            <td>
              <button
                class="delete"
                @click="emit('delete-person', person.id)"
              >
                ลบ
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.person-table {
  padding: 20px;
  border: 1px solid #dddddd;
  border-radius: 12px;
  margin-top: 20px;
}

h2 {
  color: #2563eb;
}

.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

th, td {
  padding: 12px;
  border-bottom: 1px solid #dddddd;
  text-align: left;
}

th {
  background-color: #eff6ff;
  color: #1e40af;
}

.delete, .delete-all {
  background-color: #dc2626;
  color: white;
  padding: 10px 15px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.delete:hover, .delete-all:hover {
  background-color: #b91c1c;
}

.delete-all:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}
</style>
