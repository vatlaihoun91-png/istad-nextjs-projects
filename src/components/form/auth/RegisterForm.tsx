"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

interface RegisterRequestType{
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
export default function RegisterForm() {
  const router = useRouter();
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  // useform (register handlesubmit formstate)
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<RegisterRequestType>({
    defaultValues: {
      username: "",
      phoneNumber: "",
      address: {
        addressLine1: "",
        addressLine2: "",
        road: "",
        linkAddress: "",
      },
      email: "",
      password: "",
      confirmPassword: "",
      profile:
        "https://i.pinimg.com/736x/5d/95/d9/5d95d94f2fd2ca5432f9231c00628da1.jpg",
    },
  });

  const onHandleRegisterForm = async (data: RegisterRequestType) => {
    setSubmissionStatus("submitting");
    setSubmissionError(null);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      const responseData: unknown = await response.json();

      if (!response.ok) {
        let message = "Please check your information and try again.";

        if (typeof responseData === "object" && responseData !== null) {
          if ("error" in responseData && typeof responseData.error === "string") {
            message = responseData.error;
          } else if (
            "message" in responseData &&
            typeof responseData.message === "string"
          ) {
            message = responseData.message;
          } else if (
            "detail" in responseData &&
            typeof responseData.detail === "string"
          ) {
            message = responseData.detail;
          }
        }

        throw new Error(message);
      }

      setSubmissionStatus("success");
      router.push("/login");
    } catch (error) {
      console.error("Registration request failed:", error);
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again.",
      );
      setSubmissionStatus("error");
    }
  }
  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-1.5">
        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
          Create an account
        </h3>
        <p className="text-sm text-zinc-500">
          Enter your details below to register your account
        </p>
      </div>

      <form
        noValidate
        className="space-y-4"
        onSubmit={handleSubmit(onHandleRegisterForm, () => {
          setSubmissionStatus("idle");
          setSubmissionError(null);
        })}
      >

        {/* Username */}
        <div className="space-y-2">
          <label
            htmlFor="username"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Username
          </label>
          <input
            id="username"
            type="text"
            placeholder="johndoe"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"

            // get the input value username
            {...register("username", { required: "Username is required." })}
          />
          {errors.username && (
            <p role="alert" className="text-sm text-red-700">
              {errors.username.message}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div className="space-y-2">
          <label
            htmlFor="phoneNumber"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Phone Number
          </label>
          <input
            id="phoneNumber"
            type="tel"
            placeholder="+855 000-000 0000"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"

            // get the input value phone number 
            {...register("phoneNumber", {
              required: "Phone number is required.",
            })}
          />
          {errors.phoneNumber && (
            <p role="alert" className="text-sm text-red-700">
              {errors.phoneNumber.message}
            </p>
          )}
        </div>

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
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address.",
              },
            })}
          />
          {errors.email && (
            <p role="alert" className="text-sm text-red-700">
              {errors.email.message}
            </p>
          )}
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
            {...register("password", { required: "Password is required." })}
          />
          {errors.password && (
            <p role="alert" className="text-sm text-red-700">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label
            htmlFor="confirmPassword"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
            {...register("confirmPassword", {
              required: "Please confirm your password.",
              validate: (value) =>
                value === getValues("password") || "Passwords do not match.",
            })}
          />
          {errors.confirmPassword && (
            <p role="alert" className="text-sm text-red-700">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {submissionStatus === "success" && (
          <p role="status" className="text-sm text-green-700">
            Registration successful.
          </p>
        )}
        {submissionStatus === "error" && (
          <p role="alert" className="text-sm text-red-700">
            {submissionError}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submissionStatus === "submitting"}
          className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 hover:bg-blue-700"
        >
          {submissionStatus === "submitting" ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}