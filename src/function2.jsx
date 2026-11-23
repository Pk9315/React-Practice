import './App.css'

const ReverseArray = () => {
    const array = () =>{
        const originalArray = [1, 2, 3, 4, 5]
       return `Reverse Array: ${originalArray.reverse().join(",")}`
    }
    return(
        <div>
            <h1>Reverse The Array </h1>
            <p>{array()}</p>
        </div>
    )
}

const CalculateBMI = () => {
    const calculate = (weight,height) => {
        return weight / (height*height) 
    }
    return(
        <div>
            <h1>Calculate BMI</h1>
            <p>Calculate Bmi: {calculate(70,1.75)}</p>
        </div>
    )
}

const GenerateQuote = () =>{
    const qoute = () => {
         const quotes = [

      "The only way to do great work is to love what you do. - Steve Jobs",

      "Innovation distinguishes between a leader and a follower. - Steve Jobs",

      "Your time is limited, don't waste it living someone else's life. - Steve Jobs",

      "Stay hungry, stay foolish. - Steve Jobs",

      "The greatest glory in living lies not in never falling, but in rising every time we fall. - Nelson Mandela",

    ];
    let randomIndex =  Math.floor(Math.random() * quotes.length)
    return quotes[randomIndex]
    }
    return(
        <div>
            <h1>Random Qoute</h1>
            {qoute()}
        </div>
    )
}

const GradeAnalyser = () =>{
    const studentScore = (score) =>{
        let grade;
        if(score >= 90 && score <= 100){
            grade = "A"
            return `${grade} Excellent work!`
        }else if(score >= 80 && score <= 89){
            grade = "B"
            return `${grade} Good job!`
        }else if(score >= 70 && score <= 79){
            grade = "C"
            return `${grade} Not bad, keep it up!`
        }else if(score >= 60 && score <= 69){
            grade = "D"
            return `${grade} You passed, but aim higher next time.`
        }else{
            grade = "F"
            return `${grade} Sorry, you didn't pass. Keep working hard!`
        }
        
       
    }
    return(
        <div>
            <h1>Grade Analyzer</h1>
            {studentScore(85)}
        </div>
    )
    
}

const TemperatureFeedback = () => {
    const temperature = (parameter) => {
        if(parameter < 0){
            return "Brr, it's freezing!"
        }else if(parameter > 0 && parameter <= 10){
            return "It's quite cold, bundle up!"
        }else if(parameter > 10 && parameter <= 20){
            return "The weather is cool and comfortable."
        }else if(parameter > 20 && parameter <= 30){
            return "It's a warm day!"
        }else{
            return "It's hot outside, stay cool!"
        }

    } 
    return (
        <div>
           <h1>Temperature Feedback</h1> 
           <p>Current Temperature: 25</p>
           {temperature(25)}
        </div>
        
    )
}

export default function Array(){
    return(
        <main>
            <ReverseArray />
            <CalculateBMI />
            <GenerateQuote/>
            <GradeAnalyser/>
            <TemperatureFeedback />
        </main>
    )
}