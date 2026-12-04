# 화면을 옮겨온 기록

오늘의집과 YouTube의 화면 재현 작업을 책으로 넘겨보는 포트폴리오다. 결과 화면 85개와 설명 전용 부록, KoPub 바탕, 직접 생성한 독서 삽화, 이전·다음 페이지 버튼을 담았다.

배포 대상은 `docs/`에 모은 정적 파일뿐이다. 이전 시안·원본 서비스 소스·다른 프로젝트·작업 경로·비밀정보·작업 로그를 포함하지 않는다. 내부 기록 경로는 파일명으로 바꿨고, 화면 캡처 PNG와 서체·배경의 바이트는 보존했다. `publication-manifest.json`은 공개할 369개 파일과 해시를 고정한다.

서비스의 화면·상표·사진·영상은 각 권리자의 자료다. 캡처·출처 표기가 별도의 이용허락이나 최종 법률 판단을 뜻하지 않는다. 배경은 이미지 생성 도구로 제작한 별도 그림이다. 서체의 OFL과 라이브러리 MIT 고지는 `docs/`에 포함했다.

## 확인

```sh
npm test
npm start
```

미리보기 경로는 `/replica-casebook-portfolio/`다. 생성된 지면·캡처는 제공된 파일을 사용하므로 확인에는 Node 내장 모듈만 필요하다.

## 재생성

검증된 원본 앱의 `dist`를 준비한 뒤 `node scripts/export-pages.mjs --source <dist-directory>`를 실행한다. 원본 프로젝트는 수정하지 않는다. 결과를 점검하고 `npm test`를 통과한 변경만 PR로 게시한다.

## GitHub Pages

워크플로는 PR에서 파일 무결성과 HTTP 경로를 검사하고, 기본 브랜치 반영 후 검사한 `docs`만 Pages에 배포한다. GitHub 저장소의 Actions와 Pages(GitHub Actions 소스)가 활성화돼야 한다. 환경 보호·저장소 리뷰 규칙은 그대로 적용한다.

[GitHub 공식 Pages 워크플로 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
TaskDesk repository setup 7e27935a-f1dc-4872-8b78-a24a8f6ba939
