
"use client";

import { useState } from "react";
import Footer from "@/app/components/Footer";
import CourseCard from "@/app/components/kurs";
import { courses } from "@/app/data/courses";

type CourseStatus = "in-progress" | "completed";

type UserCourse = {
    slug: string;
    status: CourseStatus;
    progress: number;
};

const myCourses: UserCourse[] = [
    {
        slug: "machine-learning",
        status: "in-progress",
        progress: 35,
    },
    {
        slug: "react-typescript",
        status: "completed",
        progress: 100,
    },
];

export default function LibraryPage() {
    const [activeFilter, setActiveFilter] = useState("All");

    const userCourses = myCourses
        .map((userCourse) => ({
            ...userCourse,
            course: courses.find(
                (course) => course.slug === userCourse.slug
            ),
        }))
        .filter((item) => item.course);

    const filteredCourses = userCourses.filter((item) => {
        if (activeFilter === "In progress") {
            return item.status === "in-progress";
        }

        if (activeFilter === "Completed") {
            return item.status === "completed";
        }

        return true;
    });

    return (
        <div className="flex min-h-screen flex-col">

            <section className="flex-1 bg-[#08080f] font-sans text-white">
                <div className="mx-auto max-w-[1120px] px-4 py-10">

                    {/* Header */}
                    <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <h1 className="text-3xl font-bold">
                            My Library
                        </h1>

                        {/* Filters */}
                        <div className="flex h-11 w-fit rounded-xl border border-[#24243a] bg-[#12121e] p-1">
                            {["All", "In progress", "Completed"].map(
                                (filter) => (
                                    <button
                                        key={filter}
                                        onClick={() => setActiveFilter(filter)}
                                        className={`rounded-lg px-4 text-sm font-medium transition-colors ${
                                            activeFilter === filter
                                                ? "bg-[#0d0d17] text-white"
                                                : "text-[#85859b] hover:text-white"
                                        }`}
                                    >
                                        {filter}
                                    </button>
                                )
                            )}
                        </div>
                    </div>

                    {/* Purchased courses */}
                    <section className="mb-10">
                        <h2 className="mb-4 text-xl font-bold">
                            Purchased courses
                        </h2>

                        <div className="flex min-h-[120px] flex-col items-center justify-center rounded-xl border border-[#24243a] bg-[#12121e] px-4 py-7 text-center">
                            <p className="mb-3 text-sm text-[#9999b5]">
                                You haven't purchased any courses yet.
                            </p>

                            <a
                                href="/browsePage"
                                className="text-sm font-medium text-[#00d6c0] transition-colors hover:text-[#5ffff0]"
                            >
                                Browse courses
                            </a>
                        </div>
                    </section>

                    {/* My courses */}
                    <section>
                        <h2 className="mb-4 text-xl font-bold">
                            My courses
                        </h2>

                        {filteredCourses.length > 0 ? (
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[362px_362px]">
                                {filteredCourses.map(
                                    ({ course, status, progress }) => (
                                        <div key={course!.slug}>
                                            <CourseCard
                                                {...course!}
                                            />

                                            {/* Progress */}
                                            <div className="mt-3 px-1">
                                                <div className="mb-2 flex items-center justify-between text-xs">
                                                    <span className="text-[#9999b5]">
                                                        {status === "completed"
                                                            ? "Completed"
                                                            : "Your progress"}
                                                    </span>

                                                    <span className="font-medium text-[#00d6c0]">
                                                        {progress}%
                                                    </span>
                                                </div>

                                                <div className="h-1.5 overflow-hidden rounded-full bg-[#24243a]">
                                                    <div
                                                        className="h-full rounded-full bg-[#00d6c0] transition-all"
                                                        style={{
                                                            width: `${progress}%`,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        ) : (
                            <div className="rounded-xl border border-[#24243a] bg-[#12121e] px-4 py-12 text-center">
                                <p className="text-sm text-[#9999b5]">
                                    No courses found in this category.
                                </p>
                            </div>
                        )}
                    </section>

                </div>
            </section>

            <Footer />
        </div>
    );
}
