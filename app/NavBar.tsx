"use client"
import Link from 'next/link'
import React from 'react'
import { useSession } from 'next-auth/react'


const NavBar = () => {
  const {status, data: session } = useSession()
  console.log(session)
  if (status === null) return null
  return (
    
    <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="flex-none">
    <ul className="menu menu-horizontal px-1">
      {status === 'authenticated' && <li><a>{session.user?.name}</a></li> }
      {status === 'unauthenticated' && <li><Link href = "/api/auth/signin"> signin</Link> </li>}
      
      <li>
        <details>
          <summary>Parent</summary>
          <ul className="bg-base-100 rounded-t-none p-2">
            <li><a>Link 1</a></li>
            <li><a>Link 2</a></li>
          </ul>
        </details>
      </li>
    </ul>
  </div>
</div>
  )
}

export default NavBar