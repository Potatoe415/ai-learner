// Mascots are illustrations in public/mascots/<id>-<mood>.webp, cut by scripts/cut_mascots.py from the
// generated sheets in RAW_content/generated-mascotts/ (one 5 x 5 sheet per mood, as on Petit Path).
// Loop = lantern (lesson guide), Plug = mechanic bot, Ward = owl, Cap = fox, Nimbus = cloud (main trail mascot).

export type LoopMood = "happy" | "think" | "oops" | "cheer";

// The sheets have 3 moods: normal, happy, sad.
const SHEET_MOOD: Record<LoopMood, "normal" | "happy" | "sad"> = { happy: "normal", think: "normal", oops: "sad", cheer: "happy" };

const CHARACTERS = {
  Loop: { img: "lantern", alt: "Loop, the guide" },
  Plug: { img: "mechanic-bot", alt: "Plug, the Workshop engineer" },
  Ward: { img: "owl", alt: "Ward, the Fortress guardian" },
  Cap: { img: "fox", alt: "Cap, the Field pilot" },
  Nimbus: { img: "cloud", alt: "Nimbus, the cloud who lights the trail" },
};

const LOOP_LABELS: Record<LoopMood, string> = {
  happy: "Loop, the guide",
  think: "Loop is thinking",
  oops: "Loop says oops",
  cheer: "Loop is celebrating",
};

function Character({ who, size = 120, mood }: { who: keyof typeof CHARACTERS; size?: number; mood?: LoopMood }) {
  const c = CHARACTERS[who];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      data-id={`character-${who.toLowerCase()}`}
      data-mood={mood}
      className="character"
      src={`/mascots/${c.img}-${SHEET_MOOD[mood ?? "happy"]}.webp`}
      alt={who === "Loop" && mood ? LOOP_LABELS[mood] : c.alt}
      width={size}
      height={size}
      style={{ display: "block", width: size, height: size, objectFit: "contain" }}
    />
  );
}

export function Loop({ size = 120, mood = "happy" }: { size?: number; mood?: LoopMood }) {
  return <Character who="Loop" size={size} mood={mood} />;
}

export function Nimbus({ size = 120 }: { size?: number }) {
  return <Character who="Nimbus" size={size} />;
}

/** The guide of a module (`CourseModule["mascot"]` in lib/curriculum.ts). */
export function ModuleMascot({ who, size = 120, mood }: { who: "Plug" | "Ward" | "Cap" | "Loop"; size?: number; mood?: LoopMood }) {
  return <Character who={who} size={size} mood={mood} />;
}
