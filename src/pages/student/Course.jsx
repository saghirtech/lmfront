import React from 'react';
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const Course = () => {
    return (
        <Card className="group p-0 overflow-hidden rounded-lg dark:bg-gray-800 bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="relative overflow-hidden">
                <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3Thy8_u7TdA6314Bj9f1JebIbc7P51aJMf2cizZuKZQ&s=10"
                    alt="Next.js Complete Course in Urdu 2026"
                    className="aspect-video w-full object-cover object-center rounded-t-lg transform group-hover:scale-105 transition-transform duration-300"
                />
            </div>

            <CardContent className="p-4 space-y-4">
                <h3 className="hover:underline font-bold text-lg truncate dark:text-white">
                    Next js Complete Course in Urdu 2026
                </h3>

                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                        <Avatar>
                            <AvatarImage
                                src="https://github.com/shadcn.png"
                                alt="Muhammad Saghir"
                            />
                            <AvatarFallback>MS</AvatarFallback>
                            <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                        </Avatar>
                        <span className="text-sm font-medium truncate dark:text-gray-200">
                            Muhammad Saghir
                        </span>
                    </div>

                    <Badge className="bg-green-500 font-bold text-white py-4 px-4 text-xs rounded-full">Advanced</Badge>
                </div>
                <div className='text-lg font-bold'>
                    <span> Rs 5000 </span>
                </div>
            </CardContent>
        </Card>
    );
};

export default Course;