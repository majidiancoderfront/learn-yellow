<template>
  <div>
    <Navbar />
    <main class="min-h-screen py-16 flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div class="max-w-md w-full mx-4">
        <div class="card p-8 shadow-2xl">
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-primary-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h1 class="text-3xl font-bold gradient-text mb-2">ورود به سیستم</h1>
            <p class="text-gray-600 dark:text-gray-400">خوش آمدید به پلتفرم آموزش برنامه‌نویسی</p>
          </div>
          
          <form @submit.prevent="handleLogin" class="space-y-6">
            <div>
              <label class="block text-gray-700 dark:text-gray-300 font-semibold mb-2">نام کاربری</label>
              <input
                v-model="form.username"
                type="text"
                class="input-field"
                required
                placeholder="نام کاربری خود را وارد کنید"
              />
            </div>
            
            <div>
              <label class="block text-gray-700 dark:text-gray-300 font-semibold mb-2">رمز عبور</label>
              <input
                v-model="form.password"
                type="password"
                class="input-field"
                required
                placeholder="رمز عبور خود را وارد کنید"
              />
            </div>

            <div>
              <label class="block text-gray-700 dark:text-gray-300 font-semibold mb-2">نوع کاربر</label>
              <select v-model="form.role" class="input-field">
                <option value="user">کاربر عادی</option>
                <option value="admin">مدیر</option>
              </select>
            </div>

            <div v-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
              <p class="text-red-700 dark:text-red-400 text-sm">{{ error }}</p>
            </div>

            <button type="submit" class="btn-primary w-full text-lg py-4">ورود</button>
          </form>

          <div class="mt-8 text-center">
            <div class="bg-gradient-to-r from-blue-50 to-primary-50 dark:from-blue-900/20 dark:to-primary-900/20 rounded-xl p-4 space-y-2">
              <p class="text-sm text-gray-600 dark:text-gray-400">💡 برای تست: نام کاربری و رمز عبور را وارد کنید</p>
              <p class="text-sm text-gray-600 dark:text-gray-400">🔑 برای دسترسی به CMS: نوع کاربر را "مدیر" انتخاب کنید</p>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'

const router = useRouter()
const userStore = useUserStore()

const form = ref({
  username: '',
  password: '',
  role: 'user'
})

const error = ref('')

const handleLogin = () => {
  error.value = ''
  
  if (!form.value.username || !form.value.password) {
    error.value = 'لطفاً تمام فیلدها را پر کنید'
    return
  }

  const success = userStore.login(form.value.username, form.value.password, form.value.role)
  
  if (success) {
    if (form.value.role === 'admin') {
      router.push('/cms')
    } else {
      router.push('/')
    }
  } else {
    error.value = 'نام کاربری یا رمز عبور اشتباه است'
  }
}
</script>

