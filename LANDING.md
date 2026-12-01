# AutoDiary landing page

흰색·검정과 작은 주황 포인트, 큰 타이포그래피를 사용하는 랜딩페이지입니다. 소개 → 기록 구성 예시 → 기능별 목록 → 동작 원칙 → 다운로드 순서로 구성합니다.

## 개발

```sh
npm run dev
npm run build
```

## 파일

- `app/page.tsx`: 소개, 기능, 다운로드와 안내 문구
- `app/record-preview.tsx`: 활동 정리·작업 연결·하루 기록을 전환하는 설명용 예시. 실제 앱 화면이 아니며 키보드 방향키와 Home/End로도 전환 가능
- `app/globals.css`: 반응형 레이아웃과 스타일
- `app/layout.tsx`: 한국어 설정, 검색·공유 메타데이터와 아이콘 지정
- `app/icon.svg`: 브랜드 아이콘

실제 앱 화면이 준비되면 `RecordPreview` 영역을 교체하거나 별도 화면 섹션을 추가합니다. Flow·Diary는 개발 예정으로 표시합니다. 예시 내용은 실제 사용자 기록이 아닙니다.

## 다운로드

서버 환경변수 `AUTODIARY_DOWNLOAD_URL`에 HTTPS 설치 파일 주소를 설정하고 재빌드·배포합니다. 값이 없거나 HTTPS가 아니면 버튼이 비활성화되고 준비 중 문구가 표시됩니다.

```env
AUTODIARY_DOWNLOAD_URL=https://your-download-domain/AutoDiary-Setup.exe
```

인증 정보나 비밀키를 넣지 않습니다. 설치 파일 주소는 AWS의 안정적인 공개 배포 주소로 연결할 수 있습니다. 만료되는 서명 URL을 빌드 시점에 고정하지 않도록 주의합니다. 다운로드 주소를 설정하면 준비 중 보조 문구도 출시 문구로 갱신해야 합니다.

추가 패키지나 원격 폰트를 사용하지 않습니다. 현재 로컬 분석과 향후 일기 동기화를 구분해 설명하며, 모든 데이터가 영원히 기기를 떠나지 않는다는 주장은 하지 않습니다.
