import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Users, CheckCircle2 } from "lucide-react";

interface ExperienceItem {
  title: string;
  organization: string;
  location: string;
  dateRange: string;
  responsibilities: string[];
}

interface ExperienceProps {
  sectionTitle: string;
  icon: "volunteer" | "leadership";
  items: ExperienceItem[];
}

export default function Experience({ sectionTitle, icon, items }: ExperienceProps) {
  const IconComponent = icon === "volunteer" ? Briefcase : Users;

  return (
    <section className="w-full py-16 md:py-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center gap-3 mb-8">
          <IconComponent className="w-8 h-8 text-primary" />
          <h2 className="text-3xl md:text-4xl font-bold" data-testid={`heading-${icon}`}>
            {sectionTitle}
          </h2>
        </div>

        <div className="space-y-6">
          {items.map((item, index) => (
            <Card key={index} className="hover-elevate transition-all" data-testid={`card-experience-${index}`}>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-xl md:text-2xl mb-2" data-testid={`text-role-${index}`}>
                      {item.title}
                    </CardTitle>
                    <p className="text-muted-foreground" data-testid={`text-org-${index}`}>
                      {item.organization}, {item.location}
                    </p>
                  </div>
                  <Badge variant="outline" className="font-mono self-start" data-testid={`badge-date-${index}`}>
                    {item.dateRange}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {item.responsibilities.map((responsibility, respIndex) => (
                    <li 
                      key={respIndex} 
                      className="flex items-start gap-2"
                      data-testid={`text-responsibility-${index}-${respIndex}`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <span className="text-sm md:text-base">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
