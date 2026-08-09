import { Link, Navigate, useNavigate } from "react-router-dom"
import Input from "../Components/ui/Input"
import Button from "../Components/ui/Button"
import { LOGIN_FORM } from "../data";
import ErrorMessage from "../Components/ui/ErrorMessage";
import { loginSchema } from "../validation";
import { yupResolver } from "@hookform/resolvers/yup/src/index.js";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useState } from "react";
import toast from "react-hot-toast";
import type { AxiosError } from "axios";
import type { IErrorResponse } from "../interfaces";
import api from "../config/axios.config";

interface IProps {

}
interface IFormInput {

  identifier: string;
  password: string;
}
const Login = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm<IFormInput>({ resolver: yupResolver(loginSchema) });

  // Renders
    const renderLoginForm = LOGIN_FORM.map(({ name, type, placeholder, validation }, idx) => {
  

  return (
    <div key={idx} >
      <label htmlFor={name} className="text-black text-[18px]">
        {placeholder}
      </label>
      <Input type={type} {...register(name, validation)} placeholder={placeholder} />
      <ErrorMessage msg={errors[name]?.message as string} />
    </div>
  );
});


const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    // console.log(data);
    setIsLoading(true);
    try{
      const {status , data : resData} = await api.post("/auth/local", {
      identifier: data.identifier,
      password: data.password,
      
    });
    console.log(resData);
    if(status === 200){
      toast.success("Logged in successfully");
      setTimeout(() => {
    window.location.href = "/todos";
  }, 1000);
       localStorage.setItem("user", JSON.stringify({
    ...resData.user,
    jwt: resData.jwt,
  }));
    }

      // localStorage.setItem("token" , resData.jwt);
      
    
    } catch (error) {
      const errorObj =error as AxiosError<IErrorResponse>;
      console.log(errorObj.response?.data?.error?.message);
      toast.error(errorObj.response?.data?.error?.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="container flex justify-center items-center">
      <div className="z-1000 bg-white flex flex-col  min-h-fit p-5 rounded-md w-xl">
      <form action="" className="flex flex-col gap-3 w-full space-y-2 text-black" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-black text-[25px] mb-3">Login to get access</h1>
        {renderLoginForm}
        <Button className="mt-5 cursor-pointer" type="submit" isLoading={isLoading}>
          Login
        </Button>
      </form>
      <div className="flex flex-row justify-between gap-2 mt-2">
        <span className="text-black text-[18px]">
          Don't have An Account ? 
        </span> 
        <Link to="/signup" className="text-blue-500 *:hover:underline *:hover:cursor-pointer *:hover:text-blue-700 text-[18px]">
          Sign up
        </Link>
      </div>
    </div>
    </div>
  )
}

export default Login