import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const isAuthenticated = ref(false)
  const user = ref(null)
  const completedCourses = ref([])
  const certificates = ref([])

  const login = (username, password, role = 'user') => {
    // در حالت واقعی باید با API ارتباط برقرار شود
    if (username && password) {
      isAuthenticated.value = true
      user.value = {
        username,
        role,
        email: `${username}@example.com`
      }
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('userRole', role)
      localStorage.setItem('username', username)
      return true
    }
    return false
  }

  const logout = () => {
    isAuthenticated.value = false
    user.value = null
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('userRole')
    localStorage.removeItem('username')
  }

  const completeCourse = (courseId) => {
    if (!completedCourses.value.includes(courseId)) {
      completedCourses.value.push(courseId)
    }
  }

  const addCertificate = (certificate) => {
    certificates.value.push(certificate)
  }

  const hasCompletedCourse = (courseId) => {
    return completedCourses.value.includes(courseId)
  }

  const isAdmin = computed(() => {
    return user.value?.role === 'admin'
  })

  // بررسی وضعیت ورود از localStorage
  const checkAuth = () => {
    const auth = localStorage.getItem('isAuthenticated')
    const role = localStorage.getItem('userRole')
    const username = localStorage.getItem('username')
    
    if (auth === 'true' && username) {
      isAuthenticated.value = true
      user.value = {
        username,
        role: role || 'user',
        email: `${username}@example.com`
      }
    }
  }

  return {
    isAuthenticated,
    user,
    completedCourses,
    certificates,
    login,
    logout,
    completeCourse,
    addCertificate,
    hasCompletedCourse,
    isAdmin,
    checkAuth
  }
})

