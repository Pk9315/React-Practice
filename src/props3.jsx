// Create a React component called WelcomeMessage to display:

const WelcomeMessage = (props) =>{
    return(
        <h1>Welcome, {props.name}</h1>
    )
}
// Create a React component called BookDetails.
 const booksData = {
        title: "To Kill a Mockingbird",
  author: "Harper Lee",
  genre: "Classic",
   }
const BookDetails = (props) => { 
    return(
        <>
        <h1>Book Details</h1>
        <p>Title: {props.books.title}</p>
        <p>Author: {props.books.author}</p>
        <p>Genre: {props.books.genre}</p>
        </>
    )
}
// Create a React component called ArticleInformation.
const articleData = {
  title: "The Power of Habit",
  author: "Charles Duhigg",
  publishedDate: "March 1, 2024",
};

const ArticleInformation = ({article}) =>{
    return(
        <div>
            <h1>Article Information</h1>
            <p>
                <strong>Title: </strong>{article.title}
            </p>
            <p>
                <strong>Author: </strong>{article.author}
            </p>
            <p>
                <strong>Publisher Date: </strong>{article.publishedDate}
            </p>
        </div>
    )
}

// Create a React component called ProductDetails 
// to display the following details. Pass the product data object as props.
const productData = {

    name: "Smartphone",

    brand: "Samsung",

    price: 799.99,

  };
const ProductDetails = ({product}) =>{

  return(
    <div>
        <h1>Product Details</h1>
        <p>
            <strong>Name:</strong>{product.name}

        </p>
        <p>
            <strong>Brand: </strong>{product.brand}
        </p>
        <p>
            <strong>Price: </strong>{product.price}
        </p>
    </div>
  )
}
// 5. Create a React component called EventDetails to display the following details. Pass the event data object as props.
const eventData = {

    title: "Tech Conference 2024",

    location: "San Francisco",

    date: "April 15, 2024",

  };
  const EventDetails = ({event}) =>{
    return(
        <div>
            <h1>Event Information</h1>
            <p>Title:{event.title}</p>
            <p>Location: {event.location}</p>
            <p>Date: {event.date}</p>
        </div>
    )
  }

//   6. Create a React component called UserProfile to display the name and avatar image. Pass the name and avatar URL as props..

const UserProfile = (user) =>{
    return(
        <div>
            <h1>User Profile</h1>
            <h2>Name: {user.name}</h2>
            <img src={user.img} alt={user.alt} />
        </div>
    )
}
export default function App(){
   
    return (
        <>
        <WelcomeMessage name = "Emily" />
        <BookDetails books = {booksData}/>
        <ArticleInformation article={articleData} />
        <ProductDetails product = {productData} />
        <EventDetails event = {eventData} />
        
        <UserProfile name = "Chirs" img = "https://via.placeholder.com/150" alt = "placehold" /> 
        </>
    )
}