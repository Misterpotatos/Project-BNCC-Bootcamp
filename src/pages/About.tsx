import React from 'react';
import { Globe, Users, Target, Star, Mail, MapPin,DollarSign, Languages} from 'lucide-react';

const About: React.FC = () => {
  const teamMembers = [
    {
      name: 'Bu Risma',
      role: 'Chief Technology Officer',
      description: 'Visionary leader with 15+ years experience in technology innovation.',
      image: '/images/zeejkt.jpg'
    },
    {
      name: 'Daryll Wenzel',
      role: 'Lead Developer',
      description: 'Full-stack developer passionate about creating seamless user experiences.',
      image: '/images/me.jpg'
    },
    {
      name: 'Victoria Kimberly',
      role: 'UX/UI Designer',
      description: 'Creative designer focused on intuitive and beautiful interfaces.',
      image: '/images/Jkt48 - vkim.jpeg'
    },
    {
      name: 'Aurhel Alana',
      role: 'Data Analyst',
      description: 'Expert in data visualization and country demographics analysis.',
      image: '/images/jkt48- lhana.jpeg'
    }
  ];

  const stats = [
    { icon: Globe, value: '195+', label: 'Countries' },
    { icon: DollarSign, value: '180+', label: 'Currencies in the World' },
    { icon: Languages, value: '7,000+', label: 'Languages in the World' },
    { icon: MapPin, value: '6', label: 'Continents' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
              WorldUniversity
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're dedicated to making world information accessible and educational 
            for students, researchers, and curious minds everywhere.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <Target className="w-8 h-8 text-red-500" />
                <span>Our Mission</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                At WorldUniversity, we believe knowledge about our world should be 
                accessible to everyone. Our platform empowers students, educators, 
                and researchers with comprehensive, accurate, and up-to-date information 
                about countries worldwide.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We're committed to breaking down barriers to global knowledge and 
                fostering international understanding through technology.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To become the world's leading platform for country information, 
                enabling global citizenship through education and understanding.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon className="w-8 h-8 text-red-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our diverse team of experts brings together technology, design, 
              and educational expertise to create the best experience for our users.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-red-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-16 px-4 bg-gradient-to-r from-red-500 to-blue-500">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl font-bold mb-6">PT World University</h2>
              <p className="text-lg text-green-100 leading-relaxed mb-6">
                Founded with a mission to democratize global education, 
                PT World University has been at the forefront of educational 
                technology innovation since our establishment.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-red-200" />
                  <span className="text-red-100">Jakarta, Indonesia</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-red-200" />
                  <span className="text-red-100">contact@worlduniversity.com</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Why Choose Us?</h3>
              <div className="space-y-4">
                {[
                  'Real-time data from trusted sources',
                  'User-friendly interface design',
                  'Comprehensive country information',
                  'Educational focus and approach',
                  'Regular updates and improvements'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-300 rounded-full"></div>
                    <span className="text-white/90">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Explore the World?
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of students and researchers who trust WorldUniversity 
            for their global information needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/search"
              className="px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Start Exploring
            </a>
            <a
              href="daryll.albertus@binus.ac.id"
              className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-2xl hover:border-red-500 hover:text-red-600 transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;