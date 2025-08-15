import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Users, MapPin, Globe, DollarSign, Languages, Calendar, Map } from 'lucide-react';
import { api } from '../utils/api';
import { Country } from '../types/country';
import LoadingSpinner from '../components/LoadingSpinner';

const CountryDetail: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCountry = async () => {
      if (!name) return;
      
      try {
        setLoading(true);
        setError('');
        const data = await api.getCountryByName(name);
        
        if (!data || data.length === 0) {
          throw new Error('Country not found');
        }
        
        setCountry(data[0]);
      } catch (err) {
        console.error('Error fetching country:', err);
        setError(err instanceof Error ? err.message : 'Country not found');
      } finally {
        setLoading(false);
      }
    };

    fetchCountry();
  }, [name]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-lg mb-4">{error || 'Country not found'}</div>
          <Link
            to="/search"
            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
          >
            Back to Search
          </Link>
        </div>
      </div>
    );
  }

  const formatPopulation = (population: number) => {
    return new Intl.NumberFormat().format(population);
  };

  const formatArea = (area: number) => {
    return new Intl.NumberFormat().format(area);
  };

  const getCurrencies = () => {
    if (!country.currencies) return 'No currency information';
    return Object.values(country.currencies)
      .map(currency => `${currency.name} (${currency.symbol})`)
      .join(', ');
  };

  const getLanguages = () => {
    if (!country.languages) return 'No language information';
    return Object.values(country.languages).join(', ');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {}
        <Link
          to="/search"
          className="inline-flex items-center space-x-2 text-red-600 hover:text-red-700 mb-8 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Search</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
              <div className="aspect-video">
                <img
                  src={country.flags.png}
                  alt={`Flag of ${country.name.common}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = country.flags.svg || 'https://via.placeholder.com/400x300?text=Flag+Not+Available';
                  }}
                />
              </div>
              <div className="p-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {country.name.common}
                </h1>
                <p className="text-gray-600 mb-4">
                  {country.name.official}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    <span className="text-gray-600">Capital:</span>
                    <span className="font-medium">{country.capital?.[0] || 'No capital'}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Globe className="w-4 h-4 text-red-500" />
                    <span className="text-gray-600">Region:</span>
                    <span className="font-medium">{country.region}</span>
                  </div>
                  {country.subregion && (
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="text-gray-600 ml-6">Subregion:</span>
                      <span className="font-medium">{country.subregion}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {}
          <div className="lg:col-span-2 space-y-8">
            {}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <Users className="w-6 h-6 text-red-500" />
                <span>Demographics & Geography</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl">
                  <div className="text-sm text-blue-600 font-medium">Population</div>
                  <div className="text-2xl font-bold text-blue-900">{formatPopulation(country.population)}</div>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-xl">
                  <div className="text-sm text-red-600 font-medium">Area</div>
                  <div className="text-2xl font-bold text-red-900">{formatArea(country.area)} km²</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl">
                  <div className="text-sm text-purple-600 font-medium">Independence</div>
                  <div className="text-2xl font-bold text-purple-900">
                    {country.independent ? 'Independent' : 'Not Independent'}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl">
                  <div className="text-sm text-orange-600 font-medium">Timezone</div>
                  <div className="text-lg font-bold text-orange-900">{country.timezones[0]}</div>
                </div>
              </div>
            </div>

            {}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <DollarSign className="w-6 h-6 text-red-500" />
                <span>Culture & Economy</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Languages className="w-5 h-5 text-blue-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900 mb-1">Languages</div>
                    <div className="text-gray-600">{getLanguages()}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <DollarSign className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900 mb-1">Currencies</div>
                    <div className="text-gray-600">{getCurrencies()}</div>
                  </div>
                </div>
                {country.borders && country.borders.length > 0 && (
                  <div className="flex items-start space-x-4">
                    <Globe className="w-5 h-5 text-purple-500 mt-0.5" />
                    <div>
                      <div className="font-medium text-gray-900 mb-1">Border Countries</div>
                      <div className="flex flex-wrap gap-2">
                        {country.borders.map((border, index) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                            {border}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <Map className="w-6 h-6 text-red-500" />
                <span>Location</span>
              </h2>
              <a
                href={country.maps.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 hover:shadow-lg transition-all duration-300"
              >
                <Map className="w-5 h-5" />
                <span>View on Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetail;