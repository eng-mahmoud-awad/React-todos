import { useEffect, useState } from "react";
import useAuthenticatedQuery from "../hooks/useAuthenticated";
import type { ITodo } from "../interfaces";
import Button from "./ui/Button";
import Input from "./ui/Input";
import Modal from "./ui/Modal";
import TodoSkeleton from "./ui/TodoSkeleton";
import TextArea from "./ui/TextArea";
import api from "../config/axios.config";
import { toast } from "react-hot-toast";
// import { Listbox } from '@headlessui/react'
import './TodoList.css'
import List from "./ui/List";
import { faker } from '@faker-js/faker';
import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { todoSchema } from "../validation";
import Paginator from "./Paginator";
import SizeList from "./ui/SizeList";
// import { data } from "react-router-dom";

// CJS
// const { faker } = require('@faker-js/faker');
// import type { ITodo } from "../interfaces";

interface IUser {
name : string | number
}
// interface ITodoInput {
//     title : string , 
//     description : string
// }
// interface TodoFormValues {
//   title: string;
//   description: string;
// }
    interface TodoFormValues {
  title: string;
  description: string;
}
const TodoList = () => {
//     const sizes = [
//   { id: 1, name: '10', unavailable: false },
//   { id: 2, name: '20', unavailable: false },
//   { id: 3, name: '30', unavailable: false },
//   { id: 4, name: '40', unavailable: true },
//   { id: 5, name: '50', unavailable: false },
// ]
    // * STATES * \\
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);  
    const [ todoToEdit, setTodoToEdit] = useState<ITodo>({
        id : 0,
        title : "",
        documentId : "",
        description : ""
    })
    const [ isUpdating, setIsUpdating] = useState(false);

    const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false);
    const [todoToRemove, setTodoToRemove] = useState<ITodo>({
        id : 0,
        title : "",
        documentId : "",
        description : ""
    })
    const [ isRemoving, setIsRemoving] = useState(false);
    const [isOpenAddModal, setIsOpenAddModal] = useState(false);
    // const [todoToAdd, setTodoToAdd] = useState({
    //     title : "",
    //     description : ""
    // })
    const [ isAdding, setIsAdding] = useState(false);
    const [queryVersion , setQueryVersion] = useState(1) ;
    const [selected, setSelect] = useState<IUser>();
const [selectedSize, setSelectedSize] = useState<{ name: string }>({ name: '10' });
    const count = Number(selected?.name) || 0;
    const pageS = Number(selectedSize.name) || 0;
   
        const [page , setPage] = useState<number>(1)
 // * STATES * \\

 // * LOCAL STORAGRE * \\
    const storageKey = "user";
    const userDataString = localStorage.getItem(storageKey);
    const userData = userDataString ? JSON.parse(userDataString) : null;
    // console.log(userData);
 // * LOCAL STORAGRE * \\


    // * Handlers * \\

const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = useForm<TodoFormValues>({
  defaultValues: {
    title: todoToEdit.title,
    description: todoToEdit.description,
  },
});

useEffect(() => {
  reset({
    title: todoToEdit.title,
    description: todoToEdit.description,
  });
}, [todoToEdit, reset]);
    const onOpenEditModal = (todo: ITodo) => {
    setIsEditModalOpen(true);
    setTodoToEdit(todo);
}
    const onCloseEditModal = () => {
        setTodoToEdit({
            id : 0,
            documentId : "",
            title : "",
            description : ""
        })
    setIsEditModalOpen(false);
}

const onOpenRemoveModal = (todo: ITodo) => {
    setIsRemoveModalOpen(true);
    setTodoToRemove(todo);
}
const onCloseRemoveModal = () => {
    setIsRemoveModalOpen(false);
    setTodoToRemove({
        id : 0,
        title : "",
        documentId : "",
        description : ""
    });
}
const onOpenAddModal = () => {
    setIsOpenAddModal(true);
}
const onCloseAddModal = () => {
    setIsOpenAddModal(false);
    // setTodoToAdd({
    //     title : "",
    //     description : ""
    // });
    reset();
}
const onAddTodo = async (data: TodoFormValues) => {
  setIsAdding(true);
  try {
    const { title, description } = data;
    const { status } = await api.post(
      `/todos`,
      {
        data: { title, description, users_permissions_user: [userData.id] },
      },
      {
        headers: {
          Authorization: `Bearer ${userData.jwt}`,
        },
      }
    );
    if (status === 200 || status === 201) {
      toast.success("Todo added successfully");
      onCloseAddModal();
      setQueryVersion((prev) => prev + 1);
    }
  } catch (error: any) {
    console.error("Error details:", error.response?.data?.error);
    toast.error(error.response?.data?.error?.message || "Error adding todo");
  } finally {
    setIsAdding(false);
  }
};
const onGenertateTodos = async () => {
    // e.preventDefault();
    setIsAdding(true);
    // console.log("Adding todo:", userData);
    // const idd = userData.id ;
    for(let i = 0 ; i < count ; i++) {
        try {
        // const {title , description} = todoToAdd
        const { status } = await api.post(
        `/todos`,
        {
            // why i have error  {"data": null,"error": {"status": 400,"name": "ValidationError","message": "Invalid key user","details": {"key": "user","path": null,"source": "body"}}} ?

          data: { title : faker.word.words(5), description : faker.lorem.paragraph(1) , users_permissions_user : [userData.id]},
        },
        {
          headers: {
            Authorization: `Bearer ${userData.jwt}`,
          },
        }
      );
        if ( status === 200 || status === 201) {
            
            // onCloseAddModal();
            setQueryVersion(prev => prev + 1)
        }
    } catch (error : any ) {
        console.error("Error details:", error.response?.data?.error);
    toast.error(error.response?.data?.error?.message || "Error adding todo");
    } 
    }
    toast.success("TODOs added successfully");
        setIsAdding(false);
}   
const onNext = () => {
    setPage(prev => prev + 1)
}
const onPrev = () => {
    setPage(prev => prev - 1)
}

const onRemoveTodo = async () => {
    
    setIsRemoving(true);
    try {
        const { status } = await api.delete(`/todos/${todoToRemove.documentId}` , 
            {headers : {
                Authorization : `Bearer ${userData.jwt}`
            }}
        );
        if (status === 200 || status === 204) {
            toast.success("Todo removed successfully");
            onCloseRemoveModal();
            setQueryVersion(prev => prev + 1)
        }
    } catch (error) {
        toast.error("Error removing todo:");
    } finally {
        setIsRemoving(false);
    }
}


// const onChangeHandler = (
//     evt: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { value, name } = evt.target;
//     setTodoToEdit({ ...todoToEdit, [name]: value });
//   };
// const onChangeAddHandler = (
//     evt: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { value, name } = evt.target;
//     setTodoToAdd({ ...todoToAdd, [name]: value });
//   };
   

  const onSaveChanges = async () => {
    // console.log("Saving changes for todo:", todoToEdit);
    // e.preventDefault();
    setIsUpdating(true);
    const { title, description } = todoToEdit;
    try { 
        const {status} = await api.put(`/todos/${todoToEdit.documentId}`, {data : { title, description }}, {
            headers: {
                Authorization: `Bearer ${userData.jwt}`,
            }
        });
        // console.log("Changes saved successfully:", response.data);
        if(status === 200) {
            toast.success("Changes saved successfully");
            setQueryVersion(prev => prev + 1)
            onCloseEditModal();
            setTodoToEdit({
                id : 0,
                documentId : "",
                title : "",
                description : ""
            })
        }
    } catch (error) {
        console.error("Error saving changes:", error);
    } finally {
        setIsUpdating(false);
    }
    // console.log("Saving changes for todo:", todoToEdit);
    onCloseEditModal();
  }


    const { data, isLoading } = useAuthenticatedQuery({
        queryKey: [`todos-page-${page}-${pageS}` , `${queryVersion}` ],
        url: `/todos?filters[users_permissions_user][id][$eq]=${userData.id}&pagination[page]=${page}&pagination[pageSize]=${pageS}` , 
        config : {
            headers: {
                Authorization: `Bearer ${userData?.jwt}`,
             }
        }
    });
    // console.log(data)
    const onRemoveAll = async () => {
  setIsRemoving(true);

  try {
   
    const response = await api.get(
      `/todos?filters[users_permissions_user][id][$eq]=${userData?.id}&pagination[pageSize]=1000`,
      {
        headers: {
          Authorization: `Bearer ${userData?.jwt}`,
        },
      }
    );

    const allUserTodos: ITodo[] = response.data?.data || [];

    if (allUserTodos.length === 0) {
      toast.error("No todos to remove");
      return;
    }

    // 2. مسح جميع العناصر الجاهزة
    await Promise.all(
      allUserTodos.map((todo: ITodo) =>
        api.delete(`/todos/${todo.documentId}`, {
          headers: {
            Authorization: `Bearer ${userData?.jwt}`,
          },
        })
      )
    );

    toast.success("All your todos were removed successfully");
    setPage(1); 
    setQueryVersion((prev) => prev + 1); 
  } catch (error) {
    console.error("Error removing all todos:", error);
    toast.error("Failed to remove all todos");
  } finally {
    setIsRemoving(false);
  }
};


// console.log(selectedSize)

    // console.log(data);
     if (isLoading) {
  return (
    <div className="space-y-3 p-4 bg-white/95 rounded-md min-w-2xl">
      {Array.from({ length: 3 }).map((_, idx) => (
        <TodoSkeleton key={idx} />
      ))}
    </div>
  );
}
 // * Handlers * \\
//  console.log(selected)
    return (
       
        // <div className="todo-list relative z-1000 min-w-screen min-h-screen overflow-y-scroll  bg-white/95 p-4  ">
            <div className="container mt-20 max-w-175 ">
                <div className="mb-10 flex items-center flex-col">
                    <div className="flex items-center flex-col justify-between mb-3">
                <h2 className=" text-[#050810]">My Todos</h2>
                
            </div>
            <div className="flex space-x-1.5 flex-row justify-center items-center">
                <Button
                    variant="default"
                    size="default"
                    className="cursor-pointer p-2 text-[20px] font-semibold"
                    type="button"
                    onClick={onOpenAddModal}
                >
                    Add Todo
                </Button>
                <Button
                    variant="default"
                    size="default"
                    className="cursor-pointer p-2 text-[20px] font-semibold"
                    type="button"
                    onClick={onGenertateTodos}
                    isLoading={isAdding}
                >
                    Generate TODOs
                </Button>
                <div className="relative flex justify-between">
                    <List  setSelect={setSelect}/>
                </div>
                <Button
                    variant="danger"
                    size="default"
                    className="cursor-pointer p-2 text-[20px] font-semibold"
                    type="button"
                    onClick={onRemoveAll}
                    isLoading={isRemoving}
                    // isLoading={isAdding}
                >
                    Remove All
                </Button>
            </div>
                </div>
            {data?.data?.length ? (
  data.data.map((todo: ITodo, idx: number) => {
    return (
      <div
        key={todo.id}
        className="flex flex-col sm:flex-row items-start sm:items-center text-[#050810] font-extrabold text-[20px] mb-1.5 justify-between hover:bg-gray-300 duration-300 p-3 rounded-md even:bg-gray-300 gap-3"
      >
        <div className="flex flex-col min-w-0 flex-1">
          <p className="w-full font-semibold wrap-break-words">
            {`${idx + 1} - ${todo.title}`}
          </p>
          {todo.description ? (
            <p className="w-full font-medium text-sm text-[#393939] wrap-break-words">
              {todo.description}
            </p>
          ) : null}
        </div>
        <div className="flex items-center justify-end space-x-3 shrink-0 w-full sm:w-auto">
          <Button
            variant={"default"}
            size={"sm"}
            type="button"
            className="cursor-pointer"
            onClick={() => onOpenEditModal(todo)}
          >
            Edit
          </Button>
          <Button
            variant={"danger"}
            size={"sm"}
            type="button"
            className="cursor-pointer"
            onClick={() => onOpenRemoveModal(todo)}
          >
            Remove
          </Button>
        </div>
      </div>
    );
  })
) : (
  <h2 className="text-red-500">No todos found</h2>
)}
        

            
        <Modal isOpen={isEditModalOpen}  closeModal={onCloseEditModal} title="Edit Todo" description="Edit your todo below">
                <form onSubmit={handleSubmit(onSaveChanges)}>
  <Input
    type="text"
    placeholder="Enter todo title"
    {...register("title", { required: "title is required" , minLength : {value : 10 , message : "Length must be at least 10 chars"} })}
  />
  {errors.title && (
    <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
  )}

  <TextArea
    placeholder="Enter todo description"
    className="mt-3"
        {...register("description", { required: "description is required" , minLength : {value : 15 , message : "Length must be at least 10 chars"} })}

  />
   {errors.description && (
    <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
  )}


  <div className="flex items-center justify-end">
    <Button
      variant="default"
      type="submit"
      size="sm"
      className="mt-3 cursor-pointer"
      isLoading={isUpdating}
    >
      Save Changes
    </Button>
    <Button
      variant="cancel"
      type="button"
      size="sm"
      className="mt-3 cursor-pointer ml-2"
      onClick={onCloseEditModal}
    >
      Cancel
    </Button>
  </div>
</form>
            </Modal>
            <Modal isOpen={isRemoveModalOpen} closeModal={onCloseRemoveModal} title="Remove Todo" description="Are you sure you want to remove this todo?">
                
            <div className="flex items-center justify-start">
                <Button variant="danger" size="sm" className="mt-3 cursor-pointer" onClick={onRemoveTodo} isLoading={isRemoving} >
                    Remove
                </Button>
                <Button variant="cancel" type="button" size="sm" className="mt-3 cursor-pointer ml-2" onClick={onCloseRemoveModal}>
                    Cancel
                </Button>
            </div>
            
            </Modal>
            <Modal isOpen={isOpenAddModal}  closeModal={onCloseAddModal} title="Add Todo" description="Add your new todo below">
                <form onSubmit={handleSubmit(onAddTodo)}>
  <Input
    type="text"
    placeholder="Enter todo title"
    {...register("title", { required: "title is required" , minLength : {value : 10 , message : "Title must be at least 10 chars"} })}
  />
  {errors.title && (
    <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
  )}

  <TextArea
    placeholder="Enter todo description"
    className="mt-3"
        {...register("description", { required: "title is required" , minLength : {value : 15 , message : "Description must be at least 15 chars"} })}

  />
{errors.description && (
    <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
  )}
  <div className="flex items-center justify-end">
    <Button
      type="submit"
      variant="default"
      size="sm"
      className="mt-3 cursor-pointer"
      isLoading={isAdding}
    >
      Add Todo
    </Button>
    <Button
      type="button"
      variant="cancel"
      size="sm"
      className="mt-3 cursor-pointer ml-2"
      onClick={onCloseAddModal}
    >
      Cancel
    </Button>
  </div>
</form>
            </Modal>
      <div className="flex justify-between items-center">
        <Paginator page={page} pageCount={data.meta.pagination.pageCount} isLoading={isLoading} onClickNext={onNext} onClickPrev={onPrev} total={data.meta.pagination.total} />
                    <SizeList
  value={selectedSize}
  onChange={(size) => {
    setSelectedSize(size);
    setPage(1); // مهم عشان لو انت في صفحة 5 مثلاً وغيرت الـ pageSize، ترجع لصفحة 1
  }}
/>
      </div>

            </div>
        // </div>
            
    )
} 

export default TodoList