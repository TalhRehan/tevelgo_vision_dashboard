window.addEventListener("DOMContentLoaded", function() {
  function safeDate(iso) {
    if (!iso) return null;
    let s = iso.replace('Z', '');
    if (s.includes('.')) s = s.split('.')[0];
    const dt = new Date(s);
    return isNaN(dt.getTime()) ? null : dt;
  }

  document.querySelectorAll('.user-local-date').forEach(function(cell) {
    const iso = cell.getAttribute('data-timestamp');
    const dt = safeDate(iso);
    cell.textContent = dt
      ? (dt.getMonth() + 1) + '/' + dt.getDate() + '/' + dt.getFullYear()
      : 'N/A';
  });

  document.querySelectorAll('.user-local-time').forEach(function(cell) {
    const iso = cell.getAttribute('data-timestamp');
    const dt = safeDate(iso);
    if (!dt) {
      cell.textContent = 'N/A';
      return;
    }
    let h = dt.getHours();
    const m = dt.getMinutes().toString().padStart(2, '0');
    const ampm = h >= 12 ? 'pm' : 'am';
    h = h % 12;
    h = h ? h : 12;
    cell.textContent = h + ':' + m + ' ' + ampm;
  });
});
