"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import PasswordInput from "@/components/common/PasswordInput";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import React, { useEffect, useState } from "react";
import { authClient } from "@/lib/authClient";
import type { SignUpFieldErrors, SignUpUser } from "@/features/auth/types/auth";
import VerificationSuccessCard from "./VerificationSuccessCard";

export default function SignUpForm() {
  const [userDetails, setUserDetails] = useState<SignUpUser>({
    name: "",
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<SignUpFieldErrors>({});
  const [isVerificationSent, setIsVerificationSent] = useState<boolean>(false);

  function getFieldError(field: keyof SignUpUser, value: string) {
    const trimmedValue = value.trim();

    if (field === "name") {
      if (!trimmedValue) return "Please enter your name.";
      if (trimmedValue.length < 2) return "Name must be at least 2 characters.";
      if (trimmedValue.length > 80)
        return "Name must be 80 characters or fewer.";
    }

    if (field === "email") {
      if (!trimmedValue) return "Please enter your email address.";
      if (
        trimmedValue.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)
      ) {
        return "Enter a valid email address.";
      }
    }

    if (field === "password") {
      if (!value) return "Please enter a password.";
      if (value.length < 8) return "Password must be at least 8 characters.";
      if (value.length > 128)
        return "Password must be 128 characters or fewer.";
      if (!/[A-Z]/.test(value))
        return "Password must include at least one uppercase letter.";
      if (!/[a-z]/.test(value))
        return "Password must include at least one lowercase letter.";
      if (!/[0-9]/.test(value))
        return "Password must include at least one number.";
    }

    return "";
  }

  function handleUserDetailsChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setUserDetails((prev) => ({ ...prev, [name]: value }));
    if (name in fieldErrors) {
      const field = name as keyof SignUpUser;
      setFieldErrors((prev) => ({
        ...prev,
        [field]: getFieldError(field, value),
      }));
    }
  }

  async function handleSignUp() {
    setError("");
    const nextFieldErrors: SignUpFieldErrors = {
      name: getFieldError("name", userDetails.name),
      email: getFieldError("email", userDetails.email),
      password: getFieldError("password", userDetails.password),
    };
    setFieldErrors(nextFieldErrors);
    if (Object.values(nextFieldErrors).some(Boolean)) return;

    setIsSubmitting(true);
    try {
      const { error } = await authClient.signUp.email({
        name: userDetails.name.trim(),
        email: userDetails.email.trim(),
        password: userDetails.password,
        callbackURL: `${window.location.origin}/app`,
      });
      if (error) {
        setError(error?.message || "Something went wrong. Please try again.");
        return;
      }
      setIsVerificationSent(true);
    } catch (error) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleSignUp() {
    setError("");
    setIsGoogleSubmitting(true);
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/app`,
        errorCallbackURL: `${window.location.origin}/signin`,
      });
    } catch (error) {
      setError("Unable to continue with Google. Please try again.");
    } finally {
      setIsGoogleSubmitting(false);
    }
  }

  useEffect(
    () =>
      setUserDetails({
        name: "",
        email: "",
        password: "",
      }),
    [],
  );

  return (
    <div>
      <Card
        className={`gap-0 rounded-2xl border-border bg-card/95 py-0 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur ${
          isVerificationSent ? "text-center" : ""
        }`}
      >
        {isVerificationSent ? (
          <VerificationSuccessCard email={userDetails.email} />
        ) : (
          <>
            <CardHeader className="gap-1.5 px-6 pb-3 pt-5 sm:px-7 sm:pt-6">
              <CardTitle className="font-heading text-xl font-semibold tracking-tight">
                Create your account
              </CardTitle>
              <CardDescription className="text-[13px] leading-relaxed text-muted-foreground">
                Your clearer, more confident writing starts here.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-6 sm:px-7">
              <Button
                type="button"
                variant="outline"
                className="h-10 w-full rounded-xl border-border bg-secondary text-[13px] text-foreground hover:border-primary/60 hover:bg-muted"
                disabled={isSubmitting || isGoogleSubmitting}
                onClick={handleGoogleSignUp}
              >
                <span className="mr-1 font-semibold text-primary">G</span>
                Continue with Google
              </Button>
              <div className="flex items-center gap-3">
                <Separator className="flex-1 bg-border" />
                <span className="text-[11px] text-muted-foreground">
                  or sign up with email
                </span>
                <Separator className="flex-1 bg-border" />
              </div>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="full-name"
                    className="text-xs text-foreground"
                  >
                    Name
                  </Label>
                  <Input
                    id="full-name"
                    autoComplete="name"
                    placeholder="Your fullname"
                    className="h-10 rounded-xl border-border bg-background px-3.5 text-[13px] placeholder:text-muted-foreground focus-visible:border-primary/70 focus-visible:ring-primary/20"
                    value={userDetails.name}
                    name="name"
                    onChange={handleUserDetailsChange}
                    disabled={isSubmitting || isGoogleSubmitting}
                    maxLength={80}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? "signup-name-error" : undefined
                    }
                  />
                  {fieldErrors.name && (
                    <p
                      id="signup-name-error"
                      className="text-[11px] leading-relaxed text-destructive"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="signup-email"
                    className="text-xs text-foreground"
                  >
                    Email
                  </Label>
                  <Input
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="h-10 rounded-xl border-border bg-background px-3.5 text-[13px] placeholder:text-muted-foreground focus-visible:border-primary/70 focus-visible:ring-primary/20"
                    value={userDetails.email}
                    name="email"
                    onChange={handleUserDetailsChange}
                    disabled={isSubmitting || isGoogleSubmitting}
                    maxLength={254}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? "signup-email-error" : undefined
                    }
                  />
                  {fieldErrors.email && (
                    <p
                      id="signup-email-error"
                      className="text-[11px] leading-relaxed text-destructive"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="signup-password"
                    className="text-xs text-foreground"
                  >
                    Password
                  </Label>
                  <PasswordInput
                    id="signup-password"
                    autoComplete="new-password"
                    placeholder="Create a password"
                    className="h-10 rounded-xl border-border bg-background px-3.5 text-[13px] placeholder:text-muted-foreground focus-visible:border-primary/70 focus-visible:ring-primary/20"
                    value={userDetails.password}
                    name="password"
                    onChange={handleUserDetailsChange}
                    disabled={isSubmitting || isGoogleSubmitting}
                    maxLength={128}
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={
                      fieldErrors.password ? "signup-password-error" : undefined
                    }
                  />
                  {fieldErrors.password && (
                    <p
                      id="signup-password-error"
                      className="text-[11px] leading-relaxed text-destructive"
                    >
                      {fieldErrors.password}
                    </p>
                  )}
                </div>
              </div>
              <Button
                type="button"
                className="h-10 w-full rounded-xl bg-primary text-[13px] font-semibold text-primary-foreground shadow-[0_5px_20px_rgba(167,173,120,0.12)] hover:bg-primary/90"
                disabled={isSubmitting || isGoogleSubmitting}
                onClick={handleSignUp}
              >
                {isSubmitting && <Spinner data-icon="inline-start" />}
                Create account
              </Button>
              {error && (
                <p
                  role="alert"
                  className="text-center text-[12px] leading-relaxed text-destructive"
                >
                  {error}
                </p>
              )}
            </CardContent>
            <CardFooter className="justify-center px-6 pb-5 pt-3 sm:px-7 sm:pb-6">
              <p className="text-[13px] text-muted-foreground">
                Already have an account?{" "}
                <Link
                  href="/signin"
                  className="font-medium text-primary underline-offset-4 hover:text-primary/80 hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </CardFooter>
          </>
        )}
      </Card>
      {!isVerificationSent && (
        <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
          By creating an account, you agree to our{" "}
          <span className="text-muted-foreground">Terms of Service</span> and{" "}
          <span className="text-muted-foreground">Privacy Policy</span>.
        </p>
      )}
    </div>
  );
}
