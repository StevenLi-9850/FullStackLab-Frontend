import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import { useUserInfo } from '../../Context/UserInfoContext';
import './CSS/SignUp.css'; 


async function authenticate(email) {
    const local = email.split('@')[0];
    return { name: local.charAt(0).toUpperCase() + local.slice(1), email };
}

function Login() {
    const { setUserName, setEmail, setHasAccount, setLocation } = useUserInfo();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [loginError, setLoginError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (key, value) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: '' }));
        setLoginError('');
    };

    const validate = () => {
        const e = {};
        if (!form.email.trim()) e.email = 'Please enter your email.';
        else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Please enter a valid email address.';
        if (!form.password) e.password = 'Please enter your password.';
        return e;
    };

    const handleSubmit = async (ev) => {
        ev.preventDefault();

        const e = validate();
        setErrors(e);
        if (Object.keys(e).length > 0) return;

        setSubmitting(true);
        setLoginError('');
        try {
            const user = await authenticate(form.email.trim(), form.password);

            setUserName(user.name || 'Guest');
            setEmail(user.email || form.email.trim());
            setHasAccount(true);
            
            if (user.city || user.state || user.country) {
                setLocation({
                    city: user.city || '',
                    state: user.state || '',
                    country: user.country || '',
                });
            }

            navigate('/');
        } catch (err) {
            setLoginError(err.message || 'Could not log in. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const field = (key, label, type, placeholder, autoComplete) => (
        <Form.Group controlId={`login-${key}`} className="signUpField">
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
                <h4 className="signUpTitle">Welcome back</h4>
                <p className="signUpSubtitle">Log in to your account.</p>

                {loginError && <div className="authError">{loginError}</div>}

                <Form onSubmit={handleSubmit} noValidate>
                    {field('email', 'Email', 'email', 'you@example.com', 'email')}
                    {field('password', 'Password', 'password', 'Your password', 'current-password')}

                    <button type="submit" className="signUpBtn" disabled={submitting}>
                        {submitting ? 'Logging in…' : 'Log In'}
                    </button>
                </Form>

                <div className="authSwitch">
                    Don't have an account? <Link to="/signup">Sign up</Link>
                </div>
            </div>
        </Container>
    );
}

export default Login;