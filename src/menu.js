import React from "react";
import { Link, NavLink } from "react-router-dom";

const Menu=()=>{
    return(
        <>
            {/* <Link to='/about'>ABOUT</Link> &nbsp; */}
            <Link to='/contact'>Contact</Link> <br></br>

            {/* <a href="/about">about</a> */}

            {/*<NavLink to='/about' activeClassName='active_class'>about</NavLink> */}

            <NavLink to='/about' ClassName={({isActive})=>
                (isActive ? 'active_class':'inactive_class')
                }>about</NavLink>

                <Link to='user/Pooj/Nagina' >User</Link>
        </>
    )
}
export default Menu;