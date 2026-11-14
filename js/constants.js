export const translations = {
  en: {
    title: "DECRYPTO",
    sys: "V1.0",
    whiteTeam: "White Team",
    greyTeam: "Black Team",
    round: "Round",
    accessCode: "Access Code",
    clickToReveal: "Click to reveal",
    hide: "Hide",
    show: "Show",
    history: "History",
    newGameTitle: "Start new game?",
    newGameText: "Current progress will be lost. This action cannot be undone.",
    cancel: "Cancel",
    start: "Start",
    archive: "Code Archive",
    noData: "No data",
    completed: "Completed",
    current: "Current",
    keywords: "Keywords",
    keywordsHidden: "Keywords hidden",
    hideWords: "Hide Words",
    showWords: "Show Words",
    manualSelect: "Manual Select",
    replace: "Replace",
    confirm: "Confirm",
    wordSelectorTitle: "Word Selector",
    wordLabel: "Word",
    russianLabel: "Russian",
    englishLabel: "English",
    fillBothLanguages: "Fill in all fields in both languages",
    fillRussian: "Fill in all Russian fields",
    fillEnglish: "Fill in all English fields",
    secureTransmission: "SECURE TRANSMISSION",
    id: "ID",
    rulesTitle: "Agent Handbook",
    scoreTitle: "Score",
    intercepts: "Intercepts",
    miscommunications: "Miscommunications",
    genWords: "Generate Words",
    genWordsText: "Generate new words for both teams?",
    dictionariesTitle: "Active Dictionaries",
    selectAll: "Select All",
    themeTitle: "Appearance",
    themeCRT: "Retro CRT",
    themePaper: "Classic Paper",
    themePaperPlus: "Paper Plus",
    themeModern: "Modern Dark",
    notebook: "Notebook",
    addClue: "Add clue...",
    ourClues: "Our Clues",
    opponentClues: "Opponent's Clues",
    save: "Save",
    summaryTitle: "Game Summary",
    gameLog: "Game Log",
    avgTime: "Avg. Association Time",
    sec: "s",
    interceptEvent: "intercepted the code",
    missEvent: "received a miscommunication",
    interceptedInRound: "Intercepted in Round",
    securityAlert: "DATA LEAK RISK",
    securityHint: "HIDE CODE IMMEDIATELY",
    wordsAndClues: "Words & Clues",
    winner: "WINNER",
    noIntercepts: "No intercepts occurred",
    victory: "Victory",
    defeat: "Defeat",
    challengeMode: "Challenge Mode",
    challengeActive: "CHALLENGE ACTIVE",
    challengeSettings: {
      eachTeam: "Separate per Team",
      bothTeams: "Same for Both",
      probability30: "30% Probability",
      probability20Each: "20% per Team"
    },
    challengePool: "Challenge Pool",
    selectAllChallenges: "Select All",
    deselectAllChallenges: "Deselect All",
    customDuration: "Custom:",
    timerSound: "Timer Sound",
    on: "ON",
    off: "OFF",
    roundTime: "Round Time",
    apply: "Apply",
    challenges: {

      // ✅ КОМФОРТНЫЕ — просто и весело

      backupChannel: {
        title: "Backup Channel",
        desc: "Your team gets 2 attempts to decrypt the code."
      },
      categoryMode: {
        title: "Category",
        desc: "All clues must belong to one category (animals, cities, food, etc.)."
      },
      travelMode: {
        title: "Traveler",
        desc: "All clues must be names of countries, cities, or landmarks."
      },
      foodMode: {
        title: "Chef",
        desc: "All clues must be dishes, ingredients, or culinary terms."
      },
      movieMode: {
        title: "Movie Mode",
        desc: "Clues must be titles of movies, books, or famous works."
      },
      properNouns: {
        title: "Names & Places",
        desc: "Clues must be names of people or names of places only."
      },
      nouns_only: {
        title: "Nouns Only",
        desc: "The Encryptor can only use nouns for clues."
      },
      adjectivesOnly: {
        title: "Adjectives Only",
        desc: "The Encryptor can only use adjectives for clues."
      },
      actionOnly: {
        title: "Action!",
        desc: "The Encryptor can only use verbs for clues."
      },
      pastTense: {
        title: "Past Tense",
        desc: "All clues must be verbs in the past tense."
      },
      plural: {
        title: "Plural",
        desc: "All clues must be in the plural form."
      },
      diminutive: {
        title: "Tiny Talk",
        desc: "All clues must be in diminutive form (kitty, housie, flowerlet)."
      },
      twoWords: {
        title: "Two Words",
        desc: "Each clue must be exactly two words — no more, no less."
      },
      storyMode: {
        title: "Story",
        desc: "All three clues must form a short story."
      },
      questionMode: {
        title: "Question",
        desc: "Each clue must be phrased as a question."
      },
      growingWords: {
        title: "Growth",
        desc: "Each clue must be longer than the previous one."
      },
      shrinkingWords: {
        title: "Shrink",
        desc: "Each clue must be shorter than the previous one."
      },
      alphabetOrder: {
        title: "Alphabet",
        desc: "Clues must be in alphabetical order."
      },
      childMode: {
        title: "Kindergarten",
        desc: "Clues must be understandable to a child under 7 — no abstractions."
      },

      // 🟡 СРЕДНИЕ — нужно подумать

      rhymeTime: {
        title: "Rhyme Time",
        desc: "All three clues must rhyme with each other."
      },
      alliteration: {
        title: "Alliteration",
        desc: "All clues must start with the same letter."
      },
      sameLetter: {
        title: "Same Letter",
        desc: "All clues must start with the same randomly chosen letter."
      },
      rhythm: {
        title: "Rhythm",
        desc: "All three clues must have the same number of syllables."
      },
      echoSynonyms: {
        title: "Echo",
        desc: "Each clue must be a synonym of the previous one."
      },
      metaphorMode: {
        title: "Metaphor",
        desc: "Clues cannot be direct — only metaphors allowed."
      },
      antonymsOnly: {
        title: "Antonyms Only",
        desc: "Clues must be the opposite in meaning to the keyword."
      },
      mirrorHints: {
        title: "Mirror",
        desc: "Each clue must be opposite in meaning to the previous one."
      },
      soundAlike: {
        title: "Sound Alike",
        desc: "All clues must sound similar or share a common sound."
      },
      compound: {
        title: "Compound Word",
        desc: "Each clue must be a compound word made of two parts (sunflower, raincoat, notebook)."
      },
      sameRoot: {
        title: "Same Root",
        desc: "All three clues must share the same root word."
      },
      doubleWord: {
        title: "Repeat",
        desc: "One word must be repeated twice in each clue."
      },
      chain: {
        title: "Chain",
        desc: "Each clue must begin with the last letter of the previous clue."
      },
      unrelated: {
        title: "Parallel Worlds",
        desc: "All three clues must come from completely different domains — science, food, sport."
      },
      escalate: {
        title: "Escalation",
        desc: "Each clue must be emotionally more intense than the previous one."
      },
      contradiction: {
        title: "Contradiction",
        desc: "Each clue must contradict the previous one, yet all three together point to the word."
      },
      conspiracy: {
        title: "Conspiracy",
        desc: "Every clue must sound like a conspiracy theory."
      },
      mirror2: {
        title: "Copycat",
        desc: "The Encryptor reuses the opponents' clues from the last round — applied to their own words."
      },
      overhear: {
        title: "Overheard",
        desc: "Opponents guess the code before your own team does."
      },
      spy: {
        title: "Spy",
        desc: "The Encryptor intentionally gives one false clue. The team decides which one to ignore."
      },
      decoy: {
        title: "Decoy",
        desc: "The Encryptor adds a 4th fake clue. The team decides which one to discard."
      },
      veto: {
        title: "Veto",
        desc: "After the clues, opponents may block one — the team must guess without it."
      },
      randomCategory: {
        title: "Roulette",
        desc: "The clue category is chosen randomly: food, animals, countries, or professions."
      },

      // 🟠 СЛОЖНЫЕ — ограничения давят

      shortWords: {
        title: "Limitation",
        desc: "Each clue must contain no more than 5 letters."
      },
      initialOnly: {
        title: "Initials",
        desc: "Clues are only the first letters of words. E.g. 'B.C.' instead of 'Big Cat'."
      },
      noRepeatLetters: {
        title: "Unique",
        desc: "Every letter in each clue must be different — no repetitions."
      },
      noVowels: {
        title: "Lipogram",
        desc: "Clues cannot contain the letter 'E'."
      },
      blitz: {
        title: "Blitz",
        desc: "Only 30 seconds total for both giving clues and guessing."
      },
      countdown: {
        title: "Countdown",
        desc: "The Encryptor must give each clue before the team counts to 5."
      },
      oneBreath: {
        title: "One Breath",
        desc: "All three clues must be spoken in a single breath."
      },
      doubleIntercept: {
        title: "Double Interception",
        desc: "Opponents get 2 attempts to intercept the code."
      },
      suddenDeath: {
        title: "Sudden Death",
        desc: "Your team loses if they don't decrypt the code this round."
      },

      // 🔴 ДИСКОМФОРТНЫЕ — физически или социально неловко

      singIt: {
        title: "Singer",
        desc: "All clues must be sung — any melody goes."
      },
      opera: {
        title: "Opera",
        desc: "The Encryptor delivers all clues as dramatically and theatrically as possible."
      },
      drawIt: {
        title: "Artist",
        desc: "Instead of words, the Encryptor draws each clue in 10 seconds."
      },
      emojiOnly: {
        title: "Emoji Only",
        desc: "The Encryptor communicates using only emojis — no words."
      },
      airDraw: {
        title: "Air Writing",
        desc: "The Encryptor draws each clue with a finger in the air — letters, shapes, symbols."
      },
      distance: {
        title: "Distance",
        desc: "The Encryptor shows the relative size of each clue with their hands — big or small."
      },
      silence: {
        title: "Broken Telephone",
        desc: "The Encryptor whispers clues to one player only — who then passes them on without words."
      },
      blindGuess: {
        title: "Blind Guessing",
        desc: "All teammates and the Encryptor must close their eyes after reading the clues."
      },
      bodyPart: {
        title: "Body Map",
        desc: "The Encryptor points to a body part as the clue for each word. Team interprets."
      },
      faceOnly: {
        title: "Face Only",
        desc: "The Encryptor uses only facial expressions — no words, hand gestures, or sounds."
      },
      actorMode: {
        title: "Actor",
        desc: "Clues cannot be spoken — only conveyed through gestures and facial expressions."
      }
    },
    rules: {
      goalTitle: "Goal of the Game",
      goalText: "Your mission is to transmit codes to your team without your opponents intercepting them. Simultaneously, you must try to crack your opponents' codes.",
      victoryText: "Collect 2 Interception Tokens (by correctly guessing the opponent's code).",
      defeatText: "Receive 2 Miscommunication Tokens (by failing to guess your own code).",
      gameplayTitle: "Gameplay",
      step1Title: "Encryption:",
      step1Text: "In each round, one player takes a code card.",
      step2Title: "Clues:",
      step2Text: "The Encryptor comes up with 3 clues based on keywords.",
      step3Title: "Interception:",
      step3Text: "The opposing team tries to guess the code.",
      step4Title: "Decryption:",
      step4Text: "Your team also tries to guess the code.",
      step5Title: "Reveal:",
      step5Text: "The Encryptor reveals the correct code."
    }
  },
  ru: {
    title: "ДЕКОДЕР",
    sys: "V1.0",
    whiteTeam: "Белая команда",
    greyTeam: "Серая команда",
    round: "Раунд",
    accessCode: "Код доступа",
    clickToReveal: "Нажмите чтобы увидеть",
    hide: "Скрыть",
    show: "Показать",
    history: "История",
    newGameTitle: "Начать новую игру?",
    newGameText: "Текущий прогресс будет потерян. Это действие нельзя отменить.",
    cancel: "Отмена",
    start: "Начать сначала",
    archive: "Архив кодов",
    noData: "Нет данных",
    completed: "Завершен",
    current: "Текущий",
    keywords: "Ключевые слова",
    keywordsHidden: "Ключевые слова скрыты",
    hideWords: "Скрыть слова",
    showWords: "Показать слова",
    manualSelect: "Выбрать вручную",
    replace: "Заменить",
    confirm: "Подтвердить",
    wordSelectorTitle: "Выбор слов",
    wordLabel: "Слово",
    russianLabel: "Русский",
    englishLabel: "Английский",
    fillBothLanguages: "Заполните все поля на обоих языках",
    fillRussian: "Заполните все поля на русском языке",
    fillEnglish: "Заполните все поля на английском языке",
    secureTransmission: "ЗАЩИЩЕННАЯ ПЕРЕДАЧА",
    id: "ИД",
    rulesTitle: "Справочник агента",
    scoreTitle: "Счет",
    intercepts: "Перехваты",
    miscommunications: "Помехи",
    genWords: "Генератор слов",
    genWordsText: "Сгенерировать новые слова для обеих команд?",
    dictionariesTitle: "Используемые словари",
    selectAll: "Выбрать все",
    themeTitle: "Внешний вид",
    themeCRT: "Ретро ЭЛТ",
    themePaper: "Классическая бумага",
    themePaperPlus: "Бумага Плюс",
    themeModern: "Современная темная",
    notebook: "Блокнот",
    addClue: "Добавить подсказку...",
    ourClues: "Наши подсказки",
    opponentClues: "Подсказки врага",
    save: "Сохранить",
    summaryTitle: "Итоги игры",
    gameLog: "Хронология",
    avgTime: "Среднее время ассоциаций",
    sec: "с",
    interceptEvent: "перехватили код",
    missEvent: "получили помеху",
    interceptedInRound: "Перехвачено в раунде",
    securityAlert: "РИСК ПЕРЕХВАТА",
    securityHint: "НЕМЕДЛЕННО СКРОЙТЕ КОД",
    wordsAndClues: "Слова и подсказки",
    winner: "ПОБЕДИТЕЛЬ",
    noIntercepts: "Перехватов не было",
    victory: "Победа",
    defeat: "Поражение",
    challengeMode: "Режим испытаний",
    challengeActive: "АКТИВНО ИСПЫТАНИЕ",
    challengeSettings: {
      eachTeam: "Своё для каждой команды",
      bothTeams: "Одно для всех",
      probability30: "30% шанс появления",
      probability20Each: "20% шанс для каждого"
    },
    challengePool: "Пул испытаний",
    selectAllChallenges: "Выбрать все",
    deselectAllChallenges: "Сбросить все",
    customDuration: "Своё время:",
    timerSound: "Звук таймера",
    on: "ВКЛ",
    off: "ВЫКЛ",
    roundTime: "Время раунда",
    apply: "Применить",
    challenges: {

      // ✅ КОМФОРТНЫЕ — просто и весело

      backupChannel: {
        title: "Запасной канал",
        desc: "У вашей команды 2 попытки на расшифровку кода."
      },
      categoryMode: {
        title: "Категория",
        desc: "Все подсказки должны принадлежать одной категории (животные, города, еда и т.п.)."
      },
      travelMode: {
        title: "Путешественник",
        desc: "Все подсказки — названия стран, городов или достопримечательностей."
      },
      foodMode: {
        title: "Шеф",
        desc: "Все подсказки — блюда, ингредиенты или кулинарные термины."
      },
      movieMode: {
        title: "Кинорежим",
        desc: "Подсказки должны быть названиями фильмов, книг или известных произведений."
      },
      properNouns: {
        title: "Имена и места",
        desc: "Подсказки — только имена людей или названия мест."
      },
      nouns_only: {
        title: "Только существительные",
        desc: "Шифровальщик может использовать только имена существительные."
      },
      adjectivesOnly: {
        title: "Только прилагательные",
        desc: "Шифровальщик может использовать только прилагательные."
      },
      actionOnly: {
        title: "Только глаголы",
        desc: "Шифровальщик может использовать только глаголы."
      },
      pastTense: {
        title: "Прошлое",
        desc: "Все подсказки — глаголы в прошедшем времени."
      },
      plural: {
        title: "Множественное",
        desc: "Все подсказки — только во множественном числе."
      },
      diminutive: {
        title: "Уменьшительное",
        desc: "Все подсказки — только в уменьшительно-ласкательной форме (домик, котик, цветочек)."
      },
      twoWords: {
        title: "Два слова",
        desc: "Каждая подсказка — ровно два слова, не больше, не меньше."
      },
      storyMode: {
        title: "История",
        desc: "Все три подсказки должны образовывать короткую историю."
      },
      questionMode: {
        title: "Вопрос",
        desc: "Каждая подсказка должна быть сформулирована как вопрос."
      },
      growingWords: {
        title: "Рост",
        desc: "Каждая следующая подсказка должна быть длиннее предыдущей."
      },
      shrinkingWords: {
        title: "Сжатие",
        desc: "Каждая следующая подсказка должна быть короче предыдущей."
      },
      alphabetOrder: {
        title: "Алфавит",
        desc: "Подсказки должны идти в алфавитном порядке."
      },
      childMode: {
        title: "Детский сад",
        desc: "Подсказки должны быть понятны ребёнку до 7 лет — никаких абстракций."
      },

      // 🟡 СРЕДНИЕ — нужно подумать

      rhymeTime: {
        title: "Рифмоплёт",
        desc: "Все три подсказки должны рифмоваться между собой."
      },
      alliteration: {
        title: "Аллитерация",
        desc: "Все подсказки должны начинаться на одну и ту же букву."
      },
      sameLetter: {
        title: "Одна буква",
        desc: "Все подсказки должны начинаться на одну и ту же случайную букву."
      },
      rhythm: {
        title: "Ритм",
        desc: "Все три подсказки должны иметь одинаковое количество слогов."
      },
      echoSynonyms: {
        title: "Эхо",
        desc: "Каждая следующая подсказка должна быть синонимом предыдущей."
      },
      metaphorMode: {
        title: "Метафора",
        desc: "Подсказки нельзя давать напрямую — только через метафоры."
      },
      antonymsOnly: {
        title: "Антонимы",
        desc: "Подсказки должны быть противоположны по смыслу вашим словам."
      },
      mirrorHints: {
        title: "Зеркало",
        desc: "Каждая следующая подсказка должна быть противоположна по смыслу предыдущей."
      },
      soundAlike: {
        title: "Созвучие",
        desc: "Все подсказки должны звучать похоже или иметь общий звук."
      },
      compound: {
        title: "Сложное слово",
        desc: "Каждая подсказка — составное слово из двух частей (пылесос, самолёт, водопад)."
      },
      sameRoot: {
        title: "Корень",
        desc: "Все три подсказки должны иметь один и тот же корень слова."
      },
      doubleWord: {
        title: "Повтор",
        desc: "В каждой подсказке одно слово должно повторяться дважды."
      },
      chain: {
        title: "Цепочка",
        desc: "Каждая подсказка должна начинаться на букву, которой заканчивается предыдущая."
      },
      unrelated: {
        title: "Параллельные миры",
        desc: "Все три подсказки должны быть из абсолютно разных сфер жизни — наука, еда, спорт."
      },
      escalate: {
        title: "Эскалация",
        desc: "Каждая следующая подсказка должна быть эмоционально интенсивнее предыдущей."
      },
      contradiction: {
        title: "Противоречие",
        desc: "Каждая подсказка должна противоречить предыдущей по смыслу, но все три вместе — указывать на слово."
      },
      conspiracy: {
        title: "Конспиролог",
        desc: "Каждая подсказка должна звучать как теория заговора."
      },
      mirror2: {
        title: "Копирка",
        desc: "Шифровальщик повторяет подсказки соперников из прошлого раунда — но применяет к своим словам."
      },
      overhear: {
        title: "Подслушано",
        desc: "Соперники называют свои версии кода до вашей команды."
      },
      spy: {
        title: "Шпион",
        desc: "Шифровальщик намеренно даёт одну ложную подсказку. Команда сама решает, какую игнорировать."
      },
      decoy: {
        title: "Ловушка",
        desc: "Шифровальщик добавляет четвёртую подсказку-обманку. Команда сама решает, какую игнорировать."
      },
      veto: {
        title: "Вето",
        desc: "После подсказок соперники могут заблокировать одну — команда угадывает без неё."
      },
      randomCategory: {
        title: "Рулетка",
        desc: "Категория подсказок выбирается случайно: еда, животные, страны или профессии."
      },

      // 🟠 СЛОЖНЫЕ — ограничения давят

      shortWords: {
        title: "Ограничение",
        desc: "Каждая подсказка должна содержать не более 5 букв."
      },
      initialOnly: {
        title: "Инициалы",
        desc: "Подсказка — только первые буквы слов. Например: 'Б.К.' вместо 'Большой кот'."
      },
      noRepeatLetters: {
        title: "Уникум",
        desc: "В каждой подсказке все буквы должны быть разными — без повторений."
      },
      noVowels: {
        title: "Липограмма",
        desc: "Запрещено использовать букву 'О' в подсказках."
      },
      blitz: {
        title: "Блиц",
        desc: "Всего 30 секунд на загадывание и отгадывание кода."
      },
      countdown: {
        title: "Обратный отсчёт",
        desc: "Шифровальщик должен назвать подсказку до того, как команда досчитает до 5."
      },
      oneBreath: {
        title: "Один выдох",
        desc: "Все три подсказки нужно произнести на одном дыхании."
      },
      doubleIntercept: {
        title: "Двойной перехват",
        desc: "У противника 2 попытки, чтобы перехватить код."
      },
      suddenDeath: {
        title: "Внезапная смерть",
        desc: "Ваша команда проигрывает раунд, если не расшифрует код сразу."
      },

      // 🔴 ДИСКОМФОРТНЫЕ — физически или социально неловко

      singIt: {
        title: "Певец",
        desc: "Подсказки нужно пропеть — на любой мотив."
      },
      opera: {
        title: "Опера",
        desc: "Шифровальщик говорит подсказки максимально драматично и театрально."
      },
      drawIt: {
        title: "Художник",
        desc: "Вместо слова шифровальщик рисует подсказку за 10 секунд."
      },
      emojiOnly: {
        title: "Эмодзи",
        desc: "Шифровальщик показывает только эмодзи — без слов."
      },
      airDraw: {
        title: "Воздух",
        desc: "Шифровальщик рисует подсказку пальцем в воздухе — буквы, символы, фигуры."
      },
      distance: {
        title: "Расстояние",
        desc: "Шифровальщик показывает руками расстояние — маленькое или большое — как подсказку к каждому слову."
      },
      silence: {
        title: "Немой телефон",
        desc: "Шифровальщик шепчет подсказки только одному игроку — тот передаёт остальным без слов."
      },
      blindGuess: {
        title: "Вслепую",
        desc: "Команда и шифровальщик закрывают глаза после прочтения кода."
      },
      bodyPart: {
        title: "Карта тела",
        desc: "Шифровальщик указывает на часть своего тела как подсказку. Команда интерпретирует."
      },
      faceOnly: {
        title: "Только лицо",
        desc: "Шифровальщик использует только мимику — без слов, жестов рук и звуков."
      },
      actorMode: {
        title: "Актёр",
        desc: "Подсказки нельзя говорить — только показывать жестами и мимикой."
      }
    },
    rules: {
      goalTitle: "Цель игры",
      goalText: "Ваша задача — передавать коды своей команде так, чтобы противники не смогли их перехватить. Одновременно вы должны пытаться взломать коды соперников.",
      victoryText: "Соберите 2 жетона перехвата (правильно угадав код соперника).",
      defeatText: "Получите 2 жетона помех (не угадав свой собственный код).",
      gameplayTitle: "Ход игры",
      step1Title: "Шифрование:",
      step1Text: "В каждом раунде один игрок берет карту с кодом.",
      step2Title: "Подсказки:",
      step2Text: "Шифровальщик придумывает 3 подсказки на основе ключевых слов.",
      step3Title: "Перехват:",
      step3Text: "Команда противников пытается угадать код.",
      step4Title: "Расшифровка:",
      step4Text: "Ваша команда также пытается угадать код.",
      step5Title: "Вскрытие:",
      step5Text: "Шифровальщик называет правильный код."
    }
  }
};

export const SOUND_PATHS = {
  CLICK: 'assets/sounds/click.mp3',
  SWITCH: 'assets/sounds/switch.mp3',
  PICKUP: 'assets/sounds/pickupСard.mp3',
  HOVER: 'assets/sounds/hover.mp3',
  ALARM: 'assets/sounds/alarm.mp3'
};
