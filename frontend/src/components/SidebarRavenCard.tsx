/*
 * Gotik temanın sidebar karakteri. Sakura'daki kedinin aksine tıklanmaz ve
 * durum tutmaz — gotik temada başarım katmanı olmadığı için etkileşimli
 * easter-egg'ler de yok. Yerleşim sınıfları kediyle ortak, böylece iki tema
 * arasında sidebar'ın yüksekliği ve hizası değişmiyor.
 */
export function SidebarRavenCard() {
  return (
    <section className="sidebar-mood-card sidebar-raven-card">
      <div className="sidebar-raven-frame">
        <svg
          className="sidebar-mood-cat sidebar-raven"
          viewBox="0 0 240 210"
          role="img"
          aria-label="MioDesk kuzgunu"
        >
          <ellipse className="raven-shadow" cx="120" cy="190" rx="58" ry="10" />

          <g className="raven-body">
            {/* gövde */}
            <path
              className="raven-torso"
              d="M92 178c-10-20-14-45-7-67 7-24 26-42 49-44 20-2 36 10 42 28 8 24 2 51-12 71-10 14-25 20-40 20-12 0-25-2-32-8Z"
            />
            {/* kanat */}
            <path
              className="raven-wing"
              d="M136 74c18-6 36 2 48 16-16-2-30 0-42 8-8 6-12 14-12 24-4-16-2-34 6-48Z"
            />
            {/* kuyruk */}
            <path
              className="raven-tail"
              d="M88 88c-12-6-26-4-36 4 12 0 22 4 30 12 6 6 8 14 8 22 2-14 2-28-2-38Z"
            />
            {/* gaga */}
            <path className="raven-beak" d="M80 72 44 66l34 16Z" />
            {/* göz */}
            <circle className="raven-eye" cx="94" cy="70" r="8" />
            <circle className="raven-eye-glint" cx="97" cy="67" r="2.6" />
            {/* baş tüyleri */}
            <path className="raven-crest" d="M104 48c10-8 24-8 34 0-12-4-24-4-34 0Z" />
          </g>

          {/* mum ışığı kıvılcımları */}
          <g className="raven-embers" aria-hidden="true">
            <circle cx="176" cy="52" r="3" />
            <circle cx="62" cy="44" r="2.2" />
            <circle cx="188" cy="118" r="2" />
          </g>
        </svg>
      </div>

      <div className="sidebar-mood-quote-card sidebar-raven-quote">
        <p>Kütüphane gece yarısı kapanıyor</p>
        <span aria-hidden="true">†</span>
      </div>
    </section>
  );
}
