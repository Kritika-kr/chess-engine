// src/utils/playMoveSound.ts

export const playMoveSound = (
  type:
    | "move"
    | "capture"
    | "check"
    | "checkmate"
    | "select"
    | "start"
) => {
  const audio = new Audio(
    `/sound/${type}.mp3`
  );

  audio.volume = 0.7;

  audio.play();
};