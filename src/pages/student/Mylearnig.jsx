import React, { useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import Course from '../student/Course'; // apne Course.jsx ka exact path lagayein

const enrolledCourses = [1, 2];

const Mylearnig = () => {
    const [isLoading] = useState(false);

    return (
        <div className="max-w-4xl mx-auto my-10 px-4 md:px-0 mt-20">
            <h1 className="font-bold text-2xl mb-6">Mylearnig</h1>

            {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {[1, 2].map((i) => (
                        <div key={i} className="rounded-lg border p-3 space-y-2">
                            <Skeleton className="aspect-video w-full bg-gray-200" />
                            <Skeleton className="h-4 w-3/4 bg-gray-200" />
                            <Skeleton className="h-2 w-full bg-gray-200" />
                        </div>
                    ))}
                </div>
            ) : enrolledCourses.length === 0 ? (
                <p className="text-gray-500">Koi course enrolled nahi hai.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {enrolledCourses.map((course, index) => (
                        <Course key={index} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Mylearnig;