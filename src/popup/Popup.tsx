import React, { useMemo, useState } from "react";
import type { WordCard } from "../shared/types";
import { WORDS } from "../shared/words";
import { randomIndex } from "../shared/random";
import { addToJar, getJar } from "../shared/storage";

function openJarPage() {
  if (typeof chrome !== "undefined" && chrome.runtime?.openOptionsPage) {
    chrome.runtime.openOptionsPage();
    return;
  }
  // Dev fallback:
  window.open("/options.html", "_blank");
}

export function Popup() {
  const [showMeaning, setShowMeaning] = useState(false);
  const [lastIdx, setLastIdx] = useState<number | undefined>(undefined);
  const [toast, setToast] = useState<string>("");
  const [jarCount, setJarCount] = useState<number>(0);

  const current: WordCard = useMemo(() => {
    const idx = randomIndex(WORDS.length, lastIdx);
    // NOTE: useMemo runs during render; lastIdx update is handled by Next button.
    return WORDS[idx]!;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastIdx]);

  async function refreshJarCount() {
    const jar = await getJar();
    setJarCount(jar.length);
  }

  React.useEffect(() => {
    refreshJarCount();
  }, []);

  function nextCard() {
    setShowMeaning(false);
    const idx = WORDS.findIndex((w) => w.id === current.id);
    setLastIdx(idx);
    setToast("");
  }

  async function throwIntoJar() {
    const res = await addToJar(current);
    await refreshJarCount();
    setToast(res.added ? "Thrown into your jar." : "Already in your jar.");
  }

  return (
    <>
      <div className="header">
        <div className="title">Random German flashcards</div>
        <div className="pill">Jar: {jarCount}</div>
      </div>

      <div className="card" role="group" aria-label="Flashcard">
        <div className="de">{current.de}</div>

        {showMeaning ? (
          <>
            <p className="en">{current.en}</p>
            {(current.exampleDe || current.exampleEn) && (
              <div className="example">
                {current.exampleDe && <div>DE: “{current.exampleDe}”</div>}
                {current.exampleEn && <div>EN: “{current.exampleEn}”</div>}
              </div>
            )}
          </>
        ) : (
          <p className="en muted">Tap “Flip” to reveal meaning</p>
        )}

        <div className="meta">
          {current.partOfSpeech && <span className="pill">{current.partOfSpeech}</span>}
          <span className="pill">{WORDS.length} words</span>
        </div>

        <div className="actions">
          <button className="primary" onClick={() => setShowMeaning((s) => !s)}>
            {showMeaning ? "Hide" : "Flip"}
          </button>
          <button className="success" onClick={throwIntoJar}>
            Throw into Jar
          </button>
        </div>

        <div className="row">
          <button onClick={nextCard}>Next</button>
          <button onClick={openJarPage}>Open Jar</button>
        </div>

        <div className="toast" aria-live="polite">
          {toast}
        </div>
      </div>
    </>
  );
}

