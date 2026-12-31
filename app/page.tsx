"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type Lang = "en" | "bn";
const img = (id: string) => `https://images.unsplash.com/${id}?w=900&q=80&auto=format&fit=crop`;

const T = {
  en: {
    brand: "AI January Launchpad", nav: ["Deadlines", "Migration Checklist", "Today's Stories", "Rankings", "Reality Check", "FAQ", "Sources"],
    eyebrow: "31 December 2026 · Deadline countdown & migration planner",
    h1: "January is coming. Your AI stack has deadlines.",
    lead: "Price rises, shutdowns and retirements land through January 2027. Count down to the first change, filter every deadline by provider, tick what you use, and get your own prioritised migration plan — grounded in sourced reporting from 31 December 2026.",
    toJan: "Until 1 January 2027 (Asia/Dhaka)", days: "Days", hours: "Hours", mins: "Minutes", secs: "Seconds",
    next: "Next deadline", seeDeadlines: "See all deadlines", buildPlan: "Build my plan",
    dTitle: "The Deadline Tower", dSub: "Every January 2027 change we could source, in date order. Filter by provider or search a model name, then tap a card for what changes, what to do, and what replaces it.",
    all: "All providers", searchD: "Search deadlines, e.g. GPT-4o…", noD: "No deadline matches that search.",
    what: "What changes", action: "What to do", replacement: "Replacement / alternative", close: "Close",
    cTitle: "My Migration Checklist", cSub: "Tick the models and services you actually use. Your prioritised action list appears below in date order and is saved on this device.",
    yourPlan: "Your prioritised action list", emptyPlan: "Tick at least one item above and your dated action list will appear here.",
    sTitle: "Today's Stories — 31 December 2026", sSub: "The last day of 2026 brought reported distillation claims, new creative models, cars steered by chatbots on closed courses, and a December leaderboard. Tap any story for the full detail.",
    cats: { all: "All stories", Models: "Models", Creative: "Creative", Safety: "Safety", Research: "Research" } as Record<string,string>,
    rTitle: "December Rankings", rSub: "Artificial Analysis index scores reported via Tensorplay (read 30 December 2026). Gemini Helium matches Carbon's score at a lower cost per task — $3.80 versus $8.75.",
    index: "Index",
    realityTitle: "Reality Check", realitySub: "Not everything reported today is confirmed. Here is the honest split, so you never repeat a claim as fact.",
    reported: "Reported claims — not confirmed", confirmed: "Stated by the company / published",
    faqTitle: "Questions, Answered", srcTitle: "Sources", srcSub: "Every fact on this page comes from these sources, read for 31 December 2026. Reported claims are labelled as reported.",
    lessonTitle: "The PyPI Lesson", lesson: "Malicious versions of packages including zotero-mcp-server, pymilvus and adalflow were removed within hours. The practical lesson for January: delay adopting brand-new package releases until they have had time to be checked.",
    footNote: "Built with Next.js, React and TypeScript. English first, Bengali on tap. Facts sourced and dated; reported claims labelled.",
    portfolio: "Portfolio", source: "Source",
  },
  bn: {
    brand: "এআই জানুয়ারি লঞ্চপ্যাড", nav: ["ডেডলাইন", "মাইগ্রেশন চেকলিস্ট", "আজকের খবর", "র‍্যাংকিং", "বাস্তবতা যাচাই", "প্রশ্নোত্তর", "সূত্র"],
    eyebrow: "৩১ ডিসেম্বর ২০২৬ · ডেডলাইন কাউন্টডাউন ও মাইগ্রেশন পরিকল্পনা",
    h1: "জানুয়ারি আসছে। আপনার এআই স্ট্যাকে ডেডলাইন আছে।",
    lead: "২০২৭ সালের জানুয়ারিজুড়ে দাম বাড়া, সার্ভিস বন্ধ ও মডেল অবসরের তারিখ রয়েছে। প্রথম পরিবর্তনের কাউন্টডাউন দেখুন, প্রোভাইডার অনুযায়ী ডেডলাইন বাছুন, যা ব্যবহার করেন তাতে টিক দিন — আর পান নিজের অগ্রাধিকারভিত্তিক মাইগ্রেশন পরিকল্পনা। সব তথ্য ৩১ ডিসেম্বর ২০২৬-এর সূত্রভিত্তিক প্রতিবেদন থেকে।",
    toJan: "১ জানুয়ারি ২০২৭ পর্যন্ত (এশিয়া/ঢাকা)", days: "দিন", hours: "ঘণ্টা", mins: "মিনিট", secs: "সেকেন্ড",
    next: "পরবর্তী ডেডলাইন", seeDeadlines: "সব ডেডলাইন দেখুন", buildPlan: "আমার পরিকল্পনা বানান",
    dTitle: "ডেডলাইন টাওয়ার", dSub: "সূত্রে পাওয়া জানুয়ারি ২০২৭-এর সব পরিবর্তন তারিখ অনুযায়ী সাজানো। প্রোভাইডার বাছুন বা মডেলের নাম খুঁজুন, তারপর কার্ডে ট্যাপ করে দেখুন কী বদলাচ্ছে, কী করতে হবে, বিকল্প কী।",
    all: "সব প্রোভাইডার", searchD: "ডেডলাইন খুঁজুন, যেমন GPT-4o…", noD: "এই খোঁজে কোনো ডেডলাইন মেলেনি।",
    what: "কী বদলাচ্ছে", action: "কী করতে হবে", replacement: "বিকল্প", close: "বন্ধ করুন",
    cTitle: "আমার মাইগ্রেশন চেকলিস্ট", cSub: "যে মডেল ও সার্ভিস সত্যিই ব্যবহার করেন তাতে টিক দিন। তারিখ অনুযায়ী সাজানো কর্মতালিকা নিচে আসবে এবং এই ডিভাইসে সংরক্ষিত থাকবে।",
    yourPlan: "আপনার অগ্রাধিকারভিত্তিক কর্মতালিকা", emptyPlan: "উপরে অন্তত একটিতে টিক দিন, তারিখসহ কর্মতালিকা এখানে আসবে।",
    sTitle: "আজকের খবর — ৩১ ডিসেম্বর ২০২৬", sSub: "২০২৬-এর শেষ দিনে এসেছে ডিস্টিলেশনের প্রতিবেদিত দাবি, নতুন সৃজনশীল মডেল, বন্ধ কোর্সে চ্যাটবটের গাড়ি চালানো আর ডিসেম্বরের লিডারবোর্ড। বিস্তারিত দেখতে যেকোনো খবরে ট্যাপ করুন।",
    cats: { all: "সব খবর", Models: "মডেল", Creative: "সৃজনশীল", Safety: "নিরাপত্তা", Research: "গবেষণা" } as Record<string,string>,
    rTitle: "ডিসেম্বরের র‍্যাংকিং", rSub: "Tensorplay-এর মাধ্যমে প্রতিবেদিত Artificial Analysis ইনডেক্স স্কোর (পড়া হয়েছে ৩০ ডিসেম্বর ২০২৬)। Gemini Helium কম খরচে Carbon-এর সমান স্কোর পেয়েছে — প্রতি কাজে $3.80 বনাম $8.75।",
    index: "ইনডেক্স",
    realityTitle: "বাস্তবতা যাচাই", realitySub: "আজ প্রতিবেদিত সবকিছু নিশ্চিত নয়। দাবিকে তথ্য হিসেবে না ছড়াতে সৎ বিভাজনটা এখানে।",
    reported: "প্রতিবেদিত দাবি — নিশ্চিত নয়", confirmed: "কোম্পানির বক্তব্য / প্রকাশিত",
    faqTitle: "প্রশ্নোত্তর", srcTitle: "সূত্র", srcSub: "এই পেজের প্রতিটি তথ্য এই সূত্রগুলো থেকে, ৩১ ডিসেম্বর ২০২৬-এর জন্য পড়া। প্রতিবেদিত দাবি সেভাবেই চিহ্নিত।",
    lessonTitle: "PyPI থেকে শিক্ষা", lesson: "zotero-mcp-server, pymilvus ও adalflow-সহ কিছু প্যাকেজের ক্ষতিকর সংস্করণ কয়েক ঘণ্টার মধ্যে সরানো হয়েছে। জানুয়ারির ব্যবহারিক শিক্ষা: একদম নতুন প্যাকেজ রিলিজ সঙ্গে সঙ্গে না নিয়ে যাচাইয়ের সময় দিন।",
    footNote: "Next.js, React ও TypeScript দিয়ে তৈরি। প্রথমে ইংরেজি, ট্যাপে বাংলা। তথ্য সূত্র ও তারিখসহ; প্রতিবেদিত দাবি চিহ্নিত।",
    portfolio: "পোর্টফোলিও", source: "সূত্র",
  },
};

type Deadline = { id:string; date:string; provider:string; image:string;
  en:{d:string;t:string;what:string;action:string;rep:string}; bn:{d:string;t:string;what:string;action:string;rep:string} };
const DEADLINES: Deadline[] = [
 {id:"gemini-flash-price",date:"2027-01-01",provider:"Google",image:img("photo-1451187580459-43490279c0fa"),
  en:{d:"1 Jan 2027",t:"Gemini 3.8 / 3.6 Flash prices double",what:"Prices rise from $0.75 / $3.75 to $1.50 / $7.50 per 1M tokens.",action:"Re-price any Flash-based feature now and test Gemini Helium, which is offered at the same price.",rep:"Gemini Helium (same price to test)"},
  bn:{d:"১ জানুয়ারি ২০২৭",t:"Gemini 3.8 / 3.6 Flash-এর দাম দ্বিগুণ",what:"প্রতি 1M টোকেনে দাম $0.75 / $3.75 থেকে বেড়ে $1.50 / $7.50 হচ্ছে।",action:"Flash-ভিত্তিক ফিচারের খরচ এখনই নতুন করে হিসাব করুন এবং একই দামে পাওয়া Gemini Helium পরীক্ষা করুন।",rep:"Gemini Helium (একই দামে পরীক্ষা করা যায়)"}},
 {id:"openai-tts",date:"2027-01-06",provider:"OpenAI",image:img("photo-1519389950473-47ba0277781c"),
  en:{d:"6 Jan 2027",t:"OpenAI tts-1, tts-1-hd & gpt-4o-mini-tts shut down",what:"These text-to-speech models stop working in the API.",action:"Move voice features to a current speech model and re-test voice quality before the date.",rep:"A current OpenAI speech model"},
  bn:{d:"৬ জানুয়ারি ২০২৭",t:"OpenAI tts-1, tts-1-hd ও gpt-4o-mini-tts বন্ধ",what:"এই টেক্সট-টু-স্পিচ মডেলগুলো API-তে কাজ করা বন্ধ করবে।",action:"ভয়েস ফিচার বর্তমান স্পিচ মডেলে সরান এবং তারিখের আগেই ভয়েসের মান আবার পরীক্ষা করুন।",rep:"বর্তমান OpenAI স্পিচ মডেল"}},
 {id:"gemini-cache",date:"2027-01-12",provider:"Google",image:img("photo-1551434678-e076c223a692"),
  en:{d:"12 Jan 2027",t:"Gemini 4 cache writes charged at 1.25× input",what:"Writing to the Gemini 4 cache starts costing 1.25 times the input price.",action:"Audit cache usage: only cache prompts you truly reuse, and budget the new write cost.",rep:"Shorter, reused-only cache entries"},
  bn:{d:"১২ জানুয়ারি ২০২৭",t:"Gemini 4 ক্যাশ রাইটে 1.25× ইনপুট চার্জ",what:"Gemini 4 ক্যাশে লেখার খরচ ইনপুট দামের 1.25 গুণ হতে শুরু করবে।",action:"ক্যাশ ব্যবহার যাচাই করুন: শুধু সত্যিই পুনর্ব্যবহৃত প্রম্পট ক্যাশ করুন এবং নতুন খরচ বাজেটে ধরুন।",rep:"ছোট, শুধু পুনর্ব্যবহারযোগ্য ক্যাশ এন্ট্রি"}},
 {id:"gpt4o-api",date:"2027-01-14",provider:"OpenAI",image:img("photo-1677442136019-21780ecad995"),
  en:{d:"14 Jan 2027",t:"GPT-4o, GPT-4o mini, GPT-4.1 & GPT-4.1 mini leave the API",what:"Four widely used models are removed from the API.",action:"Find every call to these models, switch to a current model, and regression-test outputs.",rep:"A current-generation OpenAI model"},
  bn:{d:"১৪ জানুয়ারি ২০২৭",t:"GPT-4o, GPT-4o mini, GPT-4.1 ও GPT-4.1 mini API থেকে বিদায়",what:"বহুল ব্যবহৃত চারটি মডেল API থেকে সরানো হচ্ছে।",action:"এই মডেলগুলোর প্রতিটি কল খুঁজে বের করুন, বর্তমান মডেলে যান এবং আউটপুট আবার পরীক্ষা করুন।",rep:"বর্তমান প্রজন্মের OpenAI মডেল"}},
 {id:"gemini-base-env",date:"2027-01-15",provider:"Google",image:img("photo-1620712943543-bcc4688e7485"),
  en:{d:"15 Jan 2027",t:"Gemini base_environment removed",what:"The base_environment option is removed.",action:"Remove base_environment from your configuration and test the affected flows.",rep:"Configuration without base_environment"},
  bn:{d:"১৫ জানুয়ারি ২০২৭",t:"Gemini base_environment সরানো হচ্ছে",what:"base_environment অপশনটি সরিয়ে দেওয়া হচ্ছে।",action:"কনফিগারেশন থেকে base_environment সরান এবং সংশ্লিষ্ট ফ্লো পরীক্ষা করুন।",rep:"base_environment ছাড়া কনফিগারেশন"}},
 {id:"openai-realtime",date:"2027-01-20",provider:"OpenAI",image:img("photo-1593642632823-8f785ba67e45"),
  en:{d:"20 Jan 2027",t:"Older OpenAI realtime / audio models shut down",what:"Older realtime and audio models stop working.",action:"Inventory realtime and audio usage and migrate sessions to current models.",rep:"Current realtime / audio models"},
  bn:{d:"২০ জানুয়ারি ২০২৭",t:"পুরনো OpenAI রিয়েলটাইম / অডিও মডেল বন্ধ",what:"পুরনো রিয়েলটাইম ও অডিও মডেল কাজ করা বন্ধ করবে।",action:"রিয়েলটাইম ও অডিও ব্যবহারের তালিকা করে সেশন বর্তমান মডেলে সরান।",rep:"বর্তমান রিয়েলটাইম / অডিও মডেল"}},
 {id:"opus45",date:"2027-01-22",provider:"Anthropic",image:img("photo-1504868584819-f8e8b4b6d7e3"),
  en:{d:"22 Jan 2027",t:"Claude Opus 4.5 retires",what:"Claude Opus 4.5 is retired.",action:"Move Opus 4.5 workloads to a current Claude model and compare quality and cost.",rep:"A current Claude model"},
  bn:{d:"২২ জানুয়ারি ২০২৭",t:"Claude Opus 4.5 অবসরে",what:"Claude Opus 4.5 অবসরে যাচ্ছে।",action:"Opus 4.5-এর কাজ বর্তমান Claude মডেলে সরান এবং মান ও খরচ তুলনা করুন।",rep:"বর্তমান Claude মডেল"}},
 {id:"whisper",date:"2027-02-26",provider:"OpenAI",image:img("photo-1526374965328-7f61d4dc18c5"),
  en:{d:"26 Feb 2027",t:"whisper-1 and related models retire",what:"whisper-1 among others reaches its retirement date in late February.",action:"Plan transcription migration in January so February is not a scramble.",rep:"A current transcription model"},
  bn:{d:"২৬ ফেব্রুয়ারি ২০২৭",t:"whisper-1 ও সংশ্লিষ্ট মডেলের অবসর",what:"ফেব্রুয়ারির শেষে whisper-1-সহ আরও কিছু মডেলের অবসরের তারিখ।",action:"জানুয়ারিতেই ট্রান্সক্রিপশন মাইগ্রেশনের পরিকল্পনা করুন, যাতে ফেব্রুয়ারিতে তাড়াহুড়ো না হয়।",rep:"বর্তমান ট্রান্সক্রিপশন মডেল"}},
];

type Story = { id:string; cat:string; image:string; en:{t:string;s:string;b:string}; bn:{t:string;s:string;b:string} };
const STORIES: Story[] = [
 {id:"spacex",cat:"Safety",image:img("photo-1485827404703-89b55fcc595e"),
  en:{t:"Reported: SpaceX used Claude to train Grok",s:"NYT reports over a year of distillation — a reported claim.",b:"The New York Times reports SpaceX used Claude to train Grok for over a year through distillation, which Anthropic's terms prohibit. This is a reported claim, presented here as reporting, not as a confirmed fact."},
  bn:{t:"প্রতিবেদিত: SpaceX Grok প্রশিক্ষণে Claude ব্যবহার করেছে",s:"NYT-এর প্রতিবেদনে এক বছরের বেশি ডিস্টিলেশনের দাবি — প্রতিবেদিত দাবি।",b:"New York Times জানিয়েছে SpaceX এক বছরের বেশি সময় ডিস্টিলেশনের মাধ্যমে Grok প্রশিক্ষণে Claude ব্যবহার করেছে, যা Anthropic-এর শর্তে নিষিদ্ধ। এটি প্রতিবেদিত দাবি, নিশ্চিত তথ্য হিসেবে নয়।"}},
 {id:"opus-retention",cat:"Safety",image:img("photo-1531297484001-80022131f5a1"),
  en:{t:"Opus 5.6 keeps prompts for 30 days",s:"Even zero-data-retention business customers are included; Opus 5.5 stays exempt.",b:"Opus 5.6 keeps prompts for 30 days even for zero-data-retention business customers, while Opus 5.5 remains exempt. Anthropic says prompts are deleted after 30 days unless needed for security or legal reasons, and are not used for training."},
  bn:{t:"Opus 5.6 প্রম্পট ৩০ দিন রাখে",s:"জিরো-ডেটা-রিটেনশন ব্যবসায়িক গ্রাহকও এর আওতায়; Opus 5.5 ছাড় পাচ্ছে।",b:"Opus 5.6 জিরো-ডেটা-রিটেনশন ব্যবসায়িক গ্রাহকের ক্ষেত্রেও প্রম্পট ৩০ দিন রাখে, তবে Opus 5.5 ছাড় পাচ্ছে। Anthropic বলেছে নিরাপত্তা বা আইনি কারণ ছাড়া ৩০ দিন পর প্রম্পট মুছে ফেলা হয় এবং প্রশিক্ষণে ব্যবহার করা হয় না।"}},
 {id:"fbi-gemini",cat:"Safety",image:img("photo-1550751827-4bd374c3f58b"),
  en:{t:"Reported: FBI investigating Gemini code theft",s:"Google silent on weights; no sign user data was accessed.",b:"The FBI is reportedly investigating Gemini code theft. Google has been silent on whether model weights were taken, and there is no sign user data was accessed. Reported, not confirmed."},
  bn:{t:"প্রতিবেদিত: Gemini কোড চুরি তদন্তে FBI",s:"ওয়েটস নিয়ে Google নীরব; ব্যবহারকারীর ডেটায় প্রবেশের লক্ষণ নেই।",b:"Gemini কোড চুরির ঘটনা FBI তদন্ত করছে বলে প্রতিবেদন এসেছে। মডেল ওয়েটস নেওয়া হয়েছে কিনা সে বিষয়ে Google নীরব, আর ব্যবহারকারীর ডেটায় প্রবেশের কোনো লক্ষণ নেই। এটি প্রতিবেদিত, নিশ্চিত নয়।"}},
 {id:"qwen-image",cat:"Creative",image:img("photo-1563986768609-322da13575f3"),
  en:{t:"Qwen-Image-3.5: long edit chains, transparent backgrounds",s:"Alibaba claims 100+ successive edits keeping detail.",b:"Alibaba claims Qwen-Image-3.5 keeps detail across 100+ successive edits, accepts up to 10 reference images and produces transparent backgrounds. Pricing reported at $0.012 per 1K output and $0.008 per input image, with no local weights."},
  bn:{t:"Qwen-Image-3.5: দীর্ঘ এডিট চেইন, স্বচ্ছ ব্যাকগ্রাউন্ড",s:"Alibaba-র দাবি, ১০০+ ধারাবাহিক এডিটেও বিস্তারিত থাকে।",b:"Alibaba-র দাবি Qwen-Image-3.5 ১০০+ ধারাবাহিক এডিটেও বিস্তারিত ধরে রাখে, সর্বোচ্চ ১০টি রেফারেন্স ছবি নেয় এবং স্বচ্ছ ব্যাকগ্রাউন্ড দেয়। দাম প্রতি 1K আউটপুটে $0.012 ও প্রতি ইনপুট ছবিতে $0.008 বলে প্রতিবেদন, লোকাল ওয়েটস নেই।"}},
 {id:"qwen-audio",cat:"Creative",image:img("photo-1498050108023-c5249f4df085"),
  en:{t:"Qwen-Audio-4 released 30 December",s:"Live conversation, speech in many languages.",b:"Qwen-Audio-4 was released on 30 December with live conversation, text-to-speech in 138 languages and speech recognition."},
  bn:{t:"৩০ ডিসেম্বর Qwen-Audio-4 প্রকাশিত",s:"লাইভ কথোপকথন, বহু ভাষায় বক্তৃতা।",b:"৩০ ডিসেম্বর Qwen-Audio-4 প্রকাশিত হয়েছে — লাইভ কথোপকথন, ১৩৮ ভাষায় টেক্সট-টু-স্পিচ ও বক্তৃতা শনাক্তকরণসহ।"}},
 {id:"seedworld",cat:"Creative",image:img("photo-1518770660439-4636190af475"),
  en:{t:"ByteDance SeedWorld 1.0 Preview",s:"Interactive worlds with physics and sound — invited partners only.",b:"ByteDance's SeedWorld 1.0 Preview generates interactive worlds with physics and sound. Access is limited to invited partners for now."},
  bn:{t:"ByteDance SeedWorld 1.0 Preview",s:"পদার্থবিদ্যা ও শব্দসহ ইন্টারঅ্যাক্টিভ জগৎ — শুধু আমন্ত্রিত অংশীদারদের জন্য।",b:"ByteDance-এর SeedWorld 1.0 Preview পদার্থবিদ্যা ও শব্দসহ ইন্টারঅ্যাক্টিভ জগৎ তৈরি করে। আপাতত শুধু আমন্ত্রিত অংশীদাররাই ব্যবহার করতে পারছেন।"}},
 {id:"cars",cat:"Research",image:img("photo-1454165804606-c3d57bc86b40"),
  en:{t:"Chatbots steered real cars — slowly, on closed courses",s:"GPT-6 Astra finished a Corolla cone course; Gemini 4 Carbon best in a Tesla Model 3.",b:"Gemini and GPT models steered real cars on closed parking-lot courses (Axiom Math via Axios). GPT-6 Astra finished a Corolla cone course; Gemini 4 Carbon was best in a Tesla Model 3 but took 26–49 minutes versus a human's roughly 3 minutes. Not ready for public roads."},
  bn:{t:"চ্যাটবট সত্যিকারের গাড়ি চালিয়েছে — ধীরে, বন্ধ কোর্সে",s:"GPT-6 Astra Corolla কোন কোর্স শেষ করেছে; Tesla Model 3-তে সেরা Gemini 4 Carbon।",b:"Gemini ও GPT মডেল বন্ধ পার্কিং-লট কোর্সে সত্যিকারের গাড়ি চালিয়েছে (Axiom Math, Axios-এর মাধ্যমে)। GPT-6 Astra Corolla কোন কোর্স শেষ করেছে; Tesla Model 3-তে Gemini 4 Carbon সেরা হলেও সময় লেগেছে ২৬–৪৯ মিনিট, যেখানে মানুষের লাগে প্রায় ৩ মিনিট। পাবলিক রাস্তার জন্য প্রস্তুত নয়।"}},
 {id:"cmu",cat:"Research",image:img("photo-1504384308090-c894fdcc538d"),
  en:{t:"CMU Latent Space Programming",s:"An LLM writes code that edits another model's latent states (29 December).",b:"Carnegie Mellon researchers showed an LLM writing code that edits another model's latent states. Physics-IQ score rose from 39.8% to 64.9% (MiniMax-H3 with Astra 6.3 programs). The full paper has not yet been released."},
  bn:{t:"CMU Latent Space Programming",s:"এক LLM কোড লিখে অন্য মডেলের ল্যাটেন্ট স্টেট বদলায় (২৯ ডিসেম্বর)।",b:"Carnegie Mellon-এর গবেষকরা দেখিয়েছেন একটি LLM কোড লিখে অন্য মডেলের ল্যাটেন্ট স্টেট সম্পাদনা করে। Physics-IQ স্কোর 39.8% থেকে 64.9%-এ উঠেছে (MiniMax-H3, Astra 6.3 প্রোগ্রামসহ)। পূর্ণ গবেষণাপত্র এখনো প্রকাশিত হয়নি।"}},
 {id:"xing",cat:"Models",image:img("photo-1558494949-ef010cbdcc31"),
  en:{t:"China Telecom Xing4.1-Flash: open weights",s:"Apache 2.0, 285B parameters with 17B active, 1M context.",b:"China Telecom released Xing4.1-Flash with open weights under Apache 2.0: 285B parameters, 17B active, and a 1M-token context."},
  bn:{t:"China Telecom Xing4.1-Flash: ওপেন ওয়েটস",s:"Apache 2.0, 285B প্যারামিটার (17B সক্রিয়), 1M কনটেক্সট।",b:"China Telecom Apache 2.0 লাইসেন্সে ওপেন ওয়েটসসহ Xing4.1-Flash প্রকাশ করেছে: 285B প্যারামিটার, 17B সক্রিয়, 1M টোকেন কনটেক্সট।"}},
 {id:"stem",cat:"Creative",image:img("photo-1461749280684-dccba630e2f6"),
  en:{t:"Meta Stem Fission splits songs into stems",s:"Open model separating vocals, drums and bass.",b:"Meta's Stem Fission is an open model that splits a song into vocals, drums and bass stems."},
  bn:{t:"Meta Stem Fission গানকে স্টেমে ভাগ করে",s:"ভোকাল, ড্রাম ও বেস আলাদা করা ওপেন মডেল।",b:"Meta-র Stem Fission একটি ওপেন মডেল যা গানকে ভোকাল, ড্রাম ও বেস স্টেমে ভাগ করে।"}},
 {id:"rankings",cat:"Models",image:img("photo-1551288049-bebda4e38f71"),
  en:{t:"December leaderboard: Opus 5.6 leads",s:"Opus 5.6 index 65, GPT-6.3 Astra 61, Sonnet 5.6 59.",b:"December Artificial Analysis rankings reported via Tensorplay (read 30 December): Opus 5.6 index 65, GPT-6.3 Astra 61, Sonnet 5.6 59, and Gemini Helium 55 matching Carbon 55 at lower cost per task ($3.80 vs $8.75)."},
  bn:{t:"ডিসেম্বরের লিডারবোর্ডে এগিয়ে Opus 5.6",s:"Opus 5.6 ইনডেক্স 65, GPT-6.3 Astra 61, Sonnet 5.6 59।",b:"Tensorplay-এর মাধ্যমে প্রতিবেদিত ডিসেম্বরের Artificial Analysis র‍্যাংকিং (পড়া ৩০ ডিসেম্বর): Opus 5.6 ইনডেক্স 65, GPT-6.3 Astra 61, Sonnet 5.6 59, আর Gemini Helium 55 — কম খরচে Carbon 55-এর সমান (প্রতি কাজে $3.80 বনাম $8.75)।"}},
 {id:"agents",cat:"Research",image:img("photo-1460925895917-afdab827c52f"),
  en:{t:"Agents run longer; humans still misjudge their calls",s:"Up to 24h per turn in OpenAI's persistent reasoning beta.",b:"Agents can run up to 24 hours per turn in OpenAI's persistent reasoning beta. An OpenAI study found researchers were right on 51% of key agent decisions versus 33% random — decision logs and approval outside the model are recommended."},
  bn:{t:"এজেন্ট দীর্ঘক্ষণ চলে; মানুষ এখনো তাদের সিদ্ধান্ত ভুল বিচার করে",s:"OpenAI-এর persistent reasoning beta-তে প্রতি টার্নে সর্বোচ্চ ২৪ ঘণ্টা।",b:"OpenAI-এর persistent reasoning beta-তে এজেন্ট প্রতি টার্নে সর্বোচ্চ ২৪ ঘণ্টা চলতে পারে। OpenAI-এর এক গবেষণায় গবেষকরা এজেন্টের গুরুত্বপূর্ণ সিদ্ধান্তে 51% ক্ষেত্রে সঠিক ছিলেন, যেখানে এলোমেলো অনুমানে 33% — সিদ্ধান্তের লগ ও মডেলের বাইরে অনুমোদনের পরামর্শ দেওয়া হয়েছে।"}},
];

const RANKINGS = [
 {name:"Claude Opus 5.6",score:65},{name:"GPT-6.3 Astra",score:61},{name:"Claude Sonnet 5.6",score:59},
 {name:"Gemini Helium",score:55},{name:"Gemini Carbon",score:55},
];

const REALITY = {
 en:{reported:["SpaceX using Claude to train Grok for over a year — NYT reporting, not confirmed.","FBI investigating Gemini code theft — reported; Google silent on weights, no sign user data was accessed.","Qwen-Image-3.5 keeping detail across 100+ edits — Alibaba's claim."],
     confirmed:["Opus 5.6 prompt retention: Anthropic says deleted after 30 days unless security/legal, not used for training; Opus 5.5 exempt.","January deadlines and prices as listed by Tensorplay, including the 1 Jan Gemini Flash price doubling.","CMU Latent Space Programming results shared 29 Dec; the full paper is not yet released."]},
 bn:{reported:["SpaceX এক বছরের বেশি Claude দিয়ে Grok প্রশিক্ষণ দিয়েছে — NYT-এর প্রতিবেদন, নিশ্চিত নয়।","Gemini কোড চুরি FBI তদন্ত করছে — প্রতিবেদিত; ওয়েটস নিয়ে Google নীরব, ব্যবহারকারীর ডেটায় প্রবেশের লক্ষণ নেই।","Qwen-Image-3.5 ১০০+ এডিটে বিস্তারিত ধরে রাখে — Alibaba-র দাবি।"],
     confirmed:["Opus 5.6 প্রম্পট সংরক্ষণ: Anthropic বলেছে নিরাপত্তা/আইনি কারণ ছাড়া ৩০ দিন পর মুছে ফেলা হয়, প্রশিক্ষণে ব্যবহৃত হয় না; Opus 5.5 ছাড় পাচ্ছে।","Tensorplay-এর তালিকাভুক্ত জানুয়ারির ডেডলাইন ও দাম, ১ জানুয়ারি Gemini Flash-এর দাম দ্বিগুণসহ।","২৯ ডিসেম্বর CMU Latent Space Programming-এর ফল প্রকাশিত; পূর্ণ গবেষণাপত্র এখনো আসেনি।"]},
};

const FAQ = [
 {en:{q:"What should I do first in January?",a:"Start with the 1 January Gemini Flash price doubling if you use Flash, then work down the deadline tower in date order. The checklist above turns that into your personal list."},
  bn:{q:"জানুয়ারিতে প্রথমে কী করব?",a:"Flash ব্যবহার করলে ১ জানুয়ারির Gemini Flash দাম দ্বিগুণ দিয়ে শুরু করুন, তারপর তারিখ অনুযায়ী ডেডলাইন টাওয়ার ধরে এগোন। উপরের চেকলিস্ট সেটাকে আপনার ব্যক্তিগত তালিকায় রূপ দেয়।"}},
 {en:{q:"Are today's biggest stories confirmed?",a:"No. The SpaceX–Claude distillation story and the FBI Gemini investigation are reported claims. This page labels them as reported and separates them in the Reality Check section."},
  bn:{q:"আজকের বড় খবরগুলো কি নিশ্চিত?",a:"না। SpaceX–Claude ডিস্টিলেশন ও FBI-এর Gemini তদন্ত প্রতিবেদিত দাবি। এই পেজে সেগুলো প্রতিবেদিত হিসেবে চিহ্নিত এবং বাস্তবতা যাচাই অংশে আলাদা করা হয়েছে।"}},
 {en:{q:"Which model leads December, and at what cost?",a:"Opus 5.6 leads the reported Artificial Analysis index at 65. Gemini Helium matches Carbon at 55 with lower cost per task, $3.80 versus $8.75."},
  bn:{q:"ডিসেম্বরে কোন মডেল এগিয়ে, খরচ কেমন?",a:"প্রতিবেদিত Artificial Analysis ইনডেক্সে Opus 5.6 এগিয়ে, স্কোর 65। Gemini Helium 55 স্কোরে Carbon-এর সমান, তবে প্রতি কাজে খরচ কম — $3.80 বনাম $8.75।"}},
 {en:{q:"Can chatbots drive cars now?",a:"Only slowly on closed parking-lot courses in the reported test — 26–49 minutes for a course a human does in about 3 minutes. Not ready for public roads."},
  bn:{q:"চ্যাটবট কি এখন গাড়ি চালাতে পারে?",a:"শুধু প্রতিবেদিত পরীক্ষায় বন্ধ পার্কিং-লট কোর্সে ধীরে — মানুষের প্রায় ৩ মিনিটের কোর্সে ২৬–৪৯ মিনিট। পাবলিক রাস্তার জন্য প্রস্তুত নয়।"}},
 {en:{q:"Is my checklist saved?",a:"In the full site your ticks are saved in your browser's local storage on this device. Nothing is sent anywhere."},
  bn:{q:"আমার চেকলিস্ট কি সংরক্ষিত থাকে?",a:"পূর্ণ সাইটে আপনার টিক এই ডিভাইসের ব্রাউজার লোকাল স্টোরেজে সংরক্ষিত থাকে। কোথাও পাঠানো হয় না।"}},
];

const SOURCES = [
 {name:"AI Morning Brief — 31 December 2026",url:"https://www.aimorningbrief.dev/brief/2026-12-31"},
 {name:"ToolSift — Daily LLM News, 31 December 2026",url:"https://toolsift.ai/llm-news/2026-12-31/"},
 {name:"Tensorplay — AI News December 2026 for Production Teams",url:"https://tensorplay.in/blog/ai-news-december-2026-production-teams"},
];

export default function Page() {
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [provider, setProvider] = useState("All");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [deadline, setDeadline] = useState<Deadline | null>(null);
  const [story, setStory] = useState<Story | null>(null);
  const [checked, setChecked] = useState<string[]>([]);
  const [faq, setFaq] = useState<number | null>(0);
  const [now, setNow] = useState(() => Date.now());
  const haloRef = useRef<HTMLDivElement>(null);
  const t = T[lang];

  useEffect(() => {
    const saved = localStorage.getItem("launchpad-checklist");
    if (saved) { try { setChecked(JSON.parse(saved)); } catch {} }
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);
  useEffect(() => { localStorage.setItem("launchpad-checklist", JSON.stringify(checked)); }, [checked]);
  useEffect(() => {
    const move = (e: MouseEvent) => { const el = haloRef.current; if (!el) return;
      el.style.setProperty("--hx", e.clientX + "px"); el.style.setProperty("--hy", e.clientY + "px"); el.classList.add("on"); };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const target = new Date("2027-01-01T00:00:00+06:00").getTime();
  const diff = Math.max(0, target - now);
  const cd = [Math.floor(diff/864e5), Math.floor(diff/36e5)%24, Math.floor(diff/6e4)%60, Math.floor(diff/1e3)%60];
  const cdLabels = [t.days, t.hours, t.mins, t.secs];
  const next = DEADLINES.find(d => new Date(d.date + "T00:00:00+06:00").getTime() > now) || DEADLINES[0];

  const deadlines = useMemo(() => DEADLINES.filter(d =>
    (provider === "All" || d.provider === provider) &&
    (d.en.t + d.bn.t + d.provider).toLowerCase().includes(query.toLowerCase())), [provider, query]);
  const stories = STORIES.filter(s => cat === "all" || s.cat === cat);
  const plan = DEADLINES.filter(d => checked.includes(d.id));
  const toggle = (id: string) => setChecked(c => c.includes(id) ? c.filter(x => x !== id) : [...c, id]);
  const anchors = ["deadlines","checklist","stories","rankings","reality","faq","sources"];

  return (
    <div>
      <div className="halo" ref={haloRef} aria-hidden="true" />
      <nav>
        <div className="navin">
          <a className="logo" href="#top" style={{textDecoration:"none"}}>AI January <span>Launchpad</span></a>
          <div className="links">{t.nav.map((n,i)=><a key={n} href={"#"+anchors[i]}>{n}</a>)}</div>
          <div className="tgl">
            <button className="pill" onClick={()=>setLang(lang==="en"?"bn":"en")} aria-label="Language">{lang==="en"?"বাংলা":"English"}</button>
            <button className="pill" onClick={()=>setDark(!dark)} aria-label="Theme">{dark?"☀ Light":"☾ Dark"}</button>
            <button className="pill burger" onClick={()=>setMenu(!menu)} aria-label="Menu">☰</button>
          </div>
        </div>
        <div className={"mobilemenu"+(menu?" open":"")}>
          {t.nav.map((n,i)=><a key={n} href={"#"+anchors[i]} onClick={()=>setMenu(false)}>{n}</a>)}
        </div>
      </nav>

      <main className="wrap" id="top">
        <header className="hero">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.h1}</h1>
            <p className="lead">{t.lead}</p>
            <p style={{fontWeight:900,marginBottom:0}}>{t.toJan}</p>
            <div className="count">{cd.map((v,i)=><div key={i}><b>{String(v).padStart(2,"0")}</b><small>{cdLabels[i]}</small></div>)}</div>
            <div className="panel" style={{padding:18,marginBottom:20}}>
              <span className="tag">{t.next} · {next[lang].d} · {next.provider}</span>
              <h3>{next[lang].t}</h3><p style={{color:"var(--muted)",lineHeight:1.6,margin:0}}>{next[lang].what}</p>
            </div>
            <a className="btn" href="#deadlines">{t.seeDeadlines}</a>
            <a className="btn ghost" href="#checklist">{t.buildPlan}</a>
          </div>
          <div className="heroimg"><img src={img("photo-1504639725590-34d0984388bd")} alt="Developer workspace with code on screen" /></div>
        </header>

        <section id="deadlines">
          <h2>{t.dTitle}</h2><p className="sub">{t.dSub}</p>
          <div className="filters">
            {["All","Google","OpenAI","Anthropic"].map(p=>(
              <button key={p} className={"chip"+(provider===p?" active":"")} onClick={()=>setProvider(p)}>{p==="All"?t.all:p}</button>))}
          </div>
          <input className="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.searchD} aria-label={t.searchD} />
          {deadlines.length===0 && <p className="sub" style={{marginTop:18}}>{t.noD}</p>}
          <div className="grid">
            {deadlines.map(d=>(
              <button className="card" key={d.id} onClick={()=>setDeadline(d)}>
                <img src={d.image} alt="" loading="lazy" />
                <div className="cardbody"><span className="tag">{d.provider}</span>
                  <p className="date">{d[lang].d}</p><h3>{d[lang].t}</h3><p>{d[lang].what}</p></div>
              </button>))}
          </div>
        </section>

        <section id="checklist">
          <h2>{t.cTitle}</h2><p className="sub">{t.cSub}</p>
          <div className="panel">
            <div className="checkgrid">
              {DEADLINES.map(d=>(
                <label className="check" key={d.id}>
                  <input type="checkbox" checked={checked.includes(d.id)} onChange={()=>toggle(d.id)} />
                  <span>{d[lang].t}<br/><small style={{color:"var(--muted)"}}>{d[lang].d} · {d.provider}</small></span>
                </label>))}
            </div>
            <h3>{t.yourPlan}</h3>
            {plan.length===0 ? <p className="sub">{t.emptyPlan}</p> :
              plan.map(d=>(
                <div className="action" key={d.id}>
                  <b>{d[lang].d} — {d[lang].t}</b>
                  <p>{d[lang].action} <b style={{color:"var(--text)"}}>{t.replacement}:</b> {d[lang].rep}</p>
                </div>))}
          </div>
          <div className="panel" style={{marginTop:18}}>
            <h3>{t.lessonTitle}</h3><p className="sub" style={{margin:0}}>{t.lesson}</p>
          </div>
        </section>

        <section id="stories">
          <h2>{t.sTitle}</h2><p className="sub">{t.sSub}</p>
          <div className="filters">
            {["all","Models","Creative","Safety","Research"].map(c=>(
              <button key={c} className={"chip"+(cat===c?" active":"")} onClick={()=>setCat(c)}>{t.cats[c]}</button>))}
          </div>
          <div className="grid">
            {stories.map(s=>(
              <button className="card" key={s.id} onClick={()=>setStory(s)}>
                <img src={s.image} alt="" loading="lazy" />
                <div className="cardbody"><span className="tag">{t.cats[s.cat]}</span><h3>{s[lang].t}</h3><p>{s[lang].s}</p></div>
              </button>))}
          </div>
        </section>

        <section id="rankings">
          <h2>{t.rTitle}</h2><p className="sub">{t.rSub}</p>
          <div className="panel">
            {RANKINGS.map(r=>(
              <div className="bar-row" key={r.name}>
                <div className="bar-label"><span>{r.name}</span><span>{t.index} {r.score}</span></div>
                <div className="bar"><i style={{width:(r.score/70*100)+"%"}} /></div>
              </div>))}
          </div>
        </section>

        <section id="reality">
          <h2>{t.realityTitle}</h2><p className="sub">{t.realitySub}</p>
          <div className="cols">
            <div className="panel"><h3>{t.reported}</h3><ul>{REALITY[lang].reported.map(x=><li key={x}>{x}</li>)}</ul></div>
            <div className="panel"><h3>{t.confirmed}</h3><ul>{REALITY[lang].confirmed.map(x=><li key={x}>{x}</li>)}</ul></div>
          </div>
        </section>

        <section id="faq">
          <h2>{t.faqTitle}</h2>
          {FAQ.map((f,i)=>(
            <div className="faq" key={i}>
              <button onClick={()=>setFaq(faq===i?null:i)} aria-expanded={faq===i}><span>{f[lang].q}</span><span>{faq===i?"−":"+"}</span></button>
              {faq===i && <p>{f[lang].a}</p>}
            </div>))}
        </section>

        <section id="sources" className="sources">
          <h2>{t.srcTitle}</h2><p className="sub">{t.srcSub}</p>
          {SOURCES.map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.name} <span>— {s.url}</span></a>)}
        </section>
      </main>

      <footer><div className="wrap">
        <div className="foot">
          <b style={{color:"var(--text)"}}>{t.brand}</b>
          <a href="https://isahak-ali-dev.netlify.app/" target="_blank" rel="noreferrer">{t.portfolio}</a>
          <a href="https://github.com/isahakdev" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <p>{t.footNote}</p>
      </div></footer>

      {deadline && (
        <div className="overlay" onClick={()=>setDeadline(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true">
            <button type="button" className="close-x" aria-label={t.close} onClick={(e)=>{e.preventDefault();e.stopPropagation();setDeadline(null);}}>✕</button>
            <img src={deadline.image} alt="" />
            <div className="modalbody">
              <span className="tag">{deadline.provider} · {deadline[lang].d}</span>
              <h2>{deadline[lang].t}</h2>
              <h3>{t.what}</h3><p>{deadline[lang].what}</p>
              <h3>{t.action}</h3><p>{deadline[lang].action}</p>
              <h3>{t.replacement}</h3><p>{deadline[lang].rep}</p>
              <p><small>{t.source}: Tensorplay — AI News December 2026</small></p>
            </div>
          </div>
        </div>)}
      {story && (
        <div className="overlay" onClick={()=>setStory(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true">
            <img src={story.image} alt="" />
            <div className="modalbody">
              <button type="button" className="close-x" aria-label={t.close} onClick={(e)=>{e.preventDefault();e.stopPropagation();setStory(null);}}>✕</button>
              <span className="tag">{t.cats[story.cat]}</span>
              <h2>{story[lang].t}</h2><p>{story[lang].b}</p>
              <p><small>{t.source}: AI Morning Brief / ToolSift / Tensorplay — 31 December 2026</small></p>
            </div>
          </div>
        </div>)}
    </div>
  );
}
