import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import './CSS/Reminder.css';

const COLORS = [
    { name: 'Red', value: '#e74c3c' },
    { name: 'Orange', value: '#f39c12' },
    { name: 'Yellow', value: '#f1c40f' },
    { name: 'Green', value: '#2ecc71' },
    { name: 'Blue', value: '#3498db' },
    { name: 'Purple', value: '#9b59b6' },
    { name: 'Pink', value: '#fd79a8' },
    { name: 'Gray', value: '#95a5a6' },
];

const STORAGE_KEY = 'reminders';


function todayString() {
    const d = new Date();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
}


function formatDate(dateStr) {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(undefined, {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
}

function Reminder() {
    const [reminders, setReminders] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [editingId, setEditingId] = useState(null); 
    const [deleteTarget, setDeleteTarget] = useState(null); 
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(todayString());
    const [color, setColor] = useState(COLORS[0].value);
    const [error, setError] = useState('');

    
    const layoutRef = useRef(null);
    useLayoutEffect(() => {
        const BOTTOM_GAP = 24;
        const fit = () => {
            const el = layoutRef.current;
            if (!el) return;
            if (window.innerWidth <= 768) {
                el.style.height = ''; 
                return;
            }
            const top = el.getBoundingClientRect().top + window.scrollY;
            el.style.height = `${Math.max(window.innerHeight - top - BOTTOM_GAP, 300)}px`;
        };
        fit();
        window.addEventListener('resize', fit);
        return () => window.removeEventListener('resize', fit);
    }, []);

    
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders));
        } catch {
            // Ignore storage errors
        }
    }, [reminders]);

    const resetForm = () => {
        setEditingId(null);
        setTitle('');
        setDescription('');
        setDate(todayString());
        setColor(COLORS[0].value);
        setError('');
    };

    const startEdit = (reminder) => {
        setEditingId(reminder.id);
        setTitle(reminder.title);
        setDescription(reminder.description);
        setDate(reminder.date);
        setColor(reminder.color);
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError('Please enter a title.');
            return;
        }
        if (!date) {
            setError('Please choose a date.');
            return;
        }

        const data = {
            title: title.trim(),
            description: description.trim(),
            date,
            color,
        };

        if (editingId !== null) {
            setReminders((prev) =>
                prev.map((r) => (r.id === editingId ? { ...r, ...data } : r))
            );
        } else {
            setReminders((prev) => [...prev, { id: Date.now(), ...data }]);
        }

        resetForm();
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        const id = deleteTarget.id;
        setReminders((prev) => prev.filter((r) => r.id !== id));
        
        if (editingId === id) {
            resetForm();
        }
        setDeleteTarget(null);
    };

    
    const sortedReminders = [...reminders].sort((a, b) => a.date.localeCompare(b.date));

    const isEditing = editingId !== null;

    return (
        <Container className="reminderPage">
            <div className="reminderLayout" ref={layoutRef}>
                
                <div className="reminderFormColumn">
                    <div className="reminderFormCard">
                        <h5 className="formTitle">
                            {isEditing ? 'Edit Reminder' : 'Add Reminder'}
                        </h5>

                        <Form className="reminderForm" onSubmit={handleSubmit}>
                            <Form.Group className="mb-3" controlId="reminderTitle">
                                <Form.Label>Title</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Reminder title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                            </Form.Group>

                            
                            <Form.Group className="mb-3 descriptionGroup" controlId="reminderDescription">
                                <Form.Label>Description</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    placeholder="Optional details"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="reminderDate">
                                <Form.Label>Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Flag Color</Form.Label>
                                <div className="colorPicker">
                                    {COLORS.map((c) => (
                                        <button
                                            key={c.value}
                                            type="button"
                                            title={c.name}
                                            aria-label={c.name}
                                            className={`colorSwatch ${color === c.value ? 'selected' : ''}`}
                                            style={{ backgroundColor: c.value }}
                                            onClick={() => setColor(c.value)}
                                        />
                                    ))}
                                </div>
                            </Form.Group>

                            {error && <div className="formError">{error}</div>}

                            <div className="formButtons">
                                <Button type="submit" className="saveButton">
                                    {isEditing ? 'Save Changes' : 'Add Reminder'}
                                </Button>
                                {isEditing && (
                                    <Button variant="light" className="cancelButton" onClick={resetForm}>
                                        Cancel
                                    </Button>
                                )}
                            </div>
                        </Form>
                    </div>
                </div>

                
                <div className="reminderListColumn">
                    <h4 className="reminderHeading">Your Reminders</h4>

                    <div className="reminderList">
                        {sortedReminders.length === 0 ? (
                            <p className="text-muted">No reminders yet. Add one to get started.</p>
                        ) : (
                            sortedReminders.map((r) => (
                                <Card
                                    key={r.id}
                                    className={`reminderItem mb-3 ${editingId === r.id ? 'beingEdited' : ''}`}
                                    style={{ borderLeft: `8px solid ${r.color}` }}
                                >
                                    <Card.Body className="reminderBody">
                                        <div className="reminderContent">
                                            <Card.Title className="reminderTitleText mb-1">
                                                <span
                                                    className="flagDot"
                                                    style={{ backgroundColor: r.color }}
                                                />
                                                {r.title}
                                            </Card.Title>
                                            <Card.Subtitle className="mb-2 text-muted">
                                                {formatDate(r.date)}
                                            </Card.Subtitle>
                                            {r.description && (
                                                <Card.Text className="reminderDescription">
                                                    {r.description}
                                                </Card.Text>
                                            )}
                                        </div>
                                        <div className="reminderActions">
                                            <button
                                                type="button"
                                                className="btn btn-sm editButton"
                                                onClick={() => startEdit(r)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-sm deleteButton"
                                                onClick={() => setDeleteTarget(r)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            ))
                        )}
                    </div>
                </div>
            </div>

            
            <Modal
                show={deleteTarget !== null}
                onHide={() => setDeleteTarget(null)}
                centered
                className="reminderModal"
            >
                <Modal.Header closeButton>
                    <Modal.Title>Delete Reminder</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Are you sure you want to delete{' '}
                    <strong className="wrapText">{deleteTarget?.title}</strong>? This cannot be
                    undone.
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={() => setDeleteTarget(null)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={confirmDelete}>
                        Delete
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
}

export default Reminder;