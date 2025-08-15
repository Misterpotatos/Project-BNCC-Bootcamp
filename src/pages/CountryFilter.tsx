import React, { useState, useEffect } from 'react';
import { Filter, ChevronDown } from 'lucide-react';
import { api } from '../utils/api';
import { Country } from '../types/country';
import CountryCard from '../components/CountryCard';
import LoadingSpinner from '../components/LoadingSpinner';

const CountryFilter: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [filteredCountries, setFilteredCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    region: '',
    language: '',
    independence: ''
  });

  const regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];
  const popularLanguages = ['English', 'Spanish', 'French', 'Portuguese', 'Arabic', 'Chinese'];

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
      } catch (error) {
        console.error('Error fetching countries:', error);
        setError(error instanceof Error ? error.message : 'Failed to load countries');
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  useEffect(() => {
    let filtered = [...countries];

    if (filters.region) {
      filtered = filtered.filter(country => country.region === filters.region);
    }

    if (filters.language) {
      filtered = filtered.filter(country => 
        country.languages && 
        Object.values(country.languages).some(lang => 
          lang.toLowerCase() === filters.language.toLowerCase()
        )
      );
    }

    if (filters.independence) {
      const isIndependent = filters.independence === 'true';
      filtered = filtered.filter(country => country.independent === isIndependent);
    }

    filtered.sort((a, b) => a.name.common.localeCompare(b.name.common));

    setFilteredCountries(filtered);
  }, [filters, countries]);

  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      region: '',
      language: '',
      independence: ''
    });
  };

  const hasActiveFilters = Object.values(filters).some(filter => filter !== '');

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Filter Countries
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Use filters to find countries that match your specific criteria
          </p>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex items-center space-x-2 mb-6">
            <Filter className="w-5 h-5 text-red-500" />
            <h2 className="text-xl font-semibold text-gray-900">Filters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Region Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
              <div className="relative">
                <select
                  value={filters.region}
                  onChange={(e) => handleFilterChange('region', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none bg-white"
                >
                  <option value="">All Regions</option>
                  {regions.map(region => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
              </div>
            </div>

            {/* Language Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
              <div className="relative">
                <select
                  value={filters.language}
                  onChange={(e) => handleFilterChange('language', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none bg-white"
                >
                  <option value="">All Languages</option>
                  {popularLanguages.map(language => (
                    <option key={language} value={language}>{language}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
              </div>
            </div>

            {/* Independence Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Independence Status</label>
              <div className="relative">
                <select
                  value={filters.independence}
                  onChange={(e) => handleFilterChange('independence', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none bg-white"
                >
                  <option value="">All Countries</option>
                  <option value="true">Independent Countries</option>
                  <option value="false">Non-Independent Territories</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-red-600 hover:text-red-700 font-medium transition-colors duration-200"
            >
              Clear All Filters
            </button>
          )}
        </div>

        {/* Results */}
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
          <>
            <div className="mb-8 flex items-center justify-between">
              <p className="text-gray-600">
                Showing {filteredCountries.length} countries
              </p>
              {hasActiveFilters && (
                <div className="flex flex-wrap gap-2">
                  {filters.region && (
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                      Region: {filters.region}
                    </span>
                  )}
                  {filters.language && (
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      Language: {filters.language}
                    </span>
                  )}
                  {filters.independence && (
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                      {filters.independence === 'true' ? 'Independent' : 'Non-Independent'}
                    </span>
                  )}
                </div>
              )}
            </div>

            {filteredCountries.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-gray-500 text-lg mb-4">
                  No countries match the selected filters
                </div>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
                >
                  Clear Filters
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

export default CountryFilter;