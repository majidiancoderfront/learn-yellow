<template>
  <div>
    <Navbar />
    <main class="min-h-screen py-8">
      <div class="container mx-auto px-4">
        <div v-if="!course" class="text-center py-12">
          <p class="text-gray-500 text-lg">دوره یافت نشد</p>
          <router-link to="/courses" class="btn-primary mt-4 inline-block">بازگشت به دوره‌ها</router-link>
        </div>

        <div v-else class="max-w-4xl mx-auto">
          <div v-if="!userStore.hasCompletedCourse(courseId)" class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <p class="text-yellow-800 text-center">⚠️ شما باید ابتدا دوره را تکمیل کنید تا بتوانید گواهی‌نامه دریافت کنید.</p>
            <div class="text-center mt-4">
              <router-link :to="`/courses/${courseId}`" class="btn-primary inline-block">مشاهده دوره</router-link>
            </div>
          </div>

          <div v-else class="bg-white rounded-xl shadow-2xl p-12 mb-8" id="certificate">
            <div class="text-center border-4 border-primary-600 p-8">
              <div class="mb-6">
                <div class="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span class="text-white text-4xl font-bold">✓</span>
                </div>
                <h1 class="text-4xl font-bold text-primary-700 mb-2">گواهی‌نامه تکمیل دوره</h1>
                <p class="text-gray-600 text-lg">این گواهی‌نامه تأیید می‌کند که</p>
              </div>

              <div class="my-8">
                <h2 class="text-3xl font-bold text-gray-800 mb-4">{{ userStore.user?.username || 'کاربر' }}</h2>
                <p class="text-xl text-gray-600 mb-2">دوره</p>
                <h3 class="text-2xl font-bold text-primary-600 mb-6">{{ course.title }}</h3>
                <p class="text-gray-600">را با موفقیت به پایان رسانده است</p>
              </div>

              <div class="mt-12 flex justify-between items-end">
                <div class="text-center">
                  <div class="border-t-2 border-gray-400 pt-2 w-48">
                    <p class="text-sm text-gray-600">امضای استاد</p>
                    <p class="font-semibold mt-2">{{ course.instructor }}</p>
                  </div>
                </div>
                <div class="text-center">
                  <p class="text-sm text-gray-600 mb-2">تاریخ صدور</p>
                  <p class="font-semibold">{{ currentDate }}</p>
                </div>
              </div>

              <div class="mt-8 text-sm text-gray-500">
                <p>شماره گواهی‌نامه: CERT-{{ courseId }}-{{ Date.now() }}</p>
              </div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button @click="downloadCertificate" class="btn-primary">
              📥 دانلود گواهی‌نامه (PDF)
            </button>
            <button @click="shareCertificate" class="btn-secondary">
              🔗 اشتراک‌گذاری
            </button>
          </div>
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
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'

const route = useRoute()
const coursesStore = useCoursesStore()
const userStore = useUserStore()

const courseId = parseInt(route.params.courseId)
const course = computed(() => coursesStore.getCourseById(courseId))

const currentDate = computed(() => {
  const date = new Date()
  const persianDate = date.toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  return persianDate
})

const downloadCertificate = async () => {
  const element = document.getElementById('certificate')
  if (!element) return

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false
    })
    
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('landscape', 'mm', 'a4')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = pdf.internal.pageSize.getHeight()
    const imgWidth = canvas.width
    const imgHeight = canvas.height
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
    const imgX = (pdfWidth - imgWidth * ratio) / 2
    const imgY = (pdfHeight - imgHeight * ratio) / 2

    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio)
    pdf.save(`گواهی_${course.value.title}_${Date.now()}.pdf`)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('خطا در تولید PDF. لطفاً دوباره تلاش کنید.')
  }
}

const shareCertificate = () => {
  if (navigator.share) {
    navigator.share({
      title: `گواهی‌نامه ${course.value.title}`,
      text: `من دوره ${course.value.title} را به پایان رساندم!`,
      url: window.location.href
    }).catch(err => console.log('Error sharing:', err))
  } else {
    // Fallback: کپی لینک
    navigator.clipboard.writeText(window.location.href)
    alert('لینک گواهی‌نامه در کلیپ‌بورد کپی شد!')
  }
}

onMounted(() => {
  userStore.checkAuth()
})
</script>

<style scoped>
#certificate {
  background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
}
</style>

