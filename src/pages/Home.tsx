import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Globe, Users, MapPin, ArrowRight } from 'lucide-react';
import { api } from '../utils/api';
import { Country } from '../types/country';
import CountryCard from '../components/CountryCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home: React.FC = () => {
  const [popularCountries, setPopularCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPopularCountries = async () => {
      try {
        const countries = await api.getAllCountries();
        setError('');
        
        if (!countries || countries.length === 0) {
          throw new Error('No countries data received');
        }
        
        const popularCountryNames = ['Indonesia', 'United States of America', 'Japan', 'China', 'Russia', 'India', 'France', 'United Kingdom', 'Australia', 'Canada'];
        const popular: Country[] = [];
        
        for (const countryName of popularCountryNames) {
          const country = countries.find(c => 
            c.name.common.toLowerCase() === countryName.toLowerCase() ||
            (c.name.official.toLowerCase() === countryName.toLowerCase()) ||
            (countryName === 'United States of America' && c.name.common === 'United States') ||
            (countryName === 'United Kingdom' && c.name.common === 'United Kingdom')
          );
          if (country) {
            popular.push(country);
          }
          if (popular.length >= 6) break;
        }
        
        if (popular.length < 6) {
          const remaining = countries
            .filter(country => !popular.some(p => p.cca3 === country.cca3))
            .slice(0, 6 - popular.length);
          popular.push(...remaining);
        }
        
        setPopularCountries(popular);
      } catch (error) {
        console.error('Error fetching popular countries:', error);
        setError(error instanceof Error ? error.message : 'Failed to load countries');
      } finally {
        setLoading(false);
      }
    };

    fetchPopularCountries();
  }, []);

  const features = [
    {
      icon: Search,
      title: 'Search Countries',
      description: 'Find detailed information about any country worldwide',
      color: 'text-red-500',
      bgColor: 'bg-red-100',
      link: '/search'
    },
    {
      icon: Filter,
      title: 'Filter & Compare',
      description: 'Filter countries by region, language, and other criteria',
      color: 'text-blue-500',
      bgColor: 'bg-blue-100',
      link: '/filter'
    },
    {
      icon: Globe,
      title: 'Explore Regions',
      description: 'Discover countries from different continents and regions',
      color: 'text-red-500',
      bgColor: 'bg-red-100',
      link: '/filter'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Discover the{' '}
              <span className="bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                World
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              WorldUniversity is your gateway to comprehensive country information. 
              Explore nations, cultures, and data from around the globe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/search"
                className="px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Search className="w-5 h-5" />
                <span>Start Exploring</span>
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-2xl hover:border-red-500 hover:text-red-600 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Learn More</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to explore and understand countries worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="group p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300"
              >
                <div className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Countries Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Popular Countries
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore some of the most searched countries on our platform
            </p>
          </div>
          
          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="text-center py-16">
              <div className="text-red-500 text-lg mb-4">{error}</div>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors duration-200"
              >
                Try Again
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {popularCountries.map((country) => (
                <CountryCard key={country.cca3} country={country} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link
              to="/search"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 hover:shadow-lg transition-all duration-300"
            >
              <span>View All Countries</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-red-500 to-blue-500">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <Globe className="w-12 h-12 mx-auto mb-4 opacity-80" />
              <div className="text-4xl font-bold mb-2">195+</div>
              <div className="text-red-100">Countries Available</div>
            </div>
            <div>
              <Users className="w-12 h-12 mx-auto mb-4 opacity-80" />
              <div className="text-4xl font-bold mb-2">7.8B+</div>
              <div className="text-red-100">Population Data</div>
            </div>
            <div>
              <MapPin className="w-12 h-12 mx-auto mb-4 opacity-80" />
              <div className="text-4xl font-bold mb-2">6</div>
              <div className="text-red-100">Continents Covered</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;