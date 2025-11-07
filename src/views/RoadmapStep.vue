<template>
  <div>
    <Navbar />
    <main class="min-h-screen py-8 bg-gradient-to-br from-blue-50 via-white to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div class="container mx-auto px-4">
        <div v-if="step" class="max-w-5xl mx-auto">
          <!-- Breadcrumb -->
          <div class="mb-6 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <router-link to="/roadmap" class="hover:text-primary-600 dark:hover:text-primary-400">نقشه راه</router-link>
            <span>/</span>
            <router-link :to="`/roadmap/${language}`" class="hover:text-primary-600 dark:hover:text-primary-400">{{ roadmap?.title }}</router-link>
            <span>/</span>
            <span class="text-gray-900 dark:text-gray-200 font-semibold">{{ step.title }}</span>
          </div>

          <!-- Step Header -->
          <div class="card mb-8">
            <div class="flex items-start gap-6 mb-6">
              <div class="w-20 h-20 bg-gradient-to-br from-primary-500 to-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                {{ step.id }}
              </div>
              <div class="flex-1">
                <h1 class="text-4xl font-bold mb-3 gradient-text">{{ step.title }}</h1>
                <p class="text-gray-600 dark:text-gray-400 text-lg mb-4">{{ step.description }}</p>
                <div class="flex flex-wrap gap-3">
                  <span class="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-xl font-semibold">
                    ⏱️ {{ step.duration }}
                  </span>
                  <span class="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-xl font-semibold">
                    {{ step.difficulty }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Content -->
          <div class="card mb-8">
            <h2 class="text-2xl font-bold mb-6 gradient-text">محتوا</h2>
            <div class="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed" v-html="step.content"></div>
          </div>

          <!-- Video Section -->
          <div v-if="step.videoUrl" class="card mb-8">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 class="text-2xl font-bold gradient-text">ویدیو آموزشی</h2>
            </div>
            <div class="aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-200 dark:border-slate-700">
              <iframe
                :src="step.videoUrl"
                class="w-full h-full"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              ></iframe>
            </div>
          </div>

          <!-- Code Example -->
          <div v-if="step.codeExample" class="card mb-8">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h2 class="text-2xl font-bold gradient-text">مثال کد</h2>
            </div>
            <div class="bg-gradient-to-br from-gray-900 to-slate-900 rounded-xl p-6 overflow-x-auto">
              <pre class="text-green-400 font-mono text-sm"><code>{{ step.codeExample }}</code></pre>
            </div>
            <div class="mt-4 p-4 bg-gradient-to-r from-blue-50 to-primary-50 dark:from-blue-900/20 dark:to-primary-900/20 rounded-xl">
              <p class="text-gray-700 dark:text-gray-300">💡 این کد را در ویرایشگر کد امتحان کنید!</p>
            </div>
          </div>

          <!-- Task Section -->
          <div v-if="step.task" class="card mb-8">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 class="text-2xl font-bold gradient-text">تسک تمرینی</h2>
            </div>
            
            <div class="mb-6">
              <p class="text-gray-700 dark:text-gray-300 text-lg mb-4">{{ step.task.description }}</p>
              <div v-if="step.task.requirements" class="bg-gradient-to-r from-blue-50 to-primary-50 dark:from-blue-900/20 dark:to-primary-900/20 rounded-xl p-4 mb-4">
                <h3 class="font-semibold mb-2 text-gray-800 dark:text-gray-200">نیازمندی‌ها:</h3>
                <ul class="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                  <li v-for="(req, index) in step.task.requirements" :key="index">{{ req }}</li>
                </ul>
              </div>
            </div>

            <router-link 
              to="/editor" 
              class="btn-primary w-full text-center text-lg py-4 flex items-center justify-center gap-2"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              باز کردن ویرایشگر کد
            </router-link>
          </div>

          <!-- Navigation -->
          <div class="flex justify-between gap-4">
            <button
              v-if="hasPreviousStep"
              @click="goToPreviousStep"
              class="btn-secondary flex items-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
              درس قبلی
            </button>
            <div v-else></div>
            
            <button
              @click="completeStep"
              v-if="!isCompleted"
              class="btn-primary flex items-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              تکمیل این درس
            </button>
            
            <button
              v-if="hasNextStep"
              @click="goToNextStep"
              class="btn-primary flex items-center gap-2"
            >
              درس بعدی
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <router-link
              v-else-if="isCompleted"
              :to="`/roadmap/${language}`"
              class="btn-primary flex items-center gap-2"
            >
              بازگشت به نقشه راه
            </router-link>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRoadmapStore } from '../stores/roadmap'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'

const route = useRoute()
const router = useRouter()
const roadmapStore = useRoadmapStore()

const language = route.params.language
const stepId = parseInt(route.params.stepId)

const roadmap = computed(() => roadmapStore.getRoadmap(language))
const step = computed(() => {
  if (!roadmap.value) return null
  return roadmap.value.steps.find(s => s.id === stepId)
})

const isCompleted = computed(() => {
  return localStorage.getItem(`completed_step_${language}_${stepId}`) === 'true'
})

const hasPreviousStep = computed(() => {
  return stepId > 1
})

const hasNextStep = computed(() => {
  if (!roadmap.value) return false
  return stepId < roadmap.value.steps.length
})

const completeStep = () => {
  localStorage.setItem(`completed_step_${language}_${stepId}`, 'true')
  alert('تبریک! شما این درس را تکمیل کردید.')
}

const goToPreviousStep = () => {
  router.push(`/roadmap/${language}/step/${stepId - 1}`)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const goToNextStep = () => {
  router.push(`/roadmap/${language}/step/${stepId + 1}`)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  if (!step.value) {
    router.push('/roadmap')
  }
})
</script>

<style scoped>
pre {
  direction: ltr;
  text-align: left;
}
</style>

