"use client"

import React from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
export default function Header() {

  const pathname = usePathname()

  return (
    <div className="w-full flex items-center justify-between py-4 px-8 bg-grey-400 bg-opacity-90">
      <Link href={"/"} className="font-bold text-xl text-orange-400">CAEH</Link>
      <nav>
        <ul className="flex gap-6">
          <li>
            <a href="/" className={`font-bold text-orange-400 text-lg ${pathname === "/" ? "hidden" : ""}`}>Home</a>
          </li>
          <li>
            <a href="/calendar" className="font-bold text-orange-400 text-lg">Calendario</a>
          </li>
          <li>
            <a href="/about" className="font-bold text-orange-400 text-lg">Conocenos</a>
          </li>
        </ul>
      </nav>
    </div>
  )
}