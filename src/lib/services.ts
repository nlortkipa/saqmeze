import type { Locale } from "./locale";

type Translation = Record<Locale, string>;

export const categories = {
  design: { ka: "გრაფიკული დიზაინი", en: "Graphic design" },
  development: { ka: "პროგრამირება", en: "Development" },
  marketing: { ka: "მარკეტინგი", en: "Marketing" },
  video: { ka: "ვიდეო და ანიმაცია", en: "Video & animation" },
  writing: { ka: "წერა და თარგმნა", en: "Writing & translation" },
  audio: { ka: "მუსიკა და აუდიო", en: "Music & audio" },
  photography: { ka: "ფოტოგრაფია", en: "Photography" },
  business: { ka: "ბიზნესი", en: "Business" },
  architecture: { ka: "არქიტექტურა", en: "Architecture" },
} as const;

export type CategoryId = keyof typeof categories;
export const categoryIds = Object.keys(categories) as CategoryId[];

export function isCategory(slug: string): slug is CategoryId {
  return Object.hasOwn(categories, slug);
}

export type Service = {
  id: string;
  category: CategoryId;
  title: Translation;
  description: Translation;
  freelancer: Translation;
  price: number;
  days: number;
  keywords: string;
};

// Sample marketplace listings. Prices are in Georgian lari.
export const services: readonly Service[] = [
  {
    id: "design",
    category: "design",
    title: { ka: "ლოგოს დიზაინი", en: "Logo design" },
    description: {
      ka: "შევქმნი ლოგოს ორ ვარიანტს შენი ბრენდისთვის. შერჩეულ ლოგოს გადმოგცემ SVG და PNG ფორმატებში, ფერად და შავ-თეთრ ვერსიებად.",
      en: "I’ll design two logo concepts for your brand. You’ll get your chosen logo in color and black and white, as both SVG and PNG files.",
    },
    freelancer: { ka: "ნინო", en: "Nino" },
    price: 250,
    days: 5,
    keywords: "ლოგო გრაფიკა ბრენდინგი branding brand identity",
  },
  {
    id: "development",
    category: "development",
    title: { ka: "ვებსაიტის შექმნა", en: "Website development" },
    description: {
      ka: "შენი ტექსტებითა და ფოტოებით ავაწყობ ერთგვერდიან ვებსაიტს. გვერდს მოვარგებ ტელეფონისა და კომპიუტერის ეკრანს და დავამატებ საკონტაქტო ფორმას.",
      en: "I’ll build a one-page website with your copy and photos, a responsive layout for phones and desktops, and a contact form.",
    },
    freelancer: { ka: "გიორგი", en: "Giorgi" },
    price: 800,
    days: 10,
    keywords:
      "ვებდიზაინი საიტი ვებგვერდი დეველოპერი პროგრამისტი web design developer programming coding ui ux wordpress react",
  },
  {
    id: "marketing",
    category: "marketing",
    title: { ka: "სოციალური მედიის მართვა", en: "Social media management" },
    description: {
      ka: "შევადგენ ინსტაგრამის კონტენტის ორკვირიან გეგმას. მოვამზადებ და განვათავსებ ექვს პოსტს შენი ბრენდის ფოტოებითა და ჩემ მიერ დაწერილი ტექსტებით.",
      en: "I’ll plan two weeks of Instagram content, write six captions and schedule six posts using your brand photography.",
    },
    freelancer: { ka: "ანა", en: "Ana" },
    price: 350,
    days: 14,
    keywords:
      "ციფრული რეკლამა კონტენტი digital ads advertising content instagram facebook smm",
  },
  {
    id: "video",
    category: "video",
    title: { ka: "ვიდეომონტაჟი", en: "Video editing" },
    description: {
      ka: "შენი მასალიდან დავამონტაჟებ ერთწუთიან ვიდეოს სოციალური მედიისთვის. დავამატებ სუბტიტრებსა და მუსიკას და მოგაწვდი ვერტიკალურ და ჰორიზონტალურ ვერსიებს.",
      en: "I’ll edit your footage into a one-minute social video with captions and music. You’ll receive a vertical cut and a landscape cut.",
    },
    freelancer: { ka: "ლუკა", en: "Luka" },
    price: 180,
    days: 3,
    keywords: "მონტაჟი ვიდეოს რედაქტირება რგოლი editor reels youtube",
  },
  {
    id: "writing",
    category: "writing",
    title: { ka: "ტექსტის თარგმნა", en: "Translation" },
    description: {
      ka: "გადავთარგმნი 500 სიტყვამდე მოცულობის ტექსტს ქართულიდან ინგლისურად ან პირიქით. შევინარჩუნებ ორიგინალის სტილსა და ფორმატს.",
      en: "I’ll translate up to 500 words from Georgian to English or English to Georgian, keeping the tone and formatting of the original.",
    },
    freelancer: { ka: "სალომე", en: "Salome" },
    price: 60,
    days: 2,
    keywords:
      "მთარგმნელი თარგმანი ინგლისური ქართული ტექსტები english georgian translator",
  },
  {
    id: "audio",
    category: "audio",
    title: { ka: "გახმოვანება", en: "Voice-over recording" },
    description: {
      ka: "სტუდიაში ჩავწერ ქართულად 150 სიტყვამდე მოცულობის ტექსტს. დამუშავებულ ჩანაწერს WAV და MP3 ფორმატებში გამოგიგზავნი.",
      en: "I’ll record a Georgian voice-over of up to 150 words in my studio. You’ll receive edited audio in WAV and MP3 formats.",
    },
    freelancer: { ka: "დავითი", en: "Davit" },
    price: 120,
    days: 2,
    keywords: "ხმა ჩაწერა voiceover sound",
  },
  {
    id: "photography",
    category: "photography",
    title: { ka: "პორტრეტული ფოტოსესია", en: "Portrait photography" },
    description: {
      ka: "თბილისში შენთვის ერთსაათიან ფოტოსესიას მოვაწყობ. ერთად შევარჩევთ ადგილს და გადაღებიდან სამ დღეში ათ დამუშავებულ ფოტოს გამოგიგზავნი.",
      en: "I’ll photograph you for an hour in Tbilisi at a location we choose together. You’ll receive ten edited portraits within three days of the shoot.",
    },
    freelancer: { ka: "მარიამი", en: "Mariam" },
    price: 200,
    days: 3,
    keywords: "ფოტოგრაფი ფოტო გადაღება photographer photo shoot headshot",
  },
  {
    id: "business",
    category: "business",
    title: { ka: "ბიზნესგეგმის შედგენა", en: "Business planning" },
    description: {
      ka: "შევადგენ ბიზნესგეგმას შენი იდეისთვის. განვსაზღვრავ სამიზნე აუდიტორიას და მოვამზადებ პირველი წლის ხარჯებისა და შემოსავლების პროგნოზს.",
      en: "I’ll write a business plan for your idea, identify your target audience and prepare a first-year forecast of expenses and revenue.",
    },
    freelancer: { ka: "თამარი", en: "Tamar" },
    price: 450,
    days: 7,
    keywords: "ბიზნეს გეგმა კონსულტაცია ფინანსები consulting finance plan",
  },
  {
    id: "architecture",
    category: "architecture",
    title: { ka: "ინტერიერის დიზაინი", en: "Interior design" },
    description: {
      ka: "ერთი ოთახისთვის მოვამზადებ ავეჯის განლაგების ორ ვარიანტს, ფერთა პალიტრას და შერჩეული დიზაინის სამგანზომილებიან ვიზუალიზაციას.",
      en: "I’ll design one room with two furniture layout options, a color palette and a 3D rendering of your chosen design.",
    },
    freelancer: { ka: "ელენე", en: "Elene" },
    price: 550,
    days: 8,
    keywords: "ინტერიერი არქიტექტორი რენდერი ბინა 3d rendering architect home",
  },
  {
    id: "packaging",
    category: "design",
    title: { ka: "შეფუთვის დიზაინი", en: "Packaging design" },
    description: {
      ka: "ერთი პროდუქტისთვის შევქმნი შეფუთვის დიზაინს. სტამბისთვის გამზადებულ ფაილთან ერთად მიიღებ მაკეტს, რომელზეც შეფუთვას სამივე მხრიდან დაინახავ.",
      en: "I’ll design packaging for one product and send a print-ready file and three views of the finished mockup.",
    },
    freelancer: { ka: "თეკლა", en: "Tekla" },
    price: 380,
    days: 7,
    keywords: "ბრენდინგი ეტიკეტი ბრენდი label product branding print",
  },
  {
    id: "store",
    category: "development",
    title: { ka: "ონლაინ მაღაზიის შექმნა", en: "Online store setup" },
    description: {
      ka: "ავაწყობ ონლაინ მაღაზიას Shopify-ზე, დავამატებ 20 პროდუქტს და მოვამზადებ კალათისა და შეკვეთის გვერდებს.",
      en: "I’ll build your Shopify store, add up to 20 products and set up the cart and checkout pages.",
    },
    freelancer: { ka: "საბა", en: "Saba" },
    price: 1200,
    days: 14,
    keywords:
      "საიტი ვებსაიტი მაღაზია ელექტრონული კომერცია website ecommerce e-commerce shopify shop",
  },
  {
    id: "campaign",
    category: "marketing",
    title: { ka: "სარეკლამო კამპანიის დაგეგმვა", en: "Ad campaign planning" },
    description: {
      ka: "შევარჩევ აუდიტორიას ფეისბუქსა და ინსტაგრამზე, დავგეგმავ ბიუჯეტს და მოვამზადებ სამ სარეკლამო ტექსტს.",
      en: "I’ll define your audience on Facebook and Instagram, plan your budget and write three variations of ad copy.",
    },
    freelancer: { ka: "თინათინი", en: "Tinatin" },
    price: 260,
    days: 5,
    keywords:
      "რეკლამა სოციალური მედია ბიუჯეტი social media advertising meta facebook instagram ads",
  },
  {
    id: "motion",
    category: "video",
    title: { ka: "3D ანიმაცია", en: "3D animation" },
    description: {
      ka: "შევქმნი ათწამიან ანიმაციას შენი ბრენდის ფერებში. მიიღებ ორ ზომას ვებსაიტისა და სოციალური მედიისთვის.",
      en: "I’ll make a ten-second 3D animation in your brand colors and export it in two sizes for your site and social channels.",
    },
    freelancer: { ka: "ირაკლი", en: "Irakli" },
    price: 420,
    days: 6,
    keywords:
      "მოუშენ დიზაინი ანიმატორი გრაფიკა motion graphics animation loop video",
  },
  {
    id: "copy",
    category: "writing",
    title: { ka: "სტატიის დაწერა", en: "Blog writing" },
    description: {
      ka: "შენს ბლოგზე გამოსაქვეყნებლად დავწერ ერთ ქართულენოვან სტატიას 800 სიტყვამდე. თემას, სტილსა და წყაროებს წინასწარ შევათანხმებთ.",
      en: "I’ll write a blog article of up to 800 words in Georgian. We’ll agree on the topic, tone and sources before I start.",
    },
    freelancer: { ka: "ლიზა", en: "Liza" },
    price: 110,
    days: 4,
    keywords:
      "ტექსტი სტატია ბლოგი ქოფირაითერი კოპირაიტინგი copywriting copywriter content article seo",
  },
  {
    id: "podcast",
    category: "audio",
    title: { ka: "პოდკასტის მონტაჟი", en: "Podcast editing" },
    description: {
      ka: "დავამუშავებ 40 წუთამდე ჩანაწერს. შევამცირებ ფონურ ხმაურს, გავათანაბრებ ხმას და დავამატებ შენს მუსიკალურ შესავალს.",
      en: "I’ll edit up to 40 minutes of audio, reduce background noise, balance voices and add your intro music.",
    },
    freelancer: { ka: "გუგა", en: "Guga" },
    price: 150,
    days: 3,
    keywords: "პოდკასტი აუდიო ხმა podcast audio mix noise",
  },
  {
    id: "product",
    category: "photography",
    title: { ka: "პროდუქტის ფოტოგადაღება", en: "Product photography" },
    description: {
      ka: "სტუდიაში გადავიღებ ერთ პროდუქტს. მიიღებ რვა დამუშავებულ ფოტოს ონლაინ მაღაზიისა და სოციალური ქსელებისთვის.",
      en: "I’ll photograph one product in my studio and deliver eight retouched shots for your shop and social channels.",
    },
    freelancer: { ka: "ქეთი", en: "Keti" },
    price: 320,
    days: 5,
    keywords:
      "ფოტო ფოტოსესია პროდუქტი გადაღება სტუდია photo shoot photographer studio still life",
  },
  {
    id: "pitch",
    category: "business",
    title: { ka: "პრეზენტაციის მომზადება", en: "Pitch deck design" },
    description: {
      ka: "შენი მასალით მოვამზადებ ათსლაიდიან პრეზენტაციას ინვესტორებისთვის. მიიღებ რედაქტირებად PowerPoint ფაილს და PDF ვერსიას.",
      en: "I’ll turn your notes and data into a ten-slide investor presentation. You’ll receive an editable PowerPoint file and a PDF.",
    },
    freelancer: { ka: "გვანცა", en: "Gvantsa" },
    price: 280,
    days: 4,
    keywords:
      "პრეზენტაცია სლაიდები სტარტაპი presentation keynote powerpoint slides startup",
  },
  {
    id: "exterior",
    category: "architecture",
    title: { ka: "ექსტერიერის ვიზუალიზაცია", en: "Exterior rendering" },
    description: {
      ka: "შენი ნახაზის მიხედვით შევქმნი კერძო სახლის 3D მოდელს. მოგაწვდი ფასადის ორ რენდერს დღის განათებით.",
      en: "I’ll model your house from existing plans and deliver two daylight renderings of the exterior from different angles.",
    },
    freelancer: { ka: "ლევანი", en: "Levan" },
    price: 750,
    days: 10,
    keywords:
      "რენდერი სახლი არქიტექტორი ფასადი 3d visualization home villa architect",
  },
  {
    id: "illustration",
    category: "design",
    title: { ka: "ინდივიდუალური ილუსტრაცია", en: "Custom illustration" },
    description: {
      ka: "შენი იდეის მიხედვით დავხატავ ციფრულ ილუსტრაციას. ესკიზის შეთანხმების შემდეგ გადმოგცემ ფერად ვერსიას ბეჭდვისა და ვებისთვის.",
      en: "I’ll draw an original digital illustration from your brief. After you approve the sketch, you’ll get color artwork for print and web.",
    },
    freelancer: { ka: "ეკა", en: "Eka" },
    price: 170,
    days: 4,
    keywords:
      "ნახატი მხატვარი ილუსტრატორი ნახატები ილუსტრაცია პლაკატი drawing art print poster illustrator",
  },
  {
    id: "mobile",
    category: "development",
    title: { ka: "მობილური აპლიკაციის შექმნა", en: "Mobile app development" },
    description: {
      ka: "ავაწყობ სამეკრანიან აპლიკაციას iOS-ისა და Android-ისთვის შენი დიზაინის მიხედვით. მიიღებ სატესტო ვერსიას და საწყის კოდს.",
      en: "I’ll build a three-screen app for iOS and Android from your designs and deliver a test build with the source code.",
    },
    freelancer: { ka: "ანდრია", en: "Andria" },
    price: 1600,
    days: 18,
    keywords:
      "აპლიკაცია აპი მობილური დეველოპერი პროგრამისტი ios android react native developer flutter coding",
  },
  {
    id: "content",
    category: "marketing",
    title: { ka: "კონტენტი სოციალური მედიისთვის", en: "Social media content" },
    description: {
      ka: "შევქმნი ხუთ პოსტსა და ხუთ სთორის ინსტაგრამისთვის. შენს ფოტოებსა და ბრენდის ფერებს მოვარგებ დიზაინსა და ტექსტს.",
      en: "I’ll create five Instagram posts and five stories with matching captions, using your photos and brand colors.",
    },
    freelancer: { ka: "ნატა", en: "Nata" },
    price: 190,
    days: 4,
    keywords:
      "კონტენტი სოცმედია სოციალური ქსელი პოსტები ინსტაგრამი social media posts instagram stories smm",
  },
  {
    id: "shorts",
    category: "video",
    title: { ka: "მოკლე ვიდეოების მონტაჟი", en: "Short-form video editing" },
    description: {
      ka: "მოწოდებული მასალიდან დავამონტაჟებ სამ ვერტიკალურ ვიდეოს TikTok-ისა და Instagram Reels-ისთვის. დავამატებ ქართულ სუბტიტრებს.",
      en: "I’ll cut your footage into three vertical videos for TikTok and Instagram Reels, with Georgian captions.",
    },
    freelancer: { ka: "ბექა", en: "Beka" },
    price: 140,
    days: 2,
    keywords:
      "რილსი ვიდეომონტაჟი ვიდეოს ტიკტოკი მონტაჟი editor reels tiktok youtube shorts subtitles",
  },
  {
    id: "cv",
    category: "writing",
    title: { ka: "რეზიუმეს რედაქტირება", en: "CV editing" },
    description: {
      ka: "გადავხედავ შენს რეზიუმეს, ტექსტს კონკრეტულ ვაკანსიას მოვარგებ და ერთგვერდიან CV-ს Word და PDF ფორმატებში გამოგიგზავნი.",
      en: "I’ll edit your CV for a specific role and send a one-page resume as an editable Word file and a PDF.",
    },
    freelancer: { ka: "თაკო", en: "Tako" },
    price: 75,
    days: 1,
    keywords: "რეზიუმე სივი cv ტექსტი რედაქტორი resume proofread editor",
  },
  {
    id: "music",
    category: "audio",
    title: { ka: "ორიგინალური მუსიკის შექმნა", en: "Original music" },
    description: {
      ka: "შევქმნი 30 წამამდე ხანგრძლივობის მუსიკალურ თემას შენი ვიდეოსთვის. მიიღებ სრულ ჩანაწერს და მოკლე ვერსიას შესავლისთვის.",
      en: "I’ll compose an original theme of up to 30 seconds for your video and provide both the full track and a shorter intro.",
    },
    freelancer: { ka: "ნიკა", en: "Nika" },
    price: 300,
    days: 6,
    keywords:
      "ხმა ჩაწერა მუსიკოსი მელოდია მუსიკა composer soundtrack beat jingle sound",
  },
  {
    id: "food",
    category: "photography",
    title: { ka: "კერძების ფოტოგადაღება", en: "Food photography" },
    description: {
      ka: "თბილისში შენს რესტორანში გადავიღებ ხუთ კერძს. თითოეული კერძისთვის მიიღებ ორ დამუშავებულ ფოტოს მენიუსა და სოციალური ქსელებისთვის.",
      en: "I’ll photograph five dishes at your restaurant in Tbilisi. You’ll get two edited shots per dish for your menu and social channels.",
    },
    freelancer: { ka: "მაკა", en: "Maka" },
    price: 250,
    days: 4,
    keywords:
      "ფოტო საკვები კერძი მენიუ ფოტოსესია გადაღება photographer restaurant menu photo shoot",
  },
  {
    id: "research",
    category: "business",
    title: { ka: "ბაზრის კვლევა", en: "Market research" },
    description: {
      ka: "შევისწავლი სამ კონკურენტს საქართველოში, შევადარებ მათ ფასებსა და შეთავაზებებს და შედეგებს მოკლე ანგარიშში წარმოგიდგენ.",
      en: "I’ll compare the pricing and services of three competitors in Georgia and summarize the findings in a short report.",
    },
    freelancer: { ka: "დაჩი", en: "Dachi" },
    price: 390,
    days: 6,
    keywords:
      "კვლევა კონკურენტები ანალიზი კონსულტაცია data analysis competition consulting report",
  },
  {
    id: "floorplan",
    category: "architecture",
    title: { ka: "ბინის გეგმის შედგენა", en: "Apartment floor plan" },
    description: {
      ka: "შენი აზომვითი ნახაზის მიხედვით მოვამზადებ 80 კვადრატულ მეტრამდე ბინის გეგმას ავეჯის განლაგების ორი ვარიანტით.",
      en: "I’ll turn your measurements into a floor plan for an apartment of up to 80 square meters, with two furniture layouts.",
    },
    freelancer: { ka: "ნუცა", en: "Nutsa" },
    price: 230,
    days: 4,
    keywords:
      "ბინა გეგმა ნახაზი დაგეგმარება არქიტექტორი ინტერიერი apartment layout drawing architect interior",
  },
];

export function findServices(query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/);
  return services.filter(({ category, title, freelancer, keywords }) => {
    const text = [
      categories[category].ka,
      categories[category].en,
      title.ka,
      title.en,
      freelancer.ka,
      freelancer.en,
      keywords,
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => text.includes(term));
  });
}

export function servicePrice(locale: Locale, price: number) {
  return locale === "ka" ? `${price} ₾` : `₾${price}`;
}

export function deliveryTime(locale: Locale, days: number) {
  if (locale === "ka") return `${days} დღე`;
  return days === 1 ? "1 day" : `${days} days`;
}
