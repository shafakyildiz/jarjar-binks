import React, { useEffect, useMemo, useState } from "react";
import type { WordCard } from "../shared/types";
import { clearJar, getJar, removeFromJar } from "../shared/storage";

export function Jar() {
  const [jar, setJar] = useState<WordCard[]>([]);
  const [q, setQ] = useState("");

  async function refresh() {
    const items = await getJar();
    setJar(items);
  }

  useEffect(() => {
    refresh();
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return jar;
    return jar.filter((c) => `${c.de} ${c.en} ${c.partOfSpeech ?? ""}`.toLowerCase().includes(query));
  }, [jar, q]);

  async function onRemove(id: string) {
    await removeFromJar(id);
    await refresh();
  }

  async function onClearAll() {
    const ok = confirm("Clear your entire jar?");
    if (!ok) return;
    await clearJar();
    await refresh();
  }

  return (
    <div className="jarWrap">
      <div className="header">
        <div>
          <div style={{ fontWeight: 800, fontSize: 18 }}>Your Jar</div>
          <div className="title">Saved flashcards you liked</div>
        </div>
        <div className="pill">{jar.length} saved</div>
      </div>

      <div className="toolbar">
        <input
          type="search"
          placeholder="Search (e.g. “verb”, “house”, “gehen”)"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="danger" onClick={onClearAll} disabled={jar.length === 0}>
          Clear all
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>
            {jar.length === 0 ? "Your jar is empty." : "No matches."}
          </div>
          <div className="title">
            {jar.length === 0
              ? "Go back to the popup and tap “Throw into Jar” on cards you like."
              : "Try a different search."}
          </div>
        </div>
      ) : (
        <div className="list">
          {filtered.map((c) => (
            <div key={c.id} className="jarItem">
              <div className="jarItemTop">
                <div>
                  <p className="jarDe">{c.de}</p>
                  <p className="jarEn">
                    {c.en}
                    {c.partOfSpeech ? ` · ${c.partOfSpeech}` : ""}
                  </p>
                </div>
                <button className="danger" onClick={() => onRemove(c.id)}>
                  Remove
                </button>
              </div>
              {(c.exampleDe || c.exampleEn) && (
                <div className="example">
                  {c.exampleDe && <div>DE: “{c.exampleDe}”</div>}
                  {c.exampleEn && <div>EN: “{c.exampleEn}”</div>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

