//JS 控制動畫觸發
document.addEventListener("DOMContentLoaded", function () {
  const animatedItems = document.querySelectorAll("[data-animate]");

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const animationClass = el.dataset.animate;
        el.classList.add(...animationClass.split(" ")); // 加入動畫 class
        observer.unobserve(el); // 觸發一次就停止觀察（避免重複播放）
      }
    });
  }, {
    threshold: 0.2  // 元素至少 20% 進入畫面才觸發
  });

  animatedItems.forEach(item => observer.observe(item));





// 針對輪播swiper3 頁面上的每一個 Swiper 容器（全站）做依序動態的出現
const swiperContainers = document.querySelectorAll(".swiper");

//瀏覽器原生 API，用來「觀察 DOM 元素是否進入或離開瀏覽器的視窗範圍（Viewport）
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      // console.log(entries);
      const swiperEl = entry.target;

      // 只抓這個 swiper 裡、具備 data-animate 的 slide
      const slides = swiperEl.querySelectorAll(".swiper-slide[data-animate]");
      slides.forEach((slide, idx) => {
        // 逐一遞增 0.5 秒
        slide.style.setProperty("--animate-delay", `${idx * 0.2}s`);

        // 讀取動畫類名（若你有自訂 fadeInUpSmall，保留即可；若沒有請改成 animate__fadeInUp）
        const anim = (slide.getAttribute("data-animate") || "animate__fadeInUp").trim();
        slide.classList.add("animate__animated", ...anim.split(" "), "animated-in");
      });

      // 觸發一次後不再重複
      io.unobserve(swiperEl);
    });
  }, {
    threshold: 0.2,             // 至少 20% 進畫面才觸發
    rootMargin: "0px 0px -10% 0px"
  });

  swiperContainers.forEach(s => io.observe(s));
});

