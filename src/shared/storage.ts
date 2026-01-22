import type { WordCard } from "./types";

const JAR_KEY = "jarCards";

type JarStore = {
  [JAR_KEY]?: WordCard[];
};

function hasChromeStorage(): boolean {
  // `chrome` exists in extensions; Vite dev may not have it.
  return typeof chrome !== "undefined" && !!chrome.storage?.local;
}

export async function getJar(): Promise<WordCard[]> {
  if (hasChromeStorage()) {
    const data = (await chrome.storage.local.get([JAR_KEY])) as JarStore;
    return Array.isArray(data[JAR_KEY]) ? (data[JAR_KEY] as WordCard[]) : [];
  }

  // Dev fallback
  const raw = localStorage.getItem(JAR_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WordCard[]) : [];
  } catch {
    return [];
  }
}

async function setJar(next: WordCard[]): Promise<void> {
  if (hasChromeStorage()) {
    await chrome.storage.local.set({ [JAR_KEY]: next });
    return;
  }
  localStorage.setItem(JAR_KEY, JSON.stringify(next));
}

export async function addToJar(card: WordCard): Promise<{ added: boolean }> {
  const jar = await getJar();
  const exists = jar.some((c) => c.id === card.id);
  if (exists) return { added: false };
  await setJar([card, ...jar]);
  return { added: true };
}

export async function removeFromJar(id: string): Promise<void> {
  const jar = await getJar();
  await setJar(jar.filter((c) => c.id !== id));
}

export async function clearJar(): Promise<void> {
  await setJar([]);
}

