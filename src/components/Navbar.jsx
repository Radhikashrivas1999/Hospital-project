import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">

        <h2 className="text-white text-2xl font-bold tracking-wide">
          SUNSHINE 
        </h2>

        <ul className="flex gap-6 text-white text-lg font-medium">
          <li>
            <Link
              to="/"
              className="hover:text-gray-200 transition duration-200"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/category"
              className="hover:text-gray-200 transition duration-200"
            >
              Doctors
            </Link>
          </li>
        </ul>

      </div>
    </nav>
  )
}
