/* =====================================
   HEADER / jQuery ハンバーガーメニュー
===================================== */

$(function () {
  const $menuButton = $(".site-menu-toggle");
  const $navigation = $(".site-nav");

  // メニューの開閉状態を更新する
  function setMenuState(isOpen) {
    $menuButton.toggleClass("is-open", isOpen);
    $navigation.toggleClass("is-open", isOpen);

    $menuButton.attr({
      "aria-expanded": String(isOpen),
      "aria-label": isOpen ? "メニューを閉じる" : "メニューを開く",
    });
  }

  // メニューを閉じる
  function closeMenu() {
    setMenuState(false);
  }

  // ハンバーガーメニューをクリック
  $menuButton.on("click", function () {
    const isOpen = !$navigation.hasClass("is-open");
    setMenuState(isOpen);
  });
  // メニューのリンクをクリックしたら閉じる
  $navigation.find("a").on("click", function () {
    closeMenu();
  });

  // Escキーで閉じる
  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && $navigation.hasClass("is-open")) {
      closeMenu();
      $menuButton.trigger("focus");
    }
  });
  // PC・タブレット表示に戻ったら閉じる
  const mobileMedia = window.matchMedia("(max-width: 600px)");

  mobileMedia.addEventListener("change", function (event) {
    if (!event.matches) {
      closeMenu();
    }
  });
});
