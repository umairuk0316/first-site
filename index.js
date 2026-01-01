const btn = document.querySelector(".SecondButton");
const list = document.querySelector(".khan");
const close = document.querySelector(".close");

btn.addEventListener("click", () => {
  list.classList.add("show");
});
close.addEventListener("click", () => {
  list.classList.remove("show");
});
const cards = document.querySelectorAll(".border");

cards.forEach((card) => {
  const toggleBtn = card.querySelector(".minus");
  const answer = card.querySelector(".popi");

  toggleBtn.addEventListener("click", () => {
    const isOpen = answer.classList.contains("hello");
    cards.forEach((otherscard) => {
      otherscard.querySelector(".popi").classList.remove("hello");
    });

    if (!isOpen) {
      answer.classList.add("hello");
    }
  });
});
