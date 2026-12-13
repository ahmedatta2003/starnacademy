import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { publicCourseTracks } from "@/data/courseTracks";

const Courses = () => {
  const { t } = useLanguage();
  return (
    <section id="courses" className="py-16 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          {t("دوراتنا التعليمية", "Our Courses")}
        </h2>
        <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {publicCourseTracks.map((course) => (
            <div key={course.id} className={`rounded-2xl border p-6 ${course.tone}`}>
              <h3 className="text-xl font-bold text-foreground">{t(course.ar, course.en)}</h3>
              <p className="mt-2 text-muted-foreground">
                {t(
                  `${course.durationAr} · ${course.detailAr}`,
                  `${course.durationEn} · ${course.detailEn}`,
                )}
              </p>
            </div>
          ))}
        </div>
        <Button asChild variant="outline" className="mt-8 gap-2">
          <Link to="/booking">
            {t("احجز الآن", "Book now")}
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default Courses;
