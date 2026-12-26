import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="wrap flex min-h-screen flex-col justify-center">
      <h1 className="text-display">Page not found</h1>
      <p className="mt-4">
        <Link href="/" className="link">
          Back to LeeFest
        </Link>
      </p>
    </main>
  )
}
