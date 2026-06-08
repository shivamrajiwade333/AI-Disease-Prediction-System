
// Upgraded Multilingual Dataset for Aegis Health AI
// Supported Languages: English ('en'), Español ('es'), हिन्दी ('hi')
const SYMPTOMS = [
  { id: "fever", name: { en: "Fever", es: "Fiebre", hi: "बुखार" } },
  { id: "cough", name: { en: "Cough", es: "Tos", hi: "खांसी" } },
  { id: "sneezing", name: { en: "Sneezing", es: "Estornudos", hi: "छींकना" } },
  { id: "runny_nose", name: { en: "Runny Nose", es: "Secreción Nasal", hi: "बहती नाक" } },
  { id: "sore_throat", name: { en: "Sore Throat", es: "Dolor de Garganta", hi: "गले में खराश" } },
  { id: "shortness_of_breath", name: { en: "Shortness of Breath", es: "Dificultad para Respirar", hi: "सांस की कमी" } },
  { id: "chest_pain", name: { en: "Chest Pain", es: "Dolor en el Pecho", hi: "छाती में दर्द" } },
  { id: "fatigue", name: { en: "Fatigue", es: "Fatiga", hi: "थकान" } },
  { id: "headache", name: { en: "Headache", es: "Dolor de Cabeza", hi: "सिरदर्द" } },
  { id: "body_ache", name: { en: "Body Ache", es: "Dolor Corporal", hi: "शरीर में दर्द" } },
  { id: "nausea", name: { en: "Nausea", es: "Náuseas", hi: "जी मिचलाना" } },
  { id: "vomiting", name: { en: "Vomiting", es: "Vómitos", hi: "उल्टी" } },
  { id: "diarrhea", name: { en: "Diarrhea", es: "Diarrea", hi: "दस्त" } },
  { id: "stomach_ache", name: { en: "Stomach Ache", es: "Dolor de Estómago", hi: "पेट दर्द" } },
  { id: "loss_of_taste_smell", name: { en: "Loss of Taste/Smell", es: "Pérdida del Gusto/Olfato", hi: "स्वाद या गंध की कमी" } },
  { id: "skin_rash", name: { en: "Skin Rash", es: "Erupción Cutánea", hi: "त्वचा पर लाल चकत्ते" } },
  { id: "itching", name: { en: "Itching", es: "Comezón", hi: "खुजली" } },
  { id: "joint_pain", name: { en: "Joint Pain", es: "Dolor Articular", hi: "जोड़ों का दर्द" } },
  { id: "muscle_weakness", name: { en: "Muscle Weakness", es: "Debilidad Muscular", hi: "मांसपेशियों की कमजोरी" } },
  { id: "dizziness", name: { en: "Dizziness", es: "Mareos", hi: "चक्कर आना" } },
  { id: "sweat_chills", name: { en: "Sweat & Chills", es: "Sudores y Escalofríos", hi: "पसीना और ठंड लगना" } },
  { id: "blurry_vision", name: { en: "Blurry Vision", es: "Visión Borrosa", hi: "धुंधली दृष्टि" } },
  { id: "heart_palpitations", name: { en: "Heart Palpitations", es: "Palpitaciones del Corazón", hi: "दिल की धड़कन तेज होना" } },
  { id: "wheezing", name: { en: "Wheezing", es: "Sibilancias", hi: "घरघराहट" } },
  { id: "congestion", name: { en: "Nasal Congestion", es: "Congestión Nasal", hi: "बंद नाक" } },
  { id: "burning_urination", name: { en: "Burning Urination", es: "Ardor al Orinar", hi: "पेशाब में जलन" } },
  { id: "frequent_urination", name: { en: "Frequent Urination", es: "Micción Frecuente", hi: "बार-बार पेशाब आना" } },
  { id: "dehydration", name: { en: "Dehydration", es: "Deshidratación", hi: "निर्जलीकरण" } }
];
const DISEASES = [
  {
    id: "common_cold",
    name: { en: "Common Cold", es: "Resfriado Común", hi: "सामान्य सर्दी" },
    severity: "low",
    description: {
      en: "A viral infection of your nose and throat (upper respiratory tract). It's usually harmless.",
      es: "Una infección viral de la nariz y la garganta (tracto respiratorio superior). Por lo general, es inofensiva.",
      hi: "आपकी नाक और गले (ऊपरी श्वसन पथ) का एक वायरल संक्रमण। यह आमतौर पर हानिरहित होता है।"
    },
    symptoms: ["sneezing", "runny_nose", "sore_throat", "cough", "fatigue", "congestion"],
    precautions: {
      en: [
        "Stay hydrated: Drink water, juice, or warm lemon water.",
        "Get plenty of rest: Sleep helps your body fight off the infection.",
        "Soothe your throat: Gargle with warm salt water.",
        "Use saline nasal drops: Helps relieve stuffiness and congestion."
      ],
      es: [
        "Manténgase hidratado: Beba agua, jugos o agua tibia con limón.",
        "Descanse mucho: El sueño ayuda a su cuerpo a combatir la infección.",
        "Alivie su garganta: Haga gárgaras con agua tibia con sal.",
        "Use gotas nasales salinas: Ayuda a aliviar la congestion nasal."
      ],
      hi: [
        "हाइड्रेटेड रहें: पानी, जूस या गुनगुना नींबू पानी पिएं।",
        "खूब आराम करें: नींद आपके शरीर को संक्रमण से लड़ने में मदद करती है।",
        "गले को आराम दें: गुनगुने नमक के पानी से गरारे करें।",
        "सलाइन नेजल ड्रॉप्स का प्रयोग करें: बंद नाक से राहत मिलती है।"
      ]
    },
    specialty: { en: "General Physician", es: "Médico General", hi: "सामान्य चिकित्सक" }
  },
  {
    id: "influenza",
    name: { en: "Influenza (Flu)", es: "Influenza (Gripe)", hi: "इन्फ्लूएंजा (फ्लू)" },
    severity: "medium",
    description: {
      en: "A common viral infection that attacks your respiratory system. Symptoms appear suddenly and are severe.",
      es: "Una infección viral común que ataca el sistema respiratorio. Los síntomas aparecen de repente y son graves.",
      hi: "एक आम वायरल संक्रमण जो आपके श्वसन तंत्र पर हमला करता है। इसके लक्षण अचानक और गंभीर होते हैं।"
    },
    symptoms: ["fever", "cough", "sore_throat", "fatigue", "headache", "body_ache", "sweat_chills"],
    precautions: {
      en: [
        "Rest in bed: Give your immune system time to combat the virus.",
        "Drink plenty of fluids: Water, herbal teas, and broths.",
        "Take OTC relievers: Paracetamol or ibuprofen can ease body aches.",
        "Isolate: Stay home to avoid spreading the virus."
      ],
      es: [
        "Descanse en cama: Déle tiempo a su sistema inmunológico para combatir el virus.",
        "Beba muchos líquidos: Agua, tés de hierbas y caldos.",
        "Tome analgésicos de venta libre: El paracetamol o ibuprofeno alivian los dolores.",
        "Aíslese: Quédese en casa para evitar propagar el virus."
      ],
      hi: [
        "बिस्तर पर आराम करें: अपने इम्यून सिस्टम को वायरस से लड़ने का समय दें।",
        "खूब सारे तरल पदार्थ पिएं: पानी, हर्बल चाय और सूप।",
        "दवाएं लें: पैरासिटामोल या इबुप्रोफेन शरीर के दर्द को कम कर सकते हैं।",
        "अलग रहें: दूसरों में वायरस फैलने से बचाने के लिए घर पर रहें।"
      ]
    },
    specialty: { en: "General Physician", es: "Médico General", hi: "सामान्य चिकित्सक" }
  },
  {
    id: "covid19",
    name: { en: "COVID-19", es: "COVID-19", hi: "कोविड-19" },
    severity: "medium",
    description: {
      en: "An infectious respiratory illness caused by the SARS-CoV-2 virus, ranging from mild to severe difficulties.",
      es: "Una enfermedad respiratoria infecciosa causada por el virus SARS-CoV-2, que varía de leve a grave.",
      hi: "SARS-CoV-2 वायरस के कारण होने वाली एक संक्रामक श्वसन बीमारी, जो हल्के से लेकर गंभीर हो सकती है।"
    },
    symptoms: ["fever", "cough", "shortness_of_breath", "fatigue", "loss_of_taste_smell", "sore_throat", "body_ache", "headache"],
    precautions: {
      en: [
        "Isolate immediately: Avoid spreading the virus to household members.",
        "Monitor SpO2: Use a pulse oximeter regularly (seek help if below 94%).",
        "Wear masks: Wear high-filtration masks (N95) around others.",
        "Seek virtual consults: Contact clinics for guidance."
      ],
      es: [
        "Aíslese inmediatamente: Evite transmitir el virus a otros en el hogar.",
        "Controle el SpO2: Use un oxímetro de pulso regularmente (alerta si es <94%).",
        "Use mascarillas: Use máscaras de alta filtración (N95) cerca de otros.",
        "Consulte virtualmente: Comuníquese con clínicas para orientación médica."
      ],
      hi: [
        "तुरंत खुद को अलग करें: घर के अन्य सदस्यों में संक्रमण फैलने से बचाएं।",
        "SpO2 की निगरानी करें: नियमित रूप से पल्स ऑक्सीमीटर का उपयोग करें (94% से कम होने पर डॉक्टर से मिलें)।",
        "मास्क पहनें: दूसरों के आसपास होने पर N95 मास्क पहनें।",
        "ऑनलाइन परामर्श लें: डॉक्टरों से संपर्क करें।"
      ]
    },
    specialty: { en: "Pulmonologist", es: "Neumólogo", hi: "फेफड़ा रोग विशेषज्ञ" }
  },
  {
    id: "food_poisoning",
    name: { en: "Food Poisoning", es: "Intoxicación Alimentaria", hi: "फूड पॉइजनिंग" },
    severity: "medium",
    description: {
      en: "An illness caused by eating contaminated, spoiled, or toxic food. Leads to abdominal distress.",
      es: "Una enfermedad causada por comer alimentos contaminados, en mal estado o tóxicos. Provoca malestar abdominal.",
      hi: "दूषित, खराब या जहरीला भोजन खाने से होने वाली बीमारी। इससे पेट में गंभीर परेशानी होती है।"
    },
    symptoms: ["nausea", "vomiting", "diarrhea", "stomach_ache", "fever", "fatigue", "dehydration"],
    precautions: {
      en: [
        "Drink ORS: Replace lost fluids and essential minerals/electrolytes.",
        "Settle your stomach: Avoid solid food for the first few hours.",
        "Eat bland foods: Toast, white rice, bananas, and applesauce.",
        "Avoid dairy: Do not consume milk, cheese, spicy, or fatty foods."
      ],
      es: [
        "Beba suero (SRO): Reemplace los líquidos y electrolitos perdidos.",
        "Deje reposar el estómago: Evite alimentos sólidos las primeras horas.",
        "Coma alimentos blandos: Tostadas, arroz blanco, plátanos.",
        "Evite lácteos: No consuma leche, queso, alimentos picantes o grasos."
      ],
      hi: [
        "ORS पिएं: खोए हुए तरल पदार्थों और आवश्यक खनिजों/इलेक्ट्रोलाइट्स की भरपाई करें।",
        "पेट को शांत होने दें: पहले कुछ घंटों तक ठोस भोजन से बचें।",
        "हल्का भोजन लें: टोस्ट, सफेद चावल, केले और खिचड़ी।",
        "डेयरी उत्पादों से बचें: दूध, पनीर, मसालेदार या वसायुक्त भोजन न लें।"
      ]
    },
    specialty: { en: "Gastroenterologist", es: "Gastroenterólogo", hi: "पेट रोग विशेषज्ञ" }
  },
  {
    id: "migraine",
    name: { en: "Migraine", es: "Migraña", hi: "माइग्रेन (आधासीसी)" },
    severity: "medium",
    description: {
      en: "A neurological condition causing severe, throbbing headaches, sensitive to light and sounds.",
      es: "Una afección neurológica que causa dolores de cabeza intensos y pulsátiles, sensibles a la luz y al sonido.",
      hi: "एक न्यूरोलॉजिकल स्थिति जिसके कारण गंभीर, धड़कने वाला सिरदर्द होता है, और प्रकाश व ध्वनि के प्रति संवेदनशीलता होती है।"
    },
    symptoms: ["headache", "nausea", "dizziness", "fatigue", "blurry_vision"],
    precautions: {
      en: [
        "Rest in darkness: Find a quiet, dark room to sleep or lie down.",
        "Cold compress: Place a cold cloth or ice pack on temples.",
        "Stay hydrated: Drink water; dehydration is a major trigger.",
        "Limit screen time: Turn off phones, laptops, and bright televisions."
      ],
      es: [
        "Descanse a oscuras: Busque una habitación silenciosa y oscura para acostarse.",
        "Compresa fría: Coloque un paño frío o una bolsa de hielo en las sienes.",
        "Beba agua: La deshidratación es un desencadenante principal.",
        "Limite pantallas: Apague teléfonos, computadoras y televisores brillantes."
      ],
      hi: [
        "अंधेरे में आराम करें: सोने या लेटने के लिए एक शांत, अंधेरा कमरा खोजें।",
        "ठंडी सिकाई करें: कनपटियों पर ठंडा कपड़ा या आइस पैक रखें।",
        "हाइड्रेटेड रहें: पानी पिएं; निर्जलीकरण सिरदर्द का एक बड़ा कारण है।",
        "स्क्रीन टाइम सीमित करें: फोन, लैपटॉप और चमकीले टीवी बंद कर दें।"
      ]
    },
    specialty: { en: "Neurologist", es: "Neurólogo", hi: "नसों के डॉक्टर" }
  },
  {
    id: "hypertension",
    name: { en: "Hypertension", es: "Hipertensión", hi: "उच्च रक्तचाप (हाइपरटेंशन)" },
    severity: "medium",
    description: {
      en: "Persistent high blood pressure. Left untreated, it increases risks of cardiac complications.",
      es: "Presión arterial alta persistente. Si no se trata, aumenta el riesgo de complicaciones cardíacas.",
      hi: "लगातार उच्च रक्तचाप रहना। यदि इसका इलाज न किया जाए, तो यह हृदय संबंधी जटिलताओं के जोखिम को बढ़ाता है।"
    },
    symptoms: ["headache", "dizziness", "blurry_vision", "heart_palpitations", "fatigue"],
    precautions: {
      en: [
        "Reduce sodium: Restrict salt intake and processed snacks.",
        "Rest & breathe: Practice slow deep breathing exercises.",
        "Avoid stimulants: Steer clear of caffeine, energy drinks, and smoking.",
        "Monitor levels: Log blood pressure values at home regularly."
      ],
      es: [
        "Reduzca el sodio: Limite el consumo de sal y alimentos procesados.",
        "Respire profundo: Practique respiraciones lentas y pausadas.",
        "Evite estimulantes: Manténgase alejado del café, tabaco y bebidas energéticas.",
        "Monitoree presión: Registre los niveles de presión arterial diariamente."
      ],
      hi: [
        "सोडियम कम करें: नमक का सेवन और प्रोसेस्ड स्नैक्स सीमित करें।",
        "आराम करें और गहरी सांस लें: धीरे-धीरे गहरी सांस लेने का अभ्यास करें।",
        "उत्तेजक पदार्थों से बचें: कैफीन, एनर्जी ड्रिंक्स और धूम्रपान से दूर रहें।",
        "स्तर की निगरानी करें: घर पर नियमित रूप से रक्तचाप की जांच करें और लॉग करें।"
      ]
    },
    specialty: { en: "Cardiologist", es: "Cardiólogo", hi: "हृदय रोग विशेषज्ञ" }
  },
  {
    id: "asthma",
    name: { en: "Asthma Attack", es: "Ataque de Asma", hi: "दमा का दौरा (अस्थमा)" },
    severity: "high",
    description: {
      en: "Inflammatory narrowing of lungs airways, making breathing difficult and inducing wheezing.",
      es: "Estrechamiento inflamatorio de las vías respiratorias, dificultando la respiración y provocando sibilancias.",
      hi: "फेफड़ों के वायुमार्ग का सिकुड़ना, जिससे सांस लेने में कठिनाई होती है और घरघराहट होती है।"
    },
    symptoms: ["shortness_of_breath", "wheezing", "cough", "chest_pain"],
    precautions: {
      en: [
        "Rescue inhaler: Immediately take 2-4 puffs of quick-relief medicine.",
        "Sit upright: Straighten your back to maximize respiratory expansion.",
        "Remain calm: Anxiety increases muscle tightening in the chest.",
        "Call emergency: Seek immediate help if breathing worsens after 15 mins."
      ],
      es: [
        "Inhalador de rescate: Tome de 2 a 4 inhalaciones de su medicamento de alivio rápido.",
        "Siéntese derecho: Estire la espalda para maximizar la entrada de aire.",
        "Mantenga la calma: La ansiedad aumenta la tensión muscular en el pecho.",
        "Alerta de emergencia: Busque ayuda médica inmediata si no mejora en 15 min."
      ],
      hi: [
        "रेस्क्यू इनहेलर: तुरंत अपनी जल्दी राहत देने वाली दवा के 2-4 पफ लें।",
        "सीधे बैठें: सांस लेने की क्षमता को अधिकतम करने के लिए अपनी पीठ को सीधा रखें।",
        "शांत रहें: चिंता छाती की मांसपेशियों को सिकोड़ती है, जिससे स्थिति बिगड़ सकती है।",
        "आपातकालीन सहायता: यदि 15 मिनट के बाद सांस लेने में सुधार न हो, तो तुरंत डॉक्टर से मिलें।"
      ]
    },
    specialty: { en: "Pulmonologist", es: "Neumólogo", hi: "फेफड़ा रोग विशेषज्ञ" }
  },
  {
    id: "heart_attack",
    name: { en: "Cardiovascular Emergency", es: "Emergencia Cardiovascular", hi: "हृदय संबंधी आपातकाल" },
    severity: "high",
    description: {
      en: "Acute interruption of coronary blood flow. Critical life-threatening situation.",
      es: "Interrupción aguda del flujo sanguíneo coronario. Situación crítica que pone en riesgo la vida.",
      hi: "हृदय में रक्त के प्रवाह का अचानक रुकना। यह एक अत्यंत गंभीर और जानलेवा स्थिति है।"
    },
    symptoms: ["chest_pain", "shortness_of_breath", "dizziness", "heart_palpitations", "sweat_chills", "fatigue"],
    precautions: {
      en: [
        "CALL 911 / EMERGENCY: Call regional ambulance services immediately.",
        "Chew an aspirin: Helps reduce blood clots (if not allergic).",
        "Sit and rest: Avoid all physical exertion and stay seated.",
        "Unlock entrance: Ensure doors are unlocked for paramedic access."
      ],
      es: [
        "LLAME A EMERGENCIAS (911): Llame a la ambulancia de inmediato.",
        "Mastique una aspirina: Ayuda a reducir coágulos (si no es alérgico).",
        "Reposo absoluto: Evite cualquier esfuerzo físico y permanezca sentado.",
        "Desbloquee la entrada: Facilite el acceso a los paramédicos."
      ],
      hi: [
        "आपातकालीन सेवाओं को कॉल करें: तुरंत एम्बुलेंस को कॉल करें।",
        "एस्पिरिन चबाएं: रक्त के थक्के को कम करने में मदद करता है (यदि एलर्जी न हो)।",
        "बैठें और आराम करें: किसी भी शारीरिक परिश्रम से बचें और शांत बैठें।",
        "दरवाजा खोलें: सुनिश्चित करें कि पैरामेडिक्स के प्रवेश के लिए मुख्य दरवाजा अनलॉक हो।"
      ]
    },
    specialty: { en: "Cardiologist", es: "Cardiólogo", hi: "हृदय रोग विशेषज्ञ" }
  }
];
const DOCTORS = [
  {
    id: "doc_gp",
    name: "Dr. Prafull Jagtap",
    specialty: { en: "General Physician", es: "Médico General", hi: "सामान्य चिकित्सक" },
    hospital: "Aegis AI Healthcare Research Center",
    rating: 5.0,
    reviews: 480,
    availability: { en: "Available Today (In-clinic)", es: "Disponible Hoy (En clínica)", hi: "आज उपलब्ध (क्लीनिक पर)" },
    avatar: "prafull_jagtap.jpg"
  },
  {
    id: "doc_pulm",
    name: "Dr. Prafull Jagtap",
    specialty: { en: "Pulmonologist", es: "Neumólogo", hi: "फेफड़ा रोग विशेषज्ञ" },
    hospital: "Aegis AI Healthcare Research Center",
    rating: 5.0,
    reviews: 480,
    availability: { en: "Available Tomorrow (Online)", es: "Disponible Mañana (Online)", hi: "कल उपलब्ध (ऑनलाइन)" },
    avatar: "prafull_jagtap.jpg"
  },
  {
    id: "doc_gastro",
    name: "Dr. Prafull Jagtap",
    specialty: { en: "Gastroenterologist", es: "Gastroenterólogo", hi: "पेट रोग विशेषज्ञ" },
    hospital: "Aegis AI Healthcare Research Center",
    rating: 5.0,
    reviews: 480,
    availability: { en: "Available Today (Online)", es: "Disponible Hoy (Online)", hi: "आज उपलब्ध (ऑनलाइन)" },
    avatar: "prafull_jagtap.jpg"
  },
  {
    id: "doc_neuro",
    name: "Dr. Prafull Jagtap",
    specialty: { en: "Neurologist", es: "Neurólogo", hi: "नसों के डॉक्टर" },
    hospital: "Aegis AI Healthcare Research Center",
    rating: 5.0,
    reviews: 480,
    availability: { en: "Available June 10", es: "Disponible Junio 10", hi: "10 जून को उपलब्ध" },
    avatar: "prafull_jagtap.jpg"
  },
  {
    id: "doc_cardio",
    name: "Dr. Prafull Jagtap",
    specialty: { en: "Cardiologist", es: "Cardiólogo", hi: "हृदय रोग विशेषज्ञ" },
    hospital: "Aegis AI Healthcare Research Center",
    rating: 5.0,
    reviews: 480,
    availability: { en: "Emergency Consultations Active", es: "Consultas de Emergencia Activas", hi: "आपातकालीन परामर्श सक्रिय" },
    avatar: "prafull_jagtap.jpg"
  }
];
const HOSPITALS = [
  {
    name: { en: "Metro General Emergency Hospital", es: "Hospital de Emergencias General Metro", hi: "मेट्रो जनरल इमरजेंसी अस्पताल" },
    distance: "1.2 km",
    waitMinutes: 8,
    bedsAvailable: 14,
    specialty: "General",
    coords: { x: 45, y: 35 }
  },
  {
    name: { en: "Apex Heart & Cardiology Center", es: "Centro de Cardiología y Corazón Apex", hi: "एपेक्स हार्ट एंड कार्डियोलॉजी सेंटर" },
    distance: "2.4 km",
    waitMinutes: 15,
    bedsAvailable: 4,
    specialty: "Cardiology",
    coords: { x: 75, y: 25 }
  },
  {
    name: { en: "St. Jude Pulmonary & Asthma Care", es: "Cuidado Pulmonar y de Asma St. Jude", hi: "सेंट जूड पल्मोनरी एंड अस्थमा केयर" },
    distance: "3.1 km",
    waitMinutes: 22,
    bedsAvailable: 9,
    specialty: "Pulmonology",
    coords: { x: 25, y: 70 }
  },
  {
    name: { en: "City Gut & Gastrointestinal Clinic", es: "Clínica Gastrointestinal y de Digestión de la Ciudad", hi: "सिटी गट एंड गैस्ट्रोइंटेस्टाइनल क्लिनिक" },
    distance: "4.8 km",
    waitMinutes: 11,
    bedsAvailable: 18,
    specialty: "Gastric",
    coords: { x: 60, y: 80 }
  }
];
const UI_TRANSLATIONS = {
  en: {
    heroBadge: "National Hackathon Clinical AI Portal",
    heroTitle: "AI Disease Prediction System",
    heroSubtitle: "Speak or enter your symptoms. Our clinical reasoning engine analyzes symptom clusters, cross-references regional databases, and maps predictive diagnostics with precautions.",
    accuracyLabel: "Model Accuracy",
    symptomsLabel: "Symptoms Mapped",
    speedLabel: "Analysis Speed",
    symptomInputHeader: "Symptom Input Terminal",
    symptomInputDesc: "Speak or type symptoms to begin diagnostic modeling",
    searchPlaceholder: "Type symptoms (e.g. fever, headache, chest pain...)",
    voiceListening: "Listening... Speak symptoms clearly.",
    voiceSpeechError: "Speech recognition failed. Try again.",
    voiceNoMatch: "No matching symptoms recognized. Speak clearly.",
    selectedSymptomsLabel: "Selected Symptoms:",
    placeholderText: "No symptoms selected. Tap mic, search above, or click quick tags.",
    commonSymptomsLabel: "Common Symptoms:",
    predictBtnText: "Run Clinical AI Diagnostics",
    scannerTitle: "Clinical Engine Processing Cluster Analytics",
    scannerSubtitle: "Running vector space matching model...",
    resetBtnText: "New Diagnosis Case",
    evaluationHeader: "AI Clinical Evaluation Summary",
    severityHeader: "Calculated Severity Assessment",
    severityLow: "LOW",
    severityMedium: "MODERATE",
    severityHigh: "HIGH / CRITICAL",
    topMatchesHeader: "Top Predicted Matches",
    emergencyAlertHeader: "CRITICAL ALERT: Seek Urgent Medical Attention",
    emergencyAlertDesc: "Your symptoms indicate high-risk cardiovascular or respiratory distress. Please seek emergency medical care immediately.",
    emergencyCallBtn: "Call Emergency Services (911)",
    matchedSymptomsLabel: "Matched Symptoms Analysis",
    precautionsHeader: "Recommended Self-Care & Precautions",
    doctorReferralHeader: "Recommended Specialist Referral",
    scheduleConsultBtn: "Schedule Teleconsultation",
    hospitalFinderHeader: "Hospital Finder (Near Me Radar)",
    hospitalFinderDesc: "Real-time routing mapped to your clinical diagnostics priority",
    bedsCount: "Beds Available",
    erWait: "ER Wait",
    chatbotTitle: "Clinical Support Chatbot (AegisBot)",
    chatbotPlaceholder: "Ask health queries (e.g., How to treat fever?)...",
    chatbotSend: "Send",
    chatbotDefaultWelcome: "Hello! I am AegisBot, your AI health guide. Ask me questions about symptoms or diagnostic support."
  },
  es: {
    heroBadge: "Portal de IA Clínica para Hackathon Nacional",
    heroTitle: "Sistema de Predicción de Enfermedades por IA",
    heroSubtitle: "Hable o ingrese sus síntomas. Nuestro motor de razonamiento clínico analiza grupos de síntomas, cruza bases de datos regionales y genera diagnósticos predictivos con precauciones.",
    accuracyLabel: "Precisión del Modelo",
    symptomsLabel: "Síntomas Mapeados",
    speedLabel: "Velocidad de Análisis",
    symptomInputHeader: "Terminal de Entrada de Síntomas",
    symptomInputDesc: "Hable o escriba los síntomas para comenzar el modelado de diagnóstico",
    searchPlaceholder: "Escriba síntomas (ej. fiebre, dolor de cabeza, dolor en el pecho...)",
    voiceListening: "Escuchando... Hable claramente.",
    voiceSpeechError: "Fallo de reconocimiento de voz. Intente de nuevo.",
    voiceNoMatch: "No se reconocieron síntomas coincidentes. Hable claro.",
    selectedSymptomsLabel: "Síntomas Seleccionados:",
    placeholderText: "No hay síntomas seleccionados. Toque el micrófono, busque arriba o haga clic en etiquetas rápidas.",
    commonSymptomsLabel: "Síntomas Comunes:",
    predictBtnText: "Ejecutar Diagnóstico de IA Clínica",
    scannerTitle: "Procesamiento de Análisis del Motor Clínico",
    scannerSubtitle: "Ejecutando modelo de emparejamiento de espacio vectorial...",
    resetBtnText: "Nueva Evaluación Clínica",
    evaluationHeader: "Resumen de Evaluación Clínica de IA",
    severityHeader: "Evaluación de Gravedad Calculada",
    severityLow: "BAJA",
    severityMedium: "MODERADA",
    severityHigh: "ALTA / CRÍTICA",
    topMatchesHeader: "Principales Coincidencias Predictivas",
    emergencyAlertHeader: "ALERTA CRÍTICA: Busque Atención Médica Urgente",
    emergencyAlertDesc: "Sus síntomas indican un riesgo cardiovascular o respiratorio grave. Por favor busque atención médica de emergencia de inmediato.",
    emergencyCallBtn: "Llamar a Servicios de Emergencia (911)",
    matchedSymptomsLabel: "Análisis de Síntomas Coincidentes",
    precautionsHeader: "Cuidado Personal y Precauciones Recomendadas",
    doctorReferralHeader: "Remisión Especialista Recomendada",
    scheduleConsultBtn: "Programar Teleconsulta",
    hospitalFinderHeader: "Buscador de Hospitales (Radar Cercano)",
    hospitalFinderDesc: "Rutas en tiempo real optimizadas según su prioridad clínica",
    bedsCount: "Camas Disponibles",
    erWait: "Espera de ER",
    chatbotTitle: "Chatbot de Apoyo Clínico (AegisBot)",
    chatbotPlaceholder: "Haga preguntas de salud (ej., ¿Cómo tratar la fiebre?)...",
    chatbotSend: "Enviar",
    chatbotDefaultWelcome: "¡Hola! Soy AegisBot, su asistente de salud con IA. Haga preguntas sobre síntomas o soporte de diagnóstico."
  },
  hi: {
    heroBadge: "राष्ट्रीय हैकाथॉन क्लिनिकल एआई पोर्टल",
    heroTitle: "एआई रोग पूर्वानुमान प्रणाली",
    heroSubtitle: "अपने लक्षण बोलें या टाइप करें। हमारा क्लिनिकल इंजन लक्षणों का विश्लेषण करता है, क्षेत्रीय डेटाबेस से मिलान करता है, और सावधानियों के साथ भविष्य कहने वाले निदान प्रदान करता है।",
    accuracyLabel: "मॉडल सटीकता",
    symptomsLabel: "मैप किए गए लक्षण",
    speedLabel: "विश्लेषण की गति",
    symptomInputHeader: "लक्षण इनपुट टर्मिनल",
    symptomInputDesc: "निदान मॉडलिंग शुरू करने के लिए लक्षण बोलें या टाइप करें",
    searchPlaceholder: "लक्षण दर्ज करें (जैसे बुखार, सिरदर्द, छाती में दर्द...)",
    voiceListening: "सुन रहा है... लक्षण स्पष्ट बोलें।",
    voiceSpeechError: "आवाज पहचानने में असमर्थ। पुनः प्रयास करें।",
    voiceNoMatch: "कोई लक्षण नहीं पहचाना जा सका। स्पष्ट बोलें।",
    selectedSymptomsLabel: "चयनित लक्षण:",
    placeholderText: "कोई लक्षण चयनित नहीं है। माइक दबाएं, ऊपर खोजें, या क्विक टैग पर क्लिक करें।",
    commonSymptomsLabel: "सामान्य लक्षण:",
    predictBtnText: "क्लिनिकल एआई निदान चलाएं",
    scannerTitle: "क्लिनिकल एआई इंजन प्रक्रिया जारी...",
    scannerSubtitle: "वेक्टर स्पेस मैचिंग मॉडल चल रहा है...",
    resetBtnText: "नया निदान मामला",
    evaluationHeader: "एआई क्लिनिकल मूल्यांकन सारांश",
    severityHeader: "परिकलित गंभीरता मूल्यांकन",
    severityLow: "कम",
    severityMedium: "मध्यम",
    severityHigh: "उच्च / गंभीर",
    topMatchesHeader: "शीर्ष अनुमानित परिणाम",
    emergencyAlertHeader: "गंभीर चेतावनी: तत्काल चिकित्सा सहायता लें",
    emergencyAlertDesc: "आपके लक्षण गंभीर हृदय या श्वसन संकट का संकेत देते हैं। कृपया तुरंत आपातकालीन चिकित्सा सहायता लें।",
    emergencyCallBtn: "आपातकालीन सेवा कॉल करें (102 / 911)",
    matchedSymptomsLabel: "लक्षण मिलान विश्लेषण",
    precautionsHeader: "अनुशंसित स्व-देखभाल और सावधानियां",
    doctorReferralHeader: "अनुशंसित विशेषज्ञ डॉक्टर",
    scheduleConsultBtn: "ऑनलाइन डॉक्टर परामर्श बुक करें",
    hospitalFinderHeader: "अस्पताल खोजक (आसपास का रडार)",
    hospitalFinderDesc: "आपके निदान की प्राथमिकता के अनुसार रीयल-टाइम अस्पताल रूटिंग",
    bedsCount: "उपलब्ध बेड",
    erWait: "ER प्रतीक्षा समय",
    chatbotTitle: "एआई स्वास्थ्य सहायक (AegisBot)",
    chatbotPlaceholder: "स्वास्थ्य संबंधी प्रश्न पूछें (जैसे, बुखार का इलाज कैसे करें?)...",
    chatbotSend: "भेजें",
    chatbotDefaultWelcome: "नमस्ते! मैं AegisBot हूं, आपका स्वास्थ्य सहायक। मुझसे लक्षणों या प्राथमिक चिकित्सा के बारे में प्रश्न पूछें।"
  }
};