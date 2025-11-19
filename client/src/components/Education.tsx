import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap } from "lucide-react";

interface EducationProps {
  degree: string;
  school: string;
  location: string;
  graduationDate: string;
  gpa: string;
  honors: string[];
  relevantCourses: string[];
  futureCourses: string[];
}

export default function Education({
  degree,
  school,
  location,
  graduationDate,
  gpa,
  honors,
  relevantCourses,
  futureCourses,
}: EducationProps) {
  return (
    <section className="w-full py-16 md:py-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center gap-3 mb-8">
          <GraduationCap className="w-8 h-8 text-primary" />
          <h2
            className="text-3xl md:text-4xl font-bold"
            data-testid="heading-education"
          >
            Education
          </h2>
        </div>

        <Card>
          <CardHeader>
            <CardTitle
              className="text-2xl md:text-3xl"
              data-testid="text-degree"
            >
              {degree}
            </CardTitle>
            <p
              className="text-lg text-muted-foreground"
              data-testid="text-school"
            >
              {school}, {location}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Badge variant="secondary" data-testid="badge-graduation">
                Expected: {graduationDate}
              </Badge>
              <Badge variant="secondary" data-testid="badge-gpa">
                GPA: {gpa}
              </Badge>
              {honors.map((honor, index) => (
                <Badge
                  key={index}
                  className="bg-primary/10 text-primary"
                  data-testid={`badge-honor-${index}`}
                >
                  {honor}
                </Badge>
              ))}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3
                className="text-lg font-semibold mb-3"
                data-testid="heading-relevant-courses"
              >
                Relevant Coursework
              </h3>
              <div className="flex flex-wrap gap-2">
                {relevantCourses.map((course, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    data-testid={`badge-course-${index}`}
                  >
                    {course}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3
                className="text-lg font-semibold mb-3"
                data-testid="heading-future-courses"
              >
                Future Coursework
              </h3>
              <div className="flex flex-wrap gap-2">
                {futureCourses.map((course, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="opacity-70"
                    data-testid={`badge-future-${index}`}
                  >
                    {course}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
