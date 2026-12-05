"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INITIAL_AUDIT_LOG = exports.INITIAL_LESSONS = void 0;
exports.simulateTextbookExtraction = simulateTextbookExtraction;
exports.INITIAL_LESSONS = [
    {
        id: "lesson-monsoon-rainfall",
        subject: "Geography & Math",
        subjectBn: "ভূগোল ও গণিত",
        classLevel: "Class 9-10 (NCTB)",
        title: "Six-Month Monsoon Rainfall in Dhaka",
        titleBn: "ঢাকায় ছয় মাসের মৌসুমি বৃষ্টিপাত",
        sourceTag: "Flagship Demo (Proposal §19)",
        updatedAt: "2026-12-05",
        blocks: [
            {
                id: "block-rain-heading",
                type: "heading",
                reviewStatus: "approved",
                confidenceScore: 0.99,
                reviewedBy: "Farhana Rahman (Special Educator)",
                representations: {
                    standard: {
                        en: "Understanding Seasonal Rainfall Trends Through Line Graphs",
                        bn: "রেখাচিত্রের মাধ্যমে মৌসুমি বৃষ্টিপাতের ধারা বোঝা",
                    },
                    simplified: {
                        en: "Let us read a rainfall graph step by step.",
                        bn: "চলো ধাপে ধাপে বৃষ্টিপাতের গ্রাফটি পড়ি।",
                    },
                    literal: {
                        en: "Lesson 1: Six-month rainfall measurement in Dhaka (millimetres).",
                        bn: "পাঠ ১: ঢাকায় ছয় মাসের বৃষ্টিপাতের পরিমাপ (মিলিমিটার)।",
                    },
                    chunksEn: ["Lesson 1: Rainfall Graph.", "Measure rainfall in Dhaka over 6 months."],
                    chunksBn: ["পাঠ ১: বৃষ্টিপাতের গ্রাফ।", "ঢাকায় ৬ মাসের বৃষ্টির হিসাব।"],
                    captions: {
                        en: "[Visual Lesson] Line graph of Dhaka rainfall from May to October (mm).",
                        bn: "[ভিজ্যুয়াল পাঠ] মে থেকে অক্টোবর পর্যন্ত ঢাকার বৃষ্টিপাতের রেখাচিত্র (মিমি)।",
                    },
                },
            },
            {
                id: "block-rain-intro",
                type: "paragraph",
                reviewStatus: "approved",
                confidenceScore: 0.97,
                reviewedBy: "Farhana Rahman (Special Educator)",
                representations: {
                    standard: {
                        en: "In Bangladesh, monsoon winds bring heavy rain between June and September. Geographers plot monthly rainfall on a line graph so students can quickly spot the wettest month, sudden rises, and the post-monsoon drop.",
                        bn: "বাংলাদেশে জুন থেকে সেপ্টেম্বর মাসে মৌসুমি বায়ুর প্রভাবে প্রচুর বৃষ্টিপাত হয়। ভূগোলে মাসিক বৃষ্টিপাতকে রেখাচিত্রের মাধ্যমে দেখানো হয়, যাতে শিক্ষার্থীরা সহজেই সর্বোচ্চ বৃষ্টির মাস, হঠাৎ পরিবর্তন এবং বর্ষা-পরবর্তী হ্রাস বুঝতে পারে।",
                    },
                    simplified: {
                        en: "Monsoon rain starts in May. Rain grows fast in June and July. July has the most rain. After July, rain slowly goes down.",
                        bn: "মে মাসে বর্ষার বৃষ্টি শুরু হয়। জুন ও জুলাই মাসে বৃষ্টি দ্রুত বাড়ে। জুলাই মাসে সবচেয়ে বেশি বৃষ্টি হয়। এরপর ধীরে ধীরে বৃষ্টি কমে।",
                    },
                    literal: {
                        en: "Monsoon winds carry moisture from the Bay of Bengal between May and October. Rainfall is measured in millimetres (mm) each month.",
                        bn: "মে থেকে অক্টোবর মাসে বঙ্গোপসাগর থেকে আসা মৌসুমি বায়ু বৃষ্টি ঘটায়। প্রতি মাসে বৃষ্টিপাত মিলিমিটার (মিমি) এককে মাপা হয়।",
                    },
                    chunksEn: [
                        "Monsoon winds bring heavy rain from June to September.",
                        "Each point on the line graph shows one month's rainfall in millimetres.",
                        "Look at the steepest rise and the highest peak.",
                    ],
                    chunksBn: [
                        "জুন থেকে সেপ্টেম্বর মাসে মৌসুমি বায়ুতে ভারী বৃষ্টি হয়।",
                        "গ্রাফের প্রতিটি বিন্দু একটি মাসের বৃষ্টিপাত মিলিমিটারে দেখায়।",
                        "কোথায় দ্রুত বেড়েছে এবং কোথায় সর্বোচ্চ হয়েছে তা লক্ষ্য করো।",
                    ],
                    captions: {
                        en: "Visual Key: X-axis shows Months (May–Oct). Y-axis shows Rainfall (mm). Follow the upward slope to July, then downward to October.",
                        bn: "ভিজ্যুয়াল নির্দেশিকা: নিচে X-অক্ষে মাস (মে–অক্টোবর) এবং পাশে Y-অক্ষে বৃষ্টিপাত (মিমি)। জুলাই পর্যন্ত রেখা উপরে ওঠে, তারপর নামে।",
                    },
                },
            },
            {
                id: "block-rain-graph",
                type: "graph",
                reviewStatus: "approved",
                confidenceScore: 0.96,
                reviewedBy: "Farhana Rahman (Special Educator)",
                representations: {
                    standard: {
                        en: "Interactive 3-layer graph: Bangla/English spoken meaning, Web Audio pitch sonification, and haptic pulse pattern.",
                        bn: "ত্রিস্তরীয় গ্রাফ: বাংলা ও ইংরেজি ব্যাখ্যা, সাউন্ড গ্রাফ এবং হ্যাপটিক স্পন্দন।",
                    },
                    simplified: {
                        en: "Explore each month one by one.",
                        bn: "প্রতিটি মাস এক এক করে দেখো বা শোনো।",
                    },
                    literal: {
                        en: "Line graph showing rainfall in mm for 6 months: May to October.",
                        bn: "মে থেকে অক্টোবর ৬ মাসের বৃষ্টিপাতের রেখাচিত্র (মিমি)।",
                    },
                    chunksEn: ["6 months of rainfall data."],
                    chunksBn: ["৬ মাসের বৃষ্টিপাতের উপাত্ত।"],
                    captions: {
                        en: "All data labels and peak markers are printed directly on the chart. No audio is required.",
                        bn: "সব মান ও সর্বোচ্চ বিন্দু সরাসরি চার্টে লেখা আছে। কোনো অডিও ছাড়াই পড়া যাবে।",
                    },
                    graphData: {
                        chartType: "line",
                        title: "Dhaka Monthly Monsoon Rainfall",
                        titleBn: "ঢাকার মাসিক মৌসুমি বৃষ্টিপাত",
                        xAxisLabel: "Month",
                        xAxisLabelBn: "মাস",
                        yAxisLabel: "Rainfall",
                        yAxisLabelBn: "বৃষ্টিপাত",
                        unit: "mm",
                        unitBn: "মিমি",
                        overallConfidence: 0.96,
                        verifiedByTeacher: true,
                        points: [
                            { id: "may", label: "May", labelBn: "মে", value: 185, confidence: 0.98, noteEn: "Pre-monsoon showers begin", noteBn: "প্রাক-মৌসুমি বৃষ্টি শুরু" },
                            { id: "jun", label: "June", labelBn: "জুন", value: 340, confidence: 0.97, noteEn: "Sharp rise as monsoon arrives", noteBn: "বর্ষার আগমনে দ্রুত বৃদ্ধি" },
                            { id: "jul", label: "July", labelBn: "জুলাই", value: 410, confidence: 0.99, noteEn: "Peak monsoon rainfall", noteBn: "সর্বোচ্চ মৌসুমি বৃষ্টিপাত" },
                            { id: "aug", label: "August", labelBn: "আগস্ট", value: 325, confidence: 0.95, noteEn: "Steady heavy rain", noteBn: "মাঝারি-ভারী বৃষ্টি অব্যাহত" },
                            { id: "sep", label: "September", labelBn: "সেপ্টেম্বর", value: 260, confidence: 0.96, noteEn: "Monsoon starts retreating", noteBn: "মৌসুমি বায়ু দুর্বল হতে শুরু" },
                            { id: "oct", label: "October", labelBn: "অক্টোবর", value: 145, confidence: 0.92, noteEn: "Lowest in this 6-month window", noteBn: "এই ৬ মাসে সর্বনিম্ন" },
                        ],
                    },
                },
            },
            {
                id: "block-rain-formula",
                type: "formula",
                reviewStatus: "approved",
                confidenceScore: 0.98,
                representations: {
                    standard: {
                        en: "Calculate the average monthly rainfall across the six-month monsoon window.",
                        bn: "ছয় মাসের গড় মাসিক বৃষ্টিপাত নির্ণয়ের সূত্র।",
                    },
                    simplified: {
                        en: "Add all 6 numbers. Divide by 6.",
                        bn: "৬টি সংখ্যা যোগ করো। তারপর ৬ দিয়ে ভাগ করো।",
                    },
                    literal: {
                        en: "Average Rainfall = (Sum of 6 months) / 6 = 1665 / 6 = 277.5 mm.",
                        bn: "গড় বৃষ্টিপাত = (৬ মাসের মোট বৃষ্টি) ÷ ৬ = ১৬৬৫ ÷ ৬ = ২৭৭.৫ মিমি।",
                    },
                    chunksEn: ["Step 1: Add May to October = 1665 mm.", "Step 2: Divide 1665 by 6.", "Answer: 277.5 mm per month."],
                    chunksBn: ["ধাপ ১: মে থেকে অক্টোবর যোগফল = ১৬৬৫ মিমি।", "ধাপ ২: ১৬৬৫ কে ৬ দিয়ে ভাগ করো।", "উত্তর: গড় বৃষ্টিপাত ২৭৭.৫ মিমি।"],
                    captions: {
                        en: "Formula: Mean = Sum ÷ Count = (185 + 340 + 410 + 325 + 260 + 145) ÷ 6 = 277.5 mm.",
                        bn: "সূত্র: গড় = মোট ÷ সংখ্যা = (১৮৫+৩৪০+৪১০+৩২৫+২৬০+১৪৫) ÷ ৬ = ২৭৭.৫ মিমি।",
                    },
                    formulaData: {
                        expression: "Mean = (185 + 340 + 410 + 325 + 260 + 145) / 6 = 277.5 mm",
                        spoken: {
                            en: "Mean equals total rainfall of 1,665 millimetres divided by 6 months, which gives 277.5 millimetres.",
                            bn: "গড় বৃষ্টিপাত সমান মোট ১,৬৬৫ মিলিমিটার ভাগ ৬ মাস, অর্থাৎ ২৭৭.৫ মিলিমিটার।",
                        },
                        stepsEn: [
                            "Add all six monthly values: 185 + 340 + 410 + 325 + 260 + 145 = 1,665 mm",
                            "Count the total number of months: 6",
                            "Divide 1,665 by 6 = 277.5 mm",
                        ],
                        stepsBn: [
                            "৬ মাসের মান যোগ করি: ১৮৫ + ৩৪০ + ৪১০ + ৩২৫ + ২৬০ + ১৪৫ = ১,৬৬৫ মিমি",
                            "মোট মাসের সংখ্যা = ৬",
                            "১,৬৬৫ ÷ ৬ = ২৭৭.৫ মিমি",
                        ],
                    },
                },
            },
            {
                id: "block-rain-quiz",
                type: "quiz",
                reviewStatus: "approved",
                confidenceScore: 0.99,
                representations: {
                    standard: {
                        en: "Check your understanding without needing a sighted helper.",
                        bn: "কারো সাহায্য ছাড়াই নিজে গ্রাফ পড়ে উত্তর দাও।",
                    },
                    simplified: {
                        en: "Pick one answer below. Take your time.",
                        bn: "নিচ থেকে একটি উত্তর বেছে নাও। তাড়াহুড়ো নেই।",
                    },
                    literal: {
                        en: "Question 1 of 1: Identify the peak month from the Dhaka rainfall line graph.",
                        bn: "প্রশ্ন ১/১: ঢাকার বৃষ্টিপাতের গ্রাফ থেকে সর্বোচ্চ বৃষ্টির মাসটি চিহ্নিত করো।",
                    },
                    chunksEn: ["Read the peak value on the graph.", "Select the month with 410 mm."],
                    chunksBn: ["গ্রাফের সর্বোচ্চ মানটি দেখো বা শোনো।", "৪১০ মিমি বৃষ্টির মাসটি বেছে নাও।"],
                    captions: {
                        en: "Quiz (No timer): Which month had the highest rainfall?",
                        bn: "কুইজ (সময়সীমা নেই): কোন মাসে সবচেয়ে বেশি বৃষ্টিপাত হয়েছিল?",
                    },
                    quizData: {
                        question: {
                            en: "According to the Dhaka rainfall graph, which month recorded the highest rainfall and how much?",
                            bn: "ঢাকার বৃষ্টিপাতের গ্রাফ অনুযায়ী, কোন মাসে সর্বোচ্চ বৃষ্টিপাত হয়েছিল এবং তার পরিমাণ কত?",
                        },
                        simpleQuestion: {
                            en: "Which month had the MOST rain?",
                            bn: "কোন মাসে সবচেয়ে বেশি বৃষ্টি হয়েছিল?",
                        },
                        options: [
                            { id: "opt-jun", en: "June (340 mm)", bn: "জুন (৩৪০ মিমি)" },
                            { id: "opt-jul", en: "July (410 mm)", bn: "জুলাই (৪১০ মিমি)" },
                            { id: "opt-aug", en: "August (325 mm)", bn: "আগস্ট (৩২৫ মিমি)" },
                        ],
                        correctId: "opt-jul",
                        hint: {
                            en: "Listen for the highest pitch note, or step to the 3rd point on the graph.",
                            bn: "সাউন্ড গ্রাফে সবচেয়ে উঁচু সুর অথবা গ্রাফের ৩য় বিন্দুটি পরীক্ষা করো।",
                        },
                        encouragement: {
                            en: "Great job! July reached 410 mm — the highest peak of the monsoon.",
                            bn: "দারুণ হয়েছে! জুলাই মাসে ৪১০ মিমি বৃষ্টিপাত ছিল মৌসুমের সর্বোচ্চ শিখর।",
                        },
                    },
                },
            },
        ],
    },
    {
        id: "lesson-literacy-bar",
        subject: "Economics & Civics",
        subjectBn: "অর্থনীতি ও পৌরনীতি",
        classLevel: "Class 9-10 (NCTB)",
        title: "Youth Literacy Rate by Division (Bar Chart)",
        titleBn: "বিভাগভিত্তিক তরুণ সাক্ষরতার হার (স্তম্ভচিত্র)",
        sourceTag: "Class 9-10 Economics Sample",
        updatedAt: "2026-12-05",
        blocks: [
            {
                id: "block-lit-heading",
                type: "heading",
                reviewStatus: "approved",
                confidenceScore: 0.98,
                representations: {
                    standard: {
                        en: "Comparing Regional Education Indicators Using Bar Charts",
                        bn: "স্তম্ভচিত্রের মাধ্যমে আঞ্চলিক শিক্ষার হার তুলনা",
                    },
                    simplified: {
                        en: "Compare literacy across 5 divisions.",
                        bn: "৫টি বিভাগের সাক্ষরতার হার তুলনা করি।",
                    },
                    literal: {
                        en: "Bar chart showing youth literacy percentages across five divisions in Bangladesh.",
                        bn: "বাংলাদেশের পাঁচটি বিভাগে তরুণ সাক্ষরতার শতকরা হারের স্তম্ভচিত্র।",
                    },
                    chunksEn: ["Compare 5 divisions.", "Higher bar means higher literacy rate."],
                    chunksBn: ["৫টি বিভাগের তুলনা।", "বড় স্তম্ভ মানে বেশি সাক্ষরতার হার।"],
                    captions: {
                        en: "[Visual Lesson] Bar chart comparing youth literacy (%) across Dhaka, Barishal, Chattogram, Rajshahi, Sylhet.",
                        bn: "[ভিজ্যুয়াল পাঠ] ঢাকা, বরিশাল, চট্টগ্রাম, রাজশাহী ও সিলেটের সাক্ষরতার হার (%)",
                    },
                },
            },
            {
                id: "block-lit-intro",
                type: "paragraph",
                reviewStatus: "needs_confirmation",
                confidenceScore: 0.84,
                representations: {
                    standard: {
                        en: "Bar charts make it easy to compare separate categories side by side. Notice how Barishal and Dhaka lead while Sylhet shows room for targeted inclusive school investment.",
                        bn: "স্তম্ভচিত্রের মাধ্যমে বিভিন্ন বিভাগের তথ্য পাশাপাশি তুলনা করা সহজ হয়। এখানে বরিশাল ও ঢাকা এগিয়ে আছে, আর সিলেটে অন্তর্ভুক্তিমূলক শিক্ষায় বাড়তি উদ্যোগের সুযোগ দেখা যায়।",
                    },
                    simplified: {
                        en: "Each bar is one division. Tall bars mean more people can read. Barishal is tallest at 86%.",
                        bn: "প্রতিটি স্তম্ভ একটি বিভাগ। বড় স্তম্ভ মানে বেশি মানুষ পড়তে পারে। বরিশাল সবচেয়ে এগিয়ে, ৮৬%।",
                    },
                    literal: {
                        en: "Five divisions are plotted on the x-axis. The y-axis shows literacy percentage from 0 to 100.",
                        bn: "X-অক্ষে ৫টি বিভাগ এবং Y-অক্ষে ০ থেকে ১০০ শতাংশ সাক্ষরতার হার দেখানো হয়েছে।",
                    },
                    chunksEn: [
                        "Bar charts compare separate categories.",
                        "Barishal leads at 86%.",
                        "Sylhet is lowest here at 71%.",
                    ],
                    chunksBn: [
                        "স্তম্ভচিত্র আলাদা আলাদা বিভাগের তুলনা করে।",
                        "বরিশাল ৮৬% নিয়ে সবার উপরে।",
                        "সিলেট ৭১% নিয়ে তুলনামূলক পিছিয়ে।",
                    ],
                    captions: {
                        en: "Direct values are labelled above each bar and shaded with distinct patterns for colour-blind accessibility.",
                        bn: "প্রতিটি স্তম্ভের উপরে সরাসরি মান লেখা আছে এবং রঙের পাশাপাশি আলাদা প্যাটার্ন ব্যবহার করা হয়েছে।",
                    },
                },
            },
            {
                id: "block-lit-graph",
                type: "graph",
                reviewStatus: "needs_confirmation",
                confidenceScore: 0.84,
                representations: {
                    standard: {
                        en: "Compare each division using pitch, vibration pulse, or pattern-safe bars.",
                        bn: "সুর, স্পন্দন এবং প্যাটার্নযুক্ত স্তম্ভের মাধ্যমে প্রতিটি বিভাগ তুলনা করো।",
                    },
                    simplified: {
                        en: "Tap or press arrow keys to hear each division.",
                        bn: "প্রতিটি বিভাগ শুনতে তীর চিহ্ন বা বোতাম চাপো।",
                    },
                    literal: {
                        en: "Bar chart of youth literacy percentage by division.",
                        bn: "বিভাগভিত্তিক তরুণ সাক্ষরতার হারের স্তম্ভচিত্র।",
                    },
                    chunksEn: ["5 division bars."],
                    chunksBn: ["৫টি বিভাগের স্তম্ভ।"],
                    captions: {
                        en: "Pattern-coded bars with printed percentages above each bar.",
                        bn: "প্রতিটি স্তম্ভের উপর শতকরা মান মুদ্রিত আছে।",
                    },
                    graphData: {
                        chartType: "bar",
                        title: "Youth Literacy Rate by Division",
                        titleBn: "বিভাগভিত্তিক তরুণ সাক্ষরতার হার",
                        xAxisLabel: "Division",
                        xAxisLabelBn: "বিভাগ",
                        yAxisLabel: "Literacy Rate",
                        yAxisLabelBn: "সাক্ষরতার হার",
                        unit: "%",
                        unitBn: "%",
                        overallConfidence: 0.84,
                        verifiedByTeacher: false,
                        points: [
                            { id: "dhaka", label: "Dhaka", labelBn: "ঢাকা", value: 84, confidence: 0.91 },
                            { id: "barishal", label: "Barishal", labelBn: "বরিশাল", value: 86, confidence: 0.93 },
                            { id: "ctg", label: "Chattogram", labelBn: "চট্টগ্রাম", value: 81, confidence: 0.89 },
                            { id: "raj", label: "Rajshahi", labelBn: "রাজশাহী", value: 78, confidence: 0.86 },
                            { id: "syl", label: "Sylhet", labelBn: "সিলেট", value: 71, confidence: 0.72, noteEn: "Low OCR confidence — confirm 71%", noteBn: "কম কনফিডেন্স — ৭১% যাচাই করুন" },
                        ],
                    },
                },
            },
            {
                id: "block-lit-quiz",
                type: "quiz",
                reviewStatus: "approved",
                confidenceScore: 0.95,
                representations: {
                    standard: {
                        en: "Compare the highest and lowest divisions.",
                        bn: "সর্বোচ্চ ও সর্বনিম্ন বিভাগের পার্থক্য যাচাই করো।",
                    },
                    simplified: {
                        en: "Find the gap between Barishal and Sylhet.",
                        bn: "বরিশাল ও সিলেটের পার্থক্য কত?",
                    },
                    literal: {
                        en: "Question: What is the difference between the highest (86%) and lowest (71%) divisions?",
                        bn: "প্রশ্ন: সর্বোচ্চ (৮৬%) ও সর্বনিম্ন (৭১%) বিভাগের মধ্যে পার্থক্য কত শতাংশ?",
                    },
                    chunksEn: ["Highest: 86%", "Lowest: 71%", "Subtract 71 from 86."],
                    chunksBn: ["সর্বোচ্চ: ৮৬%", "সর্বনিম্ন: ৭১%", "৮৬ থেকে ৭১ বিয়োগ করো।"],
                    captions: {
                        en: "Quiz: Calculate the gap between highest and lowest bar.",
                        bn: "কুইজ: সর্বোচ্চ ও সর্বনিম্ন স্তম্ভের পার্থক্য নির্ণয় করো।",
                    },
                    quizData: {
                        question: {
                            en: "How many percentage points higher is Barishal (86%) than Sylhet (71%)?",
                            bn: "সিলেটের (৭১%) তুলনায় বরিশালের (৮৬%) সাক্ষরতার হার কত শতাংশ বেশি?",
                        },
                        simpleQuestion: {
                            en: "86 minus 71 equals what?",
                            bn: "৮৬ বিয়োগ ৭১ কত হয়?",
                        },
                        options: [
                            { id: "opt-12", en: "12 percentage points", bn: "১২ শতাংশ" },
                            { id: "opt-15", en: "15 percentage points", bn: "১৫ শতাংশ" },
                            { id: "opt-18", en: "18 percentage points", bn: "১৮ শতাংশ" },
                        ],
                        correctId: "opt-15",
                        hint: {
                            en: "86 - 71 = 15.",
                            bn: "৮৬ - ৭১ = ১৫।",
                        },
                        encouragement: {
                            en: "Correct! A 15-point gap shows where inclusive programs can help most.",
                            bn: "সঠিক উত্তর! ১৫ শতাংশের এই ব্যবধান দূর করতে অন্তর্ভুক্তিমূলক শিক্ষা জরুরি।",
                        },
                    },
                },
            },
        ],
    },
    {
        id: "lesson-budget-pie",
        subject: "Science & Budgeting",
        subjectBn: "বিজ্ঞান ও বাজেট",
        classLevel: "Class 9-10 (NCTB)",
        title: "Accessible School Science Lab Budget (Pie Chart)",
        titleBn: "অন্তর্ভুক্তিমূলক বিজ্ঞান ল্যাব বাজেট (পাই চার্ট)",
        sourceTag: "Class 9-10 General Science / Civics",
        updatedAt: "2026-12-05",
        blocks: [
            {
                id: "block-bud-heading",
                type: "heading",
                reviewStatus: "approved",
                confidenceScore: 0.99,
                representations: {
                    standard: {
                        en: "Reading Proportional Shares in a Pie Chart",
                        bn: "পাই চার্টে আনুপাতিক অংশ পড়া",
                    },
                    simplified: {
                        en: "See how a school splits 100% of its lab budget.",
                        bn: "স্কুলের ল্যাব বাজেটের ১০০% কীভাবে ভাগ করা হয়েছে দেখো।",
                    },
                    literal: {
                        en: "Pie chart showing 4 budget categories totalling 100%.",
                        bn: "মোট ১০০% বাজেটের ৪টি খাতের বৃত্তচিত্র।",
                    },
                    chunksEn: ["A pie chart totals 100%.", "Bigger slice = bigger share."],
                    chunksBn: ["পাই চার্টের মোট মান ১০০%।", "বড় অংশ মানে বেশি বরাদ্দ।"],
                    captions: {
                        en: "[Visual Lesson] Pie chart of school lab budget with pattern-safe slices.",
                        bn: "[ভিজ্যুয়াল পাঠ] স্কুল বিজ্ঞান ল্যাব বাজেটের প্যাটার্নযুক্ত পাই চার্ট।",
                    },
                },
            },
            {
                id: "block-bud-graph",
                type: "graph",
                reviewStatus: "approved",
                confidenceScore: 0.95,
                representations: {
                    standard: {
                        en: "Explore each budget slice by sound pitch, Bangla voice, and vibration.",
                        bn: "প্রতিটি খাতের বাজেট শব্দ, বাংলা বর্ণনা ও স্পন্দনে অনুভব করো।",
                    },
                    simplified: {
                        en: "Step through all 4 slices.",
                        bn: "৪টি অংশ এক এক করে দেখো।",
                    },
                    literal: {
                        en: "Pie chart showing lab budget split across 4 categories.",
                        bn: "৪টি খাতে ল্যাব বাজেট বণ্টনের পাই চার্ট।",
                    },
                    chunksEn: ["4 slices total 100%."],
                    chunksBn: ["৪টি অংশের যোগফল ১০০%।"],
                    captions: {
                        en: "Each slice displays both its label and percentage directly.",
                        bn: "প্রতিটি অংশের নাম ও শতকরা হার সরাসরি দেওয়া আছে।",
                    },
                    graphData: {
                        chartType: "pie",
                        title: "Inclusive School Lab Budget",
                        titleBn: "অন্তর্ভুক্তিমূলক স্কুল ল্যাব বাজেট",
                        xAxisLabel: "Category",
                        xAxisLabelBn: "খাত",
                        yAxisLabel: "Share",
                        yAxisLabelBn: "বরাদ্দের হার",
                        unit: "%",
                        unitBn: "%",
                        overallConfidence: 0.95,
                        verifiedByTeacher: true,
                        points: [
                            { id: "equip", label: "Lab Equipment", labelBn: "ল্যাব যন্ত্রপাতি", value: 42, confidence: 0.97 },
                            { id: "access", label: "Assistive Tech", labelBn: "সহায়ক প্রযুক্তি", value: 28, confidence: 0.95 },
                            { id: "books", label: "Tactile & Bangla Guides", labelBn: "বাংলা ও ব্রেইল গাইড", value: 18, confidence: 0.94 },
                            { id: "train", label: "Teacher Training", labelBn: "শিক্ষক প্রশিক্ষণ", value: 12, confidence: 0.93 },
                        ],
                    },
                },
            },
        ],
    },
];
exports.INITIAL_AUDIT_LOG = [
    {
        id: "aud-1",
        timestamp: "10:15",
        actor: "Farhana Rahman (Specialist)",
        action: "Approved",
        lessonId: "lesson-monsoon-rainfall",
        blockId: "block-rain-graph",
        detail: "Verified 6 extracted rainfall points (96% confidence) and Bangla summary.",
    },
    {
        id: "aud-2",
        timestamp: "10:28",
        actor: "Adaptation Pipeline (Cached)",
        action: "Flagged Low Confidence",
        lessonId: "lesson-literacy-bar",
        blockId: "block-lit-graph",
        detail: "Sylhet value (71%) scored 72% OCR confidence — queued for teacher confirmation.",
    },
];
/**
 * Client-side Round 1 Mockup Pipeline for uploaded textbook images/PDFs:
 * Demonstrates Step 1 (Capture) -> Step 2 (Layout Separation) -> Step 3 (Structured Table)
 * without making forbidden Round 1 backend/AI calls.
 */
function simulateTextbookExtraction(fileName) {
    const cleanName = fileName.replace(/\.[^/.]+$/, "");
    return {
        id: `lesson-upload-${Date.now()}`,
        subject: "Uploaded Textbook Page",
        subjectBn: "আপলোডকৃত পাঠ্যবই পাতা",
        classLevel: "Class 9-10 (Extracted Mockup)",
        title: `Extracted Figure: ${cleanName}`,
        titleBn: `পাঠ্যবই চিত্র বিশ্লেষণ: ${cleanName}`,
        sourceTag: "Client-Side Mock Extraction (Round 1)",
        updatedAt: new Date().toISOString().slice(0, 10),
        blocks: [
            {
                id: `blk-up-head-${Date.now()}`,
                type: "heading",
                reviewStatus: "pending_review",
                confidenceScore: 0.89,
                representations: {
                    standard: {
                        en: `Document Layout Separated: "${fileName}"`,
                        bn: `পৃষ্ঠা বিন্যাস পৃথক করা হয়েছে: "${fileName}"`,
                    },
                    simplified: {
                        en: "Text and graph separated from your page.",
                        bn: "আপনার পাতা থেকে লেখা ও গ্রাফ আলাদা করা হয়েছে।",
                    },
                    literal: {
                        en: `Simulated Round 1 extraction of ${fileName}. Confirm table values below.`,
                        bn: `${fileName} থেকে রাউন্ড ১ সিমুলেটেড এক্সট্র্যাকশন। নিচের মান যাচাই করুন।`,
                    },
                    chunksEn: ["Body text separated from chart.", "Structured table ready for confirmation."],
                    chunksBn: ["মূল লেখা ও গ্রাফ আলাদা করা হয়েছে।", "মান যাচাইয়ের জন্য টেবিল তৈরি।"],
                    captions: {
                        en: "Uploaded page separated into 1 text block and 1 interactive graph block.",
                        bn: "আপলোডকৃত পাতাটি ১টি পাঠ্য ব্লক ও ১টি ইন্টারঅ্যাক্টিভ গ্রাফে ভাগ করা হয়েছে।",
                    },
                },
            },
            {
                id: `blk-up-para-${Date.now()}`,
                type: "paragraph",
                reviewStatus: "pending_review",
                confidenceScore: 0.88,
                representations: {
                    standard: {
                        en: "Body Text Detected: Notice how solar power generation in rural schools rises steadily across four quarters as battery storage expands.",
                        bn: "শনাক্তকৃত পাঠ্য: গ্রামীণ বিদ্যালয়গুলোতে ব্যাটারি সংরক্ষণ বাড়ার সাথে সাথে চার প্রান্তিকে সৌরবিদ্যুৎ উৎপাদন ক্রমাগত বৃদ্ধি পাচ্ছে।",
                    },
                    simplified: {
                        en: "Solar power grows every quarter. Quarter 4 has the highest power.",
                        bn: "প্রতি প্রান্তিকে সৌরবিদ্যুৎ বেড়েছে। চতুর্থ প্রান্তিকে সবচেয়ে বেশি।",
                    },
                    literal: {
                        en: "Quarterly school solar generation measured in kilowatt-hours (kWh).",
                        bn: "বিদ্যালয়ে প্রতি প্রান্তিকে সৌরবিদ্যুৎ উৎপাদন (কিলোওয়াট-ঘণ্টা)।",
                    },
                    chunksEn: ["Solar power rises across 4 quarters.", "Peak reaches 520 kWh in Q4."],
                    chunksBn: ["৪ প্রান্তিকে সৌরবিদ্যুৎ বেড়েছে।", "চতুর্থ প্রান্তিকে সর্বোচ্চ ৫২০ একক।"],
                    captions: {
                        en: "Extracted paragraph + structured figure ready for all 5 learner profiles.",
                        bn: "পাঁচটি শিক্ষার্থী প্রোফাইলের জন্য উপযোগী রূপান্তর প্রস্তুত।",
                    },
                },
            },
            {
                id: `blk-up-graph-${Date.now()}`,
                type: "graph",
                reviewStatus: "needs_confirmation",
                confidenceScore: 0.82,
                representations: {
                    standard: {
                        en: "Extracted figure ready for Bangla audio, sound graph, and haptic exploration.",
                        bn: "চিত্রটি বাংলা বর্ণনা, সাউন্ড গ্রাফ ও হ্যাপটিক অভিজ্ঞতার জন্য প্রস্তুত।",
                    },
                    simplified: {
                        en: "Check the numbers and listen to the graph.",
                        bn: "সংখ্যাগুলো যাচাই করো এবং গ্রাফ শোনো।",
                    },
                    literal: {
                        en: "Bar chart extracted from uploaded page with 82% confidence.",
                        bn: "আপলোডকৃত পাতা থেকে ৮২% কনফিডেন্সে প্রাপ্ত স্তম্ভচিত্র।",
                    },
                    chunksEn: ["Confirm Q3 value (82% confidence)."],
                    chunksBn: ["তৃতীয় প্রান্তিকের মান যাচাই করুন।"],
                    captions: {
                        en: "Extracted chart with editable confirmation table.",
                        bn: "সম্পাদনাযোগ্য কনফার্মেশন টেবিলসহ প্রাপ্ত গ্রাফ।",
                    },
                    graphData: {
                        chartType: "bar",
                        title: "Rural School Solar Output",
                        titleBn: "গ্রামীণ বিদ্যালয়ের সৌরবিদ্যুৎ উৎপাদন",
                        xAxisLabel: "Quarter",
                        xAxisLabelBn: "প্রান্তিক",
                        yAxisLabel: "Energy",
                        yAxisLabelBn: "শক্তি",
                        unit: "kWh",
                        unitBn: "ইউনিট",
                        overallConfidence: 0.82,
                        verifiedByTeacher: false,
                        points: [
                            { id: "q1", label: "Q1", labelBn: "১ম প্রান্তিক", value: 210, confidence: 0.94 },
                            { id: "q2", label: "Q2", labelBn: "২য় প্রান্তিক", value: 315, confidence: 0.91 },
                            { id: "q3", label: "Q3", labelBn: "৩য় প্রান্তিক", value: 390, confidence: 0.71, noteEn: "Verify blur on textbook scan", noteBn: "ঝাপসা স্ক্যান — মান যাচাই করুন" },
                            { id: "q4", label: "Q4", labelBn: "৪র্থ প্রান্তিক", value: 520, confidence: 0.95 },
                        ],
                    },
                },
            },
        ],
    };
}
