const nextScene = { night: 'day', day: 'night' };
const page = document.documentElement;
const switcher = document.querySelector('#landscape');
const themeColor = document.querySelector('meta[name="theme-color"]');

function showScene(current) {
  page.dataset.scene = current;
  document.dispatchEvent(new Event('scenechange'));
  const next = nextScene[current];
  switcher.title = `Switch to ${next} (currently ${current})`;
  switcher.setAttribute('aria-label', switcher.title);
  themeColor.content = getComputedStyle(page).getPropertyValue('--ink').trim();
}

switcher.addEventListener('click', () => {
  showScene(nextScene[page.dataset.scene]);
  try {
    localStorage.setItem('landscape', page.dataset.scene);
  } catch {
    // Saving the preference is optional.
  }
});

showScene(page.dataset.scene || 'night');
switcher.hidden = false;
