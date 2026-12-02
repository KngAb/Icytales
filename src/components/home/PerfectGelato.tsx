import { mockGelato } from "../../data/mockProduct";
import GelatoCard from "./GelatoCard";
// import type {Gelato} from "../../types/product";
import "./Perfect.css"

const PerfectGelato = () => {
  return (
    <section className="gelato-products">
      <div className="gelato-container">
        <div className="gelato-heading">
          <h2>Find Your Perfect <span>Gelato</span></h2>
          <p>Browse through our different gelato offerings to find your favorite.</p>
        </div>
        <div className="gelato-grid">
          {mockGelato.map((gelato)=> (
            <GelatoCard key={gelato.id} gelato={gelato} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PerfectGelato