// Create a React component called WelcomeBanner to display the message:
const WelcomeBanner = (props) =>{
    return (
        <h1>Welcome to My {props.name}</h1>
    )
}
// Create a React component called RecipeDetails to display the following details. 
// Pass the recipe data object as props.
const recipesData = {

    title: "Chocolate Cake",

    author: "Baker Betty",

    rating: 4.7,

  };
const RecipeDetails = ({recipeData}) =>{
    return(
        <div>
            <h1>Recipe Data</h1>
            <p>Title: {recipeData.title}</p>
            <p>Author: {recipeData.author}</p>
            <p>Rating: {recipeData.rating}</p>
        </div>
    )
}

// Create a React component called MovieInformation to display the following details. 
//Pass the movie data object as props.

const movieData = {

    title: "The Godfather",

    director: "Francis Ford Coppola",

    releaseDate: "March 24, 1972",

  };

  const MovieInformation = ({movie}) =>{
    return (
        <div>
            <h1>Movies Information</h1>
            <p>Title: {movie.title}</p>
            <p>Director: {movie.director}</p>
            <p>Release Date: {movie.releaseDate}</p>

        </div>
    )
  }
//   4. Create a React component called ProductFeatures to display the following details. 
// Pass the product data object as props.
const productData = {

    name: "Smartwatch",

    color: "Black",

    size: "Medium",

  };
const ProductDetails = ({product}) =>{
    return(
        <div>
            <h1>Product Details</h1>
            <p>Name: {product.name}</p>
            <p>Color: {product.color}</p>
            <p>Size: {product.size}</p>
        </div>
    )
}
// Create a React component called UserProfileCard to display the name, email and role of user. Pass the name, email and role as props.
const UserProfileCard = (props) =>{
    return(
        <div>
            <h1>User Profile Card</h1>
            <p>Name: {props.name}</p>
            <p>Email: {props.email}</p>
            <p>Role: {props.role}</p>
        </div>
    )
}
export default function App(){
    return(
        <>
        <WelcomeBanner name = "Recipe App!" />
        <RecipeDetails recipeData={recipesData} />
        <MovieInformation movie={movieData} />
        <ProductDetails product={productData} />
        <UserProfileCard name = "Pritam" email = "pritam123@email.com" role = "Network engineer" />
        </>
    )
}