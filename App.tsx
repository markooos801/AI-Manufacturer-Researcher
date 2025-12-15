import React, { useState } from 'react';
import { Bot, Sparkles, AlertCircle } from 'lucide-react';
import { SearchForm } from './components/SearchForm';
import { ResultsTable } from './components/ResultsTable';
import { findManufacturers } from './services/geminiService';
import { CompanyInfo, GroundingSource, SearchStatus } from './types';

function App() {
  const [status, setStatus] = useState<SearchStatus>(SearchStatus.IDLE);
  const [data, setData] = useState<CompanyInfo[]>([]);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (product: string, location: string) => {
    setStatus(SearchStatus.SEARCHING);
    setError(null);
    setData([]);
    setSources([]);

    try {
      const result = await findManufacturers(product, location);
      setData(result.companies);
      setSources(result.sources);
      setStatus(SearchStatus.COMPLETED);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred while fetching data.");
      setStatus(SearchStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 leading-tight">MarketScout AI</h1>
                <p className="text-xs text-slate-500 font-medium">Powered by Gemini & Google Search</p>
              </div>
            </div>
            <div className="hidden md:flex items-center text-sm text-slate-500">
              <Sparkles className="w-4 h-4 text-amber-500 mr-1.5" />
              <span>Automated Lead Generation</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
            Find Suppliers & Manufacturers Instantly
          </h2>
          <p className="text-lg text-slate-600">
            Replaces manual Google Dorking. Enter a product and region to let AI extract company details, emails, and websites for you.
          </p>
        </div>

        <SearchForm onSearch={handleSearch} isLoading={status === SearchStatus.SEARCHING} />

        {/* Error State */}
        {status === SearchStatus.ERROR && (
          <div className="rounded-md bg-red-50 p-4 mb-6 border border-red-200 animate-in fade-in">
            <div className="flex">
              <div className="flex-shrink-0">
                <AlertCircle className="h-5 w-5 text-red-400" aria-hidden="true" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Search Failed</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty/Initial State */}
        {status === SearchStatus.IDLE && (
          <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
            <div className="mx-auto h-12 w-12 text-slate-300">
              <Bot className="h-full w-full" />
            </div>
            <h3 className="mt-2 text-sm font-medium text-slate-900">No results yet</h3>
            <p className="mt-1 text-sm text-slate-500">Start a search above to see extracted leads.</p>
          </div>
        )}

        {/* Loading State Visualization */}
        {status === SearchStatus.SEARCHING && (
          <div className="py-12 flex flex-col items-center justify-center space-y-4">
             <div className="relative flex h-6 w-6">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-6 w-6 bg-indigo-500"></span>
            </div>
            <p className="text-slate-600 font-medium animate-pulse">Analyzing search results with Google Gemini...</p>
            <p className="text-slate-400 text-xs max-w-md text-center">This may take a few seconds as we browse multiple sources and extract structured data.</p>
          </div>
        )}

        {/* Results */}
        <ResultsTable data={data} sources={sources} />

      </main>
    </div>
  );
}

export default App;