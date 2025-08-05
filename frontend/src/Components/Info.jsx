import React from 'react'
import Services from '../Pages/Services'

const Info = () => {
  return (
    <div className="py-12 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 cursor-pointer">
        <div className="bg-white p-6 rounded-xl shadow ">
          <a href="/Services">
          <h3 className="text-xl font-semibold mb-2">Easy to Use</h3>
          <p>Our platform is designed with simplicity in mind for a smooth experience.</p>
          </a>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <a href="/Services">
          <h3 className="text-xl font-semibold mb-2">Secure & Reliable</h3>
          <p>We prioritize your data security and platform uptime.</p>
          </a>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <a href="/Services">
          <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
          <p>Need help? Our team is available around the clock to assist you.</p>
          </a>
        </div>
    </div>
      
  )
}

export default Info