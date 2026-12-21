import type { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    difficulty: 'beginner',
    topic: 'earthquake',
    question: {
      en: 'What is the recommended immediate safety action if you are indoors during an earthquake?',
      hi: 'भूकंप के दौरान घर या इमारत के अंदर होने पर सबसे अनुशंसित कदम क्या है?',
    },
    options: {
      en: [
        'Run immediately to the elevator',
        'Drop, Cover, and Hold On under sturdy furniture',
        'Stand beside a glass window to watch outside',
        'Rush outside while the floor is shaking',
      ],
      hi: [
        'तुरंत लिफ्ट की ओर दौड़ें',
        'मजबूत फर्नीचर के नीचे झुकें, ढकें और थामे रहें',
        'बाहर देखने के लिए कांच की खिड़की के पास खड़े हों',
        'फर्श हिलते समय तुरंत बाहर भाग जाएं',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Most earthquake injuries are caused by falling objects and shattering glass. Dropping low, covering your head/neck under sturdy furniture, and holding on gives the best protection.',
      hi: 'भूकंप में अधिकांश चोटें गिरते सामान और टूटते कांच से लगती हैं। झुकने, सिर ढकने और मजबूत फर्नीचर थामने से सबसे बेहतर सुरक्षा मिलती है।',
    },
  },
  {
    id: 'q2',
    difficulty: 'beginner',
    topic: 'general',
    question: {
      en: 'Which single national emergency helpline number connects police, fire, and ambulance services in India?',
      hi: 'भारत में पुलिस, अग्निशमन और एम्बुलेंस सेवाओं को जोड़ने वाला एकीकृत राष्ट्रीय आपातकालीन नंबर कौन सा है?',
    },
    options: {
      en: ['112', '104', '109', '119'],
      hi: ['112', '104', '109', '119'],
    },
    correctIndex: 0,
    explanation: {
      en: '112 is India’s unified National Emergency Number (ERSS), alongside dedicated service lines 101 for Fire and 108 for Ambulance (availability can vary by state).',
      hi: '112 भारत का एकीकृत राष्ट्रीय आपातकालीन नंबर है। इसके साथ अग्निशमन के लिए 101 और एम्बुलेंस के लिए 108 उपलब्ध हैं।',
    },
  },
  {
    id: 'q3',
    difficulty: 'beginner',
    topic: 'flood',
    question: {
      en: 'Why should you never walk or drive through fast-moving floodwater?',
      hi: 'तेज बहते बाढ़ के पानी में पैदल चलने या वाहन चलाने से क्यों बचना चाहिए?',
    },
    options: {
      en: [
        'It only damages shoes and tires',
        'Even 15 cm of moving water can knock a person down and hide open drains',
        'It cools the vehicle engine too quickly',
        'It slows down local traffic signals',
      ],
      hi: [
        'इससे केवल जूते और टायर खराब होते हैं',
        'मात्र 15 सेमी तेज पानी भी व्यक्ति को गिरा सकता है और खुले नाले छिपा सकता है',
        'इससे वाहन का इंजन जल्दी ठंडा हो जाता है',
        'इससे ट्रैफिक सिग्नल धीमे हो जाते हैं',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Moving water carries surprising force and conceals open manholes, sharp debris, deep washouts, and downed electrical wires.',
      hi: 'बहते पानी में बहुत ताकत होती है और मटमैले पानी के नीचे खुले मैनहोल, गहरे गड्ढे और बिजली के तार छिपे हो सकते हैं।',
    },
  },
  {
    id: 'q4',
    difficulty: 'beginner',
    topic: 'general',
    question: {
      en: 'Why is a battery flashlight safer than candles during a power outage after an earthquake?',
      hi: 'भूकंप के बाद बिजली जाने पर मोमबत्ती की तुलना में टॉर्च अधिक सुरक्षित क्यों है?',
    },
    options: {
      en: [
        'Flashlights are heavier than candles',
        'Candles can ignite hidden gas leaks and cause fires',
        'Flashlights work underwater only',
        'Candles attract mosquitoes',
      ],
      hi: [
        'टॉर्च मोमबत्ती से भारी होती है',
        'मोमबत्ती छिपे हुए गैस रिसाव में आग लगा सकती है',
        'टॉर्च केवल पानी के अंदर काम करती है',
        'मोमबत्ती मच्छरों को आकर्षित करती है',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Earthquakes can crack gas pipes inside walls or kitchens. Open flames like matches or candles risk igniting leaking gas.',
      hi: 'भूकंप के दौरान गैस पाइपों में रिसाव हो सकता है। माचिस या मोमबत्ती की लौ से तुरंत आग लग सकती है।',
    },
  },
  {
    id: 'q5',
    difficulty: 'beginner',
    topic: 'heatwave',
    question: {
      en: 'Which of the following is the safest everyday practice during a severe heatwave warning?',
      hi: 'भीषण लू (हीटवेव) की चेतावनी के दौरान सबसे सुरक्षित आदत कौन सी है?',
    },
    options: {
      en: [
        'Wait until you feel very thirsty before drinking water',
        'Exercise outdoors between 12 PM and 3 PM',
        'Drink water regularly, wear light cotton clothes, and stay in shade',
        'Rest inside a parked car with windows rolled up',
      ],
      hi: [
        'बहुत तेज प्यास लगने पर ही पानी पिएं',
        'दोपहर 12 से 3 बजे के बीच बाहर व्यायाम करें',
        'नियमित पानी पिएं, हल्के सूती कपड़े पहनें और छाया में रहें',
        'बंद शीशों वाली खड़ी कार में आराम करें',
      ],
    },
    correctIndex: 2,
    explanation: {
      en: 'Regular hydration (including ORS if sweating heavily), breathable light clothing, and avoiding peak afternoon sun reduce heat exhaustion and heatstroke risks.',
      hi: 'नियमित पानी पीना (जरूरत पर ORS), हल्के सूती कपड़े और दोपहर की धूप से बचाव लू व हीटस्ट्रोक के जोखिम को कम करता है।',
    },
  },
  {
    id: 'q6',
    difficulty: 'intermediate',
    topic: 'cyclone',
    question: {
      en: 'During a cyclone, winds suddenly stop completely for 20 minutes. What does this usually mean?',
      hi: 'चक्रवात के दौरान अचानक 20 मिनट के लिए हवा पूरी तरह शांत हो जाती है। इसका आमतौर पर क्या अर्थ है?',
    },
    options: {
      en: [
        'The cyclone has completely ended and everyone can go outside',
        'The eye of the cyclone may be passing; dangerous winds can return from the opposite direction',
        'It is now safe to drive along the beach',
        'Power lines are automatically repaired',
      ],
      hi: [
        'चक्रवात समाप्त हो गया है और बाहर घूमना सुरक्षित है',
        'चक्रवात की आंख (केंद्र) गुजर रही हो सकती है; विपरीत दिशा से तेज हवाएं लौट सकती हैं',
        'समुद्र तट के पास गाड़ी चलाना सुरक्षित है',
        'बिजली की लाइनें स्वतः ठीक हो गई हैं',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'The eye of a cyclone is temporarily calm, but the surrounding eyewall brings the most destructive winds immediately afterward. Stay sheltered until official clearance.',
      hi: 'चक्रवात की आंख अस्थायी रूप से शांत होती है, लेकिन इसके तुरंत बाद विपरीत दिशा से विनाशकारी हवाएं आती हैं। आधिकारिक सूचना तक अंदर रहें।',
    },
  },
  {
    id: 'q7',
    difficulty: 'intermediate',
    topic: 'landslide',
    question: {
      en: 'Which combination of signs strongly warns of an approaching landslide on a hilly slope?',
      hi: 'पहाड़ी ढलान पर आने वाले भूस्खलन के मजबूत चेतावनी संकेत कौन से हैं?',
    },
    options: {
      en: [
        'Clear skies and dry soil',
        'Widening cracks in ground/walls, tilting trees, and sudden muddy springs',
        'Gentle evening breeze and cooler air',
        'Birds singing near the road',
      ],
      hi: [
        'साफ आसमान और सूखी मिट्टी',
        'जमीन/दीवारों में बढ़ती दरारें, झुकते पेड़ और अचानक मटमैले झरने',
        'शाम की हल्की ठंडी हवा',
        'सड़क किनारे पक्षियों की आवाज',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'New ground fissures, tilting poles or trees, sticking doors, and muddy runoff indicate shifting soil beneath the slope.',
      hi: 'नई दरारें, झुकते पेड़ या खंभे, और अचानक मटमैले पानी का रिसाव मिट्टी खिसकने के गंभीर संकेत हैं।',
    },
  },
  {
    id: 'q8',
    difficulty: 'intermediate',
    topic: 'wildfire',
    question: {
      en: 'If thick smoke fills a hallway during a building fire, how should you move toward the exit?',
      hi: 'आग लगने पर अगर गलियारे में घना धुआं भर जाए, तो निकास की ओर कैसे बढ़ना चाहिए?',
    },
    options: {
      en: [
        'Stand tall and take deep breaths to walk faster',
        'Use the elevator to skip smoky floors',
        'Stay low near the floor beneath the rising smoke and cover your nose/mouth',
        'Open every window to let flames spread cleanly',
      ],
      hi: [
        'सीधे खड़े होकर लंबी सांसें लें और तेज चलें',
        'धुएं वाली मंजिल छोड़ने के लिए लिफ्ट लें',
        'उठते धुएं से नीचे फर्श के करीब झुककर चलें और मुंह-नाक ढकें',
        'हर खिड़की खोल दें',
      ],
    },
    correctIndex: 2,
    explanation: {
      en: 'Hot smoke and toxic gases rise toward the ceiling, leaving cooler, clearer air near the floor where you can see and breathe better.',
      hi: 'गर्म धुआं और जहरीली गैसें ऊपर उठती हैं, इसलिए फर्श के पास हवा अपेक्षाकृत साफ और ठंडी होती है।',
    },
  },
  {
    id: 'q9',
    difficulty: 'intermediate',
    topic: 'general',
    question: {
      en: 'Why is sending an SMS text message recommended over calling after a major disaster?',
      hi: 'बड़ी आपदा के बाद कॉल करने के बजाय SMS संदेश भेजने की सलाह क्यों दी जाती है?',
    },
    options: {
      en: [
        'SMS requires less network bandwidth and keeps voice lines open for emergencies',
        'SMS messages never require a battery',
        'Voice calls cannot travel more than 1 kilometer',
        'SMS automatically alerts local hospitals',
      ],
      hi: [
        'SMS कम नेटवर्क उपयोग करता है और आपातकालीन सेवाओं के लिए फोन लाइन खुली रहती हैं',
        'SMS भेजने के लिए बैटरी नहीं लगती',
        'कॉल 1 किलोमीटर से दूर नहीं जाती',
        'SMS अपने आप अस्पतालों को सूचित कर देता है',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Network congestion happens rapidly during emergencies. Short text messages slip through narrow bandwidth while keeping voice channels available for rescue dispatch.',
      hi: 'आपातकाल में नेटवर्क जल्दी व्यस्त हो जाता है। छोटे SMS कम बैंडविड्थ में भी पहुंच जाते हैं और कॉल लाइनें बचाव कार्य के लिए खाली रहती हैं।',
    },
  },
  {
    id: 'q10',
    difficulty: 'intermediate',
    topic: 'flood',
    question: {
      en: 'What is the safest way to handle an electrical fire panel sparking indoors?',
      hi: 'घर या इमारत के भीतर बिजली पैनल में चिंगारी और आग लगने पर सबसे सुरक्षित कदम क्या है?',
    },
    options: {
      en: [
        'Pour cold tap water straight onto the wires',
        'Alert others, evacuate immediately, and call 101 / 112 from a safe place',
        'Wrap the sparks in a damp bedsheet',
        'Stand close and blow hard to cool the panel',
      ],
      hi: [
        'तारों पर सीधे ठंडा पानी डाल दें',
        'सभी को सतर्क करें, तुरंत बाहर निकलें और सुरक्षित जगह से 101/112 पर कॉल करें',
        'गीली चादर से चिंगारियां ढक दें',
        'पास खड़े होकर फूंक मारें',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Never throw water on electrical fires—it conducts electricity and risks fatal shock. Evacuating everyone and calling trained fire responders is the safest response.',
      hi: 'बिजली की आग पर पानी कभी न डालें क्योंकि इससे गंभीर करंट लग सकता है। सभी को सुरक्षित बाहर निकालना और दमकल सेवा (101/112) को बुलाना सबसे सुरक्षित है।',
    },
  },
];
