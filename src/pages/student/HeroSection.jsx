import React, { useState } from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"

const HeroSection = () => {
    const [searchQuery, setSearchQuery] = useState("")

    const handleSearch = (e) => {
        e.preventDefault()
        console.log("Search query:", searchQuery.trim())
    }

    return (
        <section className="relative bg-linear-to-r from-blue-500 to-indigo-600 dark:from-gray-800 dark:to-gray-900 py-14 sm:py-20 px-4 text-center transition-colors duration-300">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
                    Find the Best Courses for You
                </h1>

                <p className="text-gray-100 dark:text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8">
                    Discover, learn, and upskill with our wide range of courses
                </p>

                <form
                    onSubmit={handleSearch}
                    className="flex items-center w-full max-w-xl mx-auto rounded-full bg-white dark:bg-gray-950 p-1.5 pl-4 sm:pl-5 shadow-lg border border-transparent dark:border-gray-800 focus-within:ring-2 focus-within:ring-white/60 dark:focus-within:ring-gray-700"
                >
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-gray-500 shrink-0 mr-1" />

                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search courses..."
                        aria-label="Search courses"
                        className="w-full min-w-0 bg-transparent text-sm sm:text-base text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 border-none outline-none focus:outline-none focus-visible:ring-0"
                    />

                    <Button
                        type="submit"
                        className="rounded-full   px-4 sm:px-6 py-2 text-xs sm:text-sm font-medium shrink-0 cursor-pointer"
                    >
                        Search
                    </Button>
                </form>
            </div>
        </section>
    )
}

export default HeroSection