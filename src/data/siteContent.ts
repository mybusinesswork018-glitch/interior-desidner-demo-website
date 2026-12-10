import type {
  FaqItem,
  Language,
  LocalizedText,
  PillarItem,
  PortfolioCategory,
  PortfolioProject,
  ProcessStep,
  ServiceDiscipline,
  TestimonialPlaceholder,
  TransformationProject,
} from '../types/content';

export const BUSINESS_INFO = {
  name: 'KP Interior',
  category: {
    en: 'Interior Designer',
    gu: 'ઇન્ટિરિયર ડિઝાઇનર',
    hi: 'इंटीरियर डिज़ाइनर',
  } as LocalizedText,
  phoneDisplay: '+91 99741 26212',
  phoneHref: 'tel:+919974126212',
  whatsappNumber: '919974126212',
  address: {
    en: '527, Opp. Swaminarayan Park, Naroda Business Point, Nava Naroda, Ahmedabad, Gujarat 382330, India',
    gu: '૫૨૭, સ્વામિનારાયણ પાર્ક સામે, નરોડા બિઝનેસ પોઈન્ટ, નવા નરોડા, અમદાવાદ, ગુજરાત ૩૮૨૩૩૦, ભારત',
    hi: '527, स्वामीनारायण पार्क के सामने, नरोदा बिजनेस पॉइंट, नवा नरोदा, अहमदाबाद, गुजरात 382330, भारत',
  } as LocalizedText,
  hours: {
    en: 'Monday to Sunday, 10:00 AM – 9:00 PM',
    gu: 'સોમવાર થી રવિવાર, સવારે ૧૦:૦૦ – રાત્રે ૯:૦૦',
    hi: 'सोमवार से रविवार, सुबह 10:00 – रात 9:00 बजे',
  } as LocalizedText,
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=527+Naroda+Business+Point+Nava+Naroda+Ahmedabad+Gujarat+382330+India',
};

export const STUDIO_IMAGES = {
  heroLiving: '/src/assets/images/hero_luxury_living_1796916013204.jpg',
  beforeShell: '/src/assets/images/before_interior_shell_1796916014378.jpg',
  afterLiving: '/src/assets/images/after_interior_living_1796916013551.jpg',
  modularKitchen: '/src/assets/images/luxury_modular_kitchen_1796916014755.jpg',
  bedroomSuite: '/src/assets/images/luxury_bedroom_suite_1796916014951.jpg',
  commercialOffice: '/src/assets/images/luxury_commercial_office_1796916016178.jpg',
};

export const WHATSAPP_PREFILL: Record<Language, string> = {
  en: 'Hello KP Interior, I would like to inquire about an interior design consultation in Ahmedabad.',
  gu: 'નમસ્તે KP Interior, હું અમદાવાદમાં ઇન્ટિરિયર ડિઝાઇન કન્સલ્ટેશન માટે પૂછપરછ કરવા માંગુ છું.',
  hi: 'नमस्ते KP Interior, मैं अहमदाबाद में इंटीरियर डिज़ाइन परामर्श के बारे में जानकारी लेना चाहता/चाहती हूँ।',
};

export const UI_COPY = {
  nav: {
    about: { en: 'Studio', gu: 'સ્ટુડિયો', hi: 'स्टूडियो' },
    services: { en: 'Services', gu: 'સેવાઓ', hi: 'सेवाएँ' },
    portfolio: { en: 'Showcase', gu: 'શોકેસ', hi: 'शोकेस' },
    transformations: { en: 'Before & After', gu: 'પહેલાં અને પછી', hi: 'पहले और बाद' },
    contact: { en: 'Contact', gu: 'સંપર્ક', hi: 'संपर्क' },
    cta: { en: 'Book Consultation', gu: 'સલાહ બુક કરો', hi: 'परामर्श बुक करें' },
  },
  hero: {
    locationLine: {
      en: 'Nava Naroda · Ahmedabad · Gujarat',
      gu: 'નવા નરોડા · અમદાવાદ · ગુજરાત',
      hi: 'नवा नरोदा · अहमदाबाद · गुजरात',
    },
    headline: {
      en: 'Refined Spaces Shaped by Light, Material & Proportion.',
      gu: 'પ્રકાશ, સામગ્રી અને સંતુલનથી ઘડાયેલી ભવ્ય જગ્યાઓ.',
      hi: 'रोशनी, सामग्री और अनुपात से सजी सुरुचिपूर्ण जगहें।',
    },
    subheadline: {
      en: 'KP Interior is an Ahmedabad-based interior design studio crafting calm residential sanctuaries, modular kitchens, and composed commercial environments.',
      gu: 'KP Interior અમદાવાદ સ્થિત એક ઇન્ટિરિયર ડિઝાઇન સ્ટુડિયો છે, જે શાંત રહેણાંક ઘરો, મોડ્યુલર કિચન અને સુવ્યવસ્થિત કોમર્શિયલ જગ્યાઓની રચના કરે છે.',
      hi: 'KP Interior अहमदाबाद स्थित एक इंटीरियर डिज़ाइन स्टूडियो है, जो शांत आवासीय घरों, मॉड्यूलर किचन और सुव्यवस्थित कमर्शियल स्पेस का निर्माण करता है।',
    },
    primaryCta: {
      en: 'Schedule Studio Consultation',
      gu: 'સ્ટુડિયો કન્સલ્ટેશન બુક કરો',
      hi: 'स्टूडियो परामर्श शेड्यूल करें',
    },
    secondaryCta: {
      en: 'Explore Before & After',
      gu: 'પહેલાં અને પછી જુઓ',
      hi: 'पहले और बाद देखें',
    },
    hoursSummary: {
      en: 'Open Daily · 10:00 AM – 9:00 PM',
      gu: 'દરરોજ ખુલ્લું · સવારે ૧૦:૦૦ – રાત્રે ૯:૦૦',
      hi: 'प्रतिदिन खुला · सुबह 10:00 – रात 9:00',
    },
  },
  about: {
    kicker: {
      en: 'About KP Interior · Ahmedabad',
      gu: 'KP Interior વિશે · અમદાવાદ',
      hi: 'KP Interior के बारे में · अहमदाबाद',
    },
    title: {
      en: 'Quiet Luxury Rooted in Practical Living',
      gu: 'રોજિંદા જીવનની સુવિધા સાથે જોડાયેલી શાંત ભવ્યતા',
      hi: 'व्यावहारिक जीवनशैली से जुड़ी सौम्य विलासिता',
    },
    paragraphOne: {
      en: 'From our studio at Naroda Business Point in Nava Naroda, KP Interior approaches every residence and workplace with architectural clarity. We balance tactile natural surfaces—warm ivory limewash, travertine stone, fluted timber, and brushed brass—with thoughtful storage and effortless movement.',
      gu: 'નવા નરોડાના નરોડા બિઝનેસ પોઈન્ટ સ્થિત અમારા સ્ટુડિયોથી, KP Interior દરેક ઘર અને કાર્યસ્થળને આર્કિટેક્ચરલ સ્પષ્ટતા સાથે ડિઝાઇન કરે છે. અમે વોર્મ આઇવરી ફિનિશ, ટ્રાવર્ટાઇન સ્ટોન, ફ્લુટેડ વુડ અને બ્રશ્ડ બ્રાસ જેવી સામગ્રીને સ્માર્ટ સ્ટોરેજ અને સુગમતા સાથે સંતુલિત કરીએ છીએ.',
      hi: 'नवा नरोदा के नरोदा बिजनेस पॉइंट स्थित हमारे स्टूडियो से, KP Interior प्रत्येक निवास और कार्यस्थल को आर्किटेक्चरल स्पष्टता के साथ आकार देता है। हम वॉर्म आइवरी फ़िनिश, ट्रावर्टीन स्टोन, फ्लूटेड वुड और ब्रश्ड ब्रास को स्मार्ट स्टोरेज और सहज उपयोगिता के साथ संतुलित करते हैं।',
    },
    paragraphTwo: {
      en: 'Every project scope is customized transparently around your floor plan, family lifestyle, and budget—without rigid templates or rushed finishes.',
      gu: 'દરેક પ્રોજેક્ટની રૂપરેખા તમારા ફ્લોર પ્લાન, પરિવારની જીવનશૈલી અને બજેટ મુજબ પારદર્શક રીતે તૈયાર કરવામાં આવે છે.',
      hi: 'प्रत्येक प्रोजेक्ट की रूपरेखा आपके फ़्लोर प्लान, जीवनशैली और बजट के अनुसार पारदर्शी ढंग से तैयार की जाती है।',
    },
    studioLabel: {
      en: 'Studio Address',
      gu: 'સ્ટુડિયોનું સરનામું',
      hi: 'स्टूडियो का पता',
    },
    callLabel: {
      en: 'Direct Consultation Line',
      gu: 'સીધો સંપર્ક નંબર',
      hi: 'सीधा परामर्श नंबर',
    },
    availabilityLabel: {
      en: 'Studio Hours',
      gu: 'સ્ટુડિયોનો સમય',
      hi: 'स्टूडियो समय',
    },
  },
  servicesSection: {
    kicker: {
      en: 'Design Disciplines · Customizable Scopes',
      gu: 'ડિઝાઇન સેવાઓ · કસ્ટમાઇઝેબલ સ્કોપ',
      hi: 'डिज़ाइन सेवाएँ · कस्टमाइज़ेबल स्कोप',
    },
    title: {
      en: 'Tailored Interior Architecture for Home & Work',
      gu: 'ઘર અને કાર્યસ્થળ માટે વિશેષ ઇન્ટિરિયર આર્કિટેક્ચર',
      hi: 'घर और कार्यस्थल के लिए विशिष्ट इंटीरियर आर्किटेक्चर',
    },
    subtitle: {
      en: 'Explore our four core studio disciplines. Each scope below is modular and adapted during your personal consultation to match site requirements.',
      gu: 'અમારી ચાર મુખ્ય ડિઝાઇન શ્રેણીઓ જુઓ. નીચેની દરેક સેવા તમારી સાઇટ અને જરૂરિયાત મુજબ કન્સલ્ટેશન દરમિયાન અનુકૂળ કરવામાં આવે છે.',
      hi: 'हमारी चार प्रमुख डिज़ाइन श्रेणियाँ देखें। नीचे दी गई प्रत्येक सेवा परामर्श के दौरान आपकी साइट और आवश्यकता के अनुसार अनुकूलित की जाती है।',
    },
    scopeHeading: {
      en: 'Typical Deliverable Focus',
      gu: 'મુખ્ય કાર્યક્ષેત્ર',
      hi: 'प्रमुख कार्यक्षेत्र',
    },
    materialHeading: {
      en: 'Signature Material Direction',
      gu: 'સામગ્રીની પસંદગી',
      hi: 'सामग्री दिशा',
    },
    inquireServiceCta: {
      en: 'Discuss This Scope',
      gu: 'આ સેવા માટે ચર્ચા કરો',
      hi: 'इस सेवा पर चर्चा करें',
    },
  },
  portfolio: {
    kicker: {
      en: 'Visual Showcase · Editable Portfolio Gallery',
      gu: 'વિઝ્યુઅલ શોકેસ · એડિટેબલ પોર્ટફોલિયો ગેલેરી',
      hi: 'विज़ुअल शोकेस · संपादन योग्य पोर्टफ़ोलियो गैलरी',
    },
    title: {
      en: 'Curated Spatial Concepts',
      gu: 'પસંદગીના ઇન્ટિરિયર કોન્સેપ્ટ્સ',
      hi: 'संकलित इंटीरियर कॉन्सेप्ट्स',
    },
    subtitle: {
      en: 'Representative interior concept visuals illustrating our palette, lighting geometry, and joinery sensibility. Click any frame to inspect details.',
      gu: 'અમારી કલર પેલેટ, લાઇટિંગ અને ફર્નિચર ડિઝાઇનની સમજ દર્શાવતા પ્રતિનિધિ કોન્સેપ્ટ વિઝ્યુઅલ્સ. વિગતો જોવા માટે કોઈપણ ફોટો પર ક્લિક કરો.',
      hi: 'हमारी कलर पैलेट, लाइटिंग और फ़र्नीचर डिज़ाइन की समझ दर्शाने वाले प्रतिनिधि कॉन्सेप्ट विज़ुअल्स। विवरण देखने के लिए किसी भी फ़ोटो पर क्लिक करें।',
    },
    categories: {
      all: { en: 'All Spaces', gu: 'બધી જગ્યાઓ', hi: 'सभी स्थान' },
      residential: { en: 'Residential', gu: 'રહેણાંક', hi: 'आवासीय' },
      kitchen: { en: 'Modular Kitchen', gu: 'મોડ્યુલર કિચન', hi: 'मॉड्यूलर किचन' },
      'bedroom-living': { en: 'Bedroom & Living', gu: 'બેડરૂમ અને લિવિંગ', hi: 'बेडरूम और लिविंग' },
      commercial: { en: 'Commercial', gu: 'કોમર્શિયલ', hi: 'कमर्शियल' },
    } as Record<PortfolioCategory, LocalizedText>,
    inspectLabel: {
      en: 'Inspect Space',
      gu: 'વિગત જુઓ',
      hi: 'विस्तार देखें',
    },
    lightboxClose: { en: 'Close', gu: 'બંધ કરો', hi: 'बंद करें' },
    lightboxMaterials: { en: 'Material Palette', gu: 'સામગ્રી', hi: 'सामग्री' },
    lightboxPrev: { en: 'Previous', gu: 'પાછળ', hi: 'पिछला' },
    lightboxNext: { en: 'Next', gu: 'આગળ', hi: 'अगला' },
  },
  beforeAfter: {
    kicker: {
      en: 'Interactive Comparison · Drag to Reveal',
      gu: 'ઇન્ટરેક્ટિવ સરખામણી · ખસેડીને જુઓ',
      hi: 'इंटरैक्टिव तुलना · स्लाइड करके देखें',
    },
    title: {
      en: 'Before & After Spatial Transformations',
      gu: 'પહેલાં અને પછીનું અદ્ભુત પરિવર્તન',
      hi: 'पहले और बाद का स्थानिक रूपांतरण',
    },
    subtitle: {
      en: 'Slide across the architectural divider to compare raw site shells and structural plans with composed luxury finishes. Select a space layout below.',
      gu: 'મૂળ સ્થિતિ અને ડિઝાઇન કરેલા ભવ્ય ફિનિશ વચ્ચેનો તફાવત જોવા માટે સ્લાઇડર ખસેડો. નીચેથી અલગ-અલગ લેઆઉટ પસંદ કરો.',
      hi: 'मूल ढाँचे और तैयार सुरुचिपूर्ण फ़िनिश के बीच अंतर देखने के लिए स्लाइडर को घुमाएँ। नीचे से विभिन्न लेआउट चुनें।',
    },
    dragHint: {
      en: 'Drag slider or use Left / Right arrow keys',
      gu: 'સ્લાઇડર ખેંચો અથવા એરો કીનો ઉપયોગ કરો',
      hi: 'स्लाइडर खींचें या एरो कुंजी का उपयोग करें',
    },
    highlightsTitle: {
      en: 'Key Architectural Changes',
      gu: 'મુખ્ય આર્કિટેક્ચરલ ફેરફારો',
      hi: 'प्रमुख आर्किटेक्चरल परिवर्तन',
    },
    blueprintCaptionBefore: {
      en: 'Architectural Structural Shell / Concept Elevation',
      gu: 'મૂળ સ્ટ્રક્ચરલ શેલ / આર્કિટેક્ચરલ પ્લાન',
      hi: 'मूल स्ट्रक्चरल शेल / आर्किटेक्चरल प्लान',
    },
  },
  whyChoose: {
    kicker: {
      en: 'Studio Principles',
      gu: 'અમારા સિદ્ધાંતો',
      hi: 'स्टूडियो सिद्धांत',
    },
    title: {
      en: 'Why Homeowners & Businesses Work With KP Interior',
      gu: 'ઘરમાલિકો અને વ્યવસાયો KP Interior કેમ પસંદ કરે છે',
      hi: 'घर के मालिक और व्यवसाय KP Interior को क्यों चुनते हैं',
    },
  },
  process: {
    kicker: {
      en: 'Methodology',
      gu: 'કાર્યપદ્ધતિ',
      hi: 'कार्यप्रणाली',
    },
    title: {
      en: 'Our Four-Stage Design Process',
      gu: 'અમારી ચાર-તબક્કાની ડિઝાઇન પ્રક્રિયા',
      hi: 'हमारी चार-चरणीय डिज़ाइन प्रक्रिया',
    },
  },
  testimonials: {
    kicker: {
      en: 'Client Feedback & Studio References',
      gu: 'ગ્રાહક પ્રતિસાદ અને સંદર્ભ',
      hi: 'ग्राहक प्रतिक्रिया और संदर्भ',
    },
    title: {
      en: 'Built on Transparent Trust',
      gu: 'પારદર્શક વિશ્વાસ પર નિર્મિત',
      hi: 'पारदर्शी विश्वास पर आधारित',
    },
    subtitle: {
      en: 'We publish verified client testimonials only with explicit client consent. These editable review slots are ready for upcoming client stories—reach out to request direct project references during your consultation.',
      gu: 'અમે માત્ર ગ્રાહકની સંમતિથી જ પ્રમાણિત પ્રતિસાદો પ્રકાશિત કરીએ છીએ. નીચેના એડિટેબલ સ્લોટ્સ નવા ગ્રાહક અનુભવો માટે તૈયાર છે — કન્સલ્ટેશન દરમિયાન તમે સીધા સંદર્ભો મેળવી શકો છો.',
      hi: 'हम केवल ग्राहक की सहमति से ही सत्यापित समीक्षाएँ प्रकाशित करते हैं। ये संपादन योग्य स्लॉट आगामी ग्राहक अनुभवों के लिए तैयार हैं — परामर्श के दौरान आप प्रत्यक्ष संदर्भ मांग सकते हैं।',
    },
    ctaText: {
      en: 'Request Studio Reference Walk-Through',
      gu: 'સ્ટુડિયો રેફરન્સ માટે પૂછપરછ કરો',
      hi: 'स्टूडियो रेफ़रेंस के लिए पूछें',
    },
  },
  faq: {
    kicker: {
      en: 'Common Questions',
      gu: 'સામાન્ય પ્રશ્નો',
      hi: 'सामान्य प्रश्न',
    },
    title: {
      en: 'Frequently Asked Questions',
      gu: 'વારંવાર પૂછાતા પ્રશ્નો',
      hi: 'अक्सर पूछे जाने वाले प्रश्न',
    },
  },
  contact: {
    kicker: {
      en: 'Begin Your Project',
      gu: 'તમારો પ્રોજેક્ટ શરૂ કરો',
      hi: 'अपना प्रोजेक्ट शुरू करें',
    },
    title: {
      en: 'Book a Studio Consultation in Ahmedabad',
      gu: 'અમદાવાદમાં સ્ટુડિયો કન્સલ્ટેશન બુક કરો',
      hi: 'अहमदाबाद में स्टूडियो परामर्श बुक करें',
    },
    subtitle: {
      en: 'Share your space type and requirements below. We respond to every inquiry during our daily studio hours (10 AM – 9 PM).',
      gu: 'તમારી જગ્યાનો પ્રકાર અને જરૂરિયાતો નીચે જણાવો. અમે દરરોજ સવારે ૧૦ થી રાત્રે ૯ દરમિયાન દરેક પૂછપરછનો જવાબ આપીએ છીએ.',
      hi: 'नीचे अपने स्थान का प्रकार और आवश्यकताएँ साझा करें। हम प्रतिदिन सुबह 10 से रात 9 बजे के बीच प्रत्येक पूछताछ का उत्तर देते हैं।',
    },
    form: {
      nameLabel: { en: 'Full Name', gu: 'પૂરું નામ', hi: 'पूरा नाम' },
      namePlaceholder: { en: 'Your name', gu: 'તમારું નામ', hi: 'आपका नाम' },
      phoneLabel: { en: 'Phone / WhatsApp Number', gu: 'ફોન / વોટ્સએપ નંબર', hi: 'फ़ोन / व्हाट्सऐप नंबर' },
      phonePlaceholder: { en: '+91 98XXX XXXXX', gu: '+91 98XXX XXXXX', hi: '+91 98XXX XXXXX' },
      emailLabel: { en: 'Email Address (Optional)', gu: 'ઈમેલ સરનામું (વૈકલ્પિક)', hi: 'ईमेल पता (वैकल्पिक)' },
      emailPlaceholder: { en: 'name@example.com', gu: 'name@example.com', hi: 'name@example.com' },
      serviceLabel: { en: 'Space / Service Focus', gu: 'જગ્યા / સેવાનો પ્રકાર', hi: 'स्थान / सेवा का प्रकार' },
      locationLabel: { en: 'Property Location in Ahmedabad', gu: 'અમદાવાદમાં પ્રોપર્ટીનું સ્થળ', hi: 'अहमदाबाद में प्रॉपर्टी का स्थान' },
      locationPlaceholder: {
        en: 'e.g., Nava Naroda, Nikol, Bopal, SG Highway',
        gu: 'દા.ત., નવા નરોડા, નિકોલ, બોપલ, એસ.જી. હાઇવે',
        hi: 'उदा., नवा नरोदा, निकोल, बोपल, एसजी हाईवे',
      },
      messageLabel: { en: 'Project Details & Timeline', gu: 'પ્રોજેક્ટની વિગતો અને સમયરેખા', hi: 'प्रोजेक्ट विवरण और समयसीमा' },
      messagePlaceholder: {
        en: 'Tell us about room sizes, possession timeline, or design preferences...',
        gu: 'રૂમની સાઈઝ, પઝેશન સમય અથવા ડિઝાઇન પસંદગી વિશે જણાવો...',
        hi: 'कमरे के आकार, पज़ेशन समय या डिज़ाइन प्राथमिकताओं के बारे में बताएं...',
      },
      submitBtn: { en: 'Submit Inquiry', gu: 'પૂછપરછ મોકલો', hi: 'पूछताछ भेजें' },
      whatsappBtn: { en: 'Send Directly via WhatsApp', gu: 'સીધું WhatsApp પર મોકલો', hi: 'सीधे WhatsApp पर भेजें' },
      validationName: {
        en: 'Please enter your full name (at least 2 characters).',
        gu: 'કૃપા કરીને તમારું પૂરું નામ લખો (ઓછામાં ઓછા ૨ અક્ષર).',
        hi: 'कृपया अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।',
      },
      validationPhone: {
        en: 'Please enter a valid 10-digit phone number.',
        gu: 'કૃપા કરીને માન્ય ૧૦-અંકનો ફોન નંબર દાખલ કરો.',
        hi: 'कृपया एक मान्य 10-अंकीय फ़ोन नंबर दर्ज करें।',
      },
      validationEmail: {
        en: 'Please enter a valid email address.',
        gu: 'કૃપા કરીને માન્ય ઈમેલ સરનામું દાખલ કરો.',
        hi: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
      },
      validationMessage: {
        en: 'Please share a brief note about your project (at least 10 characters).',
        gu: 'કૃપા કરીને તમારા પ્રોજેક્ટ વિશે ટૂંકી માહિતી લખો (ઓછામાં ઓછા ૧૦ અક્ષર).',
        hi: 'कृपया अपने प्रोजेक्ट के बारे में संक्षिप्त जानकारी दें (कम से कम 10 अक्षर)।',
      },
      successTitle: {
        en: 'Inquiry Recorded Successfully',
        gu: 'તમારી પૂછપરછ સફળતાપૂર્વક નોંધાઈ છે',
        hi: 'आपकी पूछताछ सफलतापूर्वक दर्ज की गई',
      },
      successDesc: {
        en: 'Thank you for reaching out to KP Interior. For immediate scheduling, you can also send these details directly on WhatsApp or call +91 99741 26212.',
        gu: 'KP Interior નો સંપર્ક કરવા બદલ આભાર. તાત્કાલિક અપોઇન્ટમેન્ટ માટે તમે આ વિગતો સીધી WhatsApp પર મોકલી શકો છો અથવા +91 99741 26212 પર કૉલ કરી શકો છો.',
        hi: 'KP Interior से संपर्क करने के लिए धन्यवाद। त्वरित शेड्यूलिंग के लिए आप ये विवरण सीधे WhatsApp पर भेज सकते हैं या +91 99741 26212 पर कॉल कर सकते हैं।',
      },
      newInquiryBtn: {
        en: 'Submit Another Inquiry',
        gu: 'બીજી પૂછપરછ મોકલો',
        hi: 'एक और पूछताछ भेजें',
      },
    },
    mapCard: {
      visitHeading: { en: 'Visit Our Studio', gu: 'અમારા સ્ટુડિયોની મુલાકાત લો', hi: 'हमारे स्टूडियो पर पधारें' },
      directionsBtn: { en: 'Open in Google Maps', gu: 'Google Maps માં ખોલો', hi: 'Google Maps में खोलें' },
      callNowBtn: { en: 'Call Studio', gu: 'કૉલ કરો', hi: 'कॉल करें' },
      hoursLabel: { en: 'Working Hours', gu: 'કામકાજનો સમય', hi: 'कार्य समय' },
      hoursDays: { en: 'Monday – Sunday', gu: 'સોમવાર – રવિવાર', hi: 'सोमवार – रविवार' },
      hoursTime: { en: '10:00 AM – 9:00 PM', gu: 'સવારે ૧૦:૦૦ – રાત્રે ૯:૦૦', hi: 'सुबह 10:00 – रात 9:00' },
    },
  },
  footer: {
    tagline: {
      en: 'Bespoke residential & commercial interior architecture in Ahmedabad, Gujarat.',
      gu: 'અમદાવાદ, ગુજરાતમાં રહેણાંક અને કોમર્શિયલ ઇન્ટિરિયર આર્કિટેક્ચર સ્ટુડિયો.',
      hi: 'अहमदाबाद, गुजरात में आवासीय और कमर्शियल इंटीरियर आर्किटेक्चर स्टूडियो।',
    },
    navigationHeading: { en: 'Navigation', gu: 'નેવિગેશન', hi: 'नेविगेशन' },
    disciplinesHeading: { en: 'Disciplines', gu: 'વિભાગો', hi: 'सेवा क्षेत्र' },
    visitHeading: { en: 'Studio & Hours', gu: 'સ્ટુડિયો અને સમય', hi: 'स्टूडियो और समय' },
    rights: {
      en: 'All rights reserved.',
      gu: 'સર્વાધિકાર સુરક્ષિત.',
      hi: 'सर्वाधिकार सुरक्षित।',
    },
  },
  floating: {
    whatsappTooltip: {
      en: 'Chat on WhatsApp',
      gu: 'WhatsApp પર વાત કરો',
      hi: 'WhatsApp पर चैट करें',
    },
    backToTop: {
      en: 'Back to top',
      gu: 'ઉપર જાઓ',
      hi: 'ऊपर जाएँ',
    },
  },
};

export const SERVICE_DISCIPLINES: ServiceDiscipline[] = [
  {
    id: 'residential',
    anchorId: 'service-residential',
    index: '01',
    categoryKey: 'residential',
    title: {
      en: 'Residential Interior Design',
      gu: 'રહેણાંક ઇન્ટિરિયર ડિઝાઇન',
      hi: 'आवासीय इंटीरियर डिज़ाइन',
    },
    subtitle: {
      en: 'Full-Home Spatial Planning & Turnkey Execution',
      gu: 'સંપૂર્ણ ઘરનું આયોજન અને ટર્નકી અમલીકરણ',
      hi: 'संपूर्ण गृह नियोजन और टर्नकी निष्पादन',
    },
    description: {
      en: 'Cohesive interior design for apartments, bungalows, and penthouses—uniting circulation flow, natural daylight, bespoke furniture, and calm neutral palettes.',
      gu: 'એપાર્ટમેન્ટ્સ, બંગલા અને પેન્ટહાઉસ માટે સુમેળભરી ઇન્ટિરિયર ડિઝાઇન — જે જગ્યાના પ્રવાહ, કુદરતી પ્રકાશ, કસ્ટમ ફર્નિચર અને શાંત રંગોને એકસૂત્ર કરે છે.',
      hi: 'अपार्टमेंट, बंगले और पेंटहाउस के लिए सुसंगत इंटीरियर डिज़ाइन — जो स्पेस फ्लो, प्राकृतिक रोशनी, कस्टम फ़र्नीचर और शांत रंग संयोजन को एक साथ जोड़ता है।',
    },
    scopeNotes: {
      en: [
        '2D space layout & furniture zoning',
        '3D mood boards & material curation',
        'False ceiling, electrical & ambient lighting',
        'Custom woodwork & soft furnishing guidance',
      ],
      gu: [
        '૨D સ્પેસ લેઆઉટ અને ફર્નિચર ઝોનિંગ',
        '૩D મૂડ બોર્ડ અને સામગ્રીની પસંદગી',
        'ફોલ્સ સીલિંગ, ઇલેક્ટ્રિકલ અને એમ્બિયન્ટ લાઇટિંગ',
        'કસ્ટમ વુડવર્ક અને સોફ્ટ ફર્નિશિંગ માર્ગદર્શન',
      ],
      hi: [
        '2D स्पेस लेआउट और फ़र्नीचर ज़ोनिंग',
        '3D मूड बोर्ड और सामग्री चयन',
        'फ़ॉल्स सीलिंग, इलेक्ट्रिकल और एम्बिएंट लाइटिंग',
        'कस्टम वुडवर्क और सॉफ्ट फ़र्निशिंग मार्गदर्शन',
      ],
    },
    materialPalette: {
      en: 'Limewash Ivory · Travertine · Smoked Walnut · Brushed Brass',
      gu: 'લાઇમવોશ આઇવરી · ટ્રાવર્ટાઇન · સ્મોક્ડ વોલનટ · બ્રશ્ડ બ્રાસ',
      hi: 'लाइमवॉश आइवरी · ट्रावर्टीन · स्मोक्ड वॉलनट · ब्रश्ड ब्रास',
    },
    image: STUDIO_IMAGES.afterLiving,
    imageAlt: {
      en: 'Warm ivory and walnut residential living room concept by KP Interior',
      gu: 'KP Interior દ્વારા વોર્મ આઇવરી અને વોલનટ રહેણાંક લિવિંગ રૂમ કોન્સેપ્ટ',
      hi: 'KP Interior द्वारा वॉर्म आइवरी और वॉलनट आवासीय लिविंग रूम कॉन्सेप्ट',
    },
    customizableNote: {
      en: 'Editable scope — tailored to 2 BHK, 3 BHK, 4 BHK, or villa layouts.',
      gu: 'કસ્ટમાઇઝેબલ સ્કોપ — ૨ BHK, ૩ BHK, ૪ BHK અથવા વિલા લેઆઉટ મુજબ.',
      hi: 'संपादन योग्य स्कोप — 2 BHK, 3 BHK, 4 BHK या विला लेआउट के अनुसार।',
    },
  },
  {
    id: 'modular-kitchen',
    anchorId: 'service-kitchen',
    index: '02',
    categoryKey: 'kitchen',
    title: {
      en: 'Modular Kitchen Design',
      gu: 'મોડ્યુલર કિચન ડિઝાઇન',
      hi: 'मॉड्यूलर किचन डिज़ाइन',
    },
    subtitle: {
      en: 'Ergonomic Work Triangles & Precision Joinery',
      gu: 'અર્ગોનોમિક વર્ક ટ્રાયેંગલ અને સચોટ કારીગરી',
      hi: 'एर्गोनॉमिक वर्क ट्रायंगल और सटीक कारीगरी',
    },
    description: {
      en: 'High-utility modular kitchens engineered for Indian cooking workflows—combining moisture-resistant carcasses, stone islands, and concealed hardware.',
      gu: 'ભારતીય રસોઈની જરૂરિયાતોને અનુરૂપ ઉચ્ચ-ઉપયોગી મોડ્યુલર કિચન — ભેજ-પ્રતિરોધક સ્ટ્રક્ચર, સ્ટોન આઇલેન્ડ અને હિડન હાર્ડવેરના સમન્વય સાથે.',
      hi: 'भारतीय रसोई के अनुरूप उच्च-उपयोगी मॉड्यूलर किचन — नमी-रोधी बॉडी, स्टोन आइलैंड और छुपी हुई हार्डवेयर फिटिंग के संयोजन के साथ।',
    },
    scopeNotes: {
      en: [
        'L-shaped, U-shaped, parallel & island configurations',
        'Pantry pull-outs, tall units & corner organizers',
        'Quartz, porcelain & veined marble countertops',
        'Integrated hob, chimney & under-cabinet lighting',
      ],
      gu: [
        'L-શેપ, U-શેપ, પેરેલલ અને આઇલેન્ડ લેઆઉટ',
        'પેન્ટ્રી પુલ-આઉટ, ટોલ યુનિટ અને કોર્નર ઓર્ગેનાઇઝર',
        'ક્વાર્ટ્ઝ, પોર્સેલેન અને માર્બલ કાઉન્ટરટોપ્સ',
        'હોબ, ચીમની અને અંડર-કેબિનેટ લાઇટિંગ સંકલન',
      ],
      hi: [
        'L-शेप, U-शेप, पैरेलल और आइलैंड लेआउट',
        'पैंट्री पुल-आउट, टॉल यूनिट और कॉर्नर ऑर्गनाइज़र',
        'क्वार्ट्ज़, पोर्सिलेन और मार्बल काउंटरटॉप्स',
        'हॉब, चिमनी और अंडर-कैबिनेट लाइटिंग एकीकरण',
      ],
    },
    materialPalette: {
      en: 'Champagne Matte Acrylic · Calacatta Stone · Soft-Close Hardware',
      gu: 'શેમ્પેઈન મેટ એક્રેલિક · કાલાકાટા સ્ટોન · સોફ્ટ-ક્લોઝ હાર્ડવેર',
      hi: 'शैम्पेन मैट एक्रिलिक · कैलाकट्टा स्टोन · सॉफ्ट-क्लोज़ हार्डवेयर',
    },
    image: STUDIO_IMAGES.modularKitchen,
    imageAlt: {
      en: 'Bespoke champagne beige modular kitchen with marble waterfall island',
      gu: 'માર્બલ વોટરફોલ આઇલેન્ડ સાથે શેમ્પેઈન બેજ મોડ્યુલર કિચન',
      hi: 'मार्बल वॉटरफ़ॉल आइलैंड के साथ शैम्पेन बेज मॉड्यूलर किचन',
    },
    customizableNote: {
      en: 'Editable scope — finishes and hardware grades selected with client.',
      gu: 'કસ્ટમાઇઝેબલ સ્કોપ — ગ્રાહકની પસંદગી મુજબ ફિનિશ અને હાર્ડવેર.',
      hi: 'संपादन योग्य स्कोप — ग्राहक की पसंद के अनुसार फ़िनिश और हार्डवेयर।',
    },
  },
  {
    id: 'bedroom-living',
    anchorId: 'service-bedroom-living',
    index: '03',
    categoryKey: 'bedroom-living',
    title: {
      en: 'Bedroom & Living Room Interiors',
      gu: 'બેડરૂમ અને લિવિંગ રૂમ ઇન્ટિરિયર',
      hi: 'बेडरूम और लिविंग रूम इंटीरियर',
    },
    subtitle: {
      en: 'Restful Sanctuaries & Social Gathering Spaces',
      gu: 'આરામદાયક શયનખંડ અને આકર્ષક બેઠક વ્યવસ્થા',
      hi: 'सुकून भरे शयनकक्ष और आत्मीय बैठक कक्ष',
    },
    description: {
      en: 'Bespoke wardrobes, fluted headboard walls, layered linen upholstery, and architectural TV consoles designed for warmth, acoustics, and daily calm.',
      gu: 'વૈવિધ્યસભર વોર્ડરોબ, ફ્લુટેડ હેડબોર્ડ વોલ, લિનન અપહોલ્સ્ટરી અને ટીવી કન્સોલ — જે ઘરમાં હૂંફ અને શાંતિ લાવે છે.',
      hi: 'कस्टम वॉर्डरोब, फ्लूटेड हेडबोर्ड वॉल, लिनन अपहोल्स्ट्री और टीवी कंसोल — जो कमरे में गर्माहट और शांति प्रदान करते हैं।',
    },
    scopeNotes: {
      en: [
        'Floor-to-ceiling sliding & hinged wardrobes',
        'Upholstered beds, fluted paneling & bedside lighting',
        'Bespoke TV feature walls & display shelving',
        'Drapery, rugs & tactile upholstery pairing',
      ],
      gu: [
        'ફ્લોર-ટુ-સીલિંગ સ્લાઇડિંગ અને હિન્જ્ડ વોર્ડરોબ',
        'અપહોલ્સ્ટર્ડ બેડ, ફ્લુટેડ પેનલિંગ અને બેડસાઇડ લાઇટિંગ',
        'કસ્ટમ ટીવી ફીચર વોલ અને ડિસ્પ્લે શેલ્ફ',
        'પડદા, રગ્સ અને ટેક્સચર્ડ ફેબ્રિક સંયોજન',
      ],
      hi: [
        'फ़्लोर-टू-सीलिंग स्लाइडिंग और हिंज्ड वॉर्डरोब',
        'अपहोल्स्टर्ड बेड, फ्लूटेड पैनलिंग और बेडसाइड लाइटिंग',
        'कस्टम टीवी फ़ीचर वॉल और डिस्प्ले शेल्विंग',
        'ड्रेपरी, रग्स और टेक्सचर्ड फ़ैब्रिक संयोजन',
      ],
    },
    materialPalette: {
      en: 'Fluted Walnut · Natural Linen · Alabaster Lighting · Charcoal Trim',
      gu: 'ફ્લુટેડ વોલનટ · નેચરલ લિનન · અલાબાસ્ટર લાઇટિંગ · ચારકોલ ટ્રીમ',
      hi: 'फ्लूटेड वॉलनट · नेचुरल लिनन · अलाबास्टर लाइटिंग · चारकोल ट्रिम',
    },
    image: STUDIO_IMAGES.bedroomSuite,
    imageAlt: {
      en: 'Calm luxury master bedroom with fluted walnut paneling and pendant lamps',
      gu: 'ફ્લુટેડ વોલનટ પેનલિંગ અને પેન્ડન્ટ લેમ્પ સાથે શાંત માસ્ટર બેડરૂમ',
      hi: 'फ्लूटेड वॉलनट पैनलिंग और पेंडेंट लैंप के साथ शांत मास्टर बेडरूम',
    },
    customizableNote: {
      en: 'Editable scope — master suites, guest rooms, and formal living lounges.',
      gu: 'કસ્ટમાઇઝેબલ સ્કોપ — માસ્ટર સ્યુટ, ગેસ્ટ રૂમ અને લિવિંગ લાઉન્જ.',
      hi: 'संपादन योग्य स्कोप — मास्टर सूट, गेस्ट रूम और लिविंग लाउंज।',
    },
  },
  {
    id: 'office-commercial',
    anchorId: 'service-commercial',
    index: '04',
    categoryKey: 'commercial',
    title: {
      en: 'Office & Commercial Interiors',
      gu: 'ઓફિસ અને કોમર્શિયલ ઇન્ટિરિયર',
      hi: 'ऑफिस और कमर्शियल इंटीरियर',
    },
    subtitle: {
      en: 'Executive Studios, Showrooms & Client Lounges',
      gu: 'એક્ઝિક્યુટિવ ઓફિસ, શોરૂમ અને ક્લાયન્ટ લાઉન્જ',
      hi: 'एग्ज़ीक्यूटिव स्टूडियो, शोरूम और क्लाइंट लाउंज',
    },
    description: {
      en: 'Composed work environments that elevate brand presence—featuring acoustic zoning, glass partitions, boardroom joinery, and glare-free linear lighting.',
      gu: 'બ્રાન્ડની પ્રતિષ્ઠા વધારતા સુવ્યવસ્થિત કાર્યસ્થળો — એકોસ્ટિક ઝોનિંગ, ગ્લાસ પાર્ટીશન, બોર્ડરૂમ ફર્નિચર અને લીનિયર લાઇટિંગ સાથે.',
      hi: 'ब्रांड की प्रतिष्ठा बढ़ाने वाले सुव्यवस्थित कार्यस्थल — एकॉस्टिक ज़ोनिंग, ग्लास पार्टीशन, बोर्डरूम फ़र्नीचर और लीनियर लाइटिंग के साथ।',
    },
    scopeNotes: {
      en: [
        'Reception lounges & executive cabin planning',
        'Fluted glass partitions & acoustic wall treatments',
        'Workstation ergonomics & concealed cable routing',
        'Retail display fixtures & studio lighting design',
      ],
      gu: [
        'રિસેપ્શન લાઉન્જ અને એક્ઝિક્યુટિવ કેબિન પ્લાનિંગ',
        'ફ્લુટેડ ગ્લાસ પાર્ટીશન અને એકોસ્ટિક વોલ ટ્રીટમેન્ટ',
        'વર્કસ્ટેશન અર્ગોનોમિક્સ અને કન્સીલ્ડ કેબલિંગ',
        'રિટેલ ડિસ્પ્લે ફિક્સ્ચર અને સ્ટુડિયો લાઇટિંગ',
      ],
      hi: [
        'रिसेप्शन लाउंज और एग्ज़ीक्यूटिव केबिन प्लानिंग',
        'फ्लूटेड ग्लास पार्टीशन और एकॉस्टिक वॉल ट्रीटमेंट',
        'वर्कस्टेशन एर्गोनॉमिक्स और कंसील्ड केबलिंग',
        'रिटेल डिस्प्ले फ़िक्स्चर और स्टूडियो लाइटिंग',
      ],
    },
    materialPalette: {
      en: 'Smoked Oak · Fluted Glass · Travertine Cladding · Champagne Leather',
      gu: 'સ્મોક્ડ ઓક · ફ્લુટેડ ગ્લાસ · ટ્રાવર્ટાઇન ક્લેડિંગ · શેમ્પેઈન લેધર',
      hi: 'स्मोक्ड ओक · फ्लूटेड ग्लास · ट्रावर्टीन क्लैडिंग · शैम्पेन लेदर',
    },
    image: STUDIO_IMAGES.commercialOffice,
    imageAlt: {
      en: 'Executive office boardroom with smoked oak table and travertine feature wall',
      gu: 'સ્મોક્ડ ઓક ટેબલ અને ટ્રાવર્ટાઇન વોલ સાથે એક્ઝિક્યુટિવ ઓફિસ બોર્ડરૂમ',
      hi: 'स्मोक्ड ओक टेबल और ट्रावर्टीन वॉल के साथ एग्ज़ीक्यूटिव ऑफिस बोर्डरूम',
    },
    customizableNote: {
      en: 'Editable scope — corporate offices, clinics, boutiques, and showrooms.',
      gu: 'કસ્ટમાઇઝેબલ સ્કોપ — કોર્પોરેટ ઓફિસ, ક્લિનિક, બુટિક અને શોરૂમ.',
      hi: 'संपादन योग्य स्कोप — कॉर्पोरेट ऑफिस, क्लिनिक, बुटीक और शोरूम।',
    },
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'concept-pavilion-living',
    title: {
      en: 'Sunlight & Walnut Pavilion Residence',
      gu: 'સનલાઇટ એન્ડ વોલનટ પેવિલિયન રેસિડેન્સ',
      hi: 'सनलाइट एंड वॉलनट पैविलियन रेज़िडेंस',
    },
    category: 'residential',
    categoryLabel: {
      en: 'Residential Concept',
      gu: 'રહેણાંક કોન્સેપ્ટ',
      hi: 'आवासीय कॉन्सेप्ट',
    },
    locationLabel: {
      en: 'Conceptual Showcase · Living Lounge',
      gu: 'કોન્સેપ્ટ શોકેસ · લિવિંગ લાઉન્જ',
      hi: 'कॉन्सेप्ट शोकेस · लिविंग लाउंज',
    },
    conceptStatus: {
      en: 'Editable Sample Visual',
      gu: 'એડિટેબલ સેમ્પલ વિઝ્યુઅલ',
      hi: 'संपादन योग्य सैंपल विज़ुअल',
    },
    summary: {
      en: 'An expansive residential living hall anchored by full-height walnut fluting, sheer linen drapery, and a monolithic travertine centre table.',
      gu: 'ફુલ-હાઇટ વોલનટ ફ્લુટિંગ, લિનન પડદા અને ટ્રાવર્ટાઇન સેન્ટર ટેબલથી સજ્જ વિશાળ રહેણાંક લિવિંગ હોલ.',
      hi: 'फुल-हाइट वॉलनट फ्लूटिंग, लिनन पर्दों और ट्रावर्टीन सेंटर टेबल से सुसज्जित विशाल आवासीय लिविंग हॉल।',
    },
    materials: {
      en: 'Fluted Walnut, Natural Travertine, Bouclé Upholstery, Brushed Brass',
      gu: 'ફ્લુટેડ વોલનટ, નેચરલ ટ્રાવર્ટાઇન, બુકલે ફેબ્રિક, બ્રશ્ડ બ્રાસ',
      hi: 'फ्लूटेड वॉलनट, नेचुरल ट्रावर्टीन, बुक्ले फैब्रिक, ब्रश्ड ब्रास',
    },
    image: STUDIO_IMAGES.heroLiving,
    imageAlt: {
      en: 'Luxury living pavilion interior with warm natural sunlight and walnut paneling',
      gu: 'કુદરતી સૂર્યપ્રકાશ અને વોલનટ પેનલિંગ સાથે ભવ્ય લિવિંગ પેવિલિયન',
      hi: 'प्राकृतिक धूप और वॉलनट पैनलिंग के साथ भव्य लिविंग पैविलियन',
    },
  },
  {
    id: 'concept-champagne-kitchen',
    title: {
      en: 'Calacatta & Champagne Culinary Studio',
      gu: 'કાલાકાટા એન્ડ શેમ્પેઈન મોડ્યુલર કિચન',
      hi: 'कैलाकट्टा एंड शैम्पेन मॉड्यूलर किचन',
    },
    category: 'kitchen',
    categoryLabel: {
      en: 'Modular Kitchen',
      gu: 'મોડ્યુલર કિચન',
      hi: 'मॉड्यूलर किचन',
    },
    locationLabel: {
      en: 'Conceptual Showcase · Island Kitchen',
      gu: 'કોન્સેપ્ટ શોકેસ · આઇલેન્ડ કિચન',
      hi: 'कॉन्सेप्ट शोकेस · आइलैंड किचन',
    },
    conceptStatus: {
      en: 'Editable Sample Visual',
      gu: 'એડિટેબલ સેમ્પલ વિઝ્યુઅલ',
      hi: 'संपादन योग्य सैंपल विज़ुअल',
    },
    summary: {
      en: 'Handleless matte champagne cabinetry paired with a bookmatched marble waterfall island and warm recessed task lighting.',
      gu: 'હેન્ડલલેસ મેટ શેમ્પેઈન કેબિનેટ્સ, માર્બલ વોટરફોલ આઇલેન્ડ અને વોર્મ ટાસ્ક લાઇટિંગનું આધુનિક સંયોજન.',
      hi: 'हैंडललेस मैट शैम्पेन कैबिनेटरी, मार्बल वॉटरफ़ॉल आइलैंड और वॉर्म टास्क लाइटिंग का आधुनिक संयोजन।',
    },
    materials: {
      en: 'Matte Champagne Laminate, Veined Marble Counter, Brushed Brass Faucet',
      gu: 'મેટ શેમ્પેઈન લેમિનેટ, વેઇન્ડ માર્બલ કાઉન્ટર, બ્રશ્ડ બ્રાસ ફિક્સ્ચર',
      hi: 'मैट शैम्पेन लैमिनेट, वेन्ड मार्बल काउंटर, ब्रश्ड ब्रास फ़िक्स्चर',
    },
    image: STUDIO_IMAGES.modularKitchen,
    imageAlt: {
      en: 'Champagne matte modular kitchen with stone island',
      gu: 'સ્ટોન આઇલેન્ડ સાથે શેમ્પેઈન મેટ મોડ્યુલર કિચન',
      hi: 'स्टोन आइलैंड के साथ शैम्पेन मैट मॉड्यूलर किचन',
    },
  },
  {
    id: 'concept-serenity-suite',
    title: {
      en: 'Alabaster & Walnut Master Suite',
      gu: 'અલાબાસ્ટર એન્ડ વોલનટ માસ્ટર સ્યુટ',
      hi: 'अलाबास्टर एंड वॉलनट मास्टर सूट',
    },
    category: 'bedroom-living',
    categoryLabel: {
      en: 'Bedroom & Living',
      gu: 'બેડરૂમ અને લિવિંગ',
      hi: 'बेडरूम और लिविंग',
    },
    locationLabel: {
      en: 'Conceptual Showcase · Master Bedroom',
      gu: 'કોન્સેપ્ટ શોકેસ · માસ્ટર બેડરૂમ',
      hi: 'कॉन्सेप्ट शोकेस · मास्टर बेडरूम',
    },
    conceptStatus: {
      en: 'Editable Sample Visual',
      gu: 'એડિટેબલ સેમ્પલ વિઝ્યુઅલ',
      hi: 'संपादन योग्य सैंपल विज़ुअल',
    },
    summary: {
      en: 'Quiet evening sanctuary featuring vertical brass inlays across walnut timber slats and warm glowing alabaster pendant lights.',
      gu: 'વોલનટ સ્લેટ્સમાં બ્રાસ ઇનલે અને હૂંફાળી અલાબાસ્ટર પેન્ડન્ટ લાઇટ્સ સાથેનો શાંત માસ્ટર બેડરૂમ.',
      hi: 'वॉलनट स्लैट्स में ब्रास इनले और सौम्य अलाबास्टर पेंडेंट लाइट्स से सज़ा शांत मास्टर बेडरूम।',
    },
    materials: {
      en: 'Timber Fluting, Brass Trim, Organic Linen Bedding, Oak Flooring',
      gu: 'ટિમ્બર ફ્લુટિંગ, બ્રાસ ટ્રીમ, ઓર્ગેનિક લિનન, ઓક ફ્લોરિંગ',
      hi: 'टिम्बर फ्लूटिंग, ब्रास ट्रिम, ऑर्गेनिक लिनन, ओक फ़्लोरिंग',
    },
    image: STUDIO_IMAGES.bedroomSuite,
    imageAlt: {
      en: 'Luxury master bedroom suite with walnut headboard and warm pendant lights',
      gu: 'વોલનટ હેડબોર્ડ અને વોર્મ પેન્ડન્ટ લાઇટ્સ સાથે લક્ઝરી માસ્ટર બેડરૂમ',
      hi: 'वॉलनट हेडबोर्ड और वॉर्म पेंडेंट लाइट्स के साथ लक्ज़री मास्टर बेडरूम',
    },
  },
  {
    id: 'concept-cove-living',
    title: {
      en: 'Ivory Limewash & Cove Living Hall',
      gu: 'આઇવરી લાઇમવોશ એન્ડ કોવ લિવિંગ હોલ',
      hi: 'आइवरी लाइमवॉश एंड कोव लिविंग हॉल',
    },
    category: 'bedroom-living',
    categoryLabel: {
      en: 'Bedroom & Living',
      gu: 'બેડરૂમ અને લિવિંગ',
      hi: 'बेडरूम और लिविंग',
    },
    locationLabel: {
      en: 'Conceptual Showcase · Apartment Living',
      gu: 'કોન્સેપ્ટ શોકેસ · એપાર્ટમેન્ટ લિવિંગ',
      hi: 'कॉन्सेप्ट शोकेस · अपार्टमेंट लिविंग',
    },
    conceptStatus: {
      en: 'Editable Sample Visual',
      gu: 'એડિટેબલ સેમ્પલ વિઝ્યુઅલ',
      hi: 'संपादन योग्य सैंपल विज़ुअल',
    },
    summary: {
      en: 'Soft architectural cove ceiling lighting paired with a curved champagne sofa and a bespoke full-wall fluted media library.',
      gu: 'કોવ સીલિંગ લાઇટિંગ, કર્વ્ડ શેમ્પેઈન સોફા અને ફુલ-વોલ ફ્લુટેડ મીડિયા યુનિટ સાથેનું આધુનિક લિવિંગ રૂમ.',
      hi: 'कोव सीलिंग लाइटिंग, कर्व्ड शैम्पेन सोफ़ा और फुल-वॉल फ्लूटेड मीडिया यूनिट से सजा आधुनिक लिविंग रूम।',
    },
    materials: {
      en: 'Ivory Limewash, Curved Bouclé, Travertine Tile, Walnut Veneer',
      gu: 'આઇવરી લાઇમવોશ, કર્વ્ડ બુકલે, ટ્રાવર્ટાઇન ટાઇલ, વોલનટ વિનિયર',
      hi: 'आइवरी लाइमवॉश, कर्व्ड बुक्ले, ट्रावर्टीन टाइल, वॉलनट विनियर',
    },
    image: STUDIO_IMAGES.afterLiving,
    imageAlt: {
      en: 'Modern apartment living room with cove ceiling and walnut media cabinet',
      gu: 'કોવ સીલિંગ અને વોલનટ મીડિયા કેબિનેટ સાથે આધુનિક એપાર્ટમેન્ટ લિવિંગ રૂમ',
      hi: 'कोव सीलिंग और वॉलनट मीडिया कैबिनेट के साथ आधुनिक अपार्टमेंट लिविंग रूम',
    },
  },
  {
    id: 'concept-atelier-boardroom',
    title: {
      en: 'Travertine & Fluted Glass Boardroom',
      gu: 'ટ્રાવર્ટાઇન એન્ડ ફ્લુટેડ ગ્લાસ બોર્ડરૂમ',
      hi: 'ट्रावर्टीन एंड फ्लूटेड ग्लास बोर्डरूम',
    },
    category: 'commercial',
    categoryLabel: {
      en: 'Commercial Office',
      gu: 'કોમર્શિયલ ઓફિસ',
      hi: 'कमर्शियल ऑफिस',
    },
    locationLabel: {
      en: 'Conceptual Showcase · Executive Studio',
      gu: 'કોન્સેપ્ટ શોકેસ · એક્ઝિક્યુટિવ સ્ટુડિયો',
      hi: 'कॉन्सेप्ट शोकेस · एग्ज़ीक्यूटिव स्टूडियो',
    },
    conceptStatus: {
      en: 'Editable Sample Visual',
      gu: 'એડિટેબલ સેમ્પલ વિઝ્યુઅલ',
      hi: 'संपादन योग्य सैंपल विज़ुअल',
    },
    summary: {
      en: 'A composed executive meeting room combining backlit stone cladding, fluted privacy glass, and warm leather conference seating.',
      gu: 'બેકલિટ સ્ટોન ક્લેડિંગ, ફ્લુટેડ પ્રાઇવસી ગ્લાસ અને વોર્મ લેધર સીટિંગ સાથેનો પ્રતિષ્ઠિત એક્ઝિક્યુટિવ મીટિંગ રૂમ.',
      hi: 'बैकलिट स्टोन क्लैडिंग, फ्लूटेड प्राइवेसी ग्लास और वॉर्म लेदर कॉन्फ़्रेंस सीटिंग से सुसज्जित एग्ज़ीक्यूटिव मीटिंग रूम।',
    },
    materials: {
      en: 'Smoked Oak, Fluted Glass, Backlit Travertine, Linear LED Profiles',
      gu: 'સ્મોક્ડ ઓક, ફ્લુટેડ ગ્લાસ, બેકલિટ ટ્રાવર્ટાઇન, લીનિયર LED પ્રોફાઇલ',
      hi: 'स्मोक्ड ओक, फ्लूटेड ग्लास, बैकलिट ट्रावर्टीन, लीनियर LED प्रोफ़ाइल',
    },
    image: STUDIO_IMAGES.commercialOffice,
    imageAlt: {
      en: 'Luxury commercial office boardroom with fluted glass and travertine wall',
      gu: 'ફ્લુટેડ ગ્લાસ અને ટ્રાવર્ટાઇન વોલ સાથે લક્ઝરી કોમર્શિયલ ઓફિસ બોર્ડરૂમ',
      hi: 'फ्लूटेड ग्लास और ट्रावर्टीन वॉल के साथ लक्ज़री कमर्शियल ऑफिस बोर्डरूम',
    },
  },
];

export const TRANSFORMATION_PROJECTS: TransformationProject[] = [
  {
    id: 'living-shell-transformation',
    title: {
      en: 'Bare Concrete Shell to Warm Ivory Living Lounge',
      gu: 'મૂળ કોંક્રિટ શેલથી વોર્મ આઇવરી લિવિંગ લાઉન્જ',
      hi: 'बैर कंक्रीट शेल से वॉर्म आइवरी लिविंग लाउंज',
    },
    spaceType: {
      en: 'Residential Living Hall · Concept Study',
      gu: 'રહેણાંક લિવિંગ હોલ · કોન્સેપ્ટ સ્ટડી',
      hi: 'आवासीय लिविंग हॉल · कॉन्सेप्ट स्टडी',
    },
    layoutStyle: {
      en: 'Warm Minimalist Residence',
      gu: 'વોર્મ મિનિમલિસ્ટ રેસિડેન્સ',
      hi: 'वॉर्म मिनिमलिस्ट रेज़िडेंस',
    },
    summary: {
      en: 'Transforming raw RCC slabs and unfinished blockwork into an acoustically calm, softly lit living room with integrated walnut storage.',
      gu: 'કાચા RCC સ્લેબ અને અપૂર્ણ દીવાલોને કોવ લાઇટિંગ અને ઇન્ટિગ્રેટેડ વોલનટ સ્ટોરેજ સાથેના શાંત લિવિંગ રૂમમાં રૂપાંતરિત કરવાની કલ્પના.',
      hi: 'कच्चे RCC स्लैब और अधूरी दीवारों को कोव लाइटिंग और इंटीग्रेटेड वॉलनट स्टोरेज के साथ शांत लिविंग रूम में बदलने का कॉन्सेप्ट।',
    },
    beforeLabel: { en: 'Before · Raw Site', gu: 'પહેલાં · મૂળ સાઇટ', hi: 'पहले · कच्ची साइट' },
    afterLabel: { en: 'After · KP Finish', gu: 'પછી · KP ફિનિશ', hi: 'बाद · KP फ़िनिश' },
    beforeImage: STUDIO_IMAGES.beforeShell,
    afterImage: STUDIO_IMAGES.afterLiving,
    beforeAlt: {
      en: 'Unfinished concrete apartment shell before interior design',
      gu: 'ઇન્ટિરિયર ડિઝાઇન પહેલાંનો અપૂર્ણ કોંક્રિટ એપાર્ટમેન્ટ શેલ',
      hi: 'इंटीरियर डिज़ाइन से पहले का अधूरा कंक्रीट अपार्टमेंट शेल',
    },
    afterAlt: {
      en: 'Finished luxury living room with warm ivory walls and walnut media unit',
      gu: 'વોર્મ આઇવરી દીવાલો અને વોલનટ મીડિયા યુનિટ સાથે તૈયાર લિવિંગ રૂમ',
      hi: 'वॉर्म आइवरी दीवारों और वॉलनट मीडिया यूनिट के साथ तैयार लिविंग रूम',
    },
    highlights: {
      en: [
        'Recessed cove false ceiling concealing structural beams',
        'Large-format honed travertine flooring alignment',
        'Full-wall fluted walnut cabinetry with brass accents',
      ],
      gu: [
        'સ્ટ્રક્ચરલ બીમને આવરી લેતી કન્સીલ્ડ કોવ ફોલ્સ સીલિંગ',
        'લાર્જ-ફોર્મેટ ટ્રાવર્ટાઇન ફ્લોરિંગ એલાઇનમેન્ટ',
        'બ્રાસ એક્સેન્ટ્સ સાથે ફુલ-વોલ ફ્લુટેડ વોલનટ કેબિનેટ્રી',
      ],
      hi: [
        'स्ट्रक्चरल बीम को छुपाती हुई कंसील्ड कोव फ़ॉल्स सीलिंग',
        'लार्ज-फ़ॉर्मेट ट्रावर्टीन फ़्लोरिंग एलाइनमेंट',
        'ब्रास एक्सेंट के साथ फुल-वॉल फ्लूटेड वॉलनट कैबिनेटरी',
      ],
    },
  },
  {
    id: 'kitchen-elevation-transformation',
    title: {
      en: 'Architectural Kitchen Grid to Champagne Island Suite',
      gu: 'આર્કિટેક્ચરલ કિચન ગ્રીડથી શેમ્પેઈન આઇલેન્ડ સ્યુટ',
      hi: 'आर्किटेक्चरल किचन ग्रिड से शैम्पेन आइलैंड सूट',
    },
    spaceType: {
      en: 'Modular Kitchen · Architectural Elevation Study',
      gu: 'મોડ્યુલર કિચન · આર્કિટેક્ચરલ એલિવેશન સ્ટડી',
      hi: 'मॉड्यूलर किचन · आर्किटेक्चरल एलिवेशन स्टडी',
    },
    layoutStyle: {
      en: 'Island & Tall Pantry Layout',
      gu: 'આઇલેન્ડ અને ટોલ પેન્ટ્રી લેઆઉટ',
      hi: 'आइलैंड और टॉल पैंट्री लेआउट',
    },
    summary: {
      en: 'From technical plumbing, electrical, and carcass elevation planning to a seamless champagne matte modular kitchen with stone waterfall island.',
      gu: 'ટેકનિકલ પ્લમ્બિંગ અને ઇલેક્ટ્રિકલ એલિવેશન પ્લાનિંગથી લઈને સ્ટોન વોટરફોલ આઇલેન્ડ સાથેના સીમલેસ શેમ્પેઈન મોડ્યુલર કિચન સુધી.',
      hi: 'तकनीकी प्लंबिंग और इलेक्ट्रिकल एलिवेशन प्लानिंग से लेकर स्टोन वॉटरफ़ॉल आइलैंड वाले सीमलेस शैम्पेन मॉड्यूलर किचन तक।',
    },
    beforeLabel: { en: 'Before · Technical Plan', gu: 'પહેલાં · ટેકનિકલ પ્લાન', hi: 'पहले · तकनीकी प्लान' },
    afterLabel: { en: 'After · Executed Finish', gu: 'પછી · તૈયાર ફિનિશ', hi: 'बाद · तैयार फ़िनिश' },
    beforeImage: 'blueprint-kitchen',
    beforeBlueprintType: 'kitchen',
    afterImage: STUDIO_IMAGES.modularKitchen,
    beforeAlt: {
      en: 'Architectural CAD wireframe elevation of a modular kitchen layout',
      gu: 'મોડ્યુલર કિચન લેઆઉટનું આર્કિટેક્ચરલ વાયરફ્રેમ એલિવેશન',
      hi: 'मॉड्यूलर किचन लेआउट का आर्किटेक्चरल वायरफ़्रेम एलिवेशन',
    },
    afterAlt: {
      en: 'Completed luxury modular kitchen with champagne cabinetry and marble island',
      gu: 'શેમ્પેઈન કેબિનેટ્રી અને માર્બલ આઇલેન્ડ સાથે તૈયાર લક્ઝરી મોડ્યુલર કિચન',
      hi: 'शैम्पेन कैबिनेटरी और मार्बल आइलैंड के साथ तैयार लक्ज़री मॉड्यूलर किचन',
    },
    highlights: {
      en: [
        'Ergonomic island clearance & concealed appliance zoning',
        'Bookmatched Calacatta backsplash with warm LED strip',
        'Full-height pantry cabinetry integrated flush to ceiling',
      ],
      gu: [
        'અર્ગોનોમિક આઇલેન્ડ સ્પેસિંગ અને કન્સીલ્ડ એપ્લાયન્સ ઝોનિંગ',
        'વોર્મ LED સ્ટ્રીપ સાથે કાલાકાટા બેકસ્પ્લેશ',
        'સીલિંગ સુધી ફ્લશ થતી ફુલ-હાઇટ પેન્ટ્રી કેબિનેટ્રી',
      ],
      hi: [
        'एर्गोनॉमिक आइलैंड स्पेसिंग और कंसील्ड अप्लायंस ज़ोनिंग',
        'वॉर्म LED स्ट्रिप के साथ कैलाकट्टा बैकस्प्लैश',
        'सीलिंग तक फ़्लश होती फुल-हाइट पैंट्री कैबिनेटरी',
      ],
    },
  },
  {
    id: 'bedroom-elevation-transformation',
    title: {
      en: 'Room Elevation Concept to Fluted Master Sanctuary',
      gu: 'રૂમ એલિવેશન કોન્સેપ્ટથી ફ્લુટેડ માસ્ટર બેડરૂમ',
      hi: 'रूम एलिवेशन कॉन्सेप्ट से फ्लूटेड मास्टर बेडरूम',
    },
    spaceType: {
      en: 'Master Suite · Joinery & Lighting Study',
      gu: 'માસ્ટર સ્યુટ · જોઇનરી અને લાઇટિંગ સ્ટડી',
      hi: 'मास्टर सूट · जॉइनरी और लाइटिंग स्टडी',
    },
    layoutStyle: {
      en: 'Serene Suite Layout',
      gu: 'શાંત સ્યુટ લેઆઉટ',
      hi: 'शांत सूट लेआउट',
    },
    summary: {
      en: 'Translating spatial proportions, electrical point placement, and timber panelling grids into a serene, hotel-grade residential bedroom.',
      gu: 'રૂમના માપ, ઇલેક્ટ્રિકલ પોઈન્ટ્સ અને વુડન પેનલિંગ ગ્રીડને શાંત, વૈભવી માસ્ટર બેડરૂમમાં રૂપાંતરિત કરવાની રચના.',
      hi: 'कमरे के अनुपात, इलेक्ट्रिकल पॉइंट और टिम्बर पैनलिंग ग्रिड को शांत, सुरुचिपूर्ण मास्टर बेडरूम में ढालने की संरचना।',
    },
    beforeLabel: { en: 'Before · Elevation Grid', gu: 'પહેલાં · એલિવેશન ગ્રીડ', hi: 'पहले · एलिवेशन ग्रिड' },
    afterLabel: { en: 'After · Suite Finish', gu: 'પછી · સ્યુટ ફિનિશ', hi: 'बाद · सूट फ़िनिश' },
    beforeImage: 'blueprint-bedroom',
    beforeBlueprintType: 'bedroom',
    afterImage: STUDIO_IMAGES.bedroomSuite,
    beforeAlt: {
      en: 'Architectural wireframe elevation of master bedroom headboard wall and lighting points',
      gu: 'માસ્ટર બેડરૂમ હેડબોર્ડ વોલ અને લાઇટિંગ પોઈન્ટ્સનું આર્કિટેક્ચરલ ગ્રીડ',
      hi: 'मास्टर बेडरूम हेडबोर्ड वॉल और लाइटिंग पॉइंट्स का आर्किटेक्चरल ग्रिड',
    },
    afterAlt: {
      en: 'Completed luxury master bedroom with walnut slats and alabaster pendant lamps',
      gu: 'વોલનટ સ્લેટ્સ અને અલાબાસ્ટર પેન્ડન્ટ લેમ્પ્સ સાથે તૈયાર માસ્ટર બેડરૂમ',
      hi: 'वॉलनट स्लैट्स और अलाबास्टर पेंडेंट लैंप्स के साथ तैयार मास्टर बेडरूम',
    },
    highlights: {
      en: [
        'Precision vertical brass inlays aligned with bedside pendants',
        'Floating walnut nightstands for uncluttered floor cleaning',
        'Layered sheer and blackout drapery recess in ceiling',
      ],
      gu: [
        'બેડસાઇડ પેન્ડન્ટ્સ સાથે સુસંગત વર્ટિકલ બ્રાસ ઇનલે',
        'સરળ સફાઈ માટે ફ્લોટિંગ વોલનટ નાઇટસ્ટેન્ડ્સ',
        'સીલિંગમાં કન્સીલ્ડ શીયર અને બ્લેકઆઉટ પડદાની ચેનલ',
      ],
      hi: [
        'बेडसाइड पेंडेंट्स के साथ संरेखित वर्टिकल ब्रास इनले',
        'आसान सफाई के लिए फ्लोटिंग वॉलनट नाइटस्टैंड',
        'सीलिंग में कंसील्ड शीयर और ब्लैकआउट ड्रेपरी चैनल',
      ],
    },
  },
];

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: {
      en: 'Bespoke Space Optimization',
      gu: 'જગ્યાનો શ્રેષ્ઠ અને વ્યક્તિગત ઉપયોગ',
      hi: 'स्थान का सटीक और व्यक्तिगत उपयोग',
    },
    description: {
      en: 'Every layout is planned from your actual site measurements so storage, movement, and natural ventilation feel effortless.',
      gu: 'તમારી સાઇટના વાસ્તવિક માપ મુજબ દરેક લેઆઉટ તૈયાર થાય છે, જેથી સ્ટોરેજ, હલનચલન અને કુદરતી હવા-ઉજાસ સરળ રહે.',
      hi: 'प्रत्येक लेआउट आपकी वास्तविक साइट के माप के अनुसार तैयार होता है, ताकि स्टोरेज, आवागमन और प्राकृतिक वेंटिलेशन सहज रहे।',
    },
  },
  {
    index: '02',
    title: {
      en: 'Transparent Material & Scope Clarity',
      gu: 'સામગ્રી અને કાર્યની સંપૂર્ણ પારદર્શિતા',
      hi: 'सामग्री और कार्यक्षेत्र की पूर्ण पारदर्शिता',
    },
    description: {
      en: 'Clear itemized estimates and physical laminate, stone, and hardware sampling before work begins—zero hidden surprises.',
      gu: 'કામ શરૂ થતાં પહેલાં સ્પષ્ટ અંદાજ અને લેમિનેટ, સ્ટોન તેમજ હાર્ડવેરના પ્રત્યક્ષ નમૂના — કોઈ છુપા ખર્ચ વિના.',
      hi: 'काम शुरू होने से पहले स्पष्ट विवरण और लैमिनेट, स्टोन व हार्डवेयर के भौतिक सैंपल — बिना किसी छिपे शुल्क के।',
    },
  },
  {
    index: '03',
    title: {
      en: 'Cohesive Lighting & Joinery Craft',
      gu: 'લાઇટિંગ અને ફર્નિચરની સુમેળભરી કારીગરી',
      hi: 'लाइटिंग और फ़र्नीचर की सुसंगत कारीगरी',
    },
    description: {
      en: 'Architectural cove lighting, electrical switching, and custom carpentry are coordinated together rather than treated as separate afterthoughts.',
      gu: 'કોવ લાઇટિંગ, ઇલેક્ટ્રિકલ પોઈન્ટ્સ અને કસ્ટમ કાર્પેન્ટ્રીને એકસાથે સંકલિત કરીને ડિઝાઇન કરવામાં આવે છે.',
      hi: 'कोव लाइटिंग, इलेक्ट्रिकल स्विचिंग और कस्टम कारपेंट्री को एक साथ समन्वित करके डिज़ाइन किया जाता है।',
    },
  },
  {
    index: '04',
    title: {
      en: 'Dedicated Local Studio Presence',
      gu: 'અમદાવાદમાં સ્થાનિક અને સુલભ સ્ટુડિયો',
      hi: 'अहमदाबाद में स्थानीय और सुलभ स्टूडियो',
    },
    description: {
      en: 'Located in Nava Naroda and open Monday through Sunday (10 AM – 9 PM) for convenient weekend and evening client reviews.',
      gu: 'નવા નરોડામાં આવેલો અમારો સ્ટુડિયો સોમવાર થી રવિવાર (સવારે ૧૦ – રાત્રે ૯) સુધી સગવડતાપૂર્વક મુલાકાત માટે ખુલ્લો છે.',
      hi: 'नवा नरोदा में स्थित हमारा स्टूडियो सोमवार से रविवार (सुबह 10 – रात 9 बजे) तक सुविधाजनक मुलाक़ात के लिए खुला रहता है।',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: {
      en: 'Consultation & Site Visit',
      gu: 'કન્સલ્ટેશન અને સાઇટ મુલાકાત',
      hi: 'परामर्श और साइट विज़िट',
    },
    durationHint: {
      en: 'Stage One',
      gu: 'તબક્કો ૧',
      hi: 'चरण 1',
    },
    description: {
      en: 'We meet at our Nava Naroda studio or your property to understand lifestyle needs, spatial constraints, and target budget.',
      gu: 'તમારી જીવનશૈલી, જગ્યાની જરૂરિયાત અને બજેટ સમજવા માટે અમારા નવા નરોડા સ્ટુડિયો અથવા તમારી સાઇટ પર મુલાકાત.',
      hi: 'आपकी जीवनशैली, स्थान की आवश्यकता और बजट को समझने के लिए हमारे नवा नरोदा स्टूडियो या आपकी साइट पर मुलाक़ात।',
    },
  },
  {
    step: '02',
    title: {
      en: '2D Planning & 3D Concept Views',
      gu: '૨D પ્લાનિંગ અને ૩D કોન્સેપ્ટ વ્યૂઝ',
      hi: '2D प्लानिंग और 3D कॉन्सेप्ट व्यूज़',
    },
    durationHint: {
      en: 'Stage Two',
      gu: 'તબક્કો ૨',
      hi: 'चरण 2',
    },
    description: {
      en: 'Detailed furniture layouts, circulation plans, and photorealistic 3D visual concepts let you refine every room before execution.',
      gu: 'વિગતવાર ફર્નિચર લેઆઉટ અને ૩D વિઝ્યુઅલ કોન્સેપ્ટ્સ દ્વારા કામ શરૂ થતાં પહેલાં દરેક રૂમની સ્પષ્ટ કલ્પના.',
      hi: 'विस्तृत फ़र्नीचर लेआउट और 3D विज़ुअल कॉन्सेप्ट्स के माध्यम से निर्माण से पहले हर कमरे का स्पष्ट रूप देखना।',
    },
  },
  {
    step: '03',
    title: {
      en: 'Material & Finish Selection',
      gu: 'સામગ્રી અને ફિનિશની પસંદગી',
      hi: 'सामग्री और फ़िनिश चयन',
    },
    durationHint: {
      en: 'Stage Three',
      gu: 'તબક્કો ૩',
      hi: 'चरण 3',
    },
    description: {
      en: 'Curating veneers, laminates, stones, hardware, fabrics, and lighting fixtures together so tones harmonize across the space.',
      gu: 'વિનિયર, લેમિનેટ, સ્ટોન, હાર્ડવેર, ફેબ્રિક અને લાઇટિંગની એકસાથે પસંદગી જેથી સમગ્ર ઘરમાં એકસૂત્રતા જળવાય.',
      hi: 'विनियर, लैमिनेट, स्टोन, हार्डवेयर, फ़ैब्रिक और लाइटिंग का एक साथ चयन ताकि पूरे स्थान में सामंजस्य बना रहे।',
    },
  },
  {
    step: '04',
    title: {
      en: 'Execution Supervision & Handover',
      gu: 'કામનું સુપરવિઝન અને હેન્ડઓવર',
      hi: 'निष्पादन पर्यवेक्षण और हैंडओवर',
    },
    durationHint: {
      en: 'Stage Four',
      gu: 'તબક્કો ૪',
      hi: 'चरण 4',
    },
    description: {
      en: 'Coordinated carpentry, false ceiling, electrical, painting, and final styling inspections through a clean, ready-to-use handover.',
      gu: 'કાર્પેન્ટ્રી, ફોલ્સ સીલિંગ, ઇલેક્ટ્રિકલ, પેઇન્ટિંગ અને અંતિમ ફિનિશિંગની ચકાસણી સાથે સ્વચ્છ હેન્ડઓવર.',
      hi: 'कारपेंट्री, फ़ॉल्स सीलिंग, इलेक्ट्रिकल, पेंटिंग और अंतिम फ़िनिशिंग जांच के साथ स्वच्छ, रेडी-टू-यूज़ हैंडओवर।',
    },
  },
];

export const TESTIMONIAL_SLOTS: TestimonialPlaceholder[] = [
  {
    id: 'slot-residential',
    slotLabel: {
      en: 'Client Review Slot 01 · Editable Template',
      gu: 'ગ્રાહક પ્રતિસાદ સ્લોટ ૦૧ · એડિટેબલ ટેમ્પલેટ',
      hi: 'ग्राहक समीक्षा स्लॉट 01 · संपादन योग्य टेम्पलेट',
    },
    spaceTag: {
      en: 'Residential Interior · Ahmedabad',
      gu: 'રહેણાંક ઇન્ટિરિયર · અમદાવાદ',
      hi: 'आवासीय इंटीरियर · अहमदाबाद',
    },
    placeholderQuote: {
      en: 'Reserved for a verified homeowner testimonial once published with client permission. Replace this editable block in siteContent.ts with actual client feedback.',
      gu: 'ગ્રાહકની સંમતિ સાથે પ્રમાણિત પ્રતિસાદ પ્રકાશિત કરવા માટે આ સ્થાન અનામત છે. વાસ્તવિક ગ્રાહક પ્રતિસાદ અહીં ઉમેરી શકાય છે.',
      hi: 'ग्राहक की अनुमति से सत्यापित समीक्षा प्रकाशित करने के लिए यह स्थान आरक्षित है। वास्तविक ग्राहक प्रतिक्रिया यहाँ जोड़ी जा सकती है।',
    },
    attributionNote: {
      en: 'Pending Verified Client Attribution',
      gu: 'પ્રમાણિત ગ્રાહક વિગત માટે ખુલ્લું',
      hi: 'सत्यापित ग्राहक विवरण हेतु प्रतीक्षित',
    },
  },
  {
    id: 'slot-kitchen',
    slotLabel: {
      en: 'Client Review Slot 02 · Editable Template',
      gu: 'ગ્રાહક પ્રતિસાદ સ્લોટ ૦૨ · એડિટેબલ ટેમ્પલેટ',
      hi: 'ग्राहक समीक्षा स्लॉट 02 · संपादन योग्य टेम्पलेट',
    },
    spaceTag: {
      en: 'Modular Kitchen · Ahmedabad',
      gu: 'મોડ્યુલર કિચન · અમદાવાદ',
      hi: 'मॉड्यूलर किचन · अहमदाबाद',
    },
    placeholderQuote: {
      en: 'Reserved for a verified modular kitchen client review. Prospective clients can request an in-person consultation to review material samples and reference scopes.',
      gu: 'મોડ્યુલર કિચન ગ્રાહકના પ્રમાણિત પ્રતિસાદ માટે અનામત સ્થાન. નવા ગ્રાહકો સ્ટુડિયો મુલાકાત દરમિયાન સામગ્રી અને ડિઝાઇન નમૂનાઓ જોઈ શકે છે.',
      hi: 'मॉड्यूलर किचन ग्राहक की सत्यापित समीक्षा के लिए आरक्षित स्थान। नए ग्राहक स्टूडियो विज़िट के दौरान सामग्री और डिज़ाइन सैंपल देख सकते हैं।',
    },
    attributionNote: {
      en: 'Pending Verified Client Attribution',
      gu: 'પ્રમાણિત ગ્રાહક વિગત માટે ખુલ્લું',
      hi: 'सत्यापित ग्राहक विवरण हेतु प्रतीक्षित',
    },
  },
  {
    id: 'slot-commercial',
    slotLabel: {
      en: 'Client Review Slot 03 · Editable Template',
      gu: 'ગ્રાહક પ્રતિસાદ સ્લોટ ૦૩ · એડિટેબલ ટેમ્પલેટ',
      hi: 'ग्राहक समीक्षा स्लॉट 03 · संपादन योग्य टेम्पलेट',
    },
    spaceTag: {
      en: 'Commercial / Office · Ahmedabad',
      gu: 'કોમર્શિયલ / ઓફિસ · અમદાવાદ',
      hi: 'कमर्शियल / ऑफिस · अहमदाबाद',
    },
    placeholderQuote: {
      en: 'Reserved for a verified commercial workspace client review. KP Interior maintains transparency by never displaying fabricated reviews.',
      gu: 'કોમર્શિયલ વર્કસ્પેસ ગ્રાહકના પ્રમાણિત પ્રતિસાદ માટે અનામત સ્થાન. KP Interior પારદર્શિતા જાળવવા કાલ્પનિક રિવ્યૂ દર્શાવતું નથી.',
      hi: 'कमर्शियल वर्कस्पेस ग्राहक की सत्यापित समीक्षा के लिए आरक्षित स्थान। KP Interior पारदर्शिता के लिए काल्पनिक समीक्षाएँ नहीं दिखाता।',
    },
    attributionNote: {
      en: 'Pending Verified Client Attribution',
      gu: 'પ્રમાણિત ગ્રાહક વિગત માટે ખુલ્લું',
      hi: 'सत्यापित ग्राहक विवरण हेतु प्रतीक्षित',
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-areas',
    question: {
      en: 'Which areas in Ahmedabad and Gujarat does KP Interior serve?',
      gu: 'KP Interior અમદાવાદ અને ગુજરાતના કયા વિસ્તારોમાં સેવા આપે છે?',
      hi: 'KP Interior अहमदाबाद और गुजरात के किन क्षेत्रों में सेवाएँ देता है?',
    },
    answer: {
      en: 'Our studio is located at Naroda Business Point in Nava Naroda, Ahmedabad, and we undertake residential and commercial interior consultations across Ahmedabad and nearby regions based on project scope.',
      gu: 'અમારો સ્ટુડિયો નવા નરોડા, અમદાવાદમાં નરોડા બિઝનેસ પોઈન્ટ ખાતે આવેલો છે, અને પ્રોજેક્ટના સ્કોપ મુજબ સમગ્ર અમદાવાદ તેમજ આસપાસના વિસ્તારોમાં રહેણાંક અને કોમર્શિયલ પ્રોજેક્ટ્સ માટે સેવા આપીએ છીએ.',
      hi: 'हमारा स्टूडियो नवा नरोदा, अहमदाबाद के नरोदा बिजनेस पॉइंट में स्थित है, और हम प्रोजेक्ट के दायरे के अनुसार पूरे अहमदाबाद और आसपास के क्षेत्रों में सेवाएँ प्रदान करते हैं।',
    },
  },
  {
    id: 'faq-hours',
    question: {
      en: 'What are your studio visiting hours and do I need an appointment?',
      gu: 'સ્ટુડિયોની મુલાકાતનો સમય શું છે અને શું અપોઇન્ટમેન્ટ જરૂરી છે?',
      hi: 'स्टूडियो विज़िट का समय क्या है और क्या अपॉइंटमेंट ज़रूरी है?',
    },
    answer: {
      en: 'KP Interior is open Monday to Sunday from 10:00 AM to 9:00 PM. Calling +91 99741 26212 or messaging on WhatsApp before visiting ensures dedicated time with our designer.',
      gu: 'KP Interior સોમવાર થી રવિવાર સવારે ૧૦:૦૦ થી રાત્રે ૯:૦૦ વાગ્યા સુધી ખુલ્લું રહે છે. મુલાકાત પહેલાં +91 99741 26212 પર કૉલ કે WhatsApp કરવાથી ડિઝાઇનર સાથે પૂરતો સમય મળી રહે છે.',
      hi: 'KP Interior सोमवार से रविवार सुबह 10:00 से रात 9:00 बजे तक खुला रहता है। विज़िट से पहले +91 99741 26212 पर कॉल या WhatsApp करने से डिज़ाइनर के साथ पर्याप्त समय सुनिश्चित होता है।',
    },
  },
  {
    id: 'faq-custom-scope',
    question: {
      en: 'Can I engage KP Interior for a single space such as a modular kitchen or bedroom?',
      gu: 'શું માત્ર મોડ્યુલર કિચન અથવા બેડરૂમ જેવી એક જ જગ્યા માટે ડિઝાઇન કરાવી શકાય?',
      hi: 'क्या केवल मॉड्यूलर किचन या बेडरूम जैसे किसी एक हिस्से के लिए डिज़ाइन करवाया जा सकता है?',
    },
    answer: {
      en: 'Yes. While we handle complete home and office interiors, every service discipline is modular—you can inquire specifically for kitchen cabinetry, bedroom wardrobes, living room redesign, or office spaces.',
      gu: 'હા. અમે સંપૂર્ણ ઘર અને ઓફિસ ઇન્ટિરિયર ઉપરાંત માત્ર મોડ્યુલર કિચન, બેડરૂમ વોર્ડરોબ, લિવિંગ રૂમ અથવા ઓફિસ માટે પણ કસ્ટમાઇઝ્ડ સેવા આપીએ છીએ.',
      hi: 'हाँ। हम संपूर्ण घर और ऑफिस इंटीरियर के अलावा विशेष रूप से मॉड्यूलर किचन, बेडरूम वॉर्डरोब, लिविंग रूम या ऑफिस स्पेस के लिए भी सेवा देते हैं।',
    },
  },
  {
    id: 'faq-budget',
    question: {
      en: 'How is pricing and material selection decided?',
      gu: 'ડિઝાઇન ખર્ચ અને સામગ્રીની પસંદગી કેવી રીતે નક્કી થાય છે?',
      hi: 'बजट और सामग्री का चयन कैसे तय किया जाता है?',
    },
    answer: {
      en: 'Pricing depends on floor area, carpentry volume, hardware grade, and stone or veneer finishes. After an initial site or floor-plan discussion, we prepare an itemized proposal aligned with your target budget.',
      gu: 'ખર્ચ જગ્યાના માપ, ફર્નિચરના કામ, હાર્ડવેરની ગુણવત્તા અને ફિનિશિંગ સામગ્રી પર આધારિત હોય છે. પ્રાથમિક ચર્ચા અને ફ્લોર-પ્લાન જોયા પછી તમારા બજેટ મુજબ સ્પષ્ટ અંદાજ આપવામાં આવે છે.',
      hi: 'लागत क्षेत्रफल, कारपेंट्री की मात्रा, हार्डवेयर ग्रेड और फ़िनिशिंग सामग्री पर निर्भर करती है। प्रारंभिक चर्चा और फ़्लोर-प्लान की समीक्षा के बाद आपके बजट के अनुरूप स्पष्ट प्रस्ताव तैयार किया जाता है।',
    },
  },
];
