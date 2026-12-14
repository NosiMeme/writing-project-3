
const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");

if (quizForm && quizResult) {
  quizForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const selected = document.querySelector('input[name="answer"]:checked');

    if (!selected) {
      quizResult.textContent = "Choose an answer first.";
      return;
    }

    const answer = selected.value;

    if (answer === "1") {
      quizResult.textContent =
        "You already have a helpful habit! Keep breaking assignments into smaller steps and giving yourself time to review.";
    } else if (answer === "2") {
      quizResult.textContent =
        "Distractions may be getting in your way. Try a short study session with your phone put away.";
    } else {
      quizResult.textContent =
        "You might be waiting until pressure builds. Try starting with just one small part of your next assignment.";
    }
  });
}

const planButton = document.getElementById("planButton");
const planResult = document.getElementById("planResult");

if (planButton && planResult) {
  planButton.addEventListener("click", function () {
    const task = document.getElementById("task").value.trim();
    const firstStep = document.getElementById("firstStep").value.trim();

    if (!task || !firstStep) {
      planResult.textContent =
        "Please fill in both boxes to make your plan.";
      return;
    }

    planResult.textContent =
      "Your plan: Work on '" + task + "' by starting with: " +
      firstStep + ". You can do this one step at a time!";
  });
}
