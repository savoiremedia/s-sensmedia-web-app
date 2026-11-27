"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, HatGlasses, Loader2, Lock } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Sparkle, Star } from "@/app/(website)/_components/Doodles";
import FormField from "@/components/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLogin } from "@/hooks/useAuth";

const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

const inputClassName =
  "h-12 rounded-2xl border-2 border-[#132B3F]/15 bg-white px-4 text-base text-[#132B3F] placeholder:text-[#132B3F]/35 focus-visible:border-[#132B3F]/50 focus-visible:ring-[3px] focus-visible:ring-[#FF8A5C]/30";

export default function LoginForm() {
  const { signIn, loading, error } = useLogin();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: LoginValues) =>
    signIn(values.email, values.password);

  return (
    <div className="relative w-full max-w-md">
      <Sparkle
        aria-hidden="true"
        className="animate-spin absolute -bottom-5 right-6 size-7 text-[#FF8A5C]"
        style={{ animationDuration: "20s" }}
      />

      <div className="absolute -top-3 -left-7">
        <span className="inline-flex -rotate-45 items-center gap-2 rounded-full border-[3px] border-[#062b43] bg-[#FFD84D] px-4 py-1.5 text-[0.6rem] font-black tracking-[0.22em] text-[#132B3F] uppercase shadow-[4px_4px_0_0_#062b43]">
          <HatGlasses aria-hidden="true" />
        </span>
      </div>

      <div className="border-[3px] border-[#132B3F] bg-white p-7 shadow-[10px_10px_0_0_#132B3F] sm:p-9">
        <h1 className="mt-5 text-[clamp(1.6rem,4vw,2rem)] leading-tight font-black tracking-tight text-[#132B3F]">
          Welcome back
        </h1>
        <p className="mt-1.5 text-sm text-[#132B3F]/60">
          Sign in to manage blogs and content.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-7 grid gap-5"
        >
          {error && (
            <p
              role="alert"
              className="rounded-xl border-2 border-[#FF8A5C]/40 bg-[#FF8A5C]/10 px-4 py-3 text-sm font-semibold text-[#132B3F]"
            >
              {error}
            </p>
          )}

          <FormField
            id="admin-email"
            label="Email"
            required
            error={errors.email?.message}
          >
            <Input
              id="admin-email"
              type="email"
              autoComplete="email"
              placeholder="you@s-sensemedia.com"
              aria-invalid={!!errors.email}
              {...register("email")}
              className={inputClassName}
            />
          </FormField>

          <FormField
            id="admin-password"
            label="Password"
            required
            error={errors.password?.message}
          >
            <div className="relative">
              <Input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                aria-invalid={!!errors.password}
                {...register("password")}
                className={`${inputClassName} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1.5 text-[#132B3F]/45 outline-none transition-colors hover:text-[#132B3F] focus-visible:ring-[3px] focus-visible:ring-[#FF8A5C]/40"
              >
                {showPassword ? (
                  <EyeOff aria-hidden="true" className="size-4.5" />
                ) : (
                  <Eye aria-hidden="true" className="size-4.5" />
                )}
              </button>
            </div>
          </FormField>

          <Button
            type="submit"
            disabled={loading}
            className="mt-1 h-12 w-full cursor-pointer bg-[#132B3F] px-8 text-sm font-bold tracking-[0.14em] text-[#FFF4DE] uppercase shadow-lg transition-colors hover:bg-[#FF8A5C] disabled:opacity-70"
          >
            {loading && (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            )}
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  );
}
