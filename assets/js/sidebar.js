$(function () {
    const el =/*HTML*/
    ` 
    <div class="sidebar_area">
                                    <!-- 左側選單 -->
                                    <div class="sidebar_header">
                                        產品介紹
                                    </div>
                                    <nav class="side-menu" aria-label="左側選單選單">
                                        <!-- 自行車用彈簧 -->
                                        <div class="dropdown">
                                            <a href="product_inside.html"
                                            class="btn"
                                            id="dropdownMenuButton1">
                                            自行車用彈簧
                                            </a>
                                        </div>
                                        <!-- 五金鎖類 -->
                                        <div class="dropdown">
                                            <a href="product_inside.html"
                                            class="btn"
                                            id="dropdownMenuButton2">
                                            五金鎖類
                                            </a>
                                        </div>
                                        <!-- 車用彈簧 -->
                                        <div class="dropdown">
                                            <a href="product_inside.html"
                                            class="btn"
                                            id="dropdownMenuButton3">
                                            車用彈簧
                                            </a>
                                        </div>
                                        <!-- 水五金彈簧 -->
                                       <div class="dropdown">
                                            <a href="product_inside.html"
                                            class="btn"
                                            id="dropdownMenuButton4">
                                            水五金彈簧
                                            </a>
                                        </div>
                                        <!-- 健身器材 -->
                                        <div class="dropdown">
                                            <a href="product_inside.html"
                                            class="btn"
                                            id="dropdownMenuButton5">
                                            健身器材
                                            </a>
                                        </div>
                                        <!-- 電子業用彈簧 -->
                                        <div class="dropdown">
                                            <a href="product_inside.html"
                                            class="btn"
                                            id="dropdownMenuButton6">
                                            電子業用彈簧
                                            </a>
                                        </div>
                                    </nav>
                                </div>
 `

    $(".sidebar_box").append(el);
    /*----------------------------------------------------*/

// page_product 產品介紹頁JS DOM 準備好就執行（不等圖片）
    let sidebar = document.querySelector(".sidebar_header");
    let sideMenu = document.querySelector(".side-menu");
    const mq = window.matchMedia('(min-width: 992px)');

    const defaultText = "產品介紹";
    const toggleText = "產品選單";

    // 設定初始狀態
    function setMenuState(e) {
        if (mq.matches) {
            // 大於等於 992px 時預設展開
            sidebar
                .classList
                .add("show");
            sideMenu
                .classList
                .add("show");
            sidebar.textContent = defaultText;
        } else {
            // 小於 992px 時預設收合
            sidebar
                .classList
                .remove("show");
            sideMenu
                .classList
                .remove("show");
            sidebar.textContent = toggleText;
        }
    }

    // 頁面載入時先執行一次
    setMenuState();

    // 視窗尺寸改變時也要判斷
    mq.addEventListener("change", setMenuState);

    // 點擊 sidebar_header 時展開/收合
    sidebar.addEventListener("click", function () {
        // 小於 992 才允許手動切換
        if (!mq.matches) {
            sidebar
                .classList
                .toggle("show");
            sideMenu
                .classList
                .toggle("show");
        }
    });


}); //function end