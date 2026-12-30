import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import { useUserInfo } from '../../Context/UserInfoContext';
import './CSS/Profile.css';

const FIELDS = [
    { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
    { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
    { key: 'city', label: 'City', type: 'text', placeholder: 'City' },
    { key: 'state', label: 'State', type: 'text', placeholder: 'State' },
    { key: 'country', label: 'Country', type: 'text', placeholder: 'Country' },
];

function Profile() {
    const {
        userName, setUserName,
        email, setEmail,
        city, state, country, setLocation,
        hasAccount, resetUserInfo,
    } = useUserInfo();

    
    const profile = { name: userName, email, city, state, country, hasAccount };
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(profile);
    const [error, setError] = useState('');

    const startEdit = () => {
        setDraft(profile);
        setError('');
        setEditing(true);
    };

    const cancelEdit = () => {
        setEditing(false);
        setError('');
    };

    const handleChange = (key, value) => {
        setDraft((prev) => ({ ...prev, [key]: value }));
    };

    const handleSave = (e) => {
        e.preventDefault();

        const newEmail = draft.email.trim();
        if (newEmail && !/^\S+@\S+\.\S+$/.test(newEmail)) {
            setError('Please enter a valid email address.');
            return;
        }

        setUserName(draft.name.trim() || 'Guest'); // blank name falls back to Guest
        setEmail(newEmail);
        setLocation({
            city: draft.city.trim(),
            state: draft.state.trim(),
            country: draft.country.trim(),
        });
        setEditing(false);
        setError('');
    };

    const initial = (profile.name.trim()[0] || 'G').toUpperCase();

    return (
        <Container className="profilePage">
            <div className="profileCard">
                <div className="profileTop">
                    <div className="profileAvatar">{initial}</div>
                    <div className="profileHeading">
                        <h4 className="profileName">{profile.name}</h4>
                        <div className="profileSubtitle">
                            {[profile.city, profile.state, profile.country]
                                .filter(Boolean)
                                .join(', ')}
                        </div>
                    </div>
                    {!editing && (
                        <div className="profileTopButtons">
                            <button type="button" className="profileBtn primary" onClick={startEdit}>
                                Edit Profile
                            </button>
                            {profile.hasAccount && (
                                <button type="button" className="profileBtn secondary" onClick={resetUserInfo}>
                                    Sign Out
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {!profile.hasAccount && !editing && (
                    <div className="profileNote">
                        You are browsing as a guest. <Link to="/signup">Sign up</Link> to create your
                        account.
                    </div>
                )}

                {editing ? (
                    <Form onSubmit={handleSave} className="profileForm">
                        <div className="profileGrid">
                            {FIELDS.map((f) => (
                                <Form.Group
                                    key={f.key}
                                    controlId={`profile-${f.key}`}
                                    className="profileField"
                                >
                                    <Form.Label>{f.label}</Form.Label>
                                    <Form.Control
                                        type={f.type}
                                        placeholder={f.placeholder}
                                        value={draft[f.key]}
                                        onChange={(e) => handleChange(f.key, e.target.value)}
                                    />
                                </Form.Group>
                            ))}
                        </div>

                        {error && <div className="profileError">{error}</div>}

                        <div className="profileButtons">
                            <button type="submit" className="profileBtn primary">
                                Save Changes
                            </button>
                            <button type="button" className="profileBtn secondary" onClick={cancelEdit}>
                                Cancel
                            </button>
                        </div>
                    </Form>
                ) : (
                    <dl className="profileGrid">
                        {FIELDS.map((f) => (
                            <div key={f.key} className="profileInfo">
                                <dt>{f.label}</dt>
                                <dd className={profile[f.key] ? '' : 'empty'}>
                                    {profile[f.key] || 'Not set'}
                                </dd>
                            </div>
                        ))}
                    </dl>
                )}
            </div>
        </Container>
    );
}

export default Profile;