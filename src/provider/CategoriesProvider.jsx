import React from "react";
import { ThemeContext } from "../context/ThemeContext";
import {CategoriesContext, DEFAULT_CATEGORIES} from "../context/CategoriesContext.jsx";

export const CategoriesProvider = ({ children }) => {
  const [categories, setCategories] = React.useState(DEFAULT_CATEGORIES)

  const setCategory = (category, state) => {
    setCategories({...categories, [category]: state})
  }

  const changeCategories = (categories) => {
    if (categories === null) {
      setCategories(DEFAULT_CATEGORIES);
    } else {
      setCategories(categories);
    }
  }

  return (
    <CategoriesContext.Provider value={{categories, setCategory, setCategories: changeCategories}}>
      {children}
    </CategoriesContext.Provider>
  );
};