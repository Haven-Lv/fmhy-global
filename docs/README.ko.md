# FMHY Global

[简体中文](../README.md) · [English](README.en.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[다국어 사이트 열기](https://fmhy-global.pages.dev/) · [공식 사이트](https://fmhy.net/) · [동기화 기록](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [배포 버전](https://fmhy-global.pages.dev/version.json)

FMHY Global은 [FMHY(Free Media Heck Yeah)](https://github.com/fmhy/edit)의 비공식 다국어 번역판입니다. 원본 사이트와 같은 카테고리, 검색 기능, 페이지 목차로 자료를 찾을 수 있습니다. 자료 순서와 추천 별표, 외부 링크도 그대로 유지합니다.

## 언어 바꾸기

위 링크에서 이 README의 언어를 선택할 수 있습니다. 웹사이트에서는 오른쪽 위의 **언어 아이콘**을 누르세요. 중국어 간체, 영어, 일본어, 한국어, 스페인어, 프랑스어, 독일어를 지원합니다. 읽고 있는 부분에서 바로 언어를 바꿀 수 있고 다음 방문에도 선택한 언어가 유지됩니다.

원문을 보려면 **English** 를 선택하세요. 메뉴, 제목, 자료 설명은 주로 기계 번역을 사용하며 일부 표현은 사람이 직접 교정합니다. 사이트명, 제품명, 코드, URL은 대체로 원문을 유지합니다. 아직 번역하지 않은 부분은 영어로 표시됩니다.

## 문제 신고

- 번역이나 화면 표시에 문제가 있다면 페이지 주소, 선택한 언어, 원문, 수정 제안을 [이슈](https://github.com/Haven-Lv/fmhy-global/issues)에 남겨 주세요.
- 끊어진 링크를 신고하거나 새 자료를 추천할 때는 모든 언어에 반영될 수 있도록 [FMHY 기여 안내](https://fmhy.net/other/contributing)를 따라 주세요.

## 업데이트 방식

매일 UTC 00:10에 Cloudflare가 GitHub Actions를 실행합니다. GitHub에도 UTC 01:37에 예비 점검이 예약되어 있습니다. [fmhy/edit](https://github.com/fmhy/edit)에서 사이트를 빌드하고 [저장된 번역](https://github.com/Haven-Lv/fmhy-global/tree/translations)을 재사용합니다. Workers AI는 하루 예산 안에서 새 문구를 번역하며 남은 작업은 다음 실행 때 이어서 처리합니다. 페이지를 보거나 언어를 바꿀 때는 AI를 호출하지 않습니다.

로컬 미리 보기와 배포, 예산 관리는 [운영 가이드(중국어)](../docs/maintenance.md)를 참고하세요.

## 감사의 글

자료를 정리하고 안내서를 관리하는 [FMHY 팀](https://github.com/fmhy)과 [모든 기여자](https://github.com/fmhy/edit/graphs/contributors), 원본 VitePress 테마를 만든 [taskylizard](https://github.com/taskylizard)와 테마 기여자들께 감사드립니다. FMHY Global은 번역과 동기화 작업을 독립적으로 관리합니다.

[원본 저장소](https://github.com/fmhy/edit) · [저작권 고지](../UPSTREAM-NOTICE.txt) · [테마 라이선스](../APACHE-2.0.txt)
