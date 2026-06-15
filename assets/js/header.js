$(function () {
    const el =/*HTML*/
    ` 
       <a href="index.html" class="logo">
       <img src="assets/images/logo4.svg" alt="艾格瑟設計">
</a>

    <button class="menu-toggle" id="menuToggle" type="button">
        <span></span>
        <span></span>
        <span></span>
    </button>

    <nav class="nav-menu" id="navMenu">
        <a href="about.html">關於我</a>
        <a href="index.html">網頁設計</a>
        <a href="visual.html">視覺設計</a>
        <a href="ip.html">IP/插畫創作</a>
        <a href="cis.html">品牌識別設計</a>
        <a href="motion.html">動態影像/多媒體</a>
        <a href="ai.html">AI應用</a>
    </nav>
 `

    $(".site-header").append(el);

    /*----------------------------------------------------*/

    // 漢堡展開
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu
                .classList
                .toggle("active");
        });
    }

}); //function edn
