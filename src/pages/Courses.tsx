import React, { useMemo, useState } from 'react';
import CourseCard from '@/components/CourseCard';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Search,
  Grid,
  List,
  BookOpen
} from 'lucide-react';
import { publicCourseTracks } from '@/data/courseTracks';

const Courses: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const filteredCourses = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase();
    if (!query) return publicCourseTracks;
    return publicCourseTracks.filter((course) =>
      [course.ar, course.en, course.durationAr, course.durationEn, course.detailAr, course.detailEn]
        .join(' ')
        .toLocaleLowerCase()
        .includes(query),
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-6" dir="rtl">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gradient-fun mb-2">
            دوراتنا التعليمية
          </h1>
          <p className="text-xl text-muted-foreground">
            اكتشف دوراتنا المصممة خصيصاً لتعليم البرمجة للأطفال والشباب
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative">
              <Search className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="ابحث عن مسار..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10 md:min-w-80"
              />
            </div>
            <div className="flex items-center gap-2 md:mr-auto">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                aria-label="عرض شبكي"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                aria-label="عرض قائمة"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">لا توجد مسارات مطابقة</h3>
              <p className="text-muted-foreground mb-4">
                جرب كلمات بحث مختلفة للعثور على المسار المناسب
              </p>
              <Button onClick={() => setSearchTerm('')}>مسح البحث</Button>
            </CardContent>
          </Card>
        ) : (
          <div className={viewMode === 'grid'
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'space-y-6'
          }>
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                viewMode={viewMode}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;