<template>
  <div>
    <Navbar />
    <main v-if="course" class="min-h-screen py-8">
      <div class="container mx-auto px-4">
        <!-- Course Header -->
        <div class="card mb-8 overflow-hidden">
          <div class="relative h-64 md:h-96 mb-8 -mx-6 -mt-6">
            <img :src="course.image" :alt="course.title" class="w-full h-full object-cover" />
            <div class="image-overlay"></div>
            <div class="absolute bottom-0 right-0 left-0 p-8">
              <h1 class="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-2xl">{{ course.title }}</h1>
              <p class="text-blue-100 text-lg md:text-xl">{{ course.description }}</p>
            </div>
          </div>
          <div class="px-6 pb-6">
            <div class="flex flex-wrap gap-3 mb-6">
              <span class="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold shadow-lg">{{ course.level }}</span>
              <span class="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg">⏱️ {{ course.duration }}</span>
              <span class="px-4 py-2 bg-gradient-to-r from-blue-500/80 to-primary-500/80 text-white rounded-xl font-semibold shadow-lg">📚 {{ course.lessons }} درس</span>
              <span class="px-4 py-2 bg-gradient-to-r from-primary-500/80 to-blue-500/80 text-white rounded-xl font-semibold shadow-lg">👥 {{ course.students.toLocaleString('fa-IR') }} دانشجو</span>
            </div>
            <div class="flex flex-col sm:flex-row gap-4">
              <router-link :to="`/quiz/${course.id}`" class="btn-primary flex-1 text-center">🎯 شروع آزمون</router-link>
              <router-link to="/editor" class="btn-secondary flex-1 text-center">💻 ویرایشگر کد</router-link>
            </div>
          </div>
        </div>

        <!-- Video Section -->
        <div class="card mb-8">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 class="text-3xl font-bold gradient-text">ویدیوهای آموزشی</h2>
          </div>
          <div class="aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-200 dark:border-slate-700">
            <iframe
              :src="course.videoUrl"
              class="w-full h-full"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
        </div>

        <!-- Lessons List -->
        <div class="card mb-8">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-primary-600 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h2 class="text-3xl font-bold gradient-text">درس‌های دوره</h2>
          </div>
          <div class="space-y-4">
            <router-link
              v-for="lesson in availableLessons"
              :key="lesson.number"
              :to="`/courses/${course.id}/lesson/${lesson.number}`"
              class="group flex items-center p-5 bg-gradient-to-r from-blue-50 to-primary-50 dark:from-blue-900/20 dark:to-primary-900/20 rounded-xl border border-blue-200/50 dark:border-blue-800/50 hover:border-primary-500 dark:hover:border-primary-500 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <span class="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 text-white rounded-xl flex items-center justify-center font-bold ml-4 shadow-lg group-hover:scale-110 transition-transform">{{ lesson.number }}</span>
              <div class="flex-1">
                <h3 class="text-lg font-bold text-gray-800 dark:text-gray-200 mb-1">{{ lesson.title }}</h3>
                <p class="text-sm text-gray-600 dark:text-gray-400">{{ lesson.description }}</p>
              </div>
              <svg class="w-6 h-6 text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </router-link>
          </div>
        </div>

        <!-- Code Examples -->
        <div class="card mb-8">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h2 class="text-3xl font-bold gradient-text">مثال‌های کد</h2>
          </div>
          <div class="space-y-6">
            <div v-for="(example, index) in codeExamples" :key="index" class="border-2 border-gray-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div class="bg-gradient-to-r from-blue-500/10 to-primary-500/10 dark:from-blue-500/20 dark:to-primary-500/20 px-6 py-4 border-b border-gray-200 dark:border-slate-700">
                <h3 class="font-bold text-lg text-gray-800 dark:text-gray-200">{{ example.title }}</h3>
              </div>
              <pre class="p-6 bg-gradient-to-br from-gray-900 to-slate-900 text-green-400 overflow-x-auto font-mono text-sm"><code>{{ example.code }}</code></pre>
              <div class="p-6 bg-gradient-to-r from-blue-50 to-primary-50 dark:from-blue-900/20 dark:to-primary-900/20">
                <p class="text-gray-700 dark:text-gray-300 leading-relaxed">{{ example.explanation }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link :to="`/quiz/${course.id}`" class="btn-primary text-center">شرکت در آزمون</router-link>
          <button
            v-if="!userStore.hasCompletedCourse(course.id)"
            @click="completeCourse"
            class="btn-secondary"
          >
            تکمیل دوره
          </button>
          <router-link
            v-else
            :to="`/certificate/${course.id}`"
            class="btn-primary text-center"
          >
            دریافت گواهی‌نامه
          </router-link>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCoursesStore } from '../stores/courses'
import { useUserStore } from '../stores/user'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'

const route = useRoute()
const coursesStore = useCoursesStore()
const userStore = useUserStore()

const course = computed(() => coursesStore.getCourseById(route.params.id))

const availableLessons = computed(() => {
  // در حالت واقعی این از API می‌آید
  const lessons = {
    3: [ // HTML Course
      { number: 1, title: 'مقدمه HTML', description: 'آشنایی با HTML و ساختار پایه' },
      { number: 2, title: 'تگ‌های متنی', description: 'یادگیری تگ‌های متنی در HTML' }
    ]
  }
  return lessons[course.value?.id] || []
})

const codeExamples = computed(() => {
  if (!course.value) return []
  
  const examples = {
    javascript: [
      {
        title: 'تعریف متغیر',
        code: `// استفاده از let
let name = "علی";
console.log(name); // خروجی: علی

// استفاده از const برای مقادیر ثابت
const PI = 3.14;`,
        explanation: 'در JavaScript می‌توانیم از let برای متغیرهای قابل تغییر و const برای مقادیر ثابت استفاده کنیم.'
      },
      {
        title: 'تابع Arrow',
        code: `// تعریف تابع معمولی
function add(a, b) {
  return a + b;
}

// تعریف تابع Arrow
const add = (a, b) => a + b;

console.log(add(2, 3)); // خروجی: 5`,
        explanation: 'توابع Arrow syntax کوتاه‌تری دارند و برای توابع ساده مناسب هستند.'
      }
    ],
    python: [
      {
        title: 'تعریف متغیر و لیست',
        code: `# تعریف متغیر
name = "علی"
age = 25

# تعریف لیست
numbers = [1, 2, 3, 4, 5]
print(numbers[0])  # خروجی: 1`,
        explanation: 'در Python نیازی به تعریف نوع متغیر نیست و لیست‌ها با براکت مربعی تعریف می‌شوند.'
      },
      {
        title: 'تعریف تابع',
        code: `def greet(name):
    return f"سلام {name}"

result = greet("علی")
print(result)  # خروجی: سلام علی`,
        explanation: 'توابع در Python با کلمه کلیدی def تعریف می‌شوند.'
      }
    ],
    html: [
      {
        title: 'ساختار پایه HTML',
        code: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>صفحه من</title>
</head>
<body>
    <h1>سلام دنیا</h1>
    <p>این یک پاراگراف است.</p>
</body>
</html>`,
        explanation: 'این ساختار پایه یک صفحه HTML است که شامل head برای متادیتا و body برای محتوای صفحه می‌باشد.'
      }
    ]
  }
  
  return examples[course.value.language] || examples.javascript
})

const completeCourse = () => {
  userStore.completeCourse(course.value.id)
  alert('تبریک! شما دوره را با موفقیت تکمیل کردید. حالا می‌توانید گواهی‌نامه خود را دریافت کنید.')
}

onMounted(() => {
  userStore.checkAuth()
})
</script>

<style scoped>
pre {
  direction: ltr;
  text-align: left;
}
</style>

