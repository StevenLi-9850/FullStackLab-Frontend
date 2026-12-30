import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Dropdown from 'react-bootstrap/Dropdown';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useUserInfo } from './Context/UserInfoContext';
import './Navigation.css';

// Simple person icon, shown in the avatar while the user is a guest
function PersonIcon() {
    return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6z" />
        </svg>
    );
}

function Navigation() {
    const { userName, email, hasAccount, resetUserInfo } = useUserInfo();
    const navigate = useNavigate();
    const initial = (userName.trim()[0] || 'G').toUpperCase();

    const handleSignOut = () => {
        resetUserInfo();
        navigate('/');
    };

    return (
        <Navbar className='bar' variant='dark' expand='md'>
            <Container>
                <Navbar.Brand className='logo' as={Link} to='/'>
                    <span className='logoMark'>F</span>
                    FullStackLab
                </Navbar.Brand>

                <Navbar.Toggle aria-controls='main-nav' />

                <Navbar.Collapse id='main-nav'>
                    <Nav className='me-auto'>
                        {/* NavLink adds an "active" class to the current page's link */}
                        <Nav.Link className='pageTitle' as={NavLink} to='/' end>Home</Nav.Link>
                        <Nav.Link className='pageTitle' as={NavLink} to='/reminder'>Reminder</Nav.Link>
                        <Nav.Link className='pageTitle' href='#Database'>Database</Nav.Link>
                        <Nav.Link className='pageTitle' href='#AIagent'>AI Agent</Nav.Link>
                    </Nav>

                    {/* One account menu instead of separate Guest + Sign Up items */}
                    <Dropdown align='end' className='userMenu'>
                        <Dropdown.Toggle variant='none' className='userToggle' id='user-menu'>
                            <span className='userAvatar'>
                                {hasAccount ? initial : <PersonIcon />}
                            </span>
                            <span className='userLabel'>{userName}</span>
                        </Dropdown.Toggle>

                        <Dropdown.Menu className='userMenuList'>
                            <div className='userMenuHeader'>
                                <div className='userMenuName'>{userName}</div>
                                <div className='userMenuSub'>
                                    {hasAccount ? (email || 'Signed in') : 'Browsing as a guest'}
                                </div>
                            </div>
                            <Dropdown.Divider />

                            <Dropdown.Item as={Link} to='/userProfile'>My Profile</Dropdown.Item>

                            {hasAccount ? (
                                <>
                                    <Dropdown.Divider />
                                    <Dropdown.Item className='menuDanger' onClick={handleSignOut}>
                                        Sign Out
                                    </Dropdown.Item>
                                </>
                            ) : (
                                <>
                                    <Dropdown.Item as={Link} to='/login'>Log In</Dropdown.Item>
                                    <Dropdown.Item as={Link} to='/signup' className='menuAccent'>
                                        Create an account
                                    </Dropdown.Item>
                                </>
                            )}
                        </Dropdown.Menu>
                    </Dropdown>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Navigation;