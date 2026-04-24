import "./Product.css";
import Price from "./Price";

function Product({ title, idx }) {
  let oldPrices = [15000, 30000, 1000, 34000];
  let newPrices = [9999, 23499, 499, 23999];
  let description = [
    ["hi-tech","relaible"],
    ["8,000 DPI","high performance"],
    ["wireless charging","long battery life"],
    ["intutive surface","easy to use"]
    ];
  return (
    <div className="Product">
      <h4>{title}</h4>
      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>
      <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
    </div >
  )
};

export default Product;