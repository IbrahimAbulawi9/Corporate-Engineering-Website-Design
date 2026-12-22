import { FormEvent, ReactNode, createContext, useContext, useEffect, useState, useRef } from "react";
import logoImg from "./images/logo.png";





import projectHeroImg from "./images/الصور الرئيسية/project.jpeg";




import commercialCertImg from "./images/شهادات/شهادة تسجيل اسم تجاري.png";


// 👇 استيراد صورة شهادة التصنيف 👇
import certImg from "./images/شهادات/شهادة تصنيف.png";


// 👇 صور الفريق 👇
import maherImg from "./images/الفريق التنفيذي/المدير التنفيذي.jpeg";


import adminManagerImg from "./images/الفريق التنفيذي/المدير الإداري.jpeg";

// 👇 استيراد صورة مدير المشروع (خالد) 👇
import anasImg from "./images/الفريق التنفيذي/مدير مشروع.jpeg";

import moatazImg from "./images/الفريق التنفيذي/محاسب الشركة.jpeg";

import anas2Img from "./images/الفريق التنفيذي/مدير مشروع2.jpeg";



// 👇 استيراد صور القطاع السكني 👇
import villaImg1 from "./images/قطاع سكني/Al-Gharaibeh-Villa/1.jpeg";
import villaImg2 from "./images/قطاع سكني/Al-Gharaibeh-Villa/2.jpeg";
import villaImg3 from "./images/قطاع سكني/Al-Gharaibeh-Villa/3.jpeg";
import villaImg4 from "./images/قطاع سكني/Al-Gharaibeh-Villa/4.jpeg";
import villaImg5 from "./images/قطاع سكني/Al-Gharaibeh-Villa/5.jpeg";
import villaImg6 from "./images/قطاع سكني/Al-Gharaibeh-Villa/6.jpeg";
import villaImg7 from "./images/قطاع سكني/Al-Gharaibeh-Villa/7.jpeg";






// 👇 استيراد صور البنك العربي الإسلامي (سحاب) 👇
import arabBankImg1 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/1.jpeg";
import arabBankImg2 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/2.jpeg";
import arabBankImg3 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/3.jpeg";
import arabBankImg4 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/4.jpeg"; // 👈 الصورة المميزة
import arabBankImg5 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/5.jpeg";
import arabBankImg6 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/6.jpeg";
import arabBankImg7 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/7.jpeg";
import arabBankImg8 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/8.jpeg";
import arabBankImg9 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/9.jpeg";
import arabBankImg10 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/10.jpeg";
import arabBankImg11 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/11.jpeg";
import arabBankImg12 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/12.jpeg";
import arabBankImg13 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/13.jpeg";
import arabBankImg14 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/14.jpeg";
import arabBankImg15 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/15.jpeg";
import arabBankImg16 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/16.jpeg";
import arabBankImg17 from "./images/قطاع مصرفي/البنك العربي الاسلامي سحاب/17.jpeg";







// 👇 استيراد صور القطاع المصرفي البنك الإسلامي الأردني 👇
import bankImg1 from "./images/قطاع مصرفي/البنك الاسلامي/1.png";
import bankImg2 from "./images/قطاع مصرفي/البنك الاسلامي/2.png";
import bankImg3 from "./images/قطاع مصرفي/البنك الاسلامي/3.png";




// 👇 استيراد صور قطاع صرف صحي (بئر الشوبك) 👇
import shobakImg1 from "./images/قطاع صرف صحي/بئر الشوبك/1.jpeg";
import shobakImg2 from "./images/قطاع صرف صحي/بئر الشوبك/2.jpeg";
import shobakImg3 from "./images/قطاع صرف صحي/بئر الشوبك/3.jpeg";
import shobakImg4 from "./images/قطاع صرف صحي/بئر الشوبك/4.jpeg";
import shobakImg5 from "./images/قطاع صرف صحي/بئر الشوبك/5.jpeg";
import shobakImg6 from "./images/قطاع صرف صحي/بئر الشوبك/6.jpeg";
import shobakImg7 from "./images/قطاع صرف صحي/بئر الشوبك/7.jpeg";
import shobakImg8 from "./images/قطاع صرف صحي/بئر الشوبك/8.jpeg";





// 👇 استيراد صور قطاع خاص (مطعم الشوبك السياحي) 👇
import shobakRest1 from "./images/قطاع خاص/مطعم الشوبك السياحي/1.jpeg";
import shobakRest2 from "./images/قطاع خاص/مطعم الشوبك السياحي/2.jpeg";
import shobakRest3 from "./images/قطاع خاص/مطعم الشوبك السياحي/3.jpeg";
import shobakRest4 from "./images/قطاع خاص/مطعم الشوبك السياحي/4.jpeg";
import shobakRest5 from "./images/قطاع خاص/مطعم الشوبك السياحي/5.jpeg";
import shobakRest6 from "./images/قطاع خاص/مطعم الشوبك السياحي/6.jpeg";






// 👇 القطاع التعليمي استيراد صور مدرسة زينب الثانوية للبنات 👇
import eduImg1 from "./images/قطاع حكومي/مدرسة زينب الثانوية للبنات/1.jpeg";
import eduImg2 from "./images/قطاع حكومي/مدرسة زينب الثانوية للبنات/2.jpeg";
import eduImg3 from "./images/قطاع حكومي/مدرسة زينب الثانوية للبنات/3.jpeg";
import eduImg4 from "./images/قطاع حكومي/مدرسة زينب الثانوية للبنات/4.jpeg";
import eduImg5 from "./images/قطاع حكومي/مدرسة زينب الثانوية للبنات/5.jpeg";
import eduImg6 from "./images/قطاع حكومي/مدرسة زينب الثانوية للبنات/6.jpeg";
import eduImg7 from "./images/قطاع حكومي/مدرسة زينب الثانوية للبنات/7.jpeg";
import eduImg8 from "./images/قطاع حكومي/مدرسة زينب الثانوية للبنات/8.jpeg";



// 👇 استيراد صور مدرسة طارق بن زياد 👇
import tariqImg1 from "./images/قطاع حكومي/مدرسة طارق بن زياد/1.jpeg";
import tariqImg2 from "./images/قطاع حكومي/مدرسة طارق بن زياد/2.jpeg";
import tariqImg3 from "./images/قطاع حكومي/مدرسة طارق بن زياد/3.jpeg";
import tariqImg4 from "./images/قطاع حكومي/مدرسة طارق بن زياد/4.jpeg";
import tariqImg5 from "./images/قطاع حكومي/مدرسة طارق بن زياد/5.jpeg"; 
import tariqImg6 from "./images/قطاع حكومي/مدرسة طارق بن زياد/6.jpeg";
import tariqImg7 from "./images/قطاع حكومي/مدرسة طارق بن زياد/7.jpeg";
import tariqImg8 from "./images/قطاع حكومي/مدرسة طارق بن زياد/8.jpeg";



// 👇 استيراد صور القطاع الصحي (مركز الرقيم) 👇
import healthImg1 from "./images/قطاع حكومي/مركز الرقيم الصحي/1.jpeg";
import healthImg2 from "./images/قطاع حكومي/مركز الرقيم الصحي/2.jpeg";
import healthImg3 from "./images/قطاع حكومي/مركز الرقيم الصحي/3.jpeg";
import healthImg4 from "./images/قطاع حكومي/مركز الرقيم الصحي/4.jpeg";
import healthImg5 from "./images/قطاع حكومي/مركز الرقيم الصحي/5.jpeg";
import healthImg6 from "./images/قطاع حكومي/مركز الرقيم الصحي/6.jpeg";
import healthImg7 from "./images/قطاع حكومي/مركز الرقيم الصحي/7.jpeg";
import healthImg8 from "./images/قطاع حكومي/مركز الرقيم الصحي/8.jpeg";








// 👇 استيراد صور مركز سيحان الصناعي
import sahjanImg1 from "./images/قطاع حكومي/سيحان/1.jpeg";
import sahjanImg2 from "./images/قطاع حكومي/سيحان/2.jpeg";
import sahjanImg3 from "./images/قطاع حكومي/سيحان/3.jpeg";
import sahjanImg4 from "./images/قطاع حكومي/سيحان/4.jpeg";





// 👇 استيراد صور القطاع الحكومي سكن قضاه معان 👇
import resImg1 from "./images/قطاع حكومي/سكن قضاة معان/1.jpeg";
import resImg2 from "./images/قطاع حكومي/سكن قضاة معان/2.jpg";
import resImg3 from "./images/قطاع حكومي/سكن قضاة معان/3.jpg";
import resImg4 from "./images/قطاع حكومي/سكن قضاة معان/4.jpg";
import resImg5 from "./images/قطاع حكومي/سكن قضاة معان/5.jpeg";




// 👇 استيراد صور القطاع الحكومي (نون) 👇
import govImg1 from "./images/قطاع صناعي/نون/1.jpeg";
import govImg2 from "./images/قطاع صناعي/نون/2.jpeg";
import govImg3 from "./images/قطاع صناعي/نون/3.jpeg";
import govImg4 from "./images/قطاع صناعي/نون/4.jpeg";
import govImg5 from "./images/قطاع صناعي/نون/5.jpeg";
import govImg6 from "./images/قطاع صناعي/نون/6.jpeg";
import govImg7 from "./images/قطاع صناعي/نون/7.jpeg";
import govImg8 from "./images/قطاع صناعي/نون/8.jpeg";
import govImg9 from "./images/قطاع صناعي/نون/9.jpeg";
import govImg10 from "./images/قطاع صناعي/نون/10.jpeg";
import govImg11 from "./images/قطاع صناعي/نون/11.jpeg";
import govImg12 from "./images/قطاع صناعي/نون/12.jpeg";
import govImg13 from "./images/قطاع صناعي/نون/13.jpeg";
import govImg14 from "./images/قطاع صناعي/نون/14.jpeg";
import govImg15 from "./images/قطاع صناعي/نون/15.jpeg";
import govImg16 from "./images/قطاع صناعي/نون/16.jpeg";
import govImg17 from "./images/قطاع صناعي/نون/17.jpeg";







type Lang = "en" | "ar";
type IconName =
  | "arrow" | "building" | "check" | "chevron" | "close" | "crane" | "download"
  | "engineering" | "hardhat" | "mail" | "map" | "menu" | "phone" | "play"
  | "search" | "shield" | "tools" | "users" | "facebook" | "whatsapp" | "linkedin" | "instagram"; 

const LangContext = createContext<Lang>("ar");
const useLang = () => useContext(LangContext);

const images = {
  hero: projectHeroImg,
  construction: "https://images.unsplash.com/photo-1726087165132-d64b2401728a?auto=format&fit=crop&w=1400&q=86",
  team: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=86",
  concrete: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=1200&q=86",
  civic: "https://images.unsplash.com/photo-1569258592171-357ea26da4df?auto=format&fit=crop&w=1200&q=86",
  commercial: "https://images.unsplash.com/photo-1614595737476-42487331b8a1?auto=format&fit=crop&w=1200&q=86",
  residential: "https://images.unsplash.com/photo-1549791084-5f78368b208b?auto=format&fit=crop&w=1200&q=86",
  detail: "https://images.unsplash.com/photo-1726087162706-297148b1bf93?auto=format&fit=crop&w=1800&q=88",
  skyline: "https://images.unsplash.com/photo-1674822858255-fcc093a1ef43?auto=format&fit=crop&w=1400&q=86",
};

// ========== DICTIONARY ==========
const dictionary = {
  en: {
    // Nav
    home: "Home", about: "About Us", services: "Services", projects: "Projects",
     company: "Company", news: "News",
        contact: "Contact", quote: "Contact Us",
    // Topbar
    workingHours: "Saturday – Thursday    8:00 AM – 5:00 PM",
    // Hero
    heroEyebrow: "Engineering excellence, built to last",
    heroTitle: "Building Today. Shaping Tomorrow.",
    heroText: "Integrated engineering, construction, and project delivery built on precision, accountability, and an uncompromising commitment to quality.",
    explore: "Explore Our Projects", trusted: "Trusted engineering partner",
    since: "Established 2002", scroll: "Discover our work",
    heroSide1: "AL–Rafaiah", heroSide2: "ENGINEERING & CONTRACTING",
    // Stats
    statYears: "Years of Experience", statCompleted: "Completed Projects",
    statOngoing: "Ongoing Projects", statEngineers: "Engineers & Professionals",
    statSectors: "Sectors Served",
    // About (home)
    aboutEyebrow: "Who we are", aboutTitle: "Built on trust. Driven by engineering.",
    aboutLead: "Al-Rafayeh Company is a Jordanian engineering and contracting firm that executes complex, high-value projects throughout the Kingdom.",
    aboutP: "Since 2002, we have earned the confidence of public and private sector clients by combining technical depth, disciplined execution, and local insight. From first concept to final handover, every project is managed with clarity and care.",
    principle1Title: "Uncompromised Quality", principle1Text: "ISO-aligned systems at every stage",
    principle2Title: "Expert Teams", principle2Text: "320+ skilled professionals",
    learnMoreAbout: "Learn More About Us",
    yearsExcellence: "YEARS OF", yearsExcellence2: "EXCELLENCE",
   
    // Services section
    servicesEyebrow: "Our capabilities",
    servicesTitle: "Integrated expertise. One trusted partner.",
    servicesText: "From complex civil works to precision fit-outs, our multidisciplinary teams deliver total project certainty.",
    viewDetails: "View Details", exploreAllServices: "Explore All Services",
    // Projects section
    projectsEyebrow: "Selected work", projectsTitle: "Projects that define progress.",
    projectsText: "A portfolio shaped by technical ambition, purposeful design, and enduring value.",
    viewAll: "View All Projects", noProjects: "No featured projects in this category yet.",
    
    // Why section
    whyEyebrow: "The Al-Rafaiah standard", whyTitle: "Why clients choose us.",
    whyText: "A delivery culture shaped by accountability, expertise, and a commitment to getting every detail right.",
    why1Big: "26+ Years", why1Title: "Proven Experience", why1Text: "Decades of successful delivery across diverse and demanding projects.",
    why2Big: "Zero Compromise", why2Title: "Safety First", why2Text: "Proactive risk management protects our people, partners, and communities.",
    why3Big: "320+ Experts", why3Title: "Professional Team", why3Text: "Multidisciplinary talent united by high standards and shared purpose.",
    why4Big: "96%", why4Title: "On-Time Delivery", why4Text: "Disciplined planning and transparent controls keep projects moving forward.",
    // Process
    processEyebrow: "How we work", processTitle: "A clear path from vision to reality.",
    processSteps: ["Consultation","Planning","Design & Engineering","Procurement","Construction","Quality & Safety","Handover"],
    // Quality
    qualityImageTitle: "Every decision. Every detail.", qualityImageText: "Measured against the highest standards.",
    qualityEyebrow: "Our commitments", qualityTitle: "Quality, safety, and responsibility are built in.",
    quality1Title: "Quality", quality1Text: "Rigorous inspection, testing, and assurance systems embedded throughout delivery.",
    quality2Title: "Safety", quality2Text: "A prevention-first culture supported by training, leadership, and clear accountability.",
    quality3Title: "Sustainability", quality3Text: "Responsible materials, efficient methods, and reduced environmental impact.",
    qualityBtn: "Our Commitments",
    // Certifications
    certEyebrow: "Certified to deliver", certTitle: "Standards you can trust.",
    certText: "Our systems and teams are independently assessed against recognized international standards.",
    cert1: "Quality Management", cert2: "Occupational Health & Safety",
    cert3: "Environmental Management", cert4: "Contractor Classification",
    trustedBy: "TRUSTED BY LEADING ORGANIZATIONS",
    // News
    newsEyebrow: "News & insights", newsTitle: "What's happening at Al-Rafaiah.",
    viewAllNews: "View All News", readStory: "Read Story",
    news1Cat: "Company News", news1Date: "18 NOV 2025", news1Title: "Al-Rafaiah awarded major Riyadh infrastructure contract",
    news2Cat: "Project Milestone", news2Date: "02 OCT 2025", news2Title: "Structural works completed at Al Waha Business District",
    news3Cat: "Sustainability", news3Date: "14 SEP 2025", news3Title: "Advancing responsible construction across our operations",
    // Final CTA
    ctaEyebrow: "Start a conversation", ctaTitle1: "Have a project in mind?",
    ctaTitle2: "Let's build it together.",
    ctaText: "Tell us about your project and discover what a dependable engineering partner can make possible.",
        contactUs: "Get in touch",
    // About page
    aboutPageEyebrow: "About Al-Rafaiah", aboutPageTitle: "Engineering progress. Building confidence.",
    aboutPageText: "For more than 26 years, we have helped shape the Kingdom's built environment through responsible, precise, and dependable delivery.",
    storyEyebrow: "Our story", storyTitle: "A Saudi company with an enduring ambition.",
    storyLead: "Founded in Amman in 2002, Al-Rafaiah began with a clear conviction: better engineering creates better outcomes for everyone.",
    storyP: "Today, we bring together more than 320 professionals across construction, infrastructure, MEP, fit-out, and project management. Our growth has been deliberate—built on client trust, technical capability, and consistent delivery.",
    meetTeam: "Meet Our Team",
    visionTitle: "Our Vision", visionText: "To be the Kingdom's most trusted engineering and contracting partner, recognized for shaping resilient, sustainable places.",
    missionTitle: "Our Mission", missionText: "To deliver projects with engineering rigor, transparent partnership, and an unwavering commitment to safety, quality, and value.",
    guidesEyebrow: "What guides us", guidesTitle: "Values that show up in our work.",
    values: ["Integrity","Excellence","Accountability","Collaboration"],
    valuesDesc: [
      "We act with honesty and transparency in every relationship.",
      "We raise the standard through discipline and continuous improvement.",
      "We take ownership of outcomes, from commitment to completion.",
      "We succeed by sharing expertise and working as one team.",
    ],
    // Timeline
    journeyEyebrow: "Our journey", journeyTitle: "Built steadily. Growing purposefully.",
    timeline: [
      ["2002","Company established in Amman"],
      ["2006","Expanded into civil infrastructure"],
      ["2014","Achieved Grade I classification"],
      ["2020","Launched integrated MEP division"],
      ["2025","180+ projects delivered nationwide"],
    ] as [string,string][],
    // Services page
    servicesPageEyebrow: "Our Services", servicesPageTitle: "Integrated capability. Exceptional delivery.",
    servicesPageText: "Multidisciplinary expertise, brought together under one accountable partner.",
    endToEndEyebrow: "End-to-end expertise", endToEndTitle: "Everything your project needs.",
    endToEndText: "Our specialists work as one team from early planning through construction, commissioning, and long-term care.",
    serviceBulletsA: ["Residential & commercial","Industrial facilities","Government buildings","Turnkey delivery"],
    serviceBulletsB: ["Design coordination","Specialist execution","Quality assurance","Lifecycle support"],
    // Service detail
    sdEyebrow: "Construction", sdTitle: "Building Construction",
    sdText: "From complex commercial developments to landmark public buildings, we turn ambitious plans into enduring assets.",
    onThisPage: "ON THIS PAGE",
    sdToc: ["Overview","What We Do","Capabilities","Our Process","Quality & Safety","Related Projects","FAQ"],
    sdOverviewEyebrow: "Service overview", sdOverviewTitle: "Complete construction delivery, without compromise.",
    sdLead: "Our construction teams manage every dimension of delivery—from mobilization and structural works through MEP integration, finishes, commissioning, and handover.",
    sdP: "We combine proven field leadership with disciplined project controls to protect quality, program, budget, and safety. Every project benefits from clear communication and a single point of accountability.",
    sdWhatWeDo: "What we do",
    sdCaps: ["Residential Construction","Commercial Buildings","Industrial Facilities","Government & Civic","Healthcare & Education","Turnkey Delivery"],
    sdCapText: "Integrated planning, execution, coordination, and assurance by experienced specialists.",
    sdRelatedEyebrow: "Related work", sdRelatedTitle: "Construction in practice.",
    // Projects page
    projectsPageEyebrow: "Our Projects", projectsPageTitle: "Completed Projects.",
    projectsPageText: "Explore selected work across the sectors and communities we serve.",
    searchProjects: "Search projects", sortedByLatest: "Sorted by latest",
    projectsLabel: "PROJECTS", noMatch: "No projects match your current filters.",
    // Project detail
    completedLabel: "COMPLETED", clientLabel: "Client",
    projectTypeLabel: "Project Type", builtupLabel: "Built-up Area",
    contractValueLabel: "Contract Value", durationLabel: "Duration", completionLabel: "Completion",
    projectOverviewEyebrow: "Project overview",
    projectOverviewTitle: "A workplace destination engineered for a new era.",
    projectOverviewLead: "Al Waha Business District is a high-performance mixed-use campus that brings together Grade A office space, retail, and landscaped public areas.",
    projectOverviewP: "Al-Rafaiah led complete construction delivery, coordinating a complex structural system, advanced MEP infrastructure, premium finishes, and external works. The completed development creates an efficient and distinctive commercial address for Riyadh.",
    scopeEyebrow: "Scope of work", scopeTitle: "Comprehensive delivery.",
    scopeItems: ["Civil & Structural Works","Mechanical, Electrical & Plumbing","Interior & Exterior Finishes","Landscape & Public Realm","Testing & Commissioning"],
    challengesEyebrow: "Challenges & solutions", challengesTitle: "Solving complexity through coordination.",
    challengesP: "With a constrained urban site and multiple specialist packages, close sequencing was essential. Our team implemented coordinated BIM reviews, just-in-time logistics, and zone-based handovers to protect the program.",
    challengesQuote: "\"Integrated planning enabled the team to complete the structural package three weeks ahead of the baseline program.\"",
    
    // Company page
    companyPageEyebrow: "Our Company", companyPageTitle: "A complete team.",
    companyPageText: "Meet the team and commitments behind every Al-Rafaiah project.",
    leadershipEyebrow: "Team", leadershipTitle: "Led by experience. United by purpose.",
    leadershipText: "Our leadership team brings deep local knowledge and multidisciplinary project expertise.",
    teamRoles: [
  "General Manager",
  "Projects Manager",
  "Engineering Director",
  "Financial Manager",
],
    execLeadership: "Executive Team",
   
    // News page
    newsPageEyebrow: "News & Insights", newsPageTitle: "Ideas, progress, and perspectives.",
    newsPageText: "Updates from our projects, people, and the wider engineering industry.",
    industryInsights: "Industry Insights",
    newsItems: [
      "How digital coordination is transforming project delivery",
      "Engineering resilient infrastructure for growing cities",
      "Five principles for safer construction sites",
    ],
    // FAQ
    faqEyebrow: "Frequently asked questions", faqTitle: "What would you like to know?",
    faqQuestions: [
      ["What types of projects does Al-Rafaiah deliver?","We deliver residential, commercial, industrial, infrastructure, hospitality, healthcare, education, and government projects across Saudi Arabia."],
      ["Can you provide design-and-build services?","Yes. Our integrated teams can manage design coordination, engineering, procurement, construction, commissioning, and handover under one contract."],
      ["How do I request a project quotation?","Use our Request a Quote form and share the available project details. Our business development team will respond within two working days."],
      ["Do you undertake maintenance and renovation work?","Yes. We provide planned and reactive maintenance, facility management, rehabilitation, fit-out, and renovation services."],
    ] as [string,string][],
    faqPageEyebrow: "FAQ", faqPageTitle: "Clear answers. Better decisions.",
    faqPageText: "Answers to common questions about our services, delivery approach, and working with Al-Rafaiah.",
    // Downloads
    downloadsEyebrow: "Resources", downloadsTitle: "Documents & downloads.",
    downloadItems: ["Company Profile 2025","Corporate Brochure","Certifications & Accreditations","Prequalification Document","Quality Policy","Health & Safety Policy"],
    downloadsPageEyebrow: "Downloads", downloadsPageTitle: "Company resources.",
    downloadsPageText: "Access our latest corporate, policy, and prequalification documents.",
    // Form
    applyNow: "Apply now", startConversation: "Start a conversation",
    joinTeam: "Join our team.", tellUsProject: "Tell us about your project.", howCanHelp: "How can we help?",
    formIntro: "Share a few details and the right member of our team will contact you within two working days.",
    callUs: "Call us", emailUs: "Email us", headOffice: "Head office",
    headOfficeAddress: "The Hashemite Kingdom of Jordan, Amman - Umm Al-Summaq Street, Building No. 10",
    thankYou: "Thank you for contacting us.",
    thankYouText: "Your request has been received. Our team will be in touch shortly.",
    sendAnother: "Send Another Request",
    fullName: "Full Name", yourFullName: "Your full name",
    emailAddress: "Email Address", companyName: "Company name",
    phoneNumber: "Phone Number", projectType: "Project Type", selectProjectType: "Select project type",
    projectLocation: "Project Location", cityRegion: "City, region",
    estimatedArea: "Estimated Area", squareMeters: "Square meters",
    estimatedBudget: "Estimated Budget", selectBudget: "Select budget range",
    position: "Position", linkedin: "LinkedIn Profile",
    coverLetter: "Cover Letter", projectDesc: "Project Description / Message",
    projectPlaceholder: "Tell us about your requirements...",
    uploadCv: "Upload your CV", uploadDocs: "Upload drawings, BOQ, or documents",
    fileTypes: "PDF, DOCX, DWG or ZIP · Max 20MB",
    privacyAgree: "By submitting, you agree to our privacy policy.",
    submitApplication: "Submit Application", submitRequest: "Submit Request", sendMessage: "Send Message",
    construction: "Construction", infrastructure: "Infrastructure", mep: "MEP", fitOut: "Fit-Out",
    budget1: "SAR 1M – 5M", budget2: "SAR 5M – 25M", budget3: "SAR 25M+",
    // Quote/Contact
    quoteEyebrow: "Request a Quote", quoteTitle: "Let's bring your project to life.",
    quoteText: "Share your project requirements. Our team will review them carefully and respond with the right next steps.",
    contactEyebrow: "Contact Us", contactTitle: "We're ready to listen.",
    contactText: "Whether you have a project, a partnership opportunity, or a question, we would be pleased to hear from you.",
    headOfficeLocation: "Al-Rafaiah Head Office", kingFahdRoad: "The Hashemite Kingdom of Jordan, Amman - Umm Al-Summaq Street, Building No. 10",
    // Footer
    footerCompany: "Company", footerServices: "Services", footerProjects: "Projects", footerResources: "Resources",
    footerCompanyLinks: ["About Us","Our Team","Certifications"],
    footerServicesLinks: ["Construction","Infrastructure","MEP","Maintenance"],
    footerProjectsLinks: ["All Projects","Ongoing Projects","Completed Projects"],
    footerResourcesLinks: ["Company Profile","News & Insights","FAQ","Downloads"],
    footerContact: "Contact", footerAddress: "The Hashemite Kingdom of Jordan, Amman - Umm Al-Summaq Street, Building No. 10",
    copyright: "© 2027 Al-Rafaiah Engineering & Contracting Co.",
    privacyPolicy: "Privacy Policy", termsConditions: "Terms & Conditions",
    madeForProgress: "Made for progress.",
    // Category labels
    catAll: "All", catResidential: "Residential Sector", catCommercial: "Banking Sector",
    catIndustrial: "Sanitation Sector", catInfrastructure: "Private Sector",
    catIndustrialNew: "Industrial Sector", /* 👈 أضفنا هذا السطر */ /* 👈 التعديل هنا */
    catHospitality: "Hospitality", catHealthcare: "Healthcare",
    catEducation: "Education", catGovernment: "Government Sector",
    catCompleted: "Completed", catOngoing: "Ongoing", catUpcoming: "Upcoming",
    jordan: "Jordan", saudiArabia: "Saudi Arabia", riyadh: "Riyadh", jeddah: "Jeddah",
    dammam: "Dammam", alKhobar: "Al Khobar",
    companyProfile: "Company Profile", newsAndInsights: "News & Insights",
    ourTeam: "Our Team", certifications: "Certifications",
    qualitySafety: "Quality & Safety", sustainability: "Sustainability",
        // Sectors page
    sectorsPageEyebrow: "Sectors",
    sectorsPageTitle: "Industries we serve.",
    sectorsPageText: "Explore our expertise across diverse sectors.",
    sectorDesc: "Comprehensive engineering and construction solutions tailored to the specific needs of this sector.",
    exploreProjects: "Explore Projects",
  },
  ar: {
    // Nav
            home: "الرئيسية", about: "الشركة", services: "خدماتنا", projects: "مشاريعنا",
     company: "فريقنا", news: "الأخبار",
        contact: "تواصل معنا", quote: "تواصل معنا",
    // Topbar
    workingHours: "السبت – الخميس    ٨:٠٠ ص – ٥:٠٠ م",
    // Hero
    heroEyebrow: "تميّز هندسي مبني ليدوم",
    heroTitle: "نبني اليوم. لنصنع الغد.",
    heroText: "حلول متكاملة في الهندسة والإنشاء وإدارة المشاريع، ترتكز على الدقة والمسؤولية والالتزام الراسخ بالجودة.",
    explore: "استكشف مشاريعنا", trusted: "شريككم الهندسي الموثوق",
    since: "تأسست عام 2002", scroll: "اكتشف أعمالنا",
    heroSide1: "الرفايعة", heroSide2: "للهندسة والمقاولات",
    // Stats
    statYears: "سنة من الخبرة", statCompleted: "مشروع مكتمل",
    statOngoing: "مشروع قيد التنفيذ", statEngineers: "مهندس ومتخصص",
    statSectors: "عدد القطاعات نخدمها",
    // About (home)
    aboutEyebrow: "من نحن", aboutTitle: "بُنيت على الثقة. تقودها الهندسة.",
    aboutLead: "شركة الرفايعة هي شركة أردنية للهندسة والمقاولات، تنفذ مشاريع معقدة وعالية القيمة في جميع أنحاء المملكة.",
    aboutP: "منذ عام 2002، اكتسبنا ثقة عملائنا من القطاعين العام والخاص من خلال الجمع بين العمق التقني والتنفيذ المنضبط والفهم المحلي العميق. من الفكرة الأولى حتى التسليم النهائي، يُدار كل مشروع بوضوح وعناية.",
    principle1Title: "جودة بلا تنازلات", principle1Text: "أنظمة متوافقة مع ISO في كل مرحلة",
    principle2Title: "فرق خبيرة", principle2Text: "أكثر من 320 متخصصاً ماهراً",
    learnMoreAbout: "اعرف المزيد عنا",
    yearsExcellence: "عاماً من", yearsExcellence2: "التميّز",
    
    // Services section
    servicesEyebrow: "قدراتنا",
    servicesTitle: "خبرة متكاملة. شريك واحد موثوق.",
    servicesText: "من الأعمال المدنية المعقدة إلى التشطيبات الدقيقة، تقدّم فرقنا متعددة التخصصات يقيناً كاملاً في المشروع.",
    viewDetails: "عرض التفاصيل", exploreAllServices: "استكشف جميع الخدمات",
    // Projects section
    projectsEyebrow: "مشاريعنا", projectsTitle: "مشاريع ترسم ملامح التقدم.",
    projectsText: "محفظة أعمال تشكّلت بالطموح التقني والتصميم الهادف والقيمة المستدامة.",
    viewAll: "عرض جميع المشاريع", noProjects: "لا توجد مشاريع مميزة في هذه الفئة حتى الآن.",
    
    // Why section
    whyEyebrow: "معيار شركة الرفايعة", whyTitle: "لماذا يختارنا العملاء.",
    whyText: "ثقافة تنفيذ قوامها المسؤولية والخبرة والالتزام بإتقان كل تفصيلة.",
    why1Big: "+26 سنة", why1Title: "خبرة موثوقة", why1Text: "عقود من التنفيذ الناجح عبر مشاريع متنوعة ومتطلبة.",
    why2Big: "صفر تنازلات", why2Title: "السلامة أولاً", why2Text: "إدارة استباقية للمخاطر تحمي أفرادنا وشركاءنا ومجتمعاتنا.",
    why3Big: "+320 خبيراً", why3Title: "فريق احترافي", why3Text: "كفاءات متعددة التخصصات تجمعها معايير عالية وهدف مشترك.",
    why4Big: "96%", why4Title: "التسليم في الموعد", why4Text: "تخطيط منضبط وضوابط شفافة تُبقي المشاريع في مسارها.",
    
    // Sectors page
    sectorsPageEyebrow: "القطاعات",
    sectorsPageTitle: "القطاعات التي نخدمها.",
    sectorsPageText: "استكشف خبراتنا عبر قطاعات متنوعة.",
    sectorDesc: "حلول هندسية وإنشائية متكاملة مصممة لتلبية الاحتياجات المحددة لهذا القطاع.",
    exploreProjects: "استكشف المشاريع",
    
    // Process
    processEyebrow: "كيف نعمل", processTitle: "مسار واضح من الرؤية إلى الواقع.",
    processSteps: ["الاستشارة","التخطيط","التصميم والهندسة","المشتريات","الإنشاء","الجودة والسلامة","التسليم"],
    // Quality
    qualityImageTitle: "كل قرار. كل تفصيلة.", qualityImageText: "تُقاس وفق أعلى المعايير.",
    qualityEyebrow: "التزاماتنا", qualityTitle: "الجودة والسلامة مسؤولية مدمجة في كل شيء.",
    quality1Title: "الجودة", quality1Text: "أنظمة تفتيش واختبار وضمان صارمة مدمجة في جميع مراحل التنفيذ.",
    quality2Title: "السلامة", quality2Text: "ثقافة الوقاية أولاً، مدعومة بالتدريب والقيادة والمساءلة الواضحة.",
    quality3Title: "الاستدامة", quality3Text: "مواد مسؤولة، وأساليب فعّالة، وتقليل الأثر البيئي.",
    qualityBtn: "التزاماتنا",
    // Certifications
    certEyebrow: "معتمدون للتنفيذ", certTitle: "معايير تستحق ثقتكم.",
    certText: "أنظمتنا وفرقنا تخضع لتقييمات مستقلة وفق المعايير الدولية المعتمدة.",
    cert1: "إدارة الجودة", cert2: "الصحة والسلامة المهنية",
    cert3: "الإدارة البيئية", cert4: "تصنيف المقاولين",
    trustedBy: "موثوقون من قِبل كبرى المؤسسات",
    // News
    newsEyebrow: "الأخبار والرؤى", newsTitle: "ما يحدث في شركة الرفايعة.",
    viewAllNews: "عرض جميع الأخبار", readStory: "اقرأ القصة",
    news1Cat: "أخبار الشركة", news1Date: "١٨ نوفمبر ٢٠٢٥", news1Title: "الرفايعة تفوز بعقد بنية تحتية رئيسي في عمان",
    news2Cat: "إنجاز مشروع", news2Date: "٠٢ أكتوبر ٢٠٢٥", news2Title: "إتمام الأعمال الإنشائية في حي الواحة التجاري",
    news3Cat: "الاستدامة", news3Date: "١٤ سبتمبر ٢٠٢٥", news3Title: "نعزز البناء المسؤول في جميع عملياتنا",
    // Final CTA
    ctaEyebrow: "ابدأ حواراً", ctaTitle1: "لديك مشروع في ذهنك؟",
    ctaTitle2: "لنبنِه معاً.",
    ctaText: "حدّثنا عن مشروعك واكتشف ما يمكن أن يقدمه شريك هندسي موثوق.",
        contactUs: "تواصل معنا",
    // About page
    aboutPageEyebrow: "شركة الرفايعة", aboutPageTitle: "تقدم هندسي. بناء ثقة.",
    aboutPageText: "منذ أكثر من 26 عاماً، نساهم في تشكيل البيئة العمرانية في المملكة من خلال تنفيذ مسؤول ودقيق وموثوق.",
    storyEyebrow: "قصتنا", storyTitle: "شركة أردنية بطموح راسخ.",
    storyLead: "تأسست الرفايعة في عمان عام 2002 بقناعة واضحة: الهندسة الأفضل تخلق نتائج أفضل للجميع.",
    storyP: "اليوم، نجمع أكثر من 320 متخصصاً في الإنشاء والبنية التحتية والأنظمة الكهروميكانيكية والتشطيبات وإدارة المشاريع. كان نموّنا مدروساً — قائماً على ثقة العملاء والقدرة التقنية والتنفيذ المتسق.",
    meetTeam: "تعرّف على فريقنا",
    visionTitle: "رؤيتنا", visionText: "أن نكون الشريك الهندسي والمقاول الأكثر ثقة في المملكة، معروفين بتشكيل أماكن مرنة ومستدامة.",
    missionTitle: "مهمتنا", missionText: "تنفيذ المشاريع بصرامة هندسية وشراكة شفافة والتزام راسخ بالسلامة والجودة والقيمة.",
    guidesEyebrow: "ما يوجهنا", guidesTitle: "قيم تظهر في أعمالنا.",
    values: ["النزاهة","التميّز","المسؤولية","التعاون"],
    valuesDesc: [
      "نتصرف بصدق وشفافية في كل علاقة.",
      "نرفع مستوى المعايير عبر الانضباط والتحسين المستمر.",
      "نتحمل مسؤولية النتائج، من الالتزام حتى الإنجاز.",
      "ننجح من خلال تبادل الخبرات والعمل كفريق واحد.",
    ],
    // Timeline
    journeyEyebrow: "مسيرتنا", journeyTitle: "نمو ثابت. وهدف واضح.",
    timeline: [
      ["2002","تأسيس الشركة في عمان"],
      ["2006","التوسع في البنية التحتية المدنية"],
      ["2014","الحصول على تصنيف الدرجة الأولى"],
      ["2020","إطلاق قسم الأنظمة الكهروميكانيكية المتكاملة"],
      ["2025","تسليم أكثر من 180 مشروعاً على مستوى المملكة"],
    ] as [string,string][],
    // Services page
    servicesPageEyebrow: "خدماتنا", servicesPageTitle: "قدرات متكاملة. تنفيذ استثنائي.",
    servicesPageText: "خبرات متعددة التخصصات، مجتمعة تحت شريك واحد مسؤول.",
    endToEndEyebrow: "خبرة شاملة", endToEndTitle: "كل ما يحتاجه مشروعك.",
    endToEndText: "يعمل متخصصونا كفريق واحد من التخطيط المبكر عبر الإنشاء والتشغيل والرعاية طويلة الأمد.",
    serviceBulletsA: ["سكني وتجاري","مرافق صناعية","مبانٍ حكومية","تسليم مفتاح"],
    serviceBulletsB: ["تنسيق التصميم","تنفيذ متخصص","ضمان الجودة","دعم دورة الحياة"],
    // Service detail
    sdEyebrow: "الإنشاء", sdTitle: "إنشاء المباني",
    sdText: "من المشاريع التجارية المعقدة إلى المباني العامة البارزة، نحوّل الخطط الطموحة إلى أصول تدوم.",
    onThisPage: "في هذه الصفحة",
    sdToc: ["نظرة عامة","ما نقوم به","القدرات","منهجيتنا","الجودة والسلامة","مشاريع ذات صلة","الأسئلة الشائعة"],
    sdOverviewEyebrow: "نظرة عامة على الخدمة", sdOverviewTitle: "تنفيذ إنشائي كامل، بلا تنازلات.",
    sdLead: "تدير فرق الإنشاء لدينا كل أبعاد التنفيذ — من التعبئة والأعمال الإنشائية عبر دمج الأنظمة الكهروميكانيكية والتشطيبات والتشغيل والتسليم.",
    sdP: "نجمع بين قيادة ميدانية مثبتة وضوابط مشروع منضبطة لحماية الجودة والبرنامج والميزانية والسلامة. يستفيد كل مشروع من تواصل واضح ومسؤولية واحدة.",
    sdWhatWeDo: "ما نقوم به",
    sdCaps: ["الإنشاء السكني","المباني التجارية","المرافق الصناعية","الحكومي والمدني","الرعاية الصحية والتعليم","التسليم المفتاحي"],
    sdCapText: "تخطيط وتنفيذ وتنسيق وضمان متكامل من قِبل متخصصين ذوي خبرة.",
    sdRelatedEyebrow: "أعمال ذات صلة", sdRelatedTitle: "الإنشاء في الواقع.",
    // Projects page
    projectsPageEyebrow: "مشاريعنا", projectsPageTitle: "مشاريع تم انجازها.",
    projectsPageText: "استكشف أعمالاً مختارة عبر القطاعات والمجتمعات التي نخدمها.",
    searchProjects: "ابحث في المشاريع", sortedByLatest: "الترتيب حسب الأحدث",
    projectsLabel: "مشروع", noMatch: "لا توجد مشاريع تطابق عوامل التصفية الحالية.",
    // Project detail
    completedLabel: "مكتمل", clientLabel: "العميل",
    projectTypeLabel: "نوع المشروع", builtupLabel: "المساحة المبنية",
    contractValueLabel: "قيمة العقد", durationLabel: "المدة", completionLabel: "تاريخ الإنجاز",
    projectOverviewEyebrow: "نظرة عامة على المشروع",
    projectOverviewTitle: "وجهة عمل مصممة هندسياً لحقبة جديدة.",
    projectOverviewLead: "حي الواحة التجاري مجمع متعدد الاستخدامات عالي الأداء يجمع بين مساحات مكتبية من الدرجة الأولى ومتاجر ومساحات عامة منسقة.",
    projectOverviewP: "قادت الرفايعة التنفيذ الإنشائي الكامل، بتنسيق نظام إنشائي معقد وبنية تحتية متقدمة للأنظمة الكهروميكانيكية وتشطيبات فاخرة وأعمال خارجية. يخلق المشروع المكتمل عنواناً تجارياً مميزاً وفعّالاً للرياض.",
    scopeEyebrow: "نطاق العمل", scopeTitle: "تنفيذ شامل.",
    scopeItems: ["الأعمال المدنية والإنشائية","الكهروميكانيكية والسباكة","التشطيبات الداخلية والخارجية","تنسيق المواقع والفضاء العام","الاختبار والتشغيل"],
    challengesEyebrow: "التحديات والحلول", challengesTitle: "حل التعقيد عبر التنسيق.",
    challengesP: "مع موقع حضري محدود وحزم متخصصة متعددة، كان التسلسل الدقيق ضرورياً. نفّذ فريقنا مراجعات BIM منسقة ولوجستيات في الوقت المناسب وتسليماً حسب المناطق لحماية البرنامج.",
    challengesQuote: "«مكّن التخطيط المتكامل الفريق من إكمال الحزمة الإنشائية قبل ثلاثة أسابيع من البرنامج الأساسي.»",
    
    // Company page
    companyPageEyebrow: "شركتنا", companyPageTitle: "فريق متكامل.",
    companyPageText: "تعرّف على الفريق والالتزامات وراء كل مشروع من مشاريع الرفايعة.",
    leadershipEyebrow: "الفريق", leadershipTitle: "قيادة بالخبرة. ووحدة بالهدف.",
    leadershipText: "يجمع فريق قيادتنا بين المعرفة المحلية العميقة والخبرة متعددة التخصصات في المشاريع.",
    teamRoles: [
  "مدير العام",
  "مدير المشاريع",
  "مدير الهندسة",
  "مدير المالي",
],
    execLeadership: "الفريق التنفيذي",
    
    // News page
    newsPageEyebrow: "الأخبار والرؤى", newsPageTitle: "أفكار وتقدم ورؤى.",
    newsPageText: "تحديثات من مشاريعنا وفريقنا وقطاع الهندسة الأوسع.",
    industryInsights: "رؤى القطاع",
    newsItems: [
      "كيف يغيّر التنسيق الرقمي تنفيذ المشاريع",
      "هندسة بنية تحتية مرنة للمدن النامية",
      "خمسة مبادئ لمواقع إنشاء أكثر أماناً",
    ],
    // FAQ
    faqEyebrow: "الأسئلة الشائعة", faqTitle: "ما الذي تودّ معرفته؟",
    faqQuestions: [
      ["ما أنواع المشاريع التي تنفذها الرفايعة؟","ننفذ مشاريع سكنية وتجارية وصناعية وبنية تحتية وضيافة ورعاية صحية وتعليمية وحكومية في جميع أنحاء المملكة العربية السعودية."],
      ["هل تقدمون خدمات التصميم والتنفيذ؟","نعم. تستطيع فرقنا المتكاملة إدارة تنسيق التصميم والهندسة والمشتريات والإنشاء والتشغيل والتسليم بموجب عقد واحد."],
      ["كيف أطلب عرض سعر لمشروع؟","استخدم نموذج طلب عرض السعر وشارك تفاصيل المشروع المتاحة. سيرد فريق تطوير الأعمال خلال يومي عمل."],
      ["هل تقومون بأعمال الصيانة والترميم؟","نعم. نقدم خدمات الصيانة المخططة والاستباقية وإدارة المرافق وإعادة التأهيل والتشطيب والترميم."],
    ] as [string,string][],
    faqPageEyebrow: "الأسئلة الشائعة", faqPageTitle: "إجابات واضحة. قرارات أفضل.",
    faqPageText: "إجابات عن الأسئلة الشائعة حول خدماتنا ومنهجيتنا في التنفيذ والعمل مع الرفايعة.",
    // Downloads
    downloadsEyebrow: "المصادر", downloadsTitle: "المستندات والتحميلات.",
    downloadItems: ["الملف التعريفي للشركة 2025","الكتيب التعريفي","الشهادات والاعتمادات","وثيقة التأهيل المسبق","سياسة الجودة","سياسة الصحة والسلامة"],
    downloadsPageEyebrow: "التحميلات", downloadsPageTitle: "موارد الشركة.",
    downloadsPageText: "اطّلع على أحدث المستندات التعريفية والسياسات ووثائق التأهيل المسبق.",
    // Form
    applyNow: "قدّم الآن", startConversation: "ابدأ حواراً",
    joinTeam: "انضم إلى فريقنا.", tellUsProject: "حدّثنا عن مشروعك.", howCanHelp: "كيف يمكننا المساعدة؟",
    formIntro: "شارك بعض التفاصيل وسيتواصل معك العضو المناسب من فريقنا خلال يومي عمل.",
    callUs: "تواصل معنا", emailUs: "راسلنا", headOffice: "المقر الرئيسي",
    headOfficeAddress: "المملكة الاردنية الهاشمية عمان - شارع ام السماق عمارة رقم 10",
    thankYou: "شكراً لتواصلك معنا.",
    thankYouText: "تم استلام طلبك. سيتواصل معك فريقنا قريباً.",
    sendAnother: "إرسال طلب آخر",
    fullName: "الاسم الكامل", yourFullName: "اسمك الكامل",
    emailAddress: "البريد الإلكتروني",
    companyName: "اسم الشركة",
    phoneNumber: "رقم الجوال", projectType: "نوع المشروع", selectProjectType: "اختر نوع المشروع",
    projectLocation: "موقع المشروع", cityRegion: "المدينة، المنطقة",
    estimatedArea: "المساحة التقديرية", squareMeters: "متر مربع",
    estimatedBudget: "الميزانية التقديرية", selectBudget: "اختر نطاق الميزانية",
    position: "الوظيفة", linkedin: "الملف على LinkedIn",
    coverLetter: "رسالة التقديم", projectDesc: "وصف المشروع / الرسالة",
    projectPlaceholder: "حدّثنا عن متطلباتك...",
    uploadCv: "ارفع سيرتك الذاتية", uploadDocs: "ارفع المخططات أو جدول الكميات أو المستندات",
    fileTypes: "PDF, DOCX, DWG أو ZIP · الحد الأقصى 20 ميجابايت",
    privacyAgree: "بالإرسال، أنت توافق على سياسة الخصوصية.",
    submitApplication: "إرسال الطلب", submitRequest: "إرسال الطلب", sendMessage: "إرسال الرسالة",
    construction: "إنشاء", infrastructure: "بنية تحتية", mep: "كهروميكانيكية", fitOut: "تشطيبات",
    budget1: "١ – ٥ مليون ريال", budget2: "٥ – ٢٥ مليون ريال", budget3: "أكثر من ٢٥ مليون ريال",
    // Quote/Contact
    quoteEyebrow: "طلب عرض سعر", quoteTitle: "لنحوّل مشروعك إلى واقع.",
    quoteText: "شارك متطلبات مشروعك. سيراجعها فريقنا بعناية ويرد بالخطوات التالية المناسبة.",
    contactEyebrow: "تواصل معنا", contactTitle: "نحن مستعدون للاستماع.",
    contactText: "سواء كان لديك مشروع أو فرصة شراكة أو سؤال، يسعدنا التواصل معك.",
    headOfficeLocation: "المقر الرئيسي لشركه الرفايعة", kingFahdRoad: "عمان - شارع ام السماق عمارة رقم 10",
    // Footer
    footerCompany: "الشركة", footerServices: "الخدمات", footerProjects: "المشاريع", footerResources: "المصادر",
    footerCompanyLinks: ["من نحن","فريقنا","الشهادات"],
    footerServicesLinks: ["الإنشاء","البنية التحتية","الكهروميكانيكية","الصيانة"],
    footerProjectsLinks: ["جميع المشاريع","مشاريع قيد التنفيذ","المشاريع المكتملة"],
    footerResourcesLinks: ["الملف التعريفي","الأخبار والرؤى","الأسئلة الشائعة","التحميلات"],
    footerContact: "تواصل معنا", footerAddress: "المملكة الاردنية الهاشمية \n  عمان - شارع ام السماق عمارة رقم 10",
    copyright: "© 2027 شركة الرفايعة للهندسة والمقاولات",
    privacyPolicy: "سياسة الخصوصية", termsConditions: "الشروط والأحكام",
    madeForProgress: "صُنع من أجل التقدم.",
    // Category labels
        catAll: "الكل", catResidential: "قطاع سكني", catCommercial: "قطاع مصرفي",
    catIndustrial: "قطاع صرف صحي", catInfrastructure: "قطاع خاص",
    catIndustrialNew: "قطاع صناعي", /* 👈 أضفنا هذا السطر */
    catHospitality: "ضيافة", catHealthcare: "رعاية صحية",
    catEducation: "تعليم", catGovernment: "قطاع حكومي",
    catCompleted: "مكتمل", catOngoing: "قيد التنفيذ", catUpcoming: "قادم",
    jordan: "المملكة الاردنية الهاشمية", amman: "عمان",
    Irbid: "اربد", alKhobar: "الخبر",
    companyProfile: "الملف التعريفي", newsAndInsights: "الأخبار والرؤى",
    ourTeam: "فريقنا", certifications: "الشهادات",
    qualitySafety: "الجودة والسلامة", sustainability: "الاستدامة",
  },
} as const;

type Dict = typeof dictionary.en;

// ========== SERVICE ITEMS ==========
const serviceItems: { icon: IconName; name: Record<Lang, string>; desc: Record<Lang, string> }[] = [
  { icon: "building", name: { en: "Building Construction", ar: "إنشاء المباني" },
    desc: { en: "End-to-end delivery of landmark residential, commercial, and public buildings.", ar: "تنفيذ شامل للمباني السكنية والتجارية والعامة البارزة." } },
  { icon: "crane", name: { en: "Civil & Infrastructure", ar: "الأعمال المدنية والبنية التحتية" },
    desc: { en: "High-performance roads, utilities, earthworks, and urban infrastructure.", ar: "طرق ومرافق وأعمال ترابية وبنية تحتية حضرية عالية الأداء." } },
  { icon: "tools", name: { en: "MEP Solutions", ar: "حلول الأنظمة الكهروميكانيكية" },
    desc: { en: "Integrated mechanical, electrical, plumbing, HVAC, and fire protection systems.", ar: "أنظمة متكاملة للميكانيكا والكهرباء والسباكة والتكييف ومكافحة الحريق." } },
  { icon: "engineering", name: { en: "Engineering & PM", ar: "الهندسة وإدارة المشاريع" },
    desc: { en: "Disciplined design coordination, cost control, planning, and project leadership.", ar: "تنسيق منضبط للتصميم وضبط التكاليف والتخطيط وقيادة المشروع." } },
  { icon: "check", name: { en: "Finishing & Fit-Out", ar: "التشطيبات والديكور" },
    desc: { en: "Precision interiors and exterior finishes crafted to exacting standards.", ar: "تشطيبات داخلية وخارجية دقيقة وفق أعلى المعايير." } },
  { icon: "hardhat", name: { en: "Maintenance & Renovation", ar: "الصيانة والترميم" },
    desc: { en: "Proactive asset care, rehabilitation, and facility lifecycle support.", ar: "رعاية استباقية للأصول وإعادة تأهيل ودعم دورة حياة المرافق." } },
];



// ========== PROJECTS ==========
type Project = {
  name: Record<Lang, string>;
  place: Record<Lang, string>;
  type: Record<Lang, string>;
  year: string;
  status: Record<Lang, string>;
  image: string;
  album?: Record<Lang, string>; 
 featured?: boolean; 
};





const projects: Project[] = [

  // 👇 المشاريع السكنية 👇
  // الصورة الأولى (المميزة - تظهر في الرئيسية فقط)
  { name: { en: "Al-Gharaibeh Villa", ar: "فيلا د. منير الغرايبة" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Residential", ar: "قطاع سكني" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: villaImg1, featured: true,
    album: { en: "Al-Gharaibeh Villa", ar: "فيلا د. منير الغرايبة" } },
  // الصورة الثانية
  { name: { en: "Al-Gharaibeh Villa - View 2", ar: "فيلا د. منير الغرايبة" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Residential", ar: "قطاع سكني" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: villaImg2,
    album: { en: "Al-Gharaibeh Villa", ar: "فيلا د. منير الغرايبة" } },
  // الصورة الثالثة
  { name: { en: "Al-Gharaibeh Villa - View 3", ar: "فيلا د. منير الغرايبة" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Residential", ar: "قطاع سكني" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: villaImg3,
    album: { en: "Al-Gharaibeh Villa", ar: "فيلا د. منير الغرايبة" } },
  // الصورة الرابعة
  { name: { en: "Al-Gharaibeh Villa - View 4", ar: "فيلا د. منير الغرايبة" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Residential", ar: "قطاع سكني" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: villaImg4,
    album: { en: "Al-Gharaibeh Villa", ar: "فيلا د. منير الغرايبة" } },
  // الصورة الخامسة
  { name: { en: "Al-Gharaibeh Villa - View 5", ar: "فيلا د. منير الغرايبة" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Residential", ar: "قطاع سكني" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: villaImg5,
    album: { en: "Al-Gharaibeh Villa", ar: "فيلا د. منير الغرايبة" } },
  // الصورة السادسة
  { name: { en: "Al-Gharaibeh Villa - View 6", ar: "فيلا د. منير الغرايبة" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Residential", ar: "قطاع سكني" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: villaImg6,
    album: { en: "Al-Gharaibeh Villa", ar: "فيلا د. منير الغرايبة" } },
  // الصورة السابعة
  { name: { en: "Al-Gharaibeh Villa - View 7", ar: "فيلا د. منير الغرايبة" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Residential", ar: "قطاع سكني" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: villaImg7,
    album: { en: "Al-Gharaibeh Villa", ar: "فيلا د. منير الغرايبة" } },





  // 👇 مشاريع البنك الإسلامي الأردني 👇
  { name: { en: "Jordan Islamic Bank", ar: "البنك الإسلامي الأردني" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: bankImg3, featured: true,
    album: { en: "Jordan Islamic Bank", ar: "البنك الإسلامي الأردني" } },

  { name: { en: "Jordan Islamic Bank - Night View", ar: "البنك الإسلامي الأردني" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: bankImg1,
    album: { en: "Jordan Islamic Bank", ar: "البنك الإسلامي الأردني" } },

  { name: { en: "Jordan Islamic Bank - Office", ar: "البنك الإسلامي الأردني" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: bankImg2,
    album: { en: "Jordan Islamic Bank", ar: "البنك الإسلامي الأردني" } },



  // 👇 مشاريع البنك العربي الإسلامي (سحاب) 👇
  { name: { en: "Arab Islamic Bank - Sahab - Main", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg4, featured: true, // 👈 هنا جعلناها مميزة
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

  { name: { en: "Arab Islamic Bank - Sahab - View 1", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg1,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

  { name: { en: "Arab Islamic Bank - Sahab - View 2", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg2,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

  { name: { en: "Arab Islamic Bank - Sahab - View 3", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg3,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

  { name: { en: "Arab Islamic Bank - Sahab - View 5", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg5,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

  { name: { en: "Arab Islamic Bank - Sahab - View 6", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg6,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

  { name: { en: "Arab Islamic Bank - Sahab - View 7", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg7,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

  { name: { en: "Arab Islamic Bank - Sahab - View 7", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg8,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

    { name: { en: "Arab Islamic Bank - Sahab - View 7", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg9,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

    { name: { en: "Arab Islamic Bank - Sahab - View 7", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg10,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

    { name: { en: "Arab Islamic Bank - Sahab - View 7", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg11,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },


    { name: { en: "Arab Islamic Bank - Sahab - View 7", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg12,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },


    { name: { en: "Arab Islamic Bank - Sahab - View 7", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg13,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

    { name: { en: "Arab Islamic Bank - Sahab - View 7", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg14,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

    { name: { en: "Arab Islamic Bank - Sahab - View 7", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg15,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

  { name: { en: "Arab Islamic Bank - Sahab - View 7", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg16,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },

  { name: { en: "Arab Islamic Bank - Sahab - View 7", ar: "البنك العربي الإسلامي - سحاب" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Banking", ar: "قطاع مصرفي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: arabBankImg17,
    album: { en: "Arab Islamic Bank Sahab", ar: "البنك العربي الإسلامي - سحاب" } },



  // 👇 مشاريع مدرسة زينب الثانوية للبنات 👇

  { name: { en: "Zainab Secondary School for Girls", ar: "مدرسة زينب الثانوية للبنات" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: eduImg3, featured: true, // 👈 التعديل هنا
    album: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" } },

  { name: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: eduImg1,
    album: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" } },

  { name: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: eduImg2,
    album: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" } },

  { name: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: eduImg4,
    album: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" } },

  { name: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: eduImg5,
    album: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" } },

    { name: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: eduImg6,
    album: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" } },

    { name: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: eduImg7,
    album: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" } },
    
    { name: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: eduImg8,
    album: { en: "Zainab Secondary School", ar: "مدرسة زينب الثانوية للبنات" } },

    





  



  // 👇 مشاريع مدرسة طارق بن زياد 👇

  { name: { en: "Tariq Bin Ziyad School", ar: "مدرسة طارق بن زياد" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: tariqImg2, featured: true,
    album: { en: "Tariq Bin Ziyad School", ar: "مدرسة طارق بن زياد" } },

  { name: { en: "Tariq Bin Ziyad School - Courtyard", ar: "مدرسة طارق بن زياد" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: tariqImg1,
    album: { en: "Tariq Bin Ziyad School", ar: "مدرسة طارق بن زياد" } },

  { name: { en: "Tariq Bin Ziyad School - View 2", ar: "مدرسة طارق بن زياد" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: tariqImg3,
    album: { en: "Tariq Bin Ziyad School", ar: "مدرسة طارق بن زياد" } },

  { name: { en: "Tariq Bin Ziyad School - View 3", ar: "مدرسة طارق بن زياد" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: tariqImg4,
    album: { en: "Tariq Bin Ziyad School", ar: "مدرسة طارق بن زياد" } },

  { name: { en: "Tariq Bin Ziyad School - View 4", ar: "مدرسة طارق بن زياد" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: tariqImg5,
    album: { en: "Tariq Bin Ziyad School", ar: "مدرسة طارق بن زياد" } },

  { name: { en: "Tariq Bin Ziyad School - View 4", ar: "مدرسة طارق بن زياد" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: tariqImg6,
    album: { en: "Tariq Bin Ziyad School", ar: "مدرسة طارق بن زياد" } },

  { name: { en: "Tariq Bin Ziyad School - View 4", ar: "مدرسة طارق بن زياد" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: tariqImg7,
    album: { en: "Tariq Bin Ziyad School", ar: "مدرسة طارق بن زياد" } },

  { name: { en: "Tariq Bin Ziyad School - View 4", ar: "مدرسة طارق بن زياد" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: tariqImg8,
    album: { en: "Tariq Bin Ziyad School", ar: "مدرسة طارق بن زياد" } },







  // 👇 مشاريع (مركز الرقيم) 👇

  // الصورة المميزة
  { name: { en: "Al-Raqeem Health Center - North", ar: "مركز الرقيم الصحي الشامل" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: healthImg2, featured: true,
    album: { en: "Al-Raqeem Health Center", ar: "مركز الرقيم الصحي الشامل" } }, // 👈 تم إضافة الألبوم


  { name: { en: "Al-Raqeem Health Center", ar: "مركز الرقيم الصحي الشامل" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: healthImg1,
    album: { en: "Al-Raqeem Health Center", ar: "مركز الرقيم الصحي الشامل" } }, // 👈 تم حذف المسافة الزائدة وإضافة الألبوم

  
  { name: { en: "Zisar Project", ar: "مركز الرقيم الصحي الشامل" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: healthImg3,
    album: { en: "Al-Raqeem Health Center", ar: "مركز الرقيم الصحي الشامل" } }, // 👈 تم إضافة الألبوم


  { name: { en: "Zisar Project", ar: "مركز الرقيم الصحي الشامل" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: healthImg4,
    album: { en: "Al-Raqeem Health Center", ar: "مركز الرقيم الصحي الشامل" } }, // 👈 تم إضافة الألبوم
  

  { name: { en: "Zisar Project", ar: "مركز الرقيم الصحي الشامل" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: healthImg5,
    album: { en: "Al-Raqeem Health Center", ar: "مركز الرقيم الصحي الشامل" } }, // 👈 تم إضافة الألبوم  


  { name: { en: "Zisar Project", ar: "مركز الرقيم الصحي الشامل" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: healthImg6,
    album: { en: "Al-Raqeem Health Center", ar: "مركز الرقيم الصحي الشامل" } }, // 👈 تم إضافة الألبوم


  { name: { en: "Zisar Project", ar: "مركز الرقيم الصحي الشامل" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: healthImg7,
    album: { en: "Al-Raqeem Health Center", ar: "مركز الرقيم الصحي الشامل" } }, // 👈 تم إضافة الألبوم
  


  { name: { en: "Zisar Project", ar: "مركز الرقيم الصحي الشامل" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: healthImg8,
    album: { en: "Al-Raqeem Health Center", ar: "مركز الرقيم الصحي الشامل" } }, // 👈 تم إضافة الألبوم





    // 👇 مركز سيحان الصحي 👇


  { name: { en: "Sahjan Health Center", ar: "مركز سيحان الصحي" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: sahjanImg3, featured: true, // 👈 تم التعديل هنا
    album: { en: "Sahjan Health Center", ar: "مركز سيحان الصحي" } },

  { name: { en: "Sahjan Health Center", ar: "مركز سيحان الصحي" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: sahjanImg2,
    album: { en: "Sahjan Health Center", ar: "مركز سيحان الصحي" } },

  { name: { en: "Sahjan Health Center", ar: "مركز سيحان الصحي" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: sahjanImg1,
    album: { en: "Sahjan Health Center", ar: "مركز سيحان الصحي" } },


    { name: { en: "Sahjan Health Center", ar: "مركز سيحان الصحي" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: sahjanImg4,
    album: { en: "Sahjan Health Center", ar: "مركز سيحان الصحي" } },


  // 👇 سكن قضاة معان 👇

  { name: { en: "Ma'an Judges Housing - Side View", ar: "سكن قضاة معان" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2025", status: { en: "Ongoing", ar: "قيد التنفيذ" }, image: resImg4,
    album: { en: "Maan Judges Housing", ar: "سكن قضاة معان" } },

  { name: { en: "Ma'an Judges Housing", ar: "سكن قضاة معان" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2025", status: { en: "Completed", ar: "مكتمل" }, image: resImg1,
    album: { en: "Maan Judges Housing", ar: "سكن قضاة معان" } },

  { name: { en: "Ma'an Judges Housing - Right Wing", ar: "سكن قضاة معان" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: resImg3,
    album: { en: "Maan Judges Housing", ar: "سكن قضاة معان" } },

  { name: { en: "Ma'an Judges Housing - Facade", ar: "سكن قضاة معان" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: resImg2, featured: true,
    album: { en: "Maan Judges Housing", ar: "سكن قضاة معان" } },


  { name: { en: "Ma'an Judges Housing - Right Wing", ar: "سكن قضاة معان" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Government", ar: "قطاع حكومي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: resImg5,
    album: { en: "Maan Judges Housing", ar: "سكن قضاة معان" } },
  






  // 👇 مشاريع القطاع الحكومي (نون) 👇
  { name: { en: "Noon Factory - Main View", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg3, featured: true,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 1", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg1,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 2", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg2,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 4", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg4,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 5", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg5,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 6", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg6,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 7", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg7,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 8", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg8,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 9", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg9,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 10", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg10,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 11", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg11,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 12", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg12,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 13", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg13,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 14", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg14,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 15", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg15,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 16", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg16,
    album: { en: "Noon Factory", ar: "مصنع نون" } },

  { name: { en: "Noon Factory - View 17", ar: "مصنع نون" },
    place: { en: "Amman", ar: "عمان" }, type: { en: "Industrial", ar: "قطاع صناعي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: govImg17,
    album: { en: "Noon Factory", ar: "مصنع نون" } },
      





  // 👇 مشاريع قطاع صرف صحي (بئر وخزان الشوبك) 👇
  { name: { en: "Shobak Well and Reservoir", ar: "بئر وخزان الشوبك" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Educational", ar: "قطاع صرف صحي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakImg7, featured: true,
    album: { en: "Shobak Well and Reservoir", ar: "بئر وخزان الشوبك" } },

  { name: { en: "Shobak Well and Reservoir - View 1", ar: "بئر وخزان الشوبك" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Educational", ar: "قطاع صرف صحي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakImg8,
    album: { en: "Shobak Well and Reservoir", ar: "بئر وخزان الشوبك" } },

  { name: { en: "Shobak Well and Reservoir - View 2", ar: "بئر وخزان الشوبك" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Educational", ar: "قطاع صرف صحي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakImg1,
    album: { en: "Shobak Well and Reservoir", ar: "بئر وخزان الشوبك" } },

  { name: { en: "Shobak Well and Reservoir - View 3", ar: "بئر وخزان الشوبك" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Educational", ar: "قطاع صرف صحي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakImg2,
    album: { en: "Shobak Well and Reservoir", ar: "بئر وخزان الشوبك" } },

  { name: { en: "Shobak Well and Reservoir - View 4", ar: "بئر وخزان الشوبك" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Educational", ar: "قطاع صرف صحي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakImg3,
    album: { en: "Shobak Well and Reservoir", ar: "بئر وخزان الشوبك" } },

  { name: { en: "Shobak Well and Reservoir - View 5", ar: "بئر وخزان الشوبك" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Educational", ar: "قطاع صرف صحي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakImg4,
    album: { en: "Shobak Well and Reservoir", ar: "بئر وخزان الشوبك" } },

  { name: { en: "Shobak Well and Reservoir - View 6", ar: "بئر وخزان الشوبك" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Educational", ar: "قطاع صرف صحي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakImg5,
    album: { en: "Shobak Well and Reservoir", ar: "بئر وخزان الشوبك" } },

  { name: { en: "Shobak Well and Reservoir - View 7", ar: "بئر وخزان الشوبك" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Educational", ar: "قطاع صرف صحي" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakImg6,
    album: { en: "Shobak Well and Reservoir", ar: "بئر وخزان الشوبك" } },






  // 👇 مشاريع قطاع خاص (مطعم الشوبك السياحي) 👇

  { name: { en: "Shobak Tourist Restaurant", ar: "مطعم الشوبك السياحي" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Health", ar: "قطاع خاص" }, 
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakRest1, featured: true,
    album: { en: "Shobak Tourist Restaurant", ar: "مطعم الشوبك السياحي" } },

  { name: { en: "Shobak Tourist Restaurant - View 1", ar: "مطعم الشوبك السياحي" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Health", ar: "قطاع خاص" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakRest2,
    album: { en: "Shobak Tourist Restaurant", ar: "مطعم الشوبك السياحي" } },

  { name: { en: "Shobak Tourist Restaurant - View 2", ar: "مطعم الشوبك السياحي" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Health", ar: "قطاع خاص" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakRest3,
    album: { en: "Shobak Tourist Restaurant", ar: "مطعم الشوبك السياحي" } },

  { name: { en: "Shobak Tourist Restaurant - View 3", ar: "مطعم الشوبك السياحي" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Health", ar: "قطاع خاص" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakRest4,
    album: { en: "Shobak Tourist Restaurant", ar: "مطعم الشوبك السياحي" } },

  { name: { en: "Shobak Tourist Restaurant - View 4", ar: "مطعم الشوبك السياحي" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Health", ar: "قطاع خاص" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakRest5,
    album: { en: "Shobak Tourist Restaurant", ar: "مطعم الشوبك السياحي" } },

  { name: { en: "Shobak Tourist Restaurant - View 5", ar: "مطعم الشوبك السياحي" },
    place: { en: "Ma'an", ar: "معان" }, type: { en: "Health", ar: "قطاع خاص" },
    year: "2024", status: { en: "Completed", ar: "مكتمل" }, image: shobakRest6,
    album: { en: "Shobak Tourist Restaurant", ar: "مطعم الشوبك السياحي" } } // 👈 لاحظ: لا توجد فاصلة هنا
]; // 👈 القوس الوحيد الذي يغلق المصفوفة






// ========== ICON ==========
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    building: <><path d="M4 21V4h10v17M14 9h6v12M8 8h2M8 12h2M8 16h2M17 13h1M17 17h1M2 21h20" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    chevron: <><path d="m7 10 5 5 5-5" /></>,
    close: <><path d="M6 6l12 12M18 6 6 18" /></>,
    crane: <><path d="M5 21V4h12M3 7h17M8 4l4 3M17 7v5M14 12h6M17 12v4M2 21h7" /></>,
    download: <><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" /></>,
    engineering: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" /></>,
    hardhat: <><path d="M4 15a8 8 0 0 1 16 0M9 15V7m6 8V7M3 15h18v3H3z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    map: <><path d="M12 22s7-6 7-13a7 7 0 1 0-14 0c0 7 7 13 7 13z" /><circle cx="12" cy="9" r="2" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    phone: <><path d="M6 3h4l2 5-3 2a15 15 0 0 0 5 5l2-3 5 2v4c0 2-2 3-4 3A17 17 0 0 1 3 7c0-2 1-4 3-4z" /></>,
    play: <><circle cx="12" cy="12" r="10" /><path d="m10 8 6 4-6 4z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" /><path d="m9 12 2 2 4-5" /></>,
    tools: <><path d="m14 7 3-3 3 3-3 3M14 7l-9 9a2 2 0 0 0 3 3l9-9M5 5l4 4" /></>,
    users: <><circle cx="9" cy="8" r="4" /><path d="M2 21v-2a7 7 0 0 1 14 0v2M17 4a4 4 0 0 1 0 8M19 15a6 6 0 0 1 3 5" /></>,
    // 👇 الأيقونات الجديدة 👇
    facebook: <path fill="currentColor" stroke="none" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
    instagram: <path fill="currentColor" stroke="none" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />,
    whatsapp: <path fill="currentColor" stroke="none" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />,
    linkedin: <><path fill="currentColor" stroke="none" d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect fill="currentColor" stroke="none" x="2" y="9" width="4" height="12" /><circle fill="currentColor" stroke="none" cx="4" cy="4" r="2" /></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

// ========== LOGO ==========
function Logo({ light = false, clickable = true }: { light?: boolean; clickable?: boolean }) {
  const imgContent = (
    <img 
      src={logoImg} 
      alt="شركة الرفايعة للهندسة والمقاولات"
      style={{ 
        height: "400px", 
        width: "auto", 
        objectFit: "contain", 
        display: "block" 
      }} 
    />
  );

  // إذا كانت الخاصية clickable تساوي false (مثل حالة الفوتر)، نعرض صورة عادية بدون زر
  if (!clickable) {
    return (
      <div className={`logo ${light ? "logo-light" : ""}`} style={{ display: "flex", alignItems: "center", padding: 0, cursor: "default" }}>
        {imgContent}
      </div>
    );
  }

  // الوضع الافتراضي (مثل حالة الهيدر)، نعرض الزر القابل للضغط
  return (
    <button 
      className={`logo ${light ? "logo-light" : ""}`} 
      onClick={() => go("home")} 
      aria-label="Al-Rafaiah home"
      style={{
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: 0,
        display: "flex",
        alignItems: "center"
      }}
    >
      {imgContent}
    </button>
  );
}

function go(page: string) {
  window.location.hash = page;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function scrollToBottom() {
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

function Button({ children, variant = "primary", onClick, icon = true, type = "button", style }: {
  children: ReactNode; variant?: "primary" | "secondary" | "light" | "outline";
  onClick?: () => void; icon?: boolean; type?: "button" | "submit"; style?: React.CSSProperties;
}) {
  return <button type={type} className={`btn btn-${variant}`} onClick={onClick} style={style}>{children}{icon && <Icon name="arrow" />}</button>;
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span />{children}</div>;
}

function SectionHead({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return <div className={`section-head ${center ? "center" : ""}`}><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

// ========== NAVBAR ==========
function Navbar({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  
  const [langMenuOpen, setLangMenuOpen] = useState(false); 
  
  // 👇 1. الكود الجديد الخاص بإخفاء الهيدر عند النزول 👇
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      // إذا نزل المستخدم للأسفل أكثر من 100 بكسل، نخفي الهيدر
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsHidden(true);
      } else {
        // إذا صعد للأعلى، نظهر الهيدر
        setIsHidden(false);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  // 👆 نهاية الكود الجديد 👆
  
  // 👇 2. تعريف المرجع (Reference) للقائمة 👇
  const langMenuRef = useRef<HTMLDivElement>(null);

  // 👇 3. الكود الذي يغلق القائمة عند النقر خارجها 👇
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const t = dictionary[lang];
    const nav = [
    ["home", t.home], ["services", t.services], ["projects", t.projects],
     ["company", t.company], ["about", t.about], ["contact", t.contact], 
  ];
  const submenus: Record<string, string[]> = {
    services: lang === "ar"
      ? ["الإنشاء","البنية التحتية","الكهروميكانيكية","التشطيبات","الهندسة وإدارة المشاريع","الصيانة"]
      : ["Construction","Infrastructure","MEP","Finishing","Engineering & Project Management","Maintenance"],
    projects: lang === "ar"
      ? ["جميع المشاريع","مشاريع قيد التنفيذ","المشاريع المكتملة"]
      : ["All Projects","Ongoing Projects","Completed Projects"],
    company: lang === "ar"
      ? ["من نحن","فريقنا","الشهادات","الجودة والسلامة","الاستدامة"]
      : ["About Us","Our Team","Certifications","Quality & Safety","Sustainability"],
  };
  
  return (
    <>
      <div className="topbar">
        <div
          className="container topbar-inner"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px 20px',
            width: '100%',
            padding: '0 40px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
            <span><Icon name="mail" size={15} /> Eng.maher@rafaiahco.com</span>
            <span><Icon name="phone" size={15} /> (06) 552 5584</span>
          </div>
          <span>{t.workingHours}</span>
        </div>
      </div>

      {/* 👇 4. التعديل هنا: إضافة كلاس hide-navbar إذا كان isHidden صحيحاً 👇 */}
      <header className={`navbar ${isHidden ? "hide-navbar" : ""}`}>
        <div className="container nav-inner" style={{ direction: "ltr" }}>
          <Logo />
          
          <nav className="desktop-nav" aria-label="Main navigation" style={{ direction: lang === "ar" ? "rtl" : "ltr" }}>
            {nav.map(([id, label]) => (
              <div className="nav-item" key={id}>
                <button className={(location.hash.slice(1).split('?')[0] || "home") === id ? "active" : ""} onClick={() => id === "contact" ? scrollToBottom() : go(id)}>{label}
                </button>
              </div> ))}
            </nav>

          {/* 👇 الحاوية الخاصة بالأزرار (الترجمة + اطلب عرض سعر) 👇 */}
          <div className="nav-actions" style={{ direction: "ltr", display: "flex", alignItems: "center", gap: "35px" }}>
            
            {/* زر الترجمة */}
            <div ref={langMenuRef} style={{ position: "relative" }}>
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                style={{
                  display: "flex", alignItems: "center", gap: "8px",
                  border: "2px solid var(--line)", padding: "8px 17px",
                  borderRadius: "6px", background: "var(--white)",
                  fontWeight: "700", color: "var(--forest)", cursor: "pointer",
                  fontSize: "13px", transition: "0.3s"
                }}
              >
                {lang === "en" ? "English" : "العربية"} 
                <Icon name="chevron" size={14} />
              </button>
              
                          {/* القائمة المنسدلة للترجمة */}
              {langMenuOpen && (
                <div style={{
                  position: "absolute", top: "100%", left: 0, marginTop: "8px",
                  background: "white", boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                  borderRadius: "6px", border: "1px solid var(--line)",
                  width: "100%", zIndex: 100, overflow: "hidden", minWidth: "100px"
                }}>
                                  <button 
                    onClick={() => { setLang("ar"); setLangMenuOpen(false); }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#e5e7eb"; // 👈 لون رمادي أوضح للخلفية
                      e.currentTarget.style.color = "var(--brand)"; // 👈 تغيير لون النص للون الماركة
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "inherit";
                    }}
                    style={{ 
                      width: "100%", padding: "12px 10px", border: "none", background: "transparent", 
                      cursor: "pointer", textAlign: "center", fontSize: "13px", 
                      borderBottom: "2px solid #979797", 
                      fontWeight: lang === "ar" ? "bold" : "normal",
                      transition: "all 0.2s ease-in-out" // 👈 تحسين حركة التغيير لتشمل اللون
                    }}
                  >
                    العربية
                  </button>
                  <button 
                    onClick={() => { setLang("en"); setLangMenuOpen(false); }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#e5e7eb"; // 👈 لون رمادي أوضح للخلفية
                      e.currentTarget.style.color = "var(--brand)"; // 👈 تغيير لون النص للون الماركة
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "inherit";
                    }}
                    style={{ 
                      width: "100%", padding: "12px 10px", border: "none", background: "transparent", 
                      cursor: "pointer", textAlign: "center", fontSize: "13px", 
                      fontWeight: lang === "en" ? "bold" : "normal",
                      transition: "all 0.2s ease-in-out" // 👈 تحسين حركة التغيير لتشمل اللون
                    }}
                  >
                    English
                  </button>
                </div>
              )}
            </div>

            {/* زر اطلب عرض سعر */}
            <Button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}>{t.quote}</Button>
            
            {/* زر القائمة للموبايل */}
            <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(true)}><Icon name="menu" size={32} /></button>
          </div>
        </div>
      </header>
            {/* 👇 هذه الطبقة الشفافة تغلق القائمة عند الضغط عليها 👇 */}
            <div 
        className={`menu-overlay ${open ? "open" : ""}`} 
        onClick={() => setOpen(false)}
      ></div>

            {/* 👇 تم التعديل ليصبح العرض 50% 👇 */}
        <div className={`mobile-menu ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="mobile-top" style={{ direction: "ltr", justifyContent: "flex-end" }}>
        <button aria-label="Close menu" onClick={() => setOpen(false)}>
       {/* 👇 أضفنا size={32} هنا 👇 */}
       <Icon name="close" size={32} /> 
       </button>
       </div>
        <div className="mobile-links">{nav.filter(([id]) => id !== "contact").map(([id, label], i) => <button key={id} onClick={() => { go(id); setOpen(false); }}><span>0{i + 1}</span>{label}<Icon name="arrow" /></button>)}</div>
        <Button onClick={() => { scrollToBottom(); setOpen(false); }}>{t.quote}</Button>
      </div>
    </>
  );
}


// ========== STATS ==========
function Stats() {
  const t = dictionary[useLang()];
  // 👇 حذفنا المربع الخامس، وغيرنا المربع الثالث ليكون القطاعات
  const stats = [
    ["26+", t.statYears],
    ["180+", t.statCompleted],
    ["06", t.statSectors], 
    ["320+", t.statEngineers]
  ];
  return <section className="stats"><div className="container stats-grid">{stats.map(([n, l]) => <div className="stat" key={l}><strong>{n}</strong><span>{l}</span></div>)}</div></section>;
}

// ========== PROJECT CARD ==========
function ProjectCard({ project, large = false, onClickOverride, isListingPage = false }: { project: Project; large?: boolean; onClickOverride?: () => void; isListingPage?: boolean }) {
  const lang = useLang();
  const t = dictionary[lang];
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
    };
    if (zoom) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  const handleClick = () => {
    if (isListingPage) {
      setZoom(true);
    } else if (onClickOverride) {
      onClickOverride();
    } else {
      go("project-detail");
    }
  };

  return (
    <>
      <article
        className={`project-card ${large ? "project-large" : ""}`}
        onClick={handleClick}
        style={{ cursor: "pointer" }}
      >
        <img src={project.image} alt={project.name[lang]} />
        <div className="project-shade" />

        {!isListingPage && <div className="project-status">{t.catCompleted}</div>}

        <div className="project-info">
          <span>{project.type[lang]}</span>
          <h3>{project.name[lang]}</h3>
          <p><Icon name="map" size={16} /> {project.place[lang]}، {t.jordan}</p>

          {!isListingPage && (
            <button
              aria-label={`View ${project.name[lang]}`}
              style={{ width: "50px", height: "50px" }}
            >
              <Icon name="arrow" size={28} />
            </button>
          )}
        </div>
      </article>

      {zoom && (
        <div
          className="lightbox-overlay"
          onClick={(e) => {
            e.stopPropagation();
            setZoom(false);
          }}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="lightbox-close"
              onClick={(e) => {
                e.stopPropagation();
                setZoom(false);
              }}
              aria-label="Close"
            >
              <Icon name="close" size={26} />
            </button>

            <img
              src={project.image}
              alt={project.name[lang]}
              className="lightbox-img"
            />
          </div>
        </div>
      )}
    </>
  );
}

// ========== HOME ==========
function Home() {
  const lang = useLang();
  const t = dictionary[lang];
    const [filter, setFilter] = useState(0);
  // 👇 تم حذف t.catAll و "All" من المصفوفات 👇
  const filters = [t.catResidential, t.catCommercial, t.catIndustrial, t.catGovernment, t.catInfrastructure, t.catIndustrialNew];
  const filterValues = ["Residential", "Banking", "Educational", "Government", "Health", "Industrial"];
  // 👇 تم تعديل منطق العرض ليعتمد على الفلتر المختار مباشرة 👇
  const shown = projects.filter((p) => p.type.en === filterValues[filter] && p.featured === true);
  
  return (
    <main>
      <section className="hero">
        <img className="hero-bg" src={images.hero} alt={t.heroTitle} />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-cred"><span><Icon name="shield" size={17} /> {t.trusted}</span><span>{t.since}</span></div>
          <Eyebrow light>{t.heroEyebrow}</Eyebrow>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <div className="hero-actions">
            <Button 
              variant="light" 
              onClick={() => go("projects")} 
              style={{ minWidth: "300px", padding: "15px 40px", fontSize: "16px" }}
            >
              {t.explore}
            </Button>
          </div>
        </div>
        <div className="hero-side">{t.heroSide1} <span /> {t.heroSide2}</div>
        <button className="hero-scroll" onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}><span />{t.scroll}</button>
      </section>
      
      <Stats />

      {/* قسم من نحن */}
      <section className="section about-section" id="about">
        <div className="container split">
          <div className="about-visual">
            <img src={images.construction} alt={t.aboutTitle} />
            <div className="experience"><strong>26</strong><span>{t.yearsExcellence}<br />{t.yearsExcellence2}</span></div>
          </div>
          <div className="about-copy">
            <SectionHead eyebrow={t.aboutEyebrow} title={t.aboutTitle} />
            <p className="lead">{t.aboutLead}</p>
            <p>{t.aboutP}</p>
            <div className="principles">
              <div><Icon name="shield" /><span><b>{t.principle1Title}</b><small>{t.principle1Text}</small></span></div>
              <div><Icon name="users" /><span><b>{t.principle2Title}</b><small>{t.principle2Text}</small></span></div>
            </div>
          </div>
        </div>
      </section>

      {/* 👇 هنا تم إضافة الخط الأسود أعلى قسم المشاريع 👇 */}
            <section className="section projects-section" style={{ borderTop: "4px solid var(--line)", paddingTop: "90px" }}>
        <div className="container">
          <div className="head-row"><SectionHead eyebrow={t.projectsEyebrow} title={t.projectsTitle} text={t.projectsText} /></div>
          <div className="filter-row" role="tablist">{filters.map((item, i) => <button role="tab" aria-selected={filter === i} className={filter === i ? "active" : ""} onClick={() => setFilter(i)} key={item}>{item}</button>)}</div>
                    <div className="projects-grid">
            {shown.length ? shown.map((p, i) => (
              <ProjectCard 
                project={p} 
                key={p.name.en} 
                onClickOverride={() => go(`projects?filter=${p.type.en}`)} 
              />
            )) : <div className="empty">{t.noProjects}</div>}
          </div>
        </div>
      </section>

      
      
      {/* قسم التواصل الأخير */}
      <FinalCta />
    </main>
  );
}


// ========== QUALITY ==========
function Quality() {
  const t = dictionary[useLang()];
  return (
    <section className="quality">
      <div className="quality-content"><Eyebrow light>{t.qualityEyebrow}</Eyebrow><h2>{t.qualityTitle}</h2>
        <div className="quality-list">{[["01", t.quality1Title, t.quality1Text],["02", t.quality2Title, t.quality2Text],["03", t.quality3Title, t.quality3Text]].map(([n, title, text]) => <div key={title}><span>{n}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
        
      </div>
    </section>
  );
}



// ========== NEWS ==========
function News() {
  const t = dictionary[useLang()];
  const posts: [string,string,string,string][] = [
    [t.news1Cat, t.news1Date, t.news1Title, images.construction],
    [t.news2Cat, t.news2Date, t.news2Title, images.commercial],
    [t.news3Cat, t.news3Date, t.news3Title, images.civic],
  ];
  return <section className="section news"><div className="container"><div className="head-row"><SectionHead eyebrow={t.newsEyebrow} title={t.newsTitle} /><Button variant="secondary" onClick={() => go("news")}>{t.viewAllNews}</Button></div><div className="news-grid">{posts.map(([category, date, title, img]) => <article className="news-card" key={title}><div><img src={img} alt="" /><span>{category}</span></div><small>{date}</small><h3>{title}</h3><button onClick={() => go("news")}>{t.readStory} <Icon name="arrow" /></button></article>)}</div></div></section>;
}

// ========== FINAL CTA ==========
function FinalCta() {
  const t = dictionary[useLang()];
  return (
    <section className="final-cta" style={{ backgroundColor: "#102d25", borderBottom: "1px solid rgba(255, 255, 255, .12)" }}>
      <div className="container">
        <div>
          <Eyebrow light>{t.ctaEyebrow}</Eyebrow>
          {/* 👇 تم تغيير لون العنوان إلى الأبيض هنا 👇 */}
          <h2 style={{ color: "#ffffff" }}>
            {t.ctaTitle1}<br />{t.ctaTitle2}
          </h2>
        </div>
        <div>
          {/* 👇 تم تغيير لون النص إلى الأبيض هنا 👇 */}
          <p style={{ color: "#ffffff" }}>{t.ctaText}</p>
          <span>
            <Button 
             variant="primary" 
             onClick={scrollToBottom}
             style={{ minWidth: "310px", padding: "16px 100px", fontSize: "16px" }}
             >
               {t.contactUs}
            </Button>
          </span>
        </div>
      </div>
    </section>
  );
}

// ========== PAGE HERO ==========
function PageHero({ eyebrow, title, text, image = images.skyline }: { eyebrow: string; title: string; text: string; image?: string }) {
  const t = dictionary[useLang()];
  return <section className="page-hero"><img src={image} alt="" /><div className="page-hero-overlay" /><div className="container"><Eyebrow light>{eyebrow}</Eyebrow><h1>{title}</h1><p>{text}</p></div></section>;
}

// ========== ABOUT PAGE ==========
function AboutPage() {
  const lang = useLang(); // 👈 أضفنا هذا السطر لمعرفة اللغة
  const t = dictionary[lang];
  return <main>
    <PageHero eyebrow={t.aboutPageEyebrow} title={t.aboutPageTitle} text={t.aboutPageText} />
    
       {/* 👇 قسم الشهادة (تم إنزاله للأسفل) 👇 */}
    {/* 👇 1. زدنا الـ padding العلوي للقسم بالكامل من 60 إلى 120 👇 */}
    <section style={{ padding: "120px 20px 80px 20px", backgroundColor: "#ffffff" }}>
      <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        
        {/* عنوان الشهادة */}
        <h2 style={{ 
          fontSize: "28px", 
          color: "var(--forest)", 
          marginBottom: "50px", /* 👈 2. زدنا المسافة بين العنوان والصورة من 30 إلى 50 */
          textAlign: "center",
          fontWeight: "bold"
        }}>
          {lang === "ar" ? "شهادة تصنيف المقاولين" : "Contractor Classification Certificate"}
        </h2>

        {/* الصورة */}
        <img 
          src={certImg} 
          alt="شهادة تصنيف المقاولين" 
          style={{ 
            maxWidth: "100%", 
            width: "1100px", 
            height: "auto", 
            boxShadow: "0 15px 40px rgba(0,0,0,0.15)", 
            borderRadius: "10px", 
            border: "2px solid var(--brand)",
            marginTop: "20px" /* 👈 3. دفعنا الصورة نفسها لأسفل قليلاً */
          }} 
        />
      </div>
    </section>

    {/* 1. قسم قصتنا */}
    <section className="section">
      <div className="container split">
        <div className="about-copy">
          <SectionHead eyebrow={t.storyEyebrow} title={t.storyTitle} />
          <p className="lead">{t.storyLead}</p>
          <p>{t.storyP}</p>
          <Button variant="secondary" onClick={() => go("company")} style={{ marginTop: "40px" }}>{t.meetTeam}</Button>
        </div>
                <div className="about-visual" style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center",  padding: "15px" }}>
          <img 
            src={commercialCertImg} 
            alt={t.storyTitle} 
            style={{ 
              width: "100%", 
              height: "auto", 
              maxHeight: "580px", 
              objectFit: "contain", /* 👈 هذا السطر يمنع قص الشهادة ويظهرها كاملة */
              boxShadow: "" 
            }} 
          />
        </div>
      </div>
    </section>


    {/* 3. قسم التواصل */}
    <FinalCta />
  </main>;
}

// ========== TIMELINE ==========
function Timeline() {
  const t = dictionary[useLang()];
  return <section className="section timeline"><div className="container"><SectionHead eyebrow={t.journeyEyebrow} title={t.journeyTitle} /><div className="timeline-grid">{t.timeline.map(([year, text]) => <div key={year}><strong>{year}</strong><i /><p>{text}</p></div>)}</div></div></section>;
}

// ========== SERVICES PAGE ==========
function ServicesPage() {
  const lang = useLang();
  const t = dictionary[lang];
  return (
    <main>
      <PageHero eyebrow={t.servicesPageEyebrow} title={t.servicesPageTitle} text={t.servicesPageText} image={images.detail} />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t.endToEndEyebrow} title={t.endToEndTitle} text={t.endToEndText} />
          
          <div className="service-list">
            {serviceItems.map((s, i) => (
              <article key={s.name.en}>
                <span>0{i + 1}</span>
                
                {/* 👇 كبرنا الأيقونة الرئيسية من 34 إلى 48 👇 */}
                <div className="service-icon">
                  <Icon name={s.icon} size={48} />
                </div>
                
                <div>
                  <h2>{s.name[lang]}</h2>
                  <p>{s.desc[lang]}</p>
                  <ul>
                    {/* 👇 كبرنا أيقونة الصح من 16 إلى 22 👇 */}
                    {(i < 2 ? t.serviceBulletsA : t.serviceBulletsB).map(x => (
                      <li key={x}>
                        <Icon name="check" size={22} />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 👇 استبدلنا <button> بـ <div> ليكون مجرد شكل، وكبرنا السهم 👇 */}
                <div className="service-decorative-arrow">
                  <Icon name="arrow" size={32} />
                </div>
              </article>
            ))}
          </div>
          
        </div>
      </section>
      <FinalCta />
    </main>
  );
}

// ========== SERVICE DETAIL ==========
function ServiceDetail() {
  const t = dictionary[useLang()];
  return <main><PageHero eyebrow={t.sdEyebrow} title={t.sdTitle} text={t.sdText} image={images.construction} />
    <section className="section"><div className="container detail-layout"><aside><b>{t.onThisPage}</b>{t.sdToc.map(x => <a href={`#${x}`} key={x}>{x}</a>)}</aside><div><SectionHead eyebrow={t.sdOverviewEyebrow} title={t.sdOverviewTitle} /><p className="lead">{t.sdLead}</p><p>{t.sdP}</p><h2 className="content-title">{t.sdWhatWeDo}</h2><div className="capability-grid">{t.sdCaps.map((x, i) => <div key={x}><span>0{i + 1}</span><h3>{x}</h3><p>{t.sdCapText}</p></div>)}</div></div></div></section><Quality /><section className="section"><div className="container"><SectionHead eyebrow={t.sdRelatedEyebrow} title={t.sdRelatedTitle} /><div className="project-row">{projects.slice(0, 3).map(p => <ProjectCard key={p.name.en} project={p} />)}</div></div></section><FaqSection /><FinalCta /></main>;
}

// ========== PROJECTS PAGE ==========
function ProjectsPage({ initialFilter }: { initialFilter?: string | null }) {
  const lang = useLang();
  const t = dictionary[lang];
  const [term, setTerm] = useState("");
  
  const filters = [t.catResidential, t.catCommercial, t.catIndustrial, t.catGovernment, t.catInfrastructure, t.catIndustrialNew];
  const filterValues = ["Residential", "Banking", "Educational", "Government", "Health", "Industrial"];
  

  // تعيين الفلتر الافتراضي بناءً على الرابط أو "سكني"
  const [type, setType] = useState(
    initialFilter && filterValues.includes(initialFilter) ? initialFilter : "Residential"
  );

  // تحديث الفلتر إذا تغير الرابط
  useEffect(() => {
    if (initialFilter && filterValues.includes(initialFilter)) {
      setType(initialFilter);
    } else if (!initialFilter) {
      setType("Residential");
    }
  }, [initialFilter]);

  const visible = projects.filter(p => p.type.en === type && p.name[lang].toLowerCase().includes(term.toLowerCase()));

    // تجميع المشاريع حسب اسم الألبوم
  const groupedProjects = visible.reduce((acc, project) => {
    const key = project.album ? project.album[lang] : project.name[lang]; // إذا لم يوجد ألبوم، نستخدم اسم المشروع
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(project);
    return acc;
  }, {} as Record<string, Project[]>);

  return (
    <main>
      
      <section className="section project-listing" style={{ paddingTop: "50px" }}> {/* 👈 تقليل المسافة العلوية للقسم */}
  <div className="container">
             <div className="search-bar" style={{ marginBottom: "40px" }}>
            <label style={{ width: "100%" }}>
              <Icon name="search" size={28} /> {/* 👈 تم تكبير الأيقونة هنا */}
              <input value={term} onChange={e => setTerm(e.target.value)} placeholder={t.searchProjects} />
            </label>
          </div>

          <div className="filter-row" role="tablist">
            {filters.map((item, i) => (
              <button 
                role="tab" 
                aria-selected={type === filterValues[i]} 
                className={type === filterValues[i] ? "active" : ""} 
                onClick={() => setType(filterValues[i])} 
                key={item}
              >
                {item}
              </button>
            ))}
          </div>

                <div className="result-count">
            {lang === "ar" 
              ? `عدد المشاريع: ${Object.keys(groupedProjects).length}` 
              : `Number of projects: ${Object.keys(groupedProjects).length}`} 
          </div>
          
          {/* 👇 هنا نستخدم groupedProjects بدلاً من visible 👇 */}
{Object.entries(groupedProjects).map(([albumName, groupProjects]) => (
  <div key={albumName} style={{ marginBottom: '60px' }}>
    {/* 👇 هذا هو العنوان الرئيسي الذي سيظهر مرة واحدة فوق الصور 👇 */}
    <h2 style={{ 
      fontSize: '26px', 
      color: 'var(--forest)', 
      borderBottom: '3px solid var(--brand)', 
      paddingBottom: '10px', 
      marginBottom: '20px',
      display: 'inline-block',
      fontWeight: 'bold'
    }}>
      {albumName}
    </h2>
    
    <div className="listing-grid">
      {groupProjects.map(p => <ProjectCard key={p.name.en} project={p} isListingPage={true} />)}
    </div>
  </div>
))}
          
          {!visible.length && <div className="empty"><Icon name="search" size={32} />{t.noMatch}</div>}
          
        </div>
      </section>
      
      <FinalCta />
    </main>
  );
}

// ========== PROJECT DETAIL ==========
function ProjectDetail() {
  const lang = useLang();
  const t = dictionary[lang];
  const p = projects[0];
  const facts: [string,string][] = [
    [t.clientLabel, lang === "ar" ? "شركة الواحة للتطوير" : "Al Waha Development Co."],
    [t.projectTypeLabel, p.type[lang]],
    [t.builtupLabel, "86,000 m²"],
    [t.contractValueLabel, lang === "ar" ? "480 مليون ريال" : "SAR 480M"],
    [t.durationLabel, lang === "ar" ? "30 شهراً" : "30 Months"],
    [t.completionLabel, lang === "ar" ? "سبتمبر 2024" : "September 2024"],
  ];
  return <main>
    <section className="project-hero"><img src={images.commercial} alt={p.name[lang]} /><div className="project-shade" /><div className="container"><span className="project-status">{t.completedLabel} · {p.year}</span><h1>{p.name[lang]}</h1><p><Icon name="map" /> {p.place[lang]}، {t.jordan}</p></div></section>
    <section className="project-facts"><div className="container">{facts.map(([a,b]) => <div key={a}><span>{a}</span><b>{b}</b></div>)}</div></section>
    <section className="section"><div className="container editorial"><Eyebrow>{t.projectOverviewEyebrow}</Eyebrow><h2>{t.projectOverviewTitle}</h2><div><p className="lead">{t.projectOverviewLead}</p><p>{t.projectOverviewP}</p></div></div></section>
    <section className="project-gallery"><img src={images.concrete} alt="" /><img src={images.civic} alt="" /><img src={images.detail} alt="" /></section>
    <section className="section"><div className="container detail-layout"><div><SectionHead eyebrow={t.scopeEyebrow} title={t.scopeTitle} /><div className="scope-list">{t.scopeItems.map((x,i) => <div key={x}><span>0{i+1}</span><b>{x}</b></div>)}</div></div><div><SectionHead eyebrow={t.challengesEyebrow} title={t.challengesTitle} /><p>{t.challengesP}</p><blockquote>{t.challengesQuote}</blockquote></div></div></section><FinalCta />
  </main>;
}

// ========== SECTORS PAGE ==========
function SectorsPage() {
  const t = dictionary[useLang()];
  const sectors = [t.catResidential,t.catCommercial,t.catIndustrial,t.catInfrastructure,t.catHealthcare,t.catEducation,t.catGovernment];
  return <main><PageHero eyebrow={t.sectorsPageEyebrow} title={t.sectorsPageTitle} text={t.sectorsPageText} /><section className="section"><div className="container sectors-page">{sectors.map((x,i) => <article key={x}><img src={[images.residential, images.commercial, images.concrete, images.detail, images.civic, images.construction][i%6]} alt="" /><div><span>0{i+1}</span><h2>{x}</h2><p>{t.sectorDesc}</p><button onClick={() => go("projects")}>{t.exploreProjects} <Icon name="arrow" /></button></div></article>)}</div></section><FinalCta /></main>;
}

// ========== COMPANY PAGE ==========
function CompanyPage() {
  const lang = useLang();
  const t = dictionary[lang];
  
  // تعريف الأشخاص مع أدوارهم وصورهم (الصورة اختيارية)
  // تعريف الأشخاص مع أدوارهم وصورهم
  // تعريف الأشخاص مع أدوارهم وصورهم (الصورة اختيارية)
const maher: [string, string, string] = ["Maher Al-Rafaiah", t.teamRoles[0], maherImg];
const anasRafaiah: [string, string, string?] = ["Anas Al-Rafaiah", t.teamRoles[1], anasImg];
const anasRawashdeh: [string, string, string?] = ["Anas Al-Rawashdeh", t.teamRoles[2], anas2Img];
const moataz: [string, string, string?] = ["Moataz Abu Sanobar", t.teamRoles[3], moatazImg];

const team: [string, string, string?][] = [maher, anasRafaiah, anasRawashdeh, moataz];

  return (
    <main>
      <PageHero eyebrow={t.companyPageEyebrow} title={t.companyPageTitle} text={t.companyPageText} image={images.team} />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t.leadershipEyebrow} title={t.leadershipTitle} text={t.leadershipText} />
          <div className="team-grid" style={{ gap: "60px" }}>
            {team.map(([name, role, img], i) => (
              <article key={name} style={{ textAlign: 'left', direction: 'ltr' }}>
                
                {/* 👇 الحاوية هنا تأخذ كلاسات التصميم الأصلية (portrait) لكي تأخذ نفس المقاس القديم بالزبط 👇 */}
                <div 
                  className={`portrait portrait-${i}`} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    overflow: 'hidden', // يمنع خروج الصورة عن الإطار
                    padding: 0 // إزالة أي مسافات داخلية لتملأ الصورة المربع بالكامل
                  }}
                >
                  {img ? (
                    <img 
                      src={img} 
                      alt={name} 
                      style={{ 
                        width: '100%', // العرض 100% من المربع
                        height: '100%', // الطول 100% من المربع
                        objectFit: 'cover', // لملء المربع بالكامل دون تشويه الصورة
                        display: 'block'
                      }} 
                    />
                  ) : (
                    <Icon name="users" size={48} />
                  )}
                </div>

                <h3 style={{ textAlign: 'left' }}>{name}</h3>
                <p style={{ textAlign: 'left' }}>{role}</p>
                
              </article>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </main>
  );
}



// ========== NEWS PAGE ==========
function NewsPage() {
  const t = dictionary[useLang()];
  const cats = [t.catAll, t.news1Cat, t.news2Cat, t.news3Cat, langCat(), t.newsEyebrow, ""].filter(Boolean);
  const langCats = useLang() === "ar"
    ? ["الكل","أخبار الشركة","المشاريع","القطاع","الهندسة","الاستدامة","الفعاليات"]
    : ["All","Company News","Projects","Industry","Engineering","Sustainability","Events"];
  return <main><PageHero eyebrow={t.newsPageEyebrow} title={t.newsPageTitle} text={t.newsPageText} image={images.civic} /><section className="section"><div className="container"><div className="filter-row">{langCats.map((x,i) => <button className={i===0?"active":""} key={x}>{x}</button>)}</div><News /><div className="listing-grid">{projects.slice(0,3).map((p,i) => <article className="news-card" key={p.name.en}><div><img src={p.image} alt="" /><span>{t.industryInsights}</span></div><small>22 AUG 2025</small><h3>{t.newsItems[i]}</h3><button>{t.readStory} <Icon name="arrow" /></button></article>)}</div></div></section><FinalCta /></main>;
}
function langCat() { return ""; }

// ========== FAQ ==========
function FaqSection() {
  const t = dictionary[useLang()];
  const [open, setOpen] = useState(0);
  return <section className="section faq"><div className="container"><SectionHead eyebrow={t.faqEyebrow} title={t.faqTitle} /><div className="accordion">{t.faqQuestions.map(([q,a],i) => <div className={open===i?"open":""} key={q}><button aria-expanded={open===i} onClick={() => setOpen(open===i?-1:i)}><span>0{i+1}</span>{q}<Icon name={open===i?"close":"chevron"} /></button>{open===i&&<p>{a}</p>}</div>)}</div></div></section>;
}

function FaqPage() {
  const t = dictionary[useLang()];
  return <main><PageHero eyebrow={t.faqPageEyebrow} title={t.faqPageTitle} text={t.faqPageText} /><FaqSection /><FinalCta /></main>;
}

// ========== DOWNLOADS ==========
function Downloads() {
  const t = dictionary[useLang()];
  return <section className="section downloads"><div className="container"><SectionHead eyebrow={t.downloadsEyebrow} title={t.downloadsTitle} /><div>{t.downloadItems.map((x,i) => <article key={x}><span>PDF · {i+2}.4 MB</span><h3>{x}</h3><button aria-label={`Download ${x}`}><Icon name="download" /></button></article>)}</div></div></section>;
}
function DownloadsPage() {
  const t = dictionary[useLang()];
  return <main><PageHero eyebrow={t.downloadsPageEyebrow} title={t.downloadsPageTitle} text={t.downloadsPageText} /><FinalCta /></main>;
}

// ========== FORM ==========
const WEB3FORMS_ACCESS_KEY = "90393769-6c80-4b7e-8a02-468e2f0322ce";

function FormSection({ type }: { type: "quote" | "contact" | "career" }) {
  const lang = useLang();
  const t = dictionary[lang];
  const [sent, setSent] = useState(false);
  const isQuote = type === "quote";

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    
    // إضافة مفتاح الوصول الخاص بـ Web3Forms
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    
    // تحديد عنوان الرسالة
    const subject = type === "quote" ? "طلب عرض سعر جديد" : type === "career" ? "طلب توظيف جديد" : "رسالة تواصل جديدة";
    formData.append("subject", subject);

    try {
      // إرسال البيانات في الخلفية
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSent(true); // إظهار رسالة الشكر
      } else {
        alert("حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.");
      }
    } catch (error) {
      console.error(error);
      alert("تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت.");
    }
  };

  return (
    <section className="section form-section" id="application">
      <div className="container form-layout">
        <div>
          <Eyebrow>{type === "career" ? t.applyNow : t.startConversation}</Eyebrow>
          <h2>{type === "career" ? t.joinTeam : isQuote ? t.tellUsProject : t.howCanHelp}</h2>
          <p>{t.formIntro}</p>
          <div className="contact-block">
            <span><Icon name="phone" /><b>{t.callUs}</b><small>+962 079 5287728</small></span>
            <span><Icon name="mail" /><b>{t.emailUs}</b><small>Alrafaiah_co@hotmail.com</small></span>
            <span><Icon name="map" /><b>{t.headOffice}</b><small>{t.headOfficeAddress}</small></span>
          </div>
        </div>
        
        {sent ? (
          <div className="success">
            <Icon name="check" size={36} />
            <h3>{t.thankYou}</h3>
            <p>{t.thankYouText}</p>
            <Button onClick={() => setSent(false)}>{t.sendAnother}</Button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <div className="form-grid">
              <label>{t.fullName} *<input name="الاسم_الكامل" required placeholder={t.yourFullName} /></label>
              
              <label>
                {type === "career" ? `${t.emailAddress} *` : t.company}
                <input name="الشركة_أو_البريد" required={type === "career"} placeholder={type === "career" ? "name@email.com" : t.companyName} />
              </label>
              
              <label>{t.emailAddress} *<input name="البريد_الإلكتروني" required type="email" placeholder="name@company.com" /></label>
              
              <label>{t.phoneNumber} *<input name="رقم_الجوال" required type="tel" placeholder="+962 079 5287728" /></label>
              
              {isQuote && (
                <>
                  <label>{t.projectType}
                    <select name="نوع_المشروع" required defaultValue="">
                      <option value="" disabled>{t.selectProjectType}</option>
                      <option>{t.construction}</option>
                      <option>{t.infrastructure}</option>
                      <option>{t.mep}</option>
                      <option>{t.fitOut}</option>
                    </select>
                  </label>
                  
                  <label>{t.projectLocation}<input name="موقع_المشروع" placeholder={t.cityRegion} /></label>
                  <label>{t.estimatedArea}<input name="المساحة_التقديرية" placeholder={t.squareMeters} /></label>
                  
                  <label>{t.estimatedBudget}
                    <select name="الميزانية_التقديرية" defaultValue="">
                      <option value="" disabled>{t.selectBudget}</option>
                      <option>{t.budget1}</option>
                      <option>{t.budget2}</option>
                      <option>{t.budget3}</option>
                    </select>
                  </label>
                </>
              )}
              
              {type === "career" && (
                <>
                  <label>{t.position}
                    <select name="الوظيفة">
                      <option>{lang === "ar" ? "مهندس مدني" : "Civil Engineer"}</option>
                      <option>{lang === "ar" ? "مهندس موقع" : "Site Engineer"}</option>
                      <option>{lang === "ar" ? "مدير مشروع" : "Project Manager"}</option>
                    </select>
                  </label>
                  <label>{t.linkedin}<input name="لينكدإن" placeholder="linkedin.com/in/..." /></label>
                </>
              )}
              
              <label className="full">
                {type === "career" ? t.coverLetter : t.projectDesc} *
                <textarea name="الرسالة_أو_الوصف" required rows={6} placeholder={t.projectPlaceholder} />
              </label>
              
              <label className="upload full">
                <Icon name="download" />
                <span>
                  <b>{type === "career" ? t.uploadCv : t.uploadDocs}</b>
                  <small>{t.fileTypes}</small>
                </span>
                <input type="file" name="الملف_المرفق" />
              </label>
            </div>
            
            <div className="form-submit">
              <small>{t.privacyAgree}</small>
              <Button type="submit">
                {type === "career" ? t.submitApplication : isQuote ? t.submitRequest : t.sendMessage}
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}



// ========== FOOTER ==========
function Footer() {
  const lang = useLang();
  const t = dictionary[lang];
  
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <footer dir="ltr" style={{ textAlign: "left", backgroundColor: "#102d25", borderTop: "4px solid rgba(255, 255, 255, .12)", paddingTop: "60px" }}>
      
      <div className="container footer-top" style={{ paddingBottom: "50px", paddingTop: "40px" }}>
        
        <div 
          className="footer-brand" 
          style={{ 
            textAlign: "center", 
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: isMobile ? "50px" : "60px",
            marginBottom: "20px" 
          }}
        >
          
          <div className="footer-logo-wrapper">
            <Logo light clickable={false} />
          </div>

          {/* صف الأزرار (عمودين فقط الآن) */}
          <div style={{ 
            display: "flex", 
            flexDirection: isMobile ? "column" : "row", 
            gap: isMobile ? "40px" : "150px", 
            flexWrap: "wrap", 
            justifyContent: "center",
            width: "100%"
          }}>
            
            {/* العمود الأول: وسائل التواصل */}
            <div style={{ 
              display: "flex", 
              flexDirection: "column", 
              gap: isMobile ? "30px" : "40px", 
              alignItems: "center" 
            }}>
              
              <h4 style={{ color: "#d89d67", fontSize: "18px", fontWeight: "bold", margin: "0 0 5px 0", textAlign: "center" }}>
                 {lang === "ar" ? "وسائل التواصل" : "Communication channels"}
              </h4>

              <a href="https://web.facebook.com/profile.php?id=61595917270706" target="_blank" rel="noreferrer" aria-label="Facebook" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', backgroundColor: '#1877F2', color: 'white', border: 'none', borderRadius: '50px', padding: '10px 25px', cursor: 'pointer', width: '220px', gap: '12px', fontWeight: 'bold', fontSize: '15px', textDecoration: 'none' }}>
                <Icon name="facebook" size={24} /> Facebook
              </a>

              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color: 'white', border: 'none', borderRadius: '50px', padding: '10px 25px', cursor: 'pointer', width: '220px', gap: '12px', fontWeight: 'bold', fontSize: '15px', textDecoration: 'none' }}>
                <Icon name="instagram" size={24} /> Instagram
              </a>

              {/* 👇 تم نقل زر الخريطة هنا 👇 */}
              <a 
                href="https://maps.app.goo.gl/c3625mLumQZg5YDA9?g_st=afm" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Maps"
                style={{
                  display: 'flex', 
                  alignItems: 'center',
                  justifyContent: 'flex-start', 
                  backgroundColor: 'var(--brand)', 
                  color: 'white',
                  border: 'none',
                  borderRadius: '50px', 
                  padding: '10px 25px', 
                  cursor: 'pointer',
                  width: '220px',       
                  gap: '12px',           
                  fontWeight: 'bold',
                  fontSize: '15px',     
                  textDecoration: 'none',
                }}
              >
                <Icon name="map" size={24} />
                Maps
              </a>

            </div>


                        {/* العمود الثاني: وسائل الاتصال */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: isMobile ? "30px" : "40px",
              alignItems: "center"
            }}>
              
              <h4 style={{ color: "#d89d67", fontSize: "18px", fontWeight: "bold", margin: "0 0 5px 0", textAlign: "center" }}>
                  {lang === "ar" ? "وسائل الاتصال" : "Means of communication"}
              </h4>

              <a href="https://wa.me/962795287728" target="_blank" rel="noreferrer" aria-label="WhatsApp" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', backgroundColor: '#25D366', color: 'white', border: 'none', borderRadius: '50px', padding: '10px 25px', cursor: 'pointer', width: '220px', gap: '12px', fontWeight: 'bold', fontSize: '15px', textDecoration: 'none' }}>
                <Icon name="whatsapp" size={24} /> WhatsApp
              </a>

              <a href="tel:+9620795287728" aria-label="Call Us" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', backgroundColor: '#20c997', color: 'white', border: 'none', borderRadius: '50px', padding: '10px 25px', cursor: 'pointer', width: '220px', gap: '12px', fontWeight: 'bold', fontSize: '15px', textDecoration: 'none' }}>
                <Icon name="phone" size={24} /> +962 079 5287728
              </a>

                            {/* 👇 زر الإيميل الجديد (بمقاسات موحدة) 👇 */}
              <a 
                href="mailto:Eng.maher@rafaiahco.com" 
                aria-label="Email Us" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'flex-start', 
                  backgroundColor: '#006611', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '50px', 
                  padding: '10px 25px', 
                  cursor: 'pointer', 
                  width: '220px',       
                  gap: '12px',           
                  fontWeight: 'bold', 
                  fontSize: '15px',      
                  textDecoration: 'none',
                  height: '44px'         
                }}
              >
                <Icon name="mail" size={24} /> {/* 👈 توحيد حجم الأيقونة */}
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Eng.maher@rafaiahco.com
                </span>
              </a>

            </div>



          </div> {/* إغلاق صف الأزرار */}

        </div> {/* إغلاق footer-brand */}

      </div> {/* إغلاق container footer-top */}

      {/* الشريط السفلي (حقوق النشر) */}
      <div 
        className="container footer-bottom" 
        style={{ 
          display: "flex",
          flexDirection: isMobile ? "column" : "row", 
          textAlign: "center",
          alignItems: "center",
          justifyContent: isMobile ? "center" : "space-between",
          gap: isMobile ? "20px" : "0px",
          marginTop: "30px"
        }}
      >
        <span>{t.copyright}</span>
        <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
          <button>{t.privacyPolicy}</button>
          <button>{t.termsConditions}</button>
        </div>
        <span>{t.madeForProgress}</span>
      </div>
    </footer>
  );
}


// ========== APP ==========
function App() {
  const [lang, setLang] = useState<Lang>("ar");
  const [hash, setHash] = useState(location.hash.slice(1) || "home");
  
  useEffect(() => {
    const update = () => setHash(location.hash.slice(1) || "home");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  // استخراج اسم الصفحة والفلتر من الرابط
  const [page, queryString] = hash.split("?");
  const queryParams = new URLSearchParams(queryString);
  const filterParam = queryParams.get("filter");

  // 👇 أضف هذا الـ useEffect لضمان التمرير للأعلى عند كل تغيير في الرابط 👇
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [hash]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const pages: Record<string, ReactNode> = {
    home: <Home />, 
    about: <AboutPage />, 
    services: <ServicesPage />, 
    projects: <ProjectsPage initialFilter={filterParam} />, // تمرير الفلتر هنا
    "project-detail": <ProjectDetail />, 
    company: <CompanyPage />,
    news: <NewsPage />,
    faq: <FaqPage />, 
    downloads: <DownloadsPage />,
  };
  
  return (
    <LangContext.Provider value={lang}>
      <div dir={lang === "ar" ? "rtl" : "ltr"} className={lang === "ar" ? "arabic" : ""}>
        <Navbar lang={lang} setLang={setLang} />
        {pages[page] || pages.home}
        <Footer />
      </div>
    </LangContext.Provider>
  );
}

export default App;