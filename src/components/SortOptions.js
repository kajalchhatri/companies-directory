// components/SortOptions.js
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSortField, setSortOrder } from "../redux/sortSlice";

export default function SortOptions() {
  const dispatch = useDispatch();
  const { sortField, sortOrder } = useSelector((state) => state.sort);

  return (
    <>
      <select
        className="p-2 border rounded"
        value={sortField}
        onChange={(e) => dispatch(setSortField(e.target.value))}
      >
        <option value="">Sort By</option>
        <option value="name">Name</option>
        <option value="location">Location</option>
      </select>
      <select
        className="p-2 border rounded"
        value={sortOrder}
        onChange={(e) => dispatch(setSortOrder(e.target.value))}
      >
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>
    </>
  );
}
