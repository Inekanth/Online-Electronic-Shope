import React from 'react';
import SearchBar from '../Components/SearchBar';
import Info from '../Components/Info';
// import Banner1 from './assess/Banner1.png'

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16 px-6 text-center">
        {/* <img src={Banner1} alt="" /> */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Our Application</h1>
        <p className="text-lg md:text-xl mb-6">
          Explore features, manage your account, and get started now.
        </p>
        <a
          href="/signup"
          className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition"
        >
          Get Started
        </a>
      </div>

      <div className='bg-blue-700 text-white p-4 mb-4'>
        <SearchBar/>
      </div>

      {/* Features / Info Section */}
      <Info />
    </div>
  );
};

export default Home;