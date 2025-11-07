<template>
  <nav class="glass-effect sticky top-0 z-50 backdrop-blur-xl border-b border-white/20 dark:border-slate-700/30">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-20">
        <router-link to="/" class="flex items-center space-x-3 space-x-reverse group">
          <div class="relative">
            <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/50 group-hover:scale-110 transition-transform duration-300">
              <span class="text-white font-bold text-xl">Y</span>
            </div>
            <div class="absolute -top-1 -right-1 w-4 h-4 bg-blue-400 rounded-full animate-pulse"></div>
          </div>
          <span class="text-xl font-bold gradient-text hidden sm:block">یادگیری برنامه‌نویسی</span>
        </router-link>

        <div class="hidden md:flex items-center space-x-6 space-x-reverse">
          <router-link 
            to="/" 
            class="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium relative group"
            active-class="text-primary-600 dark:text-primary-400"
          >
            خانه
            <span class="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </router-link>
          <router-link 
            to="/courses" 
            class="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium relative group"
            active-class="text-primary-600 dark:text-primary-400"
          >
            دوره‌ها
            <span class="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </router-link>
          <router-link 
            to="/editor" 
            class="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium relative group"
            active-class="text-primary-600 dark:text-primary-400"
          >
            ویرایشگر
            <span class="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </router-link>
          <router-link 
            to="/roadmap" 
            class="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium relative group"
            active-class="text-primary-600 dark:text-primary-400"
          >
            نقشه راه
            <span class="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </router-link>
          <router-link 
            to="/instructors" 
            class="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium relative group"
            active-class="text-primary-600 dark:text-primary-400"
          >
            اساتید
            <span class="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </router-link>
          
          <button 
            @click="toggleTheme" 
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-primary-500/20 dark:from-blue-500/30 dark:to-primary-500/30 hover:from-blue-500/30 hover:to-primary-500/30 flex items-center justify-center transition-all duration-300 border border-gray-200/50 dark:border-slate-700/50"
            title="تغییر تم"
          >
            <svg v-if="!isDark" class="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            <svg v-else class="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </button>
          
          <template v-if="userStore.isAuthenticated">
            <router-link v-if="userStore.isAdmin" to="/cms" class="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium">مدیریت</router-link>
            <span class="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-primary-500/20 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300">{{ userStore.user?.username }}</span>
            <button @click="handleLogout" class="btn-secondary text-sm">خروج</button>
          </template>
          <router-link v-else to="/login" class="btn-primary text-sm">ورود</router-link>
        </div>

        <div class="flex items-center gap-2 md:hidden">
          <button 
            @click="toggleTheme" 
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-primary-500/20 flex items-center justify-center"
          >
            <svg v-if="!isDark" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            <svg v-else class="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </button>
          <button @click="toggleMobileMenu" class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-primary-500/20 flex items-center justify-center text-gray-700 dark:text-gray-300">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <div v-if="mobileMenuOpen" class="md:hidden py-4 space-y-2 border-t border-gray-200/50 dark:border-slate-700/50 mt-2">
        <router-link to="/" class="block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-primary-500/10 transition-all">خانه</router-link>
        <router-link to="/courses" class="block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-primary-500/10 transition-all">دوره‌ها</router-link>
        <router-link to="/editor" class="block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-primary-500/10 transition-all">ویرایشگر</router-link>
        <router-link to="/roadmap" class="block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-primary-500/10 transition-all">نقشه راه</router-link>
        <router-link to="/instructors" class="block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-primary-500/10 transition-all">اساتید</router-link>
        <template v-if="userStore.isAuthenticated">
          <router-link v-if="userStore.isAdmin" to="/cms" class="block text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-primary-500/10 transition-all">مدیریت</router-link>
          <button @click="handleLogout" class="block w-full text-right text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-primary-500/10 transition-all">خروج</button>
        </template>
        <router-link v-else to="/login" class="block btn-primary text-center">ورود</router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()
const mobileMenuOpen = ref(false)
const isDark = ref(false)

const toggleTheme = () => {
  const html = document.documentElement
  const currentTheme = html.classList.contains('dark')
  
  if (currentTheme) {
    html.classList.remove('dark')
    localStorage.setItem('theme', 'light')
    isDark.value = false
  } else {
    html.classList.add('dark')
    localStorage.setItem('theme', 'dark')
    isDark.value = true
  }
}

// استفاده از MutationObserver برای reactive بودن
const observeTheme = () => {
  const observer = new MutationObserver(() => {
    isDark.value = document.documentElement.classList.contains('dark')
  })
  
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  })
  
  return observer
}

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const handleLogout = () => {
  userStore.logout()
  router.push('/')
  mobileMenuOpen.value = false
}

onMounted(() => {
  userStore.checkAuth()
  // بررسی تم از localStorage
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark')
    isDark.value = true
  } else {
    document.documentElement.classList.remove('dark')
    isDark.value = false
  }
  
  // شروع مشاهده تغییرات تم
  observeTheme()
})
</script>

