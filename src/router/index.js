import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Courses from '../views/Courses.vue'
import CourseDetail from '../views/CourseDetail.vue'
import Editor from '../views/Editor.vue'
import Quiz from '../views/Quiz.vue'
import Instructors from '../views/Instructors.vue'
import Certificate from '../views/Certificate.vue'
import CMS from '../views/CMS.vue'
import Login from '../views/Login.vue'
import Lesson from '../views/Lesson.vue'
import Roadmap from '../views/Roadmap.vue'
import RoadmapStep from '../views/RoadmapStep.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/courses',
    name: 'Courses',
    component: Courses
  },
  {
    path: '/courses/:id',
    name: 'CourseDetail',
    component: CourseDetail,
    props: true
  },
  {
    path: '/courses/:courseId/lesson/:lessonNumber',
    name: 'Lesson',
    component: Lesson,
    props: true
  },
  {
    path: '/editor',
    name: 'Editor',
    component: Editor
  },
  {
    path: '/quiz/:courseId',
    name: 'Quiz',
    component: Quiz,
    props: true
  },
  {
    path: '/instructors',
    name: 'Instructors',
    component: Instructors
  },
  {
    path: '/certificate/:courseId',
    name: 'Certificate',
    component: Certificate,
    props: true
  },
  {
    path: '/cms',
    name: 'CMS',
    component: CMS,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/roadmap',
    name: 'Roadmap',
    component: Roadmap
  },
  {
    path: '/roadmap/:language',
    name: 'RoadmapLanguage',
    component: Roadmap,
    props: true
  },
  {
    path: '/roadmap/:language/step/:stepId',
    name: 'RoadmapStep',
    component: RoadmapStep,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
  const userRole = localStorage.getItem('userRole')
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'Login' })
  } else if (to.meta.requiresAdmin && userRole !== 'admin') {
    next({ name: 'Home' })
  } else {
    next()
  }
})

export default router

