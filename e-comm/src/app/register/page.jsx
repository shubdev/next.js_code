"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-10">
            <Card className="w-full max-w-md border-zinc-800 bg-zinc-950 shadow-2xl">
                <CardContent className="p-8">
                    {/* Heading */}
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl font-bold tracking-tight">
                            Create Account
                        </h1>

                        <p className="mt-2 text-sm text-zinc-400">
                            Start building AI-powered UI components
                        </p>
                    </div>

                    {/* Register Form */}
                    <form className="space-y-5">
                        {/* Full Name */}
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-zinc-200">
                                Full Name
                            </Label>

                            <Input
                                id="name"
                                type="text"
                                placeholder="Enter your full name"
                                className="border-zinc-800 bg-zinc-900 text-white placeholder:text-zinc-500 focus-visible:ring-1 focus-visible:ring-orange-500"
                            />
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-zinc-200">
                                Email
                            </Label>

                            <Input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                className="border-zinc-800 bg-zinc-900 text-white placeholder:text-zinc-500 focus-visible:ring-1 focus-visible:ring-orange-500"
                            />
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-zinc-200">
                                Password
                            </Label>

                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create password"
                                    className="border-zinc-800 bg-zinc-900 pr-10 text-white placeholder:text-zinc-500 focus-visible:ring-1 focus-visible:ring-orange-500"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword" className="text-zinc-200">
                                Confirm Password
                            </Label>

                            <div className="relative">
                                <Input
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm password"
                                    className="border-zinc-800 bg-zinc-900 pr-10 text-white placeholder:text-zinc-500 focus-visible:ring-1 focus-visible:ring-orange-500"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Terms */}
                        <div className="flex items-start gap-2 text-sm text-zinc-400">
                            <input
                                type="checkbox"
                                className="mt-1 h-4 w-4 rounded border-zinc-700 bg-zinc-900 accent-orange-500"
                            />

                            <p>
                                I agree to the{" "}
                                <Link
                                    href="/terms"
                                    className="text-orange-500 hover:text-orange-400"
                                >
                                    Terms & Conditions
                                </Link>{" "}
                                and{" "}
                                <Link
                                    href="/privacy"
                                    className="text-orange-500 hover:text-orange-400"
                                >
                                    Privacy Policy
                                </Link>
                            </p>
                        </div>

                        {/* Register Button */}
                        <Button className="w-full bg-orange-500 text-white hover:bg-orange-600">
                            Create Account
                        </Button>

                        {/* Divider */}
                        <div className="relative py-2">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-zinc-800" />
                            </div>

                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-zinc-950 px-2 text-zinc-500">
                                    Or continue with
                                </span>
                            </div>
                        </div>

                        {/* Google Auth */}
                        <Button
                            type="button"
                            variant="outline"
                            className="w-full border-zinc-800 bg-zinc-900 text-white hover:bg-zinc-800"
                        >
                            Continue with Google
                        </Button>

                        {/* Login Redirect */}
                        <p className="text-center text-sm text-zinc-400">
                            Already have an account?{" "}
                            <Link
                                href="/login"
                                className="font-medium text-orange-500 hover:text-orange-400"
                            >
                                Login
                            </Link>
                        </p>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}