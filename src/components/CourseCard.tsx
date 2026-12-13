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
  return (
    <Card className={`hover:shadow-lg transition-all duration-300 ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={getCategoryColor(course.category)}>
                {getCategoryLabel(course.category)}
              </Badge>
              <Badge variant="outline" className={getSkillLevelColor(course.skill_level)}>
                {getSkillLevelLabel(course.skill_level)}
              </Badge>
              {course.is_enrolled && (
                <Badge variant="default" className="gap-1">
                  <Check className="h-3 w-3" />
                  مسجل
                </Badge>
              )}
            </div>
            <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
            <CardDescription className="line-clamp-2">{course.description}</CardDescription>
          </div>

          {course.thumbnail_url ? (
            <img
              src={course.thumbnail_url}
              alt={course.title}
              className="w-24 h-24 object-cover rounded-lg"
            />
          ) : (
            <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Instructor Info */}
        {course.instructor && (
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={course.instructor.avatar_url} />
              <AvatarFallback>
                {course.instructor.full_name?.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{course.instructor.full_name}</p>
              <p className="text-xs text-muted-foreground">
                {course.instructor.specialization?.[0] && getCategoryLabel(course.instructor.specialization[0])}
              </p>
            </div>
          </div>
        )}

        {/* Course Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>{getAgeGroupLabel(course.age_group)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{course.duration_weeks} أسبوع</span>
          </div>
          {course.start_date && (
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{new Date(course.start_date).toLocaleDateString('ar-SA')}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{course.price} {course.currency}</span>
          </div>
        </div>

        {/* Rating */}
        {course.rating && (
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= Math.floor(course.rating)
                      ? 'text-yellow-500 fill-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {course.rating.toFixed(1)}
            </span>
          </div>
        )}

        {/* Enrollment Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>المسجلون</span>
            <span className="font-medium">
              {course.current_students} / {course.max_students}
            </span>
          </div>
          <Progress value={enrollmentProgress} className="h-2" />
          <div className="text-xs text-muted-foreground">
            {Math.round(enrollmentProgress)}% ممتلئ
          </div>
        </div>

        {/* Student Progress (if enrolled) */}
        {course.is_enrolled && course.progress_percentage !== undefined && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>تقدمك</span>
              <span className="font-medium">{course.progress_percentage}%</span>
            </div>
            <Progress value={course.progress_percentage} className="h-2" />
          </div>
        )}

        {/* Tags */}
        {course.tags && course.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {course.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {course.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{course.tags.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          {course.is_enrolled ? (
            <>
              <Button variant="outline" className="flex-1" asChild>
                <Link to={`/dashboard/courses/${course.id}`}>
                  <Play className="h-4 w-4 ml-2" />
                  متابعة الدورة
                </Link>
              </Button>
              {course.enrollment_status === 'active' && (
                <Button variant="default" className="flex-1">
                  <Award className="h-4 w-4 ml-2" />
                  الشهادة
                </Button>
              )}
            </>
          ) : (
            showEnrollButton && (
              <Button
                onClick={handleEnroll}
                disabled={enrolling || enrollmentProgress >= 100}
                className="w-full"
              >
                {enrolling ? (
                  <>
                    <Loader2 className="h-4 w-4 ml-2 animate-spin" />
                    جاري التسجيل...
                  </>
                ) : enrollmentProgress >= 100 ? (
                  'الدورة ممتلئة'
                ) : (
                  'سجل الآن'
                )}
              </Button>
            )
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CourseCard;