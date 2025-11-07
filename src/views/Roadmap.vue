<template>
  <div>
    <Navbar />
    <main class="min-h-screen py-8 bg-gradient-to-br from-blue-50 via-white to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div class="container mx-auto px-4">
        <!-- Header -->
        <div class="text-center mb-12">
          <h1 class="text-5xl font-bold mb-4 gradient-text">نقشه راه یادگیری</h1>
          <p class="text-gray-600 dark:text-gray-400 text-lg">مرحله به مرحله زبان‌های برنامه‌نویسی را یاد بگیرید</p>
        </div>

        <!-- Language Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div
            v-for="roadmap in roadmapStore.getAllRoadmaps()"
            :key="roadmap.title"
            class="card transform hover:scale-105 transition-all duration-300 group"
          >
            <div class="flex items-center gap-4 mb-4">
              <div class="w-16 h-16 bg-gradient-to-br from-primary-500 to-blue-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform">
                {{ roadmap.icon }}
              </div>
              <div>
                <h3 class="text-2xl font-bold text-gray-800 dark:text-gray-200">{{ roadmap.title }}</h3>
                <p class="text-sm text-gray-600 dark:text-gray-400">{{ roadmap.steps.length }} درس</p>
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-400 mb-4">{{ roadmap.description }}</p>
            <div class="flex items-center justify-between">
              <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg text-sm">
                {{ roadmap.steps[0]?.difficulty || 'مبتدی' }}
              </span>
              <button
                @click="startLearning(roadmap.title.toLowerCase())"
                class="btn-primary text-sm px-6 py-2 flex items-center gap-2 group-hover:scale-105 transition-transform"
              >
                شروع یادگیری
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Selected Language Roadmap -->
        <div v-if="selectedLanguage" class="card">
          <div class="flex items-center gap-4 mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-primary-500 to-blue-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
              {{ currentRoadmap?.icon }}
            </div>
            <div>
              <h2 class="text-3xl font-bold gradient-text">{{ currentRoadmap?.title }}</h2>
              <p class="text-gray-600 dark:text-gray-400">{{ currentRoadmap?.description }}</p>
            </div>
          </div>

          <!-- Progress Bar -->
          <div class="mb-8">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700 dark:text-gray-300">پیشرفت شما</span>
              <span class="text-sm text-gray-600 dark:text-gray-400">{{ completedSteps }} از {{ currentRoadmap?.steps.length }} درس</span>
            </div>
            <div class="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3">
              <div 
                class="bg-gradient-to-r from-primary-500 to-blue-600 h-3 rounded-full transition-all duration-300"
                :style="{ width: `${(completedSteps / currentRoadmap.steps.length) * 100}%` }"
              ></div>
            </div>
          </div>

          <!-- Steps List -->
          <div class="space-y-4">
            <div
              v-for="(step, index) in currentRoadmap.steps"
              :key="step.id"
              @click="goToStep(step.id)"
              class="p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer"
              :class="isStepCompleted(step.id) 
                ? 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700' 
                : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 hover:shadow-lg'"
            >
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0">
                  <div 
                    class="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg shadow-lg"
                    :class="isStepCompleted(step.id)
                      ? 'bg-gradient-to-br from-green-500 to-green-600 text-white'
                      : 'bg-gradient-to-br from-primary-500 to-blue-600 text-white'"
                  >
                    <span v-if="isStepCompleted(step.id)">✓</span>
                    <span v-else>{{ step.id }}</span>
                  </div>
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-2">
                    <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200">{{ step.title }}</h3>
                    <span v-if="isStepCompleted(step.id)" class="text-green-600 dark:text-green-400">✓ تکمیل شده</span>
                  </div>
                  <p class="text-gray-600 dark:text-gray-400 mb-3">{{ step.description }}</p>
                  <div class="flex items-center gap-4 text-sm">
                    <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg">
                      ⏱️ {{ step.duration }}
                    </span>
                    <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg">
                      {{ step.difficulty }}
                    </span>
                    <span class="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg">
                      🎯 تسک دارد
                    </span>
                  </div>
                </div>
                <svg class="w-6 h-6 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <div class="w-24 h-24 bg-gradient-to-br from-primary-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl">
            🗺️
          </div>
          <h3 class="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-200">یک زبان را انتخاب کنید</h3>
          <p class="text-gray-600 dark:text-gray-400">برای شروع یادگیری، روی یکی از زبان‌های بالا کلیک کنید</p>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useRoadmapStore } from '../stores/roadmap'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'

const router = useRouter()
const roadmapStore = useRoadmapStore()
const selectedLanguage = ref(null)
const completedSteps = ref(0)

const currentRoadmap = computed(() => {
  if (!selectedLanguage.value) return null
  return roadmapStore.getRoadmap(selectedLanguage.value)
})

const isStepCompleted = (stepId) => {
  const completed = localStorage.getItem(`completed_step_${selectedLanguage.value}_${stepId}`)
  return completed === 'true'
}

const selectLanguage = (language) => {
  selectedLanguage.value = language
  // محاسبه تعداد درس‌های تکمیل شده
  if (currentRoadmap.value) {
    completedSteps.value = currentRoadmap.value.steps.filter(step => 
      isStepCompleted(step.id)
    ).length
  }
}

const startLearning = (language) => {
  // رفتن به اولین مرحله
  router.push(`/roadmap/${language}/step/1`)
}

const goToStep = (stepId) => {
  if (!selectedLanguage.value) return
  router.push(`/roadmap/${selectedLanguage.value}/step/${stepId}`)
}

onMounted(() => {
  // بررسی اگر از URL آمده باشد
  const path = window.location.pathname
  const match = path.match(/\/roadmap\/([^\/]+)/)
  if (match) {
    selectLanguage(match[1])
  }
})
</script>

