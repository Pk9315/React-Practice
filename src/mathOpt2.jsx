const RandomNumber =() =>{
    const numbers = (Math.random() * 100) + 1

    return(
        <>
        <p>Random Numbers: {Math.floor(numbers)}</p>
        </>
    )
}
const AbsoluteValue = () => {
    const number = -10
    const absValue = Math.abs(number)
    return(
        <>
        <p>Absolute: {absValue}</p>
        </>
    )
}

const SumOfEvenNumbers = () =>{
    const numbers = [1, 2, 3, 4, 5, 6, 7]
    let sum = 0
    for(let i=0; i<numbers.length; i++){
        if(numbers[i] % 2 === 0){
            sum += numbers[i]
        }
    }
    return(
        <>
        <p>Sum: {sum}</p>
        </>
    )
}

const SquareParameter = () =>{
    const side = 5
    const parameterSqaure = 4 * side
    return(
        <>
        <h1>Square Perimeter Calculator</h1>
        <p>Side Length: {side}</p>
        <p>Perimeter: {parameterSqaure}</p>
        </>
    )
}
const CurrencyConverter = () => {
    const usdAmount = 50
    let usCurrency = 74.5
    const inrAmount = usdAmount * usCurrency
    return(
        <>
        <h1>Currency Converter</h1>
        <p>Amount in USD: {usdAmount}</p>
        <p>Exchange Rate: 1 USD = {usCurrency}</p>
        <p>Amount in INR: {inrAmount}</p>
        </>
    )
}
export default function App(){
    return(
        <>
        <RandomNumber />
        <AbsoluteValue />
        <SumOfEvenNumbers /> 
        <SquareParameter />
        <CurrencyConverter />
        </>
    )
}