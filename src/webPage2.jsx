import './App.css'

// Create a small employee details webpage

const Header = () =>{
    return(
        <div>
            <h1>Welcome to my web page</h1>
            <ul>
                <li>
                    <a href="/">Home</a>
                </li>
            </ul>
        </div>
    )
}

const EmployeeDetails = ({employee}) => {
    return(
        <div>
            <h1>Employee Details</h1>
            <p>Name: {employee.name}</p>
            <p>Position: {employee.position}</p>
            <p>Department: {employee.department}</p>
            <p>Email: {employee.email}</p>
        </div>
    )
}

const Footer = () =>{
    return(
        <footer>
            <p>&copy; 2026 All copy rights reserved by Company.</p>
        </footer>
    )
}
export default function App(){
    const employee = {
        id: 1,
        name: "John",
        position: "Software Developer",
        department: "Engineering",
        email: "John@email.com"
    }
    return(
        <>
        <Header />
        <main>
            <EmployeeDetails employee={employee} />
        </main>
        <Footer />
        </>
    )
}