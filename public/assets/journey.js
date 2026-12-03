/* Photographic composite supplied as a single image; no motion or UI state. */
export function journeyMarkup(lang = 'zh') {
  const isEnglish = lang === 'en';
  const caption = isEnglish ? 'Places along the way' : '沿途';
  const alt = isEnglish
    ? 'A composite tiny-planet image with a larger central portrait in a mint-green jacket, surrounded by Jinci Temple, the Forbidden City, and Yale’s Harkness Tower.'
    : '合成小星球图：中央是身穿浅绿色外套的人物，周围融合晋祠、故宫与耶鲁 Harkness Tower 的地标景象。';

  return `<section class="journey journey-planet-section" aria-label="${caption}">
    <figure class="journey-planet">
      <div class="journey-composite" role="img" aria-label="${alt}"><img class="journey-world" src="/assets/journey-planet.png" width="1254" height="1254" alt="" loading="eager" decoding="async"><img class="journey-person" src="/assets/journey-person.png" width="940" height="1673" alt="" loading="eager" decoding="async"></div>
      <figcaption>${caption}</figcaption>
    </figure>
    <details class="planet-credits"><summary>${isEnglish?'Image sources':'图像来源'}</summary><p>${isEnglish?'Personal portrait cutout layered over a landmark composite created with image-editing tools. Landscape adaptation: CC BY-SA 4.0; the personal portrait remains separate.':'人物抠图叠放于地标合成图中央。地标改编图采用 CC BY-SA 4.0，个人照片为独立图层。'}</p><ul><li><a href="https://commons.wikimedia.org/wiki/File:Hall_of_Supreme_Harmony.JPG" target="_blank" rel="noopener noreferrer">${isEnglish?'Hall of Supreme Harmony':'故宫太和殿'}</a> · Gisling · <a href="https://creativecommons.org/licenses/by/3.0" target="_blank" rel="noopener noreferrer">CC BY 3.0</a></li><li><a href="https://commons.wikimedia.org/wiki/File:%E5%A4%95%E9%98%B3%E4%B8%8B%E7%9A%84%E6%99%8B%E7%A5%A0%E5%9C%A3%E6%AF%8D%E6%AE%BF.jpg" target="_blank" rel="noopener noreferrer">${isEnglish?'Jinci Temple':'晋祠圣母殿'}</a> · Patrick20242023 · <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></li><li><a href="https://commons.wikimedia.org/wiki/File:2014-04-17-Yale-Old-Campus-Courtyard-Harkness-Tower.jpg" target="_blank" rel="noopener noreferrer">${isEnglish?'Yale Harkness Tower':'Yale Harkness Tower'}</a> · Gunnar Klack · <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></li></ul></details>
  </section>`;
}
