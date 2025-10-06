import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
  locationFilter: "",
  industryFilter: "",
};

const filterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setLocationFilter: (state, action) => {
      state.locationFilter = action.payload;
    },
    setIndustryFilter: (state, action) => {
      state.industryFilter = action.payload;
    },
    resetFilters: () => initialState,
  },
});

export const { setSearch, setLocationFilter, setIndustryFilter, resetFilters } =
  filterSlice.actions;

export default filterSlice.reducer;
