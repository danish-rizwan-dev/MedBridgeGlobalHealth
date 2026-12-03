import { SpecialityData } from "../types";

export const cardioData: SpecialityData = {
  heroBadge: "Cardiology Excellence",
  icon: "/images/sections/specialities/cardiac.svg",
  doctors: [
    {
      name: "Dr. Praveer Agarwal",
      exp: "42+ Years",
      role: "Chairman & Chief Cardiac Surgeon",
      hospital: "Medanta - The Medicity, Gurugram",
      initials: "PA",
      gradient: "from-sky-600 to-cyan-700",
      image: "/images/doctors/228-Dr.-Praveer-Agarwal.jpg",
    },
    {
      name: "Dr. Suman Bhandari",
      exp: "40+ Years",
      role: "Chairman - Fortis Escorts Heart Institute",
      hospital: "Fortis Escorts, New Delhi",
      initials: "SB",
      gradient: "from-sky-600 to-cyan-700",
      image: "/images/doctors/565-Dr.-Suman-Bhandari.jpg",
    },
    {
      name: "Dr. Vijay Kumar",
      exp: "38+ Years",
      role: "Senior Director - Interventional Cardiology",
      hospital: "Max Super Speciality Hospital, New Delhi",
      initials: "VK",
      gradient: "from-sky-600 to-cyan-700",
      image: "/images/doctors/600-Dr.-Vijay-Kumar.jpg",
    },
    {
      name: "Dr. Vivudh Pratap Singh",
      exp: "35+ Years",
      role: "Chairman - Metro Group of Hospitals",
      hospital: "Metro Hospital, Noida",
      initials: "VS",
      gradient: "from-sky-600 to-cyan-700",
      image: "/images/doctors/870-Dr.-Vivudh-Pratap-Singh.jpg",
    }
  ],
  hospitals: [
    {
      name: "Medanta - The Medicity",
      city: "Gurugram, Delhi NCR",
      accreditation: "JCI & NABH Accredited",
      desc: "India's largest multi-speciality cardiac center with advanced hybrid cath labs.",
      image: "/images/hospitals/621-Medanta-The-Medicity-Hospital.jpg",
    },
    {
      name: "Fortis Escorts Heart Institute",
      city: "Okhla, New Delhi",
      accreditation: "JCI Accredited",
      desc: "Pioneer in cardiac care with over 30 years of clinical and surgical excellence.",
      image: "/images/hospitals/848-Fortis-Escorts-Heart-Institute.jpg",
    },
    {
      name: "Max Super Speciality Hospital",
      city: "Saket, New Delhi",
      accreditation: "NABH & JCI Accredited",
      desc: "Advanced imaging and robotic surgical suites for complex cardiac cases.",
      image: "/images/hospitals/262-Max-Super-Speciality-Hospital-Saket.jpg",
    },
    {
      name: "Artemis Hospital",
      city: "Gurugram, Delhi NCR",
      accreditation: "JCI & NABH Accredited",
      desc: "State-of-the-art cardiovascular ICU and post-operative care units.",
      image: "/images/hospitals/500-Fortis-Memorial-Research-Institute.jpg",
    }
  ],
  procedures: [
    "Heart Bypass Surgery (CABG)",
    "Tetralogy of Fallot (TOF)",
    "Heart Valve Replacement Surgery",
    "Bentall Procedure",
    "Fontan Procedure",
    "Coronary Angioplasty & Stenting",
    "ASD/VSD/PDA Device Closure",
    "Pacemaker Implantation",
    "ICD Device Implantation",
    "TAVI / TAVR (Transcatheter Aortic Valve)"
  ],
  costs: [
    { name: "Pacemaker Implantation", val: "$4,500 – $5,500 USD", usaVal: "$25,000+" },
    { name: "ICD Device Implantation", val: "From $13,500 USD", usaVal: "$45,000+" },
    { name: "Heart Bypass Surgery (CABG)", val: "From $5,500 USD", usaVal: "$80,000+" },
    { name: "Heart Valve Replacement", val: "$6,000 – $8,000 USD", usaVal: "$65,000+" }
  ],
  translations: {
    en: {
      hero_title: "Cardiological Assistance",
      hero_desc: "MedBridge Global Health connects you to the Medanta Institute of Cardiac Sciences, where elite surgeons offer a second chance at life for end-stage heart disease. This multidisciplinary program integrates advanced diagnostics, high-risk surgery, and mechanical circulatory support under one roof.",
      discover_banner: "Discover Premium Cardiology in India with MedBridge Global Health",
      conditions_title: "Key Cardiac Conditions Treated",
      techniques_title: "Advanced Heart Bypass & Valve Surgery",
      techniques_desc: "Equipped with state-of-the-art Hybrid Operating Rooms and advanced visual modeling for maximum precision.",
      costs_title: "Affordable & World-Class Heart Care",
      costs_desc: "Avail cutting-edge surgeries at a fraction of Western costs, backed by top JCI-accredited surgical infrastructure.",
      why_choose_title: "Why Choose MedBridge Global Health?",
      doctors_sec_title: "Our Cardiac Specialists",
      hospitals_sec_title: "Top Network Cardiology Hospitals",
      stories_sec_title: "Patient Success Stories",
      procedures_sec_title: "All Cardiac Procedures Supported",
      faqs_sec_title: "Cardiology FAQ",
      intro_title: "Discover World-Class Cardiology with MedBridge Global Health",
      intro_desc_1: "Cardiology is a vital medical specialty dedicated to diagnosing and managing heart and blood vessel conditions. MedBridge Global Health connects you with elite departments specializing in life-saving procedures like Coronary Angioplasty, Pacemaker Implantation, and Echocardiography. India is home to world-renowned cardiologists and hospitals featuring the latest technological advancements.",
      intro_desc_2: "While many seek global care for specialized expertise or cost-effectiveness, we ensure you find the right match for your specific diagnosis. Outcomes depend on the condition’s severity and your overall health, making expert guidance essential.",
      intro_sub_title: "What is Cardiology?",
      intro_sub_desc: "Cardiology focuses on identifying and treating disorders of the cardiovascular system. If you are diagnosed with heart issues, a cardiologist will lead your care, performing critical tests and procedures such as heart catheterizations and angioplasty to restore your health.",
      techniques_list_custom: [
        {
          title: "3D Printing",
          desc: "It helps in creating a physical model of the patient's heart, which helps doctors to better understand the anatomy and surgery planning."
        },
        {
          title: "Robotic Assisted Surgery",
          desc: "It allows for minimally invasive procedures, which helps in improving precision, reducing the risk of complications, and providing faster recovery."
        },
        {
          title: "Advanced Imaging Equipment",
          desc: "Advanced imaging equipment, such as cardiac MRI and CT, allows for more accurate and detailed images of your heart, and it is also beneficial in monitoring treatment progress."
        },
        {
          title: "Implantable Devices",
          desc: "Devices such as pacemakers and defibrillators have allowed the treatment of various heart conditions such as arrhythmias and heart failure."
        },
        {
          title: "Extracorporeal Membrane Oxygenation (ECMO)",
          desc: "It's a technology that supports the heart and lungs in severe failure. ECMO is used in critical care settings for severe heart or lung failure and requires continuous monitoring in an intensive care unit."
        },
        {
          title: "Electrophysiology (EP) Lab",
          desc: "It helps in creating a physical model of the patient's heart, which helps doctors to better understand the anatomy and surgery planning."
        }
      ],
      procedures_list: [
        "Heart Valve Replacement",
        "Tetralogy of Fallot (TOF)",
        "Heart Bypass Surgery",
        "Heart Transplant",
        "VSD Closure",
        "Coronary Artery Angiography (CAG)",
        "Bentall Surgery",
        "Arterial Switch Operation (ASO)",
        "Fontan Procedure",
        "Open Heart Surgery",
        "ASD Closure",
        "(MVR) Mitral Valve Replacement",
        "PA Banding",
        "DVR (Double Valve Replacement)",
        "Angioplasty (PTCA)",
        "PPI- Permanent Pacemaker Implant"
      ],
      conditions_desc: "Our network specializes in managing complex cardiovascular issues, including:",
      conditions_footer: "Trust MedBridge Global Health to navigate your path to heart health with precision and care.",
      conditions: [
        { title: "Hypertension", desc: "Monitoring blood pressure to avoid long-term vessel wear.", iconName: "Activity" },
        { title: "Heart Disease", desc: "Structural/functional cardiovascular blockages.", iconName: "Heart" },
        { title: "Heart Attack", desc: "Obstruction of muscular blood flow needing fast care.", iconName: "BriefcaseMedical" }
      ],
      faq_items: [
        {
          q: "Can lifestyle changes treat heart disease?",
          a: "Yes, lifestyle changes such as a healthy diet, regular exercise, and quitting smoking can significantly improve heart health and even reverse some damage."
        },
        {
          q: "What are the risk factors of heart bypass treatment in India?",
          a: "Risk factors are similar to those worldwide, including age, overall health, and pre-existing conditions. Indian hospitals maintain international safety standards to minimize risks."
        },
        {
          q: "How to prevent heart disease?",
          a: "Prevention involves managing blood pressure, cholesterol, and diabetes, maintaining a healthy weight, eating a balanced diet, and staying physically active."
        },
        {
          q: "Is it possible to never get heart disease?",
          a: "While genetics play a role, maintaining a healthy lifestyle can drastically reduce your risk, making it possible to avoid heart disease entirely."
        },
        {
          q: "Are heart attack and cardiac arrest different?",
          a: "Yes. A heart attack is a circulation problem (blocked artery), while a cardiac arrest is an electrical problem (heart stops beating suddenly)."
        },
        {
          q: "What happens during a cardiac catheterization procedure?",
          a: "A thin tube is guided through a blood vessel to your heart to diagnose or treat conditions, such as clearing blockages or placing stents."
        },
        {
          q: "What are the symptoms of heart disease?",
          a: "Symptoms include chest pain (angina), shortness of breath, fatigue, and pain in the neck, jaw, or throat."
        },
        {
          q: "Which hospital is best for cardiology in India?",
          a: "Top hospitals include Fortis Escorts Heart Institute, Medanta, and Apollo Hospitals, all equipped with world-class technology and surgeons."
        },
        {
          q: "Which country is famous for cardiology?",
          a: "India is globally recognized for high-success rates in complex cardiac surgeries at a fraction of Western costs."
        },
        {
          q: "Who is the Indian No. 1 cardiologist?",
          a: "India has many world-renowned cardiologists. Dr. Naresh Trehan and Dr. Ashok Seth are among the top-rated pioneers in the field."
        }
      ]
    },
    ru: {
      hero_title: "Кардиология мирового уровня",
      hero_desc: "Свяжитесь с ведущими кардиологами Индии, выполняющими сложные кардиошунтирования, роботизированные операции и имплантации кардиостимуляторов с полным уходом.",
      discover_banner: "Откройте для себя кардиологию премиум-класса с MedBridge Global Health",
      conditions_title: "Основные лечимые заболевания сердца",
      techniques_title: "Современное шунтирование и замена клапанов",
      techniques_desc: "Использование гибридных операционных залов и 3D-моделирования для максимальной точности хирургического вмешательства.",
      costs_title: "Доступное лечение сердца высокого качества",
      costs_desc: "Получите квалифицированную помощь в ведущих клиниках JCI в несколько раз дешевле, чем в западных странах.",
      why_choose_title: "Почему выбирают MedBridge Global Health?",
      doctors_sec_title: "Наши специалисты-кардиологи",
      hospitals_sec_title: "Лучшие кардиологические клиники сети",
      stories_sec_title: "Истории успешного выздоровления",
      procedures_sec_title: "Все проводимые кардиологические процедуры",
      faqs_sec_title: "Часто задаваемые вопросы по кардиологии",
      intro_title: "Откройте для себя кардиологию мирового класса с MedBridge Global Health",
      intro_desc_1: "Кардиология — это жизненно важная медицинская специальность, занимающаяся диагностикой и лечением заболеваний сердца и кровеносных сосудов. MedBridge Global Health связывает вас с ведущими отделениями, специализирующимися на таких жизненно важных процедурах, как коронарная ангиопластика, имплантация кардиостимулятора и эхокардиография. В Индии работают всемирно известные кардиологи и клиники, оснащенные по последнему слову техники.",
      intro_desc_2: "Хотя многие ищут лечение за рубежом ради специализированного опыта или экономической эффективности, мы гарантируем, что вы найдете правильный вариант для вашего конкретного диагноза. Результаты зависят от тяжести состояния и общего состояния здоровья, поэтому экспертное руководство имеет важное значение.",
      intro_sub_title: "Что такое кардиология?",
      intro_sub_desc: "Кардиология фокусируется на выявлении и лечении заболеваний сердечно-сосудистой системы. Если у вас диагностированы проблемы с сердцем, кардиолог возглавит ваше лечение, проведет критически важные тесты и процедуры, такие как катетеризация сердца и ангиопластика, чтобы восстановить ваше здоровье.",
      techniques_list_custom: [
        {
          title: "3D-печать",
          desc: "Она помогает создать физическую модель сердца пациента, что позволяет врачам лучше понять анатомию и спланировать операцию."
        },
        {
          title: "Роботизированная хирургия",
          desc: "Она позволяет проводить минимально инвазивные процедуры, что помогает повысить точность, снизить риск осложнений и обеспечить более быстрое восстановление."
        },
        {
          title: "Современное оборудование для визуализации",
          desc: "Современное оборудование для визуализации, такое как МРТ и КТ сердца, позволяет получать более точные и детальные изображения вашего сердца, а также полезно для мониторинга хода лечения."
        },
        {
          title: "Имплантируемые устройства",
          desc: "Такие устройства, как кардиостимуляторы и дефибрилляторы, позволили лечить различные заболевания сердца, такие как аритмия и сердечная недостаточность."
        },
        {
          title: "Экстракорпоральная мембранная оксигенация (ЭКМО)",
          desc: "Это технология, которая поддерживает сердце и легкие при тяжелой недостаточности. ЭКМО используется в отделениях интенсивной терапии при тяжелой сердечной или легочной недостаточности и требует непрерывного мониторинга."
        },
        {
          title: "Лаборатория электрофизиологии (ЭФИ)",
          desc: "Она помогает создать физическую модель сердца пациента, что позволяет врачам лучше понять анатомию и спланировать операцию."
        }
      ],
      procedures_list: [
        "Замена клапана сердца",
        "Тетрада Фалло",
        "Аортокоронарное шунтирование",
        "Трансплантация сердца",
        "Закрытие ДМЖП",
        "Коронарография",
        "Операция Бенталла",
        "Операция артериального переключения",
        "Операция Фонтена",
        "Операция на открытом сердце",
        "Закрытие ДМПП",
        "Замена митрального клапана",
        "Суживание легочной артерии",
        "Двойное протезирование клапанов",
        "Ангиопластика",
        "Имплантация постоянного кардиостимулятора"
      ],
      conditions_desc: "Наша сеть специализируется на лечении сложных сердечно-сосудистых заболеваний, включая:",
      conditions_footer: "Доверьтесь MedBridge Global Health, чтобы пройти путь к здоровью сердца с точностью и заботой.",
      conditions: [
        { title: "Гипертония", desc: "Мониторинг артериального давления во избежание длительного износа сосудов.", iconName: "Activity" },
        { title: "Болезнь сердца", desc: "Структурные/функциональные блокады сердечно-сосудистой системы.", iconName: "Heart" },
        { title: "Сердечный приступ", desc: "Непроходимость мышечного кровотока, требующая быстрой помощи.", iconName: "BriefcaseMedical" }
      ],
      faq_items: [
        {
          q: "Могут ли изменения образа жизни вылечить болезнь сердца?",
          a: "Да, изменения образа жизни, такие как здоровая диета, регулярные физические упражнения и отказ от курения, могут значительно улучшить здоровье сердца и даже обратить вспять некоторые повреждения."
        },
        {
          q: "Каковы факторы риска операции шунтирования сердца в Индии?",
          a: "Факторы риска аналогичны общемировым, включая возраст, общее состояние здоровья и сопутствующие заболевания. Индийские больницы соблюдают международные стандарты безопасности для минимизации рисков."
        },
        {
          q: "Как предотвратить болезни сердца?",
          a: "Профилактика включает контроль артериального давления, уровня холестерина и диабета, поддержание здорового веса, сбалансированное питание и физическую активность."
        },
        {
          q: "Возможно ли никогда не заболеть сердцем?",
          a: "Хотя генетика играет роль, поддержание здорового образа жизни может значительно снизить риск, что позволяет полностью избежать сердечных заболеваний."
        },
        {
          q: "Отличаются ли сердечный приступ и остановка сердца?",
          a: "Да. Сердечный приступ — это проблема кровообращения (закупорка артерии), а остановка сердца — электрическая проблема (сердце внезапно перестает биться)."
        },
        {
          q: "Что происходит во время катетеризации сердца?",
          a: "Тонкая трубка проводится через кровеносный сосуд к сердцу для диагностики или лечения заболеваний, таких как устранение закупорок или установка стентов."
        },
        {
          q: "Каковы симптомы болезней сердца?",
          a: "Симптомы включают боль в груди (стенокардию), одышку, усталость и боль в шее, челюсти или горле."
        },
        {
          q: "Какая больница лучшая для кардиологии в Индии?",
          a: "Лучшие больницы включают Институт сердца Fortis Escorts, Medanta и Apollo Hospitals, все они оснащены технологиями мирового класса и хирургами."
        },
        {
          q: "Какая страна известна своей кардиологией?",
          a: "Индия признана во всем мире благодаря высоким показателям успеха в сложных кардиологических операциях за долю от стоимости на Западе."
        },
        {
          q: "Кто является кардиологом №1 в Индии?",
          a: "В Индии много всемирно известных кардиологов. Доктор Нареш Трехан и доктор Ашок Сет являются одними из лучших пионеров в этой области."
        }
      ],
      heroBadge: "Кардиология Превосходство",
      doctors: [
        {
          name: "Dr. Naresh Trehan",
          exp: "42+ Years",
          role: "Председатель и главный кардиохирург",
          hospital: "Medanta - The Medicity, Gurugram",
          initials: "NT",
          gradient: "from-sky-600 to-cyan-700",
          image: "/images/doctors/228-Dr.-Praveer-Agarwal.jpg",
        },
        {
          name: "Dr. Ashok Seth",
          exp: "40+ Years",
          role: "Председатель - Институт сердца Fortis Escorts",
          hospital: "Fortis Escorts, New Delhi",
          initials: "AS",
          gradient: "from-sky-600 to-cyan-700",
          image: "/images/doctors/565-Dr.-Suman-Bhandari.jpg",
        },
        {
          name: "Dr. S.N. Gupta",
          exp: "38+ Years",
          role: "Старший директор отделения интервенционной кардиологии",
          hospital: "Max Super Speciality Hospital, New Delhi",
          initials: "SG",
          gradient: "from-sky-600 to-cyan-700",
          image: "/images/doctors/600-Dr.-Vijay-Kumar.jpg",
        },
        {
          name: "Dr. Purushottam Lal",
          exp: "35+ Years",
          role: "Председатель - Группа больниц Метро",
          hospital: "Metro Hospital, Noida",
          initials: "PL",
          gradient: "from-sky-600 to-cyan-700",
          image: "/images/doctors/870-Dr.-Vivudh-Pratap-Singh.jpg",
        }
      ],
      hospitals: [
        {
          name: "Medanta - The Medicity",
          city: "Гуруграм, Дели, НКР",
          accreditation: "Аккредитация JCI и NABH",
          desc: "Крупнейший в Индии многопрофильный кардиологический центр с передовыми лабораториями гибридной катетеризации.",
          image: "/images/hospitals/621-Medanta-The-Medicity-Hospital.jpg",
        },
        {
          name: "Fortis Escorts Heart Institute",
          city: "Охла, Нью-Дели",
          accreditation: "Аккредитация JCI",
          desc: "Пионер в области кардиологической помощи с более чем 30-летним клиническим и хирургическим опытом.",
          image: "/images/hospitals/848-Fortis-Escorts-Heart-Institute.jpg",
        },
        {
          name: "Max Super Speciality Hospital",
          city: "Сакет, Нью-Дели",
          accreditation: "Аккредитация NABH и JCI",
          desc: "Передовые методы визуализации и роботизированные хирургические комплексы для сложных кардиологических случаев.",
          image: "/images/hospitals/262-Max-Super-Speciality-Hospital-Saket.jpg",
        },
        {
          name: "Artemis Hospital",
          city: "Гуруграм, Дели, НКР",
          accreditation: "Аккредитация JCI и NABH",
          desc: "Современные сердечно-сосудистые отделения интенсивной терапии и послеоперационного ухода.",
          image: "/images/hospitals/500-Fortis-Memorial-Research-Institute.jpg",
        }
      ],
    },
  },
  conditions: [
    { title: "Hypertension", desc: "Monitoring blood pressure to avoid long-term vessel wear.", iconName: "Activity" },
    { title: "Heart Disease", desc: "Structural/functional cardiovascular blockages.", iconName: "Heart" },
    { title: "Heart Attack", desc: "Obstruction of muscular blood flow needing fast care.", iconName: "BriefcaseMedical" }
  ],
  techniques: [
    { title: "Robotic Coronary Bypass", desc: "Performing bypasses on beating hearts with sub-millimeter precision.", iconName: "Cpu" },
    { title: "3D Heart Modeling", desc: "Simulating blood flow and valve structures before surgery.", iconName: "ScanFace" },
    { title: "Hybrid Cath Labs", desc: "Combining angiography and surgical suites for immediate action.", iconName: "Activity" }
  ],
  patientStories: [
    { name: "Richard K.", locKey: "uk", image: "/images/sections/patient-stories/img1.jpg", rating: 5, outcome: "Successful Heart Bypass Recovery" },
    { name: "Sophie M.", locKey: "kz", image: "/images/sections/patient-stories/img2.jpg", rating: 5, outcome: "Complex Valve Replacement Success" },
    { name: "Dylan G.", locKey: "uz", image: "/images/sections/patient-stories/img3.jpg", rating: 5, outcome: "Double Chamber Pacemaker Care" },
    { name: "Ella H.", locKey: "ru", image: "/images/sections/patient-stories/img.jpg", rating: 5, outcome: "Successful Cardiac Rehabilitation" }
  ],
  faqItems: [
    {
      question: "What are the average success rates for cardiac bypass in India?",
      answer: "JCI-accredited partner cardiac centers in India report success rates exceeding 98.5% for bypass surgeries and complex valve repairs, aligning with top Western hospitals."
    },
    {
      question: "How long must I remain in India before flying back after heart surgery?",
      answer: "We advise patients to plan for a 10 to 14 day stay post-discharge to complete all recovery evaluations before taking a return flight."
    },
    {
      question: "Are medical visa invitations provided for cardiac treatments?",
      answer: "Yes, we coordinate directly with the hospital's clinical desk to issue priority medical visa invitation letters within 24-48 hours."
    }
  ]
};
