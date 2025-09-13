const correctAnswers = {
    q1: "b",
    q2: "b",
    q3: "Cascading Style Sheet",
    q4: "<b>",
    q5: "b"
  };

  let timer = 300; // 5 minutes in seconds

  const timerElement = document.getElementById("timer");

  function updateTimer() {
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    timerElement.textContent = `Time Left: ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    if (timer > 0) {
      timer--;
      setTimeout(updateTimer, 1000);
    } else {
      alert("⏰ Time's up! Submitting your exam.");
      submitExam();
    }
  }

  updateTimer(); // Start timer

  function submitExam() {
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    // Check MCQs
    for (let i = 1; i <= 5; i++) {
      const options = document.getElementsByName(`q${i}`);
      let answered = false;
      let selectedValue = "";

      for (let opt of options) {
        if (opt.checked) {
          answered = true;
          selectedValue = opt.parentElement.textContent.trim().charAt(0).toLowerCase();
          break;
        }
      }

      if (i === 3 || i === 4) {
        // These are short-answer questions
        const input = document.querySelectorAll(".short-answer")[i - 3];
        const userInput = input.value.trim().toLowerCase();
        if (!userInput) {
          blank++;
        } else if (userInput === correctAnswers[`q${i}`].toLowerCase()) {
          correct++;
        } else {
          wrong++;
        }
      } else {
        // MCQ
        if (!answered) {
          blank++;
        } else if (selectedValue === correctAnswers[`q${i}`]) {
          correct++;
        } else {
          wrong++;
        }
      }
    }

    const total = correct + wrong + blank;
    const marks = Math.round((correct / 5) * 20); // Out of 20

    document.getElementById("result").innerHTML = `
      <h2>📊 Exam Summary</h2>
      <p>✅ Correct Answers: <strong>${correct}</strong></p>
      <p>❌ Wrong Answers: <strong>${wrong}</strong></p>
      <p>⏳ Blank/Unanswered: <strong>${blank}</strong></p>
      <p>🎯 Total Marks: <strong>${marks}/20</strong></p>
    `;
  }