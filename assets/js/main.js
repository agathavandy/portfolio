// 頁籤切換
const tabs = document.querySelectorAll(".tab");
const sections = document.querySelectorAll(".section");

// 點擊 tab 滾動 ，每個 tab 被點擊時 → 滾動到對應的區塊
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const target = document.getElementById(tab.dataset.target);
    //data-target（HTML） 會被 JS 轉成 dataset.target，
    //dataset 是 DOM 提供的 API，用來讀取 data-* 自訂屬性，並自動轉成 camelCase 命名。

    //結果同下方寫法
    //const target = document.querySelector(`#${tab.dataset.target}`); 
    // target.scrollIntoView({ behavior: "smooth" });//滾到該元素
    // 取得元素距離頁面頂部的位置
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;

    // 往上保留 40px
    const offset = 120;

    window.scrollTo({
        top: targetPosition - offset,
        behavior: "smooth"
    });
  });
});
// 寫法等同:for (let i = 0; i < tabs.length; i++) {
//   const tab = tabs[i];
// }

// 滾動監聽
window.addEventListener("scroll", () => {
  //每次你「滑動頁面」都會觸發
  let current = "";
//用來記錄「現在畫面在哪個 section」

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    //該區塊「距離頁面最上方的距離」
    const sectionHeight = section.offsetHeight;
    //區塊高度

    if (window.scrollY >= sectionTop - 180) {
      //當畫面滾到「接近這個區塊」時，就算進入，提前 100px 判斷
      current = section.getAttribute("id");
    }
  });

  tabs.forEach(tab => {
    tab.classList.remove("active");

    if (tab.dataset.target === current) {
      tab.classList.add("active");
    }
  });
});