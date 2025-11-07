import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useQuizStore = defineStore('quiz', () => {
  const quizzes = ref({
    1: [
      {
        id: 1,
        question: 'کدام یک از موارد زیر روش صحیح تعریف متغیر در JavaScript است؟',
        options: [
          'var name = "Ali"',
          'variable name = "Ali"',
          'string name = "Ali"',
          'name = "Ali"'
        ],
        correct: 0,
        explanation: 'در JavaScript از var، let یا const برای تعریف متغیر استفاده می‌شود.'
      },
      {
        id: 2,
        question: 'تابع () => {} چه نوع تابعی است؟',
        options: [
          'تابع معمولی',
          'تابع Arrow',
          'تابع Constructor',
          'تابع Anonymous'
        ],
        correct: 1,
        explanation: 'این syntax برای تعریف Arrow Function در ES6 است.'
      },
      {
        id: 3,
        question: 'مقدار typeof null چیست؟',
        options: [
          'null',
          'undefined',
          'object',
          'boolean'
        ],
        correct: 2,
        explanation: 'این یک باگ شناخته شده در JavaScript است که typeof null برابر "object" برمی‌گرداند.'
      }
    ],
    2: [
      {
        id: 1,
        question: 'کدام یک از موارد زیر نوع داده عددی در Python است؟',
        options: [
          'int',
          'string',
          'bool',
          'list'
        ],
        correct: 0,
        explanation: 'int برای اعداد صحیح و float برای اعداد اعشاری استفاده می‌شود.'
      },
      {
        id: 2,
        question: 'برای تعریف یک لیست در Python از چه نمادی استفاده می‌شود؟',
        options: [
          '()',
          '[]',
          '{}',
          '<>'
        ],
        correct: 1,
        explanation: 'لیست‌ها در Python با براکت‌های مربعی [] تعریف می‌شوند.'
      }
    ]
  })

  const userAnswers = ref({})
  const currentQuiz = ref(null)

  const getQuizByCourse = (courseId) => {
    return quizzes.value[courseId] || []
  }

  const submitAnswer = (questionId, answerIndex) => {
    userAnswers.value[questionId] = answerIndex
  }

  const getScore = (courseId) => {
    const quiz = getQuizByCourse(courseId)
    let correct = 0
    quiz.forEach(q => {
      if (userAnswers.value[q.id] === q.correct) {
        correct++
      }
    })
    return {
      correct,
      total: quiz.length,
      percentage: Math.round((correct / quiz.length) * 100)
    }
  }

  const resetQuiz = (courseId) => {
    const quiz = getQuizByCourse(courseId)
    quiz.forEach(q => {
      delete userAnswers.value[q.id]
    })
  }

  return {
    quizzes,
    userAnswers,
    currentQuiz,
    getQuizByCourse,
    submitAnswer,
    getScore,
    resetQuiz
  }
})

