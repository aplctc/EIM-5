const questions = [
  {
    text: "Q: যদি আমাদের দেয়ালে সকেট বসাতে হয়, তাহলে দেয়ালের কোণ থেকে কন্ডুইট পাস বসাতে হবে, তার জন্য আমরা কী ব্যবহার করব? ?",
    answers: ["A)  ৪৫ ডিগ্রি কনুই ", "B) বাজারে পাওয়া ৯০ ডিগ্রি নমনীয় কনুই ব্যবহার করুন ", "C) লটিউব বেন্ডার দিয়ে এটি বাঁকুন", "D) কোনটিই নয় ।"],
    correct: 0
  },
  {
    text: "Q: নীচের সরঞ্জামগুলি সংরক্ষণ করার সঠিক উপায় কী ?",
    answers: ["<img src=' img/01.jpeg'/>", "<img src=' img/02.jpeg'/>", "<img src=' img/03.jpeg'/>", "<img src=' img/04.jpeg'/>"],
    correct: 1
  },
  {
    text: "Q:  নিচের ছবিগুলো থেকে নমনীয় ধরণের কন্ডুইট বা পাইপ সনাক্ত করুন।",
    answers: ["<img src=' img/05.jpeg'/>", "<img src=' img/06.jpeg'/>", "<img src=' img/07.jpeg'/>", "<img src=' img/08.jpeg'/>"],
    correct: 2
  },
  {
    text: "Q: তারের রঙ কোডের ব্যবহার কেন ?",
    answers: ["A) সাজানোর জন্য  ", "B) সঠিক সংযোগ নিশ্চিত করতে  ", " C) রোধ কমাতে", "D) ওজন কমাতে  "],
    correct: 3
  },
  {
    text: "Q:  উচ্চ ভোল্টেজের জন্য তারে কোন ধরণের লগ ব্যবহার করা হবে ?",
    answers: ["A) আই  টাইপ লগ ", "B) মহিলা থার্মাল লগ ", "C) স্ক্রু দিয়ে লাগানো ", "D) রিং টাইপ লগ "],
    correct: 4
  },
  {
    text: "Q: নিচের ছবির সিঙ্গেল পোল ব্রেকার প্রতীক টি শনাক্ত করুন ?",
    answers: ["<img src=' img/18.jpeg'/>", "<img src=' img/20.jpeg'/>", "<img src=' img/17.jpeg'/>", "<img src=' img/19.jpeg'/>"],
    correct: 5
  },
  {
    text: "Q: ব্যক্তিগত সুরক্ষা সরঞ্জাম (PPE) ছাড়া কি কাজ করা যাবে ?",
    answers: [" হ্যাঁ", "না" ],
    correct: 6
  },
  {
    text: "Q: এই তারটি শেষ করার জন্য কোন ধরণের লগ ব্যবহার করা হয় ?",
    answers: ["<img src=' img/23.jpeg'/>", "<img src=' img/21.jpeg'/>", "<img src=' img/22.jpeg'/>", "<img src=' img/21.jpeg'/>"],
    correct: 7
  },
  {
    text: "Q:  নিচের ছবিগুলো থেকে থ্রি ফেজের জন্য ব্যবহৃত ইন্ডাস্ট্রিয়াল সকেট শনাক্ত করো ?",
    answers: ["<img src=' img/43.jpeg'/>", "<img src=' img/44.jpeg'/>", "<img src=' img/42.jpeg'/>", "<img src=' img/45.jpeg'/>"],
    correct: 8
  },
  {
    text: "Q: মেঝের উপরে ঘরে স্থাপিত সুইচের উচ্চতা কত?",
    answers: ["A) 30 ইঞ্চি ", "B) 40 ইঞ্চি ", "C) 48 ইঞ্চি ", "D) 60 ইঞ্চি "],
    correct: 9
  },
  {
    text: "Q: ফিউজে আগুন লাগে কেন ?",
    answers: ["A) অভ্যন্তরীণ ফিউজ তার পুরু ", "B) এর পুরুত্ব আগত তারের চেয়ে কম ", "C) ফিউজ তার খারাপ পরিবাহী ", "D)  উপরের সবকটি"],
    correct: 10
  },
  {
    text: "Q: কেন আমরা পাওয়ার কেবলগুলিতে ধারাবাহিকতা পরীক্ষার পরিবর্তে মেগার ব্যবহার করি ?",
    answers: ["A) এটি উচ্চ ভোল্টেজ উৎপন্নকারী উচ্চ পরিসরের প্রতিরোধ ক্ষমতার মিটার ", "B) ব্যবহার করা সহজ ", "C) তারের পাওয়ার রিডিং পরিমাপ করা ", "D)  উপরের সবকটি"],
    correct: 11
  },
  {
    text: "Q: কারেন্ট মাপার যন্ত্রের নাম কী ?",
    answers: ["<img src=' img/26.jpeg'/>", "<img src=' img/27.jpeg'/>", "<img src=' img/28.jpeg'/>", "<img src=' img/29.jpeg'/>"],
    correct: 12
  },
  {
    text: "Q: নিচের কোনটি ভাল কন্ডাক্টর ?",
    answers: ["A) কাঠ ", "B) কপার", "C) কাচ", "D) রাবার "],
    correct: 13
  },
  {
    text: "Q: '  নিচের ছবিগুলো থেকে সিঙ্গেল ফেজের জন্য ব্যবহৃত ইন্ডাস্ট্রিয়াল সকেট শনাক্ত করুন ? ",
    answers: ["<img src=' img/43.jpeg'/>", "<img src=' img/44.jpeg'/>", "<img src=' img/42.jpeg'/>", "<img src=' img/45.jpeg'/>"],
    correct: 14
  },
];

let currentQuestion = 0;
const answersStorage = Array(questions.length).fill(null);

const questionText = document.getElementById('questionText');
const answerBox = document.getElementById('answerBox');
const progressBar = document.getElementById('progressBar');
const timerDisplay = document.getElementById('timer');
const questionNav = document.getElementById('questionNav');

function renderQuestion(index) {
  const q = questions[index];
  questionText.innerHTML = q.text;
  answerBox.innerHTML = '';
  q.answers.forEach((ans, i) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.innerHTML = ans;
    if (answersStorage[index] === i) {
      div.classList.add('selected');
    }
    div.onclick = () => {
      answersStorage[index] = i;
      updateSidebar(index);
      renderQuestion(index);
    };
    answerBox.appendChild(div);
  });
  progressBar.style.width = ((index + 1) / questions.length * 100) + '%';
  updateSidebar(index, true);
}

function updateSidebar(activeIndex, markActive = false) {
  Array.from(questionNav.children).forEach((btn, i) => {
    btn.classList.remove('active', 'answered');
    if (answersStorage[i] !== null) {
      btn.classList.add('answered');
    }
    if (markActive && i === activeIndex) {
      btn.classList.add('active');
    }
  });
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion(currentQuestion);
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion(currentQuestion);
  }
}

document.getElementById('nextButton').onclick = nextQuestion;
document.getElementById('backButton').onclick = prevQuestion;

for (let i = 0; i < questions.length; i++) {
  const btn = document.createElement('button');
  btn.textContent = (i + 1).toString().padStart(2, '0');
  btn.onclick = () => {
    currentQuestion = i;
    renderQuestion(i);
  };
  questionNav.appendChild(btn);
}

// Timer
let totalTime = 600;
function startTimer() {
  const interval = setInterval(() => {
    if (totalTime <= 0) {
      clearInterval(interval);
      alert("Time's up!");
    } else {
      totalTime--;
      const minutes = String(Math.floor(totalTime / 60)).padStart(2, '0');
      const seconds = String(totalTime % 60).padStart(2, '0');
      timerDisplay.textContent = `Time: ${minutes}:${seconds}`;
    }
  }, 1000);
}

renderQuestion(currentQuestion);
startTimer();
