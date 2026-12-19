import './App.css'

const Student = () => {
    return(
        <div>
            <h1>Student Information</h1>
            <p>Welcome to React learning</p>
        </div>
    )
}
const Students = ({name,course}) => {
    return(
        <div>
            <h1>Student Name: {name}</h1>
            <p>Course: {course}</p>
        </div>
    )
}

const LoginStatus = ({isLoginIn}) => {
    return <p>{isLoginIn ? "Welcome Back, User" : "Please Login first"}</p>
}

const Discount = ({price, isMember}) => {
    return <p>{isMember ? price - 0.1 * price : price}</p>
}
export default function App(){
    return(
        <>
        <Student />
        <Students name = "Pritam" course = "BCA" />
        <LoginStatus isLoginIn={true} />
        <Discount isMember={true} price={1000} />
        </>
    )
}