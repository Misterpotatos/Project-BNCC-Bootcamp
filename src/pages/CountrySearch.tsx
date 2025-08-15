import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { api } from '../utils/api';
import { Country } from '../types/country';
import CountryCard from '../components/CountryCard';
import LoadingSpinner from '../components/LoadingSpinner';

const CountrySearch: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [countries, setCountries] = useState<Country[]>([]);
  const [filteredCountries, setFilteredCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await api.getAllCountries();
        
        if (!data || data.length === 0) {
          throw new Error('No countries data received');
        }
        
        setCountries(data);
        setFilteredCountries(data);
      } catch (err) {
        console.error('Error fetching countries:', err);
        setError(err instanceof Error ? err.message : 'Failed to load countries');
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredCountries(countries);
    } else {
      const searchTermLower = searchTerm.toLowerCase();
      const filtered = countries.filter(country => {
        if (country.cca3.toLowerCase() === searchTermLower) {
          return true;
        }

        if (country.name.common.toLowerCase() === searchTermLower) {
          return true;
        }
        
        if (country.name.common.toLowerCase().startsWith(searchTermLower)) {
          return true;
        }
        
        if (country.name.common.toLowerCase().includes(searchTermLower)) {
          return true;
        }
        
        if (country.name.official.toLowerCase().includes(searchTermLower)) {
          return true;
        }
        
        return false;
      });
      
      filtered.sort((a, b) => {
        const aName = a.name.common.toLowerCase();
        const bName = b.name.common.toLowerCase();
        
        if (aName === searchTermLower && bName !== searchTermLower) return -1;
        if (bName === searchTermLower && aName !== searchTermLower) return 1;
        
        if (aName.startsWith(searchTermLower) && !bName.startsWith(searchTermLower)) return -1;
        if (bName.startsWith(searchTermLower) && !aName.startsWith(searchTermLower)) return 1;
        
        return aName.localeCompare(bName);
      });
      
      setFilteredCountries(filtered);
    }
  }, [searchTerm, countries]);

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Search Countries
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find detailed information about any country in the world
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for countries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-12 py-4 text-lg border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white shadow-sm"
            />
            {searchTerm && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="text-center py-16">
            <div className="text-red-500 text-lg mb-4">{error}</div>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <p className="text-gray-600 text-center">
                {searchTerm
                  ? `Found ${filteredCountries.length} countries matching "${searchTerm}"`
                  : `Showing all ${filteredCountries.length} countries`
                }
              </p>
            </div>

            {filteredCountries.length === 0 && searchTerm ? (
              <div className="text-center py-16">
                <div className="text-gray-500 text-lg mb-4">
                  No countries found matching "{searchTerm}"
                </div>
                <button
                  onClick={clearSearch}
                  className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
                >
                  Clear Search
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCountries.map((country) => (
                  <CountryCard key={country.cca3} country={country} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CountrySearch;