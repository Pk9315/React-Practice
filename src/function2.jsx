import './App.css'

const ReverseArray = () => {
    const originalArray = [1, 2, 3, 4, 5]

    const reversedArray = (arr) => {
        return arr.reverse().join(" , ")
    }
    return(
        <div>
            <h1>Reversed Array</h1>
            <p>Reverse Array: {reversedArray(originalArray)}</p>
        </div>
    )
}

const CalculateBMI = () => {

    const bmiCalculated = (weight,height) => {
        return (weight/(height*height) )
    }
    return(
        <>
        <h1>Bmi Calculated</h1>
        <p>BMI: {bmiCalculated(70,1.75)}</p>
        </>
    )
}

const GenerateQuote = () =>{
     const quotes = [

      "The only way to do great work is to love what you do. - Steve Jobs",

      "Innovation distinguishes between a leader and a follower. - Steve Jobs",

      "Your time is limited, don't waste it living someone else's life. - Steve Jobs",

      "Stay hungry, stay foolish. - Steve Jobs",

      "The greatest glory in living lies not in never falling, but in rising every time we fall. - Nelson Mandela",

    ];

    const randomQuotes = (quote) => {
        let randomIndex =  Math.floor(Math.random() * quote.length)
        let randomQuote = quote[randomIndex]
        return randomQuote
        
    }
    return(
        <>
        <h2>Random Quote</h2>
        <p>Random Quote: {randomQuotes(quotes)}</p>
        </>
    )
}

const GradeAnalyser = () => {

    const studentScore = (score) => {
      let grade;
      let message
        if(score >= 90){
            grade = "A"
            message =  "Excellent work!"
        }else if(score >= 80 && score <= 89){
            grade = "B"
            message = "Good job!"
        }else if(score >= 70 && score <= 79){
            grade = "C"
            message =  "Not bad, keep it up!"
        }else if(score >= 60 && score <= 69){
            grade = "D"
            message =  "You passed, but aim higher next time."
        }else{
            grade = "F"
            message =  "Sorry, you didn't pass. Keep working hard!"
        }  
        return {grade,message} 
        
    }
       let result = studentScore(85)
    return (
        <>
        <h2>Grade Analyzer</h2>
        <p>Score: 85</p>
        <p>Grade: {result.grade}</p>
        <p>{result.message}</p>

        
        </>
    )
}

const TemperatureFeedback = () =>{

    const temperatureFeedback = (temperature) =>{
        if(temperature < 0){
            return "Brr, it's freezing!"
        }else if(temperature > 0 && temperature <= 10){
            return "It's quite cold, bundle up!"
        }else if(temperature > 10 && temperature <= 20){
            return "The weather is cool and comfortable."
        }else if(temperature > 20 && temperature <=30){
            return "It's a warm day!"
        }else{
            return "It's hot outside, stay cool!"
        }

    }
    return(
        <>
        <h2>Temperature Feedback</h2>
        <p>Current Temperature: 25 degree celsius</p>
        <p>{temperatureFeedback(25)}</p>
        </>
    )
}
export default function Array(){
    return(
        <>
        <ReverseArray />
        <CalculateBMI />
        <GenerateQuote />
        <GradeAnalyser />
        <TemperatureFeedback />
        </>
       
    )
}