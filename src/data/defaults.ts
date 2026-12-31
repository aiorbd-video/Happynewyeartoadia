import { LetterConfig, MemoryPhoto } from '../types';

// Exact midnight: January 1, 2027 at 00:00:00 local time
export const TARGET_2027_TIMESTAMP = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();

export const DEFAULT_PHOTOS: MemoryPhoto[] = [
  {
    id: 'memory-01',
    src: 'https://image.allinonereborn.workers.dev/file/ce9e7671-152e-4a2d-b0ac-7ffafae9d998.jpg',
    caption: 'আমাদের একসাথে কাটানো সবচেয়ে সুন্দর মুহূর্তগুলোর শুরু',
    dateLabel: 'আমাদের স্মৃতি · ০১',
    isDefault: true,
  },
  {
    id: 'memory-02',
    src: 'https://image.allinonereborn.workers.dev/file/f59f931e-963a-40f1-ae29-665b0fa256d9.jpg',
    caption: 'তোমার হাসিটাই আমার প্রতিদিনের সবচেয়ে বড় শান্তি',
    dateLabel: 'আমাদের স্মৃতি · ০২',
    isDefault: true,
  },
  {
    id: 'memory-03',
    src: 'https://image.allinonereborn.workers.dev/file/0aed753d-21f2-47e2-b10b-099d991fc8a2.jpg',
    caption: 'পাশাপাশি থাকা প্রতিটি ক্ষণ আজও মনের ভেতর ভীষণ সতেজ',
    dateLabel: 'আমাদের স্মৃতি · ০৩',
    isDefault: true,
  },
  {
    id: 'memory-04',
    src: 'https://image.allinonereborn.workers.dev/file/5dcc4385-54a3-4fe6-86bb-d281246750cc.jpg',
    caption: 'যত ঝগড়া আর অভিমানই হোক, দিনশেষে তুমিই আমার একমাত্র ঠিকানা',
    dateLabel: 'আমাদের স্মৃতি · ০৪',
    isDefault: true,
  },
  {
    id: 'memory-05',
    src: 'https://image.allinonereborn.workers.dev/file/aaacce10-c801-4f97-94fc-76dd9ef8f057.jpg',
    caption: 'এই ছবিটার মতোই আমাদের সম্পর্কটা চিরকাল গভীর আর সত্যি থাকুক',
    dateLabel: 'আমাদের স্মৃতি · ০৫',
    isDefault: true,
  },
  {
    id: 'memory-06',
    src: 'https://image.allinonereborn.workers.dev/file/83222757-ea6b-41e3-b745-09703b8941e4.jpg',
    caption: 'তোমার হাত ধরে হাঁটার প্রতিটি স্মৃতি আমার অমূল্য সম্পদ',
    dateLabel: 'আমাদের স্মৃতি · ০৬',
    isDefault: true,
  },
  {
    id: 'memory-07',
    src: 'https://image.allinonereborn.workers.dev/file/df3c6461-916d-4591-8311-1a756ab0ef3a.jpg',
    caption: 'না বলা কথার মাঝেও আমরা একে অপরকে ঠিকই বুঝে নিই',
    dateLabel: 'আমাদের স্মৃতি · ০৭',
    isDefault: true,
  },
  {
    id: 'memory-08',
    src: 'https://image.allinonereborn.workers.dev/file/9d9dd096-ee4c-4b04-ab8c-c774a6c68192.jpg',
    caption: 'সব অভিমান ভুলে এই হাসিটা আবার দেখতে চাই',
    dateLabel: 'আমাদের স্মৃতি · ০৮',
    isDefault: true,
  },
  {
    id: 'memory-09',
    src: 'https://image.allinonereborn.workers.dev/file/20a8269e-6b25-4573-94f5-95083970a644.jpg',
    caption: 'একসাথে কাটানো প্রতিটি বিকেল যেন আমাদের গল্পের সেরা অধ্যায়',
    dateLabel: 'আমাদের স্মৃতি · ০৯',
    isDefault: true,
  },
  {
    id: 'memory-10',
    src: 'https://image.allinonereborn.workers.dev/file/e30df7b3-6790-45e7-b339-0206df578656.jpg',
    caption: 'দূরত্ব যতই আসুক, মনের টান কখনো কমতে দেব না',
    dateLabel: 'আমাদের স্মৃতি · ১০',
    isDefault: true,
  },
  {
    id: 'memory-11',
    src: 'https://image.allinonereborn.workers.dev/file/8d7fb89f-7965-436c-abd6-59950fc59b75.jpg',
    caption: 'আমার প্রতিটি প্রার্থনা আর স্বপ্নে শুধু তোমারই জায়গা',
    dateLabel: 'আমাদের স্মৃতি · ১১',
    isDefault: true,
  },
  {
    id: 'memory-12',
    src: 'https://image.allinonereborn.workers.dev/file/2b088b02-3507-47ef-8fcf-1a15a0fa0033.jpg',
    caption: 'অভিমান শেষে আবার নতুন করে শুরু করার প্রতিশ্রুতি',
    dateLabel: 'আমাদের স্মৃতি · ১২',
    isDefault: true,
  },
  {
    id: 'memory-13',
    src: 'https://image.allinonereborn.workers.dev/file/a53df9f8-da4f-416e-98f9-3c56cfc0fab7.jpg',
    caption: 'তোমার চোখের দিকে তাকালেই পৃথিবীর সব ক্লান্তি ভুলে যাই',
    dateLabel: 'আমাদের স্মৃতি · ১৩',
    isDefault: true,
  },
  {
    id: 'memory-14',
    src: 'https://image.allinonereborn.workers.dev/file/a75fa4c4-d31f-496e-b4c4-74b084e8be9b.jpg',
    caption: 'আমাদের এই গভীর বন্ধন সময়ের সাথে আরও শক্তিশালী হোক',
    dateLabel: 'আমাদের স্মৃতি · ১৪',
    isDefault: true,
  },
  {
    id: 'memory-15',
    src: 'https://image.allinonereborn.workers.dev/file/c5e51579-0e36-4089-bbb0-aad2168a4f55.jpg',
    caption: 'প্রতিটি ঝড় পেরিয়ে আবার তোমার পাশে দাঁড়িয়ে থাকতে চাই',
    dateLabel: 'আমাদের স্মৃতি · ১৫',
    isDefault: true,
  },
  {
    id: 'memory-16',
    src: 'https://image.allinonereborn.workers.dev/file/2b803cce-5327-4c1e-b098-68dc0a3f697c.jpg',
    caption: '২০২৬-এর সব ভুল ভুলে ২০২৭-এ শুধু ভালোবাসা নিয়ে এগিয়ে চলি',
    dateLabel: 'আমাদের স্মৃতি · ১৬',
    isDefault: true,
  },
  {
    id: 'memory-17',
    src: 'https://image.allinonereborn.workers.dev/file/f36d1402-4262-4559-ba31-2e8c927740e6.jpg',
    caption: 'তুমি পাশে থাকলে প্রতিটি দিনই আমার কাছে নতুন উৎসব',
    dateLabel: 'আমাদের স্মৃতি · ১৭',
    isDefault: true,
  },
  {
    id: 'memory-18',
    src: 'https://image.allinonereborn.workers.dev/file/6c32079f-f2f7-427c-a308-751079a6234b.jpg',
    caption: 'শুভ নববর্ষ ২০২৭ — আজীবন শুধু তোমার হাত ধরে থাকতে চাই',
    dateLabel: 'নতুন বছর ২০২৭ · ১৮',
    isDefault: true,
  },
];

export const DEFAULT_LETTER_CONFIG: LetterConfig = {
  herName: 'আমার সবচেয়ে প্রিয় মানুষ',
  myName: 'শুধুই তোমার',
  headline: 'শুভ নববর্ষ ২০২৭ — সব অভিমান ভুলে নতুন শুরু হোক আমাদের',
  lockedTeaser:
    'বিগত দিনগুলোর ঝগড়া আর তোমার বুকের ভেতর জমে থাকা নীরব অভিমানের প্রতিটি মুহূর্ত আমাকে গভীরভাবে ভাবিয়েছে। আমাদের এত দিনের গভীর সম্পর্কের কথা ভেবে মনের সব সত্যি কথা আর অনুশোচনা এই খামে তুলে রাখলাম। আজ ঠিক রাত ১২:০০ টায়, ০১.০১.২০২৭-এ নতুন বছর শুরু হওয়ার সাথে সাথেই এই চিঠিটি তোমার জন্য উন্মুক্ত হবে।',
  paragraphs: [
    'আজ ০১ জানুয়ারি, ২০২৭। ঘড়ির কাঁটা যখন পুরনো বছরকে বিদায় জানিয়ে নতুন একটা বছরের প্রথম প্রহরে পা রাখছে, ঠিক তখন আমার সমস্ত মন জুড়ে শুধু তোমার মুখটাই ভেসে উঠছে। আমি জানি, বিগত কয়েকটা দিন আমাদের খুব অস্থির কেটেছে—আমাদের মধ্যে অনেক ঝগড়া হয়েছে, আমার অসাবধান কথা বা অবুঝ আচরণে তুমি ভীষণ কষ্ট পেয়েছো। তুমি যে বুকভরা অভিমান নিয়ে নীরব হয়ে আছো, তার পুরো দায় আমার। কোনো অজুহাত বা যুক্তি দিয়ে আমি আজ তোমার সেই কষ্টটাকে ছোট করতে চাই না।',
    'তুমি কি জানো, ঝগড়া আর মান-অভিমান ঠিক সেখানেই সবচেয়ে বেশি হয়, যেখানে ভালোবাসা আর অধিকারবোধটা সমুদ্রের মতো গভীর থাকে? আমাদের সম্পর্কটা তো কোনো দু-দিনের ভালো লাগা বা হালকা পরিচয় নয়—তুমি আমার জীবনের সেই একমাত্র আশ্রয়, যেখানে আমি নিজের সমস্ত দুর্বলতা নিয়েও নিরাপদ থাকি। তোমার সাথে কাটানো প্রতিটি সকাল, রাত জেগে করা অকারণ গল্প, পাশাপাশি হাঁটার নীরবতা—এগুলো আমার অস্তিত্বের সাথে মিশে আছে।',
    'এই ক’দিন তুমি যখন অভিমান করে একটু দূরে সরে থাকলে, তখন আমি প্রতি মুহূর্তে টের পেয়েছি—তুমি ছাড়া আমার চারপাশটা কতটা ফাঁকা আর নিষ্প্রাণ। তোমার একটা ছোট্ট মেসেজ, তোমার গলার স্বর, কিংবা রাগের মাঝেও আমার খোঁজ নেওয়া—এই ছোট ছোট জিনিসগুলোই আমার বেঁচে থাকার সবচেয়ে বড় শক্তি। তুমি মুখ ফিরিয়ে থাকলে পৃথিবীর কোনো আনন্দই আমাকে স্পর্শ করতে পারে না।',
    '২০২৬-এর সব ভুল বোঝাবুঝি, আমার সব জেদ আর তোমাকে না বোঝার তিক্ততাগুলো আমি পুরনো বছরের সাথেই আজ কবর দিয়ে আসতে চাই। ২০২৭-এর প্রতিটি দিনে আমি নিজেকে বদলাতে চাই তোমার জন্য—কোনো ঝগড়ায় তর্ক করে জিতে যাওয়ার জন্য নয়, বরং তোমার সামনে নত হয়ে তোমাকে জড়িয়ে ধরে সব ঠিক করে নেওয়ার জন্য। আমি চাই, রাগ হলেও যেন আমাদের হাত দুটো কখনো আলাদা না হয়।',
    'কথা দিলাম, তোমার এই কোমল মনটাকে আমি আর কখনো অবহেলা করব না। তোমার অভিমানের ভাষাটা আমি আরও যত্ন নিয়ে পড়তে শিখব, তোমার চোখের কোণে জমে থাকা না বলা কষ্টগুলো নিজের বুকে তুলে নেব। আমাদের সম্পর্কটা যত গভীর, তার চেয়েও বেশি মর্যাদা আর ভালোবাসা দিয়ে তোমাকে আগলে রাখব সারাজীবন।',
    'আজকের এই প্রথম প্রহরে, ব্যাকগ্রাউন্ডে ভেসে চলা আমাদের সুন্দর স্মৃতিগুলোর মাঝে দাঁড়িয়ে একটাই চাওয়া—সব রাগ আর অভিমান ভুলে একটু হাসবে? আমার হাতটা কি আবার শক্ত করে ধরবে? শুভ নববর্ষ ২০২৭, আমার ভালোবাসা। নতুন বছরটা শুধু আমাদের দুজনের শান্তি, বিশ্বাস আর আজীবন একসাথে থাকার গল্প হয়ে উঠুক।',
  ],
  signature: 'ইতি, ভুলগুলো শুধরে নেওয়া শুধুই তোমার',
  songTitle: 'অভিমান ভোলার সুর — Midnight Piano Ballad',
  customAudioName: '',
  unlockTimestamp: TARGET_2027_TIMESTAMP,
};

export interface QuietPromise {
  number: string;
  title: string;
  description: string;
}

export const QUIET_PROMISES: QuietPromise[] = [
  {
    number: '০১.',
    title: 'তর্কে জেতা নয়, তোমাকে জয় করা',
    description:
      'ঝগড়া বা মতবিরোধ হলে কখনো নিজের জেদকে বড় করে দেখব না; কথার চেয়েও তোমার মন ভালো থাকাটাই আমার কাছে সবচেয়ে জরুরি।',
  },
  {
    number: '০২.',
    title: 'অভিমান নিয়ে ঘুমিয়ে না যাওয়া',
    description:
      'রাত যত গভীরই হোক, তোমার মনে কষ্ট বা অভিমান রেখে দিন শেষ হতে দেব না—আগে সব মিটিয়ে তবেই শান্ত হব।',
  },
  {
    number: '০৩.',
    title: 'তোমার নীরবতাকেও মন দিয়ে শোনা',
    description:
      'তুমি যখন কথা বলবে না বা চুপ করে থাকবে, তখন বিরক্ত না হয়ে আরও বেশি ধৈর্য ও মমতা নিয়ে তোমার পাশে বসে থাকব।',
  },
  {
    number: '০৪.',
    title: 'সম্পর্কের গভীরতাকে যত্নে রাখা',
    description:
      'আমাদের এত দিনের গড়ে তোলা বিশ্বাস আর ভালোবাসা যেন সময়ের ব্যস্ততায় কখনো ম্লান না হয়, তার পূর্ণ খেয়াল রাখব।',
  },
  {
    number: '০৫.',
    title: 'কথার আঘাতে কষ্ট না দেওয়া',
    description:
      'রাগের মাথায় কখনো এমন কোনো কথা বলব না যা তোমার কোমল মনে দাগ কেটে যায়—শব্দের চেয়ে অনুভূতির দাম দেব।',
  },
  {
    number: '০৬.',
    title: '২০২৭-এর প্রতিটি দিন একসাথে',
    description:
      'নতুন বছরের প্রতিটি উৎসব, প্রতিটি সাধারণ বিকেল আর কঠিন সময়েও ছায়ার মতো তোমার হাত ধরে পাশে থাকব।',
  },
];
