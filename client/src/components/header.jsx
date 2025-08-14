import { Link } from "react-router-dom"
const Header=()=>{
    return(
        <header>
            <h1 className="text-white text-center ms-4">Event</h1>
            <nav className="d-flex justify-content-end m-4">
                <Link to='/' className="text-white pe-3">event list</Link>
                <Link to='/add' className="text-white ps-3" >add event</Link>
            </nav>
        </header>
    )
}

export default Header