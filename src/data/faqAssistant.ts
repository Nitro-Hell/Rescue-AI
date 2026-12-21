import type { Language } from '../types';

interface FAQEntry {
  keywords: string[];
  en: string;
  hi: string;
}

const FAQ_ENTRIES: FAQEntry[] = [
  {
    keywords: ['kit', 'pack', '72', 'bag', 'supply', 'supplies', 'किट', 'सामान', 'बैग', '72 घंटे'],
    en: `A practical 72-hour emergency kit should include:\n• Clean drinking water (at least 3L per person per day) and ORS packets.\n• Non-perishable food such as biscuits, nuts, or dry snacks.\n• First-aid kit, antiseptic wipes, bandages, and essential personal medicines.\n• Flashlight with spare batteries (avoid candles after earthquakes/gas leaks).\n• Whistle, N95/dust masks, battery radio, and charged power bank.\n• Waterproof pouch with copies of IDs, medical notes, and emergency contact card.`,
    hi: `एक व्यावहारिक 72 घंटे की आपातकालीन किट में ये वस्तुएं रखें:\n• साफ पीने का पानी (कम से कम 3 लीटर प्रति व्यक्ति/दिन) और ORS पैकेट।\n• सूखा भोजन जैसे बिस्कुट, भुने चने या सूखे मेवे।\n• प्राथमिक चिकित्सा किट, पट्टियां, एंटीसेप्टिक और नियमित दवाइयां।\n• टॉर्च और अतिरिक्त बैटरियां (भूकंप/गैस रिसाव में मोमबत्ती से बचें)।\n• सीटी, N95/डस्ट मास्क, बैटरी वाला रेडियो और चार्ज पावर बैंक।\n• वाटरप्रूफ पाउच में पहचान पत्र, मेडिकल पर्चियां और संपर्क कार्ड।`,
  },
  {
    keywords: ['earthquake', 'quake', 'shake', 'tremor', 'drop', 'भूकंप', 'कंपन', 'झटके'],
    en: `If you are indoors during an earthquake:\n• Drop to your hands and knees.\n• Take Cover under a sturdy desk or table and shield your head and neck.\n• Hold On until the shaking stops completely.\n• Stay away from glass windows, tall shelves, and hanging lights.\n• Never run outside during active shaking and never use elevators afterward.\n• Expect aftershocks and use SMS text messages instead of voice calls.`,
    hi: `भूकंप के समय घर या इमारत के अंदर हों तो:\n• घुटनों के बल झुकें (Drop)।\n• मजबूत मेज या डेस्क के नीचे जाएं और सिर व गर्दन ढकें (Cover)।\n• झटके पूरी तरह रुकने तक उसे थामे रहें (Hold On)।\n• कांच की खिड़कियों, ऊंची अलमारियों और झूमरों से दूर रहें।\n• कंपन के दौरान बाहर न दौड़ें और लिफ्ट का उपयोग कभी न करें।\n• आफ्टरशॉक्स के लिए सतर्क रहें और कॉल के बजाय SMS भेजें।`,
  },
  {
    keywords: ['flood', 'monsoon', 'rain', 'drain', 'water', 'बाढ़', 'मानसून', 'बारिश', 'जलभराव'],
    en: `Key flood preparedness and safety steps:\n• Identify high-ground evacuation routes before monsoon rains peak.\n• Store vital documents in sealed waterproof pouches above floor level.\n• Switch off main electricity and gas valves if safe before water enters.\n• Never walk, swim, or drive through moving floodwater—15 cm of fast water can knock an adult down.\n• Afterward, treat or boil cloudy drinking water and stay clear of downed wires.`,
    hi: `बाढ़ से तैयारी और सुरक्षा के मुख्य कदम:\n• भारी मानसून से पहले ऊंचे स्थान तक जाने के सुरक्षित रास्ते तय करें।\n• महत्वपूर्ण दस्तावेज वाटरप्रूफ पाउच में फर्श से ऊंचाई पर रखें।\n• पानी घुसने से पहले, यदि सुरक्षित हो, तो बिजली और गैस के मुख्य स्विच बंद करें।\n• बहते पानी में कभी पैदल न चलें और न वाहन चलाएं—15 सेमी तेज पानी भी गिरा सकता है।\n• बाद में पीने का पानी उबालकर या शुद्ध करके पिएं और गिरे तारों से दूर रहें।`,
  },
  {
    keywords: ['cyclone', 'hurricane', 'storm', 'wind', 'eye', 'चक्रवात', 'तूफान', 'आंधी', 'आंख'],
    en: `When a cyclone warning is issued:\n• Bring loose outdoor objects (flowerpots, chairs, metal sheets) indoors or secure them.\n• Charge phones and power banks and prepare 3 days of drinking water.\n• Shelter in the strongest interior room away from windows and glass doors.\n• Do NOT go outside during a sudden calm—it may be the eye of the cyclone and fierce winds return rapidly.\n• Stay clear of fallen power lines even after the storm clears.`,
    hi: `चक्रवात की चेतावनी मिलने पर:\n• बाहर रखे ढीले सामान (गमले, कुर्सियां, टिन चादर) अंदर लाएं या मजबूती से बांधें।\n• फोन व पावर बैंक चार्ज रखें और 3 दिन का पीने का पानी जमा करें।\n• खिड़कियों व कांच के दरवाजों से दूर मजबूत भीतरी कमरे में रहें।\n• अचानक शांति होने पर बाहर न निकलें—यह चक्रवात की आंख हो सकती है, तेज हवाएं फिर लौट सकती हैं।\n• तूफान के बाद गिरे हुए बिजली के तारों से दूर रहें।`,
  },
  {
    keywords: ['landslide', 'hill', 'slope', 'rock', 'mudslide', 'भूस्खलन', 'पहाड़', 'ढलान', 'चट्टान'],
    en: `Landslide awareness and safety:\n• Watch for widening cracks in slopes/walls, tilting trees, sticking doors, or sudden muddy springs.\n• Avoid stopping beneath steep overhangs during heavy monsoon rain.\n• Move immediately away from sliding debris toward higher, stable ground.\n• Secondary slides frequently follow the first—stay out of the area until officials inspect it.`,
    hi: `भूस्खलन जागरूकता और सुरक्षा:\n• ढलानों/दीवारों में नई दरारें, झुकते पेड़, अटकते दरवाजे या मटमैले झरनों पर ध्यान दें।\n• भारी बारिश में खड़ी पहाड़ी चट्टानों के नीचे न रुकें।\n• खिसकते मलबे के रास्ते से तुरंत दूर स्थिर व ऊंची जमीन पर जाएं।\n• पहले भूस्खलन के बाद दूसरा भी हो सकता है—अधिकारियों की जांच तक दूर रहें।`,
  },
  {
    keywords: ['wildfire', 'forest fire', 'smoke', 'fire', 'burn', 'वनाग्नि', 'आग', 'धुआं', 'जंगल'],
    en: `Fire and wildfire safety essentials:\n• For electrical fires, NEVER throw water—alert everyone, evacuate, and call 101 or 112.\n• In smoky corridors, stay low near the floor where air is cleaner and cover your nose/mouth.\n• Check closed doors with the back of your hand before opening; do not open if hot.\n• Keep dry leaves cleared away from buildings and carry N95 masks during wildfire smoke advisories.`,
    hi: `आग और वनाग्नि से सुरक्षा के नियम:\n• बिजली की आग पर पानी कभी न डालें—सभी को सतर्क कर बाहर निकलें और 101 या 112 पर कॉल करें।\n• धुएं से भरे रास्ते में फर्श के करीब झुककर चलें और मुंह-नाक पर कपड़ा रखें।\n• बंद दरवाजा खोलने से पहले हाथ के पिछले हिस्से से गर्मी जांचें; गर्म होने पर न खोलें।\n• इमारत के पास सूखे पत्ते न जमा होने दें और धुएं में N95 मास्क का उपयोग करें।`,
  },
  {
    keywords: ['heat', 'heatwave', 'heatstroke', 'sun', 'exhaustion', 'लू', 'गर्मी', 'हीटवेव', 'हीटस्ट्रोक', 'धूप'],
    en: `Heat exhaustion vs. heatstroke:\n• Heat exhaustion: heavy sweating, fatigue, dizziness, nausea. Move to shade, loosen clothes, sip cool water or ORS.\n• Heatstroke (medical emergency): hot flushed/dry skin, confusion, fainting, or temperature above 40°C. Call 108/112 immediately and cool the person with damp cloths in shade.\n• Prevent heat stress by drinking water regularly, wearing light cotton clothes, and scheduling outdoor tasks early or late.`,
    hi: `हीट एग्जॉशन बनाम हीटस्ट्रोक:\n• हीट एग्जॉशन: अधिक पसीना, थकान, चक्कर, मतली। छाया में जाएं, ढीले कपड़े पहनें और ठंडा पानी या ORS पिएं।\n• हीटस्ट्रोक (मेडिकल इमरजेंसी): बहुत गर्म/लाल त्वचा, भ्रम, बेहोशी या 40°C से अधिक तापमान। तुरंत 108/112 पर कॉल करें और छाया में गीले कपड़े से शरीर ठंडा करें।\n• बचाव के लिए नियमित पानी पिएं, हल्के सूती कपड़े पहनें और दोपहर की तेज धूप से बचें।`,
  },
  {
    keywords: ['elevator', 'lift', 'stairs', 'लिफ्ट', 'सीढ़ी', 'सीढ़ियां'],
    en: `Avoid elevators during fires and earthquakes because:\n• Sudden power cuts can trap you inside the shaft.\n• Smoke rises rapidly into vertical elevator shafts, creating severe breathing hazards.\n• Earthquake shaking can misalign guide rails and jam doors.\nAlways use marked emergency staircases calmly instead.`,
    hi: `आग या भूकंप के दौरान लिफ्ट से इसलिए बचना चाहिए:\n• अचानक बिजली जाने पर आप अंदर फंस सकते हैं।\n• धुआं लिफ्ट शाफ्ट में तेजी से ऊपर भरता है जो जानलेवा हो सकता है।\n• भूकंप के कंपन से लिफ्ट की रेलिंग टेढ़ी हो सकती है और दरवाजे अटक सकते हैं।\nहमेशा शांत रहकर सीढ़ियों का उपयोग करें।`,
  },
  {
    keywords: ['number', 'call', '112', '101', '108', 'helpline', 'contact', 'emergency', 'नंबर', 'हेल्पलाइन', 'कॉल', 'संपर्क'],
    en: `Key emergency numbers in India (availability may vary by location):\n• 112 — National Emergency Helpline (Police, Fire, Ambulance)\n• 101 — Fire & Rescue Service\n• 108 — Ambulance & Medical Emergency\nMove to safety first, speak calmly, give your exact landmark/location, and stay on the line until asked to hang up. RescueX AI does not place calls automatically.`,
    hi: `भारत के मुख्य आपातकालीन नंबर (उपलब्धता स्थान के अनुसार भिन्न हो सकती है):\n• 112 — राष्ट्रीय आपातकालीन हेल्पलाइन (पुलिस, आग, एम्बुलेंस)\n• 101 — अग्निशमन एवं बचाव सेवा\n• 108 — एम्बुलेंस एवं चिकित्सा आपातकाल\nपहले सुरक्षित स्थान पर जाएं, शांत रहें, सटीक पहचान चिह्न बताएं और पुष्टि तक कॉल न काटें।`,
  },
];

export function getLocalDemoReply(question: string, language: Language): string {
  const normalized = question.toLowerCase();

  let bestEntry: FAQEntry | null = null;
  let bestScore = 0;

  for (const entry of FAQ_ENTRIES) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += kw.length > 3 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  const reminder =
    language === 'hi'
      ? '\n\nनोट: यह उत्तर स्थानीय शैक्षिक डेमो मोड से है। वास्तविक आपातकाल में 112 पर कॉल करें।'
      : '\n\nNote: This reply comes from local educational demo mode. For a real emergency, contact local authorities or call 112.';

  if (bestEntry && bestScore > 0) {
    return `${bestEntry[language]}${reminder}`;
  }

  if (language === 'hi') {
    return `मैं अभी स्थानीय शैक्षिक डेमो मोड में काम कर रहा हूँ। मैं इन विषयों पर सटीक सुरक्षा जानकारी दे सकता हूँ:\n• भूकंप, बाढ़, चक्रवात, भूस्खलन, वनाग्नि और लू (हीटवेव)\n• 72 घंटे की आपातकालीन किट\n• लिफ्ट से बचने के कारण और आपातकालीन नंबर (112, 101, 108)\nकृपया इनमें से किसी विषय से जुड़ा सवाल पूछें।${reminder}`;
  }

  return `I am currently running in local educational demo mode, so I answer from a curated safety library covering:\n• Earthquakes, floods, cyclones, landslides, wildfires, and heatwaves\n• 72-hour emergency kits & evacuation rules\n• Why to avoid elevators and key India helplines (112, 101, 108)\nTry asking about one of those topics for step-by-step preparedness guidance.${reminder}`;
}
