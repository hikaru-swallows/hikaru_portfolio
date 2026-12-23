/* =====================================
   HEADER / jQuery ハンバーガーメニュー
===================================== */

$(function () {
  const $menuButton = $(".site-menu-toggle");
  const $navigation = $(".site-nav");

  // メニューを閉じる
  function closeMenu() {
    $menuButton.removeClass("is-open");
    $navigation.removeClass("is-open");

    $menuButton.attr({
      "aria-expanded": "false",
      "aria-label": "メニューを開く",
    });
  }

  // ハンバーガーメニューをクリック
  $menuButton.on("click", function () {
    const isOpen = !$navigation.hasClass("is-open");

    $menuButton.toggleClass("is-open", isOpen);
    $navigation.toggleClass("is-open", isOpen);

    $menuButton.attr({
      "aria-expanded": String(isOpen),
      "aria-label": isOpen ? "メニューを閉じる" : "メニューを開く",
    });
  });

  // メニューのリンクをクリックしたら閉じる
  $navigation.find("a").on("click", function () {
    closeMenu();
  });

  // Escキーで閉じる
  $(document).on("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // PC・タブレット表示に戻ったら閉じる
  $(window).on("resize", function () {
    if ($(window).width() > 600) {
      closeMenu();
    }
  });
});
