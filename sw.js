/* 홈런파일 서비스 워커
 * - 앱 껍데기(index.html·manifest·아이콘)는 캐시해 두고 바로 띄운다.
 * - data/videos.json 은 네트워크 우선: 새 목록을 먼저 받고, 네트워크가 없을 때만 마지막 목록을 쓴다.
 * - 유튜브 영상(iframe)·썸네일은 캐시하지 않는다. 원본은 항상 유튜브에서 직접 재생된다.
 */
const CACHE_NAME = 'homerun-file-v34'; // v34: 오늘의 새 영상 10편 추가(울산 Fall League 결승전 폼비치·크보 레전드 레슨 타격 3·4편·KIA LG전 원정덕관 10.3·10.4·스윕 승리직후 10.5·LG 겨울잠용 덕아웃직캠 하·Twins The Original 직면·마무리캠프 라스트 턴·영구매치 러브기빙데이) → 총 189편 · v33: 오늘의 새 영상 10편 추가(KBO 10.9 KIAvsNC 하이라이트·울산 Fall League H/L·KIA 준PO 3차전 승리직후·KIA 가을야구 출사표·KIA SSG전 승리직후 10.10·2027 신인 드래프트·LG 9.20 한화전 H/L·LG 와일드카드 덕아웃 직캠·비하인둥 23화·덕아웃직캠 겨울잠 몰아보기) → 총 179편 · v32: 오늘의 새 영상 10편 추가(후반기 모음집 크보모먼트·한준희가 잠든 사이에·정규시즌 잼컨 결산·루키즈 직관 브이로그·LGvsKIA 10.12 하이라이트·SSGvsKIA 10.10 하이라이트·LGvs롯데 10.10 하이라이트·KIA PO 1차전 승리직후·KIA 준PO 2차전 승리직후·KIA 챔필덕관 10.10) → 총 169편 · v31: 쿠팡 파트너스 링크를 공식 딥링크(link.coupang.com/re/AFFSRP?pageKey={q}&lptag=AF1925764)로 원상복구 · v30: 오늘의 새 영상 10편 추가(KIA 김선빈이 잠든 사이에·박종혁 첫 브이로그·준PO 1차전 승리직후·포스트시즌 응원가 안무·LG 뱅팀 덕아웃직캠·27루키즈 10문 10답·2027 루키즈데이·비하인둥 20화·비하인둥 21화·켈리의 하루) → 총 159편 // v29: 오늘의 새 영상 10편 추가(KIA PO 4차전 덕관·PO 1차전 원정덕관·준PO 3차전 원정덕관·준PO 2차전 챔필덕관·준PO 1차전 챔필덕관·유지성 윤영철 김현수 시즌 준비·LG 러브기빙데이 현장 스케치·택팀 덕아웃 직캠·투수조 훈련·비하인둥 22화) → 총 149편 · v28: 중앙 house_ads 자사 정예 앱 7종(서식왕·세모판·운명·루미·모찌 캣 머지·별빛 용병단·스팟ON) + 쿠팡 카드 교차 배치(영상→쿠팡→서식왕→…)·카드 프레임 정리 · v27: 오늘의 새 영상 10편 추가(KBO 의무세미나 Full ver.·메디컬스피칭 EP.12·EP.13·KIA 2026 정규시즌 13분 요약·아시안게임 금메달 후일담·더그아웃비하인드·27 신인 투수 피칭·LG 시상식 스케치·러브기빙데이 장기자랑 비하인드·야간 훈련) → 총 139편 · v26: 오늘의 새 영상 10편 추가(잠실 메모리월 LP·상무캡슐 EP.16·KIA 마무리캠프 수비 훈련·복근 운동·더그아웃비하인드·한재승 입대 먹방·LG 루키즈 퍼포먼스 1·2편·크보톡톡 하현승 EP.1·EP.2) → 총 129편 // v25: 오늘의 새 영상 10편 추가(KBO 의무세미나 Part.1·Part.2·울산-KBO Fall League 결승 H/L·KIA 갸동제 비하인드·마무리캠프 수비 훈련 2편·상무 입대 영상·LG 루키즈 퍼포먼스 비하인드 3편·달밤 토크쇼·비하인둥 24화) → 총 119편 · v24: 오늘의 새 영상 10편 추가(KBO 호수비 모음집·APBC 머리말·의무세미나 Part.3·수비 레슨 통합편·KIA 크리스마스·27 신인 타격 마무리캠프·마무리캠프 인터뷰·LG GOOD BYE 홍창기·손주영 게임·비하인둥 26화) → 총 109편 · v23: 오늘의 새 영상 10편 추가(KBO APBC 제1장·APBC 부록·장성호 타격 레슨 통합편·LG vs 롯데 10.9 하이라이트·KIA 27년 신인·이범호 감독 마무리캠프 인터뷰·APBC 국가대표 밀착 취재·LG APBC 훈련 스케치·2027 신인 드래프트 리뷰·잠실 한국시리즈 홈런 TOP 20) → 총 99편 · v22: 오늘의 새 영상 10편 추가(KBO 하이라이트 2·LGTWINSTV 하이라이트 1·APBC 제2·4장·APBC 도쿄돔 퇴근길 인터뷰·KBO 시상식 김도영 4관왕·김도영 스물셋 인생 톺아보기·LG 정규시즌 결산 [처음] ZIP·두산 끝내기 모음) → 총 89편 · v21: 상단 구글 로그인 버튼 제거 · v20: 목록 아래 쿠팡 파트너스(AF1925764) 장르별 한 줄 배너 ·  // v19: 목록 머리줄에 👀 오늘 방문자 수 추가 ·  // v18: 오늘의 새 영상 10편 추가(KBO 하이라이트 3·KIA 하이라이트 2·김도영 41홈런 모음·LG 역전승 ZIP·LG vs 롯데·양의지 300홈런·도쿄돔 홈런 모음) → 총 79편 · v17: 표지 업그레이드 — 장르 일러스트 표지·새 스플래시(탭으로 닫기) · v16: 광고 링크를 중앙 스위치(ads.json)에서 읽어 스토어 출시 시 자동 전환 · 크로스 광고 6개 앱(서식왕·급똥·오늘도 심장ON·세모판·고기없소·자재SOS) 순환 //  // 오늘의 새 영상 10편 추가(끝내기 모음·APBC 호주전·KIA/LG 하이라이트·두산 외야 호수비·SSG 가을야구 TOP10) → 총 69편 // 오늘의 새 영상 10편 추가(골든글러브·APBC·KIA 몰아보기·LG 호수비 등) → 총 59편 // v12: 새 영상 15편 추가 // v11: 새 버전이 깔려도 보는 중에는 새로고침하지 않음(앱을 벗어날 때 조용히 적용) + 새로고침 뒤 보던 영상·보던 지점 이어보기 + 유튜브가 스스로 멈추면 다시 걸기 // v10: 영상 안 시간 시크 바(유튜브 빨간 타임라인) — 하단 줄을 영상 속 위치 바로 바꿈(끌거나 눌러 그 지점으로, 0:22 / 15:03), 분할은 영상 아래 띠·전체화면은 광고 '건너뛰기' 자리를 비움 // v9: 10초 뒤로·앞으로 버튼 + 유튜브식 두 번 탭 시크·전체화면 보던 영상 유지 // v8: 급똥 광고 문구를 새 긴급 모드에 맞춤 — 카드·배너·전체화면 한 줄에 화장실·편의점·약국·카페·로또판매점 // v7: 목록에서 영상으로 들어가면 처음부터 분할(위 영상·아래 목록) + 가로 전체화면 아래 급똥·서식왕 한 줄 광고  // v6: 역대 인기(조회수 상위) 영상 12편 추가 // v5: 스킵 구멍을 재생기 기준으로(살짝 잘린 가로 영상도 화면 가장자리 기준) // v4: 유튜브 광고 '건너뛰기' 탭 복구 — 스킵 구멍을 재생기(iframe) 기준으로 계산, 표지(poster)가 탭을 먹지 않게 // v3: 광고를 급똥·서식왕 두 앱으로 정리(다른 앱 항목·복사 아이콘 제거)
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './privacy.html',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './favicon-32.png',
  './splash.webp',
  './icons/ad-geupddong.png',
  './icons/ad-seosikwang.png',
  './icons/ad-simjangon.png',
  './icons/ad-semopan.png',
  './icons/ad-gogieopso.png',
  './icons/ad-jajaesos.png',
  './pkl-rate.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // 유튜브·카카오 등 다른 사이트는 그대로 둔다 (영상은 절대 캐시하지 않음)
  if (url.origin !== self.location.origin) return;

  // 페이지 이동: 네트워크 우선(브라우저 캐시도 건너뛰어 항상 최신 HTML), 실패하면 캐시된 앱 껍데기
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // 영상 목록: 네트워크 우선, 실패 시 캐시
  if (url.pathname.endsWith('/data/videos.json')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // 그 밖의 같은 사이트 자원: 캐시 우선
  event.respondWith(
    caches.match(request).then((hit) => hit || fetch(request))
  );
});
