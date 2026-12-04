import type { Mood } from './packaging';

// Original artwork: the approved One Rice Ball, drawn in a 440×440 viewBox.
const RICE = 'M200 22C228 22 248 40 268 74L376 266C402 316 372 360 318 360H82C28 360-2 316 24 266L132 74C152 40 172 22 200 22Z';
const FILM_L = 'M200 10C164 10 142 32 120 70L12 264C-18 322 20 372 80 372H200Z';
const FILM_R = 'M200 10C236 10 258 32 280 70L388 264C418 322 380 372 320 372H200Z';
const GRAINS = [[150, 120], [236, 104], [196, 140], [118, 196], [278, 186], [214, 70], [130, 160], [262, 150]];

function Face({ mood, talking, open }: { mood: Mood; talking: boolean; open: boolean }) {
  const eyes = {
    plain: <><circle cx="176" cy="168" r="5.5"/><circle cx="224" cy="168" r="5.5"/></>,
    happy: <path className="og2-line" d="M168 170Q176 160 184 170M216 170Q224 160 232 170"/>,
    shocked: <><circle cx="176" cy="166" r="8"/><circle cx="224" cy="166" r="8"/><circle className="og2-shine" cx="178" cy="163" r="2.5"/><circle className="og2-shine" cx="226" cy="163" r="2.5"/></>,
    sleepy: <path className="og2-line" d="M168 169H184M216 169H232"/>,
    puzzled: <><circle cx="176" cy="168" r="5.5"/><circle cx="224" cy="168" r="4"/><path className="og2-line" d="M214 152L234 156"/></>,
    sorry: <><circle cx="176" cy="170" r="5"/><circle cx="224" cy="170" r="5"/><path className="og2-line" d="M166 156L184 160M234 156L216 160"/></>,
  }[mood];
  // The mouth opens only while speech is actually playing.
  const mouth = talking ? <ellipse className="og-mouth" cx="200" cy="190" rx="9" ry="11"/> : {
    plain: <path className="og-mouth" d="M190 188H210"/>,
    happy: <path className="og-mouth" d="M188 186Q200 198 212 186"/>,
    shocked: <ellipse className="og-mouth" cx="200" cy="191" rx="6" ry="8"/>,
    sleepy: <path className="og-mouth" d="M193 189Q200 186 207 189"/>,
    puzzled: <path className="og-mouth" d="M190 190Q195 185 200 190T210 188"/>,
    sorry: <path className="og-mouth" d="M190 192Q200 184 210 192"/>,
  }[mood];
  return (
    <g className="og-face">
      {eyes}{mouth}
      {open && <g className="og2-blush"><ellipse cx="160" cy="184" rx="10" ry="5"/><ellipse cx="240" cy="184" rx="10" ry="5"/></g>}
      {mood === 'sleepy' && <text className="og2-z" x="246" y="140">z</text>}
      {mood === 'sorry' && <path className="og2-drop" d="M246 150Q252 162 246 166Q240 162 246 150Z"/>}
    </g>
  );
}

/** Decorative: the surrounding figure carries the accessible description. */
export function RiceBall({ open, eaten, talking, mood, bite }: { open: boolean; eaten: boolean; talking: boolean; mood: Mood; bite: number }) {
  // Bites land on alternate corners so repeated eating does not feel identical.
  const bites = bite % 2 ? [[100, 78, 40], [62, 128, 34], [138, 46, 30]] : [[300, 78, 40], [338, 128, 34], [262, 46, 30]];
  return (
    <svg className="og-svg" viewBox="-20 -40 440 440" aria-hidden="true">
      <defs><clipPath id="og2-clip"><path d={RICE}/></clipPath></defs>
      <ellipse className="og-shadow" cx="200" cy="384" rx="170" ry="14"/>
      <path className="og-rice" d={RICE}/>
      <g className="og-grains">
        {GRAINS.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="7" ry="3.4" transform={`rotate(${i * 37} ${x} ${y})`}/>)}
      </g>
      <Face mood={mood} talking={talking} open={open}/>
      <g clipPath="url(#og2-clip)">
        <rect className="og-nori" x="-20" y="208" width="440" height="180"/>
        <path className="og-nori-line" d="M-20 222H420M-20 346H420"/>
      </g>
      <g className={'og-film og-film-l' + (open ? ' is-off' : '')}>
        <path d={FILM_L}/>
        <path className="og-glint" d="M70 250L150 100"/>
        <circle className="og-corner" cx="44" cy="344" r="15"/><text x="44" y="350">2</text>
      </g>
      <g className={'og-film og-film-r' + (open ? ' is-off' : '')}>
        <path d={FILM_R}/>
        <path className="og-glint" d="M300 120L322 160"/>
        <circle className="og-corner" cx="356" cy="344" r="15"/><text x="356" y="350">3</text>
      </g>
      <g className={'og-strip' + (open ? ' is-off' : '')}>
        <rect x="186" y="4" width="28" height="372" rx="3"/>
        <path d="M186 4H214V-24C214-32 186-32 186-24Z"/>
        <text x="200" y="-8">1</text>
      </g>
      <g className={'og-bites' + (eaten ? ' is-on' : '')}>
        {bites.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r}/>)}
      </g>
    </svg>
  );
}
