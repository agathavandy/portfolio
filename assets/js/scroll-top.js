window.addEventListener('DOMContentLoaded', () => {
    // 取得按鈕
    const scrollTopBtn = document.querySelector("#scroll-top");

    // 點擊回頂端
    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0, behavior: "smooth" // 平滑捲動
        });
    });

    // 監聽滾動事件
    window.addEventListener("scroll", () => {
        if (window.scrollY > 100) {
            scrollTopBtn.style.display = "block";
        } else {
            scrollTopBtn.style.display = "none";
        }
    });
});
