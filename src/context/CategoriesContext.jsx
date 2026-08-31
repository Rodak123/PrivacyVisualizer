import React from 'react';

export const DEFAULT_CATEGORIES = {
  "health": "none",
  "purchases": "none",
  "financial": "none",
  "location": "none",
  "contact_info": "none",
  "contacts": "none",
  "user_content": "none",
  "search": "none",
  "browsing": "none",
  "identifiers": "none",
  "usage_data": "none",
  "sensitive_info": "none",
  "diagnostics": "none",
  "other_data": "none",
};

export const CategoriesContext = React.createContext({
  categories: DEFAULT_CATEGORIES,
  setCategory: (category, state) => { },
  setCategories: (categories) => { },
});