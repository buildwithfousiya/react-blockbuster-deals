import Product from "./Product.jsx";

function ProductTab() {
    let styles= {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
    }
    return (
        <div style={styles}>
            <Product title="Phone" idx={0} />
            <Product title="Laptop" idx={1} />
            <Product title="Watch" idx={2} />
            <Product title="TV" idx={3} />
        </div>
    )
};

export default ProductTab;