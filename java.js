// ---------- Feedback Form (LocalStorage) ----------
const feedbackForm = document.getElementById("feedbackForm");
const fbStatus = document.getElementById("fbStatus");

if (feedbackForm) {
  feedbackForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("fbName").value.trim();
    const email = document.getElementById("fbEmail").value.trim();
    const phone = document.getElementById("fbPhone").value.trim();
    const message = document.getElementById("fbMessage").value.trim();

    const feedbackData = {
      name,
      email,
      phone,
      message,
      time: new Date().toLocaleString()
    };

    let feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];
    feedbackList.push(feedbackData);

    localStorage.setItem("feedbackList", JSON.stringify(feedbackList));

    fbStatus.textContent = "✅ Thank you! Your feedback is saved successfully.";
    feedbackForm.reset();
  });
}



const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((el) => observer.observe(el));
