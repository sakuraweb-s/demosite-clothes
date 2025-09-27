// kv Swiper
const swiper = new Swiper('.swiper', {
  autoplay: {
    delay: 5000,
  },
  effect: 'fade',
  speed: 1200,
});


// 背景画像のパララックス
$(function () {
  var target1 = $(".about,.contact");
  var targetPosOT1 = target1.offset().top;
  var targetFactor = 0.5;
  var windowH = $(window).height();
  var scrollYStart1 = targetPosOT1 - windowH;
  $(window).on('scroll', function () {
      var scrollY = $(this).scrollTop();
      if (scrollY > scrollYStart1) {
          target1.css('background-position-y', (scrollY - targetPosOT1) * targetFactor + 'px');
      } 
  });
});

// ハンバーガーメニュー
$('.header-hamburger').click(function () {
  $('body').toggleClass('active');
});

$('.main-nav a').click(function () {
  $('body').removeClass('active');
});

// スクロール
$('a[href^="#"]').click(function () {
  const speed = 600;
  let href = $(this).attr("href");
  let target = $(href == "#" || href == "" ? "html" : href);
  let position = target.offset().top;
  $("body,html").animate({ scrollTop: position }, speed, "swing");
  return false;
});