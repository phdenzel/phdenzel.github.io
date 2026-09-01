/* Renders a QR code into the title-slide link.
 *
 * The target element is itself the <a href>, so the code is both scannable and
 * clickable, and the URL lives in exactly one place: index.org, where a talk is
 * configured. qrcodejs renders INTO the element it is handed, so wrapping an
 * inner <a> would leave that anchor empty and unclickable.
 *
 * If qrcodejs fails to load the link still works; it is just not visible.
 *
 * Requires qrcodejs, loaded via REVEAL_HEAD_PREAMBLE.
 */
(function () {
  function render() {
    var el = document.getElementById('title-qrcode');
    if (!el || !window.QRCode || el.dataset.rendered) { return; }
    var url = el.getAttribute('href');
    if (!url) { return; }
    new QRCode(el, {
      text: url,
      width: 208, height: 208,          /* 2x the CSS size, for crispness */
      colorDark: '#000000',
      colorLight: '#ffffff',
      /* Level M, not H: this URL is ~58 chars and H would pack the symbol
         too densely to scan reliably at 104 px from the back of a room. */
      correctLevel: QRCode.CorrectLevel.M
    });
    el.dataset.rendered = '1';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
