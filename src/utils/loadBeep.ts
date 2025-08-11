import gravitationalBepp from '../assets/audios/gravitational_beep.mp3';

export function loadBeep() {
  const audio = new Audio(gravitationalBepp);
  audio.load();

  return () => {
    audio.play();
  };
}