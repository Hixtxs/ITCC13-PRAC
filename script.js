const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");
const dateOptions = document.getElementById("date-options");
const choiceButtons = document.querySelectorAll(".date-choice");

// 1. Click Envelope to Open
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

// 2. Logic to move the NO btn (runs away on hover)
noBtn.addEventListener("mouseover", () => {
    const min = 150;
    const max = 250;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// 3. Logic for clicking YES
yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee!";
    catImg.src = "cat_dance.gif"; // Ensure you have this file!
    
    // Hide original Yes/No buttons
    buttons.style.display = "none";
    
    // Show the date choices
    dateOptions.style.display = "block";
});

// 4. Logic for picking a Date Activity
choiceButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        const choice = e.target.textContent;
        
        // Hide the choice menu
        dateOptions.style.display = "none";
        
        // Show the final message
        finalText.innerHTML = `<strong>${choice}</strong> It is!<br>Let's talk about it soon.`;
        finalText.style.display = "block";
        
        // Optional styling change
        document.querySelector(".letter-window").classList.add("final");
    });
    
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);
};

});