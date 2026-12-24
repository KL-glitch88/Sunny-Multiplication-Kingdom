// Original painterly vector guardians and hatching art for Sunny's Multiplication Kingdom.
// Exports global scene(t) [300x210 viewBox] and hatchArt(table, stage) [120x120 viewBox].
const _smkArt = (() => {
  let uid = 0;
  const INK = '#3e294f';

  function prefix() {
    return 'smk' + (++uid) + '_';
  }

  function sparkle(x, y, r, fill = '#fffdf2', opacity = 0.92, cls = 'art-twinkle', delay = '') {
    const k = r * 0.28;
    const style = delay ? ` style="animation-delay:${delay}"` : '';
    return `<path class="${cls}"${style} fill="${fill}" opacity="${opacity}" d="M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z"/>`;
  }

  function clover(x, y, s = 1, rot = 0, four = false, fill = '#4aa854', hi = '#7ee06f') {
    const angles = four ? [-135, -45, 45, 135] : [-125, -15, 95];
    const leaves = angles.map(a =>
      `<g transform="rotate(${a})"><path d="M0 0C-5 -2 -7 -9 -3 -11C-1 -12 0 -9 0 -8C0 -9 1 -12 3 -11C7 -9 5 -2 0 0Z" fill="${fill}" stroke="#2f6f3b" stroke-width="1.1"/><path d="M0 -1.5C-2.8 -3 -3.8 -7 -1.5 -8.5C-0.4 -9.2 0 -7 0 -6" fill="${hi}" opacity=".55"/></g>`
    ).join('');
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0Q1 8 -2 14" fill="none" stroke="#2f6f3b" stroke-width="1.6" stroke-linecap="round"/>${leaves}<circle r="1.4" fill="#d9ff99"/></g>`;
  }

  function flower(x, y, r = 4, petal = '#fffaf0', core = '#ffd257') {
    let petals = '';
    for (let i = 0; i < 5; i++) {
      const a = (i * 72 - 90) * Math.PI / 180;
      petals += `<circle cx="${(x + Math.cos(a) * r * 0.9).toFixed(1)}" cy="${(y + Math.sin(a) * r * 0.9).toFixed(1)}" r="${(r * 0.62).toFixed(1)}" fill="${petal}"/>`;
    }
    return `<g>${petals}<circle cx="${x}" cy="${y}" r="${(r * 0.56).toFixed(1)}" fill="${core}"/></g>`;
  }

  function bubble(x, y, r) {
    return `<g opacity=".75"><circle cx="${x}" cy="${y}" r="${r}" fill="#e6ffff" fill-opacity=".38" stroke="#ffffff" stroke-width="1.1"/><circle cx="${(x - r * 0.32).toFixed(1)}" cy="${(y - r * 0.32).toFixed(1)}" r="${(r * 0.28).toFixed(1)}" fill="#ffffff"/></g>`;
  }

  // =========================================================================
  // GUARDIAN SCENE 2: TWIN BUNNY — Carrot satchel & clover meadow
  // =========================================================================
  function bunnyScene(p) {
    return `<svg viewBox="0 0 300 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#69cbe8"/>
      <stop offset="56%" stop-color="#bceff2"/>
      <stop offset="100%" stop-color="#fff4cc"/>
    </linearGradient>
    <radialGradient id="${p}sunGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fffce0" stop-opacity="1"/>
      <stop offset="42%" stop-color="#ffe999" stop-opacity=".75"/>
      <stop offset="100%" stop-color="#ffe588" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}farHill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8fd7a8"/>
      <stop offset="100%" stop-color="#64b386"/>
    </linearGradient>
    <linearGradient id="${p}midHill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#87da6e"/>
      <stop offset="100%" stop-color="#4ea657"/>
    </linearGradient>
    <linearGradient id="${p}meadow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#b4f07e"/>
      <stop offset="48%" stop-color="#76ca63"/>
      <stop offset="100%" stop-color="#47964d"/>
    </linearGradient>
    <radialGradient id="${p}fur" cx="42%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#fffef9"/>
      <stop offset="65%" stop-color="#fff2dc"/>
      <stop offset="100%" stop-color="#ecd0ae"/>
    </radialGradient>
    <linearGradient id="${p}earIn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffc7c6"/>
      <stop offset="100%" stop-color="#f28f9b"/>
    </linearGradient>
    <linearGradient id="${p}satchel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e39652"/>
      <stop offset="55%" stop-color="#c47135"/>
      <stop offset="100%" stop-color="#964e23"/>
    </linearGradient>
    <linearGradient id="${p}carrot" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffbb4d"/>
      <stop offset="60%" stop-color="#ff7f2e"/>
      <stop offset="100%" stop-color="#d9531e"/>
    </linearGradient>
    <radialGradient id="${p}blush" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ff8395" stop-opacity=".75"/>
      <stop offset="100%" stop-color="#ff8395" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Sky & warm sunbeams -->
  <rect width="300" height="210" fill="url(#${p}sky)"/>
  <g opacity=".22">
    <polygon points="248,38 118,210 174,210" fill="#fff7cc"/>
    <polygon points="248,38 195,210 242,210" fill="#fff7cc"/>
    <polygon points="248,38 56,190 96,210" fill="#fff7cc"/>
  </g>
  <circle cx="248" cy="38" r="52" fill="url(#${p}sunGlow)" class="art-pulse"/>
  <circle cx="248" cy="38" r="22" fill="#fffbe0"/>

  <!-- Painterly clouds -->
  <g class="art-drift">
    <path d="M-8 66Q12 42 36 52Q52 28 76 48Q98 44 104 66Z" fill="#fffdf6" opacity=".88"/>
    <path d="M-4 66Q26 56 62 60Q85 57 104 66Z" fill="#ffe6c7" opacity=".55"/>
    <path d="M192 78Q206 58 228 65Q244 45 268 62Q286 58 306 78Z" fill="#fffdf6" opacity=".82"/>
    <path d="M196 78Q246 70 304 78Z" fill="#ffe2c2" opacity=".48"/>
  </g>

  <!-- Distant atmospheric hills -->
  <path d="M0 144Q62 96 146 132Q228 98 300 132V210H0Z" fill="url(#${p}farHill)"/>
  <!-- Soft distant bushes -->
  <g fill="#73be8e" opacity=".75">
    <circle cx="32" cy="126" r="14"/><circle cx="48" cy="128" r="11"/>
    <circle cx="258" cy="120" r="15"/><circle cx="274" cy="123" r="11"/>
  </g>

  <!-- Midground sunlit rolling hills -->
  <path d="M0 154Q78 106 156 148Q234 108 300 146V210H0Z" fill="url(#${p}midHill)"/>
  <path d="M18 148Q78 118 134 146Q84 136 18 148Z" fill="#c7f58c" opacity=".45"/>
  <path d="M174 146Q232 119 286 142Q232 135 174 146Z" fill="#c7f58c" opacity=".42"/>

  <!-- Foreground clover meadow -->
  <path d="M0 167Q150 136 300 167V210H0Z" fill="url(#${p}meadow)"/>
  <ellipse cx="150" cy="180" rx="84" ry="18" fill="#c7f890" opacity=".42"/>

  <!-- Clover clusters behind bunny -->
  <g class="art-sway">${clover(64, 174, 1.05, -8, true, '#449e4f', '#89e878')}</g>
  <g class="art-sway" style="animation-delay:-1.4s">${clover(92, 166, 0.85, 10, false, '#4eb059', '#99f084')}</g>
  <g class="art-sway" style="animation-delay:-2.1s">${clover(214, 165, 0.92, -6, true, '#45a152', '#8ee87c')}</g>
  <g class="art-sway" style="animation-delay:-0.8s">${clover(242, 176, 1.08, 12, false, '#3f954b', '#80df72')}</g>
  ${clover(24, 186, 1.15, -14, false, '#3f954b', '#7dde70')}
  ${clover(276, 188, 1.1, 14, true, '#3e9249', '#7bde6f')}
  ${flower(48, 184, 3.6, '#fffdf5', '#ffcf4d')}
  ${flower(252, 188, 3.5, '#fffdf5', '#ffcf4d')}

  <!-- Soft ground shadow -->
  <ellipse cx="150" cy="181" rx="56" ry="9.5" fill="#2c5e3a" opacity=".24"/>

  <!-- TWIN BUNNY -->
  <g class="friend">
    <!-- Fluffy tail peeking left -->
    <circle cx="111" cy="160" r="11" fill="url(#${p}fur)" stroke="${INK}" stroke-width="3.6"/>

    <!-- Ears -->
    <g stroke="${INK}" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round">
      <g transform="rotate(-14 128 64)">
        <ellipse cx="128" cy="54" rx="14.5" ry="34" fill="url(#${p}fur)"/>
        <ellipse cx="128" cy="56" rx="7.5" ry="22" fill="url(#${p}earIn)" stroke="none"/>
        <path d="M121 34Q124 27 128 26" fill="none" stroke="#ffffff" stroke-width="2.2" opacity=".75"/>
      </g>
      <g transform="rotate(15 172 64)">
        <ellipse cx="172" cy="54" rx="14.5" ry="34" fill="url(#${p}fur)"/>
        <ellipse cx="172" cy="56" rx="7.5" ry="22" fill="url(#${p}earIn)" stroke="none"/>
        <path d="M167 30Q172 25 177 29" fill="none" stroke="#ffffff" stroke-width="2.2" opacity=".75"/>
      </g>
    </g>

    <!-- Plump body -->
    <ellipse cx="150" cy="147" rx="39" ry="33" fill="url(#${p}fur)" stroke="${INK}" stroke-width="3.8"/>
    <ellipse cx="148" cy="153" rx="22" ry="18" fill="#fffdf8" opacity=".75"/>

    <!-- Cute little feet -->
    <ellipse cx="128" cy="175" rx="13" ry="7.5" fill="url(#${p}fur)" stroke="${INK}" stroke-width="3.6"/>
    <ellipse cx="170" cy="175" rx="13" ry="7.5" fill="url(#${p}fur)" stroke="${INK}" stroke-width="3.6"/>

    <!-- Carrot satchel strap across chest -->
    <path d="M119 125Q145 147 177 156" fill="none" stroke="${INK}" stroke-width="10.5" stroke-linecap="round"/>
    <path d="M119 125Q145 147 177 156" fill="none" stroke="#c87439" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M122 128Q146 147 174 155" fill="none" stroke="#f7cf96" stroke-width="1.4" stroke-dasharray="3.5 3.5" stroke-linecap="round"/>

    <!-- Carrots tucked inside the open satchel -->
    <g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
      <!-- Carrot leafy fronds -->
      <path d="M180 131Q174 114 183 109Q185 120 186 129Q193 112 200 116Q194 126 190 133" fill="#63d658"/>
      <path d="M193 136Q198 121 207 119Q204 129 199 138Q210 128 214 134Q205 141 198 143" fill="#46b84f"/>
      <!-- Two juicy bright orange carrots -->
      <path d="M172 134Q182 126 191 133L185 160Q178 162 175 156Z" fill="url(#${p}carrot)"/>
      <path d="M185 138Q195 132 203 140L193 165Q187 166 184 159Z" fill="url(#${p}carrot)"/>
      <path d="M178 139h6m-5 6h5m8-2h6m-7 6h5" stroke="#c2491b" stroke-width="1.6"/>
    </g>

    <!-- Woven leather carrot satchel pouch -->
    <g stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">
      <rect x="166" y="148" width="38" height="30" rx="10" fill="url(#${p}satchel)"/>
      <path d="M167 155Q185 167 203 155L202 150Q185 156 168 150Z" fill="#e89e5a"/>
      <path d="M171 172h28" fill="none" stroke="#f7d29d" stroke-width="1.4" stroke-dasharray="3 3"/>
      <circle cx="185" cy="161" r="3.4" fill="#ffe073" stroke-width="2"/>
    </g>

    <!-- Little paws -->
    <ellipse cx="131" cy="147" rx="9" ry="7" transform="rotate(18 131 147)" fill="url(#${p}fur)" stroke="${INK}" stroke-width="3.4"/>
    <ellipse cx="164" cy="153" rx="8.5" ry="6.5" transform="rotate(-16 164 153)" fill="url(#${p}fur)" stroke="${INK}" stroke-width="3.4"/>

    <!-- Head (centered for narrow crops) -->
    <path d="M104 103C104 79 124 64 150 64C176 64 196 79 196 103C196 125 177 139 150 139C123 139 104 125 104 103Z" fill="url(#${p}fur)" stroke="${INK}" stroke-width="3.8"/>
    <!-- Warm painterly top highlight & under-chin tint -->
    <path d="M123 74Q150 66 177 74" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M126 131Q150 138 174 131" fill="none" stroke="#e4bfa0" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <!-- Cute forehead tuft -->
    <path d="M145 66Q150 58 155 66Q158 61 160 67" fill="#fffaf0" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Rosy cheeks -->
    <ellipse cx="119" cy="113" rx="10" ry="6.5" fill="url(#${p}blush)"/>
    <ellipse cx="181" cy="113" rx="10" ry="6.5" fill="url(#${p}blush)"/>

    <!-- Expressive eyes with double catchlights -->
    <g fill="${INK}">
      <ellipse cx="133" cy="102" rx="5.5" ry="7.4"/>
      <ellipse cx="167" cy="102" rx="5.5" ry="7.4"/>
    </g>
    <g fill="#ffffff">
      <circle cx="131" cy="99" r="2.2"/><circle cx="135" cy="104.5" r="1.1"/>
      <circle cx="165" cy="99" r="2.2"/><circle cx="169" cy="104.5" r="1.1"/>
    </g>

    <!-- Pink nose, sweet bunny smile & whiskers -->
    <path d="M146.5 108.5Q150 106.5 153.5 108.5Q150 113 146.5 108.5Z" fill="#ff899d"/>
    <path d="M141.5 114.5Q145.8 119.5 150 114.5Q154.2 119.5 158.5 114.5" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <g stroke="#b998a8" stroke-width="1.5" stroke-linecap="round" opacity=".75">
      <path d="M108 107l9 1.5m-10 4.5l10-.5"/>
      <path d="M192 107l-9 1.5m10 4.5l-10-.5"/>
    </g>
  </g>

  <!-- Foreground clover & daisy accents -->
  <g class="art-sway" style="animation-delay:-0.6s">${clover(80, 192, 1.12, -12, true, '#3e994b', '#8cf07b')}</g>
  <g class="art-sway" style="animation-delay:-1.9s">${clover(216, 194, 1.05, 10, false, '#3e994b', '#8cf07b')}</g>
  ${flower(108, 194, 3.8, '#fffef7', '#ffd147')}
  ${flower(193, 196, 3.4, '#ffe9f0', '#ffd147')}

  <!-- Sunlit meadow sparkles -->
  ${sparkle(58, 92, 7.5, '#fffef4', 0.9, 'art-twinkle', '0s')}
  ${sparkle(240, 118, 8.5, '#fffef4', 0.9, 'art-twinkle', '-1.2s')}
  ${sparkle(96, 56, 4.5, '#fffce3', 0.78, 'art-twinkle', '-0.6s')}
</svg>`;
  }

  // =========================================================================
  // GUARDIAN SCENE 5: STARRY — Tide pool & shell crown
  // =========================================================================
  function starryScene(p) {
    return `<svg viewBox="0 0 300 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ff937d"/>
      <stop offset="52%" stop-color="#ffc396"/>
      <stop offset="100%" stop-color="#fff2c4"/>
    </linearGradient>
    <radialGradient id="${p}sunGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fffbe0"/>
      <stop offset="45%" stop-color="#ffd98a" stop-opacity=".75"/>
      <stop offset="100%" stop-color="#ffba7a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3cd2d9"/>
      <stop offset="55%" stop-color="#1ca7be"/>
      <stop offset="100%" stop-color="#177ea1"/>
    </linearGradient>
    <linearGradient id="${p}sand" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffebb3"/>
      <stop offset="60%" stop-color="#f7cf86"/>
      <stop offset="100%" stop-color="#e3ad68"/>
    </linearGradient>
    <radialGradient id="${p}pool" cx="50%" cy="42%" r="62%">
      <stop offset="0%" stop-color="#a8fff7"/>
      <stop offset="48%" stop-color="#48d9de"/>
      <stop offset="100%" stop-color="#198fa8"/>
    </radialGradient>
    <radialGradient id="${p}starBody" cx="44%" cy="34%" r="68%">
      <stop offset="0%" stop-color="#ffd58c"/>
      <stop offset="52%" stop-color="#ff8c52"/>
      <stop offset="100%" stop-color="#e05646"/>
    </radialGradient>
    <linearGradient id="${p}shellMain" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff8fc"/>
      <stop offset="55%" stop-color="#ffd4e5"/>
      <stop offset="100%" stop-color="#d79fd1"/>
    </linearGradient>
    <linearGradient id="${p}shellSide" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff9db"/>
      <stop offset="100%" stop-color="#f2b97e"/>
    </linearGradient>
    <radialGradient id="${p}blush" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ff5777" stop-opacity=".65"/>
      <stop offset="100%" stop-color="#ff5777" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Golden-hour coastal sky -->
  <rect width="300" height="210" fill="url(#${p}sky)"/>
  <circle cx="240" cy="64" r="52" fill="url(#${p}sunGlow)" class="art-pulse"/>
  <circle cx="240" cy="64" r="22" fill="#fffbe3"/>

  <!-- Painted sunset clouds -->
  <g class="art-drift">
    <path d="M-10 56Q16 34 44 45Q64 26 90 46Q110 44 118 58Z" fill="#fff5e6" opacity=".82"/>
    <path d="M-6 58Q48 50 116 58Z" fill="#ffa88e" opacity=".42"/>
    <path d="M188 46Q204 32 224 39Q240 24 260 39Q282 35 298 48Z" fill="#fff6e8" opacity=".78"/>
  </g>

  <!-- Distant coastal headlands -->
  <path d="M0 112Q30 88 68 104Q82 110 92 116H0Z" fill="#d9898f" opacity=".68"/>
  <path d="M226 114Q254 88 286 96L300 94V116H226Z" fill="#d4838d" opacity=".62"/>

  <!-- Shimmering turquoise sea -->
  <rect x="0" y="108" width="300" height="46" fill="url(#${p}sea)"/>
  <!-- Sun reflection ripples on sea -->
  <g fill="#fff1b8" opacity=".68" class="art-shimmer">
    <rect x="218" y="113" width="44" height="3" rx="1.5"/>
    <rect x="225" y="120" width="32" height="2.6" rx="1.3"/>
    <rect x="230" y="127" width="22" height="2.2" rx="1.1"/>
  </g>
  <!-- Distant gentle waves -->
  <path d="M18 124q14 -4 28 0m32 6q16 -4 32 0m78 -4q15 -4 30 0" fill="none" stroke="#9cf7f5" stroke-width="2" stroke-linecap="round" opacity=".55"/>

  <!-- Warm sandy shore & gentle sea-foam -->
  <path d="M0 144Q75 130 150 142Q225 132 300 144V210H0Z" fill="#fff6e0" opacity=".88"/>
  <path d="M0 149Q75 136 150 147Q225 137 300 149V210H0Z" fill="url(#${p}sand)"/>

  <!-- TIDE POOL (center-safe foreground basin with smooth rocks & shimmering water) -->
  <!-- Outer wet sand halo -->
  <ellipse cx="150" cy="182" rx="112" ry="27" fill="#d99f62" opacity=".45"/>
  <!-- Tide pool water -->
  <path d="M46 180C46 161 90 153 150 153C210 153 254 162 254 180C254 198 208 207 150 207C92 207 46 199 46 180Z" fill="url(#${p}pool)" stroke="#1b7e96" stroke-width="2.5"/>
  <!-- Submerged pebbles & sea anemone inside pool -->
  <g opacity=".52">
    <ellipse cx="94" cy="187" rx="10" ry="4.5" fill="#176e87"/>
    <ellipse cx="204" cy="189" rx="12" ry="5" fill="#176e87"/>
    <ellipse cx="172" cy="197" rx="8" ry="3.5" fill="#23849c"/>
  </g>
  <!-- Cute pink tidepool sea anemone on left rock -->
  <g transform="translate(76 177)">
    <path d="M-7 2Q-9 -7 -4 -5Q-3 -10 1 -6Q5 -10 6 -4Q10 -6 8 2Z" fill="#ff7fa0" stroke="#7d3b5c" stroke-width="1.4"/>
    <circle cx="-4" cy="-5" r="1.2" fill="#ffe0ea"/><circle cx="1" cy="-6" r="1.2" fill="#ffe0ea"/><circle cx="6" cy="-4" r="1.2" fill="#ffe0ea"/>
  </g>
  <!-- Tidepool shimmer rings -->
  <g fill="none" stroke="#d8ffff" stroke-linecap="round" class="art-shimmer">
    <ellipse cx="150" cy="180" rx="68" ry="12" stroke-width="1.8" opacity=".72"/>
    <path d="M98 168Q126 163 154 166" stroke-width="1.6" opacity=".82"/>
    <path d="M168 193Q196 196 220 190" stroke-width="1.5" opacity=".7"/>
  </g>

  <!-- Smooth coastal rocks ringing the tide pool -->
  <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round">
    <ellipse cx="52" cy="176" rx="17" ry="11" fill="#8f7e9e"/>
    <ellipse cx="48" cy="172" rx="8" ry="4" fill="#c1b0cf" stroke="none" opacity=".7"/>
    <ellipse cx="69" cy="190" rx="14" ry="8" fill="#a88c99"/>
    <ellipse cx="66" cy="187" rx="6" ry="2.8" fill="#d6bcc7" stroke="none" opacity=".65"/>
    <ellipse cx="246" cy="174" rx="18" ry="11" fill="#8a7a9c"/>
    <ellipse cx="242" cy="170" rx="8" ry="4" fill="#bcaace" stroke="none" opacity=".7"/>
    <ellipse cx="228" cy="192" rx="14" ry="8" fill="#b38f8c"/>
    <ellipse cx="224" cy="189" rx="6" ry="2.6" fill="#e0c2be" stroke="none" opacity=".65"/>
    <ellipse cx="268" cy="188" rx="12" ry="7" fill="#776b8c"/>
    <ellipse cx="32" cy="190" rx="12" ry="7" fill="#7c7091"/>
  </g>
  <!-- Tiny resting beach shell on right rock -->
  <path d="M232 167Q238 159 244 167Q238 170 232 167Z" fill="#ffe0ea" stroke="${INK}" stroke-width="1.6"/>

  <!-- Soft shadow in tide pool under Starry -->
  <ellipse cx="150" cy="182" rx="50" ry="8" fill="#135d75" opacity=".28"/>

  <!-- STARRY -->
  <g class="friend">
    <!-- Starfish body (plump, rounded, clear silhouette) -->
    <path d="M136 62Q150 38 164 62L180 91L214 96Q237 100 220 117L195 139L201 171Q204 191 183 181L150 165L117 181Q96 191 99 171L105 139L80 117Q63 100 86 96L120 91Z" fill="url(#${p}starBody)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
    <!-- Warm painterly rim highlight & soft under-glow -->
    <path d="M142 66Q150 52 158 66M91 103L118 98M182 98L209 103" fill="none" stroke="#ffe7b3" stroke-width="2.6" stroke-linecap="round" opacity=".72"/>
    <!-- Charming starfish speckles along arms -->
    <g fill="#ffe99c" opacity=".88">
      <circle cx="150" cy="74" r="3.4"/>
      <circle cx="101" cy="110" r="3"/><circle cx="111" cy="115" r="2"/>
      <circle cx="199" cy="110" r="3"/><circle cx="189" cy="115" r="2"/>
      <circle cx="116" cy="164" r="2.8"/><circle cx="184" cy="164" r="2.8"/>
    </g>

    <!-- SHELL CROWN perched proudly on top -->
    <g stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
      <!-- Side spiral conch shells -->
      <path d="M135 55L121 41Q127 34 136 42L141 53Z" fill="url(#${p}shellSide)"/>
      <path d="M165 55L179 41Q173 34 164 42L159 53Z" fill="url(#${p}shellSide)"/>
      <!-- Central fluted pearlescent scallop shell -->
      <path d="M138 54C132 41 136 28 144 27C147 23 153 23 156 27C164 28 168 41 162 54Z" fill="url(#${p}shellMain)"/>
      <path d="M150 28V52M143 31L146 52M157 31L154 52" fill="none" stroke="#c485ba" stroke-width="1.5"/>
      <!-- Golden coral crown band -->
      <path d="M128 53Q150 61 172 53L170 59Q150 67 130 59Z" fill="#ffd466"/>
      <!-- Luminous pearls -->
      <circle cx="150" cy="59" r="3.6" fill="#fffdf8" stroke-width="2"/>
      <circle cx="137" cy="57" r="2.6" fill="#fffdf8" stroke-width="1.8"/>
      <circle cx="163" cy="57" r="2.6" fill="#fffdf8" stroke-width="1.8"/>
    </g>

    <!-- Rosy cheeks -->
    <ellipse cx="122" cy="121" rx="9.5" ry="6" fill="url(#${p}blush)"/>
    <ellipse cx="178" cy="121" rx="9.5" ry="6" fill="url(#${p}blush)"/>

    <!-- Expressive eyes & sunny smile (centered around x=150) -->
    <g fill="${INK}">
      <ellipse cx="135" cy="111" rx="5.4" ry="7.4"/>
      <ellipse cx="165" cy="111" rx="5.4" ry="7.4"/>
    </g>
    <g fill="#ffffff">
      <circle cx="133" cy="108" r="2.2"/><circle cx="137" cy="113.5" r="1.1"/>
      <circle cx="163" cy="108" r="2.2"/><circle cx="167" cy="113.5" r="1.1"/>
    </g>
    <path d="M142 121Q150 130 158 121" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
  </g>

  <!-- Floating tidepool bubbles & coastal sparkles -->
  <g class="art-float">${bubble(89, 152, 4.2)}${bubble(215, 156, 3.6)}${bubble(222, 144, 2.4)}</g>
  ${sparkle(60, 82, 7.5, '#fffef4', 0.9, 'art-twinkle', '-0.3s')}
  ${sparkle(242, 134, 8, '#fffef4', 0.9, 'art-twinkle', '-1.4s')}
  ${sparkle(150, 15, 5, '#fffce0', 0.95, 'art-twinkle', '-0.8s')}
</svg>`;
  }

  // =========================================================================
  // GUARDIAN SCENE 10: DECABOT — Glowing battery pack & rooftop garden
  // =========================================================================
  function decabotScene(p) {
    const buildings = [
      [4, 92, 32, 76, '#483f89', [10, 102, 20]],
      [40, 108, 28, 60, '#554c9b', [46, 118, 16]],
      [72, 82, 36, 86, '#3e357c', [79, 92, 22]],
      [114, 102, 30, 66, '#504796', [120, 112, 18]],
      [176, 94, 34, 74, '#443b85', [183, 104, 20]],
      [214, 78, 38, 90, '#3b3378', [222, 88, 22]],
      [256, 100, 38, 68, '#4e4594', [263, 110, 20]]
    ];
    const skyline = buildings.map(([x, y, w, h, fill, win]) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"/>` +
      `<rect x="${win[0]}" y="${win[1]}" width="${win[2]}" height="5.5" rx="2" fill="#ffe68c" opacity=".9"/>` +
      `<rect x="${win[0]}" y="${win[1] + 13}" width="${win[2] * 0.65}" height="5" rx="2" fill="#ffd670" opacity=".68"/>`
    ).join('');

    return `<svg viewBox="0 0 300 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#433a84"/>
      <stop offset="58%" stop-color="#7c72c9"/>
      <stop offset="100%" stop-color="#c3b4f5"/>
    </linearGradient>
    <radialGradient id="${p}moonGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fffce6"/>
      <stop offset="45%" stop-color="#ffeaa8" stop-opacity=".6"/>
      <stop offset="100%" stop-color="#e3d4ff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}roof" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#cbbaf5"/>
      <stop offset="55%" stop-color="#9e8fd4"/>
      <stop offset="100%" stop-color="#7668ad"/>
    </linearGradient>
    <linearGradient id="${p}metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#b4fcf0"/>
      <stop offset="48%" stop-color="#64dbd0"/>
      <stop offset="100%" stop-color="#3ca4a4"/>
    </linearGradient>
    <linearGradient id="${p}visor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fbffff"/>
      <stop offset="100%" stop-color="#dcf7f9"/>
    </linearGradient>
    <radialGradient id="${p}battGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7dfff0" stop-opacity=".95"/>
      <stop offset="45%" stop-color="#5cf2d8" stop-opacity=".42"/>
      <stop offset="100%" stop-color="#5cf2d8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d48955"/>
      <stop offset="100%" stop-color="#9c5633"/>
    </linearGradient>
    <radialGradient id="${p}lanternGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff4ad" stop-opacity=".95"/>
      <stop offset="100%" stop-color="#ffbf59" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}blush" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ff8395" stop-opacity=".75"/>
      <stop offset="100%" stop-color="#ff8395" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Twilight lavender sky -->
  <rect width="300" height="210" fill="url(#${p}sky)"/>
  <circle cx="246" cy="40" r="46" fill="url(#${p}moonGlow)" class="art-pulse"/>
  <circle cx="246" cy="40" r="19" fill="#fff9d6"/>
  <circle cx="240" cy="36" r="4" fill="#f0dfb0" opacity=".6"/>
  <circle cx="252" cy="45" r="2.6" fill="#f0dfb0" opacity=".5"/>

  <!-- Twinkling sky stars -->
  ${sparkle(36, 30, 4.5, '#fffbe0', 0.85, 'art-twinkle', '0s')}
  ${sparkle(98, 22, 3.8, '#fffbe0', 0.78, 'art-twinkle', '-1.1s')}
  ${sparkle(194, 28, 4.2, '#fffbe0', 0.8, 'art-twinkle', '-0.5s')}

  <!-- Soft twilight clouds -->
  <g class="art-drift">
    <path d="M-8 66Q16 48 42 57Q60 39 84 56Q102 53 110 66Z" fill="#e6dcff" opacity=".48"/>
    <path d="M188 70Q206 54 228 60Q244 44 268 58Q286 55 306 70Z" fill="#e6dcff" opacity=".42"/>
  </g>

  <!-- Distant atmospheric skyline -->
  <g opacity=".45" fill="#685eb5">
    <rect x="20" y="74" width="26" height="84" rx="3"/>
    <rect x="138" y="68" width="32" height="90" rx="3"/>
    <rect x="242" y="66" width="28" height="92" rx="3"/>
  </g>
  <!-- Closer storybook buildings with warm lit windows -->
  ${skyline}

  <!-- Rooftop railing -->
  <g stroke="#64569e" stroke-width="2.2" opacity=".75">
    <line x1="0" y1="146" x2="300" y2="146"/>
    <line x1="28" y1="146" x2="28" y2="164"/><line x1="68" y1="146" x2="68" y2="164"/>
    <line x1="232" y1="146" x2="232" y2="164"/><line x1="272" y1="146" x2="272" y2="164"/>
  </g>

  <!-- ROOFTOP GARDEN TERRACE -->
  <path d="M0 162Q150 144 300 162V210H0Z" fill="url(#${p}roof)"/>
  <path d="M0 164Q150 147 300 164" fill="none" stroke="#eee5ff" stroke-width="2.4" opacity=".65"/>

  <!-- Left rooftop planter box & lush greenery (inside mobile crop too) -->
  <g class="art-sway">
    <path d="M36 164Q26 142 42 138Q46 150 47 162Z" fill="#52b86a" stroke="${INK}" stroke-width="2"/>
    <path d="M52 162Q52 136 68 140Q65 153 60 162Z" fill="#6fd474" stroke="${INK}" stroke-width="2"/>
    <path d="M64 164Q76 140 88 147Q82 158 72 165Z" fill="#46a360" stroke="${INK}" stroke-width="2"/>
    ${flower(45, 144, 3.6, '#ffcf6e', '#ff7c5c')}
    ${flower(76, 149, 3.4, '#ffd9ea', '#ffe066')}
  </g>
  <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round">
    <rect x="20" y="161" width="68" height="25" rx="5" fill="url(#${p}wood)"/>
    <line x1="22" y1="173" x2="86" y2="173" stroke="#7d4124" stroke-width="1.6"/>
  </g>
  <!-- Warm glowing garden lantern perched on left planter -->
  <circle cx="58" cy="140" r="21" fill="url(#${p}lanternGlow)" class="art-pulse"/>
  <g stroke="${INK}" stroke-width="2">
    <path d="M58 161V135Q58 129 64 130" fill="none" stroke-linecap="round"/>
    <rect x="59" y="133" width="9" height="12" rx="4" fill="#fff099"/>
  </g>

  <!-- Right rooftop planter box & leafy herbs -->
  <g class="art-sway" style="animation-delay:-1.7s">
    <path d="M226 165Q220 144 234 143Q237 153 235 164Z" fill="#63cf72" stroke="${INK}" stroke-width="2"/>
    <path d="M242 164Q246 138 262 143Q258 155 250 164Z" fill="#49ad64" stroke="${INK}" stroke-width="2"/>
    <path d="M258 164Q272 143 280 151Q272 160 264 165Z" fill="#77de79" stroke="${INK}" stroke-width="2"/>
    ${flower(248, 147, 3.5, '#ffe078', '#ff8266')}
  </g>
  <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round">
    <rect x="218" y="162" width="66" height="24" rx="5" fill="url(#${p}wood)"/>
    <line x1="220" y1="174" x2="282" y2="174" stroke="#7d4124" stroke-width="1.6"/>
  </g>

  <!-- Soft ground shadow -->
  <ellipse cx="150" cy="182" rx="56" ry="9" fill="#322663" opacity=".28"/>

  <!-- DECABOT + GLOWING BATTERY PACK -->
  <g class="friend">
    <!-- Radiant aura behind the glowing battery pack -->
    <circle cx="226" cy="130" r="38" fill="url(#${p}battGlow)" class="art-pulse"/>

    <!-- Coiled power cable connecting battery pack to Decabot -->
    <path d="M180 150Q194 162 201 149Q206 139 213 146" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M180 150Q194 162 201 149Q206 139 213 146" fill="none" stroke="#ffbd59" stroke-width="2.4" stroke-linecap="round"/>

    <!-- GLOWING BATTERY PACK (clean silhouette to Decabot's right) -->
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
      <!-- Top brass terminal -->
      <rect x="219" y="95" width="14" height="8" rx="3" fill="#ffd466"/>
      <!-- Pack frame -->
      <rect x="210" y="102" width="32" height="55" rx="9" fill="#3a336e"/>
      <!-- Glowing glass core -->
      <rect x="215" y="108" width="22" height="43" rx="5" fill="#173a52" stroke-width="2"/>
      <!-- 4 glowing energy charge bars -->
      <g class="art-pulse" stroke="none">
        <rect x="218" y="111" width="16" height="7" rx="2.5" fill="#a8fff5"/>
        <rect x="218" y="120.5" width="16" height="7" rx="2.5" fill="#6bfae6"/>
        <rect x="218" y="130" width="16" height="7" rx="2.5" fill="#8dff9e"/>
        <rect x="218" y="139.5" width="16" height="7.5" rx="2.5" fill="#ffe66b"/>
      </g>
      <!-- Glass reflection highlight -->
      <path d="M219 112v33" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>
    </g>

    <!-- Antenna & cute rooftop sprout leaf -->
    <line x1="146" y1="64" x2="146" y2="36" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M146 53Q134 45 137 39Q145 41 146 53Z" fill="#78e072" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="146" cy="31" r="18" fill="url(#${p}lanternGlow)" class="art-pulse"/>
    <circle cx="146" cy="31" r="8.5" fill="#ffe066" stroke="${INK}" stroke-width="3.2"/>
    <circle cx="143.5" cy="28.5" r="2.6" fill="#fffdf2"/>

    <!-- Cute rounded robot feet -->
    <rect x="116" y="168" width="22" height="12" rx="6" fill="#50b8b5" stroke="${INK}" stroke-width="3.4"/>
    <rect x="154" y="168" width="22" height="12" rx="6" fill="#50b8b5" stroke="${INK}" stroke-width="3.4"/>

    <!-- Friendly arms -->
    <path d="M108 142Q93 144 90 132" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
    <path d="M108 142Q93 144 90 132" fill="none" stroke="#68dcd1" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="89" cy="130" r="6" fill="#ffd66b" stroke="${INK}" stroke-width="2.8"/>

    <!-- Rounded robot torso -->
    <rect x="110" y="126" width="72" height="48" rx="16" fill="url(#${p}metal)" stroke="${INK}" stroke-width="3.6"/>
    <!-- Cozy chest gauge -->
    <rect x="126" y="142" width="40" height="18" rx="7" fill="#3a336e" stroke="${INK}" stroke-width="2.4"/>
    <rect x="131" y="147" width="12" height="8" rx="3" fill="#73ffe8" class="art-pulse"/>
    <circle cx="151" cy="151" r="3" fill="#ffe16b"/>
    <circle cx="159" cy="151" r="3" fill="#ff949c"/>

    <!-- Ear bolts -->
    <rect x="84" y="92" width="11" height="22" rx="5" fill="#ffd466" stroke="${INK}" stroke-width="3"/>
    <rect x="197" y="92" width="11" height="22" rx="5" fill="#ffd466" stroke="${INK}" stroke-width="3"/>

    <!-- Head (centered for narrow mobile crop) -->
    <rect x="92" y="61" width="108" height="76" rx="24" fill="url(#${p}metal)" stroke="${INK}" stroke-width="3.8"/>
    <path d="M112 68h68" stroke="#e3fffb" stroke-width="3" stroke-linecap="round" opacity=".72"/>

    <!-- Recessed visor screen -->
    <rect x="104" y="75" width="84" height="49" rx="15" fill="url(#${p}visor)" stroke="${INK}" stroke-width="3.2"/>
    <!-- Subtle diagonal visor sheen -->
    <path d="M112 81L128 81L112 99Z" fill="#ffffff" opacity=".75"/>

    <!-- Rosy cheeks -->
    <ellipse cx="117" cy="110" rx="8.5" ry="5" fill="url(#${p}blush)"/>
    <ellipse cx="175" cy="110" rx="8.5" ry="5" fill="url(#${p}blush)"/>

    <!-- Expressive bright eyes & happy smile -->
    <g fill="${INK}">
      <ellipse cx="130" cy="99" rx="5.5" ry="7.4"/>
      <ellipse cx="162" cy="99" rx="5.5" ry="7.4"/>
    </g>
    <g fill="#ffffff">
      <circle cx="128" cy="96" r="2.2"/><circle cx="132" cy="101.5" r="1.1"/>
      <circle cx="160" cy="96" r="2.2"/><circle cx="164" cy="101.5" r="1.1"/>
    </g>
    <path d="M138 109Q146 117 154 109" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
  </g>

  <!-- Foreground terracotta sprout pot & rooftop ivy -->
  <g class="art-sway" style="animation-delay:-0.9s">
    <path d="M98 188Q90 175 101 174Q104 181 103 188Z" fill="#6cd473" stroke="${INK}" stroke-width="1.8"/>
    <path d="M105 188Q114 176 116 182Q112 187 107 189Z" fill="#4cae63" stroke="${INK}" stroke-width="1.8"/>
  </g>
  <path d="M94 187h18l-2 15H96Z" fill="#d97554" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <rect x="92" y="185" width="22" height="5" rx="2" fill="#e88a68" stroke="${INK}" stroke-width="2"/>

  <!-- Drifting twilight fireflies & battery sparks -->
  <g class="art-float">
    <circle cx="62" cy="114" r="3" fill="#fff099"/>
    <circle cx="242" cy="110" r="2.8" fill="#8ffff0"/>
    <circle cx="256" cy="134" r="2.4" fill="#fff099"/>
  </g>
  ${sparkle(56, 86, 6.5, '#fffdf2', 0.88, 'art-twinkle', '-0.4s')}
  ${sparkle(236, 86, 7.5, '#a8fff5', 0.92, 'art-twinkle', '-1.3s')}
</svg>`;
  }

  // =========================================================================
  // HATCH ART: 3 worlds x 4 stages (egg, hatchling, dragon, gold) [120x120]
  // =========================================================================
  function hatchEgg(p, t) {
    if (t === 2) {
      // Bunny Meadow Egg: warm cream speckled meadow egg nestled in clovers
      return `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs>
    <radialGradient id="${p}bg" cx="50%" cy="55%" r="48%">
      <stop offset="0%" stop-color="#e9ffd1" stop-opacity=".85"/>
      <stop offset="100%" stop-color="#a8e882" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}egg" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#fffef9"/>
      <stop offset="58%" stop-color="#fff0cc"/>
      <stop offset="100%" stop-color="#e3c08d"/>
    </radialGradient>
  </defs>
  <circle cx="60" cy="64" r="46" fill="url(#${p}bg)"/>
  <ellipse cx="60" cy="100" rx="34" ry="8" fill="#3a6b44" opacity=".22"/>
  <g class="art-wobble">
    <path d="M60 22C42 22 31 46 31 69C31 87 43 99 60 99C77 99 89 87 89 69C89 46 78 22 60 22Z" fill="url(#${p}egg)" stroke="${INK}" stroke-width="3.6"/>
    <!-- Meadow speckles & carrot-gold ribbon band -->
    <path d="M33 65Q60 76 87 65" fill="none" stroke="#ff9d47" stroke-width="6" stroke-linecap="round" opacity=".82"/>
    <path d="M35 65Q60 75 85 65" fill="none" stroke="#ffe59e" stroke-width="2" stroke-dasharray="4 4"/>
    <circle cx="48" cy="46" r="4.5" fill="#82d96c" opacity=".82"/>
    <circle cx="71" cy="52" r="5.5" fill="#ffab5c" opacity=".78"/>
    <circle cx="59" cy="36" r="3" fill="#82d96c" opacity=".75"/>
    <circle cx="46" cy="82" r="4" fill="#82d96c" opacity=".68"/>
    <circle cx="72" cy="81" r="3.4" fill="#ffab5c" opacity=".72"/>
    <path d="M46 36Q52 29 60 29" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity=".82"/>
  </g>
  ${clover(32, 95, 1.0, -18, true, '#48a856', '#8ef07d')}
  ${clover(88, 96, 0.95, 16, false, '#429e50', '#87eb78')}
  ${flower(60, 101, 3.8, '#fffef7', '#ffd24d')}
  ${sparkle(90, 32, 6, '#fff8cf', 0.95, 'art-twinkle', '0s')}
</svg>`;
    }
    if (t === 5) {
      // Starfish Beach Egg: pearlescent coral-aqua scalloped tidepool egg
      return `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs>
    <radialGradient id="${p}bg" cx="50%" cy="55%" r="48%">
      <stop offset="0%" stop-color="#c4fff9" stop-opacity=".85"/>
      <stop offset="100%" stop-color="#56d7e0" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}egg" cx="38%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#fff7f5"/>
      <stop offset="50%" stop-color="#ffc1b5"/>
      <stop offset="100%" stop-color="#e37f8c"/>
    </radialGradient>
  </defs>
  <circle cx="60" cy="64" r="46" fill="url(#${p}bg)"/>
  <ellipse cx="60" cy="100" rx="36" ry="8.5" fill="#1b7b94" opacity=".24"/>
  <g class="art-wobble">
    <path d="M60 22C42 22 31 46 31 69C31 87 43 99 60 99C77 99 89 87 89 69C89 46 78 22 60 22Z" fill="url(#${p}egg)" stroke="${INK}" stroke-width="3.6"/>
    <!-- Aqua tide wave band & scalloped ridges -->
    <path d="M33 68Q46 60 60 68Q74 76 87 68L85 80Q72 86 60 80Q48 74 35 80Z" fill="#5be3e3" opacity=".85"/>
    <path d="M44 48Q60 39 76 48" fill="none" stroke="#fff6e0" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Tiny glowing pearls -->
    <circle cx="60" cy="54" r="4" fill="#fffdf8" stroke="${INK}" stroke-width="1.6"/>
    <circle cx="48" cy="58" r="2.8" fill="#fffdf8" stroke="${INK}" stroke-width="1.4"/>
    <circle cx="72" cy="58" r="2.8" fill="#fffdf8" stroke="${INK}" stroke-width="1.4"/>
    <path d="M46 36Q52 29 60 29" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity=".82"/>
  </g>
  <!-- Small beach shell & bubbles -->
  <path d="M23 99Q31 88 39 99Q31 103 23 99Z" fill="#ffe5ee" stroke="${INK}" stroke-width="2"/>
  <g class="art-float">${bubble(92, 42, 4.5)}${bubble(85, 30, 2.6)}</g>
  ${sparkle(29, 34, 5.5, '#e8ffff', 0.92, 'art-twinkle', '-0.7s')}
</svg>`;
    }
    // Robot City Egg: mint-and-lavender storybook pod-egg with charge glow & sprout
    return `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs>
    <radialGradient id="${p}bg" cx="50%" cy="55%" r="48%">
      <stop offset="0%" stop-color="#b8fff4" stop-opacity=".75"/>
      <stop offset="100%" stop-color="#8b7de8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}egg" cx="38%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#d4fff8"/>
      <stop offset="55%" stop-color="#76ded4"/>
      <stop offset="100%" stop-color="#5d72b8"/>
    </radialGradient>
  </defs>
  <circle cx="60" cy="64" r="46" fill="url(#${p}bg)"/>
  <ellipse cx="60" cy="100" rx="34" ry="8" fill="#372d6e" opacity=".25"/>
  <g class="art-wobble">
    <path d="M60 22C42 22 31 46 31 69C31 87 43 99 60 99C77 99 89 87 89 69C89 46 78 22 60 22Z" fill="url(#${p}egg)" stroke="${INK}" stroke-width="3.6"/>
    <!-- Hinged brass seam & glowing charge strip -->
    <path d="M32 66Q60 73 88 66" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="44" y="54" width="32" height="12" rx="6" fill="#362f6b" stroke="${INK}" stroke-width="2.2"/>
    <g class="art-pulse">
      <rect x="48" y="57.5" width="7" height="5" rx="2" fill="#7dffef"/>
      <rect x="57" y="57.5" width="7" height="5" rx="2" fill="#99ff94"/>
      <rect x="66" y="57.5" width="6" height="5" rx="2" fill="#ffe46b"/>
    </g>
    <!-- Cute rivets -->
    <circle cx="42" cy="76" r="2.3" fill="#ffd96e" stroke="${INK}" stroke-width="1.2"/>
    <circle cx="78" cy="76" r="2.3" fill="#ffd96e" stroke="${INK}" stroke-width="1.2"/>
    <path d="M46 36Q52 29 60 29" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
  </g>
  <!-- Rooftop sprout beside egg -->
  <g class="art-sway">
    <path d="M89 98Q89 85 95 81" fill="none" stroke="#2f6f3b" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M90 88Q80 80 86 76Q92 78 90 88Z" fill="#78e372" stroke="${INK}" stroke-width="1.8"/>
    <path d="M92 84Q102 77 101 84Q97 89 92 84Z" fill="#54c462" stroke="${INK}" stroke-width="1.8"/>
  </g>
  ${sparkle(29, 34, 6, '#a8fff5', 0.95, 'art-twinkle', '-0.4s')}
</svg>`;
  }

  function hatchHatchling(p, t) {
    if (t === 2) {
      // Bunny Meadow Hatchling: mint-and-buttercup baby dragon-bunny peeking from cracked meadow egg
      return `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs>
    <radialGradient id="${p}bg" cx="50%" cy="54%" r="48%">
      <stop offset="0%" stop-color="#ecffd6" stop-opacity=".85"/>
      <stop offset="100%" stop-color="#8de374" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}baby" cx="42%" cy="34%" r="66%">
      <stop offset="0%" stop-color="#c9ff9c"/>
      <stop offset="60%" stop-color="#76d96e"/>
      <stop offset="100%" stop-color="#48a858"/>
    </radialGradient>
    <linearGradient id="${p}shell" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fffdf7"/>
      <stop offset="100%" stop-color="#ebd0a4"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="64" r="46" fill="url(#${p}bg)"/>
  <ellipse cx="60" cy="103" rx="34" ry="7.5" fill="#31613c" opacity=".22"/>
  <g class="friend">
    <!-- Little leafy wing buds -->
    <path d="M32 63Q18 53 23 43Q34 45 38 56Z" fill="#9bf075" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M88 63Q102 53 97 43Q86 45 82 56Z" fill="#9bf075" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Floppy bunny-dragon ears -->
    <ellipse cx="45" cy="28" rx="8.5" ry="18" transform="rotate(-18 45 28)" fill="url(#${p}baby)" stroke="${INK}" stroke-width="3.2"/>
    <ellipse cx="45" cy="29" rx="4" ry="11" transform="rotate(-18 45 29)" fill="#ffbdba"/>
    <ellipse cx="75" cy="28" rx="8.5" ry="18" transform="rotate(18 75 28)" fill="url(#${p}baby)" stroke="${INK}" stroke-width="3.2"/>
    <ellipse cx="75" cy="29" rx="4" ry="11" transform="rotate(18 75 29)" fill="#ffbdba"/>
    <!-- Round baby head & chest -->
    <circle cx="60" cy="56" r="24" fill="url(#${p}baby)" stroke="${INK}" stroke-width="3.4"/>
    <ellipse cx="60" cy="64" rx="14" ry="10" fill="#fff7cc" opacity=".78"/>
    <!-- Cute eyes & blush -->
    <g fill="${INK}"><circle cx="50" cy="53" r="4.3"/><circle cx="70" cy="53" r="4.3"/></g>
    <g fill="#ffffff"><circle cx="48.6" cy="51.2" r="1.6"/><circle cx="68.6" cy="51.2" r="1.6"/></g>
    <ellipse cx="42" cy="60" rx="4.5" ry="2.8" fill="#ff8fa1" opacity=".7"/>
    <ellipse cx="78" cy="60" rx="4.5" ry="2.8" fill="#ff8fa1" opacity=".7"/>
    <path d="M55 60Q60 65 65 60" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    <!-- Little paws gripping the cracked shell rim -->
    <ellipse cx="43" cy="73" rx="6.5" ry="4.8" fill="#9ef285" stroke="${INK}" stroke-width="2.6"/>
    <ellipse cx="77" cy="73" rx="6.5" ry="4.8" fill="#9ef285" stroke="${INK}" stroke-width="2.6"/>
  </g>
  <!-- Cracked speckled eggshell cup -->
  <path d="M30 70L40 78L49 69L60 79L71 69L80 78L90 70C90 90 77 102 60 102C43 102 30 90 30 70Z" fill="url(#${p}shell)" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
  <circle cx="46" cy="88" r="3.5" fill="#ffab5c" opacity=".8"/>
  <circle cx="72" cy="86" r="4" fill="#82d96c" opacity=".78"/>
  ${clover(27, 98, 0.85, -18, true, '#48a856', '#8ef07d')}
  ${sparkle(95, 28, 6, '#fff7cc', 0.95, 'art-twinkle', '-0.3s')}
</svg>`;
    }
    if (t === 5) {
      // Starfish Beach Hatchling: rosy coral tidepool baby peeking out of pearlescent shell
      return `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs>
    <radialGradient id="${p}bg" cx="50%" cy="54%" r="48%">
      <stop offset="0%" stop-color="#c9fff9" stop-opacity=".85"/>
      <stop offset="100%" stop-color="#4fd4de" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}baby" cx="42%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#ffd294"/>
      <stop offset="56%" stop-color="#ff8d6b"/>
      <stop offset="100%" stop-color="#e35b64"/>
    </radialGradient>
    <linearGradient id="${p}shell" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff4f5"/>
      <stop offset="100%" stop-color="#f0b0bd"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="64" r="46" fill="url(#${p}bg)"/>
  <ellipse cx="60" cy="103" rx="34" ry="7.5" fill="#176e87" opacity=".24"/>
  <g class="friend">
    <!-- Aqua fin-ears & tiny sea wings -->
    <path d="M36 47Q20 35 26 25Q37 29 44 41Z" fill="#63ede8" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M84 47Q100 35 94 25Q83 29 76 41Z" fill="#63ede8" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Tiny pearl shell tuft on crown -->
    <path d="M51 35Q60 19 69 35Z" fill="#ffe6f2" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Round coral baby head -->
    <circle cx="60" cy="56" r="24" fill="url(#${p}baby)" stroke="${INK}" stroke-width="3.4"/>
    <circle cx="60" cy="40" r="3" fill="#ffe89c"/>
    <!-- Big bright eyes & smile -->
    <g fill="${INK}"><circle cx="50" cy="54" r="4.3"/><circle cx="70" cy="54" r="4.3"/></g>
    <g fill="#ffffff"><circle cx="48.6" cy="52.2" r="1.6"/><circle cx="68.6" cy="52.2" r="1.6"/></g>
    <ellipse cx="42" cy="61" rx="4.5" ry="2.8" fill="#ff5c7c" opacity=".55"/>
    <ellipse cx="78" cy="61" rx="4.5" ry="2.8" fill="#ff5c7c" opacity=".55"/>
    <path d="M55 61Q60 66 65 61" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    <!-- Little flippers on rim -->
    <ellipse cx="43" cy="73" rx="6.5" ry="4.5" fill="#ff9f78" stroke="${INK}" stroke-width="2.6"/>
    <ellipse cx="77" cy="73" rx="6.5" ry="4.5" fill="#ff9f78" stroke="${INK}" stroke-width="2.6"/>
  </g>
  <!-- Cracked pearlescent tidepool shell -->
  <path d="M30 70L41 78L50 69L60 79L70 69L79 78L90 70C90 90 77 102 60 102C43 102 30 90 30 70Z" fill="url(#${p}shell)" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M34 84Q60 92 86 84" fill="none" stroke="#5be3e3" stroke-width="4" opacity=".82"/>
  <g class="art-float">${bubble(95, 42, 4)}${bubble(25, 44, 3.2)}</g>
  ${sparkle(92, 22, 5.5, '#e8ffff', 0.95, 'art-twinkle', '-0.9s')}
</svg>`;
    }
    // Robot City Hatchling: wide-eyed mecha-sprout baby popping out of hinged pod-egg
    return `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs>
    <radialGradient id="${p}bg" cx="50%" cy="54%" r="48%">
      <stop offset="0%" stop-color="#c2fff5" stop-opacity=".8"/>
      <stop offset="100%" stop-color="#8778e3" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}baby" cx="42%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#b8fff4"/>
      <stop offset="56%" stop-color="#60d6cc"/>
      <stop offset="100%" stop-color="#3b9c9e"/>
    </radialGradient>
    <linearGradient id="${p}shell" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d4f7f7"/>
      <stop offset="100%" stop-color="#7c8bc9"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="64" r="46" fill="url(#${p}bg)"/>
  <ellipse cx="60" cy="103" rx="34" ry="7.5" fill="#322866" opacity=".25"/>
  <g class="friend">
    <!-- Tiny copper-gold tech wings -->
    <path d="M33 61L18 47L26 40L39 51Z" fill="#ffd46b" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M87 61L102 47L94 40L81 51Z" fill="#ffd46b" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Glowing antenna & little green leaf -->
    <line x1="60" y1="34" x2="60" y2="21" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M60 29Q51 24 53 20Q59 21 60 29Z" fill="#7be372" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="60" cy="18" r="5" fill="#ffe46b" stroke="${INK}" stroke-width="2.6" class="art-pulse"/>
    <!-- Rounded mecha-baby head -->
    <rect x="36" y="34" width="48" height="40" rx="18" fill="url(#${p}baby)" stroke="${INK}" stroke-width="3.4"/>
    <rect x="43" y="42" width="34" height="23" rx="9" fill="#f7ffff" stroke="${INK}" stroke-width="2.2"/>
    <g fill="${INK}"><circle cx="52" cy="52" r="3.8"/><circle cx="68" cy="52" r="3.8"/></g>
    <g fill="#ffffff"><circle cx="50.8" cy="50.5" r="1.4"/><circle cx="66.8" cy="50.5" r="1.4"/></g>
    <path d="M56 58Q60 62 64 58" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="44" cy="73" rx="6" ry="4.5" fill="#78e8dc" stroke="${INK}" stroke-width="2.6"/>
    <ellipse cx="76" cy="73" rx="6" ry="4.5" fill="#78e8dc" stroke="${INK}" stroke-width="2.6"/>
  </g>
  <!-- Cracked tech pod-egg shell -->
  <path d="M30 70L40 77L50 70L60 78L70 70L80 77L90 70C90 90 77 102 60 102C43 102 30 90 30 70Z" fill="url(#${p}shell)" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
  <rect x="48" y="84" width="24" height="7" rx="3.5" fill="#362f6b"/>
  <rect x="51" y="86" width="10" height="3" rx="1.5" fill="#7dffef" class="art-pulse"/>
  <rect x="63" y="86" width="6" height="3" rx="1.5" fill="#ffe46b"/>
  ${sparkle(95, 28, 6, '#9efff5', 0.95, 'art-twinkle', '-0.5s')}
</svg>`;
  }

  function hatchDragon(p, t, gold) {
    // World-themed full dragons AND radiant gold mastery variants!
    const pal = gold
      ? {
          bg1: '#fff7bd', bg2: '#ffc845',
          body1: '#fff5b0', body2: '#ffc842', body3: '#c97b18',
          belly: '#fffce3',
          wing1: '#ffe678', wing2: '#e89624',
          crest: t === 2 ? '#5ee078' : t === 5 ? '#ffe3f0' : '#73fff0',
          shadow: '#7a4b0c'
        }
      : t === 2
      ? {
          bg1: '#e8ffd4', bg2: '#7ce073',
          body1: '#b8f78b', body2: '#5ec968', body3: '#348c4d',
          belly: '#fff5bf',
          wing1: '#ffe278', wing2: '#ff9642',
          crest: '#ff9642',
          shadow: '#2b5e39'
        }
      : t === 5
      ? {
          bg1: '#c7fff9', bg2: '#4cd2de',
          body1: '#ffcf8f', body2: '#ff805c', body3: '#cf4856',
          belly: '#fff4d4',
          wing1: '#8efaf2', wing2: '#2ebac7',
          crest: '#ffe0ee',
          shadow: '#1b657d'
        }
      : {
          bg1: '#c4fff6', bg2: '#877be8',
          body1: '#a8fcf0', body2: '#55cfc7', body3: '#38859c',
          belly: '#f5ffff',
          wing1: '#ffe073', wing2: '#d48d3b',
          crest: '#7afff0',
          shadow: '#302663'
        };

    const goldRays = gold
      ? `<circle cx="60" cy="60" r="48" fill="#ffe270" opacity=".32" class="art-pulse"/>
         <g class="art-pulse" opacity=".78" fill="#ffca3a">
          <polygon points="60,3 65,20 55,20"/><polygon points="60,117 65,100 55,100"/>
          <polygon points="3,60 20,55 20,65"/><polygon points="117,60 100,55 100,65"/>
          <polygon points="18,18 33,28 28,33"/><polygon points="102,18 87,28 92,33"/>
          <polygon points="18,102 33,92 28,87"/><polygon points="102,102 87,92 92,87"/>
        </g>`
      : '';

    // World-specific ears/crest/horns & tail tip
    const headAccent = t === 2
      ? // Bunny-eared meadow dragon crest
        `<ellipse cx="47" cy="24" rx="6.5" ry="15" transform="rotate(-18 47 24)" fill="url(#${p}body)" stroke="${INK}" stroke-width="2.8"/>
         <ellipse cx="47" cy="25" rx="3" ry="8.5" transform="rotate(-18 47 25)" fill="#ffb9ba"/>
         <ellipse cx="73" cy="24" rx="6.5" ry="15" transform="rotate(18 73 24)" fill="url(#${p}body)" stroke="${INK}" stroke-width="2.8"/>
         <ellipse cx="73" cy="25" rx="3" ry="8.5" transform="rotate(18 73 25)" fill="#ffb9ba"/>
         ${gold ? '' : `<path d="M56 29Q60 21 64 29" fill="${pal.crest}" stroke="${INK}" stroke-width="2"/>`}`
      : t === 5
      ? // Tidepool scalloped shell crest & sea-fin ears
        `<path d="M40 36Q27 27 33 19Q43 22 48 32Z" fill="url(#${p}wing)" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
         <path d="M80 36Q93 27 87 19Q77 22 72 32Z" fill="url(#${p}wing)" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
         <path d="M49 32C46 21 52 14 60 14C68 14 74 21 71 32Z" fill="${pal.crest}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
         <circle cx="60" cy="28" r="2.8" fill="#fffdf8" stroke="${INK}" stroke-width="1.5"/>`
      : // Clockwork rooftop dragon: glowing antenna crest + brass ear horns
        `<path d="M42 35L32 22L47 28Z" fill="#ffd96b" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
         <path d="M78 35L88 22L73 28Z" fill="#ffd96b" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
         <line x1="60" y1="30" x2="60" y2="17" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
         <circle cx="60" cy="14.5" r="5" fill="${pal.crest}" stroke="${INK}" stroke-width="2.4" class="art-pulse"/>`;

    const crownOverlay = (t === 2 && gold)
      ? clover(60, 27, 0.78, 0, true, '#42cc66', '#b0ffa6')
      : '';

    const wingDetail = t === 2
      ? `<path d="M36 56Q27 48 24 41M84 56Q93 48 96 41" fill="none" stroke="${gold ? '#fff7bd' : '#fff3b8'}" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>`
      : t === 5
      ? `<path d="M37 56L22 42M38 60L24 51M83 56L98 42M82 60L96 51" fill="none" stroke="#e6ffff" stroke-width="1.5" stroke-linecap="round" opacity=".85"/>`
      : `<path d="M36 55L24 40M84 55L96 40" fill="none" stroke="#7afff0" stroke-width="2.2" stroke-linecap="round" opacity=".9"/>`;

    const tailTip = t === 2
      ? clover(98, 72, 0.72, 22, true, gold ? '#ffcf45' : '#4ab559', gold ? '#fff7b0' : '#96f283')
      : t === 5
      ? `<path d="M93 74Q104 62 108 72Q102 78 96 77Q105 84 95 86Z" fill="url(#${p}wing)" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`
      : `<path d="M93 74Q103 63 105 70Q101 76 94 76Z" fill="#70df70" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
         <circle cx="95" cy="75" r="3.2" fill="${pal.crest}" stroke="${INK}" stroke-width="1.6"/>`;

    const chestDetail = t === 10
      ? `<rect x="51" y="72" width="18" height="10" rx="4.5" fill="#352e6b" stroke="${INK}" stroke-width="1.8"/>
         <rect x="54.5" y="75" width="11" height="4" rx="2" fill="${gold ? '#7dffef' : '#7afff0'}" class="art-pulse"/>`
      : `<path d="M51 75Q60 79 69 75M52 82Q60 86 68 82" fill="none" stroke="#d4a66a" stroke-width="1.6" stroke-linecap="round" opacity=".65"/>`;

    const sparkles = gold
      ? sparkle(21, 22, 8.5, '#ffbe2e', 0.96, 'art-twinkle', '0s') +
        sparkle(21, 22, 4.5, '#fffef4', 0.98, 'art-twinkle', '0s') +
        sparkle(99, 24, 8, '#ffbe2e', 0.95, 'art-twinkle', '-0.9s') +
        sparkle(99, 24, 4.2, '#fffef4', 0.98, 'art-twinkle', '-0.9s') +
        sparkle(18, 86, 6, '#f7ae20', 0.9, 'art-twinkle', '-1.5s') +
        sparkle(103, 92, 6.5, '#ffbe2e', 0.92, 'art-twinkle', '-0.4s')
      : sparkle(96, 26, 6, '#ffdb6e', 0.85, 'art-twinkle', '-0.4s') +
        sparkle(22, 30, 4.5, '#ffdb6e', 0.78, 'art-twinkle', '-1.2s');

    return `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs>
    <radialGradient id="${p}bg" cx="50%" cy="52%" r="50%">
      <stop offset="0%" stop-color="${pal.bg1}" stop-opacity="${gold ? '.95' : '.82'}"/>
      <stop offset="100%" stop-color="${pal.bg2}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}body" cx="40%" cy="30%" r="72%">
      <stop offset="0%" stop-color="${pal.body1}"/>
      <stop offset="56%" stop-color="${pal.body2}"/>
      <stop offset="100%" stop-color="${pal.body3}"/>
    </radialGradient>
    <linearGradient id="${p}wing" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${pal.wing1}"/>
      <stop offset="100%" stop-color="${pal.wing2}"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="52" fill="url(#${p}bg)"/>
  ${goldRays}
  <ellipse cx="60" cy="103" rx="34" ry="7.5" fill="${pal.shadow}" opacity=".24"/>

  <g class="friend">
    <!-- Curled dragon tail -->
    <path d="M74 88Q98 92 96 74" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
    <path d="M74 88Q98 92 96 74" fill="none" stroke="url(#${p}body)" stroke-width="5.6" stroke-linecap="round"/>
    ${tailTip}

    <!-- Expressive dragon wings -->
    <path d="M40 66C20 58 14 40 24 34C32 30 37 40 44 49Z" fill="url(#${p}wing)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M80 66C100 58 106 40 96 34C88 30 83 40 76 49Z" fill="url(#${p}wing)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    ${wingDetail}

    <!-- Plump dragon body & warm belly -->
    <ellipse cx="60" cy="77" rx="23" ry="22" fill="url(#${p}body)" stroke="${INK}" stroke-width="3.4"/>
    <ellipse cx="60" cy="79" rx="14" ry="15" fill="${pal.belly}"/>
    ${chestDetail}

    <!-- Cute feet & paws -->
    <ellipse cx="46" cy="96" rx="9" ry="5.5" fill="url(#${p}body)" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="74" cy="96" rx="9" ry="5.5" fill="url(#${p}body)" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="41" cy="74" rx="6" ry="4.5" transform="rotate(20 41 74)" fill="url(#${p}body)" stroke="${INK}" stroke-width="2.6"/>
    <ellipse cx="79" cy="74" rx="6" ry="4.5" transform="rotate(-20 79 74)" fill="url(#${p}body)" stroke="${INK}" stroke-width="2.6"/>

    <!-- Head & world-specific crest/ears -->
    ${headAccent}
    <ellipse cx="60" cy="48" rx="23" ry="19" fill="url(#${p}body)" stroke="${INK}" stroke-width="3.4"/>
    <path d="M47 35Q60 30 73 35" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".68"/>
    ${crownOverlay}

    <!-- Joyful dragon face -->
    <g fill="${INK}"><ellipse cx="50" cy="46" rx="4" ry="5"/><ellipse cx="70" cy="46" rx="4" ry="5"/></g>
    <g fill="#ffffff"><circle cx="48.8" cy="44" r="1.6"/><circle cx="68.8" cy="44" r="1.6"/></g>
    <ellipse cx="42" cy="53" rx="4.4" ry="2.6" fill="#ff7f95" opacity=".6"/>
    <ellipse cx="78" cy="53" rx="4.4" ry="2.6" fill="#ff7f95" opacity=".6"/>
    <path d="M53 54Q60 61 67 54" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <!-- Cute tiny snout freckles/nostrils -->
    <circle cx="57" cy="51" r="1.1" fill="${INK}"/><circle cx="63" cy="51" r="1.1" fill="${INK}"/>
  </g>
  ${sparkles}
</svg>`;
  }

  function renderScene(t) {
    const n = Number(t);
    const p = prefix();
    if (n === 5) return starryScene(p);
    if (n === 10) return decabotScene(p);
    return bunnyScene(p);
  }

  function renderHatch(table, stage) {
    const n = Number(table);
    const world = n === 5 ? 5 : n === 10 ? 10 : 2;
    const s = String(stage || 'egg').toLowerCase().trim();
    const p = prefix();
    if (s === 'hatchling') return hatchHatchling(p, world);
    if (s === 'dragon') return hatchDragon(p, world, false);
    if (s === 'gold') return hatchDragon(p, world, true);
    return hatchEgg(p, world);
  }

  return { renderScene, renderHatch };
})();

function scene(t) {
  return _smkArt.renderScene(t);
}

function hatchArt(table, stage) {
  return _smkArt.renderHatch(table, stage);
}
