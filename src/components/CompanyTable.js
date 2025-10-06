// components/CompanyTable.js
import React from "react";

export default function CompanyTable({ companies }) {
  return (
    <table className="min-w-full bg-white shadow rounded">
      <thead>
        <tr className="bg-blue-600 text-white">
          <th className="py-2 px-4 text-left">Name</th>
          <th className="py-2 px-4 text-left">Location</th>
          <th className="py-2 px-4 text-left">Industry</th>
        </tr>
      </thead>
      <tbody>
        {companies.map((company) => (
          <tr key={company.id} className="border-b hover:bg-gray-50">
            <td className="py-2 px-4">{company.name}</td>
            <td className="py-2 px-4">{company.location}</td>
            <td className="py-2 px-4">{company.industry}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
