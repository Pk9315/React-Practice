import './App.css'

const Header = () =>{
    return(
        <div>
            <h1>Welcome To Our Website</h1>
            <ul>
                <li>
                    <a href="/">Home</a>
                </li>
                <li>
                    <a href="./home">About</a>
                </li>
                <li>
                    <a href="./home">Contact</a>
                </li>
            </ul>
        </div>
    )
}

const SmartphoneDetails = ({smartphone}) => {
    return(
        <>
        <h1>Smartphone Details</h1>
        <p>Category: {smartphone.category}</p>
        <p>Price: {smartphone.price}</p>
        <p>Stock: {smartphone.stock}</p>
        </>
    )
}

const Footer = () =>{
    return(
        <footer>
            <p>&copy; 2026 All rights reserved to Company</p>
        </footer>
    )
}

export default function App(){
    const productDetails = {
        id: 1,
        category: "Electronic",
        price: 799.99,
        stock: 100
    }
    return(
        <>
        <Header />
        <main>
            <SmartphoneDetails smartphone={productDetails} />
        </main>
        <Footer />
        </>
    )
}
