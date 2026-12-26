/* ARTHAM — Insurance • Loans • Investments | Upgraded Dynamic Engine (v2)
   Features: JSON Fallback + Firestore Priority Lock, safeUrl Auto-Fix,
   2-Column Venture Portals, Connect with AKS EMPIRE Circular Icons, Draggable Ask Aksa AI */
(function () {
  'use strict';

  var CMS_STORAGE_KEY = 'artham_cms_data_v1';
  var DEFAULT_CMS = {"updatedAt": 0, "brand": {"name": "ARTHAM", "taglineLine1": "INSURANCE • LOANS", "taglineLine2": "• INVESTMENTS", "taglineFull": "INSURANCE • LOANS • INVESTMENTS", "logo": "", "parentUnit": "AKS FINANCIAL SERVICES", "parentVenture": "An AKS EMPIRE Venture", "officeHoursPillEn": "24×7 Online • Call Support (10 AM – 6 PM)", "officeHoursPillHi": "24×7 ऑनलाइन • कॉल सपोर्ट (सुबह 10 – शाम 6)", "heroBadgeEn": "AKS FINANCIAL SERVICES • Wealth & Protection Hub", "heroBadgeHi": "AKS फाइनेंशियल सर्विसेज • सुरक्षा और समृद्धि केंद्र", "heroTitleEn1": "Smart Wealth, One", "heroTitleEnHighlight": "Trusted Destination", "heroSubtitleEn": "Fast, reliable Life, Health & Motor Insurance, Personal, Home & Business Loans, and Mutual Funds & SIP Investments across Rewa & All India.", "heroTitleHi1": "स्मार्ट वेल्थ, एक", "heroTitleHiHighlight": "भरोसेमंद मंज़िल", "heroSubtitleHi": "रीवा और पूरे भारत में जीवन, स्वास्थ्य और वाहन बीमा, पर्सनल, होम और बिज़नेस लोन, तथा म्यूचुअल फंड और SIP निवेश के लिए विश्वसनीय सलाह।", "heroCardKickerEn": "360° Financial Ecosystem", "heroCardTitleEn": "Why Families Choose ARTHAM", "heroPoints": [{"num": "01", "titleEn": "Trusted Multi-Platform Network", "titleHi": "विश्वसनीय मल्टी-प्लेटफॉर्म नेटवर्क", "descEn": "Powered by LIC, Policybazaar, InsuranceDekho & Turtlemint for Insurance, and NJ Wealth & Wealthy for Mutual Funds.", "descHi": "बीमा के लिए LIC, Policybazaar, InsuranceDekho व Turtlemint, और म्यूचुअल फंड के लिए NJ Wealth व Wealthy का साथ।"}, {"num": "02", "titleEn": "End-to-End Claim & Documentation Support", "titleHi": "क्लेम और दस्तावेज़ में संपूर्ण सहायता", "descEn": "Dedicated digital & personal assistance across Rewa and All India from policy issuance to claim settlement.", "descHi": "रीवा और पूरे भारत में पॉलिसी लेने से लेकर क्लेम सेटलमेंट तक समर्पित डिजिटल व व्यक्तिगत सहयोग।"}, {"num": "03", "titleEn": "Backed by AKS EMPIRE", "titleHi": "AKS EMPIRE का भरोसा", "descEn": "Transparent processes, zero hidden charges, and long-term relationship commitment.", "descHi": "पारदर्शी प्रक्रिया, कोई छिपा हुआ शुल्क नहीं, और दीर्घकालिक रिश्तों की प्रतिबद्धता।"}], "pillars": [{"category": "Insurance", "tagEn": "Pillar 01 • Insurance", "tagHi": "स्तंभ 01 • बीमा", "titleEn": "Protection First", "titleHi": "सुरक्षा सर्वोपरि"}, {"category": "Loans", "tagEn": "Pillar 02 • Loans", "tagHi": "स्तंभ 02 • लोन", "titleEn": "Accessible Credit", "titleHi": "सुगम ऋण सुविधा"}, {"category": "Investments", "tagEn": "Pillar 03 • Investments", "tagHi": "स्तंभ 03 • निवेश", "titleEn": "Disciplined Growth", "titleHi": "नियमित धन वृद्धि"}]}, "menu": [{"label": "Services", "labelHi": "सेवाएं", "href": "#services", "visible": true}, {"label": "Calculators", "labelHi": "कैलकुलेटर", "href": "#calculators", "visible": true}, {"label": "Checklist", "labelHi": "दस्तावेज़ सूची", "href": "#checklist", "visible": true}, {"label": "Our Units", "labelHi": "हमारी इकाइयां", "href": "#our-units", "visible": true}, {"label": "Contact", "labelHi": "संपर्क करें", "href": "#contact", "visible": true}], "services": [{"id": "life-ins", "category": "Insurance", "badgeEn": "Insurance • Protection", "badgeHi": "बीमा • सुरक्षा", "titleEn": "Life & Term Insurance", "titleHi": "जीवन और टर्म बीमा", "descEn": "High-cover pure term plans & LIC policies via LIC, Policybazaar, InsuranceDekho & Turtlemint to secure your family’s future.", "descHi": "LIC, Policybazaar, InsuranceDekho और Turtlemint के माध्यम से उच्च कवर वाले टर्म प्लान और जीवन बीमा योजनाएं।", "highlightsEn": ["LIC, Policybazaar & Turtlemint", "High Claim Settlement Ratio"], "highlightsHi": ["LIC, Policybazaar व Turtlemint", "उच्च क्लेम सेटलमेंट अनुपात"], "rateTag": "Starts ₹500/mo", "image": ""}, {"id": "health-ins", "category": "Insurance", "badgeEn": "Insurance • Healthcare", "badgeHi": "बीमा • स्वास्थ्य", "titleEn": "Health & Mediclaim Cover", "titleHi": "हेल्थ और मेडिक्लेम बीमा", "descEn": "Compare & buy best family floater health policies via Policybazaar, InsuranceDekho & Turtlemint with cashless hospital care.", "descHi": "Policybazaar, InsuranceDekho और Turtlemint से तुलना करके सर्वश्रेष्ठ कैशलेस फैमिली हेल्थ कवर चुनें।", "highlightsEn": ["Policybazaar & InsuranceDekho", "Cashless Hospitalization & 80D"], "highlightsHi": ["Policybazaar व InsuranceDekho", "कैशलेस इलाज व धारा 80D बचत"], "rateTag": "Cashless Cover", "image": ""}, {"id": "motor-ins", "category": "Insurance", "badgeEn": "Insurance • Vehicles", "badgeHi": "बीमा • वाहन", "titleEn": "Motor & Commercial Insurance", "titleHi": "मोटर और कमर्शियल वाहन बीमा", "descEn": "Instant two-wheeler, car, tractor & commercial vehicle quotes through Turtlemint, InsuranceDekho & Policybazaar.", "descHi": "Turtlemint, InsuranceDekho और Policybazaar के ज़रिए बाइक, कार, ट्रैक्टर और कमर्शियल वाहनों का तुरंत बीमा।", "highlightsEn": ["Turtlemint & InsuranceDekho", "Instant Policy & Claim Support"], "highlightsHi": ["Turtlemint व InsuranceDekho", "तुरंत पॉलिसी व क्लेम सहायता"], "rateTag": "Instant Policy", "image": ""}, {"id": "personal-loan", "category": "Loans", "badgeEn": "Loans • Quick Credit", "badgeHi": "लोन • त्वरित ऋण", "titleEn": "Personal & Emergency Loans", "titleHi": "पर्सनल और इमरजेंसी लोन", "descEn": "Collateral-free personal loans for salaried and self-employed individuals with minimal paperwork and fast disbursal.", "descHi": "नौकरीपेशा और स्वरोजगार व्यक्तियों के लिए कम दस्तावेज़ों और तेज़ अप्रूवल के साथ पर्सनल लोन।", "highlightsEn": ["Flexible 1–5 Year Tenure", "Transparent Processing"], "highlightsHi": ["1 से 5 वर्ष तक आसान किस्तें", "पारदर्शी प्रोसेसिंग"], "rateTag": "From 10.5% p.a.", "image": ""}, {"id": "home-loan", "category": "Loans", "badgeEn": "Loans • Property", "badgeHi": "लोन • आवास", "titleEn": "Home & Property Loans", "titleHi": "होम और प्रॉपर्टी लोन", "descEn": "Affordable housing loans for home purchase, plot construction, or balance transfer at competitive interest rates.", "descHi": "नया घर खरीदने, निर्माण कराने या बैलेंस ट्रांसफर के लिए आकर्षक ब्याज दरों पर होम लोन।", "highlightsEn": ["Long Tenure up to 25 Yrs", "PMAY & Balance Transfer Help"], "highlightsHi": ["25 वर्ष तक लंबी अवधि", "बैलेंस ट्रांसफर सुविधा"], "rateTag": "From 8.5% p.a.", "image": ""}, {"id": "business-loan", "category": "Loans", "badgeEn": "Loans • MSME & Trade", "badgeHi": "लोन • व्यापार", "titleEn": "Business, MSME & Mudra Loans", "titleHi": "बिज़नेस, MSME और मुद्रा लोन", "descEn": "Working capital, shop expansion, machinery, and Mudra loans tailored for local traders and entrepreneurs.", "descHi": "दुकान विस्तार, वर्किंग कैपिटल, मशीनरी और व्यापारियों के लिए विशेष MSME व मुद्रा लोन सहायता।", "highlightsEn": ["Shop & Udyam Registration Help", "Quick Sanction Support"], "highlightsHi": ["उद्यम रजिस्ट्रेशन सहायता", "तेज़ लोन स्वीकृति"], "rateTag": "Quick MSME Credit", "image": ""}, {"id": "mutual-funds", "category": "Investments", "badgeEn": "Investments • Wealth", "badgeHi": "निवेश • वेल्थ", "titleEn": "Mutual Funds & Monthly SIP", "titleHi": "म्यूचुअल फंड और मासिक SIP", "descEn": "Build long-term wealth with disciplined monthly SIPs starting from ₹500 powered by NJ Wealth & Wealthy platforms.", "descHi": "NJ Wealth और Wealthy प्लेटफॉर्म के साथ ₹500 प्रति माह से टॉप इक्विटी और हाइब्रिड म्यूचुअल फंड में नियमित SIP शुरू करें।", "highlightsEn": ["Powered by NJ Wealth & Wealthy", "Start with ₹500/month"], "highlightsHi": ["NJ Wealth और Wealthy प्लेटफॉर्म", "₹500/माह से शुरुआत"], "rateTag": "SIP From ₹500", "image": ""}, {"id": "tax-retirement", "category": "Investments", "badgeEn": "Investments • Tax & Pension", "badgeHi": "निवेश • टैक्स व पेंशन", "titleEn": "Tax-Saving ELSS & Retirement", "titleHi": "टैक्स सेविंग ELSS और रिटायरमेंट", "descEn": "Save taxes under Section 80C and plan retirement portfolios seamlessly through NJ Wealth, Wealthy & LIC pension plans.", "descHi": "NJ Wealth, Wealthy और LIC पेंशन प्लान के माध्यम से धारा 80C के तहत टैक्स बचाएं और रिटायरमेंट फंड बनाएं।", "highlightsEn": ["NJ Wealth, Wealthy & LIC", "Shortest 3-Yr Lock-in (ELSS)"], "highlightsHi": ["NJ Wealth, Wealthy व LIC", "सबसे कम 3 वर्ष लॉक-इन"], "rateTag": "Sec 80C Tax Save", "image": ""}, {"id": "child-fd", "category": "Investments", "badgeEn": "Investments • Family Goals", "badgeHi": "निवेश • पारिवारिक लक्ष्य", "titleEn": "Child Education & Guaranteed Plans", "titleHi": "चाइल्ड एजुकेशन और गारंटीड प्लान", "descEn": "Dedicated milestone funds for children’s education & marriage combining LIC guaranteed plans with NJ Wealth & Wealthy SIPs.", "descHi": "LIC गारंटीड प्लान और NJ Wealth व Wealthy SIP के साथ बच्चों की उच्च शिक्षा और विवाह के लिए सुरक्षित लक्ष्य फंड।", "highlightsEn": ["LIC + NJ Wealth & Wealthy", "Milestone Payout Planning"], "highlightsHi": ["LIC + NJ Wealth व Wealthy", "लक्ष्य आधारित भुगतान"], "rateTag": "Goal Planning", "image": ""}], "partners": {"insurance": ["LIC of India", "Policybazaar", "InsuranceDekho", "Turtlemint"], "investments": ["NJ Wealth", "Wealthy", "All Leading AMCs & SIPs"]}, "steps": [{"num": "01", "color": "navy", "titleEn": "Free Need Analysis", "titleHi": "निःशुल्क आवश्यकता विश्लेषण", "descEn": "Compare top plans across LIC, Policybazaar, NJ Wealth & leading banks.", "descHi": "LIC, Policybazaar, NJ Wealth और प्रमुख बैंकों की योजनाओं की तुलना करें।"}, {"num": "02", "color": "teal", "titleEn": "100% Digital / Paperless KYC", "titleHi": "100% डिजिटल / पेपरलेस KYC", "descEn": "Fast paperless onboarding & documentation guidance across Rewa & All India.", "descHi": "रीवा और पूरे भारत में तेज़ डिजिटल ऑनबोर्डिंग और दस्तावेज़ मार्गदर्शन।"}, {"num": "03", "color": "gold", "titleEn": "Lifetime Claim & SIP Support", "titleHi": "आजीवन क्लेम और SIP सपोर्ट", "descEn": "Dedicated WhatsApp assistance for claims, renewals & portfolio reviews.", "descHi": "क्लेम, रिन्यूअल और पोर्टफोलियो समीक्षा के लिए समर्पित व्हाट्सएप सहायता।"}], "calculators": {"emiDefaultAmount": 500000, "emiMinAmount": 50000, "emiMaxAmount": 5000000, "emiDefaultRate": 10.5, "emiMinRate": 6, "emiMaxRate": 24, "emiDefaultYears": 5, "emiMaxYears": 25, "sipDefaultAmount": 5000, "sipMinAmount": 500, "sipMaxAmount": 100000, "sipDefaultRate": 12, "sipMinRate": 6, "sipMaxRate": 22, "sipDefaultYears": 10, "sipMaxYears": 30, "coverDefaultIncome": 600000, "coverDefaultAge": 30, "coverDefaultLoan": 500000, "coverMultUnder30": 20, "coverMultUnder40": 15, "coverMultUnder50": 12, "coverMultOver50": 10}, "checklist": {"Insurance": [{"en": "Aadhaar Card & PAN Card (Proposer KYC)", "hi": "आधार कार्ड और पैन कार्ड (KYC के लिए)"}, {"en": "Passport-size Photograph & Active Mobile/Email", "hi": "पासपोर्ट साइज फोटो और सक्रिय मोबाइल नंबर/ईमेल"}, {"en": "Nominee Details (Name, DOB & Relationship)", "hi": "नॉमिनी विवरण (नाम, जन्मतिथि और संबंध)"}, {"en": "Bank Cancelled Cheque / Passbook (for Auto-Debit & Claims)", "hi": "बैंक कैंसिल चेक या पासबुक (क्लेम और ऑटो-डेबिट हेतु)"}, {"en": "Previous Policy Copy / Vehicle RC (for Renewal or Motor Cover)", "hi": "पुरानी पॉलिसी कॉपी या वाहन RC (रिन्यूअल/मोटर बीमा हेतु)"}], "Loans": [{"en": "PAN Card & Aadhaar Card (Applicant & Co-Applicant)", "hi": "पैन कार्ड और आधार कार्ड (आवेदक और सह-आवेदक)"}, {"en": "Last 6 Months Bank Statement (PDF / Passbook)", "hi": "पिछले 6 महीने का बैंक स्टेटमेंट"}, {"en": "Income Proof: Salary Slips / Form-16 OR 2-Year ITR", "hi": "आय प्रमाण: सैलरी स्लिप / फॉर्म-16 या 2 वर्ष का ITR"}, {"en": "Business Proof (Udyam / Gumasta / GST) for Business Loans", "hi": "व्यापार प्रमाण (उद्यम / गुमाश्ता / GST) बिज़नेस लोन हेतु"}, {"en": "Property Registry / Chain Documents (for Home/LAP Loans)", "hi": "प्रॉपर्टी रजिस्ट्री दस्तावेज़ (होम या प्रॉपर्टी लोन हेतु)"}], "Investments": [{"en": "PAN Card (Mandatory for Mutual Fund & SIP KYC)", "hi": "पैन कार्ड (म्यूचुअल फंड और SIP KYC के लिए अनिवार्य)"}, {"en": "Aadhaar Card linked with Mobile Number (for e-KYC)", "hi": "मोबाइल नंबर से लिंक आधार कार्ड (तुरंत e-KYC हेतु)"}, {"en": "Personal Bank Account Details (Cancelled Cheque / Statement)", "hi": "बैंक खाता विवरण (कैंसिल चेक या बैंक स्टेटमेंट)"}, {"en": "Nominee Name, Date of Birth & Share Percentage", "hi": "नॉमिनी का नाम, जन्मतिथि और हिस्सेदारी प्रतिशत"}, {"en": "Email ID & Signature Scan for Digital Folio Setup", "hi": "डिजिटल फोलियो सेटअप के लिए ईमेल आईडी और हस्ताक्षर"}]}, "claimBanner": {"badgeEn": "Priority Client Desk", "badgeHi": "प्राथमिकता ग्राहक डेस्क", "titleEn": "Dedicated Claim Support & Policy Renewal Desk", "titleHi": "समर्पित क्लेम सपोर्ट और पॉलिसी रिन्यूअल डेस्क", "descEn": "Need urgent hospitalization claim assistance, motor accident claim support, or timely LIC/Health policy renewal reminders? Even if your existing policy wasn't bought through us, we are here to help.", "descHi": "अस्पताल में भर्ती क्लेम, वाहन दुर्घटना क्लेम या LIC/हेल्थ पॉलिसी रिन्यूअल में तुरंत मदद चाहिए? भले ही पॉलिसी कहीं और से ली गई हो, हम सहायता के लिए तैयार हैं।", "ctaEn": "Get Instant Claim / Renewal Help", "ctaHi": "तुरंत क्लेम / रिन्यूअल सहायता पाएं", "image": ""}, "faqs": [{"qEn": "How does ARTHAM (AKS Financial Services) operate?", "qHi": "ARTHAM (AKS फाइनेंशियल सर्विसेज) कैसे काम करता है?", "aEn": "ARTHAM operates 100% digitally from Govindgarh, Dist. Rewa (M.P.), serving families and businesses across Rewa, Madhya Pradesh, and All India via 24×7 online consultation and paperless onboarding.", "aHi": "ARTHAM गोविंदगढ़, जिला रीवा (म.प्र.) से 100% डिजिटल रूप से संचालित होता है और रीवा, मध्य प्रदेश व पूरे भारत में 24×7 ऑनलाइन परामर्श और पेपरलेस सेवाएं प्रदान करता है।"}, {"qEn": "Which Insurance and Investment platforms do you work with?", "qHi": "आप किन बीमा और निवेश प्लेटफॉर्म के साथ काम करते हैं?", "aEn": "For Life, Health, and Motor Insurance we work across LIC of India, Policybazaar, InsuranceDekho, and Turtlemint. For Mutual Funds & SIPs we partner with NJ Wealth and Wealthy.", "aHi": "जीवन, स्वास्थ्य और वाहन बीमा के लिए हम LIC ऑफ इंडिया, Policybazaar, InsuranceDekho और Turtlemint के साथ काम करते हैं। म्यूचुअल फंड और SIP के लिए NJ Wealth और Wealthy प्लेटफॉर्म उपलब्ध हैं।"}, {"qEn": "Is there any fee for financial consultation or comparing plans?", "qHi": "क्या वित्तीय परामर्श या योजनाओं की तुलना करने के लिए कोई शुल्क लगता है?", "aEn": "No. Our initial financial consultation, plan comparison, and document readiness guidance are 100% free of cost with zero hidden charges.", "aHi": "नहीं। हमारा प्रारंभिक वित्तीय परामर्श, योजनाओं की तुलना और दस्तावेज़ मार्गदर्शन 100% निःशुल्क है और इसमें कोई छिपा हुआ शुल्क नहीं है।"}, {"qEn": "Can you help with claims or renewals for an existing policy bought elsewhere?", "qHi": "क्या आप किसी अन्य जगह से ली गई पुरानी पॉलिसी के क्लेम या रिन्यूअल में मदद करते हैं?", "aEn": "Yes! Our Help & Support desk assists clients with LIC/Health renewals, hospitalization claims, and motor claims even if the policy was purchased earlier from another advisor.", "aHi": "हाँ! हमारा हेल्प एंड सपोर्ट डेस्क पुरानी LIC/हेल्थ पॉलिसी के रिन्यूअल, अस्पताल क्लेम और वाहन क्लेम में पूरी सहायता करता है।"}], "units": [{"name": "AKS EMPIRE", "subtitle": "Main Parent Hub", "icon": "empire", "link": "https://aksempires.github.io/Aks/"}, {"name": "SOLVIA", "subtitle": "Online & Finance", "icon": "solvia", "link": "https://aksempires.github.io/Solvia/"}, {"name": "KREON", "subtitle": "Web & Mobile Tech", "icon": "kreon", "link": "https://aksempires.github.io/Kreon/"}, {"name": "ROOMZY", "subtitle": "Room Rentals & PG", "icon": "roomzy", "link": "https://aksempires.github.io/Roomzy/"}, {"name": "SAFAR", "subtitle": "Travel & Cabs", "icon": "safar", "link": "https://aksempires.github.io/Safar/"}, {"name": "HOMECRAFT", "subtitle": "Home & Interiors", "icon": "homecraft", "link": "https://aksempires.github.io/Homecraft/"}], "contact": {"enquiryWhatsapp": "917804872610", "enquiryDisplay": "+91 78048 72610", "supportWhatsapp": "917804872610", "email": "empiresaks@gmail.com", "location": "100% Online • Rewa (M.P.) & All India", "mapUrl": "https://aksempires.github.io/Aks/", "domainText": "aksempire.com", "domainUrl": "https://aksempires.github.io/Aks/", "footerAboutEn": "AKS FINANCIAL SERVICES | An AKS EMPIRE Venture. Your trusted online destination across Rewa (M.P.) & All India for Life, Health & Motor Insurance, Personal, Home & Business Loans, and Mutual Funds & SIP Investments.", "footerAboutHi": "AKS फाइनेंशियल सर्विसेज | An AKS EMPIRE Venture. रीवा (म.प्र.) और पूरे भारत में जीवन, स्वास्थ्य और वाहन बीमा, पर्सनल, होम और बिज़नेस लोन, तथा म्यूचुअल फंड और SIP निवेश के लिए आपका विश्वसनीय ऑनलाइन केंद्र।", "footerCopyright": "© 2026 ARTHAM — AKS FINANCIAL SERVICES | An AKS EMPIRE Venture. All Rights Reserved.", "socialTitle": "CONNECT WITH AKS EMPIRE", "socials": {"instagram": "https://www.instagram.com/aks_empires?gwpx=MWc4aGs0NW8wc2VoYg==", "facebook": "https://www.facebook.com/share/1FHucmRz3Z/", "youtube": "https://www.youtube.com/channel/UC1mTWSUuj5QJGnz1FOPQQjw", "telegram": "https://t.me/aks_empires", "x": ""}}, "assistant": {"enabled": true, "name": "Ask Aksa", "subtitle": "AKS EMPIRE • Artham Finance Assistant", "greetingEn": "Namaste! I'm Aksa from AKS EMPIRE. Looking for Insurance quotes, Loan EMI help, Mutual Fund SIP, or Claim Support from ARTHAM?", "greetingHi": "नमस्ते! मैं अक्सा (AKS EMPIRE) हूँ। क्या आपको ARTHAM से बीमा (Insurance), लोन EMI, म्यूचुअल फंड SIP या क्लेम सपोर्ट की जानकारी चाहिए?"}};

  var ARTHAM_SVG = '<svg class="w-full h-full" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ARTHAM Emblem">'
    + '<path d="M32 5L54 14V31C54 45.2 44.5 55.6 32 60C19.5 55.6 10 45.2 10 31V14L32 5Z" stroke="#0B2239" stroke-width="4.4" stroke-linejoin="round" fill="#FFFFFF"/>'
    + '<path d="M20 46L32 19L44 46" stroke="#0B2239" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<path d="M23 43L31 33L35 37L45 24" stroke="#D4A036" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<path d="M39 24H45.5V30.5" stroke="#D4A036" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
    + '</svg>';

  var STATIC_I18N = {
    en: {
      top_enquiry_lbl: 'Enquiry &amp; Booking:',
      nav_book_btn: 'Book Service',
      share_btn: 'Share Artham',
      hero_cta_wa: 'Consult on WhatsApp',
      hero_cta_calc: 'Financial Calculators',
      services_kicker: 'Our Core Offerings',
      services_title: 'Comprehensive Financial Solutions',
      services_subtitle: 'Select a category below to explore tailored Insurance, Loan, and Investment products designed for individuals, families, and businesses.',
      partners_kicker: 'Authorized &amp; Associated Platforms',
      partners_title: 'Our Trusted Insurance &amp; Investment Ecosystem',
      partners_ins_lbl: 'Insurance Network',
      partners_inv_lbl: 'Wealth &amp; Mutual Fund Platforms',
      btn_inquire: 'Inquire Now',
      calc_kicker: 'Smart Planning Tools',
      calc_title: 'Interactive Financial Calculators',
      calc_subtitle: 'Estimate your ideal Term Insurance cover, plan your monthly Loan EMI, or project your future Mutual Fund SIP corpus.',
      calc_tab_emi: 'Loan EMI',
      calc_tab_sip: 'SIP Wealth',
      calc_tab_cover: 'Term Cover',
      emi_lbl_amount: 'Loan Amount (₹)',
      emi_lbl_rate: 'Interest Rate (% p.a.)',
      emi_lbl_years: 'Loan Tenure (Years)',
      emi_monthly_short: 'Monthly EMI',
      emi_res_monthly: 'Monthly EMI',
      emi_res_principal: 'Principal Amount',
      emi_res_interest: 'Total Interest Payable',
      emi_res_total: 'Total Amount Payable',
      emi_cta_apply: 'Apply for This Loan →',
      sip_lbl_amount: 'Monthly Investment (₹)',
      sip_lbl_rate: 'Expected Return Rate (% p.a.)',
      sip_lbl_years: 'Investment Tenure (Years)',
      sip_total_short: 'Total Value',
      sip_res_invested: 'Invested Amount',
      sip_res_gain: 'Est. Wealth Gain',
      sip_res_total: 'Total Future Corpus',
      sip_cta_wa: 'Start SIP via NJ Wealth / Wealthy →',
      cov_lbl_income: 'Annual Income (₹)',
      cov_lbl_age: 'Your Current Age (Years)',
      cov_lbl_loans: 'Existing Loans / Liabilities (₹)',
      cov_res_badge: 'Recommended Life Cover',
      cov_res_rule: 'Based on age-adjusted income multiplier + loan protection',
      cov_res_mult: 'Income Protection Multiplier',
      cov_res_partners: 'Compare Quotes Via',
      cov_cta_wa: 'Compare Term Quotes on WhatsApp →',
      doc_kicker: 'Quick Readiness Guide',
      doc_title: 'Interactive Document Checklist',
      doc_subtitle: 'Check off the documents you already have handy for faster policy issuance, loan sanction, or investment KYC.',
      doc_progress_label: 'Document Readiness',
      doc_note: "Don't have all documents yet? Our team will guide you step-by-step.",
      doc_help_link: 'Book Free Document Assistance →',
      form_kicker: 'CONNECT WITH US',
      form_title: 'Quick Booking &amp; Contact Desk',
      form_subtitle: 'Book your financial consultation online 24×7 or connect directly with our advisory desk.',
      desk_enquiry_title: 'Enquiry &amp; Booking',
      desk_enquiry_hint: '24×7 WhatsApp enquiry • Call support: 10:00 AM – 6:00 PM (Mon–Sat)',
      desk_support_title: 'Help &amp; Support',
      desk_support_btn: 'Help &amp; Support',
      desk_support_hint: 'Policy claims, renewals &amp; customer assistance',
      office_lbl: 'Online Operations &amp; Official Email',
      form_card_heading: 'Send Consultation Booking Details',
      lbl_name: 'Full Name *',
      lbl_phone: 'Mobile Number *',
      lbl_category: 'Category',
      lbl_service: 'Specific Service',
      lbl_amount: 'Estimated Cover / Loan / SIP Amount (₹)',
      lbl_notes: 'Additional Notes (Optional)',
      form_btn_generate: 'Generate My Free Consultation Request',
      btn_callback: 'Request a Callback on Phone',
      faq_kicker: 'Common Questions',
      faq_title: 'Frequently Asked Questions',
      footer_links_hdr: 'NAVIGATION',
      footer_units_hdr: 'VENTURE PORTALS',
      footer_center_hdr: 'SUPPORT CONTACT'
    },
    hi: {
      top_enquiry_lbl: 'पूछताछ और बुकिंग:',
      nav_book_btn: 'सेवा बुक करें',
      share_btn: 'अर्थम शेयर करें',
      hero_cta_wa: 'व्हाट्सएप पर सलाह लें',
      hero_cta_calc: 'वित्तीय कैलकुलेटर',
      services_kicker: 'हमारी प्रमुख सेवाएं',
      services_title: 'संपूर्ण वित्तीय समाधान',
      services_subtitle: 'व्यक्तियों, परिवारों और व्यवसायों के लिए तैयार बीमा, लोन और निवेश योजनाओं को देखने के लिए श्रेणी चुनें।',
      partners_kicker: 'अधिकृत और सहयोगी प्लेटफॉर्म',
      partners_title: 'हमारा विश्वसनीय बीमा और निवेश नेटवर्क',
      partners_ins_lbl: 'बीमा नेटवर्क (Insurance)',
      partners_inv_lbl: 'वेल्थ और म्यूचुअल फंड प्लेटफॉर्म',
      btn_inquire: 'अभी पूछताछ करें',
      calc_kicker: 'स्मार्ट प्लानिंग टूल्स',
      calc_title: 'इंटरैक्टिव वित्तीय कैलकुलेटर',
      calc_subtitle: 'अपने आदर्श टर्म बीमा कवर का अनुमान लगाएं, मासिक लोन EMI की योजना बनाएं, या भविष्य के SIP फंड की गणना करें।',
      calc_tab_emi: 'लोन EMI',
      calc_tab_sip: 'SIP वेल्थ',
      calc_tab_cover: 'टर्म बीमा कवर',
      emi_lbl_amount: 'लोन राशि (₹)',
      emi_lbl_rate: 'ब्याज दर (% वार्षिक)',
      emi_lbl_years: 'लोन अवधि (वर्ष)',
      emi_monthly_short: 'मासिक EMI',
      emi_res_monthly: 'मासिक EMI',
      emi_res_principal: 'मूल लोन राशि',
      emi_res_interest: 'कुल देय ब्याज',
      emi_res_total: 'कुल देय राशि',
      emi_cta_apply: 'इस लोन के लिए आवेदन करें →',
      sip_lbl_amount: 'मासिक निवेश (₹)',
      sip_lbl_rate: 'अनुमानित रिटर्न दर (% वार्षिक)',
      sip_lbl_years: 'निवेश अवधि (वर्ष)',
      sip_total_short: 'कुल मूल्य',
      sip_res_invested: 'कुल निवेशित राशि',
      sip_res_gain: 'अनुमानित लाभ',
      sip_res_total: 'भविष्य का कुल फंड',
      sip_cta_wa: 'NJ Wealth / Wealthy से SIP शुरू करें →',
      cov_lbl_income: 'वार्षिक आय (₹)',
      cov_lbl_age: 'आपकी वर्तमान आयु (वर्ष)',
      cov_lbl_loans: 'मौजूदा लोन / देनदारियां (₹)',
      cov_res_badge: 'सुझाया गया जीवन बीमा कवर',
      cov_res_rule: 'आयु-आधारित आय गुणक + लोन सुरक्षा के आधार पर',
      cov_res_mult: 'आय सुरक्षा गुणक',
      cov_res_partners: 'कोटेशन तुलना माध्यम',
      cov_cta_wa: 'व्हाट्सएप पर टर्म प्लान तुलना करें →',
      doc_kicker: 'त्वरित तैयारी मार्गदर्शिका',
      doc_title: 'इंटरैक्टिव दस्तावेज़ सूची',
      doc_subtitle: 'तेज़ पॉलिसी जारी करने, लोन स्वीकृति या निवेश KYC के लिए अपने पास उपलब्ध दस्तावेज़ों पर टिक करें।',
      doc_progress_label: 'दस्तावेज़ तैयारी स्थिति',
      doc_note: 'क्या अभी सभी दस्तावेज़ नहीं हैं? हमारी टीम कदम-दर-कदम आपकी मदद करेगी।',
      doc_help_link: 'निःशुल्क दस्तावेज़ सहायता बुक करें →',
      form_kicker: 'हमसे जुड़ें',
      form_title: 'त्वरित बुकिंग और संपर्क डेस्क',
      form_subtitle: '24×7 ऑनलाइन वित्तीय परामर्श बुक करें या हमारे एडवाइजरी डेस्क से सीधे जुड़ें।',
      desk_enquiry_title: 'पूछताछ और बुकिंग',
      desk_enquiry_hint: '24×7 व्हाट्सएप पूछताछ • कॉल सपोर्ट: सुबह 10 – शाम 6 (सोम–शनि)',
      desk_support_title: 'सहायता और सपोर्ट',
      desk_support_btn: 'सहायता और सपोर्ट',
      desk_support_hint: 'पॉलिसी क्लेम, रिन्यूअल और ग्राहक सहायता',
      office_lbl: 'ऑनलाइन ऑपरेशंस और आधिकारिक ईमेल',
      form_card_heading: 'परामर्श बुकिंग विवरण भेजें',
      lbl_name: 'पूरा नाम *',
      lbl_phone: 'मोबाइल नंबर *',
      lbl_category: 'श्रेणी (Category)',
      lbl_service: 'विशिष्ट सेवा',
      lbl_amount: 'अनुमानित कवर / लोन / SIP राशि (₹)',
      lbl_notes: 'अतिरिक्त जानकारी (वैकल्पिक)',
      form_btn_generate: 'मेरा निःशुल्क परामर्श अनुरोध भेजें',
      btn_callback: 'फोन पर कॉलबैक का अनुरोध करें',
      faq_kicker: 'सामान्य प्रश्न',
      faq_title: 'अक्सर पूछे जाने वाले प्रश्न',
      footer_links_hdr: 'नेविगेशन',
      footer_units_hdr: 'वेंचर पोर्टल्स',
      footer_center_hdr: 'सपोर्ट संपर्क'
    }
  };

  var cms = JSON.parse(JSON.stringify(DEFAULT_CMS));
  var currentLang = 'en';
  var currentServiceFilter = 'all';
  var currentChecklistCat = 'Insurance';
  var checkedDocs = {};
  var openFaqIdx = 0;
  var firestoreLocked = false;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* Auto-fixes bare domains like www.instagram.com/aks_empires and blocks protocol-relative // */
  function safeUrl(u) {
    var s = String(u || '').trim();
    if (!s || s.indexOf('//') === 0) return '#';
    if (/^(https?:\/\/|mailto:|tel:|#|\/|\.|assets\/|data:image\/)/i.test(s)) return s;
    if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+([\/?#].*)?$/i.test(s)) return 'https://' + s;
    return '#';
  }

  function normalizeWa(val) {
    var raw = String(val || '917804872610').replace(/\D/g, '');
    if (raw === '919630115035' || raw === '9630115035') raw = '917804872610';
    if (raw.length === 10) raw = '91' + raw;
    return raw || '917804872610';
  }

  function getEnqWa() {
    return normalizeWa(cms.contact && cms.contact.enquiryWhatsapp);
  }

  function getSupWa() {
    return normalizeWa((cms.contact && cms.contact.supportWhatsapp) || (cms.contact && cms.contact.enquiryWhatsapp));
  }

  function getEmail() {
    var em = String((cms.contact && cms.contact.email) || 'empiresaks@gmail.com').trim();
    if (!em || /^contact@aksempire\.com$/i.test(em)) return 'empiresaks@gmail.com';
    return em;
  }

  function getParentHubUrl() {
    var u = (cms.contact && cms.contact.domainUrl) ? String(cms.contact.domainUrl).trim() : '';
    if (!u || /^https?:\/\/(www\.)?aksempire\.com\/?$/i.test(u)) {
      return 'https://aksempires.github.io/Aks/';
    }
    return safeUrl(u);
  }

  function hasFirebase() {
    var cfg = window.ARTHAM_FIREBASE_CONFIG;
    return !!(cfg && cfg.apiKey && cfg.projectId && typeof firebase !== 'undefined');
  }

  function mergeCms(inc) {
    var base = JSON.parse(JSON.stringify(DEFAULT_CMS));
    if (!inc || typeof inc !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (inc[k] !== undefined) {
        if (Array.isArray(base[k])) {
          base[k] = Array.isArray(inc[k]) ? inc[k] : base[k];
        } else if (base[k] && typeof base[k] === 'object') {
          base[k] = Object.assign({}, base[k], inc[k]);
          if (k === 'contact') {
            var mergedSocials = Object.assign({}, DEFAULT_CMS.contact.socials);
            var incSoc = (inc.contact && inc.contact.socials) || {};
            Object.keys(incSoc).forEach(function (sk) {
              if (String(incSoc[sk] || '').trim()) mergedSocials[sk] = String(incSoc[sk]).trim();
            });
            base.contact.socials = mergedSocials;
            base.contact.enquiryWhatsapp = normalizeWa(base.contact.enquiryWhatsapp);
            base.contact.supportWhatsapp = normalizeWa(base.contact.supportWhatsapp);
          }
        } else {
          base[k] = inc[k];
        }
      }
    });
    return base;
  }

  function formatINR(num) {
    return '₹' + Math.round(Number(num) || 0).toLocaleString('en-IN');
  }

  function formatCompactINR(num) {
    var n = Number(num) || 0;
    if (n >= 10000000) return '₹' + (n / 10000000).toFixed(2) + 'Cr';
    if (n >= 100000) return '₹' + (n / 100000).toFixed(2) + 'L';
    return formatINR(n);
  }

  window.__arthamLogoErr = function (img) {
    if (img && img.parentElement) img.parentElement.innerHTML = ARTHAM_SVG;
  };

  function renderLogoHtml() {
    var logo = (cms.brand && cms.brand.logo || '').trim();
    if (logo) {
      return '<img src="' + esc(safeUrl(logo)) + '" alt="ARTHAM Logo" class="w-full h-full object-contain" onerror="window.__arthamLogoErr(this)" />';
    }
    return ARTHAM_SVG;
  }

  function ventureIconSvg(key) {
    var k = String(key || '').toLowerCase();
    if (k.indexOf('safar') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l1.5-4.5A2 2 0 018.4 7h7.2a2 2 0 011.9 1.5L19 13m-14 0v5h2v-2h10v2h2v-5m-14 0h14M7.5 16h.01M16.5 16h.01"/></svg>';
    }
    if (k.indexOf('home') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l9-8 9 8M5 10v10h14V10"/></svg>';
    }
    if (k.indexOf('room') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7v11m0-4h18m0 4V11a3 3 0 00-3-3H7a4 4 0 00-4 4"/></svg>';
    }
    if (k.indexOf('kreon') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>';
    }
    if (k.indexOf('solvia') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z"/></svg>';
    }
    return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/></svg>';
  }

  function socialSvg(key) {
    if (key === 'instagram') {
      return '<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
    }
    if (key === 'facebook') {
      return '<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>';
    }
    if (key === 'youtube') {
      return '<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>';
    }
    if (key === 'telegram') {
      return '<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M21.9 3.6L2.4 11.1c-1.3.5-1.3 1.3-.2 1.6l5 1.6 11.6-7.3c.5-.3 1-.1.6.2L10 15.7l-.4 5.2c.6 0 .8-.3 1.1-.6l2.6-2.5 5.4 4c1 .6 1.7.3 2-.9l3.5-16.5c.4-1.5-.6-2.1-1.6-1.7z"/></svg>';
    }
    return '<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
  }

  function parseUnitCard(u) {
    var rawName = String(u.name || '').trim();
    var sub = String(u.subtitle || '').trim();
    if (!sub && rawName.indexOf('•') !== -1) {
      var parts = rawName.split('•');
      rawName = parts[0].trim();
      sub = parts.slice(1).join('•').trim();
    }
    return {
      title: rawName || 'AKS EMPIRE',
      subtitle: sub || 'AKS EMPIRE Venture',
      icon: u.icon || rawName,
      link: safeUrl(u.link)
    };
  }

  function renderEmpireSocialBar() {
    var c = cms.contact || {};
    var socials = (c.socials && typeof c.socials === 'object') ? c.socials : {};
    var headingEl = document.getElementById('footerSocialHeading');
    var barEl = document.getElementById('footerEmpireSocials');
    if (headingEl) headingEl.textContent = c.socialTitle || 'CONNECT WITH AKS EMPIRE';
    if (!barEl) return;

    var socialMeta = [
      { key: 'instagram', label: 'AKS EMPIRE Instagram' },
      { key: 'facebook', label: 'AKS EMPIRE Facebook' },
      { key: 'youtube', label: 'AKS EMPIRE YouTube' },
      { key: 'telegram', label: 'AKS EMPIRE Telegram' },
      { key: 'x', label: 'AKS EMPIRE X' }
    ];

    var links = [];
    socialMeta.forEach(function (sm) {
      var val = String(socials[sm.key] || DEFAULT_CMS.contact.socials[sm.key] || '').trim();
      if (val) links.push({ key: sm.key, label: sm.label, url: safeUrl(val) });
    });

    barEl.innerHTML = links.map(function (it) {
      return '<a href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(it.label) + '" title="' + esc(it.label) + '" class="empire-social-circle">'
        + socialSvg(it.key) + '</a>';
    }).join('');
  }

  /* =========================================================================
     RENDER DYNAMIC SECTIONS
     ========================================================================= */
  function renderBrandAndLayout() {
    var b = cms.brand || {};
    var c = cms.contact || {};
    var isHi = currentLang === 'hi';
    var enqWa = getEnqWa();
    var supWa = getSupWa();
    var email = getEmail();
    var hubUrl = getParentHubUrl();
    var domTxt = c.domainText || 'aksempire.com';
    var enqHref = 'https://wa.me/' + enqWa + '?text=' + encodeURIComponent('Hello ' + (b.name || 'ARTHAM') + ' (' + (b.parentUnit || 'AKS Financial Services') + '), I would like to enquire & book a financial consultation.');
    var supHref = 'https://wa.me/' + supWa + '?text=' + encodeURIComponent('Hello ' + (b.name || 'ARTHAM') + ' Help & Support, I need assistance with my policy or service.');

    document.getElementById('topParentUnit').textContent = b.parentUnit || 'AKS FINANCIAL SERVICES';
    document.getElementById('topParentVenture').textContent = b.parentVenture || 'An AKS EMPIRE Venture';
    document.getElementById('topEnquiryLink').href = enqHref;
    document.getElementById('topPhoneDisplay').textContent = c.enquiryDisplay || '+91 78048 72610';

    var logoHtml = renderLogoHtml();
    document.getElementById('headerLogoSlot').innerHTML = logoHtml;
    document.getElementById('showcaseLogoSlot').innerHTML = logoHtml;
    var fLogo = document.getElementById('footerLogoSlot');
    if (fLogo) fLogo.innerHTML = logoHtml;

    document.getElementById('headerBrandName').textContent = b.name || 'ARTHAM';
    document.getElementById('headerTag1').textContent = b.taglineLine1 || 'INSURANCE • LOANS';
    document.getElementById('headerTag2').textContent = b.taglineLine2 || '• INVESTMENTS';
    document.getElementById('showcaseBrandName').textContent = b.name || 'ARTHAM';
    document.getElementById('showcaseTag1').textContent = b.taglineLine1 || 'INSURANCE • LOANS';
    document.getElementById('showcaseTag2').textContent = b.taglineLine2 || '• INVESTMENTS';
    document.getElementById('showcaseMapPill').href = hubUrl;
    document.getElementById('showcaseLocText').textContent = c.location || '100% Online • Rewa (M.P.) & All India';

    /* Navigation Menu */
    var visMenu = (cms.menu || []).filter(function (m) { return m.visible !== false && m.label; });
    document.getElementById('desktopNav').innerHTML = visMenu.map(function (m) {
      var lbl = isHi && m.labelHi ? m.labelHi : m.label;
      var ext = /^https?:\/\//i.test(safeUrl(m.href)) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="hover:text-teal transition-colors">' + esc(lbl) + '</a>';
    }).join('');
    document.getElementById('mobileMenu').innerHTML = visMenu.map(function (m) {
      var lbl = isHi && m.labelHi ? m.labelHi : m.label;
      var ext = /^https?:\/\//i.test(safeUrl(m.href)) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="mob-nav-link block py-2 px-3 rounded-xl text-sm font-bold text-navy hover:bg-ivory">' + esc(lbl) + '</a>';
    }).join('');
    document.getElementById('footerQuickLinks').innerHTML = visMenu.map(function (m) {
      var lbl = isHi && m.labelHi ? m.labelHi : m.label;
      return '<li><a href="' + esc(safeUrl(m.href)) + '" class="hover:text-gold transition-colors">' + esc(lbl) + '</a></li>';
    }).join('');

    /* Hero */
    document.getElementById('heroBadge').textContent = isHi ? (b.heroBadgeHi || b.heroBadgeEn) : (b.heroBadgeEn || 'AKS FINANCIAL SERVICES • Wealth & Protection Hub');
    document.getElementById('heroTitle').innerHTML = isHi
      ? (esc(b.heroTitleHi1 || 'स्मार्ट वेल्थ, एक') + ' <span class="text-gold">' + esc(b.heroTitleHiHighlight || 'भरोसेमंद मंज़िल') + '</span>')
      : (esc(b.heroTitleEn1 || 'Smart Wealth, One') + ' <span class="text-gold">' + esc(b.heroTitleEnHighlight || 'Trusted Destination') + '</span>');
    document.getElementById('heroSubtitle').textContent = isHi ? (b.heroSubtitleHi || b.heroSubtitleEn) : (b.heroSubtitleEn || '');
    document.getElementById('heroWaBtn').href = 'https://wa.me/' + enqWa + '?text=' + encodeURIComponent('Hello ARTHAM (AKS Financial Services), I would like a free financial consultation.');

    document.getElementById('heroCardKicker').textContent = isHi ? '360° वित्तीय समाधान' : (b.heroCardKickerEn || '360° Financial Ecosystem');
    document.getElementById('heroCardTitle').textContent = isHi ? 'परिवार ARTHAM क्यों चुनते हैं?' : (b.heroCardTitleEn || 'Why Families Choose ARTHAM');

    document.getElementById('heroPointsList').innerHTML = (b.heroPoints || []).map(function (pt, idx) {
      var bg = idx % 2 === 1 ? 'bg-teal/40' : 'bg-gold/20';
      return '<div class="flex items-start gap-3.5"><span class="w-8 h-8 rounded-xl ' + bg + ' text-gold font-display font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">' + esc(pt.num || ('0' + (idx + 1))) + '</span>'
        + '<div><h4 class="font-bold text-sm sm:text-base text-white">' + esc(isHi && pt.titleHi ? pt.titleHi : pt.titleEn) + '</h4>'
        + '<p class="text-xs sm:text-sm text-slate-300 mt-0.5">' + esc(isHi && pt.descHi ? pt.descHi : pt.descEn) + '</p></div></div>';
    }).join('');

    document.getElementById('heroPillarsGrid').innerHTML = (b.pillars || []).map(function (pl) {
      return '<a href="#services" data-pillar-cat="' + esc(pl.category) + '" class="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-5 transition-all flex items-center justify-between">'
        + '<div><span class="text-[11px] font-bold uppercase tracking-wider text-gold">' + esc(isHi && pl.tagHi ? pl.tagHi : pl.tagEn) + '</span>'
        + '<h3 class="font-display font-bold text-lg text-white mt-0.5">' + esc(isHi && pl.titleHi ? pl.titleHi : pl.titleEn) + '</h3></div>'
        + '<span class="text-gold text-xl group-hover:translate-x-1 transition-transform">→</span></a>';
    }).join('');

    /* Partners */
    var pr = cms.partners || { insurance: [], investments: [] };
    document.getElementById('insPartnersWrap').innerHTML = (pr.insurance || []).map(function (p, i) {
      return '<span class="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-extrabold ' + (i % 2 === 0 ? 'text-navy' : 'text-teal') + ' shadow-2xs">' + esc(p) + '</span>';
    }).join('');
    document.getElementById('invPartnersWrap').innerHTML = (pr.investments || []).map(function (p, i) {
      return '<span class="px-3.5 py-1.5 rounded-full bg-white border border-gold/60 text-xs font-extrabold ' + (i % 2 === 0 ? 'text-navy' : 'text-teal') + ' shadow-2xs">' + esc(p) + '</span>';
    }).join('');

    /* Steps */
    var stepCls = { navy: 'bg-navy text-gold', teal: 'bg-teal text-white', gold: 'bg-gold text-navy' };
    document.getElementById('stepsGrid').innerHTML = (cms.steps || []).map(function (st, idx) {
      return '<div class="bg-white border border-slate-200/80 rounded-2xl p-5 flex items-start gap-3.5 shadow-2xs">'
        + '<span class="w-9 h-9 rounded-xl ' + (stepCls[st.color] || 'bg-navy text-gold') + ' font-display font-extrabold text-xs flex items-center justify-center shrink-0">' + esc(st.num || ('0' + (idx + 1))) + '</span>'
        + '<div><h4 class="font-display font-bold text-sm text-navy">' + esc(isHi && st.titleHi ? st.titleHi : st.titleEn) + '</h4>'
        + '<p class="text-xs text-slate-600 mt-1 leading-relaxed">' + esc(isHi && st.descHi ? st.descHi : st.descEn) + '</p></div></div>';
    }).join('');

    /* Claim Banner */
    var cb = cms.claimBanner || {};
    document.getElementById('claimBadge').textContent = isHi && cb.badgeHi ? cb.badgeHi : (cb.badgeEn || 'Priority Client Desk');
    document.getElementById('claimTitle').textContent = isHi && cb.titleHi ? cb.titleHi : (cb.titleEn || 'Dedicated Claim Support & Policy Renewal Desk');
    document.getElementById('claimDesc').textContent = isHi && cb.descHi ? cb.descHi : (cb.descEn || '');
    var cBtn = document.getElementById('claimCtaBtn');
    cBtn.textContent = isHi && cb.ctaHi ? cb.ctaHi : (cb.ctaEn || 'Get Instant Claim / Renewal Help');
    cBtn.href = 'https://wa.me/' + supWa + '?text=' + encodeURIComponent('Hello ARTHAM Help & Support, I need assistance with an insurance claim or policy renewal.');
    var cbBg = document.getElementById('claimBannerBg');
    if (cb.image) {
      cbBg.innerHTML = '<img src="' + esc(safeUrl(cb.image)) + '" alt="" class="w-full h-full object-cover" />';
      cbBg.classList.remove('hidden');
    } else {
      cbBg.innerHTML = '';
      cbBg.classList.add('hidden');
    }

    /* Contact Cards & Footer */
    document.getElementById('deskEnquiryLink').href = enqHref;
    document.getElementById('deskEnquiryLink').textContent = c.enquiryDisplay || '+91 78048 72610';
    document.getElementById('deskSupportLink').href = supHref;
    document.getElementById('deskOfficeLoc').textContent = c.location || '100% Online • Rewa (M.P.) & All India';
    var deskEmailEl = document.getElementById('deskEmailLink');
    if (deskEmailEl) { deskEmailEl.href = 'mailto:' + email; deskEmailEl.textContent = email; }
    document.getElementById('deskDomainLink').href = hubUrl;
    document.getElementById('deskDomainLink').textContent = domTxt;
    document.getElementById('formCardSub').textContent = isHi
      ? ('अपना बुकिंग अनुरोध सीधे ' + (c.enquiryDisplay || '+91 78048 72610') + ' पर भेजने के लिए नीचे अपना विवरण भरें।')
      : ('Fill in your details below to validate and send your booking request directly to ' + (c.enquiryDisplay || '+91 78048 72610') + '.');

    document.getElementById('footerBrandName').textContent = b.name || 'ARTHAM';
    document.getElementById('footerTagline').textContent = b.taglineFull || 'INSURANCE • LOANS • INVESTMENTS';
    document.getElementById('footerParentLine').textContent = (b.parentUnit || 'AKS FINANCIAL SERVICES') + ' • ' + (b.parentVenture || 'An AKS EMPIRE Venture');
    document.getElementById('footerAbout').textContent = isHi && c.footerAboutHi ? c.footerAboutHi : (c.footerAboutEn || '');
    document.getElementById('footerLoc').textContent = c.location || '100% Online • Rewa (M.P.) & All India';
    document.getElementById('footerEnquiryLink').href = enqHref;
    document.getElementById('footerEnquiryLine').textContent = (isHi ? 'पूछताछ और WhatsApp: ' : 'Enquiry & WhatsApp: ') + (c.enquiryDisplay || '+91 78048 72610');
    var footerEmailEl = document.getElementById('footerEmailLink');
    if (footerEmailEl) { footerEmailEl.href = 'mailto:' + email; footerEmailEl.textContent = email; }
    document.getElementById('footerDomainLink').href = hubUrl;
    document.getElementById('footerDomainLink').textContent = domTxt;
    document.getElementById('footerCopyright').textContent = c.footerCopyright || '© ' + new Date().getFullYear() + ' ARTHAM — AKS FINANCIAL SERVICES | An AKS EMPIRE Venture. All Rights Reserved.';
    document.getElementById('footerBottomLink').href = hubUrl;
    document.getElementById('footerBottomRight').textContent = 'Govindgarh, Rewa • Madhya Pradesh | ' + domTxt;

    /* Clean 2-Column Venture Portals Cards */
    var units = (cms.units && cms.units.length) ? cms.units : DEFAULT_CMS.units;
    var hasEmpireHub = units.some(function (u) { return /aks\s*empire/i.test(String(u.name || '')); });
    var displayUnits = hasEmpireHub ? units : [DEFAULT_CMS.units[0]].concat(units);

    document.getElementById('footerUnitsList').innerHTML = displayUnits.map(function (u) {
      var card = parseUnitCard(u);
      return '<a href="' + esc(card.link) + '" target="_blank" rel="noopener noreferrer" class="venture-portal-card">'
        + '<div class="venture-card-top">'
        + ventureIconSvg(card.icon)
        + '<span class="font-display text-xs font-extrabold text-white tracking-wide truncate">' + esc(card.title) + '</span>'
        + '</div>'
        + '<div class="venture-card-bottom">'
        + '<span class="text-[11px] font-medium text-slate-300 truncate">' + esc(card.subtitle) + '</span>'
        + '<span class="venture-card-arrow" aria-hidden="true">→</span>'
        + '</div>'
        + '</a>';
    }).join('');

    renderEmpireSocialBar();
  }

  function renderServicesSection() {
    var srvs = cms.services || [];
    var isHi = currentLang === 'hi';
    var cats = [
      { id: 'all', label: isHi ? ('सभी सेवाएं (' + srvs.length + ')') : ('All Services (' + srvs.length + ')') },
      { id: 'Insurance', label: isHi ? 'बीमा (Insurance)' : 'Insurance' },
      { id: 'Loans', label: isHi ? 'लोन (Loans)' : 'Loans' },
      { id: 'Investments', label: isHi ? 'निवेश (Investments)' : 'Investments' }
    ];

    document.getElementById('serviceFilterTabs').innerHTML = cats.map(function (ct) {
      var act = currentServiceFilter === ct.id;
      return '<button type="button" data-filter="' + ct.id + '" class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all '
        + (act ? 'bg-navy text-gold shadow-md' : 'bg-white text-navy border border-slate-200 hover:border-gold')
        + '">' + esc(ct.label) + '</button>';
    }).join('');

    var filtered = currentServiceFilter === 'all' ? srvs : srvs.filter(function (s) { return s.category === currentServiceFilter; });
    var btnTxt = isHi ? 'अभी पूछताछ करें' : 'Inquire Now';

    document.getElementById('servicesGrid').innerHTML = filtered.map(function (s) {
      var badge = isHi && s.badgeHi ? s.badgeHi : (s.badgeEn || s.category);
      var title = isHi && s.titleHi ? s.titleHi : s.titleEn;
      var desc = isHi && s.descHi ? s.descHi : s.descEn;
      var hls = isHi && Array.isArray(s.highlightsHi) && s.highlightsHi.length ? s.highlightsHi : (s.highlightsEn || []);
      var imgHtml = s.image
        ? '<div class="mb-4 h-36 w-full rounded-2xl overflow-hidden border border-slate-200 bg-ivory"><img src="' + esc(safeUrl(s.image)) + '" alt="' + esc(title) + '" class="w-full h-full object-cover" loading="lazy" /></div>'
        : '';

      return '<div class="bg-white border border-slate-200/90 hover:border-gold rounded-3xl p-6 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">'
        + '<div>' + imgHtml
        + '<div class="flex items-center justify-between gap-2 flex-wrap">'
        + '<span class="inline-block px-3 py-1 rounded-full bg-ivory border border-slate-200 text-[11px] font-extrabold text-teal uppercase tracking-wider">' + esc(badge) + '</span>'
        + (s.rateTag ? '<span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-extrabold text-gold-dark">' + esc(s.rateTag) + '</span>' : '')
        + '</div>'
        + '<h3 class="font-display font-extrabold text-lg sm:text-xl text-navy mt-3">' + esc(title) + '</h3>'
        + '<p class="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">' + esc(desc) + '</p>'
        + '<ul class="mt-4 space-y-1.5 border-t border-slate-100 pt-3">'
        + hls.map(function (h) { return '<li class="flex items-center gap-2 text-xs font-semibold text-navy/85"><span class="w-1.5 h-1.5 rounded-full bg-gold shrink-0"></span><span>' + esc(h) + '</span></li>'; }).join('')
        + '</ul></div>'
        + '<button type="button" data-inq-cat="' + esc(s.category) + '" data-inq-title="' + esc(s.titleEn) + '" class="mt-5 w-full py-2.5 px-4 rounded-xl bg-ivory hover:bg-navy text-navy hover:text-gold border border-slate-200 hover:border-navy font-bold text-xs sm:text-sm transition-colors">'
        + esc(btnTxt) + ' →</button></div>';
    }).join('');
  }

  function updateServiceDropdown(preselect) {
    var catEl = document.getElementById('leadCategory');
    var srvEl = document.getElementById('leadService');
    if (!catEl || !srvEl) return;
    var cat = catEl.value;
    var items = (cms.services || []).filter(function (s) { return s.category === cat; });
    var isHi = currentLang === 'hi';
    srvEl.innerHTML = items.map(function (s) {
      var lbl = isHi && s.titleHi ? (s.titleHi + ' (' + s.titleEn + ')') : s.titleEn;
      return '<option value="' + esc(s.titleEn) + '">' + esc(lbl) + '</option>';
    }).join('');

    if (preselect) {
      var exists = Array.prototype.some.call(srvEl.options, function (opt) { return opt.value === preselect; });
      if (!exists) {
        var extra = document.createElement('option');
        extra.value = preselect;
        extra.textContent = preselect;
        srvEl.appendChild(extra);
      }
      srvEl.value = preselect;
    }
  }

  /* =========================================================================
     ALL 3 CALCULATORS (EMI, SIP WEALTH, TERM COVER)
     ========================================================================= */
  function applyCalculatorConfig() {
    var cfg = cms.calculators || {};
    function setPair(rId, iId, val, minV, maxV) {
      var r = document.getElementById(rId), inp = document.getElementById(iId);
      if (r) { if (minV != null) r.min = minV; if (maxV != null) r.max = maxV; if (val != null) r.value = val; }
      if (inp && val != null) inp.value = val;
    }
    setPair('emiAmountRange', 'emiAmountInput', cfg.emiDefaultAmount || 500000, cfg.emiMinAmount || 50000, cfg.emiMaxAmount || 5000000);
    setPair('emiRateRange', 'emiRateInput', cfg.emiDefaultRate || 10.5, cfg.emiMinRate || 6, cfg.emiMaxRate || 24);
    setPair('emiYearsRange', 'emiYearsInput', cfg.emiDefaultYears || 5, 1, cfg.emiMaxYears || 25);

    setPair('sipAmountRange', 'sipAmountInput', cfg.sipDefaultAmount || 5000, cfg.sipMinAmount || 500, cfg.sipMaxAmount || 100000);
    setPair('sipRateRange', 'sipRateInput', cfg.sipDefaultRate || 12, cfg.sipMinRate || 6, cfg.sipMaxRate || 22);
    setPair('sipYearsRange', 'sipYearsInput', cfg.sipDefaultYears || 10, 1, cfg.sipMaxYears || 30);

    setPair('coverIncomeRange', 'coverIncomeInput', cfg.coverDefaultIncome || 600000, 150000, 5000000);
    setPair('coverAgeRange', 'coverAgeInput', cfg.coverDefaultAge || 30, 18, 60);
    setPair('coverLoanRange', 'coverLoanInput', cfg.coverDefaultLoan || 500000, 0, 5000000);

    calculateEmi();
    calculateSip();
    calculateTermCover();
  }

  function switchCalculator(mode) {
    var map = {
      emi: { btn: document.getElementById('tabEmiBtn'), panel: document.getElementById('emiCalcPanel') },
      sip: { btn: document.getElementById('tabSipBtn'), panel: document.getElementById('sipCalcPanel') },
      cover: { btn: document.getElementById('tabCoverBtn'), panel: document.getElementById('coverCalcPanel') }
    };
    Object.keys(map).forEach(function (k) {
      var act = k === mode;
      map[k].btn.className = act
        ? 'flex-1 min-w-[130px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all bg-navy text-gold shadow-sm'
        : 'flex-1 min-w-[130px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all text-navy hover:text-teal';
      map[k].panel.classList.toggle('hidden', !act);
    });
  }

  function calculateEmi() {
    var P = Math.max(10000, parseFloat(document.getElementById('emiAmountInput').value) || 500000);
    var annualRate = Math.max(1, parseFloat(document.getElementById('emiRateInput').value) || 10.5);
    var years = Math.max(1, parseFloat(document.getElementById('emiYearsInput').value) || 5);
    var r = annualRate / 12 / 100;
    var n = years * 12;
    var emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    var totalPayable = emi * n;
    var totalInterest = totalPayable - P;

    document.getElementById('emiDonutCenter').textContent = formatINR(emi);
    document.getElementById('emiResMonthly').textContent = formatINR(emi);
    document.getElementById('emiResPrincipal').textContent = formatINR(P);
    document.getElementById('emiResInterest').textContent = formatINR(totalInterest);
    document.getElementById('emiResTotal').textContent = formatINR(totalPayable);

    var ratio = totalPayable > 0 ? totalInterest / totalPayable : 0;
    document.getElementById('emiDonutInterest').style.strokeDashoffset = (289 * (1 - ratio)).toFixed(1);
  }

  function calculateSip() {
    var P = Math.max(500, parseFloat(document.getElementById('sipAmountInput').value) || 5000);
    var annualRate = Math.max(1, parseFloat(document.getElementById('sipRateInput').value) || 12);
    var years = Math.max(1, parseFloat(document.getElementById('sipYearsInput').value) || 10);
    var i = annualRate / 12 / 100;
    var n = years * 12;
    var fv = P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    var inv = P * n;
    var gain = fv - inv;

    document.getElementById('sipDonutCenter').textContent = formatCompactINR(fv);
    document.getElementById('sipResInvested').textContent = formatINR(inv);
    document.getElementById('sipResGain').textContent = formatINR(gain);
    document.getElementById('sipResTotal').textContent = formatINR(fv);

    var ratio = fv > 0 ? gain / fv : 0;
    document.getElementById('sipDonutGain').style.strokeDashoffset = (289 * (1 - ratio)).toFixed(1);
  }

  function calculateTermCover() {
    var cfg = cms.calculators || {};
    var income = Math.max(100000, parseFloat(document.getElementById('coverIncomeInput').value) || 600000);
    var age = Math.min(65, Math.max(18, parseInt(document.getElementById('coverAgeInput').value, 10) || 30));
    var loans = Math.max(0, parseFloat(document.getElementById('coverLoanInput').value) || 0);

    var m = Number(cfg.coverMultOver50) || 10;
    if (age <= 30) m = Number(cfg.coverMultUnder30) || 20;
    else if (age <= 40) m = Number(cfg.coverMultUnder40) || 15;
    else if (age <= 50) m = Number(cfg.coverMultUnder50) || 12;

    document.getElementById('coverRecommendedVal').textContent = formatINR(income * m + loans);
    document.getElementById('coverMultiplierText').textContent = currentLang === 'hi' ? (m + 'x वार्षिक आय') : (m + 'x Annual Income');
  }

  /* =========================================================================
     DOCUMENT CHECKLIST & FAQs
     ========================================================================= */
  function renderChecklist() {
    var isHi = currentLang === 'hi';
    var tabs = [
      { id: 'Insurance', label: isHi ? 'बीमा (Insurance)' : 'Insurance' },
      { id: 'Loans', label: isHi ? 'लोन (Loans)' : 'Loans' },
      { id: 'Investments', label: isHi ? 'निवेश (KYC)' : 'Investments (KYC)' }
    ];
    document.getElementById('docChecklistTabs').innerHTML = tabs.map(function (t) {
      var act = currentChecklistCat === t.id;
      return '<button type="button" data-doc-tab="' + t.id + '" class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all '
        + (act ? 'bg-navy text-gold shadow-sm' : 'bg-white text-navy border border-slate-200 hover:border-gold')
        + '">' + esc(t.label) + '</button>';
    }).join('');

    var list = (cms.checklist && cms.checklist[currentChecklistCat]) || [];
    var readyCount = 0;
    document.getElementById('docChecklistItems').innerHTML = list.map(function (item, idx) {
      var key = currentChecklistCat + '_' + idx;
      var checked = !!checkedDocs[key];
      if (checked) readyCount++;
      var lbl = isHi && item.hi ? item.hi : item.en;
      return '<div data-doc-key="' + esc(key) + '" class="flex items-center gap-3.5 p-3.5 rounded-xl border '
        + (checked ? 'bg-emerald-50/60 border-emerald-300' : 'bg-ivory border-slate-200 hover:border-gold')
        + ' cursor-pointer transition-all select-none">'
        + '<span class="w-5 h-5 rounded-md flex items-center justify-center border '
        + (checked ? 'bg-navy border-navy text-gold' : 'bg-white border-slate-300') + ' shrink-0">'
        + (checked ? '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>' : '')
        + '</span><span class="text-xs sm:text-sm font-semibold ' + (checked ? 'text-navy line-through opacity-80' : 'text-navy') + '">' + esc(lbl) + '</span></div>';
    }).join('');

    var total = list.length;
    var pct = total > 0 ? Math.round((readyCount / total) * 100) : 0;
    document.getElementById('docProgressBar').style.width = pct + '%';
    document.getElementById('docProgressText').textContent = isHi
      ? (readyCount + ' / ' + total + ' तैयार (' + pct + '%)')
      : (readyCount + ' / ' + total + ' Ready (' + pct + '%)');
  }

  function renderFaqs() {
    var isHi = currentLang === 'hi';
    document.getElementById('faqList').innerHTML = (cms.faqs || []).map(function (item, idx) {
      var isOpen = openFaqIdx === idx;
      var q = isHi && item.qHi ? item.qHi : item.qEn;
      var a = isHi && item.aHi ? item.aHi : item.aEn;
      return '<div class="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs">'
        + '<button type="button" data-faq-idx="' + idx + '" class="w-full px-5 py-4 text-left flex items-center justify-between gap-4">'
        + '<span class="font-display font-bold text-sm sm:text-base text-navy">' + esc(q) + '</span>'
        + '<span class="text-teal font-extrabold text-xl leading-none shrink-0">' + (isOpen ? '−' : '+') + '</span></button>'
        + (isOpen ? '<div class="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">' + esc(a) + '</div>' : '')
        + '</div>';
    }).join('');
  }

  /* =========================================================================
     DRAGGABLE "ASK AKSA" AI ASSISTANT (Artham Finance Assistant)
     ========================================================================= */
  function appendAiMsg(htmlText, isUser) {
    var box = document.getElementById('askAksaMessages');
    if (!box) return;
    var div = document.createElement('div');
    div.className = isUser ? 'ai-msg-user' : 'ai-msg-bot';
    if (isUser) div.textContent = htmlText;
    else div.innerHTML = htmlText;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function buildAiReply(query) {
    var q = String(query || '').toLowerCase();
    var hi = currentLang === 'hi';
    var waUrl = 'https://wa.me/' + getEnqWa() + '?text=' + encodeURIComponent('Hello ARTHAM (AKS Financial Services)! I asked Aksa and need guidance on: ' + query);

    if (q.indexOf('insur') !== -1 || q.indexOf('lic') !== -1 || q.indexOf('health') !== -1 || q.indexOf('term') !== -1 || q.indexOf('motor') !== -1 || q.indexOf('बीमा') !== -1) {
      return (hi
        ? 'ARTHAM में <strong>LIC, Policybazaar, InsuranceDekho और Turtlemint</strong> के ज़रिए Life, Term, Health व Motor Insurance की तुलना और तुरंत पॉलिसी मिलती है।'
        : 'Compare <strong>Life, Term, Health &amp; Motor Insurance</strong> across LIC, Policybazaar, InsuranceDekho &amp; Turtlemint with lifetime claim support.')
        + '<div class="mt-2 flex flex-wrap gap-1.5">'
        + '<button type="button" data-ai-calc="cover" class="ai-chip-btn">' + (hi ? 'टर्म कवर कैलकुलेटर' : 'Term Cover Calculator') + '</button>'
        + '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">WhatsApp Quote →</a></div>';
    }
    if (q.indexOf('loan') !== -1 || q.indexOf('emi') !== -1 || q.indexOf('mudra') !== -1 || q.indexOf('home') !== -1 || q.indexOf('लोन') !== -1) {
      return (hi
        ? 'हम <strong>Personal (10.5% से), Home (8.5% से) और Business/MSME/Mudra Loan</strong> में आसान डॉक्यूमेंटेशन व EMI प्लानिंग में मदद करते हैं।'
        : 'We assist with <strong>Personal (from 10.5% p.a.), Home (from 8.5% p.a.) &amp; Business/Mudra Loans</strong> with transparent EMI planning.')
        + '<div class="mt-2 flex flex-wrap gap-1.5">'
        + '<button type="button" data-ai-calc="emi" class="ai-chip-btn">' + (hi ? 'EMI कैलकुलेटर खोलें' : 'Open EMI Calculator') + '</button>'
        + '<button type="button" data-ai-jump="#contact" class="ai-chip-btn">' + (hi ? 'लोन बुक करें' : 'Book Consultation') + '</button></div>';
    }
    if (q.indexOf('sip') !== -1 || q.indexOf('mutual') !== -1 || q.indexOf('invest') !== -1 || q.indexOf('wealth') !== -1 || q.indexOf('tax') !== -1 || q.indexOf('निवेश') !== -1) {
      return (hi
        ? '<strong>NJ Wealth और Wealthy</strong> के साथ ₹500/माह से म्यूचुअल फंड SIP, Tax-Saving ELSS (80C) और Child Education प्लान शुरू करें।'
        : 'Start disciplined <strong>Mutual Fund SIPs from ₹500/month</strong>, Tax-Saving ELSS (Sec 80C) &amp; Retirement plans via NJ Wealth &amp; Wealthy.')
        + '<div class="mt-2 flex flex-wrap gap-1.5">'
        + '<button type="button" data-ai-calc="sip" class="ai-chip-btn">' + (hi ? 'SIP कैलकुलेटर खोलें' : 'SIP Wealth Calculator') + '</button>'
        + '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">' + (hi ? 'SIP शुरू करें' : 'Start SIP →') + '</a></div>';
    }
    if (q.indexOf('claim') !== -1 || q.indexOf('renew') !== -1 || q.indexOf('doc') !== -1 || q.indexOf('क्लेम') !== -1 || q.indexOf('दस्तावेज़') !== -1) {
      return (hi
        ? 'हमारा क्लेम और रिन्यूअल डेस्क पुरानी LIC/हेल्थ/मोटर पॉलिसी में भी मदद करता है। ज़रूरी कागज़ात के लिए चेकलिस्ट देखें:'
        : 'Our priority desk helps with hospitalization claims, motor claims &amp; LIC/Health renewals even for older policies.')
        + '<div class="mt-2 flex flex-wrap gap-1.5">'
        + '<button type="button" data-ai-jump="#checklist" class="ai-chip-btn">' + (hi ? 'दस्तावेज़ सूची देखें' : 'Document Checklist') + '</button>'
        + '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">Claim Support →</a></div>';
    }
    if (q.indexOf('contact') !== -1 || q.indexOf('call') !== -1 || q.indexOf('whatsapp') !== -1 || q.indexOf('email') !== -1 || q.indexOf('time') !== -1 || q.indexOf('संपर्क') !== -1) {
      return (hi
        ? 'ARTHAM <strong>24×7 ऑनलाइन</strong> उपलब्ध है (रीवा और पूरे भारत में)।<br>'
        : 'ARTHAM is available <strong>24×7 Online</strong> across Rewa &amp; All India.<br>')
        + '📞 WhatsApp/Call: <strong>' + esc((cms.contact && cms.contact.enquiryDisplay) || '+91 78048 72610') + '</strong> (Calls: 10 AM – 6 PM Mon–Sat)<br>'
        + '✉️ Email: <strong>' + esc(getEmail()) + '</strong>'
        + '<div class="mt-2"><a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">1-Tap WhatsApp →</a></div>';
    }
    return (hi
      ? 'मैं <strong>बीमा (Insurance)</strong>, <strong>लोन EMI</strong>, <strong>म्यूचुअल फंड SIP</strong> और <strong>क्लेम सपोर्ट</strong> में आपकी मदद कर सकती हूँ:'
      : 'I can help you with <strong>Insurance Quotes</strong>, <strong>Loan EMI</strong>, <strong>Mutual Fund SIPs</strong>, or <strong>Claim Support</strong>:')
      + '<div class="mt-2 flex flex-wrap gap-1.5">'
      + '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">1-Tap WhatsApp →</a>'
      + '<button type="button" data-ai-jump="#contact" class="ai-chip-btn">' + (hi ? 'फ्री सलाह बुक करें' : 'Free Consultation') + '</button></div>';
  }

  function renderAssistant() {
    var a = cms.assistant || {};
    var fab = document.getElementById('askAksaFab');
    var panel = document.getElementById('askAksaPanel');
    if (!fab || !panel) return;

    if (a.enabled === false) {
      fab.style.display = 'none';
      panel.classList.remove('open');
      return;
    }
    fab.style.display = 'inline-flex';

    var name = a.name || 'Ask Aksa';
    document.getElementById('askAksaFabName').textContent = name;
    document.getElementById('askAksaTitle').textContent = name;
    document.getElementById('askAksaSub').textContent = a.subtitle || 'AKS EMPIRE • Artham Finance Assistant';

    var box = document.getElementById('askAksaMessages');
    var greet = currentLang === 'hi'
      ? (a.greetingHi || DEFAULT_CMS.assistant.greetingHi)
      : (a.greetingEn || DEFAULT_CMS.assistant.greetingEn);
    box.innerHTML = '<div class="ai-msg-bot">' + esc(greet) + '</div>';

    var inpEl = document.getElementById('askAksaInput');
    if (inpEl) {
      inpEl.placeholder = currentLang === 'hi'
        ? 'बीमा, लोन EMI या SIP के बारे में पूछें...'
        : 'Ask about Insurance, Loan EMI, SIP...';
    }

    var chips = currentLang === 'hi'
      ? [
          { label: 'बीमा कोटेशन', q: 'Insurance' },
          { label: 'लोन EMI कैलकुलेटर', q: 'Loan EMI' },
          { label: 'SIP निवेश (₹500+)', q: 'SIP Investment' },
          { label: '1-टैप WhatsApp', wa: true }
        ]
      : [
          { label: 'Insurance Quotes', q: 'Insurance' },
          { label: 'Loan EMI Help', q: 'Loan EMI' },
          { label: 'Start SIP (₹500+)', q: 'SIP Investment' },
          { label: '1-Tap WhatsApp', wa: true }
        ];

    var waDirect = 'https://wa.me/' + getEnqWa() + '?text=' + encodeURIComponent('Hello ARTHAM (AKS Financial Services)! I would like a free consultation.');
    document.getElementById('askAksaChips').innerHTML = chips.map(function (ch) {
      if (ch.wa) {
        return '<a href="' + esc(waDirect) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn" style="border-color:rgba(34,197,94,0.5);background:rgba(34,197,94,0.16);color:#86efac;">' + esc(ch.label) + '</a>';
      }
      return '<button type="button" class="ai-chip-btn" data-ai-prompt="' + esc(ch.q) + '">' + esc(ch.label) + '</button>';
    }).join('');
  }

  function initDraggableAssistant() {
    var fab = document.getElementById('askAksaFab');
    var panel = document.getElementById('askAksaPanel');
    var closeBtn = document.getElementById('askAksaClose');
    var input = document.getElementById('askAksaInput');
    var sendBtn = document.getElementById('askAksaSend');
    if (!fab || !panel) return;

    var dragging = false, moved = false, activePointerId = null;
    var startX = 0, startY = 0, origLeft = 0, origTop = 0;

    function clampFabToViewport() {
      if (fab.style.left === '' || fab.style.top === '') return;
      var maxX = Math.max(8, window.innerWidth - fab.offsetWidth - 8);
      var maxY = Math.max(8, window.innerHeight - fab.offsetHeight - 8);
      var curX = parseFloat(fab.style.left) || 8;
      var curY = parseFloat(fab.style.top) || 8;
      fab.style.left = Math.max(8, Math.min(maxX, curX)) + 'px';
      fab.style.top = Math.max(8, Math.min(maxY, curY)) + 'px';
    }

    function beginDrag(cx, cy) {
      var rect = fab.getBoundingClientRect();
      dragging = true;
      moved = false;
      startX = cx;
      startY = cy;
      origLeft = rect.left;
      origTop = rect.top;
    }

    function moveDrag(cx, cy) {
      if (!dragging) return;
      var dx = cx - startX;
      var dy = cy - startY;
      if (!moved && Math.sqrt(dx * dx + dy * dy) > 6) {
        moved = true;
        fab.classList.add('is-dragging');
        fab.style.right = 'auto';
        fab.style.bottom = 'auto';
      }
      if (!moved) return;
      var maxX = Math.max(8, window.innerWidth - fab.offsetWidth - 8);
      var maxY = Math.max(8, window.innerHeight - fab.offsetHeight - 8);
      fab.style.left = Math.max(8, Math.min(maxX, origLeft + dx)) + 'px';
      fab.style.top = Math.max(8, Math.min(maxY, origTop + dy)) + 'px';
    }

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      activePointerId = null;
      fab.classList.remove('is-dragging');
      if (!moved) panel.classList.toggle('open');
    }

    if (window.PointerEvent) {
      fab.addEventListener('pointerdown', function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        activePointerId = e.pointerId;
        try { fab.setPointerCapture(e.pointerId); } catch (err) {}
        beginDrag(e.clientX, e.clientY);
      });
      fab.addEventListener('pointermove', function (e) {
        if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        moveDrag(e.clientX, e.clientY);
      });
      fab.addEventListener('pointerup', function (e) {
        if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        try { fab.releasePointerCapture(e.pointerId); } catch (err) {}
        endDrag();
      });
      fab.addEventListener('pointercancel', function () {
        dragging = false;
        activePointerId = null;
        fab.classList.remove('is-dragging');
      });
    } else {
      var lastTouchTs = 0;
      fab.addEventListener('touchstart', function (e) {
        lastTouchTs = Date.now();
        if (e.touches && e.touches[0]) beginDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      window.addEventListener('touchmove', function (e) {
        if (dragging && e.touches && e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      window.addEventListener('touchend', function () {
        lastTouchTs = Date.now();
        endDrag();
      });
      fab.addEventListener('mousedown', function (e) {
        if (Date.now() - lastTouchTs < 600) return;
        beginDrag(e.clientX, e.clientY);
      });
      window.addEventListener('mousemove', function (e) { moveDrag(e.clientX, e.clientY); });
      window.addEventListener('mouseup', function () {
        if (Date.now() - lastTouchTs < 600) return;
        endDrag();
      });
    }

    window.addEventListener('resize', clampFabToViewport);

    fab.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        panel.classList.toggle('open');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) {
        panel.classList.remove('open');
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', function () { panel.classList.remove('open'); });

    function submitAiText(text) {
      var clean = String(text || '').trim();
      if (!clean) return;
      appendAiMsg(clean, true);
      setTimeout(function () { appendAiMsg(buildAiReply(clean), false); }, 180);
    }

    if (sendBtn && input) {
      sendBtn.addEventListener('click', function () {
        var v = input.value;
        input.value = '';
        submitAiText(v);
      });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          var v = input.value;
          input.value = '';
          submitAiText(v);
        }
      });
    }

    document.getElementById('askAksaChips').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-ai-prompt]');
      if (!btn) return;
      submitAiText(btn.dataset.aiPrompt);
    });

    document.getElementById('askAksaMessages').addEventListener('click', function (e) {
      var calcBtn = e.target.closest('[data-ai-calc]');
      if (calcBtn) {
        panel.classList.remove('open');
        switchCalculator(calcBtn.dataset.aiCalc);
        var calcSec = document.getElementById('calculators');
        if (calcSec) calcSec.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      var jmp = e.target.closest('[data-ai-jump]');
      if (jmp) {
        panel.classList.remove('open');
        var target = document.querySelector(jmp.dataset.aiJump);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    document.getElementById('langLabel').textContent = currentLang === 'en' ? 'हिंदी' : 'English';
    var dict = STATIC_I18N[currentLang] || STATIC_I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k]) el.innerHTML = dict[k];
    });
    renderBrandAndLayout();
    renderServicesSection();
    renderChecklist();
    renderFaqs();
    updateServiceDropdown();
    calculateTermCover();
    renderAssistant();
  }

  function showFormFeedback(msg, isErr) {
    var box = document.getElementById('formFeedback');
    box.textContent = msg;
    box.className = isErr
      ? 'rounded-xl p-4 text-xs sm:text-sm font-semibold bg-red-50 text-red-700 border border-red-200'
      : 'rounded-xl p-4 text-xs sm:text-sm font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200';
    box.classList.remove('hidden');
  }

  /* =========================================================================
     CMS LOADER — JSON Fallback + Firestore Priority Lock
     ========================================================================= */
  function loadCmsData() {
    var localObj = null;
    try {
      var raw = localStorage.getItem(CMS_STORAGE_KEY);
      if (raw) { localObj = mergeCms(JSON.parse(raw)); cms = localObj; }
    } catch (e) {}

    applyLanguage();
    applyCalculatorConfig();

    if (typeof fetch === 'function') {
      fetch('artham-data.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || firestoreLocked) return;
          var lts = localObj && localObj.updatedAt ? Number(localObj.updatedAt) : 0;
          var fts = j.updatedAt ? Number(j.updatedAt) : 0;
          if (!localObj || fts >= lts) {
            cms = mergeCms(j);
            applyLanguage();
            applyCalculatorConfig();
          }
        }).catch(function () {});
    }

    if (hasFirebase()) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(window.ARTHAM_FIREBASE_CONFIG);
        firebase.firestore().collection('siteContent').doc('artham').get().then(function (doc) {
          if (doc.exists && doc.data()) {
            firestoreLocked = true;
            cms = mergeCms(doc.data());
            try { localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cms)); } catch (e) {}
            applyLanguage();
            applyCalculatorConfig();
          }
        }).catch(function () {});
      } catch (e) {}
    }
  }

  /* =========================================================================
     EVENT LISTENERS
     ========================================================================= */
  function bindSliderPair(rId, iId, cb) {
    var r = document.getElementById(rId), inp = document.getElementById(iId);
    if (!r || !inp) return;
    r.addEventListener('input', function () { inp.value = r.value; cb(); });
    inp.addEventListener('input', function () {
      var v = parseFloat(inp.value);
      if (!isNaN(v)) {
        var minV = parseFloat(r.min), maxV = parseFloat(r.max);
        r.value = Math.max(minV, Math.min(maxV, v));
      }
      cb();
    });
  }

  function showShareCopied() {
    var fb = document.getElementById('shareFeedback');
    if (!fb) return;
    fb.textContent = currentLang === 'hi'
      ? 'लिंक कॉपी हो गया है! अब आप इसे शेयर कर सकते हैं।'
      : 'Brand details copied! You can paste and share anywhere.';
    fb.classList.remove('hidden');
    setTimeout(function () { fb.classList.add('hidden'); }, 3200);
  }

  function bindEvents() {
    var mobMenu = document.getElementById('mobileMenu');
    document.getElementById('mobileMenuBtn').addEventListener('click', function () { mobMenu.classList.toggle('hidden'); });
    mobMenu.addEventListener('click', function (e) { if (e.target.closest('.mob-nav-link')) mobMenu.classList.add('hidden'); });
    document.getElementById('langToggleBtn').addEventListener('click', function () {
      currentLang = currentLang === 'en' ? 'hi' : 'en';
      applyLanguage();
    });

    /* Share Artham */
    document.getElementById('shareArthamBtn').addEventListener('click', function () {
      var c = cms.contact || {};
      var txt = 'ARTHAM — Insurance • Loans • Investments | AKS Financial Services (' + (c.location || 'Rewa & All India') + '). WhatsApp: ' + (c.enquiryDisplay || '+91 78048 72610');
      if (navigator.share) {
        navigator.share({ title: 'ARTHAM — AKS Financial Services', text: txt, url: window.location.href }).catch(function () {});
        return;
      }
      var copyPayload = txt + ' ' + window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyPayload).then(showShareCopied).catch(function () {});
        return;
      }
      var ta = document.createElement('textarea');
      ta.value = copyPayload;
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showShareCopied(); } catch (e) {}
      document.body.removeChild(ta);
    });

    /* Hero pillars & Service filters */
    document.getElementById('heroPillarsGrid').addEventListener('click', function (e) {
      var a = e.target.closest('[data-pillar-cat]');
      if (a) { currentServiceFilter = a.dataset.pillarCat; renderServicesSection(); }
    });
    document.getElementById('serviceFilterTabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (b) { currentServiceFilter = b.dataset.filter; renderServicesSection(); }
    });
    document.getElementById('servicesGrid').addEventListener('click', function (e) {
      var b = e.target.closest('[data-inq-cat]');
      if (!b) return;
      document.getElementById('leadCategory').value = b.dataset.inqCat;
      updateServiceDropdown(b.dataset.inqTitle);
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });

    /* Calculators */
    document.querySelectorAll('[data-calc-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () { switchCalculator(btn.dataset.calcTab); });
    });
    bindSliderPair('emiAmountRange', 'emiAmountInput', calculateEmi);
    bindSliderPair('emiRateRange', 'emiRateInput', calculateEmi);
    bindSliderPair('emiYearsRange', 'emiYearsInput', calculateEmi);
    bindSliderPair('sipAmountRange', 'sipAmountInput', calculateSip);
    bindSliderPair('sipRateRange', 'sipRateInput', calculateSip);
    bindSliderPair('sipYearsRange', 'sipYearsInput', calculateSip);
    bindSliderPair('coverIncomeRange', 'coverIncomeInput', calculateTermCover);
    bindSliderPair('coverAgeRange', 'coverAgeInput', calculateTermCover);
    bindSliderPair('coverLoanRange', 'coverLoanInput', calculateTermCover);

    document.getElementById('applyLoanCalcBtn').addEventListener('click', function () {
      var amt = document.getElementById('emiAmountInput').value;
      var yrs = document.getElementById('emiYearsInput').value;
      var emi = document.getElementById('emiResMonthly').textContent;
      document.getElementById('leadCategory').value = 'Loans';
      updateServiceDropdown();
      document.getElementById('leadAmount').value = formatINR(amt) + ' (' + yrs + ' Yrs | Est. EMI ' + emi + ')';
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('startSipWaBtn').addEventListener('click', function () {
      var m = formatINR(document.getElementById('sipAmountInput').value);
      var y = document.getElementById('sipYearsInput').value;
      var c = document.getElementById('sipResTotal').textContent;
      window.open('https://wa.me/' + getEnqWa() + '?text=' + encodeURIComponent('Hello ARTHAM (AKS Financial Services), I want to start a Monthly SIP of ' + m + ' for ' + y + ' years (Est. Corpus: ' + c + '). Please guide me.'), '_blank', 'noopener,noreferrer');
    });
    document.getElementById('getTermQuoteWaBtn').addEventListener('click', function () {
      var cov = document.getElementById('coverRecommendedVal').textContent;
      var age = document.getElementById('coverAgeInput').value;
      window.open('https://wa.me/' + getEnqWa() + '?text=' + encodeURIComponent('Hello ARTHAM (AKS Financial Services), I calculated an ideal Term Insurance cover of ' + cov + ' (Age: ' + age + ' yrs). Please share best quotes from LIC, Policybazaar & Turtlemint.'), '_blank', 'noopener,noreferrer');
    });

    /* Checklist & FAQs */
    document.getElementById('docChecklistTabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-doc-tab]');
      if (b) { currentChecklistCat = b.dataset.docTab; renderChecklist(); }
    });
    document.getElementById('docChecklistItems').addEventListener('click', function (e) {
      var row = e.target.closest('[data-doc-key]');
      if (row) { checkedDocs[row.dataset.docKey] = !checkedDocs[row.dataset.docKey]; renderChecklist(); }
    });
    document.getElementById('faqList').addEventListener('click', function (e) {
      var b = e.target.closest('[data-faq-idx]');
      if (b) {
        var idx = Number(b.dataset.faqIdx);
        openFaqIdx = openFaqIdx === idx ? -1 : idx;
        renderFaqs();
      }
    });

    /* Consultation Form */
    document.getElementById('leadCategory').addEventListener('change', function () { updateServiceDropdown(); });
    document.getElementById('consultationForm').addEventListener('submit', function (e) { e.preventDefault(); });
    document.getElementById('btnWaSubmit').addEventListener('click', function () {
      var name = document.getElementById('leadName').value.trim();
      var phone = document.getElementById('leadPhone').value.trim();
      var cat = document.getElementById('leadCategory').value;
      var srv = document.getElementById('leadService').value;
      var amt = document.getElementById('leadAmount').value.trim() || 'Not specified';
      var notes = document.getElementById('leadNotes').value.trim() || 'None';
      if (!name || !phone) {
        showFormFeedback(currentLang === 'hi' ? 'कृपया अपना पूरा नाम और मोबाइल नंबर दर्ज करें।' : 'Please enter your Full Name and Mobile Number to proceed.', true);
        return;
      }
      if (phone.replace(/\D/g, '').length < 10) {
        showFormFeedback(currentLang === 'hi' ? 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।' : 'Please enter a valid 10-digit Mobile Number.', true);
        return;
      }
      showFormFeedback(currentLang === 'hi' ? 'आपका अनुरोध तैयार है! WhatsApp चैट खुल रही है...' : 'Consultation request generated! Opening WhatsApp chat...', false);
      var msg = [
        '*New Consultation Request — ARTHAM*',
        '_(AKS Financial Services • An AKS EMPIRE Venture)_',
        '',
        '*Name:* ' + name,
        '*Mobile:* ' + phone,
        '*Category:* ' + cat,
        '*Service:* ' + srv,
        '*Est. Amount:* ' + amt,
        '*Notes:* ' + notes
      ].join('\n');
      window.open('https://wa.me/' + getEnqWa() + '?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
    });

    document.getElementById('btnCallbackSubmit').addEventListener('click', function () {
      var name = document.getElementById('leadName').value.trim();
      var phone = document.getElementById('leadPhone').value.trim();
      var srv = document.getElementById('leadService').value;
      var disp = (cms.contact && cms.contact.enquiryDisplay) || '+91 78048 72610';
      if (!name || !phone) {
        showFormFeedback(currentLang === 'hi' ? 'कॉलबैक के लिए कृपया अपना नाम और मोबाइल नंबर दर्ज करें।' : 'Please enter your Full Name and Mobile Number for a callback.', true);
        return;
      }
      if (phone.replace(/\D/g, '').length < 10) {
        showFormFeedback(currentLang === 'hi' ? 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।' : 'Please enter a valid 10-digit Mobile Number.', true);
        return;
      }
      showFormFeedback(
        currentLang === 'hi'
          ? ('धन्यवाद ' + name + '! ' + srv + ' के लिए हमारी टीम शीघ्र ही ' + phone + ' पर संपर्क करेगी। आप सीधे ' + disp + ' पर व्हाट्सएप भी कर सकते हैं।')
          : ('Thank you, ' + name + '! Our advisory desk has noted your callback request for ' + srv + ' on ' + phone + '. You can also message us directly on ' + disp + '.'),
        false
      );
    });
  }

  function init() {
    bindEvents();
    initDraggableAssistant();
    loadCmsData();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
