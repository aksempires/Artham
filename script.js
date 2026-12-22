/* ARTHAM — Insurance • Loans • Investments | Complete Dynamic Engine (v1) */
(function () {
  'use strict';

  var CMS_STORAGE_KEY = 'artham_cms_data_v1';
  var DEFAULT_CMS = {"updatedAt": 0, "brand": {"name": "ARTHAM", "taglineLine1": "INSURANCE • LOANS", "taglineLine2": "• INVESTMENTS", "taglineFull": "INSURANCE • LOANS • INVESTMENTS", "logo": "", "parentUnit": "AKS FINANCIAL SERVICES", "parentVenture": "An AKS EMPIRE Venture", "officeHoursPillEn": "Open at 10:00 AM", "officeHoursPillHi": "सुबह 10:00 बजे खुलता है", "heroBadgeEn": "AKS FINANCIAL SERVICES • Wealth & Protection Hub", "heroBadgeHi": "AKS फाइनेंशियल सर्विसेज • सुरक्षा और समृद्धि केंद्र", "heroTitleEn1": "Smart Wealth, One", "heroTitleEnHighlight": "Trusted Destination", "heroSubtitleEn": "Fast, reliable Life, Health & Motor Insurance, Personal, Home & Business Loans, and Mutual Funds & SIP Investments in Govindgarh & Rewa.", "heroTitleHi1": "स्मार्ट वेल्थ, एक", "heroTitleHiHighlight": "भरोसेमंद मंज़िल", "heroSubtitleHi": "गोविंदगढ़ और रीवा में जीवन, स्वास्थ्य और वाहन बीमा, पर्सनल, होम और बिज़नेस लोन, तथा म्यूचुअल फंड और SIP निवेश के लिए विश्वसनीय सलाह।", "heroCardKickerEn": "360° Financial Ecosystem", "heroCardTitleEn": "Why Families Choose ARTHAM", "heroPoints": [{"num": "01", "titleEn": "Trusted Multi-Platform Network", "titleHi": "विश्वसनीय मल्टी-प्लेटफॉर्म नेटवर्क", "descEn": "Powered by LIC, Policybazaar, InsuranceDekho & Turtlemint for Insurance, and NJ Wealth & Wealthy for Mutual Funds.", "descHi": "बीमा के लिए LIC, Policybazaar, InsuranceDekho व Turtlemint, और म्यूचुअल फंड के लिए NJ Wealth व Wealthy का साथ।"}, {"num": "02", "titleEn": "End-to-End Claim & Documentation Support", "titleHi": "क्लेम और दस्तावेज़ में संपूर्ण सहायता", "descEn": "Local personal assistance in Govindgarh & Rewa from policy issuance to claim settlement.", "descHi": "गोविंदगढ़ और रीवा में पॉलिसी लेने से लेकर क्लेम सेटलमेंट तक व्यक्तिगत सहयोग।"}, {"num": "03", "titleEn": "Backed by AKS EMPIRE", "titleHi": "AKS EMPIRE का भरोसा", "descEn": "Transparent processes, zero hidden charges, and long-term relationship commitment.", "descHi": "पारदर्शी प्रक्रिया, कोई छिपा हुआ शुल्क नहीं, और दीर्घकालिक रिश्तों की प्रतिबद्धता।"}], "pillars": [{"category": "Insurance", "tagEn": "Pillar 01 • Insurance", "tagHi": "स्तंभ 01 • बीमा", "titleEn": "Protection First", "titleHi": "सुरक्षा सर्वोपरि"}, {"category": "Loans", "tagEn": "Pillar 02 • Loans", "tagHi": "स्तंभ 02 • लोन", "titleEn": "Accessible Credit", "titleHi": "सुगम ऋण सुविधा"}, {"category": "Investments", "tagEn": "Pillar 03 • Investments", "tagHi": "स्तंभ 03 • निवेश", "titleEn": "Disciplined Growth", "titleHi": "नियमित धन वृद्धि"}]}, "menu": [{"label": "Services", "labelHi": "सेवाएं", "href": "#services", "visible": true}, {"label": "Calculators", "labelHi": "कैलकुलेटर", "href": "#calculators", "visible": true}, {"label": "Checklist", "labelHi": "दस्तावेज़ सूची", "href": "#checklist", "visible": true}, {"label": "Our Units", "labelHi": "हमारी इकाइयां", "href": "#our-units", "visible": true}, {"label": "Contact", "labelHi": "संपर्क करें", "href": "#contact", "visible": true}], "services": [{"id": "life-ins", "category": "Insurance", "badgeEn": "Insurance • Protection", "badgeHi": "बीमा • सुरक्षा", "titleEn": "Life & Term Insurance", "titleHi": "जीवन और टर्म बीमा", "descEn": "High-cover pure term plans & LIC policies via LIC, Policybazaar, InsuranceDekho & Turtlemint to secure your family’s future.", "descHi": "LIC, Policybazaar, InsuranceDekho और Turtlemint के माध्यम से उच्च कवर वाले टर्म प्लान और जीवन बीमा योजनाएं।", "highlightsEn": ["LIC, Policybazaar & Turtlemint", "High Claim Settlement Ratio"], "highlightsHi": ["LIC, Policybazaar व Turtlemint", "उच्च क्लेम सेटलमेंट अनुपात"], "rateTag": "Starts ₹500/mo", "image": ""}, {"id": "health-ins", "category": "Insurance", "badgeEn": "Insurance • Healthcare", "badgeHi": "बीमा • स्वास्थ्य", "titleEn": "Health & Mediclaim Cover", "titleHi": "हेल्थ और मेडिक्लेम बीमा", "descEn": "Compare & buy best family floater health policies via Policybazaar, InsuranceDekho & Turtlemint with cashless hospital care.", "descHi": "Policybazaar, InsuranceDekho और Turtlemint से तुलना करके सर्वश्रेष्ठ कैशलेस फैमिली हेल्थ कवर चुनें।", "highlightsEn": ["Policybazaar & InsuranceDekho", "Cashless Hospitalization & 80D"], "highlightsHi": ["Policybazaar व InsuranceDekho", "कैशलेस इलाज व धारा 80D बचत"], "rateTag": "Cashless Cover", "image": ""}, {"id": "motor-ins", "category": "Insurance", "badgeEn": "Insurance • Vehicles", "badgeHi": "बीमा • वाहन", "titleEn": "Motor & Commercial Insurance", "titleHi": "मोटर और कमर्शियल वाहन बीमा", "descEn": "Instant two-wheeler, car, tractor & commercial vehicle quotes through Turtlemint, InsuranceDekho & Policybazaar.", "descHi": "Turtlemint, InsuranceDekho और Policybazaar के ज़रिए बाइक, कार, ट्रैक्टर और कमर्शियल वाहनों का तुरंत बीमा।", "highlightsEn": ["Turtlemint & InsuranceDekho", "Instant Policy & Claim Support"], "highlightsHi": ["Turtlemint व InsuranceDekho", "तुरंत पॉलिसी व क्लेम सहायता"], "rateTag": "Instant Policy", "image": ""}, {"id": "personal-loan", "category": "Loans", "badgeEn": "Loans • Quick Credit", "badgeHi": "लोन • त्वरित ऋण", "titleEn": "Personal & Emergency Loans", "titleHi": "पर्सनल और इमरजेंसी लोन", "descEn": "Collateral-free personal loans for salaried and self-employed individuals with minimal paperwork and fast disbursal.", "descHi": "नौकरीपेशा और स्वरोजगार व्यक्तियों के लिए कम दस्तावेज़ों और तेज़ अप्रूवल के साथ पर्सनल लोन।", "highlightsEn": ["Flexible 1–5 Year Tenure", "Transparent Processing"], "highlightsHi": ["1 से 5 वर्ष तक आसान किस्तें", "पारदर्शी प्रोसेसिंग"], "rateTag": "From 10.5% p.a.", "image": ""}, {"id": "home-loan", "category": "Loans", "badgeEn": "Loans • Property", "badgeHi": "लोन • आवास", "titleEn": "Home & Property Loans", "titleHi": "होम और प्रॉपर्टी लोन", "descEn": "Affordable housing loans for home purchase, plot construction, or balance transfer at competitive interest rates.", "descHi": "नया घर खरीदने, निर्माण कराने या बैलेंस ट्रांसफर के लिए आकर्षक ब्याज दरों पर होम लोन।", "highlightsEn": ["Long Tenure up to 25 Yrs", "PMAY & Balance Transfer Help"], "highlightsHi": ["25 वर्ष तक लंबी अवधि", "बैलेंस ट्रांसफर सुविधा"], "rateTag": "From 8.5% p.a.", "image": ""}, {"id": "business-loan", "category": "Loans", "badgeEn": "Loans • MSME & Trade", "badgeHi": "लोन • व्यापार", "titleEn": "Business, MSME & Mudra Loans", "titleHi": "बिज़नेस, MSME और मुद्रा लोन", "descEn": "Working capital, shop expansion, machinery, and Mudra loans tailored for local traders and entrepreneurs.", "descHi": "दुकान विस्तार, वर्किंग कैपिटल, मशीनरी और व्यापारियों के लिए विशेष MSME व मुद्रा लोन सहायता।", "highlightsEn": ["Shop & Udyam Registration Help", "Quick Sanction Support"], "highlightsHi": ["उद्यम रजिस्ट्रेशन सहायता", "तेज़ लोन स्वीकृति"], "rateTag": "Quick MSME Credit", "image": ""}, {"id": "mutual-funds", "category": "Investments", "badgeEn": "Investments • Wealth", "badgeHi": "निवेश • वेल्थ", "titleEn": "Mutual Funds & Monthly SIP", "titleHi": "म्यूचुअल फंड और मासिक SIP", "descEn": "Build long-term wealth with disciplined monthly SIPs starting from ₹500 powered by NJ Wealth & Wealthy platforms.", "descHi": "NJ Wealth और Wealthy प्लेटफॉर्म के साथ ₹500 प्रति माह से टॉप इक्विटी और हाइब्रिड म्यूचुअल फंड में नियमित SIP शुरू करें।", "highlightsEn": ["Powered by NJ Wealth & Wealthy", "Start with ₹500/month"], "highlightsHi": ["NJ Wealth और Wealthy प्लेटफॉर्म", "₹500/माह से शुरुआत"], "rateTag": "SIP From ₹500", "image": ""}, {"id": "tax-retirement", "category": "Investments", "badgeEn": "Investments • Tax & Pension", "badgeHi": "निवेश • टैक्स व पेंशन", "titleEn": "Tax-Saving ELSS & Retirement", "titleHi": "टैक्स सेविंग ELSS और रिटायरमेंट", "descEn": "Save taxes under Section 80C and plan retirement portfolios seamlessly through NJ Wealth, Wealthy & LIC pension plans.", "descHi": "NJ Wealth, Wealthy और LIC पेंशन प्लान के माध्यम से धारा 80C के तहत टैक्स बचाएं और रिटायरमेंट फंड बनाएं।", "highlightsEn": ["NJ Wealth, Wealthy & LIC", "Shortest 3-Yr Lock-in (ELSS)"], "highlightsHi": ["NJ Wealth, Wealthy व LIC", "सबसे कम 3 वर्ष लॉक-इन"], "rateTag": "Sec 80C Tax Save", "image": ""}, {"id": "child-fd", "category": "Investments", "badgeEn": "Investments • Family Goals", "badgeHi": "निवेश • पारिवारिक लक्ष्य", "titleEn": "Child Education & Guaranteed Plans", "titleHi": "चाइल्ड एजुकेशन और गारंटीड प्लान", "descEn": "Dedicated milestone funds for children’s education & marriage combining LIC guaranteed plans with NJ Wealth & Wealthy SIPs.", "descHi": "LIC गारंटीड प्लान और NJ Wealth व Wealthy SIP के साथ बच्चों की उच्च शिक्षा और विवाह के लिए सुरक्षित लक्ष्य फंड।", "highlightsEn": ["LIC + NJ Wealth & Wealthy", "Milestone Payout Planning"], "highlightsHi": ["LIC + NJ Wealth व Wealthy", "लक्ष्य आधारित भुगतान"], "rateTag": "Goal Planning", "image": ""}], "partners": {"insurance": ["LIC of India", "Policybazaar", "InsuranceDekho", "Turtlemint"], "investments": ["NJ Wealth", "Wealthy", "All Leading AMCs & SIPs"]}, "steps": [{"num": "01", "color": "navy", "titleEn": "Free Need Analysis", "titleHi": "निःशुल्क आवश्यकता विश्लेषण", "descEn": "Compare top plans across LIC, Policybazaar, NJ Wealth & leading banks.", "descHi": "LIC, Policybazaar, NJ Wealth और प्रमुख बैंकों की योजनाओं की तुलना करें।"}, {"num": "02", "color": "teal", "titleEn": "Doorstep / Paperless KYC", "titleHi": "डोरस्टेप / पेपरलेस KYC", "descEn": "Fast digital onboarding & local documentation help in Govindgarh & Rewa.", "descHi": "गोविंदगढ़ और रीवा में तेज़ डिजिटल ऑनबोर्डिंग और दस्तावेज़ सहायता।"}, {"num": "03", "color": "gold", "titleEn": "Lifetime Claim & SIP Support", "titleHi": "आजीवन क्लेम और SIP सपोर्ट", "descEn": "Dedicated WhatsApp assistance for claims, renewals & portfolio reviews.", "descHi": "क्लेम, रिन्यूअल और पोर्टफोलियो समीक्षा के लिए समर्पित व्हाट्सएप सहायता।"}], "calculators": {"emiDefaultAmount": 500000, "emiMinAmount": 50000, "emiMaxAmount": 5000000, "emiDefaultRate": 10.5, "emiMinRate": 6, "emiMaxRate": 24, "emiDefaultYears": 5, "emiMaxYears": 25, "sipDefaultAmount": 5000, "sipMinAmount": 500, "sipMaxAmount": 100000, "sipDefaultRate": 12, "sipMinRate": 6, "sipMaxRate": 22, "sipDefaultYears": 10, "sipMaxYears": 30, "coverDefaultIncome": 600000, "coverDefaultAge": 30, "coverDefaultLoan": 500000, "coverMultUnder30": 20, "coverMultUnder40": 15, "coverMultUnder50": 12, "coverMultOver50": 10}, "checklist": {"Insurance": [{"en": "Aadhaar Card & PAN Card (Proposer KYC)", "hi": "आधार कार्ड और पैन कार्ड (KYC के लिए)"}, {"en": "Passport-size Photograph & Active Mobile/Email", "hi": "पासपोर्ट साइज फोटो और सक्रिय मोबाइल नंबर/ईमेल"}, {"en": "Nominee Details (Name, DOB & Relationship)", "hi": "नॉमिनी विवरण (नाम, जन्मतिथि और संबंध)"}, {"en": "Bank Cancelled Cheque / Passbook (for Auto-Debit & Claims)", "hi": "बैंक कैंसिल चेक या पासबुक (क्लेम और ऑटो-डेबिट हेतु)"}, {"en": "Previous Policy Copy / Vehicle RC (for Renewal or Motor Cover)", "hi": "पुरानी पॉलिसी कॉपी या वाहन RC (रिन्यूअल/मोटर बीमा हेतु)"}], "Loans": [{"en": "PAN Card & Aadhaar Card (Applicant & Co-Applicant)", "hi": "पैन कार्ड और आधार कार्ड (आवेदक और सह-आवेदक)"}, {"en": "Last 6 Months Bank Statement (PDF / Passbook)", "hi": "पिछले 6 महीने का बैंक स्टेटमेंट"}, {"en": "Income Proof: Salary Slips / Form-16 OR 2-Year ITR", "hi": "आय प्रमाण: सैलरी स्लिप / फॉर्म-16 या 2 वर्ष का ITR"}, {"en": "Business Proof (Udyam / Gumasta / GST) for Business Loans", "hi": "व्यापार प्रमाण (उद्यम / गुमाश्ता / GST) बिज़नेस लोन हेतु"}, {"en": "Property Registry / Chain Documents (for Home/LAP Loans)", "hi": "प्रॉपर्टी रजिस्ट्री दस्तावेज़ (होम या प्रॉपर्टी लोन हेतु)"}], "Investments": [{"en": "PAN Card (Mandatory for Mutual Fund & SIP KYC)", "hi": "पैन कार्ड (म्यूचुअल फंड और SIP KYC के लिए अनिवार्य)"}, {"en": "Aadhaar Card linked with Mobile Number (for e-KYC)", "hi": "मोबाइल नंबर से लिंक आधार कार्ड (तुरंत e-KYC हेतु)"}, {"en": "Personal Bank Account Details (Cancelled Cheque / Statement)", "hi": "बैंक खाता विवरण (कैंसिल चेक या बैंक स्टेटमेंट)"}, {"en": "Nominee Name, Date of Birth & Share Percentage", "hi": "नॉमिनी का नाम, जन्मतिथि और हिस्सेदारी प्रतिशत"}, {"en": "Email ID & Signature Scan for Digital Folio Setup", "hi": "डिजिटल फोलियो सेटअप के लिए ईमेल आईडी और हस्ताक्षर"}]}, "claimBanner": {"badgeEn": "Priority Client Desk", "badgeHi": "प्राथमिकता ग्राहक डेस्क", "titleEn": "Dedicated Claim Support & Policy Renewal Desk", "titleHi": "समर्पित क्लेम सपोर्ट और पॉलिसी रिन्यूअल डेस्क", "descEn": "Need urgent hospitalization claim assistance, motor accident claim support, or timely LIC/Health policy renewal reminders? Even if your existing policy wasn't bought through us, we are here to help.", "descHi": "अस्पताल में भर्ती क्लेम, वाहन दुर्घटना क्लेम या LIC/हेल्थ पॉलिसी रिन्यूअल में तुरंत मदद चाहिए? भले ही पॉलिसी कहीं और से ली गई हो, हम सहायता के लिए तैयार हैं।", "ctaEn": "Get Instant Claim / Renewal Help", "ctaHi": "तुरंत क्लेम / रिन्यूअल सहायता पाएं", "image": ""}, "faqs": [{"qEn": "Where is the ARTHAM (AKS Financial Services) center located?", "qHi": "ARTHAM (AKS फाइनेंशियल सर्विसेज) का कार्यालय कहाँ स्थित है?", "aEn": "Our Head Office is located in Govindgarh, Dist. Rewa (M.P.), India. We serve families and businesses across Govindgarh, Rewa, and nearby areas both in-person and digitally.", "aHi": "हमारा हेड ऑफिस गोविंदगढ़, जिला रीवा (म.प्र.) में स्थित है। हम गोविंदगढ़, रीवा और आसपास के क्षेत्रों में व्यक्तिगत और डिजिटल दोनों माध्यमों से सेवाएं प्रदान करते हैं।"}, {"qEn": "Which Insurance and Investment platforms do you work with?", "qHi": "आप किन बीमा और निवेश प्लेटफॉर्म के साथ काम करते हैं?", "aEn": "For Life, Health, and Motor Insurance we work across LIC of India, Policybazaar, InsuranceDekho, and Turtlemint. For Mutual Funds & SIPs we partner with NJ Wealth and Wealthy.", "aHi": "जीवन, स्वास्थ्य और वाहन बीमा के लिए हम LIC ऑफ इंडिया, Policybazaar, InsuranceDekho और Turtlemint के साथ काम करते हैं। म्यूचुअल फंड और SIP के लिए NJ Wealth और Wealthy प्लेटफॉर्म उपलब्ध हैं।"}, {"qEn": "Is there any fee for financial consultation or comparing plans?", "qHi": "क्या वित्तीय परामर्श या योजनाओं की तुलना करने के लिए कोई शुल्क लगता है?", "aEn": "No. Our initial financial consultation, plan comparison, and document readiness guidance are 100% free of cost with zero hidden charges.", "aHi": "नहीं। हमारा प्रारंभिक वित्तीय परामर्श, योजनाओं की तुलना और दस्तावेज़ मार्गदर्शन 100% निःशुल्क है और इसमें कोई छिपा हुआ शुल्क नहीं है।"}, {"qEn": "Can you help with claims or renewals for an existing policy bought elsewhere?", "qHi": "क्या आप किसी अन्य जगह से ली गई पुरानी पॉलिसी के क्लेम या रिन्यूअल में मदद करते हैं?", "aEn": "Yes! Our Help & Support desk assists clients with LIC/Health renewals, hospitalization claims, and motor claims even if the policy was purchased earlier from another advisor.", "aHi": "हाँ! हमारा हेल्प एंड सपोर्ट डेस्क पुरानी LIC/हेल्थ पॉलिसी के रिन्यूअल, अस्पताल क्लेम और वाहन क्लेम में पूरी सहायता करता है।"}], "units": [{"name": "SOLVIA • AKS ENTERPRISES", "link": "https://aksempires.github.io/Solvia/"}, {"name": "KREON • AKS TECHNOLOGY", "link": "https://aksempires.github.io/Kreon/"}, {"name": "ROOMZY • AKS HOME CONNECT", "link": "https://aksempires.github.io/Roomzy/"}, {"name": "SAFAR • AKS LIFESTYLE & SERVICES", "link": "https://aksempires.github.io/Safar/"}, {"name": "HOMECRAFT • AKS LIFESTYLE & SERVICES", "link": "https://aksempires.github.io/Homecraft/"}], "contact": {"enquiryWhatsapp": "917804872610", "enquiryDisplay": "+91 78048 72610", "supportWhatsapp": "919630115035", "location": "Govindgarh, Rewa (M.P.)", "mapUrl": "https://maps.google.com/?q=Govindgarh,Rewa,Madhya+Pradesh", "domainText": "aksempire.com", "domainUrl": "https://aksempire.com", "footerAboutEn": "AKS FINANCIAL SERVICES | An AKS EMPIRE Venture. Your trusted one-stop destination in Govindgarh, Rewa (M.P.) for Life, Health & Motor Insurance, Personal, Home & Business Loans, and Mutual Funds & SIP Investments.", "footerAboutHi": "AKS फाइनेंशियल सर्विसेज | An AKS EMPIRE Venture. गोविंदगढ़, रीवा (म.प्र.) में जीवन, स्वास्थ्य और वाहन बीमा, पर्सनल, होम और बिज़नेस लोन, तथा म्यूचुअल फंड और SIP निवेश के लिए आपका विश्वसनीय केंद्र।", "footerCopyright": "© 2026 ARTHAM — AKS FINANCIAL SERVICES | An AKS EMPIRE Venture. All Rights Reserved."}};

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
      form_subtitle: 'Book your financial consultation online or tap directly to connect with our center.',
      desk_enquiry_title: 'Enquiry &amp; Booking',
      desk_enquiry_hint: 'Tap number for instant booking &amp; service enquiry',
      desk_support_title: 'Help &amp; Support',
      desk_support_btn: 'Help &amp; Support',
      desk_support_hint: 'Customer assistance &amp; status updates',
      office_lbl: 'Head Office',
      desk_directions: 'Get Directions ↗',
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
      footer_links_hdr: 'QUICK LINKS',
      footer_units_hdr: 'OUR UNITS',
      footer_center_hdr: 'REACH OUR CENTER'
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
      form_subtitle: 'अपना वित्तीय परामर्श ऑनलाइन बुक करें या हमारे केंद्र से सीधे जुड़ने के लिए टैप करें।',
      desk_enquiry_title: 'पूछताछ और बुकिंग',
      desk_enquiry_hint: 'तुरंत बुकिंग और सेवा पूछताछ के लिए नंबर पर टैप करें',
      desk_support_title: 'सहायता और सपोर्ट',
      desk_support_btn: 'सहायता और सपोर्ट',
      desk_support_hint: 'ग्राहक सहायता और स्टेटस अपडेट',
      office_lbl: 'हेड ऑफिस',
      desk_directions: 'दिशा-निर्देश देखें ↗',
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
      footer_links_hdr: 'त्वरित लिंक',
      footer_units_hdr: 'हमारी इकाइयां',
      footer_center_hdr: 'हमारे केंद्र पर पहुंचें'
    }
  };

  var cms = JSON.parse(JSON.stringify(DEFAULT_CMS));
  var currentLang = 'en';
  var currentServiceFilter = 'all';
  var currentChecklistCat = 'Insurance';
  var checkedDocs = {};
  var openFaqIdx = 0;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUrl(u) {
    var s = String(u || '').trim();
    if (!s) return '#';
    if (/^(https?:\/\/|mailto:|tel:|#|\/|\.|assets\/|data:image\/)/i.test(s)) return s;
    return '#';
  }
  function getEnqWa() {
    return String((cms.contact && cms.contact.enquiryWhatsapp) || '917804872610').replace(/\D/g, '') || '917804872610';
  }
  function getSupWa() {
    return String((cms.contact && cms.contact.supportWhatsapp) || '919630115035').replace(/\D/g, '') || '919630115035';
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
        if (Array.isArray(base[k])) base[k] = Array.isArray(inc[k]) ? inc[k] : base[k];
        else if (base[k] && typeof base[k] === 'object') base[k] = Object.assign({}, base[k], inc[k]);
        else base[k] = inc[k];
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

  /* =========================================================================
     RENDER DYNAMIC SECTIONS
     ========================================================================= */
  function renderBrandAndLayout() {
    var b = cms.brand || {};
    var c = cms.contact || {};
    var isHi = currentLang === 'hi';
    var enqWa = getEnqWa();
    var supWa = getSupWa();
    var enqHref = 'https://wa.me/' + enqWa + '?text=' + encodeURIComponent('Hello ' + (b.name || 'ARTHAM') + ' (' + (b.parentUnit || 'AKS Financial Services') + '), I would like to enquire & book a service.');
    var supHref = 'https://wa.me/' + supWa + '?text=' + encodeURIComponent('Hello ' + (b.name || 'ARTHAM') + ' Help & Support, I need assistance with my policy or service.');

    document.getElementById('topParentUnit').textContent = b.parentUnit || 'AKS FINANCIAL SERVICES';
    document.getElementById('topParentVenture').textContent = b.parentVenture || 'An AKS EMPIRE Venture';
    document.getElementById('topEnquiryLink').href = enqHref;
    document.getElementById('topPhoneDisplay').textContent = c.enquiryDisplay || '+91 78048 72610';

    var logoHtml = renderLogoHtml();
    document.getElementById('headerLogoSlot').innerHTML = logoHtml;
    document.getElementById('showcaseLogoSlot').innerHTML = logoHtml;

    document.getElementById('headerBrandName').textContent = b.name || 'ARTHAM';
    document.getElementById('headerTag1').textContent = b.taglineLine1 || 'INSURANCE • LOANS';
    document.getElementById('headerTag2').textContent = b.taglineLine2 || '• INVESTMENTS';
    document.getElementById('showcaseBrandName').textContent = b.name || 'ARTHAM';
    document.getElementById('showcaseTag1').textContent = b.taglineLine1 || 'INSURANCE • LOANS';
    document.getElementById('showcaseTag2').textContent = b.taglineLine2 || '• INVESTMENTS';
    document.getElementById('showcaseMapPill').href = safeUrl(c.mapUrl || '#');
    document.getElementById('showcaseLocText').textContent = c.location || 'Govindgarh, Rewa (M.P.)';
    document.getElementById('officeHoursPill').textContent = isHi ? (b.officeHoursPillHi || 'सुबह 10:00 बजे खुलता है') : (b.officeHoursPillEn || 'Open at 10:00 AM');

    /* Navigation Menu */
    var visMenu = (cms.menu || []).filter(function (m) { return m.visible !== false && m.label; });
    document.getElementById('desktopNav').innerHTML = visMenu.map(function (m) {
      var lbl = isHi && m.labelHi ? m.labelHi : m.label;
      var ext = /^https?:\/\//i.test(m.href || '') ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="hover:text-teal transition-colors">' + esc(lbl) + '</a>';
    }).join('');
    document.getElementById('mobileMenu').innerHTML = visMenu.map(function (m) {
      var lbl = isHi && m.labelHi ? m.labelHi : m.label;
      var ext = /^https?:\/\//i.test(m.href || '') ? ' target="_blank" rel="noopener noreferrer"' : '';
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
    document.getElementById('deskOfficeLoc').textContent = c.location || 'Govindgarh, Rewa (M.P.)';
    document.getElementById('deskDirectionsLink').href = safeUrl(c.mapUrl || '#');
    document.getElementById('deskDomainLink').href = safeUrl(c.domainUrl || 'https://aksempire.com');
    document.getElementById('deskDomainLink').textContent = c.domainText || 'aksempire.com';
    document.getElementById('formCardSub').textContent = isHi
      ? ('अपना बुकिंग अनुरोध सीधे ' + (c.enquiryDisplay || '+91 78048 72610') + ' पर भेजने के लिए नीचे अपना विवरण भरें।')
      : ('Fill in your details below to validate and send your booking request directly to ' + (c.enquiryDisplay || '+91 78048 72610') + '.');

    document.getElementById('footerBrandName').textContent = b.name || 'ARTHAM';
    document.getElementById('footerTagline').textContent = b.taglineFull || 'INSURANCE • LOANS • INVESTMENTS';
    document.getElementById('footerAbout').textContent = isHi && c.footerAboutHi ? c.footerAboutHi : (c.footerAboutEn || '');
    document.getElementById('footerLoc').textContent = c.location || 'Govindgarh, Rewa (M.P.)';
    document.getElementById('footerEnquiryLink').href = enqHref;
    document.getElementById('footerEnquiryLine').textContent = (isHi ? 'पूछताछ और बुकिंग: ' : 'Enquiry & Booking: ') + (c.enquiryDisplay || '+91 78048 72610');
    document.getElementById('footerSupportLink').href = supHref;
    document.getElementById('footerDomainLink').href = safeUrl(c.domainUrl || 'https://aksempire.com');
    document.getElementById('footerDomainLink').textContent = c.domainText || 'aksempire.com';
    document.getElementById('footerCopyright').textContent = c.footerCopyright || '© 2026 ARTHAM — AKS FINANCIAL SERVICES | An AKS EMPIRE Venture. All Rights Reserved.';
    document.getElementById('floatingWaBtn').href = enqHref;

    document.getElementById('footerUnitsList').innerHTML = (cms.units || []).map(function (u) {
      return '<li><a href="' + esc(safeUrl(u.link)) + '" target="_blank" rel="noopener noreferrer" class="hover:text-gold transition-colors">' + esc(u.name) + '</a></li>';
    }).join('');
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
    var cat = document.getElementById('leadCategory').value;
    var items = (cms.services || []).filter(function (s) { return s.category === cat; });
    var isHi = currentLang === 'hi';
    document.getElementById('leadService').innerHTML = items.map(function (s) {
      var lbl = isHi && s.titleHi ? (s.titleHi + ' (' + s.titleEn + ')') : s.titleEn;
      var sel = preselect && s.titleEn === preselect ? ' selected' : '';
      return '<option value="' + esc(s.titleEn) + '"' + sel + '>' + esc(lbl) + '</option>';
    }).join('');
  }

  /* =========================================================================
     ALL 3 CALCULATORS (FIXED SO TERM COVER WORKS PERFECTLY!)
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
     CMS LOADER (localStorage -> artham-data.json -> Firebase live cloud)
     ========================================================================= */
  function loadCmsData() {
    var localObj = null;
    try {
      var raw = localStorage.getItem(CMS_STORAGE_KEY);
      if (raw) { localObj = mergeCms(JSON.parse(raw)); cms = localObj; }
    } catch (e) {}

    applyLanguage();
    applyCalculatorConfig();

    if (hasFirebase()) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(window.ARTHAM_FIREBASE_CONFIG);
        firebase.firestore().collection('siteContent').doc('artham').get().then(function (doc) {
          if (doc.exists) {
            cms = mergeCms(doc.data());
            try { localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cms)); } catch (e) {}
            applyLanguage(); applyCalculatorConfig();
          }
        }).catch(function () {});
      } catch (e) {}
    } else if (typeof fetch === 'function') {
      fetch('artham-data.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j) return;
          var lts = localObj && localObj.updatedAt ? Number(localObj.updatedAt) : 0;
          var fts = j.updatedAt ? Number(j.updatedAt) : 0;
          if (!localObj || fts >= lts) { cms = mergeCms(j); applyLanguage(); applyCalculatorConfig(); }
        }).catch(function () {});
    }
  }

  /* =========================================================================
     EVENT LISTENERS
     ========================================================================= */
  function bindSliderPair(rId, iId, cb) {
    var r = document.getElementById(rId), inp = document.getElementById(iId);
    if (!r || !inp) return;
    r.addEventListener('input', function () { inp.value = r.value; cb(); });
    inp.addEventListener('input', function () { r.value = inp.value; cb(); });
  }

  function bindEvents() {
    /* Mobile menu & Language */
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
      var txt = 'ARTHAM — Insurance • Loans • Investments | AKS Financial Services (' + (c.location || 'Govindgarh, Rewa') + '). WhatsApp: ' + (c.enquiryDisplay || '+91 78048 72610');
      if (navigator.share) { navigator.share({ title: 'ARTHAM — AKS Financial Services', text: txt, url: window.location.href }).catch(function () {}); return; }
      var ta = document.createElement('textarea');
      ta.value = txt + ' ' + window.location.href;
      document.body.appendChild(ta); ta.select();
      try {
        document.execCommand('copy');
        var fb = document.getElementById('shareFeedback');
        fb.textContent = currentLang === 'hi' ? 'लिंक कॉपी हो गया है! अब आप इसे शेयर कर सकते हैं।' : 'Brand details copied! You can paste and share anywhere.';
        fb.classList.remove('hidden');
        setTimeout(function () { fb.classList.add('hidden'); }, 3200);
      } catch (e) {}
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
    loadCmsData();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
