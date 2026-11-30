export type StaticFallbackLang = "ru" | "en" | "hi" | "pt" | "es";
export type StaticFallbackCategory = "desire" | "passion" | "hard";
export type StaticFallbackGender = "male" | "female";

type StaticFallbackSet = {
  solo: {
    common: string[];
    male: string[];
    female: string[];
  };
  together: string[];
};

export const STATIC_TASK_FALLBACKS: Record<
  StaticFallbackLang,
  Record<StaticFallbackCategory, StaticFallbackSet>
> = {
  ru: {
    desire: {
      solo: {
        common: [
          "Наедине с партнёром расстегни на нём одежду по одной вещи, задерживаясь на каждом открывшемся участке кожи, а потом поцелуй его.",
          "Снимай одежду не спеша и дай партнёру рассмотреть тебя. Когда он приблизится, потянись к нему для долгого поцелуя.",
          "Расстегни рубашку партнёра, оставив её на плечах; поцелуй шею и грудь, затем проведи ладонью по боку и бёдрам.",
          "Сделай партнёру медленный массаж спины и поясницы, постепенно перенеси руки на бёдра и задержись у интимных мест.",
          "Попроси партнёра медленно повернуться перед тобой. Рассмотри его обнажённое тело и проведи пальцами от плеч до талии.",
          "Поцелуй партнёра глубоко, потом медленно спускайся поцелуями от шеи к груди и животу. Остановись у линии белья и задержи на ней ладонь.",
          "Сделай откровенное эротическое фото обнажённого тела и отправь партнёру в личную переписку. Пусть это будет прямой кадр, а не только намёк.",
        ],
        male: [
          "Попроси партнёршу лечь на спину, медленно сними с неё трусы и полюбуйся телом. Нежно коснись кожи вокруг вульвы, не вводя пальцы и не переходя к сексу.",
          "Пусть партнёрша раздвинет ноги и встретит твой взгляд; проведи ладонью по её бёдрам и осторожно коснись клитора снаружи, оставив всё на уровне прелюдии.",
        ],
        female: [
          "Попроси партнёра лечь на спину, медленно сними с него бельё и полюбуйся телом. Проведи ладонью по коже вокруг его члена, не переходя к сексу.",
          "Пусть партнёр раздвинет ноги и встретит твой взгляд; коснись его тела между бёдер и на секунду задержи ладонь, сохраняя это игривой прелюдией.",
          "Надень свободную футболку на голое тело, без белья. Делай обычное дело рядом с партнёром, будто не замечаешь его взгляда; наклонись перед ним за вещью и медленно выпрямись.",
        ],
      },
      together: [
        "Вместе расстегните одежду друг на друге по одной вещи, после каждой ненадолго останавливаясь, чтобы рассмотреть открывшуюся кожу.",
        "Вместе снимите бельё и несколько минут любуйтесь друг другом; проведите ладонями по плечам, груди, животу и бёдрам, не торопясь дальше.",
        "Поцелуйтесь и помогите друг другу раздеться. После каждой снятой вещи задержитесь взглядом на открывшемся участке кожи.",
        "Вместе устройтесь удобно: пока один из вас лежит, другой делает чувственный массаж спины, поясницы и бёдер, постепенно приближаясь к интимным местам; затем поменяйтесь.",
        "Поцелуйтесь глубоко, затем медленно расстегните друг на друге одежду и целуйте шею, грудь и живот, останавливаясь у белья.",
        "Если обоим хочется, обменяйтесь личными фото обнажённого тела; отправьте их только друг другу и добавьте короткую фразу о том, что вас заводит.",
        "Сделайте друг другу по откровенному эротическому фото обнажённого тела и отправьте их в личную переписку — без намёков и посторонних зрителей.",
        "Вместе запишите короткое интимное видео, как один из вас медленно раздевается и любуется собой для партнёра; оставьте запись только между вами.",
        "Вместе примите душ без секса: намыльте друг другу плечи, спину и бёдра, задержитесь на тёплых прикосновениях и закончите поцелуем.",
      ],
    },
    passion: {
      solo: {
        common: [
          "Выбери позу на боку и веди с партнёром медленный проникающий секс, меняя ритм и оставаясь близко.",
          "В душе прижми партнёра к себе и начни проникающий секс под тёплой водой; чередуй медленные движения с короткими паузами.",
          "Встань за партнёром перед зеркалом и начни проникающий секс; следи за отражением и веди красивый, неторопливый ритм.",
          "Начни с настоящего массажа плеч, спины и бёдер партнёра, затем плавно перейди к проникающему сексу.",
          "Предложи партнёру выбрать удобную позу и веди проникающий секс медленно, задерживаясь, чтобы почувствовать каждое движение.",
          "Если обоим хочется, сделай несколько интимных фото обнажённого тела партнёра для вашей личной переписки; не пересылай их и не публикуй.",
        ],
        male: [
          "Проведи кубиком льда по груди, животу и внутренней стороне бёдер партнёрши, затем выполни куннилингус, лаская языком её клитор.",
          "Надень на партнёршу съедобное бельё, снимай его медленно губами и закончи кунилингусом, лаская её клитор языком.",
        ],
        female: [
          "Проведи кубиком льда по груди, животу и внутренней стороне бёдер партнёра, затем сделай ему минет, лаская пенис ртом.",
          "Надень на партнёра съедобное бельё, снимай его медленно губами и закончи минетом, внимательно следя за его реакцией.",
        ],
      },
      together: [
          "Вместе выберите новую позу для проникающего секса; один задаёт медленный темп, а второй направляет его движением бёдер.",
          "Поставьте зеркало так, чтобы видеть друг друга, и займитесь проникающим сексом сзади, любуясь отражением тел и неторопливым ритмом.",
          "Вместе примите душ, затем займитесь проникающим сексом под тёплой водой; чередуйте близкие поцелуи с медленными движениями.",
          "Вместе начните с массажа плеч, спины и бёдер одного партнёра, затем плавно перейдите к проникающему сексу.",
        "Вместе: мужчина проведёт льдом по груди и бёдрам женщины, затем ласкает её клитор языком; женщина делает ему минет, лаская пенис ртом.",
        "Вместе нанесите сливки на грудь женщины: мужчина медленно снимет их губами и ласкает её клитор языком, а женщина ласкает его пенис ртом.",
        "Вместе наденьте съедобное бельё на женщину: мужчина снимет его губами и выполнит кунилингус, а женщина сделает ему минет.",
        "Если оба хотите, снимите красивое домашнее видео вашего проникающего секса для личной коллекции; оставьте запись только себе и удалите, если кто-то передумает.",
        "Вместе примите позу 69: мужчина ласкает вульву женщины языком, а женщина делает ему минет, лаская пенис ртом.",
      ],
    },
    hard: {
      solo: {
        common: [
          "Веди проникающий секс в жёстком ритме и говори прямо, что делаешь; заранее выберите стоп-слово, которое сразу остановит игру.",
          "Надень партнёру маску на глаза, оставив руки свободными, и начни проникающий секс; меняй темп по его сигналам и остановись по стоп-слову.",
          "Застегни мягкие наручники на запястьях партнёра только спереди и проверь быстрый замок; затем начни проникающий секс, сохраняя стоп-сигнал.",
          "Во время проникающего секса шлёпни партнёра по ягодицам в ритм движений, чередуя с поглаживаниями; продолжай только после ясного «ещё».",
          "Начни проникающий секс медленно, затем ускорь ритм и говори партнёру прямо, что хочешь от него сейчас.",
          "Начни с ощутимого массажа спины и ягодиц, затем перейди к энергичному проникающему сексу, не прерывая прямой грязный разговор.",
        ],
        male: [
          "Прикажи партнёрше встать на колени и сделай ей кунилингус, лаская клитор языком; называй действия прямо и остановись по стоп-слову.",
          "Сделай партнёрше кунилингус с грязными словами, задавая темп голосом; не удерживай её голову и остановись по любому сигналу.",
        ],
        female: [
          "Прикажи партнёру лечь и сделай ему минет с грязными словами, задавая темп голосом; не удерживай его голову и остановись по любому сигналу.",
          "Попроси партнёра сделать тебе оральный секс, лаская языком твою вульву; задавай темп короткими командами и заранее выбери стоп-слово.",
        ],
      },
      together: [
        "Вместе выберите стоп-слово и договоритесь, кто на десять минут задаёт темп проникающего секса; второй может остановить игру одним словом.",
        "Вместе наденьте мягкие наручники на запястья партнёра только спереди, проверьте быстрый замок и начните проникающий секс; остановитесь по сигналу.",
        "Вместе добавьте к проникающему сексу лёгкие шлепки по ягодицам, чередуйте их с поглаживаниями и продолжайте только после ясного «ещё».",
        "Вместе наденьте женщине маску на глаза: мужчина ласкает её клитор языком, а женщина делает ему минет; выберите стоп-слово.",
        "Вместе выберите, кто ведёт энергичный проникающий секс и задаёт ритм короткими командами; заранее договоритесь о стоп-слове и границах.",
        "Если оба хотите, снимите домашнее видео проникающего секса от первого лица для личной коллекции; никому не отправляйте и удалите по просьбе любого из вас.",
        "Вместе начните с ощутимого массажа спины и ягодиц, затем перейдите к проникающему сексу с жёстким ритмом и грязными словами.",
        "Вместе начните проникающий секс медленно, затем постепенно ускоряйте ритм и говорите друг другу прямо, чего хочется.",
      ],
    },
  },
  en: {
    desire: {
      solo: {
        common: [
          "In private, ask your partner to lie back; slowly remove their underwear and admire their naked body, then trace your palm over their stomach and thighs.",
          "Remove your clothes one piece at a time and let your partner watch; finish by moving close for a long kiss and a gentle touch across their shoulders and chest.",
          "Unbutton your partner's shirt without taking it all the way off; kiss their neck, collarbones, and chest, then let your hand travel slowly along their side and thighs.",
          "Give your partner a real massage across their back and lower back, moving down to the hips and inner thighs and lingering around their most sensitive areas.",
          "Ask your partner to stand and turn slowly while you admire their uncovered body; then trace your fingertips from their shoulders to their waist.",
          "Kiss your partner deeply, then follow with slow kisses from their neck to their chest and stomach; stop at the edge of their underwear and leave your hand there.",
          "Take a direct erotic photo of your naked body and send it to your partner in a private chat. Make it an explicit image, not just a hint.",
        ],
        male: [
          "Ask your partner to lie back, slowly remove her underwear, and admire her body; gently touch the skin around her vulva without inserting fingers or moving beyond foreplay.",
          "Invite your partner to open her legs and meet your gaze; trace her thighs and gently touch her clitoris externally, keeping the moment at foreplay.",
        ],
        female: [
          "Ask your partner to lie back, slowly remove his underwear, and admire his body; let your palm travel over the skin around his penis, keeping the moment at foreplay.",
          "Invite your partner to open his legs and meet your gaze; touch his body between the thighs and pause there, keeping the moment playful and intimate.",
          "Wear an oversized T-shirt with nothing underneath. Do something ordinary near him as if you have not noticed his gaze; bend in front of him to pick something up, then straighten slowly.",
        ],
      },
      together: [
          "Together, choose who starts: one of you slowly unbuttons the other's clothes, one piece at a time, while the other watches; then switch and finish with a long kiss.",
        "Take off your underwear together and spend a few minutes admiring each other's naked bodies; let your hands move over shoulders, chest, stomach, and thighs.",
          "Together, one of you lies back while the other slowly removes their underwear and admires their body; then switch, keeping the touch gentle.",
        "Take turns giving each other a sensual massage across the back, lower back, and thighs, letting your hands move closer to intimate areas without starting sex.",
        "Kiss deeply, then slowly unbutton each other's clothes and kiss the neck, chest, and stomach, pausing at the edge of underwear.",
        "If you both want to, exchange private intimate photos of your naked bodies; send them only to each other with one short line about what turns you on.",
        "Take one direct erotic nude photo for each other and send them in your private chat—no hints, no outside audience.",
          "Together, record a short intimate video of one partner slowly undressing for the other; keep it private and only between the two of you.",
        "Take a shower together without having sex: wash each other's shoulders, back, and thighs, linger over warm touches, and finish with a kiss.",
      ],
    },
    passion: {
      solo: {
        common: [
          "Start slow penetrative sex with your partner side by side, changing the rhythm gently and staying close enough to feel their breath.",
          "In the shower, pull your partner close and begin penetrative sex under the warm water; alternate slow movement with brief pauses.",
          "Stand behind your partner in front of a mirror and begin penetrative sex; watch the reflection and keep a beautiful, unhurried rhythm.",
          "Begin with a real massage of your partner's shoulders, back, and thighs, then let it flow into penetrative sex.",
          "Invite your partner to choose a comfortable position and lead slow penetrative sex, pausing to feel each movement.",
          "If your partner wants them too, take a few intimate photos of their naked body for your private collection; never forward or post them.",
        ],
        male: [
          "Trace an ice cube across your partner's chest, stomach, and inner thighs, then perform cunnilingus, gently using your tongue on her clitoris.",
          "Put edible underwear on your partner, remove it slowly with your lips, and finish by giving her cunnilingus while following her response.",
        ],
        female: [
          "Trace an ice cube across your partner's chest, stomach, and inner thighs, then give him oral sex, using your mouth on his penis.",
          "Put edible underwear on your partner, remove it slowly with your lips, and finish with oral sex on his penis, following his response.",
        ],
      },
      together: [
          "Together, have penetrative sex in a position that feels new; one partner sets a slow pace while the other guides it with their hips.",
          "Together, set up a mirror so you can see each other and have penetrative sex from behind, watching your bodies and keeping a slow rhythm.",
          "Together, take a shower, then have penetrative sex under the warm water, mixing close kisses with slow movement.",
          "Together, start with a real shoulder, back, and thigh massage for one partner, then let it lead into penetrative sex.",
        "Together, he traces ice over her chest and thighs, then performs cunnilingus on her vulva; she gives him fellatio, taking his penis into her mouth.",
        "Together, put whipped cream on her chest and stomach; he slowly licks it away and performs cunnilingus on her vulva while she gives him fellatio.",
        "Together, put edible underwear on her; he removes it with his lips and performs cunnilingus on her vulva while she gives him fellatio.",
        "If you both want to, film your penetrative sex in soft light for your private home-video collection; do not share it and delete it if either asks.",
      ],
    },
    hard: {
      solo: {
        common: [
          "Lead penetrative sex at a firm pace and say plainly what you are doing; choose a stop word first, and stop immediately if it is spoken.",
          "Put a blindfold on your partner while keeping their hands free, then begin penetrative sex; change the pace to their signals and stop at the word.",
          "Fasten soft cuffs on your partner's wrists in front and check the quick release; then have penetrative sex while keeping your agreed stop signal in reach.",
          "During penetrative sex, add light spanks in rhythm with your movement, alternating with a palm across the skin; continue only after a clear “more.”",
          "Start penetrative sex slowly, then increase the pace and tell your partner directly what you want.",
          "Start with a firm massage of your partner's back and hips, then move into energetic penetrative sex with direct, dirty talk.",
        ],
        male: [
          "Tell your partner to kneel and perform cunnilingus on her; name your actions directly, and stop immediately if she uses the agreed stop word.",
          "Perform cunnilingus on your partner's clitoris with direct dirty talk and set the pace with your voice; do not hold her head, and stop at any signal.",
        ],
        female: [
          "Tell your partner to lie back and give oral sex to his penis with direct dirty talk; set the pace with your voice and stop at any signal.",
          "Take your partner's penis into your mouth and give him oral sex with short, direct commands; agree on a stop word first and stop at any signal.",
        ],
      },
      together: [
          "Together, choose a stop word and agree who leads the pace of penetrative sex for ten minutes; the other can stop with one word.",
          "Together, fasten soft cuffs on one partner's wrists in front, check the quick release, and have penetrative sex; stop at the agreed signal.",
          "Together, add light spanks during penetrative sex, alternate them with a soothing palm, and continue only after a clear “more.”",
          "Together, blindfold her: he performs cunnilingus on her vulva and she gives him fellatio, stopping at the agreed word.",
          "Together, choose who leads energetic penetrative sex and sets the pace with short commands; agree on limits and a stop word first.",
        "If you both want to, film your penetrative sex from a first-person view for your private home-video collection; never share it and delete it if either asks.",
          "Together, start with a firm massage of the back and hips, then move into penetrative sex with a harder rhythm and direct dirty talk.",
          "Together, take position 69: he performs cunnilingus on her vulva while she gives him fellatio, taking his penis into her mouth.",
      ],
    },
  },
  hi: {
    desire: {
      solo: {
        common: [
          "जब आप अकेले हों, साथी से लेटने को कहें; धीरे-धीरे उनके अंतर्वस्त्र उतारें और उनके नग्न शरीर को निहारें, फिर पेट और जांघों पर हथेली फेरें।",
          "अपने कपड़े एक-एक करके उतारें और साथी को देखने दें; फिर पास आकर लंबा चुंबन दें और उनके कंधों व छाती को हल्के से छुएँ।",
          "साथी की कमीज़ धीरे खोलें, पूरी तरह न उतारें; गर्दन, कॉलरबोन और छाती पर चुंबन दें, फिर हाथ को कमर और जांघों तक ले जाएँ।",
          "साथी की पीठ और कमर की सचमुच मालिश करें, फिर कूल्हों और जांघों के भीतर की ओर बढ़ें और अंतरंग जगह के पास ठहरें।",
          "साथी से धीरे-धीरे घूमने को कहें और उनके खुले शरीर को निहारें; फिर कंधों से कमर तक उंगलियाँ फेरें।",
          "साथी को गहरा चुंबन दें, फिर गर्दन, छाती और पेट पर धीमे चुंबन दें; अंतर्वस्त्र के किनारे पर रुककर हथेली वहीं रखें।",
          "अपने नग्न शरीर की खुली कामुक तस्वीर लें और उसे साथी को निजी चैट में भेजें। तस्वीर साफ़ तौर पर कामुक हो, सिर्फ़ इशारा नहीं।",
        ],
        male: [
          "साथी से पीठ के बल लेटने को कहें, धीरे से उसके अंतर्वस्त्र उतारें और उसके शरीर को निहारें; योनि के बाहरी हिस्से के आसपास कोमल स्पर्श करें, इसे शुरुआती अंतरंगता तक रखें।",
          "साथी से पैर खोलकर आपकी ओर देखने को कहें; उसकी जांघों को सहलाएँ और भगांकुर को बाहर से हल्के से छुएँ, आगे न बढ़ें।",
        ],
        female: [
          "साथी से पीठ के बल लेटने को कहें, धीरे से उसके अंतर्वस्त्र उतारें और उसके शरीर को निहारें; उसके लिंग के आसपास की त्वचा पर हथेली फेरें।",
          "साथी से पैर खोलकर आपकी ओर देखने को कहें; जांघों के बीच उसके शरीर को छुएँ और एक पल ठहरें, इसे चंचल अंतरंगता तक रखें।",
          "बिना अंतर्वस्त्र के नंगी त्वचा पर ढीली कमीज़ पहनें। साथी के पास कोई साधारण काम ऐसे करें जैसे उनकी नज़र पर ध्यान न हो; उनके सामने कुछ उठाने के लिए झुकें और धीरे से सीधे हों।",
        ],
      },
      together: [
        "साथ में तय करें कि कौन शुरू करेगा: एक साथी धीरे-धीरे दूसरे के कपड़े एक-एक करके खोले, दूसरा निहारे; फिर भूमिकाएँ बदलें और लंबा चुंबन साझा करें।",
        "साथ में अंतर्वस्त्र उतारें और एक-दूसरे के नग्न शरीर को कुछ मिनट निहारें; कंधों, छाती, पेट और जांघों पर हथेलियाँ फेरें।",
        "साथ में, एक साथी लेटे और दूसरा धीरे से उसके अंतर्वस्त्र उतारकर उसके शरीर को निहारे; फिर स्पर्श को कोमल रखते हुए भूमिका बदलें।",
        "बारी-बारी से एक-दूसरे की पीठ, कमर और जांघों की कामुक मालिश करें; हाथ अंतरंग जगह के पास आएँ, पर सेक्स शुरू न करें।",
        "गहरा चुंबन करें, फिर एक-दूसरे के कपड़े धीरे खोलें और गर्दन, छाती व पेट पर चुंबन दें; अंतर्वस्त्र के पास रुकें।",
        "अगर आप दोनों चाहें, तो नग्न शरीर की निजी अंतरंग तस्वीरें एक-दूसरे को भेजें; उन्हें केवल अपने बीच रखें और एक छोटी इच्छा लिखें।",
        "एक-दूसरे के लिए नग्न शरीर की खुली कामुक तस्वीर लें और निजी चैट में भेजें—तस्वीर में साफ़ दिखे कि आप क्या दिखाना चाहते हैं।",
        "साथ में, एक साथी के धीरे-धीरे कपड़े उतारते हुए छोटा निजी वीडियो बनाएँ; रिकॉर्डिंग केवल आप दोनों के लिए रखें।",
        "सेक्स किए बिना साथ में स्नान करें: एक-दूसरे के कंधे, पीठ और जांघें धोएँ, गर्म स्पर्श पर ठहरें और चुंबन से खत्म करें।",
      ],
    },
    passion: {
      solo: {
        common: [
          "साथी को करवट में लेटने को कहें और उसके साथ प्रवेश वाला सेक्स करें; धीमी लय बदलते हुए उसकी साँस के करीब रहें।",
          "गर्म शॉवर में साथी को पास खींचें और प्रवेश वाला सेक्स करें; धीमी गति के बीच छोटे विराम रखें।",
          "आईने के सामने साथी के पीछे खड़े होकर प्रवेश वाला सेक्स करें; प्रतिबिंब देखते हुए धीमी, सुंदर लय बनाएँ।",
          "साथी के कंधों, पीठ और जांघों की सचमुच मालिश से शुरू करें, फिर धीरे-धीरे प्रवेश वाले सेक्स तक जाएँ।",
          "साथी से आरामदायक स्थिति चुनने को कहें और धीमे प्रवेश वाले सेक्स में हर गति पर ठहरें।",
          "अगर साथी भी चाहें, तो उनके नग्न शरीर की निजी तस्वीरें अपने संग्रह के लिए लें; आगे न भेजें और प्रकाशित न करें।",
        ],
        male: [
          "साथी की छाती, पेट और जांघों के भीतर बर्फ फेरें, फिर उसकी भगांकुर पर जीभ से ओरल सेक्स करें।",
          "साथी को खाने योग्य अंतर्वस्त्र पहनाएँ, होंठों से धीरे उतारें और उसकी भगांकुर पर जीभ से ओरल सेक्स करें।",
        ],
        female: [
          "साथी की छाती, पेट और जांघों के भीतर बर्फ का टुकड़ा फेरें, फिर उसके लिंग पर मुँह से ओरल सेक्स करें।",
          "साथी को खाने योग्य अंतर्वस्त्र पहनाएँ, होंठों से धीरे उतारें और उसके लिंग पर ओरल सेक्स करें।",
        ],
      },
      together: [
          "आप दोनों ऐसी नई स्थिति में प्रवेश वाला सेक्स करें जिसमें एक साथी धीमी लय रखे और दूसरा कूल्हों से दिशा दे।",
          "आईना इस तरह रखें कि आप दोनों एक-दूसरे को देख सकें; पीछे से प्रवेश वाला सेक्स करते हुए धीमी लय का आनंद लें।",
          "साथ में शॉवर लें, फिर गर्म पानी के नीचे प्रवेश वाला सेक्स करें; गहरे चुंबन और धीमी गति को मिलाएँ।",
          "साथ में एक साथी दूसरे के कंधों, पीठ और जांघों की सचमुच मालिश करे, फिर स्पर्श को प्रवेश वाले सेक्स तक जाने दें।",
          "साथ में बर्फ से शुरुआत करें: पुरुष महिला की भगांकुर पर जीभ से ओरल सेक्स करे और महिला पुरुष के लिंग पर मुँह से ओरल सेक्स करे।",
          "साथ में महिला की छाती और पेट पर व्हिप्ड क्रीम लगाएँ; पुरुष उसे होंठों से चखे और उसकी भगांकुर पर जीभ से ओरल सेक्स करे, जबकि महिला उसके लिंग पर ओरल सेक्स करे।",
          "साथ में महिला को खाने योग्य अंतर्वस्त्र पहनाएँ; पुरुष उन्हें होंठों से उतारकर उसकी भगांकुर पर ओरल सेक्स करे और महिला उसके लिंग पर ओरल सेक्स करे।",
          "अगर आप दोनों चाहें, तो प्रवेश वाले सेक्स का सुंदर घरेलू वीडियो निजी संग्रह के लिए बनाएँ; साझा न करें और किसी के कहने पर मिटा दें।",
          "आप दोनों 69 स्थिति लें: पुरुष महिला की भगांकुर पर जीभ से ओरल सेक्स करे और महिला पुरुष के लिंग पर मुँह से ओरल सेक्स करे।",
          "आप दोनों 69 की स्थिति लें: पुरुष महिला की भगांकुर पर जीभ से ओरल सेक्स करे, जबकि महिला पुरुष के लिंग पर मुँह से ओरल सेक्स करे।",
      ],
    },
    hard: {
      solo: {
        common: [
          "प्रवेश वाले सेक्स की तेज़ लय तय करें और साफ़ शब्दों में बताएँ कि क्या कर रहे हैं; पहले एक स्टॉप-वर्ड चुनें और सुनते ही रुकें।",
          "साथी की आँखों पर मास्क रखें और प्रवेश वाला सेक्स शुरू करें; उनके संकेतों के अनुसार गति बदलें।",
          "साथी की कलाइयों पर सामने की ओर नरम कफ लगाएँ, जल्दी खोलने का तरीका जाँचें और प्रवेश वाला सेक्स करें; सहमत संकेत पर रुकें।",
          "प्रवेश वाले सेक्स के दौरान लय में हल्की थपकी दें, फिर हथेली फेरें; केवल स्पष्ट “और” सुनने पर जारी रखें।",
          "प्रवेश वाले सेक्स की धीमी शुरुआत करें, फिर लय तेज़ करें और साथी को सीधे बताएँ कि आप क्या चाहते हैं।",
          "पीठ और कूल्हों की दृढ़ मालिश से शुरू करें, फिर सीधे और थोड़े गंदे शब्दों के साथ तेज़ प्रवेश वाला सेक्स करें।",
        ],
        male: [
          "साथी से घुटने टेकने को कहें और उसकी भगांकुर पर जीभ से ओरल सेक्स करें; अपनी क्रिया सीधे बताएँ और स्टॉप-वर्ड सुनते ही रुकें।",
          "साथी की भगांकुर पर जीभ से ओरल सेक्स करें और सीधे गंदे शब्द बोलें; गति आवाज़ से तय करें और किसी भी संकेत पर रुकें।",
        ],
        female: [
          "साथी से लेटने को कहें और उसके लिंग पर मुँह से ओरल सेक्स करें; गंदे शब्दों में क्रिया का नाम लें और किसी भी संकेत पर रुकें।",
          "साथी के सामने लेटें और उससे आपकी भगांकुर पर जीभ से ओरल सेक्स करने को कहें; छोटी कमांड से गति बताएँ और पहले स्टॉप-वर्ड तय करें।",
        ],
      },
      together: [
        "साथ में स्टॉप-वर्ड चुनें और दस मिनट के लिए तय करें कि कौन प्रवेश वाले सेक्स की लय चलाएगा; दूसरा एक शब्द से रोक सके।",
        "साथ में नरम कफ साथी की कलाइयों पर सामने लगाएँ, जल्दी खोलना जाँचें और प्रवेश वाला सेक्स करें; सहमत संकेत पर रुकें।",
        "साथ में प्रवेश वाले सेक्स के दौरान नितंबों पर हल्की थपकी दें, फिर हथेली फेरें; केवल स्पष्ट “और” मिलने पर जारी रखें।",
        "साथ में महिला की आँखों पर मास्क रखें: पुरुष उसकी भगांकुर पर जीभ से ओरल सेक्स करे और महिला उसके लिंग पर ओरल सेक्स करे; रुकने का शब्द चुनें।",
        "साथ में तय करें कि कौन तेज़ प्रवेश वाले सेक्स की लय चलाएगा और छोटी कमांड देगा; पहले सीमाएँ और स्टॉप-वर्ड तय करें।",
        "अगर आप दोनों चाहें, तो प्रवेश वाले सेक्स का फर्स्ट-पर्सन घरेलू वीडियो निजी संग्रह के लिए बनाएँ; साझा न करें और कहने पर मिटा दें।",
        "साथ में पीठ और कूल्हों की दृढ़ मालिश से शुरू करें, फिर तेज़ लय में प्रवेश वाला सेक्स और सीधे गंदे शब्दों की ओर बढ़ें।",
        "साथ में प्रवेश वाले सेक्स की शुरुआत धीमी करें, फिर दोनों धीरे-धीरे रफ्तार बढ़ाएँ और सीधे बताएँ कि क्या चाहते हैं।",
      ],
    },
  },
  pt: {
    desire: {
      solo: {
        common: [
          "Quando estiverem a sós, peça ao parceiro que se deite; tire a roupa íntima devagar e admire o corpo nu por alguns segundos, depois deslize a mão pela barriga e pelas coxas.",
          "Tire a roupa peça por peça e deixe o parceiro olhar; aproxime-se para um beijo longo e toque suavemente os ombros e o peito dele.",
          "Abra a camisa do parceiro sem tirá-la por completo; beije o pescoço, as clavículas e o peito, depois percorra devagar a lateral do corpo e as coxas.",
          "Faça uma massagem de verdade nas costas e na lombar do parceiro, descendo aos quadris e à parte interna das coxas, perto das zonas íntimas.",
          "Peça ao parceiro que fique de pé e gire devagar enquanto você admira o corpo descoberto; depois passe os dedos dos ombros à cintura.",
          "Beije o parceiro profundamente, depois siga com beijos lentos do pescoço ao peito e à barriga; pare na borda da roupa íntima.",
          "Faça uma foto íntima e erótica, explícita do seu corpo nu, e envie ao parceiro em uma conversa privada. Mostre o corpo de verdade, sem ficar só na insinuação.",
        ],
        male: [
          "Peça à parceira que se deite, tire a calcinha dela devagar e admire seu corpo; toque suavemente a parte externa da vulva, sem introduzir os dedos.",
          "Convide a parceira a abrir as pernas e olhar para você; percorra as coxas e toque o clitóris por fora, mantendo o momento nas preliminares.",
        ],
        female: [
          "Peça ao parceiro que se deite, tire a cueca dele devagar e admire seu corpo; passe a mão pela pele ao redor do pênis, mantendo o momento nas preliminares.",
          "Convide o parceiro a abrir as pernas e olhar para você; toque seu corpo entre as coxas e faça uma pausa, mantendo a provocação nas preliminares.",
          "Vista uma camiseta larga sobre a pele nua, sem roupa íntima. Faça algo comum perto dele como se não percebesse o olhar; incline-se à frente para pegar um objeto e se endireite devagar.",
        ],
      },
      together: [
        "Escolham quem começa: um abre a roupa do outro devagar, peça por peça, enquanto o parceiro admira; depois troquem e terminem com um beijo longo.",
        "Tirem a roupa íntima juntos e passem alguns minutos admirando os corpos nus; deixem as mãos percorrerem ombros, peito, barriga e coxas.",
        "Um de vocês se deita enquanto o outro tira sua roupa íntima e admira seu corpo; depois troquem, mantendo o toque suave.",
        "Revezem-se numa massagem sensual nas costas, lombar e coxas, aproximando as mãos das zonas íntimas sem começar o sexo.",
        "Juntos, beijem-se profundamente, abram a roupa um do outro e beijem pescoço, peito e barriga, parando na borda da roupa íntima.",
        "Se os dois quiserem, troquem fotos íntimas privadas dos corpos nus; enviem apenas um ao outro com uma frase curta sobre o desejo.",
        "Façam uma foto íntima e erótica do corpo nu um para o outro e enviem pela conversa privada — sem insinuações e sem público.",
        "Juntos, gravem um vídeo íntimo curto de um parceiro tirando a roupa devagar para o outro; mantenham a gravação privada.",
        "Tomem banho juntos sem fazer sexo: lavem os ombros, as costas e as coxas um do outro, curtam o toque morno e terminem com um beijo.",
      ],
    },
    passion: {
      solo: {
        common: [
          "Aproxime o parceiro e conduza sexo penetrativo de lado, mudando o ritmo devagar e ficando perto para sentir sua respiração.",
          "No banho, puxe o parceiro para perto e conduza sexo penetrativo sob a água morna, alternando movimentos lentos com pausas curtas.",
          "Fique atrás do parceiro diante do espelho e conduza sexo penetrativo por trás, observando o reflexo e mantendo um ritmo bonito.",
          "Comece com uma massagem de verdade nos ombros, costas e coxas do parceiro, deixando o toque levar ao sexo penetrativo.",
          "Peça ao parceiro que escolha uma posição confortável e conduza o sexo lentamente, pausando para sentir cada movimento.",
          "Se os dois quiserem, tire fotos íntimas do corpo nu do parceiro para a coleção privada; não encaminhe nem publique.",
        ],
        male: [
          "Passe um cubo de gelo pelo peito, barriga e parte interna das coxas da parceira, depois faça cunnilingus na vulva dela, tocando o clitóris com a língua.",
          "Vista lingerie comestível na parceira, retire-a devagar com os lábios e termine com cunnilingus, atento às reações dela.",
        ],
        female: [
          "Passe um cubo de gelo pelo peito, barriga e parte interna das coxas do parceiro, depois faça sexo oral no pênis dele.",
          "Vista lingerie comestível no parceiro, retire-a devagar com os lábios e termine com sexo oral no pênis dele, atenta às reações.",
        ],
      },
      together: [
          "Juntos, façam sexo penetrativo numa posição que pareça nova; um conduz o ritmo lento e o outro guia com os quadris.",
          "Juntos, coloquem um espelho onde possam se ver e façam sexo penetrativo por trás, observando os corpos e mantendo um ritmo sensual.",
          "Juntos, tomem banho e depois façam sexo penetrativo sob a água morna, alternando beijos próximos com movimentos lentos.",
          "Juntos, comecem com uma massagem real nos ombros, costas e coxas de um parceiro; depois deixem o toque levar ao sexo penetrativo.",
          "Juntos, usem gelo pelo peito e pelas coxas dela; depois ele faz cunnilingus na vulva dela enquanto ela faz sexo oral no pênis dele.",
          "Juntos, coloquem chantilly no peito e na barriga dela; ele o retira com a boca e faz cunnilingus na vulva dela enquanto ela faz sexo oral no pênis dele.",
          "Juntos, vistam lingerie comestível nela; ele a retira com os lábios e faz cunnilingus na vulva dela enquanto ela faz sexo oral no pênis dele.",
        "Juntos, se os dois quiserem, gravem o sexo penetrativo em luz suave para a coleção privada; não compartilhem e apaguem se alguém pedir.",
        "Juntos, adotem a posição 69: ele faz cunnilingus na vulva dela enquanto ela faz sexo oral no pênis dele.",
      ],
    },
    hard: {
      solo: {
        common: [
          "Conduza o sexo penetrativo num ritmo firme e diga claramente o que está fazendo; escolham uma palavra de parada e pare ao ouvi-la.",
          "Coloque uma venda no parceiro, deixando as mãos livres, e comece o sexo penetrativo; ajuste o ritmo aos sinais dele e pare com a palavra.",
        "Prenda algemas macias nos pulsos do parceiro pela frente, confira a abertura rápida e comece o sexo penetrativo; parem no sinal combinado.",
          "Durante o sexo penetrativo, dê tapas leves no ritmo dos movimentos e alterne com carícias; continue só depois de um “mais” claro.",
          "Comece o sexo penetrativo devagar, aumente o ritmo aos poucos e diga diretamente ao parceiro o que você quer.",
          "Comece com uma massagem firme nas costas e nos quadris, depois passe ao sexo penetrativo intenso com palavras diretas e provocantes.",
        ],
        male: [
          "Peça à parceira que se ajoelhe e faça cunnilingus na vulva dela; diga claramente o que está fazendo e pare ao ouvir a palavra combinada.",
          "Faça sexo oral na vulva da parceira com palavras provocantes e dite o ritmo com a voz; pare a qualquer sinal.",
        ],
        female: [
          "Peça ao parceiro que se deite e faça sexo oral no pênis dele com palavras provocantes; dite o ritmo com a voz e pare a qualquer sinal.",
          "Deite-se diante do parceiro e peça que ele faça sexo oral na sua vulva; guie o ritmo com comandos curtos e combinem uma palavra de parada.",
        ],
      },
      together: [
        "Juntos, escolham uma palavra de parada e combinem quem conduz o sexo penetrativo por dez minutos; o outro pode parar com uma palavra.",
        "Juntos, prendam algemas macias nos pulsos de um parceiro pela frente, confiram a abertura rápida e façam sexo penetrativo; parem no sinal.",
        "Juntos, acrescentem tapas leves durante o sexo penetrativo, alternem com carícias e continuem apenas depois de um “mais” claro.",
        "Juntos, vendem os olhos dela: ele faz cunnilingus na vulva dela e ela faz sexo oral no pênis dele; parem no sinal combinado.",
        "Juntos, escolham quem conduz o sexo penetrativo intenso e dita o ritmo com comandos curtos; combinem limites e a palavra de parada.",
        "Juntos, se os dois quiserem, gravem o sexo penetrativo em primeira pessoa para a coleção privada; não compartilhem e apaguem se alguém pedir.",
        "Juntos, comecem com uma massagem firme nas costas e nos quadris, depois passem ao sexo penetrativo com ritmo forte e palavras provocantes.",
        "Juntos, comecem devagar o sexo penetrativo, aumentem o ritmo gradualmente e digam um ao outro o que querem.",
      ],
    },
  },
  es: {
    desire: {
      solo: {
        common: [
          "Cuando estén a solas, pide a tu pareja que se recueste; quítale la ropa interior despacio y admira su cuerpo desnudo unos segundos, luego acaricia su vientre y sus muslos.",
          "Quítate la ropa prenda por prenda y deja que tu pareja te mire; acércate para un beso largo y roza con suavidad sus hombros y el pecho.",
          "Desabrocha la camisa de tu pareja sin quitársela del todo; besa su cuello, clavículas y pecho, y recorre despacio su costado y sus muslos.",
          "Dale a tu pareja un masaje de verdad en la espalda y la zona lumbar, bajando hacia las caderas y la parte interna de los muslos, cerca de sus zonas íntimas.",
          "Pide a tu pareja que se ponga de pie y gire despacio mientras admiras su cuerpo descubierto; después recorre con los dedos desde los hombros hasta la cintura.",
          "Besa a tu pareja profundamente y sigue con besos lentos del cuello al pecho y el vientre; detente en el borde de su ropa interior.",
          "Haz una foto íntima y erótica, explícita de tu cuerpo desnudo, y envíasela a tu pareja por el chat privado. Que sea directa, no solo una insinuación.",
        ],
        male: [
          "Pide a tu pareja que se tumbe, quítale las bragas despacio y admira su cuerpo; roza suavemente la parte exterior de la vulva sin introducir los dedos.",
          "Invita a tu pareja a abrir las piernas y mirarte; recorre sus muslos y toca el clítoris por fuera, manteniendo el momento en los preliminares.",
        ],
        female: [
          "Pide a tu pareja que se tumbe, quítale los bóxers despacio y admira su cuerpo; acaricia suavemente la piel alrededor de su pene, sin introducir los dedos.",
          "Invita a tu pareja a abrir las piernas y mirarte; toca su cuerpo entre los muslos y haz una pausa, manteniendo el momento juguetón.",
          "Ponte una camiseta amplia sobre la piel desnuda, sin ropa interior. Haz algo cotidiano cerca de él como si no notaras su mirada; inclínate delante de él para recoger algo y enderézate despacio.",
        ],
      },
      together: [
        "Juntos, elijan quién empieza: uno desabrocha despacio la ropa del otro, prenda por prenda, mientras su pareja mira; luego cambien y terminen con un beso largo.",
        "Quítense la ropa interior juntos y dediquen unos minutos a admirar sus cuerpos desnudos; recorran hombros, pecho, vientre y muslos con las manos.",
        "Juntos, uno se tumba mientras el otro le quita la ropa interior y admira su cuerpo; después cambien, manteniendo las caricias suaves.",
        "Dense por turnos un masaje sensual en la espalda, la zona lumbar y los muslos, acercando las manos a las zonas íntimas sin empezar el sexo.",
        "Juntos, bésense profundamente, desabrochen la ropa del otro y besen el cuello, el pecho y el vientre, deteniéndose en el borde de la ropa interior.",
        "Si ambos quieren, intercambien fotos íntimas privadas de sus cuerpos desnudos; envíenlas solo entre ustedes con una frase breve sobre el deseo.",
        "Intercambien fotos íntimas y eróticas de sus cuerpos desnudos por el chat privado, sin insinuaciones ni público.",
        "Juntos, graben un vídeo íntimo corto de uno de ustedes desnudándose despacio para su pareja; mantengan la grabación privada.",
        "Dúchense juntos sin tener sexo: laven los hombros, la espalda y los muslos del otro, disfruten el contacto tibio y terminen con un beso.",
      ],
    },
    passion: {
      solo: {
        common: [
          "Acerca a tu pareja y guía el sexo con penetración de lado, cambiando el ritmo despacio y manteniendo la cercanía.",
          "En la ducha, acerca a tu pareja y guía el sexo con penetración bajo el agua tibia, alternando movimientos lentos con pausas breves.",
          "Colócate detrás de tu pareja frente al espejo y guía el sexo con penetración, mirando el reflejo y manteniendo un ritmo pausado.",
          "Empieza con un masaje de verdad en los hombros, la espalda y los muslos de tu pareja, y deja que el contacto lleve al sexo con penetración.",
          "Pide a tu pareja que elija una postura cómoda y guía el sexo con penetración despacio, haciendo pausas para sentir cada movimiento.",
          "Si tu pareja también quiere, toma fotos íntimas de su cuerpo desnudo para su colección privada; no las reenvíes ni publiques.",
        ],
        male: [
          "Pasa un cubito de hielo por el pecho, el vientre y la parte interna de los muslos de tu pareja; después hazle cunnilingus, acariciando su clítoris con la lengua.",
          "Ponle ropa interior comestible a tu pareja, quítasela despacio con los labios y termina con cunnilingus, atento a su reacción.",
        ],
        female: [
          "Pasa un cubito de hielo por el pecho, el vientre y la parte interna de los muslos de tu pareja; después hazle sexo oral en el pene.",
          "Ponle ropa interior comestible a tu pareja, quítasela despacio con los labios y termina con sexo oral en su pene, atenta a su reacción.",
        ],
      },
      together: [
          "Juntos, tengan sexo con penetración en una postura nueva; uno marca un ritmo lento y el otro lo guía con las caderas.",
          "Juntos, coloquen un espejo donde puedan verse y tengan sexo con penetración por detrás, mirando sus cuerpos y manteniendo un ritmo pausado.",
          "Juntos, dúchense y luego tengan sexo con penetración bajo el agua tibia, mezclando besos cercanos con movimientos lentos.",
          "Juntos, empiecen con un masaje real en los hombros, la espalda y los muslos de uno; después pasen al sexo con penetración.",
          "Juntos, pasen hielo por el pecho y los muslos de ella; luego él hace cunnilingus en su vulva y ella hace sexo oral en el pene de él.",
          "Juntos, pongan nata montada en el pecho y el vientre de ella; él la retira con la boca y hace cunnilingus en su vulva mientras ella hace sexo oral en su pene.",
          "Juntos, pónganle ropa interior comestible a ella; él la retira con los labios y hace cunnilingus en su vulva mientras ella hace sexo oral en su pene.",
        "Si ambos quieren, graben su sexo con penetración en luz suave para su colección privada; no lo compartan y bórrenlo si cualquiera lo pide.",
        "Juntos, prueben la posición 69: él hace cunnilingus en la vulva de ella mientras ella le practica sexo oral en el pene.",
      ],
    },
    hard: {
      solo: {
        common: [
          "Guía el sexo con penetración a un ritmo firme y di claramente lo que haces; elijan una palabra de parada y detente al oírla.",
          "Ponle una venda a tu pareja, deja sus manos libres y empieza el sexo con penetración; ajusta el ritmo a sus señales y para con la palabra.",
          "Coloca esposas suaves en las muñecas de tu pareja por delante, comprueba el cierre rápido y guía el sexo con penetración; paren con la señal acordada.",
          "Durante el sexo con penetración, da palmadas suaves al ritmo del movimiento y alterna con caricias; sigue solo después de un “más” claro.",
          "Empieza el sexo con penetración despacio, aumenta el ritmo y dile directamente a tu pareja lo que quieres.",
          "Empieza con un masaje firme en la espalda y las caderas; después pasa al sexo con penetración intenso y palabras directas y provocadoras.",
        ],
        male: [
          "Pide a tu pareja que se arrodille y haz cunnilingus en su vulva; nombra tus acciones directamente y detente al oír la palabra acordada.",
          "Haz sexo oral en la vulva de tu pareja con palabras provocadoras y marca el ritmo con la voz; para ante cualquier señal.",
        ],
        female: [
          "Pide a tu pareja que se tumbe y haz sexo oral en su pene con palabras provocadoras; marca el ritmo con la voz y para ante cualquier señal.",
          "Túmbate frente a tu pareja y pídele sexo oral en tu vulva; guía el ritmo con órdenes breves y acuerden una palabra de parada.",
        ],
      },
      together: [
        "Juntos, elijan una palabra de parada y acuerden quién guía el sexo con penetración durante diez minutos; el otro puede detenerlo con una palabra.",
        "Juntos, coloca esposas suaves en las muñecas de una pareja por delante, comprueba el cierre rápido y tengan sexo con penetración; paren con la señal.",
        "Juntos, añadan palmadas suaves durante el sexo con penetración, alternen con caricias y continúen solo después de un “más” claro.",
        "Juntos, véndale los ojos a ella: él hace cunnilingus en su vulva y ella hace sexo oral en el pene de él; paren con la palabra acordada.",
        "Juntos, elijan quién guía el sexo con penetración intenso y marca el ritmo con órdenes breves; acuerden límites y una palabra antes.",
        "Si ambos quieren, graben su sexo con penetración en primera persona para su colección privada; no lo compartan y bórrenlo si alguien lo pide.",
        "Juntos, empiecen con un masaje firme en la espalda y las caderas, luego pasen al sexo con penetración con un ritmo más fuerte y palabras provocadoras.",
        "Juntos, empiecen despacio el sexo con penetración, aumenten el ritmo poco a poco y digan directamente lo que desean.",
      ],
    },
  },
};
