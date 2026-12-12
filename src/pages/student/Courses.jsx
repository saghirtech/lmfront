import React, { useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import Course from './Course'



const courses = [1, 2, 3, 4, 5, 6]


function CourseCardSkeleton() {
    return (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            {/* Course Thumbnail */}
            <Skeleton className="h-44 w-full rounded-none bg-gray-200" />

            <div className="p-5 space-y-4">
                {/* Category / Badge */}
                <Skeleton className="h-4 w-20 bg-gray-200" />

                {/* Course Title */}
                <div className="space-y-2">
                    <Skeleton className="h-5 w-3/4 bg-gray-200" />
                    <Skeleton className="h-4 w-full bg-gray-200" />
                    <Skeleton className="h-4 w-5/6 bg-gray-200" />
                </div>

                {/* Instructor & Price / Button */}
                <div className="pt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-8 w-8 rounded-full bg-gray-200" />
                        <Skeleton className="h-4 w-24 bg-gray-200" />
                    </div>
                    <Skeleton className="h-9 w-24 rounded-md bg-gray-200" />
                </div>
            </div>
        </div>
    );
}

const Courses = () => {
    const [isLoading, setIsLoading] = useState(false);

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto p-6">
                <h2 className="text-2xl font-bold text-center mb-12">Our Courses</h2>
                <div className=' grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
                    {isLoading ?

                        Array.from({ length: 8 }).map((_, index) => (
                            <CourseCardSkeleton key={index} />
                        ))

                        : courses.map((course, idx) => <Course key={idx} />)
                    }
                </div>

            </div>
        </div>
    );
};

export default Courses;