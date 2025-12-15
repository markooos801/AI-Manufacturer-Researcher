import React from 'react';
import { CompanyInfo, GroundingSource } from '../types';
import { ExternalLink, Mail, MapPin, Globe, Download, Phone } from 'lucide-react';
import { Button } from './Button';

interface ResultsTableProps {
  data: CompanyInfo[];
  sources: GroundingSource[];
}

export const ResultsTable: React.FC<ResultsTableProps> = ({ data, sources }) => {
  if (data.length === 0) return null;

  const downloadCSV = () => {
    const headers = ["Name", "Website", "Email", "Phone", "Location", "Description"];
    const csvContent = [
      headers.join(","),
      ...data.map(row => [
        `"${row.name.replace(/"/g, '""')}"`,
        `"${row.website}"`,
        `"${row.email || ''}"`,
        `"${row.phone || ''}"`,
        `"${row.location || ''}"`,
        `"${row.description || ''}"`
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "extracted_leads.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-slate-900">Extracted Companies ({data.length})</h2>
        <Button variant="secondary" onClick={downloadCSV} icon={<Download className="w-4 h-4" />}>
          Export CSV
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Company</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Contact Info</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Description</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {data.map((company, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-slate-900">{company.name}</span>
                      {company.location && (
                        <div className="flex items-center mt-1 text-xs text-slate-500">
                          <MapPin className="w-3 h-3 mr-1" />
                          {company.location}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col space-y-1">
                      {company.website && (
                        <a 
                          href={company.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center text-sm text-indigo-600 hover:text-indigo-900"
                        >
                          <Globe className="w-3.5 h-3.5 mr-1.5" />
                          Website
                          <ExternalLink className="w-3 h-3 ml-1 opacity-50" />
                        </a>
                      )}
                      {company.email && (
                        <a 
                          href={`mailto:${company.email}`}
                          className="flex items-center text-sm text-slate-600 hover:text-slate-900"
                        >
                          <Mail className="w-3.5 h-3.5 mr-1.5" />
                          {company.email}
                        </a>
                      )}
                      {company.phone && (
                        <a 
                          href={`tel:${company.phone}`}
                          className="flex items-center text-sm text-slate-600 hover:text-slate-900"
                        >
                          <Phone className="w-3.5 h-3.5 mr-1.5" />
                          {company.phone}
                        </a>
                      )}
                      {!company.website && !company.email && !company.phone && (
                        <span className="text-xs text-slate-400 italic">No contact info found</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-600 line-clamp-2 min-w-[200px] whitespace-normal">
                      {company.description || "No description available."}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {sources.length > 0 && (
        <div className="bg-slate-100 rounded-lg p-4 text-xs text-slate-500 border border-slate-200">
          <p className="font-semibold mb-2 uppercase tracking-wider">Sources Used via Google Search Grounding:</p>
          <div className="flex flex-wrap gap-2">
            {sources.map((source, idx) => (
              <a 
                key={idx} 
                href={source.uri} 
                target="_blank" 
                rel="noreferrer"
                className="bg-white border border-slate-300 px-2 py-1 rounded hover:border-indigo-400 hover:text-indigo-600 transition-colors truncate max-w-xs"
              >
                {source.title}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};