// Tanzilya's Block World — translation dictionary (KK, RU, EN).
// All visitor-facing text lives here; app.js applies it to the DOM.

const T = {
  "kk": {
    "meta": {
      "title": "Танзиляның Блок Әлемі | Tanzilya Kayerzhan",
      "description": "Танзиля Қаержан — ақпараттық жүйелер студентінің интерактивті портфолиосы."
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
        "name": "Танзиля Қаержан",
        "role": "Ақпараттық жүйелер студенті",
        "location": "Алматы, Қазақстан",
        "university": "ҚБТУ (Қазақ-Британ техникалық университеті)",
        "text": "Мен ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша оқимын және 2028 жылдың маусымында білім алуды аяқтаймын. Мен код жазуды, жаңа технологияларды үйренуді және өз идеяларымды жұмыс істейтін жобаларға айналдыруды жақсы көремін.",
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
            "link": "https://pawmatch-pi.vercel.app/login",
            "linkLabel": "Демо"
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
          "Таңдалған тіл, тақырып (күн/түн) және қаралған бөлімдердің идентификаторлары браузерде localStorage арқылы сақталуы мүмкін. Басқа деректер сақталмайды. Оларды браузер баптауларынан (сайт деректері) өшіруге болады.",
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
        "name": "Танзиля Каержан",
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
            "link": "https://pawmatch-pi.vercel.app",
            "linkLabel": "Демо"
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
          "Выбранный язык, тема (день/ночь) и идентификаторы посещённых разделов могут храниться в вашем браузере через localStorage. Другие данные не сохраняются. Их можно удалить в настройках браузера (данные сайта).",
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
            "link": "https://pawmatch-pi.vercel.app",
            "linkLabel": "Demo"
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
          "Your selected language, theme (day/night) and visited section IDs may be stored in your browser using localStorage. No other data is stored. You can clear it in your browser settings (site data).",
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

// Iteration 2 UI strings (theme, progress, achievements, chests, intro).
const UI = {"en": {"day": "Day", "night": "Night", "theme": "Toggle day/night mode", "prog": "Exploration", "ach": "Achievement unlocked", "all": "World fully explored!", "open": "Open chest", "close": "Close chest", "skip": "Skip intro", "role": "My role", "tech": "Technologies", "intro": ["Generating terrain...", "Preparing inventory...", "Loading achievements...", "Opening adventure map...", "World ready!"]}, "ru": {"day": "День", "night": "Ночь", "theme": "Переключить день/ночь", "prog": "Исследование", "ach": "Достижение получено", "all": "Мир полностью исследован!", "open": "Открыть сундук", "close": "Закрыть сундук", "skip": "Пропустить заставку", "role": "Моя роль", "tech": "Технологии", "intro": ["Генерация местности...", "Подготовка инвентаря...", "Загрузка достижений...", "Открываем карту приключений...", "Мир готов!"]}, "kk": {"day": "Күн", "night": "Түн", "theme": "Күн/түн режимін ауыстыру", "prog": "Зерттеу", "ach": "Жетістік ашылды", "all": "Әлем толық зерттелді!", "open": "Сандықты ашу", "close": "Сандықты жабу", "skip": "Кіріспені өткізу", "role": "Менің рөлім", "tech": "Технологиялар", "intro": ["Жер бедері жасалуда...", "Инвентарь дайындалуда...", "Жетістіктер жүктелуде...", "Саяхат картасы ашылуда...", "Әлем дайын!"]}};

// Iteration 2.1: hero strings.
T.en.hero = {"explore": "Explore My World", "projects": "View Projects", "cap1": "hello from the forest", "cap2": "exploring new worlds", "alt1": "Profile photo of Tanzilya, first frame", "alt2": "Profile photo of Tanzilya, second frame", "slot": "Progress"};
T.ru.hero = {"explore": "Исследовать мой мир", "projects": "Смотреть проекты", "cap1": "привет из леса", "cap2": "в поиске новых миров", "alt1": "Фото Танзили, первая рамка", "alt2": "Фото Танзили, вторая рамка", "slot": "Прогресс"};
T.kk.hero = {"explore": "Менің әлемімді зерттеу", "projects": "Жобаларды көру", "cap1": "орманнан сәлем", "cap2": "жаңа әлемдерді зерттеп жүрмін", "alt1": "Танзыланың фотосы, бірінші жақтау", "alt2": "Танзыланың фотосы, екінші жақтау", "slot": "Прогресс"};

const EXTRA = {"en": {"distinction": "Altyn Belgi distinction", "library": "Knowledge Library", "memories": "Adventure Memories", "map": "Adventure Map", "mapHint": "Choose a landmark to explore. A check marks a visited location.", "close": "Close", "prev": "Previous", "next": "Next", "overview": "Overview", "topics": "Key topics", "practice": "Practical application", "reflection": "Learning goal", "skillHint": "Select a skill to inspect it.", "photo": "Open photo", "visited": "Visited", "unvisited": "Not visited", "courses": [["Building reliable software", "Requirements, design, testing, version control", "Plan features and verify acceptance criteria", "Connect design decisions with working software."], ["Creating web applications", "HTML, CSS, JavaScript, APIs", "Build responsive interfaces and connect services", "Make interfaces usable across devices."], ["Organising code around objects", "Classes, encapsulation, inheritance, polymorphism", "Model responsibilities in maintainable code", "Keep responsibilities clear."], ["Managing structured information", "SQL, relational models, keys, normalisation", "Design schemas and query records", "Keep data consistent."], ["Building mobile interfaces", "Dart, widgets, state, navigation", "Create mobile screens and manage application state", "Make mobile interactions intuitive."], ["Learning patterns from data", "Preprocessing, features, models, evaluation", "Compare models on held-out data", "Interpret results carefully."], ["Understanding computer hardware", "CPU, memory, instructions, parallelism", "Reason about performance and resource use", "Understand what happens below the code."], ["Protecting information systems", "Threats, access control, network security", "Identify risks and choose mitigations", "Consider security from the beginning."], ["Connecting technology and business", "Business processes, stakeholders, value", "Align system features with business needs", "Understand why a solution matters."]], "quests": [["Mastercard × AIESEC KZ", "Case Championship", "Participated in a case championship with friends, analysed a real business problem, developed recommendations and presented our solution. Received a certificate."], ["Work & Travel USA", "Summer 2026 · Wildwood, New Jersey", "Worked as a waitress at Santorini Restaurant in Wildwood, provided customer service and developed teamwork, communication and adaptability skills in an international environment."], ["Mathematics Tutor", "Little_Harvard · Sep 2024 – Apr 2025", "Tutored students in mathematics, explained challenging topics and helped them improve their problem-solving skills."], ["Student Curator", "OK_Bolashak · Sep – Dec 2024", "Supported and guided students, helped them adapt to university life and shared useful academic information."]], "interests": ["Reading", "Drawing", "Mathematics", "Ice skating", "Hiking around Almaty", "Simple synthesizer melodies", "Amusement rides", "Favourite series: Teen Wolf"], "future": ["To add new projects to a profile-related roles", "Find IT internship opportunities", "Develop technical and professional skills"]}, "ru": {"distinction": "Знак отличия «Алтын белгі»", "library": "Библиотека знаний", "memories": "Воспоминания о приключениях", "map": "Карта приключений", "mapHint": "Выберите место на карте. Галочка отмечает посещённый раздел.", "close": "Закрыть", "prev": "Назад", "next": "Далее", "overview": "Обзор", "topics": "Основные темы", "practice": "Практическое применение", "reflection": "Цель обучения", "skillHint": "Выберите навык, чтобы узнать о нём больше.", "photo": "Открыть фото", "visited": "Посещено", "unvisited": "Не посещено", "courses": [["Разработка надёжного ПО", "Требования, проектирование, тестирование, Git", "Планировать функции и проверять критерии приёмки", "Связывать проектирование с реализацией."], ["Создание веб-приложений", "HTML, CSS, JavaScript, API", "Создавать адаптивные интерфейсы", "Учитывать разные устройства."], ["Организация кода с помощью объектов", "Классы, инкапсуляция, наследование, полиморфизм", "Распределять ответственность между классами", "Писать понятный код."], ["Управление структурированными данными", "SQL, модели, ключи, нормализация", "Проектировать схемы и запросы", "Обеспечивать целостность данных."], ["Разработка мобильных приложений", "Dart, виджеты, состояние, навигация", "Создавать экраны и управлять состоянием", "Делать интерфейс удобным."], ["Поиск закономерностей в данных", "Подготовка данных, признаки, модели, оценка", "Сравнивать модели на тестовых данных", "Внимательно интерпретировать результаты."], ["Устройство компьютера", "Процессор, память, инструкции, параллелизм", "Анализировать производительность", "Понимать работу аппаратного обеспечения."], ["Защита информационных систем", "Угрозы, доступ, безопасность сетей", "Выявлять риски и меры защиты", "Учитывать безопасность с начала разработки."], ["Связь технологий и бизнеса", "Бизнес-процессы, заинтересованные стороны, ценность", "Согласовывать функции с потребностями бизнеса", "Понимать пользу решения."]], "quests": [["Mastercard × AIESEC KZ", "Кейс-чемпионат", "Участвовала в кейс-чемпионате вместе с друзьями. Мы проанализировали реальную бизнес-проблему, разработали рекомендации и представили своё решение. Получила сертификат."], ["Work & Travel USA", "Лето 2026 · Уайлдвуд, Нью-Джерси", "Работала официанткой в ресторане Santorini в Уайлдвуде, обслуживала гостей и развивала навыки командной работы, общения и адаптации в международной среде."], ["Репетитор по математике", "Little_Harvard · сентябрь 2024 – апрель 2025", "Преподавала математику, объясняла сложные темы и помогала ученикам развивать навыки решения задач."], ["Студенческий куратор", "OK_Bolashak · сентябрь – декабрь 2024", "Поддерживала студентов, помогала им адаптироваться к университетской жизни и делилась полезной учебной информацией."]], "interests": ["Чтение", "Рисование", "Математика", "Катание на коньках", "Походы в горы Алматы", "Простые мелодии на синтезаторе", "Аттракционы", "Любимый сериал: Teen Wolf"], "future": [ "заполнить профиль новыми проектами", "Искать IT-стажировку", "Развивать технические и профессиональные навыки"]}, "kk": {"distinction": "«Алтын белгі» иегері", "library": "Білім кітапханасы", "memories": "Саяхат естеліктері", "map": "Саяхат картасы", "mapHint": "Картадағы орынды таңдаңыз. Қанат белгісі ашылған бөлімді көрсетеді.", "close": "Жабу", "prev": "Алдыңғы", "next": "Келесі", "overview": "Шолу", "topics": "Негізгі тақырыптар", "practice": "Практикада қолдану", "reflection": "Оқу мақсаты", "skillHint": "Дағды туралы білу үшін оны таңдаңыз.", "photo": "Фотосуретті ашу", "visited": "Ашылды", "unvisited": "Ашылмаған", "courses": [["Сенімді бағдарламалық жасақтама әзірлеу", "Талаптар, жобалау, тестілеу, нұсқаларды басқару", "Функцияларды жоспарлау және қабылдау шарттарын тексеру", "Жобалауды іске асырумен байланыстыру."], ["Веб-қосымшалар жасау", "HTML, CSS, JavaScript, API", "Бейімделгіш интерфейстер жасау", "Әр түрлі құрылғыны ескеру."], ["Кодты объектілер арқылы ұйымдастыру", "Кластар, инкапсуляция, мұрагерлік, полиморфизм", "Кластардың міндеттерін бөлу", "Түсінікті код жазу."], ["Құрылымдалған деректерді басқару", "SQL, реляциялық модельдер, кілттер, қалыпқа келтіру", "Деректер қорын жобалау және сұрау салу", "Деректердің тұтастығын сақтау."], ["Мобильді қосымшалар әзірлеу", "Dart, виджеттер, күй, навигация", "Экрандар жасау және қосымша күйін басқару", "Қолдануға ыңғайлы интерфейс жасау."], ["Деректерден заңдылықтарды табу", "Деректерді дайындау, белгілер, модельдер, бағалау", "Модельдерді тест деректерімен салыстыру", "Нәтижелерді мұқият түсіндіру."], ["Компьютер құрылысын түсіну", "Процессор, жад, нұсқаулар, параллель есептеу", "Өнімділік пен ресурстарды талдау", "Аппараттық құралдардың жұмысын түсіну."], ["Ақпараттық жүйелерді қорғау", "Қауіптер, қолжетімділікті басқару, желі қауіпсіздігі", "Тәуекелдерді анықтау және қорғаныс шараларын таңдау", "Қауіпсіздікті бастапқы кезеңде ескеру."], ["Технология мен бизнестің байланысы", "Бизнес үдерістер, мүдделі тараптар, құндылық", "Жүйе функцияларын бизнес қажеттілігіне сәйкестендіру", "Шешімнің пайдасын түсіну."]], "quests": [["Mastercard × AIESEC KZ", "Кейс-чемпионат", "Достарыммен бірге кейс-чемпионатқа қатыстым. Нақты бизнес мәселесін талдап, ұсыныстар әзірледік және шешімімізді таныстырдық. Сертификат алдым."], ["Work & Travel USA", "2026 жылдың жазы · Уайлдвуд, Нью-Джерси", "Уайлдвуд қаласындағы Santorini мейрамханасында даяшы болып жұмыс істедім. Қонақтарға қызмет көрсетіп, халықаралық ортада топпен жұмыс істеу, қарым-қатынас жасау және бейімделу дағдыларымды дамыттым."], ["Математика репетиторы", "Little_Harvard · 2024 қыркүйек – 2025 сәуір", "Математика пәнінен сабақ бердім, күрделі тақырыптарды түсіндіріп, оқушылардың есеп шығару дағдыларын дамытуға көмектестім."], ["Студенттер кураторы", "OK_Bolashak · 2024 қыркүйек – желтоқсан", "Студенттерге қолдау көрсеттім, университет өміріне бейімделуге көмектестім және оқу туралы пайдалы ақпаратпен бөлістім."]], "interests": ["Кітап оқу", "Сурет салу", "Математика", "Коньки тебу", "Алматы тауларында жаяу серуендеу", "Синтезаторда қарапайым әуендер ойнау", "Аттракциондар", "Сүйікті телехикаям: Teen Wolf"], "future": ["жұмыс профилді жаңа жобалармен толтыру", "IT тағылымдамасын іздеу", "Техникалық және кәсіби дағдыларды дамыту"]}};
for (const l of ["en","ru","kk"]) T[l].extra=EXTRA[l];
T.kk.sections.intro.role="«Ақпараттық жүйелер» мамандығының студенті";
T.kk.sections.intro.welcome="Менің блоктар әлеміме қош келдіңіз! Жобаларыммен танысып, әлемімді зерттеңіз.";
T.kk.sections.education.uniText="Қазіргі уақытта «Ақпараттық жүйелер» мамандығы бойынша бакалавриатта оқимын.";
T.kk.sections.education.uniGrad="Оқуды аяқтау мерзімі: 2028 жылдың маусымы";
T.kk.sections.subjects.heading=T.kk.nav.links.subjects="Дағдылар қоржыны";
T.kk.sections.projects.heading=T.kk.nav.links.projects="Жоба сандықтары";
T.kk.sections.activities.heading=T.kk.nav.links.activities="Саяхат күнделігі";
T.kk.sections.projects.items[1].desc="Бөлмелердің бос екенін анықтауға, сүзгілеуге және брондау қайшылықтарын тексеруге арналған жеке жоба.";
T.kk.sections.projects.items[2].desc="Жануарларға жаңа үй табуға арналған топтық платформа.";
T.kk.sections.projects.items[2].role="Менің үлесім: фронтенд, маршруттау, аутентификация, API интеграциясы және бэкенд жұмыстары.";
T.kk.sections.projects.items[4].role="Менің үлесім: деректерді бастапқы талдау, белгілерді дайындау және модельді бағалау.";
T.kk.extra.mapHint="Картадағы орынды таңдаңыз. Құсбелгі ашылған бөлімді көрсетеді.";
T.en.brand = "Tanzilya's Block World";
T.ru.brand = "Блочный мир Танзили";
T.kk.brand = "Танзиляның блоктар әлемі";