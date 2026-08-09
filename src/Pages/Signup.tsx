// import { Link } from "react-router-dom"
import Input from "../Components/ui/Input";
import Button from "../Components/ui/Button";

import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../validation";
import ErrorMessage from "../Components/ui/ErrorMessage";
import api from "../config/axios.config";
import  toast  from "react-hot-toast";
import { useState } from "react";
import { AxiosError } from "axios";
import type { IErrorResponse } from "../interfaces";
import { REGISTER_FORM } from "../data";
import { Link, useNavigate } from "react-router-dom";

interface IProps {}

interface IFormInput {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
}


const Signup = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormInput>({ resolver: yupResolver(registerSchema) });
  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    console.log(data);
    setIsLoading(true);
    try{
      const {status, data: resData} = await api.post("/auth/local/register", {
        
        username: data.username,
        email: data.email,
        password: data.password,
      });
    // console.log(response);
    if(status === 200){
      toast.success("Account created successfully");
      await api.put(
        `/users/${resData.user.id}`,
        {
          firstname: data.firstName,
          lastname: data.lastName,
        },
        {
          headers: { Authorization: `Bearer ${resData.jwt}` },
        }
      );
    setTimeout(() => {
        navigate("/login" );
      } , 1000)
    }
      
    
    } catch (error) {
      const errorObj =error as AxiosError<IErrorResponse>;
      console.log(errorObj.response?.data?.error?.message);
      toast.error(errorObj.response?.data?.error?.message || "An error occurred");
      
    } finally {
      setIsLoading(false);
    }
  };
  console.log(errors);

  // Renders 
  const renderRegForm = REGISTER_FORM.map(({ name, type, placeholder, validation }, idx) => {
  const isHalfWidth = name === "firstName" || name === "lastName";

  return (
    <div key={idx} className={`flex flex-col gap-1 ${isHalfWidth ? "col-span-2 lg:col-span-1 md:col-span-1"  : "col-span-2"}`}>
      <label htmlFor={name} className="text-black text-[18px]">
        {placeholder}
      </label>
      <Input type={type} {...register(name, validation)} placeholder={placeholder} />
      <ErrorMessage msg={errors[name]?.message as string} />
    </div>
  );
});

  return (
    <div className="container flex items-center justify-center">
      <div className="z-1000 bg-white flex flex-col  min-h-fit p-5 rounded-md relative w-xl max-h-500px mt-10">
      <form
        action=""
        onSubmit={handleSubmit(onSubmit)}
        className=" grid grid-cols-2 gap-3 w-full sm:grid-cols-1  space-y-1 text-black"
      >
        <h1 className="text-black col-span-2 text-[25px] mb-3">Sign up to get access</h1>
        {renderRegForm}
        <Button className="mt-5 cursor-pointer col-span-2" type="submit" isLoading={isLoading}>
          Sign Up
        </Button>
      </form>
      <div className="flex flex-row justify-between gap-2 mt-2">
        <span className="text-black text-[18px]">
          have An Account ? 
        </span> 
        <Link to="/login" className="text-blue-500 *:hover:underline *:hover:cursor-pointer *:hover:text-blue-700 text-[18px]">
          Login
        </Link>
      </div>
    </div>
    </div>
  );
};

export default Signup;
