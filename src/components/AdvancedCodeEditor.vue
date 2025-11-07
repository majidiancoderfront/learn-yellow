<template>
  <div class="advanced-editor-container">
    <!-- Toolbar -->
    <div class="card mb-4">
      <div class="flex items-center justify-between flex-wrap gap-4">
        <div class="flex items-center gap-3">
          <button @click="newFile" class="btn-secondary text-sm flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            فایل جدید
          </button>
          <button @click="saveFile" class="btn-secondary text-sm flex items-center gap-2" :disabled="!currentFile">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
            </svg>
            ذخیره
          </button>
          <button @click="downloadFile" class="btn-secondary text-sm flex items-center gap-2" :disabled="!currentFile">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            دانلود
          </button>
        </div>
        
        <div class="flex items-center gap-3">
          <select v-model="selectedLanguage" class="input-field w-auto text-sm" @change="updateCurrentFileLanguage">
            <option value="javascript">📜 JavaScript</option>
            <option value="python">🐍 Python</option>
            <option value="html">🌐 HTML</option>
            <option value="css">🎨 CSS</option>
            <option value="java">☕ Java</option>
            <option value="cpp">⚡ C++</option>
            <option value="php">🐘 PHP</option>
            <option value="sql">🗄️ SQL</option>
            <option value="json">📋 JSON</option>
          </select>
          <button @click="runCode" class="btn-primary text-sm flex items-center gap-2" :disabled="isRunning">
            <svg v-if="!isRunning" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <svg v-else class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            {{ isRunning ? 'در حال اجرا...' : 'اجرای کد' }}
          </button>
          <button @click="clearOutput" class="btn-secondary text-sm">پاک کردن خروجی</button>
        </div>
      </div>
    </div>

    <!-- File Tabs -->
    <div v-if="files.length > 0" class="mb-4">
      <div class="flex items-center gap-2 overflow-x-auto pb-2">
        <div
          v-for="file in files"
          :key="file.id"
          @click="selectFile(file.id)"
          class="flex items-center gap-2 px-4 py-2 rounded-t-lg cursor-pointer transition-all min-w-fit"
          :class="currentFile?.id === file.id 
            ? 'bg-gradient-to-r from-primary-500 to-blue-600 text-white shadow-lg' 
            : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-slate-600'"
        >
          <span class="text-sm font-medium">{{ file.name }}</span>
          <span class="text-xs opacity-75">{{ getLanguageIcon(file.language) }}</span>
          <button
            @click.stop="closeFile(file.id)"
            class="ml-2 hover:bg-white/20 rounded p-0.5"
            v-if="files.length > 1"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Editor and Output -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <!-- Code Editor -->
      <div class="card p-0 overflow-hidden">
        <div class="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-4 py-3 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="font-semibold">ویرایشگر کد</span>
            <span class="text-xs bg-gray-700 px-2 py-1 rounded">{{ selectedLanguage }}</span>
            <span v-if="currentFile?.modified" class="text-xs text-yellow-400">●</span>
          </div>
          <div class="flex items-center gap-2">
            <button @click="formatCode" class="text-xs px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded" title="فرمت کردن کد">
              Format
            </button>
          </div>
        </div>
        <div ref="editorRef" class="code-editor-wrapper"></div>
      </div>

      <!-- Output Panel -->
      <div class="card p-0 overflow-hidden">
        <div class="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-4 py-3 flex items-center justify-between">
          <span class="font-semibold">خروجی</span>
          <div class="flex items-center gap-2">
            <span v-if="executionTime" class="text-xs text-gray-400">زمان اجرا: {{ executionTime }}ms</span>
            <button @click="clearOutput" class="text-xs px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded">
              پاک کردن
            </button>
          </div>
        </div>
        <div class="bg-gray-900 text-green-400 p-4 min-h-[500px] font-mono text-sm overflow-auto output-panel">
          <div v-if="output" v-html="output"></div>
          <div v-else class="text-gray-500 flex items-center justify-center h-full">
            <div class="text-center">
              <svg class="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p>خروجی اینجا نمایش داده می‌شود...</p>
              <p class="text-xs mt-2 text-gray-600">کد خود را بنویسید و روی "اجرای کد" کلیک کنید</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- File Manager Sidebar (Optional) -->
    <div v-if="showFileManager" class="mt-4 card">
      <h3 class="font-bold mb-4">مدیریت فایل‌ها</h3>
      <div class="space-y-2">
        <div
          v-for="file in files"
          :key="file.id"
          @click="selectFile(file.id)"
          class="p-3 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-700"
          :class="currentFile?.id === file.id ? 'bg-primary-50 dark:bg-primary-900/20 border-2 border-primary-500' : ''"
        >
          <div class="flex items-center justify-between">
            <span class="font-medium">{{ file.name }}</span>
            <span class="text-xs text-gray-500">{{ file.language }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, onBeforeUnmount, nextTick } from 'vue'
import { EditorView } from '@codemirror/view'
import { EditorState } from '@codemirror/state'
import { javascript } from '@codemirror/lang-javascript'
import { python } from '@codemirror/lang-python'
import { html } from '@codemirror/lang-html'
import { css } from '@codemirror/lang-css'
import { oneDark } from '@codemirror/theme-one-dark'
import { autocompletion } from '@codemirror/autocomplete'
import { StreamLanguage } from '@codemirror/language'

const editorRef = ref(null)
const selectedLanguage = ref('javascript')
const output = ref('')
const isRunning = ref(false)
const executionTime = ref(null)
const showFileManager = ref(false)
let editor = null
let pyodide = null
let pyodideLoading = false

// مدیریت فایل‌ها
const files = ref([])
const currentFile = ref(null)
let fileIdCounter = 1

const languageExtensions = {
  javascript: javascript(),
  python: python(),
  html: html(),
  css: css(),
  json: javascript(), // استفاده از JavaScript syntax برای JSON
  java: javascript(), // استفاده از JavaScript syntax برای Java
  cpp: javascript(), // استفاده از JavaScript syntax برای C++
  php: html(), // استفاده از HTML syntax برای PHP
  sql: javascript() // استفاده از JavaScript syntax برای SQL
}

const languageIcons = {
  javascript: '📜',
  python: '🐍',
  html: '🌐',
  css: '🎨',
  json: '📋',
  java: '☕',
  cpp: '⚡',
  php: '🐘',
  sql: '🗄️'
}

const getLanguageIcon = (lang) => {
  return languageIcons[lang] || '📄'
}

const getDefaultCode = (language) => {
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
}`,
    java: `// کد Java خود را اینجا بنویسید
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("سلام دنیا!");
        
        String name = "علی";
        System.out.println("نام: " + name);
    }
}`,
    cpp: `// کد C++ خود را اینجا بنویسید
#include <iostream>
using namespace std;

int main() {
    cout << "سلام دنیا!" << endl;
    
    string name = "علی";
    cout << "نام: " << name << endl;
    
    return 0;
}`,
    php: `<?php
// کد PHP خود را اینجا بنویسید
echo "سلام دنیا!";
echo "<br>";

$name = "علی";
echo "نام: " . $name;
?>`,
    sql: `-- کد SQL خود را اینجا بنویسید
-- انتخاب تمام رکوردها
SELECT * FROM Customers;

-- انتخاب با شرط
SELECT * FROM Customers WHERE Country = 'Iran';

-- درج داده
INSERT INTO Customers (Name, Email) VALUES ('علی', 'ali@example.com');`,
    json: `{
  "name": "مثال",
  "value": 123,
  "items": ["آیتم 1", "آیتم 2"]
}`
  }
  return defaults[language] || defaults.javascript
}

const getFileExtension = (language) => {
  const extensions = {
    javascript: 'js',
    python: 'py',
    html: 'html',
    css: 'css',
    json: 'json',
    java: 'java',
    cpp: 'cpp',
    php: 'php',
    sql: 'sql'
  }
  return extensions[language] || 'txt'
}

const newFile = () => {
  const fileName = `file${fileIdCounter}.${getFileExtension(selectedLanguage.value)}`
  const newFileObj = {
    id: fileIdCounter++,
    name: fileName,
    language: selectedLanguage.value,
    content: getDefaultCode(selectedLanguage.value),
    modified: false
  }
  files.value.push(newFileObj)
  selectFile(newFileObj.id)
}

const selectFile = (fileId) => {
  const file = files.value.find(f => f.id === fileId)
  if (file) {
    currentFile.value = file
    selectedLanguage.value = file.language
    updateEditorContent(file.content)
  }
}

const closeFile = (fileId) => {
  const index = files.value.findIndex(f => f.id === fileId)
  if (index !== -1) {
    files.value.splice(index, 1)
    if (currentFile.value?.id === fileId) {
      if (files.value.length > 0) {
        selectFile(files.value[0].id)
      } else {
        currentFile.value = null
        newFile()
      }
    }
  }
}

const updateCurrentFileLanguage = () => {
  if (currentFile.value) {
    currentFile.value.language = selectedLanguage.value
    const ext = getFileExtension(selectedLanguage.value)
    if (!currentFile.value.name.endsWith(`.${ext}`)) {
      currentFile.value.name = currentFile.value.name.split('.')[0] + `.${ext}`
    }
    updateEditor()
  }
}

const saveFile = () => {
  if (!currentFile.value) return
  
  const code = editor.state.doc.toString()
  currentFile.value.content = code
  currentFile.value.modified = false
  
  // ذخیره در localStorage
  localStorage.setItem('editor_files', JSON.stringify(files.value))
  
  output.value = '<span style="color: green;">✅ فایل با موفقیت ذخیره شد</span>'
  setTimeout(() => {
    if (output.value.includes('ذخیره شد')) {
      output.value = ''
    }
  }, 2000)
}

const downloadFile = () => {
  if (!currentFile.value) return
  
  const code = editor.state.doc.toString()
  const blob = new Blob([code], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = currentFile.value.name
  a.click()
  URL.revokeObjectURL(url)
}

const updateEditorContent = (content) => {
  if (editor) {
    editor.dispatch({
      changes: {
        from: 0,
        to: editor.state.doc.length,
        insert: content
      }
    })
  }
}

const createEditor = () => {
  if (editor) {
    editor.destroy()
  }

  const content = currentFile.value?.content || getDefaultCode(selectedLanguage.value)

  const state = EditorState.create({
    doc: content,
    extensions: [
      languageExtensions[selectedLanguage.value],
      oneDark,
      autocompletion(),
      EditorView.updateListener.of((update) => {
        if (update.docChanged && currentFile.value) {
          currentFile.value.content = editor.state.doc.toString()
          currentFile.value.modified = true
        }
      }),
      EditorView.lineWrapping
    ]
  })

  editor = new EditorView({
    state,
    parent: editorRef.value
  })
}

const updateEditor = () => {
  if (!editor) return
  
  const content = currentFile.value?.content || getDefaultCode(selectedLanguage.value)
  
  editor.dispatch({
    effects: [
      EditorState.transaction.of({
        changes: {
          from: 0,
          to: editor.state.doc.length,
          insert: content
        }
      })
    ]
  })
  
  // Update language extension
  const newState = EditorState.create({
    doc: content,
    extensions: [
      languageExtensions[selectedLanguage.value],
      oneDark,
      autocompletion(),
      EditorView.updateListener.of((update) => {
        if (update.docChanged && currentFile.value) {
          currentFile.value.content = editor.state.doc.toString()
          currentFile.value.modified = true
        }
      }),
      EditorView.lineWrapping
    ]
  })
  
  editor.setState(newState)
}

const formatCode = () => {
  // Basic formatting - در نسخه واقعی می‌توان از prettier استفاده کرد
  if (selectedLanguage.value === 'json') {
    try {
      const code = editor.state.doc.toString()
      const formatted = JSON.stringify(JSON.parse(code), null, 2)
      updateEditorContent(formatted)
    } catch (e) {
      output.value = '<span style="color: red;">خطا در فرمت کردن JSON</span>'
    }
  }
}

// بارگذاری Pyodide برای اجرای Python
const loadPyodide = async () => {
  if (pyodide) return pyodide
  if (pyodideLoading) {
    // صبر کردن تا بارگذاری تمام شود
    while (pyodideLoading) {
      await new Promise(resolve => setTimeout(resolve, 100))
    }
    return pyodide
  }
  
  pyodideLoading = true
  try {
    // استفاده از Pyodide از CDN
    if (typeof window.loadPyodide === 'undefined') {
      // بارگذاری اسکریپت Pyodide
      await new Promise((resolve, reject) => {
        const script = document.createElement('script')
        script.src = 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js'
        script.onload = resolve
        script.onerror = reject
        document.head.appendChild(script)
      })
    }
    
    // @ts-ignore
    if (window.loadPyodide) {
      // @ts-ignore
      pyodide = await window.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/'
      })
      pyodideLoading = false
      return pyodide
    } else {
      throw new Error('Pyodide not loaded')
    }
  } catch (error) {
    console.error('Error loading Pyodide:', error)
    pyodideLoading = false
    return null
  }
}

const runCode = async () => {
  if (!editor) return
  
  const code = editor.state.doc.toString()
  output.value = ''
  isRunning.value = true
  executionTime.value = null
  const startTime = performance.now()
  
  try {
    if (selectedLanguage.value === 'javascript') {
      const originalLog = console.log
      const originalError = console.error
      const originalWarn = console.warn
      let logs = []
      
      console.log = (...args) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '))
      }
      
      console.error = (...args) => {
        logs.push(`<span style="color: #ef4444;">❌ خطا: ${args.map(arg => String(arg)).join(' ')}</span>`)
      }
      
      console.warn = (...args) => {
        logs.push(`<span style="color: #f59e0b;">⚠️ هشدار: ${args.map(arg => String(arg)).join(' ')}</span>`)
      }
      
      const func = new Function(code)
      func()
      
      console.log = originalLog
      console.error = originalError
      console.warn = originalWarn
      
      output.value = logs.length > 0 ? logs.join('<br>') : '<span style="color: #10b981;">✅ کد با موفقیت اجرا شد</span>'
      
    } else if (selectedLanguage.value === 'python') {
      // استفاده از Pyodide برای اجرای Python
      if (!pyodide) {
        output.value = '<span style="color: #f59e0b;">⏳ در حال بارگذاری Python Runtime (Pyodide)... این ممکن است چند ثانیه طول بکشد.</span>'
        const loadedPyodide = await loadPyodide()
        if (!loadedPyodide) {
          output.value = '<span style="color: #ef4444;">❌ خطا در بارگذاری Python. لطفاً اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید.<br><br>راه حل: از یک API سمت سرور برای اجرای Python استفاده کنید.</span>'
          isRunning.value = false
          return
        }
        pyodide = loadedPyodide
      }
      
      try {
        // Capture stdout
        pyodide.runPython(`
import sys
from io import StringIO
_stdout = StringIO()
_stderr = StringIO()
sys.stdout = _stdout
sys.stderr = _stderr
`)
        
        pyodide.runPython(code)
        
        const stdout = pyodide.runPython('_stdout.getvalue()')
        const stderr = pyodide.runPython('_stderr.getvalue()')
        
        if (stderr && stderr.trim()) {
          output.value = `<span style="color: #ef4444;">❌ خطا:<br><pre style="color: #ef4444; white-space: pre-wrap;">${stderr.replace(/\n/g, '<br>')}</pre></span>`
        } else {
          const outputText = stdout ? stdout.trim() : ''
          output.value = outputText 
            ? `<pre style="color: #10b981; white-space: pre-wrap;">${outputText.replace(/\n/g, '<br>')}</pre>` 
            : '<span style="color: #10b981;">✅ کد با موفقیت اجرا شد (خروجی خالی)</span>'
        }
      } catch (error) {
        output.value = `<span style="color: #ef4444;">❌ خطا: ${error.message}<br><pre style="color: #ef4444; white-space: pre-wrap;">${error.toString()}</pre></span>`
      }
      
    } else if (selectedLanguage.value === 'html') {
      const iframe = document.createElement('iframe')
      iframe.srcdoc = code
      iframe.style.width = '100%'
      iframe.style.height = '500px'
      iframe.style.border = 'none'
      iframe.style.background = 'white'
      output.value = `<div>${iframe.outerHTML}</div>`
      
    } else if (selectedLanguage.value === 'css') {
      output.value = '<span style="color: #f59e0b;">⚠️ برای نمایش CSS نیاز به HTML است. از تب HTML استفاده کنید.</span>'
      
    } else if (selectedLanguage.value === 'java') {
      output.value = '<span style="color: #f59e0b;">⚠️ اجرای Java نیاز به کامپایلر دارد. در نسخه واقعی از API سمت سرور استفاده می‌شود.<br><br>کد شما:<br><pre style="color: #10b981; white-space: pre-wrap;">' + code + '</pre></span>'
      
    } else if (selectedLanguage.value === 'cpp') {
      output.value = '<span style="color: #f59e0b;">⚠️ اجرای C++ نیاز به کامپایلر دارد. در نسخه واقعی از API سمت سرور استفاده می‌شود.<br><br>کد شما:<br><pre style="color: #10b981; white-space: pre-wrap;">' + code + '</pre></span>'
      
    } else if (selectedLanguage.value === 'php') {
      output.value = '<span style="color: #f59e0b;">⚠️ اجرای PHP نیاز به سرور PHP دارد. در نسخه واقعی از API سمت سرور استفاده می‌شود.<br><br>کد شما:<br><pre style="color: #10b981; white-space: pre-wrap;">' + code + '</pre></span>'
      
    } else if (selectedLanguage.value === 'sql') {
      output.value = '<span style="color: #f59e0b;">⚠️ اجرای SQL نیاز به اتصال به پایگاه داده دارد. در نسخه واقعی از API سمت سرور استفاده می‌شود.<br><br>Query شما:<br><pre style="color: #10b981; white-space: pre-wrap;">' + code + '</pre></span>'
      
    } else if (selectedLanguage.value === 'json') {
      try {
        JSON.parse(code)
        output.value = '<span style="color: #10b981;">✅ JSON معتبر است</span>'
      } catch (error) {
        output.value = `<span style="color: #ef4444;">❌ خطا در JSON: ${error.message}</span>`
      }
    }
    
    executionTime.value = Math.round(performance.now() - startTime)
    
  } catch (error) {
    output.value = `<span style="color: #ef4444;">❌ خطا: ${error.message}</span>`
  } finally {
    isRunning.value = false
  }
}

const clearOutput = () => {
  output.value = ''
  executionTime.value = null
}

watch(selectedLanguage, () => {
  if (editor) {
    updateEditor()
  }
})

onMounted(async () => {
  // بارگذاری فایل‌های ذخیره شده
  const savedFiles = localStorage.getItem('editor_files')
  if (savedFiles) {
    try {
      files.value = JSON.parse(savedFiles)
      if (files.value.length > 0) {
        selectFile(files.value[0].id)
      }
    } catch (e) {
      console.error('Error loading saved files:', e)
    }
  }
  
  // اگر فایلی وجود ندارد، یک فایل جدید ایجاد کن
  if (files.value.length === 0) {
    newFile()
  }
  
  await nextTick()
  createEditor()
})

onBeforeUnmount(() => {
  if (editor) {
    editor.destroy()
  }
})
</script>

<style scoped>
.advanced-editor-container {
  direction: ltr;
}

.code-editor-wrapper {
  min-height: 500px;
  font-size: 14px;
}

:deep(.cm-editor) {
  height: 100%;
  min-height: 500px;
}

:deep(.cm-scroller) {
  font-family: 'Courier New', 'Consolas', monospace;
}

:deep(.cm-focused) {
  outline: none;
}

.output-panel {
  direction: ltr;
  text-align: left;
}

.output-panel :deep(iframe) {
  width: 100%;
  height: 500px;
  border: none;
}
</style>

