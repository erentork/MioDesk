/*
 * Ana sayfanın gotik maskotu. Kedinin aksine tıklanmaz ve sayaç tutmaz —
 * gotik temada başarım katmanı yok. Sidebar'daki kuzgunla aynı karakterin
 * daha büyük, kanadı açık duruşu.
 */
export function DashboardRavenMascot() {
  return (
    <div className="dashboard-raven-mascot" aria-hidden="true">
      <svg className="dashboard-raven-svg" viewBox="0 0 220 190" role="img" aria-label="MioDesk kuzgunu">
        <ellipse className="draven-shadow" cx="112" cy="172" rx="56" ry="9" />

        <g className="draven-figure">
          {/* kuyruk */}
          <path
            className="draven-tail"
            d="M74 96c-14-8-32-6-44 4 15 0 27 5 36 14 7 7 10 16 10 26 4-16 4-33 -2-44Z"
          />
          {/* gövde */}
          <path
            className="draven-torso"
            d="M96 166c-12-22-16-49-8-73 8-26 30-45 56-47 22-2 40 11 47 31 9 26 2 56-13 78-11 15-27 22-44 22-13 0-28-2-38-11Z"
          />
          {/* kanat */}
          <path
            className="draven-wing"
            d="M146 66c20-7 40 2 53 18-18-2-33 0-46 9-9 6-14 15-14 26-4-18-2-38 7-53Z"
          />
          {/* gaga */}
          <path className="draven-beak" d="M84 62 44 55l38 18Z" />
          {/* göz */}
          <circle className="draven-eye" cx="99" cy="60" r="7.5" />
          <circle className="draven-glint" cx="102" cy="57" r="2.4" />
          {/* baş tüyleri */}
          <path className="draven-crest" d="M110 36c11-9 26-9 37 0-13-4-25-4-37 0Z" />
        </g>

        {/* mum ışığı kıvılcımları */}
        <g className="draven-embers">
          <circle cx="184" cy="48" r="3.2" />
          <circle cx="60" cy="34" r="2.4" />
          <circle cx="196" cy="118" r="2.2" />
        </g>
      </svg>
    </div>
  );
}
