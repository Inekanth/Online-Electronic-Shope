import React from 'react';

const services = [
  {
    title: 'Fast Delivery',
    description: 'Get your products delivered quickly and safely to your doorstep.',
    icon: '🚚',
  },
  {
    title: 'Secure Payments',
    description: 'Pay with confidence using our secure and trusted payment options.',
    icon: '💳',
  },
  {
    title: '24/7 Support',
    description: 'Our support team is available anytime to assist you with issues.',
    icon: '📞',
  },
];

const Services = () => {
  return (
    <div className="bg-gray-100 py-16 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Our Services</h2>
        <p className="mt-4 text-gray-600">What we offer to make your experience better</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition duration-300 text-center"
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
