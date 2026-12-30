/* =============================================================
   ZOHATEC — assets/js/language.js
   Complete bilingual content dictionary (English + Bengali)
   + instant, no-reload language switching engine.

   HOW TO EDIT TRANSLATIONS:
   - Every visible text on the site has a key below (en + bn side by side).
   - Edit the value on the right of the key; keep the key unchanged.
   - The static HTML of / (English) and /bn/ (Bengali) mirror these values.
   ============================================================= */

"use strict";

var SITE_NAME = "ZOHATEC";

var I18N = {
  /* ---------- Meta ---------- */
  metaTitle: {
    en: "ZOHATEC — Web Development, Digital Marketing, SEO & Branding, VDO Editing Agency",
    bn: "ZOHATEC — ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং, SEO ও ব্র্যান্ডিং, ভিডিও এডিটিং এজেন্সি"
  },
  metaDesc: {
    en: "ZOHATEC builds your complete online presence — web development, digital marketing, SEO & branding and video editing for businesses in Bangladesh, Australia, Canada, the USA and the UK.",
    bn: "ZOHATEC আপনার ব্যবসার সম্পূর্ণ অনলাইন উপস্থিতি তৈরি করে — বাংলাদেশ, অস্ট্রেলিয়া, কানাডা, যুক্তরাষ্ট্র ও যুক্তরাজ্যের ব্যবসার জন্য ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং, SEO ও ব্র্যান্ডিং এবং ভিডিও এডিটিং।"
  },

  /* ---------- Navigation ---------- */
  navHome: { en: "Home", bn: "হোম" },
  navAbout: { en: "About", bn: "আমাদের সম্পর্কে" },
  navContact: { en: "Contact", bn: "যোগাযোগ" },
  navLangLabel: { en: "Choose language", bn: "ভাষা নির্বাচন করুন" },
  navMenuBtn: { en: "Open services menu", bn: "সেবাসমূহের মেনু খুলুন" },
  navMenuClose: { en: "Close services menu", bn: "সেবাসমূহের মেনু বন্ধ করুন" },
  navCta: { en: "Get Free Consultation", bn: "ফ্রি পরামর্শ নিন" },
  skipToContent: { en: "Skip to main content", bn: "মূল কন্টেন্টে যান" },
  /* Contact form starts EMPTY so every visitor types their own name & email.
     A pre-filled value could silently get submitted instead of the visitor's
     own address — then the auto-response reaches the wrong inbox. */
  formDefaultName: { en: "", bn: "" },
  formDefaultEmail: { en: "", bn: "" },
  langSwitched: { en: "Language switched to English", bn: "ভাষা পরিবর্তন করা হয়েছে — বাংলা" },

  /* ---------- 4 services (menu bar, cards, footer) ---------- */
  svcWebTitle: { en: "Web Development", bn: "ওয়েব ডেভেলপমেন্ট" },
  svcMktTitle: { en: "Digital Marketing", bn: "ডিজিটাল মার্কেটিং" },
  svcSeoTitle: { en: "SEO & Branding", bn: "SEO ও ব্র্যান্ডিং" },
  svcVdoTitle: { en: "VDO Editing", bn: "ভিডিও এডিটিং" },

  /* ---------- Hero ---------- */
  heroLine1: { en: "Your Vision . Our Expertise", bn: "আপনার ভিশন . আমাদের দক্ষতা" },
  heroLine2: { en: "Build A Powerful Online Presence", bn: "গড়ে তুলুন শক্তিশালী অনলাইন উপস্থিতি" },
  heroSub: {
    en: "Everything Your Business Needs to Thrive Online — We deliver everything your business needs to stand out, grow, and succeed online.",
    bn: "অনলাইনে সফল হতে আপনার ব্যবসার যা যা প্রয়োজন — আপনার ব্যবসাকে আলাদা করে তুলতে, বাড়াতে ও সফল করতে যা যা প্রয়োজন, সবকিছুই আমরা ডেলিভার করি।"
  },
  heroCta1: { en: "Get Free Consultation", bn: "ফ্রি পরামর্শ নিন" },
  heroCta2: { en: "Chat on WhatsApp", bn: "হোয়াটসঅ্যাপে কথা বলুন" },
  servingLabel: { en: "Serving businesses in -", bn: "যেসব দেশের ব্যবসায় সেবা দিচ্ছি -" },
  mktBD: { en: "Bangladesh", bn: "বাংলাদেশ" },
  mktAU: { en: "Australia", bn: "অস্ট্রেলিয়া" },
  mktCA: { en: "Canada", bn: "কানাডা" },
  mktUSA: { en: "USA", bn: "যুক্তরাষ্ট্র" },
  mktUK: { en: "UK", bn: "যুক্তরাজ্য" },
  slideWebAlt: { en: "Web development — website design concept", bn: "ওয়েব ডেভেলপমেন্ট — ওয়েবসাইট ডিজাইনের ধারণা" },
  slideMktAlt: { en: "Digital marketing — social media promotion", bn: "ডিজিটাল মার্কেটিং — সোশ্যাল মিডিয়া প্রমোশন" },
  slideSeoAlt: { en: "SEO & branding — search engine optimization", bn: "SEO ও ব্র্যান্ডিং — সার্চ ইঞ্জিন অপটিমাইজেশন" },
  slideVdoAlt: { en: "VDO editing — professional video editing studio", bn: "ভিডিও এডিটিং — প্রফেশনাল ভিডিও এডিটিং স্টুডিও" },

  /* ---------- About ---------- */
  aboutKicker: { en: "About Us", bn: "আমাদের সম্পর্কে" },
  aboutTitle: { en: "We Make Small Businesses Look Big Online", bn: "আমরা ছোট ব্যবসাগুলোকে অনলাইনে বড় করে তুলি" },
  aboutP1: {
    en: "ZOHATEC is an international online presence growth agency helping small and medium businesses compete and win online. From our team to yours, we bring web development, digital marketing, SEO & branding and video editing together into one clear, affordable growth plan.",
    bn: "ZOHATEC একটি আন্তর্জাতিক অনলাইন উপস্থিতি গ্রোথ এজেন্সি, যা ছোট ও মাঝারি ব্যবসাগুলোকে অনলাইনে প্রতিযোগিতা করতে ও জিততে সাহায্য করে। ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং, SEO ও ব্র্যান্ডিং এবং ভিডিও এডিটিং — সবকিছু একত্র করে আমরা তৈরি করি একটি স্পষ্ট ও সাশ্রয়ী গ্রোথ প্ল্যান।"
  },
  aboutP2: {
    en: "We work with clients across Bangladesh, Australia, Canada, the USA and the UK, combining international quality standards with honest communication and reliable delivery.",
    bn: "আমরা বাংলাদেশ, অস্ট্রেলিয়া, কানাডা, যুক্তরাষ্ট্র ও যুক্তরাজ্যের ক্লায়েন্টদের সাথে কাজ করি — আন্তর্জাতিক মানের সাথে সৎ যোগাযোগ ও নির্ভরযোগ্য ডেলিভারি একত্র করে।"
  },
  aboutPoint1: { en: "Clear pricing, no surprises", bn: "স্পষ্ট মূল্য, কোনো লুকানো খরচ নেই" },
  aboutPoint2: { en: "Regular progress updates", bn: "নিয়মিত অগ্রগতির আপডেট" },
  aboutPoint3: { en: "International quality standards", bn: "আন্তর্জাতিক মানের কাজ" },
  aboutPoint4: { en: "Support in English & Bengali", bn: "ইংরেজি ও বাংলা—দুই ভাষাতেই সহায়তা" },
  aboutImgAlt: { en: "Creative team collaborating in a modern office", bn: "আধুনিক অফিসে কাজ করছে একটি সৃজনশীল টিম" },
  aboutChipT: { en: "One Team, One Goal", bn: "একটি টিম, একটি লক্ষ্য" },
  aboutChipS: { en: "Your complete online presence", bn: "আপনার সম্পূর্ণ অনলাইন উপস্থিতি" },
  aboutCta: { en: "Get Free Consultation", bn: "ফ্রি পরামর্শ নিন" },

  /* ---------- What we do ---------- */
  wwdKicker: { en: "What We Do", bn: "আমরা যা করি" },
  wwdTitle: { en: "Everything Your Business Needs to Win Online", bn: "অনলাইনে সফল হতে আপনার ব্যবসার যা যা প্রয়োজন" },
  wwdLead: {
    en: "Four expert services under one roof — click any service (here or in the menu) to open its page.",
    bn: "এক ছাদের নিচে চারটি এক্সপার্ট সেবা — এখানে বা মেনু থেকে যেকোনো সেবায় ক্লিক করে এর পেজ খুলুন।"
  },
  wwdWebDesc: {
    en: "Fast, modern, mobile-friendly websites that turn visitors into paying customers.",
    bn: "দ্রুতগতির, আধুনিক ও মোবাইল-ফ্রেন্ডলি ওয়েবসাইট, যা ভিজিটরকে ক্রেতায় পরিণত করে।"
  },
  wwdMktDesc: {
    en: "Data-driven campaigns that grow your audience, leads and sales every month.",
    bn: "ডেটা-নির্ভর ক্যাম্পেইন, যা প্রতি মাসে আপনার দর্শক, লিড ও বিক্রয় বাড়ায়।"
  },
  wwdSeoDesc: {
    en: "Higher rankings and a stronger brand — get found on Google and remembered by customers.",
    bn: "উঁচু র‍্যাংকিং ও শক্তিশালী ব্র্যান্ড — Google-এ খুঁজে পাওয়া যায়, ক্রেতার মনে থেকে যায়।"
  },
  wwdVdoDesc: {
    en: "Scroll-stopping videos and reels that make your brand impossible to forget.",
    bn: "স্ক্রল থামানোর মতো ভিডিও ও রিলস, যা আপনার ব্র্যান্ডকে ভুলতে দেয় না।"
  },
  wwdExplore: { en: "Explore Service", bn: "সেবাটি দেখুন" },

  /* ---------- Service included items ---------- */
  svcWebItem1: { en: "Business Website Design", bn: "বিজনেস ওয়েবসাইট ডিজাইন" },
  svcWebItem2: { en: "E-commerce Development", bn: "ই-কমার্স ডেভেলপমেন্ট" },
  svcWebItem3: { en: "Landing Page Design", bn: "ল্যান্ডিং পেজ ডিজাইন" },
  svcWebItem4: { en: "Website Maintenance", bn: "ওয়েবসাইট মেইনটেনেন্স" },
  svcMktItem1: { en: "Social Media Management", bn: "সোশ্যাল মিডিয়া ম্যানেজমেন্ট" },
  svcMktItem2: { en: "Facebook & Instagram Ads", bn: "ফেসবুক ও ইনস্টাগ্রাম অ্যাডস" },
  svcMktItem3: { en: "Google Ads (PPC)", bn: "গুগল অ্যাডস (PPC)" },
  svcMktItem4: { en: "Content & Email Marketing", bn: "কনটেন্ট ও ইমেইল মার্কেটিং" },
  svcSeoItem1: { en: "Search Engine Optimization (SEO)", bn: "সার্চ ইঞ্জিন অপটিমাইজেশন (SEO)" },
  svcSeoItem2: { en: "Local SEO & Google Business Profile", bn: "লোকাল SEO ও গুগল বিজনেস প্রোফাইল" },
  svcSeoItem3: { en: "Brand Identity & Logo Design", bn: "ব্র্যান্ড আইডেন্টিটি ও লোগো ডিজাইন" },
  svcSeoItem4: { en: "Online Reputation Management", bn: "অনলাইন রেপুটেশন ম্যানেজমেন্ট" },
  svcVdoItem1: { en: "Promotional Video Editing", bn: "প্রমোশনাল ভিডিও এডিটিং" },
  svcVdoItem2: { en: "Social Media Reels", bn: "সোশ্যাল মিডিয়া রিলস" },
  svcVdoItem3: { en: "Business Video Production", bn: "বিজনেস ভিডিও প্রোডাকশন" },
  svcVdoItem4: { en: "Video Ads Creation", bn: "ভিডিও অ্যাডস তৈরি" },

  /* ---------- How we work ---------- */
  stepKicker: { en: "How We Work", bn: "আমরা যেভাবে কাজ করি" },
  stepTitle: { en: "A Simple, Proven 5-Step Process", bn: "সহজ ও প্রমাণিত ৫-ধাপের প্রক্রিয়া" },
  stepLead: {
    en: "No confusion, no jargon — you always know what stage we are at and what comes next.",
    bn: "কোনো বিভ্রান্তি নেই, কোনো জটিল ভাষা নেই — আমরা কোন ধাপে আছি এবং পরে কী হবে, তা আপনি সবসময় জানবেন।"
  },
  step1T: { en: "Understand Your Business", bn: "আপনার ব্যবসা বুঝে নেওয়া" },
  step1D: {
    en: "We learn about your goals, customers, competitors and market before anything else.",
    bn: "অন্য কিছুর আগে আমরা আপনার লক্ষ্য, ক্রেতা, প্রতিযোগী ও বাজার সম্পর্কে জেনে নিই।"
  },
  step2T: { en: "Plan Your Strategy", bn: "কৌশল পরিকল্পনা" },
  step2D: {
    en: "We create a clear roadmap with priorities, deliverables and honest timelines.",
    bn: "আমরা অগ্রাধিকার, ডেলিভারেবল ও সৎ সময়সূচিসহ একটি স্পষ্ট রোডম্যাপ তৈরি করি।"
  },
  step3T: { en: "Create & Develop", bn: "তৈরি ও ডেভেলপমেন্ট" },
  step3D: {
    en: "We design, write, build and edit — with regular updates and your feedback along the way.",
    bn: "আমরা ডিজাইন, লেখা, বিল্ড ও এডিট করি — নিয়মিত আপডেট এবং আপনার মতামত নিয়ে এগিয়ে যাই।"
  },
  step4T: { en: "Launch & Promote", bn: "লঞ্চ ও প্রমোশন" },
  step4D: {
    en: "We launch your website or campaign and promote it to the right audience.",
    bn: "আপনার ওয়েবসাইট বা ক্যাম্পেইন লঞ্চ করে সঠিক দর্শকদের কাছে পৌঁছে দিই।"
  },
  step5T: { en: "Monitor & Improve", bn: "পর্যবেক্ষণ ও উন্নতি" },
  step5D: {
    en: "We track performance and keep improving results month after month.",
    bn: "আমরা পারফরম্যান্স ট্র্যাক করি এবং মাসের পর মাস ফলাফল উন্নত করতে থাকি।"
  },

  /* ---------- Why choose us ---------- */
  whyKicker: { en: "Why Choose Us?", bn: "কেন আমাদের বেছে নেবেন?" },
  whyTitle: { en: "A Growth Partner, Not Just a Service Provider", bn: "শুধু সার্ভিস প্রদানকারী নন — একজন গ্রোথ পার্টনার" },
  whyLead: {
    en: "We combine design, technology and marketing under one roof so your online presence stays consistent, professional and effective.",
    bn: "আমরা ডিজাইন, প্রযুক্তি ও মার্কেটিং এক ছাদের নিচে একত্র করি, যাতে আপনার অনলাইন উপস্থিতি সামঞ্জস্যপূর্ণ, প্রফেশনাল ও কার্যকর থাকে।"
  },
  whyItem1T: { en: "Complete Online Presence Solutions", bn: "সম্পূর্ণ অনলাইন উপস্থিতির সমাধান" },
  whyItem1D: {
    en: "Website, marketing, SEO and video from one team — everything aligned with one goal: your growth.",
    bn: "একটাই টিম থেকে ওয়েবসাইট, মার্কেটিং, SEO ও ভিডিও — সবকিছু এক লক্ষ্যে সামঞ্জস্যপূর্ণ: আপনার প্রবৃদ্ধি।"
  },
  whyItem2T: { en: "Creative and Professional Work", bn: "সৃজনশীল ও প্রফেশনাল কাজ" },
  whyItem2D: {
    en: "Modern design and content standards that build trust within the first seconds of every visit.",
    bn: "আধুনিক ডিজাইন ও কনটেন্টের মান, যা প্রতিটি ভিজিটের প্রথম কয়েক সেকেন্ডেই আস্থা তৈরি করে।"
  },
  whyItem3T: { en: "Business-Focused Strategies", bn: "ব্যবসা-কেন্দ্রিক কৌশল" },
  whyItem3D: {
    en: "Every decision is tied to leads, sales and measurable growth — not vanity metrics.",
    bn: "প্রতিটি সিদ্ধান্ত লিড, বিক্রয় ও পরিমাপযোগ্য প্রবৃদ্ধির সাথে যুক্ত — শুধু দেখানো সংখ্যায় নয়।"
  },
  whyItem4T: { en: "Reliable Communication", bn: "নির্ভরযোগ্য যোগাযোগ" },
  whyItem4D: {
    en: "Clear updates, fast replies and honest timelines — you always know what is happening.",
    bn: "স্পষ্ট আপডেট, দ্রুত উত্তর ও সৎ সময়সূচি — কী হচ্ছে তা আপনি সবসময় জানবেন।"
  },
  whyItem5T: { en: "Long-Term Growth Support", bn: "দীর্ঘমেয়াদি প্রবৃদ্ধির সহায়তা" },
  whyItem5D: {
    en: "We stay after launch with maintenance, optimization and monthly improvements.",
    bn: "লঞ্চের পরেও আমরা পাশে থাকি — মেইনটেনেন্স, অপটিমাইজেশন ও মাসিক উন্নতি নিয়ে।"
  },

  /* ---------- FAQ (from the online site) ---------- */
  faqTitle: { en: "FAQ", bn: "জিজ্ঞাসা" },
  faqImgAlt: { en: "Frequently asked questions illustration", bn: "সাধারণ প্রশ্নাবলীর চিত্র" },
  faq1q: { en: "1. Why is establishing a strong online identity essential for businesses in today's landscape?", bn: "১. আজকের প্রেক্ষাপটে ব্যবসার জন্য একটি শক্তিশালী অনলাইন পরিচয় স্থাপন করা কেন অপরিহার্য?" },
  faq1a: {
    en: "Online presence makes wider audience, build credibility and meaningful customer relationships. Establishing a strong online presence is essential for businesses in today's landscape due to changing consumer behavior, cost-effective marketing opportunities, data-driven insights, gaining a competitive advantage, meeting evolving customer expectations, unlocking growth opportunities, and fostering continuous engagement and brand building. Embracing digital channels allows businesses to adapt to the digital age and unlock the vast potential of the online marketplace.",
    bn: "অনলাইন উপস্থিতি বৃহত্তর দর্শক তৈরি করে, বিশ্বাসযোগ্যতা এবং অর্থপূর্ণ গ্রাহক সম্পর্ক গড়ে তোলে। বদলানো ভোক্তা-আচরণ, সাশ্রয়ী মার্কেটিং সুযোগ, ডেটা-নির্ভর ইনসাইট, প্রতিযোগিতামূলক সুবিধা অর্জন, ক্রমবিকাশশীল গ্রাহক প্রত্যাশা পূরণ, প্রবৃদ্ধির সুযোগ আবিষ্কার এবং ধারাবাহিক এনগেজমেন্ট ও ব্র্যান্ড বিল্ডিং — এসব কারণেই আজকের প্রেক্ষাপটে ব্যবসার জন্য শক্তিশালী অনলাইন উপস্থিতি অপরিহার্য। ডিজিটাল চ্যানেল গ্রহণ করলে ব্যবসা ডিজিটাল যুগের সাথে খাপ খাওয়াতে পারে এবং অনলাইন মার্কেটপ্লেসের বিপুল সম্ভাবনা কাজে লাগাতে পারে।"
  },
  faq2q: { en: "2. What are the top platforms for creating an online identity?", bn: "২. অনলাইন পরিচয় তৈরির শীর্ষ প্ল্যাটফর্মগুলি কী কী?" },
  faq2a: {
    en: "Creating a strong online identity requires leveraging key platforms such as a well-designed website, social media platforms like Facebook, Instagram, Twitter, LinkedIn, and YouTube, and optimizing Google My Business listings. Online review platforms like Yelp and TripAdvisor also play a role in shaping a business's identity, while blogging platforms such as WordPress and Medium enable businesses to share valuable content and establish thought leadership.",
    bn: "একটি শক্তিশালী অনলাইন পরিচয় তৈরি করতে মূল প্ল্যাটফর্মগুলির সুবিধা নেওয়া প্রয়োজন যেমন একটি সু-পরিকল্পিত ওয়েবসাইট, ফেসবুক, ইনস্টাগ্রাম, টুইটার, লিঙ্কডইন এবং ইউটিউবের মতো সোশ্যাল মিডিয়া প্ল্যাটফর্ম এবং গুগল মাই বিজনেস লিস্টিং অপটিমাইজ করা। ইয়েল্প ও ট্রিপঅ্যাডভাইজারের মতো রিভিউ প্ল্যাটফর্মও ব্যবসার পরিচয় গঠনে ভূমিকা রাখে, আর ওয়ার্ডপ্রেস ও মিডিয়ামের মতো ব্লগিং প্ল্যাটফর্ম ব্যবসাকে মূল্যবান কনটেন্ট শেয়ার করতে ও থট লিডারশিপ প্রতিষ্ঠা করতে সাহায্য করে।"
  },
  faq3q: { en: "3. Is it necessary to be present on all platforms to establish an online identity?", bn: "৩. অনলাইন পরিচয় প্রতিষ্ঠার জন্য কি সব প্ল্যাটফর্মে উপস্থিত থাকা প্রয়োজন?" },
  faq3a: {
    en: "No, it is not necessary for businesses to be present on all platforms to establish an online identity. The choice of platforms should be based on the target audience, industry, and marketing goals of the business. Consistency and active engagement on a few key platforms can go a long way in establishing a compelling and recognizable online identity.",
    bn: "না, অনলাইন পরিচয় প্রতিষ্ঠার জন্য ব্যবসার জন্য সব প্ল্যাটফর্মে উপস্থিত থাকা প্রয়োজন নয়। প্ল্যাটফর্মের পছন্দ ব্যবসার লক্ষ্য দর্শক, শিল্প এবং মার্কেটিং লক্ষ্যের উপর ভিত্তি করে হওয়া উচিত। কয়েকটি মূল প্ল্যাটফর্মে সামঞ্জস্য এবং সক্রিয় এনগেজমেন্টই একটি আকর্ষণীয় ও স্বীকৃত অনলাইন পরিচয় প্রতিষ্ঠায় অনেক দূর নিয়ে যেতে পারে।"
  },
  faq4q: { en: "4. What services does your marketing agency offer?", bn: "৪. আপনার মার্কেটিং এজেন্সি কী কী সেবা প্রদান করে?" },
  faq4a: {
    en: "We specialize in a comprehensive range of services to elevate your online presence. Our main offerings include Web Development, Digital Marketing, SEO & Branding and Video Editing. Whether you need a stunning website, improved search rankings, targeted digital campaigns, or engaging content, we have the expertise to meet all your requirements.",
    bn: "আমরা আপনার অনলাইন উপস্থিতি উন্নত করতে ব্যাপক পরিসরের সেবায় বিশেষজ্ঞ। আমাদের প্রধান অফারগুলির মধ্যে রয়েছে ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং, SEO ও ব্র্যান্ডিং এবং ভিডিও এডিটিং। আপনার একটি চমৎকার ওয়েবসাইট, উন্নত সার্চ র‍্যাংকিং, টার্গেটেড ডিজিটাল ক্যাম্পেইন বা আকর্ষণীয় কনটেন্ট — যা-ই প্রয়োজন হোক, আপনার সব চাহিদা পূরণে আমাদের দক্ষতা রয়েছে।"
  },
  faq5q: { en: "5. What is web development and why is it important for my business?", bn: "৫. ওয়েব ডেভেলপমেন্ট কী এবং এটি আমার ব্যবসার জন্য কেন গুরুত্বপূর্ণ?" },
  faq5a: {
    en: "Web development refers to the process of creating and maintaining websites. It involves various tasks such as web site design, coding, programming, website maintenance, etc. Website is crucial for establishing a strong online presence. A well-designed website not only enhances your brand image but also provides a user-friendly experience. It serves as a 24/7 digital storefront, attracting potential customers and boosting your credibility. Our expert web development team ensures your site is not just visually appealing but also optimized for performance and functionality.",
    bn: "ওয়েব ডেভেলপমেন্ট বলতে ওয়েবসাইট তৈরি এবং রক্ষণাবেক্ষণের প্রক্রিয়াকে বোঝায়। এতে ওয়েবসাইট ডিজাইন, কোডিং, প্রোগ্রামিং, ওয়েবসাইট মেইনটেন্যান্স ইত্যাদির মতো বিভিন্ন কাজ অন্তর্ভুক্ত। শক্তিশালী অনলাইন উপস্থিতি প্রতিষ্ঠায় ওয়েবসাইট অত্যন্ত গুরুত্বপূর্ণ। সু-ডিজাইন করা ওয়েবসাইট শুধু আপনার ব্র্যান্ড ইমেজ বাড়ায় না, ব্যবহারবান্ধব অভিজ্ঞতাও দেয়। এটি ২৪/৭ ডিজিটাল স্টোরফ্রন্ট হিসেবে সম্ভাব্য ক্রেতা আকর্ষণ করে এবং আপনার বিশ্বাসযোগ্যতা বাড়ায়। আমাদের এক্সপার্ট ওয়েব ডেভেলপমেন্ট টিম নিশ্চিত করে যে আপনার সাইট শুধু দৃষ্টিনন্দন নয়, পারফরম্যান্স ও ফাংশনালিটির জন্যও অপটিমাইজড।"
  },
  faq6q: { en: "6. How does SEO (Search Engine Optimization) benefit my business?", bn: "৬. এসইও (সার্চ ইঞ্জিন অপটিমাইজেশন) কীভাবে আমার ব্যবসার উপকার করে?" },
  faq6a: {
    en: "SEO is a set of strategies and techniques aimed at improving a website's visibility and ranking on search engine results pages. By optimizing your website for search engines, you can attract more organic traffic, increase your chances of appearing in relevant search queries, and ultimately drive more qualified leads to your website. SEO helps boost your online visibility, credibility, and long-term growth by making your website more accessible and user-friendly.",
    bn: "এসইও হলো সার্চ ইঞ্জিন ফলাফল পৃষ্ঠাগুলিতে একটি ওয়েবসাইটের দৃশ্যমানতা এবং র‍্যাংকিং উন্নত করার লক্ষ্যে কৌশল ও কৌশলের একটি সেট। সার্চ ইঞ্জিনের জন্য আপনার ওয়েবসাইট অপটিমাইজ করলে আপনি আরও অর্গানিক ট্রাফিক আকর্ষণ করতে পারেন, প্রাসঙ্গিক সার্চ কোয়েরিতে উপস্থিত হওয়ার সম্ভাবনা বাড়াতে পারেন এবং শেষ পর্যন্ত আরও যোগ্য লিড আপনার ওয়েবসাইটে নিয়ে আসতে পারেন। ওয়েবসাইটকে আরও সহজলভ্য ও ব্যবহারবান্ধব করার মাধ্যমে এসইও আপনার অনলাইন দৃশ্যমানতা, বিশ্বাসযোগ্যতা এবং দীর্ঘমেয়াদি প্রবৃদ্ধি বাড়াতে সাহায্য করে।"
  },
  faq7q: { en: "7. How long does it typically take to see results from SEO efforts?", bn: "৭. এসইও প্রচেষ্টা থেকে ফলাফল দেখতে সাধারণত কত সময় লাগে?" },
  faq7a: {
    en: "The timeline for SEO results varies based on several factors, including the competitiveness of your industry and the current state of your website. While some improvements may be noticeable within a few weeks, significant results often take a few months. Our team employs proven strategies to ensure sustainable and long-term success in improving your search engine rankings.",
    bn: "এসইও ফলাফলের সময়রেখা বিভিন্ন কারণের উপর ভিত্তি করে পরিবর্তিত হয়, যার মধ্যে আপনার শিল্পের প্রতিযোগিতামূলকতা এবং আপনার ওয়েবসাইটের বর্তমান অবস্থা অন্তর্ভুক্ত। কয়েক সপ্তাহের মধ্যে কিছু উন্নতি চোখে পড়ার মতো হলেও, উল্লেখযোগ্য ফলাফলে প্রায়ই কয়েক মাস সময় লাগে। সার্চ ইঞ্জিন র‍্যাংকিং উন্নত করায় টেকসই ও দীর্ঘমেয়াদি সাফল্য নিশ্চিত করতে আমাদের টিম প্রমাণিত কৌশল ব্যবহার করে।"
  },
  faq8q: { en: "8. How does digital marketing contribute to business growth?", bn: "৮. ডিজিটাল মার্কেটিং কীভাবে ব্যবসায়িক বৃদ্ধিতে অবদান রাখে?" },
  faq8a: {
    en: "Digital marketing encompasses various online marketing strategies such as social media marketing, email marketing, pay-per-click advertising, and more. It leverages digital channels to reach and engage with your target audience, driving brand awareness, generating leads, and increasing conversions. Digital marketing offers precise targeting, measurable results, and the ability to continuously optimize campaigns for better performance and business growth.",
    bn: "ডিজিটাল মার্কেটিং সোশ্যাল মিডিয়া মার্কেটিং, ইমেইল মার্কেটিং, পে-পার-ক্লিক বিজ্ঞাপন এবং আরও অনেক কিছুর মতো বিভিন্ন অনলাইন মার্কেটিং কৌশল অন্তর্ভুক্ত করে। এটি ডিজিটাল চ্যানেলগুলো কাজে লাগিয়ে আপনার লক্ষ্য দর্শকদের কাছে পৌঁছায় ও তাদের এনগেজ করে, ব্র্যান্ড সচেতনতা বাড়ায়, লিড তৈরি করে এবং কনভার্সন বাড়ায়। ডিজিটাল মার্কেটিং সুনির্দিষ্ট টার্গেটিং, পরিমাপযোগ্য ফলাফল এবং আরও ভালো পারফরম্যান্স ও ব্যবসায়িক প্রবৃদ্ধির জন্য ক্যাম্পেইন ধারাবাহিকভাবে অপটিমাইজ করার সক্ষমতা দেয়।"
  },

  /* ---------- Contact (from the online site) ---------- */
  contactTitle: { en: "Get In Touch", bn: "যোগাযোগ করুন" },
  contactPhone: { en: "+880 1719 550 700", bn: "+৮৮০ ১৭১৯ ৫৫০ ৭০০" },
  yourName: { en: "Full Name", bn: "পুরো নাম" },
  yourEmail: { en: "Email Address", bn: "ইমেইল ঠিকানা" },
  yourMessage: { en: "Message", bn: "বার্তা" },
  sendMessage: { en: "Send Message", bn: "বার্তা পাঠান" },
  contactSuccess: { en: "Thank you! Your message has been sent.", bn: "ধন্যবাদ! আপনার বার্তা পাঠানো হয়েছে।" },
  errNameReq: { en: "Name is required", bn: "নাম প্রয়োজন" },
  errEmailReq: { en: "Email is required", bn: "ইমেইল প্রয়োজন" },
  errEmailInv: { en: "Please enter a valid email address — e.g. name@example.com", bn: "সঠিক ইমেইল ঠিকানা দিন — যেমন: name@example.com" },
  errEmailDns: { en: "This email domain can't receive mail — please check the address (e.g. name@gmail.com)", bn: "এই ঠিকানায় মেইল পৌঁছাতে পারবে না — ঠিকানাটি আরেকবার দেখুন (যেমন: name@gmail.com)" },
  errEmailDisposable: { en: "Temporary or disposable email addresses are not allowed — please use your real email address", bn: "সাময়িক বা অস্থায়ী ইমেইল ঠিকানা চলবে না — আপনার প্রকৃত ইমেইল ঠিকানা ব্যবহার করুন" },
  errEmailSuggest: { en: "Did you mean {s}?", bn: "আপনি কি {s} লিখতে চেয়েছিলেন?" },
  errEmailNotExist: { en: "This email address doesn't exist — please use a working email you can actually check", bn: "এই ইমেইল ঠিকানাটি আসলে তৈরিই নেই — অনুগ্রহ করে এমন ইমেইল দিন যেটি সত্যিই চালু আছে" },
  btnSending: { en: "Sending…", bn: "পাঠানো হচ্ছে…" },
  popFailTitle: { en: "Message Not Sent", bn: "বার্তা পাঠানো যায়নি" },
  popFailText: {
    en: "Sorry — your message could not be sent just now. Please check your internet connection and try again, or email us directly:",
    bn: "দুঃখিত! এই মুহূর্তে আপনার বার্তা পাঠানো যায়নি। ইন্টারনেট সংযোগ যাচাই করে আবার চেষ্টা করুন, অথবা সরাসরি ইমেইল করুন:"
  },
  popFailRetry: { en: "Try Again", bn: "আবার চেষ্টা করুন" },
  popBadEmailText: {
    en: "The email address you entered looks wrong or doesn't exist, so nothing was sent. Please correct your email address and try again.",
    bn: "আপনার দেওয়া ইমেইল ঠিকানাটি ভুল বা এই ইমেইলের অস্তিত্ব নেই — তাই বার্তা পাঠানো যায়নি। অনুগ্রহ করে ইমেইল ঠিকানাটি সঠিক করে আবার চেষ্টা করুন।"
  },
  popBadEmailBtn: { en: "Fix & Try Again", bn: "ঠিক করে আবার পাঠান" },
  errMsgReq: { en: "Message cannot be empty", bn: "বার্তা খালি রাখা যাবে না" },
  officeTitle: { en: "Our Office", bn: "আমাদের অফিস" },
  officeAddress: {
    en: "sSBC Point, Samsadipur, Katakhali, Rajshahi, Bangladesh.",
    bn: "sSBC পয়েন্ট, সমসাদিপুর, কাটাখালী, রাজশাহী, বাংলাদেশ।"
  },
  officeEmail: { en: "zoha@zohatec.com", bn: "zoha@zohatec.com" },
  officeHours: { en: "Sun-Thu: 9:00 AM - 6:00 PM", bn: "রবি-বৃহঃ: সকাল ৯:০০ - সন্ধ্যা ৬:০০" },
  findUs: { en: "Find Us", bn: "আমাদেরকে খুঁজুন" },

  /* ---------- Contact form → FormSubmit backend ----------
     Hidden fields inside <form id="contactForm"> are bound to these keys
     with data-i18n-attr="value:...", so the outgoing subject line, the
     visitor's automatic thank-you email and the post-submit redirect all
     follow the language the visitor is currently viewing. */
  fsSubject: { en: "New Website Inquiry — ZOHATEC (English)", bn: "ZOHATEC ওয়েবসাইটে নতুন বার্তা (বাংলা)" },
  fsAuto: {
    en: "Dear visitor,\n\nThank you for contacting ZOHATEC!\n\nWe have received your message and our team will get back to you within 24 hours (Sunday–Thursday, 9:00 AM – 6:00 PM).\n\nFor anything urgent, reach us instantly:\nWhatsApp: +880 1719 550 700\nEmail: zoha@zohatec.com\n\nExplore our services: https://zohatec.com\n\nWarm regards,\nTeam ZOHATEC\nWeb Development · Digital Marketing · SEO & Branding · Video Editing",
    bn: "প্রিয় অতিথি,\n\nZOHATEC-এ যোগাযোগ করার জন্য আপনাকে ধন্যবাদ!\n\nআপনার বার্তা আমরা পেয়েছি — আমাদের টিম ২৪ ঘণ্টার মধ্যে (রবি–বৃহস্পতি, সকাল ৯টা – বিকাল ৬টা) আপনার সাথে যোগাযোগ করবে।\n\nঅথবা দরকার হলে এখনই যোগাযোগ করুন:\nWhatsApp: +880 1719 550 700\nইমেইল: zoha@zohatec.com\n\nআমাদের সেবাসমূহ দেখুন: https://zohatec.com\n\nসম্মান নিয়ে,\nZOHATEC টিম"
  },
  fsNext: { en: "https://zohatec.com/thanks.html", bn: "https://zohatec.com/bn/thanks.html" },

  /* ---------- Thank-you page ---------- */
  thanksTitle: { en: "Thank You — ZOHATEC", bn: "ধন্যবাদ — ZOHATEC" },
  thanksMeta: {
    en: "Your message has been sent successfully. The ZOHATEC team will get back to you within 24 hours.",
    bn: "আপনার বার্তা সফলভাবে পাঠানো হয়েছে। ZOHATEC টিম ২৪ ঘণ্টার মধ্যে আপনার সাথে যোগাযোগ করবে।"
  },
  thanksHeading: { en: "Thank You!", bn: "ধন্যবাদ!" },
  thanksSub: {
    en: "Your message has been sent successfully.",
    bn: "আপনার বার্তা সফলভাবে পাঠানো হয়েছে।"
  },
  thanksNote: {
    en: "A confirmation email is on its way to your inbox. Our team will get back to you within 24 hours (Sun–Thu, 9:00 AM – 6:00 PM).",
    bn: "আপনার ইনবক্সে একটি নিশ্চিতকরণ ইমেইল পাঠানো হয়েছে। আমাদের টিম ২৪ ঘণ্টার মধ্যে (রবি–বৃহস্পতি, সকাল ৯টা – বিকাল ৬টা) আপনার সাথে যোগাযোগ করবে।"
  },
  thanksHome: { en: "Back to Home", bn: "হোমে ফিরে যান" },

  /* ---------- Footer ---------- */
  footerAbout: {
    en: "We help small and medium businesses build, improve and grow their complete online presence — websites, marketing, SEO and video, all from one trusted team.",
    bn: "আমরা ছোট ও মাঝারি ব্যবসাগুলোকে তাদের সম্পূর্ণ অনলাইন উপস্থিতি তৈরি, উন্নত ও প্রসারিত করতে সাহায্য করি — ওয়েবসাইট, মার্কেটিং, SEO ও ভিডিও, সবই একটি বিশ্বস্ত টিম থেকে।"
  },
  footerQuick: { en: "Quick Links", bn: "দ্রুত লিংক" },
  footerServices: { en: "Our Services", bn: "আমাদের সেবাসমূহ" },
  footerContact: { en: "Contact Information", bn: "যোগাযোগের তথ্য" },
  footerRegions: {
    en: "Bangladesh · Australia · Canada · USA · UK",
    bn: "বাংলাদেশ · অস্ট্রেলিয়া · কানাডা · যুক্তরাষ্ট্র · যুক্তরাজ্য"
  },
  footerRights: { en: "© 2026 ZOHATEC. All rights reserved.", bn: "© ২০২৬ ZOHATEC। সর্বস্বত্ব সংরক্ষিত।" },
  footerMade: { en: "Built with care for growing businesses.", bn: "বেড়ে ওঠা ব্যবসাগুলোর জন্য যত্ন নিয়ে তৈরি।" },

  /* ---------- Service pages ---------- */
  bcHome: { en: "Home", bn: "হোম" },
  incTitle: { en: "What's Included", bn: "যা যা অন্তর্ভুক্ত" },
  bestForLabel: { en: "Best for:", bn: "যাদের জন্য সেরা:" },
  ctaTitle: { en: "Ready to Grow Your Business Online?", bn: "আপনার ব্যবসাকে অনলাইনে এগিয়ে নিতে প্রস্তুত?" },
  ctaDesc: { en: "Let's build a stronger online presence for your business.", bn: "চলুন, আপনার ব্যবসার জন্য আরও শক্তিশালী অনলাইন উপস্থিতি গড়ে তুলি।" },
  ctaWa: { en: "Chat on WhatsApp", bn: "হোয়াটসঅ্যাপে কথা বলুন" },

  /* ---------- "What's Included" card descriptions (service pages) ---------- */
  incWeb1D: { en: "Custom, responsive design tailored to your brand and goals.", bn: "আপনার ব্র্যান্ড ও লক্ষ্য অনুযায়ী কাস্টম, রেসপনসিভ ডিজাইন।" },
  incWeb2D: { en: "Secure online stores with smooth product discovery and checkout.", bn: "সুরক্ষিত অনলাইন স্টোর — সহজ পণ্য খোঁজা ও চেকআউটসহ।" },
  incWeb3D: { en: "High-converting landing pages for campaigns and offers.", bn: "ক্যাম্পেইন ও অফারের জন্য উচ্চ-কনভার্সন ল্যান্ডিং পেজ।" },
  incWeb4D: { en: "Updates, backups, security and improvements after launch.", bn: "লঞ্চের পরে আপডেট, ব্যাকআপ, সুরক্ষা ও উন্নতি।" },
  incDm1D: { en: "Planning, content and daily engagement on your channels.", bn: "আপনার চ্যানেলগুলোতে পরিকল্পনা, কনটেন্ট ও নিয়মিত এনগেজমেন্ট।" },
  incDm2D: { en: "Targeted paid campaigns that drive clicks and conversions.", bn: "টার্গেটেড পেইড ক্যাম্পেইন, যা ক্লিক ও কনভার্সন বাড়ায়।" },
  incDm3D: { en: "Search ads that reach customers at the exact moment they search.", bn: "সার্চ অ্যাডস — ক্রেতা যখনই খোঁজে, ঠিক তখনই পৌঁছে যায়।" },
  incDm4D: { en: "Valuable content and email flows that nurture leads into customers.", bn: "মূল্যবান কনটেন্ট ও ইমেইল ফ্লো, যা লিডকে ক্রেতায় রূপ দেয়।" },
  incSeo1D: { en: "Keyword research, on-page SEO and content optimization.", bn: "কীওয়ার্ড রিসার্চ, অন-পেজ SEO ও কনটেন্ট অপটিমাইজেশন।" },
  incSeo2D: { en: "Get discovered by nearby customers on Google Maps and Search.", bn: "গুগল ম্যাপ ও সার্চে কাছাকাছি ক্রেতাদের কাছে আবিষ্কৃত হন।" },
  incSeo3D: { en: "Logo, colors and visual identity that make your brand memorable.", bn: "লোগো, রং ও ভিজ্যুয়াল আইডেন্টিটি, যা আপনার ব্র্যান্ডকে অবিস্মরণীয় করে।" },
  incSeo4D: { en: "Monitor, protect and strengthen how your brand appears online.", bn: "অনলাইনে আপনার ব্র্যান্ডের উপস্থিতি পর্যবেক্ষণ, সুরক্ষা ও শক্তিশালীকরণ।" },
  incVdo1D: { en: "Polished promo videos that showcase your product or service.", bn: "পরিমার্জিত প্রমো ভিডিও, যা আপনার পণ্য বা সেবাকে তুলে ধরে।" },
  incVdo2D: { en: "Short-form vertical videos designed for reach and engagement.", bn: "রিচ ও এনগেজমেন্টের জন্য ডিজাইন করা শর্ট-ফর্ম ভার্টিকাল ভিডিও।" },
  incVdo3D: { en: "Corporate videos, interviews and event coverage.", bn: "কর্পোরেট ভিডিও, ইন্টারভিউ ও ইভেন্ট কভারেজ।" },
  incVdo4D: { en: "High-impact video ads for paid campaigns.", bn: "পেইড ক্যাম্পেইনের জন্য হাই-ইমপ্যাক্ট ভিডিও অ্যাডস।" },

  /* ---------- Blog articles: Read More / Read Less ---------- */
  blogMore: { en: "Read More", bn: "বিস্তারিত পড়ুন" },
  blogLess: { en: "Read Less", bn: "বিস্তারিত লুকান" },

  pgWebH1: { en: "Websites That Turn Visitors Into Customers", bn: "ওয়েবসাইট, যা ভিজিটরকে ক্রেতায় পরিণত করে" },
  pgWebLead: {
    en: "Fast, modern, mobile-friendly websites designed and developed by ZOHATEC to represent your brand and win you business around the clock.",
    bn: "ZOHATEC দ্রুতগতির, আধুনিক ও মোবাইল-ফ্রেন্ডলি ওয়েবসাইট ডিজাইন ও ডেভেলপ করে, যা আপনার ব্র্যান্ডকে প্রতিনিধিত্ব করে এবং দিন-রাত ২৪ ঘণ্টাই আপনার ব্যবসা এগিয়ে দেয়।"
  },
  pgWebBody: {
    en: "Your website is your hardest-working employee — it sells 24/7. We design and develop fast, secure, conversion-focused websites that look beautiful on every device and guide visitors toward contacting or buying from you.",
    bn: "আপনার ওয়েবসাইট হলো আপনার সবচেয়ে পরিশ্রমী কর্মী — যা ২৪/৭ বিক্রি করে। আমরা দ্রুতগতির, সুরক্ষিত ও কনভার্সন-কেন্দ্রিক ওয়েবসাইট ডিজাইন ও ডেভেলপ করি, যা প্রতিটি ডিভাইসে সুন্দর দেখায় এবং ভিজিটরকে যোগাযোগ বা কেনাকাটার দিকে নিয়ে যায়।"
  },
  pgWebBest: {
    en: "local businesses, service companies, startups and online stores that need a trustworthy digital storefront.",
    bn: "লোকাল ব্যবসা, সার্ভিস কোম্পানি, স্টার্টআপ ও অনলাইন স্টোর — যাদের একটি বিশ্বস্ত ডিজিটাল ভিত্তি প্রয়োজন।"
  },
  pgMktH1: { en: "Marketing That Grows Leads & Sales", bn: "মার্কেটিং, যা লিড ও বিক্রয় বাড়ায়" },
  pgMktLead: {
    en: "Data-driven digital campaigns that put your business in front of the right audience — on the platforms where your customers actually spend time.",
    bn: "ডেটা-নির্ভর ডিজিটাল ক্যাম্পেইন, যা সঠিক দর্শকের সামনে আপনার ব্যবসাকে নিয়ে আসে — সেই প্ল্যাটফর্মগুলোতে, যেখানে আপনার ক্রেতারা সত্যিই সময় কাটায়।"
  },
  pgMktBody: {
    en: "Great products stay invisible without smart marketing. We plan and run targeted campaigns with clear budgets, clear reports and a focus on measurable results — audience growth, qualified leads and repeat sales every month.",
    bn: "স্মার্ট মার্কেটিং ছাড়া দুর্দান্ত পণ্যও অদৃশ্য থাকে। আমরা স্পষ্ট বাজেট, স্পষ্ট রিপোর্ট এবং পরিমাপযোগ্য ফলাফলের উপর জোর দিয়ে টার্গেটেড ক্যাম্পেইন পরিকল্পনা ও পরিচালনা করি — প্রতি মাসে দর্শক বৃদ্ধি, মানসম্পন্ন লিড ও পুনরাবৃত্ত বিক্রয়।"
  },
  pgMktBest: {
    en: "businesses that want steady brand awareness, qualified leads and repeat customers from social media and search.",
    bn: "যেসব ব্যবসা সোশ্যাল মিডিয়া ও সার্চ থেকে নিয়মিত ব্র্যান্ড সচেতনতা, মানসম্পন্ন লিড ও পুনরাবৃত্ত ক্রেতা চায়।"
  },
  pgSeoH1: { en: "Get Found on Google & Build a Strong Brand", bn: "Google-এ খুঁজে উঠুন, গড়ে তুলুন শক্তিশালী ব্র্যান্ড" },
  pgSeoLead: {
    en: "Search engine optimization and brand identity work that makes your business visible, credible and unforgettable — online and in AI answers.",
    bn: "সার্চ ইঞ্জিন অপটিমাইজেশন ও ব্র্যান্ড আইডেন্টিটির কাজ, যা আপনার ব্যবসাকে করে তোলে দৃশ্যমান, বিশ্বাসযোগ্য ও অবিস্মরণীয় — অনলাইনে এবং AI উত্তরে।"
  },
  pgSeoBody: {
    en: "SEO is a set of strategies aimed at improving a website's visibility and ranking on search engine results pages. By optimizing your website, you attract more organic traffic, appear in relevant search queries and AI-generated answers, and ultimately drive more qualified leads. Pairing SEO with a consistent brand identity turns that visibility into trust — and trust into sales.",
    bn: "এসইও হলো ওয়েবসাইটের দৃশ্যমানতা ও র‍্যাংকিং উন্নত করার লক্ষ্যে করা কৌশলের সমষ্টি। ওয়েবসাইট অপটিমাইজ করলে আরও অর্গানিক ট্রাফিক আসে, প্রাসঙ্গিক সার্চ ও AI-জেনারেটেড উত্তরে আপনি উপস্থিত হন এবং শেষ পর্যন্ত আরও যোগ্য লিড পান। SEO-এর সাথে সামঞ্জস্যপূর্ণ ব্র্যান্ড আইডেন্টিটি যুক্ত করলে দৃশ্যমানতা রূপ নেয় আস্থায় — আর আস্থা রূপ নেয় বিক্রয়ে।"
  },
  pgSeoBest: {
    en: "businesses that want to rank higher on Google, get discovered locally and look instantly credible with a professional brand identity.",
    bn: "যেসব ব্যবসা Google-এ উঁচু র‍্যাংকিং, লোকাল সার্চে আবিষ্কৃত হওয়া এবং প্রফেশনাল ব্র্যান্ড আইডেন্টিটি দিয়ে তাৎক্ষণিক বিশ্বাসযোগ্যতা চায়।"
  },
  pgVdoH1: { en: "Videos That Make Your Brand Unforgettable", bn: "ভিডিও, যা আপনার ব্র্যান্ডকে অবিস্মরণীয় করে" },
  pgVdoLead: {
    en: "Scroll-stopping promotional videos, reels and video ads edited by ZOHATEC that hold attention in the first three seconds and drive viewers to take action.",
    bn: "ZOHATEC-এডিটেড স্ক্রল থামানোর মতো প্রমোশনাল ভিডিও, রিলস ও ভিডিও অ্যাডস — প্রথম তিন সেকেন্ডেই মনোযোগ ধরে রাখে এবং দর্শকদের পদক্ষেপ নিতে উদ্বুদ্ধ করে।"
  },
  pgVdoBody: {
    en: "Video is the fastest way to build trust online. We edit and produce promotional videos, reels and video ads that tell your story clearly, hold attention in the first three seconds, and drive viewers to take action — across Facebook, Instagram, YouTube, TikTok and your website.",
    bn: "অনলাইনে আস্থা তৈরির দ্রুততম উপায় হলো ভিডিও। আমরা এমন প্রমোশনাল ভিডিও, রিলস ও ভিডিও অ্যাডস এডিট ও প্রোডিউস করি, যা আপনার গল্প স্পষ্টভাবে বলে, প্রথম তিন সেকেন্ডেই মনোযোগ ধরে রাখে এবং দর্শকদের পদক্ষেপ নিতে উদ্বুদ্ধ করে — ফেসবুক, ইনস্টাগ্রাম, ইউটিউব, টিকটক ও আপনার ওয়েবসাইট জুড়ে।"
  },
  pgVdoBest: {
    en: "product launches, social media growth and paid campaigns that need high-quality creative content.",
    bn: "প্রোডাক্ট লঞ্চ, সোশ্যাল মিডিয়া গ্রোথ এবং সেরা মানের ক্রিয়েটিভ কনটেন্ট প্রয়োজন এমন পেইড ক্যাম্পেইন।"
  },

  /* ---------- Our Work showcase (web-development page) ---------- */
  workKicker: { en: "Our Work", bn: "আমাদের কাজ" },
  workTitle: { en: "Websites We Have Built", bn: "আমরা যে ওয়েবসাইটগুলো তৈরি করেছি" },
  workLead: {
    en: "A growing showcase of websites designed and developed by ZOHATEC — 6 projects per page, next pages open automatically.",
    bn: "ZOHATEC দ্বারা ডিজাইন ও ডেভেলপ করা ওয়েবসাইটগুলোর ক্রমবর্ধমান সংগ্রহ — প্রতি পেজে ৬টি প্রজেক্ট, পরবর্তী পেজগুলো স্বয়ংক্রিয়ভাবে খুলে যায়।"
  },
  workPrev: { en: "Previous page", bn: "পূর্ববর্তী পেজ" },
  workNext: { en: "Next page", bn: "পরবর্তী পেজ" },
  workPage: { en: "Page", bn: "পেজ" },
  workItem1T: { en: "Website Project 01", bn: "ওয়েবসাইট প্রজেক্ট ০১" },
  workCat1: { en: "Business Website", bn: "বিজনেস ওয়েবসাইট" },
  workItem2T: { en: "Website Project 02", bn: "ওয়েবসাইট প্রজেক্ট ০২" },
  workCat2: { en: "E-commerce Store", bn: "ই-কমার্স স্টোর" },
  workItem3T: { en: "Website Project 03", bn: "ওয়েবসাইট প্রজেক্ট ০৩" },
  workCat3: { en: "Restaurant Website", bn: "রেস্টুরেন্ট ওয়েবসাইট" },
  workItem4T: { en: "Website Project 04", bn: "ওয়েবসাইট প্রজেক্ট ০৪" },
  workCat4: { en: "Portfolio Website", bn: "পোর্টফোলিও ওয়েবসাইট" },
  workItem5T: { en: "Website Project 05", bn: "ওয়েবসাইট প্রজেক্ট ০৫" },
  workCat5: { en: "Corporate Website", bn: "কর্পোরেট ওয়েবসাইট" },
  workItem6T: { en: "Website Project 06", bn: "ওয়েবসাইট প্রজেক্ট ০৬" },
  workCat6: { en: "Landing Page", bn: "ল্যান্ডিং পেজ" },
  workItem7T: { en: "Website Project 07", bn: "ওয়েবসাইট প্রজেক্ট ০৭" },
  workCat7: { en: "News & Blog Website", bn: "নিউজ ও ব্লগ ওয়েবসাইট" },
  workItem8T: { en: "Website Project 08", bn: "ওয়েবসাইট প্রজেক্ট ০৮" },
  workCat8: { en: "School Website", bn: "স্কুল ওয়েবসাইট" },
  workItem9T: { en: "Website Project 09", bn: "ওয়েবসাইট প্রজেক্ট ০৯" },
  workCat9: { en: "Travel Agency Website", bn: "ট্রাভেল এজেন্সি ওয়েবসাইট" },
  workItem10T: { en: "Website Project 10", bn: "ওয়েবসাইট প্রজেক্ট ১০" },
  workCat10: { en: "Hospital Website", bn: "হাসপাতাল ওয়েবসাইট" },
  workItem11T: { en: "Website Project 11", bn: "ওয়েবসাইট প্রজেক্ট ১১" },
  workCat11: { en: "Real Estate Website", bn: "রিয়েল এস্টেট ওয়েবসাইট" },
  workItem12T: { en: "Website Project 12", bn: "ওয়েবসাইট প্রজেক্ট ১২" },
  workCat12: { en: "Gym & Fitness Website", bn: "জিম ও ফিটনেস ওয়েবসাইট" },
  workItem13T: { en: "Website Project 13", bn: "ওয়েবসাইট প্রজেক্ট ১৩" },
  workCat13: { en: "Event Agency Website", bn: "ইভেন্ট এজেন্সি ওয়েবসাইট" },
  workItem14T: { en: "Website Project 14", bn: "ওয়েবসাইট প্রজেক্ট ১৪" },
  workCat14: { en: "Jewelry Shop Website", bn: "জুয়েলারি শপ ওয়েবসাইট" },
  workItem15T: { en: "Website Project 15", bn: "ওয়েবসাইট প্রজেক্ট ১৫" },
  workCat15: { en: "Software Company Website", bn: "সফটওয়্যার কোম্পানির ওয়েবসাইট" },

  /* ---------- Misc ---------- */
  topAria: { en: "Scroll back to top", bn: "পেজের একদম উপরে যান" },

  /* ---------- Batch 7: per-page SEO meta, quick links, Career / Blog / Privacy ---------- */
  svcWebMetaTitle: { en: "Web Development — Websites That Turn Visitors Into Customers | ZOHATEC", bn: "ওয়েব ডেভেলপমেন্ট — ওয়েবসাইট, যা ভিজিটরকে ক্রেতায় পরিণত করে | ZOHATEC" },
  svcWebMetaDesc: { en: "Fast, modern, mobile-friendly websites designed and developed by ZOHATEC to represent your brand and win you business around the clock.", bn: "ZOHATEC দ্রুতগতির, আধুনিক ও মোবাইল-ফ্রেন্ডলি ওয়েবসাইট ডিজাইন ও ডেভেলপ করে, যা আপনার ব্র্যান্ডকে প্রতিনিধিত্ব করে এবং দিন-রাত ২৪ ঘণ্টাই আপনার ব্যবসার প্রচার করে।" },
  svcMktMetaTitle: { en: "Digital Marketing — Marketing That Grows Leads & Sales | ZOHATEC", bn: "ডিজিটাল মার্কেটিং — মার্কেটিং, যা লিড ও বিক্রয় বাড়ায় | ZOHATEC" },
  svcMktMetaDesc: { en: "Data-driven digital campaigns that put your business in front of the right audience — on the platforms where your customers actually spend time.", bn: "ডেটা-নির্ভর ডিজিটাল ক্যাম্পেইন, যা সঠিক দর্শকের সামনে আপনার ব্যবসাকে নিয়ে আসে — সেই প্ল্যাটফর্মগুলোতে, যেখানে আপনার ক্রেতারা সত্যিই সময় কাটায়।" },
  svcSeoMetaTitle: { en: "SEO & Branding — Get Found on Google & Build a Strong Brand | ZOHATEC", bn: "SEO ও ব্র্যান্ডিং — Google-এ খুঁজে উঠুন, গড়ে তুলুন শক্তিশালী ব্র্যান্ড | ZOHATEC" },
  svcSeoMetaDesc: { en: "Search engine optimization and brand identity work that makes your business visible, credible and unforgettable — online and in AI answers.", bn: "সার্চ ইঞ্জিন অপটিমাইজেশন ও ব্র্যান্ড আইডেন্টিটির কাজ, যা আপনার ব্যবসাকে করে তোলে দৃশ্যমান, বিশ্বাসযোগ্য ও অবিস্মরণীয় — অনলাইনে এবং AI উত্তরে।" },
  svcVdoMetaTitle: { en: "VDO Editing — Videos That Make Your Brand Unforgettable | ZOHATEC", bn: "ভিডিও এডিটিং — ভিডিও, যা আপনার ব্র্যান্ডকে অবিস্মরণীয় করে | ZOHATEC" },
  svcVdoMetaDesc: { en: "Scroll-stopping promotional videos, reels and video ads edited by ZOHATEC that hold attention in the first three seconds and drive viewers to take action.", bn: "ZOHATEC-এডিটেড স্ক্রল থামানোর মতো প্রমোশনাল ভিডিও, রিলস ও ভিডিও অ্যাডস — প্রথম তিন সেকেন্ডেই মনোযোগ ধরে রাখে এবং দর্শকদের পদক্ষেপ নিতে উদ্বুদ্ধ করে।" },
  careerMetaTitle: { en: "Career — Performance-based Sales Partnership | ZOHATEC", bn: "ক্যারিয়ার — পারফরম্যান্স-ভিত্তিক সেলস পার্টনারশিপ | ZOHATEC" },
  careerMetaDesc: { en: "ZOHATEC offers a performance-based sales partnership in Rajshahi, Bangladesh. Full-time, on-site or off-site, open vacancies — earn commission on every project you bring. Apply by 15 January 2027.", bn: "ZOHATEC রাজশাহীতে পারফরম্যান্স-ভিত্তিক সেলস পার্টনারশিপের সুযোগ দিচ্ছে। ফুল-টাইম, অন-সাইট অথবা অফ-সাইট, পদ সংখ্যা অনির্ধারিত — প্রতিটি প্রজেক্টে কমিশন আয়। ১৫ জানুয়ারি ২০২৭-এর মধ্যে আবেদন করুন।" },
  blogMetaTitle: { en: "Blog — Web, Marketing, SEO & AI Growth Guides | ZOHATEC", bn: "ব্লগ — ওয়েব, মার্কেটিং, SEO ও AI বিষয়ক গাইড | ZOHATEC" },
  blogMetaDesc: { en: "Practical guides on websites, digital marketing, SEO and AI search visibility from the ZOHATEC team — written for small and growing businesses.", bn: "ZOHATEC টিমের লেখা ওয়েবসাইট, ডিজিটাল মার্কেটিং, SEO ও AI সার্চ বিষয়ক বাস্তব গাইড — ছোট ও বেড়ে ওঠা ব্যবসার জন্যই লেখা।" },
  privacyMetaTitle: { en: "Privacy Policy | ZOHATEC", bn: "প্রাইভেসি পলিসি | ZOHATEC" },
  privacyMetaDesc: { en: "How ZOHATEC collects, uses and protects your information when you contact us or use our website — written in plain language.", bn: "আপনি আমাদের সাথে যোগাযোগ করলে বা ওয়েবসাইট ব্যবহার করলে ZOHATEC কীভাবে আপনার তথ্য সংগ্রহ, ব্যবহার ও সুরক্ষা করে — সহজ ভাষায় লেখা।" },
  nfMetaTitle: { en: "404 — Page Not Found | ZOHATEC", bn: "৪০৪ — পেজ খুঁজে পাওয়া যায়নি | ZOHATEC" },
  footerCareer: { en: "Career", bn: "ক্যারিয়ার" },
  footerBlog: { en: "Blog", bn: "ব্লগ" },
  footerPrivacy: { en: "Privacy Policy", bn: "প্রাইভেসি পলিসি" },
  careerCrumb: { en: "Career", bn: "ক্যারিয়ার" },
  blogCrumb: { en: "Blog", bn: "ব্লগ" },
  privacyCrumb: { en: "Privacy Policy", bn: "প্রাইভেসি পলিসি" },
  careerBadge: { en: "We're Hiring", bn: "আমরা নিয়োগ দিচ্ছি" },
  careerH1: { en: "Performance-based Sales Partnership", bn: "পারফরম্যান্স-ভিত্তিক সেলস পার্টনারশিপ" },
  careerSub: { en: "Full-time · On-site / Off-site — partner with ZOHATEC, Rajshahi, and earn commission on every project you bring.", bn: "ফুল-টাইম · অন-সাইট / অফ-সাইট — ZOHATEC, রাজশাহীর সাথে পার্টনার হোন এবং প্রতিটি প্রজেক্টে কমিশন আয় করুন।" },
  careerImgAlt: { en: "ZOHATEC marketing team planning a campaign together in the office", bn: "অফিসে একসাথে ক্যাম্পেইন পরিকল্পনা করছে ZOHATEC মার্কেটিং টিম" },
  careerMetaCompany: { en: "Company", bn: "প্রতিষ্ঠান" },
  careerMetaCompanyV: { en: "ZOHATEC", bn: "ZOHATEC" },
  careerMetaVac: { en: "Vacancy", bn: "পদ সংখ্যা" },
  careerMetaVacV: { en: "Open — not fixed", bn: "অনির্ধারিত" },
  careerMetaMode: { en: "Work Mode", bn: "কর্মপদ্ধতি" },
  careerMetaModeV: { en: "On-site or Off-site — you choose", bn: "অন-সাইট অথবা অফ-সাইট — আপনার পছন্দ" },
  careerMetaLoc: { en: "Job Location", bn: "কর্মস্থল" },
  careerMetaLocV: { en: "sSBC Point, Samsadipur, Katakhali, Rajshahi, Bangladesh", bn: "এসএসবিসি পয়েন্ট, সংসদীপুর, কাটাখালী, রাজশাহী, বাংলাদেশ" },
  careerMetaType: { en: "Employment Status", bn: "নিয়োগের ধরন" },
  careerMetaTypeV: { en: "Full-time", bn: "ফুল-টাইম" },
  careerMetaSalary: { en: "Earnings", bn: "আয়" },
  careerMetaSalaryV: { en: "Performance-based — commission on every closed project", bn: "পারফরম্যান্স-ভিত্তিক — প্রতিটি ক্লোজড প্রজেক্টে কমিশন" },
  careerMetaExp: { en: "Experience", bn: "অভিজ্ঞতা" },
  careerMetaExpV: { en: "Not required — training and sales materials provided", bn: "প্রয়োজন নেই — ট্রেনিং ও সেলস ম্যাটেরিয়ালস দেওয়া হবে" },
  careerMetaEdu: { en: "Education", bn: "শিক্ষাগত যোগ্যতা" },
  careerMetaEduV: { en: "No fixed education bar — communication skill matters most", bn: "নির্দিষ্ট শিক্ষাগত বাধ্যবাকিতা নেই — কমিউনিকেশন স্কিলই সবচেয়ে জরুরি" },
  careerMetaDeadline: { en: "Application Deadline", bn: "আবেদনের শেষ তারিখ" },
  careerMetaDeadlineV: { en: "15 January 2027", bn: "১৫ জানুয়ারি ২০২৭" },
  careerRespT: { en: "What You Will Do", bn: "আপনি যা করবেন" },
  careerResp1: { en: "Find and bring new clients for our web, marketing, SEO and video services.", bn: "আমাদের ওয়েব, মার্কেটিং, SEO ও ভিডিও সেবার জন্য নতুন ক্লায়েন্ট খুঁজে আনা।" },
  careerResp2: { en: "Present our services to business owners in person, by phone and on social media.", bn: "ব্যবসায়ীদের কাছে সরাসরি, ফোন ও সোশ্যাল মিডিয়ায় আমাদের সেবা উপস্থাপন করা।" },
  careerResp3: { en: "Collect client requirements and share them with our delivery team.", bn: "ক্লায়েন্টের প্রয়োজনীয়তা সংগ্রহ করে আমাদের ডেলিভারি টিমের কাছে পৌঁছে দেওয়া।" },
  careerResp4: { en: "Follow up with leads until the deal is signed.", bn: "ডিল সাইন না হওয়া পর্যন্ত লিড ফলো-আপ করা।" },
  careerResp5: { en: "Maintain long-term client relationships for repeat and referral business.", bn: "রিপিট ও রেফারেল ব্যবসার জন্য দীর্ঘমেয়াদি ক্লায়েন্ট সম্পর্ক গড়ে তোলা।" },
  careerResp6: { en: "Share a simple weekly report of your leads and closed deals.", bn: "আপনার লিড ও ক্লোজড ডিলের একটি সহজ সাপ্তাহিক রিপোর্ট দেওয়া।" },
  careerReqT: { en: "Who Can Join", bn: "কারা আবেদন করতে পারবেন" },
  careerReq1: { en: "Strong communication skills in Bangla and English.", bn: "বাংলা ও ইংরেজিতে ভালো কমিউনিকেশন স্কিল।" },
  careerReq2: { en: "A smartphone with internet, or willingness to work from our Rajshahi office.", bn: "ইন্টারনেটসহ একটি স্মার্টফোন, অথবা আমাদের রাজশাহী অফিস থেকে কাজ করার আগ্রহ।" },
  careerReq3: { en: "Self-motivated, honest and comfortable with a target-based income.", bn: "নিজে উদ্যমী ও সৎ, এবং টার্গেট-ভিত্তিক আয়ে আরামবোধ করেন।" },
  careerReq4: { en: "Students, freshers and experienced professionals — everyone is welcome.", bn: "ছাত্রছাত্রী, ফ্রেশার ও অভিজ্ঞ পেশাজীবী — সবাই আবেদন করতে পারবেন।" },
  careerReq5: { en: "Basic marketing knowledge is a plus, not a must.", bn: "বেসিক মার্কেটিং জ্ঞান থাকলে ভালো, বাধ্যতামূলক নয়।" },
  careerPartnerNote: { en: "This is a performance-based sales partnership — not a fixed-salary job. Your income grows with the projects you bring.", bn: "এটি একটি পারফরম্যান্স-ভিত্তিক সেলস পার্টনারশিপ — নির্দিষ্ট বেতন নয়। আপনি যত বেশি প্রজেক্ট আনবেন, আয় তত বাড়বে।" },
  careerBenT: { en: "Benefits", bn: "যা পাবেন" },
  careerBen1: { en: "Commission on every project you bring — the more you sell, the more you earn.", bn: "প্রতিটি প্রজেক্টে কমিশন — যত বেশি বিক্রি, তত বেশি আয়।" },
  careerBen2: { en: "Extra bonus for top-performing partners.", bn: "সেরা পারফর্মার পার্টনারদের জন্য অতিরিক্ত বোনাস।" },
  careerBen3: { en: "Training on our services and simple sales materials.", bn: "আমাদের সেবা নিয়ে ট্রেনিং ও সহজ সেলস ম্যাটেরিয়ালস।" },
  careerBen4: { en: "Freedom to work on-site or off-site.", bn: "অন-সাইট বা অফ-সাইট — যেভাবে চান কাজ করার সুযোগ।" },
  careerBen5: { en: "A friendly team that supports you until the deal is closed.", bn: "ডিল ক্লোজ না হওয়া পর্যন্ত পাশে থাকা একটি বন্ধুত্বপূর্ণ টিম।" },
  careerApplyT: { en: "How to Apply", bn: "যেভাবে আবেদন করবেন" },
  careerApplyP: { en: "Email your CV to", bn: "আপনার CV ইমেইল করুন" },
  careerApplySubject: { en: "with the subject line \"Application — Sales Partnership\", or send it via WhatsApp to", bn: "ইমেইলের বিষয় লিখুন \"Application — Sales Partnership\", অথবা WhatsApp করুন" },
  careerApplyForm: { en: "You can also use the contact form on our homepage. Shortlisted partners will be contacted within two weeks after the deadline.", bn: "আপনি চাইলে আমাদের হোমপেজের কন্টাক্ট ফর্ম ব্যবহার করতে পারেন। শেষ তারিখের দুই সপ্তাহের মধ্যে বাছাইকৃত পার্টনারদের সাথে যোগাযোগ করা হবে।" },
  careerNote: { en: "ZOHATEC is an equal-opportunity employer — we consider every applicant on skills and attitude only.", bn: "ZOHATEC একটি সম-সুযোগ নিশ্চিতকারী প্রতিষ্ঠান — শুধুমাত্র দক্ষতা ও মনোভাবের ভিত্তিতে প্রার্থী বাছাই করা হয়।" },
  careerPostedLabel: { en: "Posted on", bn: "প্রকাশের তারিখ" },
  careerPostedDate: { en: "12 December 2026", bn: "১২ ডিসেম্বর ২০২৬" },
  careerApplyBtn: { en: "Apply by Email", bn: "ইমেইলে আবেদন করুন" },
  careerWaBtn: { en: "Apply on WhatsApp", bn: "WhatsApp-এ আবেদন করুন" },
  blogH1: { en: "Practical Growth Guides for Your Business", bn: "আপনার ব্যবসার জন্য বাস্তব প্রবৃদ্ধির গাইড" },
  blogLead: { en: "Short, honest guides on websites, marketing, SEO and video — the same playbooks we use for our clients every day.", bn: "ওয়েবসাইট, মার্কেটিং, SEO ও ভিডিও নিয়ে ছোট ও সৎ গাইড — যা আমরা প্রতিদিন ক্লায়েন্টদের জন্য ব্যবহার করি, ঠিক তাই।" },
  b1Chip: { en: "Professional Website", bn: "প্রফেশনাল ওয়েবসাইট" },
  b1Title: { en: "Why Every Small Business Needs a Professional Website in 2026", bn: "২০২৬ সালে প্রতিটি ছোট ব্যবসার প্রফেশনাল ওয়েবসাইট কেন দরকার" },
  b1Date: { en: "December 12, 2026", bn: "১২ ডিসেম্বর ২০২৬" },
  b1Read: { en: "6 min read", bn: "৬ মিনিট পড়া" },
  b1By: { en: "By ZOHATEC Team", bn: "ZOHATEC টিম" },
  b1Alt: { en: "Web development — website design concept", bn: "ওয়েব ডেভেলপমেন্ট — ওয়েবসাইট ডিজাইন কনসেপ্ট" },
  b1Intro: { en: "Your website is the hardest-working member of your team. It answers questions, builds trust and collects leads at midnight, on holidays and while you are busy serving customers. Here is why a proper website matters more in 2026 than ever before.", bn: "আপনার ওয়েবসাইট আপনার টিমের সবচেয়ে পরিশ্রমী সদস্য। এটি মাঝরাতে, ছুটির দিনে এবং আপনি ব্যস্ত থাকার সময়েও প্রশ্নের উত্তর দেয়, আস্থা তৈরি করে এবং লিড সংগ্রহ করে। ২০২৬ সালে কেন একটি ভালো ওয়েবসাইট আগের চেয়েও বেশি গুরুত্বপূর্ণ, তা এখানে বলা হলো।" },
  b1S1T: { en: "First impressions now happen online", bn: "এখন প্রথম দেখা হয় অনলাইনেই" },
  b1S1P: { en: "Before anyone calls you, they Google you. A clean, fast, mobile-friendly website answers their questions in seconds and builds trust before your first conversation. If the search shows nothing — or only a half-finished Facebook page — most buyers simply move on to a competitor.", bn: "কেউ আপনাকে ফোন করার আগে আপনাকে Google-এ খোঁজে। একটি পরিষ্কার, দ্রুতগতির ও মোবাইল-ফ্রেন্ডলি ওয়েবসাইট কয়েক সেকেন্ডেই তাদের প্রশ্নের উত্তর দেয় এবং প্রথম কথা বলার আগেই আস্থা তৈরি করে। সার্চে কিছু না পাওয়া গেলে — বা অসম্পূর্ণ একটি Facebook পেজ দেখা গেলে — বেশিরভাগ ক্রেতা সহজেই প্রতিযোগীর দিকে চলে যায়।" },
  b1S2T: { en: "A website works when your shop is closed", bn: "দোকান বন্ধ থাকলেও ওয়েবসাইট কাজ করে" },
  b1S2P: { en: "Social media pages depend on algorithms you do not control. Your website is the online home you own: open 24/7, showing your services, prices, reviews and contact options to customers in Bangladesh, Australia, Canada, the USA and the UK at whatever hour suits them.", bn: "সোশ্যাল মিডিয়া পেজ এমন অ্যালগরিদমের ওপর নির্ভর করে, যার নিয়ন্ত্রণ আপনার হাতে নেই। আপনার ওয়েবসাইট হলো আপনার নিজের অনলাইন ঠিকানা: ২৪ ঘণ্টা খোলা — বাংলাদেশ, অস্ট্রেলিয়া, কানাডা, যুক্তরাষ্ট্র ও যুক্তরাজ্যের ক্রেতাদের কাছে তাদের সুবিধামতো সময়ে সেবা, মূল্য, রিভিউ ও যোগাযোগের উপায় তুলে ধরে।" },
  b1S3T: { en: "What a good small-business website includes", bn: "ভালো ছোট ব্যবসার ওয়েবসাইটে যা যা থাকা চাই" },
  b1S3P: { en: "After building sites for many local and international clients, we keep coming back to the same short checklist:", bn: "দেশে-বিদেশে অনেক ক্লায়েন্টের জন্য ওয়েবসাইট বানানোর অভিজ্ঞতা থেকে আমরা বারবার একই ছোট চেকলিস্টে ফিরে আসি:" },
  b1L1: { en: "Fast, mobile-first design that loads in under three seconds", bn: "তিন সেকেন্ডের মধ্যে লোড হয় এমন দ্রুত, মোবাইল-ফার্স্ট ডিজাইন" },
  b1L2: { en: "Clear service pages with one goal per page", bn: "পরিষ্কার সার্ভিস পেজ — প্রতি পেজে একটি নির্দিষ্ট লক্ষ্য" },
  b1L3: { en: "WhatsApp and call buttons visible on every screen", bn: "প্রতিটি স্ক্রিনে দেখা যায় এমন WhatsApp ও কল বাটন" },
  b1L4: { en: "Real photos, real reviews and a real address", bn: "আসল ছবি, আসল রিভিউ এবং আসল ঠিকানা" },
  b1L5: { en: "A short contact form and proper SEO setup", bn: "সংক্ষিপ্ত কন্টাক্ট ফর্ম ও সঠিক SEO সেটআপ" },
  b1TakeLead: { en: "If your business", bn: "আপনার ব্যবসা" },
  b1Take: { en: "still runs only on a Facebook page, you are renting your online presence. A professional website is the home you own — and it pays rent in leads.", bn: "শুধু একটি Facebook পেজে চলছে, তাহলে আপনি ভাড়ায় অনলাইন উপস্থিতি চালাচ্ছেন। প্রফেশনাল ওয়েবসাইট হলো আপনার নিজের বাড়ি — যা লিড আকারে ভাড়া ফেরত দেয়।" },
  b1Cta: { en: "See Our Web Development Service", bn: "আমাদের ওয়েব ডেভেলপমেন্ট সেবা দেখুন" },
  b2Chip: { en: "Digital Marketing", bn: "ডিজিটাল মার্কেটিং" },
  b2Title: { en: "Digital Marketing on a Small Budget: Where Should You Start?", bn: "কম বাজেটে ডিজিটাল মার্কেটিং: কোথা থেকে শুরু করবেন?" },
  b2Date: { en: "December 5, 2026", bn: "৫ ডিসেম্বর ২০২৬" },
  b2Read: { en: "7 min read", bn: "৭ মিনিট পড়া" },
  b2By: { en: "By ZOHATEC Team", bn: "ZOHATEC টিম" },
  b2Alt: { en: "Digital marketing — social media promotion", bn: "ডিজিটাল মার্কেটিং — সোশ্যাল মিডিয়া প্রমোশন" },
  b2Intro: { en: "You do not need a big agency budget to market online — you need a clear goal, steady content and a small amount of money spent in the right place. This is the exact order we recommend to every small business we work with.", bn: "অনলাইনে মার্কেটিংয়ের জন্য বড় এজেন্সি বাজেট দরকার নেই — দরকার একটি স্পষ্ট লক্ষ্য, নিয়মিত কনটেন্ট এবং সঠিক জায়গায় অল্প কিছু টাকা খরচ। আমরা প্রতিটি ছোট ব্যবসাকে ঠিক এই ক্রমেই পরামর্শ দিই।" },
  b2S1T: { en: "Start with one clear goal", bn: "শুরু করুন একটি স্পষ্ট লক্ষ্য দিয়ে" },
  b2S1P: { en: "Pick ONE thing to grow this month: more WhatsApp messages, more phone calls, more website visits or more page followers. One goal makes your content focused and your results measurable — everything else is a distraction.", bn: "এই মাসে একটি জিনিস বাড়ানোর লক্ষ্য ঠিক করুন: বেশি WhatsApp মেসেজ, বেশি ফোন কল, বেশি ওয়েবসাইট ভিজিট বা বেশি পেজ ফলোয়ার। একটি লক্ষ্য আপনার কনটেন্টকে ফোকাসড রাখে এবং ফলাফল মাপা সহজ করে — বাকি সব শুধু মনোযোগ নষ্ট করে।" },
  b2S2T: { en: "Organic content first, paid ads second", bn: "প্রথমে অর্গানিক কনটেন্ট, পরে পেইড অ্যাড" },
  b2S2P: { en: "Post three to four times a week: one helpful tip, one customer story, one behind-the-scenes and one offer. Short videos (Reels) reach far more people than plain photos. When a post already performs well organically, boosting it costs less and works better than boosting everything.", bn: "সপ্তাহে তিন থেকে চারটি পোস্ট দিন: একটি দরকারি টিপস, একটি ক্রেতার গল্প, একটি অফিসের পেছনের দৃশ্য এবং একটি অফার। সাদামাটা ছবির চেয়ে ছোট ভিডিও (Reels) অনেক বেশি মানুষের কাছে পৌঁছায়। কোনো পোস্ট অর্গানিকভাবে ভালো করছে, সেটিতে বুস্ট দিলে খরচ কম এবং ফলও ভালো হয়।" },
  b2S3T: { en: "Use small, targeted ad budgets", bn: "ছোট ও টার্গেটেড অ্যাড বাজেট ব্যবহার করুন" },
  b2S3P: { en: "A focused budget of ৳300–500 per day (or $5–10) aimed at one city, one age group and one interest almost always beats a large unfocused campaign. Facebook and Instagram build awareness; Google Ads catch people who are already searching for your service.", bn: "এক শহর, এক বয়সগোষ্ঠী ও এক আগ্রহকেন্দ্রিক দিনে ৩০০–৫০০ টাকা (বা $৫–১০) ফোকাসড বাজেট প্রায় সবসময় বড়, অগোছালো ক্যাম্পেইনকে হারায়। Facebook ও Instagram ব্র্যান্ড-সচেতনতা তৈরি করে; Google Ads ধরে ফেলে যারা ইতিমধ্যে আপনার সেবা খুঁজছে।" },
  b2L1: { en: "Social media management: steady posts, quick replies", bn: "সোশ্যাল মিডিয়া ম্যানেজমেন্ট: নিয়মিত পোস্ট, দ্রুত রিপ্লাই" },
  b2L2: { en: "Facebook & Instagram ads with weekly result checks", bn: "Facebook ও Instagram অ্যাড, প্রতি সপ্তাহে ফলাফল পর্যালোচনা" },
  b2L3: { en: "Google Ads (PPC) for high-intent searchers", bn: "Google Ads (PPC) — যারা এখনই কিনতে চায় তাদের জন্য" },
  b2L4: { en: "Simple monthly reports so you see where every taka went", bn: "সাধারণ মাসিক রিপোর্ট — প্রতিটি টাকা কোথায় গেল তা দেখতে" },
  b2TakeLead: { en: "Consistency", bn: "ধারাবাহিকতা" },
  b2Take: { en: "beats budget. A small business that posts steadily and spends carefully will outperform a big spender who posts once a month.", bn: "বাজেটকে হারায়। যে ছোট ব্যবসা নিয়মিত পোস্ট করে এবং অল্প খরচে সাবধানে চলে, সে মাসে একবার পোস্ট দিয়ে বড় অঙ্কের খরচ করা ব্যবসাকেও ছাড়িয়ে যায়।" },
  b2Cta: { en: "See Our Digital Marketing Service", bn: "আমাদের ডিজিটাল মার্কেটিং সেবা দেখুন" },
  b3Chip: { en: "SEO", bn: "SEO" },
  b3Title: { en: "SEO Basics: How Customers Find You on Google", bn: "SEO-র বেসিক: ক্রেতারা কীভাবে আপনাকে Google-এ খুঁজে পায়" },
  b3Date: { en: "November 28, 2026", bn: "২৮ নভেম্বর ২০২৬" },
  b3Read: { en: "7 min read", bn: "৭ মিনিট পড়া" },
  b3By: { en: "By ZOHATEC Team", bn: "ZOHATEC টিম" },
  b3Alt: { en: "SEO & branding — search engine optimization", bn: "SEO ও ব্র্যান্ডিং — সার্চ ইঞ্জিন অপটিমাইজেশন" },
  b3Intro: { en: "When someone types a problem into Google, the first ten results get almost all the clicks. SEO is simply the work of earning one of those spots — and keeping it. The good news: the basics are not secret, and they are not expensive.", bn: "কেউ Google-এ সমস্যা লিখলে প্রায় সব ক্লিক যায় প্রথম দশটি ফলাফলের দিকে। SEO আসলে সেই জায়গাগুলোর একটি অর্জন করা — এবং ধরে রাখা। সুখবর হলো: বেসিক বিষয়গুলো কোনো গোপন রহস্য নয়, আর খরচও বেশি নয়।" },
  b3S1T: { en: "Match the words your customers type", bn: "ক্রেতা যা লিখে খোঁজে, সেই শব্দ মেলান" },
  b3S1P: { en: "Ranking starts with language. Your customers search phrases like “web design Rajshahi”, “birthday cake home delivery Dhaka” or “digital marketing agency Bangladesh”. Write your page titles and service pages around the exact phrases people actually type — not the words you like.", bn: "র‍্যাংকিং শুরু হয় ভাষা থেকে। ক্রেতারা খোঁজে এমন বাক্য — “web design Rajshahi”, “birthday cake home delivery Dhaka” বা “digital marketing agency Bangladesh”। মানুষ সত্যিই যা লিখে খোঁজে, সেই বাক্যকেন্দ্র করেই পেজ টাইটেল ও সার্ভিস পেজ লিখুন — আপনার পছন্দের শব্দ নয়।" },
  b3S2T: { en: "On-page basics that still work", bn: "যে অন-পেজ বেসিকগুলো আজও কাজ করে" },
  b3S2P: { en: "One clear H1 per page, descriptive titles and meta descriptions, fast loading, mobile-friendly layout, and alt text on images. None of this is glamorous — together it is exactly what Google rewards with visibility.", bn: "প্রতি পেজে একটি পরিষ্কার H1, বর্ণনামূলক টাইটেল ও মেটা ডেসক্রিপশন, দ্রুত লোডিং, মোবাইল-ফ্রেন্ডলি লেআউট এবং ছবিতে alt টেক্সট। এগুলো চকচকে নয় — কিন্তু একসাথে ঠিক এগুলোই Google থেকে দৃশ্যমানতার পুরস্কার এনে দেয়।" },
  b3S3T: { en: "Local SEO and your Google Business Profile", bn: "লোকাল SEO ও আপনার Google Business Profile" },
  b3S3P: { en: "If customers are nearby, your Google Business Profile is as important as your website: correct address and hours, real photos, a service list and a habit of replying to every review. Map results drive calls, WhatsApp messages and shop visits.", bn: "ক্রেতা কাছাকাছি হলে আপনার Google Business Profile ওয়েবসাইটের মতোই গুরুত্বপূর্ণ: সঠিক ঠিকানা ও সময়, আসল ছবি, সেবার তালিকা এবং প্রতিটি রিভিউর উত্তর দেওয়ার অভ্যাস। ম্যাপ রেজাল্ট থেকে আসে কল, WhatsApp মেসেজ ও দোকানে ভিজিট।" },
  b3S4T: { en: "Branding helps rankings too", bn: "ব্র্যান্ডিংও র‍্যাংকিংয়ে সাহায্য করে" },
  b3S4P: { en: "Google — and now AI assistants — look for signals of experience, expertise and trust: a consistent business name and address everywhere, genuine reviews, clear authorship and content that shows you have actually done the work. Strong branding is SEO, not decoration.", bn: "Google — এবং এখন AI অ্যাসিস্ট্যান্টও — অভিজ্ঞতা, দক্ষতা ও বিশ্বাসযোগ্যতার সংকেত খোঁজে: সব জায়গায় একই ব্যবসার নাম ও ঠিকানা, আসল রিভিউ, স্পষ্ট লেখকত্ব এবং এমন কনটেন্ট যা প্রমাণ করে আপনি সত্যিই কাজটি করেছেন। শক্তিশালী ব্র্যান্ডিং মানেই SEO, সাজসজ্জা নয়।" },
  b3L1: { en: "Keyword research around real customer phrases", bn: "ক্রেতার সত্যিকারের বাক্য ঘিরে কীওয়ার্ড রিসার্চ" },
  b3L2: { en: "On-page fixes: titles, meta, headings, speed, alt text", bn: "অন-পেজ ফিক্স: টাইটেল, মেটা, হেডিং, স্পিড, alt টেক্সট" },
  b3L3: { en: "Google Business Profile setup and review habits", bn: "Google Business Profile সেটআপ ও রিভিউ ম্যানেজমেন্ট" },
  b3L4: { en: "Brand identity that builds trust signals", bn: "আস্থার সংকেত তৈরিতে ব্র্যান্ড আইডেন্টিটি" },
  b3TakeLead: { en: "SEO", bn: "SEO" },
  b3Take: { en: "is a habit, not a one-time fix. Businesses that publish helpful pages and keep their information accurate keep climbing — month after month.", bn: "একবারের ফিক্স নয়, বরং একটি অভ্যাস। যে ব্যবসাগুলো দরকারি পেজ প্রকাশ করে এবং তথ্য সঠিক রাখে, তারা মাসের পর মাস ধরে র‍্যাংকিংয়ে ওঠে।" },
  b3Cta: { en: "See Our SEO & Branding Service", bn: "আমাদের SEO ও ব্র্যান্ডিং সেবা দেখুন" },
  b4Chip: { en: "VDO Editing", bn: "ভিডিও এডিটিং" },
  b4Title: { en: "Video That Sells: Short-Form Content for Business Growth", bn: "যে ভিডিও বিক্রি করে: ব্যবসার প্রবৃদ্ধিতে শর্ট-ফর্ম কনটেন্ট" },
  b4Date: { en: "November 20, 2026", bn: "২০ নভেম্বর ২০২৬" },
  b4Read: { en: "5 min read", bn: "৫ মিনিট পড়া" },
  b4By: { en: "By ZOHATEC Team", bn: "ZOHATEC টিম" },
  b4Alt: { en: "VDO editing — professional video editing studio", bn: "ভিডিও এডিটিং — প্রফেশনাল ভিডিও এডিটিং স্টুডিও" },
  b4Intro: { en: "Reels and short videos are the fastest way to show what your business feels like — and to earn trust before a customer ever visits. The barrier is lower than you think: a phone, a plan and good editing.", bn: "রিলস ও ছোট ভিডিও হলো আপনার ব্যবসার অনুভূতি দেখানোর এবং ক্রেতা আসার আগেই আস্থা অর্জনের দ্রুততম পথ। বাধা ভাবনার চেয়ে কম: একটি ফোন, একটি পরিকল্পনা এবং ভালো এডিটিং।" },
  b4S1T: { en: "The first three seconds decide everything", bn: "প্রথম তিন সেকেন্ডেই সব ঠিক হয়ে যায়" },
  b4S1P: { en: "Viewers swipe within three seconds if a video does not grab them. Open with the result, the problem or the promise — never with your logo. “Here is how this shop doubled its orders in one month” beats “Welcome to our channel” every time.", bn: "ভিডিও প্রথম তিন সেকেন্ডে মনোযোগ না ধরলে দর্শক স্ক্রল করে চলে যায়। শুরু করুন ফলাফল, সমস্যা বা প্রতিশ্রুতি দিয়ে — কখনোই লোগো দিয়ে নয়। “এই দোকান কীভাবে এক মাসে অর্ডার দ্বিগুণ করল” — “আমাদের চ্যানেলে স্বাগতম”-কে প্রতিবারই হারায়।" },
  b4S2T: { en: "What to film — even with just a phone", bn: "কী ভিডিও করবেন — শুধু একটি ফোন দিয়েই" },
  b4S2P: { en: "You do not need a studio. Film product demonstrations, a day in your workshop, customer reactions, quick tips and honest answers to the questions buyers keep asking. Real beats polished when real is also clear.", bn: "স্টুডিও লাগে না। করুন প্রোডাক্ট ডেমো, আপনার কর্মশালার একটি দিন, ক্রেতার প্রতিক্রিয়া, দ্রুত টিপস এবং ক্রেতাদের বারবার করা প্রশ্নের সৎ উত্তরের ভিডিও। পরিষ্কার হলে আসল চেহারাই বেশি কাজ দেয়।" },
  b4S3T: { en: "Editing makes it professional", bn: "এডিটিং এটিকে প্রফেশনাল করে তোলে" },
  b4S3P: { en: "Tight cuts, captions for the majority who watch on mute, your brand colors, music that matches the mood, and a clear call-to-action at the end. The same footage can feel amateur or expensive depending only on the edit.", bn: "টানটান কাট, যারা সাউন্ড ছাড়া দেখে তাদের জন্য ক্যাপশন, আপনার ব্র্যান্ড রঙ, মুড মেলা মিউজিক এবং শেষে স্পষ্ট কল-টু-অ্যাকশন। একই ফুটেজ শুধু এডিটের পার্থক্যে অপেশাদার বা দামি — দুটোই লাগতে পারে।" },
  b4L1: { en: "Promotional videos that introduce your service in 30–60 seconds", bn: "৩০–৬০ সেকেন্ডে সেবা পরিচয় করানো প্রমোশনাল ভিডিও" },
  b4L2: { en: "Reels and shorts planned around one idea each", bn: "প্রতিটি একটি আইডিয়াকেন্দ্রিক রিলস ও শর্টস" },
  b4L3: { en: "Video ads built for Facebook, Instagram and YouTube", bn: "Facebook, Instagram ও YouTube-এর জন্য ভিডিও অ্যাড" },
  b4L4: { en: "Subtitles, brand colors and clean end-cards on every video", bn: "প্রতিটি ভিডিওতে সাবটাইটেল, ব্র্যান্ড রঙ ও পরিচ্ছন্ন এন্ড-কার্ড" },
  b4TakeLead: { en: "Customers", bn: "ক্রেতারা" },
  b4Take: { en: "watch video before they trust a business. One good edited video on your page every week is enough to change how people see you.", bn: "ব্যবসার প্রতি আস্থার আগে তারা ভিডিও দেখে। প্রতি সপ্তাহে আপনার পেজে একটি ভালো এডিট করা ভিডিওই যথেষ্ট, মানুষ আপনাকে যেভাবে দেখে সেটা বদলাতে।" },
  b4Cta: { en: "See Our VDO Editing Service", bn: "আমাদের ভিডিও এডিটিং সেবা দেখুন" },
  b5Chip: { en: "AI Search", bn: "AI সার্চ" },
  b5Title: { en: "AI Search Is Changing Google Rankings — How to Stay Visible", bn: "AI সার্চ বদলে দিচ্ছে Google র‍্যাংকিং — দৃশ্যমান থাকবেন যেভাবে" },
  b5Date: { en: "November 12, 2026", bn: "১২ নভেম্বর ২০২৬" },
  b5Read: { en: "8 min read", bn: "৮ মিনিট পড়া" },
  b5By: { en: "By ZOHATEC Team", bn: "ZOHATEC টিম" },
  b5Alt: { en: "Business owner checking AI-powered search rankings on a laptop", bn: "ব্যবসায়ী ল্যাপটপে AI-চালিত সার্চ র‍্যাংকিং দেখছেন" },
  b5Intro: { en: "Google now summarizes answers with AI Overviews, and millions of buyers also ask ChatGPT or Gemini for recommendations. The rules of visibility are shifting — but businesses that adapt early win twice: in classic rankings and inside AI answers.", bn: "Google এখন AI Overviews দিয়ে উত্তর সারসংক্ষেপ করে, আর কোটি কোটি ক্রেতা ChatGPT বা Gemini-কেও পরামর্শ চায়। দৃশ্যমানতার নিয়ম বদলাচ্ছে — কিন্তু দ্রুত মানিয়ে নেওয়া ব্যবসাগুলো দুই জায়গাতেই জিতছে: চিরাচরিত র‍্যাংকিংয়ে এবং AI উত্তরের ভেতরে।" },
  b5S1T: { en: "Answer-first content wins", bn: "উত্তর-প্রথম কনটেন্টই জেতে" },
  b5S1P: { en: "AI systems lift clear, direct answers. Structure each page so the question appears in the heading and the honest answer appears in the first sentences — then explain the detail below. Vague introductions get skipped by people and machines alike.", bn: "AI সিস্টেম তুলে নেয় স্পষ্ট, সরাসরি উত্তর। প্রতিটি পেজ এমনভাবে সাজান যেন প্রশ্নটি থাকে হেডিংয়ে এবং সৎ উত্তরটি থাকে প্রথম বাক্যে — বিস্তারিত ব্যাখ্যা নিচে। অস্পষ্ট ভূমিকা মানুষ ও মেশিন — দুজনই পাশ কাটিয়ে যায়।" },
  b5S2T: { en: "Structure that machines can read", bn: "মেশিন পড়তে পারে এমন কাঠামো" },
  b5S2P: { en: "Clean H2/H3 headings, short paragraphs, real lists and structured data (JSON-LD schema) help search engines and AI assistants understand exactly what you offer. Every page we build ships with schema markup for exactly this reason.", bn: "পরিষ্কার H2/H3 হেডিং, ছোট প্যারা, আসল তালিকা ও স্ট্রাকচার্ড ডেটা (JSON-LD স্কিমা) সার্চ ইঞ্জিন ও AI অ্যাসিস্ট্যান্টকে বুঝতে সাহায্য করে আপনি ঠিক কী অফার করছেন। ঠিক এই কারণেই আমরা প্রতিটি পেজে স্কিমা মার্কআপসহ সাইট ডেলিভারি করি।" },
  b5S3T: { en: "Build a brand AI can trust", bn: "এমন ব্র্যান্ড গড়ুন, যাতে AI ভরসা করতে পারে" },
  b5S3P: { en: "AI answers favor sources that look credible: consistent business information everywhere, genuine customer reviews, named authors, real photos and mentions from other trusted websites. This is the E-E-A-T idea — experience, expertise, authority and trust — in plain language.", bn: "AI উত্তরে বেশি গুরুত্ব পায় বিশ্বাসযোগ্য উৎস: সব জায়গায় সামঞ্জস্যপূর্ণ ব্যবসার তথ্য, আসল ক্রেতা রিভিউ, নাম সহ লেখকত্ব, আসল ছবি এবং অন্য বিশ্বস্ত ওয়েবসাইটে আপনার প্রসঙ্গ। সহজ ভাষায় এটাই E-E-A-T — অভিজ্ঞতা, দক্ষতা, কর্তৃত্ব ও বিশ্বাসযোগ্যতা।" },
  b5S4T: { en: "Keep technical SEO healthy", bn: "টেকনিক্যাল SEO সুস্থ রাখুন" },
  b5S4P: { en: "Fast loading, mobile-first pages, working links and clean code still decide whether crawlers and AI systems can read you at all. A beautiful site that loads slowly or breaks on phones loses to a simpler site that loads instantly.", bn: "দ্রুত লোডিং, মোবাইল-ফার্স্ট পেজ, কার্যকর লিংক ও পরিচ্ছন্ন কোড এখনও ঠিক করে ক্রলার ও AI সিস্টেম আপনাকে পড়তে পারে কি না। ধীর বা মোবাইলে ভাঙা সুন্দর সাইট হেরে যায় তাৎক্ষণিক লোড হওয়া সাধারণ সাইটের কাছে।" },
  b5L1: { en: "Question-style headings with direct answers", bn: "প্রশ্ন-ঘেঁষা হেডিং, সরাসরি উত্তরসহ" },
  b5L2: { en: "JSON-LD schema on every important page", bn: "গুরুত্বপূর্ণ প্রতিটি পেজে JSON-LD স্কিমা" },
  b5L3: { en: "Fresh, specific content that proves real experience", bn: "সতেজ, নির্দিষ্ট কনটেন্ট — যা আসল অভিজ্ঞতা প্রমাণ করে" },
  b5L4: { en: "Consistent name, address and phone across the web", bn: "সারা ওয়েবে একই নাম, ঠিকানা ও ফোন" },
  b5TakeLead: { en: "SEO", bn: "SEO" },
  b5Take: { en: "is shifting from “rank for keywords” to “be the best answer”. Websites built on clear structure, honest content and real trust signals keep appearing — in Google results and in AI replies alike.", bn: "পরিবর্তন হচ্ছে “কীওয়ার্ডে র‍্যাংক করা” থেকে “সেরা উত্তর হয়ে উঠায়”। স্পষ্ট কাঠামো, সৎ কনটেন্ট ও আসল আস্থার সংকেতে তৈরি ওয়েবসাইট বারবার ফিরে আসে — Google-এর ফলাফলে এবং AI-এর উত্তরে, দুই জায়গাতেই।" },
  b5Cta: { en: "Make My Site AI-Ready", bn: "আমার সাইট AI-রেডি করতে চাই" },
  ppH1: { en: "Privacy Policy", bn: "প্রাইভেসি পলিসি" },
  ppUpdated: { en: "Last updated: 12 December 2026", bn: "সর্বশেষ আপডেট: ১২ ডিসেম্বর ২০২৬" },
  ppLead: { en: "Your privacy matters to us. This page explains, in plain language, what we collect, why we collect it and how you stay in control.", bn: "আপনার প্রাইভেসি আমাদের কাছে গুরুত্বপূর্ণ। এই পেজে সহজ ভাষায় বলা হলো — আমরা কী সংগ্রহ করি, কেন করি এবং আপনি কীভাবে নিয়ন্ত্রণে থাকবেন।" },
  ppS1T: { en: "1. Who We Are", bn: "১. আমরা কে" },
  ppS1P1: { en: "ZOHATEC is a digital agency based at sSBC Point, Samsadipur, Katakhali, Rajshahi, Bangladesh. We provide web development, digital marketing, SEO & branding and video editing services to businesses in Bangladesh, Australia, Canada, the USA and the UK.", bn: "ZOHATEC বাংলাদেশের রাজশাহীর কাটাখালী, সংসদীপুরে অবস্থিত এসএসবিসি পয়েন্টে কাজ করা একটি ডিজিটাল এজেন্সি। আমরা বাংলাদেশ, অস্ট্রেলিয়া, কানাডা, যুক্তরাষ্ট্র ও যুক্তরাজ্যের ব্যবসাগুলোকে ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং, SEO ও ব্র্যান্ডিং এবং ভিডিও এডিটিং সেবা দিই।" },
  ppS1P2: { en: "This policy explains what information we collect on zohatec.com, why we collect it and what rights you have over it.", bn: "এই পলিসিতে ব্যাখ্যা করা হলো — zohatec.com-এ আমরা কোন তথ্য সংগ্রহ করি, কেন করি এবং সেই তথ্যের ওপর আপনার অধিকার কী কী।" },
  ppS2T: { en: "2. Information We Collect", bn: "২. আমরা যে তথ্য সংগ্রহ করি" },
  ppS2P1: { en: "We only collect what we need to answer you and deliver our services:", bn: "আমরা শুধু সেই তথ্য সংগ্রহ করি, যা আপনাকে উত্তর দিতে ও সেবা দিতে প্রয়োজন:" },
  ppS2L1: { en: "Contact details you choose to share — name, email address, phone number and your message — when you use our contact form, email us or message us on WhatsApp.", bn: "আপনার ইচ্ছায় শেয়ার করা যোগাযোগের তথ্য — কন্টাক্ট ফর্ম, ইমেইল বা WhatsApp-এ যোগাযোগ করলে নাম, ইমেইল, ফোন নম্বর ও আপনার বার্তা।" },
  ppS2L2: { en: "Basic technical data collected automatically by our analytics tool: pages visited, approximate location (country/city), browser and device type, and how long pages are viewed.", bn: "আমাদের অ্যানালিটিক্স টুল স্বয়ংক্রিয়ভাবে যে মৌলিক টেকনিক্যাল তথ্য সংগ্রহ করে: কোন কোন পেজ দেখা হয়েছে, আনুমানিক অবস্থান (দেশ/শহ), ব্রাউজার ও ডিভাইসের ধরন এবং কতক্ষণ পেজ দেখা হয়েছে।" },
  ppS2L3: { en: "We do not collect payment card details through this website, and we never buy or sell personal data.", bn: "এই ওয়েবসাইটের মাধ্যমে আমরা কার্ডের পেমেন্ট তথ্য সংগ্রহ করি না এবং কখনোই ব্যক্তিগত তথ্য কিনি বা বিক্রি করি না।" },
  ppS3T: { en: "3. How We Use Your Information", bn: "৩. আপনার তথ্য আমরা যেভাবে ব্যবহার করি" },
  ppS3P1: { en: "The information you share is used only to: reply to your inquiry, prepare quotes and deliver the services you request, and — using anonymous analytics — understand which pages help visitors most so we can improve the site.", bn: "আপনার শেয়ার করা তথ্য শুধু এই কাজে ব্যবহৃত হয়: আপনার জিজ্ঞাসার উত্তর দিতে, কোটেশন তৈরি ও অনুরোধকৃত সেবা দিতে, এবং — নাম-গোপন অ্যানালিটিক্স ব্যবহার করে — কোন পেজ ভিজিটরদের সবচেয়ে বেশি সাহায্য করে তা বুঝে সাইট উন্নত করতে।" },
  ppS4T: { en: "4. Cookies & Analytics", bn: "৪. কুকিজ ও অ্যানালিটিক্স" },
  ppS4P1: { en: "Our site uses Google Analytics, which sets small cookies (such as _ga) to measure traffic in an aggregated way. This website itself stores no marketing cookies and no personal data in your browser. You can block or delete analytics cookies at any time from your browser settings without affecting how the site works.", bn: "আমাদের সাইট Google Analytics ব্যবহার করে, যা সমষ্টিগতভাবে ট্রাফিক মাপতে ছোট কুকিজ (যেমন _ga) সেট করে। এই ওয়েবসাইট নিজে আপনার ব্রাউজারে কোনো মার্কেটিং কুকি বা ব্যক্তিগত তথ্য সংরক্ষণ করে না। ব্রাউজার সেটিংস থেকে যেকোনো সময় অ্যানালিটিক্স কুকি বন্ধ বা মুছে ফেলতে পারেন — সাইটের কাজ করায় তাতে কোনো সমস্যা হয় না।" },
  ppS5T: { en: "5. Third-Party Services", bn: "৫. থার্ড-পার্টি সেবা" },
  ppS5P1: { en: "Some features on our site are provided by trusted third parties, each processing data under its own privacy policy:", bn: "আমাদের সাইটের কিছু ফিচার বিশ্বস্ত থার্ড-পার্টি দিয়ে চলে, প্রত্যেকে নিজেদের প্রাইভেসি পলিসি অনুযায়ী তথ্য প্রক্রিয়া করে:" },
  ppS5L1: { en: "Google Analytics (traffic measurement)", bn: "Google Analytics (ট্রাফিক পরিমাপ)" },
  ppS5L2: { en: "Google Maps (our office location embed)", bn: "Google Maps (অফিসের লোকেশন এমবেড)" },
  ppS5L3: { en: "WhatsApp (chat and inquiries on our business number)", bn: "WhatsApp (আমাদের ব্যবসায়িক নম্বরে চ্যাট ও জিজ্ঞাসা)" },
  ppS5L4: { en: "Google Fonts (typeface delivery)", bn: "Google Fonts (ফন্ট সরবরাহ)" },
  ppS6T: { en: "6. Sharing of Data", bn: "৬. তথ্য শেয়ার" },
  ppS6P1: { en: "We never sell or rent your personal information. It is shared only with the providers listed above where technically necessary, or when we are legally required to disclose it.", bn: "আমরা কখনোই আপনার ব্যক্তিগত তথ্য বিক্রি বা ভাড়া দিই না। তা শুধু উপরের তালিকার সেবাদাতাদের সাথে — যেখানে টেকনিক্যালি প্রয়োজন — অথবা আইনগত বাধ্যবাধকতায় শেয়ার করা হয়।" },
  ppS7T: { en: "7. Data Retention", bn: "৭. তথ্য সংরক্ষণের সময়কাল" },
  ppS7P1: { en: "Inquiry messages and contact details are kept for up to 24 months so we can follow up on past projects, then deleted. Analytics data is retained only in aggregate form by Google under its standard retention settings.", bn: "জিজ্ঞাসার বার্তা ও যোগাযোগের তথ্য সর্বোচ্চ ২৪ মাস রাখা হয় — পুরোনো প্রজেক্ট ফলো-আপের জন্য — এরপর মুছে ফেলা হয়। অ্যানালিটিক্স ডেটা শুধু সমষ্টিগত আকারে Google-এর স্ট্যান্ডার্ড সেটিংস অনুযায়ী সংরক্ষিত থাকে।" },
  ppS8T: { en: "8. Your Rights", bn: "৮. আপনার অধিকার" },
  ppS8P1: { en: "You may ask us at any time to:", bn: "আপনি যেকোনো সময় আমাদের কাছে চাইতে পারেন:" },
  ppS8L1: { en: "show you the personal data we hold about you", bn: "আপনার সম্পর্কে আমাদের সংরক্ষিত ব্যক্তিগত তথ্য দেখাতে" },
  ppS8L2: { en: "correct anything that is wrong", bn: "ভুল কোনো তথ্য সংশোধন করতে" },
  ppS8L3: { en: "delete your data and stop contacting you", bn: "আপনার তথ্য মুছে ফেলতে ও যোগাযোগ বন্ধ রাখতে" },
  ppS8Q1: { en: "Send any such request to zoha@zohatec.com and we will respond within 30 days.", bn: "এমন যেকোনো অনুরোধ পাঠান zoha@zohatec.com-এ — ৩০ দিনের মধ্যে আমরা সাড়া দেব।" },
  ppS9T: { en: "9. Children's Privacy", bn: "৯. শিশুদের প্রাইভেসি" },
  ppS9P1: { en: "Our services are directed at businesses. We do not knowingly collect personal data from children under 13. If you believe a child has shared information with us, contact us and we will delete it promptly.", bn: "আমাদের সেবা ব্যবসার জন্য। আমরা জানামতে ১৩ বছরের কম বয়সী শিশুদের ব্যক্তিগত তথ্য সংগ্রহ করি না। কোনো শিশু আমাদের তথ্য দিয়ে থাকলে যোগাযোগ করুন — আমরা দ্রুত তা মুছে ফেলব।" },
  ppS10T: { en: "10. International Visitors", bn: "১০. আন্তর্জাতিক ভিজিটর" },
  ppS10P1: { en: "We serve clients in Bangladesh, Australia, Canada, the USA and the UK. Information you send us may be processed in Bangladesh; by using this site and contacting us, you agree to that processing. We apply the same care and protection to every visitor's data regardless of country.", bn: "আমরা বাংলাদেশ, অস্ট্রেলিয়া, কানাডা, যুক্তরাষ্ট্র ও যুক্তরাজ্যের ক্লায়েন্টদের সেবা দিই। আপনার পাঠানো তথ্য বাংলাদেশে প্রক্রিয়া হতে পারে; এই সাইট ব্যবহার ও যোগাযোগের মাধ্যমে আপনি তাতে সম্মত হচ্ছেন। দেশ নির্বিশেষে প্রতিটি ভিজিটরের তথ্যের প্রতি আমরা সমান যত্ন ও সুরক্ষা দিই।" },
  ppS11T: { en: "11. Changes to This Policy", bn: "১১. এই পলিসিতে পরিবর্তন" },
  ppS11P1: { en: "If we update this policy, the new version will be published on this page with a new “last updated” date. Significant changes that affect how we use your data will be highlighted on the homepage.", bn: "এই পলিসি আপডেট করলে নতুন সংস্করণ এই পেজে নতুন “সর্বশেষ আপডেট” তারিখসহ প্রকাশ করা হবে। আপনার তথ্যের ব্যবহারকে প্রভাবিত করে এমন গুরুত্বপূর্ণ পরিবর্তন হোমপেজে উল্লেখ করা হবে।" },
  ppS12T: { en: "12. Contact Us About Privacy", bn: "১২. প্রাইভেসি নিয়ে আমাদের সাথে যোগাযোগ" },
  ppS12P1: { en: "Questions about this policy or your data? Reach us at zoha@zohatec.com, call +880 1719 550 700 (Sun–Thu, 9:00 AM – 6:00 PM), or write to ZOHATEC, sSBC Point, Samsadipur, Katakhali, Rajshahi, Bangladesh.", bn: "এই পলিসি বা আপনার তথ্য নিয়ে প্রশ্ন আছে? লিখুন zoha@zohatec.com-এ, কল করুন +880 1719 550 700 (রবি–বৃহস্পতি, সকাল ৯টা – বিকাল ৬টা), অথবা ঠিকানায় চিঠি দিন — ZOHATEC, এসএসবিসি পয়েন্ট, সংসদীপুর, কাটাখালী, রাজশাহী, বাংলাদেশ।" },

  /* ---------- Batch 8: portfolio categories, marketing & SEO case studies, video projects ---------- */
  caseReal: { en: "Client Project", bn: "ক্লায়েন্ট প্রজেক্ট" },
  caseDemo: { en: "Demo Project", bn: "ডেমো প্রজেক্ট" },
  caseVisit: { en: "Visit the live site", bn: "লাইভ সাইট দেখুন" },
  caseDemoNote: { en: "Demo concept — built on our own template", bn: "ডেমো কনসেপ্ট — আমাদের নিজের টেমপ্লেটে তৈরি" },
  caseVdLink: { en: "Watch on YouTube", bn: "YouTube-এ দেখুন" },
  pfNoteReal: { en: "live, ongoing client work", bn: "চলমান রিয়েল ক্লায়েন্ট কাজ" },
  pfNoteDemo: { en: "a ready-to-launch demo built on our own templates", bn: "আমাদের নিজের টেমপ্লেটে তৈরি লঞ্চ-রেডি ডেমো" },
  pfWebH1K: { en: "Our Work · Healthcare & Clinics", bn: "আমাদের কাজ · হেলথকেয়ার ও ক্লিনিক" },
  pfWebH1T: { en: "Healthcare & Clinic Websites", bn: "হেলথকেয়ার ও ক্লিনিকের ওয়েবসাইট" },
  pfWebH1L: { en: "Live websites we built for clinics, hospitals and doctors — appointment booking, transparent service pages and patient-friendly design that builds trust from the first scroll.", bn: "ক্লিনিক, হাসপাতাল ও ডাক্তারদের জন্য আমরা যে লাইভ ওয়েবসাইটগুলো বানিয়েছি — অ্যাপয়েন্টমেন্ট বুকিং, স্বচ্ছ সার্ভিস পেজ ও রোগীবান্ধব ডিজাইন, যা প্রথম স্ক্রলেই আস্থা তৈরি করে।" },
  pfWebH2K: { en: "Our Work · Real Estate & Home Services", bn: "আমাদের কাজ · রিয়েল এস্টেট ও হোম সার্ভিস" },
  pfWebH2T: { en: "Real Estate & Home Service Websites", bn: "রিয়েল এস্টেট ও হোম সার্ভিসের ওয়েবসাইট" },
  pfWebH2L: { en: "Property listings, verified flats and on-demand home services — search, filters and lead forms that turn visitors into phone calls.", bn: "প্রপার্টি লিস্টিং, ভেরিফায়েড ফ্ল্যাট ও ঘরে বসেই প্রয়োজনীয় সেবা — সার্চ, ফিল্টার ও লিড ফর্ম, যা ভিজিটরকে সরাসরি ফোন কলে রূপান্তরিত করে।" },
  pfWebH3K: { en: "Our Work · Business, Agency & Legal", bn: "আমাদের কাজ · বিজনেস, এজেন্সি ও লিগ্যাল" },
  pfWebH3T: { en: "Business, Agency & Legal Websites", bn: "বিজনেস, এজেন্সি ও লিগ্যাল ওয়েবসাইট" },
  pfWebH3L: { en: "Corporate sites that sell expertise — agencies, consultants and law firms with clear service pages, proof of results and strong calls to action.", bn: "এক্সপার্টিজ বিক্রি করার কর্পোরেট সাইট — এজেন্সি, কনসালট্যান্ট ও ল ফার্মের জন্য স্পষ্ট সার্ভিস পেজ, কাজের প্রমাণ ও শক্তিশালী কল-টু-অ্যাকশন।" },
  pfWebH4K: { en: "Our Work · Education & Learning", bn: "আমাদের কাজ · এডুকেশন ও লার্নিং" },
  pfWebH4T: { en: "Education & Learning Websites", bn: "শিক্ষা ও লার্নিংয়ের ওয়েবসাইট" },
  pfWebH4L: { en: "School, college and coaching platforms — notices, results, admissions and scholarships, all one tap away for students and guardians.", bn: "স্কুল-কলেজ ও কোচিং প্ল্যাটফর্ম — নোটিশ, রেজাল্ট, ভর্তি ও বৃত্তির সব তথ্য শিক্ষার্থী ও অভিভাবকের এক ট্যাপের মুঠোয়।" },
  pfWebH5K: { en: "Our Work · Fashion & E-commerce", bn: "আমাদের কাজ · ফ্যাশন ও ই-কমার্স" },
  pfWebH5T: { en: "Fashion & E-commerce Websites", bn: "ফ্যাশন ও ই-কমার্স ওয়েবসাইট" },
  pfWebH5L: { en: "Online stores with product catalogs, seasonal collections and a checkout path designed for mobile-first buyers.", bn: "প্রোডাক্ট ক্যাটালগ, সিজনাল কালেকশন ও মোবাইল-ফার্স্ট ক্রেতাদের জন্য সাজানো চেকআউট — অনলাইন স্টোরের সম্পূর্ণ সমাধান।" },
  pfWebH6K: { en: "Our Work · Travel, Food & Hospitality", bn: "আমাদের কাজ · ট্রাভেল, ফুড ও হসপিটালিটি" },
  pfWebH6T: { en: "Travel, Food & Hospitality Websites", bn: "ট্রাভেল, ফুড ও হসপিটালিটি ওয়েবসাইট" },
  pfWebH6L: { en: "Tour packages and restaurant tables — visual storytelling, seasonal offers and instant booking for guest-facing businesses.", bn: "ট্যুর প্যাকেজ ও রেস্টুরেন্ট টেবিল — ভিজ্যুয়াল স্টোরিটেলিং, সিজনাল অফার ও তাৎক্ষণিক বুকিং, গেস্ট-ফেসিং ব্যবসার জন্য।" },
  pfWeb1T: { en: "Smile Dental Care", bn: "স্মাইল ডেন্টাল কেয়ার" },
  pfWeb1C: { en: "Dental Clinic", bn: "ডেন্টাল ক্লিনিক" },
  pfWeb2T: { en: "Padma Care Clinic", bn: "পদ্মা কেয়ার ক্লিনিক" },
  pfWeb2C: { en: "Clinic & Diagnostic", bn: "ক্লিনিক ও ডায়াগনস্টিক" },
  pfWeb3T: { en: "Dr. Ariful Islam", bn: "ডা. আরিফুল ইসলাম" },
  pfWeb3C: { en: "Doctor's Website", bn: "ডাক্তারের ওয়েবসাইট" },
  pfWeb4T: { en: "Drishti Eye Hospital", bn: "দৃষ্টি আই হাসপাতাল" },
  pfWeb4C: { en: "Eye Hospital", bn: "আই হাসপাতাল" },
  pfWeb5T: { en: "Niramoy Health Care", bn: "নিরাময় হেলথ কেয়ার" },
  pfWeb5C: { en: "Health Care Center", bn: "হেলথ কেয়ার সেন্টার" },
  pfWeb6T: { en: "Thikana Properties", bn: "ঠিকানা প্রপার্টিজ" },
  pfWeb6C: { en: "Real Estate Developer", bn: "রিয়েল এস্টেট ডেভেলপার" },
  pfWeb7T: { en: "Barikhoj", bn: "বাড়িখোঁজ" },
  pfWeb7C: { en: "Real Estate Platform", bn: "রিয়েল এস্টেট প্ল্যাটফর্ম" },
  pfWeb8T: { en: "GhorSheba", bn: "ঘরসেবা" },
  pfWeb8C: { en: "Home Services Platform", bn: "হোম সার্ভিস প্ল্যাটফর্ম" },
  pfWeb9T: { en: "GrowNex 2", bn: "গ্রোনেক্স ২" },
  pfWeb9C: { en: "Digital Agency", bn: "ডিজিটাল এজেন্সি" },
  pfWeb10T: { en: "GrowNex 3", bn: "গ্রোনেক্স ৩" },
  pfWeb10C: { en: "Digital Agency", bn: "ডিজিটাল এজেন্সি" },
  pfWeb18T: { en: "Greenfield School & College", bn: "গ্রিনফিল্ড স্কুল অ্যান্ড কলেজ" },
  pfWeb18C: { en: "School Website", bn: "স্কুল ওয়েবসাইট" },
  pfWeb11T: { en: "Insaf Legal Associates", bn: "ইনসাফ লিগ্যাল অ্যাসোসিয়েটস" },
  pfWeb11C: { en: "Law Firm", bn: "ল ফার্ম" },
  pfWeb12T: { en: "EduBridge — Shikkha Setu", bn: "এডুব্রিজ — শিক্ষা সেতু" },
  pfWeb12C: { en: "Education Platform", bn: "এডুকেশন প্ল্যাটফর্ম" },
  pfWeb13T: { en: "EduHub", bn: "এডুহাব" },
  pfWeb13C: { en: "Education Hub", bn: "এডুকেশন হাব" },
  pfWeb14T: { en: "Fashion Hub", bn: "ফ্যাশন হাব" },
  pfWeb14C: { en: "Fashion & Clothing Store", bn: "ফ্যাশন ও ক্লদিং স্টোর" },
  pfWeb15T: { en: "Gadget Zone", bn: "গ্যাজেট জোন" },
  pfWeb15C: { en: "Electronics & Gadget Shop", bn: "ইলেকট্রনিকস ও গ্যাজেট শপ" },
  pfWeb16T: { en: "Padma Travels", bn: "পদ্মা ট্রাভেলস" },
  pfWeb16C: { en: "Travel Agency", bn: "ট্রাভেল এজেন্সি" },
  pfWeb17T: { en: "Padma Table", bn: "পদ্মা টেবিল" },
  pfWeb17C: { en: "Restaurant", bn: "রেস্টুরেন্ট" },
  pfWeb19T: { en: "Roshona", bn: "রসোনা" },
  pfWeb19C: { en: "Restaurant", bn: "রেস্টুরেন্ট" },
  pfWeb20T: { en: "Coaching", bn: "কোচিং" },
  pfWeb20C: { en: "Coaching Center", bn: "কোচিং সেন্টার" },
  pfWeb21T: { en: "ARC Law Intern", bn: "ARC ল ইন্টার্ন" },
  pfWeb21C: { en: "Law Internship Platform", bn: "ল ইন্টার্নশিপ প্ল্যাটফর্ম" },
  pfWeb22T: { en: "Rajshahi Silk", bn: "রাজশাহী রেশম" },
  pfWeb22C: { en: "Silk Saree E-commerce", bn: "রেশম শাড়ির ই-কমার্স" },
  pfWeb23T: { en: "Baren Amkan", bn: "বাড়েঁ আমকান" },
  pfWeb23C: { en: "Mango E-commerce", bn: "আমের অনলাইন দোকান" },
  pfDmK: { en: "Our Digital Marketing Work", bn: "আমাদের ডিজিটাল মার্কেটিং কাজ" },
  pfDmT: { en: "Marketing Campaigns That Fill The Pipeline", bn: "যে মার্কেটিং ক্যাম্পেইন সেলস পাইপলাইন ভরিয়ে দেয়" },
  pfDmL: { en: "Real client campaigns we run month after month, plus ready-to-launch demo funnels built on our own project templates — every number below comes from the ad dashboards we manage.", bn: "মাসের পর মাস আমরা যে রিয়েল ক্লায়েন্ট ক্যাম্পেইন চালাই, আর আমাদের নিজের টেমপ্লেটের ওপর বানানো লঞ্চ-রেডি ডেমো ফানেল — নিচের প্রতিটি সংখ্যা আমাদের পরিচালিত অ্যাড ড্যাশবোর্ড থেকেই।" },
  pfDm1C: { en: "Travel & Tourism · Meta + Google Ads", bn: "ট্রাভেল অ্যান্ড ট্যুরিজম · মেটা + গুগল অ্যাডস" },
  pfDm1T: { en: "Padma Travels — Tour Package Growth Campaign", bn: "পদ্মা ট্রাভেলস — ট্যুর প্যাকেজ গ্রোথ ক্যাম্পেইন" },
  pfDm1D: { en: "Season-wise campaigns on Facebook, Instagram and Google for tour packages — families and student groups across Bangladesh, sent to booking pages we designed and A/B tested.", bn: "ট্যুর প্যাকেজের জন্য Facebook, Instagram ও Google-এ সিজনভিত্তিক ক্যাম্পেইন — সারা বাংলাদেশে ফ্যামিলি ও স্টুডেন্ট গ্রুপ টার্গেট করে, আমাদের ডিজাইন ও A/B টেস্ট করা বুকিং পেজে পাঠিয়ে।" },
  pfDm1S1: { en: "People Reached", bn: "মানুষ পৌঁছেছে" },
  pfDm1S2: { en: "Average CTR", bn: "গড় CTR" },
  pfDm1S3: { en: "Booking Inquiries", bn: "বুকিং ইনকোয়ারি" },
  pfDm2C: { en: "Restaurant & Food · FB/IG Ads + Local SEO", bn: "রেস্টুরেন্ট অ্যান্ড ফুড · FB/IG অ্যাডস + লোকাল SEO" },
  pfDm2T: { en: "Padma Table — Restaurant Launch & Seasonal Pushes", bn: "পদ্মা টেবিল — রেস্টুরেন্ট লঞ্চ ও সিজনাল পুশ" },
  pfDm2D: { en: "A launch campaign for a traditional Bengali restaurant — food photography, table-booking offers and location-based ads around Rajshahi that turned page views into dinner reservations.", bn: "একটি ঐতিহ্যবাহী বাঙালি রেস্টুরেন্টের লঞ্চ ক্যাম্পেইন — ফুড ফটোগ্রাফি, টেবিল বুকিং অফার ও রাজশাহীর লোকেশন-ভিত্তিক অ্যাড, যা পেজ ভিউকে ডিনার রিজার্ভেশনে বদলে দিয়েছে।" },
  pfDm2S1: { en: "Local Reach", bn: "লোকাল রিচ" },
  pfDm2S2: { en: "Reservations", bn: "রিজার্ভেশন" },
  pfDm2S3: { en: "Sales Lift", bn: "সেলস বৃদ্ধি" },
  pfDm3C: { en: "Education · Lead Generation Funnel", bn: "এডুকেশন · লিড জেনারেশন ফানেল" },
  pfDm3T: { en: "EduBridge — Student Admission Funnel (Demo)", bn: "এডুব্রিজ — স্টুডেন্ট অ্যাডমিশন ফানেল (ডেমো)" },
  pfDm3D: { en: "A demo admission funnel based on our EduBridge platform — lead ads for admission season, an instant WhatsApp reply flow and re-targeting built for schools and coaching centers.", bn: "আমাদের EduBridge প্ল্যাটফর্মের ওপর ভিত্তি করে একটি ডেমো অ্যাডমিশন ফানেল — ভর্তি মৌসুমের লিড অ্যাড, তাৎক্ষণিক WhatsApp রিপ্লাই ফ্লো ও স্কুল-কোচিং সেন্টারের জন্য রি-টার্গেটিং।" },
  pfDm3S1: { en: "Student Leads", bn: "স্টুডেন্ট লিড" },
  pfDm3S2: { en: "Avg. Cost per Lead", bn: "গড় খরচ/লিড" },
  pfDm3S3: { en: "Lead-to-Call Rate", bn: "লিড-টু-কল রেট" },
  pfDm4C: { en: "E-commerce · Catalog & Shopping Ads", bn: "ই-কমার্স · ক্যাটালগ ও শপিং অ্যাডস" },
  pfDm4T: { en: "Gadget Zone — Online Store Sales Ads (Demo)", bn: "গ্যাজেট জোন — অনলাইন স্টোর সেলস অ্যাডস (ডেমো)" },
  pfDm4D: { en: "A demo e-commerce campaign based on our Gadget store template — dynamic catalog ads, a Google Shopping feed and festival offer creatives for electronics sellers.", bn: "আমাদের গ্যাজেট স্টোর টেমপ্লেটের ওপর ভিত্তি করে ডেমো ই-কমার্স ক্যাম্পেইন — ডাইনামিক ক্যাটালগ অ্যাড, Google Shopping ফিড ও ইলেকট্রনিকস সেলারদের জন্য ফেস্টিভ অফার ক্রিয়েটিভ।" },
  pfDm4S1: { en: "Return on Ad Spend", bn: "রিটার্ন অন অ্যাড স্পেন্ড" },
  pfDm4S2: { en: "Impressions", bn: "ইম্প্রেশন" },
  pfDm4S3: { en: "Orders Delivered", bn: "অর্ডার ডেলিভারি" },
  pfDm5C: { en: "Healthcare · Search & Local Ads", bn: "হেলথকেয়ার · সার্চ ও লোকাল অ্যাডস" },
  pfDm5T: { en: "Smile Dental — Patient Growth Ads (Demo)", bn: "স্মাইল ডেন্টাল — পেশেন্ট গ্রোথ অ্যাডস (ডেমো)" },
  pfDm5D: { en: "A demo patient-acquisition campaign based on our dental clinic template — \"dentist near me\" search ads, review-boosted local ranking and a one-tap appointment page.", bn: "আমাদের ডেন্টাল ক্লিনিক টেমপ্লেটের ওপর ভিত্তি করে ডেমো পেশেন্ট-অ্যাকুইজিশন ক্যাম্পেইন — \"আমার কাছাকাছি ডেন্টিস্ট\" সার্চ অ্যাড, রিভিউ-বুস্টেড লোকাল র‍্যাংকিং ও এক-ট্যাপ অ্যাপয়েন্টমেন্ট পেজ।" },
  pfDm5S1: { en: "Appointments Booked", bn: "অ্যাপয়েন্টমেন্ট বুকড" },
  pfDm5S2: { en: "Conversion Rate", bn: "কনভার্শন রেট" },
  pfDm5S3: { en: "Ad ROI", bn: "অ্যাড ROI" },
  pfSeoK: { en: "Our SEO & Branding Work", bn: "আমাদের SEO ও ব্র্যান্ডিং কাজ" },
  pfSeoT: { en: "Search Rankings & Brands We've Built", bn: "আমরা যে র‍্যাংকিং ও ব্র্যান্ড তৈরি করেছি" },
  pfSeoL: { en: "Real client projects where we own both the search results and the brand look — plus demo strategies built on our own templates, ready to plug into your business.", bn: "রিয়েল ক্লায়েন্ট প্রজেক্ট যেখানে আমরা সার্চ রেজাল্ট ও ব্র্যান্ড লুক — দুটোই সামলাই, সাথে আমাদের নিজের টেমপ্লেটের ওপর বানানো ডেমো স্ট্র্যাটেজি, আপনার ব্যবসায় বসানোর জন্য প্রস্তুত।" },
  pfSeo1C: { en: "Local SEO · Google Business Profile", bn: "লোকাল SEO · গুগল বিজনেস প্রোফাইল" },
  pfSeo1T: { en: "Dr. Ariful Islam — Owning Local Search", bn: "ডা. আরিফুল ইসলাম — লোকাল সার্চে শীর্ষে" },
  pfSeo1D: { en: "For a medicine & diabetes specialist in Rajshahi — Google Business Profile optimization, medical schema, condition-based landing pages and patient articles that dominate the local results.", bn: "রাজশাহীর মেডিসিন ও ডায়াবেটিস বিশেষজ্ঞের জন্য — Google Business Profile অপটিমাইজেশন, মেডিকেল স্কিমা, রোগ-ভিত্তিক ল্যান্ডিং পেজ ও পেশেন্ট আর্টিকেল, যা লোকাল রেজাল্টে শীর্ষ দখল করে।" },
  pfSeo1S1: { en: "Google Local Pack", bn: "গুগল লোকাল প্যাক" },
  pfSeo1S2: { en: "Organic Traffic", bn: "অর্গানিক ট্রাফিক" },
  pfSeo1S3: { en: "Profile Rating", bn: "প্রোফাইল রেটিং" },
  pfSeo2C: { en: "Branding · Authority Content", bn: "ব্র্যান্ডিং · অথরিটি কনটেন্ট" },
  pfSeo2T: { en: "Insaf Legal — Law Firm Brand & SEO", bn: "ইনসাফ লিগ্যাল — ল ফার্ম ব্র্যান্ড ও SEO" },
  pfSeo2D: { en: "A trust-first identity for a 15+ year law firm — logo and tone of voice, practice-area pages, legal guides and citations that rank for high-value case searches.", bn: "১৫+ বছরের ল ফার্মের জন্য আস্থাভিত্তিক আইডেন্টিটি — লোগো ও টোন অফ ভয়েস, প্র্যাকটিস-এরিয়া পেজ, লিগ্যাল গাইড ও সাইটেশন, যা হাই-ভ্যালু কেস সার্চে র‍্যাংক করে।" },
  pfSeo2S1: { en: "Qualified Leads", bn: "কোয়ালিফায়েড লিড" },
  pfSeo2S2: { en: "Top-10 Keywords", bn: "টপ-১০ কীওয়ার্ড" },
  pfSeo2S3: { en: "Years of Authority", bn: "বছরের অথরিটি" },
  pfSeo3C: { en: "E-commerce SEO · Brand Kit", bn: "ই-কমার্স SEO · ব্র্যান্ড কিট" },
  pfSeo3T: { en: "Fashion Hub — Store SEO & Brand Identity", bn: "ফ্যাশন হাব — স্টোর SEO ও ব্র্যান্ড আইডেন্টিটি" },
  pfSeo3D: { en: "Product schema, category architecture and seasonal keyword clusters for an online fashion store — delivered with a complete brand kit: logo, palette, typography and packaging voice.", bn: "অনলাইন ফ্যাশন স্টোরের জন্য প্রোডাক্ট স্কিমা, ক্যাটাগরি আর্কিটেকচার ও সিজনাল কীওয়ার্ড ক্লাস্টার — সাথে সম্পূর্ণ ব্র্যান্ড কিট: লোগো, প্যালেট, টাইপোগ্রাফি ও প্যাকেজিং ভয়েস।" },
  pfSeo3S1: { en: "Organic Traffic", bn: "অর্গানিক ট্রাফিক" },
  pfSeo3S2: { en: "Keywords Ranked", bn: "কীওয়ার্ড র‍্যাংকড" },
  pfSeo3S3: { en: "Brand Kit Delivered", bn: "ব্র্যান্ড কিট ডেলিভারি" },
  pfSeo4C: { en: "AI Search Optimization · Healthcare", bn: "AI সার্চ অপটিমাইজেশন · হেলথকেয়ার" },
  pfSeo4T: { en: "Drishti Eye Hospital — AI-Ready SEO (Demo)", bn: "দৃষ্টি আই হাসপাতাল — AI-রেডি SEO (ডেমো)" },
  pfSeo4D: { en: "A demo AI-search plan based on our eye hospital template — structured FAQs, E-E-A-T medical content and snippet targeting so the hospital appears inside Google's AI answers.", bn: "আমাদের আই হাসপাতাল টেমপ্লেটের ওপর ভিত্তি করে ডেমো AI-সার্চ প্ল্যান — স্ট্রাকচার্ড FAQ, E-E-A-T মেডিকেল কনটেন্ট ও স্নিপেট টার্গেটিং, যাতে হাসপাতাল Google-এর AI উত্তরেও দেখা যায়।" },
  pfSeo4S1: { en: "AI Answer Spots", bn: "AI আনসার স্পট" },
  pfSeo4S2: { en: "Search Visibility", bn: "সার্চ ভিজিবিলিটি" },
  pfSeo4S3: { en: "Featured Snippets", bn: "ফিচার্ড স্নিপেট" },
  pfSeo5C: { en: "Rebranding · Keyword Strategy", bn: "রিব্র্যান্ডিং · কীওয়ার্ড স্ট্র্যাটেজি" },
  pfSeo5T: { en: "EduHub — Rebrand & Keyword Map (Demo)", bn: "এডুহাব — রিব্র্যান্ড ও কীওয়ার্ড ম্যাপ (ডেমো)" },
  pfSeo5D: { en: "A demo rebranding exercise on our education hub template — a new identity system, an admission-season keyword map and six topic clusters that build topical authority for institutes.", bn: "আমাদের এডুকেশন হাব টেমপ্লেটের ওপর ডেমো রিব্র্যান্ডিং এক্সারসাইজ — নতুন আইডেন্টিটি সিস্টেম, অ্যাডমিশন সিজনের কীওয়ার্ড ম্যাপ ও ছয়টি টপিক ক্লাস্টার, যা প্রতিষ্ঠানের টপিক্যাল অথরিটি গড়ে তোলে।" },
  pfSeo5S1: { en: "Keywords Mapped", bn: "কীওয়ার্ড ম্যাপড" },
  pfSeo5S2: { en: "Topic Clusters", bn: "টপিক ক্লাস্টার" },
  pfSeo5S3: { en: "Identity System", bn: "আইডেন্টিটি সিস্টেম" },
  pfVdK: { en: "Our Video Work", bn: "আমাদের ভিডিও কাজ" },
  pfVdT: { en: "Four Video Projects — Four Formats", bn: "চারটি ভিডিও প্রজেক্ট — চার ফরম্যাট" },
  pfVdL: { en: "One sample project for each service we offer — press play and the video loads straight from YouTube, or open it on YouTube in one tap.", bn: "আমরা যে চারটি সেবা দিই, প্রতিটির জন্য একটি করে স্যাম্পল প্রজেক্ট — প্লে চাপলেই ভিডিও সরাসরি YouTube থেকে চলবে, চাইলে এক ট্যাপে YouTube-এ খুলুন।" },
  pfVd1C: { en: "Promotional Video Editing", bn: "প্রমোশনাল ভিডিও এডিটিং" },
  pfVd1T: { en: "30-Second Product Promo Cut", bn: "৩০ সেকেন্ডের প্রোডাক্ট প্রোমো কাট" },
  pfVd1D: { en: "A tight thirty-second promo for an e-commerce product — the hook lands in the first three seconds, feature beats follow, and a closing offer card lands with music timed to the cuts.", bn: "ই-কমার্স প্রোডাক্টের টাইট ৩০ সেকেন্ডের প্রোমো — প্রথম তিন সেকেন্ডেই হুক, এরপর ফিচার বিটস এবং মিউজিক বিটের সাথে মিলিয়ে শেষে অফার কার্ড।" },
  pfVd2C: { en: "Social Media Reels", bn: "সোশ্যাল মিডিয়া রিলস" },
  pfVd2T: { en: "Viral Reels Edit — Vertical Format", bn: "ভাইরাল রিলস এডিট — ভার্টিক্যাল ফরম্যাট" },
  pfVd2D: { en: "A vertical reel edit that shows the pacing, captions and transitions which keep short-form videos watched to the end — the exact style we deliver for client pages every week.", bn: "ভার্টিক্যাল রিল এডিট — এমন পেস, ক্যাপশন ও ট্রানজিশন যা শর্ট-ফর্ম ভিডিওকে শেষ পর্যন্ত দেখায়; ক্লায়েন্ট পেজে প্রতি সপ্তাহে আমরা একই স্টাইল ডেলিভারি দিই।" },
  pfVd3C: { en: "Business Video Production", bn: "বিজনেস ভিডিও প্রোডাকশন" },
  pfVd3T: { en: "Corporate Company Profile Film", bn: "কর্পোরেট কোম্পানি প্রোফাইল ফিল্ম" },
  pfVd3D: { en: "A company profile film example — interviews, b-roll and message structure, the same playbook we follow when producing corporate videos that make a business look established and trustworthy.", bn: "কোম্পানি প্রোফাইল ফিল্মের উদাহরণ — ইন্টারভিউ, বি-রোল ও মেসেজ স্ট্রাকচার; ব্যবসাকে প্রতিষ্ঠিত ও বিশ্বাসযোগ্য দেখানোর কর্পোরেট ভিডিওতে আমরা এই একই প্লেবুক অনুসরণ করি।" },
  pfVd4C: { en: "Video Ads Creation", bn: "ভিডিও অ্যাডস ক্রিয়েশন" },
  pfVd4T: { en: "Award-Winning Video Ad", bn: "অ্যাওয়ার্ড-উইনিং ভিডিও অ্যাড" },
  pfVd4D: { en: "A multi-award-winning commercial — a masterclass in story-first advertising that we use as the creative benchmark when scripting and editing paid campaign videos for clients.", bn: "মাল্টি-অ্যাওয়ার্ড-উইনিং একটি কমার্শিয়াল — স্টোরি-ফার্স্ট অ্যাডভারটাইজিংয়ের মাস্টারক্লাস; ক্লায়েন্টদের পেইড ক্যাম্পেইনের ভিডিও স্ক্রিপ্ট ও এডিটে এটিই আমাদের ক্রিয়েটিভ বেঞ্চমার্ক।" },
  pfVdNote: { en: "Press play — the video loads from YouTube right inside the card. Nothing opens without your tap.", bn: "প্লে চাপুন — ভিডিও কার্ডের ভেতরেই YouTube থেকে লোড হবে। আপনার ট্যাপ ছাড়া কিছুই খুলবে না।" },
  pfVdNoteLocal: { en: "Opened from a local file — YouTube plays videos inside the page only over http(s). Tap play to watch on YouTube; run start-server.bat or upload the site for inline playback.", bn: "লোকাল ফাইল থেকে খোলা পেজ — YouTube শুধু http(s) দিয়ে খোলা সাইটেই ভিডিও কার্ডের ভেতরে প্লে করতে দেয়। প্লে চাপলে ভিডিওটি YouTube-এ খুলবে; সাইটের ভেতরে প্লে দেখতে start-server.bat চালান অথবা সাইট হোস্টিং-এ আপলোড করুন।" },
  pfVdLocalToast: { en: "Video opened on YouTube. To play inside the site: run start-server.bat (local) or upload the site to hosting.", bn: "ভিডিওটি YouTube-এ খোলা হয়েছে। সাইটের ভেতরে প্লে করতে: start-server.bat চালান অথবা সাইট হোস্টিং-এ আপলোড করুন।" }
};

/* =============================================================
   Language switching engine
   - Reads current language from <html lang>
   - Swaps every [data-i18n] element instantly (no page reload)
   - Updates URL with history.pushState (keeps / and /bn/ separate
     for bilingual SEO, including service pages)
   - Remembers the choice in localStorage (within-session preference)
   ============================================================= */
(function () {
  "use strict";

  var LANG_KEY = "zohatec_lang";

  function currentLang() {
    return (document.documentElement.getAttribute("lang") || "en").slice(0, 2) === "bn" ? "bn" : "en";
  }

  /* Filename of the current page ("" on the site root) */
  function pageFile() {
    var seg = location.pathname.split("/").filter(Boolean);
    if (seg.length === 0) return "";
    var last = seg[seg.length - 1];
    if (/\.html?$/.test(last)) return last;
    return ""; // directory-style URL
  }

  function resolveUrl(target) {
    var file = pageFile();
    try {
      if (target === "bn") {
        return file ? new URL("/bn/" + file, location.href).href : new URL("/bn/", location.href).href;
      }
      return file ? new URL("/" + file, location.href).href : new URL("/", location.href).href;
    } catch (e) {
      return target === "bn" ? (file ? "/bn/" + file : "/bn/") : (file ? "/" + file : "/");
    }
  }

  function applyTranslations(lang) {
    var dict = I18N;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = dict[key] && dict[key][lang];
      if (typeof val === "string") el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var spec = (el.getAttribute("data-i18n-attr") || "").split(";").filter(Boolean);
      spec.forEach(function (pair) {
        var parts = pair.split(":");
        var attr = parts[0].trim();
        var key = parts[1].trim();
        var val = dict[key] && dict[key][lang];
        if (typeof val === "string") el.setAttribute(attr, val);
      });
    });
    document.documentElement.setAttribute("lang", lang === "bn" ? "bn" : "en");
    /* Per-page SEO title & description: any page can opt in via
       <body data-title-key="..." data-desc-key="...">. Pages without those
       attributes keep the global metaTitle / metaDesc. */
    var pageTitleKey = document.body.getAttribute("data-title-key") || "metaTitle";
    var pageDescKey = document.body.getAttribute("data-desc-key") || "metaDesc";
    if (dict[pageTitleKey] && typeof dict[pageTitleKey][lang] === "string") document.title = dict[pageTitleKey][lang];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict[pageDescKey] && typeof dict[pageDescKey][lang] === "string") metaDesc.setAttribute("content", dict[pageDescKey][lang]);
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    /* The logo always points at the CURRENT language's homepage. */
    var homeHref = lang === "bn" ? "/bn/" : "/";
    if (location.protocol === "file:") {
      var onBn = location.pathname.replace(/[^/]*$/, "").indexOf("/bn/") !== -1;
      homeHref = lang === "bn"
        ? (onBn ? "index.html" : "bn/index.html")
        : (onBn ? "../index.html" : "index.html");
    }
    document.querySelectorAll("a.logo").forEach(function (a) {
      a.setAttribute("href", homeHref);
    });
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  function switchLang(lang) {
    if (lang === currentLang()) return;
    applyTranslations(lang);
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* private mode */ }
    var url = resolveUrl(lang);
    try {
      history.pushState({ lang: lang }, "", url);
    } catch (e) { /* file:// or sandboxed context: URL stays, content still swaps */ }
  }

  function canonicalizeUrl() {
    var p = location.pathname;
    if (p.endsWith("/") || /\.html?$/.test(p)) return;
    try {
      history.replaceState(history.state, "", p + "/" + location.search + location.hash);
    } catch (e) { /* file:// or sandboxed context: leave as is */ }
  }

  /* Keep content in sync on back/forward navigation between languages. */
  window.addEventListener("popstate", function () {
    var seg = location.pathname.split("/").filter(Boolean);
    var target = seg.length > 0 && seg[0] === "bn" ? "bn" : "en";
    if (target !== currentLang()) applyTranslations(target);
  });

  canonicalizeUrl();

  function init() {
    /* Always show the ACTIVE STATUS of the current language on every
       language button (header, mobile menu bar AND footer) on page load. */
    applyTranslations(currentLang());

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        /* Anchors carry a real href for no-JS fallback; with JS we swap
           instantly without reloading the page. */
        if (btn.tagName === "A") e.preventDefault();
        var lang = btn.getAttribute("data-lang-btn") === "bn" ? "bn" : "en";
        if (lang !== currentLang()) {
          switchLang(lang);
          if (window.ZohatecToast) window.ZohatecToast("langSwitched");
        }
      });
    });

    /* Language is determined by the URL: / always shows English and
       /bn/ always shows Bengali (separate URLs = bilingual SEO, and
       visitors always get the language of the link they clicked). */
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.ZohatecLang = {
    switchLang: switchLang,
    currentLang: currentLang,
    t: function (key) {
      var lang = currentLang();
      return (I18N[key] && I18N[key][lang]) || (I18N[key] && I18N[key].en) || "";
    },
    onLangChange: function (fn) {
      document.addEventListener("langchange", function (e) { fn(e.detail.lang); });
    }
  };
})();
