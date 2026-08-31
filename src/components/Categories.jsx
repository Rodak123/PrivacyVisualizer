import {Category} from "./Category.jsx";
import React, {forwardRef, useContext} from "react";
import {CategoriesContext} from "../context/CategoriesContext.jsx";

export const Categories = forwardRef(({ handleCategoryChanged }, ref) => {
  const {categories} = useContext(CategoriesContext)

  return (
    <div className="d-flex flex-column pt-2" style={{ maxWidth: '600px' }}>
      <div className="w-100 row justify-content-center p-2" style={{ backgroundColor: 'var(--bs-body-bg)' }} ref={ref}>
        {Object.keys(categories).map((category) => (
          <Category
            key={category}
            category={category}
            state={categories[category]}
            handleCategoryChanged={handleCategoryChanged}
          />
        ))}
      </div>
    </div>
  )
})