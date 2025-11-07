<template>
  <div>
    <Navbar />
    <main class="min-h-screen py-8">
      <div class="container mx-auto px-4">
        <div v-if="lesson" class="max-w-4xl mx-auto">
          <!-- Breadcrumb -->
          <div class="mb-6 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <router-link to="/courses" class="hover:text-primary-600 dark:hover:text-primary-400">دوره‌ها</router-link>
            <span>/</span>
            <router-link :to="`/courses/${courseId}`" class="hover:text-primary-600 dark:hover:text-primary-400">{{ course?.title }}</router-link>
            <span>/</span>
            <span class="text-gray-900 dark:text-gray-200 font-semibold">درس {{ lessonNumber }}</span>
          </div>

          <!-- Lesson Header -->
          <div class="card mb-8">
            <div class="flex items-start gap-4 mb-6">
              <div class="w-16 h-16 bg-gradient-to-br from-primary-500 to-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                {{ lessonNumber }}
              </div>
              <div class="flex-1">
                <h1 class="text-3xl font-bold mb-2 gradient-text">{{ lesson.title }}</h1>
                <p class="text-gray-600 dark:text-gray-400 text-lg">{{ lesson.description }}</p>
              </div>
            </div>
          </div>

          <!-- Lesson Content -->
          <div class="card mb-8">
            <div class="prose dark:prose-invert max-w-none">
              <div v-html="lesson.content" class="text-gray-700 dark:text-gray-300 leading-relaxed"></div>
            </div>
          </div>

          <!-- Code Example -->
          <div v-if="lesson.codeExample" class="card mb-8">
            <h2 class="text-2xl font-bold mb-4 gradient-text">مثال کد</h2>
            <div class="bg-gradient-to-br from-gray-900 to-slate-900 rounded-xl p-6 overflow-x-auto">
              <pre class="text-green-400 font-mono text-sm"><code>{{ lesson.codeExample }}</code></pre>
            </div>
            <div class="mt-4 p-4 bg-gradient-to-r from-blue-50 to-primary-50 dark:from-blue-900/20 dark:to-primary-900/20 rounded-xl">
              <p class="text-gray-700 dark:text-gray-300">{{ lesson.codeExplanation }}</p>
            </div>
          </div>

          <!-- Task Section -->
          <div class="card mb-8">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 class="text-2xl font-bold gradient-text">تسک تمرینی</h2>
            </div>
            
            <div class="mb-6">
              <p class="text-gray-700 dark:text-gray-300 text-lg mb-4">{{ lesson.task.description }}</p>
              <div v-if="lesson.task.requirements" class="bg-gradient-to-r from-blue-50 to-primary-50 dark:from-blue-900/20 dark:to-primary-900/20 rounded-xl p-4 mb-4">
                <h3 class="font-semibold mb-2 text-gray-800 dark:text-gray-200">نیازمندی‌ها:</h3>
                <ul class="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                  <li v-for="(req, index) in lesson.task.requirements" :key="index">{{ req }}</li>
                </ul>
              </div>
            </div>

            <!-- Code Editor for Task -->
            <div class="mb-6">
              <h3 class="font-semibold mb-3 text-gray-800 dark:text-gray-200">کد خود را اینجا بنویسید:</h3>
              <div class="border-2 border-gray-300 dark:border-slate-600 rounded-xl overflow-hidden">
                <div class="bg-gray-800 text-white px-4 py-2 flex items-center justify-between">
                  <span>ویرایشگر کد</span>
                  <span class="text-sm text-gray-400">{{ lesson.language }}</span>
                </div>
                <textarea
                  v-model="userCode"
                  class="w-full h-64 p-4 bg-gray-900 text-green-400 font-mono text-sm focus:outline-none"
                  :placeholder="lesson.task.startingCode || 'کد خود را اینجا بنویسید...'"
                ></textarea>
              </div>
            </div>

            <!-- Submit Button -->
            <button
              @click="checkTask"
              :disabled="!userCode.trim()"
              class="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              بررسی پاسخ
            </button>

            <!-- Result -->
            <div v-if="taskResult" class="mt-6 p-6 rounded-xl" :class="taskResult.success ? 'bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800'">
              <div class="flex items-start gap-3">
                <span class="text-2xl">{{ taskResult.success ? '✅' : '❌' }}</span>
                <div class="flex-1">
                  <h3 class="font-bold mb-2" :class="taskResult.success ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'">
                    {{ taskResult.success ? 'تبریک! پاسخ شما صحیح است' : 'پاسخ شما نیاز به اصلاح دارد' }}
                  </h3>
                  <p class="text-sm" :class="taskResult.success ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'">
                    {{ taskResult.message }}
                  </p>
                  <div v-if="taskResult.hint" class="mt-3 p-3 bg-white/50 dark:bg-black/20 rounded-lg">
                    <p class="text-sm font-semibold mb-1">💡 راهنمایی:</p>
                    <p class="text-sm">{{ taskResult.hint }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation -->
          <div class="flex justify-between gap-4">
            <button
              v-if="hasPreviousLesson"
              @click="goToPreviousLesson"
              class="btn-secondary flex items-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
              درس قبلی
            </button>
            <div v-else></div>
            
            <button
              v-if="hasNextLesson"
              @click="goToNextLesson"
              class="btn-primary flex items-center gap-2"
            >
              درس بعدی
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <router-link
              v-else
              :to="`/courses/${courseId}`"
              class="btn-primary flex items-center gap-2"
            >
              بازگشت به دوره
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
import { useCoursesStore } from '../stores/courses'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'

const route = useRoute()
const router = useRouter()
const coursesStore = useCoursesStore()

const courseId = parseInt(route.params.courseId)
const lessonNumber = parseInt(route.params.lessonNumber)
const course = computed(() => coursesStore.getCourseById(courseId))
const userCode = ref('')
const taskResult = ref(null)

// در حالت واقعی این از API یا store می‌آید
const lessons = computed(() => {
  const courseLessons = {
    3: [ // HTML Course
      {
        number: 1,
        title: 'مقدمه HTML',
        description: 'آشنایی با HTML و ساختار پایه',
        content: `
          <h3>HTML چیست؟</h3>
          <p>HTML مخفف HyperText Markup Language است و زبان استاندارد برای ساخت صفحات وب می‌باشد.</p>
          <h3>ساختار پایه HTML</h3>
          <p>هر سند HTML باید با تگ &lt;!DOCTYPE html&gt; شروع شود و شامل تگ‌های &lt;html&gt;، &lt;head&gt; و &lt;body&gt; باشد.</p>
        `,
        codeExample: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>صفحه من</title>
</head>
<body>
    <h1>سلام دنیا</h1>
    <p>این اولین صفحه HTML من است.</p>
</body>
</html>`,
        codeExplanation: 'این یک ساختار پایه HTML است که شامل تمام تگ‌های ضروری می‌باشد.',
        task: {
          description: 'یک صفحه HTML ساده بسازید که شامل تیتر و یک پاراگراف باشد.',
          requirements: [
            'استفاده از تگ &lt;!DOCTYPE html&gt;',
            'استفاده از تگ &lt;html&gt; با lang="fa"',
            'استفاده از تگ &lt;head&gt; و &lt;body&gt;',
            'یک تیتر با &lt;h1&gt;',
            'یک پاراگراف با &lt;p&gt;'
          ],
          startingCode: '<!DOCTYPE html>\n<html>\n<head>\n</head>\n<body>\n\n</body>\n</html>',
          check: (code) => {
            const hasDoctype = code.includes('<!DOCTYPE') || code.includes('<!doctype')
            const hasHtml = code.includes('<html')
            const hasHead = code.includes('<head')
            const hasBody = code.includes('<body')
            const hasH1 = code.includes('<h1') || code.includes('<H1')
            const hasP = code.includes('<p') || code.includes('<P')
            
            if (!hasDoctype) {
              return { success: false, message: 'تگ DOCTYPE را اضافه کنید', hint: 'از <!DOCTYPE html> استفاده کنید' }
            }
            if (!hasHtml) {
              return { success: false, message: 'تگ html را اضافه کنید', hint: 'از <html> استفاده کنید' }
            }
            if (!hasHead || !hasBody) {
              return { success: false, message: 'تگ‌های head و body را اضافه کنید', hint: 'ساختار کامل HTML را بنویسید' }
            }
            if (!hasH1) {
              return { success: false, message: 'یک تیتر با تگ h1 اضافه کنید', hint: 'از <h1>متن</h1> استفاده کنید' }
            }
            if (!hasP) {
              return { success: false, message: 'یک پاراگراف با تگ p اضافه کنید', hint: 'از <p>متن</p> استفاده کنید' }
            }
            return { success: true, message: 'عالی! شما ساختار پایه HTML را درست نوشتید.' }
          }
        },
        language: 'html'
      },
      {
        number: 2,
        title: 'تگ‌های متنی',
        description: 'یادگیری تگ‌های متنی در HTML',
        content: `
          <h3>تگ‌های متنی</h3>
          <p>HTML تگ‌های مختلفی برای نمایش متن دارد:</p>
          <ul>
            <li>&lt;h1&gt; تا &lt;h6&gt; برای تیترها</li>
            <li>&lt;p&gt; برای پاراگراف</li>
            <li>&lt;strong&gt; برای متن پررنگ</li>
            <li>&lt;em&gt; برای متن ایتالیک</li>
          </ul>
        `,
        codeExample: `<h1>تیتر اصلی</h1>
<h2>تیتر فرعی</h2>
<p>این یک <strong>متن پررنگ</strong> و <em>متن ایتالیک</em> است.</p>`,
        codeExplanation: 'استفاده از تگ‌های مختلف برای فرمت کردن متن',
        task: {
          description: 'یک صفحه HTML بسازید که شامل تیترهای مختلف و متن فرمت شده باشد.',
          requirements: [
            'استفاده از h1 و h2',
            'استفاده از تگ strong',
            'استفاده از تگ em'
          ],
          startingCode: '<!DOCTYPE html>\n<html>\n<body>\n\n</body>\n</html>',
          check: (code) => {
            const hasH1 = code.includes('<h1') || code.includes('<H1')
            const hasH2 = code.includes('<h2') || code.includes('<H2')
            const hasStrong = code.includes('<strong') || code.includes('<STRONG')
            const hasEm = code.includes('<em') || code.includes('<EM')
            
            if (!hasH1) {
              return { success: false, message: 'تیتر h1 را اضافه کنید', hint: 'از <h1> استفاده کنید' }
            }
            if (!hasH2) {
              return { success: false, message: 'تیتر h2 را اضافه کنید', hint: 'از <h2> استفاده کنید' }
            }
            if (!hasStrong) {
              return { success: false, message: 'تگ strong را اضافه کنید', hint: 'از <strong>متن</strong> استفاده کنید' }
            }
            if (!hasEm) {
              return { success: false, message: 'تگ em را اضافه کنید', hint: 'از <em>متن</em> استفاده کنید' }
            }
            return { success: true, message: 'عالی! شما تگ‌های متنی را درست استفاده کردید.' }
          }
        },
        language: 'html'
      }
    ]
  }
  return courseLessons[courseId] || []
})

const lesson = computed(() => {
  return lessons.value.find(l => l.number === lessonNumber)
})

const hasPreviousLesson = computed(() => {
  return lessonNumber > 1
})

const hasNextLesson = computed(() => {
  return lessonNumber < lessons.value.length
})

const checkTask = () => {
  if (!lesson.value?.task?.check) {
    taskResult.value = { success: false, message: 'تسک برای این درس تعریف نشده است' }
    return
  }
  
  taskResult.value = lesson.value.task.check(userCode.value)
}

const goToPreviousLesson = () => {
  router.push(`/courses/${courseId}/lesson/${lessonNumber - 1}`)
  userCode.value = ''
  taskResult.value = null
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const goToNextLesson = () => {
  router.push(`/courses/${courseId}/lesson/${lessonNumber + 1}`)
  userCode.value = ''
  taskResult.value = null
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  if (!lesson.value) {
    router.push(`/courses/${courseId}`)
  } else {
    userCode.value = lesson.value.task?.startingCode || ''
  }
})
</script>

<style scoped>
pre {
  direction: ltr;
  text-align: left;
}
</style>

