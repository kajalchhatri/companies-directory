import { configureStore } from "@reduxjs/toolkit";
import filterReducer from "./filterSlice";
import sortReducer from "./sortSlice";

const store = configureStore({
  reducer: {
    filters: filterReducer, 
    sort: sortReducer,      
  },
});

export default store;