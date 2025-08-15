import React from 'react';
import { Link } from 'react-router-dom';
import { Users, MapPin } from 'lucide-react';
import { Country } from '../types/country';

interface CountryCardProps {
  country: Country;
}

const CountryCard: React.FC<CountryCardProps> = ({ country }) => {
  const formatPopulation = (population: number) => {
    if (population > 1000000) {
      return `${(population / 1000000).toFixed(1)}M`;
    } else if (population > 1000) {
      return `${(population / 1000).toFixed(1)}K`;
    }
    return population.toString();
  };

  return (
    <Link
      to={`/country/${country.name.common}`}
      className="group block bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-gray-200 transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
    >
      <div className="aspect-video overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10 group-hover:opacity-0 transition-opacity duration-300"></div>
        <img
          src={country.flags.png}
          alt={`Flag of ${country.name.common}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = country.flags.svg || 'https://via.placeholder.com/300x200?text=Flag+Not+Available';
          }}
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-600 transition-colors duration-300 mb-2">
          {country.name.common}
        </h3>
        
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-blue-500" />
            <span>{country.capital?.[0] || 'No capital'}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-red-500" />
            <span>{formatPopulation(country.population)} people</span>
          </div>
          
          <div className="mt-3 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs inline-block">
            {country.region}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CountryCard;