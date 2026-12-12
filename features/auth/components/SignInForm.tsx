"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
import React, { useState, useEffect } from "react";
import { authClient } from "@/lib/authClient";
import type { SignInUser } from "@/features/auth/types/auth";

export default function SignInForm() {
  const [userDetails, setUserDetails] = useState<SignInUser>({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const router = useRouter();

  function handleUserDetailsChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setUserDetails((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSignIn() {
    setError("");
    setIsSubmitting(true);
    try {
      const { error } = await authClient.signIn.email({
        email: userDetails.email,
        password: userDetails.password,
      });
      if (error) {
        setError(error?.message || "Something went wrong. Please try again.");
        return;
      }
      router.push("/app");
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
        email: "",
        password: "",
      }),
    [],
  );

  return (
    <Card className="gap-0 rounded-2xl border-border bg-card/95 py-0 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur">
      <CardHeader className="gap-1.5 px-6 pb-3 pt-5 sm:px-7 sm:pt-6">
        <CardTitle className="font-heading text-xl font-semibold tracking-tight">
          Welcome back
        </CardTitle>
        <CardDescription className="text-[13px] leading-relaxed text-muted-foreground">
          Pick up where your best words left off.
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
            or continue with email
          </span>
          <Separator className="flex-1 bg-border" />
        </div>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="signin-email" className="text-xs text-foreground">
              Email address
            </Label>
            <Input
              id="signin-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="h-10 rounded-xl border-border bg-background px-3.5 text-[13px] placeholder:text-muted-foreground focus-visible:border-primary/70 focus-visible:ring-primary/20"
              value={userDetails.email}
              name="email"
              onChange={handleUserDetailsChange}
              disabled={isSubmitting || isGoogleSubmitting}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <Label
                htmlFor="signin-password"
                className="text-xs text-foreground"
              >
                Password
              </Label>
              <Link href="/forgot-password">
                <span className="cursor-pointer text-[11px] font-medium text-primary hover:text-primary/80">
                  Forgot password?
                </span>
              </Link>
            </div>
            <PasswordInput
              id="signin-password"
              autoComplete="current-password"
              placeholder="Enter your password"
              className="h-10 rounded-xl border-border bg-background px-3.5 text-[13px] placeholder:text-muted-foreground focus-visible:border-primary/70 focus-visible:ring-primary/20"
              value={userDetails.password}
              name="password"
              onChange={handleUserDetailsChange}
              disabled={isSubmitting || isGoogleSubmitting}
            />
          </div>
        </div>

        <Button
          type="button"
          className="h-10 w-full rounded-xl bg-primary text-[13px] font-semibold text-primary-foreground shadow-[0_5px_20px_rgba(167,173,120,0.12)] hover:bg-primary/90"
          disabled={isSubmitting || isGoogleSubmitting}
          onClick={handleSignIn}
        >
          {isSubmitting && <Spinner data-icon="inline-start" />}
          Sign in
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
          New to Lexora?{" "}
          <Link
            href="/signup"
            className="font-medium text-primary underline-offset-4 hover:text-primary/80 hover:underline"
          >
            Create an account
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
