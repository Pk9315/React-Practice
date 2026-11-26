import './App.css'

const Header = () =>{
    return(
        <>
        <h1>Welcome to our Blog</h1>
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
        </>
    )
}

const BlogDetails = ({blogDetail}) =>{
    return(
        <>
        <h1>{blogDetail.title}</h1>
        <p>Author: {blogDetail.author}</p>
        <p>Date: {blogDetail.date}</p>
        <p>{blogDetail.content}</p>
        </>
    )
}

const Footer = () =>{
    return(
        <footer>
            <p>&copy; All rights are reserved to the company.</p>
        </footer>
    )
}

export default function App(){
    const blog = {
        id: 1,
        title: "The Importance of learning React",
        author: "Jane Doe",
        date: "March 1, 2024",
        content: "Lorem ipsum dolor sit amet consectetur adipisicing elit...",
    }
    return(
        <>
        <Header />
        <main>
            <BlogDetails blogDetail = {blog} />
        </main>
        <Footer />
        </>
    )
}