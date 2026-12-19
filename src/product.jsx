import './App.css'

const ProductPage = ({product}) => {   
    return(
        <>
        <h1>Product Page</h1>
        <h2>{product.name}</h2>
        <img src={product.img} alt={product.alt}/>
        <p>Price: {product.price}</p>
        <p>Color: {product.color}</p>
        <p>Description: {product.description}</p>
        <h5>{product.inStock ? "In Stock": "Currently out of stock"}</h5>
        </>
    )

}
const Footer = () => {
    return(
        <footer>
            <p>&copy; 2026 apple Isc.</p>
        </footer>
    )
}

export default function App(){
    const product = {
        name: "iphone 15pro",
        price: 499.99,
        color: "Midnight green",
        description: "The latest flagship smartphone",
        img : "https://placehold.co/100",
        inStock: true,
    }
    return(
        <>
        <ProductPage product={product}/>
        <Footer />
        </>
    )
}