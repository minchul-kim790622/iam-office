/* 혜민건축 사무실 — 최소 Service Worker
   설치형 앱(PWA) 요건만 채우고, 파일은 항상 네트워크에서 그대로 받아옵니다.
   (오프라인 캐시를 두지 않아 index.html 이 옛 버전으로 남지 않습니다.)
   버전: 2026-12-17 (AI 회의실 추가 빌드) */
self.addEventListener('install', function (event) {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  // pass-through: 브라우저 기본 동작(네트워크 요청)을 그대로 사용
});
