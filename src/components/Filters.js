// components/Filters.js
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearch, setLocationFilter, setIndustryFilter } from "../redux/filterSlice";

export default function Filters({ locations, industries }) {
  const dispatch = useDispatch();
  const { search, locationFilter, industryFilter } = useSelector((state) => state.filters);

  return (
    <>
      <input
        type="text"
        placeholder="Search by name..."
        className="p-2 border rounded w-full max-w-sm"
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />
      <select
        className="p-2 border rounded"
        value={locationFilter}
        onChange={(e) => dispatch(setLocationFilter(e.target.value))}
      >
        <option value="">All Locations</option>
        {locations.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>
      <select
        className="p-2 border rounded"
        value={industryFilter}
        onChange={(e) => dispatch(setIndustryFilter(e.target.value))}
      >
        <option value="">All Industries</option>
        {industries.map((ind) => (
          <option key={ind} value={ind}>{ind}</option>
        ))}
      </select>
    </>
  );
}
