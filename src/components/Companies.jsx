import companies from "../data/companies.json";
import {Company} from "./Company.jsx";

export const Companies = ({selectedCompany, changeSelection}) => {
  return (
    <div>
      {
        selectedCompany &&
        <p className="text-center">
          <a
             href={companies.find(company => company.name === selectedCompany).video}
             target="_blank"
             rel="noreferrer"
             className="link-primary"
          >
            {selectedCompany}'s privacy policy explained{' '}
            <i className="bi bi-box-arrow-up-right"></i>
          </a>
        </p>
      }

      <div className="d-flex gap-1">
        {
          companies.map((company) => (
            <Company
              company={company}
              key={company.name}
              selectedCompany={selectedCompany}
              changeSelection={changeSelection}
            />
          ))
        }
      </div>
    </div>
  )
}