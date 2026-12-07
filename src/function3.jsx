import './App.css'

const GenerateGreeting = () => {
    const greeting = (name) => {
        return "Hello " + name + "!"
    }
    return(
        <h1>{greeting("John")}</h1>
    )
}

const CalculateArea = () => {
  
    const calculateArea = (length,width) => {
        return length * width
    }
    return (
        <p>Ractangle Area: {calculateArea(10,5)}</p>
    )
}
const CalculatePerimeter = () => {
    const perimeterCalculate = (width,length) => {
            return 2 *(width+length)
    }
    return(
        <p>Ractangle Perimeter: {perimeterCalculate(10,5)}</p>
    )
}
const GenerateMessage =() =>{
    const generatesMessage = () => {
        const currentHours = new Date().getHours()
        if(currentHours < 12){
            return "Good Morning"
        }else if(currentHours > 18){
            return "Good Afternoon"
        }else{
            return "Good Evening"
        }
    }
return(
    <>
    <h1>{generatesMessage()}</h1>
    </>
)
}

const CalculateVolume =() => {
    const calculateVolume = (radius,height) =>{
        return (3.14 * (radius * radius * height))
    }
    return(
        <>
        <h2>Volume of Cylinder: {calculateVolume(3,5)}</h2>
        </>
    )
}
export default function App(){
    return (
        <>
        <GenerateGreeting />
        <CalculateArea />
        <CalculatePerimeter />
        <GenerateMessage />
        <CalculateVolume />
        </>
    )
}