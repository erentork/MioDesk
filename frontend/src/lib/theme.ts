import { useSyncExternalStore } from "react";

export type ThemeName = "sakura" | "gothic";

export const THEME_STORAGE_KEY = "miodesk_theme";
export const THEME_CHANGE_EVENT = "miodesk:theme-changed";

export interface ThemeDefinition {
  id: ThemeName;
  label: string;
  /* Tema seçicilerdeki renk noktası. */
  swatch: string;
}

export const THEMES: ThemeDefinition[] = [
  { id: "sakura", label: "Sakura", swatch: "#ee6f94" },
  { id: "gothic", label: "Gotik", swatch: "#8c1c2b" },
];

const THEME_IDS = THEMES.map((theme) => theme.id);

function isThemeName(value: string | null): value is ThemeName {
  return value !== null && (THEME_IDS as string[]).includes(value);
}

/*
 * Kalıcı tercih. Ayarlar'da "Tercihleri Kaydet"e basılınca yazılır.
 * Kaldırılan lavanta/nane temaları kayıtlı kalmış olabilir; isThemeName artık
 * onları tanımadığı için bu kullanıcılar sessizce sakura'ya döner.
 */
export function readStoredTheme(): ThemeName {
  if (typeof window === "undefined") return "sakura";

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeName(stored) ? stored : "sakura";
  } catch {
    return "sakura";
  }
}

/*
 * O an ekranda geçerli olan tema. Kaynak DOM'dur, çünkü Ayarlar sayfası
 * kaydetmeden önce canlı önizleme yapıyor; kayıtlı değere bakarsak önizleme
 * sırasında başarım katmanı temayla tutarsız kalırdı.
 */
export function readActiveTheme(): ThemeName {
  if (typeof document === "undefined") return "sakura";

  const active = document.documentElement.dataset.theme ?? null;
  return isThemeName(active) ? active : readStoredTheme();
}

/*
 * Gotik tema başarım katmanını tamamen kapatır: panel, bildirim, tıklama
 * sayaçları ve gizli bulmacalar render edilmez. Pop-up görselleri (devamsızlık
 * köpeği, görev tamamlama kedisi) görünmeye devam eder, yalnızca arkalarındaki
 * başarım kaydı çağrılmaz. Diğer temalarda hiçbir davranış değişmez.
 */
export function themeHasAchievements(theme: ThemeName): boolean {
  return theme !== "gothic";
}

/* Ekrana uygular, kaydetmez. Ayarlar'daki canlı önizleme bunu kullanır. */
export function previewTheme(theme: ThemeName) {
  if (typeof document === "undefined") return;

  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: { theme } }));
}

/* Hem uygular hem kaydeder. Giriş ekranındaki seçici ve kaydetme bunu kullanır. */
export function applyTheme(theme: ThemeName) {
  previewTheme(theme);

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* Depolama kapalıysa tema yine de bu oturumda uygulanır. */
  }
}

/* Uygulama açılışında, React monte olmadan önce çağrılır. */
export function initTheme() {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = readStoredTheme();
}

function subscribe(onChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  /* Başka bir sekmede tema değişirse burası da güncellensin. */
  window.addEventListener("storage", onChange);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useTheme(): ThemeName {
  return useSyncExternalStore(subscribe, readActiveTheme, () => "sakura");
}

/* Başarımlı özellikleri koşullamak için kısayol. */
export function useAchievementsEnabled(): boolean {
  return themeHasAchievements(useTheme());
}

export function useIsGothic(): boolean {
  return useTheme() === "gothic";
}
