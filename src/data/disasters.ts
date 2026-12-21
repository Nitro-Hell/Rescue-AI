import type { DisasterGuide } from '../types';

export const DISASTERS: DisasterGuide[] = [
  {
    id: 'earthquake',
    title: { en: 'Earthquakes', hi: 'भूकंप' },
    shortDesc: {
      en: 'Sudden ground shaking caused by shifting rock beneath Earth’s crust along fault lines.',
      hi: 'पृथ्वी की सतह के नीचे टेक्टोनिक प्लेटों के खिसकने से होने वाला अचानक कंपन।',
    },
    categoryLabel: { en: 'Geological', hi: 'भूगर्भीय' },
    primaryAction: { en: 'Drop, Cover, and Hold On', hi: 'झुकें, ढकें और थामे रहें' },
    imagePath: '/src/assets/images/disaster_earthquake_1797849651145.jpg',
    imageAlt: {
      en: 'Scientific cutaway illustrating underground fault lines and concentric seismic waves beneath a city block',
      hi: 'शहर की इमारतों के नीचे भूगर्भीय फॉल्ट लाइन और भूकंपीय तरंगों का वैज्ञानिक चित्र',
    },
    accent: 'red',
    whatIs: {
      en: 'An earthquake occurs when energy stored along fractures in the Earth’s crust (tectonic faults) is released suddenly, producing seismic waves that shake the ground. Most injuries happen from falling furniture, broken glass, and unanchored objects rather than the shaking itself.',
      hi: 'जब पृथ्वी की भूपर्पटी में फॉल्ट लाइनों पर संचित ऊर्जा अचानक मुक्त होती है, तो भूकंपीय तरंगें जमीन को हिला देती हैं। अधिकांश चोटें सीधे कंपन के बजाय गिरते फर्नीचर, टूटे कांच और अस्थिर वस्तुओं से लगती हैं।',
    },
    warningSigns: {
      en: [
        'Earthquakes usually strike without reliable advance warning.',
        'Possible initial low-rumbling sound or faint P-wave tremor seconds before stronger shaking.',
        'Sudden swaying of hanging lights, ceiling fans, or water surfaces.',
        'Aftershocks frequently follow a major earthquake and can damage weakened structures.',
      ],
      hi: [
        'भूकंप प्रायः बिना किसी पूर्व चेतावनी के अचानक आते हैं।',
        'तेज झटकों से कुछ सेकंड पहले हल्की गड़गड़ाहट या छोटा कंपन (P-तरंग) महसूस हो सकता है।',
        'लटकती लाइट, पंखों या बर्तन के पानी में अचानक हलचल।',
        'बड़े भूकंप के बाद झटकों (आफ्टरशॉक्स) की संभावना रहती है जो कमजोर इमारतों को नुकसान पहुंचा सकते हैं।',
      ],
    },
    before: {
      en: [
        'Bolt tall bookshelves, cabinets, water heaters, and heavy mirrors to wall studs.',
        'Identify safe spots in every room—under a sturdy desk or against an interior wall away from windows.',
        'Practice "Drop, Cover, and Hold On" drills regularly with family and classmates.',
        'Keep sturdy shoes and a flashlight beside your bed in case shaking happens at night.',
      ],
      hi: [
        'ऊंची अलमारियों, किताबों की रैक, गीजर और भारी शीशों को दीवार से मजबूती से जोड़ें।',
        'हर कमरे में सुरक्षित जगह तय करें—मजबूत मेज के नीचे या खिड़कियों से दूर भीतरी दीवार के पास।',
        'परिवार और सहपाठियों के साथ नियमित रूप से "झुकें, ढकें और थामे रहें" का अभ्यास करें।',
        'रात में सुरक्षा के लिए बिस्तर के पास मजबूत जूते और टॉर्च रखें।',
      ],
    },
    during: {
      en: [
        'Indoors: Drop to your hands and knees, take Cover under a sturdy table, protect your head and neck, and Hold On until shaking stops.',
        'Stay away from glass windows, hanging fixtures, exterior doors, and unsecured shelves.',
        'Outdoors: Move calmly to an open space away from buildings, trees, streetlights, and utility wires.',
        'In a vehicle: Pull over safely away from bridges, overpasses, and power lines; stay inside with seatbelt fastened.',
      ],
      hi: [
        'घर के अंदर: घुटनों के बल झुकें, मजबूत मेज के नीचे जाएं, सिर और गर्दन ढकें और कंपन रुकने तक थामे रहें।',
        'कांच की खिड़कियों, भारी झूमरों, बाहरी दरवाजों और खुली अलमारियों से दूर रहें।',
        'बाहर होने पर: इमारतों, पेड़ों, स्ट्रीट लाइट और बिजली के तारों से दूर खुले स्थान में जाएं।',
        'वाहन में होने पर: पुल, ओवरब्रिज और बिजली की लाइनों से दूर सुरक्षित जगह रुकें और सीटबेल्ट बांधे रखें।',
      ],
    },
    after: {
      en: [
        'Expect aftershocks; be ready to Drop, Cover, and Hold On again.',
        'Check yourself and others for injuries before moving around debris.',
        'Use text messages instead of voice calls to keep mobile networks open for emergencies.',
        'Check for gas smells or damaged electrical lines; if you smell gas, leave immediately without turning switches on or off.',
      ],
      hi: [
        'आफ्टरशॉक्स के लिए तैयार रहें और दोबारा झुकने-ढकने की स्थिति में रहें।',
        'आगे बढ़ने से पहले स्वयं और आसपास के लोगों की चोटों की जांच करें।',
        'नेटवर्क व्यस्त न करने के लिए कॉल के बजाय टेक्स्ट संदेश भेजें।',
        'गैस की गंध या क्षतिग्रस्त बिजली तारों की जांच करें; गंध आने पर स्विच न छुएं और तुरंत बाहर निकलें।',
      ],
    },
    mistakes: {
      en: [
        'Running outside during active shaking, where falling bricks and glass are most dangerous.',
        'Using elevators during or immediately after an earthquake.',
        'Standing in a doorway—modern doorways are not safer than sturdy tables.',
        'Lighting matches or candles before checking for gas leaks.',
      ],
      hi: [
        'कंपन के दौरान बाहर भागना, जहां गिरती ईंटें और कांच सबसे बड़ा खतरा होते हैं।',
        'भूकंप के समय या तुरंत बाद लिफ्ट का उपयोग करना।',
        'दरवाजे की चौखट में खड़े रहना—मजबूत मेज के नीचे कहीं अधिक सुरक्षित होता है।',
        'गैस रिसाव की जांच किए बिना माचिस या मोमबत्ती जलाना।',
      ],
    },
  },
  {
    id: 'flood',
    title: { en: 'Floods', hi: 'बाढ़' },
    shortDesc: {
      en: 'Overflow of water onto normally dry land from heavy rainfall, rivers, or blocked drainage.',
      hi: 'भारी बारिश, उफनती नदियों या जल निकासी अवरुद्ध होने से सूखी जमीन पर पानी भर जाना।',
    },
    categoryLabel: { en: 'Hydrological', hi: 'जल संबंधी' },
    primaryAction: { en: 'Move to Higher Ground Early', hi: 'समय रहते ऊंचे स्थान पर जाएं' },
    imagePath: '/src/assets/images/disaster_flood_1797849651577.jpg',
    imageAlt: {
      en: 'Aerial view of an urban riverfront during heavy monsoon rain with rising dark water',
      hi: 'भारी मानसून बारिश में नदी किनारे के शहर में बढ़ते पानी का हवाई दृश्य',
    },
    accent: 'blue',
    whatIs: {
      en: 'Floods happen when rainfall, river overflow, dam releases, or coastal storm surge exceed the ground and drainage system’s capacity to absorb water. Flash floods can rise rapidly within minutes.',
      hi: 'बाढ़ तब आती है जब अत्यधिक वर्षा, नदी का उफान, बांध से पानी छोड़ना या समुद्री ज्वार जल निकासी क्षमता से अधिक हो जाता है। अचानक बाढ़ (फ्लैश फ्लड) कुछ ही मिनटों में खतरनाक स्तर तक पहुंच सकती है।',
    },
    warningSigns: {
      en: [
        'Intense or continuous heavy rainfall upstream or in your local area.',
        'Rapidly rising water levels in rivers, drains, or muddy streaks in runoff water.',
        'Official weather warnings or alerts from local flood-monitoring agencies.',
        'Water pooling quickly across low-lying roads, underpasses, and basements.',
      ],
      hi: [
        'आपके क्षेत्र या ऊपरी इलाकों में लगातार या बहुत तेज बारिश।',
        'नदियों और नालियों के जलस्तर में तेजी से वृद्धि या पानी का अचानक मटमैला होना।',
        'मौसम विभाग या स्थानीय प्रशासन द्वारा जारी बाढ़ की चेतावनी।',
        'निचली सड़कों, अंडरपास और बेसमेंट में तेजी से पानी जमा होना।',
      ],
    },
    before: {
      en: [
        'Know the elevation of your neighborhood and identify high-ground evacuation routes.',
        'Keep important identity cards, insurance papers, and prescriptions in waterproof pouches.',
        'Clear roof gutters and avoid throwing plastic waste into neighborhood drains.',
        'Store clean drinking water, dry food, torches, and basic medicines above ground level.',
      ],
      hi: [
        'अपने क्षेत्र की ऊंचाई जानें और ऊंचे स्थान तक जाने का सुरक्षित रास्ता तय करें।',
        'महत्वपूर्ण दस्तावेज, पहचान पत्र और दवाइयां वाटरप्रूफ पाउच में सुरक्षित रखें।',
        'छत की नालियां साफ रखें और नालों में प्लास्टिक कचरा न फेंकें।',
        'पीने का पानी, सूखा भोजन, टॉर्च और जरूरी दवाएं ऊंचाई पर रखें।',
      ],
    },
    during: {
      en: [
        'Move immediately to higher ground if local authorities advise evacuation or water approaches your home.',
        'Turn off the main electricity switch and gas valve if safe to do so before water enters.',
        'Remember: never walk, swim, or drive through moving floodwater—just 15 cm of fast water can knock down an adult.',
        'Avoid riverbanks, open drains, and flooded underpasses where currents hide deep hazards.',
      ],
      hi: [
        'प्रशासन की सलाह मिलते ही या घर के पास पानी बढ़ने पर तुरंत ऊंचे स्थान पर जाएं।',
        'पानी घुसने से पहले, यदि सुरक्षित हो, तो बिजली का मुख्य स्विच और गैस वाल्व बंद कर दें।',
        'बहते पानी में पैदल न चलें और न ही वाहन चलाएं—मात्र 15 सेमी तेज पानी एक वयस्क को गिरा सकता है।',
        'नदी के किनारों, खुले नालों और जलभराव वाले अंडरपास से दूर रहें।',
      ],
    },
    after: {
      en: [
        'Return home only after officials declare the area safe.',
        'Assume floodwater is contaminated—wash hands thoroughly and boil or treat drinking water.',
        'Stay clear of wet electrical appliances and downed power lines until inspected.',
        'Watch for hidden snakes, sharp debris, and slippery mud inside rooms and yards.',
      ],
      hi: [
        'अधिकारियों द्वारा सुरक्षित घोषित किए जाने के बाद ही घर लौटें।',
        'बाढ़ का पानी दूषित मानें—हाथ अच्छी तरह धोएं और पीने का पानी उबालकर या शुद्ध करके ही पिएं।',
        'भीगे हुए बिजली उपकरणों और गिरे हुए तारों से जांच होने तक दूर रहें।',
        'कमरे और आंगन में कीचड़, नुकीले मलबे और जहरीले जीवों से सतर्क रहें।',
      ],
    },
    mistakes: {
      en: [
        'Driving around road barricades into flooded streets or bridges.',
        'Touching electrical switches or outlets while standing in damp areas.',
        'Letting children play in standing monsoon water due to infection and open-drain risks.',
        'Ignoring evacuation orders to wait and watch water levels.',
      ],
      hi: [
        'बैरिकेड पार करके पानी से भरी सड़क या पुल पर वाहन ले जाना।',
        'गीली जगह पर खड़े होकर बिजली के स्विच या सॉकेट छूना।',
        'संक्रमण और खुले मैनहोल के खतरे के कारण बच्चों को रुके हुए पानी में खेलने देना।',
        'निकासी की चेतावनी को अनदेखा कर पानी बढ़ने का इंतजार करना।',
      ],
    },
  },
  {
    id: 'cyclone',
    title: { en: 'Cyclones', hi: 'चक्रवात' },
    shortDesc: {
      en: 'Intense rotating storm systems over warm oceans bringing violent winds, heavy rain, and storm surge.',
      hi: 'गर्म समुद्र के ऊपर बनने वाले तेज घूमते तूफान जो प्रचंड हवाएं, भारी वर्षा और समुद्री उफान लाते हैं।',
    },
    categoryLabel: { en: 'Meteorological', hi: 'मौसम संबंधी' },
    primaryAction: { en: 'Shelter Indoors Away From Glass', hi: 'खिड़कियों से दूर मजबूत भवन में रहें' },
    imagePath: '/src/assets/images/disaster_cyclone_1797849651476.jpg',
    imageAlt: {
      en: 'High-resolution orbital satellite view of a tropical cyclone spiral cloud system over the ocean',
      hi: 'समुद्र के ऊपर घूमते उष्णकटिबंधीय चक्रवात का उपग्रह दृश्य',
    },
    accent: 'blue',
    whatIs: {
      en: 'A tropical cyclone is a large low-pressure weather system fueled by warm ocean water. It produces extreme winds, torrential rain, flying debris, and dangerous coastal flooding known as storm surge.',
      hi: 'उष्णकटिबंधीय चक्रवात गर्म समुद्री जल से ऊर्जा प्राप्त करने वाला विशाल निम्न-दबाव तंत्र है। इससे तेज आंधी, मूसलाधार बारिश, उड़ता मलबा और तटीय इलाकों में समुद्री उफान (स्टॉर्म सर्ज) होता है।',
    },
    warningSigns: {
      en: [
        'Official cyclone watches and warnings issued by meteorological departments (such as IMD).',
        'Increasing coastal wind gusts, unusually rough sea waves, and falling barometric pressure.',
        'Dense dark cloud bands moving steadily inland with alternating heavy squalls.',
        'A sudden calm period may indicate the eye of the cyclone—dangerous winds return rapidly from the opposite direction.',
      ],
      hi: [
        'मौसम विभाग (जैसे IMD) द्वारा जारी आधिकारिक चक्रवात चेतावनी।',
        'समुद्र तट पर हवा की गति का बढ़ना, ऊंची लहरें और वायुदाब में गिरावट।',
        'घने काले बादलों की कतारें और रुक-रुक कर तेज बौछारें।',
        'अचानक शांति का मतलब चक्रवात का केंद्र (आंख) हो सकता है—विपरीत दिशा से तेज हवाएं फिर लौटती हैं।',
      ],
    },
    before: {
      en: [
        'Secure loose outdoor objects (roof sheets, planters, signage, bicycles) that can become projectiles.',
        'Trim weak tree branches close to roofs and power lines before storm season.',
        'Charge mobile phones, power banks, and prepare a battery radio plus 3 days of drinking water.',
        'Identify the nearest designated cyclone shelter if you live in a coastal or weak-roof structure.',
      ],
      hi: [
        'छत की ढीली चादरों, गमलों, बोर्ड और अन्य बाहर रखी वस्तुओं को बांध दें ताकि वे हवा में न उड़ें।',
        'तूफान के मौसम से पहले घर के पास की कमजोर टहनियों की छंटाई कराएं।',
        'फोन व पावर बैंक चार्ज रखें, बैटरी वाला रेडियो और 3 दिन का पीने का पानी तैयार रखें।',
        'यदि आप तटीय या कच्चे मकान में रहते हैं, तो नजदीकी चक्रवात आश्रय स्थल की जानकारी रखें।',
      ],
    },
    during: {
      en: [
        'Stay inside the strongest interior room away from windows, glass doors, and skylights.',
        'Close and lock doors and windows; use shutters or heavy curtains to reduce glass scatter.',
        'Unplug non-essential electrical appliances to protect against power surges.',
        'Wait inside even if the wind suddenly stops—leave shelter only after official "all clear" confirmation.',
      ],
      hi: [
        'खिड़कियों, कांच के दरवाजों और रोशनदानों से दूर घर के सबसे मजबूत भीतरी कमरे में रहें।',
        'दरवाजे और खिड़कियां मजबूती से बंद रखें और कांच से बचाव के लिए मोटे पर्दे डाल दें।',
        'अनावश्यक बिजली उपकरणों के प्लग निकाल दें।',
        'हवा अचानक रुकने पर भी बाहर न निकलें—केवल आधिकारिक सूचना के बाद ही बाहर आएं।',
      ],
    },
    after: {
      en: [
        'Stay clear of fallen electric poles, sagging wires, and damaged trees.',
        'Boil drinking water and avoid food that spoiled during extended power outages.',
        'Take care when stepping near weakened roofs, walls, or broken glass.',
        'Check on elderly neighbors and report blocked roads or downed wires to local authorities.',
      ],
      hi: [
        'गिरे हुए बिजली के खंभों, लटकते तारों और टूटे पेड़ों से दूर रहें।',
        'पीने का पानी उबालकर पिएं और बिजली गुल रहने से खराब हुआ भोजन न खाएं।',
        'कमजोर छतों, दीवारों और टूटे कांच के पास सावधानी से चलें।',
        'बुजुर्ग पड़ोसियों की मदद करें और अवरुद्ध रास्तों की जानकारी स्थानीय प्रशासन को दें।',
      ],
    },
    mistakes: {
      en: [
        'Going outside to take photos or videos during peak storm winds or the calm eye.',
        'Venturing into coastal waters or fishing during cyclone warnings.',
        'Relying on rumors instead of verified meteorological bulletins.',
        'Parking vehicles directly beneath large old trees or tin-sheet structures.',
      ],
      hi: [
        'तेज हवाओं या शांत आंख (आई) के दौरान फोटो या वीडियो बनाने के लिए बाहर निकलना।',
        'चेतावनी के दौरान समुद्र तट के पास या मछली पकड़ने जाना।',
        'सत्यापित मौसम बुलेटिन के बजाय अफवाहों पर भरोसा करना।',
        'पुराने बड़े पेड़ों या टिन-शेड के ठीक नीचे वाहन खड़ा करना।',
      ],
    },
  },
  {
    id: 'landslide',
    title: { en: 'Landslides', hi: 'भूस्खलन' },
    shortDesc: {
      en: 'Rapid downward movement of rock, soil, and debris along steep slopes and hilly roads.',
      hi: 'ढलान वाले पर्वतीय क्षेत्रों में चट्टानों, मिट्टी और मलबे का तेजी से नीचे खिसकना।',
    },
    categoryLabel: { en: 'Geological', hi: 'भूगर्भीय' },
    primaryAction: { en: 'Stay Alert & Move Perpendicular', hi: 'सतर्क रहें और ढलान से तिरछा हटें' },
    imagePath: '/src/assets/images/disaster_landslide_1797849653802.jpg',
    imageAlt: {
      en: 'Aerial documentary view of steep Himalayan terraced mountain slopes and a wet cliffside road in mist',
      hi: 'धुंध और बारिश के बीच पहाड़ी ढलानों और घुमावदार सड़क का हवाई दृश्य',
    },
    accent: 'amber',
    whatIs: {
      en: 'A landslide occurs when gravity overcomes the strength of soil and rock holding a slope together. Heavy monsoon rain, earthquakes, steep road cuts, and deforestation significantly increase landslide risk.',
      hi: 'भूस्खलन तब होता है जब भारी बारिश, भूकंप, अनियंत्रित कटाव या पेड़ों की कमी से ढलान कमजोर हो जाता है और गुरुत्वाकर्षण के कारण मिट्टी व चट्टानें नीचे खिसकने लगती हैं।',
    },
    warningSigns: {
      en: [
        'New cracks or widening fissures in hillsides, retaining walls, pavement, or house floors.',
        'Doors or windows sticking suddenly, or tilting trees, fences, and utility poles.',
        'Muddy water springs appearing suddenly where ground was previously dry.',
        'Rumbling sound resembling an approaching train or rolling stones uphill.',
      ],
      hi: [
        'पहाड़ी ढलानों, रिटेनिंग दीवारों, सड़कों या घर के फर्श में नई या चौड़ी होती दरारें।',
        'दरवाजे-खिड़कियों का अचानक अटकना या पेड़ों, खंभों व बाड़ का एक तरफ झुकना।',
        'पहले से सूखी जमीन पर अचानक मटमैला पानी या नया झरना फूट पड़ना।',
        'ऊपर से आती हुई ट्रेन जैसी गड़गड़ाहट या पत्थरों के लुढ़कने की आवाज।',
      ],
    },
    before: {
      en: [
        'Learn about historic landslide paths and avoid building or camping at the base of steep slopes.',
        'Keep hillside drainage channels clear so rainwater flows away safely instead of soaking soil.',
        'Check weather advisories before driving along mountainous highways during heavy rain.',
        'Preserve native vegetation whose roots naturally stabilize slopes.',
      ],
      hi: [
        'पुराने भूस्खलन क्षेत्रों की जानकारी रखें और खड़ी ढलान के ठीक नीचे शिविर या निर्माण से बचें।',
        'पहाड़ी जल निकासी नालियां साफ रखें ताकि पानी मिट्टी में न भरे।',
        'भारी बारिश के दौरान पर्वतीय सड़कों पर यात्रा से पहले मौसम सलाह जरूर देखें।',
        'स्थानीय पेड़-पौधों की रक्षा करें क्योंकि उनकी जड़ें ढलान को मजबूती देती हैं।',
      ],
    },
    during: {
      en: [
        'Move immediately away from the path of sliding mud or rock—head to higher, stable ground.',
        'If escape is blocked, curl into a tight ball and shield your head with your arms.',
        'While driving on hill roads, watch for fallen pebbles and wet mud; reverse or stop safely away from overhangs.',
        'Warn neighbors quickly if you notice cracking slopes or sudden loud rumbling.',
      ],
      hi: [
        'खिसकती मिट्टी या पत्थरों के रास्ते से तुरंत दूर हटें और स्थिर व ऊंची जमीन पर जाएं।',
        'यदि बाहर निकलना संभव न हो, तो शरीर को सिकोड़कर सिर को दोनों हाथों से ढक लें।',
        'पहाड़ी सड़कों पर गिरते छोटे पत्थरों पर ध्यान दें और सुरक्षित दूरी पर रुकें।',
        'दरारें या गड़गड़ाहट महसूस होने पर तुरंत पड़ोसियों को सतर्क करें।',
      ],
    },
    after: {
      en: [
        'Stay away from the slide zone—secondary slides often happen shortly after the first.',
        'Listen to local radio or official announcements about blocked roads and river dams caused by debris.',
        'Report broken utility lines or damaged roads to authorities immediately.',
        'Check building foundations and nearby slopes before resuming normal occupancy.',
      ],
      hi: [
        'भूस्खलन क्षेत्र से दूर रहें—पहले धंसाव के बाद अक्सर दूसरा भूस्खलन भी होता है।',
        'मलबे से रुकी नदियों या बंद सड़कों की आधिकारिक जानकारी रेडियो या प्रशासन से लें।',
        'टूटे तारों या क्षतिग्रस्त सड़कों की सूचना तुरंत अधिकारियों को दें।',
        'घर में दोबारा रहने से पहले नींव और पास के ढलान की जांच कराएं।',
      ],
    },
    mistakes: {
      en: [
        'Crossing a road covered with moving mud or water-saturated rock debris.',
        'Stopping right below a cliff face to clear boulders or film the slope.',
        'Returning to inspect a landslide area immediately after the first noise stops.',
        'Blocking natural slope drainage channels with waste or soil.',
      ],
      hi: [
        'खिसकती मिट्टी या पत्थर के मलबे से ढकी सड़क पार करने की कोशिश करना।',
        'पत्थर हटाने या वीडियो बनाने के लिए ठीक चट्टान के नीचे रुकना।',
        'पहली आवाज रुकते ही तुरंत भूस्खलन क्षेत्र देखने लौट जाना।',
        'ढलान के प्राकृतिक जल निकासी रास्तों को कचरे से बंद करना।',
      ],
    },
  },
  {
    id: 'wildfire',
    title: { en: 'Wildfires', hi: 'वनाग्नि' },
    shortDesc: {
      en: 'Fast-spreading uncontrolled fires across dry forests, grasslands, and hillside vegetation.',
      hi: 'सूखे जंगलों, घास के मैदानों और पहाड़ी वनस्पतियों में तेजी से फैलने वाली अनियंत्रित आग।',
    },
    categoryLabel: { en: 'Environmental', hi: 'पर्यावरणीय' },
    primaryAction: { en: 'Evacuate Early & Protect Lungs', hi: 'समय रहते निकलें और धुएं से बचें' },
    imagePath: '/src/assets/images/disaster_wildfire_1797849648956.jpg',
    imageAlt: {
      en: 'Aerial nightfall view of a dark forested mountain ridge with a distant warm wildfire glow',
      hi: 'संध्या के समय पहाड़ी जंगल के किनारे दूर दिखती वनाग्नि की चमक',
    },
    accent: 'red',
    whatIs: {
      en: 'Wildfires ignite through lightning or human carelessness such as unattended campfires and dry-brush burning. Hot temperatures, low humidity, and strong winds allow embers to jump long distances quickly.',
      hi: 'वनाग्नि आकाशीय बिजली या मानवीय लापरवाही (जैसे बिना बुझी आग या सूखी घास जलाना) से शुरू होती है। तेज गर्मी, कम नमी और तेज हवाएं चिंगारियों को बहुत दूर तक फैला सकती हैं।',
    },
    warningSigns: {
      en: [
        'Hot, dry, windy weather conditions paired with dried-out leaves and grasses.',
        'Rising plumes of gray or dark smoke along ridges and sudden scent of burning wood.',
        'Ash drifting down onto roofs, vehicles, or water tanks.',
        'Official forest department or district fire alerts.',
      ],
      hi: [
        'तेज गर्मी, शुष्क हवा और सूखे पत्तों व घास की अधिकता।',
        'पहाड़ी चोटियों पर उठता घना धुआं और अचानक लकड़ी जलने की गंध।',
        'छतों, वाहनों या पानी की टंकियों पर राख गिरना।',
        'वन विभाग या जिला प्रशासन की आग संबंधी चेतावनी।',
      ],
    },
    before: {
      en: [
        'Keep dry leaves, twigs, and flammable clutter cleared away from building exteriors and roofs.',
        'Never burn garden waste or discard lit matches/cigarettes near forests or dry fields.',
        'Keep properly fitting N95/dust masks ready in your emergency kit to filter smoke.',
        'Plan two road exit routes away from forested edges and review them with family.',
      ],
      hi: [
        'घर की दीवारों और छत के आसपास से सूखे पत्ते और ज्वलनशील सामग्री साफ रखें।',
        'जंगलों या सूखे खेतों के पास कचरा न जलाएं और न ही जलती माचिस या सिगरेट फेंकें।',
        'आपातकालीन किट में धुएं से बचाव के लिए N95 या सुरक्षित मास्क रखें।',
        'जंगल के किनारे से बाहर निकलने के दो अलग-अलग रास्ते पहले से तय करें।',
      ],
    },
    during: {
      en: [
        'Evacuate immediately when local authorities advise leaving—fire direction can shift within seconds.',
        'Keep car windows rolled up and turn air-conditioning to recirculate indoor air while driving through smoke.',
        'Indoors away from direct flames: close windows, block gaps with damp towels, and run clean-air filtration if available.',
        'Wear cotton long sleeves and sturdy shoes rather than synthetic fabrics that melt easily.',
      ],
      hi: [
        'प्रशासन की निकासी सलाह मिलते ही तुरंत निकलें—आग की दिशा कुछ ही सेकंड में बदल सकती है।',
        'धुएं के बीच ड्राइविंग करते समय खिड़कियां बंद रखें और AC को री-सर्कुलेट मोड पर सेट करें।',
        'आग से दूर घर के अंदर हों तो खिड़कियां बंद करें और दरवाजों की दरारों पर गीले तौलिए रखें।',
        'सिंथेटिक कपड़ों की जगह सूती पूरी बाजू के कपड़े और मजबूत जूते पहनें।',
      ],
    },
    after: {
      en: [
        'Wait for official clearance before returning to burned zones; hidden embers can smolder beneath ash for days.',
        'Watch carefully for unstable trees, weakened power lines, and hot ash pits.',
        'Wear a mask and gloves while cleaning soot or ash to protect lungs and skin.',
        'Discard open food or water exposed to heavy smoke, ash, or firefighting foam.',
      ],
      hi: [
        'आधिकारिक अनुमति के बाद ही प्रभावित क्षेत्र में लौटें—राख के नीचे दबी चिंगारियां कई दिनों तक सुलग सकती हैं।',
        'कमजोर पेड़ों, क्षतिग्रस्त बिजली तारों और गर्म राख के गड्ढों से सावधान रहें।',
        'राख या कालिख साफ करते समय मास्क और दस्ताने पहनें।',
        'धुएं, राख या आग बुझाने वाले फोम के संपर्क में आया भोजन और पानी त्याग दें।',
      ],
    },
    mistakes: {
      en: [
        'Attempting to fight a fast-moving forest fire without training or proper equipment.',
        'Wearing loose synthetic clothing near embers or open heat.',
        'Opening home windows during thick smoke advisories.',
        'Waiting until roads fill with smoke before deciding to evacuate.',
      ],
      hi: [
        'बिना प्रशिक्षण और सुरक्षा उपकरणों के तेजी से बढ़ती वनाग्नि को खुद बुझाने की कोशिश करना।',
        'चिंगारियों या गर्मी के पास सिंथेटिक कपड़े पहनना।',
        'घने धुएं की चेतावनी के दौरान घर की खिड़कियां खुली रखना।',
        'सड़क पर धुआं भर जाने तक निकासी का निर्णय टालते रहना।',
      ],
    },
  },
  {
    id: 'heatwave',
    title: { en: 'Heatwaves', hi: 'लू (हीटवेव)' },
    shortDesc: {
      en: 'Prolonged periods of abnormally high temperatures and humidity that strain the human body.',
      hi: 'लंबे समय तक असामान्य रूप से उच्च तापमान और उमस की स्थिति जो शरीर पर गंभीर दबाव डालती है।',
    },
    categoryLabel: { en: 'Climatic', hi: 'जलवायु संबंधी' },
    primaryAction: { en: 'Hydrate, Shade & Cool Early', hi: 'पानी पिएं, छाया में रहें और ठंडक रखें' },
    imagePath: null,
    imageAlt: {
      en: 'Thermal isotherm diagram symbolizing sustained high-temperature heatwave conditions',
      hi: 'उच्च तापमान और लू की स्थिति दर्शाने वाला थर्मल आइसोथर्म आरेख',
    },
    accent: 'amber',
    whatIs: {
      en: 'A heatwave occurs when extreme daytime temperatures persist over consecutive days, often combined with warm nights that prevent the body from cooling down. Older adults, infants, outdoor workers, and pets are especially vulnerable.',
      hi: 'लू (हीटवेव) तब मानी जाती है जब लगातार कई दिनों तक तापमान सामान्य से काफी अधिक बना रहता है और रातें भी गर्म होने से शरीर ठंडा नहीं हो पाता। बुजुर्ग, छोटे बच्चे और बाहर काम करने वाले लोग सबसे अधिक संवेदनशील होते हैं।',
    },
    warningSigns: {
      en: [
        'Official heatwave advisories (yellow, orange, or red alerts) from meteorological agencies.',
        'Heat exhaustion signs: heavy sweating, fatigue, dizziness, headache, and nausea.',
        'Heatstroke emergency signs: hot dry or flushed skin, confusion, fainting, or body temperature above 40°C.',
        'Warm indoor spaces lacking cross-ventilation or cooling overnight.',
      ],
      hi: [
        'मौसम विभाग द्वारा जारी येलो, ऑरेंज या रेड हीटवेव अलर्ट।',
        'हीट एग्जॉशन के संकेत: अधिक पसीना, थकान, चक्कर, सिरदर्द और जी मिचलाना।',
        'हीटस्ट्रोक के आपातकालीन संकेत: बहुत गर्म या लाल त्वचा, भ्रम, बेहोशी या बहुत तेज बुखार (40°C से अधिक)।',
        'रात में भी कमरों की गर्मी कम न होना और हवा का संचार रुक जाना।',
      ],
    },
    before: {
      en: [
        'Schedule heavy chores, sports, and errands for early morning or late evening hours.',
        'Keep curtains closed on sun-facing windows during daytime and ventilate safely after sunset.',
        'Stock clean drinking water, oral rehydration salts (ORS), lemon water, and light cotton clothing.',
        'Check regularly on elderly relatives, neighbors, and outdoor pets.',
      ],
      hi: [
        'भारी काम, खेल और बाजार के काम सुबह जल्दी या शाम के समय निर्धारित करें।',
        'दिन में धूप वाली खिड़कियों पर पर्दे बंद रखें और सूर्यास्त के बाद हवा आने दें।',
        'साफ पीने का पानी, ORS पैकेट, नींबू पानी और हल्के सूती कपड़े उपलब्ध रखें।',
        'बुजुर्ग रिश्तेदारों, पड़ोसियों और पालतू जानवरों का नियमित हालचाल लें।',
      ],
    },
    during: {
      en: [
        'Drink water regularly even if you do not feel thirsty; use ORS, buttermilk, or coconut water after sweating.',
        'Wear lightweight, loose, light-colored cotton clothes, sunglasses, and a wide-brimmed hat outdoors.',
        'Take cool showers or place damp cloths on wrists, neck, and armpits to lower body heat.',
        'If someone shows heatstroke signs (confusion or fainting), call 108/112 immediately and move them to shade while cooling them.',
      ],
      hi: [
        'प्यास न लगने पर भी नियमित अंतराल पर पानी पिएं; पसीना अधिक होने पर ORS, छाछ या नारियल पानी लें।',
        'बाहर निकलते समय हल्के रंग के ढीले सूती कपड़े, धूप का चश्मा और टोपी या गमछा पहनें।',
        'शरीर को ठंडा रखने के लिए ठंडे पानी से नहाएं या गर्दन और कलाइयों पर गीला कपड़ा रखें।',
        'हीटस्ट्रोक के लक्षण (भ्रम या बेहोशी) दिखने पर तुरंत 108/112 पर कॉल करें और व्यक्ति को छाया में ठंडा करें।',
      ],
    },
    after: {
      en: [
        'Continue replenishing fluids and electrolytes for 24–48 hours after heavy heat exposure.',
        'Monitor vulnerable family members closely for delayed fatigue or dehydration symptoms.',
        'Inspect water storage hygiene and replace warm stagnant water.',
        'Support local heat-safety habits such as shaded rest stops and drinking-water points.',
      ],
      hi: [
        'अत्यधिक गर्मी के संपर्क के 24–48 घंटे बाद तक तरल पदार्थ और इलेक्ट्रोलाइट्स लेते रहें।',
        'बुजुर्गों व बच्चों में देर से दिखने वाली थकान या पानी की कमी पर ध्यान दें।',
        'पीने के पानी की टंकियों और बर्तनों की स्वच्छता की जांच करें।',
        'सामुदायिक छाया और पेयजल व्यवस्था जैसी अच्छी आदतों को बढ़ावा दें।',
      ],
    },
    mistakes: {
      en: [
        'Leaving children, elderly individuals, or pets inside a parked car—even for a few minutes.',
        'Waiting until extreme thirst hits before drinking water.',
        'Drinking excessive caffeine, alcohol, or very sugary drinks that worsen dehydration.',
        'Doing intense midday exercise outdoors during peak heat alerts.',
      ],
      hi: [
        'खड़ी कार के अंदर बच्चों, बुजुर्गों या पालतू जानवरों को कुछ मिनटों के लिए भी छोड़ना।',
        'बहुत अधिक प्यास लगने तक पानी न पीना।',
        'अधिक कैफीन, शराब या मीठे पेय लेना जो शरीर में पानी की कमी बढ़ा सकते हैं।',
        'हीट अलर्ट के दौरान दोपहर में कठिन व्यायाम या खेलकूद करना।',
      ],
    },
  },
];
