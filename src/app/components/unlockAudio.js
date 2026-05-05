// iOS silent switch fix: route the AudioContext's own stream through an <audio>
// element. This ties the context to AVAudioSessionCategoryPlayback, bypassing
// the hardware mute switch. A separate Audio(url).play() doesn't help because
// it doesn't touch the AudioContext's session category.
export function unlockIOSAudio(audioCtx) {
  try {
    const dest = audioCtx.createMediaStreamDestination();
    const src = audioCtx.createBufferSource();
    src.buffer = audioCtx.createBuffer(1, 1, audioCtx.sampleRate);
    src.connect(dest);
    const el = document.createElement('audio');
    el.srcObject = dest.stream;
    el.play().then(() => src.start()).catch(() => {});
  } catch (e) {}
}
