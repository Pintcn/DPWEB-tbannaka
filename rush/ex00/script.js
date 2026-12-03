const questions = [
   const questions = [
    { image: "images/polcasan.jpg", cropOrigin: "30% 25%", zoom: 2.8, options: ["POLCASAN (โพก้าซัง)", "BABII (เบบี๋)", "PERMPOON (เพิ่มพูน)", "JAIDEE (ใจดี)"], answer: 0, parent: "เต - นิว" },
    { image: "images/permpoon.jpg", cropOrigin: "70% 30%", zoom: 2.8, options: ["TOMAFOX (โทมะฟอกซ์)", "PERMPOON (เพิ่มพูน)", "AVOCEAN (อะโวเชี่ยน)", "JUMMO (จัมโม่)"], answer: 1, parent: "ปอนด์ - ภูวินทร์" },
    { image: "images/babii.jpg", cropOrigin: "50% 75%", zoom: 2.6, options: ["KING MAN (คิงแมน)", "SAMRUAY (สำรวย)", "BABII (เบบี๋)", "DOMIIA (โดเมียร์)"], answer: 2, parent: "ออฟ - กัน" },
    { image: "images/tomafox.jpg", cropOrigin: "25% 65%", zoom: 3.0, options: ["JAIDEE (ใจดี)", "YUZU MUMU (ยูซุ มูมู)", "WESLEY (เวสลีย์)", "TOMAFOX (โทมะฟอกซ์)"], answer: 3, parent: "ฟอส - บุ๊ค" },
    { image: "images/jaidee.jpg", cropOrigin: "60% 20%", zoom: 2.7, options: ["JAIDEE (ใจดี)", "LOOK KHUNNOO (ลูกคุณหนู)", "CERI (เซรี่)", "MOMO (โมโม่)"], answer: 0, parent: "จุง - ดัง" },
    { image: "images/muvmuv.jpg", cropOrigin: "35% 35%", zoom: 2.8, options: ["LUNAR (ลูน่า)", "MUVMUV (เมิฟเมิฟ)", "ANY (เอนี่)", "PAODY (เปาดี้)"], answer: 1, parent: "มิ้ลค์ - เลิฟ" },
    { image: "images/lunar.jpg", cropOrigin: "65% 70%", zoom: 2.9, options: ["ANY (เอนี่)", "MUVMUV (เมิฟเมิฟ)", "LUNAR (ลูน่า)", "GUINZLY (กวินซ์ลี่)"], answer: 2, parent: "น้ำตาล - ฟิล์ม" },
    { image: "images/any.jpg", cropOrigin: "50% 25%", zoom: 2.7, options: ["LUNAR (ลูน่า)", "CERI (เซรี่)", "NONG NOOONG (น้องนุ่ง)", "ANY (เอนี่)"], answer: 3, parent: "เอมี่ - บอนนี่" },
    { image: "images/avocean.jpg", cropOrigin: "20% 50%", zoom: 2.8, options: ["AVOCEAN (อะโวเชี่ยน)", "MR. SATURNWORLD", "METAA (เมต้า)", "LYKYOU (ไลก์ยู)"], answer: 0, parent: "จิมมี่ - ซี" },
    { image: "images/yuzumumu.jpg", cropOrigin: "75% 65%", zoom: 3.0, options: ["POLCASAN (โพก้าซัง)", "YUZU MUMU (ยูซุ มูมู)", "JUMMO (จัมโม่)", "SAMRUAY (สำรวย)"], answer: 1, parent: "เฟิร์ส - ข้าวตัง" },
    { image: "images/lookkhunnoo.jpg", cropOrigin: "40% 20%", zoom: 2.7, options: ["KING MAN (คิงแมน)", "NILKNHAKE (นิลค์เนค)", "LOOK KHUNNOO (ลูกคุณหนู)", "WESLEY (เวสลีย์)"], answer: 2, parent: "เจมีไนน์ - โฟร์ท" },
    { image: "images/domiia.jpg", cropOrigin: "60% 75%", zoom: 2.8, options: ["MOMO (โมโม่)", "BABII (เบบี๋)", "PAODY (เปาดี้)", "DOMIIA (โดเมียร์)"], answer: 3, parent: "เพิร์ธ - แซนต้า" },
    { image: "images/jummo.jpg", cropOrigin: "30% 70%", zoom: 2.9, options: ["JUMMO (จัมโม่)", "PERMPOON (เพิ่มพูน)", "TOMAFOX (โทมะฟอกซ์)", "GUINZLY (กวินซ์ลี่)"], answer: 0, parent: "จูเนียร์ - มาร์ค" },
    { image: "images/wesley.jpg", cropOrigin: "50% 30%", zoom: 2.7, options: ["LYKYOU (ไลก์ยู)", "WESLEY (เวสลีย์)", "CERI (เซรี่)", "METAA (เมต้า)"], answer: 1, parent: "วิลเลี่ยม - เอส" },
    { image: "images/kingman.jpg", cropOrigin: "70% 25%", zoom: 2.8, options: ["MR. SATURNWORLD", "JAIDEE (ใจดี)", "KING MAN (คิงแมน)", "AVOCEAN (อะโวเชี่ยน)"], answer: 2, parent: "คริส - สิงโต" },
    { image: "images/saturnworld.jpg", cropOrigin: "25% 30%", zoom: 2.6, options: ["NONG NOOONG (น้องนุ่ง)", "SAMRUAY (สำรวย)", "NILKNHAKE (นิลค์เนค)", "MR. SATURNWORLD"], answer: 3, parent: "เอิร์ท - มิกซ์" },
    { image: "images/samruay.jpg", cropOrigin: "65% 60%", zoom: 2.8, options: ["SAMRUAY (สำรวย)", "POLCASAN (โพก้าซัง)", "YUZU MUMU (ยูซุ มูมู)", "DOMIIA (โดเมียร์)"], answer: 0, parent: "วินนี่ - สตางค์" },
    { image: "images/nongnooong.jpg", cropOrigin: "45% 75%", zoom: 2.9, options: ["MUVMUV (เมิฟเมิฟ)", "NONG NOOONG (น้องนุ่ง)", "PAODY (เปาดี้)", "MOMO (โมโม่)"], answer: 1, parent: "ซี - คีน" },
    { image: "images/paody.jpg", cropOrigin: "35% 25%", zoom: 2.7, options: ["BABII (เบบี๋)", "ANY (เอนี่)", "PAODY (เปาดี้)", "LUNAR (ลูน่า)"], answer: 2, parent: "บุ๋น - เปรม" },
    { image: "images/guinzly.jpg", cropOrigin: "60% 35%", zoom: 2.8, options: ["WESLEY (เวสลีย์)", "CERI (เซรี่)", "LOOK KHUNNOO (ลูกคุณหนู)", "GUINZLY (กวินซ์ลี่)"], answer: 3, parent: "จอส - กวิน" }
];
let currentQuestionIndex = 0;
let score = 0;

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("quiz-box")) {
        loadQuestion();
    }
});

function loadQuestion() {
    const q = questions[currentQuestionIndex];
    document.getElementById("question-counter").textContent = `ข้อที่ ${currentQuestionIndex + 1} / ${questions.length}`;
    document.getElementById("progress-bar").style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    const mascotImg = document.getElementById("mascot-img");
    mascotImg.src = q.image;
    mascotImg.style.transformOrigin = q.cropOrigin;
    mascotImg.style.transform = `scale(${q.zoom})`;

    document.getElementById("zoom-hint").style.display = "block";
    document.getElementById("feedback-box").classList.add("hidden");

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    q.options.forEach((optionText, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = optionText;
        btn.onclick = () => checkAnswer(index, btn);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, selectedBtn) {
    const q = questions[currentQuestionIndex];
    const allButtons = document.querySelectorAll(".option-btn");
    allButtons.forEach(btn => btn.disabled = true);

    document.getElementById("mascot-img").style.transform = "scale(1)";
    document.getElementById("zoom-hint").style.display = "none";

    const feedbackText = document.getElementById("feedback-text");
    if (selectedIndex === q.answer) {
        score++;
        document.getElementById("score-live").textContent = `คะแนน: ${score}`;
        selectedBtn.classList.add("correct");
        feedbackText.innerHTML = `🎉 ถูกต้อง! น้องคือ <b>${q.options[q.answer]}</b> (ลูกของ ${q.parent})`;
        feedbackText.style.color = "#00b894";
    } else {
        selectedBtn.classList.add("wrong");
        allButtons[q.answer].classList.add("correct");
        feedbackText.innerHTML = `😅 ผิดจ้า! เฉลยคือ <b>${q.options[q.answer]}</b> (ลูกของ ${q.parent})`;
        feedbackText.style.color = "#d63031";
    }

    document.getElementById("next-btn").textContent = (currentQuestionIndex === questions.length - 1) ? "ดูผลลัพธ์ของฉัน 🏆" : "ข้อถัดไป ➡️";
    document.getElementById("feedback-box").classList.remove("hidden");
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-box").classList.add("hidden");
    document.getElementById("result-box").classList.remove("hidden");

    const percentage = Math.round((score / questions.length) * 100);
    document.getElementById("final-percent").textContent = `${percentage}%`;
    document.getElementById("final-score-text").textContent = `ได้ ${score} / ${questions.length} คะแนน`;

    const resultEmoji = document.getElementById("result-emoji");
    const rankTitle = document.getElementById("rank-title");
    const rankDesc = document.getElementById("rank-desc");

    if (percentage === 100) {
        resultEmoji.textContent = "👑";
        rankTitle.textContent = "แฟนพันธุ์แท้ตัวแม่แห่งตึกเจ็ม! (100%)";
        rankDesc.textContent = "สุดยอด! จำลูกๆ ได้ครบทุกตัวแม้เห็นแค่เสี้ยวเดียว คุณคืออุนย่าอุนยายดีเด่นประจำ GMMTV!";
    } else if (percentage >= 80) {
        resultEmoji.textContent = "🏆";
        rankTitle.textContent = `แฟนพันธุ์แท้ตัวตึง! (${percentage}%)`;
        rankDesc.textContent = "เก่งมาก! แค่เห็นหู เห็นตา เห็นพุงก็ทายถูกเกือบหมด ขาดอีกนิดเดียวก็เก็บครบทั้งตึกแล้ว!";
    } else if (percentage >= 50) {
        resultEmoji.textContent = "🌟";
        rankTitle.textContent = `ชาวตึกเจ็มสายซัพพอร์ต (${percentage}%)`;
        rankDesc.textContent = "ไม่ธรรมดาเลยนะ! รู้จักน้องๆ หลายตัวเลย ลองเล่นอีกรอบเพื่อเก็บให้ครบนะ!";
    } else {
        resultEmoji.textContent = "🐣";
        rankTitle.textContent = `มือใหม่หัดเลี้ยงหลาน (${percentage}%)`;
        rankDesc.textContent = "ไม่เป็นไรนะ! กดทำใหม่อีกครั้งเพื่อจำหน้าน้องๆ อีกรอบได้เลย";
    }
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById("score-live").textContent = "คะแนน: 0";
    document.getElementById("result-box").classList.add("hidden");
    document.getElementById("quiz-box").classList.remove("hidden");
    loadQuestion();
}
