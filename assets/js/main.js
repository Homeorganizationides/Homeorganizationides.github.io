// Hide ad slots that stay unfilled (no iframe loaded) after 8 seconds,
// so an unfilled slot collapses instead of leaving a permanent blank gap.
window.addEventListener('load', function () {
  setTimeout(function () {
    document.querySelectorAll('.ad-slot').forEach(function (slot) {
      if (!slot.querySelector('iframe')) {
        slot.style.display = 'none';
      }
    });
  }, 8000);
});
