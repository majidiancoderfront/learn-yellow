<template>
  <div>
    <Navbar />
    <main class="min-h-screen py-8">
      <div class="container mx-auto px-4">
        <div v-if="quiz.length === 0" class="text-center py-12">
          <p class="text-gray-500 text-lg">آزمونی برای این دوره یافت نشد</p>
          <router-link to="/courses" class="btn-primary mt-4 inline-block">بازگشت به دوره‌ها</router-link>
        </div>
        
        <div v-else>
          <div class="max-w-4xl mx-auto">
            <div class="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h1 class="text-3xl font-bold mb-2">آزمون {{ course?.title }}</h1>
              <p class="text-gray-600">پاسخ خود را برای هر سوال انتخاب کنید</p>
            </div>

            <div v-for="(question, qIndex) in quiz" :key="question.id" class="bg-white rounded-xl shadow-lg p-8 mb-6">
              <div class="flex items-start mb-6">
                <span class="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold ml-4 flex-shrink-0">{{ qIndex + 1 }}</span>
                <h2 class="text-xl font-semibold flex-1">{{ question.question }}</h2>
              </div>
              
              <div class="space-y-3 mr-14">
                <label
                  v-for="(option, oIndex) in question.options"
                  :key="oIndex"
                  :class="[
                    'flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all',
                    userAnswers[question.id] === oIndex
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  ]"
                >
                  <input
                    type="radio"
                    :name="`question-${question.id}`"
                    :value="oIndex"
                    v-model="userAnswers[question.id]"
                    @change="handleAnswer(question.id, oIndex)"
                    class="ml-3 w-5 h-5 text-primary-600"
                  />
                  <span class="flex-1">{{ option }}</span>
                </label>
              </div>

              <div v-if="showFeedback[question.id]" class="mt-4 p-4 rounded-lg" :class="getFeedbackClass(question.id)">
                <p class="font-semibold">{{ getFeedbackText(question.id) }}</p>
                <p class="mt-2 text-sm">{{ question.explanation }}</p>
              </div>
            </div>

            <div class="bg-white rounded-xl shadow-lg p-8 mb-6">
              <div class="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div>
                  <p class="text-gray-600">پاسخ داده شده: {{ answeredCount }} از {{ quiz.length }}</p>
                </div>
                <div class="flex gap-4">
                  <button @click="submitQuiz" :disabled="answeredCount < quiz.length" class="btn-primary" :class="{ 'opacity-50 cursor-not-allowed': answeredCount < quiz.length }">
                    ارسال پاسخ‌ها
                  </button>
                  <button @click="resetQuiz" class="btn-secondary">شروع مجدد</button>
                </div>
              </div>
            </div>

            <div v-if="showResults" class="bg-white rounded-xl shadow-lg p-8">
              <h2 class="text-2xl font-bold mb-4 text-center">نتیجه آزمون</h2>
              <div class="text-center mb-6">
                <div class="text-6xl font-bold mb-2" :class="score.percentage >= 70 ? 'text-green-600' : 'text-red-600'">
                  {{ score.percentage }}%
                </div>
                <p class="text-gray-600">شما {{ score.correct }} از {{ score.total }} سوال را صحیح پاسخ دادید</p>
              </div>
              
              <div v-if="score.percentage >= 70" class="text-center">
                <p class="text-green-600 font-semibold mb-4">تبریک! شما نمره قبولی را کسب کردید.</p>
                <router-link :to="`/certificate/${courseId}`" class="btn-primary inline-block">دریافت گواهی‌نامه</router-link>
              </div>
              <div v-else class="text-center">
                <p class="text-red-600 font-semibold mb-4">متأسفانه نمره شما کمتر از 70% است. لطفاً دوباره تلاش کنید.</p>
                <button @click="resetQuiz" class="btn-secondary">تلاش مجدد</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useQuizStore } from '../stores/quiz'
import { useCoursesStore } from '../stores/courses'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'

const route = useRoute()
const quizStore = useQuizStore()
const coursesStore = useCoursesStore()

const courseId = parseInt(route.params.courseId)
const quiz = computed(() => quizStore.getQuizByCourse(courseId))
const course = computed(() => coursesStore.getCourseById(courseId))
const userAnswers = ref({})
const showFeedback = ref({})
const showResults = ref(false)

const answeredCount = computed(() => {
  return Object.keys(userAnswers.value).length
})

const score = computed(() => {
  return quizStore.getScore(courseId)
})

const handleAnswer = (questionId, answerIndex) => {
  quizStore.submitAnswer(questionId, answerIndex)
  showFeedback.value[questionId] = true
}

const getFeedbackClass = (questionId) => {
  const question = quiz.value.find(q => q.id === questionId)
  if (!question) return ''
  const userAnswer = userAnswers.value[questionId]
  if (userAnswer === question.correct) {
    return 'bg-green-50 border-green-200 border'
  } else {
    return 'bg-red-50 border-red-200 border'
  }
}

const getFeedbackText = (questionId) => {
  const question = quiz.value.find(q => q.id === questionId)
  if (!question) return ''
  const userAnswer = userAnswers.value[questionId]
  if (userAnswer === question.correct) {
    return '✅ پاسخ صحیح!'
  } else {
    return '❌ پاسخ نادرست'
  }
}

const submitQuiz = () => {
  showResults.value = true
  // نمایش بازخورد برای همه سوالات
  quiz.value.forEach(q => {
    showFeedback.value[q.id] = true
  })
}

const resetQuiz = () => {
  userAnswers.value = {}
  showFeedback.value = {}
  showResults.value = false
  quizStore.resetQuiz(courseId)
}

onMounted(() => {
  // بارگذاری پاسخ‌های قبلی اگر وجود داشته باشد
  const savedAnswers = localStorage.getItem(`quiz_${courseId}`)
  if (savedAnswers) {
    userAnswers.value = JSON.parse(savedAnswers)
  }
})
</script>

