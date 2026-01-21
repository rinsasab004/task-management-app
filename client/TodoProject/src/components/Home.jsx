import React, { useEffect, useState } from 'react';
import { todoList, deleteTodo } from '../api/fetchApi';
import AddTodo from './AddTodo';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import EditTodo from './EditTodo';

function Home() {

    const [todo, setTodo] = useState([]);

    const header = {
        "Authorization": `Token ${sessionStorage.getItem("token")}`, // ✅ FIXED
        "Content-Type": "application/json"
    };

    const fetchTodos = () => {
        todoList(header).then((res) => {
            setTodo(res.data);
        });
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    const handleDelete = (id) => {
        deleteTodo(id, header).then(() => {
            toast.success("Todo deleted");
            setTodo(todo.filter(item => item.id !== id));
        });
    };

    return (
        <div className='d-flex flex-column justify-content-center align-items-center w-100 mt-5'>

            <ToastContainer />

            <div className='w-75 p-3 mt-4'>
                <table className='table table-bordered table-primary text-dark table-hover table-striped text-center'>
                    <thead>
                        <tr>
                            <th><b>ID</b></th>
                            <th><b>TITLE</b></th>
                            <th><b>DESCRIPTION</b></th>
                            <th><b>ADDED DATE</b></th>
                            <th><b>DUE DATE</b></th>
                            <th><b>STATUS</b></th>
                            <th><b>ACTION</b></th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            todo.length > 0 ? (
                                todo.map((res) => (
                                    <tr key={res.id}> 
                                        <td>{res.id}</td>
                                        <td>{res.title}</td>
                                        <td>{res.description}</td>
                                        <td>{res.added_date}</td>
                                        <td>{res.due_date}</td>
                                        <td>
                                            <span className={
                                                res.status === "completed"
                                                    ? "badge bg-success"
                                                    : "badge bg-warning"
                                            }>
                                                {res.status}
                                            </span>
                                        </td>
                                        <td>
                                            <EditTodo id={res.id}/>
                                            <i
                                                className="fa-solid fa-trash fa-xl ms-2"
                                                style={{ color: '#f70202', cursor: 'pointer' }}
                                                onClick={() => handleDelete(res.id)}
                                            ></i>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7">No todos</td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>

            <AddTodo refreshTodos={fetchTodos} />
        </div>
    );
}

export default Home;
