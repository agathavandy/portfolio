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
                                            <button
                                                class="btn dropdown-toggle"
                                                type="button"
                                                id="dropdownMenuButton1"
                                                data-bs-toggle="dropdown"
                                                aria-expanded="false">
                                                自行車用彈簧
                                            </button>
                                            <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                                                <li>
                                                    <a class="dropdown-item" href="#">前叉、座管彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">變速器彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">微調彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">手把彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">煞車夾器彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">油壓碟煞彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">支架彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">各類自行車用彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">花鼓彈片</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">電輔車用彈簧</a>
                                                </li>
                                            </ul>
                                        </div>
                                        <!-- 五金鎖類 -->
                                        <div class="dropdown">
                                            <button
                                                class="btn  dropdown-toggle"
                                                type="button"
                                                id="dropdownMenuButton1"
                                                data-bs-toggle="dropdown"
                                                aria-expanded="false">
                                                五金鎖類
                                            </button>
                                            <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                                                <li>
                                                    <a class="dropdown-item" href="#">電子鎖用彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">櫥櫃鎖用彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">電池彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">天地鎖彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">密碼鎖彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">防盜彈片</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">皮箱鎖彈簧</a>
                                                </li>
                                            </ul>
                                        </div>
                                        <!-- 車用彈簧 -->
                                        <div class="dropdown">
                                            <button
                                                class="btn  dropdown-toggle"
                                                type="button"
                                                id="dropdownMenuButton1"
                                                data-bs-toggle="dropdown"
                                                aria-expanded="false">
                                                車用彈簧
                                            </button>
                                            <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                                                <li>
                                                    <a class="dropdown-item" href="#">車鏡彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">車飾板內彈簧</a>
                                                </li>
                                            </ul>
                                        </div>
                                        <!-- 水五金彈簧 -->
                                        <div class="dropdown">
                                            <button
                                                class="btn  dropdown-toggle"
                                                type="button"
                                                id="dropdownMenuButton1"
                                                data-bs-toggle="dropdown"
                                                aria-expanded="false">
                                                水五金彈簧
                                            </button>
                                            <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                                                <li>
                                                    <a class="dropdown-item" href="#">園藝噴槍彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">水壓彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">造型龍頭彈簧</a>
                                                </li>
                                            </ul>
                                        </div>
                                        <!-- 健身器材 -->
                                        <div class="dropdown">
                                            <button
                                                class="btn  dropdown-toggle"
                                                type="button"
                                                id="dropdownMenuButton1"
                                                data-bs-toggle="dropdown"
                                                aria-expanded="false">
                                                健身器材
                                            </button>
                                            <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                                                <li>
                                                    <a class="dropdown-item" href="#">握力器</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">室內踏步車用彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">健身器材用彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">鞋業五金</a>
                                                </li>
                                            </ul>
                                        </div>
                                        <!-- 電子業用彈簧 -->
                                        <div class="dropdown">
                                            <button
                                                class="btn  dropdown-toggle"
                                                type="button"
                                                id="dropdownMenuButton1"
                                                data-bs-toggle="dropdown"
                                                aria-expanded="false">
                                                電子業用彈簧
                                            </button>
                                            <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                                                <li>
                                                    <a class="dropdown-item" href="#">天線彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">微線徑彈簧</a>
                                                </li>
                                                <li>
                                                    <a class="dropdown-item" href="#">半導體設備用彈簧</a>
                                                </li>
                                            </ul>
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