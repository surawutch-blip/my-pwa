
<script setup>
import { usePeople } from '../composables/usePeople.js'

const {
  totalPeople,
  totalDepartments,
  averageAge,
  maxAge,
  departmentStats
} = usePeople()
</script>

<template>
  <div class="dashboard">

    <h1>Personnel Dashboard</h1>
    <p class="subtitle">ภาพรวมข้อมูลบุคลากร</p>

    <div class="stats-grid">

      <div class="stat-card">
        <span class="icon">👥</span>
        <p>บุคลากรทั้งหมด</p>
        <h2>{{ totalPeople }} คน</h2>
      </div>

      <div class="stat-card">
        <span class="icon">🏢</span>
        <p>จำนวนหน่วยงาน</p>
        <h2>{{ totalDepartments }} แห่ง</h2>
      </div>

      <div class="stat-card">
        <span class="icon">📅</span>
        <p>อายุเฉลี่ย</p>
        <h2>{{ averageAge.toFixed(1) }} ปี</h2>
      </div>

      <div class="stat-card">
        <span class="icon">👤</span>
        <p>อายุสูงสุด</p>
        <h2>{{ maxAge }} ปี</h2>
      </div>

    </div>

    <div class="chart-card">

      <h2>จำนวนบุคลากรแยกตามหน่วยงาน</h2>

      <p v-if="totalPeople === 0">
        ยังไม่มีข้อมูลบุคลากร
      </p>

      <div
        v-for="item in departmentStats"
        :key="item.name"
        class="chart-row"
      >

        <div class="chart-label">
          <span>{{ item.name }}</span>
          <strong>{{ item.total }} คน</strong>
        </div>

        <div class="bar-background">
          <div
            class="bar"
            :style="{
              width: (item.total / totalPeople * 100) + '%'
            }"
          ></div>
        </div>

      </div>

    </div>

  </div>
</template>

<style scoped>
.dashboard {
  padding: 20px;
  color: #1e293b;
}

h1 {
  color: #166534;
  margin-bottom: 5px;
}

.subtitle {
  color: #64748b;
  margin-bottom: 25px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.stat-card {
  background-color: white;
  padding: 24px;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.icon {
  font-size: 28px;
}

.stat-card p {
  color: #64748b;
}

.stat-card h2 {
  color: #16a34a;
  font-size: 30px;
  margin: 10px 0 0;
}

.chart-card {
  background-color: white;
  padding: 24px;
  margin-top: 25px;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
}

.chart-card h2 {
  color: #166534;
  font-size: 20px;
  margin-top: 0;
}

.chart-row {
  margin-top: 20px;
}

.chart-label {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
}

.bar-background {
  background-color: #e2e8f0;
  height: 24px;
  border-radius: 6px;
  overflow: hidden;
}

.bar {
  height: 100%;
  background-color: #16a34a;
  border-radius: 6px;
  transition: width 0.3s ease;
}

@media (max-width: 600px) {
  .dashboard {
    padding: 5px;
  }

  .stats-grid {
    gap: 10px;
  }

  .stat-card {
    padding: 15px;
  }

  .stat-card h2 {
    font-size: 22px;
  }
}
</style>
