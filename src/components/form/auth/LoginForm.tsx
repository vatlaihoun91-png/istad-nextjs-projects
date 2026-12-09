"use client";

import { useForm } from "react-hook-form";

interface LoginRequestType{
    username: string,
      phoneNumber: string,
      address: {
        addressLine1: string,
        addressLine2: string,
        road: string,
        linkAddress: string,
      },
      email: string,
      password: string,
      confirmPassword: string,
      profile:string
}
export default function LoginForm() {
  // useform (register handlesubmit formstate)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequestType>({
    defaultValues: {
      username: "ISTAD",
      phoneNumber: "",
      address: {
        addressLine1: "",
        addressLine2: "",
        road: "",
        linkAddress: "",
      },
      email: "mary@gmail.com",
      password: "wHn%CVNsZv68cFT@15",
      confirmPassword: "KS&sw$P8JqdlB",
      profile:
        "https://i.pinimg.com/736x/5d/95/d9/5d95d94f2fd2ca5432f9231c00628da1.jpg",
    },
  });

  // login handle login 
  const onHandleLoginForm = async (e:LoginRequestType) => {
    console.log("==> output from input form",e);

    try{
       const response = await fetch('/api/auth/Login',{
        method : 'POST',
        headers: {
          'Content-type':'application',
        
        },
        body: JSON.stringify(e)
       });

    }catch(error){
       console.log(error);
    }
  

  }
  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-1.5">
        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
          Create an account
        </h3>
        <p className="text-sm text-zinc-500">
          Enter your details below to login your account
        </p>
      </div>

      <form action="" className="space-y-4" onSubmit={handleSubmit(onHandleLoginForm)}>

        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="mary@gmail.com"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"

            // get the input value email
            {...register("email")}
          />
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"

            // get the input value password
            {...register("password")}
          />
        </div>

       
        {/* Submit Button */}
        <button
          type="submit"
          className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50"

            // get the input value confirm password
            {...register("confirmPassword")}
        >
          Login
        </button>
      </form>
    </div>
  );
}