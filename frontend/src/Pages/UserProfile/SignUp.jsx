import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import { useUserInfo } from '../../Context/UserInfoContext';
import './CSS/SignUp.css';

const EMPTY_FORM = { name: '', email: '', password: '', confirm: '' };

function SignUp() {
    const { setUserName, setEmail, setHasAccount } = useUserInfo();
    const navigate = useNavigate();
    const [form, setForm] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState({});

    const handleChange = (key, value) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: '' }));
    };

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Please enter your name.';
        if (!form.email.trim()) e.email = 'Please enter your email.';
        else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Please enter a valid email address.';
        if (form.password.length < 8) e.password = 'Password must be at least 8 characters.';
        if (form.confirm !== form.password) e.confirm = 'Passwords do not match.';
        return e;
    };

    const handleSubmit = (ev) => {
        ev.preventDefault();

        const e = validate();
        setErrors(e);
        if (Object.keys(e).length > 0) return;

        
        setUserName(form.name.trim());
        setEmail(form.email.trim());
        setHasAccount(true);

        navigate('/userProfile');
    };

    const field = (key, label, type, placeholder, autoComplete) => (
        <Form.Group controlId={`signup-${key}`} className="signUpField">
            <Form.Label>{label}</Form.Label>
            <Form.Control
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                value={form[key]}
                isInvalid={!!errors[key]}
                onChange={(ev) => handleChange(key, ev.target.value)}
            />
            <Form.Control.Feedback type="invalid">{errors[key]}</Form.Control.Feedback>
        </Form.Group>
    );

    return (
        <Container className="signUpPage">
            <div className="signUpCard">
                <h4 className="signUpTitle">Create your account</h4>
                <p className="signUpSubtitle">
                    Sign up to replace the Guest profile with your own details.
                </p>

                <Form onSubmit={handleSubmit} noValidate>
                    {field('name', 'Name', 'text', 'Your name', 'name')}
                    {field('email', 'Email', 'email', 'you@example.com', 'email')}
                    {field('password', 'Password', 'password', 'At least 8 characters', 'new-password')}
                    {field('confirm', 'Confirm Password', 'password', 'Re-enter your password', 'new-password')}

                    <button type="submit" className="signUpBtn">
                        Sign Up
                    </button>
                </Form>

                <div className="authSwitch">
                    Already have an account? <Link to="/login">Log in</Link>
                </div>
            </div>
        </Container>
    );
}

export default SignUp;