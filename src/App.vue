
<template>
  <div class="app-layout">

    <header class="header">
      <h1>My Personal App</h1>
    </header>

    <div class="layout">

      <nav class="sidebar">

        <RouterLink to="/">
          🏠 หน้าหลัก
        </RouterLink>

        <RouterLink to="/personnel">
          👥 บุคลากร
        </RouterLink>

        <RouterLink to="/reports">
          📊 รายงาน
        </RouterLink>

        <RouterLink to="/settings">
          ⚙️ ตั้งค่า
        </RouterLink>

      </nav>

      <main class="content">
        <RouterView />
      </main>

    </div>
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  font-family: sans-serif;
}

.header {
  background-color: #166534;
  color: white;
  padding: 20px 24px;
}

.header h1 {
  margin: 0;
  font-size: 24px;
}

.layout {
  display: flex;
  min-height: calc(100vh - 70px);
}

.sidebar {
  width: 200px;
  flex-shrink: 0;
  background-color: #f1f5f9;
  padding: 15px;
}

.sidebar a {
  display: block;
  padding: 14px;
  margin-bottom: 8px;
  color: #334155;
  text-decoration: none;
  border-radius: 8px;
}

.sidebar a:hover {
  background-color: #dcfce7;
}

.sidebar a.router-link-exact-active {
  background-color: #16a34a;
  color: white;
}

.content {
  flex: 1;
  min-width: 0;
  padding: 20px;
}

@media (max-width: 600px) {
  .layout {
    flex-direction: column;
  }

  .sidebar {
    width: auto;
    display: flex;
    overflow-x: auto;
  }

  .sidebar a {
    white-space: nowrap;
    margin-bottom: 0;
  }

  .content {
    padding: 10px;
  }
}
</style>
