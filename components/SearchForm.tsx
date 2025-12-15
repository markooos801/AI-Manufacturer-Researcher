import React, { useState } from 'react';
import { Search, MapPin, Package } from 'lucide-react';
import { Button } from './Button';

interface SearchFormProps {
  onSearch: (product: string, location: string) => void;
  isLoading: boolean;
}

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const [product, setProduct] = useState('Tortilla');
  const [location, setLocation] = useState('Turkey');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (product.trim() && location.trim()) {
      onSearch(product, location);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label htmlFor="product" className="block text-sm font-medium text-slate-700 mb-1">
            Product / Keyword
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Package className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              id="product"
              className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="e.g. Tortilla, Ceramic Tiles, Solar Panels"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="flex-1 w-full">
          <label htmlFor="location" className="block text-sm font-medium text-slate-700 mb-1">
            Target Region
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              id="location"
              className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="e.g. Turkey, Germany, California"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="w-full md:w-auto">
          <Button 
            type="submit" 
            isLoading={isLoading} 
            icon={<Search className="w-4 h-4" />}
            className="w-full md:w-auto"
          >
            Find Manufacturers
          </Button>
        </div>
      </form>
    </div>
  );
};