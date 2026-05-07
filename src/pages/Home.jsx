import React from 'react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-indigo-600 mb-4 text-center">
        Welcome to Sunshine Hospital
      </h1>

      <p className="text-lg text-gray-700 text-center max-w-2xl mb-6">
        Sunshine Hospital is committed to providing the highest quality healthcare services 
        to our patients. Our dedicated team, advanced facilities, and patient-centered approach 
        ensure a safe and comfortable experience for everyone.
      </p>

      <img 
        src="https://plus.unsplash.com/premium_photo-1681843126728-04eab730febe?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWVkaWNhbCUyMHRlYW18ZW58MHx8MHx8fDA%3D" 
        alt="Hospital" 
        className="w-full max-w-3xl rounded-lg shadow-lg mb-6 object-cover"
      />

      <p className="text-lg text-gray-700 text-center max-w-2xl mb-6">
        We offer a wide range of healthcare services, from routine checkups and diagnostics 
        to specialized treatments and surgeries. Your health and well-being are our top priority.
      </p>

    </div>
  )
}
