import { HeaderStyle, Title, List, Nav_Link, Desc, HamList, Div,} from '../../App.styles'
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoMdClose } from 'react-icons/io'
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from "styled-components";
import Button from '../Button';
import { isAuthenticated } from '../../auth/session';



const Header = () => {
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)

    }
    return (
        <>
            <HeaderStyle>
                <div>
                    <Title>
                        <p>Artistic Elegance Gallery</p>   
                     <Div>
                        {!isMenuOpen && <GiHamburgerMenu id='toggle' className="icon" onClick={toggleMenu}/>}
                           {isMenuOpen && <HamList className={`topnav ${isMenuOpen ? "responsive" : ""}`}>
                           <IoMdClose  onClick={toggleMenu} />
                            <a href='#home' id='nan'>Home</a>
                            <a href='#about' id='nan'>About</a>
                            <a href='#gallery' id='nan'>Gallery</a>
                            <Link to='/login' id='nan'>Login</Link>
                           
                            <Nav_Link to='/register' id='nav-link'>Get Started</Nav_Link>
                        </HamList>}
                     </Div>              
                      
                        <List>
                            <a href='#home' id='nan'>Home</a>
                            <a href='#about' id='nan'>About</a>
                            <a href='#gallery' id='nan'>Gallery</a>
                            <Link to='/login' id='nan'>Login</Link>
                            <Nav_Link to='/register' id='nav-link'>Get Started</Nav_Link>
                        </List>
                      
                    </Title>
                </div>
                <Desc>
                    <div>
                        <h1> Bridge the gap <br />
                            between artists <br />
                            and art <br />
                            enthusiast</h1>
                        <p>"Embark on a Visual Odyssey: <br></br>
                            Our Art Gallery, Where Imagination Flourishes, <br></br>
                            Inviting You to Explore the Endless Tapestry of Creativity!" </p>
                        <Button title = "Place an order" onClick={() => navigate(isAuthenticated() ? '/dashboard/main' : '/login')} />
                    </div>
                </Desc>
            </HeaderStyle>
        </>
    )
}

export default Header;