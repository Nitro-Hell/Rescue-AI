import type { SimulatorScenario } from '../types';

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: 'earthquake',
    title: { en: 'Earthquake Preparedness Drill', hi: 'भूकंप तैयारी अभ्यास' },
    subtitle: {
      en: 'You are studying on the third floor of a school building when strong shaking starts.',
      hi: 'आप स्कूल की तीसरी मंजिल पर पढ़ रहे हैं तभी अचानक तेज भूकंप के झटके शुरू हो जाते हैं।',
    },
    duration: { en: '3 decisions', hi: '3 निर्णय' },
    difficulty: 'beginner',
    steps: [
      {
        id: 'eq-1',
        situation: {
          en: 'Your classroom desk vibrates loudly, the ceiling lights swing, and books begin falling from a tall shelf near the door.',
          hi: 'आपकी डेस्क जोर से कांप रही है, छत की लाइट हिल रही हैं और दरवाजे के पास रखी अलमारी से किताबें गिरने लगी हैं।',
        },
        prompt: { en: 'What is your immediate first action?', hi: 'आपका पहला तुरंत कदम क्या होगा?' },
        choices: [
          {
            id: 'eq-1a',
            text: { en: 'Sprint toward the staircase to get outside quickly.', hi: 'जल्दी बाहर निकलने के लिए सीढ़ियों की तरफ दौड़ें।' },
            points: 0,
            outcome: 'risky',
            explanation: {
              en: 'Running during active shaking increases the risk of falling on stairs, getting hit by falling glass or plaster, and causing a crowd stampede.',
              hi: 'तेज कंपन के दौरान दौड़ने से सीढ़ियों पर गिरने, टूटते कांच या मलबे की चपेट में आने और भगदड़ का खतरा बढ़ जाता है।',
            },
          },
          {
            id: 'eq-1b',
            text: { en: 'Drop under your sturdy desk, cover your head and neck, and hold on.', hi: 'मजबूत डेस्क के नीचे झुकें, सिर व गर्दन ढकें और डेस्क को थामे रहें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'Drop, Cover, and Hold On protects your head and vital organs from falling debris, which causes most earthquake injuries.',
              hi: 'झुकें, ढकें और थामे रहें विधि सिर और महत्वपूर्ण अंगों को गिरते मलबे से बचाती है, जो भूकंप में चोटों का मुख्य कारण होता है।',
            },
          },
          {
            id: 'eq-1c',
            text: { en: 'Stand directly beside the classroom window to check outside.', hi: 'बाहर देखने के लिए कक्षा की खिड़की के ठीक पास खड़े हो जाएं।' },
            points: 0,
            outcome: 'risky',
            explanation: {
              en: 'Glass windows can shatter sharply during seismic waves. Always stay far away from glass surfaces.',
              hi: 'भूकंपीय झटकों से कांच की खिड़कियां अचानक टूट सकती हैं। कांच से हमेशा दूर रहें।',
            },
          },
        ],
      },
      {
        id: 'eq-2',
        situation: {
          en: 'The shaking stops after 30 seconds. The corridor is dusty and a teacher asks everyone to evacuate to the open playground.',
          hi: '30 सेकंड बाद झटके रुक जाते हैं। गलियारे में धूल है और शिक्षक सभी को खुले मैदान में जाने को कहते हैं।',
        },
        prompt: { en: 'How should you exit the third floor?', hi: 'तीसरी मंजिल से आप कैसे बाहर निकलेंगे?' },
        choices: [
          {
            id: 'eq-2a',
            text: { en: 'Take the elevator because it is faster than walking down.', hi: 'जल्दी नीचे पहुंचने के लिए लिफ्ट का उपयोग करें।' },
            points: 0,
            outcome: 'risky',
            explanation: {
              en: 'Never use elevators after an earthquake. Power loss or jammed shafts can trap passengers, especially if aftershocks hit.',
              hi: 'भूकंप के बाद लिफ्ट का उपयोग कभी न करें। बिजली जाने या फ्रेम मुड़ने से आप अंदर फंस सकते हैं।',
            },
          },
          {
            id: 'eq-2b',
            text: { en: 'Walk down the stairs calmly in a line, watching for fallen debris.', hi: 'गिरते मलबे से बचते हुए शांति से कतार में सीढ़ियों से नीचे उतरें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'Staying calm on stairs prevents injuries and keeps exits clear for everyone, including students needing extra support.',
              hi: 'सीढ़ियों पर शांत रहकर उतरने से चोट नहीं लगती और सभी के लिए रास्ता सुरक्षित खुला रहता है।',
            },
          },
          {
            id: 'eq-2c',
            text: { en: 'Go back into the shelf area first to pack all textbooks.', hi: 'पहले अलमारी के पास जाकर सारी किताबें बैग में रखें।' },
            points: 4,
            outcome: 'partial',
            explanation: {
              en: 'Aftershocks can strike within minutes. Leave belongings behind and prioritize moving to an open safe area.',
              hi: 'कुछ ही मिनटों में आफ्टरशॉक्स आ सकते हैं। सामान छोड़कर सुरक्षित खुले स्थान पर जाना प्राथमिकता है।',
            },
          },
        ],
      },
      {
        id: 'eq-3',
        situation: {
          en: 'Everyone reaches the open playground safely. You want to tell your parents you are unharmed.',
          hi: 'सभी लोग सुरक्षित खुले मैदान में पहुंच जाते हैं। आप अपने माता-पिता को अपनी सुरक्षा की सूचना देना चाहते हैं।',
        },
        prompt: { en: 'What is the smartest way to communicate right now?', hi: 'इस समय संपर्क करने का सबसे समझदारी भरा तरीका क्या है?' },
        choices: [
          {
            id: 'eq-3a',
            text: { en: 'Keep calling repeatedly until the call connects.', hi: 'जब तक कॉल न लगे, लगातार बार-बार फोन करते रहें।' },
            points: 2,
            outcome: 'partial',
            explanation: {
              en: 'Repeated voice calls overload local cell towers needed for emergency responders and hospitals.',
              hi: 'बार-बार कॉल करने से मोबाइल नेटवर्क जाम हो जाता है जो आपातकालीन सेवाओं के लिए जरूरी है।',
            },
          },
          {
            id: 'eq-3b',
            text: { en: 'Send a short text/SMS message with your location and status.', hi: 'अपनी स्थिति और स्थान बताते हुए एक छोटा SMS संदेश भेजें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'Text messages require minimal network capacity, often get through when calls fail, and keep voice lines free for emergencies.',
              hi: 'SMS कम नेटवर्क में भी पहुंच जाता है और आपातकालीन सेवाओं के लिए फोन लाइन खुली रहती हैं।',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'flood',
    title: { en: 'Urban Flood Preparedness Drill', hi: 'शहरी बाढ़ तैयारी अभ्यास' },
    subtitle: {
      en: 'Heavy monsoon rain has lasted for 5 hours and street drains near your ground-floor home are overflowing.',
      hi: 'पिछले 5 घंटे से भारी मानसून बारिश हो रही है और आपके भूतल वाले घर के पास की नालियां उफन रही हैं।',
    },
    duration: { en: '3 decisions', hi: '3 निर्णय' },
    difficulty: 'beginner',
    steps: [
      {
        id: 'fl-1',
        situation: {
          en: 'Official weather alerts warn of rising water across low-lying lanes. Muddy water is beginning to seep under your front gate.',
          hi: 'आधिकारिक मौसम चेतावनी जारी हुई है और मटमैला पानी आपके घर के मुख्य गेट के नीचे से अंदर आने लगा है।',
        },
        prompt: { en: 'What should your household do first?', hi: 'आपके परिवार को सबसे पहले क्या करना चाहिए?' },
        choices: [
          {
            id: 'fl-1a',
            text: { en: 'Switch off the main electrical breaker if dry/safe, and move documents and kits upward.', hi: 'यदि सुरक्षित व सूखा हो तो मुख्य बिजली स्विच बंद करें और दस्तावेज व किट ऊपर रखें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'Shutting off electricity before water enters prevents electrocution and short-circuit fires, while keeping documents dry protects essentials.',
              hi: 'पानी घुसने से पहले बिजली बंद करने से करंट और शॉर्ट सर्किट का खतरा टलता है और जरूरी कागजात सुरक्षित रहते हैं।',
            },
          },
          {
            id: 'fl-1b',
            text: { en: 'Wait until water fills the living room before deciding.', hi: 'निर्णय लेने से पहले कमरे में पानी भरने का इंतजार करें।' },
            points: 0,
            outcome: 'risky',
            explanation: {
              en: 'Water can rise unexpectedly fast and trap residents or submerge electrical outlets.',
              hi: 'पानी अचानक तेजी से बढ़ सकता है और बिजली सॉकेट डूबने से बड़ा खतरा पैदा हो सकता है।',
            },
          },
        ],
      },
      {
        id: 'fl-2',
        situation: {
          en: 'Officials advise moving to the community shelter two streets uphill. One lane has fast-moving knee-deep water covering the road.',
          hi: 'प्रशासन दो गली ऊपर स्थित सामुदायिक आश्रय में जाने की सलाह देता है। एक गली में घुटनों तक तेज बहता पानी है।',
        },
        prompt: { en: 'How do you travel to the shelter?', hi: 'आप आश्रय स्थल तक कैसे जाएंगे?' },
        choices: [
          {
            id: 'fl-2a',
            text: { en: 'Walk carefully through the knee-deep moving water to save time.', hi: 'समय बचाने के लिए घुटनों तक बहते पानी के बीच से पैदल निकल जाएं।' },
            points: 0,
            outcome: 'risky',
            explanation: {
              en: 'Even 15 cm of fast-moving water can knock an adult over, and muddy water hides open drains, sharp debris, and live wires.',
              hi: 'मात्र 15 सेमी तेज बहता पानी भी किसी वयस्क को गिरा सकता है और गंदे पानी में खुले नाले व तार छिपे हो सकते हैं।',
            },
          },
          {
            id: 'fl-2b',
            text: { en: 'Take the longer dry elevated route recommended by local ward volunteers.', hi: 'स्थानीय स्वयंसेवकों द्वारा बताया गया लंबा लेकिन सूखा व ऊंचा रास्ता चुनें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'Avoiding moving floodwater completely is the single most effective way to prevent drowning and hidden-hazard injuries.',
              hi: 'बहते पानी से दूर रहना डूबने और छिपी चोटों से बचने का सबसे सुरक्षित तरीका है।',
            },
          },
        ],
      },
      {
        id: 'fl-3',
        situation: {
          en: 'Two days later the water recedes and you are permitted to return home. Tap water looks slightly cloudy.',
          hi: 'दो दिन बाद पानी उतरता है और आपको घर लौटने की अनुमति मिलती है। नल का पानी हल्का मटमैला दिख रहा है।',
        },
        prompt: { en: 'What is the safest step for drinking water and cleanup?', hi: 'पीने के पानी और सफाई के लिए सबसे सुरक्षित कदम क्या है?' },
        choices: [
          {
            id: 'fl-3a',
            text: { en: 'Drink stored sealed water or boil/treat water; wear shoes and gloves while cleaning.', hi: 'सील बंद या उबला/शुद्ध पानी पिएं और सफाई के दौरान जूते व दस्ताने पहनें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'Floodwater carries sewage and bacteria. Boiling/treating water and wearing protective gear prevents waterborne infections and cuts.',
              hi: 'बाढ़ के पानी में संक्रमण और जीवाणु हो सकते हैं। उबला पानी पीने और सुरक्षात्मक कपड़े पहनने से बीमारियों से बचाव होता है।',
            },
          },
          {
            id: 'fl-3b',
            text: { en: 'Let the tap run for 10 seconds and drink it directly.', hi: 'नल को 10 सेकंड चलाकर पानी सीधे पी लें।' },
            points: 0,
            outcome: 'risky',
            explanation: {
              en: 'Cloudy tap water after flooding may be contaminated and unsafe until officially cleared or properly boiled.',
              hi: 'बाढ़ के बाद मटमैला पानी दूषित हो सकता है। इसे उबालने या आधिकारिक पुष्टि के बिना न पिएं।',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'cyclone',
    title: { en: 'Coastal Cyclone Safety Drill', hi: 'तटीय चक्रवात सुरक्षा अभ्यास' },
    subtitle: {
      en: 'A severe cyclone warning is issued for your coastal town with expected landfall tonight.',
      hi: 'आपके तटीय शहर के लिए गंभीर चक्रवात की चेतावनी जारी की गई है और आज रात तूफान टकराने की संभावना है।',
    },
    duration: { en: '3 decisions', hi: '3 निर्णय' },
    difficulty: 'intermediate',
    steps: [
      {
        id: 'cy-1',
        situation: {
          en: 'You still have 6 hours before strong winds arrive. Several flowerpots, plastic chairs, and a loose metal sheet sit on your terrace.',
          hi: 'तेज हवाएं आने में अभी 6 घंटे हैं। आपकी छत पर कई गमले, प्लास्टिक की कुर्सियां और एक ढीली टिन की चादर रखी है।',
        },
        prompt: { en: 'What preparation step matters most right now?', hi: 'अभी सबसे महत्वपूर्ण तैयारी क्या है?' },
        choices: [
          {
            id: 'cy-1a',
            text: { en: 'Bring loose items indoors or tie them securely, charge devices, and prepare water.', hi: 'ढीली वस्तुओं को अंदर रखें या मजबूती से बांधें, डिवाइस चार्ज करें और पानी तैयार रखें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'During cyclones, loose terrace items turn into dangerous flying projectiles capable of shattering windows or injuring people.',
              hi: 'चक्रवात के दौरान छत का ढीला सामान हवा में उड़कर खतरनाक प्रक्षेपास्त्र बन सकता है।',
            },
          },
          {
            id: 'cy-1b',
            text: { en: 'Leave terrace items outside because they are heavy enough not to move.', hi: 'सामान को भारी समझकर छत पर ही छोड़ दें।' },
            points: 0,
            outcome: 'risky',
            explanation: {
              en: 'High cyclone gusts easily lift heavy chairs, planters, and roofing sheets.',
              hi: 'चक्रवाती हवा के झोंके भारी कुर्सियों, गमलों और टिन की चादरों को आसानी से उड़ा सकते हैं।',
            },
          },
        ],
      },
      {
        id: 'cy-2',
        situation: {
          en: 'Midnight arrives. After two hours of howling winds, everything outside suddenly becomes completely quiet and calm.',
          hi: 'आधी रात का समय है। दो घंटे तेज हवा चलने के बाद अचानक बाहर पूरी तरह शांति हो जाती है।',
        },
        prompt: { en: 'How should your family respond to the sudden calm?', hi: 'इस अचानक आई शांति पर परिवार को क्या करना चाहिए?' },
        choices: [
          {
            id: 'cy-2a',
            text: { en: 'Step outside on the balcony to inspect damage since the storm must be over.', hi: 'तूफान खत्म मानकर नुकसान देखने बालकनी या बाहर निकल जाएं।' },
            points: 0,
            outcome: 'risky',
            explanation: {
              en: 'Sudden calm often means the eye of the cyclone is passing overhead. Ferocious winds return from the opposite direction shortly after.',
              hi: 'अचानक शांति चक्रवात की "आंख" (केंद्र) हो सकती है। कुछ ही समय बाद विपरीत दिशा से उतनी ही तेज हवाएं लौटती हैं।',
            },
          },
          {
            id: 'cy-2b',
            text: { en: 'Remain inside the strongest interior room until officials issue an all-clear.', hi: 'आधिकारिक "ऑल क्लियर" सूचना मिलने तक मजबूत भीतरी कमरे में ही रहें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'Waiting inside through the eye protects your family when the second, opposite eyewall strikes abruptly.',
              hi: 'अंदर रुकने से तूफान के दूसरे हिस्से की अचानक लौटने वाली तेज हवाओं से सुरक्षा मिलती है।',
            },
          },
        ],
      },
      {
        id: 'cy-3',
        situation: {
          en: 'By morning the official alert is lifted. Walking out to clear debris, you see a wet electric cable lying across a puddle near the gate.',
          hi: 'सुबह चेतावनी हटा ली जाती है। बाहर निकलते समय आपको गेट के पास पानी के गड्ढे में एक टूटा बिजली का तार पड़ा दिखता है।',
        },
        prompt: { en: 'What is the safest action?', hi: 'सबसे सुरक्षित कदम क्या है?' },
        choices: [
          {
            id: 'cy-3a',
            text: { en: 'Use a wooden stick to push it out of the way.', hi: 'लकड़ी की छड़ी से उसे रास्ते से हटा दें।' },
            points: 0,
            outcome: 'risky',
            explanation: {
              en: 'Wet wood conducts electricity and energized puddles can electrocute anyone nearby. Never touch downed lines.',
              hi: 'भीगी लकड़ी में बिजली प्रवाहित हो सकती है और पानी में करंट फैल सकता है। टूटे तारों को कभी न छुएं।',
            },
          },
          {
            id: 'cy-3b',
            text: { en: 'Stay far back, warn neighbors away, and report it to electricity authorities or 112.', hi: 'दूर रहें, पड़ोसियों को सतर्क करें और बिजली विभाग या 112 को सूचना दें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'Treating every downed line as live and keeping everyone clear until professionals isolate power saves lives.',
              hi: 'हर गिरे तार को जीवित (करंट युक्त) मानकर दूर रहना और विशेषज्ञों को सूचना देना जीवन बचाता है।',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'fire',
    title: { en: 'Indoor Fire Safety Drill', hi: 'घरेलू आग सुरक्षा अभ्यास' },
    subtitle: {
      en: 'Thick smoke begins pouring from an electrical panel in the apartment hallway.',
      hi: 'अपार्टमेंट के गलियारे में एक बिजली पैनल से अचानक घना धुआं निकलने लगता है।',
    },
    duration: { en: '3 decisions', hi: '3 निर्णय' },
    difficulty: 'intermediate',
    steps: [
      {
        id: 'fr-1',
        situation: {
          en: 'You spot flickering orange sparks inside the electrical panel and the smoke alarm sounds loudly.',
          hi: 'बिजली पैनल के अंदर नारंगी चिंगारियां दिख रही हैं और स्मोक अलार्म जोर से बजने लगता है।',
        },
        prompt: { en: 'What should you do FIRST?', hi: 'आपको सबसे पहले क्या करना चाहिए?' },
        choices: [
          {
            id: 'fr-1a',
            text: { en: 'Throw a bucket of water directly onto the electrical panel.', hi: 'बिजली के पैनल पर तुरंत एक बाल्टी पानी फेंक दें।' },
            points: 0,
            outcome: 'risky',
            explanation: {
              en: 'Never throw water on an electrical fire! Water conducts electricity and causes severe electrocution and explosive arcing.',
              hi: 'बिजली की आग पर पानी कभी न डालें! पानी से करंट लग सकता है और आग और खतरनाक हो सकती है।',
            },
          },
          {
            id: 'fr-1b',
            text: { en: 'Alert everyone nearby, evacuate immediately, and call Fire Service (101 / 112) from a safe spot.', hi: 'सभी को सतर्क करें, तुरंत बाहर निकलें और सुरक्षित स्थान से 101/112 पर कॉल करें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'Alerting occupants and getting everyone out fast is the safest priority; trained firefighters handle energized electrical fires safely.',
              hi: 'सभी को सतर्क करके बाहर निकालना सबसे सुरक्षित कदम है; बिजली की आग को प्रशिक्षित दमकलकर्मी सुरक्षित रूप से बुझाते हैं।',
            },
          },
        ],
      },
      {
        id: 'fr-2',
        situation: {
          en: 'Light gray smoke begins filling the upper half of the corridor leading to the exit staircase.',
          hi: 'बाहर जाने वाली सीढ़ियों तक जाने वाले गलियारे के ऊपरी हिस्से में हल्का धुआं भरने लगता है।',
        },
        prompt: { en: 'How do you move through the smoky corridor?', hi: 'धुएं से भरे गलियारे से आप कैसे निकलेंगे?' },
        choices: [
          {
            id: 'fr-2a',
            text: { en: 'Stay low (crawl or crouch) below the smoke layer and cover your nose/mouth with a cloth.', hi: 'धुएं की परत से नीचे झुककर या रेंगकर चलें और मुंह-नाक पर कपड़ा रखें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'Heat and toxic smoke rise toward the ceiling. The cleanest, coolest air is closest to the floor.',
              hi: 'गर्मी और जहरीला धुआं छत की तरफ उठता है। सबसे साफ और ठंडी हवा फर्श के पास होती है।',
            },
          },
          {
            id: 'fr-2b',
            text: { en: 'Walk upright and run fast while holding your breath.', hi: 'सीधे खड़े होकर सांस रोकते हुए तेजी से दौड़ें।' },
            points: 3,
            outcome: 'partial',
            explanation: {
              en: 'Thick smoke drastically reduces visibility and contains toxic gases; running upright increases inhalation and trip risk.',
              hi: 'सीधे खड़े रहने से धुआं जल्दी सांस में जाता है और कम दिखने के कारण गिरने का खतरा बढ़ जाता है।',
            },
          },
        ],
      },
      {
        id: 'fr-3',
        situation: {
          en: 'Before opening the closed exit stairwell door, you want to check if fire is on the other side.',
          hi: 'सीढ़ियों का बंद दरवाजा खोलने से पहले आप जांचना चाहते हैं कि दूसरी तरफ आग तो नहीं है।',
        },
        prompt: { en: 'How should you test the door?', hi: 'दरवाजे की जांच आप कैसे करेंगे?' },
        choices: [
          {
            id: 'fr-3a',
            text: { en: 'Feel the door and handle carefully with the back of your hand—do not open if hot.', hi: 'हाथ के पिछले हिस्से से दरवाजा व हैंडल जांचें—गर्म होने पर न खोलें।' },
            points: 10,
            outcome: 'safe',
            explanation: {
              en: 'Using the back of your hand avoids involuntary gripping if metal is hot. If the door is warm, use an alternate exit or shelter and signal rescuers.',
              hi: 'हाथ के पिछले हिस्से से जांचने पर जलने पर पकड़ने का जोखिम नहीं रहता। गर्म होने पर वैकल्पिक रास्ता चुनें।',
            },
          },
          {
            id: 'fr-3b',
            text: { en: 'Push the door wide open immediately so you can see inside.', hi: 'अंदर देखने के लिए दरवाजा तुरंत पूरा खोल दें।' },
            points: 0,
            outcome: 'risky',
            explanation: {
              en: 'Opening a hot door can feed fresh oxygen to flames and cause a sudden dangerous flash or smoke rush.',
              hi: 'गर्म दरवाजा खोलने से आग को ताजी ऑक्सीजन मिल सकती है जिससे लपटें अचानक बाहर आ सकती हैं।',
            },
          },
        ],
      },
    ],
  },
];
