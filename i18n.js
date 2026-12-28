(() => {
  // Keep the original Korean copy as the reversible source for each text node.
  const translations = [
    ['Skip to work', '작품으로 바로 이동'],
    ['CV FILM home', 'CV FILM 처음으로'],
    ['Main navigation', '주 메뉴'],
    ['Work categories', '작품 분류'],
    ['WORK', '작품'], ['ABOUT', '소개'], ['CONTACT', '연락'],
    ['INTRODUCTION', '소개'], ['INDEX', '목차'],
    ['FILM & VISUAL ARTS', '영화와 시각예술'],
    ['DIRECTOR / FILMMAKER', '감독 / 영화제작자'],
    ['VISUAL ARTIST', '시각예술가'],
    ['Director.', '감독.'], ['Filmmaker.', '영화 제작자.'], ['Visual Artist.', '시각예술가.'],
    ['EXPLORE WORK', '작품 보기'],
    ['The work', '작품'], ['IMAGE / MOTION', '이미지 / 영상'],
    ['All', '전체'], ['Film', '영화'], ['Art Film', '아트필름'],
    ['Commercial', '광고'], ['Graphic Design', '그래픽 디자인'],
    ['LIGHT', '화이트'], ['DARK', '블랙'],
    ['GRAPHIC DESIGN', '그래픽 디자인'],
    ['STILLS', '스틸 이미지'], ['STATIC GRAPHIC', '정지 그래픽'],
    ['SELECTED WORKS / 2020—2026', '선별 작품 / 2020—2026'],
    ['Ebb', '끝'],
    ['Project gallery', '작품 갤러리'], ['PROJECT GALLERY', '작품 갤러리'],
    ['SWIPE TO EXPLORE', '밀어서 작품 보기'],
    ['Previous projects', '이전 작품'], ['Next projects', '다음 작품'],
    ['Project thumbnails', '작품 대표 이미지 목록'],
    ['2026 / Narrative film / 29 min 56 sec', '2026 / 극영화 / 29분 56초'],
    ['Direction 100% · Screenplay 100% · Editing 90%', '연출 100% · 각본 100% · 편집 90%'],
    ['Independent project · Color grading outsourced', '개인 작업 · 색보정 외주'],
    ['View original video ↗', '원본 사이트에서 보기 ↗'],
    ['(opens in a new tab)', '(새 창)'],
    ['2025 / Brand film / 1 min 30 sec', '2025 / 브랜드 필름 / 1분 30초'],
    ['Production 100%', '제작 100%'],
    ['Studio Chaya · Model casting, location selection, budget management, and on-set operations. No directing or cinematography.', 'Studio Chaya · 모델 섭외, 로케이션 선정, 예산 관리, 현장 운영. 연출·촬영 미참여.'],
    ['2021 / Art film', '2021 / 아트필름'],
    ['Cinematography 100%', '촬영 100%'],
    ['Spring, Abandoned', '버린 봄'],
    ['2023 / Independent feature film / 1 hr 6 min', '2023 / 장편 독립영화 / 1시간 6분'],
    ['Assistant director · Storyboards · Costume concept · Sound', '조연출 · 스토리보드 · 의상 콘셉트 · 음향 참여'],
    ['Tumblbug crowdfunding', '텀블벅 펀딩'],
    ['Drying rack', '빨랫대'],
    ['2020 / Short film / 23 min', '2020 / 단편영화 / 23분'],
    ['Directing team · Editing', '연출부 · 편집'],
    ['Film Studies Society showcase', '영상학술회 작품전'],
    ['Shining Beauty to the Universe, Neo-outerearthian', '빛나는 아름다움을 우주로, 신외계교'],
    ['2023 / Mockumentary / 6 min 51 sec', '2023 / 페이크 다큐멘터리 / 6분 51초'],
    ['Direction 100%', '연출 100%'],
    ['Graduation project', '졸업 작품'],
    ['2020 / Art film', '2020 / 아트필름'],
    ['Concept · Direction · Cinematography 100%', '기획 · 연출 · 촬영 100%'],
    ['Independent study · Solo project', '개인 습작 · 단독 작업'],
    ['Spell of the Heart', '마음의 주술'],
    ['2022 / Short art film / 2 min', '2022 / 단편 아트필름 / 2분'],
    ['Personal project', '개인 작업'],
    ['Seoul Forest Tulip Festival', '서울숲 튤립축제'],
    ['Graphic design', '그래픽 디자인'],
    ['Concept · Production · Design 100%', '기획 · 제작 · 디자인 100%'],
    ['Your browser does not support video playback.', '영상 재생을 지원하지 않는 브라우저입니다.'],
    ['Moving illustration / approx. 1 min', '무빙 일러스트 / 약 1분'],
    ['Letter', '편지'],
    ['Moving illustration / approx. 51 sec', '무빙 일러스트 / 약 51초'],
    ['Graphics and Objects', '그래픽과 오브제'],
    ['Poster design', '포스터 디자인'],
    ['Picture book creation · Cover graphic design', '동화책 제작 · 표지 그래픽 디자인'],
    ['Cover design 100%', '표지 디자인 100%'],
    ['All categories are shown. JavaScript is required for filters and color transitions.', '모든 분류를 표시합니다. 분류 필터와 색상 전환은 JavaScript가 필요합니다.'],
    ['Cho Keum Seong works across film, art film, brand video, and graphic design.', '영화와 아트필름, 브랜드 영상과 그래픽 디자인을 작업하는 조금성입니다.'],
    ['After graduating from Hongik University with a degree in Visual Communication Design, I have built experience in directing, cinematography, production, and editing.', '홍익대학교 시각디자인학과를 졸업하고, 연출·촬영·제작·편집의 경험을 쌓아 왔습니다.'],
    ['EDUCATION', '학력'], ['EXPERIENCE', '경력'],
    ['Hongik University, Visual Communication Design', '홍익대학교 시각디자인학과'],
    ['2019 enrolled — 2025 graduated', '2019 입학 — 2025 졸업'],
    ['CJ ENM TVING SNS Content Design Team intern', 'CJ ENM 티빙 SNS 콘텐츠 디자인팀 인턴'],
    ['Seoul International Experimental Film Festival volunteer', '서울 국제 실험 영화제 자원봉사'],
    ['Assistant director, Spring, Abandoned', '장편영화 〈버린 봄〉 조연출'],
    ['Get in touch', '연락하기'],
    ['BACK TO TOP', '맨 위로'],
    ['BACK TO TOP ↑', '맨 위로 ↑'],
    ['Change photo order', '사진 순서 바꾸기'],
    ['Finish reordering', '순서 변경 완료'],
    ['Drag photos or use the ↑ ↓ buttons. The order is saved in this browser.', '사진을 끌어 옮기거나 ↑ ↓ 버튼을 누르세요. 순서는 이 브라우저에 저장됩니다.'],
    ['The photo order changed, but it could not be saved in this browser.', '사진 순서는 바뀌었지만 이 브라우저에 저장할 수 없습니다.'],
    ['View video in a new tab ↗', '영상 별도 창에서 보기 ↗'],
    ['MAIN PAGE — DESIGN PREVIEW', '메인 페이지 — 디자인 미리보기'],
    ['CKS / FILM & VISUAL ARTS', 'CKS / 영화와 시각예술']
  ];

  const enByKo = new Map(translations.map(([en, ko]) => [ko, en]));
  const koByEn = new Map(translations.map(([en, ko]) => [en, ko]));
  const textSources = new WeakMap();
  const attributeSources = new WeakMap();
  let locale = 'en';
  const button = document.querySelector('.language-toggle');

  function translate(value, language) {
    const direct = (language === 'en' ? enByKo : koByEn).get(value);
    if (direct) return direct;
    const section = value.match(/^(\d{2}) \/ (INTRODUCTION|WORK|ABOUT|CONTACT|LIGHT|DARK|소개|작품|연락|밝음|어둠)$/);
    if (section) {
      const names = language === 'en'
        ? { 소개: section[1] === '01' ? 'INTRODUCTION' : 'ABOUT', 작품: 'WORK', 연락: 'CONTACT', 밝음: 'LIGHT', 어둠: 'DARK' }
        : { INTRODUCTION: '소개', WORK: '작품', ABOUT: '소개', CONTACT: '연락', LIGHT: '화이트', DARK: '블랙' };
      return `${section[1]} / ${names[section[2]] || section[2]}`;
    }
    const index = value.match(/^(\d{2}) \/ (FILM|ART FILM|COMMERCIAL|GRAPHIC DESIGN|영화|아트필름|광고|그래픽 디자인)$/);
    if (index) {
      const names = language === 'en'
        ? { 영화: 'FILM', 아트필름: 'ART FILM', 광고: 'COMMERCIAL', '그래픽 디자인': 'GRAPHIC DESIGN' }
        : { FILM: '영화', 'ART FILM': '아트필름', COMMERCIAL: '광고', 'GRAPHIC DESIGN': '그래픽 디자인' };
      return `${index[1]} / ${names[index[2]] || index[2]}`;
    }
    const count = value.match(/^(\d+) WORKS$/);
    if (language === 'ko' && count) return `${count[1]}개 작품`;
    const koreanCount = value.match(/^(\d+)개 작품$/);
    if (language === 'en' && koreanCount) return `${koreanCount[1]} WORKS`;
    const photoMove = value.match(/^(\d+)(?:번째 사진 (위|아래)로 이동| photo (up|down))$/);
    if (photoMove) return language === 'en'
      ? `Move photo ${photoMove[1]} ${photoMove[2] === '위' ? 'up' : 'down'}`
      : `${photoMove[1]}번째 사진 ${photoMove[3] === 'up' ? '위' : '아래'}로 이동`;
    return value;
  }

  const altWords = [
    ['내 안의 무지개', 'Rainbow in My Heart'], ['빛나는 아름다움을 우주로, 신외계교', 'Shining Beauty to the Universe, Neo-outerearthian'],
    ['서울숲 튤립축제', 'Seoul Forest Tulip Festival'], ['그래픽과 오브제', 'Graphics and Objects'],
    ['마음의 주술', 'Spell of the Heart'], ['버린 봄', 'Spring, Abandoned'], ['빨랫대', 'Drying rack'], ['끝', 'Ebb'], ['편지', 'Letter'],
    ['동화책 표지', 'picture book cover'], ['검정 배경 채색 버전', 'color version on black'], ['검정 배경 무채색 버전', 'monochrome version on black'],
    ['대표 이미지', 'cover image'], ['영상 플레이어', 'video player'], ['무빙 일러스트', 'moving illustration'], ['고정 그래픽', 'static graphic'],
    ['스틸샷', 'still'], ['스틸', 'still'], ['아트필름', 'art film'], ['페이크 다큐멘터리', 'mockumentary'], ['단편영화', 'short film'],
    ['포스터 디자인 3종', 'three poster designs'], ['인쇄물과 액자 오브제', 'printed work and framed objects'],
    ['다채로운 튤립 꽃잎 그래픽', 'colorful tulip petal graphic'], ['4월의 잔해 제목 페이지', 'April Remains title page'],
    ['튤립 꽃잎 아카이브', 'tulip petal archive'], ['튤립 꽃잎 구성', 'tulip petal composition'], ['발행 정보 페이지', 'publication details page'],
    ['바다와 산의 푸른 풍경', 'blue sea and mountain landscape'], ['지하철 좌석에 앉은 인물', 'person seated on a subway'],
    ['장편 독립영화', 'independent feature film'], ['기존', 'previous'],
    ['푸른 안개 속 도시', 'city in blue mist'], ['풀밭과 비눗방울', 'field and bubbles'], ['분홍 벽 앞 인물', 'person against a pink wall'],
    ['푸른 하늘 아래 철조망', 'fence beneath a blue sky'], ['해변의 나무와 인물', 'tree and person on the beach'],
    ['인물의 얼굴 클로즈업', 'close-up portrait'], ['회색빛 해변과 바다', 'gray beach and sea'],
    ['모래사장에서 바다를 바라보는 인물', 'person looking out to sea'], ['갈매기가 나는 해변의 인물', 'person on a beach with gulls'],
    ['숲 앞 언덕에 앉은 인물', 'person seated on a hillside'], ['들꽃과 초록 잎의 이분할 화면', 'wildflowers and green leaves'],
    ['분홍색 헤드폰을 쓴 인물', 'person wearing pink headphones'], ['밝은 빛 속 인물 클로즈업', 'close-up portrait in bright light'],
    ['아파트 복도의 두 인물', 'two people in an apartment hallway'], ['잔디밭에 앉은 두 인물', 'two people on a lawn'],
    ['시계와 거울 속 인물', 'clock and person in a mirror'], ['어둠 속 휴대전화', 'phone in the dark'],
    ['흰 천을 쓴 인물', 'person under a white sheet'], ['작품', 'work'], ['영상 별도 창에서 보기', 'View video in a new tab'],
    ['새 창', 'new tab']
  ];
  function translateAttribute(value, language) {
    const direct = translate(value, language);
    if (direct !== value) return direct;
    let result = value;
    for (const [ko, en] of altWords) result = result.replaceAll(language === 'en' ? ko : en, language === 'en' ? en : ko);
    return result;
  }
  function localizeText(node) {
    if (node.parentElement?.closest('.language-toggle, script, style')) return;
    const previous = textSources.get(node);
    if (!previous || (node.data !== previous.last && node.data !== previous.original)) textSources.set(node, { original: node.data, last: node.data });
    const source = textSources.get(node);
    const match = source.original.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const next = match[1] + translate(match[2], locale) + match[3];
    source.last = next;
    if (node.data !== next) node.data = next;
  }
  function localizeElement(element) {
    if (element === button) return;
    for (const name of ['alt', 'title', 'aria-label']) {
      if (!element.hasAttribute(name)) continue;
      let sources = attributeSources.get(element);
      if (!sources) { sources = {}; attributeSources.set(element, sources); }
      const current = element.getAttribute(name);
      if (!sources[name] || (current !== sources[name].last && current !== sources[name].original)) sources[name] = { original: current, last: current };
      const source = sources[name];
      const next = translateAttribute(source.original, locale);
      source.last = next;
      if (current !== next) element.setAttribute(name, next);
    }
  }
  function applyTo(root) {
    if (root.nodeType === Node.TEXT_NODE) { localizeText(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    localizeElement(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      if (walker.currentNode.nodeType === Node.TEXT_NODE) localizeText(walker.currentNode);
      else localizeElement(walker.currentNode);
    }
  }
  function setLanguage(language) {
    locale = language;
    document.documentElement.lang = language;
    applyTo(document.body);
    button.textContent = language === 'en' ? '한국어' : 'EN';
    button.lang = language === 'en' ? 'ko' : 'en';
    button.setAttribute('aria-label', language === 'en' ? '한국어로 보기' : 'Switch to English');
    button.setAttribute('aria-pressed', String(language === 'ko'));
    try { localStorage.setItem('cks-language', language); } catch {}
  }
  button.addEventListener('click', () => setLanguage(locale === 'en' ? 'ko' : 'en'));
  let saved = 'en';
  try { if (localStorage.getItem('cks-language') === 'ko') saved = 'ko'; } catch {}
  setLanguage(saved);
  const observer = new MutationObserver(changes => {
    for (const change of changes) {
      if (change.type === 'characterData') applyTo(change.target);
      else if (change.type === 'attributes') localizeElement(change.target);
      else for (const node of change.addedNodes) applyTo(node);
    }
  });
  observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['alt', 'title', 'aria-label'] });
})();
