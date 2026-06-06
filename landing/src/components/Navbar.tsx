import './Navbar.css'
function Navbar(){
    return <div className='nav_bar'>
        <div className='first_end'>
            <div>Logo</div>
            <div>
                <input type="text" placeholder="Search bar"/>
            </div>
        </div>
        <div className='final_end'>
            <a href="#">About us</a>
            <a href="#">Contact</a>
            <a href="#">Signup</a>
            <a href="#">Login</a>
        </div>
    </div>
}

export default Navbar