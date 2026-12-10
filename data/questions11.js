const quizConfig = {
  shuffleQuestions: false,
  shuffleOptions: true,
  shuffleBlocks: false,
};
//Cau truc mau
window.questions = [
  // {
  //   "type": "truefalse",
  //   "q": "LISTENING Part 1: You will hear a talk about a school project celebrating inspiring people. Listen and decide whether the statements are TRUE (T) or FALSE (F).",
  //   "options": [
  //     "A. The school project aims to help students learn about people who have made important contributions.",
  //     "B. Students are asked to choose only famous people from the entertainment industry.",
  //     "C. Each group must collect information about a person's early life and achievements.",
  //     "D. Students will present their findings using a poster or digital slides."
  //   ],
  //   "answer": [
  //     0,
  //     2,
  //     3
  //   ]
  // },
  {
    type: "mcq",
    q: "UNIT 1 - Question 1: Many people admire Dr Tran for her remarkable ______ in medical research.",
    options: ["A. achievements", "B. achieving", "C. achieve", "D. achieved"],
    answer: 0,
  },
  {
    type: "mcq",
    q: "UNIT 1 - Question 2: My grandfather often tells me stories about his ______ in a small village.",
    options: ["A. childhood", "B. adult", "C. career path", "D. marriage"],
    answer: 0,
  },
  {
    type: "reading",
    passage:
      "DISCOVER THE WORLD CULTURAL FESTIVAL!\nAre you interested in exploring different cultures? Join our World Cultural Festival and enjoy an exciting journey around the world!\nAt the festival, you can admire traditional costumes, enjoy folk music and taste delicious dishes from different countries. You will also have a chance to learn about local (1) ______ and discover how people celebrate special occasions.\nVisitors can take part (2) ______ traditional games and watch exciting performances by international students. This event promotes cultural (3) ______ and helps young people understand and respect different ways of life.",
    questions: [
      {
        q: "Question 1",
        options: ["A. customs", "B. costumes", "C. habits", "D. hobbies"],
        answer: 0,
      },
      {
        q: "Question 2",
        options: ["A. at", "B. on", "C. in", "D. for"],
        answer: 2,
      },
      {
        q: "Question 3",
        options: ["A. diverse", "B. diversity", "C. diversify", "D. diversely"],
        answer: 1,
      },
    ],
  },
];
