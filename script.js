console.log("JS connected");

// LANGUAGE dropdown
const langButton = document.getElementById("lang123");
const langList = document.getElementById("langList");
const languageInput = document.getElementById("languageSelect");

langButton.addEventListener("click", e => {
  e.stopPropagation();
  langList.style.display = langList.style.display === "block" ? "none" : "block";
});

langList.addEventListener("click", e => {
  if(e.target.tagName === "LI") {
    const value = e.target.dataset.value;
    const text = e.target.innerText;
    languageInput.value = value;
    langButton.childNodes[0].nodeValue = `Language (${text})`;
    langList.style.display = "none";
  }
});

document.addEventListener("click", () => langList.style.display = "none");

// LENGTH dropdown
const shortButton = document.getElementById("lang1234");
const shortList = document.getElementById("shortList");
const shortInput = document.getElementById("languageSelect1");

shortButton.addEventListener("click", e => {
  e.stopPropagation();
  shortList.style.display = shortList.style.display === "block" ? "none" : "block";
});

shortList.addEventListener("click", e => {
  if(e.target.tagName === "LI") {
    const value = e.target.dataset.value;
    const text = e.target.innerText;
    shortInput.value = value;
    shortButton.childNodes[0].nodeValue = ` ${text} `;
    shortList.style.display = "none";
  }
});

document.addEventListener("click", () => shortList.style.display = "none");

// MODE buttons (Paragraph / Bullet)
const pb1 = document.querySelector(".pb1");
const pb2 = document.querySelector(".pb2");
const modeInput = document.getElementById("modeInput");

pb1.addEventListener("click", () => {
  pb1.classList.add("active-btn");
  pb2.classList.remove("active-btn");
  pb1.setAttribute("aria-pressed", "true");
  pb2.setAttribute("aria-pressed", "false");
  modeInput.value = "paragraph";
});

pb2.addEventListener("click", () => {
  pb2.classList.add("active-btn");
  pb1.classList.remove("active-btn");
  pb2.setAttribute("aria-pressed", "true");
  pb1.setAttribute("aria-pressed", "false");
  modeInput.value = "bullet";
});

// PASTE button
const pasteBtn = document.getElementById("pasteBtn");
const summaryBox = document.querySelector(".txt1");

pasteBtn.addEventListener("click", async () => {
  try {
    const text = await navigator.clipboard.readText();
    summaryBox.value = text;
  } catch(err) {
    alert("Browser blocked clipboard. Please paste manually (Ctrl + V).");
  }
});

// Move paste button when text is typed
const pasteBtnContainer = document.querySelector(".pst1");
summaryBox.addEventListener("input", () => {
  if(summaryBox.value.trim() !== "") {
    pasteBtnContainer.style.top = "310px";
  } else {
    pasteBtnContainer.style.top = "55px";
  }
});

// SUMMARIZE button
document.querySelector(".sum1").addEventListener("click", async () => {
  const text = summaryBox.value;
  const language = languageInput.value;
  const length = shortInput.value;
  const mode = modeInput.value;

  if(!text.trim()) return alert("Please paste or type text first.");

  const button = document.querySelector(".sum1");
  button.innerText = "Summarizing...";
  button.disabled = true;

  try {
    const res = await fetch("http://localhost:5000/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, language, length, mode })
    });

    const data = await res.json();

    if(data.success) {
      summaryBox.value = data.summary;
    } else {
      alert("Something went wrong");
      console.error(data);
    }
  } catch(err) {
    console.error(err);
    alert("Server not reachable");
  }

  button.innerText = "Summarize";
  button.disabled = false;
});
