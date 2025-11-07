<template>
  <div>
    <Navbar />
    <main class="min-h-screen py-8">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold mb-8 text-center">اساتید و منابع</h1>

        <!-- Instructors Section -->
        <section class="mb-16">
          <h2 class="text-3xl font-bold mb-8 text-center">اساتید ما</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div v-for="instructor in instructors" :key="instructor.id" class="card text-center">
              <div class="w-24 h-24 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-4xl font-bold text-primary-700">{{ instructor.name.charAt(0) }}</span>
              </div>
              <h3 class="text-xl font-bold mb-2">{{ instructor.name }}</h3>
              <p class="text-gray-600 mb-4">{{ instructor.specialty }}</p>
              <p class="text-sm text-gray-500 mb-4">{{ instructor.experience }} سال تجربه</p>
              <div class="flex justify-center gap-2 mb-4">
                <span v-for="star in 5" :key="star" class="text-yellow-400">⭐</span>
              </div>
              <p class="text-sm text-gray-600">{{ instructor.bio }}</p>
            </div>
          </div>
        </section>

        <!-- Resources Section -->
        <section class="mb-16">
          <h2 class="text-3xl font-bold mb-8 text-center">منابع اضافی</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div v-for="resource in resources" :key="resource.id" class="card">
              <div class="flex items-start">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center ml-4 flex-shrink-0">
                  <span class="text-2xl">{{ resource.icon }}</span>
                </div>
                <div class="flex-1">
                  <h3 class="text-xl font-bold mb-2">{{ resource.title }}</h3>
                  <p class="text-gray-600 mb-4">{{ resource.description }}</p>
                  <a :href="resource.url" target="_blank" class="text-primary-600 hover:text-primary-700 font-semibold">
                    مشاهده منبع →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Feedback Section -->
        <section class="bg-white rounded-xl shadow-lg p-8">
          <h2 class="text-3xl font-bold mb-6 text-center">ارسال بازخورد</h2>
          <p class="text-center text-gray-600 mb-8">نظرات و پیشنهادات خود را برای بهبود دوره‌ها با ما به اشتراک بگذارید</p>
          
          <form @submit.prevent="submitFeedback" class="max-w-2xl mx-auto">
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">نام شما</label>
              <input v-model="feedbackForm.name" type="text" class="input-field" required />
            </div>
            
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">ایمیل</label>
              <input v-model="feedbackForm.email" type="email" class="input-field" required />
            </div>
            
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">دوره مربوطه</label>
              <select v-model="feedbackForm.course" class="input-field">
                <option value="">انتخاب دوره</option>
                <option v-for="course in coursesStore.courses" :key="course.id" :value="course.id">
                  {{ course.title }}
                </option>
              </select>
            </div>
            
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">نوع بازخورد</label>
              <select v-model="feedbackForm.type" class="input-field" required>
                <option value="">انتخاب نوع</option>
                <option value="suggestion">پیشنهاد</option>
                <option value="bug">گزارش مشکل</option>
                <option value="compliment">تعریف و تمجید</option>
                <option value="other">سایر</option>
              </select>
            </div>
            
            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">متن بازخورد</label>
              <textarea v-model="feedbackForm.message" rows="6" class="input-field" required></textarea>
            </div>
            
            <div class="text-center">
              <button type="submit" class="btn-primary">ارسال بازخورد</button>
            </div>
          </form>

          <div v-if="feedbackSubmitted" class="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
            <p class="text-green-700 font-semibold">✅ بازخورد شما با موفقیت ارسال شد. متشکریم!</p>
          </div>
        </section>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCoursesStore } from '../stores/courses'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'

const coursesStore = useCoursesStore()

const instructors = ref([
  {
    id: 1,
    name: 'علی احمدی',
    specialty: 'JavaScript & Frontend',
    experience: 8,
    bio: 'متخصص در توسعه Frontend با بیش از 8 سال تجربه در پروژه‌های بزرگ'
  },
  {
    id: 2,
    name: 'مریم رضایی',
    specialty: 'Python & Data Science',
    experience: 6,
    bio: 'کارشناس علم داده و هوش مصنوعی با تخصص در Python و Machine Learning'
  },
  {
    id: 3,
    name: 'حسن محمدی',
    specialty: 'Web Design & CSS',
    experience: 10,
    bio: 'طراح وب با تجربه در طراحی UI/UX و CSS پیشرفته'
  },
  {
    id: 4,
    name: 'رضا کریمی',
    specialty: 'Vue.js & Full Stack',
    experience: 7,
    bio: 'توسعه‌دهنده Full Stack با تخصص در Vue.js و Node.js'
  }
])

const resources = ref([
  {
    id: 1,
    title: 'مستندات رسمی JavaScript',
    description: 'مرجع کامل و رسمی زبان JavaScript از MDN',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    icon: '📚'
  },
  {
    id: 2,
    title: 'Python.org',
    description: 'وب‌سایت رسمی Python با آموزش‌ها و مستندات',
    url: 'https://www.python.org',
    icon: '🐍'
  },
  {
    id: 3,
    title: 'Stack Overflow',
    description: 'جامعه برنامه‌نویسان برای پرسش و پاسخ',
    url: 'https://stackoverflow.com',
    icon: '💬'
  },
  {
    id: 4,
    title: 'GitHub',
    description: 'پلتفرم میزبانی کد و پروژه‌های Open Source',
    url: 'https://github.com',
    icon: '💻'
  }
])

const feedbackForm = ref({
  name: '',
  email: '',
  course: '',
  type: '',
  message: ''
})

const feedbackSubmitted = ref(false)

const submitFeedback = () => {
  // در حالت واقعی باید به API ارسال شود
  console.log('Feedback submitted:', feedbackForm.value)
  feedbackSubmitted.value = true
  
  // ریست فرم
  setTimeout(() => {
    feedbackForm.value = {
      name: '',
      email: '',
      course: '',
      type: '',
      message: ''
    }
    feedbackSubmitted.value = false
  }, 3000)
}
</script>

