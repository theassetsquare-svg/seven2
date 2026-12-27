/* 인터랙션 + 자연체류 보조 */

(function () {
  'use strict';

  // === 1. 클릭 트래킹 (어떤 CTA가 잘 먹히는지 콘솔/GA로 확인) ===
  document.querySelectorAll('[data-track]').forEach(function (el) {
    el.addEventListener('click', function () {
      var name = el.getAttribute('data-track');
      if (window.gtag) window.gtag('event', 'click', { 'event_label': name });
      if (window.console) console.log('[track]', name);
    });
  });

  // === 2. 스크롤 시 통화바 살짝 작아짐 (시야 확보 + 항상 노출) ===
  var callbar = document.querySelector('.callbar');
  if (callbar) {
    var lastY = 0;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y > 200 && y > lastY) {
        callbar.style.transform = 'translateY(-2px)';
        callbar.style.opacity = '.96';
      } else {
        callbar.style.transform = 'translateY(0)';
        callbar.style.opacity = '1';
      }
      lastY = y;
    }, { passive: true });
  }

  // === 3. 섹션 페이드인 (체류 자연 유도) ===
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.section, .finalcta').forEach(function (s) {
      s.style.opacity = '0';
      s.style.transform = 'translateY(20px)';
      s.style.transition = 'opacity .6s ease, transform .6s ease';
      io.observe(s);
    });
  }

  // === 5. 통화 즉시 연결 안전장치 (iOS Safari 일부 차단 방지) ===
  document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
    a.addEventListener('click', function () {
      // 사용자 의도 확정 — 새 탭 방지, 즉시 다이얼러 호출
      // (브라우저 기본 동작에 맡기고 별도 처리 X)
    });
  });

  // === 6. 페이지 로드 후 가벼운 페이지뷰 신호 (GA가 있으면) ===
  if (window.gtag) {
    window.gtag('event', 'page_view', {
      page_title: document.title,
      page_path: location.pathname
    });
  }
})();
