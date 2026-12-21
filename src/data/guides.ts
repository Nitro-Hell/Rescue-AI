import type { BilingualList, BilingualText, ChecklistItem } from '../types';

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  // Preparedness (8 items)
  {
    id: 'prep-contacts',
    group: 'preparedness',
    label: {
      en: 'Save written emergency contact cards',
      hi: 'आपातकालीन संपर्क नंबरों का लिखित कार्ड बनाएं',
    },
    detail: {
      en: 'Include 112, 101, 108, family phones, doctor, and an out-of-city relative.',
      hi: 'इसमें 112, 101, 108, परिवार के नंबर, डॉक्टर और दूसरे शहर के रिश्तेदार का नंबर रखें।',
    },
    priority: 'essential',
  },
  {
    id: 'prep-meeting',
    group: 'preparedness',
    label: {
      en: 'Choose two family meeting points',
      hi: 'परिवार के मिलने के दो सुरक्षित स्थान तय करें',
    },
    detail: {
      en: 'One just outside your home and one outside your neighborhood in case roads close.',
      hi: 'एक घर के ठीक बाहर और दूसरा मोहल्ले से दूर किसी खुले सुरक्षित स्थान पर।',
    },
    priority: 'essential',
  },
  {
    id: 'prep-exits',
    group: 'preparedness',
    label: {
      en: 'Identify two exit routes from every room',
      hi: 'घर के हर हिस्से से बाहर निकलने के दो रास्ते पहचानें',
    },
    detail: {
      en: 'Keep hallways, balconies, and staircases clear of furniture or storage boxes.',
      hi: 'गलियारों, बालकनी और सीढ़ियों को सामान या डिब्बों से मुक्त रखें।',
    },
    priority: 'essential',
  },
  {
    id: 'prep-utilities',
    group: 'preparedness',
    label: {
      en: 'Locate main power, gas, and water shut-offs',
      hi: 'मुख्य बिजली, गैस और पानी बंद करने की जगह जानें',
    },
    detail: {
      en: 'Ensure adults know how to switch utilities off safely before flooding or gas leaks.',
      hi: 'बाढ़ या गैस रिसाव की स्थिति में इन्हें सुरक्षित रूप से बंद करना सीखें।',
    },
    priority: 'essential',
  },
  {
    id: 'prep-furniture',
    group: 'preparedness',
    label: {
      en: 'Secure tall shelves and heavy wall items',
      hi: 'ऊंची अलमारियों और भारी सामान को सुरक्षित बांधें',
    },
    detail: {
      en: 'Keep heavy items on lower shelves and anchor cabinets away from beds.',
      hi: 'भारी वस्तुएं नीचे की अलमारियों में रखें और बिस्तर के पास भारी फ्रेम न लगाएं।',
    },
    priority: 'recommended',
  },
  {
    id: 'prep-docs',
    group: 'preparedness',
    label: {
      en: 'Store vital documents in a waterproof pouch',
      hi: 'जरूरी दस्तावेज वाटरप्रूफ पाउच में सुरक्षित रखें',
    },
    detail: {
      en: 'Keep copies of IDs, medical prescriptions, insurance, and bank details sealed.',
      hi: 'पहचान पत्र, दवाइयों के पर्चे, बीमा और बैंक विवरण की प्रतियां सुरक्षित रखें।',
    },
    priority: 'essential',
  },
  {
    id: 'prep-drill',
    group: 'preparedness',
    label: {
      en: 'Practice Drop, Cover, and Hold On twice a year',
      hi: 'वर्ष में दो बार झुकें, ढकें और थामे रहें का अभ्यास करें',
    },
    detail: {
      en: 'Walk through the drill calmly with children and elderly family members.',
      hi: 'बच्चों और बुजुर्गों के साथ शांति से यह सुरक्षा अभ्यास दोहराएं।',
    },
    priority: 'recommended',
  },
  {
    id: 'prep-alerts',
    group: 'preparedness',
    label: {
      en: 'Bookmark official local weather & disaster alerts',
      hi: 'आधिकारिक मौसम व जिला आपदा सूचना स्रोतों को सहेजें',
    },
    detail: {
      en: 'Follow IMD, NDMA, and district administration announcements instead of rumors.',
      hi: 'अफवाहों के बजाय IMD, NDMA और जिला प्रशासन के संदेशों पर ध्यान दें।',
    },
    priority: 'recommended',
  },

  // Basic Emergency Kit (8 items)
  {
    id: 'kit-water',
    group: 'kit',
    label: {
      en: 'Drinking water (at least 3L per person/day)',
      hi: 'पीने का साफ पानी (कम से कम 3 लीटर/व्यक्ति/दिन)',
    },
    detail: {
      en: 'Aim for a 72-hour reserve plus water-purification tablets if available.',
      hi: '72 घंटे का संग्रह रखें और संभव हो तो पानी शुद्ध करने की गोलियां साथ रखें।',
    },
    priority: 'essential',
  },
  {
    id: 'kit-food',
    group: 'kit',
    label: {
      en: 'Non-perishable dry food & ORS packets',
      hi: 'सूखा भोजन और ORS पैकेट',
    },
    detail: {
      en: 'Ready-to-eat biscuits, roasted nuts, dry snacks, and electrolyte salts.',
      hi: 'बिस्कुट, सूखे मेवे, चना, और इलेक्ट्रोलाइट/ORS पैकेट रखें।',
    },
    priority: 'essential',
  },
  {
    id: 'kit-firstaid',
    group: 'kit',
    label: {
      en: 'First-aid kit & essential medications',
      hi: 'प्राथमिक चिकित्सा किट और जरूरी दवाइयां',
    },
    detail: {
      en: 'Bandages, antiseptic wipes, gauze, thermometer, and 7-day personal medicines.',
      hi: 'पट्टियां, एंटीसेप्टिक, गॉज, थर्मामीटर और नियमित 7 दिन की दवाएं।',
    },
    priority: 'essential',
  },
  {
    id: 'kit-torch',
    group: 'kit',
    label: {
      en: 'Flashlight and spare batteries',
      hi: 'टॉर्च और अतिरिक्त बैटरियां',
    },
    detail: {
      en: 'Avoid using candles indoors after earthquakes or gas leaks due to fire risk.',
      hi: 'भूकंप या गैस रिसाव के बाद आग के खतरे से बचने के लिए मोमबत्ती का उपयोग न करें।',
    },
    priority: 'essential',
  },
  {
    id: 'kit-radio',
    group: 'kit',
    label: {
      en: 'Battery radio & charged power bank',
      hi: 'बैटरी वाला रेडियो और चार्ज पावर बैंक',
    },
    detail: {
      en: 'Stay informed about official alerts if mobile data or electricity goes down.',
      hi: 'बिजली या इंटरनेट बंद होने पर आधिकारिक सूचनाएं सुनने के लिए।',
    },
    priority: 'recommended',
  },
  {
    id: 'kit-whistle',
    group: 'kit',
    label: {
      en: 'Safety whistle & dust/N95 masks',
      hi: 'सीटी और डस्ट/N95 मास्क',
    },
    detail: {
      en: 'Signal rescuers without exhausting your voice and protect lungs from smoke or dust.',
      hi: 'बचाव दल को संकेत देने और धूल व धुएं से फेफड़ों की रक्षा करने के लिए।',
    },
    priority: 'essential',
  },
  {
    id: 'kit-cash',
    group: 'kit',
    label: {
      en: 'Small-denomination cash & spare keys',
      hi: 'छोटे नोट (नकदी) और अतिरिक्त चाबियां',
    },
    detail: {
      en: 'ATMs and digital payments may be temporarily unavailable during power outages.',
      hi: 'बिजली जाने पर ATM और डिजिटल भुगतान अस्थायी रूप से काम न करें तो मददगार।',
    },
    priority: 'recommended',
  },
  {
    id: 'kit-hygiene',
    group: 'kit',
    label: {
      en: 'Hygiene supplies & sturdy rain gear',
      hi: 'स्वच्छता सामग्री और बारिश से बचाव के कपड़े',
    },
    detail: {
      en: 'Soap, sanitizer, wet wipes, spare dry clothes, and a lightweight blanket.',
      hi: 'साबुन, सैनिटाइज़र, वाइप्स, सूखे कपड़े और हल्का कंबल।',
    },
    priority: 'recommended',
  },
];

export interface EmergencyContactCard {
  id: string;
  number: string;
  title: BilingualText;
  description: BilingualText;
  whenToCall: BilingualText;
  accent: 'red' | 'blue' | 'amber';
}

export const INDIA_EMERGENCY_CONTACTS: EmergencyContactCard[] = [
  {
    id: 'national-112',
    number: '112',
    title: { en: 'National Emergency Helpline', hi: 'राष्ट्रीय आपातकालीन हेल्पलाइन' },
    description: {
      en: 'Single pan-India emergency response number connecting police, fire, and medical services.',
      hi: 'पुलिस, अग्निशमन और चिकित्सा सहायता से जोड़ने वाला एकीकृत राष्ट्रीय आपातकालीन नंबर।',
    },
    whenToCall: {
      en: 'Life-threatening emergencies, immediate rescue needs, crime, or major accidents.',
      hi: 'जीवन के लिए गंभीर खतरे, तत्काल बचाव, दुर्घटना या अपराध की स्थिति में।',
    },
    accent: 'red',
  },
  {
    id: 'fire-101',
    number: '101',
    title: { en: 'Fire & Rescue Service', hi: 'अग्निशमन एवं बचाव सेवा' },
    description: {
      en: 'Dedicated emergency line for fires, smoke hazards, chemical spills, and structural rescues.',
      hi: 'आग लगने, घने धुएं, गैस रिसाव या इमारत में फंसे लोगों को बचाने के लिए समर्पित नंबर।',
    },
    whenToCall: {
      en: 'Active fires, electrical sparks, burning smell, or trapped individuals.',
      hi: 'आग लगने, बिजली के शॉर्ट सर्किट, गैस रिसाव या किसी के फंसे होने पर।',
    },
    accent: 'amber',
  },
  {
    id: 'ambulance-108',
    number: '108',
    title: { en: 'Ambulance & Medical Emergency', hi: 'एम्बुलेंस एवं चिकित्सा आपातकाल' },
    description: {
      en: 'Emergency medical transport and urgent pre-hospital assistance (availability varies by state).',
      hi: 'आपातकालीन चिकित्सा वाहन और त्वरित उपचार सहायता (उपलब्धता राज्य के अनुसार अलग हो सकती है)।',
    },
    whenToCall: {
      en: 'Severe injuries, unconsciousness, heatstroke, chest pain, or breathing difficulty.',
      hi: 'गंभीर चोट, बेहोशी, हीटस्ट्रोक, सीने में दर्द या सांस लेने में कठिनाई होने पर।',
    },
    accent: 'blue',
  },
];

export const FAMILY_PLAN_STEPS: { title: BilingualText; detail: BilingualText }[] = [
  {
    title: { en: '01. Out-of-Area Contact Person', hi: '01. दूसरे शहर का संपर्क व्यक्ति' },
    detail: {
      en: 'Local phone towers overload quickly. Choose one relative in another city whom every family member can message to check in.',
      hi: 'स्थानीय नेटवर्क व्यस्त होने पर दूसरे शहर के एक रिश्तेदार को संदेश भेजकर सभी सदस्य अपनी कुशलता बता सकते हैं।',
    },
  },
  {
    title: { en: '02. Two Safe Meeting Points', hi: '02. मिलने के दो सुरक्षित स्थान' },
    detail: {
      en: 'Select one spot right outside your building (for fire/earthquake) and one neighborhood landmark (if the street is blocked).',
      hi: 'एक स्थान इमारत के ठीक बाहर और दूसरा मोहल्ले के सुरक्षित खुले स्थान या स्कूल/पार्क को चुनें।',
    },
  },
  {
    title: { en: '03. Text Over Voice Calls', hi: '03. कॉल के बजाय SMS/संदेश' },
    detail: {
      en: 'SMS uses far less network bandwidth than voice calls and keeps emergency lines clear for rescue coordination.',
      hi: 'SMS कम नेटवर्क का उपयोग करता है और आपातकालीन सेवाओं के लिए फोन लाइन खाली रखता है।',
    },
  },
  {
    title: { en: '04. School & Workplace Pickup Plan', hi: '04. स्कूल व कार्यस्थल पिकअप योजना' },
    detail: {
      en: 'Agree on who picks up children or elderly parents if primary roads are closed, and share backup phone numbers with school staff.',
      hi: 'रास्ते बंद होने की स्थिति में बच्चों या बुजुर्गों को कौन सुरक्षित लाएगा, यह पहले से तय रखें।',
    },
  },
];

export const EVACUATION_PRINCIPLES: BilingualList = {
  en: [
    'Leave early when official warnings advise evacuation—do not wait until routes flood or fill with smoke.',
    'Grab your lightweight emergency kit, waterproof documents, medicines, and sturdy closed-toe shoes.',
    'Turn off electricity, gas, and water valves only if you can do so safely and quickly.',
    'Use stairs instead of elevators during fires, earthquakes, or power disruptions.',
    'Follow marked evacuation routes and police/volunteer directions; avoid shortcuts through flooded or damaged areas.',
    'Help children, older adults, and people with mobility or sensory needs move safely alongside you.',
  ],
  hi: [
    'आधिकारिक चेतावनी मिलते ही समय पर निकलें—रास्तों में पानी या धुआं भरने का इंतजार न करें।',
    'हल्का आपातकालीन किट, वाटरप्रूफ दस्तावेज, जरूरी दवाइयां और मजबूत बंद जूते साथ लें।',
    'यदि सुरक्षित और त्वरित हो, तो निकलते समय बिजली, गैस और पानी के मुख्य वाल्व बंद कर दें।',
    'आग, भूकंप या बिजली कटौती के दौरान लिफ्ट के बजाय हमेशा सीढ़ियों का उपयोग करें।',
    'चिह्नित निकासी रास्तों और पुलिस/स्वयंसेवकों के निर्देशों का पालन करें; बाढ़ या क्षतिग्रस्त क्षेत्रों से शॉर्टकट न लें।',
    'बच्चों, बुजुर्गों और विशेष आवश्यकता वाले व्यक्तियों की सुरक्षित निकासी में सहायता करें।',
  ],
};

export const CALLER_REMINDERS: BilingualList = {
  en: [
    'Move yourself to immediate safety first before placing a call whenever possible.',
    'Stay calm and speak slowly: state the type of emergency (fire, medical, flood, rescue).',
    'Share your exact location, landmark, city, or street name clearly.',
    'Tell the dispatcher how many people need help and if anyone is injured or trapped.',
    'Do not hang up until the operator confirms they have all needed details.',
  ],
  hi: [
    'संभव हो तो कॉल करने से पहले स्वयं को तुरंत सुरक्षित स्थान पर ले जाएं।',
    'शांत रहें और स्पष्ट बोलें: आपातकाल का प्रकार बताएं (आग, चिकित्सा, बाढ़ या बचाव)।',
    'अपना सटीक स्थान, नजदीकी पहचान चिह्न, सड़क या शहर का नाम बताएं।',
    'बताएं कि कितने लोगों को मदद चाहिए और क्या कोई घायल या फंसा हुआ है।',
    'जब तक ऑपरेटर पूरी जानकारी मिलने की पुष्टि न कर दे, कॉल न काटें।',
  ],
};
