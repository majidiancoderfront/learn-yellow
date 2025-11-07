<template>
  <div>
    <Navbar />
    <main>
      <!-- Hero Section -->
      <section class="relative overflow-hidden py-24 md:py-32">
        <div class="absolute inset-0 bg-gradient-to-br from-blue-600 via-primary-500 to-blue-700 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1920&h=1080&fit=crop')] opacity-10 dark:opacity-5"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
        
        <div class="container mx-auto px-4 relative z-10">
          <div class="max-w-4xl mx-auto text-center animate-fade-in">
            <div class="inline-block mb-6 animate-float">
              <div class="w-20 h-20 bg-gradient-to-br from-primary-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-primary-500/50 mx-auto">
                <span class="text-white text-4xl font-bold">Y</span>
              </div>
            </div>
            <h1 class="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-2xl">
              یادگیری <span class="gradient-text bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-300">برنامه‌نویسی</span>
              <br>به زبان فارسی
            </h1>
            <p class="text-xl md:text-2xl mb-10 text-blue-100 dark:text-gray-300 font-medium">با بهترین دوره‌های آموزشی و تمرین‌های تعاملی، برنامه‌نویسی را از صفر یاد بگیرید</p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <router-link to="/roadmap" class="btn-primary text-lg px-8 py-4 shadow-2xl shadow-primary-500/50 hover:shadow-primary-500/70">
                🗺️ نقشه راه یادگیری
              </router-link>
              <router-link to="/courses" class="btn-secondary text-lg px-8 py-4 shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70">
                🎓 مشاهده دوره‌ها
              </router-link>
              <router-link to="/editor" class="btn-secondary text-lg px-8 py-4 shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70">
                💻 ویرایشگر کد
              </router-link>
            </div>
          </div>
        </div>
        
        <!-- Decorative Elements -->
        <div class="absolute top-20 right-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div class="absolute bottom-20 left-10 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 1s;"></div>
      </section>

      <!-- Search Bar -->
      <section class="py-12 -mt-16 relative z-20">
        <div class="container mx-auto px-4">
          <div class="max-w-3xl mx-auto">
            <div class="card-gradient card p-2 shadow-2xl">
              <div class="relative">
                <input
                  v-model="coursesStore.searchQuery"
                  type="text"
                  placeholder="🔍 جستجوی دوره، استاد یا موضوع..."
                  class="input-field pr-14 text-lg py-4 bg-white/90 dark:bg-slate-700/90"
                  @input="handleSearch"
                />
                <div class="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-gradient-to-br from-primary-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Courses List -->
      <section class="py-20">
        <div class="container mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold mb-4 gradient-text">دوره‌های آموزشی</h2>
            <p class="text-gray-600 dark:text-gray-400 text-lg">انتخاب کنید و شروع کنید</p>
          </div>
          <div v-if="coursesStore.filteredCourses.length === 0" class="text-center py-12">
            <div class="inline-block p-8 bg-gradient-to-br from-blue-100 to-primary-100 dark:from-blue-900/30 dark:to-primary-900/30 rounded-2xl">
              <p class="text-gray-600 dark:text-gray-400 text-lg">نتیجه‌ای یافت نشد</p>
            </div>
          </div>
          <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div
              v-for="(course, index) in coursesStore.filteredCourses"
              :key="course.id"
              class="group card cursor-pointer overflow-hidden animate-slide-up"
              :style="{ animationDelay: `${index * 0.1}s` }"
              @click="goToCourse(course.id)"
            >
              <div class="relative overflow-hidden rounded-2xl mb-4 h-64">
                <img 
                  :src="course.image" 
                  :alt="course.title" 
                  class="course-image w-full h-full object-cover"
                />
                <div class="image-overlay"></div>
                <div class="absolute top-4 right-4">
                  <span class="px-4 py-2 bg-gradient-to-r from-primary-500 to-blue-500 text-white rounded-xl text-sm font-bold shadow-lg">
                    {{ course.level }}
                  </span>
                </div>
                <div class="absolute bottom-4 right-4 left-4">
                  <h3 class="text-white text-xl font-bold mb-2 drop-shadow-lg">{{ course.title }}</h3>
                </div>
              </div>
              
              <div class="px-2">
                <p class="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{{ course.description }}</p>
                
                <div class="flex items-center justify-between mb-4">
                  <div class="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg">⏱️ {{ course.duration }}</span>
                    <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg">📚 {{ course.lessons }} درس</span>
                  </div>
                </div>
                
                <div class="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-slate-700">
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 bg-gradient-to-br from-primary-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {{ course.instructor.charAt(0) }}
                    </div>
                    <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ course.instructor }}</span>
                  </div>
                  <span class="text-sm text-gray-500 dark:text-gray-400">👥 {{ course.students.toLocaleString('fa-IR') }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-slate-800 dark:to-slate-900">
        <div class="container mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold mb-4 gradient-text">چرا ما را انتخاب کنید؟</h2>
            <p class="text-gray-600 dark:text-gray-400 text-lg">ویژگی‌های منحصر به فرد ما</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="card text-center group hover:scale-105 transition-transform duration-300">
              <div class="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/50 group-hover:shadow-xl group-hover:shadow-primary-500/70 transition-shadow">
                <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 class="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-200">محتوای جامع</h3>
              <p class="text-gray-600 dark:text-gray-400">دوره‌های کامل با مثال‌های عملی و تمرین‌های تعاملی</p>
            </div>
            <div class="card text-center group hover:scale-105 transition-transform duration-300">
              <div class="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/50 group-hover:shadow-xl group-hover:shadow-blue-500/70 transition-shadow">
                <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 class="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-200">گواهی‌نامه معتبر</h3>
              <p class="text-gray-600 dark:text-gray-400">دریافت گواهی‌نامه دیجیتال پس از اتمام دوره</p>
            </div>
            <div class="card text-center group hover:scale-105 transition-transform duration-300">
              <div class="w-20 h-20 bg-gradient-to-br from-primary-400 via-blue-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/50 group-hover:shadow-xl group-hover:shadow-primary-500/70 transition-shadow">
                <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 class="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-200">اساتید مجرب</h3>
              <p class="text-gray-600 dark:text-gray-400">یادگیری از بهترین اساتید با سال‌ها تجربه</p>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCoursesStore } from '../stores/courses'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'

const router = useRouter()
const coursesStore = useCoursesStore()

const goToCourse = (courseId) => {
  router.push(`/courses/${courseId}`)
}

const handleSearch = () => {
  // جستجو به صورت reactive انجام می‌شود
}
</script>

