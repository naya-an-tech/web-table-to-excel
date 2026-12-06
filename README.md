# 웹 표에서 엑셀 보고서 만들기

기존 엑셀 업무를 분석하고, 웹에서 확인한 데이터로 .xlsx를 만드는 한국어 글과 에이전트 스킬입니다.

**[글 읽기 · 매달 만드는 엑셀, 어디부터 자동화할까요?](articles/web-table-to-excel.md)**

[11월 정산표 데모 열기](https://naya-excel-report-demo.vercel.app/) · [ExcelJS 구현](demo/report.js)

데모를 로컬에서 실행하려면 `demo/`에서 `npm ci`, `npm run dev`를 실행하세요. `npm test`는 전체·환불 조회 결과를 XLSX로 저장한 뒤 다시 읽어 검증합니다.

## 프로젝트에서 사용하기

이 저장소를 열면 Codex와 Antigravity(agy)는 `.agents/skills/web-table-to-excel/`에서 스킬을 찾습니다. Claude Code용 `.claude/skills/web-table-to-excel`은 같은 폴더를 가리키는 상대 심볼릭 링크입니다. 링크를 지원하지 않는 체크아웃이나 다른 프로젝트에서는 아래 표의 위치에 스킬 원본 폴더를 복사하세요. [스킬 원본](.agents/skills/web-table-to-excel/SKILL.md)

| 도구 | 프로젝트 루트 기준 설치 위치 | 요청 시작 |
| --- | --- | --- |
| Claude Code | `.claude/skills/web-table-to-excel/SKILL.md` | `/web-table-to-excel` |
| Codex | `.agents/skills/web-table-to-excel/SKILL.md` | `$web-table-to-excel` |
| Antigravity | `.agents/skills/web-table-to-excel/SKILL.md` | `/web-table-to-excel` |

각 도구에서 스킬 이름 뒤에 원본 위치와 원하는 결과를 적으세요. [Claude Code 스킬](https://code.claude.com/docs/en/skills) · [Codex 스킬](https://developers.openai.com/codex/skills/) · [Antigravity 스킬](https://antigravity.google/docs/skills)

> 지난달 주문 원본과 담당자가 보낸 최종본을 비교해 줘. 10월 주문이 11월에 환불된 경우를 찾아 어느 달에 반영됐는지 보여 줘. 확인한 기준으로 웹 표를 만들고, 환불만 필터링해 저장한 파일도 같은 주문과 합계인지 검증해 줘.

실제 자료를 쓸 때는 작업 프로젝트 안에서 접근할 경로를 지정하세요. 글에 실린 주문·거래 번호와 금액은 가상 예제입니다.
