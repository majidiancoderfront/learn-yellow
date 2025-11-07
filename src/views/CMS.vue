<template>
  <div>
    <Navbar />
    <main class="min-h-screen py-8">
      <div class="container mx-auto px-4">
        <div v-if="!userStore.isAdmin" class="text-center py-12">
          <p class="text-red-600 text-lg mb-4">شما دسترسی به این بخش ندارید</p>
          <router-link to="/" class="btn-primary inline-block">بازگشت به صفحه اصلی</router-link>
        </div>

        <div v-else>
          <h1 class="text-4xl font-bold mb-8 text-center">سیستم مدیریت محتوا</h1>

          <!-- Tabs -->
          <div class="flex flex-wrap gap-4 mb-8 border-b border-gray-200">
            <button
              @click="activeTab = 'courses'"
              :class="['px-6 py-3 font-semibold border-b-2 transition-colors', activeTab === 'courses' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500']"
            >
              مدیریت دوره‌ها
            </button>
            <button
              @click="activeTab = 'quizzes'"
              :class="['px-6 py-3 font-semibold border-b-2 transition-colors', activeTab === 'quizzes' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500']"
            >
              مدیریت آزمون‌ها
            </button>
            <button
              @click="activeTab = 'users'"
              :class="['px-6 py-3 font-semibold border-b-2 transition-colors', activeTab === 'users' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500']"
            >
              مدیریت کاربران
            </button>
          </div>

          <!-- Courses Management -->
          <div v-if="activeTab === 'courses'" class="space-y-6">
            <div class="flex justify-between items-center mb-6">
              <h2 class="text-2xl font-bold">دوره‌ها</h2>
              <button @click="showAddCourseModal = true" class="btn-primary">افزودن دوره جدید</button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div v-for="course in coursesStore.courses" :key="course.id" class="card">
                <img :src="course.image" :alt="course.title" class="w-full h-40 object-cover rounded-lg mb-4" />
                <h3 class="text-xl font-bold mb-2">{{ course.title }}</h3>
                <p class="text-gray-600 text-sm mb-4">{{ course.description }}</p>
                <div class="flex gap-2">
                  <button @click="editCourse(course)" class="btn-secondary flex-1 text-sm">ویرایش</button>
                  <button @click="deleteCourse(course.id)" class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 text-sm">حذف</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Quizzes Management -->
          <div v-if="activeTab === 'quizzes'" class="space-y-6">
            <div class="flex justify-between items-center mb-6">
              <h2 class="text-2xl font-bold">آزمون‌ها</h2>
              <button @click="showAddQuizModal = true" class="btn-primary">افزودن آزمون جدید</button>
            </div>

            <div class="space-y-4">
              <div v-for="(quiz, courseId) in quizStore.quizzes" :key="courseId" class="card">
                <h3 class="text-xl font-bold mb-4">دوره ID: {{ courseId }}</h3>
                <div class="space-y-3">
                  <div v-for="question in quiz" :key="question.id" class="border border-gray-200 rounded-lg p-4">
                    <p class="font-semibold mb-2">{{ question.question }}</p>
                    <ul class="list-disc list-inside mr-4 text-sm text-gray-600">
                      <li v-for="(option, index) in question.options" :key="index">
                        {{ option }} <span v-if="index === question.correct" class="text-green-600">✓</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Users Management -->
          <div v-if="activeTab === 'users'" class="space-y-6">
            <h2 class="text-2xl font-bold mb-6">کاربران</h2>
            <div class="card">
              <p class="text-gray-600">در نسخه واقعی، این بخش با API و دیتابیس متصل می‌شود.</p>
              <p class="text-gray-600 mt-2">اطلاعات کاربران، دوره‌های تکمیل شده و گواهی‌نامه‌ها در اینجا نمایش داده می‌شود.</p>
            </div>
          </div>

          <!-- Add Course Modal -->
          <div v-if="showAddCourseModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div class="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
              <h2 class="text-2xl font-bold mb-6">افزودن دوره جدید</h2>
              <form @submit.prevent="saveCourse" class="space-y-4">
                <div>
                  <label class="block text-gray-700 font-semibold mb-2">عنوان دوره</label>
                  <input v-model="newCourse.title" type="text" class="input-field" required />
                </div>
                <div>
                  <label class="block text-gray-700 font-semibold mb-2">توضیحات</label>
                  <textarea v-model="newCourse.description" rows="3" class="input-field" required></textarea>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-gray-700 font-semibold mb-2">سطح</label>
                    <select v-model="newCourse.level" class="input-field" required>
                      <option value="مبتدی">مبتدی</option>
                      <option value="متوسط">متوسط</option>
                      <option value="پیشرفته">پیشرفته</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-gray-700 font-semibold mb-2">مدت زمان</label>
                    <input v-model="newCourse.duration" type="text" class="input-field" placeholder="مثلاً: 40 ساعت" required />
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-gray-700 font-semibold mb-2">تعداد دروس</label>
                    <input v-model.number="newCourse.lessons" type="number" class="input-field" required />
                  </div>
                  <div>
                    <label class="block text-gray-700 font-semibold mb-2">استاد</label>
                    <input v-model="newCourse.instructor" type="text" class="input-field" required />
                  </div>
                </div>
                <div>
                  <label class="block text-gray-700 font-semibold mb-2">زبان برنامه‌نویسی</label>
                  <select v-model="newCourse.language" class="input-field" required>
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="html">HTML</option>
                  </select>
                </div>
                <div>
                  <label class="block text-gray-700 font-semibold mb-2">لینک ویدیو (YouTube)</label>
                  <input v-model="newCourse.videoUrl" type="text" class="input-field" placeholder="https://www.youtube.com/embed/..." required />
                </div>
                <div class="flex gap-4">
                  <button type="submit" class="btn-primary flex-1">ذخیره</button>
                  <button type="button" @click="showAddCourseModal = false" class="btn-secondary flex-1">انصراف</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCoursesStore } from '../stores/courses'
import { useQuizStore } from '../stores/quiz'
import { useUserStore } from '../stores/user'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'

const router = useRouter()
const coursesStore = useCoursesStore()
const quizStore = useQuizStore()
const userStore = useUserStore()

const activeTab = ref('courses')
const showAddCourseModal = ref(false)
const showAddQuizModal = ref(false)

const newCourse = ref({
  title: '',
  description: '',
  level: 'مبتدی',
  duration: '',
  lessons: 0,
  instructor: '',
  language: 'javascript',
  videoUrl: '',
  image: 'https://via.placeholder.com/400x250?text=New+Course',
  topics: []
})

const saveCourse = () => {
  coursesStore.addCourse(newCourse.value)
  showAddCourseModal.value = false
  newCourse.value = {
    title: '',
    description: '',
    level: 'مبتدی',
    duration: '',
    lessons: 0,
    instructor: '',
    language: 'javascript',
    videoUrl: '',
    image: 'https://via.placeholder.com/400x250?text=New+Course',
    topics: []
  }
}

const editCourse = (course) => {
  // در نسخه واقعی باید یک modal ویرایش باز شود
  alert(`ویرایش دوره: ${course.title}`)
}

const deleteCourse = (courseId) => {
  if (confirm('آیا از حذف این دوره اطمینان دارید؟')) {
    coursesStore.deleteCourse(courseId)
  }
}

onMounted(() => {
  userStore.checkAuth()
  if (!userStore.isAdmin) {
    router.push('/')
  }
})
</script>

