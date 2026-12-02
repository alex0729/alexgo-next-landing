// 스크롤 등장 효과: 동작 줄이기 설정이면 건너뜀 (CSS도 함께 끔)
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

// 갤러리 확대: 기본 <dialog> — Esc로 닫힘, 닫으면 누른 버튼으로 포커스 복귀
const dlg = document.getElementById('zoom');
const img = document.getElementById('zoom-img');
const cap = document.getElementById('zoom-cap');
let opener = null;
document.querySelectorAll('.shot').forEach((btn) => {
  btn.addEventListener('click', () => {
    const thumb = btn.querySelector('img');
    opener = btn;
    img.src = btn.dataset.src;
    img.alt = thumb.alt;
    cap.textContent = btn.querySelector('.cap').textContent;
    dlg.showModal();
  });
});
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // 바깥 누르면 닫기
dlg.addEventListener('close', () => { opener?.focus(); });
