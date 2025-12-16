"use client";
import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { TextField, Button } from "@mui/material";
import Image from "next/image";
import { useToast } from "@/contexts/ToastContext";
import { useRouter } from "next/navigation";
import axios from "axios";

type FormInputs = {
  email: string;
  password?: string;
  confirmPassword?: string;
};

const RegistrationPage = (): React.ReactNode => {
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormInputs>();
  const { showToast } = useToast();
  const router = useRouter();

  const password = watch("password");

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    const { confirmPassword, ...restData } = data;
    setIsLoading(true);
    try {
      const response = await axios.post("/api/auth/register", restData);

      if (response.status === 200) {
        showToast("Sign up successful", "success");
        setTimeout(() => {
          router.push("/login");
        }, 1000);
      } else {
        showToast("Failed to sign up", "error");
      }
    } catch (error) {
      showToast("Failed to sign up", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-[#1e0841] via-[#1e0841] to-[#1e0841] flex">
      <div className="hidden lg:flex lg:w-1/1 relative overflow-hidden items-center justify-center">
        <Image
          src="/images/registrationBg.svg"
          alt="Registration Background"
          fill
          className="object-cover"
          priority
        />

        <div className="relative z-10 text-center p-12 animate-pulse">
          <h1 className="text-white text-6xl font-bold mb-4">
            SIGN UP TO YOUR
          </h1>
          <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 text-6xl font-bold">
            ADVENTURE!
          </h1>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <h2 className="text-white text-5xl font-bold mb-8">SIGN UP</h2>
          <p className="text-gray-400 text-lg mb-4">
            Sign up with email address
          </p>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-[16px]"
          >
            <div className="flex flex-col gap-[16px]">
              <TextField
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                })}
                placeholder="Email"
                variant="outlined"
                fullWidth
                error={!!errors.email}
                helperText={errors.email?.message}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: "transparent",
                    border: "1px solid rgba(255, 255, 255, 0.41)",
                    borderRadius: "12px",
                    color: "white",
                    "& fieldset": {
                      border: "none",
                    },
                    "&:hover": {
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                    },
                    "&.Mui-focused": {
                      border: "1px solid rgba(156, 120, 241, 0.5)",
                    },
                    "& input::placeholder": {
                      color: "rgba(227, 231, 237, 0.8)",
                    },
                  },
                  "& .MuiInputBase-input": {
                    padding: "16px 14px",
                  },
                  "& .MuiFormHelperText-root": {
                    color: "#f87171",
                  },
                }}
              />
              <TextField
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters",
                  },
                })}
                type="password"
                placeholder="Password"
                variant="outlined"
                fullWidth
                error={!!errors.password}
                helperText={errors.password?.message}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: "transparent",
                    border: "1px solid rgba(255, 255, 255, 0.41)",
                    borderRadius: "12px",
                    color: "white",
                    "& fieldset": {
                      border: "none",
                    },
                    "&:hover": {
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                    },
                    "&.Mui-focused": {
                      border: "1px solid rgba(139, 92, 246, 0.5)",
                    },
                    "& input::placeholder": {
                      color: "rgba(227, 231, 237, 0.8)",
                    },
                  },
                  "& .MuiInputBase-input": {
                    padding: "16px 14px",
                  },
                  "& .MuiFormHelperText-root": {
                    color: "#f87171",
                  },
                }}
              />
              <TextField
                {...register("confirmPassword", {
                  validate: (value) =>
                    value === password || "Passwords don't match",
                })}
                type="password"
                placeholder="Confirm Password"
                variant="outlined"
                fullWidth
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: "transparent",
                    border: "1px solid rgba(255, 255, 255, 0.41)",
                    borderRadius: "12px",
                    color: "white",
                    "& fieldset": {
                      border: "none",
                    },
                    "&:hover": {
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                    },
                    "&.Mui-focused": {
                      border: "1px solid rgba(139, 92, 246, 0.5)",
                    },
                    "& input::placeholder": {
                      color: "rgba(227, 231, 237, 0.8)",
                    },
                  },
                  "& .MuiInputBase-input": {
                    padding: "16px 14px",
                  },
                  "& .MuiFormHelperText-root": {
                    color: "#f87171",
                  },
                }}
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 px-6 !text-white rounded-xl bg-gradient-to-r from-purple-500 via-purple-600 to-blue-500 text-white text-lg font-medium hover:from-purple-600 hover:via-purple-700 hover:to-blue-600 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {isLoading ? "Creating account..." : "Sign up"}
            </Button>
          </form>
          <p className="text-center mt-8 text-gray-400">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-purple-400 font-medium hover:text-purple-300 transition-colors"
            >
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPage;
