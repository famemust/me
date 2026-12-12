(function () {
  if (window.__famemustCmsCompanionLoaded) return;
  window.__famemustCmsCompanionLoaded = true;

  const LOG_KEY = 'famemust_cms_logs';
  const AUTOSAVE_KEY = 'famemust_cms_autosave';
  let autoSaveEnabled = localStorage.getItem(AUTOSAVE_KEY) !== 'false';
  let logs = [];
  try {
    logs = JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
  } catch {
    logs = [];
  }

  function addLog(action, detail, level = 'info') {
    const entry = {
      time: new Date().toLocaleTimeString('th-TH', { hour12: false }),
      action,
      detail,
      level,
    };
    logs.unshift(entry);
    logs = logs.slice(0, 50);
    localStorage.setItem(LOG_KEY, JSON.stringify(logs));
    renderLogs();
    updateStatusBadge(action);
  }

  // Intercept Keystatic API calls for Activity Log
  const origFetch = window.fetch.bind(window);
  window.fetch = async function (...args) {
    const reqUrl = typeof args[0] === 'string' ? args[0] : args[0]?.url || '';
    const method = args[1]?.method || 'GET';
    const res = await origFetch(...args);
    if (reqUrl.includes('/api/keystatic/') && !reqUrl.includes('/api/keystatic/tree')) {
      const cleanPath = reqUrl.replace(/^.*\/api\/keystatic\//, '');
      const level = res.ok ? 'success' : 'error';
      addLog(`${method} ${cleanPath}`, `HTTP ${res.status}`, level);
    }
    return res;
  };

  // Build Floating UI (Bottom-Right)
  const container = document.createElement('div');
  container.id = 'famemust-cms-companion';
  container.style.cssText =
    'position:fixed;bottom:16px;right:16px;z-index:99999;font-family:system-ui,-apple-system,sans-serif;font-size:12px;';

  container.innerHTML = `
    <div id="fm-log-drawer" style="display:none;width:360px;max-width:calc(100vw - 32px);max-height:300px;overflow-y:auto;margin-bottom:8px;background:#13161D;color:#F8FAFC;border:1px solid rgba(255,255,255,0.14);border-radius:14px;padding:12px;box-shadow:0 16px 40px rgba(0,0,0,0.45);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.1);">
        <strong style="font-size:12px;">CMS Activity Log</strong>
        <button id="fm-clear-logs" type="button" style="background:none;border:none;color:#94A3B8;cursor:pointer;font-size:11px;">Clear</button>
      </div>
      <div id="fm-log-list" style="display:flex;flex-direction:column;gap:6px;"></div>
    </div>
    <div style="display:flex;align-items:center;gap:6px;background:rgba(19,22,29,0.92);backdrop-filter:blur(12px);color:#F8FAFC;border:1px solid rgba(255,255,255,0.14);border-radius:9999px;padding:6px 10px;box-shadow:0 8px 24px rgba(0,0,0,0.35);">
      <button id="fm-autosave-btn" type="button" style="background:rgba(255,255,255,0.08);border:none;color:#F8FAFC;border-radius:9999px;padding:4px 10px;cursor:pointer;font-weight:600;font-size:11px;"></button>
      <span id="fm-status-text" style="color:#94A3B8;font-size:11px;max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Ready</span>
      <button id="fm-logs-btn" type="button" style="background:rgba(59,130,246,0.2);border:none;color:#93C5FD;border-radius:9999px;padding:4px 10px;cursor:pointer;font-weight:600;font-size:11px;">Logs</button>
      <a href="/api/cms/logout" style="background:rgba(244,63,94,0.2);color:#FDA4AF;text-decoration:none;border-radius:9999px;padding:4px 10px;font-weight:600;font-size:11px;">Logout</a>
    </div>
  `;

  document.body.appendChild(container);

  const drawer = document.getElementById('fm-log-drawer');
  const logList = document.getElementById('fm-log-list');
  const autoSaveBtn = document.getElementById('fm-autosave-btn');
  const logsBtn = document.getElementById('fm-logs-btn');
  const statusText = document.getElementById('fm-status-text');

  function updateAutoSaveBtn() {
    if (!autoSaveBtn) return;
    autoSaveBtn.textContent = autoSaveEnabled ? 'Auto-Save: ON' : 'Auto-Save: OFF';
    autoSaveBtn.style.color = autoSaveEnabled ? '#34D399' : '#94A3B8';
  }

  function updateStatusBadge(text) {
    if (statusText) statusText.textContent = text;
  }

  function renderLogs() {
    if (logsBtn) logsBtn.textContent = `Logs (${logs.length})`;
    if (!logList) return;
    if (logs.length === 0) {
      logList.innerHTML = '<div style="color:#64748B;font-size:11px;">No activity logs yet.</div>';
      return;
    }
    logList.innerHTML = logs
      .map((item) => {
        const dotColor =
          item.level === 'success' ? '#34D399' : item.level === 'error' ? '#FB7185' : '#60A5FA';
        return `<div style="display:flex;align-items:flex-start;gap:6px;font-size:11px;line-height:1.4;">
          <span style="width:6px;height:6px;border-radius:999px;background:${dotColor};margin-top:5px;flex-shrink:0;"></span>
          <div style="min-width:0;flex:1;">
            <div style="color:#E2E8F0;font-weight:600;word-break:break-word;">${item.action}</div>
            <div style="color:#94A3B8;">${item.time} · ${item.detail}</div>
          </div>
        </div>`;
      })
      .join('');
  }

  autoSaveBtn?.addEventListener('click', () => {
    autoSaveEnabled = !autoSaveEnabled;
    localStorage.setItem(AUTOSAVE_KEY, String(autoSaveEnabled));
    updateAutoSaveBtn();
    addLog('Auto-Save', autoSaveEnabled ? 'Enabled' : 'Disabled', 'info');
  });

  logsBtn?.addEventListener('click', () => {
    if (!drawer) return;
    drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
  });

  document.getElementById('fm-clear-logs')?.addEventListener('click', () => {
    logs = [];
    localStorage.setItem(LOG_KEY, '[]');
    renderLogs();
  });

  // Auto-save debounce on form input
  let draftTimer;
  let saveTimer;
  function handleEdit() {
    clearTimeout(draftTimer);
    clearTimeout(saveTimer);
    updateStatusBadge('Editing...');

    draftTimer = setTimeout(() => {
      const snapshot = {};
      document.querySelectorAll('input, textarea').forEach((el, idx) => {
        if (el.name || el.id) snapshot[el.name || el.id || idx] = el.value;
      });
      localStorage.setItem(`famemust_draft:${location.pathname}`, JSON.stringify(snapshot));
      updateStatusBadge('Draft saved');
    }, 1500);

    if (autoSaveEnabled && location.pathname.includes('/item/')) {
      saveTimer = setTimeout(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const saveBtn = buttons.find(
          (b) => b.textContent?.trim() === 'Save' && !b.disabled
        );
        if (saveBtn) {
          saveBtn.click();
          addLog('Auto-Save Triggered', location.pathname.split('/').pop() || 'item', 'success');
        }
      }, 4000);
    }
  }

  document.addEventListener('input', handleEdit, true);
  updateAutoSaveBtn();
  renderLogs();
})();
