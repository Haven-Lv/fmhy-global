# FMHY Global

[简体中文](../README.md) · [English](README.en.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[한국어판 열기](https://fmhy-global.pages.dev/ko/) · [공식 사이트](https://fmhy.net/)

FMHY Global은 [FMHY(Free Media Heck Yeah)](https://github.com/fmhy/edit)의 비공식 7개 언어 번역판입니다. 원본 VitePress 레이아웃과 카테고리, 페이지 목차, 추천 별표, 외부 링크를 그대로 유지하며 언어별 독립 정적 페이지와 로컬 검색 인덱스를 제공합니다.

![FMHY Global 화면 미리 보기](preview-ko.png)

## 언어 전환 및 이용 안내

위 링크에서 이 README의 언어를 선택할 수 있습니다. 웹사이트는 언어별 독립 경로(영어 `/`, 한국어 `/ko/` 등)를 제공하며, 오른쪽 위의 **언어 아이콘**을 누르면 현재 페이지와 섹션 위치를 유지한 채 7개 언어 사이를 이동할 수 있습니다.

- **원문 보기**: **English**로 전환하면 해당 페이지의 원본 영어 문서를 바로 열 수 있습니다.
- **번역 범위**: 메뉴, 제목, 자료 설명은 주로 기계 번역을 사용하며 일부 주요 표현은 수동으로 교정합니다. 사이트명, 제품명, 코드, URL은 대체로 원문을 유지하고, 아직 번역되지 않은 신규 항목은 임시로 영어로 표시됩니다.
- **사이트 검색**: 언어마다 별도의 로컬 검색 인덱스를 생성하므로 한국어 키워드나 영문 사이트명으로 바로 검색할 수 있습니다.

## 문제 신고 및 번역 교정

- **오역 또는 화면 표시 오류**: 페이지 주소, 선택한 언어, 원문, 수정 제안을 [이슈](https://github.com/Haven-Lv/fmhy-global/issues)에 남겨 주세요. 번역 수정은 [한국어 용어집(`locales/ko.json`)](../locales/ko.json)에 직접 Pull Request로 제출할 수도 있습니다.
- **끊어진 링크 신고 또는 새 자료 추천**: 모든 언어판에 함께 반영되도록 [FMHY 기여 안내](https://fmhy.net/other/contributing)를 따라 원본 저장소에 제보해 주세요.

## 업데이트 방식

매일 예약된 자동 작업과 예비 점검이 GitHub Actions를 실행합니다. 워크플로는 [fmhy/edit](https://github.com/fmhy/edit)에서 사이트를 빌드하고 [저장된 번역](https://github.com/Haven-Lv/fmhy-global/tree/translations)을 재사용한 뒤, Workers AI로 일일 예산 안에서 신규 문구를 증분 번역합니다. 남은 항목은 다음 실행으로 이어집니다. 정적 사이트로 배포되므로 열람하거나 언어를 바꿀 때 AI를 호출하지 않습니다.

동기화 상태: [동기화 기록](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [배포 버전](https://fmhy-global.pages.dev/version.json)

세부 실행 일정, 예산 관리, 로컬 미리 보기, 셀프 호스팅 방법은 [운영 가이드(중국어)](maintenance.md)를 참고하세요.

## 감사의 글

자료를 정리하고 안내서를 관리하는 [FMHY 팀](https://github.com/fmhy)과 [모든 기여자](https://github.com/fmhy/edit/graphs/contributors), 그리고 원본 VitePress 테마를 개발한 [taskylizard](https://github.com/taskylizard)와 테마 기여자들께 감사드립니다. 이 프로젝트는 번역과 동기화 레이어만 독립적으로 관리하며 FMHY 공식과 제휴 관계가 없습니다.

[원본 저장소](https://github.com/fmhy/edit) · [저작권 고지](../UPSTREAM-NOTICE.txt) · [테마 라이선스](../APACHE-2.0.txt)
