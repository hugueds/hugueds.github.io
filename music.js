const button = document.querySelector('#music');
let audio;
let timer;

function setPlaying(playing) {
  button.classList.toggle('active', playing);
  button.title = playing ? 'Stop piano melody' : 'Play piano melody';
  button.setAttribute('aria-label', button.title);
}

function stop() {
  clearTimeout(timer);
  audio.close();
  audio = null;
  setPlaying(false);
}

if (window.AudioContext) {
  button.hidden = false;
  button.addEventListener('click', () => {
    if (audio) return stop();
    audio = new AudioContext();
    setPlaying(true);
    // A short arpeggio. Each note has a soft attack and a longer decay.
    const notes = [48, 55, 64, 67, 71, 67, 64, 55, 45, 52, 60, 64, 69, 67, 64, 60];
    const start = audio.currentTime;
    notes.forEach((key, i) => {
      const time = start + i * 0.24;
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.type = 'triangle';
      tone.frequency.value = 440 * 2 ** ((key - 69) / 12);
      volume.gain.setValueAtTime(0, time);
      volume.gain.linearRampToValueAtTime(0.085, time + 0.01);
      volume.gain.exponentialRampToValueAtTime(0.0001, time + 1.6);
      tone.connect(volume).connect(audio.destination);
      tone.start(time);
      tone.stop(time + 1.6);
    });
    timer = setTimeout(stop, 5400);
  });
}
