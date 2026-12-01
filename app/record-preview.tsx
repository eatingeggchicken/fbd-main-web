"use client";

import { useState } from "react";
import { translator, type Locale } from "./translations";

const views = [
  { id: "branch", name: "활동 정리", label: "BRANCH", title: "작업의 작은 단위까지.", description: "한 활동에서 다룬 내용을 구체적으로 정리합니다.", items: [{ time: "09:20", title: "프로젝트 아이디어 정리", text: "메모에 서비스의 기능과 화면 구성을 정리한 내용", app: "문서" }, { time: "10:05", title: "구현에 필요한 자료 탐색", text: "프로젝트와 관련된 기술 문서와 참고 자료", app: "브라우저" }, { time: "11:40", title: "첫 화면 구조 검토", text: "페이지 구성과 컴포넌트 코드가 표시된 내용", app: "편집기" }] },
  { id: "flow", name: "작업 연결", label: "FLOW · 개발 예정", title: "흩어진 활동, 이어지는 맥락.", description: "다른 앱의 관련 활동을 하나의 큰 작업으로 연결합니다.", items: [{ time: "01", title: "새로운 프로젝트 구상", text: "아이디어 정리 → 기술 자료 탐색 → 첫 화면 검토", app: "3개 활동" }, { time: "02", title: "개별 활동도 그대로", text: "연결된 각 활동의 상세 내용까지 확인하는 구조", app: "상세 탐색" }] },
  { id: "diary", name: "하루 기록", label: "DIARY · 개발 예정", title: "다시 읽을 수 있는 하루.", description: "활동을 나열하는 대신, 하루의 이야기를 정리합니다.", items: [{ time: "TODAY", title: "아이디어가 화면이 되기까지", text: "프로젝트의 기능을 정리한 메모에서 시작해 필요한 기술 자료를 살펴봤습니다. 이어 편집기에서 첫 화면의 구성을 검토한 내용이 기록됐습니다.", app: "설명용 예시" }] },
] as const;

export default function RecordPreview({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const [selected, setSelected] = useState(0);
  const view = views[selected];
  return <div className="record-preview">
    <div className="preview-toolbar"><span className="preview-brand"><span className="tiny-mark" /> A little clarity, every day.</span><span className="sample-badge">CONCEPT PREVIEW</span></div>
    <div className="preview-body"><div className="preview-aside"><div className="preview-tabs" role="tablist" aria-label={t("기록 구성 예시")}>{views.map((item, index) => <button type="button" role="tab" id={`tab-${item.id}`} aria-selected={selected === index} aria-controls="record-panel" tabIndex={selected === index ? 0 : -1} className={selected === index ? "selected" : ""} key={item.id} onClick={() => setSelected(index)} onKeyDown={(event) => { let next = selected; if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (selected + 1) % views.length; else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (selected + views.length - 1) % views.length; else if (event.key === "Home") next = 0; else if (event.key === "End") next = views.length - 1; else return; event.preventDefault(); setSelected(next); document.getElementById(`tab-${views[next].id}`)?.focus(); }}><span>{String(index + 1).padStart(2, "0")}</span>{t(item.name)}<span className="tab-arrow" aria-hidden="true">↗</span></button>)}</div><p className="preview-aside-note">{t("한눈에 보고,")}<br />{t("필요한 만큼 자세히.")}</p></div>
    <div className="preview-content" role="tabpanel" id="record-panel" aria-labelledby={`tab-${view.id}`}><div className="preview-heading"><div><span className="preview-label">{view.id === "branch" ? view.label : t(view.label)}</span><h3>{t(view.title)}</h3><p>{t(view.description)}</p></div><span className="preview-date">{t("어느 평범한 월요일")}</span></div><div className={`activity-list ${view.id === "diary" ? "diary-list" : ""}`}>{view.items.map((item) => <div className="activity" key={item.time}><span className="activity-time">{item.time}</span><div className="activity-main"><h4>{t(item.title)}</h4><p>{t(item.text)}</p></div><span className="activity-app">{t(item.app)}</span></div>)}</div></div></div>
  </div>;
}
