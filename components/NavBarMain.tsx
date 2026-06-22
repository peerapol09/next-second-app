// rfc
import Link from 'next/link'

export default function NavBarMain() {
  return (
    // <div style={{display: 'flex', gap:'10px', padding: '10px', backgroundColor: '#f0f0f0'}}>
        <div className="flex justify-center gap-4 p-4 bg-gray-200">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/product">Product</Link>
    </div>
  )
}
