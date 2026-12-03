/**
 * 問題データの読み込みに失敗したときの共通エラー表示。
 * 以前はサンプル問題に黙って差し替えていたが、受験者が気づかずに
 * 数問だけで勉強してしまうため、エラーを表示して再読み込みを促す。
 */
(function (global) {
  const MESSAGES = {
    ja: { title: '問題を読み込めませんでした', body: '通信状況を確認して、もう一度読み込んでください。', retry: '再読み込み', home: 'ホームへ' },
    en: { title: 'Could not load questions', body: 'Please check your connection and try again.', retry: 'Reload', home: 'Home' },
    vi: { title: 'Không thể tải câu hỏi', body: 'Vui lòng kiểm tra kết nối và thử lại.', retry: 'Tải lại', home: 'Trang chủ' },
    id: { title: 'Gagal memuat soal', body: 'Periksa koneksi Anda dan coba lagi.', retry: 'Muat ulang', home: 'Beranda' },
    tl: { title: 'Hindi ma-load ang mga tanong', body: 'Pakisuri ang iyong koneksyon at subukang muli.', retry: 'I-reload', home: 'Home' },
  };

  let shown = false;

  function lang() {
    try {
      const l = global.AppLang && global.AppLang.getUiLang ? global.AppLang.getUiLang() : 'ja';
      return MESSAGES[l] ? l : 'ja';
    } catch (e) {
      return 'ja';
    }
  }

  function show(source, err) {
    console.error('[load-error]', source, err);
    if (shown) return;
    shown = true;
    const m = MESSAGES[lang()];
    const render = () => {
      const el = document.createElement('div');
      el.id = 'appLoadError';
      el.setAttribute('role', 'alert');
      el.style.cssText = [
        'position:fixed', 'inset:0', 'z-index:99999', 'display:flex', 'align-items:center',
        'justify-content:center', 'padding:24px', 'background:rgba(15,23,42,0.92)',
      ].join(';');
      el.innerHTML = `
        <div style="max-width:360px;width:100%;background:#fff;color:#0F172A;border-radius:16px;padding:24px;text-align:center;font-family:inherit;">
          <div style="font-size:40px;line-height:1;margin-bottom:12px;">⚠️</div>
          <div style="font-size:18px;font-weight:700;margin-bottom:8px;"></div>
          <div style="font-size:14px;color:#475569;margin-bottom:20px;"></div>
          <button type="button" data-act="retry" style="width:100%;padding:12px;border:none;border-radius:10px;background:#2563EB;color:#fff;font-size:15px;font-weight:700;cursor:pointer;margin-bottom:8px;"></button>
          <button type="button" data-act="home" style="width:100%;padding:12px;border:1px solid #CBD5E1;border-radius:10px;background:#fff;color:#334155;font-size:14px;cursor:pointer;"></button>
        </div>`;
      const [title, body] = el.querySelectorAll('div > div:not(:first-child)');
      title.textContent = m.title;
      body.textContent = m.body;
      el.querySelector('[data-act="retry"]').textContent = m.retry;
      el.querySelector('[data-act="home"]').textContent = m.home;
      el.querySelector('[data-act="retry"]').addEventListener('click', () => location.reload());
      el.querySelector('[data-act="home"]').addEventListener('click', () => { location.href = 'home.html'; });
      document.body.appendChild(el);
    };
    if (document.body) render();
    else document.addEventListener('DOMContentLoaded', render);
  }

  global.AppLoadError = { show };
})(window);
