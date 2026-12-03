// 쿠키우체국 설정 파일
// Supabase > Project Settings > API 에서 두 값을 복사해 따옴표 안에 붙여넣으세요.
window.COOKIE_CONFIG = {
  supabaseUrl: "https://nbqcjhndosfhnrqzbvol.supabase.co",
  supabaseKey: "sb_publishable_2uDHTs-PhMIfvezhmdLW4w_2X4JGbne",   // ← 여기에 sb_publishable_ 로 시작하는 키를 붙여넣으세요 (지금 GitHub의 config.js에 있는 키 그대로)

  // 쿠팡 파트너스 링크. 비워두면 선물 칸이 보이지 않아요.
  // 예: { name: "크리스마스 쿠키 커터 세트", url: "https://link.coupang.com/a/xxxx" }
  gifts: [],

  // 쿠팡 파트너스 "다이내믹 배너" 코드(선택). 상품이 자동으로 바뀌어요.
  // 파트너스에서 받은 <script>...</script> 코드 전체를 아래 백틱(`) 사이에 그대로 붙여넣으세요.
  bannerHtml: `<script src="https://ads-partners.coupang.com/g.js"><\/script>
<script>
  new PartnersCoupang.G({"id":1061755,"template":"carousel","trackingCode":"AF5896079","width":"100%","height":"140","tsource":""});
<\/script>`,
  bannerHeight: 140   // 배너를 만들 때 고른 세로 크기(px)
};
