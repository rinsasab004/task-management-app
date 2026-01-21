import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { ToastContainer, toast } from 'react-toastify';
import { getOneTodo, updateTodo } from '../api/fetchApi';
import 'react-toastify/dist/ReactToastify.css';

function EditTodo({ id }) {

    const [show, setShow] = useState(false);

    const [todo, setTodo] = useState({
        title: "",
        description: "",
        due_date: "",
        status: "pending"
    });

    const header = {
        "Authorization": `Token ${sessionStorage.getItem("token")}`,
        "Content-Type": "application/json"
    };

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    // ✅ Fetch single todo
    useEffect(() => {
        if (show) {
            getOneTodo(id, header).then((res) => {
                setTodo(res.data);
            });
        }
    }, [show, id]);

    const formSubmit = () => {
        const { title, description, due_date, status } = todo;

        if (!title || !description || !due_date || !status) {
            toast.error("Invalid input");
            return;
        }

        updateTodo(id, todo, header).then(() => {
            toast.success("Todo updated successfully!");
            handleClose();
           
        });
    };

    return (
        <>
            <ToastContainer />

            <i
                className="fa-solid fa-pen-to-square fa-xl ms-3"
                style={{ color: '#153bf9', cursor: 'pointer' }}
                onClick={handleShow}
            ></i>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Update Task</Modal.Title>
                </Modal.Header>

                <Modal.Body>

                    <FloatingLabel label="Title" className="mt-3">
                        <Form.Control
                            type="text"
                            value={todo.title}
                            onChange={(e) =>
                                setTodo({ ...todo, title: e.target.value })
                            }
                        />
                    </FloatingLabel>

                    <FloatingLabel label="Description" className="mt-3">
                        <Form.Control
                            type="text"
                            value={todo.description}
                            onChange={(e) =>
                                setTodo({ ...todo, description: e.target.value })
                            }
                        />
                    </FloatingLabel>

                    <FloatingLabel label="Due Date" className="mt-3">
                        <Form.Control
                            type="date"
                            value={todo.due_date}
                            onChange={(e) =>
                                setTodo({ ...todo, due_date: e.target.value })
                            }
                        />
                    </FloatingLabel>

                    {/* ✅ Django choices dropdown */}
                    <Form.Select
                        className='mt-4'
                        value={todo.status}
                        onChange={(e) =>
                            setTodo({ ...todo, status: e.target.value })
                        }
                    >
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

export default EditTodo;
