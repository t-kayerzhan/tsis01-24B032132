// Tanzilya's Block World — translation dictionary (KK, RU, EN).
// All visitor-facing text lives here; app.js applies it to the DOM.

const T = {
  "kk": {
    "meta": {
      "title": "Танзыланың Блок Әлемі | Tanzilya Kayerzhan",
      "description": "Танзыла Кайыржан — ақпараттық жүйелер студентінің интерактивті портфолиосы."
    },
    "nav": {
      "menu": "Мәзір",
      "menuClose": "Жабу",
      "skip": "Негізгі мазмұнға өту",
      "links": {
        "intro": "Бастау нүктесі",
        "education": "Академия",
        "subjects": "Дағдылар инвентары",
        "activities": "Шытырман оқиғалар күнделігі",
        "projects": "Сандық қораптар",
        "plans": "Келесі саяхат",
        "contact": "Байланыс",
        "privacy": "Әлем ережелері"
      },
      "aria": "Негізгі навигация"
    },
    "lang": {
      "aria": "Тілді таңдау",
      "kk": "Қазақша",
      "ru": "Русский",
      "en": "English"
    },
    "sections": {
      "intro": {
        "heading": "Бастау нүктесі",
        "subtitle": "Сәлеметсіз бе, мен — Танзыла!",
        "name": "Танзыла Кайыржан",
        "role": "Ақпараттық жүйелер студенті",
        "location": "Алматы, Қазақстан",
        "university": "ҚазБТУ (Қазақ-Британ техникалық университеті)",
        "text": "Мен ҚазБТУ-да «Ақпараттық жүйелер» мамандығы бойынша оқимын және 2028 жылдың маусымында білім алуды аяқтаймын. Мен код жазуды, жаңа технологияларды үйренуді және өз идеяларымды жұмыс істейтін жобаларға айналдыруды жақсы көремін.",
        "welcome": "Блок әлеміме қош келдіңіз! Көгалда серуендеңіз және менің жұмысыммен танысыңыз.",
        "scroll": "Төмен қарай жүре беріңіз",
        "heroAlt": "Көгалдалған блок әлемі: аспан, ағаштар және ағаш тақта"
      },
      "education": {
        "heading": "Академия",
        "subtitle": "Білім жолым",
        "uniTitle": "Қазақ-Британ техникалық университеті",
        "uniDegree": "Бакалавр — Ақпараттық жүйелер",
        "uniGrad": "Бітіру жылы: маусым 2028",
        "uniText": "Қазіргі уақытта Ақпараттық жүйелер бағдарламасында бақалавр дәрежесіне оқимын.",
        "schoolTitle": "№24 мектеп",
        "schoolText": "Алматы қаласындағы №24 мектепті аяқтадым."
      },
      "subjects": {
        "heading": "Дағдылар инвентары",
        "subtitle": "Мен не оқыдым және немен жұмыс істеймін",
        "skillsTitle": "Техникалық дағдылар",
        "langsTitle": "Бағдарламалау тілдері",
        "webTitle": "Веб және мобильді",
        "dataTitle": "Деректер және аналитика",
        "toolsTitle": "Құралдар",
        "subjectsTitle": "Таңдаулы пәндер",
        "skills": {
          "langs": ["Java", "Python", "C++", "Dart", "JavaScript", "TypeScript"],
          "web": ["Flutter", "Angular", "React", "HTML", "CSS"],
          "data": ["SQL", "PostgreSQL", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
          "tools": ["Git", "GitHub", "Excel", "Django", "Django REST Framework"]
        },
        "subjectsList": [
          "Бағдарламалық қамтамасыз етуді жобалау",
          "Веб-әзірлеу",
          "Объектіге бағытталған бағдарламалау",
          "Деректер қорлары жүйелері",
          "Flutter-мен мобильді қосымшаларды әзірлеу",
          "Машиналық оқыту",
          "Компьютерлік архитектура",
          "Киберқауіпсіздік",
          "Ақпараттық жүйелер үшін бизнес негіздері"
        ]
      },
      "activities": {
        "heading": "Шытырман оқиғалар күнделігі",
        "subtitle": "Оқу, сурет салу және жаңа тәжірибе",
        "interestsTitle": "Қызығушылықтарым",
        "interests": ["Оқу", "Сурет салу", "Мұз конькилері", "Математика", "Аттракциондар"],
        "experienceTitle": "Тәжірибем",
        "experience": "Тұтынушыларға қызмет көрсету, математикадан репетиторлық және студенттерді қолдау салаларында жұмыс істедім."
      },
      "projects": {
        "heading": "Сандық қораптар",
        "subtitle": "Менің жобаларыма көз жүгіртіңіз",
        "openLabel": "ашу",
        "visitLabel": "Көру",
        "items": [
          {
            "name": "LitBook",
            "type": "Flutter қосымшасы",
            "desc": "Жеке оқу кітапханасын ұйымдастыруға және оқу барысын бақылауға арналған Flutter қосымшасы.",
            "role": "",
            "link": "https://github.com/t-kayerzhan/litbook",
            "linkLabel": "Басты код"
          },
          {
            "name": "Smart Campus",
            "type": "React / TypeScript",
            "desc": "Бөлмелердің бос тұрғанын тексеретін, бөлме сүзгілері мен брондау қақтығыстарын тексетін жеке жоба.",
            "role": "",
            "link": "https://t-kayerzhan-pr11-imp-epnc.bolt.host",
            "linkLabel": "Демо"
          },
          {
            "name": "PawMatch",
            "type": "Angular + Django REST Framework",
            "desc": "Жануарларды босатын үйге берудің командалық платформасы.",
            "role": "Мен үлесім: фронтенд, маршрутизация, аутентификация және API интеграциясы, сондай-ақ бэкендке үлес.",
            "link": "https://github.com/keneskhqn/Web-Dev-Project",
            "linkLabel": "Басты код"
          },
          {
            "name": "University Management System",
            "type": "Java командасы",
            "desc": "Рөлдік функцияналары, курсқа тіркелу және академиялық жазбалары бар Java жобасы.",
            "role": "Мен әзірлеуге жетекшілік еттім және UML мен жобалау үлгілеріне үлес қостым.",
            "link": "https://github.com/t-kayerzhan/uni_system",
            "linkLabel": "Басты код"
          },
          {
            "name": "Diabetes Prediction",
            "type": "Машиналық оқыту",
            "desc": "Командалық машиналық оқыту жобасы. Медициналық болжам қызметі ұсынылмайды.",
            "role": "Менің рөлім: зерттеушілік деректер талдауы, белгілерді инженерлеу және модель бағалауына үлес.",
            "link": "",
            "linkLabel": ""
          }
        ]
      },
      "plans": {
        "heading": "Келесі саяхат",
        "subtitle": "Менің кәсіби мақсаттарым",
        "text": "Бағдарламалық қамтамасыз етуді әзірлеу, бэкенд/фуллстек инженериясы және деректер саласындағы рөлдерді зерттегім келеді.",
        "internship": "Келесі қадамым — IT-практика алу.",
        "cta": "GitHub профилімді көріңіз"
      },
      "contact": {
        "heading": "Байланыс",
        "subtitle": "Хабарласыңыз",
        "text": "Менмен байланысқыңыз келсе, GitHub парақшама кіріңіз.",
        "githubLabel": "github.com/t-kayerzhan",
        "githubAlt": "GitHub профилім"
      },
      "privacy": {
        "heading": "Әлем ережелері",
        "subtitle": "Құпиялық туралы мәлімдеме",
        "items": [
          "Портфолио тіркелуді немесе формалар арқылы жеке деректерді жинамайды.",
          "Тіл таңдауы localStorage арқылы сіздің браузеріңізде сақталуы мүмкін. Оны браузер параметрлері арқылы өшіруге болады.",
          "Сыртқы вебсайттардың өз құпиялық саясаттары бар.",
          "Хостинг провайдері өз саясатына сәйкес стандартты техникалық журналдарды өңдеуі мүмкін."
        ]
      },
      "footer": {
        "made": "Танзыла Кайыржан жасаған",
        "year": "2026"
      }
    }
  },
  "ru": {
    "meta": {
      "title": "Мир Блоков Танзили | Tanzilya Kayerzhan",
      "description": "Танзила Кайыржан — интерактивное портфолио студентки информационных систем."
    },
    "nav": {
      "menu": "Меню",
      "menuClose": "Закрыть",
      "skip": "Перейти к основному содержимому",
      "links": {
        "intro": "Точка появления",
        "education": "Академия",
        "subjects": "Инвентарь навыков",
        "activities": "Журнал приключений",
        "projects": "Сундуки квестов",
        "plans": "Следующий квест",
        "contact": "Контакты",
        "privacy": "Правила мира"
      },
      "aria": "Основная навигация"
    },
    "lang": {
      "aria": "Выбор языка",
      "kk": "Қазақша",
      "ru": "Русский",
      "en": "English"
    },
    "sections": {
      "intro": {
        "heading": "Точка появления",
        "subtitle": "Здравствуйте, я Танзила!",
        "name": "Танзила Кайыржан",
        "role": "Студентка информационных систем",
        "location": "Алматы, Казахстан",
        "university": "КБТУ (Казахстанско-Британский технический университет)",
        "text": "Я учусь в КБТУ по специальности «Информационные системы» и окончу университет в июне 2028 года. Я люблю писать код, изучать новые технологии и превращать свои идеи в работающие проекты.",
        "welcome": "Добро пожаловать в мой мир блоков! Прогуляйтесь по лугам и посмотрите мои работы.",
        "scroll": "Продолжайте идти вниз",
        "heroAlt": "Блочный мир с лугами: небо, деревья и деревянная табличка"
      },
      "education": {
        "heading": "Академия",
        "subtitle": "Мой образовательный путь",
        "uniTitle": "Казахстанско-Британский технический университет",
        "uniDegree": "Бакалавр — Информационные системы",
        "uniGrad": "Год окончания: июнь 2028",
        "uniText": "В настоящее время учусь на бакалавриате по программе «Информационные системы».",
        "schoolTitle": "Школа № 24",
        "schoolText": "Окончила школу № 24 в Алматы."
      },
      "subjects": {
        "heading": "Инвентарь навыков",
        "subtitle": "Что я изучала и с чем работаю",
        "skillsTitle": "Технические навыки",
        "langsTitle": "Языки программирования",
        "webTitle": "Веб и мобильная разработка",
        "dataTitle": "Данные и аналитика",
        "toolsTitle": "Инструменты",
        "subjectsTitle": "Избранные предметы",
        "skills": {
          "langs": ["Java", "Python", "C++", "Dart", "JavaScript", "TypeScript"],
          "web": ["Flutter", "Angular", "React", "HTML", "CSS"],
          "data": ["SQL", "PostgreSQL", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
          "tools": ["Git", "GitHub", "Excel", "Django", "Django REST Framework"]
        },
        "subjectsList": [
          "Программная инженерия",
          "Веб-разработка",
          "Объектно-ориентированное программирование",
          "Базы данных",
          "Разработка мобильных приложений с Flutter",
          "Машинное обучение",
          "Архитектура компьютера",
          "Кибербезопасность",
          "Основы бизнеса для информационных систем"
        ]
      },
      "activities": {
        "heading": "Журнал приключений",
        "subtitle": "Чтение, рисование и новый опыт",
        "interestsTitle": "Мои интересы",
        "interests": ["Чтение", "Рисование", "Катание на коньках", "Математика", "Аттракционы"],
        "experienceTitle": "Мой опыт",
        "experience": "Работала в сфере обслуживания клиентов, репетиторством по математике и поддержкой студентов."
      },
      "projects": {
        "heading": "Сундуки квестов",
        "subtitle": "Взгляните на мои проекты",
        "openLabel": "открыть",
        "visitLabel": "Посмотреть",
        "items": [
          {
            "name": "LitBook",
            "type": "Flutter-приложение",
            "desc": "Flutter-приложение для организации личной библиотеки и отслеживания прогресса чтения.",
            "role": "",
            "link": "https://github.com/t-kayerzhan/litbook",
            "linkLabel": "Исходный код"
          },
          {
            "name": "Smart Campus",
            "type": "React / TypeScript",
            "desc": "Индивидуальный проект — проверка доступности аудиторий с фильтрами по комнатам и проверкой конфликтов бронирования.",
            "role": "",
            "link": "https://t-kayerzhan-pr11-imp-epnc.bolt.host",
            "linkLabel": "Демо"
          },
          {
            "name": "PawMatch",
            "type": "Angular + Django REST Framework",
            "desc": "Командная платформа для пристройства животных.",
            "role": "Мой вклад: фронтенд, маршрутизация, аутентификация и интеграция API, а также вклад в бэкенд.",
            "link": "https://github.com/keneskhqn/Web-Dev-Project",
            "linkLabel": "Исходный код"
          },
          {
            "name": "University Management System",
            "type": "Java, командный проект",
            "desc": "Командный проект на Java с ролевым функционалом, регистрацией на курсы и академическими записями.",
            "role": "Я руководила разработкой и внесла вклад в UML и паттерны проектирования.",
            "link": "https://github.com/t-kayerzhan/uni_system",
            "linkLabel": "Исходный код"
          },
          {
            "name": "Diabetes Prediction",
            "type": "Машинное обучение",
            "desc": "Командный проект по машинному обучению. Медицинский сервис предсказания не предоставляется.",
            "role": "Моя роль: исследовательский анализ данных, конструирование признаков и вклад в оценку моделей.",
            "link": "",
            "linkLabel": ""
          }
        ]
      },
      "plans": {
        "heading": "Следующий квест",
        "subtitle": "Мои профессиональные цели",
        "text": "Хочу изучить разработку программного обеспечения, backend/full-stack инженерию и роли, связанные с данными.",
        "internship": "Мой следующий шаг — получить IT-стажировку.",
        "cta": "Посмотреть мой GitHub"
      },
      "contact": {
        "heading": "Контакты",
        "subtitle": "Свяжитесь со мной",
        "text": "Если хотите связаться со мной, посетите мой профиль на GitHub.",
        "githubLabel": "github.com/t-kayerzhan",
        "githubAlt": "Мой профиль на GitHub"
      },
      "privacy": {
        "heading": "Правила мира",
        "subtitle": "Заявление о конфиденциальности",
        "items": [
          "Портфолио не требует регистрации и не собирает личные данные через формы.",
          "Выбранный язык может храниться в вашем браузере через localStorage. Его можно очистить в настройках браузера.",
          "Внешние сайты имеют собственные политики конфиденциальности.",
          "Хостинг-провайдер может обрабатывать стандартные технические журналы согласно своей политике."
        ]
      },
      "footer": {
        "made": "Сделано Танзилой Кайыржан",
        "year": "2026"
      }
    }
  },
  "en": {
    "meta": {
      "title": "Tanzilya's Block World | Tanzilya Kayerzhan",
      "description": "Interactive block-world portfolio of Tanzilya Kayerzhan, Information Systems student."
    },
    "nav": {
      "menu": "Menu",
      "menuClose": "Close",
      "skip": "Skip to main content",
      "links": {
        "intro": "Spawn Point",
        "education": "Academy",
        "subjects": "Skill Inventory",
        "activities": "Adventure Log",
        "projects": "Quest Chests",
        "plans": "Next Quest",
        "contact": "Contact",
        "privacy": "World Rules"
      },
      "aria": "Main navigation"
    },
    "lang": {
      "aria": "Language selection",
      "kk": "Қазақша",
      "ru": "Русский",
      "en": "English"
    },
    "sections": {
      "intro": {
        "heading": "Spawn Point",
        "subtitle": "Hello, I am Tanzilya!",
        "name": "Tanzilya Kayerzhan",
        "role": "Information Systems student",
        "location": "Almaty, Kazakhstan",
        "university": "KBTU (Kazakh-British Technical University)",
        "text": "I study Information Systems at KBTU and will graduate in June 2028. I love writing code, learning new technologies and turning my ideas into working projects.",
        "welcome": "Welcome to my block world! Walk through the grasslands and explore my work.",
        "scroll": "Keep walking down",
        "heroAlt": "Grassy block world with sky, trees and a wooden sign"
      },
      "education": {
        "heading": "Academy",
        "subtitle": "My educational journey",
        "uniTitle": "Kazakh-British Technical University",
        "uniDegree": "Bachelor — Information Systems",
        "uniGrad": "Expected graduation: June 2028",
        "uniText": "Currently pursuing a bachelor degree in Information Systems.",
        "schoolTitle": "School No. 24",
        "schoolText": "Completed secondary education at School No. 24 in Almaty."
      },
      "subjects": {
        "heading": "Skill Inventory",
        "subtitle": "What I studied and what I work with",
        "skillsTitle": "Technical skills",
        "langsTitle": "Programming languages",
        "webTitle": "Web & mobile",
        "dataTitle": "Data & analytics",
        "toolsTitle": "Tools",
        "subjectsTitle": "Selected subjects",
        "skills": {
          "langs": ["Java", "Python", "C++", "Dart", "JavaScript", "TypeScript"],
          "web": ["Flutter", "Angular", "React", "HTML", "CSS"],
          "data": ["SQL", "PostgreSQL", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
          "tools": ["Git", "GitHub", "Excel", "Django", "Django REST Framework"]
        },
        "subjectsList": [
          "Software Engineering",
          "Web Development",
          "Object-Oriented Programming",
          "Database Systems",
          "Mobile Application Development with Flutter",
          "Machine Learning",
          "Computer Architecture",
          "Cybersecurity",
          "Fundamentals of Business for Information Systems"
        ]
      },
      "activities": {
        "heading": "Adventure Log",
        "subtitle": "Reading, drawing and new experiences",
        "interestsTitle": "My interests",
        "interests": ["Reading", "Drawing", "Ice skating", "Mathematics", "Amusement rides"],
        "experienceTitle": "My experience",
        "experience": "Worked in customer service, mathematics tutoring and student support."
      },
      "projects": {
        "heading": "Quest Chests",
        "subtitle": "Take a look at my projects",
        "openLabel": "open",
        "visitLabel": "View",
        "items": [
          {
            "name": "LitBook",
            "type": "Flutter app",
            "desc": "Flutter application for organizing a personal reading library and tracking reading progress.",
            "role": "",
            "link": "https://github.com/t-kayerzhan/litbook",
            "linkLabel": "Source code"
          },
          {
            "name": "Smart Campus",
            "type": "React / TypeScript",
            "desc": "Individual room availability checker with room filters and booking-conflict validation.",
            "role": "",
            "link": "https://t-kayerzhan-pr11-imp-epnc.bolt.host",
            "linkLabel": "Demo"
          },
          {
            "name": "PawMatch",
            "type": "Angular + Django REST Framework",
            "desc": "Team animal adoption platform.",
            "role": "My contribution: frontend, routing, authentication and API integration, with backend contributions.",
            "link": "https://github.com/keneskhqn/Web-Dev-Project",
            "linkLabel": "Source code"
          },
          {
            "name": "University Management System",
            "type": "Java team project",
            "desc": "Java team project with role-based functionality, course registration and academic records.",
            "role": "I led development and contributed to UML and design patterns.",
            "link": "https://github.com/t-kayerzhan/uni_system",
            "linkLabel": "Source code"
          },
          {
            "name": "Diabetes Prediction",
            "type": "Machine learning",
            "desc": "Team machine learning project. No medical prediction service is provided.",
            "role": "My role: exploratory data analysis, feature engineering and contributions to model evaluation.",
            "link": "",
            "linkLabel": ""
          }
        ]
      },
      "plans": {
        "heading": "Next Quest",
        "subtitle": "My professional goals",
        "text": "I want to explore software development, backend/full-stack engineering and data-related roles.",
        "internship": "My next step is to pursue an IT internship.",
        "cta": "View my GitHub"
      },
      "contact": {
        "heading": "Contact",
        "subtitle": "Get in touch",
        "text": "If you would like to reach out, visit my GitHub profile.",
        "githubLabel": "github.com/t-kayerzhan",
        "githubAlt": "My GitHub profile"
      },
      "privacy": {
        "heading": "World Rules",
        "subtitle": "Privacy statement",
        "items": [
          "The portfolio does not require registration or collect personal information through forms.",
          "Your selected language may be stored in your browser using localStorage. You can clear it in your browser settings.",
          "External websites have their own privacy policies.",
          "The hosting provider may process standard technical access logs under its own policy."
        ]
      },
      "footer": {
        "made": "Made by Tanzilya Kayerzhan",
        "year": "2026"
      }
    }
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = T;
}
