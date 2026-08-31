import { CategoriesContext } from "../context/CategoriesContext.jsx";
import { useContext } from "react";

export const Company = ({company, selectedCompany, changeSelection}) => {
  const { setCategories } = useContext(CategoriesContext);

  const handleClick = () => {
    if (selectedCompany === company.name) {
      setCategories(null)
      changeSelection(null)
    } else {
      setCategories(company.categories)
      changeSelection(company.name)
    }
  }

  return (
    <p
      onClick={handleClick}
      key={company.name}
      className={`btn ${selectedCompany === company.name ? 'btn-primary' : 'btn-outline-primary'}`}>
      {company.name}
    </p>
  )
}