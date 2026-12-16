
import React from "react";
import { useNavigate } from "react-router-dom";
import {
    Avatar,
    AvatarFallback,
    AvatarImage
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

const Course = ({ course }) => {
    const navigate = useNavigate();

    if (!course) return null;

    const {
        _id,
        title,
        subtitle,
        thumbnail,
        creator,
        level,
        price
    } = course;

    return (
        <Card className="group overflow-hidden rounded-lg border bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300">

            {/* Thumbnail */}
            <div className="relative overflow-hidden">
                <img
                    src={thumbnail || "https://placehold.co/600x400?text=Course"}
                    alt={title || "Course"}
                    className="w-full h-28 sm:h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                <Badge className="absolute top-1.5 left-1.5 text-[9px] px-1.5 py-0 bg-green-600">
                    {level || "Beginner"}
                </Badge>
            </div>

            <CardContent className="p-2 space-y-2">

                {/* Title */}
                <h3 className="font-semibold text-xs sm:text-sm truncate dark:text-white">
                    {title || "Untitled Course"}
                </h3>

                {/* Subtitle */}
                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 line-clamp-2 min-h-7">
                    {subtitle || "Learn new skills with this course."}
                </p>

                {/* Instructor */}
                <div className="flex items-center gap-1.5">
                    <Avatar className="h-6 w-6">
                        <AvatarImage src={creator?.photoUrl || ""} />
                        <AvatarFallback className="text-[10px]">
                            {creator?.name?.charAt(0)?.toUpperCase() || "I"}
                        </AvatarFallback>
                    </Avatar>

                    <span className="text-[10px] sm:text-xs font-medium truncate dark:text-gray-200">
                        {creator?.name || "Instructor"}
                    </span>
                </div>

                {/* Price & Button */}
                <div className="flex items-center justify-between gap-1 pt-1">
                    <span className="text-xs sm:text-sm font-bold dark:text-white truncate">
                        {Number(price) === 0 ? "Free" : `Rs ${price}`}
                    </span>

                    <Button
                        size="sm"
                        className="h-7 px-2 text-[10px] sm:text-xs"
                        onClick={() => navigate(`/course-detail/${_id}`)}
                    >
                        <BookOpen className="h-3 w-3 mr-1" />
                        View
                    </Button>
                </div>

            </CardContent>
        </Card>
    );
};

export default Course;
