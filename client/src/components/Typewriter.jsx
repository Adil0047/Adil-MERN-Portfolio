import { useEffect, useMemo, useState } from "react";

const TYPE_DELAY = 45;
const DELETE_DELAY = 45;
const COMPLETE_PAUSE = 1500;
const NEXT_PHRASE_PAUSE = 350;

const initialAnimation = {
  phraseIndex: 0,
  text: "",
  phase: "typing",
};

export default function Typewriter({ phrases = [] }) {
  const items = useMemo(
    () => phrases
      .filter((phrase) => typeof phrase === "string")
      .map((phrase) => phrase.trim())
      .filter(Boolean),
    [phrases],
  );
  const itemsKey = items.join("\u0000");
  const [animation, setAnimation] = useState(initialAnimation);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(media.matches);

    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    setAnimation(initialAnimation);
  }, [itemsKey]);

  useEffect(() => {
    if (!items.length || reducedMotion) return undefined;

    const phraseIndex = animation.phraseIndex % items.length;
    const currentPhrase = items[phraseIndex];
    const phraseComplete = animation.text === currentPhrase;
    const phraseEmpty = animation.text.length === 0;
    let delay = animation.phase === "deleting" ? DELETE_DELAY : TYPE_DELAY;

    if (animation.phase === "typing" && phraseComplete) delay = COMPLETE_PAUSE;
    if (animation.phase === "deleting" && phraseEmpty) delay = NEXT_PHRASE_PAUSE;

    const timer = window.setTimeout(() => {
      setAnimation((current) => {
        const activePhraseIndex = current.phraseIndex % items.length;
        const activePhrase = items[activePhraseIndex];

        if (current.phase === "typing" && current.text === activePhrase) {
          return { ...current, phase: "deleting" };
        }

        if (current.phase === "deleting" && current.text.length === 0) {
          return {
            phraseIndex: (activePhraseIndex + 1) % items.length,
            text: "",
            phase: "typing",
          };
        }

        return {
          ...current,
          text: current.phase === "deleting"
            ? current.text.slice(0, -1)
            : activePhrase.slice(0, current.text.length + 1),
        };
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [animation, items, reducedMotion]);

  if (!items.length) return null;

  const visibleText = reducedMotion ? items[0] : animation.text;
  const longestPhrase = Math.max(...items.map((phrase) => phrase.length));

  return (
    <span
      className="typewriter"
      aria-label={reducedMotion ? items[0] : items.join(", ")}
      style={{ "--typewriter-width": `${longestPhrase}ch` }}
    >
      <span className="typewriter__text" aria-hidden="true">
        {visibleText || "\u00A0"}
      </span>
      <span className="typewriter__cursor" aria-hidden="true" />
    </span>
  );
}
