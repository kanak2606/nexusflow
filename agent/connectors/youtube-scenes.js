export function splitScriptIntoScenes(script = "", maxSecondsPerScene = 6) {
  const sentences = String(script).split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
  const scenes = sentences.map((text, index) => ({
    scene: index + 1,
    durationSec: maxSecondsPerScene,
    narration: text
  }));
  return {
    totalScenes: scenes.length,
    totalDurationSec: scenes.length * maxSecondsPerScene,
    scenes
  };
}
