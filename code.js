// ==================== TRANSLATIONS ====================
const UI_TEXT = {
  ru: {
    headerTitle: "Старый город Иерусалима",
    headerSubtitle: "טל מאדענס",
    headerMenuLabel: "В меню",
    setupHeading: "Тайны Старого города",
    setupSubheading: "Интерактивная викторина об истории, воротах, кварталах и святынях Старого города Иерусалима",
    langLabel: "1. Выберите язык игры",
    teamCountLabel: "2. Количество команд (1–4)",
    teamNamesLabel: "3. Названия команд",
    startBtnText: "Начать игру",
    defaultTeam: "Команда",
    teamPlaceholder: "Название команды",
    questionsPlan: (total, perTeam, count) =>
      count === 1
        ? `${total} вопросов для игрока`
        : `${total} вопросов (по ${perTeam} на команду)`,
    questionCounter: (curr, total) => `Вопрос ${curr} из ${total}`,
    turnLabel: (name) => `Ход: ${name}`,
    timerLabel: "Время:",
    correctTitle: "Верно! +1 балл",
    wrongTitle: "Неверно! 0 баллов",
    timeoutTitle: "Время вышло! 0 баллов",
    nextBtnText: "Следующий вопрос",
    finishBtnText: "Итоги игры",
    winnerHeading: "Игра окончена!",
    singleWinner: (name, score, asked) => `Победитель: ${name} (${score} из ${asked})`,
    tieWinner: (names, score, asked) => `Ничья! Лидеры: ${names} (${score} из ${asked})`,
    soloResult: (name, score, asked) => `${name}: ${score} правильных ответов из ${asked}`,
    teamScoreSub: (score, asked) => `Правильных ответов: ${score} из ${asked}`,
    pointsShort: (score, asked) => `${score} / ${asked}`,
    backToMenuText: "В главное меню",
    confirmMenu: "Вернуться в начальное меню? Текущий прогресс игры будет сброшен.",
    footerText: "Старый город Иерусалима • טל מאדענס"
  },
  he: {
    headerTitle: "העיר העתיקה בירושלים",
    headerSubtitle: "טל מאדענס",
    headerMenuLabel: "לתפריט",
    setupHeading: "סודות העיר העתיקה",
    setupSubheading: "חידון אינטראקטיבי על ההיסטוריה, השערים, הרבעים והאתרים של העיר העתיקה בירושלים",
    langLabel: "1. בחרו שפת משחק",
    teamCountLabel: "2. מספר קבוצות (1–4)",
    teamNamesLabel: "3. שמות הקבוצות",
    startBtnText: "התחל משחק",
    defaultTeam: "קבוצה",
    teamPlaceholder: "שם הקבוצה",
    questionsPlan: (total, perTeam, count) =>
      count === 1
        ? `${total} שאלות לשחקן`
        : `${total} שאלות (${perTeam} לכל קבוצה)`,
    questionCounter: (curr, total) => `שאלה ${curr} מתוך ${total}`,
    turnLabel: (name) => `תור: ${name}`,
    timerLabel: "זמן:",
    correctTitle: "תשובה נכונה! +1 נקודה",
    wrongTitle: "תשובה שגויה! 0 נקודות",
    timeoutTitle: "נגמר הזמן! 0 נקודות",
    nextBtnText: "לשאלה הבאה",
    finishBtnText: "תוצאות המשחק",
    winnerHeading: "המשחק הסתיים!",
    singleWinner: (name, score, asked) => `המנצחת: ${name} (${score} מתוך ${asked})`,
    tieWinner: (names, score, asked) => `תיקו! המובילות: ${names} (${score} מתוך ${asked})`,
    soloResult: (name, score, asked) => `${name}: ${score} תשובות נכונות מתוך ${asked}`,
    teamScoreSub: (score, asked) => `תשובות נכונות: ${score} מתוך ${asked}`,
    pointsShort: (score, asked) => `${score} / ${asked}`,
    backToMenuText: "חזרה לתפריט הראשי",
    confirmMenu: "לחזור לתפריט הראשי? התקדמות המשחק הנוכחי תימחק.",
    footerText: "העיר העתיקה בירושלים • טל מאדענס"
  },
  en: {
    headerTitle: "Old City of Jerusalem",
    headerSubtitle: "טל מאדענס",
    headerMenuLabel: "Menu",
    setupHeading: "Secrets of the Old City",
    setupSubheading: "An interactive quiz on the history, gates, quarters, and landmarks of Jerusalem's Old City",
    langLabel: "1. Select Game Language",
    teamCountLabel: "2. Number of Teams (1–4)",
    teamNamesLabel: "3. Team Names",
    startBtnText: "Start Game",
    defaultTeam: "Team",
    teamPlaceholder: "Team name",
    questionsPlan: (total, perTeam, count) =>
      count === 1
        ? `${total} questions for the player`
        : `${total} questions (${perTeam} per team)`,
    questionCounter: (curr, total) => `Question ${curr} of ${total}`,
    turnLabel: (name) => `Turn: ${name}`,
    timerLabel: "Time:",
    correctTitle: "Correct! +1 point",
    wrongTitle: "Incorrect! 0 points",
    timeoutTitle: "Time's up! 0 points",
    nextBtnText: "Next Question",
    finishBtnText: "Final Results",
    winnerHeading: "Game Over!",
    singleWinner: (name, score, asked) => `Winner: ${name} (${score} out of ${asked})`,
    tieWinner: (names, score, asked) => `It's a tie! Leaders: ${names} (${score} out of ${asked})`,
    soloResult: (name, score, asked) => `${name}: ${score} correct answers out of ${asked}`,
    teamScoreSub: (score, asked) => `Correct answers: ${score} out of ${asked}`,
    pointsShort: (score, asked) => `${score} / ${asked}`,
    backToMenuText: "Back to Main Menu",
    confirmMenu: "Return to the main menu? Current game progress will be lost.",
    footerText: "Old City of Jerusalem • טל מאדענס"
  }
};

// ==================== 24 OLD CITY OF JERUSALEM QUESTIONS ====================
const QUESTIONS = [
  {
    category: { ru: "Стены и фортификация", he: "חומות וביצורים", en: "Walls & Fortifications" },
    q: {
      ru: "Какой правитель приказал возвести нынешние крепостные стены вокруг Старого города в XVI веке?",
      he: "איזה שליט הורה לבנות את חומות העיר העתיקה הקיימות כיום במאה ה-16?",
      en: "Which ruler ordered the construction of the current walls around the Old City in the 16th century?"
    },
    options: {
      ru: ["Сулейман Великолепный", "Салах ад-Дин", "Император Адриан", "Царь Ирод Великий"],
      he: ["סולימאן המפואר", "צלאח א-דין", "הקיסר אדריאנוס", "המלך הורדוס"],
      en: ["Suleiman the Magnificent", "Saladin", "Emperor Hadrian", "King Herod the Great"]
    },
    correct: 0,
    exp: {
      ru: "Османский султан Сулейман Великолепный построил нынешние стены Старого города в 1537–1541 годах.",
      he: "הסולטאן העות'מאני סולימאן המפואר בנה את החומות הקיימות בין השנים 1537–1541.",
      en: "Ottoman Sultan Suleiman the Magnificent built the present walls between 1537 and 1541."
    }
  },
  {
    category: { ru: "Ворота Старого города", he: "שערי העיר העתיקה", en: "Old City Gates" },
    q: {
      ru: "Сколько всего ворот насчитывается в стенах Старого города, если считать единственные замурованные?",
      he: "כמה שערים בסך הכול יש בחומות העיר העתיקה, כולל השער היחיד שחסום באבן?",
      en: "How many gates exist in the Old City walls in total, including the single stone-sealed gate?"
    },
    options: {
      ru: ["8 ворот", "7 ворот", "10 ворот", "6 ворот"],
      he: ["8 שערים", "7 שערים", "10 שערים", "6 שערים"],
      en: ["8 gates", "7 gates", "10 gates", "6 gates"]
    },
    correct: 0,
    exp: {
      ru: "В стенах Старого города 8 ворот: 7 открытых (Яффские, Дамасские, Львиные, Сионские, Мусорные, Новые, Цветочные) и 1 замурованные — Золотые ворота.",
      he: "בחומות העיר העתיקה יש 8 שערים: 7 פתוחים (יפו, שכם, האריות, ציון, האשפות, החדש, הפרחים) ואחד חסום — שער הרחמים.",
      en: "There are 8 gates in total: 7 open gates and 1 sealed gate — the Golden Gate (Gate of Mercy)."
    }
  },
  {
    category: { ru: "Ворота Старого города", he: "שערי העיר העתיקה", en: "Old City Gates" },
    q: {
      ru: "Какие ворота Старого города полностью замурованы камнем со времён османского правления?",
      he: "איזה שער בחומות העיר העתיקה חסום באבן מאז התקופה העות'מאנית?",
      en: "Which gate in the Old City walls has been sealed with stone since the Ottoman era?"
    },
    options: {
      ru: ["Золотые ворота", "Новые ворота", "Сионские ворота", "Цветочные ворота"],
      he: ["שער הרחמים", "השער החדש", "שער ציון", "שער הפרחים"],
      en: ["The Golden Gate", "The New Gate", "The Zion Gate", "Herod's Gate"]
    },
    correct: 0,
    exp: {
      ru: "Золотые ворота (Шаар ха-Рахамим) в восточной стене были заложены камнем по приказу султана Сулеймана в 1541 году.",
      he: "שער הרחמים שבחומה המזרחית נחסם באבן בפקודת הסולטאן סולימאן בשנת 1541.",
      en: "The Golden Gate (Gate of Mercy) on the eastern wall was sealed by Sultan Suleiman in 1541."
    }
  },
  {
    category: { ru: "Кварталы", he: "הרבעים", en: "The Quarters" },
    q: {
      ru: "Какой из четырёх традиционных кварталов Старого города занимает наибольшую территорию?",
      he: "איזה מארבעת הרבעים המסורתיים של העיר העתיקה משתרע על השטח הגדול ביותר?",
      en: "Which of the four traditional quarters of the Old City covers the largest area?"
    },
    options: {
      ru: ["Мусульманский квартал", "Еврейский квартал", "Христианский квартал", "Армянский квартал"],
      he: ["הרובע המוסלמי", "הרובע היהודי", "הרובע הנוצרי", "הרובע הארמני"],
      en: ["The Muslim Quarter", "The Jewish Quarter", "The Christian Quarter", "The Armenian Quarter"]
    },
    correct: 0,
    exp: {
      ru: "Мусульманский квартал расположен в северо-восточной части Старого города и является самым крупным по площади и населению.",
      he: "הרובע המוסלמי נמצא בצפון-מזרח העיר העתיקה והוא הגדול ביותר בשטחו ובאוכלוסייתו.",
      en: "Located in the northeast, the Muslim Quarter is the largest in both area and population."
    }
  },
  {
    category: { ru: "Кварталы", he: "הרבעים", en: "The Quarters" },
    q: {
      ru: "Какой из четырёх кварталов Старого города является самым маленьким по площади?",
      he: "איזה מארבעת הרבעים המסורתיים של העיר העתיקה הוא הקטן ביותר בשטחו?",
      en: "Which of the four traditional quarters of the Old City is the smallest in area?"
    },
    options: {
      ru: ["Армянский квартал", "Еврейский квартал", "Христианский квартал", "Мусульманский квартал"],
      he: ["הרובע הארמני", "הרובע היהודי", "הרובע הנוצרי", "הרובע המוסלמי"],
      en: ["The Armenian Quarter", "The Jewish Quarter", "The Christian Quarter", "The Muslim Quarter"]
    },
    correct: 0,
    exp: {
      ru: "Армянский квартал в юго-западной части Старого города — самый маленький, и значительная его часть закрыта для посторонних.",
      he: "הרובע הארמני בדרום-מערב העיר העתיקה הוא הקטן ביותר, וחלק ניכר ממנו סגור למבקרים.",
      en: "Located in the southwest, the Armenian Quarter is the smallest and most secluded of the four quarters."
    }
  },
  {
    category: { ru: "Археология", he: "ארכיאולוגיה", en: "Archaeology" },
    q: {
      ru: "Что такое древняя улица Кардо, руины которой сохранились в Еврейском квартале?",
      he: "מהו ה'קארדו' העתיק ששרידיו נחשפו בלב הרובע היהודי?",
      en: "What was the ancient 'Cardo', whose remains are preserved in the Jewish Quarter?"
    },
    options: {
      ru: ["Главная улица с колоннами", "Подземный водный туннель", "Древний амфитеатр города", "Крепостной ров у стены"],
      he: ["רחוב ראשי עם עמודים", "מנהרת מים תת-קרקעית", "אמפיתיאטרון עתיק בעיר", "חפיר הגנה ליד החומה"],
      en: ["A main colonnaded street", "An underground water tunnel", "An ancient city amphitheater", "A defensive moat by the wall"]
    },
    correct: 0,
    exp: {
      ru: "Кардо (Cardo Maximus) — главная торговая улица с колоннадами, проложенная с севера на юг в римско-византийскую эпоху.",
      he: "הקארדו היה הרחוב הראשי והמסחרי המעוטר בעמודים שחצה את העיר מצפון לדרום בתקופה הרומית-ביזנטית.",
      en: "The Cardo Maximus was the main north-south colonnaded avenue built during the Roman-Byzantine period."
    }
  },
  {
    category: { ru: "Древний Иерусалим", he: "ירושלים הקדומה", en: "Ancient Jerusalem" },
    q: {
      ru: "С какой целью царь Хизкиягу (Езекия) приказал прорубить подземный туннель в скале?",
      he: "לאיזו מטרה חצב המלך חזקיהו את הנקבה התת-קרקעית בסלע?",
      en: "For what purpose did King Hezekiah order the carving of an underground rock tunnel?"
    },
    options: {
      ru: ["Подать воду внутрь стен", "Спрятать храмовую казну", "Связать дворец с Храмом", "Вывести войско в тыл"],
      he: ["להזרים מים לתוך העיר", "להסתיר את אוצרות המקדש", "לחבר את הארמון למקדש", "להוציא לוחמים לעורף"],
      en: ["To bring water inside walls", "To hide Temple treasures", "To link palace and Temple", "To move troops secretly"]
    },
    correct: 0,
    exp: {
      ru: "Туннель Хизкиягу отвёл воды источника Гихон внутрь укреплённого города к Силоамскому водоёму перед ассирийской осадой.",
      he: "נקבת חזקיהו הובילה את מי מעיין הגיחון אל בריכת השילוח שבתוך החומות לקראת המצור האשורי.",
      en: "Hezekiah's Tunnel diverted the Gihon Spring waters into the walled city to the Pool of Siloam before the Assyrian siege."
    }
  },
  {
    category: { ru: "Древний Иерусалим", he: "ירושלים הקדומה", en: "Ancient Jerusalem" },
    q: {
      ru: "В какой стране сегодня хранится подлинная Силоамская надпись из туннеля Хизкиягу?",
      he: "איזו מדינה מחזיקה כיום בכתובת השילוח המקורית שנמצאה בנקבת חזקיהו?",
      en: "Which country currently holds the original Siloam Inscription found in Hezekiah's Tunnel?"
    },
    options: {
      ru: ["Турция", "Израиль", "Великобритания", "Германия"],
      he: ["טורקיה", "ישראל", "בריטניה", "גרמניה"],
      en: ["Turkey", "Israel", "United Kingdom", "Germany"]
    },
    correct: 0,
    exp: {
      ru: "Надпись была обнаружена в 1880 году, когда Иерусалим входил в Османскую империю, и сегодня хранится в Археологическом музее Стамбула.",
      he: "הכתובת התגלתה ב-1880 בתקופת השלטון העות'מאני, והיום היא מוצגת במוזיאון לארכיאולוגיה באיסטנבול שבטורקיה.",
      en: "Discovered in 1880 during Ottoman rule, the original inscription is kept in the Istanbul Archaeology Museums in Turkey."
    }
  },
  {
    category: { ru: "Архитектура и святыни", he: "אדריכלות ואתרים", en: "Architecture & Landmarks" },
    q: {
      ru: "Чем на самом деле является Стена Плача (Котель) с точки зрения древней архитектуры?",
      he: "מה היה תפקידו המקורי של הכותל המערבי מבחינה הנדסית ואדריכלית?",
      en: "What was the original architectural function of the Western Wall (Kotel)?"
    },
    options: {
      ru: ["Подпорная стена горы", "Стена Святая Святых", "Внешняя стена города", "Стена царского дворца"],
      he: ["קיר תמך להר הבית", "קיר קודש הקודשים", "חומת העיר החיצונית", "קיר ארמון המלך"],
      en: ["A retaining wall of the mount", "Wall of the Holy of Holies", "The outer city wall", "Wall of the royal palace"]
    },
    correct: 0,
    exp: {
      ru: "Котель — это западная подпорная стена, возведённая царем Иродом для расширения площади Храмовой горы.",
      he: "הכותל המערבי הוא קיר התמך המערבי שבנה המלך הורדוס כדי להרחיב את רחבת הר הבית.",
      en: "The Western Wall is the western retaining wall built by King Herod to expand the Temple Mount plaza."
    }
  },
  {
    category: { ru: "Крепости", he: "מצודות", en: "Fortresses" },
    q: {
      ru: "Возле каких ворот Старого города находится крепость «Башня Давида»?",
      he: "ליד איזה משערי העיר העתיקה ניצבת מצודת 'מגדל דוד'?",
      en: "Next to which gate of the Old City does the 'Tower of David' citadel stand?"
    },
    options: {
      ru: ["Возле Яффских ворот", "Возле Львиных ворот", "Возле Дамасских ворот", "Возле Сионских ворот"],
      he: ["ליד שער יפו", "ליד שער האריות", "ליד שער שכם", "ליד שער ציון"],
      en: ["Near the Jaffa Gate", "Near the Lions' Gate", "Near the Damascus Gate", "Near the Zion Gate"]
    },
    correct: 0,
    exp: {
      ru: "Цитадель «Башня Давида» расположена прямо у Яффских ворот на западной границе Старого города.",
      he: "מצודת מגדל דוד ממוקמת ממש בכניסה דרך שער יפו בצדה המערבי של העיר העתיקה.",
      en: "The Tower of David citadel stands right beside Jaffa Gate on the western side of the Old City."
    }
  },
  {
    category: { ru: "История", he: "היסטוריה", en: "History" },
    q: {
      ru: "Почему знаменитая синагога в Еврейском квартале получила название «Хурва»?",
      he: "מדוע בית הכנסת המפורסם ברובע היהודי קיבל את השם 'החורבה'?",
      en: "Why did the famous synagogue in the Jewish Quarter receive the name 'Hurva'?"
    },
    options: {
      ru: ["Она долго стояла в руинах", "Она названа в честь раввина", "Её построили из руин стены", "Так назывался старый район"],
      he: ["הוא עמד חרב שנים רבות", "הוא נקרא על שם רב מפורסם", "הוא נבנה מאבני החומה", "כך נקראה השכונה בעבר"],
      en: ["It stood in ruins for years", "It was named after a rabbi", "It was built from wall stones", "It was the old district name"]
    },
    correct: 0,
    exp: {
      ru: "Слово «хурва» на иврите означает «руина»: в XVIII веке здание было разрушено за долги общины и простояло в развалинах более 140 лет.",
      he: "המילה 'חורבה' מתייחסת לכך שבמאה ה-18 המבנה נהרס בגלל חובות הקהילה ועמד בחורבנו מעל 140 שנה.",
      en: "'Hurva' means 'ruin' in Hebrew: destroyed in the 18th century over community debts, it lay in ruins for over 140 years."
    }
  },
  {
    category: { ru: "Ворота Старого города", he: "שערי העיר העתיקה", en: "Old City Gates" },
    q: {
      ru: "Какое название носят на иврите ворота, известные в мире как Дамасские?",
      he: "מהו השם העברי הרשמי של השער המכונה באנגלית Damascus Gate?",
      en: "What is the Hebrew name of the gate known in English as the Damascus Gate?"
    },
    options: {
      ru: ["Шаар Шхем", "Шаар Яфо", "Шаар Цион", "Шаар ха-Арайот"],
      he: ["שער שכם", "שער יפו", "שער ציון", "שער האריות"],
      en: ["Sha'ar Shchem", "Sha'ar Yafo", "Sha'ar Zion", "Sha'ar HaArayot"]
    },
    correct: 0,
    exp: {
      ru: "На иврите эти северные ворота называются Шаар Шхем (ворота Шхема), так как от них начиналась дорога на Шхем и далее на Дамаск.",
      he: "בעברית השער הצפוני המפואר נקרא שער שכם, משום שממנו יצאה הדרך צפונה לשכם ומשם לדמשק.",
      en: "In Hebrew it is called Sha'ar Shchem (Nablus Gate), as the northern road led toward Nablus and onward to Damascus."
    }
  },
  {
    category: { ru: "Ворота Старого города", he: "שערי העיר העתיקה", en: "Old City Gates" },
    q: {
      ru: "Через какие ворота израильские десантники вошли в Старый город в Шестидневную войну 1967 года?",
      he: "דרך איזה שער פרצו הצנחנים לעיר העתיקה במלחמת ששת הימים (1967)?",
      en: "Through which gate did Israeli paratroopers enter the Old City during the 1967 Six-Day War?"
    },
    options: {
      ru: ["Через Львиные ворота", "Через Яффские ворота", "Через Мусорные ворота", "Через Новые ворота"],
      he: ["דרך שער האריות", "דרך שער יפו", "דרך שער האשפות", "דרך השער החדש"],
      en: ["Through the Lions' Gate", "Through the Jaffa Gate", "Through the Dung Gate", "Through the New Gate"]
    },
    correct: 0,
    exp: {
      ru: "7 июня 1967 года бригада десантников под командованием Моты Гура прорвалась в Старый город через Львиные ворота.",
      he: "ב-7 ביוני 1967 פרצה חטיבת הצנחנים בפיקודו של מוטה גור לעיר העתיקה דרך שער האריות.",
      en: "On June 7, 1967, paratroopers commanded by Motta Gur entered the Old City through the Lions' Gate."
    }
  },
  {
    category: { ru: "Святыни", he: "מקומות קדושים", en: "Sacred Sites" },
    q: {
      ru: "Какое сооружение с позолоченным куполом возвышается в центре Храмовой горы?",
      he: "איזה מבנה בעל כיפה מוזהבת מתנשא במרכז הר הבית?",
      en: "Which structure with a gilded dome stands at the center of the Temple Mount?"
    },
    options: {
      ru: ["Купол Скалы", "Мечеть Аль-Акса", "Храм Гроба Господня", "Башня Давида"],
      he: ["כיפת הסלע", "מסגד אל-אקצא", "כנסיית הקבר", "מגדל דוד"],
      en: ["The Dome of the Rock", "Al-Aqsa Mosque", "Church of the Holy Sepulchre", "Tower of David"]
    },
    correct: 0,
    exp: {
      ru: "Купол Скалы (Кипат ха-Села) построен в 691 году над Краеугольным камнем; у мечети Аль-Акса купол тёмно-серого цвета.",
      he: "כיפת הסלע נבנתה בשנת 691 מעל אבן השתייה; למסגד אל-אקצא הסמוך יש כיפה אפורה כהה.",
      en: "The Dome of the Rock was built in 691 over the Foundation Stone; nearby Al-Aqsa Mosque has a dark gray dome."
    }
  },
  {
    category: { ru: "Святыни", he: "מקומות קדושים", en: "Sacred Sites" },
    q: {
      ru: "В каком квартале Старого города расположен Храм Гроба Господня?",
      he: "באיזה מרובעי העיר העתיקה שוכנת כנסיית הקבר?",
      en: "In which quarter of the Old City is the Church of the Holy Sepulchre located?"
    },
    options: {
      ru: ["В Христианском квартале", "В Армянском квартале", "В Мусульманском квартале", "В Еврейском квартале"],
      he: ["ברובע הנוצרי", "ברובע הארמני", "ברובע המוסלמי", "ברובע היהודי"],
      en: ["In the Christian Quarter", "In the Armenian Quarter", "In the Muslim Quarter", "In the Jewish Quarter"]
    },
    correct: 0,
    exp: {
      ru: "Храм Гроба Господня является духовным центром Христианского квартала Старого города.",
      he: "כנסיית הקבר מהווה את המרכז הדתי של הרובע הנוצרי בעיר העתיקה.",
      en: "The Church of the Holy Sepulchre is the central landmark of the Christian Quarter."
    }
  },
  {
    category: { ru: "Улицы и маршруты", he: "רחובות ומסלולים", en: "Streets & Routes" },
    q: {
      ru: "Как называется знаменитая улица в Старом городе, по которой, согласно христианской традиции, прошёл Иисус?",
      he: "כיצד נקרא הרחוב המפורסם בעיר העתיקה שבו, לפי המסורת הנוצרית, צעד ישו?",
      en: "What is the name of the famous Old City street walked by Jesus according to Christian tradition?"
    },
    options: {
      ru: ["Виа Долороза", "Улица Кардо", "Улица Ха-Гай", "Улица Давида"],
      he: ["ויה דולורוזה", "רחוב הקארדו", "רחוב הגיא", "רחוב דוד"],
      en: ["Via Dolorosa", "Cardo Street", "HaGai Street", "David Street"]
    },
    correct: 0,
    exp: {
      ru: "Виа Долороза («Путь Скорби») начинается у Львиных ворот и ведёт к Храму Гроба Господня.",
      he: "ויה דולורוזה ('דרך הייסורים') מתחילה סמוך לשער האריות ומסתיימת בכנסיית הקבר.",
      en: "The Via Dolorosa ('Way of Sorrow') begins near the Lions' Gate and leads to the Church of the Holy Sepulchre."
    }
  },
  {
    category: { ru: "Ворота Старого города", he: "שערי העיר העתיקה", en: "Old City Gates" },
    q: {
      ru: "Какие ворота являются самыми поздними по времени постройки (открыты в 1889 году)?",
      he: "איזה שער בחומות העיר העתיקה הוא המאוחר ביותר שנפרץ (בשנת 1889)?",
      en: "Which gate in the Old City walls was the last to be opened (in 1889)?"
    },
    options: {
      ru: ["Новые ворота", "Мусорные ворота", "Цветочные ворота", "Яффские ворота"],
      he: ["השער החדש", "שער האשפות", "שער הפרחים", "שער יפו"],
      en: ["The New Gate", "The Dung Gate", "Herod's Gate", "The Jaffa Gate"]
    },
    correct: 0,
    exp: {
      ru: "Новые ворота были пробиты в северной стене в 1889 году по просьбе европейских консулов для прямого выхода из Христианского квартала.",
      he: "השער החדש נפרץ בחומה הצפונית ב-1889 לבקשת הקונסולים האירופאים כדי לאפשר גישה נוחה מהרובע הנוצרי.",
      en: "The New Gate was opened in 1889 at the request of European consuls to give direct access to the Christian Quarter."
    }
  },
  {
    category: { ru: "Археология", he: "ארכיאולוגיה", en: "Archaeology" },
    q: {
      ru: "Для защиты от какой угрозы царь Езекия построил в Еврейском квартале мощную «Широкую стену»?",
      he: "מפני איזו אימפריה בנה המלך חזקיהו את 'החומה הרחבה' שרידיה נמצאים ברובע היהודי?",
      en: "Against which empire did King Hezekiah build the 'Broad Wall' preserved in the Jewish Quarter?"
    },
    options: {
      ru: ["Против Ассирии", "Против Вавилона", "Против Рима", "Против Персии"],
      he: ["מפני אשור", "מפני בבל", "מפני רומא", "מפני פרס"],
      en: ["Against Assyria", "Against Babylon", "Against Rome", "Against Persia"]
    },
    correct: 0,
    exp: {
      ru: "«Широкая стена» толщиной около 7 метров была спешно возведена в конце VIII века до н.э. перед нашествием ассирийского царя Синаххериба.",
      he: "'החומה הרחבה' (בעובי כ-7 מטרים) נבנתה בחיפזון בסוף המאה ה-8 לפנה\"ס לקראת מסע המלחמה של סנחריב מלך אשור.",
      en: "The 7-meter-thick Broad Wall was built in the late 8th century BCE ahead of the invasion by Assyrian King Sennacherib."
    }
  },
  {
    category: { ru: "Ворота Старого города", he: "שערי העיר העתיקה", en: "Old City Gates" },
    q: {
      ru: "Какие ворота расположены ближе всего к площади у Стены Плача?",
      he: "איזה שער בחומת העיר העתיקה הוא הקרוב ביותר לרחבת הכותל המערבי?",
      en: "Which gate in the Old City wall is located closest to the Western Wall Plaza?"
    },
    options: {
      ru: ["Мусорные ворота", "Дамасские ворота", "Новые ворота", "Цветочные ворота"],
      he: ["שער האשפות", "שער שכם", "השער החדש", "שער הפרחים"],
      en: ["The Dung Gate", "The Damascus Gate", "The New Gate", "Herod's Gate"]
    },
    correct: 0,
    exp: {
      ru: "Мусорные ворота (Шаар ха-Ашпот) в южной стене ведут прямо к площади у Стены Плача и Археологическому парку.",
      he: "שער האשפות שבחומה הדרומית מוביל ישירות אל רחבת הכותל המערבי ואל הגן הארכיאולוגי.",
      en: "The Dung Gate (Sha'ar HaAshpot) in the southern wall leads directly to the Western Wall Plaza."
    }
  },
  {
    category: { ru: "Детали стен", he: "פרטי החומה", en: "Wall Details" },
    q: {
      ru: "Какие животные изображены на барельефах по бокам от Львиных ворот?",
      he: "אילו בעלי חיים מגולפים באבן משני צדיו של שער האריות?",
      en: "Which animals are actually carved in stone on either side of the Lions' Gate?"
    },
    options: {
      ru: ["Пантеры (барсы)", "Двуглавые орлы", "Крылатые быки", "Горные козлы"],
      he: ["ברדלסים (נמרים)", "נשרים דו-ראשיים", "שוורים מכונפים", "יעלי הרים"],
      en: ["Panthers (leopards)", "Double-headed eagles", "Winged bulls", "Mountain ibexes"]
    },
    correct: 0,
    exp: {
      ru: "Хотя ворота называют Львиными, на барельефах изображены четыре пантеры (барса) — геральдический символ мамлюкского султана Бейбарса.",
      he: "למרות השם 'שער האריות', התבליטים מציגים ארבעה ברדלסים — סמלו של הסולטאן הממלוכי ביברס.",
      en: "Despite the name Lions' Gate, the carvings depict four panthers — the heraldic emblem of Mamluk Sultan Baibars."
    }
  },
  {
    category: { ru: "События XX века", he: "אירועי המאה ה-20", en: "20th-Century Events" },
    q: {
      ru: "В каком году Старый город Иерусалима был включён в Список всемирного наследия ЮНЕСКО?",
      he: "באיזו שנה הוכרזה העיר העתיקה בירושלים כאתר מורשת עולמית של אונסק\"ו?",
      en: "In what year was the Old City of Jerusalem inscribed as a UNESCO World Heritage Site?"
    },
    options: {
      ru: ["В 1981 году", "В 1948 году", "В 1967 году", "В 1995 году"],
      he: ["בשנת 1981", "בשנת 1948", "בשנת 1967", "בשנת 1995"],
      en: ["In 1981", "In 1948", "In 1967", "In 1995"]
    },
    correct: 0,
    exp: {
      ru: "Старый город Иерусалима и его стены были включены в Список всемирного наследия ЮНЕСКО в 1981 году.",
      he: "העיר העתיקה בירושלים וחומותיה הוכרזו כאתר מורשת עולמית של אונסק\"ו בשנת 1981.",
      en: "The Old City of Jerusalem and its Walls were inscribed on the UNESCO World Heritage List in 1981."
    }
  },
  {
    category: { ru: "Улицы и площади", he: "רחובות וכיכרות", en: "Streets & Plazas" },
    q: {
      ru: "В честь кого названа площадь сразу за Яффскими воротами?",
      he: "על שם מי נקראת הכיכר שמיד בכניסה דרך שער יפו?",
      en: "After whom is the plaza just inside Jaffa Gate named?"
    },
    options: {
      ru: ["Омара ибн аль-Хаттаба", "Залмана Шазара", "Хаима Вейцмана", "Ицхака Бен-Цви"],
      he: ["עומר אבן אל-ח'טאב", "זלמן שזר", "חיים ויצמן", "יצחק בן-צבי"],
      en: ["Omar Ibn El-Khattab", "Zalman Shazar", "Chaim Weizmann", "Yitzhak Ben-Zvi"]
    },
    correct: 0,
    exp: {
      ru: "Площадь прямо у входа через Яффские ворота носит имя халифа Омара ибн аль-Хаттаба.",
      he: "הכיכר שמיד לאחר הכניסה משער יפו נקראת על שם הח'ליף עומר אבן אל-ח'טאב.",
      en: "The square immediately inside Jaffa Gate is named after Caliph Omar Ibn El-Khattab."
    }
  },
  {
    category: { ru: "Ворота Старого города", he: "שערי העיר העתיקה", en: "Old City Gates" },
    q: {
      ru: "С какой горой соседствуют Сионские ворота в южной стене Старого города?",
      he: "אל איזה הר מוביל שער ציון שבחומה הדרומית של העיר העתיקה?",
      en: "To which mount does the Zion Gate in the southern Old City wall lead?"
    },
    options: {
      ru: ["К горе Сион", "К Масличной горе", "К горе Скопус", "К горе Герцля"],
      he: ["אל הר ציון", "אל הר הזיתים", "אל הר הצופים", "אל הר הרצל"],
      en: ["To Mount Zion", "To Mount of Olives", "To Mount Scopus", "To Mount Herzl"]
    },
    correct: 0,
    exp: {
      ru: "Сионские ворота ведут из Армянского и Еврейского кварталов прямо на гору Сион, где находится гробница царя Давида.",
      he: "שער ציון מחבר בין הרובע הארמני והיהודי לבין הר ציון, שבו שוכן מתחם קבר דוד המלך.",
      en: "Zion Gate connects the Armenian and Jewish Quarters directly to Mount Zion, home to King David's Tomb."
    }
  },
  {
    category: { ru: "Исторические периоды", he: "תקופות היסטוריות", en: "Historical Periods" },
    q: {
      ru: "Между какими годами Старый город Иерусалима находился под контролем Иордании?",
      he: "באילו שנים הייתה העיר העתיקה בירושלים תחת שלטון ירדני?",
      en: "Between which years was the Old City of Jerusalem under Jordanian control?"
    },
    options: {
      ru: ["1948–1967 гг.", "1917–1948 гг.", "1967–1981 гг.", "1920–1939 гг."],
      he: ["1948–1967", "1917–1948", "1967–1981", "1920–1939"],
      en: ["1948–1967", "1917–1948", "1967–1981", "1920–1939"]
    },
    correct: 0,
    exp: {
      ru: "После Войны за независимость 1948 года Старый город оставался под иорданским контролем до объединения города в июне 1967 года.",
      he: "ממלחמת העצמאות ב-1948 ועד מלחמת ששת הימים ביוני 1967 הייתה העיר העתיקה בשליטת ירדן.",
      en: "From the 1948 war until the Six-Day War in June 1967, the Old City was controlled by Jordan."
    }
  }
];

// ==================== GAME STATE ====================
let currentLang = 'ru';
let teamCount = 2;
let teams = [];
let gameQuestions = [];
let currentQuestionIdx = 0;
let timerInterval = null;
let timeLeft = 30;
let answered = false;

const TEAM_COLORS = [
  { bg: 'bg-blue-50', border: 'border-blue-500', text: 'text-blue-900', badge: 'bg-blue-600' },
  { bg: 'bg-amber-50', border: 'border-amber-500', text: 'text-amber-900', badge: 'bg-amber-600' },
  { bg: 'bg-emerald-50', border: 'border-emerald-500', text: 'text-emerald-900', badge: 'bg-emerald-600' },
  { bg: 'bg-purple-50', border: 'border-purple-500', text: 'text-purple-900', badge: 'bg-purple-600' }
];

function getQuestionsDistribution(count) {
  const mapping = {
    1: { total: 10, perTeam: 10 },
    2: { total: 12, perTeam: 6 },
    3: { total: 15, perTeam: 5 },
    4: { total: 16, perTeam: 4 }
  };
  return mapping[count] || { total: 12, perTeam: 6 };
}

// ==================== INITIALIZATION & SETUP ====================
function init() {
  setLanguage('ru');
  setTeamCount(2);
}

function setLanguage(lang) {
  currentLang = lang;
  const t = UI_TEXT[lang];
  const isRTL = lang === 'he';

  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';

  ['ru', 'he', 'en'].forEach(code => {
    const btn = document.getElementById(`lang-btn-${code}`);
    if (code === lang) {
      btn.className = "lang-btn py-3 px-4 rounded-xl border-2 border-[#c59b27] bg-[#16324f] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md transition";
    } else {
      btn.className = "lang-btn py-3 px-4 rounded-xl border-2 border-stone-200 bg-white hover:border-amber-400 text-slate-700 font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition";
    }
  });

  document.getElementById('header-title').textContent = t.headerTitle;
  document.getElementById('header-subtitle').textContent = t.headerSubtitle;
  document.getElementById('header-menu-label').textContent = t.headerMenuLabel;
  document.getElementById('setup-heading').textContent = t.setupHeading;
  document.getElementById('setup-subheading').textContent = t.setupSubheading;
  document.getElementById('lang-label').textContent = t.langLabel;
  document.getElementById('team-count-label').textContent = t.teamCountLabel;
  document.getElementById('team-names-label').textContent = t.teamNamesLabel;
  document.getElementById('start-btn-text').textContent = t.startBtnText;
  document.getElementById('timer-label').textContent = t.timerLabel;
  document.getElementById('back-to-menu-text').textContent = t.backToMenuText;
  document.getElementById('footer-text').textContent = t.footerText;
  document.getElementById('next-arrow').textContent = isRTL ? '←' : '→';

  updateQuestionPlanBadge();
  renderTeamInputs(true);
}

function updateQuestionPlanBadge() {
  const t = UI_TEXT[currentLang];
  const { total, perTeam } = getQuestionsDistribution(teamCount);
  document.getElementById('question-count-badge').textContent = t.questionsPlan(total, perTeam, teamCount);
}

function setTeamCount(count) {
  teamCount = count;
  [1, 2, 3, 4].forEach(n => {
    const btn = document.getElementById(`count-btn-${n}`);
    if (n === count) {
      btn.className = "count-btn py-3 rounded-xl border-2 border-[#c59b27] bg-[#16324f] text-amber-200 font-extrabold text-lg shadow-md transition";
    } else {
      btn.className = "count-btn py-3 rounded-xl border-2 border-stone-200 bg-white hover:border-amber-400 text-slate-700 font-extrabold text-lg transition";
    }
  });
  updateQuestionPlanBadge();
  renderTeamInputs(false);
}

function renderTeamInputs(resetDefaultNames) {
  const container = document.getElementById('team-inputs-container');
  const existingValues = [];
  for (let i = 0; i < 4; i++) {
    const el = document.getElementById(`team-input-${i}`);
    existingValues.push(el ? el.value : '');
  }

  container.innerHTML = '';
  const t = UI_TEXT[currentLang];

  for (let i = 0; i < teamCount; i++) {
    const color = TEAM_COLORS[i];
    const prevVal = existingValues[i];
    const isGenericDefault = !prevVal || /^(Команда|קבוצה|Team)\s*\d+$/i.test(prevVal.trim());
    const inputVal = (resetDefaultNames || isGenericDefault) ? `${t.defaultTeam} ${i + 1}` : prevVal;

    const wrapper = document.createElement('div');
    wrapper.className = `flex items-center gap-2.5 p-2.5 rounded-xl bg-white border-2 ${color.border} shadow-sm`;
    wrapper.innerHTML = `
      <span class="w-8 h-8 rounded-lg ${color.badge} text-white font-extrabold flex items-center justify-center shrink-0 text-sm">
        ${i + 1}
      </span>
      <input
        type="text"
        id="team-input-${i}"
        maxlength="24"
        value="${escapeHtml(inputVal)}"
        placeholder="${t.teamPlaceholder} ${i + 1}"
        class="w-full bg-transparent font-bold text-slate-800 focus:outline-none text-sm sm:text-base"
      />
    `;
    container.appendChild(wrapper);
  }
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// ==================== GAME FLOW ====================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startGame() {
  const t = UI_TEXT[currentLang];
  const { total } = getQuestionsDistribution(teamCount);

  teams = [];
  for (let i = 0; i < teamCount; i++) {
    const rawName = document.getElementById(`team-input-${i}`).value.trim();
    teams.push({
      id: i,
      name: rawName || `${t.defaultTeam} ${i + 1}`,
      score: 0,
      asked: 0,
      color: TEAM_COLORS[i]
    });
  }

  gameQuestions = shuffleArray(QUESTIONS).slice(0, total);
  currentQuestionIdx = 0;

  document.getElementById('setup-screen').classList.add('hidden');
  document.getElementById('result-screen').classList.add('hidden');
  document.getElementById('game-screen').classList.remove('hidden');
  document.getElementById('header-menu-btn').classList.remove('hidden');

  renderQuestion();
}

function getActiveTeamIndex() {
  return currentQuestionIdx % teams.length;
}

function renderScoreboard() {
  const board = document.getElementById('scoreboard');
  const activeIdx = getActiveTeamIndex();
  board.className = `grid gap-3 ${
    teams.length === 1 ? 'grid-cols-1 max-w-xs mx-auto' :
    teams.length === 2 ? 'grid-cols-2' :
    teams.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'
  }`;

  board.innerHTML = teams.map((team, idx) => {
    const isActive = idx === activeIdx && !answered;
    return `
      <div class="rounded-2xl p-3.5 border-2 transition-all ${
        isActive
          ? `${team.color.bg} ${team.color.border} active-team-badge scale-[1.02] shadow-md`
          : 'bg-white/90 border-stone-200 opacity-85'
      }">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-3 h-3 rounded-full ${team.color.badge} shrink-0"></span>
            <span class="font-bold text-xs sm:text-sm truncate ${team.color.text}">${escapeHtml(team.name)}</span>
          </div>
          <span class="text-xl sm:text-2xl font-extrabold text-[#16324f] shrink-0">${team.score}</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderQuestion() {
  answered = false;
  clearInterval(timerInterval);

  const t = UI_TEXT[currentLang];
  const qObj = gameQuestions[currentQuestionIdx];
  const activeTeam = teams[getActiveTeamIndex()];

  renderScoreboard();

  document.getElementById('question-counter').textContent = t.questionCounter(currentQuestionIdx + 1, gameQuestions.length);
  document.getElementById('active-turn-pill').textContent = t.turnLabel(activeTeam.name);
  document.getElementById('question-category').textContent = qObj.category[currentLang];
  document.getElementById('question-text').textContent = qObj.q[currentLang];

  document.getElementById('feedback-box').classList.add('hidden');

  const rawOptions = qObj.options[currentLang].map((text, idx) => ({
    text,
    isCorrect: idx === qObj.correct
  }));
  const shuffledOptions = shuffleArray(rawOptions);

  const letters = ['A', 'B', 'C', 'D'];
  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = shuffledOptions.map((opt, idx) => `
    <button
      type="button"
      data-correct="${opt.isCorrect}"
      onclick="handleAnswer(this, ${opt.isCorrect})"
      class="option-btn w-full text-start p-4 rounded-2xl border-2 border-stone-200 bg-white hover:bg-amber-50/40 flex items-center gap-3.5 shadow-sm">
      <span class="w-9 h-9 rounded-xl bg-[#16324f] text-amber-200 font-extrabold flex items-center justify-center shrink-0 text-sm">
        ${letters[idx]}
      </span>
      <span class="font-bold text-slate-800 text-sm sm:text-base leading-snug">
        ${escapeHtml(opt.text)}
      </span>
    </button>
  `).join('');

  startTimer();
}

// ==================== TIMER (30 SECONDS) ====================
function startTimer() {
  timeLeft = 30;
  updateTimerUI();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function updateTimerUI() {
  const secondsEl = document.getElementById('timer-seconds');
  const boxEl = document.getElementById('timer-box');
  const barEl = document.getElementById('timer-bar');

  secondsEl.textContent = timeLeft;
  const pct = Math.max(0, (timeLeft / 30) * 100);
  barEl.style.width = `${pct}%`;

  if (timeLeft > 10) {
    boxEl.className = "flex items-center gap-1.5 px-3.5 py-1 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 font-extrabold text-base sm:text-lg";
    barEl.className = "h-full bg-emerald-500 transition-all duration-1000 ease-linear";
  } else if (timeLeft > 5) {
    boxEl.className = "flex items-center gap-1.5 px-3.5 py-1 rounded-xl bg-amber-50 border border-amber-400 text-amber-800 font-extrabold text-base sm:text-lg";
    barEl.className = "h-full bg-amber-500 transition-all duration-1000 ease-linear";
  } else {
    boxEl.className = "flex items-center gap-1.5 px-3.5 py-1 rounded-xl bg-red-50 border border-red-400 text-red-700 font-extrabold text-base sm:text-lg animate-pulse";
    barEl.className = "h-full bg-red-600 transition-all duration-1000 ease-linear";
  }
}

// ==================== ANSWER HANDLING ====================
function handleAnswer(btnElement, isCorrect) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);

  const t = UI_TEXT[currentLang];
  const qObj = gameQuestions[currentQuestionIdx];
  const activeTeam = teams[getActiveTeamIndex()];

  activeTeam.asked += 1;

  const allBtns = document.querySelectorAll('#options-container button');
  allBtns.forEach(btn => {
    btn.disabled = true;
    const correct = btn.getAttribute('data-correct') === 'true';
    if (correct) {
      btn.className = "w-full text-start p-4 rounded-2xl border-2 border-emerald-600 bg-emerald-50 flex items-center gap-3.5 shadow-md";
      btn.querySelector('span:first-child').className = "w-9 h-9 rounded-xl bg-emerald-600 text-white font-extrabold flex items-center justify-center shrink-0 text-sm";
    } else if (btn === btnElement && !isCorrect) {
      btn.className = "w-full text-start p-4 rounded-2xl border-2 border-red-500 bg-red-50 flex items-center gap-3.5 opacity-95";
      btn.querySelector('span:first-child').className = "w-9 h-9 rounded-xl bg-red-600 text-white font-extrabold flex items-center justify-center shrink-0 text-sm";
    } else {
      btn.classList.add('opacity-50');
    }
  });

  if (isCorrect) {
    activeTeam.score += 1;
    showFeedback('correct', t.correctTitle, qObj.exp[currentLang]);
  } else {
    showFeedback('wrong', t.wrongTitle, qObj.exp[currentLang]);
  }

  renderScoreboard();
}

function handleTimeout() {
  if (answered) return;
  answered = true;

  const t = UI_TEXT[currentLang];
  const qObj = gameQuestions[currentQuestionIdx];
  const activeTeam = teams[getActiveTeamIndex()];

  activeTeam.asked += 1;

  const allBtns = document.querySelectorAll('#options-container button');
  allBtns.forEach(btn => {
    btn.disabled = true;
    const correct = btn.getAttribute('data-correct') === 'true';
    if (correct) {
      btn.className = "w-full text-start p-4 rounded-2xl border-2 border-emerald-600 bg-emerald-50 flex items-center gap-3.5 shadow-md";
      btn.querySelector('span:first-child').className = "w-9 h-9 rounded-xl bg-emerald-600 text-white font-extrabold flex items-center justify-center shrink-0 text-sm";
    } else {
      btn.classList.add('opacity-50');
    }
  });

  showFeedback('timeout', t.timeoutTitle, qObj.exp[currentLang]);
  renderScoreboard();
}

function showFeedback(type, title, explanation) {
  const t = UI_TEXT[currentLang];
  const box = document.getElementById('feedback-box');
  const icon = document.getElementById('feedback-icon');
  const titleEl = document.getElementById('feedback-title');
  const expEl = document.getElementById('feedback-explanation');
  const nextText = document.getElementById('next-btn-text');

  box.classList.remove('hidden');
  titleEl.textContent = title;
  expEl.textContent = explanation;

  const isLast = currentQuestionIdx >= gameQuestions.length - 1;
  nextText.textContent = isLast ? t.finishBtnText : t.nextBtnText;

  if (type === 'correct') {
    box.className = "mt-6 p-5 rounded-2xl border-2 border-emerald-400 bg-emerald-50/90 text-emerald-950 animate-enter";
    icon.textContent = "✅";
  } else if (type === 'timeout') {
    box.className = "mt-6 p-5 rounded-2xl border-2 border-amber-400 bg-amber-50/90 text-amber-950 animate-enter";
    icon.textContent = "⌛";
  } else {
    box.className = "mt-6 p-5 rounded-2xl border-2 border-red-300 bg-red-50/90 text-red-950 animate-enter";
    icon.textContent = "❌";
  }
}

function nextQuestion() {
  if (currentQuestionIdx < gameQuestions.length - 1) {
    currentQuestionIdx++;
    renderQuestion();
  } else {
    showResults();
  }
}

// ==================== RESULTS & CONFETTI ====================
function showResults() {
  clearInterval(timerInterval);
  const t = UI_TEXT[currentLang];

  document.getElementById('game-screen').classList.add('hidden');
  document.getElementById('result-screen').classList.remove('hidden');

  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);
  const topScore = sortedTeams[0].score;
  const topAsked = sortedTeams[0].asked;
  const winners = sortedTeams.filter(team => team.score === topScore);

  document.getElementById('winner-heading').textContent = t.winnerHeading;

  const announcementEl = document.getElementById('winner-announcement');
  if (teams.length === 1) {
    announcementEl.textContent = t.soloResult(teams[0].name, teams[0].score, teams[0].asked);
  } else if (winners.length === 1) {
    announcementEl.textContent = t.singleWinner(winners[0].name, topScore, topAsked);
  } else {
    const names = winners.map(w => w.name).join(', ');
    announcementEl.textContent = t.tieWinner(names, topScore, topAsked);
  }

  const leaderboardEl = document.getElementById('final-leaderboard');
  const medals = ['🥇', '🥈', '🥉', '🏅'];

  leaderboardEl.innerHTML = sortedTeams.map((team, idx) => {
    const isTop = team.score === topScore;
    const rankIcon = isTop ? '🥇' : (medals[idx] || '🏅');
    return `
      <div class="flex items-center justify-between p-4 rounded-2xl border-2 ${
        isTop ? 'border-[#c59b27] bg-amber-50/80 shadow-md' : 'border-stone-200 bg-white'
      }">
        <div class="flex items-center gap-3 min-w-0">
          <span class="text-2xl shrink-0">${rankIcon}</span>
          <span class="w-3.5 h-3.5 rounded-full ${team.color.badge} shrink-0"></span>
          <div class="min-w-0">
            <div class="font-extrabold text-[#16324f] text-base sm:text-lg truncate">
              ${escapeHtml(team.name)}
            </div>
            <div class="text-xs sm:text-sm font-semibold text-slate-500">
              ${t.teamScoreSub(team.score, team.asked)}
            </div>
          </div>
        </div>
        <span class="font-extrabold text-lg sm:text-xl text-[#9e7814] shrink-0 px-3 py-1 rounded-xl bg-white border border-amber-200">
          ${t.pointsShort(team.score, team.asked)}
        </span>
      </div>
    `;
  }).join('');

  launchConfetti();
}

function confirmReturnToMenu() {
  const t = UI_TEXT[currentLang];
  if (confirm(t.confirmMenu)) {
    returnToMenu();
  }
}

function returnToMenu() {
  clearInterval(timerInterval);
  stopConfetti();

  document.getElementById('game-screen').classList.add('hidden');
  document.getElementById('result-screen').classList.add('hidden');
  document.getElementById('header-menu-btn').classList.add('hidden');
  document.getElementById('setup-screen').classList.remove('hidden');

  setLanguage(currentLang);
}

// ==================== LIGHTWEIGHT CONFETTI ====================
let confettiAnimId = null;
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#c59b27', '#16324f', '#2563eb', '#10b981', '#f59e0b'];
  const pieces = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    r: Math.random() * 6 + 4,
    d: Math.random() * 40 + 10,
    color: colors[Math.floor(Math.random() * colors.length)],
    tilt: Math.random() * 10 - 5,
    speed: Math.random() * 2.5 + 1.5
  }));

  let frames = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.r, p.r * 1.4);
      p.y += p.speed;
      p.x += Math.sin(frames * 0.03 + p.d) * 1.2;
      if (p.y > canvas.height) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
    });
    frames++;
    if (frames < 260) {
      confettiAnimId = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  draw();
}

function stopConfetti() {
  if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

init();
