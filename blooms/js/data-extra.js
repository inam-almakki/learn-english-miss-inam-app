/* ============================================================
   Butterfly Blooms — EXTRA CONTENT (FINAL VERSION)
   Dialogues (8), Idioms, Flashcards (71), Irregular Verbs (55)
   ============================================================ */

/* ---------- الحوارات اليومية (8 حوارات) ---------- */
const DIALOGUES = [
{
  id: "greetings", icon: "🤝", en: "Greetings & Introduction", ar: "التعارف",
  lines: [
    {s:"a", en:"Hello! What's your name?", ar:"مرحباً! ما اسمك؟"},
    {s:"b", en:"My name is Sara. Nice to meet you.", ar:"اسمي سارة. سرني لقاؤك."},
    {s:"a", en:"Nice to meet you too. Where are you from?", ar:"سرني لقاؤك أيضاً. من أين أنت؟"},
    {s:"b", en:"I'm from Egypt. How about you?", ar:"أنا من مصر. وأنت؟"},
    {s:"a", en:"I'm from Jordan. How old are you?", ar:"أنا من الأردن. كم عمرك؟"},
    {s:"b", en:"I'm twenty years old.", ar:"عمري عشرون سنة."},
    {s:"a", en:"What do you do? Are you a student?", ar:"ماذا تعمل؟ هل أنت طالب؟"},
    {s:"b", en:"Yes, I'm a university student.", ar:"نعم، أنا طالب جامعي."},
    {s:"a", en:"It was nice talking to you.", ar:"سرني التحدث إليك."},
    {s:"b", en:"Me too. See you later, bye!", ar:"وأنا أيضاً. إلى اللقاء، باي!"}
  ],
  phrases: [
    {en:"Hello", ar:"أهلاً"}, {en:"What's your name?", ar:"ما اسمك؟"},
    {en:"Nice to meet you", ar:"سرني لقاؤك"}, {en:"Where are you from?", ar:"من أين أنت؟"},
    {en:"How old are you?", ar:"كم عمرك؟"}, {en:"What do you do?", ar:"ماذا تعمل؟"},
    {en:"See you later", ar:"إلى اللقاء"}
  ]
},
{
  id: "market", icon: "🛒", en: "At the Market", ar: "حوار السوق",
  lines: [
    {s:"a", en:"Good morning! How much is this bread?", ar:"صباح الخير! كم سعر هذا الخبز؟"},
    {s:"b", en:"It's five dollars.", ar:"خمسة دولارات."},
    {s:"a", en:"That's expensive. Do you have cheaper bread?", ar:"هذا غالٍ. هل لديك خبز أرخص؟"},
    {s:"b", en:"Yes, this one is three dollars.", ar:"نعم، هذا بثلاثة دولارات."},
    {s:"a", en:"I'll take it. And how much are the apples?", ar:"سآخذه. وكم سعر التفاح؟"},
    {s:"b", en:"They're two dollars a pound.", ar:"دولاران للرطل."},
    {s:"a", en:"I'll take two pounds, please.", ar:"سآخذ رطلين، من فضلك."},
    {s:"b", en:"That'll be ten dollars in total.", ar:"المجموع عشرة دولارات."},
    {s:"a", en:"Here you go. Thank you!", ar:"تفضل. شكراً لك!"},
    {s:"b", en:"Thank you. Come again!", ar:"شكراً. تفضل بالعودة مجدداً!"}
  ],
  phrases: [
    {en:"How much is it?", ar:"كم سعره؟"}, {en:"How much are they?", ar:"كم سعرها؟"},
    {en:"I'll take it", ar:"سآخذه"}, {en:"a pound", ar:"رطل"},
    {en:"in total", ar:"المجموع"}, {en:"Come again!", ar:"عد إلينا مجدداً!"}
  ]
},
{
  id: "clinic", icon: "🏥", en: "At the Clinic", ar: "حوار العيادة",
  lines: [
    {s:"a", en:"Good morning, doctor. I don't feel well.", ar:"صباح الخير يا دكتور. أنا لا أشعر بخير."},
    {s:"b", en:"What's wrong? What do you feel?", ar:"ما المشكلة؟ ماذا تشعر به؟"},
    {s:"a", en:"I have a headache and a fever.", ar:"عندي صداع وحمى."},
    {s:"b", en:"When did it start?", ar:"متى بدأ ذلك؟"},
    {s:"a", en:"Two days ago, and I feel tired.", ar:"قبل يومين، وأشعر بالإرهاق."},
    {s:"b", en:"Open your mouth, please. Say 'Ahh'.", ar:"افتح فمك، من فضلك. قل آه."},
    {s:"a", en:"Ahh. Am I sick?", ar:"آه. هل أنا مريض؟"},
    {s:"b", en:"You have the flu. Take this medicine three times a day.", ar:"لديك إنفلونزا. تناول هذا الدواء ثلاث مرات يومياً."},
    {s:"a", en:"Thank you, doctor.", ar:"شكراً لك يا دكتور."},
    {s:"b", en:"Get some rest and drink a lot of water.", ar:"نل قسطا من الراحة واشرب كثيراً من الماء."}
  ],
  phrases: [
    {en:"What's wrong?", ar:"ما المشكلة؟"}, {en:"I have a headache", ar:"عندي صداع"},
    {en:"a fever", ar:"حمى"}, {en:"Open your mouth", ar:"افتح فمك"},
    {en:"Take this medicine", ar:"تناول هذا الدواء"},
    {en:"three times a day", ar:"ثلاث مرات يومياً"}, {en:"Get some rest", ar:"نل قسطا من الراحة"}
  ]
},
{
  id: "library", icon: "📚", en: "At the Library", ar: "حوار المكتبة",
  lines: [
    {s:"a", en:"Excuse me, do you have books on science?", ar:"عفواً، هل لديكم كتب في العلوم؟"},
    {s:"b", en:"Yes, they're on the second floor.", ar:"نعم، هي في الطابق الثاني."},
    {s:"a", en:"Can I borrow two books, please?", ar:"هل يمكنني استعارة كتابين من فضلك؟"},
    {s:"b", en:"Sure. Do you have your library card?", ar:"بالتأكيد. هل بطاقة المكتبة معك؟"},
    {s:"a", en:"Yes, here it is.", ar:"نعم، تفضل."},
    {s:"b", en:"Great. You must return them in two weeks.", ar:"ممتاز. عليك إرجاعهما خلال أسبوعين."},
    {s:"a", en:"How many books can I borrow at once?", ar:"كم كتاباً يمكنني استعارته في المرة؟"},
    {s:"b", en:"You can borrow up to five books.", ar:"يمكنك استعارة خمسة كتب كحد أقصى."},
    {s:"a", en:"Thank you so much.", ar:"شكراً جزيلاً لك."},
    {s:"b", en:"You're welcome. Happy reading!", ar:"على الرحب والسعة. قراءة ممتعة!"}
  ],
  phrases: [
    {en:"Excuse me", ar:"عفواً"}, {en:"Do you have...?", ar:"هل لديكم...؟"},
    {en:"Can I borrow...?", ar:"هل يمكنني استعارة...؟"},
    {en:"library card", ar:"بطاقة المكتبة"}, {en:"return them", ar:"إرجاعها"},
    {en:"Happy reading!", ar:"قراءة ممتعة!"}
  ]
},
{
  id: "kitchen", icon: "🥘", en: "In the Kitchen", ar: "حوار المطبخ",
  lines: [
    {s:"a", en:"What are you cooking today?", ar:"ماذا تطبخ اليوم؟"},
    {s:"b", en:"I'm making pasta with vegetables.", ar:"أنا أعد المعكرونة مع الخضار."},
    {s:"a", en:"It smells great! Can I help?", ar:"رائحتها شهية! هل يمكنني المساعدة؟"},
    {s:"b", en:"Yes, please cut these tomatoes.", ar:"نعم، من فضلك قطّع هذه الطماطم."},
    {s:"a", en:"How much salt should I add?", ar:"كم ملعقة ملح أضيف؟"},
    {s:"b", en:"Just a little. Now pour the sauce on the pasta.", ar:"قليل فقط. الآن اسكب الصلصة على المعكرونة."},
    {s:"a", en:"The table is ready. Should I serve it?", ar:"الطاولة جاهزة. هل أقدم الطعام؟"},
    {s:"b", en:"Yes, bring the dish to the table.", ar:"نعم، اجلب الطبق إلى الطاولة."},
    {s:"a", en:"It looks delicious. Let's eat!", ar:"يبدو لذيذاً. لنتغدى!"},
    {s:"b", en:"Enjoy! Tell me how it tastes.", ar:"بالهناء! أخبرني كيف طعمه."}
  ],
  phrases: [
    {en:"What are you cooking?", ar:"ماذا تطبخ؟"}, {en:"I'm making...", ar:"أنا أعد..."},
    {en:"Can I help?", ar:"هل يمكنني المساعدة؟"}, {en:"cut", ar:"قطّع"},
    {en:"a little", ar:"قليل"}, {en:"It smells great", ar:"رائحته شهية"}
  ]
},
{
  id: "restaurant", icon: "🍽️", en: "At the Restaurant", ar: "حوار المطعم",
  lines: [
    {s:"a", en:"Good evening! A table for two, please.", ar:"مساء الخير! طاولة لشخصين، من فضلك."},
    {s:"b", en:"Sure. Right this way. Here's your menu.", ar:"بالتأكيد. من هنا. إليك قائمة الطعام."},
    {s:"a", en:"Thank you. What do you recommend?", ar:"شكراً. ماذا توصي؟"},
    {s:"b", en:"The grilled chicken is very popular today.", ar:"الدجاج المشوي مشهور جداً اليوم."},
    {s:"a", en:"I'll have that, and a glass of juice.", ar:"سآخذ هذا، وكأساً من العصير."},
    {s:"b", en:"Anything else for you?", ar:"هل تريد شيئاً آخر؟"},
    {s:"a", en:"No, that's all, please.", ar:"لا، هذا كل شيء، من فضلك."},
    {s:"b", en:"Your order will be ready in ten minutes.", ar:"سيكون طلبك جاهزاً خلال عشر دقائق."},
    {s:"a", en:"Thank you. Can we have the bill, please?", ar:"شكراً. هل يمكننا الحصول على الحساب؟"},
    {s:"b", en:"Of course. Here is your bill.", ar:"بالتأكيد. هذا الحساب."}
  ],
  phrases: [
    {en:"A table for two", ar:"طاولة لشخصين"}, {en:"Here's your menu", ar:"إليك قائمة الطعام"},
    {en:"What do you recommend?", ar:"ماذا توصي؟"}, {en:"I'll have that", ar:"سآخذ هذا"},
    {en:"That's all", ar:"هذا كل شيء"}, {en:"the bill", ar:"الحساب"}
  ]
},
{
  id: "airport", icon: "✈️", en: "At the Airport", ar: "حوار المطار",
  lines: [
    {s:"a", en:"Good morning. May I see your passport, please?", ar:"صباح الخير. هل يمكنني رؤية جواز سفرك؟"},
    {s:"b", en:"Of course, here you are.", ar:"بالتأكيد، تفضل."},
    {s:"a", en:"Where are you going today?", ar:"إلى أين مسافر اليوم؟"},
    {s:"b", en:"I'm flying to London.", ar:"سأسافر إلى لندن."},
    {s:"a", en:"How many bags do you have?", ar:"كم حقيبة لديك؟"},
    {s:"b", en:"Just one suitcase.", ar:"حقيبة واحدة فقط."},
    {s:"a", en:"Your gate is number twelve. Boarding starts at 9:30.", ar:"بوابتك هي الثانية عشرة. يبدأ الصعود الساعة 9:30."},
    {s:"b", en:"Thank you. Where is the gate, please?", ar:"شكراً. أين البوابة، من فضلك؟"},
    {s:"a", en:"It's on the left, next to the shops.", ar:"على اليسار، بجوار المتاجر."},
    {s:"b", en:"Thank you. Have a nice flight!", ar:"شكراً. رحلة سعيدة!"}
  ],
  phrases: [
    {en:"May I see your passport?", ar:"هل يمكنني رؤية جواز سفرك؟"},
    {en:"I'm flying to...", ar:"سأسافر إلى..."}, {en:"suitcase", ar:"حقيبة السفر"},
    {en:"gate", ar:"البوابة"}, {en:"Boarding starts", ar:"يبدأ الصعود"},
    {en:"Have a nice flight!", ar:"رحلة سعيدة!"}
  ]
},
{
  id: "hotel", icon: "🏨", en: "At the Hotel", ar: "حوار الفندق",
  lines: [
    {s:"a", en:"Good evening! I'd like to check in, please.", ar:"مساء الخير! أريد تسجيل الدخول، من فضلك."},
    {s:"b", en:"Welcome! Do you have a reservation?", ar:"أهلاً وسهلاً! هل لديك حجز؟"},
    {s:"a", en:"Yes, my name is Ahmed Ali.", ar:"نعم، اسمي أحمد علي."},
    {s:"b", en:"Let me check... Yes, a single room for two nights.", ar:"دعني أتحقق... نعم، غرفة فردية لليلتين."},
    {s:"a", en:"Perfect. How much is it per night?", ar:"ممتاز. كم السعر لليلة الواحدة؟"},
    {s:"b", en:"It's ninety dollars per night, including breakfast.", ar:"تسعون دولاراً لليلة، يشمل الإفطار."},
    {s:"a", en:"That's fine. Do you need my passport?", ar:"لا بأس. هل تحتاج جواز سفري؟"},
    {s:"b", en:"Yes, please. Here is your room key.", ar:"نعم، من فضلك. هذا مفتاح غرفتك."},
    {s:"a", en:"Thank you. Where is the elevator, please?", ar:"شكراً. أين المصعد، من فضلك؟"},
    {s:"b", en:"It's just around the corner. Have a pleasant stay!", ar:"هو عند الزاوية. إقامتك سعيدة!"}
  ],
  phrases: [
    {en:"I'd like to check in", ar:"أريد تسجيل الدخول"}, {en:"a reservation", ar:"حجز"},
    {en:"per night", ar:"لليلة الواحدة"}, {en:"including breakfast", ar:"يشمل الإفطار"},
    {en:"room key", ar:"مفتاح الغرفة"}, {en:"Have a pleasant stay!", ar:"إقامتك سعيدة!"}
  ]
}
];

/* ---------- التعابير الاصطلاحية (لعبة المطابقة) ---------- */
const IDIOM_KEYS = [
  {id:1, en:"Break a leg", ar:"حظاً موفقاً (نجاح باهر)"},
  {id:2, en:"Piece of cake", ar:"سهل جداً"},
  {id:3, en:"It's raining cats and dogs", ar:"تمطر بغزارة"},
  {id:4, en:"Cost an arm and a leg", ar:"باهظ الثمن جداً"},
  {id:5, en:"Hit the books", ar:"يجتهد في الدراسة"},
  {id:6, en:"Under the weather", ar:"يشعر بتوعك خفيف"},
  {id:7, en:"Bite the bullet", ar:"يتحلى بالشجاعة ويواجه الصعوبة"},
  {id:8, en:"Spill the beans", ar:"يفشي السر"},
  {id:9, en:"Pull someone's leg", ar:"يمازح شخصاً"},
  {id:10, en:"Once in a blue moon", ar:"مرة في العمر (نادراً جداً)"},
  {id:11, en:"The ball is in your court", ar:"الدور عليك"},
  {id:12, en:"Sleep on it", ar:"يفكر في الأمر ليلة كاملة"},
  {id:13, en:"Keep your fingers crossed", ar:"يتمنى النجاح والخير"},
  {id:14, en:"It's up in the air", ar:"الأمر غير محسوم (معلق)"},
  {id:15, en:"Hang in there", ar:"استمر وتمسك (ثبّت أقدامك)"},
  {id:16, en:"Touch base", ar:"يتواصل مع / يأخذ أخبار"},
  {id:17, en:"Out of the blue", ar:"فجأة ومن دون سابق إنذار"},
  {id:18, en:"Add fuel to the fire", ar:"يزيد الأمر سوءاً"},
  {id:19, en:"Give someone a piece of my mind", ar:"يوجه نقداً لاذعاً"},
  {id:20, en:"Beat around the bush", ar:"يدور حول الموضوع دون فصله"}
];

/* ---------- بطاقات المفردات (71 بطاقة مقسّمة حسب الفئة) ---------- */
const FLASHCARDS = [
  /* الأساسيات */
  {en:"cat", ar:"قطة", emoji:"🐱", cat:"basic"}, {en:"dog", ar:"كلب", emoji:"🐶", cat:"basic"},
  {en:"bird", ar:"طائر", emoji:"🐦", cat:"basic"}, {en:"fish", ar:"سمكة", emoji:"🐟", cat:"basic"},
  {en:"horse", ar:"حصان", emoji:"🐴", cat:"basic"}, {en:"lion", ar:"أسد", emoji:"🦁", cat:"basic"},
  {en:"apple", ar:"تفاح", emoji:"🍎", cat:"basic"}, {en:"bread", ar:"خبز", emoji:"🍞", cat:"basic"},
  {en:"milk", ar:"حليب", emoji:"🥛", cat:"basic"}, {en:"rice", ar:"أرز", emoji:"🍚", cat:"basic"},
  {en:"cake", ar:"كعكة", emoji:"🍰", cat:"basic"}, {en:"tea", ar:"شاي", emoji:"🍵", cat:"basic"},
  {en:"mother", ar:"أم", emoji:"👩", cat:"basic"}, {en:"father", ar:"أب", emoji:"👨", cat:"basic"},
  {en:"brother", ar:"أخ", emoji:"👦", cat:"basic"}, {en:"sister", ar:"أخت", emoji:"👧", cat:"basic"},
  {en:"book", ar:"كتاب", emoji:"📖", cat:"basic"}, {en:"water", ar:"ماء", emoji:"💧", cat:"basic"},
  {en:"school", ar:"مدرسة", emoji:"🏫", cat:"basic"}, {en:"house", ar:"منزل", emoji:"🏠", cat:"basic"},
  {en:"friend", ar:"صديق", emoji:"🤝", cat:"basic"}, {en:"music", ar:"موسيقى", emoji:"🎵", cat:"basic"},
  {en:"sun", ar:"شمس", emoji:"☀️", cat:"basic"}, {en:"flower", ar:"زهرة", emoji:"🌸", cat:"basic"},
  /* أيام الأسبوع */
  {en:"Monday", ar:"يوم الاثنين", emoji:"📅", cat:"days"},
  {en:"Tuesday", ar:"يوم الثلاثاء", emoji:"📅", cat:"days"},
  {en:"Wednesday", ar:"يوم الأربعاء", emoji:"📅", cat:"days"},
  {en:"Thursday", ar:"يوم الخميس", emoji:"📅", cat:"days"},
  {en:"Friday", ar:"يوم الجمعة", emoji:"📅", cat:"days"},
  {en:"Saturday", ar:"يوم السبت", emoji:"📅", cat:"days"},
  {en:"Sunday", ar:"يوم الأحد", emoji:"📅", cat:"days"},
  /* شهور السنة */
  {en:"January", ar:"يناير", emoji:"📆", cat:"months"},
  {en:"February", ar:"فبراير", emoji:"📆", cat:"months"},
  {en:"March", ar:"مارس", emoji:"📆", cat:"months"},
  {en:"April", ar:"أبريل", emoji:"📆", cat:"months"},
  {en:"May", ar:"مايو", emoji:"📆", cat:"months"},
  {en:"June", ar:"يونيو", emoji:"📆", cat:"months"},
  {en:"July", ar:"يوليو", emoji:"📆", cat:"months"},
  {en:"August", ar:"أغسطس", emoji:"📆", cat:"months"},
  {en:"September", ar:"سبتمبر", emoji:"📆", cat:"months"},
  {en:"October", ar:"أكتوبر", emoji:"📆", cat:"months"},
  {en:"November", ar:"نوفمبر", emoji:"📆", cat:"months"},
  {en:"December", ar:"ديسمبر", emoji:"📆", cat:"months"},
  /* فصول السنة */
  {en:"spring", ar:"الربيع", emoji:"🌷", cat:"seasons"},
  {en:"summer", ar:"الصيف", emoji:"🌞", cat:"seasons"},
  {en:"autumn", ar:"الخريف", emoji:"🍁", cat:"seasons"},
  {en:"winter", ar:"الشتاء", emoji:"❄️", cat:"seasons"},
  /* أسماء الحيوانات */
  {en:"elephant", ar:"فيل", emoji:"🐘", cat:"animals"},
  {en:"monkey", ar:"قرد", emoji:"🐒", cat:"animals"},
  {en:"bear", ar:"دب", emoji:"🐻", cat:"animals"},
  {en:"rabbit", ar:"أرنب", emoji:"🐰", cat:"animals"},
  {en:"duck", ar:"بط", emoji:"🦆", cat:"animals"},
  {en:"owl", ar:"بومة", emoji:"🦉", cat:"animals"},
  {en:"snake", ar:"ثعبان", emoji:"🐍", cat:"animals"},
  {en:"bee", ar:"نحلة", emoji:"🐝", cat:"animals"},
  /* الخضروات */
  {en:"tomato", ar:"طماطم", emoji:"🍅", cat:"vegetables"},
  {en:"carrot", ar:"جزر", emoji:"🥕", cat:"vegetables"},
  {en:"potato", ar:"بطاطس", emoji:"🥔", cat:"vegetables"},
  {en:"onion", ar:"بصل", emoji:"🧅", cat:"vegetables"},
  {en:"lettuce", ar:"خس", emoji:"🥬", cat:"vegetables"},
  {en:"pepper", ar:"فلفل", emoji:"🫑", cat:"vegetables"},
  {en:"cucumber", ar:"خيار", emoji:"🥒", cat:"vegetables"},
  {en:"corn", ar:"ذرة", emoji:"🌽", cat:"vegetables"},
  /* الفواكه */
  {en:"banana", ar:"موز", emoji:"🍌", cat:"fruits"},
  {en:"orange", ar:"برتقال", emoji:"🍊", cat:"fruits"},
  {en:"grape", ar:"عنب", emoji:"🍇", cat:"fruits"},
  {en:"strawberry", ar:"فراولة", emoji:"🍓", cat:"fruits"},
  {en:"peach", ar:"خوخ", emoji:"🍑", cat:"fruits"},
  {en:"lemon", ar:"ليمون", emoji:"🍋", cat:"fruits"},
  {en:"mango", ar:"مانجو", emoji:"🥭", cat:"fruits"},
  {en:"watermelon", ar:"بطيخ", emoji:"🍉", cat:"fruits"}
];

/* ---------- الأفعال الشاذة (55 فعلاً مع المعنى العربي) ---------- */
const IRREGULAR_VERBS = [
  {v1:"go", v2:"went", v3:"gone", ar:"يذهب"},
  {v1:"see", v2:"saw", v3:"seen", ar:"يرى"},
  {v1:"take", v2:"took", v3:"taken", ar:"يأخذ"},
  {v1:"come", v2:"came", v3:"come", ar:"يأتي"},
  {v1:"eat", v2:"ate", v3:"eaten", ar:"يأكل"},
  {v1:"drink", v2:"drank", v3:"drunk", ar:"يشرب"},
  {v1:"give", v2:"gave", v3:"given", ar:"يعطي"},
  {v1:"know", v2:"knew", v3:"known", ar:"يعرف"},
  {v1:"make", v2:"made", v3:"made", ar:"يصنع"},
  {v1:"get", v2:"got", v3:"gotten", ar:"يحصل"},
  {v1:"find", v2:"found", v3:"found", ar:"يجد"},
  {v1:"tell", v2:"told", v3:"told", ar:"يخبر"},
  {v1:"think", v2:"thought", v3:"thought", ar:"يعتقد"},
  {v1:"buy", v2:"bought", v3:"bought", ar:"يشتري"},
  {v1:"bring", v2:"brought", v3:"brought", ar:"يجلب"},
  {v1:"teach", v2:"taught", v3:"taught", ar:"يعلم"},
  {v1:"catch", v2:"caught", v3:"caught", ar:"يلتقط"},
  {v1:"run", v2:"ran", v3:"run", ar:"يجري"},
  {v1:"write", v2:"wrote", v3:"written", ar:"يكتب"},
  {v1:"speak", v2:"spoke", v3:"spoken", ar:"يكلّم"},
  {v1:"swim", v2:"swam", v3:"swum", ar:"يسبح"},
  {v1:"sing", v2:"sang", v3:"sung", ar:"يغني"},
  {v1:"drive", v2:"drove", v3:"driven", ar:"يقود"},
  {v1:"read", v2:"read", v3:"read", ar:"يقرأ"},
  {v1:"sleep", v2:"slept", v3:"slept", ar:"ينام"},
  {v1:"sit", v2:"sat", v3:"sat", ar:"يجلس"},
  {v1:"stand", v2:"stood", v3:"stood", ar:"يقف"},
  {v1:"lose", v2:"lost", v3:"lost", ar:"يخسر"},
  {v1:"feel", v2:"felt", v3:"felt", ar:"يشعر"},
  {v1:"meet", v2:"met", v3:"met", ar:"يلتقي"},
  {v1:"become", v2:"became", v3:"become", ar:"يصبح"},
  {v1:"begin", v2:"began", v3:"begun", ar:"يبدأ"},
  {v1:"leave", v2:"left", v3:"left", ar:"يغادر"},
  {v1:"pass", v2:"passed", v3:"passed", ar:"يمر"},
  {v1:"show", v2:"showed", v3:"shown", ar:"يعرض"},
  {v1:"hear", v2:"heard", v3:"heard", ar:"يسمع"},
  {v1:"hold", v2:"held", v3:"held", ar:"يحمل"},
  {v1:"keep", v2:"kept", v3:"kept", ar:"يحفظ"},
  {v1:"send", v2:"sent", v3:"sent", ar:"يرسل"},
  {v1:"build", v2:"built", v3:"built", ar:"يبني"},
  {v1:"spend", v2:"spent", v3:"spent", ar:"ينفق"},
  {v1:"turn", v2:"turned", v3:"turned", ar:"يدور"},
  {v1:"win", v2:"won", v3:"won", ar:"يفوز"},
  {v1:"break", v2:"broke", v3:"broken", ar:"يكسر"},
  {v1:"choose", v2:"chose", v3:"chosen", ar:"يختار"},
  {v1:"fall", v2:"fell", v3:"fallen", ar:"يسقط"},
  {v1:"fly", v2:"flew", v3:"flown", ar:"يطير"},
  {v1:"forget", v2:"forgot", v3:"forgotten", ar:"ينسى"},
  {v1:"grow", v2:"grew", v3:"grown", ar:"ينمو"},
  {v1:"hide", v2:"hid", v3:"hidden", ar:"يخبئ"},
  {v1:"ride", v2:"rode", v3:"ridden", ar:"يركب"},
  {v1:"rise", v2:"rose", v3:"risen", ar:"يرتفع"},
  {v1:"shake", v2:"shook", v3:"shaken", ar:"يرجّ"},
  {v1:"wear", v2:"wore", v3:"worn", ar:"يرتدي"}
];

/* ---------- نصائح للمتعلم ---------- */
const TIPS = [
  {en:"Speak from day one. Don't fear mistakes — every mistake is a step.", ar:"تحدث من اليوم الأول. لا تخشَ الأخطاء — كل خطأ خطوة نحو التقدم."},
  {en:"Review for 15 minutes daily. Short, daily practice beats long, rare sessions.", ar:"راجع لمدة 15 دقيقة يومياً. الممارسة اليومية القصيرة أفضل من الجلسات الطويلة النادرة."},
  {en:"Listen, repeat, and record yourself. Your ear learns faster than your eye.", ar:"استمع، ردد، وسجل نفسك. أذنك تتعلم أسرع من عينيك."},
  {en:"Save the phrases you love with the star, then review them in My Stars.", ar:"احفظ العبارات التي أحببتها بالنجمة، ثم راجعها في «نجماتي»."},
  {en:"Learn in stories. A short story in a tense sticks longer than a rule.", ar:"تعلم عبر القصص. القصة القصيرة في زمن ما تبقى أطول من القاعدة."},
  {en:"Make your own sentences after every rule. Language becomes yours only when you create it.", ar:"اصنع جملتك الخاصة بعد كل قاعدة. اللغة تصبح ملكك عندما تصنعها بنفسك."}
];
