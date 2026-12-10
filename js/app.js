let isSubmitted = false;
let lastGradeResult = null;

document.addEventListener("DOMContentLoaded", () => {
  renderQuiz();
  const bubble = document.getElementById("progressBubble");
  const panel = document.getElementById("progressPanel");
  if (bubble) {
    bubble.onclick = () => {
      panel.style.display = panel.style.display === "block" ? "none" : "block";
    };
  }
});

// ===== WELCOME MODAL =====
document.addEventListener("DOMContentLoaded", () => {
  const welcomeModal = document.getElementById("welcomeModal");
  const acceptBtn = document.getElementById("acceptTerms");
  if (welcomeModal) welcomeModal.style.display = "flex";
  if (acceptBtn) {
    acceptBtn.onclick = () => {
      if (welcomeModal) welcomeModal.style.display = "none";
    };
  }
});

// ===== NỘP BÀI =====
const submitBtn = document.getElementById("submit");
const submitModal = document.getElementById("submitModal");
if (submitBtn)
  submitBtn.onclick = () => {
    if (!isSubmitted) submitModal.style.display = "flex";
  };

const cancelSubmitBtn = document.getElementById("cancelSubmit");
if (cancelSubmitBtn)
  cancelSubmitBtn.onclick = () => {
    submitModal.style.display = "none";
  };

const confirmSubmitBtn = document.getElementById("confirmSubmit");
if (confirmSubmitBtn) {
  confirmSubmitBtn.onclick = () => {
    submitModal.style.display = "none";
    if (isSubmitted) return;
    isSubmitted = true;

    lastGradeResult = gradeQuiz();
    lockQuiz();

    // Gọi hàm render màn hình phân tích
    renderAnalysis(lastGradeResult);
  };
}

// ===== RENDER ANALYSIS =====
function renderAnalysis(result) {
  const analysisSection = document.getElementById("analysisSection");
  if (!analysisSection) return;

  const total = result.total;
  const correct = result.correct;
  const wrongCount = result.wrong.length;
  const skipped = total - correct - wrongCount;
  const pct = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;

  let html = `
    <div class="analysis-container">
      <h2 style="text-align:center; margin-top:0;">📊 KẾT QUẢ BÀI KIỂM TRA</h2>
      <div class="summary-box">
        <div class="summary-item score">Điểm: ${correct}/${total}</div>
        <div class="summary-item">Tổng: ${total}</div>
        <div class="summary-item correct-text">Đúng: ${correct}</div>
        <div class="summary-item wrong-text">Sai: ${wrongCount}</div>
        <div class="summary-item skipped-text">Bỏ trống: ${skipped}</div>
        <div class="summary-item">Tỷ lệ: ${pct}%</div>
      </div>

      <div class="analysis-nav">
        <button onclick="filterAnalysis('all')">Tất cả</button>
        <button onclick="filterAnalysis('wrong')" class="btn-wrong">Chỉ câu sai</button>
        <button onclick="filterAnalysis('skipped')" class="btn-skipped">Chỉ bỏ trống</button>
      </div>

      <div id="analysisList"></div>

      <div class="analysis-actions">
        <!-- Nút này giờ sẽ reload trang giống F5 -->
        <button onclick="resetQuizState()" style="background:#6b7280">🔄 Làm bài mới (Reload)</button>
      </div>
    </div>
  `;
  analysisSection.innerHTML = html;
  analysisSection.style.display = "block";

  window.currentAnalysisResult = result;
  window.currentAnalysisFilter = "all";
  renderAnalysisList();

  setTimeout(() => {
    analysisSection.scrollIntoView({ behavior: "smooth" });
  }, 100);
}

function renderAnalysisList() {
  const list = document.getElementById("analysisList");
  if (!list) return;

  const result = window.currentAnalysisResult;
  const filter = window.currentAnalysisFilter;
  let html = "";
  const questionDOMs = document.querySelectorAll(".question");

  questionDOMs.forEach((qDiv, index) => {
    const isWrong = result.wrong.includes(index);
    const ans = result.userAnswers[index];

    let hasAnswer = false;
    if (ans !== null && ans !== undefined) {
      if (Array.isArray(ans) && ans.length > 0) hasAnswer = true;
      else if (typeof ans === "string" && ans.trim() !== "") hasAnswer = true;
      else if (typeof ans === "number") hasAnswer = true;
    }

    const status = !hasAnswer ? "skipped" : isWrong ? "wrong" : "correct";
    if (filter === "wrong" && status !== "wrong") return;
    if (filter === "skipped" && status !== "skipped") return;

    const mapIdx = qDiv.dataset.mapIndex;
    const qData = window.questionDataMap[mapIdx];
    const explanation =
      qDiv.dataset.explanation || "Câu hỏi này chưa có lời giải chi tiết.";
    const correctAnsVal = JSON.parse(qDiv.dataset.answer);

    let userAnsText = "Không trả lời";
    if (hasAnswer) {
      if (Array.isArray(ans))
        userAnsText = ans.map((i) => qData.options[i]).join(", ");
      else if (typeof ans === "number") userAnsText = qData.options[ans];
      else userAnsText = ans;
    }

    let correctAnsText = "";
    if (Array.isArray(correctAnsVal))
      correctAnsText = correctAnsVal.map((i) => qData.options[i]).join(", ");
    else if (typeof correctAnsVal === "number")
      correctAnsText = qData.options[correctAnsVal];
    else correctAnsText = correctAnsVal;

    const statusLabel =
      status === "correct" ? "ĐÚNG" : status === "wrong" ? "SAI" : "BỎ TRỐNG";

    html += `
      <div class="analysis-item status-${status}">
        <div class="analysis-header">
          <span class="analysis-q-num">Câu ${index + 1}</span>
          <span class="analysis-status">${statusLabel}</span>
        </div>
        <div class="analysis-q-text">${qData.q}</div>
        <div class="analysis-answer-block">
          <div><strong>Câu trả lời của bạn:</strong> <span class="${status === "correct" ? "text-green" : "text-red"}">${userAnsText}</span></div>
          ${status !== "correct" ? `<div><strong>Đáp án chính xác:</strong> <span class="text-green">${correctAnsText}</span></div>` : ""}
        </div>
        <div class="analysis-explanation">
          <strong>💡 GIẢI THÍCH & KIẾN THỨC CẦN NHỚ:</strong>
          <p>${explanation}</p>
        </div>
      </div>
    `;
  });

  if (html === "") {
    html = `<div class="analysis-empty">🎉 Không có câu hỏi nào thuộc bộ lọc này. Bạn làm rất tốt!</div>`;
  }
  list.innerHTML = html;
}

function filterAnalysis(type) {
  window.currentAnalysisFilter = type;
  renderAnalysisList();
}

// ===== RESET STATE (Giờ đây sẽ Reload trang giống F5) =====
function resetQuizState() {
  location.reload();
}

// ===== LÀM LẠI TOÀN BỘ (Nút ở footer) =====
const retryBtn = document.getElementById("retry");
const retryModal = document.getElementById("retryModal");
if (retryBtn)
  retryBtn.onclick = () => {
    retryModal.style.display = "flex";
  };

const cancelRetryBtn = document.getElementById("cancelRetry");
if (cancelRetryBtn)
  cancelRetryBtn.onclick = () => {
    retryModal.style.display = "none";
  };

const confirmRetryBtn = document.getElementById("confirmRetry");
if (confirmRetryBtn) {
  confirmRetryBtn.onclick = () => {
    retryModal.style.display = "none";
    location.reload(); // Cũng reload trang cho đồng bộ
  };
}

// ===== DARK MODE & IMAGE =====
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.onclick = () => {
    document.body.classList.toggle("dark");
    themeToggle.innerText = document.body.classList.contains("dark")
      ? "SÁNG"
      : "TỐI";
  };
}

function openImage(img) {
  const modal = document.getElementById("imgModal");
  const preview = document.getElementById("imgPreview");
  if (modal && preview) {
    preview.src = img.src;
    modal.style.display = "flex";
  }
}
function closeImage() {
  const modal = document.getElementById("imgModal");
  if (modal) modal.style.display = "none";
}
