import './App.css'

const ArrayOperations = () =>{
    const numbers = [1,2,3,4,5]
    let sum = 0
    let maximum = numbers[0]
    let minimum = Infinity
    for(let i =0; i <numbers.length; i++){
        if(numbers[i] < minimum){
            minimum = numbers[i]
        }
    }
    for(let i=1; i<numbers.length; i++){
        if(numbers[i] > maximum){
            maximum = numbers[i]
        }
    }
    for(let i=0; i<numbers.length; i++){
        sum += numbers[i]
    }
    let average = sum / numbers.length
    return(
        <>
        <h1>Array Operation</h1>
        <p>Sum: {sum}</p>
        <p>Average: {average}</p>
        <p>Maximum: {maximum}</p>
        <p>Minimum: {minimum}</p>
        </>
    )
}
const ObjectManipulation = () => {
    const person = {

    name: "Sarah",

    age: 28,

    city: "New York",

  };
 const updatedPerson = {
    ...person, age: 29
 }
  return(
    <>
    <h2>Person Details</h2>
    <p>Name: {updatedPerson.name}</p>
    <p>Age: {updatedPerson.age}</p>
    <p>City: {updatedPerson.city}</p>
    </>
  )
}

const SquareArea = () =>{
    const square = 5
    const areaOfSquare = square * square
    return(
        <>
        <h2>Area of square</h2>
        <p>Area of square: {areaOfSquare}</p>
        </>
    )
}
const CapitalizeString = () =>{
    const string = "hello world"
    let capitalizeStrings = string.toUpperCase()
    return(
        <>
        <h2>Capitalize Text</h2>
        <p>{capitalizeStrings}</p>
        </>
    ) 
}
const CircleArea = () =>{
    const areaCircle = 8
    const areaOfCircle = 3.14 * areaCircle * areaCircle
    return(
        <>

        <h2>Area of circle</h2>
        <p>The Area of circle is: {areaOfCircle}</p>
        </>
    )
}
export default function App(){
    return(
        <>
        <ArrayOperations />
        <ObjectManipulation />
        <SquareArea />
        <CapitalizeString />
        <CircleArea />
        </>
    )
}