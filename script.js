const questions = [
  { text: "Q: সরঞ্জাম বা অবকাঠামো চলমান উন্নতি ইঞ্জিনিয়ারিং নিয়ন্ত্রণ ব্যবহার অংশ যা ট্রান্সমিশন লাইন ঝুঁকি কমাতে সহায়ক।", answers: ["A) সত্য", "B) মিথ্যা"] },

  { text: "Q: নিচের প্রদর্শিতা চিত্রটি কি উপস্থাপনা করেছে?" ,image: " img/img 2.jpg", answers: ["A) স্ক্রু ড্রাইভার", "B) ওয়্যার স্টিপার", "C) ইনসুলেশন পরীক্ষক", "D) কাটিং প্লায়ার্স"] },

  { text: "Q: একটি বিতরণ সাবস্টেশনে, পোলের সঠিকভাবে সামঞ্জস্য না করার পরিণতি কী?", answers: ["A) বৈদ্যুতিক বিপদ", "B) পরিষেবাতে বিঘ্ন", "C) ইনস্টলেশন প্রক্রিয়া হ্রাস", "D) উপরের সবগুলো"] },

  { text: "Q: তারা টানার সময় তারের ক্ষতির ঝুঁকি কীভাবে কমানো যেতে পারে?", answers: ["A) কনডুইটের বাঁক সংখ্যা কমিয়ে", "B) সর্বনিম্ন টানার শক্তি ব্যবহার করে", "C) উচ্চ গেজের টানায় দড়ি ব্যবহার করে", "D) মধ্যবর্তী টানার স্টেশন ব্যবহার করে"] },

  { text: "Q: যখন পাথরে এলাকায় বৈদ্যুতিক লাইন বিছানা হয় কেন ছেনি পাথরের মত কঠিন উপকরণের মধ্য দিয়ে কাটার জন্য সবচেয়ে ভালো কাজ করে?", answers: ["A) কেপ ছেনি", "B) কাঠের ছেনি", "C) মেশনারি ছেনি", "D) ইটের ছেনি"] },

  { text: "Q: নিচে প্রদর্শিত চিত্রটি কী উপস্থাপন করে?", image: " img/img 1.jpg", answers: ["A) অ-স্থির কর্ম এলাকা", "B) বৈদ্যুতিক স্থল", "C) নিরাপত্তা স্থল", "D) বৈদ্যুতিক আউটলেট"] },

  { text: "Q: কেন বিদ্যুৎ লাইন স্থাপন বা ইনস্টল করার সময় সতর্কীকরণ সাইন বোর্ড স্থাপন করা গুরুত্বপূর্ণ?", answers: ["A) নিকটবর্তী আকর্ষণীয় স্থানগুলির বিবরণ প্রদান করা", "B) কাজের সাইটটি চাক্ষুষভাবে উন্নত করা", "C) অপ্রযুক্তিগত পথচারীদের সতর্ক করা গুরুত্বপূর্ণ নিরাপত্তা তথ্য এবং সতর্কতা জানানো", "D) নেভিগেশনের জন্য ল্যান্ডমার্ক হিসাবে কাজ করা"] },

  { text: "Q: নিম্নলিখিত ইনসুলেটরগুলির মধ্যে কোনটিতে, সম্পূর্ণ স্ট্রিং প্রতিস্থাপন না করেই ইনসুলেটর স্ট্রিংয়ের ডিঙ্কগুলি প্রতিস্থাপন করা সহজ?", answers: ["A) শেকল টাইপ", "B) সাসপেনশন টাইপ", "C) পিন টাইপ", "D) স্ট্রেন টাইপ"] },

  { text: "Q: নিম্নলিখিত কোনটি স্লিপ ট্রিপ এবং পতন ঝুঁকি প্রতিরোধ পদ্ধতি নয়?", answers: ["A) ছেঁড়া কার্পেট বা আলগা টাইলস", "B) স্লিপ-প্রতিরোধী বুট", "C) সতর্কীকরণ চিহ্ন", "D) অ্যান্টি-কিউ এবং অ্যান্টি স্লিপ মেঝে"] },

  { text: "Q: ইন্টারান্টার (GFCI) কাজের স্থানে বৈদ্যুতিক বিপদ থেকে সুরক্ষা হিসেবে কীভাবে কাজ করে?", answers: ["A) গ্রাউন্ড ফন্টের ক্ষেত্রে বৈদ্যুতিক শক্তি বন্ধ করে", "B) ১/৪০ সেকেন্ডের মধ্যে কার্যকর হয়", "C) যন্ত্রপাতিতে যাওয়া এবং ফেরত আসা বর্তমানের পরিমাণ তুলন করে", "D) উপরের সবগুলো"] },

  { text: "Q: লোডবিহীন অবস্থায় একটি ট্রান্সমিশন লাইনে কী সম্ভাব্য পরিণতি বা সমস্যা দেখা দিতে পারে?", answers: ["A) গ্রাহক প্রান্তের ভোল্টেজ অপরিবর্তিত থাকবে", "B) প্রেরণ প্রান্তের ভোল্টেজ নেতিবাচক হয়ে যাবে", "C) প্রেরণ প্রান্তের ভোল্টেজ গ্রাহক প্রান্তের ভোল্টেজের চেয়ে কম হবে", "D) প্রেরণ এবং গ্রাহক প্রান্তের ভোল্টেজ সমান হবে"] },

  { text: "Q: সার্কিটে এসি এবং ডিসি কারেন্ট পরিমাপের জন্য উপযুক্ত যন্ত্রটি কী?", answers: ["A) ভোল্টমিটার", "B) মাল্টিমিটার", "C) রেজিস্টার", "D) উপরের কোনোটাই নয়"] },

  { text: "Q: একটি অভ্যন্তরীণ ব্যাটারি বৈদ্যুতিক মিটারকে বিদ্যুৎ ছাড়াই চলমান এবং পরিচালনা করতে দেয়।", answers: ["A) সত্য", "B) মিথ্যা"] },

  { text: "Q: ট্রান্সমিশন লাইনে নিরাপত্তা নিশ্চিত করতে গ্রাউন্ডিং বা আর্থিংয়ের ব্যবহার করা হয়।", answers: ["A) সত্য", "B) মিথ্যা"] },

  { text: "Q: একটি বিতরণ সাবস্টেশনে পোলের সঠিকভাবে সামঞ্জস্য না করার পরিণতি কী?", answers: ["A) বৈদ্যুতিক বিপদ", "B) পরিষেবাতে বিঘ্ন", "C) ইনস্টলেশন প্রক্রিয়া হ্রাস", "D) উপরের সবগুলো"] }
];

let currentQuestion = 0;
const answersStorage = Array(questions.length).fill(null);
const questionText = document.getElementById('questionText');
const questionImage = document.getElementById('questionImage');
const answerBox = document.getElementById('answerBox');
const progressBar = document.getElementById('progressBar');
const questionNav = document.getElementById('questionNav');

function renderQuestion(index) {
  const q = questions[index];
  questionText.textContent = q.text;
  questionImage.style.display = q.image ? 'block' : 'none';
  questionImage.src = q.image || '';
  answerBox.innerHTML = '';

  q.answers.forEach((ans, i) => {
    const div = document.createElement('div');
    div.className = 'option';
    if (answersStorage[index] === i) div.classList.add('selected');
    div.onclick = () => {
      answersStorage[index] = i;
      updateNavStatus();
      renderQuestion(index);
    };
    div.textContent = ans;
    answerBox.appendChild(div);
  });

  progressBar.style.width = ((index + 1) / questions.length * 100) + '%';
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

function updateNavStatus() {
  [...questionNav.children].forEach((btn, idx) => {
    btn.classList.remove('active', 'answered');
    if (idx === currentQuestion) btn.classList.add('active');
    if (answersStorage[idx] !== null) btn.classList.add('answered');
  });
}

questions.forEach((_, i) => {
  const btn = document.createElement('button');
  btn.textContent = (i + 1).toString().padStart(2, '0');
  btn.onclick = () => {
    currentQuestion = i;
    renderQuestion(i);
    updateNavStatus();
  };
  questionNav.appendChild(btn);
});

let totalTime = 600;
const timerDisplay = document.getElementById('timer');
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
updateNavStatus();
startTimer();
