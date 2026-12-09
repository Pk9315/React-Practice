import './App.css'

const Message = ({isLoggedIn}) => {
    return isLoggedIn ? <p>Welcome Back, user!</p> : <p>Please Login</p>
}

const Greeting = ({isMoring}) => {
    return (
        <div>
            {isMoring ? "Good Moring" : "Good Evening"}
        </div>
    )
}

const ShowNotification = ({notification}) => {
    return (
        <div>
            {
                notification && <p>{notification}</p>
            }
        </div>
    )
}

const TicketPricing = ({passengerAge}) => {
    let price = 100
    return(
        <div>
            {
                passengerAge > 60 ? <p>Price: {price - 0.15 * price}</p> : <p>Ticket Price: {price}</p>
            }
        </div>
    )
}

const LoginStatus = ({isLoggedIn}) => {
    return(
        <div>
            {
            isLoggedIn ? "You are successfully logged in!" : "Please login to continue."
        }
        </div>
    )
}

const UnreadMessages = ({messageCount}) =>{
    return(
        <div>
            {
                messageCount && <p>You have {messageCount} unread messages.</p>
            }
        </div>
    )
}

const MovieTicket = ({age}) =>{
    return (
        <div>
            {
                age >= 18 ? "You can watch this movie.": "You cannot watch this movie."
            }
        </div>
    )
}

const UserStatus = ({isOnline}) => {
    return(
        <div>
            {
                isOnline ? "User is Online" : "User is offline"
            }
        </div>
    )
}

const DayOfWeek = ({isWeekend}) => {
    return(
        <div>
            {
                isWeekend ? "Enjoy your weekend!" : "Have a great day!"
            }
        </div>
    )
}

const ShoppingCart = ({itemCount}) => {
    return <p>{itemCount > 0 ? `You have ${itemCount} items in your cart` : `Your cart is empty`}</p>
}

const DiscountOffer = ({isPrimeMember}) => {
    return <p>{isPrimeMember ? "You're eligible for a 20% discount" : "Become a prime member for exclusive discounts"}</p>
}

const ShowError = ({showError}) =>{
    return (
        <div>
            {
                showError && <p>An error occurred. Please try again later</p>
            }
        </div>
    )
}

export default function App(){
    return(
        <main>
            <Message isLoggedIn={true} />
            <Greeting isMoring={true} />
            <ShowNotification notification={"Notification message"} />
            <TicketPricing passengerAge={55} />
            <LoginStatus isLoggedIn={true} />
            <UnreadMessages messageCount={5} />
            <UnreadMessages messageCount={0} />
            <MovieTicket age={20} />
            <UserStatus isOnline={true} />
            <DayOfWeek isWeekend={true} />
            <ShoppingCart itemCount={5} />
            <DiscountOffer isPrimeMember={true} />
            <ShowError showError={true} />
        </main>
    )
}