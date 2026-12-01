import { translator, type Locale } from "./translations";

function Arrow() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Logo() {
  return <span className="logo-symbol" aria-hidden="true"><span /><span /></span>;
}

export default function Home({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const configuredUrl = process.env.AUTODIARY_DOWNLOAD_URL?.trim();
  const downloadUrl = configuredUrl && /^https:\/\//i.test(configuredUrl) ? configuredUrl : undefined;

  return <>
    <a className="skip" href="#main">{t("본문으로 이동")}</a>
    <header className="header"><div className="shell header-content">
      <a className="wordmark" href="#" aria-label={t("AutoDiary 홈")}><Logo />autodiary<span className="wordmark-period">.</span></a>
      <nav aria-label={t("주요 메뉴")}><a href="#features">Features</a><a href="#preview">Demo</a></nav>
      <a className="language-switch" href={locale === "ko" ? "/en" : "/"} hrefLang={locale === "ko" ? "en" : "ko"} aria-label={locale === "ko" ? "Switch to English" : "한국어로 전환"}>{locale === "ko" ? "EN" : "KO"}</a>
      <a className="nav-download" href="#download">{t("Windows 다운로드")} <Arrow /></a>
    </div></header>

    <main id="main">
      <section className="hero shell" aria-labelledby="hero-title">
        <p className="kicker"><span className="live-dot" /> YOUR DAY. ALREADY DOCUMENTED.</p>
        <h1 id="hero-title">{t("하던 일에 집중하세요.")}<br /><span>{t("하루는 기록됩니다.")}</span></h1>
        <p className="hero-subtitle">{t("여러 창에 흩어진 활동을 모아, 하나의 맥락으로.")}<br />{t("AutoDiary는 당신의 하루를 돌아볼 수 있는 기록으로 만듭니다.")}</p>
      </section>

      <section className="demo-section shell" id="preview" aria-label={t("시연영상")}>
        <div className="demo-placeholder">
          <div className="demo-placeholder-content">
            <span className="demo-play" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="m9 5 10 7-10 7V5Z" fill="currentColor" /></svg></span>
            <p>{t("AutoDiary 시연영상")}</p>
            <span>{t("시연영상은 곧 공개됩니다.")}</span>
          </div>
        </div>
        <div className="hero-download" id="download">
          {downloadUrl ? <a className="action action-primary" href={downloadUrl}>{t("Windows용 다운로드")} <Arrow /></a> : <button className="action action-primary" disabled>{t("첫 다운로드 준비 중")} <Arrow /></button>}
          <div className="hero-meta"><span>Windows desktop</span><span>Local AI</span><span>Early development</span></div>
        </div>
      </section>

      <section className="features shell" id="features" aria-labelledby="features-heading">
        <div className="section-intro"><p className="kicker">FROM ACTIVITY TO CLARITY</p><h2 id="features-heading">{t("필요한 건 기록보다,")}<br />{t("기억할 수 있는 맥락.")}</h2><p>{t("무엇을 했는지부터 어떤 작업으로 이어졌는지까지.")}<br />{t("복잡한 하루를 차근차근 정리합니다.")}</p></div>
        <div className="feature-rows">
          <article className="feature-row"><span className="feature-index">01 / CAPTURE</span><div><h3>{t("기록을 위해 멈추지 마세요.")}</h3><p>{t("PC의 활동과 화면을 수집합니다. 필요할 때 일시정지하고, 기록에서 제외할 앱을 설정할 수 있습니다.")}</p></div><span className="feature-state">{t("활동 수집")}</span></article>
          <article className="feature-row"><span className="feature-index">02 / BRANCH</span><div><h3>{t("작은 활동도 구체적인 내용으로.")}</h3><p>{t("수집한 텍스트에서 중요한 내용을 골라, 활동의 제목과 주요 단계를 정리합니다.")}</p></div><span className="feature-state">{t("로컬 AI 분석")}</span></article>
          <article className="feature-row"><span className="feature-index">03 / FLOW</span><div><h3>{t("앱이 달라도, 이어지는 작업은 하나로.")}</h3><p>{t("관련 활동을 큰 작업 단위로 연결합니다. 각 활동의 세부 내용은 그대로 유지합니다.")}</p></div><span className="feature-state planned">{t("개발 예정")}</span></article>
          <article className="feature-row"><span className="feature-index">04 / DIARY</span><div><h3>{t("하루의 끝에는, 읽을 수 있는 기록.")}</h3><p>{t("정리된 활동과 작업 흐름을 바탕으로 하루를 돌아봅니다. 기록을 다시 쓸 수고를 줄입니다.")}</p></div><span className="feature-state planned">{t("개발 예정")}</span></article>
        </div>
      </section>

      <section className="principles"><div className="shell principles-inner"><div><span className="principle-icon" aria-hidden="true">↳</span><h3>{t("분석은 내 PC에서.")}</h3><p>{t("Ollama와 로컬 모델로 처리합니다.")}<br />{t("일기 동기화는 별도 개발 예정입니다.")}</p></div><div><span className="principle-icon" aria-hidden="true">Ⅱ</span><h3>{t("수집은 내가 조절.")}</h3><p>{t("일시정지와 제외 앱 설정으로")}<br />{t("기록할 범위를 선택합니다.")}</p></div><div><span className="principle-icon" aria-hidden="true">＋</span><h3>{t("준비되는 만큼, 차근차근.")}</h3><p>{t("활동 수집과 분석부터 시작합니다.")}<br />{t("연결과 일기는 순차 제공 예정입니다.")}</p></div></div></section>

      <section className="download shell" id="getting-started" aria-labelledby="download-title"><div className="download-copy"><p className="kicker">LESS TO WRITE. MORE TO REMEMBER.</p><h2 id="download-title">{t("하루를 남기는,")}<br />{t("가장 자연스러운 방법.")}</h2><p>AutoDiary for Windows</p></div><div className="download-controls">{downloadUrl ? <a className="action action-primary" href={downloadUrl}>{t("Windows용 다운로드")} <Arrow /></a> : <button className="action action-primary" disabled>{t("첫 다운로드 준비 중")} <Arrow /></button>}<p>{t("초기 개발 중 · 배포 준비 후 다운로드가 열립니다.")}</p><details className="download-details"><summary>{t("시작 전 알아두세요")} <span aria-hidden="true">+</span></summary><p>{t("로컬 AI 엔진과 모델을 준비할 때 인터넷과 저장 공간이 필요합니다. 전체 화면 수집 시 다른 앱과 모니터도 포함될 수 있으므로 수집 설정을 확인하세요.")}</p></details></div></section>
    </main>

    <footer className="footer shell"><a className="wordmark" href="#"><Logo />autodiary<span className="wordmark-period">.</span></a><span>A project by Future Budget Diary</span><a href="#main">{t("맨 위로")} <span aria-hidden="true">↑</span></a></footer>
  </>;
}
