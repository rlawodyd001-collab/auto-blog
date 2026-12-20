# 알아두면 쏠쏠함 | 생활·자동차·지원금 노트

0원으로 운영하는 정적 정보 블로그입니다. GitHub Pages(무료)에서 `main` 브랜치의 루트(`/`)를 그대로 배포하며, 빌드 도구나 외부 CDN 없이 HTML·CSS·JS만으로 동작합니다.

- **라이브 주소**: https://rlawodyd001-collab.github.io/auto-blog/
- **저장소**: https://github.com/rlawodyd001-collab/auto-blog
- **RSS**: https://rlawodyd001-collab.github.io/auto-blog/feed.xml

## 폴더 구조

```text
auto-blog/
├── index.html                 # 홈 (마스트헤드 + 무료 도구 배너 + 카테고리 필터 + 글 카드 + 채널 허브)
├── posts/
│   ├── car-warmup.html        # 겨울철 자동차 예열
│   ├── point-expiry.html      # 12월 31일 포인트 소멸 팩트체크
│   ├── morningcalm-light.html # 가평 아침고요수목원 오색별빛정원전
│   └── posts.json             # 글 메타 목록 (자동 발행용)
├── assets/
│   ├── style.css              # 공통 스타일 (라이트/다크 자동 + 수동 토글)
│   ├── main.js                # 테마 토글 + 카테고리 필터
│   ├── favicon.svg
│   ├── cover-mx5.jpg          # 홈 대표/OG 이미지
│   ├── car-warmup.png
│   ├── point-expiry.png
│   └── morningcalm.jpg
├── sitemap.xml                # 구글 서치콘솔 제출용
├── robots.txt
├── feed.xml                   # RSS 2.0
└── README.md
```

## 로컬에서 미리 보기

```bash
cd auto-blog
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 열기
```

## 배포 상태 (GitHub Pages)

- 저장소 설정 → **Pages** → Source: `Deploy from a branch` → Branch: `main`, 폴더: `/ (root)`
- `main`에 푸시하면 1~2분 안에 자동 반영됩니다.
- 커스텀 도메인·빌드 단계는 없습니다. (무료 플랜 유지)

## 무료 도구 배너

- 홈 마스트헤드 아래 `.tools-strip`에 로또 AI 분석기·사주 만세력 배너 2장이, 각 글에는 `.tool-banners` 컴팩트 박스가 `공식 출처` 아래·`이어서 읽기` 위에 들어갑니다.
- 새 글을 만들 때도 이 `.tool-banners` 블록을 그대로 복사해 넣으면 됩니다. (링크는 절대 주소, `target="_blank" rel="noopener"`)

## 새 글 추가하는 방법

1. `posts/`에 기존 글 하나를 복사해 파일 이름을 바꿉니다. (예: `posts/winter-tire.html`)
2. 파일 안에서 아래 항목을 새 내용으로 바꿉니다.
   - `<title>`, `<meta name="description">`, `canonical`, Open Graph/Twitter 메타태그
   - JSON-LD `Article`의 `headline`·`description`·`image`·`datePublished`·`dateModified`·`articleSection`
   - `breadcrumb`, `.chip`(카테고리), `h1`, `.article-deck`, `.article-meta`, 본문, 출처
   - 상단·하단의 상대경로(`../assets/...`, `../index.html`)는 그대로 두면 됩니다.
3. `index.html`의 `#postGrid`에 글 카드를 추가합니다. (카드의 `data-cat`은 `car`·`life`·`travel` 중 하나)
4. `posts/posts.json`의 `posts` 배열 맨 앞에 새 글 메타를 추가합니다.
5. `sitemap.xml`에 `<url>` 한 줄, `feed.xml`에 `<item>` 한 개를 추가합니다.
6. 커밋 후 `main`에 푸시합니다.

### 새 카테고리를 추가할 때

- `assets/style.css`에 `--cat-{slug}-bg`, `--cat-{slug}-fg`, `.chip-{slug}`를 추가합니다.
- `index.html`의 필터 버튼과 상단 내비게이션(`data-nav`, `?cat=slug`)에 링크를 추가합니다.

## 자동 발행(매일 1편) 붙이기

`posts/posts.json`이 글 메타의 기준 목록입니다. 매일 자동 발행을 붙일 때는 아래 순서를 따르면 홈·피드·사이트맵을 기계적으로 만들 수 있습니다.

1. 그날의 주제를 정하고 공식 출처를 확인합니다.
2. 글 HTML을 `posts/{slug}.html`로 저장합니다. (이미지가 있으면 `assets/`에 복사)
3. `posts.json` 맨 앞에 항목을 추가합니다. (`slug`, `title`, `description`, `category`, `publishedAt`, `image`, `keywords`, `sources`)
4. `index.html` 카드, `sitemap.xml`, `feed.xml`을 갱신합니다.
5. `git add -A && git commit -m "post: {제목}" && git push` → Pages 자동 배포.

## 이미지 규칙

- 외부 이미지 핫링크 금지. 모든 이미지는 `assets/`에 저장하고 상대경로(`./assets/...`, `../assets/...`)로 불러옵니다.
- 실제 개인정보(실명, 전화번호, 주소, 차량 번호판, 캡처 속 개인 정보)가 찍힌 이미지는 올리지 않습니다.
- 카드뉴스(정사각형 1080×1080)는 `is-square-dark` / `is-square-cream` 배경과 `object-fit: contain`으로 잘리지 않게 보여 줍니다.
- 사진 이미지는 `photo` 클래스와 `object-fit: cover`를 사용합니다.

## 문의·채널

- 스레드: https://www.threads.com/@boom3_324
- 네이버 블로그: https://blog.naver.com/as011118
- 로또 분석기: https://lotto-ai-6kyf.onrender.com
- 사주 만세력: https://rlawodyd001-collab.github.io/saju-manseryeok/

> 모든 글은 일반 참고용이며, 제도·요금·운영시간은 바뀔 수 있습니다. 글마다 확인 시점과 공식 출처를 남깁니다.
