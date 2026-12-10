// ===== shuffle =====
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function shuffleOptions(question) {
  if (question.type !== "mcq" && question.type !== "fill") return question;
  if (!quizConfig.shuffleOptions) return question;

  let arr = question.options.map((op, i) => ({
    text: op,
    correct: i === question.answer,
  }));
  shuffle(arr);

  return {
    ...question,
    options: arr.map((o) => o.text),
    answer: arr.findIndex((o) => o.correct),
  };
}

let currentQuestions = [];
let progressItems = [];
window.questionDataMap = []; // Lưu ánh xạ DOM index -> dữ liệu câu hỏi

// ===== render quiz =====
function renderQuiz() {
  const quiz = document.getElementById("quiz");
  quiz.innerHTML = "";
  window.questionDataMap = []; // Reset map

  // Xử lý chế độ luyện lại câu sai
  let sourceQuestions = window.isRetryMode ? getRetryQuestions() : questions;

  let mcq = sourceQuestions
    .filter((q) => q.type === "mcq")
    .map((q) => shuffleOptions(q));
  let tf = sourceQuestions
    .filter((q) => q.type === "truefalse")
    .map((q) => ({ ...q }));
  let short = sourceQuestions
    .filter((q) => q.type === "short")
    .map((q) => ({ ...q }));
  let reading = sourceQuestions
    .filter((q) => q.type === "reading")
    .map((q) => ({ ...q }));
  let fill = sourceQuestions
    .filter((q) => q.type === "fill")
    .map((q) => shuffleOptions(q));

  if (quizConfig.shuffleQuestions && !window.isRetryMode) {
    mcq = shuffle(mcq);
    tf = shuffle(tf);
    short = shuffle(short);
    fill = shuffle(fill);
  }
  if (quizConfig.shuffleBlocks && !window.isRetryMode) {
    reading = shuffle(reading);
  }

  currentQuestions = [...mcq, ...tf, ...short, ...fill, ...reading];
  let qIndex = 0;

  currentQuestions.forEach((q) => {
    if (q.type === "reading") {
      renderReading(q, qIndex);
      qIndex += q.questions.length;
    } else {
      if (q.type === "mcq") renderMCQ(q, qIndex);
      if (q.type === "truefalse") renderTrueFalse(q, qIndex);
      if (q.type === "short") renderShort(q, qIndex);
      if (q.type === "fill") renderFill(q, qIndex);
      qIndex++;
    }
  });

  buildProgress();
}

// ===== Hàm hỗ trợ lấy câu hỏi để luyện lại =====
function getRetryQuestions() {
  const questionDOMs = document.querySelectorAll(".question");
  const retryQs = [];
  const readingBlocksMap = new Map();

  window.currentAnalysisResult.wrong.forEach((idx) => {
    const qDiv = questionDOMs[idx];
    const mapIdx = qDiv.dataset.mapIndex;
    const qData = window.questionDataMap[mapIdx];

    if (qData.type === "reading") {
      const passage = qData.parentBlock.passage;
      if (!readingBlocksMap.has(passage)) {
        readingBlocksMap.set(passage, {
          type: "reading",
          passage: passage,
          questions: [],
        });
      }
      const subQ = qData.parentBlock.questions.find((sq) => sq.q === qData.q);
      if (subQ) readingBlocksMap.get(passage).questions.push(subQ);
    } else {
      retryQs.push(qData.originalRef);
    }
  });

  return [...retryQs, ...Array.from(readingBlocksMap.values())];
}

// ===== render Reading =====
function renderReading(block, startIndex) {
  const quiz = document.getElementById("quiz");
  let passage = document.createElement("div");
  passage.className = "reading-passage";
  passage.innerHTML = `<h3>Reading Passage</h3><div class="reading-box">${block.passage}</div>`;
  quiz.appendChild(passage);

  block.questions.forEach((q, i) => {
    let index = startIndex + i;
    let div = document.createElement("div");
    div.className = "question";
    div.dataset.answer = JSON.stringify(q.answer);
    div.dataset.explanation = q.explanation || "";
    div.dataset.type = "reading-sub";

    const mapIdx = `reading_${startIndex}_${i}`;
    div.dataset.mapIndex = mapIdx;
    window.questionDataMap[mapIdx] = {
      type: "reading",
      q: q.q,
      options: q.options,
      answer: q.answer,
      explanation: q.explanation,
      originalRef: q,
      parentBlock: block,
    };

    let html = `<h3>Câu ${index + 1}: ${q.q}</h3>`;
    const letters = ["A", "B", "C", "D"];
    q.options.forEach((op, j) => {
      const text = op.replace(/^[A-D]\.\s*/, "");
      html += `<label class="option"><input type="radio" name="q${index}" value="${j}" onchange="clearWrong(${index}); markDone(${index})"><b>${letters[j]}.</b> ${text}</label>`;
    });
    div.innerHTML = html;
    quiz.appendChild(div);
  });
}

// ===== render MCQ =====
function renderMCQ(q, index) {
  const quiz = document.getElementById("quiz");
  let div = document.createElement("div");
  div.className = "question";
  div.dataset.answer = JSON.stringify(q.answer);
  div.dataset.explanation = q.explanation || "";
  div.dataset.mapIndex = index;
  window.questionDataMap[index] = {
    type: q.type,
    q: q.q,
    options: q.options,
    answer: q.answer,
    explanation: q.explanation,
    originalRef: q,
  };

  let html = `<h3>Câu ${index + 1}</h3><div class="question-text">${q.q}</div>`;
  const letters = ["A", "B", "C", "D"];
  q.options.forEach((op, i) => {
    const text = op.replace(/^[A-D]\.\s*/, "");
    html += `<label class="option"><input type="radio" name="q${index}" value="${i}" onchange="clearWrong(${index}); markDone(${index})"><b>${letters[i]}.</b> ${text}</label>`;
  });
  div.innerHTML = html;
  quiz.appendChild(div);
}

// ===== render True False =====
function renderTrueFalse(q, index) {
  const quiz = document.getElementById("quiz");
  let div = document.createElement("div");
  div.className = "question";
  div.dataset.answer = JSON.stringify(q.answer);
  div.dataset.explanation = q.explanation || "";
  div.dataset.mapIndex = index;
  window.questionDataMap[index] = {
    type: q.type,
    q: q.q,
    options: q.options,
    answer: q.answer,
    explanation: q.explanation,
    originalRef: q,
  };

  let html = `<h3>Câu ${index + 1}: ${q.q}</h3>`;
  const letters = ["A", "B", "C", "D"];
  q.options.forEach((op, i) => {
    const text = op.replace(/^[A-D]\.\s*/, "");
    html += `<label class="option"><input type="checkbox" name="q${index}" value="${i}" onchange="clearWrong(${index}); markDone(${index})"><b>${letters[i]}.</b> ${text}</label>`;
  });
  div.innerHTML = html;
  quiz.appendChild(div);
}

// ===== render Short =====
function renderShort(q, index) {
  const quiz = document.getElementById("quiz");
  let div = document.createElement("div");
  div.className = "question";
  div.dataset.answer = JSON.stringify(q.answer);
  div.dataset.explanation = q.explanation || "";
  div.dataset.mapIndex = index;
  window.questionDataMap[index] = {
    type: q.type,
    q: q.q,
    options: [],
    answer: q.answer,
    explanation: q.explanation,
    originalRef: q,
  };

  div.innerHTML = `<h3>Câu ${index + 1}: ${q.q}</h3><input type="text" name="q${index}" class="short-input" oninput="clearWrong(${index}); markDone(${index})" placeholder="Nhập đáp án số...">`;
  quiz.appendChild(div);
}

// ===== render Fill =====
function renderFill(q, index) {
  const quiz = document.getElementById("quiz");
  let div = document.createElement("div");
  div.className = "question";
  div.dataset.answer = JSON.stringify(q.answer);
  div.dataset.explanation = q.explanation || "";
  div.dataset.mapIndex = index;
  window.questionDataMap[index] = {
    type: q.type,
    q: q.q || q.text,
    options: q.options,
    answer: q.answer,
    explanation: q.explanation,
    originalRef: q,
  };

  let html = `<h3>Câu ${index + 1}</h3><p>${q.q || q.text}</p>`;
  const letters = ["A", "B", "C", "D"];
  q.options.forEach((op, i) => {
    const text = op.replace(/^[A-D]\.\s*/, "");
    html += `<label class="option"><input type="radio" name="q${index}" value="${i}" onchange="clearWrong(${index}); markDone(${index})"><b>${letters[i]}.</b> ${text}</label>`;
  });
  div.innerHTML = html;
  quiz.appendChild(div);
}

// ===== Progress & Review =====
function buildProgress() {
  const list = document.getElementById("progressList");
  if (!list) return;
  list.innerHTML = "";
  progressItems = [];
  const questionsDOM = document.querySelectorAll(".question");
  questionsDOM.forEach((q, index) => {
    const item = document.createElement("div");
    item.className = "progress-item";
    item.innerText = index + 1;
    item.onclick = () => q.scrollIntoView({ behavior: "smooth" });
    list.appendChild(item);
    progressItems.push(item);
  });
}

function markDone(index) {
  if (progressItems[index]) progressItems[index].classList.add("progress-done");
}

function clearWrong(index) {
  let q = document.querySelectorAll(".question")[index];
  if (q) q.classList.remove("wrong");
}

function review(wrong) {
  document
    .querySelectorAll(".question")
    .forEach((q) => q.classList.remove("wrong"));
  progressItems.forEach((item) => item.classList.remove("progress-wrong"));
  wrong.forEach((i) => {
    let q = document.querySelectorAll(".question")[i];
    if (q) q.classList.add("wrong");
    if (progressItems[i]) {
      progressItems[i].classList.remove("progress-done");
      progressItems[i].classList.add("progress-wrong");
    }
  });
}

// ===== Grade Quiz (Trả về chi tiết userAnswers) =====
function gradeQuiz() {
  let correct = 0;
  let wrong = [];
  let userAnswers = {};
  const questionDOM = document.querySelectorAll(".question");

  questionDOM.forEach((qDiv, index) => {
    let radios = qDiv.querySelectorAll("input[type=radio]");
    let checkboxes = qDiv.querySelectorAll("input[type=checkbox]");
    let text = qDiv.querySelector("input[type=text]");
    let userAns = null;

    if (radios.length > 0) {
      let selected = qDiv.querySelector("input[type=radio]:checked");
      userAns = selected ? Number(selected.value) : null;
      if (!selected) wrong.push(index);
      else {
        let answer = JSON.parse(qDiv.dataset.answer || "0");
        if (Number(userAns) === Number(answer)) correct++;
        else wrong.push(index);
      }
    } else if (checkboxes.length > 0) {
      let answerData = qDiv.dataset.answer;
      let answer = [];
      try {
        let parsed = JSON.parse(answerData);
        answer = Array.isArray(parsed) ? parsed : [parsed];
      } catch (e) {
        answer = answerData ? answerData.split(",").map(Number) : [];
      }
      let checkedIndices = [];
      checkboxes.forEach((box, i) => {
        if (box.checked) checkedIndices.push(i);
      });
      userAns = checkedIndices;

      let ok = true;
      checkboxes.forEach((box, i) => {
        if (box.checked !== answer.includes(i)) ok = false;
      });
      if (ok) correct++;
      else wrong.push(index);
    } else if (text) {
      userAns = text.value.trim();
      if (!userAns) wrong.push(index);
      else {
        let answer = parseFloat(JSON.parse(qDiv.dataset.answer || "0"));
        let user = parseFloat(userAns.replace(",", ".").replace("%", ""));
        if (!isNaN(user) && !isNaN(answer) && Math.abs(user - answer) <= 0.5)
          correct++;
        else wrong.push(index);
      }
    }
    userAnswers[index] = userAns;
  });

  review(wrong);
  return { correct, wrong, total: questionDOM.length, userAnswers };
}

// ===== Lock Quiz =====
function lockQuiz() {
  document
    .querySelectorAll("#quiz input")
    .forEach((el) => (el.disabled = true));
  document
    .querySelectorAll(".question")
    .forEach((q) => q.classList.add("locked"));
  const submitBtn = document.getElementById("submit");
  if (submitBtn) submitBtn.style.display = "none";
}
