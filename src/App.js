import { companies } from './data';
import { useState, useEffect } from 'react';
import { useSelector } from "react-redux";
import Filters from "./components/Filters";
import SortOptions from "./components/SortOptions";
import CompanyTable from "./components/CompanyTable";

function App() {
  const { search, locationFilter, industryFilter } = useSelector(
    (state) => state.filters
  );
  const { sortField, sortOrder } = useSelector((state) => state.sort);
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const locations = [...new Set(companies.map(c => c.location))];
  const industries = [...new Set(companies.map(c => c.industry))];

  useEffect(() => {
    setCurrentPage(1);
  }, [search, locationFilter, industryFilter, sortField, sortOrder]);

  const filteredCompanies = companies.filter((company) => {
    return (
      company.name.toLowerCase().includes(search.toLowerCase()) &&
      (locationFilter ? company.location === locationFilter : true) &&
      (industryFilter ? company.industry === industryFilter : true)
    );
  });

  const sortedCompanies = [...filteredCompanies].sort((a, b) => {
    if (!sortField) return 0; // no sorting
    const fieldA = a[sortField].toLowerCase();
    const fieldB = b[sortField].toLowerCase();

    if (fieldA < fieldB) return sortOrder === "asc" ? -1 : 1;
    if (fieldA > fieldB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedCompanies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentCompanies = sortedCompanies.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">Companies Directory</h1>

      <div className="flex gap-4 mb-4 flex-wrap">
        <Filters locations={locations} industries={industries} />
        <SortOptions />
      </div>

      <CompanyTable companies={currentCompanies} />

      <div className="flex justify-center items-center mt-6 gap-4">
        <button
          onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span>Page {currentPage} of {totalPages}</span>
        <button
          onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;