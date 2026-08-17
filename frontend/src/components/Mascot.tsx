import { useIsGothic } from "../lib/theme";

/*
 * Boş durum ve yükleme ekranlarının maskotu. Gotik temada kuzguna dönüşür;
 * karar burada verildiği için EmptyState kullanan her sayfa (Görevler,
 * Notlar, Dersler, Takvim...) kendiliğinden doğru karakteri gösterir.
 */
export function Mascot({ compact = false }: { compact?: boolean }) {
  const gothic = useIsGothic();
  const className = compact ? "mascot mascot-compact" : "mascot";

  if (gothic) {
    return (
      <svg
        className={`${className} mascot-raven`}
        viewBox="0 0 220 190"
        role="img"
        aria-label="MioDesk kuzgunu"
      >
        <ellipse className="mraven-shadow" cx="110" cy="170" rx="56" ry="9" />
        <path
          className="mraven-tail"
          d="M72 96c-14-8-32-6-44 4 15 0 27 5 36 14 7 7 10 16 10 26 4-16 4-33-2-44Z"
        />
        <path
          className="mraven-torso"
          d="M94 164c-12-22-16-49-8-73 8-26 30-45 56-47 22-2 40 11 47 31 9 26 2 56-13 78-11 15-27 22-44 22-13 0-28-2-38-11Z"
        />
        <path
          className="mraven-wing"
          d="M144 66c20-7 40 2 53 18-18-2-33 0-46 9-9 6-14 15-14 26-4-18-2-38 7-53Z"
        />
        <path className="mraven-beak" d="M82 62 42 55l38 18Z" />
        <circle className="mraven-eye" cx="97" cy="60" r="7.5" />
        <circle className="mraven-glint" cx="100" cy="57" r="2.4" />
        <path className="mraven-crest" d="M108 36c11-9 26-9 37 0-13-4-25-4-37 0Z" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 220 190" role="img" aria-label="MioDesk kedi maskotu">
      <ellipse cx="110" cy="169" rx="78" ry="13" fill="#f4c9cf" opacity=".55"/>
      <path d="M60 82 44 40l38 20M160 82l16-42-38 20" fill="#fffaf8" stroke="#5c4038" strokeWidth="5" strokeLinejoin="round"/>
      <path d="M52 48 63 70 76 61M168 48 157 70 144 61" fill="#ffd3dc"/>
      <path d="M53 102c0-42 25-66 57-66s57 24 57 66v28c0 29-24 48-57 48s-57-19-57-48Z" fill="#fffdfb" stroke="#5c4038" strokeWidth="5"/>
      <ellipse cx="87" cy="111" rx="6" ry="8" fill="#4d332e"/><ellipse cx="133" cy="111" rx="6" ry="8" fill="#4d332e"/>
      <path d="M104 126c4 4 8 4 12 0M110 121v5" fill="none" stroke="#5c4038" strokeWidth="4" strokeLinecap="round"/>
      <ellipse cx="73" cy="128" rx="13" ry="7" fill="#ffc3cf" opacity=".65"/><ellipse cx="147" cy="128" rx="13" ry="7" fill="#ffc3cf" opacity=".65"/>
      <path d="M62 116 25 110M63 126l-38 4M158 116l37-6M157 126l38 4" stroke="#5c4038" strokeWidth="3" strokeLinecap="round"/>
      <path d="M132 56c5-14 21-17 29-7 10-9 25-1 22 12-2 10-15 18-29 26-13-9-24-18-22-31Z" fill="#f58da8" stroke="#6e3a43" strokeWidth="4"/>
      <circle cx="157" cy="61" r="8" fill="#ffd1dc" stroke="#6e3a43" strokeWidth="3"/>
    </svg>
  );
}
