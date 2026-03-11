// import Firestore helpers from CDN paths; db is exported from firebase.js
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";
import { db } from "./firebase.js";

async function askAI() {
  const questionEl = document.getElementById("question");
  const answerEl = document.getElementById("answer");
  const question = questionEl.value.trim();
  if (!question) {
    answerEl.innerHTML = "Please enter a question.";
    return;
  }

  answerEl.innerHTML = "AI is thinking...";

  try {
    const response = await fetch("http://localhost:3000/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });

    const data = await response.json();
    const answer = data.answer;
    answerEl.innerHTML = answer;

    // save question and answer to Firestore
    await addDoc(collection(db, "history"), {
      question,
      answer,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error(error);
    answerEl.innerHTML = "Error getting answer.";
  }
}

window.askAI = askAI; // expose for inline onclick