import commonApi from "./commonApi";

export const userRegister=(data)=>{
    return commonApi("http://127.0.0.1:8000/user/","POST",data,"")
}

export const userLogin=(data)=>{
    return commonApi("http://127.0.0.1:8000/login","POST",data,"")
}

export const todoList=(header)=>{
    return commonApi("http://127.0.0.1:8000/todo/","GET","",header)
}

export const todoCreate=(header,data)=>{
    return commonApi("http://127.0.0.1:8000/todo/","POST",data,header)
}
export const deleteTodo=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/todo/${id}/`,"DELETE","",header)

}

export const getOneTodo=(id,header)=>{
    return commonApi(`http://127.0.0.1:8000/todo/${id}/`,"GET","",header)
}

export const updateTodo=(id,data,header)=>{
    return commonApi(`http://127.0.0.1:8000/todo/${id}/`,"PUT",data,header)
}