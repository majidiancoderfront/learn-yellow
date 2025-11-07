<template>
  <div class="code-editor-container">
    <div class="flex items-center justify-between mb-4">
      <div class="flex gap-2">
        <select v-model="selectedLanguage" class="input-field w-auto">
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
        </select>
      </div>
      <div class="flex gap-2">
        <button @click="runCode" class="btn-primary">اجرای کد</button>
        <button @click="clearCode" class="btn-secondary">پاک کردن</button>
      </div>
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="border border-gray-300 rounded-lg overflow-hidden">
        <div class="bg-gray-800 text-white px-4 py-2 flex items-center justify-between">
          <span>ویرایشگر کد</span>
          <span class="text-sm text-gray-400">{{ selectedLanguage }}</span>
        </div>
        <div ref="editorRef" class="code-editor"></div>
      </div>
      <div class="border border-gray-300 rounded-lg overflow-hidden">
        <div class="bg-gray-800 text-white px-4 py-2">خروجی</div>
        <div class="bg-gray-900 text-green-400 p-4 min-h-[400px] font-mono text-sm overflow-auto">
          <div v-if="output" v-html="output"></div>
          <div v-else class="text-gray-500">خروجی اینجا نمایش داده می‌شود...</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onBeforeUnmount } from 'vue'
import { EditorView } from '@codemirror/view'
import { EditorState } from '@codemirror/state'
import { javascript } from '@codemirror/lang-javascript'
import { python } from '@codemirror/lang-python'
import { html } from '@codemirror/lang-html'
import { css } from '@codemirror/lang-css'
import { oneDark } from '@codemirror/theme-one-dark'

const editorRef = ref(null)
const selectedLanguage = ref('javascript')
const output = ref('')
let editor = null

const languageExtensions = {
  javascript: javascript(),
  python: python(),
  html: html(),
  css: css()
}

const createEditor = () => {
  if (editor) {
    editor.destroy()
  }

  const state = EditorState.create({
    doc: getDefaultCode(),
    extensions: [
      languageExtensions[selectedLanguage.value],
      oneDark,
      EditorView.updateListener.of((update) => {
        if (update.docChanged) {
          // می‌توانید تغییرات را ذخیره کنید
        }
      })
    ]
  })

  editor = new EditorView({
    state,
    parent: editorRef.value
  })
}

const getDefaultCode = () => {
  const defaults = {
    javascript: `// کد JavaScript خود را اینجا بنویسید
function greet(name) {
  return "سلام " + name;
}

console.log(greet("علی"));`,
    python: `# کد Python خود را اینجا بنویسید
def greet(name):
    return f"سلام {name}"

print(greet("علی"))`,
    html: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>صفحه من</title>
</head>
<body>
    <h1>سلام دنیا</h1>
</body>
</html>`,
    css: `/* کد CSS خود را اینجا بنویسید */
body {
    font-family: Arial, sans-serif;
    background-color: #f0f0f0;
}

h1 {
    color: #333;
}`
  }
  return defaults[selectedLanguage.value] || defaults.javascript
}

const runCode = () => {
  if (!editor) return
  
  const code = editor.state.doc.toString()
  output.value = ''
  
  try {
    if (selectedLanguage.value === 'javascript') {
      // اجرای JavaScript در مرورگر
      const originalLog = console.log
      const originalError = console.error
      let logs = []
      
      console.log = (...args) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '))
      }
      
      console.error = (...args) => {
        logs.push(`<span style="color: red;">خطا: ${args.map(arg => String(arg)).join(' ')}</span>`)
      }
      
      // استفاده از Function constructor برای امنیت بیشتر
      const func = new Function(code)
      func()
      
      console.log = originalLog
      console.error = originalError
      output.value = logs.length > 0 ? logs.join('<br>') : 'کد با موفقیت اجرا شد'
    } else if (selectedLanguage.value === 'python') {
      // برای Python باید از یک API استفاده شود
      output.value = '⚠️ اجرای Python در مرورگر نیاز به سرور دارد. در نسخه واقعی از API استفاده می‌شود.'
    } else if (selectedLanguage.value === 'html') {
      // نمایش HTML
      const iframe = document.createElement('iframe')
      iframe.srcdoc = code
      iframe.style.width = '100%'
      iframe.style.height = '400px'
      iframe.style.border = 'none'
      output.value = `<div>${iframe.outerHTML}</div>`
    } else if (selectedLanguage.value === 'css') {
      output.value = '⚠️ برای نمایش CSS نیاز به HTML است. از تب HTML استفاده کنید.'
    }
  } catch (error) {
    output.value = `<span style="color: red;">خطا: ${error.message}</span>`
  }
}

const clearCode = () => {
  if (editor) {
    editor.dispatch({
      changes: {
        from: 0,
        to: editor.state.doc.length,
        insert: getDefaultCode()
      }
    })
  }
  output.value = ''
}

watch(selectedLanguage, () => {
  createEditor()
})

onMounted(() => {
  createEditor()
})

onBeforeUnmount(() => {
  if (editor) {
    editor.destroy()
  }
})
</script>

<style scoped>
.code-editor-container {
  direction: ltr;
}

.code-editor {
  min-height: 400px;
  font-size: 14px;
}

:deep(.cm-editor) {
  height: 100%;
}

:deep(.cm-scroller) {
  font-family: 'Courier New', monospace;
}
</style>

