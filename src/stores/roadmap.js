import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useRoadmapStore = defineStore('roadmap', () => {
  const roadmaps = ref({
    html: {
      title: 'HTML',
      description: 'زبان نشانه‌گذاری استاندارد برای صفحات وب',
      icon: '🌐',
      color: 'green',
      steps: [
        {
          id: 1,
          title: 'مقدمه HTML',
          description: 'آشنایی با HTML و ساختار پایه',
          duration: '10 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>HTML چیست؟</h2>
            <p>HTML مخفف <strong>HyperText Markup Language</strong> است و زبان استاندارد برای ساخت صفحات وب می‌باشد.</p>
            
            <h3>ویژگی‌های HTML:</h3>
            <ul>
              <li>زبان نشانه‌گذاری برای ساخت صفحات وب</li>
              <li>ساده و یادگیری آسان</li>
              <li>پشتیبانی از تمام مرورگرها</li>
              <li>قابل استفاده با CSS و JavaScript</li>
            </ul>
            
            <h3>ساختار پایه HTML:</h3>
            <p>هر سند HTML باید با تگ <code>&lt;!DOCTYPE html&gt;</code> شروع شود و شامل تگ‌های اصلی باشد.</p>
          `,
          codeExample: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>صفحه من</title>
</head>
<body>
    <h1>سلام دنیا</h1>
    <p>این اولین صفحه HTML من است.</p>
</body>
</html>`,
          videoUrl: 'https://www.youtube.com/embed/UB1O30fR-EE',
          task: {
            description: 'یک صفحه HTML ساده بسازید',
            requirements: ['استفاده از DOCTYPE', 'تگ html', 'تگ head و body', 'یک تیتر h1', 'یک پاراگراف p']
          }
        },
        {
          id: 2,
          title: 'تگ‌های متنی',
          description: 'یادگیری تگ‌های متنی در HTML',
          duration: '15 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>تگ‌های متنی</h2>
            <p>HTML تگ‌های مختلفی برای نمایش و فرمت کردن متن دارد:</p>
            
            <h3>تیترها:</h3>
            <ul>
              <li><code>&lt;h1&gt;</code> تا <code>&lt;h6&gt;</code> برای تیترها</li>
              <li>h1 بزرگترین و h6 کوچکترین</li>
            </ul>
            
            <h3>فرمت متن:</h3>
            <ul>
              <li><code>&lt;strong&gt;</code> یا <code>&lt;b&gt;</code> برای متن پررنگ</li>
              <li><code>&lt;em&gt;</code> یا <code>&lt;i&gt;</code> برای متن ایتالیک</li>
              <li><code>&lt;u&gt;</code> برای متن زیرخط‌دار</li>
            </ul>
          `,
          codeExample: `<h1>تیتر اصلی</h1>
<h2>تیتر فرعی</h2>
<p>این یک <strong>متن پررنگ</strong> و <em>متن ایتالیک</em> است.</p>
<p>این یک <u>متن زیرخط‌دار</u> است.</p>`,
          videoUrl: 'https://www.youtube.com/embed/UB1O30fR-EE',
          task: {
            description: 'صفحه HTML با تگ‌های متنی مختلف بسازید',
            requirements: ['استفاده از h1 و h2', 'استفاده از strong', 'استفاده از em']
          }
        },
        {
          id: 3,
          title: 'لینک‌ها و تصاویر',
          description: 'اضافه کردن لینک و تصویر به صفحه',
          duration: '20 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>لینک‌ها</h2>
            <p>از تگ <code>&lt;a&gt;</code> برای ایجاد لینک استفاده می‌شود:</p>
            <pre>&lt;a href="https://example.com"&gt;متن لینک&lt;/a&gt;</pre>
            
            <h2>تصاویر</h2>
            <p>از تگ <code>&lt;img&gt;</code> برای نمایش تصویر استفاده می‌شود:</p>
            <pre>&lt;img src="image.jpg" alt="توضیح تصویر"&gt;</pre>
          `,
          codeExample: `<h1>لینک و تصویر</h1>
<a href="https://www.google.com">بازدید از گوگل</a>
<br><br>
<img src="https://via.placeholder.com/300" alt="تصویر نمونه">`,
          videoUrl: 'https://www.youtube.com/embed/UB1O30fR-EE',
          task: {
            description: 'صفحه HTML با لینک و تصویر بسازید',
            requirements: ['استفاده از تگ a', 'استفاده از تگ img', 'اضافه کردن alt برای تصویر']
          }
        },
        {
          id: 4,
          title: 'لیست‌ها',
          description: 'یادگیری لیست‌های مرتب و نامرتب',
          duration: '15 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>لیست‌ها در HTML</h2>
            <p>HTML دو نوع لیست دارد:</p>
            
            <h3>لیست نامرتب (Unordered List):</h3>
            <p>از تگ <code>&lt;ul&gt;</code> و <code>&lt;li&gt;</code> استفاده می‌شود</p>
            
            <h3>لیست مرتب (Ordered List):</h3>
            <p>از تگ <code>&lt;ol&gt;</code> و <code>&lt;li&gt;</code> استفاده می‌شود</p>
          `,
          codeExample: `<!-- لیست نامرتب -->
<ul>
    <li>آیتم 1</li>
    <li>آیتم 2</li>
    <li>آیتم 3</li>
</ul>

<!-- لیست مرتب -->
<ol>
    <li>اول</li>
    <li>دوم</li>
    <li>سوم</li>
</ol>`,
          videoUrl: 'https://www.youtube.com/embed/UB1O30fR-EE',
          task: {
            description: 'صفحه HTML با لیست مرتب و نامرتب بسازید',
            requirements: ['استفاده از ul', 'استفاده از ol', 'استفاده از li']
          }
        },
        {
          id: 5,
          title: 'جداول',
          description: 'یادگیری ساخت جداول در HTML',
          duration: '25 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>جداول در HTML</h2>
            <p>از تگ <code>&lt;table&gt;</code> برای ساخت جداول استفاده می‌شود:</p>
            <ul>
              <li><code>&lt;tr&gt;</code> برای ردیف</li>
              <li><code>&lt;td&gt;</code> برای سلول</li>
              <li><code>&lt;th&gt;</code> برای هدر</li>
            </ul>
          `,
          codeExample: `<table border="1">
    <tr>
        <th>نام</th>
        <th>سن</th>
    </tr>
    <tr>
        <td>علی</td>
        <td>25</td>
    </tr>
    <tr>
        <td>مریم</td>
        <td>30</td>
    </tr>
</table>`,
          videoUrl: 'https://www.youtube.com/embed/UB1O30fR-EE',
          task: {
            description: 'یک جدول HTML بسازید',
            requirements: ['استفاده از table', 'استفاده از tr', 'استفاده از td و th']
          }
        },
        {
          id: 6,
          title: 'فرم‌ها',
          description: 'یادگیری ساخت فرم در HTML',
          duration: '30 دقیقه',
          difficulty: 'متوسط',
          content: `
            <h2>فرم‌ها در HTML</h2>
            <p>از تگ <code>&lt;form&gt;</code> برای ساخت فرم استفاده می‌شود:</p>
            <ul>
              <li><code>&lt;input&gt;</code> برای ورودی</li>
              <li><code>&lt;textarea&gt;</code> برای متن چندخطی</li>
              <li><code>&lt;button&gt;</code> برای دکمه</li>
            </ul>
          `,
          codeExample: `<form>
    <label>نام:</label>
    <input type="text" name="name"><br><br>
    
    <label>ایمیل:</label>
    <input type="email" name="email"><br><br>
    
    <label>پیام:</label>
    <textarea name="message"></textarea><br><br>
    
    <button type="submit">ارسال</button>
</form>`,
          videoUrl: 'https://www.youtube.com/embed/UB1O30fR-EE',
          task: {
            description: 'یک فرم HTML با فیلدهای مختلف بسازید',
            requirements: ['استفاده از form', 'استفاده از input', 'استفاده از button']
          }
        },
        {
          id: 7,
          title: 'Div و Span',
          description: 'یادگیری تگ‌های div و span',
          duration: '15 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>Div و Span</h2>
            <p><code>&lt;div&gt;</code> یک بلوک است و <code>&lt;span&gt;</code> یک عنصر inline است.</p>
            <p>از این تگ‌ها برای گروه‌بندی و استایل‌دهی استفاده می‌شود.</p>
          `,
          codeExample: `<div style="background-color: lightblue; padding: 20px;">
    <h1>عنوان</h1>
    <p>این یک <span style="color: red;">متن قرمز</span> است.</p>
</div>`,
          videoUrl: 'https://www.youtube.com/embed/UB1O30fR-EE',
          task: {
            description: 'از div و span استفاده کنید',
            requirements: ['استفاده از div', 'استفاده از span']
          }
        },
        {
          id: 8,
          title: 'Semantic HTML',
          description: 'یادگیری تگ‌های معنایی',
          duration: '20 دقیقه',
          difficulty: 'متوسط',
          content: `
            <h2>Semantic HTML</h2>
            <p>تگ‌های معنایی معنی محتوا را مشخص می‌کنند:</p>
            <ul>
              <li><code>&lt;header&gt;</code> برای هدر</li>
              <li><code>&lt;nav&gt;</code> برای منو</li>
              <li><code>&lt;main&gt;</code> برای محتوای اصلی</li>
              <li><code>&lt;footer&gt;</code> برای فوتر</li>
            </ul>
          `,
          codeExample: `<header>
    <h1>عنوان سایت</h1>
</header>
<nav>
    <a href="#">خانه</a>
    <a href="#">درباره</a>
</nav>
<main>
    <article>
        <h2>مقاله</h2>
        <p>محتوا...</p>
    </article>
</main>
<footer>
    <p>کپی رایت</p>
</footer>`,
          videoUrl: 'https://www.youtube.com/embed/UB1O30fR-EE',
          task: {
            description: 'صفحه HTML با تگ‌های معنایی بسازید',
            requirements: ['استفاده از header', 'استفاده از nav', 'استفاده از main', 'استفاده از footer']
          }
        }
      ]
    },
    python: {
      title: 'Python',
      description: 'زبان برنامه‌نویسی قدرتمند و ساده',
      icon: '🐍',
      color: 'blue',
      steps: [
        {
          id: 1,
          title: 'مقدمه Python',
          description: 'آشنایی با Python و نصب',
          duration: '15 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>Python چیست؟</h2>
            <p>Python یک زبان برنامه‌نویسی سطح بالا، تفسیری و همه‌منظوره است.</p>
            
            <h3>ویژگی‌های Python:</h3>
            <ul>
              <li>ساده و خوانا</li>
              <li>متن باز و رایگان</li>
              <li>کتابخانه‌های فراوان</li>
              <li>مناسب برای مبتدیان</li>
            </ul>
          `,
          codeExample: `# اولین برنامه Python
print("سلام دنیا!")
print("خوش آمدید به Python")`,
          videoUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8',
          task: {
            description: 'برنامه Python بنویسید که نام شما را چاپ کند',
            requirements: ['استفاده از print', 'چاپ یک متن']
          }
        },
        {
          id: 2,
          title: 'متغیرها و انواع داده',
          description: 'یادگیری متغیرها در Python',
          duration: '20 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>متغیرها</h2>
            <p>در Python نیازی به تعریف نوع متغیر نیست:</p>
            <pre>name = "علی"
age = 25
price = 99.99</pre>
          `,
          codeExample: `# تعریف متغیرها
name = "علی"
age = 25
height = 175.5
is_student = True

print(f"نام: {name}")
print(f"سن: {age}")
print(f"قد: {height}")
print(f"دانشجو: {is_student}")`,
          videoUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8',
          task: {
            description: 'متغیرهای مختلف تعریف کنید و چاپ کنید',
            requirements: ['تعریف متغیر string', 'تعریف متغیر number', 'استفاده از print']
          }
        },
        {
          id: 3,
          title: 'عملگرها',
          description: 'یادگیری عملگرهای ریاضی و منطقی',
          duration: '20 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>عملگرها در Python</h2>
            <h3>عملگرهای ریاضی:</h3>
            <ul>
              <li>+ (جمع)</li>
              <li>- (تفریق)</li>
              <li>* (ضرب)</li>
              <li>/ (تقسیم)</li>
              <li>% (باقیمانده)</li>
            </ul>
          `,
          codeExample: `# عملگرهای ریاضی
a = 10
b = 3

print(f"جمع: {a + b}")
print(f"تفریق: {a - b}")
print(f"ضرب: {a * b}")
print(f"تقسیم: {a / b}")
print(f"باقیمانده: {a % b}")`,
          videoUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8',
          task: {
            description: 'از عملگرهای مختلف استفاده کنید',
            requirements: ['استفاده از +', 'استفاده از -', 'استفاده از *', 'استفاده از /']
          }
        },
        {
          id: 4,
          title: 'شرط‌ها (if/else)',
          description: 'یادگیری ساختارهای شرطی',
          duration: '25 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>شرط‌ها در Python</h2>
            <p>از if/elif/else برای تصمیم‌گیری استفاده می‌شود:</p>
          `,
          codeExample: `age = 20

if age >= 18:
    print("بزرگسال")
elif age >= 13:
    print("نوجوان")
else:
    print("کودک")`,
          videoUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8',
          task: {
            description: 'برنامه‌ای با شرط if/else بنویسید',
            requirements: ['استفاده از if', 'استفاده از else']
          }
        },
        {
          id: 5,
          title: 'حلقه‌ها',
          description: 'یادگیری حلقه for و while',
          duration: '25 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>حلقه‌ها در Python</h2>
            <p>از for و while برای تکرار استفاده می‌شود:</p>
          `,
          codeExample: `# حلقه for
for i in range(5):
    print(f"عدد: {i}")

# حلقه while
count = 0
while count < 5:
    print(f"شمارش: {count}")
    count += 1`,
          videoUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8',
          task: {
            description: 'از حلقه for استفاده کنید',
            requirements: ['استفاده از for', 'استفاده از range']
          }
        },
        {
          id: 6,
          title: 'لیست‌ها',
          description: 'یادگیری کار با لیست‌ها',
          duration: '30 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>لیست‌ها در Python</h2>
            <p>لیست‌ها برای ذخیره چند مقدار استفاده می‌شوند:</p>
          `,
          codeExample: `# تعریف لیست
fruits = ["سیب", "موز", "پرتقال"]

# اضافه کردن
fruits.append("انگور")

# دسترسی به عناصر
print(fruits[0])  # سیب

# حلقه روی لیست
for fruit in fruits:
    print(fruit)`,
          videoUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8',
          task: {
            description: 'با لیست‌ها کار کنید',
            requirements: ['تعریف لیست', 'اضافه کردن به لیست', 'دسترسی به عناصر']
          }
        },
        {
          id: 7,
          title: 'توابع',
          description: 'یادگیری تعریف و استفاده از توابع',
          duration: '30 دقیقه',
          difficulty: 'متوسط',
          content: `
            <h2>توابع در Python</h2>
            <p>از def برای تعریف تابع استفاده می‌شود:</p>
          `,
          codeExample: `# تعریف تابع
def greet(name):
    return f"سلام {name}"

# استفاده از تابع
result = greet("علی")
print(result)

# تابع با چند پارامتر
def add(a, b):
    return a + b

print(add(5, 3))`,
          videoUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8',
          task: {
            description: 'تابع تعریف کنید و استفاده کنید',
            requirements: ['تعریف تابع با def', 'استفاده از return', 'فراخوانی تابع']
          }
        }
      ]
    },
    javascript: {
      title: 'JavaScript',
      description: 'زبان برنامه‌نویسی وب',
      icon: '📜',
      color: 'yellow',
      steps: [
        {
          id: 1,
          title: 'مقدمه JavaScript',
          description: 'آشنایی با JavaScript',
          duration: '15 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>JavaScript چیست؟</h2>
            <p>JavaScript زبان برنامه‌نویسی برای وب است که صفحات را تعاملی می‌کند.</p>
          `,
          codeExample: `// اولین برنامه JavaScript
console.log("سلام دنیا!");

function greet(name) {
    return "سلام " + name;
}

console.log(greet("علی"));`,
          videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk',
          task: {
            description: 'تابع JavaScript بنویسید',
            requirements: ['تعریف function', 'استفاده از console.log']
          }
        },
        {
          id: 2,
          title: 'متغیرها و انواع داده',
          description: 'یادگیری متغیرها در JavaScript',
          duration: '20 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>متغیرها در JavaScript</h2>
            <p>از let، const و var برای تعریف متغیر استفاده می‌شود:</p>
            <ul>
              <li><code>let</code> برای متغیرهای قابل تغییر</li>
              <li><code>const</code> برای مقادیر ثابت</li>
              <li><code>var</code> (قدیمی، کمتر استفاده می‌شود)</li>
            </ul>
          `,
          codeExample: `// تعریف متغیرها
let name = "علی";
const age = 25;
let isStudent = true;

console.log(name);
console.log(age);
console.log(isStudent);`,
          videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk',
          task: {
            description: 'متغیرهای مختلف تعریف کنید',
            requirements: ['استفاده از let', 'استفاده از const', 'استفاده از console.log']
          }
        },
        {
          id: 3,
          title: 'عملگرها',
          description: 'یادگیری عملگرهای JavaScript',
          duration: '20 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>عملگرها</h2>
            <p>عملگرهای ریاضی، مقایسه‌ای و منطقی</p>
          `,
          codeExample: `let a = 10;
let b = 3;

console.log(a + b);  // جمع
console.log(a - b);  // تفریق
console.log(a * b);  // ضرب
console.log(a / b);  // تقسیم
console.log(a % b);  // باقیمانده

console.log(a > b);  // true
console.log(a === 10);  // true`,
          videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk',
          task: {
            description: 'از عملگرهای مختلف استفاده کنید',
            requirements: ['استفاده از عملگرهای ریاضی', 'استفاده از عملگرهای مقایسه']
          }
        },
        {
          id: 4,
          title: 'شرط‌ها',
          description: 'یادگیری if/else و switch',
          duration: '25 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>شرط‌ها</h2>
            <p>از if/else برای تصمیم‌گیری استفاده می‌شود</p>
          `,
          codeExample: `let age = 20;

if (age >= 18) {
    console.log("بزرگسال");
} else if (age >= 13) {
    console.log("نوجوان");
} else {
    console.log("کودک");
}

// Switch
let day = 1;
switch(day) {
    case 1:
        console.log("شنبه");
        break;
    case 2:
        console.log("یکشنبه");
        break;
    default:
        console.log("روز دیگر");
}`,
          videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk',
          task: {
            description: 'برنامه‌ای با شرط if/else بنویسید',
            requirements: ['استفاده از if', 'استفاده از else']
          }
        },
        {
          id: 5,
          title: 'حلقه‌ها',
          description: 'یادگیری for و while',
          duration: '25 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>حلقه‌ها</h2>
            <p>از for و while برای تکرار استفاده می‌شود</p>
          `,
          codeExample: `// حلقه for
for (let i = 0; i < 5; i++) {
    console.log(i);
}

// حلقه while
let count = 0;
while (count < 5) {
    console.log(count);
    count++;
}

// حلقه for...of
let fruits = ["سیب", "موز", "پرتقال"];
for (let fruit of fruits) {
    console.log(fruit);
}`,
          videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk',
          task: {
            description: 'از حلقه for استفاده کنید',
            requirements: ['استفاده از for', 'استفاده از while']
          }
        },
        {
          id: 6,
          title: 'آرایه‌ها',
          description: 'یادگیری کار با آرایه‌ها',
          duration: '30 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>آرایه‌ها</h2>
            <p>آرایه‌ها برای ذخیره چند مقدار استفاده می‌شوند</p>
          `,
          codeExample: `// تعریف آرایه
let fruits = ["سیب", "موز", "پرتقال"];

// اضافه کردن
fruits.push("انگور");

// دسترسی به عناصر
console.log(fruits[0]);  // سیب

// طول آرایه
console.log(fruits.length);

// حلقه روی آرایه
fruits.forEach(fruit => {
    console.log(fruit);
});`,
          videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk',
          task: {
            description: 'با آرایه‌ها کار کنید',
            requirements: ['تعریف آرایه', 'اضافه کردن به آرایه', 'استفاده از forEach']
          }
        },
        {
          id: 7,
          title: 'اشیا (Objects)',
          description: 'یادگیری کار با اشیا',
          duration: '30 دقیقه',
          difficulty: 'متوسط',
          content: `
            <h2>اشیا در JavaScript</h2>
            <p>اشیا برای ذخیره داده‌های ساختاریافته استفاده می‌شوند</p>
          `,
          codeExample: `// تعریف شی
let person = {
    name: "علی",
    age: 25,
    city: "تهران"
};

// دسترسی به ویژگی‌ها
console.log(person.name);
console.log(person["age"]);

// اضافه کردن ویژگی
person.email = "ali@example.com";

// حلقه روی شی
for (let key in person) {
    console.log(key + ": " + person[key]);
}`,
          videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk',
          task: {
            description: 'یک شی تعریف کنید و استفاده کنید',
            requirements: ['تعریف شی', 'دسترسی به ویژگی‌ها', 'اضافه کردن ویژگی']
          }
        },
        {
          id: 8,
          title: 'توابع پیشرفته',
          description: 'Arrow Functions و توابع پیشرفته',
          duration: '30 دقیقه',
          difficulty: 'متوسط',
          content: `
            <h2>توابع پیشرفته</h2>
            <p>Arrow Functions و توابع بازگشتی</p>
          `,
          codeExample: `// تابع معمولی
function add(a, b) {
    return a + b;
}

// Arrow Function
const multiply = (a, b) => a * b;

// تابع بازگشتی
function factorial(n) {
    if (n === 0) return 1;
    return n * factorial(n - 1);
}

console.log(add(2, 3));
console.log(multiply(4, 5));
console.log(factorial(5));`,
          videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk',
          task: {
            description: 'Arrow Function بنویسید',
            requirements: ['استفاده از Arrow Function', 'استفاده از return']
          }
        }
      ]
    },
    java: {
      title: 'Java',
      description: 'زبان برنامه‌نویسی شی‌گرا',
      icon: '☕',
      color: 'orange',
      steps: [
        {
          id: 1,
          title: 'مقدمه Java',
          description: 'آشنایی با Java',
          duration: '20 دقیقه',
          difficulty: 'متوسط',
          content: `
            <h2>Java چیست؟</h2>
            <p>Java یک زبان برنامه‌نویسی شی‌گرا و مستقل از پلتفرم است.</p>
          `,
          codeExample: `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("سلام دنیا!");
    }
}`,
          videoUrl: 'https://www.youtube.com/embed/eIrMbAQSU34',
          task: {
            description: 'برنامه Hello World در Java بنویسید',
            requirements: ['تعریف class', 'تعریف main method', 'استفاده از System.out.println']
          }
        }
      ]
    },
    cpp: {
      title: 'C++',
      description: 'زبان برنامه‌نویسی قدرتمند',
      icon: '⚡',
      color: 'blue',
      steps: [
        {
          id: 1,
          title: 'مقدمه C++',
          description: 'آشنایی با C++',
          duration: '20 دقیقه',
          difficulty: 'متوسط',
          content: `
            <h2>C++ چیست؟</h2>
            <p>C++ یک زبان برنامه‌نویسی قدرتمند و سریع است.</p>
          `,
          codeExample: `#include <iostream>
using namespace std;

int main() {
    cout << "سلام دنیا!" << endl;
    return 0;
}`,
          videoUrl: 'https://www.youtube.com/embed/vLnPwxZdW4Y',
          task: {
            description: 'برنامه Hello World در C++ بنویسید',
            requirements: ['include iostream', 'تعریف main', 'استفاده از cout']
          }
        }
      ]
    },
    php: {
      title: 'PHP',
      description: 'زبان برنامه‌نویسی سمت سرور',
      icon: '🐘',
      color: 'purple',
      steps: [
        {
          id: 1,
          title: 'مقدمه PHP',
          description: 'آشنایی با PHP',
          duration: '15 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>PHP چیست؟</h2>
            <p>PHP یک زبان برنامه‌نویسی سمت سرور برای توسعه وب است.</p>
          `,
          codeExample: `<?php
echo "سلام دنیا!";
echo "<br>";
$name = "علی";
echo "نام: " . $name;
?>`,
          videoUrl: 'https://www.youtube.com/embed/OK_JCtrrv-c',
          task: {
            description: 'برنامه PHP بنویسید',
            requirements: ['استفاده از echo', 'تعریف متغیر', 'چاپ متغیر']
          }
        }
      ]
    },
    sql: {
      title: 'SQL',
      description: 'زبان پرس‌وجوی پایگاه داده',
      icon: '🗄️',
      color: 'indigo',
      steps: [
        {
          id: 1,
          title: 'مقدمه SQL',
          description: 'آشنایی با SQL',
          duration: '15 دقیقه',
          difficulty: 'مبتدی',
          content: `
            <h2>SQL چیست؟</h2>
            <p>SQL زبان استاندارد برای کار با پایگاه داده است.</p>
          `,
          codeExample: `-- انتخاب تمام رکوردها
SELECT * FROM Customers;

-- انتخاب با شرط
SELECT * FROM Customers WHERE Country = 'Iran';

-- درج داده
INSERT INTO Customers (Name, Email) VALUES ('علی', 'ali@example.com');`,
          videoUrl: 'https://www.youtube.com/embed/HXV3zeQKqGY',
          task: {
            description: 'یک query SQL بنویسید',
            requirements: ['استفاده از SELECT', 'استفاده از WHERE']
          }
        }
      ]
    }
  })

  const getRoadmap = (language) => {
    return roadmaps.value[language] || null
  }

  const getAllRoadmaps = () => {
    return Object.values(roadmaps.value)
  }

  return {
    roadmaps,
    getRoadmap,
    getAllRoadmaps
  }
})

