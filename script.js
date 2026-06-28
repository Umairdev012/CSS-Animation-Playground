// =========================
// CSS Animation Playground
// =========================

const box = document.getElementById("box");
const buttons = document.querySelectorAll(".anim-btn");
const code = document.getElementById("code");
const copyBtn = document.getElementById("copyBtn");

const animations = {
    fade: "animation: fade 1s infinite alternate;",
    bounce: "animation: bounce 1s infinite;",
    rotate: "animation: rotate 1s linear infinite;",
    slide: "animation: slide 1s infinite alternate;"
};

// =========================
// Change Animation
// =========================

buttons.forEach(btn => {

    btn.addEventListener("click", () => {

        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const anim = btn.dataset.anim;

        box.className = "box";
        box.classList.add(anim);

        code.value = `.box {\n    ${animations[anim]}\n}`;

    });

});

// =========================
// Copy CSS
// =========================

copyBtn.addEventListener("click", async () => {

    if (!code.value) return;

    await navigator.clipboard.writeText(code.value);

    copyBtn.innerText = "Copied ✔";

    setTimeout(() => {
        copyBtn.innerText = "Copy CSS";
    }, 1200);

});

// Default
code.value = `.box {\n    ${animations.fade}\n}`;