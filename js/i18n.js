/* ============================================================================
   QuizMax V1 — js/i18n.js
   Bilingual layer: English (en) + Hindi (hi).

   100% OFFLINE. No translation API, no Google Translate, no network request.
   Every string is stored locally in this file.

   ----------------------------------------------------------------------------
   HOW TO USE IN CODE
   ----------------------------------------------------------------------------
       t("home.title")                     -> "Home" / "होम"
       t("quiz.counter", {n: 1, total: 5}) -> "Question 1 of 5" / "प्रश्न 1 / 5"

   ----------------------------------------------------------------------------
   HOW TO ADD A STRING
   ----------------------------------------------------------------------------
   Add the same key to BOTH the `en` and `hi` blocks below. If a Hindi string is
   ever missing, the app falls back to English rather than showing a blank or a
   raw key — so a half-finished translation can never break the UI.

   ----------------------------------------------------------------------------
   HOW TO ADD A THIRD LANGUAGE (later)
   ----------------------------------------------------------------------------
   1. Add a block to STRINGS, e.g. `mr: { ... }`.
   2. Add an entry to LANGUAGES below.
   Nothing else in the app needs to change.
   ==========================================================================*/
(function (global) {
  "use strict";

  /* Languages offered in the selector, in display order. */
  var LANGUAGES = [
    { code: "hi", label: "हिंदी",   english: "Hindi"   },
    { code: "en", label: "English", english: "English" }
  ];

  var DEFAULT_LANG = "en";
  var FALLBACK_LANG = "en";

  var STRINGS = {

    /* ====================================================================
       ENGLISH
       ==================================================================== */
    en: {
      /* --- app / generic --- */
      "app.name": "QuizMax",
      "app.tagline": "Learn. Practice. Improve.",
      "common.back": "Back",
      "common.home": "Home",
      "common.close": "Close",
      "common.cancel": "Cancel",
      "common.continue": "Continue",
      "common.questions": "questions",
      "common.question": "question",
      "common.available": "available",
      "common.and": "and",

      /* --- app bar --- */
      "appbar.back": "Go back",
      "appbar.home": "Go to home screen",
      "appbar.unavailable": "Unavailable",
      "skip.link": "Skip to main content",

      /* --- home --- */
      "home.title": "Home",
      "home.chooseClass": "Choose your class",
      "home.more": "More",
      "home.language": "Language",
      "home.resumeLabel": "Continue where you left off",
      "home.footnote": "QuizMax v{version} · Works fully offline · No ads · No account",
      "home.noClasses": "No classes are available yet.",
      "home.noClassesText": "Content will appear here once class data is added.",
      "home.openClass": "Open {name} dashboard, {count} available",

      /* --- language selector --- */
      "lang.select": "Select language",
      "lang.changed": "Language changed to English",
      "lang.hint": "Your choice is saved on this device.",

      /* --- class --- */
      "class.word": "Class",
      "class.dashboard": "{name} Dashboard",
      "class.chooseSubject": "Choose a subject to begin",
      "class.notFound": "This class could not be found.",
      "class.notFoundText": "Please go back and choose another class.",
      "class.noSubjects": "No subjects available yet.",
      "class.noSubjectsText": "Subjects for this class have not been added.",

      /* --- subjects --- */
      "subject.maths": "Mathematics",
      "subject.gk": "General Knowledge",
      "subject.maths.desc": "Practise chapter-wise Maths problems with step-by-step explanations.",
      "subject.gk.desc": "Build awareness across India, the world, science and more.",
      "subject.start": "Start",
      "subject.view": "View {unit}",
      "subject.startAria": "Start {subject} in {cls}",
      "subject.viewAria": "View {subject} in {cls}",
      "subject.noQuestions": "No questions yet",
      "subject.notFound": "This subject could not be found.",
      "subject.notFoundText": "Please go back and choose another subject.",
      "subject.chooseUnit": "{cls} · choose a {unit}",
      "subject.noUnits": "No {unit} available yet.",
      "subject.noUnitsText": "Content for this subject has not been added.",

      /* --- units (chapter / category) --- */
      "unit.chapter": "Chapter",
      "unit.chapter.plural": "chapters",
      "unit.chapter.lower": "chapter",
      "unit.category": "Category",
      "unit.category.plural": "categories",
      "unit.category.lower": "category",
      "unit.empty": "Empty",
      "unit.best": "Best {pct}%",
      "unit.aria": "{name}, {count} available",
      "unit.ariaEmpty": "{name}, no questions available yet",

      /* --- setup --- */
      "setup.howMany": "How many questions?",
      "setup.all": "All ({n})",
      "setup.options": "Options",
      "setup.shuffleQ": "Shuffle questions",
      "setup.shuffleQ.desc": "Different order every attempt",
      "setup.shuffleO": "Shuffle options",
      "setup.shuffleO.desc": "Randomise the A–D order",
      "setup.start": "Start Quiz",
      "setup.sub": "{cls} · {subject} · {count} available",
      "setup.noteLocked": "Longer quiz lengths unlock automatically as more questions are added to this {unit}.",
      "setup.noteFree": "Choose how many questions you want in this attempt.",
      "setup.bestScore": "Your best score here is {pct}%.",
      "setup.onlyAvailable": "Only {n} questions available",
      "setup.lengthAria": "{label} questions — only {n} available",

      /* --- quiz --- */
      "quiz.inProgress": "Quiz in progress",
      "quiz.counter": "Question {n} of {total}",
      "quiz.correctCount": "{n} correct",
      "quiz.optionsLabel": "Answer options",
      "quiz.optionAria": "Option {key}: {text}",
      "quiz.submit": "Submit Answer",
      "quiz.next": "Next Question",
      "quiz.seeResult": "See Result",
      "quiz.reviewPrev": "Review previous",
      "quiz.progressLabel": "Quiz progress",
      "quiz.selectFirst": "Please select an answer first.",
      "quiz.noPrevious": "No previous answer to review.",
      "quiz.correct": "Correct",
      "quiz.incorrect": "Incorrect",
      "quiz.correctMark": "✓ Correct",
      "quiz.incorrectMark": "✕ Incorrect",
      "quiz.yourAnswer": "Your answer: {answer}",
      "quiz.youChose": "You chose: {chosen} · Correct answer: {correct}",
      "quiz.explanation": "Explanation",
      "quiz.correctAnswerAria": "Correct answer: {text}",
      "quiz.wrongAnswerAria": "Your answer, incorrect: {text}",
      "quiz.reviewTitle": "Question {n} · {verdict}",
      "quiz.reviewBody": "{question}\n\nYour answer: {selected}\nCorrect answer: {correct}\n\n{explanation}",
      "quiz.unavailable": "Quiz content is currently unavailable.",
      "quiz.unavailableText": "This chapter could not be loaded. Please go back and try another one.",
      "quiz.loadFailed": "No questions could be loaded for this chapter.",
      "quiz.readFailed": "The questions for this chapter could not be read correctly.",
      "quiz.startAgain": "Please start the quiz again.",
      "quiz.displayFailed": "This question could not be displayed.",
      "quiz.emptyUnit": "No questions available yet.",
      "quiz.emptyUnitText": "Questions for “{name}” have not been added yet. Please choose another {unit}.",

      /* --- leave dialog --- */
      "dialog.leaveTitle": "Leave this quiz?",
      "dialog.leaveMsg": "Your progress in this attempt will be lost.",
      "dialog.leave": "Leave",
      "dialog.stay": "Stay",

      /* --- result --- */
      "result.title": "Result",
      "result.completed": "Quiz completed",
      "result.completedWith": "Quiz completed · {title}",
      "result.score": "Score",
      "result.correct": "Correct",
      "result.wrong": "Wrong",
      "result.total": "Total",
      "result.review": "Answer review",
      "result.newBest": "New personal best",
      "result.restart": "Restart Quiz",
      "result.tryAgain": "Try Again (new set)",
      "result.backChapter": "Back to Chapter",
      "result.backSubject": "Back to Subject",
      "result.backClass": "Back to Class",
      "result.backHome": "Back to Home",
      "result.nothingReview": "Nothing to review.",
      "result.nothingReviewText": "No answers were recorded in this attempt.",
      "result.yourAnswer": "Your answer: ",
      "result.correctAnswer": "Correct answer: ",
      "result.explanationLabel": "Explanation: ",
      "result.calcFailed": "The result could not be calculated.",
      "result.perfect": "Perfect score",
      "result.perfectSub": "Every answer was correct. Excellent work.",
      "result.excellent": "Excellent",
      "result.excellentSub": "You know this topic well.",
      "result.good": "Good job",
      "result.goodSub": "A solid attempt — review the mistakes below.",
      "result.keep": "Keep practising",
      "result.keepSub": "You are getting there. Try this quiz again.",
      "result.needs": "Needs practice",
      "result.needsSub": "Read the explanations below, then try again.",

      /* --- error --- */
      "error.title": "Quiz content is currently unavailable.",
      "error.text": "Please go back and try another chapter.",
      "error.pageNotFound": "This page could not be found.",
      "error.pageNotFoundText": "Please go back to the home screen.",

      /* --- about --- */
      "about.title": "About",
      "about.p1": "QuizMax is a free, offline practice app for students of Class 6 to Class 10 in India.",
      "about.p2": "Its purpose is simple: Learn. Practice. Improve.",
      "about.h1": "What you can practise",
      "about.l1a": "Mathematics — organised chapter by chapter.",
      "about.l1b": "General Knowledge — organised by category.",
      "about.h2": "Available languages",
      "about.p2b": "QuizMax works in both English and Hindi. You can switch language at any time from the home screen, and your choice is remembered on your device.",
      "about.h3": "How it works",
      "about.l3a": "Choose your class, then a subject, then a chapter or category.",
      "about.l3b": "Pick how many questions you want in the attempt.",
      "about.l3c": "Select an answer and submit it. Your answer is then locked.",
      "about.l3d": "See immediately whether you were right, what the correct answer is, and why.",
      "about.l3e": "Review your score, correct answers and mistakes at the end.",
      "about.h4": "Works offline",
      "about.p4": "All questions are stored inside the app. No internet connection, no account, and no payment is required. There are no advertisements.",
      "about.h5": "Current version",
      "about.p5": "QuizMax version {version}. This release contains a small set of sample questions used to demonstrate the app. A larger question bank is being prepared and will be added in future updates.",
      "about.h6": "A note on accuracy",
      "about.p6": "Questions and explanations are prepared for practice purposes. Always refer to your textbook and teacher as the final authority.",

      /* --- privacy --- */
      "privacy.title": "Privacy Policy",
      "privacy.p1": "This policy describes how QuizMax version {version} handles information. In short: the app works entirely on your device and collects nothing.",
      "privacy.h1": "Information we collect",
      "privacy.p2": "None. QuizMax does not collect, transmit, sell or share any personal information. There is no account system, so we never ask for your name, email address or phone number.",
      "privacy.h2": "Information stored on your device",
      "privacy.p3": "To make the app more convenient, the following may be saved locally in your browser or app storage:",
      "privacy.l2a": "Your selected language.",
      "privacy.l2b": "Your last selected class, subject and chapter.",
      "privacy.l2c": "Your best score percentage for a chapter.",
      "privacy.l2d": "Basic app preferences.",
      "privacy.p4": "This information never leaves your device, is not linked to any identity, and is not sent to any server. Clearing the app data or browser storage removes it permanently.",
      "privacy.h3": "Permissions",
      "privacy.p5": "QuizMax does not request access to your contacts, location, camera, microphone, SMS, phone or files.",
      "privacy.h4": "Internet and third parties",
      "privacy.l4a": "The quiz works fully offline and makes no network requests.",
      "privacy.l4b": "There are no advertisements and no advertising networks.",
      "privacy.l4c": "There are no analytics or tracking tools.",
      "privacy.l4d": "There are no third-party libraries or external content.",
      "privacy.l4e": "Translations are built into the app; no online translation service is used.",
      "privacy.h5": "Artificial intelligence",
      "privacy.p6": "No AI feature is active in this version. An optional AI Doubt Solver is planned for a future release. If it is added, it will be clearly described, it will be optional, and this policy will be updated before it is enabled.",
      "privacy.h6": "Payments",
      "privacy.p7": "QuizMax is completely free. There are no purchases, subscriptions or paid features.",
      "privacy.h7": "Children's privacy",
      "privacy.p8": "QuizMax is intended for school students. Because no data is collected or transmitted, no information about a child is stored off the device or shared with anyone.",
      "privacy.h8": "Changes to this policy",
      "privacy.p9": "If a future version introduces online features, advertising or analytics, this policy will be updated inside the app before those features are enabled.",
      "privacy.h9": "Contact",
      "privacy.p10": "For questions about this policy, please contact the developer through the app store listing for QuizMax."
    },

    /* ====================================================================
       हिंदी (HINDI)
       ==================================================================== */
    hi: {
      /* --- app / generic --- */
      "app.name": "क्विज़मैक्स",
      "app.tagline": "सीखें। अभ्यास करें। बेहतर बनें।",
      "common.back": "वापस",
      "common.home": "होम",
      "common.close": "बंद करें",
      "common.cancel": "रद्द करें",
      "common.continue": "जारी रखें",
      "common.questions": "प्रश्न",
      "common.question": "प्रश्न",
      "common.available": "उपलब्ध",
      "common.and": "और",

      /* --- app bar --- */
      "appbar.back": "वापस जाएँ",
      "appbar.home": "होम स्क्रीन पर जाएँ",
      "appbar.unavailable": "उपलब्ध नहीं",
      "skip.link": "मुख्य सामग्री पर जाएँ",

      /* --- home --- */
      "home.title": "होम",
      "home.chooseClass": "अपनी कक्षा चुनें",
      "home.more": "अन्य",
      "home.language": "भाषा",
      "home.resumeLabel": "जहाँ छोड़ा था वहाँ से जारी रखें",
      "home.footnote": "क्विज़मैक्स v{version} · पूरी तरह ऑफ़लाइन · कोई विज्ञापन नहीं · कोई खाता नहीं",
      "home.noClasses": "अभी कोई कक्षा उपलब्ध नहीं है।",
      "home.noClassesText": "कक्षा की सामग्री जोड़ने पर वह यहाँ दिखाई देगी।",
      "home.openClass": "{name} डैशबोर्ड खोलें, {count} उपलब्ध",

      /* --- language selector --- */
      "lang.select": "भाषा चुनें",
      "lang.changed": "भाषा हिंदी कर दी गई है",
      "lang.hint": "आपकी पसंद इसी डिवाइस पर सहेजी जाती है।",

      /* --- class --- */
      "class.word": "कक्षा",
      "class.dashboard": "{name} डैशबोर्ड",
      "class.chooseSubject": "शुरू करने के लिए विषय चुनें",
      "class.notFound": "यह कक्षा नहीं मिली।",
      "class.notFoundText": "कृपया वापस जाकर दूसरी कक्षा चुनें।",
      "class.noSubjects": "अभी कोई विषय उपलब्ध नहीं है।",
      "class.noSubjectsText": "इस कक्षा के विषय अभी जोड़े नहीं गए हैं।",

      /* --- subjects --- */
      "subject.maths": "गणित",
      "subject.gk": "सामान्य ज्ञान",
      "subject.maths.desc": "अध्याय के अनुसार गणित के प्रश्नों का अभ्यास करें, विस्तृत समाधान के साथ।",
      "subject.gk.desc": "भारत, विश्व, विज्ञान और अन्य विषयों की जानकारी बढ़ाएँ।",
      "subject.start": "शुरू करें",
      "subject.view": "{unit} देखें",
      "subject.startAria": "{cls} में {subject} शुरू करें",
      "subject.viewAria": "{cls} में {subject} देखें",
      "subject.noQuestions": "अभी कोई प्रश्न नहीं",
      "subject.notFound": "यह विषय नहीं मिला।",
      "subject.notFoundText": "कृपया वापस जाकर दूसरा विषय चुनें।",
      "subject.chooseUnit": "{cls} · {unit} चुनें",
      "subject.noUnits": "अभी कोई {unit} उपलब्ध नहीं है।",
      "subject.noUnitsText": "इस विषय की सामग्री अभी जोड़ी नहीं गई है।",

      /* --- units --- */
      "unit.chapter": "अध्याय",
      "unit.chapter.plural": "अध्याय",
      "unit.chapter.lower": "अध्याय",
      "unit.category": "पाठ",
      "unit.category.plural": "पाठ",
      "unit.category.lower": "पाठ",
      "unit.empty": "खाली",
      "unit.best": "सर्वश्रेष्ठ {pct}%",
      "unit.aria": "{name}, {count} उपलब्ध",
      "unit.ariaEmpty": "{name}, अभी कोई प्रश्न उपलब्ध नहीं",

      /* --- setup --- */
      "setup.howMany": "कितने प्रश्न?",
      "setup.all": "सभी ({n})",
      "setup.options": "विकल्प",
      "setup.shuffleQ": "प्रश्नों का क्रम बदलें",
      "setup.shuffleQ.desc": "हर बार अलग क्रम में प्रश्न",
      "setup.shuffleO": "विकल्पों का क्रम बदलें",
      "setup.shuffleO.desc": "अ–द विकल्पों का क्रम बदलें",
      "setup.start": "क्विज़ शुरू करें",
      "setup.sub": "{cls} · {subject} · {count} उपलब्ध",
      "setup.noteLocked": "इस {unit} में और प्रश्न जोड़ने पर लंबी क्विज़ अपने आप उपलब्ध हो जाएँगी।",
      "setup.noteFree": "इस प्रयास में आप कितने प्रश्न हल करना चाहते हैं, चुनें।",
      "setup.bestScore": "यहाँ आपका सर्वश्रेष्ठ स्कोर {pct}% है।",
      "setup.onlyAvailable": "केवल {n} प्रश्न उपलब्ध हैं",
      "setup.lengthAria": "{label} प्रश्न — केवल {n} उपलब्ध",

      /* --- quiz --- */
      "quiz.inProgress": "क्विज़ चल रही है",
      "quiz.counter": "प्रश्न {n} / {total}",
      "quiz.correctCount": "{n} सही",
      "quiz.optionsLabel": "उत्तर विकल्प",
      "quiz.optionAria": "विकल्प {key}: {text}",
      "quiz.submit": "उत्तर जमा करें",
      "quiz.next": "अगला",
      "quiz.seeResult": "परिणाम देखें",
      "quiz.reviewPrev": "पिछला उत्तर देखें",
      "quiz.progressLabel": "क्विज़ की प्रगति",
      "quiz.selectFirst": "कृपया पहले कोई उत्तर चुनें।",
      "quiz.noPrevious": "देखने के लिए कोई पिछला उत्तर नहीं है।",
      "quiz.correct": "सही",
      "quiz.incorrect": "गलत",
      "quiz.correctMark": "✓ सही",
      "quiz.incorrectMark": "✕ गलत",
      "quiz.yourAnswer": "आपका उत्तर: {answer}",
      "quiz.youChose": "आपने चुना: {chosen} · सही उत्तर: {correct}",
      "quiz.explanation": "व्याख्या",
      "quiz.correctAnswerAria": "सही उत्तर: {text}",
      "quiz.wrongAnswerAria": "आपका उत्तर, गलत: {text}",
      "quiz.reviewTitle": "प्रश्न {n} · {verdict}",
      "quiz.reviewBody": "{question}\n\nआपका उत्तर: {selected}\nसही उत्तर: {correct}\n\n{explanation}",
      "quiz.unavailable": "क्विज़ सामग्री अभी उपलब्ध नहीं है।",
      "quiz.unavailableText": "यह अध्याय लोड नहीं हो सका। कृपया वापस जाकर दूसरा अध्याय चुनें।",
      "quiz.loadFailed": "इस अध्याय के लिए कोई प्रश्न लोड नहीं हो सका।",
      "quiz.readFailed": "इस अध्याय के प्रश्न सही ढंग से पढ़े नहीं जा सके।",
      "quiz.startAgain": "कृपया क्विज़ फिर से शुरू करें।",
      "quiz.displayFailed": "यह प्रश्न दिखाया नहीं जा सका।",
      "quiz.emptyUnit": "अभी कोई प्रश्न उपलब्ध नहीं है।",
      "quiz.emptyUnitText": "“{name}” के प्रश्न अभी जोड़े नहीं गए हैं। कृपया दूसरा {unit} चुनें।",

      /* --- leave dialog --- */
      "dialog.leaveTitle": "क्या यह क्विज़ छोड़नी है?",
      "dialog.leaveMsg": "इस प्रयास की आपकी प्रगति समाप्त हो जाएगी।",
      "dialog.leave": "छोड़ें",
      "dialog.stay": "यहीं रहें",

      /* --- result --- */
      "result.title": "परिणाम",
      "result.completed": "क्विज़ पूरी हुई",
      "result.completedWith": "क्विज़ पूरी हुई · {title}",
      "result.score": "स्कोर",
      "result.correct": "सही",
      "result.wrong": "गलत",
      "result.total": "कुल",
      "result.review": "उत्तर समीक्षा",
      "result.newBest": "नया सर्वश्रेष्ठ स्कोर",
      "result.restart": "फिर से शुरू करें",
      "result.tryAgain": "दोबारा प्रयास करें (नए प्रश्न)",
      "result.backChapter": "अध्याय पर वापस",
      "result.backSubject": "विषय पर वापस",
      "result.backClass": "कक्षा पर वापस",
      "result.backHome": "होम पर वापस",
      "result.nothingReview": "समीक्षा के लिए कुछ नहीं है।",
      "result.nothingReviewText": "इस प्रयास में कोई उत्तर दर्ज नहीं हुआ।",
      "result.yourAnswer": "आपका उत्तर: ",
      "result.correctAnswer": "सही उत्तर: ",
      "result.explanationLabel": "व्याख्या: ",
      "result.calcFailed": "परिणाम की गणना नहीं हो सकी।",
      "result.perfect": "पूर्ण अंक",
      "result.perfectSub": "सभी उत्तर सही थे। बहुत बढ़िया!",
      "result.excellent": "उत्कृष्ट",
      "result.excellentSub": "आप इस विषय को अच्छी तरह जानते हैं।",
      "result.good": "अच्छा प्रयास",
      "result.goodSub": "बढ़िया प्रयास — नीचे अपनी गलतियाँ देखें।",
      "result.keep": "अभ्यास जारी रखें",
      "result.keepSub": "आप सही दिशा में हैं। यह क्विज़ फिर से करें।",
      "result.needs": "और अभ्यास चाहिए",
      "result.needsSub": "नीचे दी गई व्याख्याएँ पढ़ें, फिर दोबारा प्रयास करें।",

      /* --- error --- */
      "error.title": "क्विज़ सामग्री अभी उपलब्ध नहीं है।",
      "error.text": "कृपया वापस जाकर दूसरा अध्याय चुनें।",
      "error.pageNotFound": "यह पृष्ठ नहीं मिला।",
      "error.pageNotFoundText": "कृपया होम स्क्रीन पर वापस जाएँ।",

      /* --- about --- */
      "about.title": "हमारे बारे में",
      "about.p1": "क्विज़मैक्स भारत में कक्षा 6 से कक्षा 10 तक के विद्यार्थियों के लिए एक निःशुल्क, ऑफ़लाइन अभ्यास ऐप है।",
      "about.p2": "इसका उद्देश्य सरल है: सीखें। अभ्यास करें। बेहतर बनें।",
      "about.h1": "आप किसका अभ्यास कर सकते हैं",
      "about.l1a": "गणित — अध्याय के अनुसार व्यवस्थित।",
      "about.l1b": "सामान्य ज्ञान — पाठ के अनुसार व्यवस्थित।",
      "about.h2": "उपलब्ध भाषाएँ",
      "about.p2b": "क्विज़मैक्स हिंदी और अंग्रेज़ी दोनों में काम करता है। आप होम स्क्रीन से कभी भी भाषा बदल सकते हैं, और आपकी पसंद आपके डिवाइस पर याद रखी जाती है।",
      "about.h3": "यह कैसे काम करता है",
      "about.l3a": "अपनी कक्षा चुनें, फिर विषय, फिर अध्याय या पाठ।",
      "about.l3b": "चुनें कि आप कितने प्रश्न हल करना चाहते हैं।",
      "about.l3c": "उत्तर चुनकर जमा करें। इसके बाद उत्तर लॉक हो जाता है।",
      "about.l3d": "तुरंत देखें कि आप सही थे या नहीं, सही उत्तर क्या है, और क्यों।",
      "about.l3e": "अंत में अपना स्कोर, सही उत्तर और गलतियाँ देखें।",
      "about.h4": "ऑफ़लाइन काम करता है",
      "about.p4": "सभी प्रश्न ऐप के भीतर ही संग्रहीत हैं। किसी इंटरनेट कनेक्शन, खाते या भुगतान की आवश्यकता नहीं है। कोई विज्ञापन नहीं है।",
      "about.h5": "वर्तमान संस्करण",
      "about.p5": "क्विज़मैक्स संस्करण {version}। इस रिलीज़ में ऐप को प्रदर्शित करने के लिए कुछ नमूना प्रश्न शामिल हैं। एक बड़ा प्रश्न-संग्रह तैयार किया जा रहा है और भविष्य के अपडेट में जोड़ा जाएगा।",
      "about.h6": "सटीकता के बारे में",
      "about.p6": "प्रश्न और व्याख्याएँ अभ्यास के उद्देश्य से तैयार की गई हैं। अंतिम प्रमाण के लिए हमेशा अपनी पाठ्यपुस्तक और शिक्षक से मार्गदर्शन लें।",

      /* --- privacy --- */
      "privacy.title": "गोपनीयता नीति",
      "privacy.p1": "यह नीति बताती है कि क्विज़मैक्स संस्करण {version} जानकारी को कैसे संभालता है। संक्षेप में: ऐप पूरी तरह आपके डिवाइस पर चलता है और कुछ भी एकत्र नहीं करता।",
      "privacy.h1": "हम कौन-सी जानकारी एकत्र करते हैं",
      "privacy.p2": "कोई नहीं। क्विज़मैक्स कोई भी व्यक्तिगत जानकारी एकत्र, प्रेषित, बेचता या साझा नहीं करता। कोई खाता प्रणाली नहीं है, इसलिए हम कभी आपका नाम, ईमेल पता या फ़ोन नंबर नहीं पूछते।",
      "privacy.h2": "आपके डिवाइस पर संग्रहीत जानकारी",
      "privacy.p3": "ऐप को अधिक सुविधाजनक बनाने के लिए निम्नलिखित जानकारी आपके ब्राउज़र या ऐप स्टोरेज में स्थानीय रूप से सहेजी जा सकती है:",
      "privacy.l2a": "आपकी चुनी हुई भाषा।",
      "privacy.l2b": "आपकी अंतिम चुनी गई कक्षा, विषय और अध्याय।",
      "privacy.l2c": "किसी अध्याय में आपका सर्वश्रेष्ठ स्कोर प्रतिशत।",
      "privacy.l2d": "ऐप की बुनियादी प्राथमिकताएँ।",
      "privacy.p4": "यह जानकारी कभी आपके डिवाइस से बाहर नहीं जाती, किसी पहचान से नहीं जुड़ी होती, और किसी सर्वर पर नहीं भेजी जाती। ऐप डेटा या ब्राउज़र स्टोरेज साफ़ करने पर यह स्थायी रूप से हट जाती है।",
      "privacy.h3": "अनुमतियाँ",
      "privacy.p5": "क्विज़मैक्स आपके संपर्क, स्थान, कैमरा, माइक्रोफ़ोन, एसएमएस, फ़ोन या फ़ाइलों तक पहुँच नहीं माँगता।",
      "privacy.h4": "इंटरनेट और तृतीय पक्ष",
      "privacy.l4a": "क्विज़ पूरी तरह ऑफ़लाइन काम करती है और कोई नेटवर्क अनुरोध नहीं करती।",
      "privacy.l4b": "कोई विज्ञापन या विज्ञापन नेटवर्क नहीं है।",
      "privacy.l4c": "कोई एनालिटिक्स या ट्रैकिंग टूल नहीं है।",
      "privacy.l4d": "कोई तृतीय-पक्ष लाइब्रेरी या बाहरी सामग्री नहीं है।",
      "privacy.l4e": "अनुवाद ऐप में ही अंतर्निहित हैं; किसी ऑनलाइन अनुवाद सेवा का उपयोग नहीं किया जाता।",
      "privacy.h5": "कृत्रिम बुद्धिमत्ता (AI)",
      "privacy.p6": "इस संस्करण में कोई AI सुविधा सक्रिय नहीं है। भविष्य की रिलीज़ में एक वैकल्पिक AI डाउट सॉल्वर की योजना है। यदि इसे जोड़ा गया, तो इसे स्पष्ट रूप से बताया जाएगा, यह वैकल्पिक होगा, और सक्षम करने से पहले यह नीति अपडेट की जाएगी।",
      "privacy.h6": "भुगतान",
      "privacy.p7": "क्विज़मैक्स पूरी तरह निःशुल्क है। कोई खरीदारी, सदस्यता या सशुल्क सुविधा नहीं है।",
      "privacy.h7": "बच्चों की गोपनीयता",
      "privacy.p8": "क्विज़मैक्स विद्यालय के विद्यार्थियों के लिए बनाया गया है। चूँकि कोई डेटा एकत्र या प्रेषित नहीं किया जाता, किसी बच्चे की कोई जानकारी डिवाइस से बाहर संग्रहीत या किसी के साथ साझा नहीं होती।",
      "privacy.h8": "इस नीति में परिवर्तन",
      "privacy.p9": "यदि भविष्य का कोई संस्करण ऑनलाइन सुविधाएँ, विज्ञापन या एनालिटिक्स जोड़ता है, तो उन्हें सक्षम करने से पहले यह नीति ऐप के भीतर अपडेट कर दी जाएगी।",
      "privacy.h9": "संपर्क",
      "privacy.p10": "इस नीति के बारे में किसी भी प्रश्न के लिए, कृपया क्विज़मैक्स की ऐप स्टोर लिस्टिंग के माध्यम से डेवलपर से संपर्क करें।"
    }
  };

  /* ---------------------------------------------------------------- state */
  var currentLang = DEFAULT_LANG;
  var listeners = [];

  function isSupported(code) {
    for (var i = 0; i < LANGUAGES.length; i++) {
      if (LANGUAGES[i].code === code) return true;
    }
    return false;
  }

  /* Replaces {placeholders} in a template. Values are inserted as plain text
     by the caller (textContent), so this is never an injection vector. */
  function interpolate(template, params) {
    if (!params) return template;
    return template.replace(/\{(\w+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(params, key) ? String(params[key]) : match;
    });
  }

  /* Main lookup. Falls back: current language -> English -> the key itself. */
  function t(key, params) {
    var table = STRINGS[currentLang];
    var value = table ? table[key] : undefined;

    if (value === undefined) {
      var fb = STRINGS[FALLBACK_LANG];
      value = fb ? fb[key] : undefined;
      if (value !== undefined && global.QuizMaxConfig && global.QuizMaxConfig.DEBUG &&
          global.console && console.warn) {
        console.warn("[QuizMax i18n] missing '" + currentLang + "' string for key: " + key);
      }
    }
    if (value === undefined) return key;   // never blank, never crash
    return interpolate(value, params);
  }

  var I18n = {
    LANGUAGES: LANGUAGES,

    /* Sets the active language. Returns true if it actually changed. */
    setLanguage: function (code, options) {
      if (!isSupported(code)) return false;
      var changed = (code !== currentLang);
      currentLang = code;

      /* Keep the document language attribute in sync for screen readers. */
      try { global.document.documentElement.setAttribute("lang", code); } catch (e) { /* ignore */ }

      if (changed && !(options && options.silent)) {
        listeners.forEach(function (fn) {
          try { fn(code); } catch (e) { /* a bad listener must not break the app */ }
        });
      }
      return changed;
    },

    getLanguage: function () { return currentLang; },

    getLanguageInfo: function (code) {
      var wanted = code || currentLang;
      for (var i = 0; i < LANGUAGES.length; i++) {
        if (LANGUAGES[i].code === wanted) return LANGUAGES[i];
      }
      return LANGUAGES[0];
    },

    isSupported: isSupported,

    /* Register a callback fired whenever the language changes. */
    onChange: function (fn) {
      if (typeof fn === "function") listeners.push(fn);
      return I18n;
    },

    t: t,

    /* Returns the correct unit word for a subject, in the active language.
       kind = "Chapter" | "Category"; form = "" | "lower" | "plural" */
    unit: function (kind, form) {
      var base = (String(kind).toLowerCase() === "category") ? "unit.category" : "unit.chapter";
      return t(form ? base + "." + form : base);
    },

    /* Exposed for the QA harness so it can verify key parity. */
    _tables: STRINGS
  };

  global.QuizMaxI18n = I18n;
  global.t = t;   // short global alias used throughout app.js
})(window);
