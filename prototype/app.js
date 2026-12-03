// =============================================================
// Micro-prototype A / B / C — Gom việc từ ghi chú (Case 5)
// Không gọi API thật: toàn bộ kết quả AI lấy từ DRAFTS (data.js).
// Điều hướng: index.html  -> trang chọn phương án
//             index.html#A / #B / #C -> vào thẳng một phương án
// Tham số:    ?order=BCA      -> đổi thứ tự luân phiên trên trang đầu
//             ?facilitator=1  -> hiện ghi chú ẩn cho người điều phối
// =============================================================

const params = new URLSearchParams(location.search);
const FAC = params.get("facilitator") === "1";
const ORDER = (() => {
  const o = (params.get("order") || "ABC").toUpperCase().split("").filter((c) => "ABC".includes(c));
  return [...new Set(o)].length === 3 ? [...new Set(o)] : ["A", "B", "C"];
})();
const FIELDS = ["title", "due", "remind", "info"];

let S = null; // state của phương án đang mở
let toastSeq = 0;

// ---------- tiện ích ----------
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const noteById = (id) => NOTES.find((n) => n.id === id);
const draftById = (id) => DRAFTS.find((d) => d.id === id);
const clone = (x) => JSON.parse(JSON.stringify(x));
const isLive = (it) => ["added", "approved", "auto"].includes(it.status);

function highlight(text, phrases = []) {
  let out = esc(text);
  phrases.forEach((p) => { out = out.split(esc(p)).join(`<mark>${esc(p)}</mark>`); });
  return out;
}

function doneSet() {
  try { return new Set(JSON.parse(sessionStorage.getItem("doneOpts") || "[]")); } catch { return new Set(); }
}
function saveDone(set) { sessionStorage.setItem("doneOpts", JSON.stringify([...set])); }

// ---------- state ----------
function freshState(opt) {
  const s = { opt, screen: 1, items: [], sheet: null, edit: null, undo: null, toast: null, open: {}, paused: false, bStopped: false };
  if (opt === "B") s.items = DRAFTS.map((d) => ({ ...clone(d), status: "pending" }));
  if (opt === "C") s.items = DRAFTS.map((d) => ({ ...clone(d), status: d.conf === "Thấp" ? "ask" : "auto" }));
  return s;
}

function pushUndo(msg) {
  S.undo = { items: clone(S.items), msg };
  showToast(msg, true);
}
function showToast(msg, withUndo = false) {
  const id = ++toastSeq;
  S.toast = { id, msg, withUndo };
  setTimeout(() => {
    if (S && S.toast && S.toast.id === id) { syncInputs(); S.toast = null; render(); }
  }, 7000);
}

// Giữ lại chữ người dùng đang gõ trước khi vẽ lại màn hình
function syncInputs() {
  if (!S) return;
  ["sheet", "edit"].forEach((k) => {
    if (!S[k]) return;
    FIELDS.forEach((f) => {
      const el = document.getElementById(`f_${k}_${f}`);
      if (el) S[k][f] = el.value;
    });
  });
}

// ---------- thành phần dùng chung ----------
function confBadge(conf) {
  if (!conf) return "";
  const cls = conf === "Cao" ? "hi" : conf === "Thấp" ? "lo" : "mid";
  return `<span class="badge ${cls}">Độ tin cậy: ${esc(conf)}</span>`;
}

function sourcesBlock(it, label = "Nguồn") {
  if (!it.sources || !it.sources.length) return "";
  const open = S.open[it.id];
  const chips = it.sources.map((sid) => { const n = noteById(sid); return `${n.icon} ${esc(n.src)} ${n.time}`; }).join(" + ");
  const body = open
    ? `<div class="srcbody">${it.sources.map((sid) => {
        const n = noteById(sid);
        return `<div class="quote"><div class="qmeta">${n.icon} ${esc(n.src)} · ${n.time}</div>“${highlight(n.text, (it.hl || {})[sid])}”</div>`;
      }).join("")}</div>`
    : "";
  return `<div class="src"><button class="link" data-act="toggleSrc" data-id="${it.id}">${open ? "▾" : "▸"} ${label}</button> <span class="muted">${chips}</span>${body}</div>`;
}

function itemBody(it, showReviewReasons = false) {
  const missing = it.missing && !it.info;
  const dueReason = showReviewReasons && it.dueReason && it.due === draftById(it.id)?.due;
  const reviewReasons = [
    dueReason ? `Cần kiểm tra hạn: ${it.dueReason}` : "",
    showReviewReasons && missing ? `Cần bổ sung: ${it.missing}` : "",
  ].filter(Boolean);
  return `
    <div class="ititle">${esc(it.title)}</div>
    <div class="row"><span>⏰ Hạn</span><b>${esc(it.due || "—")}</b></div>
    <div class="row"><span>🔔 Nhắc lúc</span><b>${esc(it.remind || "—")}</b></div>
    ${reviewReasons.map((reason) => `<p class="warn">${esc(reason)}</p>`).join("")}
    <div class="row"><span>📎 Thông tin kèm</span><b>${esc(it.info || "—")}</b></div>
    ${missing && !showReviewReasons ? `<div class="warn">⚠️ ${esc(it.missing)}</div>` : ""}
    ${it.conf ? `<div class="ai-why">${confBadge(it.conf)} <span>${esc(it.note || "")}</span></div>` : ""}
  `;
}

function noteCard(n) {
  let body;
  if (n.kind === "shot") {
    body = `<div class="shot"><div class="shot-h">${esc(n.chat)}</div><div class="bubble"><b>${esc(n.sender)}:</b> ${esc(n.text)}</div></div>`;
  } else if (n.kind === "voice") {
    body = `<div class="voice"><span class="voice-play">▶</span><span class="voice-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="voice-dur">0:12</span></div><div class="ntext">${esc(n.text)}</div>`;
  } else {
    body = `<div class="ntext">${esc(n.text)}</div>`;
  }
  let act = "";
  if (S.opt === "A") {
    const flagged = S.items.some((i) => i.fromNote === n.id && isLive(i));
    act = `<div class="nact">${flagged ? `<span class="tag ok">✓ Đã thành việc</span>` : ""}<button class="btn sm ghost" data-act="openSheet" data-id="${n.id}">＋ Biến thành việc</button></div>`;
  }
  return `<div class="note"><div class="nmeta">${n.icon} ${esc(n.src)} · ${n.time}</div>${body}${act}</div>`;
}

function liveCount() { return S.items.filter(isLive).length; }

// ---------- MÀN HÌNH 1: COMMON CONTEXT ----------
function contextScreen() {
  let banner = "";
  let caption = "";
  if (S.opt === "A") {
    caption = "Muốn biến một ghi chú thành việc có nhắc? Bấm ＋ trên ghi chú đó. ✨ AI chỉ gợi ý khi bạn nhờ, và không tự lưu gì.";
  }
  if (S.opt === "B") {
    const pending = S.items.filter((i) => i.status === "pending").length;
    banner = pending
      ? `<div class="banner"><div><b>🗂 Hộp duyệt tối nay</b><br>AI đã đọc 6 ghi chú hôm nay và nháp ${DRAFTS.length} việc cần làm. <b>Chưa đặt nhắc việc nào</b> cho tới khi bạn duyệt.${S.bStopped ? `<br><i>Bạn đã tạm dừng — còn ${pending} mục chờ duyệt.</i>` : ""}</div><button class="btn" data-act="go" data-id="2">Mở hộp duyệt</button></div>`
      : `<div class="banner ok"><div><b>🗂 Hộp duyệt tối nay</b><br>Bạn đã duyệt xong.</div><button class="btn ghost" data-act="go" data-id="2">Xem lại</button></div>`;
    caption = "Mỗi tối 21:00, AI đọc ghi chú (chữ, ảnh, ghi âm) trong app và nháp danh sách việc. AI không đọc Zalo / nhóm chat và không đặt nhắc nếu bạn chưa duyệt.";
  }
  if (S.opt === "C") {
    const auto = S.items.filter((i) => i.status === "auto").length;
    const ask = S.items.filter((i) => i.status === "ask").length;
    banner = `<div class="banner"><div><b>🤖 AI đã tự đặt ${auto} nhắc việc</b> từ ghi chú hôm nay${ask ? ` · <b>${ask} mục cần bạn xác nhận</b>` : ""}.${S.paused ? "<br><i>AI đang tạm dừng tự đặt nhắc.</i>" : ""}</div><button class="btn" data-act="go" data-id="2">Xem AI đã làm gì</button></div>`;
    caption = "AI tự đọc ghi chú (chữ, ảnh, ghi âm) ngay khi bạn lưu và tự đặt nhắc khi khá chắc chắn; khi không chắc, AI sẽ hỏi bạn. AI không đọc Zalo / nhóm chat, không tự nhắn tin hay nộp bài thay bạn.";
  }
  return `
    <div class="apphead"><div class="appname">Ghi Nhanh</div><div class="muted">Hôm nay · ${NOTES.length} ghi chú</div></div>
    ${banner}
    <div class="notes">${NOTES.map(noteCard).join("")}</div>
    <div class="caption">${caption}</div>
    <div class="bottombar"><button class="btn wide" data-act="go" data-id="3">📋 Danh sách việc (${liveCount()})</button></div>
  `;
}

// ---------- MÀN HÌNH 2 (B): HỘP DUYỆT ----------
function reviewScreen() {
  const pending = S.items.filter((i) => i.status === "pending").length;
  const cards = [...S.items].sort((a, b) => a.order - b.order).map((it) => {
    let ctl = "";
    let state = "";
    if (it.status === "pending") {
      ctl = `<button class="btn sm" data-act="approve" data-id="${it.id}">✓ Duyệt</button>
             <button class="btn sm ghost" data-act="edit" data-id="${it.id}">✎ Sửa</button>
             <button class="btn sm ghost danger" data-act="reject" data-id="${it.id}">✕ Bỏ</button>`;
    } else if (it.status === "approved") {
      state = `<div class="tag ok">✓ Đã duyệt — sẽ nhắc lúc ${esc(it.remind)}</div>`;
      ctl = `<button class="btn sm ghost" data-act="edit" data-id="${it.id}">✎ Sửa</button>
             <button class="btn sm ghost" data-act="unapprove" data-id="${it.id}">Huỷ duyệt</button>`;
    } else if (it.status === "rejected") {
      state = `<div class="tag">Đã bỏ — sẽ không nhắc</div>`;
      ctl = `<button class="btn sm ghost" data-act="restorePending" data-id="${it.id}">Khôi phục</button>`;
    }
    return `<div class="card ${it.status}">${itemBody(it)}${sourcesBlock(it)}${state}<div class="ctl">${ctl}</div></div>`;
  }).join("");
  return `
    <div class="schead"><button class="link" data-act="go" data-id="1">‹ Ghi chú</button><h2>Hộp duyệt tối nay</h2></div>
    <div class="info">AI nháp ${DRAFTS.length} việc từ ${NOTES.length} ghi chú. Chưa đặt nhắc việc nào cho tới khi bạn bấm <b>Duyệt</b>. Bạn có thể sửa hoặc bỏ từng mục.</div>
    ${cards}
    <div class="card skipped"><div class="muted">Ghi chú AI không coi là việc:</div>
      ${SKIPPED.map((s) => { const n = noteById(s.noteId); return `<div class="skip">${n.icon} “${esc(n.text)}” — <i>${esc(s.reason)}</i></div>`; }).join("")}
      <button class="btn sm ghost" data-act="openSheet" data-id="">＋ Thêm việc thủ công</button>
    </div>
    <div class="bottombar col">
      <div class="muted center">${pending ? `Còn ${pending} mục chưa duyệt` : "Đã duyệt hết"}</div>
      <button class="btn wide" data-act="go" data-id="3">Xong — xem danh sách việc</button>
      <button class="btn wide ghost" data-act="stopB">Để mai duyệt tiếp</button>
    </div>
  `;
}

// ---------- MÀN HÌNH 2 (C): NHẬT KÝ AI ----------
function feedScreen() {
  const cards = [...S.items].sort((a, b) => a.order - b.order).map((it) => {
    let head = "";
    let ctl = "";
    if (it.status === "auto") {
      head = `<div class="tag ok">✅ AI đã tự đặt nhắc</div>`;
      ctl = `<button class="btn sm ghost" data-act="edit" data-id="${it.id}">✎ Sửa</button>
             <button class="btn sm ghost danger" data-act="cancelAuto" data-id="${it.id}">Huỷ nhắc</button>`;
    } else if (it.status === "ask") {
      head = `<div class="tag ask">❓ AI cần bạn xác nhận: có đặt nhắc việc này không?</div>`;
      ctl = `<button class="btn sm" data-act="askYes" data-id="${it.id}">Đặt nhắc</button>
             <button class="btn sm ghost" data-act="askNo" data-id="${it.id}">Bỏ qua</button>`;
    } else if (it.status === "approved") {
      head = `<div class="tag ok">✅ Bạn đã xác nhận — đã đặt nhắc</div>`;
      ctl = `<button class="btn sm ghost" data-act="edit" data-id="${it.id}">✎ Sửa</button>
             <button class="btn sm ghost danger" data-act="cancelAuto" data-id="${it.id}">Huỷ nhắc</button>`;
    } else if (it.status === "undone") {
      head = `<div class="tag">Đã huỷ nhắc này</div>`;
      ctl = `<button class="btn sm ghost" data-act="reAuto" data-id="${it.id}">Đặt lại</button>`;
    } else if (it.status === "rejected") {
      head = `<div class="tag">Đã bỏ qua — sẽ không nhắc</div>`;
      ctl = `<button class="btn sm ghost" data-act="reAsk" data-id="${it.id}">Hỏi lại</button>`;
    }
    return `<div class="card ${it.status}">${head}${itemBody(it, true)}${sourcesBlock(it, "Vì sao?")}<div class="ctl">${ctl}</div></div>`;
  }).join("");
  const anyAuto = S.items.some((i) => i.status === "auto" || i.status === "approved");
  return `
    <div class="schead"><button class="link" data-act="go" data-id="1">‹ Ghi chú</button><h2>AI đã làm gì hôm nay</h2></div>
    <label class="switch"><input type="checkbox" data-act="togglePause" ${S.paused ? "checked" : ""}> Tạm dừng AI tự đặt nhắc</label>
    ${S.paused ? `<div class="info">AI đã dừng tự đặt nhắc cho ghi chú mới. Các nhắc đã đặt bên dưới vẫn giữ nguyên — bạn có thể huỷ từng cái.</div>` : ""}
    ${cards}
    <div class="card skipped"><div class="muted">Ghi chú AI không tạo việc:</div>
      ${SKIPPED.map((s) => { const n = noteById(s.noteId); return `<div class="skip">${n.icon} “${esc(n.text)}” — <i>${esc(s.reason)}</i></div>`; }).join("")}
      <button class="btn sm ghost" data-act="openSheet" data-id="">＋ Thêm việc thủ công</button>
    </div>
    <div class="bottombar col">
      ${anyAuto ? `<button class="btn wide ghost danger" data-act="cancelAll">Huỷ tất cả nhắc AI vừa đặt</button>` : ""}
      <button class="btn wide" data-act="go" data-id="3">📋 Xem danh sách việc (${liveCount()})</button>
    </div>
  `;
}

// ---------- MÀN HÌNH 3: RESULT (dùng chung) ----------
function listScreen() {
  const list = S.items.filter(isLive).sort((a, b) => (a.order || 99) - (b.order || 99));
  const back2 = S.opt === "B" ? `<button class="link" data-act="go" data-id="2">Hộp duyệt ›</button>` : S.opt === "C" ? `<button class="link" data-act="go" data-id="2">AI đã làm gì ›</button>` : "";
  return `
    <div class="schead"><button class="link" data-act="go" data-id="1">‹ Ghi chú</button><h2>Việc sắp tới</h2>${back2}</div>
    ${list.length ? list.map((it) => `
      <div class="card">${itemBody(it)}${sourcesBlock(it)}
        <div class="ctl"><button class="btn sm ghost" data-act="edit" data-id="${it.id}">✎ Sửa</button>
        <button class="btn sm ghost danger" data-act="del" data-id="${it.id}">🗑 Xoá</button></div>
      </div>`).join("") : `<div class="empty">Chưa có việc nào được đặt nhắc.</div>`}
    <button class="btn wide ghost" data-act="openSheet" data-id="">＋ Thêm việc thủ công</button>
  `;
}

// ---------- form tạo việc (Option A + thêm thủ công) ----------
function sheetModal() {
  const sh = S.sheet;
  const n = sh.noteId ? noteById(sh.noteId) : null;
  const canAI = S.opt === "A" && n;
  let aiBlock = "";
  if (canAI) {
    if (sh.ai === "none") {
      aiBlock = `<div class="ai-why">${confBadge("Thấp")} <span>Mình không thấy việc cần làm trong ghi chú này.</span></div>`;
    } else if (sh.ai) {
      const d = draftById(sh.ai);
      aiBlock = `<div class="aibox"><div class="muted">✨ AI gợi ý đã điền vào các ô bên dưới — bạn sửa thoải mái.</div>
        <div class="ai-why">${confBadge(d.conf)} <span>${esc(d.note)}</span></div>
        <div class="muted">Dựa vào:</div>
        ${d.sources.map((sid) => { const m = noteById(sid); return `<div class="quote"><div class="qmeta">${m.icon} ${esc(m.src)} · ${m.time}</div>“${highlight(m.text, d.hl[sid])}”</div>`; }).join("")}
        <button class="btn sm ghost" data-act="dropSuggest">Bỏ gợi ý</button></div>`;
    } else {
      aiBlock = `<button class="btn ai" data-act="aiSuggest">✨ Nhờ AI gợi ý</button>
        <div class="muted small">AI chỉ đọc ghi chú này và các ghi chú khác trong ngày để gợi ý hạn, giờ nhắc, link. AI không đọc Zalo / nhóm chat và không tự lưu gì.</div>`;
    }
  }
  const field = (f, label, ph) => `<label class="fl">${label}<input id="f_sheet_${f}" value="${esc(sh[f])}" placeholder="${ph}"></label>`;
  return `<div class="overlay"><div class="sheet">
    <div class="sheet-handle"></div>
    <div class="schead"><h2>${n ? "Biến thành việc" : "Thêm việc thủ công"}</h2><button class="link" data-act="closeSheet">Đóng</button></div>
    ${n ? `<div class="quote"><div class="qmeta">${n.icon} ${esc(n.src)} · ${n.time}</div>“${esc(n.text)}”</div>` : ""}
    ${aiBlock}
    ${field("title", "Việc cần làm", "VD: Gửi mail cho thầy")}
    ${field("due", "Hạn", "VD: Thứ Năm 03/12 · 22:00")}
    ${field("remind", "Nhắc lúc", "VD: Thứ Năm 03/12 · 19:00")}
    ${field("info", "Thông tin kèm (link, địa chỉ…)", "VD: forms.gle/…")}
    <div class="ctl"><button class="btn" data-act="saveSheet">Lưu việc</button><button class="btn ghost" data-act="closeSheet">Huỷ</button></div>
  </div></div>`;
}

function editModal() {
  const e = S.edit;
  const field = (f, label) => `<label class="fl">${label}<input id="f_edit_${f}" value="${esc(e[f])}"></label>`;
  return `<div class="overlay"><div class="sheet">
    <div class="sheet-handle"></div>
    <div class="schead"><h2>Sửa việc</h2><button class="link" data-act="closeEdit">Đóng</button></div>
    ${field("title", "Việc cần làm")}${field("due", "Hạn")}${field("remind", "Nhắc lúc")}${field("info", "Thông tin kèm (link, địa chỉ…)")}
    <div class="ctl"><button class="btn" data-act="saveEdit">Lưu</button><button class="btn ghost" data-act="closeEdit">Huỷ</button></div>
  </div></div>`;
}

function toastEl() {
  const t = S.toast;
  return `<div class="toast">${esc(t.msg)}${t.withUndo && S.undo ? ` · <button class="link light" data-act="undo">Hoàn tác</button>` : ""}</div>`;
}

// ---------- trang đầu (chọn phương án) ----------
function hub() {
  const done = doneSet();
  return `<div class="hub">
    <div class="eyebrow">Track 1 · Day 19 · Case 5</div>
    <h1>Thử nghiệm 3 phương án: Gom việc từ ghi chú</h1>
    <div class="taskbox"><b>Nhiệm vụ (giống nhau ở cả 3 phương án)</b><br>
      Hôm nay là Thứ Tư 02/12, bây giờ là 21:00. Trong ngày bạn đã ghi vội vài thứ vào ứng dụng ghi chú.
      Hãy dùng ứng dụng để <b>chắc chắn rằng những việc thật sự cần làm sẽ được nhắc đúng lúc, kèm đủ thông tin để làm</b>.
      Khi thấy ổn, bấm <b>Xong nhiệm vụ</b> ở cạnh màn hình.</div>
    <p>Lần lượt thử từng phương án theo thứ tự dưới đây:</p>
    <div class="hubbtns">${ORDER.map((o, i) => `<a class="btn big ${done.has(o) ? "done" : ""}" href="#${o}">${i + 1}. Phương án ${o}${done.has(o) ? " ✓" : ""}</a>`).join("")}</div>
    <p><button class="btn ghost" data-act="resetAll">↺ Đặt lại cho người thử tiếp theo</button></p>
  </div>`;
}

function facPanel() {
  const f = FACILITATOR[S.opt];
  return `<aside class="fac"><b>THÔNG TIN KIỂM THỬ: OPTION ${S.opt}</b>
    <p><u>We expect the tester to:</u><br>${esc(f.expect)}</p>
    <p><u>Watch for:</u><br>${esc(f.watch)}</p>
    <p><u>Do not explain:</u><br>${esc(f.dont)}</p></aside>`;
}

// ---------- render ----------
function render() {
  const root = document.getElementById("app");
  if (!S) { root.innerHTML = hub(); return; }
  let scr;
  if (S.screen === 3) scr = listScreen();
  else if (S.screen === 2 && S.opt === "B") scr = reviewScreen();
  else if (S.screen === 2 && S.opt === "C") scr = feedScreen();
  else scr = contextScreen();
  root.innerHTML = `<div class="stage">
    <aside class="task">
      <div class="optlabel">Phương án ${S.opt}</div>
      <div class="taskbox"><b>Nhiệm vụ</b><br>Hãy dùng ứng dụng để chắc chắn rằng những việc thật sự cần làm trong ghi chú hôm nay sẽ được <b>nhắc đúng lúc, kèm đủ thông tin để làm</b>.</div>
      <button class="btn wide" data-act="finish">Xong nhiệm vụ</button>
      <button class="btn wide ghost" data-act="restart">↺ Làm lại phương án này</button>
      <button class="btn wide ghost" data-act="home">⌂ Về trang chọn phương án</button>
    </aside>
    <div class="phone">
      <div class="statusbar">
        <span class="sb-time">${NOW_LABEL}</span>
        <span class="sb-island" aria-hidden="true"></span>
        <span class="sb-icons">84%</span>
      </div>
      <div class="screen">${scr}</div>
      <div class="homebar" aria-hidden="true"></div>
      ${S.sheet ? sheetModal() : ""}${S.edit ? editModal() : ""}${S.toast ? toastEl() : ""}
    </div>
    ${FAC ? facPanel() : ""}
  </div>`;
}

// ---------- hành động ----------
const ACT = {
  go: (id) => { S.screen = Number(id); S.bStopped = false; document.querySelector(".screen")?.scrollTo(0, 0); },
  home: () => { location.hash = ""; },
  restart: () => { S = freshState(S.opt); },
  finish: () => { const d = doneSet(); d.add(S.opt); saveDone(d); location.hash = ""; },
  resetAll: () => { sessionStorage.removeItem("doneOpts"); },
  toggleSrc: (id) => { S.open[id] = !S.open[id]; },

  // form tạo việc
  openSheet: (noteId) => { S.sheet = { noteId: noteId || null, title: noteId ? noteById(noteId).text : "", due: "", remind: "", info: "", ai: null, prev: null }; },
  closeSheet: () => { S.sheet = null; },
  aiSuggest: () => {
    const sh = S.sheet;
    const did = NOTE_TO_DRAFT[sh.noteId];
    sh.prev = { title: sh.title, due: sh.due, remind: sh.remind, info: sh.info };
    if (!did) { sh.ai = "none"; return; }
    const d = draftById(did);
    Object.assign(sh, { title: d.title, due: d.due, remind: d.remind, info: d.info, ai: did });
  },
  dropSuggest: () => { const sh = S.sheet; if (sh.prev) Object.assign(sh, sh.prev); sh.ai = null; },
  saveSheet: () => {
    const sh = S.sheet;
    if (!sh.title.trim()) { showToast("Hãy nhập tên việc trước khi lưu"); return; }
    const d = sh.ai && sh.ai !== "none" ? draftById(sh.ai) : null;
    pushUndo("Đã thêm việc");
    S.items.push({
      id: "u" + Date.now(), fromNote: sh.noteId, status: "added",
      title: sh.title, due: sh.due, remind: sh.remind, info: sh.info,
      order: d ? d.order : 99,
      conf: d ? d.conf : null, note: d ? d.note : null, missing: d ? d.missing : null,
      sources: d ? d.sources : sh.noteId ? [sh.noteId] : [], hl: d ? d.hl : {},
    });
    S.sheet = null;
  },

  // sửa (dùng chung)
  edit: (id) => { const it = S.items.find((i) => i.id === id); S.edit = { id, title: it.title, due: it.due, remind: it.remind, info: it.info }; },
  closeEdit: () => { S.edit = null; },
  saveEdit: () => {
    pushUndo("Đã lưu thay đổi");
    const it = S.items.find((i) => i.id === S.edit.id);
    FIELDS.forEach((f) => { it[f] = S.edit[f]; });
    S.edit = null;
  },
  del: (id) => {
    pushUndo("Đã xoá việc");
    // B: xoá = bỏ mục nháp · C: xoá = huỷ nhắc · A: xoá hẳn
    S.items.find((i) => i.id === id).status = S.opt === "B" ? "rejected" : S.opt === "C" ? "undone" : "deleted";
  },
  undo: () => { if (S.undo) { S.items = S.undo.items; S.undo = null; } S.toast = null; },

  // Option B
  approve: (id) => { pushUndo("Đã duyệt"); S.items.find((i) => i.id === id).status = "approved"; },
  unapprove: (id) => { pushUndo("Đã huỷ duyệt"); S.items.find((i) => i.id === id).status = "pending"; },
  reject: (id) => { pushUndo("Đã bỏ mục này"); S.items.find((i) => i.id === id).status = "rejected"; },
  restorePending: (id) => { pushUndo("Đã khôi phục"); S.items.find((i) => i.id === id).status = "pending"; },
  stopB: () => { S.screen = 1; S.bStopped = true; showToast("Đã lưu hộp duyệt — các mục chưa duyệt vẫn chờ bạn"); },

  // Option C
  cancelAuto: (id) => { pushUndo("Đã huỷ nhắc"); S.items.find((i) => i.id === id).status = "undone"; },
  reAuto: (id) => { pushUndo("Đã đặt lại nhắc"); S.items.find((i) => i.id === id).status = "auto"; },
  askYes: (id) => { pushUndo("Đã đặt nhắc"); S.items.find((i) => i.id === id).status = "approved"; },
  askNo: (id) => { pushUndo("Đã bỏ qua"); S.items.find((i) => i.id === id).status = "rejected"; },
  reAsk: (id) => { pushUndo("AI sẽ hỏi lại"); S.items.find((i) => i.id === id).status = "ask"; },
  cancelAll: () => {
    pushUndo("Đã huỷ tất cả nhắc AI vừa đặt");
    S.items.forEach((i) => { if (i.status === "auto" || i.status === "approved") i.status = "undone"; });
  },
  togglePause: () => { S.paused = !S.paused; showToast(S.paused ? "AI đã tạm dừng tự đặt nhắc" : "AI tiếp tục tự đặt nhắc"); },
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act;
  if (!ACT[act]) return;
  if (el.tagName !== "INPUT") e.preventDefault();
  syncInputs();
  if (S && act !== "undo") S.toast = null;
  ACT[act](el.dataset.id, el);
  render();
});

function route() {
  const h = location.hash.replace("#", "").toUpperCase();
  S = ["A", "B", "C"].includes(h) ? freshState(h) : null;
  render();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
