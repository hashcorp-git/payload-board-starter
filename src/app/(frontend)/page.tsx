import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        Payload Board Starter
      </h1>
      <p className="mt-4 text-lg text-gray-600">
        해시코퍼레이션 게시판 플러그인이 통합된 Payload CMS 3 starter 입니다.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/admin"
          className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500"
        >
          관리자 패널
        </Link>
        <Link
          href="/board"
          className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        >
          게시판
        </Link>
      </div>
    </div>
  )
}
