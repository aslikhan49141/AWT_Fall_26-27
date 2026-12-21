
"use client";

import { useState } from "react";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";
import { validate } from "./validate";
import type { FormData } from "./validate";

function TransportPage() {

    const [form, setForm] = useState<FormData>({
        fullName: "",
        studentId: "",
        email: "",
        mobile: "",
        route: "",
        pickupSlot: "",
        months: "",
        password: "",
        confirmPassword: "",
        terms: false
    });

    const [touched, setTouched] = useState({
        fullName: false,
        studentId: false,
        email: false,
        mobile: false,
        route: false,
        pickupSlot: false,
        months: false,
        password: false,
        confirmPassword: false,
        terms: false
    });

    const [success, setSuccess] = useState(false);

    const errors = validate(form);
    const errorCount = Object.keys(errors).length;

    // Handle Input Change
    function handleChange(name: keyof FormData, value: string | boolean) {

        if (name === "terms") {
            setForm({ ...form, terms: value as boolean });
        } else {
            setForm({ ...form, [name]: value as string });
        }
    }

    // Handle Field Blur
    function handleBlur(name: keyof FormData) {
        setTouched({ ...touched, [name]: true });
    }

    // Handle Form Submit
    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {

        e.preventDefault();

        setTouched({
            fullName: true,
            studentId: true,
            email: true,
            mobile: true,
            route: true,
            pickupSlot: true,
            months: true,
            password: true,
            confirmPassword: true,
            terms: true
        });

        const found = validate(form);

        if (Object.keys(found).length > 0) {
            setSuccess(false);
            return;
        }

        setSuccess(true);
    }

    // Reset Form
    function handleReset() {

        setForm({
            fullName: "",
            studentId: "",
            email: "",
            mobile: "",
            route: "",
            pickupSlot: "",
            months: "",
            password: "",
            confirmPassword: "",
            terms: false
        });

        setTouched({
            fullName: false,
            studentId: false,
            email: false,
            mobile: false,
            route: false,
            pickupSlot: false,
            months: false,
            password: false,
            confirmPassword: false,
            terms: false
        });

        setSuccess(false);
    }

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">

            {success ? (

                <PassCard
                    fullName={form.fullName}
                    studentId={form.studentId}
                    route={form.route}
                    pickupSlot={form.pickupSlot}
                    months={form.months}
                    onReset={handleReset}
                />

            ) : (

                <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-6 md:p-8">

                    <h1 className="text-3xl font-bold text-center text-blue-900 mb-2">
                        AIUB Transport Pass
                    </h1>

                    <p className="text-center text-gray-900 mb-8">
                        Apply for your university transport pass
                    </p>

                    <form onSubmit={handleSubmit}>

                        {/* Full Name */}
                        <FormField
                            label="Full Name"
                            name="fullName"
                            value={form.fullName}
                            placeholder="Enter your full name"
                            error={errors.fullName}
                            touched={touched.fullName}
                            onChange={(value) => handleChange("fullName", value)}
                            onBlur={() => handleBlur("fullName")}
                        />

                        {/* Student ID */}
                        <FormField
                            label="Student ID"
                            name="studentId"
                            value={form.studentId}
                            placeholder="23-51234-1"
                            error={errors.studentId}
                            touched={touched.studentId}
                            onChange={(value) => handleChange("studentId", value)}
                            onBlur={() => handleBlur("studentId")}
                        />

                        {/* Email */}
                        <FormField
                            label="AIUB Email"
                            name="email"
                            type="email"
                            value={form.email}
                            placeholder="example@student.aiub.edu"
                            error={errors.email}
                            touched={touched.email}
                            onChange={(value) => handleChange("email", value)}
                            onBlur={() => handleBlur("email")}
                        />

                        {/* Mobile */}
                        <FormField
                            label="Mobile Number"
                            name="mobile"
                            value={form.mobile}
                            placeholder="01XXXXXXXXX"
                            error={errors.mobile}
                            touched={touched.mobile}
                            onChange={(value) => handleChange("mobile", value)}
                            onBlur={() => handleBlur("mobile")}
                        />

                        {/* Route Selection */}
                        <div className="mb-4">

                            <label className="block mb-1 font-semibold text-gray-900">
                                Select Route
                            </label>

                            <select
                                value={form.route}
                                onChange={(e) => handleChange("route", e.target.value)}
                                onBlur={() => handleBlur("route")}
                                className="w-full border border-gray-400 rounded-lg p-2 text-gray-900"
                            >
                                <option value="">Choose a route</option>
                                <option value="Uttara">Uttara</option>
                                <option value="Mirpur">Mirpur</option>
                                <option value="Dhanmondi">Dhanmondi</option>
                                <option value="Banasree">Banasree</option>
                                <option value="Mohammadpur">Mohammadpur</option>
                            </select>

                            {touched.route && errors.route && (
                                <p className="text-red-700 text-sm mt-1">
                                    {errors.route}
                                </p>
                            )}

                        </div>

                        {/* Pickup Slot */}
                        <div className="mb-4">

                            <label className="block mb-1 font-semibold text-gray-900">
                                Pickup Slot
                            </label>

                            <select
                                value={form.pickupSlot}
                                onChange={(e) => handleChange("pickupSlot", e.target.value)}
                                onBlur={() => handleBlur("pickupSlot")}
                                className="w-full border border-gray-400 rounded-lg p-2 text-gray-900"
                            >
                                <option value="">Choose pickup time</option>
                                <option value="7:00 AM">7:00 AM</option>
                                <option value="8:30 AM">8:30 AM</option>
                                <option value="10:00 AM">10:00 AM</option>
                            </select>

                            {touched.pickupSlot && errors.pickupSlot && (
                                <p className="text-red-700 text-sm mt-1">
                                    {errors.pickupSlot}
                                </p>
                            )}

                        </div>

                        {/* Months */}
                        <FormField
                            label="Duration (Months)"
                            name="months"
                            type="number"
                            value={form.months}
                            placeholder="Enter 1 to 6 months"
                            error={errors.months}
                            touched={touched.months}
                            onChange={(value) => handleChange("months", value)}
                            onBlur={() => handleBlur("months")}
                        />

                        {/* Password */}
                        <FormField
                            label="Password"
                            name="password"
                            type="password"
                            value={form.password}
                            placeholder="Enter password"
                            error={errors.password}
                            touched={touched.password}
                            onChange={(value) => handleChange("password", value)}
                            onBlur={() => handleBlur("password")}
                        />

                        <StrengthMeter password={form.password} />

                        {/* Confirm Password */}
                        <FormField
                            label="Confirm Password"
                            name="confirmPassword"
                            type="password"
                            value={form.confirmPassword}
                            placeholder="Confirm your password"
                            error={errors.confirmPassword}
                            touched={touched.confirmPassword}
                            onChange={(value) => handleChange("confirmPassword", value)}
                            onBlur={() => handleBlur("confirmPassword")}
                        />

                        {/* Terms and Conditions */}
                        <div className="mb-4">

                            <label className="flex items-center gap-2 text-gray-900 font-medium">
                                <input
                                    type="checkbox"
                                    checked={form.terms}
                                    onChange={(e) => handleChange("terms", e.target.checked)}
                                    onBlur={() => handleBlur("terms")}
                                />

                                <span>
                                    I accept the Terms and Conditions
                                </span>
                            </label>

                            {touched.terms && errors.terms && (
                                <p className="text-red-700 text-sm mt-1">
                                    {errors.terms}
                                </p>
                            )}

                        </div>

                        {/* Error Count */}
                        {errorCount > 0 && (
                            <p className="text-red-700 text-sm font-semibold mb-4">
                                Fields needing attention: {errorCount}
                            </p>
                        )}

                        {/* Apply Button */}
                        <button
                            type="submit"
                            disabled={errorCount > 0}
                            className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-900 disabled:bg-gray-500 disabled:cursor-not-allowed"
                        >
                            Apply for Transport Pass
                        </button>

                    </form>

                </div>

            )}

        </div>
    );
}

export default TransportPage;
