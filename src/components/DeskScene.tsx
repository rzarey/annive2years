interface DeskSceneProps {
  isBookOpen: boolean;
}

function CoffeeCupSvg() {
  return (
    <svg
      viewBox="0 0 180 180"
      className="w-full h-full drop-shadow-[10px_16px_20px_rgba(10,2,4,0.62)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="saucerGrad" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#fdf8f1" />
          <stop offset="68%" stopColor="#ebe0d2" />
          <stop offset="100%" stopColor="#cfc0ae" />
        </radialGradient>
        <radialGradient id="saucerWell" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#bcae9b" stopOpacity="0.65" />
          <stop offset="85%" stopColor="#dfd3c4" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#f5ede3" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cupRim" cx="38%" cy="34%" r="65%">
          <stop offset="0%" stopColor="#fffcf7" />
          <stop offset="72%" stopColor="#ede2d4" />
          <stop offset="100%" stopColor="#cbbba8" />
        </radialGradient>
        <radialGradient id="cremaGrad" cx="46%" cy="44%" r="54%">
          <stop offset="0%" stopColor="#b87e4b" />
          <stop offset="48%" stopColor="#7b4522" />
          <stop offset="88%" stopColor="#43200f" />
          <stop offset="100%" stopColor="#2c1207" />
        </radialGradient>
      </defs>

      {/* Tatakan (Saucer) */}
      <circle cx="90" cy="90" r="78" fill="url(#saucerGrad)" />
      <circle
        cx="90"
        cy="90"
        r="76"
        fill="none"
        stroke="#c9a252"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <circle cx="90" cy="90" r="52" fill="url(#saucerWell)" />

      {/* Bayangan cangkir di atas tatakan */}
      <ellipse cx="95" cy="96" rx="45" ry="44" fill="#2a0a0e" fillOpacity="0.22" />

      {/* Gagang cangkir */}
      <path
        d="M126 112 C145 122, 152 106, 136 93"
        fill="none"
        stroke="#ede2d4"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M127 111 C143 119, 148 106, 135 95"
        fill="none"
        stroke="#cbbba8"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Badan & bibir cangkir */}
      <circle cx="90" cy="90" r="45" fill="url(#cupRim)" />
      <circle
        cx="90"
        cy="90"
        r="41.5"
        fill="none"
        stroke="#d8c9b8"
        strokeWidth="1"
      />

      {/* Kopi & crema hangat */}
      <circle cx="90" cy="90" r="37.5" fill="url(#cremaGrad)" />

      {/* Pusaran busa crema halus */}
      <path
        d="M72 78 C84 68, 108 72, 110 88 C112 103, 92 112, 78 103 C68 97, 72 82, 85 83"
        fill="none"
        stroke="#ddb182"
        strokeOpacity="0.38"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="78"
        cy="76"
        rx="8"
        ry="4.5"
        transform="rotate(-28 78 76)"
        fill="#f2d5b2"
        fillOpacity="0.24"
      />
    </svg>
  );
}

function FountainPenSvg() {
  return (
    <svg
      viewBox="0 0 260 64"
      className="w-full h-full drop-shadow-[6px_12px_16px_rgba(10,2,4,0.58)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="penBarrel" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3c2a2e" />
          <stop offset="35%" stopColor="#1b1013" />
          <stop offset="75%" stopColor="#0f0709" />
          <stop offset="100%" stopColor="#2a1a1e" />
        </linearGradient>
        <linearGradient id="brassGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f5db94" />
          <stop offset="45%" stopColor="#c9a252" />
          <stop offset="80%" stopColor="#8a621c" />
          <stop offset="100%" stopColor="#d9b466" />
        </linearGradient>
        <linearGradient id="nibGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fae4a6" />
          <stop offset="55%" stopColor="#cfa44f" />
          <stop offset="100%" stopColor="#855e18" />
        </linearGradient>
      </defs>

      {/* Ujung pena (Nib) di kiri */}
      <path d="M10 32 L38 24 L42 32 L38 40 Z" fill="url(#nibGold)" />
      <line x1="12" y1="32" x2="32" y2="32" stroke="#3d2408" strokeWidth="1" />
      <circle cx="30" cy="32" r="1.5" fill="#3d2408" />

      {/* Leher pegangan (Grip section) */}
      <path d="M38 24 L68 22 L68 42 L38 40 Z" fill="url(#penBarrel)" />
      <rect x="66" y="21" width="6" height="22" rx="1" fill="url(#brassGold)" />

      {/* Badan utama pena */}
      <path
        d="M72 21 L226 23 C234 23.5, 238 27, 238 32 C238 37, 234 40.5, 226 41 L72 43 Z"
        fill="url(#penBarrel)"
      />

      {/* Cincin kuningan & tutup belakang */}
      <rect x="138" y="21.5" width="4" height="21" fill="url(#brassGold)" />
      <rect x="218" y="22.8" width="5" height="18.4" fill="url(#brassGold)" />

      {/* Klip saku kuningan */}
      <path
        d="M142 22 L212 20 C216 20, 218 22, 218 24 C218 26, 215 26.5, 210 26 L142 25 Z"
        fill="url(#brassGold)"
      />

      {/* Kilau tipis di badan pena */}
      <line
        x1="78"
        y1="26"
        x2="214"
        y2="27"
        stroke="#ffffff"
        strokeOpacity="0.16"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DeskScene({ isBookOpen }: DeskSceneProps) {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 desk-wood-surface"
      aria-hidden="true"
    >
      <div className={`desk-camera-layer${isBookOpen ? ' is-zoomed' : ''}`}>
        {/* Permukaan meja kayu gelap hangat di tepi */}
        <div className="absolute inset-0 desk-wood-surface" />

        {/* Taplak meja linen burgundy/anggur vintage */}
        <div className="desk-tablecloth" />

        {/* Table runner linen/renda krem tipis memanjang di tengah */}
        <div className="desk-table-runner" />

        {/* Properti Meja — Kiri Atas: Cangkir kopi keramik krem di atas tatakan */}
        <div className="absolute -top-4 -left-4 sm:top-[3%] sm:left-[2.5%] w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 opacity-95">
          <CoffeeCupSvg />
        </div>

        {/* Properti Meja — Kiri Bawah: Mawar kering, prangko vintage, klip emas */}
        <div className="hidden sm:block absolute bottom-[8%] left-[1.5%] md:left-[2.5%] w-16 md:w-20 rotate-[-14deg] opacity-90 drop-shadow-[0_10px_16px_rgba(12,2,4,0.55)]">
          <img src="/assets/decor/postage-stamp.png" alt="" draggable={false} className="w-full h-auto" />
        </div>
        <div className="hidden md:block absolute bottom-[18%] left-[5.5%] w-10 rotate-[26deg] opacity-90 drop-shadow-[0_6px_10px_rgba(12,2,4,0.5)]">
          <img src="/assets/decor/paperclip-gold.png" alt="" draggable={false} className="w-full h-auto" />
        </div>
        <div className="absolute -bottom-3 -left-3 sm:bottom-[1.5%] sm:left-[1%] w-24 sm:w-28 md:w-36 rotate-[12deg] opacity-95 drop-shadow-[0_12px_18px_rgba(12,2,4,0.55)]">
          <img src="/assets/decor/botanical-rose.png" alt="" draggable={false} className="w-full h-auto" />
        </div>

        {/* Properti Meja — Kanan Atas: Pena kaligrafi kuningan & pita satin */}
        <div className="hidden sm:block absolute top-[4%] right-[3%] md:right-[4%] w-16 md:w-20 rotate-[18deg] opacity-90 drop-shadow-[0_10px_14px_rgba(12,2,4,0.5)]">
          <img src="/assets/decor/satin-bow.png" alt="" draggable={false} className="w-full h-auto" />
        </div>
        <div className="absolute top-[9%] right-[-14px] sm:top-[11%] sm:right-[2%] w-36 sm:w-48 md:w-56 -rotate-[24deg] opacity-95">
          <FountainPenSvg />
        </div>

        {/* Properti Meja — Kanan Bawah: Segel lilin, bunga tekan, washi tape */}
        <div className="hidden sm:block absolute bottom-[12%] right-[3.5%] w-20 md:w-24 rotate-[15deg] opacity-90 drop-shadow-[0_10px_14px_rgba(12,2,4,0.5)]">
          <img src="/assets/decor/pressed-flower.png" alt="" draggable={false} className="w-full h-auto" />
        </div>
        <div className="hidden md:block absolute bottom-[5%] right-[9.5%] w-24 rotate-[-11deg] opacity-85 drop-shadow-[0_6px_12px_rgba(12,2,4,0.48)]">
          <img src="/assets/decor/washi-tape.png" alt="" draggable={false} className="w-full h-auto" />
        </div>
        <div className="absolute bottom-2 right-2 sm:bottom-[3%] sm:right-[2.5%] w-14 sm:w-16 md:w-20 rotate-[-8deg] opacity-95 drop-shadow-[0_12px_18px_rgba(12,2,4,0.62)]">
          <img src="/assets/decor/wax-seal-rj.png" alt="" draggable={false} className="w-full h-auto" />
        </div>

        {/* Sapuan cahaya matahari sore diagonal & vignette tepi meja */}
        <div className="desk-window-light" />
      </div>
    </div>
  );
}
