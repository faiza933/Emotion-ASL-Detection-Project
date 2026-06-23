// === FILE: aslGestures.js ===
import * as fp from "fingerpose";

export const aslGestures = [];

// Helper: Semua jari full curl
const fullCurlAll = (gesture) => {
  [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky].forEach((f) => {
    gesture.addCurl(f, fp.FingerCurl.FullCurl, 1.0);
  });
  return gesture;
};

// === A ===
const A = new fp.GestureDescription("A");
A.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
[fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky].forEach((f) => {
  A.addCurl(f, fp.FingerCurl.FullCurl, 1.0);
  A.addCurl(f, fp.FingerCurl.HalfCurl, 0.5);
});
aslGestures.push(A);

// === B ===
const B = new fp.GestureDescription("B");
B.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
[fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky].forEach((f) => {
  B.addCurl(f, fp.FingerCurl.NoCurl, 1.0);
  B.addCurl(f, fp.FingerCurl.HalfCurl, 0.5);
});
aslGestures.push(B);

// === C ===
const C = new fp.GestureDescription("C");
[fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky].forEach((f) => {
  C.addCurl(f, fp.FingerCurl.FullCurl, 1.0);
  C.addCurl(f, fp.FingerCurl.HalfCurl, 0.5);
});
aslGestures.push(C);


// Tambahkan huruf D - Z di sini (struktur sama)

// === Space ===
const Space = new fp.GestureDescription("space");
[fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky].forEach((f) => {
  Space.addCurl(f, fp.FingerCurl.NoCurl, 1.0);
  Space.addCurl(f, fp.FingerCurl.HalfCurl, 0.5);
});
Space.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);
Space.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 0.5);
aslGestures.push(Space);

// === Delete ===
const Delete = new fp.GestureDescription("delete");
[fp.Finger.Index, fp.Finger.Middle].forEach((f) => {
  Delete.addCurl(f, fp.FingerCurl.NoCurl, 1.0);
  Delete.addCurl(f, fp.FingerCurl.HalfCurl, 0.5);
});
[fp.Finger.Ring, fp.Finger.Pinky].forEach((f) => {
  Delete.addCurl(f, fp.FingerCurl.FullCurl, 1.0);
  Delete.addCurl(f, fp.FingerCurl.HalfCurl, 0.5);
});
Delete.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
Delete.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 0.5);
aslGestures.push(Delete);


// === FILE: tts.js ===
export function speak(text) {
  const synth = window.speechSynthesis;
  if (!synth) return;

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.pitch = 1;
  utter.rate = 0.95;
  utter.volume = 1;

  synth.cancel();
  synth.speak(utter);
}