import './App.css'

const StudentInfo = ({name, course}) => {
    return(
        <div>
            <h1>Student Name: {name}</h1>
            <p>Course: {course}</p>
        </div>
    )
}

const Attendance = ({attendance}) => {
    return <p>{attendance >= 75 ? "Eligible for exam" : "Not Eligible for exam"}</p>
}

const Notification = ({hasNotification}) => {
    return <p>{hasNotification && "You have a new notification"}</p>

}

export default function StudentDashboard(){
    return (
        <>
        <StudentInfo name= "Pritam" course= "BCA"/>
        <Attendance attendance={80} />
        <Attendance attendance={65} />
        <Notification hasNotification={true} />
         <Notification hasNotification={false} />
        </>
    )
}