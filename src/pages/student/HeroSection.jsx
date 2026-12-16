
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        const query = searchQuery.trim();

        if (!query) return;

        navigate(`/?search=${encodeURIComponent(query)}#courses`);
    };

    return (
        <section className="relative bg-linear-to-r from-blue-500 to-indigo-600 dark:from-gray-800 dark:to-gray-900 py-10 sm:py-16 px-4 text-center transition-colors duration-300">
            <div className="max-w-3xl mx-auto">

                <h1 className="text-white text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3">
                    Find the Best Courses for You
                </h1>

                <p className="text-gray-100 dark:text-gray-300 text-xs sm:text-base max-w-2xl mx-auto mb-6">
                    Discover, learn, and upskill with our wide range of courses
                </p>

                <form
                    onSubmit={handleSearch}
                    className="flex items-center w-full max-w-xl mx-auto rounded-full bg-white dark:bg-gray-950 p-1 pl-3 sm:pl-5 shadow-lg border dark:border-gray-800 focus-within:ring-2 focus-within:ring-white/60"
                >
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 shrink-0 mr-2" />

                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search courses..."
                        aria-label="Search courses"
                        className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-gray-900 dark:text-gray-100 outline-none"
                    />

                    <Button
                        type="submit"
                        className="rounded-full h-8 sm:h-10 px-4 sm:px-6 text-xs sm:text-sm shrink-0"
                    >
                        Search
                    </Button>
                </form>

            </div>
        </section>
    );
};

export default HeroSection;
