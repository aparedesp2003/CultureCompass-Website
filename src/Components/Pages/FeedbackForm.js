import React from 'react';
import Form from 'react-bootstrap/Form';
import './LoginStyles.css';

function FeedbackForm() {
    return (
        <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                <Form.Label>First Name</Form.Label>
                <Form.Control type="text" placeholder="John" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
                <Form.Label>Last Name</Form.Label>
                <Form.Control type="text" placeholder="Doe" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="name@example.com" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                <Form.Label>Feedback Comment</Form.Label>
                <Form.Control as="textarea" rows={3} placeholder='Enter your feedback here' />
            </Form.Group>
        </Form>
    );
}

export default FeedbackForm;