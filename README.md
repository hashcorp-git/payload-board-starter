# Payload Board Starter

해시코퍼레이션 게시판 ([@hashcorp/payload-board-plugin](https://github.com/hashcorp-git/payload-board-plugin)) 이 사전 통합된 **Payload CMS 3** + **Next.js 16** + **Tailwind CSS 4** + **PostgreSQL** starter.

공지/일반/질문/갤러리/블로그 게시판, 댓글·대댓글, 추천/비추천/신고, 비밀글, 비회원 글쓰기, 첨부파일, Cloudflare Turnstile 캡차, IP 마스킹, 스크랩(북마크) — **5분 만에 통째로 동작**.

## 빠른 시작

```bash
# 1) 이 starter 로 새 레포 생성
gh repo create my-board-site --template hashcorp-git/payload-board-starter --public --clone
cd my-board-site

# 2) 환경변수
cp .env.example .env
#    DATABASE_URL, PAYLOAD_SECRET 채우기 (Postgres 16 권장)

# 3) 의존성 설치 (postinstall 이 자동으로 generate:types + generate:importmap 실행)
pnpm install

# 4) 개발 서버
pnpm dev
```

브라우저:
- **http://localhost:3000** — 홈
- **http://localhost:3000/admin** — 관리자 (첫 접속 시 어드민 계정 생성)
- **http://localhost:3000/board** — 게시판 (admin 에서 게시판 1개 만들면 즉시 노출)

## 구성

```
src/
├── collections/
│   ├── Users.ts          # 호스트 컬렉션 (Payload 인증)
│   └── Media.ts          # 호스트 컬렉션 (파일 업로드)
├── app/
│   ├── (frontend)/
│   │   ├── layout.tsx
│   │   ├── styles.css    # Tailwind 4 + 플러그인 source
│   │   ├── page.tsx      # 홈
│   │   └── board/        # 게시판 페이지 5개 (각 2줄 re-export)
│   ├── (payload)/        # Payload 가 생성하는 admin/api
│   └── api/
│       ├── board-posts/  # 게시물 CRUD (POST/PATCH/DELETE)
│       │   └── verify-secret/   # 비밀글 비밀번호 검증
│       ├── comments/     # 댓글 CRUD
│       └── reactions/    # 추천/비추천/신고
└── payload.config.ts     # boardPlugin() 등록
```

## DB 가 처음부터 비어있는데 뭐가 보이나요?
`pnpm dev` 첫 실행 시 Payload 가 자동으로 `boards`, `posts`, `comments`, `post_reactions`, `scraps` 5개 테이블을 생성합니다.
admin → **게시판 → New** → 슬러그 (예: `notice`) 입력 + 저장 → 바로 `/board/notice` 동작.

## 캡차/비밀글/비회원 등 기능 활성화
**각 게시판** 별로 admin 의 설정 탭에서 ON/OFF 가능:
- **권한 탭** — 글쓰기/읽기/댓글 등급 (anyone / authenticated / staff / admin)
- **기능 탭** — 비밀글, 추천/비추천, 신고, 공유, 첨부파일
- **표시 탭** — 페이지당 글 수, 카테고리, 썸네일, IP 마스킹, 레이아웃 (general/gallery/blog)
- **댓글 탭** — 댓글 깊이, 페이지당 댓글 수
- **캡차 탭** — Cloudflare Turnstile site/secret 키 입력 후 ON

## 플러그인 업데이트 받기

`@hashcorp/payload-board-plugin` 신버전 출시 시:
```bash
# package.json 의 태그 ref 갱신 (예: v0.2.0 → v0.3.0)
"@hashcorp/payload-board-plugin": "github:hashcorp-git/payload-board-plugin#v0.3.0"

pnpm install
pnpm payload generate:types
pnpm payload generate:importmap
pnpm dev   # 또는 빌드/재배포
```

## 호스트 전용 필드 추가
`src/payload.config.ts` 에서 `extraFields` 로 주입:
```ts
boardPlugin({
  usersSlug: 'users',
  mediaSlug: 'media',
  enableScraps: true,
  extraFields: {
    posts: [
      { name: 'rating', type: 'number', label: '별점', min: 1, max: 5 },
      { name: 'relatedProduct', type: 'relationship', relationTo: 'products' },
    ],
  },
})
```

## 다음 단계
- 디자인 변경: `src/app/(frontend)/styles.css` 의 Tailwind tokens 또는 페이지 wrapper 커스텀
- 자체 페이지 추가: `src/app/(frontend)/` 하위에 새 라우트
- 다른 Payload 플러그인 추가: `payload.config.ts` 의 `plugins` 배열에 등록
- 프로덕션 배포: PM2 + Nginx, Vercel, Docker, Fly.io 등

## 참고
- 플러그인 본체: https://github.com/hashcorp-git/payload-board-plugin
- Payload CMS 3 docs: https://payloadcms.com/docs

## 라이선스
MIT
