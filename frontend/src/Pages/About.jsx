import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2">
            <img
              src="https://th.bing.com/th/id/OIP.KOoJH25gKKJ23m5XCXxYVgHaEJ?w=311&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
              alt="About us"
              className="w-full h-80 object-cover"
            />
          </div>
          <div className="md:w-1/2 p-8">
            <h2 className="text-3xl font-bold mb-4 text-indigo-600">About Us</h2>
            <p className="text-lg leading-relaxed mb-4">
              Welcome to <span className="font-semibold">
                <a href="/">ElectroMate</a>
                </span>, where innovation meets technology. 
              Our mission is to create scalable and efficient digital solutions that empower businesses and individuals alike.
            </p>
            <p className="text-sm text-gray-600">
              Founded by a team of passionate developers, we specialize in full-stack development, UI/UX design, and cloud-based technologies. 
              Whether you're looking for custom software, e-commerce platforms, or mobile apps – we've got you covered.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
