let productsArchive = [
  {
    id: 1,
    title: "بهران اولترا رانا 5W-40",
    subtitle: "روغن موتور تمام‌سینتتیک",
    img: "./source/images/product-1.png",
    firstStandart: "برای خودروهای 2020 به بعد",
    secondStandard: "جدیدترین استاندارد کیفیت",
    description:
      "بهران اولترا رانا 5W-40 یک روغن موتور تمام‌سینتتیک با بالاترین سطح کیفیت جهانی (API SP) است که برای خودروهای بنزینی مدرن، توربوشارژ و هیبریدی طراحی شده. این روغن در برابر احتراق زودرس در دور پایین (LSPI) از موتور محافظت می‌کند و پایداری حرارتی بالایی در شرایط سخت کاری دارد. نتیجه‌اش؟ مصرف سوخت بهینه‌تر و طول عمر بیشتر موتور در درازمدت.",
    features: [
      "محافظت از موتورهای توربوشارژ در برابر احتراق زودرس در دور پایین (LSPI)",
      "پایداری حرارتی و اکسیداسیونی عالی -> افزایش طول عمر روغن",
      "کاهش مصرف سوخت و اثرات زیست‌محیطی",
      "کاهش تشکیل رسوب و لجن در دماهای بالا",
      "سیالیت عالی در دماهای پایین -> افزایش طول عمر موتور",
    ],
    specs: {
      viscosity: "	5W-40",
      base: "تمام سینتتیک",
      volume: "1 لیتر - 4 لیتر - 5لیتر",
      suitableFor: "خودروهای بنزینی، توربو و هیبریدی مدرن (2020 به بعد)",
      origin: "ایران",
      packageType: "قوطی پلاستیکی",
    },
    review: [
      {
        name: "علی محمدی",
        rating: 5,
        verifiedPurchase: true,
        comment:
          "از بهترین روغن‌هایی که استفاده کردم، موتور نرم‌تر کار می‌کنه و مصرف سوخت هم کمتر شده.",
      },
      {
        name: "سارا احمدی",
        rating: 3,
        verifiedPurchase: false,
        comment: "برای پژو 207 توربو استفاده می‌کنم، صدای موتور واضح کمتر شده.",
      },
      {
        name: "فاطمه نوری",
        rating: 4,
        verifiedPurchase: true,
        comment:
          "بسته‌بندی سالم بود و به موقع رسید. کیفیت روغنم تا الان خوب بوده.",
      },
    ],
    category: "روغن موتور",
    sizes: [
      {
        label: "1لیتر",
        size: "1L",
        img: "./source/images/product-1-1L.png",
        multiplier: 0.5,
      },
      {
        label: "4لیتر",
        size: "4L",
        img: "./source/images/product-1-4L.png",
        multiplier: 1,
      },
      {
        label: "5لیتر",
        size: "5L",
        img: "./source/images/product-1-5L.png",
        multiplier: 1.4,
      },
    ],
    vehicleType: ["سواری"],
    price: 1380000,
    availableInShop: 5,
    isLiked: true,
  },
  {
    id: 2,
    title: "بهران سوپر رانا+ 5W-30",
    subtitle: "روغن موتور تمام‌سینتتیک",
    img: "./source/images/product-2.png",
    firstStandart: "مناسب خودروهای مدرن تا 2020",
    secondStandard: "مناسب سوخت‌های معمولی و آلترناتیو",
    description:
      "بهران سوپر رانا+ 5W-30 روغن موتور بنزینی تمام سینتتیک با سطح کیفیت API SN PLUS است که موتورهای توربوشارژ را در برابر احتراق زودرس در دور پایین (LSPI) محافظت می‌کند. این محصول برای خودروهای مدرن تنفس طبیعی، توربوشارژ و هیبریدی تا سال 2020 مناسب است و با سوخت‌های آلترناتیو B10 و E10 نیز سازگاری دارد.",
    features: [
      "پایداری حرارتی و اکسیداسیونی عالی -> افزایش طول عمر روغن",
      "فسفر کمتر از 800 ppm -> جلوگیری از تخریب مبدل کاتالیتیکی",
      "مؤثر بر کاهش مصرف سوخت",
      "کاهش تشکیل رسوب و لجن در دماهای بالا",
      "سیالیت عالی در دماهای پایین -> افزایش طول عمر موتور",
      "محافظت از قطعات موتور در برابر خوردگی، سایش و زنگ‌زدگی در دماهای بالا",
    ],
    specs: {
      viscosity: "5W-30",
      base: "تمام سینتتیک",
      volume: "1 لیتر - 4 لیتر",
      suitableFor: "خودروهای بنزینی، توربو و هیبریدی مدرن (تا سال 2020)",
      origin: "ایران",
      packageType: "قوطی پلاستیکی",
    },
    review: [
      {
        name: "رضا کریمی",
        rating: 5,
        verifiedPurchase: true,
        comment:
          "برای شاسی‌بلند توربو استفاده می‌کنم، بعد از تعویض صدای موتور خیلی آروم‌تر شد.",
      },
      {
        name: "امیر حسینی",
        rating: 4,
        verifiedPurchase: true,
        comment: "کیفیت خوبیه، فقط قیمتش یکم بالاست.",
      },
      {
        name: "مهدی رستمی",
        rating: 5,
        verifiedPurchase: false,
        comment: "",
      },
    ],
    category: "روغن موتور",
    sizes: [
      {
        label: "1لیتر",
        size: "1L",
        img: "./source/images/product-2-1L.png",
        multiplier: 0.5,
      },
      {
        label: "4لیتر",
        size: "4L",
        img: "./source/images/product-2-4L.png",
        multiplier: 1,
      },
      {
        label: "5لیتر",
        size: "5L",
        img: "./source/images/product-2-5L.png",
        multiplier: 1.4,
      },
    ],
    vehicleType: ["سواری"],
    price: 1250000,
    availableInShop: 8,
    isLiked: true,
  },
  {
    id: 3,
    title: "بهران سوپر رانا+ 10W-40",
    subtitle: "روغن موتور تمام‌سینتتیک",
    img: "./source/images/product-3.png",
    firstStandart: "مناسب موتورهای پرکارتر",
    secondStandard: "سازگار با سیستم Stop & Start",
    description:
      "بهران سوپر رانا+ 10W-40 روغن موتور بنزینی تمام سینتتیک با سطح کیفیت API SN PLUS است که موتورهای توربوشارژ را در برابر احتراق زودرس در دور پایین (LSPI) محافظت می‌کند. این محصول برای خودروهای مدرن تنفس طبیعی و توربوشارژ مجهز به فناوری ایست-حرکت خودکار (Stop & Start) و همچنین موتورهای هیبریدی مناسب است.",
    features: [
      "مقاومت عالی در برابر اکسیداسیون",
      "محافظت عالی در برابر تشکیل لجن و رسوب",
      "سازگاری بیشتر با الاستومرها و آب‌بندها",
      "محافظت از سیستم توربوشارژ",
      "سازگاری با سیستم‌های کنترل نشر آلاینده‌ها",
      "محافظت عالی از قطعات موتور در برابر سایش، خوردگی و زنگ‌زدگی",
    ],
    specs: {
      viscosity: "10W-40",
      base: "تمام سینتتیک",
      volume: "1 لیتر - 4 لیتر",
      suitableFor: "خودروهای بنزینی، توربو و هیبریدی مجهز به Stop & Start",
      origin: "ایران",
      packageType: "قوطی پلاستیکی",
    },
    review: [
      {
        name: "حسین رضایی",
        rating: 5,
        verifiedPurchase: true,
        comment:
          "برای پژو پارس با این سیستم استارت خودکار استفاده می‌کنم، هیچ مشکلی نداشته.",
      },
      {
        name: "زهرا کاظمی",
        rating: 4,
        verifiedPurchase: true,
        comment: "غلظتش برای ماشین قدیمی‌ترم مناسب‌تر از روغنای رقیق‌تره.",
      },
      {
        name: "علی توکلی",
        rating: 5,
        verifiedPurchase: false,
        comment: "",
      },
    ],
    category: "روغن موتور",
    sizes: [
      {
        label: "1لیتر",
        size: "1L",
        img: "./source/images/product-3-1L.png",
        multiplier: 0.5,
      },
      {
        label: "4لیتر",
        size: "4L",
        img: "./source/images/product-3-4L.png",
        multiplier: 1,
      },
      {
        label: "5لیتر",
        size: "5L",
        img: "./source/images/product-3-5L.png",
        multiplier: 1.4,
      },
    ],
    vehicleType: ["سواری"],
    price: 1180000,
    availableInShop: 6,
    isLiked: false,
  },
  {
    id: 4,
    title: "بهران سوپر رانا 0W-20",
    subtitle: "روغن موتور تمام‌سینتتیک",
    img: "./source/images/product-4.png",
    firstStandart: "مناسب خودروهای تا سال 2018",
    secondStandard: "سازگار با موتورهای هیبریدی",
    description:
      "بهران سوپر رانا 0W-20 روغن موتور بنزینی تمام سینتتیک با سطح کیفیت API SN است که برای خودروهای با طراحی موتور تا سال 2018 و همچنین خودروهایی که با سوخت الکلی (تا E85) کار می‌کنند مناسب است. این محصول برای روانکاری موتور خودروهای هیبریدی نیز کاربرد دارد.",
    features: [
      "مقاومت عالی در برابر اکسیداسیون",
      "محافظت عالی در برابر تشکیل لجن و رسوب",
      "سازگاری بیشتر با الاستومرها و آب‌بندها",
      "محافظت از سیستم توربوشارژ",
      "سازگاری با سیستم‌های کنترل نشر آلاینده‌ها",
      "مؤثر بر کاهش مصرف سوخت",
      "مناسب برای روانکاری موتور خودروهای هیبریدی",
    ],
    specs: {
      viscosity: "0W-20",
      base: "تمام سینتتیک",
      volume: "1 لیتر - 4 لیتر",
      suitableFor: "خودروهای بنزینی و هیبریدی (تا سال 2018)",
      origin: "ایران",
      packageType: "قوطی پلاستیکی",
    },
    review: [
      {
        name: "پیمان شریفی",
        rating: 4,
        verifiedPurchase: true,
        comment:
          "برای پرایوس هیبریدی می‌زنم، تا الان مشکلی نداشتم و مصرف سوختم خوبه.",
      },
      {
        name: "نگار صادقی",
        rating: 5,
        verifiedPurchase: true,
        comment: "روغن رقیقیه، برای ماشین‌های جدیدتر خیلی خوبه.",
      },
      {
        name: "کاوه امینی",
        rating: 3,
        verifiedPurchase: false,
        comment: "",
      },
    ],
    category: "روغن موتور",
    sizes: [
      {
        label: "1لیتر",
        size: "1L",
        img: "./source/images/product-4-1L.png",
        multiplier: 0.5,
      },
      {
        label: "4لیتر",
        size: "4L",
        img: "./source/images/product-4-4L.png",
        multiplier: 1,
      },
      {
        label: "5لیتر",
        size: "5L",
        img: "./source/images/product-4-5L.png",
        multiplier: 1.4,
      },
    ],
    vehicleType: ["سواری"],
    price: 1150000,
    availableInShop: 4,
    isLiked: false,
  },
  {
    id: 5,
    title: "بهران سوپر رانا 5W-40",
    subtitle: "روغن موتور تمام‌سینتتیک",
    img: "./source/images/product-5.png",
    firstStandart: "تأیید شده توسط دایملر آلمان (بنز)",
    secondStandard: "سازگار با سوخت الکلی تا E85",
    description:
      "بهران سوپر رانا 5W-40 روغن موتور بنزینی تمام سینتتیک با سطح کیفیت API SN است که برای خودروهای با طراحی موتور تا سال 2018 و خودروهایی که با سوخت الکلی (تا E85) کار می‌کنند مناسب است. این محصول توسط شرکت دایملر AG آلمان (بنز) تأیید شده و دارای گستره وسیعی از استانداردهای بین‌المللی از جمله BMW و VW است.",
    features: [
      "مقاومت عالی در برابر اکسیداسیون",
      "محافظت عالی در برابر تشکیل لجن و رسوب",
      "سازگاری بیشتر با الاستومرها و آب‌بندها",
      "محافظت از سیستم توربوشارژ",
      "سازگاری با سیستم‌های کنترل نشر آلاینده‌ها",
      "قابلیت کارکرد با سوخت‌های الکلی تا 85 درصد",
      "مؤثر بر کاهش مصرف سوخت",
    ],
    specs: {
      viscosity: "5W-40",
      base: "تمام سینتتیک",
      volume: "1 لیتر - 4 لیتر",
      suitableFor: "خودروهای بنزینی مدرن و اروپایی (تا سال 2018)",
      origin: "ایران",
      packageType: "قوطی پلاستیکی",
    },
    review: [
      {
        name: "بابک فرهادی",
        rating: 5,
        verifiedPurchase: true,
        comment:
          "برای بنز E200 استفاده می‌کنم، چون تأییدیه دایملر داشت با خیال راحت خریدم.",
      },
      {
        name: "مریم قاسمی",
        rating: 4,
        verifiedPurchase: true,
        comment: "کیفیتش خوبه، فقط قیمتش نسبت به بقیه یکم بالاتره.",
      },
      {
        name: "آرش نجفی",
        rating: 5,
        verifiedPurchase: false,
        comment: "",
      },
    ],
    category: "روغن موتور",
    sizes: [
      {
        label: "1لیتر",
        size: "1L",
        img: "./source/images/product-5-1L.png",
        multiplier: 0.5,
      },
      {
        label: "4لیتر",
        size: "4L",
        img: "./source/images/product-5-4L.png",
        multiplier: 1,
      },
      {
        label: "5لیتر",
        size: "5L",
        img: "./source/images/product-5-5L.png",
        multiplier: 1.4,
      },
    ],
    vehicleType: ["سواری"],
    price: 1420000,
    availableInShop: 3,
    isLiked: true,
  },
  {
    id: 6,
    title: "بهران سوپر رانا 10W-40",
    subtitle: "روغن موتور نیمه‌سینتتیک",
    img: "./source/images/product-6.png",
    firstStandart: "مناسب موتورهای پرکارتر",
    secondStandard: "کمترین تبخیر روغن",
    description:
      "بهران سوپر رانا 10W-40 روغن موتور بنزینی با سطح کیفیت API SN است که برای خودروهای با طراحی موتور تا سال 2018 و خودروهایی که با سوخت الکلی (تا E85) کار می‌کنند مناسب است. این محصول با فراریت پایین، میزان تبخیر روغن در دماهای بالا را به حداقل می‌رساند و دارای طیف وسیعی از استانداردهای بین‌المللی از جمله MB، VW و Renault است.",
    features: [
      "مقاومت عالی در برابر اکسیداسیون",
      "محافظت عالی در برابر تشکیل لجن و رسوب",
      "سازگاری بیشتر با الاستومرها و آب‌بندها",
      "فراریت مطلوب و به حداقل رسیدن میزان تبخیر روغن",
    ],
    specs: {
      viscosity: "10W-40",
      base: "مواد افزودنی مرغوب",
      volume: "1 لیتر - 4 لیتر",
      suitableFor: "خودروهای بنزینی و اروپایی (تا سال 2018)",
      origin: "ایران",
      packageType: "قوطی پلاستیکی",
    },
    review: [
      {
        name: "فرزاد ملکی",
        rating: 4,
        verifiedPurchase: true,
        comment:
          "برای پژو 405 استفاده می‌کنم، بعد چند هزار کیلومتر هنوز روغن کم نیاورده.",
      },
      {
        name: "لیلا رحیمی",
        rating: 5,
        verifiedPurchase: true,
        comment: "قیمت مناسب و کیفیت خوب، برای ماشین قدیمی‌ترم عالیه.",
      },
      {
        name: "سعید عباسی",
        rating: 3,
        verifiedPurchase: false,
        comment: "",
      },
    ],
    category: "روغن موتور",
    sizes: [
      {
        label: "1لیتر",
        size: "1L",
        img: "./source/images/product-6-1L.png",
        multiplier: 0.5,
      },
      {
        label: "4لیتر",
        size: "4L",
        img: "./source/images/product-6-4L.png",
        multiplier: 1,
      },
    ],
    vehicleType: ["سواری"],
    price: 1050000,
    availableInShop: 7,
    isLiked: false,
  },
  {
    id: 7,
    title: "بهران رانا 20W-50",
    subtitle: "روغن موتور نیمه‌سینتتیک",
    img: "./source/images/product-7.png",
    firstStandart: "مناسب خودروهای تا سال 2011",
    secondStandard: "غلظت بالا برای موتورهای قدیمی",
    description:
      "بهران رانا 20W-50 روغن موتور بنزینی نیمه‌سینتتیک با سطح کیفیت API SM است که برای روانکاری خودروهای با طراحی موتور تا سال 2011 مناسب است. این روغن با غلظت بالاتر، پاک‌کنندگی عالی در برابر دوده و ذرات ناشی از احتراق دارد و از قطعات موتور در برابر خوردگی و زنگ‌زدگی محافظت می‌کند.",
    features: [
      "مقاومت عالی در برابر اکسیداسیون در دماهای بالا",
      "پاک‌کنندگی و پراکنده‌سازی عالی دوده و ذرات احتراق",
      "محافظت قطعات در برابر خوردگی و زنگ‌زدگی",
      "خواص ضد سایش بسیار خوب",
    ],
    specs: {
      viscosity: "20W-50",
      base: "نیمه‌سینتتیک",
      volume: "1 لیتر - 4 لیتر",
      suitableFor: "خودروهای بنزینی قدیمی‌تر (تا سال 2011)",
      origin: "ایران",
      packageType: "قوطی پلاستیکی",
    },
    review: [
      {
        name: "جواد شاهی",
        rating: 5,
        verifiedPurchase: true,
        comment:
          "برای پیکان و پراید قدیمی همیشه از همین استفاده می‌کنم، مصرف روغنش کمه.",
      },
      {
        name: "اکبر یوسفی",
        rating: 4,
        verifiedPurchase: true,
        comment: "غلظتش برای موتورهای فرسوده خیلی مناسبه.",
      },
      {
        name: "پروین حیدری",
        rating: 3,
        verifiedPurchase: false,
        comment: "",
      },
    ],
    category: "روغن موتور",
    sizes: [
      {
        label: "1لیتر",
        size: "1L",
        img: "./source/images/product-7-1L.png",
        multiplier: 0.5,
      },
      {
        label: "4لیتر",
        size: "4L",
        img: "./source/images/product-7-4L.png",
        multiplier: 1,
      },
    ],
    vehicleType: ["سواری"],
    price: 780000,
    availableInShop: 10,
    isLiked: false,
  },
  {
    id: 8,
    title: "بهران گردان ویژه 56",
    subtitle: "روغن چندمنظوره تراکتور و ماشین‌آلات کشاورزی",
    img: "./source/images/product-8.png",
    firstStandart: "تأیید شده توسط ZF آلمان",
    secondStandard: "مناسب موتور، گیربکس و هیدرولیک هم‌زمان",
    description:
      "بهران گردان ویژه 56 روغن نیمه‌سینتتیک چندمنظوره (STOU) است که تمام نیازهای روانکاری تراکتورها و ماشین‌آلات کشاورزی و برون‌جاده‌ای را پوشش می‌دهد؛ از موتور و جعبه‌دنده گرفته تا کلاچ، ترمز مرطوب و سیستم هیدرولیک. گرید SAE 15W-40 این محصول توسط شرکت ZF آلمان تأیید شده است.",
    features: [
      "پایداری حرارتی و اکسیداسیون مطلوب -> افزایش طول عمر روغن",
      "خواص ضد سایش و تحمل بار عالی",
      "محافظت بسیار خوب در برابر خوردگی و زنگ‌زدگی",
      "کاهش سر و صدای سیستم کلاچ و ترمز",
      "پایداری عالی در برابر کاهش گرانروی",
      "سازگاری با آب‌بندها",
    ],
    specs: {
      viscosity: "10W-30 / 15W-40",
      base: "نیمه‌سینتتیک",
      volume: "1 لیتر - 4 لیتر",
      suitableFor: "تراکتور و ماشین‌آلات کشاورزی و برون‌جاده‌ای",
      origin: "ایران",
      packageType: "قوطی پلاستیکی",
    },
    review: [
      {
        name: "غلامرضا صفری",
        rating: 5,
        verifiedPurchase: true,
        comment:
          "برای تراکتور مسی فرگوسن استفاده می‌کنم، هم موتور هم گیربکسو پوشش میده، خیلی راحته.",
      },
      {
        name: "حمید طاهری",
        rating: 4,
        verifiedPurchase: true,
        comment: "صدای کلاچ بعد از تعویض کمتر شد.",
      },
      {
        name: "اسماعیل نوروزی",
        rating: 5,
        verifiedPurchase: false,
        comment: "",
      },
    ],
    category: "روغن چندمنظوره",
    sizes: [
      {
        label: "1لیتر",
        size: "1L",
        img: "./source/images/product-8-1L.png",
        multiplier: 0.5,
      },
      {
        label: "4لیتر",
        size: "4L",
        img: "./source/images/product-8-4L.png",
        multiplier: 1,
      },
    ],
    vehicleType: ["وانت", "کامیون"],
    price: 920000,
    availableInShop: 5,
    isLiked: true,
  },
];
let usersBasket =
  JSON.parse(localStorage.getItem("usersProductsInBasket")) || [];

const hambergerMenuBtn = document.querySelector(".header__hamberger-menu");
const hambergerMenu = document.querySelector(".hamberger-menu");
const hambergerMenuOverlay = document.querySelector(".hamberger-menu__ovelay");
const hambergerMenuXBtn = document.querySelector(".menu__header-x-btn");
const hambergerMenuListItem = document.querySelectorAll(
  ".hamberger-menu__list-item",
);
const header = document.querySelector(".header");
const searchBtn = document.querySelector(".header__search-btn");
const searchInput = document.querySelector(".search-input");
const headerLogo = document.querySelector(".header__logo");
const basketBtn = document.querySelector(".header__basket-btn");
const cartOverlay = document.querySelector(".cart-overlay");
const cartXBtn = document.querySelector(".cart-modal__X-btn");
const toastList = document.querySelector(".toast-list");
const toastTemplate = document.querySelector("#toast-template");
const cartItemsContainer = document.querySelector(".cart-modal__items");
const basketCount = document.querySelector(".basket-count");
const firstPrice = document.querySelector(".cart-price__num");
const totalPrice = document.querySelector(".cart-total-price__num");
const basketsitemsNum = document.querySelector(".cart-products__num");

const TOAST_DURATION = 3000;
const colors = {
  success: "#66BB6A",
  error: "#F44336",
  warning: "#FF9800",
  info: "#1976D2",
};
const scrollThreshold = 40;

function openHambergerMenu() {
  hambergerMenu.classList.add("active");
  document.body.classList.add("no-scroll");
}
function closeHambergerMenu() {
  hambergerMenu.classList.remove("active");
  document.body.classList.remove("no-scroll");
}
hambergerMenuOverlay?.addEventListener("click", function (e) {
  if (e.target === hambergerMenuOverlay) {
    closeHambergerMenu();
  }
});
function handleHeaderScroll() {
  if (window.scrollY > scrollThreshold) {
    header.classList.add("header--scrolled");
  } else {
    header.classList.remove("header--scrolled");
  }
}
function toogleSearch() {
  let isActive = searchInput.classList.toggle("active");

  if (isActive) {
    headerLogo.classList.add("hidden");
    searchInput.focus();
  } else {
    headerLogo.classList.remove("hidden");
    searchInput.value = "";
  }
}
function openCart() {
  cartOverlay.classList.add("active");
}
function closeCart() {
  cartOverlay.classList.remove("active");
}
function showToast(type, title, info) {
  const clone = toastTemplate.content.cloneNode(true);
  const toastElem = clone.querySelector(".toast-container");

  toastElem.querySelector(".toast-title").innerHTML = title;
  toastElem.querySelector(".toast-info").innerHTML = info;
  toastElem.style.setProperty("--trace-color", colors[type]);

  toastList.prepend(toastElem);

  requestAnimationFrame(function () {
    toastElem.classList.add("show");
  });

  let remaining = TOAST_DURATION;
  let startTime = Date.now();
  let timer = setTimeout(closeThisToast, remaining);

  function closeThisToast() {
    toastElem.classList.remove("show");
    toastElem.classList.add("hide");

    setTimeout(function () {
      toastElem.remove();
    }, 3000);
  }

  toastElem
    .querySelector(".toast-close-icon")
    .addEventListener("click", function () {
      clearTimeout(timer);
      closeThisToast();
    });

  toastElem.addEventListener("mouseenter", () => {
    clearTimeout(timer);
    remaining -= Date.now() - startTime;
    toastElem.classList.add("paused");
  });
  toastElem.addEventListener("mouseleave", () => {
    startTime = Date.now();
    timer = setTimeout(closeThisToast, remaining);
    toastElem.classList.remove("paused");
  });
}
function updateBasket(IdsFromBtnsClick, sizeFromClick) {
  let isInBasket = usersBasket.find(function (item) {
    return (
      item.itemInBasketId === IdsFromBtnsClick &&
      item.sizeOfItemInBasket === sizeFromClick
    );
  });

  let isEnoughInStock = productsArchive.find(function (product) {
    return product.id === IdsFromBtnsClick;
  });

  if (isInBasket) {
    if (isInBasket.numbersInBasket < isEnoughInStock.availableInShop) {
      isInBasket.numbersInBasket++;
      localStorage.setItem(
        "usersProductsInBasket",
        JSON.stringify(usersBasket),
      );
    } else {
      showToast("error", "خطا", "موجودی این محصول به پایان رسید.");
    }
  } else {
    productsArchive.forEach(function (product) {
      if (product.id === IdsFromBtnsClick) {
        let newItemInBasket = {
          itemInBasketId: product.id,
          numbersInBasket: 1,
          sizeOfItemInBasket: sizeFromClick,
        };
        usersBasket.push(newItemInBasket);
      }
    });
    localStorage.setItem("usersProductsInBasket", JSON.stringify(usersBasket));
  }

  showToast(
    "success",
    "موفقیت",
    "تعداد یک محصول با موفقیت به سبد خرید اضافه شد.",
  );
  openCart();
  showItemsInBasket();
  updatePrice();

  if (typeof syncQuantityUI === "function") {
    syncQuantityUI();
  }
}
function calcSizePrice(product, multiplier) {
  return Math.round((product.price * multiplier) / 1000) * 1000;
}
function showItemsInBasket() {
  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = "";
  usersBasket.forEach(function (item) {
    let foundProduct = productsArchive.find(function (product) {
      return product.id === item.itemInBasketId;
    });

    let foundSize = foundProduct.sizes.find(function (s) {
      return s.size === item.sizeOfItemInBasket;
    });

    if (foundSize) {
      let itemPrice = calcSizePrice(foundProduct, foundSize.multiplier);

      cartItemsContainer.insertAdjacentHTML(
        "beforeend",
        `
    <div class="cart-item">
            <div class="cart-item__image">
              <img src=${foundSize.img} alt="" class="cart-img" />
            </div>
            <div class="cart-item__details">
              <div class="cart-info">
                <div class="cart-info__title">
                  ${foundProduct.title} - ${foundSize.label}
                  <span class="cart-info__subtitle"
                    >${foundProduct.subtitle}</span
                  >
                </div>
                <div class="cart-info__price">${itemPrice.toLocaleString()} تومان</div>
              </div>
              <div class="cart-actions">
                <div class="cart-product__count">
                  <button class="add-product" data-cart-id="${foundProduct.id}" onclick="increaseStock(${foundProduct.id} , '${item.sizeOfItemInBasket}')">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#f5f5f2"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class="icon icon-tabler icons-tabler-outline icon-tabler-plus"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M12 5l0 14" />
                      <path d="M5 12l14 0" />
                    </svg>
                  </button>
                  <p class="product-count">${item.numbersInBasket}</p>
                  <button class="reducing-product" data-cart-id="${foundProduct.id}" onclick="decreaseStock(${foundProduct.id} , '${item.sizeOfItemInBasket}')">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#f5f5f2"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class="icon icon-tabler icons-tabler-outline icon-tabler-minus"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M5 12l14 0" />
                    </svg>
                  </button>
                </div>
                <div class="cart-product-remove">
                  <button class="product-remove__btn" data-cart-id="${foundProduct.id}" onclick="removeProductFromCart(${foundProduct.id} , '${item.sizeOfItemInBasket}')">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F44336"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class="icon icon-tabler icons-tabler-outline icon-tabler-trash"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M4 7l16 0" />
                      <path d="M10 11l0 6" />
                      <path d="M14 11l0 6" />
                      <path
                        d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"
                      />
                      <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
    `,
      );
    }
  });
}
function increaseStock(increasedProductId, itemSize) {
  let isInBasket = usersBasket.find(function (item) {
    return (
      item.itemInBasketId === increasedProductId &&
      item.sizeOfItemInBasket === itemSize
    );
  });

  let isEnoughInStock = productsArchive.find(function (product) {
    return product.id === increasedProductId;
  });

  if (isInBasket) {
    if (isInBasket.numbersInBasket < isEnoughInStock.availableInShop) {
      isInBasket.numbersInBasket++;
      localStorage.setItem(
        "usersProductsInBasket",
        JSON.stringify(usersBasket),
      );
    } else {
      showToast("error", "خطا", "موجودی این محصول به پایان رسید.");
    }
  }
  showItemsInBasket();
  updatePrice();
  if (typeof syncQuantityUI === "function") {
    syncQuantityUI();
  }
}
function decreaseStock(decreasedProductId, itemSize) {
  let isInBasket = usersBasket.find(function (item) {
    return (
      item.itemInBasketId === decreasedProductId &&
      item.sizeOfItemInBasket === itemSize
    );
  });
  if (isInBasket) {
    if (isInBasket.numbersInBasket > 1) {
      isInBasket.numbersInBasket--;
      localStorage.setItem(
        "usersProductsInBasket",
        JSON.stringify(usersBasket),
      );
    } else {
      removeProductFromCart(decreasedProductId, itemSize);
      showToast("info", "توجه", "محصول از سبدخرید حذف شد.");
    }
  }
  showItemsInBasket();
  updatePrice();
  if (typeof syncQuantityUI === "function") {
    syncQuantityUI();
  }
}
function removeProductFromCart(deletedProductId, itemSize) {
  usersBasket = usersBasket.filter(function (item) {
    return (
      item.itemInBasketId !== deletedProductId ||
      item.sizeOfItemInBasket !== itemSize
    );
  });

  if (usersBasket.length === 0) {
    showToast("warning", "هشدار", "سبد خرید شما خالی است.");
  } else {
    showToast("info", "توجه", "محصول از سبدخرید حذف شد.");
  }

  localStorage.setItem("usersProductsInBasket", JSON.stringify(usersBasket));

  showItemsInBasket();
  updatePrice();
  if (typeof syncQuantityUI === "function") {
    syncQuantityUI();
  }
}
function updatePrice() {
  if (!firstPrice || !totalPrice || !basketsitemsNum || !basketCount) return;

  let calculatedPrice = 0;
  let totalProductsInCart = 0;
  let sendPrice = 115000;

  usersBasket.forEach(function (basketItem) {
    let foundProduct = productsArchive.find(function (product) {
      return product.id === basketItem.itemInBasketId;
    });

    if (foundProduct) {
      let foundSize = foundProduct.sizes.find(function (s) {
        return s.size === basketItem.sizeOfItemInBasket;
      });

      let itemPrice = calcSizePrice(foundProduct, foundSize.multiplier);

      calculatedPrice += itemPrice * basketItem.numbersInBasket;
      totalProductsInCart += basketItem.numbersInBasket;
    }
  });

  let finalPrice = calculatedPrice === 0 ? 0 : calculatedPrice + sendPrice;

  firstPrice.innerHTML = calculatedPrice.toLocaleString() + " تومان";
  totalPrice.innerHTML = finalPrice.toLocaleString() + " تومان";
  basketsitemsNum.innerHTML =
    totalProductsInCart > 0 ? totalProductsInCart : "+";
  basketCount.innerHTML = totalProductsInCart > 0 ? totalProductsInCart : "+";
}

if (header) {
  window.addEventListener("scroll", handleHeaderScroll);
  handleHeaderScroll();
}
hambergerMenuBtn?.addEventListener("click", openHambergerMenu);
hambergerMenuXBtn?.addEventListener("click", closeHambergerMenu);
searchBtn?.addEventListener("click", toogleSearch);
basketBtn?.addEventListener("click", openCart);
cartXBtn?.addEventListener("click", closeCart);
showItemsInBasket();
updatePrice();
