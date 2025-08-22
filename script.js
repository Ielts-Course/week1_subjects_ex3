const leftColumn = document.getElementById("left-column");
const rightColumn = document.getElementById("right-column");
const feedback = document.getElementById("feedback");
const submitBtn = document.getElementById("submit-btn");
const scoreReport = document.getElementById("score-report");

const sentencePairs = [
  { left: "Math is challenging.", leftTranslation: "数学有挑战性的", right: "It takes me a long time to solve the equations." },
  { left: "Literature is fascinating.", leftTranslation: "文学", right: "I always want to read more." },
  { left: "History is thought-provoking.", leftTranslation: "历史发人深省的", right: "It makes me think about the past." },
  { left: "Business is competitive.", leftTranslation: "商业竞争激烈的", right: "Many people want to be the best." },
  { left: "Art is inspiring.", leftTranslation: "艺术鼓舞人心的", right: "It makes me want to create something." },
  { left: "Chemistry is complicated.", leftTranslation: "化学复杂的", right: "There are many chemical elements to remember." },
  { left: "Physics is logical.", leftTranslation: "物理合乎逻辑的", right: "The answers follow clear rules." },
  { left: "Physical education is energetic.", leftTranslation: "体育充满活力的", right: "We move a lot in class." },
  { left: "Graduate study is serious.", leftTranslation: "研究生严肃的", right: "You must work very hard." },
  { left: "Undergraduate life is exciting.", leftTranslation: "本科生令人兴奋的", right: "There are many new things to try." },
  { left: "Geography is easy.", leftTranslation: "地理容易的", right: "I can remember the country names." },
  { left: "Literature is boring.", leftTranslation: "文学无聊的", right: "I don’t enjoy reading long books." },
  { left: "Math is useful.", leftTranslation: "数学有用的", right: "I can use it to plan my budget." },
  { left: "Undergraduate study is fun.", leftTranslation: "本科生有趣的", right: "I can join many clubs." },
  { left: "Physical education is tiring.", leftTranslation: "体育累人的", right: "I need to rest after class." },
  { left: "Math is confusing.", leftTranslation: "数学令人困惑的", right: "I don’t understand some of the problems." },
  { left: "History is interesting.", leftTranslation: "历史有趣的", right: "I love hearing the stories about our country’s past." },
  { left: "Literature is inspiring.", leftTranslation: "文学鼓舞人心的", right: "It makes me want to write." },
  { left: "Physics is challenging.", leftTranslation: "物理有挑战性的", right: "Some ideas are hard to understand." },
  { left: "An exchange program is fascinating.", leftTranslation: "交换迷人的", right: "I can see how people live in other countries." },
  { left: "Graphic design is practical.", leftTranslation: "平面设计实用的", right: "I can use it to make posters." },
  { left: "Graduate research is complex.", leftTranslation: "研究生复杂的", right: "The work has many small parts." },
  { left: "Business is innovative.", leftTranslation: "商业创新的", right: "People come up with new product ideas to sell." },
  { left: "Biology is motivating.", leftTranslation: "生物激励人的", right: "It makes me want to protect animals." }
];
let selectedPairs = [];

let selectedLeft = null;
let selectedRight = null;
let userMatches = [];

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function renderSentences() {
  selectedPairs = shuffle([...sentencePairs]).slice(0, 5);

  const leftItems = shuffle([...selectedPairs]);
  const rightItems = shuffle([...selectedPairs]);

  leftItems.forEach((pair, index) => {
    const div = document.createElement("div");
    div.className = "sentence";
    div.textContent = pair.left;
    div.dataset.index = index;
    div.dataset.side = "left";
    div.dataset.translation = pair.leftTranslation;
    
    leftColumn.appendChild(div);
  });

  rightItems.forEach((pair, index) => {
    const div = document.createElement("div");
    div.className = "sentence";
    div.textContent = pair.right;
    div.dataset.index = index;
    div.dataset.side = "right";
    rightColumn.appendChild(div);
  });
}

function clearSelections() {
  document.querySelectorAll(".sentence").forEach(el => el.classList.remove("selected"));
  selectedLeft = null;
  selectedRight = null;
}

function handleSelection(e) {
  const el = e.target;
  if (!el.classList.contains("sentence")) return;

  const side = el.dataset.side;

  if (side === "left") {
    if (selectedLeft === el) {
      selectedLeft = null;
      el.classList.remove("selected");
    } else {
      if (selectedLeft) selectedLeft.classList.remove("selected");
      selectedLeft = el;
      el.classList.add("selected");
    }
  } else {
    if (selectedRight === el) {
      selectedRight = null;
      el.classList.remove("selected");
    } else {
      if (selectedRight) selectedRight.classList.remove("selected");
      selectedRight = el;
      el.classList.add("selected");
    }
  }

  if (selectedLeft && selectedRight) {
    userMatches.push({
      left: selectedLeft.textContent,
      right: selectedRight.textContent,
      leftEl: selectedLeft,
      rightEl: selectedRight
    });

    selectedLeft.classList.add("matched");
    selectedRight.classList.add("matched");

    selectedLeft.classList.remove("selected");
    selectedRight.classList.remove("selected");

    selectedLeft.removeEventListener("click", handleSelection);
    selectedRight.removeEventListener("click", handleSelection);

    selectedLeft = null;
    selectedRight = null;
  }
}


function evaluateMatches() {
  // Build map of the user's choices: left -> chosen right
  const chosenByLeft = {};
  if (Array.isArray(userMatches)) {
    userMatches.forEach(m => { chosenByLeft[m.left] = m.right; });
  }

  // Per-pair visual feedback and scoring
  let correct = 0;
  if (Array.isArray(userMatches)) {
    userMatches.forEach(m => {
      const isCorrect = selectedPairs.some(p => p.left === m.left && p.right === m.right);
      if (m.leftEl) m.leftEl.classList.remove('matched');
      if (m.rightEl) m.rightEl.classList.remove('matched');
      if (isCorrect) {
        correct++;
        if (m.leftEl) m.leftEl.style.backgroundColor = "#c8e6c9";
        if (m.rightEl) m.rightEl.style.backgroundColor = "#c8e6c9";
      } else {
        if (m.leftEl) m.leftEl.style.backgroundColor = "#ffcdd2";
        if (m.rightEl) m.rightEl.style.backgroundColor = "#ffcdd2";
      }
    });
  }

  // Build correct answers for missed items
  const missed = [];
  if (Array.isArray(selectedPairs)) {
    selectedPairs.forEach(pair => {
      const chosen = chosenByLeft[pair.left];
      if (chosen !== pair.right) {
        missed.push(`正确配对：${pair.left} —— ${pair.right}`);
      }
    });
  }

  // Render detailed feedback
  const rightBox = document.getElementById('right-answers');
  if (rightBox) {
    rightBox.innerHTML = missed.length ? missed.map(s => `<div>• ${s}</div>`).join('') : '<div>全部正确！做得好！</div>';
  }

  // Score line
  const total = Array.isArray(selectedPairs) ? selectedPairs.length : 0;
  const percent = total ? Math.round((correct / total) * 100) : 0;
  if (typeof scoreReport !== 'undefined' && scoreReport) {
    scoreReport.textContent = `${correct}/${total} ~ ${percent}%`;
  }
}


submitBtn.addEventListener("click", () => {
  evaluateMatches();
  submitBtn.disabled = true;
});

document.addEventListener("click", handleSelection);
renderSentences();


// SINGLE SUBMIT HOOK
(function(){
  const submitBtn = document.getElementById('submit-btn') || window.submitBtn;
  if (!submitBtn) return;
  submitBtn.addEventListener('click', () => {
    evaluateMatches();
    submitBtn.disabled = true;
  }, { once: true });
})();
