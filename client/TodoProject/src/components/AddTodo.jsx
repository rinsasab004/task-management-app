import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/esm/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { ToastContainer, toast } from 'react-toastify';
import { todoCreate } from '../api/fetchApi';

function AddTodo() {

    const [show, setShow] = useState(false);
    const [todo, setTodo] = useState({
        title: "", description: "", due_date: "",status:"pending" 
    });

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const header = {
        "Authorization": `Token ${sessionStorage.getItem("token")}`,
        'content-type': 'application/json'
    }

    const formSubmit = () => {
        const { title, description, due_date, status } = todo
        if (!title || !description || !due_date || !status) {
            toast("invalid input")
        }
        else {
            todoCreate(header, todo).then((res) => {
                console.log(res.data);
                toast("Todo added successfully!")
                handleClose()
            })

        }
    }

    return (
        <>
            <button className='btn btn-success' onClick={handleShow}>
                + Add Task
            </button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add Task</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <FloatingLabel controlId="title" label="Title" className='mt-2'>
                        <Form.Control type="text" placeholder="title" onChange={(e) => { setTodo({ ...todo, title: e.target.value }) }} />
                    </FloatingLabel>
                    <FloatingLabel controlId="description" label="Description" className='mt-2'>
                        <Form.Control type="text" placeholder="description" onChange={(e) => { setTodo({ ...todo, description: e.target.value }) }} />
                    </FloatingLabel>
                    <FloatingLabel controlId="due date" label="Due Date" className='mt-2'>
                        <Form.Control type="date" placeholder="duedate" onChange={(e) => { setTodo({ ...todo, due_date: e.target.value }) }} />
                    </FloatingLabel>
                    <Form.Select aria-label="Default select example" className='mt-4' onChange={(e) => { setTodo({ ...todo, status: e.target.value }) }}>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                    </Form.Select>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={formSubmit}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default AddTodo;
