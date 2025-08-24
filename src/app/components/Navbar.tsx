import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='flex justify-between items-center px-8 py-4 bg-gray-900 text-white rounded-lg shadow'>
    <Link href="/">Home page</Link>
    <Link href="/contact">contact page</Link>
    <Link href="/about">Bout page</Link>
    </div>
  )
}

export default Navbar
