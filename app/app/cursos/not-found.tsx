import Link from 'next/link'

export default function NotFound() {
  return (
    <div>
      <h1>404 - Not Found</h1>
      <p>Página não encontrada</p>
      <Link href="/">Retorne ao início</Link>
    </div>
  )
}