import React from 'react';
import { IllustratedTable, SubjectId } from '../types/exam';

/* =========================================================================
   1. PIXEL MINECRAFT SKY & FLOATING VOXEL TERRAIN BACKGROUND
   ========================================================================= */
export const PixelCloudsBackground: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <linearGradient id="mcSkyGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a89f5" />
            <stop offset="25%" stopColor="#75aaff" />
            <stop offset="55%" stopColor="#b4d6ff" />
            <stop offset="85%" stopColor="#dce8f5" />
            <stop offset="100%" stopColor="#e9dfcf" />
          </linearGradient>

          {/* Voxel grass pattern definition */}
          <pattern id="mcVoxelGrass" width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#4d9e2e" />
            <rect x="0" y="0" width="8" height="4" fill="#3b8526" />
            <rect x="8" y="8" width="8" height="4" fill="#5fb538" />
            <rect x="4" y="4" width="4" height="4" fill="#2d6b1a" />
          </pattern>

          {/* Voxel dirt pattern definition */}
          <pattern id="mcVoxelDirt" width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#79553a" />
            <rect x="0" y="0" width="8" height="8" fill="#69462c" />
            <rect x="8" y="8" width="8" height="8" fill="#5a3b23" />
            <rect x="4" y="2" width="4" height="4" fill="#8d6446" />
            <rect x="12" y="10" width="4" height="4" fill="#8d6446" />
          </pattern>
        </defs>

        {/* Ambient Sky Gradient */}
        <rect width="1440" height="900" fill="url(#mcSkyGradient)" opacity="0.45" />

        {/* Pixel Sun (Square 72x72 with Minecraft inner layers) */}
        <g id="pixel-sun" transform="translate(1260, 32)">
          <rect x="0" y="0" width="80" height="80" fill="#ffd84d" opacity="0.95" />
          <rect x="8" y="8" width="64" height="64" fill="#ffe77d" />
          <rect x="16" y="16" width="48" height="48" fill="#fff9b8" />
          <rect x="24" y="24" width="32" height="32" fill="#ffffff" />
        </g>

        {/* Distant Voxel Mountains (Silhouette layer) */}
        <path
          d="M0,420 L80,380 L160,380 L240,340 L320,340 L400,380 L480,420 L560,390 L640,350 L720,350 L800,390 L900,430 L980,390 L1080,330 L1180,330 L1280,380 L1360,400 L1440,430 L1440,900 L0,900 Z"
          fill="#8ea7c7"
          opacity="0.25"
        />

        {/* Pixel Cloud 1 (High, Wide) */}
        <g fill="#ffffff" opacity="0.88">
          <rect x="60" y="50" width="160" height="28" />
          <rect x="90" y="32" width="100" height="18" />
          <rect x="130" y="18" width="50" height="14" />
          <rect x="60" y="78" width="160" height="8" fill="#c7d7e8" />
        </g>

        {/* Pixel Cloud 2 (Mid-left) */}
        <g fill="#ffffff" opacity="0.82">
          <rect x="420" y="90" width="180" height="30" />
          <rect x="460" y="70" width="110" height="20" />
          <rect x="420" y="120" width="180" height="8" fill="#c7d7e8" />
        </g>

        {/* Pixel Cloud 3 (Mid-right) */}
        <g fill="#ffffff" opacity="0.86">
          <rect x="860" y="45" width="220" height="32" />
          <rect x="910" y="22" width="130" height="23" />
          <rect x="860" y="77" width="220" height="8" fill="#c7d7e8" />
        </g>

        {/* Pixel Cloud 4 (Lower drifting) */}
        <g fill="#ffffff" opacity="0.75">
          <rect x="1160" y="130" width="190" height="26" />
          <rect x="1200" y="112" width="100" height="18" />
          <rect x="1160" y="156" width="190" height="6" fill="#c7d7e8" />
        </g>

        {/* Floating Voxel Island - Left Side */}
        <g id="floating-island-left" transform="translate(-20, 240)" opacity="0.85">
          {/* Dirt layer */}
          <rect x="20" y="40" width="120" height="36" fill="url(#mcVoxelDirt)" />
          <rect x="40" y="76" width="80" height="28" fill="url(#mcVoxelDirt)" />
          <rect x="60" y="104" width="40" height="16" fill="url(#mcVoxelDirt)" />
          {/* Grass top */}
          <rect x="20" y="30" width="120" height="14" fill="url(#mcVoxelGrass)" />
          {/* Voxel Oak Tree */}
          <rect x="68" y="2" width="14" height="28" fill="#5c3d24" />
          <rect x="50" y="-34" width="50" height="36" fill="#3b8526" />
          <rect x="56" y="-28" width="38" height="26" fill="#4d9e2e" />
          <rect x="64" y="-20" width="22" height="14" fill="#62b53f" />
          {/* Flowers */}
          <rect x="36" y="22" width="6" height="8" fill="#dc2626" />
          <rect x="114" y="22" width="6" height="8" fill="#ffd84d" />
        </g>

        {/* Floating Voxel Island - Right Side */}
        <g id="floating-island-right" transform="translate(1320, 290)" opacity="0.85">
          {/* Dirt layer */}
          <rect x="0" y="40" width="130" height="40" fill="url(#mcVoxelDirt)" />
          <rect x="15" y="80" width="90" height="30" fill="url(#mcVoxelDirt)" />
          <rect x="35" y="110" width="50" height="18" fill="url(#mcVoxelDirt)" />
          {/* Grass top */}
          <rect x="0" y="30" width="130" height="14" fill="url(#mcVoxelGrass)" />
          {/* Voxel Tree */}
          <rect x="55" y="6" width="14" height="24" fill="#5c3d24" />
          <rect x="38" y="-26" width="48" height="32" fill="#3b8526" />
          <rect x="44" y="-20" width="36" height="22" fill="#4d9e2e" />
          {/* Emerald Ore Block in cliff */}
          <rect x="30" y="52" width="16" height="16" fill="#7d818a" />
          <rect x="34" y="56" width="8" height="8" fill="#3b8526" />
        </g>
      </svg>
    </div>
  );
};

/* =========================================================================
   2. PIXEL SUBJECT ICONS (16x16 Crisp Pixel Art)
   ========================================================================= */
export const PixelSubjectIcon: React.FC<{ subjectId: SubjectId; className?: string }> = ({
  subjectId,
  className = 'w-10 h-10',
}) => {
  switch (subjectId) {
    case 'bindo': // Pixel Merah-Putih Book & Gold Feather Quill Block
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges">
          <rect x="2" y="2" width="12" height="12" fill="#991b1b" />
          <rect x="3" y="3" width="10" height="5" fill="#dc2626" />
          <rect x="3" y="8" width="10" height="5" fill="#ffffff" />
          <rect x="4" y="4" width="3" height="2" fill="#ffd84d" />
          <rect x="5" y="9" width="6" height="1" fill="#1e293b" />
          <rect x="5" y="11" width="4" height="1" fill="#475569" />
        </svg>
      );
    case 'bing': // Pixel Compass / Globe Block
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges">
          <rect x="2" y="2" width="12" height="12" fill="#1e40af" />
          <rect x="3" y="3" width="10" height="10" fill="#60a5fa" />
          <rect x="4" y="4" width="4" height="4" fill="#3b8526" />
          <rect x="9" y="7" width="3" height="4" fill="#3b8526" />
          <rect x="7" y="4" width="2" height="2" fill="#ffd84d" />
        </svg>
      );
    case 'bjawa': // Pixel Blangkon / Golden Batik Scroll Block
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges">
          <rect x="2" y="2" width="12" height="12" fill="#78350f" />
          <rect x="3" y="3" width="10" height="10" fill="#d97706" />
          <rect x="4" y="5" width="8" height="6" fill="#fef3c7" />
          <rect x="5" y="6" width="2" height="2" fill="#78350f" />
          <rect x="9" y="6" width="2" height="2" fill="#78350f" />
          <rect x="6" y="9" width="4" height="1" fill="#92400e" />
        </svg>
      );
    case 'btq': // Pixel Open Book / Holy Quran Block
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges">
          <rect x="1" y="3" width="14" height="10" fill="#065f46" />
          <rect x="2" y="4" width="5" height="8" fill="#fef9c3" />
          <rect x="9" y="4" width="5" height="8" fill="#fef9c3" />
          <rect x="7" y="4" width="2" height="8" fill="#047857" />
          <rect x="3" y="6" width="3" height="1" fill="#059669" />
          <rect x="10" y="6" width="3" height="1" fill="#059669" />
          <rect x="3" y="8" width="3" height="1" fill="#059669" />
          <rect x="10" y="8" width="3" height="1" fill="#059669" />
        </svg>
      );
    case 'ipas': // Pixel Emerald / Sapling Block
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges">
          <rect x="2" y="9" width="12" height="5" fill="#79553a" />
          <rect x="2" y="8" width="12" height="2" fill="#3b8526" />
          <rect x="7" y="4" width="2" height="4" fill="#5c3d24" />
          <rect x="4" y="2" width="4" height="3" fill="#52a435" />
          <rect x="8" y="3" width="4" height="3" fill="#3b8526" />
        </svg>
      );
    case 'mtk': // Pixel Gold Block / Abacus
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges">
          <rect x="2" y="2" width="12" height="12" fill="#92400e" />
          <rect x="3" y="3" width="10" height="10" fill="#ffd84d" />
          <rect x="4" y="4" width="8" height="2" fill="#fffbeb" />
          <rect x="5" y="7" width="2" height="4" fill="#92400e" />
          <rect x="4" y="8" width="4" height="2" fill="#92400e" />
          <rect x="9" y="8" width="3" height="2" fill="#92400e" />
        </svg>
      );
    case 'pai': // Pixel Lantern / Crescent Block
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges">
          <rect x="6" y="1" width="4" height="2" fill="#115e59" />
          <rect x="4" y="3" width="8" height="10" fill="#0d9488" />
          <rect x="5" y="4" width="6" height="8" fill="#fef08a" />
          <rect x="7" y="6" width="2" height="4" fill="#f59e0b" />
          <rect x="4" y="13" width="8" height="2" fill="#115e59" />
        </svg>
      );
    case 'pjok': // Pixel Heart / Golden Apple
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges">
          <rect x="3" y="4" width="4" height="4" fill="#e11d48" />
          <rect x="9" y="4" width="4" height="4" fill="#e11d48" />
          <rect x="2" y="5" width="12" height="4" fill="#e11d48" />
          <rect x="4" y="9" width="8" height="2" fill="#be123c" />
          <rect x="6" y="11" width="4" height="2" fill="#9f1239" />
          <rect x="4" y="5" width="2" height="2" fill="#fda4af" />
        </svg>
      );
    case 'pkn': // Pixel Shield Block
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges">
          <rect x="3" y="2" width="10" height="8" fill="#991b1b" />
          <rect x="4" y="3" width="8" height="4" fill="#dc2626" />
          <rect x="4" y="7" width="8" height="3" fill="#ffffff" />
          <rect x="5" y="10" width="6" height="2" fill="#ffffff" />
          <rect x="7" y="12" width="2" height="2" fill="#991b1b" />
          <rect x="7" y="4" width="2" height="2" fill="#ffd84d" />
        </svg>
      );
    case 'seni': // Pixel Palette / Color Block
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges">
          <rect x="2" y="3" width="12" height="10" fill="#5b21b6" />
          <rect x="3" y="4" width="10" height="8" fill="#ede9fe" />
          <rect x="4" y="5" width="2" height="2" fill="#e11d48" />
          <rect x="7" y="5" width="2" height="2" fill="#ffd84d" />
          <rect x="10" y="6" width="2" height="2" fill="#3b8526" />
          <rect x="5" y="9" width="2" height="2" fill="#2563eb" />
        </svg>
      );
  }
};

/* =========================================================================
   3. MINECRAFT HEARTS COMPONENT (Anti-Cheat / Exam Integrity Bar)
   10 Pixel Hearts representing full honesty; hearts deplete with violations.
   ========================================================================= */
export const MinecraftHearts: React.FC<{
  violationsCount: number;
  maxHearts?: number;
}> = ({ violationsCount, maxHearts = 10 }) => {
  const currentHealth = Math.max(0, maxHearts - violationsCount * 2);

  return (
    <div className="inline-flex items-center gap-1.5 bg-[#181a1f] px-3 py-1.5 border-2 border-[#2b2e36]">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: maxHearts }).map((_, idx) => {
          const isAlive = idx < currentHealth;
          return (
            <svg
              key={idx}
              viewBox="0 0 9 9"
              className="w-4 h-4 shrink-0"
              shapeRendering="crispEdges"
            >
              {/* Outer border */}
              <rect x="1" y="0" width="2" height="1" fill="#181a1f" />
              <rect x="5" y="0" width="2" height="1" fill="#181a1f" />
              <rect x="0" y="1" width="1" height="3" fill="#181a1f" />
              <rect x="7" y="1" width="1" height="3" fill="#181a1f" />
              <rect x="1" y="4" width="1" height="1" fill="#181a1f" />
              <rect x="6" y="4" width="1" height="1" fill="#181a1f" />
              <rect x="2" y="5" width="1" height="1" fill="#181a1f" />
              <rect x="5" y="5" width="1" height="1" fill="#181a1f" />
              <rect x="3" y="6" width="2" height="1" fill="#181a1f" />

              {/* Heart Fill (Red if alive, Dark Gray/Empty if dead) */}
              {isAlive ? (
                <>
                  <rect x="1" y="1" width="2" height="3" fill="#e11d48" />
                  <rect x="5" y="1" width="2" height="3" fill="#e11d48" />
                  <rect x="3" y="1" width="2" height="4" fill="#e11d48" />
                  <rect x="2" y="4" width="4" height="1" fill="#be123c" />
                  <rect x="3" y="5" width="2" height="1" fill="#9f1239" />
                  {/* Specular White Highlight */}
                  <rect x="1" y="1" width="1" height="1" fill="#ffffff" />
                </>
              ) : (
                <>
                  <rect x="1" y="1" width="2" height="3" fill="#3f444f" />
                  <rect x="5" y="1" width="2" height="3" fill="#3f444f" />
                  <rect x="3" y="1" width="2" height="4" fill="#2d313a" />
                  <rect x="2" y="4" width="4" height="1" fill="#22252c" />
                  <rect x="3" y="5" width="2" height="1" fill="#181a1f" />
                </>
              )}
            </svg>
          );
        })}
      </div>
      <span className="font-pixel text-[10px] text-[#ffd84d] ml-1">
        {violationsCount === 0 ? 'JUJUR 100%' : `${currentHealth}/10 HATI`}
      </span>
    </div>
  );
};

/* =========================================================================
   4. MINECRAFT XP BAR (Progress Indicator)
   ========================================================================= */
export const MinecraftXPBar: React.FC<{
  current: number;
  total: number;
  levelText?: string;
}> = ({ current, total, levelText = 'LVL 4' }) => {
  const percent = Math.min(100, Math.round((current / Math.max(1, total)) * 100));

  return (
    <div className="w-full flex items-center gap-3">
      <div className="relative flex-1 h-3 bg-[#181a1f] border-2 border-[#2b2e36] overflow-hidden">
        {/* Background Track with Notch dividers */}
        <div
          className="h-full bg-gradient-to-r from-[#44bd32] via-[#65d448] to-[#9cff57] transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
        {/* Segment notches */}
        <div className="absolute inset-0 flex justify-between pointer-events-none opacity-40">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="w-0.5 h-full bg-[#181a1f]" />
          ))}
        </div>
      </div>
      <div className="px-2 py-0.5 bg-[#181a1f] border border-[#2b2e36] text-[#65d448] font-pixel text-xs font-bold shrink-0">
        {levelText} ({current}/{total})
      </div>
    </div>
  );
};

/* =========================================================================
   5. MINECRAFT HOTBAR (Interactive Subject Inventory Slots)
   ========================================================================= */
interface MinecraftHotbarProps {
  activeSubjectId?: SubjectId;
  onSelectSubject?: (subjectId: SubjectId) => void;
}

const HOTBAR_SUBJECTS: { id: SubjectId; label: string; slot: number }[] = [
  { id: 'bindo', label: 'B. Indonesia', slot: 1 },
  { id: 'bing', label: 'B. Inggris', slot: 2 },
  { id: 'bjawa', label: 'B. Jawa', slot: 3 },
  { id: 'btq', label: 'BTQ', slot: 4 },
  { id: 'ipas', label: 'IPAS', slot: 5 },
  { id: 'mtk', label: 'MTK', slot: 6 },
  { id: 'pai', label: 'PAI', slot: 7 },
  { id: 'pjok', label: 'PJOK', slot: 8 },
  { id: 'pkn', label: 'Pancasila', slot: 9 },
  { id: 'seni', label: 'Seni Rupa', slot: 10 },
];

export const MinecraftHotbar: React.FC<MinecraftHotbarProps> = ({
  activeSubjectId,
  onSelectSubject,
}) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="inline-flex flex-wrap justify-center items-center gap-1.5 p-1.5 bg-[#373a40] border-3 border-[#181a1f] shadow-lg rounded-none">
        {HOTBAR_SUBJECTS.map((s) => {
          const isActive = s.id === activeSubjectId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectSubject && onSelectSubject(s.id)}
              title={`${s.slot}. ${s.label}`}
              className={`relative w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center transition-all ${
                isActive ? 'mc-hotbar-slot active' : 'mc-hotbar-slot hover:brightness-110'
              }`}
            >
              {/* Slot Number */}
              <span className="absolute top-0.5 left-1 text-[9px] font-pixel text-[#ffffff] drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)] pointer-events-none">
                {s.slot}
              </span>

              {/* Item Icon */}
              <PixelSubjectIcon subjectId={s.id} className="w-6 h-6 sm:w-7 sm:h-7 pointer-events-none" />

              {/* Minecraft Stack Badge: 30 Soal */}
              <span className="absolute bottom-0.5 right-1 text-[10px] font-mono-num font-extrabold text-[#ffd84d] drop-shadow-[0_1px_1px_rgba(0,0,0,0.9)] pointer-events-none">
                30
              </span>
            </button>
          );
        })}
      </div>
      <span className="font-pixel text-[11px] text-[#4f5664] text-center">
        INVENTARIS {HOTBAR_SUBJECTS.length} MATA PELAJARAN · {HOTBAR_SUBJECTS.length * 30} SOAL SAS KELAS 4
      </span>
    </div>
  );
};

/* =========================================================================
   6. MINECRAFT ILLUSTRATED TABLE (Rich Visual Table Renderer)
   Illustrates subject tables with Minecraft stone borders, parchment rows,
   colored voxel badges, and tactile layout.
   ========================================================================= */
export const MinecraftIllustratedTable: React.FC<{
  table: IllustratedTable;
  blockColor?: string;
}> = ({ table, blockColor = '#3b8526' }) => {
  return (
    <div className="pixel-panel-parchment overflow-hidden my-4">
      {/* Table Header Bar (Cobblestone / Stone Brick Motif) */}
      <div className="mc-stone-header px-4 py-3 flex items-center justify-between gap-3 text-white">
        <div className="flex items-center gap-2.5">
          <div
            className="w-3.5 h-3.5 border border-[#181a1f]"
            style={{ backgroundColor: blockColor }}
          />
          <h4 className="font-bold text-sm sm:text-base text-[#ffd84d] font-pixel tracking-tight">
            {table.caption}
          </h4>
        </div>
        <span className="text-[10px] font-mono-num text-slate-300 uppercase tracking-wider">
          {table.rows.length} Baris Data
        </span>
      </div>

      {/* Responsive Table Grid */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#2a2d36] text-white border-b-2 border-[#181a1f]">
              {table.headers.map((h, i) => (
                <th
                  key={i}
                  className="px-3.5 py-2.5 font-extrabold tracking-wide border-r border-[#3a3e4a] last:border-r-0 whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e2dac9]">
            {table.rows.map((row, rIdx) => {
              const isHighlighted = row.highlight;
              return (
                <tr
                  key={rIdx}
                  className={`transition-colors ${
                    isHighlighted
                      ? 'bg-[#fff9db] font-semibold text-[#181a1f] border-l-4 border-l-[#ffd84d]'
                      : rIdx % 2 === 0
                      ? 'bg-[#ffffff] text-[#1c1e24]'
                      : 'bg-[#f7f2e7] text-[#1c1e24]'
                  } hover:bg-[#eae2cf]`}
                >
                  {row.cols.map((col, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3.5 py-2.5 border-r border-[#e2dac9] last:border-r-0 align-top leading-relaxed"
                    >
                      {/* On the first or designated column, if row has badge, show badge */}
                      {cIdx === 0 && row.badge && (
                        <div className="mb-1">
                          <span
                            className="inline-block px-1.5 py-0.5 text-[10px] font-pixel font-bold text-white border border-[#181a1f] shadow-xs"
                            style={{ backgroundColor: row.badgeColor || blockColor }}
                          >
                            {row.badge}
                          </span>
                        </div>
                      )}
                      <div>{col}</div>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Note / Tip Callout Footer */}
      {table.note && (
        <div className="p-3 bg-[#eef5e8] border-t-2 border-[#3b8526] text-xs text-[#1e4d12] flex items-start gap-2">
          <span className="font-pixel text-[#3b8526] shrink-0 mt-0.5">💡 TIPS:</span>
          <p className="font-semibold leading-relaxed">{table.note}</p>
        </div>
      )}
    </div>
  );
};

