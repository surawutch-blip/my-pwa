
import { ref, watch, computed } from 'vue'

// อ่านข้อมูลจาก Local Storage
function loadPeople() {
  try {
    const savedData = localStorage.getItem('people')

    if (savedData) {
      const data = JSON.parse(savedData)
      return Array.isArray(data) ? data : []
    }

    return []
  } catch (error) {
    console.error('อ่านข้อมูลไม่สำเร็จ', error)
    return []
  }
}

// ข้อมูลส่วนกลาง
const people = ref(loadPeople())
const message = ref('')

let nextId = Math.max(
  0,
  ...people.value.map(person => person.id)
) + 1

// บันทึกข้อมูลอัตโนมัติ
watch(
  people,
  (newPeople) => {
    try {
      localStorage.setItem(
        'people',
        JSON.stringify(newPeople)
      )
    } catch (error) {
      console.error('บันทึกข้อมูลไม่สำเร็จ', error)
      message.value = 'ไม่สามารถบันทึกข้อมูลลงเครื่องได้'
    }
  },
  { deep: true }
)

// เพิ่มข้อมูล
function addPerson(person) {
  people.value.push({
    ...person,
    id: nextId++
  })

  message.value = 'เพิ่มข้อมูลสำเร็จ'
}

// ลบข้อมูลรายบุคคล
function deletePerson(id) {
  if (confirm('ต้องการลบข้อมูลบุคลากรคนนี้หรือไม่?')) {
    people.value = people.value.filter(
      person => person.id !== id
    )

    message.value = 'ลบข้อมูลสำเร็จ'
  }
}

// ลบข้อมูลทั้งหมด
function clearAll() {
  if (confirm('ต้องการลบข้อมูลทั้งหมดหรือไม่?')) {
    people.value = []
    message.value = 'ลบข้อมูลทั้งหมดสำเร็จ'
  }
}

// จำนวนบุคลากร
const totalPeople = computed(() => {
  return people.value.length
})

// จำนวนหน่วยงาน
const totalDepartments = computed(() => {
  return new Set(
    people.value.map(person => person.department)
  ).size
})

// อายุเฉลี่ย
const averageAge = computed(() => {
  if (people.value.length === 0) {
    return 0
  }

  const totalAge = people.value.reduce(
    (sum, person) => sum + Number(person.age),
    0
  )

  return totalAge / people.value.length
})

// อายุสูงสุด
const maxAge = computed(() => {
  return Math.max(
    0,
    ...people.value.map(person => Number(person.age))
  )
})

// จำนวนบุคลากรแยกตามหน่วยงาน
const departmentStats = computed(() => {
  const result = people.value.reduce((acc, person) => {
    const department = person.department

    acc[department] = (acc[department] || 0) + 1

    return acc
  }, Object.create(null))

  return Object.entries(result).map(
    ([name, total]) => ({
      name,
      total
    })
  )
})

// เปิดให้ Component อื่นเรียกใช้งาน
export function usePeople() {
  return {
    people,
    message,
    addPerson,
    deletePerson,
    clearAll,
    totalPeople,
    totalDepartments,
    averageAge,
    maxAge,
    departmentStats
  }
}
