import {ArrowRight} from "lucide-react";
import type {Gelato} from "../../types/product";
import Button from "../common/Button";
import "./GelatoCard.css";

interface ProductCardProp{
    gelato?: Gelato;
}

const GelatoCard =({gelato}: ProductCardProp)=>{
    return(
        <article className="gelato-card">
            <div className="gelato-card-container">
                <img src={gelato?.image} alt={gelato?.name} />
                <div className="gelato-card-title">
                  <span>{gelato?.name} </span>  <Button> <ArrowRight size={19} color="white" /></Button>
                </div>
            </div>
        </article>
    );
};

export default GelatoCard;