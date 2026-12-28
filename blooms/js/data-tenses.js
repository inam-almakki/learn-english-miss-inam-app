/* ============================================================
   Butterfly Blooms — TENSES DATA (12 tenses: A1 → B2)
   كل زمن: القاعدة العامة (عربي)، الكلمات الدالة، وشرح
   المثبت / النفي / السؤال + الجمل بالإنجليزي والمعنى العربي
   ***word*** => خط ذهبي تحت الكلمة (كلمات الزمن الأساسية)
   ============================================================ */

const TENSES = [
{
  id: "present-simple", icon: "☀️", en: "Simple Present", ar: "المضارع البسيط",
  pattern: [["p-subj","Subject"], ["p-verb","+ verb (s / es)"]],
  rule: "المضارع البسيط يصف العادات، والحقائق الثابتة، والحقائق العامة. نتحدث عن شيء يحدث بشكل متكرر أو دائم، مثل الروتين اليومي.",
  markers: [
    {en:"every day", ar:"كل يوم"}, {en:"always", ar:"دائماً"}, {en:"usually", ar:"عادة"},
    {en:"often", ar:"كثيراً"}, {en:"sometimes", ar:"أحياناً"}, {en:"never", ar:"أبداً"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: نستخدم الفعل الأصلي كما هو. إذا كان الفاعل ضميراً مفرداً (he / she / it) نضيف (s) أو (es) إلى نهاية الفعل.",
    sentences: [
      {en:"***I work*** in a hospital.", ar:"أنا أعمل في مستشفى."},
      {en:"***She plays*** football every day.", ar:"هي تلعب كرة القدم كل يوم."},
      {en:"***He reads*** a book every night.", ar:"هو يقرأ كتاباً كل ليلة."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: نستخدم (do not / doesn't) ثم الفعل الأصلي بدون (s). do not مع الضمائر الجمع و I/you، و doesn't مع he/she/it.",
    sentences: [
      {en:"***I do not work*** on Sundays.", ar:"أنا لا أعمل يوم الأحد."},
      {en:"***He does not play*** football.", ar:"هو لا يلعب كرة القدم."},
      {en:"***She does not read*** that book.", ar:"هي لا تقرأ ذلك الكتاب."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Do / Does) ثم الفاعل ثم الفعل الأصلي بدون (s). Does نستخدمه مع he/she/it.",
    sentences: [
      {en:"***Do*** you ***work*** here?", ar:"هل أنت تعمل هنا؟"},
      {en:"***Does*** she ***play*** football?", ar:"هل هي تلعب كرة القدم؟"},
      {en:"***Do*** they ***go*** to school?", ar:"هل هم يذهبون إلى المدرسة؟"}
    ]
  },
  story: [
    {en:"Every morning, I ***wake up*** early.", ar:"كل صباح، أستيقظ مبكراً."},
    {en:"I ***drink*** a cup of coffee and ***read*** the news.", ar:"أشرب فنجان قهوة وأقرأ الأخبار."},
    {en:"She ***walks*** to school with her friends.", ar:"هي تمشي إلى المدرسة مع أصدقائها."},
    {en:"They ***love*** the sunny weather.", ar:"هم يحبّون الطقس المشمس."}
  ]
},
{
  id: "present-continuous", icon: "🏃", en: "Present Continuous", ar: "المضارع المستمر",
  pattern: [["p-subj","Subject"], ["p-aux","am / is / are"], ["p-verb","+ verb-ing"]],
  rule: "المضارع المستمر يصف الفعل الذي يجري الآن، أو في هذه اللحظة بالذات. يركز على الحدث القائم أثناء الكلام.",
  markers: [
    {en:"now", ar:"الآن"}, {en:"right now", ar:"الآن بالضبط"},
    {en:"look!", ar:"انظر!"}, {en:"listen!", ar:"استمع!"}, {en:"at the moment", ar:"في هذه اللحظة"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: (am / is / are) + الفعل + ing. نختار am مع I، و is مع he/she/it، و are مع الجمع و you.",
    sentences: [
      {en:"***I am reading*** a book now.", ar:"أنا أقرأ كتاباً الآن."},
      {en:"***They are playing*** in the park.", ar:"هم يلعبون في الحديقة."},
      {en:"***She is cooking*** dinner.", ar:"هي تطبخ العشاء."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: (am / is / are + not) ثم الفعل + ing. نضع not بعد الفعل المساعد مباشرة.",
    sentences: [
      {en:"***I am not reading*** now.", ar:"أنا لا أقرأ الآن."},
      {en:"***She is not cooking*** dinner.", ar:"هي لا تطبخ العشاء."},
      {en:"***They are not playing*** outside.", ar:"هم لا يلعبون خارجاً."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Am / Is / Are) ثم الفاعل ثم الفعل + ing.",
    sentences: [
      {en:"***Are*** you ***reading*** a book?", ar:"هل أنت تقرأ كتاباً؟"},
      {en:"***Is*** she ***cooking*** dinner?", ar:"هل هي تطبخ العشاء؟"},
      {en:"***Are*** they ***playing*** in the park?", ar:"هل هم يلعبون في الحديقة؟"}
    ]
  },
  story: [
    {en:"Look! The children ***are running*** in the garden.", ar:"انظر! الأطفال يركضون في الحديقة."},
    {en:"The bird ***is flying*** above the trees.", ar:"الطائر يحلق فوق الأشجار."},
    {en:"We ***are watching*** a beautiful sunset.", ar:"نحن نشاهد غروباً جميلاً."},
    {en:"It ***is getting*** dark now.", ar:"الجو يزداد ظلاماً الآن."}
  ]
},
{
  id: "present-perfect", icon: "✅", en: "Present Perfect", ar: "المضارع التام",
  pattern: [["p-subj","Subject"], ["p-aux","have / has"], ["p-verb","+ past participle"]],
  rule: "المضارع التام يصف الفعل الذي حدث في الماضي، وما زالت نتائجه أو أثره قائماً حتى الآن. يربط الماضي بالحاضر.",
  markers: [
    {en:"already", ar:"بالفعل"}, {en:"yet", ar:"بعد"}, {en:"just", ar:"للتو"},
    {en:"ever", ar:"مرة ما"}, {en:"never", ar:"أبداً"}, {en:"since", ar:"منذ"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: (have / has) + التصريف الثالث (V3). have مع الجمع و I/you، و has مع he/she/it.",
    sentences: [
      {en:"***I have finished*** my homework.", ar:"لقد أنهيت واجبي."},
      {en:"***She has visited*** Paris twice.", ar:"هي زارت باريس مرتين."},
      {en:"***We have cleaned*** the house.", ar:"لقد نظفنا البيت."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: (have / has + not) ثم التصريف الثالث (V3).",
    sentences: [
      {en:"***I have not finished*** my homework yet.", ar:"لم أنهِ واجبي بعد."},
      {en:"***He has not visited*** Paris.", ar:"هو لم يزرِ باريس."},
      {en:"***They have not cleaned*** the room.", ar:"هم لم ينظفوا الغرفة."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Have / Has) ثم الفاعل ثم التصريف الثالث (V3).",
    sentences: [
      {en:"***Have*** you ***finished*** your homework?", ar:"هل أنهيت واجبتك؟"},
      {en:"***Has*** she ***visited*** Paris?", ar:"هل هي زارت باريس؟"},
      {en:"***Have*** they ***cleaned*** the room?", ar:"هل هم نظفوا الغرفة؟"}
    ]
  },
  story: [
    {en:"I ***have learned*** a lot this year.", ar:"لقد تعلّمت الكثير هذا العام."},
    {en:"She ***has baked*** three cakes already.", ar:"هي خبزت ثلاث كعكات بالفعل."},
    {en:"We ***have cleaned*** the whole house.", ar:"لقد نظفنا البيت كله."},
    {en:"Now we ***have finished*** everything.", ar:"الآن لقد أنهينا كل شيء."}
  ]
},
{
  id: "present-perfect-continuous", icon: "💧", en: "Present Perfect Continuous", ar: "المضارع التام المستمر",
  pattern: [["p-subj","Subject"], ["p-aux","have / has been"], ["p-verb","+ verb-ing"]],
  rule: "المضارع التام المستمر يصف الفعل الذي بدأ في الماضي وما زال مستمراً حتى الآن، ويركز على مدة استمرار الفعل.",
  markers: [
    {en:"since", ar:"منذ"}, {en:"for", ar:"لمدة"}, {en:"all day", ar:"طوال اليوم"},
    {en:"recently", ar:"مؤخراً"}, {en:"lately", ar:"في الآونة الأخيرة"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: (have / has been) + الفعل + ing.",
    sentences: [
      {en:"***I have been studying*** for two hours.", ar:"لقد كنت أدرس لمدة ساعتين."},
      {en:"***They have been waiting*** for the bus.", ar:"هم كانوا ينتظرون الحافلة."},
      {en:"***She has been writing*** letters.", ar:"هي كانت تكتب رسائل."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: (have / has not been) + الفعل + ing.",
    sentences: [
      {en:"***I have not been studying*** for long.", ar:"لم أكن أدرس منذ وقت طويل."},
      {en:"***He has not been waiting*** long.", ar:"هو لم يكن ينتظر طويلاً."},
      {en:"***They have not been working*** today.", ar:"هم لم يكونوا يعملون اليوم."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Have / Has) ثم الفاعل ثم been + الفعل + ing.",
    sentences: [
      {en:"***Have*** you ***been studying*** long?", ar:"هل أنت تدرس منذ وقت طويل؟"},
      {en:"***Have*** they ***been waiting*** long?", ar:"هل هم ينتظرون منذ وقت طويل؟"},
      {en:"***Has*** she ***been writing*** letters?", ar:"هل هي تكتب رسائل؟"}
    ]
  },
  story: [
    {en:"We ***have been walking*** for an hour.", ar:"لقد كنا نمشي منذ ساعة."},
    {en:"The baby ***has been crying*** since morning.", ar:"الطفل كان يبكي منذ الصباح."},
    {en:"I ***have been writing*** letters all day.", ar:"لقد كنت أكتب رسائل طوال اليوم."},
    {en:"Now we ***have been sitting*** here for hours.", ar:"الآن لقد كنا نجلس هنا لساعات."}
  ]
},
{
  id: "past-simple", icon: "🕰️", en: "Simple Past", ar: "الماضي البسيط",
  pattern: [["p-subj","Subject"], ["p-verb","+ verb-ed / V2"]],
  rule: "الماضي البسيط يصف الفعل الذي بدأ وانتهى في وقت محدد في الماضي. الحدث مغلق ومكتمل.",
  markers: [
    {en:"yesterday", ar:"أمس"}, {en:"last night", ar:"الليلة الماضية"},
    {en:"last week", ar:"الأسبوع الماضي"}, {en:"... ago", ar:"... مضى"},
    {en:"in 2020", ar:"في عام 2020"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: نضيف (ed) إلى الفعل، أو نستخدم التصريف الثاني (V2) للأفعال الشاذة.",
    sentences: [
      {en:"***I visited*** my uncle yesterday.", ar:"زرت عمي أمس."},
      {en:"***She studied*** English last night.", ar:"هي درست الإنجليزية الليلة الماضية."},
      {en:"***We played*** football yesterday.", ar:"لعبنا كرة القدم أمس."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: نستخدم (did not / didn't) ثم الفعل الأصلي بدون أي تغيير.",
    sentences: [
      {en:"***I did not visit*** my uncle.", ar:"لم أزر عمي."},
      {en:"***She did not study*** English.", ar:"هي لم تدرس الإنجليزية."},
      {en:"***They did not play*** football.", ar:"هم لم يلعبوا كرة القدم."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Did) ثم الفاعل ثم الفعل الأصلي بدون تغيير.",
    sentences: [
      {en:"***Did*** you ***visit*** your uncle?", ar:"هل زرت عمك؟"},
      {en:"***Did*** she ***study*** English?", ar:"هل هي درست الإنجليزية؟"},
      {en:"***Did*** they ***play*** football?", ar:"هل هم لعبوا كرة القدم؟"}
    ]
  },
  story: [
    {en:"Last summer, I ***traveled*** to Egypt.", ar:"الصيف الماضي، سافرت إلى مصر."},
    {en:"I ***visited*** the pyramids and ***took*** many photos.", ar:"زرت الأهرامات وأخذت صوراً كثيرة."},
    {en:"My friends ***came*** with me.", ar:"أصدقاؤني جاءوا معي."},
    {en:"We ***had*** a wonderful time.", ar:"قضينا وقتاً رائعاً."}
  ]
},
{
  id: "past-continuous", icon: "🌧️", en: "Past Continuous", ar: "الماضي المستمر",
  pattern: [["p-subj","Subject"], ["p-aux","was / were"], ["p-verb","+ verb-ing"]],
  rule: "الماضي المستمر يصف الفعل الذي كان مستمراً في وقت معين في الماضي، وغالباً نقارنه بفعل آخر في نفس الزمن.",
  markers: [
    {en:"at 5 o'clock", ar:"في الساعة الخامسة"}, {en:"when", ar:"عندما"},
    {en:"while", ar:"بينما"}, {en:"at that time", ar:"في ذلك الوقت"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: (was / were) + الفعل + ing. was مع I/he/she/it، و were مع الجمع و you.",
    sentences: [
      {en:"***I was reading*** when he arrived.", ar:"كنت أقرأ عندما وصل."},
      {en:"***They were playing*** outside.", ar:"كانوا يلعبون خارجاً."},
      {en:"***She was cooking*** when I called.", ar:"كانت تطبخ عندما ناديتها."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: (was / were + not) ثم الفعل + ing.",
    sentences: [
      {en:"***I was not reading*** at that time.", ar:"لم أكن أقرأ في ذلك الوقت."},
      {en:"***They were not playing*** outside.", ar:"لم يكونوا يلعبون خارجاً."},
      {en:"***She was not cooking*** then.", ar:"هي لم تكن تطبخ حينها."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Was / Were) ثم الفاعل ثم الفعل + ing.",
    sentences: [
      {en:"***Were*** you ***reading*** when he arrived?", ar:"هل كنت تقرأ عندما وصل؟"},
      {en:"***Were*** they ***playing*** outside?", ar:"هل كانوا يلعبون خارجاً؟"},
      {en:"***Was*** she ***cooking*** when you called?", ar:"هل كانت تطبخ عندما ناديتها؟"}
    ]
  },
  story: [
    {en:"It ***was raining*** when I left home.", ar:"كان المطر يهطل عندما غادرت البيت."},
    {en:"I ***was walking*** to the station when I saw a friend.", ar:"كنت أمشي إلى المحطة عندما رأيت صديقاً."},
    {en:"She ***was carrying*** a big bag.", ar:"كانت تحمل حقيبة كبيرة."},
    {en:"We ***were talking*** and laughing together.", ar:"كنا نتحدث ونضحك معاً."}
  ]
},
{
  id: "past-perfect", icon: "📜", en: "Past Perfect", ar: "الماضي التام",
  pattern: [["p-subj","Subject"], ["p-aux","had"], ["p-verb","+ past participle"]],
  rule: "الماضي التام يصف الفعل الذي انتهى قبل فعل آخر في الماضي. نستخدمه للتعبير عن «السابق على الماضي».",
  markers: [
    {en:"before", ar:"قبل"}, {en:"after", ar:"بعد"}, {en:"when", ar:"عندما"},
    {en:"by the time", ar:"بحلول الوقت الذي"}, {en:"already", ar:"بالفعل"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: (had) + التصريف الثالث (V3). لا نستخدم has/have أبداً في هذا الزمن.",
    sentences: [
      {en:"***I had finished*** my homework before dinner.", ar:"كنت قد أنهيت واجبي قبل العشاء."},
      {en:"***She had left*** before I arrived.", ar:"هي كانت قد غادرت قبل أن أصل."},
      {en:"***They had eaten*** before the film started.", ar:"هم كانوا قد تناولوا الطعام قبل بدء الفيلم."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: (had not / hadn't) ثم التصريف الثالث (V3).",
    sentences: [
      {en:"***I had not finished*** before dinner.", ar:"لم أكن قد أنهيت قبل العشاء."},
      {en:"***She had not left*** yet.", ar:"هي لم تكن قد غادرت بعد."},
      {en:"***They had not eaten*** anything.", ar:"هم لم يكونوا قد تناولوا أي شيء."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Had) ثم الفاعل ثم التصريف الثالث (V3).",
    sentences: [
      {en:"***Had*** you ***finished*** before dinner?", ar:"هل كنت قد أنهيت قبل العشاء؟"},
      {en:"***Had*** she ***left*** before you arrived?", ar:"هل كانت قد غادرت قبل أن تصل؟"},
      {en:"***Had*** they ***eaten*** before the film?", ar:"هل كانوا قد تناولوا الطعام قبل الفيلم؟"}
    ]
  },
  story: [
    {en:"When I arrived, the film ***had already started***.", ar:"عندما وصلت، كان الفيلم قد بدأ بالفعل."},
    {en:"My friend ***had ordered*** the tickets.", ar:"صديقي كان قد طلب التذاكر."},
    {en:"We ***had eaten*** dinner quickly.", ar:"كنا قد تناولنا العشاء بسرعة."},
    {en:"So we ***had sat*** down and enjoyed the film.", ar:"فجلسنا واستمتعنا بالفيلم."}
  ]
},
{
  id: "past-perfect-continuous", icon: "🌫️", en: "Past Perfect Continuous", ar: "الماضي التام المستمر",
  pattern: [["p-subj","Subject"], ["p-aux","had been"], ["p-verb","+ verb-ing"]],
  rule: "الماضي التام المستمر يصف الفعل الذي كان مستمراً لفترة من الزمن قبل أن يحدث فعل آخر في الماضي.",
  markers: [
    {en:"for", ar:"لمدة"}, {en:"since", ar:"منذ"}, {en:"all morning", ar:"طوال الصباح"},
    {en:"before", ar:"قبل"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: (had been) + الفعل + ing.",
    sentences: [
      {en:"***It had been raining*** for hours.", ar:"كان المطر يهطل لساعات."},
      {en:"***He had been working*** all day.", ar:"هو كان يعمل طوال اليوم."},
      {en:"***She had been studying*** for two hours.", ar:"هي كانت تدرس لمدة ساعتين."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: (had not been) + الفعل + ing.",
    sentences: [
      {en:"***It had not been raining*** for long.", ar:"لم يكن المطر يهطل منذ وقت طويل."},
      {en:"***He had not been working*** all day.", ar:"هو لم يكن يعمل طوال اليوم."},
      {en:"***She had not been studying*** long.", ar:"هي لم تكن تدرس منذ وقت طويل."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Had) ثم الفاعل ثم been + الفعل + ing.",
    sentences: [
      {en:"***Had*** it ***been raining*** for hours?", ar:"هل كان المطر يهطل لساعات؟"},
      {en:"***Had*** he ***been working*** all day?", ar:"هل كان يعمل طوال اليوم؟"},
      {en:"***Had*** she ***been studying*** long?", ar:"هل كانت تدرس منذ وقت طويل؟"}
    ]
  },
  story: [
    {en:"My friend felt tired.", ar:"شعر صديقي بالتعب."},
    {en:"She ***had been running*** for ten kilometers.", ar:"كانت قد ركضت لمسافة عشرة كيلومترات."},
    {en:"The ground was wet because it ***had been raining***.", ar:"كانت الأرض مبللة لأن المطر كان قد هطل."},
    {en:"We ***had been waiting*** for the bus for ages.", ar:"كنا قد انتظرنا الحافلة منذ زمن طويل."}
  ]
},
{
  id: "future-will", icon: "🌙", en: "Future with Will", ar: "المستقبل بـ Will",
  pattern: [["p-subj","Subject"], ["p-aux","will"], ["p-verb","+ verb"]],
  rule: "المستقبل بـ will يصف الأفعال التي ستحدث في المستقبل. نستخدمه للوعود، والقرارات الفورية، والتوقعات، والعروض.",
  markers: [
    {en:"tomorrow", ar:"غداً"}, {en:"next week", ar:"الأسبوع القادم"},
    {en:"in the future", ar:"في المستقبل"}, {en:"soon", ar:"قريباً"}, {en:"in an hour", ar:"بعد ساعة"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: (will) + الفعل الأصلي بدون أي تغيير.",
    sentences: [
      {en:"***I will call*** you tomorrow.", ar:"سأتصل بك غداً."},
      {en:"***She will arrive*** at five o'clock.", ar:"هي ستصل في الساعة الخامسة."},
      {en:"***We will visit*** them next week.", ar:"سنزورهم الأسبوع القادم."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: (will not / won't) ثم الفعل الأصلي.",
    sentences: [
      {en:"***I will not call*** you tomorrow.", ar:"لن أتصل بك غداً."},
      {en:"***She will not arrive*** late.", ar:"هي لن تصل متأخرة."},
      {en:"***They will not come***.", ar:"هم لن يأتوا."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Will) ثم الفاعل ثم الفعل الأصلي.",
    sentences: [
      {en:"***Will*** you ***call*** me tomorrow?", ar:"هل ستتصل بي غداً؟"},
      {en:"***Will*** she ***arrive*** at five?", ar:"هل ستصل في الساعة الخامسة؟"},
      {en:"***Will*** they ***come*** with us?", ar:"هل سيأتون معنا؟"}
    ]
  },
  story: [
    {en:"This weekend, I ***will visit*** my grandmother.", ar:"هذا الأسبوع، سنزور جدتي."},
    {en:"She ***will bake*** my favorite cake.", ar:"هي ستخبز كعكتي المفضلة."},
    {en:"We ***will walk*** in the garden.", ar:"سنمشي في الحديقة."},
    {en:"I know we ***will have*** fun.", ar:"أعلم أننا سنستمتع."}
  ]
},
{
  id: "future-going-to", icon: "🗺️", en: "Future with Be Going To", ar: "المستقبل بـ Going to",
  pattern: [["p-subj","Subject"], ["p-aux","am / is / are going to"], ["p-verb","+ verb"]],
  rule: "المستقبل بـ going to يصف الخطط والأهداف التي تقررناها مسبقاً، أي ما ننوي فعله في المستقبل.",
  markers: [
    {en:"tomorrow", ar:"غداً"}, {en:"next month", ar:"الشهر القادم"},
    {en:"tonight", ar:"الليلة"}, {en:"later", ar:"لاحقاً"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: (am / is / are going to) ثم الفعل الأصلي.",
    sentences: [
      {en:"***I am going to study*** tonight.", ar:"سأدرس الليلة."},
      {en:"***They are going to travel*** next month.", ar:"هم سيسافرون الشهر القادم."},
      {en:"***She is going to buy*** a new car.", ar:"هي ستشتري سيارة جديدة."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: (am / is / are not going to) ثم الفعل الأصلي.",
    sentences: [
      {en:"***I am not going to study*** tonight.", ar:"لن أدرس الليلة."},
      {en:"***They are not going to travel***.", ar:"هم لن يسافروا."},
      {en:"***She is not going to buy*** a car.", ar:"هي لن تشتري سيارة."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Am / Is / Are) ثم الفاعل ثم going to + الفعل.",
    sentences: [
      {en:"***Are*** you ***going to study*** tonight?", ar:"هل ستدرس الليلة؟"},
      {en:"***Are*** they ***going to travel***?", ar:"هل سيسافرون؟"},
      {en:"***Is*** she ***going to buy*** a car?", ar:"هل ستشتري سيارة؟"}
    ]
  },
  story: [
    {en:"Look at the map! We ***are going to visit*** five cities.", ar:"انظر إلى الخريطة! سنزور خمس مدن."},
    {en:"Sam ***is going to drive*** the car.", ar:"سام سيقود السيارة."},
    {en:"I ***am going to take*** photos.", ar:"سألتقط الصور."},
    {en:"We ***are going to have*** an amazing trip.", ar:"سيكون لدينا رحلة رائعة."}
  ]
},
{
  id: "future-continuous", icon: "🕐", en: "Future Continuous", ar: "المستقبل المستمر",
  pattern: [["p-subj","Subject"], ["p-aux","will be"], ["p-verb","+ verb-ing"]],
  rule: "المستقبل المستمر يصف الفعل الذي سيكون مستمراً في وقت معين في المستقبل. يركز على الحدث أثناء حدوثه مستقبلاً.",
  markers: [
    {en:"at 8 o'clock", ar:"في الساعة الثامنة"}, {en:"tomorrow", ar:"غداً"},
    {en:"at noon", ar:"عند الظهر"}, {en:"this time tomorrow", ar:"هذا الوقت غداً"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: (will be) + الفعل + ing.",
    sentences: [
      {en:"At eight, I ***will be eating*** dinner.", ar:"في الساعة الثامنة، سأكون آكلاً العشاء."},
      {en:"***They will be playing*** football.", ar:"هم سيكونون يلعبون كرة القدم."},
      {en:"***I will be working*** at noon.", ar:"سأكون أعمل عند الظهر."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: (will not be) + الفعل + ing.",
    sentences: [
      {en:"***I will not be eating*** at eight.", ar:"لن أكون آكلاً في الثامنة."},
      {en:"***They will not be playing*** football.", ar:"هم لن يكونوا يلعبون كرة القدم."},
      {en:"***She will not be working*** then.", ar:"هي لن تكون تعمل حينها."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Will) ثم الفاعل ثم be + الفعل + ing.",
    sentences: [
      {en:"***Will*** you ***be eating*** at eight?", ar:"هل ستكون آكلاً في الثامنة؟"},
      {en:"***Will*** they ***be playing*** football?", ar:"هل سيكونون يلعبون كرة القدم؟"},
      {en:"***Will*** she ***be working*** at noon?", ar:"هل ستكون تعمل عند الظهر؟"}
    ]
  },
  story: [
    {en:"Tomorrow at noon, we ***will be flying*** to London.", ar:"غداً عند الظهر، سنكون طائرين إلى لندن."},
    {en:"At three o'clock, I ***will be sitting*** in a café.", ar:"في الساعة الثالثة، سأكون جالساً في مقهى."},
    {en:"My friend ***will be reading*** a book.", ar:"صديقي سيكون يقرأ كتاباً."},
    {en:"We ***will be enjoying*** our trip.", ar:"سنكون مستمتعين برحلتنا."}
  ]
},
{
  id: "future-perfect", icon: "🎓", en: "Future Perfect", ar: "المستقبل التام",
  pattern: [["p-subj","Subject"], ["p-aux","will have"], ["p-verb","+ past participle"]],
  rule: "المستقبل التام يصف الفعل الذي سيكون قد انتهى قبل وقت معين في المستقبل. يركز على اكتمال الفعل قبل موعد مستقبلي.",
  markers: [
    {en:"by 5 o'clock", ar:"بحلول الساعة الخامسة"}, {en:"by tomorrow", ar:"بحلول الغد"},
    {en:"by next year", ar:"بحلول العام القادم"}, {en:"by the time", ar:"بحلول الوقت الذي"}
  ],
  aff: {
    ruleAr: "قاعدة المثبت: (will have) + التصريف الثالث (V3).",
    sentences: [
      {en:"By five, I ***will have finished***.", ar:"بحلول الخامسة، سأكون قد أنهيت."},
      {en:"***They will have arrived*** by noon.", ar:"هم سيكونون قد وصلوا بحلول الظهر."},
      {en:"***She will have graduated*** next year.", ar:"هي ستكون قد تخرجت العام القادم."}
    ]
  },
  neg: {
    ruleAr: "قاعدة النفي: (will not have) + التصريف الثالث (V3).",
    sentences: [
      {en:"***I will not have finished*** by five.", ar:"لن أكون قد أنهيت بحلول الخامسة."},
      {en:"***They will not have arrived*** by noon.", ar:"هم لن يكونوا قد وصلوا بحلول الظهر."},
      {en:"***She will not have graduated*** yet.", ar:"هي لن تكون قد تخرجت بعد."}
    ]
  },
  q: {
    ruleAr: "قاعدة السؤال: نبدأ بـ (Will) ثم الفاعل ثم have + التصريف الثالث (V3).",
    sentences: [
      {en:"***Will*** you ***have finished*** by five?", ar:"هل ستكون قد أنهيت بحلول الخامسة؟"},
      {en:"***Will*** they ***have arrived*** by noon?", ar:"هل سيكونون قد وصلوا بحلول الظهر؟"},
      {en:"***Will*** she ***have graduated*** next year?", ar:"هل ستكون قد تخرجت العام القادم؟"}
    ]
  },
  story: [
    {en:"By next year, I ***will have finished*** university.", ar:"بحلول العام القادم، سأكون قد أنهيت الجامعة."},
    {en:"By then, I ***will have learned*** many skills.", ar:"بحلول ذلك الوقت، سأكون قد تعلّمت مهارات كثيرة."},
    {en:"My friends ***will have started*** their jobs.", ar:"أصدقائي سيكونون قد بدأوا وظائفهم."},
    {en:"We ***will have achieved*** our dreams.", ar:"سنكون قد حققنا أحلامنا."}
  ]
}
];
