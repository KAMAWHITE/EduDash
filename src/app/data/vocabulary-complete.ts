export interface VocabularyItem {
  word: string;
  translation: string;
  definition: string;
  partOfSpeech?: string;
}

export interface UnitComplete {
  id: number;
  title: string;
  partA: VocabularyItem[];
  partB: VocabularyItem[];
}

export const vocabularyData: UnitComplete[] = [
  {
    id: 1,
    title: "I can talk about vocabulary learning",
    partA: [
      { word: "foreign", translation: "иностранный", definition: "from a country that is not your own (a person is a foreigner)", partOfSpeech: "adjective" },
      { word: "gist", translation: "суть", definition: "The gist of sth is the general meaning but not all the details", partOfSpeech: "noun" },
      { word: "text", translation: "текст", definition: "the written part of a book, newspaper, etc.", partOfSpeech: "noun" },
      { word: "recognize sb/sth", translation: "узнавать", definition: "know who sb is or what sth is because you've seen or heard them before. recognition N.", partOfSpeech: "verb" },
      { word: "go through sth", translation: "тщательно просматривать", definition: "read sth carefully from beginning to end", partOfSpeech: "phrasal verb" },
      { word: "identify sth", translation: "определять", definition: "recognize sth and decide what it is", partOfSpeech: "verb" },
      { word: "guess sth", translation: "догадываться", definition: "give an answer to sth without being sure of the facts. guess N.", partOfSpeech: "verb" },
      { word: "context", translation: "контекст", definition: "the words before and after the new word or phrase that help you to understand the meaning", partOfSpeech: "noun" },
      { word: "keep a record of sth", translation: "вести записи", definition: "write sth down to help you remember it. record sth v.", partOfSpeech: "phrase" },
      { word: "make a note of sth", translation: "делать заметку", definition: "write sth down quickly to help you remember it", partOfSpeech: "phrase" },
      { word: "construction", translation: "конструкция", definition: "the way words are used together in a sentence. construct sth v.", partOfSpeech: "noun" },
      { word: "translation", translation: "перевод", definition: "a text that has been changed from one language into another. translate sth v.", partOfSpeech: "noun" }
    ],
    partB: [
      { word: "repeat sth", translation: "повторять", definition: "say sth again. repetition N.", partOfSpeech: "verb" },
      { word: "explain sth", translation: "объяснять", definition: "make sth clear or easy to understand. explanation N.", partOfSpeech: "verb" },
      { word: "pronounce sth", translation: "произносить", definition: "make the sound of a word or letter. pronunciation N.", partOfSpeech: "verb" },
      { word: "opportunity", translation: "возможность", definition: "a time when it is possible to do sth that you want to do. SYN chance", partOfSpeech: "noun" },
      { word: "experiment with sth", translation: "экспериментировать", definition: "try sth to see what result it has", partOfSpeech: "phrase" },
      { word: "make mistakes", translation: "делать ошибки", definition: "NOT do mistakes", partOfSpeech: "phrase" },
      { word: "revise sth", translation: "повторять материал", definition: "study sth again (you do revision)", partOfSpeech: "verb" },
      { word: "method", translation: "метод", definition: "a way of doing sth", partOfSpeech: "noun" },
      { word: "work", translation: "работать (получаться)", definition: "get or have the result you want", partOfSpeech: "verb" }
    ]
  },
  {
    id: 2,
    title: "I can describe my progress and aims",
    partA: [
      { word: "Enthusiastic", translation: "восторженный", definition: "very interested in sth or excited by it. enthusiasm N.", partOfSpeech: "adjective" },
      { word: "Motivated", translation: "мотивированный", definition: "If you are motivated, you really want to do sth. motivation N.", partOfSpeech: "adjective" },
      { word: "after a while", translation: "через некоторое время", definition: "after a period of time", partOfSpeech: "phrase" },
      { word: "improve", translation: "улучшаться", definition: "become better. SYNS get better, make progress. improvement N.", partOfSpeech: "verb" },
      { word: "express sth", translation: "выражать", definition: "say or show what you think or feel", partOfSpeech: "verb" },
      { word: "effectively", translation: "эффективно", definition: "in a way that gives you the result you want. effective ADJ.", partOfSpeech: "adverb" },
      { word: "obvious", translation: "очевидный", definition: "easily seen and understood. SYN clear", partOfSpeech: "adjective" },
      { word: "encouraging", translation: "ободряющий", definition: "If sth is encouraging, it gives you hope and makes you want to continue. encourage v. encouragement N.", partOfSpeech: "adjective" },
      { word: "accurately", translation: "точно", definition: "with no mistakes. accurate ADJ.", partOfSpeech: "adverb" },
      { word: "be aware of sth", translation: "осознавать", definition: "If you are aware of sth, you know about it", partOfSpeech: "phrase" },
      { word: "frustrating", translation: "расстраивающий", definition: "making you annoyed because you cannot do sth you want to do. frustration N.", partOfSpeech: "adjective" }
    ],
    partB: [
      { word: "goal", translation: "цель", definition: "a thing you want to be able to do in the future. SYN aim", partOfSpeech: "noun" },
      { word: "everyday", translation: "повседневный", definition: "normal or usual", partOfSpeech: "adjective" },
      { word: "expand", translation: "расширять", definition: "become bigger or make sth bigger", partOfSpeech: "verb" },
      { word: "a wide range", translation: "широкий диапазон", definition: "a large number of different things. complex not simple; often difficult to understand. SYN complicated", partOfSpeech: "phrase" },
      { word: "fluent", translation: "беглый", definition: "able to speak a foreign language easily and well. fluently ADV.", partOfSpeech: "adjective" },
      { word: "in detail", translation: "подробно", definition: "fully and including a lot of information", partOfSpeech: "phrase" },
      { word: "appropriate", translation: "подходящий", definition: "right or suitable in a particular situation. OPP inappropriate", partOfSpeech: "adjective" },
      { word: "relevant to sth", translation: "относящийся к чему-либо", definition: "useful for and connected to sth. OPP irrelevant", partOfSpeech: "phrase" },
      { word: "specialized", translation: "специализированный", definition: "having or needing a lot of special knowledge", partOfSpeech: "adjective" }
    ]
  },
  {
    id: 3,
    title: "I can understand a learner's dictionary",
    partA: [
      { word: "definition", translation: "определение", definition: "an exact statement of what a word or phrase means. define sth v.", partOfSpeech: "noun" },
      { word: "avoid doing sth", translation: "избегать", definition: "If you avoid doing sth, you try not to do or experience it", partOfSpeech: "phrase" },
      { word: "idiom", translation: "идиома", definition: "a group of words whose meaning is different from the meanings of the individual words (also expression)", partOfSpeech: "noun" },
      { word: "entry", translation: "запись, статья", definition: "one of a list of items included in a dictionary, list, etc. (There are three dictionary entries on this page.)", partOfSpeech: "noun" },
      { word: "provide sth", translation: "предоставлять", definition: "give sth to sb or make sth available for sb", partOfSpeech: "verb" },
      { word: "style", translation: "стиль", definition: "the way sth is written or spoken (e.g. an informal style, a formal style)", partOfSpeech: "noun" },
      { word: "for instance", translation: "например", definition: "SYN for example", partOfSpeech: "phrase" },
      { word: "slang", translation: "сленг", definition: "very informal words or phrases used in spoken language", partOfSpeech: "noun" },
      { word: "offensive", translation: "оскорбительный", definition: "rude and likely to upset sb. offend sb v.", partOfSpeech: "adjective" },
      { word: "symbol", translation: "символ", definition: "a letter, number, or sign that has a particular meaning (e.g. the symbol /ʃ/ is pronounced 'sh')", partOfSpeech: "noun" },
      { word: "syllable", translation: "слог", definition: "a part of a word which contains a vowel sound", partOfSpeech: "noun" },
      { word: "relate sth to sth", translation: "связывать", definition: "connect sth to sth. related ADJ.", partOfSpeech: "phrase" },
      { word: "build sth", translation: "строить, увеличивать", definition: "make sth bigger; increase sth. select sth SYN choose sth (but select is more formal). selection N.", partOfSpeech: "verb" }
    ],
    partB: []
  },
  {
    id: 4,
    title: "I can talk about English punctuation",
    partA: [
      { word: "full stop", translation: "точка", definition: ".", partOfSpeech: "noun" },
      { word: "comma", translation: "запятая", definition: ",", partOfSpeech: "noun" },
      { word: "colon", translation: "двоеточие", definition: ":", partOfSpeech: "noun" },
      { word: "semicolon", translation: "точка с запятой", definition: ";", partOfSpeech: "noun" },
      { word: "question mark", translation: "вопросительный знак", definition: "?", partOfSpeech: "noun" },
      { word: "exclamation mark", translation: "восклицательный знак", definition: "!", partOfSpeech: "noun" },
      { word: "apostrophe", translation: "апостроф", definition: "'", partOfSpeech: "noun" },
      { word: "hyphen", translation: "дефис", definition: "-", partOfSpeech: "noun" },
      { word: "dash", translation: "тире", definition: "—", partOfSpeech: "noun" },
      { word: "brackets", translation: "скобки", definition: "()", partOfSpeech: "noun" },
      { word: "slash", translation: "косая черта", definition: "/", partOfSpeech: "noun" },
      { word: "quotation marks", translation: "кавычки", definition: "\"\"", partOfSpeech: "noun" }
    ],
    partB: [
      { word: "abbreviation", translation: "аббревиатура", definition: "a short form of a word (e.g. a.m. is an abbreviation meaning 'in the morning')", partOfSpeech: "noun" },
      { word: "Capital letter", translation: "заглавная буква", definition: "A B C are capital letters (abc are small letters)", partOfSpeech: "noun" },
      { word: "Pause", translation: "пауза", definition: "a short period of time when sb stops talking", partOfSpeech: "noun" },
      { word: "Separate sb/sth", translation: "разделять", definition: "keep people or things away from each other. SYN divide sb/sth", partOfSpeech: "verb" },
      { word: "List", translation: "список", definition: "a series of names, items, or numbers (e.g. a shopping list, a list of countries)", partOfSpeech: "noun" },
      { word: "Omit sth", translation: "пропускать", definition: "FML If you omit sth, you don't include it. SYN leave sth out", partOfSpeech: "verb" },
      { word: "Interrupt sth", translation: "прерывать", definition: "occur in the middle of sth and stop it continuing", partOfSpeech: "verb" },
      { word: "Details", translation: "детали", definition: "small pieces of information about sth", partOfSpeech: "noun" },
      { word: "Instead of sb/sth", translation: "вместо", definition: "in the place of sb/sth", partOfSpeech: "phrase" },
      { word: "Connect sth", translation: "соединять", definition: "put two or more things together. SYN join sth", partOfSpeech: "verb" },
      { word: "Such as", translation: "такой как", definition: "You use such as to introduce an example. SYN like", partOfSpeech: "phrase" },
      { word: "Alternative", translation: "альтернатива", definition: "one of two or more things that you can choose between", partOfSpeech: "noun" }
    ]
  },
  {
    id: 5,
    title: "I can talk about appearance",
    partA: [
      { word: "male", translation: "мужской", definition: "Men and boys are male, women and girls are female (a person's sex is male or female)", partOfSpeech: "adjective" },
      { word: "Well built", translation: "хорошо сложенный", definition: "with a solid, strong body. SYN stocky", partOfSpeech: "adjective" },
      { word: "Skinny", translation: "худой", definition: "very thin, but not in an attractive way", partOfSpeech: "adjective" },
      { word: "In good/bad shape", translation: "в хорошей/плохой форме", definition: "in good/bad physical condition", partOfSpeech: "phrase" },
      { word: "Plump", translation: "полноватый", definition: "quite fat, in a nice way", partOfSpeech: "adjective" },
      { word: "Fattish", translation: "довольно толстый", definition: "quite fat", partOfSpeech: "adjective" },
      { word: "clean-shaven", translation: "чисто выбритый", definition: "without a beard or moustache", partOfSpeech: "adjective" }
    ],
    partB: [
      { word: "be pregnant", translation: "быть беременной", definition: "SYN be expecting a baby", partOfSpeech: "phrase" },
      { word: "Pretty", translation: "симпатичный", definition: "attractive and nice to look at (used especially about girls or young women)", partOfSpeech: "adjective" },
      { word: "smooth", translation: "гладкий", definition: "with a completely flat surface. OPP rough", partOfSpeech: "adjective" },
      { word: "Skin", translation: "кожа", definition: "Your skin covers your body", partOfSpeech: "noun" },
      { word: "Tanned", translation: "загорелый", definition: "having brown skin after spending time in the sun. tan N.", partOfSpeech: "adjective" },
      { word: "slim", translation: "стройный", definition: "thin in an attractive way. SYN slender", partOfSpeech: "adjective" },
      { word: "Figure", translation: "фигура", definition: "the shape of a woman's body", partOfSpeech: "noun" },
      { word: "Appearance", translation: "внешность", definition: "the way sb looks", partOfSpeech: "noun" },
      { word: "Go grey OR white", translation: "поседеть", definition: "become grey-haired or white-haired", partOfSpeech: "phrase" },
      { word: "Neat", translation: "аккуратный", definition: "tidy and carefully arranged", partOfSpeech: "adjective" },
      { word: "Contact lenses", translation: "контактные линзы", definition: "small round pieces of plastic you wear in your eyes to help you see better", partOfSpeech: "noun" },
      { word: "Tell sth", translation: "��азличать", definition: "know or guess sth", partOfSpeech: "verb" }
    ]
  },
  {
    id: 6,
    title: "I can talk about character",
    partA: [
      { word: "see sb as sth", translation: "видеть кого-то как", definition: "imagine or think of sb in a particular way", partOfSpeech: "phrase" },
      { word: "ambitious", translation: "амбициозный", definition: "having a strong desire to do well or be successful. OPP unambitious. ambition N.", partOfSpeech: "adjective" },
      { word: "self-confident", translation: "уверенный в себе", definition: "feeling sure about your own ability. OPP insecure", partOfSpeech: "adjective" },
      { word: "generous", translation: "щедрый", definition: "happy to give more money and help than is usual, OPP mean. generosity N.", partOfSpeech: "adjective" },
      { word: "impatient", translation: "нетерпеливый", definition: "not able to stay calm and wait for sth/sb. OPP patient. patience N.", partOfSpeech: "adjective" },
      { word: "arrogant", translation: "высокомерный", definition: "thinking you are better than other people. OPP modest. arrogance N.", partOfSpeech: "adjective" },
      { word: "aggressive", translation: "агрессивный", definition: "likely to fight or argue. aggression N.", partOfSpeech: "adjective" },
      { word: "cheerful", translation: "жизнерадостный", definition: "feeling happy", partOfSpeech: "adjective" },
      { word: "easy-going", translation: "спокойный", definition: "relaxed and not worried by what other people do", partOfSpeech: "adjective" },
      { word: "energy", translation: "энергия", definition: "the ability to be very active without getting tired. energetic ADJ.", partOfSpeech: "noun" },
      { word: "responsible", translation: "ответственный", definition: "able to act sensibly and intelligently. OPP irresponsible", partOfSpeech: "adjective" },
      { word: "honest", translation: "честный", definition: "always telling the truth. OPP dishonest. honesty N.", partOfSpeech: "adjective" },
      { word: "hard-working", translation: "трудолюбивый", definition: "able to work with effort and for a long time. OPP lazy", partOfSpeech: "adjective" },
      { word: "tolerant", translation: "толерантный", definition: "able to accept ideas you don't agree with. OPP intolerant. tolerance N.", partOfSpeech: "adjective" },
      { word: "dull", translation: "скучный", definition: "boring", partOfSpeech: "adjective" },
      { word: "sense of humour", translation: "чувство юмора", definition: "the ability to laugh at things and see when sth is funny", partOfSpeech: "phrase" }
    ],
    partB: []
  },
  {
    id: 7,
    title: "I can describe my feelings",
    partA: [
      { word: "thrilled", translation: "в восторге", definition: "very happy and excited. SYN delighted", partOfSpeech: "adjective" },
      { word: "furious", translation: "в ярости", definition: "very angry", partOfSpeech: "adjective" },
      { word: "astonished", translation: "изумленный", definition: "very surprised. SYN amazed", partOfSpeech: "adjective" },
      { word: "heartbroken", translation: "с разбитым сердцем", definition: "very sad and emotionally upset", partOfSpeech: "adjective" },
      { word: "terrified", translation: "в ужасе", definition: "very frightened. SYN scared stiff INF", partOfSpeech: "adjective" },
      { word: "miserable", translation: "несчастный", definition: "unhappy and depressed. SYN fed up INF", partOfSpeech: "adjective" },
      { word: "proud", translation: "гордый", definition: "pleased about sth you or other people have done", partOfSpeech: "adjective" },
      { word: "jealous", translation: "ревнивый / завистливый", definition: "1) angry or sad because you're afraid of losing sb's love. 2) angry or sad because sb has sth you don't have. SYN envious", partOfSpeech: "adjective" },
      { word: "anxious", translation: "беспокойный", definition: "worried and afraid", partOfSpeech: "adjective" },
      { word: "upset", translation: "расстроенный", definition: "sad and angry because of sth that has happened", partOfSpeech: "adjective" }
    ],
    partB: [
      { word: "emotional", translation: "эмоциональный", definition: "having strong feelings, and often showing them. emotion N.", partOfSpeech: "adjective" },
      { word: "show your feelings", translation: "показывать свои чувства", definition: "express your feelings openly. OPP hide your feelings", partOfSpeech: "phrase" },
      { word: "upset sb", translation: "расстраивать кого-то", definition: "make sb unhappy", partOfSpeech: "verb" },
      { word: "be in a bad mood", translation: "быть в плохом настроении", definition: "feel angry or unhappy at a particular time. OPP be in a good mood", partOfSpeech: "phrase" },
      { word: "hurt sb's feelings", translation: "задеть чьи-то чувства", definition: "say sth that makes sb unhappy", partOfSpeech: "phrase" },
      { word: "moody", translation: "капризный", definition: "If you are moody, you often change and become angry or unhappy for no obvious reason", partOfSpeech: "adjective" },
      { word: "sympathetic", translation: "сочувствующий", definition: "kind and showing you understand sb's problems (sympathetic doesn't mean 'friendly' or 'nice' in English)", partOfSpeech: "adjective" },
      { word: "supportive", translation: "поддерживающий", definition: "giving help to sb who has a problem", partOfSpeech: "adjective" }
    ]
  },
  {
    id: 8,
    title: "I can talk about relationships",
    partA: [
      { word: "friendship", translation: "дружба", definition: "the relationship between people who are friends", partOfSpeech: "noun" },
      { word: "make friends", translation: "заводить друзей", definition: "form friendly relationships", partOfSpeech: "phrase" },
      { word: "get on (well) with sb", translation: "ладить с кем-то", definition: "have a good relationship with sb. OPP not get on with sb", partOfSpeech: "phrase" },
      { word: "rely on sb", translation: "полагаться на кого-то", definition: "feel sure that sb will do what they say they will do. SYN depend on sb. reliable ADJ", partOfSpeech: "phrase" },
      { word: "trust sb", translation: "доверять кому-то", definition: "believe sb is good and won't hurt you", partOfSpeech: "verb" },
      { word: "loyal", translation: "верный", definition: "being a friend to sb, even in difficult times. OPP disloyal", partOfSpeech: "adjective" },
      { word: "sociable", translation: "общительный", definition: "A sociable person likes the company of other people. OPP antisocial", partOfSpeech: "adjective" },
      { word: "keep in touch", translation: "поддерживать связь", definition: "(of two or more people) stay in contact by speaking or writing to each other", partOfSpeech: "phrase" }
    ],
    partB: [
      { word: "get to know sb", translation: "узнавать кого-то", definition: "meet sb a number of times and become friends", partOfSpeech: "phrase" },
      { word: "one another", translation: "друг друга", definition: "each other", partOfSpeech: "phrase" },
      { word: "get together", translation: "собираться вместе", definition: "(of two or more people) meet for a social reason", partOfSpeech: "phrase" },
      { word: "go wrong", translation: "пойти не так", definition: "used when a problem happens in a situation or relationship", partOfSpeech: "phrase" },
      { word: "realize sth", translation: "осознавать", definition: "begin to understand sth that you didn't know before", partOfSpeech: "verb" },
      { word: "have nothing in common", translation: "не иметь ничего общего", definition: "(of two people) have no interests that are the same. OPP have a lot in common", partOfSpeech: "phrase" },
      { word: "regret sth / doing sth", translation: "сожалеть о чем-то", definition: "feel sorry about sth you did or didn't do", partOfSpeech: "verb" },
      { word: "split up with sb", translation: "расстаться с кем-то", definition: "stop being in a romantic relationship with sb", partOfSpeech: "phrase" },
      { word: "go out with sb", translation: "встречаться с кем-то", definition: "have sb as a boyfriend or girlfriend", partOfSpeech: "phrase" },
      { word: "in a (serious) relationship", translation: "в (серьезных) отношениях", definition: "having a long-term boyfriend or girlfriend", partOfSpeech: "phrase" },
      { word: "fall out with sb", translation: "поссориться с кем-то", definition: "argue with sb and stop being friendly with them", partOfSpeech: "phrase" }
    ]
  },
  {
    id: 9,
    title: "I can talk about families",
    partA: [
      { word: "only child", translation: "единственный ребенок", definition: "a child with no brothers or sisters", partOfSpeech: "noun" },
      { word: "single parent", translation: "одинокий родитель", definition: "a mother or father who looks after their children alone", partOfSpeech: "noun" },
      { word: "foster parent", translation: "приемный родитель", definition: "sb who looks after another person's child in their home for a time", partOfSpeech: "noun" },
      { word: "adopt a child", translation: "усыновить ребенка", definition: "take sb's child into your family and legally make them your child", partOfSpeech: "phrase" },
      { word: "get divorced", translation: "развестись", definition: "legally end your marriage. SYN get a divorce", partOfSpeech: "phrase" },
      { word: "support sb", translation: "поддерживать кого-то", definition: "help someone live by giving them money, food, or a home", partOfSpeech: "verb" },
      { word: "bring sb up", translation: "воспитывать кого-то", definition: "look after a child and teach them how to live", partOfSpeech: "phrase" },
      { word: "stepfather", translation: "отчим", definition: "a man who has married your mother but is not your father (related words: stepmother, stepson, stepdaughter, stepbrother, stepsister)", partOfSpeech: "noun" },
      { word: "half-brother, half-sister", translation: "сводный брат, сводная сестра", definition: "a brother or sister who has either the same mother or the same father as you", partOfSpeech: "noun" }
    ],
    partB: [
      { word: "be related to sb", translation: "быть родственником кому-то", definition: "be in the same family as sb. relative N. SYN relation", partOfSpeech: "phrase" },
      { word: "member", translation: "член", definition: "a person who is in a group such as a family or a club", partOfSpeech: "noun" },
      { word: "royal", translation: "королевский", definition: "relating to a king or queen", partOfSpeech: "adjective" },
      { word: "ancestor", translation: "предок", definition: "a person in your family who lived a long time ago", partOfSpeech: "noun" },
      { word: "immigrant", translation: "иммигрант", definition: "a person who comes to a foreign country to live there", partOfSpeech: "noun" },
      { word: "emigrate from... to...", translation: "эмигрировать из... в...", definition: "leave your country in order to live in another", partOfSpeech: "verb" },
      { word: "previous", translation: "предыдущий", definition: "happening before the one you are talking about", partOfSpeech: "adjective" },
      { word: "generation", translation: "поколение", definition: "all the people in a family born at about the same time", partOfSpeech: "noun" },
      { word: "originally", translation: "изначально", definition: "in the beginning, before other things happened", partOfSpeech: "adverb" },
      { word: "look like sb", translation: "быть похожим на кого-то", definition: "have the same appearance as sb", partOfSpeech: "phrase" },
      { word: "take after sb", translation: "пойти в кого-то", definition: "be like an older member of your family", partOfSpeech: "phrase" }
    ]
  },
  {
    id: 10,
    title: "I can talk about weddings and funerals",
    partA: [
      { word: "choose sth", translation: "выбирать", definition: "PT chose PP chosen decide which thing you want. choice N.", partOfSpeech: "verb" },
      { word: "ceremony", translation: "церемония", definition: "a formal public event", partOfSpeech: "noun" },
      { word: "religious", translation: "религиозный", definition: "A religious ceremony takes place in a church, mosque, temple, etc. religion N.", partOfSpeech: "adjective" },
      { word: "civil", translation: "гражданский", definition: "A civil ceremony is a non-religious one", partOfSpeech: "adjective" },
      { word: "wedding", translation: "свадьба", definition: "a time when a man and woman get married", partOfSpeech: "noun" },
      { word: "Rings", translation: "кольца", definition: "wedding rings", partOfSpeech: "noun" },
      { word: "wedding reception", translation: "свадебный прием", definition: "a meal and/or party after a wedding", partOfSpeech: "noun" },
      { word: "traditional", translation: "традиционный", definition: "A traditional thing is sth that people have done for a long time", partOfSpeech: "adjective" },
      { word: "make a speech", translation: "произнести речь", definition: "give a formal talk to a lot of people at a special event", partOfSpeech: "phrase" },
      { word: "drink a toast to sb", translation: "поднять тост за кого-то", definition: "raise a glass of wine, etc. to wish sb success or happiness", partOfSpeech: "phrase" },
      { word: "wish sb sth", translation: "пожелать кому-то чего-то", definition: "say that you hope good things will happen to sb", partOfSpeech: "phrase" },
      { word: "honeymoon", translation: "медовый месяц", definition: "a holiday for a couple who have just got married", partOfSpeech: "noun" },
      { word: "celebrate sth", translation: "праздновать", definition: "have a special meal, party, etc. to show you are happy about sth", partOfSpeech: "verb" },
      { word: "anniversary", translation: "годовщина", definition: "the date on which sth happened the previous year or in the past", partOfSpeech: "noun" }
    ],
    partB: [
      { word: "die (die of an illness)", translation: "умереть", definition: "stop living. death N, dead ADJ", partOfSpeech: "verb" },
      { word: "widow", translation: "вдова", definition: "a woman whose husband has died", partOfSpeech: "noun" },
      { word: "widower", translation: "вдовец", definition: "a man whose wife has died", partOfSpeech: "noun" },
      { word: "funeral", translation: "похороны", definition: "a ceremony after sb dies", partOfSpeech: "noun" },
      { word: "bury sb", translation: "хоронить кого-то", definition: "put a dead body in the ground. burial N", partOfSpeech: "verb" },
      { word: "cremate sb", translation: "кремировать кого-то", definition: "burn the body of a dead person as part of a funeral. cremation N", partOfSpeech: "verb" },
      { word: "cemetery", translation: "кладбище", definition: "a place where dead people are buried", partOfSpeech: "noun" },
      { word: "will", translation: "завещание", definition: "a document that says who will have your money or things when you die", partOfSpeech: "noun" },
      { word: "inherit sth", translation: "наследовать что-то", definition: "receive money or things from sb when they die. inheritance N", partOfSpeech: "verb" }
    ]
  }
];
