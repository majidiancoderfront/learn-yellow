import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCoursesStore = defineStore('courses', () => {
  const courses = ref([
    {
      id: 1,
      title: 'آموزش JavaScript',
      description: 'یادگیری کامل زبان برنامه‌نویسی JavaScript از مبتدی تا پیشرفته',
      image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=500&fit=crop',
      level: 'مبتدی',
      duration: '40 ساعت',
      lessons: 25,
      students: 1250,
      instructor: 'علی احمدی',
      language: 'javascript',
      topics: ['مقدمه', 'متغیرها', 'توابع', 'آرایه‌ها', 'اشیا', 'DOM', 'Async/Await'],
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 2,
      title: 'آموزش Python',
      description: 'یادگیری Python برای توسعه وب، علم داده و هوش مصنوعی',
      image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&h=500&fit=crop',
      level: 'مبتدی',
      duration: '50 ساعت',
      lessons: 30,
      students: 980,
      instructor: 'مریم رضایی',
      language: 'python',
      topics: ['مقدمه', 'دیتا تایپ‌ها', 'توابع', 'کلاس‌ها', 'فایل‌ها', 'مكتبات', 'Django'],
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 3,
      title: 'آموزش HTML & CSS',
      description: 'یادگیری طراحی وب با HTML و CSS',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop',
      level: 'مبتدی',
      duration: '30 ساعت',
      lessons: 20,
      students: 2100,
      instructor: 'حسن محمدی',
      language: 'html',
      topics: ['HTML پایه', 'CSS پایه', 'Flexbox', 'Grid', 'Responsive', 'Animations'],
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 4,
      title: 'آموزش Vue.js',
      description: 'یادگیری فریمورک Vue.js برای ساخت اپلیکیشن‌های وب مدرن',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop',
      level: 'متوسط',
      duration: '45 ساعت',
      lessons: 28,
      students: 750,
      instructor: 'رضا کریمی',
      language: 'javascript',
      topics: ['مقدمه Vue', 'Components', 'State Management', 'Routing', 'API Integration'],
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    }
  ])

  const searchQuery = ref('')

  const filteredCourses = computed(() => {
    if (!searchQuery.value) return courses.value
    const query = searchQuery.value.toLowerCase()
    return courses.value.filter(course => 
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query) ||
      course.instructor.toLowerCase().includes(query)
    )
  })

  const getCourseById = (id) => {
    return courses.value.find(course => course.id === parseInt(id))
  }

  const addCourse = (course) => {
    courses.value.push({
      ...course,
      id: courses.value.length + 1,
      students: 0
    })
  }

  const updateCourse = (id, updates) => {
    const index = courses.value.findIndex(c => c.id === id)
    if (index !== -1) {
      courses.value[index] = { ...courses.value[index], ...updates }
    }
  }

  const deleteCourse = (id) => {
    courses.value = courses.value.filter(c => c.id !== id)
  }

  return {
    courses,
    searchQuery,
    filteredCourses,
    getCourseById,
    addCourse,
    updateCourse,
    deleteCourse
  }
})

