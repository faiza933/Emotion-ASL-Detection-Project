// === FILE: tts.js ===
export function speak(text) {
  const synth = window.speechSynthesis;
  if (!synth) return;

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.pitch = 1;
  utter.rate = 0.95;
  utter.volume = 1;

  synth.cancel(); // stop previous
  synth.speak(utter);
}