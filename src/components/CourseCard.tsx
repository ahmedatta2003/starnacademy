import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Clock } from 'lucide-react';
import type { PublicCourseTrack } from '@/data/courseTracks';

interface CourseCardProps {
  course: PublicCourseTrack;
  viewMode: 'grid' | 'list';
}

const CourseCard: React.FC<CourseCardProps> = ({ course, viewMode }) => (
  <Card className={`hover:shadow-lg transition-all duration-300 ${viewMode === 'list' ? 'md:flex md:items-center' : ''}`}>
    <CardHeader className={`flex flex-col gap-5 ${viewMode === 'list' ? 'md:w-full md:flex-row md:items-center md:justify-between' : ''}`}>
      <div className="flex items-start gap-4">
        <div className={`shrink-0 rounded-xl border p-3 ${course.tone}`}>
          <BookOpen className="h-6 w-6 text-primary" aria-hidden="true" />
        </div>
        <div>
          <CardTitle className="text-lg">{course.ar}</CardTitle>
          <CardDescription className="mt-1">{course.detailAr}</CardDescription>
        </div>
      </div>

      <div className={`flex flex-col gap-3 ${viewMode === 'list' ? 'sm:flex-row sm:items-center' : ''}`}>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" aria-hidden="true" />
          <span>{course.durationAr}</span>
        </div>
        <Button asChild className="w-full sm:w-auto">
          <Link to="/booking">احجز الآن</Link>
        </Button>
      </div>
    </CardHeader>
  </Card>
);

export default CourseCard;
