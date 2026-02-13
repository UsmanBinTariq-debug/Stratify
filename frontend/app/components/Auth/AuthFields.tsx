"use client";

import { useState, useEffect } from "react";
import { SignInSchema, SignUpSchema } from "@/lib/validations";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { registerUserApi, loginUserApi } from "@/lib/userapi";
import { sendOtpApi } from "@/lib/auth";

type FormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type FieldKey = keyof FormValues;

export default function AuthFields({ mode, darkMode }: any) {
  const router = useRouter();

  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showOtpDialog, setShowOtpDialog] = useState(false);

  const borderColorDefault = darkMode
    ? "border-white/20"
    : "border-gray-300/50";
  const bgColor = darkMode ? "bg-black/30" : "bg-white/20";
  const textColor = darkMode ? "text-white" : "text-black";
  const placeholderColor = darkMode
    ? "placeholder:text-white/40"
    : "placeholder:text-black/40";

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const [formValues, setFormValues] = useState<FormValues>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>(
    {}
  );

  // Reset form when mode changes
  useEffect(() => {
    setFormValues({ name: "", email: "", password: "", confirmPassword: "" });
    setErrors({});
    setTouched({});
    setServerError("");
  }, [mode]);

  const handleChange = (field: FieldKey, value: string) => {
    setFormValues({ ...formValues, [field]: value });
    setTouched({ ...touched, [field]: true });

    try {
      if (mode === "login") {
        SignInSchema.parse({
          email: field === "email" ? value : formValues.email,
          password: field === "password" ? value : formValues.password,
        });
      } else {
        if (field === "name" && value.length < 8)
          throw new Error("Username must be at least 8 characters");
        SignUpSchema.parse({ ...formValues, [field]: value });
      }
      setErrors({ ...errors, [field]: "" });
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        const fieldError = err.issues.find((e: any) => e.path[0] === field);
        setErrors({ ...errors, [field]: fieldError ? fieldError.message : "" });
      } else {
        setErrors({ ...errors, [field]: err.message });
      }
    }
  };

  const getInputBorder = (field: FieldKey) => {
    if (!touched[field]) return borderColorDefault;
    return errors[field] ? "border-red-500" : "border-green-500";
  };

  const isValid = (field: FieldKey) => touched[field] && !errors[field];

  const handleSubmit = async () => {
    setServerError("");
    setLoading(true);

    try {
      if (mode === "login") {
        const res = await loginUserApi({
          email: formValues.email,
          password: formValues.password,
        });

        localStorage.setItem("token", res.token);
        router.push("/Dashboard");
      } else {
        // SIGNUP
        if (formValues.password !== formValues.confirmPassword) {
          setServerError("Passwords do not match");
          setLoading(false);
          return;
        }

        const res = await registerUserApi({
          username: formValues.name,
          email: formValues.email,
          password: formValues.password,
        });

        // Send OTP
        await sendOtpApi("TRADER", formValues.email, "OTP Verification");

        // Show success dialog
        setShowOtpDialog(true);

        // Navigate to OTP verification after 2s
        setTimeout(() => {
          setShowOtpDialog(false);
          localStorage.setItem("otpEmail", formValues.email);
          localStorage.setItem("otpRole", "TRADER"); // or "ADMIN"
          router.push("/otpverification");
        }, 2000);
      }
    } catch (err: any) {
      setServerError(err?.message || "User Not Found");
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col gap-4 py-3 relative">
      {/* OTP Success Dialog */}
     

      {/* Server Error */}
      {serverError && (
        <p className="text-red-500 text-sm text-center">{serverError}</p>
      )}

      {/* Username (Signup Only) */}
      {mode === "signup" && (
        <label className="flex flex-col relative">
          <p className={`pb-2 text-base font-medium ${textColor}`}>Username</p>
          <input
            type="text"
            placeholder="Choose a username"
            value={formValues.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`h-12 w-full rounded-lg border ${getInputBorder(
              "name"
            )} ${bgColor} p-3 pr-10 ${textColor} ${placeholderColor}`}
          />
          {isValid("name") && (
            <span className="absolute right-3 top-14 -translate-y-1/2 text-green-500 material-symbols-outlined">
              check_circle
            </span>
          )}
          {errors.name && (
            <p className="text-red-500 text-sm pt-1">{errors.name}</p>
          )}
        </label>
      )}

      {/* Email */}
      <label className="flex flex-col relative">
        <p className={`pb-2 text-base font-medium ${textColor}`}>Email</p>
        <input
          type="email"
          placeholder="Enter your email"
          value={formValues.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className={`h-12 w-full rounded-lg border ${getInputBorder(
            "email"
          )} ${bgColor} p-3 pr-10 ${textColor} ${placeholderColor}`}
        />
        {isValid("email") && (
          <span className="absolute right-3 top-14 -translate-y-1/2 text-green-500 material-symbols-outlined">
            check_circle
          </span>
        )}
        {errors.email && (
          <p className="text-red-500 text-sm pt-1">{errors.email}</p>
        )}
      </label>

      {/* Password */}
      <label className="flex flex-col relative">
        <p className={`pb-2 text-base font-medium ${textColor}`}>Password</p>
        <div className="relative">
          <input
            type={passwordVisible ? "text" : "password"}
            placeholder="Enter your password"
            value={formValues.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className={`h-12 w-full rounded-lg border ${getInputBorder(
              "password"
            )} ${bgColor} p-3 pr-10 ${textColor} ${placeholderColor}`}
          />
          <span
            className="material-symbols-outlined absolute inset-y-0 top-3 right-3 cursor-pointer text-white/40"
            onClick={() => setPasswordVisible(!passwordVisible)}
          >
            {passwordVisible ? "visibility_off" : "visibility"}
          </span>
          {isValid("password") && (
            <span className="absolute right-11 top-8.5 -translate-y-1/2 text-green-500 material-symbols-outlined">
              check_circle
            </span>
          )}
        </div>
        {errors.password && (
          <p className="text-red-500 text-sm pt-1">{errors.password}</p>
        )}
      </label>

      {/* Confirm Password (Signup Only) */}
      {mode === "signup" && (
        <label className="flex flex-col relative">
          <p className={`pb-2 text-base font-medium ${textColor}`}>
            Confirm Password
          </p>
          <div className="relative">
            <input
              type={confirmVisible ? "text" : "password"}
              placeholder="Confirm your password"
              value={formValues.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              className={`h-12 w-full rounded-lg border ${getInputBorder(
                "confirmPassword"
              )} ${bgColor} p-3 pr-10 ${textColor} ${placeholderColor}`}
            />
            <span
              className="material-symbols-outlined absolute inset-y-0 right-3 top-3 cursor-pointer text-white/40"
              onClick={() => setConfirmVisible(!confirmVisible)}
            >
              {confirmVisible ? "visibility_off" : "visibility"}
            </span>
            {isValid("confirmPassword") && (
              <span className="absolute right-11 top-8.5 -translate-y-1/2 text-green-500 material-symbols-outlined">
                check_circle
              </span>
            )}
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm pt-1">
              {errors.confirmPassword}
            </p>
          )}
        </label>
      )}

      {/* Forgot Password (Login Only) */}
      {mode === "login" && (
        <p
          className="cursor-pointer pt-1 text-sm underline text-white/80 hover:text-blue-500"
          onClick={() => router.push("/forgotpassword")}
        >
          Forgot Password?
        </p>
      )}

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="h-12 w-full rounded-lg bg-[#F90606] text-white font-bold mt-4 shadow-lg shadow-primary/30 hover:opacity-50 disabled:opacity-30"
      >
        {loading
          ? "Processing..."
          : mode === "login"
          ? "Log In to Your Account"
          : "Sign Up for Stratify"}
      </button>
    </div>
  );
}
