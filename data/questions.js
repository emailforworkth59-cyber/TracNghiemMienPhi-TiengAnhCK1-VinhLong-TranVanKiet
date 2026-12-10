const quizConfig = {
  shuffleQuestions: false,
  shuffleOptions: true,
  shuffleBlocks: false,
};

window.questions = [
  // --- UNIT 1: VOCABULARY ---
  {
    type: "mcq",
    q: "Question 1: Many people admire Dr Tran for her remarkable ______ in medical research.",
    options: ["A. achievements", "B. achieving", "C. achieve", "D. achieved"],
    answer: 0,
    explanation:
      "Đáp án A. Sau tính từ 'remarkable' cần một danh từ. 'Achievements' (thành tựu) là phù hợp nhất.",
  },
  {
    type: "mcq",
    q: "Question 2: My grandfather often tells me stories about his ______ in a small village.",
    options: ["A. childhood", "B. adult", "C. career path", "D. marriage"],
    answer: 0,
    explanation:
      "Đáp án A. 'Childhood' (thời thơ ấu) phù hợp ngữ cảnh kể chuyện quá khứ ở làng quê.",
  },
  {
    type: "mcq",
    q: "Question 3: Although he was offered a scholarship, he decided to ______ of university after the first year.",
    options: ["A. drop out", "B. take up", "C. look after", "D. set off"],
    answer: 0,
    explanation: "Đáp án A. 'Drop out' nghĩa là bỏ học giữa chừng.",
  },
  {
    type: "mcq",
    q: "Question 4: The young scientist was ______ for her dedication to protecting the environment.",
    options: ["A. admired", "B. attended", "C. adopted", "D. achieved"],
    answer: 0,
    explanation:
      "Đáp án A. 'Admired' (được ngưỡng mộ) phù hợp với sự cống hiến (dedication).",
  },
  {
    type: "mcq",
    q: "Question 5: The family decided to ______ a child who had lost both parents.",
    options: ["A. adopt", "B. attend", "C. admire", "D. contribute"],
    answer: 0,
    explanation: "Đáp án A. 'Adopt' nghĩa là nhận nuôi.",
  },
  {
    type: "mcq",
    q: "Question 6: She has ______ a lot of time and energy to helping disadvantaged children.",
    options: ["A. devoted", "B. dropped", "C. passed", "D. attended"],
    answer: 0,
    explanation:
      "Đáp án A. Cấu trúc 'devote time/energy to doing something' (cống hiến/dành thời gian cho...).",
  },
  {
    type: "mcq",
    q: "Question 7: The biography describes the major ______ in the artist's life.",
    options: ["A. events", "B. customs", "C. trends", "D. facilities"],
    answer: 0,
    explanation:
      "Đáp án A. 'Events' (sự kiện) là những điều xảy ra trong cuộc đời được mô tả trong tiểu sử.",
  },
  {
    type: "mcq",
    q: "Question 8: The inventor became a ______ because of his exceptional intelligence and creativity.",
    options: ["A. genius", "B. resident", "C. volunteer", "D. surgeon"],
    answer: 0,
    explanation:
      "Đáp án A. 'Genius' (thiên tài) phù hợp với trí thông minh và sáng tạo đặc biệt.",
  },
  {
    type: "mcq",
    q: "Question 9: He ______ away peacefully at the age of eighty.",
    options: ["A. passed", "B. took", "C. gave", "D. turned"],
    answer: 0,
    explanation: "Đáp án A. 'Pass away' là cụm từ lịch sự chỉ việc qua đời.",
  },
  {
    type: "mcq",
    q: "Question 10: The award recognises her significant ______ to science and education.",
    options: [
      "A. contribution",
      "B. childhood",
      "C. marriage",
      "D. appearance",
    ],
    answer: 0,
    explanation:
      "Đáp án A. 'Contribution' (sự đóng góp) thường đi kèm với 'to'.",
  },

  // --- UNIT 2: VOCABULARY ---
  {
    type: "mcq",
    q: "Question 11: Cultural ______ means the existence of different cultures and traditions in a society.",
    options: ["A. diversity", "B. identity", "C. popularity", "D. origin"],
    answer: 0,
    explanation: "Đáp án A. 'Cultural diversity' nghĩa là sự đa dạng văn hóa.",
  },
  {
    type: "mcq",
    q: "Question 12: The festival has gained ______ among young people in recent years.",
    options: ["A. popularity", "B. origin", "C. identity", "D. custom"],
    answer: 0,
    explanation: "Đáp án A. 'Gain popularity' nghĩa là trở nên phổ biến.",
  },
  {
    type: "mcq",
    q: "Question 13: Language is an important part of a nation's cultural ______.",
    options: ["A. identity", "B. trend", "C. festivity", "D. audience"],
    answer: 0,
    explanation: "Đáp án A. 'Cultural identity' nghĩa là bản sắc văn hóa.",
  },
  {
    type: "mcq",
    q: "Question 14: Many countries have unique ______ that are passed down from one generation to another.",
    options: ["A. customs", "B. origins", "C. trends", "D. cuisines"],
    answer: 0,
    explanation:
      "Đáp án A. 'Customs' (phong tục) được truyền từ thế hệ này sang thế hệ khác.",
  },
  {
    type: "mcq",
    q: "Question 15: Trying unfamiliar food is a good way to experience another country's ______.",
    options: ["A. cuisine", "B. costume", "C. identity", "D. festival"],
    answer: 0,
    explanation: "Đáp án A. 'Cuisine' nghĩa là ẩm thực/đồ ăn.",
  },
  {
    type: "mcq",
    q: "Question 16: People may experience culture ______ when they move to a country with very different customs.",
    options: ["A. shock", "B. change", "C. trend", "D. origin"],
    answer: 0,
    explanation:
      "Đáp án A. 'Culture shock' (sốc văn hóa) là cảm giác bỡ ngỡ khi sống ở môi trường mới.",
  },
  {
    type: "mcq",
    q: "Question 17: The school organised an international food fair to celebrate cultural ______.",
    options: [
      "A. diversity",
      "B. pollution",
      "C. urbanisation",
      "D. achievement",
    ],
    answer: 0,
    explanation:
      "Đáp án A. Hội chợ ẩm thực quốc tế tôn vinh sự đa dạng văn hóa.",
  },
  {
    type: "mcq",
    q: "Question 18: The popularity of Korean music is a growing ______ among teenagers worldwide.",
    options: ["A. trend", "B. origin", "C. identity", "D. custom"],
    answer: 0,
    explanation: "Đáp án A. 'Trend' nghĩa là xu hướng.",
  },
  {
    type: "mcq",
    q: "Question 19: Traditional ______ are often worn during national celebrations.",
    options: ["A. costumes", "B. cuisines", "C. origins", "D. audiences"],
    answer: 0,
    explanation: "Đáp án A. 'Costumes' (trang phục) được mặc trong các lễ hội.",
  },
  {
    type: "mcq",
    q: "Question 20: Learning about local customs can help visitors avoid cultural ______.",
    options: [
      "A. misunderstandings",
      "B. achievements",
      "C. facilities",
      "D. emissions",
    ],
    answer: 0,
    explanation:
      "Đáp án A. Hiểu phong tục giúp tránh những hiểu lầm (misunderstandings).",
  },

  // --- UNIT 3: VOCABULARY ---
  {
    type: "mcq",
    q: "Question 21: We should reduce the amount of household ______ we produce every day.",
    options: ["A. waste", "B. housing", "C. identity", "D. income"],
    answer: 0,
    explanation: "Đáp án A. 'Household waste' là rác thải sinh hoạt.",
  },
  {
    type: "mcq",
    q: "Question 22: Plastic bottles can take hundreds of years to ______ in the environment.",
    options: ["A. decompose", "B. admire", "C. expand", "D. attend"],
    answer: 0,
    explanation: "Đáp án A. 'Decompose' nghĩa là phân hủy.",
  },
  {
    type: "mcq",
    q: "Question 23: A ______ is a place where waste is buried under the ground.",
    options: ["A. landfill", "B. container", "C. footprint", "D. facility"],
    answer: 0,
    explanation: "Đáp án A. 'Landfill' là bãi chôn lấp rác.",
  },
  {
    type: "mcq",
    q: "Question 24: Remember to ______ the lights before leaving the classroom.",
    options: ["A. turn off", "B. turn up", "C. take after", "D. look for"],
    answer: 0,
    explanation: "Đáp án A. 'Turn off' nghĩa là tắt (đèn).",
  },
  {
    type: "mcq",
    q: "Question 25: Reusable bags help reduce the use of single-use plastic ______.",
    options: ["A. packaging", "B. achievement", "C. housing", "D. custom"],
    answer: 0,
    explanation: "Đáp án A. 'Packaging' là bao bì đóng gói.",
  },
  {
    type: "mcq",
    q: "Question 26: You can ______ glass jars instead of throwing them away.",
    options: ["A. reuse", "B. contaminate", "C. waste", "D. expand"],
    answer: 0,
    explanation: "Đáp án A. 'Reuse' nghĩa là tái sử dụng.",
  },
  {
    type: "mcq",
    q: "Question 27: A person's carbon ______ can be reduced by walking or cycling.",
    options: ["A. footprint", "B. container", "C. landfill", "D. contribution"],
    answer: 0,
    explanation:
      "Đáp án A. 'Carbon footprint' là dấu chân carbon (lượng khí thải CO2 cá nhân).",
  },
  {
    type: "mcq",
    q: "Question 28: The river was ______ by chemicals from nearby factories.",
    options: ["A. contaminated", "B. recycled", "C. reused", "D. admired"],
    answer: 0,
    explanation: "Đáp án A. 'Contaminated' nghĩa là bị ô nhiễm/nhiễm độc.",
  },
  {
    type: "mcq",
    q: "Question 29: We should ______ on plastic consumption to protect marine life.",
    options: ["A. cut down", "B. look after", "C. take up", "D. get over"],
    answer: 0,
    explanation: "Đáp án A. 'Cut down on' nghĩa là cắt giảm.",
  },
  {
    type: "mcq",
    q: "Question 30: Food scraps and fruit peels can be used to make ______ for gardens.",
    options: ["A. compost", "B. packaging", "C. housing", "D. traffic"],
    answer: 0,
    explanation: "Đáp án A. 'Compost' là phân hữu cơ/compost.",
  },

  // --- UNIT 4: VOCABULARY ---
  {
    type: "mcq",
    q: "Question 31: Many young people move to cities because they want to ______ better job opportunities.",
    options: ["A. seek", "B. afford", "C. expand", "D. reduce"],
    answer: 0,
    explanation: "Đáp án A. 'Seek' nghĩa là tìm kiếm.",
  },
  {
    type: "mcq",
    q: "Question 32: The city has built more high-rise buildings to provide additional ______.",
    options: ["A. housing", "B. unemployment", "C. identity", "D. waste"],
    answer: 0,
    explanation: "Đáp án A. 'Housing' là nhà ở.",
  },
  {
    type: "mcq",
    q: "Question 33: The population of the urban area has increased ______ over the last decade.",
    options: ["A. gradually", "B. rarely", "C. suddenly", "D. carelessly"],
    answer: 0,
    explanation: "Đáp án A. 'Gradually' nghĩa là dần dần.",
  },
  {
    type: "mcq",
    q: "Question 34: Many local residents cannot ______ to buy expensive apartments in the city centre.",
    options: ["A. afford", "B. seek", "C. expand", "D. modernise"],
    answer: 0,
    explanation: "Đáp án A. 'Afford' nghĩa là có đủ khả năng tài chính.",
  },
  {
    type: "mcq",
    q: "Question 35: The government plans to ______ the public transport network.",
    options: ["A. expand", "B. admire", "C. decompose", "D. attend"],
    answer: 0,
    explanation: "Đáp án A. 'Expand' nghĩa là mở rộng.",
  },
  {
    type: "mcq",
    q: "Question 36: A large number of city ______ use buses and trains to get to work.",
    options: [
      "A. residents",
      "B. achievements",
      "C. visitorship",
      "D. customs",
    ],
    answer: 0,
    explanation: "Đáp án A. 'Residents' là cư dân.",
  },
  {
    type: "mcq",
    q: "Question 37: The number of people without jobs is known as ______.",
    options: [
      "A. unemployment",
      "B. urbanisation",
      "C. infrastructure",
      "D. population",
    ],
    answer: 0,
    explanation: "Đáp án A. 'Unemployment' là tình trạng thất nghiệp.",
  },
  {
    type: "mcq",
    q: "Question 38: Traffic is usually heaviest during ______.",
    options: [
      "A. rush hour",
      "B. free time",
      "C. school term",
      "D. public holiday",
    ],
    answer: 0,
    explanation: "Đáp án A. 'Rush hour' là giờ cao điểm.",
  },
  {
    type: "mcq",
    q: "Question 39: The city is investing in roads, bridges and other transport ______.",
    options: ["A. infrastructure", "B. identity", "C. packaging", "D. cuisine"],
    answer: 0,
    explanation: "Đáp án A. 'Infrastructure' là cơ sở hạ tầng.",
  },
  {
    type: "mcq",
    q: "Question 40: Air pollution is a growing ______ among people living in large cities.",
    options: ["A. concern", "B. achievement", "C. origin", "D. festivity"],
    answer: 0,
    explanation: "Đáp án A. 'Concern' là mối quan tâm/lo ngại.",
  },

  // --- GRAMMAR: Past Simple vs Continuous ---
  {
    type: "mcq",
    q: "Grammar Q1: While I ______ a biography, my brother was watching a documentary.",
    options: ["A. was reading", "B. read", "C. am reading", "D. have read"],
    answer: 0,
    explanation:
      "Đáp án A. Hai hành động song song trong quá khứ dùng Past Continuous.",
  },
  {
    type: "mcq",
    q: "Grammar Q2: The firefighters ______ the building when the alarm rang.",
    options: [
      "A. were inspecting",
      "B. inspected",
      "C. have inspected",
      "D. are inspecting",
    ],
    answer: 0,
    explanation:
      "Đáp án A. Hành động đang diễn ra (were inspecting) thì hành động khác xen vào (rang).",
  },
  {
    type: "mcq",
    q: "Grammar Q3: She ______ her first award in 2018.",
    options: ["A. won", "B. was winning", "C. has won", "D. wins"],
    answer: 0,
    explanation:
      "Đáp án A. Có mốc thời gian cụ thể trong quá khứ (2018) dùng Past Simple.",
  },
  {
    type: "mcq",
    q: "Grammar Q4: When the phone ______, we were discussing the project.",
    options: ["A. rang", "B. was ringing", "C. has rung", "D. rings"],
    answer: 0,
    explanation: "Đáp án A. Hành động xen vào dùng Past Simple.",
  },
  {
    type: "mcq",
    q: "Grammar Q5: The students ______ notes while the teacher was explaining the lesson.",
    options: ["A. were taking", "B. took", "C. have taken", "D. are taking"],
    answer: 0,
    explanation: "Đáp án A. Hai hành động song song trong quá khứ.",
  },
  {
    type: "mcq",
    q: "Grammar Q6: He ______ to school when he met his future business partner.",
    options: ["A. was walking", "B. walked", "C. has walked", "D. walks"],
    answer: 0,
    explanation:
      "Đáp án A. Hành động đang diễn ra (was walking) thì hành động khác xen vào (met).",
  },
  {
    type: "mcq",
    q: "Grammar Q7: I ______ my grandparents last weekend.",
    options: ["A. visited", "B. was visiting", "C. have visited", "D. visit"],
    answer: 0,
    explanation: "Đáp án A. 'Last weekend' là dấu hiệu của thì Quá khứ đơn.",
  },
  {
    type: "mcq",
    q: "Grammar Q8: They were having dinner when the lights ______ out.",
    options: ["A. went", "B. were going", "C. have gone", "D. go"],
    answer: 0,
    explanation: "Đáp án A. Hành động xen vào (went out) dùng Quá khứ đơn.",
  },
  {
    type: "mcq",
    q: "Grammar Q9: At 9 p.m. yesterday, my parents ______ a film about national heroes.",
    options: ["A. were watching", "B. watched", "C. have watched", "D. watch"],
    answer: 0,
    explanation:
      "Đáp án A. Tại một thời điểm cụ thể trong quá khứ dùng Quá khứ tiếp diễn.",
  },
  {
    type: "mcq",
    q: "Grammar Q10: While the soldiers were fighting, local people ______ food and medicine.",
    options: [
      "A. were providing",
      "B. provided",
      "C. have provided",
      "D. provide",
    ],
    answer: 0,
    explanation: "Đáp án A. Hai hành động song song trong quá khứ.",
  },

  // --- GRAMMAR: Articles ---
  {
    type: "mcq",
    q: "Grammar Q11: My sister wants to learn to play ______ piano.",
    options: ["A. the", "B. a", "C. an", "D. Ø"],
    answer: 0,
    explanation: "Đáp án A. Trước tên nhạc cụ luôn dùng mạo từ 'the'.",
  },
  {
    type: "mcq",
    q: "Grammar Q12: We visited ______ Netherlands during our school trip.",
    options: ["A. the", "B. a", "C. an", "D. Ø"],
    answer: 0,
    explanation:
      "Đáp án A. Tên quốc gia số nhiều hoặc có từ 'Kingdom/Republic' thường đi với 'the'.",
  },
  {
    type: "mcq",
    q: "Grammar Q13: ______ Mount Everest is the highest mountain in the world.",
    options: ["A. Ø", "B. The", "C. A", "D. An"],
    answer: 0,
    explanation: "Đáp án A. Tên ngọn núi đơn lẻ không dùng mạo từ.",
  },
  {
    type: "mcq",
    q: "Grammar Q14: He is ______ honest person who always helps others.",
    options: ["A. an", "B. a", "C. the", "D. Ø"],
    answer: 0,
    explanation: "Đáp án A. 'Honest' bắt đầu bằng nguyên âm /ɒ/ nên dùng 'an'.",
  },
  {
    type: "mcq",
    q: "Grammar Q15: We usually have ______ breakfast at seven o'clock.",
    options: ["A. Ø", "B. a", "C. an", "D. the"],
    answer: 0,
    explanation:
      "Đáp án A. Các bữa ăn chính (breakfast, lunch, dinner) thường không dùng mạo từ.",
  },
  {
    type: "mcq",
    q: "Grammar Q16: ______ United States is made up of fifty states.",
    options: ["A. The", "B. A", "C. An", "D. Ø"],
    answer: 0,
    explanation:
      "Đáp án A. 'United States' là tên quốc gia có từ 'States' (số nhiều) nên dùng 'The'.",
  },
  {
    type: "mcq",
    q: "Grammar Q17: My uncle plays ______ guitar in a local band.",
    options: ["A. the", "B. a", "C. an", "D. Ø"],
    answer: 0,
    explanation: "Đáp án A. Trước tên nhạc cụ luôn dùng mạo từ 'the'.",
  },
  {
    type: "mcq",
    q: "Grammar Q18: She hopes to visit ______ Japan one day.",
    options: ["A. Ø", "B. the", "C. a", "D. an"],
    answer: 0,
    explanation: "Đáp án A. Tên quốc gia thông thường không dùng mạo từ.",
  },

  // --- GRAMMAR: Prepositions & Relative Clauses ---
  {
    type: "mcq",
    q: "Grammar Q19: Many people are interested ______ learning about other cultures.",
    options: ["A. in", "B. on", "C. at", "D. for"],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc 'interested in'.",
  },
  {
    type: "mcq",
    q: "Grammar Q20: We should care ______ the environment by reducing plastic waste.",
    options: ["A. about", "B. of", "C. to", "D. with"],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc 'care about' (quan tâm đến).",
  },
  {
    type: "mcq",
    q: "Grammar Q21: The success of the project depends ______ everyone's contribution.",
    options: ["A. on", "B. in", "C. at", "D. of"],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc 'depend on'.",
  },
  {
    type: "mcq",
    q: "Grammar Q22: Our class agreed ______ organising a cultural festival.",
    options: ["A. on", "B. to", "C. for", "D. with"],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc 'agree on' (thống nhất về việc gì).",
  },
  {
    type: "mcq",
    q: "Grammar Q23: You should apologise ______ being late for the meeting.",
    options: ["A. for", "B. to", "C. about", "D. with"],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc 'apologise for' (xin lỗi về việc gì).",
  },
  {
    type: "mcq",
    q: "Grammar Q24: The students are looking ______ ways to save electricity.",
    options: ["A. for", "B. at", "C. after", "D. up"],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc 'look for' (tìm kiếm).",
  },
  {
    type: "mcq",
    q: "Grammar Q25: The city has introduced new policies, ______ have improved public transport.",
    options: ["A. which", "B. who", "C. where", "D. whose"],
    answer: 0,
    explanation:
      "Đáp án A. Mệnh đề quan hệ thay thế cho cả mệnh đề trước dùng 'which'.",
  },
  {
    type: "mcq",
    q: "Grammar Q26: More people are cycling to work, ______ is good for their health.",
    options: ["A. which", "B. who", "C. where", "D. whom"],
    answer: 0,
    explanation: "Đáp án A. 'Which' thay thế cho cả mệnh đề phía trước.",
  },
  {
    type: "mcq",
    q: "Grammar Q27: The school has planted more trees, ______ makes the campus cooler.",
    options: ["A. which", "B. that", "C. what", "D. whose"],
    answer: 0,
    explanation: "Đáp án A. 'Which' thay thế cho cả mệnh đề phía trước.",
  },
  {
    type: "mcq",
    q: "Grammar Q28: He forgot to turn off the lights, ______ wasted a lot of electricity.",
    options: ["A. which", "B. who", "C. where", "D. when"],
    answer: 0,
    explanation: "Đáp án A. 'Which' thay thế cho cả mệnh đề phía trước.",
  },
  {
    type: "mcq",
    q: "Grammar Q29: The local authority has built a new bridge, ______ connects two districts.",
    options: ["A. which", "B. who", "C. whom", "D. whose"],
    answer: 0,
    explanation: "Đáp án A. 'Which' thay thế cho vật (bridge).",
  },

  // --- GRAMMAR: Present Perfect & Double Comparatives ---
  {
    type: "mcq",
    q: "Grammar Q30: This is the first time I ______ the new metro system.",
    options: ["A. have used", "B. used", "C. use", "D. am using"],
    answer: 0,
    explanation:
      "Đáp án A. Cấu trúc 'This is the first time + Present Perfect'.",
  },
  {
    type: "mcq",
    q: "Grammar Q31: It is the most interesting city I ______.",
    options: [
      "A. have ever visited",
      "B. ever visit",
      "C. was ever visiting",
      "D. had ever visit",
    ],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc so sánh nhất + Present Perfect.",
  },
  {
    type: "mcq",
    q: "Grammar Q32: They ______ three new parks since 2022.",
    options: [
      "A. have built",
      "B. built",
      "C. are building",
      "D. were building",
    ],
    answer: 0,
    explanation:
      "Đáp án A. 'Since 2022' là dấu hiệu của thì Hiện tại hoàn thành.",
  },
  {
    type: "mcq",
    q: "Grammar Q33: The population of the city ______ rapidly in recent years.",
    options: [
      "A. has increased",
      "B. increased",
      "C. increases",
      "D. was increasing",
    ],
    answer: 0,
    explanation:
      "Đáp án A. 'In recent years' là dấu hiệu của thì Hiện tại hoàn thành.",
  },
  {
    type: "mcq",
    q: "Grammar Q34: This is the second time she ______ a cultural festival.",
    options: [
      "A. has attended",
      "B. attended",
      "C. attends",
      "D. is attending",
    ],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc 'This is the ... time + Present Perfect'.",
  },
  {
    type: "mcq",
    q: "Grammar Q35: The more people move to cities, ______ housing becomes.",
    options: [
      "A. the more expensive",
      "B. more expensive",
      "C. the most expensive",
      "D. the expensive",
    ],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc so sánh kép 'The more..., the more...'.",
  },
  {
    type: "mcq",
    q: "Grammar Q36: The city is getting ______.",
    options: [
      "A. bigger and bigger",
      "B. more big and more big",
      "C. biggest and biggest",
      "D. the bigger",
    ],
    answer: 0,
    explanation:
      "Đáp án A. Cấu trúc so sánh hơn lặp lại để nhấn mạnh sự thay đổi.",
  },
  {
    type: "mcq",
    q: "Grammar Q37: The harder we work, ______ results we achieve.",
    options: ["A. the better", "B. better", "C. the best", "D. the more good"],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc so sánh kép.",
  },
  {
    type: "mcq",
    q: "Grammar Q38: As the city grows, traffic becomes ______.",
    options: [
      "A. worse and worse",
      "B. more worse",
      "C. worst and worst",
      "D. the worse",
    ],
    answer: 0,
    explanation:
      "Đáp án A. So sánh hơn lặp lại của 'bad' là 'worse and worse'.",
  },
  {
    type: "mcq",
    q: "Grammar Q39: The more trees we plant, ______ the air becomes.",
    options: [
      "A. the cleaner",
      "B. cleaner",
      "C. the cleanest",
      "D. more clean",
    ],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc so sánh kép.",
  },
  {
    type: "mcq",
    q: "Grammar Q40: The cost of living is becoming ______ in large cities.",
    options: [
      "A. more and more expensive",
      "B. more and most expensive",
      "C. the more and more expensive",
      "D. more expensive and more expensive",
    ],
    answer: 0,
    explanation: "Đáp án A. Cấu trúc so sánh hơn lặp lại với tính từ dài.",
  },
  { type: "mcq", q: "Arrangement Q1: Arrange the sentences to make a conversation.<br />a. Lan: That sounds useful. What kind of activities will you organise?<br />b. Nam: Our class is planning a project about green living.<br />c. Lan: I’d love to join. When will it start?<br />d. Nam: We will begin next Monday by collecting recyclable paper.<br />e. Nam: Great! I’ll send you the details this afternoon.", options: [ "A. b-a-d-c-e", "B. a-b-c-d-e", "C. b-d-a-e-c", "D. d-b-a-c-e" ], answer: 0, explanation: "Đáp án A. Trình tự hợp lý: Nam giới thiệu dự án (b) -&gt; Lan hỏi loại hoạt động (a) -&gt; Nam trả lời cách bắt đầu (d) -&gt; Lan muốn tham gia và hỏi thời gian (c) -&gt; Nam chốt gửi thông tin chi tiết (e)." }, { type: "mcq", q: "Arrangement Q2: Arrange the sentences to make an email.<br />a. I hope you can visit Vietnam one day and experience these traditions yourself.<br />b. Hi Alex, I’m writing to tell you about a cultural festival in my town.<br />c. The festival also includes traditional music, food and folk games.<br />d. It is held every spring to celebrate our local history and community spirit.<br />e. Best wishes, Minh", options: [ "A. b-d-c-a-e", "B. d-b-a-c-e", "C. b-c-d-e-a", "D. c-b-a-d-e" ], answer: 0, explanation: "Đáp án A. Trình tự hợp lý: Lời chào và lý do viết email (b) -&gt; Thời gian và mục đích lễ hội (d) -&gt; Các hoạt động trong lễ hội (c) -&gt; Lời chúc/mong muốn (a) -&gt; Lời chào kết thúc (e)." }, { type: "mcq", q: "Arrangement Q3: Arrange the sentences to make a coherent paragraph.<br />a. As a result, residents can enjoy cleaner air and healthier surroundings.<br />b. Planting trees is one practical way to improve urban environments.<br />c. Trees provide shade, absorb carbon dioxide and reduce heat in busy streets.<br />d. Therefore, local authorities and citizens should work together to create more green spaces.<br />e. This is especially important in cities where buildings and roads are expanding.", options: [ "A. b-c-e-a-d", "B. c-b-a-e-d", "C. b-e-d-c-a", "D. e-b-c-d-a" ], answer: 0, explanation: "Đáp án A. Trình tự hợp lý: Giới thiệu giải pháp trồng cây (b) -&gt; Tác dụng trực tiếp của cây xanh (c) -&gt; Tầm quan trọng trong đô thị hóa (e) -&gt; Kết quả mang lại không khí sạch hơn (a) -&gt; Lời kêu gọi phối hợp hành động (d)." }, { type: "mcq", q: "Arrangement Q4: Arrange the sentences to make a conversation.<br />a. Mai: I’m sorry to hear that. Have you tried contacting the bus company?<br />b. Tom: Excuse me, I want to complain about the bus service in our area.<br />c. Staff: I’m sorry about that. I’ll report the problem to the manager.<br />d. Tom: Yes, but the buses are often late during rush hour.<br />e. Staff: Could you tell me what the problem is?", options: [ "A. b-e-d-a-c", "B. e-b-a-d-c", "C. b-d-e-c-a", "D. d-b-e-a-c" ], answer: 0, explanation: "Đáp án A. Trình tự hợp lý: Tom mở đầu phàn nàn dịch vụ (b) -&gt; Nhân viên hỏi nội dung vấn đề (e) -&gt; Tom nêu tình trạng trễ chuyến (d) -&gt; Mai hỏi đã liên hệ công ty chưa (a) -&gt; Nhân viên xin lỗi và ghi nhận báo quản lý (c)." }, { type: "mcq", q: "Arrangement Q5: Arrange the sentences to make a biography paragraph.<br />a. Later, she became known for her dedication to education and public health.<br />b. She was born in a small town and showed a strong interest in science as a child.<br />c. Her achievements inspired many young people to pursue their dreams.<br />d. After graduating from university, she worked in several rural hospitals.<br />e. Her life is a powerful example of courage and service to the community.", options: [ "A. b-d-a-c-e", "B. d-b-c-a-e", "C. b-a-d-e-c", "D. a-b-d-c-e" ], answer: 0, explanation: "Đáp án A. Trình tự hợp lý: Nơi sinh và sở thích lúc nhỏ (b) -&gt; Tốt nghiệp đại học và làm việc ở nông thôn (d) -&gt; Cống hiến sau đó cho giáo dục và y tế (a) -&gt; Thành tựu truyền cảm hứng (c) -&gt; Kết luận ý nghĩa cuộc đời (e)." },
  // --- CLOZE TESTS (READING TYPE) ---
  {
    type: "reading",
    passage:
      "DISCOVER THE WORLD CULTURAL FESTIVAL!\nAre you interested in exploring different cultures? Join our World Cultural Festival and enjoy an exciting journey around the world!\nAt the festival, you can admire traditional costumes, enjoy folk music and taste delicious dishes from different countries. You will also have a chance to learn about local (1) ______ and discover how people celebrate special occasions.\nVisitors can take part (2) ______ traditional games and watch exciting performances by international students. This event promotes cultural (3) ______ and helps young people understand and respect different ways of life.",
    questions: [
      {
        q: "Question 1",
        options: ["A. customs", "B. costumes", "C. habits", "D. hobbies"],
        answer: 0,
        explanation:
          "Đáp án A. Learn about local customs (tìm hiểu phong tục địa phương).",
      },
      {
        q: "Question 2",
        options: ["A. at", "B. on", "C. in", "D. for"],
        answer: 2,
        explanation: "Đáp án C. Cụm từ 'take part in' (tham gia).",
      },
      {
        q: "Question 3",
        options: ["A. diverse", "B. diversity", "C. diversify", "D. diversely"],
        answer: 1,
        explanation:
          "Đáp án B. Sau tính từ 'cultural' cần danh từ 'diversity'.",
      },
    ],
  },
  {
    type: "reading",
    passage:
      "JOIN OUR GREEN LIVING CAMPAIGN!\nDo you want to make our planet a better place to live? Join our Green Living Campaign and learn simple ways to protect the environment!\nWe invite all students to bring (4) ______ reusable bottle to school instead of buying drinks in plastic bottles. You can also reduce waste by recycling paper and plastic products.\nOur campaign offers many useful activities. Students will learn how to save energy, plant trees and use public transport. We also encourage everyone to turn (5) ______ electrical devices when they are not in use.\nBy adopting these green habits, we can help (6) ______ the environment and create a cleaner future for everyone.",
    questions: [
      {
        q: "Question 4",
        options: ["A. a", "B. an", "C. the", "D. Ø"],
        answer: 0,
        explanation:
          "Đáp án A. 'A reusable bottle' (một cái chai tái sử dụng - chung chung).",
      },
      {
        q: "Question 5",
        options: ["A. on", "B. up", "C. off", "D. over"],
        answer: 2,
        explanation: "Đáp án C. 'Turn off' (tắt) thiết bị điện khi không dùng.",
      },
      {
        q: "Question 6",
        options: ["A. protect", "B. do", "C. make", "D. take"],
        answer: 0,
        explanation: "Đáp án A. 'Protect the environment' (bảo vệ môi trường).",
      },
    ],
  },
  {
    type: "reading",
    passage:
      "CULTURAL DIVERSITY WEEK\nOur school is organising Cultural Diversity Week to help students understand and appreciate different traditions. During the event, students will have the chance to try dishes from different countries, watch traditional performances and learn about local (1) ______. Each class will prepare a display (2) ______ introduces a country and its cultural identity. Students are encouraged to ask questions and share their own experiences. This activity will not only increase cultural awareness (3) ______ also help students become more open-minded. We hope everyone will take (4) ______ in the event and make it a memorable experience. Join us and celebrate the beauty of cultural (5) ______!",
    questions: [
      {
        q: "Question 1",
        options: ["A. customs", "B. emissions", "C. residents", "D. landfills"],
        answer: 0,
        explanation: "Đáp án A. Tìm hiểu về phong tục (customs) địa phương.",
      },
      {
        q: "Question 2",
        options: ["A. who", "B. which", "C. where", "D. whose"],
        answer: 1,
        explanation:
          "Đáp án B. Mệnh đề quan hệ thay thế cho vật (display) dùng 'which'.",
      },
      {
        q: "Question 3",
        options: ["A. but", "B. and", "C. because", "D. although"],
        answer: 0,
        explanation: "Đáp án A. Cấu trúc 'not only... but also...'.",
      },
      {
        q: "Question 4",
        options: ["A. part", "B. place", "C. care", "D. notice"],
        answer: 0,
        explanation: "Đáp án A. Cụm từ 'take part in' (tham gia).",
      },
      {
        q: "Question 5",
        options: [
          "A. diversity",
          "B. pollution",
          "C. urbanisation",
          "D. achievement",
        ],
        answer: 0,
        explanation:
          "Đáp án A. Tôn vinh vẻ đẹp của sự đa dạng văn hóa (cultural diversity).",
      },
    ],
  },
  {
    type: "reading",
    passage:
      "GREEN HABITS FOR A BETTER CITY\nUrban areas are expanding, and this often creates environmental challenges. One way to make cities more liveable is to encourage residents to use public transport instead of private cars. This can help reduce traffic congestion and air (1) ______. People should also avoid single-use plastic products and choose reusable (2) ______. Household waste needs to be sorted carefully so that paper, glass and plastic can be (3) ______. Local authorities can create more green spaces, (4) ______ provide residents with places to relax and exercise. The more people take part in these activities, the (5) ______ our cities will become.",
    questions: [
      {
        q: "Question 1",
        options: [
          "A. pollution",
          "B. identity",
          "C. housing",
          "D. achievement",
        ],
        answer: 0,
        explanation: "Đáp án A. Giảm ô nhiễm không khí (air pollution).",
      },
      {
        q: "Question 2",
        options: [
          "A. containers",
          "B. landfills",
          "C. emissions",
          "D. residents",
        ],
        answer: 0,
        explanation:
          "Đáp án A. Chọn các vật chứa tái sử dụng (reusable containers).",
      },
      {
        q: "Question 3",
        options: [
          "A. recycled",
          "B. contaminated",
          "C. decomposed",
          "D. admired",
        ],
        answer: 0,
        explanation:
          "Đáp án A. Giấy, thủy tinh và nhựa có thể được tái chế (recycled).",
      },
      {
        q: "Question 4",
        options: ["A. which", "B. who", "C. where", "D. whose"],
        answer: 0,
        explanation:
          "Đáp án A. Mệnh đề quan hệ bổ sung ý nghĩa cho 'green spaces'.",
      },
      {
        q: "Question 5",
        options: ["A. cleaner", "B. cleanest", "C. clean", "D. more clean"],
        answer: 0,
        explanation:
          "Đáp án A. Cấu trúc so sánh kép 'The more..., the cleaner...'.",
      },
    ],
  },

  // --- READING COMPREHENSION ---
  {
    type: "reading",
    passage:
      "CITIES IN TRANSITION\nOver the past few decades, many towns and cities have changed rapidly. People from rural areas have moved to urban centres in search of better jobs, education and healthcare. As a result, the urban population has grown, and local authorities have had to expand housing, transport and other public services. In many places, new high-rise buildings, shopping centres and modern hospitals have appeared.\nUrbanisation can bring important benefits. Residents may have more employment opportunities and easier access to schools, universities and medical facilities. Public transport systems can also make travelling around a city more convenient. In addition, cultural events and public spaces allow people from different backgrounds to meet and exchange ideas.\nHowever, rapid urban growth can create serious problems. During rush hour, roads may become crowded and traffic jams can increase air pollution. Housing prices may rise so quickly that some residents cannot afford to buy or rent their own suitable home. If cities do not plan carefully, green spaces may disappear and public services may not keep up with the growing population.\nTo make urbanisation more sustainable, city planners need to improve public transport, provide affordable housing and protect parks and natural areas. Residents can also contribute by using buses, cycling, saving energy and keeping public places clean. The more successfully communities and local authorities work together, the more liveable cities will become.",
    questions: [
      {
        q: "Question 1: What is the passage mainly about?",
        options: [
          "A. The reasons why people prefer living in rural areas.",
          "B. The benefits and challenges of urbanisation and ways to make cities more sustainable.",
          "C. The development of modern hospitals and shopping centres in large cities.",
          "D. The importance of providing better education and healthcare in urban areas.",
        ],
        answer: 1,
        explanation:
          "Đáp án B. Bài đọc nói về cả lợi ích, thách thức và giải pháp cho đô thị hóa.",
      },
      {
        q: "Question 2: According to paragraph 2, which of the following is mentioned as a benefit of urbanisation?",
        options: [
          "A. Lower housing prices for all residents.",
          "B. Reduced demand for public transport.",
          "C. Greater access to employment, education and healthcare.",
          "D. Fewer cultural activities in public spaces.",
        ],
        answer: 2,
        explanation:
          "Đáp án C. Đoạn 2 nhắc đến 'more employment opportunities and easier access to schools...'.",
      },
      {
        q: "Question 3: The word 'their' in paragraph 3 refers to ______.",
        options: [
          "A. roads",
          "B. housing prices",
          "C. some residents",
          "D. green spaces",
        ],
        answer: 2,
        explanation:
          "Đáp án C. 'Their' thay thế cho 'some residents' không đủ khả năng mua nhà.",
      },
      {
        q: "Question 4: The word 'sustainable' in paragraph 4 is closest in meaning to ______.",
        options: [
          "A. environmentally friendly and able to continue in the long term",
          "B. expensive and difficult to maintain",
          "C. modern and technologically advanced",
          "D. crowded and highly developed",
        ],
        answer: 0,
        explanation:
          "Đáp án A. 'Sustainable' nghĩa là bền vững/thân thiện môi trường lâu dài.",
      },
      {
        q: "Question 5: What can be inferred from the passage?",
        options: [
          "A. Urbanisation will automatically improve people's quality of life.",
          "B. Building more high-rise buildings is the best solution to urban problems.",
          "C. Sustainable urban development requires cooperation between authorities and residents.",
          "D. People who move to cities are mainly interested in cultural activities.",
        ],
        answer: 2,
        explanation:
          "Đáp án C. Đoạn cuối nhấn mạnh sự hợp tác giữa cộng đồng và chính quyền.",
      },
      {
        q: "Question 6: Which of the following is NOT mentioned in the passage as a measure to make urbanisation more sustainable?",
        options: [
          "A. Improving public transport systems.",
          "B. Providing affordable housing.",
          "C. Protecting parks and natural areas.",
          "D. Increasing the number of private cars.",
        ],
        answer: 3,
        explanation:
          "Đáp án D. Bài đọc khuyến khích dùng xe buýt/xe đạp, không khuyến khích xe hơi riêng.",
      },
    ],
  },
];
