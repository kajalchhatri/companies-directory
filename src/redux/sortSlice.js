import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sortField: "",
  sortOrder: "asc",
};

const sortSlice = createSlice({
  name: "sort",
  initialState,
  reducers: {
    setSortField: (state, action) => { state.sortField = action.payload; },
    setSortOrder: (state, action) => { state.sortOrder = action.payload; },
    resetSort: () => initialState,
  },
});

export const { setSortField, setSortOrder, resetSort } = sortSlice.actions;
export default sortSlice.reducer;
