// JavaScript for the interactive quiz and Canvas diagram.

// Store the correct answers in an array.
var correctAnswers = ["edge", "latency", "edge"];

// Find the quiz form and result area in the HTML document.
var quizForm = document.querySelector("#quiz-form");
var quizResult = document.querySelector("#quiz-result");
var lastQuizScore = null;

// Listen for the form submission.
quizForm.addEventListener("submit", function (event) {
  // Stop the browser from reloading the page.
  event.preventDefault();

  var score = 0;
  var numberOfQuestions = correctAnswers.length;

  // Make sure all three questions have been answered
  if (
    !document.querySelector('input[name="q1"]:checked') ||
    !document.querySelector('input[name="q2"]:checked') ||
    !document.querySelector('input[name="q3"]:checked')
  ) {
    alert(window.siteTranslate ? window.siteTranslate("Please answer all three questions before checking your score.") : "Please answer all three questions before checking your score.");
    return;
  }

  // Check each question using a for loop.
  for (var i = 1; i <= numberOfQuestions; i++) {
    var questionName = "q" + i;

    var selectedAnswer = document.querySelector(
      'input[name="' + questionName + '"]:checked',
    );

    // Only compare an answer if an option was selected.
    if (selectedAnswer !== null) {
      if (selectedAnswer.value === correctAnswers[i - 1]) {
        score = score + 1;
      }
    }
  }

  // Save and display the score in the currently selected language.
  lastQuizScore = score;
  displayQuizResult(lastQuizScore);
});

// Display the score using the current language.
function displayQuizResult(score) {
  var numberOfQuestions = correctAnswers.length;
  var resultMessage;

  if (score === numberOfQuestions) {
    resultMessage = "Excellent! You scored {score} out of {total}.";
  } else if (score > 0) {
    resultMessage = "You scored {score} out of {total}. Review the pages and try again.";
  } else {
    resultMessage = "You scored 0 out of {total}. Try the quiz again after reviewing the website.";
  }

  var translatedResult = window.siteTranslate
    ? window.siteTranslate(resultMessage)
    : resultMessage;

  quizResult.textContent = translatedResult
    .replace("{score}", score)
    .replace("{total}", numberOfQuestions);
}

// Clear the score message when the reset button is used.
quizForm.addEventListener("reset", function () {
  lastQuizScore = null;
  quizResult.textContent = window.siteTranslate
    ? window.siteTranslate("Your score will appear here.")
    : "Your score will appear here.";
});

// Draw a process diagram using the HTML Canvas 2D drawing tools.

function drawEdgeDiagram() {
  var canvas = document.querySelector("#edge-canvas");

  // Check that the Canvas element exists.
  if (canvas === null || !canvas.getContext) {
    return;
  }

  var context = canvas.getContext("2d");
  var isDark = document.documentElement.dataset.theme === "dark";

  // Use a dark palette when the site theme is dark.
  var colors = isDark
    ? {
        outline: "#55d6d0",
        devices: "#25434b",
        edge: "#263e58",
        cloud: "#3b3454",
        text: "#f0f5fb",
        arrows: "#aab9ca",
        note: "#aab9ca"
      }
    : {
        outline: "#087e8b",
        devices: "#e4f5f3",
        edge: "#dceafb",
        cloud: "#f1e9ff",
        text: "#14243a",
        arrows: "#52677c",
        note: "#53647a"
      };

  // Clear the Canvas before drawing.
  context.clearRect(0, 0, canvas.width, canvas.height);

  // Draw the Devices box.
  context.lineWidth = 3;
  context.strokeStyle = colors.outline;
  context.fillStyle = colors.devices;

  context.fillRect(18, 95, 135, 105);
  context.strokeRect(18, 95, 135, 105);

  // Draw the Edge Computer box.
  context.fillStyle = colors.edge;

  context.fillRect(190, 95, 140, 105);
  context.strokeRect(190, 95, 140, 105);

  // Draw the Cloud box.
  context.fillStyle = colors.cloud;

  context.fillRect(370, 95, 132, 105);
  context.strokeRect(370, 95, 132, 105);

  // Add labels inside the boxes.
  context.fillStyle = colors.text;
  context.font = "bold 17px Arial";
  context.textAlign = "center";

  var t = window.siteTranslate || function (text) { return text; };
  context.fillText(t("Devices"), 85, 140);
  context.font = "14px Arial";
  context.fillText(t("Sensors / cameras"), 85, 165);

  context.font = "bold 17px Arial";
  context.fillText(t("Edge"), 260, 140);
  context.font = "14px Arial";
  context.fillText(t("Local processing"), 260, 165);

  context.font = "bold 17px Arial";
  context.fillText(t("Cloud"), 436, 140);
  context.font = "14px Arial";
  context.fillText(t("Storage / analysis"), 436, 165);

  // Draw arrows between the boxes.
  context.strokeStyle = colors.arrows;
  context.fillStyle = colors.arrows;
  context.lineWidth = 3;

  drawArrow(context, 155, 147, 184, 147);
  drawArrow(context, 332, 147, 364, 147);

  // Add a title and explanatory note using the active theme's text colour.
  context.fillStyle = colors.text;
  context.font = "bold 19px Arial";

  context.fillText(t("A simplified edge computing system"), 260, 43);

  context.font = "13px Arial";
  context.fillStyle = colors.note;

  context.fillText(
    t("Some data is processed near where it is created."),
    260,
    245,
  );
}

// Draw a line with an arrowhead from one point to another.
function drawArrow(ctx, startX, startY, endX, endY) {
  var headLength = 9;

  var angle = Math.atan2(endY - startY, endX - startX);

  // Draw the arrow line.
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(endX, endY);
  ctx.stroke();

  // Draw the arrowhead.
  ctx.beginPath();

  ctx.moveTo(endX, endY);

  ctx.lineTo(
    endX - headLength * Math.cos(angle - Math.PI / 6),
    endY - headLength * Math.sin(angle - Math.PI / 6),
  );

  ctx.lineTo(
    endX - headLength * Math.cos(angle + Math.PI / 6),
    endY - headLength * Math.sin(angle + Math.PI / 6),
  );

  ctx.closePath();
  ctx.fill();
}

// Redraw the Canvas diagram whenever the selected language changes.
window.siteLanguageChanged = function () {
  drawEdgeDiagram();
  if (lastQuizScore !== null) displayQuizResult(lastQuizScore);
};

// Redraw the Canvas whenever the site theme changes.
window.siteThemeChanged = function () {
  drawEdgeDiagram();
};

// Draw the diagram after the page elements have loaded.
drawEdgeDiagram();
