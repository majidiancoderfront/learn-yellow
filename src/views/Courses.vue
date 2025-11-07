<template>
  <div>
    <Navbar />
    <main class="min-h-screen py-8">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold mb-8 text-center">همه دوره‌ها</h1>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="course in coursesStore.courses"
            :key="course.id"
            class="card cursor-pointer transform hover:scale-105 transition-transform duration-200"
            @click="goToCourse(course.id)"
          >
            <img :src="course.image" :alt="course.title" class="w-full h-48 object-cover rounded-lg mb-4" />
            <div class="flex items-center justify-between mb-2">
              <span class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">{{ course.level }}</span>
              <span class="text-gray-500 text-sm">{{ course.duration }}</span>
            </div>
            <h3 class="text-xl font-bold mb-2">{{ course.title }}</h3>
            <p class="text-gray-600 mb-4">{{ course.description }}</p>
            <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
              <span>👨‍🏫 {{ course.instructor }}</span>
              <span>👥 {{ course.students.toLocaleString('fa-IR') }} دانشجو</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-500">{{ course.lessons }} درس</span>
              <router-link :to="`/courses/${course.id}`" class="btn-primary text-sm">مشاهده دوره</router-link>
            </div>
          </div>
        </div>
      </div>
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
</script>

