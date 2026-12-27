/* ============================================================================
   QuizMax — data/class7.js
   Chapter/category NAMES ONLY (no questions yet).
   See data/class6.js for the bilingual format guide.
   ==========================================================================*/
QuizMaxData.registerClass({
  id: "class7",
  name: { en: "Class 7", hi: "कक्षा 7" },
  short: "7",
  description: { en: "Building core skills", hi: "मूल कौशल का निर्माण" },
  subjects: [
    /* ======================= MATHEMATICS — chapter-wise ==================== */
    {
      id: "maths",
      icon: "math",
      unitLabel: "Chapter",

      /* ----------------------------------------------------------------
         कक्षा 7 गणित — 13 अध्याय (केवल नाम)
         CLASS 7 MATHEMATICS — 13 chapters (names only)

         हर अध्याय अभी खाली है (questions: []). ऐप इन्हें
         "अभी कोई प्रश्न उपलब्ध नहीं है" के रूप में दिखाता है — कोई नकली क्विज़ नहीं।

         प्रश्न जोड़ने के लिए बस उसी अध्याय की questions array भरें:

           questions: [
             {
               id: "math-class7-triangles-001",
               question:      { en: "...", hi: "..." },
               options:       ["...", "...", "...", "..."],
               correctAnswer: "...",
               explanation:   { en: "...", hi: "..." }
             }
           ]

         Engine, navigation या UI में कुछ बदलने की ज़रूरत नहीं।
         ---------------------------------------------------------------- */
      groups: [
        {
          id: "rational-numbers",
          name: {
            en: "Chapter 1 · Rational Numbers",
            hi: "अध्याय 1 · परिमेय संख्याएँ"
          },
          questions: [
        {
          id: "maths-class7-ch1-001",
          question: {
            en: "In a rational number p/q, what can q never be?",
            hi: "परिमेय संख्या p/q में q का मान क्या नहीं हो सकता?"
          },
          options: [
            "0",
            "1",
            "-1",
            "2"
          ],
          correctAnswer: "0",
          explanation: {
            en: "The denominator q cannot be zero, since division by zero is undefined.",
            hi: "हर (q) शून्य नहीं हो सकता, क्योंकि शून्य से भाग परिभाषित नहीं है।"
          }
        },
        {
          id: "maths-class7-ch1-002",
          question: {
            en: "Is every integer a rational number?",
            hi: "क्या प्रत्येक पूर्णांक एक परिमेय संख्या है?"
          },
          options: [
            { en: "Yes, because it can be written as p/1", hi: "हाँ, क्योंकि उसे p/1 रूप में लिखा जा सकता है" },
            { en: "No, never", hi: "नहीं, कभी नहीं" },
            { en: "Only positive integers", hi: "केवल धनात्मक पूर्णांक" },
            { en: "Only zero", hi: "केवल शून्य" }
          ],
          correctAnswer: { en: "Yes, because it can be written as p/1", hi: "हाँ, क्योंकि उसे p/1 रूप में लिखा जा सकता है" },
          explanation: {
            en: "5 can be written as 5/1, so every integer is rational.",
            hi: "5 को 5/1 लिखा जा सकता है, इसलिए हर पूर्णांक परिमेय संख्या है।"
          }
        },
        {
          id: "maths-class7-ch1-003",
          question: {
            en: "What is the denominator of the rational number -5/9?",
            hi: "परिमेय संख्या -5/9 का हर क्या है?"
          },
          options: [
            "9",
            "-5",
            "-9",
            "5"
          ],
          correctAnswer: "9",
          explanation: {
            en: "In -5/9 the denominator is 9 and the numerator is -5.",
            hi: "-5/9 में हर 9 है और अंश -5 है।"
          }
        },
        {
          id: "maths-class7-ch1-004",
          question: {
            en: "Which of the following is not a rational number?",
            hi: "निम्न में से कौन परिमेय संख्या नहीं है?"
          },
          options: [
            "3/4",
            "-2/5",
            "7/0",
            "0/8"
          ],
          correctAnswer: "7/0",
          explanation: {
            en: "7/0 has zero in the denominator, so it is not rational.",
            hi: "7/0 में हर शून्य है, इसलिए यह परिमेय संख्या नहीं है।"
          }
        },
        {
          id: "maths-class7-ch1-005",
          question: {
            en: "Which rational number is equivalent to 2/3?",
            hi: "2/3 के तुल्य परिमेय संख्या कौन-सी है?"
          },
          options: [
            "4/6",
            "3/2",
            "2/6",
            "4/3"
          ],
          correctAnswer: "4/6",
          explanation: {
            en: "Multiplying numerator and denominator by 2 gives 2/3 = 4/6.",
            hi: "अंश और हर दोनों को 2 से गुणा करने पर 2/3 = 4/6 मिलता है।"
          }
        },
        {
          id: "maths-class7-ch1-006",
          question: {
            en: "In -3/5 = ?/10, what is the missing number?",
            hi: "-3/5 = ?/10 में लुप्त संख्या क्या है?"
          },
          options: [
            "-6",
            "6",
            "-3",
            "-15"
          ],
          correctAnswer: "-6",
          explanation: {
            en: "The denominator is doubled, so the numerator becomes -3 × 2 = -6.",
            hi: "हर 5 से 10 करने के लिए 2 से गुणा किया, अतः अंश -3 × 2 = -6।"
          }
        },
        {
          id: "maths-class7-ch1-007",
          question: {
            en: "What is the standard form of 6/8?",
            hi: "6/8 का मानक रूप क्या है?"
          },
          options: [
            "3/4",
            "2/3",
            "8/6",
            "4/3"
          ],
          correctAnswer: "3/4",
          explanation: {
            en: "The HCF of 6 and 8 is 2; dividing both gives 3/4.",
            hi: "6 और 8 का महत्तम समापवर्तक 2 है; दोनों को 2 से भाग देने पर 3/4 मिलता है।"
          }
        },
        {
          id: "maths-class7-ch1-008",
          question: {
            en: "What is the standard form of -12/16?",
            hi: "-12/16 का मानक रूप क्या है?"
          },
          options: [
            "-3/4",
            "3/4",
            "-4/6",
            "-4/3"
          ],
          correctAnswer: "-3/4",
          explanation: {
            en: "The HCF of 12 and 16 is 4, so -12/16 = -3/4.",
            hi: "12 और 16 का महत्तम समापवर्तक 4 है, अतः -12/16 = -3/4।"
          }
        },
        {
          id: "maths-class7-ch1-009",
          question: {
            en: "Write 15/25 in its simplest form.",
            hi: "15/25 को सरलतम रूप में लिखिए।"
          },
          options: [
            "3/5",
            "5/3",
            "5/15",
            "1/5"
          ],
          correctAnswer: "3/5",
          explanation: {
            en: "The HCF of 15 and 25 is 5, so 15/25 = 3/5.",
            hi: "15 और 25 का महत्तम समापवर्तक 5 है, अतः 15/25 = 3/5।"
          }
        },
        {
          id: "maths-class7-ch1-010",
          question: {
            en: "What do you get on simplifying -7/-14?",
            hi: "-7/-14 को सरलतम रूप में लिखने पर क्या मिलेगा?"
          },
          options: [
            "1/2",
            "-1/2",
            "2",
            "-2"
          ],
          correctAnswer: "1/2",
          explanation: {
            en: "The two negative signs cancel and 7/14 = 1/2.",
            hi: "दोनों ऋण चिह्न कट जाते हैं और 7/14 = 1/2 मिलता है।"
          }
        },
        {
          id: "maths-class7-ch1-011",
          question: {
            en: "In the standard form of a rational number, the denominator is always what?",
            hi: "किसी परिमेय संख्या के मानक रूप में हर कैसा होता है?"
          },
          options: [
            { en: "Positive", hi: "धनात्मक" },
            { en: "Negative", hi: "ऋणात्मक" },
            { en: "Zero", hi: "शून्य" },
            { en: "Anything", hi: "कुछ भी" }
          ],
          correctAnswer: { en: "Positive", hi: "धनात्मक" },
          explanation: {
            en: "In standard form the denominator is kept positive and the terms are co-prime.",
            hi: "मानक रूप में हर सदैव धनात्मक रखा जाता है और अंश-हर सहअभाज्य होते हैं।"
          }
        },
        {
          id: "maths-class7-ch1-012",
          question: {
            en: "What is the standard form of 5/-9?",
            hi: "5/-9 का मानक रूप क्या होगा?"
          },
          options: [
            "-5/9",
            "5/9",
            "-9/5",
            "9/5"
          ],
          correctAnswer: "-5/9",
          explanation: {
            en: "Moving the negative sign to the numerator gives -5/9.",
            hi: "ऋण चिह्न को अंश में ले जाने पर 5/-9 = -5/9 मिलता है।"
          }
        },
        {
          id: "maths-class7-ch1-013",
          question: {
            en: "Which is greater, 2/5 or 3/5?",
            hi: "2/5 और 3/5 में कौन बड़ी है?"
          },
          options: [
            "3/5",
            "2/5",
            { en: "Both are equal", hi: "दोनों बराबर" },
            { en: "Cannot be compared", hi: "तुलना संभव नहीं" }
          ],
          correctAnswer: "3/5",
          explanation: {
            en: "With equal denominators the larger numerator wins, so 3/5 is greater.",
            hi: "हर समान होने पर बड़े अंश वाली संख्या बड़ी होती है, अतः 3/5 बड़ी है।"
          }
        },
        {
          id: "maths-class7-ch1-014",
          question: {
            en: "Which is greater, -2/3 or -1/3?",
            hi: "-2/3 और -1/3 में कौन बड़ी है?"
          },
          options: [
            "-1/3",
            "-2/3",
            { en: "Both are equal", hi: "दोनों बराबर" },
            { en: "Neither", hi: "कोई नहीं" }
          ],
          correctAnswer: "-1/3",
          explanation: {
            en: "Among negatives the one closer to zero is greater, so -1/3 is greater.",
            hi: "ऋणात्मक संख्याओं में जिसका निरपेक्ष मान छोटा हो वह बड़ी होती है, अतः -1/3 बड़ी है।"
          }
        },
        {
          id: "maths-class7-ch1-015",
          question: {
            en: "Which is greater, 3/4 or 2/3?",
            hi: "3/4 और 2/3 में कौन बड़ी है?"
          },
          options: [
            "3/4",
            "2/3",
            { en: "Both are equal", hi: "दोनों बराबर" },
            { en: "Not determinable", hi: "निर्धारित नहीं" }
          ],
          correctAnswer: "3/4",
          explanation: {
            en: "Taking LCD 12, 3/4 = 9/12 and 2/3 = 8/12, so 3/4 is greater.",
            hi: "समान हर 12 लेने पर 3/4 = 9/12 और 2/3 = 8/12, अतः 3/4 बड़ी है।"
          }
        },
        {
          id: "maths-class7-ch1-016",
          question: {
            en: "Which of -5/8 and -3/8 is smaller?",
            hi: "-5/8 और -3/8 में कौन-सी संख्या छोटी है?"
          },
          options: [
            "-5/8",
            "-3/8",
            { en: "Both are equal", hi: "दोनों बराबर" },
            { en: "Neither", hi: "कोई नहीं" }
          ],
          correctAnswer: "-5/8",
          explanation: {
            en: "-5/8 lies to the left of -3/8 on the number line, so it is smaller.",
            hi: "-5/8 संख्या रेखा पर -3/8 के बाईं ओर है, अतः वह छोटी है।"
          }
        },
        {
          id: "maths-class7-ch1-017",
          question: {
            en: "Which rational numbers lie to the left of zero on the number line?",
            hi: "संख्या रेखा पर शून्य के बाईं ओर कौन-सी परिमेय संख्याएँ होती हैं?"
          },
          options: [
            { en: "Negative ones", hi: "ऋणात्मक" },
            { en: "Positive ones", hi: "धनात्मक" },
            { en: "Only integers", hi: "केवल पूर्णांक" },
            { en: "Only fractions", hi: "केवल भिन्न" }
          ],
          correctAnswer: { en: "Negative ones", hi: "ऋणात्मक" },
          explanation: {
            en: "All negative rational numbers lie to the left of zero.",
            hi: "शून्य के बाईं ओर सभी ऋणात्मक परिमेय संख्याएँ होती हैं।"
          }
        },
        {
          id: "maths-class7-ch1-018",
          question: {
            en: "Which rational number lies exactly midway between 1/2 and 1/3?",
            hi: "1/2 और 1/3 के ठीक बीच वाली परिमेय संख्या कौन-सी है?"
          },
          options: [
            "5/12",
            "2/5",
            "1/6",
            "3/5"
          ],
          correctAnswer: "5/12",
          explanation: {
            en: "The midpoint is (1/2 + 1/3) ÷ 2 = (5/6) ÷ 2 = 5/12.",
            hi: "मध्य संख्या = (1/2 + 1/3) ÷ 2 = (5/6) ÷ 2 = 5/12।"
          }
        },
        {
          id: "maths-class7-ch1-019",
          question: {
            en: "Which rational number lies between -1 and 0?",
            hi: "-1 और 0 के बीच कौन-सी परिमेय संख्या है?"
          },
          options: [
            "-1/2",
            "1/2",
            "-3/2",
            "-1"
          ],
          correctAnswer: "-1/2",
          explanation: {
            en: "-1/2 equals -0.5, which lies between -1 and 0.",
            hi: "-1/2 का मान -0.5 है, जो -1 और 0 के बीच आता है।"
          }
        },
        {
          id: "maths-class7-ch1-020",
          question: {
            en: "How many rational numbers lie between two different rational numbers?",
            hi: "दो भिन्न परिमेय संख्याओं के बीच कितनी परिमेय संख्याएँ होती हैं?"
          },
          options: [
            { en: "Infinitely many", hi: "अनंत" },
            { en: "Exactly one", hi: "केवल एक" },
            { en: "Two", hi: "दो" },
            { en: "None", hi: "कोई नहीं" }
          ],
          correctAnswer: { en: "Infinitely many", hi: "अनंत" },
          explanation: {
            en: "There are infinitely many rationals between any two rationals.",
            hi: "किन्हीं दो परिमेय संख्याओं के बीच अनंत परिमेय संख्याएँ होती हैं।"
          }
        },
        {
          id: "maths-class7-ch1-021",
          question: {
            en: "What is the value of 2/7 + 3/7?",
            hi: "2/7 + 3/7 का मान क्या है?"
          },
          options: [
            "5/7",
            "5/14",
            "6/7",
            "1/7"
          ],
          correctAnswer: "5/7",
          explanation: {
            en: "Denominators are equal, so (2 + 3)/7 = 5/7.",
            hi: "हर समान है, अतः अंश जोड़ने पर (2 + 3)/7 = 5/7।"
          }
        },
        {
          id: "maths-class7-ch1-022",
          question: {
            en: "What is 3/8 + 1/8 in simplest form?",
            hi: "3/8 + 1/8 का सरलतम रूप में मान क्या है?"
          },
          options: [
            "1/2",
            "3/16",
            "3/8",
            "1/4"
          ],
          correctAnswer: "1/2",
          explanation: {
            en: "3/8 + 1/8 = 4/8 = 1/2.",
            hi: "3/8 + 1/8 = 4/8 = 1/2।"
          }
        },
        {
          id: "maths-class7-ch1-023",
          question: {
            en: "What is the value of 1/2 + 1/3?",
            hi: "1/2 + 1/3 का मान क्या है?"
          },
          options: [
            "5/6",
            "2/5",
            "1/5",
            "2/6"
          ],
          correctAnswer: "5/6",
          explanation: {
            en: "With LCD 6, 3/6 + 2/6 = 5/6.",
            hi: "समान हर 6 लेने पर 3/6 + 2/6 = 5/6।"
          }
        },
        {
          id: "maths-class7-ch1-024",
          question: {
            en: "What is the value of 2/3 + (-1/3)?",
            hi: "2/3 + (-1/3) का मान क्या है?"
          },
          options: [
            "1/3",
            "-1/3",
            "1",
            "2/3"
          ],
          correctAnswer: "1/3",
          explanation: {
            en: "2/3 - 1/3 = 1/3.",
            hi: "2/3 - 1/3 = 1/3।"
          }
        },
        {
          id: "maths-class7-ch1-025",
          question: {
            en: "What is the value of -3/5 + 2/5?",
            hi: "-3/5 + 2/5 का मान क्या है?"
          },
          options: [
            "-1/5",
            "1/5",
            "-5",
            "5"
          ],
          correctAnswer: "-1/5",
          explanation: {
            en: "(-3 + 2)/5 = -1/5.",
            hi: "(-3 + 2)/5 = -1/5।"
          }
        },
        {
          id: "maths-class7-ch1-026",
          question: {
            en: "What is 5/6 - 1/6 in simplest form?",
            hi: "5/6 - 1/6 का सरलतम मान क्या है?"
          },
          options: [
            "2/3",
            "1/3",
            "1/6",
            "5/6"
          ],
          correctAnswer: "2/3",
          explanation: {
            en: "5/6 - 1/6 = 4/6 = 2/3.",
            hi: "5/6 - 1/6 = 4/6 = 2/3।"
          }
        },
        {
          id: "maths-class7-ch1-027",
          question: {
            en: "What is the value of 3/4 - 1/2?",
            hi: "3/4 - 1/2 का मान क्या है?"
          },
          options: [
            "1/4",
            "1/2",
            "5/4",
            "3/8"
          ],
          correctAnswer: "1/4",
          explanation: {
            en: "3/4 - 2/4 = 1/4.",
            hi: "3/4 - 2/4 = 1/4।"
          }
        },
        {
          id: "maths-class7-ch1-028",
          question: {
            en: "What is the value of -1/2 - 1/2?",
            hi: "-1/2 - 1/2 का मान क्या है?"
          },
          options: [
            "-1",
            "0",
            "1",
            "-1/4"
          ],
          correctAnswer: "-1",
          explanation: {
            en: "-1/2 - 1/2 = -2/2 = -1.",
            hi: "-1/2 - 1/2 = -2/2 = -1।"
          }
        },
        {
          id: "maths-class7-ch1-029",
          question: {
            en: "What is the value of 2/3 × 3/4?",
            hi: "2/3 × 3/4 का मान क्या है?"
          },
          options: [
            "1/2",
            "6/7",
            "5/7",
            "3/7"
          ],
          correctAnswer: "1/2",
          explanation: {
            en: "2/3 × 3/4 = 6/12 = 1/2.",
            hi: "2/3 × 3/4 = 6/12 = 1/2।"
          }
        },
        {
          id: "maths-class7-ch1-030",
          question: {
            en: "What is the value of -2/5 × 5/2?",
            hi: "-2/5 × 5/2 का मान क्या है?"
          },
          options: [
            "-1",
            "1",
            "-5/2",
            "0"
          ],
          correctAnswer: "-1",
          explanation: {
            en: "-2/5 × 5/2 = -10/10 = -1.",
            hi: "-2/5 × 5/2 = -10/10 = -1।"
          }
        },
        {
          id: "maths-class7-ch1-031",
          question: {
            en: "What is the value of 3/7 × 0?",
            hi: "3/7 × 0 का मान क्या है?"
          },
          options: [
            "0",
            "3/7",
            "1",
            "7/3"
          ],
          correctAnswer: "0",
          explanation: {
            en: "Any number multiplied by zero gives zero.",
            hi: "किसी भी संख्या को शून्य से गुणा करने पर शून्य मिलता है।"
          }
        },
        {
          id: "maths-class7-ch1-032",
          question: {
            en: "What is the value of 4/9 ÷ 2/3?",
            hi: "4/9 ÷ 2/3 का मान क्या है?"
          },
          options: [
            "2/3",
            "8/27",
            "3/2",
            "4/6"
          ],
          correctAnswer: "2/3",
          explanation: {
            en: "4/9 ÷ 2/3 = 4/9 × 3/2 = 12/18 = 2/3.",
            hi: "4/9 ÷ 2/3 = 4/9 × 3/2 = 12/18 = 2/3।"
          }
        },
        {
          id: "maths-class7-ch1-033",
          question: {
            en: "What is the value of -3/4 ÷ 3/2?",
            hi: "-3/4 ÷ 3/2 का मान क्या है?"
          },
          options: [
            "-1/2",
            "1/2",
            "-9/8",
            "-2"
          ],
          correctAnswer: "-1/2",
          explanation: {
            en: "-3/4 × 2/3 = -6/12 = -1/2.",
            hi: "-3/4 × 2/3 = -6/12 = -1/2।"
          }
        },
        {
          id: "maths-class7-ch1-034",
          question: {
            en: "What is the reciprocal (multiplicative inverse) of 5/8?",
            hi: "5/8 का व्युत्क्रम (गुणनात्मक प्रतिलोम) क्या है?"
          },
          options: [
            "8/5",
            "-5/8",
            "-8/5",
            "5/8"
          ],
          correctAnswer: "8/5",
          explanation: {
            en: "The reciprocal swaps numerator and denominator, giving 8/5.",
            hi: "व्युत्क्रम में अंश और हर आपस में बदल जाते हैं, अतः 8/5।"
          }
        },
        {
          id: "maths-class7-ch1-035",
          question: {
            en: "What is the reciprocal of -2/7?",
            hi: "-2/7 का व्युत्क्रम क्या है?"
          },
          options: [
            "-7/2",
            "7/2",
            "2/7",
            "-2/7"
          ],
          correctAnswer: "-7/2",
          explanation: {
            en: "Since -2/7 × (-7/2) = 1, the reciprocal is -7/2.",
            hi: "-2/7 × (-7/2) = 1, अतः व्युत्क्रम -7/2 है।"
          }
        },
        {
          id: "maths-class7-ch1-036",
          question: {
            en: "Which rational number has no reciprocal?",
            hi: "किस परिमेय संख्या का व्युत्क्रम नहीं होता?"
          },
          options: [
            "0",
            "1",
            "-1",
            "1/2"
          ],
          correctAnswer: "0",
          explanation: {
            en: "Zero has no reciprocal because 1/0 is undefined.",
            hi: "शून्य का व्युत्क्रम नहीं होता, क्योंकि 1/0 परिभाषित नहीं है।"
          }
        },
        {
          id: "maths-class7-ch1-037",
          question: {
            en: "What is the additive inverse of 3/5?",
            hi: "3/5 का योज्य प्रतिलोम क्या है?"
          },
          options: [
            "-3/5",
            "5/3",
            "-5/3",
            "3/5"
          ],
          correctAnswer: "-3/5",
          explanation: {
            en: "Since 3/5 + (-3/5) = 0, the additive inverse is -3/5.",
            hi: "3/5 + (-3/5) = 0, अतः योज्य प्रतिलोम -3/5 है।"
          }
        },
        {
          id: "maths-class7-ch1-038",
          question: {
            en: "What is the additive inverse of -4/9?",
            hi: "-4/9 का योज्य प्रतिलोम क्या है?"
          },
          options: [
            "4/9",
            "-9/4",
            "9/4",
            "-4/9"
          ],
          correctAnswer: "4/9",
          explanation: {
            en: "Since -4/9 + 4/9 = 0, the additive inverse is 4/9.",
            hi: "-4/9 + 4/9 = 0, अतः योज्य प्रतिलोम 4/9 है।"
          }
        },
        {
          id: "maths-class7-ch1-039",
          question: {
            en: "What is the additive identity for rational numbers?",
            hi: "परिमेय संख्याओं के योग का तत्समक अवयव कौन-सा है?"
          },
          options: [
            "0",
            "1",
            "-1",
            "1/2"
          ],
          correctAnswer: "0",
          explanation: {
            en: "Adding 0 to any number leaves it unchanged.",
            hi: "किसी भी संख्या में 0 जोड़ने पर वही संख्या रहती है।"
          }
        },
        {
          id: "maths-class7-ch1-040",
          question: {
            en: "What is the multiplicative identity for rational numbers?",
            hi: "परिमेय संख्याओं के गुणन का तत्समक अवयव कौन-सा है?"
          },
          options: [
            "1",
            "0",
            "-1",
            "2"
          ],
          correctAnswer: "1",
          explanation: {
            en: "Multiplying any number by 1 leaves it unchanged.",
            hi: "किसी भी संख्या को 1 से गुणा करने पर वही संख्या रहती है।"
          }
        },
        {
          id: "maths-class7-ch1-041",
          question: {
            en: "What is the value of 7/7?",
            hi: "7/7 का मान क्या है?"
          },
          options: [
            "1",
            "0",
            "7",
            "1/7"
          ],
          correctAnswer: "1",
          explanation: {
            en: "When numerator equals denominator, the value is 1.",
            hi: "अंश और हर समान होने पर मान 1 होता है।"
          }
        },
        {
          id: "maths-class7-ch1-042",
          question: {
            en: "What is the value of 0/5?",
            hi: "0/5 का मान क्या है?"
          },
          options: [
            "0",
            "5",
            "1",
            { en: "Undefined", hi: "परिभाषित नहीं" }
          ],
          correctAnswer: "0",
          explanation: {
            en: "Zero divided by any non-zero number is zero.",
            hi: "शून्य को किसी भी अशून्य संख्या से भाग देने पर शून्य मिलता है।"
          }
        },
        {
          id: "maths-class7-ch1-043",
          question: {
            en: "Which statement about 5/0 is correct?",
            hi: "5/0 के बारे में क्या सही है?"
          },
          options: [
            { en: "It is undefined", hi: "यह परिभाषित नहीं है" },
            { en: "Its value is 0", hi: "इसका मान 0 है" },
            { en: "Its value is 5", hi: "इसका मान 5 है" },
            { en: "Its value is 1", hi: "इसका मान 1 है" }
          ],
          correctAnswer: { en: "It is undefined", hi: "यह परिभाषित नहीं है" },
          explanation: {
            en: "Division by zero is undefined.",
            hi: "शून्य से भाग देना परिभाषित नहीं है।"
          }
        },
        {
          id: "maths-class7-ch1-044",
          question: {
            en: "Write 1/2 in decimal form.",
            hi: "1/2 को दशमलव रूप में लिखिए।"
          },
          options: [
            "0.5",
            "0.2",
            "1.2",
            "0.25"
          ],
          correctAnswer: "0.5",
          explanation: {
            en: "1 ÷ 2 = 0.5.",
            hi: "1 ÷ 2 = 0.5।"
          }
        },
        {
          id: "maths-class7-ch1-045",
          question: {
            en: "What is the decimal form of 3/4?",
            hi: "3/4 का दशमलव रूप क्या है?"
          },
          options: [
            "0.75",
            "0.34",
            "0.5",
            "1.33"
          ],
          correctAnswer: "0.75",
          explanation: {
            en: "3 ÷ 4 = 0.75.",
            hi: "3 ÷ 4 = 0.75।"
          }
        },
        {
          id: "maths-class7-ch1-046",
          question: {
            en: "Write 0.25 as a rational number in simplest form.",
            hi: "0.25 को परिमेय संख्या के रूप में लिखिए।"
          },
          options: [
            "1/4",
            "1/25",
            "25/10",
            "2/5"
          ],
          correctAnswer: "1/4",
          explanation: {
            en: "0.25 = 25/100 = 1/4.",
            hi: "0.25 = 25/100 = 1/4।"
          }
        },
        {
          id: "maths-class7-ch1-047",
          question: {
            en: "Between which two integers does -7/2 lie?",
            hi: "-7/2 किन दो पूर्णांकों के बीच स्थित है?"
          },
          options: [
            { en: "-4 and -3", hi: "-4 और -3" },
            { en: "-3 and -2", hi: "-3 और -2" },
            { en: "3 and 4", hi: "3 और 4" },
            { en: "-7 and -2", hi: "-7 और -2" }
          ],
          correctAnswer: { en: "-4 and -3", hi: "-4 और -3" },
          explanation: {
            en: "-7/2 = -3.5, which lies between -4 and -3.",
            hi: "-7/2 = -3.5, जो -4 और -3 के बीच आता है।"
          }
        },
        {
          id: "maths-class7-ch1-048",
          question: {
            en: "Which of the following rational numbers is positive?",
            hi: "निम्न में से कौन-सी परिमेय संख्या धनात्मक है?"
          },
          options: [
            "-3/-7",
            "-3/7",
            "3/-7",
            "0/7"
          ],
          correctAnswer: "-3/-7",
          explanation: {
            en: "In -3/-7 the signs cancel to give the positive value 3/7.",
            hi: "-3/-7 में दोनों ऋण चिह्न कट जाते हैं और 3/7 धनात्मक मिलता है।"
          }
        },
        {
          id: "maths-class7-ch1-049",
          question: {
            en: "What is the value of 2/5 + 3/7?",
            hi: "परिमेय संख्याओं में जोड़ की क्रिया के लिए 2/5 + 3/7 का मान क्या है?"
          },
          options: [
            "29/35",
            "5/12",
            "6/35",
            "1/35"
          ],
          correctAnswer: "29/35",
          explanation: {
            en: "With LCD 35, 14/35 + 15/35 = 29/35.",
            hi: "समान हर 35 लेने पर 14/35 + 15/35 = 29/35।"
          }
        },
        {
          id: "maths-class7-ch1-050",
          question: {
            en: "What is the product of a non-zero rational number and its reciprocal?",
            hi: "किसी परिमेय संख्या का उसके व्युत्क्रम से गुणनफल क्या होता है?"
          },
          options: [
            "1",
            "0",
            "-1",
            { en: "The same number", hi: "वही संख्या" }
          ],
          correctAnswer: "1",
          explanation: {
            en: "For example 3/4 × 4/3 = 1; the product is always 1.",
            hi: "जैसे 3/4 × 4/3 = 1; अशून्य संख्या और उसके व्युत्क्रम का गुणनफल सदैव 1 होता है।"
          }
        }
          ]
        },
        {
          id: "exponents-and-powers",
          name: {
            en: "Chapter 2 · Exponents and Powers",
            hi: "अध्याय 2 · घातांक और घात"
          },
          questions: [
        {
          id: "maths-class7-ch2-001",
          question: {
            en: "In 2^5, what is 2 called?",
            hi: "2^5 में 2 को क्या कहते हैं?"
          },
          options: [
            { en: "The base", hi: "आधार" },
            { en: "The exponent", hi: "घातांक" },
            { en: "The product", hi: "गुणनफल" },
            { en: "The quotient", hi: "भागफल" }
          ],
          correctAnswer: { en: "The base", hi: "आधार" },
          explanation: {
            en: "The number being multiplied repeatedly is called the base.",
            hi: "जिस संख्या को बार-बार गुणा किया जाता है, वह आधार कहलाती है।"
          }
        },
        {
          id: "maths-class7-ch2-002",
          question: {
            en: "In 2^5, what is 5 called?",
            hi: "2^5 में 5 को क्या कहते हैं?"
          },
          options: [
            { en: "The exponent", hi: "घातांक" },
            { en: "The base", hi: "आधार" },
            { en: "The sum", hi: "योगफल" },
            { en: "The remainder", hi: "शेषफल" }
          ],
          correctAnswer: { en: "The exponent", hi: "घातांक" },
          explanation: {
            en: "The raised number is the exponent, telling how many times the base is multiplied.",
            hi: "ऊपर लिखी संख्या घातांक कहलाती है, जो बताती है कि आधार कितनी बार गुणा हुआ।"
          }
        },
        {
          id: "maths-class7-ch2-003",
          question: {
            en: "What is the value of 2^5?",
            hi: "2^5 का मान क्या है?"
          },
          options: [
            "32",
            "10",
            "25",
            "16"
          ],
          correctAnswer: "32",
          explanation: {
            en: "2 × 2 × 2 × 2 × 2 = 32.",
            hi: "2 × 2 × 2 × 2 × 2 = 32।"
          }
        },
        {
          id: "maths-class7-ch2-004",
          question: {
            en: "What is the value of 3^4?",
            hi: "3^4 का मान क्या है?"
          },
          options: [
            "81",
            "12",
            "64",
            "27"
          ],
          correctAnswer: "81",
          explanation: {
            en: "3 × 3 × 3 × 3 = 81.",
            hi: "3 × 3 × 3 × 3 = 81।"
          }
        },
        {
          id: "maths-class7-ch2-005",
          question: {
            en: "What is the value of 5^3?",
            hi: "5^3 का मान क्या है?"
          },
          options: [
            "125",
            "15",
            "25",
            "150"
          ],
          correctAnswer: "125",
          explanation: {
            en: "5 × 5 × 5 = 125.",
            hi: "5 × 5 × 5 = 125।"
          }
        },
        {
          id: "maths-class7-ch2-006",
          question: {
            en: "What is the value of 10^4?",
            hi: "10^4 का मान क्या है?"
          },
          options: [
            "10000",
            "40",
            "1000",
            "100000"
          ],
          correctAnswer: "10000",
          explanation: {
            en: "10^4 = 10 × 10 × 10 × 10 = 10000.",
            hi: "10^4 = 10 × 10 × 10 × 10 = 10000।"
          }
        },
        {
          id: "maths-class7-ch2-007",
          question: {
            en: "What is the value of any non-zero number raised to the power zero?",
            hi: "किसी भी अशून्य संख्या की शून्य घात का मान क्या होता है?"
          },
          options: [
            "1",
            "0",
            { en: "The number itself", hi: "वही संख्या" },
            { en: "Undefined", hi: "परिभाषित नहीं" }
          ],
          correctAnswer: "1",
          explanation: {
            en: "a^0 = 1 for any a not equal to zero.",
            hi: "a^0 = 1 (जहाँ a ≠ 0)।"
          }
        },
        {
          id: "maths-class7-ch2-008",
          question: {
            en: "What is the value of 7^0?",
            hi: "7^0 का मान क्या है?"
          },
          options: [
            "1",
            "0",
            "7",
            "70"
          ],
          correctAnswer: "1",
          explanation: {
            en: "Any non-zero number to the power zero equals 1.",
            hi: "किसी भी अशून्य संख्या की शून्य घात 1 होती है।"
          }
        },
        {
          id: "maths-class7-ch2-009",
          question: {
            en: "What is the value of a number raised to the power one?",
            hi: "किसी संख्या की पहली घात का मान क्या होता है?"
          },
          options: [
            { en: "The number itself", hi: "वही संख्या" },
            { en: "1", hi: "1" },
            { en: "0", hi: "0" },
            { en: "Twice the number", hi: "उसका दुगुना" }
          ],
          correctAnswer: { en: "The number itself", hi: "वही संख्या" },
          explanation: {
            en: "a^1 = a; for example 9^1 = 9.",
            hi: "a^1 = a; जैसे 9^1 = 9।"
          }
        },
        {
          id: "maths-class7-ch2-010",
          question: {
            en: "What is the value of (-2)^3?",
            hi: "(-2)^3 का मान क्या है?"
          },
          options: [
            "-8",
            "8",
            "-6",
            "6"
          ],
          correctAnswer: "-8",
          explanation: {
            en: "(-2) × (-2) × (-2) = -8; an odd power keeps the sign negative.",
            hi: "(-2) × (-2) × (-2) = -8; विषम घात होने पर चिह्न ऋणात्मक रहता है।"
          }
        },
        {
          id: "maths-class7-ch2-011",
          question: {
            en: "What is the value of (-2)^4?",
            hi: "(-2)^4 का मान क्या है?"
          },
          options: [
            "16",
            "-16",
            "8",
            "-8"
          ],
          correctAnswer: "16",
          explanation: {
            en: "An even power gives a positive result, so (-2)^4 = 16.",
            hi: "सम घात होने पर परिणाम धनात्मक होता है, अतः (-2)^4 = 16।"
          }
        },
        {
          id: "maths-class7-ch2-012",
          question: {
            en: "What is the value of (-1)^100?",
            hi: "(-1)^100 का मान क्या है?"
          },
          options: [
            "1",
            "-1",
            "100",
            "0"
          ],
          correctAnswer: "1",
          explanation: {
            en: "The exponent is even, so the value is 1.",
            hi: "घातांक सम है, अतः मान 1 होगा।"
          }
        },
        {
          id: "maths-class7-ch2-013",
          question: {
            en: "What is the value of (-1)^7?",
            hi: "(-1)^7 का मान क्या है?"
          },
          options: [
            "-1",
            "1",
            "7",
            "-7"
          ],
          correctAnswer: "-1",
          explanation: {
            en: "The exponent is odd, so the value is -1.",
            hi: "घातांक विषम है, अतः मान -1 होगा।"
          }
        },
        {
          id: "maths-class7-ch2-014",
          question: {
            en: "What is a^m × a^n equal to?",
            hi: "a^m × a^n किसके बराबर है?"
          },
          options: [
            "a^(m+n)",
            "a^(m-n)",
            "a^(m×n)",
            "a^(m÷n)"
          ],
          correctAnswer: "a^(m+n)",
          explanation: {
            en: "When multiplying powers with the same base, exponents are added.",
            hi: "समान आधार वाली घातों को गुणा करने पर घातांक जुड़ते हैं।"
          }
        },
        {
          id: "maths-class7-ch2-015",
          question: {
            en: "What is 2^3 × 2^4 equal to?",
            hi: "2^3 × 2^4 किसके बराबर है?"
          },
          options: [
            "2^7",
            "2^12",
            "4^7",
            "2^1"
          ],
          correctAnswer: "2^7",
          explanation: {
            en: "Exponents add: 2^(3+4) = 2^7.",
            hi: "घातांक जुड़ते हैं: 2^(3+4) = 2^7।"
          }
        },
        {
          id: "maths-class7-ch2-016",
          question: {
            en: "What is the numerical value of 2^3 × 2^4?",
            hi: "2^3 × 2^4 का संख्यात्मक मान क्या है?"
          },
          options: [
            "128",
            "56",
            "64",
            "168"
          ],
          correctAnswer: "128",
          explanation: {
            en: "2^7 = 128.",
            hi: "2^7 = 128।"
          }
        },
        {
          id: "maths-class7-ch2-017",
          question: {
            en: "What is a^m ÷ a^n equal to (m > n)?",
            hi: "a^m ÷ a^n किसके बराबर है (m > n)?"
          },
          options: [
            "a^(m-n)",
            "a^(m+n)",
            "a^(m×n)",
            "a^(n-m)"
          ],
          correctAnswer: "a^(m-n)",
          explanation: {
            en: "When dividing powers with the same base, exponents are subtracted.",
            hi: "समान आधार वाली घातों को भाग देने पर घातांक घटते हैं।"
          }
        },
        {
          id: "maths-class7-ch2-018",
          question: {
            en: "What is 5^7 ÷ 5^4 equal to?",
            hi: "5^7 ÷ 5^4 किसके बराबर है?"
          },
          options: [
            "5^3",
            "5^11",
            "5^28",
            "1^3"
          ],
          correctAnswer: "5^3",
          explanation: {
            en: "Exponents subtract: 5^(7-4) = 5^3.",
            hi: "घातांक घटते हैं: 5^(7-4) = 5^3।"
          }
        },
        {
          id: "maths-class7-ch2-019",
          question: {
            en: "What is the numerical value of 3^6 ÷ 3^4?",
            hi: "3^6 ÷ 3^4 का संख्यात्मक मान क्या है?"
          },
          options: [
            "9",
            "3",
            "27",
            "81"
          ],
          correctAnswer: "9",
          explanation: {
            en: "3^(6-4) = 3^2 = 9.",
            hi: "3^(6-4) = 3^2 = 9।"
          }
        },
        {
          id: "maths-class7-ch2-020",
          question: {
            en: "What is (a^m)^n equal to?",
            hi: "(a^m)^n किसके बराबर है?"
          },
          options: [
            "a^(m×n)",
            "a^(m+n)",
            "a^(m-n)",
            "a^m + a^n"
          ],
          correctAnswer: "a^(m×n)",
          explanation: {
            en: "A power of a power multiplies the exponents.",
            hi: "घात की घात लेने पर घातांक गुणा होते हैं।"
          }
        },
        {
          id: "maths-class7-ch2-021",
          question: {
            en: "What is (2^3)^2 equal to?",
            hi: "(2^3)^2 किसके बराबर है?"
          },
          options: [
            "2^6",
            "2^5",
            "2^9",
            "4^3"
          ],
          correctAnswer: "2^6",
          explanation: {
            en: "Exponents multiply: 2^(3×2) = 2^6.",
            hi: "घातांक गुणा होते हैं: 2^(3×2) = 2^6।"
          }
        },
        {
          id: "maths-class7-ch2-022",
          question: {
            en: "What is the numerical value of (2^3)^2?",
            hi: "(2^3)^2 का संख्यात्मक मान क्या है?"
          },
          options: [
            "64",
            "32",
            "128",
            "12"
          ],
          correctAnswer: "64",
          explanation: {
            en: "2^6 = 64.",
            hi: "2^6 = 64।"
          }
        },
        {
          id: "maths-class7-ch2-023",
          question: {
            en: "What is a^m × b^m equal to?",
            hi: "a^m × b^m किसके बराबर है?"
          },
          options: [
            "(ab)^m",
            "(a+b)^m",
            "a^(m+m)",
            "(a-b)^m"
          ],
          correctAnswer: "(ab)^m",
          explanation: {
            en: "Powers with the same exponent combine as (ab)^m.",
            hi: "समान घातांक वाली संख्याओं का गुणनफल (ab)^m होता है।"
          }
        },
        {
          id: "maths-class7-ch2-024",
          question: {
            en: "What is 2^3 × 3^3 equal to?",
            hi: "2^3 × 3^3 किसके बराबर है?"
          },
          options: [
            "6^3",
            "5^3",
            "6^6",
            "5^6"
          ],
          correctAnswer: "6^3",
          explanation: {
            en: "With equal exponents the bases multiply: (2×3)^3 = 6^3.",
            hi: "समान घातांक होने पर आधार गुणा होते हैं: (2×3)^3 = 6^3।"
          }
        },
        {
          id: "maths-class7-ch2-025",
          question: {
            en: "What is the numerical value of 2^3 × 3^3?",
            hi: "2^3 × 3^3 का संख्यात्मक मान क्या है?"
          },
          options: [
            "216",
            "125",
            "36",
            "72"
          ],
          correctAnswer: "216",
          explanation: {
            en: "6^3 = 216.",
            hi: "6^3 = 216।"
          }
        },
        {
          id: "maths-class7-ch2-026",
          question: {
            en: "What is a^m ÷ b^m equal to?",
            hi: "a^m ÷ b^m किसके बराबर है?"
          },
          options: [
            "(a/b)^m",
            "(a-b)^m",
            "a^(m÷m)",
            "(ab)^m"
          ],
          correctAnswer: "(a/b)^m",
          explanation: {
            en: "With equal exponents the bases are divided.",
            hi: "समान घातांक होने पर आधारों का भागफल लिया जाता है।"
          }
        },
        {
          id: "maths-class7-ch2-027",
          question: {
            en: "What is the value of 8^2 ÷ 4^2?",
            hi: "8^2 ÷ 4^2 का मान क्या है?"
          },
          options: [
            "4",
            "2",
            "16",
            "8"
          ],
          correctAnswer: "4",
          explanation: {
            en: "(8/4)^2 = 2^2 = 4.",
            hi: "(8/4)^2 = 2^2 = 4।"
          }
        },
        {
          id: "maths-class7-ch2-028",
          question: {
            en: "What is the value of 1 raised to any power?",
            hi: "1 की कोई भी घात का मान क्या होता है?"
          },
          options: [
            "1",
            "0",
            { en: "The exponent itself", hi: "वह घातांक" },
            { en: "Undefined", hi: "परिभाषित नहीं" }
          ],
          correctAnswer: "1",
          explanation: {
            en: "Multiplying 1 any number of times still gives 1.",
            hi: "1 को कितनी भी बार गुणा करें, मान 1 ही रहता है।"
          }
        },
        {
          id: "maths-class7-ch2-029",
          question: {
            en: "What is the value of 0^5?",
            hi: "0^5 का मान क्या है?"
          },
          options: [
            "0",
            "1",
            "5",
            { en: "Undefined", hi: "परिभाषित नहीं" }
          ],
          correctAnswer: "0",
          explanation: {
            en: "Zero multiplied any number of times remains zero.",
            hi: "शून्य को कितनी भी बार गुणा करें, मान शून्य रहता है।"
          }
        },
        {
          id: "maths-class7-ch2-030",
          question: {
            en: "Write 81 as a power of 3.",
            hi: "81 को 3 के घात के रूप में लिखिए।"
          },
          options: [
            "3^4",
            "3^3",
            "3^5",
            "3^2"
          ],
          correctAnswer: "3^4",
          explanation: {
            en: "3 × 3 × 3 × 3 = 81, so 81 = 3^4.",
            hi: "3 × 3 × 3 × 3 = 81, अतः 81 = 3^4।"
          }
        },
        {
          id: "maths-class7-ch2-031",
          question: {
            en: "Write 64 as a power of 2.",
            hi: "64 को 2 के घात के रूप में लिखिए।"
          },
          options: [
            "2^6",
            "2^5",
            "2^7",
            "2^8"
          ],
          correctAnswer: "2^6",
          explanation: {
            en: "2^6 = 64.",
            hi: "2^6 = 64।"
          }
        },
        {
          id: "maths-class7-ch2-032",
          question: {
            en: "Write 125 as a power of 5.",
            hi: "125 को 5 के घात के रूप में लिखिए।"
          },
          options: [
            "5^3",
            "5^2",
            "5^4",
            "5^5"
          ],
          correctAnswer: "5^3",
          explanation: {
            en: "5 × 5 × 5 = 125, so 125 = 5^3.",
            hi: "5 × 5 × 5 = 125, अतः 125 = 5^3।"
          }
        },
        {
          id: "maths-class7-ch2-033",
          question: {
            en: "Write 1000 as a power of 10.",
            hi: "1000 को 10 के घात के रूप में लिखिए।"
          },
          options: [
            "10^3",
            "10^2",
            "10^4",
            "10^5"
          ],
          correctAnswer: "10^3",
          explanation: {
            en: "10 × 10 × 10 = 1000.",
            hi: "10 × 10 × 10 = 1000।"
          }
        },
        {
          id: "maths-class7-ch2-034",
          question: {
            en: "What is the value of 2^10?",
            hi: "2^10 का मान क्या है?"
          },
          options: [
            "1024",
            "100",
            "512",
            "2048"
          ],
          correctAnswer: "1024",
          explanation: {
            en: "2^10 = 1024.",
            hi: "2^10 = 1024।"
          }
        },
        {
          id: "maths-class7-ch2-035",
          question: {
            en: "What is the value of 4^3?",
            hi: "4^3 का मान क्या है?"
          },
          options: [
            "64",
            "12",
            "16",
            "81"
          ],
          correctAnswer: "64",
          explanation: {
            en: "4 × 4 × 4 = 64.",
            hi: "4 × 4 × 4 = 64।"
          }
        },
        {
          id: "maths-class7-ch2-036",
          question: {
            en: "What is the value of 6^2?",
            hi: "6^2 का मान क्या है?"
          },
          options: [
            "36",
            "12",
            "62",
            "18"
          ],
          correctAnswer: "36",
          explanation: {
            en: "6 × 6 = 36.",
            hi: "6 × 6 = 36।"
          }
        },
        {
          id: "maths-class7-ch2-037",
          question: {
            en: "What is the value of 9^2?",
            hi: "9^2 का मान क्या है?"
          },
          options: [
            "81",
            "18",
            "92",
            "27"
          ],
          correctAnswer: "81",
          explanation: {
            en: "9 × 9 = 81.",
            hi: "9 × 9 = 81।"
          }
        },
        {
          id: "maths-class7-ch2-038",
          question: {
            en: "What is the value of 2^3 + 3^2?",
            hi: "2^3 + 3^2 का मान क्या है?"
          },
          options: [
            "17",
            "13",
            "36",
            "72"
          ],
          correctAnswer: "17",
          explanation: {
            en: "8 + 9 = 17.",
            hi: "8 + 9 = 17।"
          }
        },
        {
          id: "maths-class7-ch2-039",
          question: {
            en: "What is the value of 3^3 - 2^3?",
            hi: "3^3 - 2^3 का मान क्या है?"
          },
          options: [
            "19",
            "1",
            "5",
            "35"
          ],
          correctAnswer: "19",
          explanation: {
            en: "27 - 8 = 19.",
            hi: "27 - 8 = 19।"
          }
        },
        {
          id: "maths-class7-ch2-040",
          question: {
            en: "What is the value of 2^4 × 2^0?",
            hi: "2^4 × 2^0 का मान क्या है?"
          },
          options: [
            "16",
            "1",
            "0",
            "32"
          ],
          correctAnswer: "16",
          explanation: {
            en: "2^0 = 1, so 16 × 1 = 16.",
            hi: "2^0 = 1, अतः 16 × 1 = 16।"
          }
        },
        {
          id: "maths-class7-ch2-041",
          question: {
            en: "What is the value of 5^4 ÷ 5^4?",
            hi: "5^4 ÷ 5^4 का मान क्या है?"
          },
          options: [
            "1",
            "0",
            "5",
            "625"
          ],
          correctAnswer: "1",
          explanation: {
            en: "5^(4-4) = 5^0 = 1.",
            hi: "5^(4-4) = 5^0 = 1।"
          }
        },
        {
          id: "maths-class7-ch2-042",
          question: {
            en: "How is 5300 written in standard form?",
            hi: "मानक रूप में 5300 को कैसे लिखेंगे?"
          },
          options: [
            "5.3 × 10^3",
            "53 × 10^2",
            "5.3 × 10^2",
            "0.53 × 10^4"
          ],
          correctAnswer: "5.3 × 10^3",
          explanation: {
            en: "In standard form the number lies between 1 and 10, so 5300 = 5.3 × 10^3.",
            hi: "मानक रूप में आधार संख्या 1 और 10 के बीच होती है, अतः 5300 = 5.3 × 10^3।"
          }
        },
        {
          id: "maths-class7-ch2-043",
          question: {
            en: "How is 72000 written in standard form?",
            hi: "मानक रूप में 72000 को कैसे लिखेंगे?"
          },
          options: [
            "7.2 × 10^4",
            "72 × 10^3",
            "7.2 × 10^3",
            "0.72 × 10^5"
          ],
          correctAnswer: "7.2 × 10^4",
          explanation: {
            en: "72000 = 7.2 × 10^4.",
            hi: "72000 = 7.2 × 10^4।"
          }
        },
        {
          id: "maths-class7-ch2-044",
          question: {
            en: "What is the usual form of 3.5 × 10^3?",
            hi: "3.5 × 10^3 का सामान्य रूप क्या है?"
          },
          options: [
            "3500",
            "350",
            "35000",
            "3.5"
          ],
          correctAnswer: "3500",
          explanation: {
            en: "3.5 × 1000 = 3500.",
            hi: "3.5 × 1000 = 3500।"
          }
        },
        {
          id: "maths-class7-ch2-045",
          question: {
            en: "What is the usual form of 2 × 10^5?",
            hi: "2 × 10^5 का सामान्य रूप क्या है?"
          },
          options: [
            "200000",
            "20000",
            "2000000",
            "25"
          ],
          correctAnswer: "200000",
          explanation: {
            en: "2 × 100000 = 200000.",
            hi: "2 × 100000 = 200000।"
          }
        },
        {
          id: "maths-class7-ch2-046",
          question: {
            en: "How many zeros are there in 10^6?",
            hi: "संख्या 10^6 में कितने शून्य होते हैं?"
          },
          options: [
            "6",
            "5",
            "7",
            "10"
          ],
          correctAnswer: "6",
          explanation: {
            en: "10^6 = 1000000, which has 6 zeros.",
            hi: "10^6 = 1000000, जिसमें 6 शून्य हैं।"
          }
        },
        {
          id: "maths-class7-ch2-047",
          question: {
            en: "What is the value of (-3)^2?",
            hi: "(-3)^2 का मान क्या है?"
          },
          options: [
            "9",
            "-9",
            "6",
            "-6"
          ],
          correctAnswer: "9",
          explanation: {
            en: "(-3) × (-3) = 9.",
            hi: "(-3) × (-3) = 9।"
          }
        },
        {
          id: "maths-class7-ch2-048",
          question: {
            en: "What is the value of -3^2 (without brackets)?",
            hi: "-3^2 का मान क्या है (कोष्ठक के बिना)?"
          },
          options: [
            "-9",
            "9",
            "6",
            "-6"
          ],
          correctAnswer: "-9",
          explanation: {
            en: "Here 3^2 = 9 is computed first, then the sign, giving -9.",
            hi: "यहाँ पहले 3^2 = 9 होगा, फिर ऋण चिह्न लगेगा, अतः -9।"
          }
        },
        {
          id: "maths-class7-ch2-049",
          question: {
            en: "What is the value of (2/3)^2?",
            hi: "(2/3)^2 का मान क्या है?"
          },
          options: [
            "4/9",
            "2/9",
            "4/3",
            "2/6"
          ],
          correctAnswer: "4/9",
          explanation: {
            en: "Both numerator and denominator are squared: 2²/3² = 4/9.",
            hi: "अंश और हर दोनों का वर्ग लिया जाता है: 2²/3² = 4/9।"
          }
        },
        {
          id: "maths-class7-ch2-050",
          question: {
            en: "What is the value of (1/2)^3?",
            hi: "(1/2)^3 का मान क्या है?"
          },
          options: [
            "1/8",
            "1/6",
            "3/2",
            "1/4"
          ],
          correctAnswer: "1/8",
          explanation: {
            en: "1³/2³ = 1/8.",
            hi: "1³/2³ = 1/8।"
          }
        }
          ]
        },
        {
          id: "algebraic-expressions",
          name: {
            en: "Chapter 3 · Algebraic Expressions",
            hi: "अध्याय 3 · बीजीय व्यंजक"
          },
          questions: [
        {
          id: "maths-class7-ch3-001",
          question: {
            en: "What is an algebraic expression?",
            hi: "बीजीय व्यंजक क्या होता है?"
          },
          options: [
            { en: "A quantity formed from variables and numbers with operations", hi: "चरों और संख्याओं से बनी संक्रियाओं वाली राशि" },
            { en: "Only a group of numbers", hi: "केवल संख्याओं का समूह" },
            { en: "Only a single variable", hi: "केवल एक चर" },
            { en: "A geometrical figure", hi: "एक ज्यामितीय आकृति" }
          ],
          correctAnswer: { en: "A quantity formed from variables and numbers with operations", hi: "चरों और संख्याओं से बनी संक्रियाओं वाली राशि" },
          explanation: {
            en: "For example 3x + 5 uses the variable x together with numbers.",
            hi: "जैसे 3x + 5 एक बीजीय व्यंजक है, जिसमें चर x और संख्याएँ हैं।"
          }
        },
        {
          id: "maths-class7-ch3-002",
          question: {
            en: "In the expression 5x, what is x called?",
            hi: "व्यंजक 5x में x को क्या कहते हैं?"
          },
          options: [
            { en: "A variable", hi: "चर" },
            { en: "A constant", hi: "अचर" },
            { en: "A coefficient", hi: "गुणांक" },
            { en: "An exponent", hi: "घातांक" }
          ],
          correctAnswer: { en: "A variable", hi: "चर" },
          explanation: {
            en: "A symbol whose value can change is called a variable.",
            hi: "जिसका मान बदल सकता है, वह चर कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch3-003",
          question: {
            en: "In the expression 7y, what is 7 called?",
            hi: "व्यंजक 7y में 7 को क्या कहते हैं?"
          },
          options: [
            { en: "The coefficient", hi: "गुणांक" },
            { en: "The variable", hi: "चर" },
            { en: "The term", hi: "पद" },
            { en: "The exponent", hi: "घातांक" }
          ],
          correctAnswer: { en: "The coefficient", hi: "गुणांक" },
          explanation: {
            en: "The number multiplying the variable is the coefficient.",
            hi: "चर के साथ गुणा में आने वाली संख्या गुणांक कहलाती है।"
          }
        },
        {
          id: "maths-class7-ch3-004",
          question: {
            en: "In the expression 4x + 9, which is the constant term?",
            hi: "व्यंजक 4x + 9 में अचर पद कौन-सा है?"
          },
          options: [
            "9",
            "4",
            "x",
            "4x"
          ],
          correctAnswer: "9",
          explanation: {
            en: "A term with no variable is the constant, here 9.",
            hi: "जिस पद में कोई चर न हो वह अचर पद है, यहाँ 9।"
          }
        },
        {
          id: "maths-class7-ch3-005",
          question: {
            en: "How many terms are there in 3x + 2y - 7?",
            hi: "व्यंजक 3x + 2y - 7 में कितने पद हैं?"
          },
          options: [
            "3",
            "2",
            "4",
            "1"
          ],
          correctAnswer: "3",
          explanation: {
            en: "Terms separated by + or - are 3x, 2y and -7, so three terms.",
            hi: "जोड़/घटाव के चिह्नों से अलग होने वाले भाग पद कहलाते हैं: 3x, 2y और -7।"
          }
        },
        {
          id: "maths-class7-ch3-006",
          question: {
            en: "How many terms are there in the expression 5a?",
            hi: "व्यंजक 5a में कितने पद हैं?"
          },
          options: [
            "1",
            "2",
            "5",
            "0"
          ],
          correctAnswer: "1",
          explanation: {
            en: "5a is a single term, so it is a monomial.",
            hi: "5a एक ही पद है, अतः यह एकपदी है।"
          }
        },
        {
          id: "maths-class7-ch3-007",
          question: {
            en: "What is an expression with one term called?",
            hi: "एक पद वाले व्यंजक को क्या कहते हैं?"
          },
          options: [
            { en: "Monomial", hi: "एकपदी" },
            { en: "Binomial", hi: "द्विपदी" },
            { en: "Trinomial", hi: "त्रिपदी" },
            { en: "Polynomial with many terms", hi: "बहुपद" }
          ],
          correctAnswer: { en: "Monomial", hi: "एकपदी" },
          explanation: {
            en: "An expression with one term is a monomial, such as 7x.",
            hi: "एक पद वाला व्यंजक एकपदी कहलाता है, जैसे 7x।"
          }
        },
        {
          id: "maths-class7-ch3-008",
          question: {
            en: "What is an expression with two terms called?",
            hi: "दो पदों वाले व्यंजक को क्या कहते हैं?"
          },
          options: [
            { en: "Binomial", hi: "द्विपदी" },
            { en: "Monomial", hi: "एकपदी" },
            { en: "Trinomial", hi: "त्रिपदी" },
            { en: "Constant", hi: "अचर" }
          ],
          correctAnswer: { en: "Binomial", hi: "द्विपदी" },
          explanation: {
            en: "For example x + 5 is a binomial.",
            hi: "जैसे x + 5 एक द्विपदी है।"
          }
        },
        {
          id: "maths-class7-ch3-009",
          question: {
            en: "What is an expression with three terms called?",
            hi: "तीन पदों वाले व्यंजक को क्या कहते हैं?"
          },
          options: [
            { en: "Trinomial", hi: "त्रिपदी" },
            { en: "Binomial", hi: "द्विपदी" },
            { en: "Monomial", hi: "एकपदी" },
            { en: "Equation", hi: "समीकरण" }
          ],
          correctAnswer: { en: "Trinomial", hi: "त्रिपदी" },
          explanation: {
            en: "For example x + y + 3 is a trinomial.",
            hi: "जैसे x + y + 3 एक त्रिपदी है।"
          }
        },
        {
          id: "maths-class7-ch3-010",
          question: {
            en: "Which of the following are like terms?",
            hi: "निम्न में से कौन-से समान पद हैं?"
          },
          options: [
            { en: "3x and 5x", hi: "3x और 5x" },
            { en: "3x and 5y", hi: "3x और 5y" },
            { en: "3x and 5x²", hi: "3x और 5x²" },
            { en: "3x and 5", hi: "3x और 5" }
          ],
          correctAnswer: { en: "3x and 5x", hi: "3x और 5x" },
          explanation: {
            en: "Terms with the same variable and same power are like terms.",
            hi: "समान चर और समान घात वाले पद समान पद कहलाते हैं।"
          }
        },
        {
          id: "maths-class7-ch3-011",
          question: {
            en: "What kind of terms are 2x² and 7x²?",
            hi: "2x² और 7x² कैसे पद हैं?"
          },
          options: [
            { en: "Like terms", hi: "समान पद" },
            { en: "Unlike terms", hi: "असमान पद" },
            { en: "Constant terms", hi: "अचर पद" },
            { en: "Variables", hi: "चर" }
          ],
          correctAnswer: { en: "Like terms", hi: "समान पद" },
          explanation: {
            en: "Both have the variable x with power 2, so they are like terms.",
            hi: "दोनों में चर x है और घात 2 है, अतः ये समान पद हैं।"
          }
        },
        {
          id: "maths-class7-ch3-012",
          question: {
            en: "What kind of terms are 3x and 3y?",
            hi: "3x और 3y कैसे पद हैं?"
          },
          options: [
            { en: "Unlike terms", hi: "असमान पद" },
            { en: "Like terms", hi: "समान पद" },
            { en: "Constants", hi: "अचर" },
            { en: "Different coefficients", hi: "समान गुणांक नहीं" }
          ],
          correctAnswer: { en: "Unlike terms", hi: "असमान पद" },
          explanation: {
            en: "The variables differ, so they are unlike terms.",
            hi: "चर अलग-अलग हैं, इसलिए ये असमान पद हैं।"
          }
        },
        {
          id: "maths-class7-ch3-013",
          question: {
            en: "What is 3x + 5x?",
            hi: "3x + 5x का मान क्या है?"
          },
          options: [
            "8x",
            "15x",
            "8x²",
            "2x"
          ],
          correctAnswer: "8x",
          explanation: {
            en: "Coefficients of like terms add: (3 + 5)x = 8x.",
            hi: "समान पदों के गुणांक जुड़ते हैं: (3 + 5)x = 8x।"
          }
        },
        {
          id: "maths-class7-ch3-014",
          question: {
            en: "What is 9y - 4y?",
            hi: "9y - 4y का मान क्या है?"
          },
          options: [
            "5y",
            "13y",
            "5y²",
            "36y"
          ],
          correctAnswer: "5y",
          explanation: {
            en: "(9 - 4)y = 5y.",
            hi: "(9 - 4)y = 5y।"
          }
        },
        {
          id: "maths-class7-ch3-015",
          question: {
            en: "Simplify 2a + 3b + 4a.",
            hi: "2a + 3b + 4a का सरल रूप क्या है?"
          },
          options: [
            "6a + 3b",
            "9ab",
            "5a + 4b",
            "6ab"
          ],
          correctAnswer: "6a + 3b",
          explanation: {
            en: "Adding like terms, 2a + 4a = 6a, and 3b stays separate.",
            hi: "समान पद जोड़ने पर 2a + 4a = 6a, और 3b अलग रहता है।"
          }
        },
        {
          id: "maths-class7-ch3-016",
          question: {
            en: "Simplify 5x + 2y - 3x + y.",
            hi: "5x + 2y - 3x + y का सरल रूप क्या है?"
          },
          options: [
            "2x + 3y",
            "8x + 3y",
            "2x + y",
            "2xy"
          ],
          correctAnswer: "2x + 3y",
          explanation: {
            en: "5x - 3x = 2x and 2y + y = 3y, giving 2x + 3y.",
            hi: "5x - 3x = 2x और 2y + y = 3y, अतः 2x + 3y।"
          }
        },
        {
          id: "maths-class7-ch3-017",
          question: {
            en: "What is 7p - 7p?",
            hi: "7p - 7p का मान क्या है?"
          },
          options: [
            "0",
            "14p",
            "7p",
            "1"
          ],
          correctAnswer: "0",
          explanation: {
            en: "Subtracting equal like terms gives zero.",
            hi: "समान पद घटाने पर शून्य मिलता है।"
          }
        },
        {
          id: "maths-class7-ch3-018",
          question: {
            en: "What is x + x + x?",
            hi: "x + x + x का मान क्या है?"
          },
          options: [
            "3x",
            "x³",
            "3",
            "x + 3"
          ],
          correctAnswer: "3x",
          explanation: {
            en: "Adding x three times gives 3x.",
            hi: "x को तीन बार जोड़ने पर 3x मिलता है।"
          }
        },
        {
          id: "maths-class7-ch3-019",
          question: {
            en: "What is x × x × x?",
            hi: "x × x × x का मान क्या है?"
          },
          options: [
            "x³",
            "3x",
            "x + 3",
            "3x³"
          ],
          correctAnswer: "x³",
          explanation: {
            en: "Multiplying x three times gives x³.",
            hi: "x को तीन बार गुणा करने पर x³ मिलता है।"
          }
        },
        {
          id: "maths-class7-ch3-020",
          question: {
            en: "What is the power of x in the term 4x²?",
            hi: "व्यंजक 4x² में x की घात क्या है?"
          },
          options: [
            "2",
            "4",
            "1",
            "8"
          ],
          correctAnswer: "2",
          explanation: {
            en: "The 2 written above x is its power.",
            hi: "x के ऊपर लिखा 2 उसकी घात है।"
          }
        },
        {
          id: "maths-class7-ch3-021",
          question: {
            en: "What is the coefficient of the term -6xy?",
            hi: "पद -6xy का गुणांक क्या है?"
          },
          options: [
            "-6",
            "6",
            "xy",
            "-xy"
          ],
          correctAnswer: "-6",
          explanation: {
            en: "The variable part is xy and the numerical coefficient is -6.",
            hi: "चर भाग xy है और संख्यात्मक गुणांक -6 है।"
          }
        },
        {
          id: "maths-class7-ch3-022",
          question: {
            en: "What is the coefficient in the term x²?",
            hi: "पद x² में गुणांक क्या है?"
          },
          options: [
            "1",
            "2",
            "0",
            "x"
          ],
          correctAnswer: "1",
          explanation: {
            en: "x² can be written as 1 × x², so the coefficient is 1.",
            hi: "x² को 1 × x² लिखा जा सकता है, अतः गुणांक 1 है।"
          }
        },
        {
          id: "maths-class7-ch3-023",
          question: {
            en: "If x = 2, what is the value of 3x?",
            hi: "यदि x = 2 हो, तो 3x का मान क्या होगा?"
          },
          options: [
            "6",
            "5",
            "32",
            "8"
          ],
          correctAnswer: "6",
          explanation: {
            en: "3 × 2 = 6.",
            hi: "3 × 2 = 6।"
          }
        },
        {
          id: "maths-class7-ch3-024",
          question: {
            en: "If x = 3, what is the value of x + 7?",
            hi: "यदि x = 3 हो, तो x + 7 का मान क्या होगा?"
          },
          options: [
            "10",
            "21",
            "4",
            "37"
          ],
          correctAnswer: "10",
          explanation: {
            en: "3 + 7 = 10.",
            hi: "3 + 7 = 10।"
          }
        },
        {
          id: "maths-class7-ch3-025",
          question: {
            en: "If x = 4, what is the value of 2x - 3?",
            hi: "यदि x = 4 हो, तो 2x - 3 का मान क्या होगा?"
          },
          options: [
            "5",
            "11",
            "8",
            "1"
          ],
          correctAnswer: "5",
          explanation: {
            en: "2 × 4 - 3 = 8 - 3 = 5.",
            hi: "2 × 4 - 3 = 8 - 3 = 5।"
          }
        },
        {
          id: "maths-class7-ch3-026",
          question: {
            en: "If x = 5, what is the value of x²?",
            hi: "यदि x = 5 हो, तो x² का मान क्या होगा?"
          },
          options: [
            "25",
            "10",
            "52",
            "7"
          ],
          correctAnswer: "25",
          explanation: {
            en: "5 × 5 = 25.",
            hi: "5 × 5 = 25।"
          }
        },
        {
          id: "maths-class7-ch3-027",
          question: {
            en: "If a = 2 and b = 3, what is a + b?",
            hi: "यदि a = 2 और b = 3 हों, तो a + b का मान क्या होगा?"
          },
          options: [
            "5",
            "6",
            "23",
            "1"
          ],
          correctAnswer: "5",
          explanation: {
            en: "2 + 3 = 5.",
            hi: "2 + 3 = 5।"
          }
        },
        {
          id: "maths-class7-ch3-028",
          question: {
            en: "If a = 2 and b = 3, what is the value of ab?",
            hi: "यदि a = 2 और b = 3 हों, तो ab का मान क्या होगा?"
          },
          options: [
            "6",
            "5",
            "23",
            "8"
          ],
          correctAnswer: "6",
          explanation: {
            en: "ab means a × b, so 2 × 3 = 6.",
            hi: "ab का अर्थ a × b है, अतः 2 × 3 = 6।"
          }
        },
        {
          id: "maths-class7-ch3-029",
          question: {
            en: "If x = 1, what is the value of 5x + 2?",
            hi: "यदि x = 1 हो, तो 5x + 2 का मान क्या होगा?"
          },
          options: [
            "7",
            "52",
            "10",
            "3"
          ],
          correctAnswer: "7",
          explanation: {
            en: "5 × 1 + 2 = 7.",
            hi: "5 × 1 + 2 = 7।"
          }
        },
        {
          id: "maths-class7-ch3-030",
          question: {
            en: "If y = 0, what is the value of 9y + 4?",
            hi: "यदि y = 0 हो, तो 9y + 4 का मान क्या होगा?"
          },
          options: [
            "4",
            "0",
            "9",
            "13"
          ],
          correctAnswer: "4",
          explanation: {
            en: "9 × 0 + 4 = 4.",
            hi: "9 × 0 + 4 = 4।"
          }
        },
        {
          id: "maths-class7-ch3-031",
          question: {
            en: "If x = -2, what is the value of 3x?",
            hi: "यदि x = -2 हो, तो 3x का मान क्या होगा?"
          },
          options: [
            "-6",
            "6",
            "1",
            "-1"
          ],
          correctAnswer: "-6",
          explanation: {
            en: "3 × (-2) = -6.",
            hi: "3 × (-2) = -6।"
          }
        },
        {
          id: "maths-class7-ch3-032",
          question: {
            en: "How do you write 'five times a number x' algebraically?",
            hi: "'किसी संख्या x का पाँच गुना' को बीजीय रूप में कैसे लिखेंगे?"
          },
          options: [
            "5x",
            "x + 5",
            "x - 5",
            "x/5"
          ],
          correctAnswer: "5x",
          explanation: {
            en: "Five times means multiplied by 5, so 5x.",
            hi: "पाँच गुना का अर्थ 5 से गुणा, अतः 5x।"
          }
        },
        {
          id: "maths-class7-ch3-033",
          question: {
            en: "How do you write 'add 7 to a number x'?",
            hi: "'किसी संख्या x में 7 जोड़ना' को कैसे लिखेंगे?"
          },
          options: [
            "x + 7",
            "7x",
            "x - 7",
            "7/x"
          ],
          correctAnswer: "x + 7",
          explanation: {
            en: "Adding means +, so x + 7.",
            hi: "जोड़ने का अर्थ + है, अतः x + 7।"
          }
        },
        {
          id: "maths-class7-ch3-034",
          question: {
            en: "How do you write 'subtract 4 from a number y'?",
            hi: "'किसी संख्या y में से 4 घटाना' को कैसे लिखेंगे?"
          },
          options: [
            "y - 4",
            "4 - y",
            "4y",
            "y/4"
          ],
          correctAnswer: "y - 4",
          explanation: {
            en: "Subtracting 4 from y gives y - 4.",
            hi: "y में से 4 घटाने पर y - 4 मिलता है।"
          }
        },
        {
          id: "maths-class7-ch3-035",
          question: {
            en: "How do you write 'half of a number x'?",
            hi: "'किसी संख्या x का आधा' को बीजीय रूप में कैसे लिखेंगे?"
          },
          options: [
            "x/2",
            "2x",
            "x - 2",
            "x + 2"
          ],
          correctAnswer: "x/2",
          explanation: {
            en: "Half means divided by 2.",
            hi: "आधा करने का अर्थ 2 से भाग देना है।"
          }
        },
        {
          id: "maths-class7-ch3-036",
          question: {
            en: "How do you write 'three times a number x plus 4'?",
            hi: "'किसी संख्या x का तिगुना और उसमें 4 जोड़ना' को कैसे लिखेंगे?"
          },
          options: [
            "3x + 4",
            "3(x + 4)",
            "x + 12",
            "4x + 3"
          ],
          correctAnswer: "3x + 4",
          explanation: {
            en: "First 3x, then add 4, giving 3x + 4.",
            hi: "पहले तिगुना 3x, फिर 4 जोड़ने पर 3x + 4।"
          }
        },
        {
          id: "maths-class7-ch3-037",
          question: {
            en: "What is (3x + 2) + (2x + 5)?",
            hi: "(3x + 2) + (2x + 5) का मान क्या है?"
          },
          options: [
            "5x + 7",
            "5x + 10",
            "6x + 7",
            "5x²+ 7"
          ],
          correctAnswer: "5x + 7",
          explanation: {
            en: "3x + 2x = 5x and 2 + 5 = 7.",
            hi: "3x + 2x = 5x और 2 + 5 = 7।"
          }
        },
        {
          id: "maths-class7-ch3-038",
          question: {
            en: "What is (6a + 5) - (2a + 3)?",
            hi: "(6a + 5) - (2a + 3) का मान क्या है?"
          },
          options: [
            "4a + 2",
            "4a + 8",
            "8a + 2",
            "4a - 2"
          ],
          correctAnswer: "4a + 2",
          explanation: {
            en: "6a - 2a = 4a and 5 - 3 = 2.",
            hi: "6a - 2a = 4a और 5 - 3 = 2।"
          }
        },
        {
          id: "maths-class7-ch3-039",
          question: {
            en: "What is (5x - 3) - (2x - 7)?",
            hi: "(5x - 3) - (2x - 7) का मान क्या है?"
          },
          options: [
            "3x + 4",
            "3x - 10",
            "7x - 10",
            "3x - 4"
          ],
          correctAnswer: "3x + 4",
          explanation: {
            en: "5x - 2x = 3x and -3 - (-7) = 4.",
            hi: "5x - 2x = 3x और -3 - (-7) = -3 + 7 = 4।"
          }
        },
        {
          id: "maths-class7-ch3-040",
          question: {
            en: "Expand 2(x + 3).",
            hi: "2(x + 3) का विस्तार क्या है?"
          },
          options: [
            "2x + 6",
            "2x + 3",
            "x + 6",
            "2x + 5"
          ],
          correctAnswer: "2x + 6",
          explanation: {
            en: "By the distributive law, 2 × x + 2 × 3 = 2x + 6.",
            hi: "वितरण नियम से 2 × x + 2 × 3 = 2x + 6।"
          }
        },
        {
          id: "maths-class7-ch3-041",
          question: {
            en: "Expand 3(2a - 5).",
            hi: "3(2a - 5) का विस्तार क्या है?"
          },
          options: [
            "6a - 15",
            "6a - 5",
            "5a - 15",
            "6a + 15"
          ],
          correctAnswer: "6a - 15",
          explanation: {
            en: "3 × 2a - 3 × 5 = 6a - 15.",
            hi: "3 × 2a - 3 × 5 = 6a - 15।"
          }
        },
        {
          id: "maths-class7-ch3-042",
          question: {
            en: "Expand -2(x - 4).",
            hi: "-2(x - 4) का विस्तार क्या है?"
          },
          options: [
            "-2x + 8",
            "-2x - 8",
            "2x - 8",
            "-2x + 4"
          ],
          correctAnswer: "-2x + 8",
          explanation: {
            en: "-2 × x = -2x and -2 × (-4) = +8.",
            hi: "-2 × x = -2x और -2 × (-4) = +8।"
          }
        },
        {
          id: "maths-class7-ch3-043",
          question: {
            en: "What is x × 3x?",
            hi: "x × 3x का मान क्या है?"
          },
          options: [
            "3x²",
            "4x",
            "3x",
            "x³"
          ],
          correctAnswer: "3x²",
          explanation: {
            en: "Coefficients give 3 and x × x = x², so 3x².",
            hi: "गुणांक 1 × 3 = 3 और x × x = x², अतः 3x²।"
          }
        },
        {
          id: "maths-class7-ch3-044",
          question: {
            en: "What is 2x × 4x²?",
            hi: "2x × 4x² का मान क्या है?"
          },
          options: [
            "8x³",
            "8x²",
            "6x³",
            "8x"
          ],
          correctAnswer: "8x³",
          explanation: {
            en: "2 × 4 = 8 and x × x² = x³, giving 8x³.",
            hi: "2 × 4 = 8 और x × x² = x³, अतः 8x³।"
          }
        },
        {
          id: "maths-class7-ch3-045",
          question: {
            en: "What is 6x² ÷ 2x?",
            hi: "6x² ÷ 2x का मान क्या है?"
          },
          options: [
            "3x",
            "3x²",
            "4x",
            "3"
          ],
          correctAnswer: "3x",
          explanation: {
            en: "6 ÷ 2 = 3 and x² ÷ x = x, giving 3x.",
            hi: "6 ÷ 2 = 3 और x² ÷ x = x, अतः 3x।"
          }
        },
        {
          id: "maths-class7-ch3-046",
          question: {
            en: "If the side of a square is x, what is its perimeter?",
            hi: "किसी वर्ग की भुजा x हो, तो उसकी परिमाप क्या होगी?"
          },
          options: [
            "4x",
            "x²",
            "2x",
            "x + 4"
          ],
          correctAnswer: "4x",
          explanation: {
            en: "All four sides are equal, so the perimeter is 4x.",
            hi: "वर्ग की चारों भुजाएँ बराबर होती हैं, अतः परिमाप = 4x।"
          }
        },
        {
          id: "maths-class7-ch3-047",
          question: {
            en: "If the side of a square is x, what is its area?",
            hi: "किसी वर्ग की भुजा x हो, तो उसका क्षेत्रफल क्या होगा?"
          },
          options: [
            "x²",
            "4x",
            "2x",
            "x + x"
          ],
          correctAnswer: "x²",
          explanation: {
            en: "Area of a square is side × side = x².",
            hi: "वर्ग का क्षेत्रफल भुजा × भुजा = x² होता है।"
          }
        },
        {
          id: "maths-class7-ch3-048",
          question: {
            en: "If a rectangle has length l and breadth b, what is its perimeter?",
            hi: "यदि किसी आयत की लंबाई l और चौड़ाई b हो, तो परिमाप क्या होगी?"
          },
          options: [
            "2(l + b)",
            "l × b",
            "l + b",
            "4l"
          ],
          correctAnswer: "2(l + b)",
          explanation: {
            en: "Perimeter of a rectangle is 2 × (length + breadth).",
            hi: "आयत की परिमाप = 2 × (लंबाई + चौड़ाई)।"
          }
        },
        {
          id: "maths-class7-ch3-049",
          question: {
            en: "If a number is denoted by n, what is the next natural number?",
            hi: "यदि किसी संख्या को n से दर्शाया जाए, तो उससे अगली प्राकृत संख्या क्या होगी?"
          },
          options: [
            "n + 1",
            "n - 1",
            "2n",
            "n/2"
          ],
          correctAnswer: "n + 1",
          explanation: {
            en: "The number after n is n + 1.",
            hi: "किसी संख्या के बाद वाली संख्या n + 1 होती है।"
          }
        },
        {
          id: "maths-class7-ch3-050",
          question: {
            en: "What is the main difference between an expression and an equation?",
            hi: "बीजीय व्यंजक और समीकरण में मुख्य अंतर क्या है?"
          },
          options: [
            { en: "An equation has an equals sign", hi: "समीकरण में बराबर का चिह्न होता है" },
            { en: "An expression has only numbers", hi: "व्यंजक में केवल संख्याएँ होती हैं" },
            { en: "They are exactly the same", hi: "दोनों बिल्कुल एक ही हैं" },
            { en: "An equation has no variables", hi: "समीकरण में चर नहीं होते" }
          ],
          correctAnswer: { en: "An equation has an equals sign", hi: "समीकरण में बराबर का चिह्न होता है" },
          explanation: {
            en: "3x + 5 is an expression, while 3x + 5 = 11 is an equation.",
            hi: "3x + 5 व्यंजक है, जबकि 3x + 5 = 11 समीकरण है।"
          }
        }
          ]
        },
        {
          id: "simple-equations",
          name: {
            en: "Chapter 4 · Simple Equations",
            hi: "अध्याय 4 · सरल समीकरण"
          },
          questions: [
        {
          id: "maths-class7-ch4-001",
          question: {
            en: "What is an equation?",
            hi: "समीकरण किसे कहते हैं?"
          },
          options: [
            { en: "A statement in which two expressions are equal", hi: "वह कथन जिसमें दो व्यंजक बराबर हों" },
            { en: "Just a group of numbers", hi: "केवल संख्याओं का समूह" },
            { en: "A geometrical figure", hi: "एक ज्यामितीय आकृति" },
            { en: "Only a variable", hi: "केवल एक चर" }
          ],
          correctAnswer: { en: "A statement in which two expressions are equal", hi: "वह कथन जिसमें दो व्यंजक बराबर हों" },
          explanation: {
            en: "For example 2x + 3 = 7 is an equation because it has an equals sign.",
            hi: "जैसे 2x + 3 = 7 एक समीकरण है, क्योंकि इसमें बराबर का चिह्न है।"
          }
        },
        {
          id: "maths-class7-ch4-002",
          question: {
            en: "In the equation 3x + 5 = 14, which is the variable?",
            hi: "समीकरण 3x + 5 = 14 में चर कौन-सा है?"
          },
          options: [
            "x",
            "3",
            "5",
            "14"
          ],
          correctAnswer: "x",
          explanation: {
            en: "The unknown quantity is the variable, here x.",
            hi: "जिसका मान अज्ञात है और बदल सकता है, वह चर है, यहाँ x।"
          }
        },
        {
          id: "maths-class7-ch4-003",
          question: {
            en: "What is the solution of an equation?",
            hi: "समीकरण का हल क्या होता है?"
          },
          options: [
            { en: "The value of the variable that makes the equation true", hi: "चर का वह मान जो समीकरण को सत्य बनाता है" },
            { en: "The left-hand side", hi: "समीकरण का बायाँ पक्ष" },
            { en: "The largest number", hi: "सबसे बड़ी संख्या" },
            { en: "The coefficient of the variable", hi: "चर का गुणांक" }
          ],
          correctAnswer: { en: "The value of the variable that makes the equation true", hi: "चर का वह मान जो समीकरण को सत्य बनाता है" },
          explanation: {
            en: "The value that makes LHS equal RHS is the solution.",
            hi: "जिस मान को रखने पर बायाँ पक्ष = दायाँ पक्ष हो जाए, वही हल है।"
          }
        },
        {
          id: "maths-class7-ch4-004",
          question: {
            en: "What is the solution of x + 5 = 9?",
            hi: "समीकरण x + 5 = 9 का हल क्या है?"
          },
          options: [
            "4",
            "14",
            "5",
            "9"
          ],
          correctAnswer: "4",
          explanation: {
            en: "Subtracting 5 from both sides gives x = 9 - 5 = 4.",
            hi: "दोनों पक्षों से 5 घटाने पर x = 9 - 5 = 4।"
          }
        },
        {
          id: "maths-class7-ch4-005",
          question: {
            en: "What is the solution of x - 3 = 8?",
            hi: "समीकरण x - 3 = 8 का हल क्या है?"
          },
          options: [
            "11",
            "5",
            "24",
            "-11"
          ],
          correctAnswer: "11",
          explanation: {
            en: "Adding 3 to both sides gives x = 8 + 3 = 11.",
            hi: "दोनों पक्षों में 3 जोड़ने पर x = 8 + 3 = 11।"
          }
        },
        {
          id: "maths-class7-ch4-006",
          question: {
            en: "What is the solution of 2x = 10?",
            hi: "समीकरण 2x = 10 का हल क्या है?"
          },
          options: [
            "5",
            "20",
            "8",
            "12"
          ],
          correctAnswer: "5",
          explanation: {
            en: "Dividing both sides by 2 gives x = 5.",
            hi: "दोनों पक्षों को 2 से भाग देने पर x = 5।"
          }
        },
        {
          id: "maths-class7-ch4-007",
          question: {
            en: "What is the solution of x/4 = 3?",
            hi: "समीकरण x/4 = 3 का हल क्या है?"
          },
          options: [
            "12",
            "7",
            "3/4",
            "4/3"
          ],
          correctAnswer: "12",
          explanation: {
            en: "Multiplying both sides by 4 gives x = 12.",
            hi: "दोनों पक्षों को 4 से गुणा करने पर x = 12।"
          }
        },
        {
          id: "maths-class7-ch4-008",
          question: {
            en: "What is the solution of 2x + 3 = 11?",
            hi: "समीकरण 2x + 3 = 11 का हल क्या है?"
          },
          options: [
            "4",
            "7",
            "14",
            "5"
          ],
          correctAnswer: "4",
          explanation: {
            en: "2x = 11 - 3 = 8, so x = 4.",
            hi: "2x = 11 - 3 = 8, अतः x = 4।"
          }
        },
        {
          id: "maths-class7-ch4-009",
          question: {
            en: "What is the solution of 3x - 4 = 11?",
            hi: "समीकरण 3x - 4 = 11 का हल क्या है?"
          },
          options: [
            "5",
            "7",
            "15",
            "3"
          ],
          correctAnswer: "5",
          explanation: {
            en: "3x = 11 + 4 = 15, so x = 5.",
            hi: "3x = 11 + 4 = 15, अतः x = 5।"
          }
        },
        {
          id: "maths-class7-ch4-010",
          question: {
            en: "What is the solution of 5x + 2 = 17?",
            hi: "समीकरण 5x + 2 = 17 का हल क्या है?"
          },
          options: [
            "3",
            "15",
            "19",
            "5"
          ],
          correctAnswer: "3",
          explanation: {
            en: "5x = 17 - 2 = 15, so x = 3.",
            hi: "5x = 17 - 2 = 15, अतः x = 3।"
          }
        },
        {
          id: "maths-class7-ch4-011",
          question: {
            en: "What is the solution of 4x - 7 = 9?",
            hi: "समीकरण 4x - 7 = 9 का हल क्या है?"
          },
          options: [
            "4",
            "16",
            "2",
            "9"
          ],
          correctAnswer: "4",
          explanation: {
            en: "4x = 9 + 7 = 16, so x = 4.",
            hi: "4x = 9 + 7 = 16, अतः x = 4।"
          }
        },
        {
          id: "maths-class7-ch4-012",
          question: {
            en: "What is the solution of 7x = 0?",
            hi: "समीकरण 7x = 0 का हल क्या है?"
          },
          options: [
            "0",
            "7",
            "1",
            "-7"
          ],
          correctAnswer: "0",
          explanation: {
            en: "Dividing by 7 gives x = 0.",
            hi: "7 से भाग देने पर x = 0।"
          }
        },
        {
          id: "maths-class7-ch4-013",
          question: {
            en: "What is the solution of x + 7 = 7?",
            hi: "समीकरण x + 7 = 7 का हल क्या है?"
          },
          options: [
            "0",
            "14",
            "7",
            "1"
          ],
          correctAnswer: "0",
          explanation: {
            en: "x = 7 - 7 = 0.",
            hi: "x = 7 - 7 = 0।"
          }
        },
        {
          id: "maths-class7-ch4-014",
          question: {
            en: "What is the solution of 2x = -8?",
            hi: "समीकरण 2x = -8 का हल क्या है?"
          },
          options: [
            "-4",
            "4",
            "-16",
            "-6"
          ],
          correctAnswer: "-4",
          explanation: {
            en: "Dividing both sides by 2 gives x = -4.",
            hi: "दोनों पक्षों को 2 से भाग देने पर x = -4।"
          }
        },
        {
          id: "maths-class7-ch4-015",
          question: {
            en: "What is the solution of x + 6 = 2?",
            hi: "समीकरण x + 6 = 2 का हल क्या है?"
          },
          options: [
            "-4",
            "8",
            "4",
            "-8"
          ],
          correctAnswer: "-4",
          explanation: {
            en: "x = 2 - 6 = -4.",
            hi: "x = 2 - 6 = -4।"
          }
        },
        {
          id: "maths-class7-ch4-016",
          question: {
            en: "What is the solution of -3x = 12?",
            hi: "समीकरण -3x = 12 का हल क्या है?"
          },
          options: [
            "-4",
            "4",
            "-36",
            "9"
          ],
          correctAnswer: "-4",
          explanation: {
            en: "Dividing both sides by -3 gives x = -4.",
            hi: "दोनों पक्षों को -3 से भाग देने पर x = -4।"
          }
        },
        {
          id: "maths-class7-ch4-017",
          question: {
            en: "What is the solution of 3x + 2x = 20?",
            hi: "समीकरण 3x + 2x = 20 का हल क्या है?"
          },
          options: [
            "4",
            "5",
            "20",
            "10"
          ],
          correctAnswer: "4",
          explanation: {
            en: "Combining like terms gives 5x = 20, so x = 4.",
            hi: "समान पद जोड़ने पर 5x = 20, अतः x = 4।"
          }
        },
        {
          id: "maths-class7-ch4-018",
          question: {
            en: "What is the solution of 5x - 2x = 9?",
            hi: "समीकरण 5x - 2x = 9 का हल क्या है?"
          },
          options: [
            "3",
            "9",
            "27",
            "7"
          ],
          correctAnswer: "3",
          explanation: {
            en: "3x = 9, so x = 3.",
            hi: "3x = 9, अतः x = 3।"
          }
        },
        {
          id: "maths-class7-ch4-019",
          question: {
            en: "What is the solution of 4x = 2x + 10?",
            hi: "समीकरण 4x = 2x + 10 का हल क्या है?"
          },
          options: [
            "5",
            "10",
            "2",
            "20"
          ],
          correctAnswer: "5",
          explanation: {
            en: "Subtracting 2x from both sides gives 2x = 10, so x = 5.",
            hi: "दोनों पक्षों से 2x घटाने पर 2x = 10, अतः x = 5।"
          }
        },
        {
          id: "maths-class7-ch4-020",
          question: {
            en: "What is the solution of 5x - 3 = 2x + 9?",
            hi: "समीकरण 5x - 3 = 2x + 9 का हल क्या है?"
          },
          options: [
            "4",
            "3",
            "12",
            "6"
          ],
          correctAnswer: "4",
          explanation: {
            en: "3x = 12, so x = 4.",
            hi: "3x = 12, अतः x = 4।"
          }
        },
        {
          id: "maths-class7-ch4-021",
          question: {
            en: "What is the solution of 2(x + 3) = 14?",
            hi: "समीकरण 2(x + 3) = 14 का हल क्या है?"
          },
          options: [
            "4",
            "7",
            "8",
            "11"
          ],
          correctAnswer: "4",
          explanation: {
            en: "x + 3 = 7, so x = 4.",
            hi: "x + 3 = 7, अतः x = 4।"
          }
        },
        {
          id: "maths-class7-ch4-022",
          question: {
            en: "What is the solution of 3(x - 2) = 9?",
            hi: "समीकरण 3(x - 2) = 9 का हल क्या है?"
          },
          options: [
            "5",
            "3",
            "11",
            "1"
          ],
          correctAnswer: "5",
          explanation: {
            en: "x - 2 = 3, so x = 5.",
            hi: "x - 2 = 3, अतः x = 5।"
          }
        },
        {
          id: "maths-class7-ch4-023",
          question: {
            en: "What is the solution of 4(x + 1) = 2x + 10?",
            hi: "समीकरण 4(x + 1) = 2x + 10 का हल क्या है?"
          },
          options: [
            "3",
            "6",
            "2",
            "5"
          ],
          correctAnswer: "3",
          explanation: {
            en: "4x + 4 = 2x + 10, so 2x = 6 and x = 3.",
            hi: "4x + 4 = 2x + 10, अतः 2x = 6 और x = 3।"
          }
        },
        {
          id: "maths-class7-ch4-024",
          question: {
            en: "What is the solution of x/2 + 3 = 7?",
            hi: "समीकरण x/2 + 3 = 7 का हल क्या है?"
          },
          options: [
            "8",
            "4",
            "20",
            "2"
          ],
          correctAnswer: "8",
          explanation: {
            en: "x/2 = 4, so x = 8.",
            hi: "x/2 = 4, अतः x = 8।"
          }
        },
        {
          id: "maths-class7-ch4-025",
          question: {
            en: "What is the solution of x/3 - 1 = 2?",
            hi: "समीकरण x/3 - 1 = 2 का हल क्या है?"
          },
          options: [
            "9",
            "3",
            "6",
            "1"
          ],
          correctAnswer: "9",
          explanation: {
            en: "x/3 = 3, so x = 9.",
            hi: "x/3 = 3, अतः x = 9।"
          }
        },
        {
          id: "maths-class7-ch4-026",
          question: {
            en: "What is the solution of 2x/3 = 4?",
            hi: "समीकरण 2x/3 = 4 का हल क्या है?"
          },
          options: [
            "6",
            "8",
            "12",
            "2"
          ],
          correctAnswer: "6",
          explanation: {
            en: "2x = 12, so x = 6.",
            hi: "2x = 12, अतः x = 6।"
          }
        },
        {
          id: "maths-class7-ch4-027",
          question: {
            en: "What is the solution of 3x/4 = 6?",
            hi: "समीकरण 3x/4 = 6 का हल क्या है?"
          },
          options: [
            "8",
            "18",
            "2",
            "24"
          ],
          correctAnswer: "8",
          explanation: {
            en: "3x = 24, so x = 8.",
            hi: "3x = 24, अतः x = 8।"
          }
        },
        {
          id: "maths-class7-ch4-028",
          question: {
            en: "If x = 3, is it a solution of 2x + 1 = 7?",
            hi: "यदि x = 3 हो, तो क्या यह 2x + 1 = 7 का हल है?"
          },
          options: [
            { en: "Yes, because both sides equal 7", hi: "हाँ, क्योंकि दोनों पक्ष 7 आते हैं" },
            { en: "No, the left side equals 5", hi: "नहीं, बायाँ पक्ष 5 आता है" },
            { en: "No, the left side equals 9", hi: "नहीं, बायाँ पक्ष 9 आता है" },
            { en: "It cannot be decided", hi: "कहा नहीं जा सकता" }
          ],
          correctAnswer: { en: "Yes, because both sides equal 7", hi: "हाँ, क्योंकि दोनों पक्ष 7 आते हैं" },
          explanation: {
            en: "2 × 3 + 1 = 7 matches the right side, so x = 3 is the solution.",
            hi: "2 × 3 + 1 = 7, जो दाएँ पक्ष के बराबर है, अतः x = 3 हल है।"
          }
        },
        {
          id: "maths-class7-ch4-029",
          question: {
            en: "When a term is moved to the other side of an equation, what happens to its sign?",
            hi: "समीकरण को हल करते समय एक पक्ष से दूसरे पक्ष ले जाने पर चिह्न का क्या होता है?"
          },
          options: [
            { en: "The sign changes", hi: "चिह्न बदल जाता है" },
            { en: "The sign stays the same", hi: "चिह्न वही रहता है" },
            { en: "The sign disappears", hi: "चिह्न हट जाता है" },
            { en: "The number doubles", hi: "संख्या दुगुनी हो जाती है" }
          ],
          correctAnswer: { en: "The sign changes", hi: "चिह्न बदल जाता है" },
          explanation: {
            en: "Plus becomes minus and minus becomes plus; this is transposition.",
            hi: "जोड़ घटाव में और घटाव जोड़ में बदल जाता है, इसे पक्षांतरण कहते हैं।"
          }
        },
        {
          id: "maths-class7-ch4-030",
          question: {
            en: "What happens when the same number is added to both sides of an equation?",
            hi: "समीकरण के दोनों पक्षों में एक ही संख्या जोड़ने पर क्या होता है?"
          },
          options: [
            { en: "The equation stays balanced", hi: "समीकरण संतुलित रहता है" },
            { en: "The solution changes", hi: "हल बदल जाता है" },
            { en: "The equation becomes wrong", hi: "समीकरण गलत हो जाता है" },
            { en: "The variable disappears", hi: "चर हट जाता है" }
          ],
          correctAnswer: { en: "The equation stays balanced", hi: "समीकरण संतुलित रहता है" },
          explanation: {
            en: "Doing the same operation on both sides keeps the balance.",
            hi: "दोनों पक्षों पर समान क्रिया करने से समीकरण का संतुलन बना रहता है।"
          }
        },
        {
          id: "maths-class7-ch4-031",
          question: {
            en: "'Twice a number is 16' — what is the equation?",
            hi: "'किसी संख्या का दुगुना 16 है' — इसका समीकरण क्या होगा?"
          },
          options: [
            "2x = 16",
            "x + 2 = 16",
            "x/2 = 16",
            "x - 2 = 16"
          ],
          correctAnswer: "2x = 16",
          explanation: {
            en: "Twice means multiplied by 2, so 2x = 16.",
            hi: "दुगुना का अर्थ 2 से गुणा, अतः 2x = 16।"
          }
        },
        {
          id: "maths-class7-ch4-032",
          question: {
            en: "'Twice a number is 16' — what is the number?",
            hi: "'किसी संख्या का दुगुना 16 है' — वह संख्या क्या है?"
          },
          options: [
            "8",
            "14",
            "18",
            "32"
          ],
          correctAnswer: "8",
          explanation: {
            en: "2x = 16, so x = 8.",
            hi: "2x = 16, अतः x = 8।"
          }
        },
        {
          id: "maths-class7-ch4-033",
          question: {
            en: "'Adding 5 to a number gives 12' — what is the number?",
            hi: "'किसी संख्या में 5 जोड़ने पर 12 मिलता है' — वह संख्या क्या है?"
          },
          options: [
            "7",
            "17",
            "60",
            "5"
          ],
          correctAnswer: "7",
          explanation: {
            en: "x + 5 = 12, so x = 7.",
            hi: "x + 5 = 12, अतः x = 7।"
          }
        },
        {
          id: "maths-class7-ch4-034",
          question: {
            en: "'Subtracting 9 from a number gives 4' — what is the number?",
            hi: "'किसी संख्या में से 9 घटाने पर 4 मिलता है' — वह संख्या क्या है?"
          },
          options: [
            "13",
            "5",
            "-5",
            "36"
          ],
          correctAnswer: "13",
          explanation: {
            en: "x - 9 = 4, so x = 13.",
            hi: "x - 9 = 4, अतः x = 13।"
          }
        },
        {
          id: "maths-class7-ch4-035",
          question: {
            en: "'Three times a number plus 4 gives 19' — what is the number?",
            hi: "'किसी संख्या का तिगुना करके 4 जोड़ने पर 19 मिलता है' — वह संख्या क्या है?"
          },
          options: [
            "5",
            "7",
            "15",
            "23"
          ],
          correctAnswer: "5",
          explanation: {
            en: "3x + 4 = 19, so 3x = 15 and x = 5.",
            hi: "3x + 4 = 19, अतः 3x = 15 और x = 5।"
          }
        },
        {
          id: "maths-class7-ch4-036",
          question: {
            en: "'Half of a number is 6' — what is the number?",
            hi: "'किसी संख्या का आधा 6 है' — वह संख्या क्या है?"
          },
          options: [
            "12",
            "3",
            "6",
            "36"
          ],
          correctAnswer: "12",
          explanation: {
            en: "x/2 = 6, so x = 12.",
            hi: "x/2 = 6, अतः x = 12।"
          }
        },
        {
          id: "maths-class7-ch4-037",
          question: {
            en: "The sum of two consecutive natural numbers is 25. What is the smaller one?",
            hi: "दो क्रमागत प्राकृत संख्याओं का योग 25 है। छोटी संख्या क्या है?"
          },
          options: [
            "12",
            "13",
            "11",
            "24"
          ],
          correctAnswer: "12",
          explanation: {
            en: "x + (x + 1) = 25 gives 2x = 24, so x = 12 and the numbers are 12 and 13.",
            hi: "x + (x + 1) = 25 से 2x = 24, अतः x = 12 और संख्याएँ 12 व 13 हैं।"
          }
        },
        {
          id: "maths-class7-ch4-038",
          question: {
            en: "Ravi's age is x years and his father is 25 years older. How do you write the father's age?",
            hi: "रवि की आयु x वर्ष है और उसके पिता उससे 25 वर्ष बड़े हैं। पिता की आयु कैसे लिखेंगे?"
          },
          options: [
            "x + 25",
            "25x",
            "x - 25",
            "25 - x"
          ],
          correctAnswer: "x + 25",
          explanation: {
            en: "Being 25 years older means adding 25 to x.",
            hi: "25 वर्ष बड़ा होने का अर्थ है x में 25 जोड़ना।"
          }
        },
        {
          id: "maths-class7-ch4-039",
          question: {
            en: "A pen costs x rupees. What is the cost of 5 pens?",
            hi: "एक कलम की कीमत x रुपये है। 5 कलमों की कीमत कितनी होगी?"
          },
          options: [
            "5x",
            "x + 5",
            "x/5",
            "5 - x"
          ],
          correctAnswer: "5x",
          explanation: {
            en: "Five pens cost 5 × x = 5x rupees.",
            hi: "5 कलमों की कीमत 5 × x = 5x रुपये होगी।"
          }
        },
        {
          id: "maths-class7-ch4-040",
          question: {
            en: "If 5 pens cost 60 rupees, what does one pen cost?",
            hi: "यदि 5 कलमों की कीमत 60 रुपये है, तो एक कलम की कीमत क्या है?"
          },
          options: [
            "12",
            "55",
            "65",
            "300"
          ],
          correctAnswer: "12",
          explanation: {
            en: "5x = 60, so x = 12 rupees.",
            hi: "5x = 60, अतः x = 12 रुपये।"
          }
        },
        {
          id: "maths-class7-ch4-041",
          question: {
            en: "A rectangle's length is 4 cm more than its breadth. If the breadth is x, what is the length?",
            hi: "एक आयत की लंबाई चौड़ाई से 4 सेमी अधिक है। यदि चौड़ाई x हो, तो लंबाई क्या होगी?"
          },
          options: [
            "x + 4",
            "4x",
            "x - 4",
            "4 - x"
          ],
          correctAnswer: "x + 4",
          explanation: {
            en: "Four more means x + 4.",
            hi: "4 सेमी अधिक होने का अर्थ है x + 4।"
          }
        },
        {
          id: "maths-class7-ch4-042",
          question: {
            en: "The perimeter of a square is 36 cm. What is its side?",
            hi: "किसी वर्ग की परिमाप 36 सेमी है। उसकी भुजा क्या होगी?"
          },
          options: [
            { en: "9 cm", hi: "9 सेमी" },
            { en: "6 cm", hi: "6 सेमी" },
            { en: "12 cm", hi: "12 सेमी" },
            { en: "18 cm", hi: "18 सेमी" }
          ],
          correctAnswer: { en: "9 cm", hi: "9 सेमी" },
          explanation: {
            en: "4x = 36, so x = 9 cm.",
            hi: "4x = 36, अतः x = 9 सेमी।"
          }
        },
        {
          id: "maths-class7-ch4-043",
          question: {
            en: "What is the solution of 6x = 42?",
            hi: "समीकरण 6x = 42 का हल क्या है?"
          },
          options: [
            "7",
            "36",
            "48",
            "6"
          ],
          correctAnswer: "7",
          explanation: {
            en: "Dividing both sides by 6 gives x = 7.",
            hi: "दोनों पक्षों को 6 से भाग देने पर x = 7।"
          }
        },
        {
          id: "maths-class7-ch4-044",
          question: {
            en: "What is the solution of 10 - x = 4?",
            hi: "समीकरण 10 - x = 4 का हल क्या है?"
          },
          options: [
            "6",
            "14",
            "-6",
            "4"
          ],
          correctAnswer: "6",
          explanation: {
            en: "10 - 4 = x, so x = 6.",
            hi: "10 - 4 = x, अतः x = 6।"
          }
        },
        {
          id: "maths-class7-ch4-045",
          question: {
            en: "What is the solution of 15 = 3x?",
            hi: "समीकरण 15 = 3x का हल क्या है?"
          },
          options: [
            "5",
            "45",
            "12",
            "18"
          ],
          correctAnswer: "5",
          explanation: {
            en: "Dividing both sides by 3 gives x = 5.",
            hi: "दोनों पक्षों को 3 से भाग देने पर x = 5।"
          }
        },
        {
          id: "maths-class7-ch4-046",
          question: {
            en: "What is the solution of 2x + 3x + 5 = 25?",
            hi: "समीकरण 2x + 3x + 5 = 25 का हल क्या है?"
          },
          options: [
            "4",
            "5",
            "6",
            "20"
          ],
          correctAnswer: "4",
          explanation: {
            en: "5x = 20, so x = 4.",
            hi: "5x = 20, अतः x = 4।"
          }
        },
        {
          id: "maths-class7-ch4-047",
          question: {
            en: "What is the solution of 7x - 5 = 3x + 7?",
            hi: "समीकरण 7x - 5 = 3x + 7 का हल क्या है?"
          },
          options: [
            "3",
            "4",
            "12",
            "2"
          ],
          correctAnswer: "3",
          explanation: {
            en: "4x = 12, so x = 3.",
            hi: "4x = 12, अतः x = 3।"
          }
        },
        {
          id: "maths-class7-ch4-048",
          question: {
            en: "What is the solution of (x + 1)/2 = 4?",
            hi: "समीकरण (x + 1)/2 = 4 का हल क्या है?"
          },
          options: [
            "7",
            "8",
            "9",
            "3"
          ],
          correctAnswer: "7",
          explanation: {
            en: "x + 1 = 8, so x = 7.",
            hi: "x + 1 = 8, अतः x = 7।"
          }
        },
        {
          id: "maths-class7-ch4-049",
          question: {
            en: "What is the solution of 2x - 1 = 0?",
            hi: "समीकरण 2x - 1 = 0 का हल क्या है?"
          },
          options: [
            "1/2",
            "2",
            "1",
            "-1/2"
          ],
          correctAnswer: "1/2",
          explanation: {
            en: "2x = 1, so x = 1/2.",
            hi: "2x = 1, अतः x = 1/2।"
          }
        },
        {
          id: "maths-class7-ch4-050",
          question: {
            en: "How do you check the answer after solving an equation?",
            hi: "समीकरण को हल करने के बाद उत्तर की जाँच कैसे करते हैं?"
          },
          options: [
            { en: "Substitute the solution into the original equation and see if both sides match", hi: "हल को मूल समीकरण में रखकर दोनों पक्ष बराबर देखते हैं" },
            { en: "Look only at the left-hand side", hi: "केवल बायाँ पक्ष देखते हैं" },
            { en: "Remove the variable", hi: "चर को हटा देते हैं" },
            { en: "Double the answer", hi: "उत्तर को दुगुना करते हैं" }
          ],
          correctAnswer: { en: "Substitute the solution into the original equation and see if both sides match", hi: "हल को मूल समीकरण में रखकर दोनों पक्ष बराबर देखते हैं" },
          explanation: {
            en: "For example putting x = 4 in 2x + 3 = 11 gives 11 = 11, so the answer is right.",
            hi: "जैसे x = 4 को 2x + 3 = 11 में रखने पर 11 = 11 मिलता है, अतः हल सही है।"
          }
        }
          ]
        },
        {
          id: "lines-and-angles",
          name: {
            en: "Chapter 5 · Lines and Angles",
            hi: "अध्याय 5 · रेखाएँ और कोण"
          },
          questions: [
        {
          id: "maths-class7-ch5-001",
          question: {
            en: "How is an angle formed?",
            hi: "कोण किससे बनता है?"
          },
          options: [
            { en: "By two rays starting from the same point", hi: "एक ही बिंदु से निकलती दो किरणों से" },
            { en: "By two parallel lines", hi: "दो समांतर रेखाओं से" },
            { en: "By a circle", hi: "एक वृत्त से" },
            { en: "By three points", hi: "तीन बिंदुओं से" }
          ],
          correctAnswer: { en: "By two rays starting from the same point", hi: "एक ही बिंदु से निकलती दो किरणों से" },
          explanation: {
            en: "Two rays with a common end point form an angle.",
            hi: "एक ही अंत्य बिंदु से निकलने वाली दो किरणें कोण बनाती हैं।"
          }
        },
        {
          id: "maths-class7-ch5-002",
          question: {
            en: "What is the common point of an angle called?",
            hi: "कोण के उभयनिष्ठ बिंदु को क्या कहते हैं?"
          },
          options: [
            { en: "The vertex", hi: "शीर्ष" },
            { en: "The arm", hi: "भुजा" },
            { en: "The radius", hi: "त्रिज्या" },
            { en: "The base", hi: "आधार" }
          ],
          correctAnswer: { en: "The vertex", hi: "शीर्ष" },
          explanation: {
            en: "The point where the rays meet is the vertex.",
            hi: "जहाँ दोनों किरणें मिलती हैं, उसे शीर्ष कहते हैं।"
          }
        },
        {
          id: "maths-class7-ch5-003",
          question: {
            en: "What is an angle of 90° called?",
            hi: "90° के कोण को क्या कहते हैं?"
          },
          options: [
            { en: "A right angle", hi: "समकोण" },
            { en: "An acute angle", hi: "न्यूनकोण" },
            { en: "An obtuse angle", hi: "अधिककोण" },
            { en: "A straight angle", hi: "ऋजुकोण" }
          ],
          correctAnswer: { en: "A right angle", hi: "समकोण" },
          explanation: {
            en: "An angle of exactly 90° is a right angle.",
            hi: "ठीक 90° का कोण समकोण कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch5-004",
          question: {
            en: "What is an angle less than 90° called?",
            hi: "90° से छोटे कोण को क्या कहते हैं?"
          },
          options: [
            { en: "An acute angle", hi: "न्यूनकोण" },
            { en: "An obtuse angle", hi: "अधिककोण" },
            { en: "A right angle", hi: "समकोण" },
            { en: "A reflex angle", hi: "वृहत्कोण" }
          ],
          correctAnswer: { en: "An acute angle", hi: "न्यूनकोण" },
          explanation: {
            en: "An angle between 0° and 90° is acute.",
            hi: "0° और 90° के बीच का कोण न्यूनकोण होता है।"
          }
        },
        {
          id: "maths-class7-ch5-005",
          question: {
            en: "What is an angle greater than 90° but less than 180° called?",
            hi: "90° से बड़े और 180° से छोटे कोण को क्या कहते हैं?"
          },
          options: [
            { en: "An obtuse angle", hi: "अधिककोण" },
            { en: "An acute angle", hi: "न्यूनकोण" },
            { en: "A straight angle", hi: "ऋजुकोण" },
            { en: "A right angle", hi: "समकोण" }
          ],
          correctAnswer: { en: "An obtuse angle", hi: "अधिककोण" },
          explanation: {
            en: "An angle between 90° and 180° is obtuse.",
            hi: "90° से 180° के बीच का कोण अधिककोण कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch5-006",
          question: {
            en: "What is an angle of 180° called?",
            hi: "180° के कोण को क्या कहते हैं?"
          },
          options: [
            { en: "A straight angle", hi: "ऋजुकोण" },
            { en: "A right angle", hi: "समकोण" },
            { en: "A complete angle", hi: "संपूर्ण कोण" },
            { en: "A reflex angle", hi: "वृहत्कोण" }
          ],
          correctAnswer: { en: "A straight angle", hi: "ऋजुकोण" },
          explanation: {
            en: "An angle of 180° forms a straight line and is called a straight angle.",
            hi: "180° का कोण सरल रेखा बनाता है, इसे ऋजुकोण कहते हैं।"
          }
        },
        {
          id: "maths-class7-ch5-007",
          question: {
            en: "What is an angle greater than 180° but less than 360° called?",
            hi: "180° से बड़े और 360° से छोटे कोण को क्या कहते हैं?"
          },
          options: [
            { en: "A reflex angle", hi: "वृहत्कोण (प्रतिवर्ती कोण)" },
            { en: "An obtuse angle", hi: "अधिककोण" },
            { en: "A straight angle", hi: "ऋजुकोण" },
            { en: "An acute angle", hi: "न्यूनकोण" }
          ],
          correctAnswer: { en: "A reflex angle", hi: "वृहत्कोण (प्रतिवर्ती कोण)" },
          explanation: {
            en: "An angle between 180° and 360° is a reflex angle.",
            hi: "180° से 360° के बीच का कोण वृहत्कोण कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch5-008",
          question: {
            en: "What is the sum of complementary angles?",
            hi: "पूरक कोणों का योग कितना होता है?"
          },
          options: [
            "90°",
            "180°",
            "360°",
            "45°"
          ],
          correctAnswer: "90°",
          explanation: {
            en: "Two angles whose sum is 90° are complementary.",
            hi: "जिन दो कोणों का योग 90° हो, वे पूरक कोण कहलाते हैं।"
          }
        },
        {
          id: "maths-class7-ch5-009",
          question: {
            en: "What is the sum of supplementary angles?",
            hi: "संपूरक कोणों का योग कितना होता है?"
          },
          options: [
            "180°",
            "90°",
            "360°",
            "270°"
          ],
          correctAnswer: "180°",
          explanation: {
            en: "Two angles whose sum is 180° are supplementary.",
            hi: "जिन दो कोणों का योग 180° हो, वे संपूरक कोण कहलाते हैं।"
          }
        },
        {
          id: "maths-class7-ch5-010",
          question: {
            en: "What is the complement of 30°?",
            hi: "30° का पूरक कोण क्या है?"
          },
          options: [
            "60°",
            "150°",
            "70°",
            "30°"
          ],
          correctAnswer: "60°",
          explanation: {
            en: "90° - 30° = 60°.",
            hi: "90° - 30° = 60°।"
          }
        },
        {
          id: "maths-class7-ch5-011",
          question: {
            en: "What is the complement of 45°?",
            hi: "45° का पूरक कोण क्या है?"
          },
          options: [
            "45°",
            "135°",
            "55°",
            "90°"
          ],
          correctAnswer: "45°",
          explanation: {
            en: "90° - 45° = 45°.",
            hi: "90° - 45° = 45°।"
          }
        },
        {
          id: "maths-class7-ch5-012",
          question: {
            en: "What is the complement of 65°?",
            hi: "65° का पूरक कोण क्या है?"
          },
          options: [
            "25°",
            "115°",
            "35°",
            "15°"
          ],
          correctAnswer: "25°",
          explanation: {
            en: "90° - 65° = 25°.",
            hi: "90° - 65° = 25°।"
          }
        },
        {
          id: "maths-class7-ch5-013",
          question: {
            en: "What is the supplement of 110°?",
            hi: "110° का संपूरक कोण क्या है?"
          },
          options: [
            "70°",
            "80°",
            "20°",
            "250°"
          ],
          correctAnswer: "70°",
          explanation: {
            en: "180° - 110° = 70°.",
            hi: "180° - 110° = 70°।"
          }
        },
        {
          id: "maths-class7-ch5-014",
          question: {
            en: "What is the supplement of 45°?",
            hi: "45° का संपूरक कोण क्या है?"
          },
          options: [
            "135°",
            "45°",
            "55°",
            "315°"
          ],
          correctAnswer: "135°",
          explanation: {
            en: "180° - 45° = 135°.",
            hi: "180° - 45° = 135°।"
          }
        },
        {
          id: "maths-class7-ch5-015",
          question: {
            en: "What is the supplement of 90°?",
            hi: "90° का संपूरक कोण क्या है?"
          },
          options: [
            "90°",
            "0°",
            "180°",
            "270°"
          ],
          correctAnswer: "90°",
          explanation: {
            en: "180° - 90° = 90°.",
            hi: "180° - 90° = 90°।"
          }
        },
        {
          id: "maths-class7-ch5-016",
          question: {
            en: "Can two obtuse angles be supplementary to each other?",
            hi: "क्या दो अधिककोण आपस में संपूरक हो सकते हैं?"
          },
          options: [
            { en: "No, because their sum would exceed 180°", hi: "नहीं, क्योंकि उनका योग 180° से अधिक होगा" },
            { en: "Yes, always", hi: "हाँ, हमेशा" },
            { en: "Yes, sometimes", hi: "हाँ, कभी-कभी" },
            { en: "It cannot be decided", hi: "कहा नहीं जा सकता" }
          ],
          correctAnswer: { en: "No, because their sum would exceed 180°", hi: "नहीं, क्योंकि उनका योग 180° से अधिक होगा" },
          explanation: {
            en: "Both exceed 90°, so their sum must exceed 180°.",
            hi: "दोनों 90° से बड़े होंगे, अतः योग 180° से अधिक हो जाएगा।"
          }
        },
        {
          id: "maths-class7-ch5-017",
          question: {
            en: "What is special about adjacent angles?",
            hi: "आसन्न कोणों की क्या विशेषता होती है?"
          },
          options: [
            { en: "They share a common vertex and a common arm", hi: "उनका शीर्ष और एक भुजा उभयनिष्ठ होती है" },
            { en: "Their sum is always 90°", hi: "उनका योग सदैव 90° होता है" },
            { en: "They are always equal", hi: "वे सदैव बराबर होते हैं" },
            { en: "They never meet", hi: "वे कभी नहीं मिलते" }
          ],
          correctAnswer: { en: "They share a common vertex and a common arm", hi: "उनका शीर्ष और एक भुजा उभयनिष्ठ होती है" },
          explanation: {
            en: "Adjacent angles share a vertex and an arm and do not overlap.",
            hi: "आसन्न कोणों का एक शीर्ष और एक भुजा साझा होती है, और वे अतिव्यापी नहीं होते।"
          }
        },
        {
          id: "maths-class7-ch5-018",
          question: {
            en: "What is the sum of the angles of a linear pair?",
            hi: "रैखिक युग्म के कोणों का योग कितना होता है?"
          },
          options: [
            "180°",
            "90°",
            "360°",
            "270°"
          ],
          correctAnswer: "180°",
          explanation: {
            en: "The two angles of a linear pair form a straight line, so they add to 180°.",
            hi: "रैखिक युग्म के दोनों कोण मिलकर सरल रेखा बनाते हैं, अतः योग 180° होता है।"
          }
        },
        {
          id: "maths-class7-ch5-019",
          question: {
            en: "In a linear pair, one angle is 120°. What is the other?",
            hi: "रैखिक युग्म में एक कोण 120° है। दूसरा कोण क्या है?"
          },
          options: [
            "60°",
            "120°",
            "240°",
            "30°"
          ],
          correctAnswer: "60°",
          explanation: {
            en: "180° - 120° = 60°.",
            hi: "180° - 120° = 60°।"
          }
        },
        {
          id: "maths-class7-ch5-020",
          question: {
            en: "If both angles of a linear pair are equal, what is each angle?",
            hi: "रैखिक युग्म में यदि दोनों कोण बराबर हों, तो प्रत्येक कोण क्या होगा?"
          },
          options: [
            "90°",
            "45°",
            "180°",
            "60°"
          ],
          correctAnswer: "90°",
          explanation: {
            en: "180° ÷ 2 = 90°, so both are right angles.",
            hi: "180° ÷ 2 = 90°, अतः दोनों समकोण होंगे।"
          }
        },
        {
          id: "maths-class7-ch5-021",
          question: {
            en: "What are the opposite angles formed when two lines intersect called?",
            hi: "दो रेखाओं के प्रतिच्छेद करने पर बने आमने-सामने के कोणों को क्या कहते हैं?"
          },
          options: [
            { en: "Vertically opposite angles", hi: "शीर्षाभिमुख कोण" },
            { en: "Adjacent angles", hi: "आसन्न कोण" },
            { en: "Complementary angles", hi: "पूरक कोण" },
            { en: "Corresponding angles", hi: "संगत कोण" }
          ],
          correctAnswer: { en: "Vertically opposite angles", hi: "शीर्षाभिमुख कोण" },
          explanation: {
            en: "Opposite angles at an intersection are vertically opposite angles.",
            hi: "प्रतिच्छेदी रेखाओं से बने आमने-सामने के कोण शीर्षाभिमुख कोण कहलाते हैं।"
          }
        },
        {
          id: "maths-class7-ch5-022",
          question: {
            en: "What is true about vertically opposite angles?",
            hi: "शीर्षाभिमुख कोणों के बारे में क्या सत्य है?"
          },
          options: [
            { en: "They are always equal", hi: "वे सदैव बराबर होते हैं" },
            { en: "Their sum is 90°", hi: "उनका योग 90° होता है" },
            { en: "They are always right angles", hi: "वे सदैव समकोण होते हैं" },
            { en: "They are always unequal", hi: "वे सदैव असमान होते हैं" }
          ],
          correctAnswer: { en: "They are always equal", hi: "वे सदैव बराबर होते हैं" },
          explanation: {
            en: "Vertically opposite angles are always equal.",
            hi: "शीर्षाभिमुख कोण सदैव बराबर होते हैं।"
          }
        },
        {
          id: "maths-class7-ch5-023",
          question: {
            en: "Two lines intersect and one angle is 70°. What is its vertically opposite angle?",
            hi: "दो रेखाएँ प्रतिच्छेद करती हैं और एक कोण 70° है। उसका शीर्षाभिमुख कोण क्या होगा?"
          },
          options: [
            "70°",
            "110°",
            "20°",
            "290°"
          ],
          correctAnswer: "70°",
          explanation: {
            en: "Vertically opposite angles are equal, so it is also 70°.",
            hi: "शीर्षाभिमुख कोण बराबर होते हैं, अतः वह भी 70° होगा।"
          }
        },
        {
          id: "maths-class7-ch5-024",
          question: {
            en: "Two lines intersect and one angle is 70°. What is the adjacent angle?",
            hi: "दो रेखाएँ प्रतिच्छेद करती हैं और एक कोण 70° है। उसका आसन्न कोण क्या होगा?"
          },
          options: [
            "110°",
            "70°",
            "20°",
            "90°"
          ],
          correctAnswer: "110°",
          explanation: {
            en: "Adjacent angles form a linear pair, so 180° - 70° = 110°.",
            hi: "आसन्न कोण रैखिक युग्म बनाते हैं, अतः 180° - 70° = 110°।"
          }
        },
        {
          id: "maths-class7-ch5-025",
          question: {
            en: "How many angles are formed when two lines intersect?",
            hi: "दो रेखाओं के प्रतिच्छेद से कुल कितने कोण बनते हैं?"
          },
          options: [
            "4",
            "2",
            "6",
            "8"
          ],
          correctAnswer: "4",
          explanation: {
            en: "Two intersecting lines form four angles.",
            hi: "दो प्रतिच्छेदी रेखाएँ चार कोण बनाती हैं।"
          }
        },
        {
          id: "maths-class7-ch5-026",
          question: {
            en: "What is the sum of all four angles formed by two intersecting lines?",
            hi: "प्रतिच्छेदी रेखाओं से बने चारों कोणों का योग कितना होता है?"
          },
          options: [
            "360°",
            "180°",
            "90°",
            "270°"
          ],
          correctAnswer: "360°",
          explanation: {
            en: "Angles around a point add up to 360°.",
            hi: "एक बिंदु के चारों ओर के कोणों का योग 360° होता है।"
          }
        },
        {
          id: "maths-class7-ch5-027",
          question: {
            en: "What are lines that never meet called?",
            hi: "वे रेखाएँ जो कभी नहीं मिलतीं, क्या कहलाती हैं?"
          },
          options: [
            { en: "Parallel lines", hi: "समांतर रेखाएँ" },
            { en: "Intersecting lines", hi: "प्रतिच्छेदी रेखाएँ" },
            { en: "Perpendicular lines", hi: "लंब रेखाएँ" },
            { en: "A transversal", hi: "तिर्यक रेखा" }
          ],
          correctAnswer: { en: "Parallel lines", hi: "समांतर रेखाएँ" },
          explanation: {
            en: "Parallel lines stay the same distance apart and never meet.",
            hi: "समांतर रेखाओं के बीच की दूरी सदैव समान रहती है और वे कभी नहीं मिलतीं।"
          }
        },
        {
          id: "maths-class7-ch5-028",
          question: {
            en: "What are lines that meet at right angles called?",
            hi: "समकोण पर मिलने वाली रेखाओं को क्या कहते हैं?"
          },
          options: [
            { en: "Perpendicular lines", hi: "लंब रेखाएँ" },
            { en: "Parallel lines", hi: "समांतर रेखाएँ" },
            { en: "Transversals", hi: "तिर्यक रेखाएँ" },
            { en: "Curved lines", hi: "वक्र रेखाएँ" }
          ],
          correctAnswer: { en: "Perpendicular lines", hi: "लंब रेखाएँ" },
          explanation: {
            en: "Lines intersecting at 90° are perpendicular.",
            hi: "90° पर प्रतिच्छेद करने वाली रेखाएँ परस्पर लंब होती हैं।"
          }
        },
        {
          id: "maths-class7-ch5-029",
          question: {
            en: "What is a line that cuts two or more lines called?",
            hi: "दो या अधिक रेखाओं को काटने वाली रेखा को क्या कहते हैं?"
          },
          options: [
            { en: "A transversal", hi: "तिर्यक रेखा" },
            { en: "A parallel line", hi: "समांतर रेखा" },
            { en: "A perpendicular", hi: "लंब" },
            { en: "A radius", hi: "त्रिज्या" }
          ],
          correctAnswer: { en: "A transversal", hi: "तिर्यक रेखा" },
          explanation: {
            en: "A line cutting two lines at distinct points is a transversal.",
            hi: "दो रेखाओं को भिन्न बिंदुओं पर काटने वाली रेखा तिर्यक रेखा कहलाती है।"
          }
        },
        {
          id: "maths-class7-ch5-030",
          question: {
            en: "When a transversal cuts parallel lines, what is true about corresponding angles?",
            hi: "समांतर रेखाओं को तिर्यक रेखा काटे तो संगत कोणों के बारे में क्या सत्य है?"
          },
          options: [
            { en: "They are equal", hi: "वे बराबर होते हैं" },
            { en: "Their sum is 90°", hi: "उनका योग 90° होता है" },
            { en: "They are always right angles", hi: "वे सदैव समकोण होते हैं" },
            { en: "They are unequal", hi: "वे असमान होते हैं" }
          ],
          correctAnswer: { en: "They are equal", hi: "वे बराबर होते हैं" },
          explanation: {
            en: "With parallel lines, corresponding angles are equal.",
            hi: "समांतर रेखाओं में संगत कोण बराबर होते हैं।"
          }
        },
        {
          id: "maths-class7-ch5-031",
          question: {
            en: "What is true about alternate angles between parallel lines?",
            hi: "समांतर रेखाओं में एकांतर कोणों के बारे में क्या सत्य है?"
          },
          options: [
            { en: "They are equal", hi: "वे बराबर होते हैं" },
            { en: "Their sum is 90°", hi: "उनका योग 90° होता है" },
            { en: "They are always acute", hi: "वे सदैव न्यूनकोण होते हैं" },
            { en: "They are unequal", hi: "वे असमान होते हैं" }
          ],
          correctAnswer: { en: "They are equal", hi: "वे बराबर होते हैं" },
          explanation: {
            en: "Alternate angles between parallel lines are equal.",
            hi: "समांतर रेखाओं में एकांतर कोण बराबर होते हैं।"
          }
        },
        {
          id: "maths-class7-ch5-032",
          question: {
            en: "For parallel lines, what is the sum of co-interior angles on the same side of the transversal?",
            hi: "समांतर रेखाओं में तिर्यक रेखा के एक ही ओर के अंतःकोणों का योग कितना होता है?"
          },
          options: [
            "180°",
            "90°",
            "360°",
            "270°"
          ],
          correctAnswer: "180°",
          explanation: {
            en: "Co-interior angles are supplementary.",
            hi: "तिर्यक रेखा के एक ही ओर के अंतःकोण संपूरक होते हैं।"
          }
        },
        {
          id: "maths-class7-ch5-033",
          question: {
            en: "With parallel lines, one corresponding angle is 75°. What is the other?",
            hi: "समांतर रेखाओं में एक संगत कोण 75° है। दूसरा संगत कोण क्या होगा?"
          },
          options: [
            "75°",
            "105°",
            "15°",
            "180°"
          ],
          correctAnswer: "75°",
          explanation: {
            en: "Corresponding angles are equal, so 75°.",
            hi: "संगत कोण बराबर होते हैं, अतः 75°।"
          }
        },
        {
          id: "maths-class7-ch5-034",
          question: {
            en: "With parallel lines, one co-interior angle is 60°. What is the other on the same side?",
            hi: "समांतर रेखाओं में एक अंतःकोण 60° है। उसी ओर का दूसरा अंतःकोण क्या होगा?"
          },
          options: [
            "120°",
            "60°",
            "30°",
            "90°"
          ],
          correctAnswer: "120°",
          explanation: {
            en: "180° - 60° = 120°.",
            hi: "180° - 60° = 120°।"
          }
        },
        {
          id: "maths-class7-ch5-035",
          question: {
            en: "What is the sum of all angles around a point?",
            hi: "किसी बिंदु के चारों ओर बने कोणों का योग कितना होता है?"
          },
          options: [
            "360°",
            "180°",
            "90°",
            "270°"
          ],
          correctAnswer: "360°",
          explanation: {
            en: "A complete turn around a point is 360°.",
            hi: "एक बिंदु के चारों ओर पूरा घूमने पर 360° बनता है।"
          }
        },
        {
          id: "maths-class7-ch5-036",
          question: {
            en: "Three angles around a point are 120°, 150° and x. What is x?",
            hi: "एक बिंदु के चारों ओर तीन कोण 120°, 150° और x हैं। x क्या है?"
          },
          options: [
            "90°",
            "80°",
            "100°",
            "70°"
          ],
          correctAnswer: "90°",
          explanation: {
            en: "360° - 120° - 150° = 90°.",
            hi: "360° - 120° - 150° = 90°।"
          }
        },
        {
          id: "maths-class7-ch5-037",
          question: {
            en: "Two angles on a straight line are 65° and x. What is x?",
            hi: "एक सरल रेखा पर दो कोण 65° और x हैं। x क्या है?"
          },
          options: [
            "115°",
            "25°",
            "105°",
            "135°"
          ],
          correctAnswer: "115°",
          explanation: {
            en: "180° - 65° = 115°.",
            hi: "180° - 65° = 115°।"
          }
        },
        {
          id: "maths-class7-ch5-038",
          question: {
            en: "Of two complementary angles, one is twice the other. What is the smaller angle?",
            hi: "दो पूरक कोणों में एक कोण दूसरे का दुगुना है। छोटा कोण क्या है?"
          },
          options: [
            "30°",
            "60°",
            "45°",
            "20°"
          ],
          correctAnswer: "30°",
          explanation: {
            en: "x + 2x = 90° gives 3x = 90°, so x = 30°.",
            hi: "x + 2x = 90° से 3x = 90°, अतः x = 30°।"
          }
        },
        {
          id: "maths-class7-ch5-039",
          question: {
            en: "Of two supplementary angles, one is twice the other. What is the larger angle?",
            hi: "दो संपूरक कोणों में एक कोण दूसरे का दुगुना है। बड़ा कोण क्या है?"
          },
          options: [
            "120°",
            "60°",
            "90°",
            "135°"
          ],
          correctAnswer: "120°",
          explanation: {
            en: "x + 2x = 180° gives x = 60°, so the larger is 120°.",
            hi: "x + 2x = 180° से x = 60°, अतः बड़ा कोण 2 × 60° = 120°।"
          }
        },
        {
          id: "maths-class7-ch5-040",
          question: {
            en: "If two complementary angles are equal, what is each angle?",
            hi: "दो बराबर पूरक कोणों में प्रत्येक कोण क्या होगा?"
          },
          options: [
            "45°",
            "90°",
            "30°",
            "60°"
          ],
          correctAnswer: "45°",
          explanation: {
            en: "90° ÷ 2 = 45°.",
            hi: "90° ÷ 2 = 45°।"
          }
        },
        {
          id: "maths-class7-ch5-041",
          question: {
            en: "What is the difference between a line segment and a line?",
            hi: "रेखाखंड और रेखा में क्या अंतर है?"
          },
          options: [
            { en: "A segment has two end points; a line goes on endlessly", hi: "रेखाखंड के दो अंत्य बिंदु होते हैं, रेखा अनंत होती है" },
            { en: "They are exactly the same", hi: "दोनों बिल्कुल एक ही हैं" },
            { en: "A line is shorter", hi: "रेखा छोटी होती है" },
            { en: "A segment is curved", hi: "रेखाखंड मुड़ा होता है" }
          ],
          correctAnswer: { en: "A segment has two end points; a line goes on endlessly", hi: "रेखाखंड के दो अंत्य बिंदु होते हैं, रेखा अनंत होती है" },
          explanation: {
            en: "A segment has a definite length; a line extends infinitely both ways.",
            hi: "रेखाखंड की निश्चित लंबाई होती है, जबकि रेखा दोनों ओर अनंत तक जाती है।"
          }
        },
        {
          id: "maths-class7-ch5-042",
          question: {
            en: "What is special about a ray?",
            hi: "किरण की क्या विशेषता है?"
          },
          options: [
            { en: "It has one end point and extends endlessly in one direction", hi: "इसका एक अंत्य बिंदु होता है और यह एक ओर अनंत तक जाती है" },
            { en: "It has two end points", hi: "इसके दो अंत्य बिंदु होते हैं" },
            { en: "It has no end point", hi: "इसका कोई अंत्य बिंदु नहीं होता" },
            { en: "It is always curved", hi: "यह सदैव मुड़ी होती है" }
          ],
          correctAnswer: { en: "It has one end point and extends endlessly in one direction", hi: "इसका एक अंत्य बिंदु होता है और यह एक ओर अनंत तक जाती है" },
          explanation: {
            en: "A ray starts at a point and continues forever in one direction.",
            hi: "किरण एक बिंदु से आरंभ होकर एक दिशा में अनंत तक जाती है।"
          }
        },
        {
          id: "maths-class7-ch5-043",
          question: {
            en: "When is an angle of zero degrees formed?",
            hi: "शून्य डिग्री का कोण किस स्थिति में बनता है?"
          },
          options: [
            { en: "When the two rays lie exactly on each other", hi: "जब दोनों किरणें एक-दूसरे पर पूरी तरह पड़ें" },
            { en: "When the rays are perpendicular", hi: "जब किरणें लंबवत हों" },
            { en: "When the rays point opposite ways", hi: "जब किरणें विपरीत दिशा में हों" },
            { en: "When the rays are parallel", hi: "जब किरणें समांतर हों" }
          ],
          correctAnswer: { en: "When the two rays lie exactly on each other", hi: "जब दोनों किरणें एक-दूसरे पर पूरी तरह पड़ें" },
          explanation: {
            en: "When the rays coincide the angle is zero.",
            hi: "दोनों किरणें संपाती होने पर कोण शून्य होता है।"
          }
        },
        {
          id: "maths-class7-ch5-044",
          question: {
            en: "What is an angle of 360° called?",
            hi: "360° के कोण को क्या कहते हैं?"
          },
          options: [
            { en: "A complete angle", hi: "संपूर्ण कोण" },
            { en: "A straight angle", hi: "ऋजुकोण" },
            { en: "A right angle", hi: "समकोण" },
            { en: "A zero angle", hi: "शून्य कोण" }
          ],
          correctAnswer: { en: "A complete angle", hi: "संपूर्ण कोण" },
          explanation: {
            en: "A full turn of 360° is a complete angle.",
            hi: "पूरा घूमने पर बना 360° का कोण संपूर्ण कोण कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch5-045",
          question: {
            en: "Which instrument is used to measure angles?",
            hi: "कोण मापने के लिए किस उपकरण का प्रयोग होता है?"
          },
          options: [
            { en: "A protractor", hi: "चाँदा" },
            { en: "A ruler", hi: "पैमाना" },
            { en: "A compass", hi: "परकार" },
            { en: "A divider", hi: "डिवाइडर" }
          ],
          correctAnswer: { en: "A protractor", hi: "चाँदा" },
          explanation: {
            en: "Angles are measured using a protractor.",
            hi: "कोण चाँदे (प्रोट्रैक्टर) से मापे जाते हैं।"
          }
        },
        {
          id: "maths-class7-ch5-046",
          question: {
            en: "At 3 o'clock, what angle is formed between the hour and minute hands?",
            hi: "घड़ी में 3 बजे घंटे और मिनट की सुइयों के बीच कौन-सा कोण बनता है?"
          },
          options: [
            "90°",
            "180°",
            "45°",
            "120°"
          ],
          correctAnswer: "90°",
          explanation: {
            en: "At 3 o'clock the hands are a quarter turn apart, that is 90°.",
            hi: "3 बजे सुइयों के बीच एक चौथाई घूर्णन होता है, अर्थात 90°।"
          }
        },
        {
          id: "maths-class7-ch5-047",
          question: {
            en: "At 6 o'clock, what angle is formed between the two hands?",
            hi: "घड़ी में 6 बजे दोनों सुइयों के बीच कौन-सा कोण बनता है?"
          },
          options: [
            "180°",
            "90°",
            "360°",
            "120°"
          ],
          correctAnswer: "180°",
          explanation: {
            en: "At 6 o'clock the hands point opposite ways, forming 180°.",
            hi: "6 बजे सुइयाँ विपरीत दिशा में होती हैं, अतः 180° का ऋजुकोण बनता है।"
          }
        },
        {
          id: "maths-class7-ch5-048",
          question: {
            en: "If two angles are complementary and one is 90°, what is the other?",
            hi: "यदि दो कोण पूरक हैं और एक 90° है, तो दूसरा कोण क्या होगा?"
          },
          options: [
            "0°",
            "90°",
            "180°",
            "45°"
          ],
          correctAnswer: "0°",
          explanation: {
            en: "90° - 90° = 0°.",
            hi: "90° - 90° = 0°।"
          }
        },
        {
          id: "maths-class7-ch5-049",
          question: {
            en: "Can two acute angles be supplementary to each other?",
            hi: "क्या दो न्यूनकोण आपस में संपूरक हो सकते हैं?"
          },
          options: [
            { en: "No, because their sum stays below 180°", hi: "नहीं, क्योंकि उनका योग 180° से कम रहेगा" },
            { en: "Yes, always", hi: "हाँ, हमेशा" },
            { en: "Yes, if both are 89°", hi: "हाँ, यदि दोनों 89° हों" },
            { en: "It cannot be decided", hi: "कहा नहीं जा सकता" }
          ],
          correctAnswer: { en: "No, because their sum stays below 180°", hi: "नहीं, क्योंकि उनका योग 180° से कम रहेगा" },
          explanation: {
            en: "Both are under 90°, so the sum is always under 180°.",
            hi: "दोनों 90° से छोटे होंगे, अतः योग सदैव 180° से कम रहेगा।"
          }
        },
        {
          id: "maths-class7-ch5-050",
          question: {
            en: "What is true about the distance between parallel lines?",
            hi: "समांतर रेखाओं के बीच की दूरी के बारे में क्या सत्य है?"
          },
          options: [
            { en: "It stays the same everywhere", hi: "वह सर्वत्र समान रहती है" },
            { en: "It keeps increasing", hi: "वह बढ़ती जाती है" },
            { en: "It keeps decreasing", hi: "वह घटती जाती है" },
            { en: "It is zero", hi: "वह शून्य होती है" }
          ],
          correctAnswer: { en: "It stays the same everywhere", hi: "वह सर्वत्र समान रहती है" },
          explanation: {
            en: "The perpendicular distance between parallel lines is constant.",
            hi: "समांतर रेखाओं के बीच लंबवत दूरी सदैव समान रहती है।"
          }
        }
          ]
        },
        {
          id: "triangles",
          name: {
            en: "Chapter 6 · Triangles",
            hi: "अध्याय 6 · त्रिभुज"
          },
          questions: [
        {
          id: "maths-class7-ch6-001",
          question: {
            en: "How many sides does a triangle have?",
            hi: "त्रिभुज में कितनी भुजाएँ होती हैं?"
          },
          options: [
            "3",
            "2",
            "4",
            "6"
          ],
          correctAnswer: "3",
          explanation: {
            en: "A triangle is a closed figure bounded by three sides.",
            hi: "त्रिभुज तीन भुजाओं से घिरी बंद आकृति है।"
          }
        },
        {
          id: "maths-class7-ch6-002",
          question: {
            en: "How many vertices does a triangle have?",
            hi: "त्रिभुज में कितने शीर्ष होते हैं?"
          },
          options: [
            "3",
            "2",
            "4",
            "1"
          ],
          correctAnswer: "3",
          explanation: {
            en: "A triangle has three corners or vertices.",
            hi: "त्रिभुज के तीन कोने या शीर्ष होते हैं।"
          }
        },
        {
          id: "maths-class7-ch6-003",
          question: {
            en: "What is the sum of all three angles of a triangle?",
            hi: "त्रिभुज के तीनों कोणों का योग कितना होता है?"
          },
          options: [
            "180°",
            "360°",
            "90°",
            "270°"
          ],
          correctAnswer: "180°",
          explanation: {
            en: "The three angles of any triangle always add up to 180°.",
            hi: "किसी भी त्रिभुज के तीनों कोणों का योग सदैव 180° होता है।"
          }
        },
        {
          id: "maths-class7-ch6-004",
          question: {
            en: "Two angles of a triangle are 60° and 70°. What is the third angle?",
            hi: "किसी त्रिभुज के दो कोण 60° और 70° हैं। तीसरा कोण क्या है?"
          },
          options: [
            "50°",
            "60°",
            "70°",
            "130°"
          ],
          correctAnswer: "50°",
          explanation: {
            en: "180° - 60° - 70° = 50°.",
            hi: "180° - 60° - 70° = 50°।"
          }
        },
        {
          id: "maths-class7-ch6-005",
          question: {
            en: "Two angles of a triangle are 90° and 40°. What is the third angle?",
            hi: "किसी त्रिभुज के दो कोण 90° और 40° हैं। तीसरा कोण क्या है?"
          },
          options: [
            "50°",
            "40°",
            "60°",
            "130°"
          ],
          correctAnswer: "50°",
          explanation: {
            en: "180° - 90° - 40° = 50°.",
            hi: "180° - 90° - 40° = 50°।"
          }
        },
        {
          id: "maths-class7-ch6-006",
          question: {
            en: "Two angles of a triangle are 45° and 45°. What is the third angle?",
            hi: "किसी त्रिभुज के दो कोण 45° और 45° हैं। तीसरा कोण क्या है?"
          },
          options: [
            "90°",
            "45°",
            "80°",
            "100°"
          ],
          correctAnswer: "90°",
          explanation: {
            en: "180° - 45° - 45° = 90°.",
            hi: "180° - 45° - 45° = 90°।"
          }
        },
        {
          id: "maths-class7-ch6-007",
          question: {
            en: "What is a triangle with all three sides equal called?",
            hi: "जिस त्रिभुज की तीनों भुजाएँ बराबर हों, उसे क्या कहते हैं?"
          },
          options: [
            { en: "An equilateral triangle", hi: "समबाहु त्रिभुज" },
            { en: "An isosceles triangle", hi: "समद्विबाहु त्रिभुज" },
            { en: "A scalene triangle", hi: "विषमबाहु त्रिभुज" },
            { en: "A right triangle", hi: "समकोण त्रिभुज" }
          ],
          correctAnswer: { en: "An equilateral triangle", hi: "समबाहु त्रिभुज" },
          explanation: {
            en: "A triangle with three equal sides is equilateral.",
            hi: "तीनों भुजाएँ बराबर होने पर त्रिभुज समबाहु कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch6-008",
          question: {
            en: "What is each angle of an equilateral triangle?",
            hi: "समबाहु त्रिभुज का प्रत्येक कोण कितने डिग्री का होता है?"
          },
          options: [
            "60°",
            "90°",
            "45°",
            "120°"
          ],
          correctAnswer: "60°",
          explanation: {
            en: "180° ÷ 3 = 60°, so each angle is 60°.",
            hi: "180° ÷ 3 = 60°, अतः प्रत्येक कोण 60° होता है।"
          }
        },
        {
          id: "maths-class7-ch6-009",
          question: {
            en: "What is a triangle with two equal sides called?",
            hi: "जिस त्रिभुज की दो भुजाएँ बराबर हों, उसे क्या कहते हैं?"
          },
          options: [
            { en: "An isosceles triangle", hi: "समद्विबाहु त्रिभुज" },
            { en: "An equilateral triangle", hi: "समबाहु त्रिभुज" },
            { en: "A scalene triangle", hi: "विषमबाहु त्रिभुज" },
            { en: "An obtuse triangle", hi: "अधिककोण त्रिभुज" }
          ],
          correctAnswer: { en: "An isosceles triangle", hi: "समद्विबाहु त्रिभुज" },
          explanation: {
            en: "A triangle with two equal sides is isosceles.",
            hi: "दो भुजाएँ बराबर होने पर त्रिभुज समद्विबाहु कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch6-010",
          question: {
            en: "In an isosceles triangle, which angles are equal?",
            hi: "समद्विबाहु त्रिभुज में कौन-से कोण बराबर होते हैं?"
          },
          options: [
            { en: "The angles opposite the equal sides", hi: "बराबर भुजाओं के सामने वाले कोण" },
            { en: "All three angles", hi: "सभी तीनों कोण" },
            { en: "None of them", hi: "कोई भी नहीं" },
            { en: "Only the right angle", hi: "केवल समकोण" }
          ],
          correctAnswer: { en: "The angles opposite the equal sides", hi: "बराबर भुजाओं के सामने वाले कोण" },
          explanation: {
            en: "Angles opposite equal sides are equal.",
            hi: "बराबर भुजाओं के सम्मुख कोण भी बराबर होते हैं।"
          }
        },
        {
          id: "maths-class7-ch6-011",
          question: {
            en: "The apex angle of an isosceles triangle is 80°. What is each base angle?",
            hi: "समद्विबाहु त्रिभुज का शीर्ष कोण 80° है। प्रत्येक आधार कोण क्या होगा?"
          },
          options: [
            "50°",
            "40°",
            "80°",
            "100°"
          ],
          correctAnswer: "50°",
          explanation: {
            en: "(180° - 80°) ÷ 2 = 50°.",
            hi: "(180° - 80°) ÷ 2 = 50°।"
          }
        },
        {
          id: "maths-class7-ch6-012",
          question: {
            en: "Both base angles of an isosceles triangle are 70°. What is the apex angle?",
            hi: "समद्विबाहु त्रिभुज के दोनों आधार कोण 70°-70° हैं। शीर्ष कोण क्या होगा?"
          },
          options: [
            "40°",
            "70°",
            "50°",
            "110°"
          ],
          correctAnswer: "40°",
          explanation: {
            en: "180° - 70° - 70° = 40°.",
            hi: "180° - 70° - 70° = 40°।"
          }
        },
        {
          id: "maths-class7-ch6-013",
          question: {
            en: "What is a triangle with all three sides different called?",
            hi: "जिस त्रिभुज की तीनों भुजाएँ अलग-अलग हों, उसे क्या कहते हैं?"
          },
          options: [
            { en: "A scalene triangle", hi: "विषमबाहु त्रिभुज" },
            { en: "An equilateral triangle", hi: "समबाहु त्रिभुज" },
            { en: "An isosceles triangle", hi: "समद्विबाहु त्रिभुज" },
            { en: "A right triangle", hi: "समकोण त्रिभुज" }
          ],
          correctAnswer: { en: "A scalene triangle", hi: "विषमबाहु त्रिभुज" },
          explanation: {
            en: "A triangle with three unequal sides is scalene.",
            hi: "तीनों भुजाएँ असमान होने पर त्रिभुज विषमबाहु कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch6-014",
          question: {
            en: "What is a triangle with one angle of 90° called?",
            hi: "जिस त्रिभुज का एक कोण 90° हो, उसे क्या कहते हैं?"
          },
          options: [
            { en: "A right-angled triangle", hi: "समकोण त्रिभुज" },
            { en: "An acute triangle", hi: "न्यूनकोण त्रिभुज" },
            { en: "An obtuse triangle", hi: "अधिककोण त्रिभुज" },
            { en: "An equilateral triangle", hi: "समबाहु त्रिभुज" }
          ],
          correctAnswer: { en: "A right-angled triangle", hi: "समकोण त्रिभुज" },
          explanation: {
            en: "A triangle with a right angle is a right-angled triangle.",
            hi: "एक कोण समकोण होने पर त्रिभुज समकोण त्रिभुज कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch6-015",
          question: {
            en: "What is a triangle with all angles less than 90° called?",
            hi: "जिस त्रिभुज के तीनों कोण 90° से छोटे हों, उसे क्या कहते हैं?"
          },
          options: [
            { en: "An acute-angled triangle", hi: "न्यूनकोण त्रिभुज" },
            { en: "An obtuse-angled triangle", hi: "अधिककोण त्रिभुज" },
            { en: "A right-angled triangle", hi: "समकोण त्रिभुज" },
            { en: "A scalene triangle", hi: "विषमबाहु त्रिभुज" }
          ],
          correctAnswer: { en: "An acute-angled triangle", hi: "न्यूनकोण त्रिभुज" },
          explanation: {
            en: "When every angle is acute, the triangle is acute-angled.",
            hi: "सभी कोण न्यून होने पर त्रिभुज न्यूनकोण त्रिभुज कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch6-016",
          question: {
            en: "What is a triangle with one angle greater than 90° called?",
            hi: "जिस त्रिभुज का एक कोण 90° से बड़ा हो, उसे क्या कहते हैं?"
          },
          options: [
            { en: "An obtuse-angled triangle", hi: "अधिककोण त्रिभुज" },
            { en: "An acute-angled triangle", hi: "न्यूनकोण त्रिभुज" },
            { en: "A right-angled triangle", hi: "समकोण त्रिभुज" },
            { en: "An equilateral triangle", hi: "समबाहु त्रिभुज" }
          ],
          correctAnswer: { en: "An obtuse-angled triangle", hi: "अधिककोण त्रिभुज" },
          explanation: {
            en: "A triangle with one obtuse angle is obtuse-angled.",
            hi: "एक कोण अधिक होने पर त्रिभुज अधिककोण त्रिभुज कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch6-017",
          question: {
            en: "Can a triangle have two right angles?",
            hi: "क्या किसी त्रिभुज में दो समकोण हो सकते हैं?"
          },
          options: [
            { en: "No, because the sum would then exceed 180°", hi: "नहीं, क्योंकि तब योग 180° से अधिक हो जाएगा" },
            { en: "Yes, always", hi: "हाँ, हमेशा" },
            { en: "Yes, in an equilateral triangle", hi: "हाँ, समबाहु में" },
            { en: "It cannot be decided", hi: "कहा नहीं जा सकता" }
          ],
          correctAnswer: { en: "No, because the sum would then exceed 180°", hi: "नहीं, क्योंकि तब योग 180° से अधिक हो जाएगा" },
          explanation: {
            en: "Two right angles already total 180°, leaving nothing for the third angle.",
            hi: "दो समकोण मिलकर ही 180° बन जाते हैं, तीसरे कोण के लिए कुछ नहीं बचता।"
          }
        },
        {
          id: "maths-class7-ch6-018",
          question: {
            en: "Can a triangle have two obtuse angles?",
            hi: "क्या किसी त्रिभुज में दो अधिककोण हो सकते हैं?"
          },
          options: [
            { en: "No", hi: "नहीं" },
            { en: "Yes", hi: "हाँ" },
            { en: "Only in an isosceles triangle", hi: "केवल समद्विबाहु में" },
            { en: "Only in a scalene triangle", hi: "केवल विषमबाहु में" }
          ],
          correctAnswer: { en: "No", hi: "नहीं" },
          explanation: {
            en: "Two obtuse angles alone would exceed 180°, which is impossible.",
            hi: "दो अधिककोणों का योग ही 180° से अधिक हो जाएगा, जो असंभव है।"
          }
        },
        {
          id: "maths-class7-ch6-019",
          question: {
            en: "In a right triangle, what is the side opposite the right angle called?",
            hi: "समकोण त्रिभुज में समकोण के सामने वाली भुजा को क्या कहते हैं?"
          },
          options: [
            { en: "The hypotenuse", hi: "कर्ण" },
            { en: "The base", hi: "आधार" },
            { en: "The perpendicular", hi: "लंब" },
            { en: "The median", hi: "माध्यिका" }
          ],
          correctAnswer: { en: "The hypotenuse", hi: "कर्ण" },
          explanation: {
            en: "The side opposite the right angle is the hypotenuse, the longest side.",
            hi: "समकोण के सम्मुख भुजा कर्ण कहलाती है और वह सबसे लंबी होती है।"
          }
        },
        {
          id: "maths-class7-ch6-020",
          question: {
            en: "Which is the longest side in a right-angled triangle?",
            hi: "समकोण त्रिभुज में सबसे लंबी भुजा कौन-सी होती है?"
          },
          options: [
            { en: "The hypotenuse", hi: "कर्ण" },
            { en: "The base", hi: "आधार" },
            { en: "The perpendicular", hi: "लंब" },
            { en: "All three are equal", hi: "तीनों बराबर" }
          ],
          correctAnswer: { en: "The hypotenuse", hi: "कर्ण" },
          explanation: {
            en: "The hypotenuse faces the largest angle (90°), so it is longest.",
            hi: "कर्ण सबसे बड़े कोण (90°) के सामने होता है, अतः सबसे लंबा होता है।"
          }
        },
        {
          id: "maths-class7-ch6-021",
          question: {
            en: "What does the Pythagoras theorem state?",
            hi: "पाइथागोरस प्रमेय क्या कहती है?"
          },
          options: [
            { en: "hypotenuse² = base² + perpendicular²", hi: "कर्ण² = आधार² + लंब²" },
            { en: "hypotenuse = base + perpendicular", hi: "कर्ण = आधार + लंब" },
            { en: "hypotenuse² = base² - perpendicular²", hi: "कर्ण² = आधार² - लंब²" },
            { en: "base² = hypotenuse² + perpendicular²", hi: "आधार² = कर्ण² + लंब²" }
          ],
          correctAnswer: { en: "hypotenuse² = base² + perpendicular²", hi: "कर्ण² = आधार² + लंब²" },
          explanation: {
            en: "In a right triangle the square on the hypotenuse equals the sum of the squares on the other two sides.",
            hi: "समकोण त्रिभुज में कर्ण का वर्ग अन्य दो भुजाओं के वर्गों के योग के बराबर होता है।"
          }
        },
        {
          id: "maths-class7-ch6-022",
          question: {
            en: "A right triangle has legs 3 cm and 4 cm. What is the hypotenuse?",
            hi: "किसी समकोण त्रिभुज की भुजाएँ 3 सेमी और 4 सेमी हैं। कर्ण क्या होगा?"
          },
          options: [
            { en: "5 cm", hi: "5 सेमी" },
            { en: "7 cm", hi: "7 सेमी" },
            { en: "6 cm", hi: "6 सेमी" },
            { en: "12 cm", hi: "12 सेमी" }
          ],
          correctAnswer: { en: "5 cm", hi: "5 सेमी" },
          explanation: {
            en: "3² + 4² = 9 + 16 = 25, whose square root is 5.",
            hi: "3² + 4² = 9 + 16 = 25, और 25 का वर्गमूल 5 है।"
          }
        },
        {
          id: "maths-class7-ch6-023",
          question: {
            en: "A right triangle has legs 6 cm and 8 cm. What is the hypotenuse?",
            hi: "समकोण त्रिभुज की भुजाएँ 6 सेमी और 8 सेमी हैं। कर्ण क्या होगा?"
          },
          options: [
            { en: "10 cm", hi: "10 सेमी" },
            { en: "14 cm", hi: "14 सेमी" },
            { en: "12 cm", hi: "12 सेमी" },
            { en: "9 cm", hi: "9 सेमी" }
          ],
          correctAnswer: { en: "10 cm", hi: "10 सेमी" },
          explanation: {
            en: "6² + 8² = 36 + 64 = 100, whose square root is 10.",
            hi: "6² + 8² = 36 + 64 = 100, और 100 का वर्गमूल 10 है।"
          }
        },
        {
          id: "maths-class7-ch6-024",
          question: {
            en: "A right triangle has legs 5 cm and 12 cm. What is the hypotenuse?",
            hi: "समकोण त्रिभुज की भुजाएँ 5 सेमी और 12 सेमी हैं। कर्ण क्या होगा?"
          },
          options: [
            { en: "13 cm", hi: "13 सेमी" },
            { en: "17 cm", hi: "17 सेमी" },
            { en: "15 cm", hi: "15 सेमी" },
            { en: "7 cm", hi: "7 सेमी" }
          ],
          correctAnswer: { en: "13 cm", hi: "13 सेमी" },
          explanation: {
            en: "5² + 12² = 25 + 144 = 169, whose square root is 13.",
            hi: "5² + 12² = 25 + 144 = 169, और 169 का वर्गमूल 13 है।"
          }
        },
        {
          id: "maths-class7-ch6-025",
          question: {
            en: "A right triangle has hypotenuse 13 cm and one leg 5 cm. What is the other leg?",
            hi: "किसी समकोण त्रिभुज का कर्ण 13 सेमी और एक भुजा 5 सेमी है। दूसरी भुजा क्या होगी?"
          },
          options: [
            { en: "12 cm", hi: "12 सेमी" },
            { en: "8 cm", hi: "8 सेमी" },
            { en: "18 cm", hi: "18 सेमी" },
            { en: "14 cm", hi: "14 सेमी" }
          ],
          correctAnswer: { en: "12 cm", hi: "12 सेमी" },
          explanation: {
            en: "13² - 5² = 169 - 25 = 144, whose square root is 12.",
            hi: "13² - 5² = 169 - 25 = 144, और 144 का वर्गमूल 12 है।"
          }
        },
        {
          id: "maths-class7-ch6-026",
          question: {
            en: "Is 3, 4, 5 a Pythagorean triplet?",
            hi: "क्या 3, 4, 5 एक पाइथागोरस त्रिक है?"
          },
          options: [
            { en: "Yes, because 9 + 16 = 25", hi: "हाँ, क्योंकि 9 + 16 = 25" },
            { en: "No", hi: "नहीं" },
            { en: "Yes, because 3 + 4 = 7", hi: "हाँ, क्योंकि 3 + 4 = 7" },
            { en: "It cannot be decided", hi: "कहा नहीं जा सकता" }
          ],
          correctAnswer: { en: "Yes, because 9 + 16 = 25", hi: "हाँ, क्योंकि 9 + 16 = 25" },
          explanation: {
            en: "Since 3² + 4² = 5², it is a Pythagorean triplet.",
            hi: "3² + 4² = 5² सत्य है, अतः यह पाइथागोरस त्रिक है।"
          }
        },
        {
          id: "maths-class7-ch6-027",
          question: {
            en: "By the triangle inequality, the sum of any two sides compared with the third side is what?",
            hi: "त्रिभुज असमिका के अनुसार किन्हीं दो भुजाओं का योग तीसरी भुजा से कैसा होता है?"
          },
          options: [
            { en: "Always greater", hi: "सदैव बड़ा" },
            { en: "Always smaller", hi: "सदैव छोटा" },
            { en: "Always equal", hi: "सदैव बराबर" },
            { en: "Anything at all", hi: "कभी भी कुछ भी" }
          ],
          correctAnswer: { en: "Always greater", hi: "सदैव बड़ा" },
          explanation: {
            en: "For a triangle to exist, the sum of any two sides must exceed the third.",
            hi: "त्रिभुज बनने के लिए किन्हीं दो भुजाओं का योग तीसरी से बड़ा होना चाहिए।"
          }
        },
        {
          id: "maths-class7-ch6-028",
          question: {
            en: "Can a triangle be formed with sides 2 cm, 3 cm and 7 cm?",
            hi: "क्या 2 सेमी, 3 सेमी और 7 सेमी से त्रिभुज बन सकता है?"
          },
          options: [
            { en: "No, because 2 + 3 = 5 which is less than 7", hi: "नहीं, क्योंकि 2 + 3 = 5 जो 7 से छोटा है" },
            { en: "Yes", hi: "हाँ" },
            { en: "Yes, a right triangle", hi: "हाँ, समकोण त्रिभुज" },
            { en: "Yes, an equilateral triangle", hi: "हाँ, समबाहु त्रिभुज" }
          ],
          correctAnswer: { en: "No, because 2 + 3 = 5 which is less than 7", hi: "नहीं, क्योंकि 2 + 3 = 5 जो 7 से छोटा है" },
          explanation: {
            en: "The two shorter sides do not sum to more than the third, so no triangle forms.",
            hi: "दो छोटी भुजाओं का योग तीसरी से बड़ा नहीं है, अतः त्रिभुज नहीं बनेगा।"
          }
        },
        {
          id: "maths-class7-ch6-029",
          question: {
            en: "Can a triangle be formed with sides 5 cm, 6 cm and 8 cm?",
            hi: "क्या 5 सेमी, 6 सेमी और 8 सेमी से त्रिभुज बन सकता है?"
          },
          options: [
            { en: "Yes, because 5 + 6 = 11 which is greater than 8", hi: "हाँ, क्योंकि 5 + 6 = 11 जो 8 से बड़ा है" },
            { en: "No", hi: "नहीं" },
            { en: "Only as a right triangle", hi: "केवल समकोण के रूप में" },
            { en: "It cannot be decided", hi: "कहा नहीं जा सकता" }
          ],
          correctAnswer: { en: "Yes, because 5 + 6 = 11 which is greater than 8", hi: "हाँ, क्योंकि 5 + 6 = 11 जो 8 से बड़ा है" },
          explanation: {
            en: "Every pair sums to more than the remaining side, so the triangle exists.",
            hi: "तीनों जोड़ियों का योग तीसरी भुजा से बड़ा है, अतः त्रिभुज बनेगा।"
          }
        },
        {
          id: "maths-class7-ch6-030",
          question: {
            en: "What is an exterior angle of a triangle equal to?",
            hi: "त्रिभुज का बहिष्कोण किसके बराबर होता है?"
          },
          options: [
            { en: "The sum of the two opposite interior angles", hi: "दोनों दूरस्थ अंतःकोणों के योग" },
            { en: "The adjacent interior angle", hi: "आसन्न अंतःकोण के" },
            { en: "The sum of all three angles", hi: "तीनों कोणों के योग" },
            { en: "Always 90°", hi: "सदैव 90° के" }
          ],
          correctAnswer: { en: "The sum of the two opposite interior angles", hi: "दोनों दूरस्थ अंतःकोणों के योग" },
          explanation: {
            en: "An exterior angle equals the sum of the two remote interior angles.",
            hi: "बहिष्कोण दोनों दूरस्थ अंतःकोणों के योग के बराबर होता है।"
          }
        },
        {
          id: "maths-class7-ch6-031",
          question: {
            en: "Two interior angles of a triangle are 60° and 70°. What is the exterior angle at the third vertex?",
            hi: "किसी त्रिभुज के दो अंतःकोण 60° और 70° हैं। तीसरे कोण पर बना बहिष्कोण क्या होगा?"
          },
          options: [
            "130°",
            "50°",
            "110°",
            "120°"
          ],
          correctAnswer: "130°",
          explanation: {
            en: "Exterior angle = 60° + 70° = 130°.",
            hi: "बहिष्कोण = 60° + 70° = 130°।"
          }
        },
        {
          id: "maths-class7-ch6-032",
          question: {
            en: "An exterior angle of a triangle is 110° and one remote interior angle is 50°. What is the other?",
            hi: "किसी त्रिभुज का बहिष्कोण 110° है और एक दूरस्थ अंतःकोण 50° है। दूसरा दूरस्थ अंतःकोण क्या है?"
          },
          options: [
            "60°",
            "70°",
            "50°",
            "130°"
          ],
          correctAnswer: "60°",
          explanation: {
            en: "110° - 50° = 60°.",
            hi: "110° - 50° = 60°।"
          }
        },
        {
          id: "maths-class7-ch6-033",
          question: {
            en: "An exterior angle and its adjacent interior angle of a triangle form what?",
            hi: "त्रिभुज का बहिष्कोण और उसका आसन्न अंतःकोण मिलकर क्या बनाते हैं?"
          },
          options: [
            { en: "A linear pair, summing to 180°", hi: "रैखिक युग्म, योग 180°" },
            { en: "Complementary angles, summing to 90°", hi: "पूरक कोण, योग 90°" },
            { en: "Equal angles", hi: "बराबर कोण" },
            { en: "A complete angle, summing to 360°", hi: "संपूर्ण कोण, योग 360°" }
          ],
          correctAnswer: { en: "A linear pair, summing to 180°", hi: "रैखिक युग्म, योग 180°" },
          explanation: {
            en: "They lie on a straight line, so they add to 180°.",
            hi: "वे एक सरल रेखा पर होते हैं, अतः उनका योग 180° होता है।"
          }
        },
        {
          id: "maths-class7-ch6-034",
          question: {
            en: "The angles of a triangle are in the ratio 1 : 2 : 3. What is the largest angle?",
            hi: "किसी त्रिभुज के कोणों का अनुपात 1 : 2 : 3 है। सबसे बड़ा कोण क्या है?"
          },
          options: [
            "90°",
            "60°",
            "120°",
            "80°"
          ],
          correctAnswer: "90°",
          explanation: {
            en: "The parts total 6; 180° ÷ 6 = 30°, so the largest is 3 × 30° = 90°.",
            hi: "1 + 2 + 3 = 6 भाग; 180° ÷ 6 = 30°, अतः सबसे बड़ा कोण 3 × 30° = 90°।"
          }
        },
        {
          id: "maths-class7-ch6-035",
          question: {
            en: "The angles of a triangle are in the ratio 1 : 2 : 3. What is the smallest angle?",
            hi: "किसी त्रिभुज के कोणों का अनुपात 1 : 2 : 3 है। सबसे छोटा कोण क्या है?"
          },
          options: [
            "30°",
            "60°",
            "45°",
            "20°"
          ],
          correctAnswer: "30°",
          explanation: {
            en: "180° ÷ 6 = 30°, so the smallest angle is 30°.",
            hi: "180° ÷ 6 = 30°, अतः सबसे छोटा कोण 30° है।"
          }
        },
        {
          id: "maths-class7-ch6-036",
          question: {
            en: "What is the line segment from a vertex to the midpoint of the opposite side called?",
            hi: "शीर्ष से सम्मुख भुजा के मध्य बिंदु तक खींचे गए रेखाखंड को क्या कहते हैं?"
          },
          options: [
            { en: "A median", hi: "माध्यिका" },
            { en: "An altitude", hi: "शीर्षलंब" },
            { en: "The hypotenuse", hi: "कर्ण" },
            { en: "The base", hi: "आधार" }
          ],
          correctAnswer: { en: "A median", hi: "माध्यिका" },
          explanation: {
            en: "A segment from a vertex to the midpoint of the opposite side is a median.",
            hi: "शीर्ष से सम्मुख भुजा के मध्य बिंदु तक की रेखा माध्यिका कहलाती है।"
          }
        },
        {
          id: "maths-class7-ch6-037",
          question: {
            en: "What is the perpendicular drawn from a vertex to the opposite side called?",
            hi: "शीर्ष से सम्मुख भुजा पर खींचे गए लंब को क्या कहते हैं?"
          },
          options: [
            { en: "An altitude", hi: "शीर्षलंब" },
            { en: "A median", hi: "माध्यिका" },
            { en: "A radius", hi: "त्रिज्या" },
            { en: "A transversal", hi: "तिर्यक रेखा" }
          ],
          correctAnswer: { en: "An altitude", hi: "शीर्षलंब" },
          explanation: {
            en: "The perpendicular from a vertex to the opposite side is the altitude.",
            hi: "शीर्ष से सम्मुख भुजा पर लंब को शीर्षलंब (ऊँचाई) कहते हैं।"
          }
        },
        {
          id: "maths-class7-ch6-038",
          question: {
            en: "How many medians does a triangle have?",
            hi: "त्रिभुज में कितनी माध्यिकाएँ होती हैं?"
          },
          options: [
            "3",
            "1",
            "2",
            "6"
          ],
          correctAnswer: "3",
          explanation: {
            en: "One from each vertex, so three medians in all.",
            hi: "प्रत्येक शीर्ष से एक, अर्थात कुल तीन माध्यिकाएँ होती हैं।"
          }
        },
        {
          id: "maths-class7-ch6-039",
          question: {
            en: "How many altitudes does a triangle have?",
            hi: "त्रिभुज में कितने शीर्षलंब होते हैं?"
          },
          options: [
            "3",
            "1",
            "2",
            "4"
          ],
          correctAnswer: "3",
          explanation: {
            en: "One from each vertex, so three altitudes in all.",
            hi: "प्रत्येक शीर्ष से एक, अर्थात कुल तीन शीर्षलंब होते हैं।"
          }
        },
        {
          id: "maths-class7-ch6-040",
          question: {
            en: "How is the perimeter of a triangle found?",
            hi: "त्रिभुज की परिमाप कैसे निकाली जाती है?"
          },
          options: [
            { en: "By adding all three sides", hi: "तीनों भुजाओं को जोड़कर" },
            { en: "By multiplying the sides", hi: "भुजाओं को गुणा करके" },
            { en: "By base × height", hi: "आधार × ऊँचाई से" },
            { en: "By base × height ÷ 2", hi: "आधार × ऊँचाई ÷ 2 से" }
          ],
          correctAnswer: { en: "By adding all three sides", hi: "तीनों भुजाओं को जोड़कर" },
          explanation: {
            en: "Perimeter is the sum of the three sides.",
            hi: "परिमाप = तीनों भुजाओं का योग।"
          }
        },
        {
          id: "maths-class7-ch6-041",
          question: {
            en: "What is the perimeter of a triangle with sides 5 cm, 6 cm and 7 cm?",
            hi: "जिस त्रिभुज की भुजाएँ 5 सेमी, 6 सेमी और 7 सेमी हैं, उसकी परिमाप क्या है?"
          },
          options: [
            { en: "18 cm", hi: "18 सेमी" },
            { en: "210 cm", hi: "210 सेमी" },
            { en: "17 cm", hi: "17 सेमी" },
            { en: "20 cm", hi: "20 सेमी" }
          ],
          correctAnswer: { en: "18 cm", hi: "18 सेमी" },
          explanation: {
            en: "5 + 6 + 7 = 18 cm.",
            hi: "5 + 6 + 7 = 18 सेमी।"
          }
        },
        {
          id: "maths-class7-ch6-042",
          question: {
            en: "An equilateral triangle has side 9 cm. What is its perimeter?",
            hi: "समबाहु त्रिभुज की भुजा 9 सेमी है। उसकी परिमाप क्या है?"
          },
          options: [
            { en: "27 cm", hi: "27 सेमी" },
            { en: "18 cm", hi: "18 सेमी" },
            { en: "81 cm", hi: "81 सेमी" },
            { en: "36 cm", hi: "36 सेमी" }
          ],
          correctAnswer: { en: "27 cm", hi: "27 सेमी" },
          explanation: {
            en: "3 × 9 = 27 cm.",
            hi: "3 × 9 = 27 सेमी।"
          }
        },
        {
          id: "maths-class7-ch6-043",
          question: {
            en: "Which formula gives the area of a triangle?",
            hi: "त्रिभुज का क्षेत्रफल किस सूत्र से निकाला जाता है?"
          },
          options: [
            { en: "½ × base × height", hi: "½ × आधार × ऊँचाई" },
            { en: "base × height", hi: "आधार × ऊँचाई" },
            { en: "the sum of the sides", hi: "भुजाओं का योग" },
            { en: "side × side", hi: "भुजा × भुजा" }
          ],
          correctAnswer: { en: "½ × base × height", hi: "½ × आधार × ऊँचाई" },
          explanation: {
            en: "Area of a triangle = ½ × base × corresponding height.",
            hi: "त्रिभुज का क्षेत्रफल = ½ × आधार × संगत ऊँचाई।"
          }
        },
        {
          id: "maths-class7-ch6-044",
          question: {
            en: "A triangle has base 10 cm and height 6 cm. What is its area?",
            hi: "जिस त्रिभुज का आधार 10 सेमी और ऊँचाई 6 सेमी है, उसका क्षेत्रफल क्या है?"
          },
          options: [
            { en: "30 sq cm", hi: "30 वर्ग सेमी" },
            { en: "60 sq cm", hi: "60 वर्ग सेमी" },
            { en: "16 sq cm", hi: "16 वर्ग सेमी" },
            { en: "15 sq cm", hi: "15 वर्ग सेमी" }
          ],
          correctAnswer: { en: "30 sq cm", hi: "30 वर्ग सेमी" },
          explanation: {
            en: "½ × 10 × 6 = 30 sq cm.",
            hi: "½ × 10 × 6 = 30 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch6-045",
          question: {
            en: "A triangle has base 8 cm and height 5 cm. What is its area?",
            hi: "जिस त्रिभुज का आधार 8 सेमी और ऊँचाई 5 सेमी है, उसका क्षेत्रफल क्या है?"
          },
          options: [
            { en: "20 sq cm", hi: "20 वर्ग सेमी" },
            { en: "40 sq cm", hi: "40 वर्ग सेमी" },
            { en: "13 sq cm", hi: "13 वर्ग सेमी" },
            { en: "26 sq cm", hi: "26 वर्ग सेमी" }
          ],
          correctAnswer: { en: "20 sq cm", hi: "20 वर्ग सेमी" },
          explanation: {
            en: "½ × 8 × 5 = 20 sq cm.",
            hi: "½ × 8 × 5 = 20 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch6-046",
          question: {
            en: "In a right triangle, which sides can serve as base and height?",
            hi: "समकोण त्रिभुज में क्षेत्रफल निकालने के लिए किन्हें आधार और ऊँचाई माना जा सकता है?"
          },
          options: [
            { en: "The two sides forming the right angle", hi: "समकोण बनाने वाली दोनों भुजाएँ" },
            { en: "The hypotenuse and the base", hi: "कर्ण और आधार" },
            { en: "The hypotenuse and the perpendicular", hi: "कर्ण और लंब" },
            { en: "All three sides", hi: "तीनों भुजाएँ" }
          ],
          correctAnswer: { en: "The two sides forming the right angle", hi: "समकोण बनाने वाली दोनों भुजाएँ" },
          explanation: {
            en: "The two legs are perpendicular to each other, so they act as base and height.",
            hi: "समकोण बनाने वाली दोनों भुजाएँ परस्पर लंब हैं, अतः वे आधार और ऊँचाई का काम करती हैं।"
          }
        },
        {
          id: "maths-class7-ch6-047",
          question: {
            en: "A right triangle has legs 6 cm and 8 cm. What is its area?",
            hi: "जिस समकोण त्रिभुज की भुजाएँ 6 सेमी और 8 सेमी हैं, उसका क्षेत्रफल क्या है?"
          },
          options: [
            { en: "24 sq cm", hi: "24 वर्ग सेमी" },
            { en: "48 sq cm", hi: "48 वर्ग सेमी" },
            { en: "14 sq cm", hi: "14 वर्ग सेमी" },
            { en: "30 sq cm", hi: "30 वर्ग सेमी" }
          ],
          correctAnswer: { en: "24 sq cm", hi: "24 वर्ग सेमी" },
          explanation: {
            en: "½ × 6 × 8 = 24 sq cm.",
            hi: "½ × 6 × 8 = 24 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch6-048",
          question: {
            en: "In a triangle, the longest side lies opposite which angle?",
            hi: "त्रिभुज में सबसे बड़ी भुजा किस कोण के सामने होती है?"
          },
          options: [
            { en: "The largest angle", hi: "सबसे बड़े कोण के" },
            { en: "The smallest angle", hi: "सबसे छोटे कोण के" },
            { en: "Only the right angle", hi: "समकोण के ही" },
            { en: "Any angle", hi: "किसी भी कोण के" }
          ],
          correctAnswer: { en: "The largest angle", hi: "सबसे बड़े कोण के" },
          explanation: {
            en: "A larger side always faces a larger angle.",
            hi: "बड़ी भुजा के सामने बड़ा कोण होता है और छोटी भुजा के सामने छोटा।"
          }
        },
        {
          id: "maths-class7-ch6-049",
          question: {
            en: "What does it mean for two triangles to be congruent?",
            hi: "दो त्रिभुज सर्वांगसम होने का क्या अर्थ है?"
          },
          options: [
            { en: "They have exactly the same shape and size", hi: "उनका आकार और माप बिल्कुल समान हों" },
            { en: "They have the same shape only", hi: "उनका केवल आकार समान हो" },
            { en: "They have different areas", hi: "उनका क्षेत्रफल अलग हो" },
            { en: "They share one equal side", hi: "उनकी एक भुजा समान हो" }
          ],
          correctAnswer: { en: "They have exactly the same shape and size", hi: "उनका आकार और माप बिल्कुल समान हों" },
          explanation: {
            en: "Congruent triangles cover each other exactly.",
            hi: "सर्वांगसम त्रिभुज एक-दूसरे पर पूरी तरह ढक जाते हैं।"
          }
        },
        {
          id: "maths-class7-ch6-050",
          question: {
            en: "What is the sum of the four angles of a quadrilateral?",
            hi: "चतुर्भुज के चारों कोणों का योग कितना होता है?"
          },
          options: [
            "360°",
            "180°",
            "270°",
            "540°"
          ],
          correctAnswer: "360°",
          explanation: {
            en: "A quadrilateral splits into two triangles, so 2 × 180° = 360°.",
            hi: "चतुर्भुज को दो त्रिभुजों में बाँटा जा सकता है, अतः 2 × 180° = 360°।"
          }
        }
          ]
        },
        {
          id: "comparing-quantities",
          name: {
            en: "Chapter 7 · Comparing Quantities",
            hi: "अध्याय 7 · राशियों की तुलना"
          },
          questions: [
        {
          id: "maths-class7-ch7-001",
          question: {
            en: "What do you get when two quantities are compared by division?",
            hi: "दो राशियों की तुलना भाग द्वारा करने पर क्या मिलता है?"
          },
          options: [
            { en: "A ratio", hi: "अनुपात" },
            { en: "A sum", hi: "योगफल" },
            { en: "A difference", hi: "अंतर" },
            { en: "A product", hi: "गुणनफल" }
          ],
          correctAnswer: { en: "A ratio", hi: "अनुपात" },
          explanation: {
            en: "Comparison by division gives a ratio, such as 4 : 5.",
            hi: "भाग द्वारा तुलना करने पर अनुपात मिलता है, जैसे 4 : 5।"
          }
        },
        {
          id: "maths-class7-ch7-002",
          question: {
            en: "What is the simplest form of the ratio 4 : 6?",
            hi: "अनुपात 4 : 6 का सरलतम रूप क्या है?"
          },
          options: [
            "2 : 3",
            "4 : 6",
            "3 : 2",
            "1 : 2"
          ],
          correctAnswer: "2 : 3",
          explanation: {
            en: "Dividing both terms by 2 gives 2 : 3.",
            hi: "दोनों पदों को 2 से भाग देने पर 2 : 3 मिलता है।"
          }
        },
        {
          id: "maths-class7-ch7-003",
          question: {
            en: "What is the simplest form of the ratio 15 : 25?",
            hi: "अनुपात 15 : 25 का सरलतम रूप क्या है?"
          },
          options: [
            "3 : 5",
            "5 : 3",
            "15 : 25",
            "1 : 5"
          ],
          correctAnswer: "3 : 5",
          explanation: {
            en: "Dividing both by 5 gives 3 : 5.",
            hi: "दोनों को 5 से भाग देने पर 3 : 5 मिलता है।"
          }
        },
        {
          id: "maths-class7-ch7-004",
          question: {
            en: "Does a ratio have any unit?",
            hi: "अनुपात का कोई मात्रक होता है या नहीं?"
          },
          options: [
            { en: "No, it is unit-free", hi: "नहीं, यह मात्रकरहित होता है" },
            { en: "Yes, always metres", hi: "हाँ, सदैव मीटर" },
            { en: "Yes, always rupees", hi: "हाँ, सदैव रुपये" },
            { en: "Yes, always kilograms", hi: "हाँ, सदैव किलोग्राम" }
          ],
          correctAnswer: { en: "No, it is unit-free", hi: "नहीं, यह मात्रकरहित होता है" },
          explanation: {
            en: "Units cancel out in a ratio, so it is a pure number.",
            hi: "अनुपात में मात्रक कट जाते हैं, इसलिए यह केवल एक संख्या होती है।"
          }
        },
        {
          id: "maths-class7-ch7-005",
          question: {
            en: "What is it called when two ratios are equal?",
            hi: "यदि दो अनुपात बराबर हों, तो उसे क्या कहते हैं?"
          },
          options: [
            { en: "A proportion", hi: "समानुपात" },
            { en: "A percentage", hi: "प्रतिशत" },
            { en: "A profit", hi: "लाभ" },
            { en: "An interest", hi: "ब्याज" }
          ],
          correctAnswer: { en: "A proportion", hi: "समानुपात" },
          explanation: {
            en: "For example 2 : 3 = 4 : 6 is a proportion.",
            hi: "जैसे 2 : 3 = 4 : 6, यह समानुपात है।"
          }
        },
        {
          id: "maths-class7-ch7-006",
          question: {
            en: "Are 2 : 3 and 8 : 12 in proportion?",
            hi: "क्या 2 : 3 और 8 : 12 समानुपात में हैं?"
          },
          options: [
            { en: "Yes, both equal 2/3", hi: "हाँ, दोनों का मान 2/3 है" },
            { en: "No", hi: "नहीं" },
            { en: "Only the first is correct", hi: "केवल पहला सही है" },
            { en: "It cannot be decided", hi: "कहा नहीं जा सकता" }
          ],
          correctAnswer: { en: "Yes, both equal 2/3", hi: "हाँ, दोनों का मान 2/3 है" },
          explanation: {
            en: "8 : 12 simplifies to 2 : 3, so they are in proportion.",
            hi: "8 : 12 को सरल करने पर 2 : 3 मिलता है, अतः दोनों समानुपात में हैं।"
          }
        },
        {
          id: "maths-class7-ch7-007",
          question: {
            en: "Dividing 600 rupees in the ratio 1 : 2, what is the smaller share?",
            hi: "600 रुपये को 1 : 2 के अनुपात में बाँटने पर छोटा भाग क्या होगा?"
          },
          options: [
            "200",
            "300",
            "400",
            "150"
          ],
          correctAnswer: "200",
          explanation: {
            en: "Total parts 1 + 2 = 3; 600 ÷ 3 = 200, so the smaller share is 200 rupees.",
            hi: "कुल भाग 1 + 2 = 3; 600 ÷ 3 = 200, अतः छोटा भाग 200 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-008",
          question: {
            en: "Dividing 600 rupees in the ratio 1 : 2, what is the larger share?",
            hi: "600 रुपये को 1 : 2 के अनुपात में बाँटने पर बड़ा भाग क्या होगा?"
          },
          options: [
            "400",
            "200",
            "300",
            "450"
          ],
          correctAnswer: "400",
          explanation: {
            en: "One part is 200, so the larger share is 2 × 200 = 400 rupees.",
            hi: "एक भाग 200 रुपये, अतः बड़ा भाग 2 × 200 = 400 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-009",
          question: {
            en: "What does 'per cent' mean?",
            hi: "'प्रतिशत' का क्या अर्थ है?"
          },
          options: [
            { en: "Per hundred", hi: "प्रति सौ" },
            { en: "Per ten", hi: "प्रति दस" },
            { en: "Per thousand", hi: "प्रति हजार" },
            { en: "Per one", hi: "प्रति एक" }
          ],
          correctAnswer: { en: "Per hundred", hi: "प्रति सौ" },
          explanation: {
            en: "Per cent means out of a hundred, written with the sign %.",
            hi: "प्रतिशत का अर्थ है सौ में से कितने, इसका चिह्न % है।"
          }
        },
        {
          id: "maths-class7-ch7-010",
          question: {
            en: "Write 25% as a fraction in simplest form.",
            hi: "25% को भिन्न में लिखिए।"
          },
          options: [
            "1/4",
            "1/25",
            "25/10",
            "4"
          ],
          correctAnswer: "1/4",
          explanation: {
            en: "25% = 25/100 = 1/4.",
            hi: "25% = 25/100 = 1/4।"
          }
        },
        {
          id: "maths-class7-ch7-011",
          question: {
            en: "Write 50% as a fraction.",
            hi: "50% को भिन्न में लिखिए।"
          },
          options: [
            "1/2",
            "1/5",
            "5",
            "2"
          ],
          correctAnswer: "1/2",
          explanation: {
            en: "50% = 50/100 = 1/2.",
            hi: "50% = 50/100 = 1/2।"
          }
        },
        {
          id: "maths-class7-ch7-012",
          question: {
            en: "Convert 1/5 into a percentage.",
            hi: "1/5 को प्रतिशत में बदलिए।"
          },
          options: [
            "20%",
            "15%",
            "25%",
            "5%"
          ],
          correctAnswer: "20%",
          explanation: {
            en: "(1/5) × 100 = 20%.",
            hi: "(1/5) × 100 = 20%।"
          }
        },
        {
          id: "maths-class7-ch7-013",
          question: {
            en: "Convert 3/4 into a percentage.",
            hi: "3/4 को प्रतिशत में बदलिए।"
          },
          options: [
            "75%",
            "34%",
            "43%",
            "60%"
          ],
          correctAnswer: "75%",
          explanation: {
            en: "(3/4) × 100 = 75%.",
            hi: "(3/4) × 100 = 75%।"
          }
        },
        {
          id: "maths-class7-ch7-014",
          question: {
            en: "Convert 0.35 into a percentage.",
            hi: "0.35 को प्रतिशत में बदलिए।"
          },
          options: [
            "35%",
            "3.5%",
            "350%",
            "0.35%"
          ],
          correctAnswer: "35%",
          explanation: {
            en: "Multiplying by 100 gives 0.35 × 100 = 35%.",
            hi: "दशमलव को 100 से गुणा करने पर 0.35 × 100 = 35%।"
          }
        },
        {
          id: "maths-class7-ch7-015",
          question: {
            en: "Write 40% as a decimal.",
            hi: "40% को दशमलव में लिखिए।"
          },
          options: [
            "0.4",
            "4.0",
            "0.04",
            "40.0"
          ],
          correctAnswer: "0.4",
          explanation: {
            en: "40% = 40/100 = 0.4.",
            hi: "40% = 40/100 = 0.4।"
          }
        },
        {
          id: "maths-class7-ch7-016",
          question: {
            en: "What is 10% of 200?",
            hi: "200 का 10% कितना है?"
          },
          options: [
            "20",
            "10",
            "200",
            "2"
          ],
          correctAnswer: "20",
          explanation: {
            en: "200 × 10/100 = 20.",
            hi: "200 × 10/100 = 20।"
          }
        },
        {
          id: "maths-class7-ch7-017",
          question: {
            en: "What is 20% of 500?",
            hi: "500 का 20% कितना है?"
          },
          options: [
            "100",
            "50",
            "20",
            "250"
          ],
          correctAnswer: "100",
          explanation: {
            en: "500 × 20/100 = 100.",
            hi: "500 × 20/100 = 100।"
          }
        },
        {
          id: "maths-class7-ch7-018",
          question: {
            en: "What is 25% of 80?",
            hi: "80 का 25% कितना है?"
          },
          options: [
            "20",
            "25",
            "40",
            "16"
          ],
          correctAnswer: "20",
          explanation: {
            en: "80 × 25/100 = 20.",
            hi: "80 × 25/100 = 20।"
          }
        },
        {
          id: "maths-class7-ch7-019",
          question: {
            en: "What is 50% of 250?",
            hi: "250 का 50% कितना है?"
          },
          options: [
            "125",
            "50",
            "150",
            "100"
          ],
          correctAnswer: "125",
          explanation: {
            en: "Half of 250 is 125.",
            hi: "250 का आधा 125 है।"
          }
        },
        {
          id: "maths-class7-ch7-020",
          question: {
            en: "What is 100% of 60?",
            hi: "60 का 100% कितना है?"
          },
          options: [
            "60",
            "600",
            "6",
            "100"
          ],
          correctAnswer: "60",
          explanation: {
            en: "100% means the whole quantity, so 60.",
            hi: "100% का अर्थ पूरी राशि, अतः 60।"
          }
        },
        {
          id: "maths-class7-ch7-021",
          question: {
            en: "A class has 40 students and 25% are girls. How many girls are there?",
            hi: "किसी कक्षा में 40 विद्यार्थी हैं और 25% लड़कियाँ हैं। लड़कियों की संख्या क्या है?"
          },
          options: [
            "10",
            "25",
            "15",
            "20"
          ],
          correctAnswer: "10",
          explanation: {
            en: "40 × 25/100 = 10 girls.",
            hi: "40 × 25/100 = 10 लड़कियाँ।"
          }
        },
        {
          id: "maths-class7-ch7-022",
          question: {
            en: "If a student scores 150 out of 200, what is the percentage?",
            hi: "यदि किसी परीक्षा में 200 में से 150 अंक मिले, तो प्रतिशत क्या है?"
          },
          options: [
            "75%",
            "50%",
            "150%",
            "65%"
          ],
          correctAnswer: "75%",
          explanation: {
            en: "(150 ÷ 200) × 100 = 75%.",
            hi: "(150 ÷ 200) × 100 = 75%।"
          }
        },
        {
          id: "maths-class7-ch7-023",
          question: {
            en: "An item is bought for 100 rupees and sold for 120 rupees. What does this show?",
            hi: "किसी वस्तु का क्रय मूल्य 100 रुपये और विक्रय मूल्य 120 रुपये है। यह क्या दर्शाता है?"
          },
          options: [
            { en: "A profit of 20 rupees", hi: "20 रुपये का लाभ" },
            { en: "A loss of 20 rupees", hi: "20 रुपये की हानि" },
            { en: "Neither profit nor loss", hi: "न लाभ न हानि" },
            { en: "A profit of 120 rupees", hi: "120 रुपये का लाभ" }
          ],
          correctAnswer: { en: "A profit of 20 rupees", hi: "20 रुपये का लाभ" },
          explanation: {
            en: "Selling price exceeds cost price, so profit = 120 - 100 = 20 rupees.",
            hi: "विक्रय मूल्य अधिक होने पर लाभ होता है: 120 - 100 = 20 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-024",
          question: {
            en: "When does a profit occur?",
            hi: "लाभ कब होता है?"
          },
          options: [
            { en: "When the selling price is more than the cost price", hi: "जब विक्रय मूल्य क्रय मूल्य से अधिक हो" },
            { en: "When the cost price is more", hi: "जब क्रय मूल्य अधिक हो" },
            { en: "When both are equal", hi: "जब दोनों बराबर हों" },
            { en: "When the item is new", hi: "जब वस्तु नई हो" }
          ],
          correctAnswer: { en: "When the selling price is more than the cost price", hi: "जब विक्रय मूल्य क्रय मूल्य से अधिक हो" },
          explanation: {
            en: "Profit happens when selling price is greater than cost price.",
            hi: "विक्रय मूल्य > क्रय मूल्य होने पर लाभ होता है।"
          }
        },
        {
          id: "maths-class7-ch7-025",
          question: {
            en: "When does a loss occur?",
            hi: "हानि कब होती है?"
          },
          options: [
            { en: "When the cost price is more than the selling price", hi: "जब क्रय मूल्य विक्रय मूल्य से अधिक हो" },
            { en: "When the selling price is more", hi: "जब विक्रय मूल्य अधिक हो" },
            { en: "When both are equal", hi: "जब दोनों बराबर हों" },
            { en: "When the item is old", hi: "जब वस्तु पुरानी हो" }
          ],
          correctAnswer: { en: "When the cost price is more than the selling price", hi: "जब क्रय मूल्य विक्रय मूल्य से अधिक हो" },
          explanation: {
            en: "Loss happens when cost price is greater than selling price.",
            hi: "क्रय मूल्य > विक्रय मूल्य होने पर हानि होती है।"
          }
        },
        {
          id: "maths-class7-ch7-026",
          question: {
            en: "On what is profit per cent calculated?",
            hi: "लाभ प्रतिशत किस पर निकाला जाता है?"
          },
          options: [
            { en: "On the cost price", hi: "क्रय मूल्य पर" },
            { en: "On the selling price", hi: "विक्रय मूल्य पर" },
            { en: "On the profit", hi: "लाभ पर" },
            { en: "On anything", hi: "किसी पर भी" }
          ],
          correctAnswer: { en: "On the cost price", hi: "क्रय मूल्य पर" },
          explanation: {
            en: "Profit per cent = (profit ÷ cost price) × 100.",
            hi: "लाभ प्रतिशत = (लाभ ÷ क्रय मूल्य) × 100।"
          }
        },
        {
          id: "maths-class7-ch7-027",
          question: {
            en: "Cost price is 200 rupees and profit is 50 rupees. What is the profit per cent?",
            hi: "क्रय मूल्य 200 रुपये और लाभ 50 रुपये है। लाभ प्रतिशत क्या है?"
          },
          options: [
            "25%",
            "50%",
            "20%",
            "40%"
          ],
          correctAnswer: "25%",
          explanation: {
            en: "(50 ÷ 200) × 100 = 25%.",
            hi: "(50 ÷ 200) × 100 = 25%।"
          }
        },
        {
          id: "maths-class7-ch7-028",
          question: {
            en: "Cost price 400 rupees, selling price 500 rupees. What is the profit per cent?",
            hi: "क्रय मूल्य 400 रुपये और विक्रय मूल्य 500 रुपये है। लाभ प्रतिशत क्या है?"
          },
          options: [
            "25%",
            "20%",
            "100%",
            "10%"
          ],
          correctAnswer: "25%",
          explanation: {
            en: "Profit = 100; (100 ÷ 400) × 100 = 25%.",
            hi: "लाभ = 100 रुपये; (100 ÷ 400) × 100 = 25%।"
          }
        },
        {
          id: "maths-class7-ch7-029",
          question: {
            en: "Cost price 500 rupees, selling price 450 rupees. What is the loss per cent?",
            hi: "क्रय मूल्य 500 रुपये और विक्रय मूल्य 450 रुपये है। हानि प्रतिशत क्या है?"
          },
          options: [
            "10%",
            "50%",
            "5%",
            "9%"
          ],
          correctAnswer: "10%",
          explanation: {
            en: "Loss = 50; (50 ÷ 500) × 100 = 10%.",
            hi: "हानि = 50 रुपये; (50 ÷ 500) × 100 = 10%।"
          }
        },
        {
          id: "maths-class7-ch7-030",
          question: {
            en: "Cost price is 250 rupees with 20% profit. What is the selling price?",
            hi: "क्रय मूल्य 250 रुपये है और 20% लाभ हुआ। विक्रय मूल्य क्या होगा?"
          },
          options: [
            "300",
            "270",
            "290",
            "350"
          ],
          correctAnswer: "300",
          explanation: {
            en: "Profit = 250 × 20/100 = 50; SP = 250 + 50 = 300 rupees.",
            hi: "लाभ = 250 × 20/100 = 50; विक्रय मूल्य = 250 + 50 = 300 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-031",
          question: {
            en: "Cost price is 600 rupees with 10% loss. What is the selling price?",
            hi: "क्रय मूल्य 600 रुपये है और 10% हानि हुई। विक्रय मूल्य क्या होगा?"
          },
          options: [
            "540",
            "560",
            "660",
            "590"
          ],
          correctAnswer: "540",
          explanation: {
            en: "Loss = 60; SP = 600 - 60 = 540 rupees.",
            hi: "हानि = 60 रुपये; विक्रय मूल्य = 600 - 60 = 540 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-032",
          question: {
            en: "What is the principal?",
            hi: "मूलधन किसे कहते हैं?"
          },
          options: [
            { en: "The original sum borrowed or deposited", hi: "उधार ली या जमा की गई मूल राशि" },
            { en: "The interest amount", hi: "ब्याज की राशि" },
            { en: "The total amount", hi: "कुल मिश्रधन" },
            { en: "The rate of interest", hi: "ब्याज की दर" }
          ],
          correctAnswer: { en: "The original sum borrowed or deposited", hi: "उधार ली या जमा की गई मूल राशि" },
          explanation: {
            en: "The original borrowed sum is the principal.",
            hi: "जो मूल राशि उधार ली जाती है, वह मूलधन कहलाती है।"
          }
        },
        {
          id: "maths-class7-ch7-033",
          question: {
            en: "What is the formula for simple interest?",
            hi: "साधारण ब्याज का सूत्र क्या है?"
          },
          options: [
            { en: "(Principal × Rate × Time) ÷ 100", hi: "(मूलधन × दर × समय) ÷ 100" },
            { en: "(Principal + Rate + Time) ÷ 100", hi: "(मूलधन + दर + समय) ÷ 100" },
            { en: "Principal × Rate × Time", hi: "मूलधन × दर × समय" },
            { en: "(Principal × Rate) ÷ Time", hi: "(मूलधन × दर) ÷ समय" }
          ],
          correctAnswer: { en: "(Principal × Rate × Time) ÷ 100", hi: "(मूलधन × दर × समय) ÷ 100" },
          explanation: {
            en: "Simple interest = (P × R × T) ÷ 100.",
            hi: "साधारण ब्याज = (P × R × T) ÷ 100।"
          }
        },
        {
          id: "maths-class7-ch7-034",
          question: {
            en: "What is the simple interest on 1000 rupees at 5% per annum for 1 year?",
            hi: "1000 रुपये पर 5% वार्षिक दर से 1 वर्ष का साधारण ब्याज क्या होगा?"
          },
          options: [
            "50",
            "500",
            "100",
            "5"
          ],
          correctAnswer: "50",
          explanation: {
            en: "(1000 × 5 × 1) ÷ 100 = 50 rupees.",
            hi: "(1000 × 5 × 1) ÷ 100 = 50 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-035",
          question: {
            en: "What is the simple interest on 2000 rupees at 10% per annum for 2 years?",
            hi: "2000 रुपये पर 10% वार्षिक दर से 2 वर्ष का साधारण ब्याज क्या होगा?"
          },
          options: [
            "400",
            "200",
            "440",
            "600"
          ],
          correctAnswer: "400",
          explanation: {
            en: "(2000 × 10 × 2) ÷ 100 = 400 rupees.",
            hi: "(2000 × 10 × 2) ÷ 100 = 400 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-036",
          question: {
            en: "What is the simple interest on 5000 rupees at 8% per annum for 1 year?",
            hi: "5000 रुपये पर 8% वार्षिक दर से 1 वर्ष का साधारण ब्याज क्या होगा?"
          },
          options: [
            "400",
            "500",
            "800",
            "40"
          ],
          correctAnswer: "400",
          explanation: {
            en: "(5000 × 8 × 1) ÷ 100 = 400 rupees.",
            hi: "(5000 × 8 × 1) ÷ 100 = 400 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-037",
          question: {
            en: "How is the amount (total) calculated?",
            hi: "मिश्रधन (कुल राशि) कैसे निकाला जाता है?"
          },
          options: [
            { en: "Principal + Interest", hi: "मूलधन + ब्याज" },
            { en: "Principal - Interest", hi: "मूलधन - ब्याज" },
            { en: "Principal × Interest", hi: "मूलधन × ब्याज" },
            { en: "Interest ÷ Principal", hi: "ब्याज ÷ मूलधन" }
          ],
          correctAnswer: { en: "Principal + Interest", hi: "मूलधन + ब्याज" },
          explanation: {
            en: "Amount = principal + interest.",
            hi: "मिश्रधन = मूलधन + ब्याज।"
          }
        },
        {
          id: "maths-class7-ch7-038",
          question: {
            en: "Interest for 1 year on 1000 rupees is 50 rupees. What is the amount?",
            hi: "1000 रुपये पर 1 वर्ष का ब्याज 50 रुपये है। मिश्रधन क्या होगा?"
          },
          options: [
            "1050",
            "950",
            "1500",
            "1005"
          ],
          correctAnswer: "1050",
          explanation: {
            en: "1000 + 50 = 1050 rupees.",
            hi: "1000 + 50 = 1050 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-039",
          question: {
            en: "An item costs 500 rupees with a 10% discount. How much is the discount?",
            hi: "किसी वस्तु की कीमत 500 रुपये है और उस पर 10% छूट है। छूट कितनी होगी?"
          },
          options: [
            "50",
            "10",
            "100",
            "450"
          ],
          correctAnswer: "50",
          explanation: {
            en: "500 × 10/100 = 50 rupees.",
            hi: "500 × 10/100 = 50 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-040",
          question: {
            en: "After a 10% discount on a 500-rupee item, what is the price?",
            hi: "500 रुपये की वस्तु पर 10% छूट के बाद कीमत क्या होगी?"
          },
          options: [
            "450",
            "490",
            "550",
            "400"
          ],
          correctAnswer: "450",
          explanation: {
            en: "500 - 50 = 450 rupees.",
            hi: "500 - 50 = 450 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-041",
          question: {
            en: "If 10% of a number is 25, what is the number?",
            hi: "किसी संख्या का 10% यदि 25 है, तो वह संख्या क्या है?"
          },
          options: [
            "250",
            "35",
            "2.5",
            "125"
          ],
          correctAnswer: "250",
          explanation: {
            en: "If 10% is 25, then 100% is 25 × 10 = 250.",
            hi: "10% = 25 है, अतः 100% = 25 × 10 = 250।"
          }
        },
        {
          id: "maths-class7-ch7-042",
          question: {
            en: "If 20% of a number is 40, what is the number?",
            hi: "किसी संख्या का 20% यदि 40 है, तो वह संख्या क्या है?"
          },
          options: [
            "200",
            "80",
            "60",
            "800"
          ],
          correctAnswer: "200",
          explanation: {
            en: "20% is 40, so 100% is 40 × 5 = 200.",
            hi: "20% = 40, अतः 100% = 40 × 5 = 200।"
          }
        },
        {
          id: "maths-class7-ch7-043",
          question: {
            en: "A class has 60% boys. What per cent are girls?",
            hi: "किसी कक्षा में 60% लड़के हैं। लड़कियों का प्रतिशत क्या है?"
          },
          options: [
            "40%",
            "60%",
            "50%",
            "30%"
          ],
          correctAnswer: "40%",
          explanation: {
            en: "100% - 60% = 40%.",
            hi: "100% - 60% = 40%।"
          }
        },
        {
          id: "maths-class7-ch7-044",
          question: {
            en: "After spending 25% of 120 rupees, how much is left?",
            hi: "120 रुपये में से 25% खर्च करने पर कितने रुपये बचेंगे?"
          },
          options: [
            "90",
            "30",
            "95",
            "80"
          ],
          correctAnswer: "90",
          explanation: {
            en: "Spent = 30; left = 120 - 30 = 90 rupees.",
            hi: "खर्च = 30 रुपये; शेष = 120 - 30 = 90 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-045",
          question: {
            en: "A price rose from 200 rupees to 250 rupees. What is the percentage increase?",
            hi: "किसी वस्तु का मूल्य 200 रुपये से बढ़कर 250 रुपये हो गया। वृद्धि प्रतिशत क्या है?"
          },
          options: [
            "25%",
            "50%",
            "20%",
            "30%"
          ],
          correctAnswer: "25%",
          explanation: {
            en: "Increase = 50; (50 ÷ 200) × 100 = 25%.",
            hi: "वृद्धि = 50 रुपये; (50 ÷ 200) × 100 = 25%।"
          }
        },
        {
          id: "maths-class7-ch7-046",
          question: {
            en: "A price fell from 400 rupees to 300 rupees. What is the percentage decrease?",
            hi: "किसी वस्तु का मूल्य 400 रुपये से घटकर 300 रुपये हो गया। कमी प्रतिशत क्या है?"
          },
          options: [
            "25%",
            "33%",
            "20%",
            "100%"
          ],
          correctAnswer: "25%",
          explanation: {
            en: "Decrease = 100; (100 ÷ 400) × 100 = 25%.",
            hi: "कमी = 100 रुपये; (100 ÷ 400) × 100 = 25%।"
          }
        },
        {
          id: "maths-class7-ch7-047",
          question: {
            en: "If 5 pens cost 60 rupees, what do 8 pens cost?",
            hi: "यदि 5 पेन की कीमत 60 रुपये है, तो 8 पेन की कीमत क्या होगी?"
          },
          options: [
            "96",
            "80",
            "108",
            "90"
          ],
          correctAnswer: "96",
          explanation: {
            en: "One pen costs 12; 8 × 12 = 96 rupees.",
            hi: "एक पेन 12 रुपये का; 8 × 12 = 96 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-048",
          question: {
            en: "If 3 kg of sugar costs 120 rupees, what does 1 kg cost?",
            hi: "यदि 3 किलो चीनी 120 रुपये की है, तो 1 किलो का मूल्य क्या है?"
          },
          options: [
            "40",
            "30",
            "60",
            "36"
          ],
          correctAnswer: "40",
          explanation: {
            en: "120 ÷ 3 = 40 rupees.",
            hi: "120 ÷ 3 = 40 रुपये।"
          }
        },
        {
          id: "maths-class7-ch7-049",
          question: {
            en: "In the ratio 2 : 5, if the first term is 8, what is the second term?",
            hi: "अनुपात 2 : 5 में यदि पहला पद 8 हो, तो दूसरा पद क्या होगा?"
          },
          options: [
            "20",
            "16",
            "10",
            "40"
          ],
          correctAnswer: "20",
          explanation: {
            en: "The first term is multiplied by 4, so 5 × 4 = 20.",
            hi: "2 को 8 करने के लिए 4 से गुणा किया, अतः 5 × 4 = 20।"
          }
        },
        {
          id: "maths-class7-ch7-050",
          question: {
            en: "What is 100% equal to?",
            hi: "100% किसके बराबर होता है?"
          },
          options: [
            { en: "The whole quantity", hi: "पूरी राशि" },
            { en: "Half the quantity", hi: "आधी राशि" },
            { en: "Zero", hi: "शून्य" },
            { en: "Twice the quantity", hi: "दुगुनी राशि" }
          ],
          correctAnswer: { en: "The whole quantity", hi: "पूरी राशि" },
          explanation: {
            en: "100% means the entire quantity, that is one whole.",
            hi: "100% का अर्थ है संपूर्ण राशि, अर्थात 1 पूरा।"
          }
        }
          ]
        },
        {
          id: "perimeter-and-area",
          name: {
            en: "Chapter 8 · Perimeter and Area",
            hi: "अध्याय 8 · परिमिति और क्षेत्रफल"
          },
          questions: [
        {
          id: "maths-class7-ch8-001",
          question: {
            en: "What is the total length of the boundary of a closed figure called?",
            hi: "किसी बंद आकृति की सीमा की कुल लंबाई को क्या कहते हैं?"
          },
          options: [
            { en: "The perimeter", hi: "परिमाप" },
            { en: "The area", hi: "क्षेत्रफल" },
            { en: "The volume", hi: "आयतन" },
            { en: "The radius", hi: "त्रिज्या" }
          ],
          correctAnswer: { en: "The perimeter", hi: "परिमाप" },
          explanation: {
            en: "The total boundary length is the perimeter.",
            hi: "सीमा की कुल लंबाई परिमाप कहलाती है।"
          }
        },
        {
          id: "maths-class7-ch8-002",
          question: {
            en: "What is the measure of the surface enclosed by a figure called?",
            hi: "किसी आकृति द्वारा घेरे गए तल के माप को क्या कहते हैं?"
          },
          options: [
            { en: "The area", hi: "क्षेत्रफल" },
            { en: "The perimeter", hi: "परिमाप" },
            { en: "The height", hi: "ऊँचाई" },
            { en: "The diameter", hi: "व्यास" }
          ],
          correctAnswer: { en: "The area", hi: "क्षेत्रफल" },
          explanation: {
            en: "The enclosed surface measure is the area.",
            hi: "घेरे गए तल का माप क्षेत्रफल कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch8-003",
          question: {
            en: "What kind of unit is used for area?",
            hi: "क्षेत्रफल का मात्रक कैसा होता है?"
          },
          options: [
            { en: "Square units", hi: "वर्ग मात्रक" },
            { en: "Linear units", hi: "रैखिक मात्रक" },
            { en: "Cubic units", hi: "घन मात्रक" },
            { en: "No unit", hi: "कोई मात्रक नहीं" }
          ],
          correctAnswer: { en: "Square units", hi: "वर्ग मात्रक" },
          explanation: {
            en: "Area is measured in square units such as square centimetres.",
            hi: "क्षेत्रफल वर्ग मात्रकों में मापा जाता है, जैसे वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-004",
          question: {
            en: "What kind of unit is used for perimeter?",
            hi: "परिमाप का मात्रक कैसा होता है?"
          },
          options: [
            { en: "Linear units", hi: "रैखिक मात्रक" },
            { en: "Square units", hi: "वर्ग मात्रक" },
            { en: "Cubic units", hi: "घन मात्रक" },
            { en: "No unit", hi: "कोई मात्रक नहीं" }
          ],
          correctAnswer: { en: "Linear units", hi: "रैखिक मात्रक" },
          explanation: {
            en: "Perimeter is a length, so it uses linear units like cm or m.",
            hi: "परिमाप लंबाई है, अतः सेमी, मीटर जैसे रैखिक मात्रकों में मापी जाती है।"
          }
        },
        {
          id: "maths-class7-ch8-005",
          question: {
            en: "What is the formula for the perimeter of a square?",
            hi: "वर्ग की परिमाप का सूत्र क्या है?"
          },
          options: [
            { en: "4 × side", hi: "4 × भुजा" },
            { en: "side × side", hi: "भुजा × भुजा" },
            { en: "2 × side", hi: "2 × भुजा" },
            { en: "side ÷ 4", hi: "भुजा ÷ 4" }
          ],
          correctAnswer: { en: "4 × side", hi: "4 × भुजा" },
          explanation: {
            en: "All four sides are equal, so perimeter = 4 × side.",
            hi: "वर्ग की चारों भुजाएँ बराबर होती हैं, अतः परिमाप = 4 × भुजा।"
          }
        },
        {
          id: "maths-class7-ch8-006",
          question: {
            en: "What is the formula for the area of a square?",
            hi: "वर्ग के क्षेत्रफल का सूत्र क्या है?"
          },
          options: [
            { en: "side × side", hi: "भुजा × भुजा" },
            { en: "4 × side", hi: "4 × भुजा" },
            { en: "2 × side", hi: "2 × भुजा" },
            { en: "side ÷ 2", hi: "भुजा ÷ 2" }
          ],
          correctAnswer: { en: "side × side", hi: "भुजा × भुजा" },
          explanation: {
            en: "Area of a square = side².",
            hi: "वर्ग का क्षेत्रफल = भुजा²।"
          }
        },
        {
          id: "maths-class7-ch8-007",
          question: {
            en: "A square has side 6 cm. What is its perimeter?",
            hi: "जिस वर्ग की भुजा 6 सेमी है, उसकी परिमाप क्या है?"
          },
          options: [
            { en: "24 cm", hi: "24 सेमी" },
            { en: "36 cm", hi: "36 सेमी" },
            { en: "12 cm", hi: "12 सेमी" },
            { en: "18 cm", hi: "18 सेमी" }
          ],
          correctAnswer: { en: "24 cm", hi: "24 सेमी" },
          explanation: {
            en: "4 × 6 = 24 cm.",
            hi: "4 × 6 = 24 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-008",
          question: {
            en: "A square has side 6 cm. What is its area?",
            hi: "जिस वर्ग की भुजा 6 सेमी है, उसका क्षेत्रफल क्या है?"
          },
          options: [
            { en: "36 sq cm", hi: "36 वर्ग सेमी" },
            { en: "24 sq cm", hi: "24 वर्ग सेमी" },
            { en: "12 sq cm", hi: "12 वर्ग सेमी" },
            { en: "18 sq cm", hi: "18 वर्ग सेमी" }
          ],
          correctAnswer: { en: "36 sq cm", hi: "36 वर्ग सेमी" },
          explanation: {
            en: "6 × 6 = 36 sq cm.",
            hi: "6 × 6 = 36 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-009",
          question: {
            en: "A square has perimeter 40 cm. What is its side?",
            hi: "जिस वर्ग की परिमाप 40 सेमी है, उसकी भुजा क्या है?"
          },
          options: [
            { en: "10 cm", hi: "10 सेमी" },
            { en: "20 cm", hi: "20 सेमी" },
            { en: "160 cm", hi: "160 सेमी" },
            { en: "4 cm", hi: "4 सेमी" }
          ],
          correctAnswer: { en: "10 cm", hi: "10 सेमी" },
          explanation: {
            en: "40 ÷ 4 = 10 cm.",
            hi: "40 ÷ 4 = 10 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-010",
          question: {
            en: "A square has area 49 sq cm. What is its side?",
            hi: "जिस वर्ग का क्षेत्रफल 49 वर्ग सेमी है, उसकी भुजा क्या है?"
          },
          options: [
            { en: "7 cm", hi: "7 सेमी" },
            { en: "49 cm", hi: "49 सेमी" },
            { en: "14 cm", hi: "14 सेमी" },
            { en: "24.5 cm", hi: "24.5 सेमी" }
          ],
          correctAnswer: { en: "7 cm", hi: "7 सेमी" },
          explanation: {
            en: "The square root of 49 is 7, so the side is 7 cm.",
            hi: "49 का वर्गमूल 7 है, अतः भुजा 7 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-011",
          question: {
            en: "What is the formula for the perimeter of a rectangle?",
            hi: "आयत की परिमाप का सूत्र क्या है?"
          },
          options: [
            { en: "2 × (length + breadth)", hi: "2 × (लंबाई + चौड़ाई)" },
            { en: "length × breadth", hi: "लंबाई × चौड़ाई" },
            { en: "length + breadth", hi: "लंबाई + चौड़ाई" },
            { en: "4 × length", hi: "4 × लंबाई" }
          ],
          correctAnswer: { en: "2 × (length + breadth)", hi: "2 × (लंबाई + चौड़ाई)" },
          explanation: {
            en: "Perimeter of a rectangle = 2 × (length + breadth).",
            hi: "आयत की परिमाप = 2 × (लंबाई + चौड़ाई)।"
          }
        },
        {
          id: "maths-class7-ch8-012",
          question: {
            en: "What is the formula for the area of a rectangle?",
            hi: "आयत के क्षेत्रफल का सूत्र क्या है?"
          },
          options: [
            { en: "length × breadth", hi: "लंबाई × चौड़ाई" },
            { en: "2 × (length + breadth)", hi: "2 × (लंबाई + चौड़ाई)" },
            { en: "length + breadth", hi: "लंबाई + चौड़ाई" },
            { en: "½ × length × breadth", hi: "½ × लंबाई × चौड़ाई" }
          ],
          correctAnswer: { en: "length × breadth", hi: "लंबाई × चौड़ाई" },
          explanation: {
            en: "Area of a rectangle = length × breadth.",
            hi: "आयत का क्षेत्रफल = लंबाई × चौड़ाई।"
          }
        },
        {
          id: "maths-class7-ch8-013",
          question: {
            en: "A rectangle is 8 cm by 5 cm. What is its perimeter?",
            hi: "जिस आयत की लंबाई 8 सेमी और चौड़ाई 5 सेमी है, उसकी परिमाप क्या है?"
          },
          options: [
            { en: "26 cm", hi: "26 सेमी" },
            { en: "40 cm", hi: "40 सेमी" },
            { en: "13 cm", hi: "13 सेमी" },
            { en: "20 cm", hi: "20 सेमी" }
          ],
          correctAnswer: { en: "26 cm", hi: "26 सेमी" },
          explanation: {
            en: "2 × (8 + 5) = 2 × 13 = 26 cm.",
            hi: "2 × (8 + 5) = 2 × 13 = 26 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-014",
          question: {
            en: "A rectangle is 8 cm by 5 cm. What is its area?",
            hi: "जिस आयत की लंबाई 8 सेमी और चौड़ाई 5 सेमी है, उसका क्षेत्रफल क्या है?"
          },
          options: [
            { en: "40 sq cm", hi: "40 वर्ग सेमी" },
            { en: "26 sq cm", hi: "26 वर्ग सेमी" },
            { en: "13 sq cm", hi: "13 वर्ग सेमी" },
            { en: "80 sq cm", hi: "80 वर्ग सेमी" }
          ],
          correctAnswer: { en: "40 sq cm", hi: "40 वर्ग सेमी" },
          explanation: {
            en: "8 × 5 = 40 sq cm.",
            hi: "8 × 5 = 40 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-015",
          question: {
            en: "A rectangle is 12 m by 7 m. What is its area?",
            hi: "जिस आयत की लंबाई 12 मीटर और चौड़ाई 7 मीटर है, उसका क्षेत्रफल क्या है?"
          },
          options: [
            { en: "84 sq m", hi: "84 वर्ग मीटर" },
            { en: "38 sq m", hi: "38 वर्ग मीटर" },
            { en: "19 sq m", hi: "19 वर्ग मीटर" },
            { en: "144 sq m", hi: "144 वर्ग मीटर" }
          ],
          correctAnswer: { en: "84 sq m", hi: "84 वर्ग मीटर" },
          explanation: {
            en: "12 × 7 = 84 sq m.",
            hi: "12 × 7 = 84 वर्ग मीटर।"
          }
        },
        {
          id: "maths-class7-ch8-016",
          question: {
            en: "A rectangle has area 60 sq cm and length 10 cm. What is its breadth?",
            hi: "जिस आयत का क्षेत्रफल 60 वर्ग सेमी और लंबाई 10 सेमी है, उसकी चौड़ाई क्या है?"
          },
          options: [
            { en: "6 cm", hi: "6 सेमी" },
            { en: "50 cm", hi: "50 सेमी" },
            { en: "600 cm", hi: "600 सेमी" },
            { en: "5 cm", hi: "5 सेमी" }
          ],
          correctAnswer: { en: "6 cm", hi: "6 सेमी" },
          explanation: {
            en: "60 ÷ 10 = 6 cm.",
            hi: "60 ÷ 10 = 6 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-017",
          question: {
            en: "What is the formula for the area of a triangle?",
            hi: "त्रिभुज के क्षेत्रफल का सूत्र क्या है?"
          },
          options: [
            { en: "½ × base × height", hi: "½ × आधार × ऊँचाई" },
            { en: "base × height", hi: "आधार × ऊँचाई" },
            { en: "2 × base × height", hi: "2 × आधार × ऊँचाई" },
            { en: "base + height", hi: "आधार + ऊँचाई" }
          ],
          correctAnswer: { en: "½ × base × height", hi: "½ × आधार × ऊँचाई" },
          explanation: {
            en: "Area of a triangle = ½ × base × height.",
            hi: "त्रिभुज का क्षेत्रफल = ½ × आधार × ऊँचाई।"
          }
        },
        {
          id: "maths-class7-ch8-018",
          question: {
            en: "A triangle has base 12 cm and height 5 cm. What is its area?",
            hi: "जिस त्रिभुज का आधार 12 सेमी और ऊँचाई 5 सेमी है, उसका क्षेत्रफल क्या है?"
          },
          options: [
            { en: "30 sq cm", hi: "30 वर्ग सेमी" },
            { en: "60 sq cm", hi: "60 वर्ग सेमी" },
            { en: "17 sq cm", hi: "17 वर्ग सेमी" },
            { en: "34 sq cm", hi: "34 वर्ग सेमी" }
          ],
          correctAnswer: { en: "30 sq cm", hi: "30 वर्ग सेमी" },
          explanation: {
            en: "½ × 12 × 5 = 30 sq cm.",
            hi: "½ × 12 × 5 = 30 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-019",
          question: {
            en: "A triangle has area 24 sq cm and base 8 cm. What is its height?",
            hi: "जिस त्रिभुज का क्षेत्रफल 24 वर्ग सेमी और आधार 8 सेमी है, उसकी ऊँचाई क्या है?"
          },
          options: [
            { en: "6 cm", hi: "6 सेमी" },
            { en: "3 cm", hi: "3 सेमी" },
            { en: "12 cm", hi: "12 सेमी" },
            { en: "16 cm", hi: "16 सेमी" }
          ],
          correctAnswer: { en: "6 cm", hi: "6 सेमी" },
          explanation: {
            en: "24 = ½ × 8 × h gives h = 48 ÷ 8 = 6 cm.",
            hi: "24 = ½ × 8 × ऊँचाई से ऊँचाई = 48 ÷ 8 = 6 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-020",
          question: {
            en: "What is the formula for the area of a parallelogram?",
            hi: "समांतर चतुर्भुज के क्षेत्रफल का सूत्र क्या है?"
          },
          options: [
            { en: "base × height", hi: "आधार × ऊँचाई" },
            { en: "½ × base × height", hi: "½ × आधार × ऊँचाई" },
            { en: "side × side", hi: "भुजा × भुजा" },
            { en: "2 × (base + height)", hi: "2 × (आधार + ऊँचाई)" }
          ],
          correctAnswer: { en: "base × height", hi: "आधार × ऊँचाई" },
          explanation: {
            en: "Area of a parallelogram = base × corresponding height.",
            hi: "समांतर चतुर्भुज का क्षेत्रफल = आधार × संगत ऊँचाई।"
          }
        },
        {
          id: "maths-class7-ch8-021",
          question: {
            en: "A parallelogram has base 10 cm and height 6 cm. What is its area?",
            hi: "जिस समांतर चतुर्भुज का आधार 10 सेमी और ऊँचाई 6 सेमी है, उसका क्षेत्रफल क्या है?"
          },
          options: [
            { en: "60 sq cm", hi: "60 वर्ग सेमी" },
            { en: "30 sq cm", hi: "30 वर्ग सेमी" },
            { en: "16 sq cm", hi: "16 वर्ग सेमी" },
            { en: "32 sq cm", hi: "32 वर्ग सेमी" }
          ],
          correctAnswer: { en: "60 sq cm", hi: "60 वर्ग सेमी" },
          explanation: {
            en: "10 × 6 = 60 sq cm.",
            hi: "10 × 6 = 60 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-022",
          question: {
            en: "A triangle on the same base and height as a parallelogram has what part of its area?",
            hi: "समान आधार और समान ऊँचाई वाले त्रिभुज का क्षेत्रफल समांतर चतुर्भुज का कितना होता है?"
          },
          options: [
            { en: "Half", hi: "आधा" },
            { en: "Double", hi: "दुगुना" },
            { en: "Equal", hi: "बराबर" },
            { en: "One fourth", hi: "एक चौथाई" }
          ],
          correctAnswer: { en: "Half", hi: "आधा" },
          explanation: {
            en: "The triangle's area is half of base × height, so half the parallelogram.",
            hi: "त्रिभुज का क्षेत्रफल ½ × आधार × ऊँचाई है, जो समांतर चतुर्भुज का आधा है।"
          }
        },
        {
          id: "maths-class7-ch8-023",
          question: {
            en: "What is the distance from the centre of a circle to its boundary called?",
            hi: "वृत्त के केंद्र से परिधि तक की दूरी को क्या कहते हैं?"
          },
          options: [
            { en: "The radius", hi: "त्रिज्या" },
            { en: "The diameter", hi: "व्यास" },
            { en: "The circumference", hi: "परिधि" },
            { en: "A chord", hi: "जीवा" }
          ],
          correctAnswer: { en: "The radius", hi: "त्रिज्या" },
          explanation: {
            en: "The distance from centre to boundary is the radius.",
            hi: "केंद्र से परिधि तक की दूरी त्रिज्या कहलाती है।"
          }
        },
        {
          id: "maths-class7-ch8-024",
          question: {
            en: "The diameter of a circle is how many times the radius?",
            hi: "वृत्त का व्यास त्रिज्या का कितना गुना होता है?"
          },
          options: [
            { en: "Twice", hi: "दुगुना" },
            { en: "Half", hi: "आधा" },
            { en: "Thrice", hi: "तिगुना" },
            { en: "Equal", hi: "बराबर" }
          ],
          correctAnswer: { en: "Twice", hi: "दुगुना" },
          explanation: {
            en: "Diameter = 2 × radius.",
            hi: "व्यास = 2 × त्रिज्या।"
          }
        },
        {
          id: "maths-class7-ch8-025",
          question: {
            en: "A circle has radius 7 cm. What is its diameter?",
            hi: "जिस वृत्त की त्रिज्या 7 सेमी है, उसका व्यास क्या है?"
          },
          options: [
            { en: "14 cm", hi: "14 सेमी" },
            { en: "7 cm", hi: "7 सेमी" },
            { en: "49 cm", hi: "49 सेमी" },
            { en: "3.5 cm", hi: "3.5 सेमी" }
          ],
          correctAnswer: { en: "14 cm", hi: "14 सेमी" },
          explanation: {
            en: "2 × 7 = 14 cm.",
            hi: "2 × 7 = 14 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-026",
          question: {
            en: "What is the formula for the circumference of a circle?",
            hi: "वृत्त की परिधि का सूत्र क्या है?"
          },
          options: [
            "2πr",
            "πr²",
            "πr",
            "4πr"
          ],
          correctAnswer: "2πr",
          explanation: {
            en: "Circumference = 2 × π × radius.",
            hi: "परिधि = 2 × π × त्रिज्या।"
          }
        },
        {
          id: "maths-class7-ch8-027",
          question: {
            en: "What is the formula for the area of a circle?",
            hi: "वृत्त के क्षेत्रफल का सूत्र क्या है?"
          },
          options: [
            "πr²",
            "2πr",
            "πr",
            "2πr²"
          ],
          correctAnswer: "πr²",
          explanation: {
            en: "Area = π × radius².",
            hi: "क्षेत्रफल = π × त्रिज्या²।"
          }
        },
        {
          id: "maths-class7-ch8-028",
          question: {
            en: "What approximate fractional value is taken for π?",
            hi: "π का सन्निकट भिन्न मान क्या लिया जाता है?"
          },
          options: [
            "22/7",
            "7/22",
            "3/7",
            "2/7"
          ],
          correctAnswer: "22/7",
          explanation: {
            en: "π is approximated as 22/7 or 3.14.",
            hi: "π का सन्निकट मान 22/7 अथवा 3.14 लिया जाता है।"
          }
        },
        {
          id: "maths-class7-ch8-029",
          question: {
            en: "Find the circumference of a circle with radius 7 cm (π = 22/7).",
            hi: "त्रिज्या 7 सेमी वाले वृत्त की परिधि क्या है (π = 22/7)?"
          },
          options: [
            { en: "44 cm", hi: "44 सेमी" },
            { en: "22 cm", hi: "22 सेमी" },
            { en: "154 cm", hi: "154 सेमी" },
            { en: "88 cm", hi: "88 सेमी" }
          ],
          correctAnswer: { en: "44 cm", hi: "44 सेमी" },
          explanation: {
            en: "2 × (22/7) × 7 = 44 cm.",
            hi: "2 × (22/7) × 7 = 44 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-030",
          question: {
            en: "Find the area of a circle with radius 7 cm (π = 22/7).",
            hi: "त्रिज्या 7 सेमी वाले वृत्त का क्षेत्रफल क्या है (π = 22/7)?"
          },
          options: [
            { en: "154 sq cm", hi: "154 वर्ग सेमी" },
            { en: "44 sq cm", hi: "44 वर्ग सेमी" },
            { en: "49 sq cm", hi: "49 वर्ग सेमी" },
            { en: "22 sq cm", hi: "22 वर्ग सेमी" }
          ],
          correctAnswer: { en: "154 sq cm", hi: "154 वर्ग सेमी" },
          explanation: {
            en: "(22/7) × 7 × 7 = 154 sq cm.",
            hi: "(22/7) × 7 × 7 = 154 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-031",
          question: {
            en: "Find the circumference of a circle with radius 14 cm (π = 22/7).",
            hi: "त्रिज्या 14 सेमी वाले वृत्त की परिधि क्या है (π = 22/7)?"
          },
          options: [
            { en: "88 cm", hi: "88 सेमी" },
            { en: "44 cm", hi: "44 सेमी" },
            { en: "616 cm", hi: "616 सेमी" },
            { en: "28 cm", hi: "28 सेमी" }
          ],
          correctAnswer: { en: "88 cm", hi: "88 सेमी" },
          explanation: {
            en: "2 × (22/7) × 14 = 88 cm.",
            hi: "2 × (22/7) × 14 = 88 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-032",
          question: {
            en: "Find the area of a circle with radius 14 cm (π = 22/7).",
            hi: "त्रिज्या 14 सेमी वाले वृत्त का क्षेत्रफल क्या है (π = 22/7)?"
          },
          options: [
            { en: "616 sq cm", hi: "616 वर्ग सेमी" },
            { en: "88 sq cm", hi: "88 वर्ग सेमी" },
            { en: "154 sq cm", hi: "154 वर्ग सेमी" },
            { en: "196 sq cm", hi: "196 वर्ग सेमी" }
          ],
          correctAnswer: { en: "616 sq cm", hi: "616 वर्ग सेमी" },
          explanation: {
            en: "(22/7) × 14 × 14 = 616 sq cm.",
            hi: "(22/7) × 14 × 14 = 616 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-033",
          question: {
            en: "A circle has diameter 14 cm. What is its radius?",
            hi: "व्यास 14 सेमी वाले वृत्त की त्रिज्या क्या है?"
          },
          options: [
            { en: "7 cm", hi: "7 सेमी" },
            { en: "28 cm", hi: "28 सेमी" },
            { en: "14 cm", hi: "14 सेमी" },
            { en: "3.5 cm", hi: "3.5 सेमी" }
          ],
          correctAnswer: { en: "7 cm", hi: "7 सेमी" },
          explanation: {
            en: "14 ÷ 2 = 7 cm.",
            hi: "14 ÷ 2 = 7 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-034",
          question: {
            en: "How many square centimetres make 1 square metre?",
            hi: "1 वर्ग मीटर में कितने वर्ग सेंटीमीटर होते हैं?"
          },
          options: [
            "10000",
            "100",
            "1000",
            "144"
          ],
          correctAnswer: "10000",
          explanation: {
            en: "1 m = 100 cm, so 1 sq m = 100 × 100 = 10000 sq cm.",
            hi: "1 मीटर = 100 सेमी, अतः 1 वर्ग मीटर = 100 × 100 = 10000 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-035",
          question: {
            en: "How many square metres make 1 hectare?",
            hi: "1 हेक्टेयर कितने वर्ग मीटर के बराबर होता है?"
          },
          options: [
            "10000",
            "1000",
            "100",
            "100000"
          ],
          correctAnswer: "10000",
          explanation: {
            en: "1 hectare = 10000 square metres.",
            hi: "1 हेक्टेयर = 10000 वर्ग मीटर।"
          }
        },
        {
          id: "maths-class7-ch8-036",
          question: {
            en: "If the side of a square is doubled, its area becomes how many times?",
            hi: "जिस वर्ग की भुजा दुगुनी कर दी जाए, उसका क्षेत्रफल कितना गुना हो जाएगा?"
          },
          options: [
            { en: "Four times", hi: "चार गुना" },
            { en: "Twice", hi: "दुगुना" },
            { en: "Three times", hi: "तिगुना" },
            { en: "Eight times", hi: "आठ गुना" }
          ],
          correctAnswer: { en: "Four times", hi: "चार गुना" },
          explanation: {
            en: "Area depends on side², so (2x)² = 4x², four times.",
            hi: "क्षेत्रफल भुजा² पर निर्भर है, अतः (2x)² = 4x², यानी चार गुना।"
          }
        },
        {
          id: "maths-class7-ch8-037",
          question: {
            en: "If the side of a square is doubled, its perimeter becomes how many times?",
            hi: "जिस वर्ग की भुजा दुगुनी कर दी जाए, उसकी परिमाप कितनी गुनी हो जाएगी?"
          },
          options: [
            { en: "Twice", hi: "दुगुनी" },
            { en: "Four times", hi: "चार गुनी" },
            { en: "Half", hi: "आधी" },
            { en: "The same", hi: "वही" }
          ],
          correctAnswer: { en: "Twice", hi: "दुगुनी" },
          explanation: {
            en: "Perimeter is 4x, so 4(2x) = 8x, that is twice.",
            hi: "परिमाप 4x है, अतः 4(2x) = 8x, यानी दुगुनी।"
          }
        },
        {
          id: "maths-class7-ch8-038",
          question: {
            en: "A rectangular field is 20 m by 15 m. What length of fencing is needed around it?",
            hi: "एक आयताकार खेत 20 मीटर × 15 मीटर का है। उसके चारों ओर बाड़ लगाने के लिए कितनी लंबाई चाहिए?"
          },
          options: [
            { en: "70 m", hi: "70 मीटर" },
            { en: "300 m", hi: "300 मीटर" },
            { en: "35 m", hi: "35 मीटर" },
            { en: "140 m", hi: "140 मीटर" }
          ],
          correctAnswer: { en: "70 m", hi: "70 मीटर" },
          explanation: {
            en: "Perimeter = 2 × (20 + 15) = 70 m.",
            hi: "परिमाप = 2 × (20 + 15) = 70 मीटर।"
          }
        },
        {
          id: "maths-class7-ch8-039",
          question: {
            en: "A room is 5 m by 4 m. What floor area needs tiling?",
            hi: "एक आयताकार कमरा 5 मीटर × 4 मीटर का है। फर्श पर टाइल लगाने के लिए कितना क्षेत्रफल चाहिए?"
          },
          options: [
            { en: "20 sq m", hi: "20 वर्ग मीटर" },
            { en: "18 sq m", hi: "18 वर्ग मीटर" },
            { en: "9 sq m", hi: "9 वर्ग मीटर" },
            { en: "40 sq m", hi: "40 वर्ग मीटर" }
          ],
          correctAnswer: { en: "20 sq m", hi: "20 वर्ग मीटर" },
          explanation: {
            en: "5 × 4 = 20 sq m.",
            hi: "5 × 4 = 20 वर्ग मीटर।"
          }
        },
        {
          id: "maths-class7-ch8-040",
          question: {
            en: "A square garden has side 15 m. What is its area?",
            hi: "किसी वर्गाकार बगीचे की भुजा 15 मीटर है। उसका क्षेत्रफल क्या है?"
          },
          options: [
            { en: "225 sq m", hi: "225 वर्ग मीटर" },
            { en: "60 sq m", hi: "60 वर्ग मीटर" },
            { en: "30 sq m", hi: "30 वर्ग मीटर" },
            { en: "150 sq m", hi: "150 वर्ग मीटर" }
          ],
          correctAnswer: { en: "225 sq m", hi: "225 वर्ग मीटर" },
          explanation: {
            en: "15 × 15 = 225 sq m.",
            hi: "15 × 15 = 225 वर्ग मीटर।"
          }
        },
        {
          id: "maths-class7-ch8-041",
          question: {
            en: "For the same perimeter, which usually has the greater area, a square or a rectangle?",
            hi: "समान परिमाप वाले वर्ग और आयत में सामान्यतः किसका क्षेत्रफल अधिक होता है?"
          },
          options: [
            { en: "The square", hi: "वर्ग का" },
            { en: "The rectangle", hi: "आयत का" },
            { en: "Both are equal", hi: "दोनों बराबर" },
            { en: "It cannot be said", hi: "कहा नहीं जा सकता" }
          ],
          correctAnswer: { en: "The square", hi: "वर्ग का" },
          explanation: {
            en: "For a fixed perimeter the square encloses the largest area.",
            hi: "समान परिमाप पर वर्ग का क्षेत्रफल सबसे अधिक होता है।"
          }
        },
        {
          id: "maths-class7-ch8-042",
          question: {
            en: "What is the area of a square whose perimeter is 20 cm?",
            hi: "परिमाप 20 सेमी वाले वर्ग का क्षेत्रफल क्या है?"
          },
          options: [
            { en: "25 sq cm", hi: "25 वर्ग सेमी" },
            { en: "20 sq cm", hi: "20 वर्ग सेमी" },
            { en: "400 sq cm", hi: "400 वर्ग सेमी" },
            { en: "100 sq cm", hi: "100 वर्ग सेमी" }
          ],
          correctAnswer: { en: "25 sq cm", hi: "25 वर्ग सेमी" },
          explanation: {
            en: "Side = 20 ÷ 4 = 5 cm; area = 5 × 5 = 25 sq cm.",
            hi: "भुजा = 20 ÷ 4 = 5 सेमी; क्षेत्रफल = 5 × 5 = 25 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-043",
          question: {
            en: "What is the perimeter of a square whose area is 36 sq cm?",
            hi: "क्षेत्रफल 36 वर्ग सेमी वाले वर्ग की परिमाप क्या है?"
          },
          options: [
            { en: "24 cm", hi: "24 सेमी" },
            { en: "36 cm", hi: "36 सेमी" },
            { en: "12 cm", hi: "12 सेमी" },
            { en: "18 cm", hi: "18 सेमी" }
          ],
          correctAnswer: { en: "24 cm", hi: "24 सेमी" },
          explanation: {
            en: "Side = 6 cm; perimeter = 4 × 6 = 24 cm.",
            hi: "भुजा = 6 सेमी; परिमाप = 4 × 6 = 24 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-044",
          question: {
            en: "A rectangle has length 9 cm and perimeter 28 cm. What is its breadth?",
            hi: "एक आयत की लंबाई 9 सेमी और परिमाप 28 सेमी है। चौड़ाई क्या है?"
          },
          options: [
            { en: "5 cm", hi: "5 सेमी" },
            { en: "19 cm", hi: "19 सेमी" },
            { en: "14 cm", hi: "14 सेमी" },
            { en: "10 cm", hi: "10 सेमी" }
          ],
          correctAnswer: { en: "5 cm", hi: "5 सेमी" },
          explanation: {
            en: "Length + breadth = 14, so breadth = 14 - 9 = 5 cm.",
            hi: "लंबाई + चौड़ाई = 14, अतः चौड़ाई = 14 - 9 = 5 सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-045",
          question: {
            en: "What is the formula for the area of a trapezium?",
            hi: "समलंब चतुर्भुज के क्षेत्रफल का सूत्र क्या है?"
          },
          options: [
            { en: "½ × (sum of parallel sides) × height", hi: "½ × (समांतर भुजाओं का योग) × ऊँचाई" },
            { en: "base × height", hi: "आधार × ऊँचाई" },
            { en: "side × side", hi: "भुजा × भुजा" },
            { en: "2 × (base + height)", hi: "2 × (आधार + ऊँचाई)" }
          ],
          correctAnswer: { en: "½ × (sum of parallel sides) × height", hi: "½ × (समांतर भुजाओं का योग) × ऊँचाई" },
          explanation: {
            en: "Area of a trapezium = ½ × (a + b) × h.",
            hi: "समलंब का क्षेत्रफल = ½ × (a + b) × h।"
          }
        },
        {
          id: "maths-class7-ch8-046",
          question: {
            en: "A trapezium has parallel sides 8 cm and 12 cm with height 5 cm. What is its area?",
            hi: "जिस समलंब की समांतर भुजाएँ 8 सेमी व 12 सेमी और ऊँचाई 5 सेमी है, उसका क्षेत्रफल क्या है?"
          },
          options: [
            { en: "50 sq cm", hi: "50 वर्ग सेमी" },
            { en: "100 sq cm", hi: "100 वर्ग सेमी" },
            { en: "25 sq cm", hi: "25 वर्ग सेमी" },
            { en: "480 sq cm", hi: "480 वर्ग सेमी" }
          ],
          correctAnswer: { en: "50 sq cm", hi: "50 वर्ग सेमी" },
          explanation: {
            en: "½ × (8 + 12) × 5 = ½ × 20 × 5 = 50 sq cm.",
            hi: "½ × (8 + 12) × 5 = ½ × 20 × 5 = 50 वर्ग सेमी।"
          }
        },
        {
          id: "maths-class7-ch8-047",
          question: {
            en: "A square field has side 25 m. How far do you walk in one round of it?",
            hi: "एक वर्गाकार खेत की भुजा 25 मीटर है। उसके चारों ओर एक चक्कर लगाने पर कितनी दूरी तय होगी?"
          },
          options: [
            { en: "100 m", hi: "100 मीटर" },
            { en: "625 m", hi: "625 मीटर" },
            { en: "50 m", hi: "50 मीटर" },
            { en: "75 m", hi: "75 मीटर" }
          ],
          correctAnswer: { en: "100 m", hi: "100 मीटर" },
          explanation: {
            en: "Perimeter = 4 × 25 = 100 m.",
            hi: "परिमाप = 4 × 25 = 100 मीटर।"
          }
        },
        {
          id: "maths-class7-ch8-048",
          question: {
            en: "A circular field has radius 21 m. What is its circumference (π = 22/7)?",
            hi: "एक वृत्ताकार मैदान की त्रिज्या 21 मीटर है। उसकी परिधि क्या है (π = 22/7)?"
          },
          options: [
            { en: "132 m", hi: "132 मीटर" },
            { en: "66 m", hi: "66 मीटर" },
            { en: "1386 m", hi: "1386 मीटर" },
            { en: "42 m", hi: "42 मीटर" }
          ],
          correctAnswer: { en: "132 m", hi: "132 मीटर" },
          explanation: {
            en: "2 × (22/7) × 21 = 132 m.",
            hi: "2 × (22/7) × 21 = 132 मीटर।"
          }
        },
        {
          id: "maths-class7-ch8-049",
          question: {
            en: "A circular field has radius 21 m. What is its area (π = 22/7)?",
            hi: "एक वृत्ताकार मैदान की त्रिज्या 21 मीटर है। उसका क्षेत्रफल क्या है (π = 22/7)?"
          },
          options: [
            { en: "1386 sq m", hi: "1386 वर्ग मीटर" },
            { en: "132 sq m", hi: "132 वर्ग मीटर" },
            { en: "441 sq m", hi: "441 वर्ग मीटर" },
            { en: "693 sq m", hi: "693 वर्ग मीटर" }
          ],
          correctAnswer: { en: "1386 sq m", hi: "1386 वर्ग मीटर" },
          explanation: {
            en: "(22/7) × 21 × 21 = 1386 sq m.",
            hi: "(22/7) × 21 × 21 = 1386 वर्ग मीटर।"
          }
        },
        {
          id: "maths-class7-ch8-050",
          question: {
            en: "What is the main difference between area and perimeter of a figure?",
            hi: "किसी आकृति का क्षेत्रफल और परिमाप में मुख्य अंतर क्या है?"
          },
          options: [
            { en: "Perimeter is the boundary length; area is the surface inside", hi: "परिमाप सीमा की लंबाई है, क्षेत्रफल भीतर का तल" },
            { en: "They are exactly the same", hi: "दोनों बिल्कुल एक ही हैं" },
            { en: "Area is always smaller", hi: "क्षेत्रफल सदैव छोटा होता है" },
            { en: "Perimeter is measured in square units", hi: "परिमाप वर्ग मात्रक में मापी जाती है" }
          ],
          correctAnswer: { en: "Perimeter is the boundary length; area is the surface inside", hi: "परिमाप सीमा की लंबाई है, क्षेत्रफल भीतर का तल" },
          explanation: {
            en: "Perimeter measures the surrounding line; area measures the enclosed surface.",
            hi: "परिमाप घेरने वाली रेखा की लंबाई है, जबकि क्षेत्रफल घिरा हुआ तल।"
          }
        }
          ]
        },
        {
          id: "operations-on-rational-numbers",
          name: {
            en: "Chapter 9 · Operations on Rational Numbers",
            hi: "अध्याय 9 · परिमेय संख्याओं पर संक्रियाएँ"
          },
          questions: [
        {
          id: "maths-class7-ch9-001",
          question: {
            en: "What does the commutative property of addition mean for rational numbers?",
            hi: "परिमेय संख्याओं के जोड़ में क्रमविनिमेय गुण का क्या अर्थ है?"
          },
          options: [
            "a + b = b + a",
            "a + b = a - b",
            "a + b = ab",
            "a + 0 = 0"
          ],
          correctAnswer: "a + b = b + a",
          explanation: {
            en: "Changing the order of addition does not change the result.",
            hi: "जोड़ में संख्याओं का क्रम बदलने पर परिणाम नहीं बदलता।"
          }
        },
        {
          id: "maths-class7-ch9-002",
          question: {
            en: "Is subtraction of rational numbers commutative?",
            hi: "क्या परिमेय संख्याओं का घटाव क्रमविनिमेय है?"
          },
          options: [
            { en: "No, because a - b is not b - a", hi: "नहीं, क्योंकि a - b ≠ b - a" },
            { en: "Yes, always", hi: "हाँ, हमेशा" },
            { en: "Yes, only for positives", hi: "हाँ, केवल धनात्मक में" },
            { en: "It cannot be decided", hi: "कहा नहीं जा सकता" }
          ],
          correctAnswer: { en: "No, because a - b is not b - a", hi: "नहीं, क्योंकि a - b ≠ b - a" },
          explanation: {
            en: "For example 1/2 - 1/3 = 1/6 but 1/3 - 1/2 = -1/6, so it is not commutative.",
            hi: "जैसे 1/2 - 1/3 = 1/6 पर 1/3 - 1/2 = -1/6, अतः घटाव क्रमविनिमेय नहीं है।"
          }
        },
        {
          id: "maths-class7-ch9-003",
          question: {
            en: "What is the associative property of multiplication?",
            hi: "गुणन का साहचर्य गुण किसे कहते हैं?"
          },
          options: [
            "(a × b) × c = a × (b × c)",
            "a × b = b × a",
            "a × (b + c) = ab + ac",
            "a × 1 = a"
          ],
          correctAnswer: "(a × b) × c = a × (b × c)",
          explanation: {
            en: "Regrouping three factors does not change the product.",
            hi: "तीन संख्याओं को गुणा करते समय समूहन बदलने से परिणाम नहीं बदलता।"
          }
        },
        {
          id: "maths-class7-ch9-004",
          question: {
            en: "What is the distributive property?",
            hi: "वितरण गुण किसे कहते हैं?"
          },
          options: [
            "a × (b + c) = a×b + a×c",
            "a + (b × c) = (a+b) × (a+c)",
            "a × b = b × a",
            "a + b = b + a"
          ],
          correctAnswer: "a × (b + c) = a×b + a×c",
          explanation: {
            en: "Multiplication distributes over addition.",
            hi: "गुणन जोड़ पर वितरित होता है।"
          }
        },
        {
          id: "maths-class7-ch9-005",
          question: {
            en: "What is 3/4 + 2/5?",
            hi: "3/4 + 2/5 का मान क्या है?"
          },
          options: [
            "23/20",
            "5/9",
            "6/20",
            "5/20"
          ],
          correctAnswer: "23/20",
          explanation: {
            en: "With LCD 20, 15/20 + 8/20 = 23/20.",
            hi: "समान हर 20 लेने पर 15/20 + 8/20 = 23/20।"
          }
        },
        {
          id: "maths-class7-ch9-006",
          question: {
            en: "What is 5/6 + 1/4?",
            hi: "5/6 + 1/4 का मान क्या है?"
          },
          options: [
            "13/12",
            "6/10",
            "5/24",
            "7/12"
          ],
          correctAnswer: "13/12",
          explanation: {
            en: "With LCD 12, 10/12 + 3/12 = 13/12.",
            hi: "समान हर 12 लेने पर 10/12 + 3/12 = 13/12।"
          }
        },
        {
          id: "maths-class7-ch9-007",
          question: {
            en: "What is -2/3 + 5/6?",
            hi: "-2/3 + 5/6 का मान क्या है?"
          },
          options: [
            "1/6",
            "-1/6",
            "3/9",
            "7/6"
          ],
          correctAnswer: "1/6",
          explanation: {
            en: "-4/6 + 5/6 = 1/6.",
            hi: "-4/6 + 5/6 = 1/6।"
          }
        },
        {
          id: "maths-class7-ch9-008",
          question: {
            en: "What is -3/4 + (-1/4)?",
            hi: "-3/4 + (-1/4) का मान क्या है?"
          },
          options: [
            "-1",
            "-1/2",
            "1",
            "-4/8"
          ],
          correctAnswer: "-1",
          explanation: {
            en: "-3/4 - 1/4 = -4/4 = -1.",
            hi: "-3/4 - 1/4 = -4/4 = -1।"
          }
        },
        {
          id: "maths-class7-ch9-009",
          question: {
            en: "What is 7/8 - 3/8 in simplest form?",
            hi: "7/8 - 3/8 का सरलतम मान क्या है?"
          },
          options: [
            "1/2",
            "4/8",
            "10/8",
            "1/4"
          ],
          correctAnswer: "1/2",
          explanation: {
            en: "7/8 - 3/8 = 4/8 = 1/2.",
            hi: "7/8 - 3/8 = 4/8 = 1/2।"
          }
        },
        {
          id: "maths-class7-ch9-010",
          question: {
            en: "What is 2/3 - 5/6?",
            hi: "2/3 - 5/6 का मान क्या है?"
          },
          options: [
            "-1/6",
            "1/6",
            "-3/3",
            "7/6"
          ],
          correctAnswer: "-1/6",
          explanation: {
            en: "4/6 - 5/6 = -1/6.",
            hi: "4/6 - 5/6 = -1/6।"
          }
        },
        {
          id: "maths-class7-ch9-011",
          question: {
            en: "What is -1/2 - (-3/4)?",
            hi: "-1/2 - (-3/4) का मान क्या है?"
          },
          options: [
            "1/4",
            "-5/4",
            "-1/4",
            "5/4"
          ],
          correctAnswer: "1/4",
          explanation: {
            en: "-1/2 + 3/4 = -2/4 + 3/4 = 1/4.",
            hi: "-1/2 + 3/4 = -2/4 + 3/4 = 1/4।"
          }
        },
        {
          id: "maths-class7-ch9-012",
          question: {
            en: "What is 3/5 × 10/9?",
            hi: "3/5 × 10/9 का मान क्या है?"
          },
          options: [
            "2/3",
            "30/45",
            "13/14",
            "3/2"
          ],
          correctAnswer: "2/3",
          explanation: {
            en: "3/5 × 10/9 = 30/45 = 2/3.",
            hi: "3/5 × 10/9 = 30/45 = 2/3।"
          }
        },
        {
          id: "maths-class7-ch9-013",
          question: {
            en: "What is -4/7 × 7/8?",
            hi: "-4/7 × 7/8 का मान क्या है?"
          },
          options: [
            "-1/2",
            "1/2",
            "-28/56",
            "-2"
          ],
          correctAnswer: "-1/2",
          explanation: {
            en: "-4/7 × 7/8 = -28/56 = -1/2.",
            hi: "-4/7 × 7/8 = -28/56 = -1/2।"
          }
        },
        {
          id: "maths-class7-ch9-014",
          question: {
            en: "What is -2/3 × (-3/5)?",
            hi: "-2/3 × (-3/5) का मान क्या है?"
          },
          options: [
            "2/5",
            "-2/5",
            "6/15",
            "5/8"
          ],
          correctAnswer: "2/5",
          explanation: {
            en: "Two negatives give a positive: 6/15 = 2/5.",
            hi: "दोनों ऋणात्मक होने पर गुणनफल धनात्मक: 6/15 = 2/5।"
          }
        },
        {
          id: "maths-class7-ch9-015",
          question: {
            en: "What is 5/9 ÷ 5/3?",
            hi: "5/9 ÷ 5/3 का मान क्या है?"
          },
          options: [
            "1/3",
            "25/27",
            "3",
            "5/27"
          ],
          correctAnswer: "1/3",
          explanation: {
            en: "5/9 × 3/5 = 15/45 = 1/3.",
            hi: "5/9 × 3/5 = 15/45 = 1/3।"
          }
        },
        {
          id: "maths-class7-ch9-016",
          question: {
            en: "What is -8/9 ÷ 4/3?",
            hi: "-8/9 ÷ 4/3 का मान क्या है?"
          },
          options: [
            "-2/3",
            "2/3",
            "-32/27",
            "-3/2"
          ],
          correctAnswer: "-2/3",
          explanation: {
            en: "-8/9 × 3/4 = -24/36 = -2/3.",
            hi: "-8/9 × 3/4 = -24/36 = -2/3।"
          }
        },
        {
          id: "maths-class7-ch9-017",
          question: {
            en: "What is 3/4 ÷ 3/4?",
            hi: "3/4 ÷ 3/4 का मान क्या है?"
          },
          options: [
            "1",
            "0",
            "9/16",
            "3/4"
          ],
          correctAnswer: "1",
          explanation: {
            en: "Any non-zero number divided by itself is 1.",
            hi: "कोई भी अशून्य संख्या स्वयं से भाग देने पर 1 देती है।"
          }
        },
        {
          id: "maths-class7-ch9-018",
          question: {
            en: "What is 0 ÷ 5/7?",
            hi: "0 ÷ 5/7 का मान क्या है?"
          },
          options: [
            "0",
            "5/7",
            "7/5",
            { en: "Undefined", hi: "परिभाषित नहीं" }
          ],
          correctAnswer: "0",
          explanation: {
            en: "Zero divided by a non-zero number is zero.",
            hi: "शून्य को किसी अशून्य संख्या से भाग देने पर शून्य मिलता है।"
          }
        },
        {
          id: "maths-class7-ch9-019",
          question: {
            en: "What is true about 5/7 ÷ 0?",
            hi: "5/7 ÷ 0 के बारे में क्या सही है?"
          },
          options: [
            { en: "It is undefined", hi: "यह परिभाषित नहीं है" },
            { en: "It equals 0", hi: "इसका मान 0 है" },
            { en: "It equals 1", hi: "इसका मान 1 है" },
            { en: "It equals 5/7", hi: "इसका मान 5/7 है" }
          ],
          correctAnswer: { en: "It is undefined", hi: "यह परिभाषित नहीं है" },
          explanation: {
            en: "Division by zero is undefined.",
            hi: "शून्य से भाग देना परिभाषित नहीं है।"
          }
        },
        {
          id: "maths-class7-ch9-020",
          question: {
            en: "What is 1/2 + 1/3 + 1/6?",
            hi: "1/2 + 1/3 + 1/6 का मान क्या है?"
          },
          options: [
            "1",
            "1/11",
            "3/6",
            "2/3"
          ],
          correctAnswer: "1",
          explanation: {
            en: "With LCD 6, 3/6 + 2/6 + 1/6 = 6/6 = 1.",
            hi: "समान हर 6 लेने पर 3/6 + 2/6 + 1/6 = 6/6 = 1।"
          }
        },
        {
          id: "maths-class7-ch9-021",
          question: {
            en: "What is 2/3 × 3/4 × 4/5?",
            hi: "2/3 × 3/4 × 4/5 का मान क्या है?"
          },
          options: [
            "2/5",
            "24/60",
            "9/12",
            "5/12"
          ],
          correctAnswer: "2/5",
          explanation: {
            en: "Cancelling gives 2/3 × 3/4 × 4/5 = 2/5.",
            hi: "क्रमशः काटने पर 2/3 × 3/4 × 4/5 = 2/5।"
          }
        },
        {
          id: "maths-class7-ch9-022",
          question: {
            en: "What is 1/2 + 1/3 × 3/4 (mind the order of operations)?",
            hi: "1/2 + 1/3 × 3/4 का मान क्या है (संक्रियाओं का क्रम ध्यान रखें)?"
          },
          options: [
            "3/4",
            "5/8",
            "7/12",
            "1/2"
          ],
          correctAnswer: "3/4",
          explanation: {
            en: "Multiply first: 1/3 × 3/4 = 1/4; then 1/2 + 1/4 = 3/4.",
            hi: "पहले गुणा: 1/3 × 3/4 = 1/4; फिर 1/2 + 1/4 = 3/4।"
          }
        },
        {
          id: "maths-class7-ch9-023",
          question: {
            en: "What is (1/2 + 1/3) × 6?",
            hi: "(1/2 + 1/3) × 6 का मान क्या है?"
          },
          options: [
            "5",
            "6",
            "1/5",
            "11"
          ],
          correctAnswer: "5",
          explanation: {
            en: "Brackets first: 5/6; then 5/6 × 6 = 5.",
            hi: "कोष्ठक पहले: 5/6; फिर 5/6 × 6 = 5।"
          }
        },
        {
          id: "maths-class7-ch9-024",
          question: {
            en: "What is 2/5 × (1/2 + 1/2)?",
            hi: "2/5 × (1/2 + 1/2) का मान क्या है?"
          },
          options: [
            "2/5",
            "4/5",
            "1/5",
            "1"
          ],
          correctAnswer: "2/5",
          explanation: {
            en: "The bracket gives 1, so 2/5 × 1 = 2/5.",
            hi: "कोष्ठक में 1 मिलता है, अतः 2/5 × 1 = 2/5।"
          }
        },
        {
          id: "maths-class7-ch9-025",
          question: {
            en: "Using the distributive property, what is 1/2 × (2/3 + 4/3)?",
            hi: "वितरण गुण से 1/2 × (2/3 + 4/3) का मान क्या है?"
          },
          options: [
            "1",
            "2",
            "1/3",
            "6/3"
          ],
          correctAnswer: "1",
          explanation: {
            en: "2/3 + 4/3 = 2, so 1/2 × 2 = 1.",
            hi: "2/3 + 4/3 = 6/3 = 2; अतः 1/2 × 2 = 1।"
          }
        },
        {
          id: "maths-class7-ch9-026",
          question: {
            en: "The sum of any two rational numbers is always what?",
            hi: "किन्हीं दो परिमेय संख्याओं का योग सदैव कैसा होता है?"
          },
          options: [
            { en: "A rational number", hi: "परिमेय संख्या" },
            { en: "An integer", hi: "पूर्णांक" },
            { en: "A natural number", hi: "प्राकृत संख्या" },
            { en: "Zero", hi: "शून्य" }
          ],
          correctAnswer: { en: "A rational number", hi: "परिमेय संख्या" },
          explanation: {
            en: "Rational numbers are closed under addition.",
            hi: "परिमेय संख्याएँ जोड़ के अंतर्गत संवृत हैं।"
          }
        },
        {
          id: "maths-class7-ch9-027",
          question: {
            en: "The product of any two rational numbers is always what?",
            hi: "किन्हीं दो परिमेय संख्याओं का गुणनफल सदैव कैसा होता है?"
          },
          options: [
            { en: "A rational number", hi: "परिमेय संख्या" },
            { en: "An integer", hi: "पूर्णांक" },
            { en: "Positive", hi: "धनात्मक" },
            { en: "Zero", hi: "शून्य" }
          ],
          correctAnswer: { en: "A rational number", hi: "परिमेय संख्या" },
          explanation: {
            en: "Rational numbers are closed under multiplication.",
            hi: "परिमेय संख्याएँ गुणन के अंतर्गत भी संवृत हैं।"
          }
        },
        {
          id: "maths-class7-ch9-028",
          question: {
            en: "Multiplying 5/8 by what gives 1?",
            hi: "5/8 का व्युत्क्रम किससे गुणा करने पर 1 मिलेगा?"
          },
          options: [
            "8/5",
            "5/8",
            "-8/5",
            "1/40"
          ],
          correctAnswer: "8/5",
          explanation: {
            en: "5/8 × 8/5 = 1, so the reciprocal is 8/5.",
            hi: "5/8 × 8/5 = 1, अतः व्युत्क्रम 8/5 है।"
          }
        },
        {
          id: "maths-class7-ch9-029",
          question: {
            en: "What do you get on adding a rational number to its additive inverse?",
            hi: "किसी परिमेय संख्या में उसका योज्य प्रतिलोम जोड़ने पर क्या मिलता है?"
          },
          options: [
            "0",
            "1",
            "-1",
            { en: "The same number", hi: "वही संख्या" }
          ],
          correctAnswer: "0",
          explanation: {
            en: "For example 3/7 + (-3/7) = 0.",
            hi: "जैसे 3/7 + (-3/7) = 0।"
          }
        },
        {
          id: "maths-class7-ch9-030",
          question: {
            en: "What is the additive inverse of -5/11?",
            hi: "-5/11 का योज्य प्रतिलोम क्या है?"
          },
          options: [
            "5/11",
            "-11/5",
            "11/5",
            "-5/11"
          ],
          correctAnswer: "5/11",
          explanation: {
            en: "-5/11 + 5/11 = 0.",
            hi: "-5/11 + 5/11 = 0।"
          }
        },
        {
          id: "maths-class7-ch9-031",
          question: {
            en: "Subtracting which from which of 1/2 and 1/3 gives a positive answer?",
            hi: "1/2 और 1/3 में से किसे किससे घटाने पर धनात्मक उत्तर मिलेगा?"
          },
          options: [
            { en: "1/3 from 1/2", hi: "1/2 में से 1/3" },
            { en: "1/2 from 1/3", hi: "1/3 में से 1/2" },
            { en: "Both ways give positive", hi: "दोनों से धनात्मक" },
            { en: "Both ways give negative", hi: "दोनों से ऋणात्मक" }
          ],
          correctAnswer: { en: "1/3 from 1/2", hi: "1/2 में से 1/3" },
          explanation: {
            en: "1/2 is larger, so 1/2 - 1/3 = 1/6 is positive.",
            hi: "1/2 बड़ी है, अतः 1/2 - 1/3 = 1/6 धनात्मक है।"
          }
        },
        {
          id: "maths-class7-ch9-032",
          question: {
            en: "What is 1/2 of 3/4?",
            hi: "3/4 का 1/2 कितना होता है?"
          },
          options: [
            "3/8",
            "5/4",
            "3/2",
            "1/4"
          ],
          correctAnswer: "3/8",
          explanation: {
            en: "'Of' means multiply: 1/2 × 3/4 = 3/8.",
            hi: "'का' का अर्थ गुणा: 1/2 × 3/4 = 3/8।"
          }
        },
        {
          id: "maths-class7-ch9-033",
          question: {
            en: "What is 3/5 of 20?",
            hi: "20 का 3/5 कितना होता है?"
          },
          options: [
            "12",
            "15",
            "4",
            "60"
          ],
          correctAnswer: "12",
          explanation: {
            en: "3/5 × 20 = 12.",
            hi: "3/5 × 20 = 12।"
          }
        },
        {
          id: "maths-class7-ch9-034",
          question: {
            en: "What is 2/3 of 36?",
            hi: "36 का 2/3 कितना होता है?"
          },
          options: [
            "24",
            "12",
            "18",
            "54"
          ],
          correctAnswer: "24",
          explanation: {
            en: "2/3 × 36 = 24.",
            hi: "2/3 × 36 = 24।"
          }
        },
        {
          id: "maths-class7-ch9-035",
          question: {
            en: "A rope is 3/4 m long. What is the total length of 8 such ropes?",
            hi: "एक रस्सी 3/4 मीटर लंबी है। ऐसी 8 रस्सियों की कुल लंबाई क्या होगी?"
          },
          options: [
            { en: "6 m", hi: "6 मीटर" },
            { en: "8 m", hi: "8 मीटर" },
            { en: "32/3 m", hi: "32/3 मीटर" },
            { en: "3/32 m", hi: "3/32 मीटर" }
          ],
          correctAnswer: { en: "6 m", hi: "6 मीटर" },
          explanation: {
            en: "3/4 × 8 = 6 m.",
            hi: "3/4 × 8 = 6 मीटर।"
          }
        },
        {
          id: "maths-class7-ch9-036",
          question: {
            en: "How many pieces of 3/4 m can be cut from a 6 m rope?",
            hi: "6 मीटर लंबी रस्सी से 3/4 मीटर के कितने टुकड़े बनेंगे?"
          },
          options: [
            "8",
            "6",
            "4",
            "9"
          ],
          correctAnswer: "8",
          explanation: {
            en: "6 ÷ 3/4 = 6 × 4/3 = 8 pieces.",
            hi: "6 ÷ 3/4 = 6 × 4/3 = 8 टुकड़े।"
          }
        },
        {
          id: "maths-class7-ch9-037",
          question: {
            en: "A bottle holds 5/6 litre of milk. How much is in 3 bottles?",
            hi: "एक बोतल में 5/6 लीटर दूध है। 3 बोतलों में कुल कितना दूध होगा?"
          },
          options: [
            { en: "5/2 litres", hi: "5/2 लीटर" },
            { en: "5/18 litres", hi: "5/18 लीटर" },
            { en: "18/5 litres", hi: "18/5 लीटर" },
            { en: "8/6 litres", hi: "8/6 लीटर" }
          ],
          correctAnswer: { en: "5/2 litres", hi: "5/2 लीटर" },
          explanation: {
            en: "5/6 × 3 = 15/6 = 5/2 litres.",
            hi: "5/6 × 3 = 15/6 = 5/2 लीटर।"
          }
        },
        {
          id: "maths-class7-ch9-038",
          question: {
            en: "Two-fifths of a job is done. What fraction remains?",
            hi: "किसी काम का 2/5 भाग पूरा हो चुका है। कितना भाग शेष है?"
          },
          options: [
            "3/5",
            "2/5",
            "1/5",
            "7/5"
          ],
          correctAnswer: "3/5",
          explanation: {
            en: "1 - 2/5 = 3/5.",
            hi: "1 - 2/5 = 3/5।"
          }
        },
        {
          id: "maths-class7-ch9-039",
          question: {
            en: "If 3/4 of a number is 15, what is the number?",
            hi: "किसी संख्या का 3/4 यदि 15 है, तो वह संख्या क्या है?"
          },
          options: [
            "20",
            "45/4",
            "11.25",
            "12"
          ],
          correctAnswer: "20",
          explanation: {
            en: "x × 3/4 = 15 gives x = 15 × 4/3 = 20.",
            hi: "x × 3/4 = 15 से x = 15 × 4/3 = 20।"
          }
        },
        {
          id: "maths-class7-ch9-040",
          question: {
            en: "The sum of two rationals is 5/6 and one of them is 1/3. What is the other?",
            hi: "दो परिमेय संख्याओं का योग 5/6 है और एक संख्या 1/3 है। दूसरी क्या है?"
          },
          options: [
            "1/2",
            "1/6",
            "7/6",
            "2/3"
          ],
          correctAnswer: "1/2",
          explanation: {
            en: "5/6 - 1/3 = 5/6 - 2/6 = 3/6 = 1/2.",
            hi: "5/6 - 1/3 = 5/6 - 2/6 = 3/6 = 1/2।"
          }
        },
        {
          id: "maths-class7-ch9-041",
          question: {
            en: "The product of two rationals is 6/35 and one is 2/5. What is the other?",
            hi: "दो परिमेय संख्याओं का गुणनफल 6/35 है और एक संख्या 2/5 है। दूसरी क्या है?"
          },
          options: [
            "3/7",
            "7/3",
            "12/175",
            "5/2"
          ],
          correctAnswer: "3/7",
          explanation: {
            en: "6/35 ÷ 2/5 = 6/35 × 5/2 = 3/7.",
            hi: "6/35 ÷ 2/5 = 6/35 × 5/2 = 30/70 = 3/7।"
          }
        },
        {
          id: "maths-class7-ch9-042",
          question: {
            en: "Is there any rational number between 1/2 and 1/3?",
            hi: "क्या 1/2 और 1/3 के बीच कोई परिमेय संख्या है?"
          },
          options: [
            { en: "Yes, infinitely many", hi: "हाँ, अनंत संख्याएँ हैं" },
            { en: "No, none", hi: "नहीं, कोई नहीं" },
            { en: "Only one", hi: "केवल एक" },
            { en: "Only two", hi: "केवल दो" }
          ],
          correctAnswer: { en: "Yes, infinitely many", hi: "हाँ, अनंत संख्याएँ हैं" },
          explanation: {
            en: "Between any two rationals there are infinitely many, such as 5/12.",
            hi: "किन्हीं दो परिमेय संख्याओं के बीच अनंत परिमेय संख्याएँ होती हैं, जैसे 5/12।"
          }
        },
        {
          id: "maths-class7-ch9-043",
          question: {
            en: "Which of these is the largest rational number?",
            hi: "निम्न में सबसे बड़ी परिमेय संख्या कौन-सी है?"
          },
          options: [
            "3/4",
            "2/3",
            "1/2",
            "5/8"
          ],
          correctAnswer: "3/4",
          explanation: {
            en: "With LCD 24 they are 18/24, 16/24, 12/24 and 15/24, so 3/4 is largest.",
            hi: "समान हर 24 लेने पर 18/24, 16/24, 12/24, 15/24 — सबसे बड़ी 3/4 है।"
          }
        },
        {
          id: "maths-class7-ch9-044",
          question: {
            en: "Which of these is the smallest rational number?",
            hi: "निम्न में सबसे छोटी परिमेय संख्या कौन-सी है?"
          },
          options: [
            "-3/4",
            "-1/2",
            "-1/4",
            "0"
          ],
          correctAnswer: "-3/4",
          explanation: {
            en: "Among negatives the one furthest from zero is smallest, so -3/4.",
            hi: "ऋणात्मक में जिसका निरपेक्ष मान बड़ा हो वह छोटी होती है, अतः -3/4 सबसे छोटी है।"
          }
        },
        {
          id: "maths-class7-ch9-045",
          question: {
            en: "Arranging 1/2, 2/3 and 3/4 in ascending order, which comes first?",
            hi: "1/2, 2/3 और 3/4 को आरोही क्रम में लिखने पर पहले कौन आएगी?"
          },
          options: [
            "1/2",
            "2/3",
            "3/4",
            { en: "All are equal", hi: "तीनों बराबर" }
          ],
          correctAnswer: "1/2",
          explanation: {
            en: "With LCD 12 they are 6/12, 8/12 and 9/12, so 1/2 is smallest.",
            hi: "समान हर 12 लेने पर 6/12, 8/12, 9/12 — सबसे छोटी 1/2 है।"
          }
        },
        {
          id: "maths-class7-ch9-046",
          question: {
            en: "What do you get on dividing a rational number by 1?",
            hi: "किसी परिमेय संख्या को 1 से भाग देने पर क्या मिलता है?"
          },
          options: [
            { en: "The same number", hi: "वही संख्या" },
            { en: "1", hi: "1" },
            { en: "0", hi: "0" },
            { en: "Its reciprocal", hi: "उसका व्युत्क्रम" }
          ],
          correctAnswer: { en: "The same number", hi: "वही संख्या" },
          explanation: {
            en: "Dividing any number by 1 leaves it unchanged.",
            hi: "किसी भी संख्या को 1 से भाग देने पर वही संख्या मिलती है।"
          }
        },
        {
          id: "maths-class7-ch9-047",
          question: {
            en: "What is 2/7 × 1?",
            hi: "2/7 × 1 का मान क्या है?"
          },
          options: [
            "2/7",
            "7/2",
            "1",
            "2"
          ],
          correctAnswer: "2/7",
          explanation: {
            en: "1 is the multiplicative identity, so the value stays 2/7.",
            hi: "1 गुणन का तत्समक है, अतः मान 2/7 ही रहता है।"
          }
        },
        {
          id: "maths-class7-ch9-048",
          question: {
            en: "What is -3/5 × 0?",
            hi: "-3/5 × 0 का मान क्या है?"
          },
          options: [
            "0",
            "-3/5",
            "3/5",
            "1"
          ],
          correctAnswer: "0",
          explanation: {
            en: "Any number times zero is zero.",
            hi: "किसी भी संख्या को शून्य से गुणा करने पर शून्य मिलता है।"
          }
        },
        {
          id: "maths-class7-ch9-049",
          question: {
            en: "What is 7/9 + 0?",
            hi: "7/9 + 0 का मान क्या है?"
          },
          options: [
            "7/9",
            "0",
            "9/7",
            "1"
          ],
          correctAnswer: "7/9",
          explanation: {
            en: "0 is the additive identity, so the value stays 7/9.",
            hi: "0 योग का तत्समक है, अतः मान 7/9 ही रहता है।"
          }
        },
        {
          id: "maths-class7-ch9-050",
          question: {
            en: "What do you get on dividing 2/3 by its own reciprocal?",
            hi: "किसी परिमेय संख्या को उसके व्युत्क्रम से भाग देने पर क्या मिलेगा (संख्या 2/3 लें)?"
          },
          options: [
            "4/9",
            "1",
            "9/4",
            "2/3"
          ],
          correctAnswer: "4/9",
          explanation: {
            en: "2/3 ÷ 3/2 = 2/3 × 2/3 = 4/9.",
            hi: "2/3 ÷ 3/2 = 2/3 × 2/3 = 4/9।"
          }
        }
          ]
        },
        {
          id: "operations-on-algebraic-expressions",
          name: {
            en: "Chapter 10 · Operations on Algebraic Expressions",
            hi: "अध्याय 10 · बीजीय व्यंजकों पर संक्रियाएँ"
          },
          questions: [
        {
          id: "maths-class7-ch10-001",
          question: {
            en: "What is (2x + 3y) + (4x + 5y)?",
            hi: "(2x + 3y) + (4x + 5y) का मान क्या है?"
          },
          options: [
            "6x + 8y",
            "6x + 15y",
            "8xy",
            "6xy + 8"
          ],
          correctAnswer: "6x + 8y",
          explanation: {
            en: "Adding like terms: 2x + 4x = 6x and 3y + 5y = 8y.",
            hi: "समान पद जोड़ने पर 2x + 4x = 6x और 3y + 5y = 8y।"
          }
        },
        {
          id: "maths-class7-ch10-002",
          question: {
            en: "What is (5a - 2b) + (3a + 6b)?",
            hi: "(5a - 2b) + (3a + 6b) का मान क्या है?"
          },
          options: [
            "8a + 4b",
            "8a - 4b",
            "2a + 4b",
            "8ab"
          ],
          correctAnswer: "8a + 4b",
          explanation: {
            en: "5a + 3a = 8a and -2b + 6b = 4b.",
            hi: "5a + 3a = 8a और -2b + 6b = 4b।"
          }
        },
        {
          id: "maths-class7-ch10-003",
          question: {
            en: "What is (7x + 4) - (3x + 1)?",
            hi: "(7x + 4) - (3x + 1) का मान क्या है?"
          },
          options: [
            "4x + 3",
            "4x + 5",
            "10x + 5",
            "4x - 3"
          ],
          correctAnswer: "4x + 3",
          explanation: {
            en: "7x - 3x = 4x and 4 - 1 = 3.",
            hi: "7x - 3x = 4x और 4 - 1 = 3।"
          }
        },
        {
          id: "maths-class7-ch10-004",
          question: {
            en: "What is (9y - 5) - (4y - 8)?",
            hi: "(9y - 5) - (4y - 8) का मान क्या है?"
          },
          options: [
            "5y + 3",
            "5y - 13",
            "13y - 13",
            "5y - 3"
          ],
          correctAnswer: "5y + 3",
          explanation: {
            en: "9y - 4y = 5y and -5 - (-8) = 3.",
            hi: "9y - 4y = 5y और -5 - (-8) = -5 + 8 = 3।"
          }
        },
        {
          id: "maths-class7-ch10-005",
          question: {
            en: "What is (x² + 3x) + (2x² - x)?",
            hi: "(x² + 3x) + (2x² - x) का मान क्या है?"
          },
          options: [
            "3x² + 2x",
            "3x² + 4x",
            "2x² + 2x",
            "3x³ + 2x"
          ],
          correctAnswer: "3x² + 2x",
          explanation: {
            en: "x² + 2x² = 3x² and 3x - x = 2x.",
            hi: "x² + 2x² = 3x² और 3x - x = 2x।"
          }
        },
        {
          id: "maths-class7-ch10-006",
          question: {
            en: "What is (4a² - 2a + 1) + (a² + 2a - 3)?",
            hi: "(4a² - 2a + 1) + (a² + 2a - 3) का मान क्या है?"
          },
          options: [
            "5a² - 2",
            "5a² + 4a - 2",
            "3a² - 2",
            "5a² + 2"
          ],
          correctAnswer: "5a² - 2",
          explanation: {
            en: "4a² + a² = 5a²; -2a + 2a = 0; 1 - 3 = -2.",
            hi: "4a² + a² = 5a²; -2a + 2a = 0; 1 - 3 = -2।"
          }
        },
        {
          id: "maths-class7-ch10-007",
          question: {
            en: "Subtract x + y from 2x + 3y. What do you get?",
            hi: "2x + 3y में से x + y घटाने पर क्या मिलेगा?"
          },
          options: [
            "x + 2y",
            "3x + 4y",
            "x + 4y",
            "2x + 2y"
          ],
          correctAnswer: "x + 2y",
          explanation: {
            en: "(2x + 3y) - (x + y) = x + 2y.",
            hi: "(2x + 3y) - (x + y) = x + 2y।"
          }
        },
        {
          id: "maths-class7-ch10-008",
          question: {
            en: "Subtract 2p - 3 from 5p. What do you get?",
            hi: "5p से 2p - 3 घटाने पर क्या मिलेगा?"
          },
          options: [
            "3p + 3",
            "3p - 3",
            "7p - 3",
            "3p"
          ],
          correctAnswer: "3p + 3",
          explanation: {
            en: "5p - (2p - 3) = 3p + 3.",
            hi: "5p - (2p - 3) = 5p - 2p + 3 = 3p + 3।"
          }
        },
        {
          id: "maths-class7-ch10-009",
          question: {
            en: "When a bracket is preceded by a minus sign, what happens to the signs inside?",
            hi: "कोष्ठक के आगे ऋण चिह्न होने पर भीतर के पदों के चिह्नों का क्या होता है?"
          },
          options: [
            { en: "All the signs change", hi: "सभी चिह्न बदल जाते हैं" },
            { en: "Nothing changes", hi: "कुछ नहीं बदलता" },
            { en: "Only the first sign changes", hi: "केवल पहला चिह्न बदलता है" },
            { en: "The value doubles", hi: "कोष्ठक हट जाता है और मान दुगुना होता है" }
          ],
          correctAnswer: { en: "All the signs change", hi: "सभी चिह्न बदल जाते हैं" },
          explanation: {
            en: "-(a - b) = -a + b, so every sign inside flips.",
            hi: "-(a - b) = -a + b, अर्थात प्रत्येक पद का चिह्न बदल जाता है।"
          }
        },
        {
          id: "maths-class7-ch10-010",
          question: {
            en: "What is 3x × 4y?",
            hi: "3x × 4y का मान क्या है?"
          },
          options: [
            "12xy",
            "7xy",
            "12x + y",
            "12"
          ],
          correctAnswer: "12xy",
          explanation: {
            en: "Coefficients 3 × 4 = 12 and variables give xy.",
            hi: "गुणांक 3 × 4 = 12 और चर x × y = xy।"
          }
        },
        {
          id: "maths-class7-ch10-011",
          question: {
            en: "What is 2a × 3a?",
            hi: "2a × 3a का मान क्या है?"
          },
          options: [
            "6a²",
            "5a",
            "6a",
            "5a²"
          ],
          correctAnswer: "6a²",
          explanation: {
            en: "2 × 3 = 6 and a × a = a².",
            hi: "2 × 3 = 6 और a × a = a²।"
          }
        },
        {
          id: "maths-class7-ch10-012",
          question: {
            en: "What is (-3x) × 5y?",
            hi: "(-3x) × 5y का मान क्या है?"
          },
          options: [
            "-15xy",
            "15xy",
            "-8xy",
            "2xy"
          ],
          correctAnswer: "-15xy",
          explanation: {
            en: "-3 × 5 = -15 and x × y = xy.",
            hi: "-3 × 5 = -15 और x × y = xy।"
          }
        },
        {
          id: "maths-class7-ch10-013",
          question: {
            en: "What is (-2a) × (-4b)?",
            hi: "(-2a) × (-4b) का मान क्या है?"
          },
          options: [
            "8ab",
            "-8ab",
            "-6ab",
            "6ab"
          ],
          correctAnswer: "8ab",
          explanation: {
            en: "Two negatives multiply to a positive: 8ab.",
            hi: "दो ऋणात्मक का गुणनफल धनात्मक होता है: 8ab।"
          }
        },
        {
          id: "maths-class7-ch10-014",
          question: {
            en: "What is x² × x³?",
            hi: "x² × x³ का मान क्या है?"
          },
          options: [
            "x⁵",
            "x⁶",
            "x",
            "2x⁵"
          ],
          correctAnswer: "x⁵",
          explanation: {
            en: "Exponents add: x^(2+3) = x⁵.",
            hi: "समान आधार की घातें जुड़ती हैं: x^(2+3) = x⁵।"
          }
        },
        {
          id: "maths-class7-ch10-015",
          question: {
            en: "What is 3x² × 2x⁴?",
            hi: "3x² × 2x⁴ का मान क्या है?"
          },
          options: [
            "6x⁶",
            "6x⁸",
            "5x⁶",
            "6x²"
          ],
          correctAnswer: "6x⁶",
          explanation: {
            en: "3 × 2 = 6 and x² × x⁴ = x⁶.",
            hi: "3 × 2 = 6 और x² × x⁴ = x⁶।"
          }
        },
        {
          id: "maths-class7-ch10-016",
          question: {
            en: "Expand 2(3x + 4).",
            hi: "2(3x + 4) का विस्तार क्या है?"
          },
          options: [
            "6x + 8",
            "6x + 4",
            "5x + 6",
            "6x + 6"
          ],
          correctAnswer: "6x + 8",
          explanation: {
            en: "2 × 3x = 6x and 2 × 4 = 8.",
            hi: "2 × 3x = 6x और 2 × 4 = 8।"
          }
        },
        {
          id: "maths-class7-ch10-017",
          question: {
            en: "Expand x(x + 5).",
            hi: "x(x + 5) का विस्तार क्या है?"
          },
          options: [
            "x² + 5x",
            "x + 5x",
            "x² + 5",
            "6x"
          ],
          correctAnswer: "x² + 5x",
          explanation: {
            en: "x × x = x² and x × 5 = 5x.",
            hi: "x × x = x² और x × 5 = 5x।"
          }
        },
        {
          id: "maths-class7-ch10-018",
          question: {
            en: "Expand 3a(2a - 1).",
            hi: "3a(2a - 1) का विस्तार क्या है?"
          },
          options: [
            "6a² - 3a",
            "6a² - 1",
            "5a² - 3a",
            "6a - 3a"
          ],
          correctAnswer: "6a² - 3a",
          explanation: {
            en: "3a × 2a = 6a² and 3a × (-1) = -3a.",
            hi: "3a × 2a = 6a² और 3a × (-1) = -3a।"
          }
        },
        {
          id: "maths-class7-ch10-019",
          question: {
            en: "Expand -2x(x - 3).",
            hi: "-2x(x - 3) का विस्तार क्या है?"
          },
          options: [
            "-2x² + 6x",
            "-2x² - 6x",
            "2x² + 6x",
            "-2x² + 3x"
          ],
          correctAnswer: "-2x² + 6x",
          explanation: {
            en: "-2x × x = -2x² and -2x × (-3) = +6x.",
            hi: "-2x × x = -2x² और -2x × (-3) = +6x।"
          }
        },
        {
          id: "maths-class7-ch10-020",
          question: {
            en: "Expand (x + 2)(x + 3).",
            hi: "(x + 2)(x + 3) का विस्तार क्या है?"
          },
          options: [
            "x² + 5x + 6",
            "x² + 6x + 5",
            "x² + 5x + 5",
            "x² + 6"
          ],
          correctAnswer: "x² + 5x + 6",
          explanation: {
            en: "x² + 3x + 2x + 6 = x² + 5x + 6.",
            hi: "x² + 3x + 2x + 6 = x² + 5x + 6।"
          }
        },
        {
          id: "maths-class7-ch10-021",
          question: {
            en: "Expand (x + 1)(x + 4).",
            hi: "(x + 1)(x + 4) का विस्तार क्या है?"
          },
          options: [
            "x² + 5x + 4",
            "x² + 4x + 5",
            "x² + 5x + 5",
            "x² + 4x + 4"
          ],
          correctAnswer: "x² + 5x + 4",
          explanation: {
            en: "x² + 4x + x + 4 = x² + 5x + 4.",
            hi: "x² + 4x + x + 4 = x² + 5x + 4।"
          }
        },
        {
          id: "maths-class7-ch10-022",
          question: {
            en: "Expand (x - 2)(x + 2).",
            hi: "(x - 2)(x + 2) का विस्तार क्या है?"
          },
          options: [
            "x² - 4",
            "x² + 4",
            "x² - 4x",
            "x² + 4x - 4"
          ],
          correctAnswer: "x² - 4",
          explanation: {
            en: "This is (a - b)(a + b) = a² - b², giving x² - 4.",
            hi: "यह (a - b)(a + b) = a² - b² का रूप है, अतः x² - 4।"
          }
        },
        {
          id: "maths-class7-ch10-023",
          question: {
            en: "What is the expansion of (a + b)²?",
            hi: "(a + b)² का प्रसार क्या है?"
          },
          options: [
            "a² + 2ab + b²",
            "a² + b²",
            "a² - 2ab + b²",
            "2a + 2b"
          ],
          correctAnswer: "a² + 2ab + b²",
          explanation: {
            en: "(a + b)² = a² + 2ab + b².",
            hi: "(a + b)² = a² + 2ab + b²।"
          }
        },
        {
          id: "maths-class7-ch10-024",
          question: {
            en: "What is the expansion of (a - b)²?",
            hi: "(a - b)² का प्रसार क्या है?"
          },
          options: [
            "a² - 2ab + b²",
            "a² - b²",
            "a² + 2ab + b²",
            "a² + b²"
          ],
          correctAnswer: "a² - 2ab + b²",
          explanation: {
            en: "(a - b)² = a² - 2ab + b².",
            hi: "(a - b)² = a² - 2ab + b²।"
          }
        },
        {
          id: "maths-class7-ch10-025",
          question: {
            en: "What is (a + b)(a - b)?",
            hi: "(a + b)(a - b) का मान क्या है?"
          },
          options: [
            "a² - b²",
            "a² + b²",
            "a² - 2ab + b²",
            "a² + 2ab + b²"
          ],
          correctAnswer: "a² - b²",
          explanation: {
            en: "The middle terms cancel, leaving a² - b².",
            hi: "मध्य पद कट जाते हैं और a² - b² बचता है।"
          }
        },
        {
          id: "maths-class7-ch10-026",
          question: {
            en: "Expand (x + 3)².",
            hi: "(x + 3)² का प्रसार क्या है?"
          },
          options: [
            "x² + 6x + 9",
            "x² + 9",
            "x² + 3x + 9",
            "x² + 6x + 6"
          ],
          correctAnswer: "x² + 6x + 9",
          explanation: {
            en: "x² + 2·x·3 + 3² = x² + 6x + 9.",
            hi: "x² + 2·x·3 + 3² = x² + 6x + 9।"
          }
        },
        {
          id: "maths-class7-ch10-027",
          question: {
            en: "Expand (x - 5)².",
            hi: "(x - 5)² का प्रसार क्या है?"
          },
          options: [
            "x² - 10x + 25",
            "x² - 25",
            "x² + 10x + 25",
            "x² - 5x + 25"
          ],
          correctAnswer: "x² - 10x + 25",
          explanation: {
            en: "x² - 2·x·5 + 5² = x² - 10x + 25.",
            hi: "x² - 2·x·5 + 5² = x² - 10x + 25।"
          }
        },
        {
          id: "maths-class7-ch10-028",
          question: {
            en: "Using an identity, what is 101 × 99?",
            hi: "पहचान का उपयोग कर 101 × 99 का मान क्या है?"
          },
          options: [
            "9999",
            "9990",
            "10000",
            "9909"
          ],
          correctAnswer: "9999",
          explanation: {
            en: "(100 + 1)(100 - 1) = 10000 - 1 = 9999.",
            hi: "(100 + 1)(100 - 1) = 100² - 1² = 10000 - 1 = 9999।"
          }
        },
        {
          id: "maths-class7-ch10-029",
          question: {
            en: "Using an identity, what is 102²?",
            hi: "पहचान का उपयोग कर 102² का मान क्या है?"
          },
          options: [
            "10404",
            "10004",
            "10440",
            "1024"
          ],
          correctAnswer: "10404",
          explanation: {
            en: "(100 + 2)² = 10000 + 400 + 4 = 10404.",
            hi: "(100 + 2)² = 10000 + 400 + 4 = 10404।"
          }
        },
        {
          id: "maths-class7-ch10-030",
          question: {
            en: "What is 6x² ÷ 3x?",
            hi: "6x² ÷ 3x का मान क्या है?"
          },
          options: [
            "2x",
            "2x²",
            "3x",
            "2"
          ],
          correctAnswer: "2x",
          explanation: {
            en: "6 ÷ 3 = 2 and x² ÷ x = x.",
            hi: "6 ÷ 3 = 2 और x² ÷ x = x।"
          }
        },
        {
          id: "maths-class7-ch10-031",
          question: {
            en: "What is 12a³ ÷ 4a?",
            hi: "12a³ ÷ 4a का मान क्या है?"
          },
          options: [
            "3a²",
            "3a",
            "8a²",
            "3a³"
          ],
          correctAnswer: "3a²",
          explanation: {
            en: "12 ÷ 4 = 3 and a³ ÷ a = a².",
            hi: "12 ÷ 4 = 3 और a³ ÷ a = a²।"
          }
        },
        {
          id: "maths-class7-ch10-032",
          question: {
            en: "What is -15x⁴ ÷ 5x²?",
            hi: "-15x⁴ ÷ 5x² का मान क्या है?"
          },
          options: [
            "-3x²",
            "3x²",
            "-3x⁶",
            "-10x²"
          ],
          correctAnswer: "-3x²",
          explanation: {
            en: "-15 ÷ 5 = -3 and x⁴ ÷ x² = x².",
            hi: "-15 ÷ 5 = -3 और x⁴ ÷ x² = x²।"
          }
        },
        {
          id: "maths-class7-ch10-033",
          question: {
            en: "What is (4x + 8) ÷ 4?",
            hi: "(4x + 8) ÷ 4 का मान क्या है?"
          },
          options: [
            "x + 2",
            "x + 8",
            "4x + 2",
            "x + 4"
          ],
          correctAnswer: "x + 2",
          explanation: {
            en: "Divide each term by 4: x and 2.",
            hi: "प्रत्येक पद को 4 से भाग: 4x/4 = x और 8/4 = 2।"
          }
        },
        {
          id: "maths-class7-ch10-034",
          question: {
            en: "What is (6x² + 9x) ÷ 3x?",
            hi: "(6x² + 9x) ÷ 3x का मान क्या है?"
          },
          options: [
            "2x + 3",
            "2x + 9",
            "2x² + 3",
            "3x + 2"
          ],
          correctAnswer: "2x + 3",
          explanation: {
            en: "6x²/3x = 2x and 9x/3x = 3.",
            hi: "6x²/3x = 2x और 9x/3x = 3।"
          }
        },
        {
          id: "maths-class7-ch10-035",
          question: {
            en: "What is the common factor that can be taken out of 6x + 9?",
            hi: "व्यंजक 6x + 9 का महत्तम समापवर्तक गुणनखंड क्या है?"
          },
          options: [
            "3",
            "6",
            "9",
            "x"
          ],
          correctAnswer: "3",
          explanation: {
            en: "The HCF of 6 and 9 is 3, so 6x + 9 = 3(2x + 3).",
            hi: "6 और 9 का महत्तम समापवर्तक 3 है, अतः 6x + 9 = 3(2x + 3)।"
          }
        },
        {
          id: "maths-class7-ch10-036",
          question: {
            en: "Factorise x² + 5x.",
            hi: "x² + 5x का गुणनखंडन क्या है?"
          },
          options: [
            "x(x + 5)",
            "x(x + 5x)",
            "5x(x + 1)",
            "x² (1 + 5)"
          ],
          correctAnswer: "x(x + 5)",
          explanation: {
            en: "x is common to both terms, giving x(x + 5).",
            hi: "दोनों पदों में x उभयनिष्ठ है, अतः x(x + 5)।"
          }
        },
        {
          id: "maths-class7-ch10-037",
          question: {
            en: "Factorise 4a + 8b.",
            hi: "4a + 8b का गुणनखंडन क्या है?"
          },
          options: [
            "4(a + 2b)",
            "4(a + 8b)",
            "8(a + b)",
            "2(2a + 8b)"
          ],
          correctAnswer: "4(a + 2b)",
          explanation: {
            en: "The common factor is 4, giving 4(a + 2b).",
            hi: "उभयनिष्ठ गुणनखंड 4 है, अतः 4(a + 2b)।"
          }
        },
        {
          id: "maths-class7-ch10-038",
          question: {
            en: "If x = 2 and y = 3, what is the value of 2x + 3y?",
            hi: "यदि x = 2 और y = 3 हों, तो 2x + 3y का मान क्या होगा?"
          },
          options: [
            "13",
            "12",
            "10",
            "23"
          ],
          correctAnswer: "13",
          explanation: {
            en: "2(2) + 3(3) = 4 + 9 = 13.",
            hi: "2(2) + 3(3) = 4 + 9 = 13।"
          }
        },
        {
          id: "maths-class7-ch10-039",
          question: {
            en: "If x = 3, what is the value of x² + 2x + 1?",
            hi: "यदि x = 3 हो, तो x² + 2x + 1 का मान क्या होगा?"
          },
          options: [
            "16",
            "14",
            "10",
            "13"
          ],
          correctAnswer: "16",
          explanation: {
            en: "9 + 6 + 1 = 16.",
            hi: "9 + 6 + 1 = 16।"
          }
        },
        {
          id: "maths-class7-ch10-040",
          question: {
            en: "If a = 4 and b = 2, what is a² - b²?",
            hi: "यदि a = 4 और b = 2 हों, तो a² - b² का मान क्या होगा?"
          },
          options: [
            "12",
            "4",
            "8",
            "20"
          ],
          correctAnswer: "12",
          explanation: {
            en: "16 - 4 = 12.",
            hi: "16 - 4 = 12।"
          }
        },
        {
          id: "maths-class7-ch10-041",
          question: {
            en: "If x = -2, what is the value of x² + 3x?",
            hi: "यदि x = -2 हो, तो x² + 3x का मान क्या होगा?"
          },
          options: [
            "-2",
            "10",
            "2",
            "-10"
          ],
          correctAnswer: "-2",
          explanation: {
            en: "4 + (-6) = -2.",
            hi: "4 + (-6) = -2।"
          }
        },
        {
          id: "maths-class7-ch10-042",
          question: {
            en: "What is the degree of the term 3x²y?",
            hi: "व्यंजक 3x²y की घात (डिग्री) क्या है?"
          },
          options: [
            "3",
            "2",
            "1",
            "6"
          ],
          correctAnswer: "3",
          explanation: {
            en: "Add the powers of the variables: 2 + 1 = 3.",
            hi: "चरों की घातों का योग: 2 + 1 = 3।"
          }
        },
        {
          id: "maths-class7-ch10-043",
          question: {
            en: "What is the degree of the expression x³ + 2x² + 5?",
            hi: "व्यंजक x³ + 2x² + 5 की घात क्या है?"
          },
          options: [
            "3",
            "2",
            "5",
            "6"
          ],
          correctAnswer: "3",
          explanation: {
            en: "The highest power is x³, so the degree is 3.",
            hi: "सबसे बड़ी घात वाला पद x³ है, अतः घात 3 है।"
          }
        },
        {
          id: "maths-class7-ch10-044",
          question: {
            en: "A rectangle has length (x + 3) and breadth x. What is its area?",
            hi: "किसी आयत की लंबाई (x + 3) और चौड़ाई x है। उसका क्षेत्रफल क्या होगा?"
          },
          options: [
            "x² + 3x",
            "2x + 3",
            "x² + 3",
            "4x + 6"
          ],
          correctAnswer: "x² + 3x",
          explanation: {
            en: "Area = x(x + 3) = x² + 3x.",
            hi: "क्षेत्रफल = x(x + 3) = x² + 3x।"
          }
        },
        {
          id: "maths-class7-ch10-045",
          question: {
            en: "A square has side (x + 2). What is its area?",
            hi: "किसी वर्ग की भुजा (x + 2) है। उसका क्षेत्रफल क्या होगा?"
          },
          options: [
            "x² + 4x + 4",
            "x² + 4",
            "4x + 8",
            "x² + 2x + 4"
          ],
          correctAnswer: "x² + 4x + 4",
          explanation: {
            en: "(x + 2)² = x² + 4x + 4.",
            hi: "(x + 2)² = x² + 4x + 4।"
          }
        },
        {
          id: "maths-class7-ch10-046",
          question: {
            en: "A rectangle has length (x + 5) and breadth (x + 1). What is its perimeter?",
            hi: "किसी आयत की लंबाई (x + 5) और चौड़ाई (x + 1) है। उसकी परिमाप क्या होगी?"
          },
          options: [
            "4x + 12",
            "2x + 6",
            "x² + 6x + 5",
            "4x + 6"
          ],
          correctAnswer: "4x + 12",
          explanation: {
            en: "2[(x + 5) + (x + 1)] = 2(2x + 6) = 4x + 12.",
            hi: "2[(x + 5) + (x + 1)] = 2(2x + 6) = 4x + 12।"
          }
        },
        {
          id: "maths-class7-ch10-047",
          question: {
            en: "What is 3x + 2x × 4 (mind the order of operations)?",
            hi: "3x + 2x × 4 का मान क्या है (संक्रियाओं का क्रम ध्यान रखें)?"
          },
          options: [
            "11x",
            "20x",
            "24x",
            "9x"
          ],
          correctAnswer: "11x",
          explanation: {
            en: "Multiply first: 2x × 4 = 8x; then 3x + 8x = 11x.",
            hi: "पहले गुणा: 2x × 4 = 8x; फिर 3x + 8x = 11x।"
          }
        },
        {
          id: "maths-class7-ch10-048",
          question: {
            en: "What is (3x + 2x) × 4?",
            hi: "(3x + 2x) × 4 का मान क्या है?"
          },
          options: [
            "20x",
            "11x",
            "24x",
            "5x"
          ],
          correctAnswer: "20x",
          explanation: {
            en: "Brackets first: 5x; then 5x × 4 = 20x.",
            hi: "कोष्ठक पहले: 5x; फिर 5x × 4 = 20x।"
          }
        },
        {
          id: "maths-class7-ch10-049",
          question: {
            en: "How do you write a + a + a + a in simplest form?",
            hi: "a + a + a + a को सरल रूप में कैसे लिखेंगे?"
          },
          options: [
            "4a",
            "a⁴",
            "4 + a",
            "a + 4"
          ],
          correctAnswer: "4a",
          explanation: {
            en: "Adding a four times gives 4a.",
            hi: "a को चार बार जोड़ने पर 4a मिलता है।"
          }
        },
        {
          id: "maths-class7-ch10-050",
          question: {
            en: "How do you write a × a × a × a in simplest form?",
            hi: "a × a × a × a को सरल रूप में कैसे लिखेंगे?"
          },
          options: [
            "a⁴",
            "4a",
            "a + 4",
            "4a⁴"
          ],
          correctAnswer: "a⁴",
          explanation: {
            en: "Multiplying a four times gives a⁴.",
            hi: "a को चार बार गुणा करने पर a⁴ मिलता है।"
          }
        }
          ]
        },
        {
          id: "laws-of-exponents",
          name: {
            en: "Chapter 11 · Laws of Exponents",
            hi: "अध्याय 11 · घातांक के नियम"
          },
          questions: [
        {
          id: "maths-class7-ch11-001",
          question: {
            en: "What does the first law of exponents, a^m × a^n, give?",
            hi: "घातांक का पहला नियम a^m × a^n क्या देता है?"
          },
          options: [
            "a^(m+n)",
            "a^(m-n)",
            "a^(mn)",
            "a^(m/n)"
          ],
          correctAnswer: "a^(m+n)",
          explanation: {
            en: "Multiplying powers of the same base adds the exponents.",
            hi: "समान आधार की घातों को गुणा करने पर घातांक जुड़ते हैं।"
          }
        },
        {
          id: "maths-class7-ch11-002",
          question: {
            en: "What is a^m ÷ a^n equal to?",
            hi: "a^m ÷ a^n किसके बराबर होता है?"
          },
          options: [
            "a^(m-n)",
            "a^(m+n)",
            "a^(mn)",
            "a^(n-m)"
          ],
          correctAnswer: "a^(m-n)",
          explanation: {
            en: "Dividing powers of the same base subtracts the exponents.",
            hi: "समान आधार की घातों को भाग देने पर घातांक घटते हैं।"
          }
        },
        {
          id: "maths-class7-ch11-003",
          question: {
            en: "What is (a^m)^n equal to?",
            hi: "(a^m)^n किसके बराबर होता है?"
          },
          options: [
            "a^(mn)",
            "a^(m+n)",
            "a^(m-n)",
            "a^m × a^n"
          ],
          correctAnswer: "a^(mn)",
          explanation: {
            en: "A power raised to a power multiplies the exponents.",
            hi: "घात की घात लेने पर घातांक गुणा होते हैं।"
          }
        },
        {
          id: "maths-class7-ch11-004",
          question: {
            en: "What is (ab)^m equal to?",
            hi: "(ab)^m किसके बराबर होता है?"
          },
          options: [
            "a^m × b^m",
            "a^m + b^m",
            "(a+b)^m",
            "a^(bm)"
          ],
          correctAnswer: "a^m × b^m",
          explanation: {
            en: "The power of a product applies to each factor.",
            hi: "गुणनफल की घात प्रत्येक गुणनखंड पर लगती है।"
          }
        },
        {
          id: "maths-class7-ch11-005",
          question: {
            en: "What is (a/b)^m equal to?",
            hi: "(a/b)^m किसके बराबर होता है?"
          },
          options: [
            "a^m / b^m",
            "a^m - b^m",
            "(a-b)^m",
            "a^m × b^m"
          ],
          correctAnswer: "a^m / b^m",
          explanation: {
            en: "The power of a quotient applies to numerator and denominator.",
            hi: "भागफल की घात अंश और हर दोनों पर लगती है।"
          }
        },
        {
          id: "maths-class7-ch11-006",
          question: {
            en: "What is the value of a^0 (where a is not zero)?",
            hi: "a^0 का मान क्या होता है (a ≠ 0)?"
          },
          options: [
            "1",
            "0",
            "a",
            { en: "Undefined", hi: "परिभाषित नहीं" }
          ],
          correctAnswer: "1",
          explanation: {
            en: "Any non-zero number to the power zero is 1.",
            hi: "किसी भी अशून्य संख्या की शून्य घात 1 होती है।"
          }
        },
        {
          id: "maths-class7-ch11-007",
          question: {
            en: "What is a^(-m) equal to?",
            hi: "a^(-m) किसके बराबर होता है?"
          },
          options: [
            "1/a^m",
            "-a^m",
            "a^m",
            "-1/a^m"
          ],
          correctAnswer: "1/a^m",
          explanation: {
            en: "A negative exponent means taking the reciprocal.",
            hi: "ऋणात्मक घातांक का अर्थ है व्युत्क्रम लेना।"
          }
        },
        {
          id: "maths-class7-ch11-008",
          question: {
            en: "What is the value of 2^(-3)?",
            hi: "2^(-3) का मान क्या है?"
          },
          options: [
            "1/8",
            "-8",
            "8",
            "-1/8"
          ],
          correctAnswer: "1/8",
          explanation: {
            en: "2^(-3) = 1/2³ = 1/8.",
            hi: "2^(-3) = 1/2³ = 1/8।"
          }
        },
        {
          id: "maths-class7-ch11-009",
          question: {
            en: "What is the value of 5^(-2)?",
            hi: "5^(-2) का मान क्या है?"
          },
          options: [
            "1/25",
            "-25",
            "25",
            "-1/25"
          ],
          correctAnswer: "1/25",
          explanation: {
            en: "5^(-2) = 1/5² = 1/25.",
            hi: "5^(-2) = 1/5² = 1/25।"
          }
        },
        {
          id: "maths-class7-ch11-010",
          question: {
            en: "What is the value of 10^(-1)?",
            hi: "10^(-1) का मान क्या है?"
          },
          options: [
            "1/10",
            "-10",
            "10",
            "-0.1"
          ],
          correctAnswer: "1/10",
          explanation: {
            en: "10^(-1) = 1/10 = 0.1.",
            hi: "10^(-1) = 1/10 = 0.1।"
          }
        },
        {
          id: "maths-class7-ch11-011",
          question: {
            en: "What is the value of (1/2)^(-1)?",
            hi: "(1/2)^(-1) का मान क्या है?"
          },
          options: [
            "2",
            "1/2",
            "-2",
            "-1/2"
          ],
          correctAnswer: "2",
          explanation: {
            en: "A negative exponent gives the reciprocal, so it is 2.",
            hi: "ऋणात्मक घातांक व्युत्क्रम देता है, अतः (1/2)^(-1) = 2।"
          }
        },
        {
          id: "maths-class7-ch11-012",
          question: {
            en: "What is the value of (2/3)^(-2)?",
            hi: "(2/3)^(-2) का मान क्या है?"
          },
          options: [
            "9/4",
            "4/9",
            "-9/4",
            "6"
          ],
          correctAnswer: "9/4",
          explanation: {
            en: "Take the reciprocal 3/2, then square it: 9/4.",
            hi: "पहले व्युत्क्रम 3/2, फिर वर्ग: 9/4।"
          }
        },
        {
          id: "maths-class7-ch11-013",
          question: {
            en: "What is 3^5 × 3^2 equal to?",
            hi: "3^5 × 3^2 किसके बराबर है?"
          },
          options: [
            "3^7",
            "3^10",
            "9^7",
            "3^3"
          ],
          correctAnswer: "3^7",
          explanation: {
            en: "Exponents add: 3^(5+2) = 3^7.",
            hi: "घातांक जुड़ते हैं: 3^(5+2) = 3^7।"
          }
        },
        {
          id: "maths-class7-ch11-014",
          question: {
            en: "What is 7^8 ÷ 7^5 equal to?",
            hi: "7^8 ÷ 7^5 किसके बराबर है?"
          },
          options: [
            "7^3",
            "7^13",
            "7^40",
            "1^3"
          ],
          correctAnswer: "7^3",
          explanation: {
            en: "Exponents subtract: 7^(8-5) = 7^3.",
            hi: "घातांक घटते हैं: 7^(8-5) = 7^3।"
          }
        },
        {
          id: "maths-class7-ch11-015",
          question: {
            en: "What is (5^2)^3 equal to?",
            hi: "(5^2)^3 किसके बराबर है?"
          },
          options: [
            "5^6",
            "5^5",
            "5^8",
            "25^3"
          ],
          correctAnswer: "5^6",
          explanation: {
            en: "Exponents multiply: 5^(2×3) = 5^6.",
            hi: "घातांक गुणा होते हैं: 5^(2×3) = 5^6।"
          }
        },
        {
          id: "maths-class7-ch11-016",
          question: {
            en: "What is 2^4 × 3^4 equal to?",
            hi: "2^4 × 3^4 किसके बराबर है?"
          },
          options: [
            "6^4",
            "6^8",
            "5^4",
            "6^16"
          ],
          correctAnswer: "6^4",
          explanation: {
            en: "With equal exponents the bases multiply: 6^4.",
            hi: "समान घातांक होने पर आधार गुणा: (2×3)^4 = 6^4।"
          }
        },
        {
          id: "maths-class7-ch11-017",
          question: {
            en: "What is 10^6 ÷ 5^6 equal to?",
            hi: "10^6 ÷ 5^6 किसके बराबर है?"
          },
          options: [
            "2^6",
            "2^1",
            "5^6",
            "2^12"
          ],
          correctAnswer: "2^6",
          explanation: {
            en: "With equal exponents the bases divide: (10/5)^6 = 2^6.",
            hi: "समान घातांक होने पर आधार भाग: (10/5)^6 = 2^6।"
          }
        },
        {
          id: "maths-class7-ch11-018",
          question: {
            en: "What is 2^3 × 2^4 ÷ 2^5 equal to?",
            hi: "2^3 × 2^4 ÷ 2^5 किसके बराबर है?"
          },
          options: [
            "2^2",
            "2^12",
            "2^7",
            "2^1"
          ],
          correctAnswer: "2^2",
          explanation: {
            en: "3 + 4 - 5 = 2, so 2^2.",
            hi: "3 + 4 - 5 = 2, अतः 2^2।"
          }
        },
        {
          id: "maths-class7-ch11-019",
          question: {
            en: "What is the numerical value of 2^3 × 2^4 ÷ 2^5?",
            hi: "2^3 × 2^4 ÷ 2^5 का संख्यात्मक मान क्या है?"
          },
          options: [
            "4",
            "2",
            "8",
            "16"
          ],
          correctAnswer: "4",
          explanation: {
            en: "2^2 = 4.",
            hi: "2^2 = 4।"
          }
        },
        {
          id: "maths-class7-ch11-020",
          question: {
            en: "What is (3^2)^2 × 3 equal to?",
            hi: "(3^2)^2 × 3 किसके बराबर है?"
          },
          options: [
            "3^5",
            "3^4",
            "3^6",
            "3^7"
          ],
          correctAnswer: "3^5",
          explanation: {
            en: "(3^2)^2 = 3^4; then 3^4 × 3 = 3^5.",
            hi: "(3^2)^2 = 3^4; फिर 3^4 × 3^1 = 3^5।"
          }
        },
        {
          id: "maths-class7-ch11-021",
          question: {
            en: "What is a^5 ÷ a^5 (a not zero)?",
            hi: "a^5 ÷ a^5 का मान क्या है (a ≠ 0)?"
          },
          options: [
            "1",
            "0",
            "a",
            "a^10"
          ],
          correctAnswer: "1",
          explanation: {
            en: "a^(5-5) = a^0 = 1.",
            hi: "a^(5-5) = a^0 = 1।"
          }
        },
        {
          id: "maths-class7-ch11-022",
          question: {
            en: "What is x^7 ÷ x^9 equal to?",
            hi: "x^7 ÷ x^9 किसके बराबर है?"
          },
          options: [
            "x^(-2)",
            "x^2",
            "x^16",
            "x^(-16)"
          ],
          correctAnswer: "x^(-2)",
          explanation: {
            en: "7 - 9 = -2, so x^(-2), that is 1/x².",
            hi: "7 - 9 = -2, अतः x^(-2) अर्थात 1/x²।"
          }
        },
        {
          id: "maths-class7-ch11-023",
          question: {
            en: "What is the value of (2^3)^(-1)?",
            hi: "(2^3)^(-1) का मान क्या है?"
          },
          options: [
            "1/8",
            "8",
            "-8",
            "1/6"
          ],
          correctAnswer: "1/8",
          explanation: {
            en: "2^3 = 8; its reciprocal is 1/8.",
            hi: "2^3 = 8; उसका व्युत्क्रम 1/8।"
          }
        },
        {
          id: "maths-class7-ch11-024",
          question: {
            en: "What is 2^(-2) × 2^5 equal to?",
            hi: "2^(-2) × 2^5 किसके बराबर है?"
          },
          options: [
            "2^3",
            "2^7",
            "2^(-10)",
            "2^(-7)"
          ],
          correctAnswer: "2^3",
          explanation: {
            en: "-2 + 5 = 3, so 2^3 = 8.",
            hi: "-2 + 5 = 3, अतः 2^3 = 8।"
          }
        },
        {
          id: "maths-class7-ch11-025",
          question: {
            en: "What is 3^4 ÷ 3^(-2) equal to?",
            hi: "3^4 ÷ 3^(-2) किसके बराबर है?"
          },
          options: [
            "3^6",
            "3^2",
            "3^(-8)",
            "3^(-6)"
          ],
          correctAnswer: "3^6",
          explanation: {
            en: "4 - (-2) = 6, so 3^6.",
            hi: "4 - (-2) = 6, अतः 3^6।"
          }
        },
        {
          id: "maths-class7-ch11-026",
          question: {
            en: "What does the standard form of a number look like?",
            hi: "किसी संख्या का मानक रूप कैसा होता है?"
          },
          options: [
            { en: "A number between 1 and 10 times a power of 10", hi: "1 और 10 के बीच की संख्या × 10 की घात" },
            { en: "Any number times 10", hi: "कोई भी संख्या × 10" },
            { en: "Only a power of 10", hi: "केवल 10 की घात" },
            { en: "The sum of two numbers", hi: "दो संख्याओं का योग" }
          ],
          correctAnswer: { en: "A number between 1 and 10 times a power of 10", hi: "1 और 10 के बीच की संख्या × 10 की घात" },
          explanation: {
            en: "In standard form the coefficient lies between 1 and 10, like 5.6 × 10^4.",
            hi: "मानक रूप में गुणक 1 से 10 के बीच होता है, जैसे 5.6 × 10^4।"
          }
        },
        {
          id: "maths-class7-ch11-027",
          question: {
            en: "What is 4500 in standard form?",
            hi: "4500 का मानक रूप क्या है?"
          },
          options: [
            "4.5 × 10^3",
            "45 × 10^2",
            "4.5 × 10^2",
            "0.45 × 10^4"
          ],
          correctAnswer: "4.5 × 10^3",
          explanation: {
            en: "4500 = 4.5 × 1000 = 4.5 × 10^3.",
            hi: "4500 = 4.5 × 1000 = 4.5 × 10^3।"
          }
        },
        {
          id: "maths-class7-ch11-028",
          question: {
            en: "What is 68000 in standard form?",
            hi: "68000 का मानक रूप क्या है?"
          },
          options: [
            "6.8 × 10^4",
            "68 × 10^3",
            "6.8 × 10^3",
            "0.68 × 10^5"
          ],
          correctAnswer: "6.8 × 10^4",
          explanation: {
            en: "68000 = 6.8 × 10^4.",
            hi: "68000 = 6.8 × 10^4।"
          }
        },
        {
          id: "maths-class7-ch11-029",
          question: {
            en: "What is 0.0004 in standard form?",
            hi: "0.0004 का मानक रूप क्या है?"
          },
          options: [
            "4 × 10^(-4)",
            "4 × 10^4",
            "4 × 10^(-3)",
            "0.4 × 10^(-3)"
          ],
          correctAnswer: "4 × 10^(-4)",
          explanation: {
            en: "Moving the point 4 places right gives 4, so 4 × 10^(-4).",
            hi: "दशमलव को दाईं ओर 4 स्थान ले जाने पर 4 मिलता है, अतः 4 × 10^(-4)।"
          }
        },
        {
          id: "maths-class7-ch11-030",
          question: {
            en: "What is 0.025 in standard form?",
            hi: "0.025 का मानक रूप क्या है?"
          },
          options: [
            "2.5 × 10^(-2)",
            "2.5 × 10^2",
            "25 × 10^(-3)",
            "2.5 × 10^(-3)"
          ],
          correctAnswer: "2.5 × 10^(-2)",
          explanation: {
            en: "0.025 = 2.5 × 10^(-2).",
            hi: "0.025 = 2.5 × 10^(-2)।"
          }
        },
        {
          id: "maths-class7-ch11-031",
          question: {
            en: "What is the usual form of 7.2 × 10^3?",
            hi: "7.2 × 10^3 का सामान्य रूप क्या है?"
          },
          options: [
            "7200",
            "720",
            "72000",
            "7.2"
          ],
          correctAnswer: "7200",
          explanation: {
            en: "7.2 × 1000 = 7200.",
            hi: "7.2 × 1000 = 7200।"
          }
        },
        {
          id: "maths-class7-ch11-032",
          question: {
            en: "What is the usual form of 3 × 10^(-2)?",
            hi: "3 × 10^(-2) का सामान्य रूप क्या है?"
          },
          options: [
            "0.03",
            "0.3",
            "300",
            "0.003"
          ],
          correctAnswer: "0.03",
          explanation: {
            en: "3 ÷ 100 = 0.03.",
            hi: "3 ÷ 100 = 0.03।"
          }
        },
        {
          id: "maths-class7-ch11-033",
          question: {
            en: "What is the value of 10^0?",
            hi: "10^0 का मान क्या है?"
          },
          options: [
            "1",
            "0",
            "10",
            "100"
          ],
          correctAnswer: "1",
          explanation: {
            en: "Any non-zero number to the power zero is 1.",
            hi: "किसी भी अशून्य संख्या की शून्य घात 1 होती है।"
          }
        },
        {
          id: "maths-class7-ch11-034",
          question: {
            en: "What is the value of (-1)^50?",
            hi: "(-1)^50 का मान क्या है?"
          },
          options: [
            "1",
            "-1",
            "50",
            "-50"
          ],
          correctAnswer: "1",
          explanation: {
            en: "The exponent is even, so the value is 1.",
            hi: "घातांक सम है, अतः मान 1 है।"
          }
        },
        {
          id: "maths-class7-ch11-035",
          question: {
            en: "What is the value of (-1)^51?",
            hi: "(-1)^51 का मान क्या है?"
          },
          options: [
            "-1",
            "1",
            "51",
            "-51"
          ],
          correctAnswer: "-1",
          explanation: {
            en: "The exponent is odd, so the value is -1.",
            hi: "घातांक विषम है, अतः मान -1 है।"
          }
        },
        {
          id: "maths-class7-ch11-036",
          question: {
            en: "What is the value of (-2)^5?",
            hi: "(-2)^5 का मान क्या है?"
          },
          options: [
            "-32",
            "32",
            "-10",
            "10"
          ],
          correctAnswer: "-32",
          explanation: {
            en: "An odd power keeps the negative sign: -32.",
            hi: "विषम घात होने पर चिह्न ऋणात्मक रहता है: -32।"
          }
        },
        {
          id: "maths-class7-ch11-037",
          question: {
            en: "What is the value of (-3)^4?",
            hi: "(-3)^4 का मान क्या है?"
          },
          options: [
            "81",
            "-81",
            "12",
            "-12"
          ],
          correctAnswer: "81",
          explanation: {
            en: "An even power gives a positive result: 81.",
            hi: "सम घात होने पर परिणाम धनात्मक: 81।"
          }
        },
        {
          id: "maths-class7-ch11-038",
          question: {
            en: "What is the value of 2^3 + 2^3?",
            hi: "2^3 + 2^3 का मान क्या है?"
          },
          options: [
            "16",
            "64",
            "2^6",
            "8"
          ],
          correctAnswer: "16",
          explanation: {
            en: "8 + 8 = 16; note that exponents do not add when terms are added.",
            hi: "8 + 8 = 16; ध्यान दें कि जोड़ने पर घातांक नहीं जुड़ते।"
          }
        },
        {
          id: "maths-class7-ch11-039",
          question: {
            en: "What is the value of 2^3 × 2^3?",
            hi: "2^3 × 2^3 का मान क्या है?"
          },
          options: [
            "64",
            "16",
            "8",
            "512"
          ],
          correctAnswer: "64",
          explanation: {
            en: "2^(3+3) = 2^6 = 64.",
            hi: "2^(3+3) = 2^6 = 64।"
          }
        },
        {
          id: "maths-class7-ch11-040",
          question: {
            en: "Is a^m + a^n = a^(m+n) correct?",
            hi: "क्या a^m + a^n = a^(m+n) सही है?"
          },
          options: [
            { en: "No, that law applies only to multiplication", hi: "नहीं, यह नियम केवल गुणा पर लागू होता है" },
            { en: "Yes, always correct", hi: "हाँ, हमेशा सही है" },
            { en: "Yes, only for even powers", hi: "हाँ, केवल सम घातों पर" },
            { en: "Yes, only when the base is 2", hi: "हाँ, केवल आधार 2 पर" }
          ],
          correctAnswer: { en: "No, that law applies only to multiplication", hi: "नहीं, यह नियम केवल गुणा पर लागू होता है" },
          explanation: {
            en: "Exponents add only when powers are multiplied, not added.",
            hi: "घातांक केवल गुणा करते समय जुड़ते हैं, जोड़ते समय नहीं।"
          }
        },
        {
          id: "maths-class7-ch11-041",
          question: {
            en: "Write 1024 as a power of 2.",
            hi: "1024 को 2 के घात के रूप में लिखिए।"
          },
          options: [
            "2^10",
            "2^9",
            "2^11",
            "2^8"
          ],
          correctAnswer: "2^10",
          explanation: {
            en: "2^10 = 1024.",
            hi: "2^10 = 1024।"
          }
        },
        {
          id: "maths-class7-ch11-042",
          question: {
            en: "Write 243 as a power of 3.",
            hi: "243 को 3 के घात के रूप में लिखिए।"
          },
          options: [
            "3^5",
            "3^4",
            "3^6",
            "3^3"
          ],
          correctAnswer: "3^5",
          explanation: {
            en: "3^5 = 243.",
            hi: "3^5 = 243।"
          }
        },
        {
          id: "maths-class7-ch11-043",
          question: {
            en: "Write 216 as a power of 6.",
            hi: "216 को 6 के घात के रूप में लिखिए।"
          },
          options: [
            "6^3",
            "6^2",
            "6^4",
            "3^6"
          ],
          correctAnswer: "6^3",
          explanation: {
            en: "6 × 6 × 6 = 216.",
            hi: "6 × 6 × 6 = 216।"
          }
        },
        {
          id: "maths-class7-ch11-044",
          question: {
            en: "How do you write the prime factorisation 2 × 2 × 2 × 3 × 3 in exponent form?",
            hi: "किसी संख्या के अभाज्य गुणनखंडन 2 × 2 × 2 × 3 × 3 को घातांक रूप में कैसे लिखेंगे?"
          },
          options: [
            "2^3 × 3^2",
            "2^2 × 3^3",
            "2^3 + 3^2",
            "6^5"
          ],
          correctAnswer: "2^3 × 3^2",
          explanation: {
            en: "2 appears thrice and 3 twice, so 2^3 × 3^2.",
            hi: "2 तीन बार और 3 दो बार आया है, अतः 2^3 × 3^2।"
          }
        },
        {
          id: "maths-class7-ch11-045",
          question: {
            en: "What is the numerical value of 2^3 × 3^2?",
            hi: "2^3 × 3^2 का संख्यात्मक मान क्या है?"
          },
          options: [
            "72",
            "36",
            "108",
            "62"
          ],
          correctAnswer: "72",
          explanation: {
            en: "8 × 9 = 72.",
            hi: "8 × 9 = 72।"
          }
        },
        {
          id: "maths-class7-ch11-046",
          question: {
            en: "What is x^3 × x^0 equal to (x not zero)?",
            hi: "x^3 × x^0 किसके बराबर है (x ≠ 0)?"
          },
          options: [
            "x^3",
            "x^0",
            "1",
            "x^4"
          ],
          correctAnswer: "x^3",
          explanation: {
            en: "x^0 = 1, so x^3 × 1 = x^3.",
            hi: "x^0 = 1, अतः x^3 × 1 = x^3।"
          }
        },
        {
          id: "maths-class7-ch11-047",
          question: {
            en: "What is (x^2 y^3)^2 equal to?",
            hi: "(x^2 y^3)^2 किसके बराबर है?"
          },
          options: [
            "x^4 y^6",
            "x^4 y^5",
            "x^2 y^6",
            "x^6 y^4"
          ],
          correctAnswer: "x^4 y^6",
          explanation: {
            en: "Each exponent is multiplied by 2, giving x^4 y^6.",
            hi: "प्रत्येक घातांक 2 से गुणा होता है: x^4 y^6।"
          }
        },
        {
          id: "maths-class7-ch11-048",
          question: {
            en: "What is (2x)^3 equal to?",
            hi: "(2x)^3 किसके बराबर है?"
          },
          options: [
            "8x^3",
            "2x^3",
            "6x^3",
            "8x"
          ],
          correctAnswer: "8x^3",
          explanation: {
            en: "The power applies to both: 2^3 × x^3 = 8x^3.",
            hi: "गुणनफल की घात दोनों पर लगती है: 2^3 × x^3 = 8x^3।"
          }
        },
        {
          id: "maths-class7-ch11-049",
          question: {
            en: "What is (3x^2)^2 equal to?",
            hi: "(3x^2)^2 किसके बराबर है?"
          },
          options: [
            "9x^4",
            "6x^4",
            "9x^2",
            "3x^4"
          ],
          correctAnswer: "9x^4",
          explanation: {
            en: "3² = 9 and (x²)² = x^4, giving 9x^4.",
            hi: "3² = 9 और (x²)² = x^4, अतः 9x^4।"
          }
        },
        {
          id: "maths-class7-ch11-050",
          question: {
            en: "The speed of light is about 3 × 10^8 m/s. In which form is this written?",
            hi: "प्रकाश की चाल लगभग 3 × 10^8 मीटर प्रति सेकंड है। यह किस रूप में लिखी गई है?"
          },
          options: [
            { en: "In standard form", hi: "मानक रूप में" },
            { en: "In usual form", hi: "सामान्य रूप में" },
            { en: "In fraction form", hi: "भिन्न रूप में" },
            { en: "In percentage form", hi: "प्रतिशत रूप में" }
          ],
          correctAnswer: { en: "In standard form", hi: "मानक रूप में" },
          explanation: {
            en: "Very large numbers are conveniently written in standard form.",
            hi: "बहुत बड़ी संख्याओं को मानक रूप में लिखना सुविधाजनक होता है।"
          }
        }
          ]
        },
        {
          id: "symmetry",
          name: {
            en: "Chapter 12 · Symmetry",
            hi: "अध्याय 12 · सममिति"
          },
          questions: [
        {
          id: "maths-class7-ch12-001",
          question: {
            en: "What is symmetry?",
            hi: "सममिति किसे कहते हैं?"
          },
          options: [
            { en: "When one part of a figure exactly mirrors the other", hi: "जब आकृति का एक भाग दूसरे भाग की ठीक प्रतिबिंब हो" },
            { en: "When a figure is very large", hi: "जब आकृति बहुत बड़ी हो" },
            { en: "When a figure is circular", hi: "जब आकृति वृत्ताकार हो" },
            { en: "When a figure is coloured", hi: "जब आकृति रंगीन हो" }
          ],
          correctAnswer: { en: "When one part of a figure exactly mirrors the other", hi: "जब आकृति का एक भाग दूसरे भाग की ठीक प्रतिबिंब हो" },
          explanation: {
            en: "In a symmetric figure the two halves mirror each other.",
            hi: "सममित आकृति के दोनों भाग एक-दूसरे के दर्पण प्रतिबिंब होते हैं।"
          }
        },
        {
          id: "maths-class7-ch12-002",
          question: {
            en: "What is the line called on which a figure folds into two matching halves?",
            hi: "जिस रेखा पर मोड़ने से आकृति के दोनों भाग पूरी तरह मिल जाएँ, उसे क्या कहते हैं?"
          },
          options: [
            { en: "The line of symmetry", hi: "सममित रेखा" },
            { en: "A transversal", hi: "तिर्यक रेखा" },
            { en: "A median", hi: "माध्यिका" },
            { en: "A radius", hi: "त्रिज्या" }
          ],
          correctAnswer: { en: "The line of symmetry", hi: "सममित रेखा" },
          explanation: {
            en: "It is called the line or axis of symmetry.",
            hi: "इसे सममित रेखा या सममिति अक्ष कहते हैं।"
          }
        },
        {
          id: "maths-class7-ch12-003",
          question: {
            en: "How many lines of symmetry does a square have?",
            hi: "वर्ग में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "4",
            "2",
            "1",
            "8"
          ],
          correctAnswer: "4",
          explanation: {
            en: "A square has two diagonals and two mid-lines, four in all.",
            hi: "वर्ग में दो विकर्ण और दो मध्य रेखाएँ, कुल 4 सममित रेखाएँ होती हैं।"
          }
        },
        {
          id: "maths-class7-ch12-004",
          question: {
            en: "How many lines of symmetry does a rectangle have?",
            hi: "आयत में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "2",
            "4",
            "1",
            "0"
          ],
          correctAnswer: "2",
          explanation: {
            en: "A rectangle has only its two mid-lines; the diagonals are not lines of symmetry.",
            hi: "आयत में केवल दो मध्य रेखाएँ सममित होती हैं; विकर्ण सममित रेखाएँ नहीं हैं।"
          }
        },
        {
          id: "maths-class7-ch12-005",
          question: {
            en: "How many lines of symmetry does an equilateral triangle have?",
            hi: "समबाहु त्रिभुज में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "3",
            "1",
            "2",
            "0"
          ],
          correctAnswer: "3",
          explanation: {
            en: "One from each vertex, so three in all.",
            hi: "प्रत्येक शीर्ष से एक, अर्थात कुल तीन सममित रेखाएँ।"
          }
        },
        {
          id: "maths-class7-ch12-006",
          question: {
            en: "How many lines of symmetry does an isosceles triangle have?",
            hi: "समद्विबाहु त्रिभुज में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "1",
            "2",
            "3",
            "0"
          ],
          correctAnswer: "1",
          explanation: {
            en: "Only one, from the apex to the midpoint of the base.",
            hi: "केवल एक — शीर्ष से आधार के मध्य बिंदु तक।"
          }
        },
        {
          id: "maths-class7-ch12-007",
          question: {
            en: "How many lines of symmetry does a scalene triangle have?",
            hi: "विषमबाहु त्रिभुज में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "0",
            "1",
            "2",
            "3"
          ],
          correctAnswer: "0",
          explanation: {
            en: "With all sides unequal there is no line of symmetry.",
            hi: "तीनों भुजाएँ असमान होने से कोई सममित रेखा नहीं होती।"
          }
        },
        {
          id: "maths-class7-ch12-008",
          question: {
            en: "How many lines of symmetry does a circle have?",
            hi: "वृत्त में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            { en: "Infinitely many", hi: "अनंत" },
            { en: "1", hi: "1" },
            { en: "2", hi: "2" },
            { en: "4", hi: "4" }
          ],
          correctAnswer: { en: "Infinitely many", hi: "अनंत" },
          explanation: {
            en: "Every diameter is a line of symmetry, so there are infinitely many.",
            hi: "वृत्त का प्रत्येक व्यास एक सममित रेखा है, अतः अनंत रेखाएँ होती हैं।"
          }
        },
        {
          id: "maths-class7-ch12-009",
          question: {
            en: "How many lines of symmetry does a rhombus have?",
            hi: "समचतुर्भुज (रोम्बस) में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "2",
            "4",
            "1",
            "0"
          ],
          correctAnswer: "2",
          explanation: {
            en: "Both diagonals of a rhombus are lines of symmetry.",
            hi: "समचतुर्भुज के दोनों विकर्ण सममित रेखाएँ होते हैं।"
          }
        },
        {
          id: "maths-class7-ch12-010",
          question: {
            en: "How many lines of symmetry does a general parallelogram have?",
            hi: "समांतर चतुर्भुज (जो आयत या समचतुर्भुज न हो) में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "0",
            "1",
            "2",
            "4"
          ],
          correctAnswer: "0",
          explanation: {
            en: "A general parallelogram has no line of symmetry.",
            hi: "सामान्य समांतर चतुर्भुज में कोई सममित रेखा नहीं होती।"
          }
        },
        {
          id: "maths-class7-ch12-011",
          question: {
            en: "How many lines of symmetry does a regular hexagon have?",
            hi: "समषट्भुज (नियमित) में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "6",
            "3",
            "12",
            "2"
          ],
          correctAnswer: "6",
          explanation: {
            en: "A regular polygon has as many lines of symmetry as it has sides.",
            hi: "नियमित बहुभुज में भुजाओं की संख्या के बराबर सममित रेखाएँ होती हैं।"
          }
        },
        {
          id: "maths-class7-ch12-012",
          question: {
            en: "How many lines of symmetry does a regular pentagon have?",
            hi: "नियमित पंचभुज में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "5",
            "4",
            "10",
            "1"
          ],
          correctAnswer: "5",
          explanation: {
            en: "A regular pentagon has 5 lines of symmetry.",
            hi: "नियमित पंचभुज में 5 सममित रेखाएँ होती हैं।"
          }
        },
        {
          id: "maths-class7-ch12-013",
          question: {
            en: "How many lines of symmetry does a regular polygon with n sides have?",
            hi: "n भुजाओं वाले नियमित बहुभुज में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "n",
            "2n",
            "n/2",
            "n - 1"
          ],
          correctAnswer: "n",
          explanation: {
            en: "It has exactly n lines of symmetry.",
            hi: "नियमित बहुभुज में भुजाओं की संख्या के बराबर सममित रेखाएँ होती हैं।"
          }
        },
        {
          id: "maths-class7-ch12-014",
          question: {
            en: "What kind of line of symmetry does the letter A have?",
            hi: "अंग्रेजी अक्षर A में सममित रेखा किस प्रकार की है?"
          },
          options: [
            { en: "Vertical", hi: "ऊर्ध्वाधर" },
            { en: "Horizontal", hi: "क्षैतिज" },
            { en: "Both", hi: "दोनों" },
            { en: "None", hi: "कोई नहीं" }
          ],
          correctAnswer: { en: "Vertical", hi: "ऊर्ध्वाधर" },
          explanation: {
            en: "The letter A has a single vertical line of symmetry.",
            hi: "अक्षर A में केवल एक ऊर्ध्वाधर सममित रेखा होती है।"
          }
        },
        {
          id: "maths-class7-ch12-015",
          question: {
            en: "What kind of line of symmetry does the letter B have?",
            hi: "अंग्रेजी अक्षर B में सममित रेखा किस प्रकार की है?"
          },
          options: [
            { en: "Horizontal", hi: "क्षैतिज" },
            { en: "Vertical", hi: "ऊर्ध्वाधर" },
            { en: "Both", hi: "दोनों" },
            { en: "None", hi: "कोई नहीं" }
          ],
          correctAnswer: { en: "Horizontal", hi: "क्षैतिज" },
          explanation: {
            en: "The letter B has a single horizontal line of symmetry.",
            hi: "अक्षर B में केवल एक क्षैतिज सममित रेखा होती है।"
          }
        },
        {
          id: "maths-class7-ch12-016",
          question: {
            en: "How many lines of symmetry does the letter H have?",
            hi: "अंग्रेजी अक्षर H में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "2",
            "1",
            "0",
            "4"
          ],
          correctAnswer: "2",
          explanation: {
            en: "H has one vertical and one horizontal line, two in all.",
            hi: "अक्षर H में एक ऊर्ध्वाधर और एक क्षैतिज, कुल दो सममित रेखाएँ हैं।"
          }
        },
        {
          id: "maths-class7-ch12-017",
          question: {
            en: "How many lines of symmetry does the letter O have?",
            hi: "अंग्रेजी अक्षर O में कितनी सममित रेखाएँ मानी जाती हैं?"
          },
          options: [
            "2",
            "1",
            "0",
            "3"
          ],
          correctAnswer: "2",
          explanation: {
            en: "O has both a vertical and a horizontal line of symmetry.",
            hi: "अक्षर O में ऊर्ध्वाधर और क्षैतिज दोनों सममित रेखाएँ होती हैं।"
          }
        },
        {
          id: "maths-class7-ch12-018",
          question: {
            en: "How many lines of symmetry does the letter P have?",
            hi: "अंग्रेजी अक्षर P में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "0",
            "1",
            "2",
            "3"
          ],
          correctAnswer: "0",
          explanation: {
            en: "The letter P has no line of symmetry.",
            hi: "अक्षर P में कोई सममित रेखा नहीं होती।"
          }
        },
        {
          id: "maths-class7-ch12-019",
          question: {
            en: "How many lines of symmetry does the letter X have?",
            hi: "अंग्रेजी अक्षर X में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "2",
            "1",
            "0",
            "4"
          ],
          correctAnswer: "2",
          explanation: {
            en: "X has one vertical and one horizontal line of symmetry.",
            hi: "अक्षर X में एक ऊर्ध्वाधर और एक क्षैतिज सममित रेखा होती है।"
          }
        },
        {
          id: "maths-class7-ch12-020",
          question: {
            en: "What is the symmetry called when a figure is turned about its centre?",
            hi: "किसी आकृति को उसके केंद्र के परितः घुमाने पर बनने वाली सममिति को क्या कहते हैं?"
          },
          options: [
            { en: "Rotational symmetry", hi: "घूर्णन सममिति" },
            { en: "Line symmetry", hi: "रैखिक सममिति" },
            { en: "Mirror symmetry", hi: "दर्पण सममिति" },
            { en: "Point reflection", hi: "बिंदु सममिति" }
          ],
          correctAnswer: { en: "Rotational symmetry", hi: "घूर्णन सममिति" },
          explanation: {
            en: "Looking the same after a turn is called rotational symmetry.",
            hi: "घुमाने पर मूल आकृति जैसी दिखने की विशेषता घूर्णन सममिति कहलाती है।"
          }
        },
        {
          id: "maths-class7-ch12-021",
          question: {
            en: "What is the point about which a figure rotates called?",
            hi: "जिस बिंदु के परितः आकृति घूमती है, उसे क्या कहते हैं?"
          },
          options: [
            { en: "The centre of rotation", hi: "घूर्णन केंद्र" },
            { en: "A vertex", hi: "शीर्ष" },
            { en: "A midpoint", hi: "मध्य बिंदु" },
            { en: "The origin", hi: "मूल बिंदु" }
          ],
          correctAnswer: { en: "The centre of rotation", hi: "घूर्णन केंद्र" },
          explanation: {
            en: "That fixed point is the centre of rotation.",
            hi: "वह स्थिर बिंदु घूर्णन केंद्र कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch12-022",
          question: {
            en: "Through how many degrees does a figure turn in one complete rotation?",
            hi: "एक पूर्ण चक्कर में आकृति कितने डिग्री घूमती है?"
          },
          options: [
            "360°",
            "180°",
            "90°",
            "270°"
          ],
          correctAnswer: "360°",
          explanation: {
            en: "One full rotation is 360°.",
            hi: "एक पूर्ण घूर्णन 360° का होता है।"
          }
        },
        {
          id: "maths-class7-ch12-023",
          question: {
            en: "What is the number of times a figure looks the same in one full turn called?",
            hi: "एक पूर्ण चक्कर में आकृति जितनी बार मूल रूप जैसी दिखती है, उसे क्या कहते हैं?"
          },
          options: [
            { en: "The order of rotational symmetry", hi: "घूर्णन सममिति की कोटि" },
            { en: "The number of lines of symmetry", hi: "सममित रेखाओं की संख्या" },
            { en: "The number of sides", hi: "भुजाओं की संख्या" },
            { en: "The sum of the angles", hi: "कोणों का योग" }
          ],
          correctAnswer: { en: "The order of rotational symmetry", hi: "घूर्णन सममिति की कोटि" },
          explanation: {
            en: "This is the order of rotational symmetry.",
            hi: "इसे घूर्णन सममिति की कोटि कहते हैं।"
          }
        },
        {
          id: "maths-class7-ch12-024",
          question: {
            en: "What is the order of rotational symmetry of a square?",
            hi: "वर्ग की घूर्णन सममिति की कोटि क्या है?"
          },
          options: [
            "4",
            "2",
            "1",
            "8"
          ],
          correctAnswer: "4",
          explanation: {
            en: "A square matches at 90°, 180°, 270° and 360°, so the order is 4.",
            hi: "वर्ग 90°, 180°, 270° और 360° पर समान दिखता है, अतः कोटि 4 है।"
          }
        },
        {
          id: "maths-class7-ch12-025",
          question: {
            en: "Through what smallest angle must a square turn to look the same?",
            hi: "वर्ग को कम से कम कितने डिग्री घुमाने पर वह मूल जैसा दिखेगा?"
          },
          options: [
            "90°",
            "180°",
            "45°",
            "360°"
          ],
          correctAnswer: "90°",
          explanation: {
            en: "360° ÷ 4 = 90°.",
            hi: "360° ÷ 4 = 90°।"
          }
        },
        {
          id: "maths-class7-ch12-026",
          question: {
            en: "What is the order of rotational symmetry of a rectangle?",
            hi: "आयत की घूर्णन सममिति की कोटि क्या है?"
          },
          options: [
            "2",
            "4",
            "1",
            "3"
          ],
          correctAnswer: "2",
          explanation: {
            en: "A rectangle matches at 180° and 360°, so the order is 2.",
            hi: "आयत 180° और 360° पर समान दिखता है, अतः कोटि 2 है।"
          }
        },
        {
          id: "maths-class7-ch12-027",
          question: {
            en: "Through what smallest angle must a rectangle turn to look the same?",
            hi: "आयत को कम से कम कितने डिग्री घुमाने पर वह मूल जैसा दिखेगा?"
          },
          options: [
            "180°",
            "90°",
            "270°",
            "360°"
          ],
          correctAnswer: "180°",
          explanation: {
            en: "360° ÷ 2 = 180°.",
            hi: "360° ÷ 2 = 180°।"
          }
        },
        {
          id: "maths-class7-ch12-028",
          question: {
            en: "What is the order of rotational symmetry of an equilateral triangle?",
            hi: "समबाहु त्रिभुज की घूर्णन सममिति की कोटि क्या है?"
          },
          options: [
            "3",
            "1",
            "2",
            "6"
          ],
          correctAnswer: "3",
          explanation: {
            en: "It matches at 120°, 240° and 360°, so the order is 3.",
            hi: "यह 120°, 240° और 360° पर समान दिखता है, अतः कोटि 3 है।"
          }
        },
        {
          id: "maths-class7-ch12-029",
          question: {
            en: "Through what smallest angle must an equilateral triangle turn to look the same?",
            hi: "समबाहु त्रिभुज को कम से कम कितने डिग्री घुमाना होगा?"
          },
          options: [
            "120°",
            "60°",
            "180°",
            "90°"
          ],
          correctAnswer: "120°",
          explanation: {
            en: "360° ÷ 3 = 120°.",
            hi: "360° ÷ 3 = 120°।"
          }
        },
        {
          id: "maths-class7-ch12-030",
          question: {
            en: "What is the order of rotational symmetry of a circle?",
            hi: "वृत्त की घूर्णन सममिति की कोटि क्या है?"
          },
          options: [
            { en: "Infinite", hi: "अनंत" },
            { en: "1", hi: "1" },
            { en: "2", hi: "2" },
            { en: "4", hi: "4" }
          ],
          correctAnswer: { en: "Infinite", hi: "अनंत" },
          explanation: {
            en: "A circle looks the same at every angle, so the order is infinite.",
            hi: "वृत्त किसी भी कोण पर घुमाने पर वैसा ही दिखता है, अतः कोटि अनंत है।"
          }
        },
        {
          id: "maths-class7-ch12-031",
          question: {
            en: "What is the order of rotational symmetry of a regular hexagon?",
            hi: "नियमित षट्भुज की घूर्णन सममिति की कोटि क्या है?"
          },
          options: [
            "6",
            "3",
            "12",
            "2"
          ],
          correctAnswer: "6",
          explanation: {
            en: "A regular n-sided polygon has order n, so 6.",
            hi: "नियमित n भुजा वाले बहुभुज की कोटि n होती है, अतः 6।"
          }
        },
        {
          id: "maths-class7-ch12-032",
          question: {
            en: "Through what smallest angle must a regular hexagon turn to look the same?",
            hi: "नियमित षट्भुज को कम से कम कितने डिग्री घुमाना होगा?"
          },
          options: [
            "60°",
            "120°",
            "30°",
            "90°"
          ],
          correctAnswer: "60°",
          explanation: {
            en: "360° ÷ 6 = 60°.",
            hi: "360° ÷ 6 = 60°।"
          }
        },
        {
          id: "maths-class7-ch12-033",
          question: {
            en: "Through what smallest angle must a regular pentagon turn to look the same?",
            hi: "नियमित पंचभुज को कम से कम कितने डिग्री घुमाना होगा?"
          },
          options: [
            "72°",
            "60°",
            "90°",
            "108°"
          ],
          correctAnswer: "72°",
          explanation: {
            en: "360° ÷ 5 = 72°.",
            hi: "360° ÷ 5 = 72°।"
          }
        },
        {
          id: "maths-class7-ch12-034",
          question: {
            en: "What is said about a figure whose order of rotational symmetry is 1?",
            hi: "जिस आकृति की घूर्णन कोटि 1 हो, उसके बारे में क्या कहा जाता है?"
          },
          options: [
            { en: "It has no rotational symmetry", hi: "उसमें घूर्णन सममिति नहीं मानी जाती" },
            { en: "It has infinite symmetry", hi: "उसमें अनंत सममिति है" },
            { en: "It is a square", hi: "वह वर्ग है" },
            { en: "It is a circle", hi: "वह वृत्त है" }
          ],
          correctAnswer: { en: "It has no rotational symmetry", hi: "उसमें घूर्णन सममिति नहीं मानी जाती" },
          explanation: {
            en: "Order 1 means it matches only after a full 360° turn.",
            hi: "कोटि 1 का अर्थ है केवल पूरे 360° पर ही मूल रूप मिलता है।"
          }
        },
        {
          id: "maths-class7-ch12-035",
          question: {
            en: "What is the order of rotational symmetry of a rhombus?",
            hi: "समचतुर्भुज की घूर्णन सममिति की कोटि क्या है?"
          },
          options: [
            "2",
            "4",
            "1",
            "3"
          ],
          correctAnswer: "2",
          explanation: {
            en: "A rhombus matches at 180° and 360°.",
            hi: "समचतुर्भुज 180° और 360° पर समान दिखता है।"
          }
        },
        {
          id: "maths-class7-ch12-036",
          question: {
            en: "What is the order of rotational symmetry of a parallelogram?",
            hi: "समांतर चतुर्भुज की घूर्णन सममिति की कोटि क्या है?"
          },
          options: [
            "2",
            "1",
            "4",
            "0"
          ],
          correctAnswer: "2",
          explanation: {
            en: "A parallelogram matches at 180°, so its order is 2.",
            hi: "समांतर चतुर्भुज 180° पर समान दिखता है, अतः कोटि 2 है।"
          }
        },
        {
          id: "maths-class7-ch12-037",
          question: {
            en: "What is the order of rotational symmetry of the letter S?",
            hi: "अंग्रेजी अक्षर S की घूर्णन सममिति की कोटि क्या है?"
          },
          options: [
            "2",
            "1",
            "4",
            "0"
          ],
          correctAnswer: "2",
          explanation: {
            en: "The letter S looks the same after a 180° turn, so order 2.",
            hi: "अक्षर S को 180° घुमाने पर वैसा ही दिखता है, अतः कोटि 2 है।"
          }
        },
        {
          id: "maths-class7-ch12-038",
          question: {
            en: "What is the order of rotational symmetry of the letter Z?",
            hi: "अंग्रेजी अक्षर Z की घूर्णन सममिति की कोटि क्या है?"
          },
          options: [
            "2",
            "1",
            "3",
            "4"
          ],
          correctAnswer: "2",
          explanation: {
            en: "The letter Z matches after 180°.",
            hi: "अक्षर Z 180° पर समान दिखता है।"
          }
        },
        {
          id: "maths-class7-ch12-039",
          question: {
            en: "What is the order of rotational symmetry of the letter N?",
            hi: "अंग्रेजी अक्षर N की घूर्णन सममिति की कोटि क्या है?"
          },
          options: [
            "2",
            "1",
            "0",
            "4"
          ],
          correctAnswer: "2",
          explanation: {
            en: "N looks the same after a 180° turn.",
            hi: "अक्षर N को 180° घुमाने पर वैसा ही दिखता है।"
          }
        },
        {
          id: "maths-class7-ch12-040",
          question: {
            en: "Does the letter S have any line of symmetry?",
            hi: "क्या अक्षर S में कोई सममित रेखा होती है?"
          },
          options: [
            { en: "No, but it has rotational symmetry", hi: "नहीं, पर घूर्णन सममिति है" },
            { en: "Yes, one vertical", hi: "हाँ, एक ऊर्ध्वाधर" },
            { en: "Yes, one horizontal", hi: "हाँ, एक क्षैतिज" },
            { en: "Yes, two", hi: "हाँ, दो" }
          ],
          correctAnswer: { en: "No, but it has rotational symmetry", hi: "नहीं, पर घूर्णन सममिति है" },
          explanation: {
            en: "S has no line of symmetry but does have 180° rotational symmetry.",
            hi: "S में सममित रेखा नहीं होती, किंतु 180° की घूर्णन सममिति होती है।"
          }
        },
        {
          id: "maths-class7-ch12-041",
          question: {
            en: "If a figure has rotational order 4, what is its smallest angle of rotation?",
            hi: "यदि किसी आकृति की घूर्णन कोटि 4 है, तो न्यूनतम घूर्णन कोण क्या होगा?"
          },
          options: [
            "90°",
            "120°",
            "60°",
            "45°"
          ],
          correctAnswer: "90°",
          explanation: {
            en: "Smallest angle = 360° ÷ order = 360° ÷ 4 = 90°.",
            hi: "न्यूनतम कोण = 360° ÷ कोटि = 360° ÷ 4 = 90°।"
          }
        },
        {
          id: "maths-class7-ch12-042",
          question: {
            en: "If the smallest angle of rotation is 60°, what is the order?",
            hi: "यदि न्यूनतम घूर्णन कोण 60° है, तो कोटि क्या होगी?"
          },
          options: [
            "6",
            "3",
            "4",
            "60"
          ],
          correctAnswer: "6",
          explanation: {
            en: "Order = 360° ÷ 60° = 6.",
            hi: "कोटि = 360° ÷ 60° = 6।"
          }
        },
        {
          id: "maths-class7-ch12-043",
          question: {
            en: "If the smallest angle of rotation is 45°, what is the order?",
            hi: "यदि न्यूनतम घूर्णन कोण 45° है, तो कोटि क्या होगी?"
          },
          options: [
            "8",
            "4",
            "6",
            "45"
          ],
          correctAnswer: "8",
          explanation: {
            en: "Order = 360° ÷ 45° = 8.",
            hi: "कोटि = 360° ÷ 45° = 8।"
          }
        },
        {
          id: "maths-class7-ch12-044",
          question: {
            en: "In a mirror image, what happens to left and right?",
            hi: "दर्पण में देखने पर आकृति का बायाँ-दायाँ क्या होता है?"
          },
          options: [
            { en: "They get interchanged", hi: "आपस में बदल जाते हैं" },
            { en: "They stay the same", hi: "वही रहते हैं" },
            { en: "Top and bottom swap instead", hi: "ऊपर-नीचे बदल जाते हैं" },
            { en: "The figure disappears", hi: "आकृति गायब हो जाती है" }
          ],
          correctAnswer: { en: "They get interchanged", hi: "आपस में बदल जाते हैं" },
          explanation: {
            en: "A mirror image swaps the left and right sides.",
            hi: "दर्पण प्रतिबिंब में बायाँ और दायाँ पक्ष आपस में बदल जाते हैं।"
          }
        },
        {
          id: "maths-class7-ch12-045",
          question: {
            en: "Which letter looks the same as its own mirror image?",
            hi: "किस अंग्रेजी अक्षर का दर्पण प्रतिबिंब वैसा ही दिखता है?"
          },
          options: [
            "A",
            "F",
            "P",
            "R"
          ],
          correctAnswer: "A",
          explanation: {
            en: "A has a vertical line of symmetry, so its mirror image looks the same.",
            hi: "A में ऊर्ध्वाधर सममित रेखा है, अतः उसका दर्पण प्रतिबिंब वैसा ही दिखता है।"
          }
        },
        {
          id: "maths-class7-ch12-046",
          question: {
            en: "Which figure has neither line symmetry nor rotational symmetry beyond order 1?",
            hi: "किस आकृति में सममित रेखा और घूर्णन सममिति दोनों नहीं होतीं?"
          },
          options: [
            { en: "A scalene triangle", hi: "विषमबाहु त्रिभुज" },
            { en: "A square", hi: "वर्ग" },
            { en: "A circle", hi: "वृत्त" },
            { en: "A rectangle", hi: "आयत" }
          ],
          correctAnswer: { en: "A scalene triangle", hi: "विषमबाहु त्रिभुज" },
          explanation: {
            en: "A scalene triangle has neither.",
            hi: "विषमबाहु त्रिभुज में न सममित रेखा है और न ही घूर्णन सममिति।"
          }
        },
        {
          id: "maths-class7-ch12-047",
          question: {
            en: "Which figure has both 4 lines of symmetry and rotational order 4?",
            hi: "किस आकृति में सममित रेखाओं की संख्या और घूर्णन कोटि दोनों 4 हैं?"
          },
          options: [
            { en: "A square", hi: "वर्ग" },
            { en: "A rectangle", hi: "आयत" },
            { en: "A rhombus", hi: "समचतुर्भुज" },
            { en: "An equilateral triangle", hi: "समबाहु त्रिभुज" }
          ],
          correctAnswer: { en: "A square", hi: "वर्ग" },
          explanation: {
            en: "A square has four lines of symmetry and rotational order 4.",
            hi: "वर्ग में चार सममित रेखाएँ हैं और घूर्णन कोटि भी 4 है।"
          }
        },
        {
          id: "maths-class7-ch12-048",
          question: {
            en: "How many lines of symmetry does a semicircle have?",
            hi: "अर्धवृत्त में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "1",
            "2",
            "0",
            { en: "Infinitely many", hi: "अनंत" }
          ],
          correctAnswer: "1",
          explanation: {
            en: "A semicircle has exactly one line of symmetry.",
            hi: "अर्धवृत्त में केवल एक सममित रेखा होती है।"
          }
        },
        {
          id: "maths-class7-ch12-049",
          question: {
            en: "How many lines of symmetry does a kite have?",
            hi: "पतंग (काइट) आकृति में कितनी सममित रेखाएँ होती हैं?"
          },
          options: [
            "1",
            "2",
            "4",
            "0"
          ],
          correctAnswer: "1",
          explanation: {
            en: "A kite has just one diagonal as its line of symmetry.",
            hi: "पतंग में केवल एक विकर्ण सममित रेखा होता है।"
          }
        },
        {
          id: "maths-class7-ch12-050",
          question: {
            en: "Where can symmetry be seen in daily life?",
            hi: "सममिति का उपयोग किन क्षेत्रों में दिखाई देता है?"
          },
          options: [
            { en: "In rangoli, architecture and nature", hi: "रंगोली, वास्तुकला और प्रकृति में" },
            { en: "Only in a maths book", hi: "केवल गणित की किताब में" },
            { en: "Nowhere", hi: "कहीं नहीं" },
            { en: "Only in computers", hi: "केवल कंप्यूटर में" }
          ],
          correctAnswer: { en: "In rangoli, architecture and nature", hi: "रंगोली, वास्तुकला और प्रकृति में" },
          explanation: {
            en: "Flowers, butterflies, rangoli and buildings all show symmetry.",
            hi: "फूल, तितली, रंगोली और इमारतों में सममिति सर्वत्र दिखती है।"
          }
        }
          ]
        },
        {
          id: "solid-shapes",
          name: {
            en: "Chapter 13 · Solid Shapes",
            hi: "अध्याय 13 · ठोस आकृतियाँ"
          },
          questions: [
        {
          id: "maths-class7-ch13-001",
          question: {
            en: "How many dimensions do solid shapes have?",
            hi: "ठोस आकृतियाँ कितने विमाओं वाली होती हैं?"
          },
          options: [
            "3",
            "2",
            "1",
            "4"
          ],
          correctAnswer: "3",
          explanation: {
            en: "Solids have length, breadth and height, that is three dimensions.",
            hi: "ठोस आकृतियों में लंबाई, चौड़ाई और ऊँचाई — तीन विमाएँ होती हैं।"
          }
        },
        {
          id: "maths-class7-ch13-002",
          question: {
            en: "What kind of figures are a square and a circle?",
            hi: "वर्ग और वृत्त किस प्रकार की आकृतियाँ हैं?"
          },
          options: [
            { en: "Two-dimensional (plane)", hi: "द्विविमीय (समतल)" },
            { en: "Three-dimensional (solid)", hi: "त्रिविमीय (ठोस)" },
            { en: "One-dimensional", hi: "एकविमीय" },
            { en: "Four-dimensional", hi: "चतुर्विमीय" }
          ],
          correctAnswer: { en: "Two-dimensional (plane)", hi: "द्विविमीय (समतल)" },
          explanation: {
            en: "They have only length and breadth, no height.",
            hi: "इनमें केवल लंबाई और चौड़ाई होती है, ऊँचाई नहीं।"
          }
        },
        {
          id: "maths-class7-ch13-003",
          question: {
            en: "How many faces does a cube have?",
            hi: "घन में कितने फलक होते हैं?"
          },
          options: [
            "6",
            "8",
            "12",
            "4"
          ],
          correctAnswer: "6",
          explanation: {
            en: "A cube has six square faces.",
            hi: "घन के छह वर्गाकार फलक होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-004",
          question: {
            en: "How many edges does a cube have?",
            hi: "घन में कितने किनारे (कोर) होते हैं?"
          },
          options: [
            "12",
            "6",
            "8",
            "10"
          ],
          correctAnswer: "12",
          explanation: {
            en: "A cube has 12 edges.",
            hi: "घन में कुल 12 किनारे होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-005",
          question: {
            en: "How many vertices does a cube have?",
            hi: "घन में कितने शीर्ष होते हैं?"
          },
          options: [
            "8",
            "6",
            "12",
            "4"
          ],
          correctAnswer: "8",
          explanation: {
            en: "A cube has eight corners or vertices.",
            hi: "घन के आठ कोने या शीर्ष होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-006",
          question: {
            en: "What shape is each face of a cube?",
            hi: "घन का प्रत्येक फलक किस आकार का होता है?"
          },
          options: [
            { en: "A square", hi: "वर्ग" },
            { en: "A rectangle", hi: "आयत" },
            { en: "A triangle", hi: "त्रिभुज" },
            { en: "A circle", hi: "वृत्त" }
          ],
          correctAnswer: { en: "A square", hi: "वर्ग" },
          explanation: {
            en: "All faces of a cube are equal squares.",
            hi: "घन के सभी फलक बराबर वर्ग होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-007",
          question: {
            en: "How many faces does a cuboid have?",
            hi: "घनाभ में कितने फलक होते हैं?"
          },
          options: [
            "6",
            "8",
            "12",
            "4"
          ],
          correctAnswer: "6",
          explanation: {
            en: "A cuboid also has six faces, all rectangular.",
            hi: "घनाभ के भी छह फलक होते हैं, जो आयताकार होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-008",
          question: {
            en: "How many edges does a cuboid have?",
            hi: "घनाभ में कितने किनारे होते हैं?"
          },
          options: [
            "12",
            "8",
            "6",
            "10"
          ],
          correctAnswer: "12",
          explanation: {
            en: "A cuboid has 12 edges.",
            hi: "घनाभ में 12 किनारे होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-009",
          question: {
            en: "How many vertices does a cuboid have?",
            hi: "घनाभ में कितने शीर्ष होते हैं?"
          },
          options: [
            "8",
            "6",
            "12",
            "4"
          ],
          correctAnswer: "8",
          explanation: {
            en: "A cuboid has eight vertices.",
            hi: "घनाभ के आठ शीर्ष होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-010",
          question: {
            en: "What is the main difference between a cube and a cuboid?",
            hi: "घन और घनाभ में मुख्य अंतर क्या है?"
          },
          options: [
            { en: "All edges of a cube are equal", hi: "घन के सभी किनारे बराबर होते हैं" },
            { en: "A cuboid has more faces", hi: "घनाभ के फलक अधिक होते हैं" },
            { en: "A cube has no vertices", hi: "घन में शीर्ष नहीं होते" },
            { en: "A cuboid is round", hi: "घनाभ गोल होता है" }
          ],
          correctAnswer: { en: "All edges of a cube are equal", hi: "घन के सभी किनारे बराबर होते हैं" },
          explanation: {
            en: "Both have 6 faces, 12 edges and 8 vertices, but a cube's edges are all equal.",
            hi: "दोनों में 6 फलक, 12 किनारे और 8 शीर्ष होते हैं, पर घन के सभी किनारे बराबर होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-011",
          question: {
            en: "How many flat faces does a cylinder have?",
            hi: "बेलन (सिलिंडर) में कितने समतल फलक होते हैं?"
          },
          options: [
            "2",
            "1",
            "3",
            "0"
          ],
          correctAnswer: "2",
          explanation: {
            en: "A cylinder has two circular flat faces and one curved surface.",
            hi: "बेलन में दो वृत्ताकार समतल फलक और एक वक्र पृष्ठ होता है।"
          }
        },
        {
          id: "maths-class7-ch13-012",
          question: {
            en: "What shape are the flat faces of a cylinder?",
            hi: "बेलन के समतल फलक किस आकार के होते हैं?"
          },
          options: [
            { en: "Circles", hi: "वृत्त" },
            { en: "Squares", hi: "वर्ग" },
            { en: "Triangles", hi: "त्रिभुज" },
            { en: "Rectangles", hi: "आयत" }
          ],
          correctAnswer: { en: "Circles", hi: "वृत्त" },
          explanation: {
            en: "Both ends of a cylinder are circular.",
            hi: "बेलन के दोनों सिरे वृत्ताकार होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-013",
          question: {
            en: "How many vertices does a cylinder have?",
            hi: "बेलन में कितने शीर्ष होते हैं?"
          },
          options: [
            "0",
            "1",
            "2",
            "4"
          ],
          correctAnswer: "0",
          explanation: {
            en: "A cylinder has no sharp corner.",
            hi: "बेलन में कोई नुकीला शीर्ष नहीं होता।"
          }
        },
        {
          id: "maths-class7-ch13-014",
          question: {
            en: "How many vertices does a cone have?",
            hi: "शंकु (कोन) में कितने शीर्ष होते हैं?"
          },
          options: [
            "1",
            "0",
            "2",
            "3"
          ],
          correctAnswer: "1",
          explanation: {
            en: "A cone has one apex.",
            hi: "शंकु का एक नुकीला शीर्ष होता है।"
          }
        },
        {
          id: "maths-class7-ch13-015",
          question: {
            en: "What shape is the base of a cone?",
            hi: "शंकु का आधार किस आकार का होता है?"
          },
          options: [
            { en: "A circle", hi: "वृत्त" },
            { en: "A square", hi: "वर्ग" },
            { en: "A triangle", hi: "त्रिभुज" },
            { en: "A rectangle", hi: "आयत" }
          ],
          correctAnswer: { en: "A circle", hi: "वृत्त" },
          explanation: {
            en: "The base of a cone is circular.",
            hi: "शंकु का आधार वृत्ताकार होता है।"
          }
        },
        {
          id: "maths-class7-ch13-016",
          question: {
            en: "How many flat faces does a cone have?",
            hi: "शंकु में कितने समतल फलक होते हैं?"
          },
          options: [
            "1",
            "2",
            "0",
            "3"
          ],
          correctAnswer: "1",
          explanation: {
            en: "A cone has just one flat circular base.",
            hi: "शंकु में केवल एक समतल वृत्ताकार आधार होता है।"
          }
        },
        {
          id: "maths-class7-ch13-017",
          question: {
            en: "How many faces, edges and vertices does a sphere have?",
            hi: "गोले (स्फीयर) में कितने फलक, किनारे और शीर्ष होते हैं?"
          },
          options: [
            { en: "No flat face, edge or vertex", hi: "कोई समतल फलक, किनारा या शीर्ष नहीं" },
            { en: "1 face, 1 edge, 1 vertex", hi: "1 फलक, 1 किनारा, 1 शीर्ष" },
            { en: "2 faces, 0 edges", hi: "2 फलक, 0 किनारा" },
            { en: "6 faces, 12 edges", hi: "6 फलक, 12 किनारे" }
          ],
          correctAnswer: { en: "No flat face, edge or vertex", hi: "कोई समतल फलक, किनारा या शीर्ष नहीं" },
          explanation: {
            en: "A sphere's entire surface is curved.",
            hi: "गोले का पूरा पृष्ठ वक्र होता है।"
          }
        },
        {
          id: "maths-class7-ch13-018",
          question: {
            en: "How many faces does a square pyramid have?",
            hi: "वर्गाकार आधार वाले पिरामिड में कितने फलक होते हैं?"
          },
          options: [
            "5",
            "4",
            "6",
            "8"
          ],
          correctAnswer: "5",
          explanation: {
            en: "One square base plus four triangular faces makes five.",
            hi: "एक वर्गाकार आधार और चार त्रिभुजाकार फलक, कुल 5।"
          }
        },
        {
          id: "maths-class7-ch13-019",
          question: {
            en: "How many edges does a square pyramid have?",
            hi: "वर्गाकार पिरामिड में कितने किनारे होते हैं?"
          },
          options: [
            "8",
            "5",
            "6",
            "12"
          ],
          correctAnswer: "8",
          explanation: {
            en: "Four base edges plus four slant edges makes eight.",
            hi: "आधार के 4 और शीर्ष तक जाने वाले 4, कुल 8 किनारे।"
          }
        },
        {
          id: "maths-class7-ch13-020",
          question: {
            en: "How many vertices does a square pyramid have?",
            hi: "वर्गाकार पिरामिड में कितने शीर्ष होते हैं?"
          },
          options: [
            "5",
            "4",
            "6",
            "8"
          ],
          correctAnswer: "5",
          explanation: {
            en: "Four base vertices plus the apex makes five.",
            hi: "आधार के 4 शीर्ष और ऊपर का 1, कुल 5।"
          }
        },
        {
          id: "maths-class7-ch13-021",
          question: {
            en: "How many faces does a triangular pyramid (tetrahedron) have?",
            hi: "त्रिभुजाकार आधार वाले पिरामिड (चतुष्फलक) में कितने फलक होते हैं?"
          },
          options: [
            "4",
            "3",
            "5",
            "6"
          ],
          correctAnswer: "4",
          explanation: {
            en: "One triangular base plus three triangular faces makes four.",
            hi: "एक त्रिभुजाकार आधार और तीन त्रिभुजाकार फलक, कुल 4।"
          }
        },
        {
          id: "maths-class7-ch13-022",
          question: {
            en: "How many edges does a tetrahedron have?",
            hi: "चतुष्फलक में कितने किनारे होते हैं?"
          },
          options: [
            "6",
            "4",
            "8",
            "12"
          ],
          correctAnswer: "6",
          explanation: {
            en: "A tetrahedron has six edges.",
            hi: "चतुष्फलक में 6 किनारे होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-023",
          question: {
            en: "How many vertices does a tetrahedron have?",
            hi: "चतुष्फलक में कितने शीर्ष होते हैं?"
          },
          options: [
            "4",
            "3",
            "5",
            "6"
          ],
          correctAnswer: "4",
          explanation: {
            en: "A tetrahedron has four vertices.",
            hi: "चतुष्फलक में 4 शीर्ष होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-024",
          question: {
            en: "How many faces does a triangular prism have?",
            hi: "त्रिभुजाकार प्रिज्म में कितने फलक होते हैं?"
          },
          options: [
            "5",
            "6",
            "4",
            "3"
          ],
          correctAnswer: "5",
          explanation: {
            en: "Two triangular ends plus three rectangular faces makes five.",
            hi: "दो त्रिभुजाकार सिरे और तीन आयताकार फलक, कुल 5।"
          }
        },
        {
          id: "maths-class7-ch13-025",
          question: {
            en: "How many edges does a triangular prism have?",
            hi: "त्रिभुजाकार प्रिज्म में कितने किनारे होते हैं?"
          },
          options: [
            "9",
            "6",
            "12",
            "5"
          ],
          correctAnswer: "9",
          explanation: {
            en: "A triangular prism has nine edges.",
            hi: "त्रिभुजाकार प्रिज्म में 9 किनारे होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-026",
          question: {
            en: "How many vertices does a triangular prism have?",
            hi: "त्रिभुजाकार प्रिज्म में कितने शीर्ष होते हैं?"
          },
          options: [
            "6",
            "5",
            "8",
            "9"
          ],
          correctAnswer: "6",
          explanation: {
            en: "Three vertices on each triangle makes six.",
            hi: "दोनों त्रिभुजों के 3-3 शीर्ष, कुल 6।"
          }
        },
        {
          id: "maths-class7-ch13-027",
          question: {
            en: "What is Euler's formula for polyhedra?",
            hi: "ऑयलर का सूत्र क्या है?"
          },
          options: [
            "F + V - E = 2",
            "F + E - V = 2",
            "F - V + E = 2",
            "F + V + E = 2"
          ],
          correctAnswer: "F + V - E = 2",
          explanation: {
            en: "For a polyhedron, faces + vertices - edges = 2.",
            hi: "बहुफलक में फलक + शीर्ष - किनारे = 2 होता है।"
          }
        },
        {
          id: "maths-class7-ch13-028",
          question: {
            en: "Check Euler's formula for a cube: 6 + 8 - 12 = ?",
            hi: "घन के लिए ऑयलर का सूत्र जाँचिए: 6 + 8 - 12 = ?"
          },
          options: [
            "2",
            "0",
            "4",
            "26"
          ],
          correctAnswer: "2",
          explanation: {
            en: "6 + 8 - 12 = 2, so the formula holds.",
            hi: "6 + 8 - 12 = 2, अतः सूत्र सत्यापित होता है।"
          }
        },
        {
          id: "maths-class7-ch13-029",
          question: {
            en: "A polyhedron has 5 faces and 6 vertices. How many edges does it have?",
            hi: "किसी बहुफलक में 5 फलक और 6 शीर्ष हैं। किनारे कितने होंगे?"
          },
          options: [
            "9",
            "11",
            "8",
            "12"
          ],
          correctAnswer: "9",
          explanation: {
            en: "From F + V - E = 2, 5 + 6 - E = 2, so E = 9.",
            hi: "F + V - E = 2 से 5 + 6 - E = 2, अतः E = 9।"
          }
        },
        {
          id: "maths-class7-ch13-030",
          question: {
            en: "A polyhedron has 8 faces and 12 edges. How many vertices does it have?",
            hi: "किसी बहुफलक में 8 फलक और 12 किनारे हैं। शीर्ष कितने होंगे?"
          },
          options: [
            "6",
            "4",
            "8",
            "18"
          ],
          correctAnswer: "6",
          explanation: {
            en: "From F + V - E = 2, 8 + V - 12 = 2, so V = 6.",
            hi: "F + V - E = 2 से 8 + V - 12 = 2, अतः V = 6।"
          }
        },
        {
          id: "maths-class7-ch13-031",
          question: {
            en: "What is the flat figure obtained by unfolding a solid called?",
            hi: "ठोस आकृति को खोलकर समतल पर फैलाने से बनी आकृति को क्या कहते हैं?"
          },
          options: [
            { en: "A net", hi: "जाल (नेट)" },
            { en: "A shadow", hi: "छाया" },
            { en: "A view", hi: "दृश्य" },
            { en: "A reflection", hi: "प्रतिबिंब" }
          ],
          correctAnswer: { en: "A net", hi: "जाल (नेट)" },
          explanation: {
            en: "The unfolded flat form of a solid is its net.",
            hi: "ठोस के खुले हुए समतल रूप को जाल कहते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-032",
          question: {
            en: "How many squares are there in the net of a cube?",
            hi: "घन के जाल में कितने वर्ग होते हैं?"
          },
          options: [
            "6",
            "4",
            "8",
            "12"
          ],
          correctAnswer: "6",
          explanation: {
            en: "A cube has six faces, so its net has six squares.",
            hi: "घन के 6 फलक होते हैं, अतः जाल में 6 वर्ग होंगे।"
          }
        },
        {
          id: "maths-class7-ch13-033",
          question: {
            en: "Which shapes make up the net of a cylinder?",
            hi: "बेलन के जाल में कौन-सी आकृतियाँ होती हैं?"
          },
          options: [
            { en: "One rectangle and two circles", hi: "एक आयत और दो वृत्त" },
            { en: "Two rectangles and one circle", hi: "दो आयत और एक वृत्त" },
            { en: "Six squares", hi: "छह वर्ग" },
            { en: "One triangle and one circle", hi: "एक त्रिभुज और एक वृत्त" }
          ],
          correctAnswer: { en: "One rectangle and two circles", hi: "एक आयत और दो वृत्त" },
          explanation: {
            en: "The curved surface opens into a rectangle and the ends are circles.",
            hi: "वक्र पृष्ठ खुलकर आयत बनता है और दोनों सिरे वृत्त होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-034",
          question: {
            en: "Which shapes make up the net of a cone?",
            hi: "शंकु के जाल में कौन-सी आकृतियाँ होती हैं?"
          },
          options: [
            { en: "A circle and a sector", hi: "एक वृत्त और एक त्रिज्यखंड" },
            { en: "Two circles", hi: "दो वृत्त" },
            { en: "A rectangle and a square", hi: "एक आयत और एक वर्ग" },
            { en: "Four triangles", hi: "चार त्रिभुज" }
          ],
          correctAnswer: { en: "A circle and a sector", hi: "एक वृत्त और एक त्रिज्यखंड" },
          explanation: {
            en: "The base is a circle and the curved surface opens into a sector.",
            hi: "शंकु का आधार वृत्त और वक्र पृष्ठ खुलकर त्रिज्यखंड बनता है।"
          }
        },
        {
          id: "maths-class7-ch13-035",
          question: {
            en: "Which shapes make up the net of a square pyramid?",
            hi: "वर्गाकार पिरामिड के जाल में कौन-सी आकृतियाँ होती हैं?"
          },
          options: [
            { en: "One square and four triangles", hi: "एक वर्ग और चार त्रिभुज" },
            { en: "Six squares", hi: "छह वर्ग" },
            { en: "Two squares and four rectangles", hi: "दो वर्ग और चार आयत" },
            { en: "One circle and four triangles", hi: "एक वृत्त और चार त्रिभुज" }
          ],
          correctAnswer: { en: "One square and four triangles", hi: "एक वर्ग और चार त्रिभुज" },
          explanation: {
            en: "The base is a square with four triangular faces.",
            hi: "आधार वर्ग है और चार त्रिभुजाकार फलक होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-036",
          question: {
            en: "Which shapes make up the net of a cuboid?",
            hi: "घनाभ के जाल में कौन-सी आकृतियाँ होती हैं?"
          },
          options: [
            { en: "Six rectangles", hi: "छह आयत" },
            { en: "Six squares", hi: "छह वर्ग" },
            { en: "Four triangles", hi: "चार त्रिभुज" },
            { en: "Two circles", hi: "दो वृत्त" }
          ],
          correctAnswer: { en: "Six rectangles", hi: "छह आयत" },
          explanation: {
            en: "A cuboid has six rectangular faces.",
            hi: "घनाभ के छह आयताकार फलक होते हैं।"
          }
        },
        {
          id: "maths-class7-ch13-037",
          question: {
            en: "What is the view of a solid seen from above called?",
            hi: "किसी ठोस को ऊपर से देखने पर मिलने वाले दृश्य को क्या कहते हैं?"
          },
          options: [
            { en: "The top view", hi: "शीर्ष दृश्य" },
            { en: "The front view", hi: "अग्र दृश्य" },
            { en: "The side view", hi: "पार्श्व दृश्य" },
            { en: "The net", hi: "जाल" }
          ],
          correctAnswer: { en: "The top view", hi: "शीर्ष दृश्य" },
          explanation: {
            en: "The view from above is the top view.",
            hi: "ऊपर से देखने पर मिलने वाला दृश्य शीर्ष दृश्य कहलाता है।"
          }
        },
        {
          id: "maths-class7-ch13-038",
          question: {
            en: "What shape appears when a cylinder is viewed from the top?",
            hi: "बेलन को ऊपर से देखने पर कौन-सी आकृति दिखती है?"
          },
          options: [
            { en: "A circle", hi: "वृत्त" },
            { en: "A rectangle", hi: "आयत" },
            { en: "A triangle", hi: "त्रिभुज" },
            { en: "A square", hi: "वर्ग" }
          ],
          correctAnswer: { en: "A circle", hi: "वृत्त" },
          explanation: {
            en: "The top view of a cylinder is a circle.",
            hi: "बेलन का शीर्ष दृश्य वृत्त होता है।"
          }
        },
        {
          id: "maths-class7-ch13-039",
          question: {
            en: "What shape appears when an upright cylinder is viewed from the front?",
            hi: "खड़े बेलन को सामने से देखने पर कौन-सी आकृति दिखती है?"
          },
          options: [
            { en: "A rectangle", hi: "आयत" },
            { en: "A circle", hi: "वृत्त" },
            { en: "A triangle", hi: "त्रिभुज" },
            { en: "A cone", hi: "शंकु" }
          ],
          correctAnswer: { en: "A rectangle", hi: "आयत" },
          explanation: {
            en: "The front view of an upright cylinder is a rectangle.",
            hi: "खड़े बेलन का अग्र दृश्य आयत होता है।"
          }
        },
        {
          id: "maths-class7-ch13-040",
          question: {
            en: "What shape appears when a cone is viewed from the front?",
            hi: "शंकु को सामने से देखने पर कौन-सी आकृति दिखती है?"
          },
          options: [
            { en: "A triangle", hi: "त्रिभुज" },
            { en: "A circle", hi: "वृत्त" },
            { en: "A rectangle", hi: "आयत" },
            { en: "A square", hi: "वर्ग" }
          ],
          correctAnswer: { en: "A triangle", hi: "त्रिभुज" },
          explanation: {
            en: "The front view of a cone is a triangle.",
            hi: "शंकु का अग्र दृश्य त्रिभुज होता है।"
          }
        },
        {
          id: "maths-class7-ch13-041",
          question: {
            en: "What shape appears when a sphere is viewed from any direction?",
            hi: "गोले को किसी भी दिशा से देखने पर कौन-सी आकृति दिखती है?"
          },
          options: [
            { en: "A circle", hi: "वृत्त" },
            { en: "A square", hi: "वर्ग" },
            { en: "An oval", hi: "अंडाकार" },
            { en: "A triangle", hi: "त्रिभुज" }
          ],
          correctAnswer: { en: "A circle", hi: "वृत्त" },
          explanation: {
            en: "A sphere looks like a circle from every direction.",
            hi: "गोला हर दिशा से वृत्त जैसा दिखता है।"
          }
        },
        {
          id: "maths-class7-ch13-042",
          question: {
            en: "What shape appears when a cube is viewed face-on?",
            hi: "घन को किसी भी फलक की ओर से देखने पर कौन-सी आकृति दिखती है?"
          },
          options: [
            { en: "A square", hi: "वर्ग" },
            { en: "A rectangle", hi: "आयत" },
            { en: "A cube", hi: "घन" },
            { en: "A hexagon", hi: "षट्भुज" }
          ],
          correctAnswer: { en: "A square", hi: "वर्ग" },
          explanation: {
            en: "Every face-on view of a cube is a square.",
            hi: "घन का प्रत्येक दृश्य वर्ग होता है।"
          }
        },
        {
          id: "maths-class7-ch13-043",
          question: {
            en: "Which of these solids has a completely curved surface?",
            hi: "निम्न में से कौन-सा ठोस पूरी तरह वक्र पृष्ठ वाला है?"
          },
          options: [
            { en: "A sphere", hi: "गोला" },
            { en: "A cube", hi: "घन" },
            { en: "A cuboid", hi: "घनाभ" },
            { en: "A pyramid", hi: "पिरामिड" }
          ],
          correctAnswer: { en: "A sphere", hi: "गोला" },
          explanation: {
            en: "A sphere is entirely curved with no flat face.",
            hi: "गोले का पूरा पृष्ठ वक्र होता है, कोई समतल फलक नहीं।"
          }
        },
        {
          id: "maths-class7-ch13-044",
          question: {
            en: "A football is an example of which solid?",
            hi: "फुटबॉल किस ठोस आकृति का उदाहरण है?"
          },
          options: [
            { en: "A sphere", hi: "गोला" },
            { en: "A cylinder", hi: "बेलन" },
            { en: "A cone", hi: "शंकु" },
            { en: "A cube", hi: "घन" }
          ],
          correctAnswer: { en: "A sphere", hi: "गोला" },
          explanation: {
            en: "A football is spherical.",
            hi: "फुटबॉल गोले के आकार का होता है।"
          }
        },
        {
          id: "maths-class7-ch13-045",
          question: {
            en: "An ice-cream cone resembles which solid?",
            hi: "आइसक्रीम का कोन किस ठोस आकृति जैसा होता है?"
          },
          options: [
            { en: "A cone", hi: "शंकु" },
            { en: "A cylinder", hi: "बेलन" },
            { en: "A sphere", hi: "गोला" },
            { en: "A cuboid", hi: "घनाभ" }
          ],
          correctAnswer: { en: "A cone", hi: "शंकु" },
          explanation: {
            en: "An ice-cream cone is cone-shaped.",
            hi: "आइसक्रीम कोन शंकु के आकार का होता है।"
          }
        },
        {
          id: "maths-class7-ch13-046",
          question: {
            en: "A dice is an example of which solid?",
            hi: "पासा (डाइस) किस ठोस आकृति का उदाहरण है?"
          },
          options: [
            { en: "A cube", hi: "घन" },
            { en: "A cuboid", hi: "घनाभ" },
            { en: "A sphere", hi: "गोला" },
            { en: "A pyramid", hi: "पिरामिड" }
          ],
          correctAnswer: { en: "A cube", hi: "घन" },
          explanation: {
            en: "A dice is cube-shaped.",
            hi: "पासा घन के आकार का होता है।"
          }
        },
        {
          id: "maths-class7-ch13-047",
          question: {
            en: "A brick is an example of which solid?",
            hi: "ईंट किस ठोस आकृति का उदाहरण है?"
          },
          options: [
            { en: "A cuboid", hi: "घनाभ" },
            { en: "A cube", hi: "घन" },
            { en: "A cylinder", hi: "बेलन" },
            { en: "A cone", hi: "शंकु" }
          ],
          correctAnswer: { en: "A cuboid", hi: "घनाभ" },
          explanation: {
            en: "A brick is a cuboid.",
            hi: "ईंट घनाभ के आकार की होती है।"
          }
        },
        {
          id: "maths-class7-ch13-048",
          question: {
            en: "The pyramids of Egypt are examples of which solid?",
            hi: "मिस्र के पिरामिड किस ठोस आकृति के उदाहरण हैं?"
          },
          options: [
            { en: "A pyramid", hi: "पिरामिड" },
            { en: "A prism", hi: "प्रिज्म" },
            { en: "A cylinder", hi: "बेलन" },
            { en: "A sphere", hi: "गोला" }
          ],
          correctAnswer: { en: "A pyramid", hi: "पिरामिड" },
          explanation: {
            en: "They are square-based pyramids.",
            hi: "वे वर्गाकार आधार वाले पिरामिड हैं।"
          }
        },
        {
          id: "maths-class7-ch13-049",
          question: {
            en: "What is a solid whose faces are all polygons called?",
            hi: "जिस ठोस के सभी फलक बहुभुज हों, उसे क्या कहते हैं?"
          },
          options: [
            { en: "A polyhedron", hi: "बहुफलक" },
            { en: "A sphere", hi: "गोला" },
            { en: "A cylinder", hi: "बेलन" },
            { en: "A cone", hi: "शंकु" }
          ],
          correctAnswer: { en: "A polyhedron", hi: "बहुफलक" },
          explanation: {
            en: "Cubes, cuboids and pyramids are polyhedra.",
            hi: "घन, घनाभ और पिरामिड बहुफलक के उदाहरण हैं।"
          }
        },
        {
          id: "maths-class7-ch13-050",
          question: {
            en: "Is a cylinder a polyhedron?",
            hi: "क्या बेलन एक बहुफलक है?"
          },
          options: [
            { en: "No, because it has a curved surface", hi: "नहीं, क्योंकि उसका एक पृष्ठ वक्र है" },
            { en: "Yes, always", hi: "हाँ, हमेशा" },
            { en: "Yes, because it has two faces", hi: "हाँ, क्योंकि उसमें दो फलक हैं" },
            { en: "It cannot be decided", hi: "कहा नहीं जा सकता" }
          ],
          correctAnswer: { en: "No, because it has a curved surface", hi: "नहीं, क्योंकि उसका एक पृष्ठ वक्र है" },
          explanation: {
            en: "A polyhedron needs all flat polygonal faces, but a cylinder is curved.",
            hi: "बहुफलक के सभी फलक समतल बहुभुज होने चाहिए, पर बेलन में वक्र पृष्ठ है।"
          }
        }
          ]
        }
      ]
    },

    /* =================== GENERAL KNOWLEDGE — category-wise ================= */
    {
      id: "gk",
      icon: "globe",
      unitLabel: "Category",

      /* ----------------------------------------------------------------
         कक्षा 7 सामान्य ज्ञान — 15 श्रेणियाँ (केवल नाम)
         CLASS 7 GENERAL KNOWLEDGE — 15 categories (names only)

         हर श्रेणी अभी खाली है (questions: []). ऐप इन्हें
         "अभी कोई प्रश्न उपलब्ध नहीं है" के रूप में दिखाता है — कोई नकली क्विज़ नहीं।

         प्रश्न जोड़ने के लिए बस उसी श्रेणी की questions array भरें:

           questions: [
             {
               id: "gk-class7-worldhistory-001",
               question:      { en: "...", hi: "..." },
               options:       ["...", "...", "...", "..."],
               correctAnswer: "...",
               explanation:   { en: "...", hi: "..." }
             }
           ]

         Engine, navigation या UI में कुछ बदलने की ज़रूरत नहीं।
         ---------------------------------------------------------------- */
      groups: [
        {
          id: "indian-gk",
          name: {
            en: "Indian General Knowledge",
            hi: "भारत सामान्य ज्ञान"
          },
          questions: [
        {
          id: "gk-class7-indiangk-001",
          question: {
            en: "What is the national motto of India?",
            hi: "भारत का राष्ट्रीय आदर्श वाक्य क्या है?"
          },
          options: [
            { en: "Satyameva Jayate", hi: "सत्यमेव जयते" },
            { en: "Vande Mataram", hi: "वंदे मातरम्" },
            { en: "Jai Hind", hi: "जय हिंद" },
            { en: "Satyam Shivam Sundaram", hi: "सत्यम् शिवम् सुंदरम्" }
          ],
          correctAnswer: { en: "Satyameva Jayate", hi: "सत्यमेव जयते" },
          explanation: {
            en: "'Satyameva Jayate' is inscribed below the national emblem.",
            hi: "'सत्यमेव जयते' राष्ट्रीय चिह्न के नीचे अंकित है।"
          }
        },
        {
          id: "gk-class7-indiangk-002",
          question: {
            en: "Which is the national fruit of India?",
            hi: "भारत का राष्ट्रीय फल कौन-सा है?"
          },
          options: [
            { en: "Mango", hi: "आम" },
            { en: "Banana", hi: "केला" },
            { en: "Apple", hi: "सेब" },
            { en: "Guava", hi: "अमरूद" }
          ],
          correctAnswer: { en: "Mango", hi: "आम" },
          explanation: {
            en: "The mango is India's national fruit.",
            hi: "आम भारत का राष्ट्रीय फल है।"
          }
        },
        {
          id: "gk-class7-indiangk-003",
          question: {
            en: "India has no officially declared national game, but which sport is traditionally linked with it?",
            hi: "भारत का राष्ट्रीय खेल आधिकारिक रूप से घोषित नहीं है, पर कौन-सा खेल परंपरागत रूप से इससे जोड़ा जाता है?"
          },
          options: [
            { en: "Hockey", hi: "हॉकी" },
            { en: "Cricket", hi: "क्रिकेट" },
            { en: "Kabaddi", hi: "कबड्डी" },
            { en: "Football", hi: "फुटबॉल" }
          ],
          correctAnswer: { en: "Hockey", hi: "हॉकी" },
          explanation: {
            en: "Hockey is traditionally associated with India, though no game is officially declared.",
            hi: "हॉकी को परंपरागत रूप से भारत से जोड़ा जाता है, यद्यपि कोई खेल आधिकारिक रूप से घोषित नहीं है।"
          }
        },
        {
          id: "gk-class7-indiangk-004",
          question: {
            en: "Which is the national river of India?",
            hi: "भारत की राष्ट्रीय नदी कौन-सी है?"
          },
          options: [
            { en: "The Ganga", hi: "गंगा" },
            { en: "The Yamuna", hi: "यमुना" },
            { en: "The Godavari", hi: "गोदावरी" },
            { en: "The Narmada", hi: "नर्मदा" }
          ],
          correctAnswer: { en: "The Ganga", hi: "गंगा" },
          explanation: {
            en: "The Ganga was declared the national river in 2008.",
            hi: "गंगा को 2008 में राष्ट्रीय नदी घोषित किया गया।"
          }
        },
        {
          id: "gk-class7-indiangk-005",
          question: {
            en: "Which calendar is India's national calendar?",
            hi: "भारत का राष्ट्रीय कैलेंडर कौन-सा है?"
          },
          options: [
            { en: "The Saka calendar", hi: "शक संवत" },
            { en: "The Vikram Samvat", hi: "विक्रम संवत" },
            { en: "The Hijri calendar", hi: "हिजरी" },
            { en: "The Gregorian calendar", hi: "ग्रेगोरियन" }
          ],
          correctAnswer: { en: "The Saka calendar", hi: "शक संवत" },
          explanation: {
            en: "The national calendar based on the Saka era was adopted in 1957.",
            hi: "शक संवत पर आधारित राष्ट्रीय कैलेंडर 1957 में अपनाया गया।"
          }
        },
        {
          id: "gk-class7-indiangk-006",
          question: {
            en: "How many states does India have?",
            hi: "भारत में राज्यों की कुल संख्या कितनी है?"
          },
          options: [
            "28",
            "29",
            "27",
            "30"
          ],
          correctAnswer: "28",
          explanation: {
            en: "India presently has 28 states.",
            hi: "वर्तमान में भारत में 28 राज्य हैं।"
          }
        },
        {
          id: "gk-class7-indiangk-007",
          question: {
            en: "How many Union Territories does India have?",
            hi: "भारत में केंद्र शासित प्रदेशों की संख्या कितनी है?"
          },
          options: [
            "8",
            "7",
            "9",
            "6"
          ],
          correctAnswer: "8",
          explanation: {
            en: "India presently has 8 Union Territories.",
            hi: "वर्तमान में भारत में 8 केंद्र शासित प्रदेश हैं।"
          }
        },
        {
          id: "gk-class7-indiangk-008",
          question: {
            en: "Which is India's largest state by area?",
            hi: "क्षेत्रफल की दृष्टि से भारत का सबसे बड़ा राज्य कौन-सा है?"
          },
          options: [
            { en: "Rajasthan", hi: "राजस्थान" },
            { en: "Madhya Pradesh", hi: "मध्य प्रदेश" },
            { en: "Maharashtra", hi: "महाराष्ट्र" },
            { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" }
          ],
          correctAnswer: { en: "Rajasthan", hi: "राजस्थान" },
          explanation: {
            en: "Rajasthan is the largest Indian state by area.",
            hi: "राजस्थान क्षेत्रफल में भारत का सबसे बड़ा राज्य है।"
          }
        },
        {
          id: "gk-class7-indiangk-009",
          question: {
            en: "Which is India's most populous state?",
            hi: "जनसंख्या की दृष्टि से भारत का सबसे बड़ा राज्य कौन-सा है?"
          },
          options: [
            { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
            { en: "Maharashtra", hi: "महाराष्ट्र" },
            { en: "Bihar", hi: "बिहार" },
            { en: "West Bengal", hi: "पश्चिम बंगाल" }
          ],
          correctAnswer: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
          explanation: {
            en: "Uttar Pradesh has the largest population.",
            hi: "उत्तर प्रदेश जनसंख्या में सबसे बड़ा राज्य है।"
          }
        },
        {
          id: "gk-class7-indiangk-010",
          question: {
            en: "Which is India's smallest state by area?",
            hi: "क्षेत्रफल की दृष्टि से भारत का सबसे छोटा राज्य कौन-सा है?"
          },
          options: [
            { en: "Goa", hi: "गोवा" },
            { en: "Sikkim", hi: "सिक्किम" },
            { en: "Tripura", hi: "त्रिपुरा" },
            { en: "Nagaland", hi: "नागालैंड" }
          ],
          correctAnswer: { en: "Goa", hi: "गोवा" },
          explanation: {
            en: "Goa is the smallest Indian state by area.",
            hi: "गोवा क्षेत्रफल में भारत का सबसे छोटा राज्य है।"
          }
        },
        {
          id: "gk-class7-indiangk-011",
          question: {
            en: "Which is the official language of the Union of India?",
            hi: "भारत की राजभाषा कौन-सी है?"
          },
          options: [
            { en: "Hindi in the Devanagari script", hi: "हिंदी (देवनागरी लिपि में)" },
            { en: "English", hi: "अंग्रेजी" },
            { en: "Sanskrit", hi: "संस्कृत" },
            { en: "Urdu", hi: "उर्दू" }
          ],
          correctAnswer: { en: "Hindi in the Devanagari script", hi: "हिंदी (देवनागरी लिपि में)" },
          explanation: {
            en: "By Article 343, Hindi in Devanagari script is the official language of the Union.",
            hi: "अनुच्छेद 343 के अनुसार देवनागरी लिपि में हिंदी संघ की राजभाषा है।"
          }
        },
        {
          id: "gk-class7-indiangk-012",
          question: {
            en: "Which is the largest port in India?",
            hi: "भारत का सबसे बड़ा बंदरगाह कौन-सा है?"
          },
          options: [
            { en: "Mumbai", hi: "मुंबई" },
            { en: "Chennai", hi: "चेन्नई" },
            { en: "Kolkata", hi: "कोलकाता" },
            { en: "Kochi", hi: "कोच्चि" }
          ],
          correctAnswer: { en: "Mumbai", hi: "मुंबई" },
          explanation: {
            en: "Mumbai is India's largest natural port.",
            hi: "मुंबई भारत का सबसे बड़ा प्राकृतिक बंदरगाह है।"
          }
        },
        {
          id: "gk-class7-indiangk-013",
          question: {
            en: "Which station has the longest railway platform in India?",
            hi: "भारतीय रेलवे का सबसे लंबा प्लेटफॉर्म किस स्टेशन पर है?"
          },
          options: [
            { en: "Hubballi (Shri Siddharoodha Swamiji)", hi: "हुबली (श्री सिद्धारूढ़ स्वामीजी)" },
            { en: "Kharagpur", hi: "खड़गपुर" },
            { en: "Gorakhpur", hi: "गोरखपुर" },
            { en: "New Delhi", hi: "नई दिल्ली" }
          ],
          correctAnswer: { en: "Hubballi (Shri Siddharoodha Swamiji)", hi: "हुबली (श्री सिद्धारूढ़ स्वामीजी)" },
          explanation: {
            en: "Hubballi station in Karnataka has the world's longest platform.",
            hi: "कर्नाटक के हुबली स्टेशन का प्लेटफॉर्म विश्व का सबसे लंबा है।"
          }
        },
        {
          id: "gk-class7-indiangk-014",
          question: {
            en: "India's National Waterway 1 runs between which two cities?",
            hi: "भारत का राष्ट्रीय जलमार्ग-1 किन दो शहरों के बीच है?"
          },
          options: [
            { en: "Prayagraj and Haldia", hi: "प्रयागराज और हल्दिया" },
            { en: "Delhi and Agra", hi: "दिल्ली और आगरा" },
            { en: "Mumbai and Goa", hi: "मुंबई और गोवा" },
            { en: "Kochi and Chennai", hi: "कोच्चि और चेन्नई" }
          ],
          correctAnswer: { en: "Prayagraj and Haldia", hi: "प्रयागराज और हल्दिया" },
          explanation: {
            en: "It runs on the Ganga-Bhagirathi-Hooghly system from Prayagraj to Haldia.",
            hi: "गंगा-भागीरथी-हुगली नदी प्रणाली पर यह जलमार्ग प्रयागराज से हल्दिया तक है।"
          }
        },
        {
          id: "gk-class7-indiangk-015",
          question: {
            en: "Who is the supreme commander of the Indian armed forces?",
            hi: "भारतीय सेना का सर्वोच्च कमांडर कौन होता है?"
          },
          options: [
            { en: "The President", hi: "राष्ट्रपति" },
            { en: "The Prime Minister", hi: "प्रधानमंत्री" },
            { en: "The Defence Minister", hi: "रक्षा मंत्री" },
            { en: "The Army Chief", hi: "सेनाध्यक्ष" }
          ],
          correctAnswer: { en: "The President", hi: "राष्ट्रपति" },
          explanation: {
            en: "By the Constitution the President is the supreme commander.",
            hi: "संविधान के अनुसार राष्ट्रपति तीनों सेनाओं का सर्वोच्च कमांडर है।"
          }
        },
        {
          id: "gk-class7-indiangk-016",
          question: {
            en: "Which is the largest desert in India?",
            hi: "भारत का सबसे बड़ा रेगिस्तान कौन-सा है?"
          },
          options: [
            { en: "The Thar", hi: "थार" },
            { en: "The Rann of Kutch", hi: "कच्छ का रण" },
            { en: "The Ladakh cold desert", hi: "लद्दाख" },
            { en: "Aravalli", hi: "अरावली" }
          ],
          correctAnswer: { en: "The Thar", hi: "थार" },
          explanation: {
            en: "The Thar Desert in Rajasthan is India's largest.",
            hi: "थार मरुस्थल राजस्थान में स्थित भारत का सबसे बड़ा रेगिस्तान है।"
          }
        },
        {
          id: "gk-class7-indiangk-017",
          question: {
            en: "What was 'Operation Flood' in India related to?",
            hi: "भारत में 'ऑपरेशन फ्लड' किससे संबंधित था?"
          },
          options: [
            { en: "Milk production", hi: "दुग्ध उत्पादन" },
            { en: "Flood control", hi: "बाढ़ नियंत्रण" },
            { en: "Fisheries", hi: "मत्स्य पालन" },
            { en: "Irrigation", hi: "सिंचाई" }
          ],
          correctAnswer: { en: "Milk production", hi: "दुग्ध उत्पादन" },
          explanation: {
            en: "Operation Flood was the White Revolution programme that boosted milk output.",
            hi: "ऑपरेशन फ्लड श्वेत क्रांति का कार्यक्रम था, जिसने दुग्ध उत्पादन बढ़ाया।"
          }
        },
        {
          id: "gk-class7-indiangk-018",
          question: {
            en: "Which is India's largest public sector bank?",
            hi: "भारत का सबसे बड़ा सार्वजनिक क्षेत्र का बैंक कौन-सा है?"
          },
          options: [
            { en: "State Bank of India", hi: "भारतीय स्टेट बैंक" },
            { en: "Punjab National Bank", hi: "पंजाब नेशनल बैंक" },
            { en: "Bank of Baroda", hi: "बैंक ऑफ बड़ौदा" },
            { en: "Canara Bank", hi: "केनरा बैंक" }
          ],
          correctAnswer: { en: "State Bank of India", hi: "भारतीय स्टेट बैंक" },
          explanation: {
            en: "The State Bank of India is the country's largest public bank.",
            hi: "भारतीय स्टेट बैंक (SBI) देश का सबसे बड़ा सार्वजनिक बैंक है।"
          }
        },
        {
          id: "gk-class7-indiangk-019",
          question: {
            en: "Which committee recommended the Panchayati Raj system in India?",
            hi: "भारत में पंचायती राज व्यवस्था की सिफारिश किस समिति ने की थी?"
          },
          options: [
            { en: "The Balwant Rai Mehta Committee", hi: "बलवंत राय मेहता समिति" },
            { en: "The Sarkaria Commission", hi: "सरकारिया आयोग" },
            { en: "The Kothari Commission", hi: "कोठारी आयोग" },
            { en: "The Mandal Commission", hi: "मंडल आयोग" }
          ],
          correctAnswer: { en: "The Balwant Rai Mehta Committee", hi: "बलवंत राय मेहता समिति" },
          explanation: {
            en: "In 1957 the Balwant Rai Mehta Committee recommended three-tier Panchayati Raj.",
            hi: "1957 में बलवंत राय मेहता समिति ने त्रिस्तरीय पंचायती राज की सिफारिश की।"
          }
        },
        {
          id: "gk-class7-indiangk-020",
          question: {
            en: "Which is India's highest wartime gallantry award?",
            hi: "भारत का सर्वोच्च वीरता पुरस्कार (युद्धकाल) कौन-सा है?"
          },
          options: [
            { en: "The Param Vir Chakra", hi: "परमवीर चक्र" },
            { en: "The Ashok Chakra", hi: "अशोक चक्र" },
            { en: "The Maha Vir Chakra", hi: "महावीर चक्र" },
            { en: "The Shaurya Chakra", hi: "शौर्य चक्र" }
          ],
          correctAnswer: { en: "The Param Vir Chakra", hi: "परमवीर चक्र" },
          explanation: {
            en: "The Param Vir Chakra is the highest wartime gallantry award.",
            hi: "परमवीर चक्र युद्धकाल का सर्वोच्च वीरता सम्मान है।"
          }
        },
        {
          id: "gk-class7-indiangk-021",
          question: {
            en: "Which is India's highest peacetime gallantry award?",
            hi: "भारत का सर्वोच्च शांतिकालीन वीरता पुरस्कार कौन-सा है?"
          },
          options: [
            { en: "The Ashok Chakra", hi: "अशोक चक्र" },
            { en: "The Param Vir Chakra", hi: "परमवीर चक्र" },
            { en: "The Kirti Chakra", hi: "कीर्ति चक्र" },
            { en: "The Vir Chakra", hi: "वीर चक्र" }
          ],
          correctAnswer: { en: "The Ashok Chakra", hi: "अशोक चक्र" },
          explanation: {
            en: "The Ashok Chakra is the highest peacetime gallantry award.",
            hi: "अशोक चक्र शांतिकाल का सर्वोच्च वीरता पुरस्कार है।"
          }
        },
        {
          id: "gk-class7-indiangk-022",
          question: {
            en: "Which is India's highest sporting honour?",
            hi: "भारत का सर्वोच्च खेल सम्मान कौन-सा है?"
          },
          options: [
            { en: "The Major Dhyan Chand Khel Ratna", hi: "मेजर ध्यानचंद खेल रत्न" },
            { en: "The Arjuna Award", hi: "अर्जुन पुरस्कार" },
            { en: "The Dronacharya Award", hi: "द्रोणाचार्य पुरस्कार" },
            { en: "The Padma Shri", hi: "पद्मश्री" }
          ],
          correctAnswer: { en: "The Major Dhyan Chand Khel Ratna", hi: "मेजर ध्यानचंद खेल रत्न" },
          explanation: {
            en: "The Major Dhyan Chand Khel Ratna is India's top sports award.",
            hi: "मेजर ध्यानचंद खेल रत्न भारत का सर्वोच्च खेल सम्मान है।"
          }
        },
        {
          id: "gk-class7-indiangk-023",
          question: {
            en: "Which award is given to coaches who train sportspersons?",
            hi: "खिलाड़ियों को प्रशिक्षित करने वाले कोच को कौन-सा पुरस्कार दिया जाता है?"
          },
          options: [
            { en: "The Dronacharya Award", hi: "द्रोणाचार्य पुरस्कार" },
            { en: "The Arjuna Award", hi: "अर्जुन पुरस्कार" },
            { en: "The Khel Ratna", hi: "खेल रत्न" },
            { en: "The Bharat Ratna", hi: "भारत रत्न" }
          ],
          correctAnswer: { en: "The Dronacharya Award", hi: "द्रोणाचार्य पुरस्कार" },
          explanation: {
            en: "The Dronacharya Award honours outstanding coaches.",
            hi: "द्रोणाचार्य पुरस्कार उत्कृष्ट प्रशिक्षकों को दिया जाता है।"
          }
        },
        {
          id: "gk-class7-indiangk-024",
          question: {
            en: "In which year was the Reserve Bank of India established?",
            hi: "भारतीय रिजर्व बैंक की स्थापना किस वर्ष हुई?"
          },
          options: [
            "1935",
            "1947",
            "1950",
            "1921"
          ],
          correctAnswer: "1935",
          explanation: {
            en: "The Reserve Bank of India was established in 1935.",
            hi: "भारतीय रिजर्व बैंक की स्थापना 1935 में हुई थी।"
          }
        },
        {
          id: "gk-class7-indiangk-025",
          question: {
            en: "Which body has replaced the Planning Commission in India?",
            hi: "भारत में योजना आयोग का स्थान अब किस संस्था ने लिया है?"
          },
          options: [
            { en: "NITI Aayog", hi: "नीति आयोग" },
            { en: "The Finance Commission", hi: "वित्त आयोग" },
            { en: "The Election Commission", hi: "निर्वाचन आयोग" },
            { en: "The UPSC", hi: "संघ लोक सेवा आयोग" }
          ],
          correctAnswer: { en: "NITI Aayog", hi: "नीति आयोग" },
          explanation: {
            en: "NITI Aayog replaced the Planning Commission in 2015.",
            hi: "2015 में योजना आयोग के स्थान पर नीति आयोग बनाया गया।"
          }
        },
        {
          id: "gk-class7-indiangk-026",
          question: {
            en: "The Green Revolution in India mainly affected which crops?",
            hi: "भारत में 'हरित क्रांति' का मुख्य प्रभाव किस फसल पर पड़ा?"
          },
          options: [
            { en: "Wheat and rice", hi: "गेहूँ और चावल" },
            { en: "Cotton and jute", hi: "कपास और जूट" },
            { en: "Tea and coffee", hi: "चाय और कॉफी" },
            { en: "Sugarcane and tobacco", hi: "गन्ना और तंबाकू" }
          ],
          correctAnswer: { en: "Wheat and rice", hi: "गेहूँ और चावल" },
          explanation: {
            en: "The Green Revolution mainly raised wheat and rice output.",
            hi: "हरित क्रांति से मुख्यतः गेहूँ और चावल का उत्पादन बढ़ा।"
          }
        },
        {
          id: "gk-class7-indiangk-027",
          question: {
            en: "Which is the most widely spoken language in India?",
            hi: "भारत में सबसे अधिक बोली जाने वाली भाषा कौन-सी है?"
          },
          options: [
            { en: "Hindi", hi: "हिंदी" },
            { en: "Bengali", hi: "बांग्ला" },
            { en: "Telugu", hi: "तेलुगु" },
            { en: "Marathi", hi: "मराठी" }
          ],
          correctAnswer: { en: "Hindi", hi: "हिंदी" },
          explanation: {
            en: "Hindi is the most widely spoken language in India.",
            hi: "हिंदी भारत में सर्वाधिक बोली जाने वाली भाषा है।"
          }
        },
        {
          id: "gk-class7-indiangk-028",
          question: {
            en: "What does the Eighth Schedule of the Indian Constitution deal with?",
            hi: "भारतीय संविधान की आठवीं अनुसूची किससे संबंधित है?"
          },
          options: [
            { en: "Recognised languages", hi: "मान्यता प्राप्त भाषाओं से" },
            { en: "The list of states", hi: "राज्यों की सूची से" },
            { en: "Anti-defection law", hi: "दलबदल कानून से" },
            { en: "Forms of oath", hi: "शपथ के प्रारूप से" }
          ],
          correctAnswer: { en: "Recognised languages", hi: "मान्यता प्राप्त भाषाओं से" },
          explanation: {
            en: "The Eighth Schedule lists the languages recognised by the Constitution.",
            hi: "आठवीं अनुसूची में संविधान द्वारा मान्यता प्राप्त भाषाएँ सूचीबद्ध हैं।"
          }
        },
        {
          id: "gk-class7-indiangk-029",
          question: {
            en: "Which is India's first nuclear power plant?",
            hi: "भारत का पहला परमाणु ऊर्जा संयंत्र कौन-सा है?"
          },
          options: [
            { en: "Tarapur", hi: "तारापुर" },
            { en: "Kalpakkam", hi: "कलपक्कम" },
            { en: "Kaiga", hi: "कैगा" },
            { en: "Narora", hi: "नरोरा" }
          ],
          correctAnswer: { en: "Tarapur", hi: "तारापुर" },
          explanation: {
            en: "Tarapur in Maharashtra is India's first nuclear power plant.",
            hi: "महाराष्ट्र का तारापुर भारत का पहला परमाणु ऊर्जा संयंत्र है।"
          }
        },
        {
          id: "gk-class7-indiangk-030",
          question: {
            en: "How are members of the Lok Sabha elected?",
            hi: "भारत में 'लोकसभा' के सदस्य कैसे चुने जाते हैं?"
          },
          options: [
            { en: "By direct voting of the people", hi: "जनता द्वारा प्रत्यक्ष मतदान से" },
            { en: "By the state assemblies", hi: "राज्य विधानसभाओं द्वारा" },
            { en: "Nominated by the President", hi: "राष्ट्रपति द्वारा नामित" },
            { en: "Chosen by the Prime Minister", hi: "प्रधानमंत्री द्वारा चुने जाकर" }
          ],
          correctAnswer: { en: "By direct voting of the people", hi: "जनता द्वारा प्रत्यक्ष मतदान से" },
          explanation: {
            en: "Lok Sabha members are directly elected by adult franchise.",
            hi: "लोकसभा सदस्य वयस्क मताधिकार द्वारा सीधे चुने जाते हैं।"
          }
        },
        {
          id: "gk-class7-indiangk-031",
          question: {
            en: "Which is the longest national highway in India?",
            hi: "भारत का सबसे लंबा राष्ट्रीय राजमार्ग कौन-सा है?"
          },
          options: [
            "NH 44",
            "NH 27",
            "NH 48",
            "NH 16"
          ],
          correctAnswer: "NH 44",
          explanation: {
            en: "NH 44 runs from Srinagar to Kanyakumari and is the longest.",
            hi: "NH 44 श्रीनगर से कन्याकुमारी तक जाता है और सबसे लंबा है।"
          }
        },
        {
          id: "gk-class7-indiangk-032",
          question: {
            en: "What was the aim of India's Sarva Shiksha Abhiyan?",
            hi: "भारत में 'सर्व शिक्षा अभियान' का उद्देश्य क्या था?"
          },
          options: [
            { en: "Elementary education for all children", hi: "सभी बच्चों को प्रारंभिक शिक्षा देना" },
            { en: "Expanding higher education", hi: "उच्च शिक्षा बढ़ाना" },
            { en: "Promoting sports", hi: "खेल को बढ़ावा देना" },
            { en: "Building roads", hi: "सड़कें बनाना" }
          ],
          correctAnswer: { en: "Elementary education for all children", hi: "सभी बच्चों को प्रारंभिक शिक्षा देना" },
          explanation: {
            en: "The programme aimed at universal elementary education.",
            hi: "यह अभियान सार्वभौमिक प्रारंभिक शिक्षा के लिए चलाया गया।"
          }
        },
        {
          id: "gk-class7-indiangk-033",
          question: {
            en: "Who was India's first woman Chief Minister?",
            hi: "भारत की पहली महिला मुख्यमंत्री कौन थीं?"
          },
          options: [
            { en: "Sucheta Kriplani", hi: "सुचेता कृपलानी" },
            { en: "Indira Gandhi", hi: "इंदिरा गांधी" },
            { en: "Jayalalithaa", hi: "जयललिता" },
            { en: "Mamata Banerjee", hi: "ममता बनर्जी" }
          ],
          correctAnswer: { en: "Sucheta Kriplani", hi: "सुचेता कृपलानी" },
          explanation: {
            en: "Sucheta Kriplani of Uttar Pradesh was the first woman to hold the post.",
            hi: "सुचेता कृपलानी उत्तर प्रदेश की मुख्यमंत्री बनीं और यह पद पाने वाली पहली महिला थीं।"
          }
        },
        {
          id: "gk-class7-indiangk-034",
          question: {
            en: "Who presides over a joint sitting of both Houses of Parliament?",
            hi: "भारतीय संसद के दोनों सदनों की संयुक्त बैठक की अध्यक्षता कौन करता है?"
          },
          options: [
            { en: "The Speaker of the Lok Sabha", hi: "लोकसभा अध्यक्ष" },
            { en: "The Vice-President", hi: "उपराष्ट्रपति" },
            { en: "The President", hi: "राष्ट्रपति" },
            { en: "The Prime Minister", hi: "प्रधानमंत्री" }
          ],
          correctAnswer: { en: "The Speaker of the Lok Sabha", hi: "लोकसभा अध्यक्ष" },
          explanation: {
            en: "The Lok Sabha Speaker presides over a joint sitting.",
            hi: "संयुक्त बैठक की अध्यक्षता लोकसभा अध्यक्ष करता है।"
          }
        },
        {
          id: "gk-class7-indiangk-035",
          question: {
            en: "What is the White Revolution in India related to?",
            hi: "भारत में 'श्वेत क्रांति' किससे संबंधित है?"
          },
          options: [
            { en: "Milk", hi: "दूध" },
            { en: "Eggs", hi: "अंडा" },
            { en: "Fish", hi: "मछली" },
            { en: "Salt", hi: "नमक" }
          ],
          correctAnswer: { en: "Milk", hi: "दूध" },
          explanation: {
            en: "The White Revolution relates to increased milk production.",
            hi: "श्वेत क्रांति दुग्ध उत्पादन में वृद्धि से संबंधित है।"
          }
        },
        {
          id: "gk-class7-indiangk-036",
          question: {
            en: "What is the Blue Revolution in India related to?",
            hi: "भारत में 'नीली क्रांति' किससे संबंधित है?"
          },
          options: [
            { en: "Fisheries", hi: "मत्स्य पालन" },
            { en: "Water conservation", hi: "जल संरक्षण" },
            { en: "Indigo farming", hi: "नील की खेती" },
            { en: "Sky studies", hi: "आकाश अध्ययन" }
          ],
          correctAnswer: { en: "Fisheries", hi: "मत्स्य पालन" },
          explanation: {
            en: "The Blue Revolution relates to boosting fish production.",
            hi: "नीली क्रांति मत्स्य उत्पादन बढ़ाने से संबंधित है।"
          }
        },
        {
          id: "gk-class7-indiangk-037",
          question: {
            en: "India's national emblem is adapted from a pillar of which period?",
            hi: "भारत का राष्ट्रीय प्रतीक किस काल के स्तंभ से लिया गया है?"
          },
          options: [
            { en: "The Mauryan period", hi: "मौर्य काल" },
            { en: "The Gupta period", hi: "गुप्त काल" },
            { en: "The Mughal period", hi: "मुगल काल" },
            { en: "The Chola period", hi: "चोल काल" }
          ],
          correctAnswer: { en: "The Mauryan period", hi: "मौर्य काल" },
          explanation: {
            en: "It comes from Emperor Ashoka's Sarnath pillar of the Mauryan period.",
            hi: "यह सम्राट अशोक (मौर्य काल) के सारनाथ स्तंभ से लिया गया है।"
          }
        },
        {
          id: "gk-class7-indiangk-038",
          question: {
            en: "Which Indian state produces the most tea?",
            hi: "भारत में सबसे अधिक चाय किस राज्य में उत्पादित होती है?"
          },
          options: [
            { en: "Assam", hi: "असम" },
            { en: "Kerala", hi: "केरल" },
            { en: "West Bengal", hi: "पश्चिम बंगाल" },
            { en: "Tamil Nadu", hi: "तमिलनाडु" }
          ],
          correctAnswer: { en: "Assam", hi: "असम" },
          explanation: {
            en: "Assam is India's largest tea-producing state.",
            hi: "असम भारत का सबसे बड़ा चाय उत्पादक राज्य है।"
          }
        },
        {
          id: "gk-class7-indiangk-039",
          question: {
            en: "Which state is called the 'Spice Garden of India'?",
            hi: "भारत का 'मसालों का बगीचा' किस राज्य को कहा जाता है?"
          },
          options: [
            { en: "Kerala", hi: "केरल" },
            { en: "Punjab", hi: "पंजाब" },
            { en: "Gujarat", hi: "गुजरात" },
            { en: "Odisha", hi: "ओडिशा" }
          ],
          correctAnswer: { en: "Kerala", hi: "केरल" },
          explanation: {
            en: "Kerala is known as the Spice Garden of India.",
            hi: "केरल को मसालों का बगीचा कहा जाता है।"
          }
        },
        {
          id: "gk-class7-indiangk-040",
          question: {
            en: "Which Indian state has the highest literacy rate?",
            hi: "भारत में सर्वाधिक साक्षरता दर वाला राज्य कौन-सा है?"
          },
          options: [
            { en: "Kerala", hi: "केरल" },
            { en: "Mizoram", hi: "मिजोरम" },
            { en: "Goa", hi: "गोवा" },
            { en: "Tripura", hi: "त्रिपुरा" }
          ],
          correctAnswer: { en: "Kerala", hi: "केरल" },
          explanation: {
            en: "Kerala has the highest literacy rate in India.",
            hi: "केरल भारत का सर्वाधिक साक्षर राज्य है।"
          }
        },
        {
          id: "gk-class7-indiangk-041",
          question: {
            en: "In which year was the Indian Postal Department set up in the British era?",
            hi: "भारतीय डाक विभाग की स्थापना ब्रिटिश काल में किस वर्ष हुई?"
          },
          options: [
            "1854",
            "1901",
            "1947",
            "1774"
          ],
          correctAnswer: "1854",
          explanation: {
            en: "The modern Indian Postal Department was set up in 1854.",
            hi: "आधुनिक भारतीय डाक विभाग की स्थापना 1854 में हुई।"
          }
        },
        {
          id: "gk-class7-indiangk-042",
          question: {
            en: "Which is regarded as India's earliest university?",
            hi: "भारत का पहला विश्वविद्यालय किसे माना जाता है?"
          },
          options: [
            { en: "Nalanda", hi: "नालंदा" },
            { en: "Delhi University", hi: "दिल्ली विश्वविद्यालय" },
            { en: "Calcutta University", hi: "कलकत्ता विश्वविद्यालय" },
            { en: "Banaras Hindu University", hi: "बनारस हिंदू विश्वविद्यालय" }
          ],
          correctAnswer: { en: "Nalanda", hi: "नालंदा" },
          explanation: {
            en: "Ancient Nalanda is counted among the world's oldest universities.",
            hi: "प्राचीन नालंदा विश्वविद्यालय विश्व के प्राचीनतम विश्वविद्यालयों में गिना जाता है।"
          }
        },
        {
          id: "gk-class7-indiangk-043",
          question: {
            en: "When was 'Jana Gana Mana' adopted as the national anthem?",
            hi: "भारत में 'जन गण मन' को राष्ट्रगान के रूप में कब अपनाया गया?"
          },
          options: [
            "1950",
            "1947",
            "1930",
            "1962"
          ],
          correctAnswer: "1950",
          explanation: {
            en: "The Constituent Assembly adopted it on 24 January 1950.",
            hi: "संविधान सभा ने 24 जनवरी 1950 को इसे राष्ट्रगान के रूप में अपनाया।"
          }
        },
        {
          id: "gk-class7-indiangk-044",
          question: {
            en: "Roughly how long does the full national anthem take?",
            hi: "राष्ट्रगान गाने में लगभग कितना समय निर्धारित है?"
          },
          options: [
            { en: "52 seconds", hi: "52 सेकंड" },
            { en: "30 seconds", hi: "30 सेकंड" },
            { en: "2 minutes", hi: "2 मिनट" },
            { en: "90 seconds", hi: "90 सेकंड" }
          ],
          correctAnswer: { en: "52 seconds", hi: "52 सेकंड" },
          explanation: {
            en: "The full anthem takes about 52 seconds.",
            hi: "पूर्ण राष्ट्रगान लगभग 52 सेकंड में गाया जाता है।"
          }
        },
        {
          id: "gk-class7-indiangk-045",
          question: {
            en: "Who declares a state of emergency in India?",
            hi: "भारत में आपातकाल की घोषणा कौन करता है?"
          },
          options: [
            { en: "The President", hi: "राष्ट्रपति" },
            { en: "The Prime Minister", hi: "प्रधानमंत्री" },
            { en: "The Supreme Court", hi: "सर्वोच्च न्यायालय" },
            { en: "The Speaker", hi: "लोकसभा अध्यक्ष" }
          ],
          correctAnswer: { en: "The President", hi: "राष्ट्रपति" },
          explanation: {
            en: "The President declares it on the advice of the Council of Ministers.",
            hi: "मंत्रिपरिषद की सलाह पर राष्ट्रपति आपातकाल घोषित करता है।"
          }
        },
        {
          id: "gk-class7-indiangk-046",
          question: {
            en: "Which is the largest stadium in India?",
            hi: "भारत का सबसे बड़ा स्टेडियम कौन-सा है?"
          },
          options: [
            { en: "Narendra Modi Stadium, Ahmedabad", hi: "नरेंद्र मोदी स्टेडियम, अहमदाबाद" },
            { en: "Eden Gardens, Kolkata", hi: "ईडन गार्डन्स, कोलकाता" },
            { en: "Wankhede, Mumbai", hi: "वानखेड़े, मुंबई" },
            { en: "Chinnaswamy, Bengaluru", hi: "चिन्नास्वामी, बेंगलुरु" }
          ],
          correctAnswer: { en: "Narendra Modi Stadium, Ahmedabad", hi: "नरेंद्र मोदी स्टेडियम, अहमदाबाद" },
          explanation: {
            en: "Ahmedabad's Narendra Modi Stadium is the world's largest cricket stadium by capacity.",
            hi: "अहमदाबाद का नरेंद्र मोदी स्टेडियम दर्शक क्षमता में विश्व का सबसे बड़ा क्रिकेट स्टेडियम है।"
          }
        },
        {
          id: "gk-class7-indiangk-047",
          question: {
            en: "Which body issues the Aadhaar card in India?",
            hi: "भारत में 'आधार' कार्ड कौन-सी संस्था जारी करती है?"
          },
          options: [
            "UIDAI",
            "RBI",
            "SEBI",
            "ISRO"
          ],
          correctAnswer: "UIDAI",
          explanation: {
            en: "The Unique Identification Authority of India (UIDAI) issues Aadhaar.",
            hi: "भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI) आधार जारी करता है।"
          }
        },
        {
          id: "gk-class7-indiangk-048",
          question: {
            en: "Who chairs India's National Disaster Management Authority?",
            hi: "भारत में राष्ट्रीय आपदा प्रबंधन प्राधिकरण का अध्यक्ष कौन होता है?"
          },
          options: [
            { en: "The Prime Minister", hi: "प्रधानमंत्री" },
            { en: "The President", hi: "राष्ट्रपति" },
            { en: "The Home Minister", hi: "गृह मंत्री" },
            { en: "The Defence Minister", hi: "रक्षा मंत्री" }
          ],
          correctAnswer: { en: "The Prime Minister", hi: "प्रधानमंत्री" },
          explanation: {
            en: "The Prime Minister is the ex-officio chairperson of the NDMA.",
            hi: "NDMA का पदेन अध्यक्ष प्रधानमंत्री होता है।"
          }
        },
        {
          id: "gk-class7-indiangk-049",
          question: {
            en: "Which Indian state has the longest coastline?",
            hi: "भारत की सबसे लंबी तटरेखा वाला राज्य कौन-सा है?"
          },
          options: [
            { en: "Gujarat", hi: "गुजरात" },
            { en: "Andhra Pradesh", hi: "आंध्र प्रदेश" },
            { en: "Tamil Nadu", hi: "तमिलनाडु" },
            { en: "Maharashtra", hi: "महाराष्ट्र" }
          ],
          correctAnswer: { en: "Gujarat", hi: "गुजरात" },
          explanation: {
            en: "Gujarat has the longest coastline in India.",
            hi: "गुजरात की तटरेखा भारत में सबसे लंबी है।"
          }
        },
        {
          id: "gk-class7-indiangk-050",
          question: {
            en: "By what name is India's rural employment guarantee scheme known?",
            hi: "भारत में 'राष्ट्रीय ग्रामीण रोजगार गारंटी' योजना किस नाम से जानी जाती है?"
          },
          options: [
            "MGNREGA",
            "PMAY",
            "NRHM",
            "RTE"
          ],
          correctAnswer: "MGNREGA",
          explanation: {
            en: "It is the Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA).",
            hi: "यह महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम (MGNREGA) है।"
          }
        }
          ]
        },
        {
          id: "world-gk",
          name: {
            en: "World General Knowledge",
            hi: "विश्व सामान्य ज्ञान"
          },
          questions: [
        {
          id: "gk-class7-worldgk-001",
          question: {
            en: "In which year was the United Nations founded?",
            hi: "संयुक्त राष्ट्र संघ की स्थापना किस वर्ष हुई?"
          },
          options: [
            "1945",
            "1919",
            "1950",
            "1939"
          ],
          correctAnswer: "1945",
          explanation: {
            en: "The UN was founded on 24 October 1945 after World War II.",
            hi: "द्वितीय विश्व युद्ध के बाद 24 अक्टूबर 1945 को संयुक्त राष्ट्र की स्थापना हुई।"
          }
        },
        {
          id: "gk-class7-worldgk-002",
          question: {
            en: "How many permanent members does the UN Security Council have?",
            hi: "संयुक्त राष्ट्र सुरक्षा परिषद के स्थायी सदस्यों की संख्या कितनी है?"
          },
          options: [
            "5",
            "10",
            "15",
            "7"
          ],
          correctAnswer: "5",
          explanation: {
            en: "The USA, Russia, China, the UK and France are the five permanent members.",
            hi: "अमेरिका, रूस, चीन, ब्रिटेन और फ्रांस — पाँच स्थायी सदस्य हैं।"
          }
        },
        {
          id: "gk-class7-worldgk-003",
          question: {
            en: "Where is the International Court of Justice located?",
            hi: "अंतर्राष्ट्रीय न्यायालय कहाँ स्थित है?"
          },
          options: [
            { en: "The Hague, Netherlands", hi: "हेग, नीदरलैंड" },
            { en: "New York, USA", hi: "न्यूयॉर्क, अमेरिका" },
            { en: "Geneva, Switzerland", hi: "जिनेवा, स्विट्जरलैंड" },
            { en: "Paris, France", hi: "पेरिस, फ्रांस" }
          ],
          correctAnswer: { en: "The Hague, Netherlands", hi: "हेग, नीदरलैंड" },
          explanation: {
            en: "The ICJ sits at The Hague in the Netherlands.",
            hi: "अंतर्राष्ट्रीय न्यायालय नीदरलैंड के हेग शहर में है।"
          }
        },
        {
          id: "gk-class7-worldgk-004",
          question: {
            en: "Where is the headquarters of the World Health Organization?",
            hi: "विश्व स्वास्थ्य संगठन का मुख्यालय कहाँ है?"
          },
          options: [
            { en: "Geneva", hi: "जिनेवा" },
            { en: "New York", hi: "न्यूयॉर्क" },
            { en: "Paris", hi: "पेरिस" },
            { en: "Rome", hi: "रोम" }
          ],
          correctAnswer: { en: "Geneva", hi: "जिनेवा" },
          explanation: {
            en: "The WHO is headquartered in Geneva, Switzerland.",
            hi: "WHO का मुख्यालय स्विट्जरलैंड के जिनेवा में है।"
          }
        },
        {
          id: "gk-class7-worldgk-005",
          question: {
            en: "In which city is UNESCO headquartered?",
            hi: "यूनेस्को का मुख्यालय किस शहर में है?"
          },
          options: [
            { en: "Paris", hi: "पेरिस" },
            { en: "London", hi: "लंदन" },
            { en: "Geneva", hi: "जिनेवा" },
            { en: "Vienna", hi: "वियना" }
          ],
          correctAnswer: { en: "Paris", hi: "पेरिस" },
          explanation: {
            en: "UNESCO is headquartered in Paris, France.",
            hi: "यूनेस्को का मुख्यालय फ्रांस की राजधानी पेरिस में है।"
          }
        },
        {
          id: "gk-class7-worldgk-006",
          question: {
            en: "Which is the largest country in the world by area?",
            hi: "विश्व का सबसे बड़ा देश (क्षेत्रफल में) कौन-सा है?"
          },
          options: [
            { en: "Russia", hi: "रूस" },
            { en: "Canada", hi: "कनाडा" },
            { en: "China", hi: "चीन" },
            { en: "The USA", hi: "अमेरिका" }
          ],
          correctAnswer: { en: "Russia", hi: "रूस" },
          explanation: {
            en: "Russia is the largest country by area.",
            hi: "रूस क्षेत्रफल में विश्व का सबसे बड़ा देश है।"
          }
        },
        {
          id: "gk-class7-worldgk-007",
          question: {
            en: "Which is the smallest country in the world by area?",
            hi: "क्षेत्रफल में विश्व का सबसे छोटा देश कौन-सा है?"
          },
          options: [
            { en: "Vatican City", hi: "वेटिकन सिटी" },
            { en: "Monaco", hi: "मोनाको" },
            { en: "Nauru", hi: "नाउरू" },
            { en: "San Marino", hi: "सैन मैरिनो" }
          ],
          correctAnswer: { en: "Vatican City", hi: "वेटिकन सिटी" },
          explanation: {
            en: "Vatican City is the world's smallest independent country.",
            hi: "वेटिकन सिटी विश्व का सबसे छोटा स्वतंत्र देश है।"
          }
        },
        {
          id: "gk-class7-worldgk-008",
          question: {
            en: "What is the currency of Japan?",
            hi: "जापान की मुद्रा क्या है?"
          },
          options: [
            { en: "Yen", hi: "येन" },
            { en: "Won", hi: "वॉन" },
            { en: "Yuan", hi: "युआन" },
            { en: "Ringgit", hi: "रिंगिट" }
          ],
          correctAnswer: { en: "Yen", hi: "येन" },
          explanation: {
            en: "Japan's currency is the yen.",
            hi: "जापान की मुद्रा येन है।"
          }
        },
        {
          id: "gk-class7-worldgk-009",
          question: {
            en: "What is the currency of China?",
            hi: "चीन की मुद्रा क्या है?"
          },
          options: [
            { en: "Yuan", hi: "युआन" },
            { en: "Yen", hi: "येन" },
            { en: "Dollar", hi: "डॉलर" },
            { en: "Baht", hi: "बात" }
          ],
          correctAnswer: { en: "Yuan", hi: "युआन" },
          explanation: {
            en: "China's currency is the yuan (renminbi).",
            hi: "चीन की मुद्रा युआन (रॅन्मिन्बी) है।"
          }
        },
        {
          id: "gk-class7-worldgk-010",
          question: {
            en: "What is the currency of the United Kingdom?",
            hi: "ब्रिटेन की मुद्रा क्या है?"
          },
          options: [
            { en: "Pound sterling", hi: "पाउंड स्टर्लिंग" },
            { en: "Euro", hi: "यूरो" },
            { en: "Dollar", hi: "डॉलर" },
            { en: "Franc", hi: "फ्रैंक" }
          ],
          correctAnswer: { en: "Pound sterling", hi: "पाउंड स्टर्लिंग" },
          explanation: {
            en: "The UK's currency is the pound sterling.",
            hi: "ब्रिटेन की मुद्रा पाउंड स्टर्लिंग है।"
          }
        },
        {
          id: "gk-class7-worldgk-011",
          question: {
            en: "Which country is called the 'Land of the Rising Sun'?",
            hi: "'उगते सूरज का देश' किसे कहा जाता है?"
          },
          options: [
            { en: "Japan", hi: "जापान" },
            { en: "China", hi: "चीन" },
            { en: "Thailand", hi: "थाईलैंड" },
            { en: "Korea", hi: "कोरिया" }
          ],
          correctAnswer: { en: "Japan", hi: "जापान" },
          explanation: {
            en: "Japan is called the Land of the Rising Sun.",
            hi: "जापान को उगते सूरज का देश कहा जाता है।"
          }
        },
        {
          id: "gk-class7-worldgk-012",
          question: {
            en: "Which country is called the 'Land of the Midnight Sun'?",
            hi: "'मध्यरात्रि के सूर्य का देश' किसे कहा जाता है?"
          },
          options: [
            { en: "Norway", hi: "नॉर्वे" },
            { en: "Sweden", hi: "स्वीडन" },
            { en: "Russia", hi: "रूस" },
            { en: "Canada", hi: "कनाडा" }
          ],
          correctAnswer: { en: "Norway", hi: "नॉर्वे" },
          explanation: {
            en: "Norway is known as the Land of the Midnight Sun.",
            hi: "नॉर्वे को मध्यरात्रि के सूर्य का देश कहा जाता है।"
          }
        },
        {
          id: "gk-class7-worldgk-013",
          question: {
            en: "Which country is known as the 'Land of White Elephants'?",
            hi: "'श्वेत हाथियों का देश' किसे कहा जाता है?"
          },
          options: [
            { en: "Thailand", hi: "थाईलैंड" },
            { en: "Sri Lanka", hi: "श्रीलंका" },
            { en: "Myanmar", hi: "म्यांमार" },
            { en: "Nepal", hi: "नेपाल" }
          ],
          correctAnswer: { en: "Thailand", hi: "थाईलैंड" },
          explanation: {
            en: "Thailand is called the Land of White Elephants.",
            hi: "थाईलैंड को श्वेत हाथियों का देश कहा जाता है।"
          }
        },
        {
          id: "gk-class7-worldgk-014",
          question: {
            en: "Which is the most populous continent in the world?",
            hi: "विश्व का सबसे अधिक जनसंख्या वाला महाद्वीप कौन-सा है?"
          },
          options: [
            { en: "Asia", hi: "एशिया" },
            { en: "Africa", hi: "अफ्रीका" },
            { en: "Europe", hi: "यूरोप" },
            { en: "North America", hi: "उत्तरी अमेरिका" }
          ],
          correctAnswer: { en: "Asia", hi: "एशिया" },
          explanation: {
            en: "Asia is the largest continent in both area and population.",
            hi: "एशिया जनसंख्या और क्षेत्रफल दोनों में सबसे बड़ा महाद्वीप है।"
          }
        },
        {
          id: "gk-class7-worldgk-015",
          question: {
            en: "Which is the smallest continent in the world?",
            hi: "विश्व का सबसे छोटा महाद्वीप कौन-सा है?"
          },
          options: [
            { en: "Australia", hi: "ऑस्ट्रेलिया" },
            { en: "Europe", hi: "यूरोप" },
            { en: "Antarctica", hi: "अंटार्कटिका" },
            { en: "South America", hi: "दक्षिण अमेरिका" }
          ],
          correctAnswer: { en: "Australia", hi: "ऑस्ट्रेलिया" },
          explanation: {
            en: "Australia is the smallest continent by area.",
            hi: "ऑस्ट्रेलिया क्षेत्रफल में सबसे छोटा महाद्वीप है।"
          }
        },
        {
          id: "gk-class7-worldgk-016",
          question: {
            en: "In which country did the Olympic Games originate?",
            hi: "ओलंपिक खेलों का आरंभ किस देश में हुआ था?"
          },
          options: [
            { en: "Greece", hi: "यूनान (ग्रीस)" },
            { en: "Italy", hi: "इटली" },
            { en: "Egypt", hi: "मिस्र" },
            { en: "China", hi: "चीन" }
          ],
          correctAnswer: { en: "Greece", hi: "यूनान (ग्रीस)" },
          explanation: {
            en: "The ancient Olympics began at Olympia in Greece.",
            hi: "प्राचीन ओलंपिक खेल यूनान के ओलंपिया में आरंभ हुए थे।"
          }
        },
        {
          id: "gk-class7-worldgk-017",
          question: {
            en: "In which year were the first modern Olympic Games held?",
            hi: "आधुनिक ओलंपिक खेल पहली बार किस वर्ष हुए?"
          },
          options: [
            "1896",
            "1900",
            "1924",
            "1876"
          ],
          correctAnswer: "1896",
          explanation: {
            en: "The first modern Olympics were held in Athens in 1896.",
            hi: "पहले आधुनिक ओलंपिक 1896 में एथेंस में हुए।"
          }
        },
        {
          id: "gk-class7-worldgk-018",
          question: {
            en: "Who founded the Red Cross?",
            hi: "रेड क्रॉस की स्थापना किसने की?"
          },
          options: [
            { en: "Henry Dunant", hi: "हेनरी ड्यूनांट" },
            { en: "Florence Nightingale", hi: "फ्लोरेंस नाइटिंगेल" },
            { en: "Alfred Nobel", hi: "अल्फ्रेड नोबेल" },
            { en: "Mother Teresa", hi: "मदर टेरेसा" }
          ],
          correctAnswer: { en: "Henry Dunant", hi: "हेनरी ड्यूनांट" },
          explanation: {
            en: "Swiss humanitarian Henry Dunant founded the Red Cross.",
            hi: "स्विस समाजसेवी हेनरी ड्यूनांट ने रेड क्रॉस की स्थापना की।"
          }
        },
        {
          id: "gk-class7-worldgk-019",
          question: {
            en: "From which country are the Nobel Prizes awarded?",
            hi: "नोबेल पुरस्कार किस देश से दिए जाते हैं?"
          },
          options: [
            { en: "Sweden", hi: "स्वीडन" },
            { en: "Switzerland", hi: "स्विट्जरलैंड" },
            { en: "Norway", hi: "नॉर्वे" },
            { en: "Denmark", hi: "डेनमार्क" }
          ],
          correctAnswer: { en: "Sweden", hi: "स्वीडन" },
          explanation: {
            en: "The Nobel Prizes come from Sweden; the Peace Prize is awarded in Norway.",
            hi: "नोबेल पुरस्कार स्वीडन से दिए जाते हैं; शांति पुरस्कार नॉर्वे में प्रदान किया जाता है।"
          }
        },
        {
          id: "gk-class7-worldgk-020",
          question: {
            en: "What is the capital of the United States?",
            hi: "अमेरिका की राजधानी कौन-सी है?"
          },
          options: [
            { en: "Washington D.C.", hi: "वाशिंगटन डी.सी." },
            { en: "New York", hi: "न्यूयॉर्क" },
            { en: "Los Angeles", hi: "लॉस एंजिल्स" },
            { en: "Chicago", hi: "शिकागो" }
          ],
          correctAnswer: { en: "Washington D.C.", hi: "वाशिंगटन डी.सी." },
          explanation: {
            en: "The capital of the USA is Washington D.C.",
            hi: "अमेरिका की राजधानी वाशिंगटन डी.सी. है।"
          }
        },
        {
          id: "gk-class7-worldgk-021",
          question: {
            en: "What is the capital of Australia?",
            hi: "ऑस्ट्रेलिया की राजधानी कौन-सी है?"
          },
          options: [
            { en: "Canberra", hi: "कैनबरा" },
            { en: "Sydney", hi: "सिडनी" },
            { en: "Melbourne", hi: "मेलबर्न" },
            { en: "Perth", hi: "पर्थ" }
          ],
          correctAnswer: { en: "Canberra", hi: "कैनबरा" },
          explanation: {
            en: "Australia's capital is Canberra, not Sydney.",
            hi: "ऑस्ट्रेलिया की राजधानी कैनबरा है, सिडनी नहीं।"
          }
        },
        {
          id: "gk-class7-worldgk-022",
          question: {
            en: "What is the capital of Canada?",
            hi: "कनाडा की राजधानी कौन-सी है?"
          },
          options: [
            { en: "Ottawa", hi: "ओटावा" },
            { en: "Toronto", hi: "टोरंटो" },
            { en: "Vancouver", hi: "वैंकूवर" },
            { en: "Montreal", hi: "मॉन्ट्रियल" }
          ],
          correctAnswer: { en: "Ottawa", hi: "ओटावा" },
          explanation: {
            en: "Canada's capital is Ottawa.",
            hi: "कनाडा की राजधानी ओटावा है।"
          }
        },
        {
          id: "gk-class7-worldgk-023",
          question: {
            en: "What is the capital of Nepal?",
            hi: "नेपाल की राजधानी कौन-सी है?"
          },
          options: [
            { en: "Kathmandu", hi: "काठमांडू" },
            { en: "Pokhara", hi: "पोखरा" },
            { en: "Lhasa", hi: "ल्हासा" },
            { en: "Thimphu", hi: "थिम्पू" }
          ],
          correctAnswer: { en: "Kathmandu", hi: "काठमांडू" },
          explanation: {
            en: "Nepal's capital is Kathmandu.",
            hi: "नेपाल की राजधानी काठमांडू है।"
          }
        },
        {
          id: "gk-class7-worldgk-024",
          question: {
            en: "What is the capital of Bhutan?",
            hi: "भूटान की राजधानी कौन-सी है?"
          },
          options: [
            { en: "Thimphu", hi: "थिम्पू" },
            { en: "Kathmandu", hi: "काठमांडू" },
            { en: "Dhaka", hi: "ढाका" },
            { en: "Colombo", hi: "कोलंबो" }
          ],
          correctAnswer: { en: "Thimphu", hi: "थिम्पू" },
          explanation: {
            en: "Bhutan's capital is Thimphu.",
            hi: "भूटान की राजधानी थिम्पू है।"
          }
        },
        {
          id: "gk-class7-worldgk-025",
          question: {
            en: "What is the capital of Bangladesh?",
            hi: "बांग्लादेश की राजधानी कौन-सी है?"
          },
          options: [
            { en: "Dhaka", hi: "ढाका" },
            { en: "Chittagong", hi: "चटगाँव" },
            { en: "Kolkata", hi: "कोलकाता" },
            { en: "Khulna", hi: "खुलना" }
          ],
          correctAnswer: { en: "Dhaka", hi: "ढाका" },
          explanation: {
            en: "Bangladesh's capital is Dhaka.",
            hi: "बांग्लादेश की राजधानी ढाका है।"
          }
        },
        {
          id: "gk-class7-worldgk-026",
          question: {
            en: "Which is the commercial capital of Sri Lanka?",
            hi: "श्रीलंका की वाणिज्यिक राजधानी कौन-सी है?"
          },
          options: [
            { en: "Colombo", hi: "कोलंबो" },
            { en: "Kandy", hi: "कैंडी" },
            { en: "Jaffna", hi: "जाफना" },
            { en: "Galle", hi: "गाले" }
          ],
          correctAnswer: { en: "Colombo", hi: "कोलंबो" },
          explanation: {
            en: "Colombo is Sri Lanka's largest city and commercial capital.",
            hi: "कोलंबो श्रीलंका की सबसे बड़ी नगरी और वाणिज्यिक राजधानी है।"
          }
        },
        {
          id: "gk-class7-worldgk-027",
          question: {
            en: "Where is the World Trade Organization headquartered?",
            hi: "विश्व व्यापार संगठन (WTO) का मुख्यालय कहाँ है?"
          },
          options: [
            { en: "Geneva", hi: "जिनेवा" },
            { en: "New York", hi: "न्यूयॉर्क" },
            { en: "Brussels", hi: "ब्रुसेल्स" },
            { en: "Tokyo", hi: "टोक्यो" }
          ],
          correctAnswer: { en: "Geneva", hi: "जिनेवा" },
          explanation: {
            en: "The WTO is headquartered in Geneva.",
            hi: "WTO का मुख्यालय जिनेवा में है।"
          }
        },
        {
          id: "gk-class7-worldgk-028",
          question: {
            en: "Where is the International Monetary Fund headquartered?",
            hi: "अंतर्राष्ट्रीय मुद्रा कोष (IMF) का मुख्यालय कहाँ है?"
          },
          options: [
            { en: "Washington D.C.", hi: "वाशिंगटन डी.सी." },
            { en: "London", hi: "लंदन" },
            { en: "Geneva", hi: "जिनेवा" },
            { en: "Paris", hi: "पेरिस" }
          ],
          correctAnswer: { en: "Washington D.C.", hi: "वाशिंगटन डी.सी." },
          explanation: {
            en: "The IMF is headquartered in Washington D.C.",
            hi: "IMF का मुख्यालय वाशिंगटन डी.सी. में है।"
          }
        },
        {
          id: "gk-class7-worldgk-029",
          question: {
            en: "Where is the SAARC secretariat located?",
            hi: "सार्क (SAARC) का मुख्यालय कहाँ है?"
          },
          options: [
            { en: "Kathmandu", hi: "काठमांडू" },
            { en: "New Delhi", hi: "नई दिल्ली" },
            { en: "Dhaka", hi: "ढाका" },
            { en: "Colombo", hi: "कोलंबो" }
          ],
          correctAnswer: { en: "Kathmandu", hi: "काठमांडू" },
          explanation: {
            en: "The SAARC secretariat is in Kathmandu, Nepal.",
            hi: "सार्क सचिवालय नेपाल की राजधानी काठमांडू में है।"
          }
        },
        {
          id: "gk-class7-worldgk-030",
          question: {
            en: "How many member countries does SAARC have?",
            hi: "सार्क में कितने सदस्य देश हैं?"
          },
          options: [
            "8",
            "7",
            "10",
            "5"
          ],
          correctAnswer: "8",
          explanation: {
            en: "SAARC has eight members, including Afghanistan.",
            hi: "सार्क के आठ सदस्य देश हैं, जिनमें अफगानिस्तान भी शामिल है।"
          }
        },
        {
          id: "gk-class7-worldgk-031",
          question: {
            en: "Which is the largest ocean in the world?",
            hi: "विश्व का सबसे बड़ा महासागर कौन-सा है?"
          },
          options: [
            { en: "The Pacific Ocean", hi: "प्रशांत महासागर" },
            { en: "The Atlantic Ocean", hi: "अटलांटिक महासागर" },
            { en: "The Indian Ocean", hi: "हिंद महासागर" },
            { en: "The Arctic Ocean", hi: "आर्कटिक महासागर" }
          ],
          correctAnswer: { en: "The Pacific Ocean", hi: "प्रशांत महासागर" },
          explanation: {
            en: "The Pacific is the largest and deepest ocean.",
            hi: "प्रशांत महासागर सबसे बड़ा और गहरा महासागर है।"
          }
        },
        {
          id: "gk-class7-worldgk-032",
          question: {
            en: "Which is the highest mountain peak in the world?",
            hi: "विश्व की सबसे ऊँची पर्वत चोटी कौन-सी है?"
          },
          options: [
            { en: "Mount Everest", hi: "माउंट एवरेस्ट" },
            { en: "K2", hi: "K2" },
            { en: "Kangchenjunga", hi: "कंचनजंगा" },
            { en: "Mount Kilimanjaro", hi: "माउंट किलिमंजारो" }
          ],
          correctAnswer: { en: "Mount Everest", hi: "माउंट एवरेस्ट" },
          explanation: {
            en: "Mount Everest on the Nepal-Tibet border is the highest peak.",
            hi: "नेपाल-तिब्बत सीमा पर स्थित माउंट एवरेस्ट सबसे ऊँची चोटी है।"
          }
        },
        {
          id: "gk-class7-worldgk-033",
          question: {
            en: "Which is the largest hot desert in the world?",
            hi: "विश्व का सबसे बड़ा मरुस्थल कौन-सा है?"
          },
          options: [
            { en: "The Sahara", hi: "सहारा" },
            { en: "The Thar", hi: "थार" },
            { en: "The Gobi", hi: "गोबी" },
            { en: "The Kalahari", hi: "कालाहारी" }
          ],
          correctAnswer: { en: "The Sahara", hi: "सहारा" },
          explanation: {
            en: "The Sahara in Africa is the world's largest hot desert.",
            hi: "अफ्रीका का सहारा विश्व का सबसे बड़ा उष्ण मरुस्थल है।"
          }
        },
        {
          id: "gk-class7-worldgk-034",
          question: {
            en: "The Great Barrier Reef lies off which country?",
            hi: "'ग्रेट बैरियर रीफ' किस देश के पास है?"
          },
          options: [
            { en: "Australia", hi: "ऑस्ट्रेलिया" },
            { en: "Brazil", hi: "ब्राजील" },
            { en: "Indonesia", hi: "इंडोनेशिया" },
            { en: "Mexico", hi: "मेक्सिको" }
          ],
          correctAnswer: { en: "Australia", hi: "ऑस्ट्रेलिया" },
          explanation: {
            en: "The Great Barrier Reef lies off the Australian coast.",
            hi: "ग्रेट बैरियर रीफ ऑस्ट्रेलिया के तट के पास है।"
          }
        },
        {
          id: "gk-class7-worldgk-035",
          question: {
            en: "In which city is the Eiffel Tower?",
            hi: "एफिल टॉवर किस शहर में है?"
          },
          options: [
            { en: "Paris", hi: "पेरिस" },
            { en: "London", hi: "लंदन" },
            { en: "Rome", hi: "रोम" },
            { en: "Berlin", hi: "बर्लिन" }
          ],
          correctAnswer: { en: "Paris", hi: "पेरिस" },
          explanation: {
            en: "The Eiffel Tower stands in Paris, France.",
            hi: "एफिल टॉवर फ्रांस की राजधानी पेरिस में है।"
          }
        },
        {
          id: "gk-class7-worldgk-036",
          question: {
            en: "Which country gifted the Statue of Liberty to the USA?",
            hi: "स्टैचू ऑफ लिबर्टी किस देश ने अमेरिका को उपहार में दी थी?"
          },
          options: [
            { en: "France", hi: "फ्रांस" },
            { en: "Britain", hi: "ब्रिटेन" },
            { en: "Spain", hi: "स्पेन" },
            { en: "Italy", hi: "इटली" }
          ],
          correctAnswer: { en: "France", hi: "फ्रांस" },
          explanation: {
            en: "France gifted the statue as a symbol of friendship.",
            hi: "फ्रांस ने मैत्री के प्रतीक के रूप में यह प्रतिमा भेंट की थी।"
          }
        },
        {
          id: "gk-class7-worldgk-037",
          question: {
            en: "In which country is the Leaning Tower of Pisa?",
            hi: "पीसा की झुकी मीनार किस देश में है?"
          },
          options: [
            { en: "Italy", hi: "इटली" },
            { en: "Greece", hi: "ग्रीस" },
            { en: "Spain", hi: "स्पेन" },
            { en: "Portugal", hi: "पुर्तगाल" }
          ],
          correctAnswer: { en: "Italy", hi: "इटली" },
          explanation: {
            en: "The Leaning Tower of Pisa is in Italy.",
            hi: "पीसा की झुकी मीनार इटली में है।"
          }
        },
        {
          id: "gk-class7-worldgk-038",
          question: {
            en: "Why was the Great Wall of China built?",
            hi: "चीन की महान दीवार किस उद्देश्य से बनाई गई थी?"
          },
          options: [
            { en: "For defence against invasions", hi: "आक्रमणों से रक्षा के लिए" },
            { en: "To promote trade", hi: "व्यापार बढ़ाने के लिए" },
            { en: "For tourism", hi: "पर्यटन के लिए" },
            { en: "For irrigation", hi: "सिंचाई के लिए" }
          ],
          correctAnswer: { en: "For defence against invasions", hi: "आक्रमणों से रक्षा के लिए" },
          explanation: {
            en: "It was built to defend against invasions from the north.",
            hi: "उत्तर से होने वाले आक्रमणों से रक्षा हेतु यह दीवार बनी थी।"
          }
        },
        {
          id: "gk-class7-worldgk-039",
          question: {
            en: "The pyramids are the famous landmark of which country?",
            hi: "पिरामिड किस देश की प्रसिद्ध पहचान हैं?"
          },
          options: [
            { en: "Egypt", hi: "मिस्र" },
            { en: "Greece", hi: "ग्रीस" },
            { en: "Iraq", hi: "इराक" },
            { en: "Turkey", hi: "तुर्की" }
          ],
          correctAnswer: { en: "Egypt", hi: "मिस्र" },
          explanation: {
            en: "The Pyramids of Giza are in Egypt.",
            hi: "गीज़ा के पिरामिड मिस्र में हैं।"
          }
        },
        {
          id: "gk-class7-worldgk-040",
          question: {
            en: "In which city is the world's tallest building, the Burj Khalifa?",
            hi: "विश्व की सबसे ऊँची इमारत (बुर्ज खलीफा) किस शहर में है?"
          },
          options: [
            { en: "Dubai", hi: "दुबई" },
            { en: "Shanghai", hi: "शंघाई" },
            { en: "New York", hi: "न्यूयॉर्क" },
            { en: "Tokyo", hi: "टोक्यो" }
          ],
          correctAnswer: { en: "Dubai", hi: "दुबई" },
          explanation: {
            en: "The Burj Khalifa is in Dubai, UAE.",
            hi: "बुर्ज खलीफा संयुक्त अरब अमीरात के दुबई में है।"
          }
        },
        {
          id: "gk-class7-worldgk-041",
          question: {
            en: "Where is the International Olympic Committee headquartered?",
            hi: "अंतर्राष्ट्रीय ओलंपिक समिति का मुख्यालय कहाँ है?"
          },
          options: [
            { en: "Lausanne, Switzerland", hi: "लुसाने, स्विट्जरलैंड" },
            { en: "Athens, Greece", hi: "एथेंस, ग्रीस" },
            { en: "Paris, France", hi: "पेरिस, फ्रांस" },
            { en: "London, UK", hi: "लंदन, ब्रिटेन" }
          ],
          correctAnswer: { en: "Lausanne, Switzerland", hi: "लुसाने, स्विट्जरलैंड" },
          explanation: {
            en: "The IOC is headquartered in Lausanne, Switzerland.",
            hi: "IOC का मुख्यालय स्विट्जरलैंड के लुसाने में है।"
          }
        },
        {
          id: "gk-class7-worldgk-042",
          question: {
            en: "How many official languages does the United Nations have?",
            hi: "संयुक्त राष्ट्र की आधिकारिक भाषाओं की संख्या कितनी है?"
          },
          options: [
            "6",
            "5",
            "4",
            "8"
          ],
          correctAnswer: "6",
          explanation: {
            en: "Arabic, Chinese, English, French, Russian and Spanish are the six.",
            hi: "अरबी, चीनी, अंग्रेजी, फ्रेंच, रूसी और स्पेनिश — छह आधिकारिक भाषाएँ हैं।"
          }
        },
        {
          id: "gk-class7-worldgk-043",
          question: {
            en: "The euro is the shared currency of which group?",
            hi: "'यूरो' किस समूह की साझा मुद्रा है?"
          },
          options: [
            { en: "Several European Union countries", hi: "यूरोपीय संघ के कई देशों की" },
            { en: "All of Asia", hi: "पूरे एशिया की" },
            { en: "The African Union", hi: "अफ्रीकी संघ की" },
            { en: "The USA and Canada", hi: "अमेरिका और कनाडा की" }
          ],
          correctAnswer: { en: "Several European Union countries", hi: "यूरोपीय संघ के कई देशों की" },
          explanation: {
            en: "The euro is shared by many European Union member states.",
            hi: "यूरो यूरोपीय संघ के अनेक सदस्य देशों की साझा मुद्रा है।"
          }
        },
        {
          id: "gk-class7-worldgk-044",
          question: {
            en: "Which river is generally regarded as the longest in the world?",
            hi: "विश्व का सबसे लंबा नदी-तंत्र किस नदी का माना जाता है?"
          },
          options: [
            { en: "The Nile", hi: "नील" },
            { en: "The Ganga", hi: "गंगा" },
            { en: "The Mississippi", hi: "मिसिसिपी" },
            { en: "The Danube", hi: "डेन्यूब" }
          ],
          correctAnswer: { en: "The Nile", hi: "नील" },
          explanation: {
            en: "The Nile in Africa is generally regarded as the longest river.",
            hi: "अफ्रीका की नील नदी को सामान्यतः सबसे लंबी नदी माना जाता है।"
          }
        },
        {
          id: "gk-class7-worldgk-045",
          question: {
            en: "The International Date Line roughly follows which meridian?",
            hi: "अंतर्राष्ट्रीय तिथि रेखा लगभग किस देशांतर के साथ चलती है?"
          },
          options: [
            { en: "180 degrees", hi: "180°" },
            { en: "0 degrees", hi: "0°" },
            { en: "90 degrees East", hi: "90° पूर्व" },
            { en: "45 degrees West", hi: "45° पश्चिम" }
          ],
          correctAnswer: { en: "180 degrees", hi: "180°" },
          explanation: {
            en: "The International Date Line roughly follows the 180° meridian.",
            hi: "अंतर्राष्ट्रीय तिथि रेखा लगभग 180° देशांतर के साथ चलती है।"
          }
        },
        {
          id: "gk-class7-worldgk-046",
          question: {
            en: "Greenwich Mean Time is linked to which country?",
            hi: "ग्रीनविच मीन टाइम किस देश से जुड़ा है?"
          },
          options: [
            { en: "The United Kingdom", hi: "ब्रिटेन" },
            { en: "France", hi: "फ्रांस" },
            { en: "The USA", hi: "अमेरिका" },
            { en: "Germany", hi: "जर्मनी" }
          ],
          correctAnswer: { en: "The United Kingdom", hi: "ब्रिटेन" },
          explanation: {
            en: "Greenwich is in London, UK, through which the Prime Meridian passes.",
            hi: "ग्रीनविच लंदन (ब्रिटेन) में स्थित है, जहाँ से प्रधान याम्योत्तर गुजरता है।"
          }
        },
        {
          id: "gk-class7-worldgk-047",
          question: {
            en: "Which is the most populous country in the world?",
            hi: "विश्व का सबसे अधिक जनसंख्या वाला देश कौन-सा है?"
          },
          options: [
            { en: "India", hi: "भारत" },
            { en: "China", hi: "चीन" },
            { en: "The USA", hi: "अमेरिका" },
            { en: "Indonesia", hi: "इंडोनेशिया" }
          ],
          correctAnswer: { en: "India", hi: "भारत" },
          explanation: {
            en: "Since 2023 India has been the world's most populous country.",
            hi: "2023 से भारत जनसंख्या में विश्व का सबसे बड़ा देश है।"
          }
        },
        {
          id: "gk-class7-worldgk-048",
          question: {
            en: "Which country is called the 'Land of a Thousand Lakes'?",
            hi: "किस देश को 'हजार झीलों का देश' कहा जाता है?"
          },
          options: [
            { en: "Finland", hi: "फिनलैंड" },
            { en: "Canada", hi: "कनाडा" },
            { en: "Sweden", hi: "स्वीडन" },
            { en: "Norway", hi: "नॉर्वे" }
          ],
          correctAnswer: { en: "Finland", hi: "फिनलैंड" },
          explanation: {
            en: "Finland is known as the Land of a Thousand Lakes.",
            hi: "फिनलैंड को हजार झीलों का देश कहा जाता है।"
          }
        },
        {
          id: "gk-class7-worldgk-049",
          question: {
            en: "What is the main feature of the continent of Antarctica?",
            hi: "अंटार्कटिका महाद्वीप की मुख्य विशेषता क्या है?"
          },
          options: [
            { en: "It has no permanent human population", hi: "वहाँ कोई स्थायी मानव आबादी नहीं है" },
            { en: "It is the hottest continent", hi: "वह सबसे गर्म महाद्वीप है" },
            { en: "It has the most countries", hi: "वहाँ सबसे अधिक देश हैं" },
            { en: "It is the smallest continent", hi: "वह सबसे छोटा महाद्वीप है" }
          ],
          correctAnswer: { en: "It has no permanent human population", hi: "वहाँ कोई स्थायी मानव आबादी नहीं है" },
          explanation: {
            en: "Only researchers stay there temporarily.",
            hi: "अंटार्कटिका पर केवल शोधकर्ता अस्थायी रूप से रहते हैं।"
          }
        },
        {
          id: "gk-class7-worldgk-050",
          question: {
            en: "Which continent has the largest number of countries?",
            hi: "विश्व में सबसे अधिक देशों वाला महाद्वीप कौन-सा है?"
          },
          options: [
            { en: "Africa", hi: "अफ्रीका" },
            { en: "Asia", hi: "एशिया" },
            { en: "Europe", hi: "यूरोप" },
            { en: "South America", hi: "दक्षिण अमेरिका" }
          ],
          correctAnswer: { en: "Africa", hi: "अफ्रीका" },
          explanation: {
            en: "Africa has the most countries.",
            hi: "अफ्रीका में सर्वाधिक देश हैं।"
          }
        }
          ]
        },
        {
          id: "indian-history",
          name: {
            en: "Indian History",
            hi: "भारतीय इतिहास"
          },
          questions: [
        {
          id: "gk-class7-indianhistory-001",
          question: {
            en: "Which is the largest Indus Valley site in India?",
            hi: "सिंधु घाटी सभ्यता का सबसे बड़ा भारतीय स्थल कौन-सा है?"
          },
          options: [
            { en: "Dholavira", hi: "धौलावीरा" },
            { en: "Harappa", hi: "हड़प्पा" },
            { en: "Mohenjo-daro", hi: "मोहनजोदड़ो" },
            { en: "Mehrgarh", hi: "मेहरगढ़" }
          ],
          correctAnswer: { en: "Dholavira", hi: "धौलावीरा" },
          explanation: {
            en: "Dholavira in Gujarat is the largest Indus site in India.",
            hi: "गुजरात का धौलावीरा भारत में सिंधु सभ्यता का सबसे बड़ा स्थल है।"
          }
        },
        {
          id: "gk-class7-indianhistory-002",
          question: {
            en: "Which was the famous port town of the Indus Valley Civilisation?",
            hi: "सिंधु घाटी सभ्यता का प्रसिद्ध बंदरगाह नगर कौन-सा था?"
          },
          options: [
            { en: "Lothal", hi: "लोथल" },
            { en: "Kalibangan", hi: "कालीबंगा" },
            { en: "Ropar", hi: "रोपड़" },
            { en: "Banawali", hi: "बनावली" }
          ],
          correctAnswer: { en: "Lothal", hi: "लोथल" },
          explanation: {
            en: "Lothal in Gujarat is famous for its ancient dockyard.",
            hi: "गुजरात का लोथल प्राचीन गोदी (डॉकयार्ड) के लिए प्रसिद्ध है।"
          }
        },
        {
          id: "gk-class7-indianhistory-003",
          question: {
            en: "How many Vedas are there?",
            hi: "वेदों की संख्या कितनी है?"
          },
          options: [
            "4",
            "3",
            "5",
            "6"
          ],
          correctAnswer: "4",
          explanation: {
            en: "They are the Rigveda, Yajurveda, Samaveda and Atharvaveda.",
            hi: "ऋग्वेद, यजुर्वेद, सामवेद और अथर्ववेद — चार वेद हैं।"
          }
        },
        {
          id: "gk-class7-indianhistory-004",
          question: {
            en: "Which is the oldest Veda?",
            hi: "सबसे प्राचीन वेद कौन-सा है?"
          },
          options: [
            { en: "The Rigveda", hi: "ऋग्वेद" },
            { en: "The Samaveda", hi: "सामवेद" },
            { en: "The Yajurveda", hi: "यजुर्वेद" },
            { en: "The Atharvaveda", hi: "अथर्ववेद" }
          ],
          correctAnswer: { en: "The Rigveda", hi: "ऋग्वेद" },
          explanation: {
            en: "The Rigveda is considered the oldest Veda.",
            hi: "ऋग्वेद सबसे प्राचीन वेद माना जाता है।"
          }
        },
        {
          id: "gk-class7-indianhistory-005",
          question: {
            en: "Where was Gautama Buddha born?",
            hi: "गौतम बुद्ध का जन्म कहाँ हुआ था?"
          },
          options: [
            { en: "Lumbini", hi: "लुंबिनी" },
            { en: "Bodh Gaya", hi: "बोधगया" },
            { en: "Sarnath", hi: "सारनाथ" },
            { en: "Kushinagar", hi: "कुशीनगर" }
          ],
          correctAnswer: { en: "Lumbini", hi: "लुंबिनी" },
          explanation: {
            en: "Gautama Buddha was born at Lumbini in Nepal.",
            hi: "गौतम बुद्ध का जन्म नेपाल के लुंबिनी में हुआ था।"
          }
        },
        {
          id: "gk-class7-indianhistory-006",
          question: {
            en: "Where did Gautama Buddha attain enlightenment?",
            hi: "गौतम बुद्ध को ज्ञान की प्राप्ति कहाँ हुई?"
          },
          options: [
            { en: "Bodh Gaya", hi: "बोधगया" },
            { en: "Lumbini", hi: "लुंबिनी" },
            { en: "Sarnath", hi: "सारनाथ" },
            { en: "Rajgir", hi: "राजगीर" }
          ],
          correctAnswer: { en: "Bodh Gaya", hi: "बोधगया" },
          explanation: {
            en: "He attained enlightenment under the Bodhi tree at Bodh Gaya, Bihar.",
            hi: "बिहार के बोधगया में बोधि वृक्ष के नीचे उन्हें ज्ञान मिला।"
          }
        },
        {
          id: "gk-class7-indianhistory-007",
          question: {
            en: "Where did the Buddha deliver his first sermon?",
            hi: "बुद्ध ने अपना पहला उपदेश कहाँ दिया?"
          },
          options: [
            { en: "Sarnath", hi: "सारनाथ" },
            { en: "Bodh Gaya", hi: "बोधगया" },
            { en: "Kushinagar", hi: "कुशीनगर" },
            { en: "Vaishali", hi: "वैशाली" }
          ],
          correctAnswer: { en: "Sarnath", hi: "सारनाथ" },
          explanation: {
            en: "He gave his first sermon at Sarnath near Varanasi.",
            hi: "वाराणसी के निकट सारनाथ में उन्होंने प्रथम उपदेश दिया।"
          }
        },
        {
          id: "gk-class7-indianhistory-008",
          question: {
            en: "Who was the 24th Tirthankara of Jainism?",
            hi: "जैन धर्म के 24वें तीर्थंकर कौन थे?"
          },
          options: [
            { en: "Mahavira", hi: "महावीर स्वामी" },
            { en: "Parshvanatha", hi: "पार्श्वनाथ" },
            { en: "Rishabhadeva", hi: "ऋषभदेव" },
            { en: "Neminatha", hi: "नेमिनाथ" }
          ],
          correctAnswer: { en: "Mahavira", hi: "महावीर स्वामी" },
          explanation: {
            en: "Mahavira was the 24th and last Tirthankara.",
            hi: "महावीर स्वामी जैन धर्म के 24वें और अंतिम तीर्थंकर थे।"
          }
        },
        {
          id: "gk-class7-indianhistory-009",
          question: {
            en: "Who founded the Mauryan Empire?",
            hi: "मौर्य साम्राज्य के संस्थापक कौन थे?"
          },
          options: [
            { en: "Chandragupta Maurya", hi: "चंद्रगुप्त मौर्य" },
            { en: "Ashoka", hi: "अशोक" },
            { en: "Bindusara", hi: "बिंदुसार" },
            { en: "Samudragupta", hi: "समुद्रगुप्त" }
          ],
          correctAnswer: { en: "Chandragupta Maurya", hi: "चंद्रगुप्त मौर्य" },
          explanation: {
            en: "Chandragupta Maurya founded it with Chanakya's help.",
            hi: "चंद्रगुप्त मौर्य ने चाणक्य की सहायता से मौर्य साम्राज्य की स्थापना की।"
          }
        },
        {
          id: "gk-class7-indianhistory-010",
          question: {
            en: "After which war did Emperor Ashoka give up violence?",
            hi: "सम्राट अशोक ने किस युद्ध के बाद हिंसा त्याग दी?"
          },
          options: [
            { en: "The Kalinga War", hi: "कलिंग युद्ध" },
            { en: "The Battle of Panipat", hi: "पानीपत का युद्ध" },
            { en: "The Battle of Haldighati", hi: "हल्दीघाटी का युद्ध" },
            { en: "The Battle of Tarain", hi: "तराइन का युद्ध" }
          ],
          correctAnswer: { en: "The Kalinga War", hi: "कलिंग युद्ध" },
          explanation: {
            en: "The horrors of the Kalinga War led Ashoka to embrace Buddhism.",
            hi: "कलिंग युद्ध की भीषणता देखकर अशोक ने बौद्ध धर्म अपनाया।"
          }
        },
        {
          id: "gk-class7-indianhistory-011",
          question: {
            en: "In which script are Ashoka's edicts mainly written?",
            hi: "अशोक के शिलालेख मुख्यतः किस लिपि में हैं?"
          },
          options: [
            { en: "Brahmi", hi: "ब्राह्मी" },
            { en: "Devanagari", hi: "देवनागरी" },
            { en: "Persian", hi: "फारसी" },
            { en: "Roman", hi: "रोमन" }
          ],
          correctAnswer: { en: "Brahmi", hi: "ब्राह्मी" },
          explanation: {
            en: "Most of Ashoka's inscriptions are in the Brahmi script.",
            hi: "अशोक के अधिकांश अभिलेख ब्राह्मी लिपि में हैं।"
          }
        },
        {
          id: "gk-class7-indianhistory-012",
          question: {
            en: "Who wrote the Arthashastra?",
            hi: "'अर्थशास्त्र' के रचयिता कौन थे?"
          },
          options: [
            { en: "Chanakya", hi: "चाणक्य" },
            { en: "Kalidasa", hi: "कालिदास" },
            { en: "Panini", hi: "पाणिनि" },
            { en: "Megasthenes", hi: "मेगस्थनीज" }
          ],
          correctAnswer: { en: "Chanakya", hi: "चाणक्य" },
          explanation: {
            en: "Chanakya, also called Kautilya, wrote it on statecraft and economics.",
            hi: "चाणक्य (कौटिल्य) ने राजनीति और अर्थनीति पर अर्थशास्त्र लिखा।"
          }
        },
        {
          id: "gk-class7-indianhistory-013",
          question: {
            en: "Who wrote the book 'Indica'?",
            hi: "'इंडिका' पुस्तक किसने लिखी?"
          },
          options: [
            { en: "Megasthenes", hi: "मेगस्थनीज" },
            { en: "Fa-Hien", hi: "फाह्यान" },
            { en: "Hiuen Tsang", hi: "ह्वेनसांग" },
            { en: "Al-Biruni", hi: "अलबरूनी" }
          ],
          correctAnswer: { en: "Megasthenes", hi: "मेगस्थनीज" },
          explanation: {
            en: "Greek ambassador Megasthenes described Chandragupta's court in Indica.",
            hi: "यूनानी राजदूत मेगस्थनीज ने चंद्रगुप्त मौर्य के दरबार का वर्णन इंडिका में किया।"
          }
        },
        {
          id: "gk-class7-indianhistory-014",
          question: {
            en: "What is the Gupta period called in Indian history?",
            hi: "गुप्त काल को भारतीय इतिहास का क्या कहा जाता है?"
          },
          options: [
            { en: "The Golden Age", hi: "स्वर्ण युग" },
            { en: "The Dark Age", hi: "अंधकार युग" },
            { en: "The Iron Age", hi: "लौह युग" },
            { en: "The Stone Age", hi: "पाषाण युग" }
          ],
          correctAnswer: { en: "The Golden Age", hi: "स्वर्ण युग" },
          explanation: {
            en: "Advances in art, science and literature earned it this name.",
            hi: "कला, विज्ञान और साहित्य की उन्नति के कारण इसे स्वर्ण युग कहते हैं।"
          }
        },
        {
          id: "gk-class7-indianhistory-015",
          question: {
            en: "Who is called the 'Napoleon of India'?",
            hi: "'भारत का नेपोलियन' किसे कहा जाता है?"
          },
          options: [
            { en: "Samudragupta", hi: "समुद्रगुप्त" },
            { en: "Chandragupta Vikramaditya", hi: "चंद्रगुप्त विक्रमादित्य" },
            { en: "Ashoka", hi: "अशोक" },
            { en: "Harshavardhana", hi: "हर्षवर्धन" }
          ],
          correctAnswer: { en: "Samudragupta", hi: "समुद्रगुप्त" },
          explanation: {
            en: "Samudragupta earned this name for his many military conquests.",
            hi: "अपने अनेक सैन्य विजयों के कारण समुद्रगुप्त को यह नाम मिला।"
          }
        },
        {
          id: "gk-class7-indianhistory-016",
          question: {
            en: "Aryabhata was a famous mathematician-astronomer of which period?",
            hi: "आर्यभट्ट किस काल के प्रसिद्ध गणितज्ञ-खगोलशास्त्री थे?"
          },
          options: [
            { en: "The Gupta period", hi: "गुप्त काल" },
            { en: "The Mauryan period", hi: "मौर्य काल" },
            { en: "The Mughal period", hi: "मुगल काल" },
            { en: "The Vedic period", hi: "वैदिक काल" }
          ],
          correctAnswer: { en: "The Gupta period", hi: "गुप्त काल" },
          explanation: {
            en: "Aryabhata belonged to the Gupta era.",
            hi: "आर्यभट्ट गुप्त काल के महान गणितज्ञ और खगोलशास्त्री थे।"
          }
        },
        {
          id: "gk-class7-indianhistory-017",
          question: {
            en: "In which state was Nalanda University?",
            hi: "नालंदा विश्वविद्यालय किस राज्य में था?"
          },
          options: [
            { en: "Bihar", hi: "बिहार" },
            { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
            { en: "Bengal", hi: "बंगाल" },
            { en: "Odisha", hi: "ओडिशा" }
          ],
          correctAnswer: { en: "Bihar", hi: "बिहार" },
          explanation: {
            en: "Ancient Nalanda University was in Bihar.",
            hi: "प्राचीन नालंदा विश्वविद्यालय बिहार में था।"
          }
        },
        {
          id: "gk-class7-indianhistory-018",
          question: {
            en: "During whose reign did the Chinese traveller Hiuen Tsang visit India?",
            hi: "चीनी यात्री ह्वेनसांग किसके शासनकाल में भारत आया?"
          },
          options: [
            { en: "Harshavardhana", hi: "हर्षवर्धन" },
            { en: "Ashoka", hi: "अशोक" },
            { en: "Akbar", hi: "अकबर" },
            { en: "Samudragupta", hi: "समुद्रगुप्त" }
          ],
          correctAnswer: { en: "Harshavardhana", hi: "हर्षवर्धन" },
          explanation: {
            en: "Hiuen Tsang came during Harshavardhana's reign.",
            hi: "ह्वेनसांग सम्राट हर्षवर्धन के शासनकाल में भारत आया था।"
          }
        },
        {
          id: "gk-class7-indianhistory-019",
          question: {
            en: "Who was the first woman ruler of the Delhi Sultanate?",
            hi: "दिल्ली सल्तनत की पहली महिला शासक कौन थीं?"
          },
          options: [
            { en: "Razia Sultan", hi: "रजिया सुल्तान" },
            { en: "Nur Jahan", hi: "नूरजहाँ" },
            { en: "Chand Bibi", hi: "चाँद बीबी" },
            { en: "Ahilyabai", hi: "अहिल्याबाई" }
          ],
          correctAnswer: { en: "Razia Sultan", hi: "रजिया सुल्तान" },
          explanation: {
            en: "Razia Sultan was Delhi's first and only woman Sultan.",
            hi: "रजिया सुल्तान दिल्ली की पहली और एकमात्र महिला सुल्तान थीं।"
          }
        },
        {
          id: "gk-class7-indianhistory-020",
          question: {
            en: "Who began the construction of the Qutub Minar?",
            hi: "कुतुब मीनार का निर्माण किसने आरंभ कराया?"
          },
          options: [
            { en: "Qutb-ud-din Aibak", hi: "कुतुबुद्दीन ऐबक" },
            { en: "Iltutmish", hi: "इल्तुतमिश" },
            { en: "Akbar", hi: "अकबर" },
            { en: "Shah Jahan", hi: "शाहजहाँ" }
          ],
          correctAnswer: { en: "Qutb-ud-din Aibak", hi: "कुतुबुद्दीन ऐबक" },
          explanation: {
            en: "Qutb-ud-din Aibak began it and Iltutmish completed it.",
            hi: "कुतुबुद्दीन ऐबक ने इसका निर्माण आरंभ कराया, जिसे इल्तुतमिश ने पूरा किया।"
          }
        },
        {
          id: "gk-class7-indianhistory-021",
          question: {
            en: "In which year was the First Battle of Panipat fought?",
            hi: "पानीपत का पहला युद्ध किस वर्ष हुआ?"
          },
          options: [
            "1526",
            "1556",
            "1761",
            "1857"
          ],
          correctAnswer: "1526",
          explanation: {
            en: "In 1526 Babur defeated Ibrahim Lodi and founded the Mughal Empire.",
            hi: "1526 में बाबर ने इब्राहीम लोदी को हराकर मुगल साम्राज्य की नींव रखी।"
          }
        },
        {
          id: "gk-class7-indianhistory-022",
          question: {
            en: "Who founded the Mughal Empire?",
            hi: "मुगल साम्राज्य के संस्थापक कौन थे?"
          },
          options: [
            { en: "Babur", hi: "बाबर" },
            { en: "Akbar", hi: "अकबर" },
            { en: "Humayun", hi: "हुमायूँ" },
            { en: "Sher Shah Suri", hi: "शेरशाह सूरी" }
          ],
          correctAnswer: { en: "Babur", hi: "बाबर" },
          explanation: {
            en: "Babur founded the Mughal Empire in 1526.",
            hi: "बाबर ने 1526 में मुगल साम्राज्य की स्थापना की।"
          }
        },
        {
          id: "gk-class7-indianhistory-023",
          question: {
            en: "Who introduced 'Din-i-Ilahi'?",
            hi: "'दीन-ए-इलाही' किसने चलाया?"
          },
          options: [
            { en: "Akbar", hi: "अकबर" },
            { en: "Babur", hi: "बाबर" },
            { en: "Jahangir", hi: "जहाँगीर" },
            { en: "Aurangzeb", hi: "औरंगजेब" }
          ],
          correctAnswer: { en: "Akbar", hi: "अकबर" },
          explanation: {
            en: "Akbar introduced it, blending elements of several faiths.",
            hi: "अकबर ने सभी धर्मों के सार को मिलाकर दीन-ए-इलाही चलाया।"
          }
        },
        {
          id: "gk-class7-indianhistory-024",
          question: {
            en: "Who was the famous musician among Akbar's nine gems?",
            hi: "अकबर के दरबार के नौ रत्नों में प्रसिद्ध संगीतकार कौन थे?"
          },
          options: [
            { en: "Tansen", hi: "तानसेन" },
            { en: "Birbal", hi: "बीरबल" },
            { en: "Todar Mal", hi: "टोडरमल" },
            { en: "Abul Fazl", hi: "अबुल फजल" }
          ],
          correctAnswer: { en: "Tansen", hi: "तानसेन" },
          explanation: {
            en: "Tansen was the great musician of Akbar's court.",
            hi: "तानसेन अकबर के दरबार के महान संगीतकार थे।"
          }
        },
        {
          id: "gk-class7-indianhistory-025",
          question: {
            en: "Which famous road did Sher Shah Suri build?",
            hi: "शेरशाह सूरी ने कौन-सा प्रसिद्ध मार्ग बनवाया?"
          },
          options: [
            { en: "The Grand Trunk Road", hi: "ग्रैंड ट्रंक रोड" },
            { en: "The Silk Route", hi: "रेशम मार्ग" },
            { en: "The Spice Route", hi: "मसाला मार्ग" },
            { en: "The coastal road", hi: "तटीय मार्ग" }
          ],
          correctAnswer: { en: "The Grand Trunk Road", hi: "ग्रैंड ट्रंक रोड" },
          explanation: {
            en: "Sher Shah Suri built the Sadak-e-Azam, today's Grand Trunk Road.",
            hi: "शेरशाह सूरी ने सड़क-ए-आजम (ग्रैंड ट्रंक रोड) बनवाई।"
          }
        },
        {
          id: "gk-class7-indianhistory-026",
          question: {
            en: "Between whom was the Battle of Haldighati fought?",
            hi: "हल्दीघाटी का युद्ध किनके बीच हुआ?"
          },
          options: [
            { en: "Maharana Pratap and Akbar's army", hi: "महाराणा प्रताप और अकबर की सेना" },
            { en: "Babur and Rana Sanga", hi: "बाबर और राणा सांगा" },
            { en: "Shivaji and Aurangzeb", hi: "शिवाजी और औरंगजेब" },
            { en: "Prithviraj and Ghori", hi: "पृथ्वीराज और गोरी" }
          ],
          correctAnswer: { en: "Maharana Pratap and Akbar's army", hi: "महाराणा प्रताप और अकबर की सेना" },
          explanation: {
            en: "It was fought in 1576 between Maharana Pratap and Akbar's forces.",
            hi: "1576 में महाराणा प्रताप और अकबर की सेना के बीच यह युद्ध हुआ।"
          }
        },
        {
          id: "gk-class7-indianhistory-027",
          question: {
            en: "Who founded the Maratha Empire?",
            hi: "मराठा साम्राज्य के संस्थापक कौन थे?"
          },
          options: [
            { en: "Chhatrapati Shivaji Maharaj", hi: "छत्रपति शिवाजी महाराज" },
            { en: "Baji Rao I", hi: "बाजीराव प्रथम" },
            { en: "Shahu", hi: "शाहूजी" },
            { en: "Sambhaji", hi: "संभाजी" }
          ],
          correctAnswer: { en: "Chhatrapati Shivaji Maharaj", hi: "छत्रपति शिवाजी महाराज" },
          explanation: {
            en: "Chhatrapati Shivaji Maharaj founded the Maratha Empire.",
            hi: "छत्रपति शिवाजी महाराज ने मराठा साम्राज्य की स्थापना की।"
          }
        },
        {
          id: "gk-class7-indianhistory-028",
          question: {
            en: "What was Shivaji's guerrilla warfare technique called?",
            hi: "शिवाजी की गुरिल्ला युद्ध शैली को क्या कहा जाता था?"
          },
          options: [
            { en: "Ganimi Kava", hi: "गनिमी कावा" },
            { en: "Chakravyuh", hi: "चक्रव्यूह" },
            { en: "Sudarshan", hi: "सुदर्शन" },
            { en: "Vajra", hi: "वज्र" }
          ],
          correctAnswer: { en: "Ganimi Kava", hi: "गनिमी कावा" },
          explanation: {
            en: "Shivaji's guerrilla tactics were known as Ganimi Kava.",
            hi: "शिवाजी की छापामार युद्ध शैली गनिमी कावा कहलाती थी।"
          }
        },
        {
          id: "gk-class7-indianhistory-029",
          question: {
            en: "In which year and between whom was the Battle of Plassey fought?",
            hi: "प्लासी का युद्ध किस वर्ष और किनके बीच हुआ?"
          },
          options: [
            { en: "1757, the British and Siraj-ud-Daulah", hi: "1757, अंग्रेज और सिराजुद्दौला" },
            { en: "1764, the British and Mir Qasim", hi: "1764, अंग्रेज और मीर कासिम" },
            { en: "1526, Babur and Lodi", hi: "1526, बाबर और लोदी" },
            { en: "1857, the British and Mangal Pandey", hi: "1857, अंग्रेज और मंगल पांडे" }
          ],
          correctAnswer: { en: "1757, the British and Siraj-ud-Daulah", hi: "1757, अंग्रेज और सिराजुद्दौला" },
          explanation: {
            en: "In 1757 Robert Clive defeated Siraj-ud-Daulah.",
            hi: "1757 में रॉबर्ट क्लाइव ने सिराजुद्दौला को हराया।"
          }
        },
        {
          id: "gk-class7-indianhistory-030",
          question: {
            en: "In which year was the Battle of Buxar fought?",
            hi: "बक्सर का युद्ध किस वर्ष हुआ?"
          },
          options: [
            "1764",
            "1757",
            "1857",
            "1799"
          ],
          correctAnswer: "1764",
          explanation: {
            en: "The 1764 Battle of Buxar strengthened British power in Bengal.",
            hi: "1764 के बक्सर युद्ध से बंगाल पर अंग्रेजी सत्ता मजबूत हुई।"
          }
        },
        {
          id: "gk-class7-indianhistory-031",
          question: {
            en: "Which soldier began the revolt of 1857?",
            hi: "1857 के विद्रोह की शुरुआत किस सैनिक ने की?"
          },
          options: [
            { en: "Mangal Pandey", hi: "मंगल पांडे" },
            { en: "Tatya Tope", hi: "तात्या टोपे" },
            { en: "Kunwar Singh", hi: "कुँवर सिंह" },
            { en: "Nana Sahib", hi: "नाना साहब" }
          ],
          correctAnswer: { en: "Mangal Pandey", hi: "मंगल पांडे" },
          explanation: {
            en: "Mangal Pandey raised the banner of revolt at Barrackpore.",
            hi: "बैरकपुर छावनी में मंगल पांडे ने विद्रोह का बिगुल बजाया।"
          }
        },
        {
          id: "gk-class7-indianhistory-032",
          question: {
            en: "Who led Jhansi in the revolt of 1857?",
            hi: "1857 के विद्रोह में झाँसी का नेतृत्व किसने किया?"
          },
          options: [
            { en: "Rani Lakshmibai", hi: "रानी लक्ष्मीबाई" },
            { en: "Begum Hazrat Mahal", hi: "बेगम हजरत महल" },
            { en: "Nana Sahib", hi: "नाना साहब" },
            { en: "Bahadur Shah Zafar", hi: "बहादुर शाह जफर" }
          ],
          correctAnswer: { en: "Rani Lakshmibai", hi: "रानी लक्ष्मीबाई" },
          explanation: {
            en: "Rani Lakshmibai bravely led the forces of Jhansi.",
            hi: "रानी लक्ष्मीबाई ने झाँसी की ओर से वीरतापूर्वक नेतृत्व किया।"
          }
        },
        {
          id: "gk-class7-indianhistory-033",
          question: {
            en: "Who led the 1857 revolt at Lucknow?",
            hi: "1857 के विद्रोह में लखनऊ का नेतृत्व किसने किया?"
          },
          options: [
            { en: "Begum Hazrat Mahal", hi: "बेगम हजरत महल" },
            { en: "Rani Lakshmibai", hi: "रानी लक्ष्मीबाई" },
            { en: "Tatya Tope", hi: "तात्या टोपे" },
            { en: "Kunwar Singh", hi: "कुँवर सिंह" }
          ],
          correctAnswer: { en: "Begum Hazrat Mahal", hi: "बेगम हजरत महल" },
          explanation: {
            en: "Begum Hazrat Mahal led the revolt in Lucknow.",
            hi: "बेगम हजरत महल ने लखनऊ में विद्रोह का नेतृत्व किया।"
          }
        },
        {
          id: "gk-class7-indianhistory-034",
          question: {
            en: "Who founded the Indian National Congress?",
            hi: "भारतीय राष्ट्रीय कांग्रेस की स्थापना किसने की?"
          },
          options: [
            { en: "A. O. Hume", hi: "ए.ओ. ह्यूम" },
            { en: "Mahatma Gandhi", hi: "महात्मा गांधी" },
            { en: "Dadabhai Naoroji", hi: "दादाभाई नौरोजी" },
            { en: "Tilak", hi: "तिलक" }
          ],
          correctAnswer: { en: "A. O. Hume", hi: "ए.ओ. ह्यूम" },
          explanation: {
            en: "A. O. Hume took the initiative to found it in 1885.",
            hi: "1885 में ए.ओ. ह्यूम की पहल पर कांग्रेस की स्थापना हुई।"
          }
        },
        {
          id: "gk-class7-indianhistory-035",
          question: {
            en: "Who was the first President of the Indian National Congress?",
            hi: "भारतीय राष्ट्रीय कांग्रेस के प्रथम अध्यक्ष कौन थे?"
          },
          options: [
            { en: "Womesh Chandra Bonnerjee", hi: "व्योमेश चंद्र बनर्जी" },
            { en: "Dadabhai Naoroji", hi: "दादाभाई नौरोजी" },
            { en: "A. O. Hume", hi: "ए.ओ. ह्यूम" },
            { en: "Gokhale", hi: "गोखले" }
          ],
          correctAnswer: { en: "Womesh Chandra Bonnerjee", hi: "व्योमेश चंद्र बनर्जी" },
          explanation: {
            en: "Womesh Chandra Bonnerjee presided over the first session in 1885.",
            hi: "1885 के प्रथम अधिवेशन की अध्यक्षता व्योमेश चंद्र बनर्जी ने की।"
          }
        },
        {
          id: "gk-class7-indianhistory-036",
          question: {
            en: "In which year was Bengal partitioned by the British?",
            hi: "बंगाल का विभाजन किस वर्ष हुआ था?"
          },
          options: [
            "1905",
            "1911",
            "1919",
            "1885"
          ],
          correctAnswer: "1905",
          explanation: {
            en: "Lord Curzon partitioned Bengal in 1905, sparking widespread protest.",
            hi: "लॉर्ड कर्जन ने 1905 में बंगाल का विभाजन किया, जिसका व्यापक विरोध हुआ।"
          }
        },
        {
          id: "gk-class7-indianhistory-037",
          question: {
            en: "In which city did the Jallianwala Bagh massacre take place?",
            hi: "जलियाँवाला बाग हत्याकांड किस शहर में हुआ?"
          },
          options: [
            { en: "Amritsar", hi: "अमृतसर" },
            { en: "Lahore", hi: "लाहौर" },
            { en: "Delhi", hi: "दिल्ली" },
            { en: "Kanpur", hi: "कानपुर" }
          ],
          correctAnswer: { en: "Amritsar", hi: "अमृतसर" },
          explanation: {
            en: "It happened at Jallianwala Bagh in Amritsar on 13 April 1919.",
            hi: "13 अप्रैल 1919 को अमृतसर के जलियाँवाला बाग में यह हुआ।"
          }
        },
        {
          id: "gk-class7-indianhistory-038",
          question: {
            en: "Who launched the Non-Cooperation Movement?",
            hi: "असहयोग आंदोलन किसने आरंभ किया?"
          },
          options: [
            { en: "Mahatma Gandhi", hi: "महात्मा गांधी" },
            { en: "Nehru", hi: "नेहरू" },
            { en: "Tilak", hi: "तिलक" },
            { en: "Subhas Chandra Bose", hi: "सुभाष चंद्र बोस" }
          ],
          correctAnswer: { en: "Mahatma Gandhi", hi: "महात्मा गांधी" },
          explanation: {
            en: "Mahatma Gandhi launched it in 1920.",
            hi: "1920 में महात्मा गांधी ने असहयोग आंदोलन आरंभ किया।"
          }
        },
        {
          id: "gk-class7-indianhistory-039",
          question: {
            en: "The Dandi March was part of which movement?",
            hi: "दांडी यात्रा किस आंदोलन का भाग थी?"
          },
          options: [
            { en: "The Civil Disobedience Movement", hi: "सविनय अवज्ञा आंदोलन" },
            { en: "The Non-Cooperation Movement", hi: "असहयोग आंदोलन" },
            { en: "The Quit India Movement", hi: "भारत छोड़ो आंदोलन" },
            { en: "The Swadeshi Movement", hi: "स्वदेशी आंदोलन" }
          ],
          correctAnswer: { en: "The Civil Disobedience Movement", hi: "सविनय अवज्ञा आंदोलन" },
          explanation: {
            en: "The 1930 Dandi March began the Civil Disobedience Movement.",
            hi: "1930 की दांडी यात्रा सविनय अवज्ञा आंदोलन का आरंभ थी।"
          }
        },
        {
          id: "gk-class7-indianhistory-040",
          question: {
            en: "The slogan 'Do or Die' is linked with which movement?",
            hi: "'करो या मरो' का नारा किस आंदोलन से जुड़ा है?"
          },
          options: [
            { en: "The Quit India Movement", hi: "भारत छोड़ो आंदोलन" },
            { en: "The Non-Cooperation Movement", hi: "असहयोग आंदोलन" },
            { en: "The Swadeshi Movement", hi: "स्वदेशी आंदोलन" },
            { en: "The Khilafat Movement", hi: "खिलाफत आंदोलन" }
          ],
          correctAnswer: { en: "The Quit India Movement", hi: "भारत छोड़ो आंदोलन" },
          explanation: {
            en: "Gandhiji gave this call during the 1942 Quit India Movement.",
            hi: "1942 के भारत छोड़ो आंदोलन में गांधी जी ने यह नारा दिया।"
          }
        },
        {
          id: "gk-class7-indianhistory-041",
          question: {
            en: "Who organised the Azad Hind Fauj?",
            hi: "आजाद हिंद फौज का गठन किसने किया?"
          },
          options: [
            { en: "Subhas Chandra Bose", hi: "सुभाष चंद्र बोस" },
            { en: "Bhagat Singh", hi: "भगत सिंह" },
            { en: "Chandra Shekhar Azad", hi: "चंद्रशेखर आजाद" },
            { en: "Rajguru", hi: "राजगुरु" }
          ],
          correctAnswer: { en: "Subhas Chandra Bose", hi: "सुभाष चंद्र बोस" },
          explanation: {
            en: "Netaji Subhas Chandra Bose reorganised the Indian National Army.",
            hi: "नेताजी सुभाष चंद्र बोस ने आजाद हिंद फौज का पुनर्गठन किया।"
          }
        },
        {
          id: "gk-class7-indianhistory-042",
          question: {
            en: "In which year were Bhagat Singh, Rajguru and Sukhdev hanged?",
            hi: "भगत सिंह, राजगुरु और सुखदेव को किस वर्ष फाँसी दी गई?"
          },
          options: [
            "1931",
            "1919",
            "1942",
            "1947"
          ],
          correctAnswer: "1931",
          explanation: {
            en: "All three were hanged on 23 March 1931.",
            hi: "23 मार्च 1931 को तीनों को फाँसी दी गई।"
          }
        },
        {
          id: "gk-class7-indianhistory-043",
          question: {
            en: "On which date did India gain independence?",
            hi: "भारत को स्वतंत्रता किस तिथि को मिली?"
          },
          options: [
            { en: "15 August 1947", hi: "15 अगस्त 1947" },
            { en: "26 January 1950", hi: "26 जनवरी 1950" },
            { en: "2 October 1947", hi: "2 अक्टूबर 1947" },
            { en: "14 August 1947", hi: "14 अगस्त 1947" }
          ],
          correctAnswer: { en: "15 August 1947", hi: "15 अगस्त 1947" },
          explanation: {
            en: "India became independent on 15 August 1947.",
            hi: "भारत 15 अगस्त 1947 को स्वतंत्र हुआ।"
          }
        },
        {
          id: "gk-class7-indianhistory-044",
          question: {
            en: "Who was the last Viceroy of India?",
            hi: "भारत के अंतिम वायसराय कौन थे?"
          },
          options: [
            { en: "Lord Mountbatten", hi: "लॉर्ड माउंटबेटन" },
            { en: "Lord Curzon", hi: "लॉर्ड कर्जन" },
            { en: "Lord Dalhousie", hi: "लॉर्ड डलहौजी" },
            { en: "Lord Ripon", hi: "लॉर्ड रिपन" }
          ],
          correctAnswer: { en: "Lord Mountbatten", hi: "लॉर्ड माउंटबेटन" },
          explanation: {
            en: "Lord Mountbatten was India's last Viceroy.",
            hi: "लॉर्ड माउंटबेटन भारत के अंतिम वायसराय थे।"
          }
        },
        {
          id: "gk-class7-indianhistory-045",
          question: {
            en: "Who was the first Governor-General of independent India?",
            hi: "स्वतंत्र भारत के प्रथम गवर्नर जनरल कौन थे?"
          },
          options: [
            { en: "Lord Mountbatten", hi: "लॉर्ड माउंटबेटन" },
            { en: "C. Rajagopalachari", hi: "सी. राजगोपालाचारी" },
            { en: "Rajendra Prasad", hi: "राजेंद्र प्रसाद" },
            { en: "Nehru", hi: "नेहरू" }
          ],
          correctAnswer: { en: "Lord Mountbatten", hi: "लॉर्ड माउंटबेटन" },
          explanation: {
            en: "Lord Mountbatten became the first Governor-General after independence.",
            hi: "स्वतंत्रता के बाद लॉर्ड माउंटबेटन प्रथम गवर्नर जनरल बने।"
          }
        },
        {
          id: "gk-class7-indianhistory-046",
          question: {
            en: "Who was the first Indian Governor-General of independent India?",
            hi: "स्वतंत्र भारत के प्रथम भारतीय गवर्नर जनरल कौन थे?"
          },
          options: [
            { en: "C. Rajagopalachari", hi: "सी. राजगोपालाचारी" },
            { en: "Rajendra Prasad", hi: "राजेंद्र प्रसाद" },
            { en: "Sardar Patel", hi: "सरदार पटेल" },
            { en: "Nehru", hi: "नेहरू" }
          ],
          correctAnswer: { en: "C. Rajagopalachari", hi: "सी. राजगोपालाचारी" },
          explanation: {
            en: "C. Rajagopalachari was the last and only Indian to hold the post.",
            hi: "सी. राजगोपालाचारी भारत के अंतिम और एकमात्र भारतीय गवर्नर जनरल थे।"
          }
        },
        {
          id: "gk-class7-indianhistory-047",
          question: {
            en: "Who is credited with integrating the princely states?",
            hi: "रियासतों के एकीकरण का श्रेय किसे दिया जाता है?"
          },
          options: [
            { en: "Sardar Vallabhbhai Patel", hi: "सरदार वल्लभभाई पटेल" },
            { en: "Jawaharlal Nehru", hi: "जवाहरलाल नेहरू" },
            { en: "Dr Ambedkar", hi: "डॉ. अंबेडकर" },
            { en: "Maulana Azad", hi: "मौलाना आजाद" }
          ],
          correctAnswer: { en: "Sardar Vallabhbhai Patel", hi: "सरदार वल्लभभाई पटेल" },
          explanation: {
            en: "Sardar Patel merged over 500 princely states into India.",
            hi: "सरदार पटेल ने 500 से अधिक रियासतों को भारत में मिलाया।"
          }
        },
        {
          id: "gk-class7-indianhistory-048",
          question: {
            en: "Who declared 'Swaraj is my birthright'?",
            hi: "'स्वराज्य मेरा जन्मसिद्ध अधिकार है' किसका कथन है?"
          },
          options: [
            { en: "Bal Gangadhar Tilak", hi: "बाल गंगाधर तिलक" },
            { en: "Gopal Krishna Gokhale", hi: "गोपाल कृष्ण गोखले" },
            { en: "Lala Lajpat Rai", hi: "लाला लाजपत राय" },
            { en: "Bipin Chandra Pal", hi: "बिपिन चंद्र पाल" }
          ],
          correctAnswer: { en: "Bal Gangadhar Tilak", hi: "बाल गंगाधर तिलक" },
          explanation: {
            en: "Lokmanya Tilak made this famous declaration.",
            hi: "लोकमान्य तिलक ने यह प्रसिद्ध घोषणा की थी।"
          }
        },
        {
          id: "gk-class7-indianhistory-049",
          question: {
            en: "In the trio 'Lal-Bal-Pal', who was 'Lal'?",
            hi: "'लाल-बाल-पाल' में 'लाल' कौन थे?"
          },
          options: [
            { en: "Lala Lajpat Rai", hi: "लाला लाजपत राय" },
            { en: "Bal Gangadhar Tilak", hi: "बाल गंगाधर तिलक" },
            { en: "Bipin Chandra Pal", hi: "बिपिन चंद्र पाल" },
            { en: "Lal Bahadur Shastri", hi: "लाल बहादुर शास्त्री" }
          ],
          correctAnswer: { en: "Lala Lajpat Rai", hi: "लाला लाजपत राय" },
          explanation: {
            en: "'Lal' refers to Lala Lajpat Rai, the Lion of Punjab.",
            hi: "'लाल' से आशय पंजाब केसरी लाला लाजपत राय से है।"
          }
        },
        {
          id: "gk-class7-indianhistory-050",
          question: {
            en: "With which slogan was the Simon Commission opposed?",
            hi: "साइमन कमीशन का विरोध किस नारे से किया गया?"
          },
          options: [
            { en: "Simon Go Back", hi: "साइमन वापस जाओ" },
            { en: "Quit India", hi: "भारत छोड़ो" },
            { en: "Inquilab Zindabad", hi: "इंकलाब जिंदाबाद" },
            { en: "Jai Hind", hi: "जय हिंद" }
          ],
          correctAnswer: { en: "Simon Go Back", hi: "साइमन वापस जाओ" },
          explanation: {
            en: "It was met with cries of 'Simon Go Back' in 1928.",
            hi: "1928 में 'साइमन वापस जाओ' के नारों से इसका विरोध हुआ।"
          }
        }
          ]
        },
        {
          id: "world-history",
          name: {
            en: "World History",
            hi: "विश्व इतिहास"
          },
          questions: [
        {
          id: "gk-class7-worldhistory-001",
          question: {
            en: "Mesopotamia, one of the oldest civilisations, lay between which rivers?",
            hi: "विश्व की प्राचीनतम सभ्यताओं में से एक मेसोपोटामिया किन नदियों के बीच थी?"
          },
          options: [
            { en: "The Tigris and Euphrates", hi: "दजला और फरात" },
            { en: "The Nile and Congo", hi: "नील और कांगो" },
            { en: "The Indus and Ganga", hi: "सिंधु और गंगा" },
            { en: "The Huang He and Yangtze", hi: "ह्वांगहो और यांग्त्सी" }
          ],
          correctAnswer: { en: "The Tigris and Euphrates", hi: "दजला और फरात" },
          explanation: {
            en: "Mesopotamia itself means 'the land between two rivers'.",
            hi: "मेसोपोटामिया का अर्थ ही 'दो नदियों के बीच की भूमि' है।"
          }
        },
        {
          id: "gk-class7-worldhistory-002",
          question: {
            en: "Along which river did the Egyptian civilisation develop?",
            hi: "मिस्र की सभ्यता किस नदी के किनारे विकसित हुई?"
          },
          options: [
            { en: "The Nile", hi: "नील" },
            { en: "The Amazon", hi: "अमेजन" },
            { en: "The Tigris", hi: "दजला" },
            { en: "The Danube", hi: "डेन्यूब" }
          ],
          correctAnswer: { en: "The Nile", hi: "नील" },
          explanation: {
            en: "Egypt is called 'the gift of the Nile'.",
            hi: "मिस्र को 'नील का वरदान' कहा जाता है।"
          }
        },
        {
          id: "gk-class7-worldhistory-003",
          question: {
            en: "What were the kings of ancient Egypt called?",
            hi: "मिस्र के राजाओं को क्या कहा जाता था?"
          },
          options: [
            { en: "Pharaohs", hi: "फैरो" },
            { en: "Caesars", hi: "सीजर" },
            { en: "Sultans", hi: "सुल्तान" },
            { en: "Shoguns", hi: "शोगुन" }
          ],
          correctAnswer: { en: "Pharaohs", hi: "फैरो" },
          explanation: {
            en: "The rulers of ancient Egypt were called pharaohs.",
            hi: "प्राचीन मिस्र के शासक फैरो कहलाते थे।"
          }
        },
        {
          id: "gk-class7-worldhistory-004",
          question: {
            en: "Which city-state is regarded as the birthplace of democracy?",
            hi: "लोकतंत्र का जन्मस्थान किस नगर-राज्य को माना जाता है?"
          },
          options: [
            { en: "Athens", hi: "एथेंस" },
            { en: "Sparta", hi: "स्पार्टा" },
            { en: "Rome", hi: "रोम" },
            { en: "Carthage", hi: "कार्थेज" }
          ],
          correctAnswer: { en: "Athens", hi: "एथेंस" },
          explanation: {
            en: "Democracy is believed to have begun in Athens, ancient Greece.",
            hi: "प्राचीन यूनान के एथेंस में लोकतंत्र का आरंभ माना जाता है।"
          }
        },
        {
          id: "gk-class7-worldhistory-005",
          question: {
            en: "The philosophers Socrates, Plato and Aristotle belonged to which land?",
            hi: "प्रसिद्ध दार्शनिक सुकरात, प्लेटो और अरस्तू किस देश से थे?"
          },
          options: [
            { en: "Greece", hi: "यूनान" },
            { en: "Rome", hi: "रोम" },
            { en: "Egypt", hi: "मिस्र" },
            { en: "China", hi: "चीन" }
          ],
          correctAnswer: { en: "Greece", hi: "यूनान" },
          explanation: {
            en: "All three were great philosophers of ancient Greece.",
            hi: "ये तीनों प्राचीन यूनान के महान दार्शनिक थे।"
          }
        },
        {
          id: "gk-class7-worldhistory-006",
          question: {
            en: "Alexander the Great was the ruler of which land?",
            hi: "सिकंदर महान किस देश का शासक था?"
          },
          options: [
            { en: "Macedonia in Greece", hi: "मकदूनिया (ग्रीस)" },
            { en: "Rome", hi: "रोम" },
            { en: "Persia", hi: "फारस" },
            { en: "Egypt", hi: "मिस्र" }
          ],
          correctAnswer: { en: "Macedonia in Greece", hi: "मकदूनिया (ग्रीस)" },
          explanation: {
            en: "Alexander ruled Macedonia and built a vast empire.",
            hi: "सिकंदर मकदूनिया का शासक था और उसने विशाल साम्राज्य बनाया।"
          }
        },
        {
          id: "gk-class7-worldhistory-007",
          question: {
            en: "What was the capital of the Roman Empire?",
            hi: "रोमन साम्राज्य की राजधानी कौन-सी थी?"
          },
          options: [
            { en: "Rome", hi: "रोम" },
            { en: "Athens", hi: "एथेंस" },
            { en: "Carthage", hi: "कार्थेज" },
            { en: "Sparta", hi: "स्पार्टा" }
          ],
          correctAnswer: { en: "Rome", hi: "रोम" },
          explanation: {
            en: "Rome was the capital of the Roman Empire.",
            hi: "रोम रोमन साम्राज्य की राजधानी थी।"
          }
        },
        {
          id: "gk-class7-worldhistory-008",
          question: {
            en: "Who said 'Veni, vidi, vici' — I came, I saw, I conquered?",
            hi: "'वेनी, विडी, विकी' (मैं आया, मैंने देखा, मैंने जीता) किसका कथन है?"
          },
          options: [
            { en: "Julius Caesar", hi: "जूलियस सीजर" },
            { en: "Alexander", hi: "सिकंदर" },
            { en: "Napoleon", hi: "नेपोलियन" },
            { en: "Hannibal", hi: "हैनिबल" }
          ],
          correctAnswer: { en: "Julius Caesar", hi: "जूलियस सीजर" },
          explanation: {
            en: "This famous line is attributed to the Roman general Julius Caesar.",
            hi: "यह प्रसिद्ध कथन रोमन सेनापति जूलियस सीजर का है।"
          }
        },
        {
          id: "gk-class7-worldhistory-009",
          question: {
            en: "In which country is paper believed to have been invented?",
            hi: "कागज का आविष्कार सबसे पहले किस देश में हुआ माना जाता है?"
          },
          options: [
            { en: "China", hi: "चीन" },
            { en: "Egypt", hi: "मिस्र" },
            { en: "India", hi: "भारत" },
            { en: "Greece", hi: "ग्रीस" }
          ],
          correctAnswer: { en: "China", hi: "चीन" },
          explanation: {
            en: "Paper was invented in ancient China.",
            hi: "कागज का आविष्कार प्राचीन चीन में हुआ था।"
          }
        },
        {
          id: "gk-class7-worldhistory-010",
          question: {
            en: "The Silk Route connected which two regions?",
            hi: "रेशम मार्ग किन दो क्षेत्रों को जोड़ता था?"
          },
          options: [
            { en: "China and Europe", hi: "चीन और यूरोप" },
            { en: "India and Africa", hi: "भारत और अफ्रीका" },
            { en: "America and Europe", hi: "अमेरिका और यूरोप" },
            { en: "Australia and Asia", hi: "ऑस्ट्रेलिया और एशिया" }
          ],
          correctAnswer: { en: "China and Europe", hi: "चीन और यूरोप" },
          explanation: {
            en: "The Silk Route linked China with Europe for trade.",
            hi: "रेशम मार्ग व्यापार के लिए चीन को यूरोप से जोड़ता था।"
          }
        },
        {
          id: "gk-class7-worldhistory-011",
          question: {
            en: "In which country did the Renaissance begin?",
            hi: "पुनर्जागरण (रेनेसां) का आरंभ किस देश से हुआ?"
          },
          options: [
            { en: "Italy", hi: "इटली" },
            { en: "France", hi: "फ्रांस" },
            { en: "England", hi: "इंग्लैंड" },
            { en: "Germany", hi: "जर्मनी" }
          ],
          correctAnswer: { en: "Italy", hi: "इटली" },
          explanation: {
            en: "The Renaissance began in Italy in the 14th century.",
            hi: "पुनर्जागरण का आरंभ 14वीं सदी में इटली से हुआ।"
          }
        },
        {
          id: "gk-class7-worldhistory-012",
          question: {
            en: "Who painted the 'Mona Lisa'?",
            hi: "'मोनालिसा' चित्र किसने बनाया?"
          },
          options: [
            { en: "Leonardo da Vinci", hi: "लियोनार्दो दा विंची" },
            { en: "Michelangelo", hi: "माइकलएंजेलो" },
            { en: "Raphael", hi: "राफेल" },
            { en: "Picasso", hi: "पिकासो" }
          ],
          correctAnswer: { en: "Leonardo da Vinci", hi: "लियोनार्दो दा विंची" },
          explanation: {
            en: "Renaissance artist Leonardo da Vinci painted it.",
            hi: "पुनर्जागरण कालीन कलाकार लियोनार्दो दा विंची ने यह चित्र बनाया।"
          }
        },
        {
          id: "gk-class7-worldhistory-013",
          question: {
            en: "Who invented the printing press?",
            hi: "मुद्रण यंत्र का आविष्कार किसने किया?"
          },
          options: [
            { en: "Johannes Gutenberg", hi: "जोहान्स गुटेनबर्ग" },
            { en: "James Watt", hi: "जेम्स वाट" },
            { en: "Edison", hi: "एडिसन" },
            { en: "Marconi", hi: "मार्कोनी" }
          ],
          correctAnswer: { en: "Johannes Gutenberg", hi: "जोहान्स गुटेनबर्ग" },
          explanation: {
            en: "Gutenberg made the movable-type press in the 15th century.",
            hi: "15वीं सदी में गुटेनबर्ग ने चल टाइप वाला मुद्रण यंत्र बनाया।"
          }
        },
        {
          id: "gk-class7-worldhistory-014",
          question: {
            en: "In which year was America discovered by Columbus?",
            hi: "अमेरिका की खोज किस वर्ष हुई?"
          },
          options: [
            "1492",
            "1498",
            "1453",
            "1600"
          ],
          correctAnswer: "1492",
          explanation: {
            en: "Christopher Columbus reached America in 1492.",
            hi: "1492 में क्रिस्टोफर कोलंबस अमेरिका पहुँचा।"
          }
        },
        {
          id: "gk-class7-worldhistory-015",
          question: {
            en: "In which year did Vasco da Gama reach India?",
            hi: "वास्को द गामा भारत किस वर्ष पहुँचा?"
          },
          options: [
            "1498",
            "1492",
            "1600",
            "1526"
          ],
          correctAnswer: "1498",
          explanation: {
            en: "Vasco da Gama reached Calicut in 1498.",
            hi: "1498 में वास्को द गामा कालीकट पहुँचा।"
          }
        },
        {
          id: "gk-class7-worldhistory-016",
          question: {
            en: "In which country did the Industrial Revolution begin?",
            hi: "औद्योगिक क्रांति सबसे पहले किस देश में आरंभ हुई?"
          },
          options: [
            { en: "England", hi: "इंग्लैंड" },
            { en: "France", hi: "फ्रांस" },
            { en: "America", hi: "अमेरिका" },
            { en: "Germany", hi: "जर्मनी" }
          ],
          correctAnswer: { en: "England", hi: "इंग्लैंड" },
          explanation: {
            en: "The Industrial Revolution began in England in the 18th century.",
            hi: "18वीं सदी में औद्योगिक क्रांति इंग्लैंड से आरंभ हुई।"
          }
        },
        {
          id: "gk-class7-worldhistory-017",
          question: {
            en: "Which scientist improved the steam engine?",
            hi: "भाप इंजन में सुधार करने वाले वैज्ञानिक कौन थे?"
          },
          options: [
            { en: "James Watt", hi: "जेम्स वाट" },
            { en: "Newton", hi: "न्यूटन" },
            { en: "Edison", hi: "एडिसन" },
            { en: "Faraday", hi: "फैराडे" }
          ],
          correctAnswer: { en: "James Watt", hi: "जेम्स वाट" },
          explanation: {
            en: "James Watt's improvements powered the Industrial Revolution.",
            hi: "जेम्स वाट के सुधारों ने औद्योगिक क्रांति को गति दी।"
          }
        },
        {
          id: "gk-class7-worldhistory-018",
          question: {
            en: "In which year was the American Declaration of Independence made?",
            hi: "अमेरिकी स्वतंत्रता की घोषणा किस वर्ष हुई?"
          },
          options: [
            "1776",
            "1789",
            "1492",
            "1865"
          ],
          correctAnswer: "1776",
          explanation: {
            en: "America declared independence on 4 July 1776.",
            hi: "4 जुलाई 1776 को अमेरिका ने स्वतंत्रता की घोषणा की।"
          }
        },
        {
          id: "gk-class7-worldhistory-019",
          question: {
            en: "Who was the first President of the United States?",
            hi: "अमेरिका के प्रथम राष्ट्रपति कौन थे?"
          },
          options: [
            { en: "George Washington", hi: "जॉर्ज वाशिंगटन" },
            { en: "Abraham Lincoln", hi: "अब्राहम लिंकन" },
            { en: "Thomas Jefferson", hi: "थॉमस जेफरसन" },
            { en: "John Adams", hi: "जॉन एडम्स" }
          ],
          correctAnswer: { en: "George Washington", hi: "जॉर्ज वाशिंगटन" },
          explanation: {
            en: "George Washington was the first US President.",
            hi: "जॉर्ज वाशिंगटन अमेरिका के प्रथम राष्ट्रपति थे।"
          }
        },
        {
          id: "gk-class7-worldhistory-020",
          question: {
            en: "Which US President ended slavery in America?",
            hi: "अमेरिका में दास प्रथा समाप्त करने वाले राष्ट्रपति कौन थे?"
          },
          options: [
            { en: "Abraham Lincoln", hi: "अब्राहम लिंकन" },
            { en: "George Washington", hi: "जॉर्ज वाशिंगटन" },
            { en: "Roosevelt", hi: "रूजवेल्ट" },
            { en: "Kennedy", hi: "केनेडी" }
          ],
          correctAnswer: { en: "Abraham Lincoln", hi: "अब्राहम लिंकन" },
          explanation: {
            en: "Abraham Lincoln abolished slavery in America.",
            hi: "अब्राहम लिंकन ने अमेरिका में दास प्रथा समाप्त की।"
          }
        },
        {
          id: "gk-class7-worldhistory-021",
          question: {
            en: "In which year did the French Revolution begin?",
            hi: "फ्रांसीसी क्रांति किस वर्ष आरंभ हुई?"
          },
          options: [
            "1789",
            "1776",
            "1815",
            "1848"
          ],
          correctAnswer: "1789",
          explanation: {
            en: "The French Revolution began in 1789.",
            hi: "फ्रांसीसी क्रांति 1789 में आरंभ हुई।"
          }
        },
        {
          id: "gk-class7-worldhistory-022",
          question: {
            en: "What was the main slogan of the French Revolution?",
            hi: "फ्रांसीसी क्रांति का प्रमुख नारा क्या था?"
          },
          options: [
            { en: "Liberty, Equality, Fraternity", hi: "स्वतंत्रता, समानता, बंधुत्व" },
            { en: "Bread, cloth and shelter", hi: "रोटी, कपड़ा, मकान" },
            { en: "Peace and war", hi: "शांति और युद्ध" },
            { en: "Long live the king", hi: "राजा अमर रहे" }
          ],
          correctAnswer: { en: "Liberty, Equality, Fraternity", hi: "स्वतंत्रता, समानता, बंधुत्व" },
          explanation: {
            en: "'Liberty, Equality, Fraternity' was the revolution's slogan.",
            hi: "'स्वतंत्रता, समानता और बंधुत्व' फ्रांसीसी क्रांति का नारा था।"
          }
        },
        {
          id: "gk-class7-worldhistory-023",
          question: {
            en: "Which prison was stormed during the French Revolution?",
            hi: "फ्रांसीसी क्रांति में किस जेल पर हमला हुआ था?"
          },
          options: [
            { en: "The Bastille", hi: "बास्तील" },
            { en: "Alcatraz", hi: "अलकाट्राज" },
            { en: "The Tower of London", hi: "टॉवर ऑफ लंदन" },
            { en: "The Cellular Jail", hi: "सेल्युलर जेल" }
          ],
          correctAnswer: { en: "The Bastille", hi: "बास्तील" },
          explanation: {
            en: "The Bastille was stormed on 14 July 1789.",
            hi: "14 जुलाई 1789 को बास्तील जेल पर हमला हुआ।"
          }
        },
        {
          id: "gk-class7-worldhistory-024",
          question: {
            en: "Napoleon Bonaparte ruled which country?",
            hi: "नेपोलियन बोनापार्ट किस देश का शासक था?"
          },
          options: [
            { en: "France", hi: "फ्रांस" },
            { en: "Italy", hi: "इटली" },
            { en: "Spain", hi: "स्पेन" },
            { en: "Germany", hi: "जर्मनी" }
          ],
          correctAnswer: { en: "France", hi: "फ्रांस" },
          explanation: {
            en: "Napoleon became Emperor of France.",
            hi: "नेपोलियन फ्रांस का सम्राट बना।"
          }
        },
        {
          id: "gk-class7-worldhistory-025",
          question: {
            en: "In which battle was Napoleon finally defeated?",
            hi: "नेपोलियन की अंतिम पराजय किस युद्ध में हुई?"
          },
          options: [
            { en: "Waterloo", hi: "वाटरलू" },
            { en: "Trafalgar", hi: "ट्राफलगर" },
            { en: "Austerlitz", hi: "आस्टरलिट्ज" },
            { en: "The Marne", hi: "मार्ने" }
          ],
          correctAnswer: { en: "Waterloo", hi: "वाटरलू" },
          explanation: {
            en: "Napoleon was defeated at Waterloo in 1815.",
            hi: "1815 में वाटरलू के युद्ध में नेपोलियन पराजित हुआ।"
          }
        },
        {
          id: "gk-class7-worldhistory-026",
          question: {
            en: "In which year did the Russian Revolution take place?",
            hi: "रूसी क्रांति किस वर्ष हुई?"
          },
          options: [
            "1917",
            "1905",
            "1789",
            "1939"
          ],
          correctAnswer: "1917",
          explanation: {
            en: "The 1917 revolution ended the rule of the Tsars.",
            hi: "1917 की रूसी क्रांति से जारशाही समाप्त हुई।"
          }
        },
        {
          id: "gk-class7-worldhistory-027",
          question: {
            en: "Who led the Russian Revolution of 1917?",
            hi: "रूसी क्रांति का नेतृत्व किसने किया?"
          },
          options: [
            { en: "Lenin", hi: "लेनिन" },
            { en: "Stalin", hi: "स्टालिन" },
            { en: "Marx", hi: "मार्क्स" },
            { en: "Trotsky", hi: "त्रात्स्की" }
          ],
          correctAnswer: { en: "Lenin", hi: "लेनिन" },
          explanation: {
            en: "Vladimir Lenin led the Bolshevik Revolution.",
            hi: "व्लादिमीर लेनिन ने बोल्शेविक क्रांति का नेतृत्व किया।"
          }
        },
        {
          id: "gk-class7-worldhistory-028",
          question: {
            en: "Who wrote the book 'Das Kapital'?",
            hi: "'दास कैपिटल' पुस्तक किसने लिखी?"
          },
          options: [
            { en: "Karl Marx", hi: "कार्ल मार्क्स" },
            { en: "Lenin", hi: "लेनिन" },
            { en: "Adam Smith", hi: "एडम स्मिथ" },
            { en: "Rousseau", hi: "रूसो" }
          ],
          correctAnswer: { en: "Karl Marx", hi: "कार्ल मार्क्स" },
          explanation: {
            en: "Karl Marx wrote this work on communist thought.",
            hi: "कार्ल मार्क्स ने साम्यवादी विचारधारा पर यह ग्रंथ लिखा।"
          }
        },
        {
          id: "gk-class7-worldhistory-029",
          question: {
            en: "Between which years did the First World War take place?",
            hi: "प्रथम विश्व युद्ध कब से कब तक चला?"
          },
          options: [
            "1914-1918",
            "1939-1945",
            "1905-1910",
            "1920-1925"
          ],
          correctAnswer: "1914-1918",
          explanation: {
            en: "World War I lasted from 1914 to 1918.",
            hi: "प्रथम विश्व युद्ध 1914 से 1918 तक चला।"
          }
        },
        {
          id: "gk-class7-worldhistory-030",
          question: {
            en: "What was the immediate trigger of the First World War?",
            hi: "प्रथम विश्व युद्ध की तात्कालिक घटना क्या थी?"
          },
          options: [
            { en: "The assassination of Archduke Ferdinand", hi: "आर्कड्यूक फर्डिनेंड की हत्या" },
            { en: "The attack on Pearl Harbor", hi: "पर्ल हार्बर पर हमला" },
            { en: "The storming of the Bastille", hi: "बास्तील पर हमला" },
            { en: "The fall of the Berlin Wall", hi: "बर्लिन की दीवार गिरना" }
          ],
          correctAnswer: { en: "The assassination of Archduke Ferdinand", hi: "आर्कड्यूक फर्डिनेंड की हत्या" },
          explanation: {
            en: "The 1914 assassination of Austria's Archduke Ferdinand sparked the war.",
            hi: "1914 में ऑस्ट्रिया के आर्कड्यूक फर्डिनेंड की हत्या से युद्ध भड़का।"
          }
        },
        {
          id: "gk-class7-worldhistory-031",
          question: {
            en: "Which organisation was formed after the First World War?",
            hi: "प्रथम विश्व युद्ध के बाद कौन-सी संस्था बनी?"
          },
          options: [
            { en: "The League of Nations", hi: "राष्ट्र संघ" },
            { en: "The United Nations", hi: "संयुक्त राष्ट्र" },
            { en: "NATO", hi: "नाटो" },
            { en: "The European Union", hi: "यूरोपीय संघ" }
          ],
          correctAnswer: { en: "The League of Nations", hi: "राष्ट्र संघ" },
          explanation: {
            en: "The League of Nations was founded in 1920 to keep peace.",
            hi: "1920 में शांति बनाए रखने हेतु राष्ट्र संघ की स्थापना हुई।"
          }
        },
        {
          id: "gk-class7-worldhistory-032",
          question: {
            en: "The Treaty of Versailles followed which war?",
            hi: "वर्साय की संधि किस युद्ध के बाद हुई?"
          },
          options: [
            { en: "The First World War", hi: "प्रथम विश्व युद्ध" },
            { en: "The Second World War", hi: "द्वितीय विश्व युद्ध" },
            { en: "The Napoleonic Wars", hi: "नेपोलियन युद्ध" },
            { en: "The Crimean War", hi: "क्रीमिया युद्ध" }
          ],
          correctAnswer: { en: "The First World War", hi: "प्रथम विश्व युद्ध" },
          explanation: {
            en: "The 1919 treaty formally ended World War I.",
            hi: "1919 की वर्साय संधि ने प्रथम विश्व युद्ध का औपचारिक अंत किया।"
          }
        },
        {
          id: "gk-class7-worldhistory-033",
          question: {
            en: "Between which years was the Second World War fought?",
            hi: "द्वितीय विश्व युद्ध कब से कब तक चला?"
          },
          options: [
            "1939-1945",
            "1914-1918",
            "1945-1950",
            "1930-1936"
          ],
          correctAnswer: "1939-1945",
          explanation: {
            en: "World War II lasted from 1939 to 1945.",
            hi: "द्वितीय विश्व युद्ध 1939 से 1945 तक चला।"
          }
        },
        {
          id: "gk-class7-worldhistory-034",
          question: {
            en: "Who led Germany during the Second World War?",
            hi: "द्वितीय विश्व युद्ध में जर्मनी का नेतृत्व किसने किया?"
          },
          options: [
            { en: "Hitler", hi: "हिटलर" },
            { en: "Mussolini", hi: "मुसोलिनी" },
            { en: "Churchill", hi: "चर्चिल" },
            { en: "Stalin", hi: "स्टालिन" }
          ],
          correctAnswer: { en: "Hitler", hi: "हिटलर" },
          explanation: {
            en: "Adolf Hitler led Nazi Germany.",
            hi: "एडोल्फ हिटलर नाजी जर्मनी का नेता था।"
          }
        },
        {
          id: "gk-class7-worldhistory-035",
          question: {
            en: "Who was Britain's Prime Minister during most of the Second World War?",
            hi: "द्वितीय विश्व युद्ध में ब्रिटेन के प्रधानमंत्री कौन थे?"
          },
          options: [
            { en: "Winston Churchill", hi: "विंस्टन चर्चिल" },
            { en: "Chamberlain", hi: "चेम्बरलेन" },
            { en: "Attlee", hi: "एटली" },
            { en: "Lloyd George", hi: "लॉयड जॉर्ज" }
          ],
          correctAnswer: { en: "Winston Churchill", hi: "विंस्टन चर्चिल" },
          explanation: {
            en: "Winston Churchill led Britain through the war.",
            hi: "विंस्टन चर्चिल ने युद्धकाल में ब्रिटेन का नेतृत्व किया।"
          }
        },
        {
          id: "gk-class7-worldhistory-036",
          question: {
            en: "On which two cities were atomic bombs first dropped?",
            hi: "परमाणु बम पहली बार किन दो शहरों पर गिराए गए?"
          },
          options: [
            { en: "Hiroshima and Nagasaki", hi: "हिरोशिमा और नागासाकी" },
            { en: "Tokyo and Osaka", hi: "टोक्यो और ओसाका" },
            { en: "Berlin and Munich", hi: "बर्लिन और म्यूनिख" },
            { en: "London and Paris", hi: "लंदन और पेरिस" }
          ],
          correctAnswer: { en: "Hiroshima and Nagasaki", hi: "हिरोशिमा और नागासाकी" },
          explanation: {
            en: "Atomic bombs fell on Hiroshima and Nagasaki in Japan in 1945.",
            hi: "1945 में जापान के हिरोशिमा और नागासाकी पर परमाणु बम गिराए गए।"
          }
        },
        {
          id: "gk-class7-worldhistory-037",
          question: {
            en: "Which organisation was set up after the Second World War?",
            hi: "द्वितीय विश्व युद्ध के बाद किस संस्था की स्थापना हुई?"
          },
          options: [
            { en: "The United Nations", hi: "संयुक्त राष्ट्र संघ" },
            { en: "The League of Nations", hi: "राष्ट्र संघ" },
            { en: "SAARC", hi: "सार्क" },
            { en: "ASEAN", hi: "आसियान" }
          ],
          correctAnswer: { en: "The United Nations", hi: "संयुक्त राष्ट्र संघ" },
          explanation: {
            en: "The United Nations was founded in 1945.",
            hi: "1945 में संयुक्त राष्ट्र संघ की स्थापना हुई।"
          }
        },
        {
          id: "gk-class7-worldhistory-038",
          question: {
            en: "The Cold War was between which two superpowers?",
            hi: "'शीत युद्ध' किन दो महाशक्तियों के बीच था?"
          },
          options: [
            { en: "The USA and the Soviet Union", hi: "अमेरिका और सोवियत संघ" },
            { en: "Britain and France", hi: "ब्रिटेन और फ्रांस" },
            { en: "Germany and Japan", hi: "जर्मनी और जापान" },
            { en: "China and India", hi: "चीन और भारत" }
          ],
          correctAnswer: { en: "The USA and the Soviet Union", hi: "अमेरिका और सोवियत संघ" },
          explanation: {
            en: "The Cold War was an ideological standoff between the USA and USSR.",
            hi: "शीत युद्ध अमेरिका और सोवियत संघ के बीच वैचारिक तनाव था।"
          }
        },
        {
          id: "gk-class7-worldhistory-039",
          question: {
            en: "In which year was the Berlin Wall brought down?",
            hi: "बर्लिन की दीवार किस वर्ष गिराई गई?"
          },
          options: [
            "1989",
            "1961",
            "1945",
            "1991"
          ],
          correctAnswer: "1989",
          explanation: {
            en: "The wall fell in 1989, leading to German reunification.",
            hi: "1989 में बर्लिन की दीवार गिरी, जिससे जर्मनी का एकीकरण हुआ।"
          }
        },
        {
          id: "gk-class7-worldhistory-040",
          question: {
            en: "In which year did the Soviet Union break up?",
            hi: "सोवियत संघ का विघटन किस वर्ष हुआ?"
          },
          options: [
            "1991",
            "1989",
            "1985",
            "1995"
          ],
          correctAnswer: "1991",
          explanation: {
            en: "The Soviet Union dissolved in 1991.",
            hi: "1991 में सोवियत संघ का विघटन हुआ।"
          }
        },
        {
          id: "gk-class7-worldhistory-041",
          question: {
            en: "Who led the struggle against apartheid in South Africa?",
            hi: "दक्षिण अफ्रीका में रंगभेद के विरुद्ध संघर्ष का नेतृत्व किसने किया?"
          },
          options: [
            { en: "Nelson Mandela", hi: "नेल्सन मंडेला" },
            { en: "Martin Luther King", hi: "मार्टिन लूथर किंग" },
            { en: "Mother Teresa", hi: "मदर टेरेसा" },
            { en: "Desmond Tutu", hi: "डेसमंड टूटू" }
          ],
          correctAnswer: { en: "Nelson Mandela", hi: "नेल्सन मंडेला" },
          explanation: {
            en: "Nelson Mandela fought apartheid and became President.",
            hi: "नेल्सन मंडेला ने रंगभेद के विरुद्ध संघर्ष किया और राष्ट्रपति बने।"
          }
        },
        {
          id: "gk-class7-worldhistory-042",
          question: {
            en: "In which country was the policy of apartheid practised?",
            hi: "'रंगभेद' (अपार्थाइड) नीति किस देश में थी?"
          },
          options: [
            { en: "South Africa", hi: "दक्षिण अफ्रीका" },
            { en: "The USA", hi: "अमेरिका" },
            { en: "Australia", hi: "ऑस्ट्रेलिया" },
            { en: "Brazil", hi: "ब्राजील" }
          ],
          correctAnswer: { en: "South Africa", hi: "दक्षिण अफ्रीका" },
          explanation: {
            en: "South Africa had this policy of racial segregation.",
            hi: "दक्षिण अफ्रीका में नस्ल के आधार पर भेदभाव की यह नीति थी।"
          }
        },
        {
          id: "gk-class7-worldhistory-043",
          question: {
            en: "Who delivered the speech 'I have a dream'?",
            hi: "'मुझे एक सपना दिखता है' भाषण किसने दिया?"
          },
          options: [
            { en: "Martin Luther King Jr", hi: "मार्टिन लूथर किंग जूनियर" },
            { en: "Nelson Mandela", hi: "नेल्सन मंडेला" },
            { en: "Abraham Lincoln", hi: "अब्राहम लिंकन" },
            { en: "John F. Kennedy", hi: "जॉन एफ. केनेडी" }
          ],
          correctAnswer: { en: "Martin Luther King Jr", hi: "मार्टिन लूथर किंग जूनियर" },
          explanation: {
            en: "Martin Luther King Jr gave this historic speech in 1963.",
            hi: "1963 में मार्टिन लूथर किंग जूनियर ने यह ऐतिहासिक भाषण दिया।"
          }
        },
        {
          id: "gk-class7-worldhistory-044",
          question: {
            en: "Who led the communist revolution in China?",
            hi: "चीन में साम्यवादी क्रांति का नेतृत्व किसने किया?"
          },
          options: [
            { en: "Mao Zedong", hi: "माओ त्से तुंग" },
            { en: "Chiang Kai-shek", hi: "चियांग काई शेक" },
            { en: "Sun Yat-sen", hi: "सुन यात सेन" },
            { en: "Deng Xiaoping", hi: "देंग शियाओपिंग" }
          ],
          correctAnswer: { en: "Mao Zedong", hi: "माओ त्से तुंग" },
          explanation: {
            en: "The People's Republic was founded under Mao Zedong in 1949.",
            hi: "1949 में माओ त्से तुंग के नेतृत्व में जनवादी गणराज्य बना।"
          }
        },
        {
          id: "gk-class7-worldhistory-045",
          question: {
            en: "What is the restoration of imperial rule in Japan called?",
            hi: "जापान के सम्राट के शासन की पुनर्स्थापना को क्या कहा जाता है?"
          },
          options: [
            { en: "The Meiji Restoration", hi: "मेजी पुनर्स्थापन" },
            { en: "The Renaissance", hi: "पुनर्जागरण" },
            { en: "The Industrial Revolution", hi: "औद्योगिक क्रांति" },
            { en: "The Reformation", hi: "सुधार आंदोलन" }
          ],
          correctAnswer: { en: "The Meiji Restoration", hi: "मेजी पुनर्स्थापन" },
          explanation: {
            en: "The 1868 Meiji Restoration began Japan's modernisation.",
            hi: "1868 के मेजी पुनर्स्थापन से जापान का आधुनिकीकरण आरंभ हुआ।"
          }
        },
        {
          id: "gk-class7-worldhistory-046",
          question: {
            en: "To which god were the ancient Olympic Games dedicated?",
            hi: "प्राचीन ओलंपिक खेल किस देवता को समर्पित थे?"
          },
          options: [
            { en: "Zeus", hi: "ज़ीउस" },
            { en: "Apollo", hi: "अपोलो" },
            { en: "Poseidon", hi: "पोसाइडन" },
            { en: "Mars", hi: "मार्स" }
          ],
          correctAnswer: { en: "Zeus", hi: "ज़ीउस" },
          explanation: {
            en: "The ancient Olympics honoured the Greek god Zeus.",
            hi: "प्राचीन ओलंपिक यूनानी देवता ज़ीउस को समर्पित थे।"
          }
        },
        {
          id: "gk-class7-worldhistory-047",
          question: {
            en: "With which country is the Magna Carta associated?",
            hi: "'माग्ना कार्टा' किस देश से संबंधित है?"
          },
          options: [
            { en: "England", hi: "इंग्लैंड" },
            { en: "France", hi: "फ्रांस" },
            { en: "Spain", hi: "स्पेन" },
            { en: "Russia", hi: "रूस" }
          ],
          correctAnswer: { en: "England", hi: "इंग्लैंड" },
          explanation: {
            en: "Signed in England in 1215, it limited the king's power.",
            hi: "1215 में इंग्लैंड में माग्ना कार्टा पर हस्ताक्षर हुए, जिसने राजा की शक्ति सीमित की।"
          }
        },
        {
          id: "gk-class7-worldhistory-048",
          question: {
            en: "The Huang He civilisation, one of the earliest, was in which country?",
            hi: "विश्व की पहली सभ्यताओं में से एक 'ह्वांगहो सभ्यता' किस देश में थी?"
          },
          options: [
            { en: "China", hi: "चीन" },
            { en: "Japan", hi: "जापान" },
            { en: "Korea", hi: "कोरिया" },
            { en: "Vietnam", hi: "वियतनाम" }
          ],
          correctAnswer: { en: "China", hi: "चीन" },
          explanation: {
            en: "Chinese civilisation grew in the Huang He or Yellow River valley.",
            hi: "ह्वांगहो (पीली नदी) की घाटी में चीनी सभ्यता विकसित हुई।"
          }
        },
        {
          id: "gk-class7-worldhistory-049",
          question: {
            en: "The first human in space belonged to which country?",
            hi: "अंतरिक्ष में पहला मानव किस देश का था?"
          },
          options: [
            { en: "The Soviet Union", hi: "सोवियत संघ" },
            { en: "The USA", hi: "अमेरिका" },
            { en: "China", hi: "चीन" },
            { en: "France", hi: "फ्रांस" }
          ],
          correctAnswer: { en: "The Soviet Union", hi: "सोवियत संघ" },
          explanation: {
            en: "Soviet cosmonaut Yuri Gagarin went to space in 1961.",
            hi: "1961 में सोवियत यात्री यूरी गागरिन अंतरिक्ष में गए।"
          }
        },
        {
          id: "gk-class7-worldhistory-050",
          question: {
            en: "In which year did humans first land on the Moon?",
            hi: "मनुष्य पहली बार चंद्रमा पर किस वर्ष उतरा?"
          },
          options: [
            "1969",
            "1961",
            "1957",
            "1975"
          ],
          correctAnswer: "1969",
          explanation: {
            en: "Neil Armstrong landed on the Moon in 1969 via Apollo 11.",
            hi: "1969 में अपोलो-11 से नील आर्मस्ट्रांग चंद्रमा पर उतरे।"
          }
        }
          ]
        },
        {
          id: "indian-geography",
          name: {
            en: "Indian Geography",
            hi: "भारतीय भूगोल"
          },
          questions: [
        {
          id: "gk-class7-indiangeography-001",
          question: {
            en: "Which is the longest river in India?",
            hi: "भारत की सबसे लंबी नदी कौन-सी है?"
          },
          options: [
            { en: "The Ganga", hi: "गंगा" },
            { en: "The Godavari", hi: "गोदावरी" },
            { en: "The Yamuna", hi: "यमुना" },
            { en: "The Narmada", hi: "नर्मदा" }
          ],
          correctAnswer: { en: "The Ganga", hi: "गंगा" },
          explanation: {
            en: "The Ganga is the longest river flowing within India.",
            hi: "गंगा भारत में बहने वाली सबसे लंबी नदी है।"
          }
        },
        {
          id: "gk-class7-indiangeography-002",
          question: {
            en: "Which is the longest river of South India?",
            hi: "दक्षिण भारत की सबसे लंबी नदी कौन-सी है?"
          },
          options: [
            { en: "The Godavari", hi: "गोदावरी" },
            { en: "The Krishna", hi: "कृष्णा" },
            { en: "The Kaveri", hi: "कावेरी" },
            { en: "The Tungabhadra", hi: "तुंगभद्रा" }
          ],
          correctAnswer: { en: "The Godavari", hi: "गोदावरी" },
          explanation: {
            en: "The Godavari is also called the Ganga of the South.",
            hi: "गोदावरी को 'दक्षिण की गंगा' भी कहा जाता है।"
          }
        },
        {
          id: "gk-class7-indiangeography-003",
          question: {
            en: "Where does the Ganga originate?",
            hi: "गंगा नदी का उद्गम स्थल कौन-सा है?"
          },
          options: [
            { en: "The Gangotri glacier", hi: "गंगोत्री हिमनद" },
            { en: "Yamunotri", hi: "यमुनोत्री" },
            { en: "Lake Manasarovar", hi: "मानसरोवर" },
            { en: "Amarkantak", hi: "अमरकंटक" }
          ],
          correctAnswer: { en: "The Gangotri glacier", hi: "गंगोत्री हिमनद" },
          explanation: {
            en: "The Ganga rises from the Gangotri glacier in Uttarakhand.",
            hi: "गंगा उत्तराखंड के गंगोत्री हिमनद से निकलती है।"
          }
        },
        {
          id: "gk-class7-indiangeography-004",
          question: {
            en: "Where does the Narmada river originate?",
            hi: "नर्मदा नदी का उद्गम कहाँ से होता है?"
          },
          options: [
            { en: "Amarkantak", hi: "अमरकंटक" },
            { en: "Gangotri", hi: "गंगोत्री" },
            { en: "Nashik", hi: "नासिक" },
            { en: "Mahabaleshwar", hi: "महाबलेश्वर" }
          ],
          correctAnswer: { en: "Amarkantak", hi: "अमरकंटक" },
          explanation: {
            en: "The Narmada rises at Amarkantak in Madhya Pradesh.",
            hi: "नर्मदा मध्य प्रदेश के अमरकंटक से निकलती है।"
          }
        },
        {
          id: "gk-class7-indiangeography-005",
          question: {
            en: "Which two major rivers flow into the Arabian Sea?",
            hi: "कौन-सी दो प्रमुख नदियाँ अरब सागर में गिरती हैं?"
          },
          options: [
            { en: "The Narmada and Tapi", hi: "नर्मदा और तापी" },
            { en: "The Ganga and Yamuna", hi: "गंगा और यमुना" },
            { en: "The Godavari and Krishna", hi: "गोदावरी और कृष्णा" },
            { en: "The Mahanadi and Kaveri", hi: "महानदी और कावेरी" }
          ],
          correctAnswer: { en: "The Narmada and Tapi", hi: "नर्मदा और तापी" },
          explanation: {
            en: "The Narmada and Tapi flow west into the Arabian Sea.",
            hi: "नर्मदा और तापी पश्चिम की ओर बहकर अरब सागर में गिरती हैं।"
          }
        },
        {
          id: "gk-class7-indiangeography-006",
          question: {
            en: "In which city do the Ganga and Yamuna meet?",
            hi: "गंगा और यमुना का संगम किस शहर में होता है?"
          },
          options: [
            { en: "Prayagraj", hi: "प्रयागराज" },
            { en: "Varanasi", hi: "वाराणसी" },
            { en: "Haridwar", hi: "हरिद्वार" },
            { en: "Kanpur", hi: "कानपुर" }
          ],
          correctAnswer: { en: "Prayagraj", hi: "प्रयागराज" },
          explanation: {
            en: "Prayagraj is the confluence of the Ganga, Yamuna and Saraswati.",
            hi: "प्रयागराज में गंगा, यमुना और सरस्वती का संगम माना जाता है।"
          }
        },
        {
          id: "gk-class7-indiangeography-007",
          question: {
            en: "Which is the highest mountain peak in India?",
            hi: "भारत की सबसे ऊँची पर्वत चोटी कौन-सी है?"
          },
          options: [
            { en: "Kangchenjunga", hi: "कंचनजंगा" },
            { en: "Mount Everest", hi: "माउंट एवरेस्ट" },
            { en: "Nanda Devi", hi: "नंदा देवी" },
            { en: "K2", hi: "K2" }
          ],
          correctAnswer: { en: "Kangchenjunga", hi: "कंचनजंगा" },
          explanation: {
            en: "Kangchenjunga in Sikkim is India's highest peak.",
            hi: "कंचनजंगा भारत की सबसे ऊँची चोटी है, जो सिक्किम में है।"
          }
        },
        {
          id: "gk-class7-indiangeography-008",
          question: {
            en: "Which is the southernmost range of the Himalayas?",
            hi: "हिमालय की सबसे दक्षिणी श्रेणी कौन-सी है?"
          },
          options: [
            { en: "The Shivalik", hi: "शिवालिक" },
            { en: "The Himadri", hi: "हिमाद्रि" },
            { en: "The Himachal", hi: "हिमाचल" },
            { en: "The Aravalli", hi: "अरावली" }
          ],
          correctAnswer: { en: "The Shivalik", hi: "शिवालिक" },
          explanation: {
            en: "The Shivalik is the outermost, southern Himalayan range.",
            hi: "शिवालिक हिमालय की सबसे बाहरी और दक्षिणी श्रेणी है।"
          }
        },
        {
          id: "gk-class7-indiangeography-009",
          question: {
            en: "Which is the oldest mountain range in India?",
            hi: "भारत की सबसे प्राचीन पर्वत श्रृंखला कौन-सी है?"
          },
          options: [
            { en: "The Aravalli", hi: "अरावली" },
            { en: "The Himalayas", hi: "हिमालय" },
            { en: "The Vindhyas", hi: "विंध्याचल" },
            { en: "The Satpura", hi: "सतपुड़ा" }
          ],
          correctAnswer: { en: "The Aravalli", hi: "अरावली" },
          explanation: {
            en: "The Aravalli is India's oldest fold mountain range.",
            hi: "अरावली भारत की सबसे प्राचीन वलित पर्वत श्रृंखला है।"
          }
        },
        {
          id: "gk-class7-indiangeography-010",
          question: {
            en: "Which is the highest peak of the Western Ghats?",
            hi: "पश्चिमी घाट की सबसे ऊँची चोटी कौन-सी है?"
          },
          options: [
            { en: "Anamudi", hi: "अनाईमुडी" },
            { en: "Doddabetta", hi: "दोदाबेट्टा" },
            { en: "Kalsubai", hi: "कलसुबाई" },
            { en: "Mahendragiri", hi: "महेंद्रगिरि" }
          ],
          correctAnswer: { en: "Anamudi", hi: "अनाईमुडी" },
          explanation: {
            en: "Anamudi in Kerala is the highest peak of the Western Ghats.",
            hi: "केरल की अनाईमुडी चोटी पश्चिमी घाट में सबसे ऊँची है।"
          }
        },
        {
          id: "gk-class7-indiangeography-011",
          question: {
            en: "Which is the southernmost point of India?",
            hi: "भारत का सबसे दक्षिणी बिंदु कौन-सा है?"
          },
          options: [
            { en: "Indira Point", hi: "इंदिरा पॉइंट" },
            { en: "Kanyakumari", hi: "कन्याकुमारी" },
            { en: "Rameswaram", hi: "रामेश्वरम" },
            { en: "Kochi", hi: "कोच्चि" }
          ],
          correctAnswer: { en: "Indira Point", hi: "इंदिरा पॉइंट" },
          explanation: {
            en: "Indira Point in Great Nicobar is India's southernmost point.",
            hi: "ग्रेट निकोबार का इंदिरा पॉइंट भारत का सबसे दक्षिणी बिंदु है।"
          }
        },
        {
          id: "gk-class7-indiangeography-012",
          question: {
            en: "Which is the southernmost point of the Indian mainland?",
            hi: "भारतीय मुख्य भूमि का सबसे दक्षिणी बिंदु कौन-सा है?"
          },
          options: [
            { en: "Kanyakumari", hi: "कन्याकुमारी" },
            { en: "Indira Point", hi: "इंदिरा पॉइंट" },
            { en: "Kochi", hi: "कोच्चि" },
            { en: "Puri", hi: "पुरी" }
          ],
          correctAnswer: { en: "Kanyakumari", hi: "कन्याकुमारी" },
          explanation: {
            en: "Kanyakumari in Tamil Nadu is the mainland's southern tip.",
            hi: "मुख्य भूमि का सबसे दक्षिणी बिंदु तमिलनाडु का कन्याकुमारी है।"
          }
        },
        {
          id: "gk-class7-indiangeography-013",
          question: {
            en: "Through roughly how many Indian states does the Tropic of Cancer pass?",
            hi: "कर्क रेखा भारत के लगभग कितने राज्यों से गुजरती है?"
          },
          options: [
            "8",
            "5",
            "10",
            "12"
          ],
          correctAnswer: "8",
          explanation: {
            en: "The Tropic of Cancer passes through eight Indian states.",
            hi: "कर्क रेखा भारत के आठ राज्यों से होकर गुजरती है।"
          }
        },
        {
          id: "gk-class7-indiangeography-014",
          question: {
            en: "Indian Standard Time is based on which meridian?",
            hi: "भारत का मानक समय किस देशांतर पर आधारित है?"
          },
          options: [
            { en: "82 degrees 30 minutes East", hi: "82°30' पूर्व" },
            { en: "0 degrees", hi: "0°" },
            { en: "90 degrees East", hi: "90° पूर्व" },
            { en: "75 degrees East", hi: "75° पूर्व" }
          ],
          correctAnswer: { en: "82 degrees 30 minutes East", hi: "82°30' पूर्व" },
          explanation: {
            en: "IST is based on 82°30'E, which passes near Prayagraj.",
            hi: "IST 82°30' पूर्वी देशांतर पर आधारित है, जो प्रयागराज के पास से गुजरता है।"
          }
        },
        {
          id: "gk-class7-indiangeography-015",
          question: {
            en: "From which direction does the summer monsoon reach India?",
            hi: "भारत में मानसून किस दिशा से आता है?"
          },
          options: [
            { en: "The south-west", hi: "दक्षिण-पश्चिम" },
            { en: "The north-east", hi: "उत्तर-पूर्व" },
            { en: "The north-west", hi: "उत्तर-पश्चिम" },
            { en: "The south-east", hi: "दक्षिण-पूर्व" }
          ],
          correctAnswer: { en: "The south-west", hi: "दक्षिण-पश्चिम" },
          explanation: {
            en: "The summer monsoon comes from the south-west.",
            hi: "ग्रीष्मकालीन मानसून दक्षिण-पश्चिम दिशा से आता है।"
          }
        },
        {
          id: "gk-class7-indiangeography-016",
          question: {
            en: "Which place in India receives the highest rainfall?",
            hi: "भारत में सर्वाधिक वर्षा वाला स्थान कौन-सा है?"
          },
          options: [
            { en: "Mawsynram", hi: "मॉसिनराम" },
            { en: "Jaisalmer", hi: "जैसलमेर" },
            { en: "Shimla", hi: "शिमला" },
            { en: "Nagpur", hi: "नागपुर" }
          ],
          correctAnswer: { en: "Mawsynram", hi: "मॉसिनराम" },
          explanation: {
            en: "Mawsynram in Meghalaya is among the wettest places on Earth.",
            hi: "मेघालय का मॉसिनराम विश्व के सर्वाधिक वर्षा वाले स्थानों में है।"
          }
        },
        {
          id: "gk-class7-indiangeography-017",
          question: {
            en: "Which is the largest delta in India?",
            hi: "भारत का सबसे बड़ा डेल्टा कौन-सा है?"
          },
          options: [
            { en: "The Sundarbans delta", hi: "सुंदरबन डेल्टा" },
            { en: "The Godavari delta", hi: "गोदावरी डेल्टा" },
            { en: "The Mahanadi delta", hi: "महानदी डेल्टा" },
            { en: "The Kaveri delta", hi: "कावेरी डेल्टा" }
          ],
          correctAnswer: { en: "The Sundarbans delta", hi: "सुंदरबन डेल्टा" },
          explanation: {
            en: "The Ganga-Brahmaputra Sundarbans is the world's largest delta.",
            hi: "गंगा-ब्रह्मपुत्र का सुंदरबन विश्व का सबसे बड़ा डेल्टा है।"
          }
        },
        {
          id: "gk-class7-indiangeography-018",
          question: {
            en: "Which is India's largest saltwater lake?",
            hi: "भारत की सबसे बड़ी खारे पानी की झील कौन-सी है?"
          },
          options: [
            { en: "Sambhar Lake", hi: "सांभर झील" },
            { en: "Wular Lake", hi: "वुलर झील" },
            { en: "Chilika Lake", hi: "चिल्का झील" },
            { en: "Dal Lake", hi: "डल झील" }
          ],
          correctAnswer: { en: "Sambhar Lake", hi: "सांभर झील" },
          explanation: {
            en: "Sambhar Lake in Rajasthan is India's largest inland salt lake.",
            hi: "राजस्थान की सांभर झील भारत की सबसे बड़ी अंतःस्थलीय खारी झील है।"
          }
        },
        {
          id: "gk-class7-indiangeography-019",
          question: {
            en: "Which is India's largest freshwater lake?",
            hi: "भारत की सबसे बड़ी मीठे पानी की झील कौन-सी है?"
          },
          options: [
            { en: "Wular Lake", hi: "वुलर झील" },
            { en: "Sambhar Lake", hi: "सांभर झील" },
            { en: "Loktak Lake", hi: "लोकटक झील" },
            { en: "Pulicat Lake", hi: "पुलिकट झील" }
          ],
          correctAnswer: { en: "Wular Lake", hi: "वुलर झील" },
          explanation: {
            en: "Wular Lake in Jammu and Kashmir is the largest freshwater lake.",
            hi: "जम्मू-कश्मीर की वुलर झील भारत की सबसे बड़ी मीठे पानी की झील है।"
          }
        },
        {
          id: "gk-class7-indiangeography-020",
          question: {
            en: "In which state is Chilika Lake?",
            hi: "चिल्का झील किस राज्य में है?"
          },
          options: [
            { en: "Odisha", hi: "ओडिशा" },
            { en: "Andhra Pradesh", hi: "आंध्र प्रदेश" },
            { en: "West Bengal", hi: "पश्चिम बंगाल" },
            { en: "Tamil Nadu", hi: "तमिलनाडु" }
          ],
          correctAnswer: { en: "Odisha", hi: "ओडिशा" },
          explanation: {
            en: "Chilika is a famous lagoon in Odisha.",
            hi: "चिल्का ओडिशा की प्रसिद्ध लैगून झील है।"
          }
        },
        {
          id: "gk-class7-indiangeography-021",
          question: {
            en: "Which is India's largest group of islands?",
            hi: "भारत का सबसे बड़ा द्वीप समूह कौन-सा है?"
          },
          options: [
            { en: "The Andaman and Nicobar Islands", hi: "अंडमान और निकोबार" },
            { en: "Lakshadweep", hi: "लक्षद्वीप" },
            { en: "Diu", hi: "दीव" },
            { en: "Majuli", hi: "माजुली" }
          ],
          correctAnswer: { en: "The Andaman and Nicobar Islands", hi: "अंडमान और निकोबार" },
          explanation: {
            en: "The Andaman and Nicobar Islands in the Bay of Bengal are the largest group.",
            hi: "बंगाल की खाड़ी में स्थित अंडमान-निकोबार सबसे बड़ा द्वीप समूह है।"
          }
        },
        {
          id: "gk-class7-indiangeography-022",
          question: {
            en: "In which sea are the Lakshadweep islands?",
            hi: "लक्षद्वीप किस सागर में स्थित है?"
          },
          options: [
            { en: "The Arabian Sea", hi: "अरब सागर" },
            { en: "The Bay of Bengal", hi: "बंगाल की खाड़ी" },
            { en: "The Indian Ocean proper", hi: "हिंद महासागर" },
            { en: "The Red Sea", hi: "लाल सागर" }
          ],
          correctAnswer: { en: "The Arabian Sea", hi: "अरब सागर" },
          explanation: {
            en: "Lakshadweep lies in the Arabian Sea.",
            hi: "लक्षद्वीप अरब सागर में स्थित है।"
          }
        },
        {
          id: "gk-class7-indiangeography-023",
          question: {
            en: "In which state is Majuli, India's largest river island?",
            hi: "भारत की सबसे बड़ी नदी द्वीप 'माजुली' किस राज्य में है?"
          },
          options: [
            { en: "Assam", hi: "असम" },
            { en: "Bihar", hi: "बिहार" },
            { en: "West Bengal", hi: "पश्चिम बंगाल" },
            { en: "Odisha", hi: "ओडिशा" }
          ],
          correctAnswer: { en: "Assam", hi: "असम" },
          explanation: {
            en: "Majuli lies in the Brahmaputra river in Assam.",
            hi: "ब्रह्मपुत्र नदी में स्थित माजुली असम में है।"
          }
        },
        {
          id: "gk-class7-indiangeography-024",
          question: {
            en: "The Palk Strait separates India from which country?",
            hi: "पाक जलडमरूमध्य भारत को किस देश से अलग करता है?"
          },
          options: [
            { en: "Sri Lanka", hi: "श्रीलंका" },
            { en: "The Maldives", hi: "मालदीव" },
            { en: "Myanmar", hi: "म्यांमार" },
            { en: "Indonesia", hi: "इंडोनेशिया" }
          ],
          correctAnswer: { en: "Sri Lanka", hi: "श्रीलंका" },
          explanation: {
            en: "The Palk Strait lies between India and Sri Lanka.",
            hi: "पाक जलडमरूमध्य भारत और श्रीलंका के बीच है।"
          }
        },
        {
          id: "gk-class7-indiangeography-025",
          question: {
            en: "With which country does India share its longest land border?",
            hi: "भारत की सबसे लंबी स्थल सीमा किस देश के साथ है?"
          },
          options: [
            { en: "Bangladesh", hi: "बांग्लादेश" },
            { en: "China", hi: "चीन" },
            { en: "Pakistan", hi: "पाकिस्तान" },
            { en: "Nepal", hi: "नेपाल" }
          ],
          correctAnswer: { en: "Bangladesh", hi: "बांग्लादेश" },
          explanation: {
            en: "India's longest land border is with Bangladesh.",
            hi: "भारत की सबसे लंबी स्थल सीमा बांग्लादेश के साथ है।"
          }
        },
        {
          id: "gk-class7-indiangeography-026",
          question: {
            en: "What is the boundary line between India and China called?",
            hi: "भारत और चीन के बीच की सीमा रेखा को क्या कहते हैं?"
          },
          options: [
            { en: "The McMahon Line", hi: "मैकमोहन रेखा" },
            { en: "The Radcliffe Line", hi: "रैडक्लिफ रेखा" },
            { en: "The Durand Line", hi: "डूरंड रेखा" },
            { en: "The Maginot Line", hi: "मैगिनो रेखा" }
          ],
          correctAnswer: { en: "The McMahon Line", hi: "मैकमोहन रेखा" },
          explanation: {
            en: "The India-China boundary is the McMahon Line.",
            hi: "भारत-चीन सीमा मैकमोहन रेखा कहलाती है।"
          }
        },
        {
          id: "gk-class7-indiangeography-027",
          question: {
            en: "Which line forms the boundary between India and Pakistan?",
            hi: "भारत और पाकिस्तान के बीच की सीमा रेखा कौन-सी है?"
          },
          options: [
            { en: "The Radcliffe Line", hi: "रैडक्लिफ रेखा" },
            { en: "The McMahon Line", hi: "मैकमोहन रेखा" },
            { en: "The Durand Line", hi: "डूरंड रेखा" },
            { en: "The Hindenburg Line", hi: "हिंडनबर्ग रेखा" }
          ],
          correctAnswer: { en: "The Radcliffe Line", hi: "रैडक्लिफ रेखा" },
          explanation: {
            en: "Drawn by Cyril Radcliffe in 1947, it divides the two countries.",
            hi: "1947 में सिरिल रैडक्लिफ द्वारा खींची गई यह रेखा दोनों देशों को बाँटती है।"
          }
        },
        {
          id: "gk-class7-indiangeography-028",
          question: {
            en: "Which Indian state produces the most jute?",
            hi: "भारत में सबसे अधिक जूट किस राज्य में उत्पादित होता है?"
          },
          options: [
            { en: "West Bengal", hi: "पश्चिम बंगाल" },
            { en: "Assam", hi: "असम" },
            { en: "Bihar", hi: "बिहार" },
            { en: "Odisha", hi: "ओडिशा" }
          ],
          correctAnswer: { en: "West Bengal", hi: "पश्चिम बंगाल" },
          explanation: {
            en: "West Bengal is India's largest jute producer.",
            hi: "पश्चिम बंगाल भारत का सबसे बड़ा जूट उत्पादक राज्य है।"
          }
        },
        {
          id: "gk-class7-indiangeography-029",
          question: {
            en: "Which state is a leading cotton producer in India?",
            hi: "भारत में सबसे अधिक कपास किस राज्य में होती है?"
          },
          options: [
            { en: "Gujarat", hi: "गुजरात" },
            { en: "Kerala", hi: "केरल" },
            { en: "Assam", hi: "असम" },
            { en: "Bihar", hi: "बिहार" }
          ],
          correctAnswer: { en: "Gujarat", hi: "गुजरात" },
          explanation: {
            en: "Gujarat is among India's leading cotton producers.",
            hi: "गुजरात भारत के अग्रणी कपास उत्पादक राज्यों में है।"
          }
        },
        {
          id: "gk-class7-indiangeography-030",
          question: {
            en: "Black soil is most suitable for which crop?",
            hi: "'काली मिट्टी' किस फसल के लिए सर्वाधिक उपयुक्त है?"
          },
          options: [
            { en: "Cotton", hi: "कपास" },
            { en: "Tea", hi: "चाय" },
            { en: "Rice", hi: "चावल" },
            { en: "Apple", hi: "सेब" }
          ],
          correctAnswer: { en: "Cotton", hi: "कपास" },
          explanation: {
            en: "Black soil is also called cotton soil.",
            hi: "काली मिट्टी को 'कपास की मिट्टी' भी कहा जाता है।"
          }
        },
        {
          id: "gk-class7-indiangeography-031",
          question: {
            en: "Which soil is most widespread in India?",
            hi: "भारत में सर्वाधिक मात्रा में पाई जाने वाली मिट्टी कौन-सी है?"
          },
          options: [
            { en: "Alluvial soil", hi: "जलोढ़ मिट्टी" },
            { en: "Red soil", hi: "लाल मिट्टी" },
            { en: "Black soil", hi: "काली मिट्टी" },
            { en: "Laterite soil", hi: "लैटेराइट मिट्टी" }
          ],
          correctAnswer: { en: "Alluvial soil", hi: "जलोढ़ मिट्टी" },
          explanation: {
            en: "Alluvial soil of the river plains covers the largest area.",
            hi: "नदी घाटियों की जलोढ़ मिट्टी भारत में सबसे अधिक क्षेत्र में फैली है।"
          }
        },
        {
          id: "gk-class7-indiangeography-032",
          question: {
            en: "The Thar Desert lies mainly in which state?",
            hi: "थार मरुस्थल मुख्यतः किस राज्य में है?"
          },
          options: [
            { en: "Rajasthan", hi: "राजस्थान" },
            { en: "Gujarat", hi: "गुजरात" },
            { en: "Haryana", hi: "हरियाणा" },
            { en: "Punjab", hi: "पंजाब" }
          ],
          correctAnswer: { en: "Rajasthan", hi: "राजस्थान" },
          explanation: {
            en: "Most of the Thar Desert is in Rajasthan.",
            hi: "थार मरुस्थल का अधिकांश भाग राजस्थान में है।"
          }
        },
        {
          id: "gk-class7-indiangeography-033",
          question: {
            en: "Which is India's largest coal-producing state?",
            hi: "भारत में सबसे बड़ा कोयला उत्पादक राज्य कौन-सा है?"
          },
          options: [
            { en: "Chhattisgarh", hi: "छत्तीसगढ़" },
            { en: "Kerala", hi: "केरल" },
            { en: "Punjab", hi: "पंजाब" },
            { en: "Goa", hi: "गोवा" }
          ],
          correctAnswer: { en: "Chhattisgarh", hi: "छत्तीसगढ़" },
          explanation: {
            en: "Chhattisgarh leads, followed by Jharkhand and Odisha.",
            hi: "छत्तीसगढ़, झारखंड और ओडिशा प्रमुख कोयला उत्पादक हैं; छत्तीसगढ़ अग्रणी है।"
          }
        },
        {
          id: "gk-class7-indiangeography-034",
          question: {
            en: "On which river is the Bhakra Nangal dam?",
            hi: "भाखड़ा नांगल बाँध किस नदी पर है?"
          },
          options: [
            { en: "The Sutlej", hi: "सतलुज" },
            { en: "The Ganga", hi: "गंगा" },
            { en: "The Narmada", hi: "नर्मदा" },
            { en: "The Krishna", hi: "कृष्णा" }
          ],
          correctAnswer: { en: "The Sutlej", hi: "सतलुज" },
          explanation: {
            en: "The Bhakra Nangal dam is on the Sutlej.",
            hi: "भाखड़ा नांगल बाँध सतलुज नदी पर बना है।"
          }
        },
        {
          id: "gk-class7-indiangeography-035",
          question: {
            en: "On which river is the Sardar Sarovar dam?",
            hi: "सरदार सरोवर बाँध किस नदी पर है?"
          },
          options: [
            { en: "The Narmada", hi: "नर्मदा" },
            { en: "The Tapi", hi: "तापी" },
            { en: "The Godavari", hi: "गोदावरी" },
            { en: "The Mahanadi", hi: "महानदी" }
          ],
          correctAnswer: { en: "The Narmada", hi: "नर्मदा" },
          explanation: {
            en: "The Sardar Sarovar dam is on the Narmada.",
            hi: "सरदार सरोवर बाँध नर्मदा नदी पर है।"
          }
        },
        {
          id: "gk-class7-indiangeography-036",
          question: {
            en: "On which river is the Hirakud dam built?",
            hi: "हीराकुंड बाँध किस नदी पर बना है?"
          },
          options: [
            { en: "The Mahanadi", hi: "महानदी" },
            { en: "The Godavari", hi: "गोदावरी" },
            { en: "The Kaveri", hi: "कावेरी" },
            { en: "The Son", hi: "सोन" }
          ],
          correctAnswer: { en: "The Mahanadi", hi: "महानदी" },
          explanation: {
            en: "The Hirakud dam in Odisha is on the Mahanadi.",
            hi: "ओडिशा का हीराकुंड बाँध महानदी पर है।"
          }
        },
        {
          id: "gk-class7-indiangeography-037",
          question: {
            en: "Which state is called the 'Sugar Bowl of India'?",
            hi: "भारत का 'चीनी का कटोरा' किस राज्य को कहा जाता है?"
          },
          options: [
            { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
            { en: "Punjab", hi: "पंजाब" },
            { en: "Kerala", hi: "केरल" },
            { en: "Assam", hi: "असम" }
          ],
          correctAnswer: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
          explanation: {
            en: "Uttar Pradesh leads in sugarcane and earns this name.",
            hi: "गन्ना उत्पादन में अग्रणी उत्तर प्रदेश को यह नाम मिला है।"
          }
        },
        {
          id: "gk-class7-indiangeography-038",
          question: {
            en: "Which region is called the 'Rice Bowl of India'?",
            hi: "भारत का 'धान का कटोरा' किस क्षेत्र को कहा जाता है?"
          },
          options: [
            { en: "The Krishna-Godavari delta", hi: "कृष्णा-गोदावरी डेल्टा" },
            { en: "The Thar Desert", hi: "थार मरुस्थल" },
            { en: "Ladakh", hi: "लद्दाख" },
            { en: "The Aravalli region", hi: "अरावली क्षेत्र" }
          ],
          correctAnswer: { en: "The Krishna-Godavari delta", hi: "कृष्णा-गोदावरी डेल्टा" },
          explanation: {
            en: "The Krishna-Godavari delta in Andhra Pradesh bears this name.",
            hi: "आंध्र प्रदेश के कृष्णा-गोदावरी डेल्टा को धान का कटोरा कहते हैं।"
          }
        },
        {
          id: "gk-class7-indiangeography-039",
          question: {
            en: "Which Indian state has the largest forest area?",
            hi: "भारत में सबसे अधिक वन क्षेत्र वाला राज्य कौन-सा है?"
          },
          options: [
            { en: "Madhya Pradesh", hi: "मध्य प्रदेश" },
            { en: "Punjab", hi: "पंजाब" },
            { en: "Haryana", hi: "हरियाणा" },
            { en: "Gujarat", hi: "गुजरात" }
          ],
          correctAnswer: { en: "Madhya Pradesh", hi: "मध्य प्रदेश" },
          explanation: {
            en: "Madhya Pradesh has the largest forest cover by area.",
            hi: "क्षेत्रफल की दृष्टि से मध्य प्रदेश में सबसे अधिक वन हैं।"
          }
        },
        {
          id: "gk-class7-indiangeography-040",
          question: {
            en: "Where are mangrove forests mainly found in India?",
            hi: "भारत में मैंग्रोव वन मुख्यतः कहाँ पाए जाते हैं?"
          },
          options: [
            { en: "The Sundarbans", hi: "सुंदरबन" },
            { en: "The Thar", hi: "थार" },
            { en: "Ladakh", hi: "लद्दाख" },
            { en: "The Aravalli", hi: "अरावली" }
          ],
          correctAnswer: { en: "The Sundarbans", hi: "सुंदरबन" },
          explanation: {
            en: "The Sundarbans in West Bengal have vast mangroves.",
            hi: "पश्चिम बंगाल के सुंदरबन में विशाल मैंग्रोव वन हैं।"
          }
        },
        {
          id: "gk-class7-indiangeography-041",
          question: {
            en: "The Nilgiri hills lie at the junction of which states?",
            hi: "नीलगिरि पहाड़ियाँ किन राज्यों की सीमा पर हैं?"
          },
          options: [
            { en: "Tamil Nadu, Kerala and Karnataka", hi: "तमिलनाडु, केरल और कर्नाटक" },
            { en: "Gujarat and Rajasthan", hi: "गुजरात और राजस्थान" },
            { en: "Bihar and Jharkhand", hi: "बिहार और झारखंड" },
            { en: "Assam and Meghalaya", hi: "असम और मेघालय" }
          ],
          correctAnswer: { en: "Tamil Nadu, Kerala and Karnataka", hi: "तमिलनाडु, केरल और कर्नाटक" },
          explanation: {
            en: "The Nilgiris sit where the three southern states meet.",
            hi: "नीलगिरि तीन दक्षिणी राज्यों के संगम पर स्थित है।"
          }
        },
        {
          id: "gk-class7-indiangeography-042",
          question: {
            en: "Which is regarded as India's highest waterfall?",
            hi: "भारत का सबसे ऊँचा जलप्रपात कौन-सा माना जाता है?"
          },
          options: [
            { en: "Kunchikal", hi: "कुंचिकल" },
            { en: "Jog", hi: "जोग" },
            { en: "Dudhsagar", hi: "दूधसागर" },
            { en: "Athirappilly", hi: "अथिरापल्ली" }
          ],
          correctAnswer: { en: "Kunchikal", hi: "कुंचिकल" },
          explanation: {
            en: "Kunchikal Falls in Karnataka is considered India's highest.",
            hi: "कर्नाटक का कुंचिकल जलप्रपात भारत का सबसे ऊँचा माना जाता है।"
          }
        },
        {
          id: "gk-class7-indiangeography-043",
          question: {
            en: "On which river are the Jog Falls?",
            hi: "जोग जलप्रपात किस नदी पर है?"
          },
          options: [
            { en: "The Sharavathi", hi: "शरावती" },
            { en: "The Kaveri", hi: "कावेरी" },
            { en: "The Krishna", hi: "कृष्णा" },
            { en: "The Godavari", hi: "गोदावरी" }
          ],
          correctAnswer: { en: "The Sharavathi", hi: "शरावती" },
          explanation: {
            en: "Jog Falls in Karnataka is on the Sharavathi river.",
            hi: "कर्नाटक का जोग जलप्रपात शरावती नदी पर है।"
          }
        },
        {
          id: "gk-class7-indiangeography-044",
          question: {
            en: "Where is India's cold desert located?",
            hi: "भारत में शीत मरुस्थल कहाँ है?"
          },
          options: [
            { en: "Ladakh", hi: "लद्दाख" },
            { en: "Rajasthan", hi: "राजस्थान" },
            { en: "Gujarat", hi: "गुजरात" },
            { en: "Odisha", hi: "ओडिशा" }
          ],
          correctAnswer: { en: "Ladakh", hi: "लद्दाख" },
          explanation: {
            en: "Ladakh is India's cold desert region.",
            hi: "लद्दाख भारत का शीत मरुस्थल क्षेत्र है।"
          }
        },
        {
          id: "gk-class7-indiangeography-045",
          question: {
            en: "Which is India's largest wheat-producing state?",
            hi: "भारत का सबसे बड़ा गेहूँ उत्पादक राज्य कौन-सा है?"
          },
          options: [
            { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
            { en: "Kerala", hi: "केरल" },
            { en: "Tamil Nadu", hi: "तमिलनाडु" },
            { en: "Odisha", hi: "ओडिशा" }
          ],
          correctAnswer: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
          explanation: {
            en: "Uttar Pradesh leads in wheat production.",
            hi: "उत्तर प्रदेश गेहूँ उत्पादन में अग्रणी है।"
          }
        },
        {
          id: "gk-class7-indiangeography-046",
          question: {
            en: "Which is among India's top rice-producing states?",
            hi: "भारत में सबसे अधिक चावल उत्पादन वाले राज्यों में कौन है?"
          },
          options: [
            { en: "West Bengal", hi: "पश्चिम बंगाल" },
            { en: "Rajasthan", hi: "राजस्थान" },
            { en: "Himachal Pradesh", hi: "हिमाचल प्रदेश" },
            { en: "Goa", hi: "गोवा" }
          ],
          correctAnswer: { en: "West Bengal", hi: "पश्चिम बंगाल" },
          explanation: {
            en: "West Bengal is a leading rice producer in India.",
            hi: "पश्चिम बंगाल भारत में चावल उत्पादन में अग्रणी है।"
          }
        },
        {
          id: "gk-class7-indiangeography-047",
          question: {
            en: "Which state leads coffee production in India?",
            hi: "भारत में कॉफी उत्पादन में अग्रणी राज्य कौन-सा है?"
          },
          options: [
            { en: "Karnataka", hi: "कर्नाटक" },
            { en: "Punjab", hi: "पंजाब" },
            { en: "Haryana", hi: "हरियाणा" },
            { en: "Bihar", hi: "बिहार" }
          ],
          correctAnswer: { en: "Karnataka", hi: "कर्नाटक" },
          explanation: {
            en: "Karnataka is India's largest coffee producer.",
            hi: "कर्नाटक भारत का सबसे बड़ा कॉफी उत्पादक राज्य है।"
          }
        },
        {
          id: "gk-class7-indiangeography-048",
          question: {
            en: "How many time zones does India officially use?",
            hi: "भारत में कितने भौगोलिक समय क्षेत्र हैं?"
          },
          options: [
            "1",
            "2",
            "3",
            "4"
          ],
          correctAnswer: "1",
          explanation: {
            en: "The whole of India follows a single standard time, IST.",
            hi: "पूरे भारत में एक ही मानक समय (IST) लागू है।"
          }
        },
        {
          id: "gk-class7-indiangeography-049",
          question: {
            en: "The Deccan Plateau lies between which two ranges?",
            hi: "डेक्कन का पठार किन दो पर्वत श्रेणियों के बीच है?"
          },
          options: [
            { en: "The Western and Eastern Ghats", hi: "पश्चिमी घाट और पूर्वी घाट" },
            { en: "The Himalayas and Aravalli", hi: "हिमालय और अरावली" },
            { en: "The Vindhyas and Himalayas", hi: "विंध्य और हिमालय" },
            { en: "The Shivalik and Satpura", hi: "शिवालिक और सतपुड़ा" }
          ],
          correctAnswer: { en: "The Western and Eastern Ghats", hi: "पश्चिमी घाट और पूर्वी घाट" },
          explanation: {
            en: "The Deccan Plateau spreads between the Western and Eastern Ghats.",
            hi: "दक्कन का पठार पश्चिमी और पूर्वी घाट के बीच फैला है।"
          }
        },
        {
          id: "gk-class7-indiangeography-050",
          question: {
            en: "What are the hot summer winds of northern India called?",
            hi: "भारत में गर्म हवाओं को क्या कहा जाता है?"
          },
          options: [
            { en: "Loo", hi: "लू" },
            { en: "Monsoon", hi: "मानसून" },
            { en: "Cyclone", hi: "चक्रवात" },
            { en: "Westerlies", hi: "पछुआ" }
          ],
          correctAnswer: { en: "Loo", hi: "लू" },
          explanation: {
            en: "The hot dry summer winds of North India are called the loo.",
            hi: "उत्तर भारत में ग्रीष्म ऋतु की गर्म शुष्क हवाएँ 'लू' कहलाती हैं।"
          }
        }
          ]
        },
        {
          id: "world-geography",
          name: {
            en: "World Geography",
            hi: "विश्व भूगोल"
          },
          questions: [
        {
          id: "gk-class7-worldgeography-001",
          question: {
            en: "How many continents are there on Earth?",
            hi: "पृथ्वी पर कुल कितने महाद्वीप हैं?"
          },
          options: [
            "7",
            "5",
            "6",
            "8"
          ],
          correctAnswer: "7",
          explanation: {
            en: "Asia, Africa, North America, South America, Antarctica, Europe and Australia.",
            hi: "एशिया, अफ्रीका, उत्तरी अमेरिका, दक्षिणी अमेरिका, अंटार्कटिका, यूरोप और ऑस्ट्रेलिया।"
          }
        },
        {
          id: "gk-class7-worldgeography-002",
          question: {
            en: "How many oceans are there on Earth?",
            hi: "पृथ्वी पर कुल कितने महासागर हैं?"
          },
          options: [
            "5",
            "4",
            "6",
            "3"
          ],
          correctAnswer: "5",
          explanation: {
            en: "The Pacific, Atlantic, Indian, Southern and Arctic oceans.",
            hi: "प्रशांत, अटलांटिक, हिंद, दक्षिणी और आर्कटिक — पाँच महासागर।"
          }
        },
        {
          id: "gk-class7-worldgeography-003",
          question: {
            en: "Which is the deepest oceanic trench in the world?",
            hi: "विश्व का सबसे गहरा महासागरीय गर्त कौन-सा है?"
          },
          options: [
            { en: "The Mariana Trench", hi: "मारियाना गर्त" },
            { en: "The Java Trench", hi: "जावा गर्त" },
            { en: "The Puerto Rico Trench", hi: "प्यूर्टो रिको गर्त" },
            { en: "The Sunda Trench", hi: "सुंडा गर्त" }
          ],
          correctAnswer: { en: "The Mariana Trench", hi: "मारियाना गर्त" },
          explanation: {
            en: "The Mariana Trench in the Pacific is the deepest.",
            hi: "प्रशांत महासागर का मारियाना गर्त सबसे गहरा है।"
          }
        },
        {
          id: "gk-class7-worldgeography-004",
          question: {
            en: "Which is the longest mountain range in the world (above sea level)?",
            hi: "विश्व की सबसे लंबी पर्वत श्रृंखला कौन-सी है?"
          },
          options: [
            { en: "The Andes", hi: "एंडीज" },
            { en: "The Himalayas", hi: "हिमालय" },
            { en: "The Rockies", hi: "रॉकीज" },
            { en: "The Alps", hi: "आल्प्स" }
          ],
          correctAnswer: { en: "The Andes", hi: "एंडीज" },
          explanation: {
            en: "The Andes in South America is the longest range.",
            hi: "दक्षिण अमेरिका की एंडीज सबसे लंबी पर्वत श्रृंखला है।"
          }
        },
        {
          id: "gk-class7-worldgeography-005",
          question: {
            en: "Which river carries the largest volume of water in the world?",
            hi: "विश्व की सबसे बड़ी नदी (जल प्रवाह में) कौन-सी है?"
          },
          options: [
            { en: "The Amazon", hi: "अमेजन" },
            { en: "The Nile", hi: "नील" },
            { en: "The Ganga", hi: "गंगा" },
            { en: "The Mississippi", hi: "मिसिसिपी" }
          ],
          correctAnswer: { en: "The Amazon", hi: "अमेजन" },
          explanation: {
            en: "The Amazon carries the greatest volume of water.",
            hi: "अमेजन नदी जल प्रवाह की दृष्टि से सबसे बड़ी है।"
          }
        },
        {
          id: "gk-class7-worldgeography-006",
          question: {
            en: "The Amazon rainforest lies mainly in which country?",
            hi: "अमेजन वर्षावन मुख्यतः किस देश में है?"
          },
          options: [
            { en: "Brazil", hi: "ब्राजील" },
            { en: "Peru", hi: "पेरू" },
            { en: "Colombia", hi: "कोलंबिया" },
            { en: "Venezuela", hi: "वेनेजुएला" }
          ],
          correctAnswer: { en: "Brazil", hi: "ब्राजील" },
          explanation: {
            en: "Most of the Amazon rainforest is in Brazil.",
            hi: "अमेजन वर्षावन का अधिकांश भाग ब्राजील में है।"
          }
        },
        {
          id: "gk-class7-worldgeography-007",
          question: {
            en: "What is the Amazon rainforest often called?",
            hi: "अमेजन वर्षावन को क्या कहा जाता है?"
          },
          options: [
            { en: "The lungs of the Earth", hi: "पृथ्वी का फेफड़ा" },
            { en: "The roof of the world", hi: "पृथ्वी की छत" },
            { en: "The heart of the Earth", hi: "पृथ्वी का हृदय" },
            { en: "The desert of the Earth", hi: "पृथ्वी का रेगिस्तान" }
          ],
          correctAnswer: { en: "The lungs of the Earth", hi: "पृथ्वी का फेफड़ा" },
          explanation: {
            en: "It is called this because it releases so much oxygen.",
            hi: "अत्यधिक ऑक्सीजन देने के कारण इसे पृथ्वी का फेफड़ा कहते हैं।"
          }
        },
        {
          id: "gk-class7-worldgeography-008",
          question: {
            en: "Which region is called the 'Roof of the World'?",
            hi: "'विश्व की छत' किसे कहा जाता है?"
          },
          options: [
            { en: "The Pamir Plateau", hi: "पामीर का पठार" },
            { en: "The Sahara", hi: "सहारा" },
            { en: "Siberia", hi: "साइबेरिया" },
            { en: "The Amazon basin", hi: "अमेजन बेसिन" }
          ],
          correctAnswer: { en: "The Pamir Plateau", hi: "पामीर का पठार" },
          explanation: {
            en: "The Pamir Plateau in Central Asia bears this name.",
            hi: "मध्य एशिया के पामीर पठार को विश्व की छत कहा जाता है।"
          }
        },
        {
          id: "gk-class7-worldgeography-009",
          question: {
            en: "Which is the largest lake in the world by area?",
            hi: "विश्व की सबसे बड़ी झील (क्षेत्रफल में) कौन-सी है?"
          },
          options: [
            { en: "The Caspian Sea", hi: "कैस्पियन सागर" },
            { en: "Lake Superior", hi: "सुपीरियर झील" },
            { en: "Lake Victoria", hi: "विक्टोरिया झील" },
            { en: "Lake Baikal", hi: "बैकाल झील" }
          ],
          correctAnswer: { en: "The Caspian Sea", hi: "कैस्पियन सागर" },
          explanation: {
            en: "The Caspian Sea is the world's largest lake.",
            hi: "कैस्पियन सागर विश्व की सबसे बड़ी झील है।"
          }
        },
        {
          id: "gk-class7-worldgeography-010",
          question: {
            en: "Which is the deepest lake in the world?",
            hi: "विश्व की सबसे गहरी झील कौन-सी है?"
          },
          options: [
            { en: "Lake Baikal", hi: "बैकाल झील" },
            { en: "The Caspian Sea", hi: "कैस्पियन सागर" },
            { en: "Lake Superior", hi: "सुपीरियर झील" },
            { en: "Lake Titicaca", hi: "टिटिकाका" }
          ],
          correctAnswer: { en: "Lake Baikal", hi: "बैकाल झील" },
          explanation: {
            en: "Lake Baikal in Russia is the deepest lake.",
            hi: "रूस की बैकाल झील विश्व की सबसे गहरी झील है।"
          }
        },
        {
          id: "gk-class7-worldgeography-011",
          question: {
            en: "What is special about the Dead Sea?",
            hi: "मृत सागर की क्या विशेषता है?"
          },
          options: [
            { en: "It is so salty that people float easily", hi: "अत्यधिक खारा होने से लोग तैरते रहते हैं" },
            { en: "It has the most fish", hi: "वहाँ सबसे अधिक मछलियाँ हैं" },
            { en: "It is the deepest sea", hi: "वह सबसे गहरा सागर है" },
            { en: "It is a freshwater body", hi: "वह मीठे पानी का है" }
          ],
          correctAnswer: { en: "It is so salty that people float easily", hi: "अत्यधिक खारा होने से लोग तैरते रहते हैं" },
          explanation: {
            en: "Its extreme salinity keeps people afloat.",
            hi: "अत्यधिक लवणता के कारण मृत सागर में व्यक्ति डूबता नहीं।"
          }
        },
        {
          id: "gk-class7-worldgeography-012",
          question: {
            en: "The Suez Canal connects which two seas?",
            hi: "स्वेज नहर किन दो सागरों को जोड़ती है?"
          },
          options: [
            { en: "The Mediterranean and the Red Sea", hi: "भूमध्य सागर और लाल सागर" },
            { en: "The Atlantic and Pacific", hi: "अटलांटिक और प्रशांत" },
            { en: "The Black and Caspian seas", hi: "काला सागर और कैस्पियन" },
            { en: "The Arabian Sea and Bay of Bengal", hi: "अरब सागर और बंगाल की खाड़ी" }
          ],
          correctAnswer: { en: "The Mediterranean and the Red Sea", hi: "भूमध्य सागर और लाल सागर" },
          explanation: {
            en: "In Egypt it links the Mediterranean with the Red Sea.",
            hi: "स्वेज नहर मिस्र में भूमध्य सागर को लाल सागर से जोड़ती है।"
          }
        },
        {
          id: "gk-class7-worldgeography-013",
          question: {
            en: "The Panama Canal connects which two oceans?",
            hi: "पनामा नहर किन दो महासागरों को जोड़ती है?"
          },
          options: [
            { en: "The Atlantic and the Pacific", hi: "अटलांटिक और प्रशांत" },
            { en: "The Indian and Pacific", hi: "हिंद और प्रशांत" },
            { en: "The Arctic and Atlantic", hi: "आर्कटिक और अटलांटिक" },
            { en: "The Indian and Atlantic", hi: "हिंद और अटलांटिक" }
          ],
          correctAnswer: { en: "The Atlantic and the Pacific", hi: "अटलांटिक और प्रशांत" },
          explanation: {
            en: "The Panama Canal links the Atlantic and Pacific oceans.",
            hi: "पनामा नहर अटलांटिक और प्रशांत महासागर को जोड़ती है।"
          }
        },
        {
          id: "gk-class7-worldgeography-014",
          question: {
            en: "Which is the highest waterfall in the world?",
            hi: "विश्व का सबसे ऊँचा जलप्रपात कौन-सा है?"
          },
          options: [
            { en: "Angel Falls", hi: "एंजेल जलप्रपात" },
            { en: "Niagara Falls", hi: "नियाग्रा" },
            { en: "Victoria Falls", hi: "विक्टोरिया" },
            { en: "Jog Falls", hi: "जोग" }
          ],
          correctAnswer: { en: "Angel Falls", hi: "एंजेल जलप्रपात" },
          explanation: {
            en: "Angel Falls in Venezuela is the world's highest.",
            hi: "वेनेजुएला का एंजेल जलप्रपात विश्व का सबसे ऊँचा है।"
          }
        },
        {
          id: "gk-class7-worldgeography-015",
          question: {
            en: "Niagara Falls lies on the border of which two countries?",
            hi: "नियाग्रा जलप्रपात किन दो देशों की सीमा पर है?"
          },
          options: [
            { en: "The USA and Canada", hi: "अमेरिका और कनाडा" },
            { en: "Brazil and Argentina", hi: "ब्राजील और अर्जेंटीना" },
            { en: "Zambia and Zimbabwe", hi: "जाम्बिया और जिम्बाब्वे" },
            { en: "France and Spain", hi: "फ्रांस और स्पेन" }
          ],
          correctAnswer: { en: "The USA and Canada", hi: "अमेरिका और कनाडा" },
          explanation: {
            en: "Niagara Falls is on the USA-Canada border.",
            hi: "नियाग्रा जलप्रपात अमेरिका-कनाडा सीमा पर है।"
          }
        },
        {
          id: "gk-class7-worldgeography-016",
          question: {
            en: "Which is regarded as the driest desert in the world?",
            hi: "विश्व का सबसे शुष्क मरुस्थल कौन-सा माना जाता है?"
          },
          options: [
            { en: "The Atacama", hi: "अटाकामा" },
            { en: "The Sahara", hi: "सहारा" },
            { en: "The Gobi", hi: "गोबी" },
            { en: "The Thar", hi: "थार" }
          ],
          correctAnswer: { en: "The Atacama", hi: "अटाकामा" },
          explanation: {
            en: "The Atacama in Chile is considered the driest place.",
            hi: "चिली का अटाकामा मरुस्थल विश्व का सबसे शुष्क स्थान माना जाता है।"
          }
        },
        {
          id: "gk-class7-worldgeography-017",
          question: {
            en: "The Gobi Desert spreads across which countries?",
            hi: "गोबी मरुस्थल किन देशों में फैला है?"
          },
          options: [
            { en: "China and Mongolia", hi: "चीन और मंगोलिया" },
            { en: "India and Pakistan", hi: "भारत और पाकिस्तान" },
            { en: "Egypt and Libya", hi: "मिस्र और लीबिया" },
            { en: "The USA and Mexico", hi: "अमेरिका और मेक्सिको" }
          ],
          correctAnswer: { en: "China and Mongolia", hi: "चीन और मंगोलिया" },
          explanation: {
            en: "The Gobi lies across China and Mongolia.",
            hi: "गोबी मरुस्थल चीन और मंगोलिया में फैला है।"
          }
        },
        {
          id: "gk-class7-worldgeography-018",
          question: {
            en: "Through which country does the Equator pass?",
            hi: "भूमध्य रेखा किस देश से होकर गुजरती है?"
          },
          options: [
            { en: "Kenya", hi: "केन्या" },
            { en: "India", hi: "भारत" },
            { en: "China", hi: "चीन" },
            { en: "Egypt", hi: "मिस्र" }
          ],
          correctAnswer: { en: "Kenya", hi: "केन्या" },
          explanation: {
            en: "The Equator crosses Kenya, Ecuador, Brazil and others.",
            hi: "भूमध्य रेखा केन्या, इक्वाडोर, ब्राजील जैसे देशों से गुजरती है।"
          }
        },
        {
          id: "gk-class7-worldgeography-019",
          question: {
            en: "What are day and night like at the Equator?",
            hi: "भूमध्य रेखा पर दिन और रात की अवधि कैसी होती है?"
          },
          options: [
            { en: "Nearly equal all year", hi: "लगभग बराबर" },
            { en: "Days are very long", hi: "दिन बहुत लंबा" },
            { en: "Nights are very long", hi: "रात बहुत लंबी" },
            { en: "Six months of daylight", hi: "छह महीने दिन" }
          ],
          correctAnswer: { en: "Nearly equal all year", hi: "लगभग बराबर" },
          explanation: {
            en: "At the Equator day and night are about 12 hours each all year.",
            hi: "भूमध्य रेखा पर वर्ष भर दिन-रात लगभग 12-12 घंटे के होते हैं।"
          }
        },
        {
          id: "gk-class7-worldgeography-020",
          question: {
            en: "The Prime Meridian (0° longitude) passes through which place?",
            hi: "प्रधान याम्योत्तर (0° देशांतर) किस स्थान से गुजरती है?"
          },
          options: [
            { en: "Greenwich", hi: "ग्रीनविच" },
            { en: "Paris", hi: "पेरिस" },
            { en: "New York", hi: "न्यूयॉर्क" },
            { en: "Tokyo", hi: "टोक्यो" }
          ],
          correctAnswer: { en: "Greenwich", hi: "ग्रीनविच" },
          explanation: {
            en: "The Prime Meridian passes through Greenwich in London.",
            hi: "प्रधान याम्योत्तर लंदन के ग्रीनविच से गुजरती है।"
          }
        },
        {
          id: "gk-class7-worldgeography-021",
          question: {
            en: "The Equator divides the Earth into which two halves?",
            hi: "पृथ्वी को कितने अक्षांश समांतर रेखाओं में मुख्य रूप से बाँटा गया है?"
          },
          options: [
            { en: "Northern and Southern hemispheres", hi: "उत्तरी और दक्षिणी गोलार्ध" },
            { en: "Eastern and Western hemispheres", hi: "पूर्वी और पश्चिमी गोलार्ध" },
            { en: "Upper and lower parts", hi: "ऊपरी और निचला भाग" },
            { en: "Hot and cold parts", hi: "गर्म और ठंडा भाग" }
          ],
          correctAnswer: { en: "Northern and Southern hemispheres", hi: "उत्तरी और दक्षिणी गोलार्ध" },
          explanation: {
            en: "The Equator splits Earth into Northern and Southern hemispheres.",
            hi: "भूमध्य रेखा पृथ्वी को उत्तरी और दक्षिणी गोलार्ध में बाँटती है।"
          }
        },
        {
          id: "gk-class7-worldgeography-022",
          question: {
            en: "At which latitude is the Tropic of Cancer?",
            hi: "कर्क रेखा किस अक्षांश पर है?"
          },
          options: [
            { en: "23½ degrees North", hi: "23½° उत्तर" },
            { en: "23½ degrees South", hi: "23½° दक्षिण" },
            { en: "66½ degrees North", hi: "66½° उत्तर" },
            { en: "0 degrees", hi: "0°" }
          ],
          correctAnswer: { en: "23½ degrees North", hi: "23½° उत्तर" },
          explanation: {
            en: "The Tropic of Cancer lies at 23½° North.",
            hi: "कर्क रेखा 23½° उत्तरी अक्षांश पर है।"
          }
        },
        {
          id: "gk-class7-worldgeography-023",
          question: {
            en: "At which latitude is the Tropic of Capricorn?",
            hi: "मकर रेखा किस अक्षांश पर है?"
          },
          options: [
            { en: "23½ degrees South", hi: "23½° दक्षिण" },
            { en: "23½ degrees North", hi: "23½° उत्तर" },
            { en: "66½ degrees South", hi: "66½° दक्षिण" },
            { en: "90 degrees South", hi: "90° दक्षिण" }
          ],
          correctAnswer: { en: "23½ degrees South", hi: "23½° दक्षिण" },
          explanation: {
            en: "The Tropic of Capricorn lies at 23½° South.",
            hi: "मकर रेखा 23½° दक्षिणी अक्षांश पर है।"
          }
        },
        {
          id: "gk-class7-worldgeography-024",
          question: {
            en: "Which is the largest island in the world?",
            hi: "विश्व का सबसे बड़ा द्वीप कौन-सा है?"
          },
          options: [
            { en: "Greenland", hi: "ग्रीनलैंड" },
            { en: "Madagascar", hi: "मेडागास्कर" },
            { en: "Borneo", hi: "बोर्नियो" },
            { en: "New Guinea", hi: "न्यू गिनी" }
          ],
          correctAnswer: { en: "Greenland", hi: "ग्रीनलैंड" },
          explanation: {
            en: "Greenland is the world's largest island.",
            hi: "ग्रीनलैंड विश्व का सबसे बड़ा द्वीप है।"
          }
        },
        {
          id: "gk-class7-worldgeography-025",
          question: {
            en: "Which is the largest peninsula in the world?",
            hi: "विश्व का सबसे बड़ा प्रायद्वीप कौन-सा है?"
          },
          options: [
            { en: "The Arabian Peninsula", hi: "अरब प्रायद्वीप" },
            { en: "The Indian Peninsula", hi: "भारतीय प्रायद्वीप" },
            { en: "The Iberian Peninsula", hi: "इबेरियन प्रायद्वीप" },
            { en: "The Scandinavian Peninsula", hi: "स्कैंडिनेवियाई प्रायद्वीप" }
          ],
          correctAnswer: { en: "The Arabian Peninsula", hi: "अरब प्रायद्वीप" },
          explanation: {
            en: "The Arabian Peninsula is the world's largest.",
            hi: "अरब प्रायद्वीप विश्व का सबसे बड़ा प्रायद्वीप है।"
          }
        },
        {
          id: "gk-class7-worldgeography-026",
          question: {
            en: "The 'Ring of Fire' of volcanoes surrounds which ocean?",
            hi: "ज्वालामुखी की 'अग्नि वलय' किस महासागर के चारों ओर है?"
          },
          options: [
            { en: "The Pacific Ocean", hi: "प्रशांत महासागर" },
            { en: "The Atlantic", hi: "अटलांटिक महासागर" },
            { en: "The Indian Ocean", hi: "हिंद महासागर" },
            { en: "The Arctic", hi: "आर्कटिक महासागर" }
          ],
          correctAnswer: { en: "The Pacific Ocean", hi: "प्रशांत महासागर" },
          explanation: {
            en: "A belt of active volcanoes rings the Pacific Ocean.",
            hi: "प्रशांत महासागर के चारों ओर सक्रिय ज्वालामुखियों की पेटी है।"
          }
        },
        {
          id: "gk-class7-worldgeography-027",
          question: {
            en: "On which scale is earthquake magnitude measured?",
            hi: "भूकंप की तीव्रता किस पैमाने पर मापी जाती है?"
          },
          options: [
            { en: "The Richter scale", hi: "रिक्टर पैमाना" },
            { en: "The Celsius scale", hi: "सेल्सियस पैमाना" },
            { en: "The Beaufort scale", hi: "ब्यूफोर्ट पैमाना" },
            { en: "The pH scale", hi: "pH पैमाना" }
          ],
          correctAnswer: { en: "The Richter scale", hi: "रिक्टर पैमाना" },
          explanation: {
            en: "Earthquake magnitude is measured on the Richter scale.",
            hi: "भूकंप की तीव्रता रिक्टर पैमाने पर मापी जाती है।"
          }
        },
        {
          id: "gk-class7-worldgeography-028",
          question: {
            en: "From which language does the word 'tsunami' come?",
            hi: "'सुनामी' किस भाषा का शब्द है?"
          },
          options: [
            { en: "Japanese", hi: "जापानी" },
            { en: "Chinese", hi: "चीनी" },
            { en: "Greek", hi: "ग्रीक" },
            { en: "Latin", hi: "लैटिन" }
          ],
          correctAnswer: { en: "Japanese", hi: "जापानी" },
          explanation: {
            en: "'Tsunami' is Japanese for harbour wave.",
            hi: "'सुनामी' जापानी शब्द है, जिसका अर्थ बंदरगाह की लहर है।"
          }
        },
        {
          id: "gk-class7-worldgeography-029",
          question: {
            en: "Which is the largest coral reef system in the world?",
            hi: "विश्व का सबसे बड़ा प्रवाल भित्ति तंत्र कौन-सा है?"
          },
          options: [
            { en: "The Great Barrier Reef", hi: "ग्रेट बैरियर रीफ" },
            { en: "The Maldives reef", hi: "मालदीव रीफ" },
            { en: "The Belize reef", hi: "बेलीज रीफ" },
            { en: "The Red Sea reef", hi: "लाल सागर रीफ" }
          ],
          correctAnswer: { en: "The Great Barrier Reef", hi: "ग्रेट बैरियर रीफ" },
          explanation: {
            en: "Australia's Great Barrier Reef is the largest.",
            hi: "ऑस्ट्रेलिया की ग्रेट बैरियर रीफ सबसे बड़ी प्रवाल भित्ति है।"
          }
        },
        {
          id: "gk-class7-worldgeography-030",
          question: {
            en: "On which continent is the coldest place on Earth?",
            hi: "विश्व का सबसे ठंडा स्थान किस महाद्वीप में है?"
          },
          options: [
            { en: "Antarctica", hi: "अंटार्कटिका" },
            { en: "Asia", hi: "एशिया" },
            { en: "Europe", hi: "यूरोप" },
            { en: "North America", hi: "उत्तरी अमेरिका" }
          ],
          correctAnswer: { en: "Antarctica", hi: "अंटार्कटिका" },
          explanation: {
            en: "Antarctica is the coldest continent.",
            hi: "अंटार्कटिका पृथ्वी का सबसे ठंडा महाद्वीप है।"
          }
        },
        {
          id: "gk-class7-worldgeography-031",
          question: {
            en: "On which continent is the Sahara Desert?",
            hi: "सहारा मरुस्थल किस महाद्वीप में है?"
          },
          options: [
            { en: "Africa", hi: "अफ्रीका" },
            { en: "Asia", hi: "एशिया" },
            { en: "Australia", hi: "ऑस्ट्रेलिया" },
            { en: "South America", hi: "दक्षिण अमेरिका" }
          ],
          correctAnswer: { en: "Africa", hi: "अफ्रीका" },
          explanation: {
            en: "The Sahara spreads across North Africa.",
            hi: "सहारा उत्तरी अफ्रीका में फैला है।"
          }
        },
        {
          id: "gk-class7-worldgeography-032",
          question: {
            en: "On which continent does the Nile flow?",
            hi: "नील नदी किस महाद्वीप में बहती है?"
          },
          options: [
            { en: "Africa", hi: "अफ्रीका" },
            { en: "Asia", hi: "एशिया" },
            { en: "Europe", hi: "यूरोप" },
            { en: "South America", hi: "दक्षिण अमेरिका" }
          ],
          correctAnswer: { en: "Africa", hi: "अफ्रीका" },
          explanation: {
            en: "The Nile flows through Africa into the Mediterranean.",
            hi: "नील नदी अफ्रीका में बहती है और भूमध्य सागर में गिरती है।"
          }
        },
        {
          id: "gk-class7-worldgeography-033",
          question: {
            en: "In which country is Mount Kilimanjaro?",
            hi: "माउंट किलिमंजारो किस देश में है?"
          },
          options: [
            { en: "Tanzania", hi: "तंजानिया" },
            { en: "Kenya", hi: "केन्या" },
            { en: "Nigeria", hi: "नाइजीरिया" },
            { en: "Egypt", hi: "मिस्र" }
          ],
          correctAnswer: { en: "Tanzania", hi: "तंजानिया" },
          explanation: {
            en: "Africa's highest peak, Kilimanjaro, is in Tanzania.",
            hi: "अफ्रीका की सबसे ऊँची चोटी किलिमंजारो तंजानिया में है।"
          }
        },
        {
          id: "gk-class7-worldgeography-034",
          question: {
            en: "Mount Fuji is a famous mountain of which country?",
            hi: "माउंट फूजी किस देश का प्रसिद्ध पर्वत है?"
          },
          options: [
            { en: "Japan", hi: "जापान" },
            { en: "China", hi: "चीन" },
            { en: "Korea", hi: "कोरिया" },
            { en: "Nepal", hi: "नेपाल" }
          ],
          correctAnswer: { en: "Japan", hi: "जापान" },
          explanation: {
            en: "Mount Fuji is Japan's famous volcanic mountain.",
            hi: "माउंट फूजी जापान का प्रसिद्ध ज्वालामुखी पर्वत है।"
          }
        },
        {
          id: "gk-class7-worldgeography-035",
          question: {
            en: "On which continent are the Alps?",
            hi: "आल्प्स पर्वत किस महाद्वीप में है?"
          },
          options: [
            { en: "Europe", hi: "यूरोप" },
            { en: "Asia", hi: "एशिया" },
            { en: "Africa", hi: "अफ्रीका" },
            { en: "North America", hi: "उत्तरी अमेरिका" }
          ],
          correctAnswer: { en: "Europe", hi: "यूरोप" },
          explanation: {
            en: "The Alps are in Europe.",
            hi: "आल्प्स पर्वत यूरोप में है।"
          }
        },
        {
          id: "gk-class7-worldgeography-036",
          question: {
            en: "On which continent are the Rocky Mountains?",
            hi: "रॉकी पर्वत किस महाद्वीप में है?"
          },
          options: [
            { en: "North America", hi: "उत्तरी अमेरिका" },
            { en: "South America", hi: "दक्षिण अमेरिका" },
            { en: "Europe", hi: "यूरोप" },
            { en: "Asia", hi: "एशिया" }
          ],
          correctAnswer: { en: "North America", hi: "उत्तरी अमेरिका" },
          explanation: {
            en: "The Rockies run through North America.",
            hi: "रॉकी पर्वत उत्तरी अमेरिका में फैला है।"
          }
        },
        {
          id: "gk-class7-worldgeography-037",
          question: {
            en: "Which is the largest plateau in the world?",
            hi: "विश्व का सबसे बड़ा पठार कौन-सा है?"
          },
          options: [
            { en: "The Tibetan Plateau", hi: "तिब्बत का पठार" },
            { en: "The Deccan Plateau", hi: "दक्कन का पठार" },
            { en: "The Colorado Plateau", hi: "कोलोराडो पठार" },
            { en: "The Arabian Plateau", hi: "अरब पठार" }
          ],
          correctAnswer: { en: "The Tibetan Plateau", hi: "तिब्बत का पठार" },
          explanation: {
            en: "The Tibetan Plateau is the largest and highest.",
            hi: "तिब्बत का पठार विश्व का सबसे बड़ा और ऊँचा पठार है।"
          }
        },
        {
          id: "gk-class7-worldgeography-038",
          question: {
            en: "The Mediterranean Sea lies between which continents?",
            hi: "'भूमध्य सागर' किन महाद्वीपों के बीच है?"
          },
          options: [
            { en: "Europe, Africa and Asia", hi: "यूरोप, अफ्रीका और एशिया" },
            { en: "America and Europe", hi: "अमेरिका और यूरोप" },
            { en: "Asia and Australia", hi: "एशिया और ऑस्ट्रेलिया" },
            { en: "Africa and America", hi: "अफ्रीका और अमेरिका" }
          ],
          correctAnswer: { en: "Europe, Africa and Asia", hi: "यूरोप, अफ्रीका और एशिया" },
          explanation: {
            en: "The Mediterranean is surrounded by three continents.",
            hi: "भूमध्य सागर तीन महाद्वीपों से घिरा है।"
          }
        },
        {
          id: "gk-class7-worldgeography-039",
          question: {
            en: "The world's largest country lies mainly on which continent?",
            hi: "विश्व का सबसे बड़ा देश किस महाद्वीप में मुख्यतः है?"
          },
          options: [
            { en: "Asia", hi: "एशिया" },
            { en: "Europe", hi: "यूरोप" },
            { en: "Africa", hi: "अफ्रीका" },
            { en: "America", hi: "अमेरिका" }
          ],
          correctAnswer: { en: "Asia", hi: "एशिया" },
          explanation: {
            en: "Most of Russia lies in Asia though it extends into Europe.",
            hi: "रूस का अधिकांश भाग एशिया में है, यद्यपि वह यूरोप तक फैला है।"
          }
        },
        {
          id: "gk-class7-worldgeography-040",
          question: {
            en: "Which country spans the most time zones?",
            hi: "किस देश से होकर सबसे अधिक समय क्षेत्र गुजरते हैं?"
          },
          options: [
            { en: "Russia", hi: "रूस" },
            { en: "India", hi: "भारत" },
            { en: "China", hi: "चीन" },
            { en: "Australia", hi: "ऑस्ट्रेलिया" }
          ],
          correctAnswer: { en: "Russia", hi: "रूस" },
          explanation: {
            en: "Russia spreads across many time zones.",
            hi: "रूस अनेक समय क्षेत्रों में फैला है।"
          }
        },
        {
          id: "gk-class7-worldgeography-041",
          question: {
            en: "The world's longest continuous railway line is in which country?",
            hi: "विश्व का सबसे लंबा रेल मार्ग किस देश में है?"
          },
          options: [
            { en: "Russia", hi: "रूस" },
            { en: "China", hi: "चीन" },
            { en: "India", hi: "भारत" },
            { en: "The USA", hi: "अमेरिका" }
          ],
          correctAnswer: { en: "Russia", hi: "रूस" },
          explanation: {
            en: "Russia's Trans-Siberian Railway is the longest.",
            hi: "रूस का ट्रांस-साइबेरियन रेल मार्ग विश्व का सबसे लंबा है।"
          }
        },
        {
          id: "gk-class7-worldgeography-042",
          question: {
            en: "In which layer of the atmosphere does weather occur?",
            hi: "वायुमंडल की कौन-सी परत में मौसम की घटनाएँ होती हैं?"
          },
          options: [
            { en: "The troposphere", hi: "क्षोभमंडल" },
            { en: "The stratosphere", hi: "समतापमंडल" },
            { en: "The mesosphere", hi: "मध्यमंडल" },
            { en: "The exosphere", hi: "बहिर्मंडल" }
          ],
          correctAnswer: { en: "The troposphere", hi: "क्षोभमंडल" },
          explanation: {
            en: "Clouds, rain and storms all occur in the troposphere.",
            hi: "क्षोभमंडल में बादल, वर्षा और आँधी जैसी घटनाएँ होती हैं।"
          }
        },
        {
          id: "gk-class7-worldgeography-043",
          question: {
            en: "In which atmospheric layer is the ozone layer?",
            hi: "ओजोन परत वायुमंडल की किस परत में है?"
          },
          options: [
            { en: "The stratosphere", hi: "समतापमंडल" },
            { en: "The troposphere", hi: "क्षोभमंडल" },
            { en: "The ionosphere", hi: "आयनमंडल" },
            { en: "The exosphere", hi: "बहिर्मंडल" }
          ],
          correctAnswer: { en: "The stratosphere", hi: "समतापमंडल" },
          explanation: {
            en: "The ozone layer lies in the stratosphere.",
            hi: "ओजोन परत समतापमंडल में पाई जाती है।"
          }
        },
        {
          id: "gk-class7-worldgeography-044",
          question: {
            en: "About what fraction of Earth's surface is covered by water?",
            hi: "पृथ्वी की सतह का लगभग कितना भाग जल से ढका है?"
          },
          options: [
            { en: "About 71%", hi: "लगभग 71%" },
            { en: "About 29%", hi: "लगभग 29%" },
            { en: "About 50%", hi: "लगभग 50%" },
            { en: "About 90%", hi: "लगभग 90%" }
          ],
          correctAnswer: { en: "About 71%", hi: "लगभग 71%" },
          explanation: {
            en: "About 71% of Earth's surface is water.",
            hi: "पृथ्वी की सतह का लगभग 71% भाग जल से ढका है।"
          }
        },
        {
          id: "gk-class7-worldgeography-045",
          question: {
            en: "What is the outermost solid layer of the Earth called?",
            hi: "पृथ्वी की सबसे बाहरी ठोस परत को क्या कहते हैं?"
          },
          options: [
            { en: "The crust", hi: "भूपर्पटी (क्रस्ट)" },
            { en: "The mantle", hi: "मैंटल" },
            { en: "The outer core", hi: "बाह्य क्रोड" },
            { en: "The inner core", hi: "आंतरिक क्रोड" }
          ],
          correctAnswer: { en: "The crust", hi: "भूपर्पटी (क्रस्ट)" },
          explanation: {
            en: "The Earth's outermost solid layer is the crust.",
            hi: "पृथ्वी की सबसे ऊपरी ठोस परत भूपर्पटी कहलाती है।"
          }
        },
        {
          id: "gk-class7-worldgeography-046",
          question: {
            en: "Which country is called the 'Playground of Europe'?",
            hi: "किस देश को 'यूरोप का खेल का मैदान' कहा जाता है?"
          },
          options: [
            { en: "Switzerland", hi: "स्विट्जरलैंड" },
            { en: "France", hi: "फ्रांस" },
            { en: "Italy", hi: "इटली" },
            { en: "Spain", hi: "स्पेन" }
          ],
          correctAnswer: { en: "Switzerland", hi: "स्विट्जरलैंड" },
          explanation: {
            en: "Its mountains and tourism give Switzerland this name.",
            hi: "पर्वतों और पर्यटन के कारण स्विट्जरलैंड को यह नाम मिला।"
          }
        },
        {
          id: "gk-class7-worldgeography-047",
          question: {
            en: "Which city is called the 'Eternal City'?",
            hi: "किस शहर को 'शाश्वत नगर' कहा जाता है?"
          },
          options: [
            { en: "Rome", hi: "रोम" },
            { en: "Athens", hi: "एथेंस" },
            { en: "Paris", hi: "पेरिस" },
            { en: "Cairo", hi: "काहिरा" }
          ],
          correctAnswer: { en: "Rome", hi: "रोम" },
          explanation: {
            en: "Rome, Italy's capital, is called the Eternal City.",
            hi: "इटली की राजधानी रोम को शाश्वत नगर कहा जाता है।"
          }
        },
        {
          id: "gk-class7-worldgeography-048",
          question: {
            en: "Which empire was historically called the 'Sick Man of Europe'?",
            hi: "किस देश को 'यूरोप का बीमार आदमी' ऐतिहासिक रूप से कहा जाता था?"
          },
          options: [
            { en: "The Ottoman Empire in Turkey", hi: "ऑटोमन साम्राज्य (तुर्की)" },
            { en: "Russia", hi: "रूस" },
            { en: "Spain", hi: "स्पेन" },
            { en: "Portugal", hi: "पुर्तगाल" }
          ],
          correctAnswer: { en: "The Ottoman Empire in Turkey", hi: "ऑटोमन साम्राज्य (तुर्की)" },
          explanation: {
            en: "The declining Ottoman Empire earned this name in the 19th century.",
            hi: "19वीं सदी में कमजोर पड़ते ऑटोमन साम्राज्य को यह नाम मिला था।"
          }
        },
        {
          id: "gk-class7-worldgeography-049",
          question: {
            en: "The busiest ocean trade routes are in which ocean?",
            hi: "विश्व का सबसे व्यस्त महासागरीय व्यापार मार्ग किस महासागर में है?"
          },
          options: [
            { en: "The Atlantic Ocean", hi: "अटलांटिक महासागर" },
            { en: "The Arctic", hi: "आर्कटिक महासागर" },
            { en: "The Southern Ocean", hi: "दक्षिणी महासागर" },
            { en: "The Dead Sea", hi: "मृत सागर" }
          ],
          correctAnswer: { en: "The Atlantic Ocean", hi: "अटलांटिक महासागर" },
          explanation: {
            en: "The North Atlantic routes are among the world's busiest.",
            hi: "उत्तरी अटलांटिक मार्ग विश्व के सबसे व्यस्त समुद्री मार्गों में है।"
          }
        },
        {
          id: "gk-class7-worldgeography-050",
          question: {
            en: "Which continent has no hot desert?",
            hi: "किस महाद्वीप में कोई मरुस्थल नहीं है?"
          },
          options: [
            { en: "Europe", hi: "यूरोप" },
            { en: "Asia", hi: "एशिया" },
            { en: "Africa", hi: "अफ्रीका" },
            { en: "Australia", hi: "ऑस्ट्रेलिया" }
          ],
          correctAnswer: { en: "Europe", hi: "यूरोप" },
          explanation: {
            en: "Europe is the only continent without a large hot desert.",
            hi: "यूरोप एकमात्र महाद्वीप है जहाँ कोई बड़ा उष्ण मरुस्थल नहीं है।"
          }
        }
          ]
        },
        {
          id: "science-nature",
          name: {
            en: "Science & Nature",
            hi: "विज्ञान एवं प्रकृति"
          },
          questions: [
        {
          id: "gk-class7-sciencenature-001",
          question: {
            en: "What is the smallest unit of matter that keeps its chemical properties called?",
            hi: "पदार्थ की सबसे छोटी इकाई जो रासायनिक गुण बनाए रखती है, क्या कहलाती है?"
          },
          options: [
            { en: "An atom", hi: "परमाणु" },
            { en: "A molecule", hi: "अणु" },
            { en: "A cell", hi: "कोशिका" },
            { en: "An element", hi: "तत्व" }
          ],
          correctAnswer: { en: "An atom", hi: "परमाणु" },
          explanation: {
            en: "An atom is the smallest unit of an element.",
            hi: "परमाणु किसी तत्व की सबसे छोटी इकाई है।"
          }
        },
        {
          id: "gk-class7-sciencenature-002",
          question: {
            en: "What is the chemical formula of water?",
            hi: "जल का रासायनिक सूत्र क्या है?"
          },
          options: [
            "H2O",
            "CO2",
            "NaCl",
            "O2"
          ],
          correctAnswer: "H2O",
          explanation: {
            en: "A water molecule has two hydrogen atoms and one oxygen atom.",
            hi: "जल के एक अणु में दो हाइड्रोजन और एक ऑक्सीजन परमाणु होते हैं।"
          }
        },
        {
          id: "gk-class7-sciencenature-003",
          question: {
            en: "What is the food-making process in plants called?",
            hi: "पौधों में भोजन बनाने की प्रक्रिया क्या कहलाती है?"
          },
          options: [
            { en: "Photosynthesis", hi: "प्रकाश संश्लेषण" },
            { en: "Respiration", hi: "श्वसन" },
            { en: "Transpiration", hi: "वाष्पोत्सर्जन" },
            { en: "Germination", hi: "अंकुरण" }
          ],
          correctAnswer: { en: "Photosynthesis", hi: "प्रकाश संश्लेषण" },
          explanation: {
            en: "Plants make food by photosynthesis using sunlight.",
            hi: "पौधे सूर्य के प्रकाश में प्रकाश संश्लेषण द्वारा भोजन बनाते हैं।"
          }
        },
        {
          id: "gk-class7-sciencenature-004",
          question: {
            en: "Which pigment is essential for photosynthesis?",
            hi: "प्रकाश संश्लेषण में कौन-सा वर्णक आवश्यक होता है?"
          },
          options: [
            { en: "Chlorophyll", hi: "क्लोरोफिल" },
            { en: "Haemoglobin", hi: "हीमोग्लोबिन" },
            { en: "Melanin", hi: "मेलानिन" },
            { en: "Insulin", hi: "इंसुलिन" }
          ],
          correctAnswer: { en: "Chlorophyll", hi: "क्लोरोफिल" },
          explanation: {
            en: "Chlorophyll, the green pigment in leaves, absorbs sunlight.",
            hi: "पत्तियों का हरा वर्णक क्लोरोफिल सूर्य का प्रकाश ग्रहण करता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-005",
          question: {
            en: "What is the main function of a plant's roots?",
            hi: "पौधे की जड़ का मुख्य कार्य क्या है?"
          },
          options: [
            { en: "Absorbing water and minerals and anchoring the plant", hi: "जल और खनिज सोखना तथा पौधे को थामना" },
            { en: "Making food", hi: "भोजन बनाना" },
            { en: "Growing flowers", hi: "फूल उगाना" },
            { en: "Scattering seeds", hi: "बीज बिखेरना" }
          ],
          correctAnswer: { en: "Absorbing water and minerals and anchoring the plant", hi: "जल और खनिज सोखना तथा पौधे को थामना" },
          explanation: {
            en: "Roots draw water and minerals and hold the plant firm.",
            hi: "जड़ें मिट्टी से जल-खनिज लेती हैं और पौधे को स्थिर रखती हैं।"
          }
        },
        {
          id: "gk-class7-sciencenature-006",
          question: {
            en: "Through which pores do leaves exchange gases?",
            hi: "पत्तियों में गैसों का आदान-प्रदान किन छिद्रों से होता है?"
          },
          options: [
            { en: "Stomata", hi: "रंध्र (स्टोमेटा)" },
            { en: "Root hairs", hi: "जड़ रोम" },
            { en: "Veins", hi: "शिराएँ" },
            { en: "Buds", hi: "कलिकाएँ" }
          ],
          correctAnswer: { en: "Stomata", hi: "रंध्र (स्टोमेटा)" },
          explanation: {
            en: "Tiny stomata on the leaf surface allow gases to pass.",
            hi: "पत्तियों की सतह पर बने सूक्ष्म रंध्रों से गैसें आती-जाती हैं।"
          }
        },
        {
          id: "gk-class7-sciencenature-007",
          question: {
            en: "What is the loss of water vapour from plants called?",
            hi: "पौधों में जल के वाष्प बनकर उड़ने की क्रिया क्या कहलाती है?"
          },
          options: [
            { en: "Transpiration", hi: "वाष्पोत्सर्जन" },
            { en: "Photosynthesis", hi: "प्रकाश संश्लेषण" },
            { en: "Condensation", hi: "संघनन" },
            { en: "Absorption", hi: "अवशोषण" }
          ],
          correctAnswer: { en: "Transpiration", hi: "वाष्पोत्सर्जन" },
          explanation: {
            en: "Water escaping from leaves as vapour is transpiration.",
            hi: "पत्तियों से जल वाष्प के रूप में निकलने की क्रिया वाष्पोत्सर्जन है।"
          }
        },
        {
          id: "gk-class7-sciencenature-008",
          question: {
            en: "What gives human blood its red colour?",
            hi: "मानव शरीर में रक्त का लाल रंग किसके कारण होता है?"
          },
          options: [
            { en: "Haemoglobin", hi: "हीमोग्लोबिन" },
            { en: "Chlorophyll", hi: "क्लोरोफिल" },
            { en: "Plasma", hi: "प्लाज्मा" },
            { en: "Insulin", hi: "इंसुलिन" }
          ],
          correctAnswer: { en: "Haemoglobin", hi: "हीमोग्लोबिन" },
          explanation: {
            en: "Haemoglobin in red blood cells makes blood red.",
            hi: "लाल रक्त कणिकाओं में उपस्थित हीमोग्लोबिन रक्त को लाल बनाता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-009",
          question: {
            en: "How many chambers does the human heart have?",
            hi: "मानव हृदय में कितने कक्ष होते हैं?"
          },
          options: [
            "4",
            "2",
            "3",
            "6"
          ],
          correctAnswer: "4",
          explanation: {
            en: "It has two atria and two ventricles, four in all.",
            hi: "मानव हृदय में दो अलिंद और दो निलय, कुल चार कक्ष होते हैं।"
          }
        },
        {
          id: "gk-class7-sciencenature-010",
          question: {
            en: "Where does the exchange of oxygen and carbon dioxide happen in the body?",
            hi: "शरीर में ऑक्सीजन और कार्बन डाइऑक्साइड का आदान-प्रदान कहाँ होता है?"
          },
          options: [
            { en: "In the lungs", hi: "फेफड़ों में" },
            { en: "In the liver", hi: "यकृत में" },
            { en: "In the stomach", hi: "आमाशय में" },
            { en: "In the kidneys", hi: "गुर्दों में" }
          ],
          correctAnswer: { en: "In the lungs", hi: "फेफड़ों में" },
          explanation: {
            en: "Gas exchange takes place in the air sacs of the lungs.",
            hi: "फेफड़ों की वायुकोष्ठिकाओं में गैसों का आदान-प्रदान होता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-011",
          question: {
            en: "Where does digestion begin in the human body?",
            hi: "पाचन क्रिया की शुरुआत शरीर के किस भाग से होती है?"
          },
          options: [
            { en: "In the mouth", hi: "मुँह से" },
            { en: "In the stomach", hi: "आमाशय से" },
            { en: "In the small intestine", hi: "छोटी आँत से" },
            { en: "In the liver", hi: "यकृत से" }
          ],
          correctAnswer: { en: "In the mouth", hi: "मुँह से" },
          explanation: {
            en: "Saliva in the mouth starts breaking down starch.",
            hi: "मुँह में लार भोजन के स्टार्च को पचाना आरंभ कर देती है।"
          }
        },
        {
          id: "gk-class7-sciencenature-012",
          question: {
            en: "Which is the largest internal organ of the human body?",
            hi: "शरीर का सबसे बड़ा आंतरिक अंग कौन-सा है?"
          },
          options: [
            { en: "The liver", hi: "यकृत" },
            { en: "The heart", hi: "हृदय" },
            { en: "The lung", hi: "फेफड़ा" },
            { en: "The kidney", hi: "गुर्दा" }
          ],
          correctAnswer: { en: "The liver", hi: "यकृत" },
          explanation: {
            en: "The liver is the largest internal organ.",
            hi: "यकृत शरीर का सबसे बड़ा आंतरिक अंग है।"
          }
        },
        {
          id: "gk-class7-sciencenature-013",
          question: {
            en: "What is the main function of the kidneys?",
            hi: "गुर्दे का मुख्य कार्य क्या है?"
          },
          options: [
            { en: "Filtering blood to form urine", hi: "रक्त छानकर मूत्र बनाना" },
            { en: "Digesting food", hi: "भोजन पचाना" },
            { en: "Taking in oxygen", hi: "ऑक्सीजन लेना" },
            { en: "Pumping blood", hi: "रक्त पंप करना" }
          ],
          correctAnswer: { en: "Filtering blood to form urine", hi: "रक्त छानकर मूत्र बनाना" },
          explanation: {
            en: "Kidneys filter waste from blood and produce urine.",
            hi: "गुर्दे रक्त से अपशिष्ट छानकर मूत्र बनाते हैं।"
          }
        },
        {
          id: "gk-class7-sciencenature-014",
          question: {
            en: "Which is the longest bone in the human body?",
            hi: "मानव शरीर की सबसे लंबी हड्डी कौन-सी है?"
          },
          options: [
            { en: "The femur or thigh bone", hi: "फीमर (जाँघ की हड्डी)" },
            { en: "The humerus", hi: "ह्यूमरस" },
            { en: "The tibia", hi: "टिबिया" },
            { en: "The backbone", hi: "रीढ़ की हड्डी" }
          ],
          correctAnswer: { en: "The femur or thigh bone", hi: "फीमर (जाँघ की हड्डी)" },
          explanation: {
            en: "The thigh bone, the femur, is the longest.",
            hi: "जाँघ की हड्डी फीमर शरीर की सबसे लंबी हड्डी है।"
          }
        },
        {
          id: "gk-class7-sciencenature-015",
          question: {
            en: "What is the hard outer covering of a tooth called?",
            hi: "दाँतों की ऊपरी कठोर परत को क्या कहते हैं?"
          },
          options: [
            { en: "Enamel", hi: "इनैमल" },
            { en: "Dentine", hi: "डेंटिन" },
            { en: "Pulp", hi: "पल्प" },
            { en: "Root", hi: "जड़" }
          ],
          correctAnswer: { en: "Enamel", hi: "इनैमल" },
          explanation: {
            en: "Enamel is the hardest substance in the body.",
            hi: "इनैमल शरीर का सबसे कठोर पदार्थ है।"
          }
        },
        {
          id: "gk-class7-sciencenature-016",
          question: {
            en: "Through which medium can sound not travel?",
            hi: "ध्वनि किस माध्यम में नहीं चल सकती?"
          },
          options: [
            { en: "A vacuum", hi: "निर्वात" },
            { en: "Solids", hi: "ठोस" },
            { en: "Liquids", hi: "द्रव" },
            { en: "Gases", hi: "गैस" }
          ],
          correctAnswer: { en: "A vacuum", hi: "निर्वात" },
          explanation: {
            en: "Sound needs a medium and cannot travel in a vacuum.",
            hi: "ध्वनि को चलने के लिए माध्यम चाहिए, निर्वात में वह नहीं चलती।"
          }
        },
        {
          id: "gk-class7-sciencenature-017",
          question: {
            en: "About how far does light travel in one second?",
            hi: "प्रकाश एक सेकंड में लगभग कितनी दूरी तय करता है?"
          },
          options: [
            { en: "About 300000 kilometres", hi: "लगभग 3 लाख किलोमीटर" },
            { en: "About 3000 kilometres", hi: "लगभग 3 हजार किलोमीटर" },
            { en: "About 300000 metres", hi: "लगभग 3 लाख मीटर" },
            { en: "About 30 kilometres", hi: "लगभग 30 किलोमीटर" }
          ],
          correctAnswer: { en: "About 300000 kilometres", hi: "लगभग 3 लाख किलोमीटर" },
          explanation: {
            en: "Light travels at about 300000 km per second in vacuum.",
            hi: "निर्वात में प्रकाश की चाल लगभग 3 लाख किमी प्रति सेकंड है।"
          }
        },
        {
          id: "gk-class7-sciencenature-018",
          question: {
            en: "Which phenomenon causes a rainbow?",
            hi: "इंद्रधनुष किस परिघटना के कारण बनता है?"
          },
          options: [
            { en: "Dispersion of light", hi: "प्रकाश का वर्ण-विक्षेपण" },
            { en: "Reflection of sound", hi: "ध्वनि का परावर्तन" },
            { en: "Conduction of heat", hi: "ऊष्मा का चालन" },
            { en: "Magnetic attraction", hi: "चुंबकीय आकर्षण" }
          ],
          correctAnswer: { en: "Dispersion of light", hi: "प्रकाश का वर्ण-विक्षेपण" },
          explanation: {
            en: "Raindrops split sunlight into seven colours.",
            hi: "वर्षा की बूँदों से सूर्य का प्रकाश सात रंगों में बँट जाता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-019",
          question: {
            en: "What kind of image is formed by a plane mirror?",
            hi: "समतल दर्पण में बना प्रतिबिंब कैसा होता है?"
          },
          options: [
            { en: "Virtual and erect", hi: "आभासी और सीधा" },
            { en: "Real and inverted", hi: "वास्तविक और उल्टा" },
            { en: "Real and erect", hi: "वास्तविक और सीधा" },
            { en: "Virtual and inverted", hi: "आभासी और उल्टा" }
          ],
          correctAnswer: { en: "Virtual and erect", hi: "आभासी और सीधा" },
          explanation: {
            en: "A plane mirror always forms a virtual, erect, same-sized image.",
            hi: "समतल दर्पण सदैव आभासी, सीधा और बराबर आकार का प्रतिबिंब बनाता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-020",
          question: {
            en: "Which lens is used as a magnifying glass?",
            hi: "आवर्धक लेंस के रूप में कौन-सा लेंस प्रयोग होता है?"
          },
          options: [
            { en: "A convex lens", hi: "उत्तल लेंस" },
            { en: "A concave lens", hi: "अवतल लेंस" },
            { en: "Plane glass", hi: "समतल काँच" },
            { en: "A cylindrical mirror", hi: "बेलनाकार दर्पण" }
          ],
          correctAnswer: { en: "A convex lens", hi: "उत्तल लेंस" },
          explanation: {
            en: "A convex lens makes objects look larger.",
            hi: "उत्तल लेंस वस्तुओं को बड़ा दिखाता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-021",
          question: {
            en: "How many poles does a magnet have?",
            hi: "चुंबक के कितने ध्रुव होते हैं?"
          },
          options: [
            "2",
            "1",
            "3",
            "4"
          ],
          correctAnswer: "2",
          explanation: {
            en: "Every magnet has a north and a south pole.",
            hi: "हर चुंबक में उत्तरी और दक्षिणी दो ध्रुव होते हैं।"
          }
        },
        {
          id: "gk-class7-sciencenature-022",
          question: {
            en: "What do like poles of magnets do?",
            hi: "समान ध्रुव आपस में क्या करते हैं?"
          },
          options: [
            { en: "They repel each other", hi: "एक-दूसरे को प्रतिकर्षित करते हैं" },
            { en: "They attract each other", hi: "एक-दूसरे को आकर्षित करते हैं" },
            { en: "They do nothing", hi: "कुछ नहीं करते" },
            { en: "They melt", hi: "पिघल जाते हैं" }
          ],
          correctAnswer: { en: "They repel each other", hi: "एक-दूसरे को प्रतिकर्षित करते हैं" },
          explanation: {
            en: "Like poles repel; unlike poles attract.",
            hi: "समान ध्रुव प्रतिकर्षित और असमान ध्रुव आकर्षित करते हैं।"
          }
        },
        {
          id: "gk-class7-sciencenature-023",
          question: {
            en: "In which direction does a freely suspended magnetic needle rest?",
            hi: "स्वतंत्र रूप से लटकी चुंबकीय सुई किस दिशा में ठहरती है?"
          },
          options: [
            { en: "North-south", hi: "उत्तर-दक्षिण" },
            { en: "East-west", hi: "पूर्व-पश्चिम" },
            { en: "Any direction", hi: "किसी भी दिशा में" },
            { en: "Up-down", hi: "ऊपर-नीचे" }
          ],
          correctAnswer: { en: "North-south", hi: "उत्तर-दक्षिण" },
          explanation: {
            en: "Earth's magnetic field aligns it north-south.",
            hi: "पृथ्वी के चुंबकीय क्षेत्र के कारण सुई उत्तर-दक्षिण दिशा में ठहरती है।"
          }
        },
        {
          id: "gk-class7-sciencenature-024",
          question: {
            en: "By which method does heat mainly travel through solids?",
            hi: "ऊष्मा का संचरण ठोस में मुख्यतः किस विधि से होता है?"
          },
          options: [
            { en: "Conduction", hi: "चालन" },
            { en: "Convection", hi: "संवहन" },
            { en: "Radiation", hi: "विकिरण" },
            { en: "Evaporation", hi: "वाष्पन" }
          ],
          correctAnswer: { en: "Conduction", hi: "चालन" },
          explanation: {
            en: "In solids heat passes from particle to particle by conduction.",
            hi: "ठोस में ऊष्मा चालन द्वारा एक कण से दूसरे कण तक जाती है।"
          }
        },
        {
          id: "gk-class7-sciencenature-025",
          question: {
            en: "By which method does the Sun's heat reach the Earth?",
            hi: "सूर्य से पृथ्वी तक ऊष्मा किस विधि से पहुँचती है?"
          },
          options: [
            { en: "Radiation", hi: "विकिरण" },
            { en: "Conduction", hi: "चालन" },
            { en: "Convection", hi: "संवहन" },
            { en: "Evaporation", hi: "वाष्पन" }
          ],
          correctAnswer: { en: "Radiation", hi: "विकिरण" },
          explanation: {
            en: "Only radiation can carry heat through the vacuum of space.",
            hi: "निर्वात में ऊष्मा केवल विकिरण द्वारा चल सकती है।"
          }
        },
        {
          id: "gk-class7-sciencenature-026",
          question: {
            en: "What is the boiling point of water at normal pressure?",
            hi: "जल का क्वथनांक सामान्य दाब पर कितना होता है?"
          },
          options: [
            "100°C",
            "0°C",
            "50°C",
            "212°C"
          ],
          correctAnswer: "100°C",
          explanation: {
            en: "Water boils at 100 degrees Celsius at normal pressure.",
            hi: "सामान्य वायुदाब पर जल 100 डिग्री सेल्सियस पर उबलता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-027",
          question: {
            en: "What are the three common states of matter?",
            hi: "पदार्थ की तीन सामान्य अवस्थाएँ कौन-सी हैं?"
          },
          options: [
            { en: "Solid, liquid and gas", hi: "ठोस, द्रव, गैस" },
            { en: "Hard, soft and runny", hi: "कठोर, मुलायम, तरल" },
            { en: "Hot, cold and normal", hi: "गर्म, ठंडा, सामान्य" },
            { en: "Heavy, light and medium", hi: "भारी, हल्का, मध्यम" }
          ],
          correctAnswer: { en: "Solid, liquid and gas", hi: "ठोस, द्रव, गैस" },
          explanation: {
            en: "Matter is commonly found as solid, liquid or gas.",
            hi: "पदार्थ सामान्यतः ठोस, द्रव और गैस अवस्था में पाया जाता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-028",
          question: {
            en: "What kind of change is ice melting into water?",
            hi: "बर्फ का पानी में बदलना किस प्रकार का परिवर्तन है?"
          },
          options: [
            { en: "A physical change", hi: "भौतिक परिवर्तन" },
            { en: "A chemical change", hi: "रासायनिक परिवर्तन" },
            { en: "A permanent change", hi: "स्थायी परिवर्तन" },
            { en: "A biological change", hi: "जैविक परिवर्तन" }
          ],
          correctAnswer: { en: "A physical change", hi: "भौतिक परिवर्तन" },
          explanation: {
            en: "Only the state changes; no new substance forms.",
            hi: "इसमें केवल अवस्था बदलती है, नया पदार्थ नहीं बनता।"
          }
        },
        {
          id: "gk-class7-sciencenature-029",
          question: {
            en: "What kind of change is the rusting of iron?",
            hi: "लोहे में जंग लगना किस प्रकार का परिवर्तन है?"
          },
          options: [
            { en: "A chemical change", hi: "रासायनिक परिवर्तन" },
            { en: "A physical change", hi: "भौतिक परिवर्तन" },
            { en: "A reversible change", hi: "उत्क्रमणीय परिवर्तन" },
            { en: "A temporary change", hi: "अस्थायी परिवर्तन" }
          ],
          correctAnswer: { en: "A chemical change", hi: "रासायनिक परिवर्तन" },
          explanation: {
            en: "Rust is a new substance, so it is a chemical change.",
            hi: "जंग एक नया पदार्थ है, अतः यह रासायनिक परिवर्तन है।"
          }
        },
        {
          id: "gk-class7-sciencenature-030",
          question: {
            en: "What do acids taste like?",
            hi: "अम्ल का स्वाद कैसा होता है?"
          },
          options: [
            { en: "Sour", hi: "खट्टा" },
            { en: "Sweet", hi: "मीठा" },
            { en: "Bitter", hi: "कड़वा" },
            { en: "Salty", hi: "नमकीन" }
          ],
          correctAnswer: { en: "Sour", hi: "खट्टा" },
          explanation: {
            en: "Acidic things like lemon and tamarind taste sour.",
            hi: "नींबू और इमली जैसे अम्लीय पदार्थ खट्टे होते हैं।"
          }
        },
        {
          id: "gk-class7-sciencenature-031",
          question: {
            en: "What turns blue litmus paper red?",
            hi: "नीले लिटमस पत्र को लाल कौन करता है?"
          },
          options: [
            { en: "An acid", hi: "अम्ल" },
            { en: "A base", hi: "क्षार" },
            { en: "Water", hi: "जल" },
            { en: "Oil", hi: "तेल" }
          ],
          correctAnswer: { en: "An acid", hi: "अम्ल" },
          explanation: {
            en: "Acids turn blue litmus red.",
            hi: "अम्ल नीले लिटमस को लाल कर देते हैं।"
          }
        },
        {
          id: "gk-class7-sciencenature-032",
          question: {
            en: "What kind of substance is baking soda?",
            hi: "बेकिंग सोडा किस प्रकार का पदार्थ है?"
          },
          options: [
            { en: "Basic or alkaline", hi: "क्षारीय" },
            { en: "Acidic", hi: "अम्लीय" },
            { en: "Neutral", hi: "उदासीन" },
            { en: "Poisonous", hi: "विषैला" }
          ],
          correctAnswer: { en: "Basic or alkaline", hi: "क्षारीय" },
          explanation: {
            en: "Baking soda is basic in nature.",
            hi: "बेकिंग सोडा क्षारीय प्रकृति का होता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-033",
          question: {
            en: "Which gas is present in the largest amount in air?",
            hi: "वायु में सर्वाधिक मात्रा में कौन-सी गैस है?"
          },
          options: [
            { en: "Nitrogen", hi: "नाइट्रोजन" },
            { en: "Oxygen", hi: "ऑक्सीजन" },
            { en: "Carbon dioxide", hi: "कार्बन डाइऑक्साइड" },
            { en: "Hydrogen", hi: "हाइड्रोजन" }
          ],
          correctAnswer: { en: "Nitrogen", hi: "नाइट्रोजन" },
          explanation: {
            en: "Air is about 78% nitrogen.",
            hi: "वायु में लगभग 78% नाइट्रोजन है।"
          }
        },
        {
          id: "gk-class7-sciencenature-034",
          question: {
            en: "Which gas is necessary for burning?",
            hi: "जलने की क्रिया के लिए कौन-सी गैस आवश्यक है?"
          },
          options: [
            { en: "Oxygen", hi: "ऑक्सीजन" },
            { en: "Nitrogen", hi: "नाइट्रोजन" },
            { en: "Carbon dioxide", hi: "कार्बन डाइऑक्साइड" },
            { en: "Helium", hi: "हीलियम" }
          ],
          correctAnswer: { en: "Oxygen", hi: "ऑक्सीजन" },
          explanation: {
            en: "Oxygen supports combustion.",
            hi: "ऑक्सीजन दहन में सहायक गैस है।"
          }
        },
        {
          id: "gk-class7-sciencenature-035",
          question: {
            en: "Which gas is used in fire extinguishers?",
            hi: "आग बुझाने में कौन-सी गैस प्रयोग होती है?"
          },
          options: [
            { en: "Carbon dioxide", hi: "कार्बन डाइऑक्साइड" },
            { en: "Oxygen", hi: "ऑक्सीजन" },
            { en: "Hydrogen", hi: "हाइड्रोजन" },
            { en: "Methane", hi: "मीथेन" }
          ],
          correctAnswer: { en: "Carbon dioxide", hi: "कार्बन डाइऑक्साइड" },
          explanation: {
            en: "Carbon dioxide smothers fire by cutting off oxygen.",
            hi: "कार्बन डाइऑक्साइड ऑक्सीजन को रोककर आग बुझाती है।"
          }
        },
        {
          id: "gk-class7-sciencenature-036",
          question: {
            en: "What is called the 'powerhouse' of the cell?",
            hi: "मानव शरीर में कोशिका के 'ऊर्जा गृह' को क्या कहते हैं?"
          },
          options: [
            { en: "Mitochondria", hi: "माइटोकॉन्ड्रिया" },
            { en: "The nucleus", hi: "केंद्रक" },
            { en: "The cell wall", hi: "कोशिका भित्ति" },
            { en: "The vacuole", hi: "रिक्तिका" }
          ],
          correctAnswer: { en: "Mitochondria", hi: "माइटोकॉन्ड्रिया" },
          explanation: {
            en: "Mitochondria produce energy in the cell.",
            hi: "माइटोकॉन्ड्रिया कोशिका में ऊर्जा उत्पन्न करता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-037",
          question: {
            en: "Which part is the control centre of a cell?",
            hi: "कोशिका का नियंत्रण केंद्र कौन-सा भाग है?"
          },
          options: [
            { en: "The nucleus", hi: "केंद्रक" },
            { en: "The cytoplasm", hi: "कोशिका द्रव्य" },
            { en: "The cell membrane", hi: "कोशिका झिल्ली" },
            { en: "The ribosome", hi: "राइबोसोम" }
          ],
          correctAnswer: { en: "The nucleus", hi: "केंद्रक" },
          explanation: {
            en: "The nucleus controls all cell activities.",
            hi: "केंद्रक कोशिका की सभी क्रियाओं को नियंत्रित करता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-038",
          question: {
            en: "Which structure is present in plant cells but not animal cells?",
            hi: "पादप कोशिका में कौन-सी संरचना पशु कोशिका में नहीं होती?"
          },
          options: [
            { en: "The cell wall", hi: "कोशिका भित्ति" },
            { en: "The nucleus", hi: "केंद्रक" },
            { en: "The cell membrane", hi: "कोशिका झिल्ली" },
            { en: "Mitochondria", hi: "माइटोकॉन्ड्रिया" }
          ],
          correctAnswer: { en: "The cell wall", hi: "कोशिका भित्ति" },
          explanation: {
            en: "Only plant cells have a cell wall.",
            hi: "कोशिका भित्ति केवल पादप कोशिका में होती है।"
          }
        },
        {
          id: "gk-class7-sciencenature-039",
          question: {
            en: "What is the science of classifying living things called?",
            hi: "जीवों का वर्गीकरण करने वाले विज्ञान को क्या कहते हैं?"
          },
          options: [
            { en: "Taxonomy", hi: "वर्गिकी (टैक्सोनॉमी)" },
            { en: "Geography", hi: "भूगोल" },
            { en: "Physics", hi: "भौतिकी" },
            { en: "Chemistry", hi: "रसायन" }
          ],
          correctAnswer: { en: "Taxonomy", hi: "वर्गिकी (टैक्सोनॉमी)" },
          explanation: {
            en: "Taxonomy is the study of classifying organisms.",
            hi: "जीवों के वर्गीकरण का अध्ययन वर्गिकी कहलाता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-040",
          question: {
            en: "How does malaria spread?",
            hi: "मलेरिया रोग किससे फैलता है?"
          },
          options: [
            { en: "Through the female Anopheles mosquito", hi: "मादा एनाफिलीज मच्छर से" },
            { en: "Through dirty water", hi: "दूषित जल से" },
            { en: "Through the air", hi: "हवा से" },
            { en: "By touch", hi: "छूने से" }
          ],
          correctAnswer: { en: "Through the female Anopheles mosquito", hi: "मादा एनाफिलीज मच्छर से" },
          explanation: {
            en: "The malaria parasite spreads by the bite of the female Anopheles.",
            hi: "मलेरिया परजीवी मादा एनाफिलीज मच्छर के काटने से फैलता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-041",
          question: {
            en: "Which mosquito spreads dengue?",
            hi: "डेंगू किस मच्छर से फैलता है?"
          },
          options: [
            { en: "Aedes", hi: "एडीज" },
            { en: "Anopheles", hi: "एनाफिलीज" },
            { en: "Culex", hi: "क्यूलेक्स" },
            { en: "Mansonia", hi: "मैनसोनिया" }
          ],
          correctAnswer: { en: "Aedes", hi: "एडीज" },
          explanation: {
            en: "Dengue spreads through the bite of the Aedes mosquito.",
            hi: "डेंगू एडीज मच्छर के काटने से फैलता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-042",
          question: {
            en: "Which disease is caused by a lack of vitamin C?",
            hi: "विटामिन-सी की कमी से कौन-सा रोग होता है?"
          },
          options: [
            { en: "Scurvy", hi: "स्कर्वी" },
            { en: "Rickets", hi: "रिकेट्स" },
            { en: "Night blindness", hi: "रतौंधी" },
            { en: "Beri-beri", hi: "बेरी-बेरी" }
          ],
          correctAnswer: { en: "Scurvy", hi: "स्कर्वी" },
          explanation: {
            en: "Lack of vitamin C causes scurvy, marked by bleeding gums.",
            hi: "विटामिन-सी की कमी से मसूड़ों से खून आने वाला रोग स्कर्वी होता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-043",
          question: {
            en: "Which mineral is needed for strong bones?",
            hi: "हड्डियों की मजबूती के लिए कौन-सा खनिज आवश्यक है?"
          },
          options: [
            { en: "Calcium", hi: "कैल्शियम" },
            { en: "Iron", hi: "लोहा" },
            { en: "Iodine", hi: "आयोडीन" },
            { en: "Sodium", hi: "सोडियम" }
          ],
          correctAnswer: { en: "Calcium", hi: "कैल्शियम" },
          explanation: {
            en: "Calcium strengthens bones and teeth.",
            hi: "कैल्शियम हड्डियों और दाँतों को मजबूत बनाता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-044",
          question: {
            en: "Which organ produces insulin in the body?",
            hi: "शरीर में इंसुलिन किस अंग से बनता है?"
          },
          options: [
            { en: "The pancreas", hi: "अग्न्याशय" },
            { en: "The liver", hi: "यकृत" },
            { en: "The kidney", hi: "गुर्दा" },
            { en: "The heart", hi: "हृदय" }
          ],
          correctAnswer: { en: "The pancreas", hi: "अग्न्याशय" },
          explanation: {
            en: "The pancreas makes insulin, which controls blood sugar.",
            hi: "अग्न्याशय इंसुलिन बनाता है, जो रक्त शर्करा नियंत्रित करता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-045",
          question: {
            en: "What is the SI unit of force?",
            hi: "बल का SI मात्रक क्या है?"
          },
          options: [
            { en: "Newton", hi: "न्यूटन" },
            { en: "Joule", hi: "जूल" },
            { en: "Watt", hi: "वाट" },
            { en: "Pascal", hi: "पास्कल" }
          ],
          correctAnswer: { en: "Newton", hi: "न्यूटन" },
          explanation: {
            en: "Force is measured in newtons.",
            hi: "बल का मात्रक न्यूटन है।"
          }
        },
        {
          id: "gk-class7-sciencenature-046",
          question: {
            en: "What is the SI unit of energy?",
            hi: "ऊर्जा का SI मात्रक क्या है?"
          },
          options: [
            { en: "Joule", hi: "जूल" },
            { en: "Newton", hi: "न्यूटन" },
            { en: "Watt", hi: "वाट" },
            { en: "Ampere", hi: "एम्पियर" }
          ],
          correctAnswer: { en: "Joule", hi: "जूल" },
          explanation: {
            en: "Energy and work are measured in joules.",
            hi: "ऊर्जा और कार्य का मात्रक जूल है।"
          }
        },
        {
          id: "gk-class7-sciencenature-047",
          question: {
            en: "What is the unit of electric current?",
            hi: "विद्युत धारा का मात्रक क्या है?"
          },
          options: [
            { en: "Ampere", hi: "एम्पियर" },
            { en: "Volt", hi: "वोल्ट" },
            { en: "Ohm", hi: "ओम" },
            { en: "Watt", hi: "वाट" }
          ],
          correctAnswer: { en: "Ampere", hi: "एम्पियर" },
          explanation: {
            en: "Electric current is measured in amperes.",
            hi: "विद्युत धारा एम्पियर में मापी जाती है।"
          }
        },
        {
          id: "gk-class7-sciencenature-048",
          question: {
            en: "Which force makes objects fall to the ground?",
            hi: "वस्तु के गिरने का कारण कौन-सा बल है?"
          },
          options: [
            { en: "Gravitational force", hi: "गुरुत्वाकर्षण बल" },
            { en: "Magnetic force", hi: "चुंबकीय बल" },
            { en: "Frictional force", hi: "घर्षण बल" },
            { en: "Muscular force", hi: "पेशीय बल" }
          ],
          correctAnswer: { en: "Gravitational force", hi: "गुरुत्वाकर्षण बल" },
          explanation: {
            en: "Earth's gravity pulls objects towards it.",
            hi: "पृथ्वी का गुरुत्वाकर्षण वस्तुओं को अपनी ओर खींचता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-049",
          question: {
            en: "Which force slows down a moving object on a surface?",
            hi: "चलती वस्तु को रोकने वाला बल कौन-सा है?"
          },
          options: [
            { en: "Friction", hi: "घर्षण बल" },
            { en: "Gravity", hi: "गुरुत्वाकर्षण" },
            { en: "Magnetism", hi: "चुंबकीय बल" },
            { en: "Buoyancy", hi: "उत्प्लावन बल" }
          ],
          correctAnswer: { en: "Friction", hi: "घर्षण बल" },
          explanation: {
            en: "Friction between surfaces opposes motion.",
            hi: "सतहों के बीच का घर्षण गति का विरोध करता है।"
          }
        },
        {
          id: "gk-class7-sciencenature-050",
          question: {
            en: "Why does an object feel lighter in water?",
            hi: "पानी में डूबी वस्तु हल्की क्यों लगती है?"
          },
          options: [
            { en: "Because of the buoyant force", hi: "उत्प्लावन बल के कारण" },
            { en: "Because of friction", hi: "घर्षण के कारण" },
            { en: "Because of magnetism", hi: "चुंबकत्व के कारण" },
            { en: "Because of heat", hi: "ऊष्मा के कारण" }
          ],
          correctAnswer: { en: "Because of the buoyant force", hi: "उत्प्लावन बल के कारण" },
          explanation: {
            en: "Water exerts an upward buoyant force on the object.",
            hi: "जल ऊपर की ओर उत्प्लावन बल लगाता है, जिससे वस्तु हल्की लगती है।"
          }
        }
          ]
        },
        {
          id: "sports-players",
          name: {
            en: "Sports & Players",
            hi: "खेल एवं खिलाड़ी"
          },
          questions: [
        {
          id: "gk-class7-sportsplayers-001",
          question: {
            en: "After how many years are the Olympic Games held?",
            hi: "ओलंपिक खेल कितने वर्ष के अंतराल पर आयोजित होते हैं?"
          },
          options: [
            "4",
            "2",
            "3",
            "5"
          ],
          correctAnswer: "4",
          explanation: {
            en: "The Olympics are held every four years.",
            hi: "ओलंपिक खेल हर चार वर्ष में आयोजित होते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-002",
          question: {
            en: "What do the five rings on the Olympic flag represent?",
            hi: "ओलंपिक ध्वज के पाँच छल्ले किसका प्रतीक हैं?"
          },
          options: [
            { en: "The five continents", hi: "पाँच महाद्वीप" },
            { en: "Five sports", hi: "पाँच खेल" },
            { en: "Five countries", hi: "पाँच देश" },
            { en: "Five medals", hi: "पाँच पदक" }
          ],
          correctAnswer: { en: "The five continents", hi: "पाँच महाद्वीप" },
          explanation: {
            en: "The rings stand for the unity of five continents.",
            hi: "पाँच छल्ले पाँच महाद्वीपों की एकता दर्शाते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-003",
          question: {
            en: "What is the Olympic motto?",
            hi: "ओलंपिक का आदर्श वाक्य क्या है?"
          },
          options: [
            { en: "Faster, Higher, Stronger", hi: "तेज, ऊँचा, मजबूत" },
            { en: "Winning is everything", hi: "जीत ही सब कुछ" },
            { en: "Sport is life", hi: "खेल ही जीवन" },
            { en: "Peace and unity", hi: "शांति और एकता" }
          ],
          correctAnswer: { en: "Faster, Higher, Stronger", hi: "तेज, ऊँचा, मजबूत" },
          explanation: {
            en: "In Latin, 'Citius, Altius, Fortius' means faster, higher, stronger.",
            hi: "लैटिन में 'सिटियस, आल्टियस, फोर्टियस' अर्थात तेज, ऊँचा, मजबूत।"
          }
        },
        {
          id: "gk-class7-sportsplayers-004",
          question: {
            en: "How many players of a team are on the field in cricket?",
            hi: "क्रिकेट में एक टीम के कितने खिलाड़ी मैदान में होते हैं?"
          },
          options: [
            "11",
            "10",
            "12",
            "9"
          ],
          correctAnswer: "11",
          explanation: {
            en: "A cricket team fields eleven players.",
            hi: "क्रिकेट में एक समय पर 11 खिलाड़ी मैदान में होते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-005",
          question: {
            en: "How many days does a Test cricket match last at most?",
            hi: "टेस्ट क्रिकेट मैच अधिकतम कितने दिनों का होता है?"
          },
          options: [
            "5",
            "3",
            "4",
            "7"
          ],
          correctAnswer: "5",
          explanation: {
            en: "A Test match runs for a maximum of five days.",
            hi: "टेस्ट मैच अधिकतम पाँच दिनों का होता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-006",
          question: {
            en: "How many overs per team are there in a One Day International?",
            hi: "एकदिवसीय अंतर्राष्ट्रीय मैच में प्रति टीम कितने ओवर होते हैं?"
          },
          options: [
            "50",
            "20",
            "40",
            "60"
          ],
          correctAnswer: "50",
          explanation: {
            en: "Each side bats 50 overs in an ODI.",
            hi: "एकदिवसीय मैच में प्रत्येक टीम 50 ओवर खेलती है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-007",
          question: {
            en: "How many overs per team are there in a T20 match?",
            hi: "टी-20 मैच में प्रति टीम कितने ओवर होते हैं?"
          },
          options: [
            "20",
            "10",
            "25",
            "50"
          ],
          correctAnswer: "20",
          explanation: {
            en: "Each team plays 20 overs in a T20.",
            hi: "टी-20 में प्रत्येक टीम 20 ओवर खेलती है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-008",
          question: {
            en: "What does a 'hat-trick' mean in cricket?",
            hi: "क्रिकेट में 'हैट्रिक' का क्या अर्थ है?"
          },
          options: [
            { en: "Three wickets on three consecutive balls", hi: "लगातार तीन गेंदों पर तीन विकेट" },
            { en: "Three sixes", hi: "तीन छक्के" },
            { en: "Three centuries", hi: "तीन शतक" },
            { en: "Three catches", hi: "तीन कैच" }
          ],
          correctAnswer: { en: "Three wickets on three consecutive balls", hi: "लगातार तीन गेंदों पर तीन विकेट" },
          explanation: {
            en: "Taking three wickets in three successive deliveries is a hat-trick.",
            hi: "लगातार तीन गेंदों पर तीन विकेट लेना हैट्रिक कहलाता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-009",
          question: {
            en: "What does 'duck' mean in cricket?",
            hi: "क्रिकेट में 'डक' का क्या अर्थ है?"
          },
          options: [
            { en: "Being out without scoring a run", hi: "बिना रन बनाए आउट होना" },
            { en: "Hitting a six", hi: "छक्का लगाना" },
            { en: "Taking a wicket", hi: "विकेट लेना" },
            { en: "Scoring a century", hi: "शतक बनाना" }
          ],
          correctAnswer: { en: "Being out without scoring a run", hi: "बिना रन बनाए आउट होना" },
          explanation: {
            en: "Getting out for zero is called a duck.",
            hi: "शून्य पर आउट होने को डक कहते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-010",
          question: {
            en: "Which body frames the laws of cricket?",
            hi: "क्रिकेट के नियम कौन-सी संस्था बनाती है?"
          },
          options: [
            "MCC",
            "FIFA",
            "IOC",
            "BCCI"
          ],
          correctAnswer: "MCC",
          explanation: {
            en: "The Marylebone Cricket Club is the custodian of cricket's laws.",
            hi: "मेरिलबोन क्रिकेट क्लब (MCC) क्रिकेट के नियमों का संरक्षक है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-011",
          question: {
            en: "Which ground is called the 'Mecca of Cricket'?",
            hi: "क्रिकेट का 'मक्का' किस मैदान को कहा जाता है?"
          },
          options: [
            { en: "Lord's", hi: "लॉर्ड्स" },
            { en: "Eden Gardens", hi: "ईडन गार्डन्स" },
            { en: "Melbourne", hi: "मेलबर्न" },
            { en: "Wankhede", hi: "वानखेड़े" }
          ],
          correctAnswer: { en: "Lord's", hi: "लॉर्ड्स" },
          explanation: {
            en: "Lord's in London is called the Mecca of cricket.",
            hi: "लंदन के लॉर्ड्स मैदान को क्रिकेट का मक्का कहा जाता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-012",
          question: {
            en: "When did India first win the Cricket World Cup?",
            hi: "भारत ने पहली बार क्रिकेट विश्व कप कब जीता?"
          },
          options: [
            "1983",
            "1975",
            "1987",
            "2011"
          ],
          correctAnswer: "1983",
          explanation: {
            en: "India won in 1983 under Kapil Dev.",
            hi: "कपिल देव की कप्तानी में भारत ने 1983 में विश्व कप जीता।"
          }
        },
        {
          id: "gk-class7-sportsplayers-013",
          question: {
            en: "How many players from one team are on a football field?",
            hi: "फुटबॉल में एक टीम के कितने खिलाड़ी मैदान में होते हैं?"
          },
          options: [
            "11",
            "10",
            "9",
            "12"
          ],
          correctAnswer: "11",
          explanation: {
            en: "There are eleven players including the goalkeeper.",
            hi: "फुटबॉल में गोलकीपर सहित 11 खिलाड़ी होते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-014",
          question: {
            en: "After how many years is the FIFA World Cup held?",
            hi: "फुटबॉल विश्व कप कितने वर्ष के अंतराल पर होता है?"
          },
          options: [
            "4",
            "2",
            "3",
            "5"
          ],
          correctAnswer: "4",
          explanation: {
            en: "The FIFA World Cup takes place every four years.",
            hi: "फुटबॉल विश्व कप हर चार वर्ष में होता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-015",
          question: {
            en: "Which is the international governing body of football?",
            hi: "फुटबॉल का अंतर्राष्ट्रीय संचालन निकाय कौन-सा है?"
          },
          options: [
            "FIFA",
            "ICC",
            "IOC",
            "BCCI"
          ],
          correctAnswer: "FIFA",
          explanation: {
            en: "FIFA governs world football.",
            hi: "फीफा विश्व फुटबॉल का संचालन करता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-016",
          question: {
            en: "What is the normal duration of a football match?",
            hi: "फुटबॉल मैच की सामान्य अवधि कितनी होती है?"
          },
          options: [
            { en: "90 minutes", hi: "90 मिनट" },
            { en: "60 minutes", hi: "60 मिनट" },
            { en: "120 minutes", hi: "120 मिनट" },
            { en: "45 minutes", hi: "45 मिनट" }
          ],
          correctAnswer: { en: "90 minutes", hi: "90 मिनट" },
          explanation: {
            en: "A match has two halves of 45 minutes each.",
            hi: "फुटबॉल मैच 45-45 मिनट के दो हाफ का होता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-017",
          question: {
            en: "How many players of a team are on the field in hockey?",
            hi: "हॉकी में एक टीम के कितने खिलाड़ी मैदान में होते हैं?"
          },
          options: [
            "11",
            "10",
            "9",
            "7"
          ],
          correctAnswer: "11",
          explanation: {
            en: "Field hockey has eleven players including the goalkeeper.",
            hi: "मैदानी हॉकी में गोलकीपर सहित 11 खिलाड़ी होते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-018",
          question: {
            en: "Who is called the 'Wizard of Hockey'?",
            hi: "'हॉकी का जादूगर' किसे कहा जाता है?"
          },
          options: [
            { en: "Major Dhyan Chand", hi: "मेजर ध्यानचंद" },
            { en: "Balbir Singh Sr", hi: "बलबीर सिंह सीनियर" },
            { en: "Dhanraj Pillay", hi: "धनराज पिल्लै" },
            { en: "Sardar Singh", hi: "सरदार सिंह" }
          ],
          correctAnswer: { en: "Major Dhyan Chand", hi: "मेजर ध्यानचंद" },
          explanation: {
            en: "Major Dhyan Chand was world famous for his brilliance.",
            hi: "मेजर ध्यानचंद अपने अद्भुत खेल के लिए विश्वप्रसिद्ध थे।"
          }
        },
        {
          id: "gk-class7-sportsplayers-019",
          question: {
            en: "National Sports Day marks the birth anniversary of which player?",
            hi: "राष्ट्रीय खेल दिवस किस खिलाड़ी की जयंती पर मनाया जाता है?"
          },
          options: [
            { en: "Major Dhyan Chand", hi: "मेजर ध्यानचंद" },
            { en: "Milkha Singh", hi: "मिल्खा सिंह" },
            { en: "Kapil Dev", hi: "कपिल देव" },
            { en: "P. T. Usha", hi: "पी.टी. उषा" }
          ],
          correctAnswer: { en: "Major Dhyan Chand", hi: "मेजर ध्यानचंद" },
          explanation: {
            en: "It is observed on 29 August, Major Dhyan Chand's birthday.",
            hi: "29 अगस्त को मेजर ध्यानचंद की जयंती पर यह दिवस मनाया जाता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-020",
          question: {
            en: "How many points make a game in modern badminton?",
            hi: "बैडमिंटन में एकल मैच कितने अंकों का होता है?"
          },
          options: [
            "21",
            "15",
            "11",
            "25"
          ],
          correctAnswer: "21",
          explanation: {
            en: "Under current rules a badminton game is played to 21 points.",
            hi: "आधुनिक नियमों के अनुसार बैडमिंटन का एक गेम 21 अंकों का होता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-021",
          question: {
            en: "What is the object hit in badminton called?",
            hi: "बैडमिंटन में जिस वस्तु को मारा जाता है, उसे क्या कहते हैं?"
          },
          options: [
            { en: "A shuttlecock", hi: "शटलकॉक" },
            { en: "A ball", hi: "गेंद" },
            { en: "A puck", hi: "पक" },
            { en: "A birdie bat", hi: "बर्डी बैट" }
          ],
          correctAnswer: { en: "A shuttlecock", hi: "शटलकॉक" },
          explanation: {
            en: "Badminton is played with a shuttlecock.",
            hi: "बैडमिंटन में शटलकॉक का प्रयोग होता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-022",
          question: {
            en: "What is a score of zero called in tennis?",
            hi: "टेनिस में शून्य अंक को क्या कहा जाता है?"
          },
          options: [
            { en: "Love", hi: "लव" },
            { en: "Duck", hi: "डक" },
            { en: "Nil", hi: "नील" },
            { en: "Blank", hi: "ब्लैंक" }
          ],
          correctAnswer: { en: "Love", hi: "लव" },
          explanation: {
            en: "Zero is called 'love' in tennis.",
            hi: "टेनिस में शून्य को 'लव' कहा जाता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-023",
          question: {
            en: "Which is the oldest Grand Slam tennis tournament?",
            hi: "टेनिस का सबसे पुराना ग्रैंड स्लैम टूर्नामेंट कौन-सा है?"
          },
          options: [
            { en: "Wimbledon", hi: "विंबलडन" },
            { en: "The US Open", hi: "यूएस ओपन" },
            { en: "The French Open", hi: "फ्रेंच ओपन" },
            { en: "The Australian Open", hi: "ऑस्ट्रेलियन ओपन" }
          ],
          correctAnswer: { en: "Wimbledon", hi: "विंबलडन" },
          explanation: {
            en: "Wimbledon is the oldest Grand Slam and is played on grass.",
            hi: "विंबलडन सबसे पुराना ग्रैंड स्लैम है और घास के कोर्ट पर खेला जाता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-024",
          question: {
            en: "On which surface is Wimbledon played?",
            hi: "विंबलडन किस सतह पर खेला जाता है?"
          },
          options: [
            { en: "Grass", hi: "घास" },
            { en: "Clay", hi: "मिट्टी" },
            { en: "Hard court", hi: "हार्ड कोर्ट" },
            { en: "Wood", hi: "लकड़ी" }
          ],
          correctAnswer: { en: "Grass", hi: "घास" },
          explanation: {
            en: "Wimbledon is played on grass courts.",
            hi: "विंबलडन घास के कोर्ट पर खेला जाता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-025",
          question: {
            en: "How many players of a team are on court in basketball?",
            hi: "बास्केटबॉल में एक टीम के कितने खिलाड़ी कोर्ट पर होते हैं?"
          },
          options: [
            "5",
            "6",
            "7",
            "11"
          ],
          correctAnswer: "5",
          explanation: {
            en: "A basketball team plays with five players.",
            hi: "बास्केटबॉल में एक टीम के पाँच खिलाड़ी खेलते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-026",
          question: {
            en: "How many players are there in a volleyball team on court?",
            hi: "वॉलीबॉल में एक टीम के कितने खिलाड़ी होते हैं?"
          },
          options: [
            "6",
            "5",
            "7",
            "11"
          ],
          correctAnswer: "6",
          explanation: {
            en: "Volleyball has six players on court.",
            hi: "वॉलीबॉल में कोर्ट पर छह खिलाड़ी होते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-027",
          question: {
            en: "How many players of a team are on the mat in kabaddi?",
            hi: "कबड्डी में एक टीम के कितने खिलाड़ी मैदान में होते हैं?"
          },
          options: [
            "7",
            "9",
            "5",
            "11"
          ],
          correctAnswer: "7",
          explanation: {
            en: "A kabaddi team fields seven players.",
            hi: "कबड्डी में एक टीम के सात खिलाड़ी खेलते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-028",
          question: {
            en: "How many players of a team are on the field in kho-kho?",
            hi: "खो-खो में एक टीम के कितने खिलाड़ी मैदान में होते हैं?"
          },
          options: [
            "9",
            "7",
            "11",
            "5"
          ],
          correctAnswer: "9",
          explanation: {
            en: "Kho-kho has nine players on the field.",
            hi: "खो-खो में नौ खिलाड़ी मैदान में होते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-029",
          question: {
            en: "How many chess pieces are there in total at the start?",
            hi: "शतरंज में कुल कितने मोहरे होते हैं?"
          },
          options: [
            "32",
            "16",
            "24",
            "64"
          ],
          correctAnswer: "32",
          explanation: {
            en: "Sixteen for each player, thirty-two in all.",
            hi: "दोनों खिलाड़ियों के 16-16, अर्थात कुल 32 मोहरे होते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-030",
          question: {
            en: "How many squares are there on a chessboard?",
            hi: "शतरंज के बोर्ड पर कितने खाने होते हैं?"
          },
          options: [
            "64",
            "32",
            "81",
            "100"
          ],
          correctAnswer: "64",
          explanation: {
            en: "The board is 8 by 8, giving 64 squares.",
            hi: "शतरंज का बोर्ड 8×8 का होता है, अतः 64 खाने।"
          }
        },
        {
          id: "gk-class7-sportsplayers-031",
          question: {
            en: "In which country is chess believed to have originated?",
            hi: "शतरंज का जन्म किस देश में माना जाता है?"
          },
          options: [
            { en: "India", hi: "भारत" },
            { en: "China", hi: "चीन" },
            { en: "Russia", hi: "रूस" },
            { en: "Iran", hi: "ईरान" }
          ],
          correctAnswer: { en: "India", hi: "भारत" },
          explanation: {
            en: "Chess is believed to descend from the ancient Indian game chaturanga.",
            hi: "शतरंज का उद्भव प्राचीन भारत के 'चतुरंग' खेल से माना जाता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-032",
          question: {
            en: "Who was India's first chess Grandmaster?",
            hi: "भारत के पहले शतरंज ग्रैंडमास्टर कौन थे?"
          },
          options: [
            { en: "Viswanathan Anand", hi: "विश्वनाथन आनंद" },
            { en: "Pentala Harikrishna", hi: "पेंटाला हरिकृष्णा" },
            { en: "Koneru Humpy", hi: "कोनेरू हम्पी" },
            { en: "Vidit Gujrathi", hi: "विदित गुजराती" }
          ],
          correctAnswer: { en: "Viswanathan Anand", hi: "विश्वनाथन आनंद" },
          explanation: {
            en: "Viswanathan Anand became India's first Grandmaster.",
            hi: "विश्वनाथन आनंद भारत के पहले ग्रैंडमास्टर बने।"
          }
        },
        {
          id: "gk-class7-sportsplayers-033",
          question: {
            en: "'The Flying Sikh' is the nickname of which athlete?",
            hi: "'फ्लाइंग सिख' किस खिलाड़ी का उपनाम है?"
          },
          options: [
            { en: "Milkha Singh", hi: "मिल्खा सिंह" },
            { en: "Abhinav Bindra", hi: "अभिनव बिंद्रा" },
            { en: "Kapil Dev", hi: "कपिल देव" },
            { en: "Sunil Gavaskar", hi: "सुनील गावस्कर" }
          ],
          correctAnswer: { en: "Milkha Singh", hi: "मिल्खा सिंह" },
          explanation: {
            en: "The great sprinter Milkha Singh bore this name.",
            hi: "महान धावक मिल्खा सिंह को फ्लाइंग सिख कहा जाता था।"
          }
        },
        {
          id: "gk-class7-sportsplayers-034",
          question: {
            en: "Who was the first Indian to win an individual Olympic gold?",
            hi: "ओलंपिक में व्यक्तिगत स्वर्ण जीतने वाले पहले भारतीय कौन थे?"
          },
          options: [
            { en: "Abhinav Bindra", hi: "अभिनव बिंद्रा" },
            { en: "Neeraj Chopra", hi: "नीरज चोपड़ा" },
            { en: "Sushil Kumar", hi: "सुशील कुमार" },
            { en: "Milkha Singh", hi: "मिल्खा सिंह" }
          ],
          correctAnswer: { en: "Abhinav Bindra", hi: "अभिनव बिंद्रा" },
          explanation: {
            en: "Abhinav Bindra won individual gold in shooting in 2008.",
            hi: "अभिनव बिंद्रा ने 2008 में निशानेबाजी में व्यक्तिगत स्वर्ण जीता।"
          }
        },
        {
          id: "gk-class7-sportsplayers-035",
          question: {
            en: "Which sport is Neeraj Chopra associated with?",
            hi: "नीरज चोपड़ा किस खेल से जुड़े हैं?"
          },
          options: [
            { en: "Javelin throw", hi: "भाला फेंक" },
            { en: "Shooting", hi: "निशानेबाजी" },
            { en: "Wrestling", hi: "कुश्ती" },
            { en: "Boxing", hi: "मुक्केबाजी" }
          ],
          correctAnswer: { en: "Javelin throw", hi: "भाला फेंक" },
          explanation: {
            en: "Neeraj Chopra is a javelin thrower.",
            hi: "नीरज चोपड़ा भाला फेंक के खिलाड़ी हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-036",
          question: {
            en: "Mary Kom is famous in which sport?",
            hi: "मैरी कॉम किस खेल की प्रसिद्ध खिलाड़ी हैं?"
          },
          options: [
            { en: "Boxing", hi: "मुक्केबाजी" },
            { en: "Wrestling", hi: "कुश्ती" },
            { en: "Badminton", hi: "बैडमिंटन" },
            { en: "Archery", hi: "तीरंदाजी" }
          ],
          correctAnswer: { en: "Boxing", hi: "मुक्केबाजी" },
          explanation: {
            en: "Mary Kom is a world champion boxer.",
            hi: "मैरी कॉम विश्व चैंपियन मुक्केबाज हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-037",
          question: {
            en: "Saina Nehwal and P. V. Sindhu play which sport?",
            hi: "साइना नेहवाल और पी.वी. सिंधु किस खेल से जुड़ी हैं?"
          },
          options: [
            { en: "Badminton", hi: "बैडमिंटन" },
            { en: "Tennis", hi: "टेनिस" },
            { en: "Squash", hi: "स्क्वैश" },
            { en: "Table tennis", hi: "टेबल टेनिस" }
          ],
          correctAnswer: { en: "Badminton", hi: "बैडमिंटन" },
          explanation: {
            en: "Both are famous Indian badminton players.",
            hi: "दोनों भारत की प्रसिद्ध बैडमिंटन खिलाड़ी हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-038",
          question: {
            en: "Which sport does Sania Mirza play?",
            hi: "सानिया मिर्जा किस खेल की खिलाड़ी हैं?"
          },
          options: [
            { en: "Tennis", hi: "टेनिस" },
            { en: "Badminton", hi: "बैडमिंटन" },
            { en: "Hockey", hi: "हॉकी" },
            { en: "Cricket", hi: "क्रिकेट" }
          ],
          correctAnswer: { en: "Tennis", hi: "टेनिस" },
          explanation: {
            en: "Sania Mirza is a well-known Indian tennis player.",
            hi: "सानिया मिर्जा भारत की प्रसिद्ध टेनिस खिलाड़ी हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-039",
          question: {
            en: "In golf, who wins?",
            hi: "'गोल्फ' में सबसे कम स्ट्रोक में गेंद डालने वाला खिलाड़ी क्या होता है?"
          },
          options: [
            { en: "The player who takes the fewest strokes", hi: "जो सबसे कम स्ट्रोक लगाए" },
            { en: "The player who takes the most strokes", hi: "जो सबसे अधिक स्ट्रोक लगाए" },
            { en: "The player who runs fastest", hi: "जो सबसे तेज दौड़े" },
            { en: "The player who hits farthest", hi: "जो सबसे दूर गेंद मारे" }
          ],
          correctAnswer: { en: "The player who takes the fewest strokes", hi: "जो सबसे कम स्ट्रोक लगाए" },
          explanation: {
            en: "In golf the lowest number of strokes wins.",
            hi: "गोल्फ में कम स्ट्रोक लगाने वाला खिलाड़ी जीतता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-040",
          question: {
            en: "The 'butterfly' style belongs to which sport?",
            hi: "तैराकी की प्रसिद्ध शैली 'बटरफ्लाई' किस खेल से संबंधित है?"
          },
          options: [
            { en: "Swimming", hi: "तैराकी" },
            { en: "Gymnastics", hi: "जिमनास्टिक" },
            { en: "Wrestling", hi: "कुश्ती" },
            { en: "Athletics", hi: "एथलेटिक्स" }
          ],
          correctAnswer: { en: "Swimming", hi: "तैराकी" },
          explanation: {
            en: "Butterfly is a swimming stroke.",
            hi: "बटरफ्लाई तैराकी की एक शैली है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-041",
          question: {
            en: "What is the standard distance of a marathon?",
            hi: "मैराथन दौड़ की मानक दूरी लगभग कितनी होती है?"
          },
          options: [
            { en: "About 42 kilometres", hi: "लगभग 42 किलोमीटर" },
            { en: "About 21 kilometres", hi: "लगभग 21 किलोमीटर" },
            { en: "About 10 kilometres", hi: "लगभग 10 किलोमीटर" },
            { en: "About 100 kilometres", hi: "लगभग 100 किलोमीटर" }
          ],
          correctAnswer: { en: "About 42 kilometres", hi: "लगभग 42 किलोमीटर" },
          explanation: {
            en: "A marathon covers 42.195 kilometres.",
            hi: "मैराथन की दूरी 42.195 किलोमीटर होती है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-042",
          question: {
            en: "After how many years are the Asian Games held?",
            hi: "एशियाई खेल कितने वर्ष के अंतराल पर होते हैं?"
          },
          options: [
            "4",
            "2",
            "3",
            "5"
          ],
          correctAnswer: "4",
          explanation: {
            en: "The Asian Games are held every four years.",
            hi: "एशियाई खेल हर चार वर्ष में आयोजित होते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-043",
          question: {
            en: "After how many years are the Commonwealth Games held?",
            hi: "राष्ट्रमंडल खेल कितने वर्ष के अंतराल पर होते हैं?"
          },
          options: [
            "4",
            "2",
            "3",
            "6"
          ],
          correctAnswer: "4",
          explanation: {
            en: "The Commonwealth Games are held every four years.",
            hi: "राष्ट्रमंडल खेल हर चार वर्ष में होते हैं।"
          }
        },
        {
          id: "gk-class7-sportsplayers-044",
          question: {
            en: "The Davis Cup is associated with which sport?",
            hi: "'डेविस कप' किस खेल से संबंधित है?"
          },
          options: [
            { en: "Tennis", hi: "टेनिस" },
            { en: "Cricket", hi: "क्रिकेट" },
            { en: "Hockey", hi: "हॉकी" },
            { en: "Football", hi: "फुटबॉल" }
          ],
          correctAnswer: { en: "Tennis", hi: "टेनिस" },
          explanation: {
            en: "The Davis Cup is the men's international team tennis event.",
            hi: "डेविस कप पुरुषों की अंतर्राष्ट्रीय टेनिस प्रतियोगिता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-045",
          question: {
            en: "The Thomas Cup is associated with which sport?",
            hi: "'थॉमस कप' किस खेल से संबंधित है?"
          },
          options: [
            { en: "Badminton", hi: "बैडमिंटन" },
            { en: "Tennis", hi: "टेनिस" },
            { en: "Chess", hi: "शतरंज" },
            { en: "Hockey", hi: "हॉकी" }
          ],
          correctAnswer: { en: "Badminton", hi: "बैडमिंटन" },
          explanation: {
            en: "The Thomas Cup is the men's international badminton team event.",
            hi: "थॉमस कप पुरुषों की अंतर्राष्ट्रीय बैडमिंटन प्रतियोगिता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-046",
          question: {
            en: "The Ranji Trophy is associated with which sport?",
            hi: "'रणजी ट्रॉफी' किस खेल से संबंधित है?"
          },
          options: [
            { en: "Cricket", hi: "क्रिकेट" },
            { en: "Hockey", hi: "हॉकी" },
            { en: "Football", hi: "फुटबॉल" },
            { en: "Kabaddi", hi: "कबड्डी" }
          ],
          correctAnswer: { en: "Cricket", hi: "क्रिकेट" },
          explanation: {
            en: "The Ranji Trophy is India's domestic first-class cricket championship.",
            hi: "रणजी ट्रॉफी भारत की घरेलू प्रथम श्रेणी क्रिकेट प्रतियोगिता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-047",
          question: {
            en: "The Santosh Trophy belongs to which sport?",
            hi: "'दुर्रानी कप' और 'संतोष ट्रॉफी' में संतोष ट्रॉफी किस खेल की है?"
          },
          options: [
            { en: "Football", hi: "फुटबॉल" },
            { en: "Cricket", hi: "क्रिकेट" },
            { en: "Hockey", hi: "हॉकी" },
            { en: "Basketball", hi: "बास्केटबॉल" }
          ],
          correctAnswer: { en: "Football", hi: "फुटबॉल" },
          explanation: {
            en: "The Santosh Trophy is India's inter-state football championship.",
            hi: "संतोष ट्रॉफी भारत की राज्यस्तरीय फुटबॉल प्रतियोगिता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-048",
          question: {
            en: "What shape is a boxing ring?",
            hi: "बॉक्सिंग रिंग का आकार कैसा होता है?"
          },
          options: [
            { en: "Square", hi: "वर्गाकार" },
            { en: "Circular", hi: "गोल" },
            { en: "Oval", hi: "अंडाकार" },
            { en: "Triangular", hi: "त्रिभुजाकार" }
          ],
          correctAnswer: { en: "Square", hi: "वर्गाकार" },
          explanation: {
            en: "Despite the name, a boxing ring is square.",
            hi: "'रिंग' कहलाने के बावजूद बॉक्सिंग रिंग वर्गाकार होती है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-049",
          question: {
            en: "What is the centre of an archery target called?",
            hi: "तीरंदाजी में लक्ष्य के केंद्र को क्या कहते हैं?"
          },
          options: [
            { en: "The bull's eye", hi: "बुल्स आई" },
            { en: "The goal", hi: "गोल" },
            { en: "The base", hi: "बेस" },
            { en: "The pin", hi: "पिन" }
          ],
          correctAnswer: { en: "The bull's eye", hi: "बुल्स आई" },
          explanation: {
            en: "The centre of the target is the bull's eye.",
            hi: "लक्ष्य के केंद्र को बुल्स आई कहा जाता है।"
          }
        },
        {
          id: "gk-class7-sportsplayers-050",
          question: {
            en: "Which medal does the first-place finisher get at the Olympics?",
            hi: "ओलंपिक में प्रथम स्थान पाने वाले को कौन-सा पदक मिलता है?"
          },
          options: [
            { en: "Gold", hi: "स्वर्ण" },
            { en: "Silver", hi: "रजत" },
            { en: "Bronze", hi: "कांस्य" },
            { en: "Platinum", hi: "प्लेटिनम" }
          ],
          correctAnswer: { en: "Gold", hi: "स्वर्ण" },
          explanation: {
            en: "Gold for first, silver for second and bronze for third.",
            hi: "प्रथम स्थान पर स्वर्ण, द्वितीय पर रजत और तृतीय पर कांस्य पदक मिलता है।"
          }
        }
          ]
        },
        {
          id: "art-culture",
          name: {
            en: "Art & Culture",
            hi: "कला एवं संस्कृति"
          },
          questions: [
        {
          id: "gk-class7-artculture-001",
          question: {
            en: "How many classical dance forms are recognised in India?",
            hi: "भारत में मान्यता प्राप्त शास्त्रीय नृत्यों की संख्या कितनी है?"
          },
          options: [
            "8",
            "6",
            "10",
            "5"
          ],
          correctAnswer: "8",
          explanation: {
            en: "Bharatanatyam, Kathak, Kathakali, Kuchipudi, Odissi, Manipuri, Mohiniyattam and Sattriya.",
            hi: "भरतनाट्यम, कथक, कथकली, कुचिपुड़ी, ओडिसी, मणिपुरी, मोहिनीअट्टम और सत्रिया।"
          }
        },
        {
          id: "gk-class7-artculture-002",
          question: {
            en: "Who is regarded as the author of the Natyashastra?",
            hi: "'नाट्यशास्त्र' के रचयिता कौन माने जाते हैं?"
          },
          options: [
            { en: "Bharata Muni", hi: "भरत मुनि" },
            { en: "Kalidasa", hi: "कालिदास" },
            { en: "Panini", hi: "पाणिनि" },
            { en: "Valmiki", hi: "वाल्मीकि" }
          ],
          correctAnswer: { en: "Bharata Muni", hi: "भरत मुनि" },
          explanation: {
            en: "The Natyashastra is the oldest treatise on dance and drama.",
            hi: "नाट्यशास्त्र नृत्य और नाट्य का प्राचीनतम ग्रंथ है।"
          }
        },
        {
          id: "gk-class7-artculture-003",
          question: {
            en: "What is the most striking feature of Kathakali?",
            hi: "कथकली नृत्य की सबसे बड़ी पहचान क्या है?"
          },
          options: [
            { en: "Elaborate make-up and costume", hi: "विशाल मुख-सज्जा और वेशभूषा" },
            { en: "Rapid spinning", hi: "तेज घूमना" },
            { en: "Sword fighting", hi: "तलवारबाजी" },
            { en: "Complete silence", hi: "मूक अभिनय" }
          ],
          correctAnswer: { en: "Elaborate make-up and costume", hi: "विशाल मुख-सज्जा और वेशभूषा" },
          explanation: {
            en: "Kerala's Kathakali is known for its colourful, elaborate make-up.",
            hi: "केरल के कथकली में रंग-बिरंगी विशाल मुख-सज्जा होती है।"
          }
        },
        {
          id: "gk-class7-artculture-004",
          question: {
            en: "Which are the main gharanas of Kathak?",
            hi: "कथक नृत्य के प्रमुख घराने कौन-से हैं?"
          },
          options: [
            { en: "Lucknow, Jaipur and Banaras", hi: "लखनऊ, जयपुर और बनारस" },
            { en: "Thanjavur and Mysore", hi: "तंजावुर और मैसूर" },
            { en: "Puri and Cuttack", hi: "पुरी और कटक" },
            { en: "Imphal and Shillong", hi: "इंफाल और शिलांग" }
          ],
          correctAnswer: { en: "Lucknow, Jaipur and Banaras", hi: "लखनऊ, जयपुर और बनारस" },
          explanation: {
            en: "Kathak's three main gharanas are Lucknow, Jaipur and Banaras.",
            hi: "कथक के तीन प्रमुख घराने लखनऊ, जयपुर और बनारस हैं।"
          }
        },
        {
          id: "gk-class7-artculture-005",
          question: {
            en: "In which religious centres did Sattriya dance develop?",
            hi: "'सत्रिया' नृत्य किन धार्मिक केंद्रों में विकसित हुआ?"
          },
          options: [
            { en: "In the Sattras of Assam", hi: "असम के सत्रों में" },
            { en: "In Tamil Nadu's temples", hi: "तमिलनाडु के मंदिरों में" },
            { en: "In Punjab's gurudwaras", hi: "पंजाब के गुरुद्वारों में" },
            { en: "In Rajasthan's forts", hi: "राजस्थान के किलों में" }
          ],
          correctAnswer: { en: "In the Sattras of Assam", hi: "असम के सत्रों में" },
          explanation: {
            en: "Sattriya grew in Assam's Vaishnav monasteries called Sattras.",
            hi: "सत्रिया असम के वैष्णव मठों (सत्रों) में विकसित हुआ।"
          }
        },
        {
          id: "gk-class7-artculture-006",
          question: {
            en: "On what occasion is the Bihu dance performed?",
            hi: "'बिहू' नृत्य किस अवसर पर किया जाता है?"
          },
          options: [
            { en: "The Assamese new year and harvest", hi: "असमिया नववर्ष और फसल पर" },
            { en: "During Diwali", hi: "दीवाली पर" },
            { en: "During Holi", hi: "होली पर" },
            { en: "During Christmas", hi: "क्रिसमस पर" }
          ],
          correctAnswer: { en: "The Assamese new year and harvest", hi: "असमिया नववर्ष और फसल पर" },
          explanation: {
            en: "Bihu marks the Assamese new year and harvest.",
            hi: "बिहू असम का नववर्ष एवं फसल का उत्सव है।"
          }
        },
        {
          id: "gk-class7-artculture-007",
          question: {
            en: "In which states is the Chhau dance popular?",
            hi: "'छऊ' नृत्य किन राज्यों में प्रचलित है?"
          },
          options: [
            { en: "Odisha, Jharkhand and West Bengal", hi: "ओडिशा, झारखंड और पश्चिम बंगाल" },
            { en: "Gujarat and Rajasthan", hi: "गुजरात और राजस्थान" },
            { en: "Kerala and Tamil Nadu", hi: "केरल और तमिलनाडु" },
            { en: "Punjab and Haryana", hi: "पंजाब और हरियाणा" }
          ],
          correctAnswer: { en: "Odisha, Jharkhand and West Bengal", hi: "ओडिशा, झारखंड और पश्चिम बंगाल" },
          explanation: {
            en: "The masked Chhau dance is performed in these three states.",
            hi: "मुखौटों वाला छऊ नृत्य इन तीन राज्यों में प्रचलित है।"
          }
        },
        {
          id: "gk-class7-artculture-008",
          question: {
            en: "The Kalbeliya dance belongs to which state?",
            hi: "'कालबेलिया' नृत्य किस राज्य का है?"
          },
          options: [
            { en: "Rajasthan", hi: "राजस्थान" },
            { en: "Gujarat", hi: "गुजरात" },
            { en: "Punjab", hi: "पंजाब" },
            { en: "Bihar", hi: "बिहार" }
          ],
          correctAnswer: { en: "Rajasthan", hi: "राजस्थान" },
          explanation: {
            en: "Kalbeliya is a famous folk dance of Rajasthan.",
            hi: "कालबेलिया राजस्थान का प्रसिद्ध लोकनृत्य है।"
          }
        },
        {
          id: "gk-class7-artculture-009",
          question: {
            en: "With which festival is Dandiya Raas linked?",
            hi: "'डांडिया रास' किस त्योहार से जुड़ा है?"
          },
          options: [
            { en: "Navratri", hi: "नवरात्रि" },
            { en: "Pongal", hi: "पोंगल" },
            { en: "Baisakhi", hi: "बैसाखी" },
            { en: "Onam", hi: "ओणम" }
          ],
          correctAnswer: { en: "Navratri", hi: "नवरात्रि" },
          explanation: {
            en: "Dandiya Raas is performed during Navratri in Gujarat.",
            hi: "गुजरात में नवरात्रि के दौरान डांडिया रास किया जाता है।"
          }
        },
        {
          id: "gk-class7-artculture-010",
          question: {
            en: "What kind of instrument is the sitar in Indian classification?",
            hi: "सितार में सामान्यतः कितने मुख्य तार होते हैं?"
          },
          options: [
            { en: "A string instrument", hi: "तत् वाद्य (तार वाला)" },
            { en: "A membrane instrument", hi: "अवनद्ध वाद्य (चमड़े वाला)" },
            { en: "A wind instrument", hi: "सुषिर वाद्य (फूँक वाला)" },
            { en: "A solid or percussion idiophone", hi: "घन वाद्य (ठोस)" }
          ],
          correctAnswer: { en: "A string instrument", hi: "तत् वाद्य (तार वाला)" },
          explanation: {
            en: "The sitar is a stringed instrument played with a mizrab.",
            hi: "सितार तार वाला वाद्य है, जिसे मिजराब से बजाया जाता है।"
          }
        },
        {
          id: "gk-class7-artculture-011",
          question: {
            en: "To which category does the tabla belong?",
            hi: "तबला किस श्रेणी का वाद्ययंत्र है?"
          },
          options: [
            { en: "A percussion instrument", hi: "अवनद्ध (ताल) वाद्य" },
            { en: "A string instrument", hi: "तत् वाद्य" },
            { en: "A wind instrument", hi: "सुषिर वाद्य" },
            { en: "An electronic instrument", hi: "विद्युत वाद्य" }
          ],
          correctAnswer: { en: "A percussion instrument", hi: "अवनद्ध (ताल) वाद्य" },
          explanation: {
            en: "The tabla is a skin-covered percussion instrument.",
            hi: "तबला चमड़े से मढ़ा ताल वाद्य है।"
          }
        },
        {
          id: "gk-class7-artculture-012",
          question: {
            en: "What type of instrument is the shehnai?",
            hi: "शहनाई किस प्रकार का वाद्ययंत्र है?"
          },
          options: [
            { en: "A wind instrument", hi: "सुषिर (फूँक वाला)" },
            { en: "A string instrument", hi: "तत् वाद्य" },
            { en: "A percussion instrument", hi: "ताल वाद्य" },
            { en: "An idiophone", hi: "घन वाद्य" }
          ],
          correctAnswer: { en: "A wind instrument", hi: "सुषिर (फूँक वाला)" },
          explanation: {
            en: "The shehnai is an auspicious wind instrument.",
            hi: "शहनाई फूँक से बजने वाला मंगल वाद्य है।"
          }
        },
        {
          id: "gk-class7-artculture-013",
          question: {
            en: "For which instrument was Pandit Ravi Shankar world famous?",
            hi: "पंडित रविशंकर किस वाद्य के लिए विश्वप्रसिद्ध थे?"
          },
          options: [
            { en: "The sitar", hi: "सितार" },
            { en: "The sarod", hi: "सरोद" },
            { en: "The santoor", hi: "संतूर" },
            { en: "The veena", hi: "वीणा" }
          ],
          correctAnswer: { en: "The sitar", hi: "सितार" },
          explanation: {
            en: "Pandit Ravi Shankar was a legendary sitar player.",
            hi: "पंडित रविशंकर महान सितार वादक थे।"
          }
        },
        {
          id: "gk-class7-artculture-014",
          question: {
            en: "With which instrument is Ustad Zakir Hussain associated?",
            hi: "उस्ताद जाकिर हुसैन किस वाद्य से जुड़े हैं?"
          },
          options: [
            { en: "The tabla", hi: "तबला" },
            { en: "The sitar", hi: "सितार" },
            { en: "The flute", hi: "बाँसुरी" },
            { en: "The sarangi", hi: "सारंगी" }
          ],
          correctAnswer: { en: "The tabla", hi: "तबला" },
          explanation: {
            en: "Ustad Zakir Hussain is a world-renowned tabla maestro.",
            hi: "उस्ताद जाकिर हुसैन विश्वप्रसिद्ध तबला वादक हैं।"
          }
        },
        {
          id: "gk-class7-artculture-015",
          question: {
            en: "Pandit Hariprasad Chaurasia is famous for which instrument?",
            hi: "पंडित हरिप्रसाद चौरसिया किस वाद्य के लिए प्रसिद्ध हैं?"
          },
          options: [
            { en: "The flute", hi: "बाँसुरी" },
            { en: "The tabla", hi: "तबला" },
            { en: "The veena", hi: "वीणा" },
            { en: "The sarod", hi: "सरोद" }
          ],
          correctAnswer: { en: "The flute", hi: "बाँसुरी" },
          explanation: {
            en: "He is a celebrated bansuri or flute player.",
            hi: "पंडित हरिप्रसाद चौरसिया प्रसिद्ध बाँसुरी वादक हैं।"
          }
        },
        {
          id: "gk-class7-artculture-016",
          question: {
            en: "How many basic notes are there in Indian classical music?",
            hi: "हिंदुस्तानी संगीत में स्वरों की संख्या कितनी है?"
          },
          options: [
            "7",
            "5",
            "8",
            "12"
          ],
          correctAnswer: "7",
          explanation: {
            en: "Sa, Re, Ga, Ma, Pa, Dha, Ni are the seven basic notes.",
            hi: "सा, रे, ग, म, प, ध, नि — सात शुद्ध स्वर होते हैं।"
          }
        },
        {
          id: "gk-class7-artculture-017",
          question: {
            en: "What does a 'raga' mean in Indian music?",
            hi: "भारतीय संगीत में 'राग' का क्या अर्थ है?"
          },
          options: [
            { en: "A defined arrangement of notes", hi: "स्वरों की निश्चित रचना" },
            { en: "A dance posture", hi: "नृत्य की मुद्रा" },
            { en: "A kind of instrument", hi: "वाद्य का प्रकार" },
            { en: "The title of a song", hi: "गीत का शीर्षक" }
          ],
          correctAnswer: { en: "A defined arrangement of notes", hi: "स्वरों की निश्चित रचना" },
          explanation: {
            en: "A raga is a fixed, expressive arrangement of notes.",
            hi: "राग स्वरों की एक निश्चित और भावपूर्ण रचना होती है।"
          }
        },
        {
          id: "gk-class7-artculture-018",
          question: {
            en: "What is 'taal' related to in Indian music?",
            hi: "'ताल' किससे संबंधित है?"
          },
          options: [
            { en: "Rhythm and the time cycle", hi: "लय और समय चक्र" },
            { en: "The lyrics", hi: "गीत के बोल" },
            { en: "The strings", hi: "वाद्य के तार" },
            { en: "The dancer's costume", hi: "नर्तक की पोशाक" }
          ],
          correctAnswer: { en: "Rhythm and the time cycle", hi: "लय और समय चक्र" },
          explanation: {
            en: "Taal is the rhythmic time cycle, such as Teentaal.",
            hi: "ताल संगीत का लयबद्ध समय चक्र है, जैसे तीन ताल।"
          }
        },
        {
          id: "gk-class7-artculture-019",
          question: {
            en: "What are the Ajanta caves mainly known for?",
            hi: "अजंता की गुफाओं की मुख्य विशेषता क्या है?"
          },
          options: [
            { en: "Buddhist wall paintings", hi: "बौद्ध भित्ति चित्र" },
            { en: "Jain sculptures", hi: "जैन मूर्तियाँ" },
            { en: "Mughal architecture", hi: "मुगल वास्तुकला" },
            { en: "Sikh shrines", hi: "सिख गुरुद्वारे" }
          ],
          correctAnswer: { en: "Buddhist wall paintings", hi: "बौद्ध भित्ति चित्र" },
          explanation: {
            en: "Ajanta is famed for its Buddhist murals.",
            hi: "अजंता की गुफाएँ बौद्ध भित्ति चित्रों के लिए प्रसिद्ध हैं।"
          }
        },
        {
          id: "gk-class7-artculture-020",
          question: {
            en: "The Ellora caves show art of which religions?",
            hi: "एलोरा की गुफाओं में किन धर्मों की कला मिलती है?"
          },
          options: [
            { en: "Hindu, Buddhist and Jain", hi: "हिंदू, बौद्ध और जैन" },
            { en: "Only Buddhist", hi: "केवल बौद्ध" },
            { en: "Only Jain", hi: "केवल जैन" },
            { en: "Only Hindu", hi: "केवल हिंदू" }
          ],
          correctAnswer: { en: "Hindu, Buddhist and Jain", hi: "हिंदू, बौद्ध और जैन" },
          explanation: {
            en: "Ellora shows the art of all three faiths side by side.",
            hi: "एलोरा तीनों धर्मों की सह-अस्तित्व वाली कला का उदाहरण है।"
          }
        },
        {
          id: "gk-class7-artculture-021",
          question: {
            en: "How was the famous Kailasa temple at Ellora made?",
            hi: "एलोरा का प्रसिद्ध कैलाश मंदिर किससे बना है?"
          },
          options: [
            { en: "Carved out of a single rock", hi: "एक ही चट्टान को तराशकर" },
            { en: "Built with bricks", hi: "ईंटों से जोड़कर" },
            { en: "Made of wood", hi: "लकड़ी से" },
            { en: "Assembled from marble slabs", hi: "संगमरमर की पट्टियों से" }
          ],
          correctAnswer: { en: "Carved out of a single rock", hi: "एक ही चट्टान को तराशकर" },
          explanation: {
            en: "The Kailasa temple was cut from one massive rock.",
            hi: "कैलाश मंदिर एक ही विशाल चट्टान को काटकर बनाया गया।"
          }
        },
        {
          id: "gk-class7-artculture-022",
          question: {
            en: "The Khajuraho temples are examples of which architectural style?",
            hi: "खजुराहो के मंदिर किस शैली की वास्तुकला के उदाहरण हैं?"
          },
          options: [
            { en: "The Nagara style", hi: "नागर शैली" },
            { en: "The Dravida style", hi: "द्रविड़ शैली" },
            { en: "The Indo-Islamic style", hi: "इंडो-इस्लामिक शैली" },
            { en: "The Gothic style", hi: "गोथिक शैली" }
          ],
          correctAnswer: { en: "The Nagara style", hi: "नागर शैली" },
          explanation: {
            en: "Khajuraho is a fine example of the north Indian Nagara style.",
            hi: "खजुराहो उत्तर भारतीय नागर शैली का उत्कृष्ट उदाहरण है।"
          }
        },
        {
          id: "gk-class7-artculture-023",
          question: {
            en: "What is the temple architecture style of South India called?",
            hi: "दक्षिण भारत के मंदिरों की वास्तुकला शैली क्या कहलाती है?"
          },
          options: [
            { en: "The Dravida style", hi: "द्रविड़ शैली" },
            { en: "The Nagara style", hi: "नागर शैली" },
            { en: "The Vesara style", hi: "वेसर शैली" },
            { en: "The Mughal style", hi: "मुगल शैली" }
          ],
          correctAnswer: { en: "The Dravida style", hi: "द्रविड़ शैली" },
          explanation: {
            en: "The Dravida style with tall gopurams marks South Indian temples.",
            hi: "ऊँचे गोपुरम वाली द्रविड़ शैली दक्षिण भारत की पहचान है।"
          }
        },
        {
          id: "gk-class7-artculture-024",
          question: {
            en: "Which dynasty built the Brihadeeswarar temple?",
            hi: "बृहदेश्वर मंदिर किस राजवंश ने बनवाया?"
          },
          options: [
            { en: "The Cholas", hi: "चोल" },
            { en: "The Mauryas", hi: "मौर्य" },
            { en: "The Guptas", hi: "गुप्त" },
            { en: "The Mughals", hi: "मुगल" }
          ],
          correctAnswer: { en: "The Cholas", hi: "चोल" },
          explanation: {
            en: "The Cholas built the Brihadeeswarar temple at Thanjavur.",
            hi: "तंजावुर का बृहदेश्वर मंदिर चोल राजाओं ने बनवाया।"
          }
        },
        {
          id: "gk-class7-artculture-025",
          question: {
            en: "What is the Konark Sun Temple shaped like?",
            hi: "कोणार्क सूर्य मंदिर की आकृति किस रूप में है?"
          },
          options: [
            { en: "A chariot", hi: "रथ" },
            { en: "A boat", hi: "नाव" },
            { en: "An elephant", hi: "हाथी" },
            { en: "A lotus", hi: "कमल" }
          ],
          correctAnswer: { en: "A chariot", hi: "रथ" },
          explanation: {
            en: "It is built as a chariot with giant wheels.",
            hi: "कोणार्क मंदिर विशाल पहियों वाले रथ के रूप में बना है।"
          }
        },
        {
          id: "gk-class7-artculture-026",
          question: {
            en: "The Taj Mahal is an example of which architectural style?",
            hi: "ताजमहल किस वास्तुकला शैली का उदाहरण है?"
          },
          options: [
            { en: "Mughal or Indo-Islamic", hi: "मुगल (इंडो-इस्लामिक)" },
            { en: "Dravida", hi: "द्रविड़" },
            { en: "Nagara", hi: "नागर" },
            { en: "Gothic", hi: "गोथिक" }
          ],
          correctAnswer: { en: "Mughal or Indo-Islamic", hi: "मुगल (इंडो-इस्लामिक)" },
          explanation: {
            en: "The Taj Mahal is a masterpiece of Mughal architecture.",
            hi: "ताजमहल मुगल वास्तुकला का श्रेष्ठ उदाहरण है।"
          }
        },
        {
          id: "gk-class7-artculture-027",
          question: {
            en: "Who founded Fatehpur Sikri?",
            hi: "'फतेहपुर सीकरी' किसने बसाया था?"
          },
          options: [
            { en: "Akbar", hi: "अकबर" },
            { en: "Shah Jahan", hi: "शाहजहाँ" },
            { en: "Babur", hi: "बाबर" },
            { en: "Aurangzeb", hi: "औरंगजेब" }
          ],
          correctAnswer: { en: "Akbar", hi: "अकबर" },
          explanation: {
            en: "Akbar built Fatehpur Sikri as his capital.",
            hi: "अकबर ने फतेहपुर सीकरी को अपनी राजधानी के रूप में बसाया।"
          }
        },
        {
          id: "gk-class7-artculture-028",
          question: {
            en: "Where is the Buland Darwaza located?",
            hi: "'बुलंद दरवाजा' कहाँ स्थित है?"
          },
          options: [
            { en: "Fatehpur Sikri", hi: "फतेहपुर सीकरी" },
            { en: "Delhi", hi: "दिल्ली" },
            { en: "Agra Fort", hi: "आगरा किला" },
            { en: "Jaipur", hi: "जयपुर" }
          ],
          correctAnswer: { en: "Fatehpur Sikri", hi: "फतेहपुर सीकरी" },
          explanation: {
            en: "The Buland Darwaza stands at Fatehpur Sikri.",
            hi: "बुलंद दरवाजा फतेहपुर सीकरी में है।"
          }
        },
        {
          id: "gk-class7-artculture-029",
          question: {
            en: "Madhubani painting is the folk art of which state?",
            hi: "मधुबनी चित्रकला किस राज्य की लोककला है?"
          },
          options: [
            { en: "Bihar", hi: "बिहार" },
            { en: "Odisha", hi: "ओडिशा" },
            { en: "Assam", hi: "असम" },
            { en: "Gujarat", hi: "गुजरात" }
          ],
          correctAnswer: { en: "Bihar", hi: "बिहार" },
          explanation: {
            en: "This Mithila art form comes from Bihar.",
            hi: "मिथिला क्षेत्र की यह चित्रकला बिहार की पहचान है।"
          }
        },
        {
          id: "gk-class7-artculture-030",
          question: {
            en: "Tanjore painting belongs to which state?",
            hi: "'तंजौर चित्रकला' किस राज्य से संबंधित है?"
          },
          options: [
            { en: "Tamil Nadu", hi: "तमिलनाडु" },
            { en: "Kerala", hi: "केरल" },
            { en: "Karnataka", hi: "कर्नाटक" },
            { en: "Andhra Pradesh", hi: "आंध्र प्रदेश" }
          ],
          correctAnswer: { en: "Tamil Nadu", hi: "तमिलनाडु" },
          explanation: {
            en: "Tanjore painting with gold foil comes from Tamil Nadu.",
            hi: "स्वर्ण पत्र के प्रयोग वाली तंजौर चित्रकला तमिलनाडु की है।"
          }
        },
        {
          id: "gk-class7-artculture-031",
          question: {
            en: "Gond painting is the tribal art of which state?",
            hi: "'गोंड चित्रकला' किस राज्य की जनजातीय कला है?"
          },
          options: [
            { en: "Madhya Pradesh", hi: "मध्य प्रदेश" },
            { en: "Punjab", hi: "पंजाब" },
            { en: "Haryana", hi: "हरियाणा" },
            { en: "Goa", hi: "गोवा" }
          ],
          correctAnswer: { en: "Madhya Pradesh", hi: "मध्य प्रदेश" },
          explanation: {
            en: "Gond painting is a tribal art of Madhya Pradesh.",
            hi: "गोंड चित्रकला मध्य प्रदेश की जनजातीय कला है।"
          }
        },
        {
          id: "gk-class7-artculture-032",
          question: {
            en: "Kalamkari art belongs to which state?",
            hi: "'कलमकारी' कला किस राज्य से संबंधित है?"
          },
          options: [
            { en: "Andhra Pradesh", hi: "आंध्र प्रदेश" },
            { en: "Punjab", hi: "पंजाब" },
            { en: "Assam", hi: "असम" },
            { en: "Himachal Pradesh", hi: "हिमाचल प्रदेश" }
          ],
          correctAnswer: { en: "Andhra Pradesh", hi: "आंध्र प्रदेश" },
          explanation: {
            en: "Kalamkari, drawn on cloth with a pen, is from Andhra Pradesh.",
            hi: "कपड़े पर कलम से बनने वाली कलमकारी आंध्र प्रदेश की कला है।"
          }
        },
        {
          id: "gk-class7-artculture-033",
          question: {
            en: "Pashmina shawls are famous from which region?",
            hi: "'पश्मीना शॉल' किस क्षेत्र की प्रसिद्ध है?"
          },
          options: [
            { en: "Kashmir", hi: "कश्मीर" },
            { en: "Kerala", hi: "केरल" },
            { en: "Odisha", hi: "ओडिशा" },
            { en: "Goa", hi: "गोवा" }
          ],
          correctAnswer: { en: "Kashmir", hi: "कश्मीर" },
          explanation: {
            en: "Pashmina wool shawls are world famous from Kashmir.",
            hi: "पश्मीना ऊन की शॉल कश्मीर की विश्वप्रसिद्ध कला है।"
          }
        },
        {
          id: "gk-class7-artculture-034",
          question: {
            en: "Bandhani tie-and-dye is popular in which states?",
            hi: "'बांधनी' कला किन राज्यों में प्रचलित है?"
          },
          options: [
            { en: "Gujarat and Rajasthan", hi: "गुजरात और राजस्थान" },
            { en: "Assam and Manipur", hi: "असम और मणिपुर" },
            { en: "Kerala and Tamil Nadu", hi: "केरल और तमिलनाडु" },
            { en: "Punjab and Haryana", hi: "पंजाब और हरियाणा" }
          ],
          correctAnswer: { en: "Gujarat and Rajasthan", hi: "गुजरात और राजस्थान" },
          explanation: {
            en: "Bandhani is a famous dyeing craft of Gujarat and Rajasthan.",
            hi: "बांधनी गुजरात और राजस्थान की प्रसिद्ध रंगाई कला है।"
          }
        },
        {
          id: "gk-class7-artculture-035",
          question: {
            en: "What is Kanchipuram famous for?",
            hi: "'कांचीपुरम' किसके लिए प्रसिद्ध है?"
          },
          options: [
            { en: "Silk sarees", hi: "रेशमी साड़ियाँ" },
            { en: "Wooden toys", hi: "लकड़ी के खिलौने" },
            { en: "Brassware", hi: "पीतल के बर्तन" },
            { en: "Carpets", hi: "कालीन" }
          ],
          correctAnswer: { en: "Silk sarees", hi: "रेशमी साड़ियाँ" },
          explanation: {
            en: "Kanchipuram in Tamil Nadu is famous for silk sarees.",
            hi: "तमिलनाडु का कांचीपुरम रेशमी साड़ियों के लिए विश्वप्रसिद्ध है।"
          }
        },
        {
          id: "gk-class7-artculture-036",
          question: {
            en: "Mysore is famous for which craft?",
            hi: "'मैसूर' किस कला के लिए प्रसिद्ध है?"
          },
          options: [
            { en: "Sandalwood carving and silk", hi: "चंदन की नक्काशी और रेशम" },
            { en: "Ice sculpture", hi: "बर्फ की मूर्तियाँ" },
            { en: "Glass bangles", hi: "काँच की चूड़ियाँ" },
            { en: "Leather shoes", hi: "चमड़े के जूते" }
          ],
          correctAnswer: { en: "Sandalwood carving and silk", hi: "चंदन की नक्काशी और रेशम" },
          explanation: {
            en: "Mysore is known for sandalwood and silk.",
            hi: "मैसूर चंदन और रेशम के लिए प्रसिद्ध है।"
          }
        },
        {
          id: "gk-class7-artculture-037",
          question: {
            en: "Moradabad is famous for which craft?",
            hi: "'मुरादाबाद' किस शिल्प के लिए प्रसिद्ध है?"
          },
          options: [
            { en: "Brassware", hi: "पीतल का काम" },
            { en: "Silk", hi: "रेशम" },
            { en: "Carpets", hi: "कालीन" },
            { en: "Pottery", hi: "मिट्टी के बर्तन" }
          ],
          correctAnswer: { en: "Brassware", hi: "पीतल का काम" },
          explanation: {
            en: "Moradabad in Uttar Pradesh is called the brass city.",
            hi: "उत्तर प्रदेश का मुरादाबाद पीतल नगरी कहलाता है।"
          }
        },
        {
          id: "gk-class7-artculture-038",
          question: {
            en: "On which epic is Ramlila based?",
            hi: "'रामलीला' किस महाकाव्य पर आधारित है?"
          },
          options: [
            { en: "The Ramayana", hi: "रामायण" },
            { en: "The Mahabharata", hi: "महाभारत" },
            { en: "Meghaduta", hi: "मेघदूत" },
            { en: "The Panchatantra", hi: "पंचतंत्र" }
          ],
          correctAnswer: { en: "The Ramayana", hi: "रामायण" },
          explanation: {
            en: "Ramlila enacts the story of the Ramayana.",
            hi: "रामलीला रामायण की कथा का मंचन है।"
          }
        },
        {
          id: "gk-class7-artculture-039",
          question: {
            en: "Koodiyattam is the ancient Sanskrit theatre of which state?",
            hi: "'कुडियाट्टम' किस राज्य का प्राचीन संस्कृत नाट्य है?"
          },
          options: [
            { en: "Kerala", hi: "केरल" },
            { en: "Karnataka", hi: "कर्नाटक" },
            { en: "Odisha", hi: "ओडिशा" },
            { en: "Bengal", hi: "बंगाल" }
          ],
          correctAnswer: { en: "Kerala", hi: "केरल" },
          explanation: {
            en: "Koodiyattam is Kerala's ancient Sanskrit theatre.",
            hi: "कुडियाट्टम केरल का प्राचीन संस्कृत नाट्य रूप है।"
          }
        },
        {
          id: "gk-class7-artculture-040",
          question: {
            en: "The Nautanki folk theatre mainly belongs to which region?",
            hi: "'नौटंकी' लोकनाट्य मुख्यतः किस क्षेत्र का है?"
          },
          options: [
            { en: "North India", hi: "उत्तर भारत" },
            { en: "South India", hi: "दक्षिण भारत" },
            { en: "North-east India", hi: "पूर्वोत्तर भारत" },
            { en: "The western coast", hi: "पश्चिमी तट" }
          ],
          correctAnswer: { en: "North India", hi: "उत्तर भारत" },
          explanation: {
            en: "Nautanki is a popular folk theatre of North India.",
            hi: "नौटंकी उत्तर भारत का लोकप्रिय लोकनाट्य है।"
          }
        },
        {
          id: "gk-class7-artculture-041",
          question: {
            en: "The Tamasha folk theatre belongs to which state?",
            hi: "'तमाशा' लोकनाट्य किस राज्य का है?"
          },
          options: [
            { en: "Maharashtra", hi: "महाराष्ट्र" },
            { en: "Gujarat", hi: "गुजरात" },
            { en: "Bihar", hi: "बिहार" },
            { en: "Punjab", hi: "पंजाब" }
          ],
          correctAnswer: { en: "Maharashtra", hi: "महाराष्ट्र" },
          explanation: {
            en: "Tamasha is Maharashtra's traditional folk theatre.",
            hi: "तमाशा महाराष्ट्र का पारंपरिक लोकनाट्य है।"
          }
        },
        {
          id: "gk-class7-artculture-042",
          question: {
            en: "With which state is the Bhavai folk theatre linked?",
            hi: "'भवाई' लोकनाट्य किस राज्य से जुड़ा है?"
          },
          options: [
            { en: "Gujarat", hi: "गुजरात" },
            { en: "Odisha", hi: "ओडिशा" },
            { en: "Assam", hi: "असम" },
            { en: "Kerala", hi: "केरल" }
          ],
          correctAnswer: { en: "Gujarat", hi: "गुजरात" },
          explanation: {
            en: "Bhavai is a traditional folk theatre of Gujarat.",
            hi: "भवाई गुजरात का पारंपरिक लोकनाट्य है।"
          }
        },
        {
          id: "gk-class7-artculture-043",
          question: {
            en: "The Sangeet Natak Akademi is the national academy for what?",
            hi: "भारत में 'संगीत नाटक अकादमी' किस क्षेत्र की राष्ट्रीय संस्था है?"
          },
          options: [
            { en: "Music, dance and drama", hi: "संगीत, नृत्य और नाटक" },
            { en: "Painting and sculpture", hi: "चित्रकला और मूर्तिकला" },
            { en: "Literature", hi: "साहित्य" },
            { en: "Cinema", hi: "फिल्म" }
          ],
          correctAnswer: { en: "Music, dance and drama", hi: "संगीत, नृत्य और नाटक" },
          explanation: {
            en: "It promotes music, dance and drama.",
            hi: "यह संगीत, नृत्य और नाटक के विकास के लिए बनी संस्था है।"
          }
        },
        {
          id: "gk-class7-artculture-044",
          question: {
            en: "Which field does the Lalit Kala Akademi belong to?",
            hi: "'ललित कला अकादमी' किस क्षेत्र से संबंधित है?"
          },
          options: [
            { en: "Visual arts such as painting and sculpture", hi: "दृश्य कला (चित्रकला, मूर्तिकला)" },
            { en: "Music", hi: "संगीत" },
            { en: "Literature", hi: "साहित्य" },
            { en: "Sports", hi: "खेल" }
          ],
          correctAnswer: { en: "Visual arts such as painting and sculpture", hi: "दृश्य कला (चित्रकला, मूर्तिकला)" },
          explanation: {
            en: "It is the national academy for the visual arts.",
            hi: "ललित कला अकादमी दृश्य कलाओं की राष्ट्रीय संस्था है।"
          }
        },
        {
          id: "gk-class7-artculture-045",
          question: {
            en: "Which is India's highest award in cinema?",
            hi: "भारत का सर्वोच्च फिल्म सम्मान कौन-सा है?"
          },
          options: [
            { en: "The Dadasaheb Phalke Award", hi: "दादा साहब फाल्के पुरस्कार" },
            { en: "The Bharat Ratna", hi: "भारत रत्न" },
            { en: "The Padma Shri", hi: "पद्मश्री" },
            { en: "The Sahitya Akademi Award", hi: "साहित्य अकादमी" }
          ],
          correctAnswer: { en: "The Dadasaheb Phalke Award", hi: "दादा साहब फाल्के पुरस्कार" },
          explanation: {
            en: "The Dadasaheb Phalke Award is Indian cinema's highest honour.",
            hi: "दादा साहब फाल्के पुरस्कार भारतीय सिनेमा का सर्वोच्च सम्मान है।"
          }
        },
        {
          id: "gk-class7-artculture-046",
          question: {
            en: "Who is called the father of Indian cinema?",
            hi: "भारतीय सिनेमा के जनक किसे कहा जाता है?"
          },
          options: [
            { en: "Dadasaheb Phalke", hi: "दादा साहब फाल्के" },
            { en: "Satyajit Ray", hi: "सत्यजित राय" },
            { en: "Raj Kapoor", hi: "राज कपूर" },
            { en: "V. Shantaram", hi: "वी. शांताराम" }
          ],
          correctAnswer: { en: "Dadasaheb Phalke", hi: "दादा साहब फाल्के" },
          explanation: {
            en: "Dadasaheb Phalke made India's first feature film.",
            hi: "दादा साहब फाल्के ने भारत की पहली फीचर फिल्म बनाई।"
          }
        },
        {
          id: "gk-class7-artculture-047",
          question: {
            en: "Which was India's first feature film?",
            hi: "भारत की पहली फीचर फिल्म कौन-सी थी?"
          },
          options: [
            { en: "Raja Harishchandra", hi: "राजा हरिश्चंद्र" },
            { en: "Alam Ara", hi: "आलम आरा" },
            { en: "Mughal-e-Azam", hi: "मुगल-ए-आजम" },
            { en: "Pather Panchali", hi: "पथेर पांचाली" }
          ],
          correctAnswer: { en: "Raja Harishchandra", hi: "राजा हरिश्चंद्र" },
          explanation: {
            en: "'Raja Harishchandra' of 1913 was India's first feature film.",
            hi: "1913 में बनी 'राजा हरिश्चंद्र' भारत की पहली फीचर फिल्म थी।"
          }
        },
        {
          id: "gk-class7-artculture-048",
          question: {
            en: "Which was India's first talkie film?",
            hi: "भारत की पहली बोलती फिल्म कौन-सी थी?"
          },
          options: [
            { en: "Alam Ara", hi: "आलम आरा" },
            { en: "Raja Harishchandra", hi: "राजा हरिश्चंद्र" },
            { en: "Kismet", hi: "किस्मत" },
            { en: "Achhut Kanya", hi: "अछूत कन्या" }
          ],
          correctAnswer: { en: "Alam Ara", hi: "आलम आरा" },
          explanation: {
            en: "'Alam Ara' of 1931 was India's first talking film.",
            hi: "1931 की 'आलम आरा' भारत की पहली सवाक् फिल्म थी।"
          }
        },
        {
          id: "gk-class7-artculture-049",
          question: {
            en: "Who directed the film 'Pather Panchali'?",
            hi: "'पथेर पांचाली' फिल्म के निर्देशक कौन थे?"
          },
          options: [
            { en: "Satyajit Ray", hi: "सत्यजित राय" },
            { en: "Ritwik Ghatak", hi: "ऋत्विक घटक" },
            { en: "Mrinal Sen", hi: "मृणाल सेन" },
            { en: "Bimal Roy", hi: "बिमल रॉय" }
          ],
          correctAnswer: { en: "Satyajit Ray", hi: "सत्यजित राय" },
          explanation: {
            en: "Satyajit Ray directed this world-famous film.",
            hi: "सत्यजित राय ने यह विश्वप्रसिद्ध फिल्म बनाई।"
          }
        },
        {
          id: "gk-class7-artculture-050",
          question: {
            en: "In which state is the Khajuraho Dance Festival held?",
            hi: "'खजुराहो नृत्य महोत्सव' किस राज्य में होता है?"
          },
          options: [
            { en: "Madhya Pradesh", hi: "मध्य प्रदेश" },
            { en: "Rajasthan", hi: "राजस्थान" },
            { en: "Odisha", hi: "ओडिशा" },
            { en: "Tamil Nadu", hi: "तमिलनाडु" }
          ],
          correctAnswer: { en: "Madhya Pradesh", hi: "मध्य प्रदेश" },
          explanation: {
            en: "This classical dance festival takes place at Khajuraho in Madhya Pradesh.",
            hi: "यह शास्त्रीय नृत्य महोत्सव मध्य प्रदेश के खजुराहो में होता है।"
          }
        }
          ]
        },
        {
          id: "computer-technology",
          name: {
            en: "Computer & Technology",
            hi: "कंप्यूटर एवं तकनीक"
          },
          questions: [
        {
          id: "gk-class7-computertechnology-001",
          question: {
            en: "Which unit of a computer performs calculations?",
            hi: "कंप्यूटर की पाँच मुख्य इकाइयों में से कौन गणना करती है?"
          },
          options: [
            { en: "The Arithmetic Logic Unit", hi: "अंकगणितीय तर्क इकाई (ALU)" },
            { en: "The monitor", hi: "मॉनिटर" },
            { en: "The printer", hi: "प्रिंटर" },
            { en: "The keyboard", hi: "कीबोर्ड" }
          ],
          correctAnswer: { en: "The Arithmetic Logic Unit", hi: "अंकगणितीय तर्क इकाई (ALU)" },
          explanation: {
            en: "The ALU handles all calculations and logical comparisons.",
            hi: "ALU सभी गणनाएँ और तार्किक तुलनाएँ करता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-002",
          question: {
            en: "Which part of the CPU directs all other parts?",
            hi: "CPU के किस भाग को नियंत्रण इकाई कहते हैं?"
          },
          options: [
            { en: "The control unit", hi: "कंट्रोल यूनिट" },
            { en: "The ALU", hi: "ALU" },
            { en: "A register", hi: "रजिस्टर" },
            { en: "The bus", hi: "बस" }
          ],
          correctAnswer: { en: "The control unit", hi: "कंट्रोल यूनिट" },
          explanation: {
            en: "The control unit directs and coordinates all parts.",
            hi: "कंट्रोल यूनिट सभी भागों को निर्देश देकर नियंत्रित करती है।"
          }
        },
        {
          id: "gk-class7-computertechnology-003",
          question: {
            en: "Which of these is the largest memory unit?",
            hi: "कंप्यूटर की सबसे बड़ी मेमोरी इकाई निम्न में कौन-सी है?"
          },
          options: [
            "Terabyte",
            "Gigabyte",
            "Megabyte",
            "Kilobyte"
          ],
          correctAnswer: "Terabyte",
          explanation: {
            en: "The order is KB < MB < GB < TB.",
            hi: "क्रम इस प्रकार है: KB < MB < GB < TB।"
          }
        },
        {
          id: "gk-class7-computertechnology-004",
          question: {
            en: "How many gigabytes make one terabyte?",
            hi: "1 टेराबाइट में कितने गीगाबाइट होते हैं?"
          },
          options: [
            "1024",
            "1000000",
            "100",
            "512"
          ],
          correctAnswer: "1024",
          explanation: {
            en: "1 TB equals 1024 GB.",
            hi: "1 TB = 1024 GB।"
          }
        },
        {
          id: "gk-class7-computertechnology-005",
          question: {
            en: "What is primary memory also called?",
            hi: "प्राथमिक मेमोरी का दूसरा नाम क्या है?"
          },
          options: [
            { en: "Main memory", hi: "मुख्य मेमोरी" },
            { en: "External memory", hi: "बाह्य मेमोरी" },
            { en: "Backup memory", hi: "बैकअप मेमोरी" },
            { en: "Cloud storage", hi: "क्लाउड" }
          ],
          correctAnswer: { en: "Main memory", hi: "मुख्य मेमोरी" },
          explanation: {
            en: "RAM and ROM form the primary or main memory.",
            hi: "RAM और ROM प्राथमिक अथवा मुख्य मेमोरी कहलाती हैं।"
          }
        },
        {
          id: "gk-class7-computertechnology-006",
          question: {
            en: "Which of these is a secondary storage device?",
            hi: "निम्न में कौन द्वितीयक भंडारण उपकरण है?"
          },
          options: [
            { en: "A hard disk", hi: "हार्ड डिस्क" },
            { en: "RAM", hi: "RAM" },
            { en: "The CPU", hi: "CPU" },
            { en: "The ALU", hi: "ALU" }
          ],
          correctAnswer: { en: "A hard disk", hi: "हार्ड डिस्क" },
          explanation: {
            en: "Hard disks, pen drives and CDs are secondary storage.",
            hi: "हार्ड डिस्क, पेन ड्राइव और CD द्वितीयक भंडारण हैं।"
          }
        },
        {
          id: "gk-class7-computertechnology-007",
          question: {
            en: "What is the process of starting a computer called?",
            hi: "कंप्यूटर के आरंभ होने की प्रक्रिया को क्या कहते हैं?"
          },
          options: [
            { en: "Booting", hi: "बूटिंग" },
            { en: "Shutting down", hi: "शटडाउन" },
            { en: "Formatting", hi: "फॉर्मेटिंग" },
            { en: "Scanning", hi: "स्कैनिंग" }
          ],
          correctAnswer: { en: "Booting", hi: "बूटिंग" },
          explanation: {
            en: "Booting is when the computer starts and loads the operating system.",
            hi: "कंप्यूटर चालू होकर ऑपरेटिंग सिस्टम लोड करने की क्रिया बूटिंग है।"
          }
        },
        {
          id: "gk-class7-computertechnology-008",
          question: {
            en: "What is the main job of an operating system?",
            hi: "ऑपरेटिंग सिस्टम का मुख्य कार्य क्या है?"
          },
          options: [
            { en: "Managing hardware and software", hi: "हार्डवेयर और सॉफ्टवेयर का प्रबंधन" },
            { en: "Only drawing pictures", hi: "केवल चित्र बनाना" },
            { en: "Only playing songs", hi: "केवल गाने बजाना" },
            { en: "Only printing", hi: "केवल छपाई करना" }
          ],
          correctAnswer: { en: "Managing hardware and software", hi: "हार्डवेयर और सॉफ्टवेयर का प्रबंधन" },
          explanation: {
            en: "An operating system manages all the computer's resources.",
            hi: "ऑपरेटिंग सिस्टम कंप्यूटर के सभी संसाधनों का प्रबंधन करता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-009",
          question: {
            en: "Which of these is not an operating system?",
            hi: "निम्न में कौन ऑपरेटिंग सिस्टम नहीं है?"
          },
          options: [
            { en: "MS Excel", hi: "एमएस एक्सेल" },
            { en: "Windows", hi: "विंडोज" },
            { en: "Linux", hi: "लिनक्स" },
            { en: "Android", hi: "एंड्रॉयड" }
          ],
          correctAnswer: { en: "MS Excel", hi: "एमएस एक्सेल" },
          explanation: {
            en: "MS Excel is application software, not an operating system.",
            hi: "एमएस एक्सेल एक अनुप्रयोग सॉफ्टवेयर है, ऑपरेटिंग सिस्टम नहीं।"
          }
        },
        {
          id: "gk-class7-computertechnology-010",
          question: {
            en: "Which is a major operating system used in smartphones?",
            hi: "स्मार्टफोन में प्रयुक्त एक प्रमुख ऑपरेटिंग सिस्टम कौन-सा है?"
          },
          options: [
            { en: "Android", hi: "एंड्रॉयड" },
            { en: "MS Word", hi: "एमएस वर्ड" },
            { en: "Photoshop", hi: "फोटोशॉप" },
            { en: "Chrome", hi: "क्रोम" }
          ],
          correctAnswer: { en: "Android", hi: "एंड्रॉयड" },
          explanation: {
            en: "Android is a popular mobile operating system.",
            hi: "एंड्रॉयड मोबाइल फोनों का लोकप्रिय ऑपरेटिंग सिस्टम है।"
          }
        },
        {
          id: "gk-class7-computertechnology-011",
          question: {
            en: "What is a language used to write computer programs called?",
            hi: "कंप्यूटर प्रोग्राम लिखने की भाषा को क्या कहते हैं?"
          },
          options: [
            { en: "A programming language", hi: "प्रोग्रामिंग भाषा" },
            { en: "A mother tongue", hi: "मातृभाषा" },
            { en: "An official language", hi: "राजभाषा" },
            { en: "A shorthand script", hi: "सांकेतिक लिपि" }
          ],
          correctAnswer: { en: "A programming language", hi: "प्रोग्रामिंग भाषा" },
          explanation: {
            en: "Python, Java and C are examples of programming languages.",
            hi: "पायथन, जावा और C प्रोग्रामिंग भाषाओं के उदाहरण हैं।"
          }
        },
        {
          id: "gk-class7-computertechnology-012",
          question: {
            en: "Which of these is a programming language?",
            hi: "निम्न में कौन एक प्रोग्रामिंग भाषा है?"
          },
          options: [
            { en: "Python", hi: "पायथन" },
            { en: "Windows", hi: "विंडोज" },
            { en: "Chrome", hi: "क्रोम" },
            { en: "Paint", hi: "पेंट" }
          ],
          correctAnswer: { en: "Python", hi: "पायथन" },
          explanation: {
            en: "Python is a popular programming language.",
            hi: "पायथन एक लोकप्रिय प्रोग्रामिंग भाषा है।"
          }
        },
        {
          id: "gk-class7-computertechnology-013",
          question: {
            en: "What converts a high-level language into machine language?",
            hi: "उच्चस्तरीय भाषा को मशीनी भाषा में बदलने वाला प्रोग्राम क्या कहलाता है?"
          },
          options: [
            { en: "A compiler", hi: "कंपाइलर" },
            { en: "A monitor", hi: "मॉनिटर" },
            { en: "A scanner", hi: "स्कैनर" },
            { en: "A browser", hi: "ब्राउज़र" }
          ],
          correctAnswer: { en: "A compiler", hi: "कंपाइलर" },
          explanation: {
            en: "A compiler or interpreter translates code into machine language.",
            hi: "कंपाइलर या इंटरप्रेटर कोड को मशीनी भाषा में बदलता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-014",
          question: {
            en: "Which two digits does a computer understand?",
            hi: "कंप्यूटर केवल किन दो अंकों को समझता है?"
          },
          options: [
            { en: "0 and 1", hi: "0 और 1" },
            { en: "1 and 2", hi: "1 और 2" },
            { en: "0 and 9", hi: "0 और 9" },
            { en: "2 and 5", hi: "2 और 5" }
          ],
          correctAnswer: { en: "0 and 1", hi: "0 और 1" },
          explanation: {
            en: "Computers work on the binary digits 0 and 1.",
            hi: "कंप्यूटर द्विआधारी (बाइनरी) भाषा 0 और 1 पर कार्य करता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-015",
          question: {
            en: "What does a 'bug' mean in computing?",
            hi: "'बग' का कंप्यूटर में क्या अर्थ है?"
          },
          options: [
            { en: "An error in a program", hi: "प्रोग्राम की त्रुटि" },
            { en: "A type of keyboard", hi: "एक प्रकार का कीबोर्ड" },
            { en: "Fast internet", hi: "तेज इंटरनेट" },
            { en: "A new file", hi: "नई फाइल" }
          ],
          correctAnswer: { en: "An error in a program", hi: "प्रोग्राम की त्रुटि" },
          explanation: {
            en: "An error in a program is a bug; fixing it is debugging.",
            hi: "प्रोग्राम में आई त्रुटि को बग कहते हैं और उसे दूर करना डिबगिंग।"
          }
        },
        {
          id: "gk-class7-computertechnology-016",
          question: {
            en: "What is the address of a website on the internet called?",
            hi: "इंटरनेट पर किसी वेबसाइट के पते को क्या कहते हैं?"
          },
          options: [
            "URL",
            "CPU",
            "RAM",
            "USB"
          ],
          correctAnswer: "URL",
          explanation: {
            en: "URL stands for Uniform Resource Locator.",
            hi: "URL का अर्थ यूनिफॉर्म रिसोर्स लोकेटर है।"
          }
        },
        {
          id: "gk-class7-computertechnology-017",
          question: {
            en: "What is the full form of HTTP?",
            hi: "HTTP का पूरा नाम क्या है?"
          },
          options: [
            { en: "Hypertext Transfer Protocol", hi: "हाइपरटेक्स्ट ट्रांसफर प्रोटोकॉल" },
            { en: "High Text Transfer Program", hi: "हाई टेक्स्ट ट्रांसफर प्रोग्राम" },
            { en: "Hyper Tool Transfer Protocol", hi: "हाइपर टूल ट्रांसफर प्रोटोकॉल" },
            { en: "Home Text Transmission Protocol", hi: "होम टेक्स्ट ट्रांसमिशन प्रोटोकॉल" }
          ],
          correctAnswer: { en: "Hypertext Transfer Protocol", hi: "हाइपरटेक्स्ट ट्रांसफर प्रोटोकॉल" },
          explanation: {
            en: "HTTP is the set of rules for sending information on the web.",
            hi: "HTTP वेब पर सूचना भेजने का नियम-समूह है।"
          }
        },
        {
          id: "gk-class7-computertechnology-018",
          question: {
            en: "What is the first page of a website called?",
            hi: "वेबसाइट के पहले पृष्ठ को क्या कहते हैं?"
          },
          options: [
            { en: "The home page", hi: "होम पेज" },
            { en: "The web server", hi: "वेब सर्वर" },
            { en: "The browser", hi: "ब्राउज़र" },
            { en: "A download", hi: "डाउनलोड" }
          ],
          correctAnswer: { en: "The home page", hi: "होम पेज" },
          explanation: {
            en: "The first page you see is the home page.",
            hi: "वेबसाइट खोलने पर दिखने वाला पहला पृष्ठ होम पेज है।"
          }
        },
        {
          id: "gk-class7-computertechnology-019",
          question: {
            en: "What is bringing a file from the internet to your computer called?",
            hi: "इंटरनेट से फाइल अपने कंप्यूटर में लेना क्या कहलाता है?"
          },
          options: [
            { en: "Downloading", hi: "डाउनलोड" },
            { en: "Uploading", hi: "अपलोड" },
            { en: "Formatting", hi: "फॉर्मेट" },
            { en: "Deleting", hi: "डिलीट" }
          ],
          correctAnswer: { en: "Downloading", hi: "डाउनलोड" },
          explanation: {
            en: "Fetching a file to your device is downloading.",
            hi: "इंटरनेट से अपने उपकरण में फाइल लेना डाउनलोड कहलाता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-020",
          question: {
            en: "What is sending a file from your computer to the internet called?",
            hi: "अपने कंप्यूटर से इंटरनेट पर फाइल भेजना क्या कहलाता है?"
          },
          options: [
            { en: "Uploading", hi: "अपलोड" },
            { en: "Downloading", hi: "डाउनलोड" },
            { en: "Rebooting", hi: "रीबूट" },
            { en: "Scanning", hi: "स्कैन" }
          ],
          correctAnswer: { en: "Uploading", hi: "अपलोड" },
          explanation: {
            en: "Sending a file out to the internet is uploading.",
            hi: "अपने उपकरण से इंटरनेट पर फाइल भेजना अपलोड कहलाता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-021",
          question: {
            en: "What does a search engine do?",
            hi: "'सर्च इंजन' का कार्य क्या है?"
          },
          options: [
            { en: "Finds information on the internet", hi: "इंटरनेट पर जानकारी खोजना" },
            { en: "Cleans the computer", hi: "कंप्यूटर की सफाई करना" },
            { en: "Prints pictures", hi: "चित्र छापना" },
            { en: "Saves electricity", hi: "बिजली बचाना" }
          ],
          correctAnswer: { en: "Finds information on the internet", hi: "इंटरनेट पर जानकारी खोजना" },
          explanation: {
            en: "A search engine finds information from keywords.",
            hi: "सर्च इंजन कीवर्ड के आधार पर सूचना खोजता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-022",
          question: {
            en: "Which is the smallest type of computer network?",
            hi: "कंप्यूटर नेटवर्क का सबसे छोटा रूप कौन-सा है?"
          },
          options: [
            "LAN",
            "WAN",
            "MAN",
            "Internet"
          ],
          correctAnswer: "LAN",
          explanation: {
            en: "A LAN covers a single room or building.",
            hi: "LAN (लोकल एरिया नेटवर्क) एक भवन या कक्ष तक सीमित होता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-023",
          question: {
            en: "What is the full form of WAN?",
            hi: "WAN का पूरा नाम क्या है?"
          },
          options: [
            { en: "Wide Area Network", hi: "वाइड एरिया नेटवर्क" },
            { en: "World Area Network", hi: "वर्ल्ड एरिया नेटवर्क" },
            { en: "Web Access Network", hi: "वेब एक्सेस नेटवर्क" },
            { en: "Wireless Area Node", hi: "वायरलेस एरिया नोड" }
          ],
          correctAnswer: { en: "Wide Area Network", hi: "वाइड एरिया नेटवर्क" },
          explanation: {
            en: "A WAN connects a very large geographical area.",
            hi: "WAN बहुत बड़े भौगोलिक क्षेत्र को जोड़ता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-024",
          question: {
            en: "Which device connects computers in a network?",
            hi: "कंप्यूटरों को आपस में जोड़ने वाले उपकरण का उदाहरण कौन-सा है?"
          },
          options: [
            { en: "A router", hi: "राउटर" },
            { en: "A printer", hi: "प्रिंटर" },
            { en: "A speaker", hi: "स्पीकर" },
            { en: "A monitor", hi: "मॉनिटर" }
          ],
          correctAnswer: { en: "A router", hi: "राउटर" },
          explanation: {
            en: "Routers and switches connect devices in a network.",
            hi: "राउटर और स्विच नेटवर्क में उपकरणों को जोड़ते हैं।"
          }
        },
        {
          id: "gk-class7-computertechnology-025",
          question: {
            en: "What is the main advantage of Wi-Fi?",
            hi: "'वाई-फाई' का मुख्य लाभ क्या है?"
          },
          options: [
            { en: "Connecting to the internet without wires", hi: "बिना तार के इंटरनेट जोड़ना" },
            { en: "Generating electricity", hi: "बिजली उत्पन्न करना" },
            { en: "Printing files", hi: "फाइल छापना" },
            { en: "Erasing data", hi: "डेटा मिटाना" }
          ],
          correctAnswer: { en: "Connecting to the internet without wires", hi: "बिना तार के इंटरनेट जोड़ना" },
          explanation: {
            en: "Wi-Fi links devices to the internet wirelessly.",
            hi: "वाई-फाई बेतार तरीके से उपकरणों को इंटरनेट से जोड़ता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-026",
          question: {
            en: "What is the best protection against computer viruses?",
            hi: "कंप्यूटर वायरस से बचाव का सबसे अच्छा उपाय क्या है?"
          },
          options: [
            { en: "Using updated antivirus software", hi: "अद्यतन एंटीवायरस का प्रयोग" },
            { en: "Keeping the computer off", hi: "कंप्यूटर बंद रखना" },
            { en: "Cleaning the screen", hi: "स्क्रीन साफ करना" },
            { en: "Changing the keyboard", hi: "कीबोर्ड बदलना" }
          ],
          correctAnswer: { en: "Using updated antivirus software", hi: "अद्यतन एंटीवायरस का प्रयोग" },
          explanation: {
            en: "Updated antivirus detects and removes viruses.",
            hi: "अद्यतन एंटीवायरस वायरस को पहचानकर हटाता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-027",
          question: {
            en: "What is 'phishing' related to?",
            hi: "'फिशिंग' किससे संबंधित है?"
          },
          options: [
            { en: "Tricking people into revealing private data", hi: "धोखे से निजी जानकारी चुराना" },
            { en: "A fishing game", hi: "मछली पकड़ने के खेल" },
            { en: "Printing files", hi: "फाइल छापने" },
            { en: "Faster internet", hi: "तेज इंटरनेट" }
          ],
          correctAnswer: { en: "Tricking people into revealing private data", hi: "धोखे से निजी जानकारी चुराना" },
          explanation: {
            en: "Phishing uses fake messages to steal passwords and similar data.",
            hi: "नकली संदेशों से पासवर्ड आदि चुराने की कोशिश फिशिंग कहलाती है।"
          }
        },
        {
          id: "gk-class7-computertechnology-028",
          question: {
            en: "What should a safe password be like?",
            hi: "ऑनलाइन सुरक्षा के लिए पासवर्ड कैसा होना चाहिए?"
          },
          options: [
            { en: "Long, hard to guess and never shared", hi: "लंबा और कठिन, किसी से साझा न किया गया" },
            { en: "Your own name", hi: "अपना नाम" },
            { en: "Your date of birth", hi: "जन्मतिथि" },
            { en: "Something simple like 1234", hi: "1234 जैसा सरल" }
          ],
          correctAnswer: { en: "Long, hard to guess and never shared", hi: "लंबा और कठिन, किसी से साझा न किया गया" },
          explanation: {
            en: "A strong password mixes letters, digits and symbols.",
            hi: "मजबूत पासवर्ड में अक्षर, अंक और चिह्न होने चाहिए।"
          }
        },
        {
          id: "gk-class7-computertechnology-029",
          question: {
            en: "What does cloud storage mean?",
            hi: "'क्लाउड स्टोरेज' का क्या अर्थ है?"
          },
          options: [
            { en: "Storing data on internet servers", hi: "इंटरनेट सर्वर पर डेटा रखना" },
            { en: "Keeping data in the clouds", hi: "बादलों में डेटा रखना" },
            { en: "Keeping data on a pen drive", hi: "पेन ड्राइव में रखना" },
            { en: "Writing data on paper", hi: "कागज पर लिखना" }
          ],
          correctAnswer: { en: "Storing data on internet servers", hi: "इंटरनेट सर्वर पर डेटा रखना" },
          explanation: {
            en: "Cloud data sits on remote servers and can be reached from anywhere.",
            hi: "क्लाउड में डेटा दूरस्थ सर्वरों पर सुरक्षित रहता है और कहीं से देखा जा सकता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-030",
          question: {
            en: "What does e-commerce mean?",
            hi: "'ई-कॉमर्स' का क्या अर्थ है?"
          },
          options: [
            { en: "Doing business over the internet", hi: "इंटरनेट के माध्यम से व्यापार" },
            { en: "Trading electricity", hi: "बिजली का व्यापार" },
            { en: "Sending letters by post", hi: "डाक से पत्र भेजना" },
            { en: "Manufacturing computers", hi: "कंप्यूटर बनाना" }
          ],
          correctAnswer: { en: "Doing business over the internet", hi: "इंटरनेट के माध्यम से व्यापार" },
          explanation: {
            en: "Buying and selling online is e-commerce.",
            hi: "ऑनलाइन खरीद-बिक्री ई-कॉमर्स कहलाती है।"
          }
        },
        {
          id: "gk-class7-computertechnology-031",
          question: {
            en: "What is UPI used for?",
            hi: "'यूपीआई' का उपयोग किसलिए होता है?"
          },
          options: [
            { en: "Digital payments", hi: "डिजिटल भुगतान" },
            { en: "Editing photos", hi: "चित्र संपादन" },
            { en: "Listening to songs", hi: "गाने सुनने" },
            { en: "Printing files", hi: "फाइल छापने" }
          ],
          correctAnswer: { en: "Digital payments", hi: "डिजिटल भुगतान" },
          explanation: {
            en: "UPI lets people send money instantly by phone.",
            hi: "यूपीआई से मोबाइल द्वारा तुरंत पैसे भेजे जा सकते हैं।"
          }
        },
        {
          id: "gk-class7-computertechnology-032",
          question: {
            en: "What does 'artificial intelligence' mean?",
            hi: "'आर्टिफिशियल इंटेलिजेंस' का हिंदी अर्थ क्या है?"
          },
          options: [
            { en: "Machine-made intelligence", hi: "कृत्रिम बुद्धिमत्ता" },
            { en: "Natural human intelligence", hi: "प्राकृतिक बुद्धि" },
            { en: "Fast internet", hi: "तेज इंटरनेट" },
            { en: "A large computer", hi: "बड़ा कंप्यूटर" }
          ],
          correctAnswer: { en: "Machine-made intelligence", hi: "कृत्रिम बुद्धिमत्ता" },
          explanation: {
            en: "AI makes machines able to learn and make decisions.",
            hi: "मशीनों को सोचने-सीखने योग्य बनाना कृत्रिम बुद्धिमत्ता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-033",
          question: {
            en: "What does a 3D printer do?",
            hi: "'3D प्रिंटर' किस काम आता है?"
          },
          options: [
            { en: "Creates three-dimensional objects", hi: "त्रिविमीय वस्तुएँ बनाना" },
            { en: "Prints only on paper", hi: "केवल कागज छापना" },
            { en: "Scans pictures", hi: "चित्र स्कैन करना" },
            { en: "Records sound", hi: "ध्वनि रिकॉर्ड करना" }
          ],
          correctAnswer: { en: "Creates three-dimensional objects", hi: "त्रिविमीय वस्तुएँ बनाना" },
          explanation: {
            en: "A 3D printer builds a solid object layer by layer.",
            hi: "3D प्रिंटर परत दर परत ठोस वस्तु बनाता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-034",
          question: {
            en: "Why are robots used in industry?",
            hi: "रोबोट का प्रयोग उद्योगों में क्यों किया जाता है?"
          },
          options: [
            { en: "To do hard, repetitive work quickly and accurately", hi: "कठिन और दोहराव वाले काम तेजी से करने" },
            { en: "To generate electricity", hi: "बिजली बनाने के लिए" },
            { en: "To grow food", hi: "भोजन उगाने के लिए" },
            { en: "To cause rainfall", hi: "वर्षा कराने के लिए" }
          ],
          correctAnswer: { en: "To do hard, repetitive work quickly and accurately", hi: "कठिन और दोहराव वाले काम तेजी से करने" },
          explanation: {
            en: "Robots do not tire and repeat tasks accurately.",
            hi: "रोबोट थकते नहीं और सटीकता से बार-बार वही काम कर सकते हैं।"
          }
        },
        {
          id: "gk-class7-computertechnology-035",
          question: {
            en: "What is special about open source software?",
            hi: "'ओपन सोर्स सॉफ्टवेयर' की क्या विशेषता है?"
          },
          options: [
            { en: "Its source code is freely available", hi: "इसका कोड सबके लिए उपलब्ध होता है" },
            { en: "It is always expensive", hi: "वह सदैव महँगा होता है" },
            { en: "It runs without a computer", hi: "वह बिना कंप्यूटर चलता है" },
            { en: "Only governments may use it", hi: "वह केवल सरकार चला सकती है" }
          ],
          correctAnswer: { en: "Its source code is freely available", hi: "इसका कोड सबके लिए उपलब्ध होता है" },
          explanation: {
            en: "Anyone may view and improve the code of software like Linux.",
            hi: "लिनक्स जैसे ओपन सोर्स सॉफ्टवेयर का कोड कोई भी देख-सुधार सकता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-036",
          question: {
            en: "What does a scanner produce?",
            hi: "स्कैनर द्वारा बनाई गई फाइल किस प्रकार की होती है?"
          },
          options: [
            { en: "A digital copy of printed material", hi: "कागज की सामग्री की डिजिटल प्रति" },
            { en: "A printed paper copy", hi: "कागज की छपी प्रति" },
            { en: "A sound recording", hi: "ध्वनि रिकॉर्डिंग" },
            { en: "A video", hi: "वीडियो" }
          ],
          correctAnswer: { en: "A digital copy of printed material", hi: "कागज की सामग्री की डिजिटल प्रति" },
          explanation: {
            en: "A scanner turns printed matter into a digital file.",
            hi: "स्कैनर कागज पर छपी सामग्री को डिजिटल रूप में बदलता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-037",
          question: {
            en: "Where are OMR sheets used?",
            hi: "'OMR' शीट का प्रयोग कहाँ होता है?"
          },
          options: [
            { en: "In multiple-choice examinations", hi: "बहुविकल्पीय परीक्षाओं में" },
            { en: "In music recording", hi: "संगीत रिकॉर्डिंग में" },
            { en: "In cooking", hi: "खाना पकाने में" },
            { en: "In farming", hi: "खेती में" }
          ],
          correctAnswer: { en: "In multiple-choice examinations", hi: "बहुविकल्पीय परीक्षाओं में" },
          explanation: {
            en: "OMR machines quickly read bubble-marked answer sheets.",
            hi: "OMR मशीन गोले भरे उत्तर पत्रक तेजी से जाँचती है।"
          }
        },
        {
          id: "gk-class7-computertechnology-038",
          question: {
            en: "A barcode reader belongs to which category of device?",
            hi: "'बारकोड' पढ़ने वाला उपकरण किस श्रेणी में आता है?"
          },
          options: [
            { en: "An input device", hi: "इनपुट उपकरण" },
            { en: "An output device", hi: "आउटपुट उपकरण" },
            { en: "A storage device", hi: "भंडारण उपकरण" },
            { en: "A processor", hi: "प्रोसेसर" }
          ],
          correctAnswer: { en: "An input device", hi: "इनपुट उपकरण" },
          explanation: {
            en: "It feeds information into the computer, so it is an input device.",
            hi: "बारकोड रीडर सूचना कंप्यूटर में भेजता है, अतः इनपुट उपकरण है।"
          }
        },
        {
          id: "gk-class7-computertechnology-039",
          question: {
            en: "Which device works as both input and output?",
            hi: "निम्न में कौन इनपुट और आउटपुट दोनों का काम करता है?"
          },
          options: [
            { en: "A touchscreen", hi: "टचस्क्रीन" },
            { en: "A keyboard", hi: "कीबोर्ड" },
            { en: "A printer", hi: "प्रिंटर" },
            { en: "A scanner", hi: "स्कैनर" }
          ],
          correctAnswer: { en: "A touchscreen", hi: "टचस्क्रीन" },
          explanation: {
            en: "A touchscreen both displays output and accepts touch input.",
            hi: "टचस्क्रीन दिखाती भी है और स्पर्श से निर्देश भी लेती है।"
          }
        },
        {
          id: "gk-class7-computertechnology-040",
          question: {
            en: "In e-mail, what does 'CC' mean?",
            hi: "'ई-मेल' में 'CC' का क्या अर्थ है?"
          },
          options: [
            { en: "Carbon copy, sending a copy to others", hi: "कार्बन कॉपी — अन्य लोगों को प्रति भेजना" },
            { en: "Computer code", hi: "कंप्यूटर कोड" },
            { en: "Clear cache", hi: "क्लियर कैश" },
            { en: "Call centre", hi: "कॉल सेंटर" }
          ],
          correctAnswer: { en: "Carbon copy, sending a copy to others", hi: "कार्बन कॉपी — अन्य लोगों को प्रति भेजना" },
          explanation: {
            en: "CC sends the same message to additional recipients.",
            hi: "CC से वही संदेश अन्य प्राप्तकर्ताओं को भी भेजा जाता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-041",
          question: {
            en: "Which key is commonly used to rename a file in Windows?",
            hi: "फाइल का नाम बदलने के लिए विंडोज में सामान्यतः कौन-सी कुंजी दबाई जाती है?"
          },
          options: [
            "F2",
            "F5",
            "F1",
            "F12"
          ],
          correctAnswer: "F2",
          explanation: {
            en: "Pressing F2 lets you rename the selected file.",
            hi: "F2 दबाने पर चयनित फाइल का नाम बदला जा सकता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-042",
          question: {
            en: "What is the shortcut to print a document?",
            hi: "किसी दस्तावेज को छापने का शॉर्टकट क्या है?"
          },
          options: [
            "Ctrl + P",
            "Ctrl + S",
            "Ctrl + C",
            "Ctrl + N"
          ],
          correctAnswer: "Ctrl + P",
          explanation: {
            en: "Ctrl + P opens the print command.",
            hi: "Ctrl + P छपाई का आदेश देता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-043",
          question: {
            en: "What is the usual shortcut to create a new file?",
            hi: "नई फाइल बनाने का सामान्य शॉर्टकट क्या है?"
          },
          options: [
            "Ctrl + N",
            "Ctrl + O",
            "Ctrl + W",
            "Ctrl + Q"
          ],
          correctAnswer: "Ctrl + N",
          explanation: {
            en: "Ctrl + N opens a new file or document.",
            hi: "Ctrl + N से नई फाइल या दस्तावेज खुलता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-044",
          question: {
            en: "What is the shortcut to find a word in a document?",
            hi: "किसी शब्द को खोजने का शॉर्टकट क्या है?"
          },
          options: [
            "Ctrl + F",
            "Ctrl + G",
            "Ctrl + H",
            "Ctrl + J"
          ],
          correctAnswer: "Ctrl + F",
          explanation: {
            en: "Ctrl + F opens the find box.",
            hi: "Ctrl + F खोज (find) बॉक्स खोलता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-045",
          question: {
            en: "What is the shortcut to make text bold in MS Word?",
            hi: "एमएस वर्ड में शब्द को मोटा (बोल्ड) करने का शॉर्टकट क्या है?"
          },
          options: [
            "Ctrl + B",
            "Ctrl + I",
            "Ctrl + U",
            "Ctrl + D"
          ],
          correctAnswer: "Ctrl + B",
          explanation: {
            en: "Ctrl + B makes the selected text bold.",
            hi: "Ctrl + B चयनित शब्दों को मोटा करता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-046",
          question: {
            en: "What is an MS Excel file called?",
            hi: "एमएस एक्सेल की फाइल को क्या कहते हैं?"
          },
          options: [
            { en: "A workbook", hi: "वर्कबुक" },
            { en: "A document", hi: "दस्तावेज" },
            { en: "A presentation", hi: "प्रस्तुति" },
            { en: "A database", hi: "डेटाबेस" }
          ],
          correctAnswer: { en: "A workbook", hi: "वर्कबुक" },
          explanation: {
            en: "An Excel file is a workbook containing several worksheets.",
            hi: "एक्सेल फाइल वर्कबुक कहलाती है, जिसमें कई वर्कशीट होती हैं।"
          }
        },
        {
          id: "gk-class7-computertechnology-047",
          question: {
            en: "Which program is used to make presentations?",
            hi: "प्रस्तुति (प्रेजेंटेशन) बनाने के लिए कौन-सा प्रोग्राम प्रयोग होता है?"
          },
          options: [
            { en: "PowerPoint", hi: "पावरपॉइंट" },
            { en: "Excel", hi: "एक्सेल" },
            { en: "Notepad", hi: "नोटपैड" },
            { en: "Paint", hi: "पेंट" }
          ],
          correctAnswer: { en: "PowerPoint", hi: "पावरपॉइंट" },
          explanation: {
            en: "MS PowerPoint creates slide-based presentations.",
            hi: "एमएस पावरपॉइंट स्लाइड आधारित प्रस्तुति बनाता है।"
          }
        },
        {
          id: "gk-class7-computertechnology-048",
          question: {
            en: "What is each page in PowerPoint called?",
            hi: "पावरपॉइंट में प्रत्येक पृष्ठ को क्या कहते हैं?"
          },
          options: [
            { en: "A slide", hi: "स्लाइड" },
            { en: "A sheet", hi: "शीट" },
            { en: "A page", hi: "पेज" },
            { en: "A frame", hi: "फ्रेम" }
          ],
          correctAnswer: { en: "A slide", hi: "स्लाइड" },
          explanation: {
            en: "Each page in PowerPoint is a slide.",
            hi: "पावरपॉइंट के प्रत्येक पृष्ठ को स्लाइड कहते हैं।"
          }
        },
        {
          id: "gk-class7-computertechnology-049",
          question: {
            en: "In what is a computer processor's speed measured?",
            hi: "कंप्यूटर की गति किसमें मापी जाती है?"
          },
          options: [
            { en: "Hertz, such as GHz", hi: "हर्ट्ज़ (GHz)" },
            { en: "Bytes", hi: "बाइट" },
            { en: "Pixels", hi: "पिक्सल" },
            { en: "Watts", hi: "वाट" }
          ],
          correctAnswer: { en: "Hertz, such as GHz", hi: "हर्ट्ज़ (GHz)" },
          explanation: {
            en: "Processor speed is measured in gigahertz.",
            hi: "प्रोसेसर की गति गीगाहर्ट्ज़ में मापी जाती है।"
          }
        },
        {
          id: "gk-class7-computertechnology-050",
          question: {
            en: "What is the main feature of a supercomputer?",
            hi: "'सुपर कंप्यूटर' की मुख्य विशेषता क्या है?"
          },
          options: [
            { en: "Extremely fast computing power", hi: "अत्यंत तेज गणना क्षमता" },
            { en: "Very small size", hi: "बहुत छोटा आकार" },
            { en: "Very low price", hi: "बहुत कम कीमत" },
            { en: "Running without electricity", hi: "बिना बिजली चलना" }
          ],
          correctAnswer: { en: "Extremely fast computing power", hi: "अत्यंत तेज गणना क्षमता" },
          explanation: {
            en: "Supercomputers handle huge tasks such as weather forecasting.",
            hi: "सुपर कंप्यूटर मौसम पूर्वानुमान जैसे बड़े कार्यों के लिए प्रयोग होते हैं।"
          }
        }
          ]
        },
        {
          id: "environment-wildlife",
          name: {
            en: "Environment & Wildlife",
            hi: "पर्यावरण एवं वन्यजीव"
          },
          questions: [
        {
          id: "gk-class7-environmentwildlife-001",
          question: {
            en: "What is an ecosystem?",
            hi: "पारिस्थितिक तंत्र (इकोसिस्टम) किसे कहते हैं?"
          },
          options: [
            { en: "Living things interacting with their surroundings", hi: "जीवों और उनके पर्यावरण की पारस्परिक व्यवस्था" },
            { en: "Only a group of trees", hi: "केवल पेड़ों का समूह" },
            { en: "Only a body of water", hi: "केवल जल का भंडार" },
            { en: "Only a layer of soil", hi: "केवल मिट्टी की परत" }
          ],
          correctAnswer: { en: "Living things interacting with their surroundings", hi: "जीवों और उनके पर्यावरण की पारस्परिक व्यवस्था" },
          explanation: {
            en: "Biotic and abiotic parts interacting form an ecosystem.",
            hi: "जैविक और अजैविक घटकों की पारस्परिक क्रिया पारिस्थितिक तंत्र बनाती है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-002",
          question: {
            en: "What are green plants called in a food chain?",
            hi: "खाद्य श्रृंखला में हरे पौधे क्या कहलाते हैं?"
          },
          options: [
            { en: "Producers", hi: "उत्पादक" },
            { en: "Consumers", hi: "उपभोक्ता" },
            { en: "Decomposers", hi: "अपघटक" },
            { en: "Parasites", hi: "परजीवी" }
          ],
          correctAnswer: { en: "Producers", hi: "उत्पादक" },
          explanation: {
            en: "Green plants make their own food, so they are producers.",
            hi: "हरे पौधे स्वयं भोजन बनाते हैं, इसलिए उत्पादक कहलाते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-003",
          question: {
            en: "What are organisms that break down dead matter called?",
            hi: "मृत जीवों को सड़ाकर मिट्टी में मिलाने वाले जीव क्या कहलाते हैं?"
          },
          options: [
            { en: "Decomposers", hi: "अपघटक" },
            { en: "Producers", hi: "उत्पादक" },
            { en: "Herbivores", hi: "शाकाहारी" },
            { en: "Carnivores", hi: "मांसाहारी" }
          ],
          correctAnswer: { en: "Decomposers", hi: "अपघटक" },
          explanation: {
            en: "Bacteria and fungi are decomposers.",
            hi: "जीवाणु और कवक अपघटक होते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-004",
          question: {
            en: "What is formed when several food chains interconnect?",
            hi: "खाद्य श्रृंखलाओं के आपस में जुड़ने से क्या बनता है?"
          },
          options: [
            { en: "A food web", hi: "खाद्य जाल" },
            { en: "A food pyramid", hi: "खाद्य पिरामिड" },
            { en: "The water cycle", hi: "जल चक्र" },
            { en: "The nitrogen cycle", hi: "नाइट्रोजन चक्र" }
          ],
          correctAnswer: { en: "A food web", hi: "खाद्य जाल" },
          explanation: {
            en: "Many interlinked food chains form a food web.",
            hi: "अनेक खाद्य श्रृंखलाओं का जाल खाद्य जाल कहलाता है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-005",
          question: {
            en: "In the water cycle, what follows evaporation?",
            hi: "जल चक्र में वाष्पन के बाद कौन-सी क्रिया होती है?"
          },
          options: [
            { en: "Condensation", hi: "संघनन" },
            { en: "Precipitation", hi: "वर्षा" },
            { en: "Absorption", hi: "अवशोषण" },
            { en: "Runoff", hi: "अपवाह" }
          ],
          correctAnswer: { en: "Condensation", hi: "संघनन" },
          explanation: {
            en: "Vapour rises, cools and condenses into clouds.",
            hi: "वाष्प ऊपर जाकर ठंडी होकर संघनित होती है और बादल बनते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-006",
          question: {
            en: "What is the main effect of greenhouse gases?",
            hi: "ग्रीनहाउस गैसों का मुख्य प्रभाव क्या है?"
          },
          options: [
            { en: "Raising the Earth's temperature", hi: "पृथ्वी का तापमान बढ़ाना" },
            { en: "Stopping rainfall", hi: "वर्षा रोकना" },
            { en: "Forming soil", hi: "मिट्टी बनाना" },
            { en: "Increasing oxygen", hi: "ऑक्सीजन बढ़ाना" }
          ],
          correctAnswer: { en: "Raising the Earth's temperature", hi: "पृथ्वी का तापमान बढ़ाना" },
          explanation: {
            en: "They trap heat and cause global warming.",
            hi: "ये गैसें ऊष्मा रोककर वैश्विक तापन बढ़ाती हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-007",
          question: {
            en: "Which of these is a greenhouse gas?",
            hi: "निम्न में कौन ग्रीनहाउस गैस है?"
          },
          options: [
            { en: "Methane", hi: "मीथेन" },
            { en: "Nitrogen", hi: "नाइट्रोजन" },
            { en: "Argon", hi: "आर्गन" },
            { en: "Helium", hi: "हीलियम" }
          ],
          correctAnswer: { en: "Methane", hi: "मीथेन" },
          explanation: {
            en: "Methane and carbon dioxide are major greenhouse gases.",
            hi: "मीथेन और कार्बन डाइऑक्साइड प्रमुख ग्रीनहाउस गैसें हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-008",
          question: {
            en: "Which chemicals damage the ozone layer?",
            hi: "ओजोन परत का क्षय किन रसायनों से होता है?"
          },
          options: [
            { en: "Chlorofluorocarbons or CFCs", hi: "क्लोरोफ्लोरोकार्बन (CFC)" },
            { en: "Oxygen", hi: "ऑक्सीजन" },
            { en: "Nitrogen", hi: "नाइट्रोजन" },
            { en: "Water vapour", hi: "जलवाष्प" }
          ],
          correctAnswer: { en: "Chlorofluorocarbons or CFCs", hi: "क्लोरोफ्लोरोकार्बन (CFC)" },
          explanation: {
            en: "CFCs used in refrigerators and sprays destroy ozone.",
            hi: "रेफ्रिजरेटर और स्प्रे में प्रयुक्त CFC ओजोन को नष्ट करते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-009",
          question: {
            en: "What does 'carbon footprint' mean?",
            hi: "'कार्बन फुटप्रिंट' का क्या अर्थ है?"
          },
          options: [
            { en: "The total greenhouse gas released by our activities", hi: "हमारी गतिविधियों से निकली कुल ग्रीनहाउस गैस" },
            { en: "A coal mine", hi: "कोयले की खान" },
            { en: "Marks left by feet", hi: "पैरों के निशान" },
            { en: "The colour of carbon", hi: "कार्बन का रंग" }
          ],
          correctAnswer: { en: "The total greenhouse gas released by our activities", hi: "हमारी गतिविधियों से निकली कुल ग्रीनहाउस गैस" },
          explanation: {
            en: "It is the total carbon released because of what we do.",
            hi: "हमारे कार्यों से निकलने वाली कुल कार्बन गैस कार्बन फुटप्रिंट कहलाती है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-010",
          question: {
            en: "What is the main benefit of rainwater harvesting?",
            hi: "वर्षा जल संचयन का मुख्य लाभ क्या है?"
          },
          options: [
            { en: "It recharges groundwater", hi: "भूजल स्तर बढ़ता है" },
            { en: "It causes more rainfall", hi: "वर्षा अधिक होती है" },
            { en: "It makes soil barren", hi: "मिट्टी बंजर होती है" },
            { en: "It raises the temperature", hi: "तापमान बढ़ता है" }
          ],
          correctAnswer: { en: "It recharges groundwater", hi: "भूजल स्तर बढ़ता है" },
          explanation: {
            en: "Stored rainwater recharges groundwater and eases scarcity.",
            hi: "संचित वर्षा जल भूजल स्तर बढ़ाता है और जल संकट घटाता है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-011",
          question: {
            en: "Which is India's first national park?",
            hi: "भारत का पहला राष्ट्रीय उद्यान कौन-सा है?"
          },
          options: [
            { en: "Jim Corbett", hi: "जिम कॉर्बेट" },
            { en: "Kaziranga", hi: "काजीरंगा" },
            { en: "Gir", hi: "गिर" },
            { en: "Ranthambore", hi: "रणथंभौर" }
          ],
          correctAnswer: { en: "Jim Corbett", hi: "जिम कॉर्बेट" },
          explanation: {
            en: "Jim Corbett in Uttarakhand is India's first national park.",
            hi: "उत्तराखंड का जिम कॉर्बेट भारत का पहला राष्ट्रीय उद्यान है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-012",
          question: {
            en: "In which state is Kaziranga National Park?",
            hi: "काजीरंगा राष्ट्रीय उद्यान किस राज्य में है?"
          },
          options: [
            { en: "Assam", hi: "असम" },
            { en: "Odisha", hi: "ओडिशा" },
            { en: "Bihar", hi: "बिहार" },
            { en: "Manipur", hi: "मणिपुर" }
          ],
          correctAnswer: { en: "Assam", hi: "असम" },
          explanation: {
            en: "Kaziranga is in Assam, famous for the one-horned rhino.",
            hi: "काजीरंगा असम में है और एक सींग वाले गैंडे के लिए प्रसिद्ध है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-013",
          question: {
            en: "Gir forest is the only natural home of which animal?",
            hi: "गिर वन किस जानवर का एकमात्र प्राकृतिक आवास है?"
          },
          options: [
            { en: "The Asiatic lion", hi: "एशियाई शेर" },
            { en: "The tiger", hi: "बाघ" },
            { en: "The rhinoceros", hi: "गैंडा" },
            { en: "The elephant", hi: "हाथी" }
          ],
          correctAnswer: { en: "The Asiatic lion", hi: "एशियाई शेर" },
          explanation: {
            en: "Gir in Gujarat is the sole natural habitat of Asiatic lions.",
            hi: "गुजरात का गिर वन एशियाई शेरों का एकमात्र प्राकृतिक आवास है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-014",
          question: {
            en: "In which state is Ranthambore National Park?",
            hi: "रणथंभौर राष्ट्रीय उद्यान किस राज्य में है?"
          },
          options: [
            { en: "Rajasthan", hi: "राजस्थान" },
            { en: "Gujarat", hi: "गुजरात" },
            { en: "Madhya Pradesh", hi: "मध्य प्रदेश" },
            { en: "Haryana", hi: "हरियाणा" }
          ],
          correctAnswer: { en: "Rajasthan", hi: "राजस्थान" },
          explanation: {
            en: "Ranthambore is a famous tiger reserve in Rajasthan.",
            hi: "रणथंभौर राजस्थान में स्थित प्रसिद्ध बाघ अभयारण्य है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-015",
          question: {
            en: "In which state is the Periyar Wildlife Sanctuary?",
            hi: "पेरियार वन्यजीव अभयारण्य किस राज्य में है?"
          },
          options: [
            { en: "Kerala", hi: "केरल" },
            { en: "Karnataka", hi: "कर्नाटक" },
            { en: "Tamil Nadu", hi: "तमिलनाडु" },
            { en: "Goa", hi: "गोवा" }
          ],
          correctAnswer: { en: "Kerala", hi: "केरल" },
          explanation: {
            en: "Periyar is in Kerala and known for elephants.",
            hi: "पेरियार केरल में है और हाथियों के लिए प्रसिद्ध है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-016",
          question: {
            en: "In which year was Project Elephant launched?",
            hi: "'प्रोजेक्ट एलिफेंट' किस वर्ष आरंभ हुआ?"
          },
          options: [
            "1992",
            "1973",
            "1985",
            "2005"
          ],
          correctAnswer: "1992",
          explanation: {
            en: "Project Elephant began in 1992 to protect elephants.",
            hi: "हाथियों के संरक्षण हेतु प्रोजेक्ट एलिफेंट 1992 में शुरू हुआ।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-017",
          question: {
            en: "What is the main difference between a national park and a sanctuary?",
            hi: "राष्ट्रीय उद्यान और अभयारण्य में मुख्य अंतर क्या है?"
          },
          options: [
            { en: "A national park has stricter protection", hi: "राष्ट्रीय उद्यान में सुरक्षा अधिक कड़ी होती है" },
            { en: "A sanctuary is always larger", hi: "अभयारण्य बड़ा होता है" },
            { en: "They are exactly the same", hi: "दोनों बिल्कुल समान हैं" },
            { en: "Hunting is allowed in a national park", hi: "राष्ट्रीय उद्यान में शिकार की छूट है" }
          ],
          correctAnswer: { en: "A national park has stricter protection", hi: "राष्ट्रीय उद्यान में सुरक्षा अधिक कड़ी होती है" },
          explanation: {
            en: "National parks restrict human activity more strictly.",
            hi: "राष्ट्रीय उद्यान में मानवीय गतिविधियों पर अधिक कड़े प्रतिबंध होते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-018",
          question: {
            en: "What does a 'biodiversity hotspot' mean?",
            hi: "'जैव विविधता हॉटस्पॉट' का क्या अर्थ है?"
          },
          options: [
            { en: "A region rich in species but under threat", hi: "अत्यधिक जैव विविधता वाला संकटग्रस्त क्षेत्र" },
            { en: "A very hot place", hi: "बहुत गर्म स्थान" },
            { en: "A desert region", hi: "रेगिस्तानी क्षेत्र" },
            { en: "An urban area", hi: "शहरी क्षेत्र" }
          ],
          correctAnswer: { en: "A region rich in species but under threat", hi: "अत्यधिक जैव विविधता वाला संकटग्रस्त क्षेत्र" },
          explanation: {
            en: "The Western Ghats and Eastern Himalayas are Indian hotspots.",
            hi: "पश्चिमी घाट और पूर्वी हिमालय भारत के जैव विविधता हॉटस्पॉट हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-019",
          question: {
            en: "What is recorded in the Red Data Book?",
            hi: "'रेड डेटा बुक' में क्या दर्ज होता है?"
          },
          options: [
            { en: "A list of threatened species", hi: "संकटग्रस्त प्रजातियों की सूची" },
            { en: "A list of rivers", hi: "नदियों की सूची" },
            { en: "A list of mountains", hi: "पर्वतों की सूची" },
            { en: "A list of cities", hi: "शहरों की सूची" }
          ],
          correctAnswer: { en: "A list of threatened species", hi: "संकटग्रस्त प्रजातियों की सूची" },
          explanation: {
            en: "It records species at risk of extinction.",
            hi: "रेड डेटा बुक में विलुप्ति के खतरे वाली प्रजातियाँ दर्ज होती हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-020",
          question: {
            en: "Which of these is an endangered Indian bird?",
            hi: "निम्न में कौन विलुप्तप्राय भारतीय पक्षी है?"
          },
          options: [
            { en: "The Great Indian Bustard", hi: "ग्रेट इंडियन बस्टर्ड (गोडावण)" },
            { en: "The crow", hi: "कौआ" },
            { en: "The pigeon", hi: "कबूतर" },
            { en: "A young sparrow", hi: "गौरैया का बच्चा" }
          ],
          correctAnswer: { en: "The Great Indian Bustard", hi: "ग्रेट इंडियन बस्टर्ड (गोडावण)" },
          explanation: {
            en: "The Great Indian Bustard is critically endangered.",
            hi: "गोडावण अत्यंत संकटग्रस्त भारतीय पक्षी है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-021",
          question: {
            en: "What are migratory birds?",
            hi: "'प्रवासी पक्षी' किसे कहते हैं?"
          },
          options: [
            { en: "Birds that travel long distances with the seasons", hi: "जो मौसम के अनुसार लंबी दूरी तय करते हैं" },
            { en: "Birds that cannot fly", hi: "जो उड़ नहीं सकते" },
            { en: "Birds active only at night", hi: "जो केवल रात में जागते हैं" },
            { en: "Birds that are domesticated", hi: "जो पालतू होते हैं" }
          ],
          correctAnswer: { en: "Birds that travel long distances with the seasons", hi: "जो मौसम के अनुसार लंबी दूरी तय करते हैं" },
          explanation: {
            en: "Birds like the Siberian crane visit India as seasons change.",
            hi: "साइबेरियन सारस जैसे पक्षी मौसम बदलने पर भारत आते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-022",
          question: {
            en: "What is Keoladeo National Park famous for?",
            hi: "केवलादेव राष्ट्रीय उद्यान किसके लिए प्रसिद्ध है?"
          },
          options: [
            { en: "Its birds", hi: "पक्षियों के लिए" },
            { en: "Its tigers", hi: "बाघों के लिए" },
            { en: "Its rhinos", hi: "गैंडों के लिए" },
            { en: "Its camels", hi: "ऊँटों के लिए" }
          ],
          correctAnswer: { en: "Its birds", hi: "पक्षियों के लिए" },
          explanation: {
            en: "Keoladeo at Bharatpur in Rajasthan is a famous bird sanctuary.",
            hi: "राजस्थान का केवलादेव (भरतपुर) पक्षी अभयारण्य के रूप में प्रसिद्ध है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-023",
          question: {
            en: "What is special about mangrove forests?",
            hi: "मैंग्रोव वनों की क्या विशेषता होती है?"
          },
          options: [
            { en: "They grow in salty water and protect the coast", hi: "वे खारे पानी में उगते हैं और तट की रक्षा करते हैं" },
            { en: "They grow in deserts", hi: "वे रेगिस्तान में उगते हैं" },
            { en: "They grow on snow", hi: "वे बर्फ में उगते हैं" },
            { en: "They grow on mountain tops", hi: "वे पहाड़ों की चोटी पर उगते हैं" }
          ],
          correctAnswer: { en: "They grow in salty water and protect the coast", hi: "वे खारे पानी में उगते हैं और तट की रक्षा करते हैं" },
          explanation: {
            en: "Mangroves shield coasts from storms and erosion.",
            hi: "मैंग्रोव तटीय क्षेत्रों को तूफान और कटाव से बचाते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-024",
          question: {
            en: "What is one major consequence of global warming?",
            hi: "'ग्लोबल वार्मिंग' का एक प्रमुख परिणाम क्या है?"
          },
          options: [
            { en: "Melting glaciers and rising sea levels", hi: "ग्लेशियरों का पिघलना और समुद्र स्तर बढ़ना" },
            { en: "The Sun going out", hi: "सूर्य का बुझ जाना" },
            { en: "The Earth stopping", hi: "पृथ्वी का रुक जाना" },
            { en: "The Moon moving away", hi: "चंद्रमा का हटना" }
          ],
          correctAnswer: { en: "Melting glaciers and rising sea levels", hi: "ग्लेशियरों का पिघलना और समुद्र स्तर बढ़ना" },
          explanation: {
            en: "Warming melts glaciers and raises sea levels.",
            hi: "तापमान बढ़ने से ग्लेशियर पिघलते हैं और समुद्र का स्तर बढ़ता है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-025",
          question: {
            en: "Which index measures air pollution?",
            hi: "वायु प्रदूषण मापने वाला सूचकांक कौन-सा है?"
          },
          options: [
            "AQI",
            "BMI",
            "GDP",
            "IQ"
          ],
          correctAnswer: "AQI",
          explanation: {
            en: "The Air Quality Index reports how clean the air is.",
            hi: "वायु गुणवत्ता सूचकांक (AQI) हवा की स्वच्छता बताता है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-026",
          question: {
            en: "Which highly poisonous gas comes from vehicle exhaust?",
            hi: "वाहनों से निकलने वाली कौन-सी गैस अत्यंत विषैली है?"
          },
          options: [
            { en: "Carbon monoxide", hi: "कार्बन मोनोऑक्साइड" },
            { en: "Oxygen", hi: "ऑक्सीजन" },
            { en: "Nitrogen", hi: "नाइट्रोजन" },
            { en: "Water vapour", hi: "जलवाष्प" }
          ],
          correctAnswer: { en: "Carbon monoxide", hi: "कार्बन मोनोऑक्साइड" },
          explanation: {
            en: "Carbon monoxide from incomplete burning blocks oxygen in the blood.",
            hi: "अपूर्ण दहन से निकली कार्बन मोनोऑक्साइड रक्त में ऑक्सीजन ले जाना रोकती है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-027",
          question: {
            en: "In which unit is loudness of sound measured?",
            hi: "ध्वनि की तीव्रता किस इकाई में मापी जाती है?"
          },
          options: [
            { en: "Decibel", hi: "डेसिबल" },
            { en: "Newton", hi: "न्यूटन" },
            { en: "Watt", hi: "वाट" },
            { en: "Litre", hi: "लीटर" }
          ],
          correctAnswer: { en: "Decibel", hi: "डेसिबल" },
          explanation: {
            en: "Sound intensity is measured in decibels.",
            hi: "ध्वनि की तीव्रता डेसिबल में मापी जाती है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-028",
          question: {
            en: "Which is an example of biodegradable waste?",
            hi: "'जैव-अपघटनीय' अपशिष्ट का उदाहरण कौन-सा है?"
          },
          options: [
            { en: "Fruit peels", hi: "फलों के छिलके" },
            { en: "A plastic bottle", hi: "प्लास्टिक बोतल" },
            { en: "Glass", hi: "काँच" },
            { en: "Thermocol", hi: "थर्मोकोल" }
          ],
          correctAnswer: { en: "Fruit peels", hi: "फलों के छिलके" },
          explanation: {
            en: "Fruit peels rot down through microbes into the soil.",
            hi: "फलों के छिलके सूक्ष्मजीवों द्वारा सड़कर मिट्टी में मिल जाते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-029",
          question: {
            en: "In waste segregation, what goes into the green bin?",
            hi: "कचरे को अलग-अलग करने में हरे डिब्बे में क्या डाला जाता है?"
          },
          options: [
            { en: "Wet biodegradable waste", hi: "गीला जैविक कचरा" },
            { en: "Plastic and metal", hi: "प्लास्टिक और धातु" },
            { en: "Broken glass", hi: "काँच के टुकड़े" },
            { en: "Batteries", hi: "बैटरी" }
          ],
          correctAnswer: { en: "Wet biodegradable waste", hi: "गीला जैविक कचरा" },
          explanation: {
            en: "The green bin takes wet organic waste.",
            hi: "हरा डिब्बा गीले जैविक कचरे के लिए होता है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-030",
          question: {
            en: "What is 'e-waste'?",
            hi: "'ई-कचरा' किसे कहते हैं?"
          },
          options: [
            { en: "Discarded electronic devices", hi: "खराब इलेक्ट्रॉनिक उपकरण" },
            { en: "Kitchen waste", hi: "रसोई का कचरा" },
            { en: "Paper waste", hi: "कागज का कचरा" },
            { en: "Garden leaves", hi: "बगीचे की पत्तियाँ" }
          ],
          correctAnswer: { en: "Discarded electronic devices", hi: "खराब इलेक्ट्रॉनिक उपकरण" },
          explanation: {
            en: "Old phones and computers are e-waste.",
            hi: "पुराने मोबाइल, कंप्यूटर आदि ई-कचरा कहलाते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-031",
          question: {
            en: "What is the biggest advantage of solar energy?",
            hi: "'सौर ऊर्जा' का सबसे बड़ा लाभ क्या है?"
          },
          options: [
            { en: "It is clean and renewable", hi: "यह स्वच्छ और नवीकरणीय है" },
            { en: "It causes pollution", hi: "यह प्रदूषण फैलाती है" },
            { en: "It runs out quickly", hi: "यह समाप्त हो जाती है" },
            { en: "It is available only at night", hi: "यह केवल रात में मिलती है" }
          ],
          correctAnswer: { en: "It is clean and renewable", hi: "यह स्वच्छ और नवीकरणीय है" },
          explanation: {
            en: "Solar energy does not pollute and never runs out.",
            hi: "सौर ऊर्जा प्रदूषण नहीं फैलाती और कभी समाप्त नहीं होती।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-032",
          question: {
            en: "From what is wind energy obtained?",
            hi: "पवन ऊर्जा किससे प्राप्त होती है?"
          },
          options: [
            { en: "From moving air", hi: "बहती हवा से" },
            { en: "From the Sun's heat", hi: "सूर्य की गर्मी से" },
            { en: "From river water", hi: "नदी के पानी से" },
            { en: "From coal", hi: "कोयले से" }
          ],
          correctAnswer: { en: "From moving air", hi: "बहती हवा से" },
          explanation: {
            en: "Windmills turn the kinetic energy of air into electricity.",
            hi: "पवन चक्कियाँ हवा की गतिज ऊर्जा को बिजली में बदलती हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-033",
          question: {
            en: "How is hydroelectricity produced?",
            hi: "'जल विद्युत' किससे बनाई जाती है?"
          },
          options: [
            { en: "From the force of flowing water", hi: "बहते जल की शक्ति से" },
            { en: "By burning fuel", hi: "जलाने से" },
            { en: "From wind", hi: "हवा से" },
            { en: "From sunlight", hi: "सूर्य से" }
          ],
          correctAnswer: { en: "From the force of flowing water", hi: "बहते जल की शक्ति से" },
          explanation: {
            en: "Falling water at dams spins turbines to make electricity.",
            hi: "बाँधों में गिरते जल से टरबाइन घूमकर बिजली बनती है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-034",
          question: {
            en: "In which state did the Chipko Movement begin?",
            hi: "'चिपको आंदोलन' किस राज्य से आरंभ हुआ?"
          },
          options: [
            { en: "Uttarakhand", hi: "उत्तराखंड" },
            { en: "Kerala", hi: "केरल" },
            { en: "Odisha", hi: "ओडिशा" },
            { en: "Assam", hi: "असम" }
          ],
          correctAnswer: { en: "Uttarakhand", hi: "उत्तराखंड" },
          explanation: {
            en: "The Chipko Movement started in the Garhwal region of Uttarakhand.",
            hi: "चिपको आंदोलन उत्तराखंड के गढ़वाल क्षेत्र से आरंभ हुआ।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-035",
          question: {
            en: "What is the Narmada Bachao Andolan about?",
            hi: "'नर्मदा बचाओ आंदोलन' किससे संबंधित है?"
          },
          options: [
            { en: "Displacement and environment around a dam", hi: "बाँध से विस्थापन और पर्यावरण" },
            { en: "Air pollution", hi: "वायु प्रदूषण" },
            { en: "City traffic", hi: "शहरी यातायात" },
            { en: "Playgrounds", hi: "खेल मैदान" }
          ],
          correctAnswer: { en: "Displacement and environment around a dam", hi: "बाँध से विस्थापन और पर्यावरण" },
          explanation: {
            en: "It campaigned for people displaced by a dam and for the environment.",
            hi: "यह आंदोलन बाँध से विस्थापित लोगों और पर्यावरण के लिए चलाया गया।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-036",
          question: {
            en: "In which state did the Silent Valley movement take place?",
            hi: "'साइलेंट वैली' आंदोलन किस राज्य में हुआ?"
          },
          options: [
            { en: "Kerala", hi: "केरल" },
            { en: "Karnataka", hi: "कर्नाटक" },
            { en: "Tamil Nadu", hi: "तमिलनाडु" },
            { en: "Goa", hi: "गोवा" }
          ],
          correctAnswer: { en: "Kerala", hi: "केरल" },
          explanation: {
            en: "It aimed to save the Silent Valley rainforest in Kerala.",
            hi: "केरल के साइलेंट वैली वर्षावन को बचाने के लिए यह आंदोलन हुआ।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-037",
          question: {
            en: "Which state is often called India's 'Tiger State'?",
            hi: "भारत में 'टाइगर स्टेट' किसे कहा जाता है?"
          },
          options: [
            { en: "Madhya Pradesh", hi: "मध्य प्रदेश" },
            { en: "Punjab", hi: "पंजाब" },
            { en: "Gujarat", hi: "गुजरात" },
            { en: "Haryana", hi: "हरियाणा" }
          ],
          correctAnswer: { en: "Madhya Pradesh", hi: "मध्य प्रदेश" },
          explanation: {
            en: "Madhya Pradesh earns this name for its large tiger numbers.",
            hi: "बाघों की अधिक संख्या के कारण मध्य प्रदेश को यह नाम मिला है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-038",
          question: {
            en: "When is World Wildlife Day observed?",
            hi: "'विश्व वन्यजीव दिवस' कब मनाया जाता है?"
          },
          options: [
            { en: "3 March", hi: "3 मार्च" },
            { en: "5 June", hi: "5 जून" },
            { en: "22 April", hi: "22 अप्रैल" },
            { en: "16 September", hi: "16 सितंबर" }
          ],
          correctAnswer: { en: "3 March", hi: "3 मार्च" },
          explanation: {
            en: "World Wildlife Day falls on 3 March.",
            hi: "विश्व वन्यजीव दिवस 3 मार्च को मनाया जाता है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-039",
          question: {
            en: "On which date is World Environment Day observed?",
            hi: "'विश्व पर्यावरण दिवस' किस तिथि को मनाया जाता है?"
          },
          options: [
            { en: "5 June", hi: "5 जून" },
            { en: "3 March", hi: "3 मार्च" },
            { en: "21 March", hi: "21 मार्च" },
            { en: "11 July", hi: "11 जुलाई" }
          ],
          correctAnswer: { en: "5 June", hi: "5 जून" },
          explanation: {
            en: "World Environment Day is on 5 June.",
            hi: "विश्व पर्यावरण दिवस 5 जून को मनाया जाता है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-040",
          question: {
            en: "What is a major harmful effect of forest fires?",
            hi: "जंगल की आग का एक प्रमुख दुष्परिणाम क्या है?"
          },
          options: [
            { en: "Destruction of wildlife habitat", hi: "वन्यजीवों के आवास का नष्ट होना" },
            { en: "More rainfall", hi: "अधिक वर्षा" },
            { en: "Soil becoming fertile", hi: "मिट्टी का उपजाऊ होना" },
            { en: "More oxygen", hi: "ऑक्सीजन बढ़ना" }
          ],
          correctAnswer: { en: "Destruction of wildlife habitat", hi: "वन्यजीवों के आवास का नष्ट होना" },
          explanation: {
            en: "Fire destroys trees, animals and their habitat.",
            hi: "आग से पेड़, पशु-पक्षी और उनका आवास नष्ट हो जाता है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-041",
          question: {
            en: "What is the aim of social forestry?",
            hi: "'सामाजिक वानिकी' का क्या उद्देश्य है?"
          },
          options: [
            { en: "Planting trees on vacant village and town land", hi: "गाँव-शहर की खाली भूमि पर पेड़ लगाना" },
            { en: "Cutting forests", hi: "जंगल काटना" },
            { en: "Increasing mining", hi: "खनन बढ़ाना" },
            { en: "Setting up factories", hi: "कारखाने लगाना" }
          ],
          correctAnswer: { en: "Planting trees on vacant village and town land", hi: "गाँव-शहर की खाली भूमि पर पेड़ लगाना" },
          explanation: {
            en: "Social forestry plants trees with community participation.",
            hi: "सामाजिक वानिकी में जनसहभागिता से वृक्षारोपण किया जाता है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-042",
          question: {
            en: "What is the most effective way to stop soil erosion?",
            hi: "मिट्टी के कटाव को रोकने का सबसे प्रभावी उपाय क्या है?"
          },
          options: [
            { en: "Planting trees and grass", hi: "वृक्षारोपण और घास लगाना" },
            { en: "Cutting trees", hi: "जंगल काटना" },
            { en: "Ploughing more", hi: "अधिक जुताई" },
            { en: "Heavy grazing", hi: "पशुओं की अधिक चराई" }
          ],
          correctAnswer: { en: "Planting trees and grass", hi: "वृक्षारोपण और घास लगाना" },
          explanation: {
            en: "Plant roots bind the soil together.",
            hi: "पौधों की जड़ें मिट्टी को बाँधे रखती हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-043",
          question: {
            en: "What is special about organic farming?",
            hi: "'जैविक खेती' की क्या विशेषता है?"
          },
          options: [
            { en: "It avoids chemical fertilisers and pesticides", hi: "रासायनिक उर्वरकों का प्रयोग नहीं होता" },
            { en: "It uses more chemicals", hi: "अधिक रसायन प्रयोग होते हैं" },
            { en: "It needs no water", hi: "पानी की जरूरत नहीं" },
            { en: "It needs no seeds", hi: "बीज नहीं चाहिए" }
          ],
          correctAnswer: { en: "It avoids chemical fertilisers and pesticides", hi: "रासायनिक उर्वरकों का प्रयोग नहीं होता" },
          explanation: {
            en: "Organic farming uses natural inputs like manure and compost.",
            hi: "जैविक खेती में गोबर खाद और कम्पोस्ट जैसे प्राकृतिक साधन प्रयोग होते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-044",
          question: {
            en: "With whose help is vermicompost made?",
            hi: "'वर्मी कम्पोस्ट' किसकी सहायता से बनाई जाती है?"
          },
          options: [
            { en: "Earthworms", hi: "केंचुओं की" },
            { en: "Fish", hi: "मछलियों की" },
            { en: "Bees", hi: "मधुमक्खियों की" },
            { en: "Ants", hi: "चींटियों की" }
          ],
          correctAnswer: { en: "Earthworms", hi: "केंचुओं की" },
          explanation: {
            en: "Earthworms turn organic waste into rich manure.",
            hi: "केंचुए जैविक कचरे को उत्तम खाद में बदल देते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-045",
          question: {
            en: "Which organisms fix nitrogen for plants?",
            hi: "पौधों में नाइट्रोजन स्थिरीकरण किन जीवों से होता है?"
          },
          options: [
            { en: "Rhizobium bacteria", hi: "राइजोबियम जीवाणु" },
            { en: "Earthworms", hi: "केंचुए" },
            { en: "Butterflies", hi: "तितलियाँ" },
            { en: "Frogs", hi: "मेंढक" }
          ],
          correctAnswer: { en: "Rhizobium bacteria", hi: "राइजोबियम जीवाणु" },
          explanation: {
            en: "Rhizobium in legume roots fixes nitrogen.",
            hi: "दलहनी पौधों की जड़ों में राइजोबियम नाइट्रोजन स्थिर करता है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-046",
          question: {
            en: "Which creatures help most in pollination?",
            hi: "परागण में सबसे अधिक सहायक कौन होते हैं?"
          },
          options: [
            { en: "Bees and butterflies", hi: "मधुमक्खी और तितली" },
            { en: "Snakes", hi: "साँप" },
            { en: "Fish", hi: "मछलियाँ" },
            { en: "Earthworms", hi: "केंचुए" }
          ],
          correctAnswer: { en: "Bees and butterflies", hi: "मधुमक्खी और तितली" },
          explanation: {
            en: "Bees and butterflies carry pollen between flowers.",
            hi: "मधुमक्खियाँ और तितलियाँ फूलों का पराग एक से दूसरे तक पहुँचाती हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-047",
          question: {
            en: "Where does the tiger stand in a food chain?",
            hi: "बाघ खाद्य श्रृंखला में किस स्थान पर आता है?"
          },
          options: [
            { en: "Top consumer", hi: "शीर्ष उपभोक्ता" },
            { en: "Producer", hi: "उत्पादक" },
            { en: "Decomposer", hi: "अपघटक" },
            { en: "Herbivore", hi: "शाकाहारी" }
          ],
          correctAnswer: { en: "Top consumer", hi: "शीर्ष उपभोक्ता" },
          explanation: {
            en: "The tiger is a carnivorous top consumer.",
            hi: "बाघ मांसाहारी शीर्ष उपभोक्ता है।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-048",
          question: {
            en: "Why are protected areas created?",
            hi: "'संरक्षित क्षेत्र' बनाने का मुख्य कारण क्या है?"
          },
          options: [
            { en: "To protect wildlife and their habitat", hi: "वन्यजीवों और आवास की रक्षा" },
            { en: "To increase mining", hi: "खनन बढ़ाना" },
            { en: "To build cities", hi: "शहर बसाना" },
            { en: "To build roads", hi: "सड़कें बनाना" }
          ],
          correctAnswer: { en: "To protect wildlife and their habitat", hi: "वन्यजीवों और आवास की रक्षा" },
          explanation: {
            en: "Protected areas give wildlife a safe habitat.",
            hi: "संरक्षित क्षेत्र वन्यजीवों को सुरक्षित आवास देते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-049",
          question: {
            en: "What is the best alternative to polythene bags?",
            hi: "पॉलीथीन के स्थान पर सबसे अच्छा विकल्प क्या है?"
          },
          options: [
            { en: "A cloth or jute bag", hi: "कपड़े या जूट का थैला" },
            { en: "Another plastic bag", hi: "दूसरा प्लास्टिक थैला" },
            { en: "A thermocol box", hi: "थर्मोकोल का डिब्बा" },
            { en: "Aluminium foil", hi: "एल्युमिनियम फॉयल" }
          ],
          correctAnswer: { en: "A cloth or jute bag", hi: "कपड़े या जूट का थैला" },
          explanation: {
            en: "Cloth and jute bags can be reused many times.",
            hi: "कपड़े और जूट के थैले बार-बार प्रयोग किए जा सकते हैं।"
          }
        },
        {
          id: "gk-class7-environmentwildlife-050",
          question: {
            en: "How can students best contribute to protecting the environment?",
            hi: "पर्यावरण संरक्षण में विद्यार्थी सबसे अच्छा योगदान कैसे दे सकते हैं?"
          },
          options: [
            { en: "By planting trees, saving water and power, and sorting waste", hi: "पेड़ लगाकर, पानी-बिजली बचाकर और कचरा अलग करके" },
            { en: "By using more plastic", hi: "अधिक प्लास्टिक प्रयोग करके" },
            { en: "By burning rubbish", hi: "कचरा जलाकर" },
            { en: "By leaving taps running", hi: "नल खुला छोड़कर" }
          ],
          correctAnswer: { en: "By planting trees, saving water and power, and sorting waste", hi: "पेड़ लगाकर, पानी-बिजली बचाकर और कचरा अलग करके" },
          explanation: {
            en: "Small good habits together make a big difference.",
            hi: "छोटे-छोटे अच्छे कार्य मिलकर बड़ा बदलाव लाते हैं।"
          }
        }
          ]
        },
        {
          id: "constitution-civics",
          name: {
            en: "Constitution & Civics",
            hi: "संविधान एवं नागरिक ज्ञान"
          },
          questions: [
        {
          id: "gk-class7-constitutioncivics-001",
          question: {
            en: "Roughly how long did it take to frame the Indian Constitution?",
            hi: "भारतीय संविधान बनाने में लगभग कितना समय लगा?"
          },
          options: [
            { en: "About 2 years, 11 months and 18 days", hi: "लगभग 2 वर्ष 11 माह 18 दिन" },
            { en: "About 6 months", hi: "लगभग 6 माह" },
            { en: "About 5 years", hi: "लगभग 5 वर्ष" },
            { en: "About 10 years", hi: "लगभग 10 वर्ष" }
          ],
          correctAnswer: { en: "About 2 years, 11 months and 18 days", hi: "लगभग 2 वर्ष 11 माह 18 दिन" },
          explanation: {
            en: "The Constituent Assembly took 2 years, 11 months and 18 days.",
            hi: "संविधान सभा ने 2 वर्ष 11 माह 18 दिन में संविधान तैयार किया।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-002",
          question: {
            en: "What is notable about India's written Constitution?",
            hi: "भारतीय संविधान विश्व का कैसा लिखित संविधान है?"
          },
          options: [
            { en: "It is the longest written constitution", hi: "सबसे बड़ा लिखित संविधान" },
            { en: "It is the shortest", hi: "सबसे छोटा संविधान" },
            { en: "It is unwritten", hi: "अलिखित संविधान" },
            { en: "It is only one page long", hi: "केवल एक पृष्ठ का" }
          ],
          correctAnswer: { en: "It is the longest written constitution", hi: "सबसे बड़ा लिखित संविधान" },
          explanation: {
            en: "India has the world's longest written constitution.",
            hi: "भारत का संविधान विश्व का सबसे विस्तृत लिखित संविधान है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-003",
          question: {
            en: "How does the Preamble describe India?",
            hi: "संविधान की प्रस्तावना में भारत को क्या कहा गया है?"
          },
          options: [
            { en: "A sovereign, socialist, secular, democratic republic", hi: "संप्रभु, समाजवादी, धर्मनिरपेक्ष, लोकतंत्रात्मक गणराज्य" },
            { en: "A monarchy", hi: "राजतंत्र" },
            { en: "A colony", hi: "उपनिवेश" },
            { en: "A military state", hi: "सैन्य राज्य" }
          ],
          correctAnswer: { en: "A sovereign, socialist, secular, democratic republic", hi: "संप्रभु, समाजवादी, धर्मनिरपेक्ष, लोकतंत्रात्मक गणराज्य" },
          explanation: {
            en: "The Preamble declares India to be all four of these.",
            hi: "प्रस्तावना भारत को संप्रभु, समाजवादी, धर्मनिरपेक्ष, लोकतंत्रात्मक गणराज्य घोषित करती है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-004",
          question: {
            en: "What does 'sovereign' mean?",
            hi: "'संप्रभु' शब्द का क्या अर्थ है?"
          },
          options: [
            { en: "The country is free to take its own decisions", hi: "देश अपने निर्णय स्वयं लेने के लिए स्वतंत्र है" },
            { en: "The country is under another power", hi: "देश किसी अन्य के अधीन है" },
            { en: "The country is ruled by a king", hi: "देश में राजा का शासन है" },
            { en: "The country is small", hi: "देश छोटा है" }
          ],
          correctAnswer: { en: "The country is free to take its own decisions", hi: "देश अपने निर्णय स्वयं लेने के लिए स्वतंत्र है" },
          explanation: {
            en: "Sovereignty means being free of any outside control.",
            hi: "संप्रभुता का अर्थ है किसी बाहरी शक्ति के अधीन न होना।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-005",
          question: {
            en: "What does 'republic' mean?",
            hi: "'गणराज्य' का क्या अर्थ है?"
          },
          options: [
            { en: "The head of state is elected, not hereditary", hi: "राष्ट्राध्यक्ष निर्वाचित होता है, वंशानुगत नहीं" },
            { en: "The king's son becomes ruler", hi: "राजा का पुत्र शासक बनता है" },
            { en: "The army rules", hi: "सेना शासन करती है" },
            { en: "There is no government", hi: "कोई सरकार नहीं होती" }
          ],
          correctAnswer: { en: "The head of state is elected, not hereditary", hi: "राष्ट्राध्यक्ष निर्वाचित होता है, वंशानुगत नहीं" },
          explanation: {
            en: "In a republic the President is elected, not born to the office.",
            hi: "गणराज्य में राष्ट्रपति जनता द्वारा चुने प्रतिनिधियों से निर्वाचित होता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-006",
          question: {
            en: "In which year were elections held for the Constituent Assembly?",
            hi: "संविधान सभा के लिए चुनाव किस वर्ष हुए?"
          },
          options: [
            "1946",
            "1947",
            "1950",
            "1935"
          ],
          correctAnswer: "1946",
          explanation: {
            en: "The Constituent Assembly was formed in 1946.",
            hi: "संविधान सभा का गठन 1946 में हुआ था।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-007",
          question: {
            en: "When did the Constituent Assembly first meet?",
            hi: "संविधान सभा की पहली बैठक कब हुई?"
          },
          options: [
            { en: "9 December 1946", hi: "9 दिसंबर 1946" },
            { en: "26 November 1949", hi: "26 नवंबर 1949" },
            { en: "15 August 1947", hi: "15 अगस्त 1947" },
            { en: "26 January 1950", hi: "26 जनवरी 1950" }
          ],
          correctAnswer: { en: "9 December 1946", hi: "9 दिसंबर 1946" },
          explanation: {
            en: "The first sitting was on 9 December 1946.",
            hi: "संविधान सभा की पहली बैठक 9 दिसंबर 1946 को हुई।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-008",
          question: {
            en: "How many Schedules did the Constitution originally have?",
            hi: "भारतीय संविधान में मूल रूप से कितनी अनुसूचियाँ थीं?"
          },
          options: [
            "8",
            "12",
            "10",
            "6"
          ],
          correctAnswer: "8",
          explanation: {
            en: "It originally had 8 Schedules, now increased to 12.",
            hi: "मूल संविधान में 8 अनुसूचियाँ थीं, जो अब बढ़कर 12 हो गई हैं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-009",
          question: {
            en: "How many Schedules does the Constitution have at present?",
            hi: "वर्तमान में संविधान में कितनी अनुसूचियाँ हैं?"
          },
          options: [
            "12",
            "8",
            "10",
            "14"
          ],
          correctAnswer: "12",
          explanation: {
            en: "The Constitution currently has 12 Schedules.",
            hi: "वर्तमान में संविधान में 12 अनुसूचियाँ हैं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-010",
          question: {
            en: "Which article is called the 'heart and soul' of the Constitution?",
            hi: "मौलिक अधिकारों को संविधान की आत्मा किस अनुच्छेद को कहा जाता है?"
          },
          options: [
            { en: "Article 32", hi: "अनुच्छेद 32" },
            { en: "Article 14", hi: "अनुच्छेद 14" },
            { en: "Article 21", hi: "अनुच्छेद 21" },
            { en: "Article 19", hi: "अनुच्छेद 19" }
          ],
          correctAnswer: { en: "Article 32", hi: "अनुच्छेद 32" },
          explanation: {
            en: "Dr Ambedkar gave this name to Article 32, the right to constitutional remedies.",
            hi: "डॉ. अंबेडकर ने संवैधानिक उपचारों के अधिकार (अनुच्छेद 32) को यह नाम दिया।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-011",
          question: {
            en: "Which right does Article 14 deal with?",
            hi: "अनुच्छेद 14 किस अधिकार से संबंधित है?"
          },
          options: [
            { en: "Equality before the law", hi: "कानून के समक्ष समानता" },
            { en: "Freedom of religion", hi: "धर्म की स्वतंत्रता" },
            { en: "The right to education", hi: "शिक्षा का अधिकार" },
            { en: "The right to property", hi: "संपत्ति का अधिकार" }
          ],
          correctAnswer: { en: "Equality before the law", hi: "कानून के समक्ष समानता" },
          explanation: {
            en: "Article 14 guarantees equality before the law.",
            hi: "अनुच्छेद 14 सभी नागरिकों को कानून के समक्ष समानता देता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-012",
          question: {
            en: "Which right does Article 21 protect?",
            hi: "अनुच्छेद 21 किस अधिकार की रक्षा करता है?"
          },
          options: [
            { en: "Life and personal liberty", hi: "जीवन और व्यक्तिगत स्वतंत्रता" },
            { en: "The right to trade", hi: "व्यापार का अधिकार" },
            { en: "The right to vote", hi: "मतदान का अधिकार" },
            { en: "The right to property", hi: "संपत्ति का अधिकार" }
          ],
          correctAnswer: { en: "Life and personal liberty", hi: "जीवन और व्यक्तिगत स्वतंत्रता" },
          explanation: {
            en: "Article 21 guarantees life and personal liberty.",
            hi: "अनुच्छेद 21 जीवन और व्यक्तिगत स्वतंत्रता की गारंटी देता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-013",
          question: {
            en: "Which article abolished untouchability?",
            hi: "अस्पृश्यता का अंत किस अनुच्छेद द्वारा किया गया?"
          },
          options: [
            { en: "Article 17", hi: "अनुच्छेद 17" },
            { en: "Article 21", hi: "अनुच्छेद 21" },
            { en: "Article 32", hi: "अनुच्छेद 32" },
            { en: "Article 44", hi: "अनुच्छेद 44" }
          ],
          correctAnswer: { en: "Article 17", hi: "अनुच्छेद 17" },
          explanation: {
            en: "Article 17 abolishes untouchability and makes it punishable.",
            hi: "अनुच्छेद 17 अस्पृश्यता को समाप्त कर उसे दंडनीय अपराध बनाता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-014",
          question: {
            en: "In which Part are the Directive Principles of State Policy?",
            hi: "राज्य के नीति निदेशक तत्व संविधान के किस भाग में हैं?"
          },
          options: [
            { en: "Part 4", hi: "भाग 4" },
            { en: "Part 3", hi: "भाग 3" },
            { en: "Part 5", hi: "भाग 5" },
            { en: "Part 1", hi: "भाग 1" }
          ],
          correctAnswer: { en: "Part 4", hi: "भाग 4" },
          explanation: {
            en: "They are in Part 4 of the Constitution.",
            hi: "नीति निदेशक तत्व संविधान के भाग 4 में दिए गए हैं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-015",
          question: {
            en: "What is special about the Directive Principles?",
            hi: "नीति निदेशक तत्वों की क्या विशेषता है?"
          },
          options: [
            { en: "They cannot be enforced through the courts", hi: "ये न्यायालय द्वारा लागू नहीं कराए जा सकते" },
            { en: "They are fundamental rights", hi: "ये मौलिक अधिकार हैं" },
            { en: "They apply only to foreigners", hi: "ये केवल विदेशियों पर लागू हैं" },
            { en: "They are not in the Constitution", hi: "ये संविधान में नहीं हैं" }
          ],
          correctAnswer: { en: "They cannot be enforced through the courts", hi: "ये न्यायालय द्वारा लागू नहीं कराए जा सकते" },
          explanation: {
            en: "They guide the government but are not justiciable.",
            hi: "ये सरकार के लिए मार्गदर्शक सिद्धांत हैं, वाद योग्य नहीं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-016",
          question: {
            en: "How many Fundamental Duties are there at present?",
            hi: "मौलिक कर्तव्यों की संख्या वर्तमान में कितनी है?"
          },
          options: [
            "11",
            "10",
            "12",
            "6"
          ],
          correctAnswer: "11",
          explanation: {
            en: "Originally ten; the 86th Amendment added one more, making eleven.",
            hi: "मूल रूप से 10 कर्तव्य थे; 86वें संशोधन से एक और जुड़कर 11 हो गए।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-017",
          question: {
            en: "Of how many parts does the Indian Parliament consist?",
            hi: "भारत में संसद के कितने अंग होते हैं?"
          },
          options: [
            { en: "Three: the President, Lok Sabha and Rajya Sabha", hi: "तीन — राष्ट्रपति, लोकसभा और राज्यसभा" },
            { en: "Only the two Houses", hi: "केवल दो सदन" },
            { en: "Only the Lok Sabha", hi: "केवल लोकसभा" },
            { en: "Four parts", hi: "चार अंग" }
          ],
          correctAnswer: { en: "Three: the President, Lok Sabha and Rajya Sabha", hi: "तीन — राष्ट्रपति, लोकसभा और राज्यसभा" },
          explanation: {
            en: "Parliament includes the President and both Houses.",
            hi: "संसद में राष्ट्रपति तथा दोनों सदन सम्मिलित हैं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-018",
          question: {
            en: "What maximum strength does the Constitution set for the Lok Sabha?",
            hi: "लोकसभा की अधिकतम सदस्य संख्या संविधान में कितनी निर्धारित है?"
          },
          options: [
            "552",
            "500",
            "600",
            "450"
          ],
          correctAnswer: "552",
          explanation: {
            en: "The Constitution allows a maximum of 552 members.",
            hi: "संविधान के अनुसार लोकसभा की अधिकतम संख्या 552 हो सकती है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-019",
          question: {
            en: "What is the maximum strength of the Rajya Sabha?",
            hi: "राज्यसभा की अधिकतम सदस्य संख्या कितनी हो सकती है?"
          },
          options: [
            "250",
            "200",
            "300",
            "245"
          ],
          correctAnswer: "250",
          explanation: {
            en: "The Rajya Sabha can have up to 250 members.",
            hi: "राज्यसभा में अधिकतम 250 सदस्य हो सकते हैं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-020",
          question: {
            en: "Why is the Rajya Sabha never dissolved?",
            hi: "राज्यसभा का विघटन क्यों नहीं होता?"
          },
          options: [
            { en: "It is a permanent House with a third of members retiring every two years", hi: "यह स्थायी सदन है, जिसके एक तिहाई सदस्य हर दो वर्ष में बदलते हैं" },
            { en: "It has no members", hi: "इसमें कोई सदस्य नहीं होता" },
            { en: "Only because the President forgets", hi: "राष्ट्रपति इसे भंग नहीं कर सकते" },
            { en: "It exists only in name", hi: "यह केवल नाम का सदन है" }
          ],
          correctAnswer: { en: "It is a permanent House with a third of members retiring every two years", hi: "यह स्थायी सदन है, जिसके एक तिहाई सदस्य हर दो वर्ष में बदलते हैं" },
          explanation: {
            en: "It is a permanent body whose members retire in rotation.",
            hi: "राज्यसभा स्थायी सदन है; इसके सदस्य क्रमशः सेवानिवृत्त होते रहते हैं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-021",
          question: {
            en: "What is the minimum age to contest a Lok Sabha election?",
            hi: "लोकसभा चुनाव लड़ने के लिए न्यूनतम आयु कितनी होनी चाहिए?"
          },
          options: [
            { en: "25 years", hi: "25 वर्ष" },
            { en: "18 years", hi: "18 वर्ष" },
            { en: "30 years", hi: "30 वर्ष" },
            { en: "35 years", hi: "35 वर्ष" }
          ],
          correctAnswer: { en: "25 years", hi: "25 वर्ष" },
          explanation: {
            en: "The minimum age for the Lok Sabha is 25 years.",
            hi: "लोकसभा के लिए न्यूनतम आयु 25 वर्ष है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-022",
          question: {
            en: "What is the minimum age to become President of India?",
            hi: "राष्ट्रपति बनने के लिए न्यूनतम आयु कितनी होनी चाहिए?"
          },
          options: [
            { en: "35 years", hi: "35 वर्ष" },
            { en: "25 years", hi: "25 वर्ष" },
            { en: "30 years", hi: "30 वर्ष" },
            { en: "40 years", hi: "40 वर्ष" }
          ],
          correctAnswer: { en: "35 years", hi: "35 वर्ष" },
          explanation: {
            en: "The minimum age for the presidency is 35 years.",
            hi: "राष्ट्रपति पद के लिए न्यूनतम आयु 35 वर्ष है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-023",
          question: {
            en: "How is the President of India elected?",
            hi: "राष्ट्रपति का चुनाव किस प्रणाली से होता है?"
          },
          options: [
            { en: "Indirectly, by an electoral college", hi: "निर्वाचक मंडल द्वारा अप्रत्यक्ष रूप से" },
            { en: "By direct public vote", hi: "जनता के प्रत्यक्ष मतदान से" },
            { en: "Nominated by the Prime Minister", hi: "प्रधानमंत्री द्वारा नामित" },
            { en: "By the Supreme Court", hi: "सर्वोच्च न्यायालय द्वारा" }
          ],
          correctAnswer: { en: "Indirectly, by an electoral college", hi: "निर्वाचक मंडल द्वारा अप्रत्यक्ष रूप से" },
          explanation: {
            en: "An electoral college of MPs and MLAs elects the President.",
            hi: "सांसदों और विधायकों के निर्वाचक मंडल द्वारा राष्ट्रपति चुने जाते हैं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-024",
          question: {
            en: "Who appoints the Prime Minister of India?",
            hi: "प्रधानमंत्री की नियुक्ति कौन करता है?"
          },
          options: [
            { en: "The President", hi: "राष्ट्रपति" },
            { en: "The Speaker", hi: "लोकसभा अध्यक्ष" },
            { en: "The Chief Justice", hi: "मुख्य न्यायाधीश" },
            { en: "The people directly", hi: "जनता सीधे" }
          ],
          correctAnswer: { en: "The President", hi: "राष्ट्रपति" },
          explanation: {
            en: "The President appoints the leader of the majority party.",
            hi: "बहुमत दल के नेता को राष्ट्रपति प्रधानमंत्री नियुक्त करता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-025",
          question: {
            en: "To whom is the Council of Ministers collectively responsible?",
            hi: "मंत्रिपरिषद सामूहिक रूप से किसके प्रति उत्तरदायी होती है?"
          },
          options: [
            { en: "To the Lok Sabha", hi: "लोकसभा के प्रति" },
            { en: "To the Rajya Sabha", hi: "राज्यसभा के प्रति" },
            { en: "To the President", hi: "राष्ट्रपति के प्रति" },
            { en: "To the judiciary", hi: "न्यायपालिका के प्रति" }
          ],
          correctAnswer: { en: "To the Lok Sabha", hi: "लोकसभा के प्रति" },
          explanation: {
            en: "The Council is collectively responsible to the Lok Sabha.",
            hi: "मंत्रिपरिषद लोकसभा के प्रति सामूहिक रूप से उत्तरदायी है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-026",
          question: {
            en: "Who appoints judges of the Supreme Court?",
            hi: "सर्वोच्च न्यायालय के न्यायाधीशों की नियुक्ति कौन करता है?"
          },
          options: [
            { en: "The President", hi: "राष्ट्रपति" },
            { en: "The Prime Minister", hi: "प्रधानमंत्री" },
            { en: "Parliament", hi: "संसद" },
            { en: "The Governor", hi: "राज्यपाल" }
          ],
          correctAnswer: { en: "The President", hi: "राष्ट्रपति" },
          explanation: {
            en: "The President appoints them after consultation.",
            hi: "राष्ट्रपति परामर्श के बाद न्यायाधीशों की नियुक्ति करता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-027",
          question: {
            en: "Why is an independent judiciary necessary?",
            hi: "न्यायपालिका की स्वतंत्रता क्यों आवश्यक है?"
          },
          options: [
            { en: "To ensure impartial justice", hi: "निष्पक्ष न्याय के लिए" },
            { en: "To raise taxes", hi: "कर बढ़ाने के लिए" },
            { en: "To hold elections", hi: "चुनाव कराने के लिए" },
            { en: "To run the army", hi: "सेना चलाने के लिए" }
          ],
          correctAnswer: { en: "To ensure impartial justice", hi: "निष्पक्ष न्याय के लिए" },
          explanation: {
            en: "An independent judiciary can decide without pressure.",
            hi: "स्वतंत्र न्यायपालिका बिना दबाव के निष्पक्ष निर्णय दे सकती है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-028",
          question: {
            en: "What does 'judicial review' mean?",
            hi: "'न्यायिक पुनरावलोकन' का क्या अर्थ है?"
          },
          options: [
            { en: "Courts examining whether laws are constitutional", hi: "न्यायालय द्वारा कानूनों की संवैधानिकता जाँचना" },
            { en: "Changing judges", hi: "न्यायाधीश बदलना" },
            { en: "Making new laws", hi: "नए कानून बनाना" },
            { en: "Conducting elections", hi: "चुनाव कराना" }
          ],
          correctAnswer: { en: "Courts examining whether laws are constitutional", hi: "न्यायालय द्वारा कानूनों की संवैधानिकता जाँचना" },
          explanation: {
            en: "Courts can strike down an unconstitutional law.",
            hi: "न्यायालय असंवैधानिक कानून को रद्द कर सकता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-029",
          question: {
            en: "How many levels of government does India have?",
            hi: "भारत में कितने स्तरों की सरकार होती है?"
          },
          options: [
            { en: "Three: central, state and local", hi: "तीन — केंद्र, राज्य और स्थानीय" },
            { en: "Two", hi: "दो" },
            { en: "One", hi: "एक" },
            { en: "Four", hi: "चार" }
          ],
          correctAnswer: { en: "Three: central, state and local", hi: "तीन — केंद्र, राज्य और स्थानीय" },
          explanation: {
            en: "India has central, state and local governments.",
            hi: "भारत में केंद्र, राज्य और स्थानीय तीन स्तर की सरकारें हैं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-030",
          question: {
            en: "What does the 73rd Constitutional Amendment deal with?",
            hi: "73वाँ संविधान संशोधन किससे संबंधित है?"
          },
          options: [
            { en: "Panchayati Raj", hi: "पंचायती राज" },
            { en: "Municipalities", hi: "नगरपालिकाओं" },
            { en: "Education", hi: "शिक्षा" },
            { en: "Defence", hi: "रक्षा" }
          ],
          correctAnswer: { en: "Panchayati Raj", hi: "पंचायती राज" },
          explanation: {
            en: "The 73rd Amendment gave rural Panchayati Raj constitutional status.",
            hi: "73वें संशोधन ने ग्रामीण पंचायती राज को संवैधानिक दर्जा दिया।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-031",
          question: {
            en: "What does the 74th Amendment deal with?",
            hi: "74वाँ संविधान संशोधन किससे संबंधित है?"
          },
          options: [
            { en: "Urban local bodies", hi: "शहरी स्थानीय निकाय" },
            { en: "Village panchayats", hi: "ग्राम पंचायत" },
            { en: "The judiciary", hi: "न्यायपालिका" },
            { en: "The Election Commission", hi: "चुनाव आयोग" }
          ],
          correctAnswer: { en: "Urban local bodies", hi: "शहरी स्थानीय निकाय" },
          explanation: {
            en: "The 74th Amendment concerns municipalities and corporations.",
            hi: "74वाँ संशोधन नगरपालिकाओं और नगर निगमों से संबंधित है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-032",
          question: {
            en: "How many tiers does the Panchayati Raj system have?",
            hi: "पंचायती राज की कितनी स्तरीय व्यवस्था है?"
          },
          options: [
            { en: "Three", hi: "तीन" },
            { en: "Two", hi: "दो" },
            { en: "Four", hi: "चार" },
            { en: "One", hi: "एक" }
          ],
          correctAnswer: { en: "Three", hi: "तीन" },
          explanation: {
            en: "Gram Panchayat, Panchayat Samiti and Zila Parishad.",
            hi: "ग्राम पंचायत, पंचायत समिति और जिला परिषद — तीन स्तर।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-033",
          question: {
            en: "Which Panchayati Raj body works at the district level?",
            hi: "जिला स्तर पर पंचायती राज की संस्था कौन-सी है?"
          },
          options: [
            { en: "The Zila Parishad", hi: "जिला परिषद" },
            { en: "The Gram Panchayat", hi: "ग्राम पंचायत" },
            { en: "The Municipal Corporation", hi: "नगर निगम" },
            { en: "The Gram Sabha", hi: "ग्राम सभा" }
          ],
          correctAnswer: { en: "The Zila Parishad", hi: "जिला परिषद" },
          explanation: {
            en: "The Zila Parishad is the top tier of Panchayati Raj.",
            hi: "जिला परिषद पंचायती राज का सर्वोच्च स्तर है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-034",
          question: {
            en: "Who forms the Gram Sabha?",
            hi: "'ग्राम सभा' में कौन शामिल होता है?"
          },
          options: [
            { en: "All registered voters of the village", hi: "गाँव के सभी पंजीकृत मतदाता" },
            { en: "Only the Sarpanch", hi: "केवल सरपंच" },
            { en: "Only the panch members", hi: "केवल पंच" },
            { en: "Only government officers", hi: "केवल सरकारी अधिकारी" }
          ],
          correctAnswer: { en: "All registered voters of the village", hi: "गाँव के सभी पंजीकृत मतदाता" },
          explanation: {
            en: "Every adult voter in the village belongs to the Gram Sabha.",
            hi: "ग्राम सभा में गाँव के सभी वयस्क मतदाता सदस्य होते हैं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-035",
          question: {
            en: "Who heads a Municipal Corporation?",
            hi: "नगर निगम का प्रमुख कौन होता है?"
          },
          options: [
            { en: "The Mayor", hi: "महापौर" },
            { en: "The Sarpanch", hi: "सरपंच" },
            { en: "The Governor", hi: "राज्यपाल" },
            { en: "The District Magistrate", hi: "जिलाधिकारी" }
          ],
          correctAnswer: { en: "The Mayor", hi: "महापौर" },
          explanation: {
            en: "The elected head of a corporation is the Mayor.",
            hi: "नगर निगम का निर्वाचित प्रमुख महापौर होता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-036",
          question: {
            en: "Who appoints the Chief Election Commissioner?",
            hi: "मुख्य निर्वाचन आयुक्त की नियुक्ति कौन करता है?"
          },
          options: [
            { en: "The President", hi: "राष्ट्रपति" },
            { en: "The Prime Minister", hi: "प्रधानमंत्री" },
            { en: "The Lok Sabha", hi: "लोकसभा" },
            { en: "The Supreme Court", hi: "सर्वोच्च न्यायालय" }
          ],
          correctAnswer: { en: "The President", hi: "राष्ट्रपति" },
          explanation: {
            en: "The President appoints the Chief Election Commissioner.",
            hi: "राष्ट्रपति मुख्य निर्वाचन आयुक्त की नियुक्ति करता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-037",
          question: {
            en: "What is the advantage of a secret ballot?",
            hi: "चुनाव में गुप्त मतदान का क्या लाभ है?"
          },
          options: [
            { en: "Voters can vote without fear or pressure", hi: "मतदाता बिना डर के मत दे सकता है" },
            { en: "Counting becomes faster", hi: "मतगणना जल्दी होती है" },
            { en: "It saves paper", hi: "कागज बचता है" },
            { en: "There are fewer candidates", hi: "उम्मीदवार कम होते हैं" }
          ],
          correctAnswer: { en: "Voters can vote without fear or pressure", hi: "मतदाता बिना डर के मत दे सकता है" },
          explanation: {
            en: "A secret ballot lets voters decide freely.",
            hi: "गुप्त मतदान से मतदाता स्वतंत्र होकर निर्णय ले सकता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-038",
          question: {
            en: "What does the principle 'one person, one vote' show?",
            hi: "'एक व्यक्ति एक वोट' का सिद्धांत क्या दर्शाता है?"
          },
          options: [
            { en: "Political equality", hi: "राजनीतिक समानता" },
            { en: "Economic equality", hi: "आर्थिक समानता" },
            { en: "Religious freedom", hi: "धार्मिक स्वतंत्रता" },
            { en: "The right to education", hi: "शिक्षा का अधिकार" }
          ],
          correctAnswer: { en: "Political equality", hi: "राजनीतिक समानता" },
          explanation: {
            en: "Every adult has exactly one vote regardless of status.",
            hi: "हर वयस्क नागरिक का एक ही मत होता है, चाहे उसकी स्थिति कुछ भी हो।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-039",
          question: {
            en: "By which amendment did India's voting age become 18?",
            hi: "भारत में मतदान के लिए न्यूनतम आयु कब से 18 वर्ष हुई?"
          },
          options: [
            { en: "The 61st Constitutional Amendment", hi: "61वें संविधान संशोधन से" },
            { en: "The 42nd Amendment", hi: "42वें संशोधन से" },
            { en: "The 73rd Amendment", hi: "73वें संशोधन से" },
            { en: "The 86th Amendment", hi: "86वें संशोधन से" }
          ],
          correctAnswer: { en: "The 61st Constitutional Amendment", hi: "61वें संविधान संशोधन से" },
          explanation: {
            en: "The 61st Amendment of 1988 lowered it from 21 to 18.",
            hi: "1988 के 61वें संशोधन ने मतदान की आयु 21 से घटाकर 18 वर्ष की।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-040",
          question: {
            en: "In a democracy, where does supreme power rest?",
            hi: "'लोकतंत्र' में सर्वोच्च शक्ति किसके पास होती है?"
          },
          options: [
            { en: "With the people", hi: "जनता के पास" },
            { en: "With a king", hi: "राजा के पास" },
            { en: "With the army", hi: "सेना के पास" },
            { en: "With religious leaders", hi: "धर्मगुरु के पास" }
          ],
          correctAnswer: { en: "With the people", hi: "जनता के पास" },
          explanation: {
            en: "In a democracy ultimate power lies with the people.",
            hi: "लोकतंत्र में अंतिम शक्ति जनता के पास होती है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-041",
          question: {
            en: "Who has the power to amend the Constitution?",
            hi: "संविधान संशोधन की शक्ति किसके पास है?"
          },
          options: [
            { en: "Parliament", hi: "संसद" },
            { en: "The President alone", hi: "राष्ट्रपति अकेले" },
            { en: "The Supreme Court", hi: "सर्वोच्च न्यायालय" },
            { en: "The Governor", hi: "राज्यपाल" }
          ],
          correctAnswer: { en: "Parliament", hi: "संसद" },
          explanation: {
            en: "Article 368 empowers Parliament to amend the Constitution.",
            hi: "अनुच्छेद 368 के अनुसार संसद संविधान में संशोधन कर सकती है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-042",
          question: {
            en: "In which Part of the Constitution is citizenship dealt with?",
            hi: "भारत में नागरिकता से संबंधित प्रावधान संविधान के किस भाग में हैं?"
          },
          options: [
            { en: "Part 2", hi: "भाग 2" },
            { en: "Part 3", hi: "भाग 3" },
            { en: "Part 4", hi: "भाग 4" },
            { en: "Part 5", hi: "भाग 5" }
          ],
          correctAnswer: { en: "Part 2", hi: "भाग 2" },
          explanation: {
            en: "Citizenship is covered in Part 2.",
            hi: "नागरिकता के प्रावधान संविधान के भाग 2 में हैं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-043",
          question: {
            en: "What does single citizenship in India mean?",
            hi: "भारत में एकल नागरिकता का क्या अर्थ है?"
          },
          options: [
            { en: "Every citizen is a citizen of India only, not separately of a state", hi: "हर नागरिक केवल भारत का नागरिक है, राज्य का अलग से नहीं" },
            { en: "Everyone holds two passports", hi: "हर व्यक्ति के दो पासपोर्ट होते हैं" },
            { en: "Only one person is a citizen", hi: "केवल एक व्यक्ति नागरिक है" },
            { en: "Citizenship can never change", hi: "नागरिकता बदली नहीं जा सकती" }
          ],
          correctAnswer: { en: "Every citizen is a citizen of India only, not separately of a state", hi: "हर नागरिक केवल भारत का नागरिक है, राज्य का अलग से नहीं" },
          explanation: {
            en: "There is no separate state citizenship in India.",
            hi: "भारत में राज्य की अलग नागरिकता नहीं होती।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-044",
          question: {
            en: "Who appoints the Governor of a state?",
            hi: "राज्यपाल की नियुक्ति कौन करता है?"
          },
          options: [
            { en: "The President", hi: "राष्ट्रपति" },
            { en: "The Chief Minister", hi: "मुख्यमंत्री" },
            { en: "The state assembly", hi: "राज्य विधानसभा" },
            { en: "The Prime Minister", hi: "प्रधानमंत्री" }
          ],
          correctAnswer: { en: "The President", hi: "राष्ट्रपति" },
          explanation: {
            en: "The President appoints the Governor.",
            hi: "राज्यपाल की नियुक्ति राष्ट्रपति करता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-045",
          question: {
            en: "What is a member of a state legislative assembly called?",
            hi: "राज्य विधानसभा के सदस्य को क्या कहते हैं?"
          },
          options: [
            "MLA",
            "MP",
            "MLC",
            "IAS"
          ],
          correctAnswer: "MLA",
          explanation: {
            en: "A member of the assembly is called an MLA.",
            hi: "विधानसभा सदस्य को MLA कहा जाता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-046",
          question: {
            en: "What does 'rule of law' mean?",
            hi: "'कानून का शासन' का क्या अर्थ है?"
          },
          options: [
            { en: "The law applies equally to everyone", hi: "कानून सबके लिए समान है" },
            { en: "The king is above the law", hi: "राजा कानून से ऊपर है" },
            { en: "Different laws for the rich", hi: "अमीरों के लिए अलग कानून" },
            { en: "There is no law", hi: "कोई कानून नहीं" }
          ],
          correctAnswer: { en: "The law applies equally to everyone", hi: "कानून सबके लिए समान है" },
          explanation: {
            en: "Rule of law means no one is above the law.",
            hi: "कानून का शासन अर्थात कोई भी व्यक्ति कानून से ऊपर नहीं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-047",
          question: {
            en: "In which year did India's Right to Information Act come into force?",
            hi: "भारत में सूचना का अधिकार अधिनियम किस वर्ष लागू हुआ?"
          },
          options: [
            "2005",
            "1995",
            "2010",
            "2000"
          ],
          correctAnswer: "2005",
          explanation: {
            en: "The RTI Act came into force in 2005.",
            hi: "सूचना का अधिकार अधिनियम 2005 में लागू हुआ।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-048",
          question: {
            en: "What power does the Right to Information give citizens?",
            hi: "सूचना का अधिकार नागरिकों को क्या शक्ति देता है?"
          },
          options: [
            { en: "To ask for information about government working", hi: "सरकारी कामकाज की जानकारी माँगने की" },
            { en: "To avoid paying taxes", hi: "कर न देने की" },
            { en: "To change laws themselves", hi: "कानून बदलने की" },
            { en: "To cancel elections", hi: "चुनाव रद्द करने की" }
          ],
          correctAnswer: { en: "To ask for information about government working", hi: "सरकारी कामकाज की जानकारी माँगने की" },
          explanation: {
            en: "RTI lets citizens seek information from government offices.",
            hi: "RTI से नागरिक सरकारी विभागों से सूचना माँग सकते हैं।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-049",
          question: {
            en: "Which commission protects child rights in India?",
            hi: "बाल अधिकारों की रक्षा के लिए भारत में कौन-सा आयोग है?"
          },
          options: [
            "NCPCR",
            "UPSC",
            "SEBI",
            "TRAI"
          ],
          correctAnswer: "NCPCR",
          explanation: {
            en: "The National Commission for Protection of Child Rights does this.",
            hi: "राष्ट्रीय बाल अधिकार संरक्षण आयोग (NCPCR) बच्चों के अधिकारों की रक्षा करता है।"
          }
        },
        {
          id: "gk-class7-constitutioncivics-050",
          question: {
            en: "What is the most important quality of a good citizen?",
            hi: "एक अच्छे नागरिक का सबसे महत्वपूर्ण गुण क्या है?"
          },
          options: [
            { en: "Obeying the law and respecting others' rights", hi: "कानून का पालन और दूसरों के अधिकारों का सम्मान" },
            { en: "Caring only about personal gain", hi: "केवल अपने लाभ की चिंता" },
            { en: "Evading taxes", hi: "कर चोरी करना" },
            { en: "Not voting", hi: "मतदान न करना" }
          ],
          correctAnswer: { en: "Obeying the law and respecting others' rights", hi: "कानून का पालन और दूसरों के अधिकारों का सम्मान" },
          explanation: {
            en: "A good citizen performs duties and respects others.",
            hi: "अच्छा नागरिक कर्तव्यों का पालन करता है और दूसरों का सम्मान करता है।"
          }
        }
          ]
        },
        {
          id: "famous-personalities",
          name: {
            en: "Famous Personalities",
            hi: "प्रसिद्ध व्यक्तित्व"
          },
          questions: [
        {
          id: "gk-class7-famouspersonalities-001",
          question: {
            en: "Whose autobiography is 'The Story of My Experiments with Truth'?",
            hi: "'सत्य के साथ मेरे प्रयोग' किसकी आत्मकथा है?"
          },
          options: [
            { en: "Mahatma Gandhi", hi: "महात्मा गांधी" },
            { en: "Nehru", hi: "नेहरू" },
            { en: "Ambedkar", hi: "अंबेडकर" },
            { en: "Subhas Chandra Bose", hi: "सुभाष चंद्र बोस" }
          ],
          correctAnswer: { en: "Mahatma Gandhi", hi: "महात्मा गांधी" },
          explanation: {
            en: "It is Mahatma Gandhi's autobiography.",
            hi: "यह महात्मा गांधी की आत्मकथा है।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-002",
          question: {
            en: "Against what did Gandhiji struggle in South Africa?",
            hi: "गांधी जी ने दक्षिण अफ्रीका में किसके विरुद्ध संघर्ष किया?"
          },
          options: [
            { en: "Racial discrimination", hi: "नस्लीय भेदभाव" },
            { en: "Unemployment", hi: "बेरोजगारी" },
            { en: "Famine", hi: "अकाल" },
            { en: "Floods", hi: "बाढ़" }
          ],
          correctAnswer: { en: "Racial discrimination", hi: "नस्लीय भेदभाव" },
          explanation: {
            en: "He fought racial discrimination against Indians there.",
            hi: "गांधी जी ने वहाँ भारतीयों के साथ हो रहे नस्लीय भेदभाव का विरोध किया।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-003",
          question: {
            en: "By which title is Dr B. R. Ambedkar also known?",
            hi: "डॉ. भीमराव अंबेडकर को किस नाम से भी जाना जाता है?"
          },
          options: [
            { en: "Babasaheb", hi: "बाबासाहेब" },
            { en: "Bapu", hi: "बापू" },
            { en: "Netaji", hi: "नेताजी" },
            { en: "Panditji", hi: "पंडितजी" }
          ],
          correctAnswer: { en: "Babasaheb", hi: "बाबासाहेब" },
          explanation: {
            en: "Dr Ambedkar is respectfully called Babasaheb.",
            hi: "डॉ. अंबेडकर को आदरपूर्वक बाबासाहेब कहा जाता है।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-004",
          question: {
            en: "Which office did Dr Ambedkar hold in independent India?",
            hi: "डॉ. अंबेडकर स्वतंत्र भारत के पहले किस पद पर रहे?"
          },
          options: [
            { en: "Law Minister", hi: "कानून मंत्री" },
            { en: "Home Minister", hi: "गृह मंत्री" },
            { en: "Defence Minister", hi: "रक्षा मंत्री" },
            { en: "Finance Minister", hi: "वित्त मंत्री" }
          ],
          correctAnswer: { en: "Law Minister", hi: "कानून मंत्री" },
          explanation: {
            en: "He became independent India's first Law Minister.",
            hi: "डॉ. अंबेडकर स्वतंत्र भारत के पहले कानून मंत्री बने।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-005",
          question: {
            en: "Who wrote 'Gitanjali'?",
            hi: "'गीतांजलि' के रचयिता कौन हैं?"
          },
          options: [
            { en: "Rabindranath Tagore", hi: "रवींद्रनाथ टैगोर" },
            { en: "Premchand", hi: "प्रेमचंद" },
            { en: "Bankim Chandra", hi: "बंकिमचंद्र" },
            { en: "Sarat Chandra", hi: "शरतचंद्र" }
          ],
          correctAnswer: { en: "Rabindranath Tagore", hi: "रवींद्रनाथ टैगोर" },
          explanation: {
            en: "Tagore won the Nobel Prize for Gitanjali.",
            hi: "रवींद्रनाथ टैगोर को गीतांजलि के लिए नोबेल पुरस्कार मिला।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-006",
          question: {
            en: "Who wrote the national anthem of Bangladesh?",
            hi: "बांग्लादेश का राष्ट्रगान किसने लिखा है?"
          },
          options: [
            { en: "Rabindranath Tagore", hi: "रवींद्रनाथ टैगोर" },
            { en: "Kazi Nazrul Islam", hi: "काजी नजरुल इस्लाम" },
            { en: "Bankim Chandra Chattopadhyay", hi: "बंकिमचंद्र चट्टोपाध्याय" },
            { en: "Sarat Chandra Chattopadhyay", hi: "शरतचंद्र चट्टोपाध्याय" }
          ],
          correctAnswer: { en: "Rabindranath Tagore", hi: "रवींद्रनाथ टैगोर" },
          explanation: {
            en: "Tagore wrote the anthems of both India and Bangladesh.",
            hi: "रवींद्रनाथ टैगोर ने भारत और बांग्लादेश दोनों के राष्ट्रगान लिखे।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-007",
          question: {
            en: "Which organisation did Swami Vivekananda found?",
            hi: "स्वामी विवेकानंद ने किस संस्था की स्थापना की?"
          },
          options: [
            { en: "The Ramakrishna Mission", hi: "रामकृष्ण मिशन" },
            { en: "The Arya Samaj", hi: "आर्य समाज" },
            { en: "The Brahmo Samaj", hi: "ब्रह्म समाज" },
            { en: "The Prarthana Samaj", hi: "प्रार्थना समाज" }
          ],
          correctAnswer: { en: "The Ramakrishna Mission", hi: "रामकृष्ण मिशन" },
          explanation: {
            en: "He founded the Ramakrishna Mission in 1897.",
            hi: "स्वामी विवेकानंद ने 1897 में रामकृष्ण मिशन की स्थापना की।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-008",
          question: {
            en: "Who founded the Brahmo Samaj?",
            hi: "'ब्रह्म समाज' की स्थापना किसने की?"
          },
          options: [
            { en: "Raja Ram Mohan Roy", hi: "राजा राम मोहन राय" },
            { en: "Dayanand Saraswati", hi: "दयानंद सरस्वती" },
            { en: "Vivekananda", hi: "विवेकानंद" },
            { en: "Ishwar Chandra Vidyasagar", hi: "ईश्वरचंद्र विद्यासागर" }
          ],
          correctAnswer: { en: "Raja Ram Mohan Roy", hi: "राजा राम मोहन राय" },
          explanation: {
            en: "Raja Ram Mohan Roy founded the Brahmo Samaj.",
            hi: "राजा राम मोहन राय ने ब्रह्म समाज की स्थापना की।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-009",
          question: {
            en: "Who worked especially for widow remarriage?",
            hi: "विधवा पुनर्विवाह के लिए किसने विशेष प्रयास किए?"
          },
          options: [
            { en: "Ishwar Chandra Vidyasagar", hi: "ईश्वरचंद्र विद्यासागर" },
            { en: "Tilak", hi: "तिलक" },
            { en: "Gokhale", hi: "गोखले" },
            { en: "Patel", hi: "पटेल" }
          ],
          correctAnswer: { en: "Ishwar Chandra Vidyasagar", hi: "ईश्वरचंद्र विद्यासागर" },
          explanation: {
            en: "His efforts led to the Widow Remarriage Act.",
            hi: "ईश्वरचंद्र विद्यासागर के प्रयासों से विधवा पुनर्विवाह अधिनियम बना।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-010",
          question: {
            en: "In which field was Savitribai Phule a pioneer?",
            hi: "'सावित्रीबाई फुले' किस क्षेत्र में अग्रणी थीं?"
          },
          options: [
            { en: "Education for girls", hi: "स्त्री शिक्षा" },
            { en: "Space science", hi: "अंतरिक्ष विज्ञान" },
            { en: "Sports", hi: "खेल" },
            { en: "Music", hi: "संगीत" }
          ],
          correctAnswer: { en: "Education for girls", hi: "स्त्री शिक्षा" },
          explanation: {
            en: "She was among India's first women teachers.",
            hi: "सावित्रीबाई फुले भारत की पहली महिला शिक्षिकाओं में थीं।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-011",
          question: {
            en: "For what did Jyotiba Phule struggle?",
            hi: "'ज्योतिबा फुले' ने किसके लिए संघर्ष किया?"
          },
          options: [
            { en: "Social equality and education", hi: "सामाजिक समानता और शिक्षा" },
            { en: "Military reform", hi: "सैन्य सुधार" },
            { en: "Trade", hi: "व्यापार" },
            { en: "Sports", hi: "खेल" }
          ],
          correctAnswer: { en: "Social equality and education", hi: "सामाजिक समानता और शिक्षा" },
          explanation: {
            en: "He fought caste discrimination and promoted education.",
            hi: "ज्योतिबा फुले ने जातिगत भेदभाव के विरुद्ध और शिक्षा के लिए कार्य किया।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-012",
          question: {
            en: "Guru Nanak Dev founded which religion?",
            hi: "'गुरु नानक देव' किस धर्म के संस्थापक थे?"
          },
          options: [
            { en: "Sikhism", hi: "सिख धर्म" },
            { en: "Jainism", hi: "जैन धर्म" },
            { en: "Buddhism", hi: "बौद्ध धर्म" },
            { en: "Zoroastrianism", hi: "पारसी धर्म" }
          ],
          correctAnswer: { en: "Sikhism", hi: "सिख धर्म" },
          explanation: {
            en: "Guru Nanak was the first Guru and founder of Sikhism.",
            hi: "गुरु नानक देव सिख धर्म के प्रथम गुरु और संस्थापक थे।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-013",
          question: {
            en: "Who was the tenth Guru of the Sikhs?",
            hi: "सिखों के दसवें गुरु कौन थे?"
          },
          options: [
            { en: "Guru Gobind Singh", hi: "गुरु गोबिंद सिंह" },
            { en: "Guru Nanak", hi: "गुरु नानक" },
            { en: "Guru Arjan Dev", hi: "गुरु अर्जुन देव" },
            { en: "Guru Tegh Bahadur", hi: "गुरु तेग बहादुर" }
          ],
          correctAnswer: { en: "Guru Gobind Singh", hi: "गुरु गोबिंद सिंह" },
          explanation: {
            en: "Guru Gobind Singh founded the Khalsa.",
            hi: "गुरु गोबिंद सिंह ने खालसा पंथ की स्थापना की।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-014",
          question: {
            en: "With which movement was Kabir associated?",
            hi: "कबीरदास किस आंदोलन से जुड़े थे?"
          },
          options: [
            { en: "The Bhakti movement", hi: "भक्ति आंदोलन" },
            { en: "The Swadeshi movement", hi: "स्वदेशी आंदोलन" },
            { en: "The Non-Cooperation movement", hi: "असहयोग आंदोलन" },
            { en: "The Chipko movement", hi: "चिपको आंदोलन" }
          ],
          correctAnswer: { en: "The Bhakti movement", hi: "भक्ति आंदोलन" },
          explanation: {
            en: "Kabir was a leading saint-poet of the Bhakti movement.",
            hi: "कबीर भक्ति आंदोलन के प्रमुख संत-कवि थे।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-015",
          question: {
            en: "Mirabai is famous for her devotion to whom?",
            hi: "मीराबाई किसकी भक्ति के लिए प्रसिद्ध हैं?"
          },
          options: [
            { en: "Lord Krishna", hi: "श्रीकृष्ण" },
            { en: "Lord Shiva", hi: "शिव" },
            { en: "Lord Rama", hi: "राम" },
            { en: "Lord Ganesha", hi: "गणेश" }
          ],
          correctAnswer: { en: "Lord Krishna", hi: "श्रीकृष्ण" },
          explanation: {
            en: "Mirabai is renowned for her songs devoted to Krishna.",
            hi: "मीराबाई कृष्ण भक्ति के पदों के लिए प्रसिद्ध हैं।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-016",
          question: {
            en: "Which is Tulsidas's most famous work?",
            hi: "'तुलसीदास' की सबसे प्रसिद्ध रचना कौन-सी है?"
          },
          options: [
            { en: "The Ramcharitmanas", hi: "रामचरितमानस" },
            { en: "Gitanjali", hi: "गीतांजलि" },
            { en: "Padmavat", hi: "पद्मावत" },
            { en: "Kamayani", hi: "कामायनी" }
          ],
          correctAnswer: { en: "The Ramcharitmanas", hi: "रामचरितमानस" },
          explanation: {
            en: "Tulsidas composed the Ramcharitmanas in Awadhi.",
            hi: "तुलसीदास ने अवधी में रामचरितमानस की रचना की।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-017",
          question: {
            en: "Surdas was a devotional poet of which deity?",
            hi: "'सूरदास' किसके भक्त कवि थे?"
          },
          options: [
            { en: "Lord Krishna", hi: "श्रीकृष्ण" },
            { en: "Lord Shiva", hi: "शिव" },
            { en: "Goddess Durga", hi: "दुर्गा" },
            { en: "Hanuman", hi: "हनुमान" }
          ],
          correctAnswer: { en: "Lord Krishna", hi: "श्रीकृष्ण" },
          explanation: {
            en: "Surdas was a famous poet devoted to Krishna.",
            hi: "सूरदास कृष्ण भक्ति के प्रसिद्ध कवि थे।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-018",
          question: {
            en: "In which languages did Premchand mainly write?",
            hi: "'प्रेमचंद' किस भाषा के प्रसिद्ध कथाकार थे?"
          },
          options: [
            { en: "Hindi and Urdu", hi: "हिंदी और उर्दू" },
            { en: "Bengali and Assamese", hi: "बांग्ला और असमिया" },
            { en: "Tamil and Telugu", hi: "तमिल और तेलुगु" },
            { en: "Marathi and Gujarati", hi: "मराठी और गुजराती" }
          ],
          correctAnswer: { en: "Hindi and Urdu", hi: "हिंदी और उर्दू" },
          explanation: {
            en: "Munshi Premchand was a great writer in Hindi and Urdu.",
            hi: "मुंशी प्रेमचंद हिंदी-उर्दू के महान कथाकार थे।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-019",
          question: {
            en: "Mahadevi Verma was a leading poet of which movement?",
            hi: "'महादेवी वर्मा' किस काव्यधारा की प्रमुख कवयित्री थीं?"
          },
          options: [
            { en: "Chhayavad", hi: "छायावाद" },
            { en: "Ritikal", hi: "रीतिकाल" },
            { en: "Bhaktikal", hi: "भक्तिकाल" },
            { en: "Virgatha period", hi: "वीरगाथा काल" }
          ],
          correctAnswer: { en: "Chhayavad", hi: "छायावाद" },
          explanation: {
            en: "She is considered a pillar of the Chhayavad movement.",
            hi: "महादेवी वर्मा छायावाद की प्रमुख स्तंभ मानी जाती हैं।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-020",
          question: {
            en: "For which poem is Subhadra Kumari Chauhan famous?",
            hi: "'सुभद्रा कुमारी चौहान' किस कविता के लिए प्रसिद्ध हैं?"
          },
          options: [
            { en: "Jhansi ki Rani", hi: "झाँसी की रानी" },
            { en: "Madhushala", hi: "मधुशाला" },
            { en: "Kamayani", hi: "कामायनी" },
            { en: "Rashmirathi", hi: "रश्मिरथी" }
          ],
          correctAnswer: { en: "Jhansi ki Rani", hi: "झाँसी की रानी" },
          explanation: {
            en: "Her poem on Rani Lakshmibai is widely known.",
            hi: "'खूब लड़ी मर्दानी वह तो झाँसी वाली रानी थी' उनकी प्रसिद्ध पंक्ति है।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-021",
          question: {
            en: "Who wrote 'Madhushala'?",
            hi: "'मधुशाला' के रचयिता कौन हैं?"
          },
          options: [
            { en: "Harivansh Rai Bachchan", hi: "हरिवंश राय बच्चन" },
            { en: "Jaishankar Prasad", hi: "जयशंकर प्रसाद" },
            { en: "Nirala", hi: "निराला" },
            { en: "Dinkar", hi: "दिनकर" }
          ],
          correctAnswer: { en: "Harivansh Rai Bachchan", hi: "हरिवंश राय बच्चन" },
          explanation: {
            en: "Madhushala is Harivansh Rai Bachchan's famous work.",
            hi: "मधुशाला हरिवंश राय बच्चन की प्रसिद्ध काव्य कृति है।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-022",
          question: {
            en: "Who composed 'Rashmirathi'?",
            hi: "'रश्मिरथी' के रचयिता कौन हैं?"
          },
          options: [
            { en: "Ramdhari Singh Dinkar", hi: "रामधारी सिंह दिनकर" },
            { en: "Tulsidas", hi: "तुलसीदास" },
            { en: "Mahadevi Verma", hi: "महादेवी वर्मा" },
            { en: "Premchand", hi: "प्रेमचंद" }
          ],
          correctAnswer: { en: "Ramdhari Singh Dinkar", hi: "रामधारी सिंह दिनकर" },
          explanation: {
            en: "National poet Dinkar wrote Rashmirathi.",
            hi: "राष्ट्रकवि दिनकर ने रश्मिरथी लिखी।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-023",
          question: {
            en: "Who is called India's 'Missile Man'?",
            hi: "भारत के 'मिसाइल मैन' किसे कहा जाता है?"
          },
          options: [
            { en: "Dr A. P. J. Abdul Kalam", hi: "डॉ. ए.पी.जे. अब्दुल कलाम" },
            { en: "Homi Bhabha", hi: "होमी भाभा" },
            { en: "Vikram Sarabhai", hi: "विक्रम साराभाई" },
            { en: "C. V. Raman", hi: "सी.वी. रमन" }
          ],
          correctAnswer: { en: "Dr A. P. J. Abdul Kalam", hi: "डॉ. ए.पी.जे. अब्दुल कलाम" },
          explanation: {
            en: "Dr Kalam led India's missile programme.",
            hi: "डॉ. कलाम भारत के मिसाइल कार्यक्रम के प्रमुख वैज्ञानिक थे।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-024",
          question: {
            en: "Whose autobiography is 'Wings of Fire'?",
            hi: "'विंग्स ऑफ फायर' किसकी आत्मकथा है?"
          },
          options: [
            { en: "Dr A. P. J. Abdul Kalam", hi: "डॉ. ए.पी.जे. अब्दुल कलाम" },
            { en: "Nehru", hi: "नेहरू" },
            { en: "Gandhi", hi: "गांधी" },
            { en: "Satyajit Ray", hi: "सत्यजित राय" }
          ],
          correctAnswer: { en: "Dr A. P. J. Abdul Kalam", hi: "डॉ. ए.पी.जे. अब्दुल कलाम" },
          explanation: {
            en: "'Wings of Fire' is Dr Kalam's autobiography.",
            hi: "'विंग्स ऑफ फायर' डॉ. कलाम की आत्मकथा है।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-025",
          question: {
            en: "Who is the father of India's space programme?",
            hi: "भारतीय अंतरिक्ष कार्यक्रम के जनक कौन हैं?"
          },
          options: [
            { en: "Vikram Sarabhai", hi: "विक्रम साराभाई" },
            { en: "Homi Bhabha", hi: "होमी भाभा" },
            { en: "Kalam", hi: "कलाम" },
            { en: "Raman", hi: "रमन" }
          ],
          correctAnswer: { en: "Vikram Sarabhai", hi: "विक्रम साराभाई" },
          explanation: {
            en: "Dr Vikram Sarabhai laid the foundation of ISRO.",
            hi: "डॉ. विक्रम साराभाई ने इसरो की नींव रखी।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-026",
          question: {
            en: "In which field did C. V. Raman win the Nobel Prize?",
            hi: "सी.वी. रमन को किस क्षेत्र में नोबेल पुरस्कार मिला?"
          },
          options: [
            { en: "Physics", hi: "भौतिकी" },
            { en: "Chemistry", hi: "रसायन" },
            { en: "Medicine", hi: "चिकित्सा" },
            { en: "Literature", hi: "साहित्य" }
          ],
          correctAnswer: { en: "Physics", hi: "भौतिकी" },
          explanation: {
            en: "Sir C. V. Raman won the Physics Nobel in 1930.",
            hi: "सर सी.वी. रमन को 1930 में भौतिकी का नोबेल मिला।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-027",
          question: {
            en: "In which field did Har Gobind Khorana win the Nobel Prize?",
            hi: "'हरगोविंद खुराना' को किस क्षेत्र में नोबेल पुरस्कार मिला?"
          },
          options: [
            { en: "Medicine", hi: "चिकित्सा" },
            { en: "Physics", hi: "भौतिकी" },
            { en: "Peace", hi: "शांति" },
            { en: "Economics", hi: "अर्थशास्त्र" }
          ],
          correctAnswer: { en: "Medicine", hi: "चिकित्सा" },
          explanation: {
            en: "Indian-born Har Gobind Khorana won the Nobel in Medicine.",
            hi: "भारतीय मूल के हरगोविंद खुराना को चिकित्सा का नोबेल मिला।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-028",
          question: {
            en: "In which field did Amartya Sen win the Nobel Prize?",
            hi: "'अमर्त्य सेन' को किस क्षेत्र में नोबेल पुरस्कार मिला?"
          },
          options: [
            { en: "Economics", hi: "अर्थशास्त्र" },
            { en: "Literature", hi: "साहित्य" },
            { en: "Physics", hi: "भौतिकी" },
            { en: "Peace", hi: "शांति" }
          ],
          correctAnswer: { en: "Economics", hi: "अर्थशास्त्र" },
          explanation: {
            en: "Amartya Sen won the Economics Nobel in 1998.",
            hi: "अमर्त्य सेन को 1998 में अर्थशास्त्र का नोबेल मिला।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-029",
          question: {
            en: "For what did Kailash Satyarthi receive the Nobel Peace Prize?",
            hi: "'कैलाश सत्यार्थी' को नोबेल शांति पुरस्कार किस कार्य के लिए मिला?"
          },
          options: [
            { en: "Working against child labour", hi: "बाल श्रम के विरुद्ध कार्य" },
            { en: "Space research", hi: "अंतरिक्ष अनुसंधान" },
            { en: "Sports", hi: "खेल" },
            { en: "Literature", hi: "साहित्य" }
          ],
          correctAnswer: { en: "Working against child labour", hi: "बाल श्रम के विरुद्ध कार्य" },
          explanation: {
            en: "Kailash Satyarthi campaigned against child labour.",
            hi: "कैलाश सत्यार्थी ने बाल श्रम के विरुद्ध अभियान चलाया।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-030",
          question: {
            en: "C. N. R. Rao is a famous scientist of which field?",
            hi: "'सी.एन.आर. राव' किस क्षेत्र के प्रसिद्ध वैज्ञानिक हैं?"
          },
          options: [
            { en: "Chemistry", hi: "रसायन विज्ञान" },
            { en: "Astronomy", hi: "खगोल विज्ञान" },
            { en: "Botany", hi: "वनस्पति विज्ञान" },
            { en: "Geology", hi: "भूविज्ञान" }
          ],
          correctAnswer: { en: "Chemistry", hi: "रसायन विज्ञान" },
          explanation: {
            en: "He is a Bharat Ratna-winning chemist.",
            hi: "सी.एन.आर. राव भारत रत्न से सम्मानित रसायन वैज्ञानिक हैं।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-031",
          question: {
            en: "Which instrument did Jagadish Chandra Bose invent?",
            hi: "'जगदीश चंद्र बसु' ने किस यंत्र का आविष्कार किया?"
          },
          options: [
            { en: "The crescograph", hi: "क्रेस्कोग्राफ" },
            { en: "The thermometer", hi: "थर्मामीटर" },
            { en: "The telephone", hi: "टेलीफोन" },
            { en: "The radio", hi: "रेडियो" }
          ],
          correctAnswer: { en: "The crescograph", hi: "क्रेस्कोग्राफ" },
          explanation: {
            en: "The crescograph measures plant growth.",
            hi: "क्रेस्कोग्राफ से पौधों की वृद्धि मापी जाती है।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-032",
          question: {
            en: "Srinivasa Ramanujan's birthday is observed as which day?",
            hi: "'श्रीनिवास रामानुजन' की जयंती किस दिवस के रूप में मनाई जाती है?"
          },
          options: [
            { en: "National Mathematics Day", hi: "राष्ट्रीय गणित दिवस" },
            { en: "National Science Day", hi: "राष्ट्रीय विज्ञान दिवस" },
            { en: "Teachers' Day", hi: "शिक्षक दिवस" },
            { en: "Youth Day", hi: "युवा दिवस" }
          ],
          correctAnswer: { en: "National Mathematics Day", hi: "राष्ट्रीय गणित दिवस" },
          explanation: {
            en: "National Mathematics Day is observed on 22 December.",
            hi: "22 दिसंबर को राष्ट्रीय गणित दिवस मनाया जाता है।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-033",
          question: {
            en: "Sarojini Naidu became India's first woman to hold which post?",
            hi: "'सरोजिनी नायडू' भारत की पहली महिला किस पद पर पहुँचीं?"
          },
          options: [
            { en: "Governor of a state", hi: "किसी राज्य की राज्यपाल" },
            { en: "Prime Minister", hi: "प्रधानमंत्री" },
            { en: "President", hi: "राष्ट्रपति" },
            { en: "Chief Justice", hi: "मुख्य न्यायाधीश" }
          ],
          correctAnswer: { en: "Governor of a state", hi: "किसी राज्य की राज्यपाल" },
          explanation: {
            en: "She became Governor of Uttar Pradesh.",
            hi: "सरोजिनी नायडू उत्तर प्रदेश की राज्यपाल बनीं।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-034",
          question: {
            en: "Which office did Indira Gandhi hold?",
            hi: "'इंदिरा गांधी' किस पद पर रहीं?"
          },
          options: [
            { en: "Prime Minister", hi: "प्रधानमंत्री" },
            { en: "President", hi: "राष्ट्रपति" },
            { en: "Governor", hi: "राज्यपाल" },
            { en: "Chief Justice", hi: "मुख्य न्यायाधीश" }
          ],
          correctAnswer: { en: "Prime Minister", hi: "प्रधानमंत्री" },
          explanation: {
            en: "Indira Gandhi was India's first woman Prime Minister.",
            hi: "इंदिरा गांधी भारत की पहली महिला प्रधानमंत्री थीं।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-035",
          question: {
            en: "Who was India's first woman IPS officer?",
            hi: "भारत की पहली महिला आईपीएस अधिकारी कौन थीं?"
          },
          options: [
            { en: "Kiran Bedi", hi: "किरण बेदी" },
            { en: "Pratibha Patil", hi: "प्रतिभा पाटिल" },
            { en: "Meira Kumar", hi: "मीरा कुमार" },
            { en: "Sushma Swaraj", hi: "सुषमा स्वराज" }
          ],
          correctAnswer: { en: "Kiran Bedi", hi: "किरण बेदी" },
          explanation: {
            en: "Kiran Bedi was India's first woman IPS officer.",
            hi: "किरण बेदी भारत की पहली महिला आईपीएस अधिकारी थीं।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-036",
          question: {
            en: "With which field was Kalpana Chawla associated?",
            hi: "'कल्पना चावला' किस क्षेत्र से जुड़ी थीं?"
          },
          options: [
            { en: "Space flight", hi: "अंतरिक्ष यात्रा" },
            { en: "Medicine", hi: "चिकित्सा" },
            { en: "Politics", hi: "राजनीति" },
            { en: "Music", hi: "संगीत" }
          ],
          correctAnswer: { en: "Space flight", hi: "अंतरिक्ष यात्रा" },
          explanation: {
            en: "She was the first woman of Indian origin in space.",
            hi: "कल्पना चावला अंतरिक्ष जाने वाली भारतीय मूल की पहली महिला थीं।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-037",
          question: {
            en: "In which city did Mother Teresa mainly serve?",
            hi: "'मदर टेरेसा' ने किस शहर में सेवा कार्य किया?"
          },
          options: [
            { en: "Kolkata", hi: "कोलकाता" },
            { en: "Mumbai", hi: "मुंबई" },
            { en: "Delhi", hi: "दिल्ली" },
            { en: "Chennai", hi: "चेन्नई" }
          ],
          correctAnswer: { en: "Kolkata", hi: "कोलकाता" },
          explanation: {
            en: "She founded the Missionaries of Charity in Kolkata.",
            hi: "मदर टेरेसा ने कोलकाता में मिशनरीज ऑफ चैरिटी की स्थापना की।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-038",
          question: {
            en: "To which field did Ravi Shankar and Bismillah Khan belong?",
            hi: "'रवि शंकर' और 'बिस्मिल्लाह खाँ' किस क्षेत्र से थे?"
          },
          options: [
            { en: "Classical music", hi: "शास्त्रीय संगीत" },
            { en: "Painting", hi: "चित्रकला" },
            { en: "Sports", hi: "खेल" },
            { en: "Science", hi: "विज्ञान" }
          ],
          correctAnswer: { en: "Classical music", hi: "शास्त्रीय संगीत" },
          explanation: {
            en: "Both were Bharat Ratna-winning musicians.",
            hi: "दोनों भारत रत्न से सम्मानित महान संगीतकार थे।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-039",
          question: {
            en: "In which field was M. S. Subbulakshmi a great artist?",
            hi: "'एम.एस. सुब्बुलक्ष्मी' किस क्षेत्र की महान कलाकार थीं?"
          },
          options: [
            { en: "Carnatic classical singing", hi: "कर्नाटक शास्त्रीय गायन" },
            { en: "Dance", hi: "नृत्य" },
            { en: "Painting", hi: "चित्रकला" },
            { en: "Sculpture", hi: "मूर्तिकला" }
          ],
          correctAnswer: { en: "Carnatic classical singing", hi: "कर्नाटक शास्त्रीय गायन" },
          explanation: {
            en: "She was a world-famous Carnatic vocalist.",
            hi: "एम.एस. सुब्बुलक्ष्मी विश्वप्रसिद्ध कर्नाटक गायिका थीं।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-040",
          question: {
            en: "With which dance was Rukmini Devi Arundale associated?",
            hi: "'रुक्मिणी देवी अरुंडेल' किस नृत्य से जुड़ी थीं?"
          },
          options: [
            { en: "Bharatanatyam", hi: "भरतनाट्यम" },
            { en: "Kathak", hi: "कथक" },
            { en: "Odissi", hi: "ओडिसी" },
            { en: "Manipuri", hi: "मणिपुरी" }
          ],
          correctAnswer: { en: "Bharatanatyam", hi: "भरतनाट्यम" },
          explanation: {
            en: "She restored Bharatanatyam to wide respect.",
            hi: "उन्होंने भरतनाट्यम को नई प्रतिष्ठा दिलाई।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-041",
          question: {
            en: "For what is Birsa Munda remembered?",
            hi: "'बिरसा मुंडा' किसके लिए प्रसिद्ध हैं?"
          },
          options: [
            { en: "His fight for tribal rights", hi: "आदिवासी अधिकारों के संघर्ष" },
            { en: "Space research", hi: "अंतरिक्ष अनुसंधान" },
            { en: "Music", hi: "संगीत" },
            { en: "Painting", hi: "चित्रकला" }
          ],
          correctAnswer: { en: "His fight for tribal rights", hi: "आदिवासी अधिकारों के संघर्ष" },
          explanation: {
            en: "Birsa Munda fought the British for tribal rights.",
            hi: "बिरसा मुंडा ने आदिवासियों के अधिकारों के लिए अंग्रेजों से संघर्ष किया।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-042",
          question: {
            en: "Rani Durgavati was a brave queen of which region?",
            hi: "'रानी दुर्गावती' किस क्षेत्र की वीरांगना थीं?"
          },
          options: [
            { en: "Gondwana", hi: "गोंडवाना" },
            { en: "Jhansi", hi: "झाँसी" },
            { en: "Mewar", hi: "मेवाड़" },
            { en: "Awadh", hi: "अवध" }
          ],
          correctAnswer: { en: "Gondwana", hi: "गोंडवाना" },
          explanation: {
            en: "She fought the Mughals defending Gondwana.",
            hi: "रानी दुर्गावती ने गोंडवाना की रक्षा के लिए मुगलों से युद्ध किया।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-043",
          question: {
            en: "For what is Ahilyabai Holkar remembered?",
            hi: "'अहिल्याबाई होल्कर' किस लिए प्रसिद्ध हैं?"
          },
          options: [
            { en: "Just rule and building temples", hi: "न्यायप्रिय शासन और मंदिर निर्माण" },
            { en: "Sea voyages", hi: "समुद्री यात्रा" },
            { en: "Painting", hi: "चित्रकला" },
            { en: "Sports", hi: "खेल" }
          ],
          correctAnswer: { en: "Just rule and building temples", hi: "न्यायप्रिय शासन और मंदिर निर्माण" },
          explanation: {
            en: "She ruled Indore justly and built many temples.",
            hi: "अहिल्याबाई ने इंदौर में न्यायप्रिय शासन किया और अनेक मंदिर बनवाए।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-044",
          question: {
            en: "What is Chandra Shekhar Azad famous for?",
            hi: "'चंद्रशेखर आजाद' के बारे में क्या प्रसिद्ध है?"
          },
          options: [
            { en: "His vow never to be captured alive", hi: "जीवित न पकड़े जाने की प्रतिज्ञा" },
            { en: "Founding the navy", hi: "नौसेना की स्थापना" },
            { en: "Writing the Constitution", hi: "संविधान लेखन" },
            { en: "Winning a Nobel Prize", hi: "नोबेल पुरस्कार" }
          ],
          correctAnswer: { en: "His vow never to be captured alive", hi: "जीवित न पकड़े जाने की प्रतिज्ञा" },
          explanation: {
            en: "He vowed the British would never take him alive.",
            hi: "उन्होंने प्रतिज्ञा की थी कि वे जीवित अंग्रेजों के हाथ नहीं आएँगे।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-045",
          question: {
            en: "Lal Bahadur Shastri was Prime Minister during which war?",
            hi: "'लाल बहादुर शास्त्री' किस युद्ध के समय प्रधानमंत्री थे?"
          },
          options: [
            { en: "The 1965 India-Pakistan war", hi: "1965 का भारत-पाक युद्ध" },
            { en: "The 1962 India-China war", hi: "1962 का भारत-चीन युद्ध" },
            { en: "The 1971 war", hi: "1971 का युद्ध" },
            { en: "The Kargil war", hi: "कारगिल युद्ध" }
          ],
          correctAnswer: { en: "The 1965 India-Pakistan war", hi: "1965 का भारत-पाक युद्ध" },
          explanation: {
            en: "He was Prime Minister during the 1965 war.",
            hi: "1965 के युद्ध के समय शास्त्री जी प्रधानमंत्री थे।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-046",
          question: {
            en: "Vallabhbhai Patel's birthday is observed as which day?",
            hi: "'वल्लभभाई पटेल' की जयंती किस दिवस के रूप में मनाई जाती है?"
          },
          options: [
            { en: "National Unity Day", hi: "राष्ट्रीय एकता दिवस" },
            { en: "Republic Day", hi: "गणतंत्र दिवस" },
            { en: "Teachers' Day", hi: "शिक्षक दिवस" },
            { en: "Children's Day", hi: "बाल दिवस" }
          ],
          correctAnswer: { en: "National Unity Day", hi: "राष्ट्रीय एकता दिवस" },
          explanation: {
            en: "National Unity Day falls on 31 October.",
            hi: "31 अक्टूबर को राष्ट्रीय एकता दिवस मनाया जाता है।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-047",
          question: {
            en: "Whose statue is the Statue of Unity?",
            hi: "'स्टैच्यू ऑफ यूनिटी' किसकी प्रतिमा है?"
          },
          options: [
            { en: "Sardar Vallabhbhai Patel", hi: "सरदार वल्लभभाई पटेल" },
            { en: "Mahatma Gandhi", hi: "महात्मा गांधी" },
            { en: "Nehru", hi: "नेहरू" },
            { en: "Shivaji", hi: "शिवाजी" }
          ],
          correctAnswer: { en: "Sardar Vallabhbhai Patel", hi: "सरदार वल्लभभाई पटेल" },
          explanation: {
            en: "Located in Gujarat, it is among the world's tallest statues.",
            hi: "गुजरात में स्थित यह विश्व की सबसे ऊँची प्रतिमाओं में है।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-048",
          question: {
            en: "Maulana Abul Kalam Azad's birthday is observed as which day?",
            hi: "'मौलाना अबुल कलाम आजाद' की जयंती किस दिवस के रूप में मनाई जाती है?"
          },
          options: [
            { en: "National Education Day", hi: "राष्ट्रीय शिक्षा दिवस" },
            { en: "Science Day", hi: "विज्ञान दिवस" },
            { en: "Youth Day", hi: "युवा दिवस" },
            { en: "Sports Day", hi: "खेल दिवस" }
          ],
          correctAnswer: { en: "National Education Day", hi: "राष्ट्रीय शिक्षा दिवस" },
          explanation: {
            en: "National Education Day is observed on 11 November.",
            hi: "11 नवंबर को राष्ट्रीय शिक्षा दिवस मनाया जाता है।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-049",
          question: {
            en: "By what name is Dadabhai Naoroji known?",
            hi: "'दादाभाई नौरोजी' को किस नाम से जाना जाता है?"
          },
          options: [
            { en: "The Grand Old Man of India", hi: "भारत के वयोवृद्ध पुरुष" },
            { en: "The Iron Man", hi: "लौह पुरुष" },
            { en: "Netaji", hi: "नेताजी" },
            { en: "The Missile Man", hi: "मिसाइल मैन" }
          ],
          correctAnswer: { en: "The Grand Old Man of India", hi: "भारत के वयोवृद्ध पुरुष" },
          explanation: {
            en: "He is called the Grand Old Man of India.",
            hi: "दादाभाई नौरोजी को 'ग्रैंड ओल्ड मैन ऑफ इंडिया' कहा जाता है।"
          }
        },
        {
          id: "gk-class7-famouspersonalities-050",
          question: {
            en: "Gopal Krishna Gokhale is regarded as the political mentor of whom?",
            hi: "'गोपाल कृष्ण गोखले' किसके राजनीतिक गुरु माने जाते हैं?"
          },
          options: [
            { en: "Mahatma Gandhi", hi: "महात्मा गांधी" },
            { en: "Bhagat Singh", hi: "भगत सिंह" },
            { en: "Tilak", hi: "तिलक" },
            { en: "Patel", hi: "पटेल" }
          ],
          correctAnswer: { en: "Mahatma Gandhi", hi: "महात्मा गांधी" },
          explanation: {
            en: "Gandhiji regarded Gokhale as his political guru.",
            hi: "गांधी जी ने गोखले को अपना राजनीतिक गुरु माना।"
          }
        }
          ]
        },
        {
          id: "inventions-discoveries",
          name: {
            en: "Inventions & Discoveries",
            hi: "आविष्कार एवं खोज"
          },
          questions: [
        {
          id: "gk-class7-inventionsdiscoveries-001",
          question: {
            en: "Which scientist's dynamo work made electricity generation possible?",
            hi: "डायनमो का आविष्कार कर विद्युत उत्पादन संभव बनाने वाले वैज्ञानिक कौन थे?"
          },
          options: [
            { en: "Michael Faraday", hi: "माइकल फैराडे" },
            { en: "Edison", hi: "एडिसन" },
            { en: "Volta", hi: "वोल्टा" },
            { en: "Ohm", hi: "ओम" }
          ],
          correctAnswer: { en: "Michael Faraday", hi: "माइकल फैराडे" },
          explanation: {
            en: "Faraday's electromagnetic induction led to dynamos and generators.",
            hi: "फैराडे के विद्युत चुंबकीय प्रेरण से डायनमो और जनित्र संभव हुए।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-002",
          question: {
            en: "Who made the first practical electric bulb?",
            hi: "विद्युत बल्ब का व्यावहारिक रूप किसने बनाया?"
          },
          options: [
            { en: "Thomas Edison", hi: "थॉमस एडिसन" },
            { en: "Faraday", hi: "फैराडे" },
            { en: "Tesla", hi: "टेस्ला" },
            { en: "Marconi", hi: "मार्कोनी" }
          ],
          correctAnswer: { en: "Thomas Edison", hi: "थॉमस एडिसन" },
          explanation: {
            en: "Thomas Alva Edison made the practical light bulb.",
            hi: "थॉमस अल्वा एडिसन ने व्यावहारिक विद्युत बल्ब बनाया।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-003",
          question: {
            en: "Who invented the phonograph?",
            hi: "ग्रामोफोन का आविष्कार किसने किया?"
          },
          options: [
            { en: "Thomas Edison", hi: "थॉमस एडिसन" },
            { en: "Bell", hi: "बेल" },
            { en: "Marconi", hi: "मार्कोनी" },
            { en: "Baird", hi: "बेयर्ड" }
          ],
          correctAnswer: { en: "Thomas Edison", hi: "थॉमस एडिसन" },
          explanation: {
            en: "Edison built the phonograph to record sound.",
            hi: "ध्वनि रिकॉर्ड करने वाला फोनोग्राफ एडिसन ने बनाया।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-004",
          question: {
            en: "In which year was the telephone invented?",
            hi: "टेलीफोन का आविष्कार किस वर्ष हुआ?"
          },
          options: [
            "1876",
            "1901",
            "1826",
            "1920"
          ],
          correctAnswer: "1876",
          explanation: {
            en: "Alexander Graham Bell invented it in 1876.",
            hi: "अलेक्जेंडर ग्राहम बेल ने 1876 में टेलीफोन बनाया।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-005",
          question: {
            en: "Who invented wireless telegraphy, leading to radio?",
            hi: "बेतार टेलीग्राफी (रेडियो) का आविष्कार किसने किया?"
          },
          options: [
            { en: "Guglielmo Marconi", hi: "मार्कोनी" },
            { en: "Bell", hi: "बेल" },
            { en: "Edison", hi: "एडिसन" },
            { en: "Watt", hi: "वाट" }
          ],
          correctAnswer: { en: "Guglielmo Marconi", hi: "मार्कोनी" },
          explanation: {
            en: "Marconi developed wireless message transmission.",
            hi: "मार्कोनी ने बेतार संदेश भेजने की तकनीक विकसित की।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-006",
          question: {
            en: "Who invented the television?",
            hi: "टेलीविजन का आविष्कार किसने किया?"
          },
          options: [
            { en: "John Logie Baird", hi: "जॉन लोगी बेयर्ड" },
            { en: "Edison", hi: "एडिसन" },
            { en: "Marconi", hi: "मार्कोनी" },
            { en: "Faraday", hi: "फैराडे" }
          ],
          correctAnswer: { en: "John Logie Baird", hi: "जॉन लोगी बेयर्ड" },
          explanation: {
            en: "John Logie Baird invented the television.",
            hi: "जॉन लोगी बेयर्ड ने टेलीविजन का आविष्कार किया।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-007",
          question: {
            en: "In which year did the Wright brothers fly the first aeroplane?",
            hi: "वायुयान का आविष्कार किस वर्ष हुआ?"
          },
          options: [
            "1903",
            "1912",
            "1890",
            "1925"
          ],
          correctAnswer: "1903",
          explanation: {
            en: "The Wright brothers made the first successful flight in 1903.",
            hi: "राइट बंधुओं ने 1903 में पहली सफल उड़ान भरी।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-008",
          question: {
            en: "In which year was penicillin discovered?",
            hi: "पेनिसिलिन की खोज किस वर्ष हुई?"
          },
          options: [
            "1928",
            "1945",
            "1900",
            "1955"
          ],
          correctAnswer: "1928",
          explanation: {
            en: "Alexander Fleming discovered penicillin in 1928.",
            hi: "अलेक्जेंडर फ्लेमिंग ने 1928 में पेनिसिलिन खोजी।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-009",
          question: {
            en: "Who developed the polio vaccine?",
            hi: "पोलियो का टीका किसने विकसित किया?"
          },
          options: [
            { en: "Jonas Salk", hi: "जोनास साल्क" },
            { en: "Edward Jenner", hi: "एडवर्ड जेनर" },
            { en: "Louis Pasteur", hi: "लुई पाश्चर" },
            { en: "Robert Koch", hi: "रॉबर्ट कोच" }
          ],
          correctAnswer: { en: "Jonas Salk", hi: "जोनास साल्क" },
          explanation: {
            en: "Jonas Salk developed the first effective polio vaccine.",
            hi: "जोनास साल्क ने पोलियो का पहला प्रभावी टीका बनाया।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-010",
          question: {
            en: "After whom is the process of pasteurisation named?",
            hi: "'पाश्चुरीकरण' विधि किसके नाम पर है?"
          },
          options: [
            { en: "Louis Pasteur", hi: "लुई पाश्चर" },
            { en: "Fleming", hi: "फ्लेमिंग" },
            { en: "Jenner", hi: "जेनर" },
            { en: "Lister", hi: "लिस्टर" }
          ],
          correctAnswer: { en: "Louis Pasteur", hi: "लुई पाश्चर" },
          explanation: {
            en: "Heating milk to kill germs is named after Pasteur.",
            hi: "दूध को गर्म कर कीटाणुरहित करने की विधि पाश्चर के नाम पर है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-011",
          question: {
            en: "Who first observed bacteria through a microscope?",
            hi: "जीवाणुओं की खोज सर्वप्रथम किसने की?"
          },
          options: [
            { en: "Antonie van Leeuwenhoek", hi: "एंटोनी वान ल्यूवेनहॉक" },
            { en: "Robert Hooke", hi: "रॉबर्ट हुक" },
            { en: "Pasteur", hi: "पाश्चर" },
            { en: "Darwin", hi: "डार्विन" }
          ],
          correctAnswer: { en: "Antonie van Leeuwenhoek", hi: "एंटोनी वान ल्यूवेनहॉक" },
          explanation: {
            en: "Leeuwenhoek first saw bacteria with his microscope.",
            hi: "ल्यूवेनहॉक ने अपने सूक्ष्मदर्शी से पहली बार जीवाणु देखे।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-012",
          question: {
            en: "Who discovered blood groups?",
            hi: "रक्त समूहों (ब्लड ग्रुप) की खोज किसने की?"
          },
          options: [
            { en: "Karl Landsteiner", hi: "कार्ल लैंडस्टीनर" },
            { en: "Harvey", hi: "हार्वे" },
            { en: "Fleming", hi: "फ्लेमिंग" },
            { en: "Mendel", hi: "मेंडल" }
          ],
          correctAnswer: { en: "Karl Landsteiner", hi: "कार्ल लैंडस्टीनर" },
          explanation: {
            en: "Karl Landsteiner discovered the ABO blood group system.",
            hi: "कार्ल लैंडस्टीनर ने ABO रक्त समूह प्रणाली खोजी।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-013",
          question: {
            en: "Who described the double helix structure of DNA?",
            hi: "डीएनए की द्विकुंडली संरचना किसने बताई?"
          },
          options: [
            { en: "Watson and Crick", hi: "वाटसन और क्रिक" },
            { en: "Mendel", hi: "मेंडल" },
            { en: "Darwin", hi: "डार्विन" },
            { en: "Hooke", hi: "हुक" }
          ],
          correctAnswer: { en: "Watson and Crick", hi: "वाटसन और क्रिक" },
          explanation: {
            en: "James Watson and Francis Crick described it.",
            hi: "जेम्स वाटसन और फ्रांसिस क्रिक ने DNA की द्विकुंडली संरचना बताई।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-014",
          question: {
            en: "Which scientist laid the foundation of vaccination?",
            hi: "टीकाकरण की नींव रखने वाले वैज्ञानिक कौन थे?"
          },
          options: [
            { en: "Edward Jenner", hi: "एडवर्ड जेनर" },
            { en: "Fleming", hi: "फ्लेमिंग" },
            { en: "Salk", hi: "साल्क" },
            { en: "Lister", hi: "लिस्टर" }
          ],
          correctAnswer: { en: "Edward Jenner", hi: "एडवर्ड जेनर" },
          explanation: {
            en: "Edward Jenner's smallpox vaccine began vaccination.",
            hi: "एडवर्ड जेनर ने चेचक का टीका बनाकर टीकाकरण की नींव रखी।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-015",
          question: {
            en: "In which year were X-rays discovered?",
            hi: "एक्स-किरणों की खोज किस वर्ष हुई?"
          },
          options: [
            "1895",
            "1920",
            "1870",
            "1945"
          ],
          correctAnswer: "1895",
          explanation: {
            en: "Wilhelm Roentgen discovered X-rays in 1895.",
            hi: "विल्हेम रॉन्टजन ने 1895 में एक्स-किरणें खोजीं।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-016",
          question: {
            en: "Who discovered radioactivity?",
            hi: "रेडियोसक्रियता की खोज किसने की?"
          },
          options: [
            { en: "Henri Becquerel", hi: "हेनरी बेकरल" },
            { en: "Roentgen", hi: "रॉन्टजन" },
            { en: "Rutherford", hi: "रदरफोर्ड" },
            { en: "Bohr", hi: "बोहर" }
          ],
          correctAnswer: { en: "Henri Becquerel", hi: "हेनरी बेकरल" },
          explanation: {
            en: "Henri Becquerel found radioactivity in uranium.",
            hi: "हेनरी बेकरल ने यूरेनियम में रेडियोसक्रियता खोजी।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-017",
          question: {
            en: "How many Nobel Prizes did Marie Curie receive?",
            hi: "मैरी क्यूरी को कितनी बार नोबेल पुरस्कार मिला?"
          },
          options: [
            "2",
            "1",
            "3",
            "4"
          ],
          correctAnswer: "2",
          explanation: {
            en: "She won Nobels in both Physics and Chemistry.",
            hi: "मैरी क्यूरी को भौतिकी और रसायन दोनों में नोबेल मिला।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-018",
          question: {
            en: "Who discovered the nucleus of the atom?",
            hi: "परमाणु के नाभिक की खोज किसने की?"
          },
          options: [
            { en: "Ernest Rutherford", hi: "अर्नेस्ट रदरफोर्ड" },
            { en: "Thomson", hi: "थॉमसन" },
            { en: "Dalton", hi: "डाल्टन" },
            { en: "Chadwick", hi: "चैडविक" }
          ],
          correctAnswer: { en: "Ernest Rutherford", hi: "अर्नेस्ट रदरफोर्ड" },
          explanation: {
            en: "Rutherford's gold foil experiment revealed the nucleus.",
            hi: "रदरफोर्ड के स्वर्ण पत्र प्रयोग से नाभिक की खोज हुई।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-019",
          question: {
            en: "Who first put forward the atomic theory in modern science?",
            hi: "परमाणु सिद्धांत सबसे पहले किसने प्रस्तुत किया?"
          },
          options: [
            { en: "John Dalton", hi: "जॉन डाल्टन" },
            { en: "Rutherford", hi: "रदरफोर्ड" },
            { en: "Bohr", hi: "बोहर" },
            { en: "Einstein", hi: "आइंस्टीन" }
          ],
          correctAnswer: { en: "John Dalton", hi: "जॉन डाल्टन" },
          explanation: {
            en: "John Dalton gave the modern atomic theory.",
            hi: "जॉन डाल्टन ने आधुनिक परमाणु सिद्धांत दिया।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-020",
          question: {
            en: "Who is credited with the discovery of oxygen?",
            hi: "ऑक्सीजन गैस की खोज किसे दी जाती है?"
          },
          options: [
            { en: "Joseph Priestley", hi: "जोसेफ प्रीस्टले" },
            { en: "Dalton", hi: "डाल्टन" },
            { en: "Newton", hi: "न्यूटन" },
            { en: "Faraday", hi: "फैराडे" }
          ],
          correctAnswer: { en: "Joseph Priestley", hi: "जोसेफ प्रीस्टले" },
          explanation: {
            en: "Joseph Priestley isolated and identified oxygen.",
            hi: "जोसेफ प्रीस्टले ने ऑक्सीजन गैस अलग करके पहचानी।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-021",
          question: {
            en: "Who gave the laws of motion?",
            hi: "'गति के नियम' किसने दिए?"
          },
          options: [
            { en: "Isaac Newton", hi: "आइजैक न्यूटन" },
            { en: "Galileo", hi: "गैलीलियो" },
            { en: "Einstein", hi: "आइंस्टीन" },
            { en: "Kepler", hi: "केप्लर" }
          ],
          correctAnswer: { en: "Isaac Newton", hi: "आइजैक न्यूटन" },
          explanation: {
            en: "Sir Isaac Newton gave the three laws of motion.",
            hi: "सर आइजैक न्यूटन ने गति के तीन नियम दिए।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-022",
          question: {
            en: "Who gave the principle of buoyancy?",
            hi: "उत्प्लावन का सिद्धांत किसने दिया?"
          },
          options: [
            { en: "Archimedes", hi: "आर्किमिडीज" },
            { en: "Newton", hi: "न्यूटन" },
            { en: "Pascal", hi: "पास्कल" },
            { en: "Boyle", hi: "बॉयल" }
          ],
          correctAnswer: { en: "Archimedes", hi: "आर्किमिडीज" },
          explanation: {
            en: "Archimedes stated the law of upthrust on a submerged body.",
            hi: "आर्किमिडीज ने द्रव में डूबी वस्तु पर लगने वाले उत्प्लावन बल का नियम दिया।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-023",
          question: {
            en: "Who developed the periodic table?",
            hi: "आवर्त सारणी किसने विकसित की?"
          },
          options: [
            { en: "Mendeleev", hi: "मेंडलीव" },
            { en: "Dalton", hi: "डाल्टन" },
            { en: "Bohr", hi: "बोहर" },
            { en: "Lavoisier", hi: "लेवोज़िए" }
          ],
          correctAnswer: { en: "Mendeleev", hi: "मेंडलीव" },
          explanation: {
            en: "Dmitri Mendeleev created the periodic table of elements.",
            hi: "दिमित्री मेंडलीव ने तत्वों की आवर्त सारणी बनाई।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-024",
          question: {
            en: "Who proposed the theory of evolution?",
            hi: "'विकासवाद का सिद्धांत' किसने दिया?"
          },
          options: [
            { en: "Charles Darwin", hi: "चार्ल्स डार्विन" },
            { en: "Mendel", hi: "मेंडल" },
            { en: "Hooke", hi: "हुक" },
            { en: "Pasteur", hi: "पाश्चर" }
          ],
          correctAnswer: { en: "Charles Darwin", hi: "चार्ल्स डार्विन" },
          explanation: {
            en: "Charles Darwin proposed natural selection.",
            hi: "चार्ल्स डार्विन ने प्राकृतिक चयन का सिद्धांत दिया।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-025",
          question: {
            en: "Who gave the laws of heredity?",
            hi: "आनुवंशिकी के नियम किसने दिए?"
          },
          options: [
            { en: "Gregor Mendel", hi: "ग्रेगर मेंडल" },
            { en: "Darwin", hi: "डार्विन" },
            { en: "Watson", hi: "वाटसन" },
            { en: "Lamarck", hi: "लैमार्क" }
          ],
          correctAnswer: { en: "Gregor Mendel", hi: "ग्रेगर मेंडल" },
          explanation: {
            en: "Mendel derived them from experiments on pea plants.",
            hi: "मटर के पौधों पर प्रयोग कर मेंडल ने आनुवंशिकी के नियम दिए।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-026",
          question: {
            en: "On what principle does a thermos flask work?",
            hi: "थर्मस फ्लास्क का सिद्धांत किस पर आधारित है?"
          },
          options: [
            { en: "Preventing transfer of heat", hi: "ऊष्मा के स्थानांतरण को रोकना" },
            { en: "Producing heat", hi: "ऊष्मा बढ़ाना" },
            { en: "Generating electricity", hi: "बिजली बनाना" },
            { en: "Blocking sound", hi: "ध्वनि रोकना" }
          ],
          correctAnswer: { en: "Preventing transfer of heat", hi: "ऊष्मा के स्थानांतरण को रोकना" },
          explanation: {
            en: "A thermos blocks conduction, convection and radiation.",
            hi: "थर्मस चालन, संवहन और विकिरण तीनों को रोकता है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-027",
          question: {
            en: "In which areas are lasers used?",
            hi: "'लेजर' का प्रयोग किन क्षेत्रों में होता है?"
          },
          options: [
            { en: "Medicine, communication and industry", hi: "चिकित्सा, संचार और उद्योग" },
            { en: "Only sports", hi: "केवल खेल" },
            { en: "Only farming", hi: "केवल खेती" },
            { en: "Only cooking", hi: "केवल खाना पकाने" }
          ],
          correctAnswer: { en: "Medicine, communication and industry", hi: "चिकित्सा, संचार और उद्योग" },
          explanation: {
            en: "Lasers serve in surgery, optical fibre and cutting.",
            hi: "लेजर का प्रयोग शल्य चिकित्सा, ऑप्टिकल फाइबर और कटाई में होता है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-028",
          question: {
            en: "On which principle does optical fibre work?",
            hi: "ऑप्टिकल फाइबर किस सिद्धांत पर कार्य करता है?"
          },
          options: [
            { en: "Total internal reflection of light", hi: "प्रकाश का पूर्ण आंतरिक परावर्तन" },
            { en: "Reflection of sound", hi: "ध्वनि का परावर्तन" },
            { en: "Magnetic attraction", hi: "चुंबकीय आकर्षण" },
            { en: "Heat conduction", hi: "ऊष्मा चालन" }
          ],
          correctAnswer: { en: "Total internal reflection of light", hi: "प्रकाश का पूर्ण आंतरिक परावर्तन" },
          explanation: {
            en: "Light travels along the fibre by total internal reflection.",
            hi: "प्रकाश पूर्ण आंतरिक परावर्तन से फाइबर में आगे बढ़ता है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-029",
          question: {
            en: "Who is called the father of the computer?",
            hi: "कंप्यूटर का जनक किसे कहा जाता है?"
          },
          options: [
            { en: "Charles Babbage", hi: "चार्ल्स बैबेज" },
            { en: "Turing", hi: "ट्यूरिंग" },
            { en: "Gates", hi: "गेट्स" },
            { en: "Jobs", hi: "जॉब्स" }
          ],
          correctAnswer: { en: "Charles Babbage", hi: "चार्ल्स बैबेज" },
          explanation: {
            en: "Charles Babbage conceived the Analytical Engine.",
            hi: "चार्ल्स बैबेज ने एनालिटिकल इंजन की कल्पना की।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-030",
          question: {
            en: "Who is regarded as the world's first computer programmer?",
            hi: "विश्व की पहली कंप्यूटर प्रोग्रामर किसे माना जाता है?"
          },
          options: [
            { en: "Ada Lovelace", hi: "एडा लवलेस" },
            { en: "Grace Hopper", hi: "ग्रेस हॉपर" },
            { en: "Marie Curie", hi: "मैरी क्यूरी" },
            { en: "Alan Turing", hi: "एलन ट्यूरिंग" }
          ],
          correctAnswer: { en: "Ada Lovelace", hi: "एडा लवलेस" },
          explanation: {
            en: "Ada Lovelace wrote the first algorithm for Babbage's engine.",
            hi: "एडा लवलेस ने बैबेज के इंजन के लिए पहला एल्गोरिद्म लिखा।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-031",
          question: {
            en: "Around which year was the World Wide Web created?",
            hi: "वर्ल्ड वाइड वेब किस वर्ष के आसपास बनाया गया?"
          },
          options: [
            "1989",
            "1969",
            "2000",
            "1975"
          ],
          correctAnswer: "1989",
          explanation: {
            en: "Tim Berners-Lee proposed the World Wide Web in 1989.",
            hi: "टिम बर्नर्स-ली ने 1989 में वर्ल्ड वाइड वेब का प्रस्ताव रखा।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-032",
          question: {
            en: "The invention of the transistor revolutionised which field?",
            hi: "'ट्रांजिस्टर' का आविष्कार किस क्षेत्र में क्रांति लाया?"
          },
          options: [
            { en: "Electronics", hi: "इलेक्ट्रॉनिक्स" },
            { en: "Agriculture", hi: "कृषि" },
            { en: "Surgery", hi: "चिकित्सा शल्य" },
            { en: "Textiles", hi: "वस्त्र उद्योग" }
          ],
          correctAnswer: { en: "Electronics", hi: "इलेक्ट्रॉनिक्स" },
          explanation: {
            en: "Transistors made electronic devices small and cheap.",
            hi: "ट्रांजिस्टर ने इलेक्ट्रॉनिक उपकरणों को छोटा और सस्ता बनाया।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-033",
          question: {
            en: "Where is the silicon chip used?",
            hi: "'सिलिकॉन चिप' का प्रयोग किसमें होता है?"
          },
          options: [
            { en: "In electronic circuits", hi: "इलेक्ट्रॉनिक परिपथों में" },
            { en: "In making cloth", hi: "कपड़े बनाने में" },
            { en: "In cooking", hi: "भोजन पकाने में" },
            { en: "In road building", hi: "सड़क बनाने में" }
          ],
          correctAnswer: { en: "In electronic circuits", hi: "इलेक्ट्रॉनिक परिपथों में" },
          explanation: {
            en: "Silicon chips form the circuits of computers and phones.",
            hi: "सिलिकॉन चिप कंप्यूटर और मोबाइल के परिपथों का आधार है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-034",
          question: {
            en: "On what principle does a refrigerator work?",
            hi: "'रेफ्रिजरेटर' किस सिद्धांत पर कार्य करता है?"
          },
          options: [
            { en: "Removing heat through evaporation", hi: "वाष्पन से ऊष्मा हटाना" },
            { en: "Storing ice", hi: "बर्फ जमा करना" },
            { en: "Generating power", hi: "बिजली बनाना" },
            { en: "Blocking air", hi: "हवा रोकना" }
          ],
          correctAnswer: { en: "Removing heat through evaporation", hi: "वाष्पन से ऊष्मा हटाना" },
          explanation: {
            en: "Evaporating refrigerant carries heat out of the cabinet.",
            hi: "शीतलक के वाष्पन से भीतर की ऊष्मा बाहर निकाली जाती है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-035",
          question: {
            en: "How does a microwave oven heat food?",
            hi: "'माइक्रोवेव ओवन' भोजन कैसे गर्म करता है?"
          },
          options: [
            { en: "By vibrating the water molecules", hi: "जल कणों को कंपित करके" },
            { en: "By lighting a fire", hi: "आग जलाकर" },
            { en: "By melting ice", hi: "बर्फ पिघलाकर" },
            { en: "By pumping air", hi: "हवा भरकर" }
          ],
          correctAnswer: { en: "By vibrating the water molecules", hi: "जल कणों को कंपित करके" },
          explanation: {
            en: "Microwaves vibrate water molecules, producing heat.",
            hi: "माइक्रोवेव तरंगें भोजन के जल अणुओं को कंपित कर ऊष्मा उत्पन्न करती हैं।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-036",
          question: {
            en: "A solar cell converts which energy into electricity?",
            hi: "'सोलर सेल' किस ऊर्जा को बिजली में बदलता है?"
          },
          options: [
            { en: "Light energy", hi: "प्रकाश ऊर्जा" },
            { en: "Sound energy", hi: "ध्वनि ऊर्जा" },
            { en: "Chemical energy", hi: "रासायनिक ऊर्जा" },
            { en: "Wind energy", hi: "पवन ऊर्जा" }
          ],
          correctAnswer: { en: "Light energy", hi: "प्रकाश ऊर्जा" },
          explanation: {
            en: "A solar cell turns sunlight directly into electricity.",
            hi: "सोलर सेल सूर्य के प्रकाश को सीधे विद्युत में बदलता है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-037",
          question: {
            en: "What was the seismograph invented to do?",
            hi: "'सीस्मोग्राफ' का आविष्कार किसलिए हुआ?"
          },
          options: [
            { en: "Record earthquake waves", hi: "भूकंप की तरंगें दर्ज करना" },
            { en: "Measure rainfall", hi: "वर्षा मापना" },
            { en: "Measure wind speed", hi: "हवा की गति मापना" },
            { en: "Measure temperature", hi: "तापमान मापना" }
          ],
          correctAnswer: { en: "Record earthquake waves", hi: "भूकंप की तरंगें दर्ज करना" },
          explanation: {
            en: "A seismograph records seismic waves.",
            hi: "सीस्मोग्राफ भूकंपीय तरंगों को दर्ज करता है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-038",
          question: {
            en: "Who invented the stethoscope?",
            hi: "'स्टेथोस्कोप' का आविष्कार किसने किया?"
          },
          options: [
            { en: "Rene Laennec", hi: "रेने लेनेक" },
            { en: "Fleming", hi: "फ्लेमिंग" },
            { en: "Jenner", hi: "जेनर" },
            { en: "Pasteur", hi: "पाश्चर" }
          ],
          correctAnswer: { en: "Rene Laennec", hi: "रेने लेनेक" },
          explanation: {
            en: "French physician Rene Laennec invented it.",
            hi: "फ्रांसीसी चिकित्सक रेने लेनेक ने स्टेथोस्कोप बनाया।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-039",
          question: {
            en: "What are CT scans and MRI used for?",
            hi: "'सीटी स्कैन' और 'एमआरआई' का प्रयोग किसमें होता है?"
          },
          options: [
            { en: "Examining the inside of the body", hi: "शरीर के भीतर की जाँच" },
            { en: "Forecasting weather", hi: "मौसम की भविष्यवाणी" },
            { en: "Space travel", hi: "अंतरिक्ष यात्रा" },
            { en: "Farming", hi: "खेती" }
          ],
          correctAnswer: { en: "Examining the inside of the body", hi: "शरीर के भीतर की जाँच" },
          explanation: {
            en: "They image the body's interior without surgery.",
            hi: "ये तकनीकें बिना चीरा लगाए शरीर के भीतर का चित्र देती हैं।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-040",
          question: {
            en: "Which civilisation contributed zero and the decimal system?",
            hi: "शून्य और दशमलव प्रणाली का योगदान किस सभ्यता का है?"
          },
          options: [
            { en: "Indian", hi: "भारतीय" },
            { en: "Roman", hi: "रोमन" },
            { en: "Greek", hi: "यूनानी" },
            { en: "Egyptian", hi: "मिस्री" }
          ],
          correctAnswer: { en: "Indian", hi: "भारतीय" },
          explanation: {
            en: "Zero and the decimal system came from India.",
            hi: "शून्य और दशमलव प्रणाली भारत की देन है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-041",
          question: {
            en: "In which field was the ancient scholar Charaka an authority?",
            hi: "'चरक' किस क्षेत्र के प्राचीन विद्वान थे?"
          },
          options: [
            { en: "Ayurveda or medicine", hi: "आयुर्वेद (चिकित्सा)" },
            { en: "Astronomy", hi: "खगोल" },
            { en: "Mathematics", hi: "गणित" },
            { en: "Music", hi: "संगीत" }
          ],
          correctAnswer: { en: "Ayurveda or medicine", hi: "आयुर्वेद (चिकित्सा)" },
          explanation: {
            en: "The Charaka Samhita is a famous Ayurvedic text.",
            hi: "चरक संहिता आयुर्वेद का प्रसिद्ध ग्रंथ है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-042",
          question: {
            en: "Sushruta is regarded as the father of which field?",
            hi: "'सुश्रुत' को किस क्षेत्र का जनक माना जाता है?"
          },
          options: [
            { en: "Surgery", hi: "शल्य चिकित्सा" },
            { en: "Astronomy", hi: "खगोल विज्ञान" },
            { en: "Chemistry", hi: "रसायन" },
            { en: "Geography", hi: "भूगोल" }
          ],
          correctAnswer: { en: "Surgery", hi: "शल्य चिकित्सा" },
          explanation: {
            en: "Sushruta is called the father of ancient surgery.",
            hi: "सुश्रुत को प्राचीन शल्य चिकित्सा का जनक कहा जाता है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-043",
          question: {
            en: "What did Aryabhata correctly explain?",
            hi: "'आर्यभट्ट' ने किसकी व्याख्या की थी?"
          },
          options: [
            { en: "The Earth's rotation and eclipses", hi: "पृथ्वी का घूर्णन और ग्रहण" },
            { en: "The flow of electricity", hi: "बिजली का प्रवाह" },
            { en: "Atomic structure", hi: "परमाणु संरचना" },
            { en: "Blood circulation", hi: "रक्त परिसंचरण" }
          ],
          correctAnswer: { en: "The Earth's rotation and eclipses", hi: "पृथ्वी का घूर्णन और ग्रहण" },
          explanation: {
            en: "He explained Earth's rotation and that eclipses come from shadows.",
            hi: "आर्यभट्ट ने बताया कि पृथ्वी अपनी धुरी पर घूमती है और ग्रहण छाया से होते हैं।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-044",
          question: {
            en: "In which field was Bhaskaracharya a scholar?",
            hi: "'भास्कराचार्य' किस क्षेत्र के विद्वान थे?"
          },
          options: [
            { en: "Mathematics and astronomy", hi: "गणित और खगोल" },
            { en: "Medicine", hi: "चिकित्सा" },
            { en: "Music", hi: "संगीत" },
            { en: "Architecture", hi: "वास्तुकला" }
          ],
          correctAnswer: { en: "Mathematics and astronomy", hi: "गणित और खगोल" },
          explanation: {
            en: "He wrote mathematical works such as Lilavati.",
            hi: "भास्कराचार्य ने लीलावती जैसे गणित ग्रंथ लिखे।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-045",
          question: {
            en: "Nagarjuna was an ancient Indian scholar of which field?",
            hi: "'नागार्जुन' किस क्षेत्र के प्राचीन भारतीय विद्वान थे?"
          },
          options: [
            { en: "Chemistry", hi: "रसायन विज्ञान" },
            { en: "Astronomy", hi: "खगोल" },
            { en: "Music", hi: "संगीत" },
            { en: "Dance", hi: "नृत्य" }
          ],
          correctAnswer: { en: "Chemistry", hi: "रसायन विज्ञान" },
          explanation: {
            en: "Nagarjuna is regarded as a scholar of ancient Indian chemistry.",
            hi: "नागार्जुन को प्राचीन भारतीय रसायन विज्ञान का विद्वान माना जाता है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-046",
          question: {
            en: "Which was India's first indigenous supercomputer?",
            hi: "भारत का पहला स्वदेशी सुपर कंप्यूटर कौन-सा था?"
          },
          options: [
            "PARAM",
            "CRAY",
            "DEEP BLUE",
            "TITAN"
          ],
          correctAnswer: "PARAM",
          explanation: {
            en: "PARAM was India's first indigenous supercomputer.",
            hi: "परम भारत का पहला स्वदेशी सुपर कंप्यूटर था।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-047",
          question: {
            en: "What is the difference between an invention and a discovery?",
            hi: "'आविष्कार' और 'खोज' में क्या अंतर है?"
          },
          options: [
            { en: "An invention creates something new; a discovery finds what existed", hi: "आविष्कार नई वस्तु बनाना, खोज पहले से मौजूद को जानना" },
            { en: "They are the same", hi: "दोनों एक ही हैं" },
            { en: "Discovery applies only to machines", hi: "खोज केवल मशीनों की होती है" },
            { en: "Inventions occur only in nature", hi: "आविष्कार केवल प्रकृति में होते हैं" }
          ],
          correctAnswer: { en: "An invention creates something new; a discovery finds what existed", hi: "आविष्कार नई वस्तु बनाना, खोज पहले से मौजूद को जानना" },
          explanation: {
            en: "The bulb is an invention; gravity is a discovery.",
            hi: "बल्ब आविष्कार है, जबकि गुरुत्वाकर्षण खोज है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-048",
          question: {
            en: "What does a patent mean?",
            hi: "'पेटेंट' का क्या अर्थ है?"
          },
          options: [
            { en: "A legal right granted to an inventor", hi: "आविष्कारक को मिलने वाला कानूनी अधिकार" },
            { en: "A kind of machine", hi: "एक प्रकार की मशीन" },
            { en: "A scientist's degree", hi: "वैज्ञानिक की उपाधि" },
            { en: "The name of a laboratory", hi: "प्रयोगशाला का नाम" }
          ],
          correctAnswer: { en: "A legal right granted to an inventor", hi: "आविष्कारक को मिलने वाला कानूनी अधिकार" },
          explanation: {
            en: "A patent gives the inventor exclusive rights over the invention.",
            hi: "पेटेंट आविष्कारक को उसके आविष्कार पर विशेष अधिकार देता है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-049",
          question: {
            en: "What does robotics study?",
            hi: "'रोबोटिक्स' किसका अध्ययन है?"
          },
          options: [
            { en: "The design and working of robots", hi: "रोबोट की रचना और संचालन" },
            { en: "Plant growth", hi: "पौधों की वृद्धि" },
            { en: "The motion of stars", hi: "तारों की गति" },
            { en: "River flow", hi: "नदियों का बहाव" }
          ],
          correctAnswer: { en: "The design and working of robots", hi: "रोबोट की रचना और संचालन" },
          explanation: {
            en: "Robotics covers building and operating robots.",
            hi: "रोबोटिक्स में रोबोट बनाने और चलाने का अध्ययन होता है।"
          }
        },
        {
          id: "gk-class7-inventionsdiscoveries-050",
          question: {
            en: "At what scale does nanotechnology work?",
            hi: "'नैनो तकनीक' किस स्तर पर कार्य करती है?"
          },
          options: [
            { en: "At an extremely tiny atomic scale", hi: "अत्यंत सूक्ष्म परमाणविक स्तर" },
            { en: "At a very large scale", hi: "बहुत बड़े स्तर" },
            { en: "Only in space", hi: "केवल अंतरिक्ष में" },
            { en: "Only in the sea", hi: "केवल समुद्र में" }
          ],
          correctAnswer: { en: "At an extremely tiny atomic scale", hi: "अत्यंत सूक्ष्म परमाणविक स्तर" },
          explanation: {
            en: "Nanotechnology works with extremely small particles.",
            hi: "नैनो तकनीक अत्यंत सूक्ष्म कणों के स्तर पर काम करती है।"
          }
        }
          ]
        },
        {
          id: "space-universe",
          name: {
            en: "Space & Universe",
            hi: "अंतरिक्ष एवं ब्रह्मांड"
          },
          questions: [
        {
          id: "gk-class7-spaceuniverse-001",
          question: {
            en: "What lies at the centre of the solar system?",
            hi: "सौरमंडल का केंद्र क्या है?"
          },
          options: [
            { en: "The Sun", hi: "सूर्य" },
            { en: "The Earth", hi: "पृथ्वी" },
            { en: "The Moon", hi: "चंद्रमा" },
            { en: "Jupiter", hi: "बृहस्पति" }
          ],
          correctAnswer: { en: "The Sun", hi: "सूर्य" },
          explanation: {
            en: "All the planets orbit the Sun.",
            hi: "सभी ग्रह सूर्य की परिक्रमा करते हैं।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-002",
          question: {
            en: "Which is the third planet from the Sun?",
            hi: "सूर्य से दूरी के क्रम में तीसरा ग्रह कौन-सा है?"
          },
          options: [
            { en: "The Earth", hi: "पृथ्वी" },
            { en: "Venus", hi: "शुक्र" },
            { en: "Mars", hi: "मंगल" },
            { en: "Mercury", hi: "बुध" }
          ],
          correctAnswer: { en: "The Earth", hi: "पृथ्वी" },
          explanation: {
            en: "After Mercury and Venus, Earth is third.",
            hi: "बुध, शुक्र के बाद पृथ्वी तीसरा ग्रह है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-003",
          question: {
            en: "On which planet is life known to exist?",
            hi: "किस ग्रह पर जीवन ज्ञात है?"
          },
          options: [
            { en: "The Earth", hi: "पृथ्वी" },
            { en: "Mars", hi: "मंगल" },
            { en: "Venus", hi: "शुक्र" },
            { en: "Saturn", hi: "शनि" }
          ],
          correctAnswer: { en: "The Earth", hi: "पृथ्वी" },
          explanation: {
            en: "So far life is known only on Earth.",
            hi: "अब तक केवल पृथ्वी पर ही जीवन ज्ञात है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-004",
          question: {
            en: "Why is Earth called the 'Blue Planet'?",
            hi: "पृथ्वी को 'नीला ग्रह' क्यों कहा जाता है?"
          },
          options: [
            { en: "Because most of it is covered by water", hi: "अधिकांश भाग जल से ढका होने के कारण" },
            { en: "Because of blue soil", hi: "नीली मिट्टी के कारण" },
            { en: "Because of blue trees", hi: "नीले पेड़ों के कारण" },
            { en: "Because of blue gas", hi: "नीली गैस के कारण" }
          ],
          correctAnswer: { en: "Because most of it is covered by water", hi: "अधिकांश भाग जल से ढका होने के कारण" },
          explanation: {
            en: "About 71% of its surface is water, which looks blue from space.",
            hi: "पृथ्वी की सतह का लगभग 71% भाग जल है, जो अंतरिक्ष से नीला दिखता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-005",
          question: {
            en: "Which are the inner rocky planets?",
            hi: "सौरमंडल के आंतरिक (चट्टानी) ग्रह कौन-से हैं?"
          },
          options: [
            { en: "Mercury, Venus, Earth and Mars", hi: "बुध, शुक्र, पृथ्वी, मंगल" },
            { en: "Jupiter, Saturn, Uranus and Neptune", hi: "बृहस्पति, शनि, यूरेनस, नेपच्यून" },
            { en: "Only Earth and Mars", hi: "केवल पृथ्वी और मंगल" },
            { en: "Only Mercury and Venus", hi: "केवल बुध और शुक्र" }
          ],
          correctAnswer: { en: "Mercury, Venus, Earth and Mars", hi: "बुध, शुक्र, पृथ्वी, मंगल" },
          explanation: {
            en: "The first four planets are the rocky or terrestrial ones.",
            hi: "पहले चार ग्रह चट्टानी अथवा स्थलीय ग्रह कहलाते हैं।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-006",
          question: {
            en: "Which planets are called gas giants?",
            hi: "गैसीय दानव ग्रह कौन-से कहलाते हैं?"
          },
          options: [
            { en: "Jupiter and Saturn", hi: "बृहस्पति और शनि" },
            { en: "Mercury and Venus", hi: "बुध और शुक्र" },
            { en: "Earth and Mars", hi: "पृथ्वी और मंगल" },
            { en: "Only Neptune", hi: "केवल नेपच्यून" }
          ],
          correctAnswer: { en: "Jupiter and Saturn", hi: "बृहस्पति और शनि" },
          explanation: {
            en: "Jupiter and Saturn are huge gaseous planets.",
            hi: "बृहस्पति और शनि विशाल गैसीय ग्रह हैं।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-007",
          question: {
            en: "Which planet has the shortest rotation period?",
            hi: "किस ग्रह का घूर्णन काल सबसे कम है?"
          },
          options: [
            { en: "Jupiter", hi: "बृहस्पति" },
            { en: "Earth", hi: "पृथ्वी" },
            { en: "Venus", hi: "शुक्र" },
            { en: "Mercury", hi: "बुध" }
          ],
          correctAnswer: { en: "Jupiter", hi: "बृहस्पति" },
          explanation: {
            en: "Despite its size Jupiter spins once in about 10 hours.",
            hi: "विशाल होने पर भी बृहस्पति लगभग 10 घंटे में एक चक्कर पूरा करता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-008",
          question: {
            en: "Which planet rotates almost lying on its side?",
            hi: "कौन-सा ग्रह अपनी धुरी पर लगभग लेटा हुआ घूमता है?"
          },
          options: [
            { en: "Uranus", hi: "यूरेनस" },
            { en: "Mars", hi: "मंगल" },
            { en: "Saturn", hi: "शनि" },
            { en: "Mercury", hi: "बुध" }
          ],
          correctAnswer: { en: "Uranus", hi: "यूरेनस" },
          explanation: {
            en: "Uranus has an extremely tilted axis.",
            hi: "यूरेनस की धुरी बहुत अधिक झुकी हुई है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-009",
          question: {
            en: "Which is the farthest planet from the Sun?",
            hi: "सूर्य से सबसे दूर का ग्रह कौन-सा है?"
          },
          options: [
            { en: "Neptune", hi: "नेपच्यून" },
            { en: "Uranus", hi: "यूरेनस" },
            { en: "Saturn", hi: "शनि" },
            { en: "Jupiter", hi: "बृहस्पति" }
          ],
          correctAnswer: { en: "Neptune", hi: "नेपच्यून" },
          explanation: {
            en: "Among the eight planets Neptune is farthest.",
            hi: "आठ ग्रहों में नेपच्यून सूर्य से सबसे दूर है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-010",
          question: {
            en: "What is Jupiter's famous Great Red Spot?",
            hi: "बृहस्पति के प्रसिद्ध 'महान लाल धब्बे' का क्या अर्थ है?"
          },
          options: [
            { en: "A gigantic storm", hi: "एक विशाल तूफान" },
            { en: "A mountain", hi: "एक पर्वत" },
            { en: "A lake", hi: "एक झील" },
            { en: "A volcano", hi: "एक ज्वालामुखी" }
          ],
          correctAnswer: { en: "A gigantic storm", hi: "एक विशाल तूफान" },
          explanation: {
            en: "It is a huge storm raging for centuries.",
            hi: "यह सदियों से चल रहा विशाल तूफान है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-011",
          question: {
            en: "What is the atmosphere like on the Moon?",
            hi: "चंद्रमा पर वायुमंडल की क्या स्थिति है?"
          },
          options: [
            { en: "Almost none", hi: "लगभग नहीं के बराबर" },
            { en: "Like Earth's", hi: "पृथ्वी जैसा" },
            { en: "Very thick", hi: "बहुत घना" },
            { en: "Pure oxygen", hi: "केवल ऑक्सीजन" }
          ],
          correctAnswer: { en: "Almost none", hi: "लगभग नहीं के बराबर" },
          explanation: {
            en: "With no atmosphere, sound cannot travel on the Moon.",
            hi: "चंद्रमा पर वायुमंडल न होने से वहाँ ध्वनि नहीं चलती।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-012",
          question: {
            en: "Why do footprints last long on the Moon?",
            hi: "चंद्रमा पर पैरों के निशान लंबे समय तक क्यों रहते हैं?"
          },
          options: [
            { en: "There is no wind or water there", hi: "वहाँ हवा और पानी नहीं है" },
            { en: "The soil is wet", hi: "वहाँ मिट्टी गीली है" },
            { en: "It is very hot", hi: "वहाँ बहुत गर्मी है" },
            { en: "It is covered in ice", hi: "वहाँ बर्फ है" }
          ],
          correctAnswer: { en: "There is no wind or water there", hi: "वहाँ हवा और पानी नहीं है" },
          explanation: {
            en: "Without wind or water nothing erases them.",
            hi: "हवा-पानी न होने से निशान मिटते नहीं।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-013",
          question: {
            en: "What causes the phases of the Moon?",
            hi: "चंद्रमा की कलाओं का कारण क्या है?"
          },
          options: [
            { en: "The Moon's revolution around the Earth", hi: "पृथ्वी के चारों ओर चंद्रमा की परिक्रमा" },
            { en: "The Moon changing size", hi: "चंद्रमा का आकार बदलना" },
            { en: "Clouds covering it", hi: "बादलों का ढकना" },
            { en: "The Sun going dim", hi: "सूर्य का बुझना" }
          ],
          correctAnswer: { en: "The Moon's revolution around the Earth", hi: "पृथ्वी के चारों ओर चंद्रमा की परिक्रमा" },
          explanation: {
            en: "As it orbits, sunlight falls on different parts of the Moon.",
            hi: "परिक्रमा के दौरान सूर्य का प्रकाश चंद्रमा के भिन्न भागों पर पड़ता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-014",
          question: {
            en: "How does the Moon appear on a full moon night?",
            hi: "पूर्णिमा को चंद्रमा कैसा दिखता है?"
          },
          options: [
            { en: "Fully round", hi: "पूरा गोल" },
            { en: "Half", hi: "अर्धचंद्र" },
            { en: "Invisible", hi: "बिल्कुल अदृश्य" },
            { en: "Triangular", hi: "त्रिभुजाकार" }
          ],
          correctAnswer: { en: "Fully round", hi: "पूरा गोल" },
          explanation: {
            en: "On a full moon the entire lit face is visible.",
            hi: "पूर्णिमा को चंद्रमा का पूरा प्रकाशित भाग दिखता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-015",
          question: {
            en: "Why is the Moon not visible on a new moon night?",
            hi: "अमावस्या को चंद्रमा क्यों नहीं दिखता?"
          },
          options: [
            { en: "Its lit side does not face the Earth", hi: "उसका प्रकाशित भाग पृथ्वी की ओर नहीं होता" },
            { en: "It moves far away", hi: "वह पृथ्वी से दूर चला जाता है" },
            { en: "It switches off", hi: "वह बुझ जाता है" },
            { en: "Clouds always cover it", hi: "बादल छा जाते हैं" }
          ],
          correctAnswer: { en: "Its lit side does not face the Earth", hi: "उसका प्रकाशित भाग पृथ्वी की ओर नहीं होता" },
          explanation: {
            en: "At new moon the sunlit side faces away from Earth.",
            hi: "अमावस्या को सूर्य से प्रकाशित भाग पृथ्वी की विपरीत दिशा में होता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-016",
          question: {
            en: "What are meteorites?",
            hi: "'उल्कापिंड' क्या होते हैं?"
          },
          options: [
            { en: "Space rocks that reach the Earth's surface", hi: "अंतरिक्ष से आकर पृथ्वी पर गिरे टुकड़े" },
            { en: "Groups of stars", hi: "तारों के समूह" },
            { en: "Moons of planets", hi: "ग्रहों के उपग्रह" },
            { en: "Comet tails", hi: "धूमकेतु की पूँछ" }
          ],
          correctAnswer: { en: "Space rocks that reach the Earth's surface", hi: "अंतरिक्ष से आकर पृथ्वी पर गिरे टुकड़े" },
          explanation: {
            en: "A meteor that survives its fall and lands is a meteorite.",
            hi: "जो उल्का जलकर पूरी नष्ट नहीं होती और धरती पर गिरती है, वह उल्कापिंड है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-017",
          question: {
            en: "Where is the asteroid belt located?",
            hi: "क्षुद्रग्रह पट्टी कहाँ स्थित है?"
          },
          options: [
            { en: "Between Mars and Jupiter", hi: "मंगल और बृहस्पति के बीच" },
            { en: "Between Earth and Mars", hi: "पृथ्वी और मंगल के बीच" },
            { en: "Between the Sun and Mercury", hi: "सूर्य और बुध के बीच" },
            { en: "Beyond Neptune", hi: "नेपच्यून के बाद" }
          ],
          correctAnswer: { en: "Between Mars and Jupiter", hi: "मंगल और बृहस्पति के बीच" },
          explanation: {
            en: "The asteroid belt lies between Mars and Jupiter.",
            hi: "क्षुद्रग्रहों की पट्टी मंगल और बृहस्पति के बीच है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-018",
          question: {
            en: "What does a light year measure?",
            hi: "'प्रकाश वर्ष' किसका मात्रक है?"
          },
          options: [
            { en: "Distance", hi: "दूरी" },
            { en: "Time", hi: "समय" },
            { en: "Weight", hi: "भार" },
            { en: "Temperature", hi: "तापमान" }
          ],
          correctAnswer: { en: "Distance", hi: "दूरी" },
          explanation: {
            en: "Despite the name, a light year measures distance.",
            hi: "नाम में 'वर्ष' होने पर भी प्रकाश वर्ष दूरी मापता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-019",
          question: {
            en: "After the Sun, which star is nearest to Earth?",
            hi: "पृथ्वी के सबसे निकट का तारा सूर्य के बाद कौन-सा है?"
          },
          options: [
            { en: "Proxima Centauri", hi: "प्रॉक्सिमा सेंटौरी" },
            { en: "Sirius", hi: "सीरियस" },
            { en: "Polaris", hi: "ध्रुव तारा" },
            { en: "Vega", hi: "वेगा" }
          ],
          correctAnswer: { en: "Proxima Centauri", hi: "प्रॉक्सिमा सेंटौरी" },
          explanation: {
            en: "Proxima Centauri is the closest star after the Sun.",
            hi: "प्रॉक्सिमा सेंटौरी सूर्य के बाद निकटतम तारा है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-020",
          question: {
            en: "Which is the brightest star in the night sky?",
            hi: "रात के आकाश में सबसे चमकीला तारा कौन-सा दिखता है?"
          },
          options: [
            { en: "Sirius", hi: "सीरियस" },
            { en: "Polaris", hi: "ध्रुव तारा" },
            { en: "Vega", hi: "वेगा" },
            { en: "Betelgeuse", hi: "बेटेलगेस" }
          ],
          correctAnswer: { en: "Sirius", hi: "सीरियस" },
          explanation: {
            en: "Sirius is the brightest star in the night sky.",
            hi: "सीरियस (व्याध तारा) रात्रि आकाश का सबसे चमकीला तारा है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-021",
          question: {
            en: "Why do stars appear to twinkle?",
            hi: "तारे टिमटिमाते क्यों दिखाई देते हैं?"
          },
          options: [
            { en: "Because of refraction of light in the atmosphere", hi: "वायुमंडल में प्रकाश के अपवर्तन से" },
            { en: "They switch on and off", hi: "वे जलते-बुझते हैं" },
            { en: "They spin", hi: "वे घूमते हैं" },
            { en: "They are very small", hi: "वे बहुत छोटे हैं" }
          ],
          correctAnswer: { en: "Because of refraction of light in the atmosphere", hi: "वायुमंडल में प्रकाश के अपवर्तन से" },
          explanation: {
            en: "Starlight bends as it passes through moving air layers.",
            hi: "वायुमंडल की परतों से गुजरते हुए तारों का प्रकाश मुड़ता रहता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-022",
          question: {
            en: "Why do planets not twinkle?",
            hi: "ग्रह क्यों नहीं टिमटिमाते?"
          },
          options: [
            { en: "They are nearer and appear larger, giving steady light", hi: "वे पृथ्वी के अपेक्षाकृत निकट और बड़े दिखते हैं" },
            { en: "They give no light at all", hi: "उनमें प्रकाश नहीं होता" },
            { en: "They are very hot", hi: "वे बहुत गर्म हैं" },
            { en: "They never move", hi: "वे स्थिर खड़े हैं" }
          ],
          correctAnswer: { en: "They are nearer and appear larger, giving steady light", hi: "वे पृथ्वी के अपेक्षाकृत निकट और बड़े दिखते हैं" },
          explanation: {
            en: "Planets look like small discs rather than points, so their light is steady.",
            hi: "ग्रह बिंदु के बजाय छोटी चकती जैसे दिखते हैं, इसलिए उनका प्रकाश स्थिर लगता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-023",
          question: {
            en: "What kind of star is the Sun?",
            hi: "सूर्य किस प्रकार का तारा है?"
          },
          options: [
            { en: "A medium-sized yellow star", hi: "मध्यम आकार का पीला तारा" },
            { en: "The largest star", hi: "सबसे बड़ा तारा" },
            { en: "A blue giant", hi: "नीला दानव" },
            { en: "A white dwarf", hi: "श्वेत बौना" }
          ],
          correctAnswer: { en: "A medium-sized yellow star", hi: "मध्यम आकार का पीला तारा" },
          explanation: {
            en: "The Sun is an ordinary medium-sized yellow star.",
            hi: "सूर्य एक साधारण मध्यम आकार का पीला तारा है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-024",
          question: {
            en: "What is a constellation?",
            hi: "'तारामंडल' का क्या अर्थ है?"
          },
          options: [
            { en: "A recognisable pattern of stars", hi: "तारों का पहचानने योग्य समूह" },
            { en: "A group of planets", hi: "ग्रहों का समूह" },
            { en: "A group of satellites", hi: "उपग्रहों का समूह" },
            { en: "A group of comets", hi: "धूमकेतुओं का समूह" }
          ],
          correctAnswer: { en: "A recognisable pattern of stars", hi: "तारों का पहचानने योग्य समूह" },
          explanation: {
            en: "A star group forming a pattern is a constellation.",
            hi: "आकाश में तारों की आकृति बनाने वाला समूह तारामंडल कहलाता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-025",
          question: {
            en: "What is the Orion constellation called in Hindi?",
            hi: "'ओरायन' तारामंडल को हिंदी में क्या कहते हैं?"
          },
          options: [
            { en: "Mrig or Kalpurush", hi: "मृग या कालपुरुष" },
            { en: "Saptarshi", hi: "सप्तर्षि" },
            { en: "Vrishchik", hi: "वृश्चिक" },
            { en: "Meen", hi: "मीन" }
          ],
          correctAnswer: { en: "Mrig or Kalpurush", hi: "मृग या कालपुरुष" },
          explanation: {
            en: "Orion is known as Mrig or Kalpurush in Hindi.",
            hi: "ओरायन को हिंदी में मृग अथवा कालपुरुष कहा जाता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-026",
          question: {
            en: "What is a galaxy?",
            hi: "आकाशगंगा (गैलेक्सी) क्या होती है?"
          },
          options: [
            { en: "A vast system of billions of stars, gas and dust", hi: "अरबों तारों, गैस और धूल का विशाल समूह" },
            { en: "A large planet", hi: "एक बड़ा ग्रह" },
            { en: "A single star", hi: "एक तारा" },
            { en: "A satellite", hi: "एक उपग्रह" }
          ],
          correctAnswer: { en: "A vast system of billions of stars, gas and dust", hi: "अरबों तारों, गैस और धूल का विशाल समूह" },
          explanation: {
            en: "A galaxy holds billions of stars bound by gravity.",
            hi: "गैलेक्सी में अरबों तारे गुरुत्व से बँधे रहते हैं।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-027",
          question: {
            en: "What shape is our galaxy believed to have?",
            hi: "हमारी आकाशगंगा का आकार कैसा माना जाता है?"
          },
          options: [
            { en: "Spiral", hi: "सर्पिल (स्पाइरल)" },
            { en: "Square", hi: "वर्गाकार" },
            { en: "Triangular", hi: "त्रिभुजाकार" },
            { en: "A straight line", hi: "सीधी रेखा जैसा" }
          ],
          correctAnswer: { en: "Spiral", hi: "सर्पिल (स्पाइरल)" },
          explanation: {
            en: "The Milky Way is a spiral galaxy.",
            hi: "मंदाकिनी एक सर्पिल आकाशगंगा है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-028",
          question: {
            en: "Which large galaxy is nearest to ours?",
            hi: "हमारी आकाशगंगा की निकटतम बड़ी आकाशगंगा कौन-सी है?"
          },
          options: [
            { en: "Andromeda", hi: "एंड्रोमेडा" },
            { en: "Sombrero", hi: "सोम्ब्रेरो" },
            { en: "Whirlpool", hi: "व्हर्लपूल" },
            { en: "Pinwheel", hi: "पिनव्हील" }
          ],
          correctAnswer: { en: "Andromeda", hi: "एंड्रोमेडा" },
          explanation: {
            en: "Andromeda is our nearest large galaxy.",
            hi: "एंड्रोमेडा हमारी निकटतम बड़ी आकाशगंगा है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-029",
          question: {
            en: "How is a black hole formed?",
            hi: "'ब्लैक होल' कैसे बनता है?"
          },
          options: [
            { en: "By the collapse of a massive star", hi: "विशाल तारे के ढहने से" },
            { en: "By a planet exploding", hi: "ग्रह के फटने से" },
            { en: "By comets colliding", hi: "धूमकेतु के टकराने से" },
            { en: "By a moon drifting away", hi: "चंद्रमा के हटने से" }
          ],
          correctAnswer: { en: "By the collapse of a massive star", hi: "विशाल तारे के ढहने से" },
          explanation: {
            en: "A very massive star can collapse into a black hole when its fuel ends.",
            hi: "बहुत बड़े तारे का ईंधन समाप्त होने पर वह ढहकर ब्लैक होल बन सकता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-030",
          question: {
            en: "What is a supernova?",
            hi: "'सुपरनोवा' क्या है?"
          },
          options: [
            { en: "The huge explosion of a star", hi: "किसी तारे का महाविस्फोट" },
            { en: "A new planet", hi: "नया ग्रह" },
            { en: "A new moon", hi: "नया उपग्रह" },
            { en: "A type of rocket", hi: "एक प्रकार का रॉकेट" }
          ],
          correctAnswer: { en: "The huge explosion of a star", hi: "किसी तारे का महाविस्फोट" },
          explanation: {
            en: "A massive star explodes violently at the end of its life.",
            hi: "जीवन के अंत में बड़ा तारा प्रचंड विस्फोट के साथ फटता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-031",
          question: {
            en: "Which is the leading theory of the origin of the universe?",
            hi: "ब्रह्मांड की उत्पत्ति का प्रमुख सिद्धांत कौन-सा है?"
          },
          options: [
            { en: "The Big Bang theory", hi: "महाविस्फोट सिद्धांत" },
            { en: "The steady state theory", hi: "स्थिर अवस्था सिद्धांत" },
            { en: "The cyclic theory", hi: "चक्रीय सिद्धांत" },
            { en: "The theory of relativity", hi: "सापेक्षता सिद्धांत" }
          ],
          correctAnswer: { en: "The Big Bang theory", hi: "महाविस्फोट सिद्धांत" },
          explanation: {
            en: "The Big Bang theory is the most widely accepted.",
            hi: "बिग बैंग सिद्धांत सर्वाधिक मान्य है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-032",
          question: {
            en: "Which was the first artificial satellite launched into space?",
            hi: "अंतरिक्ष में जाने वाला पहला कृत्रिम उपग्रह कौन-सा था?"
          },
          options: [
            { en: "Sputnik 1", hi: "स्पूतनिक-1" },
            { en: "Aryabhata", hi: "आर्यभट्ट" },
            { en: "Apollo 11", hi: "अपोलो-11" },
            { en: "Voyager", hi: "वोयाजर" }
          ],
          correctAnswer: { en: "Sputnik 1", hi: "स्पूतनिक-1" },
          explanation: {
            en: "The Soviet Union launched Sputnik 1 in 1957.",
            hi: "सोवियत संघ ने 1957 में स्पूतनिक-1 प्रक्षेपित किया।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-033",
          question: {
            en: "Which was the first living creature sent into orbit?",
            hi: "अंतरिक्ष में जाने वाला पहला जीव कौन-सा था?"
          },
          options: [
            { en: "A dog named Laika", hi: "लाइका नामक कुतिया" },
            { en: "A monkey", hi: "एक बंदर" },
            { en: "A cat", hi: "एक बिल्ली" },
            { en: "A pigeon", hi: "एक कबूतर" }
          ],
          correctAnswer: { en: "A dog named Laika", hi: "लाइका नामक कुतिया" },
          explanation: {
            en: "Laika the dog flew aboard Sputnik 2 in 1957.",
            hi: "1957 में स्पूतनिक-2 से लाइका नामक कुतिया भेजी गई थी।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-034",
          question: {
            en: "Who was the second person to walk on the Moon?",
            hi: "चंद्रमा पर कदम रखने वाले दूसरे व्यक्ति कौन थे?"
          },
          options: [
            { en: "Buzz Aldrin", hi: "बज़ ऑल्ड्रिन" },
            { en: "Michael Collins", hi: "माइकल कॉलिन्स" },
            { en: "Yuri Gagarin", hi: "यूरी गागरिन" },
            { en: "Alan Shepard", hi: "एलन शेपर्ड" }
          ],
          correctAnswer: { en: "Buzz Aldrin", hi: "बज़ ऑल्ड्रिन" },
          explanation: {
            en: "Buzz Aldrin followed Neil Armstrong onto the Moon.",
            hi: "नील आर्मस्ट्रांग के बाद बज़ ऑल्ड्रिन चंद्रमा पर उतरे।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-035",
          question: {
            en: "Which was India's first lunar mission?",
            hi: "भारत का पहला चंद्र मिशन कौन-सा था?"
          },
          options: [
            { en: "Chandrayaan-1", hi: "चंद्रयान-1" },
            { en: "Mangalyaan", hi: "मंगलयान" },
            { en: "Aryabhata", hi: "आर्यभट्ट" },
            { en: "Gaganyaan", hi: "गगनयान" }
          ],
          correctAnswer: { en: "Chandrayaan-1", hi: "चंद्रयान-1" },
          explanation: {
            en: "Chandrayaan-1 in 2008 was India's first Moon mission.",
            hi: "2008 में चंद्रयान-1 भारत का पहला चंद्र मिशन था।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-036",
          question: {
            en: "What was a major achievement of Chandrayaan-1?",
            hi: "चंद्रयान-1 की प्रमुख उपलब्धि क्या थी?"
          },
          options: [
            { en: "Detecting water molecules on the Moon", hi: "चंद्रमा पर जल के अणुओं का पता लगाना" },
            { en: "Sending humans to the Moon", hi: "चंद्रमा पर मनुष्य भेजना" },
            { en: "Landing on Mars", hi: "मंगल पर उतरना" },
            { en: "Reaching the Sun", hi: "सूर्य तक पहुँचना" }
          ],
          correctAnswer: { en: "Detecting water molecules on the Moon", hi: "चंद्रमा पर जल के अणुओं का पता लगाना" },
          explanation: {
            en: "It found evidence of water molecules on the Moon.",
            hi: "चंद्रयान-1 ने चंद्रमा पर जल के अणुओं की उपस्थिति के प्रमाण दिए।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-037",
          question: {
            en: "By what name is India's Mars mission known?",
            hi: "भारत का मंगल मिशन किस नाम से जाना जाता है?"
          },
          options: [
            { en: "Mangalyaan", hi: "मंगलयान" },
            { en: "Chandrayaan", hi: "चंद्रयान" },
            { en: "Gaganyaan", hi: "गगनयान" },
            { en: "Aditya", hi: "आदित्य" }
          ],
          correctAnswer: { en: "Mangalyaan", hi: "मंगलयान" },
          explanation: {
            en: "The Mars Orbiter Mission is called Mangalyaan.",
            hi: "मंगल कक्षित्र मिशन को मंगलयान कहा जाता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-038",
          question: {
            en: "What is the aim of the Gaganyaan mission?",
            hi: "'गगनयान' मिशन का उद्देश्य क्या है?"
          },
          options: [
            { en: "Sending Indian astronauts into space", hi: "भारतीय अंतरिक्ष यात्रियों को अंतरिक्ष भेजना" },
            { en: "Building a colony on Mars", hi: "मंगल पर बस्ती बसाना" },
            { en: "Discovering a new planet", hi: "नया ग्रह खोजना" },
            { en: "Breaking the Moon", hi: "चंद्रमा तोड़ना" }
          ],
          correctAnswer: { en: "Sending Indian astronauts into space", hi: "भारतीय अंतरिक्ष यात्रियों को अंतरिक्ष भेजना" },
          explanation: {
            en: "Gaganyaan is India's human spaceflight programme.",
            hi: "गगनयान भारत का मानव अंतरिक्ष उड़ान कार्यक्रम है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-039",
          question: {
            en: "What is the full form of ISRO?",
            hi: "इसरो का पूरा नाम क्या है?"
          },
          options: [
            { en: "Indian Space Research Organisation", hi: "भारतीय अंतरिक्ष अनुसंधान संगठन" },
            { en: "Indian Science Research Office", hi: "भारतीय विज्ञान अनुसंधान कार्यालय" },
            { en: "International Space Research Organisation", hi: "अंतर्राष्ट्रीय अंतरिक्ष अनुसंधान संगठन" },
            { en: "Indian Satellite Research Office", hi: "भारतीय उपग्रह अनुसंधान कार्यालय" }
          ],
          correctAnswer: { en: "Indian Space Research Organisation", hi: "भारतीय अंतरिक्ष अनुसंधान संगठन" },
          explanation: {
            en: "ISRO stands for Indian Space Research Organisation.",
            hi: "ISRO का अर्थ भारतीय अंतरिक्ष अनुसंधान संगठन है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-040",
          question: {
            en: "Where is India's main satellite launch centre?",
            hi: "भारत का प्रमुख उपग्रह प्रक्षेपण केंद्र कहाँ है?"
          },
          options: [
            { en: "Sriharikota", hi: "श्रीहरिकोटा" },
            { en: "Bengaluru", hi: "बेंगलुरु" },
            { en: "Thiruvananthapuram", hi: "तिरुवनंतपुरम" },
            { en: "Ahmedabad", hi: "अहमदाबाद" }
          ],
          correctAnswer: { en: "Sriharikota", hi: "श्रीहरिकोटा" },
          explanation: {
            en: "Sriharikota in Andhra Pradesh is the main launch site.",
            hi: "आंध्र प्रदेश का श्रीहरिकोटा भारत का प्रमुख प्रक्षेपण केंद्र है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-041",
          question: {
            en: "What is PSLV?",
            hi: "'PSLV' क्या है?"
          },
          options: [
            { en: "An Indian satellite launch vehicle", hi: "भारत का उपग्रह प्रक्षेपण यान" },
            { en: "A satellite", hi: "एक उपग्रह" },
            { en: "A telescope", hi: "एक दूरबीन" },
            { en: "A planet", hi: "एक ग्रह" }
          ],
          correctAnswer: { en: "An Indian satellite launch vehicle", hi: "भारत का उपग्रह प्रक्षेपण यान" },
          explanation: {
            en: "The Polar Satellite Launch Vehicle is ISRO's reliable rocket.",
            hi: "ध्रुवीय उपग्रह प्रक्षेपण यान (PSLV) इसरो का विश्वसनीय रॉकेट है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-042",
          question: {
            en: "What is the International Space Station used for?",
            hi: "अंतर्राष्ट्रीय अंतरिक्ष स्टेशन का क्या उपयोग है?"
          },
          options: [
            { en: "Scientific research in space", hi: "अंतरिक्ष में वैज्ञानिक अनुसंधान" },
            { en: "As a tourist hotel only", hi: "पर्यटन होटल" },
            { en: "As a military base", hi: "सैन्य अड्डा" },
            { en: "For mining", hi: "खनन" }
          ],
          correctAnswer: { en: "Scientific research in space", hi: "अंतरिक्ष में वैज्ञानिक अनुसंधान" },
          explanation: {
            en: "Scientists from many nations do research aboard the ISS.",
            hi: "ISS पर विभिन्न देशों के वैज्ञानिक शोध करते हैं।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-043",
          question: {
            en: "What kind of instrument is Hubble?",
            hi: "'हबल' किस प्रकार का यंत्र है?"
          },
          options: [
            { en: "A space telescope", hi: "अंतरिक्ष दूरबीन" },
            { en: "A rocket", hi: "रॉकेट" },
            { en: "A satellite phone", hi: "उपग्रह फोन" },
            { en: "A rover", hi: "रोवर" }
          ],
          correctAnswer: { en: "A space telescope", hi: "अंतरिक्ष दूरबीन" },
          explanation: {
            en: "Hubble is a powerful telescope in Earth orbit.",
            hi: "हबल पृथ्वी की कक्षा में स्थापित शक्तिशाली दूरबीन है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-044",
          question: {
            en: "Why do astronauts wear special suits?",
            hi: "अंतरिक्ष यात्री विशेष सूट क्यों पहनते हैं?"
          },
          options: [
            { en: "For oxygen, pressure and temperature protection", hi: "ऑक्सीजन, दाब और तापमान से सुरक्षा के लिए" },
            { en: "To look attractive", hi: "सुंदर दिखने के लिए" },
            { en: "To run faster", hi: "तेज दौड़ने के लिए" },
            { en: "To gain weight", hi: "भार बढ़ाने के लिए" }
          ],
          correctAnswer: { en: "For oxygen, pressure and temperature protection", hi: "ऑक्सीजन, दाब और तापमान से सुरक्षा के लिए" },
          explanation: {
            en: "With no air or pressure in space, the suit keeps them alive.",
            hi: "अंतरिक्ष में वायु और दाब न होने से सूट जीवनरक्षक होता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-045",
          question: {
            en: "On which law does a rocket work?",
            hi: "रॉकेट किस नियम पर कार्य करता है?"
          },
          options: [
            { en: "Newton's third law", hi: "न्यूटन का तीसरा नियम" },
            { en: "Archimedes' principle", hi: "आर्किमिडीज का सिद्धांत" },
            { en: "Ohm's law", hi: "ओम का नियम" },
            { en: "Boyle's law", hi: "बॉयल का नियम" }
          ],
          correctAnswer: { en: "Newton's third law", hi: "न्यूटन का तीसरा नियम" },
          explanation: {
            en: "Action and reaction push gas back and the rocket forward.",
            hi: "क्रिया-प्रतिक्रिया के नियम से गैस पीछे निकलती है और रॉकेट आगे बढ़ता है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-046",
          question: {
            en: "What is special about a geostationary satellite?",
            hi: "'भूस्थिर उपग्रह' की क्या विशेषता है?"
          },
          options: [
            { en: "It appears fixed above one spot on Earth", hi: "वह पृथ्वी से देखने पर स्थिर प्रतीत होता है" },
            { en: "It does not move at all", hi: "वह घूमता ही नहीं" },
            { en: "It sits on the Moon", hi: "वह चंद्रमा पर होता है" },
            { en: "It stays near the Sun", hi: "वह सूर्य के पास होता है" }
          ],
          correctAnswer: { en: "It appears fixed above one spot on Earth", hi: "वह पृथ्वी से देखने पर स्थिर प्रतीत होता है" },
          explanation: {
            en: "Its orbital period matches Earth's rotation.",
            hi: "इसकी परिक्रमा अवधि पृथ्वी के घूर्णन के बराबर होती है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-047",
          question: {
            en: "What is India's satellite navigation system called?",
            hi: "भारत की उपग्रह नौवहन प्रणाली का नाम क्या है?"
          },
          options: [
            "NavIC",
            "GPS",
            "GLONASS",
            "Galileo"
          ],
          correctAnswer: "NavIC",
          explanation: {
            en: "NavIC is India's own navigation satellite system.",
            hi: "NavIC भारत की अपनी नौवहन उपग्रह प्रणाली है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-048",
          question: {
            en: "What is the purpose of the Aditya-L1 mission?",
            hi: "'आदित्य-L1' मिशन का उद्देश्य क्या है?"
          },
          options: [
            { en: "Studying the Sun", hi: "सूर्य का अध्ययन" },
            { en: "Landing on the Moon", hi: "चंद्रमा पर उतरना" },
            { en: "Orbiting Mars", hi: "मंगल की परिक्रमा" },
            { en: "Studying Saturn", hi: "शनि का अध्ययन" }
          ],
          correctAnswer: { en: "Studying the Sun", hi: "सूर्य का अध्ययन" },
          explanation: {
            en: "Aditya-L1 is India's solar observation mission.",
            hi: "आदित्य-L1 भारत का सौर अध्ययन मिशन है।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-049",
          question: {
            en: "Why can sound not be heard in space?",
            hi: "अंतरिक्ष में ध्वनि क्यों नहीं सुनाई देती?"
          },
          options: [
            { en: "There is no medium such as air", hi: "वहाँ माध्यम (हवा) नहीं है" },
            { en: "It is too noisy", hi: "वहाँ बहुत शोर है" },
            { en: "Sound freezes", hi: "ध्वनि जम जाती है" },
            { en: "Ears stop working", hi: "कान काम नहीं करते" }
          ],
          correctAnswer: { en: "There is no medium such as air", hi: "वहाँ माध्यम (हवा) नहीं है" },
          explanation: {
            en: "Sound needs a medium, absent in a vacuum.",
            hi: "ध्वनि को चलने के लिए माध्यम चाहिए, जो निर्वात में नहीं होता।"
          }
        },
        {
          id: "gk-class7-spaceuniverse-050",
          question: {
            en: "Why do orbiting satellites not fall to Earth?",
            hi: "पृथ्वी की परिक्रमा करते उपग्रह गिरते क्यों नहीं?"
          },
          options: [
            { en: "Their high speed balances the pull of gravity", hi: "उनकी तीव्र गति गुरुत्व को संतुलित करती है" },
            { en: "Gravity does not act on them", hi: "उन पर गुरुत्व नहीं लगता" },
            { en: "They are extremely light", hi: "वे बहुत हल्के हैं" },
            { en: "A rope holds them up", hi: "उन्हें रस्सी बाँधे रखती है" }
          ],
          correctAnswer: { en: "Their high speed balances the pull of gravity", hi: "उनकी तीव्र गति गुरुत्व को संतुलित करती है" },
          explanation: {
            en: "With enough orbital speed they keep falling around the Earth.",
            hi: "पर्याप्त कक्षीय चाल के कारण वे लगातार पृथ्वी के चारों ओर गिरते रहते हैं।"
          }
        }
          ]
        }
      ]
    }
  ]
});
