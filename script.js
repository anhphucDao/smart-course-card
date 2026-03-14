// 1. Select your button (check your HTML for the class name!)
const myBtn = document.querySelector('_______');

// 2. Add the "Ear" – listen for the click
myBtn.addEventListener('_______', () => {

  // ── BASIC ────────────────────────────────────────────

  // 3. Trigger the celebration 🎊
  // confetti() comes from the CDN <script> loaded in index.html
  confetti();

  // 4. Update the button text
  myBtn.innerText = '_______';

  // ── ADVANCED ─────────────────────────────────────────
  // Before starting: DELETE the myBtn.innerText and confetti() lines above ↑

  // 5. Show a "processing" state first
  // myBtn.innerText = 'Processing...';

  // 6. Wait, then finish enrollment and remember the user
  // setTimeout(() => {

  //   myBtn.innerText = 'Enrolled!';
  //   confetti();

  //   // Save progress to the browser's "Storage Bag" (localStorage)
  //   localStorage.setItem('_______', '_______');

  // }, _______);

});



