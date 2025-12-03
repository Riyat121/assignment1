import React from 'react'

function features() {
  return (
    <div>
            <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer comprehensive solutions to help your business thrive in the digital age
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>,
                bgColor: 'bg-blue-100',
                textColor: 'text-blue-600',
                title: 'Strategy Consulting',
                description: 'Expert guidance to develop winning strategies that drive sustainable growth and competitive advantage'
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>,
                bgColor: 'bg-green-100',
                textColor: 'text-green-600',
                title: 'Web Development',
                description: 'Custom web solutions built with modern technologies to deliver exceptional user experiences'
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path>,
                bgColor: 'bg-purple-100',
                textColor: 'text-purple-600',
                title: 'Digital Marketing',
                description: 'Data-driven marketing campaigns that maximize ROI and build lasting customer relationships'
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>,
                bgColor: 'bg-red-100',
                textColor: 'text-red-600',
                title: 'Mobile Apps',
                description: 'Native and cross-platform mobile applications that engage users and drive business results'
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>,
                bgColor: 'bg-yellow-100',
                textColor: 'text-yellow-600',
                title: 'Cybersecurity',
                description: 'Comprehensive security solutions to protect your digital assets and maintain customer trust'
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>,
                bgColor: 'bg-indigo-100',
                textColor: 'text-indigo-600',
                title: 'Cloud Solutions',
                description: 'Scalable cloud infrastructure and migration services to modernize your business operations'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
                <div className={`w-12 h-12 ${service.bgColor} rounded-lg flex items-center justify-center mb-6`}>
                  <svg className={`w-6 h-6 ${service.textColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {service.icon}
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default features
