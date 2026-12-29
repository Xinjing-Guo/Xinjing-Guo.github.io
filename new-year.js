// Use the visitor's calendar. Outside the holiday, keep the regular header.
(() => {
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  if (!((month === 12 && day >= 26) || (month === 1 && day <= 7))) return;

  const greeting = document.querySelector(".new-year");
  greeting.querySelector("span").textContent = today.getFullYear() + (month === 12 ? 1 : 0);
  greeting.hidden = false;
  greeting.closest(".header").classList.add("is-new-year");
})();
